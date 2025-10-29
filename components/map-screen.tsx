import * as Location from 'expo-location';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Button, Linking, Platform, StyleSheet, View } from 'react-native';
import MapView, { Callout, Marker, UrlTile } from 'react-native-maps';

export default function MapScreen() {
  const [location, setLocation] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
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

  const abrirRotaNoGoogleMaps = async (destLat: number, destLng: number) => {
    const appUrl = Platform.OS === 'ios' ? 'comgooglemaps://' : 'geo:';
    const isInstalled = await Linking.canOpenURL(appUrl);

    if (!isInstalled) {
      Alert.alert('Aviso', 'O Google Maps não está instalado no seu dispositivo.');
      return;
    }

    if (!location) {
      Alert.alert('Erro', 'Localização atual não disponível.');
      return;
    }

    const { latitude, longitude } = location;

    const url =
      Platform.OS === 'ios'
        ? `comgooglemaps://?saddr=${latitude},${longitude}&daddr=${destLat},${destLng}&directionsmode=driving`
        : `https://www.google.com/maps/dir/?api=1&origin=${latitude},${longitude}&destination=${destLat},${destLng}&travelmode=driving`;

    await Linking.openURL(url);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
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
          title="Você está aqui"
          pinColor="blue"
        />

        {pontosMG.map((ponto) => (
          <Marker
            key={ponto.id}
            coordinate={{
              latitude: ponto.latitude,
              longitude: ponto.longitude,
            }}
            title={ponto.nome}
            pinColor="red"
          >
            <Callout>
              <View style={{ width: 160,  height: 160, justifyContent: 'center' }}>
                <Button
                  title={`Ir para ${ponto.nome}`}
                  onPress={() =>
                    abrirRotaNoGoogleMaps(ponto.latitude, ponto.longitude)
                  }
                />
              </View>
            </Callout>
          </Marker>
        ))}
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
});
