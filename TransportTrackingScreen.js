import React from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";

const buses = [
  { id: "1", number: "Bus 1", location: "Uppal X Road", coords: { latitude: 17.4048, longitude: 78.5593 } },
  { id: "2", number: "Bus 2", location: "Ramanthapur", coords: { latitude: 17.3985, longitude: 78.5336 } },
  { id: "3", number: "Bus 3", location: "LB Nagar", coords: { latitude: 17.3501, longitude: 78.5576 } },
  { id: "4", number: "Bus 4", location: "Chilkanagar", coords: { latitude: 17.4101, longitude: 78.5605 } },
  { id: "5", number: "Bus 5", location: "Kothapet", coords: { latitude: 17.3736, longitude: 78.5501 } },
  { id: "6", number: "Bus 6", location: "Miyapur", coords: { latitude: 17.4933, longitude: 78.3958 } },
  { id: "7", number: "Bus 7", location: "Secunderabad", coords: { latitude: 17.4399, longitude: 78.4983 } },
  { id: "8", number: "Bus 8", location: "Ameerpet", coords: { latitude: 17.4356, longitude: 78.4483 } },
  { id: "9", number: "Bus 9", location: "Koti", coords: { latitude: 17.3850, longitude: 78.4848 } },
  { id: "10", number: "Bus 10", location: "Himayath Nagar", coords: { latitude: 17.3995, longitude: 78.4867 } },
];

export default function TransportTrackingScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select a Bus to Track:</Text>
      <FlatList
        data={buses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.busButton} onPress={() => navigation.navigate("MapScreen", { bus: item })}>
            <Text style={styles.busText}>{item.number} - {item.location}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1B263B",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#FF3131",
    marginBottom: 20,
  },
  busButton: {
    backgroundColor: "#0A1931",
    padding: 15,
    marginVertical: 5,
    width: "90%",
    alignItems: "center",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#FF3131",
  },
  busText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
