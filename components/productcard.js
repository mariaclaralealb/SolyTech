// components/ProductCard.js
import { Image, StyleSheet, Text, TouchableOpacity } from "react-native";

export default function ProductCard({ name, price, image, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={image} style={styles.image} />
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.price}>R$ {price.toFixed(2)}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    margin: 10,
    width: 160,
    alignItems: "center",
    elevation: 3
  },
  image: {
    width: 120,
    height: 120,
    resizeMode: "contain",
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 5,
  },
  price: {
    fontSize: 14,
    color: "#e91e63",
    marginTop: 3,
  },
});
