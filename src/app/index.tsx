import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

import InformacionContacto from "../components/InformacionContacto";
import RedesSociales from "../components/RedesSociales";
export default function Inicio() {
  const navegador = useRouter();

  return (
    <SafeAreaView style={estilos.pantalla}>
      <ScrollView
        contentContainerStyle={estilos.contenido}
        showsVerticalScrollIndicator={false}
      >
        {/* ENCABEZADO */}
        <View style={estilos.encabezado}>
          <Pressable
            style={estilos.botonRegresar}
            onPress={() => navegador.back()}
          >
            <MaterialCommunityIcons
              name="chevron-left"
              size={25}
              color="#FFFFFF"
            />
          </Pressable>

          <Text style={estilos.titulo}>Contact Us</Text>

          <View style={estilos.espacio} />
        </View>

        {/* ILUSTRACION */}
        <Image
          source={require("../../assets/images/ilustracion-contacto.png")}
          style={estilos.imagen}
          resizeMode="contain"
        />

        {/* INFORMACION DE CONTACTO */}
        <InformacionContacto />

        {/* REDES SOCIALES */}
        <RedesSociales />
      </ScrollView>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  contenido: {
    paddingBottom: 30,
  },

  encabezado: {
    height: 65,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 23,
    borderBottomWidth: 1,
    borderBottomColor: "#F2F2F2",
  },

  botonRegresar: {
    width: 20,
    height: 20,
    backgroundColor: "#B36AE8",
    alignItems: "center",
    justifyContent: "center",
  },

  titulo: {
    fontSize: 21,
    fontWeight: "bold",
    color: "#000000",
  },

  espacio: {
    width: 20,
  },

  imagen: {
    width: "100%",
    height: 300,
    marginTop: 25,
    marginBottom: 45,
  },
});
