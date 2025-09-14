const initializeDatabase = require('../database/baseconnect');
const {v4: uuid} = require('uuid');

const PostCourse = async (req, res) => {
  const { name, code } = req.body;
  const db = await initializeDatabase();
  const courseId = uuid();
  const { current_id, role } = req.auth;

  if (role !== 'student') {
    return res.status(403).json({ error: 'Only students can enroll' });
  }

  try {
    // // prevent duplicate enrollment
    // const existing = await db.get(
    //   'SELECT * FROM course WHERE id = ? AND code = ?',
    //   [current_id, code]
    // );
    // if (existing) {
    //   return res.status(400).json({ error: 'Already enrolled in this course' });
    // }

    await db.run(
      'INSERT INTO course (id, sub_id, name, code) VALUES (?, ?, ?, ?)',
      [current_id, courseId, name, code]
    );
    res.status(201).json({ id: current_id, sub_id: courseId, name, code });
  } catch (error) {
    console.error(`Error during adding course: ${error.message}`);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

const PostNewCourse = async (req, res) => {
    const { name, code } = req.body;
    const db = await initializeDatabase();
    const courseId = uuid();
    try {
        const result = await db.run('INSERT INTO coursesList (tab_id, name, code) VALUES (?, ?, ?)', [courseId, name, code]);
        res.status(201).json({ tab_id: courseId, name, code });
    } catch (error) {
        console.error(`Error during adding course: ${error.message}`);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
module.exports = { PostCourse, PostNewCourse };

