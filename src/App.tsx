function App() {
  // Step 1: Two states for input and list
  const [text, setText] = useState("");
  const [notes, setNotes] = useState<Note[]>([]);
  
  // Step 4: The flag to prevent the "empty array overwrite" bug
  const [isLoaded, setIsLoaded] = useState(false);

  // BONUS: Toast state for showing "Loaded from storage"
  const [showToast, setShowToast] = useState(false);