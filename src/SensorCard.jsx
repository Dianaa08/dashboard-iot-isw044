function SensorCard({ nome, valor, unidade }) {
  return (
    <div className="sensor-card">
      <h3 className="sensor-nome">{nome}</h3>
      <p className="sensor-valor">
        {valor} <span className="sensor-unidade">{unidade}</span>
      </p>
    </div>
  );
}

export default SensorCard;