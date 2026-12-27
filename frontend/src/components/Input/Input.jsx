import style from './Input.module.css'

export default function Input({ type, id, placeholder }) {
    return (
        <input type={type} id={id} className={style.input} placeholder={placeholder} />
    )
}