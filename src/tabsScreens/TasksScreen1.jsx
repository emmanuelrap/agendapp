import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList, TextInput, Alert } from "react-native";
import Constants from "expo-constants";
import { professions } from "../config/professions";

const TaskScreen1 = () => {
	const PROFESION = Constants.expoConfig.extra.PROFESSION?.toLowerCase() || "entrenador";
	const config = professions[PROFESION] || professions["entrenador"];

	// Estado de tareas
	const [tasks, setTasks] = useState([
		{ id: 1, title: "Preparar plan de entrenamiento", done: true },
		{ id: 2, title: "Revisar agenda de hoy", done: false },
		{ id: 3, title: "Avanzar con el Proyecto de la agenda", done: false },
	]);

	const [newTask, setNewTask] = useState("");

	// Marcar tarea como completada
	const toggleTask = (id) => {
		setTasks(tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task)));
	};

	// Agregar nueva tarea
	const addTask = () => {
		if (!newTask.trim()) {
			Alert.alert("Error", "Escribe una tarea antes de agregar");
			return;
		}
		const nextId = tasks.length ? tasks[tasks.length - 1].id + 1 : 1;
		setTasks([...tasks, { id: nextId, title: newTask, done: false }]);
		setNewTask("");
	};

	return (
		<View style={styles.container}>
			<Text style={[styles.header, { color: config.color }]}>Tareas {PROFESION.toUpperCase()}</Text>

			<FlatList
				data={tasks}
				keyExtractor={(item) => item.id.toString()}
				renderItem={({ item }) => (
					<TouchableOpacity style={[styles.taskItem, item.done && { backgroundColor: "#e0e0e0" }]} onPress={() => toggleTask(item.id)}>
						<Text style={[styles.taskText, item.done && { textDecorationLine: "line-through", color: "#555" }]}>{item.title}</Text>
					</TouchableOpacity>
				)}
				contentContainerStyle={{ paddingBottom: 100 }}
			/>

			<View style={styles.inputContainer}>
				<TextInput style={styles.input} placeholder='Nueva tarea...' placeholderTextColor='#999' value={newTask} onChangeText={setNewTask} />
				<TouchableOpacity style={[styles.addButton, { backgroundColor: config.color }]} onPress={addTask}>
					<Text style={styles.addButtonText}>Agregar</Text>
				</TouchableOpacity>
			</View>
		</View>
	);
};

export default TaskScreen1;

const styles = StyleSheet.create({
	container: { flex: 1, padding: 20, backgroundColor: "#f5f5f5" },
	header: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
	taskItem: {
		backgroundColor: "#fff",
		padding: 15,
		borderRadius: 12,
		marginBottom: 10,
		elevation: 2,
	},
	taskText: { fontSize: 16 },
	inputContainer: {
		position: "absolute",
		bottom: 20,
		left: 20,
		right: 20,
		flexDirection: "row",
		alignItems: "center",
	},
	input: {
		flex: 1,
		height: 50,
		backgroundColor: "#fff",
		borderRadius: 12,
		paddingHorizontal: 15,
		fontSize: 16,
		elevation: 2,
	},
	addButton: {
		marginLeft: 10,
		paddingHorizontal: 20,
		height: 50,
		borderRadius: 12,
		justifyContent: "center",
		alignItems: "center",
	},
	addButtonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
