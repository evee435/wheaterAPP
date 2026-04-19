import { View, Text, Pressable, StyleSheet } from "react-native";

export default function NavegacionDias({
  day,
  onPrev,
  onNext,
}: {
  day: string;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <View testID="day-navigation" style={styles.container}>
      <Pressable onPress={onPrev}>
        <Text>{"<"}</Text>
      </Pressable>

      <Text testID="selected-day">{day}</Text>

      <Pressable onPress={onNext}>
        <Text>{">"}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: 120,
    alignSelf: "center",
    marginVertical: 10,
  },
});