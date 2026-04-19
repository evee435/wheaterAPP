import { Text, StyleSheet } from "react-native";

export default function HeaderCiudad({ city }: { city: string }) {
  return (
    <Text testID="city-name" style={styles.text}>
      {city}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 20,
  },
});