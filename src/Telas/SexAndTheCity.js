import React from "react";
import { View, Text, ScrollView, StyleSheet, Image } from "react-native";

function SexAndTheCity() {
  let autor = "Marcela Becher";
  let data = "22/05/2026";

  return (
    <View style={estilos.fundo}>

      {/* CABEÇALHO */}
      <View style={estilos.cabecalho}>
        <Image source={require('../img/SATC.jpg')} style={estilos.imagemPequena} />
        <View style={estilos.textosCabecalho}>
          <Text style={estilos.tituloSerie}>SEX AND THE CITY</Text>
          <Text style={estilos.tituloCuriosidades}>Curiosidades</Text>
        </View>
      </View>

      {/* CORPO - ScrollView */}
      <ScrollView style={estilos.corpo}>

        <Text style={estilos.subtitulo}>Introdução:</Text>
        <Text style={estilos.texto}>
          Sex and the City é uma série de comédia dramática americana que acompanha a vida
          de quatro amigas em Nova York: Carrie Bradshaw, Miranda Hobbes, Charlotte York e
          Samantha Jones. A série foi exibida pela HBO de 1998 a 2004, ao longo de 6 temporadas,
          e se tornou um ícone da cultura pop feminina.
        </Text>

        <Text style={estilos.destaque}>
          A série revolucionou a forma como a televisão retratava mulheres independentes,
          seus relacionamentos e sua vida na cidade grande.
        </Text>

        <Text style={estilos.subtitulo}>Origens</Text>
        <Text style={estilos.texto}>
          Sex and the City foi criada por Darren Star e baseada no livro homônimo de Candace Bushnell,
          publicado em 1997. O livro era uma coletânea de colunas que Bushnell escrevia para o
          jornal New York Observer sobre a vida amorosa e social das mulheres novaiorquinas.
          A série trouxe esse universo para a tela com muito glamour e humor.
        </Text>

        <Text style={estilos.subtitulo}>Curiosidades: Carrie Bradshaw</Text>
        <Text style={estilos.texto}>
          A personagem Carrie Bradshaw, interpretada por Sarah Jessica Parker, se tornou um
          ícone de estilo mundial. Seus sapatos Manolo Blahnik e seus looks extravagantes
          influenciaram a moda por décadas. Curiosamente, Sarah Jessica Parker não usava
          salto alto na vida real durante as gravações e precisou de tratamento nos pés
          ao final da série devido ao uso excessivo de sapatos de salto.
        </Text>

        <Text style={estilos.subtitulo}>Curiosidades: Nova York como personagem</Text>
        <Text style={estilos.texto}>
          Nova York é considerada quase um personagem da série. As locações reais da cidade
          se tornaram pontos turísticos famosos, como o apartamento de Carrie no Upper East Side.
          Turistas de todo o mundo visitam Nova York especificamente para conhecer os locais
          onde a série foi gravada, um fenômeno que persiste até hoje.
        </Text>

        <Text style={estilos.subtitulo}>Impacto Cultural</Text>
        <Text style={estilos.texto}>
          Sex and the City mudou a forma como a sociedade discutia relacionamentos, sexualidade
          e independência feminina na televisão. A série abriu portas para que outros programas
          tratassem esses temas com mais liberdade e autenticidade. Seu legado continua vivo
          com a série derivada "And Just Like That...", lançada em 2021.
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
    backgroundColor: '#e91e8c',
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
    color: '#e91e8c',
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
    color: '#e91e8c',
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
    color: '#e91e8c',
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

export default SexAndTheCity;
