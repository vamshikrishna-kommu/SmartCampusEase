import React, { useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Linking, Alert } from "react-native";

 Sample menu items
//const menuItems = [
  { id: "1", name: "Veg Burger", price: 50 },
  { id: "2", name: "Cheese Pizza", price: 150 },
  { id: "3", name: "French Fries", price: 80 },
  { id: "4", name: "Chicken Roll", price: 100 },
  { id: "5", name: "Momos", price: 60 },
  { id: "6", name: "Cold Coffee", price: 70 },
  { id: "7", name: "Pasta", price: 120 },
  { id: "8", name: "Sandwich", price: 90 },
  { id: "9", name: "Ice Cream", price: 40 },
  { id: "10", name: "Chicken Biryani", price: 200 },
  { id: "11", name: "Dosa", price: 60 },
  { id: "12", name: "Idli", price: 40 },
  { id: "13", name: "Tea", price: 20 },
  { id: "14", name: "Juice", price: 50 },
  { id: "15", name: "Chowmein", price: 90 },
  { id: "16", name: "Samosa", price: 15 },
  { id: "17", name: "Pani Puri", price: 30 },
  { id: "18", name: "Brownie", price: 100 },
  { id: "19", name: "Lassi", price: 60 },
  { id: "20", name: "Chocolate Shake", price: 110 },
];

const CanteenScreen = () => {
  const [cartTotal, setCartTotal] = useState(0);

  const handleAddToCart = (price) => {
    setCartTotal(cartTotal + price);
  };

  const handlePayment = () => {
    if (cartTotal === 0) {
      Alert.alert("Cart is Empty", "Please add some items to proceed!");
      return;
    }

    const paymentURL = `https://razorpay.me/@f-rangers`;
    Linking.openURL(paymentURL)
      .catch(() => Alert.alert("Error", "Unable to open payment link"));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Canteen Menu 🍽️</Text>
      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.id}    
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.item} onPress={() => handleAddToCart(item.price)}>
            <Text style={styles.itemText}>{item.name} - ₹{item.price}</Text>
          </TouchableOpacity>
        )}
      />
      <Text style={styles.totalText}>Total: ₹{cartTotal}</Text>
      <TouchableOpacity style={styles.payButton} onPress={handlePayment}>
        <Text style={styles.payButtonText}>Confirm Order & Pay</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#1B263B",
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#FF3131",
    marginBottom: 20,
  },
  item: {
    backgroundColor: "#0A1931",
    padding: 15,
    marginVertical: 8,
    borderRadius: 10,
    width: "90%",
    borderWidth: 1,
    borderColor: "#FF3131",
  },
  itemText: {
    color: "#fff",
    fontSize: 18,
  },
  totalText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#FF3131",
    marginVertical: 20,
  },
  payButton: {
    backgroundColor: "#FF3131",
    padding: 15,
    borderRadius: 10,
    width: "90%",
    alignItems: "center",
  },
  payButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default CanteenScreen;
