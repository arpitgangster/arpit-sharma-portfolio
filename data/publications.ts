export interface Publication {
  title: string;
  researchArea: string;
  description: string;
  status: string;
  year: string;
}

export const publications: Publication[] = [
  {
    title:
      "An Empirical Study on the Impact of Feature Engineering Techniques on Machine Learning Model Performance",

    researchArea: "Machine Learning • Feature Engineering",

    description:
      "A comparative study evaluating the impact of various feature engineering techniques on the performance of machine learning models across multiple datasets.",

    status: "Under Review",

    year: "2025",
  },

  {
    title:
      "An Intelligent Shell Interface Using NLP and RNN for Natural Language Command Execution",

    researchArea: "NLP • Deep Learning • Operating Systems",

    description:
      "An AI-powered shell that interprets natural language commands using NLP and RNN models, enabling intuitive interaction with Linux systems.",

    status: "Under Review",

    year: "2026",
  },
];