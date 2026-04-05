import { afterEach, describe, expect, test, vi } from "vitest";
import { FirstStepsApp } from "./FirstStepsApp";
import { render, screen } from "@testing-library/react";
import { ItemCounter } from "./shopping-cart/ItemCounter";

const mockItemCounter = vi.fn((props: unknown) => {
    return (
        <div 
            data-testid="ItemCounter" 
        />
    )
})

vi.mock("./shopping-cart/ItemCounter", () =>({
    ItemCounter: (props: unknown) => mockItemCounter(props)
}))

// vi.mock("./shopping-cart/ItemCounter", () => ({
//     ItemCounter: (props: unknown) => (
//         <div 
//             data-testid="ItemCounter" 
//             name={props.name} 
//             quantity={props.quantity} 
//         />
//     )
// }));

describe('FirstStepsApp', () => {

    //limpia los mocks de las pruebas, asi cada prueba contabilizara el renderizado que cada una de ellas
    //y no la suma de los renderizados que dejaron las otras pruebas
    afterEach(() => {
        vi.clearAllMocks();
    })

    test('should match snapshot', () => {
        const {container} = render(<FirstStepsApp />);
        expect(container).toMatchSnapshot()
        screen.debug();
    })

    test('should render the correct number of ItemCounter componentes', () => {
        render(<FirstStepsApp />)

        const itemCounters = screen.getAllByTestId('ItemCounter');
        expect(itemCounters.length).toBe(3);
        //screen.debug();
    })

    test('should render ItemCounter with correct props', () => {
        render(<FirstStepsApp/>)

        expect(mockItemCounter).toHaveBeenCalledTimes(3);
        expect(mockItemCounter).toHaveBeenCalledWith({
            name: 'Nintendo Switch 2',
            quantity: 10
        })
        expect(mockItemCounter).toHaveBeenCalledWith({
            name: 'Pro Controller',
            quantity: 5
        })
        expect(mockItemCounter).toHaveBeenCalledWith({
            name: 'Super Smash',
            quantity: 7
        })
    })
})