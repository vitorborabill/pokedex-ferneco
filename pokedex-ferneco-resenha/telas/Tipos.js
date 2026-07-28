import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, Image } from 'react-native';
import { Pesquisa, Tipos } from '../services/pokedexService'; // Importando o novo comando aqui

import { createDrawerNavigator } from '@react-navigation/drawer';
const Drawer = createDrawerNavigator();

function CartaoPokemon({ nomePokemon, idPokemon }) {
  const [sprite, setSprite] = useState("");

  useEffect(() => { 
    async function buscarDados() {  
        const dados = await Pesquisa(nomePokemon);
        if (dados) {
          setSprite(dados.sprites?.front_default || '');
        }
    }
    buscarDados();
  }, [nomePokemon]);

  return (
    <View style={styles.cartao}>
      {sprite !== '' && <Image source={{ uri: sprite }} style={styles.foto} />}
      <Text style={styles.texto}>
        ID-{idPokemon} NOME: {nomePokemon.toUpperCase()}
      </Text>
    </View>
  );
}

function TipoDetalheScreen({ route }) {
  const { nomeTipo } = route.params;
  const [pokemon, setPokemon] = useState([]);

  useEffect(() => {
    async function carregarPorTipo() {
        const dados = await Tipos(nomeTipo);

        if (dados && dados.pokemon) {
          const listaFormatada = dados.pokemon.map((item) => {
            const urlSpecies = item.pokemon.url;
            const partesUrl = urlSpecies.split('/').filter(Boolean);
            const idExtraido = parseInt(partesUrl[partesUrl.length - 1], 10);

            return {
              name: item.pokemon.name,
              id: idExtraido,
            };
          });

          const listaFiltrada = listaFormatada.filter(p => p.id < 10000);
          listaFiltrada.sort((a, b) => a.id - b.id);

          setPokemon(listaFiltrada);
        }  
    }

    carregarPorTipo();
  }, [nomeTipo]);

  return (
    <View style={styles.container}>
      <FlatList
        data={pokemon}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => {
          return <CartaoPokemon nomePokemon={item.name} idPokemon={item.id} />;
        }}
      />
    </View>
  );
}

export default function TiposNavegacao() {
  return (
    <Drawer.Navigator initialRouteName="Normal">
      <Drawer.Screen name="Normal" component={TipoDetalheScreen} initialParams={{ nomeTipo: 'normal' }} />
      <Drawer.Screen name="Fogo (Fire)" component={TipoDetalheScreen} initialParams={{ nomeTipo: 'fire' }} />
      <Drawer.Screen name="Água (Water)" component={TipoDetalheScreen} initialParams={{ nomeTipo: 'water' }} />
      <Drawer.Screen name="Grama (Grass)" component={TipoDetalheScreen} initialParams={{ nomeTipo: 'grass' }} />
      <Drawer.Screen name="Elétrico (Electric)" component={TipoDetalheScreen} initialParams={{ nomeTipo: 'electric' }} />
      <Drawer.Screen name="Gelo (Ice)" component={TipoDetalheScreen} initialParams={{ nomeTipo: 'ice' }} />
      <Drawer.Screen name="Lutador (Fighting)" component={TipoDetalheScreen} initialParams={{ nomeTipo: 'fighting' }} />
      <Drawer.Screen name="Venenoso (Poison)" component={TipoDetalheScreen} initialParams={{ nomeTipo: 'poison' }} />
      <Drawer.Screen name="Terrestre (Ground)" component={TipoDetalheScreen} initialParams={{ nomeTipo: 'ground' }} />
      <Drawer.Screen name="Voador (Flying)" component={TipoDetalheScreen} initialParams={{ nomeTipo: 'flying' }} />
      <Drawer.Screen name="Psíquico (Psychic)" component={TipoDetalheScreen} initialParams={{ nomeTipo: 'psychic' }} />
      <Drawer.Screen name="Inseto (Bug)" component={TipoDetalheScreen} initialParams={{ nomeTipo: 'bug' }} />
      <Drawer.Screen name="Pedra (Rock)" component={TipoDetalheScreen} initialParams={{ nomeTipo: 'rock' }} />
      <Drawer.Screen name="Fantasma (Ghost)" component={TipoDetalheScreen} initialParams={{ nomeTipo: 'ghost' }} />
      <Drawer.Screen name="Dragão (Dragon)" component={TipoDetalheScreen} initialParams={{ nomeTipo: 'dragon' }} />
      <Drawer.Screen name="Sombrio (Dark)" component={TipoDetalheScreen} initialParams={{ nomeTipo: 'dark' }} />
      <Drawer.Screen name="Aço (Steel)" component={TipoDetalheScreen} initialParams={{ nomeTipo: 'steel' }} />
      <Drawer.Screen name="Fada (Fairy)" component={TipoDetalheScreen} initialParams={{ nomeTipo: 'fairy' }} />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#FF0000', 
    paddingHorizontal: 15,
    paddingTop: 10,
  },
  cartao: { 
    flexDirection: 'column',     
    alignItems: 'center',    
    padding: 12, 
    marginVertical: 6, 
    backgroundColor: '#f9f9f9', 
    borderRadius: 8, 
    borderWidth: 1, 
    borderColor: '#e3e3e3',
    elevation: 2,
  },
  foto: {
    width: 90,
    height: 150,
    marginRight: 15,          
    resizeMode: 'contain',    
  },
  texto: { 
    fontSize: 16, 
    color: '#333333',
    fontWeight: 'bold',
  }
});