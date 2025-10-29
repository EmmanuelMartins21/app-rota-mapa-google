import React from "react";
import { StatusBar, StyleSheet, View } from "react-native";
import MapScreen from "../../components/map-screen";

export default function HomeScreen() { 

  return (
      <>
          <StatusBar  hidden={false} /> 
          <View style={styles.container}>
              <MapScreen />
          </View>
      </>
    );
  }

  const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

