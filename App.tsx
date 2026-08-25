import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import  Timer  from './componentes/timer'
import { useState } from 'react';

export default function App() {
  const [time, setTime] = useState(5*60);
return(
<View style ={styles.container}> 

    <Text style = {styles.titulo}>Pomodoro</Text>
    {/* <Text style={styles.tiempo}>25:00</Text> */}

    <Timer time = {time} />
    <StatusBar style="auto" />

</View>






);

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo:{


    fontSize: 50,
    fontWeight: 'black',
  },

  tiempo:{
  fontSize: 60,
 fontWeight: 'bold',
 textAlign: 'center',
 marginVertical: 20,


}

});
