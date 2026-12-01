import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

export default function InformacionContacto() {
  return (
    <View style={estilos.contenedor}>
      <View style={estilos.fila}>
        <MaterialCommunityIcons name="map-marker" size={23} color="#F07819" />
        <Text style={estilos.texto}>Connaught Place, Delhi, 110001</Text>
      </View>

      <View style={estilos.fila}>
        <MaterialCommunityIcons name="clock" size={23} color="#F07819" />
        <Text style={estilos.texto}>08-00 to 22-00 , All days of week</Text>
      </View>

      <View style={estilos.fila}>
        <MaterialCommunityIcons name="phone" size={23} color="#F07819" />
        <Text style={estilos.texto}>1800-420-8400</Text>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    width: "100%",
    gap: 27,
    marginTop: 12,
  },

  fila: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },

  texto: {
    fontSize: 19,
    color: "#111111",
    flexShrink: 1,
  },
});
