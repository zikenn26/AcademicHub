# Step-by-Step Guide: Push AcademicHub to GitHub

This guide will walk you through creating a GitHub repository and pushing your AcademicHub project to it.

## 📋 Prerequisites

- ✅ GitHub account (you mentioned you already have one)
- ✅ Git installed on your computer
- ✅ Your AcademicHub project ready

---

## Step 1: Check if Git is Installed

1. **Open PowerShell** (or Command Prompt)
2. **Type this command:**
```bash
git --version
```

3. **If you see a version number** (like `git version 2.42.0`), Git is installed! ✅
   - **Skip to Step 2**

4. **If you see an error**, install Git:
   - Download from: https://git-scm.com/download/win
   - Run the installer (use default settings)
   - Restart your terminal after installation

---

## Step 2: Configure Git (First Time Only)

You only need to do this once on your computer.

1. **Open PowerShell** in your project folder:
   - Navigate to: `C:\Users\rohan\OneDrive\Desktop\Gulshan`

2. **Set your name:**
```bash
git config --global user.name "Your Name"
```
   - Replace `"Your Name"` with your actual name (e.g., `"Rohan"`)

3. **Set your email:**
```bash
git config --global user.email "your.email@example.com"
```
   - Replace with the **email address you used for GitHub**

4. **Verify your settings:**
```bash
git config --global --list
```

---

## Step 3: Initialize Git in Your Project

1. **Open PowerShell** in your project folder:
```bash
cd "C:\Users\rohan\OneDrive\Desktop\Gulshan"
```

2. **Initialize Git repository:**
```bash
git init
```

3. **Check status:**
```bash
git status
```
   - You should see a list of files that are not tracked yet

---

## Step 4: Add Files to Git

1. **Add all files:**
```bash
git add .
```

2. **Create your first commit:**
```bash
git commit -m "Initial commit: AcademicHub project"
```

3. **Verify the commit:**
```bash
git log
```
   - You should see your commit message

---

## Step 5: Create GitHub Repository

### Option A: Using GitHub Website (Recommended for Beginners)

1. **Go to GitHub:**
   - Open your browser
   - Go to: https://github.com
   - **Sign in** to your account

2. **Create a new repository:**
   - Click the **"+"** icon in the top right corner
   - Select **"New repository"**

3. **Fill in repository details:**
   - **Repository name**: `AcademicHub` (or any name you prefer)
   - **Description**: `Academic Opportunities Aggregator - PhD, Conferences, Scholarships, Grants`
   - **Visibility**: 
     - Choose **Public** (anyone can see) or **Private** (only you can see)
   - **DO NOT** check:
     - ❌ "Add a README file" (we already have one)
     - ❌ "Add .gitignore" (we already have one)
     - ❌ "Choose a license" (optional, can add later)

4. **Click "Create repository"**

5. **Copy the repository URL:**
   - After creating, GitHub will show you a page with commands
   - **Copy the HTTPS URL** (looks like: `https://github.com/yourusername/AcademicHub.git`)
   - You'll need this in the next step

---

## Step 6: Connect Local Repository to GitHub

1. **In your PowerShell**, make sure you're in the project folder:
```bash
cd "C:\Users\rohan\OneDrive\Desktop\Gulshan"
```

2. **Add GitHub as remote:**
```bash
git remote add origin https://github.com/yourusername/AcademicHub.git
```
   - ⚠️ **Replace `yourusername`** with your actual GitHub username
   - ⚠️ **Replace `AcademicHub`** with your repository name if different

3. **Verify the remote:**
```bash
git remote -v
```
   - You should see your GitHub URL listed

---

## Step 7: Push Code to GitHub

1. **Push your code:**
```bash
git push -u origin main
```

2. **If you get an error about branch name:**
   - Some repositories use `master` instead of `main`
   - Try this instead:
```bash
git branch -M main
git push -u origin main
```

3. **If GitHub asks for authentication:**
   - **Option 1: Personal Access Token (Recommended)**
     - Go to: https://github.com/settings/tokens
     - Click "Generate new token" → "Generate new token (classic)"
     - Give it a name: "AcademicHub"
     - Select expiration: "90 days" (or "No expiration")
     - Check: `repo` (full control of private repositories)
     - Click "Generate token"
     - **Copy the token** (you won't see it again!)
     - When Git asks for password, **paste the token** instead

   - **Option 2: GitHub Desktop** (Easier for beginners)
     - Download: https://desktop.github.com/
     - Install and sign in
     - Use it to push instead of command line

4. **Wait for upload to complete**
   - You'll see progress messages
   - When done, you'll see: `Branch 'main' set up to track remote branch 'main' from 'origin'`

---

## Step 8: Verify on GitHub

1. **Go to your GitHub repository:**
   - Visit: `https://github.com/yourusername/AcademicHub`
   - You should see all your files!

2. **Check the README:**
   - Scroll down to see your README.md file
   - It should display nicely formatted

---

## 🎉 Success! Your Code is on GitHub

Your AcademicHub project is now on GitHub! You can:
- Share the repository link with others
- Clone it on other computers
- Continue making changes and pushing updates

---

## 📝 Making Future Changes

Whenever you make changes to your code:

1. **Check what changed:**
```bash
git status
```

2. **Add changed files:**
```bash
git add .
```

3. **Commit with a message:**
```bash
git commit -m "Description of what you changed"
```
   - Example: `git commit -m "Added new conference data"`

4. **Push to GitHub:**
```bash
git push
```

---

## 🔧 Troubleshooting

### Problem: "fatal: not a git repository"
**Solution:** Make sure you're in the project folder and run `git init`

### Problem: "remote origin already exists"
**Solution:** Remove and re-add:
```bash
git remote remove origin
git remote add origin https://github.com/yourusername/AcademicHub.git
```

### Problem: "Authentication failed"
**Solution:** 
- Use Personal Access Token instead of password
- Or use GitHub Desktop app

### Problem: "refusing to merge unrelated histories"
**Solution:**
```bash
git pull origin main --allow-unrelated-histories
git push -u origin main
```

### Problem: "branch 'main' does not exist"
**Solution:**
```bash
git branch -M main
git push -u origin main
```

---

## 📚 Additional Resources

- **Git Documentation**: https://git-scm.com/doc
- **GitHub Guides**: https://guides.github.com/
- **GitHub Desktop**: https://desktop.github.com/ (Easier GUI alternative)

---

## ✅ Quick Command Reference

```bash
# Navigate to project
cd "C:\Users\rohan\OneDrive\Desktop\Gulshan"

# Initialize Git
git init

# Add all files
git add .

# Commit
git commit -m "Your commit message"

# Add GitHub remote (replace with your URL)
git remote add origin https://github.com/yourusername/AcademicHub.git

# Push to GitHub
git push -u origin main

# Future updates
git add .
git commit -m "Update description"
git push
```

---

**Need Help?** Open an issue on GitHub or check the troubleshooting section above.

**Good luck with your project! 🚀**

