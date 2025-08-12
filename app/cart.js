// app/Cart.js
import { useState } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Cart({ route, navigation }) {
  const [cart, setCart] = useState(route.params ? [route.params.product] : []);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Carrinho</Text>
      {cart.length === 0 ? (
        <Text style={styles.empty}>Seu carrinho está vazio</Text>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <Text style={styles.item}>
                {item.name} - R$ {item.price.toFixed(2)}
              </Text>
            )}
          />
          <Text style={styles.total}>Total: R$ {total.toFixed(2)}</Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate("Checkout")}
          >
            <Text style={styles.buttonText}>Finalizar Compra</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  empty: { fontSize: 16, color: "#777" },
  item: { fontSize: 16, marginBottom: 5 },
  total: { fontSize: 18, fontWeight: "bold", marginTop: 10 },
  button: { backgroundColor: "#e91e63", padding: 12, borderRadius: 8, marginTop: 10 },
  buttonText: { color: "#fff", fontSize: 16 },
});
