import { StyleSheet, Image, Text, View, Pressable } from "react-native";
import Colors from "@/src/constants/Colors";
import { Product } from "../types";
import { Link, useSegments } from "expo-router";
export const defaultPizzaImage =
  "https://notjustdev-dummy.s3.us-east-2.amazonaws.com/food/default.png";

type ProductListItemsProps = {
  product: Product;
};
const ProductListItems = ({ product }: ProductListItemsProps) => {
  return (
    <Link href={`./menu/${product.id.toString()}`} asChild>
      <Pressable style={styles.container}>
        <Image
          source={{ uri: product.image || defaultPizzaImage }}
          resizeMode="contain"
          style={styles.image}
        />
        <Text style={styles.title}>{product.name}</Text>
        <Text style={styles.price}>${product.price}</Text>
      </Pressable>
    </Link>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    padding: 10,
    borderRadius: 20,
    flex: 1,
    maxWidth: "50%",
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
  },

  price: {
    color: Colors.light.tint,
    fontWeight: "bold",
    fontSize: 20,
    marginVertical: 5,
  },
  image: {
    width: "100%",
    aspectRatio: 1,
  },
});

export default ProductListItems;
