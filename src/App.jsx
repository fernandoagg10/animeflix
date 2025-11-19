import { useState, useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import AnimeGrid from './components/AnimeGrid'
import AnimeDetail from './components/AnimeDetail'
import AuthModal from './components/AuthModal'

function App() {
  const [animes, setAnimes] = useState([])
  const [selectedAnime, setSelectedAnime] = useState(null)
  const [user, setUser] = useState(null)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Verificar se há token armazenado
    const token = localStorage.getItem('token')
    if (token) {
      const userData = JSON.parse(localStorage.getItem('user'))
      setUser(userData)
    }

    // Buscar animes
    fetchAnimes()
  }, [])

  const fetchAnimes = async () => {
    try {
      const apiUrl = process.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiUrl}/api/animes`)
      const data = await response.json()
      setAnimes(data)
      setLoading(false)
    } catch (error) {
      console.error('Erro ao buscar animes:', error)
      setLoading(false)
    }
  }

  const handleLogin = (userData, token) => {
    setUser(userData)
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(userData))
    setShowAuthModal(false)
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  return (
    <div className="app">
      <Header 
        user={user} 
        onLoginClick={() => setShowAuthModal(true)}
        onLogout={handleLogout}
      />
      
      {selectedAnime ? (
        <AnimeDetail 
          anime={selectedAnime} 
          onBack={() => setSelectedAnime(null)}
          user={user}
        />
      ) : (
        <AnimeGrid 
          animes={animes} 
          onSelectAnime={setSelectedAnime}
          loading={loading}
        />
      )}

      {showAuthModal && (
        <AuthModal 
          onClose={() => setShowAuthModal(false)}
          onLogin={handleLogin}
        />
      )}
    </div>
  )
}

export default App
