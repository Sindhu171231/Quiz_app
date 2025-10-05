My Quiz App

A web-based quiz application with a timer, tab-switch detection, and a sidebar to view rules. Users can attempt quizzes, view their scores and see which answers were correct/incorrect. The app has a backend (Node.js + SQLite) and a React frontend.

Features

Multiple-choice quiz questions fetched from a backend

Timer-based quiz (5 minutes)

Tab-switching detection with alerts (limit: 2)

Shows correct answers after submission

Retake quiz option

Sidebar to view quiz rules during the quiz

Responsive UI using Tailwind CSS
my-quiz-app/
│
├── backend/                 # Node.js backend
│   ├── db/
│   │   ├── quiz.db          # SQLite database
│   │   └── quizDB.js        # Script to initialize DB
│   ├── index.js             # Express server and API routes
│   └── package.json         # Backend dependencies
│
├── src/                     # React frontend
│   ├── components/
│   │   ├── QuizStart.js     # Start screen + rules popup
│   │   ├── QuizQuestion.js  # Quiz question component
│   │   ├── QuizResult.js    # Quiz results + retake option
│   │   └── SidebarRules.js  # Sidebar component for rules
│   ├── App.js               # Main React component
│   ├── index.js             # Entry point
│   └── index.css            # Styles
│
├── public/
│   └── index.html           # HTML template
│
├── package.json             # Frontend dependencies
└── README.md                # Project documentation
***Backend

Navigate to the backend folder:

cd my-quiz-app/backend


Install dependencies:

npm install


Start the backend server:

node server.js


The backend runs on http://localhost:5000.

***Frontend***

Navigate to the frontend folder:

cd my-quiz-app


Install dependencies:

npm install


Start the React app:

npm start

***Backend routes***
How to test in Postman:

Open Postman → New Request → GET

URL: http://localhost:5000/quiz/questions

Click Send → You should see the JSON array of questions.

2. Submit Quiz Answers

Endpoint:

POST /quiz/submit


Description:
Accepts the user's answers, calculates the score, and returns the results including which answers were correct/incorrect.

Request Body: (JSON)

{
  "answers": {
    "1": 4,
    "2": 1,
    "3":2,
    "4":3,
    "5":2,
    "6":1,
    "7":3,
    "8":2,
    "9":4,
    "10:3
  }
}

The frontend runs on http://localhost:3000 (or your default port).

***Backend routes 
