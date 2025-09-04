import { View, FlatList } from "react-native";
import products from "@assets/data/products";
import ProductListItems from "@components/PooductListItems";
export default function MenuScreen() {
  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={products}
        renderItem={({ item }) => <ProductListItems product={item} />}
        numColumns={2}
        contentContainerStyle={{ gap: 10, padding: 10 }}
        columnWrapperStyle={{ gap: 10 }}
      />
    </View>
  );
}
