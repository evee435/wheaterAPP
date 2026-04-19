import { View, Text, StyleSheet } from "react-native";

export default function TemperaturasMinMax({
  min,
  max,
}: {
  min: number;
  max: number;
}) {
  return (
    <View testID="min-max-temp" style={styles.container}>
      <Text>{min}°</Text>
      <Text>{max}°</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: 100,
    alignSelf: "center",
  },
});