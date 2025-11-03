import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from "react-native";
import Constants from "expo-constants";
import { professions } from "../config/professions";

const HomeScreen = () => {
	// Obtenemos la profesión desde el .env
	const PROFESION = Constants.expoConfig.extra.JEFE?.toLowerCase() || "entrenador";
	const config = professions[PROFESION] || professions["entrenador"];

	const citasHoy = [
		{ id: "1", nombre: "Carlos López", hora: "10:00 AM" },
		{ id: "2", nombre: "Ana Pérez", hora: "11:30 AM" },
	];

	return (
		<View style={[styles.container, { backgroundColor: config.color + "15" }]}>
			<Text style={[styles.titulo, { color: config.color }]}>Agenda de {config.labels.client}s</Text>

			<Text style={styles.subtitulo}>Citas para hoy:</Text>

			<FlatList
				data={citasHoy}
				keyExtractor={(item) => item.id}
				renderItem={({ item }) => (
					<View style={[styles.card, { borderLeftColor: config.color }]}>
						<Text style={styles.nombre}>{item.nombre}</Text>
						<Text style={styles.hora}>{item.hora}</Text>
					</View>
				)}
			/>

			<TouchableOpacity style={[styles.boton, { backgroundColor: config.color }]} onPress={() => alert("Crear nueva " + config.labels.appointment)}>
				<Text style={styles.textoBoton}>Nueva {config.labels.appointment}</Text>
			</TouchableOpacity>
		</View>
	);
};

export default HomeScreen;

const styles = StyleSheet.create({
	container: {
		flex: 1,
		padding: 20,
		paddingTop: 60,
	},
	titulo: {
		fontSize: 24,
		fontWeight: "bold",
	},
	subtitulo: {
		fontSize: 18,
		marginTop: 20,
		marginBottom: 10,
	},
	card: {
		backgroundColor: "#fff",
		padding: 15,
		borderRadius: 12,
		marginBottom: 10,
		borderLeftWidth: 5,
		elevation: 2,
	},
	nombre: {
		fontSize: 16,
		fontWeight: "bold",
	},
	hora: {
		color: "#555",
	},
	boton: {
		marginTop: 20,
		paddingVertical: 14,
		borderRadius: 12,
		alignItems: "center",
	},
	textoBoton: {
		color: "#fff",
		fontSize: 16,
		fontWeight: "600",
	},
});
