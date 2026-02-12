# TaskPilot AI - Smart Task Management Application

A modern, full-stack task management application with AI-powered features built with React, Vite, Tailwind CSS, and Supabase.

![TaskPilot AI](https://via.placeholder.com/800x400/4f46e5/ffffff?text=TaskPilot+AI)

## 🚀 Features

- **Authentication**: Secure user signup/login with Supabase Auth
- **Task Management**: Full CRUD operations for tasks
- **AI Suggestions**: Smart task recommendations based on goals
- **Priority & Status Filters**: Organize tasks efficiently
- **Dashboard Analytics**: Visualize productivity with charts
- **Profile Management**: Customize user profile and settings
- **Responsive Design**: Works seamlessly on all devices
- **Real-time Updates**: Instant synchronization across sessions

## 🛠️ Tech Stack

### Frontend

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first styling
- **Recharts** - Data visualization
- **Lucide React** - Icon library

### Backend

- **Supabase** - Authentication & Database
- **PostgreSQL** - Database (via Supabase)

### State Management

- **Context API** - Global state
- **useReducer** - Complex state logic

## 📦 Installation

### Prerequisites

- Node.js 18+ and npm
- Supabase account (optional - works in demo mode without it)

### Setup Steps

1. **Clone the repository**

```bash
git clone <repository-url>
cd taskpilot-ai
```

2. **Install dependencies**

```bash
npm install
```

3. **Configure Supabase (Optional)**

If you want to use real authentication and database:

- Create a new project at [supabase.com](https://supabase.com)
- Copy `.env.example` to `.env`
- Add your Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

- Run the database migration (see Database Setup below)

**Note**: The app works in demo mode without Supabase configuration. All data will be stored in memory.

4. **Start development server**

```bash
# Install (if not already done)
npm install

# Start dev server
npm run dev
# or use the npm-friendly command:
npm start
```

5. **Open your browser**
   The dev server will open automatically at `http://localhost:3000` (or use the URL Vite prints to the console).

## 🗄️ Database Setup

If using Supabase, create the following table:

```sql
-- Create tasks table
create table tasks (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users not null,
  title text not null,
  description text,
  status text not null default 'Pending',
  priority text not null default 'Medium',
  due_date date not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table tasks enable row level security;

-- Create policy for users to read their own tasks
create policy "Users can read own tasks"
  on tasks for select
  using (auth.uid() = user_id);

-- Create policy for users to insert their own tasks
create policy "Users can insert own tasks"
  on tasks for insert
  with check (auth.uid() = user_id);

-- Create policy for users to update their own tasks
create policy "Users can update own tasks"
  on tasks for update
  using (auth.uid() = user_id);

-- Create policy for users to delete their own tasks
create policy "Users can delete own tasks"
  on tasks for delete
  using (auth.uid() = user_id);
```

## 📁 Project Structure

```
taskpilot-ai/
├── src/
│   ├── components/
│   │   ├── ui/              # Reusable UI components
│   │   ├── layout/          # Layout components (Sidebar, Navbar)
│   │   ├── tasks/           # Task-related components
│   │   ├── dashboard/       # Dashboard components
│   │   └── auth/            # Authentication components
│   ├── context/             # React Context (Auth, Tasks)
│   ├── hooks/               # Custom React hooks
│   ├── pages/               # Page components
│   ├── services/            # API services (Supabase, AI)
│   ├── utils/               # Utility functions
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── .env.example             # Environment variables template
├── package.json             # Dependencies
├── tailwind.config.js       # Tailwind configuration
├── vite.config.js           # Vite configuration
└── README.md                # This file
```

## 🎨 Design System

### Colors

- **Primary**: Indigo (#4f46e5)
- **Success**: Green (#10b981)
- **Warning**: Yellow (#f59e0b)
- **Danger**: Red (#ef4444)

### Typography

- **Display**: Lexend (headings)
- **Body**: DM Sans (body text)

## 🤖 AI Features

The AI Assistant helps you break down goals into actionable tasks:

1. Enter your goal (e.g., "learn React")
2. AI generates relevant task suggestions
3. Add suggestions to your task list with one click

The AI uses keyword matching and predefined templates to generate contextual suggestions.

## 🔐 Authentication

- **Demo Mode**: Works without Supabase (data stored in memory)
- **Supabase Auth**: Full authentication with email/password
- **Protected Routes**: Automatic redirection for unauthorized access

## 📱 Responsive Design

The app is fully responsive and works on:

- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🚀 Build for Production

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use this project for learning or production.

## 🙏 Acknowledgments

- Icons by [Lucide](https://lucide.dev)
- Charts by [Recharts](https://recharts.org)
- Backend by [Supabase](https://supabase.com)
- Styling by [Tailwind CSS](https://tailwindcss.com)

---

Built with ❤️ using React and modern web technologies
