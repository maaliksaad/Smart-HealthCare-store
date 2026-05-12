# 🏥 Smart HealthCare Store
![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![NestJS](https://img.shields.io/badge/NestJS-11-E0234E?style=for-the-badge&logo=nestjs)
![MongoDB](https://img.shields.io/badge/MongoDB-9-47A248?style=for-the-badge&logo=mongodb)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwind-css)
![OpenAI Agents](https://img.shields.io/badge/OpenAI_Agents-SDK-412991?style=for-the-badge&logo=openai)

A premium, AI-driven healthcare and wellness platform designed for a seamless, intelligent shopping experience. Integrated with advanced LLMs and voice capabilities, it's more than just a store—it's your personal health companion.

## 🌟 Key Features
- **🤖 AI Health Assistant**: Powered by **Gemini 1.5 Flash** (via OpenRouter) using the **OpenAI Agents SDK** for intelligent product recommendations and health advice.
- **🎙️ Voice-First Experience**: Integrated **Speech-to-Text** and **Text-to-Speech** for hands-free interaction with the AI assistant.
- **🛒 Smart Shopping Cart**: Robust state management using **Redux Toolkit** for a smooth add-to-cart and checkout flow.
- **🔍 Intelligent Search**: Advanced product filtering and AI-assisted discovery.
- **🔐 Secure Authentication**: Robust JWT-based authentication with protected routes for user profiles and order history.
- **🎭 Premium UI/UX**: Stunning animations with **Framer Motion** and a modern, responsive design using **Tailwind CSS 4**.
- **📱 Mobile Optimized**: Fully responsive layout that feels native on any device.

## 🛠️ Tech Stack
### Frontend
- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/) & [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Notifications**: [React Hot Toast](https://react-hot-toast.com/)
- **Data Fetching**: [Axios](https://axios-http.com/)

### Backend
- **Framework**: [NestJS](https://nestjs.com/)
- **AI Orchestration**: [OpenAI Agents SDK](https://github.com/openai/openai-agents-python) (Node.js version)
- **Database**: [MongoDB](https://www.mongodb.com/) with **Mongoose ODM**
- **Auth**: [Passport.js](https://www.passportjs.org/) & **JWT**
- **Validation**: [Zod](https://zod.dev/) & **Class-validator**
- **LLM**: [Gemini 1.5 Flash](https://deepmind.google/technologies/gemini/) (via [OpenRouter](https://openrouter.ai/))

## 🔄 Project Flow
```mermaid
graph TD
    A[User] -->|Voice/Text| B[Next.js Frontend]
    B -->|API Request| C[NestJS Backend]
    C -->|AI Query| D[OpenAI Agents SDK]
    D -->|Tool Call| E[Product Database]
    D -->|LLM Reasoning| F[Gemini 1.5 Flash]
    F -->|Response| D
    D -->|Final Answer| C
    C -->|JSON| B
    B -->|TTS Output| A
```

## 📂 Project Structure
```text
🏗️ Root
.
├── client/             # Next.js Frontend App
├── server/             # NestJS Backend Service
└── README.md           # Documentation
```

### 📂 Backend (`server/src`)
- **agents/**: AI Agent definitions, tools, and runner logic.
- **auth/**: Authentication controllers, strategies, and JWT logic.
- **cart/**: Shopping cart management and persistence.
- **chat/**: AI chat controllers and services.
- **products/**: Product catalog management and schemas.

### 📂 Frontend (`client/app`)
- **app/**: Next.js App Router (Pages, Layouts).
- **components/**:
  - **chat/**: AI Chatbot interface with voice support.
  - **cart/**: Shopping cart UI and Redux integration.
  - **products/**: Product listing and detail components.
  - **ui/**: Reusable premium UI components.
- **store/**: Redux Toolkit slices and configurations.
- **hooks/**: Custom hooks for Speech-to-Text and TTS.

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v20 or later)
- **npm** or **pnpm**
- **MongoDB** (Local or Atlas)
- **OpenRouter API Key** (for Gemini access)

### 1. Installation
```bash
git clone https://github.com/maaliksaad/Smart-HealthCare-store.git
cd Smart-HealthCare-store
```

### 2. Backend Setup
```bash
cd server
npm install
```
Create a `.env` file in the `server` directory:
```env
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
OPENAI_API_KEY=your_openrouter_api_key
OPENAI_BASE_URL=https://openrouter.ai/api/v1
AI_MODEL=google/gemini-flash-1.5
PORT=5000
```
Start the backend:
```bash
npm run start:dev
```

### 3. Frontend Setup
```bash
cd ../client
npm install
```
Create a `.env` file in the `client` directory:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```
Start the frontend:
```bash
npm run dev
```

## 🛡️ License
This project is licensed under the **UNLICENSED** License - see the `package.json` for details.

---
Created with ❤️ by [Saad](https://github.com/maaliksaad)
