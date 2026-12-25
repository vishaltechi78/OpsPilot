# OpsPilot

## Environment Setup

1. Clone the repository.
2. Navigate to the backend directory.
3. Install dependencies:

   npm install

4. Copy the example environment file:

   Copy-Item .env.example .env

5. Configure the environment variables in `.env`.

6. Start the development server:

   npm run dev
   

### Smarter IT Service Management, Powered by AI.

OpsPilot is an enterprise-grade, AI-powered IT Service Management (ITSM) SaaS platform designed to help organizations manage IT operations, automate support workflows, track assets, and resolve technical issues more efficiently.

Built with a modern MERN architecture and Python-based AI services, OpsPilot combines traditional ITSM capabilities with Generative AI, Retrieval-Augmented Generation (RAG), and intelligent automation.

---

## Key Features

- **Multi-Tenant SaaS Architecture** – Multiple organizations with isolated data and organization-specific roles.
- **Authentication & Authorization** – Secure authentication, JWT and role-based access control.
- **Ticket Management** – Create, assign, prioritize, track and resolve IT support tickets.
- **SLA Management** – Define service-level policies and monitor response and resolution times.
- **Department Management** – Organize IT teams and departments.
- **IT Asset Management** – Track hardware, software and asset assignments.
- **Real-Time Collaboration** – Live ticket updates, notifications and team communication.
- **Knowledge Base** – Centralized knowledge articles and troubleshooting documentation.
- **AI-Powered Assistant** – Intelligent support assistant using RAG.
- **AI Ticket Classification** – Automatically categorize and prioritize support tickets.
- **Smart Ticket Summarization** – Generate concise summaries of ticket conversations.
- **Analytics & Reporting** – Monitor operational performance and IT support metrics.
- **Audit Logging** – Track important user and administrative activities.

---

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| UI | Tailwind CSS, shadcn/ui |
| State Management | Redux Toolkit, TanStack Query |
| Backend | Node.js, Express.js, TypeScript |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| AI Service | Python, FastAPI, Pydantic |
| LLM | OpenAI API |
| Vector Database | Qdrant |
| Background Jobs | Redis, BullMQ |
| Real-Time | Socket.IO |
| Testing | Vitest, Jest, Pytest, Playwright |
| DevOps | Docker, GitHub Actions |
| Cloud | AWS |

---

## System Architecture

OpsPilot follows a modular monorepo architecture.

```text
                  React Frontend
                        |
                        |
                 Express Backend
                        |
          +-------------+-------------+
          |             |             |
       MongoDB        Redis        Socket.IO
        Atlas        BullMQ       Real-Time
          |
          |
       FastAPI AI Service
          |
          +-------------+
          |             |
       OpenAI API     Qdrant
                     Vector DB
```

### Architecture Responsibilities

- **Frontend:** User interface, dashboards and application interactions.
- **Express Backend:** Business logic, authentication, authorization and API management.
- **MongoDB Atlas:** Primary application database and source of truth.
- **FastAPI:** AI processing, RAG pipelines and intelligent automation.
- **Qdrant:** Vector storage and semantic knowledge retrieval.
- **Redis & BullMQ:** Caching and asynchronous background processing.
- **Socket.IO:** Real-time communication and notifications.

---

## Project Structure

```text
opspilot/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   └── app.ts
│   └── package.json
│
├── ai-service/
│   ├── app/
│   ├── tests/
│   └── requirements.txt
│
├── .env.example
├── .gitignore
└── README.md
```

*The directory structure will evolve as development progresses.*

---

## Getting Started

### Prerequisites

Install the following tools:

- Node.js (LTS)
- npm
- Python
- MongoDB Atlas account
- Git
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/opspilot.git

cd opspilot
```

### 2. Configure Environment Variables

Create environment files using the provided examples.

Never commit credentials, API keys or database passwords to GitHub.

### 3. Configure MongoDB Atlas

Create an Atlas cluster and configure the database connection string.

### 4. Install Dependencies

Install frontend and backend dependencies from their respective project directories.

Set up a Python virtual environment for the AI service.

Detailed installation and execution instructions will be added as each service is implemented.

---

## AI Capabilities

OpsPilot aims to incorporate practical enterprise AI capabilities:

1. Intelligent ticket classification.
2. AI-generated ticket summaries.
3. Context-aware knowledge assistance.
4. Retrieval-Augmented Generation (RAG).
5. Suggested troubleshooting steps.
6. AI-generated support responses.
7. Knowledge-based semantic search.
8. AI-powered operational insights.

AI operations will include permission-aware retrieval, input validation, controlled tool execution and human approval for sensitive actions.

---

## Security

Security is a core architectural requirement.

- JWT-based authentication.
- Role-Based Access Control (RBAC).
- Organization-level data isolation.
- Secure password hashing.
- Request validation.
- Rate limiting.
- Audit logging.
- Environment-based secrets management.
- Permission-aware AI retrieval.

---

## Development Roadmap

| Phase | Milestone |
|---|---|
| 01 | Project Setup & Architecture |
| 02 | Authentication & Authorization |
| 03 | Multi-Tenant Organization Management |
| 04 | Ticket Management System |
| 05 | SLA Management |
| 06 | Real-Time Collaboration |
| 07 | Knowledge Base & Asset Management |
| 08 | AI Service & RAG Integration |
| 09 | Analytics & Reporting |
| 10 | Testing, Security & Deployment |

---

## Project Goals

OpsPilot is being developed as a production-oriented portfolio project to demonstrate practical skills in:

- Full-Stack Development
- Backend Architecture
- Multi-Tenant SaaS Development
- REST API Design
- Database Design
- Generative AI Application Development
- Retrieval-Augmented Generation
- AI Integration with Enterprise Applications
- Cloud Deployment and DevOps

---

## License

This project is currently under active development. License details will be added later.

---

**OpsPilot — Smarter IT Service Management, Powered by AI.**


**OpsPilot — Cloud & DevOps Engineering.**

OpsPilot/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── Dockerfile
│   └── package.json
│
├── backend/
│   ├── src/
│   ├── Dockerfile
│   └── package.json
│
├── infrastructure/
│   ├── terraform/
│   │   ├── providers.tf
│   │   ├── main.tf
│   │   ├── variables.tf
│   │   ├── outputs.tf
│   │   └── modules/
│   │
│   └── ansible/
│       ├── inventory/
│       ├── playbooks/
│       └── roles/
│
├── deployment/
│   ├── nginx/
│   ├── docker/
│   └── scripts/
│
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── deploy.yml
│
├── docker-compose.yml
├── .dockerignore
├── .gitignore
└── README.md