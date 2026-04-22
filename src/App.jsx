import './App.css';
// Importamos a imagem para que o React a reconheça corretamente durante o build
import pandoraImg from './assets/pandora.jpg'; 

function App() {
  return (
    /* Aplicamos a imagem como um estilo inline para facilitar o controle do fundo */
    <div className="background" style={{ backgroundImage: `url(${pandoraImg})` }}>
      
      <div className="overlay"></div>

      <div className="login-container">
        <h2>Login</h2>

        <div className="social-buttons">
          <button className="btn">Receber código por email</button>
          <button className="btn">Entrar com Google</button>
          <button className="btn">Entrar com Facebook</button>
        </div>

        <p className="divider">ou entre com seu e-mail</p>

        <div className="input-group">
          <input type="email" placeholder="Seu email" />
          <input type="password" placeholder="Senha" />
        </div>

        <a href="#" className="forgot-password">Esqueci minha senha</a>

        <button className="entrar">ENTRAR</button>
      </div>
    </div>
  );
}

export default App;