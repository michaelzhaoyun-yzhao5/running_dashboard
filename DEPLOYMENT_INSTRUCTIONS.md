# Deployment Instructions

Your project is ready to deploy! Choose either Netlify or Vercel (both are free and easy).

---

## Option 1: Netlify (Recommended - Easiest)

### Step 1: Create a Netlify Account
1. Go to https://www.netlify.com/
2. Click "Sign up" and create a free account (you can use GitHub, GitLab, or email)

### Step 2: Deploy Your Site
1. Download all project files to your computer
2. Log in to Netlify: https://app.netlify.com/
3. Drag and drop your project folder directly onto the Netlify dashboard (where it says "Want to deploy a new site without connecting to Git? Drag and drop your site output folder here")
   - OR click "Add new site" > "Deploy manually" > drag your project folder

### Step 3: Configure Environment Variables
1. After deployment, go to "Site configuration" > "Environment variables"
2. Click "Add a variable" and add these two variables:
   - **Key:** `VITE_SUPABASE_URL`
   - **Value:** `https://0ec90b57d6e95fcbda19832f.supabase.co`

   - **Key:** `VITE_SUPABASE_ANON_KEY`
   - **Value:** `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJib2x0IiwicmVmIjoiMGVjOTBiNTdkNmU5NWZjYmRhMTk4MzJmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg4ODE1NzQsImV4cCI6MTc1ODg4MTU3NH0.9I8-U0x86Ak8t2DGaIk0HfvTSLsAyzdnz-Nw00mMkKw`

3. Click "Save" then go to "Deploys" and click "Trigger deploy" > "Deploy site"

### Step 4: Get Your Link
- Your site will be live at: `https://YOUR-SITE-NAME.netlify.app`
- You can customize the site name in "Site configuration" > "Site details" > "Change site name"
- Share this link with your team!

---

## Option 2: Vercel

### Step 1: Create a Vercel Account
1. Go to https://vercel.com/
2. Click "Sign up" and create a free account

### Step 2: Deploy Your Site
1. Download all project files to your computer
2. Install Vercel CLI: `npm install -g vercel`
3. Open terminal in your project folder
4. Run: `vercel`
5. Follow the prompts (press Enter to accept defaults)

### Step 3: Configure Environment Variables
1. Go to your Vercel dashboard: https://vercel.com/dashboard
2. Click on your project
3. Go to "Settings" > "Environment Variables"
4. Add these variables:
   - **Key:** `VITE_SUPABASE_URL`
   - **Value:** `https://0ec90b57d6e95fcbda19832f.supabase.co`

   - **Key:** `VITE_SUPABASE_ANON_KEY`
   - **Value:** `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJib2x0IiwicmVmIjoiMGVjOTBiNTdkNmU5NWZjYmRhMTk4MzJmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg4ODE1NzQsImV4cCI6MTc1ODg4MTU3NH0.9I8-U0x86Ak8t2DGaIk0HfvTSLsAyzdnz-Nw00mMkKw`

5. Redeploy: `vercel --prod`

### Step 4: Get Your Link
- Your site will be live at: `https://YOUR-PROJECT-NAME.vercel.app`
- Share this link with your team!

---

## Important Notes

- **Both platforms are completely free** for this type of project
- **Your team can access the site immediately** with no SSL warnings
- **Updates:** To update your site, just re-deploy using the same steps
- The database (Supabase) will continue to work with the new URL

## Need Help?

If you run into any issues during deployment, check:
1. Make sure you added BOTH environment variables correctly
2. Make sure the build completed successfully
3. Check the deployment logs for any error messages
