export const formSchema = [
  {
    sectionTitle: "Seção Inicial",
    sectionSubtitle: "",
    fields: [
      {
        name: "title-init",
        label: "Título",
        type: "text",
        required: true,
      },
      {
        name: "description-init",
        label: "Descrição",
        type: "text",
        required: true,
      },      
      {
        name: "message-garca",
        label: "Mensagem sobre o curso, cidade de Garça",
        type: "text",
        required: true,
      },      
      {
        name: "message-marilia",
        label: "Mensagem sobre o curso, cidade de Marilía",
        type: "text",
        required: true,
      },
    ],
  },
  {
    sectionTitle: "Seção Vídeo",
    sectionSubtitle: "",
    fields: [
      {
        name: "title-video",
        label: "Título",
        type: "text",
        required: true,
      },
    ],
  },
  {
    sectionTitle: "Seção Não é sorte. É decisão.",
    sectionSubtitle: "",
    fields: [
      {
        name: "title-decisao",
        label: "Título",
        type: "text",
        required: true,
      },
      {
        name: "description-decisao",
        label: "Descrição",
        type: "text",
        required: true,
      },
    ],
  },
];
