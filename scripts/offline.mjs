import fs from 'node:fs'
const read=p=>fs.readFileSync(p,'utf8')
const assets=fs.readdirSync('dist/assets')
function pick(ext){
 const files=assets.filter(f=>f.endsWith(ext))
 if(files.length!==1)throw Error('Build a single entry first: '+ext)
 return read('dist/assets/'+files[0])
}
const data={}
for(const f of ['products','store-config','guides']) data['/data/'+f+'.json']=JSON.parse(read('public/data/'+f+'.json'))
const urls=new Set([...data['/data/products.json'].map(p=>p.image),data['/data/store-config.json'].contacts.wechatQrImage].filter(Boolean))
const images={}
for(const url of urls)images[url]=fs.readFileSync('public/'+url).toString('base64')
const bootstrap=`const records=${JSON.stringify(data)},photos=${JSON.stringify(images)};
for(const path in photos){
 const raw=atob(photos[path]),bytes=new Uint8Array(raw.length);
 for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
 photos[path]=URL.createObjectURL(new Blob([bytes],{type:"image/jpeg"}));
}
for(const item of records['/data/products.json'])if(item.image)item.image=photos[item.image];
const contacts=records['/data/store-config.json'].contacts;
if(contacts.wechatQrImage)contacts.wechatQrImage=photos[contacts.wechatQrImage];
const fetch=async url=>({json:async()=>records[url]});`
const code=pick('.js')
const html=read('index.html').replace('</head>',()=>'<style>'+pick('.css')+'</style></head>').replace(/<script type="module"[^>]+><\/script>/,()=>'<script>(()=>{'+(bootstrap+'\n'+code).replace(/<\/script/gi,'<\\/script')+'\n})();</script>')
fs.mkdirSync('outputs',{recursive:true})
fs.writeFileSync('outputs/MissShi-Catalog.html',html)
new Function(html.slice(html.indexOf('<script>')+8,html.lastIndexOf('</script>')))
console.log('Offline HTML ready',urls.size,'images')
