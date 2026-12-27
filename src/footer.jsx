import RedesSociales from "./Elements/IconoRrss"

function Footer() {
  return (
    <div className="container-fluid bg-dark text-white">
      <div className="d-flex justify-content-between align-items-center p-2">

        <p className="m-0">© 2025 Virgilio Arrieta</p>
 
        <p className="m-0">-Página oficial en constante crecimiento-</p>
        
        <RedesSociales size={5}/>
        
      </div>
    </div>
  )
}

export default Footer