import {products} from './products.js';
export const read=(key,fallback=[])=>{try{return JSON.parse(localStorage.getItem('stryve-'+key))??fallback}catch{return fallback}};
export const write=(key,value)=>{try{localStorage.setItem('stryve-'+key,JSON.stringify(value));return true}catch{return false}};
export let cart=read('cart').filter(x=>products.some(p=>p.id===x.id&&!p.comingSoon&&p.sizes.includes(x.size))&&Number.isInteger(x.qty)&&x.qty>0&&x.qty<=99);
export let wishlist=read('wishlist').filter(id=>products.some(p=>p.id===id));
export function save(){write('cart',cart);write('wishlist',wishlist);document.dispatchEvent(new Event('storechange'))}
export function add(id,size,qty=1){const p=products.find(p=>p.id===id);if(!p||p.comingSoon||!p.sizes.includes(size))return false;const item=cart.find(x=>x.id===id&&x.size===size);if(item)item.qty=Math.min(99,item.qty+qty);else cart.push({id,size,qty:Math.min(99,qty)});save();return true;}
export function change(id,size,delta){const item=cart.find(x=>x.id===id&&x.size===size);if(item)item.qty=Math.min(99,item.qty+delta);cart=cart.filter(x=>x.qty>0);save()}
export function remove(id,size){cart=cart.filter(x=>!(x.id===id&&x.size===size));save()}
export function wish(id){wishlist=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id];save()}
export const total=()=>cart.reduce((n,x)=>n+products.find(p=>p.id===x.id).price*x.qty,0);
