// App.js
import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import LoginScreen from './screens/LoginScreen';
import TasksScreen from './screens/TasksScreen';
import TaskDetailsScreen from './screens/TaskDetailsScreen';
import ProfileScreen from './screens/ProfileScreen';

const RootStack = createNativeStackNavigator();
const TasksStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Quelques tâches de démo
const TASKS = [
  {
    id: '1',
    title: 'Réviser React Navigation',
    description: 'Stack, Tabs, params et navigation conditionnelle.',
  },
  {
    id: '2',
    title: 'Créer les composants UI',
    description: 'TaskCard, TaskItem, UserProfile dans components/.',
  },
  {
    id: '3',
    title: 'Finaliser TaskMaster Pro',
    description: 'Relire le TP 7 et tester toute la navigation.',
  },
];

// Stack interne pour la liste + détails
function TasksStackScreen({ route }) {
  const { user } = route.params; // reçu depuis les Tabs

  return (
    <TasksStack.Navigator>
      <TasksStack.Screen
        name="TasksList"
        component={TasksScreen}
        options={{ title: 'Mes tâches' }}
        initialParams={{ user, tasks: TASKS }}
      />
      <TasksStack.Screen
        name="TaskDetails"
        component={TaskDetailsScreen}
        options={{ title: 'Détails de la tâche' }}
      />
    </TasksStack.Navigator>
  );
}

// Tabs une fois connecté
function AppTabs({ route }) {
  const { user } = route.params;

  return (
    <Tab.Navigator>
      <Tab.Screen
        name="TasksTab"
        component={TasksStackScreen}
        options={{ title: 'Tâches' }}
        initialParams={{ user }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'Profil' }}
        initialParams={{ user }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  const [user, setUser] = useState(null); // null = pas connecté

  const handleLoginSuccess = (userData) => {
    setUser(userData);
  };

  return (
    <NavigationContainer>
      {user ? (
        // Zone privée : MainApp (Tabs)
        <RootStack.Navigator screenOptions={{ headerShown: false }}>
          <RootStack.Screen
            name="MainApp"
            component={AppTabs}
            initialParams={{ user }}
          />
        </RootStack.Navigator>
      ) : (
        // Zone publique : Login uniquement
        <RootStack.Navigator>
          <RootStack.Screen name="Login" options={{ title: 'Connexion' }}>
            {(props) => (
              <LoginScreen {...props} onLogin={handleLoginSuccess} />
            )}
          </RootStack.Screen>
        </RootStack.Navigator>
      )}
    </NavigationContainer>
  );
}
