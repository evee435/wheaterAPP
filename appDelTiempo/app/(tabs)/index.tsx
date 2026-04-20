import { View, StyleSheet } from "react-native";
import { useState } from "react";
import { LinearGradient } from "expo-linear-gradient";

import { weatherData } from "@/data/weatherData";

import HeaderCiudad from "@/components/HeaderCiudad";
import NavegacionDias from "@/components/NavegacionDias";
import IconoClima from "@/components/IconoClima";
import MetricasSecundarias from "@/components/MetricasSecundarias";
import TemperaturaPrincipal from "@/components/TemperaturaPrincipal";
import TemperaturasMinMax from "@/components/TemperaturasMinMax";

export default function App() {
  const [index, setIndex] = useState(0);

  const data = weatherData[index];

  const prevDay = () => {
    if (index > 0) setIndex(index - 1);
  };

  const nextDay = () => {
    if (index < weatherData.length - 1) setIndex(index + 1);
  };

  return (
    <LinearGradient
      testID="screen-weather"
      colors={["#cfd9df", "#e2ebf0"]}
      style={styles.container}
    >
      <View style={styles.card}>
        <HeaderCiudad city={data.city} />

        <NavegacionDias
          day={data.day}
          onPrev={prevDay}
          onNext={nextDay}
        />

        <IconoClima condition={data.condition} />

        <MetricasSecundarias
          humidity={data.humidity}
          pressure={data.pressure}
          wind={data.wind}
        />

        <TemperaturaPrincipal temp={data.temp} />

        <TemperaturasMinMax min={data.min} max={data.max} />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },

  card: {
    backgroundColor: "white",
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 25,
    alignItems: "center",

    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 10,

    elevation: 6,
  },
});