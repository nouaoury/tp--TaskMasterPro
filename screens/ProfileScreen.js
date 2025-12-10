// screens/ProfileScreen.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import UserProfile from '../components/UserProfile';

const ProfileScreen = ({ route }) => {
  const { user } = route.params;

  return (
    <View style={styles.container}>
      <UserProfile
        name={user.name}
        userId={user.userId}
        role={user.role}
      />

      <Text style={styles.sectionTitle}>Informations supplémentaires</Text>
      <Text style={styles.text}>
        Cet écran utilise les paramètres passés depuis le Login (userId, name, role)
        et le composant réutilisable <Text style={styles.bold}>UserProfile</Text>.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 8 },
  text: { fontSize: 14, color: '#444' },
  bold: { fontWeight: 'bold' },
});

export default ProfileScreen;
