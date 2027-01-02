function HistoriaCancion({ historia }) {
    if (!historia) {
        return null;
    }

    return (
        <div className="card text-bg-dark mt-5">
            <div className="card-body">
                <h3 className="card-title">Historia de una canción</h3>
                <p className='normal-text'>{historia}</p>
                <p className="m-0 mt-3 text-end">Virgilio Arrieta</p>
            </div>
        </div>
    )
}

export default HistoriaCancion;