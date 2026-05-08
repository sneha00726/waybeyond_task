import { useState } from "react";
import axios from "axios";

export default function Home() {
  const API = process.env.NEXT_PUBLIC_API_URL;

  const [showLogin, setShowLogin] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [token, setToken] = useState("");
  const [notes, setNotes] = useState([]);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [editId, setEditId] = useState(null);

  const registerUser = () => {
    axios
      .post(`${API}/auth/register`, {
        name,
        email,
        password
      })
      .then(() => {
        alert("Account created successfully. Please sign in.");
        setShowLogin(true);
        setName("");
        setEmail("");
        setPassword("");
      })
      .catch((err) => {
        console.log(err.response?.data);
      });
  };

  const loginUser = () => {
    axios
      .post(`${API}/auth/login`, {
        email,
        password
      })
      .then((res) => {
        setToken(res.data.token);
        loadNotes(res.data.token);
      })
      .catch((err) => {
        console.log(err.response?.data);
      });
  };

  const logoutUser = () => {
    setToken("");
    setNotes([]);
    setTitle("");
    setContent("");
    setEditId(null);
    setShowLogin(true);
  };

  const loadNotes = (jwt = token) => {
    axios
      .get(`${API}/notes`, {
        headers: { Authorization: jwt }
      })
      .then((res) => {
        setNotes(res.data);
      })
      .catch((err) => {
        console.log(err.response?.data);
      });
  };

  const saveNote = () => {
    if (editId) {
      axios
        .put(
          `${API}/notes/${editId}`,
          { title, content },
          { headers: { Authorization: token } }
        )
        .then(() => {
          setTitle("");
          setContent("");
          setEditId(null);
          loadNotes();
        })
        .catch((err) => {
          console.log(err.response?.data);
        });
    } else {
      axios
        .post(
          `${API}/notes`,
          { title, content },
          { headers: { Authorization: token } }
        )
        .then(() => {
          setTitle("");
          setContent("");
          loadNotes();
        })
        .catch((err) => {
          console.log(err.response?.data);
        });
    }
  };

  const editNote = (note) => {
    setEditId(note._id);
    setTitle(note.title);
    setContent(note.content);
  };

  const deleteNote = (id) => {
    axios
      .delete(`${API}/notes/${id}`, {
        headers: { Authorization: token }
      })
      .then(() => {
        loadNotes();
      })
      .catch((err) => {
        console.log(err.response?.data);
      });
  };

  return (
    <div className="wrapper">
      <div className="page-card">
        <h1 className="heading">Notes Manager</h1>

        {!token && (
          <div className="auth-section">
            <div className="switch-buttons">
              <button
                className={showLogin ? "active-btn" : ""}
                onClick={() => setShowLogin(true)}
              >
                Sign In
              </button>

              <button
                className={!showLogin ? "active-btn" : ""}
                onClick={() => setShowLogin(false)}
              >
                Create Account
              </button>
            </div>

            {!showLogin && (
              <div className="form-box">
                <input
                  className="input"
                  placeholder="Full name"
                  onChange={(e) => setName(e.target.value)}
                />

                <input
                  className="input"
                  placeholder="Email address"
                  onChange={(e) => setEmail(e.target.value)}
                />

                <input
                  className="input"
                  type="password"
                  placeholder="Password"
                  onChange={(e) => setPassword(e.target.value)}
                />

                <button className="main-btn" onClick={registerUser}>
                  Register
                </button>
              </div>
            )}

            {showLogin && (
              <div className="form-box">
                <input
                  className="input"
                  placeholder="Email address"
                  onChange={(e) => setEmail(e.target.value)}
                />

                <input
                  className="input"
                  type="password"
                  placeholder="Password"
                  onChange={(e) => setPassword(e.target.value)}
                />

                <button className="main-btn" onClick={loginUser}>
                  Login
                </button>
              </div>
            )}
          </div>
        )}

        {token && (
          <div className="notes-section">
            <div className="top-actions">
              <h2 className="sub-heading">Your Notes</h2>

              <div className="action-group">
                <button className="logout-btn" onClick={logoutUser}>
                  Logout
                </button>
              </div>
            </div>

            <div className="note-form">
              <input
                className="input"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <textarea
                className="textarea"
                placeholder="Write your note here..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />

              <button className="main-btn" onClick={saveNote}>
                {editId ? "Update Note" : "Add Note"}
              </button>
            </div>

            <div className="notes-list">
              {notes.length === 0 && (
                <p className="empty-text">No notes available</p>
              )}

              {notes.map((note, index) => (
                <div className="note-card" key={note._id}>
                  <div className="note-head">
                    <h3>
                      {index + 1}. {note.title}
                    </h3>

                    <div className="note-actions">
                      <button onClick={() => editNote(note)}>Edit</button>

                      <button
                        className="delete-btn"
                        onClick={() => deleteNote(note._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                  <p>{note.content}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}