import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Modal, ActivityIndicator } from "react-native";

export default function PermissionScreen({ navigation }) {
  const [loading, setLoading] = useState(false);

  const handleAllow = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.replace("Home");
    }, 5000); // 5 seconds demo
  };

  const handleReject = () => alert("Permission Rejected");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Smart Time Manager</Text>
      <Text style={styles.subtitle}>
        Do you allow Smart Time to access your app usage data?
      </Text>

      <TouchableOpacity style={styles.button} onPress={handleAllow}>
        <Text style={styles.buttonText}>Allow</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.reject]} onPress={handleReject}>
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

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20, backgroundColor: "#101820" },
  title: { fontSize: 28, fontWeight: "bold", color: "#00d2ff", marginBottom: 20 },
  subtitle: { fontSize: 16, color: "#fff", textAlign: "center", marginBottom: 40 },
  button: { backgroundColor: "#00ffa1", padding: 15, borderRadius: 10, width: "60%", alignItems: "center", marginBottom: 10 },
  reject: { backgroundColor: "#ff4d4d" },
  buttonText: { color: "#000", fontWeight: "bold", fontSize: 16 },
  modal: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0,0,0,0.5)" }
});
