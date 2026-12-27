const page=document.querySelector('.v-page');
if(window.Vibe)Vibe.mount(page);
document.querySelectorAll('[data-slider]').forEach(box=>{
  const items=Array.from(box.querySelectorAll('[data-slide]')), tag=box.querySelector('.tag'), pos=box.querySelector('.position');
  let i=0;
  function paint(step){
    i=(i+step+items.length)%items.length;
    items.forEach((el,k)=>el.hidden=k!==i);
    if(tag)tag.textContent=items[i].dataset.slide;
    if(pos)pos.textContent=(i+1)+' / '+items.length;
  }
  box.querySelector('.next').onclick=()=>paint(1);
  box.querySelector('.prev').onclick=()=>paint(-1);
  box.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key))paint(e.key==='ArrowRight'?1:-1)};
  let x,y;
  box.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
  box.addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)paint(dx<0?1:-1)},{passive:true});
});
const search=document.querySelector('#find');
if(search)search.oninput=()=>{
  const text=search.value.trim().toLowerCase().replace(/ё/g,'е');
  let hits=0;
  document.querySelectorAll('.group').forEach(g=>{
    let any=false;
    g.querySelectorAll('details').forEach(d=>{
      d.hidden=!d.querySelector('summary').textContent.toLowerCase().replace(/ё/g,'е').replace(/(\d)\s+(?=\d)/g,'$1').includes(text.replace(/(\d)\s+(?=\d)/g,'$1'));
      if(!d.hidden){any=true;hits++}
    });g.hidden=!any
  });document.querySelector('#empty').hidden=!!hits;
};
const options=document.querySelector('.palettes');
if(options){
 const link=options.querySelector('[data-palette]'),base=link.href;
 function update(){
 const palette=options.querySelector('input:checked').value,amount=options.querySelector('#budget').value.trim();
 link.href=base+'?text='+encodeURIComponent('Здравствуйте! Подскажите, какие цветы есть сегодня? Мне нравится сочетание «'+palette+'».'+(amount?' Бюджет - '+amount+' ₽.':''));
 }
 options.addEventListener('input',update);update();
}
const frame=document.querySelector('.frame');
if(frame)frame.addEventListener('click',()=>{let images=frame.querySelectorAll('img');frame.insertBefore(images[2],images[0]);frame.querySelectorAll('img').forEach((el,k)=>el.style.setProperty('--rot',[-13,12,-2][k]+'deg'))});
