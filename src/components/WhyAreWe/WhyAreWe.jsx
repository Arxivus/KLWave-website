import styles from './WhyAreWe.module.css'
import WhyAreWeCard from '../WhyAreWeCard/WhyAreWeCard'
import suitcaseIcon  from '@assets/icons/Suitcase.svg';
import groupIcon  from '@assets/icons/Users_Group.svg';
import terminalIcon  from '@assets/icons/Window_Terminal.svg';
import checkIcon  from '@assets/icons/Wavy_Check.svg';

const WhyAreWe = () => {

    return (
        <div className={styles.block}>
            <h3>Почему нас выбирают</h3>
            <div className={styles.blockList}>
                <WhyAreWeCard
                    iconUrl={groupIcon}
                    title={'10 лет опыта'}
                    text={'Команда разработчиков с 10-летним стажем. Решаем задачи любой сложности.'}
                ></WhyAreWeCard>
                <WhyAreWeCard
                    iconUrl={suitcaseIcon}
                    title={'Реальные кейсы'}
                    text={'Экономия 50 млн рублей для строительной компании. Результат, а не обещания.'}
                ></WhyAreWeCard>
                <WhyAreWeCard
                    iconUrl={terminalIcon}
                    title={'Широкая экспертиза'}
                    text={'ИК-биометрия, телеграм-боты, компьютерное зрение, LLM, ПО для вендинга на ARM.'}
                ></WhyAreWeCard>
                <WhyAreWeCard
                    iconUrl={checkIcon}
                    title={'Под ключ'}
                    text={'От аудита процессов до внедрения. Чёткое описание продукта без воды.'}
                ></WhyAreWeCard>
            </div>
        </div>
    )
}

export default WhyAreWe