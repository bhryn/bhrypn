# Editing the BHRYPN website

The website's words, events and Leadership Board come from **Sanity**, a free online editor. Sign-ups from the "Hear from us" box go to **MailerLite**, where you see everyone who signed up and send them newsletters. Nobody needs to touch code.

Both are free at this size. Sanity's free plan allows up to 20 people editing. MailerLite's free plan covers up to 250 subscribers and 2,500 emails a month.

## Day to day (for the group)

Open the Studio link you were given (it ends in `.sanity.studio`) and log in.

- **Page text:** the tagline, the About us text and the short intros for each section. In About us, leave an empty line between paragraphs.
- **Leadership Board:** one entry per person, with name, role, organisation, a short bio and a photo. Use **Order on the page** to choose who comes first.
- **Events:** one entry per event. Give it a date and it moves from "Upcoming" to "Past" on its own once the date has gone by.

Nothing changes on the website until you press **Publish**. Published changes show within a few minutes. To take something off the site, open it, click the **⋯** menu and choose **Delete**.

New sign-ups appear in MailerLite under **Subscribers**. Newsletters go out from **Campaigns**.

## One-time setup (for whoever sets it up)

### 1. Create the Sanity project

1. Sign up at sanity.io and create a new project called "BHRYPN website" with a dataset named `production`. Keep the dataset **public** (the free plan only offers public datasets). The website only reads published content.
2. Open the project at sanity.io/manage and copy its **Project ID** (8 letters and numbers). The ID isn't secret. No token is needed.
3. Put the ID in `src/site-config.ts` (`SANITY_PROJECT_ID`) and `studio/project.ts` (`projectId`). You can also set `SANITY_PROJECT_ID` in the bhrypn project's environment variables on Vercel, which wins over the file.

### 2. Put the Studio online

On a computer with Node 20 or newer:

```
cd studio
npm install
npx sanity login
npx sanity deploy
```

When it asks for a hostname, pick something like `bhrypn`. The Studio is then at `https://bhrypn.sanity.studio`. Run `npx sanity deploy` again only if the files in `studio/` change.

### 3. Invite the group

At sanity.io/manage, open the project and go to **Members**, then **Invite**. On the free plan, editors need the **Administrator** role. That role can also change project settings, so invite only people who run the site.

### 4. Set up sign-ups in MailerLite

1. Create a MailerLite account (the free plan is enough).
2. Go to **Forms**, open **Embedded forms** and create a form with just an email field. Leave reCAPTCHA off, because the website sends sign-ups straight to MailerLite.
3. On the form, click **Overview**, scroll to **Embed form to your website**, open the **HTML** tab and copy all of it.
4. Paste it into `MAILERLITE_FORM` in `src/site-config.ts`, or into a `MAILERLITE_FORM` environment variable on Vercel, and redeploy.

While that's empty, the sign-up box tells visitors sign-up isn't open yet and to email the group instead.

### Moving from a test setup to the group's own accounts

Swap the Sanity project ID and the MailerLite form for the group's, redeploy the website, and run `npx sanity deploy` from `studio/` again. If Sanity can't be reached, the site shows its built-in placeholder text instead of breaking.
