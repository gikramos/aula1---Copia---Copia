import styles from './Card.module.css'

const cores = ['#FF5733', '#33FF57', '#3357FF', '#F333FF', '#33FFF5']

function Card({id, nome, icone }) {
    const corDaBarra = cores[id % cores.length]

    return (
        <div className={styles.card}>
            <div className={styles.barra} style={{ backgroundColor: corDaBarra }}></div>
            <div className={styles.icone}>{icone}</div>
            <p className={styles.nome}>{nome}</p>
            <span className={styles.id}>ID: {id}</span>
        </div>
    )
}

export default Card