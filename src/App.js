import logo from './logo.svg';
import './App.css';
import Publicacion from './components/Publicacion';
import Contador from './components/Contador';
function App() {
  return(
    <div style={{ padding: 20, fontFamily: "Arial, sans-serif" }}>
      <h1>Contadores</h1>

      {/* Contador simple */}
      <Contador />

      {/* Contador con paso 5 */}
      <div style={{ marginTop: 16 }}>
        <Contador inicial={10} paso={5} />
      </div>

      {/* Contador con límites (0 a 100) */}
      <div style={{ marginTop: 16 }}>
        <Contador inicial={0} paso={10} min={0} max={100} />
      </div>
    
      
    </div>
  )
  
}

export default App;
