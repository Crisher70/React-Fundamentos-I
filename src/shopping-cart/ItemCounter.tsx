//rafc crea un componente basico

import React, { useState } from 'react';


// import './ItemCounter.css'
import styles from './ItemCounter.module.css'

interface Props {
    name: string;
    quantity?: number;
};

export const ItemCounter = ({name, quantity = 1} : Props) => {

    const [count, setCount] = useState(quantity)

    const handleAdd = () => {
        console.log('Metodo sumar fue activado');
        
        setCount(count+1)
    }

    const handleSustract = () => {
         console.log('Metodo restar fue activado');
        if(count == 1) return
        setCount(count-1)
    }

  return (
    <section
        className={styles['item-row']}
        // className="item-row"
        
        // style={{
        //     display: 'flex',
        //     alignItems: 'center',
        //     gap: 10,
        //     marginTop: 10
        // }}
    >
        <span
            className={styles['item-text']}
            // className="item-text"
            style={{
                color: count === 1 ? 'red' : 'black'
            }}
        >
            {name}
        </span>
        <button
            onClick={handleAdd}
        >+1</button>
        <span>{count}</span>
        <button
            onClick={handleSustract}
        >-1</button>
    </section>
  )
}

