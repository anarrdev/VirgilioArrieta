import CardDisco from "../Elements/CardDisco"

import PortadaUCYUE from "../assets/UnCaminoYUnaEstrella.webp"
import PortadaACYS from "../assets/ArcillaCaminoYSol.webp"

import { listaCancionesUCYUE } from "../data/DataUCYUE";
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
                    songs={listaCancionesUCYUE}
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