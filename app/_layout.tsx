import { View, Text, Platform} from 'react-native';
import { Colors } from '@/constans/Colors';
import { Slot } from 'expo-router';
import {useFonts} from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { globalStyles } from '@/styles/global-styles';
//slot nos sirve para indicar donde se van a cargar 
//componentes hijos por defecto el index

import * as NavigationBar from 'expo-navigation-bar';
const isAndroid = Platform.OS === 'android';
if(isAndroid){
  NavigationBar.setBackgroundColorAsync('black');
}

const RootLayout = ()  => {
  const [ loaded ] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf')
  })

  if(!loaded){
    return null;
  }
  return (
    <View style={globalStyles.background}>
      <Text>_layout</Text>
      <Slot/>
      <StatusBar style="light"/>
    </View>
  )
}
export default RootLayout;