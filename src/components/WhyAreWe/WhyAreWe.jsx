import styles from './WhyAreWe.module.css'
import WhyAreWeCard  from '../WhyAreWeCard/WhyAreWeCard'
import { ReactComponent as SuitcaseIcon } from '@assets/icons/Suitcase.svg';
import { ReactComponent as GroupIcon }  from '@assets/icons/Users_Group.svg';
import { ReactComponent as TerminalIcon }  from '@assets/icons/Window_Terminal.svg';
import { ReactComponent as WavyCheck }   from '@assets/icons/Wavy_Check.svg';

const WhyAreWe = () => {

    return (
        <div className={styles.block}>
            <h3>Почему нас выбирают</h3>
            <div className={styles.blockList}>
                <WhyAreWeCard
                    icon={GroupIcon}
                    title={'10 лет опыта'}
                    text={'Команда разработчиков с 10-летним стажем. Решаем задачи любой сложности.'}
                ></WhyAreWeCard>
                <WhyAreWeCard
                    icon={SuitcaseIcon}
                    title={'Реальные кейсы'}
                    text={'Экономия 50 млн рублей для строительной компании. Результат, а не обещания.'}
                ></WhyAreWeCard>
                <WhyAreWeCard
                    icon={TerminalIcon}
                    title={'Широкая экспертиза'}
                    text={'ИК-биометрия, телеграм-боты, компьютерное зрение, LLM, ПО для вендинга на ARM.'}
                ></WhyAreWeCard>
                <WhyAreWeCard
                    icon={WavyCheck}
                    title={'Под ключ'}
                    text={'От аудита процессов до внедрения. Чёткое описание продукта без воды.'}
                ></WhyAreWeCard>
            </div>
        </div>
    )
}

export default WhyAreWe