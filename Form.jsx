import { useState, useEffect } from "react";
import { db } from "../firebase";
import { collection, onSnapshot } from "firebase/firestore";

export default function List() {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "usuarios"), (snapshot) => {
      setUsuarios(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    return () => unsub();
  }, []);

  return (
    <div>
      <h3>Usuários cadastrados</h3>
      {usuarios.map(u => (
        <div key={u.id}>
          <p>Nome: {u.nome}</p>
          <p>Idade: {u.idade}</p>
        </div>
      ))}
    </div>
  );
}
