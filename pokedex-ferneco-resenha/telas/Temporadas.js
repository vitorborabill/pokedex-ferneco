import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, Image } from 'react-native';
import { Temporadas, Pesquisa } from '../services/pokedexService';

import { createDrawerNavigator } from '@react-navigation/drawer';
const Drawer = createDrawerNavigator();

function CartaoPokemon({ nomePokemon }) {
  const [sprite, setSprite] = useState("");
  const [id, setId] = useState("");

  useEffect(() => { //procura quando muda de drawer
    async function buscarDados() {  
        const dados = await Pesquisa(nomePokemon);
        if (dados) {
          setSprite(dados.sprites?.front_default || '');
          setId(dados.id);
        }
    }
    buscarDados();
  }, [nomePokemon]);

  return (
    <View style={styles.cartao}>
      <Image source={{ uri: sprite }} style={styles.foto} />
      <Text style={styles.texto}>
        ID-{id} NOME: {nomePokemon.toUpperCase()}
      </Text>
    </View>
  );
}

function TemporadaDetalheScreen({ route }) {
  const { idGeracao } = route.params;
  const [pokemon, setPokemon] = useState([]);

  useEffect(() => {
    async function carregarTemporada() {
        const dados = await Temporadas(idGeracao);
        if (dados && dados.pokemon_species) {
          setPokemon(dados.pokemon_species);
        }
    }

    carregarTemporada();
  }, [idGeracao]);

  return (
    <View style={styles.container}>
      <FlatList
        data={pokemon}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => {
          return <CartaoPokemon nomePokemon={item.name} />;
        }}
      />
    </View>
  );
}

export default function TemporadasNavegacao() {
  return (
    <Drawer.Navigator initialRouteName="Kanto">
      <Drawer.Screen name="Kanto" component={TemporadaDetalheScreen} initialParams={{ idGeracao: 1 }} />
      <Drawer.Screen name="Johto" component={TemporadaDetalheScreen} initialParams={{ idGeracao: 2 }} />
      <Drawer.Screen name="Hoenn" component={TemporadaDetalheScreen} initialParams={{ idGeracao: 3 }} />
      <Drawer.Screen name="Sinnoh" component={TemporadaDetalheScreen} initialParams={{ idGeracao: 4 }} />
      <Drawer.Screen name="Unova" component={TemporadaDetalheScreen} initialParams={{ idGeracao: 5 }} />
      <Drawer.Screen name="Kalos" component={TemporadaDetalheScreen} initialParams={{ idGeracao: 6 }} />
      <Drawer.Screen name="Alola" component={TemporadaDetalheScreen} initialParams={{ idGeracao: 7 }} />
      <Drawer.Screen name="Galar" component={TemporadaDetalheScreen} initialParams={{ idGeracao: 8 }} />
      <Drawer.Screen name="Paldea" component={TemporadaDetalheScreen} initialParams={{ idGeracao: 9 }} />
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