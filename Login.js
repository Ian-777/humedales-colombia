import { View, TextInput, Button } from 'react-native';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from './firebase';
import { useState } from 'react';

export default function Login({ onRegister }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={{ padding: 20 }}>
      <TextInput placeholder="Email" onChangeText={setEmail} />
      <TextInput placeholder="Contraseña" secureTextEntry onChangeText={setPassword} />
      <Button
        title="Iniciar sesión"
        onPress={() => signInWithEmailAndPassword(auth, email, password)}
      />
      <Button title="Registrarse" onPress={onRegister} />
    </View>
  );
}
