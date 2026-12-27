import style from './Label.module.css'

export default function Label({ id, text }) {
    return <label htmlFor={id} className={style.label}>{text}</label>
}