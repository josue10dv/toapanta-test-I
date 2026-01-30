import React from "react";
import { StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from "react-native";

const PRIZES_MAP = {
    p: 2.5,
    b: 1.75,
    n: 3
};

export default function SnacksCalculator() {
    const [enable, setEnable] = React.useState(false);
    const [pAmount, setPAmount] = React.useState("0");
    const [bAmount, setBAmount] = React.useState("0");
    const [nAmount, setNAmount] = React.useState("0");
    const [values, setValues] = React.useState({
        total: 0,
        subtotal: 0,
        discount: 0,
    });

    const toggleSwitch = () => setEnable(previousState => !previousState);

    const calculate = () => {
        const subtotal = (parseInt(pAmount) * PRIZES_MAP["p"]) + (parseInt(bAmount) * PRIZES_MAP["b"]) + (parseInt(nAmount) * PRIZES_MAP["n"]);
        const discount = enable ? subtotal * 0.1 : 0;
        const total = subtotal - discount;
        setValues({
            total,
            subtotal,
            discount
        })
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Total del combo</Text>

            <View style={styles.card}>
                <Text style={styles.label}>Pop Corn</Text>
                <TextInput value={pAmount} onChangeText={setPAmount} keyboardType="numeric" style={styles.input} />

                <Text style={styles.label}>Bebida</Text>
                <TextInput value={bAmount} onChangeText={setBAmount} keyboardType="numeric" style={styles.input} />

                <Text style={styles.label}>Bebida</Text>
                <TextInput value={nAmount} onChangeText={setNAmount} keyboardType="numeric" style={styles.input} />

                <Text style={styles.label}>Aplica descuento cliente frecuente 10%</Text>
                <Switch
                    trackColor={{ false: '#767577', true: '#81b0ff' }}
                    thumbColor={enable ? '#f5dd4b' : '#f4f3f4'}
                    ios_backgroundColor="#3e3e3e"
                    onValueChange={toggleSwitch}
                    value={enable}
                />

                <TouchableOpacity style={styles.btn} onPress={calculate} activeOpacity={0.85}>
                    <Text style={styles.normalText}>Calcular</Text>
                </TouchableOpacity>

            </View>

            <View style={styles.card}>
                <Text style={styles.total}>Subtotal: {values.subtotal}</Text>
                <Text style={styles.muted}>Descuento: {values.discount}</Text>
                <Text style={styles.muted}>Total: {values.total}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16, backgroundColor: "#f6f7fb" },
    title: { fontSize: 22, fontWeight: "900" },
    subtitle: { marginTop: 4, color: "#555", fontWeight: "700" },
    card: {
        backgroundColor: "white",
        padding: 14,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "rgba(0,0,0,.10)",
        marginTop: 12,
    },
    label: { marginTop: 8, color: "#666", fontWeight: "800" },
    input: {
        marginTop: 6,
        backgroundColor: "#fff",
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "rgba(0,0,0,.10)",
    },
    total: { fontWeight: "900", fontSize: 20 },
    muted: { color: "#666", fontWeight: "700", marginTop: 6 },
    btn: {
        backgroundColor: "white",
        padding: 14,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "rgba(0,0,0,.10)",
        marginBottom: 5
    },
    normalText: { fontSize: 15, fontWeight: "600" }
});