var D, Qa, le, Vt, nt, er, Qe, tr, Yt, $t, ar, ut = Symbol.for("pv"), it = {}, st = [], An = /^m(i|n|o|s|text|space)$/, ht = Array.isArray, mt = st.slice, ce = Object.assign;
function fe(e) {
  e && e.parentNode && e.remove();
}
function Ae(e, t, a) {
  var n, i, s, o = {}, l = arguments.length;
  for (s in t) s == "key" ? n = t[s] : s == "ref" && typeof e != "function" ? i = t[s] : o[s] = t[s];
  return l > 2 && (o.children = l > 3 ? mt.call(arguments, 2) : a), be(e, o, n, i, null);
}
function Sn(e, t, a) {
  var n, i, s, o = ce({}, e.props), l = arguments.length;
  for (s in t) s == "key" ? n = t[s] : s == "ref" && typeof e.type != "function" ? i = t[s] : o[s] = t[s];
  return l > 2 && (o.children = l > 3 ? mt.call(arguments, 2) : a), be(e.type, o, n !== void 0 ? n : e.key, i !== void 0 ? i : e.ref, null);
}
function be(e, t, a, n, i) {
  var s = { type: e, props: t, key: a, ref: n, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: ut, __v: i || ++Qa, __i: -1, __u: 0 };
  return !i && D.vnode && D.vnode(s), s;
}
function Hn() {
  return { current: null };
}
function R(e) {
  return e.children;
}
function ne(e, t) {
  this.props = e, this.context = t, this.__g = 0;
}
function de(e, t) {
  if (t == null) return e.__ && de(e.__, e.__i + 1);
  for (var a; t < e.__k.length; t++) if ((a = e.__k[t]) && a.__e) return a.__e;
  return typeof e.type != "function" || e.props.__P ? null : de(e);
}
function Tn(e) {
  var t, a = e.__v, n = a.__e, i = [], s = [], o = e.__P;
  o && ((t = ce({ constructor: ut }, a)).__v = a.__v + 1, D.vnode && D.vnode(t), qt(o, t, a, e.__n, o.namespaceURI, 32 & a.__u ? [n] : null, i, n || de(a), 32 & a.__u, s), t.__v = a.__v, t.__.__k[t.__i] = t, lr(i, t, s), a.__ = a.__e = null, t.__e != n && rr(t));
}
function rr(e) {
  if ((e = e.__) && e.__c && !e.props.__P) return e.__e = null, e.__k.some(function(t) {
    return t && (e.__e = t.__e);
  }), rr(e);
}
function Rt(e) {
  (8 & e.__g || (e.__g |= 8, le.push(e), nt++)) && Vt == D.debounceRendering || ((Vt = D.debounceRendering) || queueMicrotask)(nr);
}
function nr() {
  try {
    for (var e, t = 1; le.length; ) le.length > t && le.sort(er), e = le.shift(), t = le.length, 8 & e.__g && Tn(e);
  } finally {
    (nt = le.length) && (Vt || queueMicrotask)(nr);
  }
}
function ir(e, t, a, n, i, s, o, l, c, u, d) {
  var m, p, h, g, f, b, w = n.__k || st, x = t.length;
  for (c = Mn(a, t, w, c, x), m = 0; m < x; m++) (h = a.__k[m]) != null && (p = ~h.__i && w[h.__i] || it, h.__i = m, b = qt(e, h, p, i, s, o, l, c, u, d), g = h.__e, (p.ref != h.ref || 8 & p.__u) && (p.ref && Gt(p.ref, null, h, p), h.ref && d.push(h.ref, h.__c || g, h)), f = f || g, 4 & h.__u ? (c = sr(h, c, e, !p.__v), p.__e && (p.__e = null)) : typeof h.type == "function" && b !== void 0 ? c = b : g && (c = g.nextSibling), h.__u &= -21);
  return a.__e = f, c;
}
function Mn(e, t, a, n, i) {
  var s, o, l, c, u, d, m, p, h, g = a.length, f = g, b = 0, w = 0, x = e.__k = Array(i);
  for (s = 0; s < i; s++) (o = t[s]) != null && typeof o != "boolean" && typeof o != "function" ? (typeof o != "object" || o.constructor === String ? o = x[s] = be(null, o) : ht(o) ? o = x[s] = be(R, { children: o }) : o.constructor === ut && o.__b ? o = x[s] = be(o.type, o.props, o.key, o.ref, o.__v) : x[s] = o, c = s + b, o.__ = e, o.__b = e.__b + 1, l = null, ~(u = o.__i = Vn(o, a, c, f)) && (f--, (l = a[u]) && (l.__u |= 2)), l && l.__v ? (o.__u |= 16, u == c - 1 ? b-- : u == c + 1 ? b++ : u != c && (u > c ? b-- : b++, w = 1)) : (~u || (i > g ? b-- : i < g && b++), typeof o.type != "function" && (o.__u |= 4))) : x[s] = null;
  if (w) {
    for (d = [], m = [], s = 0; s < i; s++) if ((o = x[s]) && 16 & o.__u) {
      for (b = 0, p = d.length; b < p; ) d[h = b + p >> 1] < o.__i ? b = h + 1 : p = h;
      d[b] = o.__i, m[s] = b + 1;
    }
    for (b = d.length; s--; ) m[s] && (m[s] == b ? b-- : x[s].__u |= 4);
  }
  if (f) for (s = 0; s < g; s++) !(l = a[s]) || 2 & l.__u || (l.__e == n && (n = de(l)), Kt(l, l));
  return n;
}
function sr(e, t, a, n) {
  var i, s, o, l;
  if (typeof e.type == "function") {
    if (e.props.__P) return t;
    if (i = e.__k) for (s = 0; s < i.length; s++) i[s] && (i[s].__ = e, t = sr(i[s], t, a, !1));
    return t;
  }
  for (t && !t.parentNode && (t = de(e)) && !t.parentNode && (t = null), o = e.__e, l = t; l && l.nodeType == 8; ) l = l.nextSibling;
  for (o != l && (!n && a.moveBefore && o.parentNode ? a.moveBefore(o, t) : a.insertBefore(o, t || null)), t = o; (t = t && t.nextSibling) && t.nodeType == 8 && !t.data.startsWith("$s"); ) ;
  return t;
}
function ve(e, t) {
  return t = t || [], e != null && typeof e != "boolean" && (ht(e) ? e.some(function(a) {
    ve(a, t);
  }) : t.push(e)), t;
}
function Vn(e, t, a, n) {
  var i, s = e.key, o = e.type, l = t[a], c = l && !(2 & l.__u);
  if (l === null && s == null || c && s == l.key && o == l.type) return a;
  if (n > (c ? 1 : 0)) {
    for (i = a - 1; i >= 0; i--) if ((l = t[i]) && !(2 & l.__u) && s == l.key && o == l.type) return i;
    for (i = a + 1; i < t.length; i++) if ((l = t[i]) && !(2 & l.__u) && s == l.key && o == l.type) return i;
  }
  return -1;
}
function pa(e, t, a) {
  a == null && (a = ""), t[0] == "-" ? e.setProperty(t, a) : e[t] = a;
}
function Ke(e, t, a, n, i) {
  var s, o;
  if (t == "style") if (typeof a == "string") e.style.cssText = a;
  else {
    if (typeof n == "string" && (e.style.cssText = n = ""), n) for (t in n) a && t in a || pa(e.style, t);
    if (a) for (t in a) n && a[t] == n[t] || pa(e.style, t, a[t]);
  }
  else if (t[0] == "o" && t[1] == "n") typeof a != "function" && (a = null), typeof n != "function" && (n = null), (e.__e || (e.__e = {}))[t] = a, a && n || (o = $t[t] || ($t[t] = $n(t)), (e.__a || (e.__a = {}))[t] = Yt, s = t != (t = t.replace(tr, "$1")), (t = t.slice(2))[0] < "a" && (t = t.toLowerCase()), a ? e.addEventListener(t, o, s) : e.removeEventListener(t, o, s));
  else {
    if (i == "http://www.w3.org/2000/svg") t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
    else if (t != "width" && t != "height" && t != "href" && t != "list" && t != "form" && t != "tabIndex" && t != "download" && t != "rowSpan" && t != "colSpan" && t != "role" && t != "popover" && t in e) try {
      return void (e[t] = a ?? "");
    } catch {
    }
    if (typeof a == "function") return;
    a == null || a === !1 && t[4] != "-" ? e.removeAttribute(t) : e.setAttribute(t, t == "popover" && a == 1 ? "" : a);
  }
}
function $n(e) {
  return function(t) {
    var a = this.__e;
    if (a) {
      if (a = a[e], t[Qe] == null) t[Qe] = Yt++;
      else if (t[Qe] < this.__a[e]) return;
      return a(D.event ? D.event(t) : t);
    }
  };
}
function qt(e, t, a, n, i, s, o, l, c, u) {
  var d, m, p, h, g, f, b, w, x, v, L, T, N, V, E, F, k, S, $ = t.type;
  if (t.constructor !== ut) return null;
  128 & a.__u && (c = 32 & a.__u, d = a.__c.__z) && (t.__u |= c, m = s = [], d.nodeType == 8 ? l = et(d, s) : s.push(d), l = s[0] || l), (d = D.__b) && d(t);
  e: if (typeof $ == "function") {
    p = o.length;
    try {
      if (w = t.props, x = (d = $.prototype) && d.render, v = (d = $.contextType) && n[d.__c], L = d ? v ? v.props.value : d.__ : n, (h = a.__c) ? (t.__c = h, 2 & h.__g && (h.__g |= 1)) : (x ? t.__c = h = new $(w, L) : (t.__c = h = new ne(w, L), h.constructor = $, h.render = Dn), v && v.sub(h), h.state || (h.state = {}), h.__n = n, h.__g |= 8, h.__h = [], h.__k = []), x && (h.__s || (h.__s = h.state), $.getDerivedStateFromProps && (h.__s == h.state && (h.__s = ce({}, h.__s)), ce(h.__s, $.getDerivedStateFromProps(w, h.__s)))), g = h.props, f = h.state, h.__v = t, a.__c) {
        if (w !== g && x && !$.getDerivedStateFromProps && h.componentWillReceiveProps && h.componentWillReceiveProps(w, L), t.__v == a.__v && !(8 & h.__g) || !(4 & h.__g) && h.shouldComponentUpdate && h.shouldComponentUpdate(w, h.__s, L) === !1) {
          t.__v != a.__v && (h.props = w, h.state = h.__s, h.__g &= -9), t.__e = a.__e, t.__k = a.__k, t.__k.some(function(z) {
            z && (z.__ = t);
          }), st.push.apply(h.__h, h.__k), h.__k = [], h.__h.length && o.push(h), l = de(a);
          break e;
        }
        h.componentWillUpdate && h.componentWillUpdate(w, h.__s, L), x && h.componentDidUpdate && h.__h.push(function() {
          h.componentDidUpdate(g, f, b);
        });
      } else x && !$.getDerivedStateFromProps && h.componentWillMount && h.componentWillMount(), x && h.componentDidMount && h.__h.push(h.componentDidMount);
      h.context = L, h.props = w, h.__P = e, h.__g &= -5, T = D.__r, N = x ? 25 : 0;
      do
        h.__g &= -9, T && T(t), d = h.render(h.props, h.state = h.__s, h.context);
      while (8 & h.__g && ++N < 25);
      x && (st.push.apply(h.__h, h.__k), h.__k = []), h.state = h.__s, h.getChildContext && (n = ce({}, n, h.getChildContext())), x && a.__c && h.getSnapshotBeforeUpdate && (b = h.getSnapshotBeforeUpdate(g, f)), V = d && d.type === R && d.key == null ? d.props.children : d, w.__P && (d = l, i = (e = w.__P).namespaceURI, c = s = null, a.props && a.props.__P != e && (a.__k.some(function(z) {
        z && Kt(z, z);
      }), a.__k = null), l = a.__k ? de(a, 0) : null), l = ir(e, ht(V) ? V : [V], t, a, n, i, s, o, l, c, u), w.__P && (t.__e = null, l = d), t.__u &= -161, m && m.some(fe), h.__h.length && o.push(h), 1 & h.__g && (h.__g &= -4);
    } catch (z) {
      if (o.length = p, t.__v = null, c || s) if (z && z.then) {
        if (t.__u |= 128 | c, s) {
          for (~(k = s.indexOf(l || void 0)) || (k = s.length); (S = s[k - 1]) && S.nodeType == 8; ) k--;
          for (; k < s.length; k++) if (S = s[k]) if (s[k] = null, E) {
            if (S == F) break;
          } else {
            if (S.nodeType != 8) break;
            S.data.startsWith("$s") && (F = et(E = S));
          }
        }
        if (!E) {
          for (; l && l.nodeType == 8 && l.nextSibling; ) l = l.nextSibling;
          E = l;
        }
        (d = et(E = t.__c.__z || (t.__c.__z = E))) ? (t.__e = E, l = d) : t.__e = l, l = l && l.nextSibling;
      } else s && s.some(fe);
      else t.__e = a.__e;
      t.__k || (t.__k = a.__k || []), z && z.then || or(t), D.__e(z, t, a);
    }
  } else l = t.__e = Rn(a.__e, t, a, n, i, s, o, c, u, e);
  return (d = D.diffed) && d(t), l;
}
function et(e, t) {
  if (e && e.nodeType == 8 && e.data.startsWith("$s")) for (var a = 1; e = e.nextSibling; ) {
    if (e.nodeType == 8) {
      if (e.data.startsWith("$s")) a++;
      else if (e.data.startsWith("/$s") && !--a) return e;
    }
    t && t.push(e);
  }
}
function or(e) {
  e && (e.__c && (e.__c.__g |= 4), e.__k && e.__k.some(or));
}
function lr(e, t, a) {
  for (var n = 0; n < a.length; ) Gt(a[n++], a[n++], a[n++]);
  D.__c && D.__c(t, e), e.some(function(i) {
    try {
      e = i.__h, i.__h = [], e.some(function(s) {
        s.call(i);
      });
    } catch (s) {
      D.__e(s, i.__v);
    }
  });
}
function Rn(e, t, a, n, i, s, o, l, c, u) {
  var d, m, p, h, g, f, b, w, x = a.props || it, v = t.props, L = t.type;
  if (L == "svg" ? i = "http://www.w3.org/2000/svg" : L == "math" ? i = "http://www.w3.org/1998/Math/MathML" : i || (i = "http://www.w3.org/1999/xhtml"), s) {
    for (d = 0; d < s.length; d++) if ((g = s[d]) && (L ? g.localName == L : g.nodeType == 3)) {
      e = g, s[d] = null;
      break;
    }
  }
  if (!e) {
    if (w = u.ownerDocument || document, !L) return w.createTextNode(v);
    e = w.createElementNS(i, L, v.is ? v : u), l && (D.__m && D.__m(t, s), l = !1), s = null;
  }
  if (L) {
    if (u = L == "template" && e.content || e, s = L == "textarea" && v.defaultValue != null ? null : s && mt.call(u.childNodes), !l && s) for (x = {}, d = 0; d < e.attributes.length; d++) x[(g = e.attributes[d]).name] = g.value;
    for (d in x) g = x[d], d == "dangerouslySetInnerHTML" ? p = g : d == "children" || d in v || d == "value" && "defaultValue" in v || d == "checked" && "defaultChecked" in v || Ke(e, d, null, g, i);
    for (d in v) g = v[d], d == "children" ? h = g : d == "dangerouslySetInnerHTML" ? m = g : d == "value" ? f = g : d == "checked" ? b = g : l && typeof g != "function" || x[d] === g || Ke(e, d, g, x[d], i);
    m ? (l || p && (m.__html == p.__html || m.__html == e.innerHTML) || (e.innerHTML = m.__html), t.__k = []) : (p && (e.textContent = ""), (L == "foreignObject" || i == "http://www.w3.org/1998/Math/MathML" && An.test(L)) && (i = "http://www.w3.org/1999/xhtml"), ir(u, ht(h) ? h : [h], t, a, n, i, s, o, s ? s[0] : a.__k && de(a, 0), l, c), s && s.some(fe)), l && L != "textarea" || (d = "value", L == "progress" && f == null ? e.removeAttribute(d) : f == null || f === e[d] && (L != "progress" || f) || Ke(e, d, f, x[d], i), d = "checked", b != null && b != e[d] && Ke(e, d, b, x[d], i));
  } else x === v || l && e.data == v || (e.data = v);
  return e;
}
function Gt(e, t, a, n) {
  try {
    typeof e == "function" ? t ? t.__x = e(t) || 1 : n && (n = n.__c || n.__e) && (t = n.__x) && (n.__x = null, typeof t == "function" ? t() : e(null)) : e.current = t;
  } catch (i) {
    D.__e(i, a);
  }
}
function Kt(e, t, a) {
  var n, i, s, o;
  if (D.unmount && D.unmount(e), !(n = e.ref) || n.current && n.current != e.__e || Gt(n, null, t, e), n = e.__c) {
    if (n.componentWillUnmount) try {
      n.componentWillUnmount();
    } catch (l) {
      D.__e(l, t);
    }
    n.__P = n.__n = null;
  }
  if (n = e.__k) for (o = 0; o < n.length; o++) n[o] && Kt(n[o], t, typeof e.type != "function" || a && !e.props.__P);
  !a && (n = e.__c) && (n = n.__z) && (i = et(n, s = [])) && (n == e.__e && s.some(fe), fe(i), fe(n)), a || fe(e.__e), e.__e = e.__c = e.__ = null;
}
function Dn(e, t, a) {
  return this.constructor(e, a);
}
function Xt(e, t) {
  var a, n, i, s;
  D.__ && D.__(e, t), t.nodeType == 9 && (t = t.documentElement), n = (a = e && 32 & e.__u) ? null : t.__k, t.__k = be(R, { children: [e] }), i = [], s = [], qt(t, t.__k, n || it, it, t.namespaceURI, n ? null : t.firstChild ? mt.call(t.childNodes) : null, i, n ? n.__e : t.firstChild, a, s), lr(i, t.__k, s), t.__k.props.children = null;
}
function En(e, t) {
  e && typeof e == "object" && (e.__u |= 32), Xt(e, t);
}
function Jt(e) {
  function t(a) {
    var n, i;
    return this.getChildContext || (n = /* @__PURE__ */ new Set(), (i = {})[t.__c] = this, this.getChildContext = function() {
      return i;
    }, this.shouldComponentUpdate = function(s) {
      this.props.value != s.value && n.forEach(function(o) {
        o.__g |= 4, Rt(o);
      });
    }, this.sub = function(s) {
      n.add(s);
      var o = s.componentWillUnmount;
      s.componentWillUnmount = function() {
        n.delete(s), o && o.call(s);
      };
    }), a.children;
  }
  return t.__c = "__cC" + ar++, t.__ = e, t.Provider = (t.Consumer = function(a, n) {
    return a.children(n);
  }).contextType = t, t;
}
function On(e) {
  return e.children;
}
function Fn(e, t) {
  return be(On, { __P: t, children: e });
}
D = { __e: function(e, t, a, n) {
  for (var i, s, o; t = t.__; ) if ((i = t.__c) && !(1 & i.__g)) {
    i.__g |= 4;
    try {
      if ((o = (s = i.constructor) && s.getDerivedStateFromError) && i.setState(s.getDerivedStateFromError(e)), i.componentDidCatch && (i.componentDidCatch(e, n || {}), o = 1), o && 8 & i.__g) return void (i.__g |= 2);
    } catch (l) {
      e = l;
    }
  }
  throw nt = 0, e;
} }, Qa = 0, ne.prototype.setState = function(e, t) {
  var a = this.__s;
  a && a != this.state || (a = this.__s = ce({}, this.state)), typeof e == "function" && (e = e(ce({}, a), this.props)), e && (ce(a, e), this.__v && (t && this.__k.push(t), Rt(this)));
}, ne.prototype.forceUpdate = function(e) {
  this.__v && (this.__g |= 4, e && this.__h.push(e), Rt(this));
}, ne.prototype.render = R, le = [], nt = 0, er = function(e, t) {
  return e.__v.__b - t.__v.__b;
}, Qe = Symbol(), tr = /(PointerCapture)$|Capture$/i, Yt = 0, $t = {}, ar = 0;
var Pn = Symbol.for("pv"), zn = 0;
function r(e, t, a, n, i, s) {
  t || (t = {});
  var o, l, c = t;
  if ("ref" in c && typeof e != "function") for (l in c = {}, t) l == "ref" ? o = t[l] : c[l] = t[l];
  var u = { type: e, props: c, key: a, ref: o, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: Pn, __v: --zn, __i: -1, __u: 0 };
  return D.vnode && D.vnode(u), u;
}
var ue, Z, kt, fa, Dt = Object.is, Se = 0, cr = [], Et = [], W = D, ga = W.__b, ba = W.__r, va = W.diffed, wa = W.__c, xa = W.unmount, ya = W.__;
function Me(e, t) {
  W.__h && W.__h(Z, e, Se || t), Se = 0;
  var a = Z.__H || (Z.__H = { __: [], __h: [] });
  return e >= a.__.length && a.__.push({}), a.__[e];
}
function A(e) {
  return Se = 1, Qt(mr, e);
}
function Qt(e, t, a) {
  var n = Me(ue++, 2);
  if (n.t = e, !n.__c && (n.__ = [a ? a(t) : mr(void 0, t), function(s) {
    var o = (n.__N || n.__)[0], l = n.t(o, s);
    Dt(o, l) || (n.__N = [l, n.__[1]], n.__c.setState({}));
  }], n.__c = Z, !Z.__f)) {
    Z.__f = !0;
    var i = Z.shouldComponentUpdate;
    Z.shouldComponentUpdate = function(s, o, l) {
      var c = this.__H;
      if (!c) return !0;
      var u = !1, d = this.props != s;
      if (c.__.some(function(p) {
        p.__N && (u = !0, Dt(p.__[0], p.__N[0]) || (d = !0));
      }), i) {
        var m = i.call(this, s, o, l);
        return u ? m || d : m;
      }
      return !u || d;
    };
  }
  return n.__;
}
function B(e, t) {
  var a = Me(ue++, 3);
  !W.__s && ea(a.__H, t) && (a.__P = !0, a.__ = e, a.u = t, Z.__H.__h.push(a));
}
function Ve(e, t) {
  var a = Me(ue++, 4);
  !W.__s && ea(a.__H, t) && (a.__P = !1, a.__ = e, a.u = t, Z.__h.push(a));
}
function K(e) {
  return Se = 5, J(function() {
    return { current: e };
  }, []);
}
function dr(e, t, a) {
  Se = 6, Ve(function() {
    if (typeof e == "function") {
      var n = e(t());
      return function() {
        e(null), typeof n == "function" && n();
      };
    }
    if (e) return e.current = t(), function() {
      return e.current = null;
    };
  }, a == null ? a : a.concat(e));
}
function J(e, t) {
  var a = Me(ue++, 7);
  return ea(a.__H, t) && (a.__ = e(), a.__H = t), a.__;
}
function G(e, t) {
  return Se = 8, J(function() {
    return e;
  }, t);
}
function Ie(e) {
  var t = Z.context[e.__c], a = Me(ue++, 9);
  return a.c = e, t ? (a.__ == null && (a.__ = !0, t.sub(Z)), t.props.value) : e.__;
}
function ur(e, t) {
  W.useDebugValue && W.useDebugValue(t ? t(e) : e);
}
function hr() {
  var e = Me(ue++, 11);
  if (!e.__) {
    for (var t = Z.__v; !t.__m && t.__; ) t = t.__;
    var a = t.__m || (t.__m = [0, 0]);
    e.__ = "P" + a[0] + "-" + a[1]++;
  }
  return e.__;
}
function In() {
  var e;
  do {
    for (; e = Et.shift(); ) try {
      Ee(e);
    } catch (a) {
      W.__e(a, { __: (e = e.__P) && e.__v });
    }
    for (; e = cr.shift(); ) {
      var t = e.__H;
      if (e.__P && t) try {
        t.__h.some(Ee), t.__h.some(Ot), t.__h = [];
      } catch (a) {
        t.__h = [], W.__e(a, e.__v);
      }
    }
  } while (Et.length);
}
W.__b = function(e) {
  Z = null, ga && ga(e);
}, W.__ = function(e, t) {
  e && t.__k && t.__k.__m && (e.__m = t.__k.__m), ya && ya(e, t);
}, W.__r = function(e) {
  ba && ba(e), ue = 0;
  var t = (Z = e.__c).__H;
  t && (kt == Z ? Z.__h = [] : (t.__h.some(Ee), t.__h.some(Ot), ue = 0), t.__h = [], t.__.some(function(a) {
    a.__N && (a.__ = a.__N), a.u = a.__N = void 0;
  })), kt = Z;
}, W.diffed = function(e) {
  va && va(e);
  var t = e.__c;
  t && t.__H && (t.__H.__h.length && ka(cr.push(t)), t.__H.__.some(function(a) {
    a.u && (a.__H = a.u);
  })), kt = Z = null;
}, W.__c = function(e, t) {
  t.some(function(a) {
    try {
      a.__h.some(Ee), a.__h = a.__h.filter(function(n) {
        return !n.__ || Ot(n);
      });
    } catch (n) {
      a.__h = [function() {
        throw n;
      }];
    }
  }), wa && wa(e, t);
}, W.unmount = function(e) {
  xa && xa(e);
  var t, a, n = e.__c;
  n && n.__H && (n.__H.__.some(function(i) {
    try {
      if (i.__P && i.__c) {
        if (a === void 0) {
          for (a = e.__; a && (!a.__c || !a.__c.__P); ) a = a.__;
          a = a && a.__c;
        }
        i.__P = a, ka(Et.push(i));
      } else Ee(i);
    } catch (s) {
      t = s;
    }
  }), n.__H = void 0, t && W.__e(t, n.__v));
};
var _a = typeof requestAnimationFrame == "function";
function Bn(e) {
  var t, a = function() {
    clearTimeout(n), _a && cancelAnimationFrame(t), setTimeout(e);
  }, n = setTimeout(a, 35);
  _a && (t = requestAnimationFrame(a));
}
function ka(e) {
  e != 1 && fa == W.requestAnimationFrame || ((fa = W.requestAnimationFrame) || Bn)(In);
}
function Ee(e) {
  var t = Z, a = e.__c;
  typeof a == "function" && (e.__c = void 0, a()), Z = t;
}
function Ot(e) {
  var t = Z;
  e.__c = e.__(), Z = t;
}
function ea(e, t) {
  return !e || e.length != t.length || t.some(function(a, n) {
    return !Dt(a, e[n]);
  });
}
function mr(e, t) {
  return typeof t == "function" ? t(e) : t;
}
var Na = function(e, t, a) {
  return e == null ? null : ve(ve(e).map(t.bind(a)));
}, Un = { map: Na, forEach: Na, count: function(e) {
  return e ? ve(e).length : 0;
}, only: function(e) {
  var t = ve(e);
  if (t.length != 1) throw "Children.only";
  return t[0];
}, toArray: ve }, ot = Object.assign;
function Ft(e, t) {
  for (var a in e) if (a != "__source" && e[a] !== t[a]) return !0;
  for (var n in t) if (n != "__source" && !(n in e)) return !0;
  return !1;
}
var jn = /^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;
function Wn() {
  function e(t, a) {
    this.props = t, this.context = a;
  }
  return (e.prototype = new ne()).isPureReactComponent = !0, e.prototype.shouldComponentUpdate = function(t, a) {
    return Ft(this.props, t) || Ft(this.state, a);
  }, e;
}
var Zn = /* @__PURE__ */ Wn(), Yn = Symbol.for("react.forward_ref");
function oe(e) {
  function t(a) {
    var n = ot({}, a);
    return delete n.ref, e(n, a.ref || null);
  }
  return t.$$typeof = Yn, t.render = e, t.prototype.isReactComponent = !0, t.displayName = "ForwardRef(" + (e.displayName || e.name) + ")", t;
}
function pr(e) {
  e();
}
function fr(e) {
  return e;
}
function gr() {
  return [!1, pr];
}
var br = Ve;
function qn(e) {
  var t = K(e);
  return t.current = e, function() {
    return t.current.apply(void 0, arguments);
  };
}
function Gn(e, t) {
  function a(i) {
    var s = this.props.ref;
    return s != i.ref && s && (typeof s == "function" ? s(null) : s.current = null), t ? !t(this.props, i) || s != i.ref : Ft(this.props, i);
  }
  function n(i) {
    return this.shouldComponentUpdate = a, Ae(e, i);
  }
  return n.displayName = "Memo(" + (e.displayName || e.name) + ")", n.prototype.isReactComponent = !0, n.type = e, n;
}
function vr(e, t) {
  var a = Fn(e, t);
  return a.containerInfo = t, a;
}
var Le, tt, Ca, wr = Symbol.for("react.element"), Kn = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, Xn = /[A-Z0-9]/g, Jn = typeof document < "u", xr = /* @__PURE__ */ _r(function(e, t, a) {
  var n = D.__s || tt ? (a || t)() : t(), i = A({ t: { __: n, u: t } }), s = i[0].t, o = i[1];
  return Ve(function() {
    s.__ = n, s.u = t, Nt(s) && o({ t: s });
  }, [e, n, t]), B(function() {
    return Nt(s) && o({ t: s }), e(function() {
      Nt(s) && o({ t: s });
    });
  }, [e]), n;
});
function Nt(e) {
  try {
    return !Object.is(e.__, e.u());
  } catch {
    return !0;
  }
}
var Qn = function(e) {
  return /fil|che|rad/.test(e);
};
function yr(e, t, a) {
  return t.__k == null && (t.textContent = ""), Xt(e, t), typeof a == "function" && a(), e ? e.__c : null;
}
function ei(e, t, a) {
  return En(e, t), typeof a == "function" && a(), e ? e.__c : null;
}
ne.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
  Object.defineProperty(ne.prototype, e, { configurable: !0, get: function() {
    return this["UNSAFE_" + e];
  }, set: function(t) {
    Object.defineProperty(this, e, { configurable: !0, writable: !0, value: t });
  } });
});
var La = D.event;
D.event = function(e) {
  return La && (e = La(e)), e.persist = function() {
  }, e.isPropagationStopped = function() {
    return this.cancelBubble;
  }, e.isDefaultPrevented = function() {
    return this.defaultPrevented;
  }, e.nativeEvent = e;
};
var ti = { configurable: !0, get: function() {
  return this.class;
} }, Aa = D.vnode;
function _r(e) {
  if (!Ca) {
    Ca = !0;
    var t = D.__r;
    D.__r = function(n) {
      t && t(n), 32 & n.__u && (tt = n), Le = n.__c;
    };
    var a = D.diffed;
    D.diffed = function(n) {
      a && a(n), Le = null, tt == n && (tt = null);
    };
  }
  return e;
}
D.vnode = function(e) {
  if (typeof e.type == "string") (function(n) {
    var i = n.props, s = n.type, o = {}, l = s.indexOf("-") == -1;
    for (var c in i) {
      var u = i[c];
      if (!(c == "value" && "defaultValue" in i && u == null || Jn && c == "children" && s == "noscript" || c == "class" || c == "className")) {
        if (c == "style" && u && u.constructor == Object) {
          var d = void 0;
          for (var m in u) typeof u[m] != "number" || jn.test(m) || (d || (d = u = ot({}, u)), u[m] += "px");
        } else if (c == "defaultValue" && "value" in i && i.value == null) c = "value";
        else if (c == "download" && u === !0) u = "";
        else if (c == "translate" && u === "no") u = !1;
        else if (c[0] == "o" && c[1] == "n") {
          var p = c.toLowerCase();
          p == "ondoubleclick" ? c = "ondblclick" : p != "onchange" || s != "input" && s != "textarea" || Qn(i.type) ? p == "onfocus" ? c = "onfocusin" : p == "onblur" && (c = "onfocusout") : p = c = "oninput", p == "oninput" && o[c = p] && (c = "oninputCapture");
        } else l && Kn.test(c) ? c = c.replace(Xn, "-$&").toLowerCase() : u === null && (u = void 0);
        o[c] = u;
      }
    }
    if (s == "select") {
      var h = o.defaultValue != null ? o.defaultValue : o.multiple && Array.isArray(o.value) ? o.value : null;
      h != null && (o.value = ve(i.children).forEach(function(g) {
        g.props.selected = o.multiple ? h.indexOf(g.props.value) != -1 : h == g.props.value;
      }));
    }
    i.class && !i.className ? (o.class = i.class, Object.defineProperty(o, "className", ti)) : i.className && (o.class = o.className = i.className), n.props = o;
  })(e);
  else if (typeof e.type == "function" && ("ref" in e.props && "prototype" in e.type && e.type.prototype.render && (e.ref = e.props.ref, delete e.props.ref), e.type.defaultProps)) {
    var t = ot({}, e.props);
    for (var a in e.type.defaultProps) t[a] === void 0 && (t[a] = e.type.defaultProps[a]);
    e.props = t;
  }
  e.ref && !("ref" in e.props) && Object.defineProperty(e.props, "ref", { value: e.ref, configurable: !0, writable: !0 }), e.$$typeof = wr, Aa && Aa(e);
};
var kr = /* @__PURE__ */ _r(function(e) {
  if (e.then) {
    if (e.status == "fulfilled") return e.value;
    throw e.status == "rejected" ? e.reason : (e.status || (e.status = "pending", e.then(function(n) {
      e.status = "fulfilled", e.value = n;
    }, function(n) {
      e.status = "rejected", e.reason = n;
    })), e);
  }
  var t = e.__c, a = Le.__n[t];
  return a ? (Le[t] || (Le[t] = !0, a.sub(Le)), a.props.value) : e.__;
}), ai = { ReactCurrentDispatcher: { current: { readContext: kr, useCallback: G, useContext: Ie, useDebugValue: ur, useDeferredValue: fr, useEffect: B, useId: hr, useImperativeHandle: dr, useInsertionEffect: br, useLayoutEffect: Ve, useMemo: J, useReducer: Qt, useRef: K, useState: A, useSyncExternalStore: xr, useTransition: gr } } }, ri = Symbol.for("pv");
function Nr(e, t, a) {
  if (e) {
    var n = e.__c && e.__c.__H;
    n && (n.__.forEach(function(i) {
      i.__P != null && (typeof i.__c == "function" && i.__c(), i.__c = i.__H = void 0);
    }), n.__h = e.__c.__h = []), typeof e.type == "string" && (e.__u |= 8), (e = ot({ constructor: ri }, e)).__c != null && (e.__c.__P == a && (e.__c.__P = t), e.__c.__g |= 4, e.__c = e.ref = null), e.__k = e.__k && e.__k.map(function(i) {
      return Nr(i, t, a);
    });
  }
  return e;
}
function Cr(e, t, a) {
  return e && a && (e.__v = null, e.__k = e.__k && e.__k.map(function(n) {
    return Cr(n, t, a);
  }), e.__c && e.__c.__P == t && (e.__e && a.appendChild(e.__e), e.__c.__g |= 4, e.__c.__P = a)), e;
}
function ni() {
  function e() {
    this.__u = 0, this.i = null, this.__b = null;
  }
  return (function() {
    var t = D.__e;
    D.__e = function(n, i, s, o) {
      if (n && n.then) {
        for (var l, c = i; c = c.__; ) if ((l = c.__c) && l.__c) return s && !s.__c && (i.__c.__H = void 0), l.__c(n, i);
      }
      t(n, i, s, o);
    };
    var a = D.unmount;
    D.unmount = function(n) {
      var i = n.__c;
      i && i.__R && i.__R(), a && a(n);
    };
  })(), (e.prototype = new ne()).__c = function(t, a) {
    var n = this, i = a.__c;
    this.i == null && (this.i = []), this.i.push(i);
    var s = !1, o = function() {
      !s && n.__P && (s = !0, i.__R = null, c());
    };
    i.__R = o;
    var l = i.__P;
    i.__P = null;
    var c = function() {
      if (!--n.__u) {
        if (n.state.__a) {
          var u = n.state.__a;
          n.__v.__k[0] = Cr(u, u.__c.__P, u.__c.__O);
        }
        var d;
        for (n.setState({ __a: n.__b = null }); d = n.i.pop(); ) d.__P = l, d.forceUpdate();
      }
    };
    this.__u++ || 32 & a.__u || this.setState({ __a: this.__b = this.__v.__k[0] }), t.then(o, o);
  }, e.prototype.componentWillUnmount = function() {
    this.i = [], this.state.__a && (this.__v.__k[0] = this.state.__a);
  }, e.prototype.render = function(t, a) {
    if (this.__b) {
      if (this.__v.__k) {
        var n = document.createElement("div"), i = this.__v.__k[0].__c;
        this.__v.__k[0] = Nr(this.__b, n, i.__O = i.__P);
      }
      this.__b = null;
    }
    return [Ae(R, null, a.__a ? null : t.children), a.__a && Ae(R, null, t.fallback)];
  }, e;
}
var ii = /* @__PURE__ */ ni();
function si(e) {
  var t, a, n, i = null;
  function s(o) {
    if (t || (t = e()).then(function(l) {
      l && (i = l.default || l), n = !0;
    }, function(l) {
      a = l, n = !0;
    }), a) throw a;
    if (!n) throw t;
    return i ? Ae(i, o) : null;
  }
  return s.displayName = "Lazy", s;
}
function oi(e) {
  return Ae.bind(null, e);
}
function lt(e) {
  return !!e && e.$$typeof === wr;
}
function li(e) {
  return lt(e) && e.type == R;
}
function ci(e) {
  return !!e && typeof e.displayName == "string" && e.displayName.indexOf("Memo(") == 0;
}
function di(e) {
  return lt(e) ? Sn.apply(null, arguments) : e;
}
function Lr(e) {
  return !!e.__k && (Xt(null, e), !0);
}
function ui(e) {
  return e && (e.__v && e.__v.__e || e.nodeType == 1 && e) || null;
}
var hi = function(e, t) {
  var a, n = D.debounceRendering;
  D.debounceRendering = function(s) {
    a = s;
  };
  try {
    var i = e(t);
    return a && a(), i;
  } finally {
    D.debounceRendering = n;
  }
};
function mi(e, t) {
  return e(t);
}
var at = { useState: A, useId: hr, useReducer: Qt, useEffect: B, useLayoutEffect: Ve, useInsertionEffect: br, useTransition: gr, useDeferredValue: fr, useSyncExternalStore: xr, useEffectEvent: qn, startTransition: pr, useRef: K, useImperativeHandle: dr, useMemo: J, useCallback: G, useContext: Ie, use: kr, useDebugValue: ur, version: "19.0.0", Children: Un, render: yr, hydrate: ei, unmountComponentAtNode: Lr, createPortal: vr, createElement: Ae, createContext: Jt, createFactory: oi, cloneElement: di, createRef: Hn, Fragment: R, isValidElement: lt, isElement: lt, isFragment: li, isMemo: ci, findDOMNode: ui, Component: ne, PureComponent: Zn, memo: Gn, forwardRef: oe, flushSync: hi, unstable_batchedUpdates: mi, StrictMode: R, Suspense: ii, lazy: si, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: ai };
function pi(e) {
  return {
    // eslint-disable-next-line
    render: function(t) {
      yr(t, e);
    },
    // eslint-disable-next-line
    unmount: function() {
      Lr(e);
    }
  };
}
const Ar = Jt(null);
function fi() {
  return Ie(Ar) ?? void 0;
}
const gi = ({ container: e, children: t }) => /* @__PURE__ */ r(Ar.Provider, { value: e, children: t });
class bi extends ne {
  constructor() {
    super(...arguments), this.state = {
      hasError: !1,
      error: null
    }, this.handleRetry = () => {
      this.setState({ hasError: !1, error: null });
    };
  }
  static getDerivedStateFromError(t) {
    return { hasError: !0, error: t };
  }
  componentDidCatch(t, a) {
    console.error(
      `[OpenHVAC] React render exception caught in <${this.props.name || "HassComponent"}>:`,
      t,
      a
    );
  }
  render() {
    if (this.state.hasError) {
      const t = this.props.name || "OpenHVAC Component", a = this.state.error?.message || "An unexpected rendering error occurred.";
      return /* @__PURE__ */ r("div", { className: "p-4 rounded-xl border border-fault/30 bg-fault/10 text-fault text-xs font-sans space-y-3 m-2 select-none", children: [
        /* @__PURE__ */ r("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ r("div", { className: "flex items-center gap-2 font-semibold text-fault", children: [
            /* @__PURE__ */ r("span", { className: "text-sm", children: "⚠️" }),
            /* @__PURE__ */ r("span", { children: [
              t,
              " Render Failure"
            ] })
          ] }),
          /* @__PURE__ */ r(
            "button",
            {
              onClick: this.handleRetry,
              className: "px-2.5 py-1 text-xs font-medium rounded-md bg-fault/20 hover:bg-fault/30 active:bg-fault/40 text-fault border border-fault/30 transition-colors",
              children: "Retry Render"
            }
          )
        ] }),
        /* @__PURE__ */ r("p", { className: "font-mono text-xs text-fault/80 bg-fault/10 p-2 rounded border border-fault/30 break-all", children: a }),
        /* @__PURE__ */ r("p", { className: "text-xs text-fault/60", children: "The rest of your Home Assistant dashboard remains active. If this error persists, inspect your browser console logs for the full trace." })
      ] });
    }
    return this.props.children;
  }
}
function vi(e) {
  const t = new CSSStyleSheet();
  try {
    t.replaceSync(e);
  } catch (a) {
    console.warn("[HassBridge] Failed to construct CSSStyleSheet synchronously:", a);
  }
  return t;
}
function wi(e, t, a) {
  if ("adoptedStyleSheets" in e && Array.isArray(e.adoptedStyleSheets))
    e.adoptedStyleSheets = [...e.adoptedStyleSheets, t];
  else {
    const n = document.createElement("style");
    n.textContent = a, e.appendChild(n);
  }
}
function xi(e) {
  const { component: t, styles: a, onHassChange: n, cardSize: i = 4, getStubConfig: s } = e, o = vi(a);
  class l extends HTMLElement {
    constructor() {
      super(), this._shadowRoot = this.attachShadow({ mode: "open" }), wi(this._shadowRoot, o, a), this._appContainer = document.createElement("div"), this._appContainer.className = "ha-react-app-root w-full min-h-full", this._portalContainer = document.createElement("div"), this._portalContainer.className = "ha-react-portal-root", this._shadowRoot.appendChild(this._appContainer), this._shadowRoot.appendChild(this._portalContainer);
    }
    // --- Home Assistant Card Lifecycle ---
    setConfig(u) {
      this._config = u, this._render();
    }
    getCardSize() {
      return typeof i == "function" && this._config ? i(this._config) : typeof i == "number" ? i : 4;
    }
    static getStubConfig(u, d) {
      return s ? s(u, d) : {};
    }
    // --- Home Assistant Panel & Card State Sync ---
    set hass(u) {
      this._hass = u, this._syncTheme(), n ? n(u) : this._render();
    }
    set narrow(u) {
      this._narrow = u, this._render();
    }
    set panel(u) {
      this._panel = u, this._render();
    }
    // --- Web Component Mount / Unmount ---
    connectedCallback() {
      this._root || (this._root = pi(this._appContainer)), this._syncTheme(), this._render();
    }
    disconnectedCallback() {
      this._root && (this._root.unmount(), this._root = void 0);
    }
    _syncTheme() {
      this._hass?.themes?.darkMode === !0 ? (this._appContainer.classList.add("dark"), this._portalContainer.classList.add("dark"), this._appContainer.classList.remove("light"), this._portalContainer.classList.remove("light")) : (this._appContainer.classList.remove("dark"), this._portalContainer.classList.remove("dark"), this._appContainer.classList.add("light"), this._portalContainer.classList.add("light"));
    }
    _render() {
      if (!this._root) return;
      const u = {
        hass: this._hass,
        config: this._config,
        narrow: this._narrow,
        panel: this._panel
      }, d = t.displayName || t.name || "OpenHVAC";
      this._root.render(
        /* @__PURE__ */ r(bi, { name: d, children: /* @__PURE__ */ r(gi, { container: this._portalContainer, children: /* @__PURE__ */ r(t, { ...u }) }) })
      );
    }
  }
  return l;
}
const Sa = (e) => {
  let t;
  const a = /* @__PURE__ */ new Set(), n = (u, d) => {
    const m = typeof u == "function" ? u(t) : u;
    if (!Object.is(m, t)) {
      const p = t;
      t = d ?? (typeof m != "object" || m === null) ? m : Object.assign({}, t, m), a.forEach((h) => h(t, p));
    }
  }, i = () => t, l = { setState: n, getState: i, getInitialState: () => c, subscribe: (u) => (a.add(u), () => a.delete(u)) }, c = t = e(n, i, l);
  return l;
}, yi = ((e) => e ? Sa(e) : Sa), _i = (e) => e;
function ki(e, t = _i) {
  const a = at.useSyncExternalStore(
    e.subscribe,
    at.useCallback(() => t(e.getState()), [e, t]),
    () => t(e.getInitialState())
  );
  return at.useDebugValue(a), a;
}
const Ha = (e) => {
  const t = yi(e), a = (n) => ki(t, n);
  return Object.assign(a, t), a;
}, Ni = ((e) => e ? Ha(e) : Ha);
function Sr(e) {
  var t, a, n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var i = e.length;
    for (t = 0; t < i; t++) e[t] && (a = Sr(e[t])) && (n && (n += " "), n += a);
  } else for (a in e) e[a] && (n && (n += " "), n += a);
  return n;
}
function Hr() {
  for (var e, t, a = 0, n = "", i = arguments.length; a < i; a++) (e = arguments[a]) && (t = Sr(e)) && (n && (n += " "), n += t);
  return n;
}
function y(...e) {
  return Hr(e);
}
function Tr(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown") return null;
  const t = typeof e == "number" ? Math.floor(e) : parseInt(String(e), 10);
  if (isNaN(t) || t < 0) return null;
  const a = Math.floor(t / 86400), n = Math.floor(t % 86400 / 3600), i = Math.floor(t % 3600 / 60), s = t % 60, o = [];
  return a > 0 && o.push(`${a}d`), (n > 0 || a > 0) && o.push(`${n}h`), (i > 0 || n > 0 || a > 0) && o.push(`${i}m`), o.push(`${s}s`), o.join(" ");
}
function Mr(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { bars: 0, label: "", raw: null, color: "text-ha-muted" };
  const t = String(e), a = typeof e == "number" ? e : parseInt(t, 10);
  return isNaN(a) ? { bars: 0, label: "", raw: null, color: "text-ha-muted" } : a >= -60 ? { bars: 4, label: `${a} dBm (Excellent)`, raw: `${a} dBm`, color: "text-ok" } : a >= -70 ? { bars: 3, label: `${a} dBm (Good)`, raw: `${a} dBm`, color: "text-ok" } : a >= -80 ? { bars: 2, label: `${a} dBm (Fair)`, raw: `${a} dBm`, color: "text-warn" } : { bars: 1, label: `${a} dBm (Weak)`, raw: `${a} dBm`, color: "text-fault" };
}
function Ci(e, t) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { status: "normal", label: "", volts: null, badgeClass: "text-ha-muted" };
  const a = typeof e == "number" ? e : parseFloat(String(e));
  return isNaN(a) ? { status: "normal", label: "", volts: null, badgeClass: "text-ha-muted" } : a >= 3.15 && a <= 3.45 ? { status: "normal", label: "OK", volts: a, badgeClass: "text-ok font-semibold" } : a >= 3 && a <= 3.6 ? { status: "warning", label: "Fault", volts: a, badgeClass: "text-fault font-bold" } : a < 1 ? { status: "warning", label: "Bench", volts: a, badgeClass: "text-warn" } : { status: "critical", label: "Fault", volts: a, badgeClass: "text-fault font-bold" };
}
function Be(e, t, a = {}) {
  const { withRelative: n = !1, withDatePrefix: i = !1, fallback: s = null } = a;
  if (!e) return s;
  try {
    const o = new Date(e);
    if (isNaN(o.getTime())) return s || e;
    const l = t?.locale, c = l?.time_zone || t?.config?.time_zone || void 0, u = l?.language || void 0, d = l?.time_format, m = {
      timeZone: c,
      hour: d === "12" ? "numeric" : "2-digit",
      minute: "2-digit",
      second: "2-digit"
    };
    d === "12" ? m.hour12 = !0 : d === "24" && (m.hourCycle = "h23");
    const h = new Intl.DateTimeFormat(u, m).format(o), g = Date.now() - o.getTime(), f = Math.max(0, Math.floor(g / 1e3));
    let b = "";
    f < 60 ? b = "just now" : f < 3600 ? b = `${Math.floor(f / 60)}m ago` : f < 86400 ? b = `${Math.floor(f / 3600)}h ago` : b = `${Math.floor(f / 86400)}d ago`;
    let w = "";
    if (i) {
      const v = new Intl.DateTimeFormat(u, {
        timeZone: c,
        year: "numeric",
        month: "numeric",
        day: "numeric"
      }), L = v.format(o), T = v.format(/* @__PURE__ */ new Date());
      if (L === T)
        w = "Today at ";
      else {
        const N = new Date(Date.now() - 864e5), V = v.format(N);
        L === V ? w = "Yesterday at " : w = `${new Intl.DateTimeFormat(u, {
          timeZone: c,
          month: "short",
          day: "numeric"
        }).format(o)}, `;
      }
    }
    const x = `${w}${h}`;
    return n ? `${x} (${b})` : x;
  } catch {
    return s || e;
  }
}
function Pt(e) {
  if (e === 0) return "0 Bytes";
  const t = 1024, a = ["Bytes", "KB", "MB"], n = Math.floor(Math.log(e) / Math.log(t));
  return `${parseFloat((e / Math.pow(t, n)).toFixed(2))} ${a[n]}`;
}
function ta(e) {
  if (e == null) return;
  let t = String(e).trim();
  if (!t || t === "unknown" || t === "None" || t === "—" || t === "null" || t === "undefined")
    return;
  const a = /-dirty$/i.test(t);
  t = t.replace(/-dirty$/i, ""), t.includes("@") && (t = t.split("@").pop() || t);
  const n = t.match(/-g([0-9a-fA-F]{7,40})/);
  if (n) {
    const s = n[1].slice(0, 7).toLowerCase();
    return a ? `${s}-dirty` : s;
  }
  /^g[0-9a-fA-F]{7,}$/i.test(t) && (t = t.slice(1));
  const i = t.match(/^[0-9a-fA-F]{7,}/);
  if (i) {
    const s = i[0].slice(0, 7).toLowerCase();
    return a ? `${s}-dirty` : s;
  }
  if (/^[0-9a-fA-F]{4,7}$/.test(t)) {
    const s = t.toLowerCase();
    return a ? `${s}-dirty` : s;
  }
}
function Li(e, t) {
  if (e == null || e === "" || e === "unknown" || e === "—")
    return null;
  let a = null;
  if (typeof e == "number" && e > 0) {
    const i = e < 1e11 ? e * 1e3 : e;
    try {
      a = new Date(i).toISOString();
    } catch {
      return null;
    }
  } else if (typeof e == "string") {
    const i = Number(e);
    if (!isNaN(i) && i > 1e8) {
      const s = i < 1e11 ? i * 1e3 : i;
      try {
        a = new Date(s).toISOString();
      } catch {
        a = e;
      }
    } else
      a = e;
  }
  if (!a) return null;
  const n = Be(a, t, {
    withDatePrefix: !0
  });
  if (n && n !== a)
    return n;
  try {
    const i = new Date(a);
    if (!isNaN(i.getTime()))
      return i.toLocaleString(void 0, {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });
  } catch {
  }
  return String(e);
}
function Ai(e) {
  const t = Tr(e);
  if (!t) return null;
  const a = t.split(" ");
  return a.length === 1 ? t : a.filter((n) => !n.endsWith("s")).slice(0, 2).join(" ");
}
function zt(e) {
  if (e == null || e === "") return null;
  const t = typeof e == "number" ? e : parseFloat(String(e));
  return Number.isFinite(t) ? t : null;
}
function It(e, t) {
  if (e instanceof Error && e.message) return e.message;
  if (typeof e == "object" && e !== null && "message" in e) {
    const a = e.message;
    if (typeof a == "string" && a) return a;
  }
  return t;
}
function Vr(e) {
  if (typeof e == "object" && e !== null && "code" in e) {
    const t = e.code;
    if (typeof t == "string") return t;
  }
}
function Ct(e, t, a) {
  return e.node_id === t || !!(a && e.entry_id === a) || !!(e.clean_mac && t && t.includes(e.clean_mac));
}
function Si(e, t) {
  switch (t.event) {
    case "snapshot":
    case "fleet_updated": {
      const a = t.data;
      return {
        fleetNodes: a?.managed_nodes || t.managed_nodes || [],
        unmanagedCandidates: a?.unmanaged_candidates || t.unmanaged_candidates || [],
        fleetSummary: a?.summary || null,
        catalog: a?.catalog ?? e.catalog,
        isLoading: !1
      };
    }
    case "ota_progress": {
      const { node_id: a, entry_id: n, in_progress: i, progress: s, status: o, state: l, flash_status: c, ac_response: u } = t.data, d = i === !1 || l === "completed" || l === "failed";
      return {
        fleetNodes: e.fleetNodes.map(
          (m) => Ct(m, a, n) ? {
            ...m,
            ota_in_progress: !d && !!i,
            ota_state: l || m.ota_state,
            ota_progress: s,
            status_message: o,
            // flash_status is STRICTLY event-driven from the backend, never inferred here.
            flash_status: c ?? m.flash_status,
            ac_response: u !== void 0 ? u : m.ac_response
          } : m
        )
      };
    }
    case "action_progress": {
      const { node_id: a, entry_id: n, in_progress: i, progress: s, status: o, state: l } = t.data, c = i === !1 || l === "completed" || l === "failed";
      return {
        fleetNodes: e.fleetNodes.map(
          (u) => Ct(u, a, n) ? {
            ...u,
            action_in_progress: !c && !!i,
            action_state: l || u.action_state,
            action_progress: typeof s == "number" ? s : u.action_progress,
            status_message: o
          } : u
        )
      };
    }
    case "node_status": {
      const { node_id: a, entry_id: n, is_online: i } = t.data;
      return {
        fleetNodes: e.fleetNodes.map((s) => Ct(s, a, n) ? { ...s, is_online: i } : s)
      };
    }
    case "node_registered":
    case "node_updated": {
      const a = t.data.node;
      return {
        fleetNodes: e.fleetNodes.some((i) => i.node_id === a.node_id) ? e.fleetNodes.map((i) => i.node_id === a.node_id ? a : i) : [...e.fleetNodes, a]
      };
    }
    case "node_unregistered":
      return { fleetNodes: e.fleetNodes.filter((a) => a.node_id !== t.data.node_id) };
    case "candidates_updated":
      return { unmanagedCandidates: t.data.candidates || [] };
    case "telemetry_updated": {
      const { node_id: a, advanced_telemetry: n } = t.data;
      return {
        fleetNodes: e.fleetNodes.map(
          (i) => i.node_id === a || i.entry_id === a ? { ...i, advanced_telemetry: n } : i
        )
      };
    }
    default:
      return {};
  }
}
async function q(e, t) {
  if (!e?.connection) return null;
  try {
    return await e.connection.sendMessagePromise(t);
  } catch (a) {
    return Vr(a) === "unknown_command" ? console.debug(`WebSocket RPC endpoint [${t.type}] not registered on backend.`) : console.error(`WebSocket RPC failed [${t.type}]:`, a), null;
  }
}
async function we(e, t) {
  const { hass: a, fetchFleet: n } = e();
  if (!a?.connection) return "Not connected to Home Assistant";
  try {
    return await a.connection.sendMessagePromise(t), await n(!0), null;
  } catch (i) {
    return i?.message || String(i);
  }
}
const Ce = /* @__PURE__ */ new Map(), Hi = (e, t) => ({
  fleetNodes: [],
  unmanagedCandidates: [],
  fleetSummary: null,
  catalog: null,
  isLoading: !0,
  isRefreshing: !1,
  telemetryTimestamps: {},
  isFetchingTelemetry: {},
  isTogglingVerboseDebug: {},
  subscribeFleet: async () => {
    const { hass: a, fetchFleet: n } = t();
    if (!a?.connection) return () => {
    };
    e({ isLoading: !0 });
    try {
      return await a.connection.subscribeMessage(
        (s) => {
          !s || !s.event || e((o) => Si(o, s));
        },
        { type: "linkerlabs/fleet/subscribe" }
      );
    } catch (i) {
      return Vr(i) === "unknown_command" ? (console.debug("LinkerLabs fleet subscription endpoint not registered; backend integration not yet active."), e({ isLoading: !1 }), () => {
      }) : (console.warn("WebSocket subscription fallback to polling:", i), await n(), () => {
      });
    }
  },
  fetchFleet: async (a = !1) => {
    const { hass: n } = t();
    if (!n) return;
    a || e({ isLoading: !0 });
    const i = await q(n, {
      type: "linkerlabs/fleet/get_devices"
    });
    if (i) {
      const s = i.managed_nodes || [], o = i.unmanaged_candidates || [], l = i.summary || null;
      e((c) => ({
        fleetNodes: s,
        unmanagedCandidates: o,
        fleetSummary: l,
        catalog: i.catalog ?? c.catalog,
        isLoading: !1
      }));
    } else
      e({ isLoading: !1 });
  },
  refreshFleet: async () => {
    const { hass: a, fetchFleet: n } = t();
    if (a) {
      e({ isRefreshing: !0 });
      try {
        await q(a, { type: "linkerlabs/fleet/refresh" }), await q(a, { type: "linkerlabs/fleet/probe_node" }), await n(!0);
      } catch (i) {
        console.error("Fleet refresh failed:", i);
      } finally {
        e({ isRefreshing: !1 });
      }
    }
  },
  probeNode: async (a) => {
    const { hass: n, fetchFleet: i } = t();
    if (!n) return;
    const s = {
      type: "linkerlabs/fleet/probe_node"
    };
    a && (s.entry_id = a), await q(n, s), await i(!0);
  },
  restartNode: async (a) => {
    const { hass: n } = t();
    return n ? (await q(n, {
      type: "linkerlabs/fleet/restart_node",
      entry_id: a
    }))?.success ?? !1 : !1;
  },
  dismissFailure: async (a, n) => {
    const { hass: i } = t();
    return i ? (e((o) => ({
      fleetNodes: o.fleetNodes.map((l) => {
        if (l.entry_id !== a.entry_id) return l;
        const { [n]: c, ...u } = l.failures;
        return { ...l, failures: u };
      })
    })), (await q(i, {
      type: "linkerlabs/fleet/dismiss_failure",
      entry_id: a.entry_id,
      process: n
    }))?.success ?? !1) : !1;
  },
  adoptCandidate: async (a, n) => {
    const { hass: i, fetchFleet: s } = t();
    if (!i) return "failed";
    const o = await q(i, {
      type: "linkerlabs/fleet/adopt_node",
      candidate_id: a,
      ...n ? { area_id: n } : {}
    });
    return await s(!0), o?.outcome ?? "failed";
  },
  removeNode: (a) => we(t, { type: "linkerlabs/fleet/remove_node", entry_id: a.entry_id }),
  renameNode: (a, n) => we(t, { type: "linkerlabs/fleet/rename_node", entry_id: a.entry_id, name: n }),
  fetchActivity: async (a, n) => {
    const { hass: i } = t();
    return i ? (await q(i, {
      type: "linkerlabs/fleet/get_activity",
      entry_id: a,
      limit: n?.limit ?? 150,
      ...n?.source ? { source: n.source } : {}
    }))?.entries ?? [] : [];
  },
  fetchRestarts: async (a) => {
    const { hass: n } = t();
    return n ? await q(n, { type: "linkerlabs/node/get_restarts", entry_id: a }) ?? null : null;
  },
  requestDiagnostics: async (a, n) => {
    const { minIntervalMs: i = 0, timeout: s = 4, subpath: o = "live" } = n || {}, l = t(), c = l.fleetNodes.find(
      (g) => g.entry_id === a || g.node_id === a
    ), u = c?.node_id || a, d = c?.entry_id || a, m = l.telemetryTimestamps[d] || l.telemetryTimestamps[u] || 0;
    if (i > 0 && Date.now() - m < i && c?.advanced_telemetry && Object.keys(c.advanced_telemetry).length > 0)
      return c.advanced_telemetry;
    const p = Ce.get(d) || Ce.get(u);
    if (p)
      return p;
    e((g) => ({
      isFetchingTelemetry: {
        ...g.isFetchingTelemetry,
        [d]: !0,
        [u]: !0
      }
    }));
    const h = (async () => {
      try {
        const { hass: g } = t(), f = new Promise((x, v) => {
          setTimeout(() => v(new Error("Telemetry request timeout")), (s + 2) * 1e3);
        }), b = q(g, {
          type: "linkerlabs/node/request_diagnostics",
          entry_id: d,
          timeout: s,
          subpath: o
        }), w = await Promise.race([b, f]);
        if (w?.diagnostics) {
          const x = Date.now();
          return e((v) => ({
            telemetryTimestamps: {
              ...v.telemetryTimestamps,
              [d]: x,
              [u]: x
            },
            fleetNodes: v.fleetNodes.map(
              (L) => L.entry_id === d || L.node_id === u ? (
                // The reply is the node's complete telemetry state: replace, never merge over keys it left out.
                { ...L, advanced_telemetry: { ...w.diagnostics } }
              ) : L
            )
          })), w.diagnostics;
        }
        return null;
      } catch {
        return null;
      } finally {
        Ce.delete(d), Ce.delete(u), e((g) => ({
          isFetchingTelemetry: {
            ...g.isFetchingTelemetry,
            [d]: !1,
            [u]: !1
          }
        }));
      }
    })();
    return Ce.set(d, h), Ce.set(u, h), h;
  },
  setVerboseDebug: async (a, n) => {
    const { hass: i, fleetNodes: s } = t(), o = s.find(
      (u) => u.entry_id === a || u.node_id === a
    ), l = o?.node_id || a, c = o?.entry_id || a;
    e((u) => ({
      isTogglingVerboseDebug: {
        ...u.isTogglingVerboseDebug,
        [c]: !0,
        [l]: !0
      },
      fleetNodes: u.fleetNodes.map(
        (d) => d.entry_id === c || d.node_id === l ? { ...d, is_verbose_debug: n } : d
      )
    }));
    try {
      const u = await q(i, {
        type: "linkerlabs/node/set_verbose_debug",
        entry_id: c,
        enabled: n
      });
      return u && u.success !== void 0 ? (e((d) => ({
        fleetNodes: d.fleetNodes.map(
          (m) => m.entry_id === c || m.node_id === l ? { ...m, is_verbose_debug: u.is_verbose_debug } : m
        )
      })), u.success) : !1;
    } finally {
      e((u) => ({
        isTogglingVerboseDebug: {
          ...u.isTogglingVerboseDebug,
          [c]: !1,
          [l]: !1
        }
      }));
    }
  },
  focusNode: async (a) => {
    const { hass: n } = t();
    if (n)
      try {
        await q(n, {
          type: "linkerlabs/fleet/focus_node",
          node_id: a
        });
      } catch {
      }
  },
  saveNodeMetadata: async (a, n) => {
    const { hass: i } = t();
    return (await q(i, {
      type: "linkerlabs/node/save_metadata",
      entry_id: a,
      ...n
    }))?.success ? (e((o) => ({
      fleetNodes: o.fleetNodes.map(
        (l) => l.entry_id === a || l.node_id === a ? { ...l, ...n } : l
      )
    })), !0) : !1;
  }
}), aa = "The firmware is still being verified. Give it a minute.";
function Ue(e) {
  return e.ota_in_progress || !!e.action_in_progress || e.recipe?.state === "applying" || e.recipe?.state === "awaiting_ac" || e.setup?.phase === "completing" || e.setup?.phase === "resetting" || e.trial_active;
}
function ra(e) {
  return e.filter(
    (t) => t.update?.available === !0 && t.is_online !== !1 && !Ue(t)
  );
}
function ye(e) {
  return _((t) => t.fleetNodes.find((a) => a.node_id === e));
}
const Ti = (e, t) => ({
  submitting: {},
  errors: {},
  changelogCache: {},
  flashNode: async (a, n, i) => {
    const { hass: s, fetchFleet: o } = t();
    if (!s?.connection) return !1;
    e((l) => ({
      submitting: { ...l.submitting, [a.node_id]: !0 },
      errors: { ...l.errors, [a.node_id]: "" }
    }));
    try {
      return await s.connection.sendMessagePromise({
        type: "linkerlabs/fleet/flash_node",
        entry_id: a.entry_id,
        target_brand: n,
        target_version: i
      }), await o(!0), !0;
    } catch (l) {
      const c = l instanceof Error ? l.message : String(l);
      return e((u) => ({ errors: { ...u.errors, [a.node_id]: c } })), !1;
    } finally {
      e((l) => ({ submitting: { ...l.submitting, [a.node_id]: !1 } }));
    }
  },
  updateNode: async (a) => {
    const { flashNode: n } = t();
    return !a.brand || !a.update?.available || !a.update.to_version ? !1 : n(a, a.brand, a.update.to_version);
  },
  setNodeChannel: async (a, n) => {
    const { hass: i, fetchFleet: s } = t(), o = await q(i, {
      type: "linkerlabs/fleet/set_node_channel",
      entry_id: a.entry_id,
      channel: n
    });
    return await s(!0), !!o?.success;
  },
  rollbackNode: async (a) => {
    const { hass: n, fleetNodes: i, fetchFleet: s } = t(), o = i.find(
      (c) => c.node_id === a || c.entry_id === a
    );
    if (!o || !n) return !1;
    const l = await q(n, {
      type: "linkerlabs/fleet/rollback_node",
      entry_id: o.entry_id
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  dismissRollbackAlert: async (a) => {
    const { hass: n, fleetNodes: i, fetchFleet: s } = t(), o = i.find(
      (c) => c.node_id === a || c.entry_id === a
    );
    if (!o || !n) return !1;
    e((c) => ({
      fleetNodes: c.fleetNodes.map(
        (u) => u.node_id === o.node_id ? {
          ...u,
          rollback_alert: {
            ...u.rollback_alert || { active: !1 },
            active: !1,
            dismissed_at: (/* @__PURE__ */ new Date()).toISOString()
          }
        } : u
      )
    }));
    const l = await q(n, {
      type: "linkerlabs/fleet/dismiss_rollback_alert",
      entry_id: o.entry_id
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  cancelFlash: async (a) => {
    const { hass: n, fleetNodes: i, fetchFleet: s } = t(), o = i.find(
      (c) => c.node_id === a || c.entry_id === a
    );
    if (!o || !n) return !1;
    const l = await q(n, {
      type: "linkerlabs/fleet/cancel_flash",
      entry_id: o.entry_id
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  updateAll: async () => {
    const { hass: a, fleetNodes: n, fetchFleet: i } = t(), s = ra(n), o = s.map((l) => l.node_id);
    if (!(!a || o.length === 0)) {
      e((l) => {
        const c = { ...l.submitting };
        for (const u of s) c[u.node_id] = !0;
        return { submitting: c };
      });
      try {
        await q(a, { type: "linkerlabs/fleet/batch_flash", node_ids: o });
      } finally {
        e((l) => {
          const c = { ...l.submitting };
          for (const u of s) c[u.node_id] = !1;
          return { submitting: c };
        }), await i(!0);
      }
    }
  },
  getReleaseNotes: async (a, n) => {
    const { hass: i, changelogCache: s } = t(), o = a || "latest", l = n ? `${n}/${o}` : o;
    if (s[l])
      return s[l];
    const c = await q(i, {
      type: "linkerlabs/fleet/get_release_notes",
      version: o,
      brand: n || void 0
    });
    return c && c.release_notes ? (e((u) => ({
      changelogCache: {
        ...u.changelogCache,
        [l]: c.release_notes
      }
    })), c.release_notes) : null;
  },
  applyRecipe: async (a, n) => {
    const i = { type: "linkerlabs/node/apply_recipe", entry_id: a.entry_id };
    return "recipeId" in n ? i.recipe_id = n.recipeId : i.custom = n.custom, we(t, i);
  },
  revertRecipe: async (a) => we(t, { type: "linkerlabs/node/revert_recipe", entry_id: a.entry_id }),
  useDefaultRecipe: async (a) => we(t, { type: "linkerlabs/node/use_default_recipe", entry_id: a.entry_id })
}), Mi = (e, t) => ({
  completeSetup: (a) => we(t, { type: "linkerlabs/node/setup_complete", entry_id: a.entry_id }),
  resetSetup: (a, n) => we(t, { type: "linkerlabs/node/setup_reset", entry_id: a.entry_id, scope: n })
}), Vi = /* @__PURE__ */ new Set(["failed", "cancelled", "expired"]);
function $i(e) {
  return e?.message || String(e);
}
const Ri = (e, t) => {
  const a = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new WeakSet(), i = (d) => {
    a.get(d)?.(), a.delete(d);
  }, s = (d) => {
    i(d), e((m) => {
      const { [d]: p, ...h } = m.supportJobs;
      return { supportJobs: h };
    });
  }, o = (d) => (m) => {
    if (m === null) return s(d);
    e((p) => ({ supportJobs: { ...p.supportJobs, [m.entry_id]: m } })), Vi.has(m.phase) && i(m.entry_id);
  }, l = async (d, m) => {
    const { hass: p } = t();
    if (!p?.connection) return "Not connected to Home Assistant";
    i(d);
    try {
      const h = await p.connection.subscribeMessage(o(d), m, {
        resubscribe: !1
      });
      return a.set(d, h), u(), null;
    } catch (h) {
      return $i(h);
    }
  }, c = async (d) => {
    a.has(d) || await l(d, { type: "linkerlabs/support/watch", entry_id: d });
  }, u = () => {
    const d = t().hass?.connection;
    !d?.addEventListener || n.has(d) || (n.add(d), d.addEventListener("ready", () => {
      for (const m of [...a.keys()])
        i(m), c(m);
    }));
  };
  return {
    supportJobs: {},
    startSupport: (d, m, p, h) => l(d.entry_id, {
      type: "linkerlabs/support/collect",
      entry_id: d.entry_id,
      duration_s: m,
      restart_first: h,
      report: p,
      client: { user_agent: typeof navigator > "u" ? null : navigator.userAgent }
    }),
    watchSupport: (d) => c(d.entry_id),
    cancelSupport: async (d) => {
      const { hass: m } = t();
      if (m?.connection)
        try {
          await m.connection.sendMessagePromise({ type: "linkerlabs/support/cancel", entry_id: d.entry_id });
        } catch {
        }
    },
    forgetSupport: (d) => s(d.entry_id)
  };
}, Di = (e, t) => ({
  subscribeTerminal: async (a, n, i, s) => {
    const { hass: o } = t();
    if (!o?.connection) return () => {
    };
    try {
      return await o.connection.subscribeMessage(
        (c) => {
          c?.type === "line" && c.line ? n(c.line) : c?.type === "history" && Array.isArray(c.history) ? i?.(c.history) : c?.type === "state" && c.state && s?.(c.state, c.detail, c.code);
        },
        {
          type: "linkerlabs/terminal/subscribe",
          entry_id: a
        }
      );
    } catch (l) {
      const c = l, u = typeof c?.message == "string" ? c.message : String(l);
      return s?.("error", u, typeof c?.code == "string" ? c.code : void 0), () => {
      };
    }
  },
  sendTerminalData: async (a, n) => (await q(t().hass, {
    type: "linkerlabs/terminal/send",
    entry_id: a,
    data: n
  }))?.success ?? !1
}), Ei = (e, t) => ({
  expandedNodes: /* @__PURE__ */ new Set(),
  detailNodeId: null,
  requestedTab: null,
  searchQuery: "",
  activeModal: { type: null, node: null },
  setSearchQuery: (a) => e({ searchQuery: a }),
  toggleExpanded: (a) => {
    const { expandedNodes: n, fleetNodes: i, probeNode: s } = t(), o = new Set(n);
    if (o.has(a))
      o.delete(a);
    else {
      o.add(a);
      const l = i.find((c) => c.node_id === a);
      l?.is_online && s(l.entry_id);
    }
    e({ expandedNodes: o });
  },
  openDetail: (a, n) => {
    const { fleetNodes: i, probeNode: s } = t();
    if (a) {
      const o = i.find((l) => l.node_id === a);
      o?.is_online && s(o.entry_id);
    }
    e({ detailNodeId: a, requestedTab: a && n ? { nodeId: a, tab: n } : null });
  },
  showDetailTab: (a, n) => {
    const { expandedNodes: i, fleetNodes: s, probeNode: o } = t(), l = new Set(i);
    if (!l.has(a)) {
      l.add(a);
      const c = s.find((u) => u.node_id === a);
      c?.is_online && o(c.entry_id);
    }
    e({ expandedNodes: l, requestedTab: { nodeId: a, tab: n } });
  },
  takeRequestedTab: (a) => {
    const { requestedTab: n } = t();
    return !n || n.nodeId !== a ? null : (e({ requestedTab: null }), n.tab);
  },
  setActiveModal: (a, n = null, i) => {
    e({ activeModal: { type: a, node: n ?? null, targetVersion: i } });
  }
}), _ = Ni((e, t, a) => ({
  hass: null,
  setHass: (n) => {
    e({ hass: n });
  },
  ...Hi(e, t),
  ...Ti(e, t),
  ...Mi(e, t),
  ...Ri(e, t),
  ...Di(e, t),
  ...Ei(e, t)
})), Re = "Health check failed", Oi = {
  reset_during_trial: "Reset before it was verified (power cut, crash or restart)",
  wifi_cannot_associate: "Could not join your Wi-Fi although the network is in range",
  ota_component_failed: `${Re} (OTA component)`,
  scheduler_starvation: `${Re} (scheduler starved)`,
  dram_starvation: `${Re} (out of memory)`,
  dram_fragmentation: `${Re} (memory fragmented)`,
  stack_headroom_low: `${Re} (stack headroom too low)`,
  panic_crash: "Software crash (panic or exception)",
  interrupt_watchdog: "Interrupt watchdog timeout (ISR hang)",
  task_watchdog: "Task watchdog timeout (FreeRTOS lockup)",
  other_watchdog: "Hardware watchdog reset",
  supply_brownout: "Power supply voltage dip (brownout)",
  bootloop_detected: "Consecutive crash threshold exceeded",
  manual_rollback: "User-requested rollback",
  ota_rollback_triggered: "Trial qualification rollback",
  power_fault: "Power fault",
  brownout_reset: "Power supply voltage dip (brownout)"
}, Fi = /* @__PURE__ */ new Set(["", "none", "unknown"]);
function Pi(e) {
  const t = typeof e == "string" ? e.trim() : "";
  return Fi.has(t.toLowerCase()) ? null : Oi[t.toLowerCase()] ?? t;
}
const zi = {
  probation_passed: "Passed its trial",
  ota_started: "Sealed when an update started",
  router_absent: "Sealed without Wi-Fi (router not visible)",
  credentials_changed: "Sealed without Wi-Fi (password seems to have changed)",
  setup_ap_ok: "Sealed after an update through the setup hotspot"
};
function $r(e) {
  const t = typeof e == "string" ? e.trim() : "";
  return t ? zi[t] ?? t : null;
}
const Ii = {
  connected: { label: "Connected", ok: !0 },
  credentials_changed: {
    label: "Password seems wrong",
    tone: "warn",
    hint: "The Wi-Fi password seems to have changed. Update it via the setup hotspot."
  },
  router_absent: {
    label: "Router not visible",
    tone: "warn",
    hint: "The router was not visible. Check that it is powered and in range."
  },
  setup_ap_ok: {
    label: "Set up through the hotspot",
    tone: "warn",
    hint: "Updated through the setup hotspot; no Wi-Fi is configured yet. Set up Wi-Fi to bring the device online."
  },
  wifi_cannot_associate: {
    label: "Cannot join the network",
    tone: "fault",
    hint: "The device sees your network but cannot join it."
  },
  no_evidence: { label: "Waiting for Wi-Fi", hint: "Verifying firmware, waiting for Wi-Fi (no networks seen)." }
};
function Rr(e) {
  const t = typeof e == "string" ? e.trim() : "";
  return t ? Ii[t] ?? { label: t } : null;
}
const Bi = {
  auth: "while checking the update password",
  prepare: "while preparing to receive the file",
  write: "while writing the firmware",
  verify: "while checking the received firmware",
  finish: "while finishing the update"
}, Ui = {
  bad_magic: "The file is not a firmware image.",
  prepare_failed: "The adapter could not prepare to receive the file.",
  auth_invalid: "The adapter refused the update password.",
  flash_write: "The adapter could not write the firmware to its flash memory.",
  update_end: "The adapter could not finish the update.",
  invalid_bootstrapping: "The adapter could not start the update.",
  wrong_current_flash: "The image was built for a different flash size than the adapter's current one.",
  wrong_new_flash: "The image was built for a different flash size than the adapter has.",
  not_enough_space: "The firmware does not fit into the adapter's free memory.",
  no_update_partition: "The adapter has no free slot to write the firmware to.",
  md5_mismatch: "The file arrived damaged (checksum mismatch).",
  signature_invalid: "The firmware's signature is not valid.",
  unsupported_type: "The adapter does not accept this kind of update.",
  partition_table_verify: "The partition table in the file is not valid.",
  partition_table_update: "The adapter could not update its partition table.",
  bootloader_verify: "The bootloader in the file is not valid.",
  bootloader_update: "The adapter could not update its bootloader.",
  version_downgrade: "The adapter refuses to go back to an older firmware this way.",
  encryption_required: "The adapter only accepts encrypted updates.",
  unknown_error: "The adapter stopped the update without saying why (the connection may have dropped).",
  no_descriptor: "The file is not OpenHVAC firmware (it has no OpenHVAC identity).",
  invalid_image: "The firmware image is not valid."
};
function ji(e, t) {
  const a = typeof e == "string" ? e.trim() : "";
  if (!a) return null;
  const n = Ui[a] ?? a, i = typeof t == "string" ? Bi[t.trim()] : void 0;
  return i ? `${n} It happened ${i}.` : n;
}
const re = {
  ok: { label: "Working", tone: "ok" },
  update_available: { label: "Update ready", tone: "info" },
  updating: { label: "Updating", tone: "info" },
  verifying: { label: "Checking", tone: "info" },
  maintenance: { label: "Restarting", tone: "info" },
  identifying: { label: "Reading adapter", tone: "info" },
  not_configured: { label: "Needs setup", tone: "warn" },
  rolled_back: { label: "Update reverted", tone: "warn" },
  safe_recovery: { label: "AC not controlled", tone: "fault" },
  fault: { label: "Problem", tone: "fault" },
  no_ac_response: { label: "AC not responding", tone: "fault" },
  offline: { label: "Offline", tone: "muted" },
  key_problem: { label: "Security key problem", tone: "warn" },
  securing: { label: "Securing", tone: "info" }
}, na = "Home Assistant set a new security key. Reconnecting to the adapter.";
function Wi(e) {
  const t = (a, n, i, s) => ({ id: a, label: n, value: i, detail: s });
  return e ? {
    title: "Secured with a security key",
    note: "Home Assistant keeps the key in this adapter's ESPHome entry.",
    areas: [
      t("control", "Control", "Encrypted", "Between Home Assistant and the adapter"),
      t("updates", "Updates", "Encrypted", "Unencrypted uploads are refused"),
      t("diagnostics", "Diagnostics", "Encrypted", "Console and live log")
    ]
  } : {
    title: "Not secured",
    note: "Home Assistant normally sets a key by itself when the adapter is added in ESPHome.",
    areas: [
      t("control", "Control", "Not encrypted", "Visible on your network"),
      t("updates", "Updates", "Open", "Anyone on your network can upload firmware"),
      t("diagnostics", "Diagnostics", "Open", "Readable by anyone on your network")
    ]
  };
}
const Zi = "/config/integrations/integration/esphome", je = {
  stable: "Stable",
  prerelease: "Early access"
}, Lt = (e) => e ? `the ${e} port` : "the AC connector", pt = {
  key_removed: {
    title: "The adapter lost its security key",
    fix: () => "Home Assistant still holds a key, but the adapter has none (it may have been reset). Open ESPHome and confirm that encryption was removed."
  },
  key_needed: {
    title: "Home Assistant needs the adapter's key",
    fix: () => "The key Home Assistant holds doesn't work on this adapter. Open ESPHome and answer its prompt."
  },
  key_prompt: {
    title: "ESPHome needs your attention",
    fix: () => "ESPHome is waiting for you to sign in to this adapter again. Open ESPHome and answer its prompt."
  },
  cable_disconnected: {
    title: "Cable unplugged",
    fix: ({ port: e }) => `Make sure the adapter is firmly plugged into ${Lt(e)} on the indoor unit.`
  },
  bus_silent: {
    title: "Your AC isn't answering",
    fix: ({ port: e }) => `Check the adapter is in ${Lt(e)}. If it is, the selected AC brand may not match your unit.`
  },
  polarity_reversed: {
    title: "Data lines are swapped",
    fix: ({ port: e }) => `Check the cable at ${Lt(e)}. Some indoor unit models use inverted data lines: pick your model under Connection settings.`
  },
  power_fault: {
    title: "Power problem",
    fix: ({ params: e }) => e.supply_voltage != null ? `The adapter's supply dropped to ${e.supply_voltage} V. Check the cable and connector.` : "The adapter's supply voltage is out of range. Check the cable and connector."
  },
  rolled_back: {
    title: "The last update was reverted",
    fix: ({ params: e }) => {
      const t = Pi(e.reason), a = e.attempted_version ? `Version ${e.attempted_version} didn't start correctly, so the adapter went back to its previous version.` : "The new version didn't start correctly, so the adapter went back to its previous version.";
      return t ? `${a} Reason: ${t}.` : a;
    }
  },
  safe_recovery: {
    title: "The adapter stopped controlling the AC",
    fix: ({ params: e }) => e.hvac_disabled ? "After repeated crashes the adapter switched its control off to protect the unit. Home Assistant cannot change the temperature, mode or fan. The AC keeps its last setting and runs its own thermostat and remote. This does not clear by itself: choose Restart adapter, or unplug the adapter for a few seconds. If it comes back, reinstall the firmware or send a support bundle." : "The adapter stopped talking to the AC to protect it. Choose Restart adapter. If this keeps happening, reinstall the firmware."
  }
}, pe = [
  { key: "download", label: "Downloading", hint: "Getting the file and making sure it is intact.", states: ["preflight", "downloading", "verifying"] },
  { key: "install", label: "Installing", hint: "Sending the new version to the adapter.", states: ["flashing"] },
  { key: "restart", label: "Restarting", hint: "The adapter is restarting into the new version.", states: ["rebooting"] },
  { key: "check", label: "Checking", hint: "Trial run: the new version must stay stable, or the adapter switches back by itself.", states: ["verifying_slot"] },
  { key: "connect", label: "Connecting to your AC", hint: "Waiting for your AC to answer on the new version.", states: ["awaiting_ac"] }
];
function Yi(e) {
  return e ? e === "completed" ? pe.length : pe.findIndex((t) => t.states.includes(e)) : -1;
}
function Dr(e, t) {
  return e ? `${e.brand_name} · ${e.protocol_port}` : t;
}
const qi = { none: "N", even: "E", odd: "O" };
function ct(e) {
  const t = [];
  return e.baud && t.push(`${e.baud} baud`), e.parity && e.stop_bits ? t.push(`8${qi[e.parity]}${e.stop_bits}`) : e.parity ? t.push(`parity ${e.parity}`) : e.stop_bits && t.push(`${e.stop_bits} stop bit${e.stop_bits === 2 ? "s" : ""}`), t.length ? t.join(" · ") : null;
}
function He(e) {
  if (e.inv_rx === void 0 && e.inv_tx === void 0) return null;
  const t = [e.inv_rx && "RX", e.inv_tx && "TX"].filter(Boolean);
  return t.length === 0 ? "Normal lines" : `${t.join(" and ")} inverted`;
}
function Ta(e) {
  return [He(e), ct(e)].filter(Boolean).join(" · ") || "No changes";
}
const Gi = {
  needs_firmware: "Needs a firmware update",
  needs_format_support: "Needs firmware that can change the baud rate"
}, Ma = [
  { key: "send", label: "Sending settings", states: ["applying"] },
  { key: "check", label: "Checking your AC answers", states: ["awaiting_ac"] }
];
function ft(e) {
  const t = e?.active;
  return t ? t.source === "compiled" || !t.id ? "Standard" : t.id === "custom" ? "Custom" : e?.recipes.find((a) => a.id === t.id)?.name ?? t.id : null;
}
function Er(e) {
  const t = re[e.health]?.label ?? re.offline.label;
  if (e.health !== "no_ac_response" && e.health !== "fault") return t;
  const a = e.health_reasons?.[0];
  return a && pt[a.code]?.title || t;
}
function Ki(e, t) {
  return t === "key_problem" ? { secured: !1, tone: "warn", label: "Security key problem: ESPHome is waiting for you" } : t === "securing" ? { secured: !1, tone: "info", label: `Securing: ${na}` } : e === void 0 ? null : e ? { secured: !0, tone: "ok", label: "Secured: control, updates and diagnostics are encrypted with the adapter's security key" } : { secured: !1, tone: "muted", label: "Not secured: Home Assistant holds no security key for this adapter" };
}
const Xi = {
  restarting: "Restarting the adapter",
  rebooting: "Restarting the adapter",
  rolling_back: "Going back to the previous version",
  verifying: "Checking the adapter came back"
}, Ji = {
  ota: "The update didn't finish",
  action: "The adapter didn't finish restarting",
  recipe: "The settings weren't applied",
  setup: "The setup didn't finish"
}, Bt = {
  offline: "The adapter can't be reached. Check that the indoor unit has power and the adapter is on your Wi-Fi.",
  connect_failed: "Couldn't connect to the adapter. Check that it's on your Wi-Fi, then try again.",
  connection_lost: "The connection to the adapter dropped. Check your Wi-Fi signal, then try again.",
  timeout: "The adapter stopped responding. Give it a minute (or switch its power off and on), then try again.",
  board_rejected: "The adapter refused the request. Try again; if it keeps happening, copy the support report.",
  checksum_mismatch: "The file didn't pass the adapter's integrity check. Choose it again, or download a fresh copy.",
  auth_failed: "The adapter refused an unencrypted update. It only accepts one with its security key from the ESPHome integration.",
  wrong_key: "The adapter did not accept the security key Home Assistant has for it. Check the ESPHome integration for a request about this adapter.",
  encryption_not_offered: "Home Assistant has a security key for this adapter, but the adapter did not ask for it, so nothing was sent. If the ESPHome integration asks to confirm that encryption was removed, answer that, then try again.",
  encryption_unsupported: "This Home Assistant is too old to send an encrypted update. Update Home Assistant, then try again.",
  file_not_found: "The firmware file is no longer available. Choose it again.",
  download_failed: "The firmware couldn't be downloaded. Check your internet connection, then try again.",
  no_release: "There is no firmware published to install for this adapter yet.",
  not_available: "This adapter doesn't offer that yet. Update its firmware, then try again.",
  board_unreachable: "The adapter didn't come back in time. Check its power and Wi-Fi; it can take a minute.",
  verification_failed: "The adapter came back, but the change wasn't confirmed, so don't count on it.",
  trial_active: "The new firmware is still being verified. Try again in a minute.",
  slot_not_bootable: "The other firmware slot holds nothing that can start, so there is nothing to go back to.",
  image_verify_failed: "The previous firmware on the adapter is damaged (an earlier update was interrupted) and cannot be started.",
  image_rejected: "The adapter did not accept the firmware file. Choose another file, or download a fresh copy.",
  board_ota_error: "The adapter ended the update itself. Try again; if it keeps happening, copy the support report.",
  unknown: "Something unexpected went wrong. Try again; if it keeps happening, copy the support report."
};
function Qi(e) {
  return e.process !== "ota" || e.progress == null || e.progress <= 0 || e.progress >= 100 ? null : `It stopped at ${Math.round(e.progress)}%.`;
}
function Oe(e) {
  const t = Bt[e.code] ?? Bt.unknown, a = e.code === "board_ota_error" || e.code === "image_rejected" ? ji(e.reason, e.stage) : null, n = a ? `${a} ${t}` : t, i = Qi(e);
  return { title: Ji[e.process], hint: i ? `${i} ${n}` : n };
}
function es(e, t, a) {
  if (!e.key || e.key === t.key) return [];
  const n = e.name ?? e.key, i = [`The adapter switches from ${n} to ${t.brand_name} and talks to your AC in a different way.`];
  return a && i.push(`The connection settings you saved for ${n} are reset once the new firmware has started successfully.`), i.push(`The ${n} firmware stays on the adapter, so you can go back afterwards.`), i;
}
const ts = {
  ok: "text-ok",
  info: "text-info",
  warn: "text-warn",
  fault: "text-fault",
  muted: "text-ha-muted"
}, as = {
  ok: "bg-ok/10 text-ok",
  info: "bg-info/10 text-info",
  warn: "bg-warn/15 text-warn",
  fault: "bg-fault/10 text-fault",
  muted: "bg-ha-card-subtle text-ha-muted"
}, Or = ({
  health: e,
  label: t,
  className: a,
  dot: n = !0
}) => {
  const { label: i, tone: s } = re[e] ?? re.offline, o = t ?? i, l = e === "updating" || e === "verifying" || e === "maintenance" || e === "securing";
  return /* @__PURE__ */ r(
    "span",
    {
      className: y(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
        as[s],
        a
      ),
      children: [
        n && /* @__PURE__ */ r("span", { className: y("h-2 w-2 rounded-full bg-current", l && "animate-pulse"), "aria-hidden": !0 }),
        o
      ]
    }
  );
}, Fe = oe(
  ({ className: e, value: t = 0, ...a }, n) => /* @__PURE__ */ r(
    "div",
    {
      ref: n,
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": t,
      className: y(
        "relative h-2.5 w-full overflow-hidden rounded-full bg-ha-card-subtle border border-ha-border",
        e
      ),
      ...a,
      children: /* @__PURE__ */ r(
        "div",
        {
          className: "h-full bg-ha-primary transition-all duration-300",
          style: { width: `${Math.min(Math.max(t || 0, 0), 100)}%` }
        }
      )
    }
  )
);
Fe.displayName = "Progress";
var rs = "M6.59,0.66C8.93,-1.15 11.47,1.06 12.04,4.5C12.47,4.5 12.89,4.62 13.27,4.84C13.79,4.24 14.25,3.42 14.07,2.5C13.65,0.35 16.06,-1.39 18.35,1.58C20.16,3.92 17.95,6.46 14.5,7.03C14.5,7.46 14.39,7.89 14.16,8.27C14.76,8.78 15.58,9.24 16.5,9.06C18.63,8.64 20.38,11.04 17.41,13.34C15.07,15.15 12.53,12.94 11.96,9.5C11.53,9.5 11.11,9.37 10.74,9.15C10.22,9.75 9.75,10.58 9.93,11.5C10.35,13.64 7.94,15.39 5.65,12.42C3.83,10.07 6.05,7.53 9.5,6.97C9.5,6.54 9.63,6.12 9.85,5.74C9.25,5.23 8.43,4.76 7.5,4.94C5.37,5.36 3.62,2.96 6.59,0.66M5,16H7A2,2 0 0,1 9,18V24H7V22H5V24H3V18A2,2 0 0,1 5,16M5,18V20H7V18H5M12.93,16H15L12.07,24H10L12.93,16M18,16H21V18H18V22H21V24H18A2,2 0 0,1 16,22V18A2,2 0 0,1 18,16Z", ns = "M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z", is = "M8.27,3L3,8.27V15.73L8.27,21H15.73C17.5,19.24 21,15.73 21,15.73V8.27L15.73,3M9.1,5H14.9L19,9.1V14.9L14.9,19H9.1L5,14.9V9.1M11,15H13V17H11V15M11,7H13V13H11V7", ss = "M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16", os = "M19.5,3.09L15,7.59V4H13V11H20V9H16.41L20.91,4.5L19.5,3.09M4,13V15H7.59L3.09,19.5L4.5,20.91L9,16.41V20H11V13H4Z", ls = "M11,4H13V16L18.5,10.5L19.92,11.92L12,19.84L4.08,11.92L5.5,10.5L11,16V4Z", cs = "M10,21V19H6.41L10.91,14.5L9.5,13.09L5,17.59V14H3V21H10M14.5,10.91L19,6.41V10H21V3H14V5H17.59L13.09,9.5L14.5,10.91Z", ds = "M12,7L17,12H14V16H10V12H7L12,7M12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20Z", us = "M20,8H17.19C16.74,7.2 16.12,6.5 15.37,6L17,4.41L15.59,3L13.42,5.17C12.96,5.06 12.5,5 12,5C11.5,5 11.05,5.06 10.59,5.17L8.41,3L7,4.41L8.62,6C7.87,6.5 7.26,7.21 6.81,8H4V10H6.09C6.03,10.33 6,10.66 6,11V12H4V14H6V15C6,15.34 6.03,15.67 6.09,16H4V18H6.81C8.47,20.87 12.14,21.84 15,20.18C15.91,19.66 16.67,18.9 17.19,18H20V16H17.91C17.97,15.67 18,15.34 18,15V14H20V12H18V11C18,10.66 17.97,10.33 17.91,10H20V8M16,15A4,4 0 0,1 12,19A4,4 0 0,1 8,15V11A4,4 0 0,1 12,7A4,4 0 0,1 16,11V15M14,10V12H10V10H14M10,14H14V16H10V14Z", hs = "M7.05 3.5C5.68 4.88 5.68 7.1 7.05 8.47L15.54 16.95C16.12 17.54 16.12 18.5 15.54 19.07C14.95 19.66 14 19.66 13.41 19.07L9.17 14.83L10.23 13.77L6.7 10.23L6.34 10.59L4.93 9.17C4.54 8.78 3.91 8.78 3.5 9.17L2.1 10.59C1.71 11 1.71 11.61 2.1 12L3.5 13.41L3.16 13.77L6.7 17.3L7.76 16.24L12 20.5C13.37 21.85 15.58 21.85 16.95 20.5C18.32 19.12 18.32 16.9 16.95 15.54L8.46 7.05C7.88 6.46 7.88 5.5 8.46 4.93C9.05 4.34 10 4.34 10.59 4.93L14.83 9.17L13.77 10.23L17.3 13.77L17.66 13.41L19.07 14.83C19.46 15.22 20.1 15.22 20.5 14.83L21.9 13.41C22.29 13 22.29 12.39 21.9 12L20.5 10.59L20.84 10.23L17.3 6.7L16.24 7.76L12 3.5C10.63 2.15 8.42 2.15 7.05 3.5M2.81 11.29L4.22 9.88L5.64 11.29L4.22 12.71M18.36 12.71L19.78 11.29L21.19 12.71L19.78 14.12Z", ms = "M12 12H17V17H12V12M19 3H18V1H16V3H8V1H6V3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M19 5V7H5V5H19M5 19V9H19V19H5Z", ps = "M12 2C17.5 2 22 6.5 22 12S17.5 22 12 22 2 17.5 2 12 6.5 2 12 2M12 4C10.1 4 8.4 4.6 7.1 5.7L18.3 16.9C19.3 15.5 20 13.8 20 12C20 7.6 16.4 4 12 4M16.9 18.3L5.7 7.1C4.6 8.4 4 10.1 4 12C4 16.4 7.6 20 12 20C13.9 20 15.6 19.4 16.9 18.3Z", fs = "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z", gs = "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z", bs = "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z", vs = "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z", ws = "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z", xs = "M6,4H18V5H21V7H18V9H21V11H18V13H21V15H18V17H21V19H18V20H6V19H3V17H6V15H3V13H6V11H3V9H6V7H3V5H6V4M11,15V18H12V15H11M13,15V18H14V15H13M15,15V18H16V15H15Z", ys = "M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z", _s = "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z", ks = "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z", Ns = "M6.5 20Q4.22 20 2.61 18.43 1 16.85 1 14.58 1 12.63 2.17 11.1 3.35 9.57 5.25 9.15 5.88 6.85 7.75 5.43 9.63 4 12 4 14.93 4 16.96 6.04 19 8.07 19 11 20.73 11.2 21.86 12.5 23 13.78 23 15.5 23 17.38 21.69 18.69 20.38 20 18.5 20H13Q12.18 20 11.59 19.41 11 18.83 11 18V12.85L9.4 14.4L8 13L12 9L16 13L14.6 14.4L13 12.85V18H18.5Q19.55 18 20.27 17.27 21 16.55 21 15.5 21 14.45 20.27 13.73 19.55 13 18.5 13H17V11Q17 8.93 15.54 7.46 14.08 6 12 6 9.93 6 8.46 7.46 7 8.93 7 11H6.5Q5.05 11 4.03 12.03 3 13.05 3 14.5 3 15.95 4.03 17 5.05 18 6.5 18H9V20M12 13Z", Cs = "M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z", Ls = "M20,19V7H4V19H20M20,3A2,2 0 0,1 22,5V19A2,2 0 0,1 20,21H4A2,2 0 0,1 2,19V5C2,3.89 2.9,3 4,3H20M13,17V15H18V17H13M9.58,13L5.57,9H8.4L11.7,12.3C12.09,12.69 12.09,13.33 11.7,13.72L8.42,17H5.59L9.58,13Z", As = "M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z", Ss = "M17 3H5C3.89 3 3 3.9 3 5V19C3 20.1 3.89 21 5 21H19C20.1 21 21 20.1 21 19V7L17 3M19 19H5V5H16.17L19 7.83V19M12 12C10.34 12 9 13.34 9 15S10.34 18 12 18 15 16.66 15 15 13.66 12 12 12M6 6H15V10H6V6Z", Hs = "M19,1L17.74,3.75L15,5L17.74,6.26L19,9L20.25,6.26L23,5L20.25,3.75M9,4L6.5,9.5L1,12L6.5,14.5L9,20L11.5,14.5L17,12L11.5,9.5M19,15L17.74,17.74L15,19L17.74,20.25L19,23L20.25,20.25L23,19L20.25,17.74", Ts = "M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z", Ms = "M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z", Vs = "M14,2L20,8V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2H14M18,20V9H13V4H6V20H18M12,12L16,16H13.5V19H10.5V16H8L12,12Z", $s = "M7,2H17L13.5,9H17L10,22V14H7V2M9,4V12H12V14.66L14,11H10.24L13.76,4H9Z", Rs = "M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M12,4A6,6 0 0,0 6,10C6,13.31 8.69,16 12.1,16L11.22,13.77C10.95,13.29 11.11,12.68 11.59,12.4L12.45,11.9C12.93,11.63 13.54,11.79 13.82,12.27L15.74,14.69C17.12,13.59 18,11.9 18,10A6,6 0 0,0 12,4M12,9A1,1 0 0,1 13,10A1,1 0 0,1 12,11A1,1 0 0,1 11,10A1,1 0 0,1 12,9M7,18A1,1 0 0,0 6,19A1,1 0 0,0 7,20A1,1 0 0,0 8,19A1,1 0 0,0 7,18M12.09,13.27L14.58,19.58L17.17,18.08L12.95,12.77L12.09,13.27Z", Ds = "M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3", Es = "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z", Os = "M12,18.54L19.37,12.8L21,14.07L12,21.07L3,14.07L4.62,12.81L12,18.54M12,16L3,9L12,2L21,9L12,16M12,4.53L6.26,9L12,13.47L17.74,9L12,4.53Z", Fs = "M12,4V2A10,10 0 0,0 2,12H4A8,8 0 0,1 12,4Z", Ps = "M10 13C11.1 13 12 13.89 12 15C12 16.11 11.11 17 10 17S8 16.11 8 15 8.9 13 10 13M18 1C15.24 1 13 3.24 13 6V8H4C2.9 8 2 8.9 2 10V20C2 21.1 2.9 22 4 22H16C17.1 22 18 21.1 18 20V10C18 8.9 17.1 8 16 8H15V6C15 4.34 16.34 3 18 3S21 4.34 21 6V8H23V6C23 3.24 20.76 1 18 1M16 10V20H4V10H16Z", zs = "M12,17C10.89,17 10,16.1 10,15C10,13.89 10.89,13 12,13A2,2 0 0,1 14,15A2,2 0 0,1 12,17M18,20V10H6V20H18M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6C4.89,22 4,21.1 4,20V10C4,8.89 4.89,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z", Is = "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z", Bs = "M14,19H18V5H14M6,19H10V5H6V19Z", Us = "M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z", js = "M8,5.14V19.14L19,12.14L8,5.14Z", Ws = "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z", Zs = "M3,13H5.79L10.1,4.79L11.28,13.75L14.5,9.66L17.83,13H21V15H17L14.67,12.67L9.92,18.73L8.94,11.31L7,15H3V13Z", Ys = "M12,10A2,2 0 0,1 14,12C14,12.5 13.82,12.94 13.53,13.29L16.7,22H14.57L12,14.93L9.43,22H7.3L10.47,13.29C10.18,12.94 10,12.5 10,12A2,2 0 0,1 12,10M12,8A4,4 0 0,0 8,12C8,12.5 8.1,13 8.28,13.46L7.4,15.86C6.53,14.81 6,13.47 6,12A6,6 0 0,1 12,6A6,6 0 0,1 18,12C18,13.47 17.47,14.81 16.6,15.86L15.72,13.46C15.9,13 16,12.5 16,12A4,4 0 0,0 12,8M12,4A8,8 0 0,0 4,12C4,14.36 5,16.5 6.64,17.94L5.92,19.94C3.54,18.11 2,15.23 2,12A10,10 0 0,1 12,2A10,10 0 0,1 22,12C22,15.23 20.46,18.11 18.08,19.94L17.36,17.94C19,16.5 20,14.36 20,12A8,8 0 0,0 12,4Z", qs = "M17.65,6.35C16.2,4.9 14.21,4 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z", Gs = "M12,4C14.1,4 16.1,4.8 17.6,6.3C20.7,9.4 20.7,14.5 17.6,17.6C15.8,19.5 13.3,20.2 10.9,19.9L11.4,17.9C13.1,18.1 14.9,17.5 16.2,16.2C18.5,13.9 18.5,10.1 16.2,7.7C15.1,6.6 13.5,6 12,6V10.6L7,5.6L12,0.6V4M6.3,17.6C3.7,15 3.3,11 5.1,7.9L6.6,9.4C5.5,11.6 5.9,14.4 7.8,16.2C8.3,16.7 8.9,17.1 9.6,17.4L9,19.4C8,19 7.1,18.4 6.3,17.6Z", Ks = "M16.89,15.5L18.31,16.89C19.21,15.73 19.76,14.39 19.93,13H17.91C17.77,13.87 17.43,14.72 16.89,15.5M13,17.9V19.92C14.39,19.75 15.74,19.21 16.9,18.31L15.46,16.87C14.71,17.41 13.87,17.76 13,17.9M19.93,11C19.76,9.61 19.21,8.27 18.31,7.11L16.89,8.53C17.43,9.28 17.77,10.13 17.91,11M15.55,5.55L11,1V4.07C7.06,4.56 4,7.92 4,12C4,16.08 7.05,19.44 11,19.93V17.91C8.16,17.43 6,14.97 6,12C6,9.03 8.16,6.57 11,6.09V10L15.55,5.55Z", Xs = "M2,21L23,12L2,3V10L17,12L2,14V21Z", Js = "M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M11,7H13V13H11V7M11,15H13V17H11V15Z", Qs = "M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M10,17L6,13L7.41,11.59L10,14.17L16.59,7.58L18,9", eo = "M13,14C9.64,14 8.54,15.35 8.18,16.24C9.25,16.7 10,17.76 10,19A3,3 0 0,1 7,22A3,3 0 0,1 4,19C4,17.69 4.83,16.58 6,16.17V7.83C4.83,7.42 4,6.31 4,5A3,3 0 0,1 7,2A3,3 0 0,1 10,5C10,6.31 9.17,7.42 8,7.83V13.12C8.88,12.47 10.16,12 12,12C14.67,12 15.56,10.66 15.85,9.77C14.77,9.32 14,8.25 14,7A3,3 0 0,1 17,4A3,3 0 0,1 20,7C20,8.34 19.12,9.5 17.91,9.86C17.65,11.29 16.68,14 13,14M7,18A1,1 0 0,0 6,19A1,1 0 0,0 7,20A1,1 0 0,0 8,19A1,1 0 0,0 7,18M7,4A1,1 0 0,0 6,5A1,1 0 0,0 7,6A1,1 0 0,0 8,5A1,1 0 0,0 7,4M17,6A1,1 0 0,0 16,7A1,1 0 0,0 17,8A1,1 0 0,0 18,7A1,1 0 0,0 17,6Z", to = "M21,9L17,5V8H10V10H17V13M7,11L3,15L7,19V16H14V14H7V11Z", ao = "M5,3C3.89,3 3,3.89 3,5V19C3,20.11 3.89,21 5,21H19C20.11,21 21,20.11 21,19V5C21,3.89 20.11,3 19,3H5M5,5H19V19H5V5M7,7V9H17V7H7M7,11V13H17V11H7M7,15V17H14V15H7Z", ro = "M9,3V4H4V6H5V19A2,2 0 0,0 7,21H17A2,2 0 0,0 19,19V6H20V4H15V3H9M7,6H17V19H7V6M9,8V17H11V8H9M13,8V17H15V8H13Z", no = "M3,17V19H9V17H3M3,5V7H13V5H3M13,21V19H21V17H13V15H11V21H13M7,9V11H3V13H7V15H9V9H7M21,13V11H11V13H21M15,9H17V7H21V5H17V3H15V9Z", io = "M13.5,7A6.5,6.5 0 0,1 20,13.5A6.5,6.5 0 0,1 13.5,20H10V18H13.5C16,18 18,16 18,13.5C18,11 16,9 13.5,9H7.83L10.91,12.09L9.5,13.5L4,8L9.5,2.5L10.92,3.91L7.83,7H13.5M6,18H8V20H6V18Z", so = "M12,21L15.6,16.2C14.6,15.45 13.35,15 12,15C10.65,15 9.4,15.45 8.4,16.2L12,21M12,3C7.95,3 4.21,4.34 1.2,6.6L3,9C5.5,7.12 8.62,6 12,6C15.38,6 18.5,7.12 21,9L22.8,6.6C19.79,4.34 16.05,3 12,3M12,9C9.3,9 6.81,9.89 4.8,11.4L6.6,13.8C8.1,12.67 9.97,12 12,12C14.03,12 15.9,12.67 17.4,13.8L19.2,11.4C17.19,9.89 14.7,9 12,9Z", oo = "M2.28,3L1,4.27L2.47,5.74C2.04,6 1.61,6.29 1.2,6.6L3,9C3.53,8.6 4.08,8.25 4.66,7.93L6.89,10.16C6.15,10.5 5.44,10.91 4.8,11.4L6.6,13.8C7.38,13.22 8.26,12.77 9.2,12.47L11.75,15C10.5,15.07 9.34,15.5 8.4,16.2L12,21L14.46,17.73L17.74,21L19,19.72M12,3C9.85,3 7.8,3.38 5.9,4.07L8.29,6.47C9.5,6.16 10.72,6 12,6C15.38,6 18.5,7.11 21,9L22.8,6.6C19.79,4.34 16.06,3 12,3M12,9C11.62,9 11.25,9 10.88,9.05L14.07,12.25C15.29,12.53 16.43,13.07 17.4,13.8L19.2,11.4C17.2,9.89 14.7,9 12,9Z", lo = "M21,5H3V7H21V5M3,19H10V17H3V19M3,13H18C19,13 20,13.43 20,15C20,16.57 19,17 18,17H16V15L12,18L16,21V19H18C20.95,19 22,17.73 22,15C22,12.28 21,11 18,11H3V13Z";
function M(e, t) {
  const a = ({ className: n, title: i, ...s }) => /* @__PURE__ */ r(
    "svg",
    {
      viewBox: "0 0 24 24",
      width: "24",
      height: "24",
      fill: "currentColor",
      "aria-hidden": i ? void 0 : !0,
      role: i ? "img" : void 0,
      className: n,
      ...s,
      children: [
        i && /* @__PURE__ */ r("title", { children: i }),
        /* @__PURE__ */ r("path", { d: e })
      ]
    }
  );
  return a.displayName = t, a;
}
const co = M(Zs, "Activity"), We = M(rs, "AirConditioner"), gt = M(ns, "AlertCircle"), At = M(is, "AlertOctagon"), te = M(ss, "AlertTriangle"), Fr = M(ls, "ArrowDown"), uo = M(ds, "ArrowUpCircle");
M(ps, "Ban");
M(us, "Bug");
const ho = M(hs, "Cable");
M(ms, "Calendar");
const se = M(fs, "Check"), _e = M(gs, "CheckCircle2"), $e = M(bs, "ChevronDown"), mo = M(vs, "ChevronRight");
M(ws, "ChevronUp");
const Va = M(ys, "Circle"), Pr = M(_s, "Clock"), ia = M(As, "Copy"), po = M(xs, "Cpu"), zr = M(Ms, "Download"), Te = M(ao, "FileText"), Ir = M(Vs, "FileUp");
M(eo, "GitBranch");
M(Rs, "HardDrive");
const Br = M(Ds, "History"), ie = M(Es, "Info");
M(Os, "Layers");
const X = M(Fs, "Loader2"), fo = M(zs, "Lock"), go = M(Ps, "LockOpen");
M(cs, "Maximize2");
M(os, "Minimize2");
const bo = M(Ts, "MoreVertical"), vo = M(Bs, "Pause"), wo = M(js, "Play"), xo = M(Ws, "Plus");
M(Ys, "Radio");
const yo = M(qs, "RefreshCw"), Pe = M(Gs, "RotateCcw");
M(Ks, "RotateCw");
const _o = M(Ss, "Save"), sa = M(Is, "Search"), ko = M(Xs, "Send"), Ur = M(Us, "Pencil"), jr = M(Cs, "Settings"), No = M(Js, "ShieldAlert"), Wr = M(Qs, "ShieldCheck");
M(no, "Sliders");
M(Hs, "Sparkles");
const Co = M(to, "SwapHorizontal"), oa = M(Ls, "Terminal"), la = M(ro, "Trash2"), Lo = M(io, "Undo"), Zr = M(Ns, "UploadCloud");
M(so, "Wifi");
const Yr = M(oo, "WifiOff"), Ao = M(lo, "WrapText"), bt = M(ks, "X");
M($s, "Zap");
function So(e, t) {
  const a = e === "verifying_slot", [n, i] = A(null), [s, o] = A(() => Date.now());
  return B(() => {
    if (!a) {
      i(null);
      return;
    }
    i((c) => c ?? { startedAt: Date.now(), total: null }), o(Date.now());
    const l = setInterval(() => o(Date.now()), 1e3);
    return () => clearInterval(l);
  }, [a]), B(() => {
    a && t && t > 0 && i((l) => l && l.total === null ? { ...l, total: t } : l);
  }, [a, t]), n ? { elapsed: Math.max(0, Math.floor((s - n.startedAt) / 1e3)), total: n.total } : null;
}
function Ho(e) {
  if (e.total === null) return `${e.elapsed} s`;
  const t = e.total - e.elapsed;
  return t > 0 ? `${t} s left` : "Almost done";
}
const vt = ({ state: e, progress: t, probationS: a, extended: n = !1, compact: i = !1 }) => {
  const s = Yi(e), o = pe[Math.max(0, Math.min(s, pe.length - 1))], l = e === "flashing", c = So(e, n ? null : a), u = n && e === "verifying_slot" ? { label: "waiting for Wi-Fi" } : c ? { label: Ho(c) } : null;
  return i ? /* @__PURE__ */ r("div", { className: "w-full min-w-0 space-y-1.5", children: [
    /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2 text-sm", children: [
      /* @__PURE__ */ r("span", { className: "flex items-center gap-2 min-w-0 text-ha-text", children: [
        /* @__PURE__ */ r(X, { className: "h-4 w-4 animate-spin text-info shrink-0" }),
        /* @__PURE__ */ r("span", { className: "truncate", children: [
          o ? o.label : "Preparing",
          "…"
        ] }),
        u && /* @__PURE__ */ r("span", { className: "text-ha-muted shrink-0 tabular-nums", children: [
          "· ",
          u.label
        ] })
      ] }),
      /* @__PURE__ */ r("span", { className: "text-xs text-ha-muted shrink-0", children: [
        "Step ",
        Math.max(1, s + 1),
        " of ",
        pe.length
      ] })
    ] }),
    l && /* @__PURE__ */ r(Fe, { value: t, className: "h-1.5 border-0" })
  ] }) : /* @__PURE__ */ r("div", { className: "space-y-3", children: [
    /* @__PURE__ */ r("ol", { className: "space-y-2.5", children: pe.map((d, m) => {
      const p = m < s, h = m === s;
      return /* @__PURE__ */ r("li", { className: "flex items-center gap-3 text-sm", children: [
        /* @__PURE__ */ r(
          "span",
          {
            className: y(
              "h-6 w-6 rounded-full flex items-center justify-center shrink-0 border",
              p && "bg-ok text-primary-foreground border-ok",
              h && "border-info text-info",
              !p && !h && "border-ha-border text-ha-muted"
            ),
            children: p ? /* @__PURE__ */ r(se, { className: "h-4 w-4" }) : h ? /* @__PURE__ */ r(X, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ r("span", { className: "text-xs", children: m + 1 })
          }
        ),
        /* @__PURE__ */ r("span", { className: y(h ? "text-ha-text font-medium" : p ? "text-ha-text" : "text-ha-muted"), children: [
          d.label,
          h && d.key === "install" ? ` (${Math.round(t)}%)` : "",
          h && u && d.key === "check" && /* @__PURE__ */ r("span", { className: "font-normal text-info tabular-nums", children: [
            " · ",
            u.label
          ] })
        ] })
      ] }, d.key);
    }) }),
    o && s >= 0 && s < pe.length && /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: o.hint })
  ] });
}, To = oe(
  ({ className: e, variant: t = "default", padding: a = "default", ...n }, i) => {
    const s = {
      default: "bg-ha-card border-ha-border text-ha-text shadow-sm",
      subtle: "bg-ha-card-subtle border-ha-border/60 text-ha-text",
      ghost: "bg-transparent border-transparent text-ha-text",
      warning: "bg-gradient-to-br from-warn/10 via-ha-card to-ha-card border-warn/30 text-ha-text shadow-sm",
      alert: "bg-fault/10 border-fault/30 text-fault"
    }, o = {
      none: "p-0",
      sm: "p-2.5 sm:p-3",
      default: "p-3.5 sm:p-[18px]",
      lg: "p-4 sm:p-6"
    };
    return /* @__PURE__ */ r(
      "div",
      {
        ref: i,
        className: y(
          "rounded-xl border transition-all font-sans",
          s[t],
          o[a],
          e
        ),
        ...n
      }
    );
  }
);
To.displayName = "OpenCard";
const Mo = ({
  variant: e = "warning",
  icon: t,
  title: a,
  description: n,
  actions: i,
  className: s
}) => /* @__PURE__ */ r(
  "div",
  {
    className: y(
      "rounded-xl border p-3.5 sm:p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-sans",
      {
        warning: "bg-warn/10 border-warn/30 text-warn",
        error: "bg-fault/10 border-fault/30 text-fault",
        info: "bg-info/10 border-info/30 text-info",
        success: "bg-ok/10 border-ok/30 text-ok"
      }[e],
      s
    ),
    children: [
      /* @__PURE__ */ r("div", { className: "flex items-start gap-3 min-w-0", children: [
        t && /* @__PURE__ */ r("div", { className: "shrink-0 mt-0.5 sm:mt-0", children: t }),
        /* @__PURE__ */ r("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ r("div", { className: "text-sm font-semibold", children: a }),
          n && /* @__PURE__ */ r("div", { className: "text-xs opacity-90 mt-0.5", children: n })
        ] })
      ] }),
      i && /* @__PURE__ */ r("div", { className: "shrink-0 flex items-center gap-2 self-start sm:self-center", children: i })
    ]
  }
), ca = Jt({}), Vo = ({ open: e, onOpenChange: t, children: a }) => /* @__PURE__ */ r(ca.Provider, { value: { open: e, onOpenChange: t }, children: a }), qr = oe(({ className: e, ...t }, a) => {
  const { onOpenChange: n } = Ie(ca);
  return /* @__PURE__ */ r(
    "div",
    {
      ref: a,
      onClick: () => n?.(!1),
      className: y(
        "fixed inset-0 z-50 bg-black/80 transition-opacity animate-in fade-in duration-150",
        e
      ),
      ...t
    }
  );
});
qr.displayName = "DialogOverlay";
const $o = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
  full: "max-w-6xl"
}, Gr = oe(({ className: e, children: t, size: a = "md", overlayClassName: n, ...i }, s) => {
  const { open: o, onOpenChange: l } = Ie(ca), c = fi();
  if (B(() => {
    if (!o) return;
    const d = (m) => {
      m.key === "Escape" && l?.(!1);
    };
    return window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d);
  }, [o, l]), !o) return null;
  const u = /* @__PURE__ */ r(
    "div",
    {
      className: y(
        "fixed inset-0 z-50 overflow-y-auto overscroll-contain p-2 sm:p-4 md:p-6 flex min-h-full items-center justify-center",
        n
      ),
      children: [
        /* @__PURE__ */ r(qr, {}),
        /* @__PURE__ */ r(
          "div",
          {
            ref: s,
            role: "dialog",
            "aria-modal": "true",
            className: y(
              "relative z-50 flex flex-col w-full my-auto min-h-0",
              // Responsive max height preventing off-screen overflow on mobile
              "max-h-[calc(100vh-1.5rem)] max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100vh-3rem)] sm:max-h-[calc(100dvh-3rem)]",
              // Size tiers
              $o[a],
              // Theme styling
              "border border-ha-border bg-ha-card text-ha-text shadow-2xl rounded-2xl sm:rounded-xl",
              // Internal spacing
              "p-4 sm:p-6 gap-3 sm:gap-4",
              // Layout/paint containment: reflow inside the dialog never invalidates the page behind it.
              "[contain:layout_paint_style]",
              // Entrance animation
              "animate-in zoom-in-95 fade-in duration-150",
              e
            ),
            ...i,
            children: [
              t,
              /* @__PURE__ */ r(
                "button",
                {
                  type: "button",
                  onClick: () => l?.(!1),
                  "aria-label": "Close dialog",
                  className: "absolute right-3 top-3 sm:right-4 sm:top-4 z-10 rounded-lg p-1.5 text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle transition-colors focus:outline-none focus:ring-1 focus:ring-ha-primary",
                  children: [
                    /* @__PURE__ */ r(bt, { className: "h-4 w-4" }),
                    /* @__PURE__ */ r("span", { className: "sr-only", children: "Close" })
                  ]
                }
              )
            ]
          }
        )
      ]
    }
  );
  return c ? vr(u, c) : u;
});
Gr.displayName = "DialogContent";
const Kr = ({
  className: e,
  ...t
}) => /* @__PURE__ */ r(
  "div",
  {
    className: y(
      "flex-1 min-h-0 overflow-y-auto overscroll-contain pr-1 -mr-1",
      e
    ),
    ...t
  }
);
Kr.displayName = "DialogBody";
const Xr = ({
  className: e,
  ...t
}) => /* @__PURE__ */ r(
  "div",
  {
    className: y(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      e
    ),
    ...t
  }
);
Xr.displayName = "DialogHeader";
const Jr = ({
  className: e,
  ...t
}) => /* @__PURE__ */ r(
  "div",
  {
    className: y(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      e
    ),
    ...t
  }
);
Jr.displayName = "DialogFooter";
const Qr = oe(({ className: e, ...t }, a) => /* @__PURE__ */ r(
  "h2",
  {
    ref: a,
    className: y(
      "text-lg font-medium leading-none tracking-tight text-foreground",
      e
    ),
    ...t
  }
));
Qr.displayName = "DialogTitle";
const en = oe(({ className: e, ...t }, a) => /* @__PURE__ */ r(
  "p",
  {
    ref: a,
    className: y("text-sm text-muted-foreground", e),
    ...t
  }
));
en.displayName = "DialogDescription";
const $a = {
  e: "right-0 top-4 bottom-4 w-2 cursor-ew-resize",
  w: "left-0 top-4 bottom-4 w-2 cursor-ew-resize",
  s: "bottom-0 left-4 right-4 h-2 cursor-ns-resize",
  se: "bottom-0 right-0 h-5 w-5 cursor-nwse-resize",
  sw: "bottom-0 left-0 h-5 w-5 cursor-nesw-resize"
}, Ro = ({
  handleProps: e,
  className: t
}) => /* @__PURE__ */ r("div", { className: y("hidden sm:block", t), "aria-hidden": !0, children: [
  Object.keys($a).map((a) => /* @__PURE__ */ r(
    "div",
    {
      "data-edge": a,
      title: "Drag to resize · double-click to reset",
      className: y("absolute z-20 touch-none select-none", $a[a]),
      ...e
    },
    a
  )),
  /* @__PURE__ */ r("span", { className: "pointer-events-none absolute bottom-1.5 right-1.5 h-2.5 w-2.5 border-b-2 border-r-2 border-ha-muted/50 rounded-br-sm" })
] });
function Do(e) {
  if (!e) return null;
  try {
    const t = JSON.parse(localStorage.getItem(e) ?? "null");
    return t && Number.isFinite(t.w) && Number.isFinite(t.h) ? { w: t.w, h: t.h } : null;
  } catch {
    return null;
  }
}
function St(e, t) {
  if (e)
    try {
      t ? localStorage.setItem(e, JSON.stringify(t)) : localStorage.removeItem(e);
    } catch {
    }
}
const Ra = (e, t, a) => Math.min(Math.max(e, t), Math.max(t, a));
function Eo({
  minWidth: e = 560,
  minHeight: t = 420,
  margin: a = 24,
  storageKey: n
} = {}) {
  const i = K(null), s = K(null), [o, l] = A(() => Do(n)), [c, u] = A(!1), d = (g, f) => {
    g.style.width = `${f.w}px`, g.style.height = `${f.h}px`;
  }, m = J(() => {
    const g = (f, b) => {
      const w = s.current;
      if (!w) return;
      cancelAnimationFrame(w.raf), s.current = null, f.currentTarget.releasePointerCapture?.(f.pointerId), u(!1);
      const x = i.current;
      x && (delete x.dataset.resizing, x.style.willChange = ""), b && w.moved && (x && d(x, w.next), l(w.next), St(n, w.next));
    };
    return {
      onPointerDown: (f) => {
        const b = i.current;
        if (f.button !== 0 || !b) return;
        const w = b.getBoundingClientRect();
        s.current = {
          edge: f.currentTarget.dataset.edge,
          startX: f.clientX,
          startY: f.clientY,
          startW: w.width,
          startH: w.height,
          next: { w: w.width, h: w.height },
          moved: !1,
          raf: 0
        }, f.currentTarget.setPointerCapture(f.pointerId), f.preventDefault();
      },
      onPointerMove: (f) => {
        const b = s.current, w = i.current;
        if (!b || !w) return;
        const x = f.clientX - b.startX, v = f.clientY - b.startY;
        let { w: L, h: T } = b.next;
        b.edge.includes("e") && (L = b.startW + 2 * x), (b.edge === "w" || b.edge === "sw") && (L = b.startW - 2 * x), b.edge.includes("s") && (T = b.startH + 2 * v), b.next = {
          w: Ra(L, e, window.innerWidth - a * 2),
          h: Ra(T, t, window.innerHeight - a * 2)
        }, b.moved || (b.moved = !0, w.style.maxWidth = "none", w.style.willChange = "width, height", w.dataset.resizing = "true", u(!0)), b.raf || (b.raf = requestAnimationFrame(() => {
          b.raf = 0, d(w, b.next);
        }));
      },
      onPointerUp: (f) => g(f, !0),
      onPointerCancel: (f) => g(f, !1),
      onDoubleClick: () => {
        l(null), St(n, null);
      }
    };
  }, [e, t, a, n]), p = J(
    () => o ? { width: `min(${o.w}px, 100%)`, height: o.h, maxWidth: "none" } : void 0,
    [o]
  ), h = G(() => {
    l(null), St(n, null);
  }, [n]);
  return {
    /** Attach to the dialog box (OpenModal `contentRef`). */
    ref: i,
    /** Apply to the dialog box (OpenModal `contentStyle`). */
    style: p,
    handleProps: m,
    /** True once the user has set a size (or is dragging): content should fill the box. */
    fixed: o !== null || c,
    reset: h
  };
}
const ae = ({
  open: e,
  onOpenChange: t,
  size: a = "md",
  title: n,
  subtitle: i,
  icon: s,
  iconClassName: o,
  badge: l,
  headerActions: c,
  footer: u,
  children: d,
  className: m,
  bodyClassName: p,
  resizable: h
}) => {
  const g = Eo(typeof h == "object" ? h : {}), f = !!h, b = f && g.fixed;
  return /* @__PURE__ */ r(Vo, { open: e, onOpenChange: t, children: /* @__PURE__ */ r(
    Gr,
    {
      ref: f ? g.ref : void 0,
      style: f ? g.style : void 0,
      size: a,
      className: y("overflow-hidden", m),
      children: [
        (n || s || i || c) && /* @__PURE__ */ r(Xr, { className: "border-b border-ha-border pb-3 sm:pb-4 text-left", children: /* @__PURE__ */ r("div", { className: "flex flex-wrap items-start justify-between gap-3 pr-8", children: [
          /* @__PURE__ */ r("div", { className: "flex items-start gap-2.5 sm:gap-3 min-w-0", children: [
            s && /* @__PURE__ */ r(
              "div",
              {
                className: y(
                  "h-9 w-9 sm:h-10 sm:w-10 rounded-xl shrink-0 flex items-center justify-center border border-ha-border bg-ha-card-subtle text-ha-primary",
                  o
                ),
                children: s
              }
            ),
            /* @__PURE__ */ r("div", { className: "min-w-0 space-y-0.5", children: [
              n && /* @__PURE__ */ r(Qr, { className: "text-sm sm:text-base font-medium text-ha-text flex flex-wrap items-center gap-2", children: [
                /* @__PURE__ */ r("span", { children: n }),
                l
              ] }),
              i && /* @__PURE__ */ r(en, { className: "text-xs text-ha-muted leading-relaxed line-clamp-2 sm:line-clamp-none", children: i })
            ] })
          ] }),
          c && /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5 shrink-0 self-center", children: c })
        ] }) }),
        d && /* @__PURE__ */ r(Kr, { className: y("py-1", b && "flex flex-col", p), children: typeof d == "function" ? d({ fixed: b }) : d }),
        u && /* @__PURE__ */ r(Jr, { className: "pt-2 sm:pt-3 border-t border-ha-border", children: u }),
        f && /* @__PURE__ */ r(Ro, { handleProps: g.handleProps })
      ]
    }
  ) });
};
function Da(e) {
  return e == null || e === "" || e === "unknown" || e === "None" || e === "—" || e === "N/A" || typeof e == "number" && isNaN(e);
}
const ge = ({
  value: e,
  format: t,
  unit: a,
  placeholder: n = "—",
  isMismatch: i = !1,
  mismatchReason: s,
  className: o,
  placeholderClassName: l,
  title: c
}) => {
  if (Da(e))
    return /* @__PURE__ */ r(
      "span",
      {
        className: y("text-ha-muted/60 font-mono select-none tracking-widest", l, o),
        title: c || "No telemetry received from node",
        children: n
      }
    );
  const u = t ? t(e) : e;
  return Da(u) ? /* @__PURE__ */ r(
    "span",
    {
      className: y("text-ha-muted/60 font-mono select-none tracking-widest", l, o),
      title: c || "No telemetry received from node",
      children: n
    }
  ) : /* @__PURE__ */ r(
    "span",
    {
      className: y(
        "inline-flex items-center gap-1",
        i && "text-warn font-semibold",
        o
      ),
      title: i ? s || "Telemetry mismatch detected" : c,
      children: [
        /* @__PURE__ */ r("span", { children: [
          u,
          a ? ` ${a}` : ""
        ] }),
        i && /* @__PURE__ */ r(
          "span",
          {
            className: "inline-block w-1.5 h-1.5 rounded-full bg-warn shrink-0",
            title: s || "Mismatch detected"
          }
        )
      ]
    }
  );
}, Oo = ({
  icon: e,
  title: t,
  description: a,
  badge: n,
  children: i,
  disabled: s = !1,
  onClick: o,
  className: l,
  noBorder: c = !1
}) => /* @__PURE__ */ r(
  "div",
  {
    onClick: s ? void 0 : o,
    className: y(
      "py-3 sm:py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4",
      !c && "border-b border-ha-border/60",
      s && "opacity-50 pointer-events-none",
      o && !s && "cursor-pointer hover:bg-ha-card-subtle/40 -mx-2 px-2 rounded-lg transition-colors",
      l
    ),
    children: [
      /* @__PURE__ */ r("div", { className: "flex items-start gap-3 min-w-0 flex-1", children: [
        e && /* @__PURE__ */ r("div", { className: "h-8 w-8 rounded-lg shrink-0 flex items-center justify-center border border-ha-border bg-ha-card-subtle text-ha-primary mt-0.5", children: e }),
        /* @__PURE__ */ r("div", { className: "min-w-0 space-y-0.5", children: [
          /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-2", children: [
            /* @__PURE__ */ r("span", { className: "text-xs sm:text-sm font-semibold text-ha-text tracking-tight", children: t }),
            n
          ] }),
          a && /* @__PURE__ */ r("p", { className: "text-xs sm:text-xs text-ha-muted leading-relaxed", children: a })
        ] })
      ] }),
      /* @__PURE__ */ r("div", { className: "shrink-0 flex items-center justify-end self-end sm:self-center", children: i })
    ]
  }
), Xe = ({ label: e, children: t, action: a }) => /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-3 py-1.5 text-sm min-h-[36px]", children: [
  /* @__PURE__ */ r("span", { className: "text-ha-muted w-28 shrink-0", children: e }),
  /* @__PURE__ */ r("span", { className: "flex-1 min-w-0 break-words select-text", children: t }),
  a && /* @__PURE__ */ r("span", { className: "shrink-0", children: a })
] }), tn = ({ value: e, label: t, className: a }) => {
  const [n, i] = A(!1), s = K(void 0);
  return B(() => () => clearTimeout(s.current), []), /* @__PURE__ */ r(
    "button",
    {
      type: "button",
      onClick: async (l) => {
        l.stopPropagation();
        try {
          await navigator.clipboard?.writeText(e), i(!0), clearTimeout(s.current), s.current = setTimeout(() => i(!1), 1500);
        } catch {
        }
      },
      title: n ? "Copied" : `Copy${t ? ` ${t}` : ""}`,
      "aria-label": n ? "Copied" : `Copy ${t ?? e}`,
      className: y(
        "allow-offline shrink-0 p-1 rounded text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle transition-colors",
        a
      ),
      children: n ? /* @__PURE__ */ r(se, { className: "h-4 w-4 text-ok" }) : /* @__PURE__ */ r(ia, { className: "h-4 w-4" })
    }
  );
}, Fo = ({ value: e, label: t, mono: a, className: n }) => /* @__PURE__ */ r("span", { className: y("inline-flex items-center gap-1 min-w-0", n), children: [
  /* @__PURE__ */ r("span", { className: y("truncate select-text", a && "font-mono"), children: e }),
  /* @__PURE__ */ r(tn, { value: e, label: t })
] }), Po = {
  ok: "bg-ok text-ok",
  info: "bg-info text-info",
  warn: "bg-warn text-warn",
  fault: "bg-fault text-fault",
  muted: "bg-ha-muted text-ha-muted"
}, Ze = ({ tone: e, pulse: t = "none", label: a, className: n }) => /* @__PURE__ */ r(
  "span",
  {
    role: a ? "img" : void 0,
    "aria-label": a,
    "aria-hidden": a ? void 0 : !0,
    title: a,
    "data-pulse": t,
    className: y("presence-dot inline-block h-2 w-2 shrink-0 rounded-full", Po[e], n)
  }
), zo = /* @__PURE__ */ new Set(["", "unknown", "—"]);
function an(e) {
  return typeof e == "number" ? e : typeof e == "string" && /^\d+$/.test(e.trim()) ? parseInt(e, 10) : null;
}
function rn(e) {
  if (e == null) return;
  const t = String(e).trim();
  return zo.has(t) ? void 0 : t;
}
const Io = {
  0: "Unknown",
  1: "eFuse (locked)",
  2: "Factory data",
  3: "Unprovisioned"
};
function Bo(e) {
  const t = an(e);
  return t !== null ? Io[t] : rn(e);
}
function Uo(e) {
  if (an(e) === null)
    return rn(e);
}
const da = { official: "Official", community: "Community", local: "Local build" };
function wt(e) {
  const t = e.advanced_telemetry ?? {}, a = ta(t.commit ?? t.git_commit), n = !!(a && a.endsWith("-dirty")), i = typeof t.official_build == "boolean" ? t.official_build : e.official_build, s = typeof t.is_community == "boolean" ? t.is_community : e.is_community;
  return { kind: n ? "local" : i === !0 ? "official" : i === !1 || s === !0 ? "community" : null, commit: a ? a.replace(/-dirty$/, "") : null, dirty: n };
}
const jo = { stable: "Stable", prerelease: "Early access" };
function Wo(e) {
  const t = (e ?? "").trim().replace(/^v/i, "");
  return /^\d+\.\d+\.\d+/.test(t) ? /^\d+\.\d+\.\d+-/.test(t) ? "prerelease" : "stable" : null;
}
function dt(e) {
  const { kind: t } = wt(e);
  if (t === "official") {
    const a = Wo(e.installed_version);
    return a ? jo[a] : null;
  }
  return t ? da[t] : null;
}
const Zo = {
  bootable: "Ready to revert",
  empty: "Empty",
  invalid: "Not a valid image",
  condemned: "Failed its trial"
}, Yo = {
  none: null,
  rollback: "Rolled back after a failed trial",
  revert: "Reverted to the previous firmware",
  first_install: "First install",
  brand_switch: "AC brand changed",
  update: "Updated",
  downgrade: "Downgraded",
  rebuild: "Rebuilt"
}, qo = (e) => e.charAt(0).toUpperCase() + e.slice(1);
function ua(e) {
  if (!e || !e.brand && !e.version) return null;
  const t = [e.brand ? qo(e.brand) : null, e.version].filter(Boolean).join(" "), a = ta(e.commit);
  return a ? `${t} (${a})` : t;
}
function Go(e) {
  return e ? Zo[e] ?? null : null;
}
function Ko(e) {
  return e ? Yo[e] ?? null : null;
}
function Xo(e) {
  if (!e) return "The adapter has not reported its previous firmware yet.";
  if (e.can_revert) {
    const t = ua(e);
    return t ? `Switch back to ${t}.` : "Switch back to the firmware in the other slot.";
  }
  switch (e.status) {
    case "empty":
      return "No previous firmware is stored on the adapter.";
    case "invalid":
    case "condemned":
      return "The other slot holds no firmware that can be started.";
    default:
      return "The adapter has not reported its previous firmware yet.";
  }
}
function Jo(e) {
  return e.revert_changes_brand === !0 ? "The AC protocol will change, and the saved connection recipe will be reset." : null;
}
const P = zt, Y = (e) => {
  if (e == null) return null;
  const t = String(e).trim();
  return t && t !== "unknown" && t !== "None" ? t : null;
}, ee = (...e) => {
  const t = e.filter(Boolean);
  return t.length ? t.join(" · ") : null;
}, Qo = { virgin: "Not done yet", configured: "Done" }, el = ["", "Weak", "Fair", "Good", "Excellent"], tl = {
  synced: { label: "Connected" },
  boot_grace: { label: "Starting up" },
  cable_disconnected: {
    label: "No response",
    tone: "fault",
    hint: "Check the cable is plugged in and the indoor unit is powered."
  },
  polarity_inverted: {
    label: "Data lines swapped",
    tone: "fault",
    hint: "Swap the A/B (or +/−) wires at the connector."
  },
  polarity_healed: { label: "Connected (polarity corrected)" },
  noisy: { label: "Noisy signal", tone: "warn", hint: "Check for loose wiring or interference." },
  parity_error: { label: "Corrupted data", tone: "warn", hint: "Check cable shielding and grounding." },
  protocol_mismatch: {
    label: "Different protocol detected",
    tone: "warn",
    hint: "The AC is talking, but not in the selected brand's protocol."
  },
  safe_recovery: {
    label: "Control switched off after repeated errors",
    tone: "fault",
    hint: "The AC keeps its last setting and runs on its own. Restart the adapter to resume control."
  }
};
function al(e) {
  return e.is_online === !1 || e.telemetry_state === "off" ? "Paused" : typeof e.effective_interval_s == "number" && e.effective_interval_s > 0 ? `Every ${e.effective_interval_s.toFixed(1)} s${e.is_focused ? " (live)" : ""}` : null;
}
function ha(e, t) {
  const a = e.advanced_telemetry || {}, n = e.is_online !== !1, i = e.recipe?.active ?? null, s = P(a.wifi_rssi ?? a.initial_rssi), o = Mr(s), l = Be(e.last_seen, t, {
    withRelative: !0,
    fallback: e.last_seen_formatted ?? null
  }), c = String(a.bus_status || e.bus_status || "").toLowerCase(), u = tl[c] ?? (c ? { label: c.replace(/_/g, " ") } : null), d = P(a.framing_errors), m = P(a.parity_errors), p = P(a.fifo_overflows), h = P(a.break_detects), g = [d, m, p, h].reduce((_t, Ln) => _t + (Ln ?? 0), 0), f = [d, m, p, h].some((_t) => _t !== null), b = ee(Y(a.hvac_integration), Y(a.hvac_lib_version)), w = P(a.supply_voltage), x = a.power_fault === !0, v = P(a.brownouts), L = P(a.v_cold_mv), T = P(a.v_post_rf_mv), N = P(a.voltage_dip_mv), V = P(a.peak_noise_mv), E = P(a.free_heap_kb), F = P(a.min_heap_kb), k = P(a.free_block_kb), S = P(a.heap_frag_pct), $ = P(a.unstable_boots), z = P(a.nvs_used), U = P(a.nvs_total), H = P(a.nvs_ns), I = P(a.internal_temp_c), j = Y(a.identity_status), Q = j === "signed" || j === "genuine_calibrated" || j === "genuine_signed", yt = j === "signed" || j === "genuine_calibrated" || j === "genuine_signed" ? "Signed" : j === "unsigned" ? "Unsigned" : j === "unknown_revision" ? "Unknown hardware revision" : j?.replace(/_/g, " ") ?? null, ke = wt(e), Ne = e.previous_firmware, Ge = Rr(a.wifi_gate), Cn = Y(e.board_rev) ?? (Y(a.board_rev) ? `Rev ${Y(a.board_rev)}` : null);
  return [
    {
      key: "connection",
      title: "Connection",
      fields: [
        { key: "status", label: "Status", value: n ? ee("Online", l && `updated ${l}`) : ee("Offline", l && `last seen ${l}`), tone: n ? void 0 : "warn", ok: n },
        {
          key: "wifi",
          label: "Wi‑Fi",
          value: o.raw ? `${el[o.bars]} (${o.raw})` : null,
          tone: o.bars === 1 ? "warn" : void 0,
          ok: o.bars >= 3,
          hint: o.bars === 1 ? "Weak signal can delay commands. Consider moving the access point closer." : void 0
        },
        { key: "ip", label: "IP address", value: Y(e.host), code: !0 },
        { key: "wifi_check", label: "Wi‑Fi check", value: Ge?.label ?? null, tone: Ge?.tone, ok: Ge?.ok, hint: Ge?.hint, advanced: !0 },
        { key: "wifi_aps", label: "Networks seen", value: P(a.wifi_aps) !== null ? String(P(a.wifi_aps)) : null, advanced: !0 },
        { key: "wifi_own", label: "Your network visible", value: typeof a.wifi_own_ssid == "boolean" ? a.wifi_own_ssid ? "Yes" : "No" : null, advanced: !0 },
        { key: "wifi_reason", label: "Last Wi‑Fi disconnect code", value: P(a.wifi_last_reason) !== null ? String(P(a.wifi_last_reason)) : null, code: !0, advanced: !0 },
        { key: "uptime", label: "Running for", value: Tr(P(a.uptime_s)) },
        { key: "refresh", label: "Refresh rate", value: al(e), advanced: !0 },
        { key: "ports", label: "Ports", value: ee(`API ${e.api_port ?? "—"}`, `OTA ${e.ota_port}`, e.diag_port ? `Terminal ${e.diag_port}` : null), advanced: !0 }
      ]
    },
    {
      key: "bus",
      title: "AC connection",
      fields: [
        { key: "link", label: "Link", value: u?.label ?? null, tone: u?.tone, ok: c === "synced" || c === "polarity_healed", hint: u?.hint },
        {
          key: "errors",
          label: "Transmission errors",
          value: f ? g === 0 ? "None" : `${g}` : null,
          tone: g > 0 ? "warn" : void 0,
          ok: f && g === 0,
          hint: g > 0 ? ee(
            d ? `${d} framing` : null,
            m ? `${m} parity` : null,
            p ? `${p} overflow` : null,
            h ? `${h} line breaks` : null
          ) ?? void 0 : void 0
        },
        { key: "latency", label: "Response time", value: P(a.latency_ms) !== null ? `${P(a.latency_ms)} ms` : null },
        {
          key: "recipe",
          label: "Connection profile",
          // Firmware reports the recipe id in `recipe` (LAYERED builds) or `driver` (older builds).
          value: ft(e.recipe) ?? Y(a.recipe) ?? Y(a.driver)
        },
        { key: "inversion", label: "Line inversion", value: i ? He(i.uart) : null, advanced: !0 },
        {
          key: "format",
          label: "Data format",
          value: i ? ct(i.uart) : P(a.baud) !== null ? `${P(a.baud)} baud` : null,
          advanced: !0
        },
        { key: "library", label: "Protocol library", value: b, advanced: !0 },
        { key: "noise", label: "Peak line noise", value: V !== null ? `${V} mV` : null, advanced: !0 }
      ]
    },
    {
      key: "power",
      title: "Power",
      fields: [
        {
          key: "supply",
          label: "Supply voltage",
          value: w !== null ? `${w.toFixed(2)} V` : null,
          tone: x ? "fault" : void 0,
          ok: w !== null && !x && Ci(w).label === "OK",
          hint: x ? "Out of range. Check the cable and connector." : void 0
        },
        {
          key: "brownouts",
          label: "Brownouts",
          value: v !== null ? String(v) : null,
          tone: v && v > 0 ? "warn" : void 0,
          hint: v && v > 0 ? "The supply dipped low enough to reset the adapter." : void 0
        },
        { key: "cold", label: "Voltage at power-on", value: L !== null ? `${(L / 1e3).toFixed(2)} V` : null, advanced: !0 },
        { key: "post_rf", label: "Voltage with Wi‑Fi on", value: T !== null ? `${(T / 1e3).toFixed(2)} V` : null, advanced: !0 },
        { key: "dip", label: "Largest dip under load", value: N !== null ? `${N} mV` : null, tone: N !== null && N > 300 ? "warn" : void 0, advanced: !0 },
        { key: "divider", label: "ADC divider", value: Y(a.adc_divider), advanced: !0 },
        { key: "power_status", label: "Power status", value: Y(a.power_status)?.replace(/_/g, " ") ?? null, advanced: !0 }
      ]
    },
    {
      key: "firmware",
      title: "Firmware",
      fields: [
        { key: "version", label: "Version", value: ee(Y(e.installed_version), dt(e)) },
        { key: "slot", label: "Running partition", value: Y(e.active_slot), code: !0 },
        {
          key: "trial",
          label: "Trial run",
          value: e.trial_active ? e.trial_extended ? "Waiting for Wi-Fi to confirm stability" : ee("Checking stability", e.trial_remaining_s ? `${e.trial_remaining_s} s left` : null) : null,
          advanced: !0
        },
        { key: "sealed", label: "Verified by", value: $r(a.seal_reason), advanced: !0 },
        { key: "prev_fw", label: "Previous firmware", value: ee(ua(Ne), Go(Ne?.status)), advanced: !0 },
        { key: "last_change", label: "Last firmware change", value: Ko(Ne?.last_change), advanced: !0 },
        { key: "commit", label: "Commit", value: ta(a.commit) ?? null, code: !0, advanced: !0 },
        { key: "branch", label: "Branch", value: Y(a.branch), code: !0, advanced: !0 },
        { key: "built", label: "Built", value: Li(a.build_time, t), advanced: !0 },
        { key: "official", label: "Official build", value: ke.kind === null ? null : ke.kind === "official" ? "Yes" : ke.kind === "local" ? "No (built from uncommitted changes)" : "No (community build)", ok: ke.kind === "official", advanced: !0 },
        { key: "rollbacks", label: "Automatic rollbacks", value: P(a.rollback_cnt) !== null ? String(P(a.rollback_cnt)) : null, advanced: !0 }
      ]
    },
    {
      key: "hardware",
      title: "Hardware",
      fields: [
        { key: "board", label: "Board", value: ee(Y(a.board_name), Cn) },
        { key: "mac", label: "MAC address", value: Y(e.mac), code: !0 },
        { key: "serial", label: "Serial number", value: Y(e.serial_number), code: !0 },
        { key: "identity", label: "Authenticity", value: yt, ok: Q, advanced: !0 },
        { key: "sku", label: "Hardware SKU", value: Uo(a.hw_sku) ?? null, code: !0, advanced: !0 },
        { key: "batch", label: "Manufacturing batch", value: Y(a.mfg_batch), code: !0, advanced: !0 },
        { key: "id_source", label: "Identity source", value: Bo(a.identity_source) ?? null, advanced: !0 },
        { key: "temp", label: "Chip temperature", value: I !== null ? `${I.toFixed(1)} °C` : null, tone: I !== null && I > 80 ? "warn" : void 0, advanced: !0 }
      ]
    },
    {
      key: "system",
      title: "System",
      fields: [
        { key: "reset", label: "Last restart reason", value: Y(a.reset_reason), advanced: !0 },
        { key: "boots", label: "Boot count", value: P(a.boot_count) !== null ? String(P(a.boot_count)) : null, advanced: !0 },
        { key: "unstable", label: "Crash restarts in a row", value: $ !== null ? String($) : null, tone: $ && $ > 0 ? "warn" : void 0, advanced: !0 },
        { key: "heap", label: "Free memory", value: ee(E !== null ? `${Math.round(E)} KB free` : null, F !== null ? `${Math.round(F)} KB lowest` : null), advanced: !0 },
        { key: "block", label: "Largest free block", value: ee(k !== null ? `${Math.round(k)} KB` : null, S !== null ? `${S}% fragmented` : null), advanced: !0 },
        { key: "setup", label: "Setup", value: Qo[e.setup?.state ?? ""] ?? null, advanced: !0 },
        {
          key: "nvs",
          label: "Settings storage",
          value: z !== null && U !== null ? ee(`${z} of ${U} entries used`, H !== null ? `${H} groups` : null) : null,
          advanced: !0
        },
        { key: "verbose", label: "Verbose logging", value: e.is_verbose_debug === void 0 ? null : e.is_verbose_debug ? "On" : "Off", advanced: !0 },
        { key: "entry", label: "Config entry ID", value: Y(e.entry_id), code: !0, advanced: !0 },
        { key: "node", label: "Node ID", value: Y(e.node_id), code: !0, advanced: !0 }
      ]
    }
  ];
}
const rl = ["h-1.5", "h-2.5", "h-3.5", "h-[18px]"], nn = ({
  rssi: e,
  showDbm: t = !1,
  className: a
}) => {
  const n = Mr(e);
  if (n.bars === 0)
    return /* @__PURE__ */ r("span", { className: y("text-ha-muted", a), title: "Signal strength not reported", children: "—" });
  const i = /* @__PURE__ */ r(
    "span",
    {
      role: "img",
      "aria-label": `Wi-Fi ${n.label}`,
      title: n.label,
      className: y("inline-flex items-end gap-[2px] h-[18px]", n.color),
      children: rl.map((s, o) => /* @__PURE__ */ r("span", { className: y("w-[3px] rounded-[1px] bg-current", s, o >= n.bars && "opacity-25") }, o))
    }
  );
  return t ? /* @__PURE__ */ r("span", { className: y("inline-flex items-center gap-2", a), children: [
    i,
    /* @__PURE__ */ r("span", { className: "tabular-nums", children: n.raw })
  ] }) : /* @__PURE__ */ r("span", { className: a, children: i });
}, nl = [
  ["connection", "uptime", "Running for", "text"],
  ["connection", "wifi", "Wi‑Fi", "wifi"],
  ["bus", "link", "AC link", "text"],
  ["power", "supply", "Supply", "text"],
  ["connection", "ip", "IP address", "copy"],
  ["firmware", "slot", "Partition", "text"]
], il = ({ field: e, kind: t, rssi: a }) => {
  const n = e?.value ?? null;
  if (n === null) return /* @__PURE__ */ r(ge, { value: null });
  if (t === "copy") return /* @__PURE__ */ r(Fo, { value: n, label: e?.label, mono: !0 });
  if (t === "wifi")
    return /* @__PURE__ */ r(nn, { rssi: a, showDbm: !0 });
  const i = e?.tone === "fault" ? "fault" : e?.tone === "warn" ? "warn" : e?.ok ? "ok" : null;
  return /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-2 min-w-0", children: [
    i && /* @__PURE__ */ r(Ze, { tone: i }),
    /* @__PURE__ */ r(
      "span",
      {
        className: y(
          "truncate select-text",
          e?.code && "font-mono",
          e?.tone === "warn" && "text-warn",
          e?.tone === "fault" && "text-fault"
        ),
        children: n
      }
    )
  ] });
}, sl = ({ node: e }) => {
  const t = _((s) => s.hass), a = J(() => ha(e, t), [e, t]), n = e.advanced_telemetry ?? {}, i = n.wifi_rssi ?? n.initial_rssi ?? null;
  return /* @__PURE__ */ r("dl", { className: "grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-3", children: nl.map(([s, o, l, c]) => /* @__PURE__ */ r("div", { className: "min-w-0", children: [
    /* @__PURE__ */ r("dt", { className: "text-xs text-ha-muted", children: l }),
    /* @__PURE__ */ r("dd", { className: "text-sm min-w-0", children: /* @__PURE__ */ r(il, { field: a.find((u) => u.key === s)?.fields.find((u) => u.key === o), kind: c, rssi: i }) })
  ] }, `${s}.${o}`)) });
}, ol = ({
  items: e,
  label: t = "More actions",
  className: a
}) => {
  const [n, i] = A(!1), s = K(null);
  return B(() => {
    if (!n) return;
    const o = (c) => {
      const u = c.composedPath();
      s.current && !u.includes(s.current) && i(!1);
    }, l = (c) => {
      c.key === "Escape" && i(!1);
    };
    return window.addEventListener("pointerdown", o, !0), window.addEventListener("keydown", l), () => {
      window.removeEventListener("pointerdown", o, !0), window.removeEventListener("keydown", l);
    };
  }, [n]), /* @__PURE__ */ r("div", { ref: s, className: y("relative", a), children: [
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        "aria-label": t,
        title: t,
        "aria-haspopup": "menu",
        "aria-expanded": n,
        onClick: (o) => {
          o.stopPropagation(), i((l) => !l);
        },
        className: "allow-offline h-9 w-9 rounded-full flex items-center justify-center text-ha-muted hover:bg-ha-card-subtle hover:text-ha-text transition-colors",
        children: /* @__PURE__ */ r(bo, { className: "h-5 w-5" })
      }
    ),
    n && /* @__PURE__ */ r(
      "div",
      {
        role: "menu",
        className: "absolute right-0 bottom-full mb-1 z-30 min-w-[220px] rounded-lg border border-ha-border bg-ha-card py-1 shadow-lg",
        children: e.map((o) => /* @__PURE__ */ r(R, { children: [
          o.separated && /* @__PURE__ */ r("div", { className: "my-1 h-px bg-ha-divider" }),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              role: "menuitem",
              disabled: o.disabled,
              title: o.disabled ? o.hint : void 0,
              onClick: (l) => {
                l.stopPropagation(), i(!1), o.onSelect();
              },
              className: y(
                "allow-offline w-full flex items-center gap-3 px-3 py-2 text-sm text-left transition-colors",
                "hover:bg-ha-card-subtle disabled:opacity-40 disabled:pointer-events-none",
                o.destructive ? "text-fault" : "text-ha-text"
              ),
              children: [
                o.icon && /* @__PURE__ */ r(o.icon, { className: "h-5 w-5 shrink-0 text-ha-muted" }),
                /* @__PURE__ */ r("span", { children: o.label })
              ]
            }
          )
        ] }, o.key))
      }
    )
  ] });
}, Ea = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, Oa = Hr, sn = (e, t) => (a) => {
  var n;
  if (t?.variants == null) return Oa(e, a?.class, a?.className);
  const { variants: i, defaultVariants: s } = t, o = Object.keys(i).map((u) => {
    const d = a?.[u], m = s?.[u];
    if (d === null) return null;
    const p = Ea(d) || Ea(m);
    return i[u][p];
  }), l = a && Object.entries(a).reduce((u, d) => {
    let [m, p] = d;
    return p === void 0 || (u[m] = p), u;
  }, {}), c = t == null || (n = t.compoundVariants) === null || n === void 0 ? void 0 : n.reduce((u, d) => {
    let { class: m, className: p, ...h } = d;
    return Object.entries(h).every((g) => {
      let [f, b] = g;
      return Array.isArray(b) ? b.includes({
        ...s,
        ...l
      }[f]) : {
        ...s,
        ...l
      }[f] === b;
    }) ? [
      ...u,
      m,
      p
    ] : u;
  }, []);
  return Oa(e, o, c, a?.class, a?.className);
}, Ut = sn(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 select-none",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline: "border border-ha-border bg-ha-card text-ha-text shadow-sm hover:bg-ha-card-subtle hover:text-ha-text",
        secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-ha-card-subtle hover:text-ha-text",
        link: "text-primary underline-offset-4 hover:underline",
        flash: "bg-ha-primary text-primary-foreground font-medium shadow-sm hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8 text-base",
        icon: "h-9 w-9"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
), C = oe(
  ({
    className: e,
    variant: t,
    size: a,
    isLoading: n = !1,
    loadingText: i,
    leftIcon: s,
    rightIcon: o,
    children: l,
    disabled: c,
    ...u
  }, d) => /* @__PURE__ */ r(
    "button",
    {
      ref: d,
      disabled: c || n,
      "aria-busy": n,
      className: y(Ut({ variant: t, size: a, className: e })),
      ...u,
      children: n ? /* @__PURE__ */ r(R, { children: [
        /* @__PURE__ */ r(X, { className: "h-3.5 w-3.5 animate-spin shrink-0 mr-1.5" }),
        /* @__PURE__ */ r("span", { children: i || l })
      ] }) : /* @__PURE__ */ r(R, { children: [
        s && /* @__PURE__ */ r("span", { className: "mr-1.5 shrink-0 inline-flex items-center", children: s }),
        l,
        o && /* @__PURE__ */ r("span", { className: "ml-1.5 shrink-0 inline-flex items-center", children: o })
      ] })
    }
  )
);
C.displayName = "Button";
function xt(e) {
  return _(
    (t) => e ? t.catalog?.brands.find((a) => a.key === e) : void 0
  );
}
function on(e) {
  const t = _((i) => i.setActiveModal), a = e.is_online !== !1, n = Ue(e);
  return J(
    () => [
      {
        key: "rename_node",
        label: "Rename",
        icon: Ur,
        onSelect: () => t("rename_node", e)
      },
      {
        key: "change_ac",
        label: "Change AC brand",
        icon: Co,
        onSelect: () => t("change_ac", e),
        disabled: !a || n
      },
      {
        key: "version_history",
        label: "Version history",
        icon: Br,
        onSelect: () => t("version_history", e),
        disabled: !e.brand
      },
      {
        key: "changelog",
        label: "What's new",
        icon: Te,
        onSelect: () => t("changelog", e, e.update?.to_version ?? e.installed_version ?? void 0),
        disabled: !e.brand
      },
      {
        key: "restart",
        label: "Restart adapter",
        icon: Pe,
        onSelect: () => t("restart", e),
        disabled: !a || n,
        separated: !0
      },
      {
        key: "reset_setup",
        label: "Run setup again",
        icon: Pe,
        onSelect: () => t("reset_setup", e),
        disabled: !a || n || !e.setup.supported,
        separated: !0
      },
      {
        key: "factory_reset",
        label: "Factory reset",
        icon: te,
        onSelect: () => t("factory_reset", e),
        disabled: !a || n || !e.setup.supported || !e.setup.can_reset_full,
        hint: e.trial_active ? aa : void 0,
        destructive: !0
      },
      {
        key: "settings",
        label: "Settings & notes",
        icon: jr,
        onSelect: () => t("settings", e)
      },
      {
        key: "remove_node",
        label: "Remove from LinkerLabs",
        icon: la,
        onSelect: () => t("remove_node", e),
        disabled: n,
        separated: !0,
        destructive: !0
      }
    ],
    [e, a, n, t]
  );
}
const ll = ({
  node: e,
  className: t
}) => {
  const a = Ki(e.has_security_key, e.health);
  if (!a) return null;
  const n = a.secured ? fo : go;
  return /* @__PURE__ */ r(
    "span",
    {
      role: "img",
      "aria-label": a.label,
      title: a.label,
      className: y("inline-flex shrink-0", ts[a.tone], t),
      children: /* @__PURE__ */ r(n, { className: "h-4 w-4" })
    }
  );
}, ln = ({ className: e }) => /* @__PURE__ */ r(
  "a",
  {
    href: Zi,
    target: "_top",
    className: y(
      "allow-offline inline-flex h-9 items-center rounded-md border border-ha-border px-4 text-sm font-medium",
      "text-ha-primary hover:bg-ha-card-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ha-primary",
      e
    ),
    children: "Open ESPHome"
  }
), Fa = {
  unreachable: "The adapter did not answer on its diagnostic port. Check that it is powered and on the network.",
  refused: "Diagnostics are off: the adapter closes the port while it is in safe recovery.",
  closed: "The adapter hung up before the session started. It may still be starting; try again in a moment.",
  key_required: "This adapter has a security key that Home Assistant does not hold. Open the ESPHome integration and give it the key.",
  no_key_on_board: "Home Assistant holds a key but the adapter has none (it may have been reset). Answer the prompt in the ESPHome integration.",
  wrong_key: "The adapter rejected the key stored in the ESPHome integration. Re-enter the key there.",
  handshake_failed: "The encrypted diagnostic session could not be set up. Collect diagnostics and report it.",
  encryption_unsupported: "This Home Assistant cannot open an encrypted diagnostic session. Update Home Assistant."
};
function cl(e, t) {
  return e && Object.prototype.hasOwnProperty.call(Fa, e) ? Fa[e] : t || "The diagnostic session could not be opened.";
}
const Pa = {
  // Standard Foreground
  30: "text-slate-500",
  // Black / Dark Gray
  31: "text-fault font-medium",
  // Red
  32: "text-ok",
  // Green
  33: "text-warn",
  // Yellow
  34: "text-info",
  // Blue
  35: "text-info",
  // Magenta
  36: "text-info",
  // Cyan
  37: "text-slate-200",
  // White
  // Bright Foreground
  90: "text-slate-400",
  // Bright Black (Gray)
  91: "text-fault font-semibold",
  // Bright Red
  92: "text-ok",
  // Bright Green
  93: "text-warn",
  // Bright Yellow
  94: "text-info",
  // Bright Blue
  95: "text-info",
  // Bright Magenta
  96: "text-info",
  // Bright Cyan
  97: "text-white font-semibold"
  // Bright White
}, rt = /(?:\u001b\[|(?<=\s|^|\(|\[)\[)(\d{1,2}(?:;\d{1,2})*)m/g;
function za(e) {
  return e ? e.replace(rt, "") : "";
}
function dl(e, t = "text-ha-text") {
  if (!e) return [];
  if (!e.includes("m") || !/\[\d/.test(e))
    return [{ text: e, className: t }];
  const a = [];
  let n = t, i = !1, s = 0;
  rt.lastIndex = 0;
  let o;
  for (; (o = rt.exec(e)) !== null; ) {
    const l = e.slice(s, o.index);
    l.length > 0 && a.push({
      text: l,
      className: n + (i ? " font-bold" : "")
    });
    const u = o[1].split(";").map((d) => parseInt(d, 10));
    for (const d of u)
      d === 0 ? (n = t, i = !1) : d === 1 ? i = !0 : d === 2 ? n = "text-ha-muted" : Pa[d] && (n = Pa[d]);
    s = rt.lastIndex;
  }
  return s < e.length && a.push({
    text: e.slice(s),
    className: n + (i ? " font-bold" : "")
  }), a.length > 0 ? a : [{ text: e, className: t }];
}
function ul(e = /* @__PURE__ */ new Date()) {
  const t = (a, n = 2) => String(a).padStart(n, "0");
  return `${t(e.getHours())}:${t(e.getMinutes())}:${t(e.getSeconds())}.${t(e.getMilliseconds(), 3)}`;
}
function hl(e, t) {
  const a = _((U) => U.subscribeTerminal), n = _((U) => U.sendTerminalData), [i, s] = A([]), o = K(0), l = (U) => ({ ...U, id: o.current++ }), [c, u] = A("connecting"), [d, m] = A(""), [p, h] = A(!1), [g, f] = A(!1), [b, w] = A(""), [x, v] = A([]), [L, T] = A(-1), [N, V] = A(!1), E = e?.entry_id;
  B(() => {
    if (!E) return;
    s([]), u("connecting"), m(""), h(!1);
    let U, H = !0;
    return a(
      E,
      (I) => {
        H && s((j) => [...j.slice(-499), l(I)]);
      },
      (I) => {
        H && s(I.map(l));
      },
      (I, j, Q) => {
        H && (u(I), m(I === "error" ? cl(Q, j) : ""));
      }
    ).then((I) => {
      H ? U = I : I();
    }), () => {
      H = !1, U && U();
    };
  }, [t, E, a]);
  const F = G(() => {
    s([]);
  }, []), k = G(
    (U, H = !1) => {
      if (U.length === 0) return;
      const I = U.map((j) => {
        const Q = za(j.text);
        return H ? `[${j.timestamp}] ${Q}` : Q;
      }).join(`
`);
      navigator.clipboard.writeText(I), f(!0), setTimeout(() => f(!1), 2e3);
    },
    []
  ), S = G(() => {
    if (i.length === 0) return;
    const H = i.map(
      (Ne) => `[${Ne.timestamp}] ${za(Ne.text)}`
    ).join(`
`), I = new Blob([H], { type: "text/plain;charset=utf-8" }), j = URL.createObjectURL(I), Q = document.createElement("a");
    Q.href = j;
    const yt = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-").slice(0, 19), ke = e?.clean_mac || e?.name || "openhvac";
    Q.download = `diag_${ke}_${yt}.log`, document.body.appendChild(Q), Q.click(), document.body.removeChild(Q), URL.revokeObjectURL(j);
  }, [i, e]), $ = G(
    async (U) => {
      const H = (U ?? b).trim();
      if (!(!H || !e || N)) {
        V(!0);
        try {
          const I = ul();
          s((j) => [
            ...j.slice(-499),
            l({ timestamp: I, text: `> ${H}`, level: "tx" })
          ]), v((j) => [...j.slice(-49), H]), T(-1), await n(e.entry_id, H), U || w("");
        } finally {
          V(!1);
        }
      }
    },
    [b, e, N, n]
  ), z = G(
    (U) => {
      if (U.key === "ArrowUp") {
        if (U.preventDefault(), x.length === 0) return;
        const H = L === -1 ? x.length - 1 : Math.max(0, L - 1);
        T(H), w(x[H]);
      } else if (U.key === "ArrowDown") {
        if (U.preventDefault(), L === -1) return;
        const H = L + 1;
        H >= x.length ? (T(-1), w("")) : (T(H), w(x[H]));
      }
    },
    [x, L]
  );
  return {
    lines: i,
    connectionState: c,
    statusDetail: d,
    isPaused: p,
    setIsPaused: h,
    copied: g,
    commandInput: b,
    setCommandInput: w,
    isSending: N,
    handleClear: F,
    handleCopyLogs: k,
    handleExportLogs: S,
    handleSendCommand: $,
    handleInputKeyDown: z
  };
}
function ml(e) {
  const [t, a] = A(""), [n, i] = A("all"), s = J(() => {
    let l = e;
    if (n === "errors" ? l = l.filter(
      (c) => c.level === "error" || c.level === "warn" || c.text.includes("[E]") || c.text.includes("[W]") || c.text.includes("ERROR") || c.text.includes("TIMEOUT")
    ) : n === "bus" ? l = l.filter(
      (c) => c.level === "tx" || c.level === "rx" || c.text.includes("TX ->") || c.text.includes("RX <-") || c.text.includes("CN105") || c.text.includes("UART")
    ) : n === "system" && (l = l.filter(
      (c) => c.level === "system" || c.text.includes("SYS-HEALTH") || c.text.includes("OPENHVAC:BOOT") || c.text.includes("Uptime") || c.text.includes("Heap") || c.text.includes("Rail") || c.text.includes("Reset Reason")
    )), t.trim()) {
      const c = t.toLowerCase().trim();
      l = l.filter((u) => u.text.toLowerCase().includes(c));
    }
    return l;
  }, [e, n, t]);
  return {
    searchQuery: t,
    setSearchQuery: a,
    activeFilter: n,
    setActiveFilter: i,
    filteredLines: s,
    resetFilters: () => {
      a(""), i("all");
    }
  };
}
function pl({
  dependency: e,
  isPaused: t = !1,
  initialAutoScroll: a = !0
}) {
  const [n, i] = A(a), s = K(null), o = K(null), l = G(() => {
    const p = s.current;
    p && (p.scrollTop = p.scrollHeight, requestAnimationFrame(() => {
      s.current && (s.current.scrollTop = s.current.scrollHeight);
    }));
  }, []);
  B(() => {
    n && !t && l();
  }, [e, n, t, l]);
  const c = G((p) => {
    const h = s.current;
    if (h) {
      if (p.deltaY < 0)
        i(!1);
      else if (p.deltaY > 0) {
        const { scrollTop: g, scrollHeight: f, clientHeight: b } = h;
        f - Math.ceil(g) - b <= 25 && i(!0);
      }
    }
  }, []), u = G((p) => {
    p.touches.length > 0 && (o.current = p.touches[0].clientY);
  }, []), d = G((p) => {
    const h = s.current;
    if (!h || o.current === null || p.touches.length === 0) return;
    const g = p.touches[0].clientY, f = o.current - g;
    if (f < -10)
      i(!1);
    else if (f > 10) {
      const { scrollTop: b, scrollHeight: w, clientHeight: x } = h;
      w - Math.ceil(b) - x <= 25 && i(!0);
    }
  }, []), m = G(() => {
    i((p) => {
      const h = !p;
      return h && l(), h;
    });
  }, [l]);
  return {
    scrollContainerRef: s,
    autoScroll: n,
    setAutoScroll: i,
    scrollToBottom: l,
    handleWheel: c,
    handleTouchStart: u,
    handleTouchMove: d,
    toggleAutoScroll: m
  };
}
const fl = ({
  connectionState: e,
  statusDetail: t,
  isPaused: a,
  onTogglePause: n,
  autoScroll: i,
  onToggleAutoScroll: s,
  wrapLines: o,
  onToggleWrap: l,
  showHaTimestamp: c,
  onToggleHaTimestamp: u,
  copied: d,
  onCopyLogs: m,
  hasLines: p,
  onExportLogs: h,
  onClear: g
}) => /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-1 sm:gap-1.5", children: [
  /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-mono border border-ha-border bg-ha-card-subtle", children: [
    e === "connected" && /* @__PURE__ */ r(R, { children: [
      /* @__PURE__ */ r("span", { className: "relative flex h-2 w-2", children: [
        /* @__PURE__ */ r("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-ok opacity-75" }),
        /* @__PURE__ */ r("span", { className: "relative inline-flex rounded-full h-2 w-2 bg-ok" })
      ] }),
      /* @__PURE__ */ r("span", { className: "text-ok text-xs sm:text-xs", children: "Online" })
    ] }),
    (e === "connecting" || e === "reconnecting") && /* @__PURE__ */ r(R, { children: [
      /* @__PURE__ */ r(X, { className: "h-3 w-3 animate-spin text-warn" }),
      /* @__PURE__ */ r("span", { className: "text-warn capitalize text-xs sm:text-xs", children: [
        e,
        "..."
      ] })
    ] }),
    e === "disconnected" && /* @__PURE__ */ r(R, { children: [
      /* @__PURE__ */ r(Va, { className: "h-2 w-2 text-ha-muted" }),
      /* @__PURE__ */ r("span", { className: "text-ha-muted text-xs sm:text-xs", children: "Disconnected" })
    ] }),
    e === "error" && /* @__PURE__ */ r(R, { children: [
      /* @__PURE__ */ r(Va, { className: "h-2 w-2 text-fault" }),
      /* @__PURE__ */ r("span", { className: "text-fault text-xs sm:text-xs", title: t, children: "Error" })
    ] })
  ] }),
  /* @__PURE__ */ r(
    C,
    {
      variant: "outline",
      size: "sm",
      onClick: s,
      className: y(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border flex items-center gap-1 transition-colors",
        i ? "bg-info/15 text-info border-info/40 shadow-xs" : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-card-subtle hover:text-ha-text"
      ),
      title: i ? "Following newest lines (click to lock position)" : "Follow OFF (click to auto-scroll to newest lines)",
      children: [
        /* @__PURE__ */ r(Fr, { className: y("h-3.5 w-3.5", i && "animate-pulse") }),
        /* @__PURE__ */ r("span", { className: "hidden sm:inline font-medium", children: i ? "Follow ON" : "Follow OFF" })
      ]
    }
  ),
  /* @__PURE__ */ r(
    C,
    {
      variant: "outline",
      size: "sm",
      onClick: n,
      className: y(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1",
        a ? "bg-warn/15 text-warn border-warn/30" : "bg-ha-card text-ha-text hover:bg-ha-card-subtle"
      ),
      title: a ? "Resume stream" : "Freeze stream for inspection",
      children: [
        a ? /* @__PURE__ */ r(wo, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ r(vo, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ r("span", { className: "hidden md:inline", children: a ? "Resume" : "Pause" })
      ]
    }
  ),
  /* @__PURE__ */ r(
    C,
    {
      variant: "outline",
      size: "sm",
      onClick: l,
      className: y(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1",
        o ? "bg-ha-card-subtle text-info border-info/30" : "bg-ha-card text-ha-muted hover:bg-ha-card-subtle hover:text-ha-text"
      ),
      title: "Toggle word wrap (keep disabled for aligned tables and hex frames)",
      children: [
        /* @__PURE__ */ r(Ao, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ r("span", { className: "hidden md:inline", children: o ? "Wrap ON" : "No Wrap" })
      ]
    }
  ),
  /* @__PURE__ */ r(
    C,
    {
      variant: "outline",
      size: "sm",
      onClick: u,
      className: y(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1",
        c ? "bg-ha-card-subtle text-info border-info/30" : "bg-ha-card text-ha-muted hover:bg-ha-card-subtle hover:text-ha-text"
      ),
      title: "Toggle Home Assistant arrival timestamps",
      children: [
        /* @__PURE__ */ r(Pr, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ r("span", { className: "hidden lg:inline", children: c ? "HA Time ON" : "HA Time OFF" })
      ]
    }
  ),
  /* @__PURE__ */ r(
    C,
    {
      variant: "outline",
      size: "sm",
      onClick: m,
      disabled: !p,
      className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1",
      title: "Copy clean logs (ANSI escape codes stripped)",
      children: d ? /* @__PURE__ */ r(R, { children: [
        /* @__PURE__ */ r(se, { className: "h-3.5 w-3.5 text-ok" }),
        /* @__PURE__ */ r("span", { className: "text-ok hidden sm:inline", children: "Copied" })
      ] }) : /* @__PURE__ */ r(R, { children: [
        /* @__PURE__ */ r(ia, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ r("span", { className: "hidden sm:inline", children: "Copy" })
      ] })
    }
  ),
  /* @__PURE__ */ r(
    C,
    {
      variant: "outline",
      size: "sm",
      onClick: h,
      disabled: !p,
      className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1",
      title: "Download full log session file",
      children: [
        /* @__PURE__ */ r(zr, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ r("span", { className: "hidden md:inline", children: "Export" })
      ]
    }
  ),
  /* @__PURE__ */ r(
    C,
    {
      variant: "outline",
      size: "sm",
      onClick: g,
      disabled: !p,
      className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1",
      title: "Clear terminal buffer",
      children: [
        /* @__PURE__ */ r(la, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ r("span", { className: "hidden sm:inline", children: "Clear" })
      ]
    }
  )
] }), gl = ({
  totalCount: e,
  activeFilter: t,
  onFilterChange: a,
  searchQuery: n,
  onSearchChange: i
}) => /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center justify-between gap-2 px-1", children: [
  /* @__PURE__ */ r("div", { className: "flex items-center gap-1 text-xs", children: [
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: () => a("all"),
        className: y(
          "px-2 py-0.5 rounded text-xs font-medium transition-colors",
          t === "all" ? "bg-ha-primary text-white" : "bg-ha-card-subtle text-ha-muted hover:text-ha-text hover:bg-ha-border"
        ),
        children: [
          "All (",
          e,
          ")"
        ]
      }
    ),
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: () => a("errors"),
        className: y(
          "px-2 py-0.5 rounded text-xs font-medium transition-colors",
          t === "errors" ? "bg-fault/20 text-fault border border-fault/40" : "bg-ha-card-subtle text-ha-muted hover:text-fault hover:bg-ha-border"
        ),
        children: "Errors"
      }
    ),
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: () => a("bus"),
        className: y(
          "px-2 py-0.5 rounded text-xs font-medium transition-colors",
          t === "bus" ? "bg-info/20 text-info border border-info/40" : "bg-ha-card-subtle text-ha-muted hover:text-info hover:bg-ha-border"
        ),
        children: "HVAC Bus"
      }
    ),
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: () => a("system"),
        className: y(
          "px-2 py-0.5 rounded text-xs font-medium transition-colors",
          t === "system" ? "bg-info/20 text-info border border-info/40" : "bg-ha-card-subtle text-ha-muted hover:text-info hover:bg-ha-border"
        ),
        children: "System"
      }
    )
  ] }),
  /* @__PURE__ */ r("div", { className: "relative min-w-[140px] sm:min-w-[200px]", children: [
    /* @__PURE__ */ r(sa, { className: "absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-ha-muted pointer-events-none" }),
    /* @__PURE__ */ r(
      "input",
      {
        type: "text",
        value: n,
        onChange: (s) => i(s.target.value),
        placeholder: "Search stream...",
        className: "w-full pl-7 pr-6 py-1 bg-ha-card-subtle border border-ha-border rounded text-xs font-terminal text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-ha-primary"
      }
    ),
    n && /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: () => i(""),
        className: "absolute right-1.5 top-1/2 -translate-y-1/2 text-ha-muted hover:text-ha-text",
        children: /* @__PURE__ */ r(bt, { className: "h-3 w-3" })
      }
    )
  ] })
] }), cn = at.memo(
  ({ line: e, wrapLines: t, showHaTimestamp: a }) => {
    let n = "text-ha-text";
    e.level === "rx" ? n = "text-ok" : e.level === "tx" ? n = "text-info" : e.level === "error" ? n = "text-fault font-semibold" : e.level === "warn" ? n = "text-warn" : e.level === "system" && (n = "text-info");
    const i = dl(e.text, n);
    return /* @__PURE__ */ r(
      "div",
      {
        className: y(
          "flex items-start gap-2 hover:bg-ha-card-subtle rounded px-1 group",
          // Wrapped rows reflow on every resize, so off-screen ones skip layout/paint. Not for unwrapped
          // rows: paint containment would clip long lines to the row box and kill horizontal scrolling.
          t ? "whitespace-pre-wrap break-words [content-visibility:auto] [contain-intrinsic-size:auto_15px]" : "whitespace-pre"
        ),
        children: [
          a && /* @__PURE__ */ r("span", { className: "text-ha-muted/50 select-none shrink-0 font-terminal text-xs leading-tight pt-0.5", children: e.timestamp }),
          /* @__PURE__ */ r("div", { className: "flex-1 font-terminal text-[11.5px] sm:text-[12px] leading-tight tracking-tight", children: i.map((s, o) => /* @__PURE__ */ r("span", { className: s.className, children: s.text }, o)) })
        ]
      }
    );
  }
);
cn.displayName = "TerminalLineRow";
const bl = ({
  scrollRef: e,
  onWheel: t,
  onTouchStart: a,
  onTouchMove: n,
  lines: i,
  connectionState: s,
  host: o,
  port: l = 8888,
  fill: c = !1,
  wrapLines: u,
  showHaTimestamp: d,
  hasFilterActive: m,
  onResetFilters: p
}) => /* @__PURE__ */ r(
  "div",
  {
    ref: e,
    onWheel: t,
    onTouchStart: a,
    onTouchMove: n,
    className: y(
      "flex-1 min-w-0 max-w-full overflow-auto overscroll-contain rounded-lg p-2.5 sm:p-3 font-terminal text-xs select-text shadow-2xl border border-ha-border/80",
      "bg-[#070a11] text-slate-100",
      c ? "min-h-0 h-full" : "min-h-[260px] sm:min-h-[360px] max-h-[50vh] sm:max-h-[56vh]"
    ),
    children: i.length === 0 ? /* @__PURE__ */ r("div", { className: "h-full flex flex-col items-center justify-center text-ha-muted py-12 sm:py-16", children: s === "connecting" ? /* @__PURE__ */ r(R, { children: [
      /* @__PURE__ */ r(X, { className: "h-6 w-6 animate-spin text-warn mb-2" }),
      /* @__PURE__ */ r("p", { className: "font-terminal text-xs", children: [
        "Connecting to ",
        o,
        ":",
        l,
        "..."
      ] }),
      /* @__PURE__ */ r("p", { className: "text-xs text-ha-muted/70 mt-1", children: "Opening raw TCP diagnostic stream socket on demand" })
    ] }) : m ? /* @__PURE__ */ r(R, { children: [
      /* @__PURE__ */ r(sa, { className: "h-7 w-7 text-ha-muted/60 mb-2" }),
      /* @__PURE__ */ r("p", { className: "font-terminal text-xs", children: "No matching log lines found" }),
      /* @__PURE__ */ r(
        "button",
        {
          type: "button",
          onClick: p,
          className: "mt-2 text-xs text-info hover:underline",
          children: "Reset filters"
        }
      )
    ] }) : /* @__PURE__ */ r(R, { children: [
      /* @__PURE__ */ r(oa, { className: "h-8 w-8 text-ha-muted/70 mb-2" }),
      /* @__PURE__ */ r("p", { className: "font-terminal text-xs", children: s === "connected" ? "Stream connected. Awaiting HVAC frames or telemetry..." : "No diagnostic stream." })
    ] }) }) : (
      // Unwrapped lines make the list as wide as the longest one, so the screen scrolls horizontally
      // (touch, trackpad or shift+wheel) instead of cutting long frames off.
      /* @__PURE__ */ r("div", { className: y("space-y-0.5", !u && "w-max min-w-full"), children: i.map((h, g) => /* @__PURE__ */ r(
        cn,
        {
          line: h,
          wrapLines: u,
          showHaTimestamp: d
        },
        h.id ?? g
      )) })
    )
  }
), vl = ({
  filteredCount: e,
  totalCount: t,
  isPaused: a,
  autoScroll: n,
  onToggleAutoScroll: i,
  port: s = 8888
}) => /* @__PURE__ */ r("div", { className: "flex items-center justify-between px-1 text-xs font-terminal text-ha-muted/80", children: [
  /* @__PURE__ */ r("div", { className: "flex items-center gap-3", children: [
    /* @__PURE__ */ r("span", { children: [
      "Lines:",
      " ",
      /* @__PURE__ */ r("strong", { className: "text-ha-text font-medium", children: e }),
      e !== t && /* @__PURE__ */ r("span", { className: "text-ha-muted/60", children: [
        " (of ",
        t,
        ")"
      ] })
    ] }),
    a && /* @__PURE__ */ r("span", { className: "text-warn font-medium animate-pulse", children: "[PAUSED]" })
  ] }),
  /* @__PURE__ */ r("div", { className: "flex items-center gap-3", children: [
    /* @__PURE__ */ r("span", { children: [
      "TCP ",
      s
    ] }),
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: i,
        className: y(
          "hover:underline flex items-center gap-1",
          n ? "text-info" : "text-ha-muted"
        ),
        children: [
          /* @__PURE__ */ r(Fr, { className: "h-3 w-3" }),
          /* @__PURE__ */ r("span", { children: n ? "Follow ON" : "Follow OFF" })
        ]
      }
    )
  ] })
] }), wl = ({
  commandInput: e,
  onCommandInputChange: t,
  onKeyDown: a,
  onSendCommand: n,
  isConnected: i,
  isSending: s
}) => /* @__PURE__ */ r("div", { className: "w-full space-y-2", children: [
  /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs", children: [
    /* @__PURE__ */ r("span", { className: "text-ha-muted select-none text-xs sm:text-xs", children: "Quick commands:" }),
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: () => n("status"),
        className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/60 text-ha-text border border-ha-border font-terminal text-xs transition-colors",
        children: "status"
      }
    ),
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: () => n("info"),
        className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/60 text-ha-text border border-ha-border font-terminal text-xs transition-colors",
        children: "info"
      }
    ),
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: () => n("reboot"),
        className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/60 text-ha-text border border-ha-border font-terminal text-xs transition-colors",
        children: "reboot"
      }
    ),
    /* @__PURE__ */ r("span", { className: "text-ha-muted/60 text-xs hidden md:inline ml-auto", children: "Tip: Use ↑ / ↓ arrow keys in input for command history" })
  ] }),
  /* @__PURE__ */ r(
    "form",
    {
      onSubmit: (o) => {
        o.preventDefault(), n();
      },
      className: "flex items-center gap-2",
      children: [
        /* @__PURE__ */ r("div", { className: "relative flex-1 min-w-0", children: [
          /* @__PURE__ */ r("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-ok font-terminal text-sm select-none", children: ">" }),
          /* @__PURE__ */ r(
            "input",
            {
              type: "text",
              value: e,
              onChange: (o) => t(o.target.value),
              onKeyDown: a,
              placeholder: "Type command (e.g. status) and press Enter...",
              disabled: !i || s,
              className: "w-full pl-7 pr-3 py-2 bg-ha-bg border border-ha-border rounded-lg text-xs font-terminal text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-ha-primary focus:ring-1 focus:ring-ha-primary/30 disabled:opacity-50"
            }
          )
        ] }),
        /* @__PURE__ */ r(
          C,
          {
            type: "submit",
            size: "sm",
            disabled: !i || !e.trim() || s,
            className: "h-9 px-3 sm:px-4 bg-ok hover:bg-ok text-white text-xs font-medium rounded-lg shrink-0 flex items-center gap-1.5",
            children: [
              s ? /* @__PURE__ */ r(X, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ r(ko, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ r("span", { className: "hidden sm:inline", children: "Send" })
            ]
          }
        )
      ]
    }
  )
] }), xl = ({
  node: e,
  fill: t = !1,
  className: a
}) => {
  const n = hl(e, !0), { searchQuery: i, setSearchQuery: s, activeFilter: o, setActiveFilter: l, filteredLines: c, resetFilters: u } = ml(n.lines), [d, m] = A(!1), [p, h] = A(!1), g = pl({
    dependency: c.length,
    isPaused: n.isPaused,
    initialAutoScroll: !0
  });
  return /* @__PURE__ */ r("div", { className: y("flex flex-col gap-2 min-h-0 min-w-0", t && "h-full", a), children: [
    /* @__PURE__ */ r(
      fl,
      {
        connectionState: n.connectionState,
        statusDetail: n.statusDetail,
        isPaused: n.isPaused,
        onTogglePause: () => n.setIsPaused((f) => !f),
        autoScroll: g.autoScroll,
        onToggleAutoScroll: g.toggleAutoScroll,
        wrapLines: d,
        onToggleWrap: () => m((f) => !f),
        showHaTimestamp: p,
        onToggleHaTimestamp: () => h((f) => !f),
        copied: n.copied,
        onCopyLogs: () => n.handleCopyLogs(c, p),
        hasLines: c.length > 0,
        onExportLogs: n.handleExportLogs,
        onClear: n.handleClear
      }
    ),
    /* @__PURE__ */ r(
      gl,
      {
        totalCount: n.lines.length,
        activeFilter: o,
        onFilterChange: l,
        searchQuery: i,
        onSearchChange: s
      }
    ),
    n.connectionState === "error" && n.statusDetail && /* @__PURE__ */ r("p", { role: "alert", className: "rounded-md border border-fault/40 px-2.5 py-1.5 text-xs text-fault", children: n.statusDetail }),
    /* @__PURE__ */ r("div", { className: y("flex flex-col", t ? "flex-1 min-h-0" : "flex-1"), children: /* @__PURE__ */ r(
      bl,
      {
        scrollRef: g.scrollContainerRef,
        onWheel: g.handleWheel,
        onTouchStart: g.handleTouchStart,
        onTouchMove: g.handleTouchMove,
        lines: c,
        connectionState: n.connectionState,
        host: e.host,
        port: e.diag_port,
        fill: t,
        wrapLines: d,
        showHaTimestamp: p,
        hasFilterActive: i !== "" || o !== "all",
        onResetFilters: u
      }
    ) }),
    /* @__PURE__ */ r(
      vl,
      {
        filteredCount: c.length,
        totalCount: n.lines.length,
        isPaused: n.isPaused,
        autoScroll: g.autoScroll,
        onToggleAutoScroll: g.toggleAutoScroll,
        port: e.diag_port
      }
    ),
    /* @__PURE__ */ r(
      wl,
      {
        commandInput: n.commandInput,
        onCommandInputChange: n.setCommandInput,
        onKeyDown: n.handleInputKeyDown,
        onSendCommand: n.handleSendCommand,
        isConnected: n.connectionState === "connected",
        isSending: n.isSending
      }
    )
  ] });
}, Ye = ({
  open: e,
  onClose: t,
  title: a,
  description: n,
  icon: i,
  iconContainerClass: s = "bg-warn/10 text-warn border border-warn/20",
  confirmLabel: o,
  confirmingLabel: l,
  confirmedLabel: c,
  confirmButtonClass: u = "bg-warn hover:bg-warn/90 text-primary-foreground",
  onConfirm: d
}) => {
  const [m, p] = A(!1), [h, g] = A(!1), f = () => {
    m || (g(!1), t());
  };
  return /* @__PURE__ */ r(
    ae,
    {
      open: e,
      onOpenChange: f,
      size: "sm",
      icon: i,
      iconClassName: s,
      title: a,
      subtitle: n,
      footer: /* @__PURE__ */ r("div", { className: "flex items-center justify-end gap-2 w-full", children: [
        /* @__PURE__ */ r(
          C,
          {
            variant: "outline",
            size: "sm",
            disabled: m,
            onClick: f,
            className: "text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ r(
          C,
          {
            size: "sm",
            disabled: m || h,
            onClick: async () => {
              p(!0);
              try {
                await d(), g(!0), setTimeout(() => {
                  f();
                }, 1200);
              } finally {
                p(!1);
              }
            },
            className: `text-xs font-medium flex items-center gap-1.5 transition-colors ${u}`,
            children: [
              m ? /* @__PURE__ */ r(X, { className: "h-3.5 w-3.5 animate-spin" }) : h ? /* @__PURE__ */ r(se, { className: "h-3.5 w-3.5 text-ok" }) : null,
              /* @__PURE__ */ r("span", { children: h ? c : m ? l : o })
            ]
          }
        )
      ] })
    }
  );
}, yl = ({ node: e, onClose: t }) => {
  const a = _((n) => n.restartNode);
  return /* @__PURE__ */ r(
    Ye,
    {
      open: !0,
      onClose: t,
      icon: /* @__PURE__ */ r(Pe, { className: "h-5 w-5" }),
      iconContainerClass: "bg-warn/10 text-warn border border-warn/20",
      title: `Restart ${e.name}?`,
      description: "The adapter restarts and reconnects in about 5 seconds. Your AC keeps running; control pauses briefly.",
      confirmLabel: "Restart",
      confirmingLabel: "Restarting…",
      confirmedLabel: "Restart sent",
      confirmButtonClass: "bg-warn hover:bg-warn/90 text-primary-foreground",
      onConfirm: async () => {
        await a(e.entry_id);
      }
    }
  );
}, _l = ({ node: e, onClose: t }) => {
  const a = _((s) => s.rollbackNode), n = e.previous_firmware, i = n ? Jo(n) : null;
  return /* @__PURE__ */ r(
    Ye,
    {
      open: !0,
      onClose: t,
      icon: /* @__PURE__ */ r(te, { className: "h-5 w-5" }),
      iconContainerClass: "bg-fault/10 text-fault border border-fault/20",
      title: "Go back to the previous firmware?",
      description: /* @__PURE__ */ r(R, { children: [
        "The adapter will switch to ",
        ua(n) ?? "the firmware in its other slot",
        " and restart. Use this if the last update or brand change stopped your AC from responding.",
        i && /* @__PURE__ */ r("span", { className: "block mt-2 font-medium text-warn", children: i })
      ] }),
      confirmLabel: "Go back",
      confirmingLabel: "Switching…",
      confirmedLabel: "Switched",
      confirmButtonClass: "bg-fault hover:bg-fault/90 text-primary-foreground",
      onConfirm: async () => {
        await a(e.entry_id);
      }
    }
  );
}, kl = ({ node: e, onClose: t }) => {
  const a = _((n) => n.removeNode);
  return /* @__PURE__ */ r(
    Ye,
    {
      open: !0,
      onClose: t,
      icon: /* @__PURE__ */ r(la, { className: "h-5 w-5" }),
      iconContainerClass: "bg-fault/10 text-fault border border-fault/20",
      title: `Remove ${e.name} from LinkerLabs?`,
      description: /* @__PURE__ */ r(R, { children: [
        "LinkerLabs forgets this adapter and its saved notes. The adapter itself is not touched, and its ESPHome device stays in Home Assistant, so you can add it here again at any time.",
        /* @__PURE__ */ r("span", { className: "block mt-2", children: "To remove it from Home Assistant completely, delete its ESPHome integration entry; LinkerLabs follows automatically." })
      ] }),
      confirmLabel: "Remove",
      confirmingLabel: "Removing…",
      confirmedLabel: "Removed",
      confirmButtonClass: "bg-fault hover:bg-fault/90 text-primary-foreground",
      onConfirm: async () => {
        const n = await a(e);
        if (n) throw new Error(n);
      }
    }
  );
}, Nl = 64, Cl = ({ node: e, onClose: t }) => {
  const a = _((f) => f.renameNode), [n, i] = A(e.custom_name ?? ""), [s, o] = A(!1), [l, c] = A(!1), [u, d] = A(null), m = n.trim(), p = m === (e.custom_name ?? ""), h = () => {
    s || t();
  }, g = async () => {
    o(!0), d(null);
    const f = await a(e, m);
    if (o(!1), f) {
      d(f);
      return;
    }
    c(!0), setTimeout(t, 900);
  };
  return /* @__PURE__ */ r(
    ae,
    {
      open: !0,
      onOpenChange: h,
      size: "sm",
      icon: /* @__PURE__ */ r(Ur, { className: "h-5 w-5" }),
      iconClassName: "bg-ha-primary/10 text-ha-primary border border-ha-primary/20",
      title: "Rename this adapter",
      subtitle: "The name you choose is used by the thermostat card and the device page in Home Assistant too. Entity ids and automations are not changed.",
      footer: /* @__PURE__ */ r("div", { className: "flex items-center justify-end gap-2 w-full", children: [
        /* @__PURE__ */ r(C, { variant: "outline", size: "sm", disabled: s, onClick: h, className: "text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text", children: "Cancel" }),
        /* @__PURE__ */ r(C, { size: "sm", disabled: s || l || p, onClick: g, className: "text-xs font-medium flex items-center gap-1.5", children: [
          s ? /* @__PURE__ */ r(X, { className: "h-3.5 w-3.5 animate-spin" }) : l ? /* @__PURE__ */ r(se, { className: "h-3.5 w-3.5 text-ok" }) : null,
          /* @__PURE__ */ r("span", { children: l ? "Saved" : s ? "Saving…" : m ? "Save name" : "Use default name" })
        ] })
      ] }),
      children: /* @__PURE__ */ r("div", { className: "py-2 space-y-1.5", children: [
        /* @__PURE__ */ r("label", { htmlFor: "rename-node", className: "text-xs font-medium text-ha-muted block", children: "Name" }),
        /* @__PURE__ */ r(
          "input",
          {
            id: "rename-node",
            type: "text",
            value: n,
            maxLength: Nl,
            autoFocus: !0,
            placeholder: e.custom_name ? "Leave empty to use the default name" : e.name,
            onChange: (f) => i(f.target.value),
            onKeyDown: (f) => {
              f.key === "Enter" && !p && !s && g();
            },
            className: "w-full px-2.5 py-1.5 rounded-lg bg-ha-bg border border-ha-border text-ha-text text-sm focus:outline-none focus:border-ha-primary transition-colors"
          }
        ),
        /* @__PURE__ */ r("p", { className: "text-xs text-ha-muted", children: 'For example "Living room AC". Empty goes back to the default name.' }),
        u && /* @__PURE__ */ r("p", { className: "text-xs text-fault", children: u })
      ] })
    }
  );
}, qe = oe(
  ({
    checked: e = !1,
    onCheckedChange: t,
    disabled: a = !1,
    id: n,
    size: i = "default",
    activeColorClass: s = "bg-ha-primary border-ha-primary",
    className: o,
    "aria-label": l
  }, c) => {
    const u = () => {
      a || t?.(!e);
    }, d = (p) => {
      a || (p.key === " " || p.key === "Enter") && (p.preventDefault(), t?.(!e));
    }, m = i === "sm";
    return /* @__PURE__ */ r(
      "button",
      {
        ref: c,
        type: "button",
        id: n,
        role: "switch",
        "aria-checked": e,
        "aria-disabled": a,
        "aria-label": l,
        disabled: a,
        onClick: u,
        onKeyDown: d,
        className: y(
          "peer relative inline-flex shrink-0 cursor-pointer items-center rounded-full border transition-colors select-none",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-ha-primary focus-visible:ring-offset-1 focus-visible:ring-offset-ha-card",
          m ? "h-4 w-7 border-transparent" : "h-5 w-9 border-transparent",
          e ? s : "bg-ha-card-subtle border-ha-border hover:border-ha-border/80",
          a && "cursor-not-allowed opacity-50",
          o
        ),
        children: /* @__PURE__ */ r(
          "span",
          {
            className: y(
              "pointer-events-none block rounded-full bg-white shadow-sm ring-0 transition-transform duration-150 ease-in-out",
              m ? y("h-3 w-3", e ? "translate-x-3.5" : "translate-x-0.5") : y("h-4 w-4", e ? "translate-x-[18px]" : "translate-x-0.5")
            )
          }
        )
      }
    );
  }
);
qe.displayName = "Switch";
const Ll = ({
  indoorModel: e,
  setIndoorModel: t,
  outdoorModel: a,
  setOutdoorModel: n,
  locationTag: i,
  setLocationTag: s,
  customNotes: o,
  setCustomNotes: l,
  rows: c = 3
}) => /* @__PURE__ */ r("div", { className: "space-y-3", children: [
  /* @__PURE__ */ r("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3", children: [
    /* @__PURE__ */ r("div", { className: "space-y-1", children: [
      /* @__PURE__ */ r("label", { className: "text-xs font-medium text-ha-muted block", children: "Indoor Unit Model" }),
      /* @__PURE__ */ r(
        "input",
        {
          type: "text",
          value: e,
          onChange: (u) => t(u.target.value),
          placeholder: "e.g. MSZ-AP25VGK",
          className: "w-full px-2.5 py-1.5 rounded-lg bg-ha-bg border border-ha-border text-ha-text text-xs focus:outline-none focus:border-ha-primary transition-colors"
        }
      )
    ] }),
    /* @__PURE__ */ r("div", { className: "space-y-1", children: [
      /* @__PURE__ */ r("label", { className: "text-xs font-medium text-ha-muted block", children: "Outdoor Condenser Model" }),
      /* @__PURE__ */ r(
        "input",
        {
          type: "text",
          value: a,
          onChange: (u) => n(u.target.value),
          placeholder: "e.g. MUZ-AP25VG",
          className: "w-full px-2.5 py-1.5 rounded-lg bg-ha-bg border border-ha-border text-ha-text text-xs focus:outline-none focus:border-ha-primary transition-colors"
        }
      )
    ] }),
    /* @__PURE__ */ r("div", { className: "space-y-1", children: [
      /* @__PURE__ */ r("label", { className: "text-xs font-medium text-ha-muted block", children: "Location / Breaker Tag" }),
      /* @__PURE__ */ r(
        "input",
        {
          type: "text",
          value: i,
          onChange: (u) => s(u.target.value),
          placeholder: "e.g. Server Room / Circuit 14",
          className: "w-full px-2.5 py-1.5 rounded-lg bg-ha-bg border border-ha-border text-ha-text text-xs focus:outline-none focus:border-ha-primary transition-colors"
        }
      )
    ] })
  ] }),
  /* @__PURE__ */ r("div", { className: "space-y-1", children: [
    /* @__PURE__ */ r("label", { className: "text-xs font-medium text-ha-muted block", children: "Technician Field & Maintenance Notes" }),
    /* @__PURE__ */ r(
      "textarea",
      {
        value: o,
        onChange: (u) => l(u.target.value),
        placeholder: "Record installation dates, refrigerant line checks, wiring revisions, or maintenance logs...",
        rows: c,
        className: "w-full px-2.5 py-2 rounded-lg bg-ha-bg border border-ha-border text-ha-text text-xs focus:outline-none focus:border-ha-primary transition-colors"
      }
    )
  ] })
] });
function Al(e) {
  const t = _((w) => w.saveNodeMetadata), [a, n] = A(""), [i, s] = A(""), [o, l] = A(""), [c, u] = A(""), [d, m] = A(!1), [p, h] = A(!1), [g, f] = A(null);
  B(() => {
    e && (n(e.indoor_model || ""), s(e.outdoor_model || ""), l(e.location_tag || ""), u(e.custom_notes || ""), h(!1), f(null));
  }, [e]);
  const b = G(async () => {
    if (!e) return !1;
    m(!0), h(!1), f(null);
    try {
      const w = await t(e.entry_id, {
        indoor_model: a.trim(),
        outdoor_model: i.trim(),
        location_tag: o.trim(),
        custom_notes: c.trim()
      });
      return w && (h(!0), setTimeout(() => h(!1), 2500)), w;
    } catch (w) {
      return f(It(w, "Failed to save field notes.")), !1;
    } finally {
      m(!1);
    }
  }, [e, a, i, o, c, t]);
  return {
    indoorModel: a,
    setIndoorModel: n,
    outdoorModel: i,
    setOutdoorModel: s,
    locationTag: o,
    setLocationTag: l,
    customNotes: c,
    setCustomNotes: u,
    isSaving: d,
    saveSuccess: p,
    errorMessage: g,
    saveMetadata: b
  };
}
const dn = ({ node: e, onSaved: t, onCancel: a }) => {
  const n = _(
    (N) => e ? !!N.isTogglingVerboseDebug[e.entry_id] : !1
  ), i = _((N) => N.setVerboseDebug), {
    indoorModel: s,
    setIndoorModel: o,
    outdoorModel: l,
    setOutdoorModel: c,
    locationTag: u,
    setLocationTag: d,
    customNotes: m,
    setCustomNotes: p,
    saveMetadata: h
  } = Al(e), [g, f] = A(!1), [b, w] = A(!1), [x, v] = A(null);
  B(() => {
    v(null), w(!1);
  }, [e.entry_id]);
  const L = async (N) => {
    if (e.is_online)
      try {
        await i(e.entry_id, N);
      } catch (V) {
        v(It(V, "Failed to toggle debug logging."));
      }
  }, T = async () => {
    f(!0), v(null), w(!1);
    try {
      await h() ? (w(!0), setTimeout(() => {
        w(!1), t?.();
      }, 1200)) : v("Failed to save configuration to Home Assistant backend.");
    } catch (N) {
      v(It(N, "An unexpected error occurred while saving."));
    } finally {
      f(!1);
    }
  };
  return /* @__PURE__ */ r("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ r("div", { className: "space-y-6 py-2 select-text", children: [
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("div", { className: "flex items-center gap-2 pb-2 border-b border-ha-border", children: [
          /* @__PURE__ */ r(co, { className: "h-4 w-4 text-info" }),
          /* @__PURE__ */ r("h3", { className: "text-xs font-semibold text-ha-text uppercase tracking-wider", children: "Protocol Diagnostics" })
        ] }),
        /* @__PURE__ */ r(
          Oo,
          {
            icon: /* @__PURE__ */ r(po, { className: "h-4 w-4 text-warn" }),
            title: "Verbose Protocol Debugging",
            description: "Stream raw UART packet frames, byte dumps, and internal state transitions over TCP port 8888. Automatically reverts to OFF when panel closes.",
            noBorder: !0,
            badge: e.is_verbose_debug ? /* @__PURE__ */ r("span", { className: "text-xs uppercase font-mono px-1.5 py-0.5 rounded bg-warn/20 text-warn border border-warn/40 flex items-center gap-1", children: [
              /* @__PURE__ */ r("span", { className: "h-1.5 w-1.5 rounded-full bg-warn animate-pulse" }),
              "Active"
            ] }) : void 0,
            children: /* @__PURE__ */ r(
              qe,
              {
                checked: !!e.is_verbose_debug,
                disabled: n || e.is_online === !1,
                activeColorClass: "bg-warn border-warn",
                onCheckedChange: L,
                "aria-label": "Toggle Verbose Protocol Debugging"
              }
            )
          }
        )
      ] }),
      /* @__PURE__ */ r("div", { className: "space-y-3", children: [
        /* @__PURE__ */ r("div", { className: "flex items-center gap-2 pb-2 border-b border-ha-border", children: [
          /* @__PURE__ */ r(Te, { className: "h-4 w-4 text-info" }),
          /* @__PURE__ */ r("h3", { className: "text-xs font-semibold text-ha-text uppercase tracking-wider", children: "Physical Installation & Field Notes" })
        ] }),
        /* @__PURE__ */ r(
          Ll,
          {
            indoorModel: s,
            setIndoorModel: o,
            outdoorModel: l,
            setOutdoorModel: c,
            locationTag: u,
            setLocationTag: d,
            customNotes: m,
            setCustomNotes: p
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ r("div", { className: "pt-3 border-t border-ha-border", children: /* @__PURE__ */ r("div", { className: "w-full flex flex-col sm:flex-row items-center justify-between gap-3", children: [
      /* @__PURE__ */ r("div", { className: "text-xs min-h-5 flex items-center", children: [
        b && /* @__PURE__ */ r("span", { className: "text-ok flex items-center gap-1.5 font-medium animate-in fade-in", children: [
          /* @__PURE__ */ r(_e, { className: "h-4 w-4" }),
          "Settings saved permanently to Home Assistant host."
        ] }),
        x && /* @__PURE__ */ r("span", { className: "text-fault flex items-center gap-1.5 font-medium animate-in fade-in", children: [
          /* @__PURE__ */ r(gt, { className: "h-4 w-4 shrink-0" }),
          x
        ] })
      ] }),
      /* @__PURE__ */ r("div", { className: "flex items-center gap-2 self-end sm:self-center", children: [
        a && /* @__PURE__ */ r(
          C,
          {
            variant: "outline",
            size: "sm",
            disabled: g,
            onClick: a,
            className: "border-ha-border bg-ha-card text-ha-muted hover:text-ha-text",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ r(
          C,
          {
            size: "sm",
            isLoading: g,
            loadingText: "Saving...",
            onClick: T,
            leftIcon: /* @__PURE__ */ r(_o, { className: "h-4 w-4" }),
            className: "bg-ha-primary hover:bg-info/90 text-primary-foreground font-medium",
            children: "Save Settings"
          }
        )
      ] })
    ] }) })
  ] });
}, Sl = ({ open: e, onClose: t, node: a }) => !e || !a ? null : /* @__PURE__ */ r(
  ae,
  {
    open: e,
    onOpenChange: t,
    size: "lg",
    icon: /* @__PURE__ */ r(jr, { className: "h-5 w-5 text-info" }),
    title: `Controller Settings (${a.mac_suffix})`,
    subtitle: `${a.name || "OpenHVAC Controller"} • IP: ${a.host || "Unknown"}`,
    badge: /* @__PURE__ */ r("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-ha-card-subtle text-ha-text border border-ha-border", children: a.brand ? a.brand.toUpperCase() : "UNASSIGNED" }),
    children: /* @__PURE__ */ r(dn, { node: a, onSaved: t, onCancel: t })
  }
), Hl = ["preflight", "downloading", "verifying", "flashing"];
function Tl(e) {
  return e.ota_state === "completed" ? e.flash_status === "rolled_back" ? {
    tone: "warn",
    title: "The adapter went back to the previous version",
    detail: "The new version didn't pass its checks, so nothing was changed."
  } : e.ac_response === "none" ? {
    tone: "warn",
    title: "Installed, but your AC isn't answering",
    detail: "Check the cable and that the AC brand matches your unit."
  } : { tone: "ok", title: "Update installed" } : null;
}
function Ml(e) {
  const [t, a] = A(null), n = K(e);
  n.current = e;
  const i = K(e.ota_in_progress);
  return B(() => {
    e.ota_in_progress ? a(null) : i.current && a(Tl(n.current)), i.current = e.ota_in_progress;
  }, [e.ota_in_progress]), { result: t, dismiss: () => a(null) };
}
const Vl = {
  ok: "border-ok/30 bg-ok/10",
  warn: "border-warn/30 bg-warn/10"
}, $l = { ok: _e, warn: te }, Rl = { ok: "text-ok", warn: "text-warn" }, Dl = ({ node: e }) => {
  const t = _((c) => c.cancelFlash), { result: a, dismiss: n } = Ml(e), i = K(null), s = e.recipe?.state === "applying" || e.recipe?.state === "awaiting_ac", o = e.ota_in_progress || !!e.action_in_progress || s;
  if (B(() => {
    (o || a) && i.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [o, a]), !o && !a) return null;
  if (e.ota_in_progress)
    return /* @__PURE__ */ r("div", { ref: i, className: "rounded-lg border border-info/30 bg-info/5 p-3 space-y-3", role: "status", children: [
      /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-3", children: [
        /* @__PURE__ */ r("h4", { className: "text-sm font-medium", children: "Updating firmware" }),
        e.ota_state && Hl.includes(e.ota_state) && /* @__PURE__ */ r(C, { variant: "ghost", size: "sm", onClick: () => t(e.entry_id), children: "Cancel" })
      ] }),
      /* @__PURE__ */ r(vt, { state: e.ota_state, progress: e.ota_progress, probationS: e.trial_remaining_s, extended: e.trial_extended }),
      e.ota_state === "flashing" && /* @__PURE__ */ r(Fe, { value: e.ota_progress, className: "h-1.5 border-0" }),
      /* @__PURE__ */ r("p", { className: "text-xs text-ha-muted", children: "Keep the adapter powered. Your AC keeps running." })
    ] });
  if (e.action_in_progress) {
    const c = e.action_state && Xi[e.action_state] || "Working", u = e.action_progress ?? 0;
    return /* @__PURE__ */ r("div", { ref: i, className: "rounded-lg border border-info/30 bg-info/5 p-3 space-y-2", role: "status", children: [
      /* @__PURE__ */ r("p", { className: "flex items-center gap-2 text-sm font-medium", children: [
        /* @__PURE__ */ r(X, { className: "h-4 w-4 animate-spin text-info" }),
        c,
        "…"
      ] }),
      u > 0 && /* @__PURE__ */ r(Fe, { value: u, className: "h-1.5 border-0" })
    ] });
  }
  if (s)
    return /* @__PURE__ */ r("div", { ref: i, className: "rounded-lg border border-info/30 bg-info/5 p-3", role: "status", children: /* @__PURE__ */ r("p", { className: "flex items-center gap-2 text-sm font-medium", children: [
      /* @__PURE__ */ r(X, { className: "h-4 w-4 animate-spin text-info" }),
      e.recipe?.state === "awaiting_ac" ? "Waiting for your AC to answer…" : "Applying connection settings…"
    ] }) });
  const l = $l[a.tone];
  return /* @__PURE__ */ r(
    "div",
    {
      ref: i,
      role: "status",
      className: y("flex items-start gap-3 rounded-lg border p-3", Vl[a.tone]),
      children: [
        /* @__PURE__ */ r(l, { className: y("h-5 w-5 shrink-0 mt-0.5", Rl[a.tone]) }),
        /* @__PURE__ */ r("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: a.title }),
          a.detail && /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: a.detail })
        ] }),
        /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            onClick: n,
            "aria-label": "Dismiss",
            className: "allow-offline shrink-0 p-1 rounded text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle",
            children: /* @__PURE__ */ r(bt, { className: "h-4 w-4" })
          }
        )
      ]
    }
  );
}, El = ["ota", "recipe", "action", "setup"], Ol = ({ node: e }) => {
  const t = _((n) => n.dismissFailure), a = El.map((n) => e.failures?.[n]).filter((n) => n !== void 0);
  return a.length === 0 ? null : /* @__PURE__ */ r("div", { className: "space-y-2", role: "status", children: a.map((n) => {
    const { title: i, hint: s } = Oe(n);
    return /* @__PURE__ */ r(
      Mo,
      {
        variant: "error",
        icon: /* @__PURE__ */ r(gt, { className: "h-5 w-5" }),
        title: i,
        description: s,
        actions: /* @__PURE__ */ r(C, { variant: "ghost", size: "sm", onClick: () => t(e, n.process), children: "Dismiss" })
      },
      n.process
    );
  }) });
}, Ia = 233, Ba = 2882360370, Fl = 1330140739, Pl = 1984 * 1024, zl = ["linkerlabs.openhvac", "openhvac"];
function he(e, t, a) {
  const n = [];
  for (let i = 0; i < a; i++) {
    const s = e.getUint8(t + i);
    if (s === 0) break;
    n.push(s);
  }
  return String.fromCharCode(...n).trim();
}
async function Il(e) {
  const t = e.size;
  if (!e.name.toLowerCase().endsWith(".ota.bin"))
    return {
      isValid: !1,
      projectName: "unknown",
      version: "unknown",
      brand: "unknown",
      buildTimestamp: "unknown",
      idfVersion: "unknown",
      elfSha256: "—",
      fileSize: t,
      rejectionReason: `Invalid file extension ('${e.name}'). Only differential OTA images ending strictly in '.ota.bin' are permitted (e.g. 'openhvac-mitsubishi-0.1.0.ota.bin'). Factory binaries (.bin) cannot be flashed over LAN.`
    };
  if (t < 256)
    return {
      isValid: !1,
      projectName: "unknown",
      version: "unknown",
      brand: "unknown",
      buildTimestamp: "unknown",
      idfVersion: "unknown",
      elfSha256: "—",
      fileSize: t,
      rejectionReason: "File is too small to be a valid ESP32 firmware binary."
    };
  if (t > Pl)
    return {
      isValid: !1,
      projectName: "unknown",
      version: "unknown",
      brand: "unknown",
      buildTimestamp: "unknown",
      idfVersion: "unknown",
      elfSha256: "—",
      fileSize: t,
      rejectionReason: `File size (${(t / 1024 / 1024).toFixed(2)} MB) exceeds the 1.98 MB partition capacity limit.`
    };
  const a = Math.min(t, 256 * 1024), i = await e.slice(0, a).arrayBuffer(), s = new DataView(i), o = s.getUint8(0);
  if (o !== Ia)
    return {
      isValid: !1,
      projectName: "unknown",
      version: "unknown",
      brand: "unknown",
      buildTimestamp: "unknown",
      idfVersion: "unknown",
      elfSha256: "—",
      fileSize: t,
      rejectionReason: `Invalid ESP32 image header: expected magic byte 0x${Ia.toString(16).toUpperCase()}, found 0x${o.toString(16).toUpperCase()}.`
    };
  let l = -1;
  const c = a - 176;
  for (let v = 32; v <= c; v += 4)
    if (s.getUint32(v, !0) === Ba) {
      l = v;
      break;
    }
  if (l === -1) {
    for (let v = 0; v <= c; v++)
      if (s.getUint32(v, !0) === Ba) {
        l = v;
        break;
      }
  }
  if (l === -1)
    return {
      isValid: !1,
      projectName: "unknown",
      version: "unknown",
      brand: "unknown",
      buildTimestamp: "unknown",
      idfVersion: "unknown",
      elfSha256: "—",
      fileSize: t,
      rejectionReason: "Missing ESP-IDF application descriptor (esp_app_desc_t). File is not a valid compiled ESP32 firmware image."
    };
  const u = he(s, l + 16, 32), d = he(s, l + 48, 32), m = he(s, l + 80, 16), p = he(s, l + 96, 16), h = he(s, l + 112, 32);
  let g = "";
  for (let v = 0; v < 32; v++) {
    const L = s.getUint8(l + 144 + v);
    g += L.toString(16).padStart(2, "0");
  }
  const f = d.toLowerCase();
  if (!zl.some(
    (v) => f === v || f.startsWith(`${v}.`) || f.startsWith(`${v}-`)
  ))
    return {
      isValid: !1,
      projectName: d || "unknown",
      version: u || "unknown",
      brand: "unknown",
      buildTimestamp: `${p} ${m}`.trim() || "unknown",
      idfVersion: h || "unknown",
      elfSha256: g,
      fileSize: t,
      rejectionReason: `Foreign project binary rejected ('${d || "unknown"}'). Only official LinkerLabs OpenHVAC firmware ('linkerlabs.openhvac') is allowed.`
    };
  let w = "universal", x = u;
  for (let v = 0; v <= a - 80; v += 4)
    if (s.getUint32(v, !0) === Fl) {
      const L = he(s, v + 8, 16), T = he(s, v + 24, 16);
      L && (w = L), T && (x = T);
      break;
    }
  return {
    isValid: !0,
    projectName: d,
    version: x || "custom",
    brand: w,
    buildTimestamp: `${p} ${m}`.trim() || "unknown",
    idfVersion: h,
    elfSha256: g,
    fileSize: t
  };
}
const Bl = 6e4;
async function Ua(e, t = {}) {
  if (!e) return "";
  const a = t.now ?? Date.now(), n = e.data?.expires, i = e.expired === !0 || typeof n == "number" && n - a < Bl;
  if ((t.force || i) && typeof e.refreshAccessToken == "function")
    try {
      await e.refreshAccessToken();
    } catch {
    }
  return e.accessToken || e.data?.access_token || "";
}
const Ul = "4 MB";
function jl(e) {
  return e === 413 ? `A proxy in front of Home Assistant refused the upload because the file is too large for it (HTTP 413). Raise its request body limit to at least ${Ul} (nginx: client_max_body_size), or open Home Assistant directly by its IP address and try again.` : e === 401 ? "Home Assistant no longer accepts this session. Reload the page and try again." : `Server upload rejected with HTTP ${e}`;
}
const Wl = "/api/linkerlabs/ota_upload";
class un extends Error {
  constructor(t, a) {
    super(a), this.status = t, this.name = "UploadHttpError";
  }
}
function ja(e, t, a) {
  const n = new FormData();
  return n.append("file", e, e.name), new Promise((i, s) => {
    const o = new XMLHttpRequest();
    o.open("POST", Wl, !0), t && o.setRequestHeader("Authorization", `Bearer ${t}`), o.upload.onprogress = (l) => {
      l.lengthComputable && a(Math.min(100, Math.round(l.loaded / l.total * 100)));
    }, o.onload = () => {
      if (o.status >= 200 && o.status < 300) {
        try {
          const c = JSON.parse(o.responseText);
          c.success && c.staging_id ? i(c.staging_id) : s(new Error(c.message || c.error || "Upload failed"));
        } catch {
          s(new Error("Invalid response from server"));
        }
        return;
      }
      let l;
      try {
        const c = JSON.parse(o.responseText);
        l = c.message || c.error || `HTTP ${o.status}`;
      } catch {
        l = jl(o.status);
      }
      s(new un(o.status, l));
    }, o.onerror = () => s(new Error("Network connection error during upload")), o.send(n);
  });
}
async function Zl(e, t, a) {
  try {
    return await ja(e, await Ua(t), a);
  } catch (n) {
    if (n instanceof un && n.status === 401)
      return ja(e, await Ua(t, { force: !0 }), a);
    throw n;
  }
}
function Yl(e, t) {
  const a = _((T) => T.hass), n = _((T) => T.fetchFleet), [i, s] = A(null), [o, l] = A(null), [c, u] = A(!1), [d, m] = A(!1), [p, h] = A(0), [g, f] = A(null), [b, w] = A(null), x = G(async (T) => {
    s(T), f(null), w(null), u(!0);
    try {
      const N = await Il(T);
      l(N), N.isValid || f(N.rejectionReason || "Invalid firmware image.");
    } catch (N) {
      const V = N instanceof Error ? N.message : String(N);
      f(`Failed to inspect binary: ${V}`), l(null);
    } finally {
      u(!1);
    }
  }, []), v = G(() => {
    s(null), l(null), f(null), w(null), h(0), m(!1);
  }, []), L = G(async () => {
    if (!(!i || !o || !o.isValid || !e || !a)) {
      m(!0), f(null), h(0);
      try {
        const T = await Zl(i, a.auth, h), N = await q(a, {
          type: "linkerlabs/fleet/flash_manual",
          entry_id: e.entry_id,
          staging_id: T
        });
        if (!N || N.success === !1)
          throw new Error("Failed to initiate OTA flashing task on node");
        await n(!0), t && t();
      } catch (T) {
        const N = T instanceof Error ? T.message : String(T);
        f(N);
      } finally {
        m(!1);
      }
    }
  }, [i, o, e, a, n, t]);
  return {
    file: i,
    inspection: o,
    isInspecting: c,
    isUploading: d,
    uploadProgress: p,
    error: g,
    successMessage: b,
    handleSelectFile: x,
    handleClear: v,
    handleUploadAndFlash: L
  };
}
const Je = ({ label: e, value: t, mono: a }) => /* @__PURE__ */ r("div", { className: "min-w-0", children: [
  /* @__PURE__ */ r("dt", { className: "text-xs text-ha-muted", children: e }),
  /* @__PURE__ */ r("dd", { className: y("text-sm truncate", a && "font-mono"), title: t, children: t })
] }), ql = ({ node: e, onDone: t }) => {
  const a = K(null), [n, i] = A(!1), {
    file: s,
    inspection: o,
    isInspecting: l,
    isUploading: c,
    uploadProgress: u,
    error: d,
    handleSelectFile: m,
    handleClear: p,
    handleUploadAndFlash: h
  } = Yl(e, () => {
    p(), t();
  }), g = e.is_online === !1, f = !!(s && o?.isValid), b = () => {
    p(), t();
  };
  return /* @__PURE__ */ r("div", { className: "space-y-3 rounded-lg border border-ha-border bg-ha-card-subtle/40 p-3", children: [
    /* @__PURE__ */ r(
      "input",
      {
        ref: a,
        type: "file",
        accept: ".ota.bin",
        className: "hidden",
        onChange: (x) => {
          const v = x.target.files?.[0];
          v && m(v);
        }
      }
    ),
    g && /* @__PURE__ */ r("p", { className: "flex items-center gap-2 text-sm text-fault", children: [
      /* @__PURE__ */ r(At, { className: "h-4 w-4 shrink-0" }),
      " The adapter is offline. Power it on to install."
    ] }),
    !s && /* @__PURE__ */ r(
      "div",
      {
        role: "button",
        tabIndex: 0,
        onClick: () => a.current?.click(),
        onKeyDown: (x) => (x.key === "Enter" || x.key === " ") && a.current?.click(),
        onDragOver: (x) => {
          x.preventDefault(), i(!0);
        },
        onDragLeave: () => i(!1),
        onDrop: (x) => {
          x.preventDefault(), i(!1);
          const v = x.dataTransfer?.files?.[0];
          v && m(v);
        },
        className: y(
          "flex flex-col items-center gap-1.5 rounded-lg border-2 border-dashed px-4 py-6 text-center cursor-pointer transition-colors",
          n ? "border-ha-primary bg-ha-primary/10" : "border-ha-border hover:border-ha-primary/60"
        ),
        children: [
          /* @__PURE__ */ r(Zr, { className: "h-7 w-7 text-ha-primary" }),
          /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: [
            "Drop a firmware file here or ",
            /* @__PURE__ */ r("span", { className: "text-ha-primary underline underline-offset-2", children: "browse" })
          ] }),
          /* @__PURE__ */ r("p", { className: "text-xs text-ha-muted", children: [
            /* @__PURE__ */ r("span", { className: "font-mono", children: ".ota.bin" }),
            " files for OpenHVAC adapters only · up to 1.98 MB"
          ] })
        ]
      }
    ),
    l && /* @__PURE__ */ r("p", { className: "flex items-center gap-2 text-sm text-ha-muted", children: [
      /* @__PURE__ */ r(X, { className: "h-4 w-4 animate-spin text-info" }),
      " Checking the file…"
    ] }),
    s && !l && o && !o.isValid && /* @__PURE__ */ r("div", { className: "space-y-2", children: [
      /* @__PURE__ */ r("p", { className: "flex gap-2 text-sm text-fault", children: [
        /* @__PURE__ */ r(At, { className: "h-4 w-4 shrink-0 mt-0.5" }),
        /* @__PURE__ */ r("span", { children: [
          /* @__PURE__ */ r("span", { className: "font-medium", children: "This file can't be installed." }),
          " ",
          o.rejectionReason
        ] })
      ] }),
      /* @__PURE__ */ r(C, { variant: "outline", size: "sm", onClick: p, children: "Choose a different file" })
    ] }),
    s && !l && o?.isValid && /* @__PURE__ */ r("div", { className: "space-y-3", children: [
      /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2", children: [
        /* @__PURE__ */ r("p", { className: "flex items-center gap-2 min-w-0 text-sm font-medium", children: [
          /* @__PURE__ */ r(_e, { className: "h-4 w-4 shrink-0 text-ok" }),
          /* @__PURE__ */ r("span", { className: "truncate", children: s.name }),
          /* @__PURE__ */ r("span", { className: "text-xs font-normal text-ha-muted shrink-0", children: Pt(o.fileSize) })
        ] }),
        !c && /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            onClick: p,
            title: "Remove file",
            "aria-label": "Remove file",
            className: "shrink-0 p-1 rounded text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle",
            children: /* @__PURE__ */ r(bt, { className: "h-4 w-4" })
          }
        )
      ] }),
      /* @__PURE__ */ r("dl", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: [
        /* @__PURE__ */ r(Je, { label: "Version", value: o.version, mono: !0 }),
        /* @__PURE__ */ r(Je, { label: "AC brand", value: o.brand }),
        /* @__PURE__ */ r(Je, { label: "Built", value: o.buildTimestamp }),
        /* @__PURE__ */ r(Je, { label: "Signature", value: o.projectName, mono: !0 })
      ] }),
      /* @__PURE__ */ r("p", { className: "flex items-center gap-1.5 text-xs text-ha-muted", children: [
        /* @__PURE__ */ r(Wr, { className: "h-3.5 w-3.5 text-ok shrink-0" }),
        "Verified as an OpenHVAC image. The adapter keeps the current version to fall back on."
      ] })
    ] }),
    c && /* @__PURE__ */ r("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ r("div", { className: "flex justify-between text-sm", children: [
        /* @__PURE__ */ r("span", { className: "text-ha-muted", children: "Sending the file to Home Assistant…" }),
        /* @__PURE__ */ r("span", { className: "font-medium", children: [
          u,
          "%"
        ] })
      ] }),
      /* @__PURE__ */ r(Fe, { value: u, className: "h-1.5 border-0" })
    ] }),
    d && s && o?.isValid && /* @__PURE__ */ r("p", { className: "flex gap-2 text-sm text-fault", children: [
      /* @__PURE__ */ r(At, { className: "h-4 w-4 shrink-0 mt-0.5" }),
      /* @__PURE__ */ r("span", { children: d })
    ] }),
    /* @__PURE__ */ r("div", { className: "flex items-center justify-end gap-2", children: [
      /* @__PURE__ */ r(C, { variant: "ghost", size: "sm", onClick: b, disabled: c, children: "Cancel" }),
      /* @__PURE__ */ r(
        C,
        {
          size: "sm",
          onClick: h,
          disabled: !f || l || c || g,
          isLoading: c,
          loadingText: "Sending…",
          leftIcon: /* @__PURE__ */ r(Ir, { className: "h-4 w-4" }),
          children: "Install"
        }
      )
    ] })
  ] });
}, Wa = ({ title: e, hint: t, action: a }) => /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-3 py-2", children: [
  /* @__PURE__ */ r("div", { className: "min-w-0", children: [
    /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: e }),
    /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: t })
  ] }),
  /* @__PURE__ */ r("div", { className: "shrink-0", children: a })
] }), Gl = ({ node: e, disabled: t }) => {
  const a = _((l) => l.setActiveModal), [n, i] = A(!1), [s, o] = A(!1);
  return /* @__PURE__ */ r("div", { className: "pt-1", children: [
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        "aria-expanded": n,
        onClick: () => i((l) => !l),
        className: "allow-offline flex items-center gap-1 text-sm font-medium text-ha-muted hover:text-ha-text",
        children: [
          /* @__PURE__ */ r($e, { className: y("h-4 w-4 transition-transform", !n && "-rotate-90") }),
          "Advanced"
        ]
      }
    ),
    n && /* @__PURE__ */ r("div", { className: "mt-1 pl-5 divide-y divide-ha-divider", children: [
      s ? /* @__PURE__ */ r("div", { className: "py-2", children: /* @__PURE__ */ r(
        ql,
        {
          node: e,
          onDone: () => {
            o(!1), i(!1);
          }
        }
      ) }) : /* @__PURE__ */ r(
        Wa,
        {
          title: "Install from a file",
          hint: "Use a firmware file from your computer instead of a published release.",
          action: /* @__PURE__ */ r(C, { variant: "outline", size: "sm", disabled: t, onClick: () => o(!0), className: "gap-2", children: [
            /* @__PURE__ */ r(Ir, { className: "h-4 w-4" }),
            "Choose file"
          ] })
        }
      ),
      /* @__PURE__ */ r(
        Wa,
        {
          title: "Go back to the previous firmware",
          hint: e.trial_active ? aa : Xo(e.previous_firmware),
          action: /* @__PURE__ */ r(
            C,
            {
              variant: "outline",
              size: "sm",
              disabled: t || !e.previous_firmware?.can_revert,
              onClick: () => a("rollback", e),
              className: "gap-2 text-fault",
              children: [
                /* @__PURE__ */ r(Lo, { className: "h-4 w-4" }),
                "Go back"
              ]
            }
          )
        }
      )
    ] })
  ] });
};
function hn(e, t = 250) {
  const [a, n] = A(() => Date.now());
  return B(() => {
    if (!e) return;
    n(Date.now());
    const i = setInterval(() => n(Date.now()), t);
    return () => clearInterval(i);
  }, [e, t]), a;
}
const Kl = [10, 30, 60], Xl = 30, Jl = {
  10: "Quick look",
  30: "Recommended",
  60: "For a problem that comes and goes"
}, mn = /* @__PURE__ */ new Set(["restarting", "capturing", "reading", "packaging"]), ze = (e) => !!e && mn.has(e.phase);
function Ql(e) {
  return e ? mn.has(e.phase) ? "running" : e.phase === "ready" ? "ready" : e.phase === "failed" ? "failed" : "options" : "options";
}
function ma(e, t) {
  return e.capture_ends_at ? Math.max(0, Math.ceil((Date.parse(e.capture_ends_at) - t) / 1e3)) : null;
}
function ec(e, t) {
  if (!e.capture_ends_at || !e.capture_started_at) return 0;
  const a = Date.parse(e.capture_started_at), n = Date.parse(e.capture_ends_at);
  return n > a ? Math.min(1, Math.max(0, (t - a) / (n - a))) : 1;
}
function tc(e) {
  return [...e.restart_first ? ["restarting"] : [], "capturing", "reading", "packaging"];
}
function ac(e, t) {
  const a = tc(e), n = a.indexOf(e.phase), i = n === -1 && e.phase === "ready" ? a.length : n, s = ma(e, t), o = {
    restarting: null,
    capturing: s === null ? "connecting" : `${s} s left`,
    reading: e.slices_total > 0 ? `${e.slices_done} of ${e.slices_total}` : null,
    packaging: null
  }, l = {
    restarting: "Restarting the adapter",
    capturing: e.restart_first ? "Recording its startup log" : "Recording its diagnostic log",
    reading: "Reading the adapter",
    packaging: "Packing and cleaning the file"
  };
  return a.map((c, u) => ({
    key: c,
    label: l[c],
    state: u < i ? "done" : u === i ? "active" : "pending",
    detail: u === i ? o[c] : null
  }));
}
function rc(e, t) {
  return ze(t) ? "A collection is already running for this adapter." : e.ota_in_progress ? "An update is running. Collect diagnostics when it has finished." : null;
}
function nc(e) {
  return e.is_online === !1 ? "The adapter is offline." : e.trial_active ? aa : e.action_in_progress || e.ota_in_progress ? "The adapter is busy." : null;
}
function ic(e, t) {
  if (!e || !ze(e)) return "Collect diagnostics";
  if (e.phase === "restarting") return "Restarting…";
  if (e.phase === "capturing") {
    const a = ma(e, t);
    return a === null ? "Collecting…" : `Collecting… ${a} s`;
  }
  return e.phase === "packaging" ? "Packing…" : "Collecting…";
}
function sc(e, t) {
  return e.expires_at ? Math.max(0, Math.ceil((Date.parse(e.expires_at) - t) / 6e4)) : null;
}
const oc = [
  { value: null, label: "All" },
  { value: "presence", label: "Connection" },
  { value: "telemetry", label: "Readings" },
  { value: "firmware", label: "Firmware events" },
  { value: "ota", label: "Install" },
  { value: "failure", label: "Failures" }
];
function pn(e) {
  const t = new Date(e);
  return Number.isNaN(t.getTime()) ? "—" : t.toLocaleTimeString([], { hour12: !1 });
}
function jt(e) {
  const t = Object.entries(e.fields).filter(([, n]) => n !== "").map(([n, i]) => `${n}=${i}`), a = e.count > 1 ? ` ×${e.count}` : "";
  return [e.event, ...t].join(" ") + a;
}
function lc(e) {
  return `${pn(e.at)}  ${e.source}  ${jt(e)}`;
}
const cc = 150, dc = ({ node: e }) => {
  const t = _((m) => m.fetchActivity), [a, n] = A(!1), [i, s] = A(null), [o, l] = A(null), [c, u] = A(!1), d = G(async () => {
    u(!0), l(await t(e.entry_id, { source: i, limit: cc })), u(!1);
  }, [t, e.entry_id, i]);
  return B(() => {
    a && d();
  }, [a, d]), /* @__PURE__ */ r("div", { className: "space-y-2", children: [
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: () => n((m) => !m),
        "aria-expanded": a,
        className: "allow-offline flex items-center gap-1 text-sm font-medium text-ha-primary",
        children: [
          /* @__PURE__ */ r($e, { className: y("h-4 w-4 transition-transform", a && "rotate-180") }),
          a ? "Hide activity log" : "Show activity log"
        ]
      }
    ),
    a && /* @__PURE__ */ r("div", { className: "space-y-2", children: [
      /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
        /* @__PURE__ */ r("div", { className: "flex flex-wrap gap-1", children: oc.map((m) => /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            onClick: () => s(m.value),
            className: y(
              "allow-offline px-2 py-0.5 rounded text-xs font-medium transition-colors",
              i === m.value ? "bg-ha-primary text-primary-foreground" : "bg-ha-card-subtle text-ha-muted hover:text-ha-text hover:bg-ha-border"
            ),
            children: m.label
          },
          m.label
        )) }),
        /* @__PURE__ */ r(C, { variant: "outline", size: "sm", className: "allow-offline", isLoading: c, onClick: d, children: "Refresh" })
      ] }),
      /* @__PURE__ */ r("div", { className: "max-h-72 overflow-auto rounded border border-ha-divider bg-ha-card-subtle p-2 font-mono text-xs leading-relaxed select-text", children: o === null || o.length === 0 ? /* @__PURE__ */ r("p", { className: "text-ha-muted", children: o === null ? "Loading…" : "Nothing recorded yet." }) : [...o].reverse().map((m) => /* @__PURE__ */ r("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ r("span", { className: "shrink-0 text-ha-muted", children: pn(m.at) }),
        /* @__PURE__ */ r("span", { className: "shrink-0 text-ha-muted w-16 truncate", children: m.source }),
        /* @__PURE__ */ r("span", { className: "min-w-0 break-words", children: jt(m) })
      ] }, `${m.first_at}-${m.source}-${m.event}-${jt(m)}`)) })
    ] })
  ] });
}, uc = {
  restart: "Restart asked by Home Assistant",
  update: "Update from Home Assistant",
  revert: "Revert asked by Home Assistant",
  factory_reset: "Factory reset from Home Assistant"
};
function hc(e) {
  const t = e.count > 1 ? ` ×${e.count}` : "";
  return e.cause ? uc[e.cause] + t : e.change === "rollback" ? "Rolled back to the previous firmware" + t : e.unexpected ? (e.reason ?? "Restarted") + t : "New firmware installed" + t;
}
function mc(e) {
  if (e < 60) return `${e} s`;
  const t = Math.floor(e / 60);
  if (t < 60) return `${t} min`;
  const a = Math.floor(t / 60);
  return a < 24 ? `${a} h ${t % 60} min` : `${Math.floor(a / 24)} d ${a % 24} h`;
}
function pc(e) {
  const t = [];
  return (e.cause || !e.unexpected || e.change) && e.reason && t.push(e.reason), e.ran_for_s !== null && t.push(`ran at least ${mc(e.ran_for_s)} before`), e.min_heap_kb !== null && t.push(`lowest free memory ${e.min_heap_kb} kB`), e.wifi_rssi !== null && t.push(`Wi‑Fi ${e.wifi_rssi} dBm`), e.version && t.push(e.version), e.missed > 0 && t.push(`${e.missed} more not seen`), t.join(" · ");
}
function fc(e) {
  return e.filter((t) => t.unexpected).reduce((t, a) => t + a.count + a.missed, 0);
}
const Za = 5;
function Ya(e) {
  const t = new Date(e);
  return Number.isNaN(t.getTime()) ? "—" : t.toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
}
const gc = ({ node: e }) => {
  const t = _((u) => u.fetchRestarts), [a, n] = A(null), [i, s] = A(!1), o = e.advanced_telemetry?.boot_id;
  if (B(() => {
    let u = !0;
    return t(e.entry_id).then((d) => u && n(d)), () => {
      u = !1;
    };
  }, [t, e.entry_id, o]), !a) return null;
  const l = [...a.entries].reverse(), c = fc(l);
  return /* @__PURE__ */ r("section", { className: "space-y-2", children: [
    /* @__PURE__ */ r("div", { className: "flex flex-wrap items-baseline justify-between gap-2 pb-1 border-b border-ha-divider", children: [
      /* @__PURE__ */ r("h4", { className: "text-sm font-medium", children: "Restart history" }),
      a.since && /* @__PURE__ */ r("span", { className: y("text-xs", c > 0 ? "text-warn" : "text-ha-muted"), children: [
        c,
        " unexpected since ",
        Ya(a.since)
      ] })
    ] }),
    l.length === 0 ? /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: "No restarts recorded yet." }) : /* @__PURE__ */ r("ul", { className: "divide-y divide-ha-divider", children: (i ? l : l.slice(0, Za)).map((u) => /* @__PURE__ */ r("li", { className: "flex gap-3 py-2 text-sm", children: [
      /* @__PURE__ */ r("span", { className: "h-5 flex items-center shrink-0", children: /* @__PURE__ */ r(Ze, { tone: u.unexpected ? "warn" : "ok" }) }),
      /* @__PURE__ */ r("span", { className: "w-28 shrink-0 text-ha-muted", children: Ya(u.last_at) }),
      /* @__PURE__ */ r("span", { className: "min-w-0 select-text", children: [
        /* @__PURE__ */ r("span", { className: y("block", u.unexpected && "text-warn"), children: hc(u) }),
        /* @__PURE__ */ r("span", { className: "block text-xs text-ha-muted", children: pc(u) })
      ] })
    ] }, `${u.at}-${u.boot_count}`)) }),
    l.length > Za && /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: () => s((u) => !u),
        "aria-expanded": i,
        className: "allow-offline flex items-center gap-1 text-sm font-medium text-ha-primary",
        children: [
          /* @__PURE__ */ r($e, { className: y("h-4 w-4 transition-transform", i && "rotate-180") }),
          i ? "Show fewer" : `Show all ${l.length}`
        ]
      }
    )
  ] });
}, bc = "—", xe = (e) => e == null || e === "" ? bc : String(e);
function O(e, t) {
  return `- ${e}: ${xe(t)}`;
}
function me(e, t) {
  return `## ${e}
${t.join(`
`)}`;
}
function vc(e) {
  const t = re[e.health]?.label, a = [O("State", t ? `${t} (${e.health})` : e.health)];
  if (e.health_reasons?.length)
    for (const n of e.health_reasons) {
      const i = pt[n.code]?.title, s = Object.keys(n.params ?? {}).length ? ` ${JSON.stringify(n.params)}` : "";
      a.push(`- Reason: ${n.code} [${n.severity}]${i ? ` – ${i}` : ""}${s}`);
    }
  else
    a.push("- Reasons: none");
  return a.push(O("Presence", e.presence_state)), a.push(O("AC answering after last install", e.ac_response)), a;
}
function wc(e) {
  const t = e.advanced_telemetry ?? {}, a = wt(e), n = a.kind ? da[a.kind] : null, i = [
    O("Installed", e.installed_version),
    O("Updates follow", e.track ? je[e.track] : null),
    O("Build", n),
    O("Running as", dt(e)),
    O("Commit", a.commit ? `${a.commit}${a.dirty ? " (uncommitted changes)" : ""}` : null),
    O("Running partition", e.active_slot),
    O("Trial run", e.trial_active ? e.trial_extended ? "extended (waiting for Wi-Fi)" : "in progress" : "no"),
    O("Verified by", $r(t.seal_reason)),
    O("Wi-Fi check", Rr(t.wifi_gate)?.label),
    O("Automatic rollbacks", t.rollback_cnt)
  ];
  return e.update?.available ? i.push(O("Update available", `${xe(e.update.from_version)} → ${xe(e.update.to_version)}`)) : i.push("- Update available: no"), i;
}
function xc(e) {
  const t = [
    O("Install state", e.ota_in_progress ? `${e.ota_state} (${Math.round(e.ota_progress)}%)` : e.ota_state),
    O("Flash result", e.flash_status),
    O("Failure reason", e.fail_reason),
    O("Last status message", e.status_message)
  ], a = e.trial_remaining_s;
  typeof a == "number" && a > 0 && t.push(O("Trial length (s)", a)), e.action_in_progress && t.push(O("Maintenance action", `${e.action_state} (${Math.round(e.action_progress ?? 0)}%)`));
  for (const i of Object.values(e.failures ?? {})) {
    if (!i) continue;
    const s = [i.stage, i.progress != null ? `${Math.round(i.progress)}%` : null].filter(Boolean).join(" at ");
    t.push(O(`Last ${i.process} failure`, `${i.code}${s ? ` (${s})` : ""} at ${i.at}`)), i.reason && t.push(O(`Last ${i.process} failure reason`, i.reason)), i.detail && t.push(O(`Last ${i.process} failure detail`, i.detail));
  }
  const n = e.rollback_alert;
  return n?.active && t.push(
    O("Rollback alert", `${xe(n.attempted_version)} reverted from ${xe(n.reverted_slot)}; reason: ${xe(n.reason)}${n.dismissed_at ? " (dismissed)" : ""}`)
  ), t;
}
function yc(e) {
  const t = e.recipe, a = [
    O("Brand", e.brand),
    O("Indoor model", e.indoor_model),
    O("Outdoor model", e.outdoor_model)
  ];
  return t ? (a.push(O("Connection profile", ft(t))), a.push(O("Profile source", t.active?.source)), a.push(O("Overrides", t.active?.overrides?.length ? t.active.overrides.join(", ") : null)), a.push(O("Profile change state", t.state))) : a.push("- Connection profile: not supported by the backend for this node"), a;
}
function fn(e, t, a = []) {
  const n = [
    "# OpenHVAC support report",
    [
      O("Generated", (/* @__PURE__ */ new Date()).toISOString()),
      O("Home Assistant", t?.config?.version),
      O("Browser", typeof navigator < "u" ? navigator.userAgent : null)
    ].join(`
`),
    me("Device", [
      O("Model", e.model),
      O("Board", e.board_rev),
      O("MAC", e.mac),
      O("Serial", e.serial_number),
      O("IP", e.host)
    ]),
    me("Health", vc(e)),
    me("Firmware", wc(e)),
    me("Last install / action", xc(e)),
    me("AC", yc(e))
  ];
  for (const i of ha(e, t))
    n.push(
      me(
        i.title,
        i.fields.map((s) => {
          const o = s.tone === "fault" ? " [FAULT]" : s.tone === "warn" ? " [WARNING]" : "", l = s.tone && s.hint ? ` – ${s.hint}` : "";
          return `- ${s.label}: ${xe(s.value)}${o}${l}`;
        })
      )
    );
  return a.length && n.push(me("Recent activity", a.map(lc))), n.push(
    "## Raw telemetry\n```json\n" + JSON.stringify(e.advanced_telemetry ?? {}, null, 2) + "\n```"
  ), n.join(`

`) + `
`;
}
const _c = ({ field: e }) => {
  const t = e.tone === "fault" ? gt : te;
  return /* @__PURE__ */ r("div", { className: "flex items-start gap-3 py-2 text-sm", children: [
    /* @__PURE__ */ r("dt", { className: "w-40 shrink-0 text-ha-muted", children: e.label }),
    /* @__PURE__ */ r("dd", { className: "flex-1 min-w-0", children: [
      /* @__PURE__ */ r("div", { className: "flex items-start gap-1.5", children: [
        e.ok && !e.tone && /* @__PURE__ */ r("span", { className: "h-5 flex items-center shrink-0", children: /* @__PURE__ */ r(Ze, { tone: "ok" }) }),
        e.tone && /* @__PURE__ */ r(t, { className: y("h-4 w-4 shrink-0 mt-0.5", e.tone === "fault" ? "text-fault" : "text-warn") }),
        /* @__PURE__ */ r(
          "span",
          {
            className: y(
              "min-w-0 break-words select-text",
              e.code && "font-mono",
              e.value === null && "text-ha-muted",
              e.tone === "fault" && "text-fault",
              e.tone === "warn" && "text-warn"
            ),
            children: e.value ?? "—"
          }
        ),
        e.code && e.value && /* @__PURE__ */ r(tn, { value: e.value, label: e.label })
      ] }),
      e.tone && e.hint && /* @__PURE__ */ r("p", { className: "text-xs text-ha-muted mt-0.5", children: e.hint })
    ] })
  ] });
}, kc = ({ node: e }) => {
  const t = _((v) => v.hass), a = _((v) => v.focusNode), n = _((v) => v.probeNode), i = _((v) => v.fetchActivity), s = _((v) => v.requestDiagnostics), o = _((v) => v.setActiveModal), l = _((v) => v.watchSupport), c = _((v) => v.supportJobs[e.entry_id]), u = hn(ze(c)), d = e.is_online !== !1, [m, p] = A(!0), [h, g] = A(!1), [f, b] = A(null);
  B(() => {
    l(e);
  }, [e.entry_id, l]), B(() => {
    if (!(!m || !d))
      return n(e.entry_id), a(e.node_id), () => {
        a(null);
      };
  }, [m, d, e.entry_id, e.node_id, a, n]);
  const x = J(() => ha(e, t), [e, t]).map((v) => ({ ...v, fields: v.fields.filter((L) => h || !L.advanced || L.tone) })).filter((v) => v.fields.length > 0);
  return /* @__PURE__ */ r("div", { className: "space-y-4", children: [
    /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ r("label", { className: "flex items-center gap-2.5 text-sm cursor-pointer", children: [
        /* @__PURE__ */ r(qe, { checked: m && d, disabled: !d, onCheckedChange: p }),
        /* @__PURE__ */ r("span", { children: "Live updates" })
      ] }),
      /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-2", children: [
        /* @__PURE__ */ r(
          C,
          {
            variant: "outline",
            size: "sm",
            className: "allow-offline gap-2",
            onClick: () => o("support", e),
            children: [
              ze(c) ? /* @__PURE__ */ r(X, { className: "h-4 w-4 animate-spin text-info" }) : /* @__PURE__ */ r(Te, { className: "h-4 w-4" }),
              ic(c, u)
            ]
          }
        ),
        /* @__PURE__ */ r(
          C,
          {
            variant: "outline",
            size: "sm",
            className: "allow-offline gap-2",
            onClick: async () => {
              try {
                d && await s(e.entry_id, { subpath: "system" });
                const v = await i(e.entry_id, { limit: 60 }), L = _.getState().fleetNodes.find((T) => T.entry_id === e.entry_id) ?? e;
                await navigator.clipboard.writeText(fn(L, t, v)), b("done");
              } catch {
                b("failed");
              }
              setTimeout(() => b(null), 2500);
            },
            children: [
              f === "done" ? /* @__PURE__ */ r(se, { className: "h-4 w-4 text-ok" }) : /* @__PURE__ */ r(ia, { className: "h-4 w-4" }),
              f === "done" ? "Copied" : f === "failed" ? "Couldn't copy" : "Copy for support"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ r("div", { className: "[column-width:340px] [column-gap:40px]", children: x.map((v) => /* @__PURE__ */ r("section", { className: "break-inside-avoid mb-4", children: [
      /* @__PURE__ */ r("h4", { className: "text-sm font-medium pb-1 border-b border-ha-divider", children: v.title }),
      /* @__PURE__ */ r("dl", { className: "divide-y divide-ha-divider", children: v.fields.map((L) => /* @__PURE__ */ r(_c, { field: L }, L.key)) })
    ] }, v.key)) }),
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: () => g((v) => !v),
        "aria-expanded": h,
        className: "allow-offline flex items-center gap-1 text-sm font-medium text-ha-primary",
        children: [
          /* @__PURE__ */ r($e, { className: y("h-4 w-4 transition-transform", h && "rotate-180") }),
          h ? "Show less" : "Show all details"
        ]
      }
    ),
    /* @__PURE__ */ r(gc, { node: e }),
    /* @__PURE__ */ r(dc, { node: e })
  ] });
}, Nc = {
  control: We,
  updates: Zr,
  diagnostics: oa
}, Cc = ({ hasKey: e }) => {
  const t = Wi(e), a = e ? Wr : No, n = e ? "text-ok" : "text-warn";
  return /* @__PURE__ */ r("section", { "aria-label": "Security", className: "overflow-hidden rounded-xl border border-ha-border", children: [
    /* @__PURE__ */ r("div", { className: y("flex items-center gap-3 px-4 py-3", e ? "bg-ok/10" : "bg-warn/10"), children: [
      /* @__PURE__ */ r(a, { className: y("h-7 w-7 shrink-0", n) }),
      /* @__PURE__ */ r("div", { className: "min-w-0", children: [
        /* @__PURE__ */ r("h4", { className: "text-sm font-medium", children: t.title }),
        /* @__PURE__ */ r("p", { className: "text-xs text-ha-muted", children: t.note })
      ] })
    ] }),
    /* @__PURE__ */ r("ul", { className: "grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-ha-divider border-t border-ha-border", children: t.areas.map((i) => {
      const s = Nc[i.id];
      return /* @__PURE__ */ r("li", { className: "min-w-0 px-4 py-3", children: [
        /* @__PURE__ */ r("p", { className: "flex items-center gap-2 text-xs text-ha-muted", children: [
          /* @__PURE__ */ r(s, { className: "h-4 w-4 shrink-0" }),
          i.label
        ] }),
        /* @__PURE__ */ r("p", { className: y("mt-1 text-sm font-medium", !e && n), children: i.value }),
        /* @__PURE__ */ r("p", { className: "text-xs text-ha-muted", children: i.detail })
      ] }, i.id);
    }) })
  ] });
}, Lc = [
  ["overview", "Overview"],
  ["diagnostics", "Diagnostics"],
  ["terminal", "Terminal"],
  ["settings", "Settings"]
], Ac = {
  dialogSize: "xl",
  pane: "h-[min(58vh,520px)]",
  paneMin: "min-h-[min(58vh,520px)]"
}, Sc = {
  dialogSize: "full",
  pane: "h-[min(72vh,760px)]",
  paneMin: "min-h-[min(72vh,760px)]"
}, Hc = {
  terminal: Sc
};
function gn(e = "overview") {
  const [t, a] = A(e), n = Hc[t] ?? Ac, i = G(() => a(e), [e]);
  return J(() => ({ tab: t, setTab: a, layout: n, reset: i }), [t, n, i]);
}
function bn(e, t, a = !0) {
  const n = _((s) => s.requestedTab), i = _((s) => s.takeRequestedTab);
  B(() => {
    if (!a || !e || n?.nodeId !== e) return;
    const s = i(e);
    s && t(s);
  }, [a, e, n, i, t]);
}
const Ht = ({
  title: e,
  children: t,
  className: a
}) => /* @__PURE__ */ r("section", { className: y("space-y-2", a), children: [
  /* @__PURE__ */ r("h4", { className: "text-sm font-medium text-ha-muted", children: e }),
  t
] }), Tc = ({
  reason: e,
  port: t,
  stale: a
}) => {
  const n = pt[e.code];
  if (!n) return null;
  const i = e.code.startsWith("key_");
  a = a && !i;
  const s = e.severity === "fault" ? gt : te, o = a ? "text-ha-muted" : e.severity === "fault" ? "text-fault" : "text-warn";
  return /* @__PURE__ */ r("li", { className: "flex gap-3", children: [
    /* @__PURE__ */ r(s, { className: y("h-5 w-5 shrink-0 mt-0.5", o) }),
    /* @__PURE__ */ r("div", { className: "min-w-0", children: [
      /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: [
        a && /* @__PURE__ */ r("span", { className: "text-ha-muted font-normal", children: "Last reported: " }),
        n.title
      ] }),
      /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: n.fix({ port: t, params: e.params }) }),
      i && /* @__PURE__ */ r(ln, { className: "mt-2" })
    ] })
  ] });
}, vn = ({
  node: e,
  tabs: t,
  fixed: a = !1
}) => {
  const n = gn(), { tab: i, setTab: s, layout: o } = t ?? n;
  bn(e.node_id, s, !t), B(() => {
    e.ota_in_progress && s("overview");
  }, [e.ota_in_progress, s]);
  const l = a ? "flex-1 min-h-0" : o.pane, c = _((k) => k.hass), u = _((k) => k.setActiveModal), d = _((k) => k.setNodeChannel), m = _((k) => k.updateNode), p = _((k) => !!k.submitting[e.node_id]), h = xt(e.brand), g = on(e), [f, b] = A(!1), w = e.is_online !== !1, x = Ue(e), v = h?.protocol_port ?? null, L = e.health_reasons ?? [], T = wt(e), N = Be(e.last_seen, c, {
    withRelative: !0,
    fallback: e.last_seen_formatted ?? null
  }), V = async (k) => {
    if (k !== e.track) {
      b(!0);
      try {
        await d(e, k);
      } finally {
        b(!1);
      }
    }
  }, E = g.find((k) => k.key === "restart"), F = /* @__PURE__ */ r("div", { className: "flex items-center gap-2 border-b border-ha-divider -mt-1 shrink-0", children: [
    /* @__PURE__ */ r("div", { role: "tablist", "aria-label": "Adapter details", className: "flex gap-1 flex-1 min-w-0 overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden", children: Lc.map(([k, S]) => /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        role: "tab",
        "aria-selected": i === k,
        onClick: () => s(k),
        className: y(
          "allow-offline px-3 sm:px-4 py-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap",
          i === k ? "border-ha-primary text-ha-primary" : "border-transparent text-ha-muted hover:text-ha-text"
        ),
        children: S
      },
      k
    )) }),
    E && /* @__PURE__ */ r(
      C,
      {
        variant: "ghost",
        size: "sm",
        disabled: E.disabled,
        onClick: E.onSelect,
        className: "shrink-0 gap-1.5 mb-1",
        title: "Restart adapter",
        children: [
          /* @__PURE__ */ r(Pe, { className: "h-4 w-4" }),
          /* @__PURE__ */ r("span", { className: "hidden sm:inline", children: "Restart" })
        ]
      }
    )
  ] });
  return /* @__PURE__ */ r(
    "div",
    {
      className: a ? "flex flex-col gap-5 flex-1 min-h-0" : "space-y-5",
      "data-device-offline": !w,
      children: [
        F,
        i === "terminal" ? /* @__PURE__ */ r("div", { className: y(l, "min-w-0"), children: w ? /* @__PURE__ */ r(xl, { node: e, fill: !0 }) : /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted py-8 text-center", children: "The console is available when the adapter is online." }) }) : i === "settings" ? /* @__PURE__ */ r("div", { className: y(l, "overflow-y-auto pr-1"), children: /* @__PURE__ */ r(dn, { node: e }) }) : i === "diagnostics" ? /* @__PURE__ */ r("div", { className: y(l, "overflow-y-auto pr-1 space-y-4"), children: /* @__PURE__ */ r(kc, { node: e }) }) : /* @__PURE__ */ r("div", { className: y(a ? "flex-1 min-h-0 overflow-y-auto pr-1" : o.paneMin, "space-y-5"), children: [
          /* @__PURE__ */ r(Dl, { node: e }),
          /* @__PURE__ */ r(Ol, { node: e }),
          (!w || L.length > 0 || e.health === "securing") && /* @__PURE__ */ r(Ht, { title: "Status", children: [
            e.health === "securing" && /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ r(X, { className: "h-5 w-5 shrink-0 mt-0.5 animate-spin text-info" }),
              /* @__PURE__ */ r("p", { className: "text-sm", children: na })
            ] }),
            !w && e.health !== "securing" && /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ r(Yr, { className: "h-5 w-5 shrink-0 mt-0.5 text-ha-muted" }),
              /* @__PURE__ */ r("div", { children: [
                /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "Can't reach the adapter" }),
                /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: [
                  "Check that the indoor unit has power and the adapter is on your Wi-Fi.",
                  N ? ` Last seen ${N}.` : ""
                ] })
              ] })
            ] }),
            L.length > 0 && /* @__PURE__ */ r("ul", { className: "space-y-3", children: L.map((k) => /* @__PURE__ */ r(Tc, { reason: k, port: v, stale: !w }, k.code)) })
          ] }),
          w && /* @__PURE__ */ r(Ht, { title: "At a glance", children: /* @__PURE__ */ r(sl, { node: e }) }),
          e.has_security_key !== void 0 && e.health !== "securing" && e.health !== "key_problem" && /* @__PURE__ */ r(Cc, { hasKey: e.has_security_key }),
          /* @__PURE__ */ r(Ht, { title: "AC & firmware", children: [
            /* @__PURE__ */ r("div", { className: "divide-y divide-ha-divider", children: [
              /* @__PURE__ */ r(
                Xe,
                {
                  label: "Connected to",
                  action: /* @__PURE__ */ r(
                    C,
                    {
                      variant: "outline",
                      size: "sm",
                      disabled: !w || x,
                      onClick: () => u("change_ac", e),
                      children: "Change"
                    }
                  ),
                  children: /* @__PURE__ */ r(ge, { value: Dr(h, e.brand) })
                }
              ),
              e.brand && e.recipe && /* @__PURE__ */ r(
                Xe,
                {
                  label: "Connection",
                  action: e.recipe.supported ? /* @__PURE__ */ r(
                    C,
                    {
                      variant: "outline",
                      size: "sm",
                      disabled: !w || x,
                      onClick: () => u("recipe", e),
                      children: "Change"
                    }
                  ) : void 0,
                  children: e.recipe.supported ? /* @__PURE__ */ r(R, { children: [
                    /* @__PURE__ */ r(ge, { value: ft(e.recipe) }),
                    e.recipe.active && e.recipe.active.source === "nvs" && He(e.recipe.active.uart) && /* @__PURE__ */ r("span", { className: "block text-xs text-ha-muted", children: He(e.recipe.active.uart) }),
                    e.recipe.active?.source === "compiled" && e.recipe.suggested.length > 0 && /* @__PURE__ */ r("span", { className: "block text-xs text-info", children: "A profile matches your indoor unit model" })
                  ] }) : /* @__PURE__ */ r("span", { className: "text-ha-muted", children: "Needs a firmware update to change" })
                }
              ),
              /* @__PURE__ */ r(
                Xe,
                {
                  label: "Firmware",
                  action: e.update?.available && e.update.to_version && !x ? /* @__PURE__ */ r(C, { size: "sm", disabled: !w, isLoading: p, onClick: () => m(e), children: [
                    "Update to ",
                    e.update.to_version
                  ] }) : void 0,
                  children: /* @__PURE__ */ r(ge, { value: e.installed_version })
                }
              ),
              /* @__PURE__ */ r(Xe, { label: "Build", children: T.kind || T.commit ? /* @__PURE__ */ r("span", { className: "flex flex-wrap items-center gap-x-2 gap-y-1", children: [
                T.kind && /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1.5", children: [
                  /* @__PURE__ */ r(Ze, { tone: T.kind === "official" ? "ok" : T.kind === "local" ? "warn" : "info" }),
                  da[T.kind]
                ] }),
                T.commit && /* @__PURE__ */ r("code", { className: "font-mono text-sm", children: T.commit }),
                T.dirty && /* @__PURE__ */ r("span", { className: "text-xs text-warn", title: "Built from files that had uncommitted changes", children: "uncommitted changes" })
              ] }) : /* @__PURE__ */ r(ge, { value: null }) }),
              /* @__PURE__ */ r("div", { className: "py-2 space-y-2", children: [
                /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-3 text-sm", children: [
                  /* @__PURE__ */ r("span", { className: "text-ha-muted w-28 shrink-0", children: "Updates" }),
                  /* @__PURE__ */ r(
                    "div",
                    {
                      role: "radiogroup",
                      "aria-label": "Release track",
                      className: "inline-flex rounded-lg border border-ha-border p-0.5 bg-ha-bg",
                      children: ["stable", "prerelease"].map((k) => /* @__PURE__ */ r(
                        "button",
                        {
                          type: "button",
                          role: "radio",
                          "aria-checked": e.track === k,
                          disabled: f || x,
                          onClick: () => V(k),
                          className: y(
                            "allow-offline px-3 py-1 text-sm rounded-md transition-colors",
                            e.track === k ? "bg-ha-primary text-primary-foreground" : "text-ha-muted hover:text-ha-text"
                          ),
                          children: je[k]
                        },
                        k
                      ))
                    }
                  )
                ] }),
                e.track_state === "early_access_only" && /* @__PURE__ */ r("p", { className: "flex gap-2 text-sm text-ha-muted", children: [
                  /* @__PURE__ */ r(ie, { className: "h-4 w-4 shrink-0 mt-0.5 text-info" }),
                  /* @__PURE__ */ r("span", { children: [
                    "There's no stable release for ",
                    h?.brand_name ?? "this AC",
                    " yet. Choose Early access to get the latest firmware."
                  ] })
                ] }),
                e.track_state === "no_releases" && /* @__PURE__ */ r("p", { className: "flex gap-2 text-sm text-ha-muted", children: [
                  /* @__PURE__ */ r(ie, { className: "h-4 w-4 shrink-0 mt-0.5 text-info" }),
                  /* @__PURE__ */ r("span", { children: "No firmware has been published for this AC brand yet." })
                ] }),
                e.track === "prerelease" && e.track_state === "available" && /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: "Early access gets new firmware first. It's tested, but may have rough edges." })
              ] })
            ] }),
            /* @__PURE__ */ r(Gl, { node: e, disabled: !w || x }),
            /* @__PURE__ */ r("div", { className: "flex flex-wrap gap-2 pt-1", children: g.filter((k) => k.key === "version_history" || k.key === "changelog").map((k) => /* @__PURE__ */ r(C, { variant: "ghost", size: "sm", disabled: k.disabled, onClick: k.onSelect, className: "allow-offline text-ha-primary", children: k.label }, k.key)) })
          ] })
        ] })
      ]
    }
  );
}, Mc = sn(
  "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80",
        secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive: "border-transparent bg-destructive text-destructive-foreground shadow hover:bg-destructive/80",
        outline: "text-foreground border-border",
        online: "border-ok/30 bg-ok/10 text-ok font-medium",
        offline: "border-fault/30 bg-fault/10 text-fault font-medium",
        flashing: "border-info/40 bg-info/15 text-info animate-pulse font-medium",
        slot: "border-info/30 bg-info/10 text-info font-mono text-xs",
        brand: "border-info/30 bg-info/10 text-info font-semibold tracking-wider text-xs",
        version: "border-ha-border bg-ha-card-subtle text-ha-text font-mono text-xs"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function Vc({ className: e, variant: t, ...a }) {
  return /* @__PURE__ */ r("div", { className: y(Mc({ variant: t }), e), ...a });
}
function $c(e) {
  if (!e.brand) return null;
  const a = e.available_brand_descriptors?.find((n) => n.key === e.brand)?.label?.split(" (")[0].trim();
  return a || e.brand.charAt(0).toUpperCase() + e.brand.slice(1);
}
const wn = ({ node: e }) => {
  const t = $c(e);
  return t ? /* @__PURE__ */ r(Vc, { variant: "brand", className: "normal-case tracking-normal", title: `Air conditioner brand: ${t}`, children: t }) : null;
};
function Rc(e) {
  const { health: t, presence_state: a } = e;
  if (t === "key_problem")
    return { tone: "warn", pulse: "none", label: re[t].label };
  if (t === "securing")
    return { tone: "info", pulse: "fast", label: re[t].label };
  if (t === "offline" || a === "offline" || e.is_online === !1)
    return { tone: "muted", pulse: "none", label: "Offline" };
  if (t === "updating" || t === "verifying" || t === "maintenance")
    return { tone: "info", pulse: "fast", label: re[t].label };
  if (a === "unresponsive" || a === "reconnecting")
    return {
      tone: "warn",
      pulse: "fast",
      label: a === "reconnecting" ? "Reconnecting" : "Not responding"
    };
  const { tone: n, label: i } = re[t] ?? re.offline;
  return { tone: t === "update_available" ? "ok" : n, pulse: "slow", label: i };
}
const Dc = ({ node: e, className: t }) => {
  const { tone: a, pulse: n, label: i } = Rc(e);
  return /* @__PURE__ */ r(Ze, { tone: a, pulse: n, label: i, className: y("h-2.5 w-2.5", t) });
}, Ec = ({ nodeId: e }) => {
  const t = _((n) => {
    const i = n.fleetNodes.find((s) => s.node_id === e)?.advanced_telemetry;
    return zt(i?.wifi_rssi ?? i?.initial_rssi);
  }), a = _(
    (n) => zt(n.fleetNodes.find((i) => i.node_id === e)?.advanced_telemetry?.uptime_s)
  );
  return /* @__PURE__ */ r("div", { className: "flex items-center gap-4 text-sm text-ha-muted", children: [
    /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1.5", title: "Time since the adapter last restarted", children: [
      /* @__PURE__ */ r(Pr, { className: "h-4 w-4", "aria-hidden": !0 }),
      /* @__PURE__ */ r("span", { className: "text-ha-text", children: Ai(a) ?? "—" })
    ] }),
    /* @__PURE__ */ r(nn, { rssi: t, showDbm: !0 })
  ] });
}, xn = ({ className: e, title: t, ...a }) => /* @__PURE__ */ r(
  "svg",
  {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 3.5 28 17",
    fill: "none",
    role: t ? "img" : void 0,
    "aria-hidden": t ? void 0 : !0,
    className: y("h-5 w-auto", e),
    ...a,
    children: [
      t && /* @__PURE__ */ r("title", { children: t }),
      /* @__PURE__ */ r(
        "path",
        {
          fill: "currentColor",
          fillRule: "evenodd",
          d: "M3 4.5C1.89543 4.5 1 5.39543 1 6.5V13C1 14.1046 1.89543 15 3 15H25C26.1046 15 27 14.1046 27 13V6.5C27 5.39543 26.1046 4.5 25 4.5H3ZM5.5 11.75C5.08579 11.75 4.75 12.0858 4.75 12.5C4.75 12.9142 5.08579 13.25 5.5 13.25H22.5C22.9142 13.25 23.25 12.9142 23.25 12.5C23.25 12.0858 22.9142 11.75 22.5 11.75H5.5ZM23.25 8C23.25 8.55228 22.8023 9 22.25 9C21.6977 9 21.25 8.55228 21.25 8C21.25 7.44772 21.6977 7 22.25 7C22.8023 7 23.25 7.44772 23.25 8Z"
        }
      ),
      /* @__PURE__ */ r(
        "path",
        {
          d: "M8 17L7.1 19.2M14 17V19.3M20 17L20.9 19.2",
          stroke: "currentColor",
          strokeWidth: "1.5",
          strokeLinecap: "round"
        }
      )
    ]
  }
), Oc = ({ node: e, className: t }) => {
  const a = e.is_online === !1 || e.health === "offline";
  return /* @__PURE__ */ r(
    "span",
    {
      className: y(
        "relative inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl",
        // Quiet tile so only the mark stands out.
        "bg-ha-card-subtle/40 border border-ha-divider/60",
        a ? "text-ha-muted" : "text-ha-text",
        t
      ),
      children: [
        /* @__PURE__ */ r(xn, { className: "h-4" }),
        /* @__PURE__ */ r(
          Dc,
          {
            node: e,
            className: "absolute -bottom-1 -right-1 ring-2 ring-ha-card box-content"
          }
        )
      ]
    }
  );
}, Fc = ["preflight", "downloading", "verifying", "flashing"], Pc = ({ nodeId: e, detailMode: t }) => {
  const a = ye(e), n = _((d) => d.expandedNodes.has(e)), i = _((d) => d.toggleExpanded), s = _((d) => d.openDetail), o = _((d) => d.showDetailTab);
  if (!a) return null;
  const l = t === "inline" && n, c = () => t === "inline" ? i(e) : s(e), u = () => t === "inline" ? o(e, "terminal") : s(e, "terminal");
  return /* @__PURE__ */ r(
    "article",
    {
      className: y(
        "flex flex-col rounded-[var(--radius)] border border-ha-border bg-ha-card text-ha-text",
        "shadow-[var(--ha-shadow)]"
      ),
      "data-device-offline": a.is_online === !1,
      children: [
        /* @__PURE__ */ r(zc, { node: a, onDetails: c, expanded: l }),
        l && /* @__PURE__ */ r("div", { className: "border-t border-ha-divider px-4 py-4", children: /* @__PURE__ */ r(vn, { node: a }) }),
        /* @__PURE__ */ r(
          Ic,
          {
            node: a,
            onDetails: c,
            onTerminal: u,
            expanded: l,
            detailMode: t
          }
        )
      ]
    }
  );
}, zc = ({
  node: e,
  onDetails: t,
  expanded: a
}) => {
  const n = xt(e.brand), i = Dr(n, e.brand), s = e.is_online !== !1 && e.health !== "offline";
  return /* @__PURE__ */ r(
    "button",
    {
      type: "button",
      onClick: t,
      "aria-expanded": a,
      className: "allow-offline text-left px-4 pt-4 pb-3 space-y-2 rounded-t-[var(--radius)] hover:bg-ha-card-subtle/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ha-primary",
      children: [
        /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ r("div", { className: "flex items-center gap-3 min-w-0", children: [
            /* @__PURE__ */ r(Oc, { node: e }),
            /* @__PURE__ */ r("div", { className: "min-w-0", children: [
              /* @__PURE__ */ r("h3", { className: "text-base font-medium truncate", children: e.name }),
              /* @__PURE__ */ r("div", { className: "flex items-center gap-2 min-w-0", children: [
                /* @__PURE__ */ r(wn, { node: e }),
                e.area && /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted truncate", children: e.area })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ r("div", { className: "flex items-center gap-2 shrink-0", children: [
            /* @__PURE__ */ r(ll, { node: e }),
            e.health !== "ok" && /* @__PURE__ */ r(Or, { health: e.health, label: Er(e), dot: !1 })
          ] })
        ] }),
        /* @__PURE__ */ r("dl", { className: "text-sm space-y-1", children: [
          /* @__PURE__ */ r("div", { className: "flex gap-2 min-w-0", children: [
            /* @__PURE__ */ r("dt", { className: "text-ha-muted w-20 shrink-0", children: "AC" }),
            /* @__PURE__ */ r("dd", { className: "truncate", children: /* @__PURE__ */ r(ge, { value: i }) })
          ] }),
          /* @__PURE__ */ r("div", { className: "flex gap-2 min-w-0", children: [
            /* @__PURE__ */ r("dt", { className: "text-ha-muted w-20 shrink-0", children: "Firmware" }),
            /* @__PURE__ */ r("dd", { className: "truncate", children: [
              /* @__PURE__ */ r(ge, { value: e.installed_version }),
              e.installed_version && dt(e) && /* @__PURE__ */ r("span", { className: "text-ha-muted", children: [
                " · ",
                dt(e)
              ] })
            ] })
          ] })
        ] }),
        e.health === "key_problem" && e.health_reasons[0] && /* @__PURE__ */ r("p", { className: "text-sm text-warn truncate", children: pt[e.health_reasons[0].code]?.title }),
        e.health === "securing" && /* @__PURE__ */ r("p", { className: "text-sm text-info", children: na }),
        (e.health === "not_configured" || e.setup.needs_onboarding) && /* @__PURE__ */ r("p", { className: "text-sm text-warn truncate", children: "Choose which AC this adapter is connected to" }),
        s && /* @__PURE__ */ r(Ec, { nodeId: e.node_id })
      ]
    }
  );
}, Ic = ({ node: e, onDetails: t, onTerminal: a, expanded: n, detailMode: i }) => {
  const s = _((b) => b.hass), o = _((b) => !!b.submitting[e.node_id]), l = _((b) => b.errors[e.node_id]), c = _((b) => b.updateNode), u = _((b) => b.cancelFlash), d = _((b) => b.dismissRollbackAlert), m = _((b) => b.setActiveModal), p = on(e), g = /* @__PURE__ */ r(
    C,
    {
      variant: "ghost",
      size: "sm",
      onClick: t,
      className: "allow-offline text-ha-primary gap-1",
      "aria-expanded": i === "inline" ? n : void 0,
      children: [
        n ? "Hide details" : "Details",
        /* @__PURE__ */ r(i === "inline" ? $e : mo, { className: y("h-4 w-4 transition-transform", n && "rotate-180") })
      ]
    }
  );
  let f;
  if (e.ota_in_progress)
    f = /* @__PURE__ */ r("div", { className: "flex items-center gap-3 w-full min-w-0", children: [
      /* @__PURE__ */ r(vt, { state: e.ota_state, progress: e.ota_progress, probationS: e.trial_remaining_s, extended: e.trial_extended, compact: !0 }),
      e.ota_state && Fc.includes(e.ota_state) && /* @__PURE__ */ r(C, { variant: "ghost", size: "sm", onClick: () => u(e.entry_id), children: "Cancel" })
    ] });
  else if (e.action_in_progress)
    f = /* @__PURE__ */ r("span", { className: "flex items-center gap-2 text-sm text-ha-muted", children: [
      /* @__PURE__ */ r(X, { className: "h-4 w-4 animate-spin text-info" }),
      " Restarting…"
    ] });
  else if (e.health === "securing")
    f = /* @__PURE__ */ r("span", { className: "flex items-center gap-2 text-sm text-ha-muted", children: [
      /* @__PURE__ */ r(X, { className: "h-4 w-4 animate-spin text-info" }),
      " Reconnecting…"
    ] });
  else if (e.health === "key_problem")
    f = /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ r(ln, {}),
      g
    ] });
  else if (e.health === "offline") {
    const b = Be(e.last_seen, s, {
      withRelative: !0,
      fallback: e.last_seen_formatted ?? null
    });
    f = /* @__PURE__ */ r("span", { className: "flex items-center gap-2 text-sm text-ha-muted min-w-0", children: [
      /* @__PURE__ */ r(Yr, { className: "h-4 w-4 shrink-0" }),
      /* @__PURE__ */ r("span", { className: "truncate", children: b ? `Last seen ${b}` : "Offline" })
    ] });
  } else e.setup.needs_onboarding ? f = /* @__PURE__ */ r(C, { onClick: () => m("setup", e), children: "Set up" }) : e.health === "not_configured" ? f = /* @__PURE__ */ r(C, { onClick: () => m("change_ac", e), children: "Set up" }) : e.health === "rolled_back" ? f = /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ r(C, { variant: "outline", onClick: () => d(e.node_id), children: "Got it" }),
    g
  ] }) : e.update?.available && e.update.to_version ? f = /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ r(C, { onClick: () => c(e), isLoading: o, loadingText: "Starting…", children: [
      "Update to ",
      e.update.to_version
    ] }),
    g
  ] }) : e.health === "no_ac_response" || e.health === "fault" || e.health === "safe_recovery" ? f = /* @__PURE__ */ r(C, { variant: "outline", onClick: t, className: "allow-offline", children: "Troubleshoot" }) : f = g;
  return /* @__PURE__ */ r("footer", { className: "mt-auto border-t border-ha-divider px-4 py-2.5 space-y-1", children: [
    /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2 min-h-[40px]", children: [
      /* @__PURE__ */ r("div", { className: "min-w-0 flex-1 flex items-center", children: f }),
      /* @__PURE__ */ r("div", { className: "flex items-center gap-1 shrink-0", children: [
        /* @__PURE__ */ r(
          C,
          {
            variant: "ghost",
            size: "icon",
            title: "Live terminal",
            "aria-label": `Live terminal for ${e.name}`,
            disabled: e.is_online === !1,
            onClick: a,
            children: /* @__PURE__ */ r(oa, { className: "h-5 w-5" })
          }
        ),
        /* @__PURE__ */ r(ol, { items: p, label: `More actions for ${e.name}` })
      ] })
    ] }),
    l && /* @__PURE__ */ r("p", { className: "text-xs text-fault", children: l })
  ] });
}, Bc = () => {
  const e = _((s) => s.detailNodeId), t = _((s) => s.openDetail), a = ye(e ?? ""), n = gn(), { reset: i } = n;
  return B(() => {
    i();
  }, [e, i]), bn(e, n.setTab), !e || !a ? null : /* @__PURE__ */ r(
    ae,
    {
      open: !0,
      onOpenChange: (s) => !s && t(null),
      size: n.layout.dialogSize,
      resizable: { storageKey: "openhvac.detail-dialog.size" },
      icon: /* @__PURE__ */ r(xn, { className: "h-[18px]" }),
      iconClassName: "text-ha-text",
      title: a.name,
      badge: /* @__PURE__ */ r(Or, { health: a.health, label: Er(a) }),
      subtitle: /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-2", children: [
        /* @__PURE__ */ r(wn, { node: a }),
        a.area
      ] }),
      children: ({ fixed: s }) => /* @__PURE__ */ r("div", { className: s ? "py-2 flex-1 min-h-0 flex flex-col" : "py-2", children: /* @__PURE__ */ r(vn, { node: a, tabs: n, fixed: s }) })
    }
  );
};
function yn(e, t) {
  const a = t.track ?? "stable", n = e.targets?.[a];
  if (n) return { brand: e, channel: a, release: n, needsEarlyAccess: !1 };
  const i = e.targets?.prerelease;
  return i ? { brand: e, channel: "prerelease", release: i, needsEarlyAccess: !0 } : null;
}
function _n(e, t, a) {
  const n = K(!1), i = K(void 0);
  return B(() => {
    if (!t || !e) return;
    if (e.ota_in_progress) {
      n.current = !0;
      return;
    }
    const s = e.ota_state === "completed" || e.ota_state === "failed";
    (n.current || s && e.ota_state !== i.current) && a();
  }, [t, e?.ota_in_progress, e?.ota_state, e]), G(() => {
    n.current = !1, i.current = e?.ota_state;
  }, [e?.ota_state]);
}
const kn = ({
  node: e,
  plan: t,
  currentBrand: a,
  installs: n = !0,
  acceptEarly: i,
  onAcceptEarly: s
}) => /* @__PURE__ */ r("div", { className: "space-y-4", children: [
  /* @__PURE__ */ r("div", { className: "flex gap-3 rounded-lg bg-ha-card-subtle/60 p-3", children: [
    /* @__PURE__ */ r(We, { className: "h-6 w-6 shrink-0 text-ha-primary" }),
    /* @__PURE__ */ r("p", { className: "text-sm", children: [
      "Plug the adapter into the ",
      /* @__PURE__ */ r("strong", { children: t.brand.protocol_port }),
      " port on your",
      " ",
      /* @__PURE__ */ r("strong", { children: t.brand.brand_name }),
      " indoor unit",
      n ? ", then install" : "",
      "."
    ] })
  ] }),
  n && /* @__PURE__ */ r("dl", { className: "text-sm space-y-1", children: [
    /* @__PURE__ */ r("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ r("dt", { className: "text-ha-muted w-24", children: "Firmware" }),
      /* @__PURE__ */ r("dd", { children: [
        t.release.version,
        " · ",
        je[t.channel]
      ] })
    ] }),
    /* @__PURE__ */ r("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ r("dt", { className: "text-ha-muted w-24", children: "Takes" }),
      /* @__PURE__ */ r("dd", { children: "About 2 minutes. Keep the indoor unit powered." })
    ] })
  ] }),
  n && es(
    { key: e.brand, name: a?.brand_name ?? null },
    t.brand,
    e.recipe?.active?.source === "nvs"
  ).map((o) => /* @__PURE__ */ r("p", { className: "flex gap-2 text-sm text-ha-muted", children: [
    /* @__PURE__ */ r(ie, { className: "h-4 w-4 shrink-0 mt-0.5 text-info" }),
    o
  ] }, o)),
  n && t.needsEarlyAccess && /* @__PURE__ */ r("label", { className: "flex gap-3 items-start rounded-lg border border-ha-border p-3 cursor-pointer", children: [
    /* @__PURE__ */ r(
      "input",
      {
        type: "checkbox",
        className: "mt-1 accent-[var(--ha-primary)]",
        checked: i,
        onChange: (o) => s(o.currentTarget.checked)
      }
    ),
    /* @__PURE__ */ r("span", { className: "text-sm", children: [
      /* @__PURE__ */ r("span", { className: "font-medium", children: "Use Early access for this adapter" }),
      /* @__PURE__ */ r("span", { className: "block text-ha-muted", children: [
        t.brand.brand_name,
        " has no stable release yet. Early access firmware is tested, but may have rough edges. You can switch back to Stable later."
      ] })
    ] })
  ] })
] }), Nn = ({ node: e, brands: t, allowCurrent: a = !1, onPick: n }) => /* @__PURE__ */ r("div", { className: "space-y-3", children: [
  /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: "Choose the brand of the indoor unit this adapter is plugged into. The adapter will install the matching firmware over your network." }),
  t.length === 0 ? /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted py-6 text-center", children: "The firmware list hasn't loaded yet. Check your internet connection and try again." }) : /* @__PURE__ */ r("ul", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2", children: t.map((i) => {
    const s = yn(i, e), o = i.key === e.brand;
    return /* @__PURE__ */ r("li", { children: /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        disabled: !s || o && !a,
        onClick: () => s && n(s),
        className: y(
          "w-full text-left rounded-lg border px-3 py-3 transition-colors",
          "border-ha-border hover:border-ha-primary hover:bg-ha-card-subtle/50",
          "disabled:hover:border-ha-border disabled:hover:bg-transparent disabled:cursor-default",
          o && "border-ha-primary"
        ),
        children: [
          /* @__PURE__ */ r("span", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ r("span", { className: "text-sm font-medium", children: i.brand_name }),
            o && /* @__PURE__ */ r("span", { className: "text-xs text-ha-primary", children: "Current" })
          ] }),
          /* @__PURE__ */ r("span", { className: "block text-sm text-ha-muted", children: [
            "Uses the ",
            i.protocol_port,
            " port"
          ] }),
          s?.needsEarlyAccess && !o && /* @__PURE__ */ r("span", { className: "block text-xs text-info mt-1", children: "Early access only" })
        ]
      }
    ) }, i.key);
  }) })
] }), Uc = ({ nodeId: e, onClose: t }) => {
  const a = ye(e), n = _((S) => S.catalog), i = _((S) => S.flashNode), s = _((S) => S.setNodeChannel), o = _((S) => S.setActiveModal), l = _((S) => S.errors[e]), [c, u] = A("pick"), [d, m] = A(null), [p, h] = A(!1), [g, f] = A({
    brand: null,
    plan: null
  }), b = _n(a, c === "installing", () => u("result"));
  if (!a) return null;
  const w = n?.brands ?? [], x = !a.brand, v = async (S) => {
    f({
      brand: a.brand,
      plan: a.brand ? L(a.brand) : null
    }), b(), u("installing"), S.needsEarlyAccess && await s(a, "prerelease"), await i(a, S.brand.key, S.release.version) || u("result");
  }, L = (S) => {
    const $ = w.find((z) => z.key === S);
    return $ ? yn($, a) : null;
  }, T = w.find((S) => S.key === a.brand), N = a.previous_firmware, V = a.ota_state === "failed" || !!l && c === "result", E = a.ac_response === "ok";
  let F, k;
  if (c === "pick")
    F = /* @__PURE__ */ r(
      Nn,
      {
        node: a,
        brands: w,
        onPick: (S) => {
          m(S), h(!1), u("confirm");
        }
      }
    ), k = /* @__PURE__ */ r(C, { variant: "ghost", onClick: t, children: "Cancel" });
  else if (c === "confirm" && d) {
    const S = d.needsEarlyAccess && !p;
    F = /* @__PURE__ */ r(
      kn,
      {
        node: a,
        plan: d,
        currentBrand: T,
        acceptEarly: p,
        onAcceptEarly: h
      }
    ), k = /* @__PURE__ */ r(R, { children: [
      /* @__PURE__ */ r(C, { variant: "ghost", onClick: () => u("pick"), children: "Back" }),
      /* @__PURE__ */ r(C, { disabled: S, onClick: () => v(d), children: [
        "Install ",
        d.brand.brand_name,
        " firmware"
      ] })
    ] });
  } else if (c === "installing")
    F = /* @__PURE__ */ r("div", { className: "space-y-4", children: [
      /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: [
        "Installing ",
        d?.brand.brand_name,
        " firmware. Keep the indoor unit powered. You can close this window; progress also shows on the adapter's card."
      ] }),
      /* @__PURE__ */ r(vt, { state: a.ota_state, progress: a.ota_progress, probationS: a.trial_remaining_s, extended: a.trial_extended })
    ] }), k = /* @__PURE__ */ r(C, { variant: "ghost", onClick: t, children: "Close" });
  else {
    const S = g.plan;
    V ? (F = /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ r(te, { className: "h-6 w-6 shrink-0 text-fault" }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "The installation didn't finish" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: [
          l || (a.failures.ota ? Oe(a.failures.ota).hint : "The adapter kept its previous firmware."),
          " ",
          "Your adapter is still usable."
        ] })
      ] })
    ] }), k = /* @__PURE__ */ r(R, { children: [
      /* @__PURE__ */ r(C, { variant: "ghost", onClick: t, children: "Close" }),
      d && /* @__PURE__ */ r(C, { onClick: () => v(d), children: "Try again" })
    ] })) : E ? (F = /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ r(_e, { className: "h-6 w-6 shrink-0 text-ok" }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "Talking to your AC" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: [
          d?.brand.brand_name,
          " firmware ",
          d?.release.version,
          " is installed and your indoor unit is answering."
        ] })
      ] })
    ] }), k = /* @__PURE__ */ r(C, { onClick: t, children: "Done" })) : (F = /* @__PURE__ */ r("div", { className: "space-y-3", children: /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ r(ie, { className: "h-6 w-6 shrink-0 text-warn" }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "Installed, but your AC isn't answering yet" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: [
          "The firmware installed correctly. Check that the adapter is plugged into the",
          " ",
          d?.brand.protocol_port,
          " port and the indoor unit is powered. If your AC is a different brand, pick another one."
        ] })
      ] })
    ] }) }), k = /* @__PURE__ */ r(R, { children: [
      S && g.brand !== d?.brand.key && // The old firmware is still in the other slot: switching back needs no download.
      /* @__PURE__ */ r(
        C,
        {
          variant: "ghost",
          onClick: () => N?.can_revert && N.brand === g.brand ? o("rollback", a) : v(S),
          children: [
            "Switch back to ",
            S.brand.brand_name
          ]
        }
      ),
      /* @__PURE__ */ r(C, { variant: "outline", onClick: () => u("pick"), children: "Try another brand" }),
      /* @__PURE__ */ r(C, { onClick: t, children: "Done" })
    ] }));
  }
  return /* @__PURE__ */ r(
    ae,
    {
      open: !0,
      onOpenChange: (S) => !S && t(),
      size: "md",
      icon: c === "result" && E && !V ? /* @__PURE__ */ r(se, { className: "h-5 w-5" }) : /* @__PURE__ */ r(We, { className: "h-5 w-5" }),
      title: x ? `Set up ${a.name}` : `Change AC for ${a.name}`,
      subtitle: c === "pick" ? "Which AC is this adapter connected to?" : void 0,
      footer: /* @__PURE__ */ r("div", { className: "flex flex-wrap justify-end gap-2 w-full", children: k }),
      children: /* @__PURE__ */ r("div", { className: "py-2", children: F })
    }
  );
};
var jc = { "": ["<em>", "</em>"], _: ["<strong>", "</strong>"], "*": ["<strong>", "</strong>"], "~": ["<s>", "</s>"], "\n": ["<br />"], " ": ["<br />"], "-": ["<hr />"] };
function qa(e) {
  return e.replace(RegExp("^" + (e.match(/^(\t| )+/) || "")[0], "gm"), "");
}
function De(e) {
  return (e + "").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function Wt(e, t) {
  var a, n, i, s, o, l = /((?:^|\n+)(?:\n---+|\* \*(?: \*)+)\n)|(?:^``` *(\w*)\n([\s\S]*?)\n```$)|((?:(?:^|\n+)(?:\t|  {2,}).+)+\n*)|((?:(?:^|\n)([>*+-]|\d+\.)\s+.*)+)|(?:!\[([^\]]*?)\]\(([^)]+?)\))|(\[)|(\](?:\(([^)]+?)\))?)|(?:(?:^|\n+)([^\s].*)\n(-{3,}|={3,})(?:\n+|$))|(?:(?:^|\n+)(#{1,6})\s*(.+)(?:\n+|$))|(?:`([^`].*?)`)|(  \n\n*|\n{2,}|__|\*\*|[_*]|~~)/gm, c = [], u = "", d = t || {}, m = 0;
  function p(g) {
    var f = jc[g[1] || ""], b = c[c.length - 1] == g;
    return f ? f[1] ? (b ? c.pop() : c.push(g), f[0 | b]) : f[0] : g;
  }
  function h() {
    for (var g = ""; c.length; ) g += p(c[c.length - 1]);
    return g;
  }
  for (e = e.replace(/^\[(.+?)\]:\s*(.+)$/gm, function(g, f, b) {
    return d[f.toLowerCase()] = b, "";
  }).replace(/^\n+|\n+$/g, ""); i = l.exec(e); ) n = e.substring(m, i.index), m = l.lastIndex, a = i[0], n.match(/[^\\](\\\\)*\\$/) || ((o = i[3] || i[4]) ? a = '<pre class="code ' + (i[4] ? "poetry" : i[2].toLowerCase()) + '"><code' + (i[2] ? ' class="language-' + i[2].toLowerCase() + '"' : "") + ">" + qa(De(o).replace(/^\n+|\n+$/g, "")) + "</code></pre>" : (o = i[6]) ? (o.match(/\./) && (i[5] = i[5].replace(/^\d+/gm, "")), s = Wt(qa(i[5].replace(/^\s*[>*+.-]/gm, ""))), o == ">" ? o = "blockquote" : (o = o.match(/\./) ? "ol" : "ul", s = s.replace(/^(.*)(\n|$)/gm, "<li>$1</li>")), a = "<" + o + ">" + s + "</" + o + ">") : i[8] ? a = '<img src="' + De(i[8]) + '" alt="' + De(i[7]) + '">' : i[10] ? (u = u.replace("<a>", '<a href="' + De(i[11] || d[n.toLowerCase()]) + '">'), a = h() + "</a>") : i[9] ? a = "<a>" : i[12] || i[14] ? a = "<" + (o = "h" + (i[14] ? i[14].length : i[13] > "=" ? 1 : 2)) + ">" + Wt(i[12] || i[15], d) + "</" + o + ">" : i[16] ? a = "<code>" + De(i[16]) + "</code>" : (i[17] || i[1]) && (a = p(i[17] || "--"))), u += n, u += a;
  return (u + e.substring(m) + h()).replace(/^\n+|\n+$/g, "");
}
const Wc = ({ node: e, targetVersion: t, onClose: a }) => {
  const n = _((m) => m.getReleaseNotes), [i, s] = A(!0), [o, l] = A(null), c = t || e.update?.to_version || e.installed_version || "", u = e.brand || "";
  B(() => {
    if (!c || !u) {
      l("No release notes available for unassigned brand."), s(!1);
      return;
    }
    let m = !1;
    return s(!0), n(c, u).then((p) => {
      m || l(p || "No release notes available for this version.");
    }).finally(() => {
      m || s(!1);
    }), () => {
      m = !0;
    };
  }, [c, u, n]);
  const d = J(() => o ? Wt(o) : "", [o]);
  return /* @__PURE__ */ r(
    ae,
    {
      open: !0,
      onOpenChange: a,
      size: "lg",
      icon: /* @__PURE__ */ r(Te, { className: "h-5 w-5 text-info" }),
      title: "What's new",
      badge: c ? /* @__PURE__ */ r("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-info/15 text-info border border-info/30 font-medium", children: c }) : void 0,
      subtitle: "Release notes for this firmware version.",
      footer: /* @__PURE__ */ r(
        C,
        {
          variant: "outline",
          size: "sm",
          onClick: a,
          className: "text-xs border-ha-border bg-ha-card text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle",
          children: "Close"
        }
      ),
      children: /* @__PURE__ */ r("div", { className: "prose-ha p-3 sm:p-4 rounded-lg bg-ha-bg border border-ha-border select-text shadow-inner", children: i ? /* @__PURE__ */ r("div", { className: "flex items-center justify-center p-8 gap-2 text-ha-muted", children: [
        /* @__PURE__ */ r(X, { className: "h-4 w-4 animate-spin text-info" }),
        /* @__PURE__ */ r("span", { children: "Loading release notes..." })
      ] }) : o ? /* @__PURE__ */ r("div", { dangerouslySetInnerHTML: { __html: d } }) : /* @__PURE__ */ r("span", { className: "text-ha-muted italic", children: "No release notes available for this version." }) })
    }
  );
}, Zc = [1200, 2400, 4800, 9600, 19200, 38400, 57600, 115200], Tt = ({ label: e, value: t, disabled: a, options: n, onChange: i }) => /* @__PURE__ */ r("label", { className: "flex items-center justify-between gap-3 text-sm py-1.5", children: [
  /* @__PURE__ */ r("span", { className: y(a && "text-ha-muted"), children: e }),
  /* @__PURE__ */ r(
    "select",
    {
      value: t,
      disabled: a,
      onChange: (s) => i(s.currentTarget.value),
      className: "rounded-md border border-ha-border bg-ha-bg text-ha-text px-2 py-1 text-sm disabled:opacity-60",
      children: n.map(([s, o]) => /* @__PURE__ */ r("option", { value: s, children: o }, s))
    }
  )
] }), Yc = ({ node: e, value: t, onChange: a }) => {
  const [n, i] = A(
    t.baud !== void 0 || t.parity !== void 0 || t.stop_bits !== void 0
  ), s = !!e.recipe?.format_supported, o = (l) => {
    const c = { ...t, ...l };
    Object.keys(c).forEach((u) => c[u] === void 0 && delete c[u]), a(c);
  };
  return /* @__PURE__ */ r("div", { className: "space-y-3", children: [
    /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: `Only change these if your installer or the AC's documentation says so. Under Advanced, anything left on "Brand default" keeps the brand's own setting.` }),
    /* @__PURE__ */ r("div", { className: "divide-y divide-ha-divider", children: [
      ["inv_rx", "Invert RX line", "Data coming from the AC"],
      ["inv_tx", "Invert TX line", "Data going to the AC"]
    ].map(([l, c, u]) => /* @__PURE__ */ r("label", { className: "flex items-center justify-between gap-3 py-2 cursor-pointer", children: [
      /* @__PURE__ */ r("span", { children: [
        /* @__PURE__ */ r("span", { className: "block text-sm", children: c }),
        /* @__PURE__ */ r("span", { className: "block text-xs text-ha-muted", children: u })
      ] }),
      /* @__PURE__ */ r(qe, { checked: !!t[l], onCheckedChange: (d) => o({ [l]: d }), "aria-label": c })
    ] }, l)) }),
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: () => i((l) => !l),
        "aria-expanded": n,
        className: "flex items-center gap-1 text-sm font-medium text-ha-primary",
        children: [
          /* @__PURE__ */ r($e, { className: y("h-4 w-4 transition-transform", n && "rotate-180") }),
          "Advanced"
        ]
      }
    ),
    n && /* @__PURE__ */ r("div", { className: "rounded-lg border border-ha-border p-3 space-y-1", children: [
      !s && /* @__PURE__ */ r("p", { className: "flex gap-2 text-xs text-ha-muted pb-1", children: [
        /* @__PURE__ */ r(ie, { className: "h-4 w-4 shrink-0 text-info" }),
        "This firmware can't change the baud rate or data format yet."
      ] }),
      /* @__PURE__ */ r(
        Tt,
        {
          label: "Baud rate",
          disabled: !s,
          value: t.baud ? String(t.baud) : "",
          options: [["", "Brand default"], ...Zc.map((l) => [String(l), `${l}`])],
          onChange: (l) => o({ baud: l ? Number(l) : void 0 })
        }
      ),
      /* @__PURE__ */ r(
        Tt,
        {
          label: "Parity",
          disabled: !s,
          value: t.parity ?? "",
          options: [
            ["", "Brand default"],
            ["none", "None"],
            ["even", "Even"],
            ["odd", "Odd"]
          ],
          onChange: (l) => o({ parity: l || void 0 })
        }
      ),
      /* @__PURE__ */ r(
        Tt,
        {
          label: "Stop bits",
          disabled: !s,
          value: t.stop_bits ? String(t.stop_bits) : "",
          options: [
            ["", "Brand default"],
            ["1", "1"],
            ["2", "2"]
          ],
          onChange: (l) => o({ stop_bits: l ? Number(l) : void 0 })
        }
      )
    ] })
  ] });
}, Mt = ({ title: e, detail: t, badge: a, current: n, disabledReason: i, onClick: s }) => /* @__PURE__ */ r(
  "button",
  {
    type: "button",
    disabled: !!i,
    onClick: s,
    className: y(
      "w-full text-left rounded-lg border px-3 py-3 transition-colors",
      "border-ha-border hover:border-ha-primary hover:bg-ha-card-subtle/50",
      "disabled:hover:border-ha-border disabled:hover:bg-transparent disabled:cursor-default disabled:opacity-60",
      n && "border-ha-primary"
    ),
    children: [
      /* @__PURE__ */ r("span", { className: "flex items-center justify-between gap-2", children: [
        /* @__PURE__ */ r("span", { className: "text-sm font-medium break-words min-w-0", children: e }),
        n ? /* @__PURE__ */ r("span", { className: "text-xs text-ha-primary shrink-0", children: "Current" }) : a
      ] }),
      /* @__PURE__ */ r("span", { className: "block text-sm text-ha-muted break-words", children: t }),
      i && /* @__PURE__ */ r("span", { className: "block text-xs text-warn mt-1", children: i })
    ]
  }
), qc = ({ state: e }) => {
  const t = Ma.findIndex((a) => a.states.includes(e));
  return /* @__PURE__ */ r("ol", { className: "space-y-2.5", children: Ma.map((a, n) => {
    const i = t > n || e === "completed", s = n === t;
    return /* @__PURE__ */ r("li", { className: "flex items-center gap-3 text-sm", children: [
      /* @__PURE__ */ r(
        "span",
        {
          className: y(
            "h-6 w-6 rounded-full flex items-center justify-center shrink-0 border",
            i && "bg-ok text-primary-foreground border-ok",
            s && "border-info text-info",
            !i && !s && "border-ha-border text-ha-muted"
          ),
          children: i ? /* @__PURE__ */ r(se, { className: "h-4 w-4" }) : s ? /* @__PURE__ */ r(X, { className: "h-4 w-4 animate-spin" }) : n + 1
        }
      ),
      /* @__PURE__ */ r("span", { className: y(!i && !s && "text-ha-muted"), children: a.label })
    ] }, a.key);
  }) });
}, Ga = ["applying", "awaiting_ac"], Gc = ({ nodeId: e, onClose: t }) => {
  const a = ye(e), n = xt(a?.brand ?? null), i = _((H) => H.applyRecipe), s = _((H) => H.revertRecipe), o = _((H) => H.useDefaultRecipe), l = _((H) => H.setActiveModal), c = a?.recipe ?? null, u = c ? Ga.includes(c.state) : !1, [d, m] = A(u ? "applying" : "pick"), [p, h] = A(() => {
    const H = c?.active;
    return H ? { inv_rx: !!H.uart.inv_rx, inv_tx: !!H.uart.inv_tx } : { inv_rx: !1, inv_tx: !1 };
  }), [g, f] = A(null), [b, w] = A(null), x = K(u), v = K(c?.state);
  if (B(() => {
    if (d !== "applying" || !c) return;
    if (Ga.includes(c.state)) {
      x.current = !0;
      return;
    }
    (c.state === "completed" || c.state === "failed") && (x.current || c.state !== v.current) && m("result");
  }, [d, c?.state, c]), !a || !c) return null;
  const L = async (H, I) => {
    f(H), w(null), x.current = !1, v.current = c.state, m("applying");
    const j = I ? await I() : H.kind === "recipe" ? await i(a, { recipeId: H.recipe.id }) : H.kind === "custom" ? await i(a, { custom: H.uart }) : H.kind === "default" ? await o(a) : await s(a);
    j && (w(j), m("result"));
  }, T = a.is_online !== !1, N = Ue(a), V = c.active, E = V ? V.source === "compiled" ? null : V.id : void 0, F = new Set(c.suggested), k = [...c.recipes].sort((H, I) => Number(F.has(I.id)) - Number(F.has(H.id))), S = n?.uart ?? null;
  let $, z;
  if (!c.supported)
    $ = /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ r(ie, { className: "h-6 w-6 shrink-0 text-info" }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "This firmware can't change connection settings" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: "Update the adapter to the latest firmware, then come back here to pick the settings for your indoor unit." })
      ] })
    ] }), z = /* @__PURE__ */ r(C, { onClick: t, children: "Close" });
  else if (d === "pick")
    $ = /* @__PURE__ */ r("div", { className: "space-y-3", children: [
      /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: [
        "Most indoor units work with the standard settings. Some models need different ones; pick yours if it's listed.",
        !a.indoor_model && c.recipes.length > 0 && /* @__PURE__ */ r(R, { children: [
          " ",
          "Add your indoor unit model in",
          " ",
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              className: "text-ha-primary underline-offset-2 hover:underline",
              onClick: () => l("settings", a),
              children: "Settings"
            }
          ),
          " ",
          "and we'll suggest the right one."
        ] })
      ] }),
      /* @__PURE__ */ r("ul", { className: "space-y-2", children: [
        /* @__PURE__ */ r("li", { children: /* @__PURE__ */ r(
          Mt,
          {
            title: "Standard",
            detail: S ? `${n?.brand_name ?? "Brand"} default · ${Ta(S)}` : "The brand's own settings",
            current: E === null,
            onClick: () => L({ kind: "default" })
          }
        ) }),
        k.map((H) => /* @__PURE__ */ r("li", { children: /* @__PURE__ */ r(
          Mt,
          {
            title: H.name,
            detail: [Ta(H.uart), H.models.length > 1 ? `Models: ${H.models.join(", ")}` : null, H.notes || null].filter(Boolean).join(" · "),
            current: E === H.id,
            badge: F.has(H.id) ? /* @__PURE__ */ r("span", { className: "text-xs text-ok shrink-0", children: "Matches your unit" }) : H.verified ? /* @__PURE__ */ r("span", { className: "text-xs text-ha-muted shrink-0", children: "Verified" }) : void 0,
            disabledReason: H.blocked ? Gi[H.blocked] : null,
            onClick: () => L({ kind: "recipe", recipe: H })
          }
        ) }, H.id)),
        /* @__PURE__ */ r("li", { children: /* @__PURE__ */ r(
          Mt,
          {
            title: "Custom…",
            detail: "Set the line inversion yourself",
            current: E === "custom",
            onClick: () => m("custom")
          }
        ) })
      ] })
    ] }), z = /* @__PURE__ */ r(C, { variant: "ghost", onClick: t, children: "Cancel" });
  else if (d === "custom")
    $ = /* @__PURE__ */ r(Yc, { node: a, value: p, onChange: h }), z = /* @__PURE__ */ r(R, { children: [
      /* @__PURE__ */ r(C, { variant: "ghost", onClick: () => m("pick"), children: "Back" }),
      /* @__PURE__ */ r(C, { onClick: () => L({ kind: "custom", uart: p }), children: "Apply" })
    ] });
  else if (d === "applying")
    $ = /* @__PURE__ */ r("div", { className: "space-y-4", children: [
      /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: "Applying the new settings. This takes about 30 seconds; the AC keeps running as it was." }),
      /* @__PURE__ */ r(qc, { state: c.state })
    ] }), z = /* @__PURE__ */ r(C, { variant: "ghost", onClick: t, children: "Close" });
  else {
    const H = !!b || c.state === "failed", I = g?.kind === "recipe" ? `Settings for ${g.recipe.name}` : g?.kind === "custom" ? "Your custom settings" : g?.kind === "revert" ? "Your previous settings" : "Standard settings";
    H ? ($ = /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ r(te, { className: "h-6 w-6 shrink-0 text-fault" }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "The settings weren't applied" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: b || (a.failures.recipe ? Oe(a.failures.recipe).hint : "The adapter kept its previous settings.") })
      ] })
    ] }), z = /* @__PURE__ */ r(R, { children: [
      /* @__PURE__ */ r(C, { variant: "ghost", onClick: t, children: "Close" }),
      /* @__PURE__ */ r(C, { variant: "outline", onClick: () => m("pick"), children: "Choose again" })
    ] })) : c.ac_response === "ok" ? ($ = /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ r(_e, { className: "h-6 w-6 shrink-0 text-ok" }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "Talking to your AC" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: [
          I,
          " are active and your indoor unit is answering."
        ] }),
        c.persisted === !1 && /* @__PURE__ */ r("p", { className: "text-sm text-warn", children: "The adapter could not save them, so they are lost when it restarts. Apply them again after a restart." })
      ] })
    ] }), z = /* @__PURE__ */ r(C, { onClick: t, children: "Done" })) : ($ = /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ r(ie, { className: "h-6 w-6 shrink-0 text-warn" }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "Didn't work: your AC isn't answering" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: [
          I,
          " are active, but the indoor unit stopped responding. Go back to the previous settings, or try another option."
        ] })
      ] })
    ] }), z = /* @__PURE__ */ r(R, { children: [
      /* @__PURE__ */ r(C, { variant: "ghost", onClick: t, children: "Keep anyway" }),
      /* @__PURE__ */ r(C, { variant: "outline", onClick: () => m("pick"), children: "Try another" }),
      c.can_revert && /* @__PURE__ */ r(C, { onClick: () => L({ kind: "revert" }, () => s(a)), children: "Go back" })
    ] }));
  }
  const U = !T || N;
  return /* @__PURE__ */ r(
    ae,
    {
      open: !0,
      onOpenChange: (H) => !H && t(),
      size: "md",
      icon: /* @__PURE__ */ r(ho, { className: "h-5 w-5" }),
      title: `Connection settings for ${a.name}`,
      subtitle: d === "pick" && V ? `Now using: ${ft(c)}${He(V.uart) ? ` · ${He(V.uart)}` : ""}${ct(V.uart) ? ` · ${ct(V.uart)}` : ""}` : void 0,
      footer: /* @__PURE__ */ r("div", { className: "flex flex-wrap justify-end gap-2 w-full", children: z }),
      children: /* @__PURE__ */ r("div", { className: "py-2", children: U && (d === "pick" || d === "custom") ? /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: T ? "Wait for the current task on this adapter to finish." : "The adapter is offline." }) : $ })
    }
  );
}, Ka = (e) => e && e.replace(/^v/, ""), Kc = ({ nodeId: e, onClose: t }) => {
  const a = ye(e), n = _((p) => p.hass), i = _((p) => p.flashNode), s = _((p) => p.setActiveModal), o = xt(a?.brand), [l, c] = A(null);
  if (!a) return null;
  const u = Ka(a.installed_version), d = a.is_online !== !1, m = Ue(a);
  return /* @__PURE__ */ r(
    ae,
    {
      open: !0,
      onOpenChange: (p) => !p && t(),
      size: "md",
      icon: /* @__PURE__ */ r(Br, { className: "h-5 w-5" }),
      title: "Version history",
      subtitle: o ? `${o.brand_name} firmware for ${a.name}` : a.name,
      footer: /* @__PURE__ */ r(C, { variant: "ghost", onClick: t, children: "Close" }),
      children: !o || o.history.length === 0 ? /* @__PURE__ */ r("p", { className: "py-6 text-center text-sm text-ha-muted", children: "No versions published for this AC brand." }) : /* @__PURE__ */ r("ul", { className: "divide-y divide-ha-divider", children: o.history.map((p) => {
        const h = Ka(p.version) === u, g = Be(p.published_at, n, { withDatePrefix: !0 });
        return /* @__PURE__ */ r("li", { className: "py-3 flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ r("div", { className: "min-w-0", children: [
            /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: [
              p.version,
              /* @__PURE__ */ r("span", { className: "text-ha-muted font-normal", children: [
                " ",
                "· ",
                je[p.channel] ?? p.channel
              ] })
            ] }),
            g && /* @__PURE__ */ r("p", { className: "text-xs text-ha-muted", children: g })
          ] }),
          /* @__PURE__ */ r("div", { className: "flex items-center gap-2 shrink-0", children: [
            /* @__PURE__ */ r(
              C,
              {
                variant: "ghost",
                size: "sm",
                className: "text-ha-primary",
                onClick: () => s("changelog", a, p.version),
                children: "Notes"
              }
            ),
            h ? /* @__PURE__ */ r("span", { className: "text-xs text-ha-muted px-2", children: "Installed" }) : l === p.version ? /* @__PURE__ */ r(
              C,
              {
                size: "sm",
                disabled: !d || m,
                onClick: async () => {
                  await i(a, o.key, p.version), t();
                },
                children: "Confirm install"
              }
            ) : /* @__PURE__ */ r(
              C,
              {
                variant: "outline",
                size: "sm",
                disabled: !d || m,
                className: y(!d && "opacity-50"),
                onClick: () => c(p.version),
                children: "Install"
              }
            )
          ] })
        ] }, p.version);
      }) })
    }
  );
}, Xc = ({ onClose: e }) => {
  const t = _((s) => s.fleetNodes), a = _((s) => s.catalog), n = _((s) => s.updateAll), i = J(() => ra(t), [t]);
  return /* @__PURE__ */ r(
    ae,
    {
      open: !0,
      onOpenChange: (s) => !s && e(),
      size: "md",
      icon: /* @__PURE__ */ r(uo, { className: "h-5 w-5" }),
      title: `Update ${i.length} ${i.length === 1 ? "adapter" : "adapters"}?`,
      subtitle: "Each adapter installs the latest firmware for its own AC brand. Keep the indoor units powered.",
      footer: /* @__PURE__ */ r("div", { className: "flex justify-end gap-2 w-full", children: [
        /* @__PURE__ */ r(C, { variant: "ghost", onClick: e, children: "Cancel" }),
        /* @__PURE__ */ r(
          C,
          {
            disabled: i.length === 0,
            onClick: () => {
              n(), e();
            },
            children: "Update"
          }
        )
      ] }),
      children: /* @__PURE__ */ r("ul", { className: "divide-y divide-ha-divider", children: i.map((s) => {
        const o = a?.brands.find((l) => l.key === s.brand);
        return /* @__PURE__ */ r("li", { className: "py-2.5 flex items-center justify-between gap-3 text-sm", children: [
          /* @__PURE__ */ r("div", { className: "min-w-0", children: [
            /* @__PURE__ */ r("p", { className: "font-medium truncate", children: s.name }),
            /* @__PURE__ */ r("p", { className: "text-ha-muted truncate", children: o?.brand_name ?? s.brand })
          ] }),
          /* @__PURE__ */ r("div", { className: "text-right shrink-0", children: [
            /* @__PURE__ */ r("p", { children: [
              s.update?.from_version ?? "—",
              " → ",
              s.update?.to_version
            ] }),
            s.update?.channel && /* @__PURE__ */ r("p", { className: "text-xs text-ha-muted", children: je[s.update.channel] ?? s.update.channel })
          ] })
        ] }, s.node_id);
      }) })
    }
  );
}, Jc = {
  esphome_pending: "New OpenHVAC adapter found",
  ready: "OpenHVAC adapter ready to add"
}, Qc = {
  esphome_pending: "Sets it up in Home Assistant and adds it here.",
  ready: "Already connected to Home Assistant."
}, ed = {
  esphome_pending: "Set up adapter",
  ready: "Add adapter"
}, td = {
  waiting: {
    tone: "info",
    text: "Home Assistant is still connecting to it. It will move on by itself."
  },
  needs_input: {
    tone: "warn",
    text: "Home Assistant needs something from you first, such as the device's encryption key.",
    openHomeAssistant: !0
  },
  not_found: { tone: "warn", text: "This adapter is no longer in the list." },
  failed: {
    tone: "fault",
    text: "Couldn't add it. Try again, or add it from Settings, Devices & services.",
    openHomeAssistant: !0
  }
}, ad = "/config/integrations/dashboard";
function rd(e) {
  return Object.values(e?.areas ?? {}).map((t) => ({ id: t.area_id, name: t.name })).sort((t, a) => t.name.localeCompare(a.name));
}
const nd = { info: "text-info", warn: "text-warn", fault: "text-fault" }, id = ({ candidate: e }) => {
  const t = _((d) => d.adoptCandidate), a = _((d) => d.hass), n = J(() => rd(a), [a]), [i, s] = A(""), [o, l] = A(!1), [c, u] = A(null);
  return /* @__PURE__ */ r("article", { className: "flex flex-col rounded-[var(--radius)] border-2 border-dashed border-ha-border bg-ha-card/60 text-ha-text", children: [
    /* @__PURE__ */ r("div", { className: "px-4 pt-4 pb-3 space-y-1 flex-1", children: [
      /* @__PURE__ */ r("div", { className: "flex items-start justify-between gap-3", children: [
        /* @__PURE__ */ r("h3", { className: "text-base font-medium truncate", children: Jc[e.stage] }),
        /* @__PURE__ */ r(xo, { className: "h-5 w-5 text-ha-primary shrink-0" })
      ] }),
      /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted truncate", children: e.title }),
      e.host && /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted truncate", children: e.host }),
      /* @__PURE__ */ r("p", { className: "text-xs text-ha-muted", children: Qc[e.stage] }),
      n.length > 0 && /* @__PURE__ */ r("label", { className: "block pt-2 text-xs text-ha-muted", children: [
        "Area",
        /* @__PURE__ */ r(
          "select",
          {
            value: i,
            disabled: o,
            onChange: (d) => s(d.target.value),
            className: "mt-1 block w-full h-9 rounded-lg border border-ha-border bg-ha-card px-3 text-sm text-ha-text focus:outline-none focus:border-ha-primary disabled:opacity-60",
            children: [
              /* @__PURE__ */ r("option", { value: "", children: "No area" }),
              n.map((d) => /* @__PURE__ */ r("option", { value: d.id, children: d.name }, d.id))
            ]
          }
        )
      ] }),
      c && /* @__PURE__ */ r("p", { className: `text-xs ${nd[c.tone]}`, children: [
        c.text,
        c.openHomeAssistant && /* @__PURE__ */ r(R, { children: [
          " ",
          /* @__PURE__ */ r("a", { className: "underline", href: ad, target: "_top", children: "Open Home Assistant" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ r("footer", { className: "border-t border-ha-divider px-4 py-2.5 min-h-[61px] flex items-center", children: /* @__PURE__ */ r(
      C,
      {
        isLoading: o,
        loadingText: "Adding…",
        onClick: async () => {
          l(!0), u(null);
          const d = await t(e.entry_id, i || void 0);
          l(!1), d !== "added" && u(td[d]);
        },
        children: ed[e.stage]
      }
    ) })
  ] });
}, Xa = { twoColumns: 820, threeColumns: 1500 };
function sd(e) {
  return e >= Xa.threeColumns ? 3 : e >= Xa.twoColumns ? 2 : 1;
}
function od() {
  const e = K(null), [t, a] = A(1);
  return Ve(() => {
    const n = e.current;
    if (!n) return;
    const i = () => a(sd(n.clientWidth));
    i();
    const s = new ResizeObserver(i);
    return s.observe(n), () => s.disconnect();
  }, []), [e, t];
}
function ld(e) {
  return e.ota_in_progress || e.trial_active ? "installing" : e.setup.phase === "completing" ? "finishing" : "pick";
}
function cd(e, t) {
  return e.setup.state === "configured" ? "done" : t;
}
function dd(e) {
  return e.trial_active ? "verifying" : e.setup.phase === "completing" ? "completing" : e.setup.phase === "failed" ? "failed" : "ready";
}
const ud = ({ nodeId: e, onClose: t }) => {
  const a = ye(e), n = _((k) => k.catalog), i = _((k) => k.flashNode), s = _((k) => k.setNodeChannel), o = _((k) => k.completeSetup), l = _((k) => k.setActiveModal), c = _((k) => k.errors[e]), [u, d] = A(null), [m, p] = A(null), [h, g] = A(!1), [f, b] = A(null), w = u ?? (a ? ld(a) : "pick"), x = _n(
    a,
    w === "installing",
    () => d(a?.ota_state === "failed" ? "install_failed" : "finishing")
  );
  if (!a) return null;
  const v = n?.brands ?? [], L = cd(a, w), T = m?.brand.key === a.brand, N = async () => {
    b(null), d("finishing"), b(await o(a));
  }, V = async (k) => {
    b(null), x(), d("installing"), k.needsEarlyAccess && await s(a, "prerelease"), await i(a, k.brand.key, k.release.version) || d("install_failed");
  };
  let E, F;
  if (L === "pick")
    E = /* @__PURE__ */ r(
      Nn,
      {
        node: a,
        brands: v,
        allowCurrent: !0,
        onPick: (k) => {
          p(k), g(!1), d("confirm");
        }
      }
    ), F = /* @__PURE__ */ r(C, { variant: "ghost", onClick: t, children: "Later" });
  else if (L === "confirm" && m)
    E = /* @__PURE__ */ r("div", { className: "space-y-3", children: [
      /* @__PURE__ */ r(
        kn,
        {
          node: a,
          plan: m,
          currentBrand: v.find((k) => k.key === a.brand),
          installs: !T,
          acceptEarly: h,
          onAcceptEarly: g
        }
      ),
      f && /* @__PURE__ */ r("p", { className: "text-sm text-fault", children: f })
    ] }), F = /* @__PURE__ */ r(R, { children: [
      /* @__PURE__ */ r(C, { variant: "ghost", onClick: () => d("pick"), children: "Back" }),
      T ? /* @__PURE__ */ r(C, { onClick: N, children: "Finish setup" }) : /* @__PURE__ */ r(C, { disabled: m.needsEarlyAccess && !h, onClick: () => V(m), children: [
        "Install ",
        m.brand.brand_name,
        " firmware"
      ] })
    ] });
  else if (L === "installing")
    E = /* @__PURE__ */ r("div", { className: "space-y-4", children: [
      /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: "Installing the firmware for your AC. Keep the indoor unit powered. You can close this window; progress also shows on the adapter's card." }),
      /* @__PURE__ */ r(vt, { state: a.ota_state, progress: a.ota_progress, probationS: a.trial_remaining_s, extended: a.trial_extended })
    ] }), F = /* @__PURE__ */ r(C, { variant: "ghost", onClick: t, children: "Close" });
  else if (L === "install_failed")
    E = /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ r(te, { className: "h-6 w-6 shrink-0 text-fault" }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "The installation didn't finish" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: [
          c || (a.failures.ota ? Oe(a.failures.ota).hint : "The adapter kept its previous firmware."),
          " ",
          "Your adapter is still usable."
        ] })
      ] })
    ] }), F = /* @__PURE__ */ r(R, { children: [
      /* @__PURE__ */ r(C, { variant: "ghost", onClick: t, children: "Close" }),
      /* @__PURE__ */ r(C, { onClick: () => m ? V(m) : d("pick"), children: "Try again" })
    ] });
  else if (L === "finishing") {
    const k = dd(a);
    k === "failed" ? (E = /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ r(te, { className: "h-6 w-6 shrink-0 text-fault" }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "The setup didn't finish" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: a.failures.setup ? Oe(a.failures.setup).hint : "The adapter didn't confirm the setup." })
      ] })
    ] }), F = /* @__PURE__ */ r(R, { children: [
      /* @__PURE__ */ r(C, { variant: "ghost", onClick: t, children: "Close" }),
      /* @__PURE__ */ r(C, { onClick: N, children: "Try again" })
    ] })) : k === "ready" ? (E = /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ r(ie, { className: "h-6 w-6 shrink-0 text-info" }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "One more step" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: "Confirm that the adapter is set up for your AC." }),
        (f ?? c) && /* @__PURE__ */ r("p", { className: "text-sm text-fault", children: f ?? c })
      ] })
    ] }), F = /* @__PURE__ */ r(R, { children: [
      /* @__PURE__ */ r(C, { variant: "ghost", onClick: t, children: "Later" }),
      /* @__PURE__ */ r(C, { onClick: N, children: "Finish setup" })
    ] })) : (E = /* @__PURE__ */ r("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ r(X, { className: "h-5 w-5 animate-spin text-info" }),
      /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: k === "verifying" ? "Checking that the new firmware runs well…" : "Finishing the setup…" })
    ] }), F = /* @__PURE__ */ r(C, { variant: "ghost", onClick: t, children: "Close" }));
  } else {
    const k = a.ac_response === "ok";
    E = k ? /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ r(_e, { className: "h-6 w-6 shrink-0 text-ok" }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "All set" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: "Your adapter is set up and talking to your AC." })
      ] })
    ] }) : /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ r(ie, { className: "h-6 w-6 shrink-0 text-warn" }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "Set up, but your AC isn't answering yet" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: "Check that the adapter is plugged into the right port and the indoor unit is powered. Some units need different connection settings." })
      ] })
    ] }), F = /* @__PURE__ */ r(R, { children: [
      !k && a.recipe?.supported && /* @__PURE__ */ r(C, { variant: "outline", onClick: () => l("recipe", a), children: "Connection settings" }),
      /* @__PURE__ */ r(C, { onClick: t, children: "Done" })
    ] });
  }
  return /* @__PURE__ */ r(
    ae,
    {
      open: !0,
      onOpenChange: (k) => !k && t(),
      size: "md",
      icon: L === "done" ? /* @__PURE__ */ r(se, { className: "h-5 w-5" }) : /* @__PURE__ */ r(We, { className: "h-5 w-5" }),
      title: `Set up ${a.name}`,
      subtitle: L === "pick" ? "Which AC is this adapter connected to?" : void 0,
      footer: /* @__PURE__ */ r("div", { className: "flex flex-wrap justify-end gap-2 w-full", children: F }),
      children: /* @__PURE__ */ r("div", { className: "py-2", children: E })
    }
  );
}, hd = ({ node: e, onClose: t }) => {
  const a = _((n) => n.resetSetup);
  return /* @__PURE__ */ r(
    Ye,
    {
      open: !0,
      onClose: t,
      icon: /* @__PURE__ */ r(Pe, { className: "h-5 w-5" }),
      iconContainerClass: "bg-warn/10 text-warn border border-warn/20",
      title: `Run the setup of ${e.name} again?`,
      description: "This erases the saved connection settings and the finished-setup mark. The adapter keeps its Wi-Fi and stays online, and the setup starts again.",
      confirmLabel: "Run setup again",
      confirmingLabel: "Resetting…",
      confirmedLabel: "Done",
      confirmButtonClass: "bg-warn hover:bg-warn/90 text-primary-foreground",
      onConfirm: async () => {
        await a(e, "setup");
      }
    }
  );
}, md = ({ node: e, onClose: t }) => {
  const a = _((n) => n.resetSetup);
  return /* @__PURE__ */ r(
    Ye,
    {
      open: !0,
      onClose: t,
      icon: /* @__PURE__ */ r(te, { className: "h-5 w-5" }),
      iconContainerClass: "bg-fault/10 text-fault border border-fault/20",
      title: `Factory reset ${e.name}?`,
      description: /* @__PURE__ */ r(R, { children: [
        "This erases the saved connection settings, the finished-setup mark and the Wi-Fi password, then restarts the adapter.",
        /* @__PURE__ */ r("span", { className: "block mt-2 font-medium text-warn", children: "The adapter goes offline until someone joins its own setup Wi-Fi network and enters the home Wi-Fi again. That needs you to be next to it." })
      ] }),
      confirmLabel: "Factory reset",
      confirmingLabel: "Resetting…",
      confirmedLabel: "Reset sent",
      confirmButtonClass: "bg-fault hover:bg-fault/90 text-primary-foreground",
      onConfirm: async () => {
        await a(e, "full");
      }
    }
  );
}, Zt = 26, Ja = 2 * Math.PI * Zt, pd = ({ fraction: e, secondsLeft: t }) => /* @__PURE__ */ r(
  "div",
  {
    role: "progressbar",
    "aria-label": "Recording the diagnostic log",
    "aria-valuemin": 0,
    "aria-valuemax": 100,
    "aria-valuenow": Math.round(e * 100),
    className: "relative h-16 w-16 shrink-0",
    children: [
      /* @__PURE__ */ r("svg", { viewBox: "0 0 64 64", className: "h-16 w-16 -rotate-90", "aria-hidden": "true", children: [
        /* @__PURE__ */ r("circle", { cx: "32", cy: "32", r: Zt, fill: "none", strokeWidth: "5", className: "stroke-ha-divider" }),
        /* @__PURE__ */ r(
          "circle",
          {
            cx: "32",
            cy: "32",
            r: Zt,
            fill: "none",
            strokeWidth: "5",
            strokeLinecap: "round",
            className: "stroke-ha-primary",
            strokeDasharray: Ja,
            strokeDashoffset: Ja * (1 - e)
          }
        )
      ] }),
      /* @__PURE__ */ r("span", { className: "absolute inset-0 flex items-center justify-center text-sm font-medium tabular-nums", children: t === null ? "…" : t })
    ]
  }
), fd = ({ nodeId: e, onClose: t }) => {
  const a = ye(e), n = _((S) => S.hass), i = _((S) => a ? S.supportJobs[a.entry_id] : void 0), s = _((S) => S.startSupport), o = _((S) => S.watchSupport), l = _((S) => S.cancelSupport), c = _((S) => S.forgetSupport), u = _((S) => S.fetchActivity), [d, m] = A(Xl), [p, h] = A(!1), [g, f] = A(!1), [b, w] = A(null), x = hn(!!i && (ze(i) || i.phase === "ready")), v = a?.entry_id;
  if (B(() => {
    a && o(a);
  }, [v]), !a) return null;
  const L = Ql(i), T = rc(a, i), N = nc(a), V = p && !N, E = async () => {
    f(!0), w(null);
    const S = await u(a.entry_id, { limit: 60 }), $ = await s(a, d, fn(a, n, S), V);
    f(!1), $ && w($);
  };
  let F, k;
  if (L === "options")
    F = /* @__PURE__ */ r("div", { className: "space-y-4", children: [
      /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: "Collects what a maintainer needs to understand a problem: the adapter's state, its own diagnostic log for a few seconds, and this integration's activity, in one file you can attach to an issue." }),
      i?.phase === "expired" && /* @__PURE__ */ r("p", { className: "flex gap-2 text-sm text-ha-muted", children: [
        /* @__PURE__ */ r(ie, { className: "h-4 w-4 shrink-0 mt-0.5 text-info" }),
        "The last file is no longer kept. Collect it again."
      ] }),
      /* @__PURE__ */ r("fieldset", { className: "space-y-2", children: [
        /* @__PURE__ */ r("legend", { className: "text-sm font-medium mb-1", children: "How long should the log be recorded?" }),
        /* @__PURE__ */ r("div", { className: "grid grid-cols-3 gap-2", children: Kl.map((S) => /* @__PURE__ */ r(
          "label",
          {
            className: y(
              "cursor-pointer rounded-lg border px-3 py-2.5 text-center transition-colors",
              "border-ha-border hover:border-ha-primary has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ha-primary",
              d === S && "border-ha-primary bg-ha-card-subtle/60"
            ),
            children: [
              /* @__PURE__ */ r(
                "input",
                {
                  type: "radio",
                  name: "duration",
                  className: "sr-only",
                  checked: d === S,
                  onChange: () => m(S)
                }
              ),
              /* @__PURE__ */ r("span", { className: "block text-sm font-medium", children: [
                S,
                " s"
              ] }),
              /* @__PURE__ */ r("span", { className: "block text-xs text-ha-muted", children: Jl[S] })
            ]
          },
          S
        )) }),
        /* @__PURE__ */ r("p", { className: "text-xs text-ha-muted", children: "Try the problem again while it records. Verbose logging is switched on for the recording and off again afterwards." })
      ] }),
      /* @__PURE__ */ r(
        "label",
        {
          className: y(
            "flex items-start gap-3 rounded-lg border border-ha-border px-3 py-2.5",
            N ? "opacity-60" : "cursor-pointer"
          ),
          children: [
            /* @__PURE__ */ r(qe, { checked: V, disabled: !!N, onCheckedChange: h, className: "mt-0.5" }),
            /* @__PURE__ */ r("span", { className: "text-sm", children: [
              /* @__PURE__ */ r("span", { className: "font-medium", children: "Restart the adapter first" }),
              /* @__PURE__ */ r("span", { className: "block text-ha-muted", children: N ?? "Records its startup too, which helps when the problem happens at power-up. Adds about 15 seconds; your AC keeps running and its control pauses briefly." })
            ] })
          ]
        }
      ),
      a.is_online === !1 && /* @__PURE__ */ r("p", { className: "flex gap-2 text-sm text-warn", children: [
        /* @__PURE__ */ r(te, { className: "h-4 w-4 shrink-0 mt-0.5" }),
        "The adapter is offline, so the file will only hold what Home Assistant knows."
      ] }),
      /* @__PURE__ */ r("details", { className: "rounded-lg border border-ha-border px-3 py-2 text-sm", children: [
        /* @__PURE__ */ r("summary", { className: "cursor-pointer font-medium", children: "What goes into the file" }),
        /* @__PURE__ */ r("ul", { className: "mt-2 list-disc pl-5 space-y-1 text-ha-muted", children: [
          /* @__PURE__ */ r("li", { children: "The adapter's state, firmware, recipe, setup and everything it reports." }),
          /* @__PURE__ */ r("li", { children: "Its diagnostic log for the chosen time, and Home Assistant's log lines about this integration." }),
          /* @__PURE__ */ r("li", { children: "The integration's activity trail, versions and open Repairs." }),
          /* @__PURE__ */ r("li", { children: "The readable report from the Diagnostics tab." })
        ] }),
        /* @__PURE__ */ r("p", { className: "mt-2", children: [
          /* @__PURE__ */ r("span", { className: "font-medium", children: "Removed:" }),
          " IP addresses, Wi-Fi network names (also the neighbours' that the adapter sees), passwords and tokens, your adapter's name, area and notes.",
          " ",
          /* @__PURE__ */ r("span", { className: "font-medium", children: "Kept, so the adapter can be identified:" }),
          " its MAC address and serial number."
        ] })
      ] }),
      (T || b) && /* @__PURE__ */ r("p", { className: "text-sm text-fault", children: T ?? b })
    ] }), k = /* @__PURE__ */ r(R, { children: [
      /* @__PURE__ */ r(C, { variant: "ghost", onClick: t, children: "Close" }),
      /* @__PURE__ */ r(C, { onClick: E, isLoading: g, loadingText: "Starting…", disabled: !!T, children: "Collect diagnostics" })
    ] });
  else if (L === "running" && i) {
    const S = ac(i, x);
    F = /* @__PURE__ */ r("div", { className: "space-y-4", children: [
      /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", "aria-live": "polite", children: i.phase === "capturing" ? "Recording the adapter's diagnostic log. Try the problem again now." : i.phase === "packaging" ? "Almost done: packing the file and removing private details." : "Reading the adapter's state." }),
      /* @__PURE__ */ r("ol", { className: "space-y-3", children: S.map(($) => /* @__PURE__ */ r("li", { className: "flex items-center gap-3 min-h-8", children: [
        $.key === "capturing" && $.state === "active" ? /* @__PURE__ */ r(pd, { fraction: ec(i, x), secondsLeft: ma(i, x) }) : /* @__PURE__ */ r("span", { className: "flex h-8 w-8 items-center justify-center shrink-0", children: $.state === "done" ? /* @__PURE__ */ r(se, { className: "h-5 w-5 text-ok" }) : $.state === "active" ? /* @__PURE__ */ r(X, { className: "h-5 w-5 animate-spin text-info" }) : /* @__PURE__ */ r("span", { className: "h-2 w-2 rounded-full bg-ha-divider" }) }),
        /* @__PURE__ */ r("span", { className: y("text-sm", $.state === "pending" && "text-ha-muted"), children: [
          $.label,
          $.detail && $.key !== "capturing" && /* @__PURE__ */ r("span", { className: "text-ha-muted tabular-nums", children: [
            " · ",
            $.detail
          ] })
        ] })
      ] }, $.key)) }),
      /* @__PURE__ */ r("p", { className: "text-xs text-ha-muted", children: "You can close this window; it keeps running and the Diagnostics tab shows it." })
    ] }), k = /* @__PURE__ */ r(R, { children: [
      /* @__PURE__ */ r(C, { variant: "ghost", onClick: () => void l(a), children: "Cancel collection" }),
      /* @__PURE__ */ r(C, { variant: "outline", onClick: t, children: "Close" })
    ] });
  } else if (L === "ready" && i) {
    const S = sc(i, x);
    F = /* @__PURE__ */ r("div", { className: "space-y-4", children: [
      /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
        /* @__PURE__ */ r(_e, { className: "h-6 w-6 shrink-0 text-ok" }),
        /* @__PURE__ */ r("div", { className: "space-y-0.5 min-w-0", children: [
          /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "Your file is ready" }),
          /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted break-all", children: [
            i.filename,
            " · ",
            Pt(i.size_bytes),
            S !== null && ` · kept for ${S} more minute${S === 1 ? "" : "s"}`
          ] })
        ] })
      ] }),
      /* @__PURE__ */ r("ol", { className: "space-y-3 text-sm", children: [
        /* @__PURE__ */ r("li", { className: "flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ r("span", { children: "1. Download it" }),
          /* @__PURE__ */ r(
            "a",
            {
              href: i.download_url,
              download: i.filename ?? void 0,
              className: y(Ut({ variant: "default", size: "sm" }), "gap-2"),
              children: [
                /* @__PURE__ */ r(zr, { className: "h-4 w-4" }),
                "Download"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ r("li", { className: "flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ r("span", { children: "2. Open the issue form" }),
          /* @__PURE__ */ r(
            "a",
            {
              href: i.issue_url,
              target: "_blank",
              rel: "noopener noreferrer",
              className: Ut({ variant: "outline", size: "sm" }),
              children: "Open on GitHub"
            }
          )
        ] }),
        /* @__PURE__ */ r("li", { className: "text-ha-muted", children: '3. Drag the file into the "Diagnostics file" field and send the issue.' })
      ] }),
      /* @__PURE__ */ r("details", { className: "rounded-lg border border-ha-border px-3 py-2 text-sm", children: [
        /* @__PURE__ */ r("summary", { className: "cursor-pointer font-medium", children: [
          "What is inside (",
          i.files.length,
          " files)"
        ] }),
        /* @__PURE__ */ r("ul", { className: "mt-2 space-y-1 max-h-40 overflow-y-auto", children: i.files.map(($) => /* @__PURE__ */ r("li", { className: "flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ r("span", { className: "flex items-center gap-2 min-w-0", children: [
            /* @__PURE__ */ r(Te, { className: "h-4 w-4 shrink-0 text-ha-muted" }),
            /* @__PURE__ */ r("span", { className: "truncate font-mono text-xs", children: $.name })
          ] }),
          /* @__PURE__ */ r("span", { className: "text-xs text-ha-muted tabular-nums shrink-0", children: Pt($.size) })
        ] }, $.name)) })
      ] })
    ] }), k = /* @__PURE__ */ r(R, { children: [
      /* @__PURE__ */ r(
        C,
        {
          variant: "ghost",
          onClick: () => {
            c(a);
          },
          children: "Collect again"
        }
      ),
      /* @__PURE__ */ r(C, { onClick: t, children: "Done" })
    ] });
  } else
    F = /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ r(te, { className: "h-6 w-6 shrink-0 text-fault" }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "The diagnostics couldn't be collected" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: Bt[i?.error ?? "unknown"] })
      ] })
    ] }), k = /* @__PURE__ */ r(R, { children: [
      /* @__PURE__ */ r(C, { variant: "ghost", onClick: t, children: "Close" }),
      /* @__PURE__ */ r(C, { onClick: () => c(a), children: "Try again" })
    ] });
  return /* @__PURE__ */ r(
    ae,
    {
      open: !0,
      onOpenChange: (S) => !S && t(),
      size: "md",
      icon: /* @__PURE__ */ r(Te, { className: "h-5 w-5" }),
      title: "Collect diagnostics",
      subtitle: L === "options" ? "One file for a bug report" : void 0,
      footer: /* @__PURE__ */ r("div", { className: "flex flex-wrap justify-end gap-2 w-full", children: k }),
      children: /* @__PURE__ */ r("div", { className: "py-2", children: F })
    }
  );
}, gd = {
  restart: { needsNode: !0, render: ({ node: e, close: t }) => /* @__PURE__ */ r(yl, { node: e, onClose: t }) },
  rollback: { needsNode: !0, render: ({ node: e, close: t }) => /* @__PURE__ */ r(_l, { node: e, onClose: t }) },
  changelog: {
    needsNode: !0,
    render: ({ node: e, targetVersion: t, close: a }) => /* @__PURE__ */ r(Wc, { node: e, targetVersion: t, onClose: a })
  },
  settings: {
    needsNode: !0,
    render: ({ node: e, close: t }) => /* @__PURE__ */ r(Sl, { open: !0, onClose: t, node: e })
  },
  change_ac: {
    needsNode: !0,
    render: ({ node: e, close: t }) => /* @__PURE__ */ r(Uc, { nodeId: e.node_id, onClose: t })
  },
  recipe: {
    needsNode: !0,
    render: ({ node: e, close: t }) => /* @__PURE__ */ r(Gc, { nodeId: e.node_id, onClose: t })
  },
  setup: {
    needsNode: !0,
    render: ({ node: e, close: t }) => /* @__PURE__ */ r(ud, { nodeId: e.node_id, onClose: t })
  },
  reset_setup: { needsNode: !0, render: ({ node: e, close: t }) => /* @__PURE__ */ r(hd, { node: e, onClose: t }) },
  factory_reset: { needsNode: !0, render: ({ node: e, close: t }) => /* @__PURE__ */ r(md, { node: e, onClose: t }) },
  rename_node: { needsNode: !0, render: ({ node: e, close: t }) => /* @__PURE__ */ r(Cl, { node: e, onClose: t }) },
  remove_node: { needsNode: !0, render: ({ node: e, close: t }) => /* @__PURE__ */ r(kl, { node: e, onClose: t }) },
  support: {
    needsNode: !0,
    render: ({ node: e, close: t }) => /* @__PURE__ */ r(fd, { nodeId: e.node_id, onClose: t })
  },
  version_history: {
    needsNode: !0,
    render: ({ node: e, close: t }) => /* @__PURE__ */ r(Kc, { nodeId: e.node_id, onClose: t })
  },
  update_all: { needsNode: !1, render: ({ close: e }) => /* @__PURE__ */ r(Xc, { onClose: e }) }
}, bd = () => {
  const { type: e, node: t, targetVersion: a } = _((o) => o.activeModal), n = _((o) => o.setActiveModal);
  if (!e) return null;
  const i = gd[e];
  if (i.needsNode && !t) return null;
  const s = () => n(null);
  return /* @__PURE__ */ r(R, { children: i.render({ node: t, targetVersion: a, close: s }) });
}, vd = ({
  className: e = "h-5 w-auto",
  size: t
}) => /* @__PURE__ */ r(
  "svg",
  {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 244.311 176.777",
    width: t,
    height: t,
    className: e,
    fill: "none",
    role: "img",
    "aria-label": "LinkerLabs",
    children: /* @__PURE__ */ r("g", { id: "linkerlabs-logo", children: [
      /* @__PURE__ */ r(
        "polygon",
        {
          points: "88.388,176.777 0,88.388 88.388,0 117.913,29.525 100.235,47.202 88.388,35.355 35.355,88.388 88.388,141.421 141.421,88.388 126.398,73.365 144.076,55.688 176.777,88.388",
          fill: "currentColor"
        }
      ),
      /* @__PURE__ */ r(
        "polygon",
        {
          points: "244.311,88.388 155.923,176.777 126.398,147.252 144.076,129.574 155.923,141.421 208.956,88.388 155.923,35.355 102.89,88.388 117.913,103.411 100.235,121.089 67.535,88.388 155.923,0",
          fill: "var(--ha-brand)"
        }
      )
    ] })
  }
), wd = 6, xd = [
  "key_problem",
  "fault",
  "no_ac_response",
  "rolled_back",
  "safe_recovery",
  "not_configured"
];
function yd(e, t) {
  if (e.length === 0) return "";
  const a = [`${e.length} ${e.length === 1 ? "adapter" : "adapters"}`];
  t > 0 && a.push(`${t} ${t === 1 ? "update" : "updates"} ready`);
  const n = e.filter((s) => xd.includes(s.health)).length;
  n > 0 && a.push(`${n} ${n === 1 ? "needs" : "need"} attention`);
  const i = e.filter((s) => s.health === "offline").length;
  return i > 0 && a.push(`${i} offline`), a.join(" · ");
}
const _d = ({ narrow: e }) => {
  const t = _((N) => N.fleetNodes), a = _((N) => N.unmanagedCandidates), n = _((N) => N.isLoading), i = _((N) => N.isRefreshing), s = _((N) => N.searchQuery), o = _((N) => N.setSearchQuery), l = _((N) => N.subscribeFleet), c = _((N) => N.refreshFleet), u = _((N) => N.probeNode), d = _((N) => N.setActiveModal), m = K(null), [p, h] = od(), [g, f] = A(!1);
  B(() => {
    let N;
    return l().then((V) => {
      N = V;
    }), u(), () => N?.();
  }, [l, u]), B(() => {
    const N = m.current;
    if (!N) return;
    let V = N.querySelector("ha-menu-button");
    V || (V = document.createElement("ha-menu-button"), N.appendChild(V)), V.hass = _.getState().hass, V.narrow = !!e;
  }, [e]);
  const b = J(() => ra(t), [t]), w = yd(t, b.length), x = J(() => {
    const N = s.toLowerCase().trim();
    return N ? t.filter(
      (V) => [V.name, V.area, V.host, V.mac, V.brand].some((E) => (E || "").toLowerCase().includes(N))
    ) : t;
  }, [t, s]), v = t.length > wd, L = h === 1 ? "inline" : "dialog", T = !n && t.length === 0 && a.length === 0;
  return /* @__PURE__ */ r("div", { className: "h-full w-full flex flex-col bg-ha-bg text-ha-text font-sans overflow-hidden", children: [
    /* @__PURE__ */ r(bd, {}),
    L === "dialog" && /* @__PURE__ */ r(Bc, {}),
    /* @__PURE__ */ r(
      "header",
      {
        className: "shrink-0 h-14 flex items-center gap-1 pl-1 pr-2 sm:pr-4 z-10",
        style: { background: "var(--ha-header-bg)", color: "var(--ha-header-text)" },
        children: [
          /* @__PURE__ */ r("div", { ref: m, className: "flex items-center" }),
          /* @__PURE__ */ r("h1", { className: "ml-3 min-w-0 flex items-center gap-2 text-lg font-normal whitespace-nowrap", children: [
            /* @__PURE__ */ r(vd, { className: "h-5 w-auto" }),
            /* @__PURE__ */ r("span", { className: "font-medium", children: "LinkerLabs" }),
            /* @__PURE__ */ r("span", { className: "opacity-75", children: "Companion" })
          ] }),
          h > 1 && /* @__PURE__ */ r("span", { className: "ml-4 text-sm opacity-80 truncate min-w-0", children: w }),
          /* @__PURE__ */ r("div", { className: "ml-auto flex items-center gap-1 shrink-0", children: [
            b.length > 0 && /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                onClick: () => d("update_all"),
                className: "h-9 px-3 rounded-full text-sm font-medium whitespace-nowrap hover:bg-[color-mix(in_srgb,currentColor_12%,transparent)] transition-colors",
                children: [
                  "Update all (",
                  b.length,
                  ")"
                ]
              }
            ),
            /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                title: "Check for firmware updates",
                "aria-label": "Check for firmware updates",
                disabled: i,
                onClick: async () => {
                  f(!0);
                  try {
                    await c();
                  } finally {
                    f(!1);
                  }
                },
                className: "h-10 w-10 rounded-full flex items-center justify-center hover:bg-[color-mix(in_srgb,currentColor_12%,transparent)] transition-colors disabled:opacity-60",
                children: /* @__PURE__ */ r(yo, { className: y("h-6 w-6", (i || g) && "animate-spin") })
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ r("main", { className: "flex-1 w-full overflow-y-auto overflow-x-hidden", children: /* @__PURE__ */ r("div", { ref: p, className: "p-4 sm:p-6 space-y-4 pb-24", children: [
      w && h === 1 && /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: w }),
      v && /* @__PURE__ */ r("div", { className: "relative max-w-md", children: [
        /* @__PURE__ */ r(sa, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-ha-muted" }),
        /* @__PURE__ */ r(
          "input",
          {
            type: "search",
            value: s,
            onInput: (N) => o(N.target.value),
            placeholder: "Search adapters",
            "aria-label": "Search adapters",
            className: "w-full h-10 pl-10 pr-3 text-sm bg-ha-card border border-ha-border rounded-full text-ha-text placeholder:text-ha-muted focus:outline-none focus:border-ha-primary"
          }
        )
      ] }),
      n && t.length === 0 ? /* @__PURE__ */ r("div", { className: "flex items-center justify-center gap-2 py-24 text-ha-muted", children: [
        /* @__PURE__ */ r(X, { className: "h-5 w-5 animate-spin" }),
        /* @__PURE__ */ r("span", { className: "text-sm", children: "Loading adapters…" })
      ] }) : T ? /* @__PURE__ */ r("div", { className: "py-16 px-6 max-w-md mx-auto space-y-4", children: [
        /* @__PURE__ */ r("div", { className: "text-center space-y-2", children: [
          /* @__PURE__ */ r(We, { className: "h-12 w-12 mx-auto text-ha-muted" }),
          /* @__PURE__ */ r("p", { className: "text-base font-medium", children: "No OpenHVAC adapters yet" })
        ] }),
        /* @__PURE__ */ r("ol", { className: "list-decimal pl-5 space-y-1.5 text-sm text-ha-muted", children: [
          /* @__PURE__ */ r("li", { children: "Plug the adapter into your indoor unit." }),
          /* @__PURE__ */ r("li", { children: [
            "Connect to its Wi-Fi network ",
            /* @__PURE__ */ r("span", { className: "text-ha-text font-medium", children: "OpenHVAC … Setup" }),
            " and choose your home Wi-Fi."
          ] }),
          /* @__PURE__ */ r("li", { children: "Within a minute it appears here. Press Set up adapter." })
        ] })
      ] }) : /* @__PURE__ */ r(R, { children: [
        /* @__PURE__ */ r(
          "div",
          {
            className: "grid gap-4",
            style: {
              gridTemplateColumns: `repeat(${h}, minmax(0, 1fr))`,
              alignItems: h === 1 ? "start" : "stretch"
            },
            children: [
              a.map((N) => /* @__PURE__ */ r(id, { candidate: N }, N.entry_id)),
              x.map((N) => /* @__PURE__ */ r(Pc, { nodeId: N.node_id, detailMode: L }, N.node_id))
            ]
          }
        ),
        v && x.length === 0 && /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted text-center py-8", children: [
          'No adapters match "',
          s,
          '".'
        ] })
      ] })
    ] }) })
  ] });
}, kd = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:var(--oh-font);font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}h1,h2,h3,h4{font-weight:500;letter-spacing:.005em}:host,.ha-react-app-root,.ha-react-portal-root{font-variant-numeric:tabular-nums;text-rendering:optimizeLegibility}.\\!container{width:100%!important}.container{width:100%}@media(min-width:640px){.\\!container{max-width:640px!important}.container{max-width:640px}}@media(min-width:768px){.\\!container{max-width:768px!important}.container{max-width:768px}}@media(min-width:1024px){.\\!container{max-width:1024px!important}.container{max-width:1024px}}@media(min-width:1280px){.\\!container{max-width:1280px!important}.container{max-width:1280px}}@media(min-width:1536px){.\\!container{max-width:1536px!important}.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.pointer-events-none{pointer-events:none}.visible{visibility:visible}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.inset-0{inset:0}.-bottom-1{bottom:-.25rem}.-right-1{right:-.25rem}.bottom-0{bottom:0}.bottom-1\\.5{bottom:.375rem}.bottom-4{bottom:1rem}.bottom-full{bottom:100%}.left-0{left:0}.left-2{left:.5rem}.left-3{left:.75rem}.left-4{left:1rem}.right-0{right:0}.right-1\\.5{right:.375rem}.right-2\\.5{right:.625rem}.right-3{right:.75rem}.right-4{right:1rem}.top-1\\/2{top:50%}.top-3{top:.75rem}.top-4{top:1rem}.top-full{top:100%}.z-10{z-index:10}.z-20{z-index:20}.z-30{z-index:30}.z-50{z-index:50}.m-0{margin:0}.m-2{margin:.5rem}.-mx-1{margin-left:-.25rem;margin-right:-.25rem}.-mx-2{margin-left:-.5rem;margin-right:-.5rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-auto{margin-top:auto;margin-bottom:auto}.-mr-1{margin-right:-.25rem}.-mt-1{margin-top:-.25rem}.mb-1{margin-bottom:.25rem}.mb-2{margin-bottom:.5rem}.mb-2\\.5{margin-bottom:.625rem}.mb-4{margin-bottom:1rem}.ml-1\\.5{margin-left:.375rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.ml-4{margin-left:1rem}.ml-auto{margin-left:auto}.mr-1\\.5{margin-right:.375rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-1\\.5{margin-top:.375rem}.mt-2{margin-top:.5rem}.mt-auto{margin-top:auto}.box-content{box-sizing:content-box}.line-clamp-2{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}.block{display:block}.inline-block{display:inline-block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.table{display:table}.grid{display:grid}.hidden{display:none}.h-1\\.5{height:.375rem}.h-10{height:2.5rem}.h-12{height:3rem}.h-14{height:3.5rem}.h-16{height:4rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-7{height:1.75rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-\\[18px\\]{height:18px}.h-\\[min\\(58vh\\,520px\\)\\]{height:min(58vh,520px)}.h-\\[min\\(72vh\\,760px\\)\\]{height:min(72vh,760px)}.h-full{height:100%}.h-px{height:1px}.h-screen{height:100vh}.max-h-40{max-height:10rem}.max-h-64{max-height:16rem}.max-h-72{max-height:18rem}.max-h-\\[50vh\\]{max-height:50vh}.max-h-\\[calc\\(100dvh-1\\.5rem\\)\\]{max-height:calc(100dvh - 1.5rem)}.max-h-\\[calc\\(100vh-1\\.5rem\\)\\]{max-height:calc(100vh - 1.5rem)}.min-h-0{min-height:0px}.min-h-5{min-height:1.25rem}.min-h-8{min-height:2rem}.min-h-\\[260px\\]{min-height:260px}.min-h-\\[36px\\]{min-height:36px}.min-h-\\[40px\\]{min-height:40px}.min-h-\\[61px\\]{min-height:61px}.min-h-\\[min\\(58vh\\,520px\\)\\]{min-height:min(58vh,520px)}.min-h-\\[min\\(72vh\\,760px\\)\\]{min-height:min(72vh,760px)}.min-h-full{min-height:100%}.w-1\\.5{width:.375rem}.w-10{width:2.5rem}.w-12{width:3rem}.w-16{width:4rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-20{width:5rem}.w-24{width:6rem}.w-28{width:7rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-40{width:10rem}.w-5{width:1.25rem}.w-6{width:1.5rem}.w-7{width:1.75rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-\\[3px\\]{width:3px}.w-auto{width:auto}.w-full{width:100%}.w-max{width:-moz-max-content;width:max-content}.min-w-0{min-width:0px}.min-w-\\[140px\\]{min-width:140px}.min-w-\\[220px\\]{min-width:220px}.min-w-\\[8rem\\]{min-width:8rem}.min-w-full{min-width:100%}.max-w-2xl{max-width:42rem}.max-w-4xl{max-width:56rem}.max-w-6xl{max-width:72rem}.max-w-full{max-width:100%}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-sm{max-width:24rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.grow{flex-grow:1}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-0\\.5{--tw-translate-x: .125rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-3\\.5{--tw-translate-x: .875rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-\\[18px\\]{--tw-translate-x: 18px;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.-rotate-90{--tw-rotate: -90deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-ew-resize{cursor:ew-resize}.cursor-nesw-resize{cursor:nesw-resize}.cursor-not-allowed{cursor:not-allowed}.cursor-ns-resize{cursor:ns-resize}.cursor-nwse-resize{cursor:nwse-resize}.cursor-pointer{cursor:pointer}.touch-none{touch-action:none}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-text{-webkit-user-select:text;-moz-user-select:text;user-select:text}.resize{resize:both}.list-decimal{list-style-type:decimal}.list-disc{list-style-type:disc}.break-inside-avoid{-moz-column-break-inside:avoid;break-inside:avoid}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-end{align-items:flex-end}.items-center{align-items:center}.items-baseline{align-items:baseline}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-4{gap:1rem}.gap-5{gap:1.25rem}.gap-\\[2px\\]{gap:2px}.gap-x-2{-moz-column-gap:.5rem;column-gap:.5rem}.gap-x-4{-moz-column-gap:1rem;column-gap:1rem}.gap-y-1{row-gap:.25rem}.gap-y-3{row-gap:.75rem}.space-y-0\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.125rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.125rem * var(--tw-space-y-reverse))}.space-y-1>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.25rem * var(--tw-space-y-reverse))}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-2\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.625rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.625rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.space-y-6>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.5rem * var(--tw-space-y-reverse))}.divide-y>:not([hidden])~:not([hidden]){--tw-divide-y-reverse: 0;border-top-width:calc(1px * calc(1 - var(--tw-divide-y-reverse)));border-bottom-width:calc(1px * var(--tw-divide-y-reverse))}.divide-ha-divider>:not([hidden])~:not([hidden]){--tw-divide-opacity: 1;border-color:color-mix(in srgb,var(--ha-divider) calc(var(--tw-divide-opacity, 1) * 100%),transparent)}.self-start{align-self:flex-start}.self-end{align-self:flex-end}.self-center{align-self:center}.overflow-auto{overflow:auto}.overflow-hidden{overflow:hidden}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overflow-x-hidden{overflow-x:hidden}.overflow-y-hidden{overflow-y:hidden}.overscroll-contain{overscroll-behavior:contain}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre{white-space:pre}.whitespace-pre-wrap{white-space:pre-wrap}.break-words{overflow-wrap:break-word}.break-all{word-break:break-all}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:1rem}.rounded-\\[1px\\]{border-radius:1px}.rounded-\\[var\\(--radius\\)\\]{border-radius:var(--radius)}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-xl{border-radius:.75rem}.rounded-t-\\[var\\(--radius\\)\\]{border-top-left-radius:var(--radius);border-top-right-radius:var(--radius)}.rounded-br-sm{border-bottom-right-radius:calc(var(--radius) - 4px)}.border{border-width:1px}.border-0{border-width:0px}.border-2{border-width:2px}.border-b{border-bottom-width:1px}.border-b-2{border-bottom-width:2px}.border-r-2{border-right-width:2px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-border{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-fault\\/20{border-color:color-mix(in srgb,var(--oh-fault) 20%,transparent)}.border-fault\\/30{border-color:color-mix(in srgb,var(--oh-fault) 30%,transparent)}.border-fault\\/40{border-color:color-mix(in srgb,var(--oh-fault) 40%,transparent)}.border-ha-border{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-ha-border\\/60{border-color:color-mix(in srgb,var(--ha-card-border) 60%,transparent)}.border-ha-border\\/80{border-color:color-mix(in srgb,var(--ha-card-border) 80%,transparent)}.border-ha-divider{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-divider) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-ha-divider\\/60{border-color:color-mix(in srgb,var(--ha-divider) 60%,transparent)}.border-ha-muted\\/50{border-color:color-mix(in srgb,var(--ha-text-secondary) 50%,transparent)}.border-ha-primary{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-ha-primary\\/20{border-color:color-mix(in srgb,var(--ha-primary) 20%,transparent)}.border-info{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--oh-info) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-info\\/30{border-color:color-mix(in srgb,var(--oh-info) 30%,transparent)}.border-info\\/40{border-color:color-mix(in srgb,var(--oh-info) 40%,transparent)}.border-ok{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--oh-ok) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-ok\\/30{border-color:color-mix(in srgb,var(--oh-ok) 30%,transparent)}.border-transparent{border-color:transparent}.border-warn{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--oh-warn) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-warn\\/20{border-color:color-mix(in srgb,var(--oh-warn) 20%,transparent)}.border-warn\\/30{border-color:color-mix(in srgb,var(--oh-warn) 30%,transparent)}.border-warn\\/40{border-color:color-mix(in srgb,var(--oh-warn) 40%,transparent)}.bg-\\[\\#070a11\\]{--tw-bg-opacity: 1;background-color:rgb(7 10 17 / var(--tw-bg-opacity, 1))}.bg-black\\/80{background-color:#000c}.bg-card{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-current{background-color:currentColor}.bg-destructive,.bg-fault{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-fault) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-fault\\/10{background-color:color-mix(in srgb,var(--oh-fault) 10%,transparent)}.bg-fault\\/20{background-color:color-mix(in srgb,var(--oh-fault) 20%,transparent)}.bg-ha-bg{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-bg) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-border{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-card{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-card-subtle{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-subtle) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-card-subtle\\/40{background-color:color-mix(in srgb,var(--ha-card-subtle) 40%,transparent)}.bg-ha-card-subtle\\/60{background-color:color-mix(in srgb,var(--ha-card-subtle) 60%,transparent)}.bg-ha-card\\/60{background-color:color-mix(in srgb,var(--ha-card) 60%,transparent)}.bg-ha-divider{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-divider) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-muted{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-primary{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-primary\\/10{background-color:color-mix(in srgb,var(--ha-primary) 10%,transparent)}.bg-info{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-info) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-info\\/10{background-color:color-mix(in srgb,var(--oh-info) 10%,transparent)}.bg-info\\/15{background-color:color-mix(in srgb,var(--oh-info) 15%,transparent)}.bg-info\\/20{background-color:color-mix(in srgb,var(--oh-info) 20%,transparent)}.bg-info\\/5{background-color:color-mix(in srgb,var(--oh-info) 5%,transparent)}.bg-ok{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-ok) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ok\\/10{background-color:color-mix(in srgb,var(--oh-ok) 10%,transparent)}.bg-primary{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-secondary{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-subtle) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-transparent{background-color:transparent}.bg-warn{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-warn) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-warn\\/10{background-color:color-mix(in srgb,var(--oh-warn) 10%,transparent)}.bg-warn\\/15{background-color:color-mix(in srgb,var(--oh-warn) 15%,transparent)}.bg-warn\\/20{background-color:color-mix(in srgb,var(--oh-warn) 20%,transparent)}.bg-white{--tw-bg-opacity: 1;background-color:rgb(255 255 255 / var(--tw-bg-opacity, 1))}.bg-gradient-to-br{background-image:linear-gradient(to bottom right,var(--tw-gradient-stops))}.from-warn\\/10{--tw-gradient-from: color-mix(in srgb, var(--oh-warn) 10% , transparent) var(--tw-gradient-from-position);--tw-gradient-to: rgb(255 255 255 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.via-ha-card{--tw-gradient-to: color-mix(in srgb, var(--ha-card) 0% , transparent) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), color-mix(in srgb, var(--ha-card) 100% , transparent) var(--tw-gradient-via-position), var(--tw-gradient-to)}.to-ha-card{--tw-gradient-to: color-mix(in srgb, var(--ha-card) 100% , transparent) var(--tw-gradient-to-position)}.stroke-ha-divider{stroke:color-mix(in srgb,var(--ha-divider) 100%,transparent)}.stroke-ha-primary{stroke:color-mix(in srgb,var(--ha-primary) 100%,transparent)}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1{padding:.25rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-2\\.5{padding:.625rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-6{padding-left:1.5rem;padding-right:1.5rem}.px-8{padding-left:2rem;padding-right:2rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-12{padding-top:3rem;padding-bottom:3rem}.py-16{padding-top:4rem;padding-bottom:4rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-2\\.5{padding-top:.625rem;padding-bottom:.625rem}.py-24{padding-top:6rem;padding-bottom:6rem}.py-3{padding-top:.75rem;padding-bottom:.75rem}.py-4{padding-top:1rem;padding-bottom:1rem}.py-6{padding-top:1.5rem;padding-bottom:1.5rem}.py-8{padding-top:2rem;padding-bottom:2rem}.pb-1{padding-bottom:.25rem}.pb-2{padding-bottom:.5rem}.pb-24{padding-bottom:6rem}.pb-3{padding-bottom:.75rem}.pl-1{padding-left:.25rem}.pl-10{padding-left:2.5rem}.pl-3{padding-left:.75rem}.pl-5{padding-left:1.25rem}.pl-7{padding-left:1.75rem}.pr-1{padding-right:.25rem}.pr-2{padding-right:.5rem}.pr-3{padding-right:.75rem}.pr-6{padding-right:1.5rem}.pr-8{padding-right:2rem}.pt-0{padding-top:0}.pt-0\\.5{padding-top:.125rem}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.pt-4{padding-top:1rem}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.font-sans{font-family:var(--oh-font)}.text-\\[11\\.5px\\]{font-size:11.5px}.text-base{font-size:16px;line-height:24px}.text-lg{font-size:20px;line-height:28px}.text-sm{font-size:14px;line-height:20px}.text-xs{font-size:12px;line-height:16px}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.capitalize{text-transform:capitalize}.normal-case{text-transform:none}.italic{font-style:italic}.tabular-nums{--tw-numeric-spacing: tabular-nums;font-variant-numeric:var(--tw-ordinal) var(--tw-slashed-zero) var(--tw-numeric-figure) var(--tw-numeric-spacing) var(--tw-numeric-fraction)}.leading-none{line-height:1}.leading-relaxed{line-height:1.625}.leading-tight{line-height:1.25}.tracking-normal{letter-spacing:0em}.tracking-tight{letter-spacing:-.025em}.tracking-wider{letter-spacing:.05em}.tracking-widest{letter-spacing:.1em}.text-card-foreground{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-destructive-foreground{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.text-fault{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-fault) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-fault\\/60{color:color-mix(in srgb,var(--oh-fault) 60%,transparent)}.text-fault\\/80{color:color-mix(in srgb,var(--oh-fault) 80%,transparent)}.text-foreground{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-ha-muted{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-ha-muted\\/50{color:color-mix(in srgb,var(--ha-text-secondary) 50%,transparent)}.text-ha-muted\\/60{color:color-mix(in srgb,var(--ha-text-secondary) 60%,transparent)}.text-ha-muted\\/70{color:color-mix(in srgb,var(--ha-text-secondary) 70%,transparent)}.text-ha-muted\\/80{color:color-mix(in srgb,var(--ha-text-secondary) 80%,transparent)}.text-ha-primary{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-ha-text{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-info{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-info) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-muted-foreground{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-ok{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-ok) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-primary{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-primary-foreground{color:var(--text-primary-color, #ffffff)}.text-secondary-foreground{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-200{--tw-text-opacity: 1;color:rgb(226 232 240 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-warn{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-warn) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline{text-decoration-line:underline}.underline-offset-2{text-underline-offset:2px}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.accent-\\[var\\(--ha-primary\\)\\]{accent-color:var(--ha-primary)}.opacity-25{opacity:.25}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-75{opacity:.75}.opacity-80{opacity:.8}.opacity-90{opacity:.9}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-inner{--tw-shadow: inset 0 2px 4px 0 rgb(0 0 0 / .05);--tw-shadow-colored: inset 0 2px 4px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-lg{--tw-shadow: 0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1);--tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[var\\(--ha-shadow\\)\\]{--tw-shadow-color: var(--ha-shadow);--tw-shadow: var(--tw-shadow-colored)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.ring{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(3px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-0{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(0px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-2{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-ha-card{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-card) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-100{transition-duration:.1s}.duration-150{transition-duration:.15s}.duration-300{transition-duration:.3s}.ease-in-out{transition-timing-function:cubic-bezier(.4,0,.2,1)}@keyframes enter{0%{opacity:var(--tw-enter-opacity, 1);transform:translate3d(var(--tw-enter-translate-x, 0),var(--tw-enter-translate-y, 0),0) scale3d(var(--tw-enter-scale, 1),var(--tw-enter-scale, 1),var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity, 1);transform:translate3d(var(--tw-exit-translate-x, 0),var(--tw-exit-translate-y, 0),0) scale3d(var(--tw-exit-scale, 1),var(--tw-exit-scale, 1),var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))}}.animate-in{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.fade-in{--tw-enter-opacity: 0}.zoom-in-95{--tw-enter-scale: .95}.duration-100{animation-duration:.1s}.duration-150{animation-duration:.15s}.duration-300{animation-duration:.3s}.ease-in-out{animation-timing-function:cubic-bezier(.4,0,.2,1)}.running{animation-play-state:running}.paused{animation-play-state:paused}.\\[column-gap\\:40px\\]{-moz-column-gap:40px;column-gap:40px}.\\[column-width\\:340px\\]{-moz-column-width:340px;column-width:340px}.\\[contain-intrinsic-size\\:auto_15px\\]{contain-intrinsic-size:auto 15px}.\\[contain\\:layout_paint_style\\]{contain:layout paint style}.\\[content-visibility\\:auto\\]{content-visibility:auto}.\\[scrollbar-width\\:none\\]{scrollbar-width:none}:host{display:block;box-sizing:border-box}:host(openhvac-panel){display:flex;flex-direction:column;width:100%;height:100%;height:100dvh;overflow:hidden;box-sizing:border-box}:host(openhvac-card){display:block;width:100%;box-sizing:border-box}:host,:root,.ha-react-app-root,.ha-react-portal-root,.openhvac-scope,#ha-portal-root{--radius: var(--ha-card-border-radius, 12px);--ha-bg: var(--primary-background-color, #fafafa);--ha-card: var(--card-background-color, var(--ha-card-background, #ffffff));--ha-card-subtle: var(--secondary-background-color, #e5e5e5);--ha-card-border: var(--ha-card-border-color, var(--divider-color, rgba(0, 0, 0, .12)));--ha-divider: var(--divider-color, rgba(0, 0, 0, .12));--ha-primary: var(--primary-color, #03a9f4);--ha-brand: #0ea5e9;--ha-text-primary: var(--primary-text-color, #212121);--ha-text-secondary: var(--secondary-text-color, #727272);--ha-header-bg: var(--app-header-background-color, var(--ha-primary));--ha-header-text: var(--app-header-text-color, var(--text-primary-color, #ffffff));--ha-shadow: var(--ha-card-box-shadow, none);--oh-ok: var(--success-color, #43a047);--oh-warn: var(--warning-color, #ffa600);--oh-fault: var(--error-color, #db4437);--oh-info: var(--info-color, #039be5);--ha-success: var(--oh-ok);--ha-warning: var(--oh-warn);--ha-error: var(--oh-fault);font-size:14px;line-height:1.5;--oh-font: Roboto, "Noto", -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Arial, sans-serif;font-family:var(--oh-font);color:var(--ha-text-primary);background-color:var(--ha-bg);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.ha-react-app-root{width:100%;min-height:100%;box-sizing:border-box}:host(openhvac-panel) .ha-react-app-root{height:100%;display:flex;flex-direction:column;overflow:hidden}*,*:before,*:after{box-sizing:border-box}:host,.ha-react-app-root,main{scrollbar-width:thin;scrollbar-color:var(--ha-divider) transparent}.font-terminal{font-family:ui-monospace,SFMono-Regular,SF Mono,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:"liga" 0,"calt" 0;letter-spacing:-.01em}::-webkit-scrollbar{width:8px;height:8px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:var(--ha-divider);border-radius:4px}::-webkit-scrollbar-thumb:hover{background:var(--ha-text-secondary)}.prose-ha{color:var(--ha-text-primary);line-height:1.6}.prose-ha h1{font-size:.95rem;font-weight:700;color:var(--ha-text-primary);margin-bottom:.5rem}.prose-ha h2{font-size:.85rem;font-weight:700;color:var(--ha-primary);margin-top:.75rem;margin-bottom:.35rem}.prose-ha h3{font-size:.8rem;font-weight:600;color:var(--ha-text-primary);margin-top:.5rem;margin-bottom:.25rem}.prose-ha p{margin-bottom:.5rem;color:var(--ha-text-secondary);font-size:.75rem}.prose-ha ul{list-style-type:disc;padding-left:1.25rem;margin-bottom:.5rem;display:flex;flex-direction:column;gap:.25rem}.prose-ha li{font-size:.75rem;color:var(--ha-text-secondary)}.prose-ha code{padding:.15rem .35rem;border-radius:.25rem;background:var(--ha-card-subtle);color:var(--oh-warn);font-family:monospace;font-size:.75rem}.prose-ha pre{padding:.75rem;border-radius:.5rem;background:var(--ha-card-subtle);border:1px solid var(--ha-card-border);overflow-x:auto;margin:.5rem 0;font-family:monospace;font-size:.75rem}.prose-ha a{color:var(--ha-primary);text-decoration:underline}.prose-ha strong{color:var(--ha-text-primary);font-weight:600}[data-device-offline=true] button:not(.allow-offline),[data-device-offline=true] [role=button]:not(.allow-offline),[data-device-offline=true] input,[data-device-offline=true] select{pointer-events:none;opacity:.5}@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.01ms!important;transition-duration:.01ms!important}}@keyframes presence-ring{0%{box-shadow:0 0 color-mix(in srgb,currentColor 55%,transparent)}70%{box-shadow:0 0 0 7px transparent}to{box-shadow:0 0 0 0 transparent}}.presence-dot[data-pulse=slow]{animation:presence-ring 2.4s ease-out infinite}.presence-dot[data-pulse=fast]{animation:presence-ring 1s ease-out infinite}[data-resizing=true]{box-shadow:none!important;-webkit-user-select:none;-moz-user-select:none;user-select:none}[data-resizing=true] *:not([data-edge]){pointer-events:none;transition:none!important}.placeholder\\:text-ha-muted::-moz-placeholder{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.placeholder\\:text-ha-muted::placeholder{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.placeholder\\:text-ha-muted\\/60::-moz-placeholder{color:color-mix(in srgb,var(--ha-text-secondary) 60%,transparent)}.placeholder\\:text-ha-muted\\/60::placeholder{color:color-mix(in srgb,var(--ha-text-secondary) 60%,transparent)}.hover\\:border-ha-border\\/80:hover{border-color:color-mix(in srgb,var(--ha-card-border) 80%,transparent)}.hover\\:border-ha-primary:hover{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.hover\\:border-ha-primary\\/60:hover{border-color:color-mix(in srgb,var(--ha-primary) 60%,transparent)}.hover\\:bg-\\[color-mix\\(in_srgb\\,currentColor_12\\%\\,transparent\\)\\]:hover{background-color:color-mix(in srgb,currentColor 12%,transparent)}.hover\\:bg-destructive\\/80:hover{background-color:color-mix(in srgb,var(--oh-fault) 80%,transparent)}.hover\\:bg-destructive\\/90:hover{background-color:color-mix(in srgb,var(--oh-fault) 90%,transparent)}.hover\\:bg-fault\\/30:hover{background-color:color-mix(in srgb,var(--oh-fault) 30%,transparent)}.hover\\:bg-fault\\/90:hover{background-color:color-mix(in srgb,var(--oh-fault) 90%,transparent)}.hover\\:bg-ha-border:hover{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.hover\\:bg-ha-border\\/60:hover{background-color:color-mix(in srgb,var(--ha-card-border) 60%,transparent)}.hover\\:bg-ha-card-subtle:hover{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-subtle) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.hover\\:bg-ha-card-subtle\\/40:hover{background-color:color-mix(in srgb,var(--ha-card-subtle) 40%,transparent)}.hover\\:bg-ha-card-subtle\\/50:hover{background-color:color-mix(in srgb,var(--ha-card-subtle) 50%,transparent)}.hover\\:bg-info\\/90:hover{background-color:color-mix(in srgb,var(--oh-info) 90%,transparent)}.hover\\:bg-ok:hover{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-ok) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.hover\\:bg-primary\\/80:hover{background-color:color-mix(in srgb,var(--ha-primary) 80%,transparent)}.hover\\:bg-primary\\/90:hover{background-color:color-mix(in srgb,var(--ha-primary) 90%,transparent)}.hover\\:bg-secondary\\/80:hover{background-color:color-mix(in srgb,var(--ha-card-subtle) 80%,transparent)}.hover\\:bg-warn\\/90:hover{background-color:color-mix(in srgb,var(--oh-warn) 90%,transparent)}.hover\\:text-fault:hover{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-fault) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.hover\\:text-ha-text:hover{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.hover\\:text-info:hover{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-info) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:opacity-90:hover{opacity:.9}.focus\\:border-ha-primary:focus{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-1:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-ha-primary:focus{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus\\:ring-ha-primary\\/30:focus{--tw-ring-color: color-mix(in srgb, var(--ha-primary) 30% , transparent)}.focus\\:ring-info:focus{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--oh-info) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus\\:ring-ring:focus{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-1:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-2:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ha-primary:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus-visible\\:ring-offset-1:focus-visible{--tw-ring-offset-width: 1px}.focus-visible\\:ring-offset-ha-card:focus-visible{--tw-ring-offset-color: color-mix(in srgb, var(--ha-card) 100% , transparent)}.active\\:bg-fault\\/40:active{background-color:color-mix(in srgb,var(--oh-fault) 40%,transparent)}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-default:disabled{cursor:default}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-40:disabled{opacity:.4}.disabled\\:opacity-50:disabled{opacity:.5}.disabled\\:opacity-60:disabled{opacity:.6}.disabled\\:hover\\:border-ha-border:hover:disabled{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.disabled\\:hover\\:bg-transparent:hover:disabled{background-color:transparent}.has-\\[\\:focus-visible\\]\\:ring-2:has(:focus-visible){--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.has-\\[\\:focus-visible\\]\\:ring-ha-primary:has(:focus-visible){--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}@media(min-width:640px){.sm\\:right-4{right:1rem}.sm\\:top-4{top:1rem}.sm\\:mt-0{margin-top:0}.sm\\:line-clamp-none{overflow:visible;display:block;-webkit-box-orient:horizontal;-webkit-line-clamp:none}.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:h-10{height:2.5rem}.sm\\:h-8{height:2rem}.sm\\:max-h-\\[56vh\\]{max-height:56vh}.sm\\:max-h-\\[calc\\(100dvh-3rem\\)\\]{max-height:calc(100dvh - 3rem)}.sm\\:max-h-\\[calc\\(100vh-3rem\\)\\]{max-height:calc(100vh - 3rem)}.sm\\:min-h-\\[360px\\]{min-height:360px}.sm\\:w-10{width:2.5rem}.sm\\:min-w-\\[200px\\]{min-width:200px}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:gap-1\\.5{gap:.375rem}.sm\\:gap-2{gap:.5rem}.sm\\:gap-3{gap:.75rem}.sm\\:gap-4{gap:1rem}.sm\\:space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:divide-x>:not([hidden])~:not([hidden]){--tw-divide-x-reverse: 0;border-right-width:calc(1px * var(--tw-divide-x-reverse));border-left-width:calc(1px * calc(1 - var(--tw-divide-x-reverse)))}.sm\\:divide-y-0>:not([hidden])~:not([hidden]){--tw-divide-y-reverse: 0;border-top-width:calc(0px * calc(1 - var(--tw-divide-y-reverse)));border-bottom-width:calc(0px * var(--tw-divide-y-reverse))}.sm\\:self-center{align-self:center}.sm\\:rounded-xl{border-radius:.75rem}.sm\\:p-3{padding:.75rem}.sm\\:p-4{padding:1rem}.sm\\:p-6{padding:1.5rem}.sm\\:p-\\[18px\\]{padding:18px}.sm\\:px-2\\.5{padding-left:.625rem;padding-right:.625rem}.sm\\:px-4{padding-left:1rem;padding-right:1rem}.sm\\:py-16{padding-top:4rem;padding-bottom:4rem}.sm\\:py-3\\.5{padding-top:.875rem;padding-bottom:.875rem}.sm\\:pb-4{padding-bottom:1rem}.sm\\:pr-4{padding-right:1rem}.sm\\:pt-3{padding-top:.75rem}.sm\\:text-left{text-align:left}.sm\\:text-\\[12px\\]{font-size:12px}.sm\\:text-base{font-size:16px;line-height:24px}.sm\\:text-sm{font-size:14px;line-height:20px}.sm\\:text-xs{font-size:12px;line-height:16px}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:p-6{padding:1.5rem}}@media(min-width:1024px){.lg\\:inline{display:inline}}.\\[\\&\\:\\:-webkit-scrollbar\\]\\:hidden::-webkit-scrollbar{display:none}', Nd = xi({
  component: _d,
  styles: kd,
  onHassChange: (e) => _.getState().setHass(e)
});
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", Nd);
} catch {
}
export {
  bi as HassErrorBoundary,
  Nd as OpenHVACPanel,
  Ar as PortalContext,
  gi as PortalProvider,
  wi as adoptStylesheet,
  vi as createAdoptedStylesheet,
  xi as createHassElement,
  fi as usePortalContainer
};
