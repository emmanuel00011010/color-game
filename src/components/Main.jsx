import { useState, useEffect } from "react"
import ColorBoard from "./ColorBoard"

export default function Main() {

    const [color, setColor] = useState(() => generateNewNumber())

    function generateNewNumber() {
        return new Array(3)
                .fill(0)
                .map(item => ({
                    value: Math.floor(Math.random() * 6)
                })
            )}

    const cube = color.map(item => {
        const colorpick = 
              item.value === 0 ? "#32a852" 
            : item.value === 1 ? "#a83832"
            : item.value === 2 ? "#c3e01d"
            : item.value === 3 ? "#ffffff"
            : item.value === 4 ? "#2313b0" 
            : "#b01389" 
            return <ColorBoard color={colorpick} />}
    )

    function rollDice() {
        setColor(generateNewNumber() )
    }

    console.log(color)

    return (
        <main>
            <section className="color-board">
                {cube}
            </section>
            <section className="get-color">
                <button onClick={rollDice}>Roll</button>
            </section>
        </main>
    )
}