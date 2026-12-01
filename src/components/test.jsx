const number = color.map(item => item.value)

    const colorpick = number === 0 ? "#32a852" 
                    : number === 1 ? "#a83832"
                    : number === 2 ? "#c3e01d"
                    : number === 3 ? "#ffffff"
                    : number === 4 ? "#2313b0" 
                    : "#b01389" 

    function getColor() {
        setColor(oldColor => oldColor.map(item => 
            ({...item, value: (Math.floor(Math.random() * 6))
            })
        ))
    }