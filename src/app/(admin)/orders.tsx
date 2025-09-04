import { View, FlatList, Text } from "react-native";
import orders from "@assets/data/orders";
import OrderListItem from "@/src/components/OrderListItems";

export default function MenuScreen() {
  return (
    <View style={{ flex: 1 }}>
      <Text
        style={{
          textAlign: "center",
          fontSize: 20,
          fontWeight: "bold",
          marginVertical: 10,
        }}
      >
        Orders
      </Text>
      <FlatList
        data={orders}
        renderItem={({ item }) => <OrderListItem order={item} />}
        numColumns={1}
        contentContainerStyle={{ gap: 10, padding: 10 }}
      />
    </View>
  );
}
