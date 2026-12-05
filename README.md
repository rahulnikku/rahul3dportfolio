# Rahul Sharma — 3D Artist Portfolio

A responsive Next.js portfolio starter based on the structure and visual direction of the supplied Framer portfolio.

## Run locally
1. Install Node.js (LTS).
2. Extract this folder.
3. Open a terminal inside this folder and run:
   ```bash
   npm install
   npm run dev
   ```
4. Open http://localhost:3000

## Add your portfolio renders
Replace these image files in `public/images/` with your own renders (keep the same filenames):
- `kangan.jpg`
- `cap.jpg`
- `lamp.jpg`
- `camera.jpg`

If you do not have all four renders yet, add your images later. Use landscape or square images for best results.

## Update your details
Edit `app/page.jsx` to change project names, descriptions, education, tools, services, phone number and email.
Put your CV PDF at `public/cv.pdf`, then add a CV link in the navigation if needed.

## Deploy to Vercel
1. Create a GitHub repository and upload the contents of this folder.
2. Sign in at https://vercel.com and choose **Add New → Project**.
3. Import your GitHub repository.
4. Vercel should detect Next.js automatically. Keep the default build settings.
5. Click **Deploy**.

No environment variables are required.

## Notes
- This is a custom-coded starting point, not an automatic import of your Framer project.
- The project cards currently link to an email enquiry. Individual case-study pages can be added when you provide each project's process images and details.
