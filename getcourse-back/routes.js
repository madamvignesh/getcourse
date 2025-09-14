const express = require('express');
const cors = require('cors');
const PORT = 3001;

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Import routes
const baseRoutes = require('./routes/baseRoutes');
const { AuthenticateToken } = require('./authentic/auth');
const {GetCourses, GetStudents, GetAllCourses, GetStudentsCourses} = require('./getmethods/path');
const {Login, SignUp} = require('./security/path');
const {PostCourse, PostNewCourse} = require('./postmethods/path');
const {DeleteCourse, DeleteCourseList} = require('./deletemethods/path')

app.use('/', baseRoutes);
app.get('/api/courses', AuthenticateToken, GetCourses);

app.post('/login', Login);
app.post('/signup', SignUp);

app.get('/api/studentsCourses', AuthenticateToken, GetStudentsCourses);
app.get('/api/allcourses', AuthenticateToken, GetAllCourses);
app.get('/api/students', AuthenticateToken, GetStudents);


app.post('/api/course', AuthenticateToken, PostCourse);
app.post('/api/newcourse', AuthenticateToken, PostNewCourse);

app.delete('/api/course/:id', AuthenticateToken, DeleteCourse);
app.delete('/api/delcourse/:id', AuthenticateToken, DeleteCourseList);
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});
