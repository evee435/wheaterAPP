import { Text, StyleSheet } from "react-native";

export default function TemperaturaPrincipal({ temp }: { temp: number }) {
  return (
    <Text testID="current-temp" style={styles.text}>
      {temp}°
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 50,
    textAlign: "center",
    marginVertical: 10,
  },
});