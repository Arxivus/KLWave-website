import styles from './TeamMemberCard.module.css'

const TeamMemberCard = ({ memberPhotoUrl, memberName, memberRoles, memberExperience, aboutJobText, skillsList }) => {

    return (
        <div className={styles.memberCard}>
            <img src={memberPhotoUrl} alt="Изображение члена команды" />
            <div className={styles.memberInfoBlock}>
                <div className={styles.memberInfo}>
                    <p className={styles.memberName}>
                        {memberName}
                    </p>
                    <div className={styles.memberRolesBlock}>
                        <p>
                            {memberRoles}
                        </p>
                        <span>
                            {memberExperience}
                        </span>
                    </div>
                    <p className={styles.jobText}>
                        {aboutJobText}
                    </p>
                </div>
                <div className={styles.skillsListBlock}>
                    {
                        skillsList.map(skill => (
                            <span className={styles.skill}>
                                {skill}
                            </span>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export default TeamMemberCard