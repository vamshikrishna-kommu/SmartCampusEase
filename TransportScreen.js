import React from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";

const buses = [
  { id: "1", number: "Bus 1", location: "Uppal X Road", coords: { latitude: 17.4065, longitude: 78.5591 } },
  { id: "2", number: "Bus 2", location: "Ramanthapur", coords: { latitude: 17.3957, longitude: 78.5337 } },
  { id: "3", number: "Bus 3", location: "LB Nagar", coords: { latitude: 17.3521, longitude: 78.5570 } },
  { id: "4", number: "Bus 4", location: "Chilkanagar", coords: { latitude: 17.4100, longitude: 78.5700 } },
  { id: "5", number: "Bus 5", location: "Kothapet", coords: { latitude: 17.3665, longitude: 78.5420 } },
  { id: "6", number: "Bus 6", location: "Miyapur", coords: { latitude: 17.4948, longitude: 78.3855 } },
  { id: "7", number: "Bus 7", location: "Secunderabad", coords: { latitude: 17.4399, longitude: 78.4983 } },
  { id: "8", number: "Bus 8", location: "Ameerpet", coords: { latitude: 17.4356, longitude: 78.4483 } },
  { id: "9", number: "Bus 9", location: "Koti", coords: { latitude: 17.3850, longitude: 78.4867 } },
  { id: "10", number: "Bus 10", location: "Himayath Nagar", coords: { latitude: 17.4003, longitude: 78.4823 } },
];

const TransportTrackingScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select a Bus</Text>
      <FlatList
        data={buses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.busButton}
            onPress={() => navigation.navigate("MapScreen", { bus: item })}
          >
            <Text style={styles.busText}>{item.number} - {item.location}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#1B263B" },
  title: { fontSize: 24, fontWeight: "bold", color: "#FF3131", marginBottom: 20, textAlign: "center" },
  busButton: {
    backgroundColor: "#0A1931",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: "#FF3131",
    alignItems: "center",
  },
  busText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
});

export default TransportTrackingScreen;
