import React from "react";
import { View, Text, ScrollView, StyleSheet, Image } from "react-native";

function Supernatural() {
  let autor = "Nilson Grande";
  let data = "22/05/2026";

  return (
    <View style={estilos.fundo}>

      {/* CABEÇALHO */}
      <View style={estilos.cabecalho}>
        <Image source={require('../img/Supernatural.jpg')} style={estilos.imagemPequena} />
        <View style={estilos.textosCabecalho}>
          <Text style={estilos.tituloSerie}>SUPERNATURAL</Text>
          <Text style={estilos.tituloCuriosidades}>Curiosidades</Text>
        </View>
      </View>

      {/* CORPO - ScrollView */}
      <ScrollView style={estilos.corpo}>

        <Text style={estilos.subtitulo}>Introdução:</Text>
        <Text style={estilos.texto}>
          Supernatural é uma série de fantasia sombria americana que acompanha os irmãos
          Sam e Dean Winchester em sua jornada para caçar criaturas sobrenaturais, demônios,
          anjos e muito mais. A série estreou em 2005 na The CW e encerrou em 2020 após
          15 temporadas, tornando-se uma das séries mais longas da televisão americana.
        </Text>

        <Text style={estilos.destaque}>
          Com 327 episódios, Supernatural é considerada uma das séries de maior longevidade
          do gênero fantasia na TV americana.
        </Text>

        <Text style={estilos.subtitulo}>Origens</Text>
        <Text style={estilos.texto}>
          A série foi criada por Eric Kripke, que se inspirou em lendas urbanas americanas,
          mitologias diversas e folclore para construir o universo da série. Kripke originalmente
          planejou apenas 5 temporadas, mas o sucesso foi tão grande que a série continuou
          por mais 10 temporadas após sua visão original ser concluída.
        </Text>

        <Text style={estilos.subtitulo}>Curiosidades: Os Irmãos Winchester</Text>
        <Text style={estilos.texto}>
          Jensen Ackles (Dean) e Jared Padalecki (Sam) se tornaram grandes amigos na vida real
          durante as gravações. A química entre os dois é considerada um dos maiores fatores
          do sucesso da série. Jared Padalecki inclusive foi padrinho de casamento de Jensen Ackles.
        </Text>

        <Text style={estilos.subtitulo}>Curiosidades: O Impala</Text>
        <Text style={estilos.texto}>
          O carro dos irmãos, um Chevrolet Impala 1967 preto, é considerado quase um personagem
          da série. O criador Eric Kripke disse que o Impala representa o lar dos Winchester,
          um lugar de segurança em meio ao caos de suas vidas. O carro aparece em praticamente
          todos os episódios da série.
        </Text>

        <Text style={estilos.subtitulo}>Impacto Cultural</Text>
        <Text style={estilos.texto}>
          Supernatural possui uma das bases de fãs mais dedicadas da história da televisão,
          conhecida como o "SPNFamily". Os fãs organizaram convenções ao redor do mundo,
          criaram obras derivadas e mantiveram a série no ar por anos por meio de sua
          lealdade e engajamento nas redes sociais.
        </Text>

      </ScrollView>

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
    backgroundColor: '#1a1a2e',
  },
  cabecalho: {
    backgroundColor: 'white',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    margin: 10,
    borderRadius: 8,
  },
  textosCabecalho: {
    flex: 1,
    alignItems: 'flex-end',
  },
  tituloSerie: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a2e',
  },
  tituloCuriosidades: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  corpo: {
    backgroundColor: 'white',
    margin: 10,
    borderRadius: 8,
    padding: 20,
  },
  subtitulo: {
    fontSize: 22,
    color: '#1a1a2e',
    marginTop: 15,
    marginBottom: 8,
  },
  texto: {
    fontSize: 16,
    textAlign: 'justify',
    lineHeight: 24,
  },
  destaque: {
    fontSize: 20,
    color: '#1a1a2e',
    textAlign: 'justify',
    marginVertical: 10,
  },
  rodape: {
    backgroundColor: 'white',
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 15,
    margin: 10,
    borderRadius: 8,
  },
  textoRodape: {
    fontSize: 16,
  },
  imagemPequena: {
    width: 80,
    height: 80,
    borderRadius: 8,
    resizeMode: 'cover',
    marginRight: 15,
  },
});

export default Supernatural;
