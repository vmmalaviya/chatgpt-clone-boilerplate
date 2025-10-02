# ChatGPT Clone Boilerplate

This project is a boilerplate for a ChatGPT-style application with a **React (Vite + Tailwind)** frontend and a **Python (FastAPI)** backend. It supports chat streaming and multi-chat sessions out of the box.

---

## 🚀 Features
- React frontend with ChatGPT-like UI (sidebar, multi-chat, input box, streaming messages).
- TailwindCSS for styling and responsive design.
- FastAPI backend with REST and streaming endpoints.
- Simple conversation management (in-memory, extendable to DB).
- Easy to extend with authentication and persistent storage.

---

## 📂 Project Structure

chatgpt-clone-boilerplate/
├── backend/
│ ├── main.py # FastAPI backend entry point
│ ├── llm_client.py # LLM API integration (OpenAI by default)
│ ├── requirements.txt # Backend dependencies
│
├── frontend/
│ ├── index.html
│ ├── package.json # Frontend dependencies
│ ├── vite.config.js
│ ├── tailwind.config.js
│ └── src/
│ ├── App.jsx
│ ├── components/ # Chat UI components
│ └── main.jsx
│
└── README.md


---

## ⚙️ Backend Setup (FastAPI)

1. Navigate to backend:
   ```bash
   cd backend

2. Create a virtual environment (optional but recommended):
python -m venv venv
source venv/bin/activate   # macOS/Linux
venv\Scripts\activate      # Windows

3. Install dependencies:
pip install -r requirements.txt

4. Run FastAPI server:
uvicorn main:app --reload --port 8000

The API will be available at:

http://localhost:8000 (docs at /docs)


## ⚙️ Frontend Setup (React + Vite)

1. Navigate to frontend:

cd frontend


2. Install dependencies:

npm install


3. Run dev server:

npm run dev


The app will be available at:

http://localhost:5173

## Connecting Frontend and Backend

The frontend fetches responses from the backend at http://localhost:8000/api/chat.

Ensure both frontend and backend servers are running.

You can configure the API URL in src/App.jsx.


## MIT License

Connecting Frontend and Backend

The frontend fetches responses from the backend at http://localhost:8000/api/chat.

Ensure both frontend and backend servers are running.

You can configure the API URL in src/App.jsx.