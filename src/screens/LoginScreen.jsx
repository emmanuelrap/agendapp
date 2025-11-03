import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, KeyboardAvoidingView, Platform } from "react-native";
import { useAuth } from "../context/AuthContext";
import { Button } from "react-native-paper";

const LoginScreen = ({ navigation }) => {
	const { login } = useAuth();
	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");

	const handleLogin = () => {
		// if (username === "admin" && password === "1234") {
		// 	Alert.alert("¡Éxito!", "Bienvenido administrador");
		// 	navigation.replace("Home");
		// } else {
		// 	Alert.alert("Error", "Usuario o contraseña incorrectos");
		// }
	};

	return (
		<KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : undefined}>
			<View style={styles.box}>
				<Text style={styles.title}>Agenda Universal</Text>
				<Text style={styles.subtitle}>Inicia sesión como administrador</Text>

				<TextInput style={styles.input} placeholder='Usuario' placeholderTextColor='#999' value={username} onChangeText={setUsername} autoCapitalize='none' />

				<TextInput style={styles.input} placeholder='Contraseña' placeholderTextColor='#999' value={password} onChangeText={setPassword} secureTextEntry />

				<TouchableOpacity style={styles.button} onPress={login}>
					<Text style={styles.buttonText}>Ingresar</Text>
				</TouchableOpacity>

				<TouchableOpacity onPress={() => navigation.navigate("Register")}>
					<Text style={{ color: "#007bff", textDecorationLine: "underline", fontSize: 16, fontWeight: "500", marginTop: 16, textAlign: "center" }}>¿No tienes cuenta? Regístrate</Text>
				</TouchableOpacity>
			</View>
		</KeyboardAvoidingView>
	);
};

export default LoginScreen;

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#4CAF50",
		justifyContent: "center",
		alignItems: "center",
		padding: 20,
	},
	box: {
		width: "100%",
		backgroundColor: "#fff",
		borderRadius: 20,
		padding: 30,
		shadowColor: "#000",
		shadowOpacity: 0.2,
		shadowOffset: { width: 0, height: 5 },
		shadowRadius: 10,
		elevation: 10,
	},
	title: {
		fontSize: 28,
		fontWeight: "bold",
		color: "#4CAF50",
		marginBottom: 10,
		textAlign: "center",
	},
	subtitle: {
		fontSize: 16,
		color: "#555",
		marginBottom: 30,
		textAlign: "center",
	},
	input: {
		width: "100%",
		height: 50,
		borderColor: "#ddd",
		borderWidth: 1,
		borderRadius: 12,
		paddingHorizontal: 15,
		marginBottom: 20,
		fontSize: 16,
	},
	button: {
		backgroundColor: "#4CAF50",
		paddingVertical: 15,
		borderRadius: 12,
		alignItems: "center",
	},
	buttonText: {
		color: "#fff",
		fontWeight: "bold",
		fontSize: 18,
	},
});
