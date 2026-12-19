/* Human Using AI — tiny local runtime for the canvas pages (.dc.html).
   Renders <template id="dc-tpl"> with the page's Component class:
   {{a.b}} holes, <sc-for list as>, <sc-if value>, onClick/onSubmit/onChange,
   setState + componentDidMount. Updates the page in place, so animations,
   focus and typed text survive each re-render. */
(function () {
  'use strict';
  var HOLE = /\{\{([^}]*)\}\}/g;
  var ONLY = /^\s*\{\{([^}]*)\}\}\s*$/;
  var EVENTS = ['click', 'submit', 'change', 'input'];
  var comp, tpl, root, queued = false;

  function lookup(path, scope) {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    var v = scope, parts = path.split('.');
    for (var i = 0; i < parts.length; i++) {
      if (v == null) return undefined;
      v = v[parts[i]];
    }
    return v;
  }
  function interp(str, scope) {
    return str.replace(HOLE, function (_, p) {
      var v = lookup(p, scope);
      return v == null ? '' : String(v);
    });
  }

  function build(node, scope, out) {
    var kids = node.childNodes;
    for (var k = 0; k < kids.length; k++) {
      var ch = kids[k];
      if (ch.nodeType === 3) { out.appendChild(document.createTextNode(interp(ch.data, scope))); continue; }
      if (ch.nodeType !== 1) continue;
      var tag = ch.localName;
      if (tag === 'sc-for') {
        var m = ONLY.exec(ch.getAttribute('list') || '');
        var list = (m && lookup(m[1], scope)) || [];
        var as = ch.getAttribute('as') || 'item';
        for (var i = 0; i < list.length; i++) {
          var s = Object.create(scope); s[as] = list[i]; s.index = i;
          build(ch, s, out);
        }
        continue;
      }
      if (tag === 'sc-if') {
        var mv = ONLY.exec(ch.getAttribute('value') || '');
        if (mv && lookup(mv[1], scope)) build(ch, scope, out);
        continue;
      }
      var el = document.createElementNS(ch.namespaceURI, ch.localName);
      var attrs = ch.attributes;
      for (var a = 0; a < attrs.length; a++) {
        var name = attrs[a].name, val = attrs[a].value;
        if (name.indexOf('hint-') === 0) continue;
        var only = ONLY.exec(val);
        if (name.indexOf('on') === 0 && only) {
          var fn = lookup(only[1], scope);
          if (typeof fn === 'function') { el._dc = el._dc || {}; el._dc[name.slice(2)] = fn; }
          continue;
        }
        if (only) {
          var v = lookup(only[1], scope);
          if (v == null) continue;
          if (typeof v === 'boolean' && name.indexOf('aria-') !== 0 && name.indexOf('data-') !== 0) {
            if (v) el.setAttribute(name, '');
            continue;
          }
          el.setAttribute(name, String(v));
        } else {
          el.setAttribute(name, interp(val, scope));
        }
      }
      build(ch.localName === 'template' ? ch.content : ch, scope, el);
      out.appendChild(el);
    }
  }

  function same(o, n) {
    return o.nodeType === n.nodeType && (o.nodeType === 3 || o.nodeName === n.nodeName);
  }
  function patchNode(o, n) {
    if (o.nodeType === 3) { if (o.data !== n.data) o.data = n.data; return; }
    var na = n.attributes, i;
    for (i = 0; i < na.length; i++) {
      if (o.getAttribute(na[i].name) !== na[i].value) o.setAttribute(na[i].name, na[i].value);
    }
    var oa = Array.prototype.slice.call(o.attributes);
    for (i = 0; i < oa.length; i++) if (!n.hasAttribute(oa[i].name)) o.removeAttribute(oa[i].name);
    if (o.localName === 'input' && (o.type === 'radio' || o.type === 'checkbox')) o.checked = n.hasAttribute('checked');
    o._dc = n._dc;
    patchChildren(o, n);
  }
  function patchChildren(a, b) {
    var an = Array.prototype.slice.call(a.childNodes);
    var bn = Array.prototype.slice.call(b.childNodes);
    for (var i = 0; i < bn.length; i++) {
      var o = an[i], n = bn[i];
      if (!o) a.appendChild(n);
      else if (same(o, n)) patchNode(o, n);
      else a.replaceChild(n, o);
    }
    for (var j = bn.length; j < an.length; j++) a.removeChild(an[j]);
  }

  function render() {
    queued = false;
    var fresh = document.createElement('div');
    build(tpl.content, comp.renderVals() || {}, fresh);
    patchChildren(root, fresh);
  }

  function DCLogic() { this.state = {}; this.props = {}; }
  DCLogic.prototype.setState = function (p) {
    if (typeof p === 'function') p = p(this.state);
    this.state = Object.assign({}, this.state, p);
    if (!queued) { queued = true; requestAnimationFrame(render); }
  };
  DCLogic.prototype.renderVals = function () { return {}; };
  window.DCLogic = DCLogic;

  window.DC = {
    mount: function (Component) {
      tpl = document.getElementById('dc-tpl');
      root = document.getElementById('dc-root');
      comp = new (Component || DCLogic)();
      EVENTS.forEach(function (type) {
        root.addEventListener(type, function (e) {
          for (var el = e.target; el && el !== root; el = el.parentNode) {
            if (el._dc && el._dc[type]) { el._dc[type].call(comp, e); return; }
          }
        });
      });
      render();
      if (comp.componentDidMount) comp.componentDidMount();
      window.addEventListener('pagehide', function () { if (comp.componentWillUnmount) comp.componentWillUnmount(); });
    }
  };
})();
