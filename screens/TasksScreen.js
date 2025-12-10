// screens/TasksScreen.js
import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import TaskCard from '../components/TaskCard';

const TasksScreen = ({ navigation, route }) => {
  const { user, tasks } = route.params;

  const handlePressTask = (task) => {
    navigation.navigate('TaskDetails', {
      taskId: task.id,
      task, // on peut passer tout l'objet
      userId: user.userId,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Bonjour, {user.name}</Text>
      <Text style={styles.subheader}>Voici vos tâches :</Text>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskCard
            title={item.title}
            description={item.description}
            onPress={() => handlePressTask(item)}
          />
        )}
        contentContainerStyle={{ paddingVertical: 8 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  header: { fontSize: 20, fontWeight: 'bold', marginBottom: 4 },
  subheader: { fontSize: 14, color: '#555', marginBottom: 12 },
});

export default TasksScreen;
