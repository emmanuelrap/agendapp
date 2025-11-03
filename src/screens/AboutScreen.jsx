import React from "react";
import { View, StyleSheet, Linking, ScrollView } from "react-native";
import { Text, Button, Card, Avatar } from "react-native-paper";

export default function AboutScreen() {
	return (
		<ScrollView contentContainerStyle={styles.container}>
			<Card style={styles.card}>
				<Card.Title title='Agenda Universal 🗓️' subtitle='Tu asistente profesional' left={(props) => <Avatar.Icon {...props} icon='calendar' />} />
				<Card.Content>
					<Text style={styles.text}>Agenda Universal es una aplicación diseñada para ayudarte a organizar tus citas, clientes y tareas, sin importar tu profesión.</Text>
					<Text style={[styles.text, { marginTop: 10 }]}>Ideal para psicólogos, mecánicos, entrenadores, doctores y cualquier persona que necesite gestionar su tiempo con eficiencia.</Text>
				</Card.Content>
			</Card>

			<Card style={styles.card}>
				<Card.Title title='Desarrollador' />
				<Card.Content>
					<Text style={styles.text}>👨‍💻 Carlos Emmanuel Zambrano</Text>
					<Text style={styles.text}>💪 Apasionado por el código, el gimnasio y la buena alimentación.</Text>
				</Card.Content>
				<Card.Actions>
					<Button onPress={() => Linking.openURL("https://github.com/tuusuario")}>GitHub</Button>
					<Button onPress={() => Linking.openURL("mailto:tuemail@ejemplo.com")}>Contacto</Button>
				</Card.Actions>
			</Card>

			<Text style={styles.version}>Versión 1.0.0</Text>
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	container: {
		padding: 20,
		backgroundColor: "#fff",
	},
	card: {
		marginBottom: 20,
		borderRadius: 16,
		elevation: 4,
	},
	text: {
		fontSize: 16,
		color: "#333",
		lineHeight: 22,
	},
	version: {
		textAlign: "center",
		color: "#888",
		marginTop: 10,
	},
});
