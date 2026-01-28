import React, { useState } from 'react';
import { View, StyleSheet, Text, Modal, TouchableOpacity } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

/* =========================
   PASO 6: Datos humedales
   ========================= */
const humedales = [
  {
    id: 1,
    nombre: "Humedal La Conejera",
    ubicacion: "Bogotá",
    descripcion: "Humedal urbano importante para aves.",
    latitude: 4.741,
    longitude: -74.113,
  },
  {
    id: 2,
    nombre: "Ciénaga Grande de Santa Marta",
    ubicacion: "Magdalena",
    descripcion: "Complejo de humedales costeros.",
    latitude: 10.859,
    longitude: -74.454,
  },
];

export default function App() {
  /* =========================
     PASO 8: Estado selección
     ========================= */
  const [humedalSeleccionado, setHumedalSeleccionado] = useState(null);

  return (
    <View style={styles.container}>
      {/* =========================
         PASO 5 y 7: Mapa + marcadores
         ========================= */}
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 4.5709,
          longitude: -74.2973,
          latitudeDelta: 8,
          longitudeDelta: 8,
        }}
      >
        {humedales.map((h) => (
          <Marker
            key={h.id}
            coordinate={{
              latitude: h.latitude,
              longitude: h.longitude,
            }}
            title={h.nombre}
            description={h.ubicacion}
            onPress={() => setHumedalSeleccionado(h)}
          />
        ))}
      </MapView>

      {/* =========================
         PASO 9: Ficha técnica (Modal)
         ========================= */}
      <Modal
        visible={humedalSeleccionado !== null}
        animationType="slide"
        transparent={false}
      >
        <View style={styles.modal}>
          <Text style={styles.titulo}>
            {humedalSeleccionado?.nombre}
          </Text>

          <Text style={styles.texto}>
            Ubicación: {humedalSeleccionado?.ubicacion}
          </Text>

          <Text style={styles.texto}>
            {humedalSeleccionado?.descripcion}
          </Text>

          <TouchableOpacity
            style={styles.boton}
            onPress={() => setHumedalSeleccionado(null)}
          >
            <Text style={styles.botonTexto}>Cerrar</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
}

/* =========================
   Estilos
   ========================= */
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  modal: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  texto: {
    fontSize: 16,
    marginBottom: 10,
  },
  boton: {
    marginTop: 20,
    padding: 12,
    backgroundColor: '#1e90ff',
    borderRadius: 5,
    alignItems: 'center',
  },
  botonTexto: {
    color: '#fff',
    fontSize: 16,
  },
});
