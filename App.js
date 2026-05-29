import React from "react";
import Principal from "./src/Telas/Principal";
import GreysAnatomy from "./src/Telas/GreysAnatomy";
import Supernatural from "./src/Telas/Supernatural";
import SexAndTheCity from "./src/Telas/SexAndTheCity";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

function App() {
  const Stack = createNativeStackNavigator();
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Principal">
        <Stack.Screen name="Principal" component={Principal}
          options={{
            title: "Bem-Vindo(a)", headerStyle: { backgroundColor: "black" },
            headerTintColor: 'white'
          }}
        />
        <Stack.Screen name="GreysAnatomy" component={GreysAnatomy}
          options={{
            title: "Grey's Anatomy", headerStyle: { backgroundColor: "#c0392b" },
            headerTintColor: 'white'
          }}
        />
        <Stack.Screen name="Supernatural" component={Supernatural}
          options={{
            title: "Supernatural", headerStyle: { backgroundColor: "#1a1a2e" },
            headerTintColor: 'white'
          }}
        />
        <Stack.Screen name="SexAndTheCity" component={SexAndTheCity}
          options={{
            title: "Sex and the City", headerStyle: { backgroundColor: "#e91e8c" },
            headerTintColor: 'white'
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
