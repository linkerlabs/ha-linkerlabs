var M, sr, ae, ot, Ie, ir, je, lr, _t, st, cr, Ze = Symbol.for("pv"), qe = {}, We = [], xa = /^m(i|n|o|s|text|space)$/, Qe = Array.isArray, Ye = We.slice, ne = Object.assign;
function ce(e) {
  e && e.parentNode && e.remove();
}
function ee(e, t, r) {
  var n, o, s, i = {}, l = arguments.length;
  for (s in t) s == "key" ? n = t[s] : s == "ref" && typeof e != "function" ? o = t[s] : i[s] = t[s];
  return l > 2 && (i.children = l > 3 ? Ye.call(arguments, 2) : r), de(e, i, n, o, null);
}
function va(e, t, r) {
  var n, o, s, i = ne({}, e.props), l = arguments.length;
  for (s in t) s == "key" ? n = t[s] : s == "ref" && typeof e.type != "function" ? o = t[s] : i[s] = t[s];
  return l > 2 && (i.children = l > 3 ? Ye.call(arguments, 2) : r), de(e.type, i, n !== void 0 ? n : e.key, o !== void 0 ? o : e.ref, null);
}
function de(e, t, r, n, o) {
  var s = { type: e, props: t, key: r, ref: n, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: Ze, __v: o || ++sr, __i: -1, __u: 0 };
  return !o && M.vnode && M.vnode(s), s;
}
function ya() {
  return { current: null };
}
function R(e) {
  return e.children;
}
function Y(e, t) {
  this.props = e, this.context = t, this.__g = 0;
}
function oe(e, t) {
  if (t == null) return e.__ && oe(e.__, e.__i + 1);
  for (var r; t < e.__k.length; t++) if ((r = e.__k[t]) && r.__e) return r.__e;
  return typeof e.type != "function" || e.props.__P ? null : oe(e);
}
function wa(e) {
  var t, r = e.__v, n = r.__e, o = [], s = [], i = e.__P;
  i && ((t = ne({ constructor: Ze }, r)).__v = r.__v + 1, M.vnode && M.vnode(t), xt(i, t, r, e.__n, i.namespaceURI, 32 & r.__u ? [n] : null, o, n || oe(r), 32 & r.__u, s), t.__v = r.__v, t.__.__k[t.__i] = t, fr(o, t, s), r.__ = r.__e = null, t.__e != n && dr(t));
}
function dr(e) {
  if ((e = e.__) && e.__c && !e.props.__P) return e.__e = null, e.__k.some(function(t) {
    return t && (e.__e = t.__e);
  }), dr(e);
}
function it(e) {
  (8 & e.__g || (e.__g |= 8, ae.push(e), Ie++)) && ot == M.debounceRendering || ((ot = M.debounceRendering) || queueMicrotask)(mr);
}
function mr() {
  try {
    for (var e, t = 1; ae.length; ) ae.length > t && ae.sort(ir), e = ae.shift(), t = ae.length, 8 & e.__g && wa(e);
  } finally {
    (Ie = ae.length) && (ot || queueMicrotask)(mr);
  }
}
function ur(e, t, r, n, o, s, i, l, c, d, m) {
  var h, p, u, f, g, _, w = n.__k || We, v = t.length;
  for (c = ka(r, t, w, c, v), h = 0; h < v; h++) (u = r.__k[h]) != null && (p = ~u.__i && w[u.__i] || qe, u.__i = h, _ = xt(e, u, p, o, s, i, l, c, d, m), f = u.__e, (p.ref != u.ref || 8 & p.__u) && (p.ref && vt(p.ref, null, u, p), u.ref && m.push(u.ref, u.__c || f, u)), g = g || f, 4 & u.__u ? (c = hr(u, c, e, !p.__v), p.__e && (p.__e = null)) : typeof u.type == "function" && _ !== void 0 ? c = _ : f && (c = f.nextSibling), u.__u &= -21);
  return r.__e = g, c;
}
function ka(e, t, r, n, o) {
  var s, i, l, c, d, m, h, p, u, f = r.length, g = f, _ = 0, w = 0, v = e.__k = Array(o);
  for (s = 0; s < o; s++) (i = t[s]) != null && typeof i != "boolean" && typeof i != "function" ? (typeof i != "object" || i.constructor === String ? i = v[s] = de(null, i) : Qe(i) ? i = v[s] = de(R, { children: i }) : i.constructor === Ze && i.__b ? i = v[s] = de(i.type, i.props, i.key, i.ref, i.__v) : v[s] = i, c = s + _, i.__ = e, i.__b = e.__b + 1, l = null, ~(d = i.__i = Na(i, r, c, g)) && (g--, (l = r[d]) && (l.__u |= 2)), l && l.__v ? (i.__u |= 16, d == c - 1 ? _-- : d == c + 1 ? _++ : d != c && (d > c ? _-- : _++, w = 1)) : (~d || (o > f ? _-- : o < f && _++), typeof i.type != "function" && (i.__u |= 4))) : v[s] = null;
  if (w) {
    for (m = [], h = [], s = 0; s < o; s++) if ((i = v[s]) && 16 & i.__u) {
      for (_ = 0, p = m.length; _ < p; ) m[u = _ + p >> 1] < i.__i ? _ = u + 1 : p = u;
      m[_] = i.__i, h[s] = _ + 1;
    }
    for (_ = m.length; s--; ) h[s] && (h[s] == _ ? _-- : v[s].__u |= 4);
  }
  if (g) for (s = 0; s < f; s++) !(l = r[s]) || 2 & l.__u || (l.__e == n && (n = oe(l)), yt(l, l));
  return n;
}
function hr(e, t, r, n) {
  var o, s, i, l;
  if (typeof e.type == "function") {
    if (e.props.__P) return t;
    if (o = e.__k) for (s = 0; s < o.length; s++) o[s] && (o[s].__ = e, t = hr(o[s], t, r, !1));
    return t;
  }
  for (t && !t.parentNode && (t = oe(e)) && !t.parentNode && (t = null), i = e.__e, l = t; l && l.nodeType == 8; ) l = l.nextSibling;
  for (i != l && (!n && r.moveBefore && i.parentNode ? r.moveBefore(i, t) : r.insertBefore(i, t || null)), t = i; (t = t && t.nextSibling) && t.nodeType == 8 && !t.data.startsWith("$s"); ) ;
  return t;
}
function me(e, t) {
  return t = t || [], e != null && typeof e != "boolean" && (Qe(e) ? e.some(function(r) {
    me(r, t);
  }) : t.push(e)), t;
}
function Na(e, t, r, n) {
  var o, s = e.key, i = e.type, l = t[r], c = l && !(2 & l.__u);
  if (l === null && s == null || c && s == l.key && i == l.type) return r;
  if (n > (c ? 1 : 0)) {
    for (o = r - 1; o >= 0; o--) if ((l = t[o]) && !(2 & l.__u) && s == l.key && i == l.type) return o;
    for (o = r + 1; o < t.length; o++) if ((l = t[o]) && !(2 & l.__u) && s == l.key && i == l.type) return o;
  }
  return -1;
}
function zt(e, t, r) {
  r == null && (r = ""), t[0] == "-" ? e.setProperty(t, r) : e[t] = r;
}
function Be(e, t, r, n, o) {
  var s, i;
  if (t == "style") if (typeof r == "string") e.style.cssText = r;
  else {
    if (typeof n == "string" && (e.style.cssText = n = ""), n) for (t in n) r && t in r || zt(e.style, t);
    if (r) for (t in r) n && r[t] == n[t] || zt(e.style, t, r[t]);
  }
  else if (t[0] == "o" && t[1] == "n") typeof r != "function" && (r = null), typeof n != "function" && (n = null), (e.__e || (e.__e = {}))[t] = r, r && n || (i = st[t] || (st[t] = Ca(t)), (e.__a || (e.__a = {}))[t] = _t, s = t != (t = t.replace(lr, "$1")), (t = t.slice(2))[0] < "a" && (t = t.toLowerCase()), r ? e.addEventListener(t, i, s) : e.removeEventListener(t, i, s));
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
function Ca(e) {
  return function(t) {
    var r = this.__e;
    if (r) {
      if (r = r[e], t[je] == null) t[je] = _t++;
      else if (t[je] < this.__a[e]) return;
      return r(M.event ? M.event(t) : t);
    }
  };
}
function xt(e, t, r, n, o, s, i, l, c, d) {
  var m, h, p, u, f, g, _, w, v, b, N, y, P, C, L, H, S, V, $ = t.type;
  if (t.constructor !== Ze) return null;
  128 & r.__u && (c = 32 & r.__u, m = r.__c.__z) && (t.__u |= c, h = s = [], m.nodeType == 8 ? l = Oe(m, s) : s.push(m), l = s[0] || l), (m = M.__b) && m(t);
  e: if (typeof $ == "function") {
    p = i.length;
    try {
      if (w = t.props, v = (m = $.prototype) && m.render, b = (m = $.contextType) && n[m.__c], N = m ? b ? b.props.value : m.__ : n, (u = r.__c) ? (t.__c = u, 2 & u.__g && (u.__g |= 1)) : (v ? t.__c = u = new $(w, N) : (t.__c = u = new Y(w, N), u.constructor = $, u.render = $a), b && b.sub(u), u.state || (u.state = {}), u.__n = n, u.__g |= 8, u.__h = [], u.__k = []), v && (u.__s || (u.__s = u.state), $.getDerivedStateFromProps && (u.__s == u.state && (u.__s = ne({}, u.__s)), ne(u.__s, $.getDerivedStateFromProps(w, u.__s)))), f = u.props, g = u.state, u.__v = t, r.__c) {
        if (w !== f && v && !$.getDerivedStateFromProps && u.componentWillReceiveProps && u.componentWillReceiveProps(w, N), t.__v == r.__v && !(8 & u.__g) || !(4 & u.__g) && u.shouldComponentUpdate && u.shouldComponentUpdate(w, u.__s, N) === !1) {
          t.__v != r.__v && (u.props = w, u.state = u.__s, u.__g &= -9), t.__e = r.__e, t.__k = r.__k, t.__k.some(function(A) {
            A && (A.__ = t);
          }), We.push.apply(u.__h, u.__k), u.__k = [], u.__h.length && i.push(u), l = oe(r);
          break e;
        }
        u.componentWillUpdate && u.componentWillUpdate(w, u.__s, N), v && u.componentDidUpdate && u.__h.push(function() {
          u.componentDidUpdate(f, g, _);
        });
      } else v && !$.getDerivedStateFromProps && u.componentWillMount && u.componentWillMount(), v && u.componentDidMount && u.__h.push(u.componentDidMount);
      u.context = N, u.props = w, u.__P = e, u.__g &= -5, y = M.__r, P = v ? 25 : 0;
      do
        u.__g &= -9, y && y(t), m = u.render(u.props, u.state = u.__s, u.context);
      while (8 & u.__g && ++P < 25);
      v && (We.push.apply(u.__h, u.__k), u.__k = []), u.state = u.__s, u.getChildContext && (n = ne({}, n, u.getChildContext())), v && r.__c && u.getSnapshotBeforeUpdate && (_ = u.getSnapshotBeforeUpdate(f, g)), C = m && m.type === R && m.key == null ? m.props.children : m, w.__P && (m = l, o = (e = w.__P).namespaceURI, c = s = null, r.props && r.props.__P != e && (r.__k.some(function(A) {
        A && yt(A, A);
      }), r.__k = null), l = r.__k ? oe(r, 0) : null), l = ur(e, Qe(C) ? C : [C], t, r, n, o, s, i, l, c, d), w.__P && (t.__e = null, l = m), t.__u &= -161, h && h.some(ce), u.__h.length && i.push(u), 1 & u.__g && (u.__g &= -4);
    } catch (A) {
      if (i.length = p, t.__v = null, c || s) if (A && A.then) {
        if (t.__u |= 128 | c, s) {
          for (~(S = s.indexOf(l || void 0)) || (S = s.length); (V = s[S - 1]) && V.nodeType == 8; ) S--;
          for (; S < s.length; S++) if (V = s[S]) if (s[S] = null, L) {
            if (V == H) break;
          } else {
            if (V.nodeType != 8) break;
            V.data.startsWith("$s") && (H = Oe(L = V));
          }
        }
        if (!L) {
          for (; l && l.nodeType == 8 && l.nextSibling; ) l = l.nextSibling;
          L = l;
        }
        (m = Oe(L = t.__c.__z || (t.__c.__z = L))) ? (t.__e = L, l = m) : t.__e = l, l = l && l.nextSibling;
      } else s && s.some(ce);
      else t.__e = r.__e;
      t.__k || (t.__k = r.__k || []), A && A.then || pr(t), M.__e(A, t, r);
    }
  } else l = t.__e = Sa(r.__e, t, r, n, o, s, i, c, d, e);
  return (m = M.diffed) && m(t), l;
}
function Oe(e, t) {
  if (e && e.nodeType == 8 && e.data.startsWith("$s")) for (var r = 1; e = e.nextSibling; ) {
    if (e.nodeType == 8) {
      if (e.data.startsWith("$s")) r++;
      else if (e.data.startsWith("/$s") && !--r) return e;
    }
    t && t.push(e);
  }
}
function pr(e) {
  e && (e.__c && (e.__c.__g |= 4), e.__k && e.__k.some(pr));
}
function fr(e, t, r) {
  for (var n = 0; n < r.length; ) vt(r[n++], r[n++], r[n++]);
  M.__c && M.__c(t, e), e.some(function(o) {
    try {
      e = o.__h, o.__h = [], e.some(function(s) {
        s.call(o);
      });
    } catch (s) {
      M.__e(s, o.__v);
    }
  });
}
function Sa(e, t, r, n, o, s, i, l, c, d) {
  var m, h, p, u, f, g, _, w, v = r.props || qe, b = t.props, N = t.type;
  if (N == "svg" ? o = "http://www.w3.org/2000/svg" : N == "math" ? o = "http://www.w3.org/1998/Math/MathML" : o || (o = "http://www.w3.org/1999/xhtml"), s) {
    for (m = 0; m < s.length; m++) if ((f = s[m]) && (N ? f.localName == N : f.nodeType == 3)) {
      e = f, s[m] = null;
      break;
    }
  }
  if (!e) {
    if (w = d.ownerDocument || document, !N) return w.createTextNode(b);
    e = w.createElementNS(o, N, b.is ? b : d), l && (M.__m && M.__m(t, s), l = !1), s = null;
  }
  if (N) {
    if (d = N == "template" && e.content || e, s = N == "textarea" && b.defaultValue != null ? null : s && Ye.call(d.childNodes), !l && s) for (v = {}, m = 0; m < e.attributes.length; m++) v[(f = e.attributes[m]).name] = f.value;
    for (m in v) f = v[m], m == "dangerouslySetInnerHTML" ? p = f : m == "children" || m in b || m == "value" && "defaultValue" in b || m == "checked" && "defaultChecked" in b || Be(e, m, null, f, o);
    for (m in b) f = b[m], m == "children" ? u = f : m == "dangerouslySetInnerHTML" ? h = f : m == "value" ? g = f : m == "checked" ? _ = f : l && typeof f != "function" || v[m] === f || Be(e, m, f, v[m], o);
    h ? (l || p && (h.__html == p.__html || h.__html == e.innerHTML) || (e.innerHTML = h.__html), t.__k = []) : (p && (e.textContent = ""), (N == "foreignObject" || o == "http://www.w3.org/1998/Math/MathML" && xa.test(N)) && (o = "http://www.w3.org/1999/xhtml"), ur(d, Qe(u) ? u : [u], t, r, n, o, s, i, s ? s[0] : r.__k && oe(r, 0), l, c), s && s.some(ce)), l && N != "textarea" || (m = "value", N == "progress" && g == null ? e.removeAttribute(m) : g == null || g === e[m] && (N != "progress" || g) || Be(e, m, g, v[m], o), m = "checked", _ != null && _ != e[m] && Be(e, m, _, v[m], o));
  } else v === b || l && e.data == b || (e.data = b);
  return e;
}
function vt(e, t, r, n) {
  try {
    typeof e == "function" ? t ? t.__x = e(t) || 1 : n && (n = n.__c || n.__e) && (t = n.__x) && (n.__x = null, typeof t == "function" ? t() : e(null)) : e.current = t;
  } catch (o) {
    M.__e(o, r);
  }
}
function yt(e, t, r) {
  var n, o, s, i;
  if (M.unmount && M.unmount(e), !(n = e.ref) || n.current && n.current != e.__e || vt(n, null, t, e), n = e.__c) {
    if (n.componentWillUnmount) try {
      n.componentWillUnmount();
    } catch (l) {
      M.__e(l, t);
    }
    n.__P = n.__n = null;
  }
  if (n = e.__k) for (i = 0; i < n.length; i++) n[i] && yt(n[i], t, typeof e.type != "function" || r && !e.props.__P);
  !r && (n = e.__c) && (n = n.__z) && (o = Oe(n, s = [])) && (n == e.__e && s.some(ce), ce(o), ce(n)), r || ce(e.__e), e.__e = e.__c = e.__ = null;
}
function $a(e, t, r) {
  return this.constructor(e, r);
}
function wt(e, t) {
  var r, n, o, s;
  M.__ && M.__(e, t), t.nodeType == 9 && (t = t.documentElement), n = (r = e && 32 & e.__u) ? null : t.__k, t.__k = de(R, { children: [e] }), o = [], s = [], xt(t, t.__k, n || qe, qe, t.namespaceURI, n ? null : t.firstChild ? Ye.call(t.childNodes) : null, o, n ? n.__e : t.firstChild, r, s), fr(o, t.__k, s), t.__k.props.children = null;
}
function Aa(e, t) {
  e && typeof e == "object" && (e.__u |= 32), wt(e, t);
}
function Xe(e) {
  function t(r) {
    var n, o;
    return this.getChildContext || (n = /* @__PURE__ */ new Set(), (o = {})[t.__c] = this, this.getChildContext = function() {
      return o;
    }, this.shouldComponentUpdate = function(s) {
      this.props.value != s.value && n.forEach(function(i) {
        i.__g |= 4, it(i);
      });
    }, this.sub = function(s) {
      n.add(s);
      var i = s.componentWillUnmount;
      s.componentWillUnmount = function() {
        n.delete(s), i && i.call(s);
      };
    }), r.children;
  }
  return t.__c = "__cC" + cr++, t.__ = e, t.Provider = (t.Consumer = function(r, n) {
    return r.children(n);
  }).contextType = t, t;
}
function Ma(e) {
  return e.children;
}
function Fa(e, t) {
  return de(Ma, { __P: t, children: e });
}
M = { __e: function(e, t, r, n) {
  for (var o, s, i; t = t.__; ) if ((o = t.__c) && !(1 & o.__g)) {
    o.__g |= 4;
    try {
      if ((i = (s = o.constructor) && s.getDerivedStateFromError) && o.setState(s.getDerivedStateFromError(e)), o.componentDidCatch && (o.componentDidCatch(e, n || {}), i = 1), i && 8 & o.__g) return void (o.__g |= 2);
    } catch (l) {
      e = l;
    }
  }
  throw Ie = 0, e;
} }, sr = 0, Y.prototype.setState = function(e, t) {
  var r = this.__s;
  r && r != this.state || (r = this.__s = ne({}, this.state)), typeof e == "function" && (e = e(ne({}, r), this.props)), e && (ne(r, e), this.__v && (t && this.__k.push(t), it(this)));
}, Y.prototype.forceUpdate = function(e) {
  this.__v && (this.__g |= 4, e && this.__h.push(e), it(this));
}, Y.prototype.render = R, ae = [], Ie = 0, ir = function(e, t) {
  return e.__v.__b - t.__v.__b;
}, je = Symbol(), lr = /(PointerCapture)$|Capture$/i, _t = 0, st = {}, cr = 0;
var La = Symbol.for("pv"), Va = 0;
function a(e, t, r, n, o, s) {
  t || (t = {});
  var i, l, c = t;
  if ("ref" in c && typeof e != "function") for (l in c = {}, t) l == "ref" ? i = t[l] : c[l] = t[l];
  var d = { type: e, props: c, key: r, ref: i, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: La, __v: --Va, __i: -1, __u: 0 };
  return M.vnode && M.vnode(d), d;
}
var se, O, at, Pt, lt = Object.is, xe = 0, br = [], ct = [], j = M, Ht = j.__b, Rt = j.__r, Bt = j.diffed, Et = j.__c, jt = j.unmount, Ot = j.__;
function ke(e, t) {
  j.__h && j.__h(O, e, xe || t), xe = 0;
  var r = O.__H || (O.__H = { __: [], __h: [] });
  return e >= r.__.length && r.__.push({}), r.__[e];
}
function E(e) {
  return xe = 1, kt(vr, e);
}
function kt(e, t, r) {
  var n = ke(se++, 2);
  if (n.t = e, !n.__c && (n.__ = [r ? r(t) : vr(void 0, t), function(s) {
    var i = (n.__N || n.__)[0], l = n.t(i, s);
    lt(i, l) || (n.__N = [l, n.__[1]], n.__c.setState({}));
  }], n.__c = O, !O.__f)) {
    O.__f = !0;
    var o = O.shouldComponentUpdate;
    O.shouldComponentUpdate = function(s, i, l) {
      var c = this.__H;
      if (!c) return !0;
      var d = !1, m = this.props != s;
      if (c.__.some(function(p) {
        p.__N && (d = !0, lt(p.__[0], p.__N[0]) || (m = !0));
      }), o) {
        var h = o.call(this, s, i, l);
        return d ? h || m : h;
      }
      return !d || m;
    };
  }
  return n.__;
}
function G(e, t) {
  var r = ke(se++, 3);
  !j.__s && Nt(r.__H, t) && (r.__P = !0, r.__ = e, r.u = t, O.__H.__h.push(r));
}
function Fe(e, t) {
  var r = ke(se++, 4);
  !j.__s && Nt(r.__H, t) && (r.__P = !1, r.__ = e, r.u = t, O.__h.push(r));
}
function he(e) {
  return xe = 5, X(function() {
    return { current: e };
  }, []);
}
function gr(e, t, r) {
  xe = 6, Fe(function() {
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
  var r = ke(se++, 7);
  return Nt(r.__H, t) && (r.__ = e(), r.__H = t), r.__;
}
function ge(e, t) {
  return xe = 8, X(function() {
    return e;
  }, t);
}
function te(e) {
  var t = O.context[e.__c], r = ke(se++, 9);
  return r.c = e, t ? (r.__ == null && (r.__ = !0, t.sub(O)), t.props.value) : e.__;
}
function _r(e, t) {
  j.useDebugValue && j.useDebugValue(t ? t(e) : e);
}
function xr() {
  var e = ke(se++, 11);
  if (!e.__) {
    for (var t = O.__v; !t.__m && t.__; ) t = t.__;
    var r = t.__m || (t.__m = [0, 0]);
    e.__ = "P" + r[0] + "-" + r[1]++;
  }
  return e.__;
}
function Da() {
  var e;
  do {
    for (; e = ct.shift(); ) try {
      $e(e);
    } catch (r) {
      j.__e(r, { __: (e = e.__P) && e.__v });
    }
    for (; e = br.shift(); ) {
      var t = e.__H;
      if (e.__P && t) try {
        t.__h.some($e), t.__h.some(dt), t.__h = [];
      } catch (r) {
        t.__h = [], j.__e(r, e.__v);
      }
    }
  } while (ct.length);
}
j.__b = function(e) {
  O = null, Ht && Ht(e);
}, j.__ = function(e, t) {
  e && t.__k && t.__k.__m && (e.__m = t.__k.__m), Ot && Ot(e, t);
}, j.__r = function(e) {
  Rt && Rt(e), se = 0;
  var t = (O = e.__c).__H;
  t && (at == O ? O.__h = [] : (t.__h.some($e), t.__h.some(dt), se = 0), t.__h = [], t.__.some(function(r) {
    r.__N && (r.__ = r.__N), r.u = r.__N = void 0;
  })), at = O;
}, j.diffed = function(e) {
  Bt && Bt(e);
  var t = e.__c;
  t && t.__H && (t.__H.__h.length && It(br.push(t)), t.__H.__.some(function(r) {
    r.u && (r.__H = r.u);
  })), at = O = null;
}, j.__c = function(e, t) {
  t.some(function(r) {
    try {
      r.__h.some($e), r.__h = r.__h.filter(function(n) {
        return !n.__ || dt(n);
      });
    } catch (n) {
      r.__h = [function() {
        throw n;
      }];
    }
  }), Et && Et(e, t);
}, j.unmount = function(e) {
  jt && jt(e);
  var t, r, n = e.__c;
  n && n.__H && (n.__H.__.some(function(o) {
    try {
      if (o.__P && o.__c) {
        if (r === void 0) {
          for (r = e.__; r && (!r.__c || !r.__c.__P); ) r = r.__;
          r = r && r.__c;
        }
        o.__P = r, It(ct.push(o));
      } else $e(o);
    } catch (s) {
      t = s;
    }
  }), n.__H = void 0, t && j.__e(t, n.__v));
};
var Ut = typeof requestAnimationFrame == "function";
function Ta(e) {
  var t, r = function() {
    clearTimeout(n), Ut && cancelAnimationFrame(t), setTimeout(e);
  }, n = setTimeout(r, 35);
  Ut && (t = requestAnimationFrame(r));
}
function It(e) {
  e != 1 && Pt == j.requestAnimationFrame || ((Pt = j.requestAnimationFrame) || Ta)(Da);
}
function $e(e) {
  var t = O, r = e.__c;
  typeof r == "function" && (e.__c = void 0, r()), O = t;
}
function dt(e) {
  var t = O;
  e.__c = e.__(), O = t;
}
function Nt(e, t) {
  return !e || e.length != t.length || t.some(function(r, n) {
    return !lt(r, e[n]);
  });
}
function vr(e, t) {
  return typeof t == "function" ? t(e) : t;
}
var qt = function(e, t, r) {
  return e == null ? null : me(me(e).map(t.bind(r)));
}, za = { map: qt, forEach: qt, count: function(e) {
  return e ? me(e).length : 0;
}, only: function(e) {
  var t = me(e);
  if (t.length != 1) throw "Children.only";
  return t[0];
}, toArray: me }, Ke = Object.assign;
function mt(e, t) {
  for (var r in e) if (r != "__source" && e[r] !== t[r]) return !0;
  for (var n in t) if (n != "__source" && !(n in e)) return !0;
  return !1;
}
var Pa = /^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;
function Ha() {
  function e(t, r) {
    this.props = t, this.context = r;
  }
  return (e.prototype = new Y()).isPureReactComponent = !0, e.prototype.shouldComponentUpdate = function(t, r) {
    return mt(this.props, t) || mt(this.state, r);
  }, e;
}
var Ra = /* @__PURE__ */ Ha(), Ba = Symbol.for("react.forward_ref");
function K(e) {
  function t(r) {
    var n = Ke({}, r);
    return delete n.ref, e(n, r.ref || null);
  }
  return t.$$typeof = Ba, t.render = e, t.prototype.isReactComponent = !0, t.displayName = "ForwardRef(" + (e.displayName || e.name) + ")", t;
}
function yr(e) {
  e();
}
function wr(e) {
  return e;
}
function kr() {
  return [!1, yr];
}
var Nr = Fe;
function Ea(e) {
  var t = he(e);
  return t.current = e, function() {
    return t.current.apply(void 0, arguments);
  };
}
function ja(e, t) {
  function r(o) {
    var s = this.props.ref;
    return s != o.ref && s && (typeof s == "function" ? s(null) : s.current = null), t ? !t(this.props, o) || s != o.ref : mt(this.props, o);
  }
  function n(o) {
    return this.shouldComponentUpdate = r, ee(e, o);
  }
  return n.displayName = "Memo(" + (e.displayName || e.name) + ")", n.prototype.isReactComponent = !0, n.type = e, n;
}
function Cr(e, t) {
  var r = Fa(e, t);
  return r.containerInfo = t, r;
}
var be, Ue, Wt, Sr = Symbol.for("react.element"), Oa = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, Ua = /[A-Z0-9]/g, Ia = typeof document < "u", $r = /* @__PURE__ */ Mr(function(e, t, r) {
  var n = M.__s || Ue ? (r || t)() : t(), o = E({ t: { __: n, u: t } }), s = o[0].t, i = o[1];
  return Fe(function() {
    s.__ = n, s.u = t, nt(s) && i({ t: s });
  }, [e, n, t]), G(function() {
    return nt(s) && i({ t: s }), e(function() {
      nt(s) && i({ t: s });
    });
  }, [e]), n;
});
function nt(e) {
  try {
    return !Object.is(e.__, e.u());
  } catch {
    return !0;
  }
}
var qa = function(e) {
  return /fil|che|rad/.test(e);
};
function Ar(e, t, r) {
  return t.__k == null && (t.textContent = ""), wt(e, t), typeof r == "function" && r(), e ? e.__c : null;
}
function Wa(e, t, r) {
  return Aa(e, t), typeof r == "function" && r(), e ? e.__c : null;
}
Y.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
  Object.defineProperty(Y.prototype, e, { configurable: !0, get: function() {
    return this["UNSAFE_" + e];
  }, set: function(t) {
    Object.defineProperty(this, e, { configurable: !0, writable: !0, value: t });
  } });
});
var Kt = M.event;
M.event = function(e) {
  return Kt && (e = Kt(e)), e.persist = function() {
  }, e.isPropagationStopped = function() {
    return this.cancelBubble;
  }, e.isDefaultPrevented = function() {
    return this.defaultPrevented;
  }, e.nativeEvent = e;
};
var Ka = { configurable: !0, get: function() {
  return this.class;
} }, Gt = M.vnode;
function Mr(e) {
  if (!Wt) {
    Wt = !0;
    var t = M.__r;
    M.__r = function(n) {
      t && t(n), 32 & n.__u && (Ue = n), be = n.__c;
    };
    var r = M.diffed;
    M.diffed = function(n) {
      r && r(n), be = null, Ue == n && (Ue = null);
    };
  }
  return e;
}
M.vnode = function(e) {
  if (typeof e.type == "string") (function(n) {
    var o = n.props, s = n.type, i = {}, l = s.indexOf("-") == -1;
    for (var c in o) {
      var d = o[c];
      if (!(c == "value" && "defaultValue" in o && d == null || Ia && c == "children" && s == "noscript" || c == "class" || c == "className")) {
        if (c == "style" && d && d.constructor == Object) {
          var m = void 0;
          for (var h in d) typeof d[h] != "number" || Pa.test(h) || (m || (m = d = Ke({}, d)), d[h] += "px");
        } else if (c == "defaultValue" && "value" in o && o.value == null) c = "value";
        else if (c == "download" && d === !0) d = "";
        else if (c == "translate" && d === "no") d = !1;
        else if (c[0] == "o" && c[1] == "n") {
          var p = c.toLowerCase();
          p == "ondoubleclick" ? c = "ondblclick" : p != "onchange" || s != "input" && s != "textarea" || qa(o.type) ? p == "onfocus" ? c = "onfocusin" : p == "onblur" && (c = "onfocusout") : p = c = "oninput", p == "oninput" && i[c = p] && (c = "oninputCapture");
        } else l && Oa.test(c) ? c = c.replace(Ua, "-$&").toLowerCase() : d === null && (d = void 0);
        i[c] = d;
      }
    }
    if (s == "select") {
      var u = i.defaultValue != null ? i.defaultValue : i.multiple && Array.isArray(i.value) ? i.value : null;
      u != null && (i.value = me(o.children).forEach(function(f) {
        f.props.selected = i.multiple ? u.indexOf(f.props.value) != -1 : u == f.props.value;
      }));
    }
    o.class && !o.className ? (i.class = o.class, Object.defineProperty(i, "className", Ka)) : o.className && (i.class = i.className = o.className), n.props = i;
  })(e);
  else if (typeof e.type == "function" && ("ref" in e.props && "prototype" in e.type && e.type.prototype.render && (e.ref = e.props.ref, delete e.props.ref), e.type.defaultProps)) {
    var t = Ke({}, e.props);
    for (var r in e.type.defaultProps) t[r] === void 0 && (t[r] = e.type.defaultProps[r]);
    e.props = t;
  }
  e.ref && !("ref" in e.props) && Object.defineProperty(e.props, "ref", { value: e.ref, configurable: !0, writable: !0 }), e.$$typeof = Sr, Gt && Gt(e);
};
var Fr = /* @__PURE__ */ Mr(function(e) {
  if (e.then) {
    if (e.status == "fulfilled") return e.value;
    throw e.status == "rejected" ? e.reason : (e.status || (e.status = "pending", e.then(function(n) {
      e.status = "fulfilled", e.value = n;
    }, function(n) {
      e.status = "rejected", e.reason = n;
    })), e);
  }
  var t = e.__c, r = be.__n[t];
  return r ? (be[t] || (be[t] = !0, r.sub(be)), r.props.value) : e.__;
}), Ga = { ReactCurrentDispatcher: { current: { readContext: Fr, useCallback: ge, useContext: te, useDebugValue: _r, useDeferredValue: wr, useEffect: G, useId: xr, useImperativeHandle: gr, useInsertionEffect: Nr, useLayoutEffect: Fe, useMemo: X, useReducer: kt, useRef: he, useState: E, useSyncExternalStore: $r, useTransition: kr } } }, Za = Symbol.for("pv");
function Lr(e, t, r) {
  if (e) {
    var n = e.__c && e.__c.__H;
    n && (n.__.forEach(function(o) {
      o.__P != null && (typeof o.__c == "function" && o.__c(), o.__c = o.__H = void 0);
    }), n.__h = e.__c.__h = []), typeof e.type == "string" && (e.__u |= 8), (e = Ke({ constructor: Za }, e)).__c != null && (e.__c.__P == r && (e.__c.__P = t), e.__c.__g |= 4, e.__c = e.ref = null), e.__k = e.__k && e.__k.map(function(o) {
      return Lr(o, t, r);
    });
  }
  return e;
}
function Vr(e, t, r) {
  return e && r && (e.__v = null, e.__k = e.__k && e.__k.map(function(n) {
    return Vr(n, t, r);
  }), e.__c && e.__c.__P == t && (e.__e && r.appendChild(e.__e), e.__c.__g |= 4, e.__c.__P = r)), e;
}
function Qa() {
  function e() {
    this.__u = 0, this.i = null, this.__b = null;
  }
  return (function() {
    var t = M.__e;
    M.__e = function(n, o, s, i) {
      if (n && n.then) {
        for (var l, c = o; c = c.__; ) if ((l = c.__c) && l.__c) return s && !s.__c && (o.__c.__H = void 0), l.__c(n, o);
      }
      t(n, o, s, i);
    };
    var r = M.unmount;
    M.unmount = function(n) {
      var o = n.__c;
      o && o.__R && o.__R(), r && r(n);
    };
  })(), (e.prototype = new Y()).__c = function(t, r) {
    var n = this, o = r.__c;
    this.i == null && (this.i = []), this.i.push(o);
    var s = !1, i = function() {
      !s && n.__P && (s = !0, o.__R = null, c());
    };
    o.__R = i;
    var l = o.__P;
    o.__P = null;
    var c = function() {
      if (!--n.__u) {
        if (n.state.__a) {
          var d = n.state.__a;
          n.__v.__k[0] = Vr(d, d.__c.__P, d.__c.__O);
        }
        var m;
        for (n.setState({ __a: n.__b = null }); m = n.i.pop(); ) m.__P = l, m.forceUpdate();
      }
    };
    this.__u++ || 32 & r.__u || this.setState({ __a: this.__b = this.__v.__k[0] }), t.then(i, i);
  }, e.prototype.componentWillUnmount = function() {
    this.i = [], this.state.__a && (this.__v.__k[0] = this.state.__a);
  }, e.prototype.render = function(t, r) {
    if (this.__b) {
      if (this.__v.__k) {
        var n = document.createElement("div"), o = this.__v.__k[0].__c;
        this.__v.__k[0] = Lr(this.__b, n, o.__O = o.__P);
      }
      this.__b = null;
    }
    return [ee(R, null, r.__a ? null : t.children), r.__a && ee(R, null, t.fallback)];
  }, e;
}
var Ya = /* @__PURE__ */ Qa();
function Xa(e) {
  var t, r, n, o = null;
  function s(i) {
    if (t || (t = e()).then(function(l) {
      l && (o = l.default || l), n = !0;
    }, function(l) {
      r = l, n = !0;
    }), r) throw r;
    if (!n) throw t;
    return o ? ee(o, i) : null;
  }
  return s.displayName = "Lazy", s;
}
function Ja(e) {
  return ee.bind(null, e);
}
function ve(e) {
  return !!e && e.$$typeof === Sr;
}
function en(e) {
  return ve(e) && e.type == R;
}
function tn(e) {
  return !!e && typeof e.displayName == "string" && e.displayName.indexOf("Memo(") == 0;
}
function rn(e) {
  return ve(e) ? va.apply(null, arguments) : e;
}
function Dr(e) {
  return !!e.__k && (wt(null, e), !0);
}
function an(e) {
  return e && (e.__v && e.__v.__e || e.nodeType == 1 && e) || null;
}
var nn = function(e, t) {
  var r, n = M.debounceRendering;
  M.debounceRendering = function(s) {
    r = s;
  };
  try {
    var o = e(t);
    return r && r(), o;
  } finally {
    M.debounceRendering = n;
  }
};
function on(e, t) {
  return e(t);
}
var Q = { useState: E, useId: xr, useReducer: kt, useEffect: G, useLayoutEffect: Fe, useInsertionEffect: Nr, useTransition: kr, useDeferredValue: wr, useSyncExternalStore: $r, useEffectEvent: Ea, startTransition: yr, useRef: he, useImperativeHandle: gr, useMemo: X, useCallback: ge, useContext: te, use: Fr, useDebugValue: _r, version: "19.0.0", Children: za, render: Ar, hydrate: Wa, unmountComponentAtNode: Dr, createPortal: Cr, createElement: ee, createContext: Xe, createFactory: Ja, cloneElement: rn, createRef: ya, Fragment: R, isValidElement: ve, isElement: ve, isFragment: en, isMemo: tn, findDOMNode: an, Component: Y, PureComponent: Ra, memo: ja, forwardRef: K, flushSync: nn, unstable_batchedUpdates: on, StrictMode: R, Suspense: Ya, lazy: Xa, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: Ga };
function sn(e) {
  return {
    // eslint-disable-next-line
    render: function(t) {
      Ar(t, e);
    },
    // eslint-disable-next-line
    unmount: function() {
      Dr(e);
    }
  };
}
const Tr = Xe(null);
function ln() {
  return te(Tr) ?? void 0;
}
const cn = ({ container: e, children: t }) => /* @__PURE__ */ a(Tr.Provider, { value: e, children: t });
class dn extends Y {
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
      return /* @__PURE__ */ a("div", { className: "p-4 rounded-xl border border-rose-500/30 bg-rose-950/40 text-rose-200 text-xs font-sans space-y-3 m-2 select-none", children: [
        /* @__PURE__ */ a("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ a("div", { className: "flex items-center gap-2 font-semibold text-rose-400", children: [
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
              className: "px-2.5 py-1 text-[11px] font-medium rounded-md bg-rose-500/20 hover:bg-rose-500/30 active:bg-rose-500/40 text-rose-300 border border-rose-500/30 transition-colors",
              children: "Retry Render"
            }
          )
        ] }),
        /* @__PURE__ */ a("p", { className: "font-mono text-[11px] text-rose-300/80 bg-rose-950/60 p-2 rounded border border-rose-900/50 break-all", children: r }),
        /* @__PURE__ */ a("p", { className: "text-[10px] text-rose-400/60", children: "The rest of your Home Assistant dashboard remains active. If this error persists, inspect your browser console logs for the full trace." })
      ] });
    }
    return this.props.children;
  }
}
function mn(e) {
  const t = new CSSStyleSheet();
  try {
    t.replaceSync(e);
  } catch (r) {
    console.warn("[HassBridge] Failed to construct CSSStyleSheet synchronously:", r);
  }
  return t;
}
function un(e, t, r) {
  if ("adoptedStyleSheets" in e && Array.isArray(e.adoptedStyleSheets))
    e.adoptedStyleSheets = [...e.adoptedStyleSheets, t];
  else {
    const n = document.createElement("style");
    n.textContent = r, e.appendChild(n);
  }
}
function zr(e) {
  const { component: t, styles: r, onHassChange: n, cardSize: o = 4, getStubConfig: s } = e, i = mn(r);
  class l extends HTMLElement {
    constructor() {
      super(), this._shadowRoot = this.attachShadow({ mode: "open" }), un(this._shadowRoot, i, r), this._appContainer = document.createElement("div"), this._appContainer.className = "ha-react-app-root w-full min-h-full dark", this._portalContainer = document.createElement("div"), this._portalContainer.className = "ha-react-portal-root dark", this._shadowRoot.appendChild(this._appContainer), this._shadowRoot.appendChild(this._portalContainer);
    }
    // --- Home Assistant Card Lifecycle ---
    setConfig(d) {
      this._config = d, this._render();
    }
    getCardSize() {
      return typeof o == "function" && this._config ? o(this._config) : typeof o == "number" ? o : 4;
    }
    static getStubConfig(d, m) {
      return s ? s(d, m) : {};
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
      this._root || (this._root = sn(this._appContainer)), this._syncTheme(), this._render();
    }
    disconnectedCallback() {
      this._root && (this._root.unmount(), this._root = void 0);
    }
    _syncTheme() {
      this._hass?.themes?.darkMode !== !1 ? (this._appContainer.classList.add("dark"), this._portalContainer.classList.add("dark"), this._appContainer.classList.remove("light"), this._portalContainer.classList.remove("light")) : (this._appContainer.classList.remove("dark"), this._portalContainer.classList.remove("dark"), this._appContainer.classList.add("light"), this._portalContainer.classList.add("light"));
    }
    _render() {
      if (!this._root) return;
      const d = {
        hass: this._hass,
        config: this._config,
        narrow: this._narrow,
        panel: this._panel
      }, m = t.displayName || t.name || "OpenHVAC";
      this._root.render(
        /* @__PURE__ */ a(dn, { name: m, children: /* @__PURE__ */ a(cn, { container: this._portalContainer, children: /* @__PURE__ */ a(t, { ...d }) }) })
      );
    }
  }
  return l;
}
const Zt = (e) => {
  let t;
  const r = /* @__PURE__ */ new Set(), n = (d, m) => {
    const h = typeof d == "function" ? d(t) : d;
    if (!Object.is(h, t)) {
      const p = t;
      t = m ?? (typeof h != "object" || h === null) ? h : Object.assign({}, t, h), r.forEach((u) => u(t, p));
    }
  }, o = () => t, l = { setState: n, getState: o, getInitialState: () => c, subscribe: (d) => (r.add(d), () => r.delete(d)) }, c = t = e(n, o, l);
  return l;
}, hn = ((e) => e ? Zt(e) : Zt), pn = (e) => e;
function fn(e, t = pn) {
  const r = Q.useSyncExternalStore(
    e.subscribe,
    Q.useCallback(() => t(e.getState()), [e, t]),
    () => t(e.getInitialState())
  );
  return Q.useDebugValue(r), r;
}
const Qt = (e) => {
  const t = hn(e), r = (n) => fn(t, n);
  return Object.assign(r, t), r;
}, bn = ((e) => e ? Qt(e) : Qt);
function I(e) {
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
function gn(e) {
  const t = e || {}, r = U(t.commit) || U(t.git_commit), n = {
    identitySource: U(t.identity_source),
    hwSku: U(t.hw_sku),
    mfgBatch: U(t.mfg_batch),
    identityCrc: U(t.identity_crc),
    calVrefMv: I(t.cal_vref) ?? I(t.cal_vref_mv),
    adcDivider: I(t.adc_divider),
    boardRev: U(t.board_rev) || U(t.hw_rev),
    flashSizeMb: I(t.flash_size_mb),
    commitHash: r ? r.slice(0, 7) : void 0
  }, o = {
    runningSlot: U(t.running_slot) || U(t.active_slot) || U(t.slot),
    targetSlot: U(t.target_slot),
    otaState: U(t.ota_state),
    flashStatus: t.flash_status,
    rollbackReason: U(t.reason) || U(t.rollback_reason),
    revertedSlot: U(t.reverted_slot),
    attemptedVersion: U(t.attempted_version)
  }, s = I(t.cold_voltage), i = I(t.v_cold_mv), l = s !== void 0 ? s : i !== void 0 ? i / 1e3 : void 0, c = U(t.hvac_lib_version) || U(t.driver_lib), d = U(t.hvac_driver) || U(t.driver_name), m = {
    supplyVoltage: I(t.supply_voltage),
    coldVoltage: l,
    voltageDipMv: I(t.voltage_dip_mv),
    powerFault: typeof t.power_fault == "boolean" ? t.power_fault : void 0,
    brownouts: I(t.brownouts),
    internalTempC: I(t.internal_temp_c),
    freeHeapKb: I(t.free_heap_kb),
    minHeapKb: I(t.min_heap_kb),
    cableDisconnected: typeof t.cable_disconnected == "boolean" ? t.cable_disconnected : void 0,
    polarityReversed: typeof t.polarity_reversed == "boolean" ? t.polarity_reversed : void 0,
    framingErrors: I(t.framing_errors),
    parityErrors: I(t.parity_errors),
    profileMismatch: typeof t.profile_mismatch == "boolean" ? t.profile_mismatch : void 0,
    hvacLibVersion: c,
    hvacDriver: d,
    outdoorTempC: I(t.outdoor_temp_c),
    compressorHz: I(t.compressor_frequency),
    wifiRssi: I(t.wifi_rssi) ?? I(t.initial_rssi),
    uptimeSeconds: I(t.uptime_s)
  };
  return {
    static: n,
    ota: o,
    live: m,
    raw: t
  };
}
async function W(e, t) {
  if (!e?.connection) return null;
  try {
    return await e.connection.sendMessagePromise(t);
  } catch (r) {
    return r?.code === "unknown_command" ? console.debug(`WebSocket RPC endpoint [${t.type}] not registered on backend.`) : console.error(`WebSocket RPC failed [${t.type}]:`, r), null;
  }
}
function Ce(e) {
  return {
    ...e,
    telemetry: gn(e.advanced_telemetry)
  };
}
const fe = /* @__PURE__ */ new Map(), _n = (e, t) => ({
  fleetNodes: [],
  unmanagedCandidates: [],
  fleetSummary: null,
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
        (s) => {
          if (!(!s || !s.event))
            switch (s.event) {
              case "snapshot":
              case "fleet_updated": {
                const i = s.data, c = (i?.managed_nodes || s.managed_nodes || []).map(Ce), d = i?.unmanaged_candidates || s.unmanaged_candidates || [], m = i?.summary || null;
                e((h) => {
                  const p = { ...h.selectedBrands }, u = { ...h.selectedVersions };
                  for (const f of c) {
                    !p[f.node_id] && f.brand && (p[f.node_id] = f.brand);
                    const g = f.latest_version || f.installed_version;
                    !u[f.node_id] && g && (u[f.node_id] = g);
                  }
                  return {
                    fleetNodes: c,
                    unmanagedCandidates: d,
                    fleetSummary: m,
                    isLoading: !1,
                    selectedBrands: p,
                    selectedVersions: u
                  };
                });
                break;
              }
              case "ota_progress": {
                const { node_id: i, entry_id: l, in_progress: c, progress: d, status: m, state: h } = s.data, p = c === !1 || h === "completed" || h === "failed";
                e((u) => ({
                  fleetNodes: u.fleetNodes.map((f) => f.node_id === i || l && f.entry_id === l || f.clean_mac && i && i.includes(f.clean_mac) ? {
                    ...f,
                    ota_in_progress: !p && !!c,
                    ota_state: h || f.ota_state,
                    ota_progress: d,
                    status_message: m
                  } : f)
                }));
                break;
              }
              case "action_progress": {
                const { node_id: i, entry_id: l, in_progress: c, progress: d, status: m, state: h } = s.data, p = c === !1 || h === "completed" || h === "failed";
                e((u) => ({
                  fleetNodes: u.fleetNodes.map((f) => f.node_id === i || l && f.entry_id === l || f.clean_mac && i && i.includes(f.clean_mac) ? {
                    ...f,
                    action_in_progress: !p && !!c,
                    action_state: h || f.action_state,
                    action_progress: typeof d == "number" ? d : f.action_progress,
                    status_message: m
                  } : f)
                }));
                break;
              }
              case "node_status": {
                const { node_id: i, entry_id: l, is_online: c } = s.data;
                e((d) => ({
                  fleetNodes: d.fleetNodes.map((m) => m.node_id === i || l && m.entry_id === l || m.clean_mac && i && i.includes(m.clean_mac) ? { ...m, is_online: c } : m)
                }));
                break;
              }
              case "node_registered":
              case "node_updated": {
                const i = Ce(s.data.node);
                e((l) => ({
                  fleetNodes: l.fleetNodes.some(
                    (d) => d.node_id === i.node_id
                  ) ? l.fleetNodes.map(
                    (d) => d.node_id === i.node_id ? i : d
                  ) : [...l.fleetNodes, i]
                }));
                break;
              }
              case "node_unregistered": {
                const { node_id: i } = s.data;
                e((l) => ({
                  fleetNodes: l.fleetNodes.filter((c) => c.node_id !== i)
                }));
                break;
              }
              case "candidates_updated": {
                e({ unmanagedCandidates: s.data.candidates || [] });
                break;
              }
              case "telemetry_updated": {
                const { node_id: i, advanced_telemetry: l } = s.data;
                e((c) => ({
                  fleetNodes: c.fleetNodes.map(
                    (d) => d.node_id === i || d.entry_id === i ? Ce({ ...d, advanced_telemetry: l }) : d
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
    const o = await W(n, {
      type: "linkerlabs/fleet/get_devices"
    });
    if (o) {
      const i = (o.managed_nodes || []).map(Ce), l = o.unmanaged_candidates || [], c = o.summary || null;
      e((d) => {
        const m = { ...d.selectedBrands }, h = { ...d.selectedVersions };
        for (const p of i) {
          !m[p.node_id] && p.brand && (m[p.node_id] = p.brand);
          const u = p.latest_version || p.installed_version;
          !h[p.node_id] && u && (h[p.node_id] = u);
        }
        return {
          fleetNodes: i,
          unmanagedCandidates: l,
          fleetSummary: c,
          isLoading: !1,
          selectedBrands: m,
          selectedVersions: h
        };
      });
    } else
      e({ isLoading: !1 });
  },
  refreshFleet: async () => {
    const { hass: r, fetchFleet: n } = t();
    if (r) {
      e({ isRefreshing: !0 });
      try {
        await W(r, { type: "linkerlabs/fleet/refresh" }), await W(r, { type: "linkerlabs/fleet/probe_node" }), await n(!0);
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
    const s = {
      type: "linkerlabs/fleet/probe_node"
    };
    r && (s.entry_id = r), await W(n, s), await o(!0);
  },
  restartNode: async (r) => {
    const { hass: n } = t();
    return n ? (await W(n, {
      type: "linkerlabs/fleet/restart_node",
      entry_id: r
    }))?.success ?? !1 : !1;
  },
  adoptCandidate: async (r) => {
    const { hass: n, unmanagedCandidates: o, fetchFleet: s } = t(), i = o.find(
      (c) => c.entry_id === r || c.mac === r
    );
    if (!i || !n) return !1;
    const l = await W(n, {
      type: "linkerlabs/fleet/adopt_node",
      candidate_id: i.entry_id,
      entry_id: i.entry_id,
      mac: i.mac,
      host: i.host
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  requestDiagnostics: async (r, n) => {
    const { minIntervalMs: o = 0, timeout: s = 4, subpath: i = "live" } = n || {}, l = t(), c = l.fleetNodes.find(
      (f) => f.entry_id === r || f.node_id === r
    ), d = c?.node_id || r, m = c?.entry_id || r, h = l.telemetryTimestamps[m] || l.telemetryTimestamps[d] || 0;
    if (o > 0 && Date.now() - h < o && c?.advanced_telemetry && Object.keys(c.advanced_telemetry).length > 0)
      return c.advanced_telemetry;
    const p = fe.get(m) || fe.get(d);
    if (p)
      return p;
    e((f) => ({
      isFetchingTelemetry: {
        ...f.isFetchingTelemetry,
        [m]: !0,
        [d]: !0
      }
    }));
    const u = (async () => {
      try {
        const { hass: f } = t(), g = new Promise((v, b) => {
          setTimeout(() => b(new Error("Telemetry request timeout")), (s + 2) * 1e3);
        }), _ = W(f, {
          type: "linkerlabs/node/request_diagnostics",
          entry_id: m,
          timeout: s,
          subpath: i
        }), w = await Promise.race([_, g]);
        if (w?.diagnostics) {
          const v = Date.now();
          return e((b) => ({
            telemetryTimestamps: {
              ...b.telemetryTimestamps,
              [m]: v,
              [d]: v
            },
            fleetNodes: b.fleetNodes.map(
              (N) => N.entry_id === m || N.node_id === d ? Ce({ ...N, advanced_telemetry: { ...N.advanced_telemetry || {}, ...w.diagnostics } }) : N
            )
          })), w.diagnostics;
        }
        return null;
      } catch {
        return null;
      } finally {
        fe.delete(m), fe.delete(d), e((f) => ({
          isFetchingTelemetry: {
            ...f.isFetchingTelemetry,
            [m]: !1,
            [d]: !1
          }
        }));
      }
    })();
    return fe.set(m, u), fe.set(d, u), u;
  },
  setVerboseDebug: async (r, n) => {
    const { hass: o, fleetNodes: s } = t(), i = s.find(
      (d) => d.entry_id === r || d.node_id === r
    ), l = i?.node_id || r, c = i?.entry_id || r;
    e((d) => ({
      isTogglingVerboseDebug: {
        ...d.isTogglingVerboseDebug,
        [c]: !0,
        [l]: !0
      },
      fleetNodes: d.fleetNodes.map(
        (m) => m.entry_id === c || m.node_id === l ? { ...m, is_verbose_debug: n } : m
      )
    }));
    try {
      const d = await W(o, {
        type: "linkerlabs/node/set_verbose_debug",
        entry_id: c,
        enabled: n
      });
      return d && d.success !== void 0 ? (e((m) => ({
        fleetNodes: m.fleetNodes.map(
          (h) => h.entry_id === c || h.node_id === l ? { ...h, is_verbose_debug: d.is_verbose_debug } : h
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
        await W(n, {
          type: "linkerlabs/fleet/focus_node",
          node_id: r
        });
      } catch {
      }
  },
  saveNodeMetadata: async (r, n) => {
    const { hass: o } = t();
    return (await W(o, {
      type: "linkerlabs/node/save_metadata",
      entry_id: r,
      ...n
    }))?.success ? (e((i) => ({
      fleetNodes: i.fleetNodes.map(
        (l) => l.entry_id === r || l.node_id === r ? { ...l, ...n } : l
      )
    })), !0) : !1;
  }
}), xn = (e, t) => ({
  selectedBrands: {},
  selectedVersions: {},
  submitting: {},
  errors: {},
  changelogCache: {},
  setSelectedBrand: (r, n) => {
    e((o) => {
      const i = { selectedBrands: { ...o.selectedBrands, [r]: n } }, l = o.fleetNodes.find(
        (c) => c.node_id === r || c.clean_mac === r || c.entry_id === r
      );
      if (l) {
        const c = n.toLowerCase(), d = l.brand_available_versions?.[c], m = d && d.length > 0 ? d : c === (l.brand ? l.brand.toLowerCase() : "") ? l.available_versions : [];
        m.length > 0 && (i.selectedVersions = {
          ...o.selectedVersions,
          [r]: m[0]
        });
      }
      return i;
    });
  },
  setSelectedVersion: (r, n) => {
    e((o) => ({
      selectedVersions: { ...o.selectedVersions, [r]: n }
    }));
  },
  flashNode: async (r) => {
    const { hass: n, selectedBrands: o, selectedVersions: s, fetchFleet: i } = t();
    if (!n?.connection) return;
    const l = o[r.node_id] || r.brand, c = s[r.node_id] || r.latest_version;
    e((d) => ({
      submitting: {
        ...d.submitting,
        [r.node_id]: !0,
        [r.entry_id]: !0
      },
      errors: { ...d.errors, [r.node_id]: "" }
    }));
    try {
      await n.connection.sendMessagePromise({
        type: "linkerlabs/fleet/flash_node",
        entry_id: r.entry_id,
        target_brand: l,
        target_version: c
      }), await i(!0);
    } catch (d) {
      const m = d instanceof Error ? d.message : String(d);
      e((h) => ({
        errors: { ...h.errors, [r.node_id]: m }
      }));
    } finally {
      e((d) => ({
        submitting: {
          ...d.submitting,
          [r.node_id]: !1,
          [r.entry_id]: !1
        }
      }));
    }
  },
  flashEntity: async (r, n, o) => {
    const { hass: s } = t();
    if (s) {
      e((i) => ({
        submitting: { ...i.submitting, [r]: !0 },
        errors: { ...i.errors, [r]: "" }
      }));
      try {
        await s.callService("linkerlabs", "flash_firmware", {
          entity_id: r,
          target_brand: n,
          target_version: o
        });
      } catch (i) {
        const l = i instanceof Error ? i.message : String(i);
        e((c) => ({
          errors: { ...c.errors, [r]: l }
        }));
      } finally {
        e((i) => ({
          submitting: { ...i.submitting, [r]: !1 }
        }));
      }
    }
  },
  rollbackNode: async (r) => {
    const { hass: n, fleetNodes: o, fetchFleet: s } = t(), i = o.find(
      (c) => c.node_id === r || c.entry_id === r
    );
    if (!i || !n) return !1;
    const l = await W(n, {
      type: "linkerlabs/fleet/rollback_node",
      entry_id: i.entry_id,
      node_id: i.node_id
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  dismissRollbackAlert: async (r) => {
    const { hass: n, fleetNodes: o, fetchFleet: s } = t(), i = o.find(
      (c) => c.node_id === r || c.entry_id === r
    );
    if (!i || !n) return !1;
    e((c) => ({
      fleetNodes: c.fleetNodes.map(
        (d) => d.node_id === i.node_id ? {
          ...d,
          rollback_alert: {
            ...d.rollback_alert || { active: !1 },
            active: !1,
            dismissed_at: (/* @__PURE__ */ new Date()).toISOString()
          }
        } : d
      )
    }));
    const l = await W(n, {
      type: "linkerlabs/fleet/dismiss_rollback_alert",
      entry_id: i.entry_id,
      node_id: i.node_id
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  cancelFlash: async (r) => {
    const { hass: n, fleetNodes: o, fetchFleet: s } = t(), i = o.find(
      (c) => c.node_id === r || c.entry_id === r
    );
    if (!i || !n) return !1;
    const l = await W(n, {
      type: "linkerlabs/fleet/cancel_flash",
      entry_id: i.entry_id,
      node_id: i.node_id
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  batchFlash: async (r, n, o) => {
    const { hass: s, fleetNodes: i, fetchFleet: l } = t();
    if (!s) return;
    const c = o ? i.filter((m) => o.includes(m.node_id)) : i.filter((m) => m.is_online !== !1);
    if (c.length === 0) return;
    const d = c.map((m) => m.node_id);
    e((m) => {
      const h = { ...m.submitting };
      for (const p of c)
        h[p.node_id] = !0, h[p.entry_id] = !0;
      return { submitting: h };
    });
    try {
      await W(s, {
        type: "linkerlabs/fleet/batch_flash",
        node_ids: d,
        target_version: r,
        target_brand: n
      });
    } catch (m) {
      const h = m instanceof Error ? m.message : String(m);
      e((p) => {
        const u = { ...p.errors };
        for (const f of c)
          u[f.node_id] = h;
        return { errors: u };
      });
    } finally {
      e((m) => {
        const h = { ...m.submitting };
        for (const p of c)
          h[p.node_id] = !1, h[p.entry_id] = !1;
        return { submitting: h };
      });
    }
    await l(!0);
  },
  getReleaseNotes: async (r, n) => {
    const { hass: o, changelogCache: s } = t(), i = r || "latest", l = n ? `${n}/${i}` : i;
    if (s[l])
      return s[l];
    const c = await W(o, {
      type: "linkerlabs/fleet/get_release_notes",
      version: i,
      brand: n || void 0
    });
    return c && c.release_notes ? (e((d) => ({
      changelogCache: {
        ...d.changelogCache,
        [l]: c.release_notes
      }
    })), c.release_notes) : null;
  }
}), vn = (e, t) => ({
  subscribeTerminal: async (r, n, o, s) => {
    const { hass: i } = t();
    if (!i?.connection) return () => {
    };
    try {
      return await i.connection.subscribeMessage(
        (c) => {
          c?.type === "line" && c.line ? n(c.line) : c?.type === "history" && Array.isArray(c.history) ? o?.(c.history) : c?.type === "state" && c.state && s?.(c.state, c.detail);
        },
        {
          type: "linkerlabs/terminal/subscribe",
          entry_id: r
        }
      );
    } catch (l) {
      const c = l instanceof Error ? l.message : String(l);
      return s?.("error", c), () => {
      };
    }
  },
  sendTerminalData: async (r, n) => (await W(t().hass, {
    type: "linkerlabs/terminal/send",
    entry_id: r,
    data: n
  }))?.success ?? !1
}), yn = (e, t) => ({
  expandedNodes: /* @__PURE__ */ new Set(),
  searchQuery: "",
  filterStatus: "all",
  activeModal: { type: null, node: null },
  mockAllUpdatesAvailable: !1,
  setSearchQuery: (r) => e({ searchQuery: r }),
  setFilterStatus: (r) => e({ filterStatus: r }),
  toggleMockAllUpdates: () => e((r) => ({ mockAllUpdatesAvailable: !r.mockAllUpdatesAvailable })),
  toggleAccordion: (r) => {
    const { expandedNodes: n, fleetNodes: o, probeNode: s } = t(), i = new Set(n);
    if (i.has(r))
      i.delete(r);
    else {
      i.add(r);
      const l = o.find((c) => c.node_id === r);
      l && l.is_online && s(l.entry_id);
    }
    e({ expandedNodes: i });
  },
  expandAll: () => {
    const { fleetNodes: r, focusNode: n } = t();
    e({ expandedNodes: new Set(r.map((o) => o.node_id)) }), n(null);
  },
  collapseAll: () => {
    const { focusNode: r } = t();
    e({ expandedNodes: /* @__PURE__ */ new Set() }), r(null);
  },
  setActiveModal: (r, n = null, o) => {
    e({ activeModal: { type: r, node: n ?? null, targetVersion: o } });
  }
}), k = bn((e, t, r) => ({
  hass: null,
  setHass: (n) => {
    e({ hass: n });
  },
  ..._n(e, t),
  ...xn(e, t),
  ...vn(e, t),
  ...yn(e, t)
}));
function Pr(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown") return null;
  const t = typeof e == "number" ? e : parseInt(String(e), 10);
  if (isNaN(t)) return null;
  const r = Math.floor(t / 3600), n = Math.floor(t % 3600 / 60);
  return r > 24 ? `${Math.floor(r / 24)}d ${r % 24}h` : `${r}h ${n}m`;
}
function Ct(e, t) {
  if (!e || !t) return !1;
  const r = e.replace(/^v/, "").split("(")[0].trim(), n = t.replace(/^v/, "").split("(")[0].trim();
  return !r || !n || r === "unknown" || n === "unknown" || r.startsWith("202") ? !1 : r !== n;
}
function ut(e) {
  return {
    mitsubishi: "Mitsubishi Electric (CN105)",
    daikin: "Daikin (S21)",
    midea: "Midea / Carrier / Pioneer",
    panasonic: "Panasonic (CZ-TACG1)",
    hisense: "Hisense (UART)"
  }[e.toLowerCase()] || e.replace(/_/g, " ").replace(/\b\w/g, (r) => r.toUpperCase());
}
function Hr(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { bars: 0, label: "", raw: null, color: "text-ha-muted" };
  const t = String(e), r = typeof e == "number" ? e : parseInt(t, 10);
  return isNaN(r) ? { bars: 0, label: "", raw: null, color: "text-ha-muted" } : r >= -60 ? { bars: 4, label: `${r} dBm (Excellent)`, raw: `${r} dBm`, color: "text-emerald-400" } : r >= -70 ? { bars: 3, label: `${r} dBm (Good)`, raw: `${r} dBm`, color: "text-emerald-400" } : r >= -80 ? { bars: 2, label: `${r} dBm (Fair)`, raw: `${r} dBm`, color: "text-amber-400" } : { bars: 1, label: `${r} dBm (Weak)`, raw: `${r} dBm`, color: "text-rose-400" };
}
function wn(e, t) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { status: "normal", label: "", volts: null, badgeClass: "text-ha-muted" };
  const r = typeof e == "number" ? e : parseFloat(String(e));
  return isNaN(r) ? { status: "normal", label: "", volts: null, badgeClass: "text-ha-muted" } : t ? { status: "critical", label: "Fault", volts: r, badgeClass: "text-rose-400 font-bold" } : r >= 3.15 && r <= 3.45 ? { status: "normal", label: "OK", volts: r, badgeClass: "text-emerald-400 font-semibold" } : r >= 3 && r <= 3.6 ? { status: "warning", label: "Fault", volts: r, badgeClass: "text-rose-400 font-bold" } : r < 1 ? { status: "warning", label: "Bench", volts: r, badgeClass: "text-amber-400" } : { status: "critical", label: "Fault", volts: r, badgeClass: "text-rose-400 font-bold" };
}
function Rr(e, t, r = {}) {
  const { withRelative: n = !1, withDatePrefix: o = !1, fallback: s = null } = r;
  if (!e) return s;
  try {
    const i = new Date(e);
    if (isNaN(i.getTime())) return s || e;
    const l = t?.locale, c = l?.time_zone || t?.config?.time_zone || void 0, d = l?.language || void 0, m = l?.time_format;
    let h, p;
    m === "12" ? h = !0 : m === "24" && (h = !1, p = "h23");
    const u = {
      timeZone: c,
      hour: m === "12" ? "numeric" : "2-digit",
      minute: "2-digit",
      second: "2-digit"
    };
    h !== void 0 && (u.hour12 = h), p !== void 0 && (u.hourCycle = p);
    const g = new Intl.DateTimeFormat(d, u).format(i), _ = Date.now() - i.getTime(), w = Math.max(0, Math.floor(_ / 1e3));
    let v = "";
    w < 60 ? v = "just now" : w < 3600 ? v = `${Math.floor(w / 60)}m ago` : w < 86400 ? v = `${Math.floor(w / 3600)}h ago` : v = `${Math.floor(w / 86400)}d ago`;
    let b = "";
    if (o) {
      const y = new Intl.DateTimeFormat(d, {
        timeZone: c,
        year: "numeric",
        month: "numeric",
        day: "numeric"
      }), P = y.format(i), C = y.format(/* @__PURE__ */ new Date());
      if (P === C)
        b = "Today at ";
      else {
        const L = new Date(Date.now() - 864e5), H = y.format(L);
        P === H ? b = "Yesterday at " : b = `${new Intl.DateTimeFormat(d, {
          timeZone: c,
          month: "short",
          day: "numeric"
        }).format(i)}, `;
      }
    }
    const N = `${b}${g}`;
    return n ? `${N} (${v})` : N;
  } catch {
    return s || e;
  }
}
function Br(e, t) {
  const n = k((o) => o.hass);
  return X(() => {
    const o = e.is_online !== !1, s = e.advanced_telemetry || {}, i = s.supply_voltage != null ? Number(s.supply_voltage) : null, l = i == null, c = o && s.power_fault === !0, d = wn(i, c), m = i != null ? `${i.toFixed(2)} V` : null, h = typeof s.cable_disconnected == "boolean" || typeof s.polarity_reversed == "boolean", p = o && s.cable_disconnected === !0, u = o && s.polarity_reversed === !0, f = s.hvac_lib_version || s.driver_lib, g = s.hvac_driver || s.driver_name, _ = g ? `${g}${f ? ` (v${f})` : ""}` : f ? `v${f}` : null, w = o && h && !p && !u, v = s.reset_reason || null, b = s.boot_count != null ? String(s.boot_count) : null, N = s.running_slot || e.active_slot || null, y = s.internal_temp_c != null ? `${Number(s.internal_temp_c).toFixed(1)} °C` : null, P = s.free_heap_kb != null ? Math.round(Number(s.free_heap_kb)) : null, C = s.min_heap_kb != null ? Math.round(Number(s.min_heap_kb)) : null, L = s.outdoor_temp_c != null ? `${Number(s.outdoor_temp_c).toFixed(1)}°C` : null, H = s.compressor_frequency != null ? `${Math.round(Number(s.compressor_frequency))} Hz` : null, S = s.wifi_rssi == null && s.initial_rssi == null, V = s.wifi_rssi ?? s.initial_rssi ?? null, $ = Hr(V), A = s.uptime_s != null ? s.uptime_s : null, Z = Pr(A), x = [];
    return c && x.push("24VAC / 3V3 Rail Power Fault Detected"), p && x.push("HVAC Comm Cable Disconnected or Silent"), u && x.push("HVAC UART Bus Polarity Reversed"), {
      voltage: {
        raw: m,
        volts: d.volts,
        isFault: c,
        isFallback: l,
        health: d
      },
      bus: {
        hasBusInfo: h,
        cableDisconnected: p,
        polarityReversed: u,
        port: _,
        isHealthy: w
      },
      silicon: {
        resetReason: v,
        bootCount: b,
        activeSlot: N,
        dieTemp: y,
        freeHeapKb: P,
        minHeapKb: C
      },
      hvac: {
        outdoorTemp: L,
        compressorHz: H
      },
      network: {
        wifiSignal: $,
        uptime: Z,
        host: e.host,
        port: e.ota_port,
        isWifiFallback: S
      },
      hasAlert: x.length > 0,
      alertMessages: x
    };
  }, [e, n]);
}
function St(e, t) {
  const r = k((d) => d.mockAllUpdatesAvailable), n = typeof e == "object" && e !== null ? e.installed_version : e, o = typeof e == "object" && e !== null ? e.latest_version : t, s = Ct(n, o), i = !!r;
  return {
    hasUpdate: i || s,
    isRealUpdate: s,
    isMocked: i,
    targetVersion: s ? o || "" : i ? "v0.2.0-preview" : o || ""
  };
}
function Yt(e, t, r) {
  if (r) return !0;
  const n = typeof e == "object" && e !== null ? e.installed_version : e, o = typeof e == "object" && e !== null ? e.latest_version : t;
  return Ct(n, o);
}
function Er(e) {
  var t, r, n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var o = e.length;
    for (t = 0; t < o; t++) e[t] && (r = Er(e[t])) && (n && (n += " "), n += r);
  } else for (r in e) e[r] && (n && (n += " "), n += r);
  return n;
}
function jr() {
  for (var e, t, r = 0, n = "", o = arguments.length; r < o; r++) (e = arguments[r]) && (t = Er(e)) && (n && (n += " "), n += t);
  return n;
}
const Xt = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, Jt = jr, Or = (e, t) => (r) => {
  var n;
  if (t?.variants == null) return Jt(e, r?.class, r?.className);
  const { variants: o, defaultVariants: s } = t, i = Object.keys(o).map((d) => {
    const m = r?.[d], h = s?.[d];
    if (m === null) return null;
    const p = Xt(m) || Xt(h);
    return o[d][p];
  }), l = r && Object.entries(r).reduce((d, m) => {
    let [h, p] = m;
    return p === void 0 || (d[h] = p), d;
  }, {}), c = t == null || (n = t.compoundVariants) === null || n === void 0 ? void 0 : n.reduce((d, m) => {
    let { class: h, className: p, ...u } = m;
    return Object.entries(u).every((f) => {
      let [g, _] = f;
      return Array.isArray(_) ? _.includes({
        ...s,
        ...l
      }[g]) : {
        ...s,
        ...l
      }[g] === _;
    }) ? [
      ...d,
      h,
      p
    ] : d;
  }, []);
  return Jt(e, i, c, r?.class, r?.className);
};
function z(...e) {
  return jr(e);
}
const kn = Or(
  "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80",
        secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive: "border-transparent bg-destructive text-destructive-foreground shadow hover:bg-destructive/80",
        outline: "text-foreground border-border",
        online: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400 font-medium",
        offline: "border-rose-500/30 bg-rose-500/10 text-rose-400 font-medium",
        flashing: "border-sky-500/40 bg-sky-500/15 text-sky-300 animate-pulse font-medium",
        slot: "border-cyan-500/30 bg-cyan-500/10 text-cyan-400 font-mono text-[11px]",
        brand: "border-indigo-500/30 bg-indigo-500/10 text-indigo-300 font-semibold tracking-wider text-[11px]",
        version: "border-ha-border bg-ha-card-subtle text-ha-text font-mono text-[11px]"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function ue({ className: e, variant: t, ...r }) {
  return /* @__PURE__ */ a("div", { className: z(kn({ variant: t }), e), ...r });
}
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Nn = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Ur = (...e) => e.filter((t, r, n) => !!t && t.trim() !== "" && n.indexOf(t) === r).join(" ").trim();
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Cn = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Sn = K(
  ({
    color: e = "currentColor",
    size: t = 24,
    strokeWidth: r = 2,
    absoluteStrokeWidth: n,
    className: o = "",
    children: s,
    iconNode: i,
    ...l
  }, c) => ee(
    "svg",
    {
      ref: c,
      ...Cn,
      width: t,
      height: t,
      stroke: e,
      strokeWidth: n ? Number(r) * 24 / Number(t) : r,
      className: Ur("lucide", o),
      ...l
    },
    [
      ...i.map(([d, m]) => ee(d, m)),
      ...Array.isArray(s) ? s : [s]
    ]
  )
);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const D = (e, t) => {
  const r = K(
    ({ className: n, ...o }, s) => ee(Sn, {
      ref: s,
      iconNode: t,
      className: Ur(`lucide-${Nn(e)}`, n),
      ...o
    })
  );
  return r.displayName = `${e}`, r;
};
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $n = [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
], ye = D("Activity", $n);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const An = [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
], Mn = D("ArrowDown", An);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fn = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m4.9 4.9 14.2 14.2", key: "1m5liu" }]
], Ln = D("Ban", Fn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Vn = [
  ["path", { d: "m8 2 1.88 1.88", key: "fmnt4t" }],
  ["path", { d: "M14.12 3.88 16 2", key: "qol33r" }],
  ["path", { d: "M9 7.13v-1a3.003 3.003 0 1 1 6 0v1", key: "d7y7pr" }],
  [
    "path",
    {
      d: "M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6",
      key: "xs1cw7"
    }
  ],
  ["path", { d: "M12 20v-9", key: "1qisl0" }],
  ["path", { d: "M6.53 9C4.6 8.8 3 7.1 3 5", key: "32zzws" }],
  ["path", { d: "M6 13H2", key: "82j7cp" }],
  ["path", { d: "M3 21c0-2.1 1.7-3.9 3.8-4", key: "4p0ekp" }],
  ["path", { d: "M20.97 5c0 2.1-1.6 3.8-3.5 4", key: "18gb23" }],
  ["path", { d: "M22 13h-4", key: "1jl80f" }],
  ["path", { d: "M17.2 17c2.1.1 3.8 1.9 3.8 4", key: "k3fwyw" }]
], Dn = D("Bug", Vn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Tn = [
  [
    "path",
    {
      d: "M17 21v-2a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1",
      key: "10bnsj"
    }
  ],
  ["path", { d: "M19 15V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V9", key: "1eqmu1" }],
  ["path", { d: "M21 21v-2h-4", key: "14zm7j" }],
  ["path", { d: "M3 5h4V3", key: "z442eg" }],
  [
    "path",
    { d: "M7 5a1 1 0 0 1 1 1v1a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1V3", key: "ebdjd7" }
  ]
], zn = D("Cable", Tn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pn = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], Le = D("Check", Pn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Hn = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], $t = D("ChevronDown", Hn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Rn = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]], Bn = D("ChevronUp", Rn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const En = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
], Ir = D("CircleAlert", En);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jn = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m16 12-4-4-4 4", key: "177agl" }],
  ["path", { d: "M12 16V8", key: "1sbj14" }]
], On = D("CircleArrowUp", jn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Un = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], Ae = D("CircleCheck", Un);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const In = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]], er = D("Circle", In);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qn = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
], Wn = D("Clock", qn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Kn = [
  ["path", { d: "M12 13v8", key: "1l5pq0" }],
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }]
], qr = D("CloudUpload", Kn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Gn = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], Wr = D("Copy", Gn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zn = [
  ["rect", { width: "16", height: "16", x: "4", y: "4", rx: "2", key: "14l7u7" }],
  ["rect", { width: "6", height: "6", x: "9", y: "9", rx: "1", key: "5aljv4" }],
  ["path", { d: "M15 2v2", key: "13l42r" }],
  ["path", { d: "M15 20v2", key: "15mkzm" }],
  ["path", { d: "M2 15h2", key: "1gxd5l" }],
  ["path", { d: "M2 9h2", key: "1bbxkp" }],
  ["path", { d: "M20 15h2", key: "19e6y8" }],
  ["path", { d: "M20 9h2", key: "19tzq7" }],
  ["path", { d: "M9 2v2", key: "165o2o" }],
  ["path", { d: "M9 20v2", key: "i2bqo8" }]
], Ve = D("Cpu", Zn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qn = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
], De = D("FileText", Qn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Yn = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M12 12v6", key: "3ahymv" }],
  ["path", { d: "m15 15-3-3-3 3", key: "15xj92" }]
], ht = D("FileUp", Yn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xn = [
  ["line", { x1: "6", x2: "6", y1: "3", y2: "15", key: "17qcm7" }],
  ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["path", { d: "M18 9a9 9 0 0 1-9 9", key: "n2h4wq" }]
], Jn = D("GitBranch", Xn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const eo = [
  ["line", { x1: "22", x2: "2", y1: "12", y2: "12", key: "1y58io" }],
  [
    "path",
    {
      d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
      key: "oot6mr"
    }
  ],
  ["line", { x1: "6", x2: "6.01", y1: "16", y2: "16", key: "sgf278" }],
  ["line", { x1: "10", x2: "10.01", y1: "16", y2: "16", key: "1l4acy" }]
], to = D("HardDrive", eo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ro = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
], ao = D("History", ro);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const no = [
  [
    "path",
    {
      d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      key: "zw3jo"
    }
  ],
  [
    "path",
    {
      d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
      key: "1wduqc"
    }
  ],
  [
    "path",
    {
      d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
      key: "kqbvx6"
    }
  ]
], Me = D("Layers", no);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const oo = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]], J = D("LoaderCircle", oo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const so = [
  ["path", { d: "M12 16h.01", key: "1drbdi" }],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  [
    "path",
    {
      d: "M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z",
      key: "1fd625"
    }
  ]
], _e = D("OctagonAlert", so);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const io = [
  ["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", key: "1vaf9d" }],
  ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", key: "u1ii0m" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", key: "1j5fej" }],
  ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", key: "10b0cb" }]
], lo = D("Radio", io);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const co = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], Kr = D("RefreshCw", co);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mo = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], Gr = D("RotateCcw", mo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const uo = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
], ho = D("Search", uo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const po = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
], fo = D("Send", po);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bo = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], we = D("ShieldCheck", bo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const go = [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
], At = D("Sparkles", go);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _o = [
  ["polyline", { points: "4 17 10 11 4 5", key: "akl6gq" }],
  ["line", { x1: "12", x2: "20", y1: "19", y2: "19", key: "q2wloq" }]
], pt = D("Terminal", _o);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xo = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
], vo = D("Trash2", xo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yo = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
], Je = D("TriangleAlert", yo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wo = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 5.17-2.69", key: "1dl1wf" }],
  ["path", { d: "M19 12.859a10 10 0 0 0-2.007-1.523", key: "4k23kn" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 4.177-2.643", key: "1grhjp" }],
  ["path", { d: "M22 8.82a15 15 0 0 0-11.288-3.764", key: "z3jwby" }],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
], ko = D("WifiOff", wo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const No = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
], Co = D("Wifi", No);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const So = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], Mt = D("X", So);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $o = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
], Ft = D("Zap", $o), Te = K(
  ({ className: e, variant: t = "default", padding: r = "default", ...n }, o) => {
    const s = {
      default: "bg-ha-card border-ha-border text-ha-text shadow-sm",
      subtle: "bg-ha-card-subtle border-ha-border/60 text-ha-text",
      ghost: "bg-transparent border-transparent text-ha-text",
      warning: "bg-gradient-to-br from-amber-500/10 via-ha-card to-ha-card border-amber-500/30 text-ha-text shadow-sm",
      alert: "bg-rose-500/10 border-rose-500/30 text-rose-300"
    }, i = {
      none: "p-0",
      sm: "p-2.5 sm:p-3",
      default: "p-3.5 sm:p-4.5",
      lg: "p-4 sm:p-6"
    };
    return /* @__PURE__ */ a(
      "div",
      {
        ref: o,
        className: z(
          "rounded-xl border transition-all font-sans",
          s[t],
          i[r],
          e
        ),
        ...n
      }
    );
  }
);
Te.displayName = "OpenCard";
const Ao = ({
  icon: e,
  title: t,
  subtitle: r,
  actions: n,
  className: o,
  onClick: s
}) => /* @__PURE__ */ a(
  "div",
  {
    onClick: s,
    className: z(
      "flex items-center justify-between gap-3 select-none",
      s && "cursor-pointer hover:opacity-90 transition-opacity",
      o
    ),
    children: [
      /* @__PURE__ */ a("div", { className: "flex items-center gap-3 min-w-0 flex-1", children: [
        e && /* @__PURE__ */ a("div", { className: "shrink-0", children: e }),
        /* @__PURE__ */ a("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ a("div", { className: "text-sm sm:text-base font-semibold text-ha-text tracking-tight truncate", children: t }),
          r && /* @__PURE__ */ a("div", { className: "text-[11px] sm:text-xs text-ha-muted mt-0.5 truncate", children: r })
        ] })
      ] }),
      n && /* @__PURE__ */ a("div", { className: "flex items-center gap-2 shrink-0", children: n })
    ]
  }
), ft = ({
  icon: e,
  title: t,
  badge: r,
  actions: n,
  className: o
}) => /* @__PURE__ */ a(
  "div",
  {
    className: z(
      "flex items-center justify-between gap-2 mb-2.5 select-none",
      o
    ),
    children: [
      /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 text-xs font-bold text-ha-muted uppercase tracking-wider", children: [
        e,
        /* @__PURE__ */ a("span", { children: t }),
        r
      ] }),
      n && /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: n })
    ]
  }
);
function bt(e) {
  return e == null || e === "" || e === "unknown" || e === "None" || e === "—" || e === "N/A" || typeof e == "number" && isNaN(e);
}
const q = ({
  value: e,
  format: t,
  unit: r,
  placeholder: n = "—",
  isMismatch: o = !1,
  mismatchReason: s,
  className: i,
  placeholderClassName: l,
  title: c
}) => {
  if (bt(e))
    return /* @__PURE__ */ a(
      "span",
      {
        className: z("text-ha-muted/60 font-mono select-none tracking-widest", l, i),
        title: c || "No telemetry received from node",
        children: n
      }
    );
  const d = t ? t(e) : e;
  return bt(d) ? /* @__PURE__ */ a(
    "span",
    {
      className: z("text-ha-muted/60 font-mono select-none tracking-widest", l, i),
      title: c || "No telemetry received from node",
      children: n
    }
  ) : /* @__PURE__ */ a(
    "span",
    {
      className: z(
        "inline-flex items-center gap-1",
        o && "text-amber-400 font-semibold",
        i
      ),
      title: o ? s || "Telemetry mismatch detected" : c,
      children: [
        /* @__PURE__ */ a("span", { children: [
          d,
          r ? ` ${r}` : ""
        ] }),
        o && /* @__PURE__ */ a(
          "span",
          {
            className: "inline-block w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse shrink-0",
            title: s || "Mismatch detected"
          }
        )
      ]
    }
  );
}, ie = ({
  icon: e,
  label: t,
  value: r,
  format: n,
  unit: o,
  badge: s,
  subValue: i,
  className: l,
  variant: c = "default"
}) => /* @__PURE__ */ a(
  "div",
  {
    className: z(
      "rounded-xl border p-3 flex flex-col justify-between text-sm transition-colors shadow-xs",
      c === "default" ? "bg-ha-card border-white/[0.06] hover:border-white/[0.12]" : "bg-ha-card-subtle/50 border-white/[0.04] hover:border-white/[0.08]",
      l
    ),
    children: [
      /* @__PURE__ */ a("div", { className: "text-ha-muted text-xs font-medium flex items-center justify-between gap-1 mb-1", children: [
        /* @__PURE__ */ a("span", { className: "flex items-center gap-1.5 truncate", children: [
          e,
          /* @__PURE__ */ a("span", { className: "truncate", children: t })
        ] }),
        s
      ] }),
      /* @__PURE__ */ a("div", { className: "text-ha-text font-semibold text-sm truncate", children: ve(r) && !o && !n ? r : /* @__PURE__ */ a(q, { value: r, format: n, unit: o }) }),
      i && /* @__PURE__ */ a("div", { className: "text-[11px] text-ha-muted font-mono truncate mt-0.5", children: i })
    ]
  }
), Zr = ({
  variant: e = "warning",
  icon: t,
  title: r,
  description: n,
  actions: o,
  className: s
}) => /* @__PURE__ */ a(
  "div",
  {
    className: z(
      "rounded-xl border p-3.5 sm:p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-sans",
      {
        warning: "bg-amber-500/10 border-amber-500/30 text-amber-300",
        error: "bg-rose-500/10 border-rose-500/30 text-rose-300",
        info: "bg-sky-500/10 border-sky-500/30 text-sky-300",
        success: "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
      }[e],
      s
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
), Qr = ({
  source: e = "telemetry",
  tooltip: t,
  className: r
}) => e === "telemetry" || e === "config" ? null : e === "entity" ? /* @__PURE__ */ a(
  "span",
  {
    className: z(
      "inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-sans font-medium uppercase tracking-wider bg-amber-500/10 text-amber-300 border border-amber-500/25 shrink-0 select-none cursor-help",
      r
    ),
    title: t || "Fallback: Sourced from Home Assistant periodic entity (not live RPC telemetry)",
    children: "HA Entity"
  }
) : e === "cached" ? /* @__PURE__ */ a(
  "span",
  {
    className: z(
      "inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-sans font-medium uppercase tracking-wider bg-ha-card-subtle text-ha-muted border border-ha-border shrink-0 select-none cursor-help",
      r
    ),
    title: t || "Cached: Sourced from previous telemetry snapshot",
    children: "Cached"
  }
) : null, Mo = ({
  label: e,
  value: t,
  format: r,
  unit: n,
  isMismatch: o,
  mismatchReason: s,
  placeholder: i = "—",
  status: l = "normal",
  source: c = "telemetry",
  sourceTooltip: d,
  title: m,
  className: h
}) => {
  const p = {
    normal: "text-ha-text",
    success: "text-emerald-400 font-semibold",
    warning: "text-amber-400 font-semibold",
    error: "text-rose-400 font-bold",
    info: "text-sky-300 font-semibold",
    muted: "text-ha-muted"
  };
  return /* @__PURE__ */ a(
    "div",
    {
      className: z(
        "flex items-center justify-between gap-2 text-[11px] leading-relaxed py-0.5 px-1 rounded hover:bg-white/[0.02] transition-colors",
        h
      ),
      title: m,
      children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted shrink-0 select-none", children: e }),
        /* @__PURE__ */ a("div", { className: "flex items-center justify-end gap-1.5 max-w-[70%]", children: [
          /* @__PURE__ */ a(
            "div",
            {
              className: z(
                "font-mono text-right truncate",
                p[l]
              ),
              children: ve(t) && !n && !r ? t : /* @__PURE__ */ a(
                q,
                {
                  value: t,
                  format: r,
                  unit: n,
                  placeholder: i,
                  isMismatch: o,
                  mismatchReason: s
                }
              )
            }
          ),
          /* @__PURE__ */ a(Qr, { source: c, tooltip: d })
        ] })
      ]
    }
  );
}, Yr = ({
  isOnline: e,
  lastSeen: t,
  lastSeenFormatted: r,
  showBanner: n = !0,
  bannerMessage: o = "Device is offline — Hardware actions, telemetry, and differential flashing are paused.",
  className: s,
  children: i,
  ...l
}) => {
  const c = k((m) => m.hass), d = X(() => !t && !r ? null : Rr(t, c, {
    withRelative: !0,
    withDatePrefix: !0,
    fallback: r
  }), [t, r, c]);
  return /* @__PURE__ */ a("div", { className: z("relative space-y-3", s), ...l, children: [
    !e && n && /* @__PURE__ */ a("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-lg bg-ha-card-subtle/90 border border-ha-border text-xs text-ha-muted select-none animate-in fade-in-50 duration-150", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ a(ko, { className: "h-4 w-4 text-amber-400 shrink-0" }),
        /* @__PURE__ */ a("span", { className: "font-sans leading-relaxed", children: o })
      ] }),
      d && /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 text-ha-muted shrink-0 font-mono text-[11px] bg-ha-card px-2.5 py-1 rounded-md border border-ha-border/70 self-start sm:self-auto", children: [
        /* @__PURE__ */ a(Wn, { className: "h-3 w-3 text-amber-400 shrink-0" }),
        /* @__PURE__ */ a("span", { children: [
          "Last seen: ",
          d
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a(
      "div",
      {
        "data-device-offline": !e,
        className: z("transition-all duration-200", !e && "cursor-not-allowed"),
        children: i
      }
    )
  ] });
}, Lt = Xe({}), Fo = ({ open: e, onOpenChange: t, children: r }) => /* @__PURE__ */ a(Lt.Provider, { value: { open: e, onOpenChange: t }, children: r }), Xr = K(({ className: e, ...t }, r) => {
  const { onOpenChange: n } = te(Lt);
  return /* @__PURE__ */ a(
    "div",
    {
      ref: r,
      onClick: () => n?.(!1),
      className: z(
        "fixed inset-0 z-50 bg-black/80 backdrop-blur-xs transition-opacity animate-in fade-in duration-150",
        e
      ),
      ...t
    }
  );
});
Xr.displayName = "DialogOverlay";
const Lo = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
  full: "max-w-6xl"
}, Jr = K(({ className: e, children: t, size: r = "md", overlayClassName: n, ...o }, s) => {
  const { open: i, onOpenChange: l } = te(Lt), c = ln();
  if (G(() => {
    if (!i) return;
    const m = (h) => {
      h.key === "Escape" && l?.(!1);
    };
    return window.addEventListener("keydown", m), () => window.removeEventListener("keydown", m);
  }, [i, l]), !i) return null;
  const d = /* @__PURE__ */ a(
    "div",
    {
      className: z(
        "fixed inset-0 z-50 overflow-y-auto overscroll-contain p-2 sm:p-4 md:p-6 flex min-h-full items-center justify-center",
        n
      ),
      children: [
        /* @__PURE__ */ a(Xr, {}),
        /* @__PURE__ */ a(
          "div",
          {
            ref: s,
            role: "dialog",
            "aria-modal": "true",
            className: z(
              "relative z-50 flex flex-col w-full my-auto min-h-0",
              // Responsive max height preventing off-screen overflow on mobile
              "max-h-[calc(100vh-1.5rem)] max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100vh-3rem)] sm:max-h-[calc(100dvh-3rem)]",
              // Size tiers
              Lo[r],
              // Theme styling
              "border border-ha-border bg-ha-card text-ha-text shadow-2xl rounded-2xl sm:rounded-xl",
              // Internal spacing
              "p-4 sm:p-6 gap-3 sm:gap-4",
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
                    /* @__PURE__ */ a(Mt, { className: "h-4 w-4" }),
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
  return c ? Cr(d, c) : d;
});
Jr.displayName = "DialogContent";
const ea = ({
  className: e,
  ...t
}) => /* @__PURE__ */ a(
  "div",
  {
    className: z(
      "flex-1 min-h-0 overflow-y-auto overscroll-contain pr-1 -mr-1",
      e
    ),
    ...t
  }
);
ea.displayName = "DialogBody";
const ta = ({
  className: e,
  ...t
}) => /* @__PURE__ */ a(
  "div",
  {
    className: z(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      e
    ),
    ...t
  }
);
ta.displayName = "DialogHeader";
const ra = ({
  className: e,
  ...t
}) => /* @__PURE__ */ a(
  "div",
  {
    className: z(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      e
    ),
    ...t
  }
);
ra.displayName = "DialogFooter";
const aa = K(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "h2",
  {
    ref: r,
    className: z(
      "text-lg font-semibold leading-none tracking-tight text-foreground",
      e
    ),
    ...t
  }
));
aa.displayName = "DialogTitle";
const na = K(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "p",
  {
    ref: r,
    className: z("text-sm text-muted-foreground", e),
    ...t
  }
));
na.displayName = "DialogDescription";
const et = ({
  open: e,
  onOpenChange: t,
  size: r = "md",
  title: n,
  subtitle: o,
  icon: s,
  iconClassName: i,
  badge: l,
  headerActions: c,
  footer: d,
  children: m,
  className: h,
  bodyClassName: p
}) => /* @__PURE__ */ a(Fo, { open: e, onOpenChange: t, children: /* @__PURE__ */ a(Jr, { size: r, className: z("overflow-hidden", h), children: [
  (n || s || o || c) && /* @__PURE__ */ a(ta, { className: "border-b border-ha-border pb-3 sm:pb-4 text-left", children: /* @__PURE__ */ a("div", { className: "flex flex-wrap items-start justify-between gap-3 pr-8", children: [
    /* @__PURE__ */ a("div", { className: "flex items-start gap-2.5 sm:gap-3 min-w-0", children: [
      s && /* @__PURE__ */ a(
        "div",
        {
          className: z(
            "h-9 w-9 sm:h-10 sm:w-10 rounded-xl shrink-0 flex items-center justify-center border border-ha-border bg-ha-card-subtle text-ha-primary",
            i
          ),
          children: s
        }
      ),
      /* @__PURE__ */ a("div", { className: "min-w-0 space-y-0.5", children: [
        n && /* @__PURE__ */ a(aa, { className: "text-sm sm:text-base font-semibold text-ha-text flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ a("span", { children: n }),
          l
        ] }),
        o && /* @__PURE__ */ a(na, { className: "text-xs text-ha-muted leading-relaxed line-clamp-2 sm:line-clamp-none", children: o })
      ] })
    ] }),
    c && /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 shrink-0 self-center", children: c })
  ] }) }),
  m && /* @__PURE__ */ a(ea, { className: z("py-1", p), children: m }),
  d && /* @__PURE__ */ a(ra, { className: "pt-2 sm:pt-3 border-t border-ha-border", children: d })
] }) }), oa = ({ isAuthentic: e, className: t = "" }) => /* @__PURE__ */ a(
  "span",
  {
    className: `inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md text-[10px] sm:text-[11px] font-mono uppercase font-semibold tracking-wide border ${e ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" : "bg-rose-500/10 text-rose-400 border-rose-500/30"} ${t}`,
    title: e ? "Verified Authentic LinkerLabs Hardware" : "Unverified Hardware",
    children: [
      /* @__PURE__ */ a(we, { className: "h-3 sm:h-3.5 w-3 sm:w-3.5" }),
      /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: e ? "Genuine Hardware" : "Unverified HW" }),
      /* @__PURE__ */ a("span", { className: "sm:hidden", children: e ? "Genuine" : "Unverified" })
    ]
  }
);
function sa(e, t = {}) {
  return t.explicitStatus ? t.explicitStatus : e ? t.hasError ? "error" : t.hasUpdate ? "update" : "online" : "offline";
}
const ia = ({
  isOnline: e,
  hasUpdate: t = !1,
  hasError: r = !1,
  status: n,
  className: o = ""
}) => {
  const s = sa(e, {
    hasError: r,
    hasUpdate: t,
    explicitStatus: n
  });
  return /* @__PURE__ */ a("div", { className: `relative flex items-center justify-center shrink-0 ${o}`, children: [
    s === "error" && /* @__PURE__ */ a("span", { className: "relative flex h-2.5 w-2.5", title: "Error / Diagnostic Fault", children: [
      /* @__PURE__ */ a("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" }),
      /* @__PURE__ */ a("span", { className: "relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500 shadow-sm shadow-rose-500/50" })
    ] }),
    s === "update" && /* @__PURE__ */ a("span", { className: "relative flex h-2.5 w-2.5", title: "Firmware Update Available", children: [
      /* @__PURE__ */ a("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" }),
      /* @__PURE__ */ a("span", { className: "relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500 shadow-sm shadow-amber-500/50" })
    ] }),
    s === "online" && /* @__PURE__ */ a("span", { className: "relative flex h-2.5 w-2.5", title: "Online & Healthy", children: [
      /* @__PURE__ */ a("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }),
      /* @__PURE__ */ a("span", { className: "relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 shadow-sm shadow-emerald-500/50" })
    ] }),
    s === "offline" && /* @__PURE__ */ a(
      "span",
      {
        className: "inline-flex rounded-full h-2.5 w-2.5 bg-ha-muted/80 border border-ha-muted/40",
        title: "Offline"
      }
    )
  ] });
}, Vo = ({
  isOnline: e,
  hasUpdate: t = !1,
  hasError: r = !1,
  status: n,
  showLabel: o = !0,
  className: s = ""
}) => {
  const i = sa(e, {
    hasError: r,
    hasUpdate: t,
    explicitStatus: n
  }), l = {
    error: {
      border: "border-rose-500/30 bg-rose-500/10 text-rose-400",
      label: "Fault"
    },
    update: {
      border: "border-amber-500/30 bg-amber-500/10 text-amber-400",
      label: "Update Available"
    },
    online: {
      border: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
      label: "Online"
    },
    offline: {
      border: "border-ha-border bg-ha-card-subtle text-ha-muted",
      label: "Offline"
    }
  }[i];
  return /* @__PURE__ */ a(
    "div",
    {
      className: `inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium border ${l.border} ${s}`,
      children: [
        /* @__PURE__ */ a(
          ia,
          {
            status: i,
            isOnline: e,
            hasUpdate: t,
            hasError: r
          }
        ),
        o && /* @__PURE__ */ a("span", { className: "font-sans text-[11px] font-medium", children: l.label })
      ]
    }
  );
}, Do = ({ brand: e, className: t = "" }) => /* @__PURE__ */ a(ue, { variant: "brand", className: t, children: /* @__PURE__ */ a(q, { value: e, format: (r) => String(r).toUpperCase() }) }), To = ({ version: e, hasUpdate: t = !1, className: r = "" }) => {
  const n = !bt(e);
  return /* @__PURE__ */ a(
    ue,
    {
      variant: n && t ? "version" : "outline",
      className: z(
        n && t ? "border-amber-500/40 text-amber-300 font-semibold" : "border-ha-border text-ha-text",
        r
      ),
      children: /* @__PURE__ */ a(
        q,
        {
          value: e,
          format: (o) => {
            const s = String(o), l = (s.includes("/") ? s.split("/").pop() : s).replace(/^v/, "");
            return /* @__PURE__ */ a(R, { children: [
              t && /* @__PURE__ */ a(At, { className: "h-2.5 w-2.5 mr-1 text-amber-400 inline" }),
              "v",
              l,
              t && " (Update)"
            ] });
          }
        }
      )
    }
  );
}, zo = ({ scope: e = "brand", className: t = "" }) => {
  const r = e === "brand";
  return /* @__PURE__ */ a(
    "span",
    {
      className: `inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium font-mono uppercase tracking-wide border ${r ? "bg-violet-500/10 text-violet-300 border-violet-500/30" : "bg-sky-500/10 text-sky-300 border-sky-500/30"} ${t}`,
      children: r ? "Brand Patch" : "Fleet Core"
    }
  );
}, Po = ({ stage: e = "pre", className: t = "" }) => {
  const r = (e || "pre").toLowerCase();
  return /* @__PURE__ */ a(
    "span",
    {
      className: `inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono uppercase font-semibold border bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30 ${t}`,
      children: r
    }
  );
}, Ho = ({ slot: e, className: t = "" }) => /* @__PURE__ */ a(ue, { variant: "slot", className: t, children: [
  /* @__PURE__ */ a(Me, { className: "h-2.5 w-2.5 mr-1" }),
  /* @__PURE__ */ a(q, { value: e })
] }), Ro = ({ progress: e, className: t = "" }) => /* @__PURE__ */ a(
  ue,
  {
    variant: "flashing",
    className: `flex items-center gap-1.5 animate-pulse ${t}`,
    children: /* @__PURE__ */ a("span", { children: [
      "Flashing ",
      Math.round(e),
      "%"
    ] })
  }
), Bo = ({ rev: e, className: t = "" }) => /* @__PURE__ */ a(
  "span",
  {
    className: `text-[11px] font-mono px-2 py-0.5 rounded bg-ha-card-subtle text-ha-text border border-ha-border ${t}`,
    children: /* @__PURE__ */ a(q, { value: e })
  }
), Ee = ({
  id: e,
  label: t,
  count: r,
  active: n,
  onClick: o
}) => /* @__PURE__ */ a(
  "button",
  {
    onClick: () => o(e),
    className: `px-3 py-1.5 text-sm rounded-lg font-medium transition-colors flex items-center gap-2 shrink-0 select-none ${n ? "bg-sky-500 text-white shadow-sm" : "bg-ha-bg text-ha-muted hover:text-ha-text border border-ha-border"}`,
    children: [
      /* @__PURE__ */ a("span", { children: t }),
      /* @__PURE__ */ a(
        "span",
        {
          className: `text-xs px-2 py-0.5 rounded-full ${n ? "bg-white/20 text-white font-semibold" : "bg-ha-card-subtle text-ha-text"}`,
          children: r
        }
      )
    ]
  }
);
function Eo(e) {
  const t = e.telemetry, r = e.advanced_telemetry || {}, n = e.installed_version ? e.installed_version.startsWith("v") ? e.installed_version : `v${e.installed_version}` : void 0, o = t?.static?.commitHash || (r.commit && r.commit !== "unknown" ? String(r.commit).slice(0, 7) : r.git_commit && r.git_commit !== "unknown" ? String(r.git_commit).slice(0, 7) : void 0), s = e.brand ? ut(e.brand) : void 0, i = t?.live?.hvacLibVersion || r.hvac_lib_version || r.driver_lib, l = i ? `v${i}` : void 0, c = t?.live?.wifiRssi ?? r.wifi_rssi ?? r.initial_rssi ?? null, d = Hr(c), m = t?.live?.uptimeSeconds ?? r.uptime_s ?? null, h = Pr(m);
  return {
    displayVersion: n,
    commitHash: o,
    friendlyBrand: s,
    hvacDriverDisplay: l,
    wifiSignal: d,
    uptime: h
  };
}
function jo(e) {
  return X(() => Eo(e), [e]);
}
const Oo = ({
  node: e
}) => {
  const t = Br(e), { voltage: r, bus: n, silicon: o, network: s, hasAlert: i, alertMessages: l } = t, c = jo(e), { hasUpdate: d, targetVersion: m } = St(e);
  return /* @__PURE__ */ a("div", { className: "space-y-4", children: [
    i && /* @__PURE__ */ a(
      Zr,
      {
        variant: "error",
        icon: /* @__PURE__ */ a(Je, { className: "h-4 w-4 text-rose-400" }),
        title: "Hardware Diagnostics Alert:",
        description: /* @__PURE__ */ a("div", { className: "flex flex-wrap gap-x-4 gap-y-1", children: l.map((h, p) => /* @__PURE__ */ a("span", { children: [
          "• ",
          h
        ] }, p)) })
      }
    ),
    /* @__PURE__ */ a("div", { children: [
      /* @__PURE__ */ a(
        ft,
        {
          icon: /* @__PURE__ */ a(we, { className: "h-3.5 w-3.5 text-sky-400" }),
          title: "Hardware & Firmware Identity"
        }
      ),
      /* @__PURE__ */ a("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-3", children: [
        /* @__PURE__ */ a(
          ie,
          {
            icon: /* @__PURE__ */ a(Ve, { className: "h-3.5 w-3.5 text-sky-400" }),
            label: "HVAC Firmware Engine",
            badge: e.brand ? /* @__PURE__ */ a("span", { className: "font-mono text-[11px] uppercase font-semibold px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/25", children: e.brand }) : void 0,
            value: /* @__PURE__ */ a("span", { className: "font-bold", children: /* @__PURE__ */ a(q, { value: c.friendlyBrand }) }),
            subValue: /* @__PURE__ */ a("span", { children: [
              "Driver:",
              " ",
              /* @__PURE__ */ a(
                "span",
                {
                  className: c.hvacDriverDisplay ? "text-sky-300 font-medium" : "text-ha-muted",
                  children: /* @__PURE__ */ a(q, { value: c.hvacDriverDisplay })
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ a(
          ie,
          {
            icon: /* @__PURE__ */ a(Jn, { className: "h-3.5 w-3.5 text-purple-400" }),
            label: "OpenHVAC Firmware",
            badge: /* @__PURE__ */ a("span", { className: "font-mono text-[11px] px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20 font-medium", children: e.latest_release_info?.is_prerelease ? "Pre-release" : "Release" }),
            value: /* @__PURE__ */ a("div", { className: "flex items-baseline gap-1.5", children: [
              /* @__PURE__ */ a("span", { className: "font-bold", children: /* @__PURE__ */ a(q, { value: c.displayVersion }) }),
              d && /* @__PURE__ */ a("span", { className: "text-[11px] font-sans font-medium text-amber-400", children: [
                "(Update: ",
                m,
                ")"
              ] })
            ] }),
            subValue: /* @__PURE__ */ a("span", { children: [
              "Commit: ",
              /* @__PURE__ */ a("span", { className: "text-ha-text font-medium", children: /* @__PURE__ */ a(q, { value: c.commitHash }) })
            ] })
          }
        ),
        /* @__PURE__ */ a(
          ie,
          {
            icon: /* @__PURE__ */ a(Me, { className: "h-3.5 w-3.5 text-emerald-400" }),
            label: "PCB Revision",
            badge: /* @__PURE__ */ a("span", { className: "font-mono text-[11px] px-2 py-0.5 rounded bg-ha-card-subtle text-ha-text border border-ha-border font-medium", children: /* @__PURE__ */ a(q, { value: e.board_rev }) }),
            value: e.model,
            subValue: /* @__PURE__ */ a("span", { children: [
              "MAC: ",
              /* @__PURE__ */ a("span", { className: "text-ha-text font-medium", children: /* @__PURE__ */ a(q, { value: e.mac }) }),
              o.dieTemp && /* @__PURE__ */ a(R, { children: [
                " • ",
                /* @__PURE__ */ a("span", { className: "text-ha-text font-medium", children: o.dieTemp })
              ] })
            ] })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ a("div", { children: [
      /* @__PURE__ */ a(
        ft,
        {
          icon: /* @__PURE__ */ a(ye, { className: "h-3.5 w-3.5 text-sky-400" }),
          title: "Pre-Flight System & Safety Readiness"
        }
      ),
      /* @__PURE__ */ a("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3", children: [
        /* @__PURE__ */ a(
          ie,
          {
            icon: /* @__PURE__ */ a(
              Ft,
              {
                className: `h-3.5 w-3.5 ${r.isFault || r.health.status === "critical" ? "text-rose-400" : "text-emerald-400"}`
              }
            ),
            label: "MCU Rail Voltage",
            value: /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ a(q, { value: r.raw }),
              e.is_online !== !1 && r.raw && r.health.label && /* @__PURE__ */ a(
                "span",
                {
                  className: `text-[11px] px-1.5 py-0.5 rounded font-sans font-semibold border ${r.isFault || r.health.status === "critical" ? "bg-rose-500/20 text-rose-300 border-rose-500/30" : r.health.status === "warning" && r.health.label !== "OK" ? "bg-amber-500/20 text-amber-300 border-amber-500/30" : "bg-emerald-500/10 text-emerald-400 border-emerald-500/25"}`,
                  children: r.health.label
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ a(
          ie,
          {
            icon: /* @__PURE__ */ a(Co, { className: `h-3.5 w-3.5 ${s.wifiSignal.color}` }),
            label: "Wi-Fi & LAN",
            badge: s.isWifiFallback ? /* @__PURE__ */ a(Qr, { source: "entity" }) : void 0,
            value: s.wifiSignal.raw ? /* @__PURE__ */ a("span", { className: s.wifiSignal.color, children: s.wifiSignal.label }) : /* @__PURE__ */ a(q, { value: null }),
            subValue: `${s.host}:${s.port}`
          }
        ),
        /* @__PURE__ */ a(
          ie,
          {
            icon: /* @__PURE__ */ a(Me, { className: "h-3.5 w-3.5 text-sky-400" }),
            label: "Boot Partition",
            value: /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ a("span", { className: "text-sky-400 font-bold", children: /* @__PURE__ */ a(q, { value: o.activeSlot }) }),
              e.flash_status === "verifying" && /* @__PURE__ */ a("span", { className: "text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/25 animate-pulse", children: "TRIAL" })
            ] }),
            subValue: o.activeSlot === "ota_0" ? "Target: ota_1" : o.activeSlot === "ota_1" ? "Target: ota_0" : void 0
          }
        ),
        /* @__PURE__ */ a(
          ie,
          {
            icon: /* @__PURE__ */ a(
              zn,
              {
                className: `h-3.5 w-3.5 ${n.isHealthy ? "text-emerald-400" : n.cableDisconnected ? "text-rose-400" : "text-ha-muted"}`
              }
            ),
            label: "HVAC Bus Cable",
            value: n.cableDisconnected ? /* @__PURE__ */ a("span", { className: "text-rose-400 font-semibold", children: "Disconnected" }) : n.polarityReversed ? /* @__PURE__ */ a("span", { className: "text-amber-400 font-semibold", children: "Inverted" }) : n.isHealthy ? /* @__PURE__ */ a("span", { className: "text-emerald-400 flex items-center gap-1 font-sans font-medium", children: [
              /* @__PURE__ */ a(we, { className: "h-3.5 w-3.5" }),
              "Active"
            ] }) : /* @__PURE__ */ a(q, { value: null }),
            subValue: n.port || s.uptime || void 0
          }
        )
      ] })
    ] })
  ] });
}, Uo = Or(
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
        flash: "bg-ha-primary text-white font-medium shadow-sm hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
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
), B = K(
  ({
    className: e,
    variant: t,
    size: r,
    isLoading: n = !1,
    loadingText: o,
    leftIcon: s,
    rightIcon: i,
    children: l,
    disabled: c,
    ...d
  }, m) => /* @__PURE__ */ a(
    "button",
    {
      ref: m,
      disabled: c || n,
      "aria-busy": n,
      className: z(Uo({ variant: t, size: r, className: e })),
      ...d,
      children: n ? /* @__PURE__ */ a(R, { children: [
        /* @__PURE__ */ a(J, { className: "h-3.5 w-3.5 animate-spin shrink-0 mr-1.5" }),
        /* @__PURE__ */ a("span", { children: o || l })
      ] }) : /* @__PURE__ */ a(R, { children: [
        s && /* @__PURE__ */ a("span", { className: "mr-1.5 shrink-0 inline-flex items-center", children: s }),
        l,
        i && /* @__PURE__ */ a("span", { className: "ml-1.5 shrink-0 inline-flex items-center", children: i })
      ] })
    }
  )
);
B.displayName = "Button";
const ze = Xe({
  open: !1,
  setOpen: () => {
  }
}), la = ({ value: e, onValueChange: t, disabled: r, children: n }) => {
  const [o, s] = E(!1);
  return /* @__PURE__ */ a(
    ze.Provider,
    {
      value: {
        value: e,
        onValueChange: t,
        open: o,
        setOpen: s,
        disabled: r
      },
      children: /* @__PURE__ */ a("div", { className: "relative w-full", children: n })
    }
  );
}, ca = ({ placeholder: e, children: t }) => {
  const { value: r } = te(ze);
  return /* @__PURE__ */ a("span", { className: "truncate block font-medium", children: t || r || e || "Select option..." });
}, Vt = K(({ className: e, children: t, ...r }, n) => {
  const { open: o, setOpen: s, disabled: i } = te(ze);
  return /* @__PURE__ */ a(
    "button",
    {
      ref: n,
      type: "button",
      disabled: i,
      onClick: () => !i && s(!o),
      className: z(
        "flex h-10 w-full items-center justify-between rounded-lg border border-ha-border bg-ha-card px-3.5 py-2 text-sm text-ha-text shadow-sm placeholder:text-ha-muted/60 focus:outline-none focus:ring-1 focus:ring-sky-500 disabled:cursor-not-allowed disabled:opacity-50",
        e
      ),
      ...r,
      children: [
        /* @__PURE__ */ a("div", { className: "flex-1 text-left truncate", children: t }),
        /* @__PURE__ */ a(
          $t,
          {
            className: z(
              "h-4 w-4 opacity-60 ml-2 shrink-0 transition-transform duration-150",
              o && "rotate-180"
            )
          }
        )
      ]
    }
  );
});
Vt.displayName = "SelectTrigger";
const Dt = K(({ className: e, children: t, ...r }, n) => {
  const { open: o, setOpen: s } = te(ze), i = he(null);
  return G(() => {
    if (!o) return;
    const l = (d) => {
      const m = d.composedPath();
      if (i.current && !m.includes(i.current)) {
        const h = i.current.parentElement;
        (!h || !m.includes(h)) && s(!1);
      }
    }, c = (d) => {
      d.key === "Escape" && s(!1);
    };
    return window.addEventListener("pointerdown", l), window.addEventListener("keydown", c), () => {
      window.removeEventListener("pointerdown", l), window.removeEventListener("keydown", c);
    };
  }, [o, s]), o ? /* @__PURE__ */ a(
    "div",
    {
      ref: (l) => {
        i.current = l, typeof n == "function" ? n(l) : n && (n.current = l);
      },
      className: z(
        "absolute top-full left-0 mt-1.5 z-50 w-full min-w-[8rem] max-h-64 overflow-y-auto rounded-lg border border-ha-border bg-ha-card text-ha-text shadow-2xl p-1.5 animate-in fade-in zoom-in-95 duration-100",
        e
      ),
      ...r,
      children: t
    }
  ) : null;
});
Dt.displayName = "SelectContent";
const Io = K(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "div",
  {
    ref: r,
    className: z(
      "px-3 py-1.5 text-xs font-semibold text-ha-muted",
      e
    ),
    ...t
  }
));
Io.displayName = "SelectLabel";
const Ge = K(({ className: e, children: t, value: r, ...n }, o) => {
  const { value: s, onValueChange: i, setOpen: l } = te(ze), c = s === r;
  return /* @__PURE__ */ a(
    "div",
    {
      ref: o,
      role: "option",
      "aria-selected": c,
      onClick: () => {
        i?.(r), l(!1);
      },
      className: z(
        "relative flex w-full cursor-pointer select-none items-center rounded-md py-2 pl-3 pr-8 text-sm outline-none hover:bg-ha-card-subtle hover:text-ha-text transition-colors",
        c && "bg-ha-card-subtle text-ha-primary font-semibold",
        e
      ),
      ...n,
      children: [
        /* @__PURE__ */ a("span", { className: "truncate", children: t }),
        c && /* @__PURE__ */ a("span", { className: "absolute right-2.5 flex h-4 w-4 items-center justify-center", children: /* @__PURE__ */ a(Le, { className: "h-4 w-4 text-sky-400" }) })
      ]
    }
  );
});
Ge.displayName = "SelectItem";
const qo = K(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "div",
  {
    ref: r,
    className: z("-mx-1 my-1 h-px bg-ha-border", e),
    ...t
  }
));
qo.displayName = "SelectSeparator";
const Wo = ({
  selectedBrand: e,
  availableBrands: t,
  brandDescriptorsMap: r = {},
  disabled: n = !1,
  onBrandChange: o
}) => {
  const s = Q.useMemo(() => {
    const l = t.length > 0 ? t : [e];
    return Array.from(new Set(l));
  }, [t, e]), i = r[e.toLowerCase()] || ut(e);
  return /* @__PURE__ */ a("div", { children: [
    /* @__PURE__ */ a("label", { className: "text-xs font-semibold text-ha-muted mb-1.5 block", children: "HVAC Protocol Engine" }),
    /* @__PURE__ */ a(
      la,
      {
        value: e,
        disabled: n,
        onValueChange: o,
        children: [
          /* @__PURE__ */ a(Vt, { children: /* @__PURE__ */ a(ca, { placeholder: "Select HVAC brand", children: i }) }),
          /* @__PURE__ */ a(Dt, { children: s.map((l) => /* @__PURE__ */ a(Ge, { value: l, children: r[l.toLowerCase()] || ut(l) }, l)) })
        ]
      }
    )
  ] });
}, Ko = ({
  selectedVersion: e,
  versionOptions: t,
  latestVersion: r,
  disabled: n = !1,
  onVersionChange: o,
  onViewChangelog: s
}) => {
  const i = t.length > 0, { stableVersions: l, prereleaseVersions: c } = Q.useMemo(() => {
    const u = [], f = [];
    return t.forEach((g) => {
      (g.includes("/") ? g.split("/").pop() : g).includes("-") ? f.push(g) : u.push(g);
    }), { stableVersions: u, prereleaseVersions: f };
  }, [t]), d = e && t.includes(e) ? e : i ? t[0] : "", m = d.includes("/") ? d.split("/").pop() : d, h = m.includes("-");
  return /* @__PURE__ */ a("div", { children: [
    /* @__PURE__ */ a("div", { className: "flex items-center justify-between mb-1.5", children: [
      /* @__PURE__ */ a("label", { className: "text-xs font-semibold text-ha-muted block", children: "Target Release" }),
      i && s && /* @__PURE__ */ a(
        "button",
        {
          type: "button",
          onClick: () => s(d),
          className: "text-[11px] text-sky-400 hover:text-sky-300 font-medium flex items-center gap-1 transition-colors hover:underline cursor-pointer",
          children: [
            /* @__PURE__ */ a(De, { className: "h-3 w-3" }),
            /* @__PURE__ */ a("span", { children: "Changelog" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ a(
      la,
      {
        value: i ? d : "",
        disabled: n || !i,
        onValueChange: o,
        children: [
          /* @__PURE__ */ a(Vt, { className: i ? "" : "opacity-60 bg-ha-bg/40", children: /* @__PURE__ */ a(ca, { placeholder: "No release on Git", children: i && m ? /* @__PURE__ */ a("span", { children: [
            m,
            " ",
            h ? "(Pre-release)" : ""
          ] }) : /* @__PURE__ */ a("span", { className: "text-ha-muted/50 italic font-normal", children: "No release available on Git" }) }) }),
          /* @__PURE__ */ a(Dt, { children: i ? /* @__PURE__ */ a(R, { children: [
            l.length === 0 ? /* @__PURE__ */ a("div", { className: "px-2.5 py-1.5 text-[11px] text-ha-muted/50 font-mono italic border-b border-ha-border/40", children: "No major release yet" }) : l.map((u) => {
              const f = u.includes("/") ? u.split("/").pop() : u;
              return /* @__PURE__ */ a(Ge, { value: u, children: [
                /* @__PURE__ */ a("span", { className: "font-mono", children: f }),
                /* @__PURE__ */ a("span", { className: "text-xs text-ha-muted ml-2 font-normal", children: "(Stable)" }),
                (u === r || f === r) && /* @__PURE__ */ a("span", { className: "ml-1.5 text-[11px] text-emerald-400 font-semibold font-sans", children: "(Latest)" })
              ] }, u);
            }),
            c.length > 0 && /* @__PURE__ */ a(R, { children: [
              /* @__PURE__ */ a("div", { className: "px-2.5 pt-2 pb-1 text-[10px] font-semibold text-fuchsia-400 uppercase tracking-wider font-mono", children: "Pre-releases" }),
              c.map((u) => {
                const f = u.includes("/") ? u.split("/").pop() : u;
                return /* @__PURE__ */ a(Ge, { value: u, children: [
                  /* @__PURE__ */ a("span", { className: "font-mono text-fuchsia-300", children: f }),
                  /* @__PURE__ */ a("span", { className: "text-xs text-fuchsia-400/80 ml-2 font-normal", children: "(Pre-release)" }),
                  (u === r || f === r) && /* @__PURE__ */ a("span", { className: "ml-1.5 text-[11px] text-emerald-400 font-semibold font-sans", children: "(Latest)" })
                ] }, u);
              })
            ] })
          ] }) : /* @__PURE__ */ a("div", { className: "p-3 text-center text-xs text-ha-muted/60 italic font-mono", children: "No firmware release published on Git yet" }) })
        ]
      }
    )
  ] });
}, Tt = K(
  ({ className: e, value: t = 0, ...r }, n) => /* @__PURE__ */ a(
    "div",
    {
      ref: n,
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": t,
      className: z(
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
Tt.displayName = "Progress";
const Go = ({
  isOnline: e,
  isFlashing: t,
  isSubmitting: r,
  hasReleases: n,
  isIdentical: o,
  progress: s,
  statusMessage: i,
  buttonLabel: l,
  selectedVersion: c,
  onFlash: d
}) => {
  if (t)
    return /* @__PURE__ */ a("div", { className: "rounded-lg bg-ha-card border border-sky-500/30 p-3.5 space-y-2.5", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center justify-between text-sm font-medium text-sky-300", children: [
        /* @__PURE__ */ a("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ a("span", { className: "h-2.5 w-2.5 rounded-full bg-sky-400 animate-ping" }),
          /* @__PURE__ */ a("span", { children: i || "Streaming binary over LAN..." })
        ] }),
        /* @__PURE__ */ a("span", { className: "font-mono font-semibold", children: [
          Math.round(s),
          "%"
        ] })
      ] }),
      /* @__PURE__ */ a(Tt, { value: s, className: "h-2.5" })
    ] });
  const m = c ? c.split("/").pop() : "", h = l || (e ? r ? "Initiating OTA..." : n ? o ? "Re-flash Selected Firmware" : m ? `Flash Firmware (${m})` : "Flash Differential Firmware" : "No Release Available" : "Device Offline");
  return /* @__PURE__ */ a("div", { className: "space-y-2 pt-1", children: [
    /* @__PURE__ */ a("div", { className: "flex items-center gap-3", children: /* @__PURE__ */ a(
      B,
      {
        size: "sm",
        onClick: d,
        disabled: !e || r || !n,
        className: "h-10 px-4 text-sm font-medium flex items-center gap-2 bg-sky-600 hover:bg-sky-500 text-white shadow-sm transition-all",
        children: [
          /* @__PURE__ */ a(qr, { className: "h-4 w-4" }),
          /* @__PURE__ */ a("span", { children: h })
        ]
      }
    ) }),
    !n && /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted/60 flex items-center gap-1.5 italic font-sans pt-0.5", children: [
      /* @__PURE__ */ a(Ir, { className: "h-3.5 w-3.5 text-ha-muted/50 shrink-0" }),
      /* @__PURE__ */ a("span", { children: "No compiled firmware binaries have been published on GitHub for this brand yet." })
    ] })
  ] });
}, Zo = ({
  isPrerelease: e,
  errorMessage: t,
  onViewChangelog: r
}) => t ? /* @__PURE__ */ a("div", { className: "p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-center gap-2", children: [
  /* @__PURE__ */ a(Ir, { className: "h-4 w-4 shrink-0 text-rose-400" }),
  /* @__PURE__ */ a("span", { children: t })
] }) : e ? /* @__PURE__ */ a("div", { className: "p-2.5 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/25 text-fuchsia-300 text-xs flex flex-wrap items-center justify-between gap-2 font-sans", children: [
  /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ a(Je, { className: "h-3.5 w-3.5 shrink-0 text-fuchsia-400" }),
    /* @__PURE__ */ a("span", { children: "Experimental pre-release build. Active telemetry guards and dual-partition OTA rollback protection enabled." })
  ] }),
  r && /* @__PURE__ */ a(
    "button",
    {
      type: "button",
      onClick: r,
      className: "inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 font-medium underline underline-offset-2 shrink-0 cursor-pointer",
      children: [
        /* @__PURE__ */ a(De, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { children: "View Changelog" })
      ]
    }
  )
] }) : null, Qo = ({
  currentBrand: e,
  currentVersion: t,
  latestVersion: r,
  availableBrands: n,
  availableBrandDescriptors: o,
  availableVersions: s,
  brandAvailableVersions: i,
  isOnline: l,
  isFlashing: c,
  progress: d,
  statusMessage: m,
  selectedBrand: h,
  selectedVersion: p,
  isSubmitting: u,
  errorMessage: f,
  onBrandChange: g,
  onVersionChange: _,
  onFlash: w,
  onViewChangelog: v,
  buttonLabel: b,
  compact: N = !1
}) => {
  const y = !!(e && t && h.toLowerCase() === e.toLowerCase() && p.toLowerCase() === t.toLowerCase()), P = Q.useMemo(() => {
    const S = {};
    return o?.forEach((V) => {
      S[V.key.toLowerCase()] = V.label;
    }), S;
  }, [o]), C = Q.useMemo(() => {
    const S = h.toLowerCase();
    return i && Array.isArray(i[S]) ? i[S] : e && S === e.toLowerCase() ? s || [] : [];
  }, [i, h, e, s]), L = C.length > 0, H = p ? p.includes("-") : !1;
  return Q.useEffect(() => {
    L ? (!p || !C.includes(p)) && _(C[0]) : p && _("");
  }, [L, C, p, _]), /* @__PURE__ */ a("div", { className: "space-y-3.5 font-sans", children: [
    !N && /* @__PURE__ */ a(
      ft,
      {
        icon: /* @__PURE__ */ a(Ve, { className: "h-4 w-4 text-sky-400" }),
        title: "Firmware Lifecycle & Differential Flashing",
        className: "mb-1.5"
      }
    ),
    /* @__PURE__ */ a("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
      /* @__PURE__ */ a(
        Wo,
        {
          selectedBrand: h,
          availableBrands: n,
          brandDescriptorsMap: P,
          disabled: c || u,
          onBrandChange: g
        }
      ),
      /* @__PURE__ */ a(
        Ko,
        {
          selectedVersion: p,
          versionOptions: C,
          latestVersion: r ?? void 0,
          disabled: c || u,
          onVersionChange: _,
          onViewChangelog: v
        }
      )
    ] }),
    /* @__PURE__ */ a(
      Zo,
      {
        isPrerelease: H,
        errorMessage: f,
        onViewChangelog: v && p ? () => v(p) : void 0
      }
    ),
    /* @__PURE__ */ a(
      Go,
      {
        isOnline: l,
        isFlashing: c,
        isSubmitting: u,
        hasReleases: L,
        isIdentical: y,
        progress: d,
        statusMessage: m,
        buttonLabel: b,
        selectedVersion: p,
        onFlash: w
      }
    )
  ] });
}, da = Qo, Yo = () => {
  const e = k((b) => b.fleetSummary), t = k((b) => b.fleetNodes), r = k((b) => b.isRefreshing), n = k((b) => b.refreshFleet), o = k((b) => b.setActiveModal), s = k((b) => b.batchFlash);
  e?.brand_versions;
  const i = Object.keys(e?.brands || {}), l = i.length === 1, c = l ? i[0] : null, m = !!k((b) => b.mockAllUpdatesAvailable), h = !!(e?.has_stable_release || e?.latest_stable_version || t.some((b) => !!b.latest_stable_version) || m), p = e?.latest_stable_version || t.find((b) => !!b.latest_stable_version)?.latest_stable_version || (m ? "v1.0.0" : null), u = p ? p.includes("/") ? p.split("/").pop() : p : null, f = h || m ? t.filter(
    (b) => m || !!b.latest_stable_version && Ct(b.installed_version, b.latest_stable_version)
  ) : [], g = f.length, _ = h && t.length > 0 && g === 0, w = Array.from(
    new Set(f.filter((b) => b.brand).map((b) => b.brand.toUpperCase()))
  ), v = () => {
    const N = t[0] || {
      entry_id: "fleet_latest",
      node_id: "fleet_latest",
      name: "OpenHVAC Fleet",
      installed_version: u,
      latest_version: u,
      brand: c
    };
    o("changelog", N);
  };
  return /* @__PURE__ */ a(
    Te,
    {
      variant: g > 0 ? "warning" : "default",
      padding: "default",
      className: "transition-all duration-200",
      children: /* @__PURE__ */ a("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4", children: [
        /* @__PURE__ */ a("div", { className: "flex items-start sm:items-center gap-3 sm:gap-3.5 min-w-0", children: [
          /* @__PURE__ */ a(
            "div",
            {
              className: `h-9 w-9 sm:h-11 sm:w-11 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 border ${g > 0 ? "bg-amber-500/15 border-amber-500/30 text-amber-400" : h ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : "bg-ha-card-subtle border-ha-border text-ha-muted"}`,
              children: g > 0 ? /* @__PURE__ */ a(On, { className: "h-5 w-5 sm:h-6 sm:w-6" }) : /* @__PURE__ */ a(Ae, { className: "h-5 w-5 sm:h-6 sm:w-6" })
            }
          ),
          /* @__PURE__ */ a("div", { className: "min-w-0", children: [
            /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2", children: [
              /* @__PURE__ */ a("h2", { className: "text-sm sm:text-base font-bold text-ha-text tracking-tight flex items-center gap-1.5 sm:gap-2", children: [
                /* @__PURE__ */ a("span", { children: "Fleet Firmware" }),
                h && u ? l && c && /* @__PURE__ */ a("span", { className: "font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-400 border border-sky-500/30 font-medium", children: [
                  c.toUpperCase(),
                  " • ",
                  u
                ] }) : /* @__PURE__ */ a("span", { className: "font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full bg-ha-card-subtle text-ha-muted border border-ha-border font-medium", children: "No Stable Release" })
              ] }),
              h ? /* @__PURE__ */ a("span", { className: "font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full border font-medium bg-ha-card-subtle text-ha-text border-ha-border", children: "Stable Channel" }) : /* @__PURE__ */ a("span", { className: "font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full border font-medium bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30", children: "Pre-release Testing" }),
              g > 0 ? /* @__PURE__ */ a("span", { className: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/30", children: [
                /* @__PURE__ */ a(Je, { className: "h-3 w-3" }),
                /* @__PURE__ */ a("span", { children: [
                  g,
                  " ",
                  g === 1 ? "Node" : "Nodes",
                  " Outdated"
                ] })
              ] }) : h && _ ? /* @__PURE__ */ a("span", { className: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30", children: [
                /* @__PURE__ */ a(Ae, { className: "h-3 w-3" }),
                /* @__PURE__ */ a("span", { children: "All Up to Date" })
              ] }) : /* @__PURE__ */ a("span", { className: "hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-ha-card-subtle text-ha-muted border border-ha-border", children: "No Major Release Yet" })
            ] }),
            /* @__PURE__ */ a("p", { className: "text-xs sm:text-sm text-ha-muted mt-1 leading-relaxed", children: g > 0 ? /* @__PURE__ */ a("span", { children: [
              "Differential OTA update ready for",
              " ",
              /* @__PURE__ */ a("strong", { className: "text-ha-text font-semibold", children: w.join(", ") }),
              ". Controllers can be updated over LAN without losing calibration."
            ] }) : h ? /* @__PURE__ */ a("span", { children: "Your OpenHVAC controllers are running the verified stable release with active telemetry guards." }) : /* @__PURE__ */ a("span", { children: "No production stable release on GitHub yet. Individual controllers can be tested with pre-release builds below." }) })
          ] })
        ] }),
        /* @__PURE__ */ a("div", { className: "grid grid-cols-2 gap-2 w-full sm:w-auto sm:flex sm:items-center sm:gap-2.5 shrink-0 pt-1 sm:pt-0", children: [
          /* @__PURE__ */ a(
            B,
            {
              variant: "outline",
              size: "sm",
              onClick: v,
              className: "h-9 px-3 sm:px-3.5 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
              children: [
                /* @__PURE__ */ a(De, { className: "h-4 w-4 text-sky-400 shrink-0" }),
                /* @__PURE__ */ a("span", { className: "truncate", children: "Changelog" })
              ]
            }
          ),
          /* @__PURE__ */ a(
            B,
            {
              variant: "outline",
              size: "sm",
              disabled: r,
              onClick: () => n(),
              className: "h-9 px-3 sm:px-3.5 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
              children: [
                /* @__PURE__ */ a(
                  Kr,
                  {
                    className: `h-4 w-4 text-sky-400 shrink-0 ${r ? "animate-spin" : ""}`
                  }
                ),
                /* @__PURE__ */ a("span", { className: "truncate", children: r ? "Checking..." : "Check Updates" })
              ]
            }
          ),
          g > 0 && u && /* @__PURE__ */ a(
            B,
            {
              size: "sm",
              onClick: () => s(u),
              className: "col-span-2 sm:col-span-1 h-9 px-4 text-xs sm:text-sm bg-amber-600 hover:bg-amber-500 text-white font-medium flex items-center justify-center gap-2 shadow-sm transition-colors",
              children: [
                /* @__PURE__ */ a(At, { className: "h-4 w-4 shrink-0" }),
                /* @__PURE__ */ a("span", { children: [
                  "Update Fleet (",
                  g,
                  ")"
                ] })
              ]
            }
          )
        ] })
      ] })
    }
  );
}, tr = 233, rr = 2882360370, Xo = 1330140739, Jo = 1984 * 1024, es = ["linkerlabs.openhvac", "openhvac"];
function le(e, t, r) {
  const n = [];
  for (let o = 0; o < r; o++) {
    const s = e.getUint8(t + o);
    if (s === 0) break;
    n.push(s);
  }
  return String.fromCharCode(...n).trim();
}
async function ts(e) {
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
  if (t > Jo)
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
  const r = Math.min(t, 256 * 1024), o = await e.slice(0, r).arrayBuffer(), s = new DataView(o), i = s.getUint8(0);
  if (i !== tr)
    return {
      isValid: !1,
      projectName: "unknown",
      version: "unknown",
      brand: "unknown",
      buildTimestamp: "unknown",
      idfVersion: "unknown",
      elfSha256: "—",
      fileSize: t,
      rejectionReason: `Invalid ESP32 image header: expected magic byte 0x${tr.toString(16).toUpperCase()}, found 0x${i.toString(16).toUpperCase()}.`
    };
  let l = -1;
  const c = r - 176;
  for (let b = 32; b <= c; b += 4)
    if (s.getUint32(b, !0) === rr) {
      l = b;
      break;
    }
  if (l === -1) {
    for (let b = 0; b <= c; b++)
      if (s.getUint32(b, !0) === rr) {
        l = b;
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
  const d = le(s, l + 16, 32), m = le(s, l + 48, 32), h = le(s, l + 80, 16), p = le(s, l + 96, 16), u = le(s, l + 112, 32);
  let f = "";
  for (let b = 0; b < 32; b++) {
    const N = s.getUint8(l + 144 + b);
    f += N.toString(16).padStart(2, "0");
  }
  const g = m.toLowerCase();
  if (!es.some(
    (b) => g === b || g.startsWith(`${b}.`) || g.startsWith(`${b}-`)
  ))
    return {
      isValid: !1,
      projectName: m || "unknown",
      version: d || "unknown",
      brand: "unknown",
      buildTimestamp: `${p} ${h}`.trim() || "unknown",
      idfVersion: u || "unknown",
      elfSha256: f,
      fileSize: t,
      rejectionReason: `Foreign project binary rejected ('${m || "unknown"}'). Only official LinkerLabs OpenHVAC firmware ('linkerlabs.openhvac') is allowed.`
    };
  let w = "universal", v = d;
  for (let b = 0; b <= r - 80; b += 4)
    if (s.getUint32(b, !0) === Xo) {
      const N = le(s, b + 8, 16), y = le(s, b + 24, 16);
      N && (w = N), y && (v = y);
      break;
    }
  return {
    isValid: !0,
    projectName: m,
    version: v || "custom",
    brand: w,
    buildTimestamp: `${p} ${h}`.trim() || "unknown",
    idfVersion: u,
    elfSha256: f,
    fileSize: t
  };
}
function rs(e, t) {
  const r = k((y) => y.hass), n = k((y) => y.fetchFleet), [o, s] = E(null), [i, l] = E(null), [c, d] = E(!1), [m, h] = E(!1), [p, u] = E(0), [f, g] = E(null), [_, w] = E(null), v = ge(async (y) => {
    s(y), g(null), w(null), d(!0);
    try {
      const P = await ts(y);
      l(P), P.isValid || g(P.rejectionReason || "Invalid firmware image.");
    } catch (P) {
      const C = P instanceof Error ? P.message : String(P);
      g(`Failed to inspect binary: ${C}`), l(null);
    } finally {
      d(!1);
    }
  }, []), b = ge(() => {
    s(null), l(null), g(null), w(null), u(0), h(!1);
  }, []), N = ge(async () => {
    if (!(!o || !i || !i.isValid || !e || !r)) {
      h(!0), g(null), u(0);
      try {
        const y = r.auth, P = y?.data?.access_token || y?.accessToken || y?._accessToken || "", C = new FormData();
        C.append("file", o, o.name);
        const L = await new Promise((S, V) => {
          const $ = new XMLHttpRequest();
          $.open("POST", "/api/linkerlabs/ota_upload", !0), P && $.setRequestHeader("Authorization", `Bearer ${P}`), $.upload.onprogress = (A) => {
            if (A.lengthComputable) {
              const Z = Math.min(100, Math.round(A.loaded / A.total * 100));
              u(Z);
            }
          }, $.onload = () => {
            if ($.status >= 200 && $.status < 300)
              try {
                const A = JSON.parse($.responseText);
                A.success && A.staging_id ? S(A.staging_id) : V(new Error(A.message || A.error || "Upload failed"));
              } catch {
                V(new Error("Invalid response from server"));
              }
            else
              try {
                const A = JSON.parse($.responseText);
                V(new Error(A.message || A.error || `HTTP ${$.status}`));
              } catch {
                V(new Error(`Server upload rejected with HTTP ${$.status}`));
              }
          }, $.onerror = () => {
            V(new Error("Network connection error during upload"));
          }, $.send(C);
        }), H = await W(r, {
          type: "linkerlabs/fleet/flash_manual",
          entry_id: e.entry_id,
          staging_id: L
        });
        if (!H || H.success === !1)
          throw new Error("Failed to initiate OTA flashing task on node");
        await n(!0), t && t();
      } catch (y) {
        const P = y instanceof Error ? y.message : String(y);
        g(P);
      } finally {
        h(!1);
      }
    }
  }, [o, i, e, r, n, t]);
  return {
    file: o,
    inspection: i,
    isInspecting: c,
    isUploading: m,
    uploadProgress: p,
    error: f,
    successMessage: _,
    handleSelectFile: v,
    handleClear: b,
    handleUploadAndFlash: N
  };
}
function ar(e) {
  if (e === 0) return "0 Bytes";
  const t = 1024, r = ["Bytes", "KB", "MB"], n = Math.floor(Math.log(e) / Math.log(t));
  return `${parseFloat((e / Math.pow(t, n)).toFixed(2))} ${r[n]}`;
}
const as = ({
  open: e,
  onClose: t,
  node: r
}) => {
  const n = he(null), [o, s] = E(!1), i = k((C) => C.expandedNodes), l = k((C) => C.toggleAccordion), {
    file: c,
    inspection: d,
    isInspecting: m,
    isUploading: h,
    uploadProgress: p,
    error: u,
    successMessage: f,
    handleSelectFile: g,
    handleClear: _,
    handleUploadAndFlash: w
  } = rs(r, () => {
    r && !i.has(r.node_id) && l(r.node_id), _(), t();
  });
  if (!r) return null;
  const v = (C) => {
    C.preventDefault(), C.stopPropagation(), s(!0);
  }, b = (C) => {
    C.preventDefault(), C.stopPropagation(), s(!1);
  }, N = (C) => {
    if (C.preventDefault(), C.stopPropagation(), s(!1), C.dataTransfer?.files && C.dataTransfer.files.length > 0) {
      const L = C.dataTransfer.files[0];
      g(L);
    }
  }, y = (C) => {
    const L = C.target;
    L.files && L.files.length > 0 && g(L.files[0]);
  }, P = !c || !d || !d.isValid || m || h || r.is_online === !1;
  return /* @__PURE__ */ a(
    et,
    {
      open: e,
      onOpenChange: (C) => {
        !C && !h && (_(), t());
      },
      size: "md",
      icon: /* @__PURE__ */ a(ht, { className: "h-5 w-5" }),
      iconClassName: "bg-purple-500/10 text-purple-400 border border-purple-500/20",
      title: /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ a("span", { children: "Manual OTA Binary Flasher" }),
        /* @__PURE__ */ a(
          ue,
          {
            variant: "outline",
            className: "font-mono text-[11px] bg-ha-card-subtle text-ha-muted border-ha-border",
            children: r.mac_suffix
          }
        )
      ] }),
      subtitle: /* @__PURE__ */ a("span", { children: [
        "Flash a custom or developer differential ",
        /* @__PURE__ */ a("code", { className: "font-mono text-ha-text font-semibold", children: ".ota.bin" }),
        " directly to ",
        /* @__PURE__ */ a("strong", { children: r.name }),
        " over LAN port 3232."
      ] }),
      footer: /* @__PURE__ */ a("div", { className: "flex items-center justify-between w-full", children: [
        /* @__PURE__ */ a(
          B,
          {
            type: "button",
            variant: "ghost",
            size: "sm",
            onClick: () => {
              _(), t();
            },
            disabled: h,
            className: "text-ha-muted hover:text-ha-text",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ a(
          B,
          {
            type: "button",
            size: "sm",
            onClick: w,
            disabled: P,
            className: "bg-ha-primary hover:bg-ha-primary/90 text-white flex items-center gap-2",
            children: h ? /* @__PURE__ */ a(R, { children: [
              /* @__PURE__ */ a(J, { className: "h-4 w-4 animate-spin shrink-0" }),
              /* @__PURE__ */ a("span", { children: [
                "Uploading to Hub (",
                p,
                "%)..."
              ] })
            ] }) : /* @__PURE__ */ a(R, { children: [
              /* @__PURE__ */ a(ht, { className: "h-4 w-4 shrink-0" }),
              /* @__PURE__ */ a("span", { children: "Upload & Flash Image" })
            ] })
          }
        )
      ] }),
      children: /* @__PURE__ */ a("div", { className: "space-y-4", children: [
        r.is_online === !1 && /* @__PURE__ */ a("div", { className: "rounded-lg bg-rose-500/10 border border-rose-500/30 p-3 text-rose-300 text-xs sm:text-sm flex items-center gap-2.5", children: [
          /* @__PURE__ */ a(_e, { className: "h-4 w-4 text-rose-400 shrink-0" }),
          /* @__PURE__ */ a("span", { children: "Target controller is currently offline. Power on the device to flash." })
        ] }),
        /* @__PURE__ */ a(
          "input",
          {
            ref: n,
            type: "file",
            accept: ".ota.bin",
            onChange: y,
            className: "hidden"
          }
        ),
        !c && /* @__PURE__ */ a(
          "div",
          {
            onDragOver: v,
            onDragLeave: b,
            onDrop: N,
            onClick: () => n.current?.click(),
            className: `border-2 border-dashed rounded-xl p-6 sm:p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-colors ${o ? "border-ha-primary bg-ha-primary/10" : "border-ha-border hover:border-ha-primary/50 bg-ha-card-subtle/40 hover:bg-ha-card-subtle"}`,
            children: [
              /* @__PURE__ */ a("div", { className: "h-12 w-12 rounded-xl bg-ha-card border border-ha-border flex items-center justify-center text-ha-primary mb-3 shadow-inner", children: /* @__PURE__ */ a(qr, { className: "h-6 w-6" }) }),
              /* @__PURE__ */ a("div", { className: "text-sm font-semibold text-ha-text", children: [
                "Drag & drop your firmware image here, or",
                " ",
                /* @__PURE__ */ a("span", { className: "text-ha-primary underline underline-offset-2", children: "browse" })
              ] }),
              /* @__PURE__ */ a("div", { className: "text-xs text-ha-muted mt-1.5 max-w-sm", children: [
                "Supports ESP32 differential ",
                /* @__PURE__ */ a("span", { className: "font-mono text-ha-text font-semibold", children: ".ota.bin" }),
                " images only (maximum 1.98 MB)."
              ] }),
              /* @__PURE__ */ a("div", { className: "mt-4 flex items-center gap-1.5 text-[11px] font-medium text-ha-muted bg-ha-card px-2.5 py-1 rounded-md border border-ha-border", children: [
                /* @__PURE__ */ a(we, { className: "h-3.5 w-3.5 text-sky-400 shrink-0" }),
                /* @__PURE__ */ a("span", { children: "Strict Silicon Gate: Only LinkerLabs OpenHVAC images accepted" })
              ] })
            ]
          }
        ),
        m && /* @__PURE__ */ a("div", { className: "rounded-xl border border-ha-border bg-ha-card-subtle/50 p-6 flex flex-col items-center justify-center text-center", children: [
          /* @__PURE__ */ a(J, { className: "h-6 w-6 text-ha-primary animate-spin mb-2" }),
          /* @__PURE__ */ a("div", { className: "text-sm font-medium text-ha-text", children: "Parsing ESP-IDF Binary Headers..." }),
          /* @__PURE__ */ a("div", { className: "text-xs text-ha-muted mt-0.5", children: "Validating signature and partition bounds" })
        ] }),
        c && !m && d && !d.isValid && /* @__PURE__ */ a("div", { className: "space-y-3", children: [
          /* @__PURE__ */ a("div", { className: "rounded-xl bg-rose-500/10 border border-rose-500/30 p-4 text-rose-300", children: /* @__PURE__ */ a("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ a(_e, { className: "h-5 w-5 text-rose-400 shrink-0 mt-0.5" }),
            /* @__PURE__ */ a("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ a("div", { className: "text-sm font-semibold text-rose-200", children: "Firmware Image Rejected" }),
              /* @__PURE__ */ a("div", { className: "text-xs mt-1 text-rose-300/90 leading-relaxed font-sans", children: d.rejectionReason }),
              /* @__PURE__ */ a("div", { className: "text-[11px] text-rose-400 mt-2 font-mono", children: [
                "File: ",
                c.name,
                " (",
                ar(c.size),
                ")"
              ] })
            ] })
          ] }) }),
          /* @__PURE__ */ a(
            B,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              onClick: _,
              className: "w-full border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle",
              children: "Choose a Different Binary"
            }
          )
        ] }),
        c && !m && d && d.isValid && /* @__PURE__ */ a("div", { className: "space-y-3.5", children: [
          /* @__PURE__ */ a("div", { className: "flex items-center justify-between p-3 rounded-lg bg-ha-card-subtle border border-ha-border", children: [
            /* @__PURE__ */ a("div", { className: "flex items-center gap-2.5 min-w-0", children: [
              /* @__PURE__ */ a("div", { className: "h-8 w-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0", children: /* @__PURE__ */ a(Ae, { className: "h-4 w-4" }) }),
              /* @__PURE__ */ a("div", { className: "min-w-0", children: [
                /* @__PURE__ */ a("div", { className: "text-sm font-semibold text-ha-text truncate", children: c.name }),
                /* @__PURE__ */ a("div", { className: "text-xs text-ha-muted font-mono", children: ar(d.fileSize) })
              ] })
            ] }),
            !h && /* @__PURE__ */ a(
              "button",
              {
                type: "button",
                onClick: _,
                className: "p-1 rounded-md text-ha-muted hover:text-ha-text hover:bg-ha-border/40 transition",
                title: "Remove selected file",
                children: /* @__PURE__ */ a(Mt, { className: "h-4 w-4" })
              }
            )
          ] }),
          /* @__PURE__ */ a("div", { className: "grid grid-cols-2 gap-2 text-xs font-sans", children: [
            /* @__PURE__ */ a("div", { className: "p-2.5 rounded-lg border border-ha-border bg-ha-card", children: [
              /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 text-ha-muted mb-1", children: [
                /* @__PURE__ */ a(we, { className: "h-3.5 w-3.5 text-emerald-400" }),
                /* @__PURE__ */ a("span", { children: "Project Signature" })
              ] }),
              /* @__PURE__ */ a("div", { className: "font-mono font-semibold text-ha-text truncate", children: d.projectName })
            ] }),
            /* @__PURE__ */ a("div", { className: "p-2.5 rounded-lg border border-ha-border bg-ha-card", children: [
              /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 text-ha-muted mb-1", children: [
                /* @__PURE__ */ a(Ve, { className: "h-3.5 w-3.5 text-sky-400" }),
                /* @__PURE__ */ a("span", { children: "Target Chip" })
              ] }),
              /* @__PURE__ */ a("div", { className: "font-semibold text-ha-text", children: "ESP32 (WROOM-32UE)" })
            ] }),
            /* @__PURE__ */ a("div", { className: "p-2.5 rounded-lg border border-ha-border bg-ha-card", children: [
              /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 text-ha-muted mb-1", children: [
                /* @__PURE__ */ a(Me, { className: "h-3.5 w-3.5 text-amber-400" }),
                /* @__PURE__ */ a("span", { children: "Embedded Version" })
              ] }),
              /* @__PURE__ */ a("div", { className: "font-mono font-semibold text-ha-text", children: d.version })
            ] }),
            /* @__PURE__ */ a("div", { className: "p-2.5 rounded-lg border border-ha-border bg-ha-card", children: [
              /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 text-ha-muted mb-1", children: [
                /* @__PURE__ */ a(to, { className: "h-3.5 w-3.5 text-purple-400" }),
                /* @__PURE__ */ a("span", { children: "Detected Profile" })
              ] }),
              /* @__PURE__ */ a("div", { className: "font-semibold text-ha-text capitalize", children: d.brand })
            ] })
          ] }),
          /* @__PURE__ */ a("div", { className: "p-2.5 rounded-lg border border-ha-border bg-ha-card-subtle/50 text-[11px] text-ha-muted space-y-1 font-mono", children: [
            /* @__PURE__ */ a("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ a("span", { children: "Build Date:" }),
              /* @__PURE__ */ a("span", { className: "text-ha-text", children: d.buildTimestamp })
            ] }),
            /* @__PURE__ */ a("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ a("span", { children: "ELF SHA-256:" }),
              /* @__PURE__ */ a("span", { className: "text-ha-text truncate max-w-[200px]", title: d.elfSha256, children: [
                d.elfSha256.slice(0, 16),
                "…"
              ] })
            ] })
          ] })
        ] }),
        h && /* @__PURE__ */ a("div", { className: "space-y-2 pt-1 animate-in fade-in-50", children: [
          /* @__PURE__ */ a("div", { className: "flex items-center justify-between text-xs", children: [
            /* @__PURE__ */ a("span", { className: "text-ha-muted", children: "Uploading binary to Home Assistant hub..." }),
            /* @__PURE__ */ a("span", { className: "font-mono font-semibold text-ha-primary", children: [
              p,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ a(Tt, { value: p, className: "h-2" })
        ] }),
        u && /* @__PURE__ */ a("div", { className: "rounded-lg bg-rose-500/10 border border-rose-500/30 p-3 text-rose-300 text-xs flex items-center gap-2", children: [
          /* @__PURE__ */ a(_e, { className: "h-4 w-4 text-rose-400 shrink-0" }),
          /* @__PURE__ */ a("span", { children: u })
        ] }),
        f && !u && /* @__PURE__ */ a("div", { className: "rounded-lg bg-emerald-500/10 border border-emerald-500/30 p-3 text-emerald-300 text-xs flex items-center gap-2", children: [
          /* @__PURE__ */ a(Ae, { className: "h-4 w-4 text-emerald-400 shrink-0" }),
          /* @__PURE__ */ a("span", { children: f })
        ] })
      ] })
    }
  );
};
function ns(e) {
  if (e.telemetry_state === "off" || e.is_online === !1)
    return "0 Hz (Dormant Sleep)";
  if (typeof e.effective_interval_s == "number" && e.effective_interval_s > 0) {
    const t = e.is_focused ? "Focused" : "Background";
    return `${e.effective_interval_s.toFixed(1)}s (${t})`;
  }
  return e.telemetry_state === "real" ? "1.0s (Real-Time)" : e.telemetry_state === "eco" ? "5.0s (Eco Background)" : "Unknown";
}
function os(e, t) {
  const r = e.telemetry, n = e.advanced_telemetry || {}, o = Rr(e.last_seen, t, {
    withDatePrefix: !1,
    fallback: e.last_seen_time || e.last_seen_formatted
  }), s = r?.static?.mfgBatch || n.mfg_batch, i = r?.static?.identityCrc || n.identity_crc, l = s && i ? `${s} (${i})` : s || i || void 0, c = r?.static?.calVrefMv ?? n.cal_vref ?? n.cal_vref_mv, d = r?.static?.adcDivider ?? n.adc_divider, m = c != null && d != null ? `${c} mV / ${d}` : c != null ? `${c} mV` : d != null ? `div ${d}` : void 0, h = r?.live?.freeHeapKb ?? n.free_heap_kb, p = r?.live?.minHeapKb ?? n.min_heap_kb, u = h != null && p != null ? `${Number(h).toFixed(0)} KB / ${Number(p).toFixed(0)} KB` : h != null ? `${Number(h).toFixed(0)} KB` : p != null ? `min ${Number(p).toFixed(0)} KB` : void 0, f = r?.live?.framingErrors ?? n.framing_errors, g = r?.live?.parityErrors ?? n.parity_errors, _ = f != null || g != null ? `${f ?? 0} / ${g ?? 0}` : void 0;
  return [
    // Domain 1: Cadence & Poller Engine
    {
      id: "cadence",
      title: "Cadence & Poller Engine",
      iconType: "activity",
      colorClass: "text-amber-400",
      badgeBg: "bg-amber-500/10",
      rows: [
        {
          label: "Telemetry State",
          value: e.telemetry_state || "off",
          status: e.telemetry_state === "real" ? "success" : e.telemetry_state === "eco" ? "info" : "muted"
        },
        {
          label: "Effective Interval",
          value: ns(e),
          status: "info"
        },
        {
          label: "Verbose Debug Switch",
          value: e.is_verbose_debug ? "ACTIVE (ON)" : "INACTIVE (OFF)",
          status: e.is_verbose_debug ? "warning" : "muted"
        },
        {
          label: "Presence State",
          value: e.presence_state || (e.is_online ? "online" : "offline"),
          status: e.is_online !== !1 ? "success" : "error"
        },
        {
          label: "Last Telemetry Seen",
          value: o,
          status: "muted"
        }
      ]
    },
    // Domain 2: Factory Calibration & Silicon
    {
      id: "silicon",
      title: "Factory Calibration & Silicon",
      iconType: "cpu",
      colorClass: "text-sky-400",
      badgeBg: "bg-sky-500/10",
      rows: [
        {
          label: "Identity Source",
          value: r?.static?.identitySource || n.identity_source,
          title: r?.static?.identitySource || n.identity_source
        },
        {
          label: "Hardware SKU",
          value: r?.static?.hwSku || n.hw_sku
        },
        {
          label: "Mfg Batch / CRC",
          value: l
        },
        {
          label: "Vref Cal / Divider",
          value: m
        },
        {
          label: "Hardware Rev",
          value: e.board_rev || r?.static?.boardRev
        }
      ]
    },
    // Domain 3: Power Rails & Transient Dips
    {
      id: "power",
      title: "Power Rails & Transient Dips",
      iconType: "zap",
      colorClass: "text-emerald-400",
      badgeBg: "bg-emerald-500/10",
      rows: [
        {
          label: "Supply Rail",
          value: r?.live?.supplyVoltage ?? n.supply_voltage,
          unit: "V",
          format: (w) => Number(w).toFixed(2),
          status: r?.live?.powerFault ? "error" : "normal"
        },
        {
          label: "Cold Boot Voltage",
          value: r?.live?.coldVoltage,
          unit: "V",
          format: (w) => Number(w).toFixed(2)
        },
        {
          label: "Max RF Load Dip",
          value: r?.live?.voltageDipMv ?? n.voltage_dip_mv,
          unit: "mV",
          status: Number(r?.live?.voltageDipMv ?? n.voltage_dip_mv ?? 0) > 300 ? "warning" : "normal"
        },
        {
          label: "Power Fault Flag",
          value: r?.live?.powerFault !== void 0 ? r.live.powerFault ? "FAULT DETECTED" : "NOMINAL" : void 0,
          status: r?.live?.powerFault ? "error" : "success"
        },
        {
          label: "Brownouts Counter",
          value: r?.live?.brownouts ?? n.brownouts,
          status: Number(r?.live?.brownouts ?? n.brownouts ?? 0) > 0 ? "error" : "normal"
        }
      ]
    },
    // Domain 4: ESP32 Heap & Watchdog
    {
      id: "heap",
      title: "ESP32 Heap & Watchdog",
      iconType: "layers",
      colorClass: "text-purple-400",
      badgeBg: "bg-purple-500/10",
      rows: [
        {
          label: "Free / Min Heap",
          value: u
        },
        {
          label: "Internal Die Temp",
          value: r?.live?.internalTempC ?? n.internal_temp_c,
          unit: "°C",
          format: (w) => Number(w).toFixed(1)
        },
        {
          label: "Active Partition",
          value: e.active_slot || r?.ota?.runningSlot || n.running_slot,
          status: "warning"
        },
        {
          label: "Boot Count",
          value: n.boot_count
        },
        {
          label: "Reset Reason",
          value: n.reset_reason
        }
      ]
    },
    // Domain 5: Physical HVAC Protocol Bus
    {
      id: "bus",
      title: "HVAC Protocol & Bus Health",
      iconType: "radio",
      colorClass: "text-rose-400",
      badgeBg: "bg-rose-500/10",
      rows: [
        {
          label: "Cable Disconnected",
          value: r?.live?.cableDisconnected !== void 0 ? r.live.cableDisconnected ? "DISCONNECTED" : "CONNECTED" : void 0,
          status: r?.live?.cableDisconnected ? "error" : "success"
        },
        {
          label: "Polarity Reversed",
          value: r?.live?.polarityReversed !== void 0 ? r.live.polarityReversed ? "INVERTED" : "NORMAL" : void 0,
          status: r?.live?.polarityReversed ? "error" : "success"
        },
        {
          label: "Framing / Parity Errs",
          value: _,
          status: Number(f || 0) + Number(g || 0) > 0 ? "warning" : "normal"
        },
        {
          label: "Profile Mismatch",
          value: r?.live?.profileMismatch !== void 0 ? r.live.profileMismatch ? "MISMATCH" : "OK" : void 0,
          status: r?.live?.profileMismatch ? "error" : "normal"
        },
        {
          label: "HVAC Lib Version",
          value: r?.live?.hvacLibVersion || n.hvac_lib_version || n.driver_lib,
          title: r?.live?.hvacLibVersion || n.hvac_lib_version || n.driver_lib
        }
      ]
    },
    // Domain 6: Network & Home Assistant Bindings
    {
      id: "network",
      title: "Network & HA Bindings",
      iconType: "shield",
      colorClass: "text-teal-400",
      badgeBg: "bg-teal-500/10",
      rows: [
        {
          label: "Host IP / Port",
          value: `${e.host}:${e.api_port || 6053}`
        },
        {
          label: "OTA Stream Port",
          value: e.ota_port
        },
        {
          label: "DiagStream Port",
          value: e.diag_port
        },
        {
          label: "Wi-Fi RSSI",
          value: r?.live?.wifiRssi ?? n.wifi_rssi ?? n.initial_rssi,
          unit: "dBm"
        },
        {
          label: "Config Entry ID",
          value: e.entry_id,
          title: e.entry_id,
          status: "muted"
        },
        {
          label: "Node ID",
          value: e.node_id,
          title: e.node_id,
          status: "muted"
        }
      ]
    }
  ];
}
const ss = {
  activity: ye,
  cpu: Ve,
  zap: Ft,
  layers: Me,
  radio: lo,
  shield: we
}, ma = ({
  node: e,
  onClose: t
}) => {
  const [r, n] = E(!1), o = k((l) => l.hass), s = Q.useMemo(
    () => os(e, o),
    [e, o]
  ), i = () => {
    const l = {
      node_id: e.node_id,
      entry_id: e.entry_id,
      serial_number: e.serial_number,
      mac: e.mac,
      host: e.host,
      is_online: e.is_online,
      presence_state: e.presence_state,
      telemetry_state: e.telemetry_state,
      is_verbose_debug: e.is_verbose_debug,
      installed_version: e.installed_version,
      active_slot: e.active_slot,
      model: e.model,
      board_rev: e.board_rev,
      telemetry: e.telemetry,
      advanced_telemetry: e.advanced_telemetry,
      diagnostics_summary: e.diagnostics,
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    };
    navigator.clipboard.writeText(JSON.stringify(l, null, 2)), n(!0), setTimeout(() => n(!1), 2e3);
  };
  return /* @__PURE__ */ a("div", { className: "rounded-2xl bg-ha-card/90 backdrop-blur-md border border-white/[0.06] text-ha-text text-xs p-4 sm:p-5 space-y-4 shadow-xl animate-in fade-in-50 duration-150 select-text", children: [
    /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/[0.05]", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ a("div", { className: "p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-xs shrink-0", children: /* @__PURE__ */ a(ye, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ a("div", { className: "font-semibold text-sm text-ha-text tracking-tight", children: "Hardware & Fleet Telemetry Inspector" }),
          /* @__PURE__ */ a("div", { className: "text-[11px] text-ha-muted", children: "Live hardware calibration, timing cadences & protocol state engine" })
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ a(
          "span",
          {
            className: z(
              "px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border font-mono",
              e.telemetry_state === "real" ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30 animate-pulse" : e.telemetry_state === "eco" ? "bg-sky-500/15 text-sky-400 border-sky-500/30" : "bg-ha-card-subtle text-ha-muted border-white/[0.06]"
            ),
            children: [
              "STATE: ",
              e.telemetry_state?.toUpperCase() || "OFF"
            ]
          }
        ),
        /* @__PURE__ */ a(
          B,
          {
            variant: "outline",
            size: "sm",
            onClick: i,
            className: "h-7 px-2.5 text-xs bg-ha-card-subtle/80 border border-white/[0.08] text-ha-text hover:bg-white/[0.06] rounded-lg gap-1.5 transition",
            title: "Copy full telemetry JSON payload for bug reporting and support",
            children: [
              r ? /* @__PURE__ */ a(Le, { className: "h-3.5 w-3.5 text-emerald-400" }) : /* @__PURE__ */ a(Wr, { className: "h-3.5 w-3.5 text-ha-muted" }),
              /* @__PURE__ */ a("span", { children: r ? "Copied" : "Copy Payload" })
            ]
          }
        ),
        /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            onClick: t,
            className: "p-1.5 rounded-lg text-ha-muted hover:text-ha-text hover:bg-white/[0.06] transition",
            title: "Close Inspector",
            children: /* @__PURE__ */ a(Mt, { className: "h-4 w-4" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ a("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3", children: s.map((l) => {
      const c = ss[l.iconType] || ye;
      return /* @__PURE__ */ a(
        "div",
        {
          className: "p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2",
          children: [
            /* @__PURE__ */ a("div", { className: "flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight", children: [
              /* @__PURE__ */ a(
                "span",
                {
                  className: z(
                    "p-1 rounded-md shrink-0",
                    l.badgeBg,
                    l.colorClass
                  ),
                  children: /* @__PURE__ */ a(c, { className: "h-3.5 w-3.5" })
                }
              ),
              /* @__PURE__ */ a("span", { children: l.title })
            ] }),
            /* @__PURE__ */ a("div", { className: "space-y-0.5", children: l.rows.map((d) => /* @__PURE__ */ a(
              Mo,
              {
                label: d.label,
                value: d.value,
                unit: d.unit,
                format: d.format,
                status: d.status,
                title: d.title
              },
              d.label
            )) })
          ]
        },
        l.id
      );
    }) })
  ] });
}, is = ({
  node: e,
  isExpanded: t,
  selectedBrand: r,
  selectedVersion: n,
  isSubmitting: o,
  errorMessage: s,
  onToggle: i,
  onBrandChange: l,
  onVersionChange: c,
  onFlash: d
}) => {
  const m = k((y) => y.setActiveModal), h = k((y) => y.cancelFlash), p = k((y) => y.dismissRollbackAlert), u = k((y) => y.focusNode), f = k((y) => y.probeNode), [g, _] = Q.useState(!1);
  Q.useEffect(() => {
    if (!g) return;
    const y = e.node_id || e.entry_id;
    return f(e.entry_id), u(y), () => {
      u(null);
    };
  }, [g, e.node_id, e.entry_id, u, f]);
  const w = Br(e), v = e.is_online !== !1, { hasUpdate: b } = St(e), N = v && !!w.hasAlert;
  return /* @__PURE__ */ a(
    Te,
    {
      padding: "none",
      className: `mb-4 transition-all ${t ? "overflow-visible" : "overflow-hidden"}`,
      children: [
        /* @__PURE__ */ a(
          "div",
          {
            onClick: () => i(e.node_id),
            className: "flex items-center justify-between p-3.5 sm:p-4.5 cursor-pointer hover:bg-ha-card-subtle/50 transition-colors gap-2.5 sm:gap-3 select-none",
            children: [
              /* @__PURE__ */ a("div", { className: "flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1", children: [
                /* @__PURE__ */ a(
                  "div",
                  {
                    className: `p-1.5 sm:p-2 rounded-lg border transition-transform duration-200 shrink-0 ${t ? "bg-ha-card-subtle border-ha-border rotate-180" : "bg-ha-card border-ha-border"}`,
                    children: /* @__PURE__ */ a($t, { className: "h-4 w-4 text-ha-muted" })
                  }
                ),
                /* @__PURE__ */ a(
                  ia,
                  {
                    isOnline: v,
                    hasUpdate: b,
                    hasError: N
                  }
                ),
                /* @__PURE__ */ a("div", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ a("div", { className: "text-sm sm:text-base font-semibold text-ha-text truncate", children: e.name || "OpenHVAC" }),
                  /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-ha-muted mt-0.5 font-mono", children: [
                    /* @__PURE__ */ a("span", { className: "text-ha-text font-sans", children: e.area || "Unassigned" }),
                    /* @__PURE__ */ a("span", { children: "•" }),
                    /* @__PURE__ */ a("span", { className: "text-ha-muted", children: [
                      e.host,
                      !v && " (Offline)"
                    ] }),
                    e.serial_number && /* @__PURE__ */ a(R, { children: [
                      /* @__PURE__ */ a("span", { children: "•" }),
                      /* @__PURE__ */ a("span", { className: "text-ha-muted/80", children: [
                        "SN: ",
                        e.serial_number
                      ] })
                    ] })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 sm:gap-2 shrink-0", children: [
                (e.has_rollback_alert || e.rollback_alert?.active) && /* @__PURE__ */ a(
                  ue,
                  {
                    variant: "outline",
                    className: "bg-rose-500/15 text-rose-300 border-rose-500/40 text-[11px] font-semibold animate-pulse flex items-center gap-1",
                    title: `Rollback detected: reverted to ${e.rollback_alert?.reverted_slot || "previous slot"}`,
                    children: [
                      /* @__PURE__ */ a(_e, { className: "h-3 w-3 text-rose-400" }),
                      /* @__PURE__ */ a("span", { className: "hidden xs:inline", children: "Rollback" })
                    ]
                  }
                ),
                e.ota_in_progress && /* @__PURE__ */ a(Ro, { progress: e.ota_progress }),
                e.flash_status === "verifying" && !e.ota_in_progress && /* @__PURE__ */ a(
                  ue,
                  {
                    variant: "outline",
                    className: "bg-amber-500/10 text-amber-300 border-amber-500/30 text-[11px] font-medium animate-pulse hidden sm:inline-flex",
                    title: "ESP-IDF 30-second trial qualification window in progress",
                    children: "Trial Qualifying (~30s)"
                  }
                ),
                e.identity_status && /* @__PURE__ */ a(oa, { isAuthentic: e.identity_status === "genuine_calibrated" }),
                /* @__PURE__ */ a(
                  "button",
                  {
                    type: "button",
                    onClick: (y) => {
                      y.stopPropagation(), !g && !t && i(e.node_id), _(!g);
                    },
                    className: `p-1.5 rounded-lg border transition ${g ? "bg-amber-500/20 text-amber-300 border-amber-500/50" : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-border/40 hover:text-ha-text"}`,
                    title: "Toggle Live Hardware & Telemetry Inspector",
                    children: /* @__PURE__ */ a(ye, { className: "h-4 w-4" })
                  }
                )
              ] })
            ]
          }
        ),
        t && /* @__PURE__ */ a("div", { className: "p-3.5 sm:p-5 pt-3 border-t border-ha-border bg-ha-bg/60 space-y-4 sm:space-y-5 overflow-visible animate-in fade-in-50 duration-150", children: [
          (e.has_rollback_alert || e.rollback_alert?.active) && /* @__PURE__ */ a("div", { className: "rounded-lg bg-rose-500/10 border border-rose-500/30 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-rose-300 animate-in fade-in-50", children: [
            /* @__PURE__ */ a("div", { className: "flex items-start gap-2.5", children: [
              /* @__PURE__ */ a(_e, { className: "h-5 w-5 text-rose-400 shrink-0 mt-0.5" }),
              /* @__PURE__ */ a("div", { className: "text-xs sm:text-sm", children: [
                /* @__PURE__ */ a("span", { className: "font-semibold text-rose-200", children: "Firmware Rollback Detected:" }),
                " ",
                "Version",
                " ",
                /* @__PURE__ */ a("span", { className: "font-mono font-medium text-rose-100", children: /* @__PURE__ */ a(q, { value: e.rollback_alert?.attempted_version }) }),
                " ",
                "failed to boot and rolled back to",
                " ",
                /* @__PURE__ */ a("span", { className: "font-mono font-medium text-rose-100", children: /* @__PURE__ */ a(q, { value: e.rollback_alert?.reverted_slot }) }),
                " ",
                e.rollback_alert?.reason ? `(${e.rollback_alert.reason}).` : "."
              ] })
            ] }),
            /* @__PURE__ */ a("div", { className: "flex items-center gap-2 shrink-0 self-end sm:self-center", children: [
              /* @__PURE__ */ a(
                B,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (y) => {
                    y.stopPropagation(), _(!0);
                  },
                  className: "border-rose-500/40 bg-rose-950/40 text-rose-200 hover:bg-rose-900/60 hover:text-white shrink-0 h-8 px-2.5 text-xs",
                  children: "Inspect Diagnostics"
                }
              ),
              /* @__PURE__ */ a(
                B,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (y) => {
                    y.stopPropagation(), p(e.node_id);
                  },
                  className: "border-rose-500/40 bg-rose-950/40 text-rose-200 hover:bg-rose-900/60 hover:text-white shrink-0 h-8 px-2.5 text-xs allow-offline",
                  children: "Dismiss"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ a(
            Yr,
            {
              isOnline: v,
              lastSeen: e.last_seen,
              lastSeenFormatted: e.last_seen_formatted,
              children: [
                /* @__PURE__ */ a("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-ha-border", children: [
                  /* @__PURE__ */ a("div", { className: "grid grid-cols-2 gap-2 sm:flex sm:items-center sm:gap-2.5 w-full sm:w-auto", children: [
                    /* @__PURE__ */ a(
                      B,
                      {
                        variant: "outline",
                        size: "sm",
                        onClick: (y) => {
                          y.stopPropagation(), m("restart", e);
                        },
                        className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
                        children: [
                          /* @__PURE__ */ a(Gr, { className: "h-4 w-4 text-amber-400 shrink-0" }),
                          /* @__PURE__ */ a("span", { className: "truncate", children: "Restart" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ a(
                      B,
                      {
                        variant: "outline",
                        size: "sm",
                        onClick: (y) => {
                          y.stopPropagation(), m("rollback", e);
                        },
                        className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
                        children: [
                          /* @__PURE__ */ a(ao, { className: "h-4 w-4 text-sky-400 shrink-0" }),
                          /* @__PURE__ */ a("span", { className: "truncate", children: "Slot Rollback" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ a(
                      B,
                      {
                        variant: "outline",
                        size: "sm",
                        onClick: (y) => {
                          y.stopPropagation(), m("changelog", e, n);
                        },
                        className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2 allow-offline",
                        children: [
                          /* @__PURE__ */ a(De, { className: "h-4 w-4 text-ha-muted shrink-0" }),
                          /* @__PURE__ */ a("span", { className: "truncate", children: "Changelog" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ a(
                      B,
                      {
                        variant: "outline",
                        size: "sm",
                        onClick: (y) => {
                          y.stopPropagation(), m("terminal", e);
                        },
                        className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
                        title: "Open live on-demand diagnostic stream and bus sniffer",
                        children: [
                          /* @__PURE__ */ a(pt, { className: "h-4 w-4 text-emerald-400 shrink-0" }),
                          /* @__PURE__ */ a("span", { className: "truncate", children: "Live Terminal" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ a(
                      B,
                      {
                        variant: "outline",
                        size: "sm",
                        onClick: (y) => {
                          y.stopPropagation(), m("manual_ota", e);
                        },
                        className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
                        title: "Upload and flash a custom or local .bin / .ota.bin image directly over LAN",
                        children: [
                          /* @__PURE__ */ a(ht, { className: "h-4 w-4 text-purple-400 shrink-0" }),
                          /* @__PURE__ */ a("span", { className: "truncate", children: "Manual Flash" })
                        ]
                      }
                    )
                  ] }),
                  e.ota_in_progress && /* @__PURE__ */ a(
                    B,
                    {
                      variant: "destructive",
                      size: "sm",
                      onClick: (y) => {
                        y.stopPropagation(), h(e.entry_id);
                      },
                      className: "h-10 sm:h-9 px-3 text-xs sm:text-sm bg-rose-600/20 text-rose-300 border border-rose-500/30 hover:bg-rose-600/40 flex items-center justify-center gap-1.5 w-full sm:w-auto",
                      children: [
                        /* @__PURE__ */ a(Ln, { className: "h-4 w-4" }),
                        /* @__PURE__ */ a("span", { children: "Cancel OTA" })
                      ]
                    }
                  )
                ] }),
                g && /* @__PURE__ */ a(
                  ma,
                  {
                    node: e,
                    onClose: () => _(!1)
                  }
                ),
                /* @__PURE__ */ a(Oo, { node: e }),
                /* @__PURE__ */ a("div", { className: "pt-3 border-t border-ha-border overflow-visible", children: /* @__PURE__ */ a(
                  da,
                  {
                    id: e.node_id,
                    currentBrand: e.brand,
                    currentVersion: e.installed_version,
                    latestVersion: e.latest_version,
                    availableBrands: e.available_brands || (e.brand ? [e.brand] : []),
                    availableBrandDescriptors: e.available_brand_descriptors,
                    availableVersions: e.available_versions || (e.installed_version ? [e.installed_version] : []),
                    brandAvailableVersions: e.brand_available_versions,
                    isOnline: v,
                    isFlashing: e.ota_in_progress,
                    progress: e.ota_progress,
                    statusMessage: e.status_message,
                    selectedBrand: r,
                    selectedVersion: n,
                    isSubmitting: o,
                    errorMessage: s,
                    onBrandChange: (y) => l(e.node_id, y),
                    onVersionChange: (y) => c(e.node_id, y),
                    onFlash: () => d(e),
                    onViewChangelog: (y) => m("changelog", e, y)
                  }
                ) })
              ]
            }
          )
        ] })
      ]
    }
  );
}, ls = ({ candidates: e }) => {
  const t = k((l) => l.adoptCandidate), [r, n] = E(null), [o, s] = E(/* @__PURE__ */ new Set());
  if (!e || e.length === 0) return null;
  const i = async (l) => {
    n(l.entry_id);
    try {
      await t(l.entry_id) && s((d) => /* @__PURE__ */ new Set([...d, l.entry_id]));
    } finally {
      n(null);
    }
  };
  return /* @__PURE__ */ a("div", { className: "mb-6 space-y-2", children: e.map((l) => {
    const c = r === l.entry_id, d = o.has(l.entry_id);
    return /* @__PURE__ */ a(
      Zr,
      {
        variant: "warning",
        icon: /* @__PURE__ */ a("div", { className: "p-2 rounded-lg bg-amber-500/20 text-amber-400", children: /* @__PURE__ */ a(Ft, { className: "h-4 w-4" }) }),
        title: /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ a("span", { children: [
            "Unmanaged Controller Detected: ",
            l.title
          ] }),
          /* @__PURE__ */ a("span", { className: "font-mono text-xs px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-200", children: l.brand.toUpperCase() })
        ] }),
        description: /* @__PURE__ */ a("div", { children: [
          "Host: ",
          /* @__PURE__ */ a("span", { className: "font-mono text-amber-100", children: l.host }),
          " • MAC:",
          " ",
          /* @__PURE__ */ a("span", { className: "font-mono text-amber-100", children: l.mac }),
          ". Ready for LinkerLabs supervisor adoption."
        ] }),
        actions: /* @__PURE__ */ a(
          B,
          {
            size: "sm",
            disabled: c || d,
            onClick: () => i(l),
            className: "text-xs bg-amber-600 hover:bg-amber-500 text-white shrink-0 font-medium flex items-center gap-1.5",
            children: [
              c ? /* @__PURE__ */ a(J, { className: "h-3.5 w-3.5 animate-spin" }) : d ? /* @__PURE__ */ a(Le, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
              /* @__PURE__ */ a("span", { children: d ? "Adopted" : c ? "Adopting..." : "Adopt into LinkerLabs" })
            ]
          }
        )
      },
      l.entry_id
    );
  }) });
}, nr = ({
  open: e,
  onClose: t,
  title: r,
  description: n,
  icon: o,
  iconContainerClass: s = "bg-amber-500/10 text-amber-400 border border-amber-500/20",
  confirmLabel: i,
  confirmingLabel: l,
  confirmedLabel: c,
  confirmButtonClass: d = "bg-amber-600 hover:bg-amber-500 text-white",
  onConfirm: m
}) => {
  const [h, p] = E(!1), [u, f] = E(!1), g = () => {
    h || (f(!1), t());
  };
  return /* @__PURE__ */ a(
    et,
    {
      open: e,
      onOpenChange: g,
      size: "sm",
      icon: o,
      iconClassName: s,
      title: r,
      subtitle: n,
      footer: /* @__PURE__ */ a("div", { className: "flex items-center justify-end gap-2 w-full", children: [
        /* @__PURE__ */ a(
          B,
          {
            variant: "outline",
            size: "sm",
            disabled: h,
            onClick: g,
            className: "text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ a(
          B,
          {
            size: "sm",
            disabled: h || u,
            onClick: async () => {
              p(!0);
              try {
                await m(), f(!0), setTimeout(() => {
                  g();
                }, 1200);
              } finally {
                p(!1);
              }
            },
            className: `text-xs font-medium flex items-center gap-1.5 transition-colors ${d}`,
            children: [
              h ? /* @__PURE__ */ a(J, { className: "h-3.5 w-3.5 animate-spin" }) : u ? /* @__PURE__ */ a(Le, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
              /* @__PURE__ */ a("span", { children: u ? c : h ? l : i })
            ]
          }
        )
      ] })
    }
  );
};
var cs = { "": ["<em>", "</em>"], _: ["<strong>", "</strong>"], "*": ["<strong>", "</strong>"], "~": ["<s>", "</s>"], "\n": ["<br />"], " ": ["<br />"], "-": ["<hr />"] };
function or(e) {
  return e.replace(RegExp("^" + (e.match(/^(\t| )+/) || "")[0], "gm"), "");
}
function Se(e) {
  return (e + "").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function gt(e, t) {
  var r, n, o, s, i, l = /((?:^|\n+)(?:\n---+|\* \*(?: \*)+)\n)|(?:^``` *(\w*)\n([\s\S]*?)\n```$)|((?:(?:^|\n+)(?:\t|  {2,}).+)+\n*)|((?:(?:^|\n)([>*+-]|\d+\.)\s+.*)+)|(?:!\[([^\]]*?)\]\(([^)]+?)\))|(\[)|(\](?:\(([^)]+?)\))?)|(?:(?:^|\n+)([^\s].*)\n(-{3,}|={3,})(?:\n+|$))|(?:(?:^|\n+)(#{1,6})\s*(.+)(?:\n+|$))|(?:`([^`].*?)`)|(  \n\n*|\n{2,}|__|\*\*|[_*]|~~)/gm, c = [], d = "", m = t || {}, h = 0;
  function p(f) {
    var g = cs[f[1] || ""], _ = c[c.length - 1] == f;
    return g ? g[1] ? (_ ? c.pop() : c.push(f), g[0 | _]) : g[0] : f;
  }
  function u() {
    for (var f = ""; c.length; ) f += p(c[c.length - 1]);
    return f;
  }
  for (e = e.replace(/^\[(.+?)\]:\s*(.+)$/gm, function(f, g, _) {
    return m[g.toLowerCase()] = _, "";
  }).replace(/^\n+|\n+$/g, ""); o = l.exec(e); ) n = e.substring(h, o.index), h = l.lastIndex, r = o[0], n.match(/[^\\](\\\\)*\\$/) || ((i = o[3] || o[4]) ? r = '<pre class="code ' + (o[4] ? "poetry" : o[2].toLowerCase()) + '"><code' + (o[2] ? ' class="language-' + o[2].toLowerCase() + '"' : "") + ">" + or(Se(i).replace(/^\n+|\n+$/g, "")) + "</code></pre>" : (i = o[6]) ? (i.match(/\./) && (o[5] = o[5].replace(/^\d+/gm, "")), s = gt(or(o[5].replace(/^\s*[>*+.-]/gm, ""))), i == ">" ? i = "blockquote" : (i = i.match(/\./) ? "ol" : "ul", s = s.replace(/^(.*)(\n|$)/gm, "<li>$1</li>")), r = "<" + i + ">" + s + "</" + i + ">") : o[8] ? r = '<img src="' + Se(o[8]) + '" alt="' + Se(o[7]) + '">' : o[10] ? (d = d.replace("<a>", '<a href="' + Se(o[11] || m[n.toLowerCase()]) + '">'), r = u() + "</a>") : o[9] ? r = "<a>" : o[12] || o[14] ? r = "<" + (i = "h" + (o[14] ? o[14].length : o[13] > "=" ? 1 : 2)) + ">" + gt(o[12] || o[15], m) + "</" + i + ">" : o[16] ? r = "<code>" + Se(o[16]) + "</code>" : (o[17] || o[1]) && (r = p(o[17] || "--"))), d += n, d += r;
  return (d + e.substring(h) + u()).replace(/^\n+|\n+$/g, "");
}
const ds = () => {
  const e = k((_) => _.activeModal), t = k((_) => _.setActiveModal), r = k((_) => _.restartNode), n = k((_) => _.rollbackNode), o = k((_) => _.getReleaseNotes), s = k((_) => _.selectedBrands), i = k((_) => _.selectedVersions), [l, c] = E(!1), [d, m] = E(null), h = e.node, p = e.type !== null && h !== null, u = e.targetVersion || (h ? i[h.node_id] : void 0) || h?.latest_version || h?.installed_version, f = X(() => d ? gt(d) : "", [d]);
  G(() => {
    if (e.type === "changelog" && h) {
      c(!0);
      const _ = e.targetVersion || i[h.node_id] || h.latest_version || h.installed_version || "", w = s[h.node_id] || h.brand || "";
      _ && w ? o(_, w).then((v) => {
        m(
          v || "No release notes available for this version."
        );
      }).finally(() => c(!1)) : (m("No release notes available for unassigned brand."), c(!1));
    } else
      m(null);
  }, [
    e.type,
    e.targetVersion,
    h,
    i,
    s,
    o
  ]);
  const g = () => {
    t(null);
  };
  return !p || !h ? null : /* @__PURE__ */ a(R, { children: [
    /* @__PURE__ */ a(
      nr,
      {
        open: e.type === "restart",
        onClose: g,
        icon: /* @__PURE__ */ a(Gr, { className: "h-5 w-5" }),
        iconContainerClass: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
        title: `Restart Controller (${h.mac_suffix})?`,
        description: /* @__PURE__ */ a(R, { children: [
          "This triggers a software reboot of ",
          /* @__PURE__ */ a("strong", { children: h.name }),
          " on IP",
          " ",
          h.host,
          ". HVAC communication will momentarily pause and resume in ~5 seconds."
        ] }),
        confirmLabel: "Confirm Restart",
        confirmingLabel: "Rebooting...",
        confirmedLabel: "Reboot Signal Sent",
        confirmButtonClass: "bg-amber-600 hover:bg-amber-500 text-white",
        onConfirm: async () => {
          await r(h.entry_id);
        }
      }
    ),
    /* @__PURE__ */ a(
      nr,
      {
        open: e.type === "rollback",
        onClose: g,
        icon: /* @__PURE__ */ a(Je, { className: "h-5 w-5" }),
        iconContainerClass: "bg-rose-500/10 text-rose-400 border border-rose-500/20",
        title: "Rollback Active Boot Partition?",
        description: /* @__PURE__ */ a(R, { children: [
          "The controller will immediately toggle its active partition from",
          " ",
          /* @__PURE__ */ a("span", { className: "font-mono text-sky-400 font-semibold", children: h.active_slot }),
          " ",
          "to the alternate slot",
          " ",
          /* @__PURE__ */ a("span", { className: "font-mono text-sky-400 font-semibold", children: h.active_slot === "ota_0" ? "ota_1" : "ota_0" }),
          ". Use this if a recent firmware or brand change resulted in communication errors."
        ] }),
        confirmLabel: "Execute Rollback",
        confirmingLabel: "Toggling Slot...",
        confirmedLabel: "Partition Toggled",
        confirmButtonClass: "bg-rose-600 hover:bg-rose-500 text-white",
        onConfirm: async () => {
          await n(h.entry_id);
        }
      }
    ),
    e.type === "changelog" && /* @__PURE__ */ a(
      et,
      {
        open: !0,
        onOpenChange: g,
        size: "lg",
        icon: /* @__PURE__ */ a(De, { className: "h-5 w-5 text-sky-400" }),
        title: "Firmware Changelog",
        badge: u ? /* @__PURE__ */ a("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-400 border border-sky-500/30 font-medium", children: u }) : void 0,
        subtitle: "Official release notes and differential update summary from GitHub Releases.",
        footer: /* @__PURE__ */ a(
          B,
          {
            variant: "outline",
            size: "sm",
            onClick: g,
            className: "text-xs border-ha-border bg-ha-card text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle",
            children: "Close"
          }
        ),
        children: /* @__PURE__ */ a("div", { className: "prose-ha p-3 sm:p-4 rounded-lg bg-ha-bg border border-ha-border select-text shadow-inner", children: l ? /* @__PURE__ */ a("div", { className: "flex items-center justify-center p-8 gap-2 text-ha-muted", children: [
          /* @__PURE__ */ a(J, { className: "h-4 w-4 animate-spin text-sky-400" }),
          /* @__PURE__ */ a("span", { children: "Loading release notes..." })
        ] }) : d ? /* @__PURE__ */ a("div", { dangerouslySetInnerHTML: { __html: f } }) : /* @__PURE__ */ a("span", { className: "text-ha-muted italic", children: "No release notes available for this version." }) })
      }
    ),
    /* @__PURE__ */ a(
      as,
      {
        open: e.type === "manual_ota",
        onClose: g,
        node: h
      }
    )
  ] });
};
function ms(e = /* @__PURE__ */ new Date()) {
  const t = (r, n = 2) => String(r).padStart(n, "0");
  return `${t(e.getHours())}:${t(e.getMinutes())}:${t(e.getSeconds())}.${t(e.getMilliseconds(), 3)}`;
}
const us = () => {
  const { activeModal: e, setActiveModal: t, subscribeTerminal: r, sendTerminalData: n } = k(), o = e.type === "terminal" ? e.node : null, s = e.type === "terminal" && o !== null, [i, l] = E([]), [c, d] = E("connecting"), [m, h] = E(""), [p, u] = E(!0), [f, g] = E(!1), [_, w] = E(""), [v, b] = E(!1), N = he(null);
  G(() => {
    if (!s || !o) return;
    l([]), d("connecting"), h("");
    let S, V = !0;
    return r(
      o.entry_id,
      ($) => {
        V && l((A) => [...A.slice(-499), $]);
      },
      ($) => {
        V && l($);
      },
      ($, A) => {
        V && (d($), A && h(A));
      }
    ).then(($) => {
      V ? S = $ : $();
    }), () => {
      V = !1, S && S();
    };
  }, [s, o, r]), G(() => {
    p && N.current && (N.current.scrollTop = N.current.scrollHeight);
  }, [i, p]);
  const y = () => {
    if (!N.current) return;
    const { scrollTop: S, scrollHeight: V, clientHeight: $ } = N.current, A = V - S - $ < 40;
    A !== p && u(A);
  }, P = () => {
    t(null);
  }, C = () => {
    if (i.length === 0) return;
    const S = i.map((V) => `[${V.timestamp}] ${V.text}`).join(`
`);
    navigator.clipboard.writeText(S), g(!0), setTimeout(() => g(!1), 2e3);
  }, L = () => {
    l([]);
  }, H = ge(
    async (S) => {
      const V = (S ?? _).trim();
      if (!(!V || !o || v)) {
        b(!0);
        try {
          const $ = ms();
          l((A) => [
            ...A.slice(-499),
            { timestamp: $, text: `> ${V}`, level: "tx" }
          ]), await n(o.entry_id, V), S || w("");
        } finally {
          b(!1);
        }
      }
    },
    [_, o, v, n]
  );
  return !s || !o ? null : /* @__PURE__ */ a(
    et,
    {
      open: !0,
      onOpenChange: P,
      size: "xl",
      icon: /* @__PURE__ */ a(pt, { className: "h-5 w-5" }),
      iconClassName: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      title: /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ a("span", { children: "Diagnostic Stream" }),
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
      subtitle: "On-demand raw diagnostic TCP stream and RS-485/UART bus monitor",
      headerActions: /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2", children: [
        /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-mono border border-ha-border bg-ha-card-subtle", children: [
          c === "connected" && /* @__PURE__ */ a(R, { children: [
            /* @__PURE__ */ a("span", { className: "relative flex h-2 w-2", children: [
              /* @__PURE__ */ a("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }),
              /* @__PURE__ */ a("span", { className: "relative inline-flex rounded-full h-2 w-2 bg-emerald-500" })
            ] }),
            /* @__PURE__ */ a("span", { className: "text-emerald-400 text-[11px] sm:text-xs", children: "Online" })
          ] }),
          (c === "connecting" || c === "reconnecting") && /* @__PURE__ */ a(R, { children: [
            /* @__PURE__ */ a(J, { className: "h-3 w-3 animate-spin text-amber-400" }),
            /* @__PURE__ */ a("span", { className: "text-amber-400 capitalize text-[11px] sm:text-xs", children: [
              c,
              "..."
            ] })
          ] }),
          c === "disconnected" && /* @__PURE__ */ a(R, { children: [
            /* @__PURE__ */ a(er, { className: "h-2 w-2 text-ha-muted" }),
            /* @__PURE__ */ a("span", { className: "text-ha-muted text-[11px] sm:text-xs", children: "Disconnected" })
          ] }),
          c === "error" && /* @__PURE__ */ a(R, { children: [
            /* @__PURE__ */ a(er, { className: "h-2 w-2 text-rose-500" }),
            /* @__PURE__ */ a("span", { className: "text-rose-400 text-[11px] sm:text-xs", title: m, children: "Error" })
          ] })
        ] }),
        /* @__PURE__ */ a(
          B,
          {
            variant: "outline",
            size: "sm",
            onClick: C,
            disabled: i.length === 0,
            className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1.5",
            title: "Copy console logs to clipboard",
            children: f ? /* @__PURE__ */ a(R, { children: [
              /* @__PURE__ */ a(Le, { className: "h-3.5 w-3.5 text-emerald-400" }),
              /* @__PURE__ */ a("span", { className: "text-emerald-400 hidden sm:inline", children: "Copied" })
            ] }) : /* @__PURE__ */ a(R, { children: [
              /* @__PURE__ */ a(Wr, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: "Copy" })
            ] })
          }
        ),
        /* @__PURE__ */ a(
          B,
          {
            variant: "outline",
            size: "sm",
            onClick: L,
            disabled: i.length === 0,
            className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1.5",
            title: "Clear terminal buffer",
            children: [
              /* @__PURE__ */ a(vo, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: "Clear" })
            ]
          }
        ),
        /* @__PURE__ */ a(
          B,
          {
            variant: "outline",
            size: "sm",
            onClick: () => u((S) => !S),
            className: `h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1.5 ${p ? "bg-ha-card-subtle text-sky-400 border-sky-500/30" : "bg-ha-card text-ha-muted hover:bg-ha-card-subtle hover:text-ha-text"}`,
            title: "Toggle sticky auto-scroll",
            children: [
              /* @__PURE__ */ a(Mn, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: p ? "Follow ON" : "Follow OFF" })
            ]
          }
        )
      ] }),
      footer: /* @__PURE__ */ a("div", { className: "w-full space-y-2", children: [
        /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs", children: [
          /* @__PURE__ */ a("span", { className: "text-ha-muted select-none text-[11px] sm:text-xs", children: "Quick commands:" }),
          /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              onClick: () => H("status"),
              className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/40 text-ha-text border border-ha-border font-mono text-[11px] transition-colors",
              children: "status"
            }
          ),
          /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              onClick: () => H("reboot"),
              className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/40 text-ha-text border border-ha-border font-mono text-[11px] transition-colors",
              children: "reboot"
            }
          ),
          /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              onClick: () => H("info"),
              className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/40 text-ha-text border border-ha-border font-mono text-[11px] transition-colors",
              children: "info"
            }
          )
        ] }),
        /* @__PURE__ */ a(
          "form",
          {
            onSubmit: (S) => {
              S.preventDefault(), H();
            },
            className: "flex items-center gap-2",
            children: [
              /* @__PURE__ */ a("div", { className: "relative flex-1 min-w-0", children: [
                /* @__PURE__ */ a("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-ha-muted font-mono text-sm select-none", children: ">" }),
                /* @__PURE__ */ a(
                  "input",
                  {
                    type: "text",
                    value: _,
                    onChange: (S) => w(S.target.value),
                    placeholder: "Type command (e.g. status) and press Enter...",
                    disabled: c !== "connected" || v,
                    className: "w-full pl-7 pr-3 py-2 bg-ha-bg border border-ha-border rounded-lg text-xs font-mono text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-ha-primary focus:ring-1 focus:ring-ha-primary/30 disabled:opacity-50"
                  }
                )
              ] }),
              /* @__PURE__ */ a(
                B,
                {
                  type: "submit",
                  size: "sm",
                  disabled: c !== "connected" || !_.trim() || v,
                  className: "h-9 px-3 sm:px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium rounded-lg shrink-0 flex items-center gap-1.5",
                  children: [
                    v ? /* @__PURE__ */ a(J, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ a(fo, { className: "h-3.5 w-3.5" }),
                    /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: "Send" })
                  ]
                }
              )
            ]
          }
        )
      ] }),
      children: /* @__PURE__ */ a(
        "div",
        {
          ref: N,
          onScroll: y,
          className: "my-1 sm:my-2 flex-1 overflow-y-auto max-h-[50vh] sm:max-h-[58vh] min-h-[220px] sm:min-h-[340px] bg-ha-bg border border-ha-border text-ha-text rounded-lg p-2.5 sm:p-3 font-mono text-xs leading-relaxed select-text shadow-inner",
          children: i.length === 0 ? /* @__PURE__ */ a("div", { className: "h-full flex flex-col items-center justify-center text-ha-muted py-12 sm:py-16", children: c === "connecting" ? /* @__PURE__ */ a(R, { children: [
            /* @__PURE__ */ a(J, { className: "h-6 w-6 animate-spin text-amber-400 mb-2" }),
            /* @__PURE__ */ a("p", { children: [
              "Connecting to ",
              o.host,
              ":",
              o.diag_port || 8888,
              "..."
            ] }),
            /* @__PURE__ */ a("p", { className: "text-[11px] text-ha-muted/70 mt-1", children: "Opening raw TCP diagnostic stream socket on demand" })
          ] }) : /* @__PURE__ */ a(R, { children: [
            /* @__PURE__ */ a(pt, { className: "h-8 w-8 text-ha-muted/70 mb-2" }),
            /* @__PURE__ */ a("p", { children: "Stream connected. Awaiting HVAC frames or telemetry..." })
          ] }) }) : /* @__PURE__ */ a("div", { className: "space-y-0.5", children: i.map((S, V) => {
            let $ = "text-ha-text";
            return S.level === "rx" ? $ = "text-emerald-400" : S.level === "tx" ? $ = "text-cyan-400" : S.level === "error" ? $ = "text-rose-400 font-semibold" : S.level === "warn" ? $ = "text-amber-400" : S.level === "system" && ($ = "text-purple-400"), /* @__PURE__ */ a(
              "div",
              {
                className: "flex items-start gap-2 py-0.5 hover:bg-ha-card-subtle/50 rounded px-1",
                children: [
                  /* @__PURE__ */ a("span", { className: "text-ha-muted/70 select-none shrink-0 font-mono text-[11px]", children: S.timestamp }),
                  /* @__PURE__ */ a("span", { className: `break-all ${$}`, children: S.text })
                ]
              },
              V
            );
          }) })
        }
      )
    }
  );
}, ua = ({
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
          fill: "#ffffff"
        }
      ),
      /* @__PURE__ */ a(
        "polygon",
        {
          points: "244.311,88.388 155.923,176.777 126.398,147.252 144.076,129.574 155.923,141.421 208.956,88.388 155.923,35.355 102.89,88.388 117.913,103.411 100.235,121.089 67.535,88.388 155.923,0",
          fill: "#0ea5e9"
        }
      )
    ] })
  }
), hs = () => {
  const e = k((x) => x.fleetNodes), t = k((x) => x.unmanagedCandidates), r = k((x) => x.isRefreshing), n = k((x) => x.expandedNodes), o = k((x) => x.searchQuery), s = k((x) => x.filterStatus), i = k((x) => x.selectedBrands), l = k((x) => x.selectedVersions), c = k((x) => x.submitting), d = k((x) => x.errors), m = k((x) => x.setSearchQuery), h = k((x) => x.setFilterStatus), p = k((x) => x.expandAll), u = k((x) => x.collapseAll), f = k((x) => x.subscribeFleet), g = k((x) => x.refreshFleet), _ = k((x) => x.probeNode), w = k((x) => x.toggleAccordion), v = k((x) => x.setSelectedBrand), b = k((x) => x.setSelectedVersion), N = k((x) => x.flashNode), y = k((x) => x.batchFlash), P = k((x) => x.mockAllUpdatesAvailable), C = k((x) => x.toggleMockAllUpdates), L = he(null);
  G(() => {
    let x;
    return f().then((T) => {
      x = T;
    }), _(), () => {
      x && x();
    };
  }, [f, _]), G(() => {
    const x = L.current;
    if (!x) return;
    let T = x.querySelector("ha-menu-button");
    T || (T = document.createElement("ha-menu-button"), x.appendChild(T));
    const re = k.getState().hass;
    re && (T.hass = re);
  }, []);
  const H = X(() => {
    const x = o.toLowerCase().trim();
    return e.filter((T) => {
      if (s === "online" && T.is_online === !1 || s === "offline" && T.is_online !== !1 || s === "outdated" && !Yt(T, void 0, P))
        return !1;
      if (x) {
        const re = (T.name || "").toLowerCase().includes(x), tt = (T.area || "").toLowerCase().includes(x), rt = (T.host || "").toLowerCase().includes(x), pe = (T.mac || "").toLowerCase().includes(x), Pe = (T.brand || "").toLowerCase().includes(x), He = (T.mac_suffix || "").toLowerCase().includes(x);
        return re || tt || rt || pe || Pe || He;
      }
      return !0;
    });
  }, [e, o, s, P]), S = e.length, V = e.filter((x) => x.is_online !== !1).length, $ = S - V, A = e.filter(
    (x) => Yt(x, void 0, P)
  ).length, Z = e.length > 0 && n.size === e.length;
  return /* @__PURE__ */ a("div", { className: "h-full w-full flex flex-col bg-ha-bg text-ha-text font-sans selection:bg-sky-500/30 overflow-hidden", children: [
    /* @__PURE__ */ a(ds, {}),
    /* @__PURE__ */ a(us, {}),
    /* @__PURE__ */ a("header", { className: "shrink-0 flex items-center justify-between border-b border-ha-border bg-ha-card px-4 sm:px-6 lg:px-8 py-3.5 shadow-sm z-10", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center gap-3.5", children: [
        /* @__PURE__ */ a(
          "div",
          {
            ref: L,
            className: "flex items-center md:hidden"
          }
        ),
        /* @__PURE__ */ a("div", { className: "h-10 w-10 rounded-xl bg-ha-card-subtle border border-ha-border flex items-center justify-center p-2 shrink-0 shadow-inner", children: /* @__PURE__ */ a(ua, { className: "h-5 w-auto" }) }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ a("h1", { className: "text-lg sm:text-xl font-bold text-ha-text tracking-tight", children: "LinkerLabs Firmware Supervisory" }),
          /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted hidden sm:block", children: "OpenHVAC controller fleet & differential firmware manager" })
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "flex items-center gap-2.5", children: [
        A > 0 && /* @__PURE__ */ a(
          B,
          {
            size: "sm",
            onClick: () => y(),
            className: "hidden md:flex text-sm bg-amber-600 hover:bg-amber-500 text-white font-medium items-center gap-2 h-9 px-3.5",
            children: [
              /* @__PURE__ */ a(At, { className: "h-4 w-4" }),
              /* @__PURE__ */ a("span", { children: [
                "Update All (",
                A,
                ")"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ a(
          B,
          {
            variant: "outline",
            size: "sm",
            disabled: r,
            onClick: () => g(),
            className: "flex items-center gap-2 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle h-9 px-3.5",
            children: [
              /* @__PURE__ */ a(
                Kr,
                {
                  className: `h-4 w-4 text-sky-400 ${r ? "animate-spin" : ""}`
                }
              ),
              /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: r ? "Checking Fleet..." : "Refresh" })
            ]
          }
        ),
        /* @__PURE__ */ a(
          B,
          {
            variant: "outline",
            size: "sm",
            onClick: () => C(),
            className: `flex items-center gap-1.5 text-xs border h-9 px-3 transition ${P ? "bg-amber-500/20 text-amber-300 border-amber-500/50" : "border-ha-border bg-ha-card text-ha-muted hover:text-ha-text"}`,
            title: "Dev: Simulate pending updates on all entities for cosmetic testing",
            children: [
              /* @__PURE__ */ a(Dn, { className: "h-4 w-4 text-amber-400" }),
              /* @__PURE__ */ a("span", { className: "hidden lg:inline", children: [
                "Mock Updates: ",
                P ? "ON" : "OFF"
              ] })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ a("main", { className: "flex-1 w-full overflow-y-auto overflow-x-hidden p-3 sm:p-5 lg:p-8 space-y-3.5 sm:space-y-5 pb-24 sm:pb-32", children: [
      /* @__PURE__ */ a(Yo, {}),
      /* @__PURE__ */ a(ls, { candidates: t }),
      /* @__PURE__ */ a(
        Te,
        {
          padding: "sm",
          className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3",
          children: [
            /* @__PURE__ */ a("div", { className: "relative flex-1 min-w-[220px]", children: [
              /* @__PURE__ */ a(ho, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ha-muted" }),
              /* @__PURE__ */ a(
                "input",
                {
                  type: "text",
                  value: o,
                  onChange: (x) => m(x.target.value),
                  placeholder: "Search controllers...",
                  className: "w-full pl-10 pr-3.5 py-2 text-sm bg-ha-bg border border-ha-border rounded-lg text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-sky-500/50"
                }
              )
            ] }),
            /* @__PURE__ */ a("div", { className: "flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 select-none", children: [
              /* @__PURE__ */ a(
                Ee,
                {
                  id: "all",
                  label: "All",
                  count: S,
                  active: s === "all",
                  onClick: h
                }
              ),
              /* @__PURE__ */ a(
                Ee,
                {
                  id: "outdated",
                  label: "Updates",
                  count: A,
                  active: s === "outdated",
                  onClick: h
                }
              ),
              /* @__PURE__ */ a(
                Ee,
                {
                  id: "online",
                  label: "Online",
                  count: V,
                  active: s === "online",
                  onClick: h
                }
              ),
              /* @__PURE__ */ a(
                Ee,
                {
                  id: "offline",
                  label: "Offline",
                  count: $,
                  active: s === "offline",
                  onClick: h
                }
              ),
              /* @__PURE__ */ a("div", { className: "h-5 w-px bg-ha-border mx-1 shrink-0" }),
              /* @__PURE__ */ a(
                B,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: Z ? u : p,
                  className: "h-8 px-2.5 text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-white shrink-0 flex items-center gap-1.5",
                  children: Z ? /* @__PURE__ */ a(R, { children: [
                    /* @__PURE__ */ a(Bn, { className: "h-4 w-4" }),
                    /* @__PURE__ */ a("span", { className: "hidden md:inline", children: "Collapse" })
                  ] }) : /* @__PURE__ */ a(R, { children: [
                    /* @__PURE__ */ a($t, { className: "h-4 w-4" }),
                    /* @__PURE__ */ a("span", { className: "hidden md:inline", children: "Expand" })
                  ] })
                }
              )
            ] })
          ]
        }
      ),
      H.length === 0 ? /* @__PURE__ */ a("div", { className: "text-center py-16 border border-dashed border-ha-border rounded-xl bg-ha-card/40 p-8", children: [
        /* @__PURE__ */ a(Ve, { className: "h-10 w-10 text-ha-muted mx-auto mb-3 opacity-50" }),
        /* @__PURE__ */ a("p", { className: "text-base font-medium text-ha-text", children: "No matching OpenHVAC controllers found" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted mt-1", children: "Try adjusting your search query or filter status." })
      ] }) : /* @__PURE__ */ a("div", { className: "space-y-4", children: H.map((x) => /* @__PURE__ */ a(
        is,
        {
          node: x,
          isExpanded: n.has(x.node_id),
          selectedBrand: i[x.node_id] || x.brand || "",
          selectedVersion: l[x.node_id] || x.latest_version || x.installed_version || "",
          isSubmitting: !!c[x.node_id],
          errorMessage: d[x.node_id],
          onToggle: w,
          onBrandChange: v,
          onVersionChange: b,
          onFlash: N
        },
        x.node_id
      )) })
    ] })
  ] });
}, ha = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}.\\!container{width:100%!important}.container{width:100%}@media(min-width:640px){.\\!container{max-width:640px!important}.container{max-width:640px}}@media(min-width:768px){.\\!container{max-width:768px!important}.container{max-width:768px}}@media(min-width:1024px){.\\!container{max-width:1024px!important}.container{max-width:1024px}}@media(min-width:1280px){.\\!container{max-width:1280px!important}.container{max-width:1280px}}@media(min-width:1536px){.\\!container{max-width:1536px!important}.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.inset-0{inset:0}.left-0{left:0}.left-3{left:.75rem}.left-3\\.5{left:.875rem}.right-2\\.5{right:.625rem}.right-3{right:.75rem}.top-1\\/2{top:50%}.top-3{top:.75rem}.top-full{top:100%}.z-10{z-index:10}.z-50{z-index:50}.col-span-2{grid-column:span 2 / span 2}.m-0{margin:0}.m-2{margin:.5rem}.-mx-1{margin-left:-.25rem;margin-right:-.25rem}.mx-1{margin-left:.25rem;margin-right:.25rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-auto{margin-top:auto;margin-bottom:auto}.-mr-1{margin-right:-.25rem}.mb-0\\.5{margin-bottom:.125rem}.mb-1{margin-bottom:.25rem}.mb-1\\.5{margin-bottom:.375rem}.mb-2{margin-bottom:.5rem}.mb-2\\.5{margin-bottom:.625rem}.mb-3{margin-bottom:.75rem}.mb-4{margin-bottom:1rem}.mb-6{margin-bottom:1.5rem}.ml-1\\.5{margin-left:.375rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.mr-1{margin-right:.25rem}.mr-1\\.5{margin-right:.375rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-1\\.5{margin-top:.375rem}.mt-2{margin-top:.5rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.line-clamp-2{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}.block{display:block}.inline-block{display:inline-block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.h-1\\.5{height:.375rem}.h-10{height:2.5rem}.h-12{height:3rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-7{height:1.75rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-full{height:100%}.h-px{height:1px}.max-h-64{max-height:16rem}.max-h-\\[50vh\\]{max-height:50vh}.max-h-\\[calc\\(100dvh-1\\.5rem\\)\\]{max-height:calc(100dvh - 1.5rem)}.max-h-\\[calc\\(100vh-1\\.5rem\\)\\]{max-height:calc(100vh - 1.5rem)}.min-h-0{min-height:0px}.min-h-\\[220px\\]{min-height:220px}.min-h-full{min-height:100%}.min-h-screen{min-height:100vh}.w-1\\.5{width:.375rem}.w-10{width:2.5rem}.w-12{width:3rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-5{width:1.25rem}.w-6{width:1.5rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-auto{width:auto}.w-full{width:100%}.w-px{width:1px}.min-w-0{min-width:0px}.min-w-\\[220px\\]{min-width:220px}.min-w-\\[8rem\\]{min-width:8rem}.max-w-2xl{max-width:42rem}.max-w-4xl{max-width:56rem}.max-w-6xl{max-width:72rem}.max-w-\\[200px\\]{max-width:200px}.max-w-\\[70\\%\\]{max-width:70%}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-sm{max-width:24rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-help{cursor:help}.cursor-not-allowed{cursor:not-allowed}.cursor-pointer{cursor:pointer}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-text{-webkit-user-select:text;-moz-user-select:text;user-select:text}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.items-baseline{align-items:baseline}.items-stretch{align-items:stretch}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-3\\.5{gap:.875rem}.gap-x-4{-moz-column-gap:1rem;column-gap:1rem}.gap-y-1{row-gap:.25rem}.space-y-0\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.125rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.125rem * var(--tw-space-y-reverse))}.space-y-1>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.25rem * var(--tw-space-y-reverse))}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-2\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.625rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.625rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-3\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.875rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.875rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.self-start{align-self:flex-start}.self-end{align-self:flex-end}.self-center{align-self:center}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overflow-x-hidden{overflow-x:hidden}.overscroll-contain{overscroll-behavior:contain}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre-wrap{white-space:pre-wrap}.break-all{word-break:break-all}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:1rem}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-xl{border-radius:.75rem}.border{border-width:1px}.border-2{border-width:2px}.border-b{border-bottom-width:1px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-amber-500\\/20{border-color:#f59e0b33}.border-amber-500\\/25{border-color:#f59e0b40}.border-amber-500\\/30{border-color:#f59e0b4d}.border-amber-500\\/40{border-color:#f59e0b66}.border-amber-500\\/50{border-color:#f59e0b80}.border-border{border-color:var(--ha-card-border)}.border-cyan-500\\/30{border-color:#06b6d44d}.border-emerald-500\\/20{border-color:#10b98133}.border-emerald-500\\/25{border-color:#10b98140}.border-emerald-500\\/30{border-color:#10b9814d}.border-fuchsia-500\\/25{border-color:#d946ef40}.border-fuchsia-500\\/30{border-color:#d946ef4d}.border-ha-border{border-color:var(--ha-card-border)}.border-ha-primary{border-color:var(--ha-primary)}.border-indigo-500\\/30{border-color:#6366f14d}.border-purple-500\\/20{border-color:#a855f733}.border-rose-500\\/20{border-color:#f43f5e33}.border-rose-500\\/30{border-color:#f43f5e4d}.border-rose-500\\/40{border-color:#f43f5e66}.border-rose-900\\/50{border-color:#88133780}.border-sky-500\\/25{border-color:#0ea5e940}.border-sky-500\\/30{border-color:#0ea5e94d}.border-sky-500\\/40{border-color:#0ea5e966}.border-slate-700{--tw-border-opacity: 1;border-color:rgb(51 65 85 / var(--tw-border-opacity, 1))}.border-slate-800{--tw-border-opacity: 1;border-color:rgb(30 41 59 / var(--tw-border-opacity, 1))}.border-transparent{border-color:transparent}.border-violet-500\\/30{border-color:#8b5cf64d}.border-white\\/\\[0\\.04\\]{border-color:#ffffff0a}.border-white\\/\\[0\\.05\\]{border-color:#ffffff0d}.border-white\\/\\[0\\.06\\]{border-color:#ffffff0f}.border-white\\/\\[0\\.08\\]{border-color:#ffffff14}.bg-amber-400{--tw-bg-opacity: 1;background-color:rgb(251 191 36 / var(--tw-bg-opacity, 1))}.bg-amber-500{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.bg-amber-500\\/10{background-color:#f59e0b1a}.bg-amber-500\\/15{background-color:#f59e0b26}.bg-amber-500\\/20{background-color:#f59e0b33}.bg-amber-600{--tw-bg-opacity: 1;background-color:rgb(217 119 6 / var(--tw-bg-opacity, 1))}.bg-black\\/80{background-color:#000c}.bg-card{background-color:var(--ha-card)}.bg-cyan-500\\/10{background-color:#06b6d41a}.bg-destructive{background-color:var(--ha-error)}.bg-emerald-400{--tw-bg-opacity: 1;background-color:rgb(52 211 153 / var(--tw-bg-opacity, 1))}.bg-emerald-500{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.bg-emerald-500\\/10{background-color:#10b9811a}.bg-emerald-500\\/15{background-color:#10b98126}.bg-emerald-600{--tw-bg-opacity: 1;background-color:rgb(5 150 105 / var(--tw-bg-opacity, 1))}.bg-fuchsia-500\\/10{background-color:#d946ef1a}.bg-fuchsia-500\\/15{background-color:#d946ef26}.bg-ha-bg{background-color:var(--ha-bg)}.bg-ha-border{background-color:var(--ha-card-border)}.bg-ha-card{background-color:var(--ha-card)}.bg-ha-card-subtle{background-color:var(--ha-card-subtle)}.bg-ha-muted{background-color:var(--ha-text-secondary)}.bg-ha-primary{background-color:var(--ha-primary)}.bg-indigo-500\\/10{background-color:#6366f11a}.bg-primary{background-color:var(--ha-primary)}.bg-purple-500\\/10{background-color:#a855f71a}.bg-rose-400{--tw-bg-opacity: 1;background-color:rgb(251 113 133 / var(--tw-bg-opacity, 1))}.bg-rose-500{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.bg-rose-500\\/10{background-color:#f43f5e1a}.bg-rose-500\\/15{background-color:#f43f5e26}.bg-rose-500\\/20{background-color:#f43f5e33}.bg-rose-600{--tw-bg-opacity: 1;background-color:rgb(225 29 72 / var(--tw-bg-opacity, 1))}.bg-rose-600\\/20{background-color:#e11d4833}.bg-rose-950\\/40{background-color:#4c051966}.bg-rose-950\\/60{background-color:#4c051999}.bg-secondary{background-color:var(--ha-card-subtle)}.bg-sky-400{--tw-bg-opacity: 1;background-color:rgb(56 189 248 / var(--tw-bg-opacity, 1))}.bg-sky-500{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.bg-sky-500\\/10{background-color:#0ea5e91a}.bg-sky-500\\/15{background-color:#0ea5e926}.bg-sky-600{--tw-bg-opacity: 1;background-color:rgb(2 132 199 / var(--tw-bg-opacity, 1))}.bg-slate-800{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.bg-slate-900{--tw-bg-opacity: 1;background-color:rgb(15 23 42 / var(--tw-bg-opacity, 1))}.bg-slate-950{--tw-bg-opacity: 1;background-color:rgb(2 6 23 / var(--tw-bg-opacity, 1))}.bg-teal-500\\/10{background-color:#14b8a61a}.bg-transparent{background-color:transparent}.bg-violet-500\\/10{background-color:#8b5cf61a}.bg-white\\/20{background-color:#fff3}.bg-gradient-to-br{background-image:linear-gradient(to bottom right,var(--tw-gradient-stops))}.from-amber-500\\/10{--tw-gradient-from: rgb(245 158 11 / .1) var(--tw-gradient-from-position);--tw-gradient-to: rgb(245 158 11 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.via-ha-card{--tw-gradient-to: rgb(255 255 255 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--ha-card) var(--tw-gradient-via-position), var(--tw-gradient-to)}.to-ha-card{--tw-gradient-to: var(--ha-card) var(--tw-gradient-to-position)}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1{padding:.25rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-2\\.5{padding:.625rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-6{padding:1.5rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-8{padding-left:2rem;padding-right:2rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-12{padding-top:3rem;padding-bottom:3rem}.py-16{padding-top:4rem;padding-bottom:4rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-2\\.5{padding-top:.625rem;padding-bottom:.625rem}.py-3\\.5{padding-top:.875rem;padding-bottom:.875rem}.pb-1{padding-bottom:.25rem}.pb-24{padding-bottom:6rem}.pb-3{padding-bottom:.75rem}.pl-10{padding-left:2.5rem}.pl-3{padding-left:.75rem}.pl-7{padding-left:1.75rem}.pr-1{padding-right:.25rem}.pr-3{padding-right:.75rem}.pr-3\\.5{padding-right:.875rem}.pr-8{padding-right:2rem}.pt-0{padding-top:0}.pt-0\\.5{padding-top:.125rem}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.font-sans{font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-\\[9px\\]{font-size:9px}.text-base{font-size:1rem;line-height:1.5rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xs{font-size:.75rem;line-height:1rem}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.capitalize{text-transform:capitalize}.italic{font-style:italic}.leading-none{line-height:1}.leading-relaxed{line-height:1.625}.tracking-tight{letter-spacing:-.025em}.tracking-wide{letter-spacing:.025em}.tracking-wider{letter-spacing:.05em}.tracking-widest{letter-spacing:.1em}.text-amber-100{--tw-text-opacity: 1;color:rgb(254 243 199 / var(--tw-text-opacity, 1))}.text-amber-200{--tw-text-opacity: 1;color:rgb(253 230 138 / var(--tw-text-opacity, 1))}.text-amber-300{--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.text-amber-400{--tw-text-opacity: 1;color:rgb(251 191 36 / var(--tw-text-opacity, 1))}.text-card-foreground{color:var(--ha-text-primary)}.text-cyan-400{--tw-text-opacity: 1;color:rgb(34 211 238 / var(--tw-text-opacity, 1))}.text-destructive-foreground{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.text-emerald-300{--tw-text-opacity: 1;color:rgb(110 231 183 / var(--tw-text-opacity, 1))}.text-emerald-400{--tw-text-opacity: 1;color:rgb(52 211 153 / var(--tw-text-opacity, 1))}.text-foreground{color:var(--ha-text-primary)}.text-fuchsia-300{--tw-text-opacity: 1;color:rgb(240 171 252 / var(--tw-text-opacity, 1))}.text-fuchsia-400{--tw-text-opacity: 1;color:rgb(232 121 249 / var(--tw-text-opacity, 1))}.text-fuchsia-400\\/80{color:#e879f9cc}.text-ha-muted{color:var(--ha-text-secondary)}.text-ha-primary{color:var(--ha-primary)}.text-ha-text{color:var(--ha-text-primary)}.text-indigo-300{--tw-text-opacity: 1;color:rgb(165 180 252 / var(--tw-text-opacity, 1))}.text-muted-foreground{color:var(--ha-text-secondary)}.text-primary{color:var(--ha-primary)}.text-primary-foreground{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.text-purple-300{--tw-text-opacity: 1;color:rgb(216 180 254 / var(--tw-text-opacity, 1))}.text-purple-400{--tw-text-opacity: 1;color:rgb(192 132 252 / var(--tw-text-opacity, 1))}.text-rose-100{--tw-text-opacity: 1;color:rgb(255 228 230 / var(--tw-text-opacity, 1))}.text-rose-200{--tw-text-opacity: 1;color:rgb(254 205 211 / var(--tw-text-opacity, 1))}.text-rose-300{--tw-text-opacity: 1;color:rgb(253 164 175 / var(--tw-text-opacity, 1))}.text-rose-300\\/80{color:#fda4afcc}.text-rose-300\\/90{color:#fda4afe6}.text-rose-400{--tw-text-opacity: 1;color:rgb(251 113 133 / var(--tw-text-opacity, 1))}.text-rose-400\\/60{color:#fb718599}.text-rose-500{--tw-text-opacity: 1;color:rgb(244 63 94 / var(--tw-text-opacity, 1))}.text-secondary-foreground{color:var(--ha-text-primary)}.text-sky-300{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.text-sky-400{--tw-text-opacity: 1;color:rgb(56 189 248 / var(--tw-text-opacity, 1))}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-300{--tw-text-opacity: 1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-teal-400{--tw-text-opacity: 1;color:rgb(45 212 191 / var(--tw-text-opacity, 1))}.text-violet-300{--tw-text-opacity: 1;color:rgb(196 181 253 / var(--tw-text-opacity, 1))}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline{text-decoration-line:underline}.underline-offset-2{text-underline-offset:2px}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-75{opacity:.75}.opacity-90{opacity:.9}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-inner{--tw-shadow: inset 0 2px 4px 0 rgb(0 0 0 / .05);--tw-shadow-colored: inset 0 2px 4px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-xl{--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-amber-500\\/50{--tw-shadow-color: rgb(245 158 11 / .5);--tw-shadow: var(--tw-shadow-colored)}.shadow-emerald-500\\/50{--tw-shadow-color: rgb(16 185 129 / .5);--tw-shadow: var(--tw-shadow-colored)}.shadow-rose-500\\/50{--tw-shadow-color: rgb(244 63 94 / .5);--tw-shadow: var(--tw-shadow-colored)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.backdrop-blur-md{--tw-backdrop-blur: blur(12px);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.transition{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-100{transition-duration:.1s}.duration-150{transition-duration:.15s}.duration-200{transition-duration:.2s}.duration-300{transition-duration:.3s}@keyframes enter{0%{opacity:var(--tw-enter-opacity, 1);transform:translate3d(var(--tw-enter-translate-x, 0),var(--tw-enter-translate-y, 0),0) scale3d(var(--tw-enter-scale, 1),var(--tw-enter-scale, 1),var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity, 1);transform:translate3d(var(--tw-exit-translate-x, 0),var(--tw-exit-translate-y, 0),0) scale3d(var(--tw-exit-scale, 1),var(--tw-exit-scale, 1),var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))}}.animate-in{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.fade-in{--tw-enter-opacity: 0}.fade-in-50{--tw-enter-opacity: .5}.zoom-in-95{--tw-enter-scale: .95}.duration-100{animation-duration:.1s}.duration-150{animation-duration:.15s}.duration-200{animation-duration:.2s}.duration-300{animation-duration:.3s}.running{animation-play-state:running}.paused{animation-play-state:paused}:host{display:block;box-sizing:border-box}:host(openhvac-panel){display:flex;flex-direction:column;width:100%;height:100%;height:100dvh;overflow:hidden;box-sizing:border-box}:host(openhvac-card){display:block;width:100%;box-sizing:border-box}:host,:root,.ha-react-app-root,.ha-react-portal-root,.openhvac-scope,#ha-portal-root{--radius: .5rem;--ha-bg: var(--primary-background-color, #0b0f19);--ha-card: var(--card-background-color, var(--ha-card-background, #111827));--ha-card-subtle: var(--secondary-background-color, #1a2234);--ha-card-border: var(--ha-card-border-color, rgba(255, 255, 255, .08));--ha-border-subtle: rgba(255, 255, 255, .04);--ha-primary: var(--primary-color, #0284c7);--ha-text-primary: var(--primary-text-color, #f3f4f6);--ha-text-secondary: var(--secondary-text-color, #9ca3af);--ha-success: var(--success-color, #10b981);--ha-warning: var(--warning-color, #f59e0b);--ha-error: var(--error-color, #ef4444);font-size:14px;line-height:1.5;font-family:var(--ha-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif);color:var(--ha-text-primary);background-color:var(--ha-bg)}.ha-react-app-root{width:100%;min-height:100%;box-sizing:border-box}:host(openhvac-panel) .ha-react-app-root{height:100%;display:flex;flex-direction:column;overflow:hidden}*,*:before,*:after{box-sizing:border-box}:host,.ha-react-app-root,main{scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.22) transparent}::-webkit-scrollbar{width:8px;height:8px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#fff3;border-radius:4px}::-webkit-scrollbar-thumb:hover{background:#ffffff61}.prose-ha{color:var(--ha-text-primary);line-height:1.6}.prose-ha h1{font-size:.95rem;font-weight:700;color:var(--ha-text-primary);margin-bottom:.5rem}.prose-ha h2{font-size:.85rem;font-weight:700;color:var(--ha-primary);margin-top:.75rem;margin-bottom:.35rem}.prose-ha h3{font-size:.8rem;font-weight:600;color:var(--ha-text-primary);margin-top:.5rem;margin-bottom:.25rem}.prose-ha p{margin-bottom:.5rem;color:var(--ha-text-secondary);font-size:.75rem}.prose-ha ul{list-style-type:disc;padding-left:1.25rem;margin-bottom:.5rem;display:flex;flex-direction:column;gap:.25rem}.prose-ha li{font-size:.75rem;color:var(--ha-text-secondary)}.prose-ha code{padding:.15rem .35rem;border-radius:.25rem;background:var(--ha-card-subtle);color:#f59e0b;font-family:monospace;font-size:.75rem}.prose-ha pre{padding:.75rem;border-radius:.5rem;background:var(--ha-card-subtle);border:1px solid var(--ha-card-border);overflow-x:auto;margin:.5rem 0;font-family:monospace;font-size:.75rem}.prose-ha a{color:var(--ha-primary);text-decoration:underline}.prose-ha strong{color:var(--ha-text-primary);font-weight:600}[data-device-offline=true]{opacity:.52;filter:grayscale(65%);pointer-events:none;-webkit-user-select:none;-moz-user-select:none;user-select:none;cursor:not-allowed;transition:opacity .2s ease,filter .2s ease}[data-device-offline=true] .allow-offline{pointer-events:auto;filter:none;opacity:1;cursor:pointer}.selection\\:bg-sky-500 *::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500 *::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30 *::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30 *::selection{background-color:#0ea5e94d}.selection\\:text-white *::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white *::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:bg-sky-500::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30::selection{background-color:#0ea5e94d}.selection\\:text-white::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:border-white\\/\\[0\\.08\\]:hover{border-color:#ffffff14}.hover\\:border-white\\/\\[0\\.12\\]:hover{border-color:#ffffff1f}.hover\\:bg-amber-500:hover{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.hover\\:bg-amber-500\\/30:hover{background-color:#f59e0b4d}.hover\\:bg-emerald-500:hover{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.hover\\:bg-ha-card-subtle:hover{background-color:var(--ha-card-subtle)}.hover\\:bg-rose-500:hover{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.hover\\:bg-rose-500\\/30:hover{background-color:#f43f5e4d}.hover\\:bg-rose-600\\/40:hover{background-color:#e11d4866}.hover\\:bg-rose-900\\/60:hover{background-color:#88133799}.hover\\:bg-sky-500:hover{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-700:hover{--tw-bg-opacity: 1;background-color:rgb(51 65 85 / var(--tw-bg-opacity, 1))}.hover\\:bg-white\\/\\[0\\.02\\]:hover{background-color:#ffffff05}.hover\\:bg-white\\/\\[0\\.06\\]:hover{background-color:#ffffff0f}.hover\\:text-ha-text:hover{color:var(--ha-text-primary)}.hover\\:text-sky-300:hover{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.hover\\:text-white:hover{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:opacity-90:hover{opacity:.9}.focus\\:border-ha-primary:focus{border-color:var(--ha-primary)}.focus\\:border-sky-400:focus{--tw-border-opacity: 1;border-color:rgb(56 189 248 / var(--tw-border-opacity, 1))}.focus\\:border-sky-500\\/50:focus{border-color:#0ea5e980}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-1:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-ha-primary:focus{--tw-ring-color: var(--ha-primary)}.focus\\:ring-ring:focus{--tw-ring-color: var(--ha-primary)}.focus\\:ring-sky-500:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(14 165 233 / var(--tw-ring-opacity, 1))}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-1:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-color: var(--ha-primary)}.active\\:bg-rose-500\\/40:active{background-color:#f43f5e66}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-50:disabled{opacity:.5}@media(min-width:640px){.sm\\:right-4{right:1rem}.sm\\:top-4{top:1rem}.sm\\:col-span-1{grid-column:span 1 / span 1}.sm\\:col-span-3{grid-column:span 3 / span 3}.sm\\:my-2{margin-top:.5rem;margin-bottom:.5rem}.sm\\:mt-0{margin-top:0}.sm\\:line-clamp-none{overflow:visible;display:block;-webkit-box-orient:horizontal;-webkit-line-clamp:none}.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:flex{display:flex}.sm\\:inline-flex{display:inline-flex}.sm\\:hidden{display:none}.sm\\:h-10{height:2.5rem}.sm\\:h-11{height:2.75rem}.sm\\:h-3\\.5{height:.875rem}.sm\\:h-6{height:1.5rem}.sm\\:h-8{height:2rem}.sm\\:h-9{height:2.25rem}.sm\\:max-h-\\[58vh\\]{max-height:58vh}.sm\\:max-h-\\[calc\\(100dvh-3rem\\)\\]{max-height:calc(100dvh - 3rem)}.sm\\:max-h-\\[calc\\(100vh-3rem\\)\\]{max-height:calc(100vh - 3rem)}.sm\\:min-h-\\[340px\\]{min-height:340px}.sm\\:w-10{width:2.5rem}.sm\\:w-11{width:2.75rem}.sm\\:w-3\\.5{width:.875rem}.sm\\:w-6{width:1.5rem}.sm\\:w-auto{width:auto}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:gap-2{gap:.5rem}.sm\\:gap-2\\.5{gap:.625rem}.sm\\:gap-3{gap:.75rem}.sm\\:gap-3\\.5{gap:.875rem}.sm\\:gap-4{gap:1rem}.sm\\:space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.sm\\:self-auto{align-self:auto}.sm\\:self-center{align-self:center}.sm\\:rounded-xl{border-radius:.75rem}.sm\\:p-2{padding:.5rem}.sm\\:p-3{padding:.75rem}.sm\\:p-4{padding:1rem}.sm\\:p-5{padding:1.25rem}.sm\\:p-6{padding:1.5rem}.sm\\:p-8{padding:2rem}.sm\\:px-2\\.5{padding-left:.625rem;padding-right:.625rem}.sm\\:px-3\\.5{padding-left:.875rem;padding-right:.875rem}.sm\\:px-4{padding-left:1rem;padding-right:1rem}.sm\\:px-6{padding-left:1.5rem;padding-right:1.5rem}.sm\\:py-1{padding-top:.25rem;padding-bottom:.25rem}.sm\\:py-16{padding-top:4rem;padding-bottom:4rem}.sm\\:pb-0{padding-bottom:0}.sm\\:pb-32{padding-bottom:8rem}.sm\\:pb-4{padding-bottom:1rem}.sm\\:pt-0{padding-top:0}.sm\\:pt-3{padding-top:.75rem}.sm\\:text-left{text-align:left}.sm\\:text-\\[11px\\]{font-size:11px}.sm\\:text-base{font-size:1rem;line-height:1.5rem}.sm\\:text-sm{font-size:.875rem;line-height:1.25rem}.sm\\:text-xl{font-size:1.25rem;line-height:1.75rem}.sm\\:text-xs{font-size:.75rem;line-height:1rem}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}.md\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.md\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.md\\:grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}.md\\:flex-row{flex-direction:row}.md\\:items-center{align-items:center}.md\\:p-6{padding:1.5rem}}@media(min-width:1024px){.lg\\:inline{display:inline}.lg\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.lg\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.lg\\:p-8{padding:2rem}.lg\\:px-8{padding-left:2rem;padding-right:2rem}}', ps = zr({
  component: hs,
  styles: ha,
  onHassChange: (e) => k.getState().setHass(e)
});
function fs(e, t = [], r, n = {}) {
  return X(() => {
    let o;
    if (t.length > 0) {
      if (e?.mac) {
        const L = e.mac.replace(/[:-]/g, "").toLowerCase();
        o = t.find((H) => H.clean_mac.toLowerCase() === L);
      }
      if (!o && e?.entity) {
        const L = e.entity;
        o = t.find(
          (H) => H.entry_id === L || L.includes(H.clean_mac)
        );
      }
      o || (o = t[0]);
    }
    let s = e?.entity;
    if (!s && o && (s = o.node_id), !s && r?.states) {
      const L = Object.keys(r.states).find(
        (H) => H.includes("openhvac") || H.startsWith("sensor.openhvac_") || H.startsWith("climate.openhvac_")
      );
      L && (s = L);
    }
    const i = s && r?.states ? r.states[s] : void 0, l = i?.attributes || {}, c = o ? o.node_id : s || "openhvac", d = o ? o.is_online !== !1 : !!(i && i.state !== "unavailable"), m = Math.min(
      Math.max(o ? o.ota_progress : l.update_percentage ?? 0, 0),
      100
    ), h = !!(o ? o.ota_in_progress || n[c] || n[o.entry_id] : l.in_progress || s && n[s]), p = (o ? o.brand : l.current_brand)?.toLowerCase(), u = o ? o.installed_version : l.installed_version, f = o ? o.latest_version : l.latest_version || u, g = o ? o.board_rev ? `Rev ${o.board_rev}` : void 0 : l.hw_revision ? `Rev ${l.hw_revision}` : void 0, _ = o ? o.active_slot : l.active_partition, w = (o ? o.status_message : l.status_message) || (h ? `Flashing target partition (${m}%)...` : "Idle"), v = o && o.available_brands && o.available_brands.length > 0 ? o.available_brands : l.available_brands && l.available_brands.length > 0 ? l.available_brands : p ? [p] : [], b = o && o.available_versions && o.available_versions.length > 0 ? o.available_versions : l.available_versions && l.available_versions.length > 0 ? l.available_versions : [], N = e?.title || o?.name || l.device_name || (o?.mac_suffix ? `OpenHVAC — ${o.mac_suffix}` : "OpenHVAC"), y = [
      o?.serial_number || l.serial_number ? `SN: ${o?.serial_number || l.serial_number}` : "Firmware Manager",
      o?.area || l.area ? `Area: ${o?.area || l.area}` : null,
      o?.host || l.ip_address ? o?.host || l.ip_address : null
    ].filter(Boolean), P = o || {
      entry_id: s || "openhvac",
      node_id: l.node_id || s || "openhvac",
      name: N,
      area: l.area || null,
      mac: l.mac || "",
      clean_mac: l.clean_mac || "",
      mac_suffix: l.mac_suffix || "",
      serial_number: l.serial_number || "",
      host: l.ip_address || "",
      ota_port: 3232,
      model: l.model ?? null,
      board_rev: g ?? null,
      brand: p ?? null,
      target_brand: p ?? null,
      installed_version: u ?? null,
      latest_version: f ?? null,
      active_slot: _ ?? null,
      available_brands: v,
      available_versions: b,
      is_online: d,
      ota_in_progress: h,
      ota_progress: m,
      status_message: w,
      advanced_telemetry: l.advanced_telemetry || {}
    }, C = o?.clean_mac || l.node_id || l.clean_mac;
    return {
      nodeKey: c,
      isOnline: d,
      progress: m,
      isFlashing: h,
      currentBrand: p,
      currentVersion: u,
      latestVersion: f,
      hwRevision: g,
      activeSlot: _,
      statusMessage: w,
      availableBrands: v,
      availableVersions: b,
      matchedNode: o,
      cardFleetNode: P,
      targetEntity: s,
      deviceTitle: N,
      subtitleParts: y,
      probeTargetId: C
    };
  }, [e?.title, e?.mac, e?.entity, t, r?.states, n]);
}
const bs = ({
  hass: e,
  config: t
}) => {
  const r = k((F) => F.hass), n = k((F) => F.selectedBrands), o = k((F) => F.selectedVersions), s = k((F) => F.submitting), i = k((F) => F.errors), l = k((F) => F.subscribeFleet), c = k((F) => F.setSelectedBrand), d = k((F) => F.setSelectedVersion), m = k((F) => F.fleetNodes), h = k((F) => F.flashNode), p = k((F) => F.flashEntity), u = k((F) => F.focusNode), f = k((F) => F.probeNode), g = k((F) => F.dismissRollbackAlert), [_, w] = E(!1), v = e || r, {
    nodeKey: b,
    isOnline: N,
    progress: y,
    isFlashing: P,
    currentBrand: C,
    currentVersion: L,
    latestVersion: H,
    hwRevision: S,
    activeSlot: V,
    statusMessage: $,
    availableBrands: A,
    availableVersions: Z,
    matchedNode: x,
    cardFleetNode: T,
    targetEntity: re,
    deviceTitle: tt,
    subtitleParts: rt,
    probeTargetId: pe
  } = fs(t, m, v, s);
  if (G(() => {
    let F;
    return l().then((_a) => {
      F = _a;
    }), () => {
      F && F();
    };
  }, [l]), G(() => {
    if (!(!_ || !pe))
      return f(x?.entry_id || pe), u(pe), () => {
        u(null);
      };
  }, [_, pe, x?.entry_id, u, f]), G(() => {
    if (b) {
      if (!n[b] && A.length > 0) {
        const F = C && A.includes(C) ? C : A[0];
        c(b, F);
      }
      if (!o[b]) {
        const F = H || (Z.length > 0 ? Z[0] : "");
        F && d(b, F);
      }
    }
  }, [
    b,
    n,
    o,
    A,
    Z,
    C,
    H,
    c,
    d
  ]), !v)
    return /* @__PURE__ */ a("div", { className: "p-4 text-xs text-ha-muted", children: "Connecting to Home Assistant..." });
  if (!x && !re)
    return /* @__PURE__ */ a("div", { className: "p-4 text-xs text-ha-muted", children: "Searching for OpenHVAC controllers..." });
  const Pe = n[b] || C || "", He = o[b] || H || L, pa = !!s[b], fa = i[b], ba = () => {
    x ? h(x) : re && p(re, Pe, He || "");
  }, { hasUpdate: Re } = St(L, H), ga = !!(T?.has_rollback_alert || T?.rollback_alert?.active), Ne = T?.rollback_alert || {};
  return /* @__PURE__ */ a(Te, { padding: "default", className: "space-y-4 select-none overflow-hidden", children: [
    /* @__PURE__ */ a(
      Ao,
      {
        icon: /* @__PURE__ */ a("div", { className: "h-8 w-8 rounded-lg bg-ha-card-subtle border border-ha-border flex items-center justify-center p-1.5 shrink-0 shadow-inner", children: /* @__PURE__ */ a(ua, { className: "h-4 w-auto" }) }),
        title: tt,
        subtitle: rt.join(" • "),
        actions: /* @__PURE__ */ a(R, { children: [
          /* @__PURE__ */ a(Bo, { rev: S }),
          /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              onClick: () => w(!_),
              className: `p-1.5 rounded-lg border transition ${_ ? "bg-amber-500/20 text-amber-300 border-amber-500/50" : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-border/40 hover:text-ha-text"}`,
              title: "Toggle Live Hardware & Telemetry Inspector",
              children: /* @__PURE__ */ a(ye, { className: "h-4 w-4" })
            }
          )
        ] })
      }
    ),
    ga && /* @__PURE__ */ a("div", { className: "rounded-lg bg-rose-500/10 border border-rose-500/30 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-rose-300 animate-in fade-in-50", children: [
      /* @__PURE__ */ a("div", { className: "flex items-start gap-2.5", children: [
        /* @__PURE__ */ a(_e, { className: "h-5 w-5 text-rose-400 shrink-0 mt-0.5" }),
        /* @__PURE__ */ a("div", { className: "text-xs sm:text-sm", children: [
          /* @__PURE__ */ a("span", { className: "font-semibold text-rose-200", children: "Firmware Rollback Detected:" }),
          " ",
          "Version",
          " ",
          /* @__PURE__ */ a("span", { className: "font-mono font-medium text-rose-100", children: Ne.attempted_version || "target version" }),
          " ",
          "failed to boot and",
          " ",
          Ne.reverted_slot ? /* @__PURE__ */ a(R, { children: [
            "rolled back to",
            " ",
            /* @__PURE__ */ a("span", { className: "font-mono font-medium text-rose-100", children: Ne.reverted_slot })
          ] }) : "rolled back",
          Ne.reason ? ` (${Ne.reason}).` : "."
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "flex items-center gap-2 shrink-0 self-end sm:self-center", children: [
        /* @__PURE__ */ a(
          B,
          {
            variant: "outline",
            size: "sm",
            onClick: () => w(!0),
            className: "border-rose-500/40 bg-rose-950/40 text-rose-200 hover:bg-rose-900/60 hover:text-white h-8 px-2.5 text-xs",
            children: "Inspect Diagnostics"
          }
        ),
        /* @__PURE__ */ a(
          B,
          {
            variant: "outline",
            size: "sm",
            onClick: () => {
              const F = x?.entry_id || x?.node_id || b;
              g(F);
            },
            className: "border-rose-500/40 bg-rose-950/40 text-rose-200 hover:bg-rose-900/60 hover:text-white h-8 px-2.5 text-xs allow-offline",
            children: "Dismiss"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center gap-1.5", children: [
      T?.mac_suffix && /* @__PURE__ */ a("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-ha-card-subtle text-ha-text border border-ha-border", children: [
        "SN: ",
        T.mac_suffix
      ] }),
      /* @__PURE__ */ a(
        Vo,
        {
          isOnline: N,
          hasUpdate: Re,
          hasError: N && !!(T?.advanced_telemetry?.power_fault || T?.advanced_telemetry?.cable_disconnected || T?.advanced_telemetry?.polarity_reversed)
        }
      ),
      /* @__PURE__ */ a(Do, { brand: C }),
      /* @__PURE__ */ a(Ho, { slot: V }),
      /* @__PURE__ */ a(To, { version: L, hasUpdate: Re }),
      Re && T?.latest_release_info?.scope && /* @__PURE__ */ a(zo, { scope: T.latest_release_info.scope }),
      Re && T?.latest_release_info?.is_prerelease && /* @__PURE__ */ a(Po, {}),
      !!(T?.telemetry?.static.identityCrc || T?.advanced_telemetry?.identity_crc) && /* @__PURE__ */ a("span", { className: "text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 font-medium", children: [
        /* @__PURE__ */ a(Ae, { className: "h-3 w-3" }),
        " CRC-32 OK"
      ] }),
      T?.identity_status && /* @__PURE__ */ a(
        oa,
        {
          isAuthentic: T.identity_status === "genuine_calibrated"
        }
      )
    ] }),
    _ && /* @__PURE__ */ a(
      ma,
      {
        node: T,
        onClose: () => w(!1)
      }
    ),
    /* @__PURE__ */ a(
      Yr,
      {
        isOnline: N,
        lastSeen: T?.last_seen,
        lastSeenFormatted: T?.last_seen_formatted,
        children: /* @__PURE__ */ a(
          da,
          {
            id: b,
            currentBrand: C,
            currentVersion: L,
            latestVersion: H,
            availableBrands: A,
            availableBrandDescriptors: T?.available_brand_descriptors,
            availableVersions: Z,
            brandAvailableVersions: T?.brand_available_versions,
            isOnline: N,
            isFlashing: P,
            progress: y,
            statusMessage: $,
            selectedBrand: Pe,
            selectedVersion: He || "",
            isSubmitting: pa,
            errorMessage: fa,
            onBrandChange: (F) => c(b, F),
            onVersionChange: (F) => d(b, F),
            onFlash: ba,
            buttonLabel: "Flash Engine via LAN",
            compact: !0
          }
        )
      }
    )
  ] });
}, gs = zr({
  component: bs,
  styles: ha,
  cardSize: 4,
  getStubConfig: (e, t) => {
    if (t && t.length > 0) {
      const r = t.find(
        (n) => n.includes("openhvac") || n.startsWith("sensor.openhvac_")
      );
      return r ? { entity: r } : { entity: t[0] };
    }
    return { entity: "" };
  }
});
window.customIconsets = window.customIconsets || {};
window.customIconsets.openhvac = async () => ({
  path: "M9.33,5.06L2.39,11.95L9.33,18.89L16.22,12.0L13.69,9.42L12.33,10.78L13.5,12.0L9.38,16.12L5.16,12.0L9.28,7.83L10.27,8.72L11.62,7.36ZM14.62,5.06L7.73,11.95L10.27,14.53L11.62,13.17L10.45,11.95L14.58,7.83L18.8,11.95L14.67,16.12L13.69,15.23L12.33,16.59L14.62,18.89L21.56,11.95Z",
  viewBox: "0 0 24 24"
});
try {
  customElements.get("openhvac-card") || customElements.define("openhvac-card", gs);
} catch {
}
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", ps);
} catch {
}
window.customCards = window.customCards || [];
window.customCards.some((e) => e.type === "openhvac-card") || window.customCards.push({
  type: "openhvac-card",
  name: "LinkerLabs OpenHVAC Card",
  description: "LinkerLabs supervisor interface for HVAC protocol engine swaps and LAN differential OTA updates.",
  preview: !0,
  documentationURL: "https://github.com/LinkerLabs/ha-openhvac"
});
console.info(
  "%c OPENHVAC-SUPERVISOR (React+shadcn) %c v2.0.0 ",
  "color: white; background: #0284c7; font-weight: 700; border-radius: 3px 0 0 3px;",
  "color: #0284c7; background: #09090b; font-weight: 700; border-radius: 0 3px 3px 0;"
);
export {
  dn as HassErrorBoundary,
  gs as OpenHVACCard,
  ps as OpenHVACPanel,
  Tr as PortalContext,
  cn as PortalProvider,
  un as adoptStylesheet,
  mn as createAdoptedStylesheet,
  zr as createHassElement,
  ln as usePortalContainer
};
