import { useContext } from "react";
import { noteContext } from "../contexts/noteContext";

export function useNotes() {
  const context = useContext(noteContext);

  if (!context) {
    throw new Error("Outside the scope of the Note Provider");
  }

  return context;
}

