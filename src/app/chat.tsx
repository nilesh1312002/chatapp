import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { router } from "expo-router";

const users = [
  { id: "1", name: "Rahul" },
  { id: "2", name: "Aman" },
  { id: "3", name: "Priya" },
];

export default function Chat() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chats</Text>

      <FlatList
        data={users}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push("/message")}
          >
            <Text style={styles.name}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />

      <View style={styles.bottom}>
        <TouchableOpacity onPress={() => router.push("/contacts")}>
          <Text style={styles.bottomText}>👥 Contacts</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/camera")}>
          <Text style={styles.bottomText}>📷 Camera</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/settings")}>
          <Text style={styles.bottomText}>⚙️ Settings</Text>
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

  title: {
    color: "white",
    fontSize: 30,
    fontWeight: "bold",
    paddingHorizontal: 20,
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#1e293b",
    padding: 20,
    marginHorizontal: 15,
    marginBottom: 10,
    borderRadius: 12,
  },

  name: {
    color: "white",
    fontSize: 18,
  },

  bottom: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#334155",
  },

  bottomText: {
    color: "white",
  },
});