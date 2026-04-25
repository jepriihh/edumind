#!/usr/bin/env bash

# This file is just for reference. To start the app, run: npm run dev

# ╔═══════════════════════════════════════════════════════════════════════╗

# ║ 🧠 EduMind - Getting Started ║

# ║ Mental Health Platform for Students ║

# ╚═══════════════════════════════════════════════════════════════════════╝

# ===========================================================================

# 🚀 QUICK START (3 Steps)

# ===========================================================================

# Step 1: Install dependencies

npm install

# Step 2: Run development server

npm run dev

# Step 3: Open in browser

# Go to http://localhost:3000

# ===========================================================================

# 📱 ACCESSING THE APP

# ===========================================================================

# Local Development:

# http://localhost:3000

#

# Network Access (from other devices):

# http://192.168.110.7:3000

#

# These IPs change based on your network. Check npm run dev output.

# ===========================================================================

# 🧪 TESTING FEATURES

# ===========================================================================

# 1. Landing Page

# URL: http://localhost:3000/

# ✓ View features, CTA buttons, benefits section

# 2. Login / Register

# Login: http://localhost:3000/login

# - Select: Student (👨‍🎓) or Teacher (👩‍🏫)

# - Click: \"Akses Demo\" for instant access

# Register: http://localhost:3000/register

# - Fill form and submit

# 3. Student Dashboard

# URL: http://localhost:3000/dashboard

# - Greeting with date

# - Today's mood summary

# - Weekly mood chart

# - Quick action buttons

# 4. Journal (Sentiment Analysis)

# URL: http://localhost:3000/jurnal

# - Write feeling/emotion

# - Get sentiment analysis (😊 Positive / 😐 Neutral / 😔 Negative)

# - View history of all entries

# 5. Mood Tracking

# URL: http://localhost:3000/mood-tracking

# - Select mood (5 emoji options)

# - View weekly/monthly charts

# - See statistics

# 6. Chatbot

# URL: http://localhost:3000/chatbot

# - Chat with empathetic bot

# - Different responses based on sentiment

# - Realistic typing delay

# 7. EduNews

# URL: http://localhost:3000/edunews

# - Read articles about mental health

# - Open full article in modal

# - Subscribe to newsletter (demo)

# 8. Teacher Dashboard

# URL: http://localhost:3000/dashboard-guru

# - Login with role \"Guru BK\"

# - See class statistics

# - Identify at-risk students

# - View class mood trends

# ===========================================================================

# 🎨 CUSTOMIZATION EXAMPLES

# ===========================================================================

# Change Primary Color:

# Find: className=\"bg-blue-500\"

# Replace with: className=\"bg-purple-500\"

# Or edit: tailwind.config.js

# Change App Title:

# File: src/app/layout.tsx

# Edit: metadata.title = \"YourApp Name\"

# Add Sentiment Keyword:

# File: src/data/dummy.ts

# Add to: positiveWords or negativeWords array

# Add Education Article:

# File: src/data/dummy.ts

# Add object to: eduNewsArticles array

# More customization? See: CUSTOMIZATION.md

# ===========================================================================

# 📚 DOCUMENTATION

# ===========================================================================

# Main Documentation Files:

# • README_EDUMIND.md Full project overview

# • QUICK_START.md 5-minute quickstart

# • INSTALLATION.md Setup & deployment guide

# • USER_GUIDE.md How to use features

# • CUSTOMIZATION.md How to modify app

# • FEATURES.md Detailed feature docs

# • PROJECT_SUMMARY.md Project statistics

# • GETTING_STARTED.md This file!

# ===========================================================================

# 🔧 USEFUL COMMANDS

# ===========================================================================

# Development:

npm run dev # Start dev server (http://localhost:3000)

# Production:

npm run build # Build optimized app
npm start # Run production build

# Code Quality:

npm run lint # Check code quality

# ===========================================================================

# 🐛 TROUBLESHOOTING

# ===========================================================================

# Port 3000 already in use?

npm run dev -- -p 3001 # Use port 3001 instead

# Modules not found?

npm install # Reinstall dependencies

# Styles not applying?

# 1. Restart dev server (Ctrl+C, then npm run dev)

# 2. Clear cache: Delete .next folder

# 3. Hard refresh browser (Ctrl+Shift+R)

# TypeScript errors?

# Most will fix on save. Check if file has:

# 'use client'; (at top of file if using hooks)

# See INSTALLATION.md for more troubleshooting

# ===========================================================================

# 📊 FEATURES AT A GLANCE

# ===========================================================================

# ✅ Sentiment Analysis - AI detects mood from text (positive/neutral/negative)

# ✅ Mood Tracking - Track daily moods with charts & statistics

# ✅ Journal System - Write emotions with auto-analysis

# ✅ Chatbot - Smart, empathetic bot responses

# ✅ Teacher Dashboard - Monitor student mental health

# ✅ Responsive Design - Works on mobile, tablet, desktop

# ✅ Dark Mode - Automatic dark/light theme

# ✅ Educational Content - Curated articles about mental health

# ✅ Modern UI - Clean, minimalist design

# ✅ No Backend Required - Demo works with dummy data

# ===========================================================================

# 🎯 NEXT STEPS

# ===========================================================================

# After running the app:

#

# 1. ✓ Test all features (login, journal, mood, chat, etc)

# 2. ✓ Check responsive design (resize window, test on phone)

# 3. ✓ Read documentation (CUSTOMIZATION.md for changes)

# 4. ✓ Modify as needed (colors, content, features)

# 5. ✓ Connect to backend API (if not just demo)

# 6. ✓ Deploy to production (Vercel recommended)

# ===========================================================================

# 🚀 DEPLOYMENT

# ===========================================================================

# Easiest: Deploy to Vercel

# 1. Push code to GitHub

# 2. Go to vercel.com

# 3. Connect your GitHub repo

# 4. Click \"Deploy\"

# 5. Your app is live!

# Alternative platforms:

# • Netlify (netlify.com)

# • AWS Amplify (aws.amazon.com/amplify)

# • Railway (railway.app)

# • Heroku (heroku.com)

# ===========================================================================

# 📞 SUPPORT

# ===========================================================================

# • Read documentation files

# • Check code comments

# • See INSTALLATION.md troubleshooting

# • Visit official docs:

# - Next.js: https://nextjs.org/docs

# - React: https://react.dev

# - Tailwind: https://tailwindcss.com

# - TypeScript: https://www.typescriptlang.org/docs

# ===========================================================================

# 💙 SUCCESS!

# ===========================================================================

# Your EduMind application is ready!

#

# What you have:

# ✅ 9 fully functional pages

# ✅ 8 reusable components

# ✅ Sentiment analysis engine

# ✅ Complete documentation

# ✅ Mobile-responsive design

# ✅ Dark mode support

# ✅ Ready to customize

# ✅ Easy to deploy

#

# Happy coding! 🎉

# ===========================================================================

# 📝 QUICK REFERENCE

# ===========================================================================

# Directory Structure:

# edumind/

# ├── src/

# │ ├── app/ Pages

# │ ├── components/ Reusable UI components

# │ └── data/ Dummy data & utilities

# ├── public/ Static files

# └── (config files) JSON configs

# Key Files to Edit:

# • src/app/layout.tsx - App title & metadata

# • src/data/dummy.ts - Data & keywords

# • globals.css - Global styles

# • tailwind.config.js - Color customization

# • src/components/\*.tsx - Component styling

# Tech Stack:

# • Next.js 16.2 - React framework

# • React 19 - UI library

# • Tailwind CSS 4 - Styling

# • TypeScript 5 - Type safety

# ===========================================================================

# 🎉 START BUILDING!

# ===========================================================================

# Run this now:

npm run dev

# Open this in browser:

# http://localhost:3000

# Then explore all the features! 🚀

# ===========================================================================
