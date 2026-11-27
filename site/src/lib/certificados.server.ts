// ATENÇÃO: este arquivo é server-only (usa 'fs').
// Não importe a partir de Client Components.
import "server-only";
import { promises as fs } from "fs";
import path from "path";
import type { Certificado } from "@/types/certificado";

/**
 * Lê o JSON gerado por gerar_catalogo.py direto do sistema de arquivos.
 * Funciona em build time e em runtime no servidor Next.js.
 * Coloque o arquivo em: site/public/data/certificados_dio.json
 */
export async function fetchCertificados(): Promise<Certificado[]> {
  const filePath = path.join(
    process.cwd(),
    "public",
    "data",
    "certificados_dio.json",
  );
  const raw = await fs.readFile(filePath, "utf-8");
  return JSON.parse(raw) as Certificado[];
}
