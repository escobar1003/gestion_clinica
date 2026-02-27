import { useNavigate } from "react-router-dom"


function Dashboard() {
  const navigate = useNavigate()
  
  return (
    <div>
      <h2>Dashboard</h2>
      <button onClick={() => navigate("/servicios")}>
        Ir a Servicios
      </button>

      <button onClick={() => navigate("/proyectos/ABC123")}>
        Ver Proyecto ABC123
      </button>
    </div>
  )
}
export default Dashboard