import * as Location from 'expo-location';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Button,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import MapView, { Marker, UrlTile } from 'react-native-maps';
import { WebView } from 'react-native-webview';

export default function App() {
  const [location, setLocation] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDestination, setSelectedDestination] = useState<{
    latitude: number;
    longitude: number;
    nome: string;
  } | null>(null);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permissão negada', 'Não foi possível acessar sua localização.');
        return;
      }

      const loc = await Location.getCurrentPositionAsync({});
      setLocation(loc.coords);
      setLoading(false);
    })();
  }, []);

  // Pontos em Minas Gerais
  const pontosMG = [
    { id: 1, nome: 'Belo Horizonte', latitude: -19.9167, longitude: -43.9345 },
    { id: 2, nome: 'Uberlândia', latitude: -18.9186, longitude: -48.2772 },
    { id: 3, nome: 'Juiz de Fora', latitude: -21.7595, longitude: -43.3398 },
    { id: 4, nome: 'Montes Claros', latitude: -16.735, longitude: -43.8617 },
  ];

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  // WebView interno com rota
  if (selectedDestination && location) {
    const mapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${location.latitude},${location.longitude}&destination=${selectedDestination.latitude},${selectedDestination.longitude}&travelmode=driving`;

    return (
      <View style={{ flex: 1 }}>
        <WebView
          source={{ uri: mapsUrl }}
          startInLoadingState
          renderLoading={() => (
            <View style={styles.center}>
              <ActivityIndicator size="large" color="#4285F4" />
            </View>
          )}
        />
        <View style={styles.backButton}>
          <Button title="Voltar ao mapa" onPress={() => setSelectedDestination(null)} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        style={StyleSheet.absoluteFillObject}
        region={{
          latitude: location.latitude,
          longitude: location.longitude,
          latitudeDelta: 5,
          longitudeDelta: 5,
        }}
      >
        <UrlTile
          urlTemplate="https://a.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
          maximumZ={19}
        />

        <Marker
          coordinate={{
            latitude: location.latitude,
            longitude: location.longitude,
          }}
          pinColor="blue"
        />

        {pontosMG.map((ponto) => (
            <Marker
                key={ponto.id}
                coordinate={{
                latitude: ponto.latitude,
                longitude: ponto.longitude,
                }}
                pinColor="red"
                onPress={() => setSelectedDestination({
                latitude: ponto.latitude,
                longitude: ponto.longitude,
                nome: ponto.nome
                })}
            />
        ))}

        {selectedDestination && (
        <View style={styles.floatingButton}>
            <TouchableOpacity
            onPress={() => {}}
            style={styles.calloutButton}
            >
            <Text style={styles.calloutText}>Ir para {selectedDestination.nome}</Text>
            </TouchableOpacity>
            <Button title="Cancelar" onPress={() => setSelectedDestination(null)} />
        </View>
        )}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  floatingButton: {
  position: 'absolute',
  bottom: 50,
  alignSelf: 'center',
  backgroundColor: 'white',
  padding: 10,
  borderRadius: 8,
  elevation: 5,
  alignItems: 'center',
},

  backButton: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 4,
  },
  calloutContainer: {
    padding: 10,
    backgroundColor: 'white',
    borderRadius: 8,
    minWidth: 160,
    maxWidth: 220,
    alignItems: 'center',
  },
  calloutButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 6,
    alignItems: 'center',
  },
  calloutText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
