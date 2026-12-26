ASHWIN ACADEMY — Static HTML Site
=================================

Files
- index.html       Main institutional website, world lore, tiers, house quiz, CCB, persona form
- characters.html  Separate public character directory
- styles.css      Shared visual styles
- app.js          Navigation, quiz logic, species-conditional form, profile text generation/copy

How to use
1. Upload all four files into the same folder on your web host.
2. Open index.html as the home page.
3. Keep characters.html in the same folder so the PEOPLE navigation works.

Adding character images
- In characters.html, each portrait block starts similar to:
  <div class="portrait portrait-adrian" role="img" aria-label="에이드리안의 이미지 자리">
- Add a data-image-url attribute with your image URL, for example:
  <div class="portrait portrait-adrian" data-image-url="https://your-site.example/adrian.jpg" role="img" aria-label="에이드리안">
- Use an HTTPS image URL. The image will fill the portrait area with a dark gradient overlay.
- Repeat for portrait-falk, portrait-luen, portrait-sion, portrait-rian, and portrait-kai.

Editing the world
- The default year is 2540 / A.F. 130, based on the supplied Ashwin setting document.
- Public character profiles intentionally avoid disclosing the secret-information section of the source setting.
- Change lore text directly in index.html and character details in characters.html.

Persona form
- The form does not send data to a server. On submit, it creates a copy-ready profile summary in the browser.
- The copy button uses the browser clipboard where permitted; when unavailable, it selects the text for manual copying.

House quiz
- The quiz is a lightweight five-question personality-style allocation preview, not a real institutional assessment.
- The result is not saved to the persona form automatically; the user can choose their preferred house in the form.

Customization notes
- Google Fonts are requested by the stylesheet; fallback fonts are included for offline or blocked-network cases.
- No castle imagery or stock images are embedded. The visual effects are made in CSS, and the character portrait slots are ready for your URLs.
