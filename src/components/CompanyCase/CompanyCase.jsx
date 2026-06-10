import styles from "./CompanyCase.module.css";
import ButtonComponent from "@components/ButtonComponent/ButtonComponent";
import { ReactComponent as SuitcaseIcon } from "@assets/icons/Suitcase.svg";

const CompanyCase = ({
    caseImageUrl,
    caseTitle,
    caseDescr,
    aboutClientText,
    children,
    onClick,
    hideButton = false
}) => {
    return (
        <div className={styles.caseBlock}>
            <div className={styles.titleBlock}>
                <div className={styles.titleLeft}>
                    <SuitcaseIcon />
                    <h3>{caseTitle}</h3>
                </div>
                {!hideButton && (
                    <ButtonComponent
                        className={styles.caseBtn}
                        isSecondStyleUsed={true}
                        arrowOrientation={"right"}
                        onClick={onClick}
                    >
                        Подробнее о кейсе
                    </ButtonComponent>
                )}
            </div>
            <div className={styles.caseDescr}>
                <p>{caseDescr}</p>
                <p className={styles.caseClientText}>{aboutClientText}</p>
            </div>
            <img
                src={caseImageUrl}
                className={styles.caseImage}
                alt="Изображение к реализованному кейсу"
            />
            {children}
        </div>
    );
};

export default CompanyCase;
