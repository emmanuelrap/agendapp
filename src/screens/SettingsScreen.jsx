import React, { useState } from "react";
import { View, Text, Switch, TouchableOpacity, StyleSheet, Alert } from "react-native";
import Constants from "expo-constants";
import { professions } from "../config/professions";

const SettingsScreen = () => {
	const PROFESION = Constants.expoConfig.extra.PROFESSION?.toLowerCase() || "entrenador";
	const config = professions[PROFESION] || professions["entrenador"];

	// Estado de configuraciones
	const [notificationsEnabled, setNotificationsEnabled] = useState(true);
	const [darkModeEnabled, setDarkModeEnabled] = useState(false);
	const [selectedProfession, setSelectedProfession] = useState(PROFESION);

	const toggleNotifications = () => setNotificationsEnabled(!notificationsEnabled);
	const toggleDarkMode = () => setDarkModeEnabled(!darkModeEnabled);

	const changeProfession = (prof) => {
		setSelectedProfession(prof);
		Alert.alert("Profesión cambiada", `Ahora eres ${prof.toUpperCase()}`);
	};

	return (
		<View style={styles.container}>
			<Text style={[styles.header, { color: config.color }]}>Configuración</Text>

			{/* Notificaciones */}
			<View style={styles.settingItem}>
				<Text style={styles.label}>Notificaciones</Text>
				<Switch value={notificationsEnabled} onValueChange={toggleNotifications} trackColor={{ false: "#ccc", true: config.color }} />
			</View>

			{/* Dark Mode */}
			<View style={styles.settingItem}>
				<Text style={styles.label}>Modo oscuro</Text>
				<Switch value={darkModeEnabled} onValueChange={toggleDarkMode} trackColor={{ false: "#ccc", true: config.color }} />
			</View>

			{/* Profesión */}
			<View style={styles.settingItem}>
				<Text style={styles.label}>Profesión actual</Text>
				<Text style={[styles.info, { color: config.color }]}>{selectedProfession.toUpperCase()}</Text>
			</View>

			<Text style={styles.subHeader}>Cambiar profesión</Text>
			{Object.keys(professions).map((prof) => (
				<TouchableOpacity key={prof} style={[styles.profButton, selectedProfession === prof && { borderColor: config.color, borderWidth: 2 }]} onPress={() => changeProfession(prof)}>
					<Text style={styles.profButtonText}>{prof.toUpperCase()}</Text>
				</TouchableOpacity>
			))}
		</View>
	);
};

export default SettingsScreen;

const styles = StyleSheet.create({
	container: { flex: 1, padding: 20, backgroundColor: "#f5f5f5" },
	header: { fontSize: 26, fontWeight: "bold", marginBottom: 30 },
	subHeader: { fontSize: 18, fontWeight: "bold", marginTop: 30, marginBottom: 15 },
	settingItem: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		backgroundColor: "#fff",
		padding: 15,
		borderRadius: 12,
		marginBottom: 15,
		elevation: 2,
	},
	label: { fontSize: 16, fontWeight: "500" },
	info: { fontSize: 16, fontWeight: "600" },
	profButton: {
		backgroundColor: "#fff",
		paddingVertical: 12,
		paddingHorizontal: 20,
		borderRadius: 12,
		marginBottom: 10,
		elevation: 2,
		alignItems: "center",
	},
	profButtonText: { fontSize: 16, fontWeight: "600" },
});
