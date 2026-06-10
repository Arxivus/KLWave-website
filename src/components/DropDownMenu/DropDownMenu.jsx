import styles from './DropDownMenu.module.css'

/**
 * @param {Object} props
 * @param {Array<{label: string, onClick?: () => void}>} props.items - пункты меню
 * @param {string} [props.position='left'] - тносительно какой стороны будет открываться меню: left | right | center
 */

const DropDownMenu = ({ items , position = 'left' }) => {

    return (
        <div className={`${styles.dropDownMenu} ${styles[position]}`}>
            <ul className={styles.memuList}>
                {items.map((item, index) => (
                    <li 
                        key={index}
                        className={styles.memuItem}
                        onClick={item.onClick}
                    >
                        {item.label}
                    </li>
                ))}
            </ul>
        </div>
    )
}


export default DropDownMenu