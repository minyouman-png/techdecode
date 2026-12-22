/* MeNew HWP — 브라우저 안에서만 동작하는 한글 문서 편집기·뷰어. 서버 전송 없음.
   .hwpx(ZIP+OWPML)는 원본 XML 을 그대로 들고 편집한다: 고친 글자만 해당 글자 조각에 넣고,
   고친 문단의 줄 배치 캐시(linesegarray)를 지워 한글이 다시 계산하게 한다. 서식은 header.xml 의
   charPr/paraPr 를 복제해 새 id 로 붙인다(원본 서식 보존). 바뀌지 않은 파일은 그대로 다시 담는다.
   .hwp 5.0 은 CFB 안의 압축 레코드에서 본문 글자만 읽는다(읽기 전용, 글자만 HWPX 로 옮겨 편집 가능). */
(function () {
  'use strict';

  /* ---------- i18n ---------- */
  var LANGS = ['en', 'ko', 'ja', 'es', 'zh'];
  var qs = new URLSearchParams(location.search);
  var lang = qs.get('lang');
  if (LANGS.indexOf(lang) < 0) lang = (navigator.language || 'en').slice(0, 2);
  if (LANGS.indexOf(lang) < 0) lang = 'en';
  var STR = {
    en: {
      open: 'Open file', newDoc: 'New', save: 'Save .hwpx', undo: 'Undo', redo: 'Redo',
      bold: 'Bold', italic: 'Italic', underline: 'Underline', strike: 'Strikethrough',
      smaller: 'Smaller text', bigger: 'Bigger text', color: 'Text color',
      alignL: 'Align left', alignC: 'Center', alignR: 'Align right', alignJ: 'Justify',
      copy: 'Copy text', txt: 'Save as TXT', print: 'Print / PDF', convert: 'Edit as .hwpx',
      dropTitle: 'Drop a .hwpx or .hwp file here',
      dropBody: 'Edit Hangul (.hwpx) documents right in your browser and save them back as .hwpx — useful on a Mac or Linux machine with no Hancom Office. Older .hwp files open read-only. Nothing is uploaded.',
      priv: 'Your file never leaves this browser. Nothing is uploaded to a server.',
      limitsEdit: 'Editing .hwpx: change text, split and join paragraphs, edit table cells, and set bold, italic, underline, size, color and alignment. Everything you do not touch (fonts, page setup, tables, images) is saved exactly as it was. The screen is an approximation — check the final layout in Hancom Office. Adding or deleting table rows, images and shapes is not supported.',
      limitsView: 'Older .hwp files open read-only: only the text is shown. To edit, press "Edit as .hwpx" — the text moves into a new .hwpx document, but the original formatting, tables and images do not.',
      info: function (p, s) { return p + ' paragraphs · ' + s + ' section(s)'; },
      unsaved: 'Unsaved changes', savedOk: 'Saved',
      working: 'Reading…', copied: 'Copied to clipboard.',
      bad: 'This file could not be read as a Hangul document.',
      encrypted: 'This file is password-protected or distribution-locked, so it cannot be opened.',
      emptyDoc: 'The file opened, but no readable text was found in it.',
      convertAsk: 'Only the text moves into the new .hwpx document. Formatting, tables and images of the original .hwp are not carried over. Continue?',
      leave: 'You have unsaved changes.',
      header: 'Header', footer: 'Footer', footnote: 'Footnote', endnote: 'Endnote',
      object: 'Object', equation: 'Equation', untitled: 'New document'
    },
    ko: {
      open: '파일 열기', newDoc: '새 문서', save: 'HWPX 저장', undo: '되돌리기', redo: '다시 하기',
      bold: '굵게', italic: '기울임', underline: '밑줄', strike: '취소선',
      smaller: '글자 작게', bigger: '글자 크게', color: '글자 색',
      alignL: '왼쪽 정렬', alignC: '가운데 정렬', alignR: '오른쪽 정렬', alignJ: '양쪽 정렬',
      copy: '텍스트 복사', txt: 'TXT로 저장', print: '인쇄 / PDF', convert: 'HWPX로 바꿔 편집',
      dropTitle: '여기에 .hwpx 또는 .hwp 파일을 놓으세요',
      dropBody: '한글(.hwpx) 문서를 브라우저에서 바로 고치고 다시 .hwpx 로 저장합니다. 한컴오피스가 없는 맥이나 리눅스에서도 쓸 수 있습니다. 예전 형식(.hwp)은 읽기만 됩니다. 파일은 업로드되지 않습니다.',
      priv: '파일은 이 브라우저 밖으로 나가지 않습니다. 서버로 전송되지 않습니다.',
      limitsEdit: '.hwpx 편집: 글자 고치기, 문단 나누기·합치기, 표 칸 글자 고치기, 굵게·기울임·밑줄·크기·색·정렬을 할 수 있습니다. 손대지 않은 부분(글꼴·쪽 설정·표·그림)은 원본 그대로 저장됩니다. 화면 모양은 근사치이니 최종 배치는 한글에서 확인하세요. 표 줄 추가·삭제, 그림·도형 넣기는 지원하지 않습니다.',
      limitsView: '예전 형식(.hwp)은 읽기 전용이라 글자만 보입니다. 고치려면 [HWPX로 바꿔 편집]을 누르세요. 글자는 새 .hwpx 문서로 옮겨지지만 원본의 서식·표·그림은 옮겨지지 않습니다.',
      info: function (p, s) { return p + '개 문단 · ' + s + '개 구역'; },
      unsaved: '저장 안 됨', savedOk: '저장함',
      working: '읽는 중…', copied: '클립보드에 복사했습니다.',
      bad: '한글 문서로 읽을 수 없는 파일입니다.',
      encrypted: '암호가 걸렸거나 배포용으로 잠긴 문서라 열 수 없습니다.',
      emptyDoc: '파일은 열렸지만 읽을 수 있는 글자를 찾지 못했습니다.',
      convertAsk: '글자만 새 .hwpx 문서로 옮깁니다. 원본 .hwp 의 서식·표·그림은 옮겨지지 않습니다. 계속할까요?',
      leave: '저장하지 않은 변경 내용이 있습니다.',
      header: '머리말', footer: '꼬리말', footnote: '각주', endnote: '미주',
      object: '개체', equation: '수식', untitled: '새 문서'
    },
    ja: {
      open: 'ファイルを開く', newDoc: '新規', save: 'HWPXで保存', undo: '元に戻す', redo: 'やり直し',
      bold: '太字', italic: '斜体', underline: '下線', strike: '取り消し線',
      smaller: '文字を小さく', bigger: '文字を大きく', color: '文字色',
      alignL: '左揃え', alignC: '中央揃え', alignR: '右揃え', alignJ: '両端揃え',
      copy: 'テキストをコピー', txt: 'TXTで保存', print: '印刷 / PDF', convert: 'HWPXにして編集',
      dropTitle: 'ここに .hwpx / .hwp をドロップ',
      dropBody: 'ハングル(.hwpx)文書をブラウザで直接編集し、.hwpx のまま保存します。Hancom Office のない Mac や Linux でも使えます。旧形式(.hwp)は閲覧のみです。アップロードされません。',
      priv: 'ファイルはこのブラウザの外に出ません。サーバーに送信されません。',
      limitsEdit: '.hwpx の編集: 文字の修正、段落の分割・結合、表のセルの文字修正、太字・斜体・下線・サイズ・色・揃えができます。触れていない部分(フォント・ページ設定・表・画像)は元のまま保存されます。画面表示は近似なので、最終レイアウトはハングルで確認してください。表の行の追加・削除、画像・図形の挿入には対応していません。',
      limitsView: '旧形式(.hwp)は閲覧専用で、文字だけが表示されます。編集するには[HWPXにして編集]を押してください。文字は新しい .hwpx 文書に移りますが、元の書式・表・画像は移りません。',
      info: function (p, s) { return p + '段落 · ' + s + 'セクション'; },
      unsaved: '未保存', savedOk: '保存しました',
      working: '読み込み中…', copied: 'クリップボードにコピーしました。',
      bad: 'ハングル文書として読み取れないファイルです。',
      encrypted: 'パスワード保護または配布制限のため開けません。',
      emptyDoc: 'ファイルは開きましたが、読み取れる文字が見つかりませんでした。',
      convertAsk: '文字だけを新しい .hwpx 文書に移します。元の .hwp の書式・表・画像は移りません。続けますか?',
      leave: '保存していない変更があります。',
      header: 'ヘッダー', footer: 'フッター', footnote: '脚注', endnote: '文末脚注',
      object: 'オブジェクト', equation: '数式', untitled: '新規文書'
    },
    es: {
      open: 'Abrir archivo', newDoc: 'Nuevo', save: 'Guardar .hwpx', undo: 'Deshacer', redo: 'Rehacer',
      bold: 'Negrita', italic: 'Cursiva', underline: 'Subrayado', strike: 'Tachado',
      smaller: 'Texto más pequeño', bigger: 'Texto más grande', color: 'Color del texto',
      alignL: 'Alinear a la izquierda', alignC: 'Centrar', alignR: 'Alinear a la derecha', alignJ: 'Justificar',
      copy: 'Copiar texto', txt: 'Guardar TXT', print: 'Imprimir / PDF', convert: 'Editar como .hwpx',
      dropTitle: 'Suelta aquí un archivo .hwpx o .hwp',
      dropBody: 'Edita documentos Hangul (.hwpx) directamente en tu navegador y guárdalos de nuevo como .hwpx, útil en Mac o Linux sin Hancom Office. Los archivos .hwp antiguos solo se pueden leer. No se sube nada.',
      priv: 'Tu archivo nunca sale de este navegador. No se envía a ningún servidor.',
      limitsEdit: 'Edición de .hwpx: cambia el texto, divide y une párrafos, edita celdas de tablas y aplica negrita, cursiva, subrayado, tamaño, color y alineación. Todo lo que no toques (fuentes, página, tablas, imágenes) se guarda tal como estaba. La pantalla es una aproximación: revisa la maquetación final en Hancom Office. No se pueden añadir ni borrar filas de tablas, imágenes ni formas.',
      limitsView: 'Los archivos .hwp antiguos se abren solo para lectura y muestran únicamente el texto. Para editar, pulsa "Editar como .hwpx": el texto pasa a un documento .hwpx nuevo, pero no el formato, las tablas ni las imágenes del original.',
      info: function (p, s) { return p + ' párrafos · ' + s + ' sección(es)'; },
      unsaved: 'Cambios sin guardar', savedOk: 'Guardado',
      working: 'Leyendo…', copied: 'Copiado al portapapeles.',
      bad: 'No se pudo leer este archivo como documento Hangul.',
      encrypted: 'El archivo está protegido con contraseña o con DRM y no se puede abrir.',
      emptyDoc: 'El archivo se abrió, pero no se encontró texto legible.',
      convertAsk: 'Solo el texto pasa al nuevo documento .hwpx. El formato, las tablas y las imágenes del .hwp original no se conservan. ¿Continuar?',
      leave: 'Tienes cambios sin guardar.',
      header: 'Encabezado', footer: 'Pie de página', footnote: 'Nota al pie', endnote: 'Nota final',
      object: 'Objeto', equation: 'Ecuación', untitled: 'Documento nuevo'
    },
    zh: {
      open: '打开文件', newDoc: '新建', save: '保存 .hwpx', undo: '撤销', redo: '重做',
      bold: '加粗', italic: '斜体', underline: '下划线', strike: '删除线',
      smaller: '缩小字号', bigger: '放大字号', color: '文字颜色',
      alignL: '左对齐', alignC: '居中', alignR: '右对齐', alignJ: '两端对齐',
      copy: '复制文本', txt: '保存为 TXT', print: '打印 / PDF', convert: '转为 .hwpx 编辑',
      dropTitle: '将 .hwpx 或 .hwp 拖到这里',
      dropBody: '在浏览器中直接编辑韩国 Hangul(.hwpx)文档，并保存回 .hwpx，在没有 Hancom Office 的 Mac 或 Linux 上也能用。旧版 .hwp 只能阅读。文件不会上传。',
      priv: '文件不会离开此浏览器，也不会发送到任何服务器。',
      limitsEdit: '编辑 .hwpx:可修改文字、拆分与合并段落、编辑表格单元格文字，并设置加粗、斜体、下划线、字号、颜色和对齐。未改动的部分(字体、页面设置、表格、图片)按原样保存。屏幕显示为近似效果，最终版式请在 Hangul 中确认。不支持增删表格行、插入图片或图形。',
      limitsView: '旧版 .hwp 以只读方式打开，只显示文字。如需编辑，请点击“转为 .hwpx 编辑”:文字会移到新的 .hwpx 文档中，但原文件的格式、表格和图片不会保留。',
      info: function (p, s) { return p + ' 段 · ' + s + ' 节'; },
      unsaved: '未保存', savedOk: '已保存',
      working: '读取中…', copied: '已复制到剪贴板。',
      bad: '无法作为 Hangul 文档读取该文件。',
      encrypted: '该文件有密码或分发保护，无法打开。',
      emptyDoc: '文件已打开，但未找到可读取的文字。',
      convertAsk: '只有文字会移到新的 .hwpx 文档中，原 .hwp 的格式、表格和图片不会保留。是否继续?',
      leave: '有未保存的更改。',
      header: '页眉', footer: '页脚', footnote: '脚注', endnote: '尾注',
      object: '对象', equation: '公式', untitled: '新文档'
    }
  };
  var T = STR[lang];

  var $ = function (id) { return document.getElementById(id); };
  function setText(id, v) { var e = $(id); if (e) e.textContent = v; }
  function setTitle(id, v) { var e = $(id); if (e) { e.title = v; e.setAttribute('aria-label', v); } }
  setText('btnOpen', T.open); setText('btnNew', T.newDoc); setText('btnSave', T.save);
  setText('btnCopy', T.copy); setText('btnTxt', T.txt); setText('btnPrint', T.print);
  setText('btnConvert', T.convert);
  setTitle('btnUndo', T.undo); setTitle('btnRedo', T.redo);
  setTitle('btnB', T.bold); setTitle('btnI', T.italic); setTitle('btnU', T.underline); setTitle('btnS', T.strike);
  setTitle('btnSmaller', T.smaller); setTitle('btnBigger', T.bigger); setTitle('inColor', T.color);
  setTitle('btnAL', T.alignL); setTitle('btnAC', T.alignC); setTitle('btnAR', T.alignR); setTitle('btnAJ', T.alignJ);
  setText('dropTitle', T.dropTitle); setText('dropBody', T.dropBody);
  setText('privnote', '🔒 ' + T.priv);
  $('backLink').href = (lang === 'en' ? '/tools/' : '/' + lang + '/tools/');

  var docName = '';
  var mode = '';          /* '' | 'edit'(hwpx) | 'view'(hwp) */
  var viewSections = null; /* .hwp 에서 읽은 글자(변환용) */

  function busy(on, msg) {
    document.body.classList.toggle('busy', !!on);
    if (msg) setText('busyText', msg);
  }
  function download(blob, name) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  }

  /* ================= HWP 5.0 (CFB) ================= */
  var CTRL_1CHAR = [0, 10, 13, 24, 25, 26, 27, 28, 29, 30, 31];
  /* 나머지 제어문자(1~9, 11~12, 14~23)는 16바이트(8 wchar)를 차지한다. */

  function isCompressed(fileHeader) {
    if (!fileHeader || fileHeader.length < 40) return false;
    var dv = new DataView(fileHeader.buffer, fileHeader.byteOffset, fileHeader.byteLength);
    return (dv.getUint32(36, true) & 1) === 1;
  }
  function isEncrypted(fileHeader) {
    if (!fileHeader || fileHeader.length < 40) return false;
    var dv = new DataView(fileHeader.buffer, fileHeader.byteOffset, fileHeader.byteLength);
    var flags = dv.getUint32(36, true);
    return ((flags >> 1) & 1) === 1 || ((flags >> 2) & 1) === 1;  // 암호 설정 / 배포용 문서
  }
  function inflateMaybe(u8, compressed) {
    if (!compressed) return u8;
    try { return pako.inflateRaw(u8); } catch (e) {}
    try { return pako.inflate(u8); } catch (e) {}
    return u8;  // 압축 플래그가 틀린 파일도 있으므로 원본으로 시도
  }
  /* PARA_TEXT 페이로드(UTF-16LE + 제어문자)를 사람이 읽는 문자열로. */
  function decodeParaText(u8) {
    var dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
    var n = Math.floor(u8.length / 2), out = '';
    for (var i = 0; i < n; i++) {
      var c = dv.getUint16(i * 2, true);
      if (c >= 32) { out += String.fromCharCode(c); continue; }
      if (CTRL_1CHAR.indexOf(c) >= 0) {
        if (c === 10 || c === 13) out += '\n';
        continue;
      }
      if (c === 9) out += '\t';
      i += 7;  /* 확장·인라인 제어문자는 8 wchar 를 차지 */
    }
    return out;
  }
  function parseRecords(u8, onRec) {
    var dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
    var off = 0;
    while (off + 4 <= u8.length) {
      var h = dv.getUint32(off, true); off += 4;
      var tag = h & 0x3FF;
      var size = (h >>> 20) & 0xFFF;
      if (size === 0xFFF) {
        if (off + 4 > u8.length) break;
        size = dv.getUint32(off, true); off += 4;
      }
      if (off + size > u8.length) break;
      onRec(tag, u8.subarray(off, off + size));
      off += size;
    }
  }
  function readHwp5(bytes) {
    var cfb = CFB.read(bytes, { type: 'array' });
    var get = function (name) {
      var e = CFB.find(cfb, name);
      return e && e.content ? new Uint8Array(e.content) : null;
    };
    var fh = get('/FileHeader');
    if (!fh) throw new Error('NOHWP');
    var sig = '';
    for (var i = 0; i < 17; i++) sig += String.fromCharCode(fh[i]);
    if (sig !== 'HWP Document File') throw new Error('NOHWP');
    if (isEncrypted(fh)) throw new Error('ENCRYPTED');

    var comp = isCompressed(fh);
    var sections = [];
    /* BodyText/Section0, Section1 … 을 순서대로 */
    for (var s = 0; s < 256; s++) {
      var raw = get('/BodyText/Section' + s);
      if (!raw) break;
      var data = inflateMaybe(raw, comp);
      var paras = [], cur = null;
      parseRecords(data, function (tag, payload) {
        if (tag === 66) { cur = null; }                    /* PARA_HEADER: 새 문단 */
        else if (tag === 67) {                             /* PARA_TEXT */
          var t = decodeParaText(payload);
          if (cur === null) { paras.push(t); cur = paras.length - 1; }
          else paras[cur] += t;
        }
      });
      sections.push({ blocks: paras.map(function (t) { return { type: 'p', text: t }; }) });
    }
    if (!sections.length) {
      /* 본문을 못 읽으면 미리보기 텍스트라도 보여준다 */
      var prv = get('/PrvText');
      if (prv) {
        var txt = new TextDecoder('utf-16le').decode(prv);
        sections.push({ blocks: txt.split(/\r\n|\r|\n/).map(function (t) { return { type: 'p', text: t }; }) });
      }
    }
    return sections;
  }

  /* ================= HWPX 문서 모델 (원본 XML 그대로) ================= */
  var HX = null;   /* { zip, secNames[], secDocs[], header, headerName, prolog{}, bin{}, touched{}, cp{}, pp{} } */

  function local(n) { return (n.localName || n.nodeName || '').replace(/^.*:/, ''); }
  function kids(el, name) {
    var out = [];
    for (var c = el.firstChild; c; c = c.nextSibling)
      if (c.nodeType === 1 && (!name || local(c) === name)) out.push(c);
    return out;
  }
  function kid(el, name) {
    for (var c = el.firstChild; c; c = c.nextSibling) if (c.nodeType === 1 && local(c) === name) return c;
    return null;
  }
  function desc(el, name) { return el.getElementsByTagNameNS('*', name); }
  function mk(like, name) {   /* like 와 같은 네임스페이스·접두사로 새 요소 */
    return like.ownerDocument.createElementNS(like.namespaceURI, (like.prefix ? like.prefix + ':' : '') + name);
  }
  function shallow(el) {
    var c = el.ownerDocument.createElementNS(el.namespaceURI, el.nodeName);
    for (var i = 0; i < el.attributes.length; i++) c.setAttributeNS(el.attributes[i].namespaceURI, el.attributes[i].name, el.attributes[i].value);
    return c;
  }
  var OBJ = { tbl: 1, pic: 1, rect: 1, ellipse: 1, arc: 1, polygon: 1, curve: 1, connectLine: 1, container: 1, ole: 1, equation: 1, textart: 1, video: 1, chart: 1 };
  var NOTE = { header: 1, footer: 1, footNote: 1, endNote: 1 };

  /* 문단 안의 '보이는 부속'(표·그림·글상자·머리말 등): 문단 글자 뒤에 섬(island)으로 그린다 */
  function parts(p) {
    var out = [];
    kids(p, 'run').forEach(function (run) {
      kids(run).forEach(function (c) {
        var l = local(c);
        if (OBJ[l]) out.push(c);
        else if (l === 'ctrl') kids(c).forEach(function (n) { if (NOTE[local(n)]) out.push(n); });
      });
    });
    return out;
  }
  function hasSecPr(p) { return kids(p, 'run').some(function (r) { return !!kid(r, 'secPr'); }); }

  /* 문단 글자 조각: 글자 노드와 고정 문자(탭·줄바꿈) */
  function segs(p) {
    var out = [], pos = 0;
    kids(p, 'run').forEach(function (run) {
      kids(run, 't').forEach(function (t) {
        for (var n = t.firstChild; n; n = n.nextSibling) {
          var txt = null, fixed = false;
          if (n.nodeType === 3 || n.nodeType === 4) txt = n.data;
          else if (n.nodeType === 1) {
            var l = local(n);
            if (l === 'tab') { txt = '\t'; fixed = true; }
            else if (l === 'lineBreak') { txt = '\n'; fixed = true; }
            else if (l === 'nbSpace' || l === 'fwSpace') { txt = ' '; fixed = true; }
            else if (l === 'hyphen') { txt = '-'; fixed = true; }
          }
          if (txt === null) continue;
          out.push({ node: n, t: t, run: run, text: txt, fixed: fixed, st: pos, en: pos + txt.length });
          pos += txt.length;
        }
      });
    });
    return out;
  }
  function ptext(p) { var s = segs(p), o = ''; for (var i = 0; i < s.length; i++) o += s[i].text; return o; }
  function isHi(c) { return c >= 0xD800 && c <= 0xDBFF; }
  function isLo(c) { return c >= 0xDC00 && c <= 0xDFFF; }
  /* 위치가 서로게이트 쌍(이모지·한글 전용 기호) 가운데면 쌍 뒤로 민다 */
  function safeK(txt, k) {
    k = Math.max(0, Math.min(k, txt.length));
    if (k > 0 && k < txt.length && isHi(txt.charCodeAt(k - 1)) && isLo(txt.charCodeAt(k))) k++;
    return k;
  }
  function isEditable(p) { return segs(p).length > 0 || parts(p).length === 0; }

  function fileOf(node) {
    var d = node.ownerDocument || node;
    if (HX.header === d) return HX.headerName;
    var i = HX.secDocs.indexOf(d);
    return i >= 0 ? HX.secNames[i] : null;
  }
  function touch(node) { var f = fileOf(node); if (f) { HX.touched[f] = true; HX.dirtySnap[f] = true; } }
  /* 글자를 고친 문단(과 그 문단을 품은 바깥 문단)은 줄 배치 캐시를 지운다 */
  function dirtyP(p) {
    for (var a = p; a && a.nodeType === 1; a = a.parentNode) {
      if (local(a) === 'p') kids(a, 'linesegarray').forEach(function (l) { a.removeChild(l); });
    }
    touch(p);
  }

  function textRunOf(p) {   /* 새 글자를 받을 글자 묶음(run). 없으면 만든다 */
    var runs = kids(p, 'run');
    for (var i = 0; i < runs.length; i++) {
      var ks = kids(runs[i]);
      if (ks.every(function (k) { return local(k) === 't'; })) return runs[i];
    }
    var like = runs[runs.length - 1] || null;
    var r = like ? shallow(like) : p.ownerDocument.createElementNS(p.namespaceURI, (p.prefix ? p.prefix + ':' : '') + 'run');
    if (!like) r.setAttribute('charPrIDRef', '0');
    p.insertBefore(r, kid(p, 'linesegarray'));
    return r;
  }
  function ensureT(p) {
    var r = textRunOf(p), t = kid(r, 't');
    if (!t) { t = mk(r, 't'); r.appendChild(t); }
    return t;
  }
  function pieceNode(host, pc) {
    if (pc === '\n') return mk(host, 'lineBreak');
    if (pc === '\t') return mk(host, 'tab');
    return host.ownerDocument.createTextNode(pc);
  }
  function insText(p, at, str) {
    if (!str) return;
    at = safeK(ptext(p), at);
    var ss = segs(p), host = null, ref = null, i, s;
    for (i = 0; i < ss.length; i++) {
      s = ss[i];
      if (!s.fixed && s.st < at && at < s.en) { ref = s.node.splitText(at - s.st); host = s.t; break; }
    }
    if (!host) for (i = ss.length - 1; i >= 0; i--) { s = ss[i]; if (s.en === at && s.text) { host = s.t; ref = s.node.nextSibling; break; } }
    if (!host) for (i = 0; i < ss.length; i++) { s = ss[i]; if (s.st === at) { host = s.t; ref = s.node; break; } }
    if (!host) { host = ensureT(p); ref = null; }
    str.split(/(\n|\t)/).forEach(function (pc) { if (pc) host.insertBefore(pieceNode(host, pc), ref); });
  }
  function delText(p, a, b) {
    var tx = ptext(p);
    a = safeK(tx, a); b = safeK(tx, b);
    if (b <= a) return;
    var ss = segs(p);
    for (var i = ss.length - 1; i >= 0; i--) {
      var s = ss[i], x = Math.max(a, s.st), y = Math.min(b, s.en);
      if (y <= x) continue;
      if (s.fixed) s.node.parentNode.removeChild(s.node);
      else {
        s.node.data = s.node.data.slice(0, x - s.st) + s.node.data.slice(y - s.st);
        if (!s.node.data) s.node.parentNode.removeChild(s.node);
      }
    }
  }
  /* 화면 글자 → 원본: 앞뒤 공통부를 뺀 구간만 바꾼다(글자별 서식이 남는다) */
  function setPText(p, nt) {
    var ot = ptext(p);
    if (ot === nt) return false;
    var a = 0;
    while (a < ot.length && a < nt.length && ot[a] === nt[a]) a++;
    var s = 0;
    while (s < ot.length - a && s < nt.length - a && ot[ot.length - 1 - s] === nt[nt.length - 1 - s]) s++;
    if (a > 0 && isHi(ot.charCodeAt(a - 1))) a--;
    if (s > 0 && isLo(ot.charCodeAt(ot.length - s))) s--;
    delText(p, a, ot.length - s);
    insText(p, a, nt.slice(a, nt.length - s));
    dirtyP(p);
    return true;
  }
  function boundary(p, k) {   /* k 위치에서 글자 노드를 둘로 나눠 조각 경계로 만든다 */
    var ss = segs(p);
    k = safeK(ptext(p), k);
    for (var i = 0; i < ss.length; i++) {
      var s = ss[i];
      if (!s.fixed && s.st < k && k < s.en) { s.node.splitText(k - s.st); return; }
    }
  }
  function newPara(like) {
    var np = shallow(like);
    np.setAttribute('id', String(1000000000 + Math.floor(Math.random() * 1000000000)));
    if (np.hasAttribute('pageBreak')) np.setAttribute('pageBreak', '0');
    if (np.hasAttribute('columnBreak')) np.setAttribute('columnBreak', '0');
    return np;
  }
  /* 문단 나누기: k 뒤 글자를 새 문단으로(서식 묶음째 옮김). 표·머리말 같은 부속은 앞 문단에 남는다 */
  function splitP(p, k) {
    k = safeK(ptext(p), k);
    boundary(p, k);
    var ss = segs(p), np = newPara(p);
    var curRun = null, newRun = null, curT = null, newT = null, lastBefore = null;
    ss.forEach(function (s) {
      if (s.st < k) { lastBefore = s; return; }   /* boundary() 뒤라 k 를 걸치는 조각은 없다 */
      if (s.run !== curRun) { curRun = s.run; newRun = shallow(s.run); np.appendChild(newRun); curT = null; }
      if (s.t !== curT) { curT = s.t; newT = shallow(s.t); newRun.appendChild(newT); }
      newT.appendChild(s.node);
    });
    /* 비어 버린 글자 묶음 정리(부속이 든 묶음은 그대로) */
    kids(p, 'run').forEach(function (r) {
      kids(r, 't').forEach(function (t) { if (!t.firstChild) r.removeChild(t); });
    });
    var runs = kids(p, 'run');
    runs.forEach(function (r) { if (!r.firstChild && kids(p, 'run').length > 1) p.removeChild(r); });
    if (!kids(np, 'run').length) {
      var src = (lastBefore && lastBefore.run) || kids(p, 'run')[0];
      var r = src ? shallow(src) : mk(p, 'run');
      if (!src) r.setAttribute('charPrIDRef', '0');
      np.appendChild(r);
    }
    p.parentNode.insertBefore(np, p.nextSibling);
    dirtyP(p); dirtyP(np);
    return np;
  }
  /* b 를 a 끝에 합친다(b 의 글자 묶음·부속을 그대로 옮김) */
  function mergeP(a, b) {
    var anchor = kid(a, 'linesegarray');
    kids(b, 'run').forEach(function (r) { a.insertBefore(r, anchor); });
    /* 빈 글자 묶음이 사이에 남으면 정리 */
    kids(a, 'run').forEach(function (r) { if (!r.firstChild && kids(a, 'run').length > 1) a.removeChild(r); });
    touch(b); b.parentNode.removeChild(b);
    dirtyP(a);
  }
  function dropParts(p) {   /* 문단의 표·그림 등 부속 제거(구역 설정 secPr 는 남김) */
    kids(p, 'run').forEach(function (run) {
      kids(run).forEach(function (c) {
        var l = local(c);
        if (OBJ[l]) run.removeChild(c);
        else if (l === 'ctrl' && kids(c).some(function (n) { return NOTE[local(n)]; })) run.removeChild(c);
      });
      if (!run.firstChild && kids(p, 'run').length > 1) p.removeChild(run);
    });
  }
  function siblingsBetween(a, b) {
    var out = [];
    for (var n = a.nextSibling; n && n !== b; n = n.nextSibling) if (n.nodeType === 1 && local(n) === 'p') out.push(n);
    return out;
  }
  /* 여러 문단에 걸친 삭제: a 의 ka 뒤 ~ b 의 kb 앞 */
  function deleteAcross(a, ka, b, kb) {
    delText(a, ka, ptext(a).length);
    dropParts(a);
    siblingsBetween(a, b).forEach(function (m) {
      if (hasSecPr(m)) { delText(m, 0, ptext(m).length); dropParts(m); dirtyP(m); }
      else { touch(m); m.parentNode.removeChild(m); }
    });
    delText(b, 0, kb);
    mergeP(a, b);
  }

  /* ---------- header.xml 서식 ---------- */
  function idx(listName, itemName) {
    var m = {};
    if (!HX.header) return m;
    var list = desc(HX.header, listName)[0];
    if (list) kids(list, itemName).forEach(function (e) { m[e.getAttribute('id')] = e; });
    return m;
  }
  function buildHeaderIndex() {
    HX.charPr = idx('charProperties', 'charPr');
    HX.paraPr = idx('paraProperties', 'paraPr');
    HX.borderFill = idx('borderFills', 'borderFill');
    HX.fonts = {};
    if (HX.header) Array.prototype.forEach.call(desc(HX.header, 'fontface'), function (ff) {
      if (ff.getAttribute('lang') !== 'HANGUL') return;
      kids(ff, 'font').forEach(function (f) { HX.fonts[f.getAttribute('id')] = f.getAttribute('face'); });
    });
    HX.cssCache = {};
  }
  var CP_ORDER = ['fontRef', 'ratio', 'spacing', 'relSz', 'offset', 'italic', 'bold', 'underline', 'strikeout', 'outline', 'shadow', 'emboss', 'engrave', 'supscript', 'subscript'];
  function insertOrdered(parent, el) {
    var my = CP_ORDER.indexOf(local(el));
    for (var c = parent.firstChild; c; c = c.nextSibling) {
      if (c.nodeType === 1 && CP_ORDER.indexOf(local(c)) > my) { parent.insertBefore(el, c); return; }
    }
    parent.appendChild(el);
  }
  function cpInfo(id) {
    var e = HX.charPr[id] || HX.charPr['0'];
    if (!e) return { bold: false, italic: false, underline: false, strike: false, size: 10, color: '#000000' };
    var u = kid(e, 'underline'), s = kid(e, 'strikeout');
    return {
      bold: !!kid(e, 'bold'), italic: !!kid(e, 'italic'),
      underline: !!(u && u.getAttribute('type') && u.getAttribute('type') !== 'NONE'),
      strike: !!(s && /^(SOLID|DASH|DOT|DASH_DOT|DASH_DOT_DOT|LONG_DASH|CIRCLE|DOUBLE_SLIM|SLIM_THICK|THICK_SLIM|SLIM_THICK_SLIM|WAVE|DOUBLE_WAVE)$/.test(s.getAttribute('shape') || '')),   /* '3D' 는 한글이 '없음'에 쓰는 값 */
      size: (parseFloat(e.getAttribute('height')) || 1000) / 100,
      color: e.getAttribute('textColor') || '#000000',
      shade: e.getAttribute('shadeColor'),
      font: (function () { var f = kid(e, 'fontRef'); return f ? HX.fonts[f.getAttribute('hangul')] : ''; })()
    };
  }
  function nextId(map) { var m = -1; for (var k in map) m = Math.max(m, parseInt(k, 10) || 0); return String(m + 1); }
  function setCnt(list, item) { list.setAttribute('itemCnt', String(kids(list, item).length)); }
  /* 원본 charPr 를 복제해 한 가지 속성만 바꾼 새 서식(같은 변경은 한 번만 만든다) */
  function derivedCharPr(src, key, val) {
    HX.cpDerived = HX.cpDerived || {};
    var ck = src + '|' + key + '=' + val;
    if (HX.cpDerived[ck]) return HX.cpDerived[ck];
    var base = HX.charPr[src] || HX.charPr['0'];
    if (!base) return src;
    var c = base.cloneNode(true), id = nextId(HX.charPr);
    c.setAttribute('id', id);
    if (key === 'bold' || key === 'italic') {
      var ex = kid(c, key);
      if (val && !ex) insertOrdered(c, mk(c, key));
      if (!val && ex) c.removeChild(ex);
    } else if (key === 'underline') {
      var u = kid(c, 'underline');
      if (!u) { u = mk(c, 'underline'); u.setAttribute('color', '#000000'); insertOrdered(c, u); }
      u.setAttribute('type', val ? 'BOTTOM' : 'NONE');
      if (!u.getAttribute('shape') || u.getAttribute('shape') === 'NONE') u.setAttribute('shape', 'SOLID');
    } else if (key === 'strike') {
      var s = kid(c, 'strikeout');
      if (!s) { s = mk(c, 'strikeout'); s.setAttribute('color', '#000000'); insertOrdered(c, s); }
      s.setAttribute('shape', val ? 'SOLID' : 'NONE');
    } else if (key === 'size') c.setAttribute('height', String(Math.round(val * 100)));
    else if (key === 'color') c.setAttribute('textColor', val);
    base.parentNode.appendChild(c);
    setCnt(base.parentNode, 'charPr');
    HX.charPr[id] = c;
    touch(HX.header);
    HX.cpDerived[ck] = id;
    return id;
  }
  function derivedParaPr(src, align) {
    HX.ppDerived = HX.ppDerived || {};
    var ck = src + '|' + align;
    if (HX.ppDerived[ck]) return HX.ppDerived[ck];
    var base = HX.paraPr[src] || HX.paraPr['0'];
    if (!base) return src;
    var c = base.cloneNode(true), id = nextId(HX.paraPr);
    c.setAttribute('id', id);
    var al = desc(c, 'align');
    if (!al.length) { var a = mk(c, 'align'); a.setAttribute('vertical', 'BASELINE'); c.insertBefore(a, c.firstChild); al = [a]; }
    Array.prototype.forEach.call(al, function (e) { e.setAttribute('horizontal', align); });
    base.parentNode.appendChild(c);
    setCnt(base.parentNode, 'paraPr');
    HX.paraPr[id] = c;
    touch(HX.header);
    HX.ppDerived[ck] = id;
    return id;
  }
  function ppInfo(id) {
    var e = HX.paraPr[id] || HX.paraPr['0'];
    var r = { align: 'LEFT', line: 160, left: 0, indent: 0, prev: 0, next: 0 };
    if (!e) return r;
    var al = desc(e, 'align')[0];
    if (al) r.align = al.getAttribute('horizontal') || 'LEFT';
    /* hp:switch 의 case(HwpUnitChar) 값을 우선, 없으면 그냥 margin */
    var holder = null, cs = desc(e, 'case');
    if (cs.length) holder = cs[0];
    else holder = e;
    var ls = desc(holder, 'lineSpacing')[0];
    if (ls && (ls.getAttribute('type') || 'PERCENT') === 'PERCENT') r.line = parseFloat(ls.getAttribute('value')) || 160;
    var mg = desc(holder, 'margin')[0];
    if (mg) kids(mg).forEach(function (m) {
      var v = parseFloat(m.getAttribute('value')) || 0, l = local(m);
      if (l === 'left') r.left = v; else if (l === 'intent') r.indent = v;
      else if (l === 'prev') r.prev = v; else if (l === 'next') r.next = v;
    });
    return r;
  }
  function fillColor(bfId) {
    var bf = HX.borderFill[bfId];
    if (!bf) return '';
    var wb = desc(bf, 'winBrush')[0];
    var c = wb && wb.getAttribute('faceColor');
    if (!c || c === 'none' || /^#?ffffff$/i.test(c)) return '';
    return c;
  }

  /* ---------- 여닫기 ---------- */
  async function loadHwpx(bytes) {
    var zip = await JSZip.loadAsync(bytes);
    var names = Object.keys(zip.files).filter(function (n) { return /^Contents\/section\d+\.xml$/i.test(n); })
      .sort(function (a, b) { return parseInt(a.replace(/\D+/g, ''), 10) - parseInt(b.replace(/\D+/g, ''), 10); });
    if (!names.length) throw new Error('NOHWP');
    var hx = { zip: zip, secNames: names, secDocs: [], prolog: {}, touched: {}, dirtySnap: {}, bin: {}, binUrl: {} };
    var parse = async function (name) {
      var s = await zip.file(name).async('string');
      var m = /^\s*<\?xml[^>]*\?>/.exec(s);
      hx.prolog[name] = m ? m[0].trim() : '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
      var d = new DOMParser().parseFromString(s, 'application/xml');
      if (d.getElementsByTagName('parsererror').length) throw new Error('NOHWP');
      return d;
    };
    for (var i = 0; i < names.length; i++) hx.secDocs.push(await parse(names[i]));
    var hn = Object.keys(zip.files).filter(function (n) { return /^Contents\/header\.xml$/i.test(n); })[0];
    if (hn) { hx.headerName = hn; hx.header = await parse(hn); }
    var hpf = zip.file(/^Contents\/content\.hpf$/i)[0];
    if (hpf) {
      var cd = new DOMParser().parseFromString(await hpf.async('string'), 'application/xml');
      Array.prototype.forEach.call(cd.getElementsByTagNameNS('*', 'item'), function (it) {
        hx.bin[it.getAttribute('id')] = it.getAttribute('href');
      });
    }
    return hx;
  }
  function closeHwpx() {
    if (HX) for (var k in HX.binUrl) URL.revokeObjectURL(HX.binUrl[k]);
    HX = null;
  }
  function ser(d) { return new XMLSerializer().serializeToString(d); }
  function fileText(name, d) {
    var s = ser(d).replace(/^\s*<\?xml[^>]*\?>\s*/, '');
    return HX.prolog[name] + s;
  }
  function docText() {
    var lines = [];
    function walk(container) {
      kids(container, 'p').forEach(function (p) {
        if (isEditable(p)) lines.push(ptext(p));
        parts(p).forEach(function (o) {
          if (local(o) !== 'tbl') return;
          kids(o, 'tr').forEach(function (tr) {
            lines.push(kids(tr, 'tc').map(function (tc) {
              var sl = kid(tc, 'subList');
              return sl ? kids(sl, 'p').map(ptext).join(' ') : '';
            }).join('\t'));
          });
        });
      });
    }
    HX.secDocs.forEach(function (d) { walk(d.documentElement); });
    return lines.join('\n');
  }
  async function buildHwpx() {
    var zip = HX.zip;
    /* 원래 무압축(STORE)이던 항목은 그대로 무압축, mimetype 은 맨 앞·무압축 */
    Object.keys(zip.files).forEach(function (n) {
      var f = zip.files[n];
      if (f.dir) return;
      var c = f._data && f._data.compression;
      var stored = n === 'mimetype' || (c && c.magic === '\x00\x00');
      f.options.compression = stored ? 'STORE' : 'DEFLATE';
    });
    Object.keys(HX.touched).forEach(function (name) {
      var d = name === HX.headerName ? HX.header : HX.secDocs[HX.secNames.indexOf(name)];
      if (d) zip.file(name, fileText(name, d), { compression: 'DEFLATE', createFolders: false });
    });
    var prv = zip.file(/^Preview\/PrvText\.txt$/i)[0];
    if (prv && Object.keys(HX.touched).length) {
      zip.file(prv.name, docText().slice(0, 1024).replace(/\n/g, '\r\n'), { compression: 'DEFLATE', createFolders: false });
    }
    if (zip.files.mimetype) zip.files.mimetype.options.compression = 'STORE';
    return zip.generateAsync({ type: 'uint8array', mimeType: 'application/hwp+zip', compression: 'DEFLATE' });
  }

  /* ================= 편집 화면 ================= */
  var docEl = $('doc');
  var REG = new Map(), KEY = new WeakMap(), ROOTX = new WeakMap(), nextKey = 1;
  var Z = 1.2;            /* 화면 배율(HWPUNIT 75 = 1px) */
  var SANS = '"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",sans-serif';
  var SERIF = '"AppleMyungjo","Batang","Noto Serif KR",serif';

  function keyOf(p) {
    var k = KEY.get(p);
    if (!k) { k = nextKey++; KEY.set(p, k); }
    REG.set(k, p);
    return k;
  }
  function u2px(v) { return (v / 75) * Z; }
  function fontStack(face) {
    if (!face) return '';
    var serif = /바탕|명조|Batang|Myungjo|serif/i.test(face);
    return '"' + face.replace(/"/g, '') + '",' + (serif ? SERIF : SANS);
  }
  function cpCss(id) {
    if (HX.cssCache[id]) return HX.cssCache[id];
    var c = cpInfo(id), css = {};
    if (c.bold) css.fontWeight = '700';
    if (c.italic) css.fontStyle = 'italic';
    var dec = [];
    if (c.underline) dec.push('underline');
    if (c.strike) dec.push('line-through');
    if (dec.length) css.textDecoration = dec.join(' ');
    css.fontSize = (c.size * 96 / 72 * Z).toFixed(2) + 'px';
    if (c.color && !/^#?000000$/i.test(c.color) && c.color !== 'none') css.color = c.color;
    if (c.shade && c.shade !== 'none' && !/^#?ffffff$/i.test(c.shade)) css.background = c.shade;
    else if (isLight(c.color)) css.background = LIGHT_BG;   /* 흰 글씨는 원본에서 도형·그림 위에 있다: 화면에서만 어두운 바탕 */
    if (c.font) css.fontFamily = fontStack(c.font);
    HX.cssCache[id] = css;
    return css;
  }
  function applyCss(el, css) { for (var k in css) el.style[k] = css[k]; }
  var LIGHT_BG = '#3d4a60';
  function isLight(hex) {
    var m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex || '');
    if (!m) return false;
    return (0.299 * parseInt(m[1], 16) + 0.587 * parseInt(m[2], 16) + 0.114 * parseInt(m[3], 16)) / 255 > 0.86;
  }

  function fillP(el, p) {
    el.textContent = '';
    el.removeAttribute('style');
    var pi = ppInfo(p.getAttribute('paraPrIDRef') || '0');
    var al = { CENTER: 'center', RIGHT: 'right', JUSTIFY: 'justify', DISTRIBUTE: 'justify', DISTRIBUTE_SPACE: 'justify' }[pi.align];
    if (al) el.style.textAlign = al;
    el.style.lineHeight = Math.max(1, Math.min(4, pi.line / 100)).toFixed(2);
    var maxPad = (docEl.clientWidth || 600) * 0.5;
    if (pi.left) el.style.paddingLeft = Math.max(0, Math.min(maxPad, u2px(pi.left))) + 'px';
    if (pi.indent) el.style.textIndent = Math.max(-maxPad, Math.min(maxPad, u2px(pi.indent))) + 'px';
    if (pi.prev) el.style.marginTop = Math.min(60, u2px(pi.prev)) + 'px';
    if (pi.next) el.style.marginBottom = Math.min(60, u2px(pi.next)) + 'px';
    el.classList.toggle('pgbrk', p.getAttribute('pageBreak') === '1');
    var ss = segs(p), cur = null, span = null;
    var firstRun = (ss[0] && ss[0].run) || kids(p, 'run').filter(function (r) { return !kid(r, 'secPr'); })[0] || kids(p, 'run')[0];
    var base = cpCss(firstRun ? firstRun.getAttribute('charPrIDRef') || '0' : '0');
    el.style.fontSize = base.fontSize;
    if (base.fontFamily) el.style.fontFamily = base.fontFamily;
    ss.forEach(function (s) {
      if (!s.text) return;
      if (s.run !== cur) {
        cur = s.run;
        span = document.createElement('span');
        applyCss(span, cpCss(s.run.getAttribute('charPrIDRef') || '0'));
        el.appendChild(span);
      }
      span.appendChild(document.createTextNode(s.text));
    });
    if (!el.firstChild) el.appendChild(document.createElement('br'));
  }
  function renderP(p) {
    var el = document.createElement('p');
    el.dataset.k = keyOf(p);
    fillP(el, p);
    return el;
  }
  function island(cls, hostKey) {
    var d = document.createElement('div');
    d.className = 'isl ' + cls;
    d.contentEditable = 'false';
    if (hostKey) d.dataset.host = hostKey;
    return d;
  }
  function renderTable(tbl, hostKey) {
    var box = island('tblbox', hostKey);
    var t = document.createElement('table');
    t.className = 'hx';
    var sz = kid(tbl, 'sz'), tw = sz ? parseFloat(sz.getAttribute('width')) || 0 : 0;
    if (tw) t.style.width = u2px(tw) + 'px';
    kids(tbl, 'tr').forEach(function (tr) {
      var row = t.insertRow();
      kids(tr, 'tc').forEach(function (tc) {
        var td = document.createElement('td');
        var span = kid(tc, 'cellSpan');
        if (span) {
          var cs = parseInt(span.getAttribute('colSpan'), 10), rs = parseInt(span.getAttribute('rowSpan'), 10);
          if (cs > 1) td.colSpan = cs;
          if (rs > 1) td.rowSpan = rs;
        }
        var csz = kid(tc, 'cellSz');
        if (csz) {
          var w = parseFloat(csz.getAttribute('width')), h = parseFloat(csz.getAttribute('height'));
          if (w) td.style.width = u2px(w) + 'px';
          if (h) td.style.height = u2px(h) + 'px';
        }
        var bg = fillColor(tc.getAttribute('borderFillIDRef'));
        if (bg) td.style.background = bg;
        var sl = kid(tc, 'subList');
        if (sl) {
          var va = sl.getAttribute('vertAlign');
          td.style.verticalAlign = va === 'CENTER' ? 'middle' : (va === 'BOTTOM' ? 'bottom' : 'top');
          td.appendChild(renderRoot(sl));
          /* 칸 글자가 모두 흰색 계열이고 칸 채우기가 없으면 칸 전체를 어둡게(원본은 뒤에 색 도형이 깔림) */
          if (!bg) {
            var sp = td.querySelectorAll('p[data-k] span');
            if (sp.length && Array.prototype.every.call(sp, function (x) { return x.style.backgroundColor && x.style.color && isLight(rgbHex(x.style.color)); })) td.style.background = LIGHT_BG;
          }
        }
        row.appendChild(td);
      });
    });
    box.appendChild(t);
    return box;
  }
  function rgbHex(c) {
    var m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(c || '');
    if (!m) return c;
    return '#' + [m[1], m[2], m[3]].map(function (v) { return ('0' + (+v).toString(16)).slice(-2); }).join('');
  }
  function renderPic(pic, hostKey) {
    var img = desc(pic, 'img')[0];
    if (!img) return null;
    var box = island('picbox', hostKey);
    var im = document.createElement('img');
    im.alt = '';
    im.dataset.bin = img.getAttribute('binaryItemIDRef') || '';
    var cs = kid(pic, 'curSz') || kid(pic, 'sz');
    var w = cs ? parseFloat(cs.getAttribute('width')) || 0 : 0;
    var h = cs ? parseFloat(cs.getAttribute('height')) || 0 : 0;
    if (w) im.style.width = u2px(w) + 'px';
    if (w && h) im.style.aspectRatio = w + ' / ' + h;
    box.appendChild(im);
    return box;
  }
  function renderPart(o, hostKey) {
    var l = local(o), box, sl;
    if (l === 'tbl') return renderTable(o, hostKey);
    if (l === 'pic') return renderPic(o, hostKey);
    if (NOTE[l]) {
      sl = kid(o, 'subList');
      if (!sl) return null;
      box = island('note', hostKey);
      var lb = document.createElement('div');
      lb.className = 'lbl';
      lb.textContent = { header: T.header, footer: T.footer, footNote: T.footnote, endNote: T.endnote }[l];
      box.appendChild(lb);
      box.appendChild(renderRoot(sl));
      return box;
    }
    if (l === 'container') {
      box = island('group', hostKey);
      kids(o).forEach(function (c) { if (OBJ[local(c)]) { var b = renderPart(c); if (b) box.appendChild(b); } });
      return box.firstChild ? box : null;
    }
    if (l === 'equation') {
      box = island('eq', hostKey);
      var sc = kid(o, 'script');
      box.textContent = T.equation + ': ' + (sc ? sc.textContent : '');
      return box;
    }
    var dt = kid(o, 'drawText');
    sl = dt && kid(dt, 'subList');
    if (sl) {
      box = island('shape', hostKey);
      box.appendChild(renderRoot(sl));
      return box;
    }
    if (l === 'textart') {
      box = island('eq', hostKey);
      box.textContent = o.getAttribute('text') || ('[' + T.object + ']');
      return box;
    }
    return null;
  }
  function renderRoot(container) {
    var root = document.createElement('div');
    root.className = 'ce';
    root.contentEditable = 'true';
    root.spellcheck = false;
    ROOTX.set(root, container);
    kids(container, 'p').forEach(function (p) {
      var k = null;
      if (isEditable(p)) { var pel = renderP(p); k = pel.dataset.k; root.appendChild(pel); }
      parts(p).forEach(function (o) {
        var b = renderPart(o, k || keyOf(p));
        if (b) root.appendChild(b);
      });
    });
    return root;
  }
  function computeZoom() {
    var w = 59528, ml = 8504, mr = 8504, gt = 0;
    var pp = HX && HX.secDocs[0] && desc(HX.secDocs[0], 'pagePr')[0];
    if (pp) {
      w = parseFloat(pp.getAttribute(pp.getAttribute('landscape') === 'NARROWLY' ? 'height' : 'width')) || w;
      var mg = kid(pp, 'margin');
      if (mg) { ml = +mg.getAttribute('left') || 0; mr = +mg.getAttribute('right') || 0; gt = +mg.getAttribute('gutter') || 0; }
    }
    var textW = Math.max(200, (w - ml - mr - gt) / 75);
    var stageW = $('stage').clientWidth || window.innerWidth;
    var pad = stageW < 640 ? 16 : 46;
    Z = Math.max(0.4, Math.min(1.3, (stageW - 32 - 2 * pad) / textW));
    var paper = $('paper');
    paper.style.width = Math.round(textW * Z + 2 * pad) + 'px';
    paper.style.padding = (pad + 8) + 'px ' + pad + 'px';
    docEl.style.width = Math.round(textW * Z) + 'px';
  }
  function renderAll() {
    docEl.textContent = '';
    REG = new Map(); KEY = new WeakMap(); ROOTX = new WeakMap();
    computeZoom();
    HX.secDocs.forEach(function (d, i) {
      if (HX.secDocs.length > 1) {
        var h = document.createElement('h2');
        h.className = 'sec'; h.textContent = 'Section ' + (i + 1);
        docEl.appendChild(h);
      }
      var r = renderRoot(d.documentElement);
      r.classList.add('secroot');
      docEl.appendChild(r);
    });
    loadImages(docEl);
    updateInfo();
  }
  function rerenderRoot(rootDom) {
    var c = ROOTX.get(rootDom);
    if (!c) { renderAll(); return null; }
    var nr = renderRoot(c);
    if (rootDom.classList.contains('secroot')) nr.classList.add('secroot');
    rootDom.replaceWith(nr);
    loadImages(nr);
    updateInfo();
    return nr;
  }
  async function loadImages(scope) {
    var hx = HX, ims = scope.querySelectorAll('img[data-bin]');
    for (var i = 0; i < ims.length; i++) {
      if (!hx || HX !== hx) return;   /* 그새 다른 문서를 열었으면 멈춘다 */
      var id = ims[i].dataset.bin;
      if (!id) continue;
      if (!hx.binUrl[id]) {
        var href = hx.bin[id];
        var f = href && (hx.zip.file(href) || hx.zip.file('Contents/' + href));
        if (!f) continue;
        var ext = (href.split('.').pop() || '').toLowerCase();
        var mime = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', bmp: 'image/bmp', svg: 'image/svg+xml', webp: 'image/webp' }[ext] || 'application/octet-stream';
        try {
          var u8 = await f.async('uint8array');
          if (HX !== hx) return;
          hx.binUrl[id] = URL.createObjectURL(new Blob([u8], { type: mime }));
        } catch (e) { continue; }
      }
      ims[i].src = hx.binUrl[id];
    }
  }

  /* ---------- 화면 위치 ↔ 문단·글자 위치 ---------- */
  function domText(n) {
    var out = '';
    (function w(x) {
      for (var c = x.firstChild; c; c = c.nextSibling) {
        if (c.nodeType === 3) out += c.data;
        else if (c.nodeType === 1 && c.tagName !== 'BR') w(c);
      }
    })(n);
    return out.replace(/ /g, ' ');
  }
  function pelOf(node) {
    var e = node && (node.nodeType === 1 ? node : node.parentNode);
    var p = e && e.closest ? e.closest('p[data-k]') : null;
    return p && docEl.contains(p) ? p : null;
  }
  function xmlOf(pel) { return REG.get(+pel.dataset.k); }
  function domOff(pel, node, off) {
    var r = document.createRange();
    r.setStart(pel, 0);
    try { r.setEnd(node, off); } catch (e) { return 0; }
    return domText(r.cloneContents()).length;
  }
  function editPs(root) {
    var out = [];
    for (var c = root.firstElementChild; c; c = c.nextElementSibling) if (c.tagName === 'P' && c.dataset.k) out.push(c);
    return out;
  }
  /* 선택 경계 → {pel, k}. 문단 밖(섬·뿌리 사이)이면 가까운 문단으로 맞춘다 */
  function posAt(node, off, isStart) {
    var pel = pelOf(node);
    if (pel) return { pel: pel, k: domOff(pel, node, off) };
    var el = node && (node.nodeType === 1 ? node : node.parentNode);
    var root = el && el.closest ? el.closest('.ce') : null;
    if (!root || !docEl.contains(root)) return null;
    var bi;
    var ch = Array.prototype.slice.call(root.childNodes);
    if (node === root) bi = off;
    else {
      var top = el;
      while (top && top.parentNode !== root) top = top.parentNode;
      if (!top) return null;
      bi = ch.indexOf(top) + (isStart ? 1 : 0);
    }
    var ps = editPs(root), i, best = null;
    for (i = 0; i < ps.length; i++) {
      var pi = ch.indexOf(ps[i]);
      if (isStart && pi >= bi) { best = ps[i]; break; }
      if (!isStart && pi < bi) best = ps[i];
    }
    if (!best) return null;
    return { pel: best, k: isStart ? 0 : domText(best).length };
  }
  function rangeInfo(r) {
    var a = posAt(r.startContainer, r.startOffset, true);
    var b = posAt(r.endContainer, r.endOffset, false);
    if (!a || !b || a.pel.parentNode !== b.pel.parentNode) return null;
    if (a.pel === b.pel && a.k > b.k) return null;
    if (a.pel !== b.pel && (a.pel.compareDocumentPosition(b.pel) & Node.DOCUMENT_POSITION_PRECEDING)) return null;
    return { a: a, b: b, collapsed: r.collapsed, simple: a.pel === b.pel && pelOf(r.startContainer) === a.pel && pelOf(r.endContainer) === a.pel };
  }
  function curRange() {
    var s = getSelection();
    if (!s.rangeCount) return null;
    var r = s.getRangeAt(0);
    if (!docEl.contains(r.startContainer)) return null;
    return rangeInfo(r);
  }
  function caretPos() {
    var s = getSelection();
    if (!s.rangeCount) return null;
    var pel = pelOf(s.focusNode);
    return pel ? { pel: pel, k: domOff(pel, s.focusNode, s.focusOffset) } : null;
  }
  function locate(pel, k) {
    var w = document.createTreeWalker(pel, NodeFilter.SHOW_TEXT), n, rest = k, last = null;
    while ((n = w.nextNode())) {
      if (rest <= n.data.length) return [n, rest];
      rest -= n.data.length; last = n;
    }
    return last ? [last, last.data.length] : [pel, 0];
  }
  function pelFor(p) { var k = KEY.get(p); return k ? docEl.querySelector('p[data-k="' + k + '"]') : null; }
  function select(pa, ka, pb, kb) {
    var ea = pelFor(pa), eb = pb ? pelFor(pb) : ea;
    if (!ea || !eb) return;
    var root = ea.parentNode;
    if (document.activeElement !== root) root.focus({ preventScroll: true });
    var A = locate(ea, ka), B = pb ? locate(eb, kb) : A;
    var r = document.createRange();
    r.setStart(A[0], A[1]); r.setEnd(B[0], B[1]);
    var s = getSelection(); s.removeAllRanges(); s.addRange(r);
    var rect = ea.getBoundingClientRect(), st = $('stage').getBoundingClientRect();
    if (rect.top < st.top || rect.bottom > st.bottom) ea.scrollIntoView({ block: 'nearest' });
  }
  function caretIndex() {
    var c = caretPos();
    if (!c) return null;
    return { i: Array.prototype.indexOf.call(docEl.querySelectorAll('p[data-k]'), c.pel), k: c.k };
  }
  function caretToIndex(ci) {
    if (!ci || ci.i < 0) return;
    var pel = docEl.querySelectorAll('p[data-k]')[ci.i];
    if (pel) select(xmlOf(pel), Math.min(ci.k, domText(pel).length));
  }

  /* ---------- 되돌리기(문서 상태 스냅숏) ---------- */
  var UNDO = [], UI = -1, dirty = false;
  function snapshot() {
    var prev = UNDO[UI], s = { secs: [], header: null, caret: caretIndex() };
    HX.secNames.forEach(function (n, i) { s.secs[i] = (!prev || HX.dirtySnap[n]) ? ser(HX.secDocs[i]) : prev.secs[i]; });
    if (HX.header) s.header = (!prev || HX.dirtySnap[HX.headerName]) ? ser(HX.header) : prev.header;
    HX.dirtySnap = {};
    return s;
  }
  function pushUndo(initial) {
    UNDO.length = UI + 1;
    UNDO.push(snapshot());
    if (UNDO.length > 60) UNDO.shift();
    UI = UNDO.length - 1;
    if (!initial) setDirty(true);
    updUndo();
  }
  function restore(s) {
    var P = function (x) { return new DOMParser().parseFromString(x, 'application/xml'); };
    HX.secDocs = s.secs.map(P);
    if (s.header) HX.header = P(s.header);
    HX.cpDerived = {}; HX.ppDerived = {};
    buildHeaderIndex();
    HX.secNames.forEach(function (n) { HX.touched[n] = true; });
    if (HX.headerName) HX.touched[HX.headerName] = true;
    HX.dirtySnap = {};
    renderAll();
  }
  function undo() {
    if (mode !== 'edit') return;
    flush();
    if (UI <= 0) return;
    var c = UNDO[UI].caret;
    UI--; restore(UNDO[UI]); caretToIndex(c); setDirty(true); updUndo();
  }
  function redo() {
    if (mode !== 'edit') return;
    flush();
    if (UI >= UNDO.length - 1) return;
    UI++; restore(UNDO[UI]); caretToIndex(UNDO[UI].caret); setDirty(true); updUndo();
  }
  function updUndo() { $('btnUndo').disabled = UI <= 0; $('btnRedo').disabled = UI >= UNDO.length - 1; }
  function setDirty(v) { dirty = v; updateInfo(); }
  function updateInfo() {
    if (mode !== 'edit' || !HX) return;
    var n = docEl.querySelectorAll('.secroot > p[data-k]').length;
    setText('info', T.info(n, HX.secDocs.length) + (dirty ? ' · ' + T.unsaved : ''));
  }

  /* ---------- 글자 입력 반영 ---------- */
  var pending = new Set(), timer = 0, composing = false, lastShift = false;
  function noteInput() {
    var c = caretPos();
    if (c) pending.add(c.pel.dataset.k);
    clearTimeout(timer);
    timer = setTimeout(function () { if (!composing) commit(true); }, 450);
  }
  function commit(rerender) {
    clearTimeout(timer);
    var changed = false, cur = caretPos(), sel = getSelection();
    var collapsed = sel.rangeCount && sel.getRangeAt(0).collapsed;
    pending.forEach(function (k) {
      var p = REG.get(+k), pel = docEl.querySelector('p[data-k="' + k + '"]');
      if (!p || !pel) return;
      if (setPText(p, domText(pel))) {
        changed = true;
        if (rerender && collapsed) {
          var keep = cur && cur.pel === pel ? cur.k : -1;
          fillP(pel, p);
          if (keep >= 0) select(p, keep);
        }
      }
    });
    pending.clear();
    if (changed) pushUndo();
    return changed;
  }
  function flush() { if (pending.size) commit(false); }
  function done(rootDom, p, k, p2, k2) {
    rerenderRoot(rootDom);
    select(p, k, p2, k2);
    pushUndo();
  }
  function cleanText(t) { return String(t || '').replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, ''); }

  /* 선택 영역을 지우고 그 자리(문단, 글자 위치)를 돌려준다 */
  function removeSel(ri) {
    var pa = xmlOf(ri.a.pel), pb = xmlOf(ri.b.pel);
    if (pa === pb) { if (ri.b.k > ri.a.k) { delText(pa, ri.a.k, ri.b.k); dirtyP(pa); } }
    else deleteAcross(pa, ri.a.k, pb, ri.b.k);
    return { p: pa, k: ri.a.k };
  }
  function opInsert(text) {
    if (mode !== 'edit') return;
    flush();
    var ri = curRange();
    if (!ri) return;
    var root = ri.a.pel.parentNode;
    var at = ri.collapsed ? { p: xmlOf(ri.a.pel), k: ri.a.k } : removeSel(ri);
    var lines = cleanText(text).split('\n');
    var p = at.p, k = at.k;
    insText(p, k, lines[0]); k += lines[0].length;
    for (var i = 1; i < lines.length; i++) {
      p = splitP(p, k);
      insText(p, 0, lines[i]); k = lines[i].length;
    }
    dirtyP(p); dirtyP(at.p);
    done(root, p, k);
  }
  function opStruct(kind) {
    if (mode !== 'edit') return;
    flush();
    var ri = curRange();
    if (!ri) return;
    var root = ri.a.pel.parentNode;
    var at = ri.collapsed ? { p: xmlOf(ri.a.pel), k: ri.a.k } : removeSel(ri);
    if (kind === 'split') { var np = splitP(at.p, at.k); done(root, np, 0); }
    else { insText(at.p, at.k, kind === 'br' ? '\n' : '\t'); dirtyP(at.p); done(root, at.p, at.k + 1); }
  }
  function opDeleteSel(ri) {
    flush();
    var root = ri.a.pel.parentNode, at = removeSel(ri);
    done(root, at.p, at.k);
  }
  function prevP(p) { var n = p.previousSibling; while (n && !(n.nodeType === 1 && local(n) === 'p')) n = n.previousSibling; return n; }
  function nextP(p) { var n = p.nextSibling; while (n && !(n.nodeType === 1 && local(n) === 'p')) n = n.nextSibling; return n; }
  function nearestEditable(p, back) {
    for (var n = back ? prevP(p) : nextP(p); n; n = back ? prevP(n) : nextP(n)) if (isEditable(n)) return n;
    return null;
  }
  function opMerge(pel, back) {
    flush();
    var p = xmlOf(pel), root = pel.parentNode, k;
    var other = back ? prevP(p) : nextP(p);
    if (!other) return;
    var first = back ? other : p, second = back ? p : other;
    if (hasSecPr(second)) return;
    if (isEditable(first) && isEditable(second)) {
      k = ptext(first).length;
      mergeP(first, second);
      done(root, first, k);
      return;
    }
    /* 표만 든 문단과 닿은 빈 문단은 지운다(표는 건드리지 않음) */
    var empty = p;
    if (!ptext(empty).length && !parts(empty).length && !hasSecPr(empty) && kids(empty.parentNode, 'p').length > 1) {
      var land = nearestEditable(empty, back) || nearestEditable(empty, !back);
      touch(empty);
      empty.parentNode.removeChild(empty);
      rerenderRoot(root);
      if (land) select(land, back ? ptext(land).length : 0);
      pushUndo();
    }
  }

  /* ---------- 서식 ---------- */
  var SIZES = [6, 7, 8, 9, 10, 10.5, 11, 12, 13, 14, 15, 16, 18, 20, 22, 24, 26, 28, 32, 36, 40, 48, 54, 60, 72];
  function splitRunAt(p, k) {
    k = safeK(ptext(p), k);
    boundary(p, k);
    var ss = segs(p), s = null, i;
    for (i = 0; i < ss.length; i++) if (ss[i].st === k && ss[i].text) { s = ss[i]; break; }
    if (!s) return;
    if (!ss.some(function (x) { return x.run === s.run && x.st < k && x.text; })) return;
    var run = s.run, t = s.t, nr = shallow(run), nt = shallow(t);
    nr.appendChild(nt);
    var n = s.node;
    while (n) { var nx = n.nextSibling; nt.appendChild(n); n = nx; }
    var c = t.nextSibling;
    while (c) { var nx2 = c.nextSibling; nr.appendChild(c); c = nx2; }
    run.parentNode.insertBefore(nr, run.nextSibling);
  }
  function runsIn(p, from, to) {
    var m = new Map();
    segs(p).forEach(function (s) {
      if (!s.text) return;
      var inside = s.st >= from && s.en <= to;
      m.set(s.run, m.has(s.run) ? (m.get(s.run) && inside) : inside);
    });
    var out = [];
    m.forEach(function (v, r) { if (v) out.push(r); });
    return out;
  }
  function applyFmt(kind, val) {
    if (mode !== 'edit') return;
    flush();
    var ri = curRange();
    if (!ri) return;
    var root = ri.a.pel.parentNode;
    var pa = xmlOf(ri.a.pel), pb = xmlOf(ri.b.pel);
    var targets = [];
    if (ri.collapsed) targets.push({ p: pa, whole: true });
    else {
      var ps = editPs(root), on = false;
      ps.forEach(function (pel) {
        if (pel === ri.a.pel) on = true;
        if (!on) return;
        var p = xmlOf(pel), len = domText(pel).length;
        var from = pel === ri.a.pel ? ri.a.k : 0, to = pel === ri.b.pel ? ri.b.k : len;
        if (to > from || len === 0) targets.push({ p: p, from: from, to: to, whole: from === 0 && to >= len });
        if (pel === ri.b.pel) on = false;
      });
    }
    if (!targets.length) return;
    if (/^align/.test(kind)) {
      targets.forEach(function (t) {
        t.p.setAttribute('paraPrIDRef', derivedParaPr(t.p.getAttribute('paraPrIDRef') || '0', val));
        dirtyP(t.p);
      });
    } else {
      var runs = [];
      targets.forEach(function (t) {
        var rs;
        if (t.whole) rs = kids(t.p, 'run').filter(function (r) { return !kids(r).some(function (c) { return OBJ[local(c)]; }) || kid(r, 't'); });
        else { splitRunAt(t.p, t.from); splitRunAt(t.p, t.to); rs = runsIn(t.p, t.from, t.to); }
        rs.forEach(function (r) { runs.push({ r: r, p: t.p }); });
      });
      if (!runs.length) return;
      var key = kind, value = val;
      var info0 = cpInfo(runs[0].r.getAttribute('charPrIDRef') || '0');
      if (kind === 'bold' || kind === 'italic' || kind === 'underline' || kind === 'strike') {
        value = !runs.every(function (x) { return cpInfo(x.r.getAttribute('charPrIDRef') || '0')[kind]; });
      } else if (kind === 'bigger' || kind === 'smaller') {
        key = 'size';
        var cur = info0.size, i;
        if (kind === 'bigger') { value = SIZES[SIZES.length - 1]; for (i = 0; i < SIZES.length; i++) if (SIZES[i] > cur + 0.01) { value = SIZES[i]; break; } }
        else { value = SIZES[0]; for (i = SIZES.length - 1; i >= 0; i--) if (SIZES[i] < cur - 0.01) { value = SIZES[i]; break; } }
      }
      runs.forEach(function (x) {
        x.r.setAttribute('charPrIDRef', derivedCharPr(x.r.getAttribute('charPrIDRef') || '0', key, value));
        dirtyP(x.p);
      });
    }
    HX.cssCache = {};
    rerenderRoot(root);
    if (ri.collapsed) select(pa, ri.a.k);
    else select(pa, ri.a.k, pb, ri.b.k);
    pushUndo();
    refreshTools();
  }
  function refreshTools() {
    if (mode !== 'edit' || !HX) return;
    var c = caretPos();
    var on = { B: false, I: false, U: false, S: false }, align = '';
    if (c) {
      var p = xmlOf(c.pel);
      if (p) {
        var ss = segs(p), run = null;
        for (var i = 0; i < ss.length; i++) { if (ss[i].text && ss[i].st < c.k && c.k <= ss[i].en) { run = ss[i].run; break; } }
        if (!run) run = (ss[0] && ss[0].run) || kids(p, 'run')[0];
        if (run) {
          var ci = cpInfo(run.getAttribute('charPrIDRef') || '0');
          on = { B: ci.bold, I: ci.italic, U: ci.underline, S: ci.strike };
          $('inColor').value = /^#[0-9a-f]{6}$/i.test(ci.color) ? ci.color : '#000000';
        }
        align = ppInfo(p.getAttribute('paraPrIDRef') || '0').align;
      }
    }
    ['B', 'I', 'U', 'S'].forEach(function (x) { $('btn' + x).classList.toggle('on', on[x]); });
    $('btnAL').classList.toggle('on', align === 'LEFT');
    $('btnAC').classList.toggle('on', align === 'CENTER');
    $('btnAR').classList.toggle('on', align === 'RIGHT');
    $('btnAJ').classList.toggle('on', align === 'JUSTIFY' || align === 'DISTRIBUTE');
  }

  /* ---------- 입력 이벤트 ---------- */
  docEl.addEventListener('keydown', function (e) {
    if (mode !== 'edit') return;
    lastShift = e.shiftKey;
    var mod = e.ctrlKey || e.metaKey;
    if (mod && !e.altKey) {
      var kk = (e.key || '').toLowerCase();
      if (kk === 'z') { e.preventDefault(); if (e.shiftKey) redo(); else undo(); return; }
      if (kk === 'y') { e.preventDefault(); redo(); return; }
      if (kk === 'b') { e.preventDefault(); applyFmt('bold'); return; }
      if (kk === 'i') { e.preventDefault(); applyFmt('italic'); return; }
      if (kk === 'u') { e.preventDefault(); applyFmt('underline'); return; }
    }
    if (e.isComposing || e.keyCode === 229) return;
    if (e.key === 'Enter') { e.preventDefault(); opStruct(e.shiftKey ? 'br' : 'split'); return; }
    if (e.key === 'Tab') { e.preventDefault(); opStruct('tab'); return; }
    if (e.key === 'Backspace' || e.key === 'Delete') {
      if (handleDelete(e.key === 'Backspace')) e.preventDefault();
    }
  });
  /* 문단 경계를 넘는 지우기만 직접 처리, 문단 안은 브라우저에 맡긴다 */
  function handleDelete(back, targetRange) {
    var ri = curRange();
    if (!ri) return false;
    if (!ri.collapsed) {
      if (ri.simple) return false;
      opDeleteSel(ri); return true;
    }
    var len = domText(ri.a.pel).length;
    if (back && ri.a.k === 0) { opMerge(ri.a.pel, true); return true; }
    if (!back && ri.a.k >= len) { opMerge(ri.a.pel, false); return true; }
    if (targetRange) {
      var ti = rangeInfo(targetRange);
      if (!ti) return true;   /* 문단 밖으로 번지는 지우기는 막는다 */
      if (!ti.simple) { opDeleteSel(ti); return true; }
    }
    return false;
  }
  docEl.addEventListener('beforeinput', function (e) {
    if (mode !== 'edit') return;
    var t = e.inputType || '';
    if (t === 'historyUndo') { e.preventDefault(); undo(); return; }
    if (t === 'historyRedo') { e.preventDefault(); redo(); return; }
    if (t.indexOf('format') === 0) {
      e.preventDefault();
      var m = { formatBold: 'bold', formatItalic: 'italic', formatUnderline: 'underline', formatStrikeThrough: 'strike' }[t];
      if (m) applyFmt(m);
      return;
    }
    if (t === 'insertParagraph' || t === 'insertLineBreak') {
      e.preventDefault();
      var kind = (t === 'insertLineBreak' && lastShift) ? 'br' : 'split';
      setTimeout(function () { opStruct(kind); }, 0);
      return;
    }
    if (t === 'insertFromPaste' || t === 'insertFromPasteAsQuotation') {
      e.preventDefault();
      var txt = e.dataTransfer ? e.dataTransfer.getData('text/plain') : (e.data || '');
      if (txt) opInsert(txt);
      return;
    }
    if (t === 'insertFromDrop' || t === 'deleteByDrag' || t === 'insertFromYank' || t === 'insertLink' ||
        t === 'insertOrderedList' || t === 'insertUnorderedList' || t === 'insertHorizontalRule' ||
        t === 'formatIndent' || t === 'formatOutdent') { e.preventDefault(); return; }
    if (t.indexOf('delete') === 0) {
      var tr = e.getTargetRanges ? e.getTargetRanges()[0] : null;
      if (t === 'deleteByCut') {
        var ri = curRange();
        if (ri && !ri.collapsed && !ri.simple) { e.preventDefault(); opDeleteSel(ri); }
        return;
      }
      var back = /Backward/.test(t);
      if (handleDelete(back, tr)) e.preventDefault();
      return;
    }
    if (t === 'insertText' || t === 'insertReplacementText') {
      var r2 = curRange();
      if (!r2) { e.preventDefault(); return; }
      if (!r2.collapsed && !r2.simple) {
        e.preventDefault();
        var d = e.data || (e.dataTransfer && e.dataTransfer.getData('text/plain')) || '';
        opInsert(d);
      }
    }
  });
  docEl.addEventListener('input', function () { if (mode === 'edit') noteInput(); });
  docEl.addEventListener('compositionstart', function () {
    if (mode !== 'edit') return;
    var ri = curRange();
    if (ri && !ri.collapsed && !ri.simple) opDeleteSel(ri);
    composing = true;
  });
  docEl.addEventListener('compositionend', function () {
    composing = false;
    if (mode === 'edit') noteInput();
  });
  docEl.addEventListener('paste', function (e) {
    if (mode !== 'edit') return;
    e.preventDefault();
    var txt = e.clipboardData ? e.clipboardData.getData('text/plain') : '';
    if (txt) opInsert(txt);
  });
  docEl.addEventListener('cut', function (e) {
    if (mode !== 'edit') return;
    var ri = curRange();
    if (!ri || ri.collapsed || ri.simple) return;
    e.preventDefault();
    if (e.clipboardData) e.clipboardData.setData('text/plain', getSelection().toString());
    opDeleteSel(ri);
  });
  docEl.addEventListener('dragstart', function (e) { if (mode === 'edit') e.preventDefault(); });
  docEl.addEventListener('drop', function (e) {
    if (mode !== 'edit') return;
    if (!e.dataTransfer || !e.dataTransfer.files || !e.dataTransfer.files.length) e.preventDefault();
  });
  docEl.addEventListener('focusout', function () { if (mode === 'edit' && !composing) commit(false); });
  var toolRaf = 0;
  document.addEventListener('selectionchange', function () {
    if (mode !== 'edit' || toolRaf) return;
    toolRaf = requestAnimationFrame(function () { toolRaf = 0; refreshTools(); });
  });

  /* ================= 읽기 전용(.hwp) 화면 ================= */
  function renderView(sections) {
    docEl.textContent = '';
    $('paper').style.width = ''; $('paper').style.padding = ''; docEl.style.width = '';
    var paraCount = 0;
    sections.forEach(function (sec, si) {
      if (sections.length > 1) {
        var h = document.createElement('h2');
        h.className = 'sec'; h.textContent = 'Section ' + (si + 1);
        docEl.appendChild(h);
      }
      sec.blocks.forEach(function (b) {
        var p = document.createElement('p');
        p.textContent = b.text;
        docEl.appendChild(p);
        paraCount++;
      });
    });
    setText('info', T.info(paraCount, sections.length));
    return paraCount;
  }
  function viewText() {
    return Array.prototype.map.call(docEl.children, function (el) { return el.tagName === 'P' ? el.textContent : ''; })
      .filter(function (x, i, a) { return true; }).join('\n');
  }

  /* ================= 열기·저장 ================= */
  function setMode(m) {
    mode = m;
    document.body.classList.toggle('mode-edit', m === 'edit');
    document.body.classList.toggle('mode-view', m === 'view');
    $('paper').classList.toggle('on', !!m);
    $('drop').style.display = m ? 'none' : '';
    $('limits').style.display = m ? 'block' : 'none';
    setText('limits', 'ℹ️ ' + (m === 'view' ? T.limitsView : T.limitsEdit));
    ['btnCopy', 'btnTxt', 'btnPrint'].forEach(function (id) { $(id).disabled = !m; });
    $('btnSave').disabled = m !== 'edit';
    setText('fname', docName);
  }
  function okToLeave() { return !(mode === 'edit' && dirty) || confirm(T.leave); }
  async function openHwpx(bytes, name, keepDirty) {
    closeHwpx();
    HX = await loadHwpx(bytes);
    buildHeaderIndex();
    docName = name;
    UNDO = []; UI = -1; pending.clear();
    setMode('edit');
    renderAll();
    pushUndo(true);
    setDirty(!!keepDirty);
    var first = docEl.querySelector('.secroot > p[data-k]');
    if (first) select(xmlOf(first), 0);
    $('stage').scrollTop = 0;
    return docEl.querySelectorAll('p[data-k]').length;
  }
  function sniff(bytes) {
    if (bytes[0] === 0x50 && bytes[1] === 0x4B) return 'zip';
    if (bytes[0] === 0xD0 && bytes[1] === 0xCF && bytes[2] === 0x11 && bytes[3] === 0xE0) return 'cfb';
    return '';
  }
  async function openBytes(bytes, name) {
    var kind = sniff(bytes);
    if (kind === 'zip') return openHwpx(bytes, name);
    if (kind === 'cfb') {
      closeHwpx();
      viewSections = readHwp5(bytes);
      docName = name;
      setMode('view');
      dirty = false;
      return renderView(viewSections);
    }
    throw new Error('NOHWP');
  }
  async function openFile(file) {
    if (!okToLeave()) return;
    busy(true, T.working);
    try {
      var n = await openBytes(new Uint8Array(await file.arrayBuffer()), file.name);
      if (!n && mode === 'view') alert(T.emptyDoc);
    } catch (e) {
      var m = String(e && e.message || e);
      alert(m === 'ENCRYPTED' ? T.encrypted : (m === 'NOHWP' ? T.bad : T.bad + '\n' + m));
    } finally { busy(false); }
  }
  async function blankBytes() {
    return new Uint8Array(await (await fetch('blank.hwpx', { cache: 'no-cache' })).arrayBuffer());
  }
  async function newDoc() {
    if (!okToLeave()) return;
    busy(true, T.working);
    try { await openHwpx(await blankBytes(), T.untitled + '.hwpx'); }
    catch (e) { alert(String(e && e.message || e)); }
    finally { busy(false); }
  }
  /* .hwp 의 글자만 새 .hwpx 로(서식·표·그림은 옮기지 않음) */
  async function convertView(skipAsk) {
    if (mode !== 'view' || !viewSections) return;
    if (!skipAsk && !confirm(T.convertAsk)) return;
    busy(true, T.working);
    try {
      var texts = [];
      viewSections.forEach(function (s) { s.blocks.forEach(function (b) { texts.push(cleanText(b.text).replace(/\n+$/, '')); }); });
      var name = docName.replace(/\.[^.]+$/, '') + '.hwpx';
      await openHwpx(await blankBytes(), name, true);
      var root = HX.secDocs[0].documentElement, first = kids(root, 'p')[0];
      texts.forEach(function (t, i) {
        var p = first;
        if (i > 0) {
          p = newPara(first);
          var r = mk(first, 'run'); r.setAttribute('charPrIDRef', '0');
          p.appendChild(r);
          root.appendChild(p);
        }
        insText(p, 0, t);
        dirtyP(p);
      });
      renderAll();
      UNDO = []; UI = -1; pushUndo(true); setDirty(true);
    } catch (e) { alert(String(e && e.message || e)); }
    finally { busy(false); }
  }
  function outName() {
    var b = (docName || T.untitled).replace(/\.[^.]+$/, '');
    return b + '.hwpx';
  }
  async function save() {
    if (mode !== 'edit' || !HX) return;
    flush();
    busy(true, '…');
    try {
      var bytes = await buildHwpx();
      download(new Blob([bytes], { type: 'application/hwp+zip' }), outName());
      setDirty(false);
      setText('info', $('info').textContent + ' · ' + T.savedOk);
    } catch (e) { alert(String(e && e.message || e)); }
    finally { busy(false); }
  }
  function allText() { return mode === 'edit' ? (flush(), docText()) : viewText(); }

  /* ---------- 단추 ---------- */
  function noSteal(id) { $(id).addEventListener('mousedown', function (e) { e.preventDefault(); }); }
  ['btnUndo', 'btnRedo', 'btnB', 'btnI', 'btnU', 'btnS', 'btnSmaller', 'btnBigger', 'btnAL', 'btnAC', 'btnAR', 'btnAJ'].forEach(noSteal);
  $('btnOpen').onclick = function () { $('fileInput').click(); };
  $('btnNew').onclick = newDoc;
  $('btnSave').onclick = save;
  $('btnConvert').onclick = function () { convertView(false); };
  $('fileInput').onchange = function (e) {
    var f = e.target.files[0];
    e.target.value = '';
    if (f) openFile(f);
  };
  $('btnUndo').onclick = undo;
  $('btnRedo').onclick = redo;
  $('btnB').onclick = function () { applyFmt('bold'); };
  $('btnI').onclick = function () { applyFmt('italic'); };
  $('btnU').onclick = function () { applyFmt('underline'); };
  $('btnS').onclick = function () { applyFmt('strike'); };
  $('btnSmaller').onclick = function () { applyFmt('smaller'); };
  $('btnBigger').onclick = function () { applyFmt('bigger'); };
  $('btnAL').onclick = function () { applyFmt('align', 'LEFT'); };
  $('btnAC').onclick = function () { applyFmt('align', 'CENTER'); };
  $('btnAR').onclick = function () { applyFmt('align', 'RIGHT'); };
  $('btnAJ').onclick = function () { applyFmt('align', 'JUSTIFY'); };
  /* 색 고르기 창이 열리면 선택이 풀리므로 미리 잡아 두었다가 되살린다 */
  var savedRange = null;
  $('inColor').addEventListener('pointerdown', function () {
    var s = getSelection();
    savedRange = s.rangeCount && docEl.contains(s.getRangeAt(0).startContainer) ? s.getRangeAt(0).cloneRange() : null;
  });
  $('inColor').addEventListener('change', function (e) {
    if (savedRange) { var s = getSelection(); s.removeAllRanges(); s.addRange(savedRange); }
    applyFmt('color', e.target.value.toUpperCase());
  });
  $('btnCopy').onclick = async function () {
    try { await navigator.clipboard.writeText(allText()); alert(T.copied); }
    catch (err) { alert(String(err && err.message || err)); }
  };
  $('btnTxt').onclick = function () {
    var name = (docName || 'document').replace(/\.[^.]+$/, '') || 'document';
    download(new Blob([allText()], { type: 'text/plain;charset=utf-8' }), name + '.txt');
  };
  $('btnPrint').onclick = function () { flush(); window.print(); };
  window.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && !e.altKey && (e.key || '').toLowerCase() === 's' && mode === 'edit') { e.preventDefault(); save(); }
  });
  window.addEventListener('beforeunload', function (e) {
    if (mode === 'edit' && dirty) { e.preventDefault(); e.returnValue = ''; }
  });

  /* ---------- 파일 끌어 놓기 ---------- */
  ['dragenter', 'dragover'].forEach(function (ev) {
    window.addEventListener(ev, function (e) {
      if (!e.dataTransfer || !e.dataTransfer.types || Array.prototype.indexOf.call(e.dataTransfer.types, 'Files') < 0) return;
      e.preventDefault(); document.body.classList.add('dragging');
    });
  });
  ['dragleave', 'drop'].forEach(function (ev) {
    window.addEventListener(ev, function (e) {
      if (ev === 'dragleave' && e.relatedTarget) return;
      document.body.classList.remove('dragging');
    });
  });
  window.addEventListener('drop', function (e) {
    if (!e.dataTransfer || !e.dataTransfer.files || !e.dataTransfer.files.length) return;
    e.preventDefault();
    openFile(e.dataTransfer.files[0]);
  });
  setMode('');
  $('btnSave').disabled = true;
  updUndo();

  /* 자동 검증용 훅. 실제 사용에는 영향이 없다. */
  window.__hwpapp = {
    openUrl: async function (url) {
      var bytes = new Uint8Array(await (await fetch(url)).arrayBuffer());
      var name = decodeURIComponent(url.split('/').pop());
      var n = await openBytes(bytes, name);
      return { mode: mode, paras: n, text: allText() };
    },
    openBytes: function (u8, name) { return openBytes(u8, name || 'x.hwpx'); },
    newDoc: async function () { await openHwpx(await blankBytes(), 'new.hwpx'); return allText(); },
    convert: async function () { await convertView(true); return allText(); },
    text: allText,
    build: async function () { flush(); return buildHwpx(); },
    paras: function () { return Array.prototype.map.call(docEl.querySelectorAll('p[data-k]'), function (p) { return domText(p); }); },
    caret: function (i, k) { var pel = docEl.querySelectorAll('p[data-k]')[i]; select(xmlOf(pel), k); },
    selectRange: function (i, k, j, l) {
      var ps = docEl.querySelectorAll('p[data-k]');
      select(xmlOf(ps[i]), k, xmlOf(ps[j]), l);
    },
    fmt: applyFmt, undo: undo, redo: redo, flush: flush,
    state: function () { return { mode: mode, dirty: dirty, undo: UI, undoLen: UNDO.length, touched: HX ? Object.keys(HX.touched) : [] }; },
    xml: function (i) { return HX ? (i === 'all' ? HX.secDocs.map(ser).join('') : ser(HX.secDocs[i || 0])) : ''; },
    header: function () { return HX && HX.header ? ser(HX.header) : ''; }
  };
})();
