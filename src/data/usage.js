import { featured, infera, clientWork, earlier, experience } from './profile';

// Where each technology id actually appears on the page.
export const usage = (() => {
  const map = {};
  const add = (ids, label) => ids.forEach((id) => (map[id] ||= new Set()).add(label));
  add(featured.tech, featured.name);
  add(infera.tech, infera.name);
  clientWork.forEach((c) => add(c.tech, c.name));
  earlier.forEach((p) => add(p.tech, p.name));
  experience.forEach((e) => add(e.tech, `${e.title}, ${e.org}`));
  return Object.fromEntries(Object.entries(map).map(([k, v]) => [k, [...v]]));
})();

export const projectsUsing = (ids) => [...new Set(ids.flatMap((id) => usage[id] || []))];
