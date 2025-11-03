import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import HomeScreen from "../screens/HomeScreen";
import SettingsScreen from "../screens/SettingsScreen";
import { Button } from "react-native";
import { useAuth } from "../context/AuthContext";
import TasksScreen1 from "../tabsScreens/TasksScreen1";
import TasksScreen2 from "../tabsScreens/TasksScreen2";
import TasksScreen3 from "../tabsScreens/TasksScreen3";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import AgendaScreen from "../screens/AgendaScreen";
import ProfileScreen from "../screens/ProfileScreen";
import NotesScreen from "../screens/NotesScreen";

const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// --------- Tabs solo para Tasks ---------
function TasksTabs() {
	return (
		<Tab.Navigator screenOptions={{ tabBarActiveTintColor: "purple" }}>
			<Tab.Screen name='Tasks1' component={TasksScreen1} />
			<Tab.Screen name='Tasks2' component={TasksScreen2} />
			<Tab.Screen name='Tasks3' component={TasksScreen3} />
		</Tab.Navigator>
	);
}

export default function DrawerNavigator() {
	const { logout } = useAuth();

	return (
		<Drawer.Navigator>
			<Drawer.Screen
				name='Home'
				component={HomeScreen}
				options={{
					headerRight: () => <Button title='Salir' onPress={logout} />,
				}}
			/>
			<Drawer.Screen name='Agenda' component={AgendaScreen} />
			<Drawer.Screen name='Perfil' component={ProfileScreen} />
			<Drawer.Screen name='Configuración' component={SettingsScreen} />
			<Drawer.Screen name='Notas' component={NotesScreen} />
			<Stack.Screen name='Tareas' component={TasksTabs} />
		</Drawer.Navigator>
	);
}
