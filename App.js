import React from "react";
import { AuthProvider } from "./src/context/AuthContext";
import RootNavigator from "./src/navigation/RootNavigator";
import Constants from "expo-constants";
const { JEFE } = Constants.expoConfig.extra;

import { professions } from "./src/config/professions";

const config = professions["entrenador"];
console.log("PROFESIONS", config);
console.log("config", config);
console.log("JEFE", JEFE);

export default function App() {
	return (
		<AuthProvider>
			<RootNavigator />
		</AuthProvider>
	);
}
