# Admission App

A simple React app for handling school admission applications.

## What it does

- Sign up for an account or log in with an existing one
- Fill out and submit an admission application (name, phone, grade, guardian info, etc.)
- View a personal dashboard showing your submitted application(s) and their status
- Change an application's status (Pending / Accepted / Rejected) right from the dashboard, since there's no real school office reviewing it on the backend
- Everything is saved in the browser (localStorage) so it's still there after a refresh

## Running it locally

```
npm install
npm start
```

This opens the app at http://localhost:3000

## Publishing to GitHub Pages

The site is live at https://penielbort.github.io/admision-app

## Notes

This is a front-end only project, there's no backend or database. Accounts and applications are stored in the browser's localStorage, so they're only visible on the device/browser you used, and passwords are not encrypted.
