import { Text, View, StyleSheet, TextInput, Image, TouchableOpacity, Pressable } from "react-native";
import { styles } from "./style";
import { Ionicons } from '@react-native-vector-icons/ionicons';

export default function Index() {
  return (
    <View style={styles.container}>
      {/* Cabeçalho  */}
      <View style={styles.header}>
        <Text style={styles.logo}>MovieCom</Text>
      </View>

      {/* PESQUISAR  */}
      <View style={styles.inputContainer}>
        <Ionicons name="search" size={32} color='#fff' />
        <TextInput
          style={styles.input}
          placeholder="Pesquisar Filmes"
          placeholderTextColor='#fff'
        />
        <Pressable style={styles.buttonSearch}>
          <Text style={styles.buttonText}>Buscar</Text>
        </Pressable>
      </View>

      {/* Conteudo */}
      <Text style={styles.headerConteudo}>Filmes</Text>
      <TouchableOpacity style={styles.movie}>
        <Image
          source={require("../assets/images/bingadores.jpg")}
          style={{ width: 190, height: 300 }} />
        <Text style={styles.movieName}>Vingadores Ultimato</Text>
      </TouchableOpacity>
    </View>
  );
}

