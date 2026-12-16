import fs from 'node:fs'
import sharp from 'sharp'
import {createHash} from 'node:crypto'
const root='public/cake/',file='docs/IMAGE_PROGRESS.json',out='docs/contacts/'
const hash=p=>createHash('sha256').update(fs.readFileSync(p)).digest('hex')
const db=fs.existsSync(file)?JSON.parse(fs.readFileSync(file)):{images:[],phases:[]}
const rows=db.images,expected=[...fs.readFileSync('docs/IMAGE_REQUIREMENTS.md','utf8').matchAll(/^- (.+?)\.png /gm)].map(m=>m[1])
function save(){
 const missing=expected.filter(id=>!fs.existsSync(root+id+'.webp'))
 const pending=rows.filter(r=>r.integration==='pending')
 const summary=['# Image progress','47 Gemini matches plus one corporate supporting photo. Product variants use product- to preserve originals. ID 43 duplicates 39. No Git repository.',...db.phases,'Next task — '+db.next,'Originals '+rows.length+' | integrated '+rows.filter(r=>r.processing==='webp').length+' new + 9 preserved'+' | duplicates '+rows.filter(r=>r.duplicateOf).length,'Pending IDs '+pending.map(r=>r.id).join(', '),'Missing requested shots ('+missing.length+') '+missing.join(', '),'Resume from docs/contacts and IMAGE_PROGRESS.json. Run node scripts/batch-images.mjs "phase" "next task" "ID:stem ID:stem". Use ?subject for unresolved. Restart Next after imports.'].join('\n\n')
 fs.writeFileSync(file+'.tmp',JSON.stringify(db,null,2));for(let retry=0;;retry++){
 try{fs.renameSync(file+'.tmp',file);break}catch(error){
 if(error.code!=='EPERM'||retry>=10)throw error
 Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,100)
 }
}
 fs.writeFileSync('docs/IMAGE_PROGRESS.md',summary+'\n')
}
if(!rows.length){
 fs.mkdirSync(out,{recursive:true})
 for(const name of fs.readdirSync(root).filter(x=>/\.(png|webp|jpg|jpeg)$/i.test(x))){
 const p=root+name,{width,height}=await sharp(p).metadata(),sha256=hash(p),dup=rows.find(r=>r.sha256===sha256),existing=name.endsWith('.webp')
 rows.push({id:rows.length+1,original:name,width,height,bytes:fs.statSync(p).size,sha256,duplicateOf:dup?.id,subject:existing?name.split('.')[0]:null,expected:existing?name:null,destination:existing?p:null,confidence:existing?'existing':null,processing:existing?'preserved':dup?'duplicate':'pending',integration:existing?'live':dup?'duplicate':'pending'})
 }
 db.next='Identify hero and about';save()
 const todo=rows.filter(r=>r.integration==='pending')
 for(let i=0;i<todo.length;i+=12){
 const batch=todo.slice(i,i+12),layers=[]
 for(const [j,r] of batch.entries()){
 const left=j%4*200,top=Math.floor(j/4)*224
 layers.push({input:await sharp(root+r.original).resize(200,200,{fit:'contain'}).png().toBuffer(),left,top},{input:Buffer.from('<svg width="200" height="24"><text x="86" y="19" font-size="18">'+r.id+'</text></svg>'),left,top:top+200})
 }
 await sharp({create:{width:800,height:Math.ceil(batch.length/4)*224,channels:3,background:'#eee'}}).composite(layers).jpeg({quality:78}).toFile(out+(1+i/12)+'.jpg')
 }
}
const [phase,next,list]=process.argv.slice(2)
if(phase){
 for(const pair of list?.split(' ').filter(Boolean)||[]){
 const [id,key]=pair.split(':'),r=rows[id-1]
 if(!['pending','unresolved'].includes(r.integration))continue
 if(key.startsWith('?')){Object.assign(r,{subject:key.slice(1),confidence:'low',processing:'preserved',integration:'unresolved'});continue}
 if(key!=='corporate-box'&&!expected.includes(key))throw Error(key)
 const variant=rows.some(x=>x.original===key+'.webp')
 const name=(variant?'product-':'')+key+'.webp',p=root+name,size=/^(hero-|red-velvet-isolated)/.test(key)?1600:/^(about|corporate-box|category-|gallery-)/.test(key)?1100:800
 const keep=fs.existsSync(p)
 if(!keep)await sharp(root+r.original).rotate().resize(size,size,{fit:'inside',withoutEnlargement:true}).webp({quality:size===1600?90:86}).toFile(p)
 await sharp(p).stats()
 Object.assign(r,{subject:key,expected:name,destination:p,confidence:'high',processing:keep?'existing protected':'webp',integration:keep?'alternate':'live',outputHash:hash(p)})
 save()
 }
 db.phases.push(phase);db.next=next;save()
}
console.log(rows.length,rows.filter(r=>r.duplicateOf).map(r=>[r.id,r.duplicateOf]),fs.readdirSync(out))
