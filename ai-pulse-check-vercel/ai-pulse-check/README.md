# AI Pulse Check — by Sushanth Varma

A dynamic AI assessment survey that benchmarks users against live industry data and generates personalised AI maturity reports with career intelligence.

## Deploy to Vercel (5 minutes)

### Step 1: Get an Anthropic API Key
1. Go to [console.anthropic.com](https://console.anthropic.com/)
2. Create an account (or sign in)
3. Go to **API Keys** → **Create Key**
4. Copy the key (starts with `sk-ant-...`)

### Step 2: Push to GitHub
```bash
# Unzip this project
cd ai-pulse-check

# Init git repo
git init
git add .
git commit -m "AI Pulse Check v1"

# Create a repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/ai-pulse-check.git
git push -u origin main
```

### Step 3: Deploy on Vercel
1. Go to [vercel.com](https://vercel.com/) → Sign in with GitHub
2. Click **"Add New Project"**
3. Import your `ai-pulse-check` repo
4. In **Environment Variables**, add:
   - Key: `ANTHROPIC_API_KEY`
   - Value: `sk-ant-...` (your key from Step 1)
5. Click **Deploy**
6. Wait 1-2 minutes → your app is live!

### Step 4: Share
Your app will be at `https://ai-pulse-check.vercel.app` (or custom domain).
Share the link with friends and colleagues!

## Local Development
```bash
npm install
cp .env.example .env.local
# Edit .env.local with your Anthropic API key
npm run dev
# Open http://localhost:3000
```

## Features
- Dynamic survey with branching logic (19 questions, adapts based on answers)
- Real-time benchmarking via Claude API + web search
- Progressive report loading with engaging AI content
- Salary intelligence (₹ LPA), career paths, live job data
- Learning path + certification recommendations
- PDF download with full branding
- Admin dashboard (tap "AI PULSE CHECK" header 5x)
- Response tracking via localStorage

## Tech Stack
- Next.js 14 (App Router)
- React 18
- Anthropic Claude API (Sonnet 4) with web search
- No database needed (localStorage for analytics)
