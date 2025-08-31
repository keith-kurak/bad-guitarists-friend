export function transposeNotes(notes: string[], transpose: number): string[] {
  if (transpose === 0) {
    return notes;
  }
  const noteMap: { [key: string]: number } = {
    C: 0,
    "C#": 1,
    D: 2,
    "D#": 3,
    E: 4,
    F: 5,
    "F#": 6,
    G: 7,
    "G#": 8,
    A: 9,
    "A#": 10,
    B: 11,
  };

  const transposeNote = (note: string): string => {
    if (
      note === "\n" ||
      note.trim() === "" ||
      ["CHORUS", "PRE-CHORUS", "VERSE"].includes(note)
    ) {
      return note;
    }
    let noteName = note.replace(/♭|♯/g, "");
    // remove major / minor, etc for now
    noteName = noteName.replace(/(major|minor|7|m|maj|dim|aug)/g, "").trim();
    const accidental = note.slice(-1);
    const semitone = noteMap[noteName] + transpose;

    if (semitone < 0) {
      return "C";
    } else if (semitone > 11) {
      return "B";
    }

    return (
      Object.keys(noteMap).find((key) => noteMap[key] === semitone) || note
    );
  };

  const transposedNotes = notes.map((note) => transposeNote(note));
  console.log(transposedNotes)
  return transposedNotes;
}
