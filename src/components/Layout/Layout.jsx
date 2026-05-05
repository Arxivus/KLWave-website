import styles from './Layout.module.css'
import Header from '../Header/Header'
import Footer from '../Footer/Footer'

const Layout = ({ children }) => {

    return (
        <div className={styles.wrapper}>
            <Header></Header>
            <main>
                <div className='container'>
                    {children}
                </div>
            </main>
            <Footer></Footer>
        </div>
    )
}

export default Layout