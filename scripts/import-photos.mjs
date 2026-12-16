import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'
const dir=process.argv[2]
if(!dir) throw Error('Supply an extracted batch folder')
const brief=await fs.readFile('docs/IMAGE_REQUIREMENTS.md','utf8')
const allowed=new Set([...brief.matchAll(/^- (.+?)\.png \|/gm)].map(x=>x[1]))
for(const filename of await fs.readdir(dir,{recursive:true})){
 const {name,ext}=path.parse(filename)
 if(!allowed.has(name)||!/^\.(jpe?g|png)$/i.test(ext))continue
 const dest='public/cake/'+name+'.webp'
 const bytes=await sharp(path.join(dir,filename)).rotate().resize(1600,1600,{fit:'cover',withoutEnlargement:true}).flatten({background:'#000'}).webp({quality:86}).toBuffer()
 try{await fs.writeFile(dest,bytes,{flag:'wx'});console.log('Added',dest)}
 catch(e){if(e.code!=='EEXIST')throw e;console.log('Preserved existing',dest)}
}
