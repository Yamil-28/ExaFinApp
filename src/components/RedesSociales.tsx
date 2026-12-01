import { FontAwesome } from "@expo/vector-icons";
import { Linking, Pressable, StyleSheet, View } from "react-native";

export default function RedesSociales() {
  const abrirRed = (enlace: string) => {
    Linking.openURL(enlace);
  };

  return (
    <View style={estilos.contenedor}>
      <Pressable
        style={[estilos.boton, estilos.twitter]}
        onPress={() => abrirRed("https://twitter.com")}
      >
        <FontAwesome name="twitter" size={22} color="#FFFFFF" />
      </Pressable>

      <Pressable
        style={[estilos.boton, estilos.facebook]}
        onPress={() => abrirRed("https://facebook.com")}
      >
        <FontAwesome name="facebook" size={22} color="#FFFFFF" />
      </Pressable>

      <Pressable
        style={[estilos.boton, estilos.instagram]}
        onPress={() => abrirRed("https://instagram.com")}
      >
        <FontAwesome name="instagram" size={22} color="#FFFFFF" />
      </Pressable>
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 35,
    marginTop: 35,
  },

  boton: {
    width: 34,
    height: 34,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  twitter: {
    backgroundColor: "#10A9D0",
  },

  facebook: {
    backgroundColor: "#34548B",
  },

  instagram: {
    backgroundColor: "#D84A76",
  },
});
