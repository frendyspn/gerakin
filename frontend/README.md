# Gerakin Admin Frontend

Modern React+TypeScript admin dashboard for Gerakin built with Vite and Tailwind CSS.

## Features

- ✅ React 18 with TypeScript
- ✅ Vite for fast development and optimized builds
- ✅ Tailwind CSS for styling
- ✅ React Router for SPA navigation
- ✅ JWT authentication with token refresh
- ✅ Role-based access control (RBAC)
- ✅ Responsive design
- ✅ ESM module support

## Prerequisites

- Node.js 16+ and npm 7+

## Installation

1. Clone or extract the project

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your API URL:
```
VITE_API_URL=http://localhost/api
```

## Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Build

Build for production:
```bash
npm run build
```

The optimized build will be in the `dist/` folder.

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── PrivateRoute.tsx # Route protection wrapper
│   └── DashboardLayout.tsx # Main dashboard layout
├── contexts/           # React Context API files
│   └── AuthContext.tsx  # Authentication context
├── pages/             # Page components
│   ├── Login.tsx
│   ├── Dashboard.tsx
│   └── TaxonomyProductPage.tsx
├── utils/             # Utility functions
│   ├── api.ts         # Axios instance with interceptors
│   └── auth.ts        # Auth token management
├── App.tsx            # Main app with routing
├── main.tsx           # Entry point
└── index.css          # Global styles with Tailwind
```

## Key Components

### Authentication Flow
1. User logs in via `/login`
2. JWT token stored in localStorage
3. `AuthContext` manages user state
4. `PrivateRoute` protects admin pages
5. API client automatically adds Bearer token

### Role-Based Access
Available roles:
- `super_admin` - Full access
- `admin_kga` - KGA admin
- `admin_kwarda` - KWARDA admin
- `mitra` - Partner
- `anggota` - Member
- `umum` - Public

## API Integration

The app connects to the backend at `/api/v1/` endpoints:
- Authentication: `/v1/login`, `/v1/refresh-token`
- Taxonomies: `/v1/terms`
- Products: `/v1/products`
- Orders: `/v1/orders`
- etc.

## Deployment

1. Build the app: `npm run build`
2. Copy `dist/` contents to web server (e.g., `/api/public/` or `/assets/`)
3. Update the entry HTML file to reference the new assets

---

For more info about the API, see [Backend Documentation](../api/docs/)
