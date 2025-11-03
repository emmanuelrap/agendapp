import React, { useState } from "react";
import { View, Text, FlatList, TouchableOpacity, Modal, StyleSheet } from "react-native";
import Constants from "expo-constants";
import { professions } from "../config/professions";

const AgendaScreen = () => {
	const PROFESION = Constants.expoConfig.extra.PROFESSION?.toLowerCase() || "entrenador";
	const config = professions[PROFESION] || professions["entrenador"];

	// Datos de ejemplo de citas
	const [appointments] = useState([
		{ id: 1, date: "2025-11-02", time: "10:00 AM", name: "Carlos López" },
		{ id: 2, date: "2025-11-02", time: "12:30 PM", name: "Ana Pérez" },
		{ id: 3, date: "2025-11-03", time: "09:30 AM", name: "María González" },
	]);

	const [selectedAppointment, setSelectedAppointment] = useState(null);

	return (
		<View style={styles.container}>
			<Text style={[styles.header, { color: config.color }]}>Agenda {PROFESION.toUpperCase()}</Text>

			<FlatList
				data={appointments}
				keyExtractor={(item) => item.id.toString()}
				renderItem={({ item }) => (
					<TouchableOpacity style={styles.item} onPress={() => setSelectedAppointment(item)}>
						<Text style={styles.name}>{item.name}</Text>
						<Text style={styles.details}>
							{item.date} - {item.time}
						</Text>
					</TouchableOpacity>
				)}
			/>

			{/* Modal para ver detalles */}
			<Modal visible={!!selectedAppointment} transparent animationType='slide' onRequestClose={() => setSelectedAppointment(null)}>
				<View style={styles.modalOverlay}>
					<View style={styles.modalContent}>
						<Text style={[styles.modalTitle, { color: config.color }]}>Cita con {selectedAppointment?.name}</Text>
						<Text style={styles.modalText}>Fecha: {selectedAppointment?.date}</Text>
						<Text style={styles.modalText}>Hora: {selectedAppointment?.time}</Text>

						<TouchableOpacity style={[styles.closeButton, { backgroundColor: config.color }]} onPress={() => setSelectedAppointment(null)}>
							<Text style={styles.closeText}>Cerrar</Text>
						</TouchableOpacity>
					</View>
				</View>
			</Modal>
		</View>
	);
};

export default AgendaScreen;

const styles = StyleSheet.create({
	container: { flex: 1, padding: 20, backgroundColor: "#f5f5f5" },
	header: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
	item: {
		backgroundColor: "#fff",
		padding: 15,
		borderRadius: 12,
		marginBottom: 15,
		elevation: 2,
	},
	name: { fontSize: 16, fontWeight: "bold" },
	details: { fontSize: 14, color: "#555", marginTop: 5 },
	modalOverlay: {
		flex: 1,
		backgroundColor: "rgba(0,0,0,0.5)",
		justifyContent: "center",
		alignItems: "center",
	},
	modalContent: {
		width: "80%",
		backgroundColor: "#fff",
		borderRadius: 15,
		padding: 20,
		elevation: 5,
	},
	modalTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 15 },
	modalText: { fontSize: 16, marginBottom: 10 },
	closeButton: { paddingVertical: 10, borderRadius: 10, alignItems: "center" },
	closeText: { color: "#fff", fontWeight: "600" },
});
