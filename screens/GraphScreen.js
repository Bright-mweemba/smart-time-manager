import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";

export default function GraphScreen({ navigation }) {
  const mockApps = [
    { name: "WhatsApp", time: 120 },
    { name: "YouTube", time: 90 },
    { name: "Instagram", time: 60 },
    { name: "TikTok", time: 45 },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: "#101820" }]}>
      <Text style={[styles.title, { color: "#00eaff" }]}>App Usage Graph (Mock)</Text>
      {mockApps.map((app, index) => (
        <View key={index} style={[styles.row, { backgroundColor: "#1c1c1c" }]}>
          <Text style={[styles.rowText, { color: "#fff" }]}>{app.name}</Text>
          <Text style={[styles.rowTime, { color: "#00ffa1" }]}>{app.time} mins</Text>
        </View>
      ))}

      <TouchableOpacity
        style={[styles.graphButton, { backgroundColor: "#00ffa1", marginTop: 20 }]}
        onPress={() => navigation.goBack()}
      >
        <Text style={{ color: "#000", fontWeight: "bold" }}>Back</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  row: { padding: 15, borderRadius: 8, marginBottom: 10, flexDirection: "row", justifyContent: "space-between" },
  rowText: { fontSize: 16, color: "#fff" },
  rowTime: { fontSize: 16, fontWeight: "bold", color: "#00ffa1" },
  graphButton: { padding: 15, borderRadius: 10, alignItems: "center" },
});
