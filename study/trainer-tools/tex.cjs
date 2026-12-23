// Reads [[card id, TeX, display?], ...] and prints the ones KaTeX refuses.
const katex=require(process.env.LIB?process.env.LIB+'/node_modules/katex':'katex'); let s='';
process.stdin.on('data',d=>s+=d).on('end',()=>{const bad=[];
  for(const [id,t,displayMode] of JSON.parse(s)) try{katex.renderToString(t,{displayMode,throwOnError:true,strict:'ignore'})}catch(e){bad.push(`${id}: TeX "${t}": ${String(e.message).slice(0,120)}`)}
  console.log(JSON.stringify(bad))});
