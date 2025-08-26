# 🚀 QUICK DEPLOYMENT GUIDE

## Option 1: Render (Recommended - Free & Fast)

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### Step 2: Deploy on Render
1. Go to [render.com](https://render.com) and sign up/login
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Fill in:
   - **Name**: `contact-form-app`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Click "Create Web Service"

### Step 3: Add Environment Variables
In Render dashboard, add:
- `GMAIL_USER`: Your Gmail address
- `GMAIL_PASS`: Your Gmail app password
- `NODE_ENV`: `production`

## Option 2: Railway (Alternative - Free)

1. Go to [railway.app](https://railway.app)
2. Connect GitHub repo
3. Deploy automatically

## Option 3: Heroku (Paid)

1. Install Heroku CLI
2. Run: `heroku create your-app-name`
3. Run: `git push heroku main`

## ⚠️ Important Notes

- **Gmail**: Use App Password, not regular password
- **Environment Variables**: Set in hosting platform dashboard
- **Port**: Most platforms auto-assign port via `process.env.PORT`

## 🔗 Your App Will Be Available At:
- Render: `https://your-app-name.onrender.com`
- Railway: `https://your-app-name.railway.app`
- Heroku: `https://your-app-name.herokuapp.com`
