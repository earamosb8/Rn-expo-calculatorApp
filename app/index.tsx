
import { View } from 'react-native';
import { globalStyles } from '@/styles/global-styles';
import { Colors } from '@/constans/Colors';
import ThemeText from '@/components/ThemeText';
import CalculatorButton from '@/components/CalculatorButton';
import { useCalculator } from '@/hooks/useCalculator';

const CalculatorApp = () =>{

    const {
        formula,
        buildNumber,
        clean,
        toogleSign,
        deleteLast,
        prevNumber,
        divideOperation,
        subTractOperation,
        multiplyOperation,
        addOperation
    } = useCalculator();
    return (
    <View style={globalStyles.calculatorContainer}>

        {/*resultados*/}
        <View style={{ paddingHorizontal:30, paddingBottom:20}}>
            <ThemeText variant='h1'>{ formula }</ThemeText>
            {   //if
                formula === prevNumber ? (
                     <ThemeText variant='h2'></ThemeText>
                ) : (
                    //else
                    <ThemeText variant='h2'>{prevNumber}</ThemeText>
                )

            }
            
        </View>

        {/*filas de botones*/}

        <View style={globalStyles.row}>
            <CalculatorButton 
                label="C" 
                blackText 
                color={Colors.lightGray}
                onPress={ clean }/>
            <CalculatorButton 
                label="+/-" 
                blackText
                color={Colors.lightGray} 
                onPress={() => buildNumber("+/-" )}/>
            <CalculatorButton 
                label="del" 
                blackText
                color={Colors.lightGray}
                onPress={deleteLast}/>
            <CalculatorButton  
                label="÷"
                color={Colors.orange}
                onPress={divideOperation}/>
        </View>

        <View style={globalStyles.row}>
            <CalculatorButton 
                label="7" 
                blackText 
                color={Colors.lightGray}
                onPress={() => buildNumber("7")}/>
            <CalculatorButton 
                label="8" 
                blackText
                color={Colors.lightGray} 
                onPress={() => buildNumber("8" )}/>
            <CalculatorButton 
                label="9" 
                blackText
                color={Colors.lightGray}
                onPress={() => buildNumber("9" )}/>
            <CalculatorButton  
                label="x"
                color={Colors.orange}
                onPress={multiplyOperation}/>
        </View>
        <View style={globalStyles.row}>
            <CalculatorButton 
                label="4" 
                blackText 
                color={Colors.lightGray}
                onPress={() => buildNumber("4")}/>
            <CalculatorButton 
                label="5" 
                blackText
                color={Colors.lightGray} 
                onPress={() => buildNumber("5" )}/>
            <CalculatorButton 
                label="6" 
                blackText
                color={Colors.lightGray}
                onPress={() => buildNumber("6" )}/>
            <CalculatorButton  
                label="-"
                color={Colors.orange}
                onPress={subTractOperation}/>
        </View>

        <View style={globalStyles.row}>
            <CalculatorButton 
                label="0" 
                blackText
                color={Colors.lightGray} 
                doubleSize={true}
                onPress={() => buildNumber("0" )}/>
            <CalculatorButton 
                label="." 
                blackText
                color={Colors.lightGray}
                onPress={() => buildNumber("." )}/>
            <CalculatorButton  
                label="="
                color={Colors.orange}
                onPress={() => buildNumber("=" )}/>
        </View>
      </View>
    )
}
export default CalculatorApp;
