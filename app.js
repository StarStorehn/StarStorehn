/* Funcionamiento de la tienda. Normalmente no necesita tocarlo. */
const $ = s => document.querySelector(s);
const crear = (tag, clase, texto) => { const e=document.createElement(tag); if(clase)e.className=clase; if(texto!=null)e.textContent=texto; return e; };
const L = n => "L " + n.toLocaleString("en-US",{minimumFractionDigits:2});
const linkWA = msg => `https://wa.me/${TIENDA.whatsapp}?text=${encodeURIComponent(msg)}`;

for (const [k,v] of Object.entries(TIENDA.colores)) document.documentElement.style.setProperty("--"+k, v);
$("#lema").textContent = TIENDA.lema;
$("#subtitulo").textContent = TIENDA.subtitulo;
$(".fondo").textContent = Array(8).fill(TIENDA.palabraFondo).join("\n");
$("#wa").href = linkWA("Hola Star Store, quiero información.");

function foto(src, alt){
  const caja=crear("div","foto"), img=new Image();
  img.alt=alt; img.onerror=()=>caja.textContent="👟"; img.src=src;
  caja.append(img); return caja;
}
TIENDA.portada.forEach(src => $("#portada").append(foto(src,"Zapato destacado")));

// Filtros: las opciones salen solas de sus productos
const filtros = {genero:"Género", edad:"Edad", tipo:"Tipo"};
for (const [campo,titulo] of Object.entries(filtros)){
  const s=crear("select"); s.id="f-"+campo; s.setAttribute("aria-label",titulo);
  s.add(new Option(titulo+": todos",""));
  [...new Set(PRODUCTOS.map(p=>p[campo]))].forEach(v=>s.add(new Option(v,v)));
  s.onchange=mostrar; $("#filtros").append(s);
}
$("#buscar").oninput = () => { mostrar(); $("#catalogo").scrollIntoView(); };

function mostrar(){
  const q=$("#buscar").value.toLowerCase();
  const lista=PRODUCTOS.filter(p =>
    Object.keys(filtros).every(c=>{const v=$("#f-"+c).value; return !v || p[c]===v;}) &&
    `${p.nombre} ${p.tipo} ${p.genero} ${p.edad}`.toLowerCase().includes(q));
  const cont=$("#productos"); cont.replaceChildren();
  if(!lista.length) cont.append(crear("p","","No hay zapatos con esa búsqueda. Pruebe otra categoría."));
  lista.forEach(p=>{
    const a=crear("article"), precio=crear("div","precio",L(p.precio)+" "), tallas=crear("div","tallas");
    if(p.antes>p.precio) precio.append(crear("s","",L(p.antes))," ",crear("span","etiqueta",`-${Math.round((1-p.precio/p.antes)*100)}%`));
    let talla=null;
    p.tallas.forEach(t=>{
      const b=crear("button","",t); b.disabled=p.agotadas.includes(t);
      b.onclick=()=>{talla=t; tallas.querySelectorAll("button").forEach(x=>x.classList.toggle("sel",x===b));};
      tallas.append(b);
    });
    const add=crear("button","btn","Agregar al carrito");
    add.onclick=()=>{
      if(talla===null){add.textContent="Elija una talla primero";return;}
      const x=carrito.find(i=>i.id===p.id&&i.talla===talla);
      x ? x.cant++ : carrito.push({id:p.id,talla,cant:1});
      add.textContent="Agregado ✓"; guardar();
    };
    a.append(foto(p.foto,p.nombre),crear("h3","",p.nombre),crear("p","",p.descripcion),precio,crear("small","","Seleccione la talla"),tallas,add);
    cont.append(a);
  });
}

// Carrito (se recuerda aunque cierren la página)
let carrito=[];
try{ carrito=(JSON.parse(localStorage.getItem("carrito"))||[]).filter(i=>PRODUCTOS.some(p=>p.id===i.id)); }catch(e){}
const prod = id => PRODUCTOS.find(p=>p.id===id);
const total = () => carrito.reduce((s,i)=>s+prod(i.id).precio*i.cant,0);

function guardar(){
  try{localStorage.setItem("carrito",JSON.stringify(carrito));}catch(e){}
  $("#cuenta").textContent=carrito.reduce((s,i)=>s+i.cant,0);
  $("#total").textContent="Total: "+L(total());
  $("#lista").replaceChildren(...carrito.map((i,n)=>{
    const d=crear("div","item"), q=crear("button","","Quitar");
    q.onclick=()=>{carrito.splice(n,1);guardar();};
    d.append(crear("span","",`${i.cant} × ${prod(i.id).nombre}, talla ${i.talla}`),q); return d;
  }));
  if(!carrito.length) $("#lista").textContent="Su carrito está vacío.";
}
$("#abrir").onclick=()=>$("#carrito").showModal();
$("#cerrar").onclick=()=>$("#carrito").close();
$("#enviar").onclick=()=>{
  if(!carrito.length) return alert("Agregue al menos un producto.");
  const n=$("#nombre").value.trim(), c=$("#ciudad").value.trim();
  if(!n||!c) return alert("Escriba su nombre y dirección.");
  const detalle=carrito.map(i=>`• ${i.cant} x ${prod(i.id).nombre} (talla ${i.talla}) - ${L(prod(i.id).precio*i.cant)}`).join("\n");
  window.open(linkWA(`Hola Star Store, quiero hacer este pedido:\n${detalle}\nTotal: ${L(total())} (sin envío)\nNombre: ${n}\nDirección: ${c}`),"_blank","noopener");
};
mostrar(); guardar();
