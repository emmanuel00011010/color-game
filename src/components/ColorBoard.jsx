export default function ColorBoard(props) {
    return (
        <div 
            style={{backgroundColor: props.color}}
            className={` ${props.border} ${props.rotate}`}
            ></div>
    )
}