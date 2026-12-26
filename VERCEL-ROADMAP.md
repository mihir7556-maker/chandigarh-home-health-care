# Vercel launch roadmap

## 1. Make the site production-ready

- Replace the sample address and office hours; verify the provided phone number, email, and WhatsApp links in `src/pages/index.astro`.
- Confirm the service descriptions and the distinction between transport and rentable medical equipment.
- Resolve the wording conflict between the "Emergency care" service and the disclaimer that this is not an emergency service.
- Confirm permission to publish the testimonial text, reviewer names, and five-star ratings.
- Add the final page description, social-sharing image, favicon, and canonical domain after choosing the live domain.
- Decide whether a working enquiry form is needed; the current page relies on phone, email, and WhatsApp links.

## 2. Verify locally

From the `website` directory, run:

```sh
npm install
npm run build
npm run preview
```

Check the built site on desktop and mobile, including navigation, the review carousel, footer links, logo loading, and all contact links. Confirm there are no placeholder contact details before launch.

## 3. Connect the project to Vercel

1. Put the website in a Git provider repository and push the production branch.
2. In Vercel, import that repository and set **Root Directory** to `website`.
3. Select the Astro framework preset. Use:
   - Install command: `npm install`
   - Build command: `npm run build`
   - Output directory: `dist`
4. No environment variables or Vercel adapter are currently required for this static Astro site.
5. Deploy a Preview build and check it before promoting the deployment to Production.

## 4. Launch and maintain

- Add the chosen custom domain in Vercel and configure the DNS records Vercel provides.
- Verify the site loads over HTTPS and that phone, email, and WhatsApp links point to the real business details.
- Recheck the production site on mobile, then monitor Vercel deployment logs after future updates.

