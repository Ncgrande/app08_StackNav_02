import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";

function Principal() {
  let autor = "Helen, Marcela e Nilson";
  let data = "22/05/2026";
  const nav = useNavigation();

  function acessaTela(Tela) {
    if (Tela == 'G') nav.navigate("GreysAnatomy");
    else if (Tela == 'S') nav.navigate("Supernatural");
    else if (Tela == 'C') nav.navigate("SexAndTheCity");
  }

  return (
    <View style={estilos.fundo}>

      {/* CABEÇALHO */}
      <View style={estilos.cabecalho}>
        <Text style={estilos.titulo}>Séries de TV</Text>
        <Text style={estilos.subtitulo}>Stack Navigation</Text>
        <Text style={estilos.subtitulo2}>Dsv Mobile</Text>
      </View>

      {/* CORPO */}
      <View style={estilos.corpo}>
        <Text style={estilos.tituloCorpo}>Escolha uma Série</Text>

        <TouchableOpacity style={estilos.botao} onPress={() => acessaTela('G')}>
          <Text style={estilos.textoBotao}>Grey's Anatomy</Text>
        </TouchableOpacity>

        <TouchableOpacity style={estilos.botao} onPress={() => acessaTela('S')}>
          <Text style={estilos.textoBotao}>Supernatural</Text>
        </TouchableOpacity>

        <TouchableOpacity style={estilos.botao} onPress={() => acessaTela('C')}>
          <Text style={estilos.textoBotao}>Sex and the City</Text>
        </TouchableOpacity>
      </View>

      {/* RODAPÉ */}
      <View style={estilos.rodape}>
        <Text style={estilos.textoRodape}>{autor}</Text>
        <Text style={estilos.textoRodape}>{data}</Text>
      </View>

    </View>
  );
}

const estilos = StyleSheet.create({
  fundo: {
    flex: 1,
    backgroundColor: '#d3d3d3',
  },
  cabecalho: {
    backgroundColor: 'white',
    alignItems: 'center',
    padding: 20,
    margin: 10,
    borderRadius: 8,
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  subtitulo: {
    fontSize: 26,
    fontWeight: 'bold',
  },
  subtitulo2: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  corpo: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    margin: 10,
    borderRadius: 8,
    padding: 20,
  },
  tituloCorpo: {
    fontSize: 28,
    marginBottom: 20,
  },
  botao: {
    borderWidth: 2,
    borderColor: '#c0392b',
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 40,
    marginBottom: 15,
    width: '80%',
    alignItems: 'center',
  },
  textoBotao: {
    fontSize: 18,
  },
  rodape: {
    backgroundColor: 'white',
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 15,
    margin: 10,
    borderRadius: 8,
    borderTopWidth: 1,
    borderTopColor: '#d3d3d3',
  },
  textoRodape: {
    fontSize: 16,
  },
});

export default Principal;
