# Team Task Manager - Frontend

A modern, responsive React frontend for team task management with a beautiful SaaS-style UI.

## Features

- **Modern UI/UX** - Clean, professional design inspired by Linear and Jira
- **Responsive Design** - Works perfectly on mobile, tablet, and desktop
- **Real-time Updates** - Instant feedback with toast notifications
- **Protected Routes** - Secure authentication flow
- **Role-Based UI** - Different views for admin and member roles
- **Dashboard Analytics** - Visual statistics and progress tracking
- **Task Management** - Complete CRUD operations with filters
- **Project Management** - Organize work into projects
- **Team View** - See all team members across projects

## Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API calls
- **Lucide React** - Beautiful icon library
- **React Hot Toast** - Elegant toast notifications

## Design System

### Colors
- **Primary**: #6366f1 (Indigo)
- **Success**: #22c55e (Green)
- **Warning**: #f59e0b (Amber)
- **Danger**: #ef4444 (Red)
- **Background**: #0f172a (Dark Blue)
- **Card**: #1e293b (Slate)

### Typography
- **Font**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700

## Installation

### Prerequisites
- Node.js 16+ and npm

### Setup Steps

1. **Navigate to frontend directory**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**

Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Edit `.env`:
```
VITE_API_URL=http://localhost:8000
```

For production, update to your backend URL:
```
VITE_API_URL=https://your-backend-url.railway.app
```

4. **Start development server**
```bash
npm run dev
```

The app will open at: `http://localhost:3000`

## Available Scripts

### Development
```bash
npm run dev
```
Starts the development server with hot reload.

### Build
```bash
npm run build
```
Creates an optimized production build in the `dist` folder.

### Preview
```bash
npm run preview
```
Preview the production build locally.

## Project Structure

```
frontend/
├── src/
│   ├── api/
│   │   └── axios.js              # Axios configuration
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Sidebar.jsx       # Navigation sidebar
│   │   │   └── Navbar.jsx        # Top navigation bar
│   │   ├── dashboard/            # Dashboard components
│   │   ├── projects/             # Project components
│   │   ├── tasks/                # Task components
│   │   ├── ui/                   # Reusable UI components
│   │   └── common/               # Common components
│   ├── context/
│   │   └── AuthContext.jsx       # Authentication context
│   ├── pages/
│   │   ├── Login.jsx             # Login page
│   │   ├── Register.jsx          # Registration page
│   │   ├── Dashboard.jsx         # Dashboard page
│   │   ├── Projects.jsx          # Projects page
│   │   ├── Tasks.jsx             # Tasks page
│   │   └── Team.jsx              # Team page
│   ├── routes/
│   │   └── ProtectedRoute.jsx    # Route protection
│   ├── layouts/
│   │   └── MainLayout.jsx        # Main app layout
│   ├── App.jsx                   # Root component
│   ├── main.jsx                  # Entry point
│   └── index.css                 # Global styles
├── public/                       # Static assets
├── index.html                    # HTML template
├── package.json                  # Dependencies
├── vite.config.js               # Vite configuration
├── tailwind.config.js           # Tailwind configuration
├── postcss.config.js            # PostCSS configuration
├── .env                         # Environment variables
└── README.md                    # This file
```

## Pages

### Login & Register
- Clean authentication forms
- Form validation
- Demo account credentials displayed
- Persistent login with localStorage

### Dashboard
- Statistics cards (projects, tasks, completion rate)
- Progress bar visualization
- Recent tasks table
- Overdue task highlighting

### Projects
- Grid layout of project cards
- Create, edit, delete projects (admin only)
- Member count display
- Search and filter capabilities

### Tasks
- Comprehensive task table
- Status and priority badges
- Filters (status, priority, project)
- Create, edit, delete tasks
- Deadline tracking with overdue indicators
- Role-based permissions

### Team
- View all team members
- Organized by project
- Member roles displayed
- Contact information

## Authentication

### Login Flow
1. User enters credentials
2. API validates and returns JWT token
3. Token stored in localStorage
4. User redirected to dashboard
5. Token included in all API requests

### Protected Routes
- Unauthenticated users redirected to login
- Token validation on each request
- Automatic logout on 401 errors

## API Integration

### Axios Configuration
- Base URL from environment variable
- Automatic token injection
- Global error handling
- Response interceptors

### API Endpoints Used
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user
- `GET /api/dashboard/stats` - Dashboard statistics
- `GET /api/dashboard/recent-tasks` - Recent tasks
- `GET /api/projects` - List projects
- `POST /api/projects` - Create project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project
- `GET /api/tasks` - List tasks
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

## Responsive Design

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Mobile Features
- Collapsible sidebar
- Touch-friendly buttons
- Optimized layouts
- Responsive tables

## Deployment

### Vercel (Recommended)

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Login to Vercel**
```bash
vercel login
```

3. **Deploy**
```bash
vercel
```

4. **Set environment variables**
In Vercel dashboard:
- Add `VITE_API_URL` with your backend URL

5. **Deploy to production**
```bash
vercel --prod
```

### Netlify

1. **Build the project**
```bash
npm run build
```

2. **Deploy dist folder**
- Drag and drop `dist` folder to Netlify
- Or use Netlify CLI

3. **Configure**
- Build command: `npm run build`
- Publish directory: `dist`
- Add environment variable: `VITE_API_URL`

### Manual Deployment

1. **Build**
```bash
npm run build
```

2. **Upload**
Upload the `dist` folder to your hosting provider.

3. **Configure**
Ensure your server serves `index.html` for all routes (SPA routing).

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| VITE_API_URL | Backend API URL | http://localhost:8000 |

## Customization

### Colors
Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#6366f1',
      // Add your colors
    }
  }
}
```

### Fonts
Edit `index.html` to change Google Fonts import.

### Logo
Replace "TaskFlow" text in `Sidebar.jsx` with your logo component.

## Performance Optimization

- **Code Splitting** - Automatic with Vite
- **Lazy Loading** - Routes loaded on demand
- **Asset Optimization** - Images and fonts optimized
- **Caching** - Service worker for offline support (optional)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### API Connection Issues
- Verify `VITE_API_URL` is correct
- Check CORS settings on backend
- Ensure backend is running

### Build Errors
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear cache: `rm -rf dist`
- Update dependencies: `npm update`

### Styling Issues
- Rebuild Tailwind: `npm run build`
- Check browser console for errors
- Verify Tailwind configuration

## Demo Accounts

After seeding the backend:
- **Admin**: admin@example.com / password123
- **Member**: john@example.com / password123

## Features by Role

### Admin
- Full access to all features
- Create/edit/delete projects
- Create/edit/delete tasks
- Assign tasks to members
- View all projects and tasks

### Member
- View assigned projects
- View assigned tasks
- Update task status
- View team members
- Limited modification rights

## Best Practices

- Keep components small and focused
- Use custom hooks for reusable logic
- Implement error boundaries
- Add loading states
- Handle edge cases
- Write meaningful commit messages

## Future Enhancements

- Real-time updates with WebSockets
- Drag-and-drop task boards
- File attachments
- Comments and activity feed
- Email notifications
- Dark/light theme toggle
- Advanced filtering and search
- Export to CSV/PDF
- Calendar view
- Time tracking

## Support

For issues or questions:
- Check browser console for errors
- Verify API connectivity
- Review environment variables
- Check network tab in DevTools

## License

MIT License
