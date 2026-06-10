import styles from './ContactsPage.module.css'
import Card from '@components/Card/Card'
import { ReactComponent as Mail } from '@assets/icons/Mail.svg';
import { ReactComponent as Map_Pin } from '@assets/icons/Map_Pin.svg';
import { ReactComponent as Phone } from '@assets/icons/Phone.svg';
import location from '@assets/images/companyLocation.png';

export const ContactsPage = () => {
    return (
        <div>
            <div className={styles.contactsPage}>
                <h2>Контактная информация</h2>
                <div className={styles.contactsCards}>
                    <Card
                        className={styles.contactCard}
                        icon={<Phone />}
                        variant={'outlined'}
                        title={'Телефон'}
                        description={'+7 901 201-08-89'}
                    ></Card>
                    <Card
                        className={styles.contactCard}
                        icon={<Mail />}
                        variant={'outlined'}
                        title={'Электронная почта'}
                        description={'george.lapp.java@mail.ru'}
                    ></Card>
                </div>
                <div className={styles.addressBlock}>
                    <div className={styles.addressTitle}>
                        {<Map_Pin />}
                        <h3>Адрес</h3>
                    </div>
                    <p className={styles.address}>Свердловская обл, г Екатеринбург, ул Машинистов, 3, кв 205</p>
                    <img
                        className={styles.locationBlock}
                        src={location}
                        alt="Рсположение компании на карте Екатеринбурга"
                    />
                </div>
            </div>
        </div>
    )
}

export default ContactsPage