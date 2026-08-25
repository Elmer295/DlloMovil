import { View, Text, StyleSheet} from 'react-native';
import React from 'react';


interface Props {
  time: number;
}

const Timer =({time}: Props) => {
    const formatoTiempo = `${Math.floor(time / 60).
        toString()
        .padStart(2, '0')}:
        ${(time % 60)
            .toString()
            .padStart(2, '0')}`;

        


return (
    <View style={estilo.contenedor}>
        <Text style={estilo.time}>{formatoTiempo}</Text>
    </View>
)
}
   




const estilo = StyleSheet.create({
contenedor:{
        alignItems: 'center',
        justifyContent: 'center',
        padding: 50,
        backgroundColor: '#c84747',
        marginBottom: 20,
},

time:{
    fontSize: 60,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',


}
})


export default Timer;
