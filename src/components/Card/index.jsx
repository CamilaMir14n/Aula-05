import styles from './styles.module.css'

function Card(props) {

    return(
        <>
          <div className={styles.conteiner} style={{ backgroundColor: '#588de4'}}>
            <div>
                <img src={props.avatar} className={styles.avatar}/>
            </div>

                <div className={styles.cardText}>
                <h2>{props.nome}</h2>
                <p className={styles.descricao}>{props.descricao}</p>
                <button className={styles.button} style={{ backgroundColor: '#78BE20'}}>Saiba mais</button>
                </div>
        </div>
         <div className={styles.conteiner} style={{ backgroundColor: '#FDC516'}}>
            <div>
                <img src={props.avatarN} className={styles.avatar}/>
            </div>

                <div className={styles.cardText}>
                    <h2>{props.nomeN}</h2>
                    <p className={styles.descricao}>{props.descricaoN}</p>
                    <button className={styles.button} style={{ backgroundColor: '#E2231A'}}>Saiba mais</button>
                </div>
        </div>
         <div className={styles.conteiner} style={{ backgroundColor: '#00AEEF'}}>
            <div>
                <img src={props.avatarM} className={styles.avatar}/>
            </div>
                <div className={styles.cardText}>
                    <h2>{props.nomeM}</h2>
                    <p className={styles.descricao}>{props.descricaoM}</p>
                    <button className={styles.button} style={{ backgroundColor: '#663399'}}>Saiba mais</button>
                </div>

        </div>
         <div className={styles.conteiner} style={{ backgroundColor: '#E2231A'}}>
            <div>
                <img src={props.avatarP} className={styles.avatar}/>
            </div>
                <div className={styles.cardText}>
                    <h2> {props.nomeP} </h2>
                    <p className={styles.descricao}>{props.descricaoP}</p>
                    <button className={styles.button} style={{ backgroundColor: '#8B4513'}}>Saiba mais</button>
                </div>

        </div>
         <div className={styles.conteiner} style={{ backgroundColor: '#78BE20'}}>
            <div>
                <img src={props.avatarZ} className={styles.avatar}/>
            </div>
                <div className={styles.cardText}>
                    <h2>{props.nomeZ}</h2>
                    <p className={styles.descricao}>{props.descricaoZ}</p>
                    <button className={styles.button} style={{ backgroundColor: '#FF8C00'}}>Saiba mais</button>
                </div>
        </div>
        </>
    )      
}

export default Card