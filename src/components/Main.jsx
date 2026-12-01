import { useState } from "react"
import ColorBoard from "./ColorBoard"
import Confetti from "react-confetti"

export default function Main() {

    const [color, setColor] = useState(() => generateNewNumber())
    const [winner, setWinner] = useState(false)
    const [clicked, setClicked] = useState(false)
    
    function generateNewNumber() {
        return new Array(3)
                .fill(0)
                .map(item => ({
                    value: Math.floor(Math.random() * 6)
                })
            )}

    const cube = color.map(item => {
        const colorpick = 
              item.value === 0 ? "#C4122E;" 
            : item.value === 1 ? "#2F6EEE"
            : item.value === 2 ? "#1D9D55"
            : item.value === 3 ? "#FFFDFB"
            : item.value === 4 ? "#F5C619" 
            : "#FF4C8D" 
            return <ColorBoard  
                        color={colorpick} 
                        border={winner ? "borderColor" : null}
                        rotate={clicked ? "rotate" : null}
                        />}
    )

    function shuffleDice() {
        setColor(generateNewNumber())
        setWinner(false)
    }

    function rollDice() {
    let exec = 0

        const interval = setInterval(() => {
            setColor(generateNewNumber())
            exec++

            if(exec > 0) {
                setWinner(prevState => prevState = false)
                setClicked(prevState => prevState = true)
            }
            if(exec === 4) {
                clearInterval(interval)
            }
             if(exec === 4) {
                setWinner(prevState => !prevState)
                setClicked(prevState => !prevState)
            }
        }, 1000)
    }

    return (
        <main>
            {winner && <Confetti />}
            <section className="color-board">
                {cube}
            </section>
            <section className="get-color">
                <button className="shuffle" onClick={shuffleDice}>Shuffle</button>
                <button className="roll" onClick={rollDice}>Roll</button>
            </section>
        </main>
    )
}