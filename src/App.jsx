import { useState, useRef, useEffect } from "react";
import { Briefcase, FileText, Layers } from "lucide-react";
import FormRHF from "./components/FormRHF";
import FormStandard from "./components/FormStandard";

function App() {
  const [activeTab, setActiveTab] = useState("rhf");
  const [submittedData, setSubmittedData] = useState(null);

  const renderCount = useRef(0);
  renderCount.current += 1;

  useEffect(() => {
    console.log(`🔄 App.jsx renderizado #${renderCount.current}`);
  });

  const handleFormSubmit = (data) => {
    setSubmittedData(data);
  };

  return (
    <div className="app-container">
      {/* Cabeçalho */}
      <header className="app-header">
        <div className="app-title-badge">
          <Briefcase size={14} />
          <span>Painel do Recrutador</span>
        </div>
        <h1>Cadastro de Vagas</h1>
        <p>
          Preencha as informações da vaga de emprego para cadastrá-la no
          sistema. Compare a performance e o código.
        </p>
      </header>

      {/* Grid do Dashboard */}
      <main className="dashboard-grid">
        {/* Coluna Esquerda: Abas de Formulário */}
        <section className="form-column">
          <div className="tab-bar">
            <button
              type="button"
              className={`tab-btn ${activeTab === "rhf" ? "active" : ""}`}
              onClick={() => setActiveTab("rhf")}
            >
              <span>Com React Hook Form</span>
              <span className="badge-rhf" style={{ marginLeft: "auto", fontSize: "0.7rem" }}>RHF</span>
            </button>
            <button
              type="button"
              className={`tab-btn ${activeTab === "standard" ? "active" : ""}`}
              onClick={() => setActiveTab("standard")}
            >
              <span>Sem React Hook Form</span>
              <span
                className="badge-state"
                style={{
                  marginLeft: "auto",
                  fontSize: "0.7rem",
                  backgroundColor: "rgba(168, 85, 247, 0.1)",
                  color: "var(--secondary)",
                  border: "1px solid rgba(168, 85, 247, 0.2)",
                }}
              >
                useState
              </span>
            </button>
          </div>

          <div style={{ display: activeTab === "rhf" ? "block" : "none" }}>
            <FormRHF onSubmitSuccess={handleFormSubmit} />
          </div>

          <div style={{ display: activeTab === "standard" ? "block" : "none" }}>
            <FormStandard onSubmitSuccess={handleFormSubmit} />
          </div>
        </section>

        {/* Coluna Direita: Painel de Métricas e Comparativo */}
        <aside className="sidebar-container">
          {/* Métricas de Performance */}
          <section className="glass-card">
            <h3 className="form-section-title">
              <Layers size={18} />
              <span>Métricas de Performance</span>
            </h3>

            <div className="explanation-list">
              <div className="explanation-item">
                <div className="explanation-header">
                  <span>React Hook Form</span>
                  <span className="badge-rhf">Re-renders</span>
                </div>
                <p
                  style={{
                    fontSize: "2rem",
                    fontWeight: "800",
                    color: "var(--success)",
                    margin: "0.5rem 0",
                  }}
                >
                  <span id="render-count-rhf">0</span>
                </p>
                <p>
                  Otimizado! Usa componentes não controlados e referências. Digitar
                  nos campos não causa novas renderizações da tela inteira.
                </p>
              </div>

              <div className="explanation-item">
                <div className="explanation-header">
                  <span>Estado Controlado (useState)</span>
                  <span
                    className="badge-state"
                    style={{
                      backgroundColor: "rgba(168, 85, 247, 0.1)",
                      color: "var(--secondary)",
                      border: "1px solid rgba(168, 85, 247, 0.2)",
                    }}
                  >
                    Re-renders
                  </span>
                </div>
                <p
                  style={{
                    fontSize: "2rem",
                    fontWeight: "800",
                    color: "var(--secondary)",
                    margin: "0.5rem 0",
                  }}
                >
                  <span id="render-count-standard">0</span>
                </p>
                <p>
                  Re-renderiza o componente do formulário inteiro a cada tecla digitada
                  (onChange atualiza o estado a todo momento).
                </p>
              </div>
            </div>
          </section>

          {/* Dados de visualização JSON */}
          <section className="glass-card">
            <h3 className="form-section-title">
              <FileText size={18} />
              <span>Dados Enviados (JSON)</span>
            </h3>
            {submittedData ? (
              <div className="json-preview-container">
                <pre className="json-preview">
                  {JSON.stringify(submittedData, null, 2)}
                </pre>
              </div>
            ) : (
              <div className="empty-preview-state">
                <FileText size={32} />
                <p>Envie o formulário ativo para visualizar os dados em tempo real.</p>
              </div>
            )}
          </section>

          {/* Comparativo Geral */}
          <section className="glass-card">
            <h3 className="form-section-title">
              <Layers size={18} />
              <span>Comparativo Técnico</span>
            </h3>
            <div className="comparison-table-wrapper">
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th>Critério</th>
                    <th>Com RHF</th>
                    <th>Sem RHF (useState)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>Rendimento</strong>
                    </td>
                    <td>Muito alto (sem re-renders no input)</td>
                    <td>Médio/Baixo (re-renderiza no input)</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Validação</strong>
                    </td>
                    <td>Resolver Nativo (Zod)</td>
                    <td>Manual via safeParse do Zod</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Arrays Dinâmicos</strong>
                    </td>
                    <td>Fácil (`useFieldArray`)</td>
                    <td>Manual (Cópia e filtros de estados)</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Código / Boilerplate</strong>
                    </td>
                    <td>Reduzido</td>
                    <td>Extenso (muitos handlers de estado)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </aside>
      </main>
    </div>
  );
}

export default App;
