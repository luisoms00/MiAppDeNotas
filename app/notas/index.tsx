import React, { useState } from "react";
import {
  Button,
  FlatList,
  Keyboard,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";

type Nota = {
  id: string;
  texto: string;
  fecha: string;
};

export default function PantallaNotas() {
  const [notas, setNotas] = useState<Nota[]>([]);
  const [textoNota, setTextoNota] = useState("");

  const agregarNota = () => {
    if (textoNota.trim() === "") {
      return;
    }

    const nuevaNota: Nota = {
      id: Date.now().toString(),
      texto: textoNota,
      fecha: new Date().toLocaleString("es-ES", {
        dateStyle: "short",
        timeStyle: "short",
      }),
    };

    setNotas([nuevaNota, ...notas]);
    setTextoNota("");
    Keyboard.dismiss();
  };

  const renderItem = ({ item }: { item: Nota }) => (
    <View style={styles.itemNota}>
      <Text style={styles.textoNota}>{item.texto}</Text>
      <Text style={styles.fechaNota}>{item.fecha}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
        <View style={styles.containerNotas}>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Escribe tu nota aquí..."
              value={textoNota}
              onChangeText={setTextoNota}
              multiline
            />
            <Button title="Guardar" onPress={agregarNota} color="#007AFF" />
          </View>
          <FlatList
            data={notas}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            style={styles.lista}
            ListEmptyComponent={
              <Text style={styles.listaVacia}>No hay notas todavía.</Text>
            }
          />
        </View>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  containerNotas: {
    flex: 1,
    padding: 20,
  },
  inputContainer: {
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
    marginBottom: 10,
    minHeight: 80,
    textAlignVertical: "top",
  },
  lista: {
    flex: 1,
  },
  itemNota: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 8,
    marginBottom: 15,
    borderColor: "#eee",
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  textoNota: {
    fontSize: 16,
    color: "#333",
  },
  fechaNota: {
    fontSize: 12,
    color: "#999",
    marginTop: 10,
    textAlign: "right",
  },
  listaVacia: {
    textAlign: "center",
    marginTop: 30,
    fontSize: 16,
    color: "#888",
  },
});
