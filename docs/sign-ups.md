# Newsletter sign-ups

The "Hear from us" box on the website sends email addresses to MailerLite. In MailerLite you can see everyone who signed up and send them newsletters. There's no database or code to look after.

## Set up a MailerLite form (once per account)

1. Create a MailerLite account (the free plan is enough to start).
2. Go to **Forms**, open the **Embedded forms** tab and create a form with just an email field. Leave reCAPTCHA off, because the website sends sign-ups straight to MailerLite.
3. On the form, click **Overview**, scroll to **Embed form to your website** and open the **HTML** tab. Copy all of it.
4. Hand that code to whoever looks after the website setup. They paste it in one place (below) and redeploy.

New sign-ups then appear under **Subscribers**, and newsletters go out from **Campaigns**.

## For whoever sets it up

Put the HTML code (or just the link inside it that ends in `/subscribe`) in one of these:

1. The Vercel environment variable `MAILERLITE_FORM` on the bhrypn project. This wins.
2. The `MAILERLITE_FORM` line in `src/site-config.ts`.

To move from a test account to the group's own, swap that value and redeploy. While it's empty, the form tells visitors that sign-up isn't open yet and to email the group instead.
