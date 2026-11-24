"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isloading, setIsloading] = useState(false);
  const [notes, setNotes] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const fetchNotes = async () => {
    try {
      const res = await fetch("/api/notes");
      const data = await res.json();
      setNotes(data);
    } catch (error) {
      console.error("Error fetching notes:", error);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchNotes();
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();

    if (!title || !content) {
      alert("Please fill the form!!!!");
      return;
    }

    try {
      setIsloading(true);
      if (editingId) {
        const res = await fetch(`/api/${editingId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ title, content }),
        });
      if (res.ok) {
        fetchNotes();
        setTitle("");
        setContent("");
        alert("Note updated successfully!");
      }
      }
      else{
      const res = await fetch("/api/notes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, content }),
      });
      const data = await res.json();

      if (res.ok) {
        fetchNotes();
        setTitle("");
        setContent("");
        alert("Note created successfully!");
      }
      }
    } catch (error) {
      console.error("Error creating note:", error);
      alert("Error creating note!");
    } finally {
      setIsloading(false);
    }
  };

  const handleEdit = (note) => {
    setEditingId(note._id);
    setTitle(note.title);
    setContent(note.content);
  };
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this note?")) return;

    try {
      const res = await fetch(`/api/${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchNotes();
      }
    } catch (error) {
      console.error("Error deleting note:", error);
      alert("Error deleting note!");
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setTitle('');
    setContent('');
  }

  return (
    <div className="min-h-screen bg-gray-950 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-yellow-400 mb-2">My Notes</h1>
          <p className="text-gray-400">
            Create, read, update, and delete your notes
          </p>
        </div>

        <div className="bg-gray-900 rounded-lg shadow-md p-6 mb-8 border border-gray-800">
          <form onSubmit={onSubmit}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-yellow-400 mb-2">
                Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter Note Title...."
                className="w-full px-4 py-2 border border-gray-700 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 placeholder-gray-500"
              ></input>
            </div>
            <div className="mb-2">
              <label className="block text-sm font-medium text-yellow-400 mb-2">
                Content
              </label>
              <textarea
                type="text"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Enter Note Content...."
                className="w-full px-4 py-2 border border-gray-700 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 placeholder-gray-500"
              ></textarea>
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 bg-yellow-500 text-gray-900 py-2 px-4 rounded-lg hover:bg-yellow-600 disabled:bg-gray-600 transition font-semibold"
                disabled={isloading}
              >
                {isloading
                  ? "Saving...."
                  : editingId
                    ? "Update Note"
                    : "Add Note"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={handleCancel}
                  className="bg-gray-700 text-white py-2 px-4 rounded-lg hover:bg-gray-600 transition"
                >
                 Cancel 
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {notes.length === 0 ? (
            <p className="text-gray-400 col-span-full text-center">
              No notes available.
            </p>
          ) : (
            notes.map((note) => (
              <div
                key={note._id}
                className="bg-gray-900 rounded-lg shadow-md p-6 border border-gray-800"
              >
                <h2 className="text-xl font-semibold text-yellow-400 mb-2">
                  {note.title}
                </h2>
                <p className="text-gray-400">{note.content}</p>
                <p className="text-xs text-gray-500 mt-2">
                  Created: {new Date(note.createdAt).toLocaleString()}
                </p>
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => handleEdit(note)}
                    className="flex-1 bg-yellow-500 text-gray-900 py-2 px-4 rounded-lg hover:bg-yellow-600 transition font-semibold"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(note._id)}
                    className="flex-1 bg-red-500 text-gray-900 py-2 px-4 rounded-lg hover:bg-red-600 transition font-semibold"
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
