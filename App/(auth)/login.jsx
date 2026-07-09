import { View, Text, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function LoginScreen(){
    const router = useRouter();
    return(
        <View style={styles.container}>
            <Text style={styles.title}>Iniciar Sesión</Text>
            <Button title="ingresar (simular login)" onPress={() => router.replace('/home')}/>
            <Button title="Ir a registro" onPress={() => router.push('/register')}/>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {flex:1, justifyContent:'center', alignItems:'center', padding:20, backgroundColor: '#0b0d14'},
    title: {fontSize:28, fontWeight:'700', color:'#eef2f8', marginBottom:24},
});