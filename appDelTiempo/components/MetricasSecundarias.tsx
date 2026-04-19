import { View, Text, StyleSheet } from "react-native";

export default function MetricasSecundarias({
  humidity,
  pressure,
  wind,
}: {
  humidity: number;
  pressure: number;
  wind: number;
}) {
  return (
    <View testID="weather-metrics" style={styles.container}>
      
      <View style={styles.metric}>
        <Text style={styles.icon}>💧</Text>
        <Text>{humidity}%</Text>
      </View>

      <View style={styles.metric}>
        <Text style={styles.icon}>🌡️</Text>
        <Text>{pressure} hPa</Text>
      </View>

      <View style={styles.metric}>
        <Text style={styles.icon}>🌬️</Text>
        <Text>{wind} m/s</Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    gap: 10,
  },
  metric: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  icon: {
    fontSize: 16,
  },
});