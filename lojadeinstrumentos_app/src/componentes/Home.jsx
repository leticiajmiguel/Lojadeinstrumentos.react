import styles from './css/Home.module.css'
import guitarras_loja from '../assets/imagens/loja.jpg'

function Home(){
    return(

       <section className={styles.primeira}>
            <div className= {styles.primeira_caixa}>
                <h1 className={styles.titulo1}>Nossa Loja - Instrumentos Musicais</h1>
                <p className={styles.paragrafo1}>
                    Se você é um amante da música, está em busca de um novo
                     instrumento musical e não abre mão da qualidade, chegou ao lugar 
                     certo! Aqui em nossa loja você encontra os melhores itens, como:
                     tecado, piano (digital e acústico), contrabaixo, bateria, guitarra, violão,
                     sopro é muito mais! Nossos instrumentos possuem o selo de qualidade 
                     das melhores marcas do mercado! Escolha os seus favoritas e os receba 
                     sem casa com toda a comodidade que você precisa. Confira nossas 
                     opções disponíveis e tenha em mãos instrumentos de ponta!
                </p>
            </div>
            <div className={styles.segunda_caixa}>
                   <img src={guitarras_loja} alt= 'coleção de guitarras' className={styles.segunda_imagem} />
            </div>
        </section>

    )
}

export default Home