// src/data/content.ts

export type ServiceCategory = "Unhas" | "Depilação" | "Cabelos";

export interface Service {
  name: string;
  price: string;
  desc: string;
  category: ServiceCategory;
}

export interface Testimonial {
  name: string;
  text: string;
}

export const contact = {
  whatsappUrl: "https://wa.me/5521981872757",
  whatsappLabel: "(21) 98187-2757",
  instagramUrl: "https://www.instagram.com/leni_manicure/",
  instagramLabel: "@leni_manicure",
};

export interface Brownie {
  name: string;
  desc: string;
}

// Monta o link do WhatsApp já com a mensagem escrita
export const whatsappWithText = (text: string) =>
  `${contact.whatsappUrl}?text=${encodeURIComponent(text)}`;

export const brownies: Brownie[] = [
  {
    name: "Brownie Tradicional",
    desc: "Casquinha crocante por fora e bem molhadinho por dentro.",
  },
  // {
  //   name: "Brownie com Sorvete",
  //   desc: "Servido com sorvete de creme. A sobremesa perfeita.",
  // },
  // {
  //   name: "Caixinha para Presente",
  //   desc: "Brownies embalados com carinho para presentear quem você ama.",
  // },
  {
    name: "Encomenda para Festas",
    desc: "Quantidades maiores para aniversários e comemorações.",
  },
];

export const services: Service[] = [
  // --- UNHAS ---
  {
    name: "Manicure (Mão)",
    price: "R$ 35,00",
    desc: "Cutilagem funda, esmaltação e hidratação.",
    category: "Unhas",
  },
  {
    name: "Pedicure (Pé)",
    price: "R$ 35,00",
    desc: "Cuidado completo para a saúde dos seus pés.",
    category: "Unhas",
  },
  {
    name: "Pé e Mão (Pacote)",
    price: "R$ 70,00",
    desc: "O combo perfeito para estar sempre pronta.",
    category: "Unhas",
  },

  // --- DEPILAÇÃO ---
  {
    name: "Meia Perna",
    price: "R$ 35,00",
    desc: "Pele lisinha do joelho para baixo.",
    category: "Depilação",
  },
  {
    name: "Perna Inteira",
    price: "R$ 70,00",
    desc: "Toque suave e liberdade total.",
    category: "Depilação",
  },
  {
    name: "Axila",
    price: "R$ 25,00",
    desc: "Higiene, conforto e durabilidade.",
    category: "Depilação",
  },
  {
    name: "Buço",
    price: "R$ 25,00",
    desc: "Remoção delicada dos pelos faciais.",
    category: "Depilação",
  },
  {
    name: "Contorno",
    price: "R$ 35,00",
    desc: "Acabamento perfeito para o desenho do rosto.",
    category: "Depilação",
  },

  // --- CABELOS ---
  {
    name: "Aplicação de Tinta",
    price: "R$ 35,00",
    desc: "Renove sua cor com aplicação profissional.",
    category: "Cabelos",
  },
  {
    name: "Botox Capilar",
    price: "A partir de R$ 130,00",
    desc: "Alinhamento dos fios, brilho e redução de volume.",
    category: "Cabelos",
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
