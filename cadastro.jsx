import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

function Register() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleRegister = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, senha);
      alert("Usuário criado!");
    } catch {
      alert("Erro no cadastro");
    }
  };

  return (
    <div>
      <h2>Cadastro</h2>
      <input onChange={e => setEmail(e.target.value)} placeholder="Email" />
      <input onChange={e => setSenha(e.target.value)} placeholder="Senha" />
      <button onClick={handleRegister}>Cadastrar</button>
    </div>
  );
}

export default Register;