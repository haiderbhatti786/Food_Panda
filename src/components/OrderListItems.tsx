import { StyleSheet, Image, Text, View, Pressable } from "react-native";
import { Order } from "../types";
import { Link } from "expo-router";
import dayjs from "dayjs";
const defaultPizzaImage =
  "https://notjustdev-dummy.s3.us-east-2.amazonaws.com/food/default.png";

type OrderListItemsProps = {
  order: Order;
};

const OrderListItems = ({ order }: OrderListItemsProps) => {
  const firstProduct = order.order_items?.[0]?.products;

  return (
    <Link href={`./orders/${order.id}`} asChild>
      <Pressable style={styles.banner}>
        {/* Left side image */}
        <Image
          source={{ uri: firstProduct?.image || defaultPizzaImage }}
          style={styles.image}
        />

        {/* Right side content */}
        <View style={styles.content}>
          <Text style={styles.title}>
            {order.status === "Cooking"
              ? "🍕 Order is Cooking"
              : "✅ Order Delivered"}
          </Text>
          <Text style={styles.description}>
            {order.order_items?.length} items • Total: ${order.total.toFixed(2)}
          </Text>
          <Text style={styles.date}>
            {dayjs(order.created_at).format("MMM D, YYYY h:mm A")}
          </Text>
        </View>
      </Pressable>
    </Link>
  );
};

const styles = StyleSheet.create({
  banner: {
    flexDirection: "row",
    backgroundColor: "white",
    width: "100%",
    padding: 12,
    marginVertical: 6,
    borderRadius: 14,
    boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",
    alignItems: "center",
  },
  image: {
    width: 55,
    height: 55,
    borderRadius: 10,
    marginRight: 10,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 2,
  },
  description: {
    fontSize: 13,
    color: "gray",
  },
  date: {
    fontSize: 11,
    color: "gray",
    marginTop: 4,
  },
});

export default OrderListItems;
