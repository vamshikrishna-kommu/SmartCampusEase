import React from "react";
import { View, Text, StyleSheet } from "react-native";
import MapView, { Marker } from "react-native-maps";

export default function MapScreen({ route }) {
  const { bus } = route.params; // Get the bus details from navigation

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{bus.number} - {bus.location}</Text>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: bus.coords.latitude,
          longitude: bus.coords.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      >
        <Marker
          coordinate={bus.coords}
          title={bus.number}
          description={bus.location}
        />
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginVertical: 10,
  },
  map: {
    width: "100%",
    height: "90%",
  },
});
