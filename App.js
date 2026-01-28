import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Text, Modal, TouchableOpacity } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

import { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from './firebase';

import Login from './Login';
import Register from './Register';

/* =========================
   DATOS HUMEDALES
   ========================= */
const humedales = [
  {
    id: 1,
    nombre: 'Humedal La Conejera',
    ubicacion: 'Bogotá',
    descripcion: 'Humedal urbano importante para aves.',
    latitude: 4.741,
    longitude: -74.113,
  },
  {
    id: 2,
    nombre: 'Ciénaga Grande de Santa Marta',
    ubicacion: 'Magdalena',
    descripcion: 'Complejo de humedales costeros.',
    latitude: 10.859,
    longitude: -74.454,
  },
];

export default function App() {
  const [user, setUser] = useState(null);
  const [showRegister, setShowRegister] = useState(false);
  const [humedalSeleccionado, setHumedalSeleccionado] = useState(null);

  /* =========================
     AUTH LISTENER
     ========================= */
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, setUser);
    return unsubscribe;
  }, []);

  /* =========================
     AUTH FUNCTIONS
     ========================= */
  const login = (email, password) => {
    signInWithEmailAndPassword(auth, email, password)
      .catch(error => alert(error.message));
  };

  const register = (email, password, confirmPassword) => {
    if (password !== confirmPassword) {
      alert('Las contraseñas no coinciden');
      return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .catch(error => alert(error.message));
  };

  const logout = () => {
    signOut(auth);
  };

  /* =========================
     LOGIN / REGISTER FLOW
     ========================= */
  if (!user) {
    return showRegister ? (
      <Register
        onRegister={register}
        goToLogin={() => setShowRegister(false)}
      />
    ) : (
      <Login
        onLogin={login}
        goToRegister={() => setShowRegister(true)}
      />
    );
  }

  /* =========================
     MAPA PRINCIPAL
     ========================= */
  return (
    <View style={styles.container}>

      <TouchableOpacity style={styles.logout} onPress={logout}>
        <Text style={styles.logoutText}>Cerrar sesión</Text>
      </TouchableOpacity>

      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 4.5709,
          longitude: -74.2973,
          latitudeDelta: 8,
          longitudeDelta: 8,
        }}
      >
        {humedales.map(h => (
          <Marker
            key={h.id}
            coordinate={{ latitude: h.latitude, longitude: h.longitude }}
            title={h.nombre}
            description={h.ubicacion}
            onPress={() => setHumedalSeleccionado(h)}
          />
        ))}
      </MapView>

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
   ESTILOS
   ========================= */
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  logout: {
    position: 'absolute',
    top: 40,
    right: 20,
    backgroundColor: '#2e7d32',
    padding: 10,
    borderRadius: 8,
    zIndex: 10,
  },
  logoutText: {
    color: '#fff',
    fontWeight: 'bold',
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
    backgroundColor: '#2e7d32',
    borderRadius: 5,
    alignItems: 'center',
  },
  botonTexto: {
    color: '#fff',
    fontSize: 16,
  },
});
