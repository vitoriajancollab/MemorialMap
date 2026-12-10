import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {Pressable,ScrollView,StyleSheet,Text,TextInput,View,} from 'react-native';
import { API_URL } from '../constants/Api';
import * as ImagePicker from 'expo-image-picker';
import { Image } from 'react-native';

export default function Cadastro() {
  const [nome, setNome] = useState('');
  const [dataNascimento, setDataNascimento] = useState('');
  const [dataFalecimento, setDataFalecimento] = useState('');
  const [cemiterio, setCemiterio] = useState('');
  const [quadra, setQuadra] = useState('');
  const [lote, setLote] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [falecidos, setFalecidos] = useState<any[]>([]);
  const [idEditando, setIdEditando] = useState<number | null>(null);
  const [mostrarRegistros, setMostrarRegistros] = useState(false);
  const [mostrarSucesso, setMostrarSucesso] = useState(false);
  const [mostrarAviso, setMostrarAviso] = useState(false);
  const [tituloAviso, setTituloAviso] = useState('');
  const [mensagemAviso, setMensagemAviso] = useState('');
  const [iconeAviso, setIconeAviso] = useState('🔔');
  const [fotoTumulo, setFotoTumulo] = useState<string | null>(null);

  function mostrarMensagem(
  titulo: string,
  mensagem: string,
  icone: string = '🔔'
) {
  setTituloAviso(titulo);
  setMensagemAviso(mensagem);
  setIconeAviso(icone);
  setMostrarAviso(true);
}

async function escolherFoto() {
  const resultado = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsEditing: true,
    aspect: [4, 3],
    quality: 0.7,
  });

  if (!resultado.canceled) {
    setFotoTumulo(resultado.assets[0].uri);
  }
}
  async function carregarFalecidos() {
    try {
      const resposta = await fetch(`${API_URL}/falecidos`);

      const dados = await resposta.json();

      setFalecidos(dados);
    } catch (erro) {
      console.error('Erro ao carregar falecidos:', erro);
    }
  }

  useEffect(() => {
    carregarFalecidos();
  }, []);

  // A API retorna registros com casos mistos (Nome/nome, Id/id...), então lemos os dois formatos
  function campo(registro: any, chave: string) {
    if (!registro) return undefined;
    const chaveMinuscula = chave.charAt(0).toLowerCase() + chave.slice(1);
    return registro[chave] ?? registro[chaveMinuscula];
  }

  // A API pode gravar a data como dd/mm/yyyy ou como timestamp em milissegundos (ex: "957484800000.0")
  function formatarData(data: any) {
    if (!data) return '';

    const texto = String(data).trim();

    if (/^\d{2}\/\d{2}\/\d{4}$/.test(texto)) return texto;

    const dataObj = /^\d+(\.\d+)?$/.test(texto)
      ? new Date(Number(texto))
      : new Date(texto);

    return isNaN(dataObj.getTime()) ? '' : dataObj.toLocaleDateString('pt-BR');
  }

  async function excluirFalecido(id: number) {
    try {
      const resposta = await fetch(
        `https://api-hazel-nine-14.vercel.app/falecidos/${id}`,
        {
          method: 'DELETE',
        }
      );

      const dados = await resposta.json();

      if (!resposta.ok) {
       mostrarMensagem(
         'Atenção',
        dados.erro || 'Erro ao excluir falecido.',
        '⚠️'
        );
        return;
      }

      mostrarMensagem(
       'Sucesso!',
       'Falecido excluído com sucesso.',
       '✅'
      );

      carregarFalecidos();
    } catch (erro) {
      console.error(erro);
      mostrarMensagem(
     'Erro de conexão',
     'Não foi possível conectar com a API.',
     '⚠️'
     );
    }
  }

  function editarFalecido(falecido: any) {
    mostrarMensagem(
  'Editando registro',
  `Você está editando o registro de ${campo(falecido, 'Nome')}.`,
  '✏️'
   );
    setIdEditando(campo(falecido, 'Id'));
    setNome(campo(falecido, 'Nome'));
    setCemiterio(campo(falecido, 'Cemiterio'));
    setQuadra(campo(falecido, 'Quadra'));
    setLote(campo(falecido, 'Lote'));
    setLatitude(String(campo(falecido, 'Latitude') ?? ''));
    setLongitude(String(campo(falecido, 'Longitude') ?? ''));

    setDataNascimento(formatarData(campo(falecido, 'DataNascimento')));

    setDataFalecimento(formatarData(campo(falecido, 'DataFalecimento')));
  }

  // A API grava a data como string; se enviarmos em formato ISO ela vira timestamp, então mantemos dd/mm/yyyy
  function converterDataParaAPI(data: string) {
    if (!data) return null;

    const partes = data.trim().split(/[\/-]/);

    if (partes.length === 3) {
      const [dia, mes, ano] = partes;

      if (dia && mes && ano && ano.length === 4) {
        return `${dia.padStart(2, '0')}/${mes.padStart(2, '0')}/${ano}`;
      }
    }

    return null;
  }

  async function salvarEdicao() {
    if (idEditando === null) {
      return;
    }

    try {
      const resposta = await fetch(
        `https://api-hazel-nine-14.vercel.app/falecidos/${idEditando}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            Nome: nome,
            DataNascimento: converterDataParaAPI(dataNascimento),
            DataFalecimento: converterDataParaAPI(dataFalecimento),
            Cemiterio: cemiterio || null,
            Quadra: quadra || null,
            Lote: lote || null,
            Latitude: latitude
              ? Number(latitude.replace(',', '.'))
              : null,
            Longitude: longitude
              ? Number(longitude.replace(',', '.'))
              : null,
          }),
        }
      );

      const dados = await resposta.json();

      if (!resposta.ok) {
       mostrarMensagem(
  'Atenção',
  dados.erro || 'Erro ao editar falecido.',
  '⚠️'
);
        return;
      }

      setMostrarSucesso(true);

      setIdEditando(null);

      setNome('');
      setDataNascimento('');
      setDataFalecimento('');
      setCemiterio('');
      setQuadra('');
      setLote('');
      setLatitude('');
      setLongitude('');

      carregarFalecidos();
    } catch (erro) {
      console.error(erro);
      mostrarMensagem(
  'Erro de conexão',
  'Não foi possível conectar com a API.',
  '⚠️'
);
    }
  }

  async function cadastrar() {
    console.log('INICIOU O CADASTRO');

    try {
      const obj = new Object({
        Nome: nome,
        DataNascimento: converterDataParaAPI(dataNascimento),
        DataFalecimento: converterDataParaAPI(dataFalecimento),
        Cemiterio: cemiterio || null,
        Quadra: quadra || null,
        Lote: lote || null,
        Latitude: latitude ? Number(latitude.replace(',', '.')) : null,
        Longitude: longitude ? Number(longitude.replace(',', '.')) : null,
      });
      const resposta = await fetch(
        'https://api-hazel-nine-14.vercel.app/falecidos',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(obj),
        }
      );

      console.log('RESPOSTA DA API:', resposta.status);

      const dados = await resposta.json();

      if (!resposta.ok) {
mostrarMensagem(
  'Atenção',
  dados.erro || 'Erro ao cadastrar falecido.',
  '⚠️'
);        return;
      }

      // Mostra a confirmação profissional
      setMostrarSucesso(true);

      setNome('');
      setDataNascimento('');
      setDataFalecimento('');
      setCemiterio('');
      setQuadra('');
      setLote('');
      setLatitude('');
      setLongitude('');

      carregarFalecidos();
    } catch (erro) {
      console.error(erro);
mostrarMensagem(
  'Erro de conexão',
  'Não foi possível conectar com a API.',
  '⚠️'
);    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>
        Cadastrar Falecido
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nome do falecido"
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        style={styles.input}
        placeholder="Data de nascimento"
        value={dataNascimento}
        onChangeText={setDataNascimento}
      />

      <TextInput
        style={styles.input}
        placeholder="Data de falecimento"
        value={dataFalecimento}
        onChangeText={setDataFalecimento}
      />

      <TextInput
        style={styles.input}
        placeholder="Cemitério"
        value={cemiterio}
        onChangeText={setCemiterio}
      />

      <TextInput
        style={styles.input}
        placeholder="Quadra"
        value={quadra}
        onChangeText={setQuadra}
      />

      <TextInput
        style={styles.input}
        placeholder="Lote"
        value={lote}
        onChangeText={setLote}
      />

      <TextInput
        style={styles.input}
        placeholder="Latitude"
        value={latitude}
        onChangeText={setLatitude}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Longitude"
        value={longitude}
        onChangeText={setLongitude}
        keyboardType="numeric"
      />

      <Pressable
        style={styles.botao}
        onPress={idEditando !== null ? salvarEdicao : cadastrar}
      >
        <Text style={styles.textoBotao}>
          {idEditando !== null ? 'Salvar edição' : 'Cadastrar'}
        </Text>
      </Pressable>

      {/* CONFIRMAÇÃO DE SUCESSO */}
     {mostrarAviso && (
  <View style={styles.caixaAviso}>

    <Text style={styles.iconeAviso}>
      {iconeAviso}
    </Text>

    <Text style={styles.tituloAviso}>
      {tituloAviso}
    </Text>

    <Text style={styles.textoAviso}>
      {mensagemAviso}
    </Text>

    <Pressable
      style={styles.botaoAviso}
      onPress={() => setMostrarAviso(false)}
    >
      <Text style={styles.textoBotaoAviso}>
        OK
      </Text>
    </Pressable>

  </View>
)}

      <Pressable
        style={styles.botaoVer}
        onPress={() =>
          setMostrarRegistros(!mostrarRegistros)
        }
      >
        <Text style={styles.textoBotao}>
          {mostrarRegistros
            ? 'Ocultar Registros'
            : '📋 Ver Registros'}
        </Text>
      </Pressable>

      <Pressable
        style={styles.botaoVoltar}
        onPress={() => router.push('/pesquisa')}
      >
        <Text style={styles.textoVoltar}>
          ← Voltar para pesquisa
        </Text>
      </Pressable>

      {mostrarRegistros &&
        falecidos.map((falecido) => (
          <View
            key={campo(falecido, 'Id')}
            style={styles.card}
          >
            <Text style={styles.nomeFalecido}>
              {campo(falecido, 'Nome')}
            </Text>

            <Text>
              Cemitério:{' '}
              {campo(falecido, 'Cemiterio') ||
                'Não informado'}
            </Text>

            <Text>
              Quadra:{' '}
              {campo(falecido, 'Quadra') ||
                'Não informado'}{' '}
              | Lote:{' '}
              {campo(falecido, 'Lote') ||
                'Não informado'}
            </Text>
             
             <Pressable
  style={styles.botaoFoto}
  onPress={escolherFoto}
>
  <Text style={styles.textoBotaoFoto}>
    📷 Adicionar foto do túmulo
  </Text>
</Pressable>

{fotoTumulo && (
  <Image
    source={{ uri: fotoTumulo }}
    style={styles.imagemTumulo}
    resizeMode="cover"
  />
)}
            <Pressable
              style={styles.botaoEditar}
              onPress={() =>
                editarFalecido(falecido)
              }
            >
              <Text style={styles.textoBotao}>
                ✏️ Editar
              </Text>
            </Pressable>

            <Pressable
              style={styles.botaoExcluir}
              onPress={() =>
                excluirFalecido(campo(falecido, 'Id'))
              }
            >
              <Text style={styles.textoBotao}>
                🗑️ Excluir
              </Text>
            </Pressable>
          </View>
        ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f5f5f5',
    flexGrow: 1,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 25,
    textAlign: 'center',
  },

  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },

  botao: {
    backgroundColor: '#2e7d32',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },

 textoBotao: {
  color: 'white',
  fontSize: 22,
  fontWeight: 'bold',
  textAlign: 'center',
},

  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
    borderWidth: 1,
    borderColor: '#ddd',
  },

  nomeFalecido: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  botaoExcluir: {
    backgroundColor: '#c62828',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    width: '100%',
  },

  botaoEditar: {
    backgroundColor: '#1565c0',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },

  botaoVer: {
    backgroundColor: '#6a1b9a',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 15,
  },

  botaoVoltar: {
    alignItems: 'center',
    marginTop: 18,
    marginBottom: 20,
  },

  textoVoltar: {
    color: '#4a6fa5',
    fontSize: 16,
    fontWeight: 'bold',
  },

  caixaSucesso: {
    width: '100%',
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 16,
    marginTop: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#d9eadc',
  },

  iconeSucesso: {
    fontSize: 38,
    marginBottom: 8,
  },

  tituloSucesso: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2e7d32',
    marginBottom: 6,
  },

  textoSucesso: {
    fontSize: 15,
    color: '#52606d',
    textAlign: 'center',
    marginBottom: 15,
  },

  botaoSucesso: {
    backgroundColor: '#2e7d32',
    paddingVertical: 11,
    paddingHorizontal: 30,
    borderRadius: 10,
  },

  textoBotaoSucesso: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
  },

caixaAviso: {
  width: '100%',
  backgroundColor: '#ffffff',
  padding: 20,
  borderRadius: 16,
  marginTop: 18,
  alignItems: 'center',
  borderWidth: 1,
  borderColor: '#d6e0ea',
},

iconeAviso: {
  fontSize: 38,
  marginBottom: 8,
},

tituloAviso: {
  fontSize: 20,
  fontWeight: 'bold',
  color: '#243b53',
  marginBottom: 6,
  textAlign: 'center',
},

textoAviso: {
  fontSize: 15,
  color: '#52606d',
  textAlign: 'center',
  marginBottom: 15,
},

botaoAviso: {
  backgroundColor: '#243b53',
  paddingVertical: 11,
  paddingHorizontal: 35,
  borderRadius: 10,
},

textoBotaoAviso: {
  color: '#fff',
  fontSize: 15,
  fontWeight: 'bold',
},

botaoFoto: {
  backgroundColor: '#294f7d',
  padding: 15,
  borderRadius: 10,
  alignItems: 'center',
  marginTop: 10,
  marginBottom: 15,
},

textoBotaoFoto: {
  color: '#ffffff',
  fontSize: 16,
  fontWeight: 'bold',
},

imagemTumulo: {
  width: '100%',
  height: 220,
  borderRadius: 12,
  marginBottom: 20,
},

});
