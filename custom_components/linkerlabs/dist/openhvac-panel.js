var T, Mr, le, yt, Ge, Vr, je, $r, Vt, kt, Tr, tt = Symbol.for("pv"), Xe = {}, qe = [], Ba = /^m(i|n|o|s|text|space)$/, rt = Array.isArray, at = qe.slice, ce = Object.assign;
function fe(e) {
  e && e.parentNode && e.remove();
}
function ke(e, t, r) {
  var n, o, i, s = {}, l = arguments.length;
  for (i in t) i == "key" ? n = t[i] : i == "ref" && typeof e != "function" ? o = t[i] : s[i] = t[i];
  return l > 2 && (s.children = l > 3 ? at.call(arguments, 2) : r), be(e, s, n, o, null);
}
function ja(e, t, r) {
  var n, o, i, s = ce({}, e.props), l = arguments.length;
  for (i in t) i == "key" ? n = t[i] : i == "ref" && typeof e.type != "function" ? o = t[i] : s[i] = t[i];
  return l > 2 && (s.children = l > 3 ? at.call(arguments, 2) : r), be(e.type, s, n !== void 0 ? n : e.key, o !== void 0 ? o : e.ref, null);
}
function be(e, t, r, n, o) {
  var i = { type: e, props: t, key: r, ref: n, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: tt, __v: o || ++Mr, __i: -1, __u: 0 };
  return !o && T.vnode && T.vnode(i), i;
}
function Ua() {
  return { current: null };
}
function z(e) {
  return e.children;
}
function re(e, t) {
  this.props = e, this.context = t, this.__g = 0;
}
function ue(e, t) {
  if (t == null) return e.__ && ue(e.__, e.__i + 1);
  for (var r; t < e.__k.length; t++) if ((r = e.__k[t]) && r.__e) return r.__e;
  return typeof e.type != "function" || e.props.__P ? null : ue(e);
}
function Wa(e) {
  var t, r = e.__v, n = r.__e, o = [], i = [], s = e.__P;
  s && ((t = ce({ constructor: tt }, r)).__v = r.__v + 1, T.vnode && T.vnode(t), $t(s, t, r, e.__n, s.namespaceURI, 32 & r.__u ? [n] : null, o, n || ue(r), 32 & r.__u, i), t.__v = r.__v, t.__.__k[t.__i] = t, Er(o, t, i), r.__ = r.__e = null, t.__e != n && Rr(t));
}
function Rr(e) {
  if ((e = e.__) && e.__c && !e.props.__P) return e.__e = null, e.__k.some(function(t) {
    return t && (e.__e = t.__e);
  }), Rr(e);
}
function Nt(e) {
  (8 & e.__g || (e.__g |= 8, le.push(e), Ge++)) && yt == T.debounceRendering || ((yt = T.debounceRendering) || queueMicrotask)(Dr);
}
function Dr() {
  try {
    for (var e, t = 1; le.length; ) le.length > t && le.sort(Vr), e = le.shift(), t = le.length, 8 & e.__g && Wa(e);
  } finally {
    (Ge = le.length) && (yt || queueMicrotask)(Dr);
  }
}
function Pr(e, t, r, n, o, i, s, l, c, d, u) {
  var f, p, h, m, g, b, v = n.__k || qe, x = t.length;
  for (c = Za(r, t, v, c, x), f = 0; f < x; f++) (h = r.__k[f]) != null && (p = ~h.__i && v[h.__i] || Xe, h.__i = f, b = $t(e, h, p, o, i, s, l, c, d, u), m = h.__e, (p.ref != h.ref || 8 & p.__u) && (p.ref && Tt(p.ref, null, h, p), h.ref && u.push(h.ref, h.__c || m, h)), g = g || m, 4 & h.__u ? (c = Or(h, c, e, !p.__v), p.__e && (p.__e = null)) : typeof h.type == "function" && b !== void 0 ? c = b : m && (c = m.nextSibling), h.__u &= -21);
  return r.__e = g, c;
}
function Za(e, t, r, n, o) {
  var i, s, l, c, d, u, f, p, h, m = r.length, g = m, b = 0, v = 0, x = e.__k = Array(o);
  for (i = 0; i < o; i++) (s = t[i]) != null && typeof s != "boolean" && typeof s != "function" ? (typeof s != "object" || s.constructor === String ? s = x[i] = be(null, s) : rt(s) ? s = x[i] = be(z, { children: s }) : s.constructor === tt && s.__b ? s = x[i] = be(s.type, s.props, s.key, s.ref, s.__v) : x[i] = s, c = i + b, s.__ = e, s.__b = e.__b + 1, l = null, ~(d = s.__i = Ya(s, r, c, g)) && (g--, (l = r[d]) && (l.__u |= 2)), l && l.__v ? (s.__u |= 16, d == c - 1 ? b-- : d == c + 1 ? b++ : d != c && (d > c ? b-- : b++, v = 1)) : (~d || (o > m ? b-- : o < m && b++), typeof s.type != "function" && (s.__u |= 4))) : x[i] = null;
  if (v) {
    for (u = [], f = [], i = 0; i < o; i++) if ((s = x[i]) && 16 & s.__u) {
      for (b = 0, p = u.length; b < p; ) u[h = b + p >> 1] < s.__i ? b = h + 1 : p = h;
      u[b] = s.__i, f[i] = b + 1;
    }
    for (b = u.length; i--; ) f[i] && (f[i] == b ? b-- : x[i].__u |= 4);
  }
  if (g) for (i = 0; i < m; i++) !(l = r[i]) || 2 & l.__u || (l.__e == n && (n = ue(l)), Rt(l, l));
  return n;
}
function Or(e, t, r, n) {
  var o, i, s, l;
  if (typeof e.type == "function") {
    if (e.props.__P) return t;
    if (o = e.__k) for (i = 0; i < o.length; i++) o[i] && (o[i].__ = e, t = Or(o[i], t, r, !1));
    return t;
  }
  for (t && !t.parentNode && (t = ue(e)) && !t.parentNode && (t = null), s = e.__e, l = t; l && l.nodeType == 8; ) l = l.nextSibling;
  for (s != l && (!n && r.moveBefore && s.parentNode ? r.moveBefore(s, t) : r.insertBefore(s, t || null)), t = s; (t = t && t.nextSibling) && t.nodeType == 8 && !t.data.startsWith("$s"); ) ;
  return t;
}
function ve(e, t) {
  return t = t || [], e != null && typeof e != "boolean" && (rt(e) ? e.some(function(r) {
    ve(r, t);
  }) : t.push(e)), t;
}
function Ya(e, t, r, n) {
  var o, i = e.key, s = e.type, l = t[r], c = l && !(2 & l.__u);
  if (l === null && i == null || c && i == l.key && s == l.type) return r;
  if (n > (c ? 1 : 0)) {
    for (o = r - 1; o >= 0; o--) if ((l = t[o]) && !(2 & l.__u) && i == l.key && s == l.type) return o;
    for (o = r + 1; o < t.length; o++) if ((l = t[o]) && !(2 & l.__u) && i == l.key && s == l.type) return o;
  }
  return -1;
}
function Gt(e, t, r) {
  r == null && (r = ""), t[0] == "-" ? e.setProperty(t, r) : e[t] = r;
}
function Fe(e, t, r, n, o) {
  var i, s;
  if (t == "style") if (typeof r == "string") e.style.cssText = r;
  else {
    if (typeof n == "string" && (e.style.cssText = n = ""), n) for (t in n) r && t in r || Gt(e.style, t);
    if (r) for (t in r) n && r[t] == n[t] || Gt(e.style, t, r[t]);
  }
  else if (t[0] == "o" && t[1] == "n") typeof r != "function" && (r = null), typeof n != "function" && (n = null), (e.__e || (e.__e = {}))[t] = r, r && n || (s = kt[t] || (kt[t] = Ka(t)), (e.__a || (e.__a = {}))[t] = Vt, i = t != (t = t.replace($r, "$1")), (t = t.slice(2))[0] < "a" && (t = t.toLowerCase()), r ? e.addEventListener(t, s, i) : e.removeEventListener(t, s, i));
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
function Ka(e) {
  return function(t) {
    var r = this.__e;
    if (r) {
      if (r = r[e], t[je] == null) t[je] = Vt++;
      else if (t[je] < this.__a[e]) return;
      return r(T.event ? T.event(t) : t);
    }
  };
}
function $t(e, t, r, n, o, i, s, l, c, d) {
  var u, f, p, h, m, g, b, v, x, _, L, H, y, V, P, $, k, E, D = t.type;
  if (t.constructor !== tt) return null;
  128 & r.__u && (c = 32 & r.__u, u = r.__c.__z) && (t.__u |= c, f = i = [], u.nodeType == 8 ? l = Ue(u, i) : i.push(u), l = i[0] || l), (u = T.__b) && u(t);
  e: if (typeof D == "function") {
    p = s.length;
    try {
      if (v = t.props, x = (u = D.prototype) && u.render, _ = (u = D.contextType) && n[u.__c], L = u ? _ ? _.props.value : u.__ : n, (h = r.__c) ? (t.__c = h, 2 & h.__g && (h.__g |= 1)) : (x ? t.__c = h = new D(v, L) : (t.__c = h = new re(v, L), h.constructor = D, h.render = Xa), _ && _.sub(h), h.state || (h.state = {}), h.__n = n, h.__g |= 8, h.__h = [], h.__k = []), x && (h.__s || (h.__s = h.state), D.getDerivedStateFromProps && (h.__s == h.state && (h.__s = ce({}, h.__s)), ce(h.__s, D.getDerivedStateFromProps(v, h.__s)))), m = h.props, g = h.state, h.__v = t, r.__c) {
        if (v !== m && x && !D.getDerivedStateFromProps && h.componentWillReceiveProps && h.componentWillReceiveProps(v, L), t.__v == r.__v && !(8 & h.__g) || !(4 & h.__g) && h.shouldComponentUpdate && h.shouldComponentUpdate(v, h.__s, L) === !1) {
          t.__v != r.__v && (h.props = v, h.state = h.__s, h.__g &= -9), t.__e = r.__e, t.__k = r.__k, t.__k.some(function(R) {
            R && (R.__ = t);
          }), qe.push.apply(h.__h, h.__k), h.__k = [], h.__h.length && s.push(h), l = ue(r);
          break e;
        }
        h.componentWillUpdate && h.componentWillUpdate(v, h.__s, L), x && h.componentDidUpdate && h.__h.push(function() {
          h.componentDidUpdate(m, g, b);
        });
      } else x && !D.getDerivedStateFromProps && h.componentWillMount && h.componentWillMount(), x && h.componentDidMount && h.__h.push(h.componentDidMount);
      h.context = L, h.props = v, h.__P = e, h.__g &= -5, H = T.__r, y = x ? 25 : 0;
      do
        h.__g &= -9, H && H(t), u = h.render(h.props, h.state = h.__s, h.context);
      while (8 & h.__g && ++y < 25);
      x && (qe.push.apply(h.__h, h.__k), h.__k = []), h.state = h.__s, h.getChildContext && (n = ce({}, n, h.getChildContext())), x && r.__c && h.getSnapshotBeforeUpdate && (b = h.getSnapshotBeforeUpdate(m, g)), V = u && u.type === z && u.key == null ? u.props.children : u, v.__P && (u = l, o = (e = v.__P).namespaceURI, c = i = null, r.props && r.props.__P != e && (r.__k.some(function(R) {
        R && Rt(R, R);
      }), r.__k = null), l = r.__k ? ue(r, 0) : null), l = Pr(e, rt(V) ? V : [V], t, r, n, o, i, s, l, c, d), v.__P && (t.__e = null, l = u), t.__u &= -161, f && f.some(fe), h.__h.length && s.push(h), 1 & h.__g && (h.__g &= -4);
    } catch (R) {
      if (s.length = p, t.__v = null, c || i) if (R && R.then) {
        if (t.__u |= 128 | c, i) {
          for (~(k = i.indexOf(l || void 0)) || (k = i.length); (E = i[k - 1]) && E.nodeType == 8; ) k--;
          for (; k < i.length; k++) if (E = i[k]) if (i[k] = null, P) {
            if (E == $) break;
          } else {
            if (E.nodeType != 8) break;
            E.data.startsWith("$s") && ($ = Ue(P = E));
          }
        }
        if (!P) {
          for (; l && l.nodeType == 8 && l.nextSibling; ) l = l.nextSibling;
          P = l;
        }
        (u = Ue(P = t.__c.__z || (t.__c.__z = P))) ? (t.__e = P, l = u) : t.__e = l, l = l && l.nextSibling;
      } else i && i.some(fe);
      else t.__e = r.__e;
      t.__k || (t.__k = r.__k || []), R && R.then || zr(t), T.__e(R, t, r);
    }
  } else l = t.__e = Ga(r.__e, t, r, n, o, i, s, c, d, e);
  return (u = T.diffed) && u(t), l;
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
function zr(e) {
  e && (e.__c && (e.__c.__g |= 4), e.__k && e.__k.some(zr));
}
function Er(e, t, r) {
  for (var n = 0; n < r.length; ) Tt(r[n++], r[n++], r[n++]);
  T.__c && T.__c(t, e), e.some(function(o) {
    try {
      e = o.__h, o.__h = [], e.some(function(i) {
        i.call(o);
      });
    } catch (i) {
      T.__e(i, o.__v);
    }
  });
}
function Ga(e, t, r, n, o, i, s, l, c, d) {
  var u, f, p, h, m, g, b, v, x = r.props || Xe, _ = t.props, L = t.type;
  if (L == "svg" ? o = "http://www.w3.org/2000/svg" : L == "math" ? o = "http://www.w3.org/1998/Math/MathML" : o || (o = "http://www.w3.org/1999/xhtml"), i) {
    for (u = 0; u < i.length; u++) if ((m = i[u]) && (L ? m.localName == L : m.nodeType == 3)) {
      e = m, i[u] = null;
      break;
    }
  }
  if (!e) {
    if (v = d.ownerDocument || document, !L) return v.createTextNode(_);
    e = v.createElementNS(o, L, _.is ? _ : d), l && (T.__m && T.__m(t, i), l = !1), i = null;
  }
  if (L) {
    if (d = L == "template" && e.content || e, i = L == "textarea" && _.defaultValue != null ? null : i && at.call(d.childNodes), !l && i) for (x = {}, u = 0; u < e.attributes.length; u++) x[(m = e.attributes[u]).name] = m.value;
    for (u in x) m = x[u], u == "dangerouslySetInnerHTML" ? p = m : u == "children" || u in _ || u == "value" && "defaultValue" in _ || u == "checked" && "defaultChecked" in _ || Fe(e, u, null, m, o);
    for (u in _) m = _[u], u == "children" ? h = m : u == "dangerouslySetInnerHTML" ? f = m : u == "value" ? g = m : u == "checked" ? b = m : l && typeof m != "function" || x[u] === m || Fe(e, u, m, x[u], o);
    f ? (l || p && (f.__html == p.__html || f.__html == e.innerHTML) || (e.innerHTML = f.__html), t.__k = []) : (p && (e.textContent = ""), (L == "foreignObject" || o == "http://www.w3.org/1998/Math/MathML" && Ba.test(L)) && (o = "http://www.w3.org/1999/xhtml"), Pr(d, rt(h) ? h : [h], t, r, n, o, i, s, i ? i[0] : r.__k && ue(r, 0), l, c), i && i.some(fe)), l && L != "textarea" || (u = "value", L == "progress" && g == null ? e.removeAttribute(u) : g == null || g === e[u] && (L != "progress" || g) || Fe(e, u, g, x[u], o), u = "checked", b != null && b != e[u] && Fe(e, u, b, x[u], o));
  } else x === _ || l && e.data == _ || (e.data = _);
  return e;
}
function Tt(e, t, r, n) {
  try {
    typeof e == "function" ? t ? t.__x = e(t) || 1 : n && (n = n.__c || n.__e) && (t = n.__x) && (n.__x = null, typeof t == "function" ? t() : e(null)) : e.current = t;
  } catch (o) {
    T.__e(o, r);
  }
}
function Rt(e, t, r) {
  var n, o, i, s;
  if (T.unmount && T.unmount(e), !(n = e.ref) || n.current && n.current != e.__e || Tt(n, null, t, e), n = e.__c) {
    if (n.componentWillUnmount) try {
      n.componentWillUnmount();
    } catch (l) {
      T.__e(l, t);
    }
    n.__P = n.__n = null;
  }
  if (n = e.__k) for (s = 0; s < n.length; s++) n[s] && Rt(n[s], t, typeof e.type != "function" || r && !e.props.__P);
  !r && (n = e.__c) && (n = n.__z) && (o = Ue(n, i = [])) && (n == e.__e && i.some(fe), fe(o), fe(n)), r || fe(e.__e), e.__e = e.__c = e.__ = null;
}
function Xa(e, t, r) {
  return this.constructor(e, r);
}
function Dt(e, t) {
  var r, n, o, i;
  T.__ && T.__(e, t), t.nodeType == 9 && (t = t.documentElement), n = (r = e && 32 & e.__u) ? null : t.__k, t.__k = be(z, { children: [e] }), o = [], i = [], $t(t, t.__k, n || Xe, Xe, t.namespaceURI, n ? null : t.firstChild ? at.call(t.childNodes) : null, o, n ? n.__e : t.firstChild, r, i), Er(o, t.__k, i), t.__k.props.children = null;
}
function qa(e, t) {
  e && typeof e == "object" && (e.__u |= 32), Dt(e, t);
}
function nt(e) {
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
  return t.__c = "__cC" + Tr++, t.__ = e, t.Provider = (t.Consumer = function(r, n) {
    return r.children(n);
  }).contextType = t, t;
}
function Qa(e) {
  return e.children;
}
function Ja(e, t) {
  return be(Qa, { __P: t, children: e });
}
T = { __e: function(e, t, r, n) {
  for (var o, i, s; t = t.__; ) if ((o = t.__c) && !(1 & o.__g)) {
    o.__g |= 4;
    try {
      if ((s = (i = o.constructor) && i.getDerivedStateFromError) && o.setState(i.getDerivedStateFromError(e)), o.componentDidCatch && (o.componentDidCatch(e, n || {}), s = 1), s && 8 & o.__g) return void (o.__g |= 2);
    } catch (l) {
      e = l;
    }
  }
  throw Ge = 0, e;
} }, Mr = 0, re.prototype.setState = function(e, t) {
  var r = this.__s;
  r && r != this.state || (r = this.__s = ce({}, this.state)), typeof e == "function" && (e = e(ce({}, r), this.props)), e && (ce(r, e), this.__v && (t && this.__k.push(t), Nt(this)));
}, re.prototype.forceUpdate = function(e) {
  this.__v && (this.__g |= 4, e && this.__h.push(e), Nt(this));
}, re.prototype.render = z, le = [], Ge = 0, Vr = function(e, t) {
  return e.__v.__b - t.__v.__b;
}, je = Symbol(), $r = /(PointerCapture)$|Capture$/i, Vt = 0, kt = {}, Tr = 0;
var en = Symbol.for("pv"), tn = 0;
function a(e, t, r, n, o, i) {
  t || (t = {});
  var s, l, c = t;
  if ("ref" in c && typeof e != "function") for (l in c = {}, t) l == "ref" ? s = t[l] : c[l] = t[l];
  var d = { type: e, props: c, key: r, ref: s, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: en, __v: --tn, __i: -1, __u: 0 };
  return T.vnode && T.vnode(d), d;
}
var he, Z, ht, Xt, Ct = Object.is, Ne = 0, Fr = [], Lt = [], W = T, qt = W.__b, Qt = W.__r, Jt = W.diffed, er = W.__c, tr = W.unmount, rr = W.__;
function Se(e, t) {
  W.__h && W.__h(Z, e, Ne || t), Ne = 0;
  var r = Z.__H || (Z.__H = { __: [], __h: [] });
  return e >= r.__.length && r.__.push({}), r.__[e];
}
function C(e) {
  return Ne = 1, ot(Ur, e);
}
function ot(e, t, r) {
  var n = Se(he++, 2);
  if (n.t = e, !n.__c && (n.__ = [r ? r(t) : Ur(void 0, t), function(i) {
    var s = (n.__N || n.__)[0], l = n.t(s, i);
    Ct(s, l) || (n.__N = [l, n.__[1]], n.__c.setState({}));
  }], n.__c = Z, !Z.__f)) {
    Z.__f = !0;
    var o = Z.shouldComponentUpdate;
    Z.shouldComponentUpdate = function(i, s, l) {
      var c = this.__H;
      if (!c) return !0;
      var d = !1, u = this.props != i;
      if (c.__.some(function(p) {
        p.__N && (d = !0, Ct(p.__[0], p.__N[0]) || (u = !0));
      }), o) {
        var f = o.call(this, i, s, l);
        return d ? f || u : f;
      }
      return !d || u;
    };
  }
  return n.__;
}
function G(e, t) {
  var r = Se(he++, 3);
  !W.__s && Pt(r.__H, t) && (r.__P = !0, r.__ = e, r.u = t, Z.__H.__h.push(r));
}
function Ae(e, t) {
  var r = Se(he++, 4);
  !W.__s && Pt(r.__H, t) && (r.__P = !1, r.__ = e, r.u = t, Z.__h.push(r));
}
function Y(e) {
  return Ne = 5, J(function() {
    return { current: e };
  }, []);
}
function Ir(e, t, r) {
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
function J(e, t) {
  var r = Se(he++, 7);
  return Pt(r.__H, t) && (r.__ = e(), r.__H = t), r.__;
}
function Q(e, t) {
  return Ne = 8, J(function() {
    return e;
  }, t);
}
function ne(e) {
  var t = Z.context[e.__c], r = Se(he++, 9);
  return r.c = e, t ? (r.__ == null && (r.__ = !0, t.sub(Z)), t.props.value) : e.__;
}
function Br(e, t) {
  W.useDebugValue && W.useDebugValue(t ? t(e) : e);
}
function jr() {
  var e = Se(he++, 11);
  if (!e.__) {
    for (var t = Z.__v; !t.__m && t.__; ) t = t.__;
    var r = t.__m || (t.__m = [0, 0]);
    e.__ = "P" + r[0] + "-" + r[1]++;
  }
  return e.__;
}
function rn() {
  var e;
  do {
    for (; e = Lt.shift(); ) try {
      Te(e);
    } catch (r) {
      W.__e(r, { __: (e = e.__P) && e.__v });
    }
    for (; e = Fr.shift(); ) {
      var t = e.__H;
      if (e.__P && t) try {
        t.__h.some(Te), t.__h.some(St), t.__h = [];
      } catch (r) {
        t.__h = [], W.__e(r, e.__v);
      }
    }
  } while (Lt.length);
}
W.__b = function(e) {
  Z = null, qt && qt(e);
}, W.__ = function(e, t) {
  e && t.__k && t.__k.__m && (e.__m = t.__k.__m), rr && rr(e, t);
}, W.__r = function(e) {
  Qt && Qt(e), he = 0;
  var t = (Z = e.__c).__H;
  t && (ht == Z ? Z.__h = [] : (t.__h.some(Te), t.__h.some(St), he = 0), t.__h = [], t.__.some(function(r) {
    r.__N && (r.__ = r.__N), r.u = r.__N = void 0;
  })), ht = Z;
}, W.diffed = function(e) {
  Jt && Jt(e);
  var t = e.__c;
  t && t.__H && (t.__H.__h.length && nr(Fr.push(t)), t.__H.__.some(function(r) {
    r.u && (r.__H = r.u);
  })), ht = Z = null;
}, W.__c = function(e, t) {
  t.some(function(r) {
    try {
      r.__h.some(Te), r.__h = r.__h.filter(function(n) {
        return !n.__ || St(n);
      });
    } catch (n) {
      r.__h = [function() {
        throw n;
      }];
    }
  }), er && er(e, t);
}, W.unmount = function(e) {
  tr && tr(e);
  var t, r, n = e.__c;
  n && n.__H && (n.__H.__.some(function(o) {
    try {
      if (o.__P && o.__c) {
        if (r === void 0) {
          for (r = e.__; r && (!r.__c || !r.__c.__P); ) r = r.__;
          r = r && r.__c;
        }
        o.__P = r, nr(Lt.push(o));
      } else Te(o);
    } catch (i) {
      t = i;
    }
  }), n.__H = void 0, t && W.__e(t, n.__v));
};
var ar = typeof requestAnimationFrame == "function";
function an(e) {
  var t, r = function() {
    clearTimeout(n), ar && cancelAnimationFrame(t), setTimeout(e);
  }, n = setTimeout(r, 35);
  ar && (t = requestAnimationFrame(r));
}
function nr(e) {
  e != 1 && Xt == W.requestAnimationFrame || ((Xt = W.requestAnimationFrame) || an)(rn);
}
function Te(e) {
  var t = Z, r = e.__c;
  typeof r == "function" && (e.__c = void 0, r()), Z = t;
}
function St(e) {
  var t = Z;
  e.__c = e.__(), Z = t;
}
function Pt(e, t) {
  return !e || e.length != t.length || t.some(function(r, n) {
    return !Ct(r, e[n]);
  });
}
function Ur(e, t) {
  return typeof t == "function" ? t(e) : t;
}
var or = function(e, t, r) {
  return e == null ? null : ve(ve(e).map(t.bind(r)));
}, nn = { map: or, forEach: or, count: function(e) {
  return e ? ve(e).length : 0;
}, only: function(e) {
  var t = ve(e);
  if (t.length != 1) throw "Children.only";
  return t[0];
}, toArray: ve }, Qe = Object.assign;
function At(e, t) {
  for (var r in e) if (r != "__source" && e[r] !== t[r]) return !0;
  for (var n in t) if (n != "__source" && !(n in e)) return !0;
  return !1;
}
var on = /^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;
function sn() {
  function e(t, r) {
    this.props = t, this.context = r;
  }
  return (e.prototype = new re()).isPureReactComponent = !0, e.prototype.shouldComponentUpdate = function(t, r) {
    return At(this.props, t) || At(this.state, r);
  }, e;
}
var ln = /* @__PURE__ */ sn(), cn = Symbol.for("react.forward_ref");
function ee(e) {
  function t(r) {
    var n = Qe({}, r);
    return delete n.ref, e(n, r.ref || null);
  }
  return t.$$typeof = cn, t.render = e, t.prototype.isReactComponent = !0, t.displayName = "ForwardRef(" + (e.displayName || e.name) + ")", t;
}
function Wr(e) {
  e();
}
function Zr(e) {
  return e;
}
function Yr() {
  return [!1, Wr];
}
var Kr = Ae;
function dn(e) {
  var t = Y(e);
  return t.current = e, function() {
    return t.current.apply(void 0, arguments);
  };
}
function un(e, t) {
  function r(o) {
    var i = this.props.ref;
    return i != o.ref && i && (typeof i == "function" ? i(null) : i.current = null), t ? !t(this.props, o) || i != o.ref : At(this.props, o);
  }
  function n(o) {
    return this.shouldComponentUpdate = r, ke(e, o);
  }
  return n.displayName = "Memo(" + (e.displayName || e.name) + ")", n.prototype.isReactComponent = !0, n.type = e, n;
}
function Gr(e, t) {
  var r = Ja(e, t);
  return r.containerInfo = t, r;
}
var ye, We, ir, Xr = Symbol.for("react.element"), hn = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, mn = /[A-Z0-9]/g, pn = typeof document < "u", qr = /* @__PURE__ */ Jr(function(e, t, r) {
  var n = T.__s || We ? (r || t)() : t(), o = C({ t: { __: n, u: t } }), i = o[0].t, s = o[1];
  return Ae(function() {
    i.__ = n, i.u = t, mt(i) && s({ t: i });
  }, [e, n, t]), G(function() {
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
var fn = function(e) {
  return /fil|che|rad/.test(e);
};
function Qr(e, t, r) {
  return t.__k == null && (t.textContent = ""), Dt(e, t), typeof r == "function" && r(), e ? e.__c : null;
}
function gn(e, t, r) {
  return qa(e, t), typeof r == "function" && r(), e ? e.__c : null;
}
re.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
  Object.defineProperty(re.prototype, e, { configurable: !0, get: function() {
    return this["UNSAFE_" + e];
  }, set: function(t) {
    Object.defineProperty(this, e, { configurable: !0, writable: !0, value: t });
  } });
});
var sr = T.event;
T.event = function(e) {
  return sr && (e = sr(e)), e.persist = function() {
  }, e.isPropagationStopped = function() {
    return this.cancelBubble;
  }, e.isDefaultPrevented = function() {
    return this.defaultPrevented;
  }, e.nativeEvent = e;
};
var bn = { configurable: !0, get: function() {
  return this.class;
} }, lr = T.vnode;
function Jr(e) {
  if (!ir) {
    ir = !0;
    var t = T.__r;
    T.__r = function(n) {
      t && t(n), 32 & n.__u && (We = n), ye = n.__c;
    };
    var r = T.diffed;
    T.diffed = function(n) {
      r && r(n), ye = null, We == n && (We = null);
    };
  }
  return e;
}
T.vnode = function(e) {
  if (typeof e.type == "string") (function(n) {
    var o = n.props, i = n.type, s = {}, l = i.indexOf("-") == -1;
    for (var c in o) {
      var d = o[c];
      if (!(c == "value" && "defaultValue" in o && d == null || pn && c == "children" && i == "noscript" || c == "class" || c == "className")) {
        if (c == "style" && d && d.constructor == Object) {
          var u = void 0;
          for (var f in d) typeof d[f] != "number" || on.test(f) || (u || (u = d = Qe({}, d)), d[f] += "px");
        } else if (c == "defaultValue" && "value" in o && o.value == null) c = "value";
        else if (c == "download" && d === !0) d = "";
        else if (c == "translate" && d === "no") d = !1;
        else if (c[0] == "o" && c[1] == "n") {
          var p = c.toLowerCase();
          p == "ondoubleclick" ? c = "ondblclick" : p != "onchange" || i != "input" && i != "textarea" || fn(o.type) ? p == "onfocus" ? c = "onfocusin" : p == "onblur" && (c = "onfocusout") : p = c = "oninput", p == "oninput" && s[c = p] && (c = "oninputCapture");
        } else l && hn.test(c) ? c = c.replace(mn, "-$&").toLowerCase() : d === null && (d = void 0);
        s[c] = d;
      }
    }
    if (i == "select") {
      var h = s.defaultValue != null ? s.defaultValue : s.multiple && Array.isArray(s.value) ? s.value : null;
      h != null && (s.value = ve(o.children).forEach(function(m) {
        m.props.selected = s.multiple ? h.indexOf(m.props.value) != -1 : h == m.props.value;
      }));
    }
    o.class && !o.className ? (s.class = o.class, Object.defineProperty(s, "className", bn)) : o.className && (s.class = s.className = o.className), n.props = s;
  })(e);
  else if (typeof e.type == "function" && ("ref" in e.props && "prototype" in e.type && e.type.prototype.render && (e.ref = e.props.ref, delete e.props.ref), e.type.defaultProps)) {
    var t = Qe({}, e.props);
    for (var r in e.type.defaultProps) t[r] === void 0 && (t[r] = e.type.defaultProps[r]);
    e.props = t;
  }
  e.ref && !("ref" in e.props) && Object.defineProperty(e.props, "ref", { value: e.ref, configurable: !0, writable: !0 }), e.$$typeof = Xr, lr && lr(e);
};
var ea = /* @__PURE__ */ Jr(function(e) {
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
}), vn = { ReactCurrentDispatcher: { current: { readContext: ea, useCallback: Q, useContext: ne, useDebugValue: Br, useDeferredValue: Zr, useEffect: G, useId: jr, useImperativeHandle: Ir, useInsertionEffect: Kr, useLayoutEffect: Ae, useMemo: J, useReducer: ot, useRef: Y, useState: C, useSyncExternalStore: qr, useTransition: Yr } } }, xn = Symbol.for("pv");
function ta(e, t, r) {
  if (e) {
    var n = e.__c && e.__c.__H;
    n && (n.__.forEach(function(o) {
      o.__P != null && (typeof o.__c == "function" && o.__c(), o.__c = o.__H = void 0);
    }), n.__h = e.__c.__h = []), typeof e.type == "string" && (e.__u |= 8), (e = Qe({ constructor: xn }, e)).__c != null && (e.__c.__P == r && (e.__c.__P = t), e.__c.__g |= 4, e.__c = e.ref = null), e.__k = e.__k && e.__k.map(function(o) {
      return ta(o, t, r);
    });
  }
  return e;
}
function ra(e, t, r) {
  return e && r && (e.__v = null, e.__k = e.__k && e.__k.map(function(n) {
    return ra(n, t, r);
  }), e.__c && e.__c.__P == t && (e.__e && r.appendChild(e.__e), e.__c.__g |= 4, e.__c.__P = r)), e;
}
function wn() {
  function e() {
    this.__u = 0, this.i = null, this.__b = null;
  }
  return (function() {
    var t = T.__e;
    T.__e = function(n, o, i, s) {
      if (n && n.then) {
        for (var l, c = o; c = c.__; ) if ((l = c.__c) && l.__c) return i && !i.__c && (o.__c.__H = void 0), l.__c(n, o);
      }
      t(n, o, i, s);
    };
    var r = T.unmount;
    T.unmount = function(n) {
      var o = n.__c;
      o && o.__R && o.__R(), r && r(n);
    };
  })(), (e.prototype = new re()).__c = function(t, r) {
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
          n.__v.__k[0] = ra(d, d.__c.__P, d.__c.__O);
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
        this.__v.__k[0] = ta(this.__b, n, o.__O = o.__P);
      }
      this.__b = null;
    }
    return [ke(z, null, r.__a ? null : t.children), r.__a && ke(z, null, t.fallback)];
  }, e;
}
var _n = /* @__PURE__ */ wn();
function yn(e) {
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
function kn(e) {
  return ke.bind(null, e);
}
function Je(e) {
  return !!e && e.$$typeof === Xr;
}
function Nn(e) {
  return Je(e) && e.type == z;
}
function Cn(e) {
  return !!e && typeof e.displayName == "string" && e.displayName.indexOf("Memo(") == 0;
}
function Ln(e) {
  return Je(e) ? ja.apply(null, arguments) : e;
}
function aa(e) {
  return !!e.__k && (Dt(null, e), !0);
}
function Sn(e) {
  return e && (e.__v && e.__v.__e || e.nodeType == 1 && e) || null;
}
var An = function(e, t) {
  var r, n = T.debounceRendering;
  T.debounceRendering = function(i) {
    r = i;
  };
  try {
    var o = e(t);
    return r && r(), o;
  } finally {
    T.debounceRendering = n;
  }
};
function Hn(e, t) {
  return e(t);
}
var Ze = { useState: C, useId: jr, useReducer: ot, useEffect: G, useLayoutEffect: Ae, useInsertionEffect: Kr, useTransition: Yr, useDeferredValue: Zr, useSyncExternalStore: qr, useEffectEvent: dn, startTransition: Wr, useRef: Y, useImperativeHandle: Ir, useMemo: J, useCallback: Q, useContext: ne, use: ea, useDebugValue: Br, version: "19.0.0", Children: nn, render: Qr, hydrate: gn, unmountComponentAtNode: aa, createPortal: Gr, createElement: ke, createContext: nt, createFactory: kn, cloneElement: Ln, createRef: Ua, Fragment: z, isValidElement: Je, isElement: Je, isFragment: Nn, isMemo: Cn, findDOMNode: Sn, Component: re, PureComponent: ln, memo: un, forwardRef: ee, flushSync: An, unstable_batchedUpdates: Hn, StrictMode: z, Suspense: _n, lazy: yn, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: vn };
function Mn(e) {
  return {
    // eslint-disable-next-line
    render: function(t) {
      Qr(t, e);
    },
    // eslint-disable-next-line
    unmount: function() {
      aa(e);
    }
  };
}
const na = nt(null);
function Vn() {
  return ne(na) ?? void 0;
}
const $n = ({ container: e, children: t }) => /* @__PURE__ */ a(na.Provider, { value: e, children: t });
class Tn extends re {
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
function Rn(e) {
  const t = new CSSStyleSheet();
  try {
    t.replaceSync(e);
  } catch (r) {
    console.warn("[HassBridge] Failed to construct CSSStyleSheet synchronously:", r);
  }
  return t;
}
function Dn(e, t, r) {
  if ("adoptedStyleSheets" in e && Array.isArray(e.adoptedStyleSheets))
    e.adoptedStyleSheets = [...e.adoptedStyleSheets, t];
  else {
    const n = document.createElement("style");
    n.textContent = r, e.appendChild(n);
  }
}
function Pn(e) {
  const { component: t, styles: r, onHassChange: n, cardSize: o = 4, getStubConfig: i } = e, s = Rn(r);
  class l extends HTMLElement {
    constructor() {
      super(), this._shadowRoot = this.attachShadow({ mode: "open" }), Dn(this._shadowRoot, s, r), this._appContainer = document.createElement("div"), this._appContainer.className = "ha-react-app-root w-full min-h-full", this._portalContainer = document.createElement("div"), this._portalContainer.className = "ha-react-portal-root", this._shadowRoot.appendChild(this._appContainer), this._shadowRoot.appendChild(this._portalContainer);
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
      this._root || (this._root = Mn(this._appContainer)), this._syncTheme(), this._render();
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
        /* @__PURE__ */ a(Tn, { name: u, children: /* @__PURE__ */ a($n, { container: this._portalContainer, children: /* @__PURE__ */ a(t, { ...d }) }) })
      );
    }
  }
  return l;
}
const cr = (e) => {
  let t;
  const r = /* @__PURE__ */ new Set(), n = (d, u) => {
    const f = typeof d == "function" ? d(t) : d;
    if (!Object.is(f, t)) {
      const p = t;
      t = u ?? (typeof f != "object" || f === null) ? f : Object.assign({}, t, f), r.forEach((h) => h(t, p));
    }
  }, o = () => t, l = { setState: n, getState: o, getInitialState: () => c, subscribe: (d) => (r.add(d), () => r.delete(d)) }, c = t = e(n, o, l);
  return l;
}, On = ((e) => e ? cr(e) : cr), zn = (e) => e;
function En(e, t = zn) {
  const r = Ze.useSyncExternalStore(
    e.subscribe,
    Ze.useCallback(() => t(e.getState()), [e, t]),
    () => t(e.getInitialState())
  );
  return Ze.useDebugValue(r), r;
}
const dr = (e) => {
  const t = On(e), r = (n) => En(t, n);
  return Object.assign(r, t), r;
}, Fn = ((e) => e ? dr(e) : dr);
function oa(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown") return null;
  const t = typeof e == "number" ? Math.floor(e) : parseInt(String(e), 10);
  if (isNaN(t) || t < 0) return null;
  const r = Math.floor(t / 86400), n = Math.floor(t % 86400 / 3600), o = Math.floor(t % 3600 / 60), i = t % 60, s = [];
  return r > 0 && s.push(`${r}d`), (n > 0 || r > 0) && s.push(`${n}h`), (o > 0 || n > 0 || r > 0) && s.push(`${o}m`), s.push(`${i}s`), s.join(" ");
}
function ia(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { bars: 0, label: "", raw: null, color: "text-ha-muted" };
  const t = String(e), r = typeof e == "number" ? e : parseInt(t, 10);
  return isNaN(r) ? { bars: 0, label: "", raw: null, color: "text-ha-muted" } : r >= -60 ? { bars: 4, label: `${r} dBm (Excellent)`, raw: `${r} dBm`, color: "text-ok" } : r >= -70 ? { bars: 3, label: `${r} dBm (Good)`, raw: `${r} dBm`, color: "text-ok" } : r >= -80 ? { bars: 2, label: `${r} dBm (Fair)`, raw: `${r} dBm`, color: "text-warn" } : { bars: 1, label: `${r} dBm (Weak)`, raw: `${r} dBm`, color: "text-fault" };
}
function In(e, t) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { status: "normal", label: "", volts: null, badgeClass: "text-ha-muted" };
  const r = typeof e == "number" ? e : parseFloat(String(e));
  return isNaN(r) ? { status: "normal", label: "", volts: null, badgeClass: "text-ha-muted" } : r >= 3.15 && r <= 3.45 ? { status: "normal", label: "OK", volts: r, badgeClass: "text-ok font-semibold" } : r >= 3 && r <= 3.6 ? { status: "warning", label: "Fault", volts: r, badgeClass: "text-fault font-bold" } : r < 1 ? { status: "warning", label: "Bench", volts: r, badgeClass: "text-warn" } : { status: "critical", label: "Fault", volts: r, badgeClass: "text-fault font-bold" };
}
function De(e, t, r = {}) {
  const { withRelative: n = !1, withDatePrefix: o = !1, fallback: i = null } = r;
  if (!e) return i;
  try {
    const s = new Date(e);
    if (isNaN(s.getTime())) return i || e;
    const l = t?.locale, c = l?.time_zone || t?.config?.time_zone || void 0, d = l?.language || void 0, u = l?.time_format, f = {
      timeZone: c,
      hour: u === "12" ? "numeric" : "2-digit",
      minute: "2-digit",
      second: "2-digit"
    };
    u === "12" ? f.hour12 = !0 : u === "24" && (f.hourCycle = "h23");
    const h = new Intl.DateTimeFormat(d, f).format(s), m = Date.now() - s.getTime(), g = Math.max(0, Math.floor(m / 1e3));
    let b = "";
    g < 60 ? b = "just now" : g < 3600 ? b = `${Math.floor(g / 60)}m ago` : g < 86400 ? b = `${Math.floor(g / 3600)}h ago` : b = `${Math.floor(g / 86400)}d ago`;
    let v = "";
    if (o) {
      const _ = new Intl.DateTimeFormat(d, {
        timeZone: c,
        year: "numeric",
        month: "numeric",
        day: "numeric"
      }), L = _.format(s), H = _.format(/* @__PURE__ */ new Date());
      if (L === H)
        v = "Today at ";
      else {
        const y = new Date(Date.now() - 864e5), V = _.format(y);
        L === V ? v = "Yesterday at " : v = `${new Intl.DateTimeFormat(d, {
          timeZone: c,
          month: "short",
          day: "numeric"
        }).format(s)}, `;
      }
    }
    const x = `${v}${h}`;
    return n ? `${x} (${b})` : x;
  } catch {
    return i || e;
  }
}
function Bn(e) {
  if (e === 0) return "0 Bytes";
  const t = 1024, r = ["Bytes", "KB", "MB"], n = Math.floor(Math.log(e) / Math.log(t));
  return `${parseFloat((e / Math.pow(t, n)).toFixed(2))} ${r[n]}`;
}
function Ot(e) {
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
function jn(e, t) {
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
  const n = De(r, t, {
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
function Un(e) {
  const t = oa(e);
  if (!t) return null;
  const r = t.split(" ");
  return r.length === 1 ? t : r.filter((n) => !n.endsWith("s")).slice(0, 2).join(" ");
}
function B(e) {
  if (e == null || e === "" || e === "unknown" || e === "nan")
    return;
  const t = typeof e == "number" ? e : parseFloat(String(e));
  return isNaN(t) ? void 0 : t;
}
function U(e) {
  if (e == null || e === "" || e === "unknown" || e === "None" || e === "—")
    return;
  const t = String(e).trim();
  return t.length > 0 ? t : void 0;
}
function sa(e) {
  if (!(e == null || e === "" || e === "unknown" || e === "—")) {
    if (typeof e == "number" || typeof e == "string" && /^\d+$/.test(e.trim()))
      switch (typeof e == "number" ? e : parseInt(e, 10)) {
        case 0:
          return "Unknown";
        case 1:
          return "eFuse OTP (Locked)";
        case 2:
          return "Bench Prototype (Factory Data Sector)";
        case 3:
          return "Unprovisioned Silicon";
        default:
          return "Unknown";
      }
    return U(e);
  }
}
function la(e, t) {
  if (!(e == null || e === "" || e === "unknown" || e === "—")) {
    if (typeof e == "number" || typeof e == "string" && /^\d+$/.test(e.trim()))
      switch (typeof e == "number" ? e : parseInt(e, 10)) {
        case 0:
          return "Unknown";
        case 1: {
          if (!t) return "OH-ESP32";
          const n = t.replace(/[^0-9]/g, "");
          return n.length >= 2 ? `OH-ESP32-R${n.slice(0, 2)}` : n.length === 1 ? `OH-ESP32-R${n}0` : `OH-ESP32-${t}`;
        }
        default:
          return "Unknown";
      }
    return U(e);
  }
}
function Wn(e) {
  const t = e || {}, r = U(t.board_rev) || U(t.hw_rev), o = U(t.identity_status) === "genuine_calibrated", i = U(t.commit) || U(t.git_commit), s = typeof t.official_build == "boolean" ? t.official_build : void 0, l = s === !1 ? !0 : typeof t.is_community == "boolean" ? t.is_community : typeof t.community == "boolean" ? t.community : void 0, c = U(t.channel) ?? U(t.release_channel), d = {
    identitySource: sa(t.identity_source),
    hwSku: la(t.hw_sku, r),
    mfgBatch: U(t.mfg_batch),
    identityCrc: U(t.identity_crc),
    calVrefMv: B(t.cal_vref) ?? B(t.cal_vref_mv),
    adcDivider: B(t.adc_divider),
    boardRev: r,
    flashSizeMb: B(t.flash_size_mb),
    commitHash: Ot(i),
    buildTime: B(t.build_time) ?? B(t.compile_time) ?? B(t.compilation_time),
    isSigned: o,
    officialBuild: s,
    isCommunity: l,
    channel: c
  }, u = {
    runningSlot: U(t.running_slot) || U(t.active_slot) || U(t.slot),
    targetSlot: U(t.target_slot),
    otaState: U(t.ota_state),
    flashStatus: t.flash_status,
    rollbackReason: U(t.reason) || U(t.rollback_reason),
    revertedSlot: U(t.reverted_slot),
    attemptedVersion: U(t.attempted_version),
    officialBuild: s
  }, f = B(t.cold_voltage), p = B(t.v_cold_mv), h = f !== void 0 ? f : p !== void 0 ? p / 1e3 : void 0, m = U(t.hvac_lib_version) || U(t.driver_lib), g = U(t.driver) || U(t.hvac_driver) || U(t.driver_name), b = {
    supplyVoltage: B(t.supply_voltage),
    coldVoltage: h,
    voltageDipMv: B(t.voltage_dip_mv),
    powerFault: typeof t.power_fault == "boolean" ? t.power_fault : void 0,
    brownouts: B(t.brownouts),
    internalTempC: B(t.internal_temp_c),
    freeHeapKb: B(t.free_heap_kb),
    minHeapKb: B(t.min_heap_kb),
    cableDisconnected: typeof t.cable_disconnected == "boolean" ? t.cable_disconnected : void 0,
    polarityReversed: typeof t.polarity_reversed == "boolean" ? t.polarity_reversed : void 0,
    hvacOnline: typeof t.hvac_online == "boolean" ? t.hvac_online : void 0,
    latencyMs: B(t.latency_ms),
    framingErrors: B(t.framing_errors),
    parityErrors: B(t.parity_errors),
    fifoOverflows: B(t.fifo_overflows),
    busStatus: U(t.bus_status),
    baud: B(t.baud),
    profileMismatch: typeof t.profile_mismatch == "boolean" ? t.profile_mismatch : void 0,
    safeRecovery: typeof t.safe_recovery == "boolean" ? t.safe_recovery : void 0,
    unstableBoots: B(t.unstable_boots),
    hvacLibVersion: m,
    hvacDriver: g,
    outdoorTempC: B(t.outdoor_temp_c),
    compressorHz: B(t.compressor_frequency),
    wifiRssi: B(t.wifi_rssi) ?? B(t.initial_rssi),
    uptimeSeconds: B(t.uptime_s),
    officialBuild: s,
    isCommunity: l,
    channel: c
  };
  return {
    static: d,
    ota: u,
    live: b,
    raw: t
  };
}
async function q(e, t) {
  if (!e?.connection) return null;
  try {
    return await e.connection.sendMessagePromise(t);
  } catch (r) {
    return r?.code === "unknown_command" ? console.debug(`WebSocket RPC endpoint [${t.type}] not registered on backend.`) : console.error(`WebSocket RPC failed [${t.type}]:`, r), null;
  }
}
function Ve(e) {
  return {
    ...e,
    telemetry: Wn(e.advanced_telemetry)
  };
}
const we = /* @__PURE__ */ new Map(), Zn = (e, t) => ({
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
          if (!(!i || !i.event))
            switch (i.event) {
              case "snapshot":
              case "fleet_updated": {
                const s = i.data, c = (s?.managed_nodes || i.managed_nodes || []).map(Ve), d = s?.unmanaged_candidates || i.unmanaged_candidates || [], u = s?.summary || null;
                e((f) => ({
                  fleetNodes: c,
                  unmanagedCandidates: d,
                  fleetSummary: u,
                  catalog: s?.catalog ?? f.catalog,
                  isLoading: !1
                }));
                break;
              }
              case "ota_progress": {
                const { node_id: s, entry_id: l, in_progress: c, progress: d, status: u, state: f, flash_status: p, ac_response: h } = i.data, m = c === !1 || f === "completed" || f === "failed";
                e((g) => ({
                  fleetNodes: g.fleetNodes.map((b) => b.node_id === s || l && b.entry_id === l || b.clean_mac && s && s.includes(b.clean_mac) ? {
                    ...b,
                    ota_in_progress: !m && !!c,
                    ota_state: f || b.ota_state,
                    ota_progress: d,
                    status_message: u,
                    // flash_status is STRICTLY event-driven from backend — never inferred on the frontend.
                    // Only update if the backend explicitly sends a value in this ota_progress payload.
                    flash_status: p ?? b.flash_status,
                    ac_response: h !== void 0 ? h : b.ac_response
                  } : b)
                }));
                break;
              }
              case "action_progress": {
                const { node_id: s, entry_id: l, in_progress: c, progress: d, status: u, state: f } = i.data, p = c === !1 || f === "completed" || f === "failed";
                e((h) => ({
                  fleetNodes: h.fleetNodes.map((m) => m.node_id === s || l && m.entry_id === l || m.clean_mac && s && s.includes(m.clean_mac) ? {
                    ...m,
                    action_in_progress: !p && !!c,
                    action_state: f || m.action_state,
                    action_progress: typeof d == "number" ? d : m.action_progress,
                    status_message: u
                  } : m)
                }));
                break;
              }
              case "node_status": {
                const { node_id: s, entry_id: l, is_online: c } = i.data;
                e((d) => ({
                  fleetNodes: d.fleetNodes.map((u) => u.node_id === s || l && u.entry_id === l || u.clean_mac && s && s.includes(u.clean_mac) ? { ...u, is_online: c } : u)
                }));
                break;
              }
              case "node_registered":
              case "node_updated": {
                const s = Ve(i.data.node);
                e((l) => ({
                  fleetNodes: l.fleetNodes.some(
                    (d) => d.node_id === s.node_id
                  ) ? l.fleetNodes.map(
                    (d) => d.node_id === s.node_id ? s : d
                  ) : [...l.fleetNodes, s]
                }));
                break;
              }
              case "node_unregistered": {
                const { node_id: s } = i.data;
                e((l) => ({
                  fleetNodes: l.fleetNodes.filter((c) => c.node_id !== s)
                }));
                break;
              }
              case "candidates_updated": {
                e({ unmanagedCandidates: i.data.candidates || [] });
                break;
              }
              case "telemetry_updated": {
                const { node_id: s, advanced_telemetry: l } = i.data;
                e((c) => ({
                  fleetNodes: c.fleetNodes.map(
                    (d) => d.node_id === s || d.entry_id === s ? Ve({ ...d, advanced_telemetry: l }) : d
                  )
                }));
                break;
              }
            }
        },
        { type: "linkerlabs/fleet/subscribe" }
      );
    } catch (o) {
      return o?.code === "unknown_command" ? (console.debug("LinkerLabs fleet subscription endpoint not registered; backend integration not yet active."), e({ isLoading: !1 }), () => {
      }) : (console.warn("WebSocket subscription fallback to polling:", o), await n(), () => {
      });
    }
  },
  fetchFleet: async (r = !1) => {
    const { hass: n } = t();
    if (!n) return;
    r || e({ isLoading: !0 });
    const o = await q(n, {
      type: "linkerlabs/fleet/get_devices"
    });
    if (o) {
      const s = (o.managed_nodes || []).map(Ve), l = o.unmanaged_candidates || [], c = o.summary || null;
      e((d) => ({
        fleetNodes: s,
        unmanagedCandidates: l,
        fleetSummary: c,
        catalog: o.catalog ?? d.catalog,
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
        await q(r, { type: "linkerlabs/fleet/refresh" }), await q(r, { type: "linkerlabs/fleet/probe_node" }), await n(!0);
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
    r && (i.entry_id = r), await q(n, i), await o(!0);
  },
  restartNode: async (r) => {
    const { hass: n } = t();
    return n ? (await q(n, {
      type: "linkerlabs/fleet/restart_node",
      entry_id: r
    }))?.success ?? !1 : !1;
  },
  adoptCandidate: async (r) => {
    const { hass: n, unmanagedCandidates: o, fetchFleet: i } = t(), s = o.find(
      (c) => c.entry_id === r || c.mac === r
    );
    if (!s || !n) return !1;
    const l = await q(n, {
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
      (m) => m.entry_id === r || m.node_id === r
    ), d = c?.node_id || r, u = c?.entry_id || r, f = l.telemetryTimestamps[u] || l.telemetryTimestamps[d] || 0;
    if (o > 0 && Date.now() - f < o && c?.advanced_telemetry && Object.keys(c.advanced_telemetry).length > 0)
      return c.advanced_telemetry;
    const p = we.get(u) || we.get(d);
    if (p)
      return p;
    e((m) => ({
      isFetchingTelemetry: {
        ...m.isFetchingTelemetry,
        [u]: !0,
        [d]: !0
      }
    }));
    const h = (async () => {
      try {
        const { hass: m } = t(), g = new Promise((x, _) => {
          setTimeout(() => _(new Error("Telemetry request timeout")), (i + 2) * 1e3);
        }), b = q(m, {
          type: "linkerlabs/node/request_diagnostics",
          entry_id: u,
          timeout: i,
          subpath: s
        }), v = await Promise.race([b, g]);
        if (v?.diagnostics) {
          const x = Date.now();
          return e((_) => ({
            telemetryTimestamps: {
              ..._.telemetryTimestamps,
              [u]: x,
              [d]: x
            },
            fleetNodes: _.fleetNodes.map(
              (L) => L.entry_id === u || L.node_id === d ? Ve({ ...L, advanced_telemetry: { ...L.advanced_telemetry || {}, ...v.diagnostics } }) : L
            )
          })), v.diagnostics;
        }
        return null;
      } catch {
        return null;
      } finally {
        we.delete(u), we.delete(d), e((m) => ({
          isFetchingTelemetry: {
            ...m.isFetchingTelemetry,
            [u]: !1,
            [d]: !1
          }
        }));
      }
    })();
    return we.set(u, h), we.set(d, h), h;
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
      const d = await q(o, {
        type: "linkerlabs/node/set_verbose_debug",
        entry_id: c,
        enabled: n
      });
      return d && d.success !== void 0 ? (e((u) => ({
        fleetNodes: u.fleetNodes.map(
          (f) => f.entry_id === c || f.node_id === l ? { ...f, is_verbose_debug: d.is_verbose_debug } : f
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
        await q(n, {
          type: "linkerlabs/fleet/focus_node",
          node_id: r
        });
      } catch {
      }
  },
  saveNodeMetadata: async (r, n) => {
    const { hass: o } = t();
    return (await q(o, {
      type: "linkerlabs/node/save_metadata",
      entry_id: r,
      ...n
    }))?.success ? (e((s) => ({
      fleetNodes: s.fleetNodes.map(
        (l) => l.entry_id === r || l.node_id === r ? { ...l, ...n } : l
      )
    })), !0) : !1;
  }
});
function zt(e) {
  return e.filter(
    (t) => t.update?.available === !0 && t.is_online !== !1 && !t.ota_in_progress
  );
}
function Pe(e) {
  return N((t) => t.fleetNodes.find((r) => r.node_id === e));
}
const Yn = (e, t) => ({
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
    const { hass: o, fetchFleet: i } = t(), s = await q(o, {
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
    const l = await q(n, {
      type: "linkerlabs/fleet/rollback_node",
      entry_id: s.entry_id,
      node_id: s.node_id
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
    const l = await q(n, {
      type: "linkerlabs/fleet/dismiss_rollback_alert",
      entry_id: s.entry_id,
      node_id: s.node_id
    });
    return l && l.success !== !1 ? (await i(!0), !0) : !1;
  },
  cancelFlash: async (r) => {
    const { hass: n, fleetNodes: o, fetchFleet: i } = t(), s = o.find(
      (c) => c.node_id === r || c.entry_id === r
    );
    if (!s || !n) return !1;
    const l = await q(n, {
      type: "linkerlabs/fleet/cancel_flash",
      entry_id: s.entry_id,
      node_id: s.node_id
    });
    return l && l.success !== !1 ? (await i(!0), !0) : !1;
  },
  updateAll: async () => {
    const { hass: r, fleetNodes: n, fetchFleet: o } = t(), i = zt(n), s = i.map((l) => l.node_id);
    if (!(!r || s.length === 0)) {
      e((l) => {
        const c = { ...l.submitting };
        for (const d of i) c[d.node_id] = !0;
        return { submitting: c };
      });
      try {
        await q(r, { type: "linkerlabs/fleet/batch_flash", node_ids: s });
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
    const c = await q(o, {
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
    return "recipeId" in n ? o.recipe_id = n.recipeId : o.custom = n.custom, pt(t, o);
  },
  revertRecipe: async (r) => pt(t, { type: "linkerlabs/node/revert_recipe", entry_id: r.entry_id }),
  useDefaultRecipe: async (r) => pt(t, { type: "linkerlabs/node/use_default_recipe", entry_id: r.entry_id })
});
async function pt(e, t) {
  const { hass: r, fetchFleet: n } = e();
  if (!r?.connection) return "Not connected to Home Assistant";
  try {
    return await r.connection.sendMessagePromise(t), await n(!0), null;
  } catch (o) {
    return o?.message || String(o);
  }
}
const Kn = (e, t) => ({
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
  sendTerminalData: async (r, n) => (await q(t().hass, {
    type: "linkerlabs/terminal/send",
    entry_id: r,
    data: n
  }))?.success ?? !1
}), Gn = (e, t) => ({
  expandedNodes: /* @__PURE__ */ new Set(),
  detailNodeId: null,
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
  openDetail: (r) => {
    const { fleetNodes: n, probeNode: o } = t();
    if (r) {
      const i = n.find((s) => s.node_id === r);
      i?.is_online && o(i.entry_id);
    }
    e({ detailNodeId: r });
  },
  setActiveModal: (r, n = null, o) => {
    e({ activeModal: { type: r, node: n ?? null, targetVersion: o } });
  }
}), N = Fn((e, t, r) => ({
  hass: null,
  setHass: (n) => {
    e({ hass: n });
  },
  ...Zn(e, t),
  ...Yn(e, t),
  ...Kn(e, t),
  ...Gn(e, t)
}));
function ca(e) {
  var t, r, n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var o = e.length;
    for (t = 0; t < o; t++) e[t] && (r = ca(e[t])) && (n && (n += " "), n += r);
  } else for (r in e) e[r] && (n && (n += " "), n += r);
  return n;
}
function da() {
  for (var e, t, r = 0, n = "", o = arguments.length; r < o; r++) (e = arguments[r]) && (t = ca(e)) && (n && (n += " "), n += t);
  return n;
}
function w(...e) {
  return da(e);
}
const Xn = ee(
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
        className: w(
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
Xn.displayName = "OpenCard";
var qn = "M6.59,0.66C8.93,-1.15 11.47,1.06 12.04,4.5C12.47,4.5 12.89,4.62 13.27,4.84C13.79,4.24 14.25,3.42 14.07,2.5C13.65,0.35 16.06,-1.39 18.35,1.58C20.16,3.92 17.95,6.46 14.5,7.03C14.5,7.46 14.39,7.89 14.16,8.27C14.76,8.78 15.58,9.24 16.5,9.06C18.63,8.64 20.38,11.04 17.41,13.34C15.07,15.15 12.53,12.94 11.96,9.5C11.53,9.5 11.11,9.37 10.74,9.15C10.22,9.75 9.75,10.58 9.93,11.5C10.35,13.64 7.94,15.39 5.65,12.42C3.83,10.07 6.05,7.53 9.5,6.97C9.5,6.54 9.63,6.12 9.85,5.74C9.25,5.23 8.43,4.76 7.5,4.94C5.37,5.36 3.62,2.96 6.59,0.66M5,16H7A2,2 0 0,1 9,18V24H7V22H5V24H3V18A2,2 0 0,1 5,16M5,18V20H7V18H5M12.93,16H15L12.07,24H10L12.93,16M18,16H21V18H18V22H21V24H18A2,2 0 0,1 16,22V18A2,2 0 0,1 18,16Z", Qn = "M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z", Jn = "M8.27,3L3,8.27V15.73L8.27,21H15.73C17.5,19.24 21,15.73 21,15.73V8.27L15.73,3M9.1,5H14.9L19,9.1V14.9L14.9,19H9.1L5,14.9V9.1M11,15H13V17H11V15M11,7H13V13H11V7", eo = "M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16", to = "M19.5,3.09L15,7.59V4H13V11H20V9H16.41L20.91,4.5L19.5,3.09M4,13V15H7.59L3.09,19.5L4.5,20.91L9,16.41V20H11V13H4Z", ro = "M11,4H13V16L18.5,10.5L19.92,11.92L12,19.84L4.08,11.92L5.5,10.5L11,16V4Z", ao = "M10,21V19H6.41L10.91,14.5L9.5,13.09L5,17.59V14H3V21H10M14.5,10.91L19,6.41V10H21V3H14V5H17.59L13.09,9.5L14.5,10.91Z", no = "M12,7L17,12H14V16H10V12H7L12,7M12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20Z", oo = "M20,8H17.19C16.74,7.2 16.12,6.5 15.37,6L17,4.41L15.59,3L13.42,5.17C12.96,5.06 12.5,5 12,5C11.5,5 11.05,5.06 10.59,5.17L8.41,3L7,4.41L8.62,6C7.87,6.5 7.26,7.21 6.81,8H4V10H6.09C6.03,10.33 6,10.66 6,11V12H4V14H6V15C6,15.34 6.03,15.67 6.09,16H4V18H6.81C8.47,20.87 12.14,21.84 15,20.18C15.91,19.66 16.67,18.9 17.19,18H20V16H17.91C17.97,15.67 18,15.34 18,15V14H20V12H18V11C18,10.66 17.97,10.33 17.91,10H20V8M16,15A4,4 0 0,1 12,19A4,4 0 0,1 8,15V11A4,4 0 0,1 12,7A4,4 0 0,1 16,11V15M14,10V12H10V10H14M10,14H14V16H10V14Z", io = "M7.05 3.5C5.68 4.88 5.68 7.1 7.05 8.47L15.54 16.95C16.12 17.54 16.12 18.5 15.54 19.07C14.95 19.66 14 19.66 13.41 19.07L9.17 14.83L10.23 13.77L6.7 10.23L6.34 10.59L4.93 9.17C4.54 8.78 3.91 8.78 3.5 9.17L2.1 10.59C1.71 11 1.71 11.61 2.1 12L3.5 13.41L3.16 13.77L6.7 17.3L7.76 16.24L12 20.5C13.37 21.85 15.58 21.85 16.95 20.5C18.32 19.12 18.32 16.9 16.95 15.54L8.46 7.05C7.88 6.46 7.88 5.5 8.46 4.93C9.05 4.34 10 4.34 10.59 4.93L14.83 9.17L13.77 10.23L17.3 13.77L17.66 13.41L19.07 14.83C19.46 15.22 20.1 15.22 20.5 14.83L21.9 13.41C22.29 13 22.29 12.39 21.9 12L20.5 10.59L20.84 10.23L17.3 6.7L16.24 7.76L12 3.5C10.63 2.15 8.42 2.15 7.05 3.5M2.81 11.29L4.22 9.88L5.64 11.29L4.22 12.71M18.36 12.71L19.78 11.29L21.19 12.71L19.78 14.12Z", so = "M12 12H17V17H12V12M19 3H18V1H16V3H8V1H6V3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M19 5V7H5V5H19M5 19V9H19V19H5Z", lo = "M12 2C17.5 2 22 6.5 22 12S17.5 22 12 22 2 17.5 2 12 6.5 2 12 2M12 4C10.1 4 8.4 4.6 7.1 5.7L18.3 16.9C19.3 15.5 20 13.8 20 12C20 7.6 16.4 4 12 4M16.9 18.3L5.7 7.1C4.6 8.4 4 10.1 4 12C4 16.4 7.6 20 12 20C13.9 20 15.6 19.4 16.9 18.3Z", co = "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z", uo = "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z", ho = "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z", mo = "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z", po = "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z", fo = "M6,4H18V5H21V7H18V9H21V11H18V13H21V15H18V17H21V19H18V20H6V19H3V17H6V15H3V13H6V11H3V9H6V7H3V5H6V4M11,15V18H12V15H11M13,15V18H14V15H13M15,15V18H16V15H15Z", go = "M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z", bo = "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z", vo = "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z", xo = "M6.5 20Q4.22 20 2.61 18.43 1 16.85 1 14.58 1 12.63 2.17 11.1 3.35 9.57 5.25 9.15 5.88 6.85 7.75 5.43 9.63 4 12 4 14.93 4 16.96 6.04 19 8.07 19 11 20.73 11.2 21.86 12.5 23 13.78 23 15.5 23 17.38 21.69 18.69 20.38 20 18.5 20H13Q12.18 20 11.59 19.41 11 18.83 11 18V12.85L9.4 14.4L8 13L12 9L16 13L14.6 14.4L13 12.85V18H18.5Q19.55 18 20.27 17.27 21 16.55 21 15.5 21 14.45 20.27 13.73 19.55 13 18.5 13H17V11Q17 8.93 15.54 7.46 14.08 6 12 6 9.93 6 8.46 7.46 7 8.93 7 11H6.5Q5.05 11 4.03 12.03 3 13.05 3 14.5 3 15.95 4.03 17 5.05 18 6.5 18H9V20M12 13Z", wo = "M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z", _o = "M20,19V7H4V19H20M20,3A2,2 0 0,1 22,5V19A2,2 0 0,1 20,21H4A2,2 0 0,1 2,19V5C2,3.89 2.9,3 4,3H20M13,17V15H18V17H13M9.58,13L5.57,9H8.4L11.7,12.3C12.09,12.69 12.09,13.33 11.7,13.72L8.42,17H5.59L9.58,13Z", yo = "M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z", ko = "M17 3H5C3.89 3 3 3.9 3 5V19C3 20.1 3.89 21 5 21H19C20.1 21 21 20.1 21 19V7L17 3M19 19H5V5H16.17L19 7.83V19M12 12C10.34 12 9 13.34 9 15S10.34 18 12 18 15 16.66 15 15 13.66 12 12 12M6 6H15V10H6V6Z", No = "M19,1L17.74,3.75L15,5L17.74,6.26L19,9L20.25,6.26L23,5L20.25,3.75M9,4L6.5,9.5L1,12L6.5,14.5L9,20L11.5,14.5L17,12L11.5,9.5M19,15L17.74,17.74L15,19L17.74,20.25L19,23L20.25,20.25L23,19L20.25,17.74", Co = "M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z", Lo = "M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z", So = "M14,2L20,8V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2H14M18,20V9H13V4H6V20H18M12,12L16,16H13.5V19H10.5V16H8L12,12Z", Ao = "M7,2H17L13.5,9H17L10,22V14H7V2M9,4V12H12V14.66L14,11H10.24L13.76,4H9Z", Ho = "M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M12,4A6,6 0 0,0 6,10C6,13.31 8.69,16 12.1,16L11.22,13.77C10.95,13.29 11.11,12.68 11.59,12.4L12.45,11.9C12.93,11.63 13.54,11.79 13.82,12.27L15.74,14.69C17.12,13.59 18,11.9 18,10A6,6 0 0,0 12,4M12,9A1,1 0 0,1 13,10A1,1 0 0,1 12,11A1,1 0 0,1 11,10A1,1 0 0,1 12,9M7,18A1,1 0 0,0 6,19A1,1 0 0,0 7,20A1,1 0 0,0 8,19A1,1 0 0,0 7,18M12.09,13.27L14.58,19.58L17.17,18.08L12.95,12.77L12.09,13.27Z", Mo = "M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3", Vo = "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z", $o = "M12,18.54L19.37,12.8L21,14.07L12,21.07L3,14.07L4.62,12.81L12,18.54M12,16L3,9L12,2L21,9L12,16M12,4.53L6.26,9L12,13.47L17.74,9L12,4.53Z", To = "M12,4V2A10,10 0 0,0 2,12H4A8,8 0 0,1 12,4Z", Ro = "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z", Do = "M14,19H18V5H14M6,19H10V5H6V19Z", Po = "M8,5.14V19.14L19,12.14L8,5.14Z", Oo = "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z", zo = "M3,13H5.79L10.1,4.79L11.28,13.75L14.5,9.66L17.83,13H21V15H17L14.67,12.67L9.92,18.73L8.94,11.31L7,15H3V13Z", Eo = "M12,10A2,2 0 0,1 14,12C14,12.5 13.82,12.94 13.53,13.29L16.7,22H14.57L12,14.93L9.43,22H7.3L10.47,13.29C10.18,12.94 10,12.5 10,12A2,2 0 0,1 12,10M12,8A4,4 0 0,0 8,12C8,12.5 8.1,13 8.28,13.46L7.4,15.86C6.53,14.81 6,13.47 6,12A6,6 0 0,1 12,6A6,6 0 0,1 18,12C18,13.47 17.47,14.81 16.6,15.86L15.72,13.46C15.9,13 16,12.5 16,12A4,4 0 0,0 12,8M12,4A8,8 0 0,0 4,12C4,14.36 5,16.5 6.64,17.94L5.92,19.94C3.54,18.11 2,15.23 2,12A10,10 0 0,1 12,2A10,10 0 0,1 22,12C22,15.23 20.46,18.11 18.08,19.94L17.36,17.94C19,16.5 20,14.36 20,12A8,8 0 0,0 12,4Z", Fo = "M17.65,6.35C16.2,4.9 14.21,4 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z", Io = "M12,4C14.1,4 16.1,4.8 17.6,6.3C20.7,9.4 20.7,14.5 17.6,17.6C15.8,19.5 13.3,20.2 10.9,19.9L11.4,17.9C13.1,18.1 14.9,17.5 16.2,16.2C18.5,13.9 18.5,10.1 16.2,7.7C15.1,6.6 13.5,6 12,6V10.6L7,5.6L12,0.6V4M6.3,17.6C3.7,15 3.3,11 5.1,7.9L6.6,9.4C5.5,11.6 5.9,14.4 7.8,16.2C8.3,16.7 8.9,17.1 9.6,17.4L9,19.4C8,19 7.1,18.4 6.3,17.6Z", Bo = "M16.89,15.5L18.31,16.89C19.21,15.73 19.76,14.39 19.93,13H17.91C17.77,13.87 17.43,14.72 16.89,15.5M13,17.9V19.92C14.39,19.75 15.74,19.21 16.9,18.31L15.46,16.87C14.71,17.41 13.87,17.76 13,17.9M19.93,11C19.76,9.61 19.21,8.27 18.31,7.11L16.89,8.53C17.43,9.28 17.77,10.13 17.91,11M15.55,5.55L11,1V4.07C7.06,4.56 4,7.92 4,12C4,16.08 7.05,19.44 11,19.93V17.91C8.16,17.43 6,14.97 6,12C6,9.03 8.16,6.57 11,6.09V10L15.55,5.55Z", jo = "M2,21L23,12L2,3V10L17,12L2,14V21Z", Uo = "M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M11,7H13V13H11V7M11,15H13V17H11V15Z", Wo = "M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M10,17L6,13L7.41,11.59L10,14.17L16.59,7.58L18,9", Zo = "M13,14C9.64,14 8.54,15.35 8.18,16.24C9.25,16.7 10,17.76 10,19A3,3 0 0,1 7,22A3,3 0 0,1 4,19C4,17.69 4.83,16.58 6,16.17V7.83C4.83,7.42 4,6.31 4,5A3,3 0 0,1 7,2A3,3 0 0,1 10,5C10,6.31 9.17,7.42 8,7.83V13.12C8.88,12.47 10.16,12 12,12C14.67,12 15.56,10.66 15.85,9.77C14.77,9.32 14,8.25 14,7A3,3 0 0,1 17,4A3,3 0 0,1 20,7C20,8.34 19.12,9.5 17.91,9.86C17.65,11.29 16.68,14 13,14M7,18A1,1 0 0,0 6,19A1,1 0 0,0 7,20A1,1 0 0,0 8,19A1,1 0 0,0 7,18M7,4A1,1 0 0,0 6,5A1,1 0 0,0 7,6A1,1 0 0,0 8,5A1,1 0 0,0 7,4M17,6A1,1 0 0,0 16,7A1,1 0 0,0 17,8A1,1 0 0,0 18,7A1,1 0 0,0 17,6Z", Yo = "M21,9L17,5V8H10V10H17V13M7,11L3,15L7,19V16H14V14H7V11Z", Ko = "M5,3C3.89,3 3,3.89 3,5V19C3,20.11 3.89,21 5,21H19C20.11,21 21,20.11 21,19V5C21,3.89 20.11,3 19,3H5M5,5H19V19H5V5M7,7V9H17V7H7M7,11V13H17V11H7M7,15V17H14V15H7Z", Go = "M9,3V4H4V6H5V19A2,2 0 0,0 7,21H17A2,2 0 0,0 19,19V6H20V4H15V3H9M7,6H17V19H7V6M9,8V17H11V8H9M13,8V17H15V8H13Z", Xo = "M3,17V19H9V17H3M3,5V7H13V5H3M13,21V19H21V17H13V15H11V21H13M7,9V11H3V13H7V15H9V9H7M21,13V11H11V13H21M15,9H17V7H21V5H17V3H15V9Z", qo = "M13.5,7A6.5,6.5 0 0,1 20,13.5A6.5,6.5 0 0,1 13.5,20H10V18H13.5C16,18 18,16 18,13.5C18,11 16,9 13.5,9H7.83L10.91,12.09L9.5,13.5L4,8L9.5,2.5L10.92,3.91L7.83,7H13.5M6,18H8V20H6V18Z", Qo = "M12,21L15.6,16.2C14.6,15.45 13.35,15 12,15C10.65,15 9.4,15.45 8.4,16.2L12,21M12,3C7.95,3 4.21,4.34 1.2,6.6L3,9C5.5,7.12 8.62,6 12,6C15.38,6 18.5,7.12 21,9L22.8,6.6C19.79,4.34 16.05,3 12,3M12,9C9.3,9 6.81,9.89 4.8,11.4L6.6,13.8C8.1,12.67 9.97,12 12,12C14.03,12 15.9,12.67 17.4,13.8L19.2,11.4C17.19,9.89 14.7,9 12,9Z", Jo = "M2.28,3L1,4.27L2.47,5.74C2.04,6 1.61,6.29 1.2,6.6L3,9C3.53,8.6 4.08,8.25 4.66,7.93L6.89,10.16C6.15,10.5 5.44,10.91 4.8,11.4L6.6,13.8C7.38,13.22 8.26,12.77 9.2,12.47L11.75,15C10.5,15.07 9.34,15.5 8.4,16.2L12,21L14.46,17.73L17.74,21L19,19.72M12,3C9.85,3 7.8,3.38 5.9,4.07L8.29,6.47C9.5,6.16 10.72,6 12,6C15.38,6 18.5,7.11 21,9L22.8,6.6C19.79,4.34 16.06,3 12,3M12,9C11.62,9 11.25,9 10.88,9.05L14.07,12.25C15.29,12.53 16.43,13.07 17.4,13.8L19.2,11.4C17.2,9.89 14.7,9 12,9Z", ei = "M21,5H3V7H21V5M3,19H10V17H3V19M3,13H18C19,13 20,13.43 20,15C20,16.57 19,17 18,17H16V15L12,18L16,21V19H18C20.95,19 22,17.73 22,15C22,12.28 21,11 18,11H3V13Z";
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
const ti = M(zo, "Activity"), Ht = M(qn, "AirConditioner"), it = M(Qn, "AlertCircle"), ft = M(Jn, "AlertOctagon"), He = M(eo, "AlertTriangle"), ua = M(ro, "ArrowDown"), ri = M(no, "ArrowUpCircle");
M(lo, "Ban");
M(oo, "Bug");
const ai = M(io, "Cable");
M(so, "Calendar");
const oe = M(co, "Check"), Oe = M(uo, "CheckCircle2"), ze = M(ho, "ChevronDown"), ni = M(mo, "ChevronRight");
M(po, "ChevronUp");
const ur = M(go, "Circle"), ha = M(bo, "Clock"), Et = M(yo, "Copy"), oi = M(fo, "Cpu"), ii = M(Lo, "Download"), Ft = M(Ko, "FileText"), ma = M(So, "FileUp");
M(Zo, "GitBranch");
M(Ho, "HardDrive");
const pa = M(Mo, "History"), Ce = M(Vo, "Info");
M($o, "Layers");
const te = M(To, "Loader2"), si = M(ao, "Maximize2"), li = M(to, "Minimize2"), ci = M(Co, "MoreVertical"), di = M(Do, "Pause"), ui = M(Po, "Play"), hi = M(Oo, "Plus");
M(Eo, "Radio");
const mi = M(Fo, "RefreshCw"), It = M(Io, "RotateCcw"), pi = M(Bo, "RotateCw"), fi = M(ko, "Save"), Bt = M(Ro, "Search"), gi = M(jo, "Send"), fa = M(wo, "Settings");
M(Uo, "ShieldAlert");
const bi = M(Wo, "ShieldCheck"), vi = M(Xo, "Sliders");
M(No, "Sparkles");
const xi = M(Yo, "SwapHorizontal"), jt = M(_o, "Terminal"), wi = M(Go, "Trash2"), _i = M(qo, "Undo"), yi = M(xo, "UploadCloud");
M(Qo, "Wifi");
const ga = M(Jo, "WifiOff"), ki = M(ei, "WrapText"), st = M(vo, "X");
M(Ao, "Zap");
const Ut = nt({}), Ni = ({ open: e, onOpenChange: t, children: r }) => /* @__PURE__ */ a(Ut.Provider, { value: { open: e, onOpenChange: t }, children: r }), ba = ee(({ className: e, ...t }, r) => {
  const { onOpenChange: n } = ne(Ut);
  return /* @__PURE__ */ a(
    "div",
    {
      ref: r,
      onClick: () => n?.(!1),
      className: w(
        "fixed inset-0 z-50 bg-black/80 transition-opacity animate-in fade-in duration-150",
        e
      ),
      ...t
    }
  );
});
ba.displayName = "DialogOverlay";
const Ci = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
  full: "max-w-6xl"
}, va = ee(({ className: e, children: t, size: r = "md", overlayClassName: n, ...o }, i) => {
  const { open: s, onOpenChange: l } = ne(Ut), c = Vn();
  if (G(() => {
    if (!s) return;
    const u = (f) => {
      f.key === "Escape" && l?.(!1);
    };
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u);
  }, [s, l]), !s) return null;
  const d = /* @__PURE__ */ a(
    "div",
    {
      className: w(
        "fixed inset-0 z-50 overflow-y-auto overscroll-contain p-2 sm:p-4 md:p-6 flex min-h-full items-center justify-center",
        n
      ),
      children: [
        /* @__PURE__ */ a(ba, {}),
        /* @__PURE__ */ a(
          "div",
          {
            ref: i,
            role: "dialog",
            "aria-modal": "true",
            className: w(
              "relative z-50 flex flex-col w-full my-auto min-h-0",
              // Responsive max height preventing off-screen overflow on mobile
              "max-h-[calc(100vh-1.5rem)] max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100vh-3rem)] sm:max-h-[calc(100dvh-3rem)]",
              // Size tiers
              Ci[r],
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
                    /* @__PURE__ */ a(st, { className: "h-4 w-4" }),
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
  return c ? Gr(d, c) : d;
});
va.displayName = "DialogContent";
const xa = ({
  className: e,
  ...t
}) => /* @__PURE__ */ a(
  "div",
  {
    className: w(
      "flex-1 min-h-0 overflow-y-auto overscroll-contain pr-1 -mr-1",
      e
    ),
    ...t
  }
);
xa.displayName = "DialogBody";
const wa = ({
  className: e,
  ...t
}) => /* @__PURE__ */ a(
  "div",
  {
    className: w(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      e
    ),
    ...t
  }
);
wa.displayName = "DialogHeader";
const _a = ({
  className: e,
  ...t
}) => /* @__PURE__ */ a(
  "div",
  {
    className: w(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      e
    ),
    ...t
  }
);
_a.displayName = "DialogFooter";
const ya = ee(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "h2",
  {
    ref: r,
    className: w(
      "text-lg font-medium leading-none tracking-tight text-foreground",
      e
    ),
    ...t
  }
));
ya.displayName = "DialogTitle";
const ka = ee(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "p",
  {
    ref: r,
    className: w("text-sm text-muted-foreground", e),
    ...t
  }
));
ka.displayName = "DialogDescription";
const hr = {
  e: "right-0 top-4 bottom-4 w-2 cursor-ew-resize",
  w: "left-0 top-4 bottom-4 w-2 cursor-ew-resize",
  s: "bottom-0 left-4 right-4 h-2 cursor-ns-resize",
  se: "bottom-0 right-0 h-5 w-5 cursor-nwse-resize",
  sw: "bottom-0 left-0 h-5 w-5 cursor-nesw-resize"
}, Li = ({
  handleProps: e,
  className: t
}) => /* @__PURE__ */ a("div", { className: w("hidden sm:block", t), "aria-hidden": !0, children: [
  Object.keys(hr).map((r) => /* @__PURE__ */ a(
    "div",
    {
      "data-edge": r,
      title: "Drag to resize · double-click to reset",
      className: w("absolute z-20 touch-none select-none", hr[r]),
      ...e
    },
    r
  )),
  /* @__PURE__ */ a("span", { className: "pointer-events-none absolute bottom-1.5 right-1.5 h-2.5 w-2.5 border-b-2 border-r-2 border-ha-muted/50 rounded-br-sm" })
] });
function Si(e) {
  if (!e) return null;
  try {
    const t = JSON.parse(localStorage.getItem(e) ?? "null");
    return t && Number.isFinite(t.w) && Number.isFinite(t.h) ? { w: t.w, h: t.h } : null;
  } catch {
    return null;
  }
}
function gt(e, t) {
  if (e)
    try {
      t ? localStorage.setItem(e, JSON.stringify(t)) : localStorage.removeItem(e);
    } catch {
    }
}
const mr = (e, t, r) => Math.min(Math.max(e, t), Math.max(t, r));
function Ai({
  minWidth: e = 560,
  minHeight: t = 420,
  margin: r = 24,
  storageKey: n
} = {}) {
  const o = Y(null), i = Y(null), [s, l] = C(() => Si(n)), [c, d] = C(!1), u = (m, g) => {
    m.style.width = `${g.w}px`, m.style.height = `${g.h}px`;
  }, f = J(() => {
    const m = (g, b) => {
      const v = i.current;
      if (!v) return;
      cancelAnimationFrame(v.raf), i.current = null, g.currentTarget.releasePointerCapture?.(g.pointerId), d(!1);
      const x = o.current;
      x && (delete x.dataset.resizing, x.style.willChange = ""), b && v.moved && (x && u(x, v.next), l(v.next), gt(n, v.next));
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
        const x = g.clientX - b.startX, _ = g.clientY - b.startY;
        let { w: L, h: H } = b.next;
        b.edge.includes("e") && (L = b.startW + 2 * x), (b.edge === "w" || b.edge === "sw") && (L = b.startW - 2 * x), b.edge.includes("s") && (H = b.startH + 2 * _), b.next = {
          w: mr(L, e, window.innerWidth - r * 2),
          h: mr(H, t, window.innerHeight - r * 2)
        }, b.moved || (b.moved = !0, v.style.maxWidth = "none", v.style.willChange = "width, height", v.dataset.resizing = "true", d(!0)), b.raf || (b.raf = requestAnimationFrame(() => {
          b.raf = 0, u(v, b.next);
        }));
      },
      onPointerUp: (g) => m(g, !0),
      onPointerCancel: (g) => m(g, !1),
      onDoubleClick: () => {
        l(null), gt(n, null);
      }
    };
  }, [e, t, r, n]), p = J(
    () => s ? { width: `min(${s.w}px, 100%)`, height: s.h, maxWidth: "none" } : void 0,
    [s]
  ), h = Q(() => {
    l(null), gt(n, null);
  }, [n]);
  return {
    /** Attach to the dialog box (OpenModal `contentRef`). */
    ref: o,
    /** Apply to the dialog box (OpenModal `contentStyle`). */
    style: p,
    handleProps: f,
    /** True once the user has set a size (or is dragging): content should fill the box. */
    fixed: s !== null || c,
    reset: h
  };
}
const ie = ({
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
  className: f,
  bodyClassName: p,
  resizable: h
}) => {
  const m = Ai(typeof h == "object" ? h : {}), g = !!h, b = g && m.fixed;
  return /* @__PURE__ */ a(Ni, { open: e, onOpenChange: t, children: /* @__PURE__ */ a(
    va,
    {
      ref: g ? m.ref : void 0,
      style: g ? m.style : void 0,
      size: r,
      className: w("overflow-hidden", f),
      children: [
        (n || i || o || c) && /* @__PURE__ */ a(wa, { className: "border-b border-ha-border pb-3 sm:pb-4 text-left", children: /* @__PURE__ */ a("div", { className: "flex flex-wrap items-start justify-between gap-3 pr-8", children: [
          /* @__PURE__ */ a("div", { className: "flex items-start gap-2.5 sm:gap-3 min-w-0", children: [
            i && /* @__PURE__ */ a(
              "div",
              {
                className: w(
                  "h-9 w-9 sm:h-10 sm:w-10 rounded-xl shrink-0 flex items-center justify-center border border-ha-border bg-ha-card-subtle text-ha-primary",
                  s
                ),
                children: i
              }
            ),
            /* @__PURE__ */ a("div", { className: "min-w-0 space-y-0.5", children: [
              n && /* @__PURE__ */ a(ya, { className: "text-sm sm:text-base font-medium text-ha-text flex flex-wrap items-center gap-2", children: [
                /* @__PURE__ */ a("span", { children: n }),
                l
              ] }),
              o && /* @__PURE__ */ a(ka, { className: "text-xs text-ha-muted leading-relaxed line-clamp-2 sm:line-clamp-none", children: o })
            ] })
          ] }),
          c && /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 shrink-0 self-center", children: c })
        ] }) }),
        u && /* @__PURE__ */ a(xa, { className: w("py-1", b && "flex flex-col", p), children: typeof u == "function" ? u({ fixed: b }) : u }),
        d && /* @__PURE__ */ a(_a, { className: "pt-2 sm:pt-3 border-t border-ha-border", children: d }),
        g && /* @__PURE__ */ a(Li, { handleProps: m.handleProps })
      ]
    }
  ) });
};
function pr(e) {
  return e == null || e === "" || e === "unknown" || e === "None" || e === "—" || e === "N/A" || typeof e == "number" && isNaN(e);
}
const ge = ({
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
  if (pr(e))
    return /* @__PURE__ */ a(
      "span",
      {
        className: w("text-ha-muted/60 font-mono select-none tracking-widest", l, s),
        title: c || "No telemetry received from node",
        children: n
      }
    );
  const d = t ? t(e) : e;
  return pr(d) ? /* @__PURE__ */ a(
    "span",
    {
      className: w("text-ha-muted/60 font-mono select-none tracking-widest", l, s),
      title: c || "No telemetry received from node",
      children: n
    }
  ) : /* @__PURE__ */ a(
    "span",
    {
      className: w(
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
}, bt = ({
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
    className: w(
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
), fr = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, gr = da, Hi = (e, t) => (r) => {
  var n;
  if (t?.variants == null) return gr(e, r?.class, r?.className);
  const { variants: o, defaultVariants: i } = t, s = Object.keys(o).map((d) => {
    const u = r?.[d], f = i?.[d];
    if (u === null) return null;
    const p = fr(u) || fr(f);
    return o[d][p];
  }), l = r && Object.entries(r).reduce((d, u) => {
    let [f, p] = u;
    return p === void 0 || (d[f] = p), d;
  }, {}), c = t == null || (n = t.compoundVariants) === null || n === void 0 ? void 0 : n.reduce((d, u) => {
    let { class: f, className: p, ...h } = u;
    return Object.entries(h).every((m) => {
      let [g, b] = m;
      return Array.isArray(b) ? b.includes({
        ...i,
        ...l
      }[g]) : {
        ...i,
        ...l
      }[g] === b;
    }) ? [
      ...d,
      f,
      p
    ] : d;
  }, []);
  return gr(e, s, c, r?.class, r?.className);
}, Mi = Hi(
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
), A = ee(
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
      className: w(Mi({ variant: t, size: r, className: e })),
      ...d,
      children: n ? /* @__PURE__ */ a(z, { children: [
        /* @__PURE__ */ a(te, { className: "h-3.5 w-3.5 animate-spin shrink-0 mr-1.5" }),
        /* @__PURE__ */ a("span", { children: o || l })
      ] }) : /* @__PURE__ */ a(z, { children: [
        i && /* @__PURE__ */ a("span", { className: "mr-1.5 shrink-0 inline-flex items-center", children: i }),
        l,
        s && /* @__PURE__ */ a("span", { className: "ml-1.5 shrink-0 inline-flex items-center", children: s })
      ] })
    }
  )
);
A.displayName = "Button";
const Vi = ({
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
  const [f, p] = C(!1), [h, m] = C(!1), g = () => {
    f || (m(!1), t());
  };
  return /* @__PURE__ */ a(
    ie,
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
          A,
          {
            variant: "outline",
            size: "sm",
            disabled: f,
            onClick: g,
            className: "text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ a(
          A,
          {
            size: "sm",
            disabled: f || h,
            onClick: async () => {
              p(!0);
              try {
                await u(), m(!0), setTimeout(() => {
                  g();
                }, 1200);
              } finally {
                p(!1);
              }
            },
            className: `text-xs font-medium flex items-center gap-1.5 transition-colors ${d}`,
            children: [
              f ? /* @__PURE__ */ a(te, { className: "h-3.5 w-3.5 animate-spin" }) : h ? /* @__PURE__ */ a(oe, { className: "h-3.5 w-3.5 text-ok" }) : null,
              /* @__PURE__ */ a("span", { children: h ? c : f ? l : s })
            ]
          }
        )
      ] })
    }
  );
};
var $i = { "": ["<em>", "</em>"], _: ["<strong>", "</strong>"], "*": ["<strong>", "</strong>"], "~": ["<s>", "</s>"], "\n": ["<br />"], " ": ["<br />"], "-": ["<hr />"] };
function br(e) {
  return e.replace(RegExp("^" + (e.match(/^(\t| )+/) || "")[0], "gm"), "");
}
function $e(e) {
  return (e + "").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function Mt(e, t) {
  var r, n, o, i, s, l = /((?:^|\n+)(?:\n---+|\* \*(?: \*)+)\n)|(?:^``` *(\w*)\n([\s\S]*?)\n```$)|((?:(?:^|\n+)(?:\t|  {2,}).+)+\n*)|((?:(?:^|\n)([>*+-]|\d+\.)\s+.*)+)|(?:!\[([^\]]*?)\]\(([^)]+?)\))|(\[)|(\](?:\(([^)]+?)\))?)|(?:(?:^|\n+)([^\s].*)\n(-{3,}|={3,})(?:\n+|$))|(?:(?:^|\n+)(#{1,6})\s*(.+)(?:\n+|$))|(?:`([^`].*?)`)|(  \n\n*|\n{2,}|__|\*\*|[_*]|~~)/gm, c = [], d = "", u = t || {}, f = 0;
  function p(m) {
    var g = $i[m[1] || ""], b = c[c.length - 1] == m;
    return g ? g[1] ? (b ? c.pop() : c.push(m), g[0 | b]) : g[0] : m;
  }
  function h() {
    for (var m = ""; c.length; ) m += p(c[c.length - 1]);
    return m;
  }
  for (e = e.replace(/^\[(.+?)\]:\s*(.+)$/gm, function(m, g, b) {
    return u[g.toLowerCase()] = b, "";
  }).replace(/^\n+|\n+$/g, ""); o = l.exec(e); ) n = e.substring(f, o.index), f = l.lastIndex, r = o[0], n.match(/[^\\](\\\\)*\\$/) || ((s = o[3] || o[4]) ? r = '<pre class="code ' + (o[4] ? "poetry" : o[2].toLowerCase()) + '"><code' + (o[2] ? ' class="language-' + o[2].toLowerCase() + '"' : "") + ">" + br($e(s).replace(/^\n+|\n+$/g, "")) + "</code></pre>" : (s = o[6]) ? (s.match(/\./) && (o[5] = o[5].replace(/^\d+/gm, "")), i = Mt(br(o[5].replace(/^\s*[>*+.-]/gm, ""))), s == ">" ? s = "blockquote" : (s = s.match(/\./) ? "ol" : "ul", i = i.replace(/^(.*)(\n|$)/gm, "<li>$1</li>")), r = "<" + s + ">" + i + "</" + s + ">") : o[8] ? r = '<img src="' + $e(o[8]) + '" alt="' + $e(o[7]) + '">' : o[10] ? (d = d.replace("<a>", '<a href="' + $e(o[11] || u[n.toLowerCase()]) + '">'), r = h() + "</a>") : o[9] ? r = "<a>" : o[12] || o[14] ? r = "<" + (s = "h" + (o[14] ? o[14].length : o[13] > "=" ? 1 : 2)) + ">" + Mt(o[12] || o[15], u) + "</" + s + ">" : o[16] ? r = "<code>" + $e(o[16]) + "</code>" : (o[17] || o[1]) && (r = p(o[17] || "--"))), d += n, d += r;
  return (d + e.substring(f) + h()).replace(/^\n+|\n+$/g, "");
}
const lt = ee(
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
    }, u = (p) => {
      r || (p.key === " " || p.key === "Enter") && (p.preventDefault(), t?.(!e));
    }, f = o === "sm";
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
        className: w(
          "peer relative inline-flex shrink-0 cursor-pointer items-center rounded-full border transition-colors select-none",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-ha-primary focus-visible:ring-offset-1 focus-visible:ring-offset-ha-card",
          f ? "h-4 w-7 border-transparent" : "h-5 w-9 border-transparent",
          e ? i : "bg-ha-card-subtle border-ha-border hover:border-ha-border/80",
          r && "cursor-not-allowed opacity-50",
          s
        ),
        children: /* @__PURE__ */ a(
          "span",
          {
            className: w(
              "pointer-events-none block rounded-full bg-white shadow-sm ring-0 transition-transform duration-150 ease-in-out",
              f ? w("h-3 w-3", e ? "translate-x-3.5" : "translate-x-0.5") : w("h-4 w-4", e ? "translate-x-[18px]" : "translate-x-0.5")
            )
          }
        )
      }
    );
  }
);
lt.displayName = "Switch";
const Na = ee(
  ({
    checked: e = !1,
    onCheckedChange: t,
    disabled: r = !1,
    id: n,
    label: o,
    description: i,
    className: s,
    boxClassName: l,
    "aria-label": c
  }, d) => {
    const u = () => {
      r || t?.(!e);
    }, p = /* @__PURE__ */ a(
      "div",
      {
        ref: d,
        id: n,
        role: "checkbox",
        "aria-checked": e,
        "aria-disabled": r,
        "aria-label": c || (typeof o == "string" ? o : void 0),
        tabIndex: r ? -1 : 0,
        onClick: u,
        onKeyDown: (h) => {
          r || (h.key === " " || h.key === "Enter") && (h.preventDefault(), t?.(!e));
        },
        className: w(
          "h-4 w-4 shrink-0 rounded border transition-colors select-none",
          "flex items-center justify-center cursor-pointer",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-ha-primary focus-visible:ring-offset-1 focus-visible:ring-offset-ha-card",
          e ? "bg-ha-primary border-ha-primary text-primary-foreground shadow-xs" : "bg-ha-card border-ha-border text-transparent hover:border-ha-border/90",
          r && "cursor-not-allowed opacity-50 border-ha-border bg-ha-card-subtle",
          l
        ),
        children: /* @__PURE__ */ a(
          oe,
          {
            className: w(
              "h-3 w-3 stroke-[3] transition-transform duration-100",
              e ? "scale-100 opacity-100" : "scale-50 opacity-0"
            )
          }
        )
      }
    );
    return !o && !i ? p : /* @__PURE__ */ a(
      "div",
      {
        onClick: u,
        className: w(
          "flex items-start gap-2.5 select-none",
          r ? "cursor-not-allowed opacity-60" : "cursor-pointer",
          s
        ),
        children: [
          /* @__PURE__ */ a("div", { className: "pt-0.5", children: p }),
          /* @__PURE__ */ a("div", { className: "space-y-0.5", children: [
            o && /* @__PURE__ */ a("label", { className: "text-xs font-medium text-ha-text leading-tight block cursor-pointer", children: o }),
            i && /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted leading-relaxed block", children: i })
          ] })
        ]
      }
    );
  }
);
Na.displayName = "Checkbox";
const Ti = ({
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
function Ri(e) {
  const t = N((v) => v.saveNodeMetadata), [r, n] = C(""), [o, i] = C(""), [s, l] = C(""), [c, d] = C(""), [u, f] = C(!1), [p, h] = C(!1), [m, g] = C(null);
  G(() => {
    e && (n(e.indoor_model || ""), i(e.outdoor_model || ""), l(e.location_tag || ""), d(e.custom_notes || ""), h(!1), g(null));
  }, [e]);
  const b = Q(async () => {
    if (!e) return !1;
    f(!0), h(!1), g(null);
    try {
      const v = await t(e.entry_id, {
        indoor_model: r.trim(),
        outdoor_model: o.trim(),
        location_tag: s.trim(),
        custom_notes: c.trim()
      });
      return v && (h(!0), setTimeout(() => h(!1), 2500)), v;
    } catch (v) {
      return g(v?.message || "Failed to save field notes."), !1;
    } finally {
      f(!1);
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
    saveSuccess: p,
    errorMessage: m,
    saveMetadata: b
  };
}
const Ee = nt({
  open: !1,
  setOpen: () => {
  }
}), Di = ({ value: e, onValueChange: t, disabled: r, children: n }) => {
  const [o, i] = C(!1);
  return /* @__PURE__ */ a(
    Ee.Provider,
    {
      value: {
        value: e,
        onValueChange: t,
        open: o,
        setOpen: i,
        disabled: r
      },
      children: /* @__PURE__ */ a("div", { className: "relative w-full", children: n })
    }
  );
}, Pi = ({ placeholder: e, children: t }) => {
  const { value: r } = ne(Ee);
  return /* @__PURE__ */ a("span", { className: "truncate block font-medium", children: t || r || e || "Select option..." });
}, Ca = ee(({ className: e, children: t, ...r }, n) => {
  const { open: o, setOpen: i, disabled: s } = ne(Ee);
  return /* @__PURE__ */ a(
    "button",
    {
      ref: n,
      type: "button",
      disabled: s,
      onClick: () => !s && i(!o),
      className: w(
        "flex h-10 w-full items-center justify-between rounded-lg border border-ha-border bg-ha-card px-3.5 py-2 text-sm text-ha-text shadow-sm placeholder:text-ha-muted/60 focus:outline-none focus:ring-1 focus:ring-info disabled:cursor-not-allowed disabled:opacity-50",
        e
      ),
      ...r,
      children: [
        /* @__PURE__ */ a("div", { className: "flex-1 text-left truncate", children: t }),
        /* @__PURE__ */ a(
          ze,
          {
            className: w(
              "h-4 w-4 opacity-60 ml-2 shrink-0 transition-transform duration-150",
              o && "rotate-180"
            )
          }
        )
      ]
    }
  );
});
Ca.displayName = "SelectTrigger";
const La = ee(({ className: e, children: t, ...r }, n) => {
  const { open: o, setOpen: i } = ne(Ee), s = Y(null);
  return G(() => {
    if (!o) return;
    const l = (d) => {
      const u = d.composedPath();
      if (s.current && !u.includes(s.current)) {
        const f = s.current.parentElement;
        (!f || !u.includes(f)) && i(!1);
      }
    }, c = (d) => {
      d.key === "Escape" && i(!1);
    };
    return window.addEventListener("pointerdown", l), window.addEventListener("keydown", c), () => {
      window.removeEventListener("pointerdown", l), window.removeEventListener("keydown", c);
    };
  }, [o, i]), o ? /* @__PURE__ */ a(
    "div",
    {
      ref: (l) => {
        s.current = l, typeof n == "function" ? n(l) : n && (n.current = l);
      },
      className: w(
        "absolute top-full left-0 mt-1.5 z-50 w-full min-w-[8rem] max-h-64 overflow-y-auto rounded-lg border border-ha-border bg-ha-card text-ha-text shadow-2xl p-1.5 animate-in fade-in zoom-in-95 duration-100",
        e
      ),
      ...r,
      children: t
    }
  ) : null;
});
La.displayName = "SelectContent";
const Oi = ee(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "div",
  {
    ref: r,
    className: w(
      "px-3 py-1.5 text-xs font-semibold text-ha-muted",
      e
    ),
    ...t
  }
));
Oi.displayName = "SelectLabel";
const Ye = ee(({ className: e, children: t, value: r, ...n }, o) => {
  const { value: i, onValueChange: s, setOpen: l } = ne(Ee), c = i === r;
  return /* @__PURE__ */ a(
    "div",
    {
      ref: o,
      role: "option",
      "aria-selected": c,
      onClick: () => {
        s?.(r), l(!1);
      },
      className: w(
        "relative flex w-full cursor-pointer select-none items-center rounded-md py-2 pl-3 pr-8 text-sm outline-none hover:bg-ha-card-subtle hover:text-ha-text transition-colors",
        c && "bg-ha-card-subtle text-ha-primary font-semibold",
        e
      ),
      ...n,
      children: [
        /* @__PURE__ */ a("span", { className: "truncate", children: t }),
        c && /* @__PURE__ */ a("span", { className: "absolute right-2.5 flex h-4 w-4 items-center justify-center", children: /* @__PURE__ */ a(oe, { className: "h-4 w-4 text-info" }) })
      ]
    }
  );
});
Ye.displayName = "SelectItem";
const zi = ee(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "div",
  {
    ref: r,
    className: w("-mx-1 my-1 h-px bg-ha-border", e),
    ...t
  }
));
zi.displayName = "SelectSeparator";
const Sa = ({ node: e, onSaved: t, onCancel: r }) => {
  const n = N(
    (k) => e ? !!k.isTogglingVerboseDebug[e.entry_id] : !1
  ), o = N((k) => k.setVerboseDebug);
  N((k) => k.requestDiagnostics);
  const {
    indoorModel: i,
    setIndoorModel: s,
    outdoorModel: l,
    setOutdoorModel: c,
    locationTag: d,
    setLocationTag: u,
    customNotes: f,
    setCustomNotes: p,
    saveMetadata: h
  } = Ri(e), [m, g] = C("responsive"), [b, v] = C(!0), [x, _] = C(!1), [L, H] = C(!1), [y, V] = C(null);
  G(() => {
    V(null), H(!1);
  }, [e.entry_id]);
  const P = async (k) => {
    if (e.is_online)
      try {
        await o(e.entry_id, k);
      } catch (E) {
        V(E?.message || "Failed to toggle debug logging.");
      }
  }, $ = async () => {
    _(!0), V(null), H(!1);
    try {
      await h() ? (H(!0), setTimeout(() => {
        H(!1), t?.();
      }, 1200)) : V("Failed to save configuration to Home Assistant backend.");
    } catch (k) {
      V(k?.message || "An unexpected error occurred while saving.");
    } finally {
      _(!1);
    }
  };
  return /* @__PURE__ */ a("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ a("div", { className: "space-y-6 py-2 select-text", children: [
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("div", { className: "flex items-center gap-2 pb-2 border-b border-ha-border", children: [
          /* @__PURE__ */ a(ti, { className: "h-4 w-4 text-info" }),
          /* @__PURE__ */ a("h3", { className: "text-xs font-semibold text-ha-text uppercase tracking-wider", children: "Telemetry & Protocol Diagnostics" })
        ] }),
        /* @__PURE__ */ a(
          bt,
          {
            icon: /* @__PURE__ */ a(oi, { className: "h-4 w-4 text-warn" }),
            title: "Verbose Protocol Debugging",
            description: "Stream raw UART packet frames, byte dumps, and internal state transitions over TCP port 8888. Automatically reverts to OFF when panel closes.",
            badge: e.is_verbose_debug ? /* @__PURE__ */ a("span", { className: "text-xs uppercase font-mono px-1.5 py-0.5 rounded bg-warn/20 text-warn border border-warn/40 flex items-center gap-1", children: [
              /* @__PURE__ */ a("span", { className: "h-1.5 w-1.5 rounded-full bg-warn animate-pulse" }),
              "Active"
            ] }) : void 0,
            children: /* @__PURE__ */ a(
              lt,
              {
                checked: !!e.is_verbose_debug,
                disabled: n || e.is_online === !1,
                activeColorClass: "bg-warn border-warn",
                onCheckedChange: P,
                "aria-label": "Toggle Verbose Protocol Debugging"
              }
            )
          }
        ),
        /* @__PURE__ */ a(
          bt,
          {
            icon: /* @__PURE__ */ a(vi, { className: "h-4 w-4 text-info" }),
            title: "Telemetry Stream Cadence",
            description: "Sampling frequency for live HVAC temperatures, power rails, and silicon diagnostics.",
            children: /* @__PURE__ */ a("div", { className: "w-56", children: /* @__PURE__ */ a(Di, { value: m, onValueChange: g, children: [
              /* @__PURE__ */ a(Ca, { className: "h-8 text-xs bg-ha-bg", children: /* @__PURE__ */ a(Pi, { placeholder: "Select mode" }) }),
              /* @__PURE__ */ a(La, { children: [
                /* @__PURE__ */ a(Ye, { value: "responsive", children: "Responsive (1.0s focused / 15s fleet)" }),
                /* @__PURE__ */ a(Ye, { value: "balanced", children: "Balanced (2.0s focused / 20s fleet)" }),
                /* @__PURE__ */ a(Ye, { value: "eco", children: "Eco Mode (5.0s focused / 30s fleet)" })
              ] })
            ] }) })
          }
        ),
        /* @__PURE__ */ a(
          bt,
          {
            icon: /* @__PURE__ */ a(pi, { className: "h-4 w-4 text-ok" }),
            title: "Auto-Query On Expansion",
            description: "Automatically trigger on-demand hardware diagnostics when expanding this controller card.",
            noBorder: !0,
            children: /* @__PURE__ */ a(
              Na,
              {
                checked: b,
                onCheckedChange: v,
                "aria-label": "Toggle Auto-Query On Expansion"
              }
            )
          }
        )
      ] }),
      /* @__PURE__ */ a("div", { className: "space-y-3", children: [
        /* @__PURE__ */ a("div", { className: "flex items-center gap-2 pb-2 border-b border-ha-border", children: [
          /* @__PURE__ */ a(Ft, { className: "h-4 w-4 text-info" }),
          /* @__PURE__ */ a("h3", { className: "text-xs font-semibold text-ha-text uppercase tracking-wider", children: "Physical Installation & Field Notes" })
        ] }),
        /* @__PURE__ */ a(
          Ti,
          {
            indoorModel: i,
            setIndoorModel: s,
            outdoorModel: l,
            setOutdoorModel: c,
            locationTag: d,
            setLocationTag: u,
            customNotes: f,
            setCustomNotes: p
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ a("div", { className: "pt-3 border-t border-ha-border", children: /* @__PURE__ */ a("div", { className: "w-full flex flex-col sm:flex-row items-center justify-between gap-3", children: [
      /* @__PURE__ */ a("div", { className: "text-xs min-h-5 flex items-center", children: [
        L && /* @__PURE__ */ a("span", { className: "text-ok flex items-center gap-1.5 font-medium animate-in fade-in", children: [
          /* @__PURE__ */ a(Oe, { className: "h-4 w-4" }),
          "Settings saved permanently to Home Assistant host."
        ] }),
        y && /* @__PURE__ */ a("span", { className: "text-fault flex items-center gap-1.5 font-medium animate-in fade-in", children: [
          /* @__PURE__ */ a(it, { className: "h-4 w-4 shrink-0" }),
          y
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "flex items-center gap-2 self-end sm:self-center", children: [
        r && /* @__PURE__ */ a(
          A,
          {
            variant: "outline",
            size: "sm",
            disabled: x,
            onClick: r,
            className: "border-ha-border bg-ha-card text-ha-muted hover:text-ha-text",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ a(
          A,
          {
            size: "sm",
            isLoading: x,
            loadingText: "Saving...",
            onClick: $,
            leftIcon: /* @__PURE__ */ a(fi, { className: "h-4 w-4" }),
            className: "bg-ha-primary hover:bg-info/90 text-primary-foreground font-medium",
            children: "Save Settings"
          }
        )
      ] })
    ] }) })
  ] });
}, Ei = ({ open: e, onClose: t, node: r }) => !e || !r ? null : /* @__PURE__ */ a(
  ie,
  {
    open: e,
    onOpenChange: t,
    size: "lg",
    icon: /* @__PURE__ */ a(fa, { className: "h-5 w-5 text-info" }),
    title: `Controller Settings (${r.mac_suffix})`,
    subtitle: `${r.name || "OpenHVAC Controller"} • IP: ${r.host || "Unknown"}`,
    badge: /* @__PURE__ */ a("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-ha-card-subtle text-ha-text border border-ha-border", children: r.brand ? r.brand.toUpperCase() : "UNASSIGNED" }),
    children: /* @__PURE__ */ a(Sa, { node: r, onSaved: t, onCancel: t })
  }
), de = {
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
}, Me = {
  stable: "Stable",
  prerelease: "Early access"
}, vt = (e) => e ? `the ${e} port` : "the AC connector", Wt = {
  cable_disconnected: {
    title: "Cable unplugged",
    fix: ({ port: e }) => `Make sure the adapter is firmly plugged into ${vt(e)} on the indoor unit.`
  },
  bus_silent: {
    title: "Your AC isn't answering",
    fix: ({ port: e }) => `Check the adapter is in ${vt(e)}. If it is, the selected AC brand may not match your unit.`
  },
  polarity_reversed: {
    title: "Data lines are swapped",
    fix: ({ port: e }) => `Check the cable at ${vt(e)}. Some indoor unit models use inverted data lines: pick your model under Connection settings.`
  },
  power_fault: {
    title: "Power problem",
    fix: ({ params: e }) => e.supply_voltage != null ? `The adapter's supply dropped to ${e.supply_voltage} V. Check the cable and connector.` : "The adapter's supply voltage is out of range. Check the cable and connector."
  },
  rolled_back: {
    title: "The last update was reverted",
    fix: ({ params: e }) => e.attempted_version ? `Version ${e.attempted_version} didn't start correctly, so the adapter went back to its previous version.` : "The new version didn't start correctly, so the adapter went back to its previous version."
  },
  safe_recovery: {
    title: "Communication paused after repeated errors",
    fix: () => "The adapter stopped talking to the AC to protect it and will retry by itself. If this keeps happening, reinstall the firmware."
  }
}, pe = [
  { key: "download", label: "Downloading", hint: "Getting the file and making sure it is intact.", states: ["preflight", "downloading", "verifying"] },
  { key: "install", label: "Installing", hint: "Sending the new version to the adapter.", states: ["flashing"] },
  { key: "restart", label: "Restarting", hint: "The adapter is restarting into the new version.", states: ["rebooting"] },
  { key: "check", label: "Checking", hint: "Trial run: the new version must stay stable, or the adapter switches back by itself.", states: ["verifying_slot"] },
  { key: "connect", label: "Connecting to your AC", hint: "Waiting for your AC to answer on the new version.", states: ["awaiting_ac"] }
];
function Fi(e) {
  return e ? e === "completed" ? pe.length : pe.findIndex((t) => t.states.includes(e)) : -1;
}
function Aa(e, t) {
  return e ? `${e.brand_name} · ${e.protocol_port}` : t;
}
const Ii = { none: "N", even: "E", odd: "O" };
function et(e) {
  const t = [];
  return e.baud && t.push(`${e.baud} baud`), e.parity && e.stop_bits ? t.push(`8${Ii[e.parity]}${e.stop_bits}`) : e.parity ? t.push(`parity ${e.parity}`) : e.stop_bits && t.push(`${e.stop_bits} stop bit${e.stop_bits === 2 ? "s" : ""}`), t.length ? t.join(" · ") : null;
}
function Le(e) {
  if (e.inv_rx === void 0 && e.inv_tx === void 0) return null;
  const t = [e.inv_rx && "RX", e.inv_tx && "TX"].filter(Boolean);
  return t.length === 0 ? "Normal lines" : `${t.join(" and ")} inverted`;
}
function vr(e) {
  return [Le(e), et(e)].filter(Boolean).join(" · ") || "No changes";
}
const Bi = {
  needs_firmware: "Needs a firmware update",
  needs_format_support: "Needs firmware that can change the baud rate"
}, xr = [
  { key: "send", label: "Sending settings", states: ["applying"] },
  { key: "check", label: "Checking your AC answers", states: ["awaiting_ac"] }
];
function ct(e) {
  const t = e?.active;
  return t ? t.source === "compiled" || !t.id ? "Standard" : t.id === "custom" ? "Custom" : e?.recipes.find((r) => r.id === t.id)?.name ?? t.id : null;
}
function Ha(e) {
  const t = de[e.health]?.label ?? de.offline.label;
  if (e.health !== "no_ac_response" && e.health !== "fault") return t;
  const r = e.health_reasons?.[0];
  return r && Wt[r.code]?.title || t;
}
const ji = {
  restarting: "Restarting the adapter",
  rebooting: "Restarting the adapter",
  rolling_back: "Going back to the previous version",
  verifying: "Checking the adapter came back"
}, Re = ee(
  ({ className: e, value: t = 0, ...r }, n) => /* @__PURE__ */ a(
    "div",
    {
      ref: n,
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": t,
      className: w(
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
Re.displayName = "Progress";
function Ui(e, t) {
  const r = e === "verifying_slot", n = Y(null), o = Y(null), [, i] = ot((l) => l + 1, 0);
  return r ? (n.current === null && (n.current = Date.now()), o.current === null && t && t > 0 && (o.current = t)) : (n.current = null, o.current = null), G(() => {
    if (!r) return;
    const l = setInterval(i, 1e3);
    return () => clearInterval(l);
  }, [r]), !r || n.current === null ? null : { elapsed: Math.floor((Date.now() - n.current) / 1e3), total: o.current };
}
function wr(e) {
  if (e.total === null) return `${e.elapsed} s`;
  const t = e.total - e.elapsed;
  return t > 0 ? `${t} s left` : "Almost done";
}
const Zt = ({ state: e, progress: t, probationS: r, compact: n = !1 }) => {
  const o = Fi(e), i = pe[Math.max(0, Math.min(o, pe.length - 1))], s = e === "flashing", l = Ui(e, r);
  return n ? /* @__PURE__ */ a("div", { className: "w-full min-w-0 space-y-1.5", children: [
    /* @__PURE__ */ a("div", { className: "flex items-center justify-between gap-2 text-sm", children: [
      /* @__PURE__ */ a("span", { className: "flex items-center gap-2 min-w-0 text-ha-text", children: [
        /* @__PURE__ */ a(te, { className: "h-4 w-4 animate-spin text-info shrink-0" }),
        /* @__PURE__ */ a("span", { className: "truncate", children: [
          i ? i.label : "Preparing",
          "…"
        ] }),
        l && /* @__PURE__ */ a("span", { className: "text-ha-muted shrink-0 tabular-nums", children: [
          "· ",
          wr(l)
        ] })
      ] }),
      /* @__PURE__ */ a("span", { className: "text-xs text-ha-muted shrink-0", children: [
        "Step ",
        Math.max(1, o + 1),
        " of ",
        pe.length
      ] })
    ] }),
    s && /* @__PURE__ */ a(Re, { value: t, className: "h-1.5 border-0" })
  ] }) : /* @__PURE__ */ a("div", { className: "space-y-3", children: [
    /* @__PURE__ */ a("ol", { className: "space-y-2.5", children: pe.map((c, d) => {
      const u = d < o, f = d === o;
      return /* @__PURE__ */ a("li", { className: "flex items-center gap-3 text-sm", children: [
        /* @__PURE__ */ a(
          "span",
          {
            className: w(
              "h-6 w-6 rounded-full flex items-center justify-center shrink-0 border",
              u && "bg-ok text-primary-foreground border-ok",
              f && "border-info text-info",
              !u && !f && "border-ha-border text-ha-muted"
            ),
            children: u ? /* @__PURE__ */ a(oe, { className: "h-4 w-4" }) : f ? /* @__PURE__ */ a(te, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ a("span", { className: "text-xs", children: d + 1 })
          }
        ),
        /* @__PURE__ */ a("span", { className: w(f ? "text-ha-text font-medium" : u ? "text-ha-text" : "text-ha-muted"), children: [
          c.label,
          f && c.key === "install" ? ` (${Math.round(t)}%)` : "",
          f && l && c.key === "check" && /* @__PURE__ */ a("span", { className: "font-normal text-info tabular-nums", children: [
            " · ",
            wr(l)
          ] })
        ] })
      ] }, c.key);
    }) }),
    i && o >= 0 && o < pe.length && /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: i.hint })
  ] });
};
function _r(e, t) {
  const r = t.track ?? "stable", n = e.targets?.[r];
  if (n) return { brand: e, channel: r, release: n, needsEarlyAccess: !1 };
  const o = e.targets?.prerelease;
  return o ? { brand: e, channel: "prerelease", release: o, needsEarlyAccess: !0 } : null;
}
const Wi = ({ nodeId: e, onClose: t }) => {
  const r = Pe(e), n = N(($) => $.catalog), o = N(($) => $.flashNode), i = N(($) => $.setNodeChannel), s = N(($) => $.errors[e]), [l, c] = C("pick"), [d, u] = C(null), [f, p] = C(!1), [h, m] = C({
    brand: null,
    plan: null
  }), g = Y(!1), b = Y(void 0);
  if (G(() => {
    if (l !== "installing" || !r) return;
    if (r.ota_in_progress) {
      g.current = !0;
      return;
    }
    const $ = r.ota_state === "completed" || r.ota_state === "failed";
    (g.current || $ && r.ota_state !== b.current) && c("result");
  }, [l, r?.ota_in_progress, r?.ota_state, r]), !r) return null;
  const v = n?.brands ?? [], x = !r.brand, _ = async ($) => {
    m({
      brand: r.brand,
      plan: r.brand ? L(r.brand) : null
    }), g.current = !1, b.current = r.ota_state, c("installing"), $.needsEarlyAccess && await i(r, "prerelease"), await o(r, $.brand.key, $.release.version) || c("result");
  }, L = ($) => {
    const k = v.find((E) => E.key === $);
    return k ? _r(k, r) : null;
  }, H = r.ota_state === "failed" || !!s && l === "result", y = r.ac_response === "ok";
  let V, P;
  if (l === "pick")
    V = /* @__PURE__ */ a("div", { className: "space-y-3", children: [
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: "Choose the brand of the indoor unit this adapter is plugged into. The adapter will install the matching firmware over your network." }),
      v.length === 0 ? /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted py-6 text-center", children: "The firmware list hasn't loaded yet. Check your internet connection and try again." }) : /* @__PURE__ */ a("ul", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2", children: v.map(($) => {
        const k = _r($, r), E = $.key === r.brand;
        return /* @__PURE__ */ a("li", { children: /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            disabled: !k || E,
            onClick: () => {
              k && (u(k), p(!1), c("confirm"));
            },
            className: w(
              "w-full text-left rounded-lg border px-3 py-3 transition-colors",
              "border-ha-border hover:border-ha-primary hover:bg-ha-card-subtle/50",
              "disabled:hover:border-ha-border disabled:hover:bg-transparent disabled:cursor-default",
              E && "border-ha-primary"
            ),
            children: [
              /* @__PURE__ */ a("span", { className: "flex items-center justify-between gap-2", children: [
                /* @__PURE__ */ a("span", { className: "text-sm font-medium", children: $.brand_name }),
                E && /* @__PURE__ */ a("span", { className: "text-xs text-ha-primary", children: "Current" })
              ] }),
              /* @__PURE__ */ a("span", { className: "block text-sm text-ha-muted", children: [
                "Uses the ",
                $.protocol_port,
                " port"
              ] }),
              k?.needsEarlyAccess && !E && /* @__PURE__ */ a("span", { className: "block text-xs text-info mt-1", children: "Early access only" })
            ]
          }
        ) }, $.key);
      }) })
    ] }), P = /* @__PURE__ */ a(A, { variant: "ghost", onClick: t, children: "Cancel" });
  else if (l === "confirm" && d) {
    const $ = d.needsEarlyAccess && !f;
    V = /* @__PURE__ */ a("div", { className: "space-y-4", children: [
      /* @__PURE__ */ a("div", { className: "flex gap-3 rounded-lg bg-ha-card-subtle/60 p-3", children: [
        /* @__PURE__ */ a(Ht, { className: "h-6 w-6 shrink-0 text-ha-primary" }),
        /* @__PURE__ */ a("p", { className: "text-sm", children: [
          "Plug the adapter into the ",
          /* @__PURE__ */ a("strong", { children: d.brand.protocol_port }),
          " port on your",
          " ",
          /* @__PURE__ */ a("strong", { children: d.brand.brand_name }),
          " indoor unit, then install."
        ] })
      ] }),
      /* @__PURE__ */ a("dl", { className: "text-sm space-y-1", children: [
        /* @__PURE__ */ a("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ a("dt", { className: "text-ha-muted w-24", children: "Firmware" }),
          /* @__PURE__ */ a("dd", { children: [
            d.release.version,
            " · ",
            Me[d.channel]
          ] })
        ] }),
        /* @__PURE__ */ a("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ a("dt", { className: "text-ha-muted w-24", children: "Takes" }),
          /* @__PURE__ */ a("dd", { children: "About 2 minutes. Keep the indoor unit powered." })
        ] })
      ] }),
      d.needsEarlyAccess && /* @__PURE__ */ a("label", { className: "flex gap-3 items-start rounded-lg border border-ha-border p-3 cursor-pointer", children: [
        /* @__PURE__ */ a(
          "input",
          {
            type: "checkbox",
            className: "mt-1 accent-[var(--ha-primary)]",
            checked: f,
            onChange: (k) => p(k.currentTarget.checked)
          }
        ),
        /* @__PURE__ */ a("span", { className: "text-sm", children: [
          /* @__PURE__ */ a("span", { className: "font-medium", children: "Use Early access for this adapter" }),
          /* @__PURE__ */ a("span", { className: "block text-ha-muted", children: [
            d.brand.brand_name,
            " has no stable release yet. Early access firmware is tested, but may have rough edges. You can switch back to Stable later."
          ] })
        ] })
      ] })
    ] }), P = /* @__PURE__ */ a(z, { children: [
      /* @__PURE__ */ a(A, { variant: "ghost", onClick: () => c("pick"), children: "Back" }),
      /* @__PURE__ */ a(A, { disabled: $, onClick: () => _(d), children: [
        "Install ",
        d.brand.brand_name,
        " firmware"
      ] })
    ] });
  } else if (l === "installing")
    V = /* @__PURE__ */ a("div", { className: "space-y-4", children: [
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
        "Installing ",
        d?.brand.brand_name,
        " firmware. Keep the indoor unit powered. You can close this window; progress also shows on the adapter's card."
      ] }),
      /* @__PURE__ */ a(Zt, { state: r.ota_state, progress: r.ota_progress, probationS: r.advanced_telemetry?.trial_remaining_s })
    ] }), P = /* @__PURE__ */ a(A, { variant: "ghost", onClick: t, children: "Close" });
  else {
    const $ = h.plan;
    H ? (V = /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(He, { className: "h-6 w-6 shrink-0 text-fault" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "The installation didn't finish" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
          s || r.status_message || "The adapter kept its previous firmware.",
          " Your adapter is still usable."
        ] })
      ] })
    ] }), P = /* @__PURE__ */ a(z, { children: [
      /* @__PURE__ */ a(A, { variant: "ghost", onClick: t, children: "Close" }),
      d && /* @__PURE__ */ a(A, { onClick: () => _(d), children: "Try again" })
    ] })) : y ? (V = /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(Oe, { className: "h-6 w-6 shrink-0 text-ok" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "Talking to your AC" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
          d?.brand.brand_name,
          " firmware ",
          d?.release.version,
          " is installed and your indoor unit is answering."
        ] })
      ] })
    ] }), P = /* @__PURE__ */ a(A, { onClick: t, children: "Done" })) : (V = /* @__PURE__ */ a("div", { className: "space-y-3", children: /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(Ce, { className: "h-6 w-6 shrink-0 text-warn" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "Installed, but your AC isn't answering yet" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
          "The firmware installed correctly. Check that the adapter is plugged into the",
          " ",
          d?.brand.protocol_port,
          " port and the indoor unit is powered. If your AC is a different brand, pick another one."
        ] })
      ] })
    ] }) }), P = /* @__PURE__ */ a(z, { children: [
      $ && h.brand !== d?.brand.key && /* @__PURE__ */ a(A, { variant: "ghost", onClick: () => _($), children: [
        "Switch back to ",
        $.brand.brand_name
      ] }),
      /* @__PURE__ */ a(A, { variant: "outline", onClick: () => c("pick"), children: "Try another brand" }),
      /* @__PURE__ */ a(A, { onClick: t, children: "Done" })
    ] }));
  }
  return /* @__PURE__ */ a(
    ie,
    {
      open: !0,
      onOpenChange: ($) => !$ && t(),
      size: "md",
      icon: l === "result" && y && !H ? /* @__PURE__ */ a(oe, { className: "h-5 w-5" }) : /* @__PURE__ */ a(Ht, { className: "h-5 w-5" }),
      title: x ? `Set up ${r.name}` : `Change AC for ${r.name}`,
      subtitle: l === "pick" ? "Which AC is this adapter connected to?" : void 0,
      footer: /* @__PURE__ */ a("div", { className: "flex flex-wrap justify-end gap-2 w-full", children: P }),
      children: /* @__PURE__ */ a("div", { className: "py-2", children: V })
    }
  );
};
function dt(e) {
  return N(
    (t) => e ? t.catalog?.brands.find((r) => r.key === e) : void 0
  );
}
function Ma(e) {
  const t = N((o) => o.setActiveModal), r = e.is_online !== !1, n = e.ota_in_progress || !!e.action_in_progress;
  return J(
    () => [
      {
        key: "change_ac",
        label: "Change AC brand",
        icon: xi,
        onSelect: () => t("change_ac", e),
        disabled: !r || n
      },
      {
        key: "version_history",
        label: "Version history",
        icon: pa,
        onSelect: () => t("version_history", e),
        disabled: !e.brand
      },
      {
        key: "changelog",
        label: "What's new",
        icon: Ft,
        onSelect: () => t("changelog", e, e.update?.to_version ?? e.installed_version ?? void 0),
        disabled: !e.brand
      },
      {
        key: "restart",
        label: "Restart adapter",
        icon: It,
        onSelect: () => t("restart", e),
        disabled: !r || n,
        separated: !0
      },
      {
        key: "settings",
        label: "Settings & notes",
        icon: fa,
        onSelect: () => t("settings", e)
      }
    ],
    [e, r, n, t]
  );
}
const Zi = [1200, 2400, 4800, 9600, 19200, 38400, 57600, 115200], yr = ["applying", "awaiting_ac"], xt = ({ title: e, detail: t, badge: r, current: n, disabledReason: o, onClick: i }) => /* @__PURE__ */ a(
  "button",
  {
    type: "button",
    disabled: !!o,
    onClick: i,
    className: w(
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
), Yi = ({ state: e }) => {
  const t = xr.findIndex((r) => r.states.includes(e));
  return /* @__PURE__ */ a("ol", { className: "space-y-2.5", children: xr.map((r, n) => {
    const o = t > n || e === "completed", i = n === t;
    return /* @__PURE__ */ a("li", { className: "flex items-center gap-3 text-sm", children: [
      /* @__PURE__ */ a(
        "span",
        {
          className: w(
            "h-6 w-6 rounded-full flex items-center justify-center shrink-0 border",
            o && "bg-ok text-primary-foreground border-ok",
            i && "border-info text-info",
            !o && !i && "border-ha-border text-ha-muted"
          ),
          children: o ? /* @__PURE__ */ a(oe, { className: "h-4 w-4" }) : i ? /* @__PURE__ */ a(te, { className: "h-4 w-4 animate-spin" }) : n + 1
        }
      ),
      /* @__PURE__ */ a("span", { className: w(!o && !i && "text-ha-muted"), children: r.label })
    ] }, r.key);
  }) });
}, wt = ({ label: e, value: t, disabled: r, options: n, onChange: o }) => /* @__PURE__ */ a("label", { className: "flex items-center justify-between gap-3 text-sm py-1.5", children: [
  /* @__PURE__ */ a("span", { className: w(r && "text-ha-muted"), children: e }),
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
] }), Ki = ({ node: e, value: t, onChange: r }) => {
  const [n, o] = C(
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
      /* @__PURE__ */ a(lt, { checked: !!t[l], onCheckedChange: (u) => s({ [l]: u }), "aria-label": c })
    ] }, l)) }),
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        onClick: () => o((l) => !l),
        "aria-expanded": n,
        className: "flex items-center gap-1 text-sm font-medium text-ha-primary",
        children: [
          /* @__PURE__ */ a(ze, { className: w("h-4 w-4 transition-transform", n && "rotate-180") }),
          "Advanced"
        ]
      }
    ),
    n && /* @__PURE__ */ a("div", { className: "rounded-lg border border-ha-border p-3 space-y-1", children: [
      !i && /* @__PURE__ */ a("p", { className: "flex gap-2 text-xs text-ha-muted pb-1", children: [
        /* @__PURE__ */ a(Ce, { className: "h-4 w-4 shrink-0 text-info" }),
        "This firmware can't change the baud rate or data format yet."
      ] }),
      /* @__PURE__ */ a(
        wt,
        {
          label: "Baud rate",
          disabled: !i,
          value: t.baud ? String(t.baud) : "",
          options: [["", "Brand default"], ...Zi.map((l) => [String(l), `${l}`])],
          onChange: (l) => s({ baud: l ? Number(l) : void 0 })
        }
      ),
      /* @__PURE__ */ a(
        wt,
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
        wt,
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
}, Gi = ({ nodeId: e, onClose: t }) => {
  const r = Pe(e), n = dt(r?.brand ?? null), o = N((S) => S.applyRecipe), i = N((S) => S.revertRecipe), s = N((S) => S.useDefaultRecipe), l = N((S) => S.setActiveModal), c = r?.recipe ?? null, d = c ? yr.includes(c.state) : !1, [u, f] = C(d ? "applying" : "pick"), [p, h] = C(() => {
    const S = c?.active;
    return S ? { inv_rx: !!S.uart.inv_rx, inv_tx: !!S.uart.inv_tx } : { inv_rx: !1, inv_tx: !1 };
  }), [m, g] = C(null), [b, v] = C(null), x = Y(d), _ = Y(c?.state);
  if (G(() => {
    if (u !== "applying" || !c) return;
    if (yr.includes(c.state)) {
      x.current = !0;
      return;
    }
    (c.state === "completed" || c.state === "failed") && (x.current || c.state !== _.current) && f("result");
  }, [u, c?.state, c]), !r || !c) return null;
  const L = async (S, I) => {
    g(S), v(null), x.current = !1, _.current = c.state, f("applying");
    const X = I ? await I() : S.kind === "recipe" ? await o(r, { recipeId: S.recipe.id }) : S.kind === "custom" ? await o(r, { custom: S.uart }) : S.kind === "default" ? await s(r) : await i(r);
    X && (v(X), f("result"));
  }, H = r.is_online !== !1, y = r.ota_in_progress || !!r.action_in_progress, V = c.active, P = V ? V.source === "compiled" ? null : V.id : void 0, $ = new Set(c.suggested), k = [...c.recipes].sort((S, I) => Number($.has(I.id)) - Number($.has(S.id))), E = n?.uart ?? null;
  let D, R;
  if (!c.supported)
    D = /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(Ce, { className: "h-6 w-6 shrink-0 text-info" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "This firmware can't change connection settings" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: "Update the adapter to the latest firmware, then come back here to pick the settings for your indoor unit." })
      ] })
    ] }), R = /* @__PURE__ */ a(A, { onClick: t, children: "Close" });
  else if (u === "pick")
    D = /* @__PURE__ */ a("div", { className: "space-y-3", children: [
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
        "Most indoor units work with the standard settings. Some models need different ones; pick yours if it's listed.",
        !r.indoor_model && c.recipes.length > 0 && /* @__PURE__ */ a(z, { children: [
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
          xt,
          {
            title: "Standard",
            detail: E ? `${n?.brand_name ?? "Brand"} default · ${vr(E)}` : "The brand's own settings",
            current: P === null,
            onClick: () => L({ kind: "default" })
          }
        ) }),
        k.map((S) => /* @__PURE__ */ a("li", { children: /* @__PURE__ */ a(
          xt,
          {
            title: S.name,
            detail: [vr(S.uart), S.models.length > 1 ? `Models: ${S.models.join(", ")}` : null, S.notes || null].filter(Boolean).join(" · "),
            current: P === S.id,
            badge: $.has(S.id) ? /* @__PURE__ */ a("span", { className: "text-xs text-ok shrink-0", children: "Matches your unit" }) : S.verified ? /* @__PURE__ */ a("span", { className: "text-xs text-ha-muted shrink-0", children: "Verified" }) : void 0,
            disabledReason: S.blocked ? Bi[S.blocked] : null,
            onClick: () => L({ kind: "recipe", recipe: S })
          }
        ) }, S.id)),
        /* @__PURE__ */ a("li", { children: /* @__PURE__ */ a(
          xt,
          {
            title: "Custom…",
            detail: "Set the line inversion yourself",
            current: P === "custom",
            onClick: () => f("custom")
          }
        ) })
      ] })
    ] }), R = /* @__PURE__ */ a(A, { variant: "ghost", onClick: t, children: "Cancel" });
  else if (u === "custom")
    D = /* @__PURE__ */ a(Ki, { node: r, value: p, onChange: h }), R = /* @__PURE__ */ a(z, { children: [
      /* @__PURE__ */ a(A, { variant: "ghost", onClick: () => f("pick"), children: "Back" }),
      /* @__PURE__ */ a(A, { onClick: () => L({ kind: "custom", uart: p }), children: "Apply" })
    ] });
  else if (u === "applying")
    D = /* @__PURE__ */ a("div", { className: "space-y-4", children: [
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: "Applying the new settings. This takes about 30 seconds; the AC keeps running as it was." }),
      /* @__PURE__ */ a(Yi, { state: c.state })
    ] }), R = /* @__PURE__ */ a(A, { variant: "ghost", onClick: t, children: "Close" });
  else {
    const S = !!b || c.state === "failed", I = m?.kind === "recipe" ? `Settings for ${m.recipe.name}` : m?.kind === "custom" ? "Your custom settings" : m?.kind === "revert" ? "Your previous settings" : "Standard settings";
    S ? (D = /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(He, { className: "h-6 w-6 shrink-0 text-fault" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "The settings weren't applied" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: b || c.error || "The adapter kept its previous settings." })
      ] })
    ] }), R = /* @__PURE__ */ a(z, { children: [
      /* @__PURE__ */ a(A, { variant: "ghost", onClick: t, children: "Close" }),
      /* @__PURE__ */ a(A, { variant: "outline", onClick: () => f("pick"), children: "Choose again" })
    ] })) : c.ac_response === "ok" ? (D = /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(Oe, { className: "h-6 w-6 shrink-0 text-ok" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "Talking to your AC" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
          I,
          " are active and your indoor unit is answering."
        ] })
      ] })
    ] }), R = /* @__PURE__ */ a(A, { onClick: t, children: "Done" })) : (D = /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(Ce, { className: "h-6 w-6 shrink-0 text-warn" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "Didn't work: your AC isn't answering" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
          I,
          " are active, but the indoor unit stopped responding. Go back to the previous settings, or try another option."
        ] })
      ] })
    ] }), R = /* @__PURE__ */ a(z, { children: [
      /* @__PURE__ */ a(A, { variant: "ghost", onClick: t, children: "Keep anyway" }),
      /* @__PURE__ */ a(A, { variant: "outline", onClick: () => f("pick"), children: "Try another" }),
      c.can_revert && /* @__PURE__ */ a(A, { onClick: () => L({ kind: "revert" }, () => i(r)), children: "Go back" })
    ] }));
  }
  const F = !H || y;
  return /* @__PURE__ */ a(
    ie,
    {
      open: !0,
      onOpenChange: (S) => !S && t(),
      size: "md",
      icon: /* @__PURE__ */ a(ai, { className: "h-5 w-5" }),
      title: `Connection settings for ${r.name}`,
      subtitle: u === "pick" && V ? `Now using: ${ct(c)}${Le(V.uart) ? ` · ${Le(V.uart)}` : ""}${et(V.uart) ? ` · ${et(V.uart)}` : ""}` : void 0,
      footer: /* @__PURE__ */ a("div", { className: "flex flex-wrap justify-end gap-2 w-full", children: R }),
      children: /* @__PURE__ */ a("div", { className: "py-2", children: F && (u === "pick" || u === "custom") ? /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: H ? "Wait for the current task on this adapter to finish." : "The adapter is offline." }) : D })
    }
  );
}, kr = (e) => e && e.replace(/^v/, ""), Xi = ({ nodeId: e, onClose: t }) => {
  const r = Pe(e), n = N((p) => p.hass), o = N((p) => p.flashNode), i = N((p) => p.setActiveModal), s = dt(r?.brand), [l, c] = C(null);
  if (!r) return null;
  const d = kr(r.installed_version), u = r.is_online !== !1, f = r.ota_in_progress || !!r.action_in_progress;
  return /* @__PURE__ */ a(
    ie,
    {
      open: !0,
      onOpenChange: (p) => !p && t(),
      size: "md",
      icon: /* @__PURE__ */ a(pa, { className: "h-5 w-5" }),
      title: "Version history",
      subtitle: s ? `${s.brand_name} firmware for ${r.name}` : r.name,
      footer: /* @__PURE__ */ a(A, { variant: "ghost", onClick: t, children: "Close" }),
      children: !s || s.history.length === 0 ? /* @__PURE__ */ a("p", { className: "py-6 text-center text-sm text-ha-muted", children: "No versions published for this AC brand." }) : /* @__PURE__ */ a("ul", { className: "divide-y divide-ha-divider", children: s.history.map((p) => {
        const h = kr(p.version) === d, m = De(p.published_at, n, { withDatePrefix: !0 });
        return /* @__PURE__ */ a("li", { className: "py-3 flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ a("div", { className: "min-w-0", children: [
            /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: [
              p.version,
              /* @__PURE__ */ a("span", { className: "text-ha-muted font-normal", children: [
                " ",
                "· ",
                Me[p.channel] ?? p.channel
              ] })
            ] }),
            m && /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted", children: m })
          ] }),
          /* @__PURE__ */ a("div", { className: "flex items-center gap-2 shrink-0", children: [
            /* @__PURE__ */ a(
              A,
              {
                variant: "ghost",
                size: "sm",
                className: "text-ha-primary",
                onClick: () => i("changelog", r, p.version),
                children: "Notes"
              }
            ),
            h ? /* @__PURE__ */ a("span", { className: "text-xs text-ha-muted px-2", children: "Installed" }) : l === p.version ? /* @__PURE__ */ a(
              A,
              {
                size: "sm",
                disabled: !u || f,
                onClick: async () => {
                  await o(r, s.key, p.version), t();
                },
                children: "Confirm install"
              }
            ) : /* @__PURE__ */ a(
              A,
              {
                variant: "outline",
                size: "sm",
                disabled: !u || f,
                className: w(!u && "opacity-50"),
                onClick: () => c(p.version),
                children: "Install"
              }
            )
          ] })
        ] }, p.version);
      }) })
    }
  );
}, qi = ({ onClose: e }) => {
  const t = N((i) => i.fleetNodes), r = N((i) => i.catalog), n = N((i) => i.updateAll), o = J(() => zt(t), [t]);
  return /* @__PURE__ */ a(
    ie,
    {
      open: !0,
      onOpenChange: (i) => !i && e(),
      size: "md",
      icon: /* @__PURE__ */ a(ri, { className: "h-5 w-5" }),
      title: `Update ${o.length} ${o.length === 1 ? "adapter" : "adapters"}?`,
      subtitle: "Each adapter installs the latest firmware for its own AC brand. Keep the indoor units powered.",
      footer: /* @__PURE__ */ a("div", { className: "flex justify-end gap-2 w-full", children: [
        /* @__PURE__ */ a(A, { variant: "ghost", onClick: e, children: "Cancel" }),
        /* @__PURE__ */ a(
          A,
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
            i.update?.channel && /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted", children: Me[i.update.channel] ?? i.update.channel })
          ] })
        ] }, i.node_id);
      }) })
    }
  );
}, Qi = () => {
  const e = N((b) => b.activeModal), t = N((b) => b.setActiveModal), r = N((b) => b.restartNode), n = N((b) => b.rollbackNode), o = N((b) => b.getReleaseNotes), [i, s] = C(!1), [l, c] = C(null), d = e.node, u = e.type !== null && d !== null, f = e.targetVersion || d?.update?.to_version || d?.installed_version || void 0, p = J(() => l ? Mt(l) : "", [l]);
  G(() => {
    if (e.type === "changelog" && d) {
      s(!0);
      const b = e.targetVersion || d.update?.to_version || d.installed_version || "", v = d.brand || "";
      b && v ? o(b, v).then((x) => {
        c(
          x || "No release notes available for this version."
        );
      }).finally(() => s(!1)) : (c("No release notes available for unassigned brand."), s(!1));
    } else
      c(null);
  }, [
    e.type,
    e.targetVersion,
    d,
    o
  ]);
  const h = () => {
    t(null);
  };
  if (e.type === "update_all")
    return /* @__PURE__ */ a(qi, { onClose: h });
  if (!u || !d) return null;
  if (e.type === "change_ac")
    return /* @__PURE__ */ a(Wi, { nodeId: d.node_id, onClose: h });
  if (e.type === "recipe")
    return /* @__PURE__ */ a(Gi, { nodeId: d.node_id, onClose: h });
  if (e.type === "version_history")
    return /* @__PURE__ */ a(Xi, { nodeId: d.node_id, onClose: h });
  const m = e.type === "restart" || e.type === "rollback", g = e.type === "rollback";
  return /* @__PURE__ */ a(z, { children: [
    m && /* @__PURE__ */ a(
      Vi,
      {
        open: !0,
        onClose: h,
        icon: g ? /* @__PURE__ */ a(He, { className: "h-5 w-5" }) : /* @__PURE__ */ a(It, { className: "h-5 w-5" }),
        iconContainerClass: g ? "bg-fault/10 text-fault border border-fault/20" : "bg-warn/10 text-warn border border-warn/20",
        title: g ? "Go back to the previous version?" : `Restart ${d.name}?`,
        description: g ? /* @__PURE__ */ a(z, { children: "The adapter will switch back to the firmware it ran before the last install. Use this if the last update or brand change stopped your AC from responding." }) : /* @__PURE__ */ a(z, { children: "The adapter restarts and reconnects in about 5 seconds. Your AC keeps running; control pauses briefly." }),
        confirmLabel: g ? "Go back" : "Restart",
        confirmingLabel: g ? "Switching…" : "Restarting…",
        confirmedLabel: g ? "Switched" : "Restart sent",
        confirmButtonClass: g ? "bg-fault hover:bg-fault/90 text-primary-foreground" : "bg-warn hover:bg-warn/90 text-primary-foreground",
        onConfirm: async () => {
          g ? await n(d.entry_id) : await r(d.entry_id);
        }
      }
    ),
    e.type === "changelog" && /* @__PURE__ */ a(
      ie,
      {
        open: !0,
        onOpenChange: h,
        size: "lg",
        icon: /* @__PURE__ */ a(Ft, { className: "h-5 w-5 text-info" }),
        title: "What's new",
        badge: f ? /* @__PURE__ */ a("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-info/15 text-info border border-info/30 font-medium", children: f }) : void 0,
        subtitle: "Release notes for this firmware version.",
        footer: /* @__PURE__ */ a(
          A,
          {
            variant: "outline",
            size: "sm",
            onClick: h,
            className: "text-xs border-ha-border bg-ha-card text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle",
            children: "Close"
          }
        ),
        children: /* @__PURE__ */ a("div", { className: "prose-ha p-3 sm:p-4 rounded-lg bg-ha-bg border border-ha-border select-text shadow-inner", children: i ? /* @__PURE__ */ a("div", { className: "flex items-center justify-center p-8 gap-2 text-ha-muted", children: [
          /* @__PURE__ */ a(te, { className: "h-4 w-4 animate-spin text-info" }),
          /* @__PURE__ */ a("span", { children: "Loading release notes..." })
        ] }) : l ? /* @__PURE__ */ a("div", { dangerouslySetInnerHTML: { __html: p } }) : /* @__PURE__ */ a("span", { className: "text-ha-muted italic", children: "No release notes available for this version." }) })
      }
    ),
    /* @__PURE__ */ a(
      Ei,
      {
        open: e.type === "settings",
        onClose: h,
        node: d
      }
    )
  ] });
}, Nr = {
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
}, Ke = /(?:\u001b\[|(?<=\s|^|\(|\[)\[)(\d{1,2}(?:;\d{1,2})*)m/g;
function Cr(e) {
  return e ? e.replace(Ke, "") : "";
}
function Ji(e, t = "text-ha-text") {
  if (!e) return [];
  if (!e.includes("m") || !/\[\d/.test(e))
    return [{ text: e, className: t }];
  const r = [];
  let n = t, o = !1, i = 0;
  Ke.lastIndex = 0;
  let s;
  for (; (s = Ke.exec(e)) !== null; ) {
    const l = e.slice(i, s.index);
    l.length > 0 && r.push({
      text: l,
      className: n + (o ? " font-bold" : "")
    });
    const d = s[1].split(";").map((u) => parseInt(u, 10));
    for (const u of d)
      u === 0 ? (n = t, o = !1) : u === 1 ? o = !0 : u === 2 ? n = "text-ha-muted" : Nr[u] && (n = Nr[u]);
    i = Ke.lastIndex;
  }
  return i < e.length && r.push({
    text: e.slice(i),
    className: n + (o ? " font-bold" : "")
  }), r.length > 0 ? r : [{ text: e, className: t }];
}
function es(e = /* @__PURE__ */ new Date()) {
  const t = (r, n = 2) => String(r).padStart(n, "0");
  return `${t(e.getHours())}:${t(e.getMinutes())}:${t(e.getSeconds())}.${t(e.getMilliseconds(), 3)}`;
}
function ts(e, t) {
  const r = N((F) => F.subscribeTerminal), n = N((F) => F.sendTerminalData), [o, i] = C([]), s = Y(0), l = (F) => ({ ...F, id: s.current++ }), [c, d] = C("connecting"), [u, f] = C(""), [p, h] = C(!1), [m, g] = C(!1), [b, v] = C(""), [x, _] = C([]), [L, H] = C(-1), [y, V] = C(!1), P = e?.entry_id;
  G(() => {
    if (!P) return;
    i([]), d("connecting"), f(""), h(!1);
    let F, S = !0;
    return r(
      P,
      (I) => {
        S && i((X) => [...X.slice(-499), l(I)]);
      },
      (I) => {
        S && i(I.map(l));
      },
      (I, X) => {
        S && (d(I), X && f(X));
      }
    ).then((I) => {
      S ? F = I : I();
    }), () => {
      S = !1, F && F();
    };
  }, [t, P, r]);
  const $ = Q(() => {
    i([]);
  }, []), k = Q(
    (F, S = !1) => {
      if (F.length === 0) return;
      const I = F.map((X) => {
        const se = Cr(X.text);
        return S ? `[${X.timestamp}] ${se}` : se;
      }).join(`
`);
      navigator.clipboard.writeText(I), g(!0), setTimeout(() => g(!1), 2e3);
    },
    []
  ), E = Q(() => {
    if (o.length === 0) return;
    const S = o.map(
      (Kt) => `[${Kt.timestamp}] ${Cr(Kt.text)}`
    ).join(`
`), I = new Blob([S], { type: "text/plain;charset=utf-8" }), X = URL.createObjectURL(I), se = document.createElement("a");
    se.href = X;
    const Fa = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-").slice(0, 19), Ia = e?.clean_mac || e?.name || "openhvac";
    se.download = `diag_${Ia}_${Fa}.log`, document.body.appendChild(se), se.click(), document.body.removeChild(se), URL.revokeObjectURL(X);
  }, [o, e]), D = Q(
    async (F) => {
      const S = (F ?? b).trim();
      if (!(!S || !e || y)) {
        V(!0);
        try {
          const I = es();
          i((X) => [
            ...X.slice(-499),
            l({ timestamp: I, text: `> ${S}`, level: "tx" })
          ]), _((X) => [...X.slice(-49), S]), H(-1), await n(e.entry_id, S), F || v("");
        } finally {
          V(!1);
        }
      }
    },
    [b, e, y, n]
  ), R = Q(
    (F) => {
      if (F.key === "ArrowUp") {
        if (F.preventDefault(), x.length === 0) return;
        const S = L === -1 ? x.length - 1 : Math.max(0, L - 1);
        H(S), v(x[S]);
      } else if (F.key === "ArrowDown") {
        if (F.preventDefault(), L === -1) return;
        const S = L + 1;
        S >= x.length ? (H(-1), v("")) : (H(S), v(x[S]));
      }
    },
    [x, L]
  );
  return {
    lines: o,
    connectionState: c,
    statusDetail: u,
    isPaused: p,
    setIsPaused: h,
    copied: m,
    commandInput: b,
    setCommandInput: v,
    isSending: y,
    handleClear: $,
    handleCopyLogs: k,
    handleExportLogs: E,
    handleSendCommand: D,
    handleInputKeyDown: R
  };
}
function rs(e) {
  const [t, r] = C(""), [n, o] = C("all"), i = J(() => {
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
function as({
  dependency: e,
  isPaused: t = !1,
  initialAutoScroll: r = !0
}) {
  const [n, o] = C(r), i = Y(null), s = Y(null), l = Q(() => {
    const p = i.current;
    p && (p.scrollTop = p.scrollHeight, requestAnimationFrame(() => {
      i.current && (i.current.scrollTop = i.current.scrollHeight);
    }));
  }, []);
  G(() => {
    n && !t && l();
  }, [e, n, t, l]);
  const c = Q((p) => {
    const h = i.current;
    if (h) {
      if (p.deltaY < 0)
        o(!1);
      else if (p.deltaY > 0) {
        const { scrollTop: m, scrollHeight: g, clientHeight: b } = h;
        g - Math.ceil(m) - b <= 25 && o(!0);
      }
    }
  }, []), d = Q((p) => {
    p.touches.length > 0 && (s.current = p.touches[0].clientY);
  }, []), u = Q((p) => {
    const h = i.current;
    if (!h || s.current === null || p.touches.length === 0) return;
    const m = p.touches[0].clientY, g = s.current - m;
    if (g < -10)
      o(!1);
    else if (g > 10) {
      const { scrollTop: b, scrollHeight: v, clientHeight: x } = h;
      v - Math.ceil(b) - x <= 25 && o(!0);
    }
  }, []), f = Q(() => {
    o((p) => {
      const h = !p;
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
    toggleAutoScroll: f
  };
}
const ns = ({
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
  onCopyLogs: f,
  hasLines: p,
  onExportLogs: h,
  onClear: m,
  isMaximized: g,
  onToggleMaximize: b
}) => /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center gap-1 sm:gap-1.5", children: [
  /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-mono border border-ha-border bg-ha-card-subtle", children: [
    e === "connected" && /* @__PURE__ */ a(z, { children: [
      /* @__PURE__ */ a("span", { className: "relative flex h-2 w-2", children: [
        /* @__PURE__ */ a("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-ok opacity-75" }),
        /* @__PURE__ */ a("span", { className: "relative inline-flex rounded-full h-2 w-2 bg-ok" })
      ] }),
      /* @__PURE__ */ a("span", { className: "text-ok text-xs sm:text-xs", children: "Online" })
    ] }),
    (e === "connecting" || e === "reconnecting") && /* @__PURE__ */ a(z, { children: [
      /* @__PURE__ */ a(te, { className: "h-3 w-3 animate-spin text-warn" }),
      /* @__PURE__ */ a("span", { className: "text-warn capitalize text-xs sm:text-xs", children: [
        e,
        "..."
      ] })
    ] }),
    e === "disconnected" && /* @__PURE__ */ a(z, { children: [
      /* @__PURE__ */ a(ur, { className: "h-2 w-2 text-ha-muted" }),
      /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs sm:text-xs", children: "Disconnected" })
    ] }),
    e === "error" && /* @__PURE__ */ a(z, { children: [
      /* @__PURE__ */ a(ur, { className: "h-2 w-2 text-fault" }),
      /* @__PURE__ */ a("span", { className: "text-fault text-xs sm:text-xs", title: t, children: "Error" })
    ] })
  ] }),
  /* @__PURE__ */ a(
    A,
    {
      variant: "outline",
      size: "sm",
      onClick: i,
      className: w(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border flex items-center gap-1 transition-colors",
        o ? "bg-info/15 text-info border-info/40 shadow-xs" : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-card-subtle hover:text-ha-text"
      ),
      title: o ? "Following newest lines (click to lock position)" : "Follow OFF (click to auto-scroll to newest lines)",
      children: [
        /* @__PURE__ */ a(ua, { className: w("h-3.5 w-3.5", o && "animate-pulse") }),
        /* @__PURE__ */ a("span", { className: "hidden sm:inline font-medium", children: o ? "Follow ON" : "Follow OFF" })
      ]
    }
  ),
  /* @__PURE__ */ a(
    A,
    {
      variant: "outline",
      size: "sm",
      onClick: n,
      className: w(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1",
        r ? "bg-warn/15 text-warn border-warn/30" : "bg-ha-card text-ha-text hover:bg-ha-card-subtle"
      ),
      title: r ? "Resume stream" : "Freeze stream for inspection",
      children: [
        r ? /* @__PURE__ */ a(ui, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ a(di, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { className: "hidden md:inline", children: r ? "Resume" : "Pause" })
      ]
    }
  ),
  /* @__PURE__ */ a(
    A,
    {
      variant: "outline",
      size: "sm",
      onClick: l,
      className: w(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1",
        s ? "bg-ha-card-subtle text-info border-info/30" : "bg-ha-card text-ha-muted hover:bg-ha-card-subtle hover:text-ha-text"
      ),
      title: "Toggle word wrap (keep disabled for aligned tables and hex frames)",
      children: [
        /* @__PURE__ */ a(ki, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { className: "hidden md:inline", children: s ? "Wrap ON" : "No Wrap" })
      ]
    }
  ),
  /* @__PURE__ */ a(
    A,
    {
      variant: "outline",
      size: "sm",
      onClick: d,
      className: w(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1",
        c ? "bg-ha-card-subtle text-info border-info/30" : "bg-ha-card text-ha-muted hover:bg-ha-card-subtle hover:text-ha-text"
      ),
      title: "Toggle Home Assistant arrival timestamps",
      children: [
        /* @__PURE__ */ a(ha, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { className: "hidden lg:inline", children: c ? "HA Time ON" : "HA Time OFF" })
      ]
    }
  ),
  /* @__PURE__ */ a(
    A,
    {
      variant: "outline",
      size: "sm",
      onClick: f,
      disabled: !p,
      className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1",
      title: "Copy clean logs (ANSI escape codes stripped)",
      children: u ? /* @__PURE__ */ a(z, { children: [
        /* @__PURE__ */ a(oe, { className: "h-3.5 w-3.5 text-ok" }),
        /* @__PURE__ */ a("span", { className: "text-ok hidden sm:inline", children: "Copied" })
      ] }) : /* @__PURE__ */ a(z, { children: [
        /* @__PURE__ */ a(Et, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: "Copy" })
      ] })
    }
  ),
  /* @__PURE__ */ a(
    A,
    {
      variant: "outline",
      size: "sm",
      onClick: h,
      disabled: !p,
      className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1",
      title: "Download full log session file",
      children: [
        /* @__PURE__ */ a(ii, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { className: "hidden md:inline", children: "Export" })
      ]
    }
  ),
  /* @__PURE__ */ a(
    A,
    {
      variant: "outline",
      size: "sm",
      onClick: m,
      disabled: !p,
      className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1",
      title: "Clear terminal buffer",
      children: [
        /* @__PURE__ */ a(wi, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: "Clear" })
      ]
    }
  ),
  b && /* @__PURE__ */ a(
    A,
    {
      variant: "outline",
      size: "sm",
      onClick: b,
      className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1",
      title: g ? "Restore default window" : "Expand to fullscreen",
      children: g ? /* @__PURE__ */ a(li, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ a(si, { className: "h-3.5 w-3.5" })
    }
  )
] }), os = ({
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
        className: w(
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
        className: w(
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
        className: w(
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
        className: w(
          "px-2 py-0.5 rounded text-xs font-medium transition-colors",
          t === "system" ? "bg-info/20 text-info border border-info/40" : "bg-ha-card-subtle text-ha-muted hover:text-info hover:bg-ha-border"
        ),
        children: "System"
      }
    )
  ] }),
  /* @__PURE__ */ a("div", { className: "relative min-w-[140px] sm:min-w-[200px]", children: [
    /* @__PURE__ */ a(Bt, { className: "absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-ha-muted pointer-events-none" }),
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
        children: /* @__PURE__ */ a(st, { className: "h-3 w-3" })
      }
    )
  ] })
] }), Va = Ze.memo(
  ({ line: e, wrapLines: t, showHaTimestamp: r }) => {
    let n = "text-ha-text";
    e.level === "rx" ? n = "text-ok" : e.level === "tx" ? n = "text-info" : e.level === "error" ? n = "text-fault font-semibold" : e.level === "warn" ? n = "text-warn" : e.level === "system" && (n = "text-info");
    const o = Ji(e.text, n);
    return /* @__PURE__ */ a(
      "div",
      {
        className: w(
          "flex items-start gap-2 hover:bg-ha-card-subtle rounded px-1 group",
          // Off-screen rows skip layout/paint: keeps resizing and streaming cheap with 500 lines.
          "[content-visibility:auto] [contain-intrinsic-size:auto_15px]",
          t ? "whitespace-pre-wrap break-words" : "whitespace-pre"
        ),
        children: [
          r && /* @__PURE__ */ a("span", { className: "text-ha-muted/50 select-none shrink-0 font-terminal text-xs leading-tight pt-0.5", children: e.timestamp }),
          /* @__PURE__ */ a("div", { className: "flex-1 font-terminal text-[11.5px] sm:text-[12px] leading-tight tracking-tight", children: o.map((i, s) => /* @__PURE__ */ a("span", { className: i.className, children: i.text }, s)) })
        ]
      }
    );
  }
);
Va.displayName = "TerminalLineRow";
const is = ({
  scrollRef: e,
  onWheel: t,
  onTouchStart: r,
  onTouchMove: n,
  lines: o,
  connectionState: i,
  host: s,
  port: l = 8888,
  isMaximized: c,
  fill: d = !1,
  wrapLines: u,
  showHaTimestamp: f,
  hasFilterActive: p,
  onResetFilters: h
}) => /* @__PURE__ */ a(
  "div",
  {
    ref: e,
    onWheel: t,
    onTouchStart: r,
    onTouchMove: n,
    className: w(
      "flex-1 overflow-auto rounded-lg p-2.5 sm:p-3 font-terminal text-xs select-text shadow-2xl border border-ha-border/80",
      "bg-[#070a11] text-slate-100",
      d ? "min-h-0 h-full" : c ? "min-h-[380px] max-h-none h-full" : "min-h-[260px] sm:min-h-[360px] max-h-[50vh] sm:max-h-[56vh]"
    ),
    children: o.length === 0 ? /* @__PURE__ */ a("div", { className: "h-full flex flex-col items-center justify-center text-ha-muted py-12 sm:py-16", children: i === "connecting" ? /* @__PURE__ */ a(z, { children: [
      /* @__PURE__ */ a(te, { className: "h-6 w-6 animate-spin text-warn mb-2" }),
      /* @__PURE__ */ a("p", { className: "font-terminal text-xs", children: [
        "Connecting to ",
        s,
        ":",
        l,
        "..."
      ] }),
      /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted/70 mt-1", children: "Opening raw TCP diagnostic stream socket on demand" })
    ] }) : p ? /* @__PURE__ */ a(z, { children: [
      /* @__PURE__ */ a(Bt, { className: "h-7 w-7 text-ha-muted/60 mb-2" }),
      /* @__PURE__ */ a("p", { className: "font-terminal text-xs", children: "No matching log lines found" }),
      /* @__PURE__ */ a(
        "button",
        {
          type: "button",
          onClick: h,
          className: "mt-2 text-xs text-info hover:underline",
          children: "Reset filters"
        }
      )
    ] }) : /* @__PURE__ */ a(z, { children: [
      /* @__PURE__ */ a(jt, { className: "h-8 w-8 text-ha-muted/70 mb-2" }),
      /* @__PURE__ */ a("p", { className: "font-terminal text-xs", children: "Stream connected. Awaiting HVAC frames or telemetry..." })
    ] }) }) : /* @__PURE__ */ a("div", { className: "space-y-0.5", children: o.map((m, g) => /* @__PURE__ */ a(
      Va,
      {
        line: m,
        wrapLines: u,
        showHaTimestamp: f
      },
      m.id ?? g
    )) })
  }
), ss = ({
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
        className: w(
          "hover:underline flex items-center gap-1",
          n ? "text-info" : "text-ha-muted"
        ),
        children: [
          /* @__PURE__ */ a(ua, { className: "h-3 w-3" }),
          /* @__PURE__ */ a("span", { children: n ? "Follow ON" : "Follow OFF" })
        ]
      }
    )
  ] })
] }), ls = ({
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
          A,
          {
            type: "submit",
            size: "sm",
            disabled: !o || !e.trim() || i,
            className: "h-9 px-3 sm:px-4 bg-ok hover:bg-ok text-white text-xs font-medium rounded-lg shrink-0 flex items-center gap-1.5",
            children: [
              i ? /* @__PURE__ */ a(te, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ a(gi, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: "Send" })
            ]
          }
        )
      ]
    }
  )
] }), $a = ({
  node: e,
  isMaximized: t = !1,
  onToggleMaximize: r,
  fill: n = !1,
  className: o
}) => {
  const i = ts(e, !0), { searchQuery: s, setSearchQuery: l, activeFilter: c, setActiveFilter: d, filteredLines: u, resetFilters: f } = rs(i.lines), [p, h] = C(!1), [m, g] = C(!1), b = as({
    dependency: u.length,
    isPaused: i.isPaused,
    initialAutoScroll: !0
  });
  return /* @__PURE__ */ a("div", { className: w("flex flex-col gap-2 min-h-0", n && "h-full", o), children: [
    /* @__PURE__ */ a(
      ns,
      {
        connectionState: i.connectionState,
        statusDetail: i.statusDetail,
        isPaused: i.isPaused,
        onTogglePause: () => i.setIsPaused((v) => !v),
        autoScroll: b.autoScroll,
        onToggleAutoScroll: b.toggleAutoScroll,
        wrapLines: p,
        onToggleWrap: () => h((v) => !v),
        showHaTimestamp: m,
        onToggleHaTimestamp: () => g((v) => !v),
        copied: i.copied,
        onCopyLogs: () => i.handleCopyLogs(u, m),
        hasLines: u.length > 0,
        onExportLogs: i.handleExportLogs,
        onClear: i.handleClear,
        isMaximized: t,
        onToggleMaximize: r
      }
    ),
    /* @__PURE__ */ a(
      os,
      {
        totalCount: i.lines.length,
        activeFilter: c,
        onFilterChange: d,
        searchQuery: s,
        onSearchChange: l
      }
    ),
    /* @__PURE__ */ a("div", { className: w("flex flex-col", n ? "flex-1 min-h-0" : "flex-1"), children: /* @__PURE__ */ a(
      is,
      {
        scrollRef: b.scrollContainerRef,
        onWheel: b.handleWheel,
        onTouchStart: b.handleTouchStart,
        onTouchMove: b.handleTouchMove,
        lines: u,
        connectionState: i.connectionState,
        host: e.host,
        port: e.diag_port,
        isMaximized: t,
        fill: n,
        wrapLines: p,
        showHaTimestamp: m,
        hasFilterActive: s !== "" || c !== "all",
        onResetFilters: f
      }
    ) }),
    /* @__PURE__ */ a(
      ss,
      {
        filteredCount: u.length,
        totalCount: i.lines.length,
        isPaused: i.isPaused,
        autoScroll: b.autoScroll,
        onToggleAutoScroll: b.toggleAutoScroll,
        port: e.diag_port
      }
    ),
    /* @__PURE__ */ a(
      ls,
      {
        commandInput: i.commandInput,
        onCommandInputChange: i.setCommandInput,
        onKeyDown: i.handleInputKeyDown,
        onSendCommand: i.handleSendCommand,
        isConnected: i.connectionState === "connected",
        isSending: i.isSending
      }
    )
  ] });
}, cs = () => {
  const e = N((i) => i.activeModal), t = N((i) => i.setActiveModal), [r, n] = C(!1), o = e.type === "terminal" ? e.node : null;
  return o ? /* @__PURE__ */ a(
    ie,
    {
      open: !0,
      onOpenChange: () => t(null),
      size: r ? "full" : "xl",
      bodyClassName: "overflow-hidden flex flex-col flex-1 min-h-0",
      className: w(
        "flex flex-col transition-all duration-150 ease-out",
        r ? "max-w-[96vw] sm:max-w-[96vw] w-[96vw] h-[92vh] sm:h-[94vh] max-h-[96vh] p-3 sm:p-5" : "max-h-[88vh]"
      ),
      icon: /* @__PURE__ */ a(jt, { className: "h-5 w-5" }),
      iconClassName: "bg-ok/10 text-ok border-ok/20",
      title: /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ a("span", { children: "Diagnostic Console" }),
        /* @__PURE__ */ a("span", { className: "font-mono text-xs font-normal text-ha-muted hidden sm:inline", children: [
          "(",
          o.name || "OpenHVAC",
          " • ",
          o.host,
          ":",
          o.diag_port || 8888,
          ")"
        ] })
      ] }),
      subtitle: "Raw TCP diagnostic stream, RS-485/UART bus sniffer & silicon health monitor",
      children: /* @__PURE__ */ a(
        $a,
        {
          node: o,
          isMaximized: r,
          onToggleMaximize: () => n((i) => !i),
          fill: r
        }
      )
    }
  ) : null;
}, ds = {
  ok: "bg-ok/10 text-ok",
  info: "bg-info/10 text-info",
  warn: "bg-warn/15 text-warn",
  fault: "bg-fault/10 text-fault",
  muted: "bg-ha-card-subtle text-ha-muted"
}, Ta = ({
  health: e,
  label: t,
  className: r,
  dot: n = !0
}) => {
  const { label: o, tone: i } = de[e] ?? de.offline, s = t ?? o, l = e === "updating" || e === "verifying" || e === "maintenance";
  return /* @__PURE__ */ a(
    "span",
    {
      className: w(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
        ds[i],
        r
      ),
      children: [
        n && /* @__PURE__ */ a("span", { className: w("h-2 w-2 rounded-full bg-current", l && "animate-pulse"), "aria-hidden": !0 }),
        s
      ]
    }
  );
}, Ra = ({ value: e, label: t, className: r }) => {
  const [n, o] = C(!1), i = Y(void 0);
  return G(() => () => clearTimeout(i.current), []), /* @__PURE__ */ a(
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
      className: w(
        "allow-offline shrink-0 p-1 rounded text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle transition-colors",
        r
      ),
      children: n ? /* @__PURE__ */ a(oe, { className: "h-4 w-4 text-ok" }) : /* @__PURE__ */ a(Et, { className: "h-4 w-4" })
    }
  );
}, us = ({ value: e, label: t, mono: r, className: n }) => /* @__PURE__ */ a("span", { className: w("inline-flex items-center gap-1 min-w-0", n), children: [
  /* @__PURE__ */ a("span", { className: w("truncate select-text", r && "font-mono"), children: e }),
  /* @__PURE__ */ a(Ra, { value: e, label: t })
] }), hs = {
  ok: "bg-ok text-ok",
  info: "bg-info text-info",
  warn: "bg-warn text-warn",
  fault: "bg-fault text-fault",
  muted: "bg-ha-muted text-ha-muted"
}, ut = ({ tone: e, pulse: t = "none", label: r, className: n }) => /* @__PURE__ */ a(
  "span",
  {
    role: r ? "img" : void 0,
    "aria-label": r,
    "aria-hidden": r ? void 0 : !0,
    title: r,
    "data-pulse": t,
    className: w("presence-dot inline-block h-2 w-2 shrink-0 rounded-full", hs[e], n)
  }
), j = (e) => {
  if (e == null || e === "") return null;
  const t = typeof e == "number" ? e : parseFloat(String(e));
  return Number.isFinite(t) ? t : null;
}, K = (e) => {
  if (e == null) return null;
  const t = String(e).trim();
  return t && t !== "unknown" && t !== "None" ? t : null;
}, ae = (...e) => {
  const t = e.filter(Boolean);
  return t.length ? t.join(" · ") : null;
}, ms = ["", "Weak", "Fair", "Good", "Excellent"], ps = {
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
function fs(e) {
  return e.is_online === !1 || e.telemetry_state === "off" ? "Paused" : typeof e.effective_interval_s == "number" && e.effective_interval_s > 0 ? `Every ${e.effective_interval_s.toFixed(1)} s${e.is_focused ? " (live)" : ""}` : null;
}
function Yt(e, t) {
  const r = e.advanced_telemetry || {}, n = e.is_online !== !1, o = e.recipe?.active ?? null, i = j(r.wifi_rssi ?? r.initial_rssi), s = ia(i), l = De(e.last_seen, t, {
    withRelative: !0,
    fallback: e.last_seen_formatted ?? null
  }), c = String(r.bus_status || e.bus_status || "").toLowerCase(), d = ps[c] ?? (c ? { label: c.replace(/_/g, " ") } : null), u = j(r.framing_errors), f = j(r.parity_errors), p = j(r.fifo_overflows), h = j(r.break_detects), m = [u, f, p, h].reduce((I, X) => I + (X ?? 0), 0), g = [u, f, p, h].some((I) => I !== null), b = ae(K(r.hvac_integration), K(r.hvac_lib_version)), v = j(r.supply_voltage), x = r.power_fault === !0, _ = j(r.brownouts), L = j(r.v_cold_mv), H = j(r.v_post_rf_mv), y = j(r.voltage_dip_mv), V = j(r.peak_noise_mv), P = j(r.free_heap_kb), $ = j(r.min_heap_kb), k = j(r.free_block_kb), E = j(r.heap_frag_pct), D = j(r.unstable_boots), R = j(r.internal_temp_c), F = r.identity_status === "genuine_calibrated" || r.identity_status === "genuine_signed", S = K(e.board_rev) ?? (K(r.board_rev) ? `Rev ${K(r.board_rev)}` : null);
  return [
    {
      key: "connection",
      title: "Connection",
      fields: [
        { key: "status", label: "Status", value: n ? ae("Online", l && `updated ${l}`) : ae("Offline", l && `last seen ${l}`), tone: n ? void 0 : "warn", ok: n },
        {
          key: "wifi",
          label: "Wi‑Fi",
          value: s.raw ? `${ms[s.bars]} (${s.raw})` : null,
          tone: s.bars === 1 ? "warn" : void 0,
          ok: s.bars >= 3,
          hint: s.bars === 1 ? "Weak signal can delay commands. Consider moving the access point closer." : void 0
        },
        { key: "ip", label: "IP address", value: K(e.host), code: !0 },
        { key: "uptime", label: "Running for", value: oa(j(r.uptime_s)) },
        { key: "refresh", label: "Refresh rate", value: fs(e), advanced: !0 },
        { key: "ports", label: "Ports", value: ae(`API ${e.api_port ?? "—"}`, `OTA ${e.ota_port}`, e.diag_port ? `Terminal ${e.diag_port}` : null), advanced: !0 }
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
          value: g ? m === 0 ? "None" : `${m}` : null,
          tone: m > 0 ? "warn" : void 0,
          ok: g && m === 0,
          hint: m > 0 ? ae(
            u ? `${u} framing` : null,
            f ? `${f} parity` : null,
            p ? `${p} overflow` : null,
            h ? `${h} line breaks` : null
          ) ?? void 0 : void 0
        },
        { key: "latency", label: "Response time", value: j(r.latency_ms) !== null ? `${j(r.latency_ms)} ms` : null },
        {
          key: "recipe",
          label: "Connection profile",
          // Firmware reports the recipe id in `recipe` (LAYERED builds) or `driver` (older builds).
          value: ct(e.recipe) ?? K(r.recipe) ?? K(r.driver)
        },
        { key: "inversion", label: "Line inversion", value: o ? Le(o.uart) : null, advanced: !0 },
        {
          key: "format",
          label: "Data format",
          value: o ? et(o.uart) : j(r.baud) !== null ? `${j(r.baud)} baud` : null,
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
          value: v !== null ? `${v.toFixed(2)} V` : null,
          tone: x ? "fault" : void 0,
          ok: v !== null && !x && In(v).label === "OK",
          hint: x ? "Out of range. Check the cable and connector." : void 0
        },
        {
          key: "brownouts",
          label: "Brownouts",
          value: _ !== null ? String(_) : null,
          tone: _ && _ > 0 ? "warn" : void 0,
          hint: _ && _ > 0 ? "The supply dipped low enough to reset the adapter." : void 0
        },
        { key: "cold", label: "Voltage at power-on", value: L !== null ? `${(L / 1e3).toFixed(2)} V` : null, advanced: !0 },
        { key: "post_rf", label: "Voltage with Wi‑Fi on", value: H !== null ? `${(H / 1e3).toFixed(2)} V` : null, advanced: !0 },
        { key: "dip", label: "Largest dip under load", value: y !== null ? `${y} mV` : null, tone: y !== null && y > 300 ? "warn" : void 0, advanced: !0 },
        { key: "divider", label: "ADC divider", value: K(r.adc_divider), advanced: !0 },
        { key: "power_status", label: "Power status", value: K(r.power_status)?.replace(/_/g, " ") ?? null, advanced: !0 }
      ]
    },
    {
      key: "firmware",
      title: "Firmware",
      fields: [
        { key: "version", label: "Version", value: ae(K(e.installed_version), e.track === "prerelease" ? "Early access" : e.track === "stable" ? "Stable" : null) },
        { key: "slot", label: "Running partition", value: K(r.running_slot) ?? K(e.active_slot), code: !0 },
        { key: "commit", label: "Commit", value: Ot(r.commit) ?? null, code: !0, advanced: !0 },
        { key: "branch", label: "Branch", value: K(r.branch), code: !0, advanced: !0 },
        { key: "built", label: "Built", value: jn(r.build_time, t), advanced: !0 },
        { key: "official", label: "Official build", value: typeof r.official_build == "boolean" ? r.official_build ? "Yes" : "No (custom build)" : null, ok: r.official_build === !0, advanced: !0 },
        { key: "rollbacks", label: "Automatic rollbacks", value: j(r.rollback_cnt) !== null ? String(j(r.rollback_cnt)) : null, advanced: !0 }
      ]
    },
    {
      key: "hardware",
      title: "Hardware",
      fields: [
        { key: "board", label: "Board", value: ae(K(r.board_name), S) },
        { key: "mac", label: "MAC address", value: K(e.mac), code: !0 },
        { key: "serial", label: "Serial number", value: K(e.serial_number), code: !0 },
        { key: "identity", label: "Authenticity", value: r.identity_status ? F ? "Genuine LinkerLabs hardware" : String(r.identity_status).replace(/_/g, " ") : null, ok: F, advanced: !0 },
        { key: "sku", label: "Hardware SKU", value: la(r.hw_sku, K(r.board_rev)) ?? null, code: !0, advanced: !0 },
        { key: "batch", label: "Manufacturing batch", value: K(r.mfg_batch), code: !0, advanced: !0 },
        { key: "id_source", label: "Identity source", value: sa(r.identity_source) ?? null, advanced: !0 },
        { key: "temp", label: "Chip temperature", value: R !== null ? `${R.toFixed(1)} °C` : null, tone: R !== null && R > 80 ? "warn" : void 0, advanced: !0 }
      ]
    },
    {
      key: "system",
      title: "System",
      fields: [
        { key: "reset", label: "Last restart reason", value: K(r.reset_reason), advanced: !0 },
        { key: "boots", label: "Boot count", value: j(r.boot_count) !== null ? String(j(r.boot_count)) : null, advanced: !0 },
        { key: "unstable", label: "Crash restarts in a row", value: D !== null ? String(D) : null, tone: D && D > 0 ? "warn" : void 0, advanced: !0 },
        { key: "heap", label: "Free memory", value: ae(P !== null ? `${Math.round(P)} KB free` : null, $ !== null ? `${Math.round($)} KB lowest` : null), advanced: !0 },
        { key: "block", label: "Largest free block", value: ae(k !== null ? `${Math.round(k)} KB` : null, E !== null ? `${E}% fragmented` : null), advanced: !0 },
        { key: "verbose", label: "Verbose logging", value: e.is_verbose_debug === void 0 ? null : e.is_verbose_debug ? "On" : "Off", advanced: !0 },
        { key: "entry", label: "Config entry ID", value: K(e.entry_id), code: !0, advanced: !0 },
        { key: "node", label: "Node ID", value: K(e.node_id), code: !0, advanced: !0 }
      ]
    }
  ];
}
const gs = ["h-1.5", "h-2.5", "h-3.5", "h-[18px]"], Da = ({
  rssi: e,
  showDbm: t = !1,
  className: r
}) => {
  const n = ia(e);
  if (n.bars === 0)
    return /* @__PURE__ */ a("span", { className: w("text-ha-muted", r), title: "Signal strength not reported", children: "—" });
  const o = /* @__PURE__ */ a(
    "span",
    {
      role: "img",
      "aria-label": `Wi-Fi ${n.label}`,
      title: n.label,
      className: w("inline-flex items-end gap-[2px] h-[18px]", n.color),
      children: gs.map((i, s) => /* @__PURE__ */ a("span", { className: w("w-[3px] rounded-[1px] bg-current", i, s >= n.bars && "opacity-25") }, s))
    }
  );
  return t ? /* @__PURE__ */ a("span", { className: w("inline-flex items-center gap-2", r), children: [
    o,
    /* @__PURE__ */ a("span", { className: "tabular-nums", children: n.raw })
  ] }) : /* @__PURE__ */ a("span", { className: r, children: o });
}, bs = [
  ["connection", "uptime", "Running for", "text"],
  ["connection", "wifi", "Wi‑Fi", "wifi"],
  ["bus", "link", "AC link", "text"],
  ["power", "supply", "Supply", "text"],
  ["connection", "ip", "IP address", "copy"],
  ["firmware", "slot", "Partition", "text"]
], vs = ({ field: e, kind: t, rssi: r }) => {
  const n = e?.value ?? null;
  if (n === null) return /* @__PURE__ */ a(ge, { value: null });
  if (t === "copy") return /* @__PURE__ */ a(us, { value: n, label: e?.label, mono: !0 });
  if (t === "wifi")
    return /* @__PURE__ */ a(Da, { rssi: r, showDbm: !0 });
  const o = e?.tone === "fault" ? "fault" : e?.tone === "warn" ? "warn" : e?.ok ? "ok" : null;
  return /* @__PURE__ */ a("span", { className: "inline-flex items-center gap-2 min-w-0", children: [
    o && /* @__PURE__ */ a(ut, { tone: o }),
    /* @__PURE__ */ a(
      "span",
      {
        className: w(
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
  const t = N((i) => i.hass), r = J(() => Yt(e, t), [e, t]), n = e.advanced_telemetry ?? {}, o = n.wifi_rssi ?? n.initial_rssi ?? null;
  return /* @__PURE__ */ a("dl", { className: "grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-3", children: bs.map(([i, s, l, c]) => /* @__PURE__ */ a("div", { className: "min-w-0", children: [
    /* @__PURE__ */ a("dt", { className: "text-xs text-ha-muted", children: l }),
    /* @__PURE__ */ a("dd", { className: "text-sm min-w-0", children: /* @__PURE__ */ a(vs, { field: r.find((d) => d.key === i)?.fields.find((d) => d.key === s), kind: c, rssi: o }) })
  ] }, `${i}.${s}`)) });
};
function Pa(e) {
  const t = e.advanced_telemetry ?? {}, r = Ot(t.commit ?? t.git_commit), n = !!(r && r.endsWith("-dirty")), o = typeof t.official_build == "boolean" ? t.official_build : e.official_build, i = typeof t.is_community == "boolean" ? t.is_community : e.is_community;
  return { kind: o === !0 ? "official" : o === !1 || i === !0 ? "community" : null, commit: r ? r.replace(/-dirty$/, "") : null, dirty: n };
}
const ws = ({
  items: e,
  label: t = "More actions",
  className: r
}) => {
  const [n, o] = C(!1), i = Y(null);
  return G(() => {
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
  }, [n]), /* @__PURE__ */ a("div", { ref: i, className: w("relative", r), children: [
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
        children: /* @__PURE__ */ a(ci, { className: "h-5 w-5" })
      }
    ),
    n && /* @__PURE__ */ a(
      "div",
      {
        role: "menu",
        className: "absolute right-0 bottom-full mb-1 z-30 min-w-[220px] rounded-lg border border-ha-border bg-ha-card py-1 shadow-lg",
        children: e.map((s) => /* @__PURE__ */ a(z, { children: [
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
              className: w(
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
}, _s = ["preflight", "downloading", "verifying", "flashing"];
function ys(e) {
  return e.ota_state === "failed" ? {
    tone: "fault",
    title: "The update didn't finish",
    detail: e.fail_reason || e.status_message || void 0
  } : e.ota_state === "completed" ? e.flash_status === "rolled_back" ? {
    tone: "warn",
    title: "The adapter went back to the previous version",
    detail: "The new version didn't pass its checks, so nothing was changed."
  } : e.ac_response === "none" ? {
    tone: "warn",
    title: "Installed, but your AC isn't answering",
    detail: "Check the cable and that the AC brand matches your unit."
  } : { tone: "ok", title: "Update installed" } : null;
}
function ks(e) {
  const [t, r] = C(null), n = Y(e);
  n.current = e;
  const o = Y(e.ota_in_progress);
  return G(() => {
    e.ota_in_progress ? r(null) : o.current && r(ys(n.current)), o.current = e.ota_in_progress;
  }, [e.ota_in_progress]), { result: t, dismiss: () => r(null) };
}
const Ns = {
  ok: "border-ok/30 bg-ok/10",
  warn: "border-warn/30 bg-warn/10",
  fault: "border-fault/30 bg-fault/10"
}, Cs = { ok: Oe, warn: He, fault: it }, Ls = { ok: "text-ok", warn: "text-warn", fault: "text-fault" }, Ss = ({ node: e }) => {
  const t = N((c) => c.cancelFlash), { result: r, dismiss: n } = ks(e), o = Y(null), i = e.recipe?.state === "applying" || e.recipe?.state === "awaiting_ac", s = e.ota_in_progress || !!e.action_in_progress || i;
  if (G(() => {
    (s || r) && o.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [s, r]), !s && !r) return null;
  if (e.ota_in_progress)
    return /* @__PURE__ */ a("div", { ref: o, className: "rounded-lg border border-info/30 bg-info/5 p-3 space-y-3", role: "status", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center justify-between gap-3", children: [
        /* @__PURE__ */ a("h4", { className: "text-sm font-medium", children: "Updating firmware" }),
        e.ota_state && _s.includes(e.ota_state) && /* @__PURE__ */ a(A, { variant: "ghost", size: "sm", onClick: () => t(e.entry_id), children: "Cancel" })
      ] }),
      /* @__PURE__ */ a(Zt, { state: e.ota_state, progress: e.ota_progress, probationS: e.advanced_telemetry?.trial_remaining_s }),
      e.ota_state === "flashing" && /* @__PURE__ */ a(Re, { value: e.ota_progress, className: "h-1.5 border-0" }),
      /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted", children: "Keep the adapter powered. Your AC keeps running." })
    ] });
  if (e.action_in_progress) {
    const c = e.action_state && ji[e.action_state] || "Working", d = e.action_progress ?? 0;
    return /* @__PURE__ */ a("div", { ref: o, className: "rounded-lg border border-info/30 bg-info/5 p-3 space-y-2", role: "status", children: [
      /* @__PURE__ */ a("p", { className: "flex items-center gap-2 text-sm font-medium", children: [
        /* @__PURE__ */ a(te, { className: "h-4 w-4 animate-spin text-info" }),
        c,
        "…"
      ] }),
      d > 0 && /* @__PURE__ */ a(Re, { value: d, className: "h-1.5 border-0" })
    ] });
  }
  if (i)
    return /* @__PURE__ */ a("div", { ref: o, className: "rounded-lg border border-info/30 bg-info/5 p-3", role: "status", children: /* @__PURE__ */ a("p", { className: "flex items-center gap-2 text-sm font-medium", children: [
      /* @__PURE__ */ a(te, { className: "h-4 w-4 animate-spin text-info" }),
      e.recipe?.state === "awaiting_ac" ? "Waiting for your AC to answer…" : "Applying connection settings…"
    ] }) });
  const l = Cs[r.tone];
  return /* @__PURE__ */ a(
    "div",
    {
      ref: o,
      role: "status",
      className: w("flex items-start gap-3 rounded-lg border p-3", Ns[r.tone]),
      children: [
        /* @__PURE__ */ a(l, { className: w("h-5 w-5 shrink-0 mt-0.5", Ls[r.tone]) }),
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
            children: /* @__PURE__ */ a(st, { className: "h-4 w-4" })
          }
        )
      ]
    }
  );
}, Lr = 233, Sr = 2882360370, As = 1330140739, Hs = 1984 * 1024, Ms = ["linkerlabs.openhvac", "openhvac"];
function me(e, t, r) {
  const n = [];
  for (let o = 0; o < r; o++) {
    const i = e.getUint8(t + o);
    if (i === 0) break;
    n.push(i);
  }
  return String.fromCharCode(...n).trim();
}
async function Vs(e) {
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
  if (t > Hs)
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
  if (s !== Lr)
    return {
      isValid: !1,
      projectName: "unknown",
      version: "unknown",
      brand: "unknown",
      buildTimestamp: "unknown",
      idfVersion: "unknown",
      elfSha256: "—",
      fileSize: t,
      rejectionReason: `Invalid ESP32 image header: expected magic byte 0x${Lr.toString(16).toUpperCase()}, found 0x${s.toString(16).toUpperCase()}.`
    };
  let l = -1;
  const c = r - 176;
  for (let _ = 32; _ <= c; _ += 4)
    if (i.getUint32(_, !0) === Sr) {
      l = _;
      break;
    }
  if (l === -1) {
    for (let _ = 0; _ <= c; _++)
      if (i.getUint32(_, !0) === Sr) {
        l = _;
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
  const d = me(i, l + 16, 32), u = me(i, l + 48, 32), f = me(i, l + 80, 16), p = me(i, l + 96, 16), h = me(i, l + 112, 32);
  let m = "";
  for (let _ = 0; _ < 32; _++) {
    const L = i.getUint8(l + 144 + _);
    m += L.toString(16).padStart(2, "0");
  }
  const g = u.toLowerCase();
  if (!Ms.some(
    (_) => g === _ || g.startsWith(`${_}.`) || g.startsWith(`${_}-`)
  ))
    return {
      isValid: !1,
      projectName: u || "unknown",
      version: d || "unknown",
      brand: "unknown",
      buildTimestamp: `${p} ${f}`.trim() || "unknown",
      idfVersion: h || "unknown",
      elfSha256: m,
      fileSize: t,
      rejectionReason: `Foreign project binary rejected ('${u || "unknown"}'). Only official LinkerLabs OpenHVAC firmware ('linkerlabs.openhvac') is allowed.`
    };
  let v = "universal", x = d;
  for (let _ = 0; _ <= r - 80; _ += 4)
    if (i.getUint32(_, !0) === As) {
      const L = me(i, _ + 8, 16), H = me(i, _ + 24, 16);
      L && (v = L), H && (x = H);
      break;
    }
  return {
    isValid: !0,
    projectName: u,
    version: x || "custom",
    brand: v,
    buildTimestamp: `${p} ${f}`.trim() || "unknown",
    idfVersion: h,
    elfSha256: m,
    fileSize: t
  };
}
function $s(e, t) {
  const r = N((H) => H.hass), n = N((H) => H.fetchFleet), [o, i] = C(null), [s, l] = C(null), [c, d] = C(!1), [u, f] = C(!1), [p, h] = C(0), [m, g] = C(null), [b, v] = C(null), x = Q(async (H) => {
    i(H), g(null), v(null), d(!0);
    try {
      const y = await Vs(H);
      l(y), y.isValid || g(y.rejectionReason || "Invalid firmware image.");
    } catch (y) {
      const V = y instanceof Error ? y.message : String(y);
      g(`Failed to inspect binary: ${V}`), l(null);
    } finally {
      d(!1);
    }
  }, []), _ = Q(() => {
    i(null), l(null), g(null), v(null), h(0), f(!1);
  }, []), L = Q(async () => {
    if (!(!o || !s || !s.isValid || !e || !r)) {
      f(!0), g(null), h(0);
      try {
        const H = r.auth;
        let y = "";
        if (typeof H?.getAccessToken == "function")
          try {
            y = await H.getAccessToken();
          } catch (k) {
            console.warn("[OpenHVAC] Failed to refresh access token via auth.getAccessToken():", k);
          }
        y || (y = H?.data?.access_token || H?.accessToken || H?._accessToken || "");
        const V = new FormData();
        V.append("file", o, o.name);
        const P = await new Promise((k, E) => {
          const D = new XMLHttpRequest();
          D.open("POST", "/api/linkerlabs/ota_upload", !0), y && D.setRequestHeader("Authorization", `Bearer ${y}`), D.upload.onprogress = (R) => {
            if (R.lengthComputable) {
              const F = Math.min(100, Math.round(R.loaded / R.total * 100));
              h(F);
            }
          }, D.onload = () => {
            if (D.status >= 200 && D.status < 300)
              try {
                const R = JSON.parse(D.responseText);
                R.success && R.staging_id ? k(R.staging_id) : E(new Error(R.message || R.error || "Upload failed"));
              } catch {
                E(new Error("Invalid response from server"));
              }
            else
              try {
                const R = JSON.parse(D.responseText);
                E(new Error(R.message || R.error || `HTTP ${D.status}`));
              } catch {
                E(new Error(`Server upload rejected with HTTP ${D.status}`));
              }
          }, D.onerror = () => {
            E(new Error("Network connection error during upload"));
          }, D.send(V);
        }), $ = await q(r, {
          type: "linkerlabs/fleet/flash_manual",
          entry_id: e.entry_id,
          staging_id: P
        });
        if (!$ || $.success === !1)
          throw new Error("Failed to initiate OTA flashing task on node");
        await n(!0), t && t();
      } catch (H) {
        const y = H instanceof Error ? H.message : String(H);
        g(y);
      } finally {
        f(!1);
      }
    }
  }, [o, s, e, r, n, t]);
  return {
    file: o,
    inspection: s,
    isInspecting: c,
    isUploading: u,
    uploadProgress: p,
    error: m,
    successMessage: b,
    handleSelectFile: x,
    handleClear: _,
    handleUploadAndFlash: L
  };
}
const Ie = ({ label: e, value: t, mono: r }) => /* @__PURE__ */ a("div", { className: "min-w-0", children: [
  /* @__PURE__ */ a("dt", { className: "text-xs text-ha-muted", children: e }),
  /* @__PURE__ */ a("dd", { className: w("text-sm truncate", r && "font-mono"), title: t, children: t })
] }), Ts = ({ node: e, onDone: t }) => {
  const r = Y(null), [n, o] = C(!1), {
    file: i,
    inspection: s,
    isInspecting: l,
    isUploading: c,
    uploadProgress: d,
    error: u,
    handleSelectFile: f,
    handleClear: p,
    handleUploadAndFlash: h
  } = $s(e, () => {
    p(), t();
  }), m = e.is_online === !1, g = !!(i && s?.isValid), b = () => {
    p(), t();
  };
  return /* @__PURE__ */ a("div", { className: "space-y-3 rounded-lg border border-ha-border bg-ha-card-subtle/40 p-3", children: [
    /* @__PURE__ */ a(
      "input",
      {
        ref: r,
        type: "file",
        accept: ".ota.bin",
        className: "hidden",
        onChange: (x) => {
          const _ = x.target.files?.[0];
          _ && f(_);
        }
      }
    ),
    m && /* @__PURE__ */ a("p", { className: "flex items-center gap-2 text-sm text-fault", children: [
      /* @__PURE__ */ a(ft, { className: "h-4 w-4 shrink-0" }),
      " The adapter is offline. Power it on to install."
    ] }),
    !i && /* @__PURE__ */ a(
      "div",
      {
        role: "button",
        tabIndex: 0,
        onClick: () => r.current?.click(),
        onKeyDown: (x) => (x.key === "Enter" || x.key === " ") && r.current?.click(),
        onDragOver: (x) => {
          x.preventDefault(), o(!0);
        },
        onDragLeave: () => o(!1),
        onDrop: (x) => {
          x.preventDefault(), o(!1);
          const _ = x.dataTransfer?.files?.[0];
          _ && f(_);
        },
        className: w(
          "flex flex-col items-center gap-1.5 rounded-lg border-2 border-dashed px-4 py-6 text-center cursor-pointer transition-colors",
          n ? "border-ha-primary bg-ha-primary/10" : "border-ha-border hover:border-ha-primary/60"
        ),
        children: [
          /* @__PURE__ */ a(yi, { className: "h-7 w-7 text-ha-primary" }),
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
      /* @__PURE__ */ a(te, { className: "h-4 w-4 animate-spin text-info" }),
      " Checking the file…"
    ] }),
    i && !l && s && !s.isValid && /* @__PURE__ */ a("div", { className: "space-y-2", children: [
      /* @__PURE__ */ a("p", { className: "flex gap-2 text-sm text-fault", children: [
        /* @__PURE__ */ a(ft, { className: "h-4 w-4 shrink-0 mt-0.5" }),
        /* @__PURE__ */ a("span", { children: [
          /* @__PURE__ */ a("span", { className: "font-medium", children: "This file can't be installed." }),
          " ",
          s.rejectionReason
        ] })
      ] }),
      /* @__PURE__ */ a(A, { variant: "outline", size: "sm", onClick: p, children: "Choose a different file" })
    ] }),
    i && !l && s?.isValid && /* @__PURE__ */ a("div", { className: "space-y-3", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center justify-between gap-2", children: [
        /* @__PURE__ */ a("p", { className: "flex items-center gap-2 min-w-0 text-sm font-medium", children: [
          /* @__PURE__ */ a(Oe, { className: "h-4 w-4 shrink-0 text-ok" }),
          /* @__PURE__ */ a("span", { className: "truncate", children: i.name }),
          /* @__PURE__ */ a("span", { className: "text-xs font-normal text-ha-muted shrink-0", children: Bn(s.fileSize) })
        ] }),
        !c && /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            onClick: p,
            title: "Remove file",
            "aria-label": "Remove file",
            className: "shrink-0 p-1 rounded text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle",
            children: /* @__PURE__ */ a(st, { className: "h-4 w-4" })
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
        /* @__PURE__ */ a(bi, { className: "h-3.5 w-3.5 text-ok shrink-0" }),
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
      /* @__PURE__ */ a(Re, { value: d, className: "h-1.5 border-0" })
    ] }),
    u && i && s?.isValid && /* @__PURE__ */ a("p", { className: "flex gap-2 text-sm text-fault", children: [
      /* @__PURE__ */ a(ft, { className: "h-4 w-4 shrink-0 mt-0.5" }),
      /* @__PURE__ */ a("span", { children: u })
    ] }),
    /* @__PURE__ */ a("div", { className: "flex items-center justify-end gap-2", children: [
      /* @__PURE__ */ a(A, { variant: "ghost", size: "sm", onClick: b, disabled: c, children: "Cancel" }),
      /* @__PURE__ */ a(
        A,
        {
          size: "sm",
          onClick: h,
          disabled: !g || l || c || m,
          isLoading: c,
          loadingText: "Sending…",
          leftIcon: /* @__PURE__ */ a(ma, { className: "h-4 w-4" }),
          children: "Install"
        }
      )
    ] })
  ] });
}, Ar = ({ title: e, hint: t, action: r }) => /* @__PURE__ */ a("div", { className: "flex items-center justify-between gap-3 py-2", children: [
  /* @__PURE__ */ a("div", { className: "min-w-0", children: [
    /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: e }),
    /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: t })
  ] }),
  /* @__PURE__ */ a("div", { className: "shrink-0", children: r })
] }), Rs = ({ node: e, disabled: t }) => {
  const r = N((l) => l.setActiveModal), [n, o] = C(!1), [i, s] = C(!1);
  return /* @__PURE__ */ a("div", { className: "pt-1", children: [
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        "aria-expanded": n,
        onClick: () => o((l) => !l),
        className: "allow-offline flex items-center gap-1 text-sm font-medium text-ha-muted hover:text-ha-text",
        children: [
          /* @__PURE__ */ a(ze, { className: w("h-4 w-4 transition-transform", !n && "-rotate-90") }),
          "Advanced"
        ]
      }
    ),
    n && /* @__PURE__ */ a("div", { className: "mt-1 pl-5 divide-y divide-ha-divider", children: [
      i ? /* @__PURE__ */ a("div", { className: "py-2", children: /* @__PURE__ */ a(
        Ts,
        {
          node: e,
          onDone: () => {
            s(!1), o(!1);
          }
        }
      ) }) : /* @__PURE__ */ a(
        Ar,
        {
          title: "Install from a file",
          hint: "Use a firmware file from your computer instead of a published release.",
          action: /* @__PURE__ */ a(A, { variant: "outline", size: "sm", disabled: t, onClick: () => s(!0), className: "gap-2", children: [
            /* @__PURE__ */ a(ma, { className: "h-4 w-4" }),
            "Choose file"
          ] })
        }
      ),
      /* @__PURE__ */ a(
        Ar,
        {
          title: "Go back to the previous version",
          hint: "Switch to the firmware the adapter ran before the last install.",
          action: /* @__PURE__ */ a(
            A,
            {
              variant: "outline",
              size: "sm",
              disabled: t,
              onClick: () => r("rollback", e),
              className: "gap-2 text-fault",
              children: [
                /* @__PURE__ */ a(_i, { className: "h-4 w-4" }),
                "Go back"
              ]
            }
          )
        }
      )
    ] })
  ] });
}, Ds = "—", xe = (e) => e == null || e === "" ? Ds : String(e);
function O(e, t) {
  return `- ${e}: ${xe(t)}`;
}
function _e(e, t) {
  return `## ${e}
${t.join(`
`)}`;
}
function Ps(e) {
  const t = de[e.health]?.label, r = [O("State", t ? `${t} (${e.health})` : e.health)];
  if (e.health_reasons?.length)
    for (const n of e.health_reasons) {
      const o = Wt[n.code]?.title, i = Object.keys(n.params ?? {}).length ? ` ${JSON.stringify(n.params)}` : "";
      r.push(`- Reason: ${n.code} [${n.severity}]${o ? ` – ${o}` : ""}${i}`);
    }
  else
    r.push("- Reasons: none");
  return r.push(O("Presence", e.presence_state)), r.push(O("AC answering after last install", e.ac_response)), r;
}
function Os(e) {
  const t = e.advanced_telemetry ?? {}, r = Pa(e), n = r.kind === "official" ? "Official" : r.kind === "community" ? "Community" : null, o = [
    O("Installed", e.installed_version),
    O("Track", e.track ? Me[e.track] : null),
    O("Build", n),
    O("Commit", r.commit ? `${r.commit}${r.dirty ? " (uncommitted changes)" : ""}` : null),
    O("Running partition", t.running_slot ?? e.active_slot),
    O("Automatic rollbacks", t.rollback_cnt)
  ];
  return e.update?.available ? o.push(O("Update available", `${xe(e.update.from_version)} → ${xe(e.update.to_version)}`)) : o.push("- Update available: no"), o;
}
function zs(e) {
  const t = [
    O("Install state", e.ota_in_progress ? `${e.ota_state} (${Math.round(e.ota_progress)}%)` : e.ota_state),
    O("Flash result", e.flash_status),
    O("Failure reason", e.fail_reason),
    O("Last status message", e.status_message)
  ], r = e.advanced_telemetry?.trial_remaining_s;
  typeof r == "number" && r > 0 && t.push(O("Trial length (s)", r)), e.action_in_progress && t.push(O("Maintenance action", `${e.action_state} (${Math.round(e.action_progress ?? 0)}%)`));
  const n = e.rollback_alert;
  return n?.active && t.push(
    O("Rollback alert", `${xe(n.attempted_version)} reverted from ${xe(n.reverted_slot)}; reason: ${xe(n.reason)}${n.dismissed_at ? " (dismissed)" : ""}`)
  ), t;
}
function Es(e) {
  const t = e.recipe, r = [
    O("Brand", e.brand),
    O("Indoor model", e.indoor_model),
    O("Outdoor model", e.outdoor_model)
  ];
  return t ? (r.push(O("Connection profile", ct(t))), r.push(O("Profile source", t.active?.source)), r.push(O("Overrides", t.active?.overrides?.length ? t.active.overrides.join(", ") : null)), r.push(O("Profile change state", t.state)), t.error && r.push(O("Profile error", t.error))) : r.push("- Connection profile: not supported by the backend for this node"), r;
}
function Fs(e, t) {
  const r = [
    "# OpenHVAC support report",
    [
      O("Generated", (/* @__PURE__ */ new Date()).toISOString()),
      O("Home Assistant", t?.config?.version),
      O("Browser", typeof navigator < "u" ? navigator.userAgent : null)
    ].join(`
`),
    _e("Device", [
      O("Model", e.model),
      O("Board", e.board_rev),
      O("MAC", e.mac),
      O("Serial", e.serial_number),
      O("IP", e.host)
    ]),
    _e("Health", Ps(e)),
    _e("Firmware", Os(e)),
    _e("Last install / action", zs(e)),
    _e("AC", Es(e))
  ];
  for (const n of Yt(e, t))
    r.push(
      _e(
        n.title,
        n.fields.map((o) => {
          const i = o.tone === "fault" ? " [FAULT]" : o.tone === "warn" ? " [WARNING]" : "", s = o.tone && o.hint ? ` – ${o.hint}` : "";
          return `- ${o.label}: ${xe(o.value)}${i}${s}`;
        })
      )
    );
  return r.push(
    "## Raw telemetry\n```json\n" + JSON.stringify(e.advanced_telemetry ?? {}, null, 2) + "\n```"
  ), r.join(`

`) + `
`;
}
const Is = ({ field: e }) => {
  const t = e.tone === "fault" ? it : He;
  return /* @__PURE__ */ a("div", { className: "flex items-start gap-3 py-2 text-sm", children: [
    /* @__PURE__ */ a("dt", { className: "w-40 shrink-0 text-ha-muted", children: e.label }),
    /* @__PURE__ */ a("dd", { className: "flex-1 min-w-0", children: [
      /* @__PURE__ */ a("div", { className: "flex items-start gap-1.5", children: [
        e.ok && !e.tone && /* @__PURE__ */ a("span", { className: "h-5 flex items-center shrink-0", children: /* @__PURE__ */ a(ut, { tone: "ok" }) }),
        e.tone && /* @__PURE__ */ a(t, { className: w("h-4 w-4 shrink-0 mt-0.5", e.tone === "fault" ? "text-fault" : "text-warn") }),
        /* @__PURE__ */ a(
          "span",
          {
            className: w(
              "min-w-0 break-words select-text",
              e.code && "font-mono",
              e.value === null && "text-ha-muted",
              e.tone === "fault" && "text-fault",
              e.tone === "warn" && "text-warn"
            ),
            children: e.value ?? "—"
          }
        ),
        e.code && e.value && /* @__PURE__ */ a(Ra, { value: e.value, label: e.label })
      ] }),
      e.tone && e.hint && /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted mt-0.5", children: e.hint })
    ] })
  ] });
}, Bs = ({ node: e }) => {
  const t = N((h) => h.hass), r = N((h) => h.focusNode), n = N((h) => h.probeNode), o = e.is_online !== !1, [i, s] = C(!0), [l, c] = C(!1), [d, u] = C(null);
  G(() => {
    if (!(!i || !o))
      return n(e.entry_id), r(e.node_id), () => {
        r(null);
      };
  }, [i, o, e.entry_id, e.node_id, r, n]);
  const p = J(() => Yt(e, t), [e, t]).map((h) => ({ ...h, fields: h.fields.filter((m) => l || !m.advanced || m.tone) })).filter((h) => h.fields.length > 0);
  return /* @__PURE__ */ a("div", { className: "space-y-4", children: [
    /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ a("label", { className: "flex items-center gap-2.5 text-sm cursor-pointer", children: [
        /* @__PURE__ */ a(lt, { checked: i && o, disabled: !o, onCheckedChange: s }),
        /* @__PURE__ */ a("span", { children: "Live updates" })
      ] }),
      /* @__PURE__ */ a(
        A,
        {
          variant: "outline",
          size: "sm",
          className: "allow-offline gap-2",
          onClick: async () => {
            try {
              await navigator.clipboard.writeText(Fs(e, t)), u("done");
            } catch {
              u("failed");
            }
            setTimeout(() => u(null), 2500);
          },
          children: [
            d === "done" ? /* @__PURE__ */ a(oe, { className: "h-4 w-4 text-ok" }) : /* @__PURE__ */ a(Et, { className: "h-4 w-4" }),
            d === "done" ? "Copied" : d === "failed" ? "Couldn't copy" : "Copy for support"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ a("div", { className: "[column-width:340px] [column-gap:40px]", children: p.map((h) => /* @__PURE__ */ a("section", { className: "break-inside-avoid mb-4", children: [
      /* @__PURE__ */ a("h4", { className: "text-sm font-medium pb-1 border-b border-ha-divider", children: h.title }),
      /* @__PURE__ */ a("dl", { className: "divide-y divide-ha-divider", children: h.fields.map((m) => /* @__PURE__ */ a(Is, { field: m }, m.key)) })
    ] }, h.key)) }),
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        onClick: () => c((h) => !h),
        "aria-expanded": l,
        className: "allow-offline flex items-center gap-1 text-sm font-medium text-ha-primary",
        children: [
          /* @__PURE__ */ a(ze, { className: w("h-4 w-4 transition-transform", l && "rotate-180") }),
          l ? "Show less" : "Show all details"
        ]
      }
    )
  ] });
}, js = [
  ["overview", "Overview"],
  ["diagnostics", "Diagnostics"],
  ["terminal", "Terminal"],
  ["settings", "Settings"]
], Us = {
  dialogSize: "xl",
  pane: "h-[min(58vh,520px)]",
  paneMin: "min-h-[min(58vh,520px)]"
}, Ws = {
  dialogSize: "full",
  pane: "h-[min(72vh,760px)]",
  paneMin: "min-h-[min(72vh,760px)]"
}, Zs = {
  terminal: Ws
};
function Oa(e = "overview") {
  const [t, r] = C(e), n = Zs[t] ?? Us, o = Q(() => r(e), [e]);
  return J(() => ({ tab: t, setTab: r, layout: n, reset: o }), [t, n, o]);
}
const _t = ({
  title: e,
  children: t,
  className: r
}) => /* @__PURE__ */ a("section", { className: w("space-y-2", r), children: [
  /* @__PURE__ */ a("h4", { className: "text-sm font-medium text-ha-muted", children: e }),
  t
] }), Be = ({
  label: e,
  children: t,
  action: r
}) => /* @__PURE__ */ a("div", { className: "flex items-center justify-between gap-3 py-1.5 text-sm min-h-[36px]", children: [
  /* @__PURE__ */ a("span", { className: "text-ha-muted w-28 shrink-0", children: e }),
  /* @__PURE__ */ a("span", { className: "flex-1 min-w-0 break-words select-text", children: t }),
  r && /* @__PURE__ */ a("span", { className: "shrink-0", children: r })
] }), Ys = ({
  reason: e,
  port: t,
  stale: r
}) => {
  const n = Wt[e.code];
  if (!n) return null;
  const o = e.severity === "fault" ? it : He, i = r ? "text-ha-muted" : e.severity === "fault" ? "text-fault" : "text-warn";
  return /* @__PURE__ */ a("li", { className: "flex gap-3", children: [
    /* @__PURE__ */ a(o, { className: w("h-5 w-5 shrink-0 mt-0.5", i) }),
    /* @__PURE__ */ a("div", { className: "min-w-0", children: [
      /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: [
        r && /* @__PURE__ */ a("span", { className: "text-ha-muted font-normal", children: "Last reported: " }),
        n.title
      ] }),
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: n.fix({ port: t, params: e.params }) })
    ] })
  ] });
}, za = ({
  node: e,
  tabs: t,
  fixed: r = !1
}) => {
  const n = Oa(), { tab: o, setTab: i, layout: s } = t ?? n;
  G(() => {
    e.ota_in_progress && i("overview");
  }, [e.ota_in_progress, i]);
  const l = r ? "flex-1 min-h-0" : s.pane, c = N((k) => k.hass), d = N((k) => k.setActiveModal), u = N((k) => k.setNodeChannel), f = N((k) => k.updateNode), p = N((k) => !!k.submitting[e.node_id]), h = dt(e.brand), m = Ma(e), [g, b] = C(!1), v = e.is_online !== !1, x = e.ota_in_progress || !!e.action_in_progress || e.recipe?.state === "applying" || e.recipe?.state === "awaiting_ac", _ = h?.protocol_port ?? null, L = e.health_reasons ?? [], H = Pa(e), y = De(e.last_seen, c, {
    withRelative: !0,
    fallback: e.last_seen_formatted ?? null
  }), V = async (k) => {
    if (k !== e.track) {
      b(!0);
      try {
        await u(e, k);
      } finally {
        b(!1);
      }
    }
  }, P = m.find((k) => k.key === "restart"), $ = /* @__PURE__ */ a("div", { className: "flex items-center gap-2 border-b border-ha-divider -mt-1 shrink-0", children: [
    /* @__PURE__ */ a("div", { role: "tablist", "aria-label": "Adapter details", className: "flex gap-1 flex-1 min-w-0 overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden", children: js.map(([k, E]) => /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        role: "tab",
        "aria-selected": o === k,
        onClick: () => i(k),
        className: w(
          "allow-offline px-3 sm:px-4 py-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap",
          o === k ? "border-ha-primary text-ha-primary" : "border-transparent text-ha-muted hover:text-ha-text"
        ),
        children: E
      },
      k
    )) }),
    P && /* @__PURE__ */ a(
      A,
      {
        variant: "ghost",
        size: "sm",
        disabled: P.disabled,
        onClick: P.onSelect,
        className: "shrink-0 gap-1.5 mb-1",
        title: "Restart adapter",
        children: [
          /* @__PURE__ */ a(It, { className: "h-4 w-4" }),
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
        $,
        o === "terminal" ? /* @__PURE__ */ a("div", { className: l, children: v ? /* @__PURE__ */ a($a, { node: e, fill: !0 }) : /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted py-8 text-center", children: "The console is available when the adapter is online." }) }) : o === "settings" ? /* @__PURE__ */ a("div", { className: w(l, "overflow-y-auto pr-1"), children: /* @__PURE__ */ a(Sa, { node: e }) }) : o === "diagnostics" ? /* @__PURE__ */ a("div", { className: w(l, "overflow-y-auto pr-1 space-y-4"), children: /* @__PURE__ */ a(Bs, { node: e }) }) : /* @__PURE__ */ a("div", { className: w(r ? "flex-1 min-h-0 overflow-y-auto pr-1" : s.paneMin, "space-y-5"), children: [
          /* @__PURE__ */ a(Ss, { node: e }),
          (!v || L.length > 0) && /* @__PURE__ */ a(_t, { title: "Status", children: [
            !v && /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ a(ga, { className: "h-5 w-5 shrink-0 mt-0.5 text-ha-muted" }),
              /* @__PURE__ */ a("div", { children: [
                /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "Can't reach the adapter" }),
                /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
                  "Check that the indoor unit has power and the adapter is on your Wi-Fi.",
                  y ? ` Last seen ${y}.` : ""
                ] })
              ] })
            ] }),
            L.length > 0 && /* @__PURE__ */ a("ul", { className: "space-y-3", children: L.map((k) => /* @__PURE__ */ a(Ys, { reason: k, port: _, stale: !v }, k.code)) })
          ] }),
          v && /* @__PURE__ */ a(_t, { title: "At a glance", children: /* @__PURE__ */ a(xs, { node: e }) }),
          /* @__PURE__ */ a(_t, { title: "AC & firmware", children: [
            /* @__PURE__ */ a("div", { className: "divide-y divide-ha-divider", children: [
              /* @__PURE__ */ a(
                Be,
                {
                  label: "Connected to",
                  action: /* @__PURE__ */ a(
                    A,
                    {
                      variant: "outline",
                      size: "sm",
                      disabled: !v || x,
                      onClick: () => d("change_ac", e),
                      children: "Change"
                    }
                  ),
                  children: /* @__PURE__ */ a(ge, { value: Aa(h, e.brand) })
                }
              ),
              e.brand && e.recipe && /* @__PURE__ */ a(
                Be,
                {
                  label: "Connection",
                  action: e.recipe.supported ? /* @__PURE__ */ a(
                    A,
                    {
                      variant: "outline",
                      size: "sm",
                      disabled: !v || x,
                      onClick: () => d("recipe", e),
                      children: "Change"
                    }
                  ) : void 0,
                  children: e.recipe.supported ? /* @__PURE__ */ a(z, { children: [
                    /* @__PURE__ */ a(ge, { value: ct(e.recipe) }),
                    e.recipe.active && e.recipe.active.source === "nvs" && Le(e.recipe.active.uart) && /* @__PURE__ */ a("span", { className: "block text-xs text-ha-muted", children: Le(e.recipe.active.uart) }),
                    e.recipe.active?.source === "compiled" && e.recipe.suggested.length > 0 && /* @__PURE__ */ a("span", { className: "block text-xs text-info", children: "A profile matches your indoor unit model" })
                  ] }) : /* @__PURE__ */ a("span", { className: "text-ha-muted", children: "Needs a firmware update to change" })
                }
              ),
              /* @__PURE__ */ a(
                Be,
                {
                  label: "Firmware",
                  action: e.update?.available && e.update.to_version && !x ? /* @__PURE__ */ a(A, { size: "sm", disabled: !v, isLoading: p, onClick: () => f(e), children: [
                    "Update to ",
                    e.update.to_version
                  ] }) : void 0,
                  children: /* @__PURE__ */ a(ge, { value: e.installed_version })
                }
              ),
              /* @__PURE__ */ a(Be, { label: "Build", children: H.kind || H.commit ? /* @__PURE__ */ a("span", { className: "flex flex-wrap items-center gap-x-2 gap-y-1", children: [
                H.kind && /* @__PURE__ */ a("span", { className: "inline-flex items-center gap-1.5", children: [
                  /* @__PURE__ */ a(ut, { tone: H.kind === "official" ? "ok" : "info" }),
                  H.kind === "official" ? "Official" : "Community"
                ] }),
                H.commit && /* @__PURE__ */ a("code", { className: "font-mono text-sm", children: H.commit }),
                H.dirty && /* @__PURE__ */ a("span", { className: "text-xs text-warn", title: "Built from files that had uncommitted changes", children: "uncommitted changes" })
              ] }) : /* @__PURE__ */ a(ge, { value: null }) }),
              /* @__PURE__ */ a("div", { className: "py-2 space-y-2", children: [
                /* @__PURE__ */ a("div", { className: "flex items-center justify-between gap-3 text-sm", children: [
                  /* @__PURE__ */ a("span", { className: "text-ha-muted w-28 shrink-0", children: "Updates" }),
                  /* @__PURE__ */ a(
                    "div",
                    {
                      role: "radiogroup",
                      "aria-label": "Release track",
                      className: "inline-flex rounded-lg border border-ha-border p-0.5 bg-ha-bg",
                      children: ["stable", "prerelease"].map((k) => /* @__PURE__ */ a(
                        "button",
                        {
                          type: "button",
                          role: "radio",
                          "aria-checked": e.track === k,
                          disabled: g || x,
                          onClick: () => V(k),
                          className: w(
                            "allow-offline px-3 py-1 text-sm rounded-md transition-colors",
                            e.track === k ? "bg-ha-primary text-primary-foreground" : "text-ha-muted hover:text-ha-text"
                          ),
                          children: Me[k]
                        },
                        k
                      ))
                    }
                  )
                ] }),
                e.track_state === "early_access_only" && /* @__PURE__ */ a("p", { className: "flex gap-2 text-sm text-ha-muted", children: [
                  /* @__PURE__ */ a(Ce, { className: "h-4 w-4 shrink-0 mt-0.5 text-info" }),
                  /* @__PURE__ */ a("span", { children: [
                    "There's no stable release for ",
                    h?.brand_name ?? "this AC",
                    " yet. Choose Early access to get the latest firmware."
                  ] })
                ] }),
                e.track_state === "no_releases" && /* @__PURE__ */ a("p", { className: "flex gap-2 text-sm text-ha-muted", children: [
                  /* @__PURE__ */ a(Ce, { className: "h-4 w-4 shrink-0 mt-0.5 text-info" }),
                  /* @__PURE__ */ a("span", { children: "No firmware has been published for this AC brand yet." })
                ] }),
                e.track === "prerelease" && e.track_state === "available" && /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: "Early access gets new firmware first. It's tested, but may have rough edges." })
              ] })
            ] }),
            /* @__PURE__ */ a(Rs, { node: e, disabled: !v || x }),
            /* @__PURE__ */ a("div", { className: "flex flex-wrap gap-2 pt-1", children: m.filter((k) => k.key === "version_history" || k.key === "changelog").map((k) => /* @__PURE__ */ a(A, { variant: "ghost", size: "sm", disabled: k.disabled, onClick: k.onSelect, className: "allow-offline text-ha-primary", children: k.label }, k.key)) })
          ] })
        ] })
      ]
    }
  );
};
function Ks(e) {
  const { health: t, presence_state: r } = e;
  if (t === "offline" || r === "offline" || e.is_online === !1)
    return { tone: "muted", pulse: "none", label: "Offline" };
  if (t === "updating" || t === "verifying" || t === "maintenance")
    return { tone: "info", pulse: "fast", label: de[t].label };
  if (r === "unresponsive" || r === "reconnecting")
    return {
      tone: "warn",
      pulse: "fast",
      label: r === "reconnecting" ? "Reconnecting" : "Not responding"
    };
  const { tone: n, label: o } = de[t] ?? de.offline;
  return { tone: t === "update_available" ? "ok" : n, pulse: "slow", label: o };
}
const Gs = ({ node: e, className: t }) => {
  const { tone: r, pulse: n, label: o } = Ks(e);
  return /* @__PURE__ */ a(ut, { tone: r, pulse: n, label: o, className: w("h-2.5 w-2.5", t) });
}, Xs = ({ nodeId: e }) => {
  const t = N((n) => {
    const o = n.fleetNodes.find((i) => i.node_id === e)?.advanced_telemetry;
    return o?.wifi_rssi ?? o?.initial_rssi ?? null;
  }), r = N(
    (n) => n.fleetNodes.find((o) => o.node_id === e)?.advanced_telemetry?.uptime_s ?? null
  );
  return /* @__PURE__ */ a("div", { className: "flex items-center gap-4 text-sm text-ha-muted", children: [
    /* @__PURE__ */ a("span", { className: "inline-flex items-center gap-1.5", title: "Time since the adapter last restarted", children: [
      /* @__PURE__ */ a(ha, { className: "h-4 w-4", "aria-hidden": !0 }),
      /* @__PURE__ */ a("span", { className: "text-ha-text", children: Un(r) ?? "—" })
    ] }),
    /* @__PURE__ */ a(Da, { rssi: t, showDbm: !0 })
  ] });
}, Ea = ({ className: e, title: t, ...r }) => /* @__PURE__ */ a(
  "svg",
  {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 3.5 28 17",
    fill: "none",
    role: t ? "img" : void 0,
    "aria-hidden": t ? void 0 : !0,
    className: w("h-5 w-auto", e),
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
), qs = ({ node: e, className: t }) => {
  const r = e.is_online === !1 || e.health === "offline";
  return /* @__PURE__ */ a(
    "span",
    {
      className: w(
        "relative inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl",
        // Quiet tile so only the mark stands out.
        "bg-ha-card-subtle/40 border border-ha-divider/60",
        r ? "text-ha-muted" : "text-ha-text",
        t
      ),
      children: [
        /* @__PURE__ */ a(Ea, { className: "h-4" }),
        /* @__PURE__ */ a(
          Gs,
          {
            node: e,
            className: "absolute -bottom-1 -right-1 ring-2 ring-ha-card box-content"
          }
        )
      ]
    }
  );
}, Qs = ["preflight", "downloading", "verifying", "flashing"], Js = ({ nodeId: e, detailMode: t }) => {
  const r = Pe(e), n = N((c) => c.expandedNodes.has(e)), o = N((c) => c.toggleExpanded), i = N((c) => c.openDetail);
  if (!r) return null;
  const s = t === "inline" && n, l = () => t === "inline" ? o(e) : i(e);
  return /* @__PURE__ */ a(
    "article",
    {
      className: w(
        "flex flex-col rounded-[var(--radius)] border border-ha-border bg-ha-card text-ha-text",
        "shadow-[var(--ha-shadow)]"
      ),
      "data-device-offline": r.is_online === !1,
      children: [
        /* @__PURE__ */ a(el, { node: r, onDetails: l, expanded: s }),
        s && /* @__PURE__ */ a("div", { className: "border-t border-ha-divider px-4 py-4", children: /* @__PURE__ */ a(za, { node: r }) }),
        /* @__PURE__ */ a(tl, { node: r, onDetails: l, expanded: s, detailMode: t })
      ]
    }
  );
}, el = ({
  node: e,
  onDetails: t,
  expanded: r
}) => {
  const n = dt(e.brand), o = Aa(n, e.brand), i = e.is_online !== !1 && e.health !== "offline";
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
            /* @__PURE__ */ a(qs, { node: e }),
            /* @__PURE__ */ a("div", { className: "min-w-0", children: [
              /* @__PURE__ */ a("h3", { className: "text-base font-medium truncate", children: e.name }),
              e.area && /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted truncate", children: e.area })
            ] })
          ] }),
          /* @__PURE__ */ a(Ta, { health: e.health, label: Ha(e), dot: !1, className: "shrink-0" })
        ] }),
        /* @__PURE__ */ a("dl", { className: "text-sm space-y-1", children: [
          /* @__PURE__ */ a("div", { className: "flex gap-2 min-w-0", children: [
            /* @__PURE__ */ a("dt", { className: "text-ha-muted w-20 shrink-0", children: "AC" }),
            /* @__PURE__ */ a("dd", { className: "truncate", children: /* @__PURE__ */ a(ge, { value: o }) })
          ] }),
          /* @__PURE__ */ a("div", { className: "flex gap-2 min-w-0", children: [
            /* @__PURE__ */ a("dt", { className: "text-ha-muted w-20 shrink-0", children: "Firmware" }),
            /* @__PURE__ */ a("dd", { className: "truncate", children: [
              /* @__PURE__ */ a(ge, { value: e.installed_version }),
              e.track && e.installed_version && /* @__PURE__ */ a("span", { className: "text-ha-muted", children: [
                " · ",
                Me[e.track]
              ] })
            ] })
          ] })
        ] }),
        e.health === "not_configured" && /* @__PURE__ */ a("p", { className: "text-sm text-warn truncate", children: "Choose which AC this adapter is connected to" }),
        i && /* @__PURE__ */ a(Xs, { nodeId: e.node_id }),
        "    "
      ]
    }
  );
}, tl = ({ node: e, onDetails: t, expanded: r, detailMode: n }) => {
  const o = N((g) => g.hass), i = N((g) => !!g.submitting[e.node_id]), s = N((g) => g.errors[e.node_id]), l = N((g) => g.updateNode), c = N((g) => g.cancelFlash), d = N((g) => g.dismissRollbackAlert), u = N((g) => g.setActiveModal), f = Ma(e), h = /* @__PURE__ */ a(
    A,
    {
      variant: "ghost",
      size: "sm",
      onClick: t,
      className: "allow-offline text-ha-primary gap-1",
      "aria-expanded": n === "inline" ? r : void 0,
      children: [
        r ? "Hide details" : "Details",
        /* @__PURE__ */ a(n === "inline" ? ze : ni, { className: w("h-4 w-4 transition-transform", r && "rotate-180") })
      ]
    }
  );
  let m;
  if (e.ota_in_progress)
    m = /* @__PURE__ */ a("div", { className: "flex items-center gap-3 w-full min-w-0", children: [
      /* @__PURE__ */ a(Zt, { state: e.ota_state, progress: e.ota_progress, probationS: e.advanced_telemetry?.trial_remaining_s, compact: !0 }),
      e.ota_state && Qs.includes(e.ota_state) && /* @__PURE__ */ a(A, { variant: "ghost", size: "sm", onClick: () => c(e.entry_id), children: "Cancel" })
    ] });
  else if (e.action_in_progress)
    m = /* @__PURE__ */ a("span", { className: "flex items-center gap-2 text-sm text-ha-muted", children: [
      /* @__PURE__ */ a(te, { className: "h-4 w-4 animate-spin text-info" }),
      " Restarting…"
    ] });
  else if (e.health === "offline") {
    const g = De(e.last_seen, o, {
      withRelative: !0,
      fallback: e.last_seen_formatted ?? null
    });
    m = /* @__PURE__ */ a("span", { className: "flex items-center gap-2 text-sm text-ha-muted min-w-0", children: [
      /* @__PURE__ */ a(ga, { className: "h-4 w-4 shrink-0" }),
      /* @__PURE__ */ a("span", { className: "truncate", children: g ? `Last seen ${g}` : "Offline" })
    ] });
  } else e.health === "not_configured" ? m = /* @__PURE__ */ a(A, { onClick: () => u("change_ac", e), children: "Set up" }) : e.health === "rolled_back" ? m = /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ a(A, { variant: "outline", onClick: () => d(e.node_id), children: "Got it" }),
    h
  ] }) : e.update?.available && e.update.to_version ? m = /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ a(A, { onClick: () => l(e), isLoading: i, loadingText: "Starting…", children: [
      "Update to ",
      e.update.to_version
    ] }),
    h
  ] }) : e.health === "no_ac_response" || e.health === "fault" || e.health === "safe_recovery" ? m = /* @__PURE__ */ a(A, { variant: "outline", onClick: t, className: "allow-offline", children: "Troubleshoot" }) : m = h;
  return /* @__PURE__ */ a("footer", { className: "mt-auto border-t border-ha-divider px-4 py-2.5 space-y-1", children: [
    /* @__PURE__ */ a("div", { className: "flex items-center justify-between gap-2 min-h-[40px]", children: [
      /* @__PURE__ */ a("div", { className: "min-w-0 flex-1 flex items-center", children: m }),
      /* @__PURE__ */ a("div", { className: "flex items-center gap-1 shrink-0", children: [
        /* @__PURE__ */ a(
          A,
          {
            variant: "ghost",
            size: "icon",
            title: "Live terminal",
            "aria-label": `Live terminal for ${e.name}`,
            disabled: e.is_online === !1,
            onClick: () => u("terminal", e),
            children: /* @__PURE__ */ a(jt, { className: "h-5 w-5" })
          }
        ),
        /* @__PURE__ */ a(ws, { items: f, label: `More actions for ${e.name}` })
      ] })
    ] }),
    s && /* @__PURE__ */ a("p", { className: "text-xs text-fault", children: s })
  ] });
}, rl = () => {
  const e = N((i) => i.detailNodeId), t = N((i) => i.openDetail), r = Pe(e ?? ""), n = Oa(), { reset: o } = n;
  return G(() => {
    o();
  }, [e, o]), !e || !r ? null : /* @__PURE__ */ a(
    ie,
    {
      open: !0,
      onOpenChange: (i) => !i && t(null),
      size: n.layout.dialogSize,
      resizable: { storageKey: "openhvac.detail-dialog.size" },
      icon: /* @__PURE__ */ a(Ea, { className: "h-[18px]" }),
      iconClassName: "text-ha-text",
      title: r.name,
      badge: /* @__PURE__ */ a(Ta, { health: r.health, label: Ha(r) }),
      subtitle: r.area ?? void 0,
      children: ({ fixed: i }) => /* @__PURE__ */ a("div", { className: i ? "py-2 flex-1 min-h-0 flex flex-col" : "py-2", children: /* @__PURE__ */ a(za, { node: r, tabs: n, fixed: i }) })
    }
  );
}, al = ({ candidate: e }) => {
  const t = N((s) => s.adoptCandidate), [r, n] = C(!1), [o, i] = C(!1);
  return /* @__PURE__ */ a("article", { className: "flex flex-col rounded-[var(--radius)] border-2 border-dashed border-ha-border bg-ha-card/60 text-ha-text", children: [
    /* @__PURE__ */ a("div", { className: "px-4 pt-4 pb-3 space-y-1 flex-1", children: [
      /* @__PURE__ */ a("div", { className: "flex items-start justify-between gap-3", children: [
        /* @__PURE__ */ a("h3", { className: "text-base font-medium truncate", children: "New OpenHVAC adapter found" }),
        /* @__PURE__ */ a(hi, { className: "h-5 w-5 text-ha-primary shrink-0" })
      ] }),
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted truncate", children: e.title }),
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted truncate", children: e.host }),
      o && /* @__PURE__ */ a("p", { className: "text-xs text-fault", children: "Couldn't add it. Make sure it's set up in the ESPHome integration first." })
    ] }),
    /* @__PURE__ */ a("footer", { className: "border-t border-ha-divider px-4 py-2.5 min-h-[61px] flex items-center", children: /* @__PURE__ */ a(
      A,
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
}, Hr = { twoColumns: 820, threeColumns: 1500 };
function nl(e) {
  return e >= Hr.threeColumns ? 3 : e >= Hr.twoColumns ? 2 : 1;
}
function ol() {
  const e = Y(null), [t, r] = C(1);
  return Ae(() => {
    const n = e.current;
    if (!n) return;
    const o = () => r(nl(n.clientWidth));
    o();
    const i = new ResizeObserver(o);
    return i.observe(n), () => i.disconnect();
  }, []), [e, t];
}
const il = ({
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
), sl = 6, ll = [
  "fault",
  "no_ac_response",
  "rolled_back",
  "safe_recovery",
  "not_configured"
];
function cl(e, t) {
  if (e.length === 0) return "";
  const r = [`${e.length} ${e.length === 1 ? "adapter" : "adapters"}`];
  t > 0 && r.push(`${t} ${t === 1 ? "update" : "updates"} ready`);
  const n = e.filter((i) => ll.includes(i.health)).length;
  n > 0 && r.push(`${n} ${n === 1 ? "needs" : "need"} attention`);
  const o = e.filter((i) => i.health === "offline").length;
  return o > 0 && r.push(`${o} offline`), r.join(" · ");
}
const dl = ({ narrow: e }) => {
  const t = N((y) => y.fleetNodes), r = N((y) => y.unmanagedCandidates), n = N((y) => y.isLoading), o = N((y) => y.isRefreshing), i = N((y) => y.searchQuery), s = N((y) => y.setSearchQuery), l = N((y) => y.subscribeFleet), c = N((y) => y.refreshFleet), d = N((y) => y.probeNode), u = N((y) => y.setActiveModal), f = Y(null), [p, h] = ol(), [m, g] = C(!1);
  G(() => {
    let y;
    return l().then((V) => {
      y = V;
    }), d(), () => y?.();
  }, [l, d]), G(() => {
    const y = f.current;
    if (!y) return;
    let V = y.querySelector("ha-menu-button");
    V || (V = document.createElement("ha-menu-button"), y.appendChild(V)), V.hass = N.getState().hass, V.narrow = !!e;
  }, [e]);
  const b = J(() => zt(t), [t]), v = cl(t, b.length), x = J(() => {
    const y = i.toLowerCase().trim();
    return y ? t.filter(
      (V) => [V.name, V.area, V.host, V.mac, V.brand].some((P) => (P || "").toLowerCase().includes(y))
    ) : t;
  }, [t, i]), _ = t.length > sl, L = h === 1 ? "inline" : "dialog", H = !n && t.length === 0 && r.length === 0;
  return /* @__PURE__ */ a("div", { className: "h-full w-full flex flex-col bg-ha-bg text-ha-text font-sans overflow-hidden", children: [
    /* @__PURE__ */ a(Qi, {}),
    /* @__PURE__ */ a(cs, {}),
    L === "dialog" && /* @__PURE__ */ a(rl, {}),
    /* @__PURE__ */ a(
      "header",
      {
        className: "shrink-0 h-14 flex items-center gap-1 pl-1 pr-2 sm:pr-4 z-10",
        style: { background: "var(--ha-header-bg)", color: "var(--ha-header-text)" },
        children: [
          /* @__PURE__ */ a("div", { ref: f, className: "flex items-center" }),
          /* @__PURE__ */ a("h1", { className: "ml-3 min-w-0 flex items-center gap-2 text-lg font-normal whitespace-nowrap", children: [
            /* @__PURE__ */ a(il, { className: "h-5 w-auto" }),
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
                children: /* @__PURE__ */ a(mi, { className: w("h-6 w-6", (o || m) && "animate-spin") })
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ a("main", { className: "flex-1 w-full overflow-y-auto overflow-x-hidden", children: /* @__PURE__ */ a("div", { ref: p, className: "p-4 sm:p-6 space-y-4 pb-24", children: [
      v && h === 1 && /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: v }),
      _ && /* @__PURE__ */ a("div", { className: "relative max-w-md", children: [
        /* @__PURE__ */ a(Bt, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-ha-muted" }),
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
        /* @__PURE__ */ a(te, { className: "h-5 w-5 animate-spin" }),
        /* @__PURE__ */ a("span", { className: "text-sm", children: "Loading adapters…" })
      ] }) : H ? /* @__PURE__ */ a("div", { className: "text-center py-20 px-6 max-w-md mx-auto space-y-2", children: [
        /* @__PURE__ */ a(Ht, { className: "h-12 w-12 mx-auto text-ha-muted" }),
        /* @__PURE__ */ a("p", { className: "text-base font-medium", children: "No OpenHVAC adapters yet" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: "Plug an adapter into your indoor unit and add it when Home Assistant discovers it. It will show up here automatically." })
      ] }) : /* @__PURE__ */ a(z, { children: [
        /* @__PURE__ */ a(
          "div",
          {
            className: "grid gap-4",
            style: {
              gridTemplateColumns: `repeat(${h}, minmax(0, 1fr))`,
              alignItems: h === 1 ? "start" : "stretch"
            },
            children: [
              r.map((y) => /* @__PURE__ */ a(al, { candidate: y }, y.entry_id)),
              x.map((y) => /* @__PURE__ */ a(Js, { nodeId: y.node_id, detailMode: L }, y.node_id))
            ]
          }
        ),
        _ && x.length === 0 && /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted text-center py-8", children: [
          'No adapters match "',
          i,
          '".'
        ] })
      ] })
    ] }) })
  ] });
}, ul = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:var(--oh-font);font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}h1,h2,h3,h4{font-weight:500;letter-spacing:.005em}:host,.ha-react-app-root,.ha-react-portal-root{font-variant-numeric:tabular-nums;text-rendering:optimizeLegibility}.\\!container{width:100%!important}.container{width:100%}@media(min-width:640px){.\\!container{max-width:640px!important}.container{max-width:640px}}@media(min-width:768px){.\\!container{max-width:768px!important}.container{max-width:768px}}@media(min-width:1024px){.\\!container{max-width:1024px!important}.container{max-width:1024px}}@media(min-width:1280px){.\\!container{max-width:1280px!important}.container{max-width:1280px}}@media(min-width:1536px){.\\!container{max-width:1536px!important}.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.pointer-events-none{pointer-events:none}.visible{visibility:visible}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.inset-0{inset:0}.-bottom-1{bottom:-.25rem}.-right-1{right:-.25rem}.bottom-0{bottom:0}.bottom-1\\.5{bottom:.375rem}.bottom-4{bottom:1rem}.bottom-full{bottom:100%}.left-0{left:0}.left-2{left:.5rem}.left-3{left:.75rem}.left-4{left:1rem}.right-0{right:0}.right-1\\.5{right:.375rem}.right-2\\.5{right:.625rem}.right-3{right:.75rem}.right-4{right:1rem}.top-1\\/2{top:50%}.top-3{top:.75rem}.top-4{top:1rem}.top-full{top:100%}.z-10{z-index:10}.z-20{z-index:20}.z-30{z-index:30}.z-50{z-index:50}.m-0{margin:0}.m-2{margin:.5rem}.-mx-1{margin-left:-.25rem;margin-right:-.25rem}.-mx-2{margin-left:-.5rem;margin-right:-.5rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-auto{margin-top:auto;margin-bottom:auto}.-mr-1{margin-right:-.25rem}.-mt-1{margin-top:-.25rem}.mb-1{margin-bottom:.25rem}.mb-2{margin-bottom:.5rem}.mb-2\\.5{margin-bottom:.625rem}.mb-3{margin-bottom:.75rem}.mb-4{margin-bottom:1rem}.ml-1\\.5{margin-left:.375rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.ml-4{margin-left:1rem}.ml-auto{margin-left:auto}.mr-1\\.5{margin-right:.375rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-1\\.5{margin-top:.375rem}.mt-2{margin-top:.5rem}.mt-auto{margin-top:auto}.box-content{box-sizing:content-box}.line-clamp-2{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}.block{display:block}.inline-block{display:inline-block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.h-1\\.5{height:.375rem}.h-10{height:2.5rem}.h-12{height:3rem}.h-14{height:3.5rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-7{height:1.75rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-\\[18px\\]{height:18px}.h-\\[92vh\\]{height:92vh}.h-\\[min\\(58vh\\,520px\\)\\]{height:min(58vh,520px)}.h-\\[min\\(72vh\\,760px\\)\\]{height:min(72vh,760px)}.h-full{height:100%}.h-px{height:1px}.h-screen{height:100vh}.max-h-64{max-height:16rem}.max-h-\\[50vh\\]{max-height:50vh}.max-h-\\[88vh\\]{max-height:88vh}.max-h-\\[96vh\\]{max-height:96vh}.max-h-\\[calc\\(100dvh-1\\.5rem\\)\\]{max-height:calc(100dvh - 1.5rem)}.max-h-\\[calc\\(100vh-1\\.5rem\\)\\]{max-height:calc(100vh - 1.5rem)}.max-h-none{max-height:none}.min-h-0{min-height:0px}.min-h-5{min-height:1.25rem}.min-h-\\[260px\\]{min-height:260px}.min-h-\\[36px\\]{min-height:36px}.min-h-\\[380px\\]{min-height:380px}.min-h-\\[40px\\]{min-height:40px}.min-h-\\[61px\\]{min-height:61px}.min-h-\\[min\\(58vh\\,520px\\)\\]{min-height:min(58vh,520px)}.min-h-\\[min\\(72vh\\,760px\\)\\]{min-height:min(72vh,760px)}.min-h-full{min-height:100%}.w-1\\.5{width:.375rem}.w-10{width:2.5rem}.w-12{width:3rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-20{width:5rem}.w-24{width:6rem}.w-28{width:7rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-40{width:10rem}.w-5{width:1.25rem}.w-56{width:14rem}.w-6{width:1.5rem}.w-7{width:1.75rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-\\[3px\\]{width:3px}.w-\\[96vw\\]{width:96vw}.w-auto{width:auto}.w-full{width:100%}.min-w-0{min-width:0px}.min-w-\\[140px\\]{min-width:140px}.min-w-\\[220px\\]{min-width:220px}.min-w-\\[8rem\\]{min-width:8rem}.max-w-2xl{max-width:42rem}.max-w-4xl{max-width:56rem}.max-w-6xl{max-width:72rem}.max-w-\\[96vw\\]{max-width:96vw}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-sm{max-width:24rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.grow{flex-grow:1}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-0\\.5{--tw-translate-x: .125rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-3\\.5{--tw-translate-x: .875rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-\\[18px\\]{--tw-translate-x: 18px;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.-rotate-90{--tw-rotate: -90deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.scale-100{--tw-scale-x: 1;--tw-scale-y: 1;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.scale-50{--tw-scale-x: .5;--tw-scale-y: .5;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-ew-resize{cursor:ew-resize}.cursor-nesw-resize{cursor:nesw-resize}.cursor-not-allowed{cursor:not-allowed}.cursor-ns-resize{cursor:ns-resize}.cursor-nwse-resize{cursor:nwse-resize}.cursor-pointer{cursor:pointer}.touch-none{touch-action:none}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-text{-webkit-user-select:text;-moz-user-select:text;user-select:text}.resize{resize:both}.break-inside-avoid{-moz-column-break-inside:avoid;break-inside:avoid}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-end{align-items:flex-end}.items-center{align-items:center}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-4{gap:1rem}.gap-5{gap:1.25rem}.gap-\\[2px\\]{gap:2px}.gap-x-2{-moz-column-gap:.5rem;column-gap:.5rem}.gap-x-4{-moz-column-gap:1rem;column-gap:1rem}.gap-y-1{row-gap:.25rem}.gap-y-3{row-gap:.75rem}.space-y-0\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.125rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.125rem * var(--tw-space-y-reverse))}.space-y-1>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.25rem * var(--tw-space-y-reverse))}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-2\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.625rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.625rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.space-y-6>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.5rem * var(--tw-space-y-reverse))}.divide-y>:not([hidden])~:not([hidden]){--tw-divide-y-reverse: 0;border-top-width:calc(1px * calc(1 - var(--tw-divide-y-reverse)));border-bottom-width:calc(1px * var(--tw-divide-y-reverse))}.divide-ha-divider>:not([hidden])~:not([hidden]){--tw-divide-opacity: 1;border-color:color-mix(in srgb,var(--ha-divider) calc(var(--tw-divide-opacity, 1) * 100%),transparent)}.self-start{align-self:flex-start}.self-end{align-self:flex-end}.self-center{align-self:center}.overflow-auto{overflow:auto}.overflow-hidden{overflow:hidden}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overflow-x-hidden{overflow-x:hidden}.overflow-y-hidden{overflow-y:hidden}.overscroll-contain{overscroll-behavior:contain}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre{white-space:pre}.whitespace-pre-wrap{white-space:pre-wrap}.break-words{overflow-wrap:break-word}.break-all{word-break:break-all}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:1rem}.rounded-\\[1px\\]{border-radius:1px}.rounded-\\[var\\(--radius\\)\\]{border-radius:var(--radius)}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-xl{border-radius:.75rem}.rounded-t-\\[var\\(--radius\\)\\]{border-top-left-radius:var(--radius);border-top-right-radius:var(--radius)}.rounded-br-sm{border-bottom-right-radius:calc(var(--radius) - 4px)}.border{border-width:1px}.border-0{border-width:0px}.border-2{border-width:2px}.border-b{border-bottom-width:1px}.border-b-2{border-bottom-width:2px}.border-r-2{border-right-width:2px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-border{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-fault\\/20{border-color:color-mix(in srgb,var(--oh-fault) 20%,transparent)}.border-fault\\/30{border-color:color-mix(in srgb,var(--oh-fault) 30%,transparent)}.border-fault\\/40{border-color:color-mix(in srgb,var(--oh-fault) 40%,transparent)}.border-ha-border{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-ha-border\\/60{border-color:color-mix(in srgb,var(--ha-card-border) 60%,transparent)}.border-ha-border\\/80{border-color:color-mix(in srgb,var(--ha-card-border) 80%,transparent)}.border-ha-divider{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-divider) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-ha-divider\\/60{border-color:color-mix(in srgb,var(--ha-divider) 60%,transparent)}.border-ha-muted\\/50{border-color:color-mix(in srgb,var(--ha-text-secondary) 50%,transparent)}.border-ha-primary{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-info{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--oh-info) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-info\\/30{border-color:color-mix(in srgb,var(--oh-info) 30%,transparent)}.border-info\\/40{border-color:color-mix(in srgb,var(--oh-info) 40%,transparent)}.border-ok{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--oh-ok) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-ok\\/20{border-color:color-mix(in srgb,var(--oh-ok) 20%,transparent)}.border-ok\\/30{border-color:color-mix(in srgb,var(--oh-ok) 30%,transparent)}.border-transparent{border-color:transparent}.border-warn{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--oh-warn) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-warn\\/20{border-color:color-mix(in srgb,var(--oh-warn) 20%,transparent)}.border-warn\\/30{border-color:color-mix(in srgb,var(--oh-warn) 30%,transparent)}.border-warn\\/40{border-color:color-mix(in srgb,var(--oh-warn) 40%,transparent)}.bg-\\[\\#070a11\\]{--tw-bg-opacity: 1;background-color:rgb(7 10 17 / var(--tw-bg-opacity, 1))}.bg-black\\/80{background-color:#000c}.bg-card{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-current{background-color:currentColor}.bg-destructive,.bg-fault{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-fault) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-fault\\/10{background-color:color-mix(in srgb,var(--oh-fault) 10%,transparent)}.bg-fault\\/20{background-color:color-mix(in srgb,var(--oh-fault) 20%,transparent)}.bg-ha-bg{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-bg) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-border{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-card{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-card-subtle{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-subtle) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-card-subtle\\/40{background-color:color-mix(in srgb,var(--ha-card-subtle) 40%,transparent)}.bg-ha-card-subtle\\/60{background-color:color-mix(in srgb,var(--ha-card-subtle) 60%,transparent)}.bg-ha-card\\/60{background-color:color-mix(in srgb,var(--ha-card) 60%,transparent)}.bg-ha-divider{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-divider) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-muted{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-primary{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-primary\\/10{background-color:color-mix(in srgb,var(--ha-primary) 10%,transparent)}.bg-info{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-info) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-info\\/10{background-color:color-mix(in srgb,var(--oh-info) 10%,transparent)}.bg-info\\/15{background-color:color-mix(in srgb,var(--oh-info) 15%,transparent)}.bg-info\\/20{background-color:color-mix(in srgb,var(--oh-info) 20%,transparent)}.bg-info\\/5{background-color:color-mix(in srgb,var(--oh-info) 5%,transparent)}.bg-ok{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-ok) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ok\\/10{background-color:color-mix(in srgb,var(--oh-ok) 10%,transparent)}.bg-primary{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-secondary{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-subtle) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-transparent{background-color:transparent}.bg-warn{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-warn) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-warn\\/10{background-color:color-mix(in srgb,var(--oh-warn) 10%,transparent)}.bg-warn\\/15{background-color:color-mix(in srgb,var(--oh-warn) 15%,transparent)}.bg-warn\\/20{background-color:color-mix(in srgb,var(--oh-warn) 20%,transparent)}.bg-white{--tw-bg-opacity: 1;background-color:rgb(255 255 255 / var(--tw-bg-opacity, 1))}.bg-gradient-to-br{background-image:linear-gradient(to bottom right,var(--tw-gradient-stops))}.from-warn\\/10{--tw-gradient-from: color-mix(in srgb, var(--oh-warn) 10% , transparent) var(--tw-gradient-from-position);--tw-gradient-to: rgb(255 255 255 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.via-ha-card{--tw-gradient-to: color-mix(in srgb, var(--ha-card) 0% , transparent) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), color-mix(in srgb, var(--ha-card) 100% , transparent) var(--tw-gradient-via-position), var(--tw-gradient-to)}.to-ha-card{--tw-gradient-to: color-mix(in srgb, var(--ha-card) 100% , transparent) var(--tw-gradient-to-position)}.stroke-\\[3\\]{stroke-width:3}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1{padding:.25rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-2\\.5{padding:.625rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-6{padding-left:1.5rem;padding-right:1.5rem}.px-8{padding-left:2rem;padding-right:2rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-12{padding-top:3rem;padding-bottom:3rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-2\\.5{padding-top:.625rem;padding-bottom:.625rem}.py-20{padding-top:5rem;padding-bottom:5rem}.py-24{padding-top:6rem;padding-bottom:6rem}.py-3{padding-top:.75rem;padding-bottom:.75rem}.py-4{padding-top:1rem;padding-bottom:1rem}.py-6{padding-top:1.5rem;padding-bottom:1.5rem}.py-8{padding-top:2rem;padding-bottom:2rem}.pb-1{padding-bottom:.25rem}.pb-2{padding-bottom:.5rem}.pb-24{padding-bottom:6rem}.pb-3{padding-bottom:.75rem}.pl-1{padding-left:.25rem}.pl-10{padding-left:2.5rem}.pl-3{padding-left:.75rem}.pl-5{padding-left:1.25rem}.pl-7{padding-left:1.75rem}.pr-1{padding-right:.25rem}.pr-2{padding-right:.5rem}.pr-3{padding-right:.75rem}.pr-6{padding-right:1.5rem}.pr-8{padding-right:2rem}.pt-0{padding-top:0}.pt-0\\.5{padding-top:.125rem}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.pt-4{padding-top:1rem}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.font-sans{font-family:var(--oh-font)}.text-\\[11\\.5px\\]{font-size:11.5px}.text-base{font-size:16px;line-height:24px}.text-lg{font-size:20px;line-height:28px}.text-sm{font-size:14px;line-height:20px}.text-xs{font-size:12px;line-height:16px}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.capitalize{text-transform:capitalize}.italic{font-style:italic}.tabular-nums{--tw-numeric-spacing: tabular-nums;font-variant-numeric:var(--tw-ordinal) var(--tw-slashed-zero) var(--tw-numeric-figure) var(--tw-numeric-spacing) var(--tw-numeric-fraction)}.leading-none{line-height:1}.leading-relaxed{line-height:1.625}.leading-tight{line-height:1.25}.tracking-tight{letter-spacing:-.025em}.tracking-wider{letter-spacing:.05em}.tracking-widest{letter-spacing:.1em}.text-card-foreground{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-destructive-foreground{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.text-fault{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-fault) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-fault\\/60{color:color-mix(in srgb,var(--oh-fault) 60%,transparent)}.text-fault\\/80{color:color-mix(in srgb,var(--oh-fault) 80%,transparent)}.text-foreground{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-ha-muted{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-ha-muted\\/50{color:color-mix(in srgb,var(--ha-text-secondary) 50%,transparent)}.text-ha-muted\\/60{color:color-mix(in srgb,var(--ha-text-secondary) 60%,transparent)}.text-ha-muted\\/70{color:color-mix(in srgb,var(--ha-text-secondary) 70%,transparent)}.text-ha-muted\\/80{color:color-mix(in srgb,var(--ha-text-secondary) 80%,transparent)}.text-ha-primary{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-ha-text{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-info{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-info) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-muted-foreground{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-ok{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-ok) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-primary{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-primary-foreground{color:var(--text-primary-color, #ffffff)}.text-secondary-foreground{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-200{--tw-text-opacity: 1;color:rgb(226 232 240 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-transparent{color:transparent}.text-warn{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-warn) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline{text-decoration-line:underline}.underline-offset-2{text-underline-offset:2px}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.accent-\\[var\\(--ha-primary\\)\\]{accent-color:var(--ha-primary)}.opacity-0{opacity:0}.opacity-100{opacity:1}.opacity-25{opacity:.25}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-75{opacity:.75}.opacity-80{opacity:.8}.opacity-90{opacity:.9}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-inner{--tw-shadow: inset 0 2px 4px 0 rgb(0 0 0 / .05);--tw-shadow-colored: inset 0 2px 4px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-lg{--tw-shadow: 0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1);--tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[var\\(--ha-shadow\\)\\]{--tw-shadow-color: var(--ha-shadow);--tw-shadow: var(--tw-shadow-colored)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.ring{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(3px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-0{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(0px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-2{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-ha-card{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-card) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-100{transition-duration:.1s}.duration-150{transition-duration:.15s}.duration-200{transition-duration:.2s}.duration-300{transition-duration:.3s}.ease-in-out{transition-timing-function:cubic-bezier(.4,0,.2,1)}.ease-out{transition-timing-function:cubic-bezier(0,0,.2,1)}@keyframes enter{0%{opacity:var(--tw-enter-opacity, 1);transform:translate3d(var(--tw-enter-translate-x, 0),var(--tw-enter-translate-y, 0),0) scale3d(var(--tw-enter-scale, 1),var(--tw-enter-scale, 1),var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity, 1);transform:translate3d(var(--tw-exit-translate-x, 0),var(--tw-exit-translate-y, 0),0) scale3d(var(--tw-exit-scale, 1),var(--tw-exit-scale, 1),var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))}}.animate-in{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.fade-in{--tw-enter-opacity: 0}.zoom-in-95{--tw-enter-scale: .95}.duration-100{animation-duration:.1s}.duration-150{animation-duration:.15s}.duration-200{animation-duration:.2s}.duration-300{animation-duration:.3s}.ease-in-out{animation-timing-function:cubic-bezier(.4,0,.2,1)}.ease-out{animation-timing-function:cubic-bezier(0,0,.2,1)}.running{animation-play-state:running}.paused{animation-play-state:paused}.\\[column-gap\\:40px\\]{-moz-column-gap:40px;column-gap:40px}.\\[column-width\\:340px\\]{-moz-column-width:340px;column-width:340px}.\\[contain-intrinsic-size\\:auto_15px\\]{contain-intrinsic-size:auto 15px}.\\[contain\\:layout_paint_style\\]{contain:layout paint style}.\\[content-visibility\\:auto\\]{content-visibility:auto}.\\[scrollbar-width\\:none\\]{scrollbar-width:none}:host{display:block;box-sizing:border-box}:host(openhvac-panel){display:flex;flex-direction:column;width:100%;height:100%;height:100dvh;overflow:hidden;box-sizing:border-box}:host(openhvac-card){display:block;width:100%;box-sizing:border-box}:host,:root,.ha-react-app-root,.ha-react-portal-root,.openhvac-scope,#ha-portal-root{--radius: var(--ha-card-border-radius, 12px);--ha-bg: var(--primary-background-color, #fafafa);--ha-card: var(--card-background-color, var(--ha-card-background, #ffffff));--ha-card-subtle: var(--secondary-background-color, #e5e5e5);--ha-card-border: var(--ha-card-border-color, var(--divider-color, rgba(0, 0, 0, .12)));--ha-divider: var(--divider-color, rgba(0, 0, 0, .12));--ha-primary: var(--primary-color, #03a9f4);--ha-brand: #0ea5e9;--ha-text-primary: var(--primary-text-color, #212121);--ha-text-secondary: var(--secondary-text-color, #727272);--ha-header-bg: var(--app-header-background-color, var(--ha-primary));--ha-header-text: var(--app-header-text-color, var(--text-primary-color, #ffffff));--ha-shadow: var(--ha-card-box-shadow, none);--oh-ok: var(--success-color, #43a047);--oh-warn: var(--warning-color, #ffa600);--oh-fault: var(--error-color, #db4437);--oh-info: var(--info-color, #039be5);--ha-success: var(--oh-ok);--ha-warning: var(--oh-warn);--ha-error: var(--oh-fault);font-size:14px;line-height:1.5;--oh-font: Roboto, "Noto", -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Arial, sans-serif;font-family:var(--oh-font);color:var(--ha-text-primary);background-color:var(--ha-bg);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.ha-react-app-root{width:100%;min-height:100%;box-sizing:border-box}:host(openhvac-panel) .ha-react-app-root{height:100%;display:flex;flex-direction:column;overflow:hidden}*,*:before,*:after{box-sizing:border-box}:host,.ha-react-app-root,main{scrollbar-width:thin;scrollbar-color:var(--ha-divider) transparent}.font-terminal{font-family:ui-monospace,SFMono-Regular,SF Mono,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:"liga" 0,"calt" 0;letter-spacing:-.01em}::-webkit-scrollbar{width:8px;height:8px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:var(--ha-divider);border-radius:4px}::-webkit-scrollbar-thumb:hover{background:var(--ha-text-secondary)}.prose-ha{color:var(--ha-text-primary);line-height:1.6}.prose-ha h1{font-size:.95rem;font-weight:700;color:var(--ha-text-primary);margin-bottom:.5rem}.prose-ha h2{font-size:.85rem;font-weight:700;color:var(--ha-primary);margin-top:.75rem;margin-bottom:.35rem}.prose-ha h3{font-size:.8rem;font-weight:600;color:var(--ha-text-primary);margin-top:.5rem;margin-bottom:.25rem}.prose-ha p{margin-bottom:.5rem;color:var(--ha-text-secondary);font-size:.75rem}.prose-ha ul{list-style-type:disc;padding-left:1.25rem;margin-bottom:.5rem;display:flex;flex-direction:column;gap:.25rem}.prose-ha li{font-size:.75rem;color:var(--ha-text-secondary)}.prose-ha code{padding:.15rem .35rem;border-radius:.25rem;background:var(--ha-card-subtle);color:var(--oh-warn);font-family:monospace;font-size:.75rem}.prose-ha pre{padding:.75rem;border-radius:.5rem;background:var(--ha-card-subtle);border:1px solid var(--ha-card-border);overflow-x:auto;margin:.5rem 0;font-family:monospace;font-size:.75rem}.prose-ha a{color:var(--ha-primary);text-decoration:underline}.prose-ha strong{color:var(--ha-text-primary);font-weight:600}[data-device-offline=true] button:not(.allow-offline),[data-device-offline=true] [role=button]:not(.allow-offline),[data-device-offline=true] input,[data-device-offline=true] select{pointer-events:none;opacity:.5}@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.01ms!important;transition-duration:.01ms!important}}@keyframes presence-ring{0%{box-shadow:0 0 color-mix(in srgb,currentColor 55%,transparent)}70%{box-shadow:0 0 0 7px transparent}to{box-shadow:0 0 0 0 transparent}}.presence-dot[data-pulse=slow]{animation:presence-ring 2.4s ease-out infinite}.presence-dot[data-pulse=fast]{animation:presence-ring 1s ease-out infinite}[data-resizing=true]{box-shadow:none!important;-webkit-user-select:none;-moz-user-select:none;user-select:none}[data-resizing=true] *:not([data-edge]){pointer-events:none;transition:none!important}.placeholder\\:text-ha-muted::-moz-placeholder{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.placeholder\\:text-ha-muted::placeholder{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.placeholder\\:text-ha-muted\\/60::-moz-placeholder{color:color-mix(in srgb,var(--ha-text-secondary) 60%,transparent)}.placeholder\\:text-ha-muted\\/60::placeholder{color:color-mix(in srgb,var(--ha-text-secondary) 60%,transparent)}.hover\\:border-ha-border\\/80:hover{border-color:color-mix(in srgb,var(--ha-card-border) 80%,transparent)}.hover\\:border-ha-border\\/90:hover{border-color:color-mix(in srgb,var(--ha-card-border) 90%,transparent)}.hover\\:border-ha-primary:hover{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.hover\\:border-ha-primary\\/60:hover{border-color:color-mix(in srgb,var(--ha-primary) 60%,transparent)}.hover\\:bg-\\[color-mix\\(in_srgb\\,currentColor_12\\%\\,transparent\\)\\]:hover{background-color:color-mix(in srgb,currentColor 12%,transparent)}.hover\\:bg-destructive\\/80:hover{background-color:color-mix(in srgb,var(--oh-fault) 80%,transparent)}.hover\\:bg-destructive\\/90:hover{background-color:color-mix(in srgb,var(--oh-fault) 90%,transparent)}.hover\\:bg-fault\\/30:hover{background-color:color-mix(in srgb,var(--oh-fault) 30%,transparent)}.hover\\:bg-fault\\/90:hover{background-color:color-mix(in srgb,var(--oh-fault) 90%,transparent)}.hover\\:bg-ha-border:hover{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.hover\\:bg-ha-border\\/60:hover{background-color:color-mix(in srgb,var(--ha-card-border) 60%,transparent)}.hover\\:bg-ha-card-subtle:hover{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-subtle) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.hover\\:bg-ha-card-subtle\\/40:hover{background-color:color-mix(in srgb,var(--ha-card-subtle) 40%,transparent)}.hover\\:bg-ha-card-subtle\\/50:hover{background-color:color-mix(in srgb,var(--ha-card-subtle) 50%,transparent)}.hover\\:bg-info\\/90:hover{background-color:color-mix(in srgb,var(--oh-info) 90%,transparent)}.hover\\:bg-ok:hover{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-ok) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.hover\\:bg-primary\\/80:hover{background-color:color-mix(in srgb,var(--ha-primary) 80%,transparent)}.hover\\:bg-primary\\/90:hover{background-color:color-mix(in srgb,var(--ha-primary) 90%,transparent)}.hover\\:bg-secondary\\/80:hover{background-color:color-mix(in srgb,var(--ha-card-subtle) 80%,transparent)}.hover\\:bg-warn\\/90:hover{background-color:color-mix(in srgb,var(--oh-warn) 90%,transparent)}.hover\\:text-fault:hover{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-fault) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.hover\\:text-ha-text:hover{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.hover\\:text-info:hover{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-info) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:opacity-90:hover{opacity:.9}.focus\\:border-ha-primary:focus{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-1:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-ha-primary:focus{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus\\:ring-ha-primary\\/30:focus{--tw-ring-color: color-mix(in srgb, var(--ha-primary) 30% , transparent)}.focus\\:ring-info:focus{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--oh-info) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus\\:ring-ring:focus{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-1:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-2:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ha-primary:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus-visible\\:ring-offset-1:focus-visible{--tw-ring-offset-width: 1px}.focus-visible\\:ring-offset-ha-card:focus-visible{--tw-ring-offset-color: color-mix(in srgb, var(--ha-card) 100% , transparent)}.active\\:bg-fault\\/40:active{background-color:color-mix(in srgb,var(--oh-fault) 40%,transparent)}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-default:disabled{cursor:default}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-40:disabled{opacity:.4}.disabled\\:opacity-50:disabled{opacity:.5}.disabled\\:opacity-60:disabled{opacity:.6}.disabled\\:hover\\:border-ha-border:hover:disabled{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.disabled\\:hover\\:bg-transparent:hover:disabled{background-color:transparent}@media(min-width:640px){.sm\\:right-4{right:1rem}.sm\\:top-4{top:1rem}.sm\\:mt-0{margin-top:0}.sm\\:line-clamp-none{overflow:visible;display:block;-webkit-box-orient:horizontal;-webkit-line-clamp:none}.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:h-10{height:2.5rem}.sm\\:h-8{height:2rem}.sm\\:h-\\[94vh\\]{height:94vh}.sm\\:max-h-\\[56vh\\]{max-height:56vh}.sm\\:max-h-\\[calc\\(100dvh-3rem\\)\\]{max-height:calc(100dvh - 3rem)}.sm\\:max-h-\\[calc\\(100vh-3rem\\)\\]{max-height:calc(100vh - 3rem)}.sm\\:min-h-\\[360px\\]{min-height:360px}.sm\\:w-10{width:2.5rem}.sm\\:min-w-\\[200px\\]{min-width:200px}.sm\\:max-w-\\[96vw\\]{max-width:96vw}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:gap-1\\.5{gap:.375rem}.sm\\:gap-2{gap:.5rem}.sm\\:gap-3{gap:.75rem}.sm\\:gap-4{gap:1rem}.sm\\:space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:self-center{align-self:center}.sm\\:rounded-xl{border-radius:.75rem}.sm\\:p-3{padding:.75rem}.sm\\:p-4{padding:1rem}.sm\\:p-5{padding:1.25rem}.sm\\:p-6{padding:1.5rem}.sm\\:p-\\[18px\\]{padding:18px}.sm\\:px-2\\.5{padding-left:.625rem;padding-right:.625rem}.sm\\:px-4{padding-left:1rem;padding-right:1rem}.sm\\:py-16{padding-top:4rem;padding-bottom:4rem}.sm\\:py-3\\.5{padding-top:.875rem;padding-bottom:.875rem}.sm\\:pb-4{padding-bottom:1rem}.sm\\:pr-4{padding-right:1rem}.sm\\:pt-3{padding-top:.75rem}.sm\\:text-left{text-align:left}.sm\\:text-\\[12px\\]{font-size:12px}.sm\\:text-base{font-size:16px;line-height:24px}.sm\\:text-sm{font-size:14px;line-height:20px}.sm\\:text-xs{font-size:12px;line-height:16px}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:p-6{padding:1.5rem}}@media(min-width:1024px){.lg\\:inline{display:inline}}.\\[\\&\\:\\:-webkit-scrollbar\\]\\:hidden::-webkit-scrollbar{display:none}', hl = Pn({
  component: dl,
  styles: ul,
  onHassChange: (e) => N.getState().setHass(e)
});
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", hl);
} catch {
}
export {
  Tn as HassErrorBoundary,
  hl as OpenHVACPanel,
  na as PortalContext,
  $n as PortalProvider,
  Dn as adoptStylesheet,
  Rn as createAdoptedStylesheet,
  Pn as createHassElement,
  Vn as usePortalContainer
};
