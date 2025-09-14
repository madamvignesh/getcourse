const initializeDatabase = require('../database/baseconnect');

const DeleteCourse = async (req, res) => {
    const db = await initializeDatabase();
    const { id } = req.params;
    const { current_id, role } = req.auth;
    if (role !== 'admin') {
        return res.status(403).json({ error: 'Access denied' });
    }
    try {
        await db.run(`DELETE FROM course WHERE sub_id = ?`, [id]);
        res.status(200).json({ message: 'Course deleted successfully' });
    } catch (error) {
        console.error(`Error during deleting course: ${error.message}`);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

const DeleteCourseList = async (req, res) => {
    const db = await initializeDatabase();
    const { id } = req.params;
    const { current_id, role } = req.auth;
    if (role !== 'admin') {
        return res.status(403).json({ error: 'Access denied' });
    }
    try {
        const data = await db.get(`SELECT code FROM coursesList WHERE tab_id = ?`,[id])
        console.log("data:", data)
        await db.run(`DELETE FROM coursesList WHERE tab_id = ?`, [id]);
        await db.run(`DELETE FROM course WHERE code = ?`,[data.code]);
        res.status(200).json({ message: 'Course deleted successfully' });
    } catch (error) {
        console.error(`Error during deleting course: ${error.message}`);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

module.exports = { DeleteCourse, DeleteCourseList };