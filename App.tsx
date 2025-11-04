import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Provider, useSelector } from "react-redux";
import { store, persistor, RootState } from "./Redux/store";
import { PersistGate } from "redux-persist/integration/react";


import WelcomeScreen from "./screens/Welcome";
import HomeScreen from "./screens/Home";
import ProfileScreen from "./screens/Profile";

export type RootStackParamList = {
  Welcome: undefined;
  Home: undefined;
  Profile: { id: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function RootNavigator() {
  const { isFirstLaunch, userName } = useSelector((s: RootState) => s.userState);
  const showWelcome = isFirstLaunch || !userName;

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={showWelcome ? "Welcome" : "Home"}
        screenOptions={{ headerShown: false }}
      >
        {showWelcome && <Stack.Screen name="Welcome" component={WelcomeScreen} />}
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <RootNavigator />
      </PersistGate>
    </Provider>
  );
}
