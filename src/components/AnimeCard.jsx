import './AnimeCard.css'

export default function AnimeCard({ anime, onClick }) {
  return (
    <div className="anime-card" onClick={onClick}>
      <div className="anime-card-image">
        <img src={anime.cover_image} alt={anime.title} />
        <div className="anime-card-overlay">
          <button className="play-btn">▶ Assistir</button>
        </div>
      </div>
      <div className="anime-card-info">
        <h3>{anime.title}</h3>
        <p className="genre">{anime.genre}</p>
        <div className="anime-meta">
          <span className="rating">⭐ {anime.rating}</span>
          <span className="episodes">{anime.episodes} eps</span>
        </div>
      </div>
    </div>
  )
}
