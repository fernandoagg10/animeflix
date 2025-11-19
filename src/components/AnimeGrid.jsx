import AnimeCard from './AnimeCard'
import './AnimeGrid.css'

export default function AnimeGrid({ animes, onSelectAnime, loading }) {
  if (loading) {
    return <div className="loading">Carregando animes...</div>
  }

  return (
    <div className="anime-grid-container">
      <div className="anime-grid">
        {animes.map((anime) => (
          <AnimeCard
            key={anime.id}
            anime={anime}
            onClick={() => onSelectAnime(anime)}
          />
        ))}
      </div>
    </div>
  )
}
