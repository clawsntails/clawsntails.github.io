import { languages, policies } from '../../../policies.js';

export function getStaticPaths() {
  return languages.map(lang => ({ params: { lang } }));
}

export const GET = ({ params }) => policies(params.lang);
