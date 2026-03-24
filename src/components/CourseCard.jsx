import React from 'react';

function CourseCard({ course, onDelete, onEdit }) {
  return (
    <div className="card">
      {/* Podaci o kursu */}
      <h3>{course.title}</h3>
      <p>Instruktor: {course.instructor}</p>
      <p>{course.duration}h</p>

      {/* Dugme za Edit (standardno plavo iz tvog CSS-a) */}
      <button onClick={() => onEdit(course)}>
        Edit
      </button>

      {/* Dugme za Delete (sa dodatnom klasom za crvenu boju) */}
      <button 
        className="btn-delete" 
        onClick={() => onDelete(course.id)}
      >
        Delete
      </button>
    </div>
  );
}

export default CourseCard;
