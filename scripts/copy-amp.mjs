import {cpSync,mkdirSync,copyFileSync,writeFileSync} from 'node:fs';
mkdirSync('out/amp',{recursive:true});cpSync('dist/amp','out/amp',{recursive:true});cpSync('dist/assets','out/assets',{recursive:true});for(const f of ['robots.txt','sitemap_index.xml','page-sitemap.xml','post-sitemap.xml','category-sitemap.xml'])copyFileSync('dist/'+f,'out/'+f);writeFileSync('out/.nojekyll','');
