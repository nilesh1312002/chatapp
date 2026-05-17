import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function Message() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Rahul</Text>

      <View style={styles.messageBox}>
        <Text style={styles.message}>Hello Bro 👋</Text>
      </View>

      <View style={styles.bottom}>
        <TextInput
          placeholder="Type message..."
          placeholderTextColor="#94a3b8"
          style={styles.input}
        />

        <TouchableOpacity style={styles.send}>
          <Text style={{ color: "white" }}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    paddingTop: 50,
  },

  header: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
    padding: 20,
  },

  messageBox: {
    backgroundColor: "#2563eb",
    padding: 15,
    margin: 20,
    borderRadius: 12,
    alignSelf: "flex-start",
  },

  message: {
    color: "white",
  },

  bottom: {
    flexDirection: "row",
    padding: 15,
    position: "absolute",
    bottom: 0,
    width: "100%",
  },

  input: {
    flex: 1,
    backgroundColor: "#1e293b",
    color: "white",
    borderRadius: 12,
    paddingHorizontal: 15,
  },

  send: {
    backgroundColor: "#2563eb",
    marginLeft: 10,
    padding: 15,
    borderRadius: 12,
  },
});