import { useState } from 'react'
import './AnimeDetail.css'

export default function AnimeDetail({ anime, onBack, user }) {
  const [isFavorite, setIsFavorite] = useState(false)

  const handleAddFavorite = async () => {
    if (!user) {
      alert('Você precisa estar logado para adicionar favoritos')
      return
    }

    try {
      const apiUrl = process.env.VITE_API_URL || 'http://localhost:5000';
      const token = localStorage.getItem('token')
      const response = await fetch(`${apiUrl}/api/favorites/${anime.id}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (response.ok) {
        setIsFavorite(true)
        alert('Anime adicionado aos favoritos!')
      }
    } catch (error) {
      console.error('Erro ao adicionar favorito:', error)
    }
  }

  const handleWhatsAppClick = () => {
    const message = `Olá! Estou interessado em assistir ${anime.title} na AnimeFlix. Gostaria de mais informações sobre como acessar a plataforma.`
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <div className="anime-detail-container">
      <button className="back-btn" onClick={onBack}>← Voltar</button>
      
      <div className="anime-detail">
        <div className="anime-detail-header">
          <img src={anime.cover_image} alt={anime.title} className="detail-image" />
          
          <div className="anime-detail-info">
            <h1>{anime.title}</h1>
            <p className="description">{anime.description}</p>
            
            <div className="anime-stats">
              <div className="stat">
                <span className="label">Gênero:</span>
                <span className="value">{anime.genre}</span>
              </div>
              <div className="stat">
                <span className="label">Episódios:</span>
                <span className="value">{anime.episodes}</span>
              </div>
              <div className="stat">
                <span className="label">Avaliação:</span>
                <span className="value">⭐ {anime.rating}/10</span>
              </div>
            </div>

            <div className="action-buttons">
              <button className="watch-btn">▶ Assistir Agora</button>
              <button 
                className={`favorite-btn ${isFavorite ? 'active' : ''}`}
                onClick={handleAddFavorite}
              >
                ❤️ {isFavorite ? 'Adicionado' : 'Adicionar aos Favoritos'}
              </button>
              <button className="whatsapp-btn" onClick={handleWhatsAppClick}>
                💬 Fale Conosco no WhatsApp
              </button>
            </div>
          </div>
        </div>

        <div className="video-player">
          <h2>Assistir Episódio 1</h2>
          <div className="video-container">
            <iframe
              width="100%"
              height="500"
              src={`https://www.youtube.com/embed/dQw4w9WgXcQ`}
              title={anime.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  )
}
