import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, FlatList, Image, View, TextInput } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../App";
import { useNavigation } from "@react-navigation/native";

type NavigationProps = NativeStackNavigationProp<RootStackParamList, 'Detalhes'>;

export type Produto = {
    id: number,
    nomeProduto: string,
    valorParcelado: number,
    valorAVista: number,
    imagem: string
}

type Quantidades = {
    [key: string]: number
}

export default function Produtos() {
    
    const produtos: Produto[] = [
        { id: 1, nomeProduto: 'Teclado', valorParcelado: 120, valorAVista: 100, imagem: '../../../assets/teclado.png' },
        { id: 2, nomeProduto: 'Mouse', valorParcelado: 68, valorAVista: 60, imagem: '../../../assets/mouse.png' },
        { id: 3, nomeProduto: 'Headset', valorParcelado: 300, valorAVista: 285, imagem: '../../../assets/headset.png' },
        { id: 4, nomeProduto: 'Mousepad', valorParcelado: 50, valorAVista: 45, imagem: '../../../assets/mousepad.png' },
        { id: 5, nomeProduto: 'Monitor', valorParcelado: 750, valorAVista: 700, imagem: '../../../assets/imagem.png' }
    ]
    
    const navigation = useNavigation<NavigationProps>();

    const [quantidade, setQuantidades] = useState<Quantidades>({});
    const [busca, setBusca] = useState('')

    const produtosFiltrados = produtos.filter(produto =>
        produto.nomeProduto.toLowerCase().startsWith(busca.toLowerCase())
    );

    const diminuir = (id: number) => {
        setQuantidades(valor => ({
            ...valor,
            [id]: valor[id] > 1 ? valor[id] - 1 : 1
        }))
    }

    const aumentar = (id: number) => {
        setQuantidades(valor => ({
            ...valor,
            [id]: (valor[id] || 1) + 1
        }))
    }



    return (
        <View style={styles.container}>
            {/* <Text>Página Produtos</Text> */}
            <View style={{ padding: 20, backgroundColor: '#f8f8f8' }}>
                <TextInput placeholder='Digite para pesquisar'
                    style={styles.textBusca}
                    value={busca}
                    onChangeText={setBusca}
                />
            </View>
            <FlatList
                data={produtosFiltrados}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <TouchableOpacity onPress={() => navigation.navigate('Detalhes', {produto:item})}>
                            <Image style={styles.imagem}
                                source={require('../../../assets/teclado.png')}
                            />
                        </TouchableOpacity>

                        <Text style={styles.nomeProduto}>{item.nomeProduto}</Text>
                        <View style={styles.precosContainer}>
                            <Text>Valor parcelado: </Text>
                            <Text style={styles.precoParcelado}>
                                R$ {item.valorParcelado.toFixed(2).replace('.', ',')}</Text>
                        </View>

                        <View style={styles.precosContainer}>
                            <Text>Valor a vista: </Text>
                            <Text style={styles.precoAVista}>
                                R$ {item.valorAVista.toFixed(2).replace('.', ',')}</Text>
                        </View>

                        <View style={styles.acoesContainer}>
                            <View style={styles.qtdContainer}>
                                <TouchableOpacity onPress={() => diminuir(item.id)} style={styles.btnQtd}>
                                    <Text>-</Text>
                                </TouchableOpacity>
                            </View>

                            <Text style={styles.quantidade}>
                                {quantidade[item.id] || 1}
                            </Text>

                            <View style={styles.qtdContainer}>
                                <TouchableOpacity onPress={() => aumentar(item.id)} style={styles.btnQtd}>
                                    <Text>+</Text>
                                </TouchableOpacity>
                            </View>

                            <TouchableOpacity style={styles.buttonAddCarrinho}>
                                <Text style={styles.textAddCarrinho}>Adicionar</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center'
    },
    textBusca: {
        borderRadius: 20,
        backgroundColor: '#fff',
        padding: 15,
        alignItems: 'center',
        elevation: 5
    },
    imagem: {
        width: 100,
        height: 100,
        marginBottom: 10,
        resizeMode: 'contain'
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 15,
        padding: 20,
        marginBottom: 15,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 1,

        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 3 }
    },
    nomeProduto: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
        textAlign: 'center'
    },
    precosContainer: {
        flexDirection: 'row',
        margin: 15
    },
    precoParcelado: {
        color: '#777',
        fontSize: 14
    },
    precoAVista: {
        color: '#2e7d32',
        fontSize: 16,
        fontWeight: 'bold'
    },
    acoesContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 15,
        justifyContent: 'space-between',
        width: '100%'
    },
    qtdContainer: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    btnQtd: {
        backgroundColor: '#eee',
        paddingHorizontal: 10,
        paddingVertical: 10,
        borderRadius: 5
    },
    quantidade: {
        marginHorizontal: 10,
        fontSize: 16,
        fontWeight: 'bold'
    },
    buttonAddCarrinho: {
        backgroundColor: '#6200ee',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 8,
        width: '50%',
        justifyContent: 'center',
        alignItems: 'center'
    },
    textAddCarrinho: {
        color: '#fff',
        fontWeight: 'bold'
    }
})