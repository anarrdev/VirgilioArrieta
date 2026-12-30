import { useParams } from 'react-router-dom';
import { listaCancionesACYS } from '../data/DataACYS';

function PaginaCancion() {
    const { slug } = useParams();
    const cancion = listaCancionesACYS.find((c) => c.slug === slug);

    if (!cancion) {
        return <p>Canción no encontrada</p>;
    }

    return (
        <div className='m-3'>
            <img src={cancion.imagen} alt={cancion.titulo} className="disco-card mb-3" />
            <h2>{cancion.titulo}</h2>
            <p>{cancion.letra}</p>
            {cancion.historia && (
                <p>{cancion.historia}</p>
            )}
        </div>
    )
};

export default PaginaCancion;