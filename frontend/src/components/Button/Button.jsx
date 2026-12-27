import style from './Button.module.css'

export default function Button({ text, className, type }) {
    return (
        <button className={`${style.button} ${className}`} type={type}>{text}</button>
    )
}