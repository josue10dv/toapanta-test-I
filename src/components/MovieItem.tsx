import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Movie } from "../types/movies";

export default function MovieItem(props: {
    item: Movie;
    onPress: () => void;
}) {
    const { item, onPress } = props;
    return (
        <TouchableOpacity onPress={onPress} style={styles.card} activeOpacity={0.85}>
            <Image
                source={{
                    uri: item.show.image ? item.show.image.medium || item.show.image.original : "https://via.placeholder.com/120x120?text=No+Image",
                }}
                style={styles.img}
            />

            <View style={{ flex: 1 }}>
                <Text style={styles.title} numberOfLines={1}>{item.show.name}</Text>

                <View style={styles.row}>
                    <Text style={styles.label}>Rating: {(item.show.rating ? item.show.rating.average : null) ?? 'ND'}</Text>
                </View>
                <View style={styles.row}>
                    <Text style={styles.label}>Géneros: {(item.show.genres ? item.show.genres.join(',') : null) ?? 'ND'}</Text>
                </View>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: "row",
        gap: 12,
        padding: 12,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "rgba(0,0,0,.10)",
        backgroundColor: "white",
    },
    img: { width: 74, height: 74, borderRadius: 12, backgroundColor: "#eee" },
    title: { fontWeight: "900", fontSize: 16 },
    meta: { color: "#666", marginTop: 2 },
    row: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 8 },
    label: { fontWeight: "900", fontSize: 16 },
});