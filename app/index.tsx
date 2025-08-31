import PianoBoard from "@/components/PianoBoard";
import { transposeNotes } from "@/util/music";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, TextStyle, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const whatTheHell = ["G", "C", "Em", "C", "\n", "G", "C", "Em", "C"];

const jarOfHearts = [
  "VERSE",
  "Bm",
  "D",
  "A",
  "Em",
  "\n",
  "Bm",
  "D",
  "A",
  "G",
  "D",
  "\n",
  "PRE-CHORUS",
  "Em",
  "G",
  "Bm",
  "A",
  "\n",
  "Em",
  "G",
  "A",
  "CHORUS",
  "D",
  "A",
  "Bm",
  "G",
  "D",
  
];

const gray = "gray";

export default function Index() {
  const [title, setTitle] = useState("Jar Of Hearts");
  const [notes, setNotes] = useState(jarOfHearts);
  const [transpose, setTranspose] = useState(0);
  const [isEditing, setIsEditing] = useState(false);

  const { top, bottom } = useSafeAreaInsets();

  return (
    <View
      style={{
        flex: 1,
        paddingTop: top,
        paddingBottom: bottom,
      }}
    >
      <HeaderBar
        title={title}
        setTitle={setTitle}
        transpose={transpose}
        setTranspose={setTranspose}
        isEditing={isEditing}
        setIsEditing={setIsEditing}
      />
      <NoteView notes={notes} transpose={0} isEditing={!transpose} />
      {transpose !== 0 && !isEditing ? (
        <>
          <View
            style={{
              borderTopWidth: 1,
              borderTopColor: "lightgray",
              paddingTop: 12,
              paddingHorizontal: 8,
              alignItems: "flex-end",
            }}
          >
            <TransposeBar transpose={transpose} setTranspose={setTranspose} />
          </View>
          <NoteView notes={notes} transpose={transpose} isEditing={false} />
        </>
      ) : null}
      {!transpose ? (
        <PianoBoard
          note={null}
          setNote={(note) => {
            if (note === -1) {
              setNotes(notes.slice(0, -1));
            } else {
              setNotes([...notes, note]);
            }
          }}
        />
      ) : null}
    </View>
  );
}

function HeaderBar({
  title,
  setTitle,
  transpose,
  setTranspose,
  isEditing,
  setIsEditing,
}: {
  title: string;
  setTitle: (title: string) => void;
  transpose: number;
  setTranspose: (transpose: number) => void;
  isEditing: boolean;
  setIsEditing: (isEditing: boolean) => void;
}) {
  return (
    <View>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingTop: 12,
          paddingHorizontal: 8,
          justifyContent: "space-between",
        }}
      >
        <Pressable style={{ marginRight: 16 }}>
          <Ionicons name="menu" size={24} />
        </Pressable>
        {transpose === 0 && (
          <TransposeBar transpose={transpose} setTranspose={setTranspose} />
        )}
      </View>
      <TextInput
        placeholder="Title"
        style={{ fontSize: 18, marginLeft: 48, marginTop: 8, color: "gray" }}
        value={title}
        onChangeText={setTitle}
      />
    </View>
  );
}

function TransposeBar({
  transpose,
  setTranspose,
}: {
  transpose: number;
  setTranspose: (transpose: number) => void;
}) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
      <Text style={{ fontStyle: "italic", color: "gray" }}>transpose</Text>
      <Pressable onPress={() => setTranspose(transpose - 1)}>
        <Ionicons name="remove-circle-outline" size={24} />
      </Pressable>
      <Text style={{ width: 16, textAlign: "center" }}>{transpose || 0}</Text>
      <Pressable onPress={() => setTranspose(transpose + 1)}>
        <Ionicons name="add-circle-outline" size={24} />
      </Pressable>
    </View>
  );
}

function Note({ text, style }: { text: string, style?: TextStyle }) {
  if (text === "\n") {
    return <View style={{ height: 0, width: "100%" }} />;
  }
  if (text === "VERSE" || text === "CHORUS" || text === "PRE-CHORUS") {
    return (
      <Text style={{ fontSize: 12, marginTop: 8, marginBottom: -4,  marginRight: 24, width: '100%', color: gray, ...style }}>
        {text}
      </Text>
    );
  }
  return (
    <Text numberOfLines={1} style={{ fontSize: 24, marginVertical: 4, marginRight: 24, ...style }}>
      {text}
    </Text>
  );
}

function NoteView({
  notes,
  transpose,
  isEditing,
}: {
  notes: string[];
  transpose: number;
  isEditing: boolean;
}) {
  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{ padding: 12, paddingLeft: 48 }}
    >
      <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
        {transposeNotes(notes, transpose).map((note, index) => (
          <Note key={index} text={note} />
        ))}
        {isEditing && <Note key={"_"} text={"_"} style={{ opacity: 0.5 }} />}
      </View>
    </ScrollView>
  );
}
