import React, { useState } from "react";
import Login from "./components/login";
import Form from "./components/Form";
import List from "./components/list";
import StatusBar from "./components/StatusBar";
import Footer from "./components/Footer";

function App() {
  const [user, setUser] = useState(null);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      
      {user && (
        <StatusBar />
      )}

      <div style={{ flex: 1, padding: "20px" }}>
        {!user ? (
          <Login setUser={setUser} />
        ) : (
          <>
            <h2>Bem-vindo, {user.name || "Usuário"}!</h2>
            <Form />
            <List />
          </>
        )}
      </div>

      
      <Footer />
    </div>
  );
}

export default App;


