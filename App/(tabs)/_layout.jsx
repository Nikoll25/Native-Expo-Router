import { Tabs } from "expo-router";
import {Ionicons} from '@expo/vector-icons';

export default function TabLayout(){
    return(
        <Tabs screenOptions={({route})=>({
            tabBarIcon:({color, size})=>{
                let iconName = 'home';
                if (route.name === 'profile') iconName = 'person';
                if (route.name === 'settings') iconName = 'settings';
                return <Ionicons name={iconName} size={size} color={color}/>;
            },
            tabBarActiveTintColor: '#6c8cff',
            tabBarActiveTintColor: '#939fb8',
            tabBarStyle: {backgroundColor:'#141824', borderTopColor:'#2c3348'},
        })}>
            <Tabs.Screen name="home" options={{title:'inicio'}}/>
            <Tabs.Screen name="profile" options={{title:'perfil'}}/>
            <Tabs.Screen name="settingd" options={{title:'Ajustes'}}/>
        </Tabs>
    );
}