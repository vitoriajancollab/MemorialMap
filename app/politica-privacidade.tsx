
import { router } from 'expo-router';
import { ScrollView,  Pressable,StyleSheet,Text,View,} from 'react-native';

export default function PoliticaPrivacidade() {
  return (
    <View style={styles.container}>

      {/* CABEÇALHO */}
      <View style={styles.cabecalho}>
        <Text style={styles.icone}>🛡️</Text>

        <Text style={styles.titulo}>
          Política de Privacidade
        </Text>

        <Text style={styles.subtitulo}>
          Memorial Map
        </Text>
      </View>

      {/* CONTEÚDO */}
      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={true}
      >
        <View style={styles.cartao}>

          <Text style={styles.introducao}>
            Sua privacidade é importante para nós.
            Esta política explica como o Memorial Map
            trata as informações utilizadas em sua
            plataforma.
          </Text>

          <Text style={styles.tituloSecao}>
            1. Sobre o Memorial Map
          </Text>

          <Text style={styles.texto}>
            O Memorial Map é uma plataforma criada
            para facilitar a localização de pessoas
            falecidas em cemitérios, permitindo
            consultas e o acesso a registros
            disponibilizados pelo sistema.
          </Text>

          <Text style={styles.tituloSecao}>
            2. Informações utilizadas
          </Text>

          <Text style={styles.texto}>
            O aplicativo poderá tratar informações
            relacionadas aos usuários e aos registros
            de falecidos, como nomes, datas,
            informações de localização e dados
            de acesso à plataforma.
          </Text>

          <Text style={styles.tituloSecao}>
            3. Finalidade dos dados
          </Text>

          <Text style={styles.texto}>
            As informações são utilizadas para
            permitir o funcionamento do aplicativo,
            realizar consultas, administrar registros
            e oferecer os serviços disponíveis
            no Memorial Map.
          </Text>

          <Text style={styles.tituloSecao}>
            4. Proteção das informações
          </Text>

          <Text style={styles.texto}>
            O Memorial Map deverá adotar medidas
            técnicas e administrativas para proteger
            as informações contra acessos não
            autorizados, perdas, alterações ou
            divulgação indevida.
          </Text>

          <Text style={styles.tituloSecao}>
            5. Compartilhamento de dados
          </Text>

          <Text style={styles.texto}>
            O compartilhamento de informações
            deverá ocorrer somente quando necessário
            para o funcionamento dos serviços,
            mediante autorização aplicável ou
            outra hipótese legal prevista na LGPD.
          </Text>

          <Text style={styles.tituloSecao}>
            6. Direitos dos usuários
          </Text>

          <Text style={styles.texto}>
            Os titulares poderão solicitar informações
            sobre o tratamento de seus dados,
            correções e demais direitos previstos
            na Lei Geral de Proteção de Dados
            Pessoais (Lei nº 13.709/2018).
          </Text>

          <Text style={styles.tituloSecao}>
            7. Alterações nesta política
          </Text>

          <Text style={styles.texto}>
            Esta política poderá ser atualizada
            conforme o Memorial Map evoluir.
            A versão vigente deverá estar disponível
            para consulta dos usuários.
          </Text>

          <Text style={styles.tituloSecao}>
            8. Contato
          </Text>

          <Text style={styles.texto}>
            Para dúvidas, solicitações ou questões
            relacionadas à privacidade, entre em
            contato por meio da opção Contato
            disponível no aplicativo.
          </Text>

          <Text style={styles.data}>
            Memorial Map
          </Text>

        </View>
      </ScrollView>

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
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F8',
    padding: 20,
  },

  cabecalho: {
    alignItems: 'center',
    marginTop: 35,
    marginBottom: 20,
  },

  icone: {
    fontSize: 38,
    marginBottom: 10,
  },

  titulo: {
    fontSize: 25,
    fontWeight: '800',
    color: '#243B53',
    textAlign: 'center',
  },

  subtitulo: {
    fontSize: 15,
    color: '#4A6FA5',
    marginTop: 6,
  },

  scroll: {
    flex: 1,
    width: '100%',
  },

  cartao: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 22,
    marginBottom: 15,
  },

  introducao: {
    fontSize: 15,
    color: '#243B53',
    fontWeight: '600',
    lineHeight: 24,
    marginBottom: 20,
  },

  tituloSecao: {
    fontSize: 17,
    fontWeight: '700',
    color: '#294F7D',
    marginTop: 18,
    marginBottom: 10,
  },

  texto: {
    fontSize: 14,
    color: '#667085',
    lineHeight: 23,
    textAlign: 'justify',
  },

  data: {
    fontSize: 13,
    color: '#98A2B3',
    textAlign: 'center',
    marginTop: 25,
  },

  botaoVoltar: {
    alignSelf: 'center',
    padding: 12,
    marginTop: 10,
  },

  textoVoltar: {
    fontSize: 16,
    color: '#4A6FA5',
    fontWeight: '600',
  },
});
