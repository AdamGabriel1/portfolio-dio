"""gerar_catalogo.py
===================
Script único que lê o banco SQLite (certificados_dio.db) e gera o arquivo
certificados_dio.json pronto para o index.html consumir.

Estratégia de extração de título (em ordem de prioridade):
  1. OVERRIDES manuais — apenas para os certificados onde o PDF tem OCR
     severamente corrompido (texto ilegível mesmo após extração).
  2. Extração via regex do campo texto_bruto — funciona para ~99% dos casos
     porque o texto_bruto captura a frase padrão da DIO:
       "concluiu [artigo] [tipo] TÍTULO com carga horária de N hora(s)."
  3. Título já salvo no banco — último recurso, pode ter espaços de OCR.

Execute:
  python gerar_catalogo.py

Saída:
  certificados_dio.json  — catálogo limpo para o index.html
"""

import json
import re
import sqlite3
from pathlib import Path

DB_PATH = Path("certificados_dio.db")
JSON_PATH = Path("certificados_dio.json")

# ---------------------------------------------------------------------------
# OVERRIDES: apenas para PDFs com OCR tão corrompido que nem o regex ajuda
# ---------------------------------------------------------------------------
OVERRIDES: dict[str, str] = {
    "Certificado DIO 242.pdf": "Algoritmos e Aprendizado de Máquina",
    "Certificado DIO 259.pdf": "O que é o GitHub Copilot?",
    "Certificado DIO 266.pdf": "Copilot, além da IDE",
    "Certificado DIO 270.pdf": "GitHub Copilot para Negócios",
    "Certificado DIO 279.pdf": "Trabalhando com o Azure Cosmos DB",
    "Certificado DIO 310.pdf": "Publicando Sua API REST na Railway",
    # Certificados onde texto_bruto tem lixo OCR intratável
    "Certificado DIO 239.pdf": "Introdução à Inteligência Artificial",
    "Certificado DIO 240.pdf": "Aplicações e Impacto da IA no Mundo Atual",
    "Certificado DIO 241.pdf": "Aplicações Práticas da Inteligência Artificial",
    "Certificado DIO 243.pdf": "Processamento de Linguagem Natural",
    "Certificado DIO 244.pdf": "Introdução a Modelos de Linguagem Baseados em Transformers",
    "Certificado DIO 245.pdf": "Visão Computacional",
    "Certificado DIO 246.pdf": "O que são IAs Generativas",
    "Certificado DIO 247.pdf": "Fundamentos de IAs Generativas e NLP",
    "Certificado DIO 248.pdf": "Natural ou Fake Natty? Como Vencer na Era das IAs Generativas!",
    "Certificado DIO 249.pdf": "Introdução à Engenharia de Prompts",
    "Certificado DIO 250.pdf": "Técnicas de Engenharia de Prompt",
    "Certificado DIO 251.pdf": "Escrevendo Prompts Eficazes",
    "Certificado DIO 252.pdf": "Técnicas de Criação de Prompts",
    "Certificado DIO 253.pdf": "Ferramentas e Plataformas da Microsoft Essenciais para a Engenharia de Prompts",
    "Certificado DIO 255.pdf": "Aplicações Práticas e Ferramentas de IAs",
    "Certificado DIO 258.pdf": "Introdução ao GitHub Copilot",
    "Certificado DIO 260.pdf": "Configurando e Usando o GitHub Copilot",
    "Certificado DIO 261.pdf": "Introdução ao GitHub Copilot",
    "Certificado DIO 263.pdf": "Copilot Chat: Como Utilizar?",
    "Certificado DIO 264.pdf": "Criando um Validador de Bandeiras de Cartão de Crédito com o GitHub Copilot",
    "Certificado DIO 265.pdf": "Começando a Usar o GitHub Copilot",
    "Certificado DIO 267.pdf": "Copilot, além de Gerar Código",
    "Certificado DIO 268.pdf": "Copilot e Licenciamento",
    "Certificado DIO 269.pdf": "IA, Ética e Você",
    "Certificado DIO 271.pdf": "Features Exclusivas do Business, Beta e Revisão Final",
    "Certificado DIO 274.pdf": "Explorando o Serviço de Aplicativo do Azure",
    "Certificado DIO 275.pdf": "Implementando o Azure Functions",
    "Certificado DIO 276.pdf": "Live de Lançamento: Bootcamp Microsoft Certification Challenge",
    "Certificado DIO 277.pdf": "Desenvolvimento de Aplicativos Web e Funções no Azure",
    "Certificado DIO 278.pdf": "Explorando o Armazenamento de Blobs do Azure",
    "Certificado DIO 280.pdf": "Armazenamento e Banco de Dados no Azure",
    "Certificado DIO 281.pdf": "Implementando Aplicativos de Contêiner no Azure",
    "Certificado DIO 282.pdf": "Implementando a Plataforma de Identidade da Microsoft",
    "Certificado DIO 283.pdf": "Contêineres e Identidade no Azure",
    "Certificado DIO 284.pdf": "Implementando Soluções de Nuvem Seguras",
    "Certificado DIO 286.pdf": "Desenvolvendo Soluções Baseadas em Eventos",
    "Certificado DIO 287.pdf": "Desenvolvendo Soluções Baseadas em Mensagem",
    "Certificado DIO 288.pdf": "Soluções Baseadas em Eventos e Mensagens",
    "Certificado DIO 290.pdf": "Segurança e Gerenciamento de API",
    "Certificado DIO 291.pdf": "Criando um Microsserviço Serverless para Validação de CPF",
    "Certificado DIO 292.pdf": "Solucionando Problemas usando o Application Insights",
    "Certificado DIO 293.pdf": "Implementando Cache para Soluções",
    "Certificado DIO 294.pdf": "Monitoramento e Cache no Azure",
    "Certificado DIO 295.pdf": "Criando um Gerenciador de Catálogos da Netflix com Azure Functions e Banco de Dados",
    "Certificado DIO 296.pdf": "Simulado Preparatório para o Exame AZ-204",
    "Certificado DIO 297.pdf": "Simulado Preparatório para o Exame AZ-204",
    "Certificado DIO 300.pdf": "Introdução à Plataforma Java",
    "Certificado DIO 301.pdf": "Ambiente de Desenvolvimento Java",
    "Certificado DIO 302.pdf": "Live de Lançamento - Decola Tech Avanade 2025",
    "Certificado DIO 303.pdf": "Setup de Ambiente Spring",
    "Certificado DIO 304.pdf": "Introdução a Aplicações REST",
    "Certificado DIO 305.pdf": "Introdução a Spring Framework com Spring Boot",
    "Certificado DIO 306.pdf": "Gerenciando Dependências com Maven e Gradle",
    "Certificado DIO 307.pdf": "Arquitetura de Aplicações REST com Spring Web",
    "Certificado DIO 308.pdf": "Adicionando Segurança a uma API REST com Spring Security",
    "Certificado DIO 309.pdf": "Criando uma API REST Documentada com Spring Web e Swagger",
    "Certificado DIO 311.pdf": "Desenvolvimento de APIs com Spring Framework",
    "Certificado DIO 312.pdf": "Introdução a Banco de Dados Relacionais (SQL)",
    "Certificado DIO 313.pdf": "JDBC: Explorando Persistência de Dados com Java",
    "Certificado DIO 314.pdf": "Persistência de Dados com Java, JPA e Hibernate",
    "Certificado DIO 315.pdf": "Criando seu Board de Tarefas com Java",
    "Certificado DIO 316.pdf": "Integração de Sistemas com Banco de Dados",
    "Certificado DIO 317.pdf": "Introdução a Angular 17+",
    "Certificado DIO 318.pdf": "Estrutura de Projetos Angular",
    "Certificado DIO 319.pdf": "Introdução a Angular",
    "Certificado DIO 320.pdf": "Criando um APP FullStack de Agendamento de Barbearia com Java e Angular",
    "Certificado DIO 321.pdf": "Trabalhando com Pipes no Angular",
    "Certificado DIO 322.pdf": "Trabalhando com Guards no Angular",
    "Certificado DIO 323.pdf": "Construindo Aplicações Angular",
    "Certificado DIO 324.pdf": "Avalie este Bootcamp 2025",
    "Certificado DIO 325.pdf": "Serviços Cloud com Foco em IA",
    "Certificado DIO 328.pdf": "A Era da IA: Machine Learning, LLMs, IA Generativa e Agentes",
    "Certificado DIO 331.pdf": "O Essencial Sobre Linux e Máquinas Virtuais",
    "Certificado DIO 363.pdf": "Criando APIs com Node.js",
    "Certificado DIO 364.pdf": "Recriando a API da Champions League com Node.js e Express",
}

# ---------------------------------------------------------------------------
# Padrões OCR de lixo para remover do título extraído (pós-processamento)
# ---------------------------------------------------------------------------
_LIXO_FRAGMENTOS = re.compile(
    r"(?:"
    # Assinaturas e cargos
    r"Generoso|Gustavo\s+Pe?rei?ra"
    r"|Chief\s+(?:Enterprise|Technology|Tech|Executive)\s+Officer"
    r"|Chief\s+Enteri.prise|Chiet\s+Enterprise|Chiel\s+Enterprise"
    r"|Gen\s*rnso|tGeneroso|aten\s*rnso|a\s+Generoso"
    r"|DIO\s*$"
    # Ruído OCR de assinatura
    r"|C'J'|__a|enefpm|enefpgc|TQSG|cenme|sprl|rnso"
    r"|hief\s+\[-"
    # Símbolos e marcadores típicos de OCR de PDF
    r"|ªª[%f&]|ªçâ|ªã|ªf\s|ª[#%][%&]|fgª%|ç€|ºbl|ºpt"
    r"|[ªº°¤¦§©«»¬®¯±²³¶·¸¹»¼½¾¿€]{2,}"
    # Fragmentos de logotipo / parceiros que aparecem no rodapé
    r"|-\s*DHIO|-\s*DIO\b|=\s*DIO\b"
    r")",
    re.IGNORECASE,
)

# Remover tokens soltos não-portugueses (1-3 chars que claramente são OCR)
_TOKEN_LIXO = re.compile(
    r"(?<!\w)"  # não precedido de letra
    r"(?:"
    r"[A-Z]{1,2}\s+(?=[A-Z])|"      # ex: "E E", "SA"
    r"[ªº°]+|"                        # ªº
    r"=\s*—|—\s*\.|–\s*\."          # marcadores
    r")"
    r"(?!\w)",
    re.IGNORECASE,
)

# Palavras grudadas: "CriandoumAPP" → "Criando um APP", "APIda" → "API da"
_GRUDADO = re.compile(
    r"([a-záéíóúâêôãõç])([A-ZÁÉÍÓÚÂÊÔÃÕÇ]{2,})"  # letra minúsc + MAIÚSC
)

# Corrigir OCR que espaçou letras: "l n t e g r a ç ã o" → "Integração"
# (apenas para palavras com letras individuais separadas)
_LETRAS_ESPAC = re.compile(r"(?<!\w)([A-Za-záéíóúâêôãõç])\s([A-Za-záéíóúâêôãõç])\s([A-Za-záéíóúâêôãõç])(?!\w)")


def _unir_letras_espac(titulo: str) -> str:
    """Une letras individuais espaçadas (OCR de fonte decorativa)."""
    # Repete até não haver mais mudanças
    for _ in range(5):
        novo = _LETRAS_ESPAC.sub(lambda m: m.group(1) + m.group(2) + m.group(3), titulo)
        if novo == titulo:
            break
        titulo = novo
    return titulo


def limpar_titulo(titulo: str) -> str:
    """Remove lixo OCR de um título já extraído."""
    if not titulo:
        return titulo

    # 1. Remove fragmentos conhecidos de lixo
    titulo = _LIXO_FRAGMENTOS.sub(" ", titulo)

    # 2. Remove tokens soltos
    titulo = _TOKEN_LIXO.sub(" ", titulo)

    # 3. Remove sequências de chars especiais soltas (ª#%, C'J', etc.)
    titulo = re.sub(r"[ªº°¤¦§©«»¬®¯±²³¶·¸¹»¼½¾¿€][^\w\s]{0,3}", " ", titulo)

    # 4. Remove prefixos de OCR comuns no início (=, —, <, >, ã, Ê, Ê —, etc.)
    titulo = re.sub(r"^[\s=<>!?:\"\'–—ãÊRÀÁÂÃ\.]+", "", titulo)

    # 5. Remove sufixos de lixo no final (DIO, =-, etc.)
    titulo = re.sub(r"[\s=<>!?:\"\'–—\.]+$", "", titulo)
    titulo = re.sub(r"\s*[-–]\s*(?:DIO|DHIO)\s*$", "", titulo, flags=re.IGNORECASE)

    # 6. Colapsa espaços múltiplos
    titulo = re.sub(r"\s{2,}", " ", titulo).strip()

    # 7. Remove pontuação estranha no início/fim
    titulo = titulo.strip(" .,-–—!:;\"'")

    return titulo


# ---------------------------------------------------------------------------
# Regex para extrair o título da frase estruturada do texto_bruto
# ---------------------------------------------------------------------------
_TIPO = (
    r"(?:o\s+curso|o\s+projeto|o\s+módulo|a\s+mentoria|a\s+formação"
    r"|o\s+bootcamp|a\s+trilha|o\s+desafio|a\s+masterclass|a\s+aceleração)"
)
_VERBO = r"(?:conclui[uú]|participou\s+d[oa])"

_PADROES = [
    # título delimitado por "com carga horária" — caso mais comum
    rf"{_VERBO}\s+(?:com\s+êxito\s+)?{_TIPO}\s+(.+?)\s+com\s+carga\s+horária",
    # título seguido de outras frases típicas
    rf"{_VERBO}\s+(?:com\s+êxito\s+)?{_TIPO}\s+(.+?)"
    r"(?=\s+(?:realizado|no\s+dia|na\s+plataforma|pela\s+dio|em\s+\d))",
    # "participou do/da tipo TÍTULO com carga"
    rf"participou\s+d[oa]\s+{_TIPO}\s+(.+?)\s+com\s+carga\s+horária",
]


def extrair_titulo_do_bruto(texto_bruto: str) -> str:
    """Tenta extrair o título limpo a partir do texto_bruto estruturado."""
    if not texto_bruto:
        return ""
    for pat in _PADROES:
        m = re.search(pat, texto_bruto, re.IGNORECASE)
        if m:
            cand = re.sub(r"\s+", " ", m.group(1)).strip(" .,-–—!")
            # Aplica limpeza de lixo OCR
            cand = limpar_titulo(cand)
            if 3 <= len(cand) <= 200:
                return cand
    return ""


# ---------------------------------------------------------------------------
# Correção de case de marcas técnicas (OCR e PDFs às vezes usam caixa errada)
# ---------------------------------------------------------------------------
_MARCAS: list[tuple[re.Pattern, str]] = [
    (re.compile(r"\bTypescript\b"), "TypeScript"),
    (re.compile(r"\bTypeSCRIPT\b", re.IGNORECASE), "TypeScript"),
    (re.compile(r"\bJavascript\b"), "JavaScript"),
    (re.compile(r"\bDevops\b"), "DevOps"),
    (re.compile(r"\bGithub\b"), "GitHub"),
    (re.compile(r"\bGitlab\b"), "GitLab"),
    (re.compile(r"\bNodejs\b", re.IGNORECASE), "Node.js"),
    (re.compile(r"\bNode\.Js\b"), "Node.js"),
    (re.compile(r"\bAzureopenai\b", re.IGNORECASE), "Azure OpenAI"),
    (re.compile(r"\bOpenai\b"), "OpenAI"),
    (re.compile(r"\bChatgpt\b"), "ChatGPT"),
    (re.compile(r"\bMidjourney\b"), "MidJourney"),
    # Correções de OCR de Node.js (erros comuns)
    (re.compile(r"\bNode,\.js\b"), "Node.js"),
    (re.compile(r"\bNode,\.s\b"), "Node.js"),
    (re.compile(r"\bNode,\.s\s+t\b"), "Node.js"),
]


def corrigir_marcas(titulo: str) -> str:
    """Aplica correção de case em nomes de marcas e tecnologias."""
    for padrao, correto in _MARCAS:
        titulo = padrao.sub(correto, titulo)
    return titulo


def detectar_tipo(arquivo: str, titulo: str) -> str:
    """Determina se é Bootcamp/Formação ou Curso."""
    if (
        "CCB" in arquivo
        or "bootcamp" in titulo.lower()
        or "formação" in titulo.lower()
    ):
        return "Bootcamp/Formação"
    return "Curso"


def main() -> None:
    if not DB_PATH.exists():
        raise FileNotFoundError(
            f"Banco não encontrado: {DB_PATH}\n"
            "Execute parse_certs.py primeiro para gerar o banco."
        )

    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    rows = conn.execute(
        "SELECT arquivo, tipo, titulo, carga_horaria, data_emissao, "
        "codigo_validacao, texto_bruto "
        "FROM certificados ORDER BY id"
    ).fetchall()
    conn.close()

    catalogo = []
    sem_titulo = []
    via_override = 0
    via_bruto = 0
    via_banco = 0

    for r in rows:
        arquivo = r["arquivo"]

        # 1. Override manual
        if arquivo in OVERRIDES:
            titulo = OVERRIDES[arquivo]
            via_override += 1

        # 2. Extração do texto_bruto
        else:
            titulo = extrair_titulo_do_bruto(r["texto_bruto"] or "")
            if titulo:
                titulo = corrigir_marcas(titulo)
            if titulo:
                via_bruto += 1
            else:
                # 3. Fallback: título já salvo no banco (pode ter espaços OCR)
                titulo = (r["titulo"] or "").strip()
                via_banco += 1
                if not titulo or titulo == "Não identificado":
                    titulo = "Não identificado"
                    sem_titulo.append(arquivo)

        tipo = detectar_tipo(arquivo, titulo)

        catalogo.append({
            "arquivo": arquivo,
            "tipo": tipo,
            "titulo": titulo,
            "carga_horaria": r["carga_horaria"] or 0,
            "data_emissao": r["data_emissao"] or "",
            "codigo_validacao": r["codigo_validacao"] or "",
        })

    with open(JSON_PATH, "w", encoding="utf-8") as f:
        json.dump(catalogo, f, ensure_ascii=False, indent=2)

    total = len(catalogo)
    print(f"✅ {total} certificados exportados → {JSON_PATH}")
    print(f"   via override    : {via_override:>4}  ({via_override/total*100:.1f}%)")
    print(f"   via texto_bruto : {via_bruto:>4}  ({via_bruto/total*100:.1f}%)")
    print(f"   via banco (fb)  : {via_banco:>4}  ({via_banco/total*100:.1f}%)")
    if sem_titulo:
        print(f"\n⚠️  {len(sem_titulo)} sem título identificado:")
        for arq in sem_titulo:
            print(f"   - {arq}")


if __name__ == "__main__":
    main()
