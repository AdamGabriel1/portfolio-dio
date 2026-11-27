// Tipo do certificado gerado pelo gerar_catalogo.py
export interface Certificado {
  arquivo: string;
  tipo: "Curso" | "Bootcamp/Formação";
  titulo: string;
  carga_horaria: number;
  data_emissao: string; // "DD de MêsMês de AAAA" ou ISO
  codigo_validacao: string;
}
