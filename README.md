# AI Content Moderation System

A minimal, production-ready content moderation system using Next.js and Groq AI.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` and add your Groq API key:
```
GROQ_API_KEY=your_groq_api_key_here
```

3. Run development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

1. Push code to GitHub
2. Import project in Vercel
3. Add `GROQ_API_KEY` environment variable in Vercel dashboard
4. Deploy

## Features

- Real-time AI-powered content moderation
- Detects offensive/vulgar language
- Rewrites inappropriate content into polite alternatives
- Side-by-side sender/receiver view
- Zero database required
- Vercel free tier compatible# manit0
