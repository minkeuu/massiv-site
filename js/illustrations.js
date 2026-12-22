// Оригинальные линейные иллюстрации каталога «МАССИВ».
// Стоковые фото не использовались: источники фотографий недоступны из среды.
// Единая система: фронтальная перспектива, контур тушью, тона пород из WOODS.
(function (global) {
  const INK = '#241B12';
  const S = 'stroke="' + INK + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
  const shadow = '<ellipse cx="200" cy="291" rx="132" ry="11" fill="rgba(36,27,18,0.08)"/>';

  function svg(inner) {
    return '<svg viewBox="0 0 400 320" role="img" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">' + shadow + inner + '</svg>';
  }

  const parts = {
    table: (w) => svg(
      '<rect x="128" y="146" width="16" height="126" rx="4" fill="' + w.dark + '" ' + S + '/>' +
      '<rect x="256" y="146" width="16" height="126" rx="4" fill="' + w.dark + '" ' + S + '/>' +
      '<path d="M92 152 L114 152 L109 286 L97 286 Z" fill="' + w.face + '" ' + S + '/>' +
      '<path d="M286 152 L308 152 L303 286 L291 286 Z" fill="' + w.face + '" ' + S + '/>' +
      '<rect x="84" y="138" width="232" height="18" fill="' + w.face + '" ' + S + '/>' +
      '<rect x="56" y="114" width="288" height="22" rx="8" fill="' + w.top + '" ' + S + '/>' +
      '<rect x="60" y="130" width="280" height="12" rx="5" fill="' + w.face + '" ' + S + '/>'
    ),
    coffee: (w) => svg(
      '<path d="M120 162 L138 162 L118 284 L102 284 Z" fill="' + w.face + '" ' + S + '/>' +
      '<path d="M262 162 L280 162 L298 284 L282 284 Z" fill="' + w.face + '" ' + S + '/>' +
      '<path d="M191 168 L209 168 L207 284 L193 284 Z" fill="' + w.dark + '" ' + S + '/>' +
      '<ellipse cx="200" cy="152" rx="132" ry="26" fill="' + w.face + '" ' + S + '/>' +
      '<ellipse cx="200" cy="140" rx="132" ry="26" fill="' + w.top + '" ' + S + '/>' +
      '<path d="M112 136 Q200 122 288 136" fill="none" stroke="' + w.dark + '" stroke-width="3" opacity="0.55"/>'
    ),
    chair: (w) => svg(
      '<rect x="136" y="56" width="14" height="140" rx="7" fill="' + w.face + '" ' + S + '/>' +
      '<rect x="250" y="56" width="14" height="140" rx="7" fill="' + w.face + '" ' + S + '/>' +
      '<rect x="148" y="78" width="104" height="12" rx="5" fill="' + w.top + '" ' + S + '/>' +
      '<rect x="148" y="106" width="104" height="12" rx="5" fill="' + w.top + '" ' + S + '/>' +
      '<rect x="148" y="134" width="104" height="12" rx="5" fill="' + w.top + '" ' + S + '/>' +
      '<rect x="132" y="50" width="136" height="16" rx="8" fill="' + w.top + '" ' + S + '/>' +
      '<path d="M150 206 L166 206 L176 284 L160 284 Z" fill="' + w.dark + '" ' + S + '/>' +
      '<path d="M234 206 L250 206 L240 284 L224 284 Z" fill="' + w.dark + '" ' + S + '/>' +
      '<rect x="120" y="186" width="160" height="16" rx="6" fill="' + w.top + '" ' + S + '/>' +
      '<rect x="124" y="198" width="152" height="12" rx="5" fill="' + w.face + '" ' + S + '/>' +
      '<rect x="132" y="206" width="15" height="78" rx="4" fill="' + w.face + '" ' + S + '/>' +
      '<rect x="253" y="206" width="15" height="78" rx="4" fill="' + w.face + '" ' + S + '/>'
    ),
    armchair: (w) => svg(
      '<path d="M138 238 L120 288" stroke="' + w.dark + '" stroke-width="11" stroke-linecap="round" fill="none"/>' +
      '<path d="M262 238 L280 288" stroke="' + w.dark + '" stroke-width="11" stroke-linecap="round" fill="none"/>' +
      '<path d="M170 240 L162 288" stroke="' + w.dark + '" stroke-width="11" stroke-linecap="round" fill="none"/>' +
      '<path d="M230 240 L238 288" stroke="' + w.dark + '" stroke-width="11" stroke-linecap="round" fill="none"/>' +
      '<rect x="116" y="64" width="168" height="132" rx="52" fill="' + w.face + '" ' + S + '/>' +
      '<rect x="132" y="80" width="136" height="104" rx="40" fill="' + w.top + '" ' + S + '/>' +
      '<rect x="98" y="140" width="38" height="92" rx="19" fill="' + w.face + '" ' + S + '/>' +
      '<rect x="264" y="140" width="38" height="92" rx="19" fill="' + w.face + '" ' + S + '/>' +
      '<rect x="124" y="196" width="152" height="46" rx="18" fill="#EFE5CF" ' + S + '/>'
    ),
    sideboard: (w) => svg(
      '<path d="M78 230 L94 230 L88 284 L74 284 Z" fill="' + w.dark + '" ' + S + '/>' +
      '<path d="M306 230 L322 230 L326 284 L312 284 Z" fill="' + w.dark + '" ' + S + '/>' +
      '<path d="M136 230 L150 230 L146 284 L134 284 Z" fill="' + w.face + '" ' + S + '/>' +
      '<path d="M250 230 L264 230 L266 284 L254 284 Z" fill="' + w.face + '" ' + S + '/>' +
      '<rect x="56" y="126" width="288" height="106" rx="10" fill="' + w.face + '" ' + S + '/>' +
      '<rect x="72" y="140" width="124" height="78" rx="6" fill="' + w.top + '" ' + S + '/>' +
      '<rect x="204" y="140" width="124" height="78" rx="6" fill="' + w.top + '" ' + S + '/>' +
      '<circle cx="184" cy="179" r="5.5" fill="' + INK + '"/>' +
      '<circle cx="216" cy="179" r="5.5" fill="' + INK + '"/>' +
      '<rect x="44" y="108" width="312" height="18" rx="7" fill="' + w.top + '" ' + S + '/>'
    ),
    shelf: (w) => svg(
      '<rect x="64" y="96" width="160" height="14" rx="5" fill="' + w.top + '" ' + S + '/>' +
      '<path d="M84 110 L84 130 L104 110 Z" fill="' + w.dark + '" ' + S + '/>' +
      '<path d="M204 110 L204 130 L184 110 Z" fill="' + w.dark + '" ' + S + '/>' +
      '<rect x="92" y="70" width="11" height="26" rx="2" fill="#8A5A3B" stroke="' + INK + '" stroke-width="3"/>' +
      '<rect x="105" y="64" width="11" height="32" rx="2" fill="#5F6B54" stroke="' + INK + '" stroke-width="3"/>' +
      '<rect x="176" y="168" width="160" height="14" rx="5" fill="' + w.top + '" ' + S + '/>' +
      '<path d="M200 182 L200 202 L220 182 Z" fill="' + w.dark + '" ' + S + '/>' +
      '<path d="M312 182 L312 202 L292 182 Z" fill="' + w.dark + '" ' + S + '/>' +
      '<path d="M254 140 Q260 116 278 108" fill="none" stroke="' + INK + '" stroke-width="3"/>' +
      '<ellipse cx="281" cy="106" rx="8" ry="4.5" fill="#5F6B54" stroke="' + INK + '" stroke-width="3" transform="rotate(-28 281 106)"/>' +
      '<path d="M244 168 C238 150 246 140 254 140 C262 140 270 150 264 168 Z" fill="#B4552F" ' + S + '/>' +
      '<rect x="104" y="240" width="140" height="14" rx="5" fill="' + w.top + '" ' + S + '/>' +
      '<path d="M124 254 L124 274 L144 254 Z" fill="' + w.dark + '" ' + S + '/>' +
      '<path d="M224 254 L224 274 L204 254 Z" fill="' + w.dark + '" ' + S + '/>'
    ),
    bed: (w) => svg(
      '<rect x="56" y="72" width="288" height="96" rx="14" fill="' + w.top + '" ' + S + '/>' +
      '<path d="M104 82 V158 M152 82 V158 M200 82 V158 M248 82 V158 M296 82 V158" stroke="' + w.dark + '" stroke-width="3" opacity="0.55" fill="none"/>' +
      '<rect x="68" y="168" width="264" height="38" rx="10" fill="#EFE5CF" ' + S + '/>' +
      '<rect x="84" y="150" width="92" height="30" rx="13" fill="#F7F1E2" ' + S + '/>' +
      '<rect x="196" y="168" width="112" height="38" rx="10" fill="#9A4E2E" ' + S + '/>' +
      '<rect x="60" y="206" width="280" height="14" rx="5" fill="' + w.face + '" ' + S + '/>' +
      '<rect x="74" y="220" width="16" height="52" rx="4" fill="' + w.dark + '" ' + S + '/>' +
      '<rect x="310" y="220" width="16" height="52" rx="4" fill="' + w.dark + '" ' + S + '/>'
    ),
    bench: (w) => svg(
      '<path d="M96 194 L138 194 L130 284 L104 284 Z" fill="' + w.face + '" ' + S + '/>' +
      '<path d="M262 194 L304 194 L296 284 L270 284 Z" fill="' + w.face + '" ' + S + '/>' +
      '<rect x="52" y="166" width="296" height="30" rx="13" fill="' + w.top + '" ' + S + '/>' +
      '<ellipse cx="67" cy="181" rx="7" ry="11" fill="none" stroke="' + w.dark + '" stroke-width="3"/>' +
      '<ellipse cx="67" cy="181" rx="3" ry="5" fill="none" stroke="' + w.dark + '" stroke-width="3"/>' +
      '<path d="M92 176 Q200 170 308 176" fill="none" stroke="' + w.dark + '" stroke-width="3" opacity="0.5"/>'
    ),
    nightstand: (w) => svg(
      '<path d="M134 246 L148 246 L142 286 L128 286 Z" fill="' + w.face + '" ' + S + '/>' +
      '<path d="M252 246 L266 246 L272 286 L258 286 Z" fill="' + w.face + '" ' + S + '/>' +
      '<path d="M162 246 L174 246 L170 282 L160 282 Z" fill="' + w.dark + '" ' + S + '/>' +
      '<path d="M226 246 L238 246 L240 282 L230 282 Z" fill="' + w.dark + '" ' + S + '/>' +
      '<rect x="116" y="130" width="168" height="118" rx="10" fill="' + w.face + '" ' + S + '/>' +
      '<rect x="132" y="148" width="136" height="42" rx="6" fill="' + w.top + '" ' + S + '/>' +
      '<circle cx="200" cy="169" r="6" fill="' + INK + '"/>' +
      '<rect x="132" y="202" width="136" height="32" rx="6" fill="' + w.dark + '" ' + S + '/>' +
      '<rect x="106" y="114" width="188" height="18" rx="7" fill="' + w.top + '" ' + S + '/>'
    ),
    stool: (w) => svg(
      '<path d="M148 160 L164 160 L134 284 L118 284 Z" fill="' + w.face + '" ' + S + '/>' +
      '<path d="M236 160 L252 160 L282 284 L266 284 Z" fill="' + w.face + '" ' + S + '/>' +
      '<path d="M191 166 L209 166 L207 284 L193 284 Z" fill="' + w.dark + '" ' + S + '/>' +
      '<path d="M150 236 Q200 254 250 236" fill="none" stroke="' + w.dark + '" stroke-width="5"/>' +
      '<ellipse cx="200" cy="154" rx="84" ry="20" fill="' + w.face + '" ' + S + '/>' +
      '<ellipse cx="200" cy="142" rx="84" ry="20" fill="' + w.top + '" ' + S + '/>'
    ),
  };

  global.MASSIV = global.MASSIV || {};
  global.MASSIV.illustration = function (key, wood) {
    const w = wood || WOODS.oak;
    return (parts[key] || parts.table)(w);
  };
})(window);