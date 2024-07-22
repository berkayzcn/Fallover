import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import GenderSelection from '../Components/genderInput';

const App = () => {
  return (
    <SafeAreaView style={styles.container}>
      <GenderSelection />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  genderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
});

export default App;