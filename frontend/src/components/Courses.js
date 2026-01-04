import React, { useState, useEffect, useCallback } from 'react';

function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    instructor: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    };
  };

  const fetchCourses = useCallback(async () => {
    const token = localStorage.getItem('token');
    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    };

    try {
      const response = await fetch('/api/courses', {
        headers: headers
      });

      if (response.ok) {
        const data = await response.json();
        setCourses(data.courses || []);
      } else if (response.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Error fetching courses' });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    try {
      const url = editingId 
        ? `/api/courses/${editingId}` 
        : '/api/courses';
      const method = editingId ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method: method,
        headers: getAuthHeaders(),
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ type: 'success', text: data.message || 'Course saved successfully' });
        setFormData({ name: '', description: '', instructor: '' });
        setEditingId(null);
        setShowForm(false);
        fetchCourses();
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      } else {
        setMessage({ type: 'error', text: data.message || 'Error saving course' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Network error. Please try again.' });
    }
  };

  const handleEdit = (course) => {
    setFormData({
      name: course.name,
      description: course.description || '',
      instructor: course.instructor || ''
    });
    setEditingId(course.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this course?')) {
      return;
    }

    try {
      const response = await fetch(`/api/courses/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ type: 'success', text: data.message || 'Course deleted successfully' });
        fetchCourses();
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      } else {
        setMessage({ type: 'error', text: data.message || 'Error deleting course' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Network error. Please try again.' });
    }
  };

  const handleCancel = () => {
    setFormData({ name: '', description: '', instructor: '' });
    setEditingId(null);
    setShowForm(false);
  };

  if (loading) {
    return <div className="container">Loading courses...</div>;
  }

  return (
    <div className="container">
      <div className="courses-container">
        <h1 style={{ marginBottom: '20px' }}>Courses Management</h1>

        {message.text && (
          <div className={`alert alert-${message.type === 'success' ? 'success' : 'error'}`}>
            {message.text}
          </div>
        )}

        {!showForm && (
          <button 
            className="btn btn-primary" 
            onClick={() => setShowForm(true)}
            style={{ marginBottom: '20px' }}
          >
            Add New Course
          </button>
        )}

        {showForm && (
          <div className="course-form">
            <h2>{editingId ? 'Edit Course' : 'Add New Course'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Course Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="description">Description</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="instructor">Instructor</label>
                <input
                  type="text"
                  id="instructor"
                  name="instructor"
                  value={formData.instructor}
                  onChange={handleChange}
                />
              </div>
              <div className="course-actions">
                <button type="submit" className="btn btn-success">
                  {editingId ? 'Update Course' : 'Add Course'}
                </button>
                <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="courses-list">
          {courses.length === 0 ? (
            <div className="course-card">
              <p>No courses found. Add your first course!</p>
            </div>
          ) : (
            courses.map(course => (
              <div key={course.id} className="course-card">
                <h3>{course.name}</h3>
                {course.description && <p><strong>Description:</strong> {course.description}</p>}
                {course.instructor && <p><strong>Instructor:</strong> {course.instructor}</p>}
                <div className="course-actions">
                  <button 
                    className="btn btn-primary" 
                    onClick={() => handleEdit(course)}
                  >
                    Edit
                  </button>
                  <button 
                    className="btn btn-danger" 
                    onClick={() => handleDelete(course.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Courses;

