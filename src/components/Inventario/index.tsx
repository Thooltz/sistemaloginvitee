import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

type Item = {
  id: string;
  nome: string;
  descricao?: string;
  qtd: number;
};

const STORAGE_KEY = "itens";
const getItens = (): Item[] => {
  try {
    return (JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]") as Item[]) || [];
  } catch {
    return [];
  }
};

export default function Inventario() {
  const navigate = useNavigate();
  const [itens, setItens] = useState<Item[]>([]);

  useEffect(() => {
    setItens(getItens());
  }, []);

  return (
    <div style={{ padding: 32 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h2 style={{ color: "#0ea5e9" }}>Inventário</h2>
        <div style={{ display: "flex", gap: 12 }}>
          <button
            onClick={() => navigate("/users")}
            style={{
              background: "#0ea5e9",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              padding: "10px 24px",
              fontWeight: 600,
              fontSize: 15,
              cursor: "pointer",
              boxShadow: "0 2px 8px #0ea5e933",
            }}
          >
            Ir para Usuários
          </button>
          <button
            onClick={() => navigate("/itens/cadastrar")}
            style={{
              background: "#22c55e",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              padding: "10px 24px",
              fontWeight: 600,
              fontSize: 15,
              cursor: "pointer",
              boxShadow: "0 2px 8px #22c55e33",
            }}
          >
            Cadastrar Item
          </button>
        </div>
      </div>
      <table style={{ width: "100%", borderCollapse: "collapse", background: "#fff", borderRadius: 8 }}>
        <thead>
          <tr>
            <th style={{ padding: 12, borderBottom: "1px solid #eee" }}>Nome</th>
            <th style={{ padding: 12, borderBottom: "1px solid #eee" }}>Descrição</th>
            <th style={{ padding: 12, borderBottom: "1px solid #eee" }}>Quantidade</th>
          </tr>
        </thead>
        <tbody>
          {itens.length === 0 ? (
            <tr>
              <td colSpan={3} style={{ textAlign: "center", padding: 24, color: "#888" }}>
                Nenhum item cadastrado.
              </td>
            </tr>
          ) : (
            itens.map((item) => (
              <tr key={item.id}>
                <td style={{ padding: 12 }}>{item.nome}</td>
                <td style={{ padding: 12 }}>{item.descricao}</td>
                <td style={{ padding: 12 }}>{item.qtd}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}