import { StyleSheet, Text, Image, View } from "react-native";
import { RootStackParamList } from "../../../App";
import { RouteProp, useRoute } from "@react-navigation/native";

type DetalhesRouteProp = RouteProp<RootStackParamList, 'Detalhes'>;

export default function Detalhes() {

    const route = useRoute<DetalhesRouteProp>();
    const {produto} = route.params

    return (
        <View style={styles.container}>
            <Image
                source={require('../../../assets/teclado.png')}
                style={{width: 300, height: 150}}
            />
            <Text style={styles.descricao}>ID: {produto.id}</Text>
            <Text style={styles.descricao}>Nome: {produto.nomeProduto}</Text>
            <Text style={styles.descricao}>Parcelado: R$ {produto.valorParcelado.toFixed(2)}</Text>
            <Text style={styles.descricao}>A vista: R$ {produto.valorAVista.toFixed(2)}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center'
    },
    descricao: {
        fontSize: 16
    }
})