/* Motor del prototipo de UXFlow AI.
   Convierte la plantilla (árbol en JSON) en elementos de Preact con los valores
   que devuelve renderVals(). Nodos: texto (string), hueco ({h} o {m}),
   elemento [etiqueta, atributos, hijos], condición ['?', hueco, hijos],
   repetición ['*', hueco, alias, hijos]. */
(function () {
  var h = preact.h, Fragment = preact.Fragment;
  var TEXTO = { text: 1, search: 1, url: 1, email: 1, tel: 1, password: 1, number: 1 };

  function buscar(ruta, ambito) {
    if (ruta === 'true') return true;
    if (ruta === 'false') return false;
    if (ruta === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(ruta)) return Number(ruta);
    var q = /^(['"])(.*)\1$/.exec(ruta);
    if (q) return q[2];
    var partes = ruta.split('.'), v = ambito[partes[0]];
    for (var i = 1; i < partes.length && v != null; i++) v = v[partes[i]];
    return v;
  }

  function valor(x, ambito) {
    if (typeof x !== 'object' || x === null) return x;
    if (x.h !== undefined) return buscar(x.h, ambito);
    return x.m.map(function (p) {
      if (typeof p === 'string') return p;
      var v = buscar(p.h, ambito);
      return v == null || v === false ? '' : String(v);
    }).join('');
  }

  function hijos(lista, ambito, salida) {
    for (var i = 0; i < lista.length; i++) nodo(lista[i], ambito, salida);
    return salida;
  }

  function nodo(n, ambito, salida) {
    if (typeof n === 'string') { salida.push(n); return; }
    if (!Array.isArray(n)) {
      var v = valor(n, ambito);
      if (v != null && v !== false && v !== true) salida.push(String(v));
      return;
    }
    if (n[0] === '?') {
      // Posición fija (null si no se cumple) para que los hermanos no se desplacen.
      salida.push(buscar(n[1].h, ambito) ? h(Fragment, null, hijos(n[2], ambito, [])) : null);
      return;
    }
    if (n[0] === '*') {
      var lista = buscar(n[1].h, ambito) || [], items = [], vistas = {};
      for (var i = 0; i < lista.length; i++) {
        var item = lista[i], sub = Object.create(ambito);
        sub[n[2]] = item; sub.$index = i;
        var clave = item && typeof item === 'object' ? (item.key != null ? item.key : item.id) : null;
        clave = clave != null && !vistas['k' + clave] ? 'k' + clave : '#' + i;
        vistas[clave] = 1;
        items.push(h(Fragment, { key: clave }, hijos(n[3], sub, [])));
      }
      salida.push(h(Fragment, null, items));
      return;
    }
    var tag = n[0], at = n[1], props = {};
    var tipo = tag === 'input' ? String(valor(at.type || 'text', ambito)).toLowerCase() : '';
    for (var k in at) {
      var v = valor(at[k], ambito), nombre = k;
      if (k.slice(0, 5) === 'hint-') continue;
      if (/^on[A-Z]/.test(k)) {
        nombre = 'on' + k.slice(2).toLowerCase();
        if (nombre === 'onchange' && (tag === 'textarea' || (tag === 'input' && TEXTO[tipo]))) nombre = 'oninput';
        if (typeof v !== 'function') continue;
      }
      props[nombre] = v;
    }
    salida.push(h(tag, props, hijos(n[2], ambito, [])));
  }

  window.DCLogic = class extends preact.Component {
    render() {
      var raiz = hijos(window.PLANTILLA, this.renderVals(), []);
      return raiz.length === 1 ? raiz[0] : h(Fragment, null, raiz);
    }
  };

  window.montarPrototipo = function (Componente, props, destino) {
    preact.render(h(Componente, props), destino);
  };
})();
