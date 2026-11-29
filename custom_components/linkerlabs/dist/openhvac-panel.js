var R, Fa, re, yt, qe, Oa, je, Pa, Rt, kt, Ea, tt = Symbol.for("pv"), Ge = {}, Ke = [], Gr = /^m(i|n|o|s|text|space)$/, at = Array.isArray, rt = Ke.slice, ne = Object.assign;
function he(e) {
  e && e.parentNode && e.remove();
}
function ke(e, t, a) {
  var n, i, o, s = {}, l = arguments.length;
  for (o in t) o == "key" ? n = t[o] : o == "ref" && typeof e != "function" ? i = t[o] : s[o] = t[o];
  return l > 2 && (s.children = l > 3 ? rt.call(arguments, 2) : a), pe(e, s, n, i, null);
}
function Kr(e, t, a) {
  var n, i, o, s = ne({}, e.props), l = arguments.length;
  for (o in t) o == "key" ? n = t[o] : o == "ref" && typeof e.type != "function" ? i = t[o] : s[o] = t[o];
  return l > 2 && (s.children = l > 3 ? rt.call(arguments, 2) : a), pe(e.type, s, n !== void 0 ? n : e.key, i !== void 0 ? i : e.ref, null);
}
function pe(e, t, a, n, i) {
  var o = { type: e, props: t, key: a, ref: n, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: tt, __v: i || ++Fa, __i: -1, __u: 0 };
  return !i && R.vnode && R.vnode(o), o;
}
function Xr() {
  return { current: null };
}
function O(e) {
  return e.children;
}
function te(e, t) {
  this.props = e, this.context = t, this.__g = 0;
}
function oe(e, t) {
  if (t == null) return e.__ && oe(e.__, e.__i + 1);
  for (var a; t < e.__k.length; t++) if ((a = e.__k[t]) && a.__e) return a.__e;
  return typeof e.type != "function" || e.props.__P ? null : oe(e);
}
function Qr(e) {
  var t, a = e.__v, n = a.__e, i = [], o = [], s = e.__P;
  s && ((t = ne({ constructor: tt }, a)).__v = a.__v + 1, R.vnode && R.vnode(t), Dt(s, t, a, e.__n, s.namespaceURI, 32 & a.__u ? [n] : null, i, n || oe(a), 32 & a.__u, o), t.__v = a.__v, t.__.__k[t.__i] = t, Wa(i, t, o), a.__ = a.__e = null, t.__e != n && za(t));
}
function za(e) {
  if ((e = e.__) && e.__c && !e.props.__P) return e.__e = null, e.__k.some(function(t) {
    return t && (e.__e = t.__e);
  }), za(e);
}
function Nt(e) {
  (8 & e.__g || (e.__g |= 8, re.push(e), qe++)) && yt == R.debounceRendering || ((yt = R.debounceRendering) || queueMicrotask)(Ia);
}
function Ia() {
  try {
    for (var e, t = 1; re.length; ) re.length > t && re.sort(Oa), e = re.shift(), t = re.length, 8 & e.__g && Qr(e);
  } finally {
    (qe = re.length) && (yt || queueMicrotask)(Ia);
  }
}
function Ba(e, t, a, n, i, o, s, l, c, u, d) {
  var m, f, h, p, g, b, v = n.__k || Ke, w = t.length;
  for (c = Jr(a, t, v, c, w), m = 0; m < w; m++) (h = a.__k[m]) != null && (f = ~h.__i && v[h.__i] || Ge, h.__i = m, b = Dt(e, h, f, i, o, s, l, c, u, d), p = h.__e, (f.ref != h.ref || 8 & f.__u) && (f.ref && Ft(f.ref, null, h, f), h.ref && d.push(h.ref, h.__c || p, h)), g = g || p, 4 & h.__u ? (c = ja(h, c, e, !f.__v), f.__e && (f.__e = null)) : typeof h.type == "function" && b !== void 0 ? c = b : p && (c = p.nextSibling), h.__u &= -21);
  return a.__e = g, c;
}
function Jr(e, t, a, n, i) {
  var o, s, l, c, u, d, m, f, h, p = a.length, g = p, b = 0, v = 0, w = e.__k = Array(i);
  for (o = 0; o < i; o++) (s = t[o]) != null && typeof s != "boolean" && typeof s != "function" ? (typeof s != "object" || s.constructor === String ? s = w[o] = pe(null, s) : at(s) ? s = w[o] = pe(O, { children: s }) : s.constructor === tt && s.__b ? s = w[o] = pe(s.type, s.props, s.key, s.ref, s.__v) : w[o] = s, c = o + b, s.__ = e, s.__b = e.__b + 1, l = null, ~(u = s.__i = en(s, a, c, g)) && (g--, (l = a[u]) && (l.__u |= 2)), l && l.__v ? (s.__u |= 16, u == c - 1 ? b-- : u == c + 1 ? b++ : u != c && (u > c ? b-- : b++, v = 1)) : (~u || (i > p ? b-- : i < p && b++), typeof s.type != "function" && (s.__u |= 4))) : w[o] = null;
  if (v) {
    for (d = [], m = [], o = 0; o < i; o++) if ((s = w[o]) && 16 & s.__u) {
      for (b = 0, f = d.length; b < f; ) d[h = b + f >> 1] < s.__i ? b = h + 1 : f = h;
      d[b] = s.__i, m[o] = b + 1;
    }
    for (b = d.length; o--; ) m[o] && (m[o] == b ? b-- : w[o].__u |= 4);
  }
  if (g) for (o = 0; o < p; o++) !(l = a[o]) || 2 & l.__u || (l.__e == n && (n = oe(l)), Ot(l, l));
  return n;
}
function ja(e, t, a, n) {
  var i, o, s, l;
  if (typeof e.type == "function") {
    if (e.props.__P) return t;
    if (i = e.__k) for (o = 0; o < i.length; o++) i[o] && (i[o].__ = e, t = ja(i[o], t, a, !1));
    return t;
  }
  for (t && !t.parentNode && (t = oe(e)) && !t.parentNode && (t = null), s = e.__e, l = t; l && l.nodeType == 8; ) l = l.nextSibling;
  for (s != l && (!n && a.moveBefore && s.parentNode ? a.moveBefore(s, t) : a.insertBefore(s, t || null)), t = s; (t = t && t.nextSibling) && t.nodeType == 8 && !t.data.startsWith("$s"); ) ;
  return t;
}
function fe(e, t) {
  return t = t || [], e != null && typeof e != "boolean" && (at(e) ? e.some(function(a) {
    fe(a, t);
  }) : t.push(e)), t;
}
function en(e, t, a, n) {
  var i, o = e.key, s = e.type, l = t[a], c = l && !(2 & l.__u);
  if (l === null && o == null || c && o == l.key && s == l.type) return a;
  if (n > (c ? 1 : 0)) {
    for (i = a - 1; i >= 0; i--) if ((l = t[i]) && !(2 & l.__u) && o == l.key && s == l.type) return i;
    for (i = a + 1; i < t.length; i++) if ((l = t[i]) && !(2 & l.__u) && o == l.key && s == l.type) return i;
  }
  return -1;
}
function ta(e, t, a) {
  a == null && (a = ""), t[0] == "-" ? e.setProperty(t, a) : e[t] = a;
}
function ze(e, t, a, n, i) {
  var o, s;
  if (t == "style") if (typeof a == "string") e.style.cssText = a;
  else {
    if (typeof n == "string" && (e.style.cssText = n = ""), n) for (t in n) a && t in a || ta(e.style, t);
    if (a) for (t in a) n && a[t] == n[t] || ta(e.style, t, a[t]);
  }
  else if (t[0] == "o" && t[1] == "n") typeof a != "function" && (a = null), typeof n != "function" && (n = null), (e.__e || (e.__e = {}))[t] = a, a && n || (s = kt[t] || (kt[t] = tn(t)), (e.__a || (e.__a = {}))[t] = Rt, o = t != (t = t.replace(Pa, "$1")), (t = t.slice(2))[0] < "a" && (t = t.toLowerCase()), a ? e.addEventListener(t, s, o) : e.removeEventListener(t, s, o));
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
function tn(e) {
  return function(t) {
    var a = this.__e;
    if (a) {
      if (a = a[e], t[je] == null) t[je] = Rt++;
      else if (t[je] < this.__a[e]) return;
      return a(R.event ? R.event(t) : t);
    }
  };
}
function Dt(e, t, a, n, i, o, s, l, c, u) {
  var d, m, f, h, p, g, b, v, w, x, L, V, y, $, E, G, A, P, N = t.type;
  if (t.constructor !== tt) return null;
  128 & a.__u && (c = 32 & a.__u, d = a.__c.__z) && (t.__u |= c, m = o = [], d.nodeType == 8 ? l = Ue(d, o) : o.push(d), l = o[0] || l), (d = R.__b) && d(t);
  e: if (typeof N == "function") {
    f = s.length;
    try {
      if (v = t.props, w = (d = N.prototype) && d.render, x = (d = N.contextType) && n[d.__c], L = d ? x ? x.props.value : d.__ : n, (h = a.__c) ? (t.__c = h, 2 & h.__g && (h.__g |= 1)) : (w ? t.__c = h = new N(v, L) : (t.__c = h = new te(v, L), h.constructor = N, h.render = rn), x && x.sub(h), h.state || (h.state = {}), h.__n = n, h.__g |= 8, h.__h = [], h.__k = []), w && (h.__s || (h.__s = h.state), N.getDerivedStateFromProps && (h.__s == h.state && (h.__s = ne({}, h.__s)), ne(h.__s, N.getDerivedStateFromProps(v, h.__s)))), p = h.props, g = h.state, h.__v = t, a.__c) {
        if (v !== p && w && !N.getDerivedStateFromProps && h.componentWillReceiveProps && h.componentWillReceiveProps(v, L), t.__v == a.__v && !(8 & h.__g) || !(4 & h.__g) && h.shouldComponentUpdate && h.shouldComponentUpdate(v, h.__s, L) === !1) {
          t.__v != a.__v && (h.props = v, h.state = h.__s, h.__g &= -9), t.__e = a.__e, t.__k = a.__k, t.__k.some(function(M) {
            M && (M.__ = t);
          }), Ke.push.apply(h.__h, h.__k), h.__k = [], h.__h.length && s.push(h), l = oe(a);
          break e;
        }
        h.componentWillUpdate && h.componentWillUpdate(v, h.__s, L), w && h.componentDidUpdate && h.__h.push(function() {
          h.componentDidUpdate(p, g, b);
        });
      } else w && !N.getDerivedStateFromProps && h.componentWillMount && h.componentWillMount(), w && h.componentDidMount && h.__h.push(h.componentDidMount);
      h.context = L, h.props = v, h.__P = e, h.__g &= -5, V = R.__r, y = w ? 25 : 0;
      do
        h.__g &= -9, V && V(t), d = h.render(h.props, h.state = h.__s, h.context);
      while (8 & h.__g && ++y < 25);
      w && (Ke.push.apply(h.__h, h.__k), h.__k = []), h.state = h.__s, h.getChildContext && (n = ne({}, n, h.getChildContext())), w && a.__c && h.getSnapshotBeforeUpdate && (b = h.getSnapshotBeforeUpdate(p, g)), $ = d && d.type === O && d.key == null ? d.props.children : d, v.__P && (d = l, i = (e = v.__P).namespaceURI, c = o = null, a.props && a.props.__P != e && (a.__k.some(function(M) {
        M && Ot(M, M);
      }), a.__k = null), l = a.__k ? oe(a, 0) : null), l = Ba(e, at($) ? $ : [$], t, a, n, i, o, s, l, c, u), v.__P && (t.__e = null, l = d), t.__u &= -161, m && m.some(he), h.__h.length && s.push(h), 1 & h.__g && (h.__g &= -4);
    } catch (M) {
      if (s.length = f, t.__v = null, c || o) if (M && M.then) {
        if (t.__u |= 128 | c, o) {
          for (~(A = o.indexOf(l || void 0)) || (A = o.length); (P = o[A - 1]) && P.nodeType == 8; ) A--;
          for (; A < o.length; A++) if (P = o[A]) if (o[A] = null, E) {
            if (P == G) break;
          } else {
            if (P.nodeType != 8) break;
            P.data.startsWith("$s") && (G = Ue(E = P));
          }
        }
        if (!E) {
          for (; l && l.nodeType == 8 && l.nextSibling; ) l = l.nextSibling;
          E = l;
        }
        (d = Ue(E = t.__c.__z || (t.__c.__z = E))) ? (t.__e = E, l = d) : t.__e = l, l = l && l.nextSibling;
      } else o && o.some(he);
      else t.__e = a.__e;
      t.__k || (t.__k = a.__k || []), M && M.then || Ua(t), R.__e(M, t, a);
    }
  } else l = t.__e = an(a.__e, t, a, n, i, o, s, c, u, e);
  return (d = R.diffed) && d(t), l;
}
function Ue(e, t) {
  if (e && e.nodeType == 8 && e.data.startsWith("$s")) for (var a = 1; e = e.nextSibling; ) {
    if (e.nodeType == 8) {
      if (e.data.startsWith("$s")) a++;
      else if (e.data.startsWith("/$s") && !--a) return e;
    }
    t && t.push(e);
  }
}
function Ua(e) {
  e && (e.__c && (e.__c.__g |= 4), e.__k && e.__k.some(Ua));
}
function Wa(e, t, a) {
  for (var n = 0; n < a.length; ) Ft(a[n++], a[n++], a[n++]);
  R.__c && R.__c(t, e), e.some(function(i) {
    try {
      e = i.__h, i.__h = [], e.some(function(o) {
        o.call(i);
      });
    } catch (o) {
      R.__e(o, i.__v);
    }
  });
}
function an(e, t, a, n, i, o, s, l, c, u) {
  var d, m, f, h, p, g, b, v, w = a.props || Ge, x = t.props, L = t.type;
  if (L == "svg" ? i = "http://www.w3.org/2000/svg" : L == "math" ? i = "http://www.w3.org/1998/Math/MathML" : i || (i = "http://www.w3.org/1999/xhtml"), o) {
    for (d = 0; d < o.length; d++) if ((p = o[d]) && (L ? p.localName == L : p.nodeType == 3)) {
      e = p, o[d] = null;
      break;
    }
  }
  if (!e) {
    if (v = u.ownerDocument || document, !L) return v.createTextNode(x);
    e = v.createElementNS(i, L, x.is ? x : u), l && (R.__m && R.__m(t, o), l = !1), o = null;
  }
  if (L) {
    if (u = L == "template" && e.content || e, o = L == "textarea" && x.defaultValue != null ? null : o && rt.call(u.childNodes), !l && o) for (w = {}, d = 0; d < e.attributes.length; d++) w[(p = e.attributes[d]).name] = p.value;
    for (d in w) p = w[d], d == "dangerouslySetInnerHTML" ? f = p : d == "children" || d in x || d == "value" && "defaultValue" in x || d == "checked" && "defaultChecked" in x || ze(e, d, null, p, i);
    for (d in x) p = x[d], d == "children" ? h = p : d == "dangerouslySetInnerHTML" ? m = p : d == "value" ? g = p : d == "checked" ? b = p : l && typeof p != "function" || w[d] === p || ze(e, d, p, w[d], i);
    m ? (l || f && (m.__html == f.__html || m.__html == e.innerHTML) || (e.innerHTML = m.__html), t.__k = []) : (f && (e.textContent = ""), (L == "foreignObject" || i == "http://www.w3.org/1998/Math/MathML" && Gr.test(L)) && (i = "http://www.w3.org/1999/xhtml"), Ba(u, at(h) ? h : [h], t, a, n, i, o, s, o ? o[0] : a.__k && oe(a, 0), l, c), o && o.some(he)), l && L != "textarea" || (d = "value", L == "progress" && g == null ? e.removeAttribute(d) : g == null || g === e[d] && (L != "progress" || g) || ze(e, d, g, w[d], i), d = "checked", b != null && b != e[d] && ze(e, d, b, w[d], i));
  } else w === x || l && e.data == x || (e.data = x);
  return e;
}
function Ft(e, t, a, n) {
  try {
    typeof e == "function" ? t ? t.__x = e(t) || 1 : n && (n = n.__c || n.__e) && (t = n.__x) && (n.__x = null, typeof t == "function" ? t() : e(null)) : e.current = t;
  } catch (i) {
    R.__e(i, a);
  }
}
function Ot(e, t, a) {
  var n, i, o, s;
  if (R.unmount && R.unmount(e), !(n = e.ref) || n.current && n.current != e.__e || Ft(n, null, t, e), n = e.__c) {
    if (n.componentWillUnmount) try {
      n.componentWillUnmount();
    } catch (l) {
      R.__e(l, t);
    }
    n.__P = n.__n = null;
  }
  if (n = e.__k) for (s = 0; s < n.length; s++) n[s] && Ot(n[s], t, typeof e.type != "function" || a && !e.props.__P);
  !a && (n = e.__c) && (n = n.__z) && (i = Ue(n, o = [])) && (n == e.__e && o.some(he), he(i), he(n)), a || he(e.__e), e.__e = e.__c = e.__ = null;
}
function rn(e, t, a) {
  return this.constructor(e, a);
}
function Pt(e, t) {
  var a, n, i, o;
  R.__ && R.__(e, t), t.nodeType == 9 && (t = t.documentElement), n = (a = e && 32 & e.__u) ? null : t.__k, t.__k = pe(O, { children: [e] }), i = [], o = [], Dt(t, t.__k, n || Ge, Ge, t.namespaceURI, n ? null : t.firstChild ? rt.call(t.childNodes) : null, i, n ? n.__e : t.firstChild, a, o), Wa(i, t.__k, o), t.__k.props.children = null;
}
function nn(e, t) {
  e && typeof e == "object" && (e.__u |= 32), Pt(e, t);
}
function Et(e) {
  function t(a) {
    var n, i;
    return this.getChildContext || (n = /* @__PURE__ */ new Set(), (i = {})[t.__c] = this, this.getChildContext = function() {
      return i;
    }, this.shouldComponentUpdate = function(o) {
      this.props.value != o.value && n.forEach(function(s) {
        s.__g |= 4, Nt(s);
      });
    }, this.sub = function(o) {
      n.add(o);
      var s = o.componentWillUnmount;
      o.componentWillUnmount = function() {
        n.delete(o), s && s.call(o);
      };
    }), a.children;
  }
  return t.__c = "__cC" + Ea++, t.__ = e, t.Provider = (t.Consumer = function(a, n) {
    return a.children(n);
  }).contextType = t, t;
}
function on(e) {
  return e.children;
}
function sn(e, t) {
  return pe(on, { __P: t, children: e });
}
R = { __e: function(e, t, a, n) {
  for (var i, o, s; t = t.__; ) if ((i = t.__c) && !(1 & i.__g)) {
    i.__g |= 4;
    try {
      if ((s = (o = i.constructor) && o.getDerivedStateFromError) && i.setState(o.getDerivedStateFromError(e)), i.componentDidCatch && (i.componentDidCatch(e, n || {}), s = 1), s && 8 & i.__g) return void (i.__g |= 2);
    } catch (l) {
      e = l;
    }
  }
  throw qe = 0, e;
} }, Fa = 0, te.prototype.setState = function(e, t) {
  var a = this.__s;
  a && a != this.state || (a = this.__s = ne({}, this.state)), typeof e == "function" && (e = e(ne({}, a), this.props)), e && (ne(a, e), this.__v && (t && this.__k.push(t), Nt(this)));
}, te.prototype.forceUpdate = function(e) {
  this.__v && (this.__g |= 4, e && this.__h.push(e), Nt(this));
}, te.prototype.render = O, re = [], qe = 0, Oa = function(e, t) {
  return e.__v.__b - t.__v.__b;
}, je = Symbol(), Pa = /(PointerCapture)$|Capture$/i, Rt = 0, kt = {}, Ea = 0;
var ln = Symbol.for("pv"), cn = 0;
function r(e, t, a, n, i, o) {
  t || (t = {});
  var s, l, c = t;
  if ("ref" in c && typeof e != "function") for (l in c = {}, t) l == "ref" ? s = t[l] : c[l] = t[l];
  var u = { type: e, props: c, key: a, ref: s, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: ln, __v: --cn, __i: -1, __u: 0 };
  return R.vnode && R.vnode(u), u;
}
var se, U, ht, aa, Ct = Object.is, Ne = 0, Za = [], Lt = [], j = R, ra = j.__b, na = j.__r, ia = j.diffed, oa = j.__c, sa = j.unmount, la = j.__;
function Le(e, t) {
  j.__h && j.__h(U, e, Ne || t), Ne = 0;
  var a = U.__H || (U.__H = { __: [], __h: [] });
  return e >= a.__.length && a.__.push({}), a.__[e];
}
function C(e) {
  return Ne = 1, zt(Ka, e);
}
function zt(e, t, a) {
  var n = Le(se++, 2);
  if (n.t = e, !n.__c && (n.__ = [a ? a(t) : Ka(void 0, t), function(o) {
    var s = (n.__N || n.__)[0], l = n.t(s, o);
    Ct(s, l) || (n.__N = [l, n.__[1]], n.__c.setState({}));
  }], n.__c = U, !U.__f)) {
    U.__f = !0;
    var i = U.shouldComponentUpdate;
    U.shouldComponentUpdate = function(o, s, l) {
      var c = this.__H;
      if (!c) return !0;
      var u = !1, d = this.props != o;
      if (c.__.some(function(f) {
        f.__N && (u = !0, Ct(f.__[0], f.__N[0]) || (d = !0));
      }), i) {
        var m = i.call(this, o, s, l);
        return u ? m || d : m;
      }
      return !u || d;
    };
  }
  return n.__;
}
function B(e, t) {
  var a = Le(se++, 3);
  !j.__s && It(a.__H, t) && (a.__P = !0, a.__ = e, a.u = t, U.__H.__h.push(a));
}
function Ae(e, t) {
  var a = Le(se++, 4);
  !j.__s && It(a.__H, t) && (a.__P = !1, a.__ = e, a.u = t, U.__h.push(a));
}
function q(e) {
  return Ne = 5, X(function() {
    return { current: e };
  }, []);
}
function Ya(e, t, a) {
  Ne = 6, Ae(function() {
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
function X(e, t) {
  var a = Le(se++, 7);
  return It(a.__H, t) && (a.__ = e(), a.__H = t), a.__;
}
function K(e, t) {
  return Ne = 8, X(function() {
    return e;
  }, t);
}
function $e(e) {
  var t = U.context[e.__c], a = Le(se++, 9);
  return a.c = e, t ? (a.__ == null && (a.__ = !0, t.sub(U)), t.props.value) : e.__;
}
function qa(e, t) {
  j.useDebugValue && j.useDebugValue(t ? t(e) : e);
}
function Ga() {
  var e = Le(se++, 11);
  if (!e.__) {
    for (var t = U.__v; !t.__m && t.__; ) t = t.__;
    var a = t.__m || (t.__m = [0, 0]);
    e.__ = "P" + a[0] + "-" + a[1]++;
  }
  return e.__;
}
function dn() {
  var e;
  do {
    for (; e = Lt.shift(); ) try {
      Me(e);
    } catch (a) {
      j.__e(a, { __: (e = e.__P) && e.__v });
    }
    for (; e = Za.shift(); ) {
      var t = e.__H;
      if (e.__P && t) try {
        t.__h.some(Me), t.__h.some(At), t.__h = [];
      } catch (a) {
        t.__h = [], j.__e(a, e.__v);
      }
    }
  } while (Lt.length);
}
j.__b = function(e) {
  U = null, ra && ra(e);
}, j.__ = function(e, t) {
  e && t.__k && t.__k.__m && (e.__m = t.__k.__m), la && la(e, t);
}, j.__r = function(e) {
  na && na(e), se = 0;
  var t = (U = e.__c).__H;
  t && (ht == U ? U.__h = [] : (t.__h.some(Me), t.__h.some(At), se = 0), t.__h = [], t.__.some(function(a) {
    a.__N && (a.__ = a.__N), a.u = a.__N = void 0;
  })), ht = U;
}, j.diffed = function(e) {
  ia && ia(e);
  var t = e.__c;
  t && t.__H && (t.__H.__h.length && da(Za.push(t)), t.__H.__.some(function(a) {
    a.u && (a.__H = a.u);
  })), ht = U = null;
}, j.__c = function(e, t) {
  t.some(function(a) {
    try {
      a.__h.some(Me), a.__h = a.__h.filter(function(n) {
        return !n.__ || At(n);
      });
    } catch (n) {
      a.__h = [function() {
        throw n;
      }];
    }
  }), oa && oa(e, t);
}, j.unmount = function(e) {
  sa && sa(e);
  var t, a, n = e.__c;
  n && n.__H && (n.__H.__.some(function(i) {
    try {
      if (i.__P && i.__c) {
        if (a === void 0) {
          for (a = e.__; a && (!a.__c || !a.__c.__P); ) a = a.__;
          a = a && a.__c;
        }
        i.__P = a, da(Lt.push(i));
      } else Me(i);
    } catch (o) {
      t = o;
    }
  }), n.__H = void 0, t && j.__e(t, n.__v));
};
var ca = typeof requestAnimationFrame == "function";
function un(e) {
  var t, a = function() {
    clearTimeout(n), ca && cancelAnimationFrame(t), setTimeout(e);
  }, n = setTimeout(a, 35);
  ca && (t = requestAnimationFrame(a));
}
function da(e) {
  e != 1 && aa == j.requestAnimationFrame || ((aa = j.requestAnimationFrame) || un)(dn);
}
function Me(e) {
  var t = U, a = e.__c;
  typeof a == "function" && (e.__c = void 0, a()), U = t;
}
function At(e) {
  var t = U;
  e.__c = e.__(), U = t;
}
function It(e, t) {
  return !e || e.length != t.length || t.some(function(a, n) {
    return !Ct(a, e[n]);
  });
}
function Ka(e, t) {
  return typeof t == "function" ? t(e) : t;
}
var ua = function(e, t, a) {
  return e == null ? null : fe(fe(e).map(t.bind(a)));
}, hn = { map: ua, forEach: ua, count: function(e) {
  return e ? fe(e).length : 0;
}, only: function(e) {
  var t = fe(e);
  if (t.length != 1) throw "Children.only";
  return t[0];
}, toArray: fe }, Xe = Object.assign;
function St(e, t) {
  for (var a in e) if (a != "__source" && e[a] !== t[a]) return !0;
  for (var n in t) if (n != "__source" && !(n in e)) return !0;
  return !1;
}
var mn = /^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;
function pn() {
  function e(t, a) {
    this.props = t, this.context = a;
  }
  return (e.prototype = new te()).isPureReactComponent = !0, e.prototype.shouldComponentUpdate = function(t, a) {
    return St(this.props, t) || St(this.state, a);
  }, e;
}
var fn = /* @__PURE__ */ pn(), gn = Symbol.for("react.forward_ref");
function ae(e) {
  function t(a) {
    var n = Xe({}, a);
    return delete n.ref, e(n, a.ref || null);
  }
  return t.$$typeof = gn, t.render = e, t.prototype.isReactComponent = !0, t.displayName = "ForwardRef(" + (e.displayName || e.name) + ")", t;
}
function Xa(e) {
  e();
}
function Qa(e) {
  return e;
}
function Ja() {
  return [!1, Xa];
}
var er = Ae;
function bn(e) {
  var t = q(e);
  return t.current = e, function() {
    return t.current.apply(void 0, arguments);
  };
}
function vn(e, t) {
  function a(i) {
    var o = this.props.ref;
    return o != i.ref && o && (typeof o == "function" ? o(null) : o.current = null), t ? !t(this.props, i) || o != i.ref : St(this.props, i);
  }
  function n(i) {
    return this.shouldComponentUpdate = a, ke(e, i);
  }
  return n.displayName = "Memo(" + (e.displayName || e.name) + ")", n.prototype.isReactComponent = !0, n.type = e, n;
}
function tr(e, t) {
  var a = sn(e, t);
  return a.containerInfo = t, a;
}
var ye, We, ha, ar = Symbol.for("react.element"), wn = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, xn = /[A-Z0-9]/g, _n = typeof document < "u", rr = /* @__PURE__ */ ir(function(e, t, a) {
  var n = R.__s || We ? (a || t)() : t(), i = C({ t: { __: n, u: t } }), o = i[0].t, s = i[1];
  return Ae(function() {
    o.__ = n, o.u = t, mt(o) && s({ t: o });
  }, [e, n, t]), B(function() {
    return mt(o) && s({ t: o }), e(function() {
      mt(o) && s({ t: o });
    });
  }, [e]), n;
});
function mt(e) {
  try {
    return !Object.is(e.__, e.u());
  } catch {
    return !0;
  }
}
var yn = function(e) {
  return /fil|che|rad/.test(e);
};
function nr(e, t, a) {
  return t.__k == null && (t.textContent = ""), Pt(e, t), typeof a == "function" && a(), e ? e.__c : null;
}
function kn(e, t, a) {
  return nn(e, t), typeof a == "function" && a(), e ? e.__c : null;
}
te.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
  Object.defineProperty(te.prototype, e, { configurable: !0, get: function() {
    return this["UNSAFE_" + e];
  }, set: function(t) {
    Object.defineProperty(this, e, { configurable: !0, writable: !0, value: t });
  } });
});
var ma = R.event;
R.event = function(e) {
  return ma && (e = ma(e)), e.persist = function() {
  }, e.isPropagationStopped = function() {
    return this.cancelBubble;
  }, e.isDefaultPrevented = function() {
    return this.defaultPrevented;
  }, e.nativeEvent = e;
};
var Nn = { configurable: !0, get: function() {
  return this.class;
} }, pa = R.vnode;
function ir(e) {
  if (!ha) {
    ha = !0;
    var t = R.__r;
    R.__r = function(n) {
      t && t(n), 32 & n.__u && (We = n), ye = n.__c;
    };
    var a = R.diffed;
    R.diffed = function(n) {
      a && a(n), ye = null, We == n && (We = null);
    };
  }
  return e;
}
R.vnode = function(e) {
  if (typeof e.type == "string") (function(n) {
    var i = n.props, o = n.type, s = {}, l = o.indexOf("-") == -1;
    for (var c in i) {
      var u = i[c];
      if (!(c == "value" && "defaultValue" in i && u == null || _n && c == "children" && o == "noscript" || c == "class" || c == "className")) {
        if (c == "style" && u && u.constructor == Object) {
          var d = void 0;
          for (var m in u) typeof u[m] != "number" || mn.test(m) || (d || (d = u = Xe({}, u)), u[m] += "px");
        } else if (c == "defaultValue" && "value" in i && i.value == null) c = "value";
        else if (c == "download" && u === !0) u = "";
        else if (c == "translate" && u === "no") u = !1;
        else if (c[0] == "o" && c[1] == "n") {
          var f = c.toLowerCase();
          f == "ondoubleclick" ? c = "ondblclick" : f != "onchange" || o != "input" && o != "textarea" || yn(i.type) ? f == "onfocus" ? c = "onfocusin" : f == "onblur" && (c = "onfocusout") : f = c = "oninput", f == "oninput" && s[c = f] && (c = "oninputCapture");
        } else l && wn.test(c) ? c = c.replace(xn, "-$&").toLowerCase() : u === null && (u = void 0);
        s[c] = u;
      }
    }
    if (o == "select") {
      var h = s.defaultValue != null ? s.defaultValue : s.multiple && Array.isArray(s.value) ? s.value : null;
      h != null && (s.value = fe(i.children).forEach(function(p) {
        p.props.selected = s.multiple ? h.indexOf(p.props.value) != -1 : h == p.props.value;
      }));
    }
    i.class && !i.className ? (s.class = i.class, Object.defineProperty(s, "className", Nn)) : i.className && (s.class = s.className = i.className), n.props = s;
  })(e);
  else if (typeof e.type == "function" && ("ref" in e.props && "prototype" in e.type && e.type.prototype.render && (e.ref = e.props.ref, delete e.props.ref), e.type.defaultProps)) {
    var t = Xe({}, e.props);
    for (var a in e.type.defaultProps) t[a] === void 0 && (t[a] = e.type.defaultProps[a]);
    e.props = t;
  }
  e.ref && !("ref" in e.props) && Object.defineProperty(e.props, "ref", { value: e.ref, configurable: !0, writable: !0 }), e.$$typeof = ar, pa && pa(e);
};
var or = /* @__PURE__ */ ir(function(e) {
  if (e.then) {
    if (e.status == "fulfilled") return e.value;
    throw e.status == "rejected" ? e.reason : (e.status || (e.status = "pending", e.then(function(n) {
      e.status = "fulfilled", e.value = n;
    }, function(n) {
      e.status = "rejected", e.reason = n;
    })), e);
  }
  var t = e.__c, a = ye.__n[t];
  return a ? (ye[t] || (ye[t] = !0, a.sub(ye)), a.props.value) : e.__;
}), Cn = { ReactCurrentDispatcher: { current: { readContext: or, useCallback: K, useContext: $e, useDebugValue: qa, useDeferredValue: Qa, useEffect: B, useId: Ga, useImperativeHandle: Ya, useInsertionEffect: er, useLayoutEffect: Ae, useMemo: X, useReducer: zt, useRef: q, useState: C, useSyncExternalStore: rr, useTransition: Ja } } }, Ln = Symbol.for("pv");
function sr(e, t, a) {
  if (e) {
    var n = e.__c && e.__c.__H;
    n && (n.__.forEach(function(i) {
      i.__P != null && (typeof i.__c == "function" && i.__c(), i.__c = i.__H = void 0);
    }), n.__h = e.__c.__h = []), typeof e.type == "string" && (e.__u |= 8), (e = Xe({ constructor: Ln }, e)).__c != null && (e.__c.__P == a && (e.__c.__P = t), e.__c.__g |= 4, e.__c = e.ref = null), e.__k = e.__k && e.__k.map(function(i) {
      return sr(i, t, a);
    });
  }
  return e;
}
function lr(e, t, a) {
  return e && a && (e.__v = null, e.__k = e.__k && e.__k.map(function(n) {
    return lr(n, t, a);
  }), e.__c && e.__c.__P == t && (e.__e && a.appendChild(e.__e), e.__c.__g |= 4, e.__c.__P = a)), e;
}
function An() {
  function e() {
    this.__u = 0, this.i = null, this.__b = null;
  }
  return (function() {
    var t = R.__e;
    R.__e = function(n, i, o, s) {
      if (n && n.then) {
        for (var l, c = i; c = c.__; ) if ((l = c.__c) && l.__c) return o && !o.__c && (i.__c.__H = void 0), l.__c(n, i);
      }
      t(n, i, o, s);
    };
    var a = R.unmount;
    R.unmount = function(n) {
      var i = n.__c;
      i && i.__R && i.__R(), a && a(n);
    };
  })(), (e.prototype = new te()).__c = function(t, a) {
    var n = this, i = a.__c;
    this.i == null && (this.i = []), this.i.push(i);
    var o = !1, s = function() {
      !o && n.__P && (o = !0, i.__R = null, c());
    };
    i.__R = s;
    var l = i.__P;
    i.__P = null;
    var c = function() {
      if (!--n.__u) {
        if (n.state.__a) {
          var u = n.state.__a;
          n.__v.__k[0] = lr(u, u.__c.__P, u.__c.__O);
        }
        var d;
        for (n.setState({ __a: n.__b = null }); d = n.i.pop(); ) d.__P = l, d.forceUpdate();
      }
    };
    this.__u++ || 32 & a.__u || this.setState({ __a: this.__b = this.__v.__k[0] }), t.then(s, s);
  }, e.prototype.componentWillUnmount = function() {
    this.i = [], this.state.__a && (this.__v.__k[0] = this.state.__a);
  }, e.prototype.render = function(t, a) {
    if (this.__b) {
      if (this.__v.__k) {
        var n = document.createElement("div"), i = this.__v.__k[0].__c;
        this.__v.__k[0] = sr(this.__b, n, i.__O = i.__P);
      }
      this.__b = null;
    }
    return [ke(O, null, a.__a ? null : t.children), a.__a && ke(O, null, t.fallback)];
  }, e;
}
var Sn = /* @__PURE__ */ An();
function Hn(e) {
  var t, a, n, i = null;
  function o(s) {
    if (t || (t = e()).then(function(l) {
      l && (i = l.default || l), n = !0;
    }, function(l) {
      a = l, n = !0;
    }), a) throw a;
    if (!n) throw t;
    return i ? ke(i, s) : null;
  }
  return o.displayName = "Lazy", o;
}
function Tn(e) {
  return ke.bind(null, e);
}
function Qe(e) {
  return !!e && e.$$typeof === ar;
}
function Mn(e) {
  return Qe(e) && e.type == O;
}
function Vn(e) {
  return !!e && typeof e.displayName == "string" && e.displayName.indexOf("Memo(") == 0;
}
function $n(e) {
  return Qe(e) ? Kr.apply(null, arguments) : e;
}
function cr(e) {
  return !!e.__k && (Pt(null, e), !0);
}
function Rn(e) {
  return e && (e.__v && e.__v.__e || e.nodeType == 1 && e) || null;
}
var Dn = function(e, t) {
  var a, n = R.debounceRendering;
  R.debounceRendering = function(o) {
    a = o;
  };
  try {
    var i = e(t);
    return a && a(), i;
  } finally {
    R.debounceRendering = n;
  }
};
function Fn(e, t) {
  return e(t);
}
var Ze = { useState: C, useId: Ga, useReducer: zt, useEffect: B, useLayoutEffect: Ae, useInsertionEffect: er, useTransition: Ja, useDeferredValue: Qa, useSyncExternalStore: rr, useEffectEvent: bn, startTransition: Xa, useRef: q, useImperativeHandle: Ya, useMemo: X, useCallback: K, useContext: $e, use: or, useDebugValue: qa, version: "19.0.0", Children: hn, render: nr, hydrate: kn, unmountComponentAtNode: cr, createPortal: tr, createElement: ke, createContext: Et, createFactory: Tn, cloneElement: $n, createRef: Xr, Fragment: O, isValidElement: Qe, isElement: Qe, isFragment: Mn, isMemo: Vn, findDOMNode: Rn, Component: te, PureComponent: fn, memo: vn, forwardRef: ae, flushSync: Dn, unstable_batchedUpdates: Fn, StrictMode: O, Suspense: Sn, lazy: Hn, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: Cn };
function On(e) {
  return {
    // eslint-disable-next-line
    render: function(t) {
      nr(t, e);
    },
    // eslint-disable-next-line
    unmount: function() {
      cr(e);
    }
  };
}
const dr = Et(null);
function Pn() {
  return $e(dr) ?? void 0;
}
const En = ({ container: e, children: t }) => /* @__PURE__ */ r(dr.Provider, { value: e, children: t });
class zn extends te {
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
function In(e) {
  const t = new CSSStyleSheet();
  try {
    t.replaceSync(e);
  } catch (a) {
    console.warn("[HassBridge] Failed to construct CSSStyleSheet synchronously:", a);
  }
  return t;
}
function Bn(e, t, a) {
  if ("adoptedStyleSheets" in e && Array.isArray(e.adoptedStyleSheets))
    e.adoptedStyleSheets = [...e.adoptedStyleSheets, t];
  else {
    const n = document.createElement("style");
    n.textContent = a, e.appendChild(n);
  }
}
function jn(e) {
  const { component: t, styles: a, onHassChange: n, cardSize: i = 4, getStubConfig: o } = e, s = In(a);
  class l extends HTMLElement {
    constructor() {
      super(), this._shadowRoot = this.attachShadow({ mode: "open" }), Bn(this._shadowRoot, s, a), this._appContainer = document.createElement("div"), this._appContainer.className = "ha-react-app-root w-full min-h-full", this._portalContainer = document.createElement("div"), this._portalContainer.className = "ha-react-portal-root", this._shadowRoot.appendChild(this._appContainer), this._shadowRoot.appendChild(this._portalContainer);
    }
    // --- Home Assistant Card Lifecycle ---
    setConfig(u) {
      this._config = u, this._render();
    }
    getCardSize() {
      return typeof i == "function" && this._config ? i(this._config) : typeof i == "number" ? i : 4;
    }
    static getStubConfig(u, d) {
      return o ? o(u, d) : {};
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
      this._root || (this._root = On(this._appContainer)), this._syncTheme(), this._render();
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
        /* @__PURE__ */ r(zn, { name: d, children: /* @__PURE__ */ r(En, { container: this._portalContainer, children: /* @__PURE__ */ r(t, { ...u }) }) })
      );
    }
  }
  return l;
}
const fa = (e) => {
  let t;
  const a = /* @__PURE__ */ new Set(), n = (u, d) => {
    const m = typeof u == "function" ? u(t) : u;
    if (!Object.is(m, t)) {
      const f = t;
      t = d ?? (typeof m != "object" || m === null) ? m : Object.assign({}, t, m), a.forEach((h) => h(t, f));
    }
  }, i = () => t, l = { setState: n, getState: i, getInitialState: () => c, subscribe: (u) => (a.add(u), () => a.delete(u)) }, c = t = e(n, i, l);
  return l;
}, Un = ((e) => e ? fa(e) : fa), Wn = (e) => e;
function Zn(e, t = Wn) {
  const a = Ze.useSyncExternalStore(
    e.subscribe,
    Ze.useCallback(() => t(e.getState()), [e, t]),
    () => t(e.getInitialState())
  );
  return Ze.useDebugValue(a), a;
}
const ga = (e) => {
  const t = Un(e), a = (n) => Zn(t, n);
  return Object.assign(a, t), a;
}, Yn = ((e) => e ? ga(e) : ga);
function ur(e) {
  var t, a, n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var i = e.length;
    for (t = 0; t < i; t++) e[t] && (a = ur(e[t])) && (n && (n += " "), n += a);
  } else for (a in e) e[a] && (n && (n += " "), n += a);
  return n;
}
function hr() {
  for (var e, t, a = 0, n = "", i = arguments.length; a < i; a++) (e = arguments[a]) && (t = ur(e)) && (n && (n += " "), n += t);
  return n;
}
function _(...e) {
  return hr(e);
}
function mr(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown") return null;
  const t = typeof e == "number" ? Math.floor(e) : parseInt(String(e), 10);
  if (isNaN(t) || t < 0) return null;
  const a = Math.floor(t / 86400), n = Math.floor(t % 86400 / 3600), i = Math.floor(t % 3600 / 60), o = t % 60, s = [];
  return a > 0 && s.push(`${a}d`), (n > 0 || a > 0) && s.push(`${n}h`), (i > 0 || n > 0 || a > 0) && s.push(`${i}m`), s.push(`${o}s`), s.join(" ");
}
function pr(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { bars: 0, label: "", raw: null, color: "text-ha-muted" };
  const t = String(e), a = typeof e == "number" ? e : parseInt(t, 10);
  return isNaN(a) ? { bars: 0, label: "", raw: null, color: "text-ha-muted" } : a >= -60 ? { bars: 4, label: `${a} dBm (Excellent)`, raw: `${a} dBm`, color: "text-ok" } : a >= -70 ? { bars: 3, label: `${a} dBm (Good)`, raw: `${a} dBm`, color: "text-ok" } : a >= -80 ? { bars: 2, label: `${a} dBm (Fair)`, raw: `${a} dBm`, color: "text-warn" } : { bars: 1, label: `${a} dBm (Weak)`, raw: `${a} dBm`, color: "text-fault" };
}
function qn(e, t) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { status: "normal", label: "", volts: null, badgeClass: "text-ha-muted" };
  const a = typeof e == "number" ? e : parseFloat(String(e));
  return isNaN(a) ? { status: "normal", label: "", volts: null, badgeClass: "text-ha-muted" } : a >= 3.15 && a <= 3.45 ? { status: "normal", label: "OK", volts: a, badgeClass: "text-ok font-semibold" } : a >= 3 && a <= 3.6 ? { status: "warning", label: "Fault", volts: a, badgeClass: "text-fault font-bold" } : a < 1 ? { status: "warning", label: "Bench", volts: a, badgeClass: "text-warn" } : { status: "critical", label: "Fault", volts: a, badgeClass: "text-fault font-bold" };
}
function Re(e, t, a = {}) {
  const { withRelative: n = !1, withDatePrefix: i = !1, fallback: o = null } = a;
  if (!e) return o;
  try {
    const s = new Date(e);
    if (isNaN(s.getTime())) return o || e;
    const l = t?.locale, c = l?.time_zone || t?.config?.time_zone || void 0, u = l?.language || void 0, d = l?.time_format, m = {
      timeZone: c,
      hour: d === "12" ? "numeric" : "2-digit",
      minute: "2-digit",
      second: "2-digit"
    };
    d === "12" ? m.hour12 = !0 : d === "24" && (m.hourCycle = "h23");
    const h = new Intl.DateTimeFormat(u, m).format(s), p = Date.now() - s.getTime(), g = Math.max(0, Math.floor(p / 1e3));
    let b = "";
    g < 60 ? b = "just now" : g < 3600 ? b = `${Math.floor(g / 60)}m ago` : g < 86400 ? b = `${Math.floor(g / 3600)}h ago` : b = `${Math.floor(g / 86400)}d ago`;
    let v = "";
    if (i) {
      const x = new Intl.DateTimeFormat(u, {
        timeZone: c,
        year: "numeric",
        month: "numeric",
        day: "numeric"
      }), L = x.format(s), V = x.format(/* @__PURE__ */ new Date());
      if (L === V)
        v = "Today at ";
      else {
        const y = new Date(Date.now() - 864e5), $ = x.format(y);
        L === $ ? v = "Yesterday at " : v = `${new Intl.DateTimeFormat(u, {
          timeZone: c,
          month: "short",
          day: "numeric"
        }).format(s)}, `;
      }
    }
    const w = `${v}${h}`;
    return n ? `${w} (${b})` : w;
  } catch {
    return o || e;
  }
}
function Gn(e) {
  if (e === 0) return "0 Bytes";
  const t = 1024, a = ["Bytes", "KB", "MB"], n = Math.floor(Math.log(e) / Math.log(t));
  return `${parseFloat((e / Math.pow(t, n)).toFixed(2))} ${a[n]}`;
}
function Bt(e) {
  if (e == null) return;
  let t = String(e).trim();
  if (!t || t === "unknown" || t === "None" || t === "—" || t === "null" || t === "undefined")
    return;
  const a = /-dirty$/i.test(t);
  t = t.replace(/-dirty$/i, ""), t.includes("@") && (t = t.split("@").pop() || t);
  const n = t.match(/-g([0-9a-fA-F]{7,40})/);
  if (n) {
    const o = n[1].slice(0, 7).toLowerCase();
    return a ? `${o}-dirty` : o;
  }
  /^g[0-9a-fA-F]{7,}$/i.test(t) && (t = t.slice(1));
  const i = t.match(/^[0-9a-fA-F]{7,}/);
  if (i) {
    const o = i[0].slice(0, 7).toLowerCase();
    return a ? `${o}-dirty` : o;
  }
  if (/^[0-9a-fA-F]{4,7}$/.test(t)) {
    const o = t.toLowerCase();
    return a ? `${o}-dirty` : o;
  }
}
function Kn(e, t) {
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
      const o = i < 1e11 ? i * 1e3 : i;
      try {
        a = new Date(o).toISOString();
      } catch {
        a = e;
      }
    } else
      a = e;
  }
  if (!a) return null;
  const n = Re(a, t, {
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
function Xn(e) {
  const t = mr(e);
  if (!t) return null;
  const a = t.split(" ");
  return a.length === 1 ? t : a.filter((n) => !n.endsWith("s")).slice(0, 2).join(" ");
}
function Ht(e) {
  if (e == null || e === "") return null;
  const t = typeof e == "number" ? e : parseFloat(String(e));
  return Number.isFinite(t) ? t : null;
}
function Tt(e, t) {
  if (e instanceof Error && e.message) return e.message;
  if (typeof e == "object" && e !== null && "message" in e) {
    const a = e.message;
    if (typeof a == "string" && a) return a;
  }
  return t;
}
function fr(e) {
  if (typeof e == "object" && e !== null && "code" in e) {
    const t = e.code;
    if (typeof t == "string") return t;
  }
}
function pt(e, t, a) {
  return e.node_id === t || !!(a && e.entry_id === a) || !!(e.clean_mac && t && t.includes(e.clean_mac));
}
function Qn(e, t) {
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
      const { node_id: a, entry_id: n, in_progress: i, progress: o, status: s, state: l, flash_status: c, ac_response: u } = t.data, d = i === !1 || l === "completed" || l === "failed";
      return {
        fleetNodes: e.fleetNodes.map(
          (m) => pt(m, a, n) ? {
            ...m,
            ota_in_progress: !d && !!i,
            ota_state: l || m.ota_state,
            ota_progress: o,
            status_message: s,
            // flash_status is STRICTLY event-driven from the backend, never inferred here.
            flash_status: c ?? m.flash_status,
            ac_response: u !== void 0 ? u : m.ac_response
          } : m
        )
      };
    }
    case "action_progress": {
      const { node_id: a, entry_id: n, in_progress: i, progress: o, status: s, state: l } = t.data, c = i === !1 || l === "completed" || l === "failed";
      return {
        fleetNodes: e.fleetNodes.map(
          (u) => pt(u, a, n) ? {
            ...u,
            action_in_progress: !c && !!i,
            action_state: l || u.action_state,
            action_progress: typeof o == "number" ? o : u.action_progress,
            status_message: s
          } : u
        )
      };
    }
    case "node_status": {
      const { node_id: a, entry_id: n, is_online: i } = t.data;
      return {
        fleetNodes: e.fleetNodes.map((o) => pt(o, a, n) ? { ...o, is_online: i } : o)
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
async function Y(e, t) {
  if (!e?.connection) return null;
  try {
    return await e.connection.sendMessagePromise(t);
  } catch (a) {
    return fr(a) === "unknown_command" ? console.debug(`WebSocket RPC endpoint [${t.type}] not registered on backend.`) : console.error(`WebSocket RPC failed [${t.type}]:`, a), null;
  }
}
const _e = /* @__PURE__ */ new Map(), Jn = (e, t) => ({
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
        (o) => {
          !o || !o.event || e((s) => Qn(s, o));
        },
        { type: "linkerlabs/fleet/subscribe" }
      );
    } catch (i) {
      return fr(i) === "unknown_command" ? (console.debug("LinkerLabs fleet subscription endpoint not registered; backend integration not yet active."), e({ isLoading: !1 }), () => {
      }) : (console.warn("WebSocket subscription fallback to polling:", i), await n(), () => {
      });
    }
  },
  fetchFleet: async (a = !1) => {
    const { hass: n } = t();
    if (!n) return;
    a || e({ isLoading: !0 });
    const i = await Y(n, {
      type: "linkerlabs/fleet/get_devices"
    });
    if (i) {
      const o = i.managed_nodes || [], s = i.unmanaged_candidates || [], l = i.summary || null;
      e((c) => ({
        fleetNodes: o,
        unmanagedCandidates: s,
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
        await Y(a, { type: "linkerlabs/fleet/refresh" }), await Y(a, { type: "linkerlabs/fleet/probe_node" }), await n(!0);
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
    const o = {
      type: "linkerlabs/fleet/probe_node"
    };
    a && (o.entry_id = a), await Y(n, o), await i(!0);
  },
  restartNode: async (a) => {
    const { hass: n } = t();
    return n ? (await Y(n, {
      type: "linkerlabs/fleet/restart_node",
      entry_id: a
    }))?.success ?? !1 : !1;
  },
  dismissFailure: async (a, n) => {
    const { hass: i } = t();
    return i ? (e((s) => ({
      fleetNodes: s.fleetNodes.map((l) => {
        if (l.entry_id !== a.entry_id) return l;
        const { [n]: c, ...u } = l.failures;
        return { ...l, failures: u };
      })
    })), (await Y(i, {
      type: "linkerlabs/fleet/dismiss_failure",
      entry_id: a.entry_id,
      process: n
    }))?.success ?? !1) : !1;
  },
  adoptCandidate: async (a, n) => {
    const { hass: i, fetchFleet: o } = t();
    if (!i) return "failed";
    const s = await Y(i, {
      type: "linkerlabs/fleet/adopt_node",
      candidate_id: a,
      ...n ? { area_id: n } : {}
    });
    return await o(!0), s?.outcome ?? "failed";
  },
  fetchActivity: async (a, n) => {
    const { hass: i } = t();
    return i ? (await Y(i, {
      type: "linkerlabs/fleet/get_activity",
      entry_id: a,
      limit: n?.limit ?? 150,
      ...n?.source ? { source: n.source } : {}
    }))?.entries ?? [] : [];
  },
  requestDiagnostics: async (a, n) => {
    const { minIntervalMs: i = 0, timeout: o = 4, subpath: s = "live" } = n || {}, l = t(), c = l.fleetNodes.find(
      (p) => p.entry_id === a || p.node_id === a
    ), u = c?.node_id || a, d = c?.entry_id || a, m = l.telemetryTimestamps[d] || l.telemetryTimestamps[u] || 0;
    if (i > 0 && Date.now() - m < i && c?.advanced_telemetry && Object.keys(c.advanced_telemetry).length > 0)
      return c.advanced_telemetry;
    const f = _e.get(d) || _e.get(u);
    if (f)
      return f;
    e((p) => ({
      isFetchingTelemetry: {
        ...p.isFetchingTelemetry,
        [d]: !0,
        [u]: !0
      }
    }));
    const h = (async () => {
      try {
        const { hass: p } = t(), g = new Promise((w, x) => {
          setTimeout(() => x(new Error("Telemetry request timeout")), (o + 2) * 1e3);
        }), b = Y(p, {
          type: "linkerlabs/node/request_diagnostics",
          entry_id: d,
          timeout: o,
          subpath: s
        }), v = await Promise.race([b, g]);
        if (v?.diagnostics) {
          const w = Date.now();
          return e((x) => ({
            telemetryTimestamps: {
              ...x.telemetryTimestamps,
              [d]: w,
              [u]: w
            },
            fleetNodes: x.fleetNodes.map(
              (L) => L.entry_id === d || L.node_id === u ? (
                // The reply is the node's complete telemetry state: replace, never merge over keys it left out.
                { ...L, advanced_telemetry: { ...v.diagnostics } }
              ) : L
            )
          })), v.diagnostics;
        }
        return null;
      } catch {
        return null;
      } finally {
        _e.delete(d), _e.delete(u), e((p) => ({
          isFetchingTelemetry: {
            ...p.isFetchingTelemetry,
            [d]: !1,
            [u]: !1
          }
        }));
      }
    })();
    return _e.set(d, h), _e.set(u, h), h;
  },
  setVerboseDebug: async (a, n) => {
    const { hass: i, fleetNodes: o } = t(), s = o.find(
      (u) => u.entry_id === a || u.node_id === a
    ), l = s?.node_id || a, c = s?.entry_id || a;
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
      const u = await Y(i, {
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
        await Y(n, {
          type: "linkerlabs/fleet/focus_node",
          node_id: a
        });
      } catch {
      }
  },
  saveNodeMetadata: async (a, n) => {
    const { hass: i } = t();
    return (await Y(i, {
      type: "linkerlabs/node/save_metadata",
      entry_id: a,
      ...n
    }))?.success ? (e((s) => ({
      fleetNodes: s.fleetNodes.map(
        (l) => l.entry_id === a || l.node_id === a ? { ...l, ...n } : l
      )
    })), !0) : !1;
  }
}), ei = "The firmware is still being verified. Give it a minute.";
function De(e) {
  return e.ota_in_progress || !!e.action_in_progress || e.recipe?.state === "applying" || e.recipe?.state === "awaiting_ac" || e.trial_active;
}
function jt(e) {
  return e.filter(
    (t) => t.update?.available === !0 && t.is_online !== !1 && !De(t)
  );
}
function Fe(e) {
  return k((t) => t.fleetNodes.find((a) => a.node_id === e));
}
const ti = (e, t) => ({
  submitting: {},
  errors: {},
  changelogCache: {},
  flashNode: async (a, n, i) => {
    const { hass: o, fetchFleet: s } = t();
    if (!o?.connection) return !1;
    e((l) => ({
      submitting: { ...l.submitting, [a.node_id]: !0 },
      errors: { ...l.errors, [a.node_id]: "" }
    }));
    try {
      return await o.connection.sendMessagePromise({
        type: "linkerlabs/fleet/flash_node",
        entry_id: a.entry_id,
        target_brand: n,
        target_version: i
      }), await s(!0), !0;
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
    const { hass: i, fetchFleet: o } = t(), s = await Y(i, {
      type: "linkerlabs/fleet/set_node_channel",
      entry_id: a.entry_id,
      channel: n
    });
    return await o(!0), !!s?.success;
  },
  rollbackNode: async (a) => {
    const { hass: n, fleetNodes: i, fetchFleet: o } = t(), s = i.find(
      (c) => c.node_id === a || c.entry_id === a
    );
    if (!s || !n) return !1;
    const l = await Y(n, {
      type: "linkerlabs/fleet/rollback_node",
      entry_id: s.entry_id
    });
    return l && l.success !== !1 ? (await o(!0), !0) : !1;
  },
  dismissRollbackAlert: async (a) => {
    const { hass: n, fleetNodes: i, fetchFleet: o } = t(), s = i.find(
      (c) => c.node_id === a || c.entry_id === a
    );
    if (!s || !n) return !1;
    e((c) => ({
      fleetNodes: c.fleetNodes.map(
        (u) => u.node_id === s.node_id ? {
          ...u,
          rollback_alert: {
            ...u.rollback_alert || { active: !1 },
            active: !1,
            dismissed_at: (/* @__PURE__ */ new Date()).toISOString()
          }
        } : u
      )
    }));
    const l = await Y(n, {
      type: "linkerlabs/fleet/dismiss_rollback_alert",
      entry_id: s.entry_id
    });
    return l && l.success !== !1 ? (await o(!0), !0) : !1;
  },
  cancelFlash: async (a) => {
    const { hass: n, fleetNodes: i, fetchFleet: o } = t(), s = i.find(
      (c) => c.node_id === a || c.entry_id === a
    );
    if (!s || !n) return !1;
    const l = await Y(n, {
      type: "linkerlabs/fleet/cancel_flash",
      entry_id: s.entry_id
    });
    return l && l.success !== !1 ? (await o(!0), !0) : !1;
  },
  updateAll: async () => {
    const { hass: a, fleetNodes: n, fetchFleet: i } = t(), o = jt(n), s = o.map((l) => l.node_id);
    if (!(!a || s.length === 0)) {
      e((l) => {
        const c = { ...l.submitting };
        for (const u of o) c[u.node_id] = !0;
        return { submitting: c };
      });
      try {
        await Y(a, { type: "linkerlabs/fleet/batch_flash", node_ids: s });
      } finally {
        e((l) => {
          const c = { ...l.submitting };
          for (const u of o) c[u.node_id] = !1;
          return { submitting: c };
        }), await i(!0);
      }
    }
  },
  getReleaseNotes: async (a, n) => {
    const { hass: i, changelogCache: o } = t(), s = a || "latest", l = n ? `${n}/${s}` : s;
    if (o[l])
      return o[l];
    const c = await Y(i, {
      type: "linkerlabs/fleet/get_release_notes",
      version: s,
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
    return "recipeId" in n ? i.recipe_id = n.recipeId : i.custom = n.custom, ft(t, i);
  },
  revertRecipe: async (a) => ft(t, { type: "linkerlabs/node/revert_recipe", entry_id: a.entry_id }),
  useDefaultRecipe: async (a) => ft(t, { type: "linkerlabs/node/use_default_recipe", entry_id: a.entry_id })
});
async function ft(e, t) {
  const { hass: a, fetchFleet: n } = e();
  if (!a?.connection) return "Not connected to Home Assistant";
  try {
    return await a.connection.sendMessagePromise(t), await n(!0), null;
  } catch (i) {
    return i?.message || String(i);
  }
}
const ai = (e, t) => ({
  subscribeTerminal: async (a, n, i, o) => {
    const { hass: s } = t();
    if (!s?.connection) return () => {
    };
    try {
      return await s.connection.subscribeMessage(
        (c) => {
          c?.type === "line" && c.line ? n(c.line) : c?.type === "history" && Array.isArray(c.history) ? i?.(c.history) : c?.type === "state" && c.state && o?.(c.state, c.detail);
        },
        {
          type: "linkerlabs/terminal/subscribe",
          entry_id: a
        }
      );
    } catch (l) {
      const c = l instanceof Error ? l.message : String(l);
      return o?.("error", c), () => {
      };
    }
  },
  sendTerminalData: async (a, n) => (await Y(t().hass, {
    type: "linkerlabs/terminal/send",
    entry_id: a,
    data: n
  }))?.success ?? !1
}), ri = (e, t) => ({
  expandedNodes: /* @__PURE__ */ new Set(),
  detailNodeId: null,
  requestedTab: null,
  searchQuery: "",
  activeModal: { type: null, node: null },
  setSearchQuery: (a) => e({ searchQuery: a }),
  toggleExpanded: (a) => {
    const { expandedNodes: n, fleetNodes: i, probeNode: o } = t(), s = new Set(n);
    if (s.has(a))
      s.delete(a);
    else {
      s.add(a);
      const l = i.find((c) => c.node_id === a);
      l?.is_online && o(l.entry_id);
    }
    e({ expandedNodes: s });
  },
  openDetail: (a, n) => {
    const { fleetNodes: i, probeNode: o } = t();
    if (a) {
      const s = i.find((l) => l.node_id === a);
      s?.is_online && o(s.entry_id);
    }
    e({ detailNodeId: a, requestedTab: a && n ? { nodeId: a, tab: n } : null });
  },
  showDetailTab: (a, n) => {
    const { expandedNodes: i, fleetNodes: o, probeNode: s } = t(), l = new Set(i);
    if (!l.has(a)) {
      l.add(a);
      const c = o.find((u) => u.node_id === a);
      c?.is_online && s(c.entry_id);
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
}), k = Yn((e, t, a) => ({
  hass: null,
  setHass: (n) => {
    e({ hass: n });
  },
  ...Jn(e, t),
  ...ti(e, t),
  ...ai(e, t),
  ...ri(e, t)
})), He = "Health check failed", ni = {
  reset_during_trial: "Reset before it was verified (power cut, crash or restart)",
  wifi_cannot_associate: "Could not join your Wi-Fi although the network is in range",
  ota_component_failed: `${He} (OTA component)`,
  scheduler_starvation: `${He} (scheduler starved)`,
  dram_starvation: `${He} (out of memory)`,
  dram_fragmentation: `${He} (memory fragmented)`,
  stack_headroom_low: `${He} (stack headroom too low)`,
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
}, ii = /* @__PURE__ */ new Set(["", "none", "unknown"]);
function oi(e) {
  const t = typeof e == "string" ? e.trim() : "";
  return ii.has(t.toLowerCase()) ? null : ni[t.toLowerCase()] ?? t;
}
const si = {
  probation_passed: "Passed its trial",
  ota_started: "Sealed when an update started",
  router_absent: "Sealed without Wi-Fi (router not visible)",
  credentials_changed: "Sealed without Wi-Fi (password seems to have changed)",
  setup_ap_ok: "Sealed after an update through the setup hotspot"
};
function gr(e) {
  const t = typeof e == "string" ? e.trim() : "";
  return t ? si[t] ?? t : null;
}
const li = {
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
function br(e) {
  const t = typeof e == "string" ? e.trim() : "";
  return t ? li[t] ?? { label: t } : null;
}
const ci = {
  auth: "while checking the update password",
  prepare: "while preparing to receive the file",
  write: "while writing the firmware",
  verify: "while checking the received firmware",
  finish: "while finishing the update"
}, di = {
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
function ui(e, t) {
  const a = typeof e == "string" ? e.trim() : "";
  if (!a) return null;
  const n = di[a] ?? a, i = typeof t == "string" ? ci[t.trim()] : void 0;
  return i ? `${n} It happened ${i}.` : n;
}
const ie = {
  ok: { label: "Working", tone: "ok" },
  update_available: { label: "Update ready", tone: "info" },
  updating: { label: "Updating", tone: "info" },
  verifying: { label: "Checking", tone: "info" },
  maintenance: { label: "Restarting", tone: "info" },
  identifying: { label: "Reading adapter", tone: "info" },
  not_configured: { label: "Needs setup", tone: "warn" },
  rolled_back: { label: "Update reverted", tone: "warn" },
  safe_recovery: { label: "Paused", tone: "warn" },
  fault: { label: "Problem", tone: "fault" },
  no_ac_response: { label: "AC not responding", tone: "fault" },
  offline: { label: "Offline", tone: "muted" }
}, Oe = {
  stable: "Stable",
  prerelease: "Early access"
}, gt = (e) => e ? `the ${e} port` : "the AC connector", Ut = {
  cable_disconnected: {
    title: "Cable unplugged",
    fix: ({ port: e }) => `Make sure the adapter is firmly plugged into ${gt(e)} on the indoor unit.`
  },
  bus_silent: {
    title: "Your AC isn't answering",
    fix: ({ port: e }) => `Check the adapter is in ${gt(e)}. If it is, the selected AC brand may not match your unit.`
  },
  polarity_reversed: {
    title: "Data lines are swapped",
    fix: ({ port: e }) => `Check the cable at ${gt(e)}. Some indoor unit models use inverted data lines: pick your model under Connection settings.`
  },
  power_fault: {
    title: "Power problem",
    fix: ({ params: e }) => e.supply_voltage != null ? `The adapter's supply dropped to ${e.supply_voltage} V. Check the cable and connector.` : "The adapter's supply voltage is out of range. Check the cable and connector."
  },
  rolled_back: {
    title: "The last update was reverted",
    fix: ({ params: e }) => {
      const t = oi(e.reason), a = e.attempted_version ? `Version ${e.attempted_version} didn't start correctly, so the adapter went back to its previous version.` : "The new version didn't start correctly, so the adapter went back to its previous version.";
      return t ? `${a} Reason: ${t}.` : a;
    }
  },
  safe_recovery: {
    title: "Communication paused after repeated errors",
    fix: () => "The adapter stopped talking to the AC to protect it and will retry by itself. If this keeps happening, reinstall the firmware."
  }
}, ue = [
  { key: "download", label: "Downloading", hint: "Getting the file and making sure it is intact.", states: ["preflight", "downloading", "verifying"] },
  { key: "install", label: "Installing", hint: "Sending the new version to the adapter.", states: ["flashing"] },
  { key: "restart", label: "Restarting", hint: "The adapter is restarting into the new version.", states: ["rebooting"] },
  { key: "check", label: "Checking", hint: "Trial run: the new version must stay stable, or the adapter switches back by itself.", states: ["verifying_slot"] },
  { key: "connect", label: "Connecting to your AC", hint: "Waiting for your AC to answer on the new version.", states: ["awaiting_ac"] }
];
function hi(e) {
  return e ? e === "completed" ? ue.length : ue.findIndex((t) => t.states.includes(e)) : -1;
}
function vr(e, t) {
  return e ? `${e.brand_name} · ${e.protocol_port}` : t;
}
const mi = { none: "N", even: "E", odd: "O" };
function Je(e) {
  const t = [];
  return e.baud && t.push(`${e.baud} baud`), e.parity && e.stop_bits ? t.push(`8${mi[e.parity]}${e.stop_bits}`) : e.parity ? t.push(`parity ${e.parity}`) : e.stop_bits && t.push(`${e.stop_bits} stop bit${e.stop_bits === 2 ? "s" : ""}`), t.length ? t.join(" · ") : null;
}
function Ce(e) {
  if (e.inv_rx === void 0 && e.inv_tx === void 0) return null;
  const t = [e.inv_rx && "RX", e.inv_tx && "TX"].filter(Boolean);
  return t.length === 0 ? "Normal lines" : `${t.join(" and ")} inverted`;
}
function ba(e) {
  return [Ce(e), Je(e)].filter(Boolean).join(" · ") || "No changes";
}
const pi = {
  needs_firmware: "Needs a firmware update",
  needs_format_support: "Needs firmware that can change the baud rate"
}, va = [
  { key: "send", label: "Sending settings", states: ["applying"] },
  { key: "check", label: "Checking your AC answers", states: ["awaiting_ac"] }
];
function nt(e) {
  const t = e?.active;
  return t ? t.source === "compiled" || !t.id ? "Standard" : t.id === "custom" ? "Custom" : e?.recipes.find((a) => a.id === t.id)?.name ?? t.id : null;
}
function wr(e) {
  const t = ie[e.health]?.label ?? ie.offline.label;
  if (e.health !== "no_ac_response" && e.health !== "fault") return t;
  const a = e.health_reasons?.[0];
  return a && Ut[a.code]?.title || t;
}
const fi = {
  restarting: "Restarting the adapter",
  rebooting: "Restarting the adapter",
  rolling_back: "Going back to the previous version",
  verifying: "Checking the adapter came back"
}, gi = {
  ota: "The update didn't finish",
  action: "The adapter didn't finish restarting",
  recipe: "The settings weren't applied"
}, wa = {
  offline: "The adapter can't be reached. Check that the indoor unit has power and the adapter is on your Wi-Fi.",
  connect_failed: "Couldn't connect to the adapter. Check that it's on your Wi-Fi, then try again.",
  connection_lost: "The connection to the adapter dropped. Check your Wi-Fi signal, then try again.",
  timeout: "The adapter stopped responding. Give it a minute (or switch its power off and on), then try again.",
  board_rejected: "The adapter refused the request. Try again; if it keeps happening, copy the support report.",
  checksum_mismatch: "The file didn't pass the adapter's integrity check. Choose it again, or download a fresh copy.",
  auth_failed: "The adapter refused the update password. Check the OTA password for this adapter.",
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
function bi(e) {
  return e.process !== "ota" || e.progress == null || e.progress <= 0 || e.progress >= 100 ? null : `It stopped at ${Math.round(e.progress)}%.`;
}
function Wt(e) {
  const t = wa[e.code] ?? wa.unknown, a = e.code === "board_ota_error" || e.code === "image_rejected" ? ui(e.reason, e.stage) : null, n = a ? `${a} ${t}` : t, i = bi(e);
  return { title: gi[e.process], hint: i ? `${i} ${n}` : n };
}
function vi(e, t, a) {
  if (!e.key || e.key === t.key) return [];
  const n = e.name ?? e.key, i = [`The adapter switches from ${n} to ${t.brand_name} and talks to your AC in a different way.`];
  return a && i.push(`The connection settings you saved for ${n} are reset once the new firmware has started successfully.`), i.push(`The ${n} firmware stays on the adapter, so you can go back afterwards.`), i;
}
const wi = {
  ok: "bg-ok/10 text-ok",
  info: "bg-info/10 text-info",
  warn: "bg-warn/15 text-warn",
  fault: "bg-fault/10 text-fault",
  muted: "bg-ha-card-subtle text-ha-muted"
}, xr = ({
  health: e,
  label: t,
  className: a,
  dot: n = !0
}) => {
  const { label: i, tone: o } = ie[e] ?? ie.offline, s = t ?? i, l = e === "updating" || e === "verifying" || e === "maintenance";
  return /* @__PURE__ */ r(
    "span",
    {
      className: _(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
        wi[o],
        a
      ),
      children: [
        n && /* @__PURE__ */ r("span", { className: _("h-2 w-2 rounded-full bg-current", l && "animate-pulse"), "aria-hidden": !0 }),
        s
      ]
    }
  );
}, Ve = ae(
  ({ className: e, value: t = 0, ...a }, n) => /* @__PURE__ */ r(
    "div",
    {
      ref: n,
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": t,
      className: _(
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
Ve.displayName = "Progress";
var xi = "M6.59,0.66C8.93,-1.15 11.47,1.06 12.04,4.5C12.47,4.5 12.89,4.62 13.27,4.84C13.79,4.24 14.25,3.42 14.07,2.5C13.65,0.35 16.06,-1.39 18.35,1.58C20.16,3.92 17.95,6.46 14.5,7.03C14.5,7.46 14.39,7.89 14.16,8.27C14.76,8.78 15.58,9.24 16.5,9.06C18.63,8.64 20.38,11.04 17.41,13.34C15.07,15.15 12.53,12.94 11.96,9.5C11.53,9.5 11.11,9.37 10.74,9.15C10.22,9.75 9.75,10.58 9.93,11.5C10.35,13.64 7.94,15.39 5.65,12.42C3.83,10.07 6.05,7.53 9.5,6.97C9.5,6.54 9.63,6.12 9.85,5.74C9.25,5.23 8.43,4.76 7.5,4.94C5.37,5.36 3.62,2.96 6.59,0.66M5,16H7A2,2 0 0,1 9,18V24H7V22H5V24H3V18A2,2 0 0,1 5,16M5,18V20H7V18H5M12.93,16H15L12.07,24H10L12.93,16M18,16H21V18H18V22H21V24H18A2,2 0 0,1 16,22V18A2,2 0 0,1 18,16Z", _i = "M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z", yi = "M8.27,3L3,8.27V15.73L8.27,21H15.73C17.5,19.24 21,15.73 21,15.73V8.27L15.73,3M9.1,5H14.9L19,9.1V14.9L14.9,19H9.1L5,14.9V9.1M11,15H13V17H11V15M11,7H13V13H11V7", ki = "M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16", Ni = "M19.5,3.09L15,7.59V4H13V11H20V9H16.41L20.91,4.5L19.5,3.09M4,13V15H7.59L3.09,19.5L4.5,20.91L9,16.41V20H11V13H4Z", Ci = "M11,4H13V16L18.5,10.5L19.92,11.92L12,19.84L4.08,11.92L5.5,10.5L11,16V4Z", Li = "M10,21V19H6.41L10.91,14.5L9.5,13.09L5,17.59V14H3V21H10M14.5,10.91L19,6.41V10H21V3H14V5H17.59L13.09,9.5L14.5,10.91Z", Ai = "M12,7L17,12H14V16H10V12H7L12,7M12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20Z", Si = "M20,8H17.19C16.74,7.2 16.12,6.5 15.37,6L17,4.41L15.59,3L13.42,5.17C12.96,5.06 12.5,5 12,5C11.5,5 11.05,5.06 10.59,5.17L8.41,3L7,4.41L8.62,6C7.87,6.5 7.26,7.21 6.81,8H4V10H6.09C6.03,10.33 6,10.66 6,11V12H4V14H6V15C6,15.34 6.03,15.67 6.09,16H4V18H6.81C8.47,20.87 12.14,21.84 15,20.18C15.91,19.66 16.67,18.9 17.19,18H20V16H17.91C17.97,15.67 18,15.34 18,15V14H20V12H18V11C18,10.66 17.97,10.33 17.91,10H20V8M16,15A4,4 0 0,1 12,19A4,4 0 0,1 8,15V11A4,4 0 0,1 12,7A4,4 0 0,1 16,11V15M14,10V12H10V10H14M10,14H14V16H10V14Z", Hi = "M7.05 3.5C5.68 4.88 5.68 7.1 7.05 8.47L15.54 16.95C16.12 17.54 16.12 18.5 15.54 19.07C14.95 19.66 14 19.66 13.41 19.07L9.17 14.83L10.23 13.77L6.7 10.23L6.34 10.59L4.93 9.17C4.54 8.78 3.91 8.78 3.5 9.17L2.1 10.59C1.71 11 1.71 11.61 2.1 12L3.5 13.41L3.16 13.77L6.7 17.3L7.76 16.24L12 20.5C13.37 21.85 15.58 21.85 16.95 20.5C18.32 19.12 18.32 16.9 16.95 15.54L8.46 7.05C7.88 6.46 7.88 5.5 8.46 4.93C9.05 4.34 10 4.34 10.59 4.93L14.83 9.17L13.77 10.23L17.3 13.77L17.66 13.41L19.07 14.83C19.46 15.22 20.1 15.22 20.5 14.83L21.9 13.41C22.29 13 22.29 12.39 21.9 12L20.5 10.59L20.84 10.23L17.3 6.7L16.24 7.76L12 3.5C10.63 2.15 8.42 2.15 7.05 3.5M2.81 11.29L4.22 9.88L5.64 11.29L4.22 12.71M18.36 12.71L19.78 11.29L21.19 12.71L19.78 14.12Z", Ti = "M12 12H17V17H12V12M19 3H18V1H16V3H8V1H6V3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M19 5V7H5V5H19M5 19V9H19V19H5Z", Mi = "M12 2C17.5 2 22 6.5 22 12S17.5 22 12 22 2 17.5 2 12 6.5 2 12 2M12 4C10.1 4 8.4 4.6 7.1 5.7L18.3 16.9C19.3 15.5 20 13.8 20 12C20 7.6 16.4 4 12 4M16.9 18.3L5.7 7.1C4.6 8.4 4 10.1 4 12C4 16.4 7.6 20 12 20C13.9 20 15.6 19.4 16.9 18.3Z", Vi = "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z", $i = "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z", Ri = "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z", Di = "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z", Fi = "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z", Oi = "M6,4H18V5H21V7H18V9H21V11H18V13H21V15H18V17H21V19H18V20H6V19H3V17H6V15H3V13H6V11H3V9H6V7H3V5H6V4M11,15V18H12V15H11M13,15V18H14V15H13M15,15V18H16V15H15Z", Pi = "M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z", Ei = "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z", zi = "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z", Ii = "M6.5 20Q4.22 20 2.61 18.43 1 16.85 1 14.58 1 12.63 2.17 11.1 3.35 9.57 5.25 9.15 5.88 6.85 7.75 5.43 9.63 4 12 4 14.93 4 16.96 6.04 19 8.07 19 11 20.73 11.2 21.86 12.5 23 13.78 23 15.5 23 17.38 21.69 18.69 20.38 20 18.5 20H13Q12.18 20 11.59 19.41 11 18.83 11 18V12.85L9.4 14.4L8 13L12 9L16 13L14.6 14.4L13 12.85V18H18.5Q19.55 18 20.27 17.27 21 16.55 21 15.5 21 14.45 20.27 13.73 19.55 13 18.5 13H17V11Q17 8.93 15.54 7.46 14.08 6 12 6 9.93 6 8.46 7.46 7 8.93 7 11H6.5Q5.05 11 4.03 12.03 3 13.05 3 14.5 3 15.95 4.03 17 5.05 18 6.5 18H9V20M12 13Z", Bi = "M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z", ji = "M20,19V7H4V19H20M20,3A2,2 0 0,1 22,5V19A2,2 0 0,1 20,21H4A2,2 0 0,1 2,19V5C2,3.89 2.9,3 4,3H20M13,17V15H18V17H13M9.58,13L5.57,9H8.4L11.7,12.3C12.09,12.69 12.09,13.33 11.7,13.72L8.42,17H5.59L9.58,13Z", Ui = "M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z", Wi = "M17 3H5C3.89 3 3 3.9 3 5V19C3 20.1 3.89 21 5 21H19C20.1 21 21 20.1 21 19V7L17 3M19 19H5V5H16.17L19 7.83V19M12 12C10.34 12 9 13.34 9 15S10.34 18 12 18 15 16.66 15 15 13.66 12 12 12M6 6H15V10H6V6Z", Zi = "M19,1L17.74,3.75L15,5L17.74,6.26L19,9L20.25,6.26L23,5L20.25,3.75M9,4L6.5,9.5L1,12L6.5,14.5L9,20L11.5,14.5L17,12L11.5,9.5M19,15L17.74,17.74L15,19L17.74,20.25L19,23L20.25,20.25L23,19L20.25,17.74", Yi = "M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z", qi = "M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z", Gi = "M14,2L20,8V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2H14M18,20V9H13V4H6V20H18M12,12L16,16H13.5V19H10.5V16H8L12,12Z", Ki = "M7,2H17L13.5,9H17L10,22V14H7V2M9,4V12H12V14.66L14,11H10.24L13.76,4H9Z", Xi = "M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M12,4A6,6 0 0,0 6,10C6,13.31 8.69,16 12.1,16L11.22,13.77C10.95,13.29 11.11,12.68 11.59,12.4L12.45,11.9C12.93,11.63 13.54,11.79 13.82,12.27L15.74,14.69C17.12,13.59 18,11.9 18,10A6,6 0 0,0 12,4M12,9A1,1 0 0,1 13,10A1,1 0 0,1 12,11A1,1 0 0,1 11,10A1,1 0 0,1 12,9M7,18A1,1 0 0,0 6,19A1,1 0 0,0 7,20A1,1 0 0,0 8,19A1,1 0 0,0 7,18M12.09,13.27L14.58,19.58L17.17,18.08L12.95,12.77L12.09,13.27Z", Qi = "M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3", Ji = "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z", eo = "M12,18.54L19.37,12.8L21,14.07L12,21.07L3,14.07L4.62,12.81L12,18.54M12,16L3,9L12,2L21,9L12,16M12,4.53L6.26,9L12,13.47L17.74,9L12,4.53Z", to = "M12,4V2A10,10 0 0,0 2,12H4A8,8 0 0,1 12,4Z", ao = "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z", ro = "M14,19H18V5H14M6,19H10V5H6V19Z", no = "M8,5.14V19.14L19,12.14L8,5.14Z", io = "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z", oo = "M3,13H5.79L10.1,4.79L11.28,13.75L14.5,9.66L17.83,13H21V15H17L14.67,12.67L9.92,18.73L8.94,11.31L7,15H3V13Z", so = "M12,10A2,2 0 0,1 14,12C14,12.5 13.82,12.94 13.53,13.29L16.7,22H14.57L12,14.93L9.43,22H7.3L10.47,13.29C10.18,12.94 10,12.5 10,12A2,2 0 0,1 12,10M12,8A4,4 0 0,0 8,12C8,12.5 8.1,13 8.28,13.46L7.4,15.86C6.53,14.81 6,13.47 6,12A6,6 0 0,1 12,6A6,6 0 0,1 18,12C18,13.47 17.47,14.81 16.6,15.86L15.72,13.46C15.9,13 16,12.5 16,12A4,4 0 0,0 12,8M12,4A8,8 0 0,0 4,12C4,14.36 5,16.5 6.64,17.94L5.92,19.94C3.54,18.11 2,15.23 2,12A10,10 0 0,1 12,2A10,10 0 0,1 22,12C22,15.23 20.46,18.11 18.08,19.94L17.36,17.94C19,16.5 20,14.36 20,12A8,8 0 0,0 12,4Z", lo = "M17.65,6.35C16.2,4.9 14.21,4 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z", co = "M12,4C14.1,4 16.1,4.8 17.6,6.3C20.7,9.4 20.7,14.5 17.6,17.6C15.8,19.5 13.3,20.2 10.9,19.9L11.4,17.9C13.1,18.1 14.9,17.5 16.2,16.2C18.5,13.9 18.5,10.1 16.2,7.7C15.1,6.6 13.5,6 12,6V10.6L7,5.6L12,0.6V4M6.3,17.6C3.7,15 3.3,11 5.1,7.9L6.6,9.4C5.5,11.6 5.9,14.4 7.8,16.2C8.3,16.7 8.9,17.1 9.6,17.4L9,19.4C8,19 7.1,18.4 6.3,17.6Z", uo = "M16.89,15.5L18.31,16.89C19.21,15.73 19.76,14.39 19.93,13H17.91C17.77,13.87 17.43,14.72 16.89,15.5M13,17.9V19.92C14.39,19.75 15.74,19.21 16.9,18.31L15.46,16.87C14.71,17.41 13.87,17.76 13,17.9M19.93,11C19.76,9.61 19.21,8.27 18.31,7.11L16.89,8.53C17.43,9.28 17.77,10.13 17.91,11M15.55,5.55L11,1V4.07C7.06,4.56 4,7.92 4,12C4,16.08 7.05,19.44 11,19.93V17.91C8.16,17.43 6,14.97 6,12C6,9.03 8.16,6.57 11,6.09V10L15.55,5.55Z", ho = "M2,21L23,12L2,3V10L17,12L2,14V21Z", mo = "M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M11,7H13V13H11V7M11,15H13V17H11V15Z", po = "M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M10,17L6,13L7.41,11.59L10,14.17L16.59,7.58L18,9", fo = "M13,14C9.64,14 8.54,15.35 8.18,16.24C9.25,16.7 10,17.76 10,19A3,3 0 0,1 7,22A3,3 0 0,1 4,19C4,17.69 4.83,16.58 6,16.17V7.83C4.83,7.42 4,6.31 4,5A3,3 0 0,1 7,2A3,3 0 0,1 10,5C10,6.31 9.17,7.42 8,7.83V13.12C8.88,12.47 10.16,12 12,12C14.67,12 15.56,10.66 15.85,9.77C14.77,9.32 14,8.25 14,7A3,3 0 0,1 17,4A3,3 0 0,1 20,7C20,8.34 19.12,9.5 17.91,9.86C17.65,11.29 16.68,14 13,14M7,18A1,1 0 0,0 6,19A1,1 0 0,0 7,20A1,1 0 0,0 8,19A1,1 0 0,0 7,18M7,4A1,1 0 0,0 6,5A1,1 0 0,0 7,6A1,1 0 0,0 8,5A1,1 0 0,0 7,4M17,6A1,1 0 0,0 16,7A1,1 0 0,0 17,8A1,1 0 0,0 18,7A1,1 0 0,0 17,6Z", go = "M21,9L17,5V8H10V10H17V13M7,11L3,15L7,19V16H14V14H7V11Z", bo = "M5,3C3.89,3 3,3.89 3,5V19C3,20.11 3.89,21 5,21H19C20.11,21 21,20.11 21,19V5C21,3.89 20.11,3 19,3H5M5,5H19V19H5V5M7,7V9H17V7H7M7,11V13H17V11H7M7,15V17H14V15H7Z", vo = "M9,3V4H4V6H5V19A2,2 0 0,0 7,21H17A2,2 0 0,0 19,19V6H20V4H15V3H9M7,6H17V19H7V6M9,8V17H11V8H9M13,8V17H15V8H13Z", wo = "M3,17V19H9V17H3M3,5V7H13V5H3M13,21V19H21V17H13V15H11V21H13M7,9V11H3V13H7V15H9V9H7M21,13V11H11V13H21M15,9H17V7H21V5H17V3H15V9Z", xo = "M13.5,7A6.5,6.5 0 0,1 20,13.5A6.5,6.5 0 0,1 13.5,20H10V18H13.5C16,18 18,16 18,13.5C18,11 16,9 13.5,9H7.83L10.91,12.09L9.5,13.5L4,8L9.5,2.5L10.92,3.91L7.83,7H13.5M6,18H8V20H6V18Z", _o = "M12,21L15.6,16.2C14.6,15.45 13.35,15 12,15C10.65,15 9.4,15.45 8.4,16.2L12,21M12,3C7.95,3 4.21,4.34 1.2,6.6L3,9C5.5,7.12 8.62,6 12,6C15.38,6 18.5,7.12 21,9L22.8,6.6C19.79,4.34 16.05,3 12,3M12,9C9.3,9 6.81,9.89 4.8,11.4L6.6,13.8C8.1,12.67 9.97,12 12,12C14.03,12 15.9,12.67 17.4,13.8L19.2,11.4C17.19,9.89 14.7,9 12,9Z", yo = "M2.28,3L1,4.27L2.47,5.74C2.04,6 1.61,6.29 1.2,6.6L3,9C3.53,8.6 4.08,8.25 4.66,7.93L6.89,10.16C6.15,10.5 5.44,10.91 4.8,11.4L6.6,13.8C7.38,13.22 8.26,12.77 9.2,12.47L11.75,15C10.5,15.07 9.34,15.5 8.4,16.2L12,21L14.46,17.73L17.74,21L19,19.72M12,3C9.85,3 7.8,3.38 5.9,4.07L8.29,6.47C9.5,6.16 10.72,6 12,6C15.38,6 18.5,7.11 21,9L22.8,6.6C19.79,4.34 16.06,3 12,3M12,9C11.62,9 11.25,9 10.88,9.05L14.07,12.25C15.29,12.53 16.43,13.07 17.4,13.8L19.2,11.4C17.2,9.89 14.7,9 12,9Z", ko = "M21,5H3V7H21V5M3,19H10V17H3V19M3,13H18C19,13 20,13.43 20,15C20,16.57 19,17 18,17H16V15L12,18L16,21V19H18C20.95,19 22,17.73 22,15C22,12.28 21,11 18,11H3V13Z";
function T(e, t) {
  const a = ({ className: n, title: i, ...o }) => /* @__PURE__ */ r(
    "svg",
    {
      viewBox: "0 0 24 24",
      width: "24",
      height: "24",
      fill: "currentColor",
      "aria-hidden": i ? void 0 : !0,
      role: i ? "img" : void 0,
      className: n,
      ...o,
      children: [
        i && /* @__PURE__ */ r("title", { children: i }),
        /* @__PURE__ */ r("path", { d: e })
      ]
    }
  );
  return a.displayName = t, a;
}
const No = T(oo, "Activity"), Mt = T(xi, "AirConditioner"), it = T(_i, "AlertCircle"), bt = T(yi, "AlertOctagon"), Se = T(ki, "AlertTriangle"), _r = T(Ci, "ArrowDown"), Co = T(Ai, "ArrowUpCircle");
T(Mi, "Ban");
T(Si, "Bug");
const Lo = T(Hi, "Cable");
T(Ti, "Calendar");
const ve = T(Vi, "Check"), Pe = T($i, "CheckCircle2"), Ee = T(Ri, "ChevronDown"), Ao = T(Di, "ChevronRight");
T(Fi, "ChevronUp");
const xa = T(Pi, "Circle"), yr = T(Ei, "Clock"), Zt = T(Ui, "Copy"), So = T(Oi, "Cpu"), Ho = T(qi, "Download"), Yt = T(bo, "FileText"), kr = T(Gi, "FileUp");
T(fo, "GitBranch");
T(Xi, "HardDrive");
const Nr = T(Qi, "History"), be = T(Ji, "Info");
T(eo, "Layers");
const Q = T(to, "Loader2");
T(Li, "Maximize2");
T(Ni, "Minimize2");
const To = T(Yi, "MoreVertical"), Mo = T(ro, "Pause"), Vo = T(no, "Play"), $o = T(io, "Plus");
T(so, "Radio");
const Ro = T(lo, "RefreshCw"), qt = T(co, "RotateCcw");
T(uo, "RotateCw");
const Do = T(Wi, "Save"), Gt = T(ao, "Search"), Fo = T(ho, "Send"), Cr = T(Bi, "Settings");
T(mo, "ShieldAlert");
const Oo = T(po, "ShieldCheck");
T(wo, "Sliders");
T(Zi, "Sparkles");
const Po = T(go, "SwapHorizontal"), Lr = T(ji, "Terminal"), Eo = T(vo, "Trash2"), zo = T(xo, "Undo"), Io = T(Ii, "UploadCloud");
T(_o, "Wifi");
const Ar = T(yo, "WifiOff"), Bo = T(ko, "WrapText"), ot = T(zi, "X");
T(Ki, "Zap");
function jo(e, t) {
  const a = e === "verifying_slot", [n, i] = C(null), [o, s] = C(() => Date.now());
  return B(() => {
    if (!a) {
      i(null);
      return;
    }
    i((c) => c ?? { startedAt: Date.now(), total: null }), s(Date.now());
    const l = setInterval(() => s(Date.now()), 1e3);
    return () => clearInterval(l);
  }, [a]), B(() => {
    a && t && t > 0 && i((l) => l && l.total === null ? { ...l, total: t } : l);
  }, [a, t]), n ? { elapsed: Math.max(0, Math.floor((o - n.startedAt) / 1e3)), total: n.total } : null;
}
function Uo(e) {
  if (e.total === null) return `${e.elapsed} s`;
  const t = e.total - e.elapsed;
  return t > 0 ? `${t} s left` : "Almost done";
}
const Kt = ({ state: e, progress: t, probationS: a, extended: n = !1, compact: i = !1 }) => {
  const o = hi(e), s = ue[Math.max(0, Math.min(o, ue.length - 1))], l = e === "flashing", c = jo(e, n ? null : a), u = n && e === "verifying_slot" ? { label: "waiting for Wi-Fi" } : c ? { label: Uo(c) } : null;
  return i ? /* @__PURE__ */ r("div", { className: "w-full min-w-0 space-y-1.5", children: [
    /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2 text-sm", children: [
      /* @__PURE__ */ r("span", { className: "flex items-center gap-2 min-w-0 text-ha-text", children: [
        /* @__PURE__ */ r(Q, { className: "h-4 w-4 animate-spin text-info shrink-0" }),
        /* @__PURE__ */ r("span", { className: "truncate", children: [
          s ? s.label : "Preparing",
          "…"
        ] }),
        u && /* @__PURE__ */ r("span", { className: "text-ha-muted shrink-0 tabular-nums", children: [
          "· ",
          u.label
        ] })
      ] }),
      /* @__PURE__ */ r("span", { className: "text-xs text-ha-muted shrink-0", children: [
        "Step ",
        Math.max(1, o + 1),
        " of ",
        ue.length
      ] })
    ] }),
    l && /* @__PURE__ */ r(Ve, { value: t, className: "h-1.5 border-0" })
  ] }) : /* @__PURE__ */ r("div", { className: "space-y-3", children: [
    /* @__PURE__ */ r("ol", { className: "space-y-2.5", children: ue.map((d, m) => {
      const f = m < o, h = m === o;
      return /* @__PURE__ */ r("li", { className: "flex items-center gap-3 text-sm", children: [
        /* @__PURE__ */ r(
          "span",
          {
            className: _(
              "h-6 w-6 rounded-full flex items-center justify-center shrink-0 border",
              f && "bg-ok text-primary-foreground border-ok",
              h && "border-info text-info",
              !f && !h && "border-ha-border text-ha-muted"
            ),
            children: f ? /* @__PURE__ */ r(ve, { className: "h-4 w-4" }) : h ? /* @__PURE__ */ r(Q, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ r("span", { className: "text-xs", children: m + 1 })
          }
        ),
        /* @__PURE__ */ r("span", { className: _(h ? "text-ha-text font-medium" : f ? "text-ha-text" : "text-ha-muted"), children: [
          d.label,
          h && d.key === "install" ? ` (${Math.round(t)}%)` : "",
          h && u && d.key === "check" && /* @__PURE__ */ r("span", { className: "font-normal text-info tabular-nums", children: [
            " · ",
            u.label
          ] })
        ] })
      ] }, d.key);
    }) }),
    s && o >= 0 && o < ue.length && /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: s.hint })
  ] });
}, Wo = ae(
  ({ className: e, variant: t = "default", padding: a = "default", ...n }, i) => {
    const o = {
      default: "bg-ha-card border-ha-border text-ha-text shadow-sm",
      subtle: "bg-ha-card-subtle border-ha-border/60 text-ha-text",
      ghost: "bg-transparent border-transparent text-ha-text",
      warning: "bg-gradient-to-br from-warn/10 via-ha-card to-ha-card border-warn/30 text-ha-text shadow-sm",
      alert: "bg-fault/10 border-fault/30 text-fault"
    }, s = {
      none: "p-0",
      sm: "p-2.5 sm:p-3",
      default: "p-3.5 sm:p-[18px]",
      lg: "p-4 sm:p-6"
    };
    return /* @__PURE__ */ r(
      "div",
      {
        ref: i,
        className: _(
          "rounded-xl border transition-all font-sans",
          o[t],
          s[a],
          e
        ),
        ...n
      }
    );
  }
);
Wo.displayName = "OpenCard";
const Zo = ({
  variant: e = "warning",
  icon: t,
  title: a,
  description: n,
  actions: i,
  className: o
}) => /* @__PURE__ */ r(
  "div",
  {
    className: _(
      "rounded-xl border p-3.5 sm:p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-sans",
      {
        warning: "bg-warn/10 border-warn/30 text-warn",
        error: "bg-fault/10 border-fault/30 text-fault",
        info: "bg-info/10 border-info/30 text-info",
        success: "bg-ok/10 border-ok/30 text-ok"
      }[e],
      o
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
), Xt = Et({}), Yo = ({ open: e, onOpenChange: t, children: a }) => /* @__PURE__ */ r(Xt.Provider, { value: { open: e, onOpenChange: t }, children: a }), Sr = ae(({ className: e, ...t }, a) => {
  const { onOpenChange: n } = $e(Xt);
  return /* @__PURE__ */ r(
    "div",
    {
      ref: a,
      onClick: () => n?.(!1),
      className: _(
        "fixed inset-0 z-50 bg-black/80 transition-opacity animate-in fade-in duration-150",
        e
      ),
      ...t
    }
  );
});
Sr.displayName = "DialogOverlay";
const qo = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
  full: "max-w-6xl"
}, Hr = ae(({ className: e, children: t, size: a = "md", overlayClassName: n, ...i }, o) => {
  const { open: s, onOpenChange: l } = $e(Xt), c = Pn();
  if (B(() => {
    if (!s) return;
    const d = (m) => {
      m.key === "Escape" && l?.(!1);
    };
    return window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d);
  }, [s, l]), !s) return null;
  const u = /* @__PURE__ */ r(
    "div",
    {
      className: _(
        "fixed inset-0 z-50 overflow-y-auto overscroll-contain p-2 sm:p-4 md:p-6 flex min-h-full items-center justify-center",
        n
      ),
      children: [
        /* @__PURE__ */ r(Sr, {}),
        /* @__PURE__ */ r(
          "div",
          {
            ref: o,
            role: "dialog",
            "aria-modal": "true",
            className: _(
              "relative z-50 flex flex-col w-full my-auto min-h-0",
              // Responsive max height preventing off-screen overflow on mobile
              "max-h-[calc(100vh-1.5rem)] max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100vh-3rem)] sm:max-h-[calc(100dvh-3rem)]",
              // Size tiers
              qo[a],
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
                    /* @__PURE__ */ r(ot, { className: "h-4 w-4" }),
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
  return c ? tr(u, c) : u;
});
Hr.displayName = "DialogContent";
const Tr = ({
  className: e,
  ...t
}) => /* @__PURE__ */ r(
  "div",
  {
    className: _(
      "flex-1 min-h-0 overflow-y-auto overscroll-contain pr-1 -mr-1",
      e
    ),
    ...t
  }
);
Tr.displayName = "DialogBody";
const Mr = ({
  className: e,
  ...t
}) => /* @__PURE__ */ r(
  "div",
  {
    className: _(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      e
    ),
    ...t
  }
);
Mr.displayName = "DialogHeader";
const Vr = ({
  className: e,
  ...t
}) => /* @__PURE__ */ r(
  "div",
  {
    className: _(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      e
    ),
    ...t
  }
);
Vr.displayName = "DialogFooter";
const $r = ae(({ className: e, ...t }, a) => /* @__PURE__ */ r(
  "h2",
  {
    ref: a,
    className: _(
      "text-lg font-medium leading-none tracking-tight text-foreground",
      e
    ),
    ...t
  }
));
$r.displayName = "DialogTitle";
const Rr = ae(({ className: e, ...t }, a) => /* @__PURE__ */ r(
  "p",
  {
    ref: a,
    className: _("text-sm text-muted-foreground", e),
    ...t
  }
));
Rr.displayName = "DialogDescription";
const _a = {
  e: "right-0 top-4 bottom-4 w-2 cursor-ew-resize",
  w: "left-0 top-4 bottom-4 w-2 cursor-ew-resize",
  s: "bottom-0 left-4 right-4 h-2 cursor-ns-resize",
  se: "bottom-0 right-0 h-5 w-5 cursor-nwse-resize",
  sw: "bottom-0 left-0 h-5 w-5 cursor-nesw-resize"
}, Go = ({
  handleProps: e,
  className: t
}) => /* @__PURE__ */ r("div", { className: _("hidden sm:block", t), "aria-hidden": !0, children: [
  Object.keys(_a).map((a) => /* @__PURE__ */ r(
    "div",
    {
      "data-edge": a,
      title: "Drag to resize · double-click to reset",
      className: _("absolute z-20 touch-none select-none", _a[a]),
      ...e
    },
    a
  )),
  /* @__PURE__ */ r("span", { className: "pointer-events-none absolute bottom-1.5 right-1.5 h-2.5 w-2.5 border-b-2 border-r-2 border-ha-muted/50 rounded-br-sm" })
] });
function Ko(e) {
  if (!e) return null;
  try {
    const t = JSON.parse(localStorage.getItem(e) ?? "null");
    return t && Number.isFinite(t.w) && Number.isFinite(t.h) ? { w: t.w, h: t.h } : null;
  } catch {
    return null;
  }
}
function vt(e, t) {
  if (e)
    try {
      t ? localStorage.setItem(e, JSON.stringify(t)) : localStorage.removeItem(e);
    } catch {
    }
}
const ya = (e, t, a) => Math.min(Math.max(e, t), Math.max(t, a));
function Xo({
  minWidth: e = 560,
  minHeight: t = 420,
  margin: a = 24,
  storageKey: n
} = {}) {
  const i = q(null), o = q(null), [s, l] = C(() => Ko(n)), [c, u] = C(!1), d = (p, g) => {
    p.style.width = `${g.w}px`, p.style.height = `${g.h}px`;
  }, m = X(() => {
    const p = (g, b) => {
      const v = o.current;
      if (!v) return;
      cancelAnimationFrame(v.raf), o.current = null, g.currentTarget.releasePointerCapture?.(g.pointerId), u(!1);
      const w = i.current;
      w && (delete w.dataset.resizing, w.style.willChange = ""), b && v.moved && (w && d(w, v.next), l(v.next), vt(n, v.next));
    };
    return {
      onPointerDown: (g) => {
        const b = i.current;
        if (g.button !== 0 || !b) return;
        const v = b.getBoundingClientRect();
        o.current = {
          edge: g.currentTarget.dataset.edge,
          startX: g.clientX,
          startY: g.clientY,
          startW: v.width,
          startH: v.height,
          next: { w: v.width, h: v.height },
          moved: !1,
          raf: 0
        }, g.currentTarget.setPointerCapture(g.pointerId), g.preventDefault();
      },
      onPointerMove: (g) => {
        const b = o.current, v = i.current;
        if (!b || !v) return;
        const w = g.clientX - b.startX, x = g.clientY - b.startY;
        let { w: L, h: V } = b.next;
        b.edge.includes("e") && (L = b.startW + 2 * w), (b.edge === "w" || b.edge === "sw") && (L = b.startW - 2 * w), b.edge.includes("s") && (V = b.startH + 2 * x), b.next = {
          w: ya(L, e, window.innerWidth - a * 2),
          h: ya(V, t, window.innerHeight - a * 2)
        }, b.moved || (b.moved = !0, v.style.maxWidth = "none", v.style.willChange = "width, height", v.dataset.resizing = "true", u(!0)), b.raf || (b.raf = requestAnimationFrame(() => {
          b.raf = 0, d(v, b.next);
        }));
      },
      onPointerUp: (g) => p(g, !0),
      onPointerCancel: (g) => p(g, !1),
      onDoubleClick: () => {
        l(null), vt(n, null);
      }
    };
  }, [e, t, a, n]), f = X(
    () => s ? { width: `min(${s.w}px, 100%)`, height: s.h, maxWidth: "none" } : void 0,
    [s]
  ), h = K(() => {
    l(null), vt(n, null);
  }, [n]);
  return {
    /** Attach to the dialog box (OpenModal `contentRef`). */
    ref: i,
    /** Apply to the dialog box (OpenModal `contentStyle`). */
    style: f,
    handleProps: m,
    /** True once the user has set a size (or is dragging): content should fill the box. */
    fixed: s !== null || c,
    reset: h
  };
}
const le = ({
  open: e,
  onOpenChange: t,
  size: a = "md",
  title: n,
  subtitle: i,
  icon: o,
  iconClassName: s,
  badge: l,
  headerActions: c,
  footer: u,
  children: d,
  className: m,
  bodyClassName: f,
  resizable: h
}) => {
  const p = Xo(typeof h == "object" ? h : {}), g = !!h, b = g && p.fixed;
  return /* @__PURE__ */ r(Yo, { open: e, onOpenChange: t, children: /* @__PURE__ */ r(
    Hr,
    {
      ref: g ? p.ref : void 0,
      style: g ? p.style : void 0,
      size: a,
      className: _("overflow-hidden", m),
      children: [
        (n || o || i || c) && /* @__PURE__ */ r(Mr, { className: "border-b border-ha-border pb-3 sm:pb-4 text-left", children: /* @__PURE__ */ r("div", { className: "flex flex-wrap items-start justify-between gap-3 pr-8", children: [
          /* @__PURE__ */ r("div", { className: "flex items-start gap-2.5 sm:gap-3 min-w-0", children: [
            o && /* @__PURE__ */ r(
              "div",
              {
                className: _(
                  "h-9 w-9 sm:h-10 sm:w-10 rounded-xl shrink-0 flex items-center justify-center border border-ha-border bg-ha-card-subtle text-ha-primary",
                  s
                ),
                children: o
              }
            ),
            /* @__PURE__ */ r("div", { className: "min-w-0 space-y-0.5", children: [
              n && /* @__PURE__ */ r($r, { className: "text-sm sm:text-base font-medium text-ha-text flex flex-wrap items-center gap-2", children: [
                /* @__PURE__ */ r("span", { children: n }),
                l
              ] }),
              i && /* @__PURE__ */ r(Rr, { className: "text-xs text-ha-muted leading-relaxed line-clamp-2 sm:line-clamp-none", children: i })
            ] })
          ] }),
          c && /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5 shrink-0 self-center", children: c })
        ] }) }),
        d && /* @__PURE__ */ r(Tr, { className: _("py-1", b && "flex flex-col", f), children: typeof d == "function" ? d({ fixed: b }) : d }),
        u && /* @__PURE__ */ r(Vr, { className: "pt-2 sm:pt-3 border-t border-ha-border", children: u }),
        g && /* @__PURE__ */ r(Go, { handleProps: p.handleProps })
      ]
    }
  ) });
};
function ka(e) {
  return e == null || e === "" || e === "unknown" || e === "None" || e === "—" || e === "N/A" || typeof e == "number" && isNaN(e);
}
const me = ({
  value: e,
  format: t,
  unit: a,
  placeholder: n = "—",
  isMismatch: i = !1,
  mismatchReason: o,
  className: s,
  placeholderClassName: l,
  title: c
}) => {
  if (ka(e))
    return /* @__PURE__ */ r(
      "span",
      {
        className: _("text-ha-muted/60 font-mono select-none tracking-widest", l, s),
        title: c || "No telemetry received from node",
        children: n
      }
    );
  const u = t ? t(e) : e;
  return ka(u) ? /* @__PURE__ */ r(
    "span",
    {
      className: _("text-ha-muted/60 font-mono select-none tracking-widest", l, s),
      title: c || "No telemetry received from node",
      children: n
    }
  ) : /* @__PURE__ */ r(
    "span",
    {
      className: _(
        "inline-flex items-center gap-1",
        i && "text-warn font-semibold",
        s
      ),
      title: i ? o || "Telemetry mismatch detected" : c,
      children: [
        /* @__PURE__ */ r("span", { children: [
          u,
          a ? ` ${a}` : ""
        ] }),
        i && /* @__PURE__ */ r(
          "span",
          {
            className: "inline-block w-1.5 h-1.5 rounded-full bg-warn shrink-0",
            title: o || "Mismatch detected"
          }
        )
      ]
    }
  );
}, Qo = ({
  icon: e,
  title: t,
  description: a,
  badge: n,
  children: i,
  disabled: o = !1,
  onClick: s,
  className: l,
  noBorder: c = !1
}) => /* @__PURE__ */ r(
  "div",
  {
    onClick: o ? void 0 : s,
    className: _(
      "py-3 sm:py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4",
      !c && "border-b border-ha-border/60",
      o && "opacity-50 pointer-events-none",
      s && !o && "cursor-pointer hover:bg-ha-card-subtle/40 -mx-2 px-2 rounded-lg transition-colors",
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
), Ie = ({ label: e, children: t, action: a }) => /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-3 py-1.5 text-sm min-h-[36px]", children: [
  /* @__PURE__ */ r("span", { className: "text-ha-muted w-28 shrink-0", children: e }),
  /* @__PURE__ */ r("span", { className: "flex-1 min-w-0 break-words select-text", children: t }),
  a && /* @__PURE__ */ r("span", { className: "shrink-0", children: a })
] }), Dr = ({ value: e, label: t, className: a }) => {
  const [n, i] = C(!1), o = q(void 0);
  return B(() => () => clearTimeout(o.current), []), /* @__PURE__ */ r(
    "button",
    {
      type: "button",
      onClick: async (l) => {
        l.stopPropagation();
        try {
          await navigator.clipboard?.writeText(e), i(!0), clearTimeout(o.current), o.current = setTimeout(() => i(!1), 1500);
        } catch {
        }
      },
      title: n ? "Copied" : `Copy${t ? ` ${t}` : ""}`,
      "aria-label": n ? "Copied" : `Copy ${t ?? e}`,
      className: _(
        "allow-offline shrink-0 p-1 rounded text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle transition-colors",
        a
      ),
      children: n ? /* @__PURE__ */ r(ve, { className: "h-4 w-4 text-ok" }) : /* @__PURE__ */ r(Zt, { className: "h-4 w-4" })
    }
  );
}, Jo = ({ value: e, label: t, mono: a, className: n }) => /* @__PURE__ */ r("span", { className: _("inline-flex items-center gap-1 min-w-0", n), children: [
  /* @__PURE__ */ r("span", { className: _("truncate select-text", a && "font-mono"), children: e }),
  /* @__PURE__ */ r(Dr, { value: e, label: t })
] }), es = {
  ok: "bg-ok text-ok",
  info: "bg-info text-info",
  warn: "bg-warn text-warn",
  fault: "bg-fault text-fault",
  muted: "bg-ha-muted text-ha-muted"
}, st = ({ tone: e, pulse: t = "none", label: a, className: n }) => /* @__PURE__ */ r(
  "span",
  {
    role: a ? "img" : void 0,
    "aria-label": a,
    "aria-hidden": a ? void 0 : !0,
    title: a,
    "data-pulse": t,
    className: _("presence-dot inline-block h-2 w-2 shrink-0 rounded-full", es[e], n)
  }
), ts = /* @__PURE__ */ new Set(["", "unknown", "—"]);
function Fr(e) {
  return typeof e == "number" ? e : typeof e == "string" && /^\d+$/.test(e.trim()) ? parseInt(e, 10) : null;
}
function Or(e) {
  if (e == null) return;
  const t = String(e).trim();
  return ts.has(t) ? void 0 : t;
}
const as = {
  0: "Unknown",
  1: "eFuse (locked)",
  2: "Factory data",
  3: "Unprovisioned"
};
function rs(e) {
  const t = Fr(e);
  return t !== null ? as[t] : Or(e);
}
function ns(e) {
  if (Fr(e) === null)
    return Or(e);
}
const Qt = { official: "Official", community: "Community", local: "Local build" };
function lt(e) {
  const t = e.advanced_telemetry ?? {}, a = Bt(t.commit ?? t.git_commit), n = !!(a && a.endsWith("-dirty")), i = typeof t.official_build == "boolean" ? t.official_build : e.official_build, o = typeof t.is_community == "boolean" ? t.is_community : e.is_community;
  return { kind: n ? "local" : i === !0 ? "official" : i === !1 || o === !0 ? "community" : null, commit: a ? a.replace(/-dirty$/, "") : null, dirty: n };
}
const is = { stable: "Stable", prerelease: "Early access" };
function os(e) {
  const t = (e ?? "").trim().replace(/^v/i, "");
  return /^\d+\.\d+\.\d+/.test(t) ? /^\d+\.\d+\.\d+-/.test(t) ? "prerelease" : "stable" : null;
}
function et(e) {
  const { kind: t } = lt(e);
  if (t === "official") {
    const a = os(e.installed_version);
    return a ? is[a] : null;
  }
  return t ? Qt[t] : null;
}
const ss = {
  bootable: "Ready to revert",
  empty: "Empty",
  invalid: "Not a valid image",
  condemned: "Failed its trial"
}, ls = {
  none: null,
  rollback: "Rolled back after a failed trial",
  revert: "Reverted to the previous firmware",
  first_install: "First install",
  brand_switch: "AC brand changed",
  update: "Updated",
  downgrade: "Downgraded",
  rebuild: "Rebuilt"
}, cs = (e) => e.charAt(0).toUpperCase() + e.slice(1);
function Jt(e) {
  if (!e || !e.brand && !e.version) return null;
  const t = [e.brand ? cs(e.brand) : null, e.version].filter(Boolean).join(" "), a = Bt(e.commit);
  return a ? `${t} (${a})` : t;
}
function ds(e) {
  return e ? ss[e] ?? null : null;
}
function us(e) {
  return e ? ls[e] ?? null : null;
}
function hs(e) {
  if (!e) return "The adapter has not reported its previous firmware yet.";
  if (e.can_revert) {
    const t = Jt(e);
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
function ms(e) {
  return e.revert_changes_brand === !0 ? "The AC protocol will change, and the saved connection recipe will be reset." : null;
}
const z = Ht, Z = (e) => {
  if (e == null) return null;
  const t = String(e).trim();
  return t && t !== "unknown" && t !== "None" ? t : null;
}, ee = (...e) => {
  const t = e.filter(Boolean);
  return t.length ? t.join(" · ") : null;
}, ps = ["", "Weak", "Fair", "Good", "Excellent"], fs = {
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
    label: "Paused after repeated errors",
    tone: "warn",
    hint: "Retries automatically after a stable period."
  }
};
function gs(e) {
  return e.is_online === !1 || e.telemetry_state === "off" ? "Paused" : typeof e.effective_interval_s == "number" && e.effective_interval_s > 0 ? `Every ${e.effective_interval_s.toFixed(1)} s${e.is_focused ? " (live)" : ""}` : null;
}
function ea(e, t) {
  const a = e.advanced_telemetry || {}, n = e.is_online !== !1, i = e.recipe?.active ?? null, o = z(a.wifi_rssi ?? a.initial_rssi), s = pr(o), l = Re(e.last_seen, t, {
    withRelative: !0,
    fallback: e.last_seen_formatted ?? null
  }), c = String(a.bus_status || e.bus_status || "").toLowerCase(), u = fs[c] ?? (c ? { label: c.replace(/_/g, " ") } : null), d = z(a.framing_errors), m = z(a.parity_errors), f = z(a.fifo_overflows), h = z(a.break_detects), p = [d, m, f, h].reduce((xe, qr) => xe + (qr ?? 0), 0), g = [d, m, f, h].some((xe) => xe !== null), b = ee(Z(a.hvac_integration), Z(a.hvac_lib_version)), v = z(a.supply_voltage), w = a.power_fault === !0, x = z(a.brownouts), L = z(a.v_cold_mv), V = z(a.v_post_rf_mv), y = z(a.voltage_dip_mv), $ = z(a.peak_noise_mv), E = z(a.free_heap_kb), G = z(a.min_heap_kb), A = z(a.free_block_kb), P = z(a.heap_frag_pct), N = z(a.unstable_boots), M = z(a.internal_temp_c), D = Z(a.identity_status), H = D === "signed" || D === "genuine_calibrated" || D === "genuine_signed", I = D === "signed" || D === "genuine_calibrated" || D === "genuine_signed" ? "Signed" : D === "unsigned" ? "Unsigned" : D === "unknown_revision" ? "Unknown hardware revision" : D?.replace(/_/g, " ") ?? null, W = lt(e), J = e.previous_firmware, we = br(a.wifi_gate), ut = Z(e.board_rev) ?? (Z(a.board_rev) ? `Rev ${Z(a.board_rev)}` : null);
  return [
    {
      key: "connection",
      title: "Connection",
      fields: [
        { key: "status", label: "Status", value: n ? ee("Online", l && `updated ${l}`) : ee("Offline", l && `last seen ${l}`), tone: n ? void 0 : "warn", ok: n },
        {
          key: "wifi",
          label: "Wi‑Fi",
          value: s.raw ? `${ps[s.bars]} (${s.raw})` : null,
          tone: s.bars === 1 ? "warn" : void 0,
          ok: s.bars >= 3,
          hint: s.bars === 1 ? "Weak signal can delay commands. Consider moving the access point closer." : void 0
        },
        { key: "ip", label: "IP address", value: Z(e.host), code: !0 },
        { key: "wifi_check", label: "Wi‑Fi check", value: we?.label ?? null, tone: we?.tone, ok: we?.ok, hint: we?.hint, advanced: !0 },
        { key: "wifi_aps", label: "Networks seen", value: z(a.wifi_aps) !== null ? String(z(a.wifi_aps)) : null, advanced: !0 },
        { key: "wifi_own", label: "Your network visible", value: typeof a.wifi_own_ssid == "boolean" ? a.wifi_own_ssid ? "Yes" : "No" : null, advanced: !0 },
        { key: "wifi_reason", label: "Last Wi‑Fi disconnect code", value: z(a.wifi_last_reason) !== null ? String(z(a.wifi_last_reason)) : null, code: !0, advanced: !0 },
        { key: "uptime", label: "Running for", value: mr(z(a.uptime_s)) },
        { key: "refresh", label: "Refresh rate", value: gs(e), advanced: !0 },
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
          value: g ? p === 0 ? "None" : `${p}` : null,
          tone: p > 0 ? "warn" : void 0,
          ok: g && p === 0,
          hint: p > 0 ? ee(
            d ? `${d} framing` : null,
            m ? `${m} parity` : null,
            f ? `${f} overflow` : null,
            h ? `${h} line breaks` : null
          ) ?? void 0 : void 0
        },
        { key: "latency", label: "Response time", value: z(a.latency_ms) !== null ? `${z(a.latency_ms)} ms` : null },
        {
          key: "recipe",
          label: "Connection profile",
          // Firmware reports the recipe id in `recipe` (LAYERED builds) or `driver` (older builds).
          value: nt(e.recipe) ?? Z(a.recipe) ?? Z(a.driver)
        },
        { key: "inversion", label: "Line inversion", value: i ? Ce(i.uart) : null, advanced: !0 },
        {
          key: "format",
          label: "Data format",
          value: i ? Je(i.uart) : z(a.baud) !== null ? `${z(a.baud)} baud` : null,
          advanced: !0
        },
        { key: "library", label: "Protocol library", value: b, advanced: !0 },
        { key: "noise", label: "Peak line noise", value: $ !== null ? `${$} mV` : null, advanced: !0 }
      ]
    },
    {
      key: "power",
      title: "Power",
      fields: [
        {
          key: "supply",
          label: "Supply voltage",
          value: v !== null ? `${v.toFixed(2)} V` : null,
          tone: w ? "fault" : void 0,
          ok: v !== null && !w && qn(v).label === "OK",
          hint: w ? "Out of range. Check the cable and connector." : void 0
        },
        {
          key: "brownouts",
          label: "Brownouts",
          value: x !== null ? String(x) : null,
          tone: x && x > 0 ? "warn" : void 0,
          hint: x && x > 0 ? "The supply dipped low enough to reset the adapter." : void 0
        },
        { key: "cold", label: "Voltage at power-on", value: L !== null ? `${(L / 1e3).toFixed(2)} V` : null, advanced: !0 },
        { key: "post_rf", label: "Voltage with Wi‑Fi on", value: V !== null ? `${(V / 1e3).toFixed(2)} V` : null, advanced: !0 },
        { key: "dip", label: "Largest dip under load", value: y !== null ? `${y} mV` : null, tone: y !== null && y > 300 ? "warn" : void 0, advanced: !0 },
        { key: "divider", label: "ADC divider", value: Z(a.adc_divider), advanced: !0 },
        { key: "power_status", label: "Power status", value: Z(a.power_status)?.replace(/_/g, " ") ?? null, advanced: !0 }
      ]
    },
    {
      key: "firmware",
      title: "Firmware",
      fields: [
        { key: "version", label: "Version", value: ee(Z(e.installed_version), et(e)) },
        { key: "slot", label: "Running partition", value: Z(e.active_slot), code: !0 },
        {
          key: "trial",
          label: "Trial run",
          value: e.trial_active ? e.trial_extended ? "Waiting for Wi-Fi to confirm stability" : ee("Checking stability", e.trial_remaining_s ? `${e.trial_remaining_s} s left` : null) : null,
          advanced: !0
        },
        { key: "sealed", label: "Verified by", value: gr(a.seal_reason), advanced: !0 },
        { key: "prev_fw", label: "Previous firmware", value: ee(Jt(J), ds(J?.status)), advanced: !0 },
        { key: "last_change", label: "Last firmware change", value: us(J?.last_change), advanced: !0 },
        { key: "commit", label: "Commit", value: Bt(a.commit) ?? null, code: !0, advanced: !0 },
        { key: "branch", label: "Branch", value: Z(a.branch), code: !0, advanced: !0 },
        { key: "built", label: "Built", value: Kn(a.build_time, t), advanced: !0 },
        { key: "official", label: "Official build", value: W.kind === null ? null : W.kind === "official" ? "Yes" : W.kind === "local" ? "No (built from uncommitted changes)" : "No (community build)", ok: W.kind === "official", advanced: !0 },
        { key: "rollbacks", label: "Automatic rollbacks", value: z(a.rollback_cnt) !== null ? String(z(a.rollback_cnt)) : null, advanced: !0 }
      ]
    },
    {
      key: "hardware",
      title: "Hardware",
      fields: [
        { key: "board", label: "Board", value: ee(Z(a.board_name), ut) },
        { key: "mac", label: "MAC address", value: Z(e.mac), code: !0 },
        { key: "serial", label: "Serial number", value: Z(e.serial_number), code: !0 },
        { key: "identity", label: "Authenticity", value: I, ok: H, advanced: !0 },
        { key: "sku", label: "Hardware SKU", value: ns(a.hw_sku) ?? null, code: !0, advanced: !0 },
        { key: "batch", label: "Manufacturing batch", value: Z(a.mfg_batch), code: !0, advanced: !0 },
        { key: "id_source", label: "Identity source", value: rs(a.identity_source) ?? null, advanced: !0 },
        { key: "temp", label: "Chip temperature", value: M !== null ? `${M.toFixed(1)} °C` : null, tone: M !== null && M > 80 ? "warn" : void 0, advanced: !0 }
      ]
    },
    {
      key: "system",
      title: "System",
      fields: [
        { key: "reset", label: "Last restart reason", value: Z(a.reset_reason), advanced: !0 },
        { key: "boots", label: "Boot count", value: z(a.boot_count) !== null ? String(z(a.boot_count)) : null, advanced: !0 },
        { key: "unstable", label: "Crash restarts in a row", value: N !== null ? String(N) : null, tone: N && N > 0 ? "warn" : void 0, advanced: !0 },
        { key: "heap", label: "Free memory", value: ee(E !== null ? `${Math.round(E)} KB free` : null, G !== null ? `${Math.round(G)} KB lowest` : null), advanced: !0 },
        { key: "block", label: "Largest free block", value: ee(A !== null ? `${Math.round(A)} KB` : null, P !== null ? `${P}% fragmented` : null), advanced: !0 },
        { key: "verbose", label: "Verbose logging", value: e.is_verbose_debug === void 0 ? null : e.is_verbose_debug ? "On" : "Off", advanced: !0 },
        { key: "entry", label: "Config entry ID", value: Z(e.entry_id), code: !0, advanced: !0 },
        { key: "node", label: "Node ID", value: Z(e.node_id), code: !0, advanced: !0 }
      ]
    }
  ];
}
const bs = ["h-1.5", "h-2.5", "h-3.5", "h-[18px]"], Pr = ({
  rssi: e,
  showDbm: t = !1,
  className: a
}) => {
  const n = pr(e);
  if (n.bars === 0)
    return /* @__PURE__ */ r("span", { className: _("text-ha-muted", a), title: "Signal strength not reported", children: "—" });
  const i = /* @__PURE__ */ r(
    "span",
    {
      role: "img",
      "aria-label": `Wi-Fi ${n.label}`,
      title: n.label,
      className: _("inline-flex items-end gap-[2px] h-[18px]", n.color),
      children: bs.map((o, s) => /* @__PURE__ */ r("span", { className: _("w-[3px] rounded-[1px] bg-current", o, s >= n.bars && "opacity-25") }, s))
    }
  );
  return t ? /* @__PURE__ */ r("span", { className: _("inline-flex items-center gap-2", a), children: [
    i,
    /* @__PURE__ */ r("span", { className: "tabular-nums", children: n.raw })
  ] }) : /* @__PURE__ */ r("span", { className: a, children: i });
}, vs = [
  ["connection", "uptime", "Running for", "text"],
  ["connection", "wifi", "Wi‑Fi", "wifi"],
  ["bus", "link", "AC link", "text"],
  ["power", "supply", "Supply", "text"],
  ["connection", "ip", "IP address", "copy"],
  ["firmware", "slot", "Partition", "text"]
], ws = ({ field: e, kind: t, rssi: a }) => {
  const n = e?.value ?? null;
  if (n === null) return /* @__PURE__ */ r(me, { value: null });
  if (t === "copy") return /* @__PURE__ */ r(Jo, { value: n, label: e?.label, mono: !0 });
  if (t === "wifi")
    return /* @__PURE__ */ r(Pr, { rssi: a, showDbm: !0 });
  const i = e?.tone === "fault" ? "fault" : e?.tone === "warn" ? "warn" : e?.ok ? "ok" : null;
  return /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-2 min-w-0", children: [
    i && /* @__PURE__ */ r(st, { tone: i }),
    /* @__PURE__ */ r(
      "span",
      {
        className: _(
          "truncate select-text",
          e?.code && "font-mono",
          e?.tone === "warn" && "text-warn",
          e?.tone === "fault" && "text-fault"
        ),
        children: n
      }
    )
  ] });
}, xs = ({ node: e }) => {
  const t = k((o) => o.hass), a = X(() => ea(e, t), [e, t]), n = e.advanced_telemetry ?? {}, i = n.wifi_rssi ?? n.initial_rssi ?? null;
  return /* @__PURE__ */ r("dl", { className: "grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-3", children: vs.map(([o, s, l, c]) => /* @__PURE__ */ r("div", { className: "min-w-0", children: [
    /* @__PURE__ */ r("dt", { className: "text-xs text-ha-muted", children: l }),
    /* @__PURE__ */ r("dd", { className: "text-sm min-w-0", children: /* @__PURE__ */ r(ws, { field: a.find((u) => u.key === o)?.fields.find((u) => u.key === s), kind: c, rssi: i }) })
  ] }, `${o}.${s}`)) });
}, _s = ({
  items: e,
  label: t = "More actions",
  className: a
}) => {
  const [n, i] = C(!1), o = q(null);
  return B(() => {
    if (!n) return;
    const s = (c) => {
      const u = c.composedPath();
      o.current && !u.includes(o.current) && i(!1);
    }, l = (c) => {
      c.key === "Escape" && i(!1);
    };
    return window.addEventListener("pointerdown", s, !0), window.addEventListener("keydown", l), () => {
      window.removeEventListener("pointerdown", s, !0), window.removeEventListener("keydown", l);
    };
  }, [n]), /* @__PURE__ */ r("div", { ref: o, className: _("relative", a), children: [
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        "aria-label": t,
        title: t,
        "aria-haspopup": "menu",
        "aria-expanded": n,
        onClick: (s) => {
          s.stopPropagation(), i((l) => !l);
        },
        className: "allow-offline h-9 w-9 rounded-full flex items-center justify-center text-ha-muted hover:bg-ha-card-subtle hover:text-ha-text transition-colors",
        children: /* @__PURE__ */ r(To, { className: "h-5 w-5" })
      }
    ),
    n && /* @__PURE__ */ r(
      "div",
      {
        role: "menu",
        className: "absolute right-0 bottom-full mb-1 z-30 min-w-[220px] rounded-lg border border-ha-border bg-ha-card py-1 shadow-lg",
        children: e.map((s) => /* @__PURE__ */ r(O, { children: [
          s.separated && /* @__PURE__ */ r("div", { className: "my-1 h-px bg-ha-divider" }),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              role: "menuitem",
              disabled: s.disabled,
              onClick: (l) => {
                l.stopPropagation(), i(!1), s.onSelect();
              },
              className: _(
                "allow-offline w-full flex items-center gap-3 px-3 py-2 text-sm text-left transition-colors",
                "hover:bg-ha-card-subtle disabled:opacity-40 disabled:pointer-events-none",
                s.destructive ? "text-fault" : "text-ha-text"
              ),
              children: [
                s.icon && /* @__PURE__ */ r(s.icon, { className: "h-5 w-5 shrink-0 text-ha-muted" }),
                /* @__PURE__ */ r("span", { children: s.label })
              ]
            }
          )
        ] }, s.key))
      }
    )
  ] });
}, Na = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, Ca = hr, ys = (e, t) => (a) => {
  var n;
  if (t?.variants == null) return Ca(e, a?.class, a?.className);
  const { variants: i, defaultVariants: o } = t, s = Object.keys(i).map((u) => {
    const d = a?.[u], m = o?.[u];
    if (d === null) return null;
    const f = Na(d) || Na(m);
    return i[u][f];
  }), l = a && Object.entries(a).reduce((u, d) => {
    let [m, f] = d;
    return f === void 0 || (u[m] = f), u;
  }, {}), c = t == null || (n = t.compoundVariants) === null || n === void 0 ? void 0 : n.reduce((u, d) => {
    let { class: m, className: f, ...h } = d;
    return Object.entries(h).every((p) => {
      let [g, b] = p;
      return Array.isArray(b) ? b.includes({
        ...o,
        ...l
      }[g]) : {
        ...o,
        ...l
      }[g] === b;
    }) ? [
      ...u,
      m,
      f
    ] : u;
  }, []);
  return Ca(e, s, c, a?.class, a?.className);
}, ks = ys(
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
), S = ae(
  ({
    className: e,
    variant: t,
    size: a,
    isLoading: n = !1,
    loadingText: i,
    leftIcon: o,
    rightIcon: s,
    children: l,
    disabled: c,
    ...u
  }, d) => /* @__PURE__ */ r(
    "button",
    {
      ref: d,
      disabled: c || n,
      "aria-busy": n,
      className: _(ks({ variant: t, size: a, className: e })),
      ...u,
      children: n ? /* @__PURE__ */ r(O, { children: [
        /* @__PURE__ */ r(Q, { className: "h-3.5 w-3.5 animate-spin shrink-0 mr-1.5" }),
        /* @__PURE__ */ r("span", { children: i || l })
      ] }) : /* @__PURE__ */ r(O, { children: [
        o && /* @__PURE__ */ r("span", { className: "mr-1.5 shrink-0 inline-flex items-center", children: o }),
        l,
        s && /* @__PURE__ */ r("span", { className: "ml-1.5 shrink-0 inline-flex items-center", children: s })
      ] })
    }
  )
);
S.displayName = "Button";
function ct(e) {
  return k(
    (t) => e ? t.catalog?.brands.find((a) => a.key === e) : void 0
  );
}
function Er(e) {
  const t = k((i) => i.setActiveModal), a = e.is_online !== !1, n = De(e);
  return X(
    () => [
      {
        key: "change_ac",
        label: "Change AC brand",
        icon: Po,
        onSelect: () => t("change_ac", e),
        disabled: !a || n
      },
      {
        key: "version_history",
        label: "Version history",
        icon: Nr,
        onSelect: () => t("version_history", e),
        disabled: !e.brand
      },
      {
        key: "changelog",
        label: "What's new",
        icon: Yt,
        onSelect: () => t("changelog", e, e.update?.to_version ?? e.installed_version ?? void 0),
        disabled: !e.brand
      },
      {
        key: "restart",
        label: "Restart adapter",
        icon: qt,
        onSelect: () => t("restart", e),
        disabled: !a || n,
        separated: !0
      },
      {
        key: "settings",
        label: "Settings & notes",
        icon: Cr,
        onSelect: () => t("settings", e)
      }
    ],
    [e, a, n, t]
  );
}
const La = {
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
}, Ye = /(?:\u001b\[|(?<=\s|^|\(|\[)\[)(\d{1,2}(?:;\d{1,2})*)m/g;
function Aa(e) {
  return e ? e.replace(Ye, "") : "";
}
function Ns(e, t = "text-ha-text") {
  if (!e) return [];
  if (!e.includes("m") || !/\[\d/.test(e))
    return [{ text: e, className: t }];
  const a = [];
  let n = t, i = !1, o = 0;
  Ye.lastIndex = 0;
  let s;
  for (; (s = Ye.exec(e)) !== null; ) {
    const l = e.slice(o, s.index);
    l.length > 0 && a.push({
      text: l,
      className: n + (i ? " font-bold" : "")
    });
    const u = s[1].split(";").map((d) => parseInt(d, 10));
    for (const d of u)
      d === 0 ? (n = t, i = !1) : d === 1 ? i = !0 : d === 2 ? n = "text-ha-muted" : La[d] && (n = La[d]);
    o = Ye.lastIndex;
  }
  return o < e.length && a.push({
    text: e.slice(o),
    className: n + (i ? " font-bold" : "")
  }), a.length > 0 ? a : [{ text: e, className: t }];
}
function Cs(e = /* @__PURE__ */ new Date()) {
  const t = (a, n = 2) => String(a).padStart(n, "0");
  return `${t(e.getHours())}:${t(e.getMinutes())}:${t(e.getSeconds())}.${t(e.getMilliseconds(), 3)}`;
}
function Ls(e, t) {
  const a = k((D) => D.subscribeTerminal), n = k((D) => D.sendTerminalData), [i, o] = C([]), s = q(0), l = (D) => ({ ...D, id: s.current++ }), [c, u] = C("connecting"), [d, m] = C(""), [f, h] = C(!1), [p, g] = C(!1), [b, v] = C(""), [w, x] = C([]), [L, V] = C(-1), [y, $] = C(!1), E = e?.entry_id;
  B(() => {
    if (!E) return;
    o([]), u("connecting"), m(""), h(!1);
    let D, H = !0;
    return a(
      E,
      (I) => {
        H && o((W) => [...W.slice(-499), l(I)]);
      },
      (I) => {
        H && o(I.map(l));
      },
      (I, W) => {
        H && (u(I), W && m(W));
      }
    ).then((I) => {
      H ? D = I : I();
    }), () => {
      H = !1, D && D();
    };
  }, [t, E, a]);
  const G = K(() => {
    o([]);
  }, []), A = K(
    (D, H = !1) => {
      if (D.length === 0) return;
      const I = D.map((W) => {
        const J = Aa(W.text);
        return H ? `[${W.timestamp}] ${J}` : J;
      }).join(`
`);
      navigator.clipboard.writeText(I), g(!0), setTimeout(() => g(!1), 2e3);
    },
    []
  ), P = K(() => {
    if (i.length === 0) return;
    const H = i.map(
      (xe) => `[${xe.timestamp}] ${Aa(xe.text)}`
    ).join(`
`), I = new Blob([H], { type: "text/plain;charset=utf-8" }), W = URL.createObjectURL(I), J = document.createElement("a");
    J.href = W;
    const we = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-").slice(0, 19), ut = e?.clean_mac || e?.name || "openhvac";
    J.download = `diag_${ut}_${we}.log`, document.body.appendChild(J), J.click(), document.body.removeChild(J), URL.revokeObjectURL(W);
  }, [i, e]), N = K(
    async (D) => {
      const H = (D ?? b).trim();
      if (!(!H || !e || y)) {
        $(!0);
        try {
          const I = Cs();
          o((W) => [
            ...W.slice(-499),
            l({ timestamp: I, text: `> ${H}`, level: "tx" })
          ]), x((W) => [...W.slice(-49), H]), V(-1), await n(e.entry_id, H), D || v("");
        } finally {
          $(!1);
        }
      }
    },
    [b, e, y, n]
  ), M = K(
    (D) => {
      if (D.key === "ArrowUp") {
        if (D.preventDefault(), w.length === 0) return;
        const H = L === -1 ? w.length - 1 : Math.max(0, L - 1);
        V(H), v(w[H]);
      } else if (D.key === "ArrowDown") {
        if (D.preventDefault(), L === -1) return;
        const H = L + 1;
        H >= w.length ? (V(-1), v("")) : (V(H), v(w[H]));
      }
    },
    [w, L]
  );
  return {
    lines: i,
    connectionState: c,
    statusDetail: d,
    isPaused: f,
    setIsPaused: h,
    copied: p,
    commandInput: b,
    setCommandInput: v,
    isSending: y,
    handleClear: G,
    handleCopyLogs: A,
    handleExportLogs: P,
    handleSendCommand: N,
    handleInputKeyDown: M
  };
}
function As(e) {
  const [t, a] = C(""), [n, i] = C("all"), o = X(() => {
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
    filteredLines: o,
    resetFilters: () => {
      a(""), i("all");
    }
  };
}
function Ss({
  dependency: e,
  isPaused: t = !1,
  initialAutoScroll: a = !0
}) {
  const [n, i] = C(a), o = q(null), s = q(null), l = K(() => {
    const f = o.current;
    f && (f.scrollTop = f.scrollHeight, requestAnimationFrame(() => {
      o.current && (o.current.scrollTop = o.current.scrollHeight);
    }));
  }, []);
  B(() => {
    n && !t && l();
  }, [e, n, t, l]);
  const c = K((f) => {
    const h = o.current;
    if (h) {
      if (f.deltaY < 0)
        i(!1);
      else if (f.deltaY > 0) {
        const { scrollTop: p, scrollHeight: g, clientHeight: b } = h;
        g - Math.ceil(p) - b <= 25 && i(!0);
      }
    }
  }, []), u = K((f) => {
    f.touches.length > 0 && (s.current = f.touches[0].clientY);
  }, []), d = K((f) => {
    const h = o.current;
    if (!h || s.current === null || f.touches.length === 0) return;
    const p = f.touches[0].clientY, g = s.current - p;
    if (g < -10)
      i(!1);
    else if (g > 10) {
      const { scrollTop: b, scrollHeight: v, clientHeight: w } = h;
      v - Math.ceil(b) - w <= 25 && i(!0);
    }
  }, []), m = K(() => {
    i((f) => {
      const h = !f;
      return h && l(), h;
    });
  }, [l]);
  return {
    scrollContainerRef: o,
    autoScroll: n,
    setAutoScroll: i,
    scrollToBottom: l,
    handleWheel: c,
    handleTouchStart: u,
    handleTouchMove: d,
    toggleAutoScroll: m
  };
}
const Hs = ({
  connectionState: e,
  statusDetail: t,
  isPaused: a,
  onTogglePause: n,
  autoScroll: i,
  onToggleAutoScroll: o,
  wrapLines: s,
  onToggleWrap: l,
  showHaTimestamp: c,
  onToggleHaTimestamp: u,
  copied: d,
  onCopyLogs: m,
  hasLines: f,
  onExportLogs: h,
  onClear: p
}) => /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-1 sm:gap-1.5", children: [
  /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-mono border border-ha-border bg-ha-card-subtle", children: [
    e === "connected" && /* @__PURE__ */ r(O, { children: [
      /* @__PURE__ */ r("span", { className: "relative flex h-2 w-2", children: [
        /* @__PURE__ */ r("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-ok opacity-75" }),
        /* @__PURE__ */ r("span", { className: "relative inline-flex rounded-full h-2 w-2 bg-ok" })
      ] }),
      /* @__PURE__ */ r("span", { className: "text-ok text-xs sm:text-xs", children: "Online" })
    ] }),
    (e === "connecting" || e === "reconnecting") && /* @__PURE__ */ r(O, { children: [
      /* @__PURE__ */ r(Q, { className: "h-3 w-3 animate-spin text-warn" }),
      /* @__PURE__ */ r("span", { className: "text-warn capitalize text-xs sm:text-xs", children: [
        e,
        "..."
      ] })
    ] }),
    e === "disconnected" && /* @__PURE__ */ r(O, { children: [
      /* @__PURE__ */ r(xa, { className: "h-2 w-2 text-ha-muted" }),
      /* @__PURE__ */ r("span", { className: "text-ha-muted text-xs sm:text-xs", children: "Disconnected" })
    ] }),
    e === "error" && /* @__PURE__ */ r(O, { children: [
      /* @__PURE__ */ r(xa, { className: "h-2 w-2 text-fault" }),
      /* @__PURE__ */ r("span", { className: "text-fault text-xs sm:text-xs", title: t, children: "Error" })
    ] })
  ] }),
  /* @__PURE__ */ r(
    S,
    {
      variant: "outline",
      size: "sm",
      onClick: o,
      className: _(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border flex items-center gap-1 transition-colors",
        i ? "bg-info/15 text-info border-info/40 shadow-xs" : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-card-subtle hover:text-ha-text"
      ),
      title: i ? "Following newest lines (click to lock position)" : "Follow OFF (click to auto-scroll to newest lines)",
      children: [
        /* @__PURE__ */ r(_r, { className: _("h-3.5 w-3.5", i && "animate-pulse") }),
        /* @__PURE__ */ r("span", { className: "hidden sm:inline font-medium", children: i ? "Follow ON" : "Follow OFF" })
      ]
    }
  ),
  /* @__PURE__ */ r(
    S,
    {
      variant: "outline",
      size: "sm",
      onClick: n,
      className: _(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1",
        a ? "bg-warn/15 text-warn border-warn/30" : "bg-ha-card text-ha-text hover:bg-ha-card-subtle"
      ),
      title: a ? "Resume stream" : "Freeze stream for inspection",
      children: [
        a ? /* @__PURE__ */ r(Vo, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ r(Mo, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ r("span", { className: "hidden md:inline", children: a ? "Resume" : "Pause" })
      ]
    }
  ),
  /* @__PURE__ */ r(
    S,
    {
      variant: "outline",
      size: "sm",
      onClick: l,
      className: _(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1",
        s ? "bg-ha-card-subtle text-info border-info/30" : "bg-ha-card text-ha-muted hover:bg-ha-card-subtle hover:text-ha-text"
      ),
      title: "Toggle word wrap (keep disabled for aligned tables and hex frames)",
      children: [
        /* @__PURE__ */ r(Bo, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ r("span", { className: "hidden md:inline", children: s ? "Wrap ON" : "No Wrap" })
      ]
    }
  ),
  /* @__PURE__ */ r(
    S,
    {
      variant: "outline",
      size: "sm",
      onClick: u,
      className: _(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1",
        c ? "bg-ha-card-subtle text-info border-info/30" : "bg-ha-card text-ha-muted hover:bg-ha-card-subtle hover:text-ha-text"
      ),
      title: "Toggle Home Assistant arrival timestamps",
      children: [
        /* @__PURE__ */ r(yr, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ r("span", { className: "hidden lg:inline", children: c ? "HA Time ON" : "HA Time OFF" })
      ]
    }
  ),
  /* @__PURE__ */ r(
    S,
    {
      variant: "outline",
      size: "sm",
      onClick: m,
      disabled: !f,
      className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1",
      title: "Copy clean logs (ANSI escape codes stripped)",
      children: d ? /* @__PURE__ */ r(O, { children: [
        /* @__PURE__ */ r(ve, { className: "h-3.5 w-3.5 text-ok" }),
        /* @__PURE__ */ r("span", { className: "text-ok hidden sm:inline", children: "Copied" })
      ] }) : /* @__PURE__ */ r(O, { children: [
        /* @__PURE__ */ r(Zt, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ r("span", { className: "hidden sm:inline", children: "Copy" })
      ] })
    }
  ),
  /* @__PURE__ */ r(
    S,
    {
      variant: "outline",
      size: "sm",
      onClick: h,
      disabled: !f,
      className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1",
      title: "Download full log session file",
      children: [
        /* @__PURE__ */ r(Ho, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ r("span", { className: "hidden md:inline", children: "Export" })
      ]
    }
  ),
  /* @__PURE__ */ r(
    S,
    {
      variant: "outline",
      size: "sm",
      onClick: p,
      disabled: !f,
      className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1",
      title: "Clear terminal buffer",
      children: [
        /* @__PURE__ */ r(Eo, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ r("span", { className: "hidden sm:inline", children: "Clear" })
      ]
    }
  )
] }), Ts = ({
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
        className: _(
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
        className: _(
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
        className: _(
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
        className: _(
          "px-2 py-0.5 rounded text-xs font-medium transition-colors",
          t === "system" ? "bg-info/20 text-info border border-info/40" : "bg-ha-card-subtle text-ha-muted hover:text-info hover:bg-ha-border"
        ),
        children: "System"
      }
    )
  ] }),
  /* @__PURE__ */ r("div", { className: "relative min-w-[140px] sm:min-w-[200px]", children: [
    /* @__PURE__ */ r(Gt, { className: "absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-ha-muted pointer-events-none" }),
    /* @__PURE__ */ r(
      "input",
      {
        type: "text",
        value: n,
        onChange: (o) => i(o.target.value),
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
        children: /* @__PURE__ */ r(ot, { className: "h-3 w-3" })
      }
    )
  ] })
] }), zr = Ze.memo(
  ({ line: e, wrapLines: t, showHaTimestamp: a }) => {
    let n = "text-ha-text";
    e.level === "rx" ? n = "text-ok" : e.level === "tx" ? n = "text-info" : e.level === "error" ? n = "text-fault font-semibold" : e.level === "warn" ? n = "text-warn" : e.level === "system" && (n = "text-info");
    const i = Ns(e.text, n);
    return /* @__PURE__ */ r(
      "div",
      {
        className: _(
          "flex items-start gap-2 hover:bg-ha-card-subtle rounded px-1 group",
          // Wrapped rows reflow on every resize, so off-screen ones skip layout/paint. Not for unwrapped
          // rows: paint containment would clip long lines to the row box and kill horizontal scrolling.
          t ? "whitespace-pre-wrap break-words [content-visibility:auto] [contain-intrinsic-size:auto_15px]" : "whitespace-pre"
        ),
        children: [
          a && /* @__PURE__ */ r("span", { className: "text-ha-muted/50 select-none shrink-0 font-terminal text-xs leading-tight pt-0.5", children: e.timestamp }),
          /* @__PURE__ */ r("div", { className: "flex-1 font-terminal text-[11.5px] sm:text-[12px] leading-tight tracking-tight", children: i.map((o, s) => /* @__PURE__ */ r("span", { className: o.className, children: o.text }, s)) })
        ]
      }
    );
  }
);
zr.displayName = "TerminalLineRow";
const Ms = ({
  scrollRef: e,
  onWheel: t,
  onTouchStart: a,
  onTouchMove: n,
  lines: i,
  connectionState: o,
  host: s,
  port: l = 8888,
  fill: c = !1,
  wrapLines: u,
  showHaTimestamp: d,
  hasFilterActive: m,
  onResetFilters: f
}) => /* @__PURE__ */ r(
  "div",
  {
    ref: e,
    onWheel: t,
    onTouchStart: a,
    onTouchMove: n,
    className: _(
      "flex-1 min-w-0 max-w-full overflow-auto overscroll-contain rounded-lg p-2.5 sm:p-3 font-terminal text-xs select-text shadow-2xl border border-ha-border/80",
      "bg-[#070a11] text-slate-100",
      c ? "min-h-0 h-full" : "min-h-[260px] sm:min-h-[360px] max-h-[50vh] sm:max-h-[56vh]"
    ),
    children: i.length === 0 ? /* @__PURE__ */ r("div", { className: "h-full flex flex-col items-center justify-center text-ha-muted py-12 sm:py-16", children: o === "connecting" ? /* @__PURE__ */ r(O, { children: [
      /* @__PURE__ */ r(Q, { className: "h-6 w-6 animate-spin text-warn mb-2" }),
      /* @__PURE__ */ r("p", { className: "font-terminal text-xs", children: [
        "Connecting to ",
        s,
        ":",
        l,
        "..."
      ] }),
      /* @__PURE__ */ r("p", { className: "text-xs text-ha-muted/70 mt-1", children: "Opening raw TCP diagnostic stream socket on demand" })
    ] }) : m ? /* @__PURE__ */ r(O, { children: [
      /* @__PURE__ */ r(Gt, { className: "h-7 w-7 text-ha-muted/60 mb-2" }),
      /* @__PURE__ */ r("p", { className: "font-terminal text-xs", children: "No matching log lines found" }),
      /* @__PURE__ */ r(
        "button",
        {
          type: "button",
          onClick: f,
          className: "mt-2 text-xs text-info hover:underline",
          children: "Reset filters"
        }
      )
    ] }) : /* @__PURE__ */ r(O, { children: [
      /* @__PURE__ */ r(Lr, { className: "h-8 w-8 text-ha-muted/70 mb-2" }),
      /* @__PURE__ */ r("p", { className: "font-terminal text-xs", children: "Stream connected. Awaiting HVAC frames or telemetry..." })
    ] }) }) : (
      // Unwrapped lines make the list as wide as the longest one, so the screen scrolls horizontally
      // (touch, trackpad or shift+wheel) instead of cutting long frames off.
      /* @__PURE__ */ r("div", { className: _("space-y-0.5", !u && "w-max min-w-full"), children: i.map((h, p) => /* @__PURE__ */ r(
        zr,
        {
          line: h,
          wrapLines: u,
          showHaTimestamp: d
        },
        h.id ?? p
      )) })
    )
  }
), Vs = ({
  filteredCount: e,
  totalCount: t,
  isPaused: a,
  autoScroll: n,
  onToggleAutoScroll: i,
  port: o = 8888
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
      o
    ] }),
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: i,
        className: _(
          "hover:underline flex items-center gap-1",
          n ? "text-info" : "text-ha-muted"
        ),
        children: [
          /* @__PURE__ */ r(_r, { className: "h-3 w-3" }),
          /* @__PURE__ */ r("span", { children: n ? "Follow ON" : "Follow OFF" })
        ]
      }
    )
  ] })
] }), $s = ({
  commandInput: e,
  onCommandInputChange: t,
  onKeyDown: a,
  onSendCommand: n,
  isConnected: i,
  isSending: o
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
      onSubmit: (s) => {
        s.preventDefault(), n();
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
              onChange: (s) => t(s.target.value),
              onKeyDown: a,
              placeholder: "Type command (e.g. status) and press Enter...",
              disabled: !i || o,
              className: "w-full pl-7 pr-3 py-2 bg-ha-bg border border-ha-border rounded-lg text-xs font-terminal text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-ha-primary focus:ring-1 focus:ring-ha-primary/30 disabled:opacity-50"
            }
          )
        ] }),
        /* @__PURE__ */ r(
          S,
          {
            type: "submit",
            size: "sm",
            disabled: !i || !e.trim() || o,
            className: "h-9 px-3 sm:px-4 bg-ok hover:bg-ok text-white text-xs font-medium rounded-lg shrink-0 flex items-center gap-1.5",
            children: [
              o ? /* @__PURE__ */ r(Q, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ r(Fo, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ r("span", { className: "hidden sm:inline", children: "Send" })
            ]
          }
        )
      ]
    }
  )
] }), Rs = ({
  node: e,
  fill: t = !1,
  className: a
}) => {
  const n = Ls(e, !0), { searchQuery: i, setSearchQuery: o, activeFilter: s, setActiveFilter: l, filteredLines: c, resetFilters: u } = As(n.lines), [d, m] = C(!1), [f, h] = C(!1), p = Ss({
    dependency: c.length,
    isPaused: n.isPaused,
    initialAutoScroll: !0
  });
  return /* @__PURE__ */ r("div", { className: _("flex flex-col gap-2 min-h-0 min-w-0", t && "h-full", a), children: [
    /* @__PURE__ */ r(
      Hs,
      {
        connectionState: n.connectionState,
        statusDetail: n.statusDetail,
        isPaused: n.isPaused,
        onTogglePause: () => n.setIsPaused((g) => !g),
        autoScroll: p.autoScroll,
        onToggleAutoScroll: p.toggleAutoScroll,
        wrapLines: d,
        onToggleWrap: () => m((g) => !g),
        showHaTimestamp: f,
        onToggleHaTimestamp: () => h((g) => !g),
        copied: n.copied,
        onCopyLogs: () => n.handleCopyLogs(c, f),
        hasLines: c.length > 0,
        onExportLogs: n.handleExportLogs,
        onClear: n.handleClear
      }
    ),
    /* @__PURE__ */ r(
      Ts,
      {
        totalCount: n.lines.length,
        activeFilter: s,
        onFilterChange: l,
        searchQuery: i,
        onSearchChange: o
      }
    ),
    /* @__PURE__ */ r("div", { className: _("flex flex-col", t ? "flex-1 min-h-0" : "flex-1"), children: /* @__PURE__ */ r(
      Ms,
      {
        scrollRef: p.scrollContainerRef,
        onWheel: p.handleWheel,
        onTouchStart: p.handleTouchStart,
        onTouchMove: p.handleTouchMove,
        lines: c,
        connectionState: n.connectionState,
        host: e.host,
        port: e.diag_port,
        fill: t,
        wrapLines: d,
        showHaTimestamp: f,
        hasFilterActive: i !== "" || s !== "all",
        onResetFilters: u
      }
    ) }),
    /* @__PURE__ */ r(
      Vs,
      {
        filteredCount: c.length,
        totalCount: n.lines.length,
        isPaused: n.isPaused,
        autoScroll: p.autoScroll,
        onToggleAutoScroll: p.toggleAutoScroll,
        port: e.diag_port
      }
    ),
    /* @__PURE__ */ r(
      $s,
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
}, Ir = ({
  open: e,
  onClose: t,
  title: a,
  description: n,
  icon: i,
  iconContainerClass: o = "bg-warn/10 text-warn border border-warn/20",
  confirmLabel: s,
  confirmingLabel: l,
  confirmedLabel: c,
  confirmButtonClass: u = "bg-warn hover:bg-warn/90 text-primary-foreground",
  onConfirm: d
}) => {
  const [m, f] = C(!1), [h, p] = C(!1), g = () => {
    m || (p(!1), t());
  };
  return /* @__PURE__ */ r(
    le,
    {
      open: e,
      onOpenChange: g,
      size: "sm",
      icon: i,
      iconClassName: o,
      title: a,
      subtitle: n,
      footer: /* @__PURE__ */ r("div", { className: "flex items-center justify-end gap-2 w-full", children: [
        /* @__PURE__ */ r(
          S,
          {
            variant: "outline",
            size: "sm",
            disabled: m,
            onClick: g,
            className: "text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ r(
          S,
          {
            size: "sm",
            disabled: m || h,
            onClick: async () => {
              f(!0);
              try {
                await d(), p(!0), setTimeout(() => {
                  g();
                }, 1200);
              } finally {
                f(!1);
              }
            },
            className: `text-xs font-medium flex items-center gap-1.5 transition-colors ${u}`,
            children: [
              m ? /* @__PURE__ */ r(Q, { className: "h-3.5 w-3.5 animate-spin" }) : h ? /* @__PURE__ */ r(ve, { className: "h-3.5 w-3.5 text-ok" }) : null,
              /* @__PURE__ */ r("span", { children: h ? c : m ? l : s })
            ]
          }
        )
      ] })
    }
  );
}, Ds = ({ node: e, onClose: t }) => {
  const a = k((n) => n.restartNode);
  return /* @__PURE__ */ r(
    Ir,
    {
      open: !0,
      onClose: t,
      icon: /* @__PURE__ */ r(qt, { className: "h-5 w-5" }),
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
}, Fs = ({ node: e, onClose: t }) => {
  const a = k((o) => o.rollbackNode), n = e.previous_firmware, i = n ? ms(n) : null;
  return /* @__PURE__ */ r(
    Ir,
    {
      open: !0,
      onClose: t,
      icon: /* @__PURE__ */ r(Se, { className: "h-5 w-5" }),
      iconContainerClass: "bg-fault/10 text-fault border border-fault/20",
      title: "Go back to the previous firmware?",
      description: /* @__PURE__ */ r(O, { children: [
        "The adapter will switch to ",
        Jt(n) ?? "the firmware in its other slot",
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
}, dt = ae(
  ({
    checked: e = !1,
    onCheckedChange: t,
    disabled: a = !1,
    id: n,
    size: i = "default",
    activeColorClass: o = "bg-ha-primary border-ha-primary",
    className: s,
    "aria-label": l
  }, c) => {
    const u = () => {
      a || t?.(!e);
    }, d = (f) => {
      a || (f.key === " " || f.key === "Enter") && (f.preventDefault(), t?.(!e));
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
        className: _(
          "peer relative inline-flex shrink-0 cursor-pointer items-center rounded-full border transition-colors select-none",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-ha-primary focus-visible:ring-offset-1 focus-visible:ring-offset-ha-card",
          m ? "h-4 w-7 border-transparent" : "h-5 w-9 border-transparent",
          e ? o : "bg-ha-card-subtle border-ha-border hover:border-ha-border/80",
          a && "cursor-not-allowed opacity-50",
          s
        ),
        children: /* @__PURE__ */ r(
          "span",
          {
            className: _(
              "pointer-events-none block rounded-full bg-white shadow-sm ring-0 transition-transform duration-150 ease-in-out",
              m ? _("h-3 w-3", e ? "translate-x-3.5" : "translate-x-0.5") : _("h-4 w-4", e ? "translate-x-[18px]" : "translate-x-0.5")
            )
          }
        )
      }
    );
  }
);
dt.displayName = "Switch";
const Os = ({
  indoorModel: e,
  setIndoorModel: t,
  outdoorModel: a,
  setOutdoorModel: n,
  locationTag: i,
  setLocationTag: o,
  customNotes: s,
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
          onChange: (u) => o(u.target.value),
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
        value: s,
        onChange: (u) => l(u.target.value),
        placeholder: "Record installation dates, refrigerant line checks, wiring revisions, or maintenance logs...",
        rows: c,
        className: "w-full px-2.5 py-2 rounded-lg bg-ha-bg border border-ha-border text-ha-text text-xs focus:outline-none focus:border-ha-primary transition-colors"
      }
    )
  ] })
] });
function Ps(e) {
  const t = k((v) => v.saveNodeMetadata), [a, n] = C(""), [i, o] = C(""), [s, l] = C(""), [c, u] = C(""), [d, m] = C(!1), [f, h] = C(!1), [p, g] = C(null);
  B(() => {
    e && (n(e.indoor_model || ""), o(e.outdoor_model || ""), l(e.location_tag || ""), u(e.custom_notes || ""), h(!1), g(null));
  }, [e]);
  const b = K(async () => {
    if (!e) return !1;
    m(!0), h(!1), g(null);
    try {
      const v = await t(e.entry_id, {
        indoor_model: a.trim(),
        outdoor_model: i.trim(),
        location_tag: s.trim(),
        custom_notes: c.trim()
      });
      return v && (h(!0), setTimeout(() => h(!1), 2500)), v;
    } catch (v) {
      return g(Tt(v, "Failed to save field notes.")), !1;
    } finally {
      m(!1);
    }
  }, [e, a, i, s, c, t]);
  return {
    indoorModel: a,
    setIndoorModel: n,
    outdoorModel: i,
    setOutdoorModel: o,
    locationTag: s,
    setLocationTag: l,
    customNotes: c,
    setCustomNotes: u,
    isSaving: d,
    saveSuccess: f,
    errorMessage: p,
    saveMetadata: b
  };
}
const Br = ({ node: e, onSaved: t, onCancel: a }) => {
  const n = k(
    (y) => e ? !!y.isTogglingVerboseDebug[e.entry_id] : !1
  ), i = k((y) => y.setVerboseDebug), {
    indoorModel: o,
    setIndoorModel: s,
    outdoorModel: l,
    setOutdoorModel: c,
    locationTag: u,
    setLocationTag: d,
    customNotes: m,
    setCustomNotes: f,
    saveMetadata: h
  } = Ps(e), [p, g] = C(!1), [b, v] = C(!1), [w, x] = C(null);
  B(() => {
    x(null), v(!1);
  }, [e.entry_id]);
  const L = async (y) => {
    if (e.is_online)
      try {
        await i(e.entry_id, y);
      } catch ($) {
        x(Tt($, "Failed to toggle debug logging."));
      }
  }, V = async () => {
    g(!0), x(null), v(!1);
    try {
      await h() ? (v(!0), setTimeout(() => {
        v(!1), t?.();
      }, 1200)) : x("Failed to save configuration to Home Assistant backend.");
    } catch (y) {
      x(Tt(y, "An unexpected error occurred while saving."));
    } finally {
      g(!1);
    }
  };
  return /* @__PURE__ */ r("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ r("div", { className: "space-y-6 py-2 select-text", children: [
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("div", { className: "flex items-center gap-2 pb-2 border-b border-ha-border", children: [
          /* @__PURE__ */ r(No, { className: "h-4 w-4 text-info" }),
          /* @__PURE__ */ r("h3", { className: "text-xs font-semibold text-ha-text uppercase tracking-wider", children: "Protocol Diagnostics" })
        ] }),
        /* @__PURE__ */ r(
          Qo,
          {
            icon: /* @__PURE__ */ r(So, { className: "h-4 w-4 text-warn" }),
            title: "Verbose Protocol Debugging",
            description: "Stream raw UART packet frames, byte dumps, and internal state transitions over TCP port 8888. Automatically reverts to OFF when panel closes.",
            noBorder: !0,
            badge: e.is_verbose_debug ? /* @__PURE__ */ r("span", { className: "text-xs uppercase font-mono px-1.5 py-0.5 rounded bg-warn/20 text-warn border border-warn/40 flex items-center gap-1", children: [
              /* @__PURE__ */ r("span", { className: "h-1.5 w-1.5 rounded-full bg-warn animate-pulse" }),
              "Active"
            ] }) : void 0,
            children: /* @__PURE__ */ r(
              dt,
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
          /* @__PURE__ */ r(Yt, { className: "h-4 w-4 text-info" }),
          /* @__PURE__ */ r("h3", { className: "text-xs font-semibold text-ha-text uppercase tracking-wider", children: "Physical Installation & Field Notes" })
        ] }),
        /* @__PURE__ */ r(
          Os,
          {
            indoorModel: o,
            setIndoorModel: s,
            outdoorModel: l,
            setOutdoorModel: c,
            locationTag: u,
            setLocationTag: d,
            customNotes: m,
            setCustomNotes: f
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ r("div", { className: "pt-3 border-t border-ha-border", children: /* @__PURE__ */ r("div", { className: "w-full flex flex-col sm:flex-row items-center justify-between gap-3", children: [
      /* @__PURE__ */ r("div", { className: "text-xs min-h-5 flex items-center", children: [
        b && /* @__PURE__ */ r("span", { className: "text-ok flex items-center gap-1.5 font-medium animate-in fade-in", children: [
          /* @__PURE__ */ r(Pe, { className: "h-4 w-4" }),
          "Settings saved permanently to Home Assistant host."
        ] }),
        w && /* @__PURE__ */ r("span", { className: "text-fault flex items-center gap-1.5 font-medium animate-in fade-in", children: [
          /* @__PURE__ */ r(it, { className: "h-4 w-4 shrink-0" }),
          w
        ] })
      ] }),
      /* @__PURE__ */ r("div", { className: "flex items-center gap-2 self-end sm:self-center", children: [
        a && /* @__PURE__ */ r(
          S,
          {
            variant: "outline",
            size: "sm",
            disabled: p,
            onClick: a,
            className: "border-ha-border bg-ha-card text-ha-muted hover:text-ha-text",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ r(
          S,
          {
            size: "sm",
            isLoading: p,
            loadingText: "Saving...",
            onClick: V,
            leftIcon: /* @__PURE__ */ r(Do, { className: "h-4 w-4" }),
            className: "bg-ha-primary hover:bg-info/90 text-primary-foreground font-medium",
            children: "Save Settings"
          }
        )
      ] })
    ] }) })
  ] });
}, Es = ({ open: e, onClose: t, node: a }) => !e || !a ? null : /* @__PURE__ */ r(
  le,
  {
    open: e,
    onOpenChange: t,
    size: "lg",
    icon: /* @__PURE__ */ r(Cr, { className: "h-5 w-5 text-info" }),
    title: `Controller Settings (${a.mac_suffix})`,
    subtitle: `${a.name || "OpenHVAC Controller"} • IP: ${a.host || "Unknown"}`,
    badge: /* @__PURE__ */ r("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-ha-card-subtle text-ha-text border border-ha-border", children: a.brand ? a.brand.toUpperCase() : "UNASSIGNED" }),
    children: /* @__PURE__ */ r(Br, { node: a, onSaved: t, onCancel: t })
  }
), zs = ["preflight", "downloading", "verifying", "flashing"];
function Is(e) {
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
function Bs(e) {
  const [t, a] = C(null), n = q(e);
  n.current = e;
  const i = q(e.ota_in_progress);
  return B(() => {
    e.ota_in_progress ? a(null) : i.current && a(Is(n.current)), i.current = e.ota_in_progress;
  }, [e.ota_in_progress]), { result: t, dismiss: () => a(null) };
}
const js = {
  ok: "border-ok/30 bg-ok/10",
  warn: "border-warn/30 bg-warn/10"
}, Us = { ok: Pe, warn: Se }, Ws = { ok: "text-ok", warn: "text-warn" }, Zs = ({ node: e }) => {
  const t = k((c) => c.cancelFlash), { result: a, dismiss: n } = Bs(e), i = q(null), o = e.recipe?.state === "applying" || e.recipe?.state === "awaiting_ac", s = e.ota_in_progress || !!e.action_in_progress || o;
  if (B(() => {
    (s || a) && i.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [s, a]), !s && !a) return null;
  if (e.ota_in_progress)
    return /* @__PURE__ */ r("div", { ref: i, className: "rounded-lg border border-info/30 bg-info/5 p-3 space-y-3", role: "status", children: [
      /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-3", children: [
        /* @__PURE__ */ r("h4", { className: "text-sm font-medium", children: "Updating firmware" }),
        e.ota_state && zs.includes(e.ota_state) && /* @__PURE__ */ r(S, { variant: "ghost", size: "sm", onClick: () => t(e.entry_id), children: "Cancel" })
      ] }),
      /* @__PURE__ */ r(Kt, { state: e.ota_state, progress: e.ota_progress, probationS: e.trial_remaining_s, extended: e.trial_extended }),
      e.ota_state === "flashing" && /* @__PURE__ */ r(Ve, { value: e.ota_progress, className: "h-1.5 border-0" }),
      /* @__PURE__ */ r("p", { className: "text-xs text-ha-muted", children: "Keep the adapter powered. Your AC keeps running." })
    ] });
  if (e.action_in_progress) {
    const c = e.action_state && fi[e.action_state] || "Working", u = e.action_progress ?? 0;
    return /* @__PURE__ */ r("div", { ref: i, className: "rounded-lg border border-info/30 bg-info/5 p-3 space-y-2", role: "status", children: [
      /* @__PURE__ */ r("p", { className: "flex items-center gap-2 text-sm font-medium", children: [
        /* @__PURE__ */ r(Q, { className: "h-4 w-4 animate-spin text-info" }),
        c,
        "…"
      ] }),
      u > 0 && /* @__PURE__ */ r(Ve, { value: u, className: "h-1.5 border-0" })
    ] });
  }
  if (o)
    return /* @__PURE__ */ r("div", { ref: i, className: "rounded-lg border border-info/30 bg-info/5 p-3", role: "status", children: /* @__PURE__ */ r("p", { className: "flex items-center gap-2 text-sm font-medium", children: [
      /* @__PURE__ */ r(Q, { className: "h-4 w-4 animate-spin text-info" }),
      e.recipe?.state === "awaiting_ac" ? "Waiting for your AC to answer…" : "Applying connection settings…"
    ] }) });
  const l = Us[a.tone];
  return /* @__PURE__ */ r(
    "div",
    {
      ref: i,
      role: "status",
      className: _("flex items-start gap-3 rounded-lg border p-3", js[a.tone]),
      children: [
        /* @__PURE__ */ r(l, { className: _("h-5 w-5 shrink-0 mt-0.5", Ws[a.tone]) }),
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
            children: /* @__PURE__ */ r(ot, { className: "h-4 w-4" })
          }
        )
      ]
    }
  );
}, Ys = ["ota", "recipe", "action"], qs = ({ node: e }) => {
  const t = k((n) => n.dismissFailure), a = Ys.map((n) => e.failures?.[n]).filter((n) => n !== void 0);
  return a.length === 0 ? null : /* @__PURE__ */ r("div", { className: "space-y-2", role: "status", children: a.map((n) => {
    const { title: i, hint: o } = Wt(n);
    return /* @__PURE__ */ r(
      Zo,
      {
        variant: "error",
        icon: /* @__PURE__ */ r(it, { className: "h-5 w-5" }),
        title: i,
        description: o,
        actions: /* @__PURE__ */ r(S, { variant: "ghost", size: "sm", onClick: () => t(e, n.process), children: "Dismiss" })
      },
      n.process
    );
  }) });
}, Sa = 233, Ha = 2882360370, Gs = 1330140739, Ks = 1984 * 1024, Xs = ["linkerlabs.openhvac", "openhvac"];
function ce(e, t, a) {
  const n = [];
  for (let i = 0; i < a; i++) {
    const o = e.getUint8(t + i);
    if (o === 0) break;
    n.push(o);
  }
  return String.fromCharCode(...n).trim();
}
async function Qs(e) {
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
  if (t > Ks)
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
  const a = Math.min(t, 256 * 1024), i = await e.slice(0, a).arrayBuffer(), o = new DataView(i), s = o.getUint8(0);
  if (s !== Sa)
    return {
      isValid: !1,
      projectName: "unknown",
      version: "unknown",
      brand: "unknown",
      buildTimestamp: "unknown",
      idfVersion: "unknown",
      elfSha256: "—",
      fileSize: t,
      rejectionReason: `Invalid ESP32 image header: expected magic byte 0x${Sa.toString(16).toUpperCase()}, found 0x${s.toString(16).toUpperCase()}.`
    };
  let l = -1;
  const c = a - 176;
  for (let x = 32; x <= c; x += 4)
    if (o.getUint32(x, !0) === Ha) {
      l = x;
      break;
    }
  if (l === -1) {
    for (let x = 0; x <= c; x++)
      if (o.getUint32(x, !0) === Ha) {
        l = x;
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
  const u = ce(o, l + 16, 32), d = ce(o, l + 48, 32), m = ce(o, l + 80, 16), f = ce(o, l + 96, 16), h = ce(o, l + 112, 32);
  let p = "";
  for (let x = 0; x < 32; x++) {
    const L = o.getUint8(l + 144 + x);
    p += L.toString(16).padStart(2, "0");
  }
  const g = d.toLowerCase();
  if (!Xs.some(
    (x) => g === x || g.startsWith(`${x}.`) || g.startsWith(`${x}-`)
  ))
    return {
      isValid: !1,
      projectName: d || "unknown",
      version: u || "unknown",
      brand: "unknown",
      buildTimestamp: `${f} ${m}`.trim() || "unknown",
      idfVersion: h || "unknown",
      elfSha256: p,
      fileSize: t,
      rejectionReason: `Foreign project binary rejected ('${d || "unknown"}'). Only official LinkerLabs OpenHVAC firmware ('linkerlabs.openhvac') is allowed.`
    };
  let v = "universal", w = u;
  for (let x = 0; x <= a - 80; x += 4)
    if (o.getUint32(x, !0) === Gs) {
      const L = ce(o, x + 8, 16), V = ce(o, x + 24, 16);
      L && (v = L), V && (w = V);
      break;
    }
  return {
    isValid: !0,
    projectName: d,
    version: w || "custom",
    brand: v,
    buildTimestamp: `${f} ${m}`.trim() || "unknown",
    idfVersion: h,
    elfSha256: p,
    fileSize: t
  };
}
function Js(e, t) {
  const a = k((V) => V.hass), n = k((V) => V.fetchFleet), [i, o] = C(null), [s, l] = C(null), [c, u] = C(!1), [d, m] = C(!1), [f, h] = C(0), [p, g] = C(null), [b, v] = C(null), w = K(async (V) => {
    o(V), g(null), v(null), u(!0);
    try {
      const y = await Qs(V);
      l(y), y.isValid || g(y.rejectionReason || "Invalid firmware image.");
    } catch (y) {
      const $ = y instanceof Error ? y.message : String(y);
      g(`Failed to inspect binary: ${$}`), l(null);
    } finally {
      u(!1);
    }
  }, []), x = K(() => {
    o(null), l(null), g(null), v(null), h(0), m(!1);
  }, []), L = K(async () => {
    if (!(!i || !s || !s.isValid || !e || !a)) {
      m(!0), g(null), h(0);
      try {
        const V = a.auth;
        let y = "";
        if (typeof V?.getAccessToken == "function")
          try {
            y = await V.getAccessToken();
          } catch (A) {
            console.warn("[OpenHVAC] Failed to refresh access token via auth.getAccessToken():", A);
          }
        y || (y = V?.data?.access_token || V?.accessToken || V?._accessToken || "");
        const $ = new FormData();
        $.append("file", i, i.name);
        const E = await new Promise((A, P) => {
          const N = new XMLHttpRequest();
          N.open("POST", "/api/linkerlabs/ota_upload", !0), y && N.setRequestHeader("Authorization", `Bearer ${y}`), N.upload.onprogress = (M) => {
            if (M.lengthComputable) {
              const D = Math.min(100, Math.round(M.loaded / M.total * 100));
              h(D);
            }
          }, N.onload = () => {
            if (N.status >= 200 && N.status < 300)
              try {
                const M = JSON.parse(N.responseText);
                M.success && M.staging_id ? A(M.staging_id) : P(new Error(M.message || M.error || "Upload failed"));
              } catch {
                P(new Error("Invalid response from server"));
              }
            else
              try {
                const M = JSON.parse(N.responseText);
                P(new Error(M.message || M.error || `HTTP ${N.status}`));
              } catch {
                P(new Error(`Server upload rejected with HTTP ${N.status}`));
              }
          }, N.onerror = () => {
            P(new Error("Network connection error during upload"));
          }, N.send($);
        }), G = await Y(a, {
          type: "linkerlabs/fleet/flash_manual",
          entry_id: e.entry_id,
          staging_id: E
        });
        if (!G || G.success === !1)
          throw new Error("Failed to initiate OTA flashing task on node");
        await n(!0), t && t();
      } catch (V) {
        const y = V instanceof Error ? V.message : String(V);
        g(y);
      } finally {
        m(!1);
      }
    }
  }, [i, s, e, a, n, t]);
  return {
    file: i,
    inspection: s,
    isInspecting: c,
    isUploading: d,
    uploadProgress: f,
    error: p,
    successMessage: b,
    handleSelectFile: w,
    handleClear: x,
    handleUploadAndFlash: L
  };
}
const Be = ({ label: e, value: t, mono: a }) => /* @__PURE__ */ r("div", { className: "min-w-0", children: [
  /* @__PURE__ */ r("dt", { className: "text-xs text-ha-muted", children: e }),
  /* @__PURE__ */ r("dd", { className: _("text-sm truncate", a && "font-mono"), title: t, children: t })
] }), el = ({ node: e, onDone: t }) => {
  const a = q(null), [n, i] = C(!1), {
    file: o,
    inspection: s,
    isInspecting: l,
    isUploading: c,
    uploadProgress: u,
    error: d,
    handleSelectFile: m,
    handleClear: f,
    handleUploadAndFlash: h
  } = Js(e, () => {
    f(), t();
  }), p = e.is_online === !1, g = !!(o && s?.isValid), b = () => {
    f(), t();
  };
  return /* @__PURE__ */ r("div", { className: "space-y-3 rounded-lg border border-ha-border bg-ha-card-subtle/40 p-3", children: [
    /* @__PURE__ */ r(
      "input",
      {
        ref: a,
        type: "file",
        accept: ".ota.bin",
        className: "hidden",
        onChange: (w) => {
          const x = w.target.files?.[0];
          x && m(x);
        }
      }
    ),
    p && /* @__PURE__ */ r("p", { className: "flex items-center gap-2 text-sm text-fault", children: [
      /* @__PURE__ */ r(bt, { className: "h-4 w-4 shrink-0" }),
      " The adapter is offline. Power it on to install."
    ] }),
    !o && /* @__PURE__ */ r(
      "div",
      {
        role: "button",
        tabIndex: 0,
        onClick: () => a.current?.click(),
        onKeyDown: (w) => (w.key === "Enter" || w.key === " ") && a.current?.click(),
        onDragOver: (w) => {
          w.preventDefault(), i(!0);
        },
        onDragLeave: () => i(!1),
        onDrop: (w) => {
          w.preventDefault(), i(!1);
          const x = w.dataTransfer?.files?.[0];
          x && m(x);
        },
        className: _(
          "flex flex-col items-center gap-1.5 rounded-lg border-2 border-dashed px-4 py-6 text-center cursor-pointer transition-colors",
          n ? "border-ha-primary bg-ha-primary/10" : "border-ha-border hover:border-ha-primary/60"
        ),
        children: [
          /* @__PURE__ */ r(Io, { className: "h-7 w-7 text-ha-primary" }),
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
      /* @__PURE__ */ r(Q, { className: "h-4 w-4 animate-spin text-info" }),
      " Checking the file…"
    ] }),
    o && !l && s && !s.isValid && /* @__PURE__ */ r("div", { className: "space-y-2", children: [
      /* @__PURE__ */ r("p", { className: "flex gap-2 text-sm text-fault", children: [
        /* @__PURE__ */ r(bt, { className: "h-4 w-4 shrink-0 mt-0.5" }),
        /* @__PURE__ */ r("span", { children: [
          /* @__PURE__ */ r("span", { className: "font-medium", children: "This file can't be installed." }),
          " ",
          s.rejectionReason
        ] })
      ] }),
      /* @__PURE__ */ r(S, { variant: "outline", size: "sm", onClick: f, children: "Choose a different file" })
    ] }),
    o && !l && s?.isValid && /* @__PURE__ */ r("div", { className: "space-y-3", children: [
      /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2", children: [
        /* @__PURE__ */ r("p", { className: "flex items-center gap-2 min-w-0 text-sm font-medium", children: [
          /* @__PURE__ */ r(Pe, { className: "h-4 w-4 shrink-0 text-ok" }),
          /* @__PURE__ */ r("span", { className: "truncate", children: o.name }),
          /* @__PURE__ */ r("span", { className: "text-xs font-normal text-ha-muted shrink-0", children: Gn(s.fileSize) })
        ] }),
        !c && /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            onClick: f,
            title: "Remove file",
            "aria-label": "Remove file",
            className: "shrink-0 p-1 rounded text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle",
            children: /* @__PURE__ */ r(ot, { className: "h-4 w-4" })
          }
        )
      ] }),
      /* @__PURE__ */ r("dl", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: [
        /* @__PURE__ */ r(Be, { label: "Version", value: s.version, mono: !0 }),
        /* @__PURE__ */ r(Be, { label: "AC brand", value: s.brand }),
        /* @__PURE__ */ r(Be, { label: "Built", value: s.buildTimestamp }),
        /* @__PURE__ */ r(Be, { label: "Signature", value: s.projectName, mono: !0 })
      ] }),
      /* @__PURE__ */ r("p", { className: "flex items-center gap-1.5 text-xs text-ha-muted", children: [
        /* @__PURE__ */ r(Oo, { className: "h-3.5 w-3.5 text-ok shrink-0" }),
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
      /* @__PURE__ */ r(Ve, { value: u, className: "h-1.5 border-0" })
    ] }),
    d && o && s?.isValid && /* @__PURE__ */ r("p", { className: "flex gap-2 text-sm text-fault", children: [
      /* @__PURE__ */ r(bt, { className: "h-4 w-4 shrink-0 mt-0.5" }),
      /* @__PURE__ */ r("span", { children: d })
    ] }),
    /* @__PURE__ */ r("div", { className: "flex items-center justify-end gap-2", children: [
      /* @__PURE__ */ r(S, { variant: "ghost", size: "sm", onClick: b, disabled: c, children: "Cancel" }),
      /* @__PURE__ */ r(
        S,
        {
          size: "sm",
          onClick: h,
          disabled: !g || l || c || p,
          isLoading: c,
          loadingText: "Sending…",
          leftIcon: /* @__PURE__ */ r(kr, { className: "h-4 w-4" }),
          children: "Install"
        }
      )
    ] })
  ] });
}, Ta = ({ title: e, hint: t, action: a }) => /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-3 py-2", children: [
  /* @__PURE__ */ r("div", { className: "min-w-0", children: [
    /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: e }),
    /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: t })
  ] }),
  /* @__PURE__ */ r("div", { className: "shrink-0", children: a })
] }), tl = ({ node: e, disabled: t }) => {
  const a = k((l) => l.setActiveModal), [n, i] = C(!1), [o, s] = C(!1);
  return /* @__PURE__ */ r("div", { className: "pt-1", children: [
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        "aria-expanded": n,
        onClick: () => i((l) => !l),
        className: "allow-offline flex items-center gap-1 text-sm font-medium text-ha-muted hover:text-ha-text",
        children: [
          /* @__PURE__ */ r(Ee, { className: _("h-4 w-4 transition-transform", !n && "-rotate-90") }),
          "Advanced"
        ]
      }
    ),
    n && /* @__PURE__ */ r("div", { className: "mt-1 pl-5 divide-y divide-ha-divider", children: [
      o ? /* @__PURE__ */ r("div", { className: "py-2", children: /* @__PURE__ */ r(
        el,
        {
          node: e,
          onDone: () => {
            s(!1), i(!1);
          }
        }
      ) }) : /* @__PURE__ */ r(
        Ta,
        {
          title: "Install from a file",
          hint: "Use a firmware file from your computer instead of a published release.",
          action: /* @__PURE__ */ r(S, { variant: "outline", size: "sm", disabled: t, onClick: () => s(!0), className: "gap-2", children: [
            /* @__PURE__ */ r(kr, { className: "h-4 w-4" }),
            "Choose file"
          ] })
        }
      ),
      /* @__PURE__ */ r(
        Ta,
        {
          title: "Go back to the previous firmware",
          hint: e.trial_active ? ei : hs(e.previous_firmware),
          action: /* @__PURE__ */ r(
            S,
            {
              variant: "outline",
              size: "sm",
              disabled: t || !e.previous_firmware?.can_revert,
              onClick: () => a("rollback", e),
              className: "gap-2 text-fault",
              children: [
                /* @__PURE__ */ r(zo, { className: "h-4 w-4" }),
                "Go back"
              ]
            }
          )
        }
      )
    ] })
  ] });
}, al = [
  { value: null, label: "All" },
  { value: "presence", label: "Connection" },
  { value: "telemetry", label: "Readings" },
  { value: "firmware", label: "Firmware events" },
  { value: "ota", label: "Install" },
  { value: "failure", label: "Failures" }
];
function jr(e) {
  const t = new Date(e);
  return Number.isNaN(t.getTime()) ? "—" : t.toLocaleTimeString([], { hour12: !1 });
}
function Vt(e) {
  const t = Object.entries(e.fields).filter(([, n]) => n !== "").map(([n, i]) => `${n}=${i}`), a = e.count > 1 ? ` ×${e.count}` : "";
  return [e.event, ...t].join(" ") + a;
}
function rl(e) {
  return `${jr(e.at)}  ${e.source}  ${Vt(e)}`;
}
const nl = 150, il = ({ node: e }) => {
  const t = k((m) => m.fetchActivity), [a, n] = C(!1), [i, o] = C(null), [s, l] = C(null), [c, u] = C(!1), d = K(async () => {
    u(!0), l(await t(e.entry_id, { source: i, limit: nl })), u(!1);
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
          /* @__PURE__ */ r(Ee, { className: _("h-4 w-4 transition-transform", a && "rotate-180") }),
          a ? "Hide activity log" : "Show activity log"
        ]
      }
    ),
    a && /* @__PURE__ */ r("div", { className: "space-y-2", children: [
      /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
        /* @__PURE__ */ r("div", { className: "flex flex-wrap gap-1", children: al.map((m) => /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            onClick: () => o(m.value),
            className: _(
              "allow-offline px-2 py-0.5 rounded text-xs font-medium transition-colors",
              i === m.value ? "bg-ha-primary text-primary-foreground" : "bg-ha-card-subtle text-ha-muted hover:text-ha-text hover:bg-ha-border"
            ),
            children: m.label
          },
          m.label
        )) }),
        /* @__PURE__ */ r(S, { variant: "outline", size: "sm", className: "allow-offline", isLoading: c, onClick: d, children: "Refresh" })
      ] }),
      /* @__PURE__ */ r("div", { className: "max-h-72 overflow-auto rounded border border-ha-divider bg-ha-card-subtle p-2 font-mono text-xs leading-relaxed select-text", children: s === null || s.length === 0 ? /* @__PURE__ */ r("p", { className: "text-ha-muted", children: s === null ? "Loading…" : "Nothing recorded yet." }) : [...s].reverse().map((m) => /* @__PURE__ */ r("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ r("span", { className: "shrink-0 text-ha-muted", children: jr(m.at) }),
        /* @__PURE__ */ r("span", { className: "shrink-0 text-ha-muted w-16 truncate", children: m.source }),
        /* @__PURE__ */ r("span", { className: "min-w-0 break-words", children: Vt(m) })
      ] }, `${m.first_at}-${m.source}-${m.event}-${Vt(m)}`)) })
    ] })
  ] });
}, ol = "—", ge = (e) => e == null || e === "" ? ol : String(e);
function F(e, t) {
  return `- ${e}: ${ge(t)}`;
}
function de(e, t) {
  return `## ${e}
${t.join(`
`)}`;
}
function sl(e) {
  const t = ie[e.health]?.label, a = [F("State", t ? `${t} (${e.health})` : e.health)];
  if (e.health_reasons?.length)
    for (const n of e.health_reasons) {
      const i = Ut[n.code]?.title, o = Object.keys(n.params ?? {}).length ? ` ${JSON.stringify(n.params)}` : "";
      a.push(`- Reason: ${n.code} [${n.severity}]${i ? ` – ${i}` : ""}${o}`);
    }
  else
    a.push("- Reasons: none");
  return a.push(F("Presence", e.presence_state)), a.push(F("AC answering after last install", e.ac_response)), a;
}
function ll(e) {
  const t = e.advanced_telemetry ?? {}, a = lt(e), n = a.kind ? Qt[a.kind] : null, i = [
    F("Installed", e.installed_version),
    F("Updates follow", e.track ? Oe[e.track] : null),
    F("Build", n),
    F("Running as", et(e)),
    F("Commit", a.commit ? `${a.commit}${a.dirty ? " (uncommitted changes)" : ""}` : null),
    F("Running partition", e.active_slot),
    F("Trial run", e.trial_active ? e.trial_extended ? "extended (waiting for Wi-Fi)" : "in progress" : "no"),
    F("Verified by", gr(t.seal_reason)),
    F("Wi-Fi check", br(t.wifi_gate)?.label),
    F("Automatic rollbacks", t.rollback_cnt)
  ];
  return e.update?.available ? i.push(F("Update available", `${ge(e.update.from_version)} → ${ge(e.update.to_version)}`)) : i.push("- Update available: no"), i;
}
function cl(e) {
  const t = [
    F("Install state", e.ota_in_progress ? `${e.ota_state} (${Math.round(e.ota_progress)}%)` : e.ota_state),
    F("Flash result", e.flash_status),
    F("Failure reason", e.fail_reason),
    F("Last status message", e.status_message)
  ], a = e.trial_remaining_s;
  typeof a == "number" && a > 0 && t.push(F("Trial length (s)", a)), e.action_in_progress && t.push(F("Maintenance action", `${e.action_state} (${Math.round(e.action_progress ?? 0)}%)`));
  for (const i of Object.values(e.failures ?? {})) {
    if (!i) continue;
    const o = [i.stage, i.progress != null ? `${Math.round(i.progress)}%` : null].filter(Boolean).join(" at ");
    t.push(F(`Last ${i.process} failure`, `${i.code}${o ? ` (${o})` : ""} at ${i.at}`)), i.reason && t.push(F(`Last ${i.process} failure reason`, i.reason)), i.detail && t.push(F(`Last ${i.process} failure detail`, i.detail));
  }
  const n = e.rollback_alert;
  return n?.active && t.push(
    F("Rollback alert", `${ge(n.attempted_version)} reverted from ${ge(n.reverted_slot)}; reason: ${ge(n.reason)}${n.dismissed_at ? " (dismissed)" : ""}`)
  ), t;
}
function dl(e) {
  const t = e.recipe, a = [
    F("Brand", e.brand),
    F("Indoor model", e.indoor_model),
    F("Outdoor model", e.outdoor_model)
  ];
  return t ? (a.push(F("Connection profile", nt(t))), a.push(F("Profile source", t.active?.source)), a.push(F("Overrides", t.active?.overrides?.length ? t.active.overrides.join(", ") : null)), a.push(F("Profile change state", t.state))) : a.push("- Connection profile: not supported by the backend for this node"), a;
}
function ul(e, t, a = []) {
  const n = [
    "# OpenHVAC support report",
    [
      F("Generated", (/* @__PURE__ */ new Date()).toISOString()),
      F("Home Assistant", t?.config?.version),
      F("Browser", typeof navigator < "u" ? navigator.userAgent : null)
    ].join(`
`),
    de("Device", [
      F("Model", e.model),
      F("Board", e.board_rev),
      F("MAC", e.mac),
      F("Serial", e.serial_number),
      F("IP", e.host)
    ]),
    de("Health", sl(e)),
    de("Firmware", ll(e)),
    de("Last install / action", cl(e)),
    de("AC", dl(e))
  ];
  for (const i of ea(e, t))
    n.push(
      de(
        i.title,
        i.fields.map((o) => {
          const s = o.tone === "fault" ? " [FAULT]" : o.tone === "warn" ? " [WARNING]" : "", l = o.tone && o.hint ? ` – ${o.hint}` : "";
          return `- ${o.label}: ${ge(o.value)}${s}${l}`;
        })
      )
    );
  return a.length && n.push(de("Recent activity", a.map(rl))), n.push(
    "## Raw telemetry\n```json\n" + JSON.stringify(e.advanced_telemetry ?? {}, null, 2) + "\n```"
  ), n.join(`

`) + `
`;
}
const hl = ({ field: e }) => {
  const t = e.tone === "fault" ? it : Se;
  return /* @__PURE__ */ r("div", { className: "flex items-start gap-3 py-2 text-sm", children: [
    /* @__PURE__ */ r("dt", { className: "w-40 shrink-0 text-ha-muted", children: e.label }),
    /* @__PURE__ */ r("dd", { className: "flex-1 min-w-0", children: [
      /* @__PURE__ */ r("div", { className: "flex items-start gap-1.5", children: [
        e.ok && !e.tone && /* @__PURE__ */ r("span", { className: "h-5 flex items-center shrink-0", children: /* @__PURE__ */ r(st, { tone: "ok" }) }),
        e.tone && /* @__PURE__ */ r(t, { className: _("h-4 w-4 shrink-0 mt-0.5", e.tone === "fault" ? "text-fault" : "text-warn") }),
        /* @__PURE__ */ r(
          "span",
          {
            className: _(
              "min-w-0 break-words select-text",
              e.code && "font-mono",
              e.value === null && "text-ha-muted",
              e.tone === "fault" && "text-fault",
              e.tone === "warn" && "text-warn"
            ),
            children: e.value ?? "—"
          }
        ),
        e.code && e.value && /* @__PURE__ */ r(Dr, { value: e.value, label: e.label })
      ] }),
      e.tone && e.hint && /* @__PURE__ */ r("p", { className: "text-xs text-ha-muted mt-0.5", children: e.hint })
    ] })
  ] });
}, ml = ({ node: e }) => {
  const t = k((p) => p.hass), a = k((p) => p.focusNode), n = k((p) => p.probeNode), i = k((p) => p.fetchActivity), o = e.is_online !== !1, [s, l] = C(!0), [c, u] = C(!1), [d, m] = C(null);
  B(() => {
    if (!(!s || !o))
      return n(e.entry_id), a(e.node_id), () => {
        a(null);
      };
  }, [s, o, e.entry_id, e.node_id, a, n]);
  const h = X(() => ea(e, t), [e, t]).map((p) => ({ ...p, fields: p.fields.filter((g) => c || !g.advanced || g.tone) })).filter((p) => p.fields.length > 0);
  return /* @__PURE__ */ r("div", { className: "space-y-4", children: [
    /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ r("label", { className: "flex items-center gap-2.5 text-sm cursor-pointer", children: [
        /* @__PURE__ */ r(dt, { checked: s && o, disabled: !o, onCheckedChange: l }),
        /* @__PURE__ */ r("span", { children: "Live updates" })
      ] }),
      /* @__PURE__ */ r(
        S,
        {
          variant: "outline",
          size: "sm",
          className: "allow-offline gap-2",
          onClick: async () => {
            try {
              const p = await i(e.entry_id, { limit: 60 });
              await navigator.clipboard.writeText(ul(e, t, p)), m("done");
            } catch {
              m("failed");
            }
            setTimeout(() => m(null), 2500);
          },
          children: [
            d === "done" ? /* @__PURE__ */ r(ve, { className: "h-4 w-4 text-ok" }) : /* @__PURE__ */ r(Zt, { className: "h-4 w-4" }),
            d === "done" ? "Copied" : d === "failed" ? "Couldn't copy" : "Copy for support"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ r("div", { className: "[column-width:340px] [column-gap:40px]", children: h.map((p) => /* @__PURE__ */ r("section", { className: "break-inside-avoid mb-4", children: [
      /* @__PURE__ */ r("h4", { className: "text-sm font-medium pb-1 border-b border-ha-divider", children: p.title }),
      /* @__PURE__ */ r("dl", { className: "divide-y divide-ha-divider", children: p.fields.map((g) => /* @__PURE__ */ r(hl, { field: g }, g.key)) })
    ] }, p.key)) }),
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: () => u((p) => !p),
        "aria-expanded": c,
        className: "allow-offline flex items-center gap-1 text-sm font-medium text-ha-primary",
        children: [
          /* @__PURE__ */ r(Ee, { className: _("h-4 w-4 transition-transform", c && "rotate-180") }),
          c ? "Show less" : "Show all details"
        ]
      }
    ),
    /* @__PURE__ */ r(il, { node: e })
  ] });
}, pl = [
  ["overview", "Overview"],
  ["diagnostics", "Diagnostics"],
  ["terminal", "Terminal"],
  ["settings", "Settings"]
], fl = {
  dialogSize: "xl",
  pane: "h-[min(58vh,520px)]",
  paneMin: "min-h-[min(58vh,520px)]"
}, gl = {
  dialogSize: "full",
  pane: "h-[min(72vh,760px)]",
  paneMin: "min-h-[min(72vh,760px)]"
}, bl = {
  terminal: gl
};
function Ur(e = "overview") {
  const [t, a] = C(e), n = bl[t] ?? fl, i = K(() => a(e), [e]);
  return X(() => ({ tab: t, setTab: a, layout: n, reset: i }), [t, n, i]);
}
function Wr(e, t, a = !0) {
  const n = k((o) => o.requestedTab), i = k((o) => o.takeRequestedTab);
  B(() => {
    if (!a || !e || n?.nodeId !== e) return;
    const o = i(e);
    o && t(o);
  }, [a, e, n, i, t]);
}
const wt = ({
  title: e,
  children: t,
  className: a
}) => /* @__PURE__ */ r("section", { className: _("space-y-2", a), children: [
  /* @__PURE__ */ r("h4", { className: "text-sm font-medium text-ha-muted", children: e }),
  t
] }), vl = ({
  reason: e,
  port: t,
  stale: a
}) => {
  const n = Ut[e.code];
  if (!n) return null;
  const i = e.severity === "fault" ? it : Se, o = a ? "text-ha-muted" : e.severity === "fault" ? "text-fault" : "text-warn";
  return /* @__PURE__ */ r("li", { className: "flex gap-3", children: [
    /* @__PURE__ */ r(i, { className: _("h-5 w-5 shrink-0 mt-0.5", o) }),
    /* @__PURE__ */ r("div", { className: "min-w-0", children: [
      /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: [
        a && /* @__PURE__ */ r("span", { className: "text-ha-muted font-normal", children: "Last reported: " }),
        n.title
      ] }),
      /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: n.fix({ port: t, params: e.params }) })
    ] })
  ] });
}, Zr = ({
  node: e,
  tabs: t,
  fixed: a = !1
}) => {
  const n = Ur(), { tab: i, setTab: o, layout: s } = t ?? n;
  Wr(e.node_id, o, !t), B(() => {
    e.ota_in_progress && o("overview");
  }, [e.ota_in_progress, o]);
  const l = a ? "flex-1 min-h-0" : s.pane, c = k((A) => A.hass), u = k((A) => A.setActiveModal), d = k((A) => A.setNodeChannel), m = k((A) => A.updateNode), f = k((A) => !!A.submitting[e.node_id]), h = ct(e.brand), p = Er(e), [g, b] = C(!1), v = e.is_online !== !1, w = De(e), x = h?.protocol_port ?? null, L = e.health_reasons ?? [], V = lt(e), y = Re(e.last_seen, c, {
    withRelative: !0,
    fallback: e.last_seen_formatted ?? null
  }), $ = async (A) => {
    if (A !== e.track) {
      b(!0);
      try {
        await d(e, A);
      } finally {
        b(!1);
      }
    }
  }, E = p.find((A) => A.key === "restart"), G = /* @__PURE__ */ r("div", { className: "flex items-center gap-2 border-b border-ha-divider -mt-1 shrink-0", children: [
    /* @__PURE__ */ r("div", { role: "tablist", "aria-label": "Adapter details", className: "flex gap-1 flex-1 min-w-0 overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden", children: pl.map(([A, P]) => /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        role: "tab",
        "aria-selected": i === A,
        onClick: () => o(A),
        className: _(
          "allow-offline px-3 sm:px-4 py-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap",
          i === A ? "border-ha-primary text-ha-primary" : "border-transparent text-ha-muted hover:text-ha-text"
        ),
        children: P
      },
      A
    )) }),
    E && /* @__PURE__ */ r(
      S,
      {
        variant: "ghost",
        size: "sm",
        disabled: E.disabled,
        onClick: E.onSelect,
        className: "shrink-0 gap-1.5 mb-1",
        title: "Restart adapter",
        children: [
          /* @__PURE__ */ r(qt, { className: "h-4 w-4" }),
          /* @__PURE__ */ r("span", { className: "hidden sm:inline", children: "Restart" })
        ]
      }
    )
  ] });
  return /* @__PURE__ */ r(
    "div",
    {
      className: a ? "flex flex-col gap-5 flex-1 min-h-0" : "space-y-5",
      "data-device-offline": !v,
      children: [
        G,
        i === "terminal" ? /* @__PURE__ */ r("div", { className: _(l, "min-w-0"), children: v ? /* @__PURE__ */ r(Rs, { node: e, fill: !0 }) : /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted py-8 text-center", children: "The console is available when the adapter is online." }) }) : i === "settings" ? /* @__PURE__ */ r("div", { className: _(l, "overflow-y-auto pr-1"), children: /* @__PURE__ */ r(Br, { node: e }) }) : i === "diagnostics" ? /* @__PURE__ */ r("div", { className: _(l, "overflow-y-auto pr-1 space-y-4"), children: /* @__PURE__ */ r(ml, { node: e }) }) : /* @__PURE__ */ r("div", { className: _(a ? "flex-1 min-h-0 overflow-y-auto pr-1" : s.paneMin, "space-y-5"), children: [
          /* @__PURE__ */ r(Zs, { node: e }),
          /* @__PURE__ */ r(qs, { node: e }),
          (!v || L.length > 0) && /* @__PURE__ */ r(wt, { title: "Status", children: [
            !v && /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ r(Ar, { className: "h-5 w-5 shrink-0 mt-0.5 text-ha-muted" }),
              /* @__PURE__ */ r("div", { children: [
                /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "Can't reach the adapter" }),
                /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: [
                  "Check that the indoor unit has power and the adapter is on your Wi-Fi.",
                  y ? ` Last seen ${y}.` : ""
                ] })
              ] })
            ] }),
            L.length > 0 && /* @__PURE__ */ r("ul", { className: "space-y-3", children: L.map((A) => /* @__PURE__ */ r(vl, { reason: A, port: x, stale: !v }, A.code)) })
          ] }),
          v && /* @__PURE__ */ r(wt, { title: "At a glance", children: /* @__PURE__ */ r(xs, { node: e }) }),
          /* @__PURE__ */ r(wt, { title: "AC & firmware", children: [
            /* @__PURE__ */ r("div", { className: "divide-y divide-ha-divider", children: [
              /* @__PURE__ */ r(
                Ie,
                {
                  label: "Connected to",
                  action: /* @__PURE__ */ r(
                    S,
                    {
                      variant: "outline",
                      size: "sm",
                      disabled: !v || w,
                      onClick: () => u("change_ac", e),
                      children: "Change"
                    }
                  ),
                  children: /* @__PURE__ */ r(me, { value: vr(h, e.brand) })
                }
              ),
              e.brand && e.recipe && /* @__PURE__ */ r(
                Ie,
                {
                  label: "Connection",
                  action: e.recipe.supported ? /* @__PURE__ */ r(
                    S,
                    {
                      variant: "outline",
                      size: "sm",
                      disabled: !v || w,
                      onClick: () => u("recipe", e),
                      children: "Change"
                    }
                  ) : void 0,
                  children: e.recipe.supported ? /* @__PURE__ */ r(O, { children: [
                    /* @__PURE__ */ r(me, { value: nt(e.recipe) }),
                    e.recipe.active && e.recipe.active.source === "nvs" && Ce(e.recipe.active.uart) && /* @__PURE__ */ r("span", { className: "block text-xs text-ha-muted", children: Ce(e.recipe.active.uart) }),
                    e.recipe.active?.source === "compiled" && e.recipe.suggested.length > 0 && /* @__PURE__ */ r("span", { className: "block text-xs text-info", children: "A profile matches your indoor unit model" })
                  ] }) : /* @__PURE__ */ r("span", { className: "text-ha-muted", children: "Needs a firmware update to change" })
                }
              ),
              /* @__PURE__ */ r(
                Ie,
                {
                  label: "Firmware",
                  action: e.update?.available && e.update.to_version && !w ? /* @__PURE__ */ r(S, { size: "sm", disabled: !v, isLoading: f, onClick: () => m(e), children: [
                    "Update to ",
                    e.update.to_version
                  ] }) : void 0,
                  children: /* @__PURE__ */ r(me, { value: e.installed_version })
                }
              ),
              /* @__PURE__ */ r(Ie, { label: "Build", children: V.kind || V.commit ? /* @__PURE__ */ r("span", { className: "flex flex-wrap items-center gap-x-2 gap-y-1", children: [
                V.kind && /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1.5", children: [
                  /* @__PURE__ */ r(st, { tone: V.kind === "official" ? "ok" : V.kind === "local" ? "warn" : "info" }),
                  Qt[V.kind]
                ] }),
                V.commit && /* @__PURE__ */ r("code", { className: "font-mono text-sm", children: V.commit }),
                V.dirty && /* @__PURE__ */ r("span", { className: "text-xs text-warn", title: "Built from files that had uncommitted changes", children: "uncommitted changes" })
              ] }) : /* @__PURE__ */ r(me, { value: null }) }),
              /* @__PURE__ */ r("div", { className: "py-2 space-y-2", children: [
                /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-3 text-sm", children: [
                  /* @__PURE__ */ r("span", { className: "text-ha-muted w-28 shrink-0", children: "Updates" }),
                  /* @__PURE__ */ r(
                    "div",
                    {
                      role: "radiogroup",
                      "aria-label": "Release track",
                      className: "inline-flex rounded-lg border border-ha-border p-0.5 bg-ha-bg",
                      children: ["stable", "prerelease"].map((A) => /* @__PURE__ */ r(
                        "button",
                        {
                          type: "button",
                          role: "radio",
                          "aria-checked": e.track === A,
                          disabled: g || w,
                          onClick: () => $(A),
                          className: _(
                            "allow-offline px-3 py-1 text-sm rounded-md transition-colors",
                            e.track === A ? "bg-ha-primary text-primary-foreground" : "text-ha-muted hover:text-ha-text"
                          ),
                          children: Oe[A]
                        },
                        A
                      ))
                    }
                  )
                ] }),
                e.track_state === "early_access_only" && /* @__PURE__ */ r("p", { className: "flex gap-2 text-sm text-ha-muted", children: [
                  /* @__PURE__ */ r(be, { className: "h-4 w-4 shrink-0 mt-0.5 text-info" }),
                  /* @__PURE__ */ r("span", { children: [
                    "There's no stable release for ",
                    h?.brand_name ?? "this AC",
                    " yet. Choose Early access to get the latest firmware."
                  ] })
                ] }),
                e.track_state === "no_releases" && /* @__PURE__ */ r("p", { className: "flex gap-2 text-sm text-ha-muted", children: [
                  /* @__PURE__ */ r(be, { className: "h-4 w-4 shrink-0 mt-0.5 text-info" }),
                  /* @__PURE__ */ r("span", { children: "No firmware has been published for this AC brand yet." })
                ] }),
                e.track === "prerelease" && e.track_state === "available" && /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: "Early access gets new firmware first. It's tested, but may have rough edges." })
              ] })
            ] }),
            /* @__PURE__ */ r(tl, { node: e, disabled: !v || w }),
            /* @__PURE__ */ r("div", { className: "flex flex-wrap gap-2 pt-1", children: p.filter((A) => A.key === "version_history" || A.key === "changelog").map((A) => /* @__PURE__ */ r(S, { variant: "ghost", size: "sm", disabled: A.disabled, onClick: A.onSelect, className: "allow-offline text-ha-primary", children: A.label }, A.key)) })
          ] })
        ] })
      ]
    }
  );
};
function wl(e) {
  const { health: t, presence_state: a } = e;
  if (t === "offline" || a === "offline" || e.is_online === !1)
    return { tone: "muted", pulse: "none", label: "Offline" };
  if (t === "updating" || t === "verifying" || t === "maintenance")
    return { tone: "info", pulse: "fast", label: ie[t].label };
  if (a === "unresponsive" || a === "reconnecting")
    return {
      tone: "warn",
      pulse: "fast",
      label: a === "reconnecting" ? "Reconnecting" : "Not responding"
    };
  const { tone: n, label: i } = ie[t] ?? ie.offline;
  return { tone: t === "update_available" ? "ok" : n, pulse: "slow", label: i };
}
const xl = ({ node: e, className: t }) => {
  const { tone: a, pulse: n, label: i } = wl(e);
  return /* @__PURE__ */ r(st, { tone: a, pulse: n, label: i, className: _("h-2.5 w-2.5", t) });
}, _l = ({ nodeId: e }) => {
  const t = k((n) => {
    const i = n.fleetNodes.find((o) => o.node_id === e)?.advanced_telemetry;
    return Ht(i?.wifi_rssi ?? i?.initial_rssi);
  }), a = k(
    (n) => Ht(n.fleetNodes.find((i) => i.node_id === e)?.advanced_telemetry?.uptime_s)
  );
  return /* @__PURE__ */ r("div", { className: "flex items-center gap-4 text-sm text-ha-muted", children: [
    /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1.5", title: "Time since the adapter last restarted", children: [
      /* @__PURE__ */ r(yr, { className: "h-4 w-4", "aria-hidden": !0 }),
      /* @__PURE__ */ r("span", { className: "text-ha-text", children: Xn(a) ?? "—" })
    ] }),
    /* @__PURE__ */ r(Pr, { rssi: t, showDbm: !0 })
  ] });
}, Yr = ({ className: e, title: t, ...a }) => /* @__PURE__ */ r(
  "svg",
  {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 3.5 28 17",
    fill: "none",
    role: t ? "img" : void 0,
    "aria-hidden": t ? void 0 : !0,
    className: _("h-5 w-auto", e),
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
), yl = ({ node: e, className: t }) => {
  const a = e.is_online === !1 || e.health === "offline";
  return /* @__PURE__ */ r(
    "span",
    {
      className: _(
        "relative inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl",
        // Quiet tile so only the mark stands out.
        "bg-ha-card-subtle/40 border border-ha-divider/60",
        a ? "text-ha-muted" : "text-ha-text",
        t
      ),
      children: [
        /* @__PURE__ */ r(Yr, { className: "h-4" }),
        /* @__PURE__ */ r(
          xl,
          {
            node: e,
            className: "absolute -bottom-1 -right-1 ring-2 ring-ha-card box-content"
          }
        )
      ]
    }
  );
}, kl = ["preflight", "downloading", "verifying", "flashing"], Nl = ({ nodeId: e, detailMode: t }) => {
  const a = Fe(e), n = k((d) => d.expandedNodes.has(e)), i = k((d) => d.toggleExpanded), o = k((d) => d.openDetail), s = k((d) => d.showDetailTab);
  if (!a) return null;
  const l = t === "inline" && n, c = () => t === "inline" ? i(e) : o(e), u = () => t === "inline" ? s(e, "terminal") : o(e, "terminal");
  return /* @__PURE__ */ r(
    "article",
    {
      className: _(
        "flex flex-col rounded-[var(--radius)] border border-ha-border bg-ha-card text-ha-text",
        "shadow-[var(--ha-shadow)]"
      ),
      "data-device-offline": a.is_online === !1,
      children: [
        /* @__PURE__ */ r(Cl, { node: a, onDetails: c, expanded: l }),
        l && /* @__PURE__ */ r("div", { className: "border-t border-ha-divider px-4 py-4", children: /* @__PURE__ */ r(Zr, { node: a }) }),
        /* @__PURE__ */ r(
          Ll,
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
}, Cl = ({
  node: e,
  onDetails: t,
  expanded: a
}) => {
  const n = ct(e.brand), i = vr(n, e.brand), o = e.is_online !== !1 && e.health !== "offline";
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
            /* @__PURE__ */ r(yl, { node: e }),
            /* @__PURE__ */ r("div", { className: "min-w-0", children: [
              /* @__PURE__ */ r("h3", { className: "text-base font-medium truncate", children: e.name }),
              e.area && /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted truncate", children: e.area })
            ] })
          ] }),
          /* @__PURE__ */ r(xr, { health: e.health, label: wr(e), dot: !1, className: "shrink-0" })
        ] }),
        /* @__PURE__ */ r("dl", { className: "text-sm space-y-1", children: [
          /* @__PURE__ */ r("div", { className: "flex gap-2 min-w-0", children: [
            /* @__PURE__ */ r("dt", { className: "text-ha-muted w-20 shrink-0", children: "AC" }),
            /* @__PURE__ */ r("dd", { className: "truncate", children: /* @__PURE__ */ r(me, { value: i }) })
          ] }),
          /* @__PURE__ */ r("div", { className: "flex gap-2 min-w-0", children: [
            /* @__PURE__ */ r("dt", { className: "text-ha-muted w-20 shrink-0", children: "Firmware" }),
            /* @__PURE__ */ r("dd", { className: "truncate", children: [
              /* @__PURE__ */ r(me, { value: e.installed_version }),
              e.installed_version && et(e) && /* @__PURE__ */ r("span", { className: "text-ha-muted", children: [
                " · ",
                et(e)
              ] })
            ] })
          ] })
        ] }),
        e.health === "not_configured" && /* @__PURE__ */ r("p", { className: "text-sm text-warn truncate", children: "Choose which AC this adapter is connected to" }),
        o && /* @__PURE__ */ r(_l, { nodeId: e.node_id }),
        "    "
      ]
    }
  );
}, Ll = ({ node: e, onDetails: t, onTerminal: a, expanded: n, detailMode: i }) => {
  const o = k((b) => b.hass), s = k((b) => !!b.submitting[e.node_id]), l = k((b) => b.errors[e.node_id]), c = k((b) => b.updateNode), u = k((b) => b.cancelFlash), d = k((b) => b.dismissRollbackAlert), m = k((b) => b.setActiveModal), f = Er(e), p = /* @__PURE__ */ r(
    S,
    {
      variant: "ghost",
      size: "sm",
      onClick: t,
      className: "allow-offline text-ha-primary gap-1",
      "aria-expanded": i === "inline" ? n : void 0,
      children: [
        n ? "Hide details" : "Details",
        /* @__PURE__ */ r(i === "inline" ? Ee : Ao, { className: _("h-4 w-4 transition-transform", n && "rotate-180") })
      ]
    }
  );
  let g;
  if (e.ota_in_progress)
    g = /* @__PURE__ */ r("div", { className: "flex items-center gap-3 w-full min-w-0", children: [
      /* @__PURE__ */ r(Kt, { state: e.ota_state, progress: e.ota_progress, probationS: e.trial_remaining_s, extended: e.trial_extended, compact: !0 }),
      e.ota_state && kl.includes(e.ota_state) && /* @__PURE__ */ r(S, { variant: "ghost", size: "sm", onClick: () => u(e.entry_id), children: "Cancel" })
    ] });
  else if (e.action_in_progress)
    g = /* @__PURE__ */ r("span", { className: "flex items-center gap-2 text-sm text-ha-muted", children: [
      /* @__PURE__ */ r(Q, { className: "h-4 w-4 animate-spin text-info" }),
      " Restarting…"
    ] });
  else if (e.health === "offline") {
    const b = Re(e.last_seen, o, {
      withRelative: !0,
      fallback: e.last_seen_formatted ?? null
    });
    g = /* @__PURE__ */ r("span", { className: "flex items-center gap-2 text-sm text-ha-muted min-w-0", children: [
      /* @__PURE__ */ r(Ar, { className: "h-4 w-4 shrink-0" }),
      /* @__PURE__ */ r("span", { className: "truncate", children: b ? `Last seen ${b}` : "Offline" })
    ] });
  } else e.health === "not_configured" ? g = /* @__PURE__ */ r(S, { onClick: () => m("change_ac", e), children: "Set up" }) : e.health === "rolled_back" ? g = /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ r(S, { variant: "outline", onClick: () => d(e.node_id), children: "Got it" }),
    p
  ] }) : e.update?.available && e.update.to_version ? g = /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ r(S, { onClick: () => c(e), isLoading: s, loadingText: "Starting…", children: [
      "Update to ",
      e.update.to_version
    ] }),
    p
  ] }) : e.health === "no_ac_response" || e.health === "fault" || e.health === "safe_recovery" ? g = /* @__PURE__ */ r(S, { variant: "outline", onClick: t, className: "allow-offline", children: "Troubleshoot" }) : g = p;
  return /* @__PURE__ */ r("footer", { className: "mt-auto border-t border-ha-divider px-4 py-2.5 space-y-1", children: [
    /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2 min-h-[40px]", children: [
      /* @__PURE__ */ r("div", { className: "min-w-0 flex-1 flex items-center", children: g }),
      /* @__PURE__ */ r("div", { className: "flex items-center gap-1 shrink-0", children: [
        /* @__PURE__ */ r(
          S,
          {
            variant: "ghost",
            size: "icon",
            title: "Live terminal",
            "aria-label": `Live terminal for ${e.name}`,
            disabled: e.is_online === !1,
            onClick: a,
            children: /* @__PURE__ */ r(Lr, { className: "h-5 w-5" })
          }
        ),
        /* @__PURE__ */ r(_s, { items: f, label: `More actions for ${e.name}` })
      ] })
    ] }),
    l && /* @__PURE__ */ r("p", { className: "text-xs text-fault", children: l })
  ] });
}, Al = () => {
  const e = k((o) => o.detailNodeId), t = k((o) => o.openDetail), a = Fe(e ?? ""), n = Ur(), { reset: i } = n;
  return B(() => {
    i();
  }, [e, i]), Wr(e, n.setTab), !e || !a ? null : /* @__PURE__ */ r(
    le,
    {
      open: !0,
      onOpenChange: (o) => !o && t(null),
      size: n.layout.dialogSize,
      resizable: { storageKey: "openhvac.detail-dialog.size" },
      icon: /* @__PURE__ */ r(Yr, { className: "h-[18px]" }),
      iconClassName: "text-ha-text",
      title: a.name,
      badge: /* @__PURE__ */ r(xr, { health: a.health, label: wr(a) }),
      subtitle: a.area ?? void 0,
      children: ({ fixed: o }) => /* @__PURE__ */ r("div", { className: o ? "py-2 flex-1 min-h-0 flex flex-col" : "py-2", children: /* @__PURE__ */ r(Zr, { node: a, tabs: n, fixed: o }) })
    }
  );
};
function Ma(e, t) {
  const a = t.track ?? "stable", n = e.targets?.[a];
  if (n) return { brand: e, channel: a, release: n, needsEarlyAccess: !1 };
  const i = e.targets?.prerelease;
  return i ? { brand: e, channel: "prerelease", release: i, needsEarlyAccess: !0 } : null;
}
const Sl = ({ nodeId: e, onClose: t }) => {
  const a = Fe(e), n = k((N) => N.catalog), i = k((N) => N.flashNode), o = k((N) => N.setNodeChannel), s = k((N) => N.setActiveModal), l = k((N) => N.errors[e]), [c, u] = C("pick"), [d, m] = C(null), [f, h] = C(!1), [p, g] = C({
    brand: null,
    plan: null
  }), b = q(!1), v = q(void 0);
  if (B(() => {
    if (c !== "installing" || !a) return;
    if (a.ota_in_progress) {
      b.current = !0;
      return;
    }
    const N = a.ota_state === "completed" || a.ota_state === "failed";
    (b.current || N && a.ota_state !== v.current) && u("result");
  }, [c, a?.ota_in_progress, a?.ota_state, a]), !a) return null;
  const w = n?.brands ?? [], x = !a.brand, L = async (N) => {
    g({
      brand: a.brand,
      plan: a.brand ? V(a.brand) : null
    }), b.current = !1, v.current = a.ota_state, u("installing"), N.needsEarlyAccess && await o(a, "prerelease"), await i(a, N.brand.key, N.release.version) || u("result");
  }, V = (N) => {
    const M = w.find((D) => D.key === N);
    return M ? Ma(M, a) : null;
  }, y = w.find((N) => N.key === a.brand), $ = a.previous_firmware, E = a.ota_state === "failed" || !!l && c === "result", G = a.ac_response === "ok";
  let A, P;
  if (c === "pick")
    A = /* @__PURE__ */ r("div", { className: "space-y-3", children: [
      /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: "Choose the brand of the indoor unit this adapter is plugged into. The adapter will install the matching firmware over your network." }),
      w.length === 0 ? /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted py-6 text-center", children: "The firmware list hasn't loaded yet. Check your internet connection and try again." }) : /* @__PURE__ */ r("ul", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2", children: w.map((N) => {
        const M = Ma(N, a), D = N.key === a.brand;
        return /* @__PURE__ */ r("li", { children: /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            disabled: !M || D,
            onClick: () => {
              M && (m(M), h(!1), u("confirm"));
            },
            className: _(
              "w-full text-left rounded-lg border px-3 py-3 transition-colors",
              "border-ha-border hover:border-ha-primary hover:bg-ha-card-subtle/50",
              "disabled:hover:border-ha-border disabled:hover:bg-transparent disabled:cursor-default",
              D && "border-ha-primary"
            ),
            children: [
              /* @__PURE__ */ r("span", { className: "flex items-center justify-between gap-2", children: [
                /* @__PURE__ */ r("span", { className: "text-sm font-medium", children: N.brand_name }),
                D && /* @__PURE__ */ r("span", { className: "text-xs text-ha-primary", children: "Current" })
              ] }),
              /* @__PURE__ */ r("span", { className: "block text-sm text-ha-muted", children: [
                "Uses the ",
                N.protocol_port,
                " port"
              ] }),
              M?.needsEarlyAccess && !D && /* @__PURE__ */ r("span", { className: "block text-xs text-info mt-1", children: "Early access only" })
            ]
          }
        ) }, N.key);
      }) })
    ] }), P = /* @__PURE__ */ r(S, { variant: "ghost", onClick: t, children: "Cancel" });
  else if (c === "confirm" && d) {
    const N = d.needsEarlyAccess && !f;
    A = /* @__PURE__ */ r("div", { className: "space-y-4", children: [
      /* @__PURE__ */ r("div", { className: "flex gap-3 rounded-lg bg-ha-card-subtle/60 p-3", children: [
        /* @__PURE__ */ r(Mt, { className: "h-6 w-6 shrink-0 text-ha-primary" }),
        /* @__PURE__ */ r("p", { className: "text-sm", children: [
          "Plug the adapter into the ",
          /* @__PURE__ */ r("strong", { children: d.brand.protocol_port }),
          " port on your",
          " ",
          /* @__PURE__ */ r("strong", { children: d.brand.brand_name }),
          " indoor unit, then install."
        ] })
      ] }),
      /* @__PURE__ */ r("dl", { className: "text-sm space-y-1", children: [
        /* @__PURE__ */ r("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ r("dt", { className: "text-ha-muted w-24", children: "Firmware" }),
          /* @__PURE__ */ r("dd", { children: [
            d.release.version,
            " · ",
            Oe[d.channel]
          ] })
        ] }),
        /* @__PURE__ */ r("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ r("dt", { className: "text-ha-muted w-24", children: "Takes" }),
          /* @__PURE__ */ r("dd", { children: "About 2 minutes. Keep the indoor unit powered." })
        ] })
      ] }),
      vi(
        { key: a.brand, name: y?.brand_name ?? null },
        d.brand,
        a.recipe?.active?.source === "nvs"
      ).map((M) => /* @__PURE__ */ r("p", { className: "flex gap-2 text-sm text-ha-muted", children: [
        /* @__PURE__ */ r(be, { className: "h-4 w-4 shrink-0 mt-0.5 text-info" }),
        M
      ] }, M)),
      d.needsEarlyAccess && /* @__PURE__ */ r("label", { className: "flex gap-3 items-start rounded-lg border border-ha-border p-3 cursor-pointer", children: [
        /* @__PURE__ */ r(
          "input",
          {
            type: "checkbox",
            className: "mt-1 accent-[var(--ha-primary)]",
            checked: f,
            onChange: (M) => h(M.currentTarget.checked)
          }
        ),
        /* @__PURE__ */ r("span", { className: "text-sm", children: [
          /* @__PURE__ */ r("span", { className: "font-medium", children: "Use Early access for this adapter" }),
          /* @__PURE__ */ r("span", { className: "block text-ha-muted", children: [
            d.brand.brand_name,
            " has no stable release yet. Early access firmware is tested, but may have rough edges. You can switch back to Stable later."
          ] })
        ] })
      ] })
    ] }), P = /* @__PURE__ */ r(O, { children: [
      /* @__PURE__ */ r(S, { variant: "ghost", onClick: () => u("pick"), children: "Back" }),
      /* @__PURE__ */ r(S, { disabled: N, onClick: () => L(d), children: [
        "Install ",
        d.brand.brand_name,
        " firmware"
      ] })
    ] });
  } else if (c === "installing")
    A = /* @__PURE__ */ r("div", { className: "space-y-4", children: [
      /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: [
        "Installing ",
        d?.brand.brand_name,
        " firmware. Keep the indoor unit powered. You can close this window; progress also shows on the adapter's card."
      ] }),
      /* @__PURE__ */ r(Kt, { state: a.ota_state, progress: a.ota_progress, probationS: a.trial_remaining_s, extended: a.trial_extended })
    ] }), P = /* @__PURE__ */ r(S, { variant: "ghost", onClick: t, children: "Close" });
  else {
    const N = p.plan;
    E ? (A = /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ r(Se, { className: "h-6 w-6 shrink-0 text-fault" }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "The installation didn't finish" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: [
          l || (a.failures.ota ? Wt(a.failures.ota).hint : "The adapter kept its previous firmware."),
          " ",
          "Your adapter is still usable."
        ] })
      ] })
    ] }), P = /* @__PURE__ */ r(O, { children: [
      /* @__PURE__ */ r(S, { variant: "ghost", onClick: t, children: "Close" }),
      d && /* @__PURE__ */ r(S, { onClick: () => L(d), children: "Try again" })
    ] })) : G ? (A = /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ r(Pe, { className: "h-6 w-6 shrink-0 text-ok" }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "Talking to your AC" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: [
          d?.brand.brand_name,
          " firmware ",
          d?.release.version,
          " is installed and your indoor unit is answering."
        ] })
      ] })
    ] }), P = /* @__PURE__ */ r(S, { onClick: t, children: "Done" })) : (A = /* @__PURE__ */ r("div", { className: "space-y-3", children: /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ r(be, { className: "h-6 w-6 shrink-0 text-warn" }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "Installed, but your AC isn't answering yet" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: [
          "The firmware installed correctly. Check that the adapter is plugged into the",
          " ",
          d?.brand.protocol_port,
          " port and the indoor unit is powered. If your AC is a different brand, pick another one."
        ] })
      ] })
    ] }) }), P = /* @__PURE__ */ r(O, { children: [
      N && p.brand !== d?.brand.key && // The old firmware is still in the other slot: switching back needs no download.
      /* @__PURE__ */ r(
        S,
        {
          variant: "ghost",
          onClick: () => $?.can_revert && $.brand === p.brand ? s("rollback", a) : L(N),
          children: [
            "Switch back to ",
            N.brand.brand_name
          ]
        }
      ),
      /* @__PURE__ */ r(S, { variant: "outline", onClick: () => u("pick"), children: "Try another brand" }),
      /* @__PURE__ */ r(S, { onClick: t, children: "Done" })
    ] }));
  }
  return /* @__PURE__ */ r(
    le,
    {
      open: !0,
      onOpenChange: (N) => !N && t(),
      size: "md",
      icon: c === "result" && G && !E ? /* @__PURE__ */ r(ve, { className: "h-5 w-5" }) : /* @__PURE__ */ r(Mt, { className: "h-5 w-5" }),
      title: x ? `Set up ${a.name}` : `Change AC for ${a.name}`,
      subtitle: c === "pick" ? "Which AC is this adapter connected to?" : void 0,
      footer: /* @__PURE__ */ r("div", { className: "flex flex-wrap justify-end gap-2 w-full", children: P }),
      children: /* @__PURE__ */ r("div", { className: "py-2", children: A })
    }
  );
};
var Hl = { "": ["<em>", "</em>"], _: ["<strong>", "</strong>"], "*": ["<strong>", "</strong>"], "~": ["<s>", "</s>"], "\n": ["<br />"], " ": ["<br />"], "-": ["<hr />"] };
function Va(e) {
  return e.replace(RegExp("^" + (e.match(/^(\t| )+/) || "")[0], "gm"), "");
}
function Te(e) {
  return (e + "").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function $t(e, t) {
  var a, n, i, o, s, l = /((?:^|\n+)(?:\n---+|\* \*(?: \*)+)\n)|(?:^``` *(\w*)\n([\s\S]*?)\n```$)|((?:(?:^|\n+)(?:\t|  {2,}).+)+\n*)|((?:(?:^|\n)([>*+-]|\d+\.)\s+.*)+)|(?:!\[([^\]]*?)\]\(([^)]+?)\))|(\[)|(\](?:\(([^)]+?)\))?)|(?:(?:^|\n+)([^\s].*)\n(-{3,}|={3,})(?:\n+|$))|(?:(?:^|\n+)(#{1,6})\s*(.+)(?:\n+|$))|(?:`([^`].*?)`)|(  \n\n*|\n{2,}|__|\*\*|[_*]|~~)/gm, c = [], u = "", d = t || {}, m = 0;
  function f(p) {
    var g = Hl[p[1] || ""], b = c[c.length - 1] == p;
    return g ? g[1] ? (b ? c.pop() : c.push(p), g[0 | b]) : g[0] : p;
  }
  function h() {
    for (var p = ""; c.length; ) p += f(c[c.length - 1]);
    return p;
  }
  for (e = e.replace(/^\[(.+?)\]:\s*(.+)$/gm, function(p, g, b) {
    return d[g.toLowerCase()] = b, "";
  }).replace(/^\n+|\n+$/g, ""); i = l.exec(e); ) n = e.substring(m, i.index), m = l.lastIndex, a = i[0], n.match(/[^\\](\\\\)*\\$/) || ((s = i[3] || i[4]) ? a = '<pre class="code ' + (i[4] ? "poetry" : i[2].toLowerCase()) + '"><code' + (i[2] ? ' class="language-' + i[2].toLowerCase() + '"' : "") + ">" + Va(Te(s).replace(/^\n+|\n+$/g, "")) + "</code></pre>" : (s = i[6]) ? (s.match(/\./) && (i[5] = i[5].replace(/^\d+/gm, "")), o = $t(Va(i[5].replace(/^\s*[>*+.-]/gm, ""))), s == ">" ? s = "blockquote" : (s = s.match(/\./) ? "ol" : "ul", o = o.replace(/^(.*)(\n|$)/gm, "<li>$1</li>")), a = "<" + s + ">" + o + "</" + s + ">") : i[8] ? a = '<img src="' + Te(i[8]) + '" alt="' + Te(i[7]) + '">' : i[10] ? (u = u.replace("<a>", '<a href="' + Te(i[11] || d[n.toLowerCase()]) + '">'), a = h() + "</a>") : i[9] ? a = "<a>" : i[12] || i[14] ? a = "<" + (s = "h" + (i[14] ? i[14].length : i[13] > "=" ? 1 : 2)) + ">" + $t(i[12] || i[15], d) + "</" + s + ">" : i[16] ? a = "<code>" + Te(i[16]) + "</code>" : (i[17] || i[1]) && (a = f(i[17] || "--"))), u += n, u += a;
  return (u + e.substring(m) + h()).replace(/^\n+|\n+$/g, "");
}
const Tl = ({ node: e, targetVersion: t, onClose: a }) => {
  const n = k((m) => m.getReleaseNotes), [i, o] = C(!0), [s, l] = C(null), c = t || e.update?.to_version || e.installed_version || "", u = e.brand || "";
  B(() => {
    if (!c || !u) {
      l("No release notes available for unassigned brand."), o(!1);
      return;
    }
    let m = !1;
    return o(!0), n(c, u).then((f) => {
      m || l(f || "No release notes available for this version.");
    }).finally(() => {
      m || o(!1);
    }), () => {
      m = !0;
    };
  }, [c, u, n]);
  const d = X(() => s ? $t(s) : "", [s]);
  return /* @__PURE__ */ r(
    le,
    {
      open: !0,
      onOpenChange: a,
      size: "lg",
      icon: /* @__PURE__ */ r(Yt, { className: "h-5 w-5 text-info" }),
      title: "What's new",
      badge: c ? /* @__PURE__ */ r("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-info/15 text-info border border-info/30 font-medium", children: c }) : void 0,
      subtitle: "Release notes for this firmware version.",
      footer: /* @__PURE__ */ r(
        S,
        {
          variant: "outline",
          size: "sm",
          onClick: a,
          className: "text-xs border-ha-border bg-ha-card text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle",
          children: "Close"
        }
      ),
      children: /* @__PURE__ */ r("div", { className: "prose-ha p-3 sm:p-4 rounded-lg bg-ha-bg border border-ha-border select-text shadow-inner", children: i ? /* @__PURE__ */ r("div", { className: "flex items-center justify-center p-8 gap-2 text-ha-muted", children: [
        /* @__PURE__ */ r(Q, { className: "h-4 w-4 animate-spin text-info" }),
        /* @__PURE__ */ r("span", { children: "Loading release notes..." })
      ] }) : s ? /* @__PURE__ */ r("div", { dangerouslySetInnerHTML: { __html: d } }) : /* @__PURE__ */ r("span", { className: "text-ha-muted italic", children: "No release notes available for this version." }) })
    }
  );
}, Ml = [1200, 2400, 4800, 9600, 19200, 38400, 57600, 115200], xt = ({ label: e, value: t, disabled: a, options: n, onChange: i }) => /* @__PURE__ */ r("label", { className: "flex items-center justify-between gap-3 text-sm py-1.5", children: [
  /* @__PURE__ */ r("span", { className: _(a && "text-ha-muted"), children: e }),
  /* @__PURE__ */ r(
    "select",
    {
      value: t,
      disabled: a,
      onChange: (o) => i(o.currentTarget.value),
      className: "rounded-md border border-ha-border bg-ha-bg text-ha-text px-2 py-1 text-sm disabled:opacity-60",
      children: n.map(([o, s]) => /* @__PURE__ */ r("option", { value: o, children: s }, o))
    }
  )
] }), Vl = ({ node: e, value: t, onChange: a }) => {
  const [n, i] = C(
    t.baud !== void 0 || t.parity !== void 0 || t.stop_bits !== void 0
  ), o = !!e.recipe?.format_supported, s = (l) => {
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
      /* @__PURE__ */ r(dt, { checked: !!t[l], onCheckedChange: (d) => s({ [l]: d }), "aria-label": c })
    ] }, l)) }),
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: () => i((l) => !l),
        "aria-expanded": n,
        className: "flex items-center gap-1 text-sm font-medium text-ha-primary",
        children: [
          /* @__PURE__ */ r(Ee, { className: _("h-4 w-4 transition-transform", n && "rotate-180") }),
          "Advanced"
        ]
      }
    ),
    n && /* @__PURE__ */ r("div", { className: "rounded-lg border border-ha-border p-3 space-y-1", children: [
      !o && /* @__PURE__ */ r("p", { className: "flex gap-2 text-xs text-ha-muted pb-1", children: [
        /* @__PURE__ */ r(be, { className: "h-4 w-4 shrink-0 text-info" }),
        "This firmware can't change the baud rate or data format yet."
      ] }),
      /* @__PURE__ */ r(
        xt,
        {
          label: "Baud rate",
          disabled: !o,
          value: t.baud ? String(t.baud) : "",
          options: [["", "Brand default"], ...Ml.map((l) => [String(l), `${l}`])],
          onChange: (l) => s({ baud: l ? Number(l) : void 0 })
        }
      ),
      /* @__PURE__ */ r(
        xt,
        {
          label: "Parity",
          disabled: !o,
          value: t.parity ?? "",
          options: [
            ["", "Brand default"],
            ["none", "None"],
            ["even", "Even"],
            ["odd", "Odd"]
          ],
          onChange: (l) => s({ parity: l || void 0 })
        }
      ),
      /* @__PURE__ */ r(
        xt,
        {
          label: "Stop bits",
          disabled: !o,
          value: t.stop_bits ? String(t.stop_bits) : "",
          options: [
            ["", "Brand default"],
            ["1", "1"],
            ["2", "2"]
          ],
          onChange: (l) => s({ stop_bits: l ? Number(l) : void 0 })
        }
      )
    ] })
  ] });
}, _t = ({ title: e, detail: t, badge: a, current: n, disabledReason: i, onClick: o }) => /* @__PURE__ */ r(
  "button",
  {
    type: "button",
    disabled: !!i,
    onClick: o,
    className: _(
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
), $l = ({ state: e }) => {
  const t = va.findIndex((a) => a.states.includes(e));
  return /* @__PURE__ */ r("ol", { className: "space-y-2.5", children: va.map((a, n) => {
    const i = t > n || e === "completed", o = n === t;
    return /* @__PURE__ */ r("li", { className: "flex items-center gap-3 text-sm", children: [
      /* @__PURE__ */ r(
        "span",
        {
          className: _(
            "h-6 w-6 rounded-full flex items-center justify-center shrink-0 border",
            i && "bg-ok text-primary-foreground border-ok",
            o && "border-info text-info",
            !i && !o && "border-ha-border text-ha-muted"
          ),
          children: i ? /* @__PURE__ */ r(ve, { className: "h-4 w-4" }) : o ? /* @__PURE__ */ r(Q, { className: "h-4 w-4 animate-spin" }) : n + 1
        }
      ),
      /* @__PURE__ */ r("span", { className: _(!i && !o && "text-ha-muted"), children: a.label })
    ] }, a.key);
  }) });
}, $a = ["applying", "awaiting_ac"], Rl = ({ nodeId: e, onClose: t }) => {
  const a = Fe(e), n = ct(a?.brand ?? null), i = k((H) => H.applyRecipe), o = k((H) => H.revertRecipe), s = k((H) => H.useDefaultRecipe), l = k((H) => H.setActiveModal), c = a?.recipe ?? null, u = c ? $a.includes(c.state) : !1, [d, m] = C(u ? "applying" : "pick"), [f, h] = C(() => {
    const H = c?.active;
    return H ? { inv_rx: !!H.uart.inv_rx, inv_tx: !!H.uart.inv_tx } : { inv_rx: !1, inv_tx: !1 };
  }), [p, g] = C(null), [b, v] = C(null), w = q(u), x = q(c?.state);
  if (B(() => {
    if (d !== "applying" || !c) return;
    if ($a.includes(c.state)) {
      w.current = !0;
      return;
    }
    (c.state === "completed" || c.state === "failed") && (w.current || c.state !== x.current) && m("result");
  }, [d, c?.state, c]), !a || !c) return null;
  const L = async (H, I) => {
    g(H), v(null), w.current = !1, x.current = c.state, m("applying");
    const W = I ? await I() : H.kind === "recipe" ? await i(a, { recipeId: H.recipe.id }) : H.kind === "custom" ? await i(a, { custom: H.uart }) : H.kind === "default" ? await s(a) : await o(a);
    W && (v(W), m("result"));
  }, V = a.is_online !== !1, y = De(a), $ = c.active, E = $ ? $.source === "compiled" ? null : $.id : void 0, G = new Set(c.suggested), A = [...c.recipes].sort((H, I) => Number(G.has(I.id)) - Number(G.has(H.id))), P = n?.uart ?? null;
  let N, M;
  if (!c.supported)
    N = /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ r(be, { className: "h-6 w-6 shrink-0 text-info" }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "This firmware can't change connection settings" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: "Update the adapter to the latest firmware, then come back here to pick the settings for your indoor unit." })
      ] })
    ] }), M = /* @__PURE__ */ r(S, { onClick: t, children: "Close" });
  else if (d === "pick")
    N = /* @__PURE__ */ r("div", { className: "space-y-3", children: [
      /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: [
        "Most indoor units work with the standard settings. Some models need different ones; pick yours if it's listed.",
        !a.indoor_model && c.recipes.length > 0 && /* @__PURE__ */ r(O, { children: [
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
          _t,
          {
            title: "Standard",
            detail: P ? `${n?.brand_name ?? "Brand"} default · ${ba(P)}` : "The brand's own settings",
            current: E === null,
            onClick: () => L({ kind: "default" })
          }
        ) }),
        A.map((H) => /* @__PURE__ */ r("li", { children: /* @__PURE__ */ r(
          _t,
          {
            title: H.name,
            detail: [ba(H.uart), H.models.length > 1 ? `Models: ${H.models.join(", ")}` : null, H.notes || null].filter(Boolean).join(" · "),
            current: E === H.id,
            badge: G.has(H.id) ? /* @__PURE__ */ r("span", { className: "text-xs text-ok shrink-0", children: "Matches your unit" }) : H.verified ? /* @__PURE__ */ r("span", { className: "text-xs text-ha-muted shrink-0", children: "Verified" }) : void 0,
            disabledReason: H.blocked ? pi[H.blocked] : null,
            onClick: () => L({ kind: "recipe", recipe: H })
          }
        ) }, H.id)),
        /* @__PURE__ */ r("li", { children: /* @__PURE__ */ r(
          _t,
          {
            title: "Custom…",
            detail: "Set the line inversion yourself",
            current: E === "custom",
            onClick: () => m("custom")
          }
        ) })
      ] })
    ] }), M = /* @__PURE__ */ r(S, { variant: "ghost", onClick: t, children: "Cancel" });
  else if (d === "custom")
    N = /* @__PURE__ */ r(Vl, { node: a, value: f, onChange: h }), M = /* @__PURE__ */ r(O, { children: [
      /* @__PURE__ */ r(S, { variant: "ghost", onClick: () => m("pick"), children: "Back" }),
      /* @__PURE__ */ r(S, { onClick: () => L({ kind: "custom", uart: f }), children: "Apply" })
    ] });
  else if (d === "applying")
    N = /* @__PURE__ */ r("div", { className: "space-y-4", children: [
      /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: "Applying the new settings. This takes about 30 seconds; the AC keeps running as it was." }),
      /* @__PURE__ */ r($l, { state: c.state })
    ] }), M = /* @__PURE__ */ r(S, { variant: "ghost", onClick: t, children: "Close" });
  else {
    const H = !!b || c.state === "failed", I = p?.kind === "recipe" ? `Settings for ${p.recipe.name}` : p?.kind === "custom" ? "Your custom settings" : p?.kind === "revert" ? "Your previous settings" : "Standard settings";
    H ? (N = /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ r(Se, { className: "h-6 w-6 shrink-0 text-fault" }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "The settings weren't applied" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: b || (a.failures.recipe ? Wt(a.failures.recipe).hint : "The adapter kept its previous settings.") })
      ] })
    ] }), M = /* @__PURE__ */ r(O, { children: [
      /* @__PURE__ */ r(S, { variant: "ghost", onClick: t, children: "Close" }),
      /* @__PURE__ */ r(S, { variant: "outline", onClick: () => m("pick"), children: "Choose again" })
    ] })) : c.ac_response === "ok" ? (N = /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ r(Pe, { className: "h-6 w-6 shrink-0 text-ok" }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "Talking to your AC" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: [
          I,
          " are active and your indoor unit is answering."
        ] }),
        c.persisted === !1 && /* @__PURE__ */ r("p", { className: "text-sm text-warn", children: "The adapter could not save them, so they are lost when it restarts. Apply them again after a restart." })
      ] })
    ] }), M = /* @__PURE__ */ r(S, { onClick: t, children: "Done" })) : (N = /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ r(be, { className: "h-6 w-6 shrink-0 text-warn" }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "Didn't work: your AC isn't answering" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: [
          I,
          " are active, but the indoor unit stopped responding. Go back to the previous settings, or try another option."
        ] })
      ] })
    ] }), M = /* @__PURE__ */ r(O, { children: [
      /* @__PURE__ */ r(S, { variant: "ghost", onClick: t, children: "Keep anyway" }),
      /* @__PURE__ */ r(S, { variant: "outline", onClick: () => m("pick"), children: "Try another" }),
      c.can_revert && /* @__PURE__ */ r(S, { onClick: () => L({ kind: "revert" }, () => o(a)), children: "Go back" })
    ] }));
  }
  const D = !V || y;
  return /* @__PURE__ */ r(
    le,
    {
      open: !0,
      onOpenChange: (H) => !H && t(),
      size: "md",
      icon: /* @__PURE__ */ r(Lo, { className: "h-5 w-5" }),
      title: `Connection settings for ${a.name}`,
      subtitle: d === "pick" && $ ? `Now using: ${nt(c)}${Ce($.uart) ? ` · ${Ce($.uart)}` : ""}${Je($.uart) ? ` · ${Je($.uart)}` : ""}` : void 0,
      footer: /* @__PURE__ */ r("div", { className: "flex flex-wrap justify-end gap-2 w-full", children: M }),
      children: /* @__PURE__ */ r("div", { className: "py-2", children: D && (d === "pick" || d === "custom") ? /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: V ? "Wait for the current task on this adapter to finish." : "The adapter is offline." }) : N })
    }
  );
}, Ra = (e) => e && e.replace(/^v/, ""), Dl = ({ nodeId: e, onClose: t }) => {
  const a = Fe(e), n = k((f) => f.hass), i = k((f) => f.flashNode), o = k((f) => f.setActiveModal), s = ct(a?.brand), [l, c] = C(null);
  if (!a) return null;
  const u = Ra(a.installed_version), d = a.is_online !== !1, m = De(a);
  return /* @__PURE__ */ r(
    le,
    {
      open: !0,
      onOpenChange: (f) => !f && t(),
      size: "md",
      icon: /* @__PURE__ */ r(Nr, { className: "h-5 w-5" }),
      title: "Version history",
      subtitle: s ? `${s.brand_name} firmware for ${a.name}` : a.name,
      footer: /* @__PURE__ */ r(S, { variant: "ghost", onClick: t, children: "Close" }),
      children: !s || s.history.length === 0 ? /* @__PURE__ */ r("p", { className: "py-6 text-center text-sm text-ha-muted", children: "No versions published for this AC brand." }) : /* @__PURE__ */ r("ul", { className: "divide-y divide-ha-divider", children: s.history.map((f) => {
        const h = Ra(f.version) === u, p = Re(f.published_at, n, { withDatePrefix: !0 });
        return /* @__PURE__ */ r("li", { className: "py-3 flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ r("div", { className: "min-w-0", children: [
            /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: [
              f.version,
              /* @__PURE__ */ r("span", { className: "text-ha-muted font-normal", children: [
                " ",
                "· ",
                Oe[f.channel] ?? f.channel
              ] })
            ] }),
            p && /* @__PURE__ */ r("p", { className: "text-xs text-ha-muted", children: p })
          ] }),
          /* @__PURE__ */ r("div", { className: "flex items-center gap-2 shrink-0", children: [
            /* @__PURE__ */ r(
              S,
              {
                variant: "ghost",
                size: "sm",
                className: "text-ha-primary",
                onClick: () => o("changelog", a, f.version),
                children: "Notes"
              }
            ),
            h ? /* @__PURE__ */ r("span", { className: "text-xs text-ha-muted px-2", children: "Installed" }) : l === f.version ? /* @__PURE__ */ r(
              S,
              {
                size: "sm",
                disabled: !d || m,
                onClick: async () => {
                  await i(a, s.key, f.version), t();
                },
                children: "Confirm install"
              }
            ) : /* @__PURE__ */ r(
              S,
              {
                variant: "outline",
                size: "sm",
                disabled: !d || m,
                className: _(!d && "opacity-50"),
                onClick: () => c(f.version),
                children: "Install"
              }
            )
          ] })
        ] }, f.version);
      }) })
    }
  );
}, Fl = ({ onClose: e }) => {
  const t = k((o) => o.fleetNodes), a = k((o) => o.catalog), n = k((o) => o.updateAll), i = X(() => jt(t), [t]);
  return /* @__PURE__ */ r(
    le,
    {
      open: !0,
      onOpenChange: (o) => !o && e(),
      size: "md",
      icon: /* @__PURE__ */ r(Co, { className: "h-5 w-5" }),
      title: `Update ${i.length} ${i.length === 1 ? "adapter" : "adapters"}?`,
      subtitle: "Each adapter installs the latest firmware for its own AC brand. Keep the indoor units powered.",
      footer: /* @__PURE__ */ r("div", { className: "flex justify-end gap-2 w-full", children: [
        /* @__PURE__ */ r(S, { variant: "ghost", onClick: e, children: "Cancel" }),
        /* @__PURE__ */ r(
          S,
          {
            disabled: i.length === 0,
            onClick: () => {
              n(), e();
            },
            children: "Update"
          }
        )
      ] }),
      children: /* @__PURE__ */ r("ul", { className: "divide-y divide-ha-divider", children: i.map((o) => {
        const s = a?.brands.find((l) => l.key === o.brand);
        return /* @__PURE__ */ r("li", { className: "py-2.5 flex items-center justify-between gap-3 text-sm", children: [
          /* @__PURE__ */ r("div", { className: "min-w-0", children: [
            /* @__PURE__ */ r("p", { className: "font-medium truncate", children: o.name }),
            /* @__PURE__ */ r("p", { className: "text-ha-muted truncate", children: s?.brand_name ?? o.brand })
          ] }),
          /* @__PURE__ */ r("div", { className: "text-right shrink-0", children: [
            /* @__PURE__ */ r("p", { children: [
              o.update?.from_version ?? "—",
              " → ",
              o.update?.to_version
            ] }),
            o.update?.channel && /* @__PURE__ */ r("p", { className: "text-xs text-ha-muted", children: Oe[o.update.channel] ?? o.update.channel })
          ] })
        ] }, o.node_id);
      }) })
    }
  );
}, Ol = {
  esphome_pending: "New OpenHVAC adapter found",
  ready: "OpenHVAC adapter ready to add"
}, Pl = {
  esphome_pending: "Sets it up in Home Assistant and adds it here.",
  ready: "Already connected to Home Assistant."
}, El = {
  esphome_pending: "Set up adapter",
  ready: "Add adapter"
}, zl = {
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
}, Il = "/config/integrations/dashboard";
function Bl(e) {
  return Object.values(e?.areas ?? {}).map((t) => ({ id: t.area_id, name: t.name })).sort((t, a) => t.name.localeCompare(a.name));
}
const jl = { info: "text-info", warn: "text-warn", fault: "text-fault" }, Ul = ({ candidate: e }) => {
  const t = k((d) => d.adoptCandidate), a = k((d) => d.hass), n = X(() => Bl(a), [a]), [i, o] = C(""), [s, l] = C(!1), [c, u] = C(null);
  return /* @__PURE__ */ r("article", { className: "flex flex-col rounded-[var(--radius)] border-2 border-dashed border-ha-border bg-ha-card/60 text-ha-text", children: [
    /* @__PURE__ */ r("div", { className: "px-4 pt-4 pb-3 space-y-1 flex-1", children: [
      /* @__PURE__ */ r("div", { className: "flex items-start justify-between gap-3", children: [
        /* @__PURE__ */ r("h3", { className: "text-base font-medium truncate", children: Ol[e.stage] }),
        /* @__PURE__ */ r($o, { className: "h-5 w-5 text-ha-primary shrink-0" })
      ] }),
      /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted truncate", children: e.title }),
      e.host && /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted truncate", children: e.host }),
      /* @__PURE__ */ r("p", { className: "text-xs text-ha-muted", children: Pl[e.stage] }),
      n.length > 0 && /* @__PURE__ */ r("label", { className: "block pt-2 text-xs text-ha-muted", children: [
        "Area",
        /* @__PURE__ */ r(
          "select",
          {
            value: i,
            disabled: s,
            onChange: (d) => o(d.target.value),
            className: "mt-1 block w-full h-9 rounded-lg border border-ha-border bg-ha-card px-3 text-sm text-ha-text focus:outline-none focus:border-ha-primary disabled:opacity-60",
            children: [
              /* @__PURE__ */ r("option", { value: "", children: "No area" }),
              n.map((d) => /* @__PURE__ */ r("option", { value: d.id, children: d.name }, d.id))
            ]
          }
        )
      ] }),
      c && /* @__PURE__ */ r("p", { className: `text-xs ${jl[c.tone]}`, children: [
        c.text,
        c.openHomeAssistant && /* @__PURE__ */ r(O, { children: [
          " ",
          /* @__PURE__ */ r("a", { className: "underline", href: Il, target: "_top", children: "Open Home Assistant" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ r("footer", { className: "border-t border-ha-divider px-4 py-2.5 min-h-[61px] flex items-center", children: /* @__PURE__ */ r(
      S,
      {
        isLoading: s,
        loadingText: "Adding…",
        onClick: async () => {
          l(!0), u(null);
          const d = await t(e.entry_id, i || void 0);
          l(!1), d !== "added" && u(zl[d]);
        },
        children: El[e.stage]
      }
    ) })
  ] });
}, Da = { twoColumns: 820, threeColumns: 1500 };
function Wl(e) {
  return e >= Da.threeColumns ? 3 : e >= Da.twoColumns ? 2 : 1;
}
function Zl() {
  const e = q(null), [t, a] = C(1);
  return Ae(() => {
    const n = e.current;
    if (!n) return;
    const i = () => a(Wl(n.clientWidth));
    i();
    const o = new ResizeObserver(i);
    return o.observe(n), () => o.disconnect();
  }, []), [e, t];
}
const Yl = {
  restart: { needsNode: !0, render: ({ node: e, close: t }) => /* @__PURE__ */ r(Ds, { node: e, onClose: t }) },
  rollback: { needsNode: !0, render: ({ node: e, close: t }) => /* @__PURE__ */ r(Fs, { node: e, onClose: t }) },
  changelog: {
    needsNode: !0,
    render: ({ node: e, targetVersion: t, close: a }) => /* @__PURE__ */ r(Tl, { node: e, targetVersion: t, onClose: a })
  },
  settings: {
    needsNode: !0,
    render: ({ node: e, close: t }) => /* @__PURE__ */ r(Es, { open: !0, onClose: t, node: e })
  },
  change_ac: {
    needsNode: !0,
    render: ({ node: e, close: t }) => /* @__PURE__ */ r(Sl, { nodeId: e.node_id, onClose: t })
  },
  recipe: {
    needsNode: !0,
    render: ({ node: e, close: t }) => /* @__PURE__ */ r(Rl, { nodeId: e.node_id, onClose: t })
  },
  version_history: {
    needsNode: !0,
    render: ({ node: e, close: t }) => /* @__PURE__ */ r(Dl, { nodeId: e.node_id, onClose: t })
  },
  update_all: { needsNode: !1, render: ({ close: e }) => /* @__PURE__ */ r(Fl, { onClose: e }) }
}, ql = () => {
  const { type: e, node: t, targetVersion: a } = k((s) => s.activeModal), n = k((s) => s.setActiveModal);
  if (!e) return null;
  const i = Yl[e];
  if (i.needsNode && !t) return null;
  const o = () => n(null);
  return /* @__PURE__ */ r(O, { children: i.render({ node: t, targetVersion: a, close: o }) });
}, Gl = ({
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
), Kl = 6, Xl = [
  "fault",
  "no_ac_response",
  "rolled_back",
  "safe_recovery",
  "not_configured"
];
function Ql(e, t) {
  if (e.length === 0) return "";
  const a = [`${e.length} ${e.length === 1 ? "adapter" : "adapters"}`];
  t > 0 && a.push(`${t} ${t === 1 ? "update" : "updates"} ready`);
  const n = e.filter((o) => Xl.includes(o.health)).length;
  n > 0 && a.push(`${n} ${n === 1 ? "needs" : "need"} attention`);
  const i = e.filter((o) => o.health === "offline").length;
  return i > 0 && a.push(`${i} offline`), a.join(" · ");
}
const Jl = ({ narrow: e }) => {
  const t = k((y) => y.fleetNodes), a = k((y) => y.unmanagedCandidates), n = k((y) => y.isLoading), i = k((y) => y.isRefreshing), o = k((y) => y.searchQuery), s = k((y) => y.setSearchQuery), l = k((y) => y.subscribeFleet), c = k((y) => y.refreshFleet), u = k((y) => y.probeNode), d = k((y) => y.setActiveModal), m = q(null), [f, h] = Zl(), [p, g] = C(!1);
  B(() => {
    let y;
    return l().then(($) => {
      y = $;
    }), u(), () => y?.();
  }, [l, u]), B(() => {
    const y = m.current;
    if (!y) return;
    let $ = y.querySelector("ha-menu-button");
    $ || ($ = document.createElement("ha-menu-button"), y.appendChild($)), $.hass = k.getState().hass, $.narrow = !!e;
  }, [e]);
  const b = X(() => jt(t), [t]), v = Ql(t, b.length), w = X(() => {
    const y = o.toLowerCase().trim();
    return y ? t.filter(
      ($) => [$.name, $.area, $.host, $.mac, $.brand].some((E) => (E || "").toLowerCase().includes(y))
    ) : t;
  }, [t, o]), x = t.length > Kl, L = h === 1 ? "inline" : "dialog", V = !n && t.length === 0 && a.length === 0;
  return /* @__PURE__ */ r("div", { className: "h-full w-full flex flex-col bg-ha-bg text-ha-text font-sans overflow-hidden", children: [
    /* @__PURE__ */ r(ql, {}),
    L === "dialog" && /* @__PURE__ */ r(Al, {}),
    /* @__PURE__ */ r(
      "header",
      {
        className: "shrink-0 h-14 flex items-center gap-1 pl-1 pr-2 sm:pr-4 z-10",
        style: { background: "var(--ha-header-bg)", color: "var(--ha-header-text)" },
        children: [
          /* @__PURE__ */ r("div", { ref: m, className: "flex items-center" }),
          /* @__PURE__ */ r("h1", { className: "ml-3 min-w-0 flex items-center gap-2 text-lg font-normal whitespace-nowrap", children: [
            /* @__PURE__ */ r(Gl, { className: "h-5 w-auto" }),
            /* @__PURE__ */ r("span", { className: "font-medium", children: "LinkerLabs" }),
            /* @__PURE__ */ r("span", { className: "opacity-75", children: "Companion" })
          ] }),
          h > 1 && /* @__PURE__ */ r("span", { className: "ml-4 text-sm opacity-80 truncate min-w-0", children: v }),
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
                  g(!0);
                  try {
                    await c();
                  } finally {
                    g(!1);
                  }
                },
                className: "h-10 w-10 rounded-full flex items-center justify-center hover:bg-[color-mix(in_srgb,currentColor_12%,transparent)] transition-colors disabled:opacity-60",
                children: /* @__PURE__ */ r(Ro, { className: _("h-6 w-6", (i || p) && "animate-spin") })
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ r("main", { className: "flex-1 w-full overflow-y-auto overflow-x-hidden", children: /* @__PURE__ */ r("div", { ref: f, className: "p-4 sm:p-6 space-y-4 pb-24", children: [
      v && h === 1 && /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: v }),
      x && /* @__PURE__ */ r("div", { className: "relative max-w-md", children: [
        /* @__PURE__ */ r(Gt, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-ha-muted" }),
        /* @__PURE__ */ r(
          "input",
          {
            type: "search",
            value: o,
            onInput: (y) => s(y.target.value),
            placeholder: "Search adapters",
            "aria-label": "Search adapters",
            className: "w-full h-10 pl-10 pr-3 text-sm bg-ha-card border border-ha-border rounded-full text-ha-text placeholder:text-ha-muted focus:outline-none focus:border-ha-primary"
          }
        )
      ] }),
      n && t.length === 0 ? /* @__PURE__ */ r("div", { className: "flex items-center justify-center gap-2 py-24 text-ha-muted", children: [
        /* @__PURE__ */ r(Q, { className: "h-5 w-5 animate-spin" }),
        /* @__PURE__ */ r("span", { className: "text-sm", children: "Loading adapters…" })
      ] }) : V ? /* @__PURE__ */ r("div", { className: "py-16 px-6 max-w-md mx-auto space-y-4", children: [
        /* @__PURE__ */ r("div", { className: "text-center space-y-2", children: [
          /* @__PURE__ */ r(Mt, { className: "h-12 w-12 mx-auto text-ha-muted" }),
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
      ] }) : /* @__PURE__ */ r(O, { children: [
        /* @__PURE__ */ r(
          "div",
          {
            className: "grid gap-4",
            style: {
              gridTemplateColumns: `repeat(${h}, minmax(0, 1fr))`,
              alignItems: h === 1 ? "start" : "stretch"
            },
            children: [
              a.map((y) => /* @__PURE__ */ r(Ul, { candidate: y }, y.entry_id)),
              w.map((y) => /* @__PURE__ */ r(Nl, { nodeId: y.node_id, detailMode: L }, y.node_id))
            ]
          }
        ),
        x && w.length === 0 && /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted text-center py-8", children: [
          'No adapters match "',
          o,
          '".'
        ] })
      ] })
    ] }) })
  ] });
}, ec = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:var(--oh-font);font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}h1,h2,h3,h4{font-weight:500;letter-spacing:.005em}:host,.ha-react-app-root,.ha-react-portal-root{font-variant-numeric:tabular-nums;text-rendering:optimizeLegibility}.\\!container{width:100%!important}.container{width:100%}@media(min-width:640px){.\\!container{max-width:640px!important}.container{max-width:640px}}@media(min-width:768px){.\\!container{max-width:768px!important}.container{max-width:768px}}@media(min-width:1024px){.\\!container{max-width:1024px!important}.container{max-width:1024px}}@media(min-width:1280px){.\\!container{max-width:1280px!important}.container{max-width:1280px}}@media(min-width:1536px){.\\!container{max-width:1536px!important}.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.pointer-events-none{pointer-events:none}.visible{visibility:visible}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.inset-0{inset:0}.-bottom-1{bottom:-.25rem}.-right-1{right:-.25rem}.bottom-0{bottom:0}.bottom-1\\.5{bottom:.375rem}.bottom-4{bottom:1rem}.bottom-full{bottom:100%}.left-0{left:0}.left-2{left:.5rem}.left-3{left:.75rem}.left-4{left:1rem}.right-0{right:0}.right-1\\.5{right:.375rem}.right-2\\.5{right:.625rem}.right-3{right:.75rem}.right-4{right:1rem}.top-1\\/2{top:50%}.top-3{top:.75rem}.top-4{top:1rem}.top-full{top:100%}.z-10{z-index:10}.z-20{z-index:20}.z-30{z-index:30}.z-50{z-index:50}.m-0{margin:0}.m-2{margin:.5rem}.-mx-1{margin-left:-.25rem;margin-right:-.25rem}.-mx-2{margin-left:-.5rem;margin-right:-.5rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-auto{margin-top:auto;margin-bottom:auto}.-mr-1{margin-right:-.25rem}.-mt-1{margin-top:-.25rem}.mb-1{margin-bottom:.25rem}.mb-2{margin-bottom:.5rem}.mb-2\\.5{margin-bottom:.625rem}.mb-4{margin-bottom:1rem}.ml-1\\.5{margin-left:.375rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.ml-4{margin-left:1rem}.ml-auto{margin-left:auto}.mr-1\\.5{margin-right:.375rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-1\\.5{margin-top:.375rem}.mt-2{margin-top:.5rem}.mt-auto{margin-top:auto}.box-content{box-sizing:content-box}.line-clamp-2{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}.block{display:block}.inline-block{display:inline-block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.table{display:table}.grid{display:grid}.hidden{display:none}.h-1\\.5{height:.375rem}.h-10{height:2.5rem}.h-12{height:3rem}.h-14{height:3.5rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-7{height:1.75rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-\\[18px\\]{height:18px}.h-\\[min\\(58vh\\,520px\\)\\]{height:min(58vh,520px)}.h-\\[min\\(72vh\\,760px\\)\\]{height:min(72vh,760px)}.h-full{height:100%}.h-px{height:1px}.h-screen{height:100vh}.max-h-64{max-height:16rem}.max-h-72{max-height:18rem}.max-h-\\[50vh\\]{max-height:50vh}.max-h-\\[calc\\(100dvh-1\\.5rem\\)\\]{max-height:calc(100dvh - 1.5rem)}.max-h-\\[calc\\(100vh-1\\.5rem\\)\\]{max-height:calc(100vh - 1.5rem)}.min-h-0{min-height:0px}.min-h-5{min-height:1.25rem}.min-h-\\[260px\\]{min-height:260px}.min-h-\\[36px\\]{min-height:36px}.min-h-\\[40px\\]{min-height:40px}.min-h-\\[61px\\]{min-height:61px}.min-h-\\[min\\(58vh\\,520px\\)\\]{min-height:min(58vh,520px)}.min-h-\\[min\\(72vh\\,760px\\)\\]{min-height:min(72vh,760px)}.min-h-full{min-height:100%}.w-1\\.5{width:.375rem}.w-10{width:2.5rem}.w-12{width:3rem}.w-16{width:4rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-20{width:5rem}.w-24{width:6rem}.w-28{width:7rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-40{width:10rem}.w-5{width:1.25rem}.w-6{width:1.5rem}.w-7{width:1.75rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-\\[3px\\]{width:3px}.w-auto{width:auto}.w-full{width:100%}.w-max{width:-moz-max-content;width:max-content}.min-w-0{min-width:0px}.min-w-\\[140px\\]{min-width:140px}.min-w-\\[220px\\]{min-width:220px}.min-w-\\[8rem\\]{min-width:8rem}.min-w-full{min-width:100%}.max-w-2xl{max-width:42rem}.max-w-4xl{max-width:56rem}.max-w-6xl{max-width:72rem}.max-w-full{max-width:100%}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-sm{max-width:24rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.grow{flex-grow:1}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-0\\.5{--tw-translate-x: .125rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-3\\.5{--tw-translate-x: .875rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-\\[18px\\]{--tw-translate-x: 18px;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.-rotate-90{--tw-rotate: -90deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-ew-resize{cursor:ew-resize}.cursor-nesw-resize{cursor:nesw-resize}.cursor-not-allowed{cursor:not-allowed}.cursor-ns-resize{cursor:ns-resize}.cursor-nwse-resize{cursor:nwse-resize}.cursor-pointer{cursor:pointer}.touch-none{touch-action:none}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-text{-webkit-user-select:text;-moz-user-select:text;user-select:text}.resize{resize:both}.list-decimal{list-style-type:decimal}.break-inside-avoid{-moz-column-break-inside:avoid;break-inside:avoid}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-end{align-items:flex-end}.items-center{align-items:center}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-4{gap:1rem}.gap-5{gap:1.25rem}.gap-\\[2px\\]{gap:2px}.gap-x-2{-moz-column-gap:.5rem;column-gap:.5rem}.gap-x-4{-moz-column-gap:1rem;column-gap:1rem}.gap-y-1{row-gap:.25rem}.gap-y-3{row-gap:.75rem}.space-y-0\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.125rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.125rem * var(--tw-space-y-reverse))}.space-y-1>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.25rem * var(--tw-space-y-reverse))}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-2\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.625rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.625rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.space-y-6>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.5rem * var(--tw-space-y-reverse))}.divide-y>:not([hidden])~:not([hidden]){--tw-divide-y-reverse: 0;border-top-width:calc(1px * calc(1 - var(--tw-divide-y-reverse)));border-bottom-width:calc(1px * var(--tw-divide-y-reverse))}.divide-ha-divider>:not([hidden])~:not([hidden]){--tw-divide-opacity: 1;border-color:color-mix(in srgb,var(--ha-divider) calc(var(--tw-divide-opacity, 1) * 100%),transparent)}.self-start{align-self:flex-start}.self-end{align-self:flex-end}.self-center{align-self:center}.overflow-auto{overflow:auto}.overflow-hidden{overflow:hidden}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overflow-x-hidden{overflow-x:hidden}.overflow-y-hidden{overflow-y:hidden}.overscroll-contain{overscroll-behavior:contain}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre{white-space:pre}.whitespace-pre-wrap{white-space:pre-wrap}.break-words{overflow-wrap:break-word}.break-all{word-break:break-all}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:1rem}.rounded-\\[1px\\]{border-radius:1px}.rounded-\\[var\\(--radius\\)\\]{border-radius:var(--radius)}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-xl{border-radius:.75rem}.rounded-t-\\[var\\(--radius\\)\\]{border-top-left-radius:var(--radius);border-top-right-radius:var(--radius)}.rounded-br-sm{border-bottom-right-radius:calc(var(--radius) - 4px)}.border{border-width:1px}.border-0{border-width:0px}.border-2{border-width:2px}.border-b{border-bottom-width:1px}.border-b-2{border-bottom-width:2px}.border-r-2{border-right-width:2px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-border{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-fault\\/20{border-color:color-mix(in srgb,var(--oh-fault) 20%,transparent)}.border-fault\\/30{border-color:color-mix(in srgb,var(--oh-fault) 30%,transparent)}.border-fault\\/40{border-color:color-mix(in srgb,var(--oh-fault) 40%,transparent)}.border-ha-border{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-ha-border\\/60{border-color:color-mix(in srgb,var(--ha-card-border) 60%,transparent)}.border-ha-border\\/80{border-color:color-mix(in srgb,var(--ha-card-border) 80%,transparent)}.border-ha-divider{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-divider) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-ha-divider\\/60{border-color:color-mix(in srgb,var(--ha-divider) 60%,transparent)}.border-ha-muted\\/50{border-color:color-mix(in srgb,var(--ha-text-secondary) 50%,transparent)}.border-ha-primary{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-info{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--oh-info) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-info\\/30{border-color:color-mix(in srgb,var(--oh-info) 30%,transparent)}.border-info\\/40{border-color:color-mix(in srgb,var(--oh-info) 40%,transparent)}.border-ok{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--oh-ok) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-ok\\/30{border-color:color-mix(in srgb,var(--oh-ok) 30%,transparent)}.border-transparent{border-color:transparent}.border-warn{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--oh-warn) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-warn\\/20{border-color:color-mix(in srgb,var(--oh-warn) 20%,transparent)}.border-warn\\/30{border-color:color-mix(in srgb,var(--oh-warn) 30%,transparent)}.border-warn\\/40{border-color:color-mix(in srgb,var(--oh-warn) 40%,transparent)}.bg-\\[\\#070a11\\]{--tw-bg-opacity: 1;background-color:rgb(7 10 17 / var(--tw-bg-opacity, 1))}.bg-black\\/80{background-color:#000c}.bg-card{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-current{background-color:currentColor}.bg-destructive,.bg-fault{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-fault) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-fault\\/10{background-color:color-mix(in srgb,var(--oh-fault) 10%,transparent)}.bg-fault\\/20{background-color:color-mix(in srgb,var(--oh-fault) 20%,transparent)}.bg-ha-bg{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-bg) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-border{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-card{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-card-subtle{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-subtle) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-card-subtle\\/40{background-color:color-mix(in srgb,var(--ha-card-subtle) 40%,transparent)}.bg-ha-card-subtle\\/60{background-color:color-mix(in srgb,var(--ha-card-subtle) 60%,transparent)}.bg-ha-card\\/60{background-color:color-mix(in srgb,var(--ha-card) 60%,transparent)}.bg-ha-divider{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-divider) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-muted{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-primary{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-primary\\/10{background-color:color-mix(in srgb,var(--ha-primary) 10%,transparent)}.bg-info{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-info) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-info\\/10{background-color:color-mix(in srgb,var(--oh-info) 10%,transparent)}.bg-info\\/15{background-color:color-mix(in srgb,var(--oh-info) 15%,transparent)}.bg-info\\/20{background-color:color-mix(in srgb,var(--oh-info) 20%,transparent)}.bg-info\\/5{background-color:color-mix(in srgb,var(--oh-info) 5%,transparent)}.bg-ok{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-ok) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ok\\/10{background-color:color-mix(in srgb,var(--oh-ok) 10%,transparent)}.bg-primary{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-secondary{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-subtle) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-transparent{background-color:transparent}.bg-warn{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-warn) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-warn\\/10{background-color:color-mix(in srgb,var(--oh-warn) 10%,transparent)}.bg-warn\\/15{background-color:color-mix(in srgb,var(--oh-warn) 15%,transparent)}.bg-warn\\/20{background-color:color-mix(in srgb,var(--oh-warn) 20%,transparent)}.bg-white{--tw-bg-opacity: 1;background-color:rgb(255 255 255 / var(--tw-bg-opacity, 1))}.bg-gradient-to-br{background-image:linear-gradient(to bottom right,var(--tw-gradient-stops))}.from-warn\\/10{--tw-gradient-from: color-mix(in srgb, var(--oh-warn) 10% , transparent) var(--tw-gradient-from-position);--tw-gradient-to: rgb(255 255 255 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.via-ha-card{--tw-gradient-to: color-mix(in srgb, var(--ha-card) 0% , transparent) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), color-mix(in srgb, var(--ha-card) 100% , transparent) var(--tw-gradient-via-position), var(--tw-gradient-to)}.to-ha-card{--tw-gradient-to: color-mix(in srgb, var(--ha-card) 100% , transparent) var(--tw-gradient-to-position)}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1{padding:.25rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-2\\.5{padding:.625rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-6{padding-left:1.5rem;padding-right:1.5rem}.px-8{padding-left:2rem;padding-right:2rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-12{padding-top:3rem;padding-bottom:3rem}.py-16{padding-top:4rem;padding-bottom:4rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-2\\.5{padding-top:.625rem;padding-bottom:.625rem}.py-24{padding-top:6rem;padding-bottom:6rem}.py-3{padding-top:.75rem;padding-bottom:.75rem}.py-4{padding-top:1rem;padding-bottom:1rem}.py-6{padding-top:1.5rem;padding-bottom:1.5rem}.py-8{padding-top:2rem;padding-bottom:2rem}.pb-1{padding-bottom:.25rem}.pb-2{padding-bottom:.5rem}.pb-24{padding-bottom:6rem}.pb-3{padding-bottom:.75rem}.pl-1{padding-left:.25rem}.pl-10{padding-left:2.5rem}.pl-3{padding-left:.75rem}.pl-5{padding-left:1.25rem}.pl-7{padding-left:1.75rem}.pr-1{padding-right:.25rem}.pr-2{padding-right:.5rem}.pr-3{padding-right:.75rem}.pr-6{padding-right:1.5rem}.pr-8{padding-right:2rem}.pt-0{padding-top:0}.pt-0\\.5{padding-top:.125rem}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.pt-4{padding-top:1rem}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.font-sans{font-family:var(--oh-font)}.text-\\[11\\.5px\\]{font-size:11.5px}.text-base{font-size:16px;line-height:24px}.text-lg{font-size:20px;line-height:28px}.text-sm{font-size:14px;line-height:20px}.text-xs{font-size:12px;line-height:16px}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.capitalize{text-transform:capitalize}.italic{font-style:italic}.tabular-nums{--tw-numeric-spacing: tabular-nums;font-variant-numeric:var(--tw-ordinal) var(--tw-slashed-zero) var(--tw-numeric-figure) var(--tw-numeric-spacing) var(--tw-numeric-fraction)}.leading-none{line-height:1}.leading-relaxed{line-height:1.625}.leading-tight{line-height:1.25}.tracking-tight{letter-spacing:-.025em}.tracking-wider{letter-spacing:.05em}.tracking-widest{letter-spacing:.1em}.text-card-foreground{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-destructive-foreground{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.text-fault{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-fault) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-fault\\/60{color:color-mix(in srgb,var(--oh-fault) 60%,transparent)}.text-fault\\/80{color:color-mix(in srgb,var(--oh-fault) 80%,transparent)}.text-foreground{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-ha-muted{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-ha-muted\\/50{color:color-mix(in srgb,var(--ha-text-secondary) 50%,transparent)}.text-ha-muted\\/60{color:color-mix(in srgb,var(--ha-text-secondary) 60%,transparent)}.text-ha-muted\\/70{color:color-mix(in srgb,var(--ha-text-secondary) 70%,transparent)}.text-ha-muted\\/80{color:color-mix(in srgb,var(--ha-text-secondary) 80%,transparent)}.text-ha-primary{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-ha-text{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-info{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-info) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-muted-foreground{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-ok{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-ok) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-primary{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-primary-foreground{color:var(--text-primary-color, #ffffff)}.text-secondary-foreground{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-200{--tw-text-opacity: 1;color:rgb(226 232 240 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-warn{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-warn) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline{text-decoration-line:underline}.underline-offset-2{text-underline-offset:2px}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.accent-\\[var\\(--ha-primary\\)\\]{accent-color:var(--ha-primary)}.opacity-25{opacity:.25}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-75{opacity:.75}.opacity-80{opacity:.8}.opacity-90{opacity:.9}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-inner{--tw-shadow: inset 0 2px 4px 0 rgb(0 0 0 / .05);--tw-shadow-colored: inset 0 2px 4px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-lg{--tw-shadow: 0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1);--tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[var\\(--ha-shadow\\)\\]{--tw-shadow-color: var(--ha-shadow);--tw-shadow: var(--tw-shadow-colored)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.ring{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(3px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-0{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(0px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-2{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-ha-card{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-card) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-100{transition-duration:.1s}.duration-150{transition-duration:.15s}.duration-300{transition-duration:.3s}.ease-in-out{transition-timing-function:cubic-bezier(.4,0,.2,1)}@keyframes enter{0%{opacity:var(--tw-enter-opacity, 1);transform:translate3d(var(--tw-enter-translate-x, 0),var(--tw-enter-translate-y, 0),0) scale3d(var(--tw-enter-scale, 1),var(--tw-enter-scale, 1),var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity, 1);transform:translate3d(var(--tw-exit-translate-x, 0),var(--tw-exit-translate-y, 0),0) scale3d(var(--tw-exit-scale, 1),var(--tw-exit-scale, 1),var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))}}.animate-in{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.fade-in{--tw-enter-opacity: 0}.zoom-in-95{--tw-enter-scale: .95}.duration-100{animation-duration:.1s}.duration-150{animation-duration:.15s}.duration-300{animation-duration:.3s}.ease-in-out{animation-timing-function:cubic-bezier(.4,0,.2,1)}.running{animation-play-state:running}.paused{animation-play-state:paused}.\\[column-gap\\:40px\\]{-moz-column-gap:40px;column-gap:40px}.\\[column-width\\:340px\\]{-moz-column-width:340px;column-width:340px}.\\[contain-intrinsic-size\\:auto_15px\\]{contain-intrinsic-size:auto 15px}.\\[contain\\:layout_paint_style\\]{contain:layout paint style}.\\[content-visibility\\:auto\\]{content-visibility:auto}.\\[scrollbar-width\\:none\\]{scrollbar-width:none}:host{display:block;box-sizing:border-box}:host(openhvac-panel){display:flex;flex-direction:column;width:100%;height:100%;height:100dvh;overflow:hidden;box-sizing:border-box}:host(openhvac-card){display:block;width:100%;box-sizing:border-box}:host,:root,.ha-react-app-root,.ha-react-portal-root,.openhvac-scope,#ha-portal-root{--radius: var(--ha-card-border-radius, 12px);--ha-bg: var(--primary-background-color, #fafafa);--ha-card: var(--card-background-color, var(--ha-card-background, #ffffff));--ha-card-subtle: var(--secondary-background-color, #e5e5e5);--ha-card-border: var(--ha-card-border-color, var(--divider-color, rgba(0, 0, 0, .12)));--ha-divider: var(--divider-color, rgba(0, 0, 0, .12));--ha-primary: var(--primary-color, #03a9f4);--ha-brand: #0ea5e9;--ha-text-primary: var(--primary-text-color, #212121);--ha-text-secondary: var(--secondary-text-color, #727272);--ha-header-bg: var(--app-header-background-color, var(--ha-primary));--ha-header-text: var(--app-header-text-color, var(--text-primary-color, #ffffff));--ha-shadow: var(--ha-card-box-shadow, none);--oh-ok: var(--success-color, #43a047);--oh-warn: var(--warning-color, #ffa600);--oh-fault: var(--error-color, #db4437);--oh-info: var(--info-color, #039be5);--ha-success: var(--oh-ok);--ha-warning: var(--oh-warn);--ha-error: var(--oh-fault);font-size:14px;line-height:1.5;--oh-font: Roboto, "Noto", -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Arial, sans-serif;font-family:var(--oh-font);color:var(--ha-text-primary);background-color:var(--ha-bg);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.ha-react-app-root{width:100%;min-height:100%;box-sizing:border-box}:host(openhvac-panel) .ha-react-app-root{height:100%;display:flex;flex-direction:column;overflow:hidden}*,*:before,*:after{box-sizing:border-box}:host,.ha-react-app-root,main{scrollbar-width:thin;scrollbar-color:var(--ha-divider) transparent}.font-terminal{font-family:ui-monospace,SFMono-Regular,SF Mono,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:"liga" 0,"calt" 0;letter-spacing:-.01em}::-webkit-scrollbar{width:8px;height:8px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:var(--ha-divider);border-radius:4px}::-webkit-scrollbar-thumb:hover{background:var(--ha-text-secondary)}.prose-ha{color:var(--ha-text-primary);line-height:1.6}.prose-ha h1{font-size:.95rem;font-weight:700;color:var(--ha-text-primary);margin-bottom:.5rem}.prose-ha h2{font-size:.85rem;font-weight:700;color:var(--ha-primary);margin-top:.75rem;margin-bottom:.35rem}.prose-ha h3{font-size:.8rem;font-weight:600;color:var(--ha-text-primary);margin-top:.5rem;margin-bottom:.25rem}.prose-ha p{margin-bottom:.5rem;color:var(--ha-text-secondary);font-size:.75rem}.prose-ha ul{list-style-type:disc;padding-left:1.25rem;margin-bottom:.5rem;display:flex;flex-direction:column;gap:.25rem}.prose-ha li{font-size:.75rem;color:var(--ha-text-secondary)}.prose-ha code{padding:.15rem .35rem;border-radius:.25rem;background:var(--ha-card-subtle);color:var(--oh-warn);font-family:monospace;font-size:.75rem}.prose-ha pre{padding:.75rem;border-radius:.5rem;background:var(--ha-card-subtle);border:1px solid var(--ha-card-border);overflow-x:auto;margin:.5rem 0;font-family:monospace;font-size:.75rem}.prose-ha a{color:var(--ha-primary);text-decoration:underline}.prose-ha strong{color:var(--ha-text-primary);font-weight:600}[data-device-offline=true] button:not(.allow-offline),[data-device-offline=true] [role=button]:not(.allow-offline),[data-device-offline=true] input,[data-device-offline=true] select{pointer-events:none;opacity:.5}@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.01ms!important;transition-duration:.01ms!important}}@keyframes presence-ring{0%{box-shadow:0 0 color-mix(in srgb,currentColor 55%,transparent)}70%{box-shadow:0 0 0 7px transparent}to{box-shadow:0 0 0 0 transparent}}.presence-dot[data-pulse=slow]{animation:presence-ring 2.4s ease-out infinite}.presence-dot[data-pulse=fast]{animation:presence-ring 1s ease-out infinite}[data-resizing=true]{box-shadow:none!important;-webkit-user-select:none;-moz-user-select:none;user-select:none}[data-resizing=true] *:not([data-edge]){pointer-events:none;transition:none!important}.placeholder\\:text-ha-muted::-moz-placeholder{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.placeholder\\:text-ha-muted::placeholder{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.placeholder\\:text-ha-muted\\/60::-moz-placeholder{color:color-mix(in srgb,var(--ha-text-secondary) 60%,transparent)}.placeholder\\:text-ha-muted\\/60::placeholder{color:color-mix(in srgb,var(--ha-text-secondary) 60%,transparent)}.hover\\:border-ha-border\\/80:hover{border-color:color-mix(in srgb,var(--ha-card-border) 80%,transparent)}.hover\\:border-ha-primary:hover{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.hover\\:border-ha-primary\\/60:hover{border-color:color-mix(in srgb,var(--ha-primary) 60%,transparent)}.hover\\:bg-\\[color-mix\\(in_srgb\\,currentColor_12\\%\\,transparent\\)\\]:hover{background-color:color-mix(in srgb,currentColor 12%,transparent)}.hover\\:bg-destructive\\/80:hover{background-color:color-mix(in srgb,var(--oh-fault) 80%,transparent)}.hover\\:bg-destructive\\/90:hover{background-color:color-mix(in srgb,var(--oh-fault) 90%,transparent)}.hover\\:bg-fault\\/30:hover{background-color:color-mix(in srgb,var(--oh-fault) 30%,transparent)}.hover\\:bg-fault\\/90:hover{background-color:color-mix(in srgb,var(--oh-fault) 90%,transparent)}.hover\\:bg-ha-border:hover{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.hover\\:bg-ha-border\\/60:hover{background-color:color-mix(in srgb,var(--ha-card-border) 60%,transparent)}.hover\\:bg-ha-card-subtle:hover{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-subtle) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.hover\\:bg-ha-card-subtle\\/40:hover{background-color:color-mix(in srgb,var(--ha-card-subtle) 40%,transparent)}.hover\\:bg-ha-card-subtle\\/50:hover{background-color:color-mix(in srgb,var(--ha-card-subtle) 50%,transparent)}.hover\\:bg-info\\/90:hover{background-color:color-mix(in srgb,var(--oh-info) 90%,transparent)}.hover\\:bg-ok:hover{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-ok) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.hover\\:bg-primary\\/80:hover{background-color:color-mix(in srgb,var(--ha-primary) 80%,transparent)}.hover\\:bg-primary\\/90:hover{background-color:color-mix(in srgb,var(--ha-primary) 90%,transparent)}.hover\\:bg-secondary\\/80:hover{background-color:color-mix(in srgb,var(--ha-card-subtle) 80%,transparent)}.hover\\:bg-warn\\/90:hover{background-color:color-mix(in srgb,var(--oh-warn) 90%,transparent)}.hover\\:text-fault:hover{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-fault) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.hover\\:text-ha-text:hover{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.hover\\:text-info:hover{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-info) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:opacity-90:hover{opacity:.9}.focus\\:border-ha-primary:focus{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-1:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-ha-primary:focus{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus\\:ring-ha-primary\\/30:focus{--tw-ring-color: color-mix(in srgb, var(--ha-primary) 30% , transparent)}.focus\\:ring-info:focus{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--oh-info) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus\\:ring-ring:focus{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-1:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-2:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ha-primary:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus-visible\\:ring-offset-1:focus-visible{--tw-ring-offset-width: 1px}.focus-visible\\:ring-offset-ha-card:focus-visible{--tw-ring-offset-color: color-mix(in srgb, var(--ha-card) 100% , transparent)}.active\\:bg-fault\\/40:active{background-color:color-mix(in srgb,var(--oh-fault) 40%,transparent)}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-default:disabled{cursor:default}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-40:disabled{opacity:.4}.disabled\\:opacity-50:disabled{opacity:.5}.disabled\\:opacity-60:disabled{opacity:.6}.disabled\\:hover\\:border-ha-border:hover:disabled{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.disabled\\:hover\\:bg-transparent:hover:disabled{background-color:transparent}@media(min-width:640px){.sm\\:right-4{right:1rem}.sm\\:top-4{top:1rem}.sm\\:mt-0{margin-top:0}.sm\\:line-clamp-none{overflow:visible;display:block;-webkit-box-orient:horizontal;-webkit-line-clamp:none}.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:h-10{height:2.5rem}.sm\\:h-8{height:2rem}.sm\\:max-h-\\[56vh\\]{max-height:56vh}.sm\\:max-h-\\[calc\\(100dvh-3rem\\)\\]{max-height:calc(100dvh - 3rem)}.sm\\:max-h-\\[calc\\(100vh-3rem\\)\\]{max-height:calc(100vh - 3rem)}.sm\\:min-h-\\[360px\\]{min-height:360px}.sm\\:w-10{width:2.5rem}.sm\\:min-w-\\[200px\\]{min-width:200px}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:gap-1\\.5{gap:.375rem}.sm\\:gap-2{gap:.5rem}.sm\\:gap-3{gap:.75rem}.sm\\:gap-4{gap:1rem}.sm\\:space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:self-center{align-self:center}.sm\\:rounded-xl{border-radius:.75rem}.sm\\:p-3{padding:.75rem}.sm\\:p-4{padding:1rem}.sm\\:p-6{padding:1.5rem}.sm\\:p-\\[18px\\]{padding:18px}.sm\\:px-2\\.5{padding-left:.625rem;padding-right:.625rem}.sm\\:px-4{padding-left:1rem;padding-right:1rem}.sm\\:py-16{padding-top:4rem;padding-bottom:4rem}.sm\\:py-3\\.5{padding-top:.875rem;padding-bottom:.875rem}.sm\\:pb-4{padding-bottom:1rem}.sm\\:pr-4{padding-right:1rem}.sm\\:pt-3{padding-top:.75rem}.sm\\:text-left{text-align:left}.sm\\:text-\\[12px\\]{font-size:12px}.sm\\:text-base{font-size:16px;line-height:24px}.sm\\:text-sm{font-size:14px;line-height:20px}.sm\\:text-xs{font-size:12px;line-height:16px}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:p-6{padding:1.5rem}}@media(min-width:1024px){.lg\\:inline{display:inline}}.\\[\\&\\:\\:-webkit-scrollbar\\]\\:hidden::-webkit-scrollbar{display:none}', tc = jn({
  component: Jl,
  styles: ec,
  onHassChange: (e) => k.getState().setHass(e)
});
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", tc);
} catch {
}
export {
  zn as HassErrorBoundary,
  tc as OpenHVACPanel,
  dr as PortalContext,
  En as PortalProvider,
  Bn as adoptStylesheet,
  In as createAdoptedStylesheet,
  jn as createHassElement,
  Pn as usePortalContainer
};
