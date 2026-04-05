import type { CSSProperties } from "react";

const firstName = 'Adams';
const lastName = 'Hernandez';
const favoriteGames = ['Elden Ring','Smash','Metal Gear'];
const isActive = true;

const address = {
    zipCode: 'ABC-123',
    country: 'Canadá'
}

const myStyle: CSSProperties = {
    backgroundColor: 'red',
    borderRadius: 10,
    padding: 10
}

export function MyAwesomeApp(){
    return(
        <div data-testid="div-app">
            <h1 data-testid="first-name-title"> {firstName} </h1>
            <h2> {lastName} </h2>

            <p className="mi-clase-favorita"> {favoriteGames.join(', ')} </p>
            <p>{ 2 + 2 }</p>
            <h1> {isActive ? "Activo" : "NO activo"} </h1>
            <p
                style={myStyle}
            >
                {JSON.stringify(address)}
            </p>
        </div>
    )
}