"use client";

import { useEffect, useState } from "react";
import { formSchema } from "@/data/defaultSections";

export default function DynamicForm() {
  const [formData, setFormData] = useState<Record<string, string | number | boolean | null>>({});
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/tegbe");
        if (res.ok) {
          const data = await res.json();
          if (data?.values) {
            setFormData(data.values);
            setEditing(true);
          }
        }
      } catch {
        setMessage({ type: "error", text: "Erro ao carregar os dados." });
        setShow(true);
      }
    };
    fetchData();
  }, []);

  // 🔹 Controla entrada/saída com animação
  useEffect(() => {
    if (message) {
      setShow(true);
      const timer = setTimeout(() => {
        setShow(false);
        setTimeout(() => setMessage(null), 500); // espera animação acabar antes de remover
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const handleChange = (name: string, value: string | number | boolean) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const method = editing ? "PATCH" : "POST";

    try {
      const res = await fetch("/api/tegbe", {
        method,
        body: JSON.stringify(formData),
        headers: { "Content-Type": "application/json" },
      });

      if (res.ok) {
        setMessage({
          type: "success",
          text: editing ? "✅ Dados atualizados com sucesso!" : "✅ Dados salvos com sucesso!",
        });
      } else {
        setMessage({
          type: "error",
          text: "❌ Ocorreu um erro ao salvar os dados.",
        });
      }
    } catch {
      setMessage({
        type: "error",
        text: "❌ Erro de conexão. Tente novamente.",
      });
    }
  };

  return (
    <div className="relative py-3">
      <form
        onSubmit={handleSubmit}
        className="max-w-xl mx-auto space-y-8 p-6 bg-white shadow rounded-2xl"
      >
        {formSchema.map((section, i) => (
          <div key={i} className="space-y-4">
            <h2 className="text-xl font-bold">{section.sectionTitle}</h2>
            <p className="text-gray-600">{section.sectionSubtitle}</p>
            <div className="grid gap-4">
              {section.fields.map((field) => (
                <div key={field.name} className="flex flex-col">
                  <label htmlFor={field.name} className="mb-1 font-medium">
                    {field.label}
                  </label>

                  <input
                    id={field.name}
                    type={field.type}
                    required={field.required}
                    value={formData[field.name]?.toString() ?? ""}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    className="border rounded-lg p-2 focus:ring focus:ring-blue-400"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          {editing ? "Atualizar" : "Enviar"}
        </button>
      </form>

      {/* 🔹 Toast com animação */}
      {message && (
        <div
          className={`fixed bottom-6 right-6 px-4 py-3 rounded-lg shadow-lg text-sm font-medium transform transition-all duration-500 ${
            show
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6 pointer-events-none"
          } ${
            message.type === "success"
              ? "bg-green-100 text-green-700 border border-green-300"
              : "bg-red-100 text-red-700 border border-red-300"
          }`}
        >
          {message.text}
        </div>
      )}
    </div>
  );
}
