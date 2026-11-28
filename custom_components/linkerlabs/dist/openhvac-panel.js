var R, Fr, ae, yt, Ye, Pr, Be, Or, $t, kt, Er, et = Symbol.for("pv"), qe = {}, Ge = [], qa = /^m(i|n|o|s|text|space)$/, tt = Array.isArray, rt = Ge.slice, ne = Object.assign;
function ue(e) {
  e && e.parentNode && e.remove();
}
function ke(e, t, r) {
  var n, o, i, s = {}, l = arguments.length;
  for (i in t) i == "key" ? n = t[i] : i == "ref" && typeof e != "function" ? o = t[i] : s[i] = t[i];
  return l > 2 && (s.children = l > 3 ? rt.call(arguments, 2) : r), me(e, s, n, o, null);
}
function Ga(e, t, r) {
  var n, o, i, s = ne({}, e.props), l = arguments.length;
  for (i in t) i == "key" ? n = t[i] : i == "ref" && typeof e.type != "function" ? o = t[i] : s[i] = t[i];
  return l > 2 && (s.children = l > 3 ? rt.call(arguments, 2) : r), me(e.type, s, n !== void 0 ? n : e.key, o !== void 0 ? o : e.ref, null);
}
function me(e, t, r, n, o) {
  var i = { type: e, props: t, key: r, ref: n, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: et, __v: o || ++Fr, __i: -1, __u: 0 };
  return !o && R.vnode && R.vnode(i), i;
}
function Ka() {
  return { current: null };
}
function P(e) {
  return e.children;
}
function te(e, t) {
  this.props = e, this.context = t, this.__g = 0;
}
function ie(e, t) {
  if (t == null) return e.__ && ie(e.__, e.__i + 1);
  for (var r; t < e.__k.length; t++) if ((r = e.__k[t]) && r.__e) return r.__e;
  return typeof e.type != "function" || e.props.__P ? null : ie(e);
}
function Xa(e) {
  var t, r = e.__v, n = r.__e, o = [], i = [], s = e.__P;
  s && ((t = ne({ constructor: et }, r)).__v = r.__v + 1, R.vnode && R.vnode(t), Rt(s, t, r, e.__n, s.namespaceURI, 32 & r.__u ? [n] : null, o, n || ie(r), 32 & r.__u, i), t.__v = r.__v, t.__.__k[t.__i] = t, Wr(o, t, i), r.__ = r.__e = null, t.__e != n && zr(t));
}
function zr(e) {
  if ((e = e.__) && e.__c && !e.props.__P) return e.__e = null, e.__k.some(function(t) {
    return t && (e.__e = t.__e);
  }), zr(e);
}
function Nt(e) {
  (8 & e.__g || (e.__g |= 8, ae.push(e), Ye++)) && yt == R.debounceRendering || ((yt = R.debounceRendering) || queueMicrotask)(Ir);
}
function Ir() {
  try {
    for (var e, t = 1; ae.length; ) ae.length > t && ae.sort(Pr), e = ae.shift(), t = ae.length, 8 & e.__g && Xa(e);
  } finally {
    (Ye = ae.length) && (yt || queueMicrotask)(Ir);
  }
}
function Br(e, t, r, n, o, i, s, l, c, d, u) {
  var p, m, h, f, g, b, v = n.__k || Ge, w = t.length;
  for (c = Qa(r, t, v, c, w), p = 0; p < w; p++) (h = r.__k[p]) != null && (m = ~h.__i && v[h.__i] || qe, h.__i = p, b = Rt(e, h, m, o, i, s, l, c, d, u), f = h.__e, (m.ref != h.ref || 8 & m.__u) && (m.ref && Dt(m.ref, null, h, m), h.ref && u.push(h.ref, h.__c || f, h)), g = g || f, 4 & h.__u ? (c = Ur(h, c, e, !m.__v), m.__e && (m.__e = null)) : typeof h.type == "function" && b !== void 0 ? c = b : f && (c = f.nextSibling), h.__u &= -21);
  return r.__e = g, c;
}
function Qa(e, t, r, n, o) {
  var i, s, l, c, d, u, p, m, h, f = r.length, g = f, b = 0, v = 0, w = e.__k = Array(o);
  for (i = 0; i < o; i++) (s = t[i]) != null && typeof s != "boolean" && typeof s != "function" ? (typeof s != "object" || s.constructor === String ? s = w[i] = me(null, s) : tt(s) ? s = w[i] = me(P, { children: s }) : s.constructor === et && s.__b ? s = w[i] = me(s.type, s.props, s.key, s.ref, s.__v) : w[i] = s, c = i + b, s.__ = e, s.__b = e.__b + 1, l = null, ~(d = s.__i = Ja(s, r, c, g)) && (g--, (l = r[d]) && (l.__u |= 2)), l && l.__v ? (s.__u |= 16, d == c - 1 ? b-- : d == c + 1 ? b++ : d != c && (d > c ? b-- : b++, v = 1)) : (~d || (o > f ? b-- : o < f && b++), typeof s.type != "function" && (s.__u |= 4))) : w[i] = null;
  if (v) {
    for (u = [], p = [], i = 0; i < o; i++) if ((s = w[i]) && 16 & s.__u) {
      for (b = 0, m = u.length; b < m; ) u[h = b + m >> 1] < s.__i ? b = h + 1 : m = h;
      u[b] = s.__i, p[i] = b + 1;
    }
    for (b = u.length; i--; ) p[i] && (p[i] == b ? b-- : w[i].__u |= 4);
  }
  if (g) for (i = 0; i < f; i++) !(l = r[i]) || 2 & l.__u || (l.__e == n && (n = ie(l)), Ft(l, l));
  return n;
}
function Ur(e, t, r, n) {
  var o, i, s, l;
  if (typeof e.type == "function") {
    if (e.props.__P) return t;
    if (o = e.__k) for (i = 0; i < o.length; i++) o[i] && (o[i].__ = e, t = Ur(o[i], t, r, !1));
    return t;
  }
  for (t && !t.parentNode && (t = ie(e)) && !t.parentNode && (t = null), s = e.__e, l = t; l && l.nodeType == 8; ) l = l.nextSibling;
  for (s != l && (!n && r.moveBefore && s.parentNode ? r.moveBefore(s, t) : r.insertBefore(s, t || null)), t = s; (t = t && t.nextSibling) && t.nodeType == 8 && !t.data.startsWith("$s"); ) ;
  return t;
}
function pe(e, t) {
  return t = t || [], e != null && typeof e != "boolean" && (tt(e) ? e.some(function(r) {
    pe(r, t);
  }) : t.push(e)), t;
}
function Ja(e, t, r, n) {
  var o, i = e.key, s = e.type, l = t[r], c = l && !(2 & l.__u);
  if (l === null && i == null || c && i == l.key && s == l.type) return r;
  if (n > (c ? 1 : 0)) {
    for (o = r - 1; o >= 0; o--) if ((l = t[o]) && !(2 & l.__u) && i == l.key && s == l.type) return o;
    for (o = r + 1; o < t.length; o++) if ((l = t[o]) && !(2 & l.__u) && i == l.key && s == l.type) return o;
  }
  return -1;
}
function er(e, t, r) {
  r == null && (r = ""), t[0] == "-" ? e.setProperty(t, r) : e[t] = r;
}
function Ee(e, t, r, n, o) {
  var i, s;
  if (t == "style") if (typeof r == "string") e.style.cssText = r;
  else {
    if (typeof n == "string" && (e.style.cssText = n = ""), n) for (t in n) r && t in r || er(e.style, t);
    if (r) for (t in r) n && r[t] == n[t] || er(e.style, t, r[t]);
  }
  else if (t[0] == "o" && t[1] == "n") typeof r != "function" && (r = null), typeof n != "function" && (n = null), (e.__e || (e.__e = {}))[t] = r, r && n || (s = kt[t] || (kt[t] = en(t)), (e.__a || (e.__a = {}))[t] = $t, i = t != (t = t.replace(Or, "$1")), (t = t.slice(2))[0] < "a" && (t = t.toLowerCase()), r ? e.addEventListener(t, s, i) : e.removeEventListener(t, s, i));
  else {
    if (o == "http://www.w3.org/2000/svg") t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
    else if (t != "width" && t != "height" && t != "href" && t != "list" && t != "form" && t != "tabIndex" && t != "download" && t != "rowSpan" && t != "colSpan" && t != "role" && t != "popover" && t in e) try {
      return void (e[t] = r ?? "");
    } catch {
    }
    if (typeof r == "function") return;
    r == null || r === !1 && t[4] != "-" ? e.removeAttribute(t) : e.setAttribute(t, t == "popover" && r == 1 ? "" : r);
  }
}
function en(e) {
  return function(t) {
    var r = this.__e;
    if (r) {
      if (r = r[e], t[Be] == null) t[Be] = $t++;
      else if (t[Be] < this.__a[e]) return;
      return r(R.event ? R.event(t) : t);
    }
  };
}
function Rt(e, t, r, n, o, i, s, l, c, d) {
  var u, p, m, h, f, g, b, v, w, x, C, T, y, $, E, q, A, O, k = t.type;
  if (t.constructor !== et) return null;
  128 & r.__u && (c = 32 & r.__u, u = r.__c.__z) && (t.__u |= c, p = i = [], u.nodeType == 8 ? l = Ue(u, i) : i.push(u), l = i[0] || l), (u = R.__b) && u(t);
  e: if (typeof k == "function") {
    m = s.length;
    try {
      if (v = t.props, w = (u = k.prototype) && u.render, x = (u = k.contextType) && n[u.__c], C = u ? x ? x.props.value : u.__ : n, (h = r.__c) ? (t.__c = h, 2 & h.__g && (h.__g |= 1)) : (w ? t.__c = h = new k(v, C) : (t.__c = h = new te(v, C), h.constructor = k, h.render = rn), x && x.sub(h), h.state || (h.state = {}), h.__n = n, h.__g |= 8, h.__h = [], h.__k = []), w && (h.__s || (h.__s = h.state), k.getDerivedStateFromProps && (h.__s == h.state && (h.__s = ne({}, h.__s)), ne(h.__s, k.getDerivedStateFromProps(v, h.__s)))), f = h.props, g = h.state, h.__v = t, r.__c) {
        if (v !== f && w && !k.getDerivedStateFromProps && h.componentWillReceiveProps && h.componentWillReceiveProps(v, C), t.__v == r.__v && !(8 & h.__g) || !(4 & h.__g) && h.shouldComponentUpdate && h.shouldComponentUpdate(v, h.__s, C) === !1) {
          t.__v != r.__v && (h.props = v, h.state = h.__s, h.__g &= -9), t.__e = r.__e, t.__k = r.__k, t.__k.some(function(V) {
            V && (V.__ = t);
          }), Ge.push.apply(h.__h, h.__k), h.__k = [], h.__h.length && s.push(h), l = ie(r);
          break e;
        }
        h.componentWillUpdate && h.componentWillUpdate(v, h.__s, C), w && h.componentDidUpdate && h.__h.push(function() {
          h.componentDidUpdate(f, g, b);
        });
      } else w && !k.getDerivedStateFromProps && h.componentWillMount && h.componentWillMount(), w && h.componentDidMount && h.__h.push(h.componentDidMount);
      h.context = C, h.props = v, h.__P = e, h.__g &= -5, T = R.__r, y = w ? 25 : 0;
      do
        h.__g &= -9, T && T(t), u = h.render(h.props, h.state = h.__s, h.context);
      while (8 & h.__g && ++y < 25);
      w && (Ge.push.apply(h.__h, h.__k), h.__k = []), h.state = h.__s, h.getChildContext && (n = ne({}, n, h.getChildContext())), w && r.__c && h.getSnapshotBeforeUpdate && (b = h.getSnapshotBeforeUpdate(f, g)), $ = u && u.type === P && u.key == null ? u.props.children : u, v.__P && (u = l, o = (e = v.__P).namespaceURI, c = i = null, r.props && r.props.__P != e && (r.__k.some(function(V) {
        V && Ft(V, V);
      }), r.__k = null), l = r.__k ? ie(r, 0) : null), l = Br(e, tt($) ? $ : [$], t, r, n, o, i, s, l, c, d), v.__P && (t.__e = null, l = u), t.__u &= -161, p && p.some(ue), h.__h.length && s.push(h), 1 & h.__g && (h.__g &= -4);
    } catch (V) {
      if (s.length = m, t.__v = null, c || i) if (V && V.then) {
        if (t.__u |= 128 | c, i) {
          for (~(A = i.indexOf(l || void 0)) || (A = i.length); (O = i[A - 1]) && O.nodeType == 8; ) A--;
          for (; A < i.length; A++) if (O = i[A]) if (i[A] = null, E) {
            if (O == q) break;
          } else {
            if (O.nodeType != 8) break;
            O.data.startsWith("$s") && (q = Ue(E = O));
          }
        }
        if (!E) {
          for (; l && l.nodeType == 8 && l.nextSibling; ) l = l.nextSibling;
          E = l;
        }
        (u = Ue(E = t.__c.__z || (t.__c.__z = E))) ? (t.__e = E, l = u) : t.__e = l, l = l && l.nextSibling;
      } else i && i.some(ue);
      else t.__e = r.__e;
      t.__k || (t.__k = r.__k || []), V && V.then || jr(t), R.__e(V, t, r);
    }
  } else l = t.__e = tn(r.__e, t, r, n, o, i, s, c, d, e);
  return (u = R.diffed) && u(t), l;
}
function Ue(e, t) {
  if (e && e.nodeType == 8 && e.data.startsWith("$s")) for (var r = 1; e = e.nextSibling; ) {
    if (e.nodeType == 8) {
      if (e.data.startsWith("$s")) r++;
      else if (e.data.startsWith("/$s") && !--r) return e;
    }
    t && t.push(e);
  }
}
function jr(e) {
  e && (e.__c && (e.__c.__g |= 4), e.__k && e.__k.some(jr));
}
function Wr(e, t, r) {
  for (var n = 0; n < r.length; ) Dt(r[n++], r[n++], r[n++]);
  R.__c && R.__c(t, e), e.some(function(o) {
    try {
      e = o.__h, o.__h = [], e.some(function(i) {
        i.call(o);
      });
    } catch (i) {
      R.__e(i, o.__v);
    }
  });
}
function tn(e, t, r, n, o, i, s, l, c, d) {
  var u, p, m, h, f, g, b, v, w = r.props || qe, x = t.props, C = t.type;
  if (C == "svg" ? o = "http://www.w3.org/2000/svg" : C == "math" ? o = "http://www.w3.org/1998/Math/MathML" : o || (o = "http://www.w3.org/1999/xhtml"), i) {
    for (u = 0; u < i.length; u++) if ((f = i[u]) && (C ? f.localName == C : f.nodeType == 3)) {
      e = f, i[u] = null;
      break;
    }
  }
  if (!e) {
    if (v = d.ownerDocument || document, !C) return v.createTextNode(x);
    e = v.createElementNS(o, C, x.is ? x : d), l && (R.__m && R.__m(t, i), l = !1), i = null;
  }
  if (C) {
    if (d = C == "template" && e.content || e, i = C == "textarea" && x.defaultValue != null ? null : i && rt.call(d.childNodes), !l && i) for (w = {}, u = 0; u < e.attributes.length; u++) w[(f = e.attributes[u]).name] = f.value;
    for (u in w) f = w[u], u == "dangerouslySetInnerHTML" ? m = f : u == "children" || u in x || u == "value" && "defaultValue" in x || u == "checked" && "defaultChecked" in x || Ee(e, u, null, f, o);
    for (u in x) f = x[u], u == "children" ? h = f : u == "dangerouslySetInnerHTML" ? p = f : u == "value" ? g = f : u == "checked" ? b = f : l && typeof f != "function" || w[u] === f || Ee(e, u, f, w[u], o);
    p ? (l || m && (p.__html == m.__html || p.__html == e.innerHTML) || (e.innerHTML = p.__html), t.__k = []) : (m && (e.textContent = ""), (C == "foreignObject" || o == "http://www.w3.org/1998/Math/MathML" && qa.test(C)) && (o = "http://www.w3.org/1999/xhtml"), Br(d, tt(h) ? h : [h], t, r, n, o, i, s, i ? i[0] : r.__k && ie(r, 0), l, c), i && i.some(ue)), l && C != "textarea" || (u = "value", C == "progress" && g == null ? e.removeAttribute(u) : g == null || g === e[u] && (C != "progress" || g) || Ee(e, u, g, w[u], o), u = "checked", b != null && b != e[u] && Ee(e, u, b, w[u], o));
  } else w === x || l && e.data == x || (e.data = x);
  return e;
}
function Dt(e, t, r, n) {
  try {
    typeof e == "function" ? t ? t.__x = e(t) || 1 : n && (n = n.__c || n.__e) && (t = n.__x) && (n.__x = null, typeof t == "function" ? t() : e(null)) : e.current = t;
  } catch (o) {
    R.__e(o, r);
  }
}
function Ft(e, t, r) {
  var n, o, i, s;
  if (R.unmount && R.unmount(e), !(n = e.ref) || n.current && n.current != e.__e || Dt(n, null, t, e), n = e.__c) {
    if (n.componentWillUnmount) try {
      n.componentWillUnmount();
    } catch (l) {
      R.__e(l, t);
    }
    n.__P = n.__n = null;
  }
  if (n = e.__k) for (s = 0; s < n.length; s++) n[s] && Ft(n[s], t, typeof e.type != "function" || r && !e.props.__P);
  !r && (n = e.__c) && (n = n.__z) && (o = Ue(n, i = [])) && (n == e.__e && i.some(ue), ue(o), ue(n)), r || ue(e.__e), e.__e = e.__c = e.__ = null;
}
function rn(e, t, r) {
  return this.constructor(e, r);
}
function Pt(e, t) {
  var r, n, o, i;
  R.__ && R.__(e, t), t.nodeType == 9 && (t = t.documentElement), n = (r = e && 32 & e.__u) ? null : t.__k, t.__k = me(P, { children: [e] }), o = [], i = [], Rt(t, t.__k, n || qe, qe, t.namespaceURI, n ? null : t.firstChild ? rt.call(t.childNodes) : null, o, n ? n.__e : t.firstChild, r, i), Wr(o, t.__k, i), t.__k.props.children = null;
}
function an(e, t) {
  e && typeof e == "object" && (e.__u |= 32), Pt(e, t);
}
function Ot(e) {
  function t(r) {
    var n, o;
    return this.getChildContext || (n = /* @__PURE__ */ new Set(), (o = {})[t.__c] = this, this.getChildContext = function() {
      return o;
    }, this.shouldComponentUpdate = function(i) {
      this.props.value != i.value && n.forEach(function(s) {
        s.__g |= 4, Nt(s);
      });
    }, this.sub = function(i) {
      n.add(i);
      var s = i.componentWillUnmount;
      i.componentWillUnmount = function() {
        n.delete(i), s && s.call(i);
      };
    }), r.children;
  }
  return t.__c = "__cC" + Er++, t.__ = e, t.Provider = (t.Consumer = function(r, n) {
    return r.children(n);
  }).contextType = t, t;
}
function nn(e) {
  return e.children;
}
function on(e, t) {
  return me(nn, { __P: t, children: e });
}
R = { __e: function(e, t, r, n) {
  for (var o, i, s; t = t.__; ) if ((o = t.__c) && !(1 & o.__g)) {
    o.__g |= 4;
    try {
      if ((s = (i = o.constructor) && i.getDerivedStateFromError) && o.setState(i.getDerivedStateFromError(e)), o.componentDidCatch && (o.componentDidCatch(e, n || {}), s = 1), s && 8 & o.__g) return void (o.__g |= 2);
    } catch (l) {
      e = l;
    }
  }
  throw Ye = 0, e;
} }, Fr = 0, te.prototype.setState = function(e, t) {
  var r = this.__s;
  r && r != this.state || (r = this.__s = ne({}, this.state)), typeof e == "function" && (e = e(ne({}, r), this.props)), e && (ne(r, e), this.__v && (t && this.__k.push(t), Nt(this)));
}, te.prototype.forceUpdate = function(e) {
  this.__v && (this.__g |= 4, e && this.__h.push(e), Nt(this));
}, te.prototype.render = P, ae = [], Ye = 0, Pr = function(e, t) {
  return e.__v.__b - t.__v.__b;
}, Be = Symbol(), Or = /(PointerCapture)$|Capture$/i, $t = 0, kt = {}, Er = 0;
var sn = Symbol.for("pv"), ln = 0;
function a(e, t, r, n, o, i) {
  t || (t = {});
  var s, l, c = t;
  if ("ref" in c && typeof e != "function") for (l in c = {}, t) l == "ref" ? s = t[l] : c[l] = t[l];
  var d = { type: e, props: c, key: r, ref: s, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: sn, __v: --ln, __i: -1, __u: 0 };
  return R.vnode && R.vnode(d), d;
}
var se, U, ht, tr, Ct = Object.is, Ne = 0, Zr = [], Lt = [], B = R, rr = B.__b, ar = B.__r, nr = B.diffed, or = B.__c, ir = B.unmount, sr = B.__;
function Le(e, t) {
  B.__h && B.__h(U, e, Ne || t), Ne = 0;
  var r = U.__H || (U.__H = { __: [], __h: [] });
  return e >= r.__.length && r.__.push({}), r.__[e];
}
function L(e) {
  return Ne = 1, Et(Kr, e);
}
function Et(e, t, r) {
  var n = Le(se++, 2);
  if (n.t = e, !n.__c && (n.__ = [r ? r(t) : Kr(void 0, t), function(i) {
    var s = (n.__N || n.__)[0], l = n.t(s, i);
    Ct(s, l) || (n.__N = [l, n.__[1]], n.__c.setState({}));
  }], n.__c = U, !U.__f)) {
    U.__f = !0;
    var o = U.shouldComponentUpdate;
    U.shouldComponentUpdate = function(i, s, l) {
      var c = this.__H;
      if (!c) return !0;
      var d = !1, u = this.props != i;
      if (c.__.some(function(m) {
        m.__N && (d = !0, Ct(m.__[0], m.__N[0]) || (u = !0));
      }), o) {
        var p = o.call(this, i, s, l);
        return d ? p || u : p;
      }
      return !d || u;
    };
  }
  return n.__;
}
function j(e, t) {
  var r = Le(se++, 3);
  !B.__s && zt(r.__H, t) && (r.__P = !0, r.__ = e, r.u = t, U.__H.__h.push(r));
}
function Ae(e, t) {
  var r = Le(se++, 4);
  !B.__s && zt(r.__H, t) && (r.__P = !1, r.__ = e, r.u = t, U.__h.push(r));
}
function Y(e) {
  return Ne = 5, X(function() {
    return { current: e };
  }, []);
}
function Yr(e, t, r) {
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
  }, r == null ? r : r.concat(e));
}
function X(e, t) {
  var r = Le(se++, 7);
  return zt(r.__H, t) && (r.__ = e(), r.__H = t), r.__;
}
function K(e, t) {
  return Ne = 8, X(function() {
    return e;
  }, t);
}
function $e(e) {
  var t = U.context[e.__c], r = Le(se++, 9);
  return r.c = e, t ? (r.__ == null && (r.__ = !0, t.sub(U)), t.props.value) : e.__;
}
function qr(e, t) {
  B.useDebugValue && B.useDebugValue(t ? t(e) : e);
}
function Gr() {
  var e = Le(se++, 11);
  if (!e.__) {
    for (var t = U.__v; !t.__m && t.__; ) t = t.__;
    var r = t.__m || (t.__m = [0, 0]);
    e.__ = "P" + r[0] + "-" + r[1]++;
  }
  return e.__;
}
function cn() {
  var e;
  do {
    for (; e = Lt.shift(); ) try {
      Ve(e);
    } catch (r) {
      B.__e(r, { __: (e = e.__P) && e.__v });
    }
    for (; e = Zr.shift(); ) {
      var t = e.__H;
      if (e.__P && t) try {
        t.__h.some(Ve), t.__h.some(At), t.__h = [];
      } catch (r) {
        t.__h = [], B.__e(r, e.__v);
      }
    }
  } while (Lt.length);
}
B.__b = function(e) {
  U = null, rr && rr(e);
}, B.__ = function(e, t) {
  e && t.__k && t.__k.__m && (e.__m = t.__k.__m), sr && sr(e, t);
}, B.__r = function(e) {
  ar && ar(e), se = 0;
  var t = (U = e.__c).__H;
  t && (ht == U ? U.__h = [] : (t.__h.some(Ve), t.__h.some(At), se = 0), t.__h = [], t.__.some(function(r) {
    r.__N && (r.__ = r.__N), r.u = r.__N = void 0;
  })), ht = U;
}, B.diffed = function(e) {
  nr && nr(e);
  var t = e.__c;
  t && t.__H && (t.__H.__h.length && cr(Zr.push(t)), t.__H.__.some(function(r) {
    r.u && (r.__H = r.u);
  })), ht = U = null;
}, B.__c = function(e, t) {
  t.some(function(r) {
    try {
      r.__h.some(Ve), r.__h = r.__h.filter(function(n) {
        return !n.__ || At(n);
      });
    } catch (n) {
      r.__h = [function() {
        throw n;
      }];
    }
  }), or && or(e, t);
}, B.unmount = function(e) {
  ir && ir(e);
  var t, r, n = e.__c;
  n && n.__H && (n.__H.__.some(function(o) {
    try {
      if (o.__P && o.__c) {
        if (r === void 0) {
          for (r = e.__; r && (!r.__c || !r.__c.__P); ) r = r.__;
          r = r && r.__c;
        }
        o.__P = r, cr(Lt.push(o));
      } else Ve(o);
    } catch (i) {
      t = i;
    }
  }), n.__H = void 0, t && B.__e(t, n.__v));
};
var lr = typeof requestAnimationFrame == "function";
function dn(e) {
  var t, r = function() {
    clearTimeout(n), lr && cancelAnimationFrame(t), setTimeout(e);
  }, n = setTimeout(r, 35);
  lr && (t = requestAnimationFrame(r));
}
function cr(e) {
  e != 1 && tr == B.requestAnimationFrame || ((tr = B.requestAnimationFrame) || dn)(cn);
}
function Ve(e) {
  var t = U, r = e.__c;
  typeof r == "function" && (e.__c = void 0, r()), U = t;
}
function At(e) {
  var t = U;
  e.__c = e.__(), U = t;
}
function zt(e, t) {
  return !e || e.length != t.length || t.some(function(r, n) {
    return !Ct(r, e[n]);
  });
}
function Kr(e, t) {
  return typeof t == "function" ? t(e) : t;
}
var dr = function(e, t, r) {
  return e == null ? null : pe(pe(e).map(t.bind(r)));
}, un = { map: dr, forEach: dr, count: function(e) {
  return e ? pe(e).length : 0;
}, only: function(e) {
  var t = pe(e);
  if (t.length != 1) throw "Children.only";
  return t[0];
}, toArray: pe }, Ke = Object.assign;
function St(e, t) {
  for (var r in e) if (r != "__source" && e[r] !== t[r]) return !0;
  for (var n in t) if (n != "__source" && !(n in e)) return !0;
  return !1;
}
var hn = /^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;
function mn() {
  function e(t, r) {
    this.props = t, this.context = r;
  }
  return (e.prototype = new te()).isPureReactComponent = !0, e.prototype.shouldComponentUpdate = function(t, r) {
    return St(this.props, t) || St(this.state, r);
  }, e;
}
var pn = /* @__PURE__ */ mn(), fn = Symbol.for("react.forward_ref");
function re(e) {
  function t(r) {
    var n = Ke({}, r);
    return delete n.ref, e(n, r.ref || null);
  }
  return t.$$typeof = fn, t.render = e, t.prototype.isReactComponent = !0, t.displayName = "ForwardRef(" + (e.displayName || e.name) + ")", t;
}
function Xr(e) {
  e();
}
function Qr(e) {
  return e;
}
function Jr() {
  return [!1, Xr];
}
var ea = Ae;
function gn(e) {
  var t = Y(e);
  return t.current = e, function() {
    return t.current.apply(void 0, arguments);
  };
}
function bn(e, t) {
  function r(o) {
    var i = this.props.ref;
    return i != o.ref && i && (typeof i == "function" ? i(null) : i.current = null), t ? !t(this.props, o) || i != o.ref : St(this.props, o);
  }
  function n(o) {
    return this.shouldComponentUpdate = r, ke(e, o);
  }
  return n.displayName = "Memo(" + (e.displayName || e.name) + ")", n.prototype.isReactComponent = !0, n.type = e, n;
}
function ta(e, t) {
  var r = on(e, t);
  return r.containerInfo = t, r;
}
var ye, je, ur, ra = Symbol.for("react.element"), vn = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, wn = /[A-Z0-9]/g, xn = typeof document < "u", aa = /* @__PURE__ */ oa(function(e, t, r) {
  var n = R.__s || je ? (r || t)() : t(), o = L({ t: { __: n, u: t } }), i = o[0].t, s = o[1];
  return Ae(function() {
    i.__ = n, i.u = t, mt(i) && s({ t: i });
  }, [e, n, t]), j(function() {
    return mt(i) && s({ t: i }), e(function() {
      mt(i) && s({ t: i });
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
var _n = function(e) {
  return /fil|che|rad/.test(e);
};
function na(e, t, r) {
  return t.__k == null && (t.textContent = ""), Pt(e, t), typeof r == "function" && r(), e ? e.__c : null;
}
function yn(e, t, r) {
  return an(e, t), typeof r == "function" && r(), e ? e.__c : null;
}
te.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
  Object.defineProperty(te.prototype, e, { configurable: !0, get: function() {
    return this["UNSAFE_" + e];
  }, set: function(t) {
    Object.defineProperty(this, e, { configurable: !0, writable: !0, value: t });
  } });
});
var hr = R.event;
R.event = function(e) {
  return hr && (e = hr(e)), e.persist = function() {
  }, e.isPropagationStopped = function() {
    return this.cancelBubble;
  }, e.isDefaultPrevented = function() {
    return this.defaultPrevented;
  }, e.nativeEvent = e;
};
var kn = { configurable: !0, get: function() {
  return this.class;
} }, mr = R.vnode;
function oa(e) {
  if (!ur) {
    ur = !0;
    var t = R.__r;
    R.__r = function(n) {
      t && t(n), 32 & n.__u && (je = n), ye = n.__c;
    };
    var r = R.diffed;
    R.diffed = function(n) {
      r && r(n), ye = null, je == n && (je = null);
    };
  }
  return e;
}
R.vnode = function(e) {
  if (typeof e.type == "string") (function(n) {
    var o = n.props, i = n.type, s = {}, l = i.indexOf("-") == -1;
    for (var c in o) {
      var d = o[c];
      if (!(c == "value" && "defaultValue" in o && d == null || xn && c == "children" && i == "noscript" || c == "class" || c == "className")) {
        if (c == "style" && d && d.constructor == Object) {
          var u = void 0;
          for (var p in d) typeof d[p] != "number" || hn.test(p) || (u || (u = d = Ke({}, d)), d[p] += "px");
        } else if (c == "defaultValue" && "value" in o && o.value == null) c = "value";
        else if (c == "download" && d === !0) d = "";
        else if (c == "translate" && d === "no") d = !1;
        else if (c[0] == "o" && c[1] == "n") {
          var m = c.toLowerCase();
          m == "ondoubleclick" ? c = "ondblclick" : m != "onchange" || i != "input" && i != "textarea" || _n(o.type) ? m == "onfocus" ? c = "onfocusin" : m == "onblur" && (c = "onfocusout") : m = c = "oninput", m == "oninput" && s[c = m] && (c = "oninputCapture");
        } else l && vn.test(c) ? c = c.replace(wn, "-$&").toLowerCase() : d === null && (d = void 0);
        s[c] = d;
      }
    }
    if (i == "select") {
      var h = s.defaultValue != null ? s.defaultValue : s.multiple && Array.isArray(s.value) ? s.value : null;
      h != null && (s.value = pe(o.children).forEach(function(f) {
        f.props.selected = s.multiple ? h.indexOf(f.props.value) != -1 : h == f.props.value;
      }));
    }
    o.class && !o.className ? (s.class = o.class, Object.defineProperty(s, "className", kn)) : o.className && (s.class = s.className = o.className), n.props = s;
  })(e);
  else if (typeof e.type == "function" && ("ref" in e.props && "prototype" in e.type && e.type.prototype.render && (e.ref = e.props.ref, delete e.props.ref), e.type.defaultProps)) {
    var t = Ke({}, e.props);
    for (var r in e.type.defaultProps) t[r] === void 0 && (t[r] = e.type.defaultProps[r]);
    e.props = t;
  }
  e.ref && !("ref" in e.props) && Object.defineProperty(e.props, "ref", { value: e.ref, configurable: !0, writable: !0 }), e.$$typeof = ra, mr && mr(e);
};
var ia = /* @__PURE__ */ oa(function(e) {
  if (e.then) {
    if (e.status == "fulfilled") return e.value;
    throw e.status == "rejected" ? e.reason : (e.status || (e.status = "pending", e.then(function(n) {
      e.status = "fulfilled", e.value = n;
    }, function(n) {
      e.status = "rejected", e.reason = n;
    })), e);
  }
  var t = e.__c, r = ye.__n[t];
  return r ? (ye[t] || (ye[t] = !0, r.sub(ye)), r.props.value) : e.__;
}), Nn = { ReactCurrentDispatcher: { current: { readContext: ia, useCallback: K, useContext: $e, useDebugValue: qr, useDeferredValue: Qr, useEffect: j, useId: Gr, useImperativeHandle: Yr, useInsertionEffect: ea, useLayoutEffect: Ae, useMemo: X, useReducer: Et, useRef: Y, useState: L, useSyncExternalStore: aa, useTransition: Jr } } }, Cn = Symbol.for("pv");
function sa(e, t, r) {
  if (e) {
    var n = e.__c && e.__c.__H;
    n && (n.__.forEach(function(o) {
      o.__P != null && (typeof o.__c == "function" && o.__c(), o.__c = o.__H = void 0);
    }), n.__h = e.__c.__h = []), typeof e.type == "string" && (e.__u |= 8), (e = Ke({ constructor: Cn }, e)).__c != null && (e.__c.__P == r && (e.__c.__P = t), e.__c.__g |= 4, e.__c = e.ref = null), e.__k = e.__k && e.__k.map(function(o) {
      return sa(o, t, r);
    });
  }
  return e;
}
function la(e, t, r) {
  return e && r && (e.__v = null, e.__k = e.__k && e.__k.map(function(n) {
    return la(n, t, r);
  }), e.__c && e.__c.__P == t && (e.__e && r.appendChild(e.__e), e.__c.__g |= 4, e.__c.__P = r)), e;
}
function Ln() {
  function e() {
    this.__u = 0, this.i = null, this.__b = null;
  }
  return (function() {
    var t = R.__e;
    R.__e = function(n, o, i, s) {
      if (n && n.then) {
        for (var l, c = o; c = c.__; ) if ((l = c.__c) && l.__c) return i && !i.__c && (o.__c.__H = void 0), l.__c(n, o);
      }
      t(n, o, i, s);
    };
    var r = R.unmount;
    R.unmount = function(n) {
      var o = n.__c;
      o && o.__R && o.__R(), r && r(n);
    };
  })(), (e.prototype = new te()).__c = function(t, r) {
    var n = this, o = r.__c;
    this.i == null && (this.i = []), this.i.push(o);
    var i = !1, s = function() {
      !i && n.__P && (i = !0, o.__R = null, c());
    };
    o.__R = s;
    var l = o.__P;
    o.__P = null;
    var c = function() {
      if (!--n.__u) {
        if (n.state.__a) {
          var d = n.state.__a;
          n.__v.__k[0] = la(d, d.__c.__P, d.__c.__O);
        }
        var u;
        for (n.setState({ __a: n.__b = null }); u = n.i.pop(); ) u.__P = l, u.forceUpdate();
      }
    };
    this.__u++ || 32 & r.__u || this.setState({ __a: this.__b = this.__v.__k[0] }), t.then(s, s);
  }, e.prototype.componentWillUnmount = function() {
    this.i = [], this.state.__a && (this.__v.__k[0] = this.state.__a);
  }, e.prototype.render = function(t, r) {
    if (this.__b) {
      if (this.__v.__k) {
        var n = document.createElement("div"), o = this.__v.__k[0].__c;
        this.__v.__k[0] = sa(this.__b, n, o.__O = o.__P);
      }
      this.__b = null;
    }
    return [ke(P, null, r.__a ? null : t.children), r.__a && ke(P, null, t.fallback)];
  }, e;
}
var An = /* @__PURE__ */ Ln();
function Sn(e) {
  var t, r, n, o = null;
  function i(s) {
    if (t || (t = e()).then(function(l) {
      l && (o = l.default || l), n = !0;
    }, function(l) {
      r = l, n = !0;
    }), r) throw r;
    if (!n) throw t;
    return o ? ke(o, s) : null;
  }
  return i.displayName = "Lazy", i;
}
function Hn(e) {
  return ke.bind(null, e);
}
function Xe(e) {
  return !!e && e.$$typeof === ra;
}
function Mn(e) {
  return Xe(e) && e.type == P;
}
function Vn(e) {
  return !!e && typeof e.displayName == "string" && e.displayName.indexOf("Memo(") == 0;
}
function Tn(e) {
  return Xe(e) ? Ga.apply(null, arguments) : e;
}
function ca(e) {
  return !!e.__k && (Pt(null, e), !0);
}
function $n(e) {
  return e && (e.__v && e.__v.__e || e.nodeType == 1 && e) || null;
}
var Rn = function(e, t) {
  var r, n = R.debounceRendering;
  R.debounceRendering = function(i) {
    r = i;
  };
  try {
    var o = e(t);
    return r && r(), o;
  } finally {
    R.debounceRendering = n;
  }
};
function Dn(e, t) {
  return e(t);
}
var We = { useState: L, useId: Gr, useReducer: Et, useEffect: j, useLayoutEffect: Ae, useInsertionEffect: ea, useTransition: Jr, useDeferredValue: Qr, useSyncExternalStore: aa, useEffectEvent: gn, startTransition: Xr, useRef: Y, useImperativeHandle: Yr, useMemo: X, useCallback: K, useContext: $e, use: ia, useDebugValue: qr, version: "19.0.0", Children: un, render: na, hydrate: yn, unmountComponentAtNode: ca, createPortal: ta, createElement: ke, createContext: Ot, createFactory: Hn, cloneElement: Tn, createRef: Ka, Fragment: P, isValidElement: Xe, isElement: Xe, isFragment: Mn, isMemo: Vn, findDOMNode: $n, Component: te, PureComponent: pn, memo: bn, forwardRef: re, flushSync: Rn, unstable_batchedUpdates: Dn, StrictMode: P, Suspense: An, lazy: Sn, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: Nn };
function Fn(e) {
  return {
    // eslint-disable-next-line
    render: function(t) {
      na(t, e);
    },
    // eslint-disable-next-line
    unmount: function() {
      ca(e);
    }
  };
}
const da = Ot(null);
function Pn() {
  return $e(da) ?? void 0;
}
const On = ({ container: e, children: t }) => /* @__PURE__ */ a(da.Provider, { value: e, children: t });
class En extends te {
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
  componentDidCatch(t, r) {
    console.error(
      `[OpenHVAC] React render exception caught in <${this.props.name || "HassComponent"}>:`,
      t,
      r
    );
  }
  render() {
    if (this.state.hasError) {
      const t = this.props.name || "OpenHVAC Component", r = this.state.error?.message || "An unexpected rendering error occurred.";
      return /* @__PURE__ */ a("div", { className: "p-4 rounded-xl border border-fault/30 bg-fault/10 text-fault text-xs font-sans space-y-3 m-2 select-none", children: [
        /* @__PURE__ */ a("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ a("div", { className: "flex items-center gap-2 font-semibold text-fault", children: [
            /* @__PURE__ */ a("span", { className: "text-sm", children: "⚠️" }),
            /* @__PURE__ */ a("span", { children: [
              t,
              " Render Failure"
            ] })
          ] }),
          /* @__PURE__ */ a(
            "button",
            {
              onClick: this.handleRetry,
              className: "px-2.5 py-1 text-xs font-medium rounded-md bg-fault/20 hover:bg-fault/30 active:bg-fault/40 text-fault border border-fault/30 transition-colors",
              children: "Retry Render"
            }
          )
        ] }),
        /* @__PURE__ */ a("p", { className: "font-mono text-xs text-fault/80 bg-fault/10 p-2 rounded border border-fault/30 break-all", children: r }),
        /* @__PURE__ */ a("p", { className: "text-xs text-fault/60", children: "The rest of your Home Assistant dashboard remains active. If this error persists, inspect your browser console logs for the full trace." })
      ] });
    }
    return this.props.children;
  }
}
function zn(e) {
  const t = new CSSStyleSheet();
  try {
    t.replaceSync(e);
  } catch (r) {
    console.warn("[HassBridge] Failed to construct CSSStyleSheet synchronously:", r);
  }
  return t;
}
function In(e, t, r) {
  if ("adoptedStyleSheets" in e && Array.isArray(e.adoptedStyleSheets))
    e.adoptedStyleSheets = [...e.adoptedStyleSheets, t];
  else {
    const n = document.createElement("style");
    n.textContent = r, e.appendChild(n);
  }
}
function Bn(e) {
  const { component: t, styles: r, onHassChange: n, cardSize: o = 4, getStubConfig: i } = e, s = zn(r);
  class l extends HTMLElement {
    constructor() {
      super(), this._shadowRoot = this.attachShadow({ mode: "open" }), In(this._shadowRoot, s, r), this._appContainer = document.createElement("div"), this._appContainer.className = "ha-react-app-root w-full min-h-full", this._portalContainer = document.createElement("div"), this._portalContainer.className = "ha-react-portal-root", this._shadowRoot.appendChild(this._appContainer), this._shadowRoot.appendChild(this._portalContainer);
    }
    // --- Home Assistant Card Lifecycle ---
    setConfig(d) {
      this._config = d, this._render();
    }
    getCardSize() {
      return typeof o == "function" && this._config ? o(this._config) : typeof o == "number" ? o : 4;
    }
    static getStubConfig(d, u) {
      return i ? i(d, u) : {};
    }
    // --- Home Assistant Panel & Card State Sync ---
    set hass(d) {
      this._hass = d, this._syncTheme(), n ? n(d) : this._render();
    }
    set narrow(d) {
      this._narrow = d, this._render();
    }
    set panel(d) {
      this._panel = d, this._render();
    }
    // --- Web Component Mount / Unmount ---
    connectedCallback() {
      this._root || (this._root = Fn(this._appContainer)), this._syncTheme(), this._render();
    }
    disconnectedCallback() {
      this._root && (this._root.unmount(), this._root = void 0);
    }
    _syncTheme() {
      this._hass?.themes?.darkMode === !0 ? (this._appContainer.classList.add("dark"), this._portalContainer.classList.add("dark"), this._appContainer.classList.remove("light"), this._portalContainer.classList.remove("light")) : (this._appContainer.classList.remove("dark"), this._portalContainer.classList.remove("dark"), this._appContainer.classList.add("light"), this._portalContainer.classList.add("light"));
    }
    _render() {
      if (!this._root) return;
      const d = {
        hass: this._hass,
        config: this._config,
        narrow: this._narrow,
        panel: this._panel
      }, u = t.displayName || t.name || "OpenHVAC";
      this._root.render(
        /* @__PURE__ */ a(En, { name: u, children: /* @__PURE__ */ a(On, { container: this._portalContainer, children: /* @__PURE__ */ a(t, { ...d }) }) })
      );
    }
  }
  return l;
}
const pr = (e) => {
  let t;
  const r = /* @__PURE__ */ new Set(), n = (d, u) => {
    const p = typeof d == "function" ? d(t) : d;
    if (!Object.is(p, t)) {
      const m = t;
      t = u ?? (typeof p != "object" || p === null) ? p : Object.assign({}, t, p), r.forEach((h) => h(t, m));
    }
  }, o = () => t, l = { setState: n, getState: o, getInitialState: () => c, subscribe: (d) => (r.add(d), () => r.delete(d)) }, c = t = e(n, o, l);
  return l;
}, Un = ((e) => e ? pr(e) : pr), jn = (e) => e;
function Wn(e, t = jn) {
  const r = We.useSyncExternalStore(
    e.subscribe,
    We.useCallback(() => t(e.getState()), [e, t]),
    () => t(e.getInitialState())
  );
  return We.useDebugValue(r), r;
}
const fr = (e) => {
  const t = Un(e), r = (n) => Wn(t, n);
  return Object.assign(r, t), r;
}, Zn = ((e) => e ? fr(e) : fr);
function ua(e) {
  var t, r, n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var o = e.length;
    for (t = 0; t < o; t++) e[t] && (r = ua(e[t])) && (n && (n += " "), n += r);
  } else for (r in e) e[r] && (n && (n += " "), n += r);
  return n;
}
function ha() {
  for (var e, t, r = 0, n = "", o = arguments.length; r < o; r++) (e = arguments[r]) && (t = ua(e)) && (n && (n += " "), n += t);
  return n;
}
function _(...e) {
  return ha(e);
}
function ma(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown") return null;
  const t = typeof e == "number" ? Math.floor(e) : parseInt(String(e), 10);
  if (isNaN(t) || t < 0) return null;
  const r = Math.floor(t / 86400), n = Math.floor(t % 86400 / 3600), o = Math.floor(t % 3600 / 60), i = t % 60, s = [];
  return r > 0 && s.push(`${r}d`), (n > 0 || r > 0) && s.push(`${n}h`), (o > 0 || n > 0 || r > 0) && s.push(`${o}m`), s.push(`${i}s`), s.join(" ");
}
function pa(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { bars: 0, label: "", raw: null, color: "text-ha-muted" };
  const t = String(e), r = typeof e == "number" ? e : parseInt(t, 10);
  return isNaN(r) ? { bars: 0, label: "", raw: null, color: "text-ha-muted" } : r >= -60 ? { bars: 4, label: `${r} dBm (Excellent)`, raw: `${r} dBm`, color: "text-ok" } : r >= -70 ? { bars: 3, label: `${r} dBm (Good)`, raw: `${r} dBm`, color: "text-ok" } : r >= -80 ? { bars: 2, label: `${r} dBm (Fair)`, raw: `${r} dBm`, color: "text-warn" } : { bars: 1, label: `${r} dBm (Weak)`, raw: `${r} dBm`, color: "text-fault" };
}
function Yn(e, t) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { status: "normal", label: "", volts: null, badgeClass: "text-ha-muted" };
  const r = typeof e == "number" ? e : parseFloat(String(e));
  return isNaN(r) ? { status: "normal", label: "", volts: null, badgeClass: "text-ha-muted" } : r >= 3.15 && r <= 3.45 ? { status: "normal", label: "OK", volts: r, badgeClass: "text-ok font-semibold" } : r >= 3 && r <= 3.6 ? { status: "warning", label: "Fault", volts: r, badgeClass: "text-fault font-bold" } : r < 1 ? { status: "warning", label: "Bench", volts: r, badgeClass: "text-warn" } : { status: "critical", label: "Fault", volts: r, badgeClass: "text-fault font-bold" };
}
function Re(e, t, r = {}) {
  const { withRelative: n = !1, withDatePrefix: o = !1, fallback: i = null } = r;
  if (!e) return i;
  try {
    const s = new Date(e);
    if (isNaN(s.getTime())) return i || e;
    const l = t?.locale, c = l?.time_zone || t?.config?.time_zone || void 0, d = l?.language || void 0, u = l?.time_format, p = {
      timeZone: c,
      hour: u === "12" ? "numeric" : "2-digit",
      minute: "2-digit",
      second: "2-digit"
    };
    u === "12" ? p.hour12 = !0 : u === "24" && (p.hourCycle = "h23");
    const h = new Intl.DateTimeFormat(d, p).format(s), f = Date.now() - s.getTime(), g = Math.max(0, Math.floor(f / 1e3));
    let b = "";
    g < 60 ? b = "just now" : g < 3600 ? b = `${Math.floor(g / 60)}m ago` : g < 86400 ? b = `${Math.floor(g / 3600)}h ago` : b = `${Math.floor(g / 86400)}d ago`;
    let v = "";
    if (o) {
      const x = new Intl.DateTimeFormat(d, {
        timeZone: c,
        year: "numeric",
        month: "numeric",
        day: "numeric"
      }), C = x.format(s), T = x.format(/* @__PURE__ */ new Date());
      if (C === T)
        v = "Today at ";
      else {
        const y = new Date(Date.now() - 864e5), $ = x.format(y);
        C === $ ? v = "Yesterday at " : v = `${new Intl.DateTimeFormat(d, {
          timeZone: c,
          month: "short",
          day: "numeric"
        }).format(s)}, `;
      }
    }
    const w = `${v}${h}`;
    return n ? `${w} (${b})` : w;
  } catch {
    return i || e;
  }
}
function qn(e) {
  if (e === 0) return "0 Bytes";
  const t = 1024, r = ["Bytes", "KB", "MB"], n = Math.floor(Math.log(e) / Math.log(t));
  return `${parseFloat((e / Math.pow(t, n)).toFixed(2))} ${r[n]}`;
}
function It(e) {
  if (e == null) return;
  let t = String(e).trim();
  if (!t || t === "unknown" || t === "None" || t === "—" || t === "null" || t === "undefined")
    return;
  const r = /-dirty$/i.test(t);
  t = t.replace(/-dirty$/i, ""), t.includes("@") && (t = t.split("@").pop() || t);
  const n = t.match(/-g([0-9a-fA-F]{7,40})/);
  if (n) {
    const i = n[1].slice(0, 7).toLowerCase();
    return r ? `${i}-dirty` : i;
  }
  /^g[0-9a-fA-F]{7,}$/i.test(t) && (t = t.slice(1));
  const o = t.match(/^[0-9a-fA-F]{7,}/);
  if (o) {
    const i = o[0].slice(0, 7).toLowerCase();
    return r ? `${i}-dirty` : i;
  }
  if (/^[0-9a-fA-F]{4,7}$/.test(t)) {
    const i = t.toLowerCase();
    return r ? `${i}-dirty` : i;
  }
}
function Gn(e, t) {
  if (e == null || e === "" || e === "unknown" || e === "—")
    return null;
  let r = null;
  if (typeof e == "number" && e > 0) {
    const o = e < 1e11 ? e * 1e3 : e;
    try {
      r = new Date(o).toISOString();
    } catch {
      return null;
    }
  } else if (typeof e == "string") {
    const o = Number(e);
    if (!isNaN(o) && o > 1e8) {
      const i = o < 1e11 ? o * 1e3 : o;
      try {
        r = new Date(i).toISOString();
      } catch {
        r = e;
      }
    } else
      r = e;
  }
  if (!r) return null;
  const n = Re(r, t, {
    withDatePrefix: !0
  });
  if (n && n !== r)
    return n;
  try {
    const o = new Date(r);
    if (!isNaN(o.getTime()))
      return o.toLocaleString(void 0, {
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
function Kn(e) {
  const t = ma(e);
  if (!t) return null;
  const r = t.split(" ");
  return r.length === 1 ? t : r.filter((n) => !n.endsWith("s")).slice(0, 2).join(" ");
}
function Ht(e) {
  if (e == null || e === "") return null;
  const t = typeof e == "number" ? e : parseFloat(String(e));
  return Number.isFinite(t) ? t : null;
}
function Mt(e, t) {
  if (e instanceof Error && e.message) return e.message;
  if (typeof e == "object" && e !== null && "message" in e) {
    const r = e.message;
    if (typeof r == "string" && r) return r;
  }
  return t;
}
function fa(e) {
  if (typeof e == "object" && e !== null && "code" in e) {
    const t = e.code;
    if (typeof t == "string") return t;
  }
}
function pt(e, t, r) {
  return e.node_id === t || !!(r && e.entry_id === r) || !!(e.clean_mac && t && t.includes(e.clean_mac));
}
function Xn(e, t) {
  switch (t.event) {
    case "snapshot":
    case "fleet_updated": {
      const r = t.data;
      return {
        fleetNodes: r?.managed_nodes || t.managed_nodes || [],
        unmanagedCandidates: r?.unmanaged_candidates || t.unmanaged_candidates || [],
        fleetSummary: r?.summary || null,
        catalog: r?.catalog ?? e.catalog,
        isLoading: !1
      };
    }
    case "ota_progress": {
      const { node_id: r, entry_id: n, in_progress: o, progress: i, status: s, state: l, flash_status: c, ac_response: d } = t.data, u = o === !1 || l === "completed" || l === "failed";
      return {
        fleetNodes: e.fleetNodes.map(
          (p) => pt(p, r, n) ? {
            ...p,
            ota_in_progress: !u && !!o,
            ota_state: l || p.ota_state,
            ota_progress: i,
            status_message: s,
            // flash_status is STRICTLY event-driven from the backend, never inferred here.
            flash_status: c ?? p.flash_status,
            ac_response: d !== void 0 ? d : p.ac_response
          } : p
        )
      };
    }
    case "action_progress": {
      const { node_id: r, entry_id: n, in_progress: o, progress: i, status: s, state: l } = t.data, c = o === !1 || l === "completed" || l === "failed";
      return {
        fleetNodes: e.fleetNodes.map(
          (d) => pt(d, r, n) ? {
            ...d,
            action_in_progress: !c && !!o,
            action_state: l || d.action_state,
            action_progress: typeof i == "number" ? i : d.action_progress,
            status_message: s
          } : d
        )
      };
    }
    case "node_status": {
      const { node_id: r, entry_id: n, is_online: o } = t.data;
      return {
        fleetNodes: e.fleetNodes.map((i) => pt(i, r, n) ? { ...i, is_online: o } : i)
      };
    }
    case "node_registered":
    case "node_updated": {
      const r = t.data.node;
      return {
        fleetNodes: e.fleetNodes.some((o) => o.node_id === r.node_id) ? e.fleetNodes.map((o) => o.node_id === r.node_id ? r : o) : [...e.fleetNodes, r]
      };
    }
    case "node_unregistered":
      return { fleetNodes: e.fleetNodes.filter((r) => r.node_id !== t.data.node_id) };
    case "candidates_updated":
      return { unmanagedCandidates: t.data.candidates || [] };
    case "telemetry_updated": {
      const { node_id: r, advanced_telemetry: n } = t.data;
      return {
        fleetNodes: e.fleetNodes.map(
          (o) => o.node_id === r || o.entry_id === r ? { ...o, advanced_telemetry: n } : o
        )
      };
    }
    default:
      return {};
  }
}
async function G(e, t) {
  if (!e?.connection) return null;
  try {
    return await e.connection.sendMessagePromise(t);
  } catch (r) {
    return fa(r) === "unknown_command" ? console.debug(`WebSocket RPC endpoint [${t.type}] not registered on backend.`) : console.error(`WebSocket RPC failed [${t.type}]:`, r), null;
  }
}
const xe = /* @__PURE__ */ new Map(), Qn = (e, t) => ({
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
    const { hass: r, fetchFleet: n } = t();
    if (!r?.connection) return () => {
    };
    e({ isLoading: !0 });
    try {
      return await r.connection.subscribeMessage(
        (i) => {
          !i || !i.event || e((s) => Xn(s, i));
        },
        { type: "linkerlabs/fleet/subscribe" }
      );
    } catch (o) {
      return fa(o) === "unknown_command" ? (console.debug("LinkerLabs fleet subscription endpoint not registered; backend integration not yet active."), e({ isLoading: !1 }), () => {
      }) : (console.warn("WebSocket subscription fallback to polling:", o), await n(), () => {
      });
    }
  },
  fetchFleet: async (r = !1) => {
    const { hass: n } = t();
    if (!n) return;
    r || e({ isLoading: !0 });
    const o = await G(n, {
      type: "linkerlabs/fleet/get_devices"
    });
    if (o) {
      const i = o.managed_nodes || [], s = o.unmanaged_candidates || [], l = o.summary || null;
      e((c) => ({
        fleetNodes: i,
        unmanagedCandidates: s,
        fleetSummary: l,
        catalog: o.catalog ?? c.catalog,
        isLoading: !1
      }));
    } else
      e({ isLoading: !1 });
  },
  refreshFleet: async () => {
    const { hass: r, fetchFleet: n } = t();
    if (r) {
      e({ isRefreshing: !0 });
      try {
        await G(r, { type: "linkerlabs/fleet/refresh" }), await G(r, { type: "linkerlabs/fleet/probe_node" }), await n(!0);
      } catch (o) {
        console.error("Fleet refresh failed:", o);
      } finally {
        e({ isRefreshing: !1 });
      }
    }
  },
  probeNode: async (r) => {
    const { hass: n, fetchFleet: o } = t();
    if (!n) return;
    const i = {
      type: "linkerlabs/fleet/probe_node"
    };
    r && (i.entry_id = r), await G(n, i), await o(!0);
  },
  restartNode: async (r) => {
    const { hass: n } = t();
    return n ? (await G(n, {
      type: "linkerlabs/fleet/restart_node",
      entry_id: r
    }))?.success ?? !1 : !1;
  },
  dismissFailure: async (r, n) => {
    const { hass: o } = t();
    return o ? (e((s) => ({
      fleetNodes: s.fleetNodes.map((l) => {
        if (l.entry_id !== r.entry_id) return l;
        const { [n]: c, ...d } = l.failures;
        return { ...l, failures: d };
      })
    })), (await G(o, {
      type: "linkerlabs/fleet/dismiss_failure",
      entry_id: r.entry_id,
      process: n
    }))?.success ?? !1) : !1;
  },
  adoptCandidate: async (r) => {
    const { hass: n, unmanagedCandidates: o, fetchFleet: i } = t(), s = o.find(
      (c) => c.entry_id === r || c.mac === r
    );
    if (!s || !n) return !1;
    const l = await G(n, {
      type: "linkerlabs/fleet/adopt_node",
      candidate_id: s.entry_id,
      entry_id: s.entry_id,
      mac: s.mac,
      host: s.host
    });
    return l && l.success !== !1 ? (await i(!0), !0) : !1;
  },
  requestDiagnostics: async (r, n) => {
    const { minIntervalMs: o = 0, timeout: i = 4, subpath: s = "live" } = n || {}, l = t(), c = l.fleetNodes.find(
      (f) => f.entry_id === r || f.node_id === r
    ), d = c?.node_id || r, u = c?.entry_id || r, p = l.telemetryTimestamps[u] || l.telemetryTimestamps[d] || 0;
    if (o > 0 && Date.now() - p < o && c?.advanced_telemetry && Object.keys(c.advanced_telemetry).length > 0)
      return c.advanced_telemetry;
    const m = xe.get(u) || xe.get(d);
    if (m)
      return m;
    e((f) => ({
      isFetchingTelemetry: {
        ...f.isFetchingTelemetry,
        [u]: !0,
        [d]: !0
      }
    }));
    const h = (async () => {
      try {
        const { hass: f } = t(), g = new Promise((w, x) => {
          setTimeout(() => x(new Error("Telemetry request timeout")), (i + 2) * 1e3);
        }), b = G(f, {
          type: "linkerlabs/node/request_diagnostics",
          entry_id: u,
          timeout: i,
          subpath: s
        }), v = await Promise.race([b, g]);
        if (v?.diagnostics) {
          const w = Date.now();
          return e((x) => ({
            telemetryTimestamps: {
              ...x.telemetryTimestamps,
              [u]: w,
              [d]: w
            },
            fleetNodes: x.fleetNodes.map(
              (C) => C.entry_id === u || C.node_id === d ? { ...C, advanced_telemetry: { ...C.advanced_telemetry || {}, ...v.diagnostics } } : C
            )
          })), v.diagnostics;
        }
        return null;
      } catch {
        return null;
      } finally {
        xe.delete(u), xe.delete(d), e((f) => ({
          isFetchingTelemetry: {
            ...f.isFetchingTelemetry,
            [u]: !1,
            [d]: !1
          }
        }));
      }
    })();
    return xe.set(u, h), xe.set(d, h), h;
  },
  setVerboseDebug: async (r, n) => {
    const { hass: o, fleetNodes: i } = t(), s = i.find(
      (d) => d.entry_id === r || d.node_id === r
    ), l = s?.node_id || r, c = s?.entry_id || r;
    e((d) => ({
      isTogglingVerboseDebug: {
        ...d.isTogglingVerboseDebug,
        [c]: !0,
        [l]: !0
      },
      fleetNodes: d.fleetNodes.map(
        (u) => u.entry_id === c || u.node_id === l ? { ...u, is_verbose_debug: n } : u
      )
    }));
    try {
      const d = await G(o, {
        type: "linkerlabs/node/set_verbose_debug",
        entry_id: c,
        enabled: n
      });
      return d && d.success !== void 0 ? (e((u) => ({
        fleetNodes: u.fleetNodes.map(
          (p) => p.entry_id === c || p.node_id === l ? { ...p, is_verbose_debug: d.is_verbose_debug } : p
        )
      })), d.success) : !1;
    } finally {
      e((d) => ({
        isTogglingVerboseDebug: {
          ...d.isTogglingVerboseDebug,
          [c]: !1,
          [l]: !1
        }
      }));
    }
  },
  focusNode: async (r) => {
    const { hass: n } = t();
    if (n)
      try {
        await G(n, {
          type: "linkerlabs/fleet/focus_node",
          node_id: r
        });
      } catch {
      }
  },
  saveNodeMetadata: async (r, n) => {
    const { hass: o } = t();
    return (await G(o, {
      type: "linkerlabs/node/save_metadata",
      entry_id: r,
      ...n
    }))?.success ? (e((s) => ({
      fleetNodes: s.fleetNodes.map(
        (l) => l.entry_id === r || l.node_id === r ? { ...l, ...n } : l
      )
    })), !0) : !1;
  }
}), Jn = "The firmware is still being verified. Give it a minute.";
function De(e) {
  return e.ota_in_progress || !!e.action_in_progress || e.recipe?.state === "applying" || e.recipe?.state === "awaiting_ac" || e.trial_active;
}
function Bt(e) {
  return e.filter(
    (t) => t.update?.available === !0 && t.is_online !== !1 && !De(t)
  );
}
function Fe(e) {
  return N((t) => t.fleetNodes.find((r) => r.node_id === e));
}
const eo = (e, t) => ({
  submitting: {},
  errors: {},
  changelogCache: {},
  flashNode: async (r, n, o) => {
    const { hass: i, fetchFleet: s } = t();
    if (!i?.connection) return !1;
    e((l) => ({
      submitting: { ...l.submitting, [r.node_id]: !0 },
      errors: { ...l.errors, [r.node_id]: "" }
    }));
    try {
      return await i.connection.sendMessagePromise({
        type: "linkerlabs/fleet/flash_node",
        entry_id: r.entry_id,
        target_brand: n,
        target_version: o
      }), await s(!0), !0;
    } catch (l) {
      const c = l instanceof Error ? l.message : String(l);
      return e((d) => ({ errors: { ...d.errors, [r.node_id]: c } })), !1;
    } finally {
      e((l) => ({ submitting: { ...l.submitting, [r.node_id]: !1 } }));
    }
  },
  updateNode: async (r) => {
    const { flashNode: n } = t();
    return !r.brand || !r.update?.available || !r.update.to_version ? !1 : n(r, r.brand, r.update.to_version);
  },
  setNodeChannel: async (r, n) => {
    const { hass: o, fetchFleet: i } = t(), s = await G(o, {
      type: "linkerlabs/fleet/set_node_channel",
      entry_id: r.entry_id,
      channel: n
    });
    return await i(!0), !!s?.success;
  },
  rollbackNode: async (r) => {
    const { hass: n, fleetNodes: o, fetchFleet: i } = t(), s = o.find(
      (c) => c.node_id === r || c.entry_id === r
    );
    if (!s || !n) return !1;
    const l = await G(n, {
      type: "linkerlabs/fleet/rollback_node",
      entry_id: s.entry_id
    });
    return l && l.success !== !1 ? (await i(!0), !0) : !1;
  },
  dismissRollbackAlert: async (r) => {
    const { hass: n, fleetNodes: o, fetchFleet: i } = t(), s = o.find(
      (c) => c.node_id === r || c.entry_id === r
    );
    if (!s || !n) return !1;
    e((c) => ({
      fleetNodes: c.fleetNodes.map(
        (d) => d.node_id === s.node_id ? {
          ...d,
          rollback_alert: {
            ...d.rollback_alert || { active: !1 },
            active: !1,
            dismissed_at: (/* @__PURE__ */ new Date()).toISOString()
          }
        } : d
      )
    }));
    const l = await G(n, {
      type: "linkerlabs/fleet/dismiss_rollback_alert",
      entry_id: s.entry_id
    });
    return l && l.success !== !1 ? (await i(!0), !0) : !1;
  },
  cancelFlash: async (r) => {
    const { hass: n, fleetNodes: o, fetchFleet: i } = t(), s = o.find(
      (c) => c.node_id === r || c.entry_id === r
    );
    if (!s || !n) return !1;
    const l = await G(n, {
      type: "linkerlabs/fleet/cancel_flash",
      entry_id: s.entry_id
    });
    return l && l.success !== !1 ? (await i(!0), !0) : !1;
  },
  updateAll: async () => {
    const { hass: r, fleetNodes: n, fetchFleet: o } = t(), i = Bt(n), s = i.map((l) => l.node_id);
    if (!(!r || s.length === 0)) {
      e((l) => {
        const c = { ...l.submitting };
        for (const d of i) c[d.node_id] = !0;
        return { submitting: c };
      });
      try {
        await G(r, { type: "linkerlabs/fleet/batch_flash", node_ids: s });
      } finally {
        e((l) => {
          const c = { ...l.submitting };
          for (const d of i) c[d.node_id] = !1;
          return { submitting: c };
        }), await o(!0);
      }
    }
  },
  getReleaseNotes: async (r, n) => {
    const { hass: o, changelogCache: i } = t(), s = r || "latest", l = n ? `${n}/${s}` : s;
    if (i[l])
      return i[l];
    const c = await G(o, {
      type: "linkerlabs/fleet/get_release_notes",
      version: s,
      brand: n || void 0
    });
    return c && c.release_notes ? (e((d) => ({
      changelogCache: {
        ...d.changelogCache,
        [l]: c.release_notes
      }
    })), c.release_notes) : null;
  },
  applyRecipe: async (r, n) => {
    const o = { type: "linkerlabs/node/apply_recipe", entry_id: r.entry_id };
    return "recipeId" in n ? o.recipe_id = n.recipeId : o.custom = n.custom, ft(t, o);
  },
  revertRecipe: async (r) => ft(t, { type: "linkerlabs/node/revert_recipe", entry_id: r.entry_id }),
  useDefaultRecipe: async (r) => ft(t, { type: "linkerlabs/node/use_default_recipe", entry_id: r.entry_id })
});
async function ft(e, t) {
  const { hass: r, fetchFleet: n } = e();
  if (!r?.connection) return "Not connected to Home Assistant";
  try {
    return await r.connection.sendMessagePromise(t), await n(!0), null;
  } catch (o) {
    return o?.message || String(o);
  }
}
const to = (e, t) => ({
  subscribeTerminal: async (r, n, o, i) => {
    const { hass: s } = t();
    if (!s?.connection) return () => {
    };
    try {
      return await s.connection.subscribeMessage(
        (c) => {
          c?.type === "line" && c.line ? n(c.line) : c?.type === "history" && Array.isArray(c.history) ? o?.(c.history) : c?.type === "state" && c.state && i?.(c.state, c.detail);
        },
        {
          type: "linkerlabs/terminal/subscribe",
          entry_id: r
        }
      );
    } catch (l) {
      const c = l instanceof Error ? l.message : String(l);
      return i?.("error", c), () => {
      };
    }
  },
  sendTerminalData: async (r, n) => (await G(t().hass, {
    type: "linkerlabs/terminal/send",
    entry_id: r,
    data: n
  }))?.success ?? !1
}), ro = (e, t) => ({
  expandedNodes: /* @__PURE__ */ new Set(),
  detailNodeId: null,
  requestedTab: null,
  searchQuery: "",
  activeModal: { type: null, node: null },
  setSearchQuery: (r) => e({ searchQuery: r }),
  toggleExpanded: (r) => {
    const { expandedNodes: n, fleetNodes: o, probeNode: i } = t(), s = new Set(n);
    if (s.has(r))
      s.delete(r);
    else {
      s.add(r);
      const l = o.find((c) => c.node_id === r);
      l?.is_online && i(l.entry_id);
    }
    e({ expandedNodes: s });
  },
  openDetail: (r, n) => {
    const { fleetNodes: o, probeNode: i } = t();
    if (r) {
      const s = o.find((l) => l.node_id === r);
      s?.is_online && i(s.entry_id);
    }
    e({ detailNodeId: r, requestedTab: r && n ? { nodeId: r, tab: n } : null });
  },
  showDetailTab: (r, n) => {
    const { expandedNodes: o, fleetNodes: i, probeNode: s } = t(), l = new Set(o);
    if (!l.has(r)) {
      l.add(r);
      const c = i.find((d) => d.node_id === r);
      c?.is_online && s(c.entry_id);
    }
    e({ expandedNodes: l, requestedTab: { nodeId: r, tab: n } });
  },
  takeRequestedTab: (r) => {
    const { requestedTab: n } = t();
    return !n || n.nodeId !== r ? null : (e({ requestedTab: null }), n.tab);
  },
  setActiveModal: (r, n = null, o) => {
    e({ activeModal: { type: r, node: n ?? null, targetVersion: o } });
  }
}), N = Zn((e, t, r) => ({
  hass: null,
  setHass: (n) => {
    e({ hass: n });
  },
  ...Qn(e, t),
  ...eo(e, t),
  ...to(e, t),
  ...ro(e, t)
})), He = "Health check failed", ao = {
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
}, no = /* @__PURE__ */ new Set(["", "none", "unknown"]);
function oo(e) {
  const t = typeof e == "string" ? e.trim() : "";
  return no.has(t.toLowerCase()) ? null : ao[t.toLowerCase()] ?? t;
}
const io = {
  probation_passed: "Passed its trial",
  ota_started: "Sealed when an update started",
  router_absent: "Sealed without Wi-Fi (router not visible)",
  credentials_changed: "Sealed without Wi-Fi (password seems to have changed)",
  setup_ap_ok: "Sealed after an update through the setup hotspot"
};
function ga(e) {
  const t = typeof e == "string" ? e.trim() : "";
  return t ? io[t] ?? t : null;
}
const so = {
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
function ba(e) {
  const t = typeof e == "string" ? e.trim() : "";
  return t ? so[t] ?? { label: t } : null;
}
const oe = {
  ok: { label: "Working", tone: "ok" },
  update_available: { label: "Update ready", tone: "info" },
  updating: { label: "Updating", tone: "info" },
  verifying: { label: "Checking", tone: "info" },
  maintenance: { label: "Restarting", tone: "info" },
  not_configured: { label: "Needs setup", tone: "warn" },
  rolled_back: { label: "Update reverted", tone: "warn" },
  safe_recovery: { label: "Paused", tone: "warn" },
  fault: { label: "Problem", tone: "fault" },
  no_ac_response: { label: "AC not responding", tone: "fault" },
  offline: { label: "Offline", tone: "muted" }
}, Pe = {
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
      const t = oo(e.reason), r = e.attempted_version ? `Version ${e.attempted_version} didn't start correctly, so the adapter went back to its previous version.` : "The new version didn't start correctly, so the adapter went back to its previous version.";
      return t ? `${r} Reason: ${t}.` : r;
    }
  },
  safe_recovery: {
    title: "Communication paused after repeated errors",
    fix: () => "The adapter stopped talking to the AC to protect it and will retry by itself. If this keeps happening, reinstall the firmware."
  }
}, de = [
  { key: "download", label: "Downloading", hint: "Getting the file and making sure it is intact.", states: ["preflight", "downloading", "verifying"] },
  { key: "install", label: "Installing", hint: "Sending the new version to the adapter.", states: ["flashing"] },
  { key: "restart", label: "Restarting", hint: "The adapter is restarting into the new version.", states: ["rebooting"] },
  { key: "check", label: "Checking", hint: "Trial run: the new version must stay stable, or the adapter switches back by itself.", states: ["verifying_slot"] },
  { key: "connect", label: "Connecting to your AC", hint: "Waiting for your AC to answer on the new version.", states: ["awaiting_ac"] }
];
function lo(e) {
  return e ? e === "completed" ? de.length : de.findIndex((t) => t.states.includes(e)) : -1;
}
function va(e, t) {
  return e ? `${e.brand_name} · ${e.protocol_port}` : t;
}
const co = { none: "N", even: "E", odd: "O" };
function Qe(e) {
  const t = [];
  return e.baud && t.push(`${e.baud} baud`), e.parity && e.stop_bits ? t.push(`8${co[e.parity]}${e.stop_bits}`) : e.parity ? t.push(`parity ${e.parity}`) : e.stop_bits && t.push(`${e.stop_bits} stop bit${e.stop_bits === 2 ? "s" : ""}`), t.length ? t.join(" · ") : null;
}
function Ce(e) {
  if (e.inv_rx === void 0 && e.inv_tx === void 0) return null;
  const t = [e.inv_rx && "RX", e.inv_tx && "TX"].filter(Boolean);
  return t.length === 0 ? "Normal lines" : `${t.join(" and ")} inverted`;
}
function gr(e) {
  return [Ce(e), Qe(e)].filter(Boolean).join(" · ") || "No changes";
}
const uo = {
  needs_firmware: "Needs a firmware update",
  needs_format_support: "Needs firmware that can change the baud rate"
}, br = [
  { key: "send", label: "Sending settings", states: ["applying"] },
  { key: "check", label: "Checking your AC answers", states: ["awaiting_ac"] }
];
function at(e) {
  const t = e?.active;
  return t ? t.source === "compiled" || !t.id ? "Standard" : t.id === "custom" ? "Custom" : e?.recipes.find((r) => r.id === t.id)?.name ?? t.id : null;
}
function wa(e) {
  const t = oe[e.health]?.label ?? oe.offline.label;
  if (e.health !== "no_ac_response" && e.health !== "fault") return t;
  const r = e.health_reasons?.[0];
  return r && Ut[r.code]?.title || t;
}
const ho = {
  restarting: "Restarting the adapter",
  rebooting: "Restarting the adapter",
  rolling_back: "Going back to the previous version",
  verifying: "Checking the adapter came back"
}, mo = {
  ota: "The update didn't finish",
  action: "The adapter didn't finish restarting",
  recipe: "The settings weren't applied"
}, vr = {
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
  unknown: "Something unexpected went wrong. Try again; if it keeps happening, copy the support report."
};
function po(e) {
  return e.process !== "ota" || e.progress == null || e.progress <= 0 || e.progress >= 100 ? null : `It stopped at ${Math.round(e.progress)}%.`;
}
function jt(e) {
  const t = vr[e.code] ?? vr.unknown, r = po(e);
  return { title: mo[e.process], hint: r ? `${r} ${t}` : t };
}
function fo(e, t, r) {
  if (!e.key || e.key === t.key) return [];
  const n = e.name ?? e.key, o = [`The adapter switches from ${n} to ${t.brand_name} and talks to your AC in a different way.`];
  return r && o.push(`The connection settings you saved for ${n} are reset once the new firmware has started successfully.`), o.push(`The ${n} firmware stays on the adapter, so you can go back afterwards.`), o;
}
const go = {
  ok: "bg-ok/10 text-ok",
  info: "bg-info/10 text-info",
  warn: "bg-warn/15 text-warn",
  fault: "bg-fault/10 text-fault",
  muted: "bg-ha-card-subtle text-ha-muted"
}, xa = ({
  health: e,
  label: t,
  className: r,
  dot: n = !0
}) => {
  const { label: o, tone: i } = oe[e] ?? oe.offline, s = t ?? o, l = e === "updating" || e === "verifying" || e === "maintenance";
  return /* @__PURE__ */ a(
    "span",
    {
      className: _(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
        go[i],
        r
      ),
      children: [
        n && /* @__PURE__ */ a("span", { className: _("h-2 w-2 rounded-full bg-current", l && "animate-pulse"), "aria-hidden": !0 }),
        s
      ]
    }
  );
}, Te = re(
  ({ className: e, value: t = 0, ...r }, n) => /* @__PURE__ */ a(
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
      ...r,
      children: /* @__PURE__ */ a(
        "div",
        {
          className: "h-full bg-ha-primary transition-all duration-300",
          style: { width: `${Math.min(Math.max(t || 0, 0), 100)}%` }
        }
      )
    }
  )
);
Te.displayName = "Progress";
var bo = "M6.59,0.66C8.93,-1.15 11.47,1.06 12.04,4.5C12.47,4.5 12.89,4.62 13.27,4.84C13.79,4.24 14.25,3.42 14.07,2.5C13.65,0.35 16.06,-1.39 18.35,1.58C20.16,3.92 17.95,6.46 14.5,7.03C14.5,7.46 14.39,7.89 14.16,8.27C14.76,8.78 15.58,9.24 16.5,9.06C18.63,8.64 20.38,11.04 17.41,13.34C15.07,15.15 12.53,12.94 11.96,9.5C11.53,9.5 11.11,9.37 10.74,9.15C10.22,9.75 9.75,10.58 9.93,11.5C10.35,13.64 7.94,15.39 5.65,12.42C3.83,10.07 6.05,7.53 9.5,6.97C9.5,6.54 9.63,6.12 9.85,5.74C9.25,5.23 8.43,4.76 7.5,4.94C5.37,5.36 3.62,2.96 6.59,0.66M5,16H7A2,2 0 0,1 9,18V24H7V22H5V24H3V18A2,2 0 0,1 5,16M5,18V20H7V18H5M12.93,16H15L12.07,24H10L12.93,16M18,16H21V18H18V22H21V24H18A2,2 0 0,1 16,22V18A2,2 0 0,1 18,16Z", vo = "M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z", wo = "M8.27,3L3,8.27V15.73L8.27,21H15.73C17.5,19.24 21,15.73 21,15.73V8.27L15.73,3M9.1,5H14.9L19,9.1V14.9L14.9,19H9.1L5,14.9V9.1M11,15H13V17H11V15M11,7H13V13H11V7", xo = "M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16", _o = "M19.5,3.09L15,7.59V4H13V11H20V9H16.41L20.91,4.5L19.5,3.09M4,13V15H7.59L3.09,19.5L4.5,20.91L9,16.41V20H11V13H4Z", yo = "M11,4H13V16L18.5,10.5L19.92,11.92L12,19.84L4.08,11.92L5.5,10.5L11,16V4Z", ko = "M10,21V19H6.41L10.91,14.5L9.5,13.09L5,17.59V14H3V21H10M14.5,10.91L19,6.41V10H21V3H14V5H17.59L13.09,9.5L14.5,10.91Z", No = "M12,7L17,12H14V16H10V12H7L12,7M12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20Z", Co = "M20,8H17.19C16.74,7.2 16.12,6.5 15.37,6L17,4.41L15.59,3L13.42,5.17C12.96,5.06 12.5,5 12,5C11.5,5 11.05,5.06 10.59,5.17L8.41,3L7,4.41L8.62,6C7.87,6.5 7.26,7.21 6.81,8H4V10H6.09C6.03,10.33 6,10.66 6,11V12H4V14H6V15C6,15.34 6.03,15.67 6.09,16H4V18H6.81C8.47,20.87 12.14,21.84 15,20.18C15.91,19.66 16.67,18.9 17.19,18H20V16H17.91C17.97,15.67 18,15.34 18,15V14H20V12H18V11C18,10.66 17.97,10.33 17.91,10H20V8M16,15A4,4 0 0,1 12,19A4,4 0 0,1 8,15V11A4,4 0 0,1 12,7A4,4 0 0,1 16,11V15M14,10V12H10V10H14M10,14H14V16H10V14Z", Lo = "M7.05 3.5C5.68 4.88 5.68 7.1 7.05 8.47L15.54 16.95C16.12 17.54 16.12 18.5 15.54 19.07C14.95 19.66 14 19.66 13.41 19.07L9.17 14.83L10.23 13.77L6.7 10.23L6.34 10.59L4.93 9.17C4.54 8.78 3.91 8.78 3.5 9.17L2.1 10.59C1.71 11 1.71 11.61 2.1 12L3.5 13.41L3.16 13.77L6.7 17.3L7.76 16.24L12 20.5C13.37 21.85 15.58 21.85 16.95 20.5C18.32 19.12 18.32 16.9 16.95 15.54L8.46 7.05C7.88 6.46 7.88 5.5 8.46 4.93C9.05 4.34 10 4.34 10.59 4.93L14.83 9.17L13.77 10.23L17.3 13.77L17.66 13.41L19.07 14.83C19.46 15.22 20.1 15.22 20.5 14.83L21.9 13.41C22.29 13 22.29 12.39 21.9 12L20.5 10.59L20.84 10.23L17.3 6.7L16.24 7.76L12 3.5C10.63 2.15 8.42 2.15 7.05 3.5M2.81 11.29L4.22 9.88L5.64 11.29L4.22 12.71M18.36 12.71L19.78 11.29L21.19 12.71L19.78 14.12Z", Ao = "M12 12H17V17H12V12M19 3H18V1H16V3H8V1H6V3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M19 5V7H5V5H19M5 19V9H19V19H5Z", So = "M12 2C17.5 2 22 6.5 22 12S17.5 22 12 22 2 17.5 2 12 6.5 2 12 2M12 4C10.1 4 8.4 4.6 7.1 5.7L18.3 16.9C19.3 15.5 20 13.8 20 12C20 7.6 16.4 4 12 4M16.9 18.3L5.7 7.1C4.6 8.4 4 10.1 4 12C4 16.4 7.6 20 12 20C13.9 20 15.6 19.4 16.9 18.3Z", Ho = "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z", Mo = "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z", Vo = "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z", To = "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z", $o = "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z", Ro = "M6,4H18V5H21V7H18V9H21V11H18V13H21V15H18V17H21V19H18V20H6V19H3V17H6V15H3V13H6V11H3V9H6V7H3V5H6V4M11,15V18H12V15H11M13,15V18H14V15H13M15,15V18H16V15H15Z", Do = "M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z", Fo = "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z", Po = "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z", Oo = "M6.5 20Q4.22 20 2.61 18.43 1 16.85 1 14.58 1 12.63 2.17 11.1 3.35 9.57 5.25 9.15 5.88 6.85 7.75 5.43 9.63 4 12 4 14.93 4 16.96 6.04 19 8.07 19 11 20.73 11.2 21.86 12.5 23 13.78 23 15.5 23 17.38 21.69 18.69 20.38 20 18.5 20H13Q12.18 20 11.59 19.41 11 18.83 11 18V12.85L9.4 14.4L8 13L12 9L16 13L14.6 14.4L13 12.85V18H18.5Q19.55 18 20.27 17.27 21 16.55 21 15.5 21 14.45 20.27 13.73 19.55 13 18.5 13H17V11Q17 8.93 15.54 7.46 14.08 6 12 6 9.93 6 8.46 7.46 7 8.93 7 11H6.5Q5.05 11 4.03 12.03 3 13.05 3 14.5 3 15.95 4.03 17 5.05 18 6.5 18H9V20M12 13Z", Eo = "M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z", zo = "M20,19V7H4V19H20M20,3A2,2 0 0,1 22,5V19A2,2 0 0,1 20,21H4A2,2 0 0,1 2,19V5C2,3.89 2.9,3 4,3H20M13,17V15H18V17H13M9.58,13L5.57,9H8.4L11.7,12.3C12.09,12.69 12.09,13.33 11.7,13.72L8.42,17H5.59L9.58,13Z", Io = "M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z", Bo = "M17 3H5C3.89 3 3 3.9 3 5V19C3 20.1 3.89 21 5 21H19C20.1 21 21 20.1 21 19V7L17 3M19 19H5V5H16.17L19 7.83V19M12 12C10.34 12 9 13.34 9 15S10.34 18 12 18 15 16.66 15 15 13.66 12 12 12M6 6H15V10H6V6Z", Uo = "M19,1L17.74,3.75L15,5L17.74,6.26L19,9L20.25,6.26L23,5L20.25,3.75M9,4L6.5,9.5L1,12L6.5,14.5L9,20L11.5,14.5L17,12L11.5,9.5M19,15L17.74,17.74L15,19L17.74,20.25L19,23L20.25,20.25L23,19L20.25,17.74", jo = "M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z", Wo = "M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z", Zo = "M14,2L20,8V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2H14M18,20V9H13V4H6V20H18M12,12L16,16H13.5V19H10.5V16H8L12,12Z", Yo = "M7,2H17L13.5,9H17L10,22V14H7V2M9,4V12H12V14.66L14,11H10.24L13.76,4H9Z", qo = "M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M12,4A6,6 0 0,0 6,10C6,13.31 8.69,16 12.1,16L11.22,13.77C10.95,13.29 11.11,12.68 11.59,12.4L12.45,11.9C12.93,11.63 13.54,11.79 13.82,12.27L15.74,14.69C17.12,13.59 18,11.9 18,10A6,6 0 0,0 12,4M12,9A1,1 0 0,1 13,10A1,1 0 0,1 12,11A1,1 0 0,1 11,10A1,1 0 0,1 12,9M7,18A1,1 0 0,0 6,19A1,1 0 0,0 7,20A1,1 0 0,0 8,19A1,1 0 0,0 7,18M12.09,13.27L14.58,19.58L17.17,18.08L12.95,12.77L12.09,13.27Z", Go = "M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3", Ko = "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z", Xo = "M12,18.54L19.37,12.8L21,14.07L12,21.07L3,14.07L4.62,12.81L12,18.54M12,16L3,9L12,2L21,9L12,16M12,4.53L6.26,9L12,13.47L17.74,9L12,4.53Z", Qo = "M12,4V2A10,10 0 0,0 2,12H4A8,8 0 0,1 12,4Z", Jo = "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z", ei = "M14,19H18V5H14M6,19H10V5H6V19Z", ti = "M8,5.14V19.14L19,12.14L8,5.14Z", ri = "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z", ai = "M3,13H5.79L10.1,4.79L11.28,13.75L14.5,9.66L17.83,13H21V15H17L14.67,12.67L9.92,18.73L8.94,11.31L7,15H3V13Z", ni = "M12,10A2,2 0 0,1 14,12C14,12.5 13.82,12.94 13.53,13.29L16.7,22H14.57L12,14.93L9.43,22H7.3L10.47,13.29C10.18,12.94 10,12.5 10,12A2,2 0 0,1 12,10M12,8A4,4 0 0,0 8,12C8,12.5 8.1,13 8.28,13.46L7.4,15.86C6.53,14.81 6,13.47 6,12A6,6 0 0,1 12,6A6,6 0 0,1 18,12C18,13.47 17.47,14.81 16.6,15.86L15.72,13.46C15.9,13 16,12.5 16,12A4,4 0 0,0 12,8M12,4A8,8 0 0,0 4,12C4,14.36 5,16.5 6.64,17.94L5.92,19.94C3.54,18.11 2,15.23 2,12A10,10 0 0,1 12,2A10,10 0 0,1 22,12C22,15.23 20.46,18.11 18.08,19.94L17.36,17.94C19,16.5 20,14.36 20,12A8,8 0 0,0 12,4Z", oi = "M17.65,6.35C16.2,4.9 14.21,4 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z", ii = "M12,4C14.1,4 16.1,4.8 17.6,6.3C20.7,9.4 20.7,14.5 17.6,17.6C15.8,19.5 13.3,20.2 10.9,19.9L11.4,17.9C13.1,18.1 14.9,17.5 16.2,16.2C18.5,13.9 18.5,10.1 16.2,7.7C15.1,6.6 13.5,6 12,6V10.6L7,5.6L12,0.6V4M6.3,17.6C3.7,15 3.3,11 5.1,7.9L6.6,9.4C5.5,11.6 5.9,14.4 7.8,16.2C8.3,16.7 8.9,17.1 9.6,17.4L9,19.4C8,19 7.1,18.4 6.3,17.6Z", si = "M16.89,15.5L18.31,16.89C19.21,15.73 19.76,14.39 19.93,13H17.91C17.77,13.87 17.43,14.72 16.89,15.5M13,17.9V19.92C14.39,19.75 15.74,19.21 16.9,18.31L15.46,16.87C14.71,17.41 13.87,17.76 13,17.9M19.93,11C19.76,9.61 19.21,8.27 18.31,7.11L16.89,8.53C17.43,9.28 17.77,10.13 17.91,11M15.55,5.55L11,1V4.07C7.06,4.56 4,7.92 4,12C4,16.08 7.05,19.44 11,19.93V17.91C8.16,17.43 6,14.97 6,12C6,9.03 8.16,6.57 11,6.09V10L15.55,5.55Z", li = "M2,21L23,12L2,3V10L17,12L2,14V21Z", ci = "M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M11,7H13V13H11V7M11,15H13V17H11V15Z", di = "M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M10,17L6,13L7.41,11.59L10,14.17L16.59,7.58L18,9", ui = "M13,14C9.64,14 8.54,15.35 8.18,16.24C9.25,16.7 10,17.76 10,19A3,3 0 0,1 7,22A3,3 0 0,1 4,19C4,17.69 4.83,16.58 6,16.17V7.83C4.83,7.42 4,6.31 4,5A3,3 0 0,1 7,2A3,3 0 0,1 10,5C10,6.31 9.17,7.42 8,7.83V13.12C8.88,12.47 10.16,12 12,12C14.67,12 15.56,10.66 15.85,9.77C14.77,9.32 14,8.25 14,7A3,3 0 0,1 17,4A3,3 0 0,1 20,7C20,8.34 19.12,9.5 17.91,9.86C17.65,11.29 16.68,14 13,14M7,18A1,1 0 0,0 6,19A1,1 0 0,0 7,20A1,1 0 0,0 8,19A1,1 0 0,0 7,18M7,4A1,1 0 0,0 6,5A1,1 0 0,0 7,6A1,1 0 0,0 8,5A1,1 0 0,0 7,4M17,6A1,1 0 0,0 16,7A1,1 0 0,0 17,8A1,1 0 0,0 18,7A1,1 0 0,0 17,6Z", hi = "M21,9L17,5V8H10V10H17V13M7,11L3,15L7,19V16H14V14H7V11Z", mi = "M5,3C3.89,3 3,3.89 3,5V19C3,20.11 3.89,21 5,21H19C20.11,21 21,20.11 21,19V5C21,3.89 20.11,3 19,3H5M5,5H19V19H5V5M7,7V9H17V7H7M7,11V13H17V11H7M7,15V17H14V15H7Z", pi = "M9,3V4H4V6H5V19A2,2 0 0,0 7,21H17A2,2 0 0,0 19,19V6H20V4H15V3H9M7,6H17V19H7V6M9,8V17H11V8H9M13,8V17H15V8H13Z", fi = "M3,17V19H9V17H3M3,5V7H13V5H3M13,21V19H21V17H13V15H11V21H13M7,9V11H3V13H7V15H9V9H7M21,13V11H11V13H21M15,9H17V7H21V5H17V3H15V9Z", gi = "M13.5,7A6.5,6.5 0 0,1 20,13.5A6.5,6.5 0 0,1 13.5,20H10V18H13.5C16,18 18,16 18,13.5C18,11 16,9 13.5,9H7.83L10.91,12.09L9.5,13.5L4,8L9.5,2.5L10.92,3.91L7.83,7H13.5M6,18H8V20H6V18Z", bi = "M12,21L15.6,16.2C14.6,15.45 13.35,15 12,15C10.65,15 9.4,15.45 8.4,16.2L12,21M12,3C7.95,3 4.21,4.34 1.2,6.6L3,9C5.5,7.12 8.62,6 12,6C15.38,6 18.5,7.12 21,9L22.8,6.6C19.79,4.34 16.05,3 12,3M12,9C9.3,9 6.81,9.89 4.8,11.4L6.6,13.8C8.1,12.67 9.97,12 12,12C14.03,12 15.9,12.67 17.4,13.8L19.2,11.4C17.19,9.89 14.7,9 12,9Z", vi = "M2.28,3L1,4.27L2.47,5.74C2.04,6 1.61,6.29 1.2,6.6L3,9C3.53,8.6 4.08,8.25 4.66,7.93L6.89,10.16C6.15,10.5 5.44,10.91 4.8,11.4L6.6,13.8C7.38,13.22 8.26,12.77 9.2,12.47L11.75,15C10.5,15.07 9.34,15.5 8.4,16.2L12,21L14.46,17.73L17.74,21L19,19.72M12,3C9.85,3 7.8,3.38 5.9,4.07L8.29,6.47C9.5,6.16 10.72,6 12,6C15.38,6 18.5,7.11 21,9L22.8,6.6C19.79,4.34 16.06,3 12,3M12,9C11.62,9 11.25,9 10.88,9.05L14.07,12.25C15.29,12.53 16.43,13.07 17.4,13.8L19.2,11.4C17.2,9.89 14.7,9 12,9Z", wi = "M21,5H3V7H21V5M3,19H10V17H3V19M3,13H18C19,13 20,13.43 20,15C20,16.57 19,17 18,17H16V15L12,18L16,21V19H18C20.95,19 22,17.73 22,15C22,12.28 21,11 18,11H3V13Z";
function M(e, t) {
  const r = ({ className: n, title: o, ...i }) => /* @__PURE__ */ a(
    "svg",
    {
      viewBox: "0 0 24 24",
      width: "24",
      height: "24",
      fill: "currentColor",
      "aria-hidden": o ? void 0 : !0,
      role: o ? "img" : void 0,
      className: n,
      ...i,
      children: [
        o && /* @__PURE__ */ a("title", { children: o }),
        /* @__PURE__ */ a("path", { d: e })
      ]
    }
  );
  return r.displayName = t, r;
}
const xi = M(ai, "Activity"), Vt = M(bo, "AirConditioner"), nt = M(vo, "AlertCircle"), bt = M(wo, "AlertOctagon"), Se = M(xo, "AlertTriangle"), _a = M(yo, "ArrowDown"), _i = M(No, "ArrowUpCircle");
M(So, "Ban");
M(Co, "Bug");
const yi = M(Lo, "Cable");
M(Ao, "Calendar");
const be = M(Ho, "Check"), Oe = M(Mo, "CheckCircle2"), ot = M(Vo, "ChevronDown"), ki = M(To, "ChevronRight");
M($o, "ChevronUp");
const wr = M(Do, "Circle"), ya = M(Fo, "Clock"), Wt = M(Io, "Copy"), Ni = M(Ro, "Cpu"), Ci = M(Wo, "Download"), Zt = M(mi, "FileText"), ka = M(Zo, "FileUp");
M(ui, "GitBranch");
M(qo, "HardDrive");
const Na = M(Go, "History"), ge = M(Ko, "Info");
M(Xo, "Layers");
const Q = M(Qo, "Loader2");
M(ko, "Maximize2");
M(_o, "Minimize2");
const Li = M(jo, "MoreVertical"), Ai = M(ei, "Pause"), Si = M(ti, "Play"), Hi = M(ri, "Plus");
M(ni, "Radio");
const Mi = M(oi, "RefreshCw"), Yt = M(ii, "RotateCcw");
M(si, "RotateCw");
const Vi = M(Bo, "Save"), qt = M(Jo, "Search"), Ti = M(li, "Send"), Ca = M(Eo, "Settings");
M(ci, "ShieldAlert");
const $i = M(di, "ShieldCheck");
M(fi, "Sliders");
M(Uo, "Sparkles");
const Ri = M(hi, "SwapHorizontal"), La = M(zo, "Terminal"), Di = M(pi, "Trash2"), Fi = M(gi, "Undo"), Pi = M(Oo, "UploadCloud");
M(bi, "Wifi");
const Aa = M(vi, "WifiOff"), Oi = M(wi, "WrapText"), it = M(Po, "X");
M(Yo, "Zap");
function Ei(e, t) {
  const r = e === "verifying_slot", [n, o] = L(null), [i, s] = L(() => Date.now());
  return j(() => {
    if (!r) {
      o(null);
      return;
    }
    o((c) => c ?? { startedAt: Date.now(), total: null }), s(Date.now());
    const l = setInterval(() => s(Date.now()), 1e3);
    return () => clearInterval(l);
  }, [r]), j(() => {
    r && t && t > 0 && o((l) => l && l.total === null ? { ...l, total: t } : l);
  }, [r, t]), n ? { elapsed: Math.max(0, Math.floor((i - n.startedAt) / 1e3)), total: n.total } : null;
}
function xr(e) {
  if (e.total === null) return `${e.elapsed} s`;
  const t = e.total - e.elapsed;
  return t > 0 ? `${t} s left` : "Almost done";
}
const Gt = ({ state: e, progress: t, probationS: r, compact: n = !1 }) => {
  const o = lo(e), i = de[Math.max(0, Math.min(o, de.length - 1))], s = e === "flashing", l = Ei(e, r);
  return n ? /* @__PURE__ */ a("div", { className: "w-full min-w-0 space-y-1.5", children: [
    /* @__PURE__ */ a("div", { className: "flex items-center justify-between gap-2 text-sm", children: [
      /* @__PURE__ */ a("span", { className: "flex items-center gap-2 min-w-0 text-ha-text", children: [
        /* @__PURE__ */ a(Q, { className: "h-4 w-4 animate-spin text-info shrink-0" }),
        /* @__PURE__ */ a("span", { className: "truncate", children: [
          i ? i.label : "Preparing",
          "…"
        ] }),
        l && /* @__PURE__ */ a("span", { className: "text-ha-muted shrink-0 tabular-nums", children: [
          "· ",
          xr(l)
        ] })
      ] }),
      /* @__PURE__ */ a("span", { className: "text-xs text-ha-muted shrink-0", children: [
        "Step ",
        Math.max(1, o + 1),
        " of ",
        de.length
      ] })
    ] }),
    s && /* @__PURE__ */ a(Te, { value: t, className: "h-1.5 border-0" })
  ] }) : /* @__PURE__ */ a("div", { className: "space-y-3", children: [
    /* @__PURE__ */ a("ol", { className: "space-y-2.5", children: de.map((c, d) => {
      const u = d < o, p = d === o;
      return /* @__PURE__ */ a("li", { className: "flex items-center gap-3 text-sm", children: [
        /* @__PURE__ */ a(
          "span",
          {
            className: _(
              "h-6 w-6 rounded-full flex items-center justify-center shrink-0 border",
              u && "bg-ok text-primary-foreground border-ok",
              p && "border-info text-info",
              !u && !p && "border-ha-border text-ha-muted"
            ),
            children: u ? /* @__PURE__ */ a(be, { className: "h-4 w-4" }) : p ? /* @__PURE__ */ a(Q, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ a("span", { className: "text-xs", children: d + 1 })
          }
        ),
        /* @__PURE__ */ a("span", { className: _(p ? "text-ha-text font-medium" : u ? "text-ha-text" : "text-ha-muted"), children: [
          c.label,
          p && c.key === "install" ? ` (${Math.round(t)}%)` : "",
          p && l && c.key === "check" && /* @__PURE__ */ a("span", { className: "font-normal text-info tabular-nums", children: [
            " · ",
            xr(l)
          ] })
        ] })
      ] }, c.key);
    }) }),
    i && o >= 0 && o < de.length && /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: i.hint })
  ] });
}, zi = re(
  ({ className: e, variant: t = "default", padding: r = "default", ...n }, o) => {
    const i = {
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
    return /* @__PURE__ */ a(
      "div",
      {
        ref: o,
        className: _(
          "rounded-xl border transition-all font-sans",
          i[t],
          s[r],
          e
        ),
        ...n
      }
    );
  }
);
zi.displayName = "OpenCard";
const Ii = ({
  variant: e = "warning",
  icon: t,
  title: r,
  description: n,
  actions: o,
  className: i
}) => /* @__PURE__ */ a(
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
      i
    ),
    children: [
      /* @__PURE__ */ a("div", { className: "flex items-start gap-3 min-w-0", children: [
        t && /* @__PURE__ */ a("div", { className: "shrink-0 mt-0.5 sm:mt-0", children: t }),
        /* @__PURE__ */ a("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ a("div", { className: "text-sm font-semibold", children: r }),
          n && /* @__PURE__ */ a("div", { className: "text-xs opacity-90 mt-0.5", children: n })
        ] })
      ] }),
      o && /* @__PURE__ */ a("div", { className: "shrink-0 flex items-center gap-2 self-start sm:self-center", children: o })
    ]
  }
), Kt = Ot({}), Bi = ({ open: e, onOpenChange: t, children: r }) => /* @__PURE__ */ a(Kt.Provider, { value: { open: e, onOpenChange: t }, children: r }), Sa = re(({ className: e, ...t }, r) => {
  const { onOpenChange: n } = $e(Kt);
  return /* @__PURE__ */ a(
    "div",
    {
      ref: r,
      onClick: () => n?.(!1),
      className: _(
        "fixed inset-0 z-50 bg-black/80 transition-opacity animate-in fade-in duration-150",
        e
      ),
      ...t
    }
  );
});
Sa.displayName = "DialogOverlay";
const Ui = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
  full: "max-w-6xl"
}, Ha = re(({ className: e, children: t, size: r = "md", overlayClassName: n, ...o }, i) => {
  const { open: s, onOpenChange: l } = $e(Kt), c = Pn();
  if (j(() => {
    if (!s) return;
    const u = (p) => {
      p.key === "Escape" && l?.(!1);
    };
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u);
  }, [s, l]), !s) return null;
  const d = /* @__PURE__ */ a(
    "div",
    {
      className: _(
        "fixed inset-0 z-50 overflow-y-auto overscroll-contain p-2 sm:p-4 md:p-6 flex min-h-full items-center justify-center",
        n
      ),
      children: [
        /* @__PURE__ */ a(Sa, {}),
        /* @__PURE__ */ a(
          "div",
          {
            ref: i,
            role: "dialog",
            "aria-modal": "true",
            className: _(
              "relative z-50 flex flex-col w-full my-auto min-h-0",
              // Responsive max height preventing off-screen overflow on mobile
              "max-h-[calc(100vh-1.5rem)] max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100vh-3rem)] sm:max-h-[calc(100dvh-3rem)]",
              // Size tiers
              Ui[r],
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
            ...o,
            children: [
              t,
              /* @__PURE__ */ a(
                "button",
                {
                  type: "button",
                  onClick: () => l?.(!1),
                  "aria-label": "Close dialog",
                  className: "absolute right-3 top-3 sm:right-4 sm:top-4 z-10 rounded-lg p-1.5 text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle transition-colors focus:outline-none focus:ring-1 focus:ring-ha-primary",
                  children: [
                    /* @__PURE__ */ a(it, { className: "h-4 w-4" }),
                    /* @__PURE__ */ a("span", { className: "sr-only", children: "Close" })
                  ]
                }
              )
            ]
          }
        )
      ]
    }
  );
  return c ? ta(d, c) : d;
});
Ha.displayName = "DialogContent";
const Ma = ({
  className: e,
  ...t
}) => /* @__PURE__ */ a(
  "div",
  {
    className: _(
      "flex-1 min-h-0 overflow-y-auto overscroll-contain pr-1 -mr-1",
      e
    ),
    ...t
  }
);
Ma.displayName = "DialogBody";
const Va = ({
  className: e,
  ...t
}) => /* @__PURE__ */ a(
  "div",
  {
    className: _(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      e
    ),
    ...t
  }
);
Va.displayName = "DialogHeader";
const Ta = ({
  className: e,
  ...t
}) => /* @__PURE__ */ a(
  "div",
  {
    className: _(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      e
    ),
    ...t
  }
);
Ta.displayName = "DialogFooter";
const $a = re(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "h2",
  {
    ref: r,
    className: _(
      "text-lg font-medium leading-none tracking-tight text-foreground",
      e
    ),
    ...t
  }
));
$a.displayName = "DialogTitle";
const Ra = re(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "p",
  {
    ref: r,
    className: _("text-sm text-muted-foreground", e),
    ...t
  }
));
Ra.displayName = "DialogDescription";
const _r = {
  e: "right-0 top-4 bottom-4 w-2 cursor-ew-resize",
  w: "left-0 top-4 bottom-4 w-2 cursor-ew-resize",
  s: "bottom-0 left-4 right-4 h-2 cursor-ns-resize",
  se: "bottom-0 right-0 h-5 w-5 cursor-nwse-resize",
  sw: "bottom-0 left-0 h-5 w-5 cursor-nesw-resize"
}, ji = ({
  handleProps: e,
  className: t
}) => /* @__PURE__ */ a("div", { className: _("hidden sm:block", t), "aria-hidden": !0, children: [
  Object.keys(_r).map((r) => /* @__PURE__ */ a(
    "div",
    {
      "data-edge": r,
      title: "Drag to resize · double-click to reset",
      className: _("absolute z-20 touch-none select-none", _r[r]),
      ...e
    },
    r
  )),
  /* @__PURE__ */ a("span", { className: "pointer-events-none absolute bottom-1.5 right-1.5 h-2.5 w-2.5 border-b-2 border-r-2 border-ha-muted/50 rounded-br-sm" })
] });
function Wi(e) {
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
const yr = (e, t, r) => Math.min(Math.max(e, t), Math.max(t, r));
function Zi({
  minWidth: e = 560,
  minHeight: t = 420,
  margin: r = 24,
  storageKey: n
} = {}) {
  const o = Y(null), i = Y(null), [s, l] = L(() => Wi(n)), [c, d] = L(!1), u = (f, g) => {
    f.style.width = `${g.w}px`, f.style.height = `${g.h}px`;
  }, p = X(() => {
    const f = (g, b) => {
      const v = i.current;
      if (!v) return;
      cancelAnimationFrame(v.raf), i.current = null, g.currentTarget.releasePointerCapture?.(g.pointerId), d(!1);
      const w = o.current;
      w && (delete w.dataset.resizing, w.style.willChange = ""), b && v.moved && (w && u(w, v.next), l(v.next), vt(n, v.next));
    };
    return {
      onPointerDown: (g) => {
        const b = o.current;
        if (g.button !== 0 || !b) return;
        const v = b.getBoundingClientRect();
        i.current = {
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
        const b = i.current, v = o.current;
        if (!b || !v) return;
        const w = g.clientX - b.startX, x = g.clientY - b.startY;
        let { w: C, h: T } = b.next;
        b.edge.includes("e") && (C = b.startW + 2 * w), (b.edge === "w" || b.edge === "sw") && (C = b.startW - 2 * w), b.edge.includes("s") && (T = b.startH + 2 * x), b.next = {
          w: yr(C, e, window.innerWidth - r * 2),
          h: yr(T, t, window.innerHeight - r * 2)
        }, b.moved || (b.moved = !0, v.style.maxWidth = "none", v.style.willChange = "width, height", v.dataset.resizing = "true", d(!0)), b.raf || (b.raf = requestAnimationFrame(() => {
          b.raf = 0, u(v, b.next);
        }));
      },
      onPointerUp: (g) => f(g, !0),
      onPointerCancel: (g) => f(g, !1),
      onDoubleClick: () => {
        l(null), vt(n, null);
      }
    };
  }, [e, t, r, n]), m = X(
    () => s ? { width: `min(${s.w}px, 100%)`, height: s.h, maxWidth: "none" } : void 0,
    [s]
  ), h = K(() => {
    l(null), vt(n, null);
  }, [n]);
  return {
    /** Attach to the dialog box (OpenModal `contentRef`). */
    ref: o,
    /** Apply to the dialog box (OpenModal `contentStyle`). */
    style: m,
    handleProps: p,
    /** True once the user has set a size (or is dragging): content should fill the box. */
    fixed: s !== null || c,
    reset: h
  };
}
const le = ({
  open: e,
  onOpenChange: t,
  size: r = "md",
  title: n,
  subtitle: o,
  icon: i,
  iconClassName: s,
  badge: l,
  headerActions: c,
  footer: d,
  children: u,
  className: p,
  bodyClassName: m,
  resizable: h
}) => {
  const f = Zi(typeof h == "object" ? h : {}), g = !!h, b = g && f.fixed;
  return /* @__PURE__ */ a(Bi, { open: e, onOpenChange: t, children: /* @__PURE__ */ a(
    Ha,
    {
      ref: g ? f.ref : void 0,
      style: g ? f.style : void 0,
      size: r,
      className: _("overflow-hidden", p),
      children: [
        (n || i || o || c) && /* @__PURE__ */ a(Va, { className: "border-b border-ha-border pb-3 sm:pb-4 text-left", children: /* @__PURE__ */ a("div", { className: "flex flex-wrap items-start justify-between gap-3 pr-8", children: [
          /* @__PURE__ */ a("div", { className: "flex items-start gap-2.5 sm:gap-3 min-w-0", children: [
            i && /* @__PURE__ */ a(
              "div",
              {
                className: _(
                  "h-9 w-9 sm:h-10 sm:w-10 rounded-xl shrink-0 flex items-center justify-center border border-ha-border bg-ha-card-subtle text-ha-primary",
                  s
                ),
                children: i
              }
            ),
            /* @__PURE__ */ a("div", { className: "min-w-0 space-y-0.5", children: [
              n && /* @__PURE__ */ a($a, { className: "text-sm sm:text-base font-medium text-ha-text flex flex-wrap items-center gap-2", children: [
                /* @__PURE__ */ a("span", { children: n }),
                l
              ] }),
              o && /* @__PURE__ */ a(Ra, { className: "text-xs text-ha-muted leading-relaxed line-clamp-2 sm:line-clamp-none", children: o })
            ] })
          ] }),
          c && /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 shrink-0 self-center", children: c })
        ] }) }),
        u && /* @__PURE__ */ a(Ma, { className: _("py-1", b && "flex flex-col", m), children: typeof u == "function" ? u({ fixed: b }) : u }),
        d && /* @__PURE__ */ a(Ta, { className: "pt-2 sm:pt-3 border-t border-ha-border", children: d }),
        g && /* @__PURE__ */ a(ji, { handleProps: f.handleProps })
      ]
    }
  ) });
};
function kr(e) {
  return e == null || e === "" || e === "unknown" || e === "None" || e === "—" || e === "N/A" || typeof e == "number" && isNaN(e);
}
const he = ({
  value: e,
  format: t,
  unit: r,
  placeholder: n = "—",
  isMismatch: o = !1,
  mismatchReason: i,
  className: s,
  placeholderClassName: l,
  title: c
}) => {
  if (kr(e))
    return /* @__PURE__ */ a(
      "span",
      {
        className: _("text-ha-muted/60 font-mono select-none tracking-widest", l, s),
        title: c || "No telemetry received from node",
        children: n
      }
    );
  const d = t ? t(e) : e;
  return kr(d) ? /* @__PURE__ */ a(
    "span",
    {
      className: _("text-ha-muted/60 font-mono select-none tracking-widest", l, s),
      title: c || "No telemetry received from node",
      children: n
    }
  ) : /* @__PURE__ */ a(
    "span",
    {
      className: _(
        "inline-flex items-center gap-1",
        o && "text-warn font-semibold",
        s
      ),
      title: o ? i || "Telemetry mismatch detected" : c,
      children: [
        /* @__PURE__ */ a("span", { children: [
          d,
          r ? ` ${r}` : ""
        ] }),
        o && /* @__PURE__ */ a(
          "span",
          {
            className: "inline-block w-1.5 h-1.5 rounded-full bg-warn shrink-0",
            title: i || "Mismatch detected"
          }
        )
      ]
    }
  );
}, Yi = ({
  icon: e,
  title: t,
  description: r,
  badge: n,
  children: o,
  disabled: i = !1,
  onClick: s,
  className: l,
  noBorder: c = !1
}) => /* @__PURE__ */ a(
  "div",
  {
    onClick: i ? void 0 : s,
    className: _(
      "py-3 sm:py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4",
      !c && "border-b border-ha-border/60",
      i && "opacity-50 pointer-events-none",
      s && !i && "cursor-pointer hover:bg-ha-card-subtle/40 -mx-2 px-2 rounded-lg transition-colors",
      l
    ),
    children: [
      /* @__PURE__ */ a("div", { className: "flex items-start gap-3 min-w-0 flex-1", children: [
        e && /* @__PURE__ */ a("div", { className: "h-8 w-8 rounded-lg shrink-0 flex items-center justify-center border border-ha-border bg-ha-card-subtle text-ha-primary mt-0.5", children: e }),
        /* @__PURE__ */ a("div", { className: "min-w-0 space-y-0.5", children: [
          /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center gap-2", children: [
            /* @__PURE__ */ a("span", { className: "text-xs sm:text-sm font-semibold text-ha-text tracking-tight", children: t }),
            n
          ] }),
          r && /* @__PURE__ */ a("p", { className: "text-xs sm:text-xs text-ha-muted leading-relaxed", children: r })
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "shrink-0 flex items-center justify-end self-end sm:self-center", children: o })
    ]
  }
), ze = ({ label: e, children: t, action: r }) => /* @__PURE__ */ a("div", { className: "flex items-center justify-between gap-3 py-1.5 text-sm min-h-[36px]", children: [
  /* @__PURE__ */ a("span", { className: "text-ha-muted w-28 shrink-0", children: e }),
  /* @__PURE__ */ a("span", { className: "flex-1 min-w-0 break-words select-text", children: t }),
  r && /* @__PURE__ */ a("span", { className: "shrink-0", children: r })
] }), Da = ({ value: e, label: t, className: r }) => {
  const [n, o] = L(!1), i = Y(void 0);
  return j(() => () => clearTimeout(i.current), []), /* @__PURE__ */ a(
    "button",
    {
      type: "button",
      onClick: async (l) => {
        l.stopPropagation();
        try {
          await navigator.clipboard?.writeText(e), o(!0), clearTimeout(i.current), i.current = setTimeout(() => o(!1), 1500);
        } catch {
        }
      },
      title: n ? "Copied" : `Copy${t ? ` ${t}` : ""}`,
      "aria-label": n ? "Copied" : `Copy ${t ?? e}`,
      className: _(
        "allow-offline shrink-0 p-1 rounded text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle transition-colors",
        r
      ),
      children: n ? /* @__PURE__ */ a(be, { className: "h-4 w-4 text-ok" }) : /* @__PURE__ */ a(Wt, { className: "h-4 w-4" })
    }
  );
}, qi = ({ value: e, label: t, mono: r, className: n }) => /* @__PURE__ */ a("span", { className: _("inline-flex items-center gap-1 min-w-0", n), children: [
  /* @__PURE__ */ a("span", { className: _("truncate select-text", r && "font-mono"), children: e }),
  /* @__PURE__ */ a(Da, { value: e, label: t })
] }), Gi = {
  ok: "bg-ok text-ok",
  info: "bg-info text-info",
  warn: "bg-warn text-warn",
  fault: "bg-fault text-fault",
  muted: "bg-ha-muted text-ha-muted"
}, st = ({ tone: e, pulse: t = "none", label: r, className: n }) => /* @__PURE__ */ a(
  "span",
  {
    role: r ? "img" : void 0,
    "aria-label": r,
    "aria-hidden": r ? void 0 : !0,
    title: r,
    "data-pulse": t,
    className: _("presence-dot inline-block h-2 w-2 shrink-0 rounded-full", Gi[e], n)
  }
), Ki = /* @__PURE__ */ new Set(["", "unknown", "—"]);
function Fa(e) {
  return typeof e == "number" ? e : typeof e == "string" && /^\d+$/.test(e.trim()) ? parseInt(e, 10) : null;
}
function Pa(e) {
  if (e == null) return;
  const t = String(e).trim();
  return Ki.has(t) ? void 0 : t;
}
const Xi = {
  0: "Unknown",
  1: "eFuse (locked)",
  2: "Factory data",
  3: "Unprovisioned"
};
function Qi(e) {
  const t = Fa(e);
  return t !== null ? Xi[t] : Pa(e);
}
function Ji(e) {
  if (Fa(e) === null)
    return Pa(e);
}
const Xt = { official: "Official", community: "Community", local: "Local build" };
function lt(e) {
  const t = e.advanced_telemetry ?? {}, r = It(t.commit ?? t.git_commit), n = !!(r && r.endsWith("-dirty")), o = typeof t.official_build == "boolean" ? t.official_build : e.official_build, i = typeof t.is_community == "boolean" ? t.is_community : e.is_community;
  return { kind: n ? "local" : o === !0 ? "official" : o === !1 || i === !0 ? "community" : null, commit: r ? r.replace(/-dirty$/, "") : null, dirty: n };
}
const es = { stable: "Stable", prerelease: "Early access" };
function ts(e) {
  const t = (e ?? "").trim().replace(/^v/i, "");
  return /^\d+\.\d+\.\d+/.test(t) ? /^\d+\.\d+\.\d+-/.test(t) ? "prerelease" : "stable" : null;
}
function Je(e) {
  const { kind: t } = lt(e);
  if (t === "official") {
    const r = ts(e.installed_version);
    return r ? es[r] : null;
  }
  return t ? Xt[t] : null;
}
const rs = {
  pending: "Checking…",
  bootable: "Ready to revert",
  empty: "Empty",
  invalid: "Not a valid image",
  condemned: "Failed its trial"
}, as = {
  none: null,
  rollback: "Rolled back after a failed trial",
  revert: "Reverted to the previous firmware",
  first_install: "First install",
  brand_switch: "AC brand changed",
  update: "Updated",
  downgrade: "Downgraded",
  rebuild: "Rebuilt"
}, ns = (e) => e.charAt(0).toUpperCase() + e.slice(1);
function Qt(e) {
  if (!e || !e.brand && !e.version) return null;
  const t = [e.brand ? ns(e.brand) : null, e.version].filter(Boolean).join(" "), r = It(e.commit);
  return r ? `${t} (${r})` : t;
}
function os(e) {
  return e ? rs[e] ?? null : null;
}
function is(e) {
  return e ? as[e] ?? null : null;
}
function ss(e) {
  if (!e) return "The adapter has not reported its previous firmware yet.";
  if (e.can_revert) {
    const t = Qt(e);
    return t ? `Switch back to ${t}.` : "Switch back to the firmware in the other slot.";
  }
  switch (e.status) {
    case "pending":
      return "The adapter is still checking its other firmware slot.";
    case "empty":
      return "No previous firmware is stored on the adapter.";
    case "invalid":
    case "condemned":
      return "The other slot holds no firmware that can be started.";
    default:
      return "The adapter has not reported its previous firmware yet.";
  }
}
function ls(e) {
  return e.revert_changes_brand === !0 ? "The AC protocol will change, and the saved connection recipe will be reset." : null;
}
const z = Ht, Z = (e) => {
  if (e == null) return null;
  const t = String(e).trim();
  return t && t !== "unknown" && t !== "None" ? t : null;
}, ee = (...e) => {
  const t = e.filter(Boolean);
  return t.length ? t.join(" · ") : null;
}, cs = ["", "Weak", "Fair", "Good", "Excellent"], ds = {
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
function us(e) {
  return e.is_online === !1 || e.telemetry_state === "off" ? "Paused" : typeof e.effective_interval_s == "number" && e.effective_interval_s > 0 ? `Every ${e.effective_interval_s.toFixed(1)} s${e.is_focused ? " (live)" : ""}` : null;
}
function Jt(e, t) {
  const r = e.advanced_telemetry || {}, n = e.is_online !== !1, o = e.recipe?.active ?? null, i = z(r.wifi_rssi ?? r.initial_rssi), s = pa(i), l = Re(e.last_seen, t, {
    withRelative: !0,
    fallback: e.last_seen_formatted ?? null
  }), c = String(r.bus_status || e.bus_status || "").toLowerCase(), d = ds[c] ?? (c ? { label: c.replace(/_/g, " ") } : null), u = z(r.framing_errors), p = z(r.parity_errors), m = z(r.fifo_overflows), h = z(r.break_detects), f = [u, p, m, h].reduce((we, Ya) => we + (Ya ?? 0), 0), g = [u, p, m, h].some((we) => we !== null), b = ee(Z(r.hvac_integration), Z(r.hvac_lib_version)), v = z(r.supply_voltage), w = r.power_fault === !0, x = z(r.brownouts), C = z(r.v_cold_mv), T = z(r.v_post_rf_mv), y = z(r.voltage_dip_mv), $ = z(r.peak_noise_mv), E = z(r.free_heap_kb), q = z(r.min_heap_kb), A = z(r.free_block_kb), O = z(r.heap_frag_pct), k = z(r.unstable_boots), V = z(r.internal_temp_c), D = Z(r.identity_status), S = D === "signed" || D === "genuine_calibrated" || D === "genuine_signed", I = D === "signed" || D === "genuine_calibrated" || D === "genuine_signed" ? "Signed" : D === "unsigned" ? "Unsigned" : D === "unknown_revision" ? "Unknown hardware revision" : D?.replace(/_/g, " ") ?? null, W = lt(e), J = e.previous_firmware, ve = ba(r.wifi_gate), ut = Z(e.board_rev) ?? (Z(r.board_rev) ? `Rev ${Z(r.board_rev)}` : null);
  return [
    {
      key: "connection",
      title: "Connection",
      fields: [
        { key: "status", label: "Status", value: n ? ee("Online", l && `updated ${l}`) : ee("Offline", l && `last seen ${l}`), tone: n ? void 0 : "warn", ok: n },
        {
          key: "wifi",
          label: "Wi‑Fi",
          value: s.raw ? `${cs[s.bars]} (${s.raw})` : null,
          tone: s.bars === 1 ? "warn" : void 0,
          ok: s.bars >= 3,
          hint: s.bars === 1 ? "Weak signal can delay commands. Consider moving the access point closer." : void 0
        },
        { key: "ip", label: "IP address", value: Z(e.host), code: !0 },
        { key: "wifi_check", label: "Wi‑Fi check", value: ve?.label ?? null, tone: ve?.tone, ok: ve?.ok, hint: ve?.hint, advanced: !0 },
        { key: "wifi_aps", label: "Networks seen", value: z(r.wifi_aps) !== null ? String(z(r.wifi_aps)) : null, advanced: !0 },
        { key: "wifi_own", label: "Your network visible", value: typeof r.wifi_own_ssid == "boolean" ? r.wifi_own_ssid ? "Yes" : "No" : null, advanced: !0 },
        { key: "wifi_reason", label: "Last Wi‑Fi disconnect code", value: z(r.wifi_last_reason) !== null ? String(z(r.wifi_last_reason)) : null, code: !0, advanced: !0 },
        { key: "uptime", label: "Running for", value: ma(z(r.uptime_s)) },
        { key: "refresh", label: "Refresh rate", value: us(e), advanced: !0 },
        { key: "ports", label: "Ports", value: ee(`API ${e.api_port ?? "—"}`, `OTA ${e.ota_port}`, e.diag_port ? `Terminal ${e.diag_port}` : null), advanced: !0 }
      ]
    },
    {
      key: "bus",
      title: "AC connection",
      fields: [
        { key: "link", label: "Link", value: d?.label ?? null, tone: d?.tone, ok: c === "synced" || c === "polarity_healed", hint: d?.hint },
        {
          key: "errors",
          label: "Transmission errors",
          value: g ? f === 0 ? "None" : `${f}` : null,
          tone: f > 0 ? "warn" : void 0,
          ok: g && f === 0,
          hint: f > 0 ? ee(
            u ? `${u} framing` : null,
            p ? `${p} parity` : null,
            m ? `${m} overflow` : null,
            h ? `${h} line breaks` : null
          ) ?? void 0 : void 0
        },
        { key: "latency", label: "Response time", value: z(r.latency_ms) !== null ? `${z(r.latency_ms)} ms` : null },
        {
          key: "recipe",
          label: "Connection profile",
          // Firmware reports the recipe id in `recipe` (LAYERED builds) or `driver` (older builds).
          value: at(e.recipe) ?? Z(r.recipe) ?? Z(r.driver)
        },
        { key: "inversion", label: "Line inversion", value: o ? Ce(o.uart) : null, advanced: !0 },
        {
          key: "format",
          label: "Data format",
          value: o ? Qe(o.uart) : z(r.baud) !== null ? `${z(r.baud)} baud` : null,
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
          ok: v !== null && !w && Yn(v).label === "OK",
          hint: w ? "Out of range. Check the cable and connector." : void 0
        },
        {
          key: "brownouts",
          label: "Brownouts",
          value: x !== null ? String(x) : null,
          tone: x && x > 0 ? "warn" : void 0,
          hint: x && x > 0 ? "The supply dipped low enough to reset the adapter." : void 0
        },
        { key: "cold", label: "Voltage at power-on", value: C !== null ? `${(C / 1e3).toFixed(2)} V` : null, advanced: !0 },
        { key: "post_rf", label: "Voltage with Wi‑Fi on", value: T !== null ? `${(T / 1e3).toFixed(2)} V` : null, advanced: !0 },
        { key: "dip", label: "Largest dip under load", value: y !== null ? `${y} mV` : null, tone: y !== null && y > 300 ? "warn" : void 0, advanced: !0 },
        { key: "divider", label: "ADC divider", value: Z(r.adc_divider), advanced: !0 },
        { key: "power_status", label: "Power status", value: Z(r.power_status)?.replace(/_/g, " ") ?? null, advanced: !0 }
      ]
    },
    {
      key: "firmware",
      title: "Firmware",
      fields: [
        { key: "version", label: "Version", value: ee(Z(e.installed_version), Je(e)) },
        { key: "slot", label: "Running partition", value: Z(e.active_slot), code: !0 },
        {
          key: "trial",
          label: "Trial run",
          value: e.trial_active ? ee("Checking stability", e.trial_remaining_s ? `${e.trial_remaining_s} s left` : null) : null,
          advanced: !0
        },
        { key: "sealed", label: "Verified by", value: ga(r.seal_reason), advanced: !0 },
        { key: "prev_fw", label: "Previous firmware", value: ee(Qt(J), os(J?.status)), advanced: !0 },
        { key: "last_change", label: "Last firmware change", value: is(J?.last_change), advanced: !0 },
        { key: "commit", label: "Commit", value: It(r.commit) ?? null, code: !0, advanced: !0 },
        { key: "branch", label: "Branch", value: Z(r.branch), code: !0, advanced: !0 },
        { key: "built", label: "Built", value: Gn(r.build_time, t), advanced: !0 },
        { key: "official", label: "Official build", value: W.kind === null ? null : W.kind === "official" ? "Yes" : W.kind === "local" ? "No (built from uncommitted changes)" : "No (community build)", ok: W.kind === "official", advanced: !0 },
        { key: "rollbacks", label: "Automatic rollbacks", value: z(r.rollback_cnt) !== null ? String(z(r.rollback_cnt)) : null, advanced: !0 }
      ]
    },
    {
      key: "hardware",
      title: "Hardware",
      fields: [
        { key: "board", label: "Board", value: ee(Z(r.board_name), ut) },
        { key: "mac", label: "MAC address", value: Z(e.mac), code: !0 },
        { key: "serial", label: "Serial number", value: Z(e.serial_number), code: !0 },
        { key: "identity", label: "Authenticity", value: I, ok: S, advanced: !0 },
        { key: "sku", label: "Hardware SKU", value: Ji(r.hw_sku) ?? null, code: !0, advanced: !0 },
        { key: "batch", label: "Manufacturing batch", value: Z(r.mfg_batch), code: !0, advanced: !0 },
        { key: "id_source", label: "Identity source", value: Qi(r.identity_source) ?? null, advanced: !0 },
        { key: "temp", label: "Chip temperature", value: V !== null ? `${V.toFixed(1)} °C` : null, tone: V !== null && V > 80 ? "warn" : void 0, advanced: !0 }
      ]
    },
    {
      key: "system",
      title: "System",
      fields: [
        { key: "reset", label: "Last restart reason", value: Z(r.reset_reason), advanced: !0 },
        { key: "boots", label: "Boot count", value: z(r.boot_count) !== null ? String(z(r.boot_count)) : null, advanced: !0 },
        { key: "unstable", label: "Crash restarts in a row", value: k !== null ? String(k) : null, tone: k && k > 0 ? "warn" : void 0, advanced: !0 },
        { key: "heap", label: "Free memory", value: ee(E !== null ? `${Math.round(E)} KB free` : null, q !== null ? `${Math.round(q)} KB lowest` : null), advanced: !0 },
        { key: "block", label: "Largest free block", value: ee(A !== null ? `${Math.round(A)} KB` : null, O !== null ? `${O}% fragmented` : null), advanced: !0 },
        { key: "verbose", label: "Verbose logging", value: e.is_verbose_debug === void 0 ? null : e.is_verbose_debug ? "On" : "Off", advanced: !0 },
        { key: "entry", label: "Config entry ID", value: Z(e.entry_id), code: !0, advanced: !0 },
        { key: "node", label: "Node ID", value: Z(e.node_id), code: !0, advanced: !0 }
      ]
    }
  ];
}
const hs = ["h-1.5", "h-2.5", "h-3.5", "h-[18px]"], Oa = ({
  rssi: e,
  showDbm: t = !1,
  className: r
}) => {
  const n = pa(e);
  if (n.bars === 0)
    return /* @__PURE__ */ a("span", { className: _("text-ha-muted", r), title: "Signal strength not reported", children: "—" });
  const o = /* @__PURE__ */ a(
    "span",
    {
      role: "img",
      "aria-label": `Wi-Fi ${n.label}`,
      title: n.label,
      className: _("inline-flex items-end gap-[2px] h-[18px]", n.color),
      children: hs.map((i, s) => /* @__PURE__ */ a("span", { className: _("w-[3px] rounded-[1px] bg-current", i, s >= n.bars && "opacity-25") }, s))
    }
  );
  return t ? /* @__PURE__ */ a("span", { className: _("inline-flex items-center gap-2", r), children: [
    o,
    /* @__PURE__ */ a("span", { className: "tabular-nums", children: n.raw })
  ] }) : /* @__PURE__ */ a("span", { className: r, children: o });
}, ms = [
  ["connection", "uptime", "Running for", "text"],
  ["connection", "wifi", "Wi‑Fi", "wifi"],
  ["bus", "link", "AC link", "text"],
  ["power", "supply", "Supply", "text"],
  ["connection", "ip", "IP address", "copy"],
  ["firmware", "slot", "Partition", "text"]
], ps = ({ field: e, kind: t, rssi: r }) => {
  const n = e?.value ?? null;
  if (n === null) return /* @__PURE__ */ a(he, { value: null });
  if (t === "copy") return /* @__PURE__ */ a(qi, { value: n, label: e?.label, mono: !0 });
  if (t === "wifi")
    return /* @__PURE__ */ a(Oa, { rssi: r, showDbm: !0 });
  const o = e?.tone === "fault" ? "fault" : e?.tone === "warn" ? "warn" : e?.ok ? "ok" : null;
  return /* @__PURE__ */ a("span", { className: "inline-flex items-center gap-2 min-w-0", children: [
    o && /* @__PURE__ */ a(st, { tone: o }),
    /* @__PURE__ */ a(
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
}, fs = ({ node: e }) => {
  const t = N((i) => i.hass), r = X(() => Jt(e, t), [e, t]), n = e.advanced_telemetry ?? {}, o = n.wifi_rssi ?? n.initial_rssi ?? null;
  return /* @__PURE__ */ a("dl", { className: "grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-3", children: ms.map(([i, s, l, c]) => /* @__PURE__ */ a("div", { className: "min-w-0", children: [
    /* @__PURE__ */ a("dt", { className: "text-xs text-ha-muted", children: l }),
    /* @__PURE__ */ a("dd", { className: "text-sm min-w-0", children: /* @__PURE__ */ a(ps, { field: r.find((d) => d.key === i)?.fields.find((d) => d.key === s), kind: c, rssi: o }) })
  ] }, `${i}.${s}`)) });
}, gs = ({
  items: e,
  label: t = "More actions",
  className: r
}) => {
  const [n, o] = L(!1), i = Y(null);
  return j(() => {
    if (!n) return;
    const s = (c) => {
      const d = c.composedPath();
      i.current && !d.includes(i.current) && o(!1);
    }, l = (c) => {
      c.key === "Escape" && o(!1);
    };
    return window.addEventListener("pointerdown", s, !0), window.addEventListener("keydown", l), () => {
      window.removeEventListener("pointerdown", s, !0), window.removeEventListener("keydown", l);
    };
  }, [n]), /* @__PURE__ */ a("div", { ref: i, className: _("relative", r), children: [
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        "aria-label": t,
        title: t,
        "aria-haspopup": "menu",
        "aria-expanded": n,
        onClick: (s) => {
          s.stopPropagation(), o((l) => !l);
        },
        className: "allow-offline h-9 w-9 rounded-full flex items-center justify-center text-ha-muted hover:bg-ha-card-subtle hover:text-ha-text transition-colors",
        children: /* @__PURE__ */ a(Li, { className: "h-5 w-5" })
      }
    ),
    n && /* @__PURE__ */ a(
      "div",
      {
        role: "menu",
        className: "absolute right-0 bottom-full mb-1 z-30 min-w-[220px] rounded-lg border border-ha-border bg-ha-card py-1 shadow-lg",
        children: e.map((s) => /* @__PURE__ */ a(P, { children: [
          s.separated && /* @__PURE__ */ a("div", { className: "my-1 h-px bg-ha-divider" }),
          /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              role: "menuitem",
              disabled: s.disabled,
              onClick: (l) => {
                l.stopPropagation(), o(!1), s.onSelect();
              },
              className: _(
                "allow-offline w-full flex items-center gap-3 px-3 py-2 text-sm text-left transition-colors",
                "hover:bg-ha-card-subtle disabled:opacity-40 disabled:pointer-events-none",
                s.destructive ? "text-fault" : "text-ha-text"
              ),
              children: [
                s.icon && /* @__PURE__ */ a(s.icon, { className: "h-5 w-5 shrink-0 text-ha-muted" }),
                /* @__PURE__ */ a("span", { children: s.label })
              ]
            }
          )
        ] }, s.key))
      }
    )
  ] });
}, Nr = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, Cr = ha, bs = (e, t) => (r) => {
  var n;
  if (t?.variants == null) return Cr(e, r?.class, r?.className);
  const { variants: o, defaultVariants: i } = t, s = Object.keys(o).map((d) => {
    const u = r?.[d], p = i?.[d];
    if (u === null) return null;
    const m = Nr(u) || Nr(p);
    return o[d][m];
  }), l = r && Object.entries(r).reduce((d, u) => {
    let [p, m] = u;
    return m === void 0 || (d[p] = m), d;
  }, {}), c = t == null || (n = t.compoundVariants) === null || n === void 0 ? void 0 : n.reduce((d, u) => {
    let { class: p, className: m, ...h } = u;
    return Object.entries(h).every((f) => {
      let [g, b] = f;
      return Array.isArray(b) ? b.includes({
        ...i,
        ...l
      }[g]) : {
        ...i,
        ...l
      }[g] === b;
    }) ? [
      ...d,
      p,
      m
    ] : d;
  }, []);
  return Cr(e, s, c, r?.class, r?.className);
}, vs = bs(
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
), H = re(
  ({
    className: e,
    variant: t,
    size: r,
    isLoading: n = !1,
    loadingText: o,
    leftIcon: i,
    rightIcon: s,
    children: l,
    disabled: c,
    ...d
  }, u) => /* @__PURE__ */ a(
    "button",
    {
      ref: u,
      disabled: c || n,
      "aria-busy": n,
      className: _(vs({ variant: t, size: r, className: e })),
      ...d,
      children: n ? /* @__PURE__ */ a(P, { children: [
        /* @__PURE__ */ a(Q, { className: "h-3.5 w-3.5 animate-spin shrink-0 mr-1.5" }),
        /* @__PURE__ */ a("span", { children: o || l })
      ] }) : /* @__PURE__ */ a(P, { children: [
        i && /* @__PURE__ */ a("span", { className: "mr-1.5 shrink-0 inline-flex items-center", children: i }),
        l,
        s && /* @__PURE__ */ a("span", { className: "ml-1.5 shrink-0 inline-flex items-center", children: s })
      ] })
    }
  )
);
H.displayName = "Button";
function ct(e) {
  return N(
    (t) => e ? t.catalog?.brands.find((r) => r.key === e) : void 0
  );
}
function Ea(e) {
  const t = N((o) => o.setActiveModal), r = e.is_online !== !1, n = De(e);
  return X(
    () => [
      {
        key: "change_ac",
        label: "Change AC brand",
        icon: Ri,
        onSelect: () => t("change_ac", e),
        disabled: !r || n
      },
      {
        key: "version_history",
        label: "Version history",
        icon: Na,
        onSelect: () => t("version_history", e),
        disabled: !e.brand
      },
      {
        key: "changelog",
        label: "What's new",
        icon: Zt,
        onSelect: () => t("changelog", e, e.update?.to_version ?? e.installed_version ?? void 0),
        disabled: !e.brand
      },
      {
        key: "restart",
        label: "Restart adapter",
        icon: Yt,
        onSelect: () => t("restart", e),
        disabled: !r || n,
        separated: !0
      },
      {
        key: "settings",
        label: "Settings & notes",
        icon: Ca,
        onSelect: () => t("settings", e)
      }
    ],
    [e, r, n, t]
  );
}
const Lr = {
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
}, Ze = /(?:\u001b\[|(?<=\s|^|\(|\[)\[)(\d{1,2}(?:;\d{1,2})*)m/g;
function Ar(e) {
  return e ? e.replace(Ze, "") : "";
}
function ws(e, t = "text-ha-text") {
  if (!e) return [];
  if (!e.includes("m") || !/\[\d/.test(e))
    return [{ text: e, className: t }];
  const r = [];
  let n = t, o = !1, i = 0;
  Ze.lastIndex = 0;
  let s;
  for (; (s = Ze.exec(e)) !== null; ) {
    const l = e.slice(i, s.index);
    l.length > 0 && r.push({
      text: l,
      className: n + (o ? " font-bold" : "")
    });
    const d = s[1].split(";").map((u) => parseInt(u, 10));
    for (const u of d)
      u === 0 ? (n = t, o = !1) : u === 1 ? o = !0 : u === 2 ? n = "text-ha-muted" : Lr[u] && (n = Lr[u]);
    i = Ze.lastIndex;
  }
  return i < e.length && r.push({
    text: e.slice(i),
    className: n + (o ? " font-bold" : "")
  }), r.length > 0 ? r : [{ text: e, className: t }];
}
function xs(e = /* @__PURE__ */ new Date()) {
  const t = (r, n = 2) => String(r).padStart(n, "0");
  return `${t(e.getHours())}:${t(e.getMinutes())}:${t(e.getSeconds())}.${t(e.getMilliseconds(), 3)}`;
}
function _s(e, t) {
  const r = N((D) => D.subscribeTerminal), n = N((D) => D.sendTerminalData), [o, i] = L([]), s = Y(0), l = (D) => ({ ...D, id: s.current++ }), [c, d] = L("connecting"), [u, p] = L(""), [m, h] = L(!1), [f, g] = L(!1), [b, v] = L(""), [w, x] = L([]), [C, T] = L(-1), [y, $] = L(!1), E = e?.entry_id;
  j(() => {
    if (!E) return;
    i([]), d("connecting"), p(""), h(!1);
    let D, S = !0;
    return r(
      E,
      (I) => {
        S && i((W) => [...W.slice(-499), l(I)]);
      },
      (I) => {
        S && i(I.map(l));
      },
      (I, W) => {
        S && (d(I), W && p(W));
      }
    ).then((I) => {
      S ? D = I : I();
    }), () => {
      S = !1, D && D();
    };
  }, [t, E, r]);
  const q = K(() => {
    i([]);
  }, []), A = K(
    (D, S = !1) => {
      if (D.length === 0) return;
      const I = D.map((W) => {
        const J = Ar(W.text);
        return S ? `[${W.timestamp}] ${J}` : J;
      }).join(`
`);
      navigator.clipboard.writeText(I), g(!0), setTimeout(() => g(!1), 2e3);
    },
    []
  ), O = K(() => {
    if (o.length === 0) return;
    const S = o.map(
      (we) => `[${we.timestamp}] ${Ar(we.text)}`
    ).join(`
`), I = new Blob([S], { type: "text/plain;charset=utf-8" }), W = URL.createObjectURL(I), J = document.createElement("a");
    J.href = W;
    const ve = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-").slice(0, 19), ut = e?.clean_mac || e?.name || "openhvac";
    J.download = `diag_${ut}_${ve}.log`, document.body.appendChild(J), J.click(), document.body.removeChild(J), URL.revokeObjectURL(W);
  }, [o, e]), k = K(
    async (D) => {
      const S = (D ?? b).trim();
      if (!(!S || !e || y)) {
        $(!0);
        try {
          const I = xs();
          i((W) => [
            ...W.slice(-499),
            l({ timestamp: I, text: `> ${S}`, level: "tx" })
          ]), x((W) => [...W.slice(-49), S]), T(-1), await n(e.entry_id, S), D || v("");
        } finally {
          $(!1);
        }
      }
    },
    [b, e, y, n]
  ), V = K(
    (D) => {
      if (D.key === "ArrowUp") {
        if (D.preventDefault(), w.length === 0) return;
        const S = C === -1 ? w.length - 1 : Math.max(0, C - 1);
        T(S), v(w[S]);
      } else if (D.key === "ArrowDown") {
        if (D.preventDefault(), C === -1) return;
        const S = C + 1;
        S >= w.length ? (T(-1), v("")) : (T(S), v(w[S]));
      }
    },
    [w, C]
  );
  return {
    lines: o,
    connectionState: c,
    statusDetail: u,
    isPaused: m,
    setIsPaused: h,
    copied: f,
    commandInput: b,
    setCommandInput: v,
    isSending: y,
    handleClear: q,
    handleCopyLogs: A,
    handleExportLogs: O,
    handleSendCommand: k,
    handleInputKeyDown: V
  };
}
function ys(e) {
  const [t, r] = L(""), [n, o] = L("all"), i = X(() => {
    let l = e;
    if (n === "errors" ? l = l.filter(
      (c) => c.level === "error" || c.level === "warn" || c.text.includes("[E]") || c.text.includes("[W]") || c.text.includes("ERROR") || c.text.includes("TIMEOUT")
    ) : n === "bus" ? l = l.filter(
      (c) => c.level === "tx" || c.level === "rx" || c.text.includes("TX ->") || c.text.includes("RX <-") || c.text.includes("CN105") || c.text.includes("UART")
    ) : n === "system" && (l = l.filter(
      (c) => c.level === "system" || c.text.includes("SYS-HEALTH") || c.text.includes("OPENHVAC:BOOT") || c.text.includes("Uptime") || c.text.includes("Heap") || c.text.includes("Rail") || c.text.includes("Reset Reason")
    )), t.trim()) {
      const c = t.toLowerCase().trim();
      l = l.filter((d) => d.text.toLowerCase().includes(c));
    }
    return l;
  }, [e, n, t]);
  return {
    searchQuery: t,
    setSearchQuery: r,
    activeFilter: n,
    setActiveFilter: o,
    filteredLines: i,
    resetFilters: () => {
      r(""), o("all");
    }
  };
}
function ks({
  dependency: e,
  isPaused: t = !1,
  initialAutoScroll: r = !0
}) {
  const [n, o] = L(r), i = Y(null), s = Y(null), l = K(() => {
    const m = i.current;
    m && (m.scrollTop = m.scrollHeight, requestAnimationFrame(() => {
      i.current && (i.current.scrollTop = i.current.scrollHeight);
    }));
  }, []);
  j(() => {
    n && !t && l();
  }, [e, n, t, l]);
  const c = K((m) => {
    const h = i.current;
    if (h) {
      if (m.deltaY < 0)
        o(!1);
      else if (m.deltaY > 0) {
        const { scrollTop: f, scrollHeight: g, clientHeight: b } = h;
        g - Math.ceil(f) - b <= 25 && o(!0);
      }
    }
  }, []), d = K((m) => {
    m.touches.length > 0 && (s.current = m.touches[0].clientY);
  }, []), u = K((m) => {
    const h = i.current;
    if (!h || s.current === null || m.touches.length === 0) return;
    const f = m.touches[0].clientY, g = s.current - f;
    if (g < -10)
      o(!1);
    else if (g > 10) {
      const { scrollTop: b, scrollHeight: v, clientHeight: w } = h;
      v - Math.ceil(b) - w <= 25 && o(!0);
    }
  }, []), p = K(() => {
    o((m) => {
      const h = !m;
      return h && l(), h;
    });
  }, [l]);
  return {
    scrollContainerRef: i,
    autoScroll: n,
    setAutoScroll: o,
    scrollToBottom: l,
    handleWheel: c,
    handleTouchStart: d,
    handleTouchMove: u,
    toggleAutoScroll: p
  };
}
const Ns = ({
  connectionState: e,
  statusDetail: t,
  isPaused: r,
  onTogglePause: n,
  autoScroll: o,
  onToggleAutoScroll: i,
  wrapLines: s,
  onToggleWrap: l,
  showHaTimestamp: c,
  onToggleHaTimestamp: d,
  copied: u,
  onCopyLogs: p,
  hasLines: m,
  onExportLogs: h,
  onClear: f
}) => /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center gap-1 sm:gap-1.5", children: [
  /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-mono border border-ha-border bg-ha-card-subtle", children: [
    e === "connected" && /* @__PURE__ */ a(P, { children: [
      /* @__PURE__ */ a("span", { className: "relative flex h-2 w-2", children: [
        /* @__PURE__ */ a("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-ok opacity-75" }),
        /* @__PURE__ */ a("span", { className: "relative inline-flex rounded-full h-2 w-2 bg-ok" })
      ] }),
      /* @__PURE__ */ a("span", { className: "text-ok text-xs sm:text-xs", children: "Online" })
    ] }),
    (e === "connecting" || e === "reconnecting") && /* @__PURE__ */ a(P, { children: [
      /* @__PURE__ */ a(Q, { className: "h-3 w-3 animate-spin text-warn" }),
      /* @__PURE__ */ a("span", { className: "text-warn capitalize text-xs sm:text-xs", children: [
        e,
        "..."
      ] })
    ] }),
    e === "disconnected" && /* @__PURE__ */ a(P, { children: [
      /* @__PURE__ */ a(wr, { className: "h-2 w-2 text-ha-muted" }),
      /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs sm:text-xs", children: "Disconnected" })
    ] }),
    e === "error" && /* @__PURE__ */ a(P, { children: [
      /* @__PURE__ */ a(wr, { className: "h-2 w-2 text-fault" }),
      /* @__PURE__ */ a("span", { className: "text-fault text-xs sm:text-xs", title: t, children: "Error" })
    ] })
  ] }),
  /* @__PURE__ */ a(
    H,
    {
      variant: "outline",
      size: "sm",
      onClick: i,
      className: _(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border flex items-center gap-1 transition-colors",
        o ? "bg-info/15 text-info border-info/40 shadow-xs" : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-card-subtle hover:text-ha-text"
      ),
      title: o ? "Following newest lines (click to lock position)" : "Follow OFF (click to auto-scroll to newest lines)",
      children: [
        /* @__PURE__ */ a(_a, { className: _("h-3.5 w-3.5", o && "animate-pulse") }),
        /* @__PURE__ */ a("span", { className: "hidden sm:inline font-medium", children: o ? "Follow ON" : "Follow OFF" })
      ]
    }
  ),
  /* @__PURE__ */ a(
    H,
    {
      variant: "outline",
      size: "sm",
      onClick: n,
      className: _(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1",
        r ? "bg-warn/15 text-warn border-warn/30" : "bg-ha-card text-ha-text hover:bg-ha-card-subtle"
      ),
      title: r ? "Resume stream" : "Freeze stream for inspection",
      children: [
        r ? /* @__PURE__ */ a(Si, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ a(Ai, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { className: "hidden md:inline", children: r ? "Resume" : "Pause" })
      ]
    }
  ),
  /* @__PURE__ */ a(
    H,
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
        /* @__PURE__ */ a(Oi, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { className: "hidden md:inline", children: s ? "Wrap ON" : "No Wrap" })
      ]
    }
  ),
  /* @__PURE__ */ a(
    H,
    {
      variant: "outline",
      size: "sm",
      onClick: d,
      className: _(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1",
        c ? "bg-ha-card-subtle text-info border-info/30" : "bg-ha-card text-ha-muted hover:bg-ha-card-subtle hover:text-ha-text"
      ),
      title: "Toggle Home Assistant arrival timestamps",
      children: [
        /* @__PURE__ */ a(ya, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { className: "hidden lg:inline", children: c ? "HA Time ON" : "HA Time OFF" })
      ]
    }
  ),
  /* @__PURE__ */ a(
    H,
    {
      variant: "outline",
      size: "sm",
      onClick: p,
      disabled: !m,
      className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1",
      title: "Copy clean logs (ANSI escape codes stripped)",
      children: u ? /* @__PURE__ */ a(P, { children: [
        /* @__PURE__ */ a(be, { className: "h-3.5 w-3.5 text-ok" }),
        /* @__PURE__ */ a("span", { className: "text-ok hidden sm:inline", children: "Copied" })
      ] }) : /* @__PURE__ */ a(P, { children: [
        /* @__PURE__ */ a(Wt, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: "Copy" })
      ] })
    }
  ),
  /* @__PURE__ */ a(
    H,
    {
      variant: "outline",
      size: "sm",
      onClick: h,
      disabled: !m,
      className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1",
      title: "Download full log session file",
      children: [
        /* @__PURE__ */ a(Ci, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { className: "hidden md:inline", children: "Export" })
      ]
    }
  ),
  /* @__PURE__ */ a(
    H,
    {
      variant: "outline",
      size: "sm",
      onClick: f,
      disabled: !m,
      className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1",
      title: "Clear terminal buffer",
      children: [
        /* @__PURE__ */ a(Di, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: "Clear" })
      ]
    }
  )
] }), Cs = ({
  totalCount: e,
  activeFilter: t,
  onFilterChange: r,
  searchQuery: n,
  onSearchChange: o
}) => /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center justify-between gap-2 px-1", children: [
  /* @__PURE__ */ a("div", { className: "flex items-center gap-1 text-xs", children: [
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        onClick: () => r("all"),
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
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        onClick: () => r("errors"),
        className: _(
          "px-2 py-0.5 rounded text-xs font-medium transition-colors",
          t === "errors" ? "bg-fault/20 text-fault border border-fault/40" : "bg-ha-card-subtle text-ha-muted hover:text-fault hover:bg-ha-border"
        ),
        children: "Errors"
      }
    ),
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        onClick: () => r("bus"),
        className: _(
          "px-2 py-0.5 rounded text-xs font-medium transition-colors",
          t === "bus" ? "bg-info/20 text-info border border-info/40" : "bg-ha-card-subtle text-ha-muted hover:text-info hover:bg-ha-border"
        ),
        children: "HVAC Bus"
      }
    ),
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        onClick: () => r("system"),
        className: _(
          "px-2 py-0.5 rounded text-xs font-medium transition-colors",
          t === "system" ? "bg-info/20 text-info border border-info/40" : "bg-ha-card-subtle text-ha-muted hover:text-info hover:bg-ha-border"
        ),
        children: "System"
      }
    )
  ] }),
  /* @__PURE__ */ a("div", { className: "relative min-w-[140px] sm:min-w-[200px]", children: [
    /* @__PURE__ */ a(qt, { className: "absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-ha-muted pointer-events-none" }),
    /* @__PURE__ */ a(
      "input",
      {
        type: "text",
        value: n,
        onChange: (i) => o(i.target.value),
        placeholder: "Search stream...",
        className: "w-full pl-7 pr-6 py-1 bg-ha-card-subtle border border-ha-border rounded text-xs font-terminal text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-ha-primary"
      }
    ),
    n && /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        onClick: () => o(""),
        className: "absolute right-1.5 top-1/2 -translate-y-1/2 text-ha-muted hover:text-ha-text",
        children: /* @__PURE__ */ a(it, { className: "h-3 w-3" })
      }
    )
  ] })
] }), za = We.memo(
  ({ line: e, wrapLines: t, showHaTimestamp: r }) => {
    let n = "text-ha-text";
    e.level === "rx" ? n = "text-ok" : e.level === "tx" ? n = "text-info" : e.level === "error" ? n = "text-fault font-semibold" : e.level === "warn" ? n = "text-warn" : e.level === "system" && (n = "text-info");
    const o = ws(e.text, n);
    return /* @__PURE__ */ a(
      "div",
      {
        className: _(
          "flex items-start gap-2 hover:bg-ha-card-subtle rounded px-1 group",
          // Wrapped rows reflow on every resize, so off-screen ones skip layout/paint. Not for unwrapped
          // rows: paint containment would clip long lines to the row box and kill horizontal scrolling.
          t ? "whitespace-pre-wrap break-words [content-visibility:auto] [contain-intrinsic-size:auto_15px]" : "whitespace-pre"
        ),
        children: [
          r && /* @__PURE__ */ a("span", { className: "text-ha-muted/50 select-none shrink-0 font-terminal text-xs leading-tight pt-0.5", children: e.timestamp }),
          /* @__PURE__ */ a("div", { className: "flex-1 font-terminal text-[11.5px] sm:text-[12px] leading-tight tracking-tight", children: o.map((i, s) => /* @__PURE__ */ a("span", { className: i.className, children: i.text }, s)) })
        ]
      }
    );
  }
);
za.displayName = "TerminalLineRow";
const Ls = ({
  scrollRef: e,
  onWheel: t,
  onTouchStart: r,
  onTouchMove: n,
  lines: o,
  connectionState: i,
  host: s,
  port: l = 8888,
  fill: c = !1,
  wrapLines: d,
  showHaTimestamp: u,
  hasFilterActive: p,
  onResetFilters: m
}) => /* @__PURE__ */ a(
  "div",
  {
    ref: e,
    onWheel: t,
    onTouchStart: r,
    onTouchMove: n,
    className: _(
      "flex-1 min-w-0 max-w-full overflow-auto overscroll-contain rounded-lg p-2.5 sm:p-3 font-terminal text-xs select-text shadow-2xl border border-ha-border/80",
      "bg-[#070a11] text-slate-100",
      c ? "min-h-0 h-full" : "min-h-[260px] sm:min-h-[360px] max-h-[50vh] sm:max-h-[56vh]"
    ),
    children: o.length === 0 ? /* @__PURE__ */ a("div", { className: "h-full flex flex-col items-center justify-center text-ha-muted py-12 sm:py-16", children: i === "connecting" ? /* @__PURE__ */ a(P, { children: [
      /* @__PURE__ */ a(Q, { className: "h-6 w-6 animate-spin text-warn mb-2" }),
      /* @__PURE__ */ a("p", { className: "font-terminal text-xs", children: [
        "Connecting to ",
        s,
        ":",
        l,
        "..."
      ] }),
      /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted/70 mt-1", children: "Opening raw TCP diagnostic stream socket on demand" })
    ] }) : p ? /* @__PURE__ */ a(P, { children: [
      /* @__PURE__ */ a(qt, { className: "h-7 w-7 text-ha-muted/60 mb-2" }),
      /* @__PURE__ */ a("p", { className: "font-terminal text-xs", children: "No matching log lines found" }),
      /* @__PURE__ */ a(
        "button",
        {
          type: "button",
          onClick: m,
          className: "mt-2 text-xs text-info hover:underline",
          children: "Reset filters"
        }
      )
    ] }) : /* @__PURE__ */ a(P, { children: [
      /* @__PURE__ */ a(La, { className: "h-8 w-8 text-ha-muted/70 mb-2" }),
      /* @__PURE__ */ a("p", { className: "font-terminal text-xs", children: "Stream connected. Awaiting HVAC frames or telemetry..." })
    ] }) }) : (
      // Unwrapped lines make the list as wide as the longest one, so the screen scrolls horizontally
      // (touch, trackpad or shift+wheel) instead of cutting long frames off.
      /* @__PURE__ */ a("div", { className: _("space-y-0.5", !d && "w-max min-w-full"), children: o.map((h, f) => /* @__PURE__ */ a(
        za,
        {
          line: h,
          wrapLines: d,
          showHaTimestamp: u
        },
        h.id ?? f
      )) })
    )
  }
), As = ({
  filteredCount: e,
  totalCount: t,
  isPaused: r,
  autoScroll: n,
  onToggleAutoScroll: o,
  port: i = 8888
}) => /* @__PURE__ */ a("div", { className: "flex items-center justify-between px-1 text-xs font-terminal text-ha-muted/80", children: [
  /* @__PURE__ */ a("div", { className: "flex items-center gap-3", children: [
    /* @__PURE__ */ a("span", { children: [
      "Lines:",
      " ",
      /* @__PURE__ */ a("strong", { className: "text-ha-text font-medium", children: e }),
      e !== t && /* @__PURE__ */ a("span", { className: "text-ha-muted/60", children: [
        " (of ",
        t,
        ")"
      ] })
    ] }),
    r && /* @__PURE__ */ a("span", { className: "text-warn font-medium animate-pulse", children: "[PAUSED]" })
  ] }),
  /* @__PURE__ */ a("div", { className: "flex items-center gap-3", children: [
    /* @__PURE__ */ a("span", { children: [
      "TCP ",
      i
    ] }),
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        onClick: o,
        className: _(
          "hover:underline flex items-center gap-1",
          n ? "text-info" : "text-ha-muted"
        ),
        children: [
          /* @__PURE__ */ a(_a, { className: "h-3 w-3" }),
          /* @__PURE__ */ a("span", { children: n ? "Follow ON" : "Follow OFF" })
        ]
      }
    )
  ] })
] }), Ss = ({
  commandInput: e,
  onCommandInputChange: t,
  onKeyDown: r,
  onSendCommand: n,
  isConnected: o,
  isSending: i
}) => /* @__PURE__ */ a("div", { className: "w-full space-y-2", children: [
  /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs", children: [
    /* @__PURE__ */ a("span", { className: "text-ha-muted select-none text-xs sm:text-xs", children: "Quick commands:" }),
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        onClick: () => n("status"),
        className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/60 text-ha-text border border-ha-border font-terminal text-xs transition-colors",
        children: "status"
      }
    ),
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        onClick: () => n("info"),
        className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/60 text-ha-text border border-ha-border font-terminal text-xs transition-colors",
        children: "info"
      }
    ),
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        onClick: () => n("reboot"),
        className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/60 text-ha-text border border-ha-border font-terminal text-xs transition-colors",
        children: "reboot"
      }
    ),
    /* @__PURE__ */ a("span", { className: "text-ha-muted/60 text-xs hidden md:inline ml-auto", children: "Tip: Use ↑ / ↓ arrow keys in input for command history" })
  ] }),
  /* @__PURE__ */ a(
    "form",
    {
      onSubmit: (s) => {
        s.preventDefault(), n();
      },
      className: "flex items-center gap-2",
      children: [
        /* @__PURE__ */ a("div", { className: "relative flex-1 min-w-0", children: [
          /* @__PURE__ */ a("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-ok font-terminal text-sm select-none", children: ">" }),
          /* @__PURE__ */ a(
            "input",
            {
              type: "text",
              value: e,
              onChange: (s) => t(s.target.value),
              onKeyDown: r,
              placeholder: "Type command (e.g. status) and press Enter...",
              disabled: !o || i,
              className: "w-full pl-7 pr-3 py-2 bg-ha-bg border border-ha-border rounded-lg text-xs font-terminal text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-ha-primary focus:ring-1 focus:ring-ha-primary/30 disabled:opacity-50"
            }
          )
        ] }),
        /* @__PURE__ */ a(
          H,
          {
            type: "submit",
            size: "sm",
            disabled: !o || !e.trim() || i,
            className: "h-9 px-3 sm:px-4 bg-ok hover:bg-ok text-white text-xs font-medium rounded-lg shrink-0 flex items-center gap-1.5",
            children: [
              i ? /* @__PURE__ */ a(Q, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ a(Ti, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: "Send" })
            ]
          }
        )
      ]
    }
  )
] }), Hs = ({
  node: e,
  fill: t = !1,
  className: r
}) => {
  const n = _s(e, !0), { searchQuery: o, setSearchQuery: i, activeFilter: s, setActiveFilter: l, filteredLines: c, resetFilters: d } = ys(n.lines), [u, p] = L(!1), [m, h] = L(!1), f = ks({
    dependency: c.length,
    isPaused: n.isPaused,
    initialAutoScroll: !0
  });
  return /* @__PURE__ */ a("div", { className: _("flex flex-col gap-2 min-h-0 min-w-0", t && "h-full", r), children: [
    /* @__PURE__ */ a(
      Ns,
      {
        connectionState: n.connectionState,
        statusDetail: n.statusDetail,
        isPaused: n.isPaused,
        onTogglePause: () => n.setIsPaused((g) => !g),
        autoScroll: f.autoScroll,
        onToggleAutoScroll: f.toggleAutoScroll,
        wrapLines: u,
        onToggleWrap: () => p((g) => !g),
        showHaTimestamp: m,
        onToggleHaTimestamp: () => h((g) => !g),
        copied: n.copied,
        onCopyLogs: () => n.handleCopyLogs(c, m),
        hasLines: c.length > 0,
        onExportLogs: n.handleExportLogs,
        onClear: n.handleClear
      }
    ),
    /* @__PURE__ */ a(
      Cs,
      {
        totalCount: n.lines.length,
        activeFilter: s,
        onFilterChange: l,
        searchQuery: o,
        onSearchChange: i
      }
    ),
    /* @__PURE__ */ a("div", { className: _("flex flex-col", t ? "flex-1 min-h-0" : "flex-1"), children: /* @__PURE__ */ a(
      Ls,
      {
        scrollRef: f.scrollContainerRef,
        onWheel: f.handleWheel,
        onTouchStart: f.handleTouchStart,
        onTouchMove: f.handleTouchMove,
        lines: c,
        connectionState: n.connectionState,
        host: e.host,
        port: e.diag_port,
        fill: t,
        wrapLines: u,
        showHaTimestamp: m,
        hasFilterActive: o !== "" || s !== "all",
        onResetFilters: d
      }
    ) }),
    /* @__PURE__ */ a(
      As,
      {
        filteredCount: c.length,
        totalCount: n.lines.length,
        isPaused: n.isPaused,
        autoScroll: f.autoScroll,
        onToggleAutoScroll: f.toggleAutoScroll,
        port: e.diag_port
      }
    ),
    /* @__PURE__ */ a(
      Ss,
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
}, Ia = ({
  open: e,
  onClose: t,
  title: r,
  description: n,
  icon: o,
  iconContainerClass: i = "bg-warn/10 text-warn border border-warn/20",
  confirmLabel: s,
  confirmingLabel: l,
  confirmedLabel: c,
  confirmButtonClass: d = "bg-warn hover:bg-warn/90 text-primary-foreground",
  onConfirm: u
}) => {
  const [p, m] = L(!1), [h, f] = L(!1), g = () => {
    p || (f(!1), t());
  };
  return /* @__PURE__ */ a(
    le,
    {
      open: e,
      onOpenChange: g,
      size: "sm",
      icon: o,
      iconClassName: i,
      title: r,
      subtitle: n,
      footer: /* @__PURE__ */ a("div", { className: "flex items-center justify-end gap-2 w-full", children: [
        /* @__PURE__ */ a(
          H,
          {
            variant: "outline",
            size: "sm",
            disabled: p,
            onClick: g,
            className: "text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ a(
          H,
          {
            size: "sm",
            disabled: p || h,
            onClick: async () => {
              m(!0);
              try {
                await u(), f(!0), setTimeout(() => {
                  g();
                }, 1200);
              } finally {
                m(!1);
              }
            },
            className: `text-xs font-medium flex items-center gap-1.5 transition-colors ${d}`,
            children: [
              p ? /* @__PURE__ */ a(Q, { className: "h-3.5 w-3.5 animate-spin" }) : h ? /* @__PURE__ */ a(be, { className: "h-3.5 w-3.5 text-ok" }) : null,
              /* @__PURE__ */ a("span", { children: h ? c : p ? l : s })
            ]
          }
        )
      ] })
    }
  );
}, Ms = ({ node: e, onClose: t }) => {
  const r = N((n) => n.restartNode);
  return /* @__PURE__ */ a(
    Ia,
    {
      open: !0,
      onClose: t,
      icon: /* @__PURE__ */ a(Yt, { className: "h-5 w-5" }),
      iconContainerClass: "bg-warn/10 text-warn border border-warn/20",
      title: `Restart ${e.name}?`,
      description: "The adapter restarts and reconnects in about 5 seconds. Your AC keeps running; control pauses briefly.",
      confirmLabel: "Restart",
      confirmingLabel: "Restarting…",
      confirmedLabel: "Restart sent",
      confirmButtonClass: "bg-warn hover:bg-warn/90 text-primary-foreground",
      onConfirm: async () => {
        await r(e.entry_id);
      }
    }
  );
}, Vs = ({ node: e, onClose: t }) => {
  const r = N((i) => i.rollbackNode), n = e.previous_firmware, o = n ? ls(n) : null;
  return /* @__PURE__ */ a(
    Ia,
    {
      open: !0,
      onClose: t,
      icon: /* @__PURE__ */ a(Se, { className: "h-5 w-5" }),
      iconContainerClass: "bg-fault/10 text-fault border border-fault/20",
      title: "Go back to the previous firmware?",
      description: /* @__PURE__ */ a(P, { children: [
        "The adapter will switch to ",
        Qt(n) ?? "the firmware in its other slot",
        " and restart. Use this if the last update or brand change stopped your AC from responding.",
        o && /* @__PURE__ */ a("span", { className: "block mt-2 font-medium text-warn", children: o })
      ] }),
      confirmLabel: "Go back",
      confirmingLabel: "Switching…",
      confirmedLabel: "Switched",
      confirmButtonClass: "bg-fault hover:bg-fault/90 text-primary-foreground",
      onConfirm: async () => {
        await r(e.entry_id);
      }
    }
  );
}, dt = re(
  ({
    checked: e = !1,
    onCheckedChange: t,
    disabled: r = !1,
    id: n,
    size: o = "default",
    activeColorClass: i = "bg-ha-primary border-ha-primary",
    className: s,
    "aria-label": l
  }, c) => {
    const d = () => {
      r || t?.(!e);
    }, u = (m) => {
      r || (m.key === " " || m.key === "Enter") && (m.preventDefault(), t?.(!e));
    }, p = o === "sm";
    return /* @__PURE__ */ a(
      "button",
      {
        ref: c,
        type: "button",
        id: n,
        role: "switch",
        "aria-checked": e,
        "aria-disabled": r,
        "aria-label": l,
        disabled: r,
        onClick: d,
        onKeyDown: u,
        className: _(
          "peer relative inline-flex shrink-0 cursor-pointer items-center rounded-full border transition-colors select-none",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-ha-primary focus-visible:ring-offset-1 focus-visible:ring-offset-ha-card",
          p ? "h-4 w-7 border-transparent" : "h-5 w-9 border-transparent",
          e ? i : "bg-ha-card-subtle border-ha-border hover:border-ha-border/80",
          r && "cursor-not-allowed opacity-50",
          s
        ),
        children: /* @__PURE__ */ a(
          "span",
          {
            className: _(
              "pointer-events-none block rounded-full bg-white shadow-sm ring-0 transition-transform duration-150 ease-in-out",
              p ? _("h-3 w-3", e ? "translate-x-3.5" : "translate-x-0.5") : _("h-4 w-4", e ? "translate-x-[18px]" : "translate-x-0.5")
            )
          }
        )
      }
    );
  }
);
dt.displayName = "Switch";
const Ts = ({
  indoorModel: e,
  setIndoorModel: t,
  outdoorModel: r,
  setOutdoorModel: n,
  locationTag: o,
  setLocationTag: i,
  customNotes: s,
  setCustomNotes: l,
  rows: c = 3
}) => /* @__PURE__ */ a("div", { className: "space-y-3", children: [
  /* @__PURE__ */ a("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3", children: [
    /* @__PURE__ */ a("div", { className: "space-y-1", children: [
      /* @__PURE__ */ a("label", { className: "text-xs font-medium text-ha-muted block", children: "Indoor Unit Model" }),
      /* @__PURE__ */ a(
        "input",
        {
          type: "text",
          value: e,
          onChange: (d) => t(d.target.value),
          placeholder: "e.g. MSZ-AP25VGK",
          className: "w-full px-2.5 py-1.5 rounded-lg bg-ha-bg border border-ha-border text-ha-text text-xs focus:outline-none focus:border-ha-primary transition-colors"
        }
      )
    ] }),
    /* @__PURE__ */ a("div", { className: "space-y-1", children: [
      /* @__PURE__ */ a("label", { className: "text-xs font-medium text-ha-muted block", children: "Outdoor Condenser Model" }),
      /* @__PURE__ */ a(
        "input",
        {
          type: "text",
          value: r,
          onChange: (d) => n(d.target.value),
          placeholder: "e.g. MUZ-AP25VG",
          className: "w-full px-2.5 py-1.5 rounded-lg bg-ha-bg border border-ha-border text-ha-text text-xs focus:outline-none focus:border-ha-primary transition-colors"
        }
      )
    ] }),
    /* @__PURE__ */ a("div", { className: "space-y-1", children: [
      /* @__PURE__ */ a("label", { className: "text-xs font-medium text-ha-muted block", children: "Location / Breaker Tag" }),
      /* @__PURE__ */ a(
        "input",
        {
          type: "text",
          value: o,
          onChange: (d) => i(d.target.value),
          placeholder: "e.g. Server Room / Circuit 14",
          className: "w-full px-2.5 py-1.5 rounded-lg bg-ha-bg border border-ha-border text-ha-text text-xs focus:outline-none focus:border-ha-primary transition-colors"
        }
      )
    ] })
  ] }),
  /* @__PURE__ */ a("div", { className: "space-y-1", children: [
    /* @__PURE__ */ a("label", { className: "text-xs font-medium text-ha-muted block", children: "Technician Field & Maintenance Notes" }),
    /* @__PURE__ */ a(
      "textarea",
      {
        value: s,
        onChange: (d) => l(d.target.value),
        placeholder: "Record installation dates, refrigerant line checks, wiring revisions, or maintenance logs...",
        rows: c,
        className: "w-full px-2.5 py-2 rounded-lg bg-ha-bg border border-ha-border text-ha-text text-xs focus:outline-none focus:border-ha-primary transition-colors"
      }
    )
  ] })
] });
function $s(e) {
  const t = N((v) => v.saveNodeMetadata), [r, n] = L(""), [o, i] = L(""), [s, l] = L(""), [c, d] = L(""), [u, p] = L(!1), [m, h] = L(!1), [f, g] = L(null);
  j(() => {
    e && (n(e.indoor_model || ""), i(e.outdoor_model || ""), l(e.location_tag || ""), d(e.custom_notes || ""), h(!1), g(null));
  }, [e]);
  const b = K(async () => {
    if (!e) return !1;
    p(!0), h(!1), g(null);
    try {
      const v = await t(e.entry_id, {
        indoor_model: r.trim(),
        outdoor_model: o.trim(),
        location_tag: s.trim(),
        custom_notes: c.trim()
      });
      return v && (h(!0), setTimeout(() => h(!1), 2500)), v;
    } catch (v) {
      return g(Mt(v, "Failed to save field notes.")), !1;
    } finally {
      p(!1);
    }
  }, [e, r, o, s, c, t]);
  return {
    indoorModel: r,
    setIndoorModel: n,
    outdoorModel: o,
    setOutdoorModel: i,
    locationTag: s,
    setLocationTag: l,
    customNotes: c,
    setCustomNotes: d,
    isSaving: u,
    saveSuccess: m,
    errorMessage: f,
    saveMetadata: b
  };
}
const Ba = ({ node: e, onSaved: t, onCancel: r }) => {
  const n = N(
    (y) => e ? !!y.isTogglingVerboseDebug[e.entry_id] : !1
  ), o = N((y) => y.setVerboseDebug), {
    indoorModel: i,
    setIndoorModel: s,
    outdoorModel: l,
    setOutdoorModel: c,
    locationTag: d,
    setLocationTag: u,
    customNotes: p,
    setCustomNotes: m,
    saveMetadata: h
  } = $s(e), [f, g] = L(!1), [b, v] = L(!1), [w, x] = L(null);
  j(() => {
    x(null), v(!1);
  }, [e.entry_id]);
  const C = async (y) => {
    if (e.is_online)
      try {
        await o(e.entry_id, y);
      } catch ($) {
        x(Mt($, "Failed to toggle debug logging."));
      }
  }, T = async () => {
    g(!0), x(null), v(!1);
    try {
      await h() ? (v(!0), setTimeout(() => {
        v(!1), t?.();
      }, 1200)) : x("Failed to save configuration to Home Assistant backend.");
    } catch (y) {
      x(Mt(y, "An unexpected error occurred while saving."));
    } finally {
      g(!1);
    }
  };
  return /* @__PURE__ */ a("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ a("div", { className: "space-y-6 py-2 select-text", children: [
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("div", { className: "flex items-center gap-2 pb-2 border-b border-ha-border", children: [
          /* @__PURE__ */ a(xi, { className: "h-4 w-4 text-info" }),
          /* @__PURE__ */ a("h3", { className: "text-xs font-semibold text-ha-text uppercase tracking-wider", children: "Protocol Diagnostics" })
        ] }),
        /* @__PURE__ */ a(
          Yi,
          {
            icon: /* @__PURE__ */ a(Ni, { className: "h-4 w-4 text-warn" }),
            title: "Verbose Protocol Debugging",
            description: "Stream raw UART packet frames, byte dumps, and internal state transitions over TCP port 8888. Automatically reverts to OFF when panel closes.",
            noBorder: !0,
            badge: e.is_verbose_debug ? /* @__PURE__ */ a("span", { className: "text-xs uppercase font-mono px-1.5 py-0.5 rounded bg-warn/20 text-warn border border-warn/40 flex items-center gap-1", children: [
              /* @__PURE__ */ a("span", { className: "h-1.5 w-1.5 rounded-full bg-warn animate-pulse" }),
              "Active"
            ] }) : void 0,
            children: /* @__PURE__ */ a(
              dt,
              {
                checked: !!e.is_verbose_debug,
                disabled: n || e.is_online === !1,
                activeColorClass: "bg-warn border-warn",
                onCheckedChange: C,
                "aria-label": "Toggle Verbose Protocol Debugging"
              }
            )
          }
        )
      ] }),
      /* @__PURE__ */ a("div", { className: "space-y-3", children: [
        /* @__PURE__ */ a("div", { className: "flex items-center gap-2 pb-2 border-b border-ha-border", children: [
          /* @__PURE__ */ a(Zt, { className: "h-4 w-4 text-info" }),
          /* @__PURE__ */ a("h3", { className: "text-xs font-semibold text-ha-text uppercase tracking-wider", children: "Physical Installation & Field Notes" })
        ] }),
        /* @__PURE__ */ a(
          Ts,
          {
            indoorModel: i,
            setIndoorModel: s,
            outdoorModel: l,
            setOutdoorModel: c,
            locationTag: d,
            setLocationTag: u,
            customNotes: p,
            setCustomNotes: m
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ a("div", { className: "pt-3 border-t border-ha-border", children: /* @__PURE__ */ a("div", { className: "w-full flex flex-col sm:flex-row items-center justify-between gap-3", children: [
      /* @__PURE__ */ a("div", { className: "text-xs min-h-5 flex items-center", children: [
        b && /* @__PURE__ */ a("span", { className: "text-ok flex items-center gap-1.5 font-medium animate-in fade-in", children: [
          /* @__PURE__ */ a(Oe, { className: "h-4 w-4" }),
          "Settings saved permanently to Home Assistant host."
        ] }),
        w && /* @__PURE__ */ a("span", { className: "text-fault flex items-center gap-1.5 font-medium animate-in fade-in", children: [
          /* @__PURE__ */ a(nt, { className: "h-4 w-4 shrink-0" }),
          w
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "flex items-center gap-2 self-end sm:self-center", children: [
        r && /* @__PURE__ */ a(
          H,
          {
            variant: "outline",
            size: "sm",
            disabled: f,
            onClick: r,
            className: "border-ha-border bg-ha-card text-ha-muted hover:text-ha-text",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ a(
          H,
          {
            size: "sm",
            isLoading: f,
            loadingText: "Saving...",
            onClick: T,
            leftIcon: /* @__PURE__ */ a(Vi, { className: "h-4 w-4" }),
            className: "bg-ha-primary hover:bg-info/90 text-primary-foreground font-medium",
            children: "Save Settings"
          }
        )
      ] })
    ] }) })
  ] });
}, Rs = ({ open: e, onClose: t, node: r }) => !e || !r ? null : /* @__PURE__ */ a(
  le,
  {
    open: e,
    onOpenChange: t,
    size: "lg",
    icon: /* @__PURE__ */ a(Ca, { className: "h-5 w-5 text-info" }),
    title: `Controller Settings (${r.mac_suffix})`,
    subtitle: `${r.name || "OpenHVAC Controller"} • IP: ${r.host || "Unknown"}`,
    badge: /* @__PURE__ */ a("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-ha-card-subtle text-ha-text border border-ha-border", children: r.brand ? r.brand.toUpperCase() : "UNASSIGNED" }),
    children: /* @__PURE__ */ a(Ba, { node: r, onSaved: t, onCancel: t })
  }
), Ds = ["preflight", "downloading", "verifying", "flashing"];
function Fs(e) {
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
function Ps(e) {
  const [t, r] = L(null), n = Y(e);
  n.current = e;
  const o = Y(e.ota_in_progress);
  return j(() => {
    e.ota_in_progress ? r(null) : o.current && r(Fs(n.current)), o.current = e.ota_in_progress;
  }, [e.ota_in_progress]), { result: t, dismiss: () => r(null) };
}
const Os = {
  ok: "border-ok/30 bg-ok/10",
  warn: "border-warn/30 bg-warn/10"
}, Es = { ok: Oe, warn: Se }, zs = { ok: "text-ok", warn: "text-warn" }, Is = ({ node: e }) => {
  const t = N((c) => c.cancelFlash), { result: r, dismiss: n } = Ps(e), o = Y(null), i = e.recipe?.state === "applying" || e.recipe?.state === "awaiting_ac", s = e.ota_in_progress || !!e.action_in_progress || i;
  if (j(() => {
    (s || r) && o.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [s, r]), !s && !r) return null;
  if (e.ota_in_progress)
    return /* @__PURE__ */ a("div", { ref: o, className: "rounded-lg border border-info/30 bg-info/5 p-3 space-y-3", role: "status", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center justify-between gap-3", children: [
        /* @__PURE__ */ a("h4", { className: "text-sm font-medium", children: "Updating firmware" }),
        e.ota_state && Ds.includes(e.ota_state) && /* @__PURE__ */ a(H, { variant: "ghost", size: "sm", onClick: () => t(e.entry_id), children: "Cancel" })
      ] }),
      /* @__PURE__ */ a(Gt, { state: e.ota_state, progress: e.ota_progress, probationS: e.trial_remaining_s }),
      e.ota_state === "flashing" && /* @__PURE__ */ a(Te, { value: e.ota_progress, className: "h-1.5 border-0" }),
      /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted", children: "Keep the adapter powered. Your AC keeps running." })
    ] });
  if (e.action_in_progress) {
    const c = e.action_state && ho[e.action_state] || "Working", d = e.action_progress ?? 0;
    return /* @__PURE__ */ a("div", { ref: o, className: "rounded-lg border border-info/30 bg-info/5 p-3 space-y-2", role: "status", children: [
      /* @__PURE__ */ a("p", { className: "flex items-center gap-2 text-sm font-medium", children: [
        /* @__PURE__ */ a(Q, { className: "h-4 w-4 animate-spin text-info" }),
        c,
        "…"
      ] }),
      d > 0 && /* @__PURE__ */ a(Te, { value: d, className: "h-1.5 border-0" })
    ] });
  }
  if (i)
    return /* @__PURE__ */ a("div", { ref: o, className: "rounded-lg border border-info/30 bg-info/5 p-3", role: "status", children: /* @__PURE__ */ a("p", { className: "flex items-center gap-2 text-sm font-medium", children: [
      /* @__PURE__ */ a(Q, { className: "h-4 w-4 animate-spin text-info" }),
      e.recipe?.state === "awaiting_ac" ? "Waiting for your AC to answer…" : "Applying connection settings…"
    ] }) });
  const l = Es[r.tone];
  return /* @__PURE__ */ a(
    "div",
    {
      ref: o,
      role: "status",
      className: _("flex items-start gap-3 rounded-lg border p-3", Os[r.tone]),
      children: [
        /* @__PURE__ */ a(l, { className: _("h-5 w-5 shrink-0 mt-0.5", zs[r.tone]) }),
        /* @__PURE__ */ a("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: r.title }),
          r.detail && /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: r.detail })
        ] }),
        /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            onClick: n,
            "aria-label": "Dismiss",
            className: "allow-offline shrink-0 p-1 rounded text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle",
            children: /* @__PURE__ */ a(it, { className: "h-4 w-4" })
          }
        )
      ]
    }
  );
}, Bs = ["ota", "recipe", "action"], Us = ({ node: e }) => {
  const t = N((n) => n.dismissFailure), r = Bs.map((n) => e.failures?.[n]).filter((n) => n !== void 0);
  return r.length === 0 ? null : /* @__PURE__ */ a("div", { className: "space-y-2", role: "status", children: r.map((n) => {
    const { title: o, hint: i } = jt(n);
    return /* @__PURE__ */ a(
      Ii,
      {
        variant: "error",
        icon: /* @__PURE__ */ a(nt, { className: "h-5 w-5" }),
        title: o,
        description: i,
        actions: /* @__PURE__ */ a(H, { variant: "ghost", size: "sm", onClick: () => t(e, n.process), children: "Dismiss" })
      },
      n.process
    );
  }) });
}, Sr = 233, Hr = 2882360370, js = 1330140739, Ws = 1984 * 1024, Zs = ["linkerlabs.openhvac", "openhvac"];
function ce(e, t, r) {
  const n = [];
  for (let o = 0; o < r; o++) {
    const i = e.getUint8(t + o);
    if (i === 0) break;
    n.push(i);
  }
  return String.fromCharCode(...n).trim();
}
async function Ys(e) {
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
  if (t > Ws)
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
  const r = Math.min(t, 256 * 1024), o = await e.slice(0, r).arrayBuffer(), i = new DataView(o), s = i.getUint8(0);
  if (s !== Sr)
    return {
      isValid: !1,
      projectName: "unknown",
      version: "unknown",
      brand: "unknown",
      buildTimestamp: "unknown",
      idfVersion: "unknown",
      elfSha256: "—",
      fileSize: t,
      rejectionReason: `Invalid ESP32 image header: expected magic byte 0x${Sr.toString(16).toUpperCase()}, found 0x${s.toString(16).toUpperCase()}.`
    };
  let l = -1;
  const c = r - 176;
  for (let x = 32; x <= c; x += 4)
    if (i.getUint32(x, !0) === Hr) {
      l = x;
      break;
    }
  if (l === -1) {
    for (let x = 0; x <= c; x++)
      if (i.getUint32(x, !0) === Hr) {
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
  const d = ce(i, l + 16, 32), u = ce(i, l + 48, 32), p = ce(i, l + 80, 16), m = ce(i, l + 96, 16), h = ce(i, l + 112, 32);
  let f = "";
  for (let x = 0; x < 32; x++) {
    const C = i.getUint8(l + 144 + x);
    f += C.toString(16).padStart(2, "0");
  }
  const g = u.toLowerCase();
  if (!Zs.some(
    (x) => g === x || g.startsWith(`${x}.`) || g.startsWith(`${x}-`)
  ))
    return {
      isValid: !1,
      projectName: u || "unknown",
      version: d || "unknown",
      brand: "unknown",
      buildTimestamp: `${m} ${p}`.trim() || "unknown",
      idfVersion: h || "unknown",
      elfSha256: f,
      fileSize: t,
      rejectionReason: `Foreign project binary rejected ('${u || "unknown"}'). Only official LinkerLabs OpenHVAC firmware ('linkerlabs.openhvac') is allowed.`
    };
  let v = "universal", w = d;
  for (let x = 0; x <= r - 80; x += 4)
    if (i.getUint32(x, !0) === js) {
      const C = ce(i, x + 8, 16), T = ce(i, x + 24, 16);
      C && (v = C), T && (w = T);
      break;
    }
  return {
    isValid: !0,
    projectName: u,
    version: w || "custom",
    brand: v,
    buildTimestamp: `${m} ${p}`.trim() || "unknown",
    idfVersion: h,
    elfSha256: f,
    fileSize: t
  };
}
function qs(e, t) {
  const r = N((T) => T.hass), n = N((T) => T.fetchFleet), [o, i] = L(null), [s, l] = L(null), [c, d] = L(!1), [u, p] = L(!1), [m, h] = L(0), [f, g] = L(null), [b, v] = L(null), w = K(async (T) => {
    i(T), g(null), v(null), d(!0);
    try {
      const y = await Ys(T);
      l(y), y.isValid || g(y.rejectionReason || "Invalid firmware image.");
    } catch (y) {
      const $ = y instanceof Error ? y.message : String(y);
      g(`Failed to inspect binary: ${$}`), l(null);
    } finally {
      d(!1);
    }
  }, []), x = K(() => {
    i(null), l(null), g(null), v(null), h(0), p(!1);
  }, []), C = K(async () => {
    if (!(!o || !s || !s.isValid || !e || !r)) {
      p(!0), g(null), h(0);
      try {
        const T = r.auth;
        let y = "";
        if (typeof T?.getAccessToken == "function")
          try {
            y = await T.getAccessToken();
          } catch (A) {
            console.warn("[OpenHVAC] Failed to refresh access token via auth.getAccessToken():", A);
          }
        y || (y = T?.data?.access_token || T?.accessToken || T?._accessToken || "");
        const $ = new FormData();
        $.append("file", o, o.name);
        const E = await new Promise((A, O) => {
          const k = new XMLHttpRequest();
          k.open("POST", "/api/linkerlabs/ota_upload", !0), y && k.setRequestHeader("Authorization", `Bearer ${y}`), k.upload.onprogress = (V) => {
            if (V.lengthComputable) {
              const D = Math.min(100, Math.round(V.loaded / V.total * 100));
              h(D);
            }
          }, k.onload = () => {
            if (k.status >= 200 && k.status < 300)
              try {
                const V = JSON.parse(k.responseText);
                V.success && V.staging_id ? A(V.staging_id) : O(new Error(V.message || V.error || "Upload failed"));
              } catch {
                O(new Error("Invalid response from server"));
              }
            else
              try {
                const V = JSON.parse(k.responseText);
                O(new Error(V.message || V.error || `HTTP ${k.status}`));
              } catch {
                O(new Error(`Server upload rejected with HTTP ${k.status}`));
              }
          }, k.onerror = () => {
            O(new Error("Network connection error during upload"));
          }, k.send($);
        }), q = await G(r, {
          type: "linkerlabs/fleet/flash_manual",
          entry_id: e.entry_id,
          staging_id: E
        });
        if (!q || q.success === !1)
          throw new Error("Failed to initiate OTA flashing task on node");
        await n(!0), t && t();
      } catch (T) {
        const y = T instanceof Error ? T.message : String(T);
        g(y);
      } finally {
        p(!1);
      }
    }
  }, [o, s, e, r, n, t]);
  return {
    file: o,
    inspection: s,
    isInspecting: c,
    isUploading: u,
    uploadProgress: m,
    error: f,
    successMessage: b,
    handleSelectFile: w,
    handleClear: x,
    handleUploadAndFlash: C
  };
}
const Ie = ({ label: e, value: t, mono: r }) => /* @__PURE__ */ a("div", { className: "min-w-0", children: [
  /* @__PURE__ */ a("dt", { className: "text-xs text-ha-muted", children: e }),
  /* @__PURE__ */ a("dd", { className: _("text-sm truncate", r && "font-mono"), title: t, children: t })
] }), Gs = ({ node: e, onDone: t }) => {
  const r = Y(null), [n, o] = L(!1), {
    file: i,
    inspection: s,
    isInspecting: l,
    isUploading: c,
    uploadProgress: d,
    error: u,
    handleSelectFile: p,
    handleClear: m,
    handleUploadAndFlash: h
  } = qs(e, () => {
    m(), t();
  }), f = e.is_online === !1, g = !!(i && s?.isValid), b = () => {
    m(), t();
  };
  return /* @__PURE__ */ a("div", { className: "space-y-3 rounded-lg border border-ha-border bg-ha-card-subtle/40 p-3", children: [
    /* @__PURE__ */ a(
      "input",
      {
        ref: r,
        type: "file",
        accept: ".ota.bin",
        className: "hidden",
        onChange: (w) => {
          const x = w.target.files?.[0];
          x && p(x);
        }
      }
    ),
    f && /* @__PURE__ */ a("p", { className: "flex items-center gap-2 text-sm text-fault", children: [
      /* @__PURE__ */ a(bt, { className: "h-4 w-4 shrink-0" }),
      " The adapter is offline. Power it on to install."
    ] }),
    !i && /* @__PURE__ */ a(
      "div",
      {
        role: "button",
        tabIndex: 0,
        onClick: () => r.current?.click(),
        onKeyDown: (w) => (w.key === "Enter" || w.key === " ") && r.current?.click(),
        onDragOver: (w) => {
          w.preventDefault(), o(!0);
        },
        onDragLeave: () => o(!1),
        onDrop: (w) => {
          w.preventDefault(), o(!1);
          const x = w.dataTransfer?.files?.[0];
          x && p(x);
        },
        className: _(
          "flex flex-col items-center gap-1.5 rounded-lg border-2 border-dashed px-4 py-6 text-center cursor-pointer transition-colors",
          n ? "border-ha-primary bg-ha-primary/10" : "border-ha-border hover:border-ha-primary/60"
        ),
        children: [
          /* @__PURE__ */ a(Pi, { className: "h-7 w-7 text-ha-primary" }),
          /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: [
            "Drop a firmware file here or ",
            /* @__PURE__ */ a("span", { className: "text-ha-primary underline underline-offset-2", children: "browse" })
          ] }),
          /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted", children: [
            /* @__PURE__ */ a("span", { className: "font-mono", children: ".ota.bin" }),
            " files for OpenHVAC adapters only · up to 1.98 MB"
          ] })
        ]
      }
    ),
    l && /* @__PURE__ */ a("p", { className: "flex items-center gap-2 text-sm text-ha-muted", children: [
      /* @__PURE__ */ a(Q, { className: "h-4 w-4 animate-spin text-info" }),
      " Checking the file…"
    ] }),
    i && !l && s && !s.isValid && /* @__PURE__ */ a("div", { className: "space-y-2", children: [
      /* @__PURE__ */ a("p", { className: "flex gap-2 text-sm text-fault", children: [
        /* @__PURE__ */ a(bt, { className: "h-4 w-4 shrink-0 mt-0.5" }),
        /* @__PURE__ */ a("span", { children: [
          /* @__PURE__ */ a("span", { className: "font-medium", children: "This file can't be installed." }),
          " ",
          s.rejectionReason
        ] })
      ] }),
      /* @__PURE__ */ a(H, { variant: "outline", size: "sm", onClick: m, children: "Choose a different file" })
    ] }),
    i && !l && s?.isValid && /* @__PURE__ */ a("div", { className: "space-y-3", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center justify-between gap-2", children: [
        /* @__PURE__ */ a("p", { className: "flex items-center gap-2 min-w-0 text-sm font-medium", children: [
          /* @__PURE__ */ a(Oe, { className: "h-4 w-4 shrink-0 text-ok" }),
          /* @__PURE__ */ a("span", { className: "truncate", children: i.name }),
          /* @__PURE__ */ a("span", { className: "text-xs font-normal text-ha-muted shrink-0", children: qn(s.fileSize) })
        ] }),
        !c && /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            onClick: m,
            title: "Remove file",
            "aria-label": "Remove file",
            className: "shrink-0 p-1 rounded text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle",
            children: /* @__PURE__ */ a(it, { className: "h-4 w-4" })
          }
        )
      ] }),
      /* @__PURE__ */ a("dl", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: [
        /* @__PURE__ */ a(Ie, { label: "Version", value: s.version, mono: !0 }),
        /* @__PURE__ */ a(Ie, { label: "AC brand", value: s.brand }),
        /* @__PURE__ */ a(Ie, { label: "Built", value: s.buildTimestamp }),
        /* @__PURE__ */ a(Ie, { label: "Signature", value: s.projectName, mono: !0 })
      ] }),
      /* @__PURE__ */ a("p", { className: "flex items-center gap-1.5 text-xs text-ha-muted", children: [
        /* @__PURE__ */ a($i, { className: "h-3.5 w-3.5 text-ok shrink-0" }),
        "Verified as an OpenHVAC image. The adapter keeps the current version to fall back on."
      ] })
    ] }),
    c && /* @__PURE__ */ a("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ a("div", { className: "flex justify-between text-sm", children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted", children: "Sending the file to Home Assistant…" }),
        /* @__PURE__ */ a("span", { className: "font-medium", children: [
          d,
          "%"
        ] })
      ] }),
      /* @__PURE__ */ a(Te, { value: d, className: "h-1.5 border-0" })
    ] }),
    u && i && s?.isValid && /* @__PURE__ */ a("p", { className: "flex gap-2 text-sm text-fault", children: [
      /* @__PURE__ */ a(bt, { className: "h-4 w-4 shrink-0 mt-0.5" }),
      /* @__PURE__ */ a("span", { children: u })
    ] }),
    /* @__PURE__ */ a("div", { className: "flex items-center justify-end gap-2", children: [
      /* @__PURE__ */ a(H, { variant: "ghost", size: "sm", onClick: b, disabled: c, children: "Cancel" }),
      /* @__PURE__ */ a(
        H,
        {
          size: "sm",
          onClick: h,
          disabled: !g || l || c || f,
          isLoading: c,
          loadingText: "Sending…",
          leftIcon: /* @__PURE__ */ a(ka, { className: "h-4 w-4" }),
          children: "Install"
        }
      )
    ] })
  ] });
}, Mr = ({ title: e, hint: t, action: r }) => /* @__PURE__ */ a("div", { className: "flex items-center justify-between gap-3 py-2", children: [
  /* @__PURE__ */ a("div", { className: "min-w-0", children: [
    /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: e }),
    /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: t })
  ] }),
  /* @__PURE__ */ a("div", { className: "shrink-0", children: r })
] }), Ks = ({ node: e, disabled: t }) => {
  const r = N((l) => l.setActiveModal), [n, o] = L(!1), [i, s] = L(!1);
  return /* @__PURE__ */ a("div", { className: "pt-1", children: [
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        "aria-expanded": n,
        onClick: () => o((l) => !l),
        className: "allow-offline flex items-center gap-1 text-sm font-medium text-ha-muted hover:text-ha-text",
        children: [
          /* @__PURE__ */ a(ot, { className: _("h-4 w-4 transition-transform", !n && "-rotate-90") }),
          "Advanced"
        ]
      }
    ),
    n && /* @__PURE__ */ a("div", { className: "mt-1 pl-5 divide-y divide-ha-divider", children: [
      i ? /* @__PURE__ */ a("div", { className: "py-2", children: /* @__PURE__ */ a(
        Gs,
        {
          node: e,
          onDone: () => {
            s(!1), o(!1);
          }
        }
      ) }) : /* @__PURE__ */ a(
        Mr,
        {
          title: "Install from a file",
          hint: "Use a firmware file from your computer instead of a published release.",
          action: /* @__PURE__ */ a(H, { variant: "outline", size: "sm", disabled: t, onClick: () => s(!0), className: "gap-2", children: [
            /* @__PURE__ */ a(ka, { className: "h-4 w-4" }),
            "Choose file"
          ] })
        }
      ),
      /* @__PURE__ */ a(
        Mr,
        {
          title: "Go back to the previous firmware",
          hint: e.trial_active ? Jn : ss(e.previous_firmware),
          action: /* @__PURE__ */ a(
            H,
            {
              variant: "outline",
              size: "sm",
              disabled: t || !e.previous_firmware?.can_revert,
              onClick: () => r("rollback", e),
              className: "gap-2 text-fault",
              children: [
                /* @__PURE__ */ a(Fi, { className: "h-4 w-4" }),
                "Go back"
              ]
            }
          )
        }
      )
    ] })
  ] });
}, Xs = "—", fe = (e) => e == null || e === "" ? Xs : String(e);
function F(e, t) {
  return `- ${e}: ${fe(t)}`;
}
function _e(e, t) {
  return `## ${e}
${t.join(`
`)}`;
}
function Qs(e) {
  const t = oe[e.health]?.label, r = [F("State", t ? `${t} (${e.health})` : e.health)];
  if (e.health_reasons?.length)
    for (const n of e.health_reasons) {
      const o = Ut[n.code]?.title, i = Object.keys(n.params ?? {}).length ? ` ${JSON.stringify(n.params)}` : "";
      r.push(`- Reason: ${n.code} [${n.severity}]${o ? ` – ${o}` : ""}${i}`);
    }
  else
    r.push("- Reasons: none");
  return r.push(F("Presence", e.presence_state)), r.push(F("AC answering after last install", e.ac_response)), r;
}
function Js(e) {
  const t = e.advanced_telemetry ?? {}, r = lt(e), n = r.kind ? Xt[r.kind] : null, o = [
    F("Installed", e.installed_version),
    F("Updates follow", e.track ? Pe[e.track] : null),
    F("Build", n),
    F("Running as", Je(e)),
    F("Commit", r.commit ? `${r.commit}${r.dirty ? " (uncommitted changes)" : ""}` : null),
    F("Running partition", e.active_slot),
    F("Trial run", e.trial_active ? "in progress" : "no"),
    F("Verified by", ga(t.seal_reason)),
    F("Wi-Fi check", ba(t.wifi_gate)?.label),
    F("Automatic rollbacks", t.rollback_cnt)
  ];
  return e.update?.available ? o.push(F("Update available", `${fe(e.update.from_version)} → ${fe(e.update.to_version)}`)) : o.push("- Update available: no"), o;
}
function el(e) {
  const t = [
    F("Install state", e.ota_in_progress ? `${e.ota_state} (${Math.round(e.ota_progress)}%)` : e.ota_state),
    F("Flash result", e.flash_status),
    F("Failure reason", e.fail_reason),
    F("Last status message", e.status_message)
  ], r = e.trial_remaining_s;
  typeof r == "number" && r > 0 && t.push(F("Trial length (s)", r)), e.action_in_progress && t.push(F("Maintenance action", `${e.action_state} (${Math.round(e.action_progress ?? 0)}%)`));
  for (const o of Object.values(e.failures ?? {})) {
    if (!o) continue;
    const i = [o.stage, o.progress != null ? `${Math.round(o.progress)}%` : null].filter(Boolean).join(" at ");
    t.push(F(`Last ${o.process} failure`, `${o.code}${i ? ` (${i})` : ""} at ${o.at}`)), o.detail && t.push(F(`Last ${o.process} failure detail`, o.detail));
  }
  const n = e.rollback_alert;
  return n?.active && t.push(
    F("Rollback alert", `${fe(n.attempted_version)} reverted from ${fe(n.reverted_slot)}; reason: ${fe(n.reason)}${n.dismissed_at ? " (dismissed)" : ""}`)
  ), t;
}
function tl(e) {
  const t = e.recipe, r = [
    F("Brand", e.brand),
    F("Indoor model", e.indoor_model),
    F("Outdoor model", e.outdoor_model)
  ];
  return t ? (r.push(F("Connection profile", at(t))), r.push(F("Profile source", t.active?.source)), r.push(F("Overrides", t.active?.overrides?.length ? t.active.overrides.join(", ") : null)), r.push(F("Profile change state", t.state))) : r.push("- Connection profile: not supported by the backend for this node"), r;
}
function rl(e, t) {
  const r = [
    "# OpenHVAC support report",
    [
      F("Generated", (/* @__PURE__ */ new Date()).toISOString()),
      F("Home Assistant", t?.config?.version),
      F("Browser", typeof navigator < "u" ? navigator.userAgent : null)
    ].join(`
`),
    _e("Device", [
      F("Model", e.model),
      F("Board", e.board_rev),
      F("MAC", e.mac),
      F("Serial", e.serial_number),
      F("IP", e.host)
    ]),
    _e("Health", Qs(e)),
    _e("Firmware", Js(e)),
    _e("Last install / action", el(e)),
    _e("AC", tl(e))
  ];
  for (const n of Jt(e, t))
    r.push(
      _e(
        n.title,
        n.fields.map((o) => {
          const i = o.tone === "fault" ? " [FAULT]" : o.tone === "warn" ? " [WARNING]" : "", s = o.tone && o.hint ? ` – ${o.hint}` : "";
          return `- ${o.label}: ${fe(o.value)}${i}${s}`;
        })
      )
    );
  return r.push(
    "## Raw telemetry\n```json\n" + JSON.stringify(e.advanced_telemetry ?? {}, null, 2) + "\n```"
  ), r.join(`

`) + `
`;
}
const al = ({ field: e }) => {
  const t = e.tone === "fault" ? nt : Se;
  return /* @__PURE__ */ a("div", { className: "flex items-start gap-3 py-2 text-sm", children: [
    /* @__PURE__ */ a("dt", { className: "w-40 shrink-0 text-ha-muted", children: e.label }),
    /* @__PURE__ */ a("dd", { className: "flex-1 min-w-0", children: [
      /* @__PURE__ */ a("div", { className: "flex items-start gap-1.5", children: [
        e.ok && !e.tone && /* @__PURE__ */ a("span", { className: "h-5 flex items-center shrink-0", children: /* @__PURE__ */ a(st, { tone: "ok" }) }),
        e.tone && /* @__PURE__ */ a(t, { className: _("h-4 w-4 shrink-0 mt-0.5", e.tone === "fault" ? "text-fault" : "text-warn") }),
        /* @__PURE__ */ a(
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
        e.code && e.value && /* @__PURE__ */ a(Da, { value: e.value, label: e.label })
      ] }),
      e.tone && e.hint && /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted mt-0.5", children: e.hint })
    ] })
  ] });
}, nl = ({ node: e }) => {
  const t = N((h) => h.hass), r = N((h) => h.focusNode), n = N((h) => h.probeNode), o = e.is_online !== !1, [i, s] = L(!0), [l, c] = L(!1), [d, u] = L(null);
  j(() => {
    if (!(!i || !o))
      return n(e.entry_id), r(e.node_id), () => {
        r(null);
      };
  }, [i, o, e.entry_id, e.node_id, r, n]);
  const m = X(() => Jt(e, t), [e, t]).map((h) => ({ ...h, fields: h.fields.filter((f) => l || !f.advanced || f.tone) })).filter((h) => h.fields.length > 0);
  return /* @__PURE__ */ a("div", { className: "space-y-4", children: [
    /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ a("label", { className: "flex items-center gap-2.5 text-sm cursor-pointer", children: [
        /* @__PURE__ */ a(dt, { checked: i && o, disabled: !o, onCheckedChange: s }),
        /* @__PURE__ */ a("span", { children: "Live updates" })
      ] }),
      /* @__PURE__ */ a(
        H,
        {
          variant: "outline",
          size: "sm",
          className: "allow-offline gap-2",
          onClick: async () => {
            try {
              await navigator.clipboard.writeText(rl(e, t)), u("done");
            } catch {
              u("failed");
            }
            setTimeout(() => u(null), 2500);
          },
          children: [
            d === "done" ? /* @__PURE__ */ a(be, { className: "h-4 w-4 text-ok" }) : /* @__PURE__ */ a(Wt, { className: "h-4 w-4" }),
            d === "done" ? "Copied" : d === "failed" ? "Couldn't copy" : "Copy for support"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ a("div", { className: "[column-width:340px] [column-gap:40px]", children: m.map((h) => /* @__PURE__ */ a("section", { className: "break-inside-avoid mb-4", children: [
      /* @__PURE__ */ a("h4", { className: "text-sm font-medium pb-1 border-b border-ha-divider", children: h.title }),
      /* @__PURE__ */ a("dl", { className: "divide-y divide-ha-divider", children: h.fields.map((f) => /* @__PURE__ */ a(al, { field: f }, f.key)) })
    ] }, h.key)) }),
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        onClick: () => c((h) => !h),
        "aria-expanded": l,
        className: "allow-offline flex items-center gap-1 text-sm font-medium text-ha-primary",
        children: [
          /* @__PURE__ */ a(ot, { className: _("h-4 w-4 transition-transform", l && "rotate-180") }),
          l ? "Show less" : "Show all details"
        ]
      }
    )
  ] });
}, ol = [
  ["overview", "Overview"],
  ["diagnostics", "Diagnostics"],
  ["terminal", "Terminal"],
  ["settings", "Settings"]
], il = {
  dialogSize: "xl",
  pane: "h-[min(58vh,520px)]",
  paneMin: "min-h-[min(58vh,520px)]"
}, sl = {
  dialogSize: "full",
  pane: "h-[min(72vh,760px)]",
  paneMin: "min-h-[min(72vh,760px)]"
}, ll = {
  terminal: sl
};
function Ua(e = "overview") {
  const [t, r] = L(e), n = ll[t] ?? il, o = K(() => r(e), [e]);
  return X(() => ({ tab: t, setTab: r, layout: n, reset: o }), [t, n, o]);
}
function ja(e, t, r = !0) {
  const n = N((i) => i.requestedTab), o = N((i) => i.takeRequestedTab);
  j(() => {
    if (!r || !e || n?.nodeId !== e) return;
    const i = o(e);
    i && t(i);
  }, [r, e, n, o, t]);
}
const wt = ({
  title: e,
  children: t,
  className: r
}) => /* @__PURE__ */ a("section", { className: _("space-y-2", r), children: [
  /* @__PURE__ */ a("h4", { className: "text-sm font-medium text-ha-muted", children: e }),
  t
] }), cl = ({
  reason: e,
  port: t,
  stale: r
}) => {
  const n = Ut[e.code];
  if (!n) return null;
  const o = e.severity === "fault" ? nt : Se, i = r ? "text-ha-muted" : e.severity === "fault" ? "text-fault" : "text-warn";
  return /* @__PURE__ */ a("li", { className: "flex gap-3", children: [
    /* @__PURE__ */ a(o, { className: _("h-5 w-5 shrink-0 mt-0.5", i) }),
    /* @__PURE__ */ a("div", { className: "min-w-0", children: [
      /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: [
        r && /* @__PURE__ */ a("span", { className: "text-ha-muted font-normal", children: "Last reported: " }),
        n.title
      ] }),
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: n.fix({ port: t, params: e.params }) })
    ] })
  ] });
}, Wa = ({
  node: e,
  tabs: t,
  fixed: r = !1
}) => {
  const n = Ua(), { tab: o, setTab: i, layout: s } = t ?? n;
  ja(e.node_id, i, !t), j(() => {
    e.ota_in_progress && i("overview");
  }, [e.ota_in_progress, i]);
  const l = r ? "flex-1 min-h-0" : s.pane, c = N((A) => A.hass), d = N((A) => A.setActiveModal), u = N((A) => A.setNodeChannel), p = N((A) => A.updateNode), m = N((A) => !!A.submitting[e.node_id]), h = ct(e.brand), f = Ea(e), [g, b] = L(!1), v = e.is_online !== !1, w = De(e), x = h?.protocol_port ?? null, C = e.health_reasons ?? [], T = lt(e), y = Re(e.last_seen, c, {
    withRelative: !0,
    fallback: e.last_seen_formatted ?? null
  }), $ = async (A) => {
    if (A !== e.track) {
      b(!0);
      try {
        await u(e, A);
      } finally {
        b(!1);
      }
    }
  }, E = f.find((A) => A.key === "restart"), q = /* @__PURE__ */ a("div", { className: "flex items-center gap-2 border-b border-ha-divider -mt-1 shrink-0", children: [
    /* @__PURE__ */ a("div", { role: "tablist", "aria-label": "Adapter details", className: "flex gap-1 flex-1 min-w-0 overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden", children: ol.map(([A, O]) => /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        role: "tab",
        "aria-selected": o === A,
        onClick: () => i(A),
        className: _(
          "allow-offline px-3 sm:px-4 py-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap",
          o === A ? "border-ha-primary text-ha-primary" : "border-transparent text-ha-muted hover:text-ha-text"
        ),
        children: O
      },
      A
    )) }),
    E && /* @__PURE__ */ a(
      H,
      {
        variant: "ghost",
        size: "sm",
        disabled: E.disabled,
        onClick: E.onSelect,
        className: "shrink-0 gap-1.5 mb-1",
        title: "Restart adapter",
        children: [
          /* @__PURE__ */ a(Yt, { className: "h-4 w-4" }),
          /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: "Restart" })
        ]
      }
    )
  ] });
  return /* @__PURE__ */ a(
    "div",
    {
      className: r ? "flex flex-col gap-5 flex-1 min-h-0" : "space-y-5",
      "data-device-offline": !v,
      children: [
        q,
        o === "terminal" ? /* @__PURE__ */ a("div", { className: _(l, "min-w-0"), children: v ? /* @__PURE__ */ a(Hs, { node: e, fill: !0 }) : /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted py-8 text-center", children: "The console is available when the adapter is online." }) }) : o === "settings" ? /* @__PURE__ */ a("div", { className: _(l, "overflow-y-auto pr-1"), children: /* @__PURE__ */ a(Ba, { node: e }) }) : o === "diagnostics" ? /* @__PURE__ */ a("div", { className: _(l, "overflow-y-auto pr-1 space-y-4"), children: /* @__PURE__ */ a(nl, { node: e }) }) : /* @__PURE__ */ a("div", { className: _(r ? "flex-1 min-h-0 overflow-y-auto pr-1" : s.paneMin, "space-y-5"), children: [
          /* @__PURE__ */ a(Is, { node: e }),
          /* @__PURE__ */ a(Us, { node: e }),
          (!v || C.length > 0) && /* @__PURE__ */ a(wt, { title: "Status", children: [
            !v && /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ a(Aa, { className: "h-5 w-5 shrink-0 mt-0.5 text-ha-muted" }),
              /* @__PURE__ */ a("div", { children: [
                /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "Can't reach the adapter" }),
                /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
                  "Check that the indoor unit has power and the adapter is on your Wi-Fi.",
                  y ? ` Last seen ${y}.` : ""
                ] })
              ] })
            ] }),
            C.length > 0 && /* @__PURE__ */ a("ul", { className: "space-y-3", children: C.map((A) => /* @__PURE__ */ a(cl, { reason: A, port: x, stale: !v }, A.code)) })
          ] }),
          v && /* @__PURE__ */ a(wt, { title: "At a glance", children: /* @__PURE__ */ a(fs, { node: e }) }),
          /* @__PURE__ */ a(wt, { title: "AC & firmware", children: [
            /* @__PURE__ */ a("div", { className: "divide-y divide-ha-divider", children: [
              /* @__PURE__ */ a(
                ze,
                {
                  label: "Connected to",
                  action: /* @__PURE__ */ a(
                    H,
                    {
                      variant: "outline",
                      size: "sm",
                      disabled: !v || w,
                      onClick: () => d("change_ac", e),
                      children: "Change"
                    }
                  ),
                  children: /* @__PURE__ */ a(he, { value: va(h, e.brand) })
                }
              ),
              e.brand && e.recipe && /* @__PURE__ */ a(
                ze,
                {
                  label: "Connection",
                  action: e.recipe.supported ? /* @__PURE__ */ a(
                    H,
                    {
                      variant: "outline",
                      size: "sm",
                      disabled: !v || w,
                      onClick: () => d("recipe", e),
                      children: "Change"
                    }
                  ) : void 0,
                  children: e.recipe.supported ? /* @__PURE__ */ a(P, { children: [
                    /* @__PURE__ */ a(he, { value: at(e.recipe) }),
                    e.recipe.active && e.recipe.active.source === "nvs" && Ce(e.recipe.active.uart) && /* @__PURE__ */ a("span", { className: "block text-xs text-ha-muted", children: Ce(e.recipe.active.uart) }),
                    e.recipe.active?.source === "compiled" && e.recipe.suggested.length > 0 && /* @__PURE__ */ a("span", { className: "block text-xs text-info", children: "A profile matches your indoor unit model" })
                  ] }) : /* @__PURE__ */ a("span", { className: "text-ha-muted", children: "Needs a firmware update to change" })
                }
              ),
              /* @__PURE__ */ a(
                ze,
                {
                  label: "Firmware",
                  action: e.update?.available && e.update.to_version && !w ? /* @__PURE__ */ a(H, { size: "sm", disabled: !v, isLoading: m, onClick: () => p(e), children: [
                    "Update to ",
                    e.update.to_version
                  ] }) : void 0,
                  children: /* @__PURE__ */ a(he, { value: e.installed_version })
                }
              ),
              /* @__PURE__ */ a(ze, { label: "Build", children: T.kind || T.commit ? /* @__PURE__ */ a("span", { className: "flex flex-wrap items-center gap-x-2 gap-y-1", children: [
                T.kind && /* @__PURE__ */ a("span", { className: "inline-flex items-center gap-1.5", children: [
                  /* @__PURE__ */ a(st, { tone: T.kind === "official" ? "ok" : T.kind === "local" ? "warn" : "info" }),
                  Xt[T.kind]
                ] }),
                T.commit && /* @__PURE__ */ a("code", { className: "font-mono text-sm", children: T.commit }),
                T.dirty && /* @__PURE__ */ a("span", { className: "text-xs text-warn", title: "Built from files that had uncommitted changes", children: "uncommitted changes" })
              ] }) : /* @__PURE__ */ a(he, { value: null }) }),
              /* @__PURE__ */ a("div", { className: "py-2 space-y-2", children: [
                /* @__PURE__ */ a("div", { className: "flex items-center justify-between gap-3 text-sm", children: [
                  /* @__PURE__ */ a("span", { className: "text-ha-muted w-28 shrink-0", children: "Updates" }),
                  /* @__PURE__ */ a(
                    "div",
                    {
                      role: "radiogroup",
                      "aria-label": "Release track",
                      className: "inline-flex rounded-lg border border-ha-border p-0.5 bg-ha-bg",
                      children: ["stable", "prerelease"].map((A) => /* @__PURE__ */ a(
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
                          children: Pe[A]
                        },
                        A
                      ))
                    }
                  )
                ] }),
                e.track_state === "early_access_only" && /* @__PURE__ */ a("p", { className: "flex gap-2 text-sm text-ha-muted", children: [
                  /* @__PURE__ */ a(ge, { className: "h-4 w-4 shrink-0 mt-0.5 text-info" }),
                  /* @__PURE__ */ a("span", { children: [
                    "There's no stable release for ",
                    h?.brand_name ?? "this AC",
                    " yet. Choose Early access to get the latest firmware."
                  ] })
                ] }),
                e.track_state === "no_releases" && /* @__PURE__ */ a("p", { className: "flex gap-2 text-sm text-ha-muted", children: [
                  /* @__PURE__ */ a(ge, { className: "h-4 w-4 shrink-0 mt-0.5 text-info" }),
                  /* @__PURE__ */ a("span", { children: "No firmware has been published for this AC brand yet." })
                ] }),
                e.track === "prerelease" && e.track_state === "available" && /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: "Early access gets new firmware first. It's tested, but may have rough edges." })
              ] })
            ] }),
            /* @__PURE__ */ a(Ks, { node: e, disabled: !v || w }),
            /* @__PURE__ */ a("div", { className: "flex flex-wrap gap-2 pt-1", children: f.filter((A) => A.key === "version_history" || A.key === "changelog").map((A) => /* @__PURE__ */ a(H, { variant: "ghost", size: "sm", disabled: A.disabled, onClick: A.onSelect, className: "allow-offline text-ha-primary", children: A.label }, A.key)) })
          ] })
        ] })
      ]
    }
  );
};
function dl(e) {
  const { health: t, presence_state: r } = e;
  if (t === "offline" || r === "offline" || e.is_online === !1)
    return { tone: "muted", pulse: "none", label: "Offline" };
  if (t === "updating" || t === "verifying" || t === "maintenance")
    return { tone: "info", pulse: "fast", label: oe[t].label };
  if (r === "unresponsive" || r === "reconnecting")
    return {
      tone: "warn",
      pulse: "fast",
      label: r === "reconnecting" ? "Reconnecting" : "Not responding"
    };
  const { tone: n, label: o } = oe[t] ?? oe.offline;
  return { tone: t === "update_available" ? "ok" : n, pulse: "slow", label: o };
}
const ul = ({ node: e, className: t }) => {
  const { tone: r, pulse: n, label: o } = dl(e);
  return /* @__PURE__ */ a(st, { tone: r, pulse: n, label: o, className: _("h-2.5 w-2.5", t) });
}, hl = ({ nodeId: e }) => {
  const t = N((n) => {
    const o = n.fleetNodes.find((i) => i.node_id === e)?.advanced_telemetry;
    return Ht(o?.wifi_rssi ?? o?.initial_rssi);
  }), r = N(
    (n) => Ht(n.fleetNodes.find((o) => o.node_id === e)?.advanced_telemetry?.uptime_s)
  );
  return /* @__PURE__ */ a("div", { className: "flex items-center gap-4 text-sm text-ha-muted", children: [
    /* @__PURE__ */ a("span", { className: "inline-flex items-center gap-1.5", title: "Time since the adapter last restarted", children: [
      /* @__PURE__ */ a(ya, { className: "h-4 w-4", "aria-hidden": !0 }),
      /* @__PURE__ */ a("span", { className: "text-ha-text", children: Kn(r) ?? "—" })
    ] }),
    /* @__PURE__ */ a(Oa, { rssi: t, showDbm: !0 })
  ] });
}, Za = ({ className: e, title: t, ...r }) => /* @__PURE__ */ a(
  "svg",
  {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 3.5 28 17",
    fill: "none",
    role: t ? "img" : void 0,
    "aria-hidden": t ? void 0 : !0,
    className: _("h-5 w-auto", e),
    ...r,
    children: [
      t && /* @__PURE__ */ a("title", { children: t }),
      /* @__PURE__ */ a(
        "path",
        {
          fill: "currentColor",
          fillRule: "evenodd",
          d: "M3 4.5C1.89543 4.5 1 5.39543 1 6.5V13C1 14.1046 1.89543 15 3 15H25C26.1046 15 27 14.1046 27 13V6.5C27 5.39543 26.1046 4.5 25 4.5H3ZM5.5 11.75C5.08579 11.75 4.75 12.0858 4.75 12.5C4.75 12.9142 5.08579 13.25 5.5 13.25H22.5C22.9142 13.25 23.25 12.9142 23.25 12.5C23.25 12.0858 22.9142 11.75 22.5 11.75H5.5ZM23.25 8C23.25 8.55228 22.8023 9 22.25 9C21.6977 9 21.25 8.55228 21.25 8C21.25 7.44772 21.6977 7 22.25 7C22.8023 7 23.25 7.44772 23.25 8Z"
        }
      ),
      /* @__PURE__ */ a(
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
), ml = ({ node: e, className: t }) => {
  const r = e.is_online === !1 || e.health === "offline";
  return /* @__PURE__ */ a(
    "span",
    {
      className: _(
        "relative inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl",
        // Quiet tile so only the mark stands out.
        "bg-ha-card-subtle/40 border border-ha-divider/60",
        r ? "text-ha-muted" : "text-ha-text",
        t
      ),
      children: [
        /* @__PURE__ */ a(Za, { className: "h-4" }),
        /* @__PURE__ */ a(
          ul,
          {
            node: e,
            className: "absolute -bottom-1 -right-1 ring-2 ring-ha-card box-content"
          }
        )
      ]
    }
  );
}, pl = ["preflight", "downloading", "verifying", "flashing"], fl = ({ nodeId: e, detailMode: t }) => {
  const r = Fe(e), n = N((u) => u.expandedNodes.has(e)), o = N((u) => u.toggleExpanded), i = N((u) => u.openDetail), s = N((u) => u.showDetailTab);
  if (!r) return null;
  const l = t === "inline" && n, c = () => t === "inline" ? o(e) : i(e), d = () => t === "inline" ? s(e, "terminal") : i(e, "terminal");
  return /* @__PURE__ */ a(
    "article",
    {
      className: _(
        "flex flex-col rounded-[var(--radius)] border border-ha-border bg-ha-card text-ha-text",
        "shadow-[var(--ha-shadow)]"
      ),
      "data-device-offline": r.is_online === !1,
      children: [
        /* @__PURE__ */ a(gl, { node: r, onDetails: c, expanded: l }),
        l && /* @__PURE__ */ a("div", { className: "border-t border-ha-divider px-4 py-4", children: /* @__PURE__ */ a(Wa, { node: r }) }),
        /* @__PURE__ */ a(
          bl,
          {
            node: r,
            onDetails: c,
            onTerminal: d,
            expanded: l,
            detailMode: t
          }
        )
      ]
    }
  );
}, gl = ({
  node: e,
  onDetails: t,
  expanded: r
}) => {
  const n = ct(e.brand), o = va(n, e.brand), i = e.is_online !== !1 && e.health !== "offline";
  return /* @__PURE__ */ a(
    "button",
    {
      type: "button",
      onClick: t,
      "aria-expanded": r,
      className: "allow-offline text-left px-4 pt-4 pb-3 space-y-2 rounded-t-[var(--radius)] hover:bg-ha-card-subtle/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ha-primary",
      children: [
        /* @__PURE__ */ a("div", { className: "flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ a("div", { className: "flex items-center gap-3 min-w-0", children: [
            /* @__PURE__ */ a(ml, { node: e }),
            /* @__PURE__ */ a("div", { className: "min-w-0", children: [
              /* @__PURE__ */ a("h3", { className: "text-base font-medium truncate", children: e.name }),
              e.area && /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted truncate", children: e.area })
            ] })
          ] }),
          /* @__PURE__ */ a(xa, { health: e.health, label: wa(e), dot: !1, className: "shrink-0" })
        ] }),
        /* @__PURE__ */ a("dl", { className: "text-sm space-y-1", children: [
          /* @__PURE__ */ a("div", { className: "flex gap-2 min-w-0", children: [
            /* @__PURE__ */ a("dt", { className: "text-ha-muted w-20 shrink-0", children: "AC" }),
            /* @__PURE__ */ a("dd", { className: "truncate", children: /* @__PURE__ */ a(he, { value: o }) })
          ] }),
          /* @__PURE__ */ a("div", { className: "flex gap-2 min-w-0", children: [
            /* @__PURE__ */ a("dt", { className: "text-ha-muted w-20 shrink-0", children: "Firmware" }),
            /* @__PURE__ */ a("dd", { className: "truncate", children: [
              /* @__PURE__ */ a(he, { value: e.installed_version }),
              e.installed_version && Je(e) && /* @__PURE__ */ a("span", { className: "text-ha-muted", children: [
                " · ",
                Je(e)
              ] })
            ] })
          ] })
        ] }),
        e.health === "not_configured" && /* @__PURE__ */ a("p", { className: "text-sm text-warn truncate", children: "Choose which AC this adapter is connected to" }),
        i && /* @__PURE__ */ a(hl, { nodeId: e.node_id }),
        "    "
      ]
    }
  );
}, bl = ({ node: e, onDetails: t, onTerminal: r, expanded: n, detailMode: o }) => {
  const i = N((b) => b.hass), s = N((b) => !!b.submitting[e.node_id]), l = N((b) => b.errors[e.node_id]), c = N((b) => b.updateNode), d = N((b) => b.cancelFlash), u = N((b) => b.dismissRollbackAlert), p = N((b) => b.setActiveModal), m = Ea(e), f = /* @__PURE__ */ a(
    H,
    {
      variant: "ghost",
      size: "sm",
      onClick: t,
      className: "allow-offline text-ha-primary gap-1",
      "aria-expanded": o === "inline" ? n : void 0,
      children: [
        n ? "Hide details" : "Details",
        /* @__PURE__ */ a(o === "inline" ? ot : ki, { className: _("h-4 w-4 transition-transform", n && "rotate-180") })
      ]
    }
  );
  let g;
  if (e.ota_in_progress)
    g = /* @__PURE__ */ a("div", { className: "flex items-center gap-3 w-full min-w-0", children: [
      /* @__PURE__ */ a(Gt, { state: e.ota_state, progress: e.ota_progress, probationS: e.trial_remaining_s, compact: !0 }),
      e.ota_state && pl.includes(e.ota_state) && /* @__PURE__ */ a(H, { variant: "ghost", size: "sm", onClick: () => d(e.entry_id), children: "Cancel" })
    ] });
  else if (e.action_in_progress)
    g = /* @__PURE__ */ a("span", { className: "flex items-center gap-2 text-sm text-ha-muted", children: [
      /* @__PURE__ */ a(Q, { className: "h-4 w-4 animate-spin text-info" }),
      " Restarting…"
    ] });
  else if (e.health === "offline") {
    const b = Re(e.last_seen, i, {
      withRelative: !0,
      fallback: e.last_seen_formatted ?? null
    });
    g = /* @__PURE__ */ a("span", { className: "flex items-center gap-2 text-sm text-ha-muted min-w-0", children: [
      /* @__PURE__ */ a(Aa, { className: "h-4 w-4 shrink-0" }),
      /* @__PURE__ */ a("span", { className: "truncate", children: b ? `Last seen ${b}` : "Offline" })
    ] });
  } else e.health === "not_configured" ? g = /* @__PURE__ */ a(H, { onClick: () => p("change_ac", e), children: "Set up" }) : e.health === "rolled_back" ? g = /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ a(H, { variant: "outline", onClick: () => u(e.node_id), children: "Got it" }),
    f
  ] }) : e.update?.available && e.update.to_version ? g = /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ a(H, { onClick: () => c(e), isLoading: s, loadingText: "Starting…", children: [
      "Update to ",
      e.update.to_version
    ] }),
    f
  ] }) : e.health === "no_ac_response" || e.health === "fault" || e.health === "safe_recovery" ? g = /* @__PURE__ */ a(H, { variant: "outline", onClick: t, className: "allow-offline", children: "Troubleshoot" }) : g = f;
  return /* @__PURE__ */ a("footer", { className: "mt-auto border-t border-ha-divider px-4 py-2.5 space-y-1", children: [
    /* @__PURE__ */ a("div", { className: "flex items-center justify-between gap-2 min-h-[40px]", children: [
      /* @__PURE__ */ a("div", { className: "min-w-0 flex-1 flex items-center", children: g }),
      /* @__PURE__ */ a("div", { className: "flex items-center gap-1 shrink-0", children: [
        /* @__PURE__ */ a(
          H,
          {
            variant: "ghost",
            size: "icon",
            title: "Live terminal",
            "aria-label": `Live terminal for ${e.name}`,
            disabled: e.is_online === !1,
            onClick: r,
            children: /* @__PURE__ */ a(La, { className: "h-5 w-5" })
          }
        ),
        /* @__PURE__ */ a(gs, { items: m, label: `More actions for ${e.name}` })
      ] })
    ] }),
    l && /* @__PURE__ */ a("p", { className: "text-xs text-fault", children: l })
  ] });
}, vl = () => {
  const e = N((i) => i.detailNodeId), t = N((i) => i.openDetail), r = Fe(e ?? ""), n = Ua(), { reset: o } = n;
  return j(() => {
    o();
  }, [e, o]), ja(e, n.setTab), !e || !r ? null : /* @__PURE__ */ a(
    le,
    {
      open: !0,
      onOpenChange: (i) => !i && t(null),
      size: n.layout.dialogSize,
      resizable: { storageKey: "openhvac.detail-dialog.size" },
      icon: /* @__PURE__ */ a(Za, { className: "h-[18px]" }),
      iconClassName: "text-ha-text",
      title: r.name,
      badge: /* @__PURE__ */ a(xa, { health: r.health, label: wa(r) }),
      subtitle: r.area ?? void 0,
      children: ({ fixed: i }) => /* @__PURE__ */ a("div", { className: i ? "py-2 flex-1 min-h-0 flex flex-col" : "py-2", children: /* @__PURE__ */ a(Wa, { node: r, tabs: n, fixed: i }) })
    }
  );
};
function Vr(e, t) {
  const r = t.track ?? "stable", n = e.targets?.[r];
  if (n) return { brand: e, channel: r, release: n, needsEarlyAccess: !1 };
  const o = e.targets?.prerelease;
  return o ? { brand: e, channel: "prerelease", release: o, needsEarlyAccess: !0 } : null;
}
const wl = ({ nodeId: e, onClose: t }) => {
  const r = Fe(e), n = N((k) => k.catalog), o = N((k) => k.flashNode), i = N((k) => k.setNodeChannel), s = N((k) => k.setActiveModal), l = N((k) => k.errors[e]), [c, d] = L("pick"), [u, p] = L(null), [m, h] = L(!1), [f, g] = L({
    brand: null,
    plan: null
  }), b = Y(!1), v = Y(void 0);
  if (j(() => {
    if (c !== "installing" || !r) return;
    if (r.ota_in_progress) {
      b.current = !0;
      return;
    }
    const k = r.ota_state === "completed" || r.ota_state === "failed";
    (b.current || k && r.ota_state !== v.current) && d("result");
  }, [c, r?.ota_in_progress, r?.ota_state, r]), !r) return null;
  const w = n?.brands ?? [], x = !r.brand, C = async (k) => {
    g({
      brand: r.brand,
      plan: r.brand ? T(r.brand) : null
    }), b.current = !1, v.current = r.ota_state, d("installing"), k.needsEarlyAccess && await i(r, "prerelease"), await o(r, k.brand.key, k.release.version) || d("result");
  }, T = (k) => {
    const V = w.find((D) => D.key === k);
    return V ? Vr(V, r) : null;
  }, y = w.find((k) => k.key === r.brand), $ = r.previous_firmware, E = r.ota_state === "failed" || !!l && c === "result", q = r.ac_response === "ok";
  let A, O;
  if (c === "pick")
    A = /* @__PURE__ */ a("div", { className: "space-y-3", children: [
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: "Choose the brand of the indoor unit this adapter is plugged into. The adapter will install the matching firmware over your network." }),
      w.length === 0 ? /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted py-6 text-center", children: "The firmware list hasn't loaded yet. Check your internet connection and try again." }) : /* @__PURE__ */ a("ul", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2", children: w.map((k) => {
        const V = Vr(k, r), D = k.key === r.brand;
        return /* @__PURE__ */ a("li", { children: /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            disabled: !V || D,
            onClick: () => {
              V && (p(V), h(!1), d("confirm"));
            },
            className: _(
              "w-full text-left rounded-lg border px-3 py-3 transition-colors",
              "border-ha-border hover:border-ha-primary hover:bg-ha-card-subtle/50",
              "disabled:hover:border-ha-border disabled:hover:bg-transparent disabled:cursor-default",
              D && "border-ha-primary"
            ),
            children: [
              /* @__PURE__ */ a("span", { className: "flex items-center justify-between gap-2", children: [
                /* @__PURE__ */ a("span", { className: "text-sm font-medium", children: k.brand_name }),
                D && /* @__PURE__ */ a("span", { className: "text-xs text-ha-primary", children: "Current" })
              ] }),
              /* @__PURE__ */ a("span", { className: "block text-sm text-ha-muted", children: [
                "Uses the ",
                k.protocol_port,
                " port"
              ] }),
              V?.needsEarlyAccess && !D && /* @__PURE__ */ a("span", { className: "block text-xs text-info mt-1", children: "Early access only" })
            ]
          }
        ) }, k.key);
      }) })
    ] }), O = /* @__PURE__ */ a(H, { variant: "ghost", onClick: t, children: "Cancel" });
  else if (c === "confirm" && u) {
    const k = u.needsEarlyAccess && !m;
    A = /* @__PURE__ */ a("div", { className: "space-y-4", children: [
      /* @__PURE__ */ a("div", { className: "flex gap-3 rounded-lg bg-ha-card-subtle/60 p-3", children: [
        /* @__PURE__ */ a(Vt, { className: "h-6 w-6 shrink-0 text-ha-primary" }),
        /* @__PURE__ */ a("p", { className: "text-sm", children: [
          "Plug the adapter into the ",
          /* @__PURE__ */ a("strong", { children: u.brand.protocol_port }),
          " port on your",
          " ",
          /* @__PURE__ */ a("strong", { children: u.brand.brand_name }),
          " indoor unit, then install."
        ] })
      ] }),
      /* @__PURE__ */ a("dl", { className: "text-sm space-y-1", children: [
        /* @__PURE__ */ a("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ a("dt", { className: "text-ha-muted w-24", children: "Firmware" }),
          /* @__PURE__ */ a("dd", { children: [
            u.release.version,
            " · ",
            Pe[u.channel]
          ] })
        ] }),
        /* @__PURE__ */ a("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ a("dt", { className: "text-ha-muted w-24", children: "Takes" }),
          /* @__PURE__ */ a("dd", { children: "About 2 minutes. Keep the indoor unit powered." })
        ] })
      ] }),
      fo(
        { key: r.brand, name: y?.brand_name ?? null },
        u.brand,
        r.recipe?.active?.source === "nvs"
      ).map((V) => /* @__PURE__ */ a("p", { className: "flex gap-2 text-sm text-ha-muted", children: [
        /* @__PURE__ */ a(ge, { className: "h-4 w-4 shrink-0 mt-0.5 text-info" }),
        V
      ] }, V)),
      u.needsEarlyAccess && /* @__PURE__ */ a("label", { className: "flex gap-3 items-start rounded-lg border border-ha-border p-3 cursor-pointer", children: [
        /* @__PURE__ */ a(
          "input",
          {
            type: "checkbox",
            className: "mt-1 accent-[var(--ha-primary)]",
            checked: m,
            onChange: (V) => h(V.currentTarget.checked)
          }
        ),
        /* @__PURE__ */ a("span", { className: "text-sm", children: [
          /* @__PURE__ */ a("span", { className: "font-medium", children: "Use Early access for this adapter" }),
          /* @__PURE__ */ a("span", { className: "block text-ha-muted", children: [
            u.brand.brand_name,
            " has no stable release yet. Early access firmware is tested, but may have rough edges. You can switch back to Stable later."
          ] })
        ] })
      ] })
    ] }), O = /* @__PURE__ */ a(P, { children: [
      /* @__PURE__ */ a(H, { variant: "ghost", onClick: () => d("pick"), children: "Back" }),
      /* @__PURE__ */ a(H, { disabled: k, onClick: () => C(u), children: [
        "Install ",
        u.brand.brand_name,
        " firmware"
      ] })
    ] });
  } else if (c === "installing")
    A = /* @__PURE__ */ a("div", { className: "space-y-4", children: [
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
        "Installing ",
        u?.brand.brand_name,
        " firmware. Keep the indoor unit powered. You can close this window; progress also shows on the adapter's card."
      ] }),
      /* @__PURE__ */ a(Gt, { state: r.ota_state, progress: r.ota_progress, probationS: r.trial_remaining_s })
    ] }), O = /* @__PURE__ */ a(H, { variant: "ghost", onClick: t, children: "Close" });
  else {
    const k = f.plan;
    E ? (A = /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(Se, { className: "h-6 w-6 shrink-0 text-fault" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "The installation didn't finish" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
          l || (r.failures.ota ? jt(r.failures.ota).hint : "The adapter kept its previous firmware."),
          " ",
          "Your adapter is still usable."
        ] })
      ] })
    ] }), O = /* @__PURE__ */ a(P, { children: [
      /* @__PURE__ */ a(H, { variant: "ghost", onClick: t, children: "Close" }),
      u && /* @__PURE__ */ a(H, { onClick: () => C(u), children: "Try again" })
    ] })) : q ? (A = /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(Oe, { className: "h-6 w-6 shrink-0 text-ok" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "Talking to your AC" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
          u?.brand.brand_name,
          " firmware ",
          u?.release.version,
          " is installed and your indoor unit is answering."
        ] })
      ] })
    ] }), O = /* @__PURE__ */ a(H, { onClick: t, children: "Done" })) : (A = /* @__PURE__ */ a("div", { className: "space-y-3", children: /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(ge, { className: "h-6 w-6 shrink-0 text-warn" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "Installed, but your AC isn't answering yet" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
          "The firmware installed correctly. Check that the adapter is plugged into the",
          " ",
          u?.brand.protocol_port,
          " port and the indoor unit is powered. If your AC is a different brand, pick another one."
        ] })
      ] })
    ] }) }), O = /* @__PURE__ */ a(P, { children: [
      k && f.brand !== u?.brand.key && // The old firmware is still in the other slot: switching back needs no download.
      /* @__PURE__ */ a(
        H,
        {
          variant: "ghost",
          onClick: () => $?.can_revert && $.brand === f.brand ? s("rollback", r) : C(k),
          children: [
            "Switch back to ",
            k.brand.brand_name
          ]
        }
      ),
      /* @__PURE__ */ a(H, { variant: "outline", onClick: () => d("pick"), children: "Try another brand" }),
      /* @__PURE__ */ a(H, { onClick: t, children: "Done" })
    ] }));
  }
  return /* @__PURE__ */ a(
    le,
    {
      open: !0,
      onOpenChange: (k) => !k && t(),
      size: "md",
      icon: c === "result" && q && !E ? /* @__PURE__ */ a(be, { className: "h-5 w-5" }) : /* @__PURE__ */ a(Vt, { className: "h-5 w-5" }),
      title: x ? `Set up ${r.name}` : `Change AC for ${r.name}`,
      subtitle: c === "pick" ? "Which AC is this adapter connected to?" : void 0,
      footer: /* @__PURE__ */ a("div", { className: "flex flex-wrap justify-end gap-2 w-full", children: O }),
      children: /* @__PURE__ */ a("div", { className: "py-2", children: A })
    }
  );
};
var xl = { "": ["<em>", "</em>"], _: ["<strong>", "</strong>"], "*": ["<strong>", "</strong>"], "~": ["<s>", "</s>"], "\n": ["<br />"], " ": ["<br />"], "-": ["<hr />"] };
function Tr(e) {
  return e.replace(RegExp("^" + (e.match(/^(\t| )+/) || "")[0], "gm"), "");
}
function Me(e) {
  return (e + "").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function Tt(e, t) {
  var r, n, o, i, s, l = /((?:^|\n+)(?:\n---+|\* \*(?: \*)+)\n)|(?:^``` *(\w*)\n([\s\S]*?)\n```$)|((?:(?:^|\n+)(?:\t|  {2,}).+)+\n*)|((?:(?:^|\n)([>*+-]|\d+\.)\s+.*)+)|(?:!\[([^\]]*?)\]\(([^)]+?)\))|(\[)|(\](?:\(([^)]+?)\))?)|(?:(?:^|\n+)([^\s].*)\n(-{3,}|={3,})(?:\n+|$))|(?:(?:^|\n+)(#{1,6})\s*(.+)(?:\n+|$))|(?:`([^`].*?)`)|(  \n\n*|\n{2,}|__|\*\*|[_*]|~~)/gm, c = [], d = "", u = t || {}, p = 0;
  function m(f) {
    var g = xl[f[1] || ""], b = c[c.length - 1] == f;
    return g ? g[1] ? (b ? c.pop() : c.push(f), g[0 | b]) : g[0] : f;
  }
  function h() {
    for (var f = ""; c.length; ) f += m(c[c.length - 1]);
    return f;
  }
  for (e = e.replace(/^\[(.+?)\]:\s*(.+)$/gm, function(f, g, b) {
    return u[g.toLowerCase()] = b, "";
  }).replace(/^\n+|\n+$/g, ""); o = l.exec(e); ) n = e.substring(p, o.index), p = l.lastIndex, r = o[0], n.match(/[^\\](\\\\)*\\$/) || ((s = o[3] || o[4]) ? r = '<pre class="code ' + (o[4] ? "poetry" : o[2].toLowerCase()) + '"><code' + (o[2] ? ' class="language-' + o[2].toLowerCase() + '"' : "") + ">" + Tr(Me(s).replace(/^\n+|\n+$/g, "")) + "</code></pre>" : (s = o[6]) ? (s.match(/\./) && (o[5] = o[5].replace(/^\d+/gm, "")), i = Tt(Tr(o[5].replace(/^\s*[>*+.-]/gm, ""))), s == ">" ? s = "blockquote" : (s = s.match(/\./) ? "ol" : "ul", i = i.replace(/^(.*)(\n|$)/gm, "<li>$1</li>")), r = "<" + s + ">" + i + "</" + s + ">") : o[8] ? r = '<img src="' + Me(o[8]) + '" alt="' + Me(o[7]) + '">' : o[10] ? (d = d.replace("<a>", '<a href="' + Me(o[11] || u[n.toLowerCase()]) + '">'), r = h() + "</a>") : o[9] ? r = "<a>" : o[12] || o[14] ? r = "<" + (s = "h" + (o[14] ? o[14].length : o[13] > "=" ? 1 : 2)) + ">" + Tt(o[12] || o[15], u) + "</" + s + ">" : o[16] ? r = "<code>" + Me(o[16]) + "</code>" : (o[17] || o[1]) && (r = m(o[17] || "--"))), d += n, d += r;
  return (d + e.substring(p) + h()).replace(/^\n+|\n+$/g, "");
}
const _l = ({ node: e, targetVersion: t, onClose: r }) => {
  const n = N((p) => p.getReleaseNotes), [o, i] = L(!0), [s, l] = L(null), c = t || e.update?.to_version || e.installed_version || "", d = e.brand || "";
  j(() => {
    if (!c || !d) {
      l("No release notes available for unassigned brand."), i(!1);
      return;
    }
    let p = !1;
    return i(!0), n(c, d).then((m) => {
      p || l(m || "No release notes available for this version.");
    }).finally(() => {
      p || i(!1);
    }), () => {
      p = !0;
    };
  }, [c, d, n]);
  const u = X(() => s ? Tt(s) : "", [s]);
  return /* @__PURE__ */ a(
    le,
    {
      open: !0,
      onOpenChange: r,
      size: "lg",
      icon: /* @__PURE__ */ a(Zt, { className: "h-5 w-5 text-info" }),
      title: "What's new",
      badge: c ? /* @__PURE__ */ a("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-info/15 text-info border border-info/30 font-medium", children: c }) : void 0,
      subtitle: "Release notes for this firmware version.",
      footer: /* @__PURE__ */ a(
        H,
        {
          variant: "outline",
          size: "sm",
          onClick: r,
          className: "text-xs border-ha-border bg-ha-card text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle",
          children: "Close"
        }
      ),
      children: /* @__PURE__ */ a("div", { className: "prose-ha p-3 sm:p-4 rounded-lg bg-ha-bg border border-ha-border select-text shadow-inner", children: o ? /* @__PURE__ */ a("div", { className: "flex items-center justify-center p-8 gap-2 text-ha-muted", children: [
        /* @__PURE__ */ a(Q, { className: "h-4 w-4 animate-spin text-info" }),
        /* @__PURE__ */ a("span", { children: "Loading release notes..." })
      ] }) : s ? /* @__PURE__ */ a("div", { dangerouslySetInnerHTML: { __html: u } }) : /* @__PURE__ */ a("span", { className: "text-ha-muted italic", children: "No release notes available for this version." }) })
    }
  );
}, yl = [1200, 2400, 4800, 9600, 19200, 38400, 57600, 115200], xt = ({ label: e, value: t, disabled: r, options: n, onChange: o }) => /* @__PURE__ */ a("label", { className: "flex items-center justify-between gap-3 text-sm py-1.5", children: [
  /* @__PURE__ */ a("span", { className: _(r && "text-ha-muted"), children: e }),
  /* @__PURE__ */ a(
    "select",
    {
      value: t,
      disabled: r,
      onChange: (i) => o(i.currentTarget.value),
      className: "rounded-md border border-ha-border bg-ha-bg text-ha-text px-2 py-1 text-sm disabled:opacity-60",
      children: n.map(([i, s]) => /* @__PURE__ */ a("option", { value: i, children: s }, i))
    }
  )
] }), kl = ({ node: e, value: t, onChange: r }) => {
  const [n, o] = L(
    t.baud !== void 0 || t.parity !== void 0 || t.stop_bits !== void 0
  ), i = !!e.recipe?.format_supported, s = (l) => {
    const c = { ...t, ...l };
    Object.keys(c).forEach((d) => c[d] === void 0 && delete c[d]), r(c);
  };
  return /* @__PURE__ */ a("div", { className: "space-y-3", children: [
    /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: `Only change these if your installer or the AC's documentation says so. Under Advanced, anything left on "Brand default" keeps the brand's own setting.` }),
    /* @__PURE__ */ a("div", { className: "divide-y divide-ha-divider", children: [
      ["inv_rx", "Invert RX line", "Data coming from the AC"],
      ["inv_tx", "Invert TX line", "Data going to the AC"]
    ].map(([l, c, d]) => /* @__PURE__ */ a("label", { className: "flex items-center justify-between gap-3 py-2 cursor-pointer", children: [
      /* @__PURE__ */ a("span", { children: [
        /* @__PURE__ */ a("span", { className: "block text-sm", children: c }),
        /* @__PURE__ */ a("span", { className: "block text-xs text-ha-muted", children: d })
      ] }),
      /* @__PURE__ */ a(dt, { checked: !!t[l], onCheckedChange: (u) => s({ [l]: u }), "aria-label": c })
    ] }, l)) }),
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        onClick: () => o((l) => !l),
        "aria-expanded": n,
        className: "flex items-center gap-1 text-sm font-medium text-ha-primary",
        children: [
          /* @__PURE__ */ a(ot, { className: _("h-4 w-4 transition-transform", n && "rotate-180") }),
          "Advanced"
        ]
      }
    ),
    n && /* @__PURE__ */ a("div", { className: "rounded-lg border border-ha-border p-3 space-y-1", children: [
      !i && /* @__PURE__ */ a("p", { className: "flex gap-2 text-xs text-ha-muted pb-1", children: [
        /* @__PURE__ */ a(ge, { className: "h-4 w-4 shrink-0 text-info" }),
        "This firmware can't change the baud rate or data format yet."
      ] }),
      /* @__PURE__ */ a(
        xt,
        {
          label: "Baud rate",
          disabled: !i,
          value: t.baud ? String(t.baud) : "",
          options: [["", "Brand default"], ...yl.map((l) => [String(l), `${l}`])],
          onChange: (l) => s({ baud: l ? Number(l) : void 0 })
        }
      ),
      /* @__PURE__ */ a(
        xt,
        {
          label: "Parity",
          disabled: !i,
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
      /* @__PURE__ */ a(
        xt,
        {
          label: "Stop bits",
          disabled: !i,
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
}, _t = ({ title: e, detail: t, badge: r, current: n, disabledReason: o, onClick: i }) => /* @__PURE__ */ a(
  "button",
  {
    type: "button",
    disabled: !!o,
    onClick: i,
    className: _(
      "w-full text-left rounded-lg border px-3 py-3 transition-colors",
      "border-ha-border hover:border-ha-primary hover:bg-ha-card-subtle/50",
      "disabled:hover:border-ha-border disabled:hover:bg-transparent disabled:cursor-default disabled:opacity-60",
      n && "border-ha-primary"
    ),
    children: [
      /* @__PURE__ */ a("span", { className: "flex items-center justify-between gap-2", children: [
        /* @__PURE__ */ a("span", { className: "text-sm font-medium break-words min-w-0", children: e }),
        n ? /* @__PURE__ */ a("span", { className: "text-xs text-ha-primary shrink-0", children: "Current" }) : r
      ] }),
      /* @__PURE__ */ a("span", { className: "block text-sm text-ha-muted break-words", children: t }),
      o && /* @__PURE__ */ a("span", { className: "block text-xs text-warn mt-1", children: o })
    ]
  }
), Nl = ({ state: e }) => {
  const t = br.findIndex((r) => r.states.includes(e));
  return /* @__PURE__ */ a("ol", { className: "space-y-2.5", children: br.map((r, n) => {
    const o = t > n || e === "completed", i = n === t;
    return /* @__PURE__ */ a("li", { className: "flex items-center gap-3 text-sm", children: [
      /* @__PURE__ */ a(
        "span",
        {
          className: _(
            "h-6 w-6 rounded-full flex items-center justify-center shrink-0 border",
            o && "bg-ok text-primary-foreground border-ok",
            i && "border-info text-info",
            !o && !i && "border-ha-border text-ha-muted"
          ),
          children: o ? /* @__PURE__ */ a(be, { className: "h-4 w-4" }) : i ? /* @__PURE__ */ a(Q, { className: "h-4 w-4 animate-spin" }) : n + 1
        }
      ),
      /* @__PURE__ */ a("span", { className: _(!o && !i && "text-ha-muted"), children: r.label })
    ] }, r.key);
  }) });
}, $r = ["applying", "awaiting_ac"], Cl = ({ nodeId: e, onClose: t }) => {
  const r = Fe(e), n = ct(r?.brand ?? null), o = N((S) => S.applyRecipe), i = N((S) => S.revertRecipe), s = N((S) => S.useDefaultRecipe), l = N((S) => S.setActiveModal), c = r?.recipe ?? null, d = c ? $r.includes(c.state) : !1, [u, p] = L(d ? "applying" : "pick"), [m, h] = L(() => {
    const S = c?.active;
    return S ? { inv_rx: !!S.uart.inv_rx, inv_tx: !!S.uart.inv_tx } : { inv_rx: !1, inv_tx: !1 };
  }), [f, g] = L(null), [b, v] = L(null), w = Y(d), x = Y(c?.state);
  if (j(() => {
    if (u !== "applying" || !c) return;
    if ($r.includes(c.state)) {
      w.current = !0;
      return;
    }
    (c.state === "completed" || c.state === "failed") && (w.current || c.state !== x.current) && p("result");
  }, [u, c?.state, c]), !r || !c) return null;
  const C = async (S, I) => {
    g(S), v(null), w.current = !1, x.current = c.state, p("applying");
    const W = I ? await I() : S.kind === "recipe" ? await o(r, { recipeId: S.recipe.id }) : S.kind === "custom" ? await o(r, { custom: S.uart }) : S.kind === "default" ? await s(r) : await i(r);
    W && (v(W), p("result"));
  }, T = r.is_online !== !1, y = De(r), $ = c.active, E = $ ? $.source === "compiled" ? null : $.id : void 0, q = new Set(c.suggested), A = [...c.recipes].sort((S, I) => Number(q.has(I.id)) - Number(q.has(S.id))), O = n?.uart ?? null;
  let k, V;
  if (!c.supported)
    k = /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(ge, { className: "h-6 w-6 shrink-0 text-info" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "This firmware can't change connection settings" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: "Update the adapter to the latest firmware, then come back here to pick the settings for your indoor unit." })
      ] })
    ] }), V = /* @__PURE__ */ a(H, { onClick: t, children: "Close" });
  else if (u === "pick")
    k = /* @__PURE__ */ a("div", { className: "space-y-3", children: [
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
        "Most indoor units work with the standard settings. Some models need different ones; pick yours if it's listed.",
        !r.indoor_model && c.recipes.length > 0 && /* @__PURE__ */ a(P, { children: [
          " ",
          "Add your indoor unit model in",
          " ",
          /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              className: "text-ha-primary underline-offset-2 hover:underline",
              onClick: () => l("settings", r),
              children: "Settings"
            }
          ),
          " ",
          "and we'll suggest the right one."
        ] })
      ] }),
      /* @__PURE__ */ a("ul", { className: "space-y-2", children: [
        /* @__PURE__ */ a("li", { children: /* @__PURE__ */ a(
          _t,
          {
            title: "Standard",
            detail: O ? `${n?.brand_name ?? "Brand"} default · ${gr(O)}` : "The brand's own settings",
            current: E === null,
            onClick: () => C({ kind: "default" })
          }
        ) }),
        A.map((S) => /* @__PURE__ */ a("li", { children: /* @__PURE__ */ a(
          _t,
          {
            title: S.name,
            detail: [gr(S.uart), S.models.length > 1 ? `Models: ${S.models.join(", ")}` : null, S.notes || null].filter(Boolean).join(" · "),
            current: E === S.id,
            badge: q.has(S.id) ? /* @__PURE__ */ a("span", { className: "text-xs text-ok shrink-0", children: "Matches your unit" }) : S.verified ? /* @__PURE__ */ a("span", { className: "text-xs text-ha-muted shrink-0", children: "Verified" }) : void 0,
            disabledReason: S.blocked ? uo[S.blocked] : null,
            onClick: () => C({ kind: "recipe", recipe: S })
          }
        ) }, S.id)),
        /* @__PURE__ */ a("li", { children: /* @__PURE__ */ a(
          _t,
          {
            title: "Custom…",
            detail: "Set the line inversion yourself",
            current: E === "custom",
            onClick: () => p("custom")
          }
        ) })
      ] })
    ] }), V = /* @__PURE__ */ a(H, { variant: "ghost", onClick: t, children: "Cancel" });
  else if (u === "custom")
    k = /* @__PURE__ */ a(kl, { node: r, value: m, onChange: h }), V = /* @__PURE__ */ a(P, { children: [
      /* @__PURE__ */ a(H, { variant: "ghost", onClick: () => p("pick"), children: "Back" }),
      /* @__PURE__ */ a(H, { onClick: () => C({ kind: "custom", uart: m }), children: "Apply" })
    ] });
  else if (u === "applying")
    k = /* @__PURE__ */ a("div", { className: "space-y-4", children: [
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: "Applying the new settings. This takes about 30 seconds; the AC keeps running as it was." }),
      /* @__PURE__ */ a(Nl, { state: c.state })
    ] }), V = /* @__PURE__ */ a(H, { variant: "ghost", onClick: t, children: "Close" });
  else {
    const S = !!b || c.state === "failed", I = f?.kind === "recipe" ? `Settings for ${f.recipe.name}` : f?.kind === "custom" ? "Your custom settings" : f?.kind === "revert" ? "Your previous settings" : "Standard settings";
    S ? (k = /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(Se, { className: "h-6 w-6 shrink-0 text-fault" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "The settings weren't applied" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: b || (r.failures.recipe ? jt(r.failures.recipe).hint : "The adapter kept its previous settings.") })
      ] })
    ] }), V = /* @__PURE__ */ a(P, { children: [
      /* @__PURE__ */ a(H, { variant: "ghost", onClick: t, children: "Close" }),
      /* @__PURE__ */ a(H, { variant: "outline", onClick: () => p("pick"), children: "Choose again" })
    ] })) : c.ac_response === "ok" ? (k = /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(Oe, { className: "h-6 w-6 shrink-0 text-ok" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "Talking to your AC" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
          I,
          " are active and your indoor unit is answering."
        ] })
      ] })
    ] }), V = /* @__PURE__ */ a(H, { onClick: t, children: "Done" })) : (k = /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(ge, { className: "h-6 w-6 shrink-0 text-warn" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "Didn't work: your AC isn't answering" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
          I,
          " are active, but the indoor unit stopped responding. Go back to the previous settings, or try another option."
        ] })
      ] })
    ] }), V = /* @__PURE__ */ a(P, { children: [
      /* @__PURE__ */ a(H, { variant: "ghost", onClick: t, children: "Keep anyway" }),
      /* @__PURE__ */ a(H, { variant: "outline", onClick: () => p("pick"), children: "Try another" }),
      c.can_revert && /* @__PURE__ */ a(H, { onClick: () => C({ kind: "revert" }, () => i(r)), children: "Go back" })
    ] }));
  }
  const D = !T || y;
  return /* @__PURE__ */ a(
    le,
    {
      open: !0,
      onOpenChange: (S) => !S && t(),
      size: "md",
      icon: /* @__PURE__ */ a(yi, { className: "h-5 w-5" }),
      title: `Connection settings for ${r.name}`,
      subtitle: u === "pick" && $ ? `Now using: ${at(c)}${Ce($.uart) ? ` · ${Ce($.uart)}` : ""}${Qe($.uart) ? ` · ${Qe($.uart)}` : ""}` : void 0,
      footer: /* @__PURE__ */ a("div", { className: "flex flex-wrap justify-end gap-2 w-full", children: V }),
      children: /* @__PURE__ */ a("div", { className: "py-2", children: D && (u === "pick" || u === "custom") ? /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: T ? "Wait for the current task on this adapter to finish." : "The adapter is offline." }) : k })
    }
  );
}, Rr = (e) => e && e.replace(/^v/, ""), Ll = ({ nodeId: e, onClose: t }) => {
  const r = Fe(e), n = N((m) => m.hass), o = N((m) => m.flashNode), i = N((m) => m.setActiveModal), s = ct(r?.brand), [l, c] = L(null);
  if (!r) return null;
  const d = Rr(r.installed_version), u = r.is_online !== !1, p = De(r);
  return /* @__PURE__ */ a(
    le,
    {
      open: !0,
      onOpenChange: (m) => !m && t(),
      size: "md",
      icon: /* @__PURE__ */ a(Na, { className: "h-5 w-5" }),
      title: "Version history",
      subtitle: s ? `${s.brand_name} firmware for ${r.name}` : r.name,
      footer: /* @__PURE__ */ a(H, { variant: "ghost", onClick: t, children: "Close" }),
      children: !s || s.history.length === 0 ? /* @__PURE__ */ a("p", { className: "py-6 text-center text-sm text-ha-muted", children: "No versions published for this AC brand." }) : /* @__PURE__ */ a("ul", { className: "divide-y divide-ha-divider", children: s.history.map((m) => {
        const h = Rr(m.version) === d, f = Re(m.published_at, n, { withDatePrefix: !0 });
        return /* @__PURE__ */ a("li", { className: "py-3 flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ a("div", { className: "min-w-0", children: [
            /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: [
              m.version,
              /* @__PURE__ */ a("span", { className: "text-ha-muted font-normal", children: [
                " ",
                "· ",
                Pe[m.channel] ?? m.channel
              ] })
            ] }),
            f && /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted", children: f })
          ] }),
          /* @__PURE__ */ a("div", { className: "flex items-center gap-2 shrink-0", children: [
            /* @__PURE__ */ a(
              H,
              {
                variant: "ghost",
                size: "sm",
                className: "text-ha-primary",
                onClick: () => i("changelog", r, m.version),
                children: "Notes"
              }
            ),
            h ? /* @__PURE__ */ a("span", { className: "text-xs text-ha-muted px-2", children: "Installed" }) : l === m.version ? /* @__PURE__ */ a(
              H,
              {
                size: "sm",
                disabled: !u || p,
                onClick: async () => {
                  await o(r, s.key, m.version), t();
                },
                children: "Confirm install"
              }
            ) : /* @__PURE__ */ a(
              H,
              {
                variant: "outline",
                size: "sm",
                disabled: !u || p,
                className: _(!u && "opacity-50"),
                onClick: () => c(m.version),
                children: "Install"
              }
            )
          ] })
        ] }, m.version);
      }) })
    }
  );
}, Al = ({ onClose: e }) => {
  const t = N((i) => i.fleetNodes), r = N((i) => i.catalog), n = N((i) => i.updateAll), o = X(() => Bt(t), [t]);
  return /* @__PURE__ */ a(
    le,
    {
      open: !0,
      onOpenChange: (i) => !i && e(),
      size: "md",
      icon: /* @__PURE__ */ a(_i, { className: "h-5 w-5" }),
      title: `Update ${o.length} ${o.length === 1 ? "adapter" : "adapters"}?`,
      subtitle: "Each adapter installs the latest firmware for its own AC brand. Keep the indoor units powered.",
      footer: /* @__PURE__ */ a("div", { className: "flex justify-end gap-2 w-full", children: [
        /* @__PURE__ */ a(H, { variant: "ghost", onClick: e, children: "Cancel" }),
        /* @__PURE__ */ a(
          H,
          {
            disabled: o.length === 0,
            onClick: () => {
              n(), e();
            },
            children: "Update"
          }
        )
      ] }),
      children: /* @__PURE__ */ a("ul", { className: "divide-y divide-ha-divider", children: o.map((i) => {
        const s = r?.brands.find((l) => l.key === i.brand);
        return /* @__PURE__ */ a("li", { className: "py-2.5 flex items-center justify-between gap-3 text-sm", children: [
          /* @__PURE__ */ a("div", { className: "min-w-0", children: [
            /* @__PURE__ */ a("p", { className: "font-medium truncate", children: i.name }),
            /* @__PURE__ */ a("p", { className: "text-ha-muted truncate", children: s?.brand_name ?? i.brand })
          ] }),
          /* @__PURE__ */ a("div", { className: "text-right shrink-0", children: [
            /* @__PURE__ */ a("p", { children: [
              i.update?.from_version ?? "—",
              " → ",
              i.update?.to_version
            ] }),
            i.update?.channel && /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted", children: Pe[i.update.channel] ?? i.update.channel })
          ] })
        ] }, i.node_id);
      }) })
    }
  );
}, Sl = ({ candidate: e }) => {
  const t = N((s) => s.adoptCandidate), [r, n] = L(!1), [o, i] = L(!1);
  return /* @__PURE__ */ a("article", { className: "flex flex-col rounded-[var(--radius)] border-2 border-dashed border-ha-border bg-ha-card/60 text-ha-text", children: [
    /* @__PURE__ */ a("div", { className: "px-4 pt-4 pb-3 space-y-1 flex-1", children: [
      /* @__PURE__ */ a("div", { className: "flex items-start justify-between gap-3", children: [
        /* @__PURE__ */ a("h3", { className: "text-base font-medium truncate", children: "New OpenHVAC adapter found" }),
        /* @__PURE__ */ a(Hi, { className: "h-5 w-5 text-ha-primary shrink-0" })
      ] }),
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted truncate", children: e.title }),
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted truncate", children: e.host }),
      o && /* @__PURE__ */ a("p", { className: "text-xs text-fault", children: "Couldn't add it. Make sure it's set up in the ESPHome integration first." })
    ] }),
    /* @__PURE__ */ a("footer", { className: "border-t border-ha-divider px-4 py-2.5 min-h-[61px] flex items-center", children: /* @__PURE__ */ a(
      H,
      {
        isLoading: r,
        loadingText: "Adding…",
        onClick: async () => {
          n(!0), i(!1);
          const s = await t(e.entry_id);
          n(!1), s || i(!0);
        },
        children: "Add adapter"
      }
    ) })
  ] });
}, Dr = { twoColumns: 820, threeColumns: 1500 };
function Hl(e) {
  return e >= Dr.threeColumns ? 3 : e >= Dr.twoColumns ? 2 : 1;
}
function Ml() {
  const e = Y(null), [t, r] = L(1);
  return Ae(() => {
    const n = e.current;
    if (!n) return;
    const o = () => r(Hl(n.clientWidth));
    o();
    const i = new ResizeObserver(o);
    return i.observe(n), () => i.disconnect();
  }, []), [e, t];
}
const Vl = {
  restart: { needsNode: !0, render: ({ node: e, close: t }) => /* @__PURE__ */ a(Ms, { node: e, onClose: t }) },
  rollback: { needsNode: !0, render: ({ node: e, close: t }) => /* @__PURE__ */ a(Vs, { node: e, onClose: t }) },
  changelog: {
    needsNode: !0,
    render: ({ node: e, targetVersion: t, close: r }) => /* @__PURE__ */ a(_l, { node: e, targetVersion: t, onClose: r })
  },
  settings: {
    needsNode: !0,
    render: ({ node: e, close: t }) => /* @__PURE__ */ a(Rs, { open: !0, onClose: t, node: e })
  },
  change_ac: {
    needsNode: !0,
    render: ({ node: e, close: t }) => /* @__PURE__ */ a(wl, { nodeId: e.node_id, onClose: t })
  },
  recipe: {
    needsNode: !0,
    render: ({ node: e, close: t }) => /* @__PURE__ */ a(Cl, { nodeId: e.node_id, onClose: t })
  },
  version_history: {
    needsNode: !0,
    render: ({ node: e, close: t }) => /* @__PURE__ */ a(Ll, { nodeId: e.node_id, onClose: t })
  },
  update_all: { needsNode: !1, render: ({ close: e }) => /* @__PURE__ */ a(Al, { onClose: e }) }
}, Tl = () => {
  const { type: e, node: t, targetVersion: r } = N((s) => s.activeModal), n = N((s) => s.setActiveModal);
  if (!e) return null;
  const o = Vl[e];
  if (o.needsNode && !t) return null;
  const i = () => n(null);
  return /* @__PURE__ */ a(P, { children: o.render({ node: t, targetVersion: r, close: i }) });
}, $l = ({
  className: e = "h-5 w-auto",
  size: t
}) => /* @__PURE__ */ a(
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
    children: /* @__PURE__ */ a("g", { id: "linkerlabs-logo", children: [
      /* @__PURE__ */ a(
        "polygon",
        {
          points: "88.388,176.777 0,88.388 88.388,0 117.913,29.525 100.235,47.202 88.388,35.355 35.355,88.388 88.388,141.421 141.421,88.388 126.398,73.365 144.076,55.688 176.777,88.388",
          fill: "currentColor"
        }
      ),
      /* @__PURE__ */ a(
        "polygon",
        {
          points: "244.311,88.388 155.923,176.777 126.398,147.252 144.076,129.574 155.923,141.421 208.956,88.388 155.923,35.355 102.89,88.388 117.913,103.411 100.235,121.089 67.535,88.388 155.923,0",
          fill: "var(--ha-brand)"
        }
      )
    ] })
  }
), Rl = 6, Dl = [
  "fault",
  "no_ac_response",
  "rolled_back",
  "safe_recovery",
  "not_configured"
];
function Fl(e, t) {
  if (e.length === 0) return "";
  const r = [`${e.length} ${e.length === 1 ? "adapter" : "adapters"}`];
  t > 0 && r.push(`${t} ${t === 1 ? "update" : "updates"} ready`);
  const n = e.filter((i) => Dl.includes(i.health)).length;
  n > 0 && r.push(`${n} ${n === 1 ? "needs" : "need"} attention`);
  const o = e.filter((i) => i.health === "offline").length;
  return o > 0 && r.push(`${o} offline`), r.join(" · ");
}
const Pl = ({ narrow: e }) => {
  const t = N((y) => y.fleetNodes), r = N((y) => y.unmanagedCandidates), n = N((y) => y.isLoading), o = N((y) => y.isRefreshing), i = N((y) => y.searchQuery), s = N((y) => y.setSearchQuery), l = N((y) => y.subscribeFleet), c = N((y) => y.refreshFleet), d = N((y) => y.probeNode), u = N((y) => y.setActiveModal), p = Y(null), [m, h] = Ml(), [f, g] = L(!1);
  j(() => {
    let y;
    return l().then(($) => {
      y = $;
    }), d(), () => y?.();
  }, [l, d]), j(() => {
    const y = p.current;
    if (!y) return;
    let $ = y.querySelector("ha-menu-button");
    $ || ($ = document.createElement("ha-menu-button"), y.appendChild($)), $.hass = N.getState().hass, $.narrow = !!e;
  }, [e]);
  const b = X(() => Bt(t), [t]), v = Fl(t, b.length), w = X(() => {
    const y = i.toLowerCase().trim();
    return y ? t.filter(
      ($) => [$.name, $.area, $.host, $.mac, $.brand].some((E) => (E || "").toLowerCase().includes(y))
    ) : t;
  }, [t, i]), x = t.length > Rl, C = h === 1 ? "inline" : "dialog", T = !n && t.length === 0 && r.length === 0;
  return /* @__PURE__ */ a("div", { className: "h-full w-full flex flex-col bg-ha-bg text-ha-text font-sans overflow-hidden", children: [
    /* @__PURE__ */ a(Tl, {}),
    C === "dialog" && /* @__PURE__ */ a(vl, {}),
    /* @__PURE__ */ a(
      "header",
      {
        className: "shrink-0 h-14 flex items-center gap-1 pl-1 pr-2 sm:pr-4 z-10",
        style: { background: "var(--ha-header-bg)", color: "var(--ha-header-text)" },
        children: [
          /* @__PURE__ */ a("div", { ref: p, className: "flex items-center" }),
          /* @__PURE__ */ a("h1", { className: "ml-3 min-w-0 flex items-center gap-2 text-lg font-normal whitespace-nowrap", children: [
            /* @__PURE__ */ a($l, { className: "h-5 w-auto" }),
            /* @__PURE__ */ a("span", { className: "font-medium", children: "LinkerLabs" }),
            /* @__PURE__ */ a("span", { className: "opacity-75", children: "Companion" })
          ] }),
          h > 1 && /* @__PURE__ */ a("span", { className: "ml-4 text-sm opacity-80 truncate min-w-0", children: v }),
          /* @__PURE__ */ a("div", { className: "ml-auto flex items-center gap-1 shrink-0", children: [
            b.length > 0 && /* @__PURE__ */ a(
              "button",
              {
                type: "button",
                onClick: () => u("update_all"),
                className: "h-9 px-3 rounded-full text-sm font-medium whitespace-nowrap hover:bg-[color-mix(in_srgb,currentColor_12%,transparent)] transition-colors",
                children: [
                  "Update all (",
                  b.length,
                  ")"
                ]
              }
            ),
            /* @__PURE__ */ a(
              "button",
              {
                type: "button",
                title: "Check for firmware updates",
                "aria-label": "Check for firmware updates",
                disabled: o,
                onClick: async () => {
                  g(!0);
                  try {
                    await c();
                  } finally {
                    g(!1);
                  }
                },
                className: "h-10 w-10 rounded-full flex items-center justify-center hover:bg-[color-mix(in_srgb,currentColor_12%,transparent)] transition-colors disabled:opacity-60",
                children: /* @__PURE__ */ a(Mi, { className: _("h-6 w-6", (o || f) && "animate-spin") })
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ a("main", { className: "flex-1 w-full overflow-y-auto overflow-x-hidden", children: /* @__PURE__ */ a("div", { ref: m, className: "p-4 sm:p-6 space-y-4 pb-24", children: [
      v && h === 1 && /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: v }),
      x && /* @__PURE__ */ a("div", { className: "relative max-w-md", children: [
        /* @__PURE__ */ a(qt, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-ha-muted" }),
        /* @__PURE__ */ a(
          "input",
          {
            type: "search",
            value: i,
            onInput: (y) => s(y.target.value),
            placeholder: "Search adapters",
            "aria-label": "Search adapters",
            className: "w-full h-10 pl-10 pr-3 text-sm bg-ha-card border border-ha-border rounded-full text-ha-text placeholder:text-ha-muted focus:outline-none focus:border-ha-primary"
          }
        )
      ] }),
      n && t.length === 0 ? /* @__PURE__ */ a("div", { className: "flex items-center justify-center gap-2 py-24 text-ha-muted", children: [
        /* @__PURE__ */ a(Q, { className: "h-5 w-5 animate-spin" }),
        /* @__PURE__ */ a("span", { className: "text-sm", children: "Loading adapters…" })
      ] }) : T ? /* @__PURE__ */ a("div", { className: "text-center py-20 px-6 max-w-md mx-auto space-y-2", children: [
        /* @__PURE__ */ a(Vt, { className: "h-12 w-12 mx-auto text-ha-muted" }),
        /* @__PURE__ */ a("p", { className: "text-base font-medium", children: "No OpenHVAC adapters yet" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: "Plug an adapter into your indoor unit and add it when Home Assistant discovers it. It will show up here automatically." })
      ] }) : /* @__PURE__ */ a(P, { children: [
        /* @__PURE__ */ a(
          "div",
          {
            className: "grid gap-4",
            style: {
              gridTemplateColumns: `repeat(${h}, minmax(0, 1fr))`,
              alignItems: h === 1 ? "start" : "stretch"
            },
            children: [
              r.map((y) => /* @__PURE__ */ a(Sl, { candidate: y }, y.entry_id)),
              w.map((y) => /* @__PURE__ */ a(fl, { nodeId: y.node_id, detailMode: C }, y.node_id))
            ]
          }
        ),
        x && w.length === 0 && /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted text-center py-8", children: [
          'No adapters match "',
          i,
          '".'
        ] })
      ] })
    ] }) })
  ] });
}, Ol = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:var(--oh-font);font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}h1,h2,h3,h4{font-weight:500;letter-spacing:.005em}:host,.ha-react-app-root,.ha-react-portal-root{font-variant-numeric:tabular-nums;text-rendering:optimizeLegibility}.\\!container{width:100%!important}.container{width:100%}@media(min-width:640px){.\\!container{max-width:640px!important}.container{max-width:640px}}@media(min-width:768px){.\\!container{max-width:768px!important}.container{max-width:768px}}@media(min-width:1024px){.\\!container{max-width:1024px!important}.container{max-width:1024px}}@media(min-width:1280px){.\\!container{max-width:1280px!important}.container{max-width:1280px}}@media(min-width:1536px){.\\!container{max-width:1536px!important}.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.pointer-events-none{pointer-events:none}.visible{visibility:visible}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.inset-0{inset:0}.-bottom-1{bottom:-.25rem}.-right-1{right:-.25rem}.bottom-0{bottom:0}.bottom-1\\.5{bottom:.375rem}.bottom-4{bottom:1rem}.bottom-full{bottom:100%}.left-0{left:0}.left-2{left:.5rem}.left-3{left:.75rem}.left-4{left:1rem}.right-0{right:0}.right-1\\.5{right:.375rem}.right-2\\.5{right:.625rem}.right-3{right:.75rem}.right-4{right:1rem}.top-1\\/2{top:50%}.top-3{top:.75rem}.top-4{top:1rem}.top-full{top:100%}.z-10{z-index:10}.z-20{z-index:20}.z-30{z-index:30}.z-50{z-index:50}.m-0{margin:0}.m-2{margin:.5rem}.-mx-1{margin-left:-.25rem;margin-right:-.25rem}.-mx-2{margin-left:-.5rem;margin-right:-.5rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-auto{margin-top:auto;margin-bottom:auto}.-mr-1{margin-right:-.25rem}.-mt-1{margin-top:-.25rem}.mb-1{margin-bottom:.25rem}.mb-2{margin-bottom:.5rem}.mb-2\\.5{margin-bottom:.625rem}.mb-4{margin-bottom:1rem}.ml-1\\.5{margin-left:.375rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.ml-4{margin-left:1rem}.ml-auto{margin-left:auto}.mr-1\\.5{margin-right:.375rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-1\\.5{margin-top:.375rem}.mt-2{margin-top:.5rem}.mt-auto{margin-top:auto}.box-content{box-sizing:content-box}.line-clamp-2{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}.block{display:block}.inline-block{display:inline-block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.h-1\\.5{height:.375rem}.h-10{height:2.5rem}.h-12{height:3rem}.h-14{height:3.5rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-7{height:1.75rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-\\[18px\\]{height:18px}.h-\\[min\\(58vh\\,520px\\)\\]{height:min(58vh,520px)}.h-\\[min\\(72vh\\,760px\\)\\]{height:min(72vh,760px)}.h-full{height:100%}.h-px{height:1px}.h-screen{height:100vh}.max-h-64{max-height:16rem}.max-h-\\[50vh\\]{max-height:50vh}.max-h-\\[calc\\(100dvh-1\\.5rem\\)\\]{max-height:calc(100dvh - 1.5rem)}.max-h-\\[calc\\(100vh-1\\.5rem\\)\\]{max-height:calc(100vh - 1.5rem)}.min-h-0{min-height:0px}.min-h-5{min-height:1.25rem}.min-h-\\[260px\\]{min-height:260px}.min-h-\\[36px\\]{min-height:36px}.min-h-\\[40px\\]{min-height:40px}.min-h-\\[61px\\]{min-height:61px}.min-h-\\[min\\(58vh\\,520px\\)\\]{min-height:min(58vh,520px)}.min-h-\\[min\\(72vh\\,760px\\)\\]{min-height:min(72vh,760px)}.min-h-full{min-height:100%}.w-1\\.5{width:.375rem}.w-10{width:2.5rem}.w-12{width:3rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-20{width:5rem}.w-24{width:6rem}.w-28{width:7rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-40{width:10rem}.w-5{width:1.25rem}.w-6{width:1.5rem}.w-7{width:1.75rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-\\[3px\\]{width:3px}.w-auto{width:auto}.w-full{width:100%}.w-max{width:-moz-max-content;width:max-content}.min-w-0{min-width:0px}.min-w-\\[140px\\]{min-width:140px}.min-w-\\[220px\\]{min-width:220px}.min-w-\\[8rem\\]{min-width:8rem}.min-w-full{min-width:100%}.max-w-2xl{max-width:42rem}.max-w-4xl{max-width:56rem}.max-w-6xl{max-width:72rem}.max-w-full{max-width:100%}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-sm{max-width:24rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.grow{flex-grow:1}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-0\\.5{--tw-translate-x: .125rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-3\\.5{--tw-translate-x: .875rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-\\[18px\\]{--tw-translate-x: 18px;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.-rotate-90{--tw-rotate: -90deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-ew-resize{cursor:ew-resize}.cursor-nesw-resize{cursor:nesw-resize}.cursor-not-allowed{cursor:not-allowed}.cursor-ns-resize{cursor:ns-resize}.cursor-nwse-resize{cursor:nwse-resize}.cursor-pointer{cursor:pointer}.touch-none{touch-action:none}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-text{-webkit-user-select:text;-moz-user-select:text;user-select:text}.resize{resize:both}.break-inside-avoid{-moz-column-break-inside:avoid;break-inside:avoid}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-end{align-items:flex-end}.items-center{align-items:center}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-4{gap:1rem}.gap-5{gap:1.25rem}.gap-\\[2px\\]{gap:2px}.gap-x-2{-moz-column-gap:.5rem;column-gap:.5rem}.gap-x-4{-moz-column-gap:1rem;column-gap:1rem}.gap-y-1{row-gap:.25rem}.gap-y-3{row-gap:.75rem}.space-y-0\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.125rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.125rem * var(--tw-space-y-reverse))}.space-y-1>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.25rem * var(--tw-space-y-reverse))}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-2\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.625rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.625rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.space-y-6>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.5rem * var(--tw-space-y-reverse))}.divide-y>:not([hidden])~:not([hidden]){--tw-divide-y-reverse: 0;border-top-width:calc(1px * calc(1 - var(--tw-divide-y-reverse)));border-bottom-width:calc(1px * var(--tw-divide-y-reverse))}.divide-ha-divider>:not([hidden])~:not([hidden]){--tw-divide-opacity: 1;border-color:color-mix(in srgb,var(--ha-divider) calc(var(--tw-divide-opacity, 1) * 100%),transparent)}.self-start{align-self:flex-start}.self-end{align-self:flex-end}.self-center{align-self:center}.overflow-auto{overflow:auto}.overflow-hidden{overflow:hidden}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overflow-x-hidden{overflow-x:hidden}.overflow-y-hidden{overflow-y:hidden}.overscroll-contain{overscroll-behavior:contain}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre{white-space:pre}.whitespace-pre-wrap{white-space:pre-wrap}.break-words{overflow-wrap:break-word}.break-all{word-break:break-all}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:1rem}.rounded-\\[1px\\]{border-radius:1px}.rounded-\\[var\\(--radius\\)\\]{border-radius:var(--radius)}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-xl{border-radius:.75rem}.rounded-t-\\[var\\(--radius\\)\\]{border-top-left-radius:var(--radius);border-top-right-radius:var(--radius)}.rounded-br-sm{border-bottom-right-radius:calc(var(--radius) - 4px)}.border{border-width:1px}.border-0{border-width:0px}.border-2{border-width:2px}.border-b{border-bottom-width:1px}.border-b-2{border-bottom-width:2px}.border-r-2{border-right-width:2px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-border{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-fault\\/20{border-color:color-mix(in srgb,var(--oh-fault) 20%,transparent)}.border-fault\\/30{border-color:color-mix(in srgb,var(--oh-fault) 30%,transparent)}.border-fault\\/40{border-color:color-mix(in srgb,var(--oh-fault) 40%,transparent)}.border-ha-border{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-ha-border\\/60{border-color:color-mix(in srgb,var(--ha-card-border) 60%,transparent)}.border-ha-border\\/80{border-color:color-mix(in srgb,var(--ha-card-border) 80%,transparent)}.border-ha-divider{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-divider) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-ha-divider\\/60{border-color:color-mix(in srgb,var(--ha-divider) 60%,transparent)}.border-ha-muted\\/50{border-color:color-mix(in srgb,var(--ha-text-secondary) 50%,transparent)}.border-ha-primary{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-info{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--oh-info) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-info\\/30{border-color:color-mix(in srgb,var(--oh-info) 30%,transparent)}.border-info\\/40{border-color:color-mix(in srgb,var(--oh-info) 40%,transparent)}.border-ok{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--oh-ok) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-ok\\/30{border-color:color-mix(in srgb,var(--oh-ok) 30%,transparent)}.border-transparent{border-color:transparent}.border-warn{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--oh-warn) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-warn\\/20{border-color:color-mix(in srgb,var(--oh-warn) 20%,transparent)}.border-warn\\/30{border-color:color-mix(in srgb,var(--oh-warn) 30%,transparent)}.border-warn\\/40{border-color:color-mix(in srgb,var(--oh-warn) 40%,transparent)}.bg-\\[\\#070a11\\]{--tw-bg-opacity: 1;background-color:rgb(7 10 17 / var(--tw-bg-opacity, 1))}.bg-black\\/80{background-color:#000c}.bg-card{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-current{background-color:currentColor}.bg-destructive,.bg-fault{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-fault) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-fault\\/10{background-color:color-mix(in srgb,var(--oh-fault) 10%,transparent)}.bg-fault\\/20{background-color:color-mix(in srgb,var(--oh-fault) 20%,transparent)}.bg-ha-bg{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-bg) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-border{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-card{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-card-subtle{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-subtle) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-card-subtle\\/40{background-color:color-mix(in srgb,var(--ha-card-subtle) 40%,transparent)}.bg-ha-card-subtle\\/60{background-color:color-mix(in srgb,var(--ha-card-subtle) 60%,transparent)}.bg-ha-card\\/60{background-color:color-mix(in srgb,var(--ha-card) 60%,transparent)}.bg-ha-divider{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-divider) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-muted{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-primary{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-primary\\/10{background-color:color-mix(in srgb,var(--ha-primary) 10%,transparent)}.bg-info{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-info) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-info\\/10{background-color:color-mix(in srgb,var(--oh-info) 10%,transparent)}.bg-info\\/15{background-color:color-mix(in srgb,var(--oh-info) 15%,transparent)}.bg-info\\/20{background-color:color-mix(in srgb,var(--oh-info) 20%,transparent)}.bg-info\\/5{background-color:color-mix(in srgb,var(--oh-info) 5%,transparent)}.bg-ok{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-ok) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ok\\/10{background-color:color-mix(in srgb,var(--oh-ok) 10%,transparent)}.bg-primary{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-secondary{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-subtle) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-transparent{background-color:transparent}.bg-warn{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-warn) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-warn\\/10{background-color:color-mix(in srgb,var(--oh-warn) 10%,transparent)}.bg-warn\\/15{background-color:color-mix(in srgb,var(--oh-warn) 15%,transparent)}.bg-warn\\/20{background-color:color-mix(in srgb,var(--oh-warn) 20%,transparent)}.bg-white{--tw-bg-opacity: 1;background-color:rgb(255 255 255 / var(--tw-bg-opacity, 1))}.bg-gradient-to-br{background-image:linear-gradient(to bottom right,var(--tw-gradient-stops))}.from-warn\\/10{--tw-gradient-from: color-mix(in srgb, var(--oh-warn) 10% , transparent) var(--tw-gradient-from-position);--tw-gradient-to: rgb(255 255 255 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.via-ha-card{--tw-gradient-to: color-mix(in srgb, var(--ha-card) 0% , transparent) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), color-mix(in srgb, var(--ha-card) 100% , transparent) var(--tw-gradient-via-position), var(--tw-gradient-to)}.to-ha-card{--tw-gradient-to: color-mix(in srgb, var(--ha-card) 100% , transparent) var(--tw-gradient-to-position)}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1{padding:.25rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-2\\.5{padding:.625rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-6{padding-left:1.5rem;padding-right:1.5rem}.px-8{padding-left:2rem;padding-right:2rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-12{padding-top:3rem;padding-bottom:3rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-2\\.5{padding-top:.625rem;padding-bottom:.625rem}.py-20{padding-top:5rem;padding-bottom:5rem}.py-24{padding-top:6rem;padding-bottom:6rem}.py-3{padding-top:.75rem;padding-bottom:.75rem}.py-4{padding-top:1rem;padding-bottom:1rem}.py-6{padding-top:1.5rem;padding-bottom:1.5rem}.py-8{padding-top:2rem;padding-bottom:2rem}.pb-1{padding-bottom:.25rem}.pb-2{padding-bottom:.5rem}.pb-24{padding-bottom:6rem}.pb-3{padding-bottom:.75rem}.pl-1{padding-left:.25rem}.pl-10{padding-left:2.5rem}.pl-3{padding-left:.75rem}.pl-5{padding-left:1.25rem}.pl-7{padding-left:1.75rem}.pr-1{padding-right:.25rem}.pr-2{padding-right:.5rem}.pr-3{padding-right:.75rem}.pr-6{padding-right:1.5rem}.pr-8{padding-right:2rem}.pt-0{padding-top:0}.pt-0\\.5{padding-top:.125rem}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.pt-4{padding-top:1rem}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.font-sans{font-family:var(--oh-font)}.text-\\[11\\.5px\\]{font-size:11.5px}.text-base{font-size:16px;line-height:24px}.text-lg{font-size:20px;line-height:28px}.text-sm{font-size:14px;line-height:20px}.text-xs{font-size:12px;line-height:16px}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.capitalize{text-transform:capitalize}.italic{font-style:italic}.tabular-nums{--tw-numeric-spacing: tabular-nums;font-variant-numeric:var(--tw-ordinal) var(--tw-slashed-zero) var(--tw-numeric-figure) var(--tw-numeric-spacing) var(--tw-numeric-fraction)}.leading-none{line-height:1}.leading-relaxed{line-height:1.625}.leading-tight{line-height:1.25}.tracking-tight{letter-spacing:-.025em}.tracking-wider{letter-spacing:.05em}.tracking-widest{letter-spacing:.1em}.text-card-foreground{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-destructive-foreground{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.text-fault{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-fault) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-fault\\/60{color:color-mix(in srgb,var(--oh-fault) 60%,transparent)}.text-fault\\/80{color:color-mix(in srgb,var(--oh-fault) 80%,transparent)}.text-foreground{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-ha-muted{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-ha-muted\\/50{color:color-mix(in srgb,var(--ha-text-secondary) 50%,transparent)}.text-ha-muted\\/60{color:color-mix(in srgb,var(--ha-text-secondary) 60%,transparent)}.text-ha-muted\\/70{color:color-mix(in srgb,var(--ha-text-secondary) 70%,transparent)}.text-ha-muted\\/80{color:color-mix(in srgb,var(--ha-text-secondary) 80%,transparent)}.text-ha-primary{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-ha-text{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-info{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-info) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-muted-foreground{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-ok{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-ok) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-primary{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-primary-foreground{color:var(--text-primary-color, #ffffff)}.text-secondary-foreground{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-200{--tw-text-opacity: 1;color:rgb(226 232 240 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-warn{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-warn) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline{text-decoration-line:underline}.underline-offset-2{text-underline-offset:2px}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.accent-\\[var\\(--ha-primary\\)\\]{accent-color:var(--ha-primary)}.opacity-25{opacity:.25}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-75{opacity:.75}.opacity-80{opacity:.8}.opacity-90{opacity:.9}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-inner{--tw-shadow: inset 0 2px 4px 0 rgb(0 0 0 / .05);--tw-shadow-colored: inset 0 2px 4px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-lg{--tw-shadow: 0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1);--tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[var\\(--ha-shadow\\)\\]{--tw-shadow-color: var(--ha-shadow);--tw-shadow: var(--tw-shadow-colored)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.ring{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(3px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-0{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(0px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-2{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-ha-card{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-card) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-100{transition-duration:.1s}.duration-150{transition-duration:.15s}.duration-300{transition-duration:.3s}.ease-in-out{transition-timing-function:cubic-bezier(.4,0,.2,1)}@keyframes enter{0%{opacity:var(--tw-enter-opacity, 1);transform:translate3d(var(--tw-enter-translate-x, 0),var(--tw-enter-translate-y, 0),0) scale3d(var(--tw-enter-scale, 1),var(--tw-enter-scale, 1),var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity, 1);transform:translate3d(var(--tw-exit-translate-x, 0),var(--tw-exit-translate-y, 0),0) scale3d(var(--tw-exit-scale, 1),var(--tw-exit-scale, 1),var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))}}.animate-in{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.fade-in{--tw-enter-opacity: 0}.zoom-in-95{--tw-enter-scale: .95}.duration-100{animation-duration:.1s}.duration-150{animation-duration:.15s}.duration-300{animation-duration:.3s}.ease-in-out{animation-timing-function:cubic-bezier(.4,0,.2,1)}.running{animation-play-state:running}.paused{animation-play-state:paused}.\\[column-gap\\:40px\\]{-moz-column-gap:40px;column-gap:40px}.\\[column-width\\:340px\\]{-moz-column-width:340px;column-width:340px}.\\[contain-intrinsic-size\\:auto_15px\\]{contain-intrinsic-size:auto 15px}.\\[contain\\:layout_paint_style\\]{contain:layout paint style}.\\[content-visibility\\:auto\\]{content-visibility:auto}.\\[scrollbar-width\\:none\\]{scrollbar-width:none}:host{display:block;box-sizing:border-box}:host(openhvac-panel){display:flex;flex-direction:column;width:100%;height:100%;height:100dvh;overflow:hidden;box-sizing:border-box}:host(openhvac-card){display:block;width:100%;box-sizing:border-box}:host,:root,.ha-react-app-root,.ha-react-portal-root,.openhvac-scope,#ha-portal-root{--radius: var(--ha-card-border-radius, 12px);--ha-bg: var(--primary-background-color, #fafafa);--ha-card: var(--card-background-color, var(--ha-card-background, #ffffff));--ha-card-subtle: var(--secondary-background-color, #e5e5e5);--ha-card-border: var(--ha-card-border-color, var(--divider-color, rgba(0, 0, 0, .12)));--ha-divider: var(--divider-color, rgba(0, 0, 0, .12));--ha-primary: var(--primary-color, #03a9f4);--ha-brand: #0ea5e9;--ha-text-primary: var(--primary-text-color, #212121);--ha-text-secondary: var(--secondary-text-color, #727272);--ha-header-bg: var(--app-header-background-color, var(--ha-primary));--ha-header-text: var(--app-header-text-color, var(--text-primary-color, #ffffff));--ha-shadow: var(--ha-card-box-shadow, none);--oh-ok: var(--success-color, #43a047);--oh-warn: var(--warning-color, #ffa600);--oh-fault: var(--error-color, #db4437);--oh-info: var(--info-color, #039be5);--ha-success: var(--oh-ok);--ha-warning: var(--oh-warn);--ha-error: var(--oh-fault);font-size:14px;line-height:1.5;--oh-font: Roboto, "Noto", -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Arial, sans-serif;font-family:var(--oh-font);color:var(--ha-text-primary);background-color:var(--ha-bg);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.ha-react-app-root{width:100%;min-height:100%;box-sizing:border-box}:host(openhvac-panel) .ha-react-app-root{height:100%;display:flex;flex-direction:column;overflow:hidden}*,*:before,*:after{box-sizing:border-box}:host,.ha-react-app-root,main{scrollbar-width:thin;scrollbar-color:var(--ha-divider) transparent}.font-terminal{font-family:ui-monospace,SFMono-Regular,SF Mono,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:"liga" 0,"calt" 0;letter-spacing:-.01em}::-webkit-scrollbar{width:8px;height:8px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:var(--ha-divider);border-radius:4px}::-webkit-scrollbar-thumb:hover{background:var(--ha-text-secondary)}.prose-ha{color:var(--ha-text-primary);line-height:1.6}.prose-ha h1{font-size:.95rem;font-weight:700;color:var(--ha-text-primary);margin-bottom:.5rem}.prose-ha h2{font-size:.85rem;font-weight:700;color:var(--ha-primary);margin-top:.75rem;margin-bottom:.35rem}.prose-ha h3{font-size:.8rem;font-weight:600;color:var(--ha-text-primary);margin-top:.5rem;margin-bottom:.25rem}.prose-ha p{margin-bottom:.5rem;color:var(--ha-text-secondary);font-size:.75rem}.prose-ha ul{list-style-type:disc;padding-left:1.25rem;margin-bottom:.5rem;display:flex;flex-direction:column;gap:.25rem}.prose-ha li{font-size:.75rem;color:var(--ha-text-secondary)}.prose-ha code{padding:.15rem .35rem;border-radius:.25rem;background:var(--ha-card-subtle);color:var(--oh-warn);font-family:monospace;font-size:.75rem}.prose-ha pre{padding:.75rem;border-radius:.5rem;background:var(--ha-card-subtle);border:1px solid var(--ha-card-border);overflow-x:auto;margin:.5rem 0;font-family:monospace;font-size:.75rem}.prose-ha a{color:var(--ha-primary);text-decoration:underline}.prose-ha strong{color:var(--ha-text-primary);font-weight:600}[data-device-offline=true] button:not(.allow-offline),[data-device-offline=true] [role=button]:not(.allow-offline),[data-device-offline=true] input,[data-device-offline=true] select{pointer-events:none;opacity:.5}@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.01ms!important;transition-duration:.01ms!important}}@keyframes presence-ring{0%{box-shadow:0 0 color-mix(in srgb,currentColor 55%,transparent)}70%{box-shadow:0 0 0 7px transparent}to{box-shadow:0 0 0 0 transparent}}.presence-dot[data-pulse=slow]{animation:presence-ring 2.4s ease-out infinite}.presence-dot[data-pulse=fast]{animation:presence-ring 1s ease-out infinite}[data-resizing=true]{box-shadow:none!important;-webkit-user-select:none;-moz-user-select:none;user-select:none}[data-resizing=true] *:not([data-edge]){pointer-events:none;transition:none!important}.placeholder\\:text-ha-muted::-moz-placeholder{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.placeholder\\:text-ha-muted::placeholder{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.placeholder\\:text-ha-muted\\/60::-moz-placeholder{color:color-mix(in srgb,var(--ha-text-secondary) 60%,transparent)}.placeholder\\:text-ha-muted\\/60::placeholder{color:color-mix(in srgb,var(--ha-text-secondary) 60%,transparent)}.hover\\:border-ha-border\\/80:hover{border-color:color-mix(in srgb,var(--ha-card-border) 80%,transparent)}.hover\\:border-ha-primary:hover{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.hover\\:border-ha-primary\\/60:hover{border-color:color-mix(in srgb,var(--ha-primary) 60%,transparent)}.hover\\:bg-\\[color-mix\\(in_srgb\\,currentColor_12\\%\\,transparent\\)\\]:hover{background-color:color-mix(in srgb,currentColor 12%,transparent)}.hover\\:bg-destructive\\/80:hover{background-color:color-mix(in srgb,var(--oh-fault) 80%,transparent)}.hover\\:bg-destructive\\/90:hover{background-color:color-mix(in srgb,var(--oh-fault) 90%,transparent)}.hover\\:bg-fault\\/30:hover{background-color:color-mix(in srgb,var(--oh-fault) 30%,transparent)}.hover\\:bg-fault\\/90:hover{background-color:color-mix(in srgb,var(--oh-fault) 90%,transparent)}.hover\\:bg-ha-border:hover{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.hover\\:bg-ha-border\\/60:hover{background-color:color-mix(in srgb,var(--ha-card-border) 60%,transparent)}.hover\\:bg-ha-card-subtle:hover{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-subtle) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.hover\\:bg-ha-card-subtle\\/40:hover{background-color:color-mix(in srgb,var(--ha-card-subtle) 40%,transparent)}.hover\\:bg-ha-card-subtle\\/50:hover{background-color:color-mix(in srgb,var(--ha-card-subtle) 50%,transparent)}.hover\\:bg-info\\/90:hover{background-color:color-mix(in srgb,var(--oh-info) 90%,transparent)}.hover\\:bg-ok:hover{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-ok) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.hover\\:bg-primary\\/80:hover{background-color:color-mix(in srgb,var(--ha-primary) 80%,transparent)}.hover\\:bg-primary\\/90:hover{background-color:color-mix(in srgb,var(--ha-primary) 90%,transparent)}.hover\\:bg-secondary\\/80:hover{background-color:color-mix(in srgb,var(--ha-card-subtle) 80%,transparent)}.hover\\:bg-warn\\/90:hover{background-color:color-mix(in srgb,var(--oh-warn) 90%,transparent)}.hover\\:text-fault:hover{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-fault) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.hover\\:text-ha-text:hover{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.hover\\:text-info:hover{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-info) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:opacity-90:hover{opacity:.9}.focus\\:border-ha-primary:focus{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-1:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-ha-primary:focus{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus\\:ring-ha-primary\\/30:focus{--tw-ring-color: color-mix(in srgb, var(--ha-primary) 30% , transparent)}.focus\\:ring-info:focus{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--oh-info) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus\\:ring-ring:focus{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-1:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-2:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ha-primary:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus-visible\\:ring-offset-1:focus-visible{--tw-ring-offset-width: 1px}.focus-visible\\:ring-offset-ha-card:focus-visible{--tw-ring-offset-color: color-mix(in srgb, var(--ha-card) 100% , transparent)}.active\\:bg-fault\\/40:active{background-color:color-mix(in srgb,var(--oh-fault) 40%,transparent)}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-default:disabled{cursor:default}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-40:disabled{opacity:.4}.disabled\\:opacity-50:disabled{opacity:.5}.disabled\\:opacity-60:disabled{opacity:.6}.disabled\\:hover\\:border-ha-border:hover:disabled{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.disabled\\:hover\\:bg-transparent:hover:disabled{background-color:transparent}@media(min-width:640px){.sm\\:right-4{right:1rem}.sm\\:top-4{top:1rem}.sm\\:mt-0{margin-top:0}.sm\\:line-clamp-none{overflow:visible;display:block;-webkit-box-orient:horizontal;-webkit-line-clamp:none}.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:h-10{height:2.5rem}.sm\\:h-8{height:2rem}.sm\\:max-h-\\[56vh\\]{max-height:56vh}.sm\\:max-h-\\[calc\\(100dvh-3rem\\)\\]{max-height:calc(100dvh - 3rem)}.sm\\:max-h-\\[calc\\(100vh-3rem\\)\\]{max-height:calc(100vh - 3rem)}.sm\\:min-h-\\[360px\\]{min-height:360px}.sm\\:w-10{width:2.5rem}.sm\\:min-w-\\[200px\\]{min-width:200px}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:gap-1\\.5{gap:.375rem}.sm\\:gap-2{gap:.5rem}.sm\\:gap-3{gap:.75rem}.sm\\:gap-4{gap:1rem}.sm\\:space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:self-center{align-self:center}.sm\\:rounded-xl{border-radius:.75rem}.sm\\:p-3{padding:.75rem}.sm\\:p-4{padding:1rem}.sm\\:p-6{padding:1.5rem}.sm\\:p-\\[18px\\]{padding:18px}.sm\\:px-2\\.5{padding-left:.625rem;padding-right:.625rem}.sm\\:px-4{padding-left:1rem;padding-right:1rem}.sm\\:py-16{padding-top:4rem;padding-bottom:4rem}.sm\\:py-3\\.5{padding-top:.875rem;padding-bottom:.875rem}.sm\\:pb-4{padding-bottom:1rem}.sm\\:pr-4{padding-right:1rem}.sm\\:pt-3{padding-top:.75rem}.sm\\:text-left{text-align:left}.sm\\:text-\\[12px\\]{font-size:12px}.sm\\:text-base{font-size:16px;line-height:24px}.sm\\:text-sm{font-size:14px;line-height:20px}.sm\\:text-xs{font-size:12px;line-height:16px}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:p-6{padding:1.5rem}}@media(min-width:1024px){.lg\\:inline{display:inline}}.\\[\\&\\:\\:-webkit-scrollbar\\]\\:hidden::-webkit-scrollbar{display:none}', El = Bn({
  component: Pl,
  styles: Ol,
  onHassChange: (e) => N.getState().setHass(e)
});
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", El);
} catch {
}
export {
  En as HassErrorBoundary,
  El as OpenHVACPanel,
  da as PortalContext,
  On as PortalProvider,
  In as adoptStylesheet,
  zn as createAdoptedStylesheet,
  Bn as createHassElement,
  Pn as usePortalContainer
};
