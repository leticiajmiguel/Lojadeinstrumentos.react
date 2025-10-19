import styles from './css/Maps.module.css'
import mapa from '../assets/imagens/mapa_png.png'

function Maps(){
    return(

         <section className={styles.terceira}>
            <div className={styles.penultima_caixa1}>
                 <img src={mapa} class={styles.quarta_imagem} />
            </div>

            <div className={styles.penultima_caixa2}>
                   <h1 className={styles.titulo1}>Nossa Loja - Instrumentos Musicais</h1>
                <p className={styles.paragrafo1}>
                    Está situada na Rua Tito, 54 - Pompéia, próximo ao teatro Cacilda
                    Becker, em uma construção do século XIX, numa área de 500m2, com 
                    uma variada gama de instrumentos, em um ambiente agradavel para toda família!
                </p>
            </div>

        </section>

    )
}

export default Maps