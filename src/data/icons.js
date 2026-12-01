import {
  siDjango, siExpress, siFastapi, siPostgresql, siPrisma, siFirebase, siDocker, siPython, siReact,
  siNodedotjs, siTypescript, siJavascript, siGit, siRender, siPostman, siMysql, siSqlite, siFlask,
  siTailwindcss, siHtml5, siMixpanel, siScikitlearn, siPytorch, siHuggingface, siSpringboot,
  siJsonwebtokens, siGooglecalendar, siResend, siVite, siNetlify, siGithub, siNeon,
} from 'simple-icons';

// Brand logos from Simple Icons (CC0), keyed by the tech ids in profile.js.
export const icons = {
  django: siDjango,
  express: siExpress,
  fastapi: siFastapi,
  postgres: siPostgresql,
  prisma: siPrisma,
  firebase: siFirebase,
  docker: siDocker,
  python: siPython,
  react: siReact,
  node: siNodedotjs,
  typescript: siTypescript,
  javascript: siJavascript,
  git: siGit,
  render: siRender,
  postman: siPostman,
  mysql: siMysql,
  sqlite: siSqlite,
  flask: siFlask,
  tailwind: siTailwindcss,
  html: siHtml5,
  mixpanel: siMixpanel,
  sklearn: siScikitlearn,
  pytorch: siPytorch,
  huggingface: siHuggingface,
  distilbert: siHuggingface,
  spring: siSpringboot,
  jwt: siJsonwebtokens,
  gcal: siGooglecalendar,
  resend: siResend,
  vite: siVite,
  netlify: siNetlify,
  github: siGithub,
  neon: siNeon,
};

// Very dark brand colours vanish on the dark theme, so those follow the text colour instead.
const isDark = (hex) => {
  const n = parseInt(hex, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 70;
};

export const brandColor = (id) => {
  const i = icons[id];
  if (!i) return 'currentColor';
  return isDark(i.hex) ? 'var(--ink)' : `#${i.hex}`;
};
