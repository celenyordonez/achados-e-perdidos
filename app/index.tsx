import { SafeAreaView } from "react-native-safe-area-context";
import { Link } from "expo-router";
import { Text, View, StyleSheet, TouchableOpacity,  FlatList,  } from "react-native";

const itens = [
  {
    id: "1",
    titulo: "Mochila vermelha Adidas",
    local: "Quadra de esportes · ADM",
    status: "PERDIDO",
    imagem: "https://images.emojiterra.com/google/noto-emoji/unicode-16.0/color/1024px/1f392.png",
  },
  {
    id: "2",
    titulo: "Chaveiro com chave",
    local: "Biblioteca · encontrado",
    status: "ENCONTRADO",
   imagem: "https://images.emojiterra.com/google/noto-emoji/unicode-16.0/color/1024px/1f511.png",
  },
  {
    id: "3",
    titulo: "Fone de ouvido JBL",
    local: "Sala 12 · Meca",
    status: "PERDIDO",
    imagem: "https://images.emojiterra.com/google/noto-emoji/unicode-16.0/color/1024px/1f3a7.png",
  },
];

export default function Index() {
  
  return (
    <SafeAreaView style={style.container}> 
      <View>  
            <Text style={style.mainTitle2}>Achados &</Text>
            <Text style={style.mainTitle}>Perdidos</Text>
          <Text style={style.welcomeText}>SENAI - Ricardo Lerner · 12 itens ativos</Text>
          
         <View style={style.botoes}> 
        <TouchableOpacity style={style.bannerButton}>
              
                    <Text style={style.bannerButtonText}>Assista Agora</Text>
         </TouchableOpacity>
         
          <TouchableOpacity style={style.bannerButton}>
                    <Text style={style.bannerButtonText}>Assista Agora</Text>
         </TouchableOpacity>
         
          <TouchableOpacity style={style.bannerButton}>
                    <Text style={style.bannerButtonText}>Assista Agora</Text>
         </TouchableOpacity>
         
          <TouchableOpacity style={style.bannerButton}>
                    <Text style={style.bannerButtonText}>Assista Agora</Text>
         </TouchableOpacity>
      </View>
      </View>
  <View>
  <Text style={style.semana}>ESTA SEMANA</Text>
 
  </View>
    
  
    </SafeAreaView>
    
);
}

const style = StyleSheet.create({
  container:{
      flex:1,  
      alignItems: "center"
    },
  mainTitle: {
    color: "#C70000",
    fontSize: 20,
    marginBottom: 5,
  },
  mainTitle2: {
    color: "#000000",
    fontSize: 25,
    fontFamily: "Arial"
  
  },
   welcomeText: {
    color: "#a5a2a2",
    fontSize: 14,
    opacity: 0.8,
    marginBottom: 20,
    bottom: 6,
  },
   bannerButton: {
    backgroundColor: "#f0f0f0", // Cor clara de fundo
    borderRadius: 15,
    paddingVertical: 5,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    flexDirection: "row"
   
  },
  bannerButtonText: {
    color: "#bdbdbd",
    fontSize: 12,
    fontWeight: "bold",

  },
  botoes:{
    flexDirection: "row"
  },
  semana: {
    fontSize: 12,
    letterSpacing: 2,
    color: "#A08F85",
    marginBottom: 10,
  },

  }
)

 