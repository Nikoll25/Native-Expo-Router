import { useEffect } from "react";
import { Color, useRouter, useSegments } from "expo-router";
import {view, ActivityIndicator} from 'react-native';
export default function Index () {
    const segments = useSegments();
    const router = useRouter();
    //cambia esta variable a 'true' para simular usuario logueado
    const isAuthenticated = false;
    useEffect(() => {
    //si no está autenticado y no está en el grupo (auth) redirige a log in 
    if (!isAuthenticated && segments [0] !== '(auth)'){
        router.replace('/login');
    } else if (isAuthenticated && segments [0] === '(auth)'){
        //si está autenticado y está en auth, redirige al home 
        router.replace('/home');
    }
    },[isAuthenticated, segments]);
    //muestra un loader mientras se decide la redirección 
    return(
        <view style={{flex:1, justifyContent:'center', alignItems:'center',
         backgroundColor: '#0b0d14'}}>
        <ActivityIndicator size="large" Color="#6c8cff"/>
        </view>
    );
}