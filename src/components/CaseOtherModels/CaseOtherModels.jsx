import styles from './CaseOtherModels.module.css'

const CaseOtherModels = ({ title, description, modelsList }) => {

    return (
        <div className={styles.modelsBlock}>
            <div className={styles.blockInfo}>
                <h3>{title}</h3>
                <p>{description}</p>
            </div>
            <div className={styles.modelsList}>
                {
                    modelsList.map((model) => (
                        <div className={styles.model}>
                            <img src={model.image} />
                            <h3>{model.title}</h3>
                            <p>{model.text}</p>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default CaseOtherModels