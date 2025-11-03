import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { useAuth } from "../context/AuthContext";
import AuthNavigator from "./AuthNavigator";
import DrawerNavigator from "./DrawerNavigator";
import TasksScreen2 from "../tabsScreens/TasksScreen2";

export default function RootNavigator() {
	const { isAuthenticated } = useAuth();

	return <NavigationContainer>{isAuthenticated ? <DrawerNavigator /> : <AuthNavigator />}</NavigationContainer>;
}
