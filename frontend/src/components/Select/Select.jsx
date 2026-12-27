import style from './Select.module.css'

export default function Select({ id }) {
    return (
        <select id={id}  className={`${style.select} fadeIn`}>
            <option value="" selected disabled>Selecione uma opção</option>
            <option value="">WEVE Brand</option>
            <option value="">WEVE Content</option>
            <option value="">WEVE Growth</option>
        </select>
    )
} 