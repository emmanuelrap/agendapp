import React from "react";
import { View, Text, StyleSheet, Image, ScrollView } from "react-native";
import Constants from "expo-constants";
import { professions } from "../config/professions";

const ProfileScreen = () => {
	// Datos simulados del usuario
	const user = {
		name: "Carlos Zambrano",
		email: "carlos@email.com",
		phone: "+34 123 456 789",
		profession: Constants.expoConfig.extra.PROFESSION?.toLowerCase() || "entrenador",
		avatar: "https://i.pravatar.cc/150?img=12",
	};

	const config = professions[user.profession] || professions["entrenador"];

	return (
		<ScrollView style={styles.container}>
			<View style={styles.header}>
				<Image source={{ uri: user.avatar }} style={styles.avatar} />
				<Text style={[styles.name, { color: config.color }]}>{user.name}</Text>
				<Text style={styles.profession}>{user.profession.toUpperCase()}</Text>
			</View>

			<View style={styles.infoBox}>
				<Text style={styles.label}>Email</Text>
				<Text style={styles.info}>{user.email}</Text>
			</View>

			<View style={styles.infoBox}>
				<Text style={styles.label}>Teléfono</Text>
				<Text style={styles.info}>{user.phone}</Text>
			</View>

			<View style={styles.infoBox}>
				<Text style={styles.label}>Profesión</Text>
				<Text style={styles.info}>{user.profession}</Text>
			</View>
		</ScrollView>
	);
};

export default ProfileScreen;

const styles = StyleSheet.create({
	container: { flex: 1, backgroundColor: "#f5f5f5", padding: 20 },
	header: { alignItems: "center", marginBottom: 30 },
	avatar: { width: 120, height: 120, borderRadius: 60, marginBottom: 15 },
	name: { fontSize: 24, fontWeight: "bold" },
	profession: { fontSize: 16, color: "#555" },
	infoBox: {
		backgroundColor: "#fff",
		padding: 20,
		borderRadius: 15,
		marginBottom: 15,
		elevation: 3,
	},
	label: { fontSize: 14, color: "#999", marginBottom: 5 },
	info: { fontSize: 16, fontWeight: "500" },
});
