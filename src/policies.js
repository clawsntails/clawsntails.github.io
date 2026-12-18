import { parse, TEXT_NODE } from 'ultrahtml';
import { querySelector } from 'ultrahtml/selector';
import { decodeHTML } from 'entities';
const pages = import.meta.glob([
  './pages/kitty-vs-zombies/terms/**/index.html',
  './pages/kitty-vs-zombies/privacy/**/index.html',
  './pages/music-policy/**/index.html',
], { eager: true, query: '?raw', import: 'default' });

export const languages = ['de', 'es', 'fr', 'pt', 'ru'];

// Only document text goes into the game's reader. The original page retains
// its navigation and clickable links, reachable through the Website button.
function render(node) {
  if (node.type === TEXT_NODE) return decodeHTML(node.value);
  const text = node.children?.map(render).join('') ?? '';
  return node.name === 'strong' || node.name === 'h2' ? `<b>${text}</b>` : text;
}

function documentText(path, language) {
  const folder = language === 'en' ? '' : language + '/';
  const page = parse(pages[`./pages/${path}/${folder}index.html`]);
  const main = querySelector(page, 'main');
  if (querySelector(page, 'html').attributes.lang !== language || !querySelector(main, 'time')) {
    throw new Error(`Invalid locale or missing effective date for ${language}/${path}`);
  }
  const blocks = main.children.flatMap(block => block.name === 'ul' ? block.children : block)
    .filter(block => !['a', 'h1', 'nav', 'footer'].includes(block.name) && render(block).trim());
  if (blocks.some(block => !['p', 'h2', 'li'].includes(block.name))) {
    throw new Error('Unsupported legal page block. Update the in-game reader export.');
  }
  const text = blocks.map(block => render(block).trim()).join('\n\n');
  if (!text.includes('<b>') || !text.includes('info@clawsntails.com')) {
    throw new Error('Incomplete in-game policy. Check the legal page markup.');
  }
  return text;
}

export function policies(language) {
  return Response.json({
    language,
    privacy: documentText('kitty-vs-zombies/privacy', language),
    terms: documentText('kitty-vs-zombies/terms', language),
    music: documentText('music-policy', language),
  });
}
