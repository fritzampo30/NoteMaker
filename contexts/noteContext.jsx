import { addDoc, collection, deleteDoc, doc, getDocs, query, updateDoc, where } from "firebase/firestore";
import { createContext, useContext, useEffect, useState } from "react";
import { db } from "../firebaseConfig";
import { accContext } from "./accContext";

export const noteContext = createContext();

export function NoteProvider({ children }) {
  const { user } = useContext(accContext);
  const [notes, setNotes] = useState([]);

  // 🔹 Fetch notes for logged-in user
  const fetchNotes = async () => {
    if (!user) return;

    
    try {
      const q = query(
        collection(db, "Notes"),
        where("userEmail", "==", user.email)
      );
      const snapshot = await getDocs(q);
      const userNotes = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setNotes(userNotes);
    } catch (error) {
      console.error("Error fetching notes:", error);
    }
  };

  // 🔹 Add a note for the logged-in user
  const addNote = async (noteData) => {
    console.log(noteData)
    if (!user) return;
    try {
      const docRef = await addDoc(collection(db, "Notes"), {
        ...noteData,
        userEmail: user.email,
      });
      setNotes((prev) => [...prev, { id: docRef.id, ...noteData, userEmail: user.email }]);
    } catch (error) {
      console.error("Error adding note:", error);
    }
  };

  // 🔹 Update a note
const updateNote = async (id, updatedData) => {
  try {
    await updateDoc(doc(db, "Notes", id), updatedData);
    setNotes((prev) =>
      prev.map((note) => (note.id === id ? { ...note, ...updatedData } : note))
    );
  } catch (error) {
    console.error("Error updating note:", error);
  }
};

// 🔹 Delete a note
const deleteNote = async (id) => {
  try {
    await deleteDoc(doc(db, "Notes", id));
    setNotes((prev) => prev.filter((note) => note.id !== id));
  } catch (error) {
    console.error("Error deleting note:", error);
  }
};


  // Fetch notes whenever user changes
  useEffect(() => {
    fetchNotes();
  }, [user]);

  return (
    <noteContext.Provider value={{ notes, addNote, fetchNotes, deleteNote, updateNote }}>
      {children}
    </noteContext.Provider>
  );
}
