<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your app

This contains everything you need to run your app locally.

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Deploy on Vercel

1. Push this project to GitHub/GitLab/Bitbucket.
2. In Vercel, click **Add New Project** and import the repository.
3. Configure environment variables in Vercel Project Settings:
   - `GEMINI_API_KEY` = your Gemini API key
4. Keep the default install command (`npm install`) and build command (`npm run build`).
5. Deploy.

This project includes a `vercel.json` configured for Vite output (`dist`) and SPA rewrites.
