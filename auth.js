import { db, collection, addDoc, getDocs, query, where } from "./firebase.js";

window.register = async function () {
  const u = rUser.value;
  const p = rPass.value;

  const q = query(collection(db,"users"), where("user","==",u));
  const snap = await getDocs(q);
  if (!snap.empty) return alert("User exists");

  await addDoc(collection(db,"users"), { user:u, pass:p });
  localStorage.setItem("currentUser", u);
  location.href = "exam.html";
};

window.login = async function () {
  const u = lUser.value;
  const p = lPass.value;

  const q = query(collection(db,"users"),
    where("user","==",u),
    where("pass","==",p));

  const snap = await getDocs(q);
  if (snap.empty) return alert("Invalid login");

  localStorage.setItem("currentUser", u);
  location.href = "exam.html";
};
