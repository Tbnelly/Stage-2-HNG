🎟️ TicketWave — PHP + Twig (Converted from React)

TicketWave is a simple ticket management system that allows users to sign up, log in, and manage their tickets easily.
Originally built with React + TailwindCSS, this version is being converted to PHP using Twig templating for server-side rendering.

🚀 Project Overview

The project simulates a lightweight ticket management platform with:

✅ Landing Page

✅ Login & Signup Pages (with localStorage authentication)

✅ Dashboard (ticket stats using localStorage)

✅ Manage Tickets page (CRUD operations via localStorage)

✅ Responsive Tailwind-based UI

⚙️ PHP + Twig templating for structure and reusability

⚠️ Ongoing conversion — some Twig templates and logic are not yet fully implemented

🛠️ Tech Stack
Layer	Technology
Frontend	HTML5, TailwindCSS, Vanilla JS
Backend	PHP 8+
Template Engine	Twig
Storage	Browser LocalStorage (temporary demo storage)
📁 Project Structure
project/
├── public/
│   └── index.php              # Entry point & router
├── templates/
│   ├── base.twig              # Global layout
│   ├── landing.twig           # Landing page
│   ├── login.twig             # Login form
│   ├── signup.twig            # Signup form
│   ├── dashboard.twig         # Dashboard with stats
│   ├── tickets.twig           # Manage tickets page
│   ├── 404.twig               # Error page
│   └── partials/
│       ├── navbar.twig        # Public navigation bar
│       ├── dashboard_nav.twig # Dashboard navigation bar
│       └── footer.twig        # Footer
├── vendor/                    # Composer dependencies
├── composer.json
└── README.md

⚙️ Setup Instructions

Clone the repository

git clone https://github.com/yourusername/ticketwave-php.git
cd ticketwave-php


Install dependencies

composer install


Run PHP development server

php -S localhost:8000 -t public


Open your browser

http://localhost:8000

🎨 Styling (Tailwind CSS)

Tailwind is loaded via CDN for simplicity:

<link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">


No build pipeline is required for this demo.

💾 LocalStorage Data Flow

To keep the system frontend-only (no database yet), all data is stored locally in your browser:

Key	Description
users	Stores all registered users
current_user	The currently logged-in user
tickets	Ticket list (title, description, status)
ticketapp_session	Basic session simulation
🧩 Features Implemented

 Landing Page

 Signup Page

 Login Page (LocalStorage validation)

 Dashboard (Dynamic ticket stats)

 Ticket Management (Create, Edit, Delete, Update status)

 TailwindCSS design system

 Mobile-responsive layout

 Routing via index.php (basic switch-based routes)