import { useState, useEffect } from "react";
import type { Note } from "./types";

function App() {
  const [text, setText] = useState("");
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");

  // Hook 1: LOAD (Runs once on mount)
  useEffect(() => {
    const saved = localStorage.getItem("notes");
    if (saved) {
      setNotes(JSON.parse(saved));
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
    setIsLoaded(true);
  }, []);

  // Hook 2: SAVE (Runs whenever notes change)
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("notes", JSON.stringify(notes));
    }
  }, [notes, isLoaded]);

  const addNote = () => {
    if (!text.trim()) return;
    setNotes([
      ...notes,
      { id: Date.now(), text: text.trim(), createdAt: Date.now() },
    ]);
    setText("");
  };

  const deleteNote = (id: number) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  const startEdit = (id: number, currentText: string) => {
    setEditingId(id);
    setEditText(currentText);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
  };

  const saveEdit = (id: number) => {
    if (!editText.trim()) return;
    setNotes(
      notes.map((note) =>
        note.id === id ? { ...note, text: editText.trim() } : note
      )
    );
    setEditingId(null);
    setEditText("");
  };

  const filteredNotes = notes.filter((note) =>
    note.text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getTimeAgo = (timestamp: number) => {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);
    if (seconds < 60) return "added just now";
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `added ${minutes} min ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `added ${hours} hr ago`;
    const days = Math.floor(hours / 24);
    return `added ${days} day${days > 1 ? "s" : ""} ago`;
  };

  return (
    <div className="min-h-screen bg-black p-8 flex justify-center items-start text-white relative">
      
      {showToast && (
        <div className="fixed top-5 right-5 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg animate-bounce z-50">
          ✅ Notes loaded from storage!
        </div>
      )}

      <div className="w-full max-w-xl bg-gray-900 p-8 rounded-2xl shadow-2xl border border-gray-800">
        
        <h1 className="text-3xl font-extrabold text-center text-sky-400 mb-8">
          My Notes 📝
        </h1>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Write a new note..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addNote()}
            className="p-3 rounded-lg flex-1 outline-none transition bg-gray-800 text-white placeholder-gray-400 focus:ring-2 focus:ring-sky-500 border border-gray-700"
          />
          <button
            onClick={addNote}
            className="bg-sky-600 text-white font-medium px-6 py-3 rounded-lg hover:bg-sky-500 transition"
          >
            Add Note
          </button>
        </div>

        {notes.length > 0 && (
          <div className="mb-6">
            <input
              type="text"
              placeholder="🔍 Search notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full p-3 rounded-lg outline-none transition bg-gray-800/50 text-white placeholder-gray-500 focus:ring-2 focus:ring-sky-500 border border-gray-700"
            />
          </div>
        )}

        <div className="border-t border-gray-800 pt-6">
          <h2 className="text-xl font-bold mb-4 text-white">Saved Notes</h2>

          {notes.length === 0 && (
            <p className="text-gray-400 text-center p-6 bg-gray-800/50 rounded-lg border border-dashed border-gray-700">
              No notes yet. Add one above!
            </p>
          )}

          {notes.length > 0 && filteredNotes.length === 0 && (
            <p className="text-gray-400 text-center p-6 bg-gray-800/50 rounded-lg border border-dashed border-gray-700">
              No notes match your search.
            </p>
          )}

          <ul className="space-y-3">
            {filteredNotes.map((note) => (
              <li
                key={note.id}
                className="bg-gray-800 border border-gray-700 p-4 rounded-xl shadow-sm"
              >
                {editingId === note.id ? (
                  <div className="flex flex-col gap-3">
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") saveEdit(note.id);
                        if (e.key === "Escape") cancelEdit();
                      }}
                      className="p-2 rounded-lg outline-none bg-gray-700 text-white focus:ring-2 focus:ring-sky-500 border border-gray-600"
                      autoFocus
                    />
                    <div className="flex gap-2 justify-end">
                      <button
                        onClick={() => saveEdit(note.id)}
                        className="bg-green-600 hover:bg-green-500 text-white text-sm font-medium px-3 py-1.5 rounded-lg transition"
                      >
                        Save
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="bg-gray-600 hover:bg-gray-500 text-white text-sm font-medium px-3 py-1.5 rounded-lg transition"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-between items-start">
                    <div 
                      className="flex flex-col cursor-pointer group flex-1"
                      onClick={() => startEdit(note.id, note.text)}
                      title="Click to edit"
                    >
                      <span className="text-gray-100 font-medium break-words group-hover:text-sky-300 transition">
                        {note.text}
                      </span>
                      <span className="text-xs text-sky-400/80 mt-2 font-medium">
                        {getTimeAgo(note.createdAt)}
                      </span>
                    </div>
                    
                    <button
                      onClick={() => deleteNote(note.id)}
                      className="bg-red-600 hover:bg-red-500 text-white font-medium px-3 py-2 rounded-lg transition shrink-0 flex items-center justify-center ml-4"
                    >
                      🗑️
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}

export default App;