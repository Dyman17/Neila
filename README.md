# AI Doctor Assistant

A simple web application that helps users identify the right doctor based on their symptoms and provides directions to nearby doctors via 2GIS.

## Features

- Symptom-based doctor recommendation using AI (Google Gemini API)
- Doctor catalog with quick selection
- User accounts with registration and login
- Personalized search history and favorites (stored in database)
- Mobile-friendly responsive design
- 2GIS routing functionality

## Tech Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Python with FastAPI
- AI: Google Gemini API
- Database: SQLite
- Authentication: JWT tokens, bcrypt password hashing

## Project Structure

```
/project-root
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── main.js
└── server/
    ├── server.py
    └── requirements.txt
```

## Setup Instructions

### Prerequisites

- Python 3.8+
- Node.js (optional, for development)

### Installation

1. Install Python dependencies:
   ```bash
   cd server
   pip install -r requirements.txt
   ```

2. Set up Google API Key:
   ```bash
   export GOOGLE_API_KEY='your_api_key_here'
   ```
   
   Or create a `.env` file in the server directory with:
   ```
   GOOGLE_API_KEY=your_api_key_here
   ```

### Running the Application

1. Start the backend server:
   ```bash
   cd server
   python server.py
   ```
   
   The server will run on `http://localhost:8000`

2. Open the frontend:
   - Simply open `frontend/index.html` in your browser
   - Or use a local server like `python -m http.server` in the frontend directory

## Usage

1. Open the application in your browser
2. Register for an account or log in
3. Either:
   - Type your symptoms in the chat and press "Send"
   - Or browse the doctor catalog and select a specialist
4. The AI will recommend the appropriate doctor
5. Use the "Route to Doctor in 2GIS" button to navigate to nearby doctors
6. Access your personalized history and favorites from the respective tabs

## API Endpoints

- `POST /api/register` - Register a new user account
- `POST /api/login` - Login to existing account
- `POST /api/chat` - Process symptoms and return doctor recommendation
- `GET /api/history` - Get user's search history
- `POST /api/favorites` - Add doctor to user's favorites
- `GET /api/favorites` - Get user's favorite doctors
- `DELETE /api/favorites/{doctor_type}` - Remove doctor from favorites
- `GET /health` - Health check endpoint

## Database Schema

The application uses SQLite with the following tables:

- `users`: Stores user account information (id, email, password_hash, name)
- `history`: Stores user's symptom history (id, user_id, symptoms, doctor_type, urgency, gis_link, timestamp)
- `favorites`: Stores user's favorite doctors (id, user_id, doctor_type, added_at)

## Security Features

- Passwords are securely hashed using bcrypt
- Authentication via JWT tokens
- Protected endpoints requiring valid tokens
- Session management with automatic expiration

## Fallback Mechanism

If the Gemini API is not available or the server is down, the application uses a keyword-based fallback system to recommend doctors based on symptom keywords.

## License

This project is open-source and available under the MIT license.