import "dotenv/config";

export default {
	expo: {
		extra: {
			JEFE: process.env.JEFE,
			PROFESSION: process.env.PROFESSION,
		},
		name: "agenda",
		slug: "agenda",
		version: "1.0.0",
		orientation: "portrait",
		icon: "./assets/icon.png",
		userInterfaceStyle: "light",
		newArchEnabled: true,
		splash: {
			image: "./assets/splash-icon.png",
			resizeMode: "contain",
			backgroundColor: "#ffffff",
		},
		ios: {
			supportsTablet: true,
		},
		android: {
			adaptiveIcon: {
				foregroundImage: "./assets/adaptive-icon.png",
				backgroundColor: "#ffffff",
			},
			edgeToEdgeEnabled: true,
		},
		web: {
			favicon: "./assets/favicon.png",
		},
	},
};
