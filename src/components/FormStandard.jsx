import { useState, useRef, useEffect } from "react";
import { jobSchema } from "../schemas/jobSchema";
import {
  Plus,
  Trash2,
  AlertCircle,
  FileText,
  Layers,
} from "lucide-react";

export default function FormStandard({ onSubmitSuccess }) {
  const renderCount = useRef(0);
  renderCount.current += 1;

  useEffect(() => {
    const el = document.getElementById("render-count-standard");
    if (el) {
      el.textContent = renderCount.current;
    }
  });

  const [formData, setFormData] = useState({
    title: "",
    company: "",
    salary: "",
    requirements: [{ value: "" }],
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRequirementChange = (index, value) => {
    setFormData((prev) => {
      const newRequirements = [...prev.requirements];
      newRequirements[index] = { ...newRequirements[index], value };
      return {
        ...prev,
        requirements: newRequirements,
      };
    });
  };

  const appendRequirement = () => {
    setFormData((prev) => ({
      ...prev,
      requirements: [...prev.requirements, { value: "" }],
    }));
  };

  const removeRequirement = (index) => {
    setFormData((prev) => ({
      ...prev,
      requirements: prev.requirements.filter((_, i) => i !== index),
    }));
    // Se houver erros no item removido, convém limpar/ajustar
    setErrors((prev) => {
      if (!prev.requirements) return prev;
      const newReqErrors = prev.requirements.filter((_, i) => i !== index);
      return {
        ...prev,
        requirements: newReqErrors,
      };
    });
  };

  const onSubmit = (e) => {
    e.preventDefault();

    const result = jobSchema.safeParse(formData);

    if (!result.success) {
      const newErrors = {};
      result.error.issues.forEach((issue) => {
        const path = issue.path;
        if (path[0] === "requirements") {
          if (path.length > 1) {
            const index = path[1];
            if (!newErrors.requirements) {
              newErrors.requirements = [];
            }
            newErrors.requirements[index] = { value: issue.message };
          } else {
            newErrors.requirements = { message: issue.message };
          }
        } else {
          newErrors[path[0]] = { message: issue.message };
        }
      });
      setErrors(newErrors);
    } else {
      setErrors({});
      console.log("Standard - Dados enviados:", result.data);
      onSubmitSuccess(result.data);
      alert(
        "Vaga cadastrada com sucesso (Estado Controlado)! Verifique os dados no console do navegador.",
      );
    }
  };

  const handleReset = () => {
    setFormData({
      title: "",
      company: "",
      salary: "",
      requirements: [{ value: "" }],
    });
    setErrors({});
  };

  return (
    <section className="glass-card" style={{ animation: "scaleIn 0.3s ease-out" }}>
      <h2 className="form-section-title">
        <FileText size={20} />
        <span>Dados da Oportunidade (useState)</span>
      </h2>

      <form onSubmit={onSubmit} noValidate>
        {/* Informações Básicas */}
        <div className="form-grid">
          <div className="form-field col-span-2">
            <label htmlFor="standard-title">
              Título da Vaga <span className="required-star">*</span>
            </label>
            <input
              id="standard-title"
              name="title"
              type="text"
              placeholder="Ex: Desenvolvedor Front-end"
              value={formData.title}
              onChange={handleInputChange}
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
            <label htmlFor="standard-company">
              Empresa <span className="required-star">*</span>
            </label>
            <input
              id="standard-company"
              name="company"
              type="text"
              placeholder="Ex: Digital College"
              value={formData.company}
              onChange={handleInputChange}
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
            <label htmlFor="standard-salary">
              Salário Mensal (R$) <span className="required-star">*</span>
            </label>
            <input
              id="standard-salary"
              name="salary"
              type="number"
              placeholder="Ex: 8500"
              value={formData.salary}
              onChange={handleInputChange}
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

        {/* Requisitos Dinâmicos */}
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
            {formData.requirements.map((field, index) => (
              <div key={index} className="dynamic-item">
                <div className="dynamic-input-wrapper">
                  <input
                    placeholder={`Requisito #${index + 1} (Ex: Conhecimento em React)`}
                    value={field.value}
                    onChange={(e) => handleRequirementChange(index, e.target.value)}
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
                {formData.requirements.length > 1 && (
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
            onClick={appendRequirement}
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
