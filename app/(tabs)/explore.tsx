import { StatusBar, StyleSheet, View } from 'react-native';
import RouteMapScreen from '../../components/route-map-screen';

export default function TabTwoScreen() {

  return (
      <>
          <StatusBar  hidden={false} /> 
          <View style={styles.container}>
              <RouteMapScreen />
          </View>
      </>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

