import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeSiteOrigin, buildStructuredData, buildImageSitemap, seo } from '../lib/seo.mjs';
const origin = 'https://example.com';
const photos = [{src:'/photos/baloe.webp',alt:'Puppy Baloe kijkt opzij.'},{src:'/photos/baloe-2.webp',alt:'Baloe kijkt naar de camera.'}];
test('canonical origin remains HTTPS and rejects malformed or credential-bearing values', () => {
  assert.equal(normalizeSiteOrigin('https://example.com/?tracking=1#foto'), origin);
  for(const value of [undefined, '', 'not-a-url', 'javascript:alert(1)', 'http://example.com', 'https://user:password@example.com']) assert.equal(normalizeSiteOrigin(value), undefined);
});
test('local business graph connects both services, the page and the photos without inventing personal data', () => {
  const data = buildStructuredData(origin,photos);
  const nodes = data['@graph'];
  const ids = nodes.map(node=>node['@id']);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.every(id=>id.startsWith(`${origin}/#`)));
  const organization=nodes.find(node=>node['@type']==='Organization');
  const services=nodes.filter(node=>node['@type']==='Service');
  assert.deepEqual(services.map(service=>service.serviceType),['Hondenfotografie','Puppyfotografie']);
  assert.ok(services.every(service=>service.provider['@id']===organization['@id'] && service.areaServed.name==='Eindhoven en omgeving'));
  assert.ok(services.every(service=>service.image.length===2 && service.image.every(image=>image.contentUrl.startsWith(`${origin}/photos/`))));
  assert.doesNotMatch(JSON.stringify(data), /gmail|PostalAddress|aggregateRating|openingHours/);
  assert.match(seo.title,/puppyfotografie Eindhoven/);
});
test('preview graph stays valid without a canonical origin', () => {
  const data=buildStructuredData(undefined,photos);
  assert.doesNotMatch(JSON.stringify(data), /undefined|null/);
  assert.equal(data['@graph'][0]['@id'],'#business');
});
test('image sitemap lists one canonical page, deduplicates photos and escapes XML', () => {
  const xml=buildImageSitemap(origin,[...photos,photos[0],{src:''},{src:'/photos/a.webp?a=1&b=2'}]);
  assert.equal((xml.match(/<url>/g)||[]).length,1);
  assert.equal((xml.match(/<image:image>/g)||[]).length,3);
  assert.ok(xml.includes(`<loc>${origin}/</loc>`));
  assert.ok(xml.includes('a=1&amp;b=2'));
  assert.ok(xml.includes('xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"'));
});
