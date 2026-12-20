const enquiryDialog = document.querySelector("#enquiryDialog");
const enquiryForm = document.querySelector("#enquiryForm");
const enquiryStatus = document.querySelector("#enquiryStatus");
const enquirySubmit = document.querySelector("#enquirySubmit");

let turnstileWidget = null;
let enquiryToken = "";
let enquiryBusy = false;

function renderEnquirySecurity() {
  if (!enquiryDialog.open || !window.turnstile ||
      turnstileWidget !== null) return;

  turnstileWidget = window.turnstile.render("#enquirySecurity", {
    sitekey: config.turnstileSiteKey,
    action: "enquiry",

    callback(token) {
      enquiryToken = token;
      enquirySubmit.disabled = false;
      enquiryStatus.textContent = "";
    },

    "expired-callback"() {
      enquiryToken = "";
      enquirySubmit.disabled = true;
    },

    "error-callback"() {
      enquiryToken = "";
      enquirySubmit.disabled = true;
      enquiryStatus.textContent =
        "Security verification failed. Please try again.";
    }
  });
}

function openEnquiryForm(message) {
  enquiryForm.reset();
  enquiryForm.elements.message.value = message;
  enquiryStatus.textContent = "";
  enquirySubmit.disabled = true;
  enquiryToken = "";

  enquiryDialog.showModal();
  renderEnquirySecurity();
}

document.querySelector("#turnstileScript")
  .addEventListener("load", renderEnquirySecurity);

document.querySelector("#generalEmailLink")
  .addEventListener("click", event => {
    event.preventDefault();

    openEnquiryForm(
      "Hello Ngwao Boswa, I would like to enquire about..."
    );
  });

document.querySelector("#closeEnquiryDialog")
  .addEventListener("click", () => {
    if (!enquiryBusy) enquiryDialog.close();
  });

enquiryDialog.addEventListener("cancel", event => {
  if (enquiryBusy) event.preventDefault();
});

enquiryDialog.addEventListener("close", () => {
  if (turnstileWidget !== null) {
    window.turnstile.remove(turnstileWidget);
    turnstileWidget = null;
  }
});

enquiryForm.addEventListener("submit", async event => {
  event.preventDefault();

  if (!enquiryToken || enquiryBusy) return;

  enquiryBusy = true;
  enquirySubmit.disabled = true;
  enquiryStatus.textContent = "Sending your enquiry...";

  try {
    const formData = new FormData(enquiryForm);

    const response = await fetch("/api/enquiry", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: formData.get("name"),
        email: formData.get("email"),
        message: formData.get("message"),
        token: enquiryToken
      })
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error("Submission failed");
    }

    enquiryStatus.textContent =
      "Thank you! Your enquiry has been received.";

    enquiryForm.reset();
    enquiryToken = "";

  } catch {
    enquiryStatus.textContent =
      "Unable to send your enquiry. Please try again.";

    enquiryToken = "";

    if (turnstileWidget !== null) {
      window.turnstile.reset(turnstileWidget);
    }

  } finally {
    enquiryBusy = false;
    enquirySubmit.disabled = true;
  }
});
