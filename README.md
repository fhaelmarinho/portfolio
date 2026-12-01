# Portfólio de Rafael Marinho

Portfólio minimalista e editorial para apresentar a atuação de Rafael Marinho em Arquitetura de Informação, UX e Desenvolvimento Full-Stack. O projeto prioriza leitura clara, hierarquia visual consistente, navegação direta e facilidade de compreensão dos casos apresentados.

## Visão do projeto

Cada página foi estruturada para ajudar o visitante a identificar rapidamente competências, experiência e projetos relevantes. A interface utiliza um vocabulário visual reduzido, bastante respiro entre os elementos e uma sequência de conteúdo orientada por objetivos de leitura.

O portfólio reúne:

- apresentação profissional e áreas de atuação;
- currículo disponível para download;
- estudos de caso de projetos reais;
- trajetória profissional e formação acadêmica;
- links para contato, LinkedIn, GitHub e Currículo Lattes.

## Princípios de UX

- **Hierarquia clara:** títulos, subtítulos e métricas organizam a leitura sem competir entre si.
- **Navegação simples:** o usuário encontra rapidamente Home, About, currículo e perfis profissionais.
- **Foco no conteúdo:** cards, divisores e espaçamentos reduzem distrações e facilitam a comparação de informações.
- **Fluxos objetivo:** chamadas para ação levam diretamente aos projetos, ao currículo ou ao contato.
- **Experiência responsiva:** os grids e componentes se adaptam a diferentes larguras de tela.
- **Acessibilidade:** links, imagens e regiões recebem textos alternativos e estados de foco visíveis.
- **Preferências de movimento:** animações e transições são reduzidas para usuários que configuraram `prefers-reduced-motion`.

## Páginas

- `index.html`: apresentação, disciplinas e projetos em destaque.
- `about.html`: perfil profissional, competências, trajetória e formação.
- `project-01.html`: estudo de caso do Portal Caixa e Internet Banking.
- `project-02.html`: case Barros & Oliveira, com site institucional, CRM e analytics.
- `project-03.html`: case Azuremed, ERP de gestão para clínicas e hospitais.

## Tecnologias

- HTML5 semântico
- CSS3 com variáveis, Flexbox, CSS Grid e media queries
- JavaScript mínimo ou nativo, sem dependência de framework
- SVG e imagens otimizadas para a interface
- Google Fonts: Inter e Inder

## Estrutura

```text
.
├── index.html
├── about.html
├── project-01.html
├── project-02.html
├── project-03.html
├── asset
│   ├── css
│   ├── cv-rafael-marinho.pdf
│   └── img
└── README.md
```

## Execução local

Como o projeto utiliza arquivos estáticos, ele pode ser executado diretamente no navegador ou por um servidor local simples.

```bash
python3 -m http.server 8000
```

Acesse `http://localhost:8000` no navegador.
