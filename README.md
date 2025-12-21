# 🧬 Pokémon Search Platform (ElasticSearch Powered)

A full-stack Pokémon search application built using **Node.js, MongoDB, ElasticSearch, React, and TailwindCSS**, featuring fast full-text search, advanced filters, and a modern glassmorphic UI.

---

## 🚀 Live Demo

- **Frontend:** https://redingle-assesment.vercel.app  
- **Backend API:** https://redingle-assesment.onrender.com  

---

## 🛠 Tech Stack

### Backend
- Node.js + Express
- MongoDB (Atlas)
- ElasticSearch (Elastic Cloud)
- Axios
- Docker & Docker Compose

### Frontend
- React (Vite)
- TailwindCSS
- Debounced Search

---

## ✨ Features

- Full-text Pokémon search (ElasticSearch)
- Filter by name, type, and minimum attack
- Debounced search for performance
- Glassmorphic UI with hover & shadow effects
- One-time ingestion pipeline (PokeAPI → MongoDB → ElasticSearch)
- Fully deployed frontend and backend

---

## 📂 Project Structure

```
redingle_assignment/
├── server/
│   ├── src/
│   ├── Dockerfile
├── client/
│   ├── src/
│   └── vite.config.js
└── docker-compose.yml
```

---

## 🔁 Data Ingestion Flow

PokeAPI → MongoDB → ElasticSearch

---

## 🧪 API Endpoint

### GET /api/pokemon

Query Params:
- q: Pokémon name
- type: Pokémon type
- minAttack: Minimum attack value

Example:
```
/api/pokemon?q=char&type=fire&minAttack=50
```

---

## ⚙️ Environment Variables

```env
MONGO_URI=your_mongodb_atlas_uri
ELASTIC_URL=your_elastic_cloud_url
ELASTIC_API_KEY=your_elastic_api_key
FRONTEND_URL=https://redingle-assesment.vercel.app
```

---

## 🐳 Run Locally (Docker)

```bash
docker compose up --build
```

### Run ingestion (one-time)
```bash
docker exec -it redingle_assignment-backend-1 npm run ingest
```

---

## 🧠 Design Decisions

- ElasticSearch for fast, scalable search
- Debouncing to reduce API load
- Dockerized backend for consistent deployment
- Cloud services to simulate production

---
## ⚠️ Deployment Note (Free Tier Behavior)

This backend is deployed on **Render (Free Tier)**.

Due to Render’s free-tier limitations:
- The service may **go to sleep after a period of inactivity**
- The **first request after inactivity may take a few seconds** (cold start)
- Subsequent requests will be fast once the service is active

This behavior is expected and does **not indicate any issue** with the application or deployment.

## 👨‍💻 Author

**Prabal Baijal**  
Full-Stack Developer  
GitHub: https://github.com/Prabalbaijal  

---

Built as part of a Full-Stack Developer assessment.
