import { useParams } from 'react-router-dom';
import { useEffect } from 'react';

import HistoriaCancion from './HistoriaCancion';

import { listaCancionesUCYUE } from '../data/DataUCYUE';
import { listaCancionesACYS } from '../data/DataACYS';

function PaginaCancion() {
    const { slug } = useParams();
    const cancion = [
        ...listaCancionesUCYUE,
        ...listaCancionesACYS
    ].find((c) => c.slug === slug);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    if (!cancion) {
        return <p>Canción no encontrada</p>;
    }

    return (
        <div className='m-3'>
            <img src={cancion.imagen} alt={cancion.titulo} className="disco-card mb-3" />
            <h2>{cancion.titulo}</h2>
            <p className='normal-text'>{cancion.letra}</p>
            <HistoriaCancion
                historia={cancion.historia}
            />
        </div>
    )
};

export default PaginaCancion;