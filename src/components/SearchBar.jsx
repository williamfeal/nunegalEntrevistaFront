import './SearchBar.css'

export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <label htmlFor="product-search" className="search-bar__label">
        Buscar por marca o modelo
      </label>
      <input
        id="product-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Ej. Samsung, iPhone..."
        className="search-bar__input"
        autoComplete="off"
      />
    </div>
  )
}
