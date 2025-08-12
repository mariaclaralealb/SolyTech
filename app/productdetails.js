// app/ProductDetails.js
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ProductDetails({ route, navigation }) {
  const { product } = route.params;

  return (
    <View style={styles.container}>
      <Image source={product.image} style={styles.image} />
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>R$ {product.price.toFixed(2)}</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Cart", { product })}
      >
        <Text style={styles.buttonText}>Adicionar ao Carrinho</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", padding: 20, backgroundColor: "#fff" },
  image: { width: 250, height: 250, resizeMode: "contain", marginBottom: 20 },
  name: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  price: { fontSize: 18, color: "#e91e63", marginBottom: 20 },
  button: { backgroundColor: "#e91e63", padding: 12, borderRadius: 8 },
  buttonText: { color: "#fff", fontSize: 16 },
});