(function () {
  'use strict';
  var content = document.querySelector('.article-v2-content');
  if (!content) return;
  function make(tag, className, label) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (label) el.textContent = label;
    return el;
  }
  function button(label) {
    var el = make('button', 'editorial-action', label);
    el.type = 'button';
    return el;
  }
  content.querySelectorAll('table').forEach(function (table) {
    if (table.closest('.editorial-table-wrap')) return;
    var wrap = make('div', 'editorial-table-wrap');
    wrap.setAttribute('role', 'region');
    wrap.setAttribute('aria-label', table.caption ? table.caption.textContent : 'Tabla de datos; desplaza horizontalmente si es necesario');
    table.before(wrap);
    wrap.appendChild(table);
    function updateTabIndex() {
      if (wrap.scrollWidth > wrap.clientWidth + 1) wrap.tabIndex = 0;
      else wrap.removeAttribute('tabindex');
    }
    updateTabIndex();
    if ('ResizeObserver' in window) {
      var observer = new ResizeObserver(updateTabIndex);
      observer.observe(wrap);
      observer.observe(table);
    } else window.addEventListener('resize', updateTabIndex);
  });
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try { await navigator.clipboard.writeText(text); return; } catch (error) {}
    }
    var field = make('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.left = '-9999px';
    document.body.appendChild(field);
    field.select();
    try {
      if (!document.execCommand('copy')) throw new Error('No se pudo copiar');
    } finally { field.remove(); }
  }
  content.querySelectorAll('pre').forEach(function (pre) {
    var code = pre.querySelector('code');
    if (!code || pre.closest('.editorial-code-wrap') || pre.closest('table')) return;
    var prompt = pre.classList.contains('editorial-prompt');
    var wrap = make('div', 'editorial-code-wrap');
    var toolbar = make('div', 'editorial-code-toolbar');
    var lang = Array.from(code.classList).find(function (name) { return name.indexOf('language-') === 0; });
    var label = prompt ? 'Prompt' : (lang && lang !== 'language-text' ? 'Código · ' + lang.slice(9) : 'Fragmento');
    var copy = button(prompt ? 'Copiar prompt' : 'Copiar');
    var status = make('span', 'editorial-copy-status');
    status.setAttribute('role', 'status');
    var title = make('span', '', label);
    toolbar.append(title, status, copy);
    pre.before(wrap);
    wrap.append(toolbar, pre);
    var timer;
    copy.addEventListener('click', async function () {
      clearTimeout(timer);
      try {
        await copyText(code.textContent.replace(/^\n|\n$/g, ''));
        status.textContent = 'Copiado';
      } catch (error) {
        status.textContent = 'No se pudo copiar; selecciona el texto.';
      }
      copy.focus();
      timer = setTimeout(function () { status.textContent = ''; }, 2500);
    });
  });
  if (typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal) return;
  var dialog = make('dialog', 'editorial-image-dialog');
  dialog.setAttribute('aria-label', 'Imagen ampliada');
  var bar = make('div', 'editorial-dialog-bar');
  var title = make('strong', '', 'Imagen ampliada');
  var close = button('Cerrar ✕');
  var enlarged = make('img');
  var description = make('p', 'editorial-dialog-caption');
  bar.append(title, close);
  dialog.append(bar, enlarged, description);
  document.body.appendChild(dialog);
  var opener;
  close.addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('click', function (event) { if (event.target === dialog) { var rect = dialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); } });
  dialog.addEventListener('close', function () { enlarged.removeAttribute('src'); if (opener) opener.focus(); });
  content.querySelectorAll('figure.editorial-figure > img, p > img:only-child').forEach(function (image) {
    if (image.closest('a, table, .editorial-callout')) return;
    var figure = image.closest('figure');
    if (!figure) {
      var p = image.parentElement;
      if (p.textContent.trim() || !/^\/img\//.test(image.getAttribute('src') || '')) return;
      figure = make('figure', 'editorial-figure');
      p.before(figure);
      figure.appendChild(image);
      p.remove();
    }
    var tools = make('div', 'editorial-figure-tools');
    var expand = button('Ampliar imagen ↗');
    expand.setAttribute('aria-label', 'Ampliar imagen: ' + (image.alt || 'ilustración'));
    tools.appendChild(expand);
    figure.appendChild(tools);
    expand.addEventListener('click', function () {
      opener = expand;
      enlarged.src = image.currentSrc || image.src;
      enlarged.alt = image.alt || '';
      var caption = figure.querySelector('figcaption');
      description.textContent = caption ? caption.textContent : image.alt;
      dialog.showModal();
      close.focus();
    });
  });
})();
