export const show3d = (id: string) => dispatchEvent(new CustomEvent('demo:show', { detail: id }));
export const openBot = (project?: string) => dispatchEvent(new CustomEvent('demo:bot', { detail: project }));
export const validMobile = (s: string) => {
  const d = s.replace(/[०-९]/g, c => String('०१२३४५६७८९'.indexOf(c))).replace(/\D/g, '').replace(/^(0|91)(?=\d{10}$)/, '');
  return /^[6-9]\d{9}$/.test(d) ? d : null;
};
import { brand } from '../config';
export const waLink = (rows: [string, string][]) =>
  `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(`Website enquiry, ${brand.name}\n` + rows.map(r => r.join(': ')).join('\n'))}`;
