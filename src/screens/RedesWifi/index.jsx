import React, { use, useState, useEffect } from "react";
import { View, StyleSheet, TouchableOpacity, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Network from 'expo-network'

export default function RedesScreen() {
    const [info, setInfo] = useState(null);
    const [loading, setloading] = useState(true);
    const [errorMsg, seterrorMsg] = useState(null);

    useEffect

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <Text>Tela carregada!</Text>
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({

    // Ocupa toda a tela disponível e define cor de fundo cinza-claro padrão do app
    safeArea: {
        flex: 1,               // Expande para preencher toda a área segura da tela
        backgroundColor: "#F6F7F8", // Cinza-claro: cor de fundo padrão do app
    },


    // Container principal da tela com padding lateral e espaçamento superior
    container: {
        flex: 1,               // Preenche toda a SafeAreaView
        paddingHorizontal: 20, // Margem interna lateral de 20px (esquerda e direita)
        paddingTop: 48,        // Espaço superior generoso para o cabeçalho respirar
    }

});