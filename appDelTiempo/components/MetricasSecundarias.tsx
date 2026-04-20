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
    <View style={styles.container}>
      <View testID="metric-item" style={styles.metric}>
        <Text testID="metric-icon">💧</Text>
        <Text testID="metric-value">{humidity}%</Text>
      </View>

      <View testID="metric-item" style={styles.metric}>
        <Text testID="metric-icon">🌡️</Text>
        <Text testID="metric-value">{pressure} hPa</Text>
      </View>

      <View testID="metric-item" style={styles.metric}>
        <Text testID="metric-icon">🌬️</Text>
        <Text testID="metric-value">{wind} m/s</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginTop: 10,
    gap: 8,
  },
  metric: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  icon: {
    fontSize: 16,
  },
});