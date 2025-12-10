// screens/TaskDetailsScreen.js
import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import TaskItem from '../components/TaskItem';

const TaskDetailsScreen = ({ route }) => {
  const { taskId, task, userId } = route.params;
  const [done, setDone] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Tâche ID : {taskId}</Text>
      <Text style={styles.label}>User ID (depuis Login) : {userId}</Text>

      <Text style={styles.title}>{task.title}</Text>
      <Text style={styles.description}>{task.description}</Text>

      <Text style={styles.section}>État :</Text>
      <TaskItem
        title="Terminer cette tâche"
        done={done}
        onToggle={() => setDone((prev) => !prev)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  label: { fontSize: 14, color: '#777', marginBottom: 4 },
  title: { fontSize: 22, fontWeight: 'bold', marginVertical: 12 },
  description: { fontSize: 16, color: '#444', marginBottom: 20 },
  section: { fontSize: 18, fontWeight: '600', marginBottom: 8 },
});

export default TaskDetailsScreen;
