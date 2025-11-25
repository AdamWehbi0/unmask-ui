import React from 'react';
import { Text } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { DiscoveryScreen } from '../screens/discovery/DiscoveryScreen';
import { MatchesScreen } from '../screens/matches/MatchesScreen';
import { ProfileScreen } from '../screens/profile/ProfileScreen';
import { PremiumScreen } from '../screens/premium/PremiumScreen';
import { COLORS } from '../utils/constants';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const DiscoveryStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: true,
      headerStyle: { backgroundColor: COLORS.background },
      headerTintColor: COLORS.dark,
      headerTitleStyle: { fontWeight: '600' },
    }}
  >
    <Stack.Screen
      name="DiscoveryTab"
      component={DiscoveryScreen}
      options={{ title: 'Discovery' }}
    />
  </Stack.Navigator>
);

const MatchesStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: true,
      headerStyle: { backgroundColor: COLORS.background },
      headerTintColor: COLORS.dark,
      headerTitleStyle: { fontWeight: '600' },
    }}
  >
    <Stack.Screen
      name="MatchesTab"
      component={MatchesScreen}
      options={{ title: 'Matches' }}
    />
  </Stack.Navigator>
);

const ProfileStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: true,
      headerStyle: { backgroundColor: COLORS.background },
      headerTintColor: COLORS.dark,
      headerTitleStyle: { fontWeight: '600' },
    }}
  >
    <Stack.Screen
      name="ProfileTab"
      component={ProfileScreen}
      options={{ title: 'Profile' }}
    />
  </Stack.Navigator>
);

const PremiumStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: true,
      headerStyle: { backgroundColor: COLORS.background },
      headerTintColor: COLORS.dark,
      headerTitleStyle: { fontWeight: '600' },
    }}
  >
    <Stack.Screen
      name="PremiumTab"
      component={PremiumScreen}
      options={{ title: 'Premium' }}
    />
  </Stack.Navigator>
);

export const AppNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.gray,
        tabBarStyle: {
          backgroundColor: COLORS.white,
          borderTopColor: COLORS.lightGray,
          borderTopWidth: 1,
        },
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Discovery"
        component={DiscoveryStack}
        options={{
          title: 'Discover',
          tabBarLabel: 'Discover',
          tabBarIcon: ({ color }: { color: string }) => <Text style={{ fontSize: 20, color }}>🔥</Text>,
        }}
      />
      <Tab.Screen
        name="Matches"
        component={MatchesStack}
        options={{
          title: 'Matches',
          tabBarLabel: 'Matches',
          tabBarIcon: ({ color }: { color: string }) => <Text style={{ fontSize: 20, color }}>❤️</Text>,
        }}
      />
      <Tab.Screen
        name="Premium"
        component={PremiumStack}
        options={{
          title: 'Premium',
          tabBarLabel: 'Premium',
          tabBarIcon: ({ color }: { color: string }) => <Text style={{ fontSize: 20, color }}>👑</Text>,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileStack}
        options={{
          title: 'Profile',
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color }: { color: string }) => <Text style={{ fontSize: 20, color }}>👤</Text>,
        }}
      />
    </Tab.Navigator>
  );
};
