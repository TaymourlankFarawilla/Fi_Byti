# Fi Byti | في بيتي

**Fi Byti** is a bilingual online marketplace concept that helps Egyptian artisans present and sell handmade products to customers across Egypt. It brings product discovery, seller onboarding, order management, and checkout into one platform, with support for Arabic and English.

> **Graduation project** — Group 2, ERP Google Project Management track, DEPI Round 5.

## Project overview

Many local craftspeople rely on fragmented channels to reach customers. Fi Byti explores how a focused digital marketplace can make traditional handmade products easier to discover while giving artisans tools to manage their online stores. The marketplace is designed around Egypt’s craft heritage and a clear buying experience for local shoppers.

The project includes three user roles:

- **Customers** can explore and search the catalog, manage a cart, place orders, and view order progress.
- **Artisans** can apply to join, manage products and stock, and handle orders after approval.
- **Administrators** can review artisan applications and oversee users, products, and orders.

## Product scope

- Seller registration with administrator review and document-based verification.
- Product catalog with categories, product details, pricing, and stock availability.
- Cart and checkout that support products from multiple sellers, with shipping selected per seller.
- Order records and status updates for the customer and seller workflows.
- Checkout options represented in the project, including cash on delivery and sandbox payment flows.
- Marketplace commission and payment-fee calculations shown as part of the order breakdown.
- Arabic and English interface support, including right-to-left layout for Arabic, plus light and dark themes.
- WhatsApp order-notification workflow demonstrated through an integration preview.

## Technology

| Area | Tools |
| --- | --- |
| Frontend | React, Vite |
| Backend | Node.js, Express |
| Data storage | SQLite |
| Authentication | JSON Web Tokens |
| Upload handling | Multer |

The repository also includes a test suite and database seeding utilities for development. Payment processing and external messaging are demonstration integrations; configure real provider credentials and production safeguards before using external services.

## Run locally

### Requirements

- Node.js and npm
- Windows users can run the commands below in Command Prompt. In PowerShell, omit the `cmd /c` prefix.

### Install dependencies

```bash
git clone https://github.com/TaymourlankFarawilla/Fi_Byti.git
cd Fi_Byti
npm run install:all
```

### Start the application

Seed the local database if you need the sample development catalog and accounts:

```bash
npm run seed
```

Then start the backend:

```bash
npm start
```

Open [http://localhost:5000](http://localhost:5000) in a browser. For frontend and backend development with Vite, install the dependencies and run:

```bash
npm run dev
```

## Repository layout

```text
Fi_Byti/
├── backend/       Express API, SQLite database, uploads, and seed utilities
├── frontend/      React and Vite client application
├── README.md
└── package.json   Project-level install and run scripts
```

## Team

- Taymourlank Farawilla (تيمور لنك فراويلة)
- Ahmed Mahmoud (أحمد محمود)
- Mohamed Sabry (محمد صبري)
- Doaa Mahmoud (دعاء محمود)
- Amani Ahmed (أماني أحمد)

## Project links

- [Live website](https://taymourlankfarawilla.github.io/Fi_Byti/)
- [GitHub repository](https://github.com/TaymourlankFarawilla/Fi_Byti)

---

Created as an educational graduation project for DEPI Round 5.
