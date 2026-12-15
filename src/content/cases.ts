import type { CaseBlock, CaseStudy, CaseSummary, Locale } from "./types";
import { homeEn } from "./home.en";
import { homePt } from "./home.pt";
import { arcosEn, arcosPt } from "./cases/arcos";

/*
 * Case studies (project pages).
 *
 * Real cases live in ./cases/<slug>.ts (Arcos so far). The others below use the same provisional story and empty image
 * slots (rendered as placeholders). When the CMS arrives, `getCase()` in
 * ./index.ts fetches a real `CaseStudy` per slug and this file goes away.
 */

const years: Record<string, string> = {
  "real-invest": "2021",
  "climbe-investimentos": "2020",
  vivitech: "2019",
};

const slot = (alt: string) => ({ src: "", alt });

const story: Record<Locale, (client: string) => { intro: string; scope: string[]; blocks: CaseBlock[] }> = {
  en: (client) => ({
    intro: `${client} wanted to turn a complex, manual journey into a simple digital experience. The goal was to understand where people were getting stuck and design a product that felt clear from the very first screen.`,
    scope: ["User Interface", "User Experience", "Research", "Design System"],
    blocks: [
      { type: "text", heading: "The challenge", body: [
        "The existing experience grew one feature at a time. Each new need became a new screen, and over the years the product lost a clear path from start to finish.",
      ] },
      { type: "image", size: "full", image: slot(`${client}: overview of the new experience`) },
      { type: "text", heading: "Listening first", body: [
        "I started by talking to users and stakeholders, mapping the current journey and listing every pain point we heard.",
        "Those findings became the principles that guided each design decision, from the information architecture to the smallest interaction.",
      ] },
      { type: "gallery", images: [slot(`${client}: key screen`), slot(`${client}: mobile flow`)] },
      { type: "list", heading: "What people told us", items: [
        "I want to understand where I am in the process at a glance;",
        "I want to finish the main task in just a few steps;",
        "I want clear feedback after every action;",
        "I want to trust the information I'm seeing;",
        "I want the same experience on mobile and desktop;",
        "I want to find help without leaving the flow.",
      ] },
      { type: "image", size: "wide", image: slot(`${client}: user flow`) },
      { type: "image", size: "full", image: slot(`${client}: final interface`) },
      { type: "text", heading: "The result", body: [
        "With the principles in place, I explored layouts in low fidelity, tested the riskiest flows with real users and iterated until the interface felt obvious.",
        "The final design was documented in a component library, so the team could keep the product consistent as it grows.",
      ] },
    ],
  }),
  pt: (client) => ({
    intro: `A ${client} queria transformar uma jornada complexa e manual em uma experiência digital simples. O objetivo era entender onde as pessoas travavam e desenhar um produto claro desde a primeira tela.`,
    scope: ["Interface", "Experiência do Usuário", "Pesquisa", "Design System"],
    blocks: [
      { type: "text", heading: "O desafio", body: [
        "A experiência atual cresceu uma funcionalidade de cada vez. Cada nova necessidade virava uma nova tela e, com os anos, o produto perdeu um caminho claro do início ao fim.",
      ] },
      { type: "image", size: "full", image: slot(`${client}: visão geral da nova experiência`) },
      { type: "text", heading: "Ouvir primeiro", body: [
        "Comecei conversando com usuários e stakeholders, mapeando a jornada atual e listando cada dor que ouvimos.",
        "Essas descobertas viraram os princípios que guiaram cada decisão de design, da arquitetura da informação à menor interação.",
      ] },
      { type: "gallery", images: [slot(`${client}: tela principal`), slot(`${client}: fluxo no celular`)] },
      { type: "list", heading: "O que as pessoas disseram", items: [
        "Quero entender em que etapa estou só de bater o olho;",
        "Quero concluir a tarefa principal em poucos passos;",
        "Quero um retorno claro depois de cada ação;",
        "Quero confiar nas informações que estou vendo;",
        "Quero a mesma experiência no celular e no computador;",
        "Quero encontrar ajuda sem sair do fluxo.",
      ] },
      { type: "image", size: "wide", image: slot(`${client}: fluxo do usuário`) },
      { type: "image", size: "full", image: slot(`${client}: interface final`) },
      { type: "text", heading: "O resultado", body: [
        "Com os princípios definidos, explorei layouts em baixa fidelidade, testei os fluxos mais arriscados com usuários reais e iterei até a interface parecer óbvia.",
        "O design final foi documentado em uma biblioteca de componentes, para o time manter o produto consistente enquanto ele cresce.",
      ] },
    ],
  }),
};

function build(locale: Locale, items: CaseSummary[]): CaseStudy[] {
  return items.map((c) => ({
    slug: c.slug,
    client: c.client,
    year: years[c.slug] ?? "",
    title: c.title,
    cover: c.cover,
    theme: c.theme,
    ...story[locale](c.client),
  }));
}

export const casesLocal: Record<Locale, CaseStudy[]> = {
  en: [arcosEn, ...build("en", homeEn.cases.items.filter((c) => c.slug !== "arcos" && !c.locked))],
  pt: [arcosPt, ...build("pt", homePt.cases.items.filter((c) => c.slug !== "arcos" && !c.locked))],
};
