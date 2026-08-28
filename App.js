import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import CameraScreen from './src/components/CameraScreen';
import PreviewScreen from './src/components/PreviewScreen';

export default function App() {
  const [capturedPhoto, setCapturedPhoto] = useState(null);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      {capturedPhoto ? (
        <PreviewScreen
          photoData={capturedPhoto}
          onRetake={() => setCapturedPhoto(null)}
        />
      ) : (
        <CameraScreen
          onPhotoTaken={(data) => setCapturedPhoto(data)}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
});