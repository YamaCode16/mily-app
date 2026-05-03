import ProductItem from "@/components/ProductItem";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function HomeScreen() {
  const [producto, setProducto] = useState("");
  const [productos, setProductos] = useState<string[]>([]);

  function agregarProducto() {
    if (!producto.trim()) return;
    setProductos([...productos, producto]);
    setProducto("");
  }
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mily</Text>
      <TextInput
        placeholder="Agregar producto"
        value={producto}
        onChangeText={setProducto}
        style={styles.input}
      ></TextInput>

      <Pressable style={styles.button} onPress={agregarProducto}>
        <Text style={styles.buttonText}>Agregar</Text>
      </Pressable>

      <View style={styles.list}>
        {productos.map((item, index) => (
          <ProductItem key={index} nombre={item} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 40,
    fontWeight: "bold",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#000",
    padding: 14,
    borderRadius: 10,
    marginTop: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  list: {
    marginTop: 30,
  },
  item: {
    fontSize: 18,
    marginBottom: 10,
  },
});
