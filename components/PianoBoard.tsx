import { Pressable as PressableRaw, Text, View, ViewStyle } from "react-native";

function Pressable(props) {
  return (
    <PressableRaw
      onPress={props.onPress}
      hitSlop={props.hitSlop}
      style={({ pressed }) => [
        props.style || {},
        { backgroundColor: pressed ? 'gray' : props.style.backgroundColor },
      ]}
    >
      {props.children}
    </PressableRaw>
  );
}

export default function PianoBoard({ note, setNote }) {
  const notes = ["C", "D", "E", "F", "G", "A", "B"];
  const accidentals = ["C#", "D#", null, "F#", "G#", "A#"];
  return (
    <View>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginBottom: 46,
          marginHorizontal: 8,
        }}
      >
        <Pressable
          style={[$buttonBorderStyle, { width: 60 }]}
          onPress={() => setNote("\n")}
        >
          <Text>{`RTN`}</Text>
        </Pressable>
        <Pressable
          style={[$buttonBorderStyle, { width: 60 }]}
          onPress={() => setNote(-1)}
        >
          <Text>{`DEL`}</Text>
        </Pressable>
      </View>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          alignSelf: "center",
        }}
      >
        {notes.map((n) => (
          <Pressable
            key={n}
            onPress={() => setNote(n)}
            style={{
              backgroundColor: n === note ? "lightgray" : "white",
              //padding: 12,
              width: 35,
              margin: 4,
              height: 80,
              borderColor: "black",
              borderWidth: 1,
              justifyContent: "center",
              alignItems: "center",
              borderRadius: 4,
            }}
          >
            <Text style={{ marginTop: 20 }}>{n}</Text>
          </Pressable>
        ))}
        <View
          style={{
            position: "absolute",
            flexDirection: "row",
            marginTop: -30,
            marginLeft: 0,
          }}
        >
          {accidentals.map((n) => (
            <View
              key={n}
              style={{
                width: 35,
                marginHorizontal: 4,
                height: 60,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              {n && (
                <Pressable
                  onPress={() => setNote(n)}
                  style={{
                    backgroundColor: "black",
                    width: 30,
                    height: 60,
                    borderColor: "black",
                    borderWidth: 1,
                    justifyContent: "center",
                    alignItems: "center",
                    borderRadius: 4,
                  }}
                >
                  <Text style={{ fontSize: 12, color: "white" }}>{n}</Text>
                </Pressable>
              )}
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

const $buttonBorderStyle: ViewStyle = {
  borderColor: "black",
  borderWidth: 1,
  justifyContent: "center",
  alignItems: "center",
  borderRadius: 4,
};
