# Supabase Setup Guide

This guide will help you set up Supabase for the TaskPilot AI application.

## Step 1: Create a Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign up or log in
3. Click "New Project"
4. Fill in your project details:
   - Name: TaskPilot AI
   - Database Password: (create a strong password)
   - Region: Choose closest to your users
5. Click "Create new project"

## Step 2: Get Your API Credentials

1. Go to Project Settings > API
2. Copy your:
   - Project URL (under "Project URL")
   - Anon/Public Key (under "Project API keys")

## Step 3: Configure Environment Variables

1. Create a `.env` file in the root directory
2. Add your credentials:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

## Step 4: Create Database Tables

1. Go to SQL Editor in your Supabase dashboard
2. Run the following SQL:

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

-- Create policies for tasks table
create policy "Users can read own tasks"
  on tasks for select
  using (auth.uid() = user_id);

create policy "Users can insert own tasks"
  on tasks for insert
  with check (auth.uid() = user_id);

create policy "Users can update own tasks"
  on tasks for update
  using (auth.uid() = user_id);

create policy "Users can delete own tasks"
  on tasks for delete
  using (auth.uid() = user_id);
```

## Step 5: Configure Email Templates (Optional)

1. Go to Authentication > Email Templates
2. Customize the confirmation and reset password emails
3. Make sure "Enable email confirmations" is toggled based on your preference

## Step 6: Test Your Setup

1. Start your development server: `npm run dev`
2. Try signing up with a new account
3. Create a task and verify it appears in your Supabase database

## Troubleshooting

### Error: "Invalid API key"
- Double-check your API key in the `.env` file
- Make sure you're using the Anon/Public key, not the Service Role key
- Restart your dev server after changing environment variables

### Error: "Row Level Security policy violation"
- Make sure all RLS policies are created correctly
- Verify that `auth.uid()` is being used correctly in policies

### Tasks not appearing
- Check the browser console for errors
- Verify the user is authenticated
- Check the Supabase Table Editor to see if tasks are being created

## Security Best Practices

1. **Never commit `.env` files** - They contain sensitive credentials
2. **Use Row Level Security** - Always enable RLS on tables with user data
3. **Validate on both client and server** - Don't trust client-side validation alone
4. **Use the Anon key in frontend** - Never use the Service Role key in client code

## Additional Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase Auth Guide](https://supabase.com/docs/guides/auth)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)
