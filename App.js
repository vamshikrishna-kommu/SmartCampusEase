import { registerRootComponent } from "expo";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import React, { useState } from "react";

// Import Screens
import LoginScreen from "./LoginScreen";
import HomeScreen from "./HomeScreen";
import CanteenScreen from "./CanteenScreen";  
import TransportTrackingScreen from "./TransportTrackingScreen";
import SmartTransportParkingScreen from "./SmartTransportParkingScreen";
import MapScreen from "./MapScreen";

const Stack = createStackNavigator();
export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: "#1c3a6bff" },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "bold", fontSize: 22 },
        }}
      >
        {!isLoggedIn ? (
          <Stack.Screen name="Login">
            {(props) => <LoginScreen {...props} setIsLoggedIn={setIsLoggedIn} />}
          </Stack.Screen>
        ) : (
          <>
            <Stack.Screen name="Home">88
              {(p rops) => <HomeScreen {...props} setIsLoggedIn={setIsLoggedIn} />}
            </Stack.Screen>
            <Stack.Screen name="Canteen" component={CanteenScreen} />
            <Stack.Screen name="TransportTracking" component={TransportTrackingScreen} />
            <Stack.Screen name="SmartTransportParking" component={SmartTransportParkingScreen} />
            <Stack.Screen name="MapScreen" component={MapScreen} />
          </>
        )}               
      </Stack.Navigator>
    </NavigationContainer>
  );
}

registerRootComponent(App);
