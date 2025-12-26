// src/data/content.ts

export interface Service {
  name: string;
  price: string;
  desc: string;
}

export interface Testimonial {
  name: string;
  text: string;
}

export const services: Service[] = [
  // --- UNHAS ---
  {
    name: "Manicure (Mão)",
    price: "R$ 35,00",
    desc: "Cutilagem funda, esmaltação e hidratação.",
  },
  {
    name: "Pedicure (Pé)",
    price: "R$ 35,00",
    desc: "Cuidado completo para a saúde dos seus pés.",
  },
  {
    name: "Pé e Mão (Pacote)",
    price: "R$ 70,00",
    desc: "O combo perfeito para estar sempre pronta.",
  },

  // --- DEPILAÇÃO ---
  {
    name: "Depilação - Meia Perna",
    price: "R$ 35,00",
    desc: "Pele lisinha do joelho para baixo.",
  },
  {
    name: "Depilação - Perna Inteira",
    price: "R$ 70,00",
    desc: "Toque suave e liberdade total.",
  },
  {
    name: "Depilação - Axila",
    price: "R$ 25,00",
    desc: "Higiene, conforto e durabilidade.",
  },
  {
    name: "Depilação - Buço",
    price: "R$ 25,00",
    desc: "Remoção delicada dos pelos faciais.",
  },
  {
    name: "Depilação - Contorno",
    price: "R$ 35,00",
    desc: "Acabamento perfeito para o desenho do rosto.",
  },

  // --- CABELOS ---
  {
    name: "Aplicação de Tinta",
    price: "R$ 35,00",
    desc: "Renove sua cor com aplicação profissional.",
  },
  {
    name: "Botox Capilar",
    price: "A partir de R$ 130,00",
    desc: "Alinhamento dos fios, brilho e redução de volume.",
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Ana Silva",
    text: "A Leni é maravilhosa! Minhas unhas nunca duraram tanto. O atendimento é impecável.",
  },
  {
    name: "Carla Souza",
    text: "Amei o ambiente e a delicadeza no trabalho. Virei cliente fiel!",
  },
  {
    name: "Mariana Lima",
    text: "Fiz o Botox Capilar e o resultado foi incrível! Meu cabelo ficou super alinhado e com um brilho maravilhoso.",
  },
];
