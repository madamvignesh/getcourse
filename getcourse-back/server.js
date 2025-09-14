const express = require('express');
const cors = require('cors');
const { open } = require('sqlite');
const sqlite3 = require('sqlite3');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const dbPath = path.join(__dirname, 'coursesData.db');
let db;

app.get('/', (req, res) => {
  res.send('API is working');
});

async function initializeDatabase() {
  try {
    db = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    });

    app.listen(PORT, () => {
      console.log(`Server Running at http://localhost:${PORT}/`);
    });
  } catch (error) {
    console.error(`DB Error: ${error.message}`);
    process.exit(1);
  }
}

initializeDatabase();

app.get('/', async (req, res) => {
  res.send('API is working');
})


app.post('/user', async (req, res) => {
  const { username, password, role } = req.body;
  const userId = uuidv4();
  bcrypt.hash(password, 12, async (err, hash) => {
    if (err) {
      console.error(`Error hashing password: ${err.message}`);
      return res.status(500).json({ error: 'Internal Server Error' });
    }

    try {
      await db.run('INSERT INTO user (id, username, password, role) VALUES (?, ?, ?, ?)', [userId, username, hash, role]);
      res.status(201).json({ id: userId, username, role });
    } catch (error) {
      console.error(`Error creating user: ${error.message}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  });
});


app.post('/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await db.get('SELECT * FROM user WHERE username = ?', [username]);
    if (!user) {
      return res.status(400).json({ error: 'Invalid username or password' });
    }
    bcrypt.compare(password, user.password, (err, result) => {
      if (err) {
        console.error(`Error comparing passwords: ${err.message}`);
        return res.status(500).json({ error: 'Internal Server Error' });
      }
      if (!result) {
        return res.status(400).json({ error: 'Invalid username or password' });
      }
      const token = jwt.sign({ current_id: user.id, role: user.role }, 'MY_SECRET_TOKEN', { expiresIn: '1h' });
      res.json({ token });
    });
  } catch (error) {
    console.error(`Error during login: ${error.message}`);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});
