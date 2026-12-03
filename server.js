const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use((req,res,next)=>{
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('X-Frame-Options','DENY');
  res.setHeader('X-XSS-Protection','1; mode=block');
  next();
});

let reqCounts = {};
app.use((req,res,next)=>{
  let ip = req.ip;
  let now = Date.now();
  if(!reqCounts[ip] || now - reqCounts[ip].time > 15*60*1000){ reqCounts[ip]={count:1,time:now}; }
  else { reqCounts[ip].count++; }
  if(reqCounts[ip].count > 100) return res.status(429).json({error:'Too many requests, try later'});
  next();
});

app.use(cors());
app.use(express.json({limit:'10kb'}));
app.use(express.static(__dirname));

const db = new sqlite3.Database('internships.db');
db.serialize(()=>{
  db.run(`CREATE TABLE IF NOT EXISTS internships (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT, company TEXT, location TEXT, stipend TEXT, duration TEXT)`);
  db.get("SELECT COUNT(*) as c FROM internships", (e,r)=>{
    if(r.c===0){
      db.run("INSERT INTO internships (title,company,location,stipend,duration) VALUES ('Web Dev Intern','TechNova','Remote','10000','3 Months')");
      db.run("INSERT INTO internships (title,company,location,stipend,duration) VALUES ('Data Intern','DataWala','Jaipur','8000','2 Months')");
    }
  });
});

app.get('/',(req,res)=>res.sendFile(path.join(__dirname,'index.html')));

app.get('/api/internships',(req,res)=>{
  db.all('SELECT * FROM internships',[],(err,rows)=>res.json(rows||[]));
});

app.post('/api/internships',(req,res)=>{
  const {title,company,location,stipend,duration} = req.body;
  if(!title || title.trim().length < 3) return res.status(400).json({error:'Title kam se kam 3 letters ka hona chahiye'});
  if(!company || !location) return res.status(400).json({error:'Company aur Location jaruri hai'});
  if(title.length > 100 || company.length > 100) return res.status(400).json({error:'Input bahut lamba hai'});
  db.run('INSERT INTO internships (title,company,location,stipend,duration) VALUES (?,?,?,?,?)',[title.trim(),company.trim(),location.trim(),stipend||'',duration||''],function(err){
    if(err) return res.status(500).json({error:'DB Error'});
    res.json({id:this.lastID, title,company,location,stipend,duration});
  });
});

app.listen(PORT,()=>console.log(`Server running on ${PORT}`));
