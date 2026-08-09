# AI Resume Analyzer

An AI-powered resume analyzer that compares a PDF resume against a job description and provides an ATS-style analysis using Google Gemini.

## Features

- Upload a resume in PDF format
- Paste a job description
- Extract resume text automatically
- Analyze the resume using Gemini AI
- Generate a resume match score
- Identify matched and missing skills
- Highlight strengths and weaknesses
- Provide resume improvement suggestions
- Simple React + Tailwind CSS frontend
- FastAPI backend

## Tech Stack

### Frontend
- React
- Vite
- Tailwind CSS

### Backend
- FastAPI
- Python
- pypdf
- Google Gemini API

## Project Structure

```text
resume_analyzer_project_fastapi/
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── ...
├── server/
│   ├── main.py
│   ├── .env
│   ├── requirements.txt
│   └── venv/
└── README.md
```

## Backend Setup

```bash
cd server
python -m venv venv
```

### Windows

```powershell
venv\Scripts\activate
```

Install dependencies:

```bash
pip install fastapi uvicorn python-multipart pypdf google-genai python-dotenv
```

Create `server/.env`:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Start the backend:

```bash
uvicorn main:app --reload
```

Backend:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

## Frontend Setup

```bash
cd client
npm install
npm install tailwindcss @tailwindcss/vite
npm run dev
```

Frontend:

```text
http://localhost:5173
```

## How It Works

```text
User
 │
 │ Upload PDF + Job Description
 ▼
React Frontend
 │
 │ POST /analyze
 ▼
FastAPI Backend
 │
 ├── Extract PDF text
 │
 ▼
Gemini AI
 │
 │ Analyze resume
 ▼
JSON Response
 │
 ▼
React Frontend
 │
 ▼
Display Analysis
```

## API

### POST `/analyze`

Accepts:

| Field | Type | Description |
|---|---|---|
| `resume` | PDF | Candidate resume |
| `job_description` | String | Target job description |

Example response:

```json
{
  "score": 82,
  "summary": "Strong match for the position.",
  "matched_skills": [
    "Python",
    "FastAPI",
    "REST APIs"
  ],
  "missing_skills": [
    "Docker"
  ],
  "strengths": [
    "Strong backend development experience"
  ],
  "weaknesses": [
    "Limited cloud experience"
  ],
  "suggestions": [
    "Add Docker experience if applicable"
  ]
}
```

## Environment Variables

Create `server/.env`:

```env
GEMINI_API_KEY=your_gemini_api_key
```

**Never commit your `.env` file or Gemini API key to GitHub.**

Recommended `.gitignore`:

```gitignore
server/.env
server/venv/
client/node_modules/
client/dist/
__pycache__/
*.pyc
.vscode/
```

## Running the Project

### Terminal 1 — Backend

```powershell
cd server
venv\Scripts\activate
uvicorn main:app --reload
```

### Terminal 2 — Frontend

```bash
cd client
npm run dev
```

Then open:

```text
http://localhost:5173
```

## Future Improvements

- User authentication
- Resume history
- Database integration
- OCR support for scanned resumes
- Better ATS keyword analysis
- Resume recommendations
- Resume rewriting
- Multiple resume comparison
- Docker deployment
- Production rate limiting and security

## License

This project is for educational and personal use.
