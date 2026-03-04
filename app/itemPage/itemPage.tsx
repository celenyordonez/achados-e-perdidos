import { Link } from "expo-router";
import { Text, View, StyleSheet } from "react-native";

export default function itemPage(){
    return(
        <View style={style.container} >
            <Text>Pagina Do Item</Text>
            <Link href={"/"}>
            <Text>Voltar para a pagina anterior</Text>
            </Link>
        </View>
    )
}

const style = StyleSheet.create({
  container:{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
  }
})
