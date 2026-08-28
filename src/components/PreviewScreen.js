import React from 'react';
import { View, Text, ImageBackground, StyleSheet, TouchableOpacity } from 'react-native';

export default function PreviewScreen({ photoData, onRetake }) {
  const { uri, location, address } = photoData;

  return (
    <View style={styles.container}>
      <ImageBackground source={{ uri }} style={styles.image}>
        <View style={styles.overlay}>
          <Text style={styles.title}>Localização Registrada</Text>
          {location ? (
            <Text style={styles.text}>
              Coordenadas: {location.latitude.toFixed(6)}, {location.longitude.toFixed(6)}
            </Text>
          ) : (
            <Text style={styles.text}>Coordenadas: Não registradas</Text>
          )}
          {address ? <Text style={styles.text}>Endereço: {address}</Text> : null}
        </View>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.button} onPress={onRetake}>
            <Text style={styles.buttonText}>Tirar Nova Foto</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  image: { flex: 1, justifyContent: 'space-between' },
  overlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    padding: 16,
    margin: 20,
    marginTop: 50,
    borderRadius: 10,
  },
  title: { color: '#00E676', fontSize: 16, fontWeight: 'bold', marginBottom: 6 },
  text: { color: '#FFF', fontSize: 14, marginVertical: 2 },
  footer: { alignItems: 'center', marginBottom: 30 },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
  },
  buttonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
});