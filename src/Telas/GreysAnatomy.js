import React from "react";
import { View, Text, ScrollView, StyleSheet, Image } from "react-native";

function GreysAnatomy() {
  let autor = "Helen Tais";
  let data = "22/05/2026";

  return (
    <View style={estilos.fundo}>

      {/* CABEÇALHO */}
      <View style={estilos.cabecalho}>
        <Image source={require('../img/Greys_Anatomy.png')} style={estilos.imagemPequena} />
        <View style={estilos.textosCabecalho}>
          <Text style={estilos.tituloSerie}>GREY'S ANATOMY</Text>
          <Text style={estilos.tituloCuriosidades}>Curiosidades</Text>
        </View>
      </View>

      {/* CORPO - ScrollView */}
      <ScrollView style={estilos.corpo}>

        <Text style={estilos.subtitulo}>Introdução:</Text>
        <Text style={estilos.texto}>
          Grey's Anatomy é uma das séries médicas mais longas e bem-sucedidas da televisão americana.
          Estreou em 2005 na ABC e rapidamente conquistou milhões de fãs ao redor do mundo com seus
          dramas intensos, cirurgias emocionantes e relacionamentos complexos entre os personagens.
        </Text>

        <Text style={estilos.destaque}>
          A série já passou por mais de 19 temporadas, tornando-se um fenômeno cultural global.
        </Text>

        <Text style={estilos.subtitulo}>Origens</Text>
        <Text style={estilos.texto}>
          A série foi criada por Shonda Rhimes, que se inspirou em sua própria mãe médica para
          desenvolver os personagens. O nome "Grey's Anatomy" é uma referência ao famoso livro
          de anatomia humana "Gray's Anatomy", publicado em 1858 por Henry Gray, com uma
          pequena mudança na grafia em homenagem à protagonista Meredith Grey.
        </Text>

        <Text style={estilos.subtitulo}>Curiosidades: Meredith Grey</Text>
        <Text style={estilos.texto}>
          A protagonista Meredith Grey, interpretada por Ellen Pompeo, é uma das personagens
          femininas mais icônicas da TV. Ela começou como residente no Seattle Grace Hospital
          e foi crescendo até se tornar uma das cirurgiãs mais renomadas do mundo dentro da ficção.
          Ellen Pompeo chegou a ser uma das atrizes mais bem pagas da televisão americana.
        </Text>

        <Text style={estilos.subtitulo}>Curiosidades: McDreamy e McSteamy</Text>
        <Text style={estilos.texto}>
          Os apelidos "McDreamy" (Derek Shepherd) e "McSteamy" (Mark Sloan) foram criados pelas
          próprias personagens da série e rapidamente viraram expressões populares na cultura pop.
          Os termos passaram a ser usados fora da ficção para descrever homens extremamente atraentes.
        </Text>

        <Text style={estilos.subtitulo}>Impacto Cultural</Text>
        <Text style={estilos.texto}>
          Grey's Anatomy influenciou gerações de jovens a seguirem carreiras na medicina.
          Estudos mostram que muitos estudantes de medicina citam a série como uma das inspirações
          para a escolha da profissão. A série também foi pioneira na representatividade,
          apresentando personagens de diversas etnias, orientações sexuais e origens.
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
    backgroundColor: '#c0392b',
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
    color: '#c0392b',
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
    color: '#c0392b',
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
    color: '#c0392b',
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

export default GreysAnatomy;
