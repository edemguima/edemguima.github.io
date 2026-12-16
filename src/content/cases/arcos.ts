/*
 * Case Arcos (texto aprovado pelo Edem em 03/12/2026).
 * TODO: ano do projeto e 1 ou 2 exemplos do que mudou depois do teste, quando o Edem responder.
 */
import type { CaseStudy, CaseSummary } from "../types";
import { media } from "../media";

const img = (file: keyof typeof media.arcos, alt: string, caption: string) => ({ src: media.arcos[file], alt, ...(caption ? { caption } : {}) });

export const arcosPt: CaseStudy = {
  slug: "arcos",
  client: "Arcos Imobiliária",
  year: "2023",
  title: "Um site de imóveis que busca pelo jeito de viver, com 20% mais leads no WhatsApp",
  intro:
    "A Arcos, imobiliária de Aracaju, era conhecida pelo atendimento acolhedor, mas o site não passava isso. Como product designer do projeto (freela), conduzi tudo do início ao fim: pesquisa, entrevistas, perfis, decisões de produto e interface. Nos três primeiros meses depois do lançamento, **os leads pelo WhatsApp cresceram 20%**.",
  scope: ["Product Designer (freela)", "Pesquisa e entrevistas", "Estratégia de produto", "UI e acessibilidade"],
  cover: img("cover", "Home do novo site da Arcos com a busca por cidade e bairro", ""),
  theme: "yellow",
  blocks: [
    { type: "text", heading: "O problema", body: [
      "Os sites de imobiliária da região eram iguais: uma lista de imóveis com filtros de preço, quartos e metragem. **Quem ainda não sabia o bairro ou o imóvel que queria não tinha por onde começar**.",
      "Para a Arcos, isso era ainda pior. O diferencial dela era o atendimento próximo, que entende o momento de cada cliente, e nada disso aparecia online. O objetivo era **levar essa experiência para o digital e gerar mais conversas com os corretores**.",
    ] },
    { type: "text", heading: "O que a pesquisa mostrou", body: [
      "Fiz benchmark com grandes portais do mercado, pesquisa sobre o comportamento de quem compra e aluga imóvel online e entrevistas em profundidade com corretores e clientes da Arcos. Com isso, **mapeei cinco perfis**: do investidor ao primeiro imóvel, da jovem que divide aluguel à senhora que pede ajuda aos filhos para usar a internet.",
      "A amostra de entrevistas era pequena, então usei os achados **como hipóteses a validar no teste**, não como verdade.",
    ] },
    { type: "list", heading: "O que ouvimos", items: [
      "“Eu olho a localização, a credibilidade da construtora e se o apartamento é bem dividido.” (cliente)",
      "“A pessoa olha posição, ventilação e vista. Isso é uns 40% da compra.” (corretor)",
      "“A ideia é deixar o cliente falar primeiro o que ele procura.” (corretor)",
      "Quem compra pela primeira vez tem muitas dúvidas sobre o processo e não encontra respostas.",
      "Quem tem menos familiaridade com tecnologia desconfia de sites e quer falar com uma pessoa.",
    ] },
    { type: "image", size: "wide", image: img("wide01", 
      "Cinco perfis de usuário lado a lado, com objetivos, comportamentos e frustrações",
      "Cinco perfis, do investidor a quem busca o primeiro imóvel",
    ) },
    { type: "text", heading: "O insight", body: [
      "As pessoas não começam a busca por “3 quartos, 120 m²”. **Começam por um jeito de viver**: perto do mar, da faculdade das filhas, de um parque, de um lugar onde o cachorro é bem-vindo.",
      "Os corretores da Arcos já atendiam assim, **ouvindo antes de oferecer. O site precisava fazer a mesma coisa**.",
    ] },
    { type: "scroll", height: 4471, url: "Arcos · Home", image: { src: media.arcos.pageHome, alt: "Home completa do novo site da Arcos", caption: "A Home completa. Role para ver a página inteira." } },
    { type: "text", heading: "Decisão 1: buscar por interesse, não só por filtro", body: [
      "Criei os botões “Onde você quer morar?” na home, com atalhos como “Na brisa do mar”, “Próximo à faculdade”, “Em um local sustentável”, “Onde tenha lazer”, “Próximo ao shopping” e “Onde meu pet é bem-vindo”. **Cada um leva a imóveis selecionados por estilo de vida**.",
      "A alternativa era investir em filtros mais completos, como os grandes portais. Mantive os filtros para quem já sabe o que quer, mas **a entrada principal ficou com quem ainda está descobrindo**. O custo foi manter essa curadoria atualizada, o que combinava com o modelo de atendimento da Arcos.",
    ] },
    { type: "gallery", images: [
      img("gallery01a", "Botões Onde você quer morar, com atalhos como Na brisa do mar e Próximo à faculdade", "Atalhos por estilo de vida, no lugar de filtros técnicos"),
      img("gallery01b", "Lista de interesses no celular, de Na brisa do mar a Onde tenha tudo perto", "No celular, os interesses viram uma lista fácil de tocar"),
    ] },
    { type: "text", heading: "Decisão 2: um quiz para descobrir o imóvel ideal", body: [
      "Para quem não sabe nem o bairro, **propus um quiz no estilo BuzzFeed**: “Faça o teste e descubra onde você vai ser feliz”, em menos de 2 minutos. Perguntas leves sobre rotina e estilo de vida levam a imóveis e bairros que combinam com a pessoa.",
      "É a versão digital do que os corretores fazem no balcão: **ouvir antes de oferecer**. A alternativa era um formulário de contato comum, mais simples de construir, mas que não ajudava ninguém a decidir.",
    ] },
    { type: "image", size: "full", image: img("full01", 
      "Home com a busca simplificada e o convite para o quiz de estilo de vida",
      "Um quiz de 2 minutos para quem ainda não sabe por onde começar",
    ) },
    { type: "text", heading: "Decisão 3: uma busca que guia, em poucos passos", body: [
      "A busca da home pede **só cidade e bairro**. Na página do imóvel, priorizei o que pesa na decisão e quase nunca aparece online: **posição do sol, ventilação, vista e a construtora**. Cada página leva **direto a uma conversa com um corretor no WhatsApp**.",
    ] },
    { type: "scroll", height: 3131, url: "Arcos · Imóvel", image: { src: media.arcos.pageProduto, alt: "Página completa de um imóvel com informações de sol, ventilação, vista e construtora", caption: "A página do imóvel mostra o que pesa na decisão e leva direto ao corretor" } },
    { type: "text", heading: "Decisão 4: acessível para quem mais precisa", body: [
      "Parte do público tem mais idade e pouca familiaridade com tecnologia. Construí toda a interface com **contraste no nível AAA, textos maiores e caminhos curtos**, e mantive o contato humano sempre à vista.",
    ] },
    { type: "text", heading: "Decisão 5: conteúdo para virar referência em Sergipe", body: [
      "Quem procura imóvel também quer saber como é viver no lugar. Propus uma área de Conteúdos, no formato de blog, para **tornar a Arcos uma referência em turismo e informações sobre Sergipe**, e não só uma vitrine de imóveis.",
      "Ela começa com conteúdos exclusivos da equipe, organizados por lazer, cultura, sustentabilidade, bairros e gastronomia, os mesmos interesses da busca. Um guia de bairro como “O mar é a sua varanda: conheça a Atalaia” termina mostrando imóveis daquele bairro, **ligando a inspiração à conversa com o corretor**.",
      "A alternativa era um blog genérico de decoração e dicas. **Escolhi um foco local**, que só a Arcos podia oferecer, mesmo exigindo mais produção da equipe no começo.",
    ] },
    { type: "image", size: "full", image: img("full03", "Página de Conteúdos da Arcos no desktop e uma matéria sobre o bairro Atalaia no celular", "Guias sobre Sergipe e seus bairros, ligados aos imóveis de cada região") },
    { type: "text", heading: "Testando com quem vai usar", body: [
      "Testei o protótipo com 6 clientes. **O conceito de buscar por interesse foi aprovado**, e os testes trouxeram muitos ajustes de usabilidade, que entraram antes do lançamento.",
    ] },
    { type: "list", heading: "Impacto", items: [
      "**+20% de leads pelo WhatsApp** nos 3 primeiros meses após o lançamento, segundo a Arcos.",
      "A busca por interesse e o quiz diferenciaram a Arcos dos outros sites de imobiliária da região.",
      "Conceito aprovado no teste com 6 clientes.",
      "Interface toda com contraste AAA, pensada também para o público com mais idade.",
    ] },
    { type: "text", heading: "O que aprendi", body: [
      "O melhor ponto de partida estava no próprio negócio: **os corretores já sabiam ouvir, e o produto só precisou fazer o mesmo**.",
      "Se tivesse mais tempo, eu mediria quais interesses levam a mais conversas, para que a curadoria passasse a ser guiada por dados e não só pela intuição do time.",
    ] },
  ],
};

export const arcosEn: CaseStudy = {
  slug: "arcos",
  client: "Arcos Real Estate",
  year: "2023",
  title: "A real estate site that searches by lifestyle, with 20% more WhatsApp leads",
  intro:
    "Arcos, a real estate agency in Aracaju, Brazil, was known for its warm service, but its website didn't show it. As the product designer on the project (freelance), I led it end to end: research, interviews, user profiles, product decisions and interface. In the first three months after launch, **WhatsApp leads grew 20%**.",
  scope: ["Product Designer (freelance)", "Research & interviews", "Product strategy", "UI & accessibility"],
  cover: img("cover", "Home page of the new Arcos website with search by city and neighborhood", ""),
  theme: "yellow",
  blocks: [
    { type: "text", heading: "The problem", body: [
      "Real estate websites in the region all looked the same: a list of properties filtered by price, bedrooms and size. **People who didn't yet know the neighborhood or the property they wanted had nowhere to start**.",
      "For Arcos, this was even worse. Its edge was close, personal service that understands each client's moment, and none of it showed online. The goal was to **bring that experience to digital and start more conversations with agents**.",
    ] },
    { type: "text", heading: "What research showed", body: [
      "I benchmarked major market portals, researched how people buy and rent property online, and ran in-depth interviews with Arcos agents and clients. From that, **I mapped five profiles**: from the investor to the first-time buyer, from the young woman sharing a rental to the older woman who asks her children for help online.",
      "The interview sample was small, so I treated the findings **as hypotheses to validate in testing**, not as facts.",
    ] },
    { type: "list", heading: "What we heard", items: [
      "“I look at the location, the developer's reputation and whether the apartment is well laid out.” (client)",
      "“People look at position, ventilation and the view. That's about 40% of the purchase.” (agent)",
      "“The idea is to let the client say first what they're looking for.” (agent)",
      "First-time buyers have many questions about the process and can't find answers.",
      "People less comfortable with technology distrust websites and want to talk to a person.",
    ] },
    { type: "image", size: "wide", image: img("wide01", 
      "Five user profiles side by side, with goals, behaviors and frustrations",
      "Five profiles, from the investor to the first-time buyer",
    ) },
    { type: "text", heading: "The insight", body: [
      "People don't start their search with “3 bedrooms, 120 m²”. **They start with a way of living**: near the sea, near their daughters' college, near a park, somewhere their dog is welcome.",
      "Arcos agents already worked this way, **listening before offering. The website needed to do the same**.",
    ] },
    { type: "scroll", height: 4471, url: "Arcos · Home", image: { src: media.arcos.pageHome, alt: "The complete home page of the new Arcos website", caption: "The complete home page. Keep scrolling to see the whole page." } },
    { type: "text", heading: "Decision 1: search by interest, not just by filter", body: [
      "I created the “Where do you want to live?” buttons on the home page, with shortcuts like “By the sea breeze”, “Close to college”, “In a sustainable place”, “Near leisure”, “Close to the mall” and “Where my pet is welcome”. **Each one leads to properties picked by lifestyle**.",
      "The alternative was richer filters, like the big portals. I kept filters for people who know what they want, but **gave the main entry point to people still figuring it out**. The cost was keeping that curation up to date, which fit Arcos's service model.",
    ] },
    { type: "gallery", images: [
      img("gallery01a", "Where do you want to live buttons, with shortcuts like By the sea breeze and Close to college", "Lifestyle shortcuts instead of technical filters"),
      img("gallery01b", "Interest list on mobile, from By the sea breeze to Where everything is close", "On mobile, interests become an easy-to-tap list"),
    ] },
    { type: "text", heading: "Decision 2: a quiz to find the ideal home", body: [
      "For people who don't even know the neighborhood, **I proposed a BuzzFeed-style quiz**: “Take the test and find out where you'll be happy”, in under 2 minutes. Light questions about routine and lifestyle lead to homes and neighborhoods that fit the person.",
      "It's the digital version of what agents do at the desk: **listen before offering**. The alternative was a regular contact form, simpler to build, but it didn't help anyone decide.",
    ] },
    { type: "image", size: "full", image: img("full01", 
      "Home page with the simplified search and the invitation to the lifestyle quiz",
      "A 2-minute quiz for people who don't know where to start",
    ) },
    { type: "text", heading: "Decision 3: a search that guides, in few steps", body: [
      "The home search asks **only for city and neighborhood**. On the property page, I prioritized what weighs on the decision and rarely shows up online: **sun position, ventilation, view and the developer**. Every page leads **straight to a WhatsApp conversation with an agent**.",
    ] },
    { type: "scroll", height: 3131, url: "Arcos · Property", image: { src: media.arcos.pageProduto, alt: "Complete property page with sun, ventilation, view and developer information", caption: "The property page shows what drives the decision and leads straight to an agent" } },
    { type: "text", heading: "Decision 4: accessible for those who need it most", body: [
      "Part of the audience is older and less comfortable with technology. I built the whole interface with **AAA contrast, larger text and short paths**, and kept human contact always in sight.",
    ] },
    { type: "text", heading: "Decision 5: content to become a reference in Sergipe", body: [
      "People looking for a home also want to know what living there is like. I proposed a Content area, blog-style, to **make Arcos a reference in tourism and information about Sergipe**, not just a property showcase.",
      "It starts with exclusive content from the team, organized by leisure, culture, sustainability, neighborhoods and food, the same interests as the search. A neighborhood guide like “The sea is your balcony: get to know Atalaia” ends by showing properties in that neighborhood, **linking inspiration to a conversation with an agent**.",
      "The alternative was a generic decor-and-tips blog. **I chose a local focus** that only Arcos could offer, even though it required more production from the team at first.",
    ] },
    { type: "image", size: "full", image: img("full03", "Arcos Content page on desktop and an article about the Atalaia neighborhood on mobile", "Guides to Sergipe and its neighborhoods, linked to properties in each area") },
    { type: "text", heading: "Testing with real users", body: [
      "I tested the prototype with 6 clients. **The interest-based search concept was approved**, and the tests surfaced many usability fixes, which shipped before launch.",
    ] },
    { type: "list", heading: "Impact", items: [
      "**+20% WhatsApp leads** in the first 3 months after launch, as reported by Arcos.",
      "Interest-based search and the quiz set Arcos apart from other real estate websites in the region.",
      "Concept approved in testing with 6 clients.",
      "AAA contrast across the interface, designed for older users too.",
    ] },
    { type: "text", heading: "What I learned", body: [
      "The best starting point was inside the business: **the agents already knew how to listen, and the product only had to do the same**.",
      "With more time, I'd measure which interests lead to more conversations, so curation could be driven by data and not only by the team's intuition.",
    ] },
  ],
};

/** Card da Home. */
export const arcosSummaryPt: CaseSummary = {
  cover: { src: media.arcos.cover, alt: "Home do novo site da Arcos no computador e no celular" },
  slug: "arcos",
  client: "Arcos Imobiliária",
  title: "Um site de imóveis que busca pelo jeito de viver",
  tags: ["Pesquisa", "Estratégia de produto", "UI", "Acessibilidade"],
  theme: "yellow",
  href: "#case/arcos",
};
export const arcosSummaryEn: CaseSummary = {
  ...arcosSummaryPt,
  cover: { src: media.arcos.cover, alt: "Home page of the new Arcos website on desktop and mobile" },
  client: "Arcos Real Estate",
  title: "A real estate site that searches by lifestyle",
  tags: ["Research", "Product strategy", "UI", "Accessibility"],
};
