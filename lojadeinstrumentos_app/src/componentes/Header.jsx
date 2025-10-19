import styles from './css/Header.module.css'
import guitarras_header from '../assets/imagens/guitarras_header.jpg'

function Header(){
    return(

        <header className={styles.header}>
            <img src={guitarras_header} alt='imagem fundo com guitarras' className={styles.primeira_imagem}/>
            <nav className={styles.nav}>
            <a href="#">Home</a>
            <a href="#">Quem Somos</a>
            <a href="#">Instrumentos</a>
            <a href="#">Endereço</a>
            <a href="#">Contato</a>
            </nav>
        </header>

    )
}

export default Header