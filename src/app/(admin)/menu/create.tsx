import { View, Text, StyleSheet, TextInput, Image, Alert } from "react-native";
import React, { useState } from "react";
import { Button } from "@/src/components/Button";
import { defaultPizzaImage } from "@/src/components/PooductListItems";
import Colors from "@/src/constants/Colors";
import * as ImagePicker from "expo-image-picker";
import { Stack, useLocalSearchParams } from "expo-router";

const CreateProductScreen = () => {
  const [image, setimage] = useState<string | null>(null);
  const [name, setname] = useState("");
  const [price, setprice] = useState("");
  const [error, seterror] = useState("");
  const { id } = useLocalSearchParams();
  const isUpdating = !!id;
  const resetField = () => {
    setname("");
    setprice("");
  };
  const validateInput = () => {
    seterror("");
    if (!name) {
      seterror("Name is required");
      return false;
    }
    if (!price) {
      seterror("Price is required");
      return false;
    }
    if (isNaN(parseFloat(price))) {
      seterror("price is not a number");
      return false;
    }
    return true;
  };
  const create = () => {
    if (!validateInput()) {
      return;
    }
    console.warn("createing product", name);
    // save that
    resetField();
  };
  const update = () => {
    if (!validateInput()) {
      return;
    }
    console.warn("Updating  product");
    // save that
    resetField();
  };
  const pickImage = async () => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setimage(result.assets[0].uri);
    }
  };
  const onSubmit = () => {
    if (isUpdating) {
      update();
    } else {
      create();
    }
  };
  const onDelete = () => {
    console.warn("DElETE!!!!");
  };
  const confirmDelete = () => {
    Alert.alert("Confirm", "Are you sure you want to delete this product?", [
      {
        text: "Cancel",
      },
      {
        text: "Delete",
        style: "destructive",
        onPress: onDelete,
      },
    ]);
  };
  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: isUpdating ? "Update Product" : "Create Product",
          headerTitleAlign: "center",
        }}
      />

      <Image source={{ uri: image || defaultPizzaImage }} style={styles.img} />
      <Text style={styles.textBtn} onPress={pickImage}>
        Select Image
      </Text>
      <Text style={styles.label}>Name of Product</Text>
      <TextInput
        placeholder="Italian Pizza"
        value={name}
        style={styles.input}
        onChangeText={(e) => setname(e)}
      />

      <Text style={styles.label}>Price of Product($)</Text>
      <TextInput
        placeholder="99.9"
        style={styles.input}
        value={price}
        onChangeText={(e) => setprice(e)}
        keyboardType="numeric"
      />
      <Text style={styles.error}>{error}</Text>
      <Button text={isUpdating ? "Update" : "Create"} onPress={onSubmit} />
      {isUpdating && (
        <Text style={styles.textBtn} onPress={confirmDelete}>
          Delete
        </Text>
      )}
    </View>
  );
};

export default CreateProductScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 10,
  },
  input: {
    backgroundColor: "white",
    padding: 10,
    borderRadius: 5,
    marginTop: 5,
    marginBottom: 20,
  },
  label: {
    color: "gray",
    fontSize: 16,
  },
  error: {
    color: "red",
    marginBottom: 20,
    fontFamily: "consolas",
  },
  img: {
    width: "80%",
    aspectRatio: 1,
    alignSelf: "center",
  },
  textBtn: {
    alignSelf: "center",
    fontWeight: "bold",
    color: Colors.light.tint,
    marginVertical: 10,
  },
});
