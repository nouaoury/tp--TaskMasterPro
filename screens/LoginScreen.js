// screens/LoginScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';

const LoginScreen = ({ onLogin }) => {
  const [email, setEmail] = useState('admin@test.com');
  const [password, setPassword] = useState('123456');

  const handleSubmit = () => {
    // Auth simulée
    if (email === 'admin@test.com' && password === '123456') {
      const userData = {
        userId: 101,
        name: 'Admin User',
        role: 'Admin',
      };
      onLogin(userData); // le App.js bascule vers MainApp
    } else {
      Alert.alert('Erreur', 'Identifiants invalides.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TaskMaster Pro</Text>

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <Text style={styles.label}>Mot de passe</Text>
      <TextInput
        style={styles.input}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <View style={styles.button}>
        <Button title="Connexion" onPress={handleSubmit} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
  },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 32, textAlign: 'center' },
  label: { fontSize: 14, marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 16,
    backgroundColor: '#fff',
  },
  button: { marginTop: 8 },
});

export default LoginScreen;
