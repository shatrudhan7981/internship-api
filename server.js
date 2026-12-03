const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const db = new sqlite3.Database('internship.db');
db.serialize(() => {
  db.run("CREATE TABLE IF NOT EXISTS internships (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT, company TEXT, location TEXT, stipend TEXT, duration TEXT)");
  db.get("SELECT COUNT(*) as c FROM internships", (e, r) => {
    if (r.c === 0) {
      db.run("INSERT INTO internships (title, company, location, stipend, duration) VALUES ('Web Dev Intern','TechNova','Remote','10000','3 Months')");
      db.run("INSERT INTO internships (title, company, location, stipend, duration) VALUES ('Data Intern','DataWala','Jaipur','8000','2 Months')");
    }
  });
});

app.get('/api/internships', (req, res) => {
  db.all("SELECT * FROM internships", (e, rows) => res.json(rows));
});

app.post('/api/internships', (req, res) => {
  const { title, company, location, stipend, duration } = req.body;
  db.run("INSERT INTO internships (title, company, location, stipend, duration) VALUES (?,?,?,?,?)", [title, company, location, stipend, duration], function(e) {
    res.json({ id: this.lastID, title, company, location, stipend, duration });
  });
});

app.get('/', (req, res) => res.send('Internship API Running'));

app.listen(3000, () => console.log('Server on 3000'));
