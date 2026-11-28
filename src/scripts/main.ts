import { applyI18n, getLang } from './i18n';
import { initCore, ScrollTrigger } from './motion/core';
import { initFitText } from './motion/fit-text';
import { initWords } from './motion/words';
import { initFlows } from './motion/flow';
import { initHeroCards } from './motion/hero-cards';
import { initCarousel } from './motion/carousel';
import { initPiles } from './motion/piles';
import { initFooterStretch } from './motion/footer-stretch';
import { initSectionLabel } from './motion/section-label';
import { initCascades } from './motion/cascade';
import { initProjectDialog } from './ui/project-dialog';
import { initCvViewer } from './ui/cv-viewer';
import { initSectionMenu } from './ui/section-menu';
import { initSettings } from './ui/settings';
import { initContactForm } from './ui/contact-form';
import { initToaster } from './ui/toaster';
import { initArchiveFilters } from './ui/archive-filters';
import { initCursors } from './ui/cursor';
import { initPortfolioEffects } from './motion/portfolio-effects';
import { initPortfolioChat } from './ui/portfolio-chat';

const root = document.documentElement;

// Cancels the head script's safety net: from here on JS owns the entrance states.
root.classList.add('motion-ready');

// Language first, so nothing animates in and then changes text.
{const __t=performance.now();applyI18n(document, getLang());(window.__inits??=[]).push(['applyI18n',performance.now()-__t]);}
{const __t=performance.now();initCore();(window.__inits??=[]).push(['initCore',performance.now()-__t]);}

// Interactions that do not depend on measured text.
{const __t=performance.now();initToaster();(window.__inits??=[]).push(['initToaster',performance.now()-__t]);}
{const __t=performance.now();initSettings();(window.__inits??=[]).push(['initSettings',performance.now()-__t]);}
{const __t=performance.now();initContactForm();(window.__inits??=[]).push(['initContactForm',performance.now()-__t]);}
{const __t=performance.now();initProjectDialog();(window.__inits??=[]).push(['initProjectDialog',performance.now()-__t]);}
{const __t=performance.now();initCvViewer();(window.__inits??=[]).push(['initCvViewer',performance.now()-__t]);}
{const __t=performance.now();initPortfolioChat();(window.__inits??=[]).push(['initPortfolioChat',performance.now()-__t]);}
{const __t=performance.now();initSectionMenu();(window.__inits??=[]).push(['initSectionMenu',performance.now()-__t]);}

const fontsReady = Promise.race([document.fonts.ready, new Promise((resolve) => setTimeout(resolve, 1500))]);

fontsReady.then(() => {
  {const __t=performance.now();initFitText();(window.__inits??=[]).push(['initFitText',performance.now()-__t]);}
  {const __t=performance.now();initWords();(window.__inits??=[]).push(['initWords',performance.now()-__t]);}
  {const __t=performance.now();initFlows();(window.__inits??=[]).push(['initFlows',performance.now()-__t]);}
  {const __t=performance.now();initPortfolioEffects();(window.__inits??=[]).push(['initPortfolioEffects',performance.now()-__t]);}

  const hero = document.querySelector<HTMLElement>('[data-hero-cards]');
  {const __t=performance.now();if (hero) initHeroCards(hero);(window.__inits??=[]).push(['initHeroCards',performance.now()-__t]);}
  const carousel = document.querySelector<HTMLElement>('[data-carousel]');
  {const __t=performance.now();if (carousel) initCarousel(carousel);(window.__inits??=[]).push(['initCarousel',performance.now()-__t]);}

  {const __t=performance.now();initPiles();(window.__inits??=[]).push(['initPiles',performance.now()-__t]);}
  {const __t=performance.now();initArchiveFilters();(window.__inits??=[]).push(['initArchiveFilters',performance.now()-__t]);}
  {const __t=performance.now();initCascades();(window.__inits??=[]).push(['initCascades',performance.now()-__t]);}
  {const __t=performance.now();initCursors();(window.__inits??=[]).push(['initCursors',performance.now()-__t]);}
  {const __t=performance.now();initFooterStretch();(window.__inits??=[]).push(['initFooterStretch',performance.now()-__t]);}
  {const __t=performance.now();initSectionLabel();(window.__inits??=[]).push(['initSectionLabel',performance.now()-__t]);}
  ScrollTrigger.refresh();
});
