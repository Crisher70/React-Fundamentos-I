import { ItemCounter } from "./shopping-cart/ItemCounter";

interface ItemInCart {
    productName: string,
    quantity: number
}

const itemsInCart: ItemInCart[] = [
    {productName: 'Nintendo Switch 2', quantity: 10},
    {productName: 'Pro Controller', quantity: 5},
    {productName: 'Super Smash', quantity: 7}
]

export function FirstStepsApp(){
    return(
        <>
            <h1>Carrito de compra</h1>
            {/* <ItemCounter name="Nintendo Swich" quantity={10}/>
            <ItemCounter name="Pro Controller" quantity={5}/>
            <ItemCounter name="Super Smash" quantity={7}/> */}

            {
                itemsInCart.map(({productName, quantity}) => (
                    <ItemCounter key={productName} name={productName} quantity={quantity}/>
                ))
            }
        </>
    )
}