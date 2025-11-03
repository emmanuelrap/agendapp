import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, Alert, ScrollView } from "react-native";
import Constants from "expo-constants";
import { professions } from "../config/professions";

const NotesScreen = () => {
	const PROFESION = Constants.expoConfig.extra.PROFESION?.toLowerCase() || "entrenador";
	const config = professions[PROFESION] || professions["entrenador"];

	const [notes, setNotes] = useState([
		{ id: 1, title: "Reunión con cliente", content: "Revisar progreso del mes pasado" },
		{ id: 2, title: "Comprar insumos", content: "Proteínas y bandas de resistencia" },
		{ id: 3, title: "Seguir con la dieta", content: "Comer 2000 calorias y 150 de proteina" },
	]);

	const [newTitle, setNewTitle] = useState("");
	const [newContent, setNewContent] = useState("");

	const addNote = () => {
		if (!newTitle.trim() || !newContent.trim()) {
			Alert.alert("Error", "Debes completar título y contenido");
			return;
		}
		const nextId = notes.length ? notes[notes.length - 1].id + 1 : 1;
		setNotes([...notes, { id: nextId, title: newTitle, content: newContent }]);
		setNewTitle("");
		setNewContent("");
	};

	const renderItem = ({ item }) => (
		<View style={styles.noteItem}>
			<Text style={[styles.noteTitle, { color: config.color }]}>{item.title}</Text>
			<Text style={styles.noteContent}>{item.content}</Text>
		</View>
	);

	return (
		<ScrollView style={styles.container}>
			<Text style={[styles.header, { color: config.color }]}>Notas {PROFESION.toUpperCase()}</Text>

			<FlatList data={notes} keyExtractor={(item) => item.id.toString()} renderItem={renderItem} contentContainerStyle={{ paddingBottom: 150 }} />

			<View style={styles.inputContainer}>
				<TextInput style={styles.inputTitle} placeholder='Título' placeholderTextColor='#999' value={newTitle} onChangeText={setNewTitle} />
				<TextInput style={styles.inputContent} placeholder='Contenido' placeholderTextColor='#999' value={newContent} onChangeText={setNewContent} multiline />
				<TouchableOpacity style={[styles.addButton, { backgroundColor: config.color }]} onPress={addNote}>
					<Text style={styles.addButtonText}>Agregar nota</Text>
				</TouchableOpacity>
			</View>
		</ScrollView>
	);
};

export default NotesScreen;

const styles = StyleSheet.create({
	container: { flex: 1, padding: 20, backgroundColor: "#f5f5f5" },
	header: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
	noteItem: {
		backgroundColor: "#fff",
		borderRadius: 12,
		padding: 15,
		marginBottom: 15,
		elevation: 2,
	},
	noteTitle: { fontSize: 16, fontWeight: "bold" },
	noteContent: { fontSize: 14, color: "#555", marginTop: 5 },
	inputContainer: {
		position: "absolute",
		bottom: 20,
		left: 20,
		right: 20,
	},
	inputTitle: {
		height: 45,
		backgroundColor: "#fff",
		borderRadius: 12,
		paddingHorizontal: 15,
		marginBottom: 10,
		fontSize: 16,
		elevation: 2,
	},
	inputContent: {
		height: 80,
		backgroundColor: "#fff",
		borderRadius: 12,
		paddingHorizontal: 15,
		paddingVertical: 10,
		fontSize: 16,
		marginBottom: 10,
		elevation: 2,
		textAlignVertical: "top",
	},
	addButton: {
		height: 50,
		borderRadius: 12,
		justifyContent: "center",
		alignItems: "center",
		elevation: 2,
	},
	addButtonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
