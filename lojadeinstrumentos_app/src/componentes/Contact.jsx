import styles from './css/Contact.module.css'
import whats from '../assets/imagens/whats.png'
import insta from '../assets/imagens/insta.png'
import face from '../assets/imagens/face.png'

function Contact(){
    return(

            <section className={styles.quarta}>

             <div className={styles.ultima_caixa1}>
                <form>
                  <label htmlFor="nome">Entre com o seu nome:</label>
                  <input type="text" id="nome" placeholder="Digite seu nome aqui:" required/>

                  <label htmlFor="email">Entre com o seu e-mail:</label>
                  <input type="email" id="email" placeholder="Digite seu email aqui:" required/>

                  <textarea id="mensagem" rows="4" placeholder="Faça seu pedido aqui:"></textarea>

                  <button type="submit">Enviar</button>
                </form>

             </div>

             <div className={styles.ultima_caixa2}>
                <h1 className={styles.titulo2}>Acesse também nossas redes sociais:</h1>
                <div className={styles.div_rede}>
                <img src={whats} alt='ícone do whatsapp' className={styles.redes_sociais1}/>
                <img src={insta} alt='ícone do instragram' className={styles.redes_sociais1} />
                <img src={face} alt='ícone do facebook' className={styles.redes_sociais1} /></div>
             </div>


        </section>

    )
}

export default Contact