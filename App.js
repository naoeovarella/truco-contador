import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from 'react-native';

export default function App() {

  const [contadorNos,setContadorNos] = useState(0);
  const [contadorEles,setContadorEles] = useState(0);
  
  function diminuirNos(){
    if(contadorNos > 0){
    setContadorNos(contadorNos - 1);
    }
  }

  function diminuirEles(){
    if(contadorEles > 0){
    setContadorEles(contadorEles - 1);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.appTitle}>Contador Truco</Text>

      <View style={styles.teamsContainer}>
        <View style={styles.teamSection}>
          <Text style={styles.teamName}>Nós</Text>
          <Text style={styles.counter}>{contadorNos}</Text>
          <View style={styles.buttonRow}>
            <View style={styles.buttonWrapper}>
              <Button
                color="#28a745"
                title="+"
                onPress={() => setContadorNos(contadorNos + 1)}
              />
            </View>
            <View style={styles.buttonWrapper}>
              <Button
                color="#dc3545"
                title="-"
                onPress={diminuirNos}
              />
            </View>
          </View>
        </View>

        <View style={styles.teamSection}>
          <Text style={styles.teamName}>Eles</Text>
          <Text style={styles.counter}>{contadorEles}</Text>
          <View style={styles.buttonRow}>
            <View style={styles.buttonWrapper}>
              <Button
                color="#28a745"
                title="+"
                onPress={() => setContadorEles(contadorEles + 1)}
              />
            </View>
            <View style={styles.buttonWrapper}>
              <Button
                color="#dc3545"
                title="-"
                onPress={diminuirEles}
              />
            </View>
          </View>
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
    justifyContent: 'flex-start',
    padding: 16,
    paddingTop: 32,
  },
  appTitle: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 32,
    color: '#333',
  },
  teamsContainer: {
    flex: 1,
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  teamSection: {
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: 12,
  },
  teamName: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 12,
    color: '#333',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 12,
  },
  counter: {
    fontSize: 56,
    fontWeight: '700',
    marginBottom: 20,
    color: '#333',
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 8,
    gap: 8,
  },
  buttonWrapper: {
    minWidth: 50,
  },
});
