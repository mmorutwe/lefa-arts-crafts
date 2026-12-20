# NGWAO — San Arts & Craft
Static website redesign based on the supplied Lefa project. No server, payment gateway or customer registration needed.

Run `python3 -m http.server 8090` in this folder and open http://localhost:8090.

Before launch:
- Set real WhatsApp number, display phone and email in config.js. Placeholder ordering is disabled.
- Verify all nine preview product names, materials, prices (retained from old catalogue), availability and dimensions. Photos are resized originals supplied by the owner; no AI recreation. Other original catalogue records remain in app.js but are hidden until authentic photos are matched. Older image files remain in assets for reference.
- Confirm the proposed Ngwao branding and cultural imagery with artisans. No claims about compensation, origin or reviews have been invented.
- Deploy the contents of this directory to a static commercial hosting service. Existing Git history is not included. No live site was changed.

The catalogue supports category filters, search, product details, enquiry basket, quantity changes and WhatsApp ordering once configured.

## Expanded collection
Added 17 original photographs, five provisional product records and a five-photo lifestyle gallery. Multiple angles are grouped where visually matched. Woven baskets and other display props are not offered for sale pending owner confirmation. Verify the woven spiral piece category, product names, materials, dimensions, prices and stock before launch. Newly added prices use the existing necklace/bracelet/cuff indicative pricing (R420/R240), not confirmed selling prices.

## Woven heritage update
13 archived basket photos, mildly enhanced without generative reconstruction. All are sold out/unavailable, not orderable. Confirm publication permission, provenance and contact details before launch. Pattern names and measurements from the supplied 2014 inventory; no historical prices carried forward.

## Production preparation
See DEPLOYMENT.md for Cloudflare settings. Run python3 scripts/build.py to build the deployment directory. The source is preserved; deploy dist/ only. Browser test was blocked by the execution environment; test staging before launch.
