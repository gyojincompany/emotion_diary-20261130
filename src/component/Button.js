import "./Button.css";

function Button({text, type, onClick}) {

    const btnType = ["positive", "negative"].includes(type) ? type : "default";

    console.log(btnType);

    return (        
        
        <button className={`Button Button_${btnType}`} onClick={onClick} >
            {text}
        </button>
        
    );
}

export default Button;