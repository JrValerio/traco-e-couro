const el = (tag, cls, ...kids) => {
const n = document.createElement(tag);
if (cls) n.className = cls;
n.append(...kids);
return n;
};

function fabricFallback(text) {
const d = el('div', 'fabric-fallback');
d.appendChild(el('span', '', text));
return d;
}

// Catalog data
let noticeTimer;
function announce(message) {
 const n = document.getElementById('notice');
 clearTimeout(noticeTimer);
 n.textContent = message;
 noticeTimer = setTimeout(() => n.textContent = '', 3500);
}
const SIZES_CLOTHES = ['46', '48', '50', '52', '54', '56', '58'];
const SIZES_SHOE = ['38', '39', '40', '41', '42', '43', '44', '45'];
const COLORS = ['azul-claro', 'branco', 'azul-marinho', 'grafite', 'marfim', 'conhaque', 'preto'];
const OCCASIONS = ['Cerimônia', 'Trabalho', 'Jantar', 'Fim de semana'];



const PRODUCTS = [
{ id: 'p1', group: 'ternos', name: 'Terno Lord em lã penteada', price: 2490, material: 'Lã penteada 130s, forro de viscose', fit: 'corte clássico, ombro estruturado, cava alta', occasions: ['Cerimônia','Trabalho'], colors: ['azul-marinho'], sizes: SIZES_CLOTHES },
{ id: 'p2', group: 'ternos', name: 'Blazer Ponte Atibaia', price: 1890, material: 'Sarja de lã com toque de linho', fit: 'corte reto, ombro natural, uma abotoadura', occasions: ['Trabalho','Jantar'], colors: ['grafite','azul-marinho'], sizes: SIZES_CLOTHES },
{ id: 'p3', group: 'ternos', name: 'Terno Serra Estrutural', price: 3290, material: 'Lã Super 150s, cardado italiano', fit: 'corte ajustado na cintura, ombro estruturado', occasions: ['Cerimônia'], colors: ['grafite','preto'], sizes: SIZES_CLOTHES },
{ id: 'p4', group: 'ternos', name: 'Blazer Linho Marfim', price: 1690, material: 'Linho puro com forro leve', fit: 'corte solto, ombro suave, cava média', occasions: ['Fim de semana','Jantar'], colors: ['marfim'], sizes: SIZES_CLOTHES },
{ id: 'p5', group: 'camisas', name: 'Camisa Oxford Branca', price: 249, material: 'Algodão Oxford 120 fios', fit: 'corte clássico, punho simples, colarinho italiano', occasions: ['Trabalho','Cerimônia'], colors: ['branco'], sizes: SIZES_CLOTHES },
{ id: 'p6', group: 'camisas', name: 'Camisa Popeline Azul Claro', price: 219, material: 'Popeline de algodão egípcio', fit: 'corte ajustado, peito limpo, barra reta', occasions: ['Trabalho'], colors: ['azul-claro'], sizes: SIZES_CLOTHES },
{ id: 'p7', group: 'camisas', name: 'Camisa Linho Cru', price: 189, material: 'Linho 100%, lavagem enzimática', fit: 'corte relaxado, ombro caído, barra arredondada', occasions: ['Fim de semana'], colors: ['marfim'], sizes: SIZES_CLOTHES },
{ id: 'p8', group: 'camisas', name: 'Calça Sarja Azul-Marinho', price: 329, material: 'Sarja de lã com elastano leve', fit: 'corte reto, cintura alta, bolsos frontais', occasions: ['Trabalho','Jantar'], colors: ['azul-marinho'], sizes: SIZES_CLOTHES },
{ id: 'p9', group: 'camisas', name: 'Calça Flanela Grafite', price: 490, material: 'Flanela de lã, toque macio', fit: 'corte clássico, pregas simples, caimento longo', occasions: ['Trabalho','Cerimônia'], colors: ['grafite'], sizes: SIZES_CLOTHES },
{ id: 'p10', group: 'camisas', name: 'Calça Chino Conhaque', price: 390, material: 'Sarja de algodão, lavagem seca', fit: 'corte ajustado, sem pregas, bolso faca', occasions: ['Fim de semana'], colors: ['conhaque'], sizes: SIZES_CLOTHES },
{ id: 'p11', group: 'casuais', name: 'Suéter Merino Grafite', price: 349, material: 'Lã merino 18 micra', fit: 'corte regular, gola redonda, punho ribana', occasions: ['Fim de semana','Trabalho'], colors: ['grafite','marfim'], sizes: SIZES_CLOTHES },
{ id: 'p12', group: 'casuais', name: 'Jaqueta Camurça Conhaque', price: 1290, material: 'Camurça de cordeiro, forro de algodão', fit: 'corte reto, ombro natural, cava média', occasions: ['Fim de semana'], colors: ['conhaque'], sizes: SIZES_CLOTHES },
{ id: 'p13', group: 'casuais', name: 'Polo Piquet Preto', price: 189, material: 'Piquet de algodão penteado', fit: 'corte regular, gola abotoada, barra reta', occasions: ['Fim de semana'], colors: ['preto'], sizes: SIZES_CLOTHES },
{ id: 'p14', group: 'casuais', name: 'Cardigan Lã Marfim', price: 459, material: 'Lã de carneiro, tricô fechado', fit: 'corte solto, abotoamento duplo, cava baixa', occasions: ['Fim de semana','Jantar'], colors: ['marfim'], sizes: SIZES_CLOTHES },
{ id: 'p15', group: 'sapatos', name: 'Oxford Clássico Preto', price: 1190, material: 'Couro de vitelo engraxado', fit: 'forma arredondada, bico arredondado, sola de couro costurada Blake', occasions: ['Cerimônia','Trabalho'], colors: ['preto'], sizes: SIZES_SHOE },
{ id: 'p16', group: 'sapatos', name: 'Derby Conhaque Brogue', price: 990, material: 'Couro de bezerro curtido vegetal', fit: 'forma larga, bico meia-lua, sola de couro Goodyear', occasions: ['Fim de semana','Jantar'], colors: ['conhaque'], sizes: SIZES_SHOE },
{ id: 'p17', group: 'sapatos', name: 'Mocassim Camurça Grafite', price: 790, material: 'Camurça de vitelo, forro de couro', fit: 'forma estreita, sem cadarço, sola de borracha', occasions: ['Jantar','Fim de semana'], colors: ['grafite'], sizes: SIZES_SHOE },
{ id: 'p18', group: 'sapatos', name: 'Richelieu Preto Vitelo', price: 1290, material: 'Couro de vitelo polido', fit: 'forma italiana, bico fino, sola de couro costurada Blake', occasions: ['Cerimônia'], colors: ['preto'], sizes: SIZES_SHOE },
{ id: 'p19', group: 'acessorios', name: 'Cinto Couro Havana', price: 289, material: 'Couro vegetal, fivela de latão', fit: 'largura de 35 mm, furos centralizados', occasions: ['Trabalho','Fim de semana'], colors: ['conhaque'], sizes: ['85','90','95','100'] },
{ id: 'p20', group: 'acessorios', name: 'Gravata Seda Azul Noite', price: 139, material: 'Seda jacquard, forro de lã', fit: 'corte clássico, 7,5 cm na ponta', occasions: ['Cerimônia','Trabalho'], colors: ['azul-marinho'], sizes: ['Única'] }
];

PRODUCTS.forEach((p,i) => {
  p.full = 'assets/p'+(i+1)+'.webp';
  p.detail = p.full;
  p.alt = 'Imagem ilustrativa: '+p.name;
  p.altDetail = '';
});
const GROUPS = [
{ key: 'ternos', title: 'Ternos e blazers', sub: 'Lã, linho e sarja para cerimônia, escritório e jantares.' },
{ key: 'camisas', title: 'Camisas e calças sociais', sub: 'Algodão, popeline e flanela, com caimento pensado para o dia inteiro.' },
{ key: 'casuais', title: 'Casuais clássicos', sub: 'Malhas, camurça e linho para o fim de semana sem perder a linha.' },
{ key: 'sapatos', title: 'Sapatos e acessórios', sub: 'Couros curtidos com calma, solas costuradas e cintos de latão.' }
];

const state = {
filters: { occasion: null, size: null, color: null },
bag: [],
pendingSize: {}
};

const fmtBRL = v => new Intl.NumberFormat('pt-BR', {style:'currency',currency:'BRL'}).format(v);

function matchesFilters(p) {
const f = state.filters;
if (f.occasion && !p.occasions.includes(f.occasion)) return false;
if (f.size && !p.sizes.includes(f.size)) return false;
if (f.color && !p.colors.includes(f.color)) return false;
return true;
}

function activeFilterCount() {
return Object.values(state.filters).filter(Boolean).length;
}

function buildFilterControls(container, idPrefix) {
container.replaceChildren();
const rows = [
{ label: 'Ocasião', key: 'occasion', values: OCCASIONS },
{ label: 'Tamanho', key: 'size', values: [...SIZES_CLOTHES, ...SIZES_SHOE] },
{ label: 'Cor', key: 'color', values: COLORS }
];
rows.forEach(r => {
const row = el('div', 'filter-row');
row.appendChild(el('span', 'filter-label', r.label));
r.values.forEach(v => {
const b = el('button', 'chip', v);
b.type = 'button';
b.setAttribute('aria-pressed', String(state.filters[r.key] === v));
b.addEventListener('click', () => {
state.filters[r.key] = state.filters[r.key] === v ? null : v;
renderAll();
const fresh = [...container.querySelectorAll('.chip')].find(x=>x.textContent===v); if(fresh) fresh.focus({preventScroll:true});
});
row.appendChild(b);
});
container.appendChild(row);
});
}

function renderFilters() {
buildFilterControls(document.getElementById('filtersDesktop'));
buildFilterControls(document.getElementById('sheetBody'));
const n = activeFilterCount();
const badge = document.getElementById('filterBadge');
badge.textContent = n;
badge.style.display = n ? 'inline-block' : 'none';
document.getElementById('openSheet').setAttribute('aria-label', 'Filtros, ' + n + ' ativos');
}

function renderCatalog() {
const root = document.getElementById('catalogRoot');
root.replaceChildren();
const visible = PRODUCTS.filter(matchesFilters);
document.getElementById('resultCount').replaceChildren(
'Mostrando ', el('strong', '', String(visible.length)), visible.length === 1 ? ' peça' : ' peças'
);

if (!visible.length) {
root.appendChild(el('div', 'empty-state',
el('h3', '', 'Nenhuma peça com esses filtros'),
el('p', 'muted-ink', 'Tente retirar um tamanho ou uma cor. A numeração de sapatos é separada da de roupas.'),
(() => { const b = el('button', 'btn-ghost', 'Limpar filtros'); b.type = 'button'; b.style.marginTop = '18px'; b.addEventListener('click', clearFilters); return b; })()
));
return;
}

GROUPS.forEach(g => {
const items = visible.filter(p => p.group === g.key || (g.key === 'sapatos' && p.group === 'acessorios'));
if (!items.length) return;
const head = el('div', 'group-title',
el('h3', 'serif-h3', g.title),
el('span', 'kpi-note', items.length + (items.length === 1 ? ' peça' : ' peças'))
);
root.appendChild(head);
root.appendChild(el('p', 'group-sub', g.sub));
const grid = el('div', 'cards');
items.forEach(p => grid.appendChild(productCard(p)));
root.appendChild(grid);
});
}

function productCard(p) {
const media = el('div', 'card-media touch-swap');
const mainImg = el('img', 'main');
mainImg.src = p.full; mainImg.alt = p.alt; mainImg.loading = 'lazy';
mainImg.onerror = () => { mainImg.replaceWith(fabricFallback(p.name)); };
const detImg = el('img', 'detail');
detImg.src = p.detail; detImg.alt = ''; detImg.setAttribute('aria-hidden','true'); detImg.loading = 'lazy';
detImg.onerror = () => { detImg.replaceWith(fabricFallback('Detalhe · ' + p.material)); };
media.append(mainImg, detImg);
const zoom = el('button','photo-toggle','Ampliar');
zoom.type = 'button';
zoom.setAttribute('aria-pressed','false');
zoom.setAttribute('aria-label','Ampliar foto de '+p.name);
media.appendChild(zoom);
zoom.addEventListener('click', () => {
 const on = media.classList.toggle('swapped');
 zoom.textContent = on ? 'Foto inteira' : 'Ampliar';
 zoom.setAttribute('aria-pressed', String(on));
 zoom.setAttribute('aria-label',(on ? 'Ver foto inteira de ' : 'Ampliar foto de ')+p.name);
});

const body = el('div', 'card-body');
body.append(
el('span', 'badge-soft', p.occasions[0]),
el('h4', 'card-name', p.name),
el('div', 'row between', el('span', 'price', fmtBRL(p.price)))
);
body.lastChild.style.cssText = 'display:flex;justify-content:space-between;align-items:center';
body.append(
el('p', 'card-material', p.material),
el('p', 'card-fit', p.fit)
);

const sizeWrap = el('div', 'card-sizes');
sizeWrap.setAttribute('role', 'group');
sizeWrap.setAttribute('aria-label', 'Tamanhos de ' + p.name);
if (!state.pendingSize[p.id]) state.pendingSize[p.id] = p.sizes[Math.floor(p.sizes.length / 2)];
let sel = state.pendingSize[p.id];
p.sizes.forEach(s => {
const b = el('button', 'pill-size', s);
b.type = 'button';
b.setAttribute('aria-pressed', String(s === sel));
b.setAttribute('aria-label', 'Tamanho ' + s);
b.addEventListener('click', () => { sel = state.pendingSize[p.id] = s; sizeWrap.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b))); });
sizeWrap.appendChild(b);
});

const foot = el('div', 'card-foot');
const addBtn = el('button', 'btn-ink add-btn', 'Adicionar à sacola');
addBtn.type = 'button';
const note = el('div', 'added-note');
note.setAttribute('aria-live', 'polite');
addBtn.addEventListener('click', () => {
addToBag(p.id, sel);
note.textContent = 'Tamanho ' + sel + ' adicionado';
setTimeout(() => { note.textContent = ''; }, 2200);
});
foot.append(sizeWrap, addBtn, note);

const card = el('article', 'card', media, body, foot);
card.setAttribute('aria-label', p.name);
// put sizes inside body area for clarity
body.appendChild(sizeWrap);

return card;
}

function clearFilters() {
state.filters = { occasion: null, size: null, color: null };
renderAll();
announce('Filtros limpos');
}

// Bag
function findProduct(id) { return PRODUCTS.find(p => p.id === id); }

function addToBag(id, size, qty = 1, silent = false) {
const existing = state.bag.find(i => i.id === id && i.size === size);
if (existing) existing.qty = Math.min(20, existing.qty + qty);
else state.bag.push({ id, size, qty });
updateBagCount();
renderBag();
if (!silent) announce(findProduct(id).name + ' · tamanho ' + size + ' na sacola', { type: 'success' });
}

function updateBagCount() {
const total = state.bag.reduce((a, i) => a + i.qty, 0);
document.getElementById('bagCount').textContent = total;
document.getElementById('bagBtn').setAttribute('aria-label', 'Abrir sacola, ' + total + (total === 1 ? ' item' : ' itens'));
}

function renderBag() {
const body = document.getElementById('bagBody');
const foot = document.getElementById('bagFoot');
body.replaceChildren();
foot.replaceChildren();
if (!state.bag.length) {
body.appendChild(el('div', 'empty-state', el('p', 'muted-ink', 'Sua sacola está vazia. Escolha uma peça na coleção ou monte um look por ocasião.'),
(() => { const a = el('a', 'link-copper', 'Ver coleção'); a.href = '#colecao'; a.addEventListener('click', closeAll); a.style.marginTop = '12px'; return a; })()));
return;
}
let subtotal = 0;
state.bag.forEach((item, idx) => {
const p = findProduct(item.id);
subtotal += p.price * item.qty;
const img = el('img'); img.src = p.full; img.alt = p.alt;
img.onerror = () => img.replaceWith(fabricFallback(p.name));
const info = el('div', '', el('h4', 'serif-h3', p.name), el('p', 'kpi-note', 'Tamanho ' + item.size + ' · ' + fmtBRL(p.price)));
const qtyWrap = el('div', 'qty-wrap');
const minus = el('button', '', '−'); minus.type = 'button'; minus.setAttribute('aria-label', 'Diminuir quantidade de ' + p.name);
const plus = el('button', '', '+'); plus.type = 'button'; plus.setAttribute('aria-label', 'Aumentar quantidade de ' + p.name);
minus.addEventListener('click', () => changeQty(idx, -1));
plus.addEventListener('click', () => changeQty(idx, 1));
qtyWrap.append(minus, el('span', '', String(item.qty)), plus);
const remove = el('button', 'remove-link', 'Remover'); remove.type = 'button'; remove.setAttribute('aria-label', 'Remover ' + p.name);
remove.addEventListener('click', () => removeItem(idx));
info.append(qtyWrap, remove);
const row = el('div', 'bag-row', img, info, el('span', 'price', fmtBRL(p.price * item.qty)));
body.appendChild(row);
});
foot.append(
el('div', 'row between', el('span', 'muted-ink', 'Subtotal'), el('strong', 'price', fmtBRL(subtotal))),
(() => { const b = el('button', 'btn-ink', 'Simular compra'); b.type = 'button'; b.style.width = '100%'; b.style.marginTop = '14px'; b.addEventListener('click', checkout); return b; })(),
el('p', 'kpi-note', 'Loja fictícia de portfólio. Nenhum pedido é registrado nem cobrado.')
);
foot.querySelector('.kpi-note').style.marginTop = '10px';
}

function changeQty(idx, d) {
const item = state.bag[idx];
item.qty = Math.min(20, item.qty + d);
if (item.qty < 1) state.bag.splice(idx, 1);
updateBagCount(); renderBag();
const row = document.querySelectorAll('.bag-row')[idx];
if (row) row.querySelector(d > 0 ? '.qty-wrap button:last-child' : '.qty-wrap button:first-child').focus();
else document.querySelector('#bagDrawer [data-close]').focus();
}
function removeItem(idx) {
const p = findProduct(state.bag[idx].id);
state.bag.splice(idx, 1);
updateBagCount(); renderBag();
(document.querySelector('.remove-link') || document.querySelector('#bagDrawer [data-close]')).focus();
announce(p.name + ' removido da sacola');
}
function checkout() {
document.getElementById('demoText').textContent = 'Esta é uma loja fictícia de portfólio. Nenhum pedido foi registrado nem cobrado.';
document.getElementById('demoDialog').showModal();
}

// Occasion looks
const LOOKS = [
{
key: 'casamento', name: 'Casamento', featured: true,
img: 'assets/hero.webp',
alt: 'Homem de terno azul-marinho, camisa branca e sapato Oxford preto em cerimônia formal',
text: 'Terno azul-marinho de lã penteada porque a cor segura bem a luz de dia e de noite, sem competir com a noiva. A camisa Oxford branca tem colarinho italiano que sustenta a gravata. O Oxford preto de vitelo engraxado acompanha a formalidade. Em cerimônia ao ar livre, trocamos a lã por linho fino no blazer e mantemos a calça de lã para não amassar ao sentar.',
pieces: [['Terno Lord em lã penteada', 'p1'], ['Camisa Oxford Branca', 'p5'], ['Oxford Clássico Preto', 'p15'], ['Gravata Seda Azul Noite', 'p20']]
},
{
key: 'trabalho', name: 'Trabalho', img: 'assets/look-trabalho.webp',
alt: 'Blazer Ponte Atibaia com camisa clara e calça de lã.',
text: 'Blazer, camisa Oxford e calça de flanela compõem uma base sóbria para reuniões. O Oxford preto mantém o conjunto alinhado.',
pieces: [['Blazer Ponte Atibaia','p2'],['Camisa Oxford Branca','p5'],['Calça Flanela Grafite','p9'],['Oxford Clássico Preto','p15']]
},
{
key: 'jantar', name: 'Jantar', img: 'assets/look-jantar.webp',
alt: 'Jaqueta conhaque com polo preta e calça azul-marinho.',
text: 'Camurça conhaque sobre a polo preta dá contraste sem exigir gravata. A calça azul-marinho e o mocassim grafite completam o conjunto.',
pieces: [['Jaqueta Camurça Conhaque','p12'],['Polo Piquet Preto','p13'],['Calça Sarja Azul-Marinho','p8'],['Mocassim Camurça Grafite','p17']]
},
{
key: 'fim-de-semana', name: 'Fim de semana', img: 'assets/look-fim-de-semana.webp',
alt: 'Camisa de linho cru com calça chino conhaque.',
text: 'Linho cru e chino conhaque deixam o look leve. O Derby brogue de couro funciona com a barra reta e dá acabamento sem formalidade demais.',
pieces: [['Camisa Linho Cru','p7'],['Calça Chino Conhaque','p10'],['Derby Conhaque Brogue','p16']]
}
];

function renderLooks() {
const root = document.getElementById('looksRoot');
root.replaceChildren();
LOOKS.forEach((look, i) => {
const art = el('article', 'look fade-up' + (i % 2 ? ' reverse' : ''));
art.id = 'look-' + look.key;
const media = el('figure', 'media look-media' + (look.featured ? ' look-featured' : ''));
media.style.margin = '0';
if (look.featured) media.appendChild(el('span', 'featured-ribbon', 'Produção em destaque'));
const img = el('img'); img.src = look.img; img.alt = look.alt; img.loading = 'lazy';
img.onerror = () => img.replaceWith(fabricFallback('Look ' + look.name + ' · ' + look.pieces[0][0]));
media.appendChild(img);

const text = el('div', 'look-text');
text.append(
el('span', 'eyebrow-label', 'Produção · ' + look.name),
el('h3', 'serif-h2', look.name),
el('p', 'muted-ink', look.text)
);
const list = el('ul', 'look-list');
const sizes = new Map();
look.pieces.forEach(([name, id]) => {
const p = findProduct(id);
const addB = el('button', 'btn-ghost', 'Adicionar'); addB.type = 'button';
addB.setAttribute('aria-label', 'Adicionar ' + name + ' do look ' + look.name);
const size = el('select','look-size');
size.setAttribute('aria-label','Tamanho de '+name+' no look '+look.name);
p.sizes.forEach(v => size.appendChild(el('option','',v)));
size.value = p.sizes[Math.floor(p.sizes.length / 2)];
sizes.set(id,size);
addB.addEventListener('click', () => addToBag(id, size.value));
list.appendChild(el('li', '', el('span', '', name, el('small', '', p.material)), el('span', 'price', fmtBRL(p.price)), el('div', 'look-actions', size, addB)));
});
text.appendChild(list);
const full = el('button', 'link-copper', 'Adicionar look completo'); full.type = 'button';
full.style.alignSelf = 'flex-start';
full.addEventListener('click', () => {
look.pieces.forEach(([, id]) => {
const p = findProduct(id);
addToBag(id, sizes.get(id).value, 1, true);
});
announce('Look ' + look.name + ' completo na sacola (' + look.pieces.length + ' peças)', { type: 'success' });
});
const total = look.pieces.reduce((a, [, id]) => a + findProduct(id).price, 0);
text.appendChild(el('p', 'kpi-note', 'Total do look: ' + fmtBRL(total) + ' · tamanhos selecionados acima'));
text.appendChild(full);
art.append(media, text);
root.appendChild(art);
});
}

// Comparator
const SILHOUETTES = {
classic: 'M70 30 Q100 20 130 30 L152 70 L156 150 L146 240 L120 240 L118 170 L82 170 L80 240 L54 240 L44 150 L48 70 Z',
slim: 'M74 30 Q100 22 126 30 L140 70 L132 150 L126 240 L116 240 L114 170 L86 170 L84 240 L74 240 L68 150 L60 70 Z'
};
const CUT_TEXT = {
classic: 'Corte clássico. Caimento largo no peito e na cintura, ombro estruturado e cava alta. Resolve bem quem tem tronco mais largo e quer conforto para sentar e se mover. Funciona em cerimônias, reuniões longas e dia a dia de escritório.',
slim: 'Corte ajustado. Cintura marcada, peito e braço mais próximos do corpo e barra mais curta. Funciona bem para quem tem medida equilibrada entre ombro e cintura e quer uma linha contemporânea. Exige prova cuidadosa, porque pouca folga deixa qualquer ajuste aparente.'
};
function setCut(kind) {
document.getElementById('silhouette').setAttribute('d', SILHOUETTES[kind]);
document.getElementById('cutClassic').setAttribute('aria-pressed', String(kind === 'classic'));
document.getElementById('cutSlim').setAttribute('aria-pressed', String(kind === 'slim'));
const dl = document.querySelector('#cutText dl');
dl.replaceChildren(
el('dt', '', kind === 'classic' ? 'Corte clássico' : 'Corte ajustado'),
el('dd', '', CUT_TEXT[kind])
);
}

// Mobile filter sheet & menus
const openDrawer = (node, opener) => {
node.inert = false;
node.setAttribute('role','dialog'); node.setAttribute('aria-modal','true');
node.classList.add('open');
node.setAttribute('aria-hidden', 'false');
document.getElementById('backdrop').classList.add('open');
node._opener = opener;
opener.setAttribute('aria-expanded','true');
const focusable = node.querySelector('button, a, input, select');
if (focusable) focusable.focus();
};
const closeDrawer = node => {
if (node._opener) { node._opener.setAttribute('aria-expanded','false'); node._opener.focus(); }
node.classList.remove('open'); node.inert = true;
node.setAttribute('aria-hidden', 'true');
document.getElementById('backdrop').classList.remove('open');
if (node._opener) node._opener.focus();
};
function closeAll() {
['mobileMenu', 'bagDrawer', 'filterSheet'].forEach(id => {
const n = document.getElementById(id);
if (n.classList.contains('open')) closeDrawer(n);
});
}

document.addEventListener('keydown', e => {
if (e.key === 'Escape') closeAll();
if (e.key === 'Tab') trapFocus(e);
});

function trapFocus(e) {
const open = ['mobileMenu', 'bagDrawer', 'filterSheet'].map(id => document.getElementById(id)).find(n => n.classList.contains('open'));
if (!open) return;
const items = [...open.querySelectorAll('button, a[href], input, select, textarea')].filter(n => n.offsetParent !== null);
if (!items.length) return;
const first = items[0], last = items[items.length - 1];
if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}

document.getElementById('menuBtn').addEventListener('click', e => openDrawer(document.getElementById('mobileMenu'), e.currentTarget));
document.getElementById('bagBtn').addEventListener('click', e => openDrawer(document.getElementById('bagDrawer'), e.currentTarget));
['mobileMenu','bagDrawer','filterSheet'].forEach(id=>document.getElementById(id).inert=true);
document.getElementById('openSheet').addEventListener('click', e => openDrawer(document.getElementById('filterSheet'),e.currentTarget));
document.querySelectorAll('[data-close-sheet]').forEach(b=>b.addEventListener('click',closeAll));
document.getElementById('sheetClear').addEventListener('click', clearFilters);
document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => {
closeAll();
}));
document.getElementById('backdrop').addEventListener('click', closeAll);
document.querySelectorAll('.mobile-nav a').forEach(a => a.addEventListener('click', closeAll));

// Booking form

document.getElementById('bookBtn').addEventListener('click', () => {
 const occ = document.getElementById('bOcc').value;
 const time = document.getElementById('bDate').value;
 document.getElementById('demoText').textContent = 'Simulação: '+occ+' · '+time+'. Nenhum horário foi reservado.';
 document.getElementById('demoDialog').showModal();
});

// Reveal on scroll
function setupReveal() {
const nodes = document.querySelectorAll('.fade-up');
if (!('IntersectionObserver' in window)) { nodes.forEach(n => n.classList.add('in')); return; }
const io = new IntersectionObserver(entries => {
entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
}, { threshold: 0.12 });
nodes.forEach(n => io.observe(n));
}

function renderAll() {
renderFilters();
renderCatalog();
}

document.addEventListener('DOMContentLoaded', () => {
renderAll();
renderLooks();
renderBag();
updateBagCount();
setCut('classic');
document.getElementById('cutClassic').addEventListener('click', () => setCut('classic'));
document.getElementById('cutSlim').addEventListener('click', () => setCut('slim'));
document.querySelectorAll('[data-dialog-close]').forEach(b => b.addEventListener('click', () => document.getElementById('demoDialog').close()));
setupReveal();
// Re-observe items rendered after load
setTimeout(setupReveal, 50);
});
