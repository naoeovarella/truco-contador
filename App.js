import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Button } from 'react-native';

export default function App() {

  const [contadorNos,setContadorNos] = useState(0);
  const [contadorEles,setContadorEles] = useState(0);
  const [vitoriasNos, setVitoriasNos] = useState(0);
  const [vitoriasEles, setVitoriasEles] = useState(0);

  function reiniciarPartida() {
    setContadorNos(0);
    setContadorEles(0);
  }

  function novoJogo() {
    setContadorNos(0);
    setContadorEles(0);
    setVitoriasNos(0);
    setVitoriasEles(0);
  }
  
  function aumentarNosComLimite(pontos) {
    const novoValor = contadorNos + pontos;
    if (novoValor >= 12) {
      setContadorNos(12);
      setVitoriasNos(vitoriasNos + 1);
      setTimeout(() => {
        setContadorNos(0);
        setContadorEles(0);
      }, 500);
    } else {
      setContadorNos(novoValor);
    }
  }

  function aumentarElesComLimite(pontos) {
    const novoValor = contadorEles + pontos;
    if (novoValor >= 12) {
      setContadorEles(12);
      setVitoriasEles(vitoriasEles + 1);
      setTimeout(() => {
        setContadorNos(0);
        setContadorEles(0);
      }, 500);
    } else {
      setContadorEles(novoValor);
    }
  }

  function aumentarNosUnitario() {
    if (contadorNos < 12) {
      const novoValor = contadorNos + 1;
      if (novoValor === 12) {
        setContadorNos(12);
        setVitoriasNos(vitoriasNos + 1);
        setTimeout(() => {
          setContadorNos(0);
          setContadorEles(0);
        }, 500);
      } else {
        setContadorNos(novoValor);
      }
    }
  }

  function aumentarElesUnitario() {
    if (contadorEles < 12) {
      const novoValor = contadorEles + 1;
      if (novoValor === 12) {
        setContadorEles(12);
        setVitoriasEles(vitoriasEles + 1);
        setTimeout(() => {
          setContadorNos(0);
          setContadorEles(0);
        }, 500);
      } else {
        setContadorEles(novoValor);
      }
    }
  }
  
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
          <Text style={styles.winText}>Ganhou {vitoriasNos}</Text>
          <View style={styles.buttonRow}>
            <View style={styles.buttonWrapper}>
              <Button
                color="#28a745"
                title="+"
                onPress={aumentarNosUnitario}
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

          <View style={styles.betsGrid}>
            <TouchableOpacity 
              style={[styles.betButton, { backgroundColor: '#1a8a7c' }]}
              onPress={() => aumentarNosComLimite(3)}
            >
              <Text style={styles.betButtonText}>TRUCO</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.betButton, { backgroundColor: '#003d82' }]}
              onPress={() => aumentarNosComLimite(6)}
            >
              <Text style={styles.betButtonText}>SEISSS</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.betButton, { backgroundColor: '#6b2d7d' }]}
              onPress={() => aumentarNosComLimite(9)}
            >
              <Text style={styles.betButtonText}>NOVEEE</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.betButton, { backgroundColor: '#8b3a3a' }]}
              onPress={() => aumentarNosComLimite(12)}
            >
              <Text style={styles.betButtonText}>DOZI</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.teamSection}>
          <Text style={styles.teamName}>Eles</Text>
          <Text style={styles.counter}>{contadorEles}</Text>
          <Text style={styles.winText}>Ganhou {vitoriasEles}</Text>
          <View style={styles.buttonRow}>
            <View style={styles.buttonWrapper}>
              <Button
                color="#28a745"
                title="+"
                onPress={aumentarElesUnitario}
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

          <View style={styles.betsGrid}>
            <TouchableOpacity 
              style={[styles.betButton, { backgroundColor: '#1a8a7c' }]}
              onPress={() => aumentarElesComLimite(3)}
            >
              <Text style={styles.betButtonText}>TRUCO</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.betButton, { backgroundColor: '#003d82' }]}
              onPress={() => aumentarElesComLimite(6)}
            >
              <Text style={styles.betButtonText}>SEISSS</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.betButton, { backgroundColor: '#6b2d7d' }]}
              onPress={() => aumentarElesComLimite(9)}
            >
              <Text style={styles.betButtonText}>NOVEEE</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.betButton, { backgroundColor: '#8b3a3a' }]}
              onPress={() => aumentarElesComLimite(12)}
            >
              <Text style={styles.betButtonText}>DOZI</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={styles.footerButtons}>
        <TouchableOpacity style={[styles.footerButton, { backgroundColor: '#2b2b2b' }]} onPress={reiniciarPartida}>
          <Text style={styles.footerButtonText}>REINICIAR</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.footerButton, { backgroundColor: '#111111' }]} onPress={novoJogo}>
          <Text style={styles.footerButtonText}>NOVO JOGO</Text>
        </TouchableOpacity>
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
    marginBottom: 4,
    color: '#333',
  },
  winText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#555',
    marginBottom: 16,
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 8,
    gap: 8,
  },
  buttonWrapper: {
    minWidth: 50,
  },
  betsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 16,
    gap: 8,
    width: '100%',
  },
  betButton: {
    width: '48%',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  betButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
  betPoints: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    marginTop: 2,
  },
  footerButtons: {
    width: '100%',
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: 24,
    gap: 12,
  },
  footerButton: {
    width: '80%',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
