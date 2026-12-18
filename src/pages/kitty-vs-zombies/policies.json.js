import { parse, TEXT_NODE } from 'ultrahtml';
import { querySelector } from 'ultrahtml/selector';
import { decodeHTML } from 'entities';
import privacy from './privacy/index.html?raw';
import terms from './terms/index.html?raw';
import music from '../music-policy/index.html?raw';

// Only document text goes into the game's reader. The original page retains
// its navigation and clickable links, reachable through the Website button.
function render(node) {
  if (node.type === TEXT_NODE) return decodeHTML(node.value);
  const text = node.children?.map(render).join('') ?? '';
  return node.name === 'strong' || node.name === 'h2' ? `<b>${text}</b>` : text;
}

function documentText(html) {
  const main = querySelector(parse(html), 'main');
  const blocks = main.children.flatMap(block => block.name === 'ul' ? block.children : block)
    .filter(block => !['a', 'h1', 'footer'].includes(block.name) && render(block).trim());
  if (blocks.some(block => !['p', 'h2', 'li'].includes(block.name))) {
    throw new Error('Unsupported legal page block. Update the in-game reader export.');
  }
  const text = blocks.map(block => render(block).trim()).join('\n\n');
  if (!text.includes('Effective ') || !text.includes('<b>') || !text.includes('info@clawsntails.com')) {
    throw new Error('Incomplete in-game policy. Check the legal page markup.');
  }
  return text;
}

export function GET() {
  return Response.json({
    privacy: documentText(privacy),
    terms: documentText(terms),
    music: documentText(music),
  });
}
