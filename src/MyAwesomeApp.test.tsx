import { describe, expect, test } from "vitest"
import { MyAwesomeApp } from "./MyAwesomeApp"
import {render, screen} from '@testing-library/react'


describe('MyAwesomeApp', () => {
    test('should render firstName and lastName', () => {
        //Para evaluar estados iniciales container es ideal, es decir, que no hayan eventos como un click
        const {container} = render(<MyAwesomeApp/>);
        screen.debug()

        const h1 = container.querySelector('h1')
        const h2 = container.querySelector('h2')
        
        expect(h1?.innerHTML).toContain('Adams')
        expect(h2?.innerHTML).toContain('Hernandez')

    })

    test('should render firstName and lastName - screen', () => {
        //Para evualar estados iniciales container es ideal, es decir, que no hayan eventos como un click
        render(<MyAwesomeApp/>);
        //mas usado es el screen por los eventos ejecutados en los componentes
        //screen.debug muestra el componente en consola
        screen.debug()

        // const h1 = screen.getByRole('heading', {
        //     level: 1
        // })

        //la etiqueta h1 tiene la propiedad data-testid con el nombre first-name-title
        const h1 = screen.getByTestId('first-name-title')

        //expect es de vitest y ayuda a validar
        expect(h1.innerHTML).toContain("Adams")

    })

    /*Usar los snapshot cuando sabemos que el componente no va a cambiar*/
    test('should match snapshot',() =>{
        const {container} = render(<MyAwesomeApp/>);

        //snapshot queda en la carpeta _snapshot_
        /*si cambiamos el snapshot los test nos permiten actualizarlo*/
        expect(container).toMatchSnapshot()
    })

    test('should match snapshot',() =>{
        render(<MyAwesomeApp/>);
        expect(screen.getByTestId('div-app')).toMatchSnapshot()
    })
})
