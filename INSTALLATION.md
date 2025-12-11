# Installation Guide

This guide will walk you through setting up the Claude Skills Creator on your local machine.

## 📋 Prerequisites

Before you begin, make sure you have the following:

### Required Software
- **Node.js** (v18.0.0 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** - [Download here](https://git-scm.com/)

### Required Accounts
- **Supabase Account** - [Sign up for free](https://supabase.com/)

### System Requirements
- **Operating System**: Windows, macOS, or Linux
- **RAM**: 4GB minimum (8GB recommended)
- **Disk Space**: 500MB for dependencies

---

## 🚀 Step-by-Step Installation

### Step 1: Clone the Repository

Open your terminal and run:

```bash
git clone https://github.com/yourusername/claude-skills-creator.git
cd claude-skills-creator
```

### Step 2: Install Dependencies

Install all required npm packages:

```bash
npm install
```

Or if you prefer yarn:

```bash
yarn install
```

This will install all dependencies listed in `package.json`, including:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Supabase client libraries
- Monaco Editor
- And more...

**Expected time**: 2-5 minutes depending on your internet connection

---

### Step 3: Set Up Supabase Project

#### 3.1 Create a New Supabase Project

1. Go to [https://supabase.com/dashboard](https://supabase.com/dashboard)
2. Click **"New Project"**
3. Fill in the project details:
   - **Name**: `claude-skills-creator` (or your preferred name)
   - **Database Password**: Choose a strong password (save this!)
   - **Region**: Select the closest region to you
4. Click **"Create new project"**
5. Wait for the project to be provisioned (1-2 minutes)

#### 3.2 Get Your API Keys

Once your project is ready:

1. Go to **Project Settings** (gear icon in the sidebar)
2. Navigate to **API** section
3. You'll find two important keys:
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon/public key**: A long string starting with `eyJ...`
   - **service_role key**: Another long string (keep this secret!)

**⚠️ Important**: Never commit the `service_role` key to version control!

---

### Step 4: Configure Environment Variables

#### 4.1 Create Environment File

Copy the example environment file:

```bash
cp .env.example .env.local
```

On Windows (PowerShell):
```powershell
Copy-Item .env.example .env.local
```

#### 4.2 Edit Environment Variables

Open `.env.local` in your text editor and replace the placeholder values:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=Claude Skills Creator
```

**Replace**:
- `https://your-project-id.supabase.co` → Your actual Project URL
- `your-anon-key-here` → Your actual anon/public key
- `your-service-role-key-here` → Your actual service_role key

---

### Step 5: Set Up the Database

#### 5.1 Run Database Migrations

You have two options to set up the database schema:

**Option A: Using Supabase Dashboard (Recommended for beginners)**

1. Go to your Supabase project dashboard
2. Click on **SQL Editor** in the left sidebar
3. Click **"New query"**
4. Open the migration files in the `supabase/migrations/` folder
5. Copy and paste each migration file content in order:
   - `20241209_init_schema.sql`
   - `20241209_rls_policies.sql`
   - `20241209_claude_skills_format.sql`
   - (and any other migration files)
6. Click **"Run"** for each query
7. Verify no errors appear

**Option B: Using Supabase CLI (Advanced)**

If you have the Supabase CLI installed:

```bash
# Login to Supabase
supabase login

# Link your project
supabase link --project-ref your-project-id

# Push migrations
supabase db push
```

#### 5.2 Verify Database Setup

After running migrations, verify the tables were created:

1. Go to **Table Editor** in Supabase dashboard
2. You should see these tables:
   - `profiles`
   - `skills`
   - `skill_versions`
   - `categories`
   - `downloads`
   - `reviews`
   - `favorites`
   - `coupons`

---

### Step 6: Start the Development Server

Start the Next.js development server:

```bash
npm run dev
```

Or with yarn:

```bash
yarn dev
```

You should see output like:

```
  ▲ Next.js 14.2.18
  - Local:        http://localhost:3000
  - Ready in 2.5s
```

---

### Step 7: Access the Application

1. Open your web browser
2. Navigate to [http://localhost:3000](http://localhost:3000)
3. You should see the Claude Skills Creator landing page!

---

## ✅ Verification Steps

### Test Authentication

1. Click **"Get Started"** or **"Sign Up"**
2. Register a new account with:
   - Email address
   - Password (min 6 characters)
3. Check your email for verification (if enabled)
4. Log in with your credentials

### Test Skill Creation

1. After logging in, you'll see the dashboard
2. Click **"Create Skill"**
3. Fill out the metadata tab
4. Try adding an input field
5. Preview your skill
6. Export as ZIP

If all these steps work, congratulations! 🎉 Your installation is successful!

---

## 🐛 Troubleshooting

### Issue: "Module not found" errors

**Solution**:
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: "Invalid Supabase URL" or authentication errors

**Solution**:
- Double-check your `.env.local` file
- Ensure there are no extra spaces or quotes around the values
- Verify the keys are correct in Supabase dashboard
- Restart the dev server after changing env variables

### Issue: Database connection errors

**Solution**:
- Verify your Supabase project is active
- Check that migrations ran successfully
- Ensure RLS policies are enabled
- Check Supabase project status

### Issue: Port 3000 already in use

**Solution**:
```bash
# Use a different port
npm run dev -- -p 3001
```

Or kill the process using port 3000:

**Windows**:
```powershell
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Mac/Linux**:
```bash
lsof -ti:3000 | xargs kill -9
```

### Issue: Build errors or TypeScript errors

**Solution**:
```bash
# Clear Next.js cache
rm -rf .next

# Rebuild
npm run dev
```

### Issue: Styles not loading

**Solution**:
- Ensure Tailwind CSS is properly configured
- Check `tailwind.config.ts` exists
- Restart the dev server

---

## 📚 Additional Configuration

### Email Authentication (Optional)

To enable email verification:

1. Go to Supabase Dashboard → **Authentication** → **Settings**
2. Configure **Email Templates**
3. Set up **SMTP settings** (or use Supabase's default)
4. Enable **Email Confirmations**

### Custom Domain (Production)

For production deployment:

1. Update `NEXT_PUBLIC_APP_URL` in your environment variables
2. Configure your domain in Supabase → **Authentication** → **URL Configuration**
3. Add your domain to **Redirect URLs**

---

## 🔒 Security Best Practices

1. **Never commit `.env.local`** to version control
2. **Keep your `service_role` key secret** - it bypasses RLS
3. **Use strong passwords** for your Supabase project
4. **Enable 2FA** on your Supabase account
5. **Regularly update dependencies** for security patches

---

## 📦 Production Build

To create a production build:

```bash
# Build the application
npm run build

# Start production server
npm start
```

For deployment to Vercel, Netlify, or other platforms, see their respective documentation.

---

## 🆘 Getting Help

If you encounter issues not covered here:

1. **Check existing GitHub issues**: [GitHub Issues](https://github.com/yourusername/claude-skills-creator/issues)
2. **Create a new issue**: Provide detailed information about your problem
3. **Review documentation**: Check README.md and other docs
4. **Supabase docs**: [https://supabase.com/docs](https://supabase.com/docs)
5. **Next.js docs**: [https://nextjs.org/docs](https://nextjs.org/docs)

---

## ✨ Next Steps

Now that you have Claude Skills Creator running:

1. Explore the dashboard
2. Create your first skill
3. Experiment with different input types
4. Try the Monaco editor for prompts
5. Export and test your skills
6. Share your creations!

---

**Happy Skill Building! 🚀**

Created by B N Pramodh | [LinkedIn](https://linkedin.com/in/pramodh)
