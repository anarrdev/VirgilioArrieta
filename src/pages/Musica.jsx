import CardDisco from "../Elements/CardDisco"

import PortadaUCYUE from "../assets/UnCaminoYUnaEstrella.webp"
import PortadaACYS from "../assets/ArcillaCaminoYSol.webp"

import { listaCancionesACYS } from "../data/DataACYS";

function Musica() {

    return (
        <div>
            <h2>Música - Discografía</h2>
            <p>Te invitamos a sumergirte en su mundo sonoro y a descubrir el significado detrás de cada verso.</p>
            <p>Cada canción cuenta una historia, un reflejo de sus experiencias, emociones y el estilo único que lo caracteriza.</p>

            <div className="d-flex">
                {/* UN CAMINO Y UNA ESTRELLA */}
                <CardDisco
                    img={PortadaUCYUE}
                    title="Un Camino y Una Estrella"
                    songs={[
                        "A quién no le ha pasado",
                        "Un camino y una estrella",
                        "Como luz en agua clara",
                        "Todo lo prohibido",
                        "Cuando uno anda apurao'",
                        "Quién como yo",
                        "Yo que no he nacido aquí",
                        "La luna parece un mango",
                        "Mi padre mi amigo",
                        "Con el mismo amor de siempre"
                    ]}
                />


                {/* ARCILLA CAMINO Y SOL */}
                <CardDisco
                    img={PortadaACYS}
                    title="Arcilla, Camino y Sol"
                    songs={listaCancionesACYS}
                />

            </div>
        </div>
    )
}

export default Musica