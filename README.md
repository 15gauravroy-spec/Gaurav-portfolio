# Gaurav Kumar Roy — portfolio

A static website: plain HTML, CSS and JavaScript. No build step and nothing to install.

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Home: hero, selected work, AI films, services, process, about, résumé, FAQ |
| `work.html` | All projects, with category filters |
| `project.html?id=…` | One project page, built from the data files |
| `about.html` | Story, strengths, skills, experience |
| `contact.html` | Contact details and an enquiry form |

## Editing content

- **Text, project order, covers, sections** live in `assets/js/data.js`.
  Availability, email and location are at the top, in `SITE`.
- **Images and videos per project** are listed in `assets/js/media.js`.
  Images are in `assets/work/<folder>/` (large) and `assets/work/<folder>/t/` (thumbnails).
  Videos and PDFs play from Google Drive, so the files in the Drive folder must stay shared as
  “Anyone with the link can view”.
- **Your CV** is `assets/files/Gaurav-Kumar-Roy-CV.pdf`. Replace the file to update it.
- **Photos**: `assets/img/portrait.jpg` is the painted portrait (hero, about, logo); the hero cut-out
  uses `assets/img/portrait-mask.png`, made for that exact photo. `assets/img/portrait-2.jpg` is the
  denim-jacket photo in the "Your next launch starts with one email" panel. To change it, replace
  that file with another photo of the same name.
- **Home page copy** (hero, statement, services, FAQ) is written directly in `index.html`.

## Preview on your computer

Open `index.html` in a browser. Project pages work too, because the data is loaded from plain
script files.

## Put it online (free)

1. Go to https://app.netlify.com/drop and sign in.
2. Drag this whole `Portfolio` folder onto the page. Netlify gives you a live link.
3. To use your own domain (for example `gauravroy.in`), add it under *Domain management*.

Cloudflare Pages and GitHub Pages work the same way. Upload the folder as it is.

## Contact form

Messages from the contact page are sent through Web3Forms (https://web3forms.com, free up to
250 a month) and arrive in the inbox the access key was created for (15gauravroy@gmail.com).
Hitting Reply in that email answers the visitor directly.

- The key is `formKey` in `SITE`, at the top of `assets/js/data.js`. To change the receiving
  address, create a new key at web3forms.com and paste it there.
- If Web3Forms can't be reached, the visitor sees a link that opens the message in their own
  email app instead. Leaving `formKey` empty makes the form always work that way.
- Check the Spam folder for the first message, then mark it "Not spam" so the rest land in the inbox.
