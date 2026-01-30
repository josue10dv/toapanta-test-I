import { Stack } from "expo-router";
import React from "react";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Menú" }} />
      <Stack.Screen name="billboard" options={{ title: "Cartelera" }} />
      <Stack.Screen name="tickets" options={{ title: "Entradas" }} />
      <Stack.Screen name="snacks" options={{ title: "Combos" }} />
    </Stack>
  );
}