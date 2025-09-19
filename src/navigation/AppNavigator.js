import React, {useEffect, useState} from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import AsyncStorageService from '../services/AsyncStorageService';

import AuthNavigator from './AuthNavigator';
import DrawerNavigator from './DrawerNavigator';
import {View, ActivityIndicator, StyleSheet} from 'react-native';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

useEffect(() => {
  checkAuthState();
  
  // Check auth state every 2 seconds
  const interval = setInterval(checkAuthState, 2000);
  return () => clearInterval(interval);
}, []);

  const checkAuthState = async () => {
    try {
      const loggedIn = await AsyncStorageService.isLoggedIn();
      setIsLoggedIn(loggedIn);
    } catch (error) {
      console.error('Error checking auth state:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#000000" />
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      {isLoggedIn ? (
        <Stack.Screen 
          name="MainApp" 
          component={DrawerNavigator}
          listeners={() => ({
            beforeRemove: () => {
              // This will be called when user logs out
              setIsLoggedIn(false);
            },
          })}
        />
      ) : (
        <Stack.Screen 
          name="Auth" 
          component={AuthNavigator}
          listeners={() => ({
            focus: () => {
              // Check if user just logged in
              checkAuthState();
            },
          })}
        />
      )}
    </Stack.Navigator>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
});

export default AppNavigator;