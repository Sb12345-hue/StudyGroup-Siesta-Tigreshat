# Study Group App · Part 2 (Team Siesta/Tigreshat)

SWEN-383 · Era Saqipi, Dea Lika, Artesa Qela, Sibora Berisha

A browser app for finding and running study groups. Plain HTML, CSS and JavaScript.
Everything is saved in the browser, so no server or database is needed.

## How to run it

Browsers do not load JavaScript modules from a double-clicked file. Use one of these:

- **VS Code:** install the **Live Server** extension, right-click `index.html` → **Open with Live Server**.
- **Terminal:** in this folder run `python -m http.server`, then open http://localhost:8000

Demo accounts (password for all: `demo1234`):
`era@studygroups.test`, `dea@studygroups.test`, `artesa@studygroups.test`, `sibora@studygroups.test`

## Rules (everyone follows these)

- **Pure JavaScript only.** Plain HTML, CSS and JavaScript. No frameworks, no libraries,
  no npm, no Node, no build step.
- **ES modules.** Every page loads its script with `<script type="module">`; files use `import` / `export`.
- **Two halves.** Code in `domain/`, `services/`, `filters/` and `observers/` never touches the page
  or the browser's storage. Only `ui/`, `AppController` and `DataStore` do.
- **Interfaces.** JavaScript has none. `GroupObserver` and `GroupFilter` are base classes whose
  method throws `"not implemented"`; concrete classes `extends` them.
- **Private members** use `#` fields and methods (`#closed`, `#notifyObservers()`).
- **Only the factory creates groups.** `StudyGroup.js` exports `FACTORY_KEY`; only
  `GroupFactory.js` imports it. Groups loaded from storage also go through `GroupFactory.restore()`.
- **Errors:** `throw new Error("Group is full")`. `AppController` catches it and the page shows it
  in the orange message box.
- **Passwords:** Web Crypto (`crypto.subtle`, PBKDF2) with a random salt per student.
  Store the salt and hash, never the password.
- **Look:** Inter for text, Space Grotesk for headings, blue `#3B4FE0` as the one accent.
- **Style:** one class per file, file name = class name, a JSDoc comment on every public method.

## Who owns what

| File | Owner |
|---|---|
| `index.html`, `js/ui/login.js` (Log in / create account) | Sibora |
| `pages/browse.html`, `pages/my-groups.html` + their scripts | Artesa |
| `pages/group.html`, `pages/notifications.html` + their scripts | Era |
| `pages/create.html` + script, `css/styles.css`, `js/ui/sidebar.js` | Dea |
| `js/controller/AppController.js` | Dea |
| `js/services/GroupFactory.js`, `js/domain/Course.js` | Dea |
| `js/services/GroupManager.js` | Dea (create, find) · Artesa (browse, getMyGroups) |
| `js/services/AuthService.js`, `js/data/DataStore.js` | Sibora |
| `js/domain/StudyGroup.js`, `js/domain/StudySession.js` | Era |
| `js/domain/Student.js` | Era (update, notifications) · Sibora (account fields) |
| `js/observers/GroupObserver.js`, `js/observers/LoggingObserver.js` | Era |
| `js/filters/*.js` | Artesa |
| `js/data/demoData.js` | Artesa |

## GitHub rules

- Commit from your own account, small commits with clear messages, at least once every day you work.
- One branch per slice: `factory`, `observer`, `strategy`, `accounts-data`.
  Merge into `main` through a pull request that one teammate approves.
- Never squash, force-push or rewrite history.

## Saved data format

*(Sibora fills this in on Wed 2 Dec; Artesa writes `demoData.js` in this format.)*

All data is one JSON object in `localStorage` under the key `studygroups-v1`:
students (with salt and hash), courses, groups (with the IDs of organiser and members),
sessions, notifications and the next group ID. Who is logged in is kept in `sessionStorage`.
