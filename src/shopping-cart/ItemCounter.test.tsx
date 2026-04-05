import { describe, expect, test } from "vitest"
import {ItemCounter} from "./ItemCounter"
import { fireEvent, render, screen } from "@testing-library/react"

describe('ItemCounter', () =>{
    test('should render with default values', () => {

        const name = 'Control de Nintendo';
        render(<ItemCounter name={name}/>)
        screen.debug();

        expect(screen.getByText(name)).toBeDefined()
        expect(screen.getByText(name)).not.toBeNull()
    })

    test('should render with custom quantity', () => {

        const name = 'Control de Nintendo';
        const quantity = 10;

        render(<ItemCounter name={ name } quantity={ quantity }/>)
        screen.debug();

        expect(screen.getByText(quantity)).toBeDefined()
        //expect(screen.getByText(name)).not.toBeNull()
    })

    test('should increase count when +1 button is pressed', () => {
        render(<ItemCounter name={ 'test item' } quantity={ 1 }/>)
        const [buttonAdd] = screen.getAllByRole('button')
        fireEvent.click(buttonAdd)
        //console.log(buttonAdd.innerHTML)
        expect(screen.getByText('2')).toBeDefined()
    })

    test('should increase count when +1 button is pressed', () => {
        render(<ItemCounter name={ 'test item' } quantity={ 1 }/>)
        const [buttonAdd] = screen.getAllByRole('button')
        fireEvent.click(buttonAdd)
        //console.log(buttonAdd.innerHTML)
        expect(screen.getByText('2')).toBeDefined()
    })

    test('should decrease count when -1 button is pressed', () => {
        render(<ItemCounter name={ 'test item' } quantity={ 5 }/>)
        const [, buttonSustract] = screen.getAllByRole('button')
        fireEvent.click(buttonSustract)
        //console.log(buttonAdd.innerHTML)
        expect(screen.getByText('4')).toBeDefined()
    })

    test('should not decrease count when -1 button is pressed and quantity is 1', () => {
        render(<ItemCounter name={ 'test item' } quantity={ 1 }/>)
        const [, buttonSustract] = screen.getAllByRole('button')
        fireEvent.click(buttonSustract)
        //console.log(buttonAdd.innerHTML)
        expect(screen.getByText('1')).toBeDefined()
    })

    test('should change to red when count is 1', () => {
        const quantity = 1;
        const name= 'Test item';
        render(<ItemCounter name={name} quantity={quantity} />);

        const itemText = screen.getByText(name);
        console.log(itemText.style.color)
        expect(itemText.style.color).toBe('red');
    })

    test('should change to black when count is greater than 1', () => {
        const quantity = 2;
        const name= 'Test item';
        render(<ItemCounter name={name} quantity={quantity} />);

        const itemText = screen.getByText(name);
        console.log(itemText.style.color)
        expect(itemText.style.color).toBe('black');
    })
})