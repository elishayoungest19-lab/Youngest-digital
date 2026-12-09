import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import { firebaseConfig, isFirebaseConfigured } from "./firebase-config.js";
const dialog=document.getElementById("authDialog"), form=document.getElementById("authForm"), message=document.getElementById("authMessage"), submit=document.getElementById("authSubmit");
const loginTab=document.getElementById("loginTab"), registerTab=document.getElementById("registerTab"), accountButton=document.getElementById("accountButton");
let mode="login", auth=null;
function say(t){message.textContent=t}
function setMode(m){mode=m;loginTab.classList.toggle("active",m==="login");registerTab.classList.toggle("active",m==="register");submit.textContent=m==="login"?"Se connecter":"Créer mon compte";say("")}
loginTab.addEventListener("click",()=>setMode("login"));registerTab.addEventListener("click",()=>setMode("register"));
if(!isFirebaseConfigured){say("Configuration Firebase à compléter dans firebase-config.js avant d'activer les comptes.");}
else {
 try{
  auth=getAuth(initializeApp(firebaseConfig));
  onAuthStateChanged(auth,user=>{
   if(user){accountButton.textContent="Mon compte";accountButton.onclick=async()=>{if(confirm("Connecté(e) avec "+user.email+". Voulez-vous vous déconnecter ?")){await signOut(auth);accountButton.textContent="Connexion";window.showYBToast?.("Déconnexion effectuée.")}}}
   else {accountButton.textContent="Connexion";accountButton.onclick=()=>dialog.showModal()}
  });
 }catch(e){say("Erreur d'initialisation Firebase. Vérifiez les paramètres Web.");console.error(e)}
}
form.addEventListener("submit",async e=>{
 e.preventDefault();if(!auth){say("La configuration Web Firebase manque encore. Le service Authentication n'est pas connecté.");return}
 const email=document.getElementById("authEmail").value.trim(),password=document.getElementById("authPassword").value;
 submit.disabled=true;submit.textContent="Veuillez patienter…";
 try{
  if(mode==="register"){await createUserWithEmailAndPassword(auth,email,password);say("Compte créé. Vous êtes connecté(e).")}
  else{await signInWithEmailAndPassword(auth,email,password);say("Connexion réussie.")}
  window.showYBToast?.(mode==="login"?"Connexion réussie.":"Compte créé avec succès.");setTimeout(()=>dialog.close(),900);
 }catch(e){
  const m={"auth/email-already-in-use":"Cette adresse e-mail possède déjà un compte.","auth/invalid-email":"Adresse e-mail invalide.","auth/weak-password":"Mot de passe trop faible : 6 caractères minimum.","auth/invalid-credential":"Adresse e-mail ou mot de passe incorrect.","auth/network-request-failed":"Connexion réseau impossible. Réessayez."};
  say(m[e.code]||"Opération impossible. Vérifiez les informations et réessayez.");
 }finally{submit.disabled=false;submit.textContent=mode==="login"?"Se connecter":"Créer mon compte"}
});
