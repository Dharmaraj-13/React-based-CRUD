# Dev Notes & Architecture

Hey! 👋 This is the documentation for the User Management CRUD app. I wrote this down so we don't forget why we built things this way.

## Quick Start
1. `npm install`
2. `npm run server` (starts the fake backend on port 3001)
3. `npm run dev` (starts the frontend)

---

## Why this stack?

I went with **Vite + React** because CRA is kinda dead and Vite is instant. 
Using **TypeScript** because I hate debugging "undefined is not a function" errors in production.
For styling, **Tailwind v4** is currently the best DX. I didn't want to context switch between CSS files and JSX constantly.

## The "Cool Part": Config-Driven Forms
The most interesting part of this codebase is probably `src/config/userFormConfig.ts`. 

Instead of hardcoding every single input in the form component, I mapped them out in a config file. 
If we need to add a "Date of Birth" field later, just add an object to that array. No need to touch the JSX. 
It feels a bit over-engineered for a simple app, but trust me, it scales way better when the requirements change (and they always do).

## Structure
- `/src/services`: Keep the API calls separate. If we switch from json-server to a real Node API, we only change files here.
- `/src/hooks`: The state logic lives here. The UI components shouldn't care *how* we get the data, just that they have it.

## TODOs / Known Issues
- The backend is just `json-server`, so don't try to deploy this to Vercel without a real API.
- We might want to add pagination if we get past like 50 users.
- Dark mode is supported but check color contrast on the cards.

Cheers! 🚀
