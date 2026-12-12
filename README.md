# TASTRUE

Website for TASTRUE (Tailored Adventures, Safaris, Travel and Recreation Experiences): Taste the True Zimbabwe.

It is a plain static site (HTML, CSS and JavaScript) with no build step.

- `index.html`: home page with packages, who we host, services, how it works, founders and the enquiry form
- `planner.html`: trip planner that turns flights and hotel stays into a day-by-day schedule
- `css/style.css`: all styles
- `js/site.js`: enquiry form behaviour on the home page
- `js/planner.js`: trip planner logic (drive times, activities, schedule)
- `images/`: put your photos here

## Run it locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Publish with GitHub Pages

In the repository on GitHub, go to **Settings → Pages**, set the source to **Deploy from a branch**, choose `main` and `/ (root)`, and save. The site appears at `https://<your-username>.github.io/tasvika-journeys/`.

## Before going live

1. **Photos.** Each grey box says which file it expects (for example `images/hero.jpg`). Add the photo to `images/` and replace the box with an image, for example:
   ```html
   <img class="photo hero-photo" src="images/hero.jpg" alt="Elephants at a waterhole in Hwange at sunset">
   ```
2. **Email.** Replace `[YOUR EMAIL]` in `index.html`, and point its link at `mailto:you@yourdomain.com`.
3. **Enquiry form.** Forms on a static site need a form service to deliver messages. Create a form with a service such as Formspree, then set the form's `action` in `index.html` to the address it gives you. Until then, the form shows a thank-you message but sends nothing.
4. **Planner times.** Drive times and activity times live at the top of `js/planner.js` (`TO`, `PAIR` and `ACT`). They are typical figures; adjust them to match your drivers and partners.
