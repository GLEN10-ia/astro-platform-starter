# Database and Authentication Strategy

This document outlines the database schema and the authentication flow for the application.

## 1. Database Schema

We will use a PostgreSQL database. The initial schema will consist of the following tables: `roles`, `users`, and `vehicles`.

### Table: `roles`
Stores the user roles available in the system.

- `id`: `SERIAL PRIMARY KEY` - Unique identifier for the role.
- `name`: `VARCHAR(50) UNIQUE NOT NULL` - The name of the role (e.g., 'admin', 'supervisor').

### Table: `users`
Stores user information. The authentication is based on Google Sign-In.

- `id`: `UUID PRIMARY KEY` - Unique identifier for the user.
- `google_id`: `VARCHAR(255) UNIQUE` - The unique identifier provided by Google for the user. This will be null until the user accepts the invitation and logs in for the first time.
- `email`: `VARCHAR(255) UNIQUE NOT NULL` - The user's email address. This is the primary identifier before the Google account is linked.
- `full_name`: `VARCHAR(255) NOT NULL` - The user's full name.
- `avatar_url`: `TEXT` - URL for the user's profile picture, provided by Google.
- `role_id`: `INTEGER NOT NULL` - Foreign key referencing `roles(id)`.
- `status`: `VARCHAR(50) NOT NULL DEFAULT 'pending_acceptance'` - The status of the user account. Can be one of 'pending_acceptance', 'active', or 'disabled'.
- `created_at`: `TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP`
- `updated_at`: `TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP`

### Table: `vehicles`
Stores information about the company's fleet.

- `id`: `UUID PRIMARY KEY` - Unique identifier for the vehicle.
- `name`: `VARCHAR(255) NOT NULL` - A human-readable name for the vehicle (e.g., "Main Truck", "Tractor #2").
- `type`: `VARCHAR(100) NOT NULL` - The type of vehicle (e.g., 'truck', 'tractor', 'car').
- `license_plate`: `VARCHAR(20) UNIQUE` - The official license plate of the vehicle.
- `maintenance_schedule`: `JSONB` - A JSON object to store maintenance information, allowing for flexible and detailed schedules (e.g., `{"last_service_date": "2023-10-26", "next_service_km": 150000}`).
- `created_at`: `TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP`
- `updated_at`: `TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP`

---

## 2. Authentication Flow

The authentication process is designed to be secure and user-friendly, leveraging Google's OAuth 2.0 system and an invite-only registration flow.

### Step A: Admin Invites a New User (Supervisor)
1.  **Trigger:** An authenticated Administrator navigates to the "User Management" section of the application.
2.  **Action:** The Admin submits a form containing the new user's `full_name` and `email`.
3.  **Backend Process:**
    - The API receives the request and validates that the requesting user is an Admin.
    - It creates a new record in the `users` table with the provided `full_name`, `email`, the `role_id` corresponding to 'supervisor', and the default `status` of `'pending_acceptance'`.
    - (Future Implementation) The system sends an invitation email to the new user. The email contains a unique link to the application's "Accept Invitation" page.

### Step B: Supervisor Accepts Invitation and First Login
1.  **Trigger:** The new user clicks the invitation link from their email.
2.  **Action:** The user is directed to a page and prompted to "Log in with Google to activate your account." The user clicks the "Log in with Google" button.
3.  **Backend Process (OAuth Handshake):**
    - The application initiates the Google OAuth 2.0 flow.
    - After the user approves, Google redirects back to our application's specified callback URL with an authorization code.
    - The backend exchanges this code for an access token and the user's Google profile information (email, google_id, name, avatar_url).
    - The backend finds the user in the `users` table via their `email`.
    - It verifies that the user's `status` is `'pending_acceptance'`.
    - If so, it updates the user's record:
        - Sets `status` to `'active'`.
        - Stores the `google_id` and `avatar_url` from the Google profile.
    - The backend then generates a session token (JWT) for the newly activated user and returns it to the frontend.
4.  **Result:** The user is now logged in and their account is active.

### Step C: Subsequent Logins
1.  **Trigger:** Any existing, active user (Admin or Supervisor) visits the login page.
2.  **Action:** The user clicks "Log in with Google".
3.  **Backend Process:**
    - The same OAuth flow occurs.
    - The backend receives the Google profile and looks up the user by their `google_id`.
    - Since the user is already active and has a `google_id`, the system immediately issues a new session token (JWT).
4.  **Result:** The user is logged in.
