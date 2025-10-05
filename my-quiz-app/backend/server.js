const express = require('express');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const initDB = require('./db/quizDB');
const cors = require("cors");



const app = express();
const PORT = 5000;
const DB_PATH = path.join(__dirname, 'db/quiz.db');
app.use(cors()); // allow all origins
// Initialize database and insert questions
initDB();

// Middleware
app.use(bodyParser.json());

// -------------------
// Endpoint: Get all questions (without correct answer)
// -------------------
app.get('/', (req, res) => {
    res.send("Server is working!");
});

app.get('/quiz/questions', (req, res) => {
    const db = new sqlite3.Database(DB_PATH);

    // Query all questions
    db.all(
        "SELECT id, question, option1, option2, option3, option4 FROM questions",
        [],
        (err, rows) => {
            if (err) {
                db.close();
                return res.status(500).json({ error: err.message });
            }

            const result = rows.map(q => ({
                id: q.id,
                question: q.question,
                options: [q.option1, q.option2, q.option3, q.option4]
            }));

            res.json(result);

            // Close DB after query completes
            db.close((err) => {
                if (err) console.error("Error closing DB:", err.message);
            });
        }
    );
});

// -------------------
// Endpoint: Submit quiz answers and calculate score
// -------------------
app.post('/quiz/submit', (req, res) => {
    const userAnswers = req.body.answers; // { "1": 2, "2": 3, ... }
    const ids = Object.keys(userAnswers);
    if (ids.length === 0) return res.status(400).json({ error: "No answers provided." });

    const placeholders = ids.map(() => "?").join(",");
    const db = new sqlite3.Database(DB_PATH);

    db.all(
        `SELECT id, question, option1, option2, option3, option4, correct_option FROM questions WHERE id IN (${placeholders})`,
        ids,
        (err, rows) => {
            if (err) {
                db.close();
                return res.status(500).json({ error: err.message });
            }

            let score = 0;
            const results = rows.map(q => {
                const selected = userAnswers[q.id];
                const correct = q.correct_option;
                if (selected == correct) score++;

                return {
                    id: q.id,
                    question: q.question,
                    options: [q.option1, q.option2, q.option3, q.option4],
                    selected,
                    correct
                };
            });

res.json({ score, total: ids.length, results });

            // Close DB after query completes
            db.close((err) => {
                if (err) console.error("Error closing DB:", err.message);
            });
        }
    );
});


// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
