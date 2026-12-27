import style from './InputBox.module.css'

import Input from "../Input"
import Label from "../Label"

export default function InputBox({text, id, type, placeholder}) {
    return (
        <div  className={`${style.inputBox} fadeIn`}>
            <Label text={text} id={id}/>
            <Input type={type} id={id} placeholder={placeholder}/>
        </div>
    )
}