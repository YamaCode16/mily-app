import { StyleSheet, Text } from "react-native";

type Props = {
  nombre: string;
};

export default function ProductItem({ nombre }: Props) {
  return <Text style={styles.item}>· {nombre}</Text>;
}

const styles = StyleSheet.create({
  item: {
    fontSize: 18,
    marginBottom: 10,
  },
});
