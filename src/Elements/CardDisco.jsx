import { Link } from 'react-router-dom';

function CardDisco({ img, title, songs = [] }) {

    return (
        <div className="card disco-card m-1">
            <div className="card-body">
                <img src={img} className="card-img" alt={title} />
                <h5 className="mt-2 mb-0">{title}</h5>

                <div className="list-group mt-2">
                    {songs.map((song) => (
                        <Link
                            key={song.slug}
                            to={`/cancion/${song.slug}`}
                            className="list-group-item list-group-item-action"
                        >
                            {song.titulo}
                        </Link>
                    ))}
                </div>
            </div>
        </div>

    )
}

export default CardDisco