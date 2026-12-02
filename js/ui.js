function renderNav() {
  const user = getUser();
  const nav = document.getElementById('nav');
  nav.innerHTML = '';
  const links = [['notes.html', 'Notes'], ['posts.html', 'Posts']];
  if (user.role === 'admin') links.push(['users.html', 'Users']);
  links.forEach(([href, label]) => {
    const a = document.createElement('a');
    a.href = href;
    a.textContent = label;
    nav.appendChild(a);
  });
  const spacer = document.createElement('span');
  spacer.className = 'spacer';
  nav.appendChild(spacer);
  const who = document.createElement('span');
  who.textContent = `${user.name} (${user.role})`;
  nav.appendChild(who);
  const btn = document.createElement('button');
  btn.textContent = 'Logout';
  btn.onclick = logout;
  nav.appendChild(btn);
}

function showMsg(text, type = 'error') {
  const m = document.getElementById('msg');
  m.className = type;
  m.textContent = text;
}

function clearMsg() {
  showMsg('', '');
}

function h(tag, attrs = {}, ...children) {
  const e = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === 'class') e.className = v;
    else if (k.startsWith('on')) e[k] = v;
    else e.setAttribute(k, v);
  });
  children.flat().forEach((c) => {
    if (c === null || c === undefined || c === false) return;
    e.append(c.nodeType ? c : document.createTextNode(String(c)));
  });
  return e;
}


function renderPager(container, page, hasNext, label, onChange) {
  container.innerHTML = '';
  container.className = 'pager';
  const prev = h('button', { onclick: () => onChange(page - 1) }, 'Prev');
  prev.disabled = page <= 1;
  const next = h('button', { onclick: () => onChange(page + 1) }, 'Next');
  next.disabled = !hasNext;
  container.append(prev, h('span', {}, label), next);
}