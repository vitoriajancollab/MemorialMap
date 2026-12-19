
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export default function LoginAdmin() {
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);

  function entrar() {
    if (!usuario.trim() || !senha.trim()) {
      Alert.alert(
        'Atenção',
        'Preencha o usuário e a senha.'
      );
      return;
    }

    // Navegação provisória.
    // A validação segura será feita pelo backend.
    router.replace('/admin');
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollConteudo}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.cartao}>
          {/* LOGO */}
          <Text style={styles.icone}>
            🕊️
          </Text>

          {/* CABEÇALHO */}
          <Text style={styles.titulo}>
            MEMORIAL MAP
          </Text>

          <Text style={styles.subtitulo}>
            Área Administrativa
          </Text>

          <Text style={styles.mensagem}>
            Entre com suas credenciais
            para acessar o sistema.
          </Text>

          {/* USUÁRIO */}
          <View style={styles.campoContainer}>
            <Text style={styles.label}>
              Nome de usuário
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Digite seu usuário"
              placeholderTextColor="#98A2B3"
              value={usuario}
              onChangeText={setUsuario}
              autoCapitalize="none"
              returnKeyType="next"
            />
          </View>

          {/* SENHA */}
          <View style={styles.campoContainer}>
            <Text style={styles.label}>
              Senha
            </Text>

            <View style={styles.senhaContainer}>
              <TextInput
                style={styles.inputSenha}
                placeholder="Digite sua senha"
                placeholderTextColor="#98A2B3"
                value={senha}
                onChangeText={setSenha}
                secureTextEntry={!mostrarSenha}
                returnKeyType="done"
                onSubmitEditing={entrar}
              />

              <Pressable
                onPress={() => setMostrarSenha(!mostrarSenha)}
                style={styles.botaoMostrar}
              >
                <Text style={styles.textoMostrar}>
                  {mostrarSenha ? 'Ocultar' : 'Mostrar'}
                </Text>
              </Pressable>
            </View>
          </View>

          {/* ENTRAR */}
          <Pressable
            style={({ pressed }) => [
              styles.botaoEntrar,
              pressed && styles.botaoPressionado,
            ]}
            onPress={entrar}
          >
            <Text style={styles.textoEntrar}>
              ENTRAR
            </Text>
          </Pressable>

          {/* VOLTAR */}
          <Pressable
            style={styles.botaoVoltar}
            onPress={() => router.back()}
          >
            <Text style={styles.textoVoltar}>
              ← Voltar
            </Text>
          </Pressable>
        </View>

        {/* RODAPÉ */}
        <Text style={styles.rodape}>
          Memorial Map • Área Restrita
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
   flex: 1,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
  },

  scrollConteudo: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },

  cartao: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 25,
    alignItems: 'center',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.12,
    shadowRadius: 10,

    elevation: 5,
  },

  icone: {
    fontSize: 42,
    marginBottom: 10,
  },

  titulo: {
    fontSize: 25,
    fontWeight: '800',
    color: '#243B53',
    letterSpacing: 1,
    textAlign: 'center',
  },

  subtitulo: {
    fontSize: 19,
    fontWeight: '600',
    color: '#4A6FA5',
    marginTop: 8,
  },

  mensagem: {
    fontSize: 14,
    color: '#667085',
    textAlign: 'center',
    lineHeight: 21,
    marginTop: 15,
    marginBottom: 25,
  },

  campoContainer: {
    width: '100%',
    marginBottom: 18,
  },

  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#243B53',
    marginBottom: 8,
  },

  input: {
    width: '100%',
    height: 52,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#D0D5DD',
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 15,
    color: '#243B53',
  },

  senhaContainer: {
    width: '100%',
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#D0D5DD',
    borderRadius: 12,
  },

  inputSenha: {
    flex: 1,
    height: '100%',
    paddingHorizontal: 15,
    fontSize: 15,
    color: '#243B53',
  },

  botaoMostrar: {
    paddingHorizontal: 12,
  },

  textoMostrar: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4A6FA5',
    padding: 12,
  },

  botaoEntrar: {
    width: '100%',
    height: 52,
    backgroundColor: '#294F7D',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },

  botaoPressionado: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },

  textoEntrar: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 1,
  },

  botaoVoltar: {
    marginTop: 20,
    padding: 10,
  },

  textoVoltar: {
    fontSize: 15,
    color: '#4A6FA5',
    fontWeight: '600',
  },

  rodape: {
    fontSize: 12,
    color: '#98A2B3',
    marginTop: 20,
    marginBottom: 5,
  },
});
