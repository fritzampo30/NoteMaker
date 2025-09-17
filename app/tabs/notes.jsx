import { Ionicons } from "@expo/vector-icons";
import { useContext, useRef, useState } from "react";
import {
    Alert,
    Keyboard,
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";
import { SwipeListView } from "react-native-swipe-list-view";
import { accContext } from "../../contexts/accContext";
import { noteContext } from "../../contexts/noteContext";

export default function Notes() {
  const [noteText, setNoteText] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [editingNoteId, setEditingNoteId] = useState(null);

  const { notes, addNote, updateNote, deleteNote } = useContext(noteContext);
  const { user } = useContext(accContext);

  const swipeListRef = useRef(null); // ref for SwipeListView

  const handleSaveNote = async () => {
  if (!user || noteText.trim() === "") return;

  if (editingNoteId) {
    await updateNote(editingNoteId, { text: noteText });

    // scroll to updated note
    const index = notes.findIndex(n => n.id === editingNoteId);
    if (index >= 0 && swipeListRef.current) {
      // get internal FlatList ref
      const flatListRef = swipeListRef.current.getScrollRef?.();
      if (flatListRef && flatListRef.scrollToIndex) {
        flatListRef.scrollToIndex({ index, animated: true, viewPosition: 0.5 });
      }
    }
  } else {
    await addNote({ text: noteText });
  }

  setNoteText("");
  setModalVisible(false);
  setEditingNoteId(null);
  Keyboard.dismiss();
};

  const handleDeleteNote = (id) => {
    Alert.alert("Delete Note", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => await deleteNote(id),
      },
    ]);
  };

  const handleEditNote = (note) => {
    setNoteText(note.text);
    setEditingNoteId(note.id);
    setModalVisible(true);
  };

  return (
    <View style={styles.container}>
      <SwipeListView
        ref={swipeListRef} // attach ref
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.noteItem}>
            <Text>{item.text}</Text>
          </View>
        )}
        renderHiddenItem={({ item }) => (
          <View style={styles.rowBack}>
            <TouchableOpacity
              style={[styles.backBtn, { backgroundColor: "#007bff" }]}
              onPress={() => handleEditNote(item)}
            >
              <Text style={styles.backText}>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.backBtn, { backgroundColor: "#dc3545" }]}
              onPress={() => handleDeleteNote(item.id)}
            >
              <Text style={styles.backText}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
        leftOpenValue={75}
        rightOpenValue={-75}
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => {
          setEditingNoteId(null);
          setNoteText("");
          setModalVisible(true);
        }}
      >
        <Ionicons name="add" size={30} color="#fff" />
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>
              {editingNoteId ? "Edit Note" : "Add a Note"}
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Type your note..."
              value={noteText}
              onChangeText={setNoteText}
              autoFocus
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.saveBtn} onPress={handleSaveNote}>
                <Text style={styles.buttonText}>
                  {editingNoteId ? "Update" : "Save"}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5", padding: 20 },
  noteItem: {
    padding: 15,
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 10,
  },
  rowBack: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    borderRadius: 10,
    height: "100%",
  },
  backBtn: {
    width: 100,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    height: "80%",
  },
  backText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  fab: {
    position: "absolute",
    bottom: 30,
    right: 30,
    backgroundColor: "#000",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 5,
  },
  modalBackground: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContainer: {
    width: "80%",
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
  },
  modalTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    marginBottom: 20,
    backgroundColor: "#fff",
  },
  modalButtons: { flexDirection: "row", justifyContent: "space-between" },
  saveBtn: {
    backgroundColor: "#000",
    padding: 10,
    borderRadius: 10,
    flex: 1,
    marginRight: 5,
    alignItems: "center",
  },
  cancelBtn: {
    backgroundColor: "#6c757d",
    padding: 10,
    borderRadius: 10,
    flex: 1,
    marginLeft: 5,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
