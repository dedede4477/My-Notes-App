function App() {
  const [text, setText] = useState("");
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
   useEffect(() => {
    const saved = localStorage.getItem("notes");
    if (saved) {
      setNotes(JSON.parse(saved));
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("notes", JSON.stringify(notes));
    }
  }, [notes, isLoaded]);

  const addNote = () => {
    if (!text.trim()) return;
    setNotes([...notes, { id: Date.now(), text: text.trim() }]);
    setText("");
  };
  const deleteNote = (id: number) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  const filteredNotes = notes.filter((note) =>
    note.text.toLowerCase().includes(searchQuery.toLowerCase())
  );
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
                className="flex justify-between items-center bg-gray-800 border border-gray-700 p-4 rounded-xl shadow-sm"
              >
                <span className="text-gray-100 font-medium break-words pr-4">
                  {note.text}
                </span>
                
                <button
                  onClick={() => deleteNote(note.id)}
                  className="bg-red-600 hover:bg-red-500 text-white font-medium px-3 py-2 rounded-lg transition shrink-0 flex items-center justify-center"
                >
                  🗑️
                </button>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}

export default App;