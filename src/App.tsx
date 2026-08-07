import PokemonGrid from './components/PokemonGrid'
import Search from './components/Search'
import FavoritesToggle from './components/FavoritesToggle'
import TypeFilter from './components/TypeFilter'
import PokemonDetailModal from './components/PokemonDetailModal'
import './styles/global.css'

function App() {
  return <>
  <div className="toolbar">
    <div className="search-row">
      <Search />
      <FavoritesToggle />
    </div>
    <TypeFilter />
  </div>
  <PokemonGrid />
  <PokemonDetailModal />
  </>
}

export default App
