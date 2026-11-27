// Funções puras — sem 'fs', sem 'path'. Podem ser importadas em Client Components.
import type { Certificado } from "@/types/certificado";

/** Extrai o ano de uma string de data_emissao como "13 de Fevereiro de 2026" ou "2026-02-13". */
export function extrairAno(dataEmissao: string): string {
  if (!dataEmissao) return "Desconhecido";
  const isoMatch = dataEmissao.match(/^(\d{4})/);
  if (isoMatch) return isoMatch[1];
  const ptMatch = dataEmissao.match(/\b(20\d{2})\b/);
  if (ptMatch) return ptMatch[1];
  return "Desconhecido";
}

/** Categorias de área derivadas do título do certificado. */
export function categorizarCertificado(c: Certificado): string {
  const t = c.titulo.toLowerCase();
  if (/angular|react|frontend|html|css|pokedex|blog|buzzfeed/.test(t))
    return "Frontend";
  if (/java\b|spring|jpa|hibernate|jdbc|gradle|maven|liquibase/.test(t))
    return "Java / Spring";
  if (
    /node|express|fastify|api rest|rest api|champions|f1|podcast|shopee|cpf|qr/.test(t)
  )
    return "Node.js / APIs";
  if (/typescript|javascript\b/.test(t)) return "TypeScript / JS";
  if (/python|machine learning|tensorflow|sklearn/.test(t)) return "Python / ML";
  if (/\.net|c#|asp\.net|minimal api|blazor/.test(t)) return ".NET / C#";
  if (
    /docker|kubernetes|terraform|azure pipelines|devops|iac|linux|vm|máquina virtual/.test(
      t,
    )
  )
    return "DevOps / IaC";
  if (/azure|cloud|aws|gcp|nuvem|blob|cosmos|functions/.test(t)) return "Cloud";
  if (
    /segurança|security|phishing|malware|brute|crypt|ransomware|cipher/.test(t)
  )
    return "Segurança";
  if (
    /\bia\b|inteligência artificial|llm|gpt|copilot|prompt|generativa|machine|openai|chatgpt/.test(
      t,
    )
  )
    return "IA / LLMs";
  if (/neo4j|grafo|cypher|graph/.test(t)) return "Grafos / Neo4j";
  if (/blockchain|solidity|token|nft|dao|web3/.test(t)) return "Blockchain";
  if (/sql|banco de dados|relacional|postgresql|mysql|mongodb/.test(t))
    return "Banco de Dados";
  if (
    /bootcamp|formação|lançamento|avalie/.test(t) ||
    c.tipo === "Bootcamp/Formação"
  )
    return "Bootcamp / Formação";
  return "Outros";
}

export interface CertificadosStats {
  total: number;
  porAno: Record<string, number>;
  porCategoria: Record<string, number>;
  porTipo: Record<string, number>;
  cargaHorariaTotal: number;
}

export function calcularStats(certs: Certificado[]): CertificadosStats {
  const porAno: Record<string, number> = {};
  const porCategoria: Record<string, number> = {};
  const porTipo: Record<string, number> = {};
  let cargaHorariaTotal = 0;

  for (const c of certs) {
    const ano = extrairAno(c.data_emissao);
    porAno[ano] = (porAno[ano] ?? 0) + 1;

    const cat = categorizarCertificado(c);
    porCategoria[cat] = (porCategoria[cat] ?? 0) + 1;

    porTipo[c.tipo] = (porTipo[c.tipo] ?? 0) + 1;

    cargaHorariaTotal += c.carga_horaria ?? 0;
  }

  return { total: certs.length, porAno, porCategoria, porTipo, cargaHorariaTotal };
}
