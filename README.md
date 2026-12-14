# Sign-up form

Live: https://joeglantern.github.io/odin-sign-up-form/

A sign-up page for a made-up kite club. Each field has a kite, which leaves the sand when the field is right.

The rules are in `rules.js`, the page is in `form.js`. Run the tests with `node --test`.

The form sends nothing: `form-action 'none'` in the page's security policy stops the browser, even with JavaScript off. The checks help people fix mistakes. They are not security, because anyone can skip them, so a real server would have to check every value again and hash the password.

The beach photo is by [Alex Voulgaris](https://unsplash.com/photos/seashore-scenery-SG8sAsG_70I), used under the [Unsplash licence](https://unsplash.com/license). It was resized to 1000 pixels wide.

Made for The Odin Project's Intermediate HTML and CSS course.
