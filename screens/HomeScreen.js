import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList, ScrollView } from "react-native";

export default function HomeScreen({ navigation, isDarkMode, setIsDarkMode }) {
  const theme = isDarkMode ? dark : light;
  const mockApps = [
    { name: "WhatsApp", time: 120 },
    { name: "YouTube", time: 90 },
    { name: "Instagram", time: 60 },
    { name: "TikTok", time: 45 },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.bg }]}>
      <TouchableOpacity
        onPress={() => setIsDarkMode(!isDarkMode)}
        style={[styles.toggleButton, { backgroundColor: theme.card }]}
      >
        <Text style={{ color: theme.text }}>{isDarkMode ? "Light Mode" : "Dark Mode"}</Text>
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
        onPress={() => navigation.navigate("Graph")}
      >
        <Text style={{ color: theme.text, fontWeight: "bold" }}>Graph</Text>
      </TouchableOpacity>

      <Text style={[styles.footer, { color: theme.textSoft }]}>Made by Bright Mweemba</Text>
    </ScrollView>
  );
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
  toggleButton: { padding: 15, borderRadius: 8, alignSelf: "flex-start", marginBottom: 20 },
  header: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  row: { padding: 15, borderRadius: 8, marginBottom: 10, flexDirection: "row", justifyContent: "space-between" },
  rowText: { fontSize: 16 },
  rowTime: { fontSize: 16, fontWeight: "bold" },
  graphButton: { padding: 15, borderRadius: 10, alignItems: "center", marginTop: 20 },
  footer: { textAlign: "center", marginTop: 20 },
});
