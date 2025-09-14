const initializeDatabase = require('../database/baseconnect');

const GetCourses = async (req, res) => {
    const db = await initializeDatabase();
    const { current_id, role } = req.auth;
   try{
    const courses = await db.all('SELECT * FROM course WHERE id = ?', [current_id]);
    res.json(courses);
   } catch (error) {
       console.error(`Error fetching courses: ${error.message}`);
       res.status(500).json({ error: 'Internal Server Error' });
   }
};

const GetStudents = async (req, res) => {
    const db = await initializeDatabase();
    const { current_id, role } = req.auth;
    console.log(current_id, role);
    if (role !== 'admin') {
        return res.status(403).json({ error: 'Access denied' });
    } else {
        const students = await db.all('SELECT * FROM user WHERE role = ?', ['student']);
        res.json(students);
    }

}

const GetStudentsCourses = async (req, res) => {
    const db = await initializeDatabase();
    const { current_id, role } = req.auth;
    if (role !== 'admin') {
        return res.status(403).json({ error: 'Access denied' });
    }
    try{
        const courses = await db.all('SELECT * FROM course');
        res.json(courses);
    } catch (error) {
        console.error(`Error fetching courses: ${error.message}`);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

const GetAllCourses = async (req, res) => {
  try {
    const db = await initializeDatabase();
    const courses = await db.all('SELECT * FROM coursesList');
    res.json(courses );  // wrapped in an object
  } catch (error) {
    console.error(`Error fetching courses: ${error.message}`);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
module.exports = { GetCourses, GetStudents, GetAllCourses, GetStudentsCourses };