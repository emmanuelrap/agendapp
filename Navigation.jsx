import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createDrawerNavigator } from "@react-navigation/drawer";

// Tus pantallas
import HomeScreen from "./src/screens/HomeScreen";
import SettingsScreen from "./src/screens/SettingsScreen";
import AgendaScreen from "./src/screens/AgendaScreen";
import PerfilScreen from "./src/screens/PerfilScreen";
import AboutScreen from "./src/screens/AboutScreen";
import LoginScreen from "./src/screens/LoginScreen";
import RegisterScreen from "./src/screens/RegisterScreen";
import TasksScreen from "./src/screens/TasksScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

// 🧱 Stack interno del tab "Home"
function HomeStack() {
	return (
		<Stack.Navigator>
			<Stack.Screen name='Home' component={HomeScreen} />
			<Stack.Screen name='Agenda' component={AgendaScreen} />
			<Stack.Screen name='Perfil' component={PerfilScreen} />
		</Stack.Navigator>
	);
}

//Stack para cuando no ha iniciado sesion
function AuthStack() {
	return (
		<Stack.Navigator>
			<Stack.Screen name='Login' component={LoginScreen} options={{ headerShown: false }} />
			<Stack.Screen name='Register' component={RegisterScreen} options={{ headerShown: false }} />
		</Stack.Navigator>
	);
}

function RootNavigator() {
	const userLoggedIn = false; // <-- luego lo cambias por tu lógica de auth (context, token, etc.)

	return (
		<Stack.Navigator screenOptions={{ headerShown: false }}>{userLoggedIn ? <Stack.Screen name='App' component={MyDrawer} /> : <Stack.Screen name='Auth' component={AuthStack} />}</Stack.Navigator>
	);
}

// 🧱 Tabs en la parte inferior
function MyTabs() {
	return (
		<Tab.Navigator
			screenOptions={{
				tabBarActiveTintColor: "purple",
			}}
		>
			<Tab.Screen
				name='HomeTab'
				component={HomeStack}
				options={{
					tabBarLabel: "Inicio",
					tabBarBadge: 3,
					headerShown: true,
				}}
			/>
			<Tab.Screen name='Settings' component={SettingsScreen} options={{ headerShown: true }} />
		</Tab.Navigator>
	);
}

// 🧱 Drawer principal
function MyDrawer() {
	return (
		<Drawer.Navigator
			screenOptions={{
				headerShown: false,
				drawerActiveTintColor: "purple",
			}}
		>
			<Drawer.Screen name='Inicio' component={MyTabs} />
			<Drawer.Screen name='Perfil' component={PerfilScreen} />
			<Drawer.Screen name='Configuración' component={SettingsScreen} />
		</Drawer.Navigator>
	);
}

// 🧭 Navegación principal
export default function Navigation() {
	return (
		<NavigationContainer>
			<RootNavigator />
		</NavigationContainer>
	);
}
