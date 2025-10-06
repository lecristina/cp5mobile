import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import Formulario from '../components/Formulario';
import Listagem from '../components/Listagem';
import UserSetup from '../components/UserSetup';
import { colors } from '../theme/colors';

const Tab = createBottomTabNavigator();

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textSecondary,
          tabBarStyle: {
            backgroundColor: colors.surface,
            borderTopColor: colors.border,
            borderTopWidth: 2,
            height: 70,
            paddingBottom: 10,
            paddingTop: 10,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: 'bold',
          },
          headerStyle: {
            backgroundColor: colors.secondary,
            borderBottomColor: colors.primary,
            borderBottomWidth: 3,
          },
          headerTitleStyle: {
            color: colors.primary,
            fontSize: 20,
            fontWeight: 'bold',
          },
          headerTintColor: colors.primary,
        }}
      >
        <Tab.Screen 
          name="UserSetup" 
          component={UserSetup}
          options={{
            title: 'Configuração',
            tabBarLabel: 'Config',
            tabBarIcon: ({ color, size }) => (
              <Text style={{ fontSize: size, color }}>⚙️</Text>
            )
          }}
        />
        <Tab.Screen 
          name="Formulario" 
          component={Formulario}
          options={{
            title: 'Formulário',
            tabBarLabel: 'Formulário',
            tabBarIcon: ({ color, size }) => (
              <Text style={{ fontSize: size, color }}>📝</Text>
            )
          }}
        />
        <Tab.Screen 
          name="Listagem" 
          component={Listagem}
          options={{
            title: 'Listagem',
            tabBarLabel: 'Lista',
            tabBarIcon: ({ color, size }) => (
              <Text style={{ fontSize: size, color }}>📋</Text>
            )
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
