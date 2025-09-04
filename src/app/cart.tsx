import { StatusBar } from "expo-status-bar";
import { useCart } from "@providers/CartProvider";
import { View, Text, Platform, FlatList } from "react-native";
import CartListItems from "../components/CartListItems";
import { Button } from "../components/Button";

const CartScreen = () => {
  const { items, total } = useCart();
  return (
    <View style={{ padding: 10 }}>
      <FlatList
        data={items}
        renderItem={({ item }) => {
          console.log(items);
          return <CartListItems cartItem={item} />;
        }}
        contentContainerStyle={{ gap: 10 }}
      />
      <Text style={{ marginTop: 20, fontSize: 20, fontWeight: "500" }}>
        Total: ${total}
      </Text>
      <Button text="CheckOut" />

      <StatusBar style={Platform.OS === "ios" ? "light" : "auto"} />
    </View>
  );
};

export default CartScreen;
