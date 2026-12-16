# CollabCode 🖥️✨

> A remotely editable, real-time collaborative code editor designed to make programming together seamless and efficient.

[![JavaScript](https://img.shields.io/badge/Language-JavaScript-yellow?style=flat-square&logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![TypeScript](https://img.shields.io/badge/Language-TypeScript-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js-green?style=flat-square&logo=node.js)](https://nodejs.org/)
[![Docker](https://img.shields.io/badge/Container-Docker-2496ED?style=flat-square&logo=docker)](https://www.docker.com/)
[![GitHub Actions](https://img.shields.io/badge/CI%2FCD-GitHub%20Actions-2088FF?style=flat-square&logo=githubactions)](https://github.com/features/actions)

---

## 🚀 Project Overview

**CollabCode** is a robust real-time collaborative code editor that enables multiple developers to write, edit, and review code simultaneously from different locations. Featuring syntax highlighting, auto-suggestions, and a smooth multi-user experience, CollabCode bridges the gap for remote pair programming and team code reviews.

---

## ✨ Key Features & Benefits

- **Real-Time Collaboration:** See edits made by other users instantly.
- **Syntax Highlighting & Auto-suggestions:** Powered by modern CodeMirror extensions for an IDE-like experience in the browser.
- **Link & Color Extensions:** Easily read and navigate hyperlinks and color codes directly within the editor.
- **Containerized Architecture:** Fully dockerized client environment for effortless deployment and scalability.
- **Developer-Friendly:** Built with TypeScript and JavaScript for maintainability and extensibility.

---

## 🛠️ Prerequisites & Dependencies

Before setting up the project locally, ensure you have the following installed on your system:

- **Node.js** (v18 or higher recommended)
- **npm** (Node Package Manager)
- **Docker** (Optional, for containerized workflows)

---

## 📥 Installation & Setup Instructions

Follow these steps to get the project running locally:

### 1. Clone the Repository
```bash
git clone https://github.com/ParkashRajput/collab-code-main.git
cd collab-code-main
```

### 2. Set Up the Client
Navigate to the client directory and install dependencies:
```bash
cd client
npm install
```

### 3. Run the Development Server
```bash
npm run dev
```
The application will be accessible at `http://localhost:5173` (or the port specified by Vite).

### 4. Running with Docker (Alternative)
You can build and run the client container using Docker:
```bash
cd client
docker build -t collabcode-client .
docker run -p 80:80 collabcode-client
```

---

## 📦 Build Scripts

Inside the `client` directory, you can use the following npm scripts:

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Type-checks code with TypeScript and builds for production |
| `npm run lint` | Runs ESLint to check for code quality issues |
| `npm run preview` | Locally preview the production build |

---

## ⚙️ Configuration Options

Configuration files are located in the project root and the `client` directory:
- **Vite Config:** Handles frontend bundling and plugin setup.
- **ESLint & Prettier (`.eslintrc.cjs`, `.prettierrc.json`):** Enforces code style and formatting standards.
- **TypeScript (`tsconfig.json`):** Configures strict typing rules.

---

## 🤝 Contributing Guidelines

Contributions are always welcome! Whether it's reporting a bug, suggesting a new feature, or improving documentation:

1. Fork the Project.
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`).
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the Branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

Please make sure to use the provided issue templates for [Bug Reports](.github/ISSUE_TEMPLATE/bug_report.md) and [Feature Requests](.github/ISSUE_TEMPLATE/feature_request.md).

---

## 📄 License

This project is currently unlicensed. Please check with the repository owner [ParkashRajput](https://github.com/ParkashRajput) for usage permissions.

---

## 🙏 Acknowledgments

- Built using [Vite](https://vitejs.dev/) and [CodeMirror](https://codemirror.net/).
- Inspired by the need for frictionless remote developer collaboration.
