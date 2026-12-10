import type { APIRoute } from 'astro';

const origin = 'https://www.oficinasvirtualesguatemala.com';
const paths = [
  '/',
  '/comparativa-alquiler-oficinas-guatemala',
  '/direccion-fiscal-guatemala-guia-legal',
  '/salas-de-reuniones-guatemala',
  '/precios-oficina-virtual-guatemala',
  '/como-elegir-oficina-virtual-guatemala',
  '/oficina-virtual-emprendedores-remotos-guatemala'
];

export const GET: APIRoute = () => {
  const lastmod = '2026-12-10';
  const entries = paths.map((path) => '<url><loc>' + origin + path + '</loc><lastmod>' + lastmod + '</lastmod></url>').join('');
  const xml = '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + entries + '</urlset>';
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
