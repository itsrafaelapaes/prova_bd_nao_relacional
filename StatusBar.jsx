export default function StatusBar({ user }) {
    return <div>{user ? `Logado como: ${user.email}` : "Não logado"}</div>;
  }