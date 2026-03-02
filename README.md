# Travel_portal ✈️

Welcome to the **Travel_portal** repository! This project is a full-featured travel website built with **Next.js** during my internship. It is designed to provide users with a seamless experience for exploring and managing travel-related content.

## 📖 Table of Contents
- [About The Project](#about-the-project)
- [Built With](#built-with)
- [Features](#features)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running the Project](#running-the-project)
- [Project Structure](#project-structure)
- [Important Files & Directories](#important-files--directories)
- [Contributing](#contributing)
- [License](#license)
- [Contact](#contact)

## 🧳 About The Project
**Travel_portal** is a dynamic web application created for a client during my internship period. It serves as a platform where users can browse travel destinations, view details, and potentially manage bookings or itineraries. The project leverages the power of Next.js for server-side rendering and optimal performance.

The repository contains the complete source code, including the frontend application, configuration files, and assets.

## 🛠 Built With
*   **[Next.js](https://nextjs.org/)** - The React framework for production (with App Router).
*   **JavaScript** - Core programming language (77.3%).
*   **CSS** - For styling and layout (22.7%).
*   **React** - UI library.

## ✨ Features
*   **Next.js App Router**: Modern routing and layouts.
*   **Server-Side Rendering (SSR)** : Fast page loads and SEO friendly.
*   **TurboPack Integration**: Faster local development.
*   **Authentication**: Includes an authentication container (`AuthContainer.js`) for user management.
*   **Management Section**: Dedicated layout for admin or user management pages (`/manage`).
*   **Custom Hooks**: Reusable logic located in `app/hooks/`.
*   **ESLint**: Configured for code quality.

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites
*   **Node.js** (version 18.17 or later recommended)
*   **npm** or **yarn** or **pnpm**

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/jarvishiv62/Travel_portal.git
    ```
2.  **Navigate to the project directory**
    ```bash
    cd Travel_portal
    ```
3.  **Install dependencies**
    Use your preferred package manager:
    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    ```

### Running the Project

#### Development Server
To start the project locally with the **TurboPack** development server for faster updates:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or, as specified in your repo:
npx next dev --turbo
```
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

#### Linting
Before staging your changes, it's recommended to check for linting errors:
```bash
npm run lint
# or
npx next lint
```

## 📁 Project Structure

Here is an overview of the main directories and files in the project:

```
Travel_portal/
├── app/                    # Main application directory (Next.js App Router)
│   ├── components/         # Reusable UI components
│   │   └── AuthContainer.js # Authentication component
│   ├── hooks/              # Custom React hooks
│   ├── manage/             # Management section pages and layout
│   │   └── layout.js       # Layout for /manage routes
│   ├── head.js             # Manages <head> for all routes
│   ├── manifest.js         # Web app manifest
│   └── ...                 # Other pages and layouts
├── public/                 # Static assets (images, fonts, etc.)
├── .env                    # Environment variables
├── .eslintrc.json          # ESLint configuration
├── .gitignore              # Git ignore file
├── jsconfig.json           # JavaScript configuration (for path aliases)
├── next.config.js          # Next.js configuration
├── package.json            # Project dependencies and scripts
├── package-lock.json       # Lock file for npm
└── README.md               # Project README (this file)
```

## ⚠️ Important Files & Directories

To ensure the project runs correctly, **please avoid modifying the following directories and files** as they contain core configurations and critical logic:

*   `public/*` - Public assets directory.
*   `.eslintrc.json` - ESLint configuration.
*   `jsconfig.json` - JavaScript configuration for path mapping.
*   `next.config.js` - Next.js configuration file.
*   `app/manifest.js` - Web app manifest.
*   `app/head.js` - Manages the `<head>` section for all routes.
*   `app/manage/layout.js` - Layout for the management section.
*   `app/hooks/*` - Custom React hooks.
*   `app/component/AuthContainer.js` - Authentication container component.

## 🤝 Contributing

As this was a client project developed during an internship, it is not currently open for contributions. However, if you find any bugs or have suggestions, feel free to open an issue on GitHub.

## 📄 License

This project is proprietary and was developed for a specific client. All rights are reserved by the repository owner.

## 📞 Contact

**Utkarsh Maurya** (jarvishiv62)
*   **GitHub**: [@jarvishiv62](https://github.com/jarvishiv62)
*   **Project Link**: [https://github.com/jarvishiv62/Travel_portal](https://github.com/jarvishiv62/Travel_portal)

---

**Thank you for visiting the Travel_portal repository!** ⭐ If you find this project interesting, consider giving it a star.
