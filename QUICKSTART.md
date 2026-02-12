# 🚀 Quick Start Guide - TaskPilot AI

Get your TaskPilot AI application running in 5 minutes!

## Prerequisites

- Node.js 18+ installed ([Download](https://nodejs.org))
- npm (comes with Node.js)

## Installation Steps

### 1. Navigate to Project Directory

```bash
cd taskpilot-ai
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages including:

- React, React Router, React DOM
- Tailwind CSS
- Supabase client
- Recharts
- Lucide React icons
- React Hot Toast

### 3. Start Development Server

```bash
# Install (if not already done)
npm install

# Start dev server
npm run dev
# or run `npm start` to use the npm-friendly command
npm start
```

The application will start at `http://localhost:3000` (or the URL Vite prints to the console).

## 🎉 You're Ready!

The application runs in **demo mode** by default, which means:

- ✅ No Supabase configuration needed
- ✅ All features work out of the box
- ✅ Data is stored in browser memory
- ⚠️ Data will reset when you refresh the page

## Default Demo Credentials

The app will automatically log you in as a demo user. You can also sign up with any email/password combination in demo mode.

## Features to Try

1. **Dashboard**: View your task statistics and charts
2. **Tasks**: Create, edit, and manage tasks
3. **AI Assistant**: Enter a goal and get task suggestions
4. **Profile**: Update your user information
5. **Filters**: Filter tasks by status and priority

## Want to Use Real Database? (Optional)

To enable persistent data storage with Supabase:

1. **Create Supabase Project**
   - Sign up at [supabase.com](https://supabase.com)
   - Create a new project

2. **Configure Environment Variables**

   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your credentials:

   ```env
   VITE_SUPABASE_URL=your_project_url
   VITE_SUPABASE_ANON_KEY=your_anon_key
   ```

3. **Set Up Database**
   - Follow instructions in `SUPABASE_SETUP.md`
   - Run the SQL migrations provided

4. **Restart Dev Server**
   ```bash
   npm run dev
   ```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Common Issues

### Port Already in Use

If port 3000 is taken, Vite will automatically use the next available port. Check the console output.

### Dependencies Not Installing

Try clearing npm cache:

```bash
npm cache clean --force
npm install
```

### Styles Not Loading

Make sure Tailwind CSS processed correctly:

```bash
npm run dev
```

## Next Steps

- Read the full `README.md` for detailed documentation
- Check `PROJECT_STRUCTURE.md` to understand the codebase
- Customize the design in `tailwind.config.js`
- Add your own features and improvements!

## Need Help?

- Check the documentation files in the project
- Review the code comments
- Look at the examples in each component

---

Happy coding! 🎨✨
