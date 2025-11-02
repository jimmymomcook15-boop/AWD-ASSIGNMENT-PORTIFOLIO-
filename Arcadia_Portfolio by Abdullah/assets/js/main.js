document.getElementById('themeToggle').onclick=function(){
  const r=document.documentElement;
  r.hasAttribute('data-theme')?r.removeAttribute('data-theme'):r.setAttribute('data-theme','dark');
};
document.querySelectorAll('a[href^="#"]').forEach(a=>{
 a.addEventListener('click',e=>{
  e.preventDefault();
  document.querySelector(a.getAttribute('href')).scrollIntoView({behavior:'smooth'});
 });
});
document.getElementById('contactForm').onsubmit=e=>{
 e.preventDefault();alert('This is a demo form.');
};
