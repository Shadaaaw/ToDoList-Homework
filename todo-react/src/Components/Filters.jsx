function Filters({ filter, setFilter }) {
  return (
    <div className="filters">
      <button onClick={() => setFilter("all")}>Toutes</button>
      <button onClick={() => setFilter("active")}>En cours</button>
      <button onClick={() => setFilter("completed")}>Terminées</button>
    </div>
  )
}

export default Filters
