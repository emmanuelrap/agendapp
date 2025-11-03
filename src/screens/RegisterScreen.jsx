import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function RegisterScreen({ navigation }) {
	const [form, setForm] = useState({
		nombre: "",
		email: "",
		password: "",
	});

	const handleChange = (key, value) => {
		setForm({ ...form, [key]: value });
	};

	const handleRegister = () => {
		if (!form.email || !form.password || !form.nombre) {
			alert("Por favor completa todos los campos");
			return;
		}

		// Aquí podrías hacer una llamada a tu API o contexto de autenticación
		console.log("Usuario registrado:", form);

		// Reemplaza la pantalla actual por el Login
		//navigation.replace("Login");

		//Da hacia atras, es mejor por que no me pone la flecha de back en el titulo
		navigation.goBack();
	};

	return (
		<View style={styles.container}>
			<Text style={styles.title}>Registro</Text>

			<TextInput placeholder='Nombre completo' style={styles.input} value={form.nombre} onChangeText={(text) => handleChange("nombre", text)} />

			<TextInput placeholder='Correo electrónico' style={styles.input} keyboardType='email-address' autoCapitalize='none' value={form.email} onChangeText={(text) => handleChange("email", text)} />

			<TextInput placeholder='Contraseña' style={styles.input} secureTextEntry value={form.password} onChangeText={(text) => handleChange("password", text)} />

			<View style={{ marginVertical: 10, width: "100%" }}>
				<Button title='Registrarse' onPress={handleRegister} />
			</View>

			<View style={{ marginTop: 20 }}>
				<Button title='¿Ya tienes cuenta? Volver al login' color='gray' onPress={() => navigation.goBack()} />
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
	title: { fontSize: 24, fontWeight: "bold", marginBottom: 30 },
	input: {
		width: "100%",
		height: 45,
		borderColor: "#ccc",
		borderWidth: 1,
		borderRadius: 8,
		paddingHorizontal: 10,
		marginBottom: 15,
		fontSize: 16,
	},
});
