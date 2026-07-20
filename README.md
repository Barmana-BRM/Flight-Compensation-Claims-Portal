<div align="center">
  <img src="assets/cover.svg" alt="Flight Compensation Claims Portal cover" width="100%" />

  # Flight Compensation Claims Portal

  **A guided RTL claims journey for delayed and cancelled flights.**

  [English](README.md) · [فارسی](README.fa.md) · [العربية](README.ar.md)

  ![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge) ![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge) ![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge) ![Status](https://img.shields.io/badge/Status-Portfolio%20implementation-0F766E?style=for-the-badge)
</div>

## ✨ Overview

Modern RTL portal for filing and tracking domestic/international flight delay or cancellation claims, with OCR intake, guided workflow, and admin review.

This repository is presented as a **frontend claims platform** for a company engineering portfolio. The documentation separates implemented behavior from production recommendations so reviewers can quickly understand the scope.

## 🚀 Key capabilities

- Claims-focused landing experience
- Multi-step claim submission wizard
- Domestic and international case support
- OCR-oriented document intake experience
- Case tracking and status visibility
- Administrative review and design-system views

## 🧭 Architecture

<img src="assets/architecture.svg" alt="Conceptual architecture" width="100%" />

## 🧰 Technology stack

**React 19, TypeScript, Vite 6, Tailwind CSS 4, Motion, Lucide Icons, Express, Google Gemini SDK**

## 📁 Repository structure

```text
├── assets/
├── src/
├── .env.example
├── .gitignore
├── index.html
├── metadata.json
├── package.json
├── README.md
├── tsconfig.json
└── vite.config.ts
```

## ▶️ Run locally

### Prerequisites

- Node.js 20 or newer
- npm 10 or newer

```bash
git clone <repository-url>
cd flight-compensation-claims-portal
npm install
cp .env.example .env
npm run dev
```

> For frontend-only demonstrations, the environment file can remain unused. Never commit real secrets.

## 🔐 Environment variables

| Variable | Purpose |
|---|---|
| `GEMINI_API_KEY` | Server-side Gemini API access |
| `APP_URL` | Public application URL |

## 📜 Available scripts

| Command | Action |
|---|---|
| `npm run dev` | `vite --port=3000 --host=0.0.0.0` |
| `npm run build` | `vite build` |
| `npm run preview` | `vite preview` |
| `npm run clean` | `rm -rf dist server.js` |
| `npm run lint` | `tsc --noEmit` |

## 🔌 API surface

This repository does not expose a server API; application behavior is implemented in the frontend demonstration.

## 🧪 Current repository profile

| Item | Value |
|---|---|
| Source files | 22 |
| Code files | 14 |
| Approximate code lines | 4,379 |
| Application type | Frontend claims platform |
| Documentation languages | English, Persian, Arabic |

## 🛡️ Security and production note

The repository demonstrates the user experience and case workflow. Production deployment requires legal rule engines by jurisdiction, secure document storage, identity verification, real OCR, case-management persistence, and privacy controls.

Sensitive values have been removed or replaced with safe placeholders in this GitHub-ready package. Review `SECURITY.md` before publication.

## 🗺️ Recommended next steps

1. Add automated unit, integration, and end-to-end tests.
2. Add CI for type checking, build verification, and dependency review.
3. Document deployment, monitoring, backup, and rollback procedures.
4. Replace demo data and simulated integrations with governed services.
5. Add the organization’s approved license and branding information.

## 📄 License

No open-source license has been selected in this package. See `LICENSE-NOTICE.md` before making the repository public.
