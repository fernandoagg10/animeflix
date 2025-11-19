import './Header.css'

export default function Header({ user, onLoginClick, onLogout }) {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>🎌 AnimeFlix</h1>
          <p>Seu catálogo de animes favoritos</p>
        </div>
        
        <div className="header-actions">
          {user ? (
            <div className="user-menu">
              <span className="username">Bem-vindo, {user.username}!</span>
              <button className="logout-btn" onClick={onLogout}>Sair</button>
            </div>
          ) : (
            <button className="login-btn" onClick={onLoginClick}>
              Entrar / Registrar
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
