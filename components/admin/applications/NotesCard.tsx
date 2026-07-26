import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { Button, Divider, Surface, TextInput } from "react-native-paper";

import AppText from "@/components/common/AppText";
import { AdminNote } from "@/types/application";

interface NotesCardProps {
  notes: AdminNote[];
  onAddNote?: (note: string) => void;
}

export default function NotesCard({ notes, onAddNote }: NotesCardProps) {
  const [note, setNote] = useState("");

  const handleAdd = () => {
    const value = note.trim();

    if (!value) return;

    onAddNote?.(value);

    setNote("");
  };

  return (
    <Surface style={styles.container} elevation={1}>
      <AppText variant="title" style={styles.title}>
        Admin Notes
      </AppText>

      {notes.length === 0 ? (
        <AppText variant="bodySmall" style={styles.empty}>
          No notes added yet.
        </AppText>
      ) : (
        notes.map((item, index) => (
          <View key={item.id}>
            <View style={styles.note}>
              <AppText variant="body">{item.message}</AppText>

              <AppText variant="caption" style={styles.meta}>
                {item.createdBy} • {item.createdAt}
              </AppText>
            </View>

            {index !== notes.length - 1 && <Divider />}
          </View>
        ))
      )}

      <TextInput
        mode="outlined"
        label="Add Admin Note"
        value={note}
        onChangeText={setNote}
        multiline
        style={styles.input}
      />

      <Button mode="contained" onPress={handleAdd}>
        Add Note
      </Button>
    </Surface>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 18,
    borderRadius: 20,
    marginBottom: 20,
  },

  title: {
    marginBottom: 16,
  },

  note: {
    paddingVertical: 12,
  },

  meta: {
    color: "#6B7280",
    marginTop: 4,
  },

  empty: {
    color: "#6B7280",
    marginBottom: 16,
  },

  input: {
    marginTop: 16,
    marginBottom: 12,
  },
});
