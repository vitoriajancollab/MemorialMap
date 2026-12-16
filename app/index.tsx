
import { router, useLocalSearchParams } from 'expo-router';
import {Animated,ImageBackground,Pressable,StyleSheet,Text,View,} from 'react-native';
import { useEffect, useRef, useState } from 'react';

export default function BoasVindas() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;

  const [mostrarBoasVindas, setMostrarBoasVindas] = useState(false);

  // Recebe o pedido de reiniciar vindo do menu
  const { reiniciar } = useLocalSearchParams();

  useEffect(() => {
    // Reinicia a animação e esconde o conteúdo
    setMostrarBoasVindas(false);
    fadeAnim.setValue(0);
    slideAnim.setValue(40);

    // Aguarda 8 segundos mostrando somente a imagem
    const timer = setTimeout(() => {
      setMostrarBoasVindas(true);

      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),

        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]).start();
    }, 4000);

    return () => clearTimeout(timer);
  }, [reiniciar, fadeAnim, slideAnim]);

  return (
    <ImageBackground
      source={require('@/assets/images/fundo.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <View
        style={[
          styles.overlay,
          !mostrarBoasVindas && styles.overlayInicial,
        ]}
      >
        {mostrarBoasVindas && (
          <>
            <Animated.View
              style={[
                styles.conteudo,
                {
                  opacity: fadeAnim,
                  transform: [{ translateY: slideAnim }],
                },
              ]}
            >
              <Text style={styles.icone}>
                🕊️
              </Text>

              <Text style={styles.titulo}>
                MEMORIAL MAP
              </Text>

              <Text style={styles.subtitulo}>
                Encontre, lembre e homenageie.
              </Text>

              <Text style={styles.mensagem}>
                Um espaço criado para ajudar você
                a encontrar e localizar pessoas
                que fazem parte da sua história.
              </Text>

              <Pressable
                style={({ pressed }) => [
                  styles.botaoEntrar,
                  pressed && styles.botaoPressionado,
                ]}
                onPress={() => router.navigate('/escolha-email')}
              >
                <Text style={styles.textoBotao}>
                  ENTRAR
                </Text>

                <Text style={styles.seta}>
                  →
                </Text>
              </Pressable>
            </Animated.View>

            <Text style={styles.rodape}>
              Memorial Map
            </Text>
          </>
        )}
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    position: 'fixed',
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 35, 55, 0.28)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 25,
  },

  overlayInicial: {
    backgroundColor: 'transparent',
  },

  conteudo: {
    width: '90%',
    maxWidth: 480,
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    borderRadius: 25,
    padding: 22,
    alignItems: 'center',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.18,
    shadowRadius: 10,

    elevation: 6,
  },

  icone: {
    fontSize: 42,
    marginBottom: 12,
  },

  titulo: {
    fontSize: 30,
    fontWeight: '800',
    color: '#243b53',
    textAlign: 'center',
    letterSpacing: 1,
  },

  subtitulo: {
    fontSize: 17,
    color: '#4a6fa5',
    fontWeight: '600',
    marginTop: 8,
    textAlign: 'center',
  },

  mensagem: {
    fontSize: 15,
    lineHeight: 23,
    color: '#667085',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 25,
  },

  botaoEntrar: {
    width: '100%',
    height: 52,
    backgroundColor: '#294f7d',
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.15,
    shadowRadius: 5,

    elevation: 4,
  },

  botaoPressionado: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },

  textoBotao: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 1,
  },

  seta: {
    color: '#ffffff',
    fontSize: 22,
    marginLeft: 10,
  },

  rodape: {
    position: 'absolute',
    bottom: 18,
    color: '#ffffff',
    fontSize: 12,
    opacity: 0.8,
  },
});
