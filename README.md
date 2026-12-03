# Mellow Notes

A responsive, Google Keep-inspired notes app built with React and Vite.

## Run locally

```sh
npm install
npm run dev
```

## Features

- Create, edit, pin, archive, and delete notes
- Add checklist items, labels, and colored note backgrounds
- Search note titles, text, and checklist items
- Save notes, labels, and the selected theme in browser local storage
- Switch between light and dark themes
- Responsive sidebar and note grid for mobile and desktop

## Project structure

- `src/components/` — sidebar, note editor, note cards, and shared icons
- `src/utils/notes.js` — note colors, ID creation, and starter notes
- `src/App.jsx` — app state, navigation, filtering, and local-storage persistence
- `src/App.css` and `src/index.css` — application and global styles
