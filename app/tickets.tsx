import { Picker } from '@react-native-picker/picker';
import React from "react";
import { StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from "react-native";

const PRIZES_MAP = {
    g: 5,
    e: 3.5,
    v: 8
};

export default function TicketCalculator() {
    const [type, setType] = React.useState<"g" | "e" | "v">("g");
    const [enable, setEnable] = React.useState(false);
    const [amount, setAmount] = React.useState("0");
    const [values, setValues] = React.useState({
        total: 0,
        subtotal: 0,
        discount: 0,
    });

    const toggleSwitch = () => setEnable(previousState => !previousState);

    const calculate = () => {
        const prize = PRIZES_MAP[type];
        const subtotal = prize * parseInt(amount);
        const discount = enable ? subtotal * 0.15 : 0;
        const total = subtotal - discount;
        setValues({
            total,
            subtotal,
            discount
        })
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Total de entradas</Text>

            <View style={styles.card}>
                <Picker
                    selectedValue={type}
                    onValueChange={(itemValue, itemIndex) =>
                        setType(itemValue)
                    }>
                    <Picker.Item label="General" value="g" />
                    <Picker.Item label="Estudiante" value="e" />
                    <Picker.Item label="VIP" value="v" />
                </Picker>

                <Text style={styles.label}>Cantidad</Text>
                <TextInput value={amount} onChangeText={setAmount} keyboardType="numeric" style={styles.input} />

                <Text style={styles.label}>Aplica descuento Miercoles 15%</Text>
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