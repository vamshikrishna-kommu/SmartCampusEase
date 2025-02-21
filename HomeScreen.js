import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function HomeScreen({ navigation, setIsLoggedIn }) {
  const handleLogout = () => {
    setIsLoggedIn(false); // Update state to go back to Login
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to SmartCampusEase 🚀</Text>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Canteen")}>
        <Text style={styles.buttonText}>Canteen</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("TransportTracking")}>
        <Text style={styles.buttonText}>Transport Tracking</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("SmartTransportParking")}>
        <Text style={styles.buttonText}>Transport & Parking</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#1B263B",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#FF3131",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#0A1931",
    paddingVertical: 14,
    paddingHorizontal: 35,
    borderRadius: 10,
    marginVertical: 10,
    borderWidth: 2,
    borderColor: "#FF3131",
  },
  logoutButton: {
    backgroundColor: "#FF3131",
    paddingVertical: 14,
    paddingHorizontal: 35,
    borderRadius: 10,
    marginVertical: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
