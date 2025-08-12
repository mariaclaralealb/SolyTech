// app/_layout.js
import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="Home" options={{ title: "Loja" }} />
      <Stack.Screen name="ProductDetails" options={{ title: "Detalhes" }} />
      <Stack.Screen name="Cart" options={{ title: "Carrinho" }} />
      <Stack.Screen name="Checkout" options={{ title: "Pagamento" }} />
    </Stack>
  );
}