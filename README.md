# SLAB Resilience Agent

A browser agent QA & resilience tester built for the SLAB Hackathon at GCELT Kolkata.

Instead of automating a business workflow, this agent tests other browser workflows for reliability — running them repeatedly, detecting failures, attempting recovery, and producing a structured resilience report.

## Live Deployments

- **Frontend**: [slab-resilience-agent.vercel.app](https://slab-resilience-agent.vercel.app)
- **Backend API**: [slab-resilience-agent.onrender.com](https://slab-resilience-agent.onrender.com)
  - Health check: [/health](https://slab-resilience-agent.onrender.com/health)
  - Metrics: [/api/metrics](https://slab-resilience-agent.onrender.com/api/metrics)

> Note: the backend is on Render's free tier, which spins down after inactivity. The first request after idle time may take 10–30 seconds to wake up.

## Tech Stack

- **Backend**: FastAPI (Python)
- **Frontend**: React + TypeScript + Vite
- **Browser Automation**: webcmd
- **Deployment**: Vercel (frontend) + Render (backend)

## Project Structure

backend/ # FastAPI app — routes, resilience logic, evaluation, webcmd integration
frontend/ # React + Vite dashboard and report UI
webcmd/ # Reusable browser commands
test-sites/ # Deliberately breakable demo site for testing resilience
storage/ # Traces, screenshots, reports (generated at runtime)
docs/ # Architecture and demo documentation


## Local Development

### Backend
```bash
cd backend
pip install -r requirements.txt
python -m uvicorn app.main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Team

Built by Technova for SLAB Hackathon 2026 — Government College of Engineering and Leather Technology, Kolkata.