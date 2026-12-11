# clinica-odonto — site de testes (clínica odontológica de alto padrão)

Versão temática do clone da Disrup: **mesma estrutura e animações**, agora como a clínica
fictícia **Solenne Odontologia** (paleta petróleo + champanhe). Ambiente de testes:
não indexa no Google e o formulário não envia leads reais.

- Rodar: `1-RODAR-NO-PC.bat` (ou `npm install && npm run dev -- --open`)
- Nome, cidade, e-mail, telefone e Instagram: `src/config/clinica.js`
- Envio do formulário: `src/config/site.js` → `LEAD_ENDPOINT` (vazio = não envia)
- Seção nova "A Clínica": `src/components/Clinica.jsx` + `src/styles/clinica.css`

## Imagens

Todas as fotos e o vídeo foram gerados no **Google Flow** (Nano Banana 2.1 / Omni 1.2 Flash).
Originais em `Downloads/flow-clinica/` (todas as variações) e no projeto do Flow.

| Pasta (`public/`) | Uso |
|---|---|
| `hero-team*.webp` | Hero (desktop e celular) |
| `servicos/` | Cards de tratamentos |
| `clinica/` | Seção "A Clínica" |
| `estrutura/` | Galeria horizontal "Nossa Estrutura" |
| `antes-depois/` | Sliders antes/depois |
| `galeria/` | Parede "Sorrisos que inspiram" |
| `selos/`, `icons/`, `logo.svg`, `favicon.svg` | Selos de tecnologias, ícones e marca (SVG) |
| `scroll-video.mp4` | Vídeo que acompanha a rolagem |

**Importante:** os antes/depois e a "jornada do paciente" são **ilustrativos** (IA).
Para publicar de verdade, troque por casos reais com autorização escrita dos pacientes
e siga as regras de publicidade do CFO.
