import {useContext, useState} from "react";
import {UserContext} from "../../hooks/UserContext";

const Login = () => {
  const {login} = useContext(UserContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
    } catch (err) {
      setError(err);
    }
  };

  return (
      <div style={{textAlign: "center", padding: "2rem"}}>
        <h2>Iniciar sesión</h2>
        <form onSubmit={handleSubmit}>
          <input
              type="email"
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              required
          />
          <br/>
          <input
              type="password"
              placeholder="Contraseña"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              required
          />
          <br/>
          <button type="submit">Ingresar</button>
        </form>
        {error && <p style={{color: "red"}}>{error}</p>}
      </div>
  );
};

export default Login;
