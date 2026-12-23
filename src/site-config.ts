// Where the site gets its content and where sign-ups go. Change these lines to move
// from a test setup to the group's own accounts, then redeploy. See docs/editing-the-site.md.

// Sanity project ID (8 letters and numbers, shown on sanity.io/manage). The website and
// the editing Studio at /studio both use it. Empty = placeholder content.
export const SANITY_PROJECT_ID = '7hnfpvg8';
export const SANITY_DATASET = 'production';

// MailerLite embedded form: its HTML code, or just the link inside it that ends in /subscribe.
// The MAILERLITE_FORM environment variable in Vercel wins over this line.
// Empty = the sign-up box tells visitors sign-up isn't open yet.
export const MAILERLITE_FORM = 'https://assets.mailerlite.com/jsonp/2884674/forms/207663981293209004/subscribe';
