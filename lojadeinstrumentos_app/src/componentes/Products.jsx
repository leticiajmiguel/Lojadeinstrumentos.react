import styles from './css/Products.module.css'
import guitarrinha from '../assets/imagens/guitarrinha.jpg'

function Products(){
    return(

       <section className={styles.segunda}>
            <div className={styles.caixas}>
                  <img src={guitarrinha} alt='imagem de um violão' className={styles.terceira_imagem} />
                  <p className={styles.paragrafo2}>VIOLÃO YAMAHA C70 II CLÁSSICO NYLON ACÚSTICO NATURAL
                                         BRILHANTE </p>
                  <p className={styles.paragrafocolor}>  R$ 989,50</p>
            </div>

           <div className={styles.caixas}>
                  <img src={guitarrinha} alt='imagem de um violão' className={styles.terceira_imagem} />
                  <p className={styles.paragrafo2}>VIOLÃO YAMAHA C70 II CLÁSSICO NYLON ACÚSTICO NATURAL
                                         BRILHANTE </p>
                  <p className={styles.paragrafocolor}>  R$ 989,50</p>
            </div>

           <div className={styles.caixas}>
                  <img src={guitarrinha} alt='imagem de um violão' className={styles.terceira_imagem} />
                  <p className={styles.paragrafo2}>VIOLÃO YAMAHA C70 II CLÁSSICO NYLON ACÚSTICO NATURAL
                                         BRILHANTE </p>
                  <p className={styles.paragrafocolor}>  R$ 989,50</p>
            </div>

            <div className={styles.caixas}>
                  <img src={guitarrinha} alt='imagem de um violão' className={styles.terceira_imagem} />
                  <p className={styles.paragrafo2}>VIOLÃO YAMAHA C70 II CLÁSSICO NYLON ACÚSTICO NATURAL
                                         BRILHANTE </p>
                  <p className={styles.paragrafocolor}>  R$ 989,50</p>
            </div>
            
        </section>
    )
}

export default Products