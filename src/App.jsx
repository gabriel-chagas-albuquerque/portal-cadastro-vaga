import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { jobSchema } from "./schemas/jobSchema";
import {
  Briefcase,
  Plus,
  Trash2,
  AlertCircle,
  FileText,
  Layers,
} from "lucide-react";
import { useRef, useEffect } from "react";

function App() {
  const renderCount = useRef(0);

useEffect(() => {
  renderCount.current += 1;
  console.log(`🔄 Re-renderização #${renderCount.current}`);
});

  // Inicializando o useForm com o Resolver do Zod
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(jobSchema),
    mode: "onSubmit",
    defaultValues: {
      title: "",
      company: "",
      salary: "",
      requirements: [{ value: "" }],
    },
  });

  // Controla o array dinâmico de requisitos
  const {
    fields: requirementFields,
    append: appendRequirement,
    remove: removeRequirement,
  } = useFieldArray({
    control,
    name: "requirements",
  });

  // Callback de submissão bem-sucedida
  const onSubmit = (data) => {
    console.log("Dados enviados:", data);
    alert(
      "Vaga cadastrada com sucesso! Verifique os dados no console do navegador.",
    );
  };

  const handleReset = () => {
    reset({
      title: "",
      company: "",
      salary: "",
      requirements: [{ value: "" }],
    });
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
          sistema.
        </p>
      </header>

      {/* Container Centralizado para o Formulário */}
      <main style={{ maxWidth: "600px", margin: "0 auto" }}>
        <section className="glass-card">
          <h2 className="form-section-title">
            <FileText size={20} />
            <span>Dados da Oportunidade</span>
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            {/* Informações Básicas */}
            <div className="form-grid">
              <div className="form-field col-span-2">
                <label htmlFor="title">
                  Título da Vaga <span className="required-star">*</span>
                </label>
                <input
                  id="title"
                  type="text"
                  placeholder="Ex: Desenvolvedor Front-end"
                  {...register("title")}
                  className={errors.title ? "error" : ""}
                />
                {errors.title && (
                  <span className="field-error">
                    <AlertCircle size={14} />
                    {errors.title.message}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="company">
                  Empresa <span className="required-star">*</span>
                </label>
                <input
                  id="company"
                  type="text"
                  placeholder="Ex: Digital College"
                  {...register("company")}
                  className={errors.company ? "error" : ""}
                />
                {errors.company && (
                  <span className="field-error">
                    <AlertCircle size={14} />
                    {errors.company.message}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="salary">
                  Salário Mensal (R$) <span className="required-star">*</span>
                </label>
                <input
                  id="salary"
                  type="number"
                  placeholder="Ex: 8500"
                  {...register("salary")}
                  className={errors.salary ? "error" : ""}
                />
                {errors.salary && (
                  <span className="field-error">
                    <AlertCircle size={14} />
                    {errors.salary.message}
                  </span>
                )}
              </div>
            </div>

            {/* Requisitos Dinâmicos (useFieldArray) */}
            <div style={{ marginBottom: "2rem", marginTop: "1.5rem" }}>
              <h3
                className="form-section-title"
                style={{ fontSize: "1.1rem", marginBottom: "1rem" }}
              >
                <Layers size={18} />
                <span>
                  Requisitos <span className="required-star">*</span>
                </span>
              </h3>

              <div className="dynamic-list">
                {requirementFields.map((field, index) => (
                  <div key={field.id} className="dynamic-item">
                    <div className="dynamic-input-wrapper">
                      <input
                        {...register(`requirements.${index}.value`)}
                        placeholder={`Requisito #${index + 1} (Ex: Conhecimento em React)`}
                        className={
                          errors.requirements?.[index]?.value ? "error" : ""
                        }
                      />
                      {errors.requirements?.[index]?.value && (
                        <span className="field-error">
                          <AlertCircle size={14} />
                          {errors.requirements[index].value.message}
                        </span>
                      )}
                    </div>

                    {/* Botão de Excluir Requisito */}
                    {requirementFields.length > 1 && (
                      <button
                        type="button"
                        className="btn-danger-icon"
                        onClick={() => removeRequirement(index)}
                        title="Remover Requisito"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <button
                type="button"
                className="btn-add"
                onClick={() => appendRequirement({ value: "" })}
              >
                <Plus size={16} />
                Adicionar Requisito
              </button>

              {errors.requirements?.message && (
                <div className="field-error" style={{ marginTop: "0.5rem" }}>
                  <AlertCircle size={14} />
                  {errors.requirements.message}
                </div>
              )}
            </div>

            {/* Ações do Formulário */}
            <div
              style={{
                display: "flex",
                gap: "1rem",
                justifyContent: "flex-end",
                borderTop: "1px solid var(--border-color)",
                paddingTop: "1.5rem",
              }}
            >
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleReset}
              >
                Limpar
              </button>
              <button type="submit" className="btn btn-primary">
                Cadastrar Vaga
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}

export default App;
