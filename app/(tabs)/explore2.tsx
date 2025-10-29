import { StatusBar, StyleSheet, View } from 'react-native';
import MapView from '../../components/google-maps-view';

export default function TabThreeScreen() {
   return (
    <>
        <StatusBar  hidden={false} /> 
        <View style={styles.container}>
            <MapView />
        </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});