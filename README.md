# Secure Notes Frontend

Plain HTML, CSS and vanilla JavaScript client for the Secure Notes API. No framework, no build step.

- **Live site:** https://srnotes.netlify.app/.netlify.app
- **Backend API:** https://secure-notes-api-n1c2.onrender.com
- **Backend repo:** https://github.com/abdulmmh/secure-notes-api

> The backend is on a free tier and sleeps when idle. The first request after a pause can take 30-60 seconds.

## Pages

| Page         | Who       | What                                                                                                                |
| ------------ | --------- | ------------------------------------------------------------------------------------------------------------------- |
| `index.html` | everyone  | Login and register                                                                                                  |
| `notes.html` | logged in | Create, edit, delete and list notes (paginated). Admin sees everyone's notes, but can edit or delete only their own |
| `posts.html` | logged in | Write and manage own posts, view any user's posts by user ID (paginated)                                            |
| `users.html` | admin     | Add, edit, delete and list users (paginated), users grouped by interest, link to each user's posts                  |

## Files

```
index.html, notes.html, posts.html, users.html
css/style.css
js/api.js   fetch wrapper, token storage, login guard, API_URL
js/ui.js    shared nav, message, pager and element helpers
```

## Run locally

Open `index.html` in a browser, or serve the folder with any static server (for example the VS Code Live Server extension). The API URL is set at the top of `js/api.js`.

## Demo accounts

Password for all: `Password123`

- Admin: `admin@example.com`
- User: `rahim@example.com`
