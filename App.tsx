import React, {useEffect, useState} from 'react'
import {StatusBar} from 'expo-status-bar'
import {NavigationContainer} from '@react-navigation/native'
import {createNativeStackNavigator} from '@react-navigation/native-stack'
import {initAuth} from './App/Api/client'
import FeedScreen from './App/Screens/FeedScreen'

const Stack = createNativeStackNavigator()

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false)

  // Инициализация
  useEffect(() => {
    initAuth()
    setIsLoaded(true)
  }, [])

  if (!isLoaded) {
    return null
  }

  return <NavigationContainer>
    <StatusBar style='dark' />
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="Feed" component={FeedScreen} />
    </Stack.Navigator>
  </NavigationContainer>
}