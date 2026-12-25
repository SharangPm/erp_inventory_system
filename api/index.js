// Zero-setup demo API for Vercel. Real backend (backend/) uses MongoDB/ERPNext;
// this seeded in-memory version lets the live demo work without env vars.
const now=()=>new Date().toISOString();
let users=[{_id:'u1',id:'u1',name:'Demo Admin',email:'demo@demo.com',password:'Demo123!',role:'admin'}];
let products=[
 {_id:'p1',name:'Wireless Mouse',sku:'WM-001',category:'Electronics',price:999,stock:120,lowStockThreshold:10,createdAt:now()},
 {_id:'p2',name:'Mechanical Keyboard',sku:'MK-002',category:'Electronics',price:3499,stock:45,lowStockThreshold:10,createdAt:now()},
 {_id:'p3',name:'USB-C Cable',sku:'UC-003',category:'Accessories',price:499,stock:8,lowStockThreshold:15,createdAt:now()},
 {_id:'p4',name:'Laptop Stand',sku:'LS-004',category:'Accessories',price:1499,stock:60,lowStockThreshold:10,createdAt:now()},
 {_id:'p5',name:'Monitor 24 inch',sku:'MN-005',category:'Electronics',price:12999,stock:18,lowStockThreshold:5,createdAt:now()},
];
let orders=[{_id:'o1',customerName:'Acme Traders',items:[{product:'p1',name:'Wireless Mouse',quantity:2,price:999}],totalAmount:1998,status:'Confirmed',createdBy:{name:'Demo Admin',email:'demo@demo.com',role:'admin'},createdAt:now()}];
const pub=u=>({id:u._id,name:u.name,email:u.email,role:u.role});
const token=u=>Buffer.from(JSON.stringify(pub(u))).toString('base64url')+'.demo';
const auth=req=>{try{return JSON.parse(Buffer.from((req.headers.authorization||'').replace('Bearer ','').split('.')[0],'base64url').toString())}catch{return null}};
async function body(req){if(req.body&&typeof req.body==='object')return req.body;let s='';try{for await(const c of req)s+=c;}catch{}try{return JSON.parse(s||'{}')}catch{return{}}}
export default async function handler(req,res){
 const url=new URL(req.url,'http://x');const p=url.pathname.replace(/^\/api/,'')||'/';const b=await body(req);const send=(c,o)=>res.status(c).json(o);
 if(p==='/health')return send(200,{message:'API is running',demo:true});
 if(p==='/auth/register'){if(!b.name||!b.email||!b.password)return send(400,{message:'Name, email, and password are required.'});if(users.some(u=>u.email===String(b.email).toLowerCase()))return send(409,{message:'Email is already registered.'});const u={_id:'u'+Date.now(),name:b.name,email:String(b.email).toLowerCase(),password:b.password,role:'admin'};users.push(u);return send(201,{user:pub(u),token:token(u)});}
 if(p==='/auth/login'){const u=users.find(x=>x.email===String(b.email||'').toLowerCase()&&x.password===b.password);return u?send(200,{token:token(u),user:pub(u)}):send(401,{message:'Invalid email or password.'});}
 const me=auth(req);if(!me)return send(401,{message:'Unauthorized'});
 if(p==='/products'&&req.method==='GET')return send(200,products);
 if(p==='/products/sync'&&req.method==='POST')return send(200,{synced:products.length,message:'Demo sync complete (ERPNext not configured)'});
 if(p==='/products'&&req.method==='POST'){if(products.some(x=>x.sku===b.sku))return send(400,{message:'SKU already exists.'});const prod={_id:'p'+Date.now(),stock:Number(b.stock)||0,price:Number(b.price)||0,lowStockThreshold:Number(b.lowStockThreshold)||10,createdAt:now(),...b};products.unshift(prod);return send(201,prod);}
 const pm=p.match(/^\/products\/([^/]+)(\/stock)?$/);if(pm){const prod=products.find(x=>x._id===pm[1]);if(!prod)return send(404,{message:'Product not found.'});if(req.method==='GET')return send(200,prod);if(pm[2])prod.stock=Math.max(0,Number(b.stock)||0);else Object.assign(prod,b);return send(200,prod);}
 if(p==='/orders'&&req.method==='GET')return send(200,orders);
 if(p==='/orders'&&req.method==='POST'){const items=b.items||[];let total=0;const lines=[];for(const it of items){const prod=products.find(x=>x._id===it.product);if(!prod)return send(400,{message:'One or more products do not exist.'});if(prod.stock<it.quantity)return send(400,{message:`Insufficient stock for ${prod.name}.`});lines.push({prod,qty:it.quantity});total+=prod.price*it.quantity;}lines.forEach(({prod,qty})=>prod.stock-=qty);const order={_id:'o'+Date.now(),customerName:b.customerName,items:lines.map(({prod,qty})=>({product:prod._id,name:prod.name,quantity:qty,price:prod.price})),totalAmount:total,status:'Pending',createdBy:me,createdAt:now()};orders.unshift(order);return send(201,order);}
 const om=p.match(/^\/orders\/([^/]+)(\/status)?$/);if(om){const o=orders.find(x=>x._id===om[1]);if(!o)return send(404,{message:'Order not found.'});if(om[2])o.status=b.status;return send(200,o);}
 return send(404,{message:'Not found'});
}
