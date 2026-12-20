# Chrome Web Store: "Privacy practices" tab answers

Paste these into the developer dashboard when you upload.

## Single purpose description
> Lets users type Arabic in any text field on websites, using Arabizi (Latin letters → Arabic suggestions), an on-screen Arabic keyboard, or an Arabic keyboard layout on their normal keys.

## Permission justifications

**storage**
> Saves the user's settings (typing mode, on/off options, keyboard position) locally on their device.

**Host permission: https://inputtools.google.com/***
> In Arabizi mode with "Smart suggestions" on, the extension sends the single word the user is currently typing (in Latin letters, max 40 characters) to Google's transliteration service to get Arabic word suggestions. Users can turn this off in the popup to use offline rules instead.

**Content script on all URLs (`<all_urls>`)**
> The extension's purpose is typing Arabic in text fields on any website (search boxes, comments, chats, forms). The content script shows a small button and the on-screen keyboard next to the text field the user is typing in, and inserts the Arabic characters into that field. It does not read, collect or send page content.

**Remote code**
> No, I am not using remote code. (All JavaScript is inside the package. The extension only fetches JSON suggestions, not code.)

## Data usage

What to tick under "What user data do you plan to collect from users now or in the future?":

- ☑ **Website content** (the word typed in a text field, in Latin letters, is sent to Google's transliteration service while Arabizi mode and Smart suggestions are both on)
- Leave everything else unticked: personally identifiable information, health, financial, authentication, personal communications, location, web history, user activity.

> Why "Website content" and not "Personal communications": the extension sends one word at a time for transliteration and never stores, reads or sends whole messages. If a reviewer asks you to tick more, tick what they ask. Being stricter than necessary is never a problem; under-declaring is.

Tick all three statements:
- ☑ I do not sell or transfer user data to third parties, outside of the approved use cases
- ☑ I do not use or transfer user data for purposes that are unrelated to my item's single purpose
- ☑ I do not use or transfer user data to determine creditworthiness or for lending purposes

## Privacy policy URL
**Your link:** https://ahmeedsabrri.github.io/arabic-keyboard-privacy/privacy-policy.html
(Live on GitHub Pages, repo: github.com/ahmeedsabrri/arabic-keyboard-privacy)
