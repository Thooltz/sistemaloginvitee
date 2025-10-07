import { useEffect, useState } from "react";
import type { CSSProperties } from "react";

export type Categoria = "eletronico" | "limpeza" | "comida" | "escritorio" | "outros";
export type Status = "ativo" | "inativo";

export type ItemBase = {
  nome: string;
  descricao?: string;
  qtd?: number;
  categoria: Categoria;
  status: Status;
};

type Props = {
  isOpen: boolean;
  mode: "create" | "edit";
  initial?: ItemBase;                
  onClose: () => void;
  onSubmit: (data: ItemBase) => void; 
};

export default function ItemModal({ isOpen, mode, initial, onClose, onSubmit }: Props) {
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [qtd, setQtd] = useState<number>(1);
  const [categoria, setCategoria] = useState<Categoria>("outros");
  const [status, setStatus] = useState<Status>("ativo");

  // sincroniza quando abrir para editar
  useEffect(() => {
    if (isOpen) {
      setNome(initial?.nome ?? "");
      setDescricao(initial?.descricao ?? "");
      setQtd(initial?.qtd ?? 1);
      setCategoria(initial?.categoria ?? "outros");
      setStatus(initial?.status ?? "ativo");
    }
  }, [isOpen, initial]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome.trim()) return;
    onSubmit({ nome, descricao, qtd, categoria, status });
    onClose();
  };

 
  const overlay: CSSProperties = {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 999,
    backdropFilter: "blur(4px)",
  };
  const container: CSSProperties = {
    width: "100%",
    maxWidth: 420,
    background: "#fff",
    color: "#000",
    borderRadius: 16,
    padding: 24,
    boxShadow: "0 0 30px rgba(0,0,0,0.2)",
  };
  const label: CSSProperties = { fontSize: 14, fontWeight: 600, marginBottom: 6 };
  const input: CSSProperties = {
    width: "100%",
    padding: "10px 12px",
    borderRadius: 8,
    border: "none",
    background: "#0e1625",
    color: "#fff",
    outline: "none",
  };
  const selectStyle: CSSProperties = { ...input };
  const textarea: CSSProperties = { ...input, minHeight: 90, resize: "none" };
  const rowBtns: CSSProperties = { display: "flex", gap: 8, marginTop: 12 };
  const btn: CSSProperties = { flex: 1, padding: "10px 12px", borderRadius: 8, border: "none", cursor: "pointer", fontWeight: 700 };

  return (
    <div style={overlay} onClick={onClose}>
      <div style={container} onClick={(e) => e.stopPropagation()}>
        <h2 style={{ textAlign: "center", margin: "0 0 16px", fontWeight: 800 }}>
          {mode === "edit" ? "Editar Item" : "Cadastrar Item"}
        </h2>

        <form onSubmit={handleSubmit} style={{ display: "grid", gap: 10 }}>
          <div>
            <div style={label}>Nome *</div>
            <input style={input} value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Ex.: Teclado Mecânico" required />
          </div>

          <div>
            <div style={label}>Descrição</div>
            <textarea style={textarea} value={descricao} onChange={(e) => setDescricao(e.target.value)} placeholder="Detalhes do item" />
          </div>

          <div>
            <div style={label}>Quantidade</div>
            <input style={input} type="number" min={1} value={qtd} onChange={(e) => setQtd(Number(e.target.value))} />
          </div>

          <div>
            <div style={label}>Categoria</div>
            <select style={selectStyle} value={categoria} onChange={(e) => setCategoria(e.target.value as Categoria)}>
              <option value="eletronico">Corinthians</option>
              <option value="limpeza">Produtos de Limpeza</option>
              <option value="comida">Comida</option>
              <option value="escritorio">Escritório</option>
              <option value="outros">Outros</option>
            </select>
          </div>

          <div>
            <div style={label}>Status</div>
            <select style={selectStyle} value={status} onChange={(e) => setStatus(e.target.value as Status)}>
              <option value="ativo">Ativo</option>
              <option value="inativo">Inativo</option>
            </select>
          </div>

          <div style={rowBtns}>
            <button type="submit" style={{ ...btn, background: "#0066ff", color: "#fff" }}>
              {mode === "edit" ? "Salvar" : "Cadastrar"}
            </button>
            <button type="button" onClick={onClose} style={{ ...btn, background: "#e9eef7" }}>
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
