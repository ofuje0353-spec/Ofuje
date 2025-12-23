import { db, collection, getDocs } from "./firebase.js";

const snap = await getDocs(collection(db,"scores"));
let html="";
snap.forEach(d=>{
  const s=d.data();
  html+=`<p>${s.user} - ${s.score}/${s.total}</p>`;
});
document.getElementById("data").innerHTML=html;
