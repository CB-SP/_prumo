import style from './TextArea.module.css'

export default function TextArea({id, placeholder}){
    return(
        <textarea id={id}  className={`${style.textArea} fadeIn`} placeholder={placeholder}>
            
        </textarea>
    )
}