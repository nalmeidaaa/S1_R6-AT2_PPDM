import React, { useState, useEffect } from "react";
import { View, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Location from 'expo-location';

export default function PosicaoGPSScreen() {
    const [errorMsg, setErrorMsg] = useState(null);
    const [address, setAddress] = useState(null);

    useEffect(() => {
        async function getCurrentLocation() {
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') { // granted = permitido, se não for permitido, retorna mensagem de erro
                setErrorMsg('Permissão negada para acessar a localização');
                return;
            }
            
            const tempLocation = await Location.getCurrentPositionAsync({});

            let endereco = await Location.reverseGeocodeAsync({
                latitude: tempLocation.coords.latitude,
                longitude: tempLocation.coords.longitude,
            });

            if (endereco.length > 0) {
                setAddress(endereco[0]);
            }
        }
        getCurrentLocation();
    }, []);

    // Função auxiliar para retornar "-" se o campo estiver vazio, nulo ou indefinido
    const formatValue = (campo) => {
        if (!campo) return "Campo vazio";
        const str = String(campo).trim();
        return str !== "" ? str : "Campo vazio";
    };
    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <View style={styles.header}>
                    <Text style={styles.titleScreen}>Posição Atual</Text>

                    {errorMsg ? (
                        <Text style={styles.paragraph}>{errorMsg}</Text>
                    ) : !address ? (
                        <Text style={styles.paragraph}>Aguardando...</Text>
                    ) : (
                        <View style={styles.addressContainer}>
                            <View style={styles.fieldRow}>
                                <Text style={styles.label}>Rua:</Text>
                                <Text style={styles.value}>{formatValue(address.street)}</Text>
                            </View>

                            <View style={styles.fieldRow}>
                                <Text style={styles.label}>Número:</Text>
                                <Text style={styles.value}>{formatValue(address.streetNumber)}</Text>
                            </View>

                            <View style={styles.fieldRow}>
                                <Text style={styles.label}>Bairro:</Text>
                                <Text style={styles.value}>{formatValue(address.district)}</Text>
                            </View>

                            <View style={styles.fieldRow}>
                                <Text style={styles.label}>CEP:</Text>
                                <Text style={styles.value}>{formatValue(address.postalCode)}</Text>
                            </View>

                            <View style={styles.fieldRow}>
                                <Text style={styles.label}>Cidade:</Text>
                                <Text style={styles.value}>{formatValue(address.city)}</Text>
                            </View>

                            <View style={styles.fieldRow}>
                                <Text style={styles.label}>UF:</Text>
                                <Text style={styles.value}>{formatValue(address.region)}</Text>
                            </View>
                        </View>
                    )}
                </View>
            </View>
        </SafeAreaView>
    );
}

// ─── Estilos ──────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#F6F7F8",
    },
    container: {
        flex: 1,
        backgroundColor: "#f6f6f6",
        justifyContent: "center",
        alignItems: "center",
    },
    paragraph: {
        fontSize: 18,
        textAlign: "center",
        color: "#b12727",
        marginTop: 12,
    },
    header: {
        width: "90%",
        paddingHorizontal: 16,
        paddingTop: 20,
        alignItems: "center",
    },
    titleScreen: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#1E293B",
        marginBottom: 16,
    },
    addressContainer: {
        width: "100%",
        backgroundColor: "#FFFFFF",
        borderRadius: 8,
        padding: 16,
        elevation: 2, // Sombra para Android
        shadowColor: "#000", // Sombra para iOS
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 1.41,
    },
    fieldRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingVertical: 6,
        borderBottomWidth: 1,
        borderBottomColor: "#F1F5F9",
    },
    label: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#1E293B",
    },
    value: {
        fontSize: 16,
        color: "#475569",
    },
});