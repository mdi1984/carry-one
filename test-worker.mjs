import { createRequire } from "node:module";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const { unstable_dev }=createRequire(import.meta.url)(process.argv[2]||"wrangler");
const mf=await unstable_dev("worker.mjs",{local:true,persist:false,ip:"127.0.0.1",port:0,experimental:{disableExperimentalWarning:true}});
try {
 const origin="http://127.0.0.1:"+mf.port;
 const home=await fetch(origin+"/");
 assert.equal(home.status,200);
 const html=await home.text();
 assert.match(html,/function dailyBoard/);
 const favicon=html.match(/<link rel="icon"[^>]+href="data:image\/svg\+xml,([^"]+)"/);
 assert.ok(favicon, "Missing inline favicon");
 assert.equal(decodeURIComponent(favicon[1]),readFileSync("docs/coin.svg","utf8").trim());
 const day=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Vienna",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
 const request=(data,from=origin)=>fetch(origin+"/api/daily",data?{method:"POST",headers:{Origin:from,"Content-Type":"application/json"},body:JSON.stringify(data)}:{});
 assert.deepEqual(await (await request()).json(),{day,rows:[]});
 assert.equal((await request({day,points:90},"https://other.example.org")).status,403);
 assert.equal((await request({day:"2000-01-01",points:0})).status,409);
 for(const points of [-10,105,6,2.1,"100",null])assert.equal((await request({day,points})).status,400);
 assert.equal((await request({day,points:100,name:"test"})).status,400);
 const one=await request({day,points:90});
 assert.equal(one.status,200,await one.text());
 await Promise.all([90,100,100,0,90].map(points=>request({day,points})));
 assert.deepEqual(await (await request()).json(),{day,rows:[{points:100,entries:2},{points:90,entries:3},{points:0,entries:1}]});
 console.log("Passed local Worker tests for validation, dates, concurrent increments and ties.");
}finally{await mf.stop()}
