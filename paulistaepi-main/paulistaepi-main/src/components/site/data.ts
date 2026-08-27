import detectorGasesImg from "@/assets/4-gases-com-bomba-2-2.webp.asset.json";
import tripeImg from "@/assets/locacao-de-tripe-de-resgate-para-espaco-confinado.jpg.asset.json";
import insufladorImg from "@/assets/Insuflador.jpg.asset.json";
import kitEspacoConfinadoImg from "@/assets/kit-espaco-confinado.webp.asset.json";
import episVendaImg from "@/assets/epis-venda.webp.asset.json";
import treinamentosImg from "@/assets/treinamentos-nrs.png.asset.json";

export const WHATSAPP_1 = "5581981761731";
export const WHATSAPP_2 = "5581983645203";
export const PHONE_1_LABEL = "(81) 98176-1731";
export const PHONE_2_LABEL = "(81) 98364-5203";
export const ADDRESS = "R. Trinta e Seis, Maranguape I, Paulista - PE, CEP 53441-165";
export const MAPS_LINK = "https://maps.app.goo.gl/zeEFqNCSFVcirGbUA";

export function waLink(message: string, number: string = WHATSAPP_1) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export type CatalogItem = {
  id: string;
  icon:
    | "detector"
    | "tripe"
    | "exaustor"
    | "treinamento"
    | "equipamentos"
    | "epi";
  name: string;
  description: string;
  badge?: string;
  message: string;
  image?: string;
};

/** Catálogo principal — para adicionar um novo item, basta incluir um objeto nesta lista. */
export const CATALOG: CatalogItem[] = [
  {
    id: "detector-gases",
    icon: "detector",
    name: "Locação de Detector de Gases",
    description:
      "Detectores multigás portáteis (O₂, LEL, H₂S, CO) calibrados e com certificado de calibração vigente. Ideais para liberação de espaço confinado e monitoramento contínuo em campo.",
    badge: "Calibrado",
    message: "Olá! Gostaria de um orçamento para locação de detector de gases.",
    image: detectorGasesImg.url,
  },
  {
    id: "tripe",
    icon: "tripe",
    name: "Locação de Tripé para Espaço Confinado",
    description:
      "Tripés de resgate em alumínio com guincho e trava-quedas retrátil, para acesso e içamento vertical conforme a NR-33. Montagem rápida e inspeção documentada a cada locação.",
    badge: "NR-33",
    message: "Olá! Gostaria de um orçamento para locação de tripé para espaço confinado.",
    image: tripeImg.url,
  },
  {
    id: "exaustor",
    icon: "exaustor",
    name: "Locação de Exaustor e Insuflador de Espaço Confinado",
    description:
      "Ventiladores portáteis com dutos flexíveis para exaustão de gases e insuflação de ar limpo. Garantem a renovação do ar antes e durante a permanência na área confinada.",
    message:
      "Olá! Gostaria de um orçamento para locação de exaustor e insuflador de espaço confinado.",
    image: insufladorImg.url,
  },
  {
    id: "treinamentos",
    icon: "treinamento",
    name: "Treinamentos das NRs e Normas",
    description:
      "Capacitação em todas as Normas Regulamentadoras aplicáveis à sua operação, na sua empresa ou em nossa estrutura. Todo treinamento inclui certificado.",
    badge: "Certificado incluso",
    message: "Olá! Gostaria de informações sobre os treinamentos de NRs com certificado.",
    image: treinamentosImg.url,
  },
  {
    id: "equipamentos",
    icon: "equipamentos",
    name: "Locação de Equipamentos",
    description:
      "Linha completa para obras, paradas e manutenções: filtrante de ar mandado, rádio comunicação Motorola, iluminação e demais equipamentos de segurança sob demanda.",
    message: "Olá! Gostaria de um orçamento para locação de equipamentos.",
    image: kitEspacoConfinadoImg.url,
  },
  {
    id: "epis",
    icon: "epi",
    name: "Venda de EPIs",
    description:
      "Luvas em geral, óculos de proteção, cinto, capacete e protetor auricular, todos com Certificado de Aprovação. Fornecimento avulso ou por contrato de reposição.",
    message: "Olá! Gostaria de um orçamento para venda de EPIs.",
    image: episVendaImg.url,
  },
];

export const NR_BADGES = [
  { code: "NR-33", label: "Espaço Confinado" },
  { code: "NR-35", label: "Trabalho em Altura" },
  { code: "NR-06", label: "EPI" },
  { code: "NR-10", label: "Segurança em Eletricidade" },
  { code: "NR-12", label: "Máquinas e Equipamentos" },
  { code: "NR-18", label: "Construção Civil" },
];
