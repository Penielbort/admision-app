# Admission App

A simple React app for handling school admission applications.

## What it does

- Shows a form where students can apply for admission (name, email, phone, grade, guardian info, etc.)
- Saves applications in the browser (localStorage) so they don't disappear on refresh
- Lists all submitted applications below the form
- Lets you remove an application from the list

## Running it locally

```
npm install
npm start
```

This opens the app at http://localhost:3000

## Notes

This is a front-end only project, there's no backend or database. Applications are stored in the browser's localStorage, so they're only visible on the device/browser you submitted them from.
