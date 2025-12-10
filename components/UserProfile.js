// components/UserProfile.js
import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const UserProfile = ({ name, userId, role, avatarUrl }) => {
  return (
    <View style={styles.container}>
      <Image
        source={{
          uri:
            avatarUrl ||
            'https://i.pravatar.cc/150?img=3',
        }}
        style={styles.avatar}
      />
      <View>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.info}>User ID : {userId}</Text>
        {role && <Text style={styles.info}>Rôle : {role}</Text>}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  avatar: { width: 60, height: 60, borderRadius: 30, marginRight: 12 },
  name: { fontSize: 18, fontWeight: 'bold' },
  info: { fontSize: 14, color: '#666' },
});

export default UserProfile;
