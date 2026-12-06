# Pehchaan-e-Kashmir
### Recognize the Real. Trust the Original.

## 1. Project Overview

Pehchaan-e-Kashmir is a web-based platform designed to promote and showcase the traditional handicrafts of Kashmir.

The platform aims to connect local handicraft shopkeepers and artisans with tourists by providing digital visibility to their shops, products, stories, and traditional craftsmanship.

Tourists can explore Kashmiri handicrafts, discover local shops, learn about artisans, and access information about the origin and cultural significance of different products.

The platform also aims to introduce QR-code-based product identification, allowing tourists to scan a product and directly access its detailed information.

## 2. Project Objectives

- Promote and preserve traditional Kashmiri handicrafts.
- Provide digital visibility to local shopkeepers and artisans.
- Help tourists discover authentic handicraft products.
- Share information about artisans, product origins, and craftsmanship.
- Connect traditional handicraft businesses with digital technology.
- Make handicraft discovery easier through an online platform.
- Introduce QR-based access to detailed product information.

## 3. Technologies Used

### Frontend Technologies

**Next.js**
- Main framework used to develop the web application.
- Handles page routing and application structure using the App Router.
- Organizes different pages such as Home, Explore, Login, Register, Admin, and Shopkeeper.

**React.js**
- Used to build reusable and interactive user interface components.
- Helps organize the frontend into manageable components.

**JavaScript**
- Handles application logic and user interactions.
- Connects frontend components with Supabase services.

**HTML**
- Provides the structure and content of the web pages.

**CSS**
- Used for styling, layouts, responsive design, colours, and visual presentation.
- Implements the heritage-inspired cream, green, and gold design theme.

### Backend and Database Technologies

**Supabase**
- Provides backend services and database connectivity.
- Connects the frontend to the application's stored data.
- Supports authentication and database operations.

**PostgreSQL**
- Relational database used through Supabase.
- Stores user profiles, shop information, product details, and artisan information.

**Supabase Authentication**
- Handles user registration and login.
- Supports authentication for different user roles.
- Helps manage user sessions.

**Row Level Security (RLS)**
- Protects database records through access policies.
- Restricts users to the records they are permitted to access.
- Helps prevent unauthorized access to application data.

### Libraries and Development Tools

**AOS (Animate On Scroll)**
- Adds scroll-based animations to website sections and elements.
- Improves the visual experience of the website.

**npm**
- Used to install and manage project dependencies.
- Runs the local development server through project scripts.

**Git and GitHub**
- Used for source code version control and repository management.

**Visual Studio Code**
- Used as the code editor and development environment.

## 4. Main User Modules

### Admin Module
- Administrator login.
- Separate admin dashboard.
- View shopkeeper registration requests.
- Approve or reject shopkeeper accounts.
- Manage approval status through database-level permissions.

### Shopkeeper Module
- Shopkeeper registration and login.
- Separate shopkeeper dashboard.
- View account approval status.
- Shop and product management features are planned.

### Tourist Module
- Browse the public website without logging in.
- Explore Kashmiri handicrafts and shops.
- Discover product and artisan information.
- Category, budget, and location-based discovery are planned.
- QR-based product access is planned.

## 5. Features Implemented

- Heritage-inspired homepage.
- Website navigation.
- Explore page interface.
- User registration using Supabase Authentication.
- User login.
- Role-based access management.
- Separate Admin Dashboard.
- Separate Shopkeeper Dashboard.
- Admin approval and rejection of shopkeeper registration requests.
- Shopkeeper account approval status verification.
- Protected dashboard routes based on user roles.
- Supabase database connectivity.

## 6. Features Planned

- Shop registration and management.
- Product addition, editing, and management.
- Artisan profiles and stories.
- Product photographs, descriptions, and pricing.
- Product approval workflow.
- Public product discovery for tourists.
- Category, budget, and location-based filtering.
- Nearby shop discovery.
- Product-making videos.
- QR code generation and scanning.
- Individual product information pages.

## 7. Database Structure

The application uses Supabase with PostgreSQL.

**profiles**
- Stores user profile information.
- Includes user ID, full name, role, and approval status.

**shops**
- Stores shop information.
- Includes shop name, description, address, city, and owner information.

**products**
- Stores product information.
- Includes product name, description, category, price, image URL, and product status.

**artisans**
- Stores artisan information.
- Includes artisan name, photograph, craft specialization, village, district, skills, experience, and story.

Database access is protected using Row Level Security policies and database functions.

## 8. Project Folder Structure

```text
pehchaan-kashmir-next/
│
├── public/
│
├── src/
│   ├── app/
│   │   ├── admin/
│   │   ├── shopkeeper/
│   │   ├── login/
│   │   ├── register/
│   │   ├── explore/
│   │   ├── page.js
│   │   ├── layout.tsx
│   │   └── globals.css
│   │
│   └── lib/
│       └── supabase.js
│
├── package.json
├── package-lock.json
└── README.md
```

## 9. Requirements for Running the Project on macOS

Before running the project, install the following on your MacBook:

1. **Node.js (LTS version)** – Required to run the Next.js application.
   Download: https://nodejs.org/

2. **Visual Studio Code** – Recommended code editor.
   Download: https://code.visualstudio.com/

3. **npm** – Package manager installed automatically with Node.js.

4. **Supabase account and project access** – Required for authentication and database functionality.
   Website: https://supabase.com/

No separate installation of PostgreSQL is required when using the hosted Supabase database.

## 10. Steps to Run the Project on a MacBook

### Step 1: Download the Project

- Download the project ZIP file.
- Double-click the ZIP file to extract it.
- Open Visual Studio Code.
- Select File → Open Folder.
- Choose the extracted `pehchaan-kashmir-next` folder.

### Step 2: Open the Terminal

In Visual Studio Code:

- Open the Terminal menu.
- Select New Terminal.
- Make sure the terminal is inside the project folder.

### Step 3: Check Node.js and npm

Run these commands:

```bash
node -v
npm -v
```

Both commands should display their installed version numbers.

If they are not recognized, install Node.js from https://nodejs.org/ and reopen the terminal.

### Step 4: Install Project Dependencies

Run:

```bash
npm install
```

This command reads `package.json` and installs the required project packages.

### Step 5: Configure Environment Variables

Create a file named `.env.local` in the root directory of the project, at the same level as `package.json`.

Add the following:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Replace the placeholder values with the correct credentials from the Supabase project.

**Important:** The project ZIP does not include private Supabase credentials. These must be provided separately or configured using another Supabase project.

### Step 6: Configure Supabase

The application requires a Supabase project with the following database tables:

- profiles
- shops
- products
- artisans

The required authentication configuration, SQL functions, and Row Level Security policies must also be configured.

Without the correct Supabase configuration, authentication and database-dependent functionality will not work.

### Step 7: Start the Development Server

Run:

```bash
npm run dev
```

### Step 8: Open the Application

Open your browser and visit:

http://localhost:3000

The application should now be running locally on your MacBook.

### Step 9: Stop the Application

To stop the development server, return to the terminal and press:

```text
Control + C
```

## 11. Important Notes

- Do not share `.env.local` or private Supabase credentials publicly.
- Each developer must configure their own environment variables.
- A configured Supabase backend is required for authentication and database functionality.
- Database tables, SQL functions, and RLS policies must be available for the application to work correctly.
- The project is currently under development, and some features listed above are planned rather than implemented.

## 12. Project Status

The homepage, authentication, role management, admin dashboard, and initial shopkeeper dashboard have been implemented.

Shop management, product management, tourist discovery functionality, and QR code integration are planned for further development.

---

**Pehchaan-e-Kashmir**

*Recognize the Real. Trust the Original.*