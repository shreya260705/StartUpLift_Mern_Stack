# StartupLift

StartupLift is a startup support platform built with the MERN stack for founders, mentors, and administrators. It brings startup profiles, mentorship, learning resources, programs, tasks, sessions, messaging, and funding workflows together in one application.

**Live demo:** [startup-lift.vercel.app](https://startup-lift.vercel.app/)  
**GitHub repository:** [shreya260705/StartUpLift_Mern_Stack](https://github.com/shreya260705/StartUpLift_Mern_Stack)

## The problem

Early-stage founders often have to coordinate mentorship, startup information, learning material, and fundraising across separate tools. StartupLift provides a shared place where founders can present their startup and work with mentors, while administrators manage platform users and content.

## Implemented features and workflows

- **Accounts and sign-in:** Register and log in with email/password, verify email, use Google OAuth, and use phone authentication through Firebase. Password recovery includes email and OTP-related flows.
- **Founder/user dashboard:** Maintain a startup profile, view programs, discover mentors and startups, access resources, track milestones/tasks, network, and chat.
- **Mentor dashboard:** Review mentorship and funding requests, view connected startups and mentees, arrange sessions, assign and review tasks, share resources, and message users.
- **Funding workflow:** Create a Razorpay order and verify the payment response through the backend.
- **Admin dashboard:** Manage users, mentors, startups, programs, sessions, resources, settings, reports, and security logs.
- **Public discovery and contact:** Browse the landing page and startup listings, and submit the contact form.
- **Interface:** Responsive dashboard views, theme support, and animated UI components.

Availability of third-party integrations depends on their credentials and provider configuration. The presence of a UI or route does not imply that a provider-backed workflow was tested in this environment.

## Technology

**Core stack**

- MongoDB with Mongoose
- Express 5 and Node.js
- React 19 and Vite

**Other libraries and integrations used**

- React Router, Axios, Tailwind CSS 4, Framer Motion, Lucide React, Recharts, and React Player
- JSON Web Tokens (`jsonwebtoken`), `bcryptjs`, Passport with Google OAuth, and `express-session`
- Firebase Authentication and Firebase Admin
- Nodemailer for email, Twilio for SMS, and Razorpay for payments
- Multer for multipart file uploads

Versions are maintained in the frontend and backend `package.json` files.

## Architecture

The application code is under `StartupLift1/`, split into independently run frontend and backend packages:

```text
StartupLift1/
├── frontend/
│   └── src/
│       ├── components/   # Shared, founder, mentor, and admin UI
│       ├── context/      # Authentication and theme state
│       ├── pages/        # App routes and dashboard entry points
│       └── utils/
└── backend/
    ├── config/           # Database, Firebase Admin, and Passport setup
    ├── controllers/      # Request handling and business workflows
    ├── middleware/       # Authentication and request middleware
    ├── models/           # Mongoose schemas
    ├── routes/           # Express API routes
    └── utils/
```

The React/Vite frontend calls the Express API. The backend uses Mongoose to connect to MongoDB and organizes API behavior into routes, controllers, middleware, and models. The models include users, startups, mentorship requests, tasks, resources, sessions, messages, programs, applications, funding, feedback, and security logs.

## Requirements

- Node.js and npm
- A MongoDB database reachable by the backend
- Provider accounts and credentials only for the optional integrations you intend to use

No Node.js version is pinned in the package manifests.

## Local setup

Install dependencies in each package:

```powershell
cd StartupLift1\backend
npm install
```

In a second terminal:

```powershell
cd StartupLift1\frontend
npm install
```

### Environment configuration

Create a backend `.env` file in `StartupLift1/backend/`. Do not commit it. Set the values in your local environment; no secret values belong in this README.

| Variable names | Use |
|---|---|
| `MONGO_URI`, `JWT_SECRET` | MongoDB connection and JWT signing; needed for core backend operation and token authentication. |
| `PORT`, `NODE_ENV`, `SESSION_SECRET`, `JWT_EXPIRES_IN` | Server port, environment mode, session signing, and optional JWT lifetime. The server defaults `PORT` to `5000` and JWT lifetime to `7d`; configure a strong `SESSION_SECRET` rather than relying on the source fallback. |
| `BACKEND_URL`, `CLIENT_URL` | Backend URL used by OAuth callbacks and generated file links, and frontend URL used in authentication redirects. |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google OAuth. |
| `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASS`, `EMAIL_FROM` | Email delivery for account and password-related flows. |
| `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` | Razorpay order and payment verification. |
| `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_PHONE_NUMBER` | Twilio SMS delivery. |

Only configure the integration variables for features you need. Firebase client configuration is currently defined in `StartupLift1/frontend/src/firebase.js`; this README does not reproduce its values. Review and configure provider settings through their respective consoles.

For the frontend, create `StartupLift1/frontend/.env` if needed and set:

```text
VITE_BACKEND_URL=http://localhost:5000
```

This variable is used by some frontend API calls. Other parts of the current frontend use a hard-coded `http://localhost:5000` URL, so changing the backend host may require additional application changes.

## Run the application

Start the backend from `StartupLift1/backend`:

```powershell
npm run dev
```

Start the frontend in a second terminal from `StartupLift1/frontend`:

```powershell
npm run dev
```

Vite is configured to use port `5173`; the backend defaults to port `5000`. Open the local URL printed by Vite. The backend must be able to connect to the MongoDB database configured by `MONGO_URI`.

For a production frontend bundle, the frontend package defines:

```powershell
npm run build
```

The backend package also defines `npm start` to run `node server.js`.

## Screenshots

The screenshots below were supplied for this project:

### Sign up

![StartupLift sign-up screen](docs/screenshots/signup.png)

### Sign in

![StartupLift sign-in screen](docs/screenshots/login.png)

### Mentor dashboard

![StartupLift mentor dashboard](docs/screenshots/mentor-dashboard.png)

### Admin dashboard overview

![StartupLift admin dashboard overview](docs/screenshots/admin-overview.png)

### Admin dashboard navigation

![StartupLift admin dashboard navigation](docs/screenshots/admin-navigation.png)

The application has three role-based dashboards: founder/user, mentor, and admin. Admin access requires an account provisioned with the `Admin` role. For security, do not publish admin passwords or shared credentials in this public repository; obtain access details privately from the project owner/operator.

## Testing and debugging

- No application tests or build/lint checks were run as part of preparing this README.
- The backend package defines `start` and `dev` scripts, but no `test` script.
- The frontend package defines `lint` and `build` scripts; their presence does not mean they have been run.
- A standalone backend upload-security test file exists at `StartupLift1/backend/tests/uploadSecurity.test.js`. It has not been run or verified here; its DOCX fixture should be corrected to be a valid DOCX/ZIP before relying on that test.
- Database-backed behavior, OAuth/provider integrations, email and SMS delivery, Razorpay payments, and end-to-end founder/mentor/admin workflows have not been verified as part of this README task.
- For local debugging, check the backend terminal for MongoDB connection messages and confirm that the configured database and provider credentials are available.

## Security work and Code0 development experience

### 1. Project security and architecture audit

Code0 assisted with examining the existing frontend/backend structure, API routes, data models, authentication flows, and security-sensitive behavior. I reviewed the reported findings against the project files and used them to prioritize route-level security work. The audit identified areas needing attention; an audit is not itself proof that every issue has been fixed.

### 2. Admin API security

Code0 assisted with securing the admin API routes. I checked the `User` schema's role values and reviewed that admin routes require authentication followed by the `Admin` role, with ID validation on ID-based routes. The admin-route security changes are recorded in commit [`75c31d5`](https://github.com/shreya260705/StartUpLift_Mern_Stack/commit/75c31d5df265f569c8e133eb5f718c63dab9815b).

### 3. Startup API security

Code0 assisted with adding authentication and ownership checks for private startup operations, request-body and ID validation, and public-field filtering so public startup responses omit sensitive fields such as banking details. I reviewed the startup model and frontend payload shape, including the required `author.name`, and checked that optional profile-link synchronization does not turn a saved startup into a failed request. This describes the route implementation; it is not a claim that database-backed security tests were run.

**Upload-security work is not documented as completed or verified.** The repository contains an in-progress upload-security test file, and its DOCX test fixture is not yet trustworthy as a valid DOCX/ZIP fixture.

## Known limitations

- The frontend has local-development API URLs in addition to `VITE_BACKEND_URL`; deployment against a different backend host needs further configuration review.
- The backend CORS allowlist is configured for localhost origins in `StartupLift1/backend/server.js`; production frontend origins need to be configured in the application.
- Google OAuth, email, SMS, payment, Firebase, and database workflows require valid external configuration and were not end-to-end tested here.
- Automated and database-backed test coverage is limited or unverified; see [Testing and debugging](#testing-and-debugging).
- Upload-security changes and their tests remain incomplete and unverified; do not treat them as a finished security feature.
