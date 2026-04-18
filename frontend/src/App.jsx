import { useState, useEffect } from 'react';
import { MsalProvider, AuthenticatedTemplate, UnauthenticatedTemplate, useMsal } from '@microsoft/msal-react';
import { msalInstance, loginRequest } from './authConfig';
import Header from './components/Layout/Header';
import Board from './components/Board/Board';
import { useMails } from './hooks/useMails';
import './App.css';

const LoginScreen = () => {
  const { instance } = useMsal();
  return (
    <div className="login-screen">
      <h1>Planner Mail</h1>
      <p>Inicia sesión con tu cuenta corporativa de Microsoft</p>
      <button className="login-btn" onClick={() => instance.loginPopup(loginRequest)}>
        Iniciar sesión con Microsoft
      </button>
    </div>
  );
};

const KanbanApp = () => {
  const { instance, accounts } = useMsal();
  const account = accounts[0] || null;
  const [token, setToken] = useState(null);

  useEffect(() => {
    if (!account) return;
    instance
      .acquireTokenSilent({ scopes: ['Mail.ReadWrite'], account })
      .then((r) => setToken(r.accessToken))
      .catch(() =>
        instance
          .acquireTokenPopup({ scopes: ['Mail.ReadWrite'], account })
          .then((r) => setToken(r.accessToken))
      );
  }, [account, instance]);

  const { grouped, loading, error, reload } = useMails(token);

  return (
    <>
      <Header userAccount={account} onSignOut={() => instance.logoutPopup()} />
      <main>
        {loading && <p className="status-msg">Cargando correos...</p>}
        {error   && <p className="status-msg error">Error: {error}</p>}
        {!loading && !error && (
          <Board grouped={grouped} accessToken={token} onReload={reload} />
        )}
      </main>
    </>
  );
};

const App = () => (
  <MsalProvider instance={msalInstance}>
    <AuthenticatedTemplate><KanbanApp /></AuthenticatedTemplate>
    <UnauthenticatedTemplate><LoginScreen /></UnauthenticatedTemplate>
  </MsalProvider>
);

export default App;
