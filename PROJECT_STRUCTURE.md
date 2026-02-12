# TaskPilot AI - Project Structure

## Complete Folder Structure

```
taskpilot-ai/
│
├── public/                           # Static assets
│   └── vite.svg                      # Default Vite icon (replace with logo)
│
├── src/
│   ├── components/
│   │   ├── auth/                     # Authentication components
│   │   │   ├── AuthForm.jsx          # Login/signup form
│   │   │   └── ProtectedRoute.jsx    # Route protection wrapper
│   │   │
│   │   ├── dashboard/                # Dashboard-specific components
│   │   │   ├── RecentTasks.jsx       # Recent tasks widget
│   │   │   ├── StatsCard.jsx         # Statistics card component
│   │   │   └── TaskChart.jsx         # Task completion chart
│   │   │
│   │   ├── layout/                   # Layout components
│   │   │   ├── AppLayout.jsx         # Main app layout wrapper
│   │   │   ├── Navbar.jsx            # Top navigation bar
│   │   │   └── Sidebar.jsx           # Side navigation menu
│   │   │
│   │   ├── tasks/                    # Task management components
│   │   │   ├── AIAssistant.jsx       # AI task suggestion widget
│   │   │   ├── TaskCard.jsx          # Individual task card
│   │   │   └── TaskForm.jsx          # Create/edit task form
│   │   │
│   │   └── ui/                       # Reusable UI components
│   │       ├── Badge.jsx             # Badge component
│   │       ├── Button.jsx            # Button component
│   │       ├── Card.jsx              # Card component
│   │       ├── Input.jsx             # Input component
│   │       ├── Loading.jsx           # Loading states
│   │       └── Modal.jsx             # Modal dialog
│   │
│   ├── context/                      # React Context providers
│   │   ├── AuthContext.jsx           # Authentication state
│   │   └── TaskContext.jsx           # Task management state
│   │
│   ├── hooks/                        # Custom React hooks
│   │   ├── useAI.js                  # AI features hook
│   │   └── useForm.js                # Form handling hook
│   │
│   ├── pages/                        # Page components
│   │   ├── About.jsx                 # About page
│   │   ├── Auth.jsx                  # Authentication page
│   │   ├── Dashboard.jsx             # Dashboard page
│   │   ├── Home.jsx                  # Landing page
│   │   ├── Profile.jsx               # User profile page
│   │   └── Tasks.jsx                 # Tasks management page
│   │
│   ├── services/                     # API and service layer
│   │   ├── aiService.js              # AI task suggestions
│   │   ├── authService.js            # Authentication service
│   │   ├── supabase.js               # Supabase client
│   │   └── taskService.js            # Task CRUD operations
│   │
│   ├── utils/                        # Utility functions
│   │   └── helpers.js                # Helper functions
│   │
│   ├── App.jsx                       # Main app component
│   ├── main.jsx                      # Application entry point
│   └── index.css                     # Global styles
│
├── .env.example                      # Environment variables template
├── .gitignore                        # Git ignore rules
├── index.html                        # HTML template
├── package.json                      # Dependencies and scripts
├── postcss.config.js                 # PostCSS configuration
├── README.md                         # Project documentation
├── SUPABASE_SETUP.md                 # Supabase setup guide
├── tailwind.config.js                # Tailwind CSS configuration
└── vite.config.js                    # Vite configuration
```

## Component Architecture

### Authentication Flow
```
Auth.jsx (page)
  └── AuthForm.jsx
      ├── Uses: useAuth() context
      └── Submits to: authService.signIn() / signUp()
```

### Task Management Flow
```
Tasks.jsx (page)
  ├── Uses: useTasks() context
  ├── AIAssistant.jsx
  │   └── Uses: useAI() hook
  ├── TaskCard.jsx
  │   └── TaskForm.jsx (in Modal)
  └── Filters & Actions
```

### Dashboard Flow
```
Dashboard.jsx (page)
  ├── Uses: useTasks() context
  ├── StatsCard.jsx (×4)
  ├── TaskChart.jsx
  └── RecentTasks.jsx
```

## State Management

### Global State (Context API)
- **AuthContext**: User authentication state
- **TaskContext**: Tasks, filters, CRUD operations

### Local State (useState)
- Component-level UI state
- Form inputs
- Modal visibility
- Loading states

## Service Layer

### Supabase Services
- **authService**: Sign up, sign in, sign out, profile updates
- **taskService**: CRUD operations for tasks
- **supabase**: Client configuration

### AI Service
- **aiService**: Task suggestions, productivity analysis

## Key Features Implementation

### 1. Authentication
- Supabase Auth integration
- Protected routes
- Demo mode fallback

### 2. Task Management
- Create, read, update, delete tasks
- Status and priority filtering
- Due date tracking

### 3. AI Assistant
- Goal-based task generation
- Productivity insights
- Smart suggestions

### 4. Dashboard
- Statistics cards
- Weekly completion chart
- Recent tasks list

### 5. Profile Management
- User information editing
- Avatar display
- Bio updates

## Styling Approach

### Tailwind CSS
- Utility-first approach
- Custom design system
- Responsive breakpoints

### Design Tokens
```javascript
Primary: Indigo (#4f46e5)
Success: Green (#10b981)
Warning: Yellow (#f59e0b)
Danger: Red (#ef4444)
Dark: Slate grays
```

### Typography
- Display: Lexend (headings)
- Body: DM Sans (text)

## Routing Structure

```
/ (public)              → Home.jsx
/auth (public)          → Auth.jsx
/dashboard (protected)  → Dashboard.jsx
/tasks (protected)      → Tasks.jsx
/profile (protected)    → Profile.jsx
/about (protected)      → About.jsx
```

## Build Configuration

### Vite
- Fast HMR (Hot Module Replacement)
- Optimized builds
- ES modules

### Tailwind CSS
- JIT (Just-In-Time) compilation
- PurgeCSS in production
- Custom configuration

## Data Flow

1. **User Action** → Component
2. **Component** → Context/Hook
3. **Context** → Service
4. **Service** → Supabase/API
5. **Response** → Context → Component
6. **Component** → UI Update

## Best Practices Implemented

✅ Modular component structure
✅ Reusable UI components
✅ Custom hooks for logic
✅ Service layer for API calls
✅ Context for global state
✅ Protected routes
✅ Error handling
✅ Loading states
✅ Responsive design
✅ Accessibility considerations
✅ Clean code organization
