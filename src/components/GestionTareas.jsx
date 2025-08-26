import { useEffect, useMemo, useRef, useState } from "react";

export function AppTareas() {
  // ---- estado principal ----
  const [tasks, setTasks] = useState([]);         // lista de tareas
  const [loading, setLoading] = useState(false);  // estado de carga
  const [error, setError] = useState("");         // estado de error (por si lo necesitas)
  const [text, setText] = useState("");           // texto del input para nueva tarea
  const [query, setQuery] = useState("");         // texto del buscador

  // ---- referencia para enfocar el input al agregar ----
  const inputRef = useRef(null);

  
  useEffect(() => {
    setLoading(true);
    setError("");

    const Data = [
      { id: 1, text: "Aprender React", done: false },
      { id: 2, text: "Practicar hooks", done: true },
      { id: 3, text: "Hacer app de tareas", done: false },
    ];

    const timer = setTimeout(() => {
      setTasks(Data);
      setLoading(false);
    }, 600); // pequeño retraso para simular red

    return () => clearTimeout(timer);
  }, []);

  // ---- useMemo: filtrar por la búsqueda ----
  const filteredTasks = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return tasks;
    return tasks.filter((t) => t.text.toLowerCase().includes(q));
  }, [tasks, query]);

  
  function handleAdd(e) {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;

    const newTask = { id: Date.now(), text: value, done: false };
    setTasks((prev) => [newTask, ...prev]);
    setText("");
    // useRef: volver a enfocar el input al terminar de agregar
    inputRef.current?.focus();
  }

  function toggleDone(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  function removeTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  
  return (
    <div
      style={{
        fontFamily: "system-ui, sans-serif",
        maxWidth: 680,
        margin: "2rem auto",
        padding: "1rem",
      }}
    >
      <h1 style={{ marginBottom: 8 }}>Gestor de Tareas</h1>

      {/* buscador */}
      <input
        placeholder="Buscar tareas..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ width: "100%", padding: 8, marginBottom: 12 }}
      />

      {/* formulario para agregar */}
      <form onSubmit={handleAdd} style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input
          ref={inputRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Nueva tarea..."
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit" style={{ padding: "8px 12px" }}>Agregar</button>
      </form>

      {/* estados de carga / error */}
      {loading && <p>Cargando tareas...</p>}
      {error && <p style={{ color: "crimson" }}>{error}</p>}

      {/* lista */}
      <ul style={{ listStyle: "none", padding: 0, marginTop: 8 }}>
        {filteredTasks.map((t) => (
          <li
            key={t.id}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "8px 10px",
              border: "1px solid #ddd",
              borderRadius: 8,
              marginBottom: 8,
            }}
          >
            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type="checkbox"
                checked={t.done}
                onChange={() => toggleDone(t.id)}
              />
              <span style={{ textDecoration: t.done ? "line-through" : "none" }}>
                {t.text}
              </span>
            </label>

            <button onClick={() => removeTask(t.id)} style={{ padding: "6px 10px" }}>
              Eliminar
            </button>
          </li>
        ))}
      </ul>

      <p style={{ marginTop: 12, fontSize: 14 }}>
        Total: {tasks.length} · Mostrando: {filteredTasks.length}
      </p>
    </div>
  );
}
