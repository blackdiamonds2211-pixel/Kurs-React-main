import { useState, useRef } from "react";
import CourseCard from "./components/CourseCard";
import reactLogo from "./assets/react.svg"; 
import "./App.css";

function App() {
  const dostupniKursevi = ["HTML", "CSS", "JavaScript", "React"];
  const formaRef = useRef(null);

  const [courses, setCourses] = useState([
    { id: 1, title: "JavaScript", instructor: "Marko", duration: 40 },
    { id: 2, title: "React", instructor: "Ana", duration: 60 },
    { id: 3, title: "HTML/CSS", instructor: "Jovan", duration: 30 }
  ]);

  const [title, setTitle] = useState("");
  const [instructor, setInstructor] = useState("");
  const [duration, setDuration] = useState("");
  const [editId, setEditId] = useState(null);

  // State za Modal
  const [showModal, setShowModal] = useState(false);
  const [courseToDelete, setCourseToDelete] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    if (!title || !instructor || !duration) {
      alert("Sva polja su obavezna");
      return;
    }
    if (editId === null) {
      setCourses([...courses, { id: Date.now(), title, instructor, duration }]);
    } else {
      setCourses(courses.map(c => c.id === editId ? { ...c, title, instructor, duration } : c));
      setEditId(null);
    }
    setTitle(""); setInstructor(""); setDuration("");
  }

  // Funkcija koja samo otvara modal i pamti koji ID treba obrisati
  const confirmDelete = (id) => {
    setCourseToDelete(id);
    setShowModal(true);
  };

  // Funkcija koja zapravo briše kad klikneš "DA" u modalu
  const executeDelete = () => {
    setCourses(courses.filter(c => c.id !== courseToDelete));
    setShowModal(false);
    setCourseToDelete(null);
  };

  const editCourse = (course) => {
    setTitle(course.title);
    setInstructor(course.instructor);
    setDuration(course.duration);
    setEditId(course.id);
    formaRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="container">
      {/* MODAL KOJI ZATAMNJUJE EKRAN */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Da li želite da izbrišete ovaj kurs?</h3>
            <div className="modal-buttons">
              <button onClick={executeDelete} className="btn-confirm">Da, obriši</button>
              <button onClick={() => setShowModal(false)} className="btn-cancel">Odustani</button>
            </div>
          </div>
        </div>
      )}

      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <img src="/vite.svg" alt="Vite" style={{ width: "50px", marginRight: "20px" }} />
        <img src={reactLogo} alt="React" style={{ width: "50px" }} />
      </div>

      <h1 style={{ textAlign: "center" }}>Course Manager</h1>

      <form ref={formaRef} onSubmit={handleSubmit}>
        <select value={title} onChange={(e) => setTitle(e.target.value)}>
          <option value="">Izaberi Kurs</option>
          {dostupniKursevi.map(k => <option key={k} value={k}>{k}</option>)}
        </select>
        <input type="text" placeholder="Instruktor" value={instructor} onChange={(e) => setInstructor(e.target.value)} />
        <input type="number" placeholder="Trajanje (h)" value={duration} onChange={(e) => setDuration(e.target.value)} />
        <button type="submit" style={{ width: "100%", background: editId ? "#2ecc71" : "#3498db" }}>
          {editId ? "Sačuvaj izmene" : "Dodaj kurs"}
        </button>
      </form>

      <div className="list">
        {courses.map(course => (
          <CourseCard key={course.id} course={course} onDelete={confirmDelete} onEdit={editCourse} />
        ))}
      </div>
    </div>
  );
}

export default App;
