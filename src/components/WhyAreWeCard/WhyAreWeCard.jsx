import styles from './WhyAreWeCard.module.css'

const WhyAreWeCard = ({icon: Icon, title, text} ) => {

    return (
        <div className={styles.card}>
            <Icon/>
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