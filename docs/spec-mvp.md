# Spec: Simplificando o LaTeX — MVP

## Problem Statement

Estudantes iniciantes do IFPI Campus Picos encontram dificuldades durante o aprendizado do LaTeX, especialmente pela dispersão de materiais e pela ausência de uma sequência organizada de aprendizagem. Dificuldades incluem: comandos e sintaxe (9/14), identificação e correção de erros (8/14), instalação e configuração (7/14), estrutura de documentos (6/14), informações espalhadas (6/14) e dificuldade para encontrar modelos prontos (6/14).

## Solution

Desenvolver uma plataforma web educacional estática (Astro) que centralize tutoriais, roteiros, exemplos de código comentados, explicações de comandos, templates e orientações sobre normas acadêmicas. A plataforma será totalmente pública, sem login, com busca estática no cliente e navegação por tópicos.

## User Stories

1. As an estudante de graduação, I want to search for content by keywords, so that I can quickly find materials related to my specific doubt about LaTeX
2. As an estudante de graduação, I want to browse content organized by topic, so that I can find materials about specific LaTeX features like images, tables, or citations
3. As an estudante de graduação, I want to filter content by type of academic work, so that I can find materials relevant to my TCC, article, or discipline project
4. As an estudante de graduação, I want to filter content by difficulty level, so that I can start with basic content and progress to more advanced topics
5. As an estudante de graduação, I want to filter content by elaboration stage, so that I can find materials for the specific phase of my work I'm currently working on
6. As an estudante de graduação, I want to follow step-by-step tutorials, so that I can learn LaTeX progressively with clear guidance
7. As an estudante de graduação, I want to use practical scripts (roteiros), so that I can complete specific tasks in LaTeX with step-by-step instructions
8. As an estudante de graduação, I want to see code examples with syntax highlighting, so that I can read and understand LaTeX code more easily
9. As an estudante de graduação, I want to copy code examples, so that I can reuse them in my own documents
10. As an estudante de graduação, I want to see explanations of commands separated from the code, so that I can understand what each command does without cluttering the code
11. As an estudante de graduação, I want to download template files (.tex), so that I can use them as a starting point for my documents
12. As an estudante de graduação, I want to see how to adapt templates, so that I can customize them for my specific needs
13. As an estudante de graduação, I want to see a preview of template code, so that I can evaluate if it fits my needs before downloading
14. As an estudante de graduação, I want to learn about ABNT norms applied to LaTeX, so that I can format my academic work correctly
15. As an estudante de graduação, I want to see practical tasks for applying ABNT norms, so that I can implement formatting directly in LaTeX
16. As an estudante de graduação, I want to find a list of common errors with their causes and solutions, so that I can quickly resolve issues I encounter
17. As an estudante de graduação, I want to see error guidance within tutorials, so that I can learn how to handle errors in context
18. As an estudante de graduação, I want to follow an installation guide for a recommended LaTeX distribution, so that I can set up my environment correctly
19. As an estudante de graduação, I want to verify my installation is working, so that I can confirm my environment is ready
20. As an estudante de graduação, I want to see prerequisites before a tutorial, so that I know what I need to learn first
21. As an estudante de graduação, I want to find content about structure of LaTeX documents, so that I can understand how to organize my files
22. As an estudante de graduação, I want to find content about formatting in LaTeX, so that I can apply visual styles to my documents
23. As an estudante de graduação, I want to find content about images in LaTeX, so that I can insert and configure figures
24. As an estudante de graduação, I want to find content about tables in LaTeX, so that I can create and format tabular data
25. As an estudante de graduação, I want to find content about equations in LaTeX, so that I can write mathematical expressions
26. As an estudante de graduação, I want to find content about citations in LaTeX, so that I can reference sources correctly
27. As an estudante de graduação, I want to find content about references/bibliography in LaTeX, so that I can create a bibliography section
28. As an estudante de graduação, I want to find content about ABNT norms in LaTeX, so that I can format my work according to academic standards
29. As an estudante de graduação, I want to find content about common errors in LaTeX, so that I can troubleshoot issues
30. As an estudante de graduação, I want to find content about installation and configuration, so that I can set up my LaTeX environment
31. As an estudante de graduação, I want tutorials to have learning objectives, so that I know what I will learn before starting
32. As an estudante de graduação, I want tutorials to have conceptual explanations, so that I understand the theory behind the practice
33. As an estudante de graduação, I want tutorials to have progressive examples, so that I can build knowledge step by step
34. As an estudante de graduação, I want tutorials to have exercises, so that I can practice what I learned
35. As an estudante de graduação, I want roteiros to have detailed prerequisites, so that I know exactly what I need before starting
36. As an estudante de graduação, I want roteiros to have task sequences, so that I can follow steps in order
37. As an estudante de graduação, I want roteiros to have checklists, so that I can verify I completed all steps
38. As an estudante de graduação, I want roteiros to have expected results, so that I know what success looks like
39. As an estudante de graduação, I want code examples to have explanations of commands used, so that I understand what each part does
40. As an estudante de graduação, I want templates to have explanatory comments, so that I understand the structure when I open the file
41. As an estudante de graduação, I want templates to have usage instructions, so that I know how to adapt them
42. As an estudante de graduação, I want the platform to be responsive, so that I can access it from my computer or notebook
43. As an estudante de graduação, I want the platform to be simple and intuitive, so that I can find content without complexity
44. As an estudante de graduação, I want the platform to have consistent navigation, so that I can predict where to find things
45. As an estudante de graduação, I want the platform to load quickly, so that I don't waste time waiting
46. As an estudante de graduação, I want the platform to work in modern browsers, so that I can access it regardless of my browser choice
47. As an estudante de graduação, I want content to be well-formatted and readable, so that I can study without eye strain
48. As an estudante de graduação, I want the platform to be accessible, so that all students can use it regardless of abilities
49. As an estudante de graduação, I want new content to be added easily, so that the platform grows over time
50. As an estudante de graduação, I want to use the platform without creating an account, so that I can access content immediately

## Implementation Decisions

### Architecture
- **Framework:** Astro (SSG - Static Site Generation)
- **Content:** Astro Content Collections with Markdown/MDX
- **Search:** Custom vanilla JavaScript client-side search with a JSON index generated at build time (ADR-0005); no Pagefind/Fuse.js dependency
- **Deployment:** Static hosting (Vercel, Netlify, or GitHub Pages)
- **No backend:** Platform is fully static, no server-side execution

### Content Model (ADR-0011)
- **Required fields:** titulo, descricao, tipo, topico
- **Optional fields:** tipoTrabalho, dificuldade, etapa, preRequisitos, tags
- **Topic values:** estrutura, formatacao, imagens, tabelas, equacoes, citacoes, referencias, normas-abnt, erros, instalacao-configuracao
- **Type values:** tutorial, roteiro, exemplo, template, erro
- **Work type values:** tcc, artigo, trabalho-disciplina, relatorio, apresentacao, geral
- **Difficulty values:** basico, intermediario, avancado
- **Stage values:** iniciacao, estruturacao, formatacao, elementos, citacoes-referencias, revisao, finalizacao

### Content Structure (ADR-0006)
- Tutorials and roteiros share a single format with optional sections
- **Base structure:** titulo, descricao/introducao, objetivo, preRequisitos, conteudo em etapas, exemplos de codigo, explicacoes
- **Tutorial-specific:** objetivo de aprendizagem, explicacoes conceituais, exemplos progressivos, exercicios
- **Roteiro-specific:** preRequisitos detalhados, sequencia de tarefas, checklist, resultado esperado

### Code Examples (ADR-0007)
- Code blocks with syntax highlighting (RF-012)
- Separate explanation section describing commands used
- Inline comments allowed when helpful, but main explanation is separate
- No interactive examples with expand/collapse in MVP

### Templates (ADR-0003)
- Three templates: TCC, artigo, trabalho de disciplina
- Each template has: preview page, download button (.tex), usage explanation
- Simple templates with structure and explanatory comments
- No template configurator or generator in MVP

### Error Guidance (ADR-0009)
- Two complementary approaches: reference list + contextual guidance in tutorials
- Reference list: error message, cause, correction
- Contextual: errors presented within relevant tutorials/roteiros
- Focus on compilation, syntax, structure, and formatting errors
- No automatic error diagnosis in MVP

### Norms/ABNT (ADR-0008)
- Task-focused approach integrating norm explanation with LaTeX implementation
- Practical tasks: margins, spacing, pre-textual elements, citations, references, figures, tables
- Sufficient explanation to understand what needs to be done, not full ABNT reproduction
- Content can be integrated into tutorials and roteiros

### Installation (ADR-0010)
- MiKTeX for Windows and TeX Live for Linux
- Step-by-step guide: installation, initial configuration, verification
- Linux examples cover Ubuntu/Debian, Fedora and Arch Linux; other distributions remain outside the MVP

### Authentication (ADR-0002)
- No login, no user accounts, no authentication in MVP
- Platform is fully public
- Favoritos and progress tracking excluded (depend on authentication)

### Content Maintenance
- Content maintained in repository (Markdown/MDX in Content Collections)
- Published with application updates
- No CMS, no admin panel
- Maintenance via pull requests

## Testing Decisions

### Validation Approach
- Task-based testing with students:
  1. Find specific content via search or navigation
  2. Follow a tutorial to complete a task
  3. Use a roteiro for a specific task
  4. Locate error guidance
  5. Find and use a template
- System Usability Scale (SUS) for usability perception

### Testing Scope
- Navigation and content discovery
- Search functionality
- Content comprehension
- Template download and usage
- Error guidance usefulness
- Overall usability perception

## Out of Scope

- LaTeX compilation/preview on platform (ADR-0001)
- User authentication and accounts (ADR-0002)
- Favorites/saved content
- Progress tracking
- Interactive code examples with expand/collapse
- Template configurator or generator
- Multiple template variations
- Automatic error diagnosis
- Full ABNT norm reproduction
- Multiple LaTeX distributions in installation guide
- CMS or admin panel
- Backend or server-side execution
- Mobile app

## Further Notes

### Minimum Content for MVP
| Type | Minimum Quantity |
|---|---|
| Tutorials/Roteiros | 5-8 |
| Code Examples | 8-12 |
| Templates | 3 |
| Common Errors | 5-8 |
| Installation Guide | 1 |

### Documents Updated
- CONTEXT.md: Added glossary (Language section)
- requisitos-funcionais.md: Updated RF-001-RF-012 with scopes and metadata values
- requisitos-nao-funcionais.md: No changes needed
- matriz-rastreabilidade.md: RF-013 marked as out of scope
- evidencias.md: Reorganized sections 5 and 6
- docs/adr/: 11 ADRs created (0001-0011)
