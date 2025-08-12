import { useState,useRef, useEffect } from "react";
enum Operator {
    add = '+',
    subtract = '-',
    multiply = 'x',
    divide = '÷'
}

export const useCalculator = () => {
    const [formula,setFormula] = useState('0');
    const [number,setNumber] = useState('0');
    const [prevNumber,setPrevNumber] = useState('0');
    const lastOperation = useRef<Operator>();

    useEffect(() =>{
        if( lastOperation.current ){
            const firstFormulaPart = formula.split(' ').at(0);
            setFormula(`${ firstFormulaPart } ${ lastOperation.current } ${ number }`)
        } else {
            setFormula( number );
        }
    } , [ number]);


     useEffect(() =>{
        //todo: calcular subresultado
        //cada vez que numberCAmbie lo guarda en formula
        setFormula(number);
    } , [ number]);


    const clean = () => {
        setNumber('0');
        setPrevNumber('0');
        setFormula('0');
    }

    const setLastNumber = () =>{
        if(number.endsWith('.'){
            setPrevNumber(number.slice(0,-1))
        })
        setPrevNumber(number);
        setNumber('0');
    }

    const divideOperation = () =>{
        setLastNumber();
        lastOperation.current = Operator.divide;
    }

    const subTractOperation = () =>{
        setLastNumber();
        lastOperation.current = Operator.subtract;
    }

    const multiplyOperation = () =>{
        setLastNumber();
        lastOperation.current = Operator.multiply;
    }
    const addOperation = () =>{
        setLastNumber();
        lastOperation.current = Operator.add;
    }

    const toogleSign = ( signString: string) =>{

        if(signString === Operator.subtract && number === '0'){
           return setNumber(number); 
        }

        if(signString === Operator.subtract && number.startsWith(Operator.subtract)){
           return setNumber(number.slice(1)); 
        }

        if(signString === Operator.subtract && !number.startsWith(Operator.subtract)){
           return setNumber(signString + number); 
        }
        
    }

    const deleteLast = () => {
        let currentSign = '';
        let temporalNumber = number;

        if(number.includes('-') ){
            currentSign = '-';
            temporalNumber = number.substring(1);
        }

        if(temporalNumber.length > 1 ){
            return setNumber(currentSign + temporalNumber.slice(0,-1));
        }

        setNumber('0');
    }
    const buildNumber = ( numberString: string ) => {
        //verifificar si ya existe el punto decimal
        if (number.includes('.') && numberString === '.') return;
        if(number.startsWith('0') || number.startsWith('-0')){
            if(numberString === '.'){
                return setNumber(number +numberString);
            }
            //evaluar si es otro 0 y no hay punto
            if(numberString === '0' && number.includes('.')){
                return setNumber(number + numberString)
            } 

            if(numberString === '0' && number === '0'){
                return setNumber(number);
            } 
            if(numberString !== '0' && number === '0'){
                return setNumber(numberString);
            }
        }

        setNumber(number + numberString);
    };

    return {
        formula,
        number,
        prevNumber,
        //method
        buildNumber,
        clean,
        toogleSign,
        deleteLast,
        divideOperation,
        subTractOperation,
        multiplyOperation,
        addOperation
    };
}