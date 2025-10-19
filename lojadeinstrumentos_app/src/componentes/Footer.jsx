import styles from './css/Footer.module.css'
import whats from '../assets/imagens/whats.png'
import insta from '../assets/imagens/insta.png'
import face from '../assets/imagens/face.png'

function Footer(){
    return(

       <footer className={styles.footer}>
            <p className={styles.paragrafo3}>Nossa Loja - Nossos Instrumentos <br />
                    Rua Tito, 54 - Lapa <br />
                     São Paulo - Brasil</p>

            <section className={styles.footer_logos}>
                <img src={whats} alt='ícone do whatsapp' className={styles.redes_sociais1}/>
                <img src={insta} alt='ícone do instragram' className={styles.redes_sociais1} />
                <img src={face} alt='ícone do facebook' className={styles.redes_sociais1} />
            </section>
        </footer>


    )
}

export default Footer