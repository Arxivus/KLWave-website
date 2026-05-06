import styles from './WhyAreWeCard.module.css'

const WhyAreWeCard = ({iconUrl, title, text} ) => {

    return (
        <div className={styles.card}>
            <img src={iconUrl}/>
            <span className={styles.cardTitle}>
                {title}
            </span>
            <p className={styles.cardText}>
                {text}
            </p>
        </div>
    )
}

export default WhyAreWeCard