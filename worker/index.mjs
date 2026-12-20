const reply = (data, status = 200) =>
  Response.json(data, {
    status,
    headers: { "Cache-Control": "no-store" }
  });

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname !== "/api/enquiry") {
      return reply({ error: "Not found" }, 404);
    }

    if (request.method !== "POST") {
      return reply({ error: "Method not allowed" }, 405);
    }

    if (request.headers.get("Origin") !==
        "https://ngwaoboswa.com") {
      return reply({ error: "Forbidden" }, 403);
    }

    let stage = "validation";
    try {
      if (!request.headers.get("Content-Type")
          ?.includes("application/json")) {
        return reply({ error: "Invalid request" }, 415);
      }

      const raw = await request.text();

      if (raw.length > 16000) {
        return reply({ error: "Request too large" }, 413);
      }

      const data = JSON.parse(raw);

      const name = String(data.name || "").trim();
      const email = String(data.email || "").trim();
      const message = String(data.message || "").trim();
      const token = String(data.token || "");

      if (!name || name.length > 120 ||
          email.length > 254 ||
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
          !message || message.length > 8000 ||
          !token || token.length > 2048) {
        return reply({ error: "Invalid enquiry details" }, 400);
      }

      stage = "turnstile-verification";
      const verification = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        {
          method: "POST",
          body: new URLSearchParams({
            secret: env.TURNSTILE_SECRET,
            response: token
          })
        }
      );

      const result = await verification.json();

      if (!result.success ||
          result.hostname !== "ngwaoboswa.com" ||
          result.action !== "enquiry") {
        return reply({
          error: "Security verification failed"
        }, 403);
      }

      stage = "email-delivery";
      await env.EMAIL.send({
        from: "hello@ngwaoboswa.com",
        to: env.DESTINATION_EMAIL.trim(),
        subject: "New Ngwao Boswa website enquiry",
        text: [
          "New customer enquiry",
          "",
          `Name: ${name}`,
          `Email: ${email}`,
          "",
          message
        ].join("\n")
      });

      return reply({ success: true });

    } catch (error) {
      console.error("Enquiry processing failed", {
        stage,
        name: error?.name,
        code: error?.code || "UNKNOWN",
        detail: String(error?.message || "")
          .replace(/[^\s@]+@[^\s@]+/g, "[REDACTED]")
          .slice(0, 200)
      });
      return reply({
        error: "Unable to submit enquiry. Please try again."
      }, 500);
    }
  }
};
