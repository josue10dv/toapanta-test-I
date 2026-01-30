import React from "react";
import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";


import { getMovies } from "@/src/api/moviesApi";
import MovieItem from "@/src/components/MovieItem";
import { Movie } from "@/src/types/movies";

export default function MoviesScreen() {
    const [items, setItems] = React.useState<Movie[]>([]);

    const [search, setSearch] = React.useState("");
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);

    const load = React.useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            const data = await getMovies({q: search});
            setItems(data);
        } catch (e) {
            console.log(e);
            setError("No se pudo cargar productos. Revisa internet / API.");
        } finally {
            setLoading(false);
        }
    }, [search]);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Movies (API)</Text>
            <Text style={styles.subtitle}>
                https://api.tvmaze.com/search/shows?q={search}
            </Text>

            <TextInput
                value={search}
                onChangeText={(t) => {
                    setSearch(t);
                }}
                placeholder="Buscar (obligatorio)"
                style={styles.input}
            />

            <TouchableOpacity style={styles.btn} onPress={load} activeOpacity={0.85}>
                <Text style={styles.normalText}>Buscar</Text>
            </TouchableOpacity>

            {loading ? (
                <View style={{ paddingVertical: 30 }}>
                    <ActivityIndicator />
                </View>
            ) : error ? (
                <Text style={styles.error}>{error}</Text>
            ) : (
                <>
                    <FlatList
                        data={items}
                        keyExtractor={(p) => String(p.show.id)}
                        contentContainerStyle={{ gap: 12 }}
                        renderItem={({ item }) => (
                            <MovieItem item={item} onPress={() => { }} />
                        )}
                        ListEmptyComponent={
                            <Text style={styles.muted}>No hay películas para mostrar.</Text>
                        }
                    />
                </>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16, backgroundColor: "#f6f7fb" },
    title: { fontSize: 22, fontWeight: "900" },
    subtitle: { marginTop: 4, color: "#555", fontWeight: "700" },
    input: {
        marginTop: 12,
        marginBottom: 12,
        backgroundColor: "white",
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "rgba(0,0,0,.10)",
    },
    error: { color: "#c62828", fontWeight: "800", marginTop: 12 },
    muted: { color: "#666", fontWeight: "700", paddingVertical: 14 },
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