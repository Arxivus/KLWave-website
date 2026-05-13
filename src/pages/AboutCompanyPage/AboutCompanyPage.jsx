import styles from './AboutCompanyPage.module.css'
import TeamMemberCard from '@components/TeamMemberCard/TeamMemberCard'
import GeorgiiPhoto from '@assets/images/Georgii.png';
import OlegPhoto from '@assets/images/Oleg.png';
import AlekseyPhoto from '@assets/images/Aleksey.png';
import ArturPhoto from '@assets/images/Artur.png';
import { ReactComponent as Check } from '@assets/icons/Check.svg';
import Card from '@components/Card/Card';

const activityTypes = [
    { name: 'ОКВЭД 62.01', url: 'https://companies.rbc.ru/okved/62.01/', text: 'Разработка компьютерного программного обеспечения' },
    { name: 'ОКВЭД 58.29', url: 'https://companies.rbc.ru/okved/58.29/', text: 'Издание прочих программных продуктов' },
    { name: 'ОКВЭД 62.02', url: 'https://companies.rbc.ru/okved/62.02/', text: 'Деятельность консультативная и работы в области компьютерных технологий' },
    { name: 'ОКВЭД 62.09', url: 'https://companies.rbc.ru/okved/62.09/', text: 'Деятельность, связанная с использованием вычислительной техники и информационных технологий' },
    { name: 'ОКВЭД 63.11.1', url: 'https://companies.rbc.ru/okved/63.11.1/', text: 'Деятельность по созданию и использованию баз данных и информационных ресурсов' },
    { name: 'ОКВЭД 63.12',  url: 'https://companies.rbc.ru/okved/63.12/', text: 'Деятельность web-порталов' },
]



const AboutCompanyPage = () => {

    return (
        <div className={styles.companySection}>
            <div className={styles.aboutCompany}>
                <h2>О компании</h2>
                <p><strong className={styles.companyName}>KLWave</strong> – команда разработчиков и аналитиков, которая делает сложную автоматизацию простой и понятной. Мы специализируемся на разработке гибкого решения под ваш бизнес</p>
                <div className={styles.activityTypes}>
                    <h3>Основные виды деятельности</h3>
                    <ul className={styles.activityTypesList}>
                        {activityTypes.map(type => (
                            <li className={styles.activityType}>
                                <span>{type.name}</span>
                                <a href={type.url}>{type.text}</a>
                            </li>
                        ))
                        }
                    </ul>
                </div>
            </div>
            <div className={styles.companyTeam}>
                <div className={styles.companyTeamTitle}>
                    <h2>Ключевой состав команды</h2>
                    <p>Команда объединяет четырёх специалистов с совокупным релевантным опытом 45+ лет в разработке ИТ-продуктов, архитектуре сервисов, backend-разработке, системном и продуктовом анализе, AI/ML и computer vision. Команда имеет опыт запуска сложных программных и программно-аппаратных систем, построения ядра платформ, интеграций с внешними системами и подготовки управленческой логики для принятия решений.</p>
                </div>
                <div className={styles.companyMembers}>
                    <TeamMemberCard
                        memberPhotoUrl={GeorgiiPhoto}
                        memberName={'Георгий Лапп'}
                        memberRoles={['Founder / TeamLead / backend-архитектор']}
                        memberExperience={'опыт более 6 лет'}
                        aboutJobText={'Отвечает за backend-контур, интеграционный слой и реализацию серверной логики'}
                        skillsList={['Node.js', 'Express', 'Nginx', 'SQLite', 'REST API']}
                    >
                    </TeamMemberCard>
                    <TeamMemberCard
                        memberPhotoUrl={OlegPhoto}
                        memberName={'Олег Федотов'}
                        memberRoles={['Технический директор / системный архитектор']}
                        memberExperience={'опыт более 20 лет'}
                        aboutJobText={'Определяет архитектурную рамку решения, отвечает за технологическую устойчивость и сложные системные решения'}
                        skillsList={['Биометрия', 'IT-архитектура', 'Техническое лидерство']}
                    >
                    </TeamMemberCard>
                    <TeamMemberCard
                        memberPhotoUrl={AlekseyPhoto}
                        memberName={'Алексей Мяготин'}
                        memberRoles={['Системный / продуктовый аналитик']}
                        memberExperience={'опыт более 8 лет'}
                        aboutJobText={'Переводит запрос бизнеса в понятные требования, сценарии и структуру будущей системы'}
                        skillsList={['Системный анализ', 'Требования', 'Product Strategy', 'CustDev']}
                    >
                    </TeamMemberCard>
                    <TeamMemberCard
                        memberPhotoUrl={ArturPhoto}
                        memberName={'Артур Жаналиев'}
                        memberRoles={['Ведущий разработчик / AI-инженер']}
                        memberExperience={'опыт более 14 лет'}
                        aboutJobText={'Закрывает технически сложные модули и глубоко прорабатывает алгоритмическую и прикладную часть системы'}
                        skillsList={['API ядра платформ', 'Computer Vision']}
                    >
                    </TeamMemberCard>
                </div>
                <div className={styles.teamAdvantages}>
                    <Card
                        className={styles.advantageCard}
                        icon={<Check />}
                        variant={'outlined'}
                        title={'Понимание сложных систем'}
                        description={'Команда работала с платформами, где важны точность, надежность, иерархия данных, управленческая логика и устойчивость решений'}
                        fullWidth={true}
                    ></Card>
                    <Card
                        className={styles.advantageCard}
                        icon={<Check />}
                        variant={'outlined'}
                        title={'Аналитика и формализация требований'}
                        description={'Команда умеет собирать требования, проводить интервью, описывать бизнес-процессы, формировать понятную логику системы и сценарии работы пользователей'}
                        fullWidth={true}
                    ></Card>
                    <Card
                        className={styles.advantageCard}
                        icon={<Check />}
                        variant={'outlined'}
                        title={'Сильная архитектурная база'}
                        description={'В команде есть опыт проектирования ядра платформ, backend-сервисов, API, интеграций и перехода со сложного legacy на современный стек'}
                        fullWidth={true}
                    ></Card>
                    <Card
                        className={styles.advantageCard}
                        icon={<Check />}
                        variant={'outlined'}
                        title={'Техническая глубина'}
                        description={'В составе команды есть экспертиза в алгоритмах, ML, computer vision, многопоточности, обработке данных и построении высоконагруженных решений'}
                        fullWidth={true}
                    ></Card>
                </div>
            </div>
        </div>
    )
}

export default AboutCompanyPage