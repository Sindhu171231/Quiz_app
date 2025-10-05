const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const questions = require('../data/questions');

const DB_PATH = path.join(__dirname, 'quiz.db');

// Function to initialize database and insert questions
function quizDB() {
    const db = new sqlite3.Database(DB_PATH, (err) => {
        if (err) return console.error("Error opening DB:", err.message);
        console.log("Connected to SQLite database.");
    });

    db.serialize(() => {
        // Create table if not exists
        db.run(`
            CREATE TABLE IF NOT EXISTS questions (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                question TEXT NOT NULL,
                option1 TEXT NOT NULL,
                option2 TEXT NOT NULL,
                option3 TEXT NOT NULL,
                option4 TEXT NOT NULL,
                correct_option INTEGER NOT NULL
            )
        `);

        // Check if questions already exist
      db.get("SELECT COUNT(*) AS count FROM questions", (err, row) => {
    if(err) console.error(err.message);

    if(row.count === 0){
        const stmt = db.prepare(`
            INSERT INTO questions (question, option1, option2, option3, option4, correct_option)
            VALUES (?, ?, ?, ?, ?, ?)
        `);
        questions.forEach(q => stmt.run(q));
        stmt.finalize(() => {
            console.log("Inserted quiz questions into database.");
            db.close(); // Close after inserts
        });
    } else {
        console.log("Questions already exist in database. Skipping insertion.");
        db.close();
    }
});
    });
}


// Export the function
module.exports = quizDB;
