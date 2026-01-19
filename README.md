# 🏦 AI Insurance Claims Automation Platform

An end-to-end AI-powered insurance claims processing platform that automates document verification, damage detection, and claim assessment using modern AI microservices.

Built with a real-world architecture used in InsurTech startups.

## 🚀 Project Overview

Insurance claim processing is traditionally slow, manual, and error-prone.
This platform automates the entire workflow using AI:

- OCR extracts text from police reports & repair estimates
- Computer Vision detects vehicle presence/damage
- AI engine validates claims and estimates payout
- Backend manages claim lifecycle
- Frontend provides a modern SaaS dashboard

The result is a near real-time, automated claims pipeline.

## 🧠 System Architecture

```
User → Next.js Frontend
        ↓
Node.js Backend (Express)
        ↓
AI Inference Service (FastAPI)
        ↓
OCR + YOLO + AI Reasoning
        ↓
MongoDB Database
```

## 🛠 Tech Stack

### Frontend
- Next.js (App Router)
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Multer (file uploads)

### AI Microservice
- FastAPI
- Tesseract OCR
- PDF2Image (Poppler)
- YOLOv8 (Ultralytics)
- LLM (Mistral / Llama compatible)
- ngrok (public API tunneling)

### Infrastructure
- MongoDB Atlas (Free Tier)
- Google Colab (AI Inference)
- ngrok (API exposure)
- Render (backend ready)
- Vercel (frontend ready)

## ✨ Current Features

### Claim Submission
- Upload police report PDF
- Upload repair estimate PDF
- Upload accident damage photo
- Submit claim from modern UI

### AI Processing
- OCR extracts text from PDFs
- YOLO detects vehicle from image
- AI reasoning validates claim
- Estimated payout calculation

### Backend Automation
- File storage
- Claim lifecycle management
- AI request orchestration
- Error handling & retries
- Database persistence

### Dashboard
- View all claims
- Status tracking
- Claim summaries
- Professional SaaS UI

### Claim Detail Page
- Customer profile
- Document summary
- OCR extracted text
- Vision results
- AI decision
- Timeline

## 📂 Project Structure

```
Ai-Insurance-Claim/
│
├── frontend/              # Next.js UI
│   ├── app/
│   ├── components/
│   ├── services/
│   └── styles/
│
├── backend/               # Node.js API
│   ├── controllers/
│   ├── routes/
│   ├── models/
│   ├── services/
│   ├── uploads/
│   └── app.js
│
└── ai-service/            # Colab FastAPI server (notebook)
```

## ⚙ How the System Works

1. User uploads documents via frontend
2. Backend stores files and creates claim record
3. Backend sends files to AI API
4. AI server runs:
   - OCR on PDFs
   - YOLO on images
   - AI reasoning
5. AI returns structured JSON result
6. Backend saves AI result in MongoDB
7. Frontend displays claim decision

## 🧪 Example AI Output

```json
{
  "valid": true,
  "fraud_risk": "low",
  "payout": 36000
}
```

## 📊 Sample Claim Record

```json
{
  "name": "John Doe",
  "email": "johndoe@gmail.com",
  "status": "completed",
  "aiResult": {
    "police_text": "...",
    "estimate_text": "...",
    "damage": [...],
    "llm_result": "..."
  }
}
```

## 🔐 Security & Best Practices

- Environment variables for secrets
- Read-only API tokens
- Request timeouts & retries
- Graceful AI fallback logic
- Safe file uploads

## 🎯 Current Status

| Module | Status |
|--------|--------|
| Frontend UI | ✅ Complete |
| Backend API | ✅ Complete |
| MongoDB Storage | ✅ Complete |
| OCR Engine | ✅ Complete |
| Vision AI | ✅ Complete |
| AI Microservice | ✅ Complete |
| Claim Automation | ✅ Complete |
| Dashboard | ✅ Complete |
| Claim Detail Page | ✅ Complete |

## 🚧 Known Limitations (Demo Environment)

- Colab AI server is for demo only
- ngrok URL changes on restart
- Free GPU memory constraints
- LLM inference may fallback

These are expected in free-tier environments.

## 🔮 Future Roadmap

### Phase 2 — Platform Enhancements
- Authentication & login system
- Role-based access (Admin / User)
- Claim status timeline
- PDF preview & download
- AI-generated claim report

### Phase 3 — Advanced AI
- Custom-trained damage detection model
- Fraud detection scoring model
- NLP-based document consistency check
- Historical claim risk analysis

### Phase 4 — Enterprise Features
- Admin approval workflow
- Manual override system
- Claim comments & audit trail
- Email notifications
- Payment gateway integration

### Phase 5 — Cloud Deployment
- AI service on Render / Fly.io
- Backend on Render
- Frontend on Vercel
- CI/CD pipelines
- Docker containers

## 📌 Resume Description

Built a full-stack AI-powered insurance claims automation platform using Next.js, Node.js, FastAPI, YOLOv8, Tesseract OCR, LLM reasoning, and MongoDB. The system automates document verification, damage detection, and payout estimation with real-time AI inference.

## 🏁 Conclusion

This project demonstrates:

- Real-world microservice architecture
- AI integration in production pipelines
- Scalable backend design
- Modern SaaS frontend
- End-to-end automation

It reflects how modern InsurTech platforms are built.

## 🤝 Author

Soubhadra Bhattacharya  
Full Stack Developer