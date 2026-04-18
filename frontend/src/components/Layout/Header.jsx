import './Header.css';

const Header = ({ userAccount, onSignOut }) => (
  <header className="header">
    <div className="header-brand">
      <span className="header-logo">📬</span>
      <span className="header-title">Planner Mail</span>
    </div>
    {userAccount && (
      <div className="header-user">
        <span className="header-username">{userAccount.name}</span>
        <button className="header-signout" onClick={onSignOut}>
          Cerrar sesión
        </button>
      </div>
    )}
  </header>
);

export default Header;
