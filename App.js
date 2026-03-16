import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from 'react-native';

export default function App() {

  const [contador,setContador] = useState(1);
  
  function diminuirContagem(){
    if(contador > 0){
    setContador(contador - 1);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contador Truco</Text>
      <Text style={styles.counter}>{contador}</Text>

      <View style={styles.buttonRow}>
        <View style={styles.buttonWrapper}>
          <Button
            color="#28a745"
            title="Aumentar"
            onPress={() => setContador(contador + 1)}
          />
        </View>
        <View style={styles.buttonWrapper}>
          <Button
            color="#dc3545"
            title="Diminuir"
            onPress={diminuirContagem}
          />
        </View>
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 12,
  },
  counter: {
    fontSize: 68,
    fontWeight: '700',
    marginBottom: 24,
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 16,
  },
  buttonWrapper: {
    marginHorizontal: 12,
    minWidth: 120,
  },
});
