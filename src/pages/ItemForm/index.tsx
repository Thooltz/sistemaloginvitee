import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/Button";

type Item = {
  id: string;
  nome: string;
  descricao?: string;
  qtd: number;
};

const STORAGE_KEY = "itens";

const getItens = (): Item[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw) as Item[];
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
};
const setItens = (itens: Item[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(itens));
};

export default function ItemForm() {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();

  const editando = useMemo(() => Boolean(id), [id]);

  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [qtd, setQtd] = useState<number>(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!editando || !id) return;
    const itens = getItens();
    const item = itens.find((i) => i.id === id);
    if (!item) {
      navigate("/home", { replace: true });
      return;
    }
    setNome(item.nome ?? "");
    setDescricao(item.descricao ?? "");
    setQtd(typeof item.qtd === "number" ? item.qtd : 1);
  }, [editando, id, navigate]);

  function handleCancel() {
    navigate("/home");
  }

  function sanitizeQtd(v: number) {
    if (!Number.isFinite(v)) return 0;
    return Math.max(0, Math.floor(v));
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!nome.trim()) {
      alert("Nome é obrigatório.");
      return;
    }

    setLoading(true);
    try {
      const itens = getItens();
      if (editando && id) {
        const atualizados = itens.map((i) =>
          i.id === id
            ? {
                ...i,
                nome: nome.trim(),
                descricao: descricao.trim(),
                qtd: sanitizeQtd(qtd),
              }
            : i
        );
        setItens(atualizados);
      } else {
        const novo: Item = {
          id: String(Date.now()),
          nome: nome.trim(),
          descricao: descricao.trim(),
          qtd: sanitizeQtd(qtd),
        };
        setItens([novo, ...itens]);
      }

      navigate("/home");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#f1f5f9",
        padding: 16,
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          width: "100%",
          maxWidth: 420,
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: 12,
          padding: 20,
          boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
          display: "grid",
          gap: 12,
        }}
      >
        <h2
          style={{
            margin: "0 0 4px",
            textAlign: "center",
            color: "black",
            fontWeight: 800,
            letterSpacing: 0.2,
          }}
        >
          {editando ? "Editar Item" : "Cadastrar Item"}
        </h2>

        <label style={{ display: "grid", gap: 6 }}>
          <span style={{ color: "#111827", fontSize: 14 }}>Nome *</span>
          <input
            placeholder="Ex.: Teclado Mecânico"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
            autoFocus
            style={inputStyle}
          />
        </label>

        <label style={{ display: "grid", gap: 6 }}>
          <span style={{ color: "#111827", fontSize: 14 }}>Descrição</span>
          <textarea
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            rows={4}
            placeholder="Detalhes do item"
            style={{ ...inputStyle, resize: "vertical" }}
          />
        </label>

        <label style={{ display: "grid", gap: 6 }}>
          <span style={{ color: "#111827", fontSize: 14 }}>Quantidade</span>
          <input
            type="number"
            min={0}
            value={qtd}
            onChange={(e) => setQtd(sanitizeQtd(Number(e.target.value)))}
            style={inputStyle}
          />
        </label>

        <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
          <Button Text={editando ? "Salvar" : "Cadastrar"} Type="submit" disabled={loading} />
          <Button Text="Cancelar" onClick={handleCancel} Type="button" disabled={loading} />
        </div>
      </form>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "10px 12px",
  borderRadius: 8,
  border: "1px solid #cbd5e1",
  background: "#111827",
  color: "#ffffff",
  outline: "none",
};
