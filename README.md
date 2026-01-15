🤖 AI Support System – Multi-Agent Chat Application
##  Overview
AI Support System is a full-stack web application that handles customer queries using a multi-agent architecture. User messages are intelligently routed to Support, Order, or Billing agents based on intent.
The backend follows a Controller–Service Architecture for scalability and clean separation of concerns, while the frontend provides a simple chat UI.
##  Features
- Multi-agent routing (Support / Order / Billing)
- PostgreSQL database with Prisma ORM
- Clean controller–service architecture
- REST APIs for chat & history
- React-based chat interface
- Easily extendable to AI (LLM integration)
##  Architecture
React Frontend  
↓  
Hono Backend API  
↓  
Controllers  
↓  
Services  
↓  
Agents (Support / Order / Billing)  
↓  
Prisma ORM  
↓  
PostgreSQL  
## 📁 Project Structure
### Backend
backend/
├── prisma/
│   └── schema.prisma
├── src/
│   ├── agents/
│   ├── controllers/
│   ├── services/
│   ├── routes/
│   ├── db/
│   ├── app.ts
│   └── index.ts
└── .env

### Frontend
frontend/
├── src/
│   ├── components/
│   ├── services/
│   ├── App.tsx
│   └── main.tsx

##  Agent Responsibilities
Support – greetings and general queries  
Order – order status, delivery, cancellation  
Billing – payment amount, refunds, invoices  
##  API Endpoints
POST /api/chat/messages  
GET /api/chat/conversations/:conversationId  
##  Tech Stack
Backend: Node.js, TypeScript, Hono, Prisma, PostgreSQL  
Frontend: React, TypeScript, Vite  
##  Getting Started

### Backend
cd backend  
npm install  
npx prisma generate  
npx prisma migrate dev  
npm run dev  
Runs at http://localhost:3000

### Frontend
cd frontend  
npm install  
npm run dev  
Runs at http://localhost:5173

##  Environment Variables
DATABASE_URL=postgresql://postgres:password@localhost:5432/database_name

## ✅ Status

“I built a full-stack AI support system using React, Hono, Prisma, and PostgreSQL with a clean controller–service architecture and multi-agent routing.”
