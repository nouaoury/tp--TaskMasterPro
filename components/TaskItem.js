// components/TaskItem.js
import React from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';

const TaskItem = ({ title, done, onToggle }) => {
  return (
    <View style={styles.container}>
      <Text style={[styles.title, done && styles.done]}>{title}</Text>
      <Switch value={done} onValueChange={onToggle} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 12,
    marginVertical: 6,
    borderRadius: 8,
    backgroundColor: '#f2f2f2',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
  },
  done: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
});

export default TaskItem;
