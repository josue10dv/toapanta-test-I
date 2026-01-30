import MenuButton from "@/src/components/MenuButton";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function MenuScreen() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Cine Express</Text>
            <Text style={styles.subtitle}>Herramientas rápidas para taquilla y combos</Text>

            <View style={{ gap: 12, marginTop: 14 }}>
                <MenuButton
                    title="Cartelera (API + fotos)"
                    subtitle="Peliculas disponibles"
                    onPress={() => router.push("/billboard")}
                />

                <MenuButton
                    title="Total de entradas"
                    subtitle="Calculadora de total por cantidad de entradas"
                    onPress={() => router.push("/tickets")}
                />

                <MenuButton
                    title="Combo snacks"
                    subtitle="Calculadora de total por combo"
                    onPress={() => router.push("/snacks")}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16, backgroundColor: "#f6f7fb" },
    title: { fontSize: 24, fontWeight: "900" },
    subtitle: { marginTop: 4, color: "#555", fontWeight: "700" },
    note: { marginTop: 18, color: "#1976d2", fontWeight: "800" },
});