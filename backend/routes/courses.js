const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const db = require('../database/db');

// All routes are protected
router.use(authMiddleware);

// Get all courses
router.get('/', async (req, res) => {
  try {
    const courses = await db.allAsync('SELECT * FROM courses ORDER BY id DESC');
    res.status(200).json({
      success: true,
      courses: courses
    });
  } catch (error) {
    console.error('Error fetching courses:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching courses'
    });
  }
});

// Get single course by ID
router.get('/:id', async (req, res) => {
  try {
    const courseId = parseInt(req.params.id);
    
    if (isNaN(courseId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid course ID'
      });
    }

    const course = await db.getAsync('SELECT * FROM courses WHERE id = ?', [courseId]);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      });
    }

    res.status(200).json({
      success: true,
      course: course
    });
  } catch (error) {
    console.error('Error fetching course:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching course'
    });
  }
});

// Create new course
router.post('/', async (req, res) => {
  try {
    const { name, description, instructor } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'Course name is required'
      });
    }

    const result = await db.runAsync(
      'INSERT INTO courses (name, description, instructor) VALUES (?, ?, ?)',
      [name, description || null, instructor || null]
    );

    const newCourse = await db.getAsync('SELECT * FROM courses WHERE id = ?', [result.id]);

    res.status(201).json({
      success: true,
      message: 'Course created successfully',
      course: newCourse
    });
  } catch (error) {
    console.error('Error creating course:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating course'
    });
  }
});

// Update course by ID
router.put('/:id', async (req, res) => {
  try {
    const courseId = parseInt(req.params.id);
    const { name, description, instructor } = req.body;

    if (isNaN(courseId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid course ID'
      });
    }

    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'Course name is required'
      });
    }

    // Check if course exists
    const existingCourse = await db.getAsync('SELECT id FROM courses WHERE id = ?', [courseId]);

    if (!existingCourse) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      });
    }

    await db.runAsync(
      'UPDATE courses SET name = ?, description = ?, instructor = ? WHERE id = ?',
      [name, description || null, instructor || null, courseId]
    );

    const updatedCourse = await db.getAsync('SELECT * FROM courses WHERE id = ?', [courseId]);

    res.status(200).json({
      success: true,
      message: 'Course updated successfully',
      course: updatedCourse
    });
  } catch (error) {
    console.error('Error updating course:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating course'
    });
  }
});

// Delete course by ID
router.delete('/:id', async (req, res) => {
  try {
    const courseId = parseInt(req.params.id);

    if (isNaN(courseId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid course ID'
      });
    }

    // Check if course exists
    const existingCourse = await db.getAsync('SELECT id FROM courses WHERE id = ?', [courseId]);

    if (!existingCourse) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      });
    }

    await db.runAsync('DELETE FROM courses WHERE id = ?', [courseId]);

    res.status(200).json({
      success: true,
      message: 'Course deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting course:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting course'
    });
  }
});

module.exports = router;


