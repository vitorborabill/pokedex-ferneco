import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, Image, TextInput } from 'react-native';
import {Pesquisa} from '../services/pokedexService';

export default function App(){
  const [id, setId] = useState("");
  const [nome, setNome] = useState("");
  const [sprite, setSprite] = useState("");

  async function PesquisarId(id){
      setId(id.trim());
      if(id == ""){
        setNome("");
        setSprite("");
        return;
      }
      const dados = await Pesquisa(id);
      setNome(dados.name);
      setSprite(dados.sprites.front_default);
  }
  //os dois tem q ser async dados n tentar ler direto e dar erro, o async proporciona o await, que é essencial
  async function PesquisarNome(nome){
    setNome(nome);
    if(nome == ""){
        setNome("");
        setSprite("");
        return;
      }
    const dados = await Pesquisa(nome.toLowerCase().trim());
    setId(dados.id.toString());
    setSprite(dados.sprites.front_default);
  }
  
  
   return( 
    <View style={css.container}>
      <Text style={css.titulo}>Pokédex</Text>
      
      <TextInput
        placeholder="Digite o ID do Pokémon"
        style={css.input}
        value={id}
        onChangeText={PesquisarId} 
      />
      <TextInput 
        style={css.input} 
        value={nome.toLowerCase()} 
        onChangeText={PesquisarNome}
        placeholder="Ex: pikachu"
      />
      <View style={css.cartao}>
          <Text style={css.tipo}>{id} - {nome.toUpperCase()}</Text>
          <Image source={{ uri: sprite }} style={css.imagem} />
      </View>
      
    </View>
    
   );
}

const css = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
    marginBottom: 20,
  },
  cartao: {
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
    width: '80%',
  },
  nomePokemon: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  imagem: {
    width: 150,
    height: 150,
  },
  tipo: {
    fontSize: 16,
    color: '#666',
  },
});