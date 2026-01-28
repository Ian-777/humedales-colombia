import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text, Modal, TouchableOpacity } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

// Firebase
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';

// Pantallas
import Login from './Login';
import Register from './Register';

/* =========================
   Datos humedales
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
  // 🔐 Auth
  const [user, setUser] = useState(null);
  const [showRegister, setShowRegister] = useState(false);

  // 🗺️ Mapa
  const [humedalSeleccionado, setHumedalSeleccionado] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, setUser);
    return unsub;
  }, []);

  /* =========================
     LOGIN / REGISTRO
     ========================= */
  if (!user) {
    return showRegister ? (
      <Register onBack={() => setShowRegister(false)} />
    ) : (
      <Login onRegister={() => setShowRegister(true)} />
    );
  }

  /* =========================
     MAPA (USUARIO LOGUEADO)
     ========================= */
  return (
    <View style={styles.container}>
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
            coordinate={{ latitude: h.latitude, longitude: h.longitude }}
            title={h.nombre}
            description={h.ubicacion}
            onPress={() => setHumedalSeleccionado(h)}
          />
        ))}
      </MapView>

      {/* Ficha técnica */}
      <Modal visible={!!humedalSeleccionado} animationType="slide">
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
  container: { flex: 1 },
  map: { flex: 1 },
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
