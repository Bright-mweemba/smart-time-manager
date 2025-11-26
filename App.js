import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Modal, ActivityIndicator, ScrollView } from "react-native";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState("Permission");
  const [loading, setLoading] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const mockApps = [
    { name: "WhatsApp", time: 120 },
    { name: "YouTube", time: 90 },
    { name: "Instagram", time: 60 },
    { name: "TikTok", time: 45 },
  ];

  const theme = isDarkMode ? dark : light;

  if (currentScreen === "Permission") {
    return (
      <View style={[styles.container, { backgroundColor: theme.bg }]}>
        <Text style={[styles.title, { color: theme.primary }]}>Smart Time Manager</Text>
        <Text style={[styles.subtitle, { color: theme.text }]}>
          Do you allow Smart Time to access your app usage data?
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            setLoading(true);
            setTimeout(() => {
              setLoading(false);
              setCurrentScreen("Home");
            }, 5000); // 5 seconds for demo
          }}
        >
          <Text style={styles.buttonText}>Allow</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.reject]}
          onPress={() => alert("Permission Rejected")}
        >
          <Text style={styles.buttonText}>Reject</Text>
        </TouchableOpacity>

        {loading && (
          <Modal transparent>
            <View style={styles.modal}>
              <ActivityIndicator size="large" color="#00ff00" />
              <Text style={{ color: "#00ff00", marginTop: 10 }}>Loading...</Text>
            </View>
          </Modal>
        )}
      </View>
    );
  }

  if (currentScreen === "Home") {
    return (
      <ScrollView style={[styles.container, { backgroundColor: theme.bg }]}>
        <TouchableOpacity
          onPress={() => setIsDarkMode(!isDarkMode)}
          style={[styles.toggleButton, { backgroundColor: theme.card }]}
        >
          <Text style={{ color: theme.text }}>
            {isDarkMode ? "Light Mode" : "Dark Mode"}
          </Text>
        </TouchableOpacity>

        <Text style={[styles.header, { color: theme.primary }]}>App Usage Today</Text>

        <FlatList
          data={mockApps}
          keyExtractor={(item) => item.name}
          renderItem={({ item }) => (
            <View style={[styles.row, { backgroundColor: theme.card }]}>
              <Text style={[styles.rowText, { color: theme.text }]}>{item.name}</Text>
              <Text style={[styles.rowTime, { color: theme.accent }]}>{item.time} mins</Text>
            </View>
          )}
        />

        <TouchableOpacity
          style={[styles.graphButton, { backgroundColor: theme.card }]}
          onPress={() => setCurrentScreen("Graph")}
        >
          <Text style={{ color: theme.text, fontWeight: "bold" }}>Graph</Text>
        </TouchableOpacity>

        <Text style={[styles.footer, { color: theme.textSoft }]}>Made by Bright Mweemba</Text>
      </ScrollView>
    );
  }

  if (currentScreen === "Graph") {
    return (
      <ScrollView style={[styles.container, { backgroundColor: theme.bg }]}>
        <Text style={[styles.title, { color: theme.primary }]}>App Usage Graph (Mock)</Text>
        {mockApps.map((app, index) => (
          <View
            key={index}
            style={[styles.row, { backgroundColor: theme.card, justifyContent: "space-between" }]}
          >
            <Text style={[styles.rowText, { color: theme.text }]}>{app.name}</Text>
            <Text style={[styles.rowTime, { color: theme.accent }]}>{app.time} mins</Text>
          </View>
        ))}

        <TouchableOpacity
          style={[styles.graphButton, { backgroundColor: theme.card, marginTop: 20 }]}
          onPress={() => setCurrentScreen("Home")}
        >
          <Text style={{ color: theme.text, fontWeight: "bold" }}>Back</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  return null;
}

const dark = {
  bg: "#0d0d0d",
  card: "#1c1c1c",
  text: "#fff",
  textSoft: "#cccccc",
  primary: "#00eaff",
  accent: "#00ffa1",
};

const light = {
  bg: "#f3f3f3",
  card: "#fff",
  text: "#111",
  textSoft: "#555",
  primary: "#0077ff",
  accent: "#00b78c",
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20 },
  subtitle: { fontSize: 16, marginBottom: 40 },
  button: {
    padding: 15,
    borderRadius: 10,
    width: "60%",
    alignItems: "center",
    marginBottom: 10,
    backgroundColor: "#00ffa1",
  },
  reject: { backgroundColor: "#ff4d4d" },
  buttonText: { color: "#000", fontWeight: "bold" },
  toggleButton: {
    padding: 15,
    borderRadius: 8,
    alignSelf: "flex-start",
    marginBottom: 20,
  },
  header: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  row: { padding: 15, borderRadius: 8, marginBottom: 10, flexDirection: "row" },
  rowText: { fontSize: 16 },
  rowTime: { fontSize: 16, fontWeight: "bold" },
  graphButton: {
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },
  footer: { textAlign: "center", marginTop: 20 },
  modal: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0,0,0,0.5)" },
});
