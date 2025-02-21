import React, { useState } from "react";
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from "react-native";

const SmartTransportParkingScreen = () => {
  const [parkingSlots, setParkingSlots] = useState([
    { id: "1", number: "P1", status: "Available" },
    { id: "2", number: "P2", status: "Available" },
    { id: "3", number: "P3", status: "Available" },
    { id: "4", number: "P4", status: "Available" },
    { id: "5", number: "P5", status: "Available" },
  ]);

  const toggleBooking = (slotId) => {
    setParkingSlots((prevSlots) =>
      prevSlots.map((slot) =>
        slot.id === slotId
          ? { ...slot, status: slot.status === "Available" ? "Booked" : "Available" }
          : slot
      )
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🚗 Parking Slot Management</Text>
      <FlatList
        data={parkingSlots}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.slot, item.status === "Booked" && styles.bookedSlot]}
            onPress={() => toggleBooking(item.id)}
          >
            <Text style={styles.slotText}>{item.number}</Text>
            <Text style={styles.statusText}>{item.status}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#1B263B",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FF3131",
    textAlign: "center",
    marginBottom: 20,
  },
  slot: {
    backgroundColor: "#0A1931",
    padding: 15,
    marginVertical: 8,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#FF3131",
    alignItems: "center",
  },
  bookedSlot: {
    backgroundColor: "#FF3131",
  },
  slotText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  statusText: {
    color: "#fff",
    fontSize: 16,
    marginTop: 5,
  },
});

export default SmartTransportParkingScreen;
