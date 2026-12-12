import { build } from 'vite';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { page, watchPage, projects, asset, embed, escape, titleOf, contact } from '../src/premiere/render.js';

const origin = 'https://delta-film.com';
const root = origin + '/';
const home = {
  title: 'Artem Sambura | Director, Editor and VFX Artist | DELTA FILM',
  description: 'Explore commercials, music videos, show intros and visual effects by director and editor Artem Sambura. Watch the films and contact DELTA FILM about your project.',
  path: '/', alt: 'DELTA FILM and Artem Sambura with the studio monogram.'
};
const template = await readFile('index.html', 'utf8');
const {output} = await build({
  configFile:false,
  build: { rollupOptions:{input:'src/premiere/client.js'} }
});
const js = '/' + output.find(chunk => chunk.isEntry).fileName;
const css = '/' + output.find(chunk => chunk.fileName.endsWith('.css')).fileName;
const thumbnail = p => origin + (p.poster ? asset(p.poster) : '/sharing/social-card.png');
const ref = id => ({'@id':root + '#' + id});
const person = {
  '@type':'Person', ...ref('artem-sambura'), name:'Artem Sambura', url:root,
  jobTitle:'Director and Editor', worksFor:ref('organization')
};
const organization = {
  '@type':'Organization', ...ref('organization'), name:'DELTA FILM',
  url:root, logo:root+'apple-touch-icon.png', email:contact.email, sameAs:[contact.instagram]
};
const site = {
  '@type':'WebSite', ...ref('website'), name:'DELTA FILM', url:root,
  inLanguage:'en', publisher:ref('organization')
};

// For first-party cuts without a time-zoned source timestamp, use the first
// public DELTA FILM upload (production readiness in UTC), never the build time.
function linkedData(p) {
  const url=origin+p.path;
  const graph=[site,person,organization];
  const webPage = {
    '@type':p.slug?'WebPage':'ProfilePage', '@id':url+'#page', url,
    name:p.title, description:p.description, inLanguage:'en', isPartOf:ref('website')
  };
  if (p.slug) {
    const id=url+'#video';
    graph.push({...webPage,mainEntity:{'@id':id},breadcrumb:{'@id':url+'#breadcrumb'}}, {
      '@type':'VideoObject','@id':id, name:titleOf(p), description:p.description,
      thumbnailUrl:[thumbnail(p)], uploadDate:p.uploadDate, duration:p.duration,
      ...(p.src ? {contentUrl:origin+p.src} : {embedUrl:embed(p)}),
      mainEntityOfPage:{'@id':webPage['@id']}
    },{
      '@type':'BreadcrumbList','@id':url+'#breadcrumb',itemListElement:[
        {'@type':'ListItem',position:1,name:'DELTA FILM',item:root},
        {'@type':'ListItem',position:2,name:titleOf(p),item:url}
      ]
    });
  } else {
    graph.push({...webPage, mainEntity:ref('artem-sambura'), hasPart:projects.map(f=>({'@id':origin+f.path+'#page'}))});
  }
  return JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c');
}

function asSeconds(iso) {
  const [,m,s]=/^PT(?:(\d+)M)?(?:(\d+)S)?$/.exec(iso);
  return Number(m||0)*60 + Number(s||0);
}
function sitemapVideo(p) {
  const player=p.src ? 'content_loc' : 'player_loc';
  const src=p.src ? origin+p.src : embed(p);
  return `<video:video>
      <video:thumbnail_loc>${thumbnail(p)}</video:thumbnail_loc>
      <video:title>${escape(titleOf(p))}</video:title>
      <video:description>${escape(p.description)}</video:description>
      <video:${player}>${escape(src)}</video:${player}>
      <video:duration>${asSeconds(p.duration)}</video:duration>
      <video:publication_date>${p.uploadDate}</video:publication_date>
    </video:video>`;
}
const pages = [home,...projects];
for (const p of pages) {
  const folder = 'dist'+p.path;
  const data={
    js,css, url:origin+p.path, title:escape(p.title), description:escape(p.description),
    type:p.slug?'video.other':'website', image:thumbnail(p), alt:escape(p.alt),
    slug:p.slug || '', schema:linkedData(p), body:p.slug?watchPage(p):page(),
    robots:process.env.VERCEL_ENV==='preview' ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-video-preview:-1, max-snippet:-1'
  };
  const html=template.replace(/\{\{(\w+)\}\}/g,(_,key)=>data[key]??'');
  await mkdir(folder,{recursive:true});
  await writeFile(folder+'index.html',html);
}
await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${pages.map(p=>`  <url>
    <loc>${origin+p.path}</loc>${p.slug?'\n    '+sitemapVideo(p):''}
  </url>`).join('\n')}
</urlset>
`);
console.log('Generated %d pages and %d video sitemap entries.',pages.length,projects.length);
