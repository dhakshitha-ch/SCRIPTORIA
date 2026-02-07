# 🚀 How to Push Scriptoria to GitHub

I attempted to push your code, but **Git is not installed** on this machine. To complete the upload to your repository, please follow these simple steps:

### 1. Install Git
Download and install Git from the official website:
👉 **[https://git-scm.com/downloads](https://git-scm.com/downloads)**

*(During installation, you can just keep the default settings by clicking 'Next'.)*

### 2. Push Your Code
Once installed, open a terminal (PowerShell or CMD) and run these commands one by one:

```bash
# 1. Go to your project folder
cd "c:\Users\chall\OneDrive\Desktop\SCRIPTORIA\app"

# 2. Initialize Git
git init

# 3. Add all files
git add .

# 4. Create your first commit
git commit -m "Initial commit - Scriptoria AI Platform"

# 5. Set the branch to main
git branch -M main

# 6. Add your GitHub repository as the remote
git remote add origin https://github.com/dhakshitha-ch/SCRIPTORIA.git

# 7. Push the code
# (A popup might appear asking you to log in to GitHub)
git push -u origin main
```

---

### 📦 Complete Project Note
I have consolidated your files for you. The `app` folder now contains:
- ✅ **The Full Application Code** (Next.js, Groq API, etc.)
- ✅ **Documentation**: I moved your PRD and Logo into `app/docs/` so they are part of the repository.
- ✅ **Security**: The `.env.local` file is automatically ignored to keep your API keys safe.

**Once you run the commands above, everything will be live on GitHub!**
