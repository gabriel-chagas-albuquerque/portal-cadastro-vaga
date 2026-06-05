import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { jobSchema } from "../schemas/jobSchema";
import {
  Plus,
  Trash2,
  AlertCircle,
  FileText,
  Layers,
} from "lucide-react";
import { useRef, useEffect } from "react";

export default function FormRHF({ onSubmitSuccess }) {
  const renderCount = useRef(0);
  renderCount.current += 1;

  useEffect(() => {
    const el = document.getElementById("render-count-rhf");
    if (el) {
      el.textContent = renderCount.current;
    }
  });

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

  const {
    fields: requirementFields,
    append: appendRequirement,
    remove: removeRequirement,
  } = useFieldArray({
    control,
    name: "requirements",
  });

  const onSubmit = (data) => {
    console.log("RHF - Dados enviados:", data);
    onSubmitSuccess(data);
    alert(
      "Vaga cadastrada com sucesso (React Hook Form)! Verifique os dados no console do navegador.",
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
    <section className="glass-card" style={{ animation: "scaleIn 0.3s ease-out" }}>
      <h2 className="form-section-title">
        <FileText size={20} />
        <span>Dados da Oportunidade (RHF)</span>
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* Informações Básicas */}
        <div className="form-grid">
          <div className="form-field col-span-2">
            <label htmlFor="rhf-title">
              Título da Vaga <span className="required-star">*</span>
            </label>
            <input
              id="rhf-title"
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
            <label htmlFor="rhf-company">
              Empresa <span className="required-star">*</span>
            </label>
            <input
              id="rhf-company"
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
            <label htmlFor="rhf-salary">
              Salário Mensal (R$) <span className="required-star">*</span>
            </label>
            <input
              id="rhf-salary"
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
  );
}
