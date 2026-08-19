import { useState, useEffect } from 'react';
import SensorCard from './SensorCard.jsx';
import './App.css';

function gerarValorAleatorio(min, max, casasDecimais = 1) {
  const valor = Math.random() * (max - min) + min;
  return Number(valor.toFixed(casasDecimais));
}

function App() {
  const [sensores, setSensores] = useState([
    { id: 1, nome: 'Temperatura', valor: 24.5, unidade: '°C', min: 18, max: 32 },
    { id: 2, nome: 'Umidade', valor: 60, unidade: '%', min: 30, max: 90 },
    { id: 3, nome: 'Luminosidade', valor: 400, unidade: 'lux', min: 0, max: 1000 },
    { id: 4, nome: 'Nível de CO₂', valor: 420, unidade: 'ppm', min: 350, max: 1200 },
  ]);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setSensores((sensoresAtuais) =>
        sensoresAtuais.map((sensor) => ({
          ...sensor,
          valor: gerarValorAleatorio(sensor.min, sensor.max),
        }))
      );
    }, 2500);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <div className="dashboard">
      <h1>Central de Sensores IoT</h1>
      <div className="sensor-lista">
        {sensores.map((sensor) => (
          <SensorCard
            key={sensor.id}
            nome={sensor.nome}
            valor={sensor.valor}
            unidade={sensor.unidade}
          />
        ))}
      </div>
    </div>
  );
}

export default App;