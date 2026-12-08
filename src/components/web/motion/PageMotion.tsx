"use client";

import { useEffect } from "react";
import { initFooter, initGetApp, initNav, initReveal } from "./chrome";
import { initAppCard, initCardSec, initHero, initInside, initOneApp, initPillars, initPlans, initPlansSlide, initVirtual } from "./home";
import { initAboutHero, initArticle, initBlog, initToc, initContact, initLife, initPhysical, initStory, initValues, initVCards, initWallet, initWorld } from "./pages";
import { initSnap, initSnapOne } from "./snap";
import type { Init } from "./util";

/** Runs one `_initX()` port for the lifetime of the page. */
function useInit(init: Init) {
  useEffect(() => init() ?? undefined, [init]);
}

// Each page calls its hooks in the order its artboard's componentDidMount
// called the _initX() methods. Effects run in that same order.

const useNav = () => useInit(initNav);
const useFooter = () => useInit(initFooter);
const useGetApp = () => useInit(initGetApp);
const useReveal = () => useInit(initReveal);

const useHero = () => useInit(initHero);
const useOneApp = () => useInit(initOneApp);
const useSnapOne = () => useInit(initSnapOne);
const useAppCard = () => useInit(initAppCard);
const useCardSec = () => useInit(initCardSec);
const useVirtual = () => useInit(initVirtual);
const usePillars = () => useInit(initPillars);
const useInside = () => useInit(initInside);
const usePlans = () => useInit(initPlans);
const usePlansSlide = () => useInit(initPlansSlide);

const snapAbout: Init = () => initSnap(["#about-story", "#values", "#life", "#world", "#cta"], [["hero", "#about-hero"]]);
const snapCard: Init = () => initSnap(["#wallet", "#vc-platinum", "#vc-signature", "#vc-infinite", "#cta"], [["hero", "#about-hero"], ["plain", "#physical"]]);
const snapBlog: Init = () => initSnap(["#blog-hero", "#cta"], []);
const snapContact: Init = () => initSnap(["#contact-direct", "#contact-app", "#cta"], [["hero", "#about-hero"]]);
const heroAbout: Init = () => initAboutHero("about");
const heroCard: Init = () => initAboutHero("card");
const heroContact: Init = () => initAboutHero("contact");

export function HomeMotion() {
  useNav();
  useHero();
  useOneApp();
  useSnapOne();
  useAppCard();
  useCardSec();
  useVirtual();
  usePillars();
  useInside();
  useFooter();
  usePlans();
  usePlansSlide();
  useGetApp();
  useReveal();
  return null;
}

export function AboutMotion() {
  useNav();
  useInit(snapAbout);
  useInit(heroAbout);
  useInit(initStory);
  useInit(initValues);
  useInit(initLife);
  useInit(initWorld);
  useFooter();
  useGetApp();
  useReveal();
  return null;
}

export function CardMotion() {
  useNav();
  useInit(snapCard);
  useInit(heroCard);
  useInit(initWallet);
  useInit(initVCards);
  useInit(initPhysical);
  useFooter();
  useGetApp();
  useReveal();
  return null;
}

export function BlogMotion() {
  useNav();
  useInit(snapBlog);
  useInit(initBlog);
  useFooter();
  useGetApp();
  useReveal();
  return null;
}

export function ArticleMotion() {
  useNav();
  useInit(initArticle);
  useInit(initToc);
  useFooter();
  useGetApp();
  useReveal();
  return null;
}

export function ContactMotion() {
  useNav();
  useInit(snapContact);
  useInit(heroContact);
  useInit(initContact);
  useFooter();
  useGetApp();
  useReveal();
  return null;
}

/** Pages outside the design (legal, search, categories…): shared layout only. */
export function ShellMotion() {
  useNav();
  useFooter();
  useGetApp();
  return null;
}
