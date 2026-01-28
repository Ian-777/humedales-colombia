import { View, TextInput, Button } from 'react-native';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from './firebase';
import { useState } from 'react';

export default function Register({ onBack }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={{ padding: 20 }}>
      <TextInput placeholder="Email" onChangeText={setEmail} />
      <TextInput placeholder="Contraseña" secureTextEntry onChangeText={setPassword} />
      <Button
        title="Crear cuenta"
        onPress={() => createUserWithEmailAndPassword(auth, email, password)}
      />
      <Button title="Volver" onPress={onBack} />
    </View>
  );
}
