// app/Checkout.js
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Checkout({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pagamento</Text>
      <Text style={styles.info}>Obrigado por comprar com a SolyTech!</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Home")}
      >
        <Text style={styles.buttonText}>Voltar à Loja</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  info: { fontSize: 16, marginBottom: 20 },
  button: { backgroundColor: "#e91e63", padding: 12, borderRadius: 8 },
  buttonText: { color: "#fff", fontSize: 16 },
});
