import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/Button/index.tsx";
import useAuth from "../../hooks/useAuth.tsx";
import * as C from "./styles.tsx";
import ItemModal from "../../components/ItemModal";
import type { ItemBase } from "../../components/ItemModal";



type Item = ItemBase & { id: string };

const STORAGE_KEY = "itens";
const getItens = (): Item[] => {
  try { return (JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]") as Item[]) || []; }
  catch { return []; }
};
const setItens = (itens: Item[]) => localStorage.setItem(STORAGE_KEY, JSON.stringify(itens));

export default function Home() {
  const navigate = useNavigate();
  const { signout } = (useAuth() as { signout?: () => void }) || {};

  const [itens, setItensState] = useState<Item[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [mode, setMode] = useState<"create" | "edit">("create");
  const [editing, setEditing] = useState<Item | null>(null);

  useEffect(() => { setItensState(getItens()); }, []);

  const handleLogout = () => { if (typeof signout === "function") signout(); navigate("/"); };

  const openCreate = () => { setMode("create"); setEditing(null); setModalOpen(true); };
  const openEdit = (item: Item) => { setMode("edit"); setEditing(item); setModalOpen(true); };
  const closeModal = () => setModalOpen(false);

  const handleCreate = (data: ItemBase) => {
    const novo: Item = { id: crypto.randomUUID(), ...data };
    const list = [novo, ...itens];
    setItens(list); setItensState(list);
  };

  const handleSaveEdit = (data: ItemBase) => {
    if (!editing) return;
    const list = itens.map(i => i.id === editing.id ? { ...editing, ...data } : i);
    setItens(list); setItensState(list);
  };

  const handleSubmit = (data: ItemBase) => {
    mode === "create" ? handleCreate(data) : handleSaveEdit(data);
  };

  const handleDelete = (id: string) => {
    const list = itens.filter(i => i.id !== id);
    setItens(list); setItensState(list);
  };

  return (
    <C.Container>
      <C.Shell>
        <C.Hero>
          <h1>Inventário</h1>
          <C.Subtitle>Gerencie seus itens de forma simples e rápida.</C.Subtitle>
          <C.Actions>
            <Button Text="➕ Novo Item" Type="button" onClick={openCreate} />
            <Button Text="Sair" Type="button" onClick={handleLogout} />
          </C.Actions>
        </C.Hero>

        <C.Card>
          <C.CardHeader>
            <h2>Lista de Itens</h2>
            <Button Text="Adicionar" Type="button" onClick={openCreate} />
          </C.CardHeader>

          {itens.length === 0 ? (
            <C.Empty>
              <div className="icon">🗒️</div>
              <h3>Nenhum item cadastrado</h3>
              <p>Comece criando um item novo.</p>
              <Button Text="Criar primeiro item" Type="button" onClick={openCreate} />
            </C.Empty>
          ) : (
            <C.List>
              {itens.map((item) => (
                <C.Row key={item.id}>
                  <C.RowLeft>
                    <C.ItemTitle>{item.nome}</C.ItemTitle>
                    {item.descricao && <C.ItemDesc>{item.descricao}</C.ItemDesc>}
                    <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
                      <C.Badge>Qtd: {item.qtd ?? "-"}</C.Badge>
                      <C.Badge>Categoria: {item.categoria}</C.Badge>
                      <C.Badge>Status: {item.status}</C.Badge>
                    </div>
                  </C.RowLeft>

                  <C.RowRight>
                    <C.RowActions>
                      <Button Text="Editar" Type="button" onClick={() => openEdit(item)} />
                      <Button Text="Deletar" Type="button" onClick={() => handleDelete(item.id)} />
                    </C.RowActions>
                  </C.RowRight>
                </C.Row>
              ))}
            </C.List>
          )}
        </C.Card>
      </C.Shell>

      
      <ItemModal
        isOpen={modalOpen}
        mode={mode}
        initial={editing ?? undefined}
        onClose={closeModal}
        onSubmit={(data) => { handleSubmit(data); closeModal(); }}
      />
    </C.Container>
  );
}
