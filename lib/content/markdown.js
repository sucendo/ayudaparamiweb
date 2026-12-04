function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderInline(text) {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, (match, code) => {
      const trimmed = String(code || '').trim();
      const isHtmlSnippet = /^&lt;[!?/]?[a-z][\s\S]*&gt;$/i.test(trimmed);

      if (isHtmlSnippet) {
        return `<code class="language-html">${code}</code>`;
      }

      return `<code>${code}</code>`;
    })
    .replace(/!\[(.*?)\]\((.+?)\)/g, '<img src="$2" alt="$1">')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>');
}

// Tables use pipe delimiters outside inline code; escaped pipes stay in cells.
function tableCells(line) {
  let value = String(line || '').trim();
  if (!value.startsWith('|') || !value.endsWith('|')) return null;
  value = value.slice(1, -1);
  const cells = [];
  let cell = '';
  let ticks = 0;
  for (let i = 0; i < value.length; i++) {
    const ch = value[i];
    if (ch === '\\' && value[i + 1] === '|') {
      cell += '|';
      i++;
    } else if (ch === '\x60') {
      let count = 1;
      while (value[i + count] === '\x60') count++;
      if (ticks === count) ticks = 0;
      else if (!ticks) ticks = count;
      cell += ch.repeat(count);
      i += count - 1;
    } else if (ch === '|' && !ticks) {
      cells.push(cell.trim());
      cell = '';
    } else {
      cell += ch;
    }
  }
  cells.push(cell.trim());
  return cells;
}

const CALLOUTS = {
  NOTE: 'Información importante',
  TIP: 'Consejo práctico',
  WARNING: 'Precaución',
  IMPORTANT: 'Importante',
  EXAMPLE: 'Ejemplo'
};

function markdownToHtml(markdown) {
  const lines = String(markdown || '').split(/\r?\n/);
  const html = [];
  let inUnorderedList = false;
  let inOrderedList = false;
  let inCode = false;
  let inRawHtmlTag = '';
  let codeLanguage = '';

  const closeLists = () => {
    if (inUnorderedList) {
      html.push('</ul>');
      inUnorderedList = false;
    }
    if (inOrderedList) {
      html.push('</ol>');
      inOrderedList = false;
    }
  };

  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    const trimmedLine = line.trim();

    if (line.startsWith('```')) {
      closeLists();
      if (!inCode) {
        inCode = true;
        codeLanguage = line.replace(/^```/, '').trim();
        const langClass = codeLanguage === 'prompt' ? ' class="editorial-prompt-code"' : codeLanguage ? ` class="language-${escapeHtml(codeLanguage)}"` : '';
        html.push(`<pre${codeLanguage === 'prompt' ? ' class="editorial-prompt"' : ''}><code${langClass}>`);
      } else {
        inCode = false;
        codeLanguage = '';
        html.push('</code></pre>');
      }
      continue;
    }

    if (inRawHtmlTag) {
      html.push(line);
      const closePattern = new RegExp(`</${inRawHtmlTag}>`, 'i');
      if (closePattern.test(line)) {
        inRawHtmlTag = '';
      }
      continue;
    }

    if (inCode) {
      html.push(escapeHtml(line));
      continue;
    }

    const hasPreOpen = /<pre\b[^>]*>/i.test(trimmedLine);
    const hasPreClose = /<\/pre>/i.test(trimmedLine);
    const hasCodeOpen = /<code\b[^>]*>/i.test(trimmedLine);
    const hasCodeClose = /<\/code>/i.test(trimmedLine);

    if (hasPreOpen) {
      closeLists();
      html.push(line);
      if (!hasPreClose) {
        inRawHtmlTag = 'pre';
      }
      continue;
    }

    if (hasCodeOpen && !hasCodeClose) {
      closeLists();
      html.push(line);
      inRawHtmlTag = 'code';
      continue;
    }

    if (!line.trim()) {
      closeLists();
      continue;
    }


    const headerCells = tableCells(line);
    const separators = headerCells && tableCells(lines[index + 1]);
    if (headerCells && headerCells.length > 1 && separators &&
        separators.length === headerCells.length &&
        separators.every((cell) => /^:?-{3,}:?$/.test(cell))) {
      closeLists();
      const alignment = separators.map((cell) => cell.endsWith(':') ? (cell.startsWith(':') ? 'center' : 'right') : 'left');
      const renderCell = (value, column, tag) => '<' + tag +
        (tag === 'th' ? ' scope="col"' : '') + ' class="align-' + alignment[column] + '">' +
        renderInline(value || '') + '</' + tag + '>';
      html.push('<table class="editorial-table"><thead><tr>' +
        headerCells.map((cell, column) => renderCell(cell, column, 'th')).join('') +
        '</tr></thead><tbody>');
      index++;
      while (index + 1 < lines.length) {
        const cells = tableCells(lines[index + 1]);
        if (!cells || cells.length !== headerCells.length) break;
        index++;
        html.push('<tr>' + cells.map((cell, column) => renderCell(cell, column, 'td')).join('') + '</tr>');
      }
      html.push('</tbody></table>');
      continue;
    }

    const callout = line.match(/^>\s*\[!(NOTE|TIP|WARNING|IMPORTANT|EXAMPLE)\]\s*$/);
    if (callout) {
      closeLists();
      const type = callout[1];
      const body = [];
      while (index + 1 < lines.length && /^>(?:\s|$)/.test(lines[index + 1])) {
        index++;
        body.push(lines[index].replace(/^>\s?/, ''));
      }
      html.push('<aside class="editorial-callout editorial-callout--' + type.toLowerCase() + '">');
      html.push('<p class="editorial-callout-title">' + CALLOUTS[type] + '</p>');
      html.push(markdownToHtml(body.join('\n')));
      html.push('</aside>');
      continue;
    }

    // Explicit, optional figure caption on the next line, separated by a blank.
    const figure = line.match(/^!\[([^\]]*)\]\(([^)]+)\)\s*$/);
    if (figure && /^\/img\//.test(figure[2])) {
      const next = index + 1 + (lines[index + 1] === '' ? 1 : 0);
      const caption = String(lines[next] || '').match(/^\*([^*]+)\*\s*$/);
      if (caption && /^Figura\s+\d+\./i.test(caption[1])) {
        closeLists();
        html.push('<figure class="editorial-figure">' + renderInline(line) +
          '<figcaption>' + renderInline(caption[1]) + '</figcaption></figure>');
        index = next;
        continue;
      }
    }

    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      closeLists();
      const level = heading[1].length;
      html.push(`<h${level}>${renderInline(heading[2])}</h${level}>`);
      continue;
    }

    const quote = line.match(/^>\s+(.+)$/);
    if (quote) {
      closeLists();
      html.push(`<blockquote><p>${renderInline(quote[1])}</p></blockquote>`);
      continue;
    }

    const unorderedListItem = line.match(/^[-*]\s+(.+)$/);
    if (unorderedListItem) {
      if (!inUnorderedList) {
        if (inOrderedList) {
          html.push('</ol>');
          inOrderedList = false;
        }
        html.push('<ul>');
        inUnorderedList = true;
      }
      html.push(`<li>${renderInline(unorderedListItem[1])}</li>`);
      continue;
    }

    const orderedListItem = line.match(/^\d+[.)]\s+(.+)$/);
    if (orderedListItem) {
      if (!inOrderedList) {
        if (inUnorderedList) {
          html.push('</ul>');
          inUnorderedList = false;
        }
        html.push('<ol>');
        inOrderedList = true;
      }
      html.push(`<li>${renderInline(orderedListItem[1])}</li>`);
      continue;
    }

    if (/^<[^>]+>/.test(line.trim())) {
      closeLists();
      html.push(line);
      continue;
    }

    closeLists();
    html.push(`<p>${renderInline(line)}</p>`);
  }

  closeLists();
  if (inCode) {
    html.push('</code></pre>');
  }

  return html.join('\n');
}

module.exports = { markdownToHtml };
