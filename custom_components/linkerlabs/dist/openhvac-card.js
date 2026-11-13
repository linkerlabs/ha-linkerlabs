var y, Wt, te, Je, Le, Gt, $e, Kt, it, Xe, Zt, De = Symbol.for("pv"), Fe = {}, Te = [], Rr = /^m(i|n|o|s|text|space)$/, Re = Array.isArray, Ee = Te.slice, re = Object.assign;
function oe(e) {
  e && e.parentNode && e.remove();
}
function Q(e, r, a) {
  var n, o, s, i = {}, l = arguments.length;
  for (s in r) s == "key" ? n = r[s] : s == "ref" && typeof e != "function" ? o = r[s] : i[s] = r[s];
  return l > 2 && (i.children = l > 3 ? Ee.call(arguments, 2) : a), se(e, i, n, o, null);
}
function Er(e, r, a) {
  var n, o, s, i = re({}, e.props), l = arguments.length;
  for (s in r) s == "key" ? n = r[s] : s == "ref" && typeof e.type != "function" ? o = r[s] : i[s] = r[s];
  return l > 2 && (i.children = l > 3 ? Ee.call(arguments, 2) : a), se(e.type, i, n !== void 0 ? n : e.key, o !== void 0 ? o : e.ref, null);
}
function se(e, r, a, n, o) {
  var s = { type: e, props: r, key: a, ref: n, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: De, __v: o || ++Wt, __i: -1, __u: 0 };
  return !o && y.vnode && y.vnode(s), s;
}
function Or() {
  return { current: null };
}
function H(e) {
  return e.children;
}
function K(e, r) {
  this.props = e, this.context = r, this.__g = 0;
}
function ae(e, r) {
  if (r == null) return e.__ && ae(e.__, e.__i + 1);
  for (var a; r < e.__k.length; r++) if ((a = e.__k[r]) && a.__e) return a.__e;
  return typeof e.type != "function" || e.props.__P ? null : ae(e);
}
function Br(e) {
  var r, a = e.__v, n = a.__e, o = [], s = [], i = e.__P;
  i && ((r = re({ constructor: De }, a)).__v = a.__v + 1, y.vnode && y.vnode(r), lt(i, r, a, e.__n, i.namespaceURI, 32 & a.__u ? [n] : null, o, n || ae(a), 32 & a.__u, s), r.__v = a.__v, r.__.__k[r.__i] = r, tr(o, r, s), a.__ = a.__e = null, r.__e != n && Yt(r));
}
function Yt(e) {
  if ((e = e.__) && e.__c && !e.props.__P) return e.__e = null, e.__k.some(function(r) {
    return r && (e.__e = r.__e);
  }), Yt(e);
}
function et(e) {
  (8 & e.__g || (e.__g |= 8, te.push(e), Le++)) && Je == y.debounceRendering || ((Je = y.debounceRendering) || queueMicrotask)(Qt);
}
function Qt() {
  try {
    for (var e, r = 1; te.length; ) te.length > r && te.sort(Gt), e = te.shift(), r = te.length, 8 & e.__g && Br(e);
  } finally {
    (Le = te.length) && (Je || queueMicrotask)(Qt);
  }
}
function Jt(e, r, a, n, o, s, i, l, c, d, p) {
  var h, f, m, g, _, u, v = n.__k || Te, b = r.length;
  for (c = Ur(a, r, v, c, b), h = 0; h < b; h++) (m = a.__k[h]) != null && (f = ~m.__i && v[m.__i] || Fe, m.__i = h, u = lt(e, m, f, o, s, i, l, c, d, p), g = m.__e, (f.ref != m.ref || 8 & f.__u) && (f.ref && ct(f.ref, null, m, f), m.ref && p.push(m.ref, m.__c || g, m)), _ = _ || g, 4 & m.__u ? (c = Xt(m, c, e, !f.__v), f.__e && (f.__e = null)) : typeof m.type == "function" && u !== void 0 ? c = u : g && (c = g.nextSibling), m.__u &= -21);
  return a.__e = _, c;
}
function Ur(e, r, a, n, o) {
  var s, i, l, c, d, p, h, f, m, g = a.length, _ = g, u = 0, v = 0, b = e.__k = Array(o);
  for (s = 0; s < o; s++) (i = r[s]) != null && typeof i != "boolean" && typeof i != "function" ? (typeof i != "object" || i.constructor === String ? i = b[s] = se(null, i) : Re(i) ? i = b[s] = se(H, { children: i }) : i.constructor === De && i.__b ? i = b[s] = se(i.type, i.props, i.key, i.ref, i.__v) : b[s] = i, c = s + u, i.__ = e, i.__b = e.__b + 1, l = null, ~(d = i.__i = Ir(i, a, c, _)) && (_--, (l = a[d]) && (l.__u |= 2)), l && l.__v ? (i.__u |= 16, d == c - 1 ? u-- : d == c + 1 ? u++ : d != c && (d > c ? u-- : u++, v = 1)) : (~d || (o > g ? u-- : o < g && u++), typeof i.type != "function" && (i.__u |= 4))) : b[s] = null;
  if (v) {
    for (p = [], h = [], s = 0; s < o; s++) if ((i = b[s]) && 16 & i.__u) {
      for (u = 0, f = p.length; u < f; ) p[m = u + f >> 1] < i.__i ? u = m + 1 : f = m;
      p[u] = i.__i, h[s] = u + 1;
    }
    for (u = p.length; s--; ) h[s] && (h[s] == u ? u-- : b[s].__u |= 4);
  }
  if (_) for (s = 0; s < g; s++) !(l = a[s]) || 2 & l.__u || (l.__e == n && (n = ae(l)), dt(l, l));
  return n;
}
function Xt(e, r, a, n) {
  var o, s, i, l;
  if (typeof e.type == "function") {
    if (e.props.__P) return r;
    if (o = e.__k) for (s = 0; s < o.length; s++) o[s] && (o[s].__ = e, r = Xt(o[s], r, a, !1));
    return r;
  }
  for (r && !r.parentNode && (r = ae(e)) && !r.parentNode && (r = null), i = e.__e, l = r; l && l.nodeType == 8; ) l = l.nextSibling;
  for (i != l && (!n && a.moveBefore && i.parentNode ? a.moveBefore(i, r) : a.insertBefore(i, r || null)), r = i; (r = r && r.nextSibling) && r.nodeType == 8 && !r.data.startsWith("$s"); ) ;
  return r;
}
function ie(e, r) {
  return r = r || [], e != null && typeof e != "boolean" && (Re(e) ? e.some(function(a) {
    ie(a, r);
  }) : r.push(e)), r;
}
function Ir(e, r, a, n) {
  var o, s = e.key, i = e.type, l = r[a], c = l && !(2 & l.__u);
  if (l === null && s == null || c && s == l.key && i == l.type) return a;
  if (n > (c ? 1 : 0)) {
    for (o = a - 1; o >= 0; o--) if ((l = r[o]) && !(2 & l.__u) && s == l.key && i == l.type) return o;
    for (o = a + 1; o < r.length; o++) if ((l = r[o]) && !(2 & l.__u) && s == l.key && i == l.type) return o;
  }
  return -1;
}
function kt(e, r, a) {
  a == null && (a = ""), r[0] == "-" ? e.setProperty(r, a) : e[r] = a;
}
function Ce(e, r, a, n, o) {
  var s, i;
  if (r == "style") if (typeof a == "string") e.style.cssText = a;
  else {
    if (typeof n == "string" && (e.style.cssText = n = ""), n) for (r in n) a && r in a || kt(e.style, r);
    if (a) for (r in a) n && a[r] == n[r] || kt(e.style, r, a[r]);
  }
  else if (r[0] == "o" && r[1] == "n") typeof a != "function" && (a = null), typeof n != "function" && (n = null), (e.__e || (e.__e = {}))[r] = a, a && n || (i = Xe[r] || (Xe[r] = qr(r)), (e.__a || (e.__a = {}))[r] = it, s = r != (r = r.replace(Kt, "$1")), (r = r.slice(2))[0] < "a" && (r = r.toLowerCase()), a ? e.addEventListener(r, i, s) : e.removeEventListener(r, i, s));
  else {
    if (o == "http://www.w3.org/2000/svg") r = r.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
    else if (r != "width" && r != "height" && r != "href" && r != "list" && r != "form" && r != "tabIndex" && r != "download" && r != "rowSpan" && r != "colSpan" && r != "role" && r != "popover" && r in e) try {
      return void (e[r] = a ?? "");
    } catch {
    }
    if (typeof a == "function") return;
    a == null || a === !1 && r[4] != "-" ? e.removeAttribute(r) : e.setAttribute(r, r == "popover" && a == 1 ? "" : a);
  }
}
function qr(e) {
  return function(r) {
    var a = this.__e;
    if (a) {
      if (a = a[e], r[$e] == null) r[$e] = it++;
      else if (r[$e] < this.__a[e]) return;
      return a(y.event ? y.event(r) : r);
    }
  };
}
function lt(e, r, a, n, o, s, i, l, c, d) {
  var p, h, f, m, g, _, u, v, b, $, w, B, M, T, P, O, x, C, N = r.type;
  if (r.constructor !== De) return null;
  128 & a.__u && (c = 32 & a.__u, p = a.__c.__z) && (r.__u |= c, h = s = [], p.nodeType == 8 ? l = Me(p, s) : s.push(p), l = s[0] || l), (p = y.__b) && p(r);
  e: if (typeof N == "function") {
    f = i.length;
    try {
      if (v = r.props, b = (p = N.prototype) && p.render, $ = (p = N.contextType) && n[p.__c], w = p ? $ ? $.props.value : p.__ : n, (m = a.__c) ? (r.__c = m, 2 & m.__g && (m.__g |= 1)) : (b ? r.__c = m = new N(v, w) : (r.__c = m = new K(v, w), m.constructor = N, m.render = Gr), $ && $.sub(m), m.state || (m.state = {}), m.__n = n, m.__g |= 8, m.__h = [], m.__k = []), b && (m.__s || (m.__s = m.state), N.getDerivedStateFromProps && (m.__s == m.state && (m.__s = re({}, m.__s)), re(m.__s, N.getDerivedStateFromProps(v, m.__s)))), g = m.props, _ = m.state, m.__v = r, a.__c) {
        if (v !== g && b && !N.getDerivedStateFromProps && m.componentWillReceiveProps && m.componentWillReceiveProps(v, w), r.__v == a.__v && !(8 & m.__g) || !(4 & m.__g) && m.shouldComponentUpdate && m.shouldComponentUpdate(v, m.__s, w) === !1) {
          r.__v != a.__v && (m.props = v, m.state = m.__s, m.__g &= -9), r.__e = a.__e, r.__k = a.__k, r.__k.some(function(L) {
            L && (L.__ = r);
          }), Te.push.apply(m.__h, m.__k), m.__k = [], m.__h.length && i.push(m), l = ae(a);
          break e;
        }
        m.componentWillUpdate && m.componentWillUpdate(v, m.__s, w), b && m.componentDidUpdate && m.__h.push(function() {
          m.componentDidUpdate(g, _, u);
        });
      } else b && !N.getDerivedStateFromProps && m.componentWillMount && m.componentWillMount(), b && m.componentDidMount && m.__h.push(m.componentDidMount);
      m.context = w, m.props = v, m.__P = e, m.__g &= -5, B = y.__r, M = b ? 25 : 0;
      do
        m.__g &= -9, B && B(r), p = m.render(m.props, m.state = m.__s, m.context);
      while (8 & m.__g && ++M < 25);
      b && (Te.push.apply(m.__h, m.__k), m.__k = []), m.state = m.__s, m.getChildContext && (n = re({}, n, m.getChildContext())), b && a.__c && m.getSnapshotBeforeUpdate && (u = m.getSnapshotBeforeUpdate(g, _)), T = p && p.type === H && p.key == null ? p.props.children : p, v.__P && (p = l, o = (e = v.__P).namespaceURI, c = s = null, a.props && a.props.__P != e && (a.__k.some(function(L) {
        L && dt(L, L);
      }), a.__k = null), l = a.__k ? ae(a, 0) : null), l = Jt(e, Re(T) ? T : [T], r, a, n, o, s, i, l, c, d), v.__P && (r.__e = null, l = p), r.__u &= -161, h && h.some(oe), m.__h.length && i.push(m), 1 & m.__g && (m.__g &= -4);
    } catch (L) {
      if (i.length = f, r.__v = null, c || s) if (L && L.then) {
        if (r.__u |= 128 | c, s) {
          for (~(x = s.indexOf(l || void 0)) || (x = s.length); (C = s[x - 1]) && C.nodeType == 8; ) x--;
          for (; x < s.length; x++) if (C = s[x]) if (s[x] = null, P) {
            if (C == O) break;
          } else {
            if (C.nodeType != 8) break;
            C.data.startsWith("$s") && (O = Me(P = C));
          }
        }
        if (!P) {
          for (; l && l.nodeType == 8 && l.nextSibling; ) l = l.nextSibling;
          P = l;
        }
        (p = Me(P = r.__c.__z || (r.__c.__z = P))) ? (r.__e = P, l = p) : r.__e = l, l = l && l.nextSibling;
      } else s && s.some(oe);
      else r.__e = a.__e;
      r.__k || (r.__k = a.__k || []), L && L.then || er(r), y.__e(L, r, a);
    }
  } else l = r.__e = Wr(a.__e, r, a, n, o, s, i, c, d, e);
  return (p = y.diffed) && p(r), l;
}
function Me(e, r) {
  if (e && e.nodeType == 8 && e.data.startsWith("$s")) for (var a = 1; e = e.nextSibling; ) {
    if (e.nodeType == 8) {
      if (e.data.startsWith("$s")) a++;
      else if (e.data.startsWith("/$s") && !--a) return e;
    }
    r && r.push(e);
  }
}
function er(e) {
  e && (e.__c && (e.__c.__g |= 4), e.__k && e.__k.some(er));
}
function tr(e, r, a) {
  for (var n = 0; n < a.length; ) ct(a[n++], a[n++], a[n++]);
  y.__c && y.__c(r, e), e.some(function(o) {
    try {
      e = o.__h, o.__h = [], e.some(function(s) {
        s.call(o);
      });
    } catch (s) {
      y.__e(s, o.__v);
    }
  });
}
function Wr(e, r, a, n, o, s, i, l, c, d) {
  var p, h, f, m, g, _, u, v, b = a.props || Fe, $ = r.props, w = r.type;
  if (w == "svg" ? o = "http://www.w3.org/2000/svg" : w == "math" ? o = "http://www.w3.org/1998/Math/MathML" : o || (o = "http://www.w3.org/1999/xhtml"), s) {
    for (p = 0; p < s.length; p++) if ((g = s[p]) && (w ? g.localName == w : g.nodeType == 3)) {
      e = g, s[p] = null;
      break;
    }
  }
  if (!e) {
    if (v = d.ownerDocument || document, !w) return v.createTextNode($);
    e = v.createElementNS(o, w, $.is ? $ : d), l && (y.__m && y.__m(r, s), l = !1), s = null;
  }
  if (w) {
    if (d = w == "template" && e.content || e, s = w == "textarea" && $.defaultValue != null ? null : s && Ee.call(d.childNodes), !l && s) for (b = {}, p = 0; p < e.attributes.length; p++) b[(g = e.attributes[p]).name] = g.value;
    for (p in b) g = b[p], p == "dangerouslySetInnerHTML" ? f = g : p == "children" || p in $ || p == "value" && "defaultValue" in $ || p == "checked" && "defaultChecked" in $ || Ce(e, p, null, g, o);
    for (p in $) g = $[p], p == "children" ? m = g : p == "dangerouslySetInnerHTML" ? h = g : p == "value" ? _ = g : p == "checked" ? u = g : l && typeof g != "function" || b[p] === g || Ce(e, p, g, b[p], o);
    h ? (l || f && (h.__html == f.__html || h.__html == e.innerHTML) || (e.innerHTML = h.__html), r.__k = []) : (f && (e.textContent = ""), (w == "foreignObject" || o == "http://www.w3.org/1998/Math/MathML" && Rr.test(w)) && (o = "http://www.w3.org/1999/xhtml"), Jt(d, Re(m) ? m : [m], r, a, n, o, s, i, s ? s[0] : a.__k && ae(a, 0), l, c), s && s.some(oe)), l && w != "textarea" || (p = "value", w == "progress" && _ == null ? e.removeAttribute(p) : _ == null || _ === e[p] && (w != "progress" || _) || Ce(e, p, _, b[p], o), p = "checked", u != null && u != e[p] && Ce(e, p, u, b[p], o));
  } else b === $ || l && e.data == $ || (e.data = $);
  return e;
}
function ct(e, r, a, n) {
  try {
    typeof e == "function" ? r ? r.__x = e(r) || 1 : n && (n = n.__c || n.__e) && (r = n.__x) && (n.__x = null, typeof r == "function" ? r() : e(null)) : e.current = r;
  } catch (o) {
    y.__e(o, a);
  }
}
function dt(e, r, a) {
  var n, o, s, i;
  if (y.unmount && y.unmount(e), !(n = e.ref) || n.current && n.current != e.__e || ct(n, null, r, e), n = e.__c) {
    if (n.componentWillUnmount) try {
      n.componentWillUnmount();
    } catch (l) {
      y.__e(l, r);
    }
    n.__P = n.__n = null;
  }
  if (n = e.__k) for (i = 0; i < n.length; i++) n[i] && dt(n[i], r, typeof e.type != "function" || a && !e.props.__P);
  !a && (n = e.__c) && (n = n.__z) && (o = Me(n, s = [])) && (n == e.__e && s.some(oe), oe(o), oe(n)), a || oe(e.__e), e.__e = e.__c = e.__ = null;
}
function Gr(e, r, a) {
  return this.constructor(e, a);
}
function mt(e, r) {
  var a, n, o, s;
  y.__ && y.__(e, r), r.nodeType == 9 && (r = r.documentElement), n = (a = e && 32 & e.__u) ? null : r.__k, r.__k = se(H, { children: [e] }), o = [], s = [], lt(r, r.__k, n || Fe, Fe, r.namespaceURI, n ? null : r.firstChild ? Ee.call(r.childNodes) : null, o, n ? n.__e : r.firstChild, a, s), tr(o, r.__k, s), r.__k.props.children = null;
}
function Kr(e, r) {
  e && typeof e == "object" && (e.__u |= 32), mt(e, r);
}
function Oe(e) {
  function r(a) {
    var n, o;
    return this.getChildContext || (n = /* @__PURE__ */ new Set(), (o = {})[r.__c] = this, this.getChildContext = function() {
      return o;
    }, this.shouldComponentUpdate = function(s) {
      this.props.value != s.value && n.forEach(function(i) {
        i.__g |= 4, et(i);
      });
    }, this.sub = function(s) {
      n.add(s);
      var i = s.componentWillUnmount;
      s.componentWillUnmount = function() {
        n.delete(s), i && i.call(s);
      };
    }), a.children;
  }
  return r.__c = "__cC" + Zt++, r.__ = e, r.Provider = (r.Consumer = function(a, n) {
    return a.children(n);
  }).contextType = r, r;
}
function Zr(e) {
  return e.children;
}
function Yr(e, r) {
  return se(Zr, { __P: r, children: e });
}
y = { __e: function(e, r, a, n) {
  for (var o, s, i; r = r.__; ) if ((o = r.__c) && !(1 & o.__g)) {
    o.__g |= 4;
    try {
      if ((i = (s = o.constructor) && s.getDerivedStateFromError) && o.setState(s.getDerivedStateFromError(e)), o.componentDidCatch && (o.componentDidCatch(e, n || {}), i = 1), i && 8 & o.__g) return void (o.__g |= 2);
    } catch (l) {
      e = l;
    }
  }
  throw Le = 0, e;
} }, Wt = 0, K.prototype.setState = function(e, r) {
  var a = this.__s;
  a && a != this.state || (a = this.__s = re({}, this.state)), typeof e == "function" && (e = e(re({}, a), this.props)), e && (re(a, e), this.__v && (r && this.__k.push(r), et(this)));
}, K.prototype.forceUpdate = function(e) {
  this.__v && (this.__g |= 4, e && this.__h.push(e), et(this));
}, K.prototype.render = H, te = [], Le = 0, Gt = function(e, r) {
  return e.__v.__b - r.__v.__b;
}, $e = Symbol(), Kt = /(PointerCapture)$|Capture$/i, it = 0, Xe = {}, Zt = 0;
var Qr = Symbol.for("pv"), Jr = 0;
function t(e, r, a, n, o, s) {
  r || (r = {});
  var i, l, c = r;
  if ("ref" in c && typeof e != "function") for (l in c = {}, r) l == "ref" ? i = r[l] : c[l] = r[l];
  var d = { type: e, props: c, key: a, ref: i, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: Qr, __v: --Jr, __i: -1, __u: 0 };
  return y.vnode && y.vnode(d), d;
}
var ne, E, Ze, Ct, tt = Object.is, he = 0, rr = [], rt = [], R = y, St = R.__b, $t = R.__r, Mt = R.diffed, At = R.__c, Lt = R.unmount, Ft = R.__;
function ue(e, r) {
  R.__h && R.__h(E, e, he || r), he = 0;
  var a = E.__H || (E.__H = { __: [], __h: [] });
  return e >= a.__.length && a.__.push({}), a.__[e];
}
function j(e) {
  return he = 1, pt(sr, e);
}
function pt(e, r, a) {
  var n = ue(ne++, 2);
  if (n.t = e, !n.__c && (n.__ = [a ? a(r) : sr(void 0, r), function(s) {
    var i = (n.__N || n.__)[0], l = n.t(i, s);
    tt(i, l) || (n.__N = [l, n.__[1]], n.__c.setState({}));
  }], n.__c = E, !E.__f)) {
    E.__f = !0;
    var o = E.shouldComponentUpdate;
    E.shouldComponentUpdate = function(s, i, l) {
      var c = this.__H;
      if (!c) return !0;
      var d = !1, p = this.props != s;
      if (c.__.some(function(f) {
        f.__N && (d = !0, tt(f.__[0], f.__N[0]) || (p = !0));
      }), o) {
        var h = o.call(this, s, i, l);
        return d ? h || p : h;
      }
      return !d || p;
    };
  }
  return n.__;
}
function G(e, r) {
  var a = ue(ne++, 3);
  !R.__s && ut(a.__H, r) && (a.__P = !0, a.__ = e, a.u = r, E.__H.__h.push(a));
}
function we(e, r) {
  var a = ue(ne++, 4);
  !R.__s && ut(a.__H, r) && (a.__P = !1, a.__ = e, a.u = r, E.__h.push(a));
}
function fe(e) {
  return he = 5, de(function() {
    return { current: e };
  }, []);
}
function ar(e, r, a) {
  he = 6, we(function() {
    if (typeof e == "function") {
      var n = e(r());
      return function() {
        e(null), typeof n == "function" && n();
      };
    }
    if (e) return e.current = r(), function() {
      return e.current = null;
    };
  }, a == null ? a : a.concat(e));
}
function de(e, r) {
  var a = ue(ne++, 7);
  return ut(a.__H, r) && (a.__ = e(), a.__H = r), a.__;
}
function ht(e, r) {
  return he = 8, de(function() {
    return e;
  }, r);
}
function J(e) {
  var r = E.context[e.__c], a = ue(ne++, 9);
  return a.c = e, r ? (a.__ == null && (a.__ = !0, r.sub(E)), r.props.value) : e.__;
}
function nr(e, r) {
  R.useDebugValue && R.useDebugValue(r ? r(e) : e);
}
function or() {
  var e = ue(ne++, 11);
  if (!e.__) {
    for (var r = E.__v; !r.__m && r.__; ) r = r.__;
    var a = r.__m || (r.__m = [0, 0]);
    e.__ = "P" + a[0] + "-" + a[1]++;
  }
  return e.__;
}
function Xr() {
  var e;
  do {
    for (; e = rt.shift(); ) try {
      xe(e);
    } catch (a) {
      R.__e(a, { __: (e = e.__P) && e.__v });
    }
    for (; e = rr.shift(); ) {
      var r = e.__H;
      if (e.__P && r) try {
        r.__h.some(xe), r.__h.some(at), r.__h = [];
      } catch (a) {
        r.__h = [], R.__e(a, e.__v);
      }
    }
  } while (rt.length);
}
R.__b = function(e) {
  E = null, St && St(e);
}, R.__ = function(e, r) {
  e && r.__k && r.__k.__m && (e.__m = r.__k.__m), Ft && Ft(e, r);
}, R.__r = function(e) {
  $t && $t(e), ne = 0;
  var r = (E = e.__c).__H;
  r && (Ze == E ? E.__h = [] : (r.__h.some(xe), r.__h.some(at), ne = 0), r.__h = [], r.__.some(function(a) {
    a.__N && (a.__ = a.__N), a.u = a.__N = void 0;
  })), Ze = E;
}, R.diffed = function(e) {
  Mt && Mt(e);
  var r = e.__c;
  r && r.__H && (r.__H.__h.length && Pt(rr.push(r)), r.__H.__.some(function(a) {
    a.u && (a.__H = a.u);
  })), Ze = E = null;
}, R.__c = function(e, r) {
  r.some(function(a) {
    try {
      a.__h.some(xe), a.__h = a.__h.filter(function(n) {
        return !n.__ || at(n);
      });
    } catch (n) {
      a.__h = [function() {
        throw n;
      }];
    }
  }), At && At(e, r);
}, R.unmount = function(e) {
  Lt && Lt(e);
  var r, a, n = e.__c;
  n && n.__H && (n.__H.__.some(function(o) {
    try {
      if (o.__P && o.__c) {
        if (a === void 0) {
          for (a = e.__; a && (!a.__c || !a.__c.__P); ) a = a.__;
          a = a && a.__c;
        }
        o.__P = a, Pt(rt.push(o));
      } else xe(o);
    } catch (s) {
      r = s;
    }
  }), n.__H = void 0, r && R.__e(r, n.__v));
};
var Tt = typeof requestAnimationFrame == "function";
function ea(e) {
  var r, a = function() {
    clearTimeout(n), Tt && cancelAnimationFrame(r), setTimeout(e);
  }, n = setTimeout(a, 35);
  Tt && (r = requestAnimationFrame(a));
}
function Pt(e) {
  e != 1 && Ct == R.requestAnimationFrame || ((Ct = R.requestAnimationFrame) || ea)(Xr);
}
function xe(e) {
  var r = E, a = e.__c;
  typeof a == "function" && (e.__c = void 0, a()), E = r;
}
function at(e) {
  var r = E;
  e.__c = e.__(), E = r;
}
function ut(e, r) {
  return !e || e.length != r.length || r.some(function(a, n) {
    return !tt(a, e[n]);
  });
}
function sr(e, r) {
  return typeof r == "function" ? r(e) : r;
}
var zt = function(e, r, a) {
  return e == null ? null : ie(ie(e).map(r.bind(a)));
}, ta = { map: zt, forEach: zt, count: function(e) {
  return e ? ie(e).length : 0;
}, only: function(e) {
  var r = ie(e);
  if (r.length != 1) throw "Children.only";
  return r[0];
}, toArray: ie }, Pe = Object.assign;
function nt(e, r) {
  for (var a in e) if (a != "__source" && e[a] !== r[a]) return !0;
  for (var n in r) if (n != "__source" && !(n in e)) return !0;
  return !1;
}
var ra = /^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;
function aa() {
  function e(r, a) {
    this.props = r, this.context = a;
  }
  return (e.prototype = new K()).isPureReactComponent = !0, e.prototype.shouldComponentUpdate = function(r, a) {
    return nt(this.props, r) || nt(this.state, a);
  }, e;
}
var na = /* @__PURE__ */ aa(), oa = Symbol.for("react.forward_ref");
function q(e) {
  function r(a) {
    var n = Pe({}, a);
    return delete n.ref, e(n, a.ref || null);
  }
  return r.$$typeof = oa, r.render = e, r.prototype.isReactComponent = !0, r.displayName = "ForwardRef(" + (e.displayName || e.name) + ")", r;
}
function ir(e) {
  e();
}
function lr(e) {
  return e;
}
function cr() {
  return [!1, ir];
}
var dr = we;
function sa(e) {
  var r = fe(e);
  return r.current = e, function() {
    return r.current.apply(void 0, arguments);
  };
}
function ia(e, r) {
  function a(o) {
    var s = this.props.ref;
    return s != o.ref && s && (typeof s == "function" ? s(null) : s.current = null), r ? !r(this.props, o) || s != o.ref : nt(this.props, o);
  }
  function n(o) {
    return this.shouldComponentUpdate = a, Q(e, o);
  }
  return n.displayName = "Memo(" + (e.displayName || e.name) + ")", n.prototype.isReactComponent = !0, n.type = e, n;
}
function mr(e, r) {
  var a = Yr(e, r);
  return a.containerInfo = r, a;
}
var me, Ae, Ht, pr = Symbol.for("react.element"), la = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, ca = /[A-Z0-9]/g, da = typeof document < "u", hr = /* @__PURE__ */ fr(function(e, r, a) {
  var n = y.__s || Ae ? (a || r)() : r(), o = j({ t: { __: n, u: r } }), s = o[0].t, i = o[1];
  return we(function() {
    s.__ = n, s.u = r, Ye(s) && i({ t: s });
  }, [e, n, r]), G(function() {
    return Ye(s) && i({ t: s }), e(function() {
      Ye(s) && i({ t: s });
    });
  }, [e]), n;
});
function Ye(e) {
  try {
    return !Object.is(e.__, e.u());
  } catch {
    return !0;
  }
}
var ma = function(e) {
  return /fil|che|rad/.test(e);
};
function ur(e, r, a) {
  return r.__k == null && (r.textContent = ""), mt(e, r), typeof a == "function" && a(), e ? e.__c : null;
}
function pa(e, r, a) {
  return Kr(e, r), typeof a == "function" && a(), e ? e.__c : null;
}
K.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
  Object.defineProperty(K.prototype, e, { configurable: !0, get: function() {
    return this["UNSAFE_" + e];
  }, set: function(r) {
    Object.defineProperty(this, e, { configurable: !0, writable: !0, value: r });
  } });
});
var jt = y.event;
y.event = function(e) {
  return jt && (e = jt(e)), e.persist = function() {
  }, e.isPropagationStopped = function() {
    return this.cancelBubble;
  }, e.isDefaultPrevented = function() {
    return this.defaultPrevented;
  }, e.nativeEvent = e;
};
var ha = { configurable: !0, get: function() {
  return this.class;
} }, Vt = y.vnode;
function fr(e) {
  if (!Ht) {
    Ht = !0;
    var r = y.__r;
    y.__r = function(n) {
      r && r(n), 32 & n.__u && (Ae = n), me = n.__c;
    };
    var a = y.diffed;
    y.diffed = function(n) {
      a && a(n), me = null, Ae == n && (Ae = null);
    };
  }
  return e;
}
y.vnode = function(e) {
  if (typeof e.type == "string") (function(n) {
    var o = n.props, s = n.type, i = {}, l = s.indexOf("-") == -1;
    for (var c in o) {
      var d = o[c];
      if (!(c == "value" && "defaultValue" in o && d == null || da && c == "children" && s == "noscript" || c == "class" || c == "className")) {
        if (c == "style" && d && d.constructor == Object) {
          var p = void 0;
          for (var h in d) typeof d[h] != "number" || ra.test(h) || (p || (p = d = Pe({}, d)), d[h] += "px");
        } else if (c == "defaultValue" && "value" in o && o.value == null) c = "value";
        else if (c == "download" && d === !0) d = "";
        else if (c == "translate" && d === "no") d = !1;
        else if (c[0] == "o" && c[1] == "n") {
          var f = c.toLowerCase();
          f == "ondoubleclick" ? c = "ondblclick" : f != "onchange" || s != "input" && s != "textarea" || ma(o.type) ? f == "onfocus" ? c = "onfocusin" : f == "onblur" && (c = "onfocusout") : f = c = "oninput", f == "oninput" && i[c = f] && (c = "oninputCapture");
        } else l && la.test(c) ? c = c.replace(ca, "-$&").toLowerCase() : d === null && (d = void 0);
        i[c] = d;
      }
    }
    if (s == "select") {
      var m = i.defaultValue != null ? i.defaultValue : i.multiple && Array.isArray(i.value) ? i.value : null;
      m != null && (i.value = ie(o.children).forEach(function(g) {
        g.props.selected = i.multiple ? m.indexOf(g.props.value) != -1 : m == g.props.value;
      }));
    }
    o.class && !o.className ? (i.class = o.class, Object.defineProperty(i, "className", ha)) : o.className && (i.class = i.className = o.className), n.props = i;
  })(e);
  else if (typeof e.type == "function" && ("ref" in e.props && "prototype" in e.type && e.type.prototype.render && (e.ref = e.props.ref, delete e.props.ref), e.type.defaultProps)) {
    var r = Pe({}, e.props);
    for (var a in e.type.defaultProps) r[a] === void 0 && (r[a] = e.type.defaultProps[a]);
    e.props = r;
  }
  e.ref && !("ref" in e.props) && Object.defineProperty(e.props, "ref", { value: e.ref, configurable: !0, writable: !0 }), e.$$typeof = pr, Vt && Vt(e);
};
var br = /* @__PURE__ */ fr(function(e) {
  if (e.then) {
    if (e.status == "fulfilled") return e.value;
    throw e.status == "rejected" ? e.reason : (e.status || (e.status = "pending", e.then(function(n) {
      e.status = "fulfilled", e.value = n;
    }, function(n) {
      e.status = "rejected", e.reason = n;
    })), e);
  }
  var r = e.__c, a = me.__n[r];
  return a ? (me[r] || (me[r] = !0, a.sub(me)), a.props.value) : e.__;
}), ua = { ReactCurrentDispatcher: { current: { readContext: br, useCallback: ht, useContext: J, useDebugValue: nr, useDeferredValue: lr, useEffect: G, useId: or, useImperativeHandle: ar, useInsertionEffect: dr, useLayoutEffect: we, useMemo: de, useReducer: pt, useRef: fe, useState: j, useSyncExternalStore: hr, useTransition: cr } } }, fa = Symbol.for("pv");
function gr(e, r, a) {
  if (e) {
    var n = e.__c && e.__c.__H;
    n && (n.__.forEach(function(o) {
      o.__P != null && (typeof o.__c == "function" && o.__c(), o.__c = o.__H = void 0);
    }), n.__h = e.__c.__h = []), typeof e.type == "string" && (e.__u |= 8), (e = Pe({ constructor: fa }, e)).__c != null && (e.__c.__P == a && (e.__c.__P = r), e.__c.__g |= 4, e.__c = e.ref = null), e.__k = e.__k && e.__k.map(function(o) {
      return gr(o, r, a);
    });
  }
  return e;
}
function _r(e, r, a) {
  return e && a && (e.__v = null, e.__k = e.__k && e.__k.map(function(n) {
    return _r(n, r, a);
  }), e.__c && e.__c.__P == r && (e.__e && a.appendChild(e.__e), e.__c.__g |= 4, e.__c.__P = a)), e;
}
function ba() {
  function e() {
    this.__u = 0, this.i = null, this.__b = null;
  }
  return (function() {
    var r = y.__e;
    y.__e = function(n, o, s, i) {
      if (n && n.then) {
        for (var l, c = o; c = c.__; ) if ((l = c.__c) && l.__c) return s && !s.__c && (o.__c.__H = void 0), l.__c(n, o);
      }
      r(n, o, s, i);
    };
    var a = y.unmount;
    y.unmount = function(n) {
      var o = n.__c;
      o && o.__R && o.__R(), a && a(n);
    };
  })(), (e.prototype = new K()).__c = function(r, a) {
    var n = this, o = a.__c;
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
          n.__v.__k[0] = _r(d, d.__c.__P, d.__c.__O);
        }
        var p;
        for (n.setState({ __a: n.__b = null }); p = n.i.pop(); ) p.__P = l, p.forceUpdate();
      }
    };
    this.__u++ || 32 & a.__u || this.setState({ __a: this.__b = this.__v.__k[0] }), r.then(i, i);
  }, e.prototype.componentWillUnmount = function() {
    this.i = [], this.state.__a && (this.__v.__k[0] = this.state.__a);
  }, e.prototype.render = function(r, a) {
    if (this.__b) {
      if (this.__v.__k) {
        var n = document.createElement("div"), o = this.__v.__k[0].__c;
        this.__v.__k[0] = gr(this.__b, n, o.__O = o.__P);
      }
      this.__b = null;
    }
    return [Q(H, null, a.__a ? null : r.children), a.__a && Q(H, null, r.fallback)];
  }, e;
}
var ga = /* @__PURE__ */ ba();
function _a(e) {
  var r, a, n, o = null;
  function s(i) {
    if (r || (r = e()).then(function(l) {
      l && (o = l.default || l), n = !0;
    }, function(l) {
      a = l, n = !0;
    }), a) throw a;
    if (!n) throw r;
    return o ? Q(o, i) : null;
  }
  return s.displayName = "Lazy", s;
}
function xa(e) {
  return Q.bind(null, e);
}
function ze(e) {
  return !!e && e.$$typeof === pr;
}
function va(e) {
  return ze(e) && e.type == H;
}
function ya(e) {
  return !!e && typeof e.displayName == "string" && e.displayName.indexOf("Memo(") == 0;
}
function wa(e) {
  return ze(e) ? Er.apply(null, arguments) : e;
}
function xr(e) {
  return !!e.__k && (mt(null, e), !0);
}
function Na(e) {
  return e && (e.__v && e.__v.__e || e.nodeType == 1 && e) || null;
}
var ka = function(e, r) {
  var a, n = y.debounceRendering;
  y.debounceRendering = function(s) {
    a = s;
  };
  try {
    var o = e(r);
    return a && a(), o;
  } finally {
    y.debounceRendering = n;
  }
};
function Ca(e, r) {
  return e(r);
}
var W = { useState: j, useId: or, useReducer: pt, useEffect: G, useLayoutEffect: we, useInsertionEffect: dr, useTransition: cr, useDeferredValue: lr, useSyncExternalStore: hr, useEffectEvent: sa, startTransition: ir, useRef: fe, useImperativeHandle: ar, useMemo: de, useCallback: ht, useContext: J, use: br, useDebugValue: nr, version: "19.0.0", Children: ta, render: ur, hydrate: pa, unmountComponentAtNode: xr, createPortal: mr, createElement: Q, createContext: Oe, createFactory: xa, cloneElement: wa, createRef: Or, Fragment: H, isValidElement: ze, isElement: ze, isFragment: va, isMemo: ya, findDOMNode: Na, Component: K, PureComponent: na, memo: ia, forwardRef: q, flushSync: ka, unstable_batchedUpdates: Ca, StrictMode: H, Suspense: ga, lazy: _a, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: ua };
function Sa(e) {
  return {
    // eslint-disable-next-line
    render: function(r) {
      ur(r, e);
    },
    // eslint-disable-next-line
    unmount: function() {
      xr(e);
    }
  };
}
const vr = Oe(null);
function $a() {
  return J(vr) ?? void 0;
}
const Ma = ({ container: e, children: r }) => /* @__PURE__ */ t(vr.Provider, { value: e, children: r });
class Aa extends K {
  constructor() {
    super(...arguments), this.state = {
      hasError: !1,
      error: null
    }, this.handleRetry = () => {
      this.setState({ hasError: !1, error: null });
    };
  }
  static getDerivedStateFromError(r) {
    return { hasError: !0, error: r };
  }
  componentDidCatch(r, a) {
    console.error(
      `[OpenHVAC] React render exception caught in <${this.props.name || "HassComponent"}>:`,
      r,
      a
    );
  }
  render() {
    if (this.state.hasError) {
      const r = this.props.name || "OpenHVAC Component", a = this.state.error?.message || "An unexpected rendering error occurred.";
      return /* @__PURE__ */ t("div", { className: "p-4 rounded-xl border border-rose-500/30 bg-rose-950/40 text-rose-200 text-xs font-sans space-y-3 m-2 select-none", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ t("div", { className: "flex items-center gap-2 font-semibold text-rose-400", children: [
            /* @__PURE__ */ t("span", { className: "text-sm", children: "⚠️" }),
            /* @__PURE__ */ t("span", { children: [
              r,
              " Render Failure"
            ] })
          ] }),
          /* @__PURE__ */ t(
            "button",
            {
              onClick: this.handleRetry,
              className: "px-2.5 py-1 text-[11px] font-medium rounded-md bg-rose-500/20 hover:bg-rose-500/30 active:bg-rose-500/40 text-rose-300 border border-rose-500/30 transition-colors",
              children: "Retry Render"
            }
          )
        ] }),
        /* @__PURE__ */ t("p", { className: "font-mono text-[11px] text-rose-300/80 bg-rose-950/60 p-2 rounded border border-rose-900/50 break-all", children: a }),
        /* @__PURE__ */ t("p", { className: "text-[10px] text-rose-400/60", children: "The rest of your Home Assistant dashboard remains active. If this error persists, inspect your browser console logs for the full trace." })
      ] });
    }
    return this.props.children;
  }
}
function La(e) {
  const r = new CSSStyleSheet();
  try {
    r.replaceSync(e);
  } catch (a) {
    console.warn("[HassBridge] Failed to construct CSSStyleSheet synchronously:", a);
  }
  return r;
}
function Fa(e, r, a) {
  if ("adoptedStyleSheets" in e && Array.isArray(e.adoptedStyleSheets))
    e.adoptedStyleSheets = [...e.adoptedStyleSheets, r];
  else {
    const n = document.createElement("style");
    n.textContent = a, e.appendChild(n);
  }
}
function yr(e) {
  const { component: r, styles: a, onHassChange: n, cardSize: o = 4, getStubConfig: s } = e, i = La(a);
  class l extends HTMLElement {
    constructor() {
      super(), this._shadowRoot = this.attachShadow({ mode: "open" }), Fa(this._shadowRoot, i, a), this._appContainer = document.createElement("div"), this._appContainer.className = "ha-react-app-root w-full min-h-full dark", this._portalContainer = document.createElement("div"), this._portalContainer.className = "ha-react-portal-root dark", this._shadowRoot.appendChild(this._appContainer), this._shadowRoot.appendChild(this._portalContainer);
    }
    // --- Home Assistant Card Lifecycle ---
    setConfig(d) {
      this._config = d, this._render();
    }
    getCardSize() {
      return typeof o == "function" && this._config ? o(this._config) : typeof o == "number" ? o : 4;
    }
    static getStubConfig(d, p) {
      return s ? s(d, p) : {};
    }
    // --- Home Assistant Panel & Card State Sync ---
    set hass(d) {
      this._hass = d, this._syncTheme(), n && n(d), this._render();
    }
    set narrow(d) {
      this._narrow = d, this._render();
    }
    set panel(d) {
      this._panel = d, this._render();
    }
    // --- Web Component Mount / Unmount ---
    connectedCallback() {
      this._root || (this._root = Sa(this._appContainer)), this._syncTheme(), this._render();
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
      }, p = r.displayName || r.name || "OpenHVAC";
      this._root.render(
        /* @__PURE__ */ t(Aa, { name: p, children: /* @__PURE__ */ t(Ma, { container: this._portalContainer, children: /* @__PURE__ */ t(r, { ...d }) }) })
      );
    }
  }
  return l;
}
const Dt = (e) => {
  let r;
  const a = /* @__PURE__ */ new Set(), n = (d, p) => {
    const h = typeof d == "function" ? d(r) : d;
    if (!Object.is(h, r)) {
      const f = r;
      r = p ?? (typeof h != "object" || h === null) ? h : Object.assign({}, r, h), a.forEach((m) => m(r, f));
    }
  }, o = () => r, l = { setState: n, getState: o, getInitialState: () => c, subscribe: (d) => (a.add(d), () => a.delete(d)) }, c = r = e(n, o, l);
  return l;
}, Ta = ((e) => e ? Dt(e) : Dt), Pa = (e) => e;
function za(e, r = Pa) {
  const a = W.useSyncExternalStore(
    e.subscribe,
    W.useCallback(() => r(e.getState()), [e, r]),
    () => r(e.getInitialState())
  );
  return W.useDebugValue(a), a;
}
const Rt = (e) => {
  const r = Ta(e), a = (n) => za(r, n);
  return Object.assign(a, r), a;
}, Ha = ((e) => e ? Rt(e) : Rt);
async function I(e, r) {
  if (!e?.connection) return null;
  try {
    return await e.connection.sendMessagePromise(r);
  } catch (a) {
    return console.error(`WebSocket RPC failed [${r.type}]:`, a), null;
  }
}
const Qe = /* @__PURE__ */ new Map(), ja = (e, r) => ({
  fleetNodes: [],
  unmanagedCandidates: [],
  fleetSummary: null,
  isLoading: !0,
  isRefreshing: !1,
  telemetryTimestamps: {},
  isFetchingTelemetry: {},
  isTogglingVerboseDebug: {},
  subscribeFleet: async () => {
    const { hass: a, fetchFleet: n } = r();
    if (!a?.connection) return () => {
    };
    e({ isLoading: !0 });
    try {
      return await a.connection.subscribeMessage(
        (s) => {
          if (!(!s || !s.event))
            switch (s.event) {
              case "snapshot": {
                const i = s.data, l = i?.managed_nodes || s.managed_nodes || [], c = i?.unmanaged_candidates || s.unmanaged_candidates || [], d = i?.summary || null;
                e((p) => {
                  const h = { ...p.selectedBrands }, f = { ...p.selectedVersions };
                  for (const m of l)
                    h[m.node_id] || (h[m.node_id] = m.brand), f[m.node_id] || (f[m.node_id] = m.latest_version || m.installed_version);
                  return {
                    fleetNodes: l,
                    unmanagedCandidates: c,
                    fleetSummary: d,
                    isLoading: !1,
                    selectedBrands: h,
                    selectedVersions: f
                  };
                });
                break;
              }
              case "ota_progress": {
                const { node_id: i, in_progress: l, progress: c, status: d, state: p } = s.data;
                e((h) => ({
                  fleetNodes: h.fleetNodes.map(
                    (f) => f.node_id === i ? {
                      ...f,
                      ota_in_progress: l,
                      ota_state: p || f.ota_state,
                      ota_progress: c,
                      status_message: d
                    } : f
                  )
                }));
                break;
              }
              case "action_progress": {
                const { node_id: i, in_progress: l, progress: c, status: d, state: p } = s.data;
                e((h) => ({
                  fleetNodes: h.fleetNodes.map(
                    (f) => f.node_id === i ? {
                      ...f,
                      action_in_progress: l,
                      action_state: p || f.action_state,
                      status_message: d
                    } : f
                  )
                }));
                break;
              }
              case "node_status": {
                const { node_id: i, is_online: l } = s.data;
                e((c) => ({
                  fleetNodes: c.fleetNodes.map(
                    (d) => d.node_id === i ? { ...d, is_online: l } : d
                  )
                }));
                break;
              }
              case "node_registered":
              case "node_updated": {
                const i = s.data.node;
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
                    (d) => d.node_id === i || d.entry_id === i ? { ...d, advanced_telemetry: l } : d
                  )
                }));
                break;
              }
            }
        },
        { type: "linkerlabs/fleet/subscribe" }
      );
    } catch (o) {
      return console.warn("WebSocket subscription fallback to polling:", o), await n(), () => {
      };
    }
  },
  fetchFleet: async (a = !1) => {
    const { hass: n } = r();
    if (!n) return;
    a || e({ isLoading: !0 });
    const o = await I(n, {
      type: "linkerlabs/fleet/get_devices"
    });
    if (o) {
      const s = o.managed_nodes || [], i = o.unmanaged_candidates || [], l = o.summary || null;
      e((c) => {
        const d = { ...c.selectedBrands }, p = { ...c.selectedVersions };
        for (const h of s)
          d[h.node_id] || (d[h.node_id] = h.brand), p[h.node_id] || (p[h.node_id] = h.latest_version || h.installed_version);
        return {
          fleetNodes: s,
          unmanagedCandidates: i,
          fleetSummary: l,
          isLoading: !1,
          selectedBrands: d,
          selectedVersions: p
        };
      });
    } else
      e({ isLoading: !1 });
  },
  refreshFleet: async () => {
    const { hass: a, fetchFleet: n } = r();
    if (a) {
      e({ isRefreshing: !0 });
      try {
        await I(a, { type: "linkerlabs/fleet/refresh" }), await I(a, { type: "linkerlabs/fleet/probe_node" }), await n(!0);
      } catch (o) {
        console.error("Fleet refresh failed:", o);
      } finally {
        e({ isRefreshing: !1 });
      }
    }
  },
  probeNode: async (a) => {
    const { hass: n, fetchFleet: o } = r();
    if (!n) return;
    const s = {
      type: "linkerlabs/fleet/probe_node"
    };
    a && (s.entry_id = a), await I(n, s), await o(!0);
  },
  restartNode: async (a) => {
    const { hass: n } = r();
    return n ? (await I(n, {
      type: "linkerlabs/fleet/restart_node",
      entry_id: a
    }))?.success ?? !1 : !1;
  },
  adoptCandidate: async (a) => {
    const { hass: n, unmanagedCandidates: o, fetchFleet: s } = r(), i = o.find(
      (c) => c.entry_id === a || c.mac === a
    );
    if (!i || !n) return !1;
    const l = await I(n, {
      type: "linkerlabs/fleet/adopt_device",
      entry_id: i.entry_id,
      mac: i.mac,
      host: i.host
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  requestDiagnostics: async (a, n) => {
    const { minIntervalMs: o = 0, timeout: s = 4 } = n || {}, i = r(), l = i.telemetryTimestamps[a] || 0;
    if (o > 0 && Date.now() - l < o) {
      const p = i.fleetNodes.find(
        (h) => h.entry_id === a || h.node_id === a
      );
      if (p?.advanced_telemetry && Object.keys(p.advanced_telemetry).length > 0)
        return p.advanced_telemetry;
    }
    const c = Qe.get(a);
    if (c)
      return c;
    e((p) => ({
      isFetchingTelemetry: { ...p.isFetchingTelemetry, [a]: !0 }
    }));
    const d = (async () => {
      try {
        const { hass: p } = r(), h = new Promise((g, _) => {
          setTimeout(() => _(new Error("Telemetry request timeout")), (s + 2) * 1e3);
        }), f = I(p, {
          type: "linkerlabs/node/request_diagnostics",
          entry_id: a,
          timeout: s
        }), m = await Promise.race([f, h]);
        if (m?.diagnostics) {
          const g = Date.now();
          return e((_) => ({
            telemetryTimestamps: { ..._.telemetryTimestamps, [a]: g },
            fleetNodes: _.fleetNodes.map(
              (u) => u.entry_id === a || u.node_id === a ? { ...u, advanced_telemetry: m.diagnostics } : u
            )
          })), m.diagnostics;
        }
        return null;
      } catch {
        return null;
      } finally {
        Qe.delete(a), e((p) => ({
          isFetchingTelemetry: { ...p.isFetchingTelemetry, [a]: !1 }
        }));
      }
    })();
    return Qe.set(a, d), d;
  },
  setVerboseDebug: async (a, n) => {
    const { hass: o } = r();
    e((s) => ({
      isTogglingVerboseDebug: { ...s.isTogglingVerboseDebug, [a]: !0 },
      fleetNodes: s.fleetNodes.map(
        (i) => i.entry_id === a || i.node_id === a ? { ...i, is_verbose_debug: n } : i
      )
    }));
    try {
      const s = await I(o, {
        type: "linkerlabs/node/set_verbose_debug",
        entry_id: a,
        enabled: n
      });
      return s && s.success !== void 0 ? (e((i) => ({
        fleetNodes: i.fleetNodes.map(
          (l) => l.entry_id === a || l.node_id === a ? { ...l, is_verbose_debug: s.is_verbose_debug } : l
        )
      })), s.success) : !1;
    } finally {
      e((s) => ({
        isTogglingVerboseDebug: { ...s.isTogglingVerboseDebug, [a]: !1 }
      }));
    }
  },
  focusNode: async (a) => {
    const { hass: n } = r();
    if (n)
      try {
        await I(n, {
          type: "linkerlabs/fleet/focus_node",
          node_id: a
        });
      } catch {
      }
  },
  saveNodeMetadata: async (a, n) => {
    const { hass: o } = r();
    return (await I(o, {
      type: "linkerlabs/node/save_metadata",
      entry_id: a,
      ...n
    }))?.success ? (e((i) => ({
      fleetNodes: i.fleetNodes.map(
        (l) => l.entry_id === a || l.node_id === a ? { ...l, ...n } : l
      )
    })), !0) : !1;
  }
}), Va = (e, r) => ({
  selectedBrands: {},
  selectedVersions: {},
  submitting: {},
  errors: {},
  changelogCache: {},
  setSelectedBrand: (a, n) => {
    e((o) => ({
      selectedBrands: { ...o.selectedBrands, [a]: n }
    }));
  },
  setSelectedVersion: (a, n) => {
    e((o) => ({
      selectedVersions: { ...o.selectedVersions, [a]: n }
    }));
  },
  flashNode: async (a) => {
    const { hass: n, selectedBrands: o, selectedVersions: s, fetchFleet: i } = r();
    if (!n?.connection) return;
    const l = o[a.node_id] || a.brand, c = s[a.node_id] || a.latest_version;
    e((d) => ({
      submitting: { ...d.submitting, [a.node_id]: !0 },
      errors: { ...d.errors, [a.node_id]: "" }
    }));
    try {
      await n.connection.sendMessagePromise({
        type: "linkerlabs/fleet/flash_node",
        entry_id: a.entry_id,
        target_brand: l,
        target_version: c
      }), await i(!0);
    } catch (d) {
      const p = d instanceof Error ? d.message : String(d);
      e((h) => ({
        errors: { ...h.errors, [a.node_id]: p }
      }));
    } finally {
      e((d) => ({
        submitting: { ...d.submitting, [a.node_id]: !1 }
      }));
    }
  },
  flashEntity: async (a, n, o) => {
    const { hass: s } = r();
    if (s) {
      e((i) => ({
        submitting: { ...i.submitting, [a]: !0 },
        errors: { ...i.errors, [a]: "" }
      }));
      try {
        await s.callService("linkerlabs", "flash_firmware", {
          entity_id: a,
          target_brand: n,
          target_version: o
        });
      } catch (i) {
        const l = i instanceof Error ? i.message : String(i);
        e((c) => ({
          errors: { ...c.errors, [a]: l }
        }));
      } finally {
        e((i) => ({
          submitting: { ...i.submitting, [a]: !1 }
        }));
      }
    }
  },
  rollbackNode: async (a) => {
    const { hass: n, fleetNodes: o, fetchFleet: s } = r(), i = o.find(
      (c) => c.node_id === a || c.entry_id === a
    );
    if (!i || !n) return !1;
    const l = await I(n, {
      type: "linkerlabs/fleet/rollback_node",
      entry_id: i.entry_id,
      node_id: i.node_id
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  cancelFlash: async (a) => {
    const { hass: n, fleetNodes: o, fetchFleet: s } = r(), i = o.find(
      (c) => c.node_id === a || c.entry_id === a
    );
    if (!i || !n) return !1;
    const l = await I(n, {
      type: "linkerlabs/fleet/cancel_flash",
      entry_id: i.entry_id,
      node_id: i.node_id
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  batchFlash: async (a, n, o) => {
    const { hass: s, fleetNodes: i, selectedBrands: l, selectedVersions: c, fetchFleet: d } = r();
    if (!s) return;
    const p = o ? i.filter((h) => o.includes(h.node_id)) : i.filter((h) => h.is_online !== !1);
    for (const h of p) {
      const f = n || l[h.node_id] || h.brand, m = a || c[h.node_id] || h.latest_version;
      e((g) => ({
        submitting: { ...g.submitting, [h.node_id]: !0 }
      }));
      try {
        await s.connection.sendMessagePromise({
          type: "linkerlabs/fleet/flash_node",
          entry_id: h.entry_id,
          target_brand: f,
          target_version: m
        });
      } catch (g) {
        const _ = g instanceof Error ? g.message : String(g);
        e((u) => ({
          errors: { ...u.errors, [h.node_id]: _ }
        }));
      } finally {
        e((g) => ({
          submitting: { ...g.submitting, [h.node_id]: !1 }
        }));
      }
    }
    await d(!0);
  },
  getReleaseNotes: async (a, n) => {
    const { hass: o, changelogCache: s } = r(), i = a || "latest", l = n ? `${n}/${i}` : i;
    if (s[l])
      return s[l];
    const c = await I(o, {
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
}), Da = (e, r) => ({
  subscribeTerminal: async (a, n, o, s) => {
    const { hass: i } = r();
    if (!i?.connection) return () => {
    };
    try {
      return await i.connection.subscribeMessage(
        (c) => {
          c?.type === "line" && c.line ? n(c.line) : c?.type === "history" && Array.isArray(c.history) ? o?.(c.history) : c?.type === "state" && c.state && s?.(c.state, c.detail);
        },
        {
          type: "linkerlabs/terminal/subscribe",
          entry_id: a
        }
      );
    } catch (l) {
      const c = l instanceof Error ? l.message : String(l);
      return s?.("error", c), () => {
      };
    }
  },
  sendTerminalData: async (a, n) => (await I(r().hass, {
    type: "linkerlabs/terminal/send",
    entry_id: a,
    data: n
  }))?.success ?? !1
}), Ra = (e, r) => ({
  expandedNodes: /* @__PURE__ */ new Set(),
  searchQuery: "",
  filterStatus: "all",
  activeModal: { type: null, node: null },
  setSearchQuery: (a) => e({ searchQuery: a }),
  setFilterStatus: (a) => e({ filterStatus: a }),
  toggleAccordion: (a) => {
    const { expandedNodes: n, fleetNodes: o, probeNode: s, focusNode: i } = r(), l = new Set(n);
    let c = null;
    if (l.has(a))
      l.delete(a), c = l.size > 0 ? Array.from(l)[l.size - 1] : null;
    else {
      l.add(a), c = a;
      const d = o.find((p) => p.node_id === a);
      d && s(d.entry_id);
    }
    e({ expandedNodes: l }), i(c);
  },
  expandAll: () => {
    const { fleetNodes: a, focusNode: n } = r();
    e({ expandedNodes: new Set(a.map((o) => o.node_id)) }), n(null);
  },
  collapseAll: () => {
    const { focusNode: a } = r();
    e({ expandedNodes: /* @__PURE__ */ new Set() }), a(null);
  },
  setActiveModal: (a, n = null, o) => {
    e({ activeModal: { type: a, node: n ?? null, targetVersion: o } });
  }
}), V = Ha((e, r, a) => ({
  hass: null,
  setHass: (n) => {
    e({ hass: n });
  },
  ...ja(e, r),
  ...Va(e, r),
  ...Da(e, r),
  ...Ra(e, r)
}));
function Ea(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown") return "—";
  const r = typeof e == "number" ? e : parseInt(String(e), 10);
  if (isNaN(r)) return "—";
  const a = Math.floor(r / 3600), n = Math.floor(r % 3600 / 60);
  return a > 24 ? `${Math.floor(a / 24)}d ${a % 24}h` : `${a}h ${n}m`;
}
function Et(e) {
  return {
    mitsubishi: "Mitsubishi Electric (CN105)",
    daikin: "Daikin (S21)",
    midea: "Midea / Carrier / Pioneer",
    panasonic: "Panasonic (CZ-TACG1)",
    hisense: "Hisense (UART)"
  }[e.toLowerCase()] || e.replace(/_/g, " ").replace(/\b\w/g, (a) => a.toUpperCase());
}
function Oa(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { bars: 0, label: "Offline", raw: "—", color: "text-slate-500" };
  const r = String(e), a = typeof e == "number" ? e : parseInt(r, 10);
  return isNaN(a) ? { bars: 0, label: "Offline", raw: "—", color: "text-slate-500" } : a >= -60 ? { bars: 4, label: `${a} dBm (Excellent)`, raw: `${a} dBm`, color: "text-emerald-400" } : a >= -70 ? { bars: 3, label: `${a} dBm (Good)`, raw: `${a} dBm`, color: "text-emerald-400" } : a >= -80 ? { bars: 2, label: `${a} dBm (Fair)`, raw: `${a} dBm`, color: "text-amber-400" } : { bars: 1, label: `${a} dBm (Weak)`, raw: `${a} dBm`, color: "text-rose-400" };
}
function Ba(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { status: "normal", label: "Offline", volts: null, badgeClass: "text-slate-500" };
  const r = typeof e == "number" ? e : parseFloat(String(e));
  return isNaN(r) ? { status: "normal", label: "Offline", volts: null, badgeClass: "text-slate-500" } : r >= 3.15 && r <= 3.45 ? { status: "normal", label: `${r.toFixed(2)}V`, volts: r, badgeClass: "text-emerald-400" } : r >= 3 && r <= 3.6 ? { status: "warning", label: `${r.toFixed(2)}V (Marginal)`, volts: r, badgeClass: "text-amber-400" } : { status: "critical", label: `${r.toFixed(2)}V (Fault)`, volts: r, badgeClass: "text-rose-400 font-bold" };
}
function Ua(e, r) {
  const n = V((o) => o.hass);
  return de(() => {
    const o = e.is_online !== !1, s = Object.values(e.diagnostics || {}), i = (F) => {
      const Z = s.find(F);
      if (!Z) return null;
      const X = n?.states?.[Z.entity_id], ee = X && X.state !== "unavailable" && X.state !== "unknown" ? X.state : Z.state;
      return !ee || ee === "unavailable" || ee === "unknown" ? null : ee;
    }, l = i((F) => F.entity_id.includes("supply_voltage") || F.entity_id.includes("voltage")), c = i((F) => F.entity_id.includes("power_supply_fault")), d = o && (c === "on" || e.advanced_telemetry?.power_fault === !0), p = Ba(l || e.advanced_telemetry?.supply_voltage), h = l && !isNaN(parseFloat(l)) ? `${parseFloat(l).toFixed(2)} V` : e.advanced_telemetry?.supply_voltage != null ? `${Number(e.advanced_telemetry.supply_voltage).toFixed(2)} V (Cached)` : o ? "3.30 V" : "—", f = i(
      (F) => F.entity_id.includes("bus_cable_disconnected") || F.entity_id.includes("silent")
    ), m = i((F) => F.entity_id.includes("bus_polarity")), g = i((F) => F.entity_id.includes("bus_protocol_port")) || (o ? "UART2 (CN105/S21)" : "Offline"), _ = o && (f === "on" || e.advanced_telemetry?.cable_disconnected === !0), u = o && (m === "on" || e.advanced_telemetry?.polarity_reversed === !0), v = o && !_ && !u, $ = i((F) => F.entity_id.includes("reset_reason")) || e.advanced_telemetry?.reset_reason || "Power-on / Normal", B = i((F) => F.entity_id.includes("boot_count")) || (e.advanced_telemetry?.boot_count != null ? String(e.advanced_telemetry.boot_count) : "1"), M = e.active_slot || "ota_0", T = i((F) => F.entity_id.includes("outdoor_temperature")), P = i((F) => F.entity_id.includes("compressor_frequency")), O = T && !isNaN(parseFloat(T)) ? `${parseFloat(T).toFixed(1)}°C` : null, x = P && !isNaN(parseFloat(P)) ? `${parseInt(P, 10)} Hz` : null, C = i((F) => F.entity_id.includes("wifi_signal") || F.entity_id.includes("wifi")), N = Oa(C || (e.advanced_telemetry?.initial_rssi != null ? e.advanced_telemetry.initial_rssi : null)), L = i((F) => F.entity_id.includes("uptime")), S = Ea(L), z = [];
    return d && z.push("24VAC / 3V3 Rail Power Fault Detected"), _ && z.push("HVAC Comm Cable Disconnected or Silent"), u && z.push("HVAC UART Bus Polarity Reversed"), {
      voltage: {
        raw: h,
        volts: p.volts,
        isFault: d,
        health: p
      },
      bus: {
        cableDisconnected: _,
        polarityReversed: u,
        port: g,
        isHealthy: v
      },
      silicon: {
        resetReason: $,
        bootCount: B,
        activeSlot: M
      },
      hvac: {
        outdoorTemp: O,
        compressorHz: x
      },
      network: {
        wifiSignal: N,
        uptime: S,
        host: e.host,
        port: e.ota_port
      },
      hasAlert: z.length > 0,
      alertMessages: z
    };
  }, [e, n]);
}
function wr(e) {
  var r, a, n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var o = e.length;
    for (r = 0; r < o; r++) e[r] && (a = wr(e[r])) && (n && (n += " "), n += a);
  } else for (a in e) e[a] && (n && (n += " "), n += a);
  return n;
}
function Nr() {
  for (var e, r, a = 0, n = "", o = arguments.length; a < o; a++) (e = arguments[a]) && (r = wr(e)) && (n && (n += " "), n += r);
  return n;
}
const Ot = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, Bt = Nr, kr = (e, r) => (a) => {
  var n;
  if (r?.variants == null) return Bt(e, a?.class, a?.className);
  const { variants: o, defaultVariants: s } = r, i = Object.keys(o).map((d) => {
    const p = a?.[d], h = s?.[d];
    if (p === null) return null;
    const f = Ot(p) || Ot(h);
    return o[d][f];
  }), l = a && Object.entries(a).reduce((d, p) => {
    let [h, f] = p;
    return f === void 0 || (d[h] = f), d;
  }, {}), c = r == null || (n = r.compoundVariants) === null || n === void 0 ? void 0 : n.reduce((d, p) => {
    let { class: h, className: f, ...m } = p;
    return Object.entries(m).every((g) => {
      let [_, u] = g;
      return Array.isArray(u) ? u.includes({
        ...s,
        ...l
      }[_]) : {
        ...s,
        ...l
      }[_] === u;
    }) ? [
      ...d,
      h,
      f
    ] : d;
  }, []);
  return Bt(e, i, c, a?.class, a?.className);
};
function U(...e) {
  return Nr(e);
}
const Ia = kr(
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
        version: "border-slate-700 bg-slate-800/80 text-slate-300 font-mono text-[11px]"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function Be({ className: e, variant: r, ...a }) {
  return /* @__PURE__ */ t("div", { className: U(Ia({ variant: r }), e), ...a });
}
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qa = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Cr = (...e) => e.filter((r, a, n) => !!r && r.trim() !== "" && n.indexOf(r) === a).join(" ").trim();
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Wa = {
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
const Ga = q(
  ({
    color: e = "currentColor",
    size: r = 24,
    strokeWidth: a = 2,
    absoluteStrokeWidth: n,
    className: o = "",
    children: s,
    iconNode: i,
    ...l
  }, c) => Q(
    "svg",
    {
      ref: c,
      ...Wa,
      width: r,
      height: r,
      stroke: e,
      strokeWidth: n ? Number(a) * 24 / Number(r) : a,
      className: Cr("lucide", o),
      ...l
    },
    [
      ...i.map(([d, p]) => Q(d, p)),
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
const A = (e, r) => {
  const a = q(
    ({ className: n, ...o }, s) => Q(Ga, {
      ref: s,
      iconNode: r,
      className: Cr(`lucide-${qa(e)}`, n),
      ...o
    })
  );
  return a.displayName = `${e}`, a;
};
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ka = [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
], pe = A("Activity", Ka);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Za = [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
], Ya = A("ArrowDown", Za);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qa = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m4.9 4.9 14.2 14.2", key: "1m5liu" }]
], Ja = A("Ban", Qa);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xa = [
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
], ft = A("Bug", Xa);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const en = [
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
], tn = A("Cable", en);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rn = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], Ne = A("Check", rn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const an = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], bt = A("ChevronDown", an);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const nn = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]], on = A("ChevronUp", nn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const sn = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
], gt = A("CircleAlert", sn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ln = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m16 12-4-4-4 4", key: "177agl" }],
  ["path", { d: "M12 16V8", key: "1sbj14" }]
], cn = A("CircleArrowUp", ln);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dn = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], He = A("CircleCheck", dn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mn = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]], Ut = A("Circle", mn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pn = [
  ["path", { d: "M12 13v8", key: "1l5pq0" }],
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }]
], hn = A("CloudUpload", pn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const un = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], Sr = A("Copy", un);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fn = [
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
], ce = A("Cpu", fn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bn = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
], be = A("FileText", bn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gn = [
  ["line", { x1: "6", x2: "6", y1: "3", y2: "15", key: "17qcm7" }],
  ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["path", { d: "M18 9a9 9 0 0 1-9 9", key: "n2h4wq" }]
], _n = A("GitBranch", gn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xn = [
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
], vn = A("HardDrive", xn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yn = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
], wn = A("History", yn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Nn = [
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
], je = A("Layers", Nn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const kn = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]], le = A("LoaderCircle", kn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Cn = [
  ["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", key: "1vaf9d" }],
  ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", key: "u1ii0m" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", key: "1j5fej" }],
  ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", key: "10b0cb" }]
], Sn = A("Radio", Cn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $n = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], $r = A("RefreshCw", $n);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Mn = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], Mr = A("RotateCcw", Mn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const An = [
  ["path", { d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8", key: "1p45f6" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }]
], Ln = A("RotateCw", An);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fn = [
  [
    "path",
    {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
], Tn = A("Save", Fn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pn = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
], zn = A("Search", Pn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Hn = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
], jn = A("Send", Hn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Vn = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], ve = A("ShieldCheck", Vn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Dn = [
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
], _t = A("Sparkles", Dn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Rn = [
  ["polyline", { points: "4 17 10 11 4 5", key: "akl6gq" }],
  ["line", { x1: "12", x2: "20", y1: "19", y2: "19", key: "q2wloq" }]
], ot = A("Terminal", Rn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const En = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
], On = A("Trash2", En);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Bn = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
], Ue = A("TriangleAlert", Bn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Un = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
], In = A("Wifi", Un);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qn = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], Ar = A("X", qn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Wn = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
], ye = A("Zap", Wn), Gn = ({ isAuthentic: e = !0, className: r = "" }) => /* @__PURE__ */ t(
  "span",
  {
    className: `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono uppercase font-semibold tracking-wide border ${e ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" : "bg-rose-500/10 text-rose-400 border-rose-500/30"} ${r}`,
    title: e ? "Verified Authentic LinkerLabs Hardware" : "Unverified Hardware",
    children: [
      /* @__PURE__ */ t(ve, { className: "h-3.5 w-3.5" }),
      /* @__PURE__ */ t("span", { children: e ? "Genuine Hardware" : "Unverified HW" })
    ]
  }
), Lr = ({ isOnline: e, className: r = "" }) => /* @__PURE__ */ t("div", { className: `relative flex items-center justify-center shrink-0 ${r}`, children: e ? /* @__PURE__ */ t("span", { className: "relative flex h-2.5 w-2.5", children: [
  /* @__PURE__ */ t("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }),
  /* @__PURE__ */ t("span", { className: "relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" })
] }) : /* @__PURE__ */ t("span", { className: "inline-flex rounded-full h-2.5 w-2.5 bg-rose-500" }) }), Kn = ({ isOnline: e, showLabel: r = !0, className: a = "" }) => /* @__PURE__ */ t(
  "div",
  {
    className: `inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium border ${e ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400" : "border-rose-500/20 bg-rose-500/10 text-rose-400"} ${a}`,
    children: [
      /* @__PURE__ */ t(Lr, { isOnline: e }),
      r && /* @__PURE__ */ t("span", { className: "font-sans text-[11px] font-medium", children: e ? "Online" : "Offline" })
    ]
  }
), Zn = ({ brand: e, className: r = "" }) => /* @__PURE__ */ t(Be, { variant: "brand", className: r, children: e.toUpperCase() }), Yn = ({ version: e, hasUpdate: r = !1, className: a = "" }) => {
  const n = e || "1.0.0", s = (n.includes("/") ? n.split("/").pop() : n).replace(/^v/, "");
  return /* @__PURE__ */ t(
    Be,
    {
      variant: r ? "version" : "outline",
      className: `${r ? "border-amber-500/40 text-amber-300 font-semibold" : "border-slate-700/60 text-slate-300"} ${a}`,
      children: [
        r && /* @__PURE__ */ t(_t, { className: "h-2.5 w-2.5 mr-1 text-amber-400" }),
        "v",
        s,
        r && " (Update)"
      ]
    }
  );
}, Qn = ({ scope: e = "brand", className: r = "" }) => {
  const a = e === "brand";
  return /* @__PURE__ */ t(
    "span",
    {
      className: `inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium font-mono uppercase tracking-wide border ${a ? "bg-violet-500/10 text-violet-300 border-violet-500/30" : "bg-sky-500/10 text-sky-300 border-sky-500/30"} ${r}`,
      children: a ? "Brand Patch" : "Fleet Core"
    }
  );
}, Jn = ({ stage: e = "pre", className: r = "" }) => {
  const a = (e || "pre").toLowerCase();
  return /* @__PURE__ */ t(
    "span",
    {
      className: `inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono uppercase font-semibold border bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30 ${r}`,
      children: a
    }
  );
}, Xn = ({ slot: e, className: r = "" }) => /* @__PURE__ */ t(Be, { variant: "slot", className: r, children: [
  /* @__PURE__ */ t(je, { className: "h-2.5 w-2.5 mr-1" }),
  e
] }), eo = ({ progress: e, className: r = "" }) => /* @__PURE__ */ t(
  Be,
  {
    variant: "flashing",
    className: `flex items-center gap-1.5 animate-pulse ${r}`,
    children: /* @__PURE__ */ t("span", { children: [
      "Flashing ",
      Math.round(e),
      "%"
    ] })
  }
), to = ({ rev: e, className: r = "" }) => /* @__PURE__ */ t(
  "span",
  {
    className: `text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60 ${r}`,
    children: e
  }
), Se = ({
  id: e,
  label: r,
  count: a,
  active: n,
  onClick: o
}) => /* @__PURE__ */ t(
  "button",
  {
    onClick: () => o(e),
    className: `px-3 py-1.5 text-sm rounded-lg font-medium transition-colors flex items-center gap-2 shrink-0 select-none ${n ? "bg-sky-500 text-white shadow-sm" : "bg-ha-bg text-ha-muted hover:text-ha-text border border-ha-border"}`,
    children: [
      /* @__PURE__ */ t("span", { children: r }),
      /* @__PURE__ */ t(
        "span",
        {
          className: `text-xs px-2 py-0.5 rounded-full ${n ? "bg-white/20 text-white font-semibold" : "bg-slate-800 text-slate-300"}`,
          children: a
        }
      )
    ]
  }
), ro = kr(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 select-none",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline: "border border-border bg-transparent shadow-sm hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        flash: "bg-gradient-to-r from-sky-500 to-blue-600 text-white font-semibold shadow hover:from-sky-400 hover:to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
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
), D = q(
  ({
    className: e,
    variant: r,
    size: a,
    isLoading: n = !1,
    loadingText: o,
    leftIcon: s,
    rightIcon: i,
    children: l,
    disabled: c,
    ...d
  }, p) => /* @__PURE__ */ t(
    "button",
    {
      ref: p,
      disabled: c || n,
      "aria-busy": n,
      className: U(ro({ variant: r, size: a, className: e })),
      ...d,
      children: n ? /* @__PURE__ */ t(H, { children: [
        /* @__PURE__ */ t(le, { className: "h-3.5 w-3.5 animate-spin shrink-0 mr-1.5" }),
        /* @__PURE__ */ t("span", { children: o || l })
      ] }) : /* @__PURE__ */ t(H, { children: [
        s && /* @__PURE__ */ t("span", { className: "mr-1.5 shrink-0 inline-flex items-center", children: s }),
        l,
        i && /* @__PURE__ */ t("span", { className: "ml-1.5 shrink-0 inline-flex items-center", children: i })
      ] })
    }
  )
);
D.displayName = "Button";
const ao = ({ node: e }) => {
  const r = V((x) => !!x.isFetchingTelemetry[e.entry_id]), a = V((x) => !!x.isTogglingVerboseDebug[e.entry_id]), n = V((x) => x.requestDiagnostics), o = V((x) => x.setVerboseDebug), s = V((x) => x.saveNodeMetadata), [i, l] = j(null), [c, d] = j(!1), [p, h] = j(e.indoor_model || ""), [f, m] = j(e.outdoor_model || ""), [g, _] = j(e.location_tag || ""), [u, v] = j(e.custom_notes || ""), [b, $] = j(!1), [w, B] = j(!1), M = e.advanced_telemetry || {}, T = Object.keys(M).length > 0;
  G(() => {
    e.is_online !== !1 && n(e.entry_id, { minIntervalMs: 6e4 });
  }, [e.entry_id, e.is_online, n]);
  const P = async () => {
    l(null);
    try {
      await n(e.entry_id, { minIntervalMs: 0 }) || l("Telemetry service timed out or unavailable.");
    } catch (x) {
      l(x?.message || "Failed to fetch on-demand diagnostics.");
    }
  }, O = async () => {
    B(!0);
    try {
      await s(e.entry_id, {
        indoor_model: p,
        outdoor_model: f,
        location_tag: g,
        custom_notes: u
      }) && ($(!0), setTimeout(() => $(!1), 2500), d(!1));
    } finally {
      B(!1);
    }
  };
  return /* @__PURE__ */ t("div", { className: "space-y-4 pt-2 border-t border-ha-border/60", children: [
    /* @__PURE__ */ t("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ t(pe, { className: "h-4 w-4 text-sky-400" }),
        /* @__PURE__ */ t("span", { className: "text-xs font-semibold uppercase tracking-wider text-ha-muted", children: "Advanced On-Demand Diagnostics & Field Notes" })
      ] }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ t(
          D,
          {
            size: "sm",
            variant: "outline",
            isLoading: a,
            loadingText: e.is_verbose_debug ? "Disabling..." : "Enabling...",
            disabled: e.is_online === !1,
            onClick: () => o(e.entry_id, !e.is_verbose_debug),
            title: "Automatically reverts to OFF when tab or panel is closed",
            className: `h-7 px-2.5 text-xs font-medium border transition ${e.is_verbose_debug ? "bg-amber-500/20 text-amber-300 border-amber-500/50 hover:bg-amber-500/30" : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-border/40"}`,
            children: [
              /* @__PURE__ */ t(
                "span",
                {
                  className: `h-2 w-2 rounded-full mr-1.5 ${e.is_verbose_debug ? "bg-amber-400 animate-pulse" : "bg-slate-500"}`
                }
              ),
              "Verbose Debug ",
              e.is_verbose_debug ? "ON" : "OFF"
            ]
          }
        ),
        /* @__PURE__ */ t(
          D,
          {
            size: "sm",
            variant: "outline",
            isLoading: r,
            loadingText: "Refreshing...",
            disabled: e.is_online === !1,
            onClick: P,
            leftIcon: r ? void 0 : /* @__PURE__ */ t(Ln, { className: "h-3 w-3 text-sky-400" }),
            className: "h-7 px-2.5 text-xs font-medium bg-ha-card border-ha-border hover:bg-ha-border/40 text-ha-text",
            children: e.is_online === !1 ? "Offline" : "Fetch Telemetry"
          }
        )
      ] })
    ] }),
    i && /* @__PURE__ */ t("div", { className: "p-2.5 rounded text-xs border border-rose-500/30 bg-rose-500/10 text-rose-300 flex items-center gap-2", children: [
      /* @__PURE__ */ t(gt, { className: "h-3.5 w-3.5 text-rose-400 shrink-0" }),
      /* @__PURE__ */ t("span", { children: i })
    ] }),
    T ? /* @__PURE__ */ t("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 text-xs", children: [
      /* @__PURE__ */ t("div", { className: "rounded bg-ha-card/60 border border-ha-border/70 p-2.5", children: [
        /* @__PURE__ */ t("span", { className: "text-ha-muted flex items-center gap-1 font-medium", children: [
          /* @__PURE__ */ t(ye, { className: "h-3 w-3 text-sky-400" }),
          " Cold Voltage"
        ] }),
        /* @__PURE__ */ t("span", { className: "font-mono font-semibold text-ha-text block mt-1", children: M.cold_voltage != null ? `${Number(M.cold_voltage).toFixed(2)} V` : M.v_cold_mv != null ? `${(M.v_cold_mv / 1e3).toFixed(2)} V` : "—" })
      ] }),
      /* @__PURE__ */ t("div", { className: "rounded bg-ha-card/60 border border-ha-border/70 p-2.5", children: [
        /* @__PURE__ */ t("span", { className: "text-ha-muted flex items-center gap-1 font-medium", children: [
          /* @__PURE__ */ t(ye, { className: "h-3 w-3 text-amber-400" }),
          " Max RF Dip"
        ] }),
        /* @__PURE__ */ t("span", { className: "font-mono font-semibold text-ha-text block mt-1", children: M.voltage_dip_mv != null ? `${M.voltage_dip_mv} mV` : "—" })
      ] }),
      /* @__PURE__ */ t("div", { className: "rounded bg-ha-card/60 border border-ha-border/70 p-2.5", children: [
        /* @__PURE__ */ t("span", { className: "text-ha-muted flex items-center gap-1 font-medium", children: [
          /* @__PURE__ */ t(pe, { className: "h-3 w-3 text-purple-400" }),
          " Framing Errs"
        ] }),
        /* @__PURE__ */ t(
          "span",
          {
            className: `font-mono font-semibold block mt-1 ${M.framing_errors > 0 ? "text-amber-400" : "text-emerald-400"}`,
            children: M.framing_errors ?? 0
          }
        )
      ] }),
      /* @__PURE__ */ t("div", { className: "rounded bg-ha-card/60 border border-ha-border/70 p-2.5", children: [
        /* @__PURE__ */ t("span", { className: "text-ha-muted flex items-center gap-1 font-medium", children: [
          /* @__PURE__ */ t(pe, { className: "h-3 w-3 text-purple-400" }),
          " Parity Errs"
        ] }),
        /* @__PURE__ */ t(
          "span",
          {
            className: `font-mono font-semibold block mt-1 ${M.parity_errors > 0 ? "text-amber-400" : "text-emerald-400"}`,
            children: M.parity_errors ?? 0
          }
        )
      ] }),
      /* @__PURE__ */ t("div", { className: "rounded bg-ha-card/60 border border-ha-border/70 p-2.5", children: [
        /* @__PURE__ */ t("span", { className: "text-ha-muted flex items-center gap-1 font-medium", children: [
          /* @__PURE__ */ t(ce, { className: "h-3 w-3 text-sky-400" }),
          " Free Heap"
        ] }),
        /* @__PURE__ */ t("span", { className: "font-mono font-semibold text-ha-text block mt-1", children: M.free_heap_kb != null ? `${Number(M.free_heap_kb).toFixed(0)} KB` : "—" })
      ] }),
      /* @__PURE__ */ t("div", { className: "rounded bg-ha-card/60 border border-ha-border/70 p-2.5", children: [
        /* @__PURE__ */ t("span", { className: "text-ha-muted flex items-center gap-1 font-medium", children: [
          /* @__PURE__ */ t(vn, { className: "h-3 w-3 text-ha-muted" }),
          " Min Heap"
        ] }),
        /* @__PURE__ */ t("span", { className: "font-mono font-semibold text-ha-text block mt-1", children: M.min_heap_kb != null ? `${Number(M.min_heap_kb).toFixed(0)} KB` : "—" })
      ] })
    ] }) : /* @__PURE__ */ t("div", { className: "p-3 rounded bg-ha-card/40 border border-ha-border/60 text-xs text-ha-muted flex items-center justify-between", children: /* @__PURE__ */ t("span", { children: 'No on-demand telemetry captured yet. Click "Fetch Telemetry" to sample live silicon and bus metrics.' }) }),
    /* @__PURE__ */ t("div", { className: "p-3 rounded-lg bg-ha-card border border-ha-border space-y-2 text-xs", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ t("span", { className: "font-semibold text-ha-text flex items-center gap-1.5", children: [
          /* @__PURE__ */ t(be, { className: "h-3.5 w-3.5 text-ha-muted" }),
          "Installation & Technician Field Notes (Localhost Stored)"
        ] }),
        /* @__PURE__ */ t(
          D,
          {
            size: "sm",
            variant: "ghost",
            isLoading: w,
            loadingText: "Saving...",
            onClick: () => {
              c ? O() : d(!0);
            },
            leftIcon: c && !w ? /* @__PURE__ */ t(Tn, { className: "h-3 w-3 text-sky-400" }) : void 0,
            className: "h-6 px-2 text-xs bg-ha-border/30 hover:bg-ha-border/60 text-ha-text",
            children: c ? "Save Notes" : "Edit Notes"
          }
        )
      ] }),
      b && /* @__PURE__ */ t("div", { className: "text-emerald-400 flex items-center gap-1 text-[11px]", children: [
        /* @__PURE__ */ t(He, { className: "h-3 w-3" }),
        " Saved permanently to Home Assistant host storage."
      ] }),
      c ? /* @__PURE__ */ t("div", { className: "space-y-2 pt-1", children: [
        /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-2", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ t("label", { className: "text-[11px] text-ha-muted block mb-0.5", children: "Indoor AC Model" }),
            /* @__PURE__ */ t(
              "input",
              {
                type: "text",
                value: p,
                onChange: (x) => h(x.target.value),
                placeholder: "e.g. MSZ-AP25VGK",
                className: "w-full px-2 py-1 rounded bg-ha-card border border-ha-border text-ha-text text-xs focus:outline-none focus:border-sky-400"
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ t("label", { className: "text-[11px] text-ha-muted block mb-0.5", children: "Outdoor Condenser Model" }),
            /* @__PURE__ */ t(
              "input",
              {
                type: "text",
                value: f,
                onChange: (x) => m(x.target.value),
                placeholder: "e.g. MUZ-AP25VG",
                className: "w-full px-2 py-1 rounded bg-ha-card border border-ha-border text-ha-text text-xs focus:outline-none focus:border-sky-400"
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ t("label", { className: "text-[11px] text-ha-muted block mb-0.5", children: "Location / Circuit" }),
            /* @__PURE__ */ t(
              "input",
              {
                type: "text",
                value: g,
                onChange: (x) => _(x.target.value),
                placeholder: "e.g. Server Room / Breaker 14",
                className: "w-full px-2 py-1 rounded bg-ha-card border border-ha-border text-ha-text text-xs focus:outline-none focus:border-sky-400"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ t("label", { className: "text-[11px] text-ha-muted block mb-0.5", children: "Technician / Field Notes" }),
          /* @__PURE__ */ t(
            "textarea",
            {
              value: u,
              onChange: (x) => v(x.target.value),
              placeholder: "Enter field notes, installation dates, wiring details, or diagnostic logs...",
              rows: 2,
              className: "w-full px-2 py-1 rounded bg-ha-card border border-ha-border text-ha-text text-xs focus:outline-none focus:border-sky-400"
            }
          )
        ] })
      ] }) : /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-2 text-ha-text pt-1", children: [
        /* @__PURE__ */ t("div", { className: "bg-ha-border/10 p-2 rounded", children: [
          /* @__PURE__ */ t("span", { className: "text-[11px] text-ha-muted block", children: "Indoor Model:" }),
          /* @__PURE__ */ t("span", { className: "font-medium", children: e.indoor_model || "—" })
        ] }),
        /* @__PURE__ */ t("div", { className: "bg-ha-border/10 p-2 rounded", children: [
          /* @__PURE__ */ t("span", { className: "text-[11px] text-ha-muted block", children: "Outdoor Model:" }),
          /* @__PURE__ */ t("span", { className: "font-medium", children: e.outdoor_model || "—" })
        ] }),
        /* @__PURE__ */ t("div", { className: "bg-ha-border/10 p-2 rounded", children: [
          /* @__PURE__ */ t("span", { className: "text-[11px] text-ha-muted block", children: "Location / Circuit:" }),
          /* @__PURE__ */ t("span", { className: "font-medium", children: e.location_tag || "—" })
        ] }),
        e.custom_notes && /* @__PURE__ */ t("div", { className: "sm:col-span-3 bg-ha-border/10 p-2 rounded", children: [
          /* @__PURE__ */ t("span", { className: "text-[11px] text-ha-muted block", children: "Field Notes:" }),
          /* @__PURE__ */ t("span", { className: "font-sans whitespace-pre-wrap", children: e.custom_notes })
        ] })
      ] })
    ] })
  ] });
}, no = ({
  node: e
}) => {
  const r = Ua(e), { voltage: a, bus: n, silicon: o, network: s, hasAlert: i, alertMessages: l } = r, c = !!e.latest_version && e.latest_version !== e.installed_version, d = W.useMemo(() => e.advanced_telemetry?.git_commit ? String(e.advanced_telemetry.git_commit).slice(0, 7) : e.advanced_telemetry?.build_tag ? String(e.advanced_telemetry.build_tag) : e.latest_release_info?.tag ? e.latest_release_info.tag : e.mac_suffix ? `build#${e.mac_suffix}` : "LL-REL-HEAD", [e]);
  return /* @__PURE__ */ t("div", { className: "space-y-4", children: [
    i && /* @__PURE__ */ t("div", { className: "p-3.5 rounded-lg border border-rose-500/30 bg-rose-500/10 text-rose-300 text-sm flex flex-wrap gap-4 items-center", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2 font-semibold text-rose-400", children: [
        /* @__PURE__ */ t(Ue, { className: "h-4 w-4" }),
        /* @__PURE__ */ t("span", { children: "Hardware Diagnostics Alert:" })
      ] }),
      l.map((p, h) => /* @__PURE__ */ t("span", { children: [
        "• ",
        p
      ] }, h))
    ] }),
    /* @__PURE__ */ t("div", { children: [
      /* @__PURE__ */ t("div", { className: "text-xs font-bold text-ha-muted uppercase tracking-wider flex items-center gap-1.5 mb-2.5", children: [
        /* @__PURE__ */ t(ve, { className: "h-3.5 w-3.5 text-sky-400" }),
        /* @__PURE__ */ t("span", { children: "Hardware & Firmware Identity" })
      ] }),
      /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm", children: [
        /* @__PURE__ */ t("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
          /* @__PURE__ */ t("span", { className: "text-ha-muted text-xs font-medium flex items-center justify-between", children: [
            /* @__PURE__ */ t("span", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ t(ce, { className: "h-3.5 w-3.5 text-sky-400" }),
              " Firmware Engine"
            ] }),
            /* @__PURE__ */ t("span", { className: "font-mono text-[11px] uppercase font-semibold px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/25", children: e.brand })
          ] }),
          /* @__PURE__ */ t("div", { className: "mt-1 flex items-baseline gap-1.5", children: [
            /* @__PURE__ */ t("span", { className: "font-mono text-ha-text font-bold text-sm", children: e.installed_version || "v1.0.0" }),
            c && /* @__PURE__ */ t("span", { className: "text-[11px] font-sans font-medium text-amber-400", children: [
              "(Update: ",
              e.latest_version,
              ")"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
          /* @__PURE__ */ t("span", { className: "text-ha-muted text-xs font-medium flex items-center justify-between", children: [
            /* @__PURE__ */ t("span", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ t(_n, { className: "h-3.5 w-3.5 text-purple-400" }),
              " Commit / Build Tag"
            ] }),
            /* @__PURE__ */ t("span", { className: "font-mono text-[11px] px-1.5 py-0.2 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20", children: e.latest_release_info?.is_prerelease ? "Pre-release" : "Release" })
          ] }),
          /* @__PURE__ */ t("span", { className: "font-mono text-ha-text font-semibold text-sm mt-1 block truncate", children: d })
        ] }),
        /* @__PURE__ */ t("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
          /* @__PURE__ */ t("span", { className: "text-ha-muted text-xs font-medium flex items-center justify-between", children: [
            /* @__PURE__ */ t("span", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ t(je, { className: "h-3.5 w-3.5 text-emerald-400" }),
              " PCB Revision"
            ] }),
            /* @__PURE__ */ t("span", { className: "font-mono text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/60 font-medium", children: e.board_rev || "Rev 1.0" })
          ] }),
          /* @__PURE__ */ t("span", { className: "font-mono text-ha-muted text-xs mt-1 block truncate", children: [
            "MAC: ",
            e.mac
          ] })
        ] }),
        /* @__PURE__ */ t("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
          /* @__PURE__ */ t("span", { className: "text-ha-muted text-xs font-medium flex items-center justify-between", children: [
            /* @__PURE__ */ t("span", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ t(ve, { className: "h-3.5 w-3.5 text-emerald-400" }),
              " Authenticity"
            ] }),
            /* @__PURE__ */ t("span", { className: "font-mono text-[10px] uppercase font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30", children: "Genuine" })
          ] }),
          /* @__PURE__ */ t("span", { className: "font-mono text-emerald-400/90 text-xs font-medium mt-1 block truncate", children: "Factory Cal: 0xf000 (Locked)" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ t("div", { children: [
      /* @__PURE__ */ t("div", { className: "text-xs font-bold text-ha-muted uppercase tracking-wider flex items-center gap-1.5 mb-2.5", children: [
        /* @__PURE__ */ t(pe, { className: "h-3.5 w-3.5 text-sky-400" }),
        /* @__PURE__ */ t("span", { children: "Pre-Flight System & Safety Readiness" })
      ] }),
      /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm", children: [
        /* @__PURE__ */ t("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
          /* @__PURE__ */ t("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
            /* @__PURE__ */ t(
              ye,
              {
                className: `h-3.5 w-3.5 ${a.isFault ? "text-rose-400" : "text-emerald-400"}`
              }
            ),
            " ",
            "3V3 Rail Voltage"
          ] }),
          /* @__PURE__ */ t("div", { className: "mt-1 flex items-center gap-2", children: [
            /* @__PURE__ */ t("span", { className: "font-mono text-ha-text font-semibold text-sm", children: a.raw }),
            e.is_online !== !1 && a.health.label !== "Offline" && /* @__PURE__ */ t(
              "span",
              {
                className: `text-[11px] px-1.5 py-0.5 rounded font-sans font-medium ${a.isFault ? "bg-rose-500/20 text-rose-300" : "bg-emerald-500/10 text-emerald-400"}`,
                children: a.health.label
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ t("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
          /* @__PURE__ */ t("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
            /* @__PURE__ */ t(In, { className: `h-3.5 w-3.5 ${s.wifiSignal.color}` }),
            " Wi-Fi & LAN"
          ] }),
          /* @__PURE__ */ t("div", { className: "mt-1 flex items-baseline justify-between gap-1", children: [
            /* @__PURE__ */ t("span", { className: `font-mono font-semibold text-sm ${s.wifiSignal.color}`, children: s.wifiSignal.label }),
            /* @__PURE__ */ t("span", { className: "font-mono text-[11px] text-ha-muted truncate", children: [
              s.host,
              ":",
              s.port
            ] })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
          /* @__PURE__ */ t("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
            /* @__PURE__ */ t(je, { className: "h-3.5 w-3.5 text-sky-400" }),
            " Boot Partition"
          ] }),
          /* @__PURE__ */ t("div", { className: "mt-1 flex items-baseline justify-between gap-1", children: [
            /* @__PURE__ */ t("span", { className: "font-mono text-sky-400 font-semibold text-sm", children: o.activeSlot }),
            /* @__PURE__ */ t("span", { className: "text-[11px] text-ha-muted font-mono", children: [
              "Target: ",
              o.activeSlot === "ota_0" ? "ota_1" : "ota_0"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
          /* @__PURE__ */ t("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
            /* @__PURE__ */ t(
              tn,
              {
                className: `h-3.5 w-3.5 ${n.isHealthy ? "text-emerald-400" : "text-ha-muted"}`
              }
            ),
            " ",
            "HVAC Bus Cable"
          ] }),
          /* @__PURE__ */ t("div", { className: "mt-1 flex items-baseline justify-between gap-1", children: [
            /* @__PURE__ */ t("span", { className: "text-ha-text font-semibold text-sm", children: n.cableDisconnected ? /* @__PURE__ */ t("span", { className: "text-rose-400", children: "Disconnected" }) : n.polarityReversed ? /* @__PURE__ */ t("span", { className: "text-amber-400", children: "Inverted" }) : n.isHealthy ? /* @__PURE__ */ t("span", { className: "text-emerald-400 flex items-center gap-1", children: [
              /* @__PURE__ */ t(ve, { className: "h-3.5 w-3.5" }),
              "Active"
            ] }) : /* @__PURE__ */ t("span", { className: "text-ha-muted font-normal", children: "Offline" }) }),
            /* @__PURE__ */ t("span", { className: "text-[11px] text-ha-muted truncate", children: s.uptime })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ t(ao, { node: e })
  ] });
}, ke = Oe({
  open: !1,
  setOpen: () => {
  }
}), Fr = ({ value: e, onValueChange: r, disabled: a, children: n }) => {
  const [o, s] = j(!1);
  return /* @__PURE__ */ t(
    ke.Provider,
    {
      value: {
        value: e,
        onValueChange: r,
        open: o,
        setOpen: s,
        disabled: a
      },
      children: /* @__PURE__ */ t("div", { className: "relative w-full", children: n })
    }
  );
}, Tr = ({ placeholder: e, children: r }) => {
  const { value: a } = J(ke);
  return /* @__PURE__ */ t("span", { className: "truncate block font-medium", children: r || a || e || "Select option..." });
}, xt = q(({ className: e, children: r, ...a }, n) => {
  const { open: o, setOpen: s, disabled: i } = J(ke);
  return /* @__PURE__ */ t(
    "button",
    {
      ref: n,
      type: "button",
      disabled: i,
      onClick: () => !i && s(!o),
      className: U(
        "flex h-10 w-full items-center justify-between rounded-lg border border-ha-border bg-ha-card px-3.5 py-2 text-sm text-ha-text shadow-sm placeholder:text-ha-muted/60 focus:outline-none focus:ring-1 focus:ring-sky-500 disabled:cursor-not-allowed disabled:opacity-50",
        e
      ),
      ...a,
      children: [
        /* @__PURE__ */ t("div", { className: "flex-1 text-left truncate", children: r }),
        /* @__PURE__ */ t(
          bt,
          {
            className: U(
              "h-4 w-4 opacity-60 ml-2 shrink-0 transition-transform duration-150",
              o && "rotate-180"
            )
          }
        )
      ]
    }
  );
});
xt.displayName = "SelectTrigger";
const vt = q(({ className: e, children: r, ...a }, n) => {
  const { open: o, setOpen: s } = J(ke), i = fe(null);
  return G(() => {
    if (!o) return;
    const l = (d) => {
      const p = d.composedPath();
      if (i.current && !p.includes(i.current)) {
        const h = i.current.parentElement;
        (!h || !p.includes(h)) && s(!1);
      }
    }, c = (d) => {
      d.key === "Escape" && s(!1);
    };
    return window.addEventListener("pointerdown", l), window.addEventListener("keydown", c), () => {
      window.removeEventListener("pointerdown", l), window.removeEventListener("keydown", c);
    };
  }, [o, s]), o ? /* @__PURE__ */ t(
    "div",
    {
      ref: (l) => {
        i.current = l, typeof n == "function" ? n(l) : n && (n.current = l);
      },
      className: U(
        "absolute top-full left-0 mt-1.5 z-50 w-full min-w-[8rem] max-h-64 overflow-y-auto rounded-lg border border-ha-border bg-ha-card text-ha-text shadow-2xl p-1.5 animate-in fade-in zoom-in-95 duration-100",
        e
      ),
      ...a,
      children: r
    }
  ) : null;
});
vt.displayName = "SelectContent";
const oo = q(({ className: e, ...r }, a) => /* @__PURE__ */ t(
  "div",
  {
    ref: a,
    className: U(
      "px-3 py-1.5 text-xs font-semibold text-ha-muted",
      e
    ),
    ...r
  }
));
oo.displayName = "SelectLabel";
const Ve = q(({ className: e, children: r, value: a, ...n }, o) => {
  const { value: s, onValueChange: i, setOpen: l } = J(ke), c = s === a;
  return /* @__PURE__ */ t(
    "div",
    {
      ref: o,
      role: "option",
      "aria-selected": c,
      onClick: () => {
        i?.(a), l(!1);
      },
      className: U(
        "relative flex w-full cursor-pointer select-none items-center rounded-md py-2 pl-3 pr-8 text-sm outline-none hover:bg-slate-800 hover:text-white transition-colors",
        c && "bg-slate-800 text-sky-400 font-semibold",
        e
      ),
      ...n,
      children: [
        /* @__PURE__ */ t("span", { className: "truncate", children: r }),
        c && /* @__PURE__ */ t("span", { className: "absolute right-2.5 flex h-4 w-4 items-center justify-center", children: /* @__PURE__ */ t(Ne, { className: "h-4 w-4 text-sky-400" }) })
      ]
    }
  );
});
Ve.displayName = "SelectItem";
const so = q(({ className: e, ...r }, a) => /* @__PURE__ */ t(
  "div",
  {
    ref: a,
    className: U("-mx-1 my-1 h-px bg-ha-border", e),
    ...r
  }
));
so.displayName = "SelectSeparator";
const io = ({
  selectedBrand: e,
  availableBrands: r,
  brandDescriptorsMap: a = {},
  disabled: n = !1,
  onBrandChange: o
}) => {
  const s = W.useMemo(() => {
    const l = r.length > 0 ? r : [e];
    return Array.from(new Set(l));
  }, [r, e]), i = a[e.toLowerCase()] || Et(e);
  return /* @__PURE__ */ t("div", { children: [
    /* @__PURE__ */ t("label", { className: "text-xs font-semibold text-ha-muted mb-1.5 block", children: "HVAC Protocol Engine" }),
    /* @__PURE__ */ t(
      Fr,
      {
        value: e,
        disabled: n,
        onValueChange: o,
        children: [
          /* @__PURE__ */ t(xt, { children: /* @__PURE__ */ t(Tr, { placeholder: "Select HVAC brand", children: i }) }),
          /* @__PURE__ */ t(vt, { children: s.map((l) => /* @__PURE__ */ t(Ve, { value: l, children: a[l.toLowerCase()] || Et(l) }, l)) })
        ]
      }
    )
  ] });
}, lo = ({
  selectedVersion: e,
  versionOptions: r,
  latestVersion: a,
  disabled: n = !1,
  onVersionChange: o,
  onViewChangelog: s
}) => {
  const i = r.length > 0, { stableVersions: l, prereleaseVersions: c } = W.useMemo(() => {
    const m = [], g = [];
    return r.forEach((_) => {
      (_.includes("/") ? _.split("/").pop() : _).includes("-") ? g.push(_) : m.push(_);
    }), { stableVersions: m, prereleaseVersions: g };
  }, [r]), d = e && r.includes(e) ? e : i ? r[0] : "", p = d.includes("/") ? d.split("/").pop() : d, h = p.includes("-");
  return /* @__PURE__ */ t("div", { children: [
    /* @__PURE__ */ t("div", { className: "flex items-center justify-between mb-1.5", children: [
      /* @__PURE__ */ t("label", { className: "text-xs font-semibold text-ha-muted block", children: "Target Release" }),
      i && s && /* @__PURE__ */ t(
        "button",
        {
          type: "button",
          onClick: () => s(d),
          className: "text-[11px] text-sky-400 hover:text-sky-300 font-medium flex items-center gap-1 transition-colors hover:underline cursor-pointer",
          children: [
            /* @__PURE__ */ t(be, { className: "h-3 w-3" }),
            /* @__PURE__ */ t("span", { children: "Changelog" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ t(
      Fr,
      {
        value: i ? d : "",
        disabled: n || !i,
        onValueChange: o,
        children: [
          /* @__PURE__ */ t(xt, { className: i ? "" : "opacity-60 bg-ha-bg/40", children: /* @__PURE__ */ t(Tr, { placeholder: "No release on Git", children: i && p ? /* @__PURE__ */ t("span", { children: [
            p,
            " ",
            h ? "(Pre-release)" : ""
          ] }) : /* @__PURE__ */ t("span", { className: "text-ha-muted/50 italic font-normal", children: "No release available on Git" }) }) }),
          /* @__PURE__ */ t(vt, { children: i ? /* @__PURE__ */ t(H, { children: [
            l.length === 0 ? /* @__PURE__ */ t("div", { className: "px-2.5 py-1.5 text-[11px] text-ha-muted/50 font-mono italic border-b border-ha-border/40", children: "No major release yet" }) : l.map((m) => {
              const g = m.includes("/") ? m.split("/").pop() : m;
              return /* @__PURE__ */ t(Ve, { value: m, children: [
                /* @__PURE__ */ t("span", { className: "font-mono", children: g }),
                /* @__PURE__ */ t("span", { className: "text-xs text-ha-muted ml-2 font-normal", children: "(Stable)" }),
                (m === a || g === a) && /* @__PURE__ */ t("span", { className: "ml-1.5 text-[11px] text-emerald-400 font-semibold font-sans", children: "(Latest)" })
              ] }, m);
            }),
            c.length > 0 && /* @__PURE__ */ t(H, { children: [
              /* @__PURE__ */ t("div", { className: "px-2.5 pt-2 pb-1 text-[10px] font-semibold text-fuchsia-400 uppercase tracking-wider font-mono", children: "Pre-releases" }),
              c.map((m) => {
                const g = m.includes("/") ? m.split("/").pop() : m;
                return /* @__PURE__ */ t(Ve, { value: m, children: [
                  /* @__PURE__ */ t("span", { className: "font-mono text-fuchsia-300", children: g }),
                  /* @__PURE__ */ t("span", { className: "text-xs text-fuchsia-400/80 ml-2 font-normal", children: "(Pre-release)" }),
                  (m === a || g === a) && /* @__PURE__ */ t("span", { className: "ml-1.5 text-[11px] text-emerald-400 font-semibold font-sans", children: "(Latest)" })
                ] }, m);
              })
            ] })
          ] }) : /* @__PURE__ */ t("div", { className: "p-3 text-center text-xs text-ha-muted/60 italic font-mono", children: "No firmware release published on Git yet" }) })
        ]
      }
    )
  ] });
}, Pr = q(
  ({ className: e, value: r = 0, ...a }, n) => /* @__PURE__ */ t(
    "div",
    {
      ref: n,
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": r,
      className: U(
        "relative h-2.5 w-full overflow-hidden rounded-full bg-slate-800/80 border border-slate-700/50",
        e
      ),
      ...a,
      children: /* @__PURE__ */ t(
        "div",
        {
          className: "h-full bg-gradient-to-r from-sky-500 to-blue-600 transition-all duration-300",
          style: { width: `${Math.min(Math.max(r || 0, 0), 100)}%` }
        }
      )
    }
  )
);
Pr.displayName = "Progress";
const co = ({
  isOnline: e,
  isFlashing: r,
  isSubmitting: a,
  hasReleases: n,
  isIdentical: o,
  progress: s,
  statusMessage: i,
  buttonLabel: l,
  selectedVersion: c,
  onFlash: d
}) => {
  if (r)
    return /* @__PURE__ */ t("div", { className: "rounded-lg bg-ha-card border border-sky-500/30 p-3.5 space-y-2.5", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center justify-between text-sm font-medium text-sky-300", children: [
        /* @__PURE__ */ t("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ t("span", { className: "h-2.5 w-2.5 rounded-full bg-sky-400 animate-ping" }),
          /* @__PURE__ */ t("span", { children: i || "Streaming binary over LAN..." })
        ] }),
        /* @__PURE__ */ t("span", { className: "font-mono font-semibold", children: [
          Math.round(s),
          "%"
        ] })
      ] }),
      /* @__PURE__ */ t(Pr, { value: s, className: "h-2.5" })
    ] });
  const p = c?.includes("-"), h = l || (a ? "Initiating OTA..." : n ? o ? "Re-flash Selected Firmware" : p ? `Flash ${c ? c.split("/").pop() : "Firmware"} (Pre-release)` : "Flash Differential Firmware" : "No Release on Git");
  return /* @__PURE__ */ t("div", { className: "space-y-2 pt-1", children: [
    /* @__PURE__ */ t("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ t(
        D,
        {
          size: "sm",
          onClick: d,
          disabled: !e || a || !n,
          className: `h-10 px-4 text-sm font-medium flex items-center gap-2 shadow-sm ${n ? p ? "bg-gradient-to-r from-fuchsia-700 to-sky-600 hover:from-fuchsia-600 hover:to-sky-500 text-white" : "bg-sky-600 hover:bg-sky-500 text-white" : "bg-slate-800 text-slate-500 border border-slate-700/50 cursor-not-allowed opacity-60"}`,
          children: [
            /* @__PURE__ */ t(hn, { className: "h-4 w-4" }),
            /* @__PURE__ */ t("span", { children: h })
          ]
        }
      ),
      /* @__PURE__ */ t("span", { className: "text-xs font-mono text-ha-muted hidden sm:inline", children: "Port 3232 Direct LAN Push" })
    ] }),
    !n && /* @__PURE__ */ t("p", { className: "text-xs text-ha-muted/60 flex items-center gap-1.5 italic font-sans pt-0.5", children: [
      /* @__PURE__ */ t(gt, { className: "h-3.5 w-3.5 text-ha-muted/50 shrink-0" }),
      /* @__PURE__ */ t("span", { children: "No compiled firmware binaries have been published on GitHub for this brand yet." })
    ] })
  ] });
}, mo = ({
  isPrerelease: e,
  errorMessage: r,
  onViewChangelog: a
}) => r ? /* @__PURE__ */ t("div", { className: "p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-center gap-2", children: [
  /* @__PURE__ */ t(gt, { className: "h-4 w-4 shrink-0 text-rose-400" }),
  /* @__PURE__ */ t("span", { children: r })
] }) : e ? /* @__PURE__ */ t("div", { className: "p-2.5 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/25 text-fuchsia-300 text-xs flex flex-wrap items-center justify-between gap-2 font-sans", children: [
  /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ t(Ue, { className: "h-3.5 w-3.5 shrink-0 text-fuchsia-400" }),
    /* @__PURE__ */ t("span", { children: "Experimental pre-release build. Active telemetry guards and dual-partition OTA rollback protection enabled." })
  ] }),
  a && /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      onClick: a,
      className: "inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 font-medium underline underline-offset-2 shrink-0 cursor-pointer",
      children: [
        /* @__PURE__ */ t(be, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ t("span", { children: "View Changelog" })
      ]
    }
  )
] }) : null, po = ({
  currentBrand: e,
  currentVersion: r,
  latestVersion: a,
  availableBrands: n,
  availableBrandDescriptors: o,
  availableVersions: s,
  brandAvailableVersions: i,
  isOnline: l,
  isFlashing: c,
  progress: d,
  statusMessage: p,
  selectedBrand: h,
  selectedVersion: f,
  isSubmitting: m,
  errorMessage: g,
  onBrandChange: _,
  onVersionChange: u,
  onFlash: v,
  onViewChangelog: b,
  buttonLabel: $,
  compact: w = !1
}) => {
  const B = h.toLowerCase() === e.toLowerCase() && f.toLowerCase() === r.toLowerCase(), M = W.useMemo(() => {
    const x = {};
    return o?.forEach((C) => {
      x[C.key.toLowerCase()] = C.label;
    }), x;
  }, [o]), T = W.useMemo(() => {
    const x = h.toLowerCase();
    return i && i[x] !== void 0 ? i[x] : s;
  }, [i, h, s]), P = T.length > 0, O = f ? f.includes("-") : !1;
  return W.useEffect(() => {
    P && (!f || !T.includes(f)) && u(T[0]);
  }, [P, T, f, u]), /* @__PURE__ */ t("div", { className: "space-y-3.5 font-sans", children: [
    !w && /* @__PURE__ */ t("div", { className: "text-sm font-semibold text-ha-muted flex items-center gap-2 mb-1.5", children: [
      /* @__PURE__ */ t(ce, { className: "h-4 w-4 text-sky-400" }),
      /* @__PURE__ */ t("span", { children: "Firmware Lifecycle & Differential Flashing" })
    ] }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
      /* @__PURE__ */ t(
        io,
        {
          selectedBrand: h,
          availableBrands: n,
          brandDescriptorsMap: M,
          disabled: c || m,
          onBrandChange: _
        }
      ),
      /* @__PURE__ */ t(
        lo,
        {
          selectedVersion: f,
          versionOptions: T,
          latestVersion: a,
          disabled: c || m,
          onVersionChange: u,
          onViewChangelog: b
        }
      )
    ] }),
    /* @__PURE__ */ t(
      mo,
      {
        isPrerelease: O,
        errorMessage: g,
        onViewChangelog: b && f ? () => b(f) : void 0
      }
    ),
    /* @__PURE__ */ t(
      co,
      {
        isOnline: l,
        isFlashing: c,
        isSubmitting: m,
        hasReleases: P,
        isIdentical: B,
        progress: d,
        statusMessage: p,
        buttonLabel: $,
        selectedVersion: f,
        onFlash: v
      }
    )
  ] });
}, zr = po, ho = () => {
  const {
    fleetSummary: e,
    fleetNodes: r,
    isRefreshing: a,
    refreshFleet: n,
    setActiveModal: o,
    batchFlash: s
  } = V();
  e?.brand_versions;
  const i = Object.keys(e?.brands || {}), l = i.length === 1, c = l ? i[0] : null, d = !!(e?.has_stable_release || e?.latest_stable_version || r.some((v) => !!v.latest_stable_version)), p = e?.latest_stable_version || r.find((v) => !!v.latest_stable_version)?.latest_stable_version, h = p ? p.includes("/") ? p.split("/").pop() : p : null, f = d ? r.filter(
    (v) => v.latest_stable_version && v.latest_stable_version !== v.installed_version
  ) : [], m = f.length, g = d && r.length > 0 && m === 0, _ = Array.from(
    new Set(f.map((v) => v.brand.toUpperCase()))
  ), u = () => {
    const b = r[0] || {
      entry_id: "fleet_latest",
      node_id: "fleet_latest",
      name: "OpenHVAC Fleet",
      installed_version: h || "Initial",
      latest_version: h || "Initial",
      brand: c || "mitsubishi"
    };
    o("changelog", b);
  };
  return /* @__PURE__ */ t(
    "div",
    {
      className: `rounded-2xl border p-4 sm:p-5 shadow-sm transition-all duration-200 ${m > 0 ? "bg-gradient-to-br from-amber-500/10 via-ha-card to-ha-card border-amber-500/30" : "bg-ha-card border-ha-border"}`,
      children: /* @__PURE__ */ t("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-4", children: [
        /* @__PURE__ */ t("div", { className: "flex items-start sm:items-center gap-3.5 min-w-0", children: [
          /* @__PURE__ */ t(
            "div",
            {
              className: `h-11 w-11 rounded-xl flex items-center justify-center shrink-0 border ${m > 0 ? "bg-amber-500/15 border-amber-500/30 text-amber-400" : d ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : "bg-slate-800 border-slate-700/60 text-slate-400"}`,
              children: m > 0 ? /* @__PURE__ */ t(cn, { className: "h-6 w-6" }) : /* @__PURE__ */ t(He, { className: "h-6 w-6" })
            }
          ),
          /* @__PURE__ */ t("div", { className: "min-w-0", children: [
            /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-2", children: [
              /* @__PURE__ */ t("h2", { className: "text-base font-bold text-ha-text tracking-tight flex items-center gap-2", children: [
                /* @__PURE__ */ t("span", { children: "Fleet Firmware" }),
                d && h ? l && c && /* @__PURE__ */ t("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-400 border border-sky-500/30 font-medium", children: [
                  c.toUpperCase(),
                  " • ",
                  h
                ] }) : /* @__PURE__ */ t("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700/60 font-medium", children: "No Stable Release on Git" })
              ] }),
              d ? /* @__PURE__ */ t("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full border font-medium bg-slate-800 text-slate-300 border-slate-700/60", children: "Stable Channel" }) : /* @__PURE__ */ t("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full border font-medium bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30", children: "Pre-release Testing" }),
              m > 0 ? /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/30", children: [
                /* @__PURE__ */ t(Ue, { className: "h-3 w-3" }),
                /* @__PURE__ */ t("span", { children: [
                  m,
                  " ",
                  m === 1 ? "Node" : "Nodes",
                  " Outdated"
                ] })
              ] }) : d && g ? /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30", children: [
                /* @__PURE__ */ t(He, { className: "h-3 w-3" }),
                /* @__PURE__ */ t("span", { children: "All Up to Date" })
              ] }) : /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-800 text-slate-400 border border-slate-700/60", children: "No Major Release Yet" })
            ] }),
            /* @__PURE__ */ t("p", { className: "text-sm text-ha-muted mt-0.5", children: m > 0 ? /* @__PURE__ */ t("span", { children: [
              "Differential OTA update ready for",
              " ",
              /* @__PURE__ */ t("strong", { className: "text-ha-text font-semibold", children: _.join(", ") }),
              ". Controllers can be updated over LAN without losing calibration."
            ] }) : d ? /* @__PURE__ */ t("span", { children: "Your OpenHVAC controllers are running the verified stable release with active telemetry guards." }) : /* @__PURE__ */ t("span", { children: "No production stable release has been published on GitHub yet. Individual controllers can be tested with pre-release builds below." }) })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-2.5 sm:self-center self-start shrink-0", children: [
          /* @__PURE__ */ t(
            D,
            {
              variant: "outline",
              size: "sm",
              onClick: u,
              className: "h-9 px-3.5 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center gap-2",
              children: [
                /* @__PURE__ */ t(be, { className: "h-4 w-4 text-sky-400" }),
                /* @__PURE__ */ t("span", { children: "Changelog" })
              ]
            }
          ),
          /* @__PURE__ */ t(
            D,
            {
              variant: "outline",
              size: "sm",
              disabled: a,
              onClick: () => n(),
              className: "h-9 px-3.5 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center gap-2",
              children: [
                /* @__PURE__ */ t(
                  $r,
                  {
                    className: `h-4 w-4 text-sky-400 ${a ? "animate-spin" : ""}`
                  }
                ),
                /* @__PURE__ */ t("span", { children: a ? "Checking..." : "Check for Updates" })
              ]
            }
          ),
          m > 0 && h && /* @__PURE__ */ t(
            D,
            {
              size: "sm",
              onClick: () => s(h),
              className: "h-9 px-4 text-sm bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white font-semibold flex items-center gap-2 shadow-sm",
              children: [
                /* @__PURE__ */ t(_t, { className: "h-4 w-4" }),
                /* @__PURE__ */ t("span", { children: [
                  "Update Fleet (",
                  m,
                  ")"
                ] })
              ]
            }
          )
        ] })
      ] })
    }
  );
}, Hr = ({
  node: e,
  onClose: r
}) => {
  const [a, n] = j(!1), o = e.advanced_telemetry || {}, s = () => {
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
      advanced_telemetry: o,
      diagnostics_summary: e.diagnostics,
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    };
    navigator.clipboard.writeText(JSON.stringify(l, null, 2)), n(!0), setTimeout(() => n(!1), 2e3);
  }, i = (l) => {
    if (l.telemetry_state === "off" || l.is_online === !1)
      return "0 Hz (Dormant Sleep)";
    if (typeof l.effective_interval_s == "number" && l.effective_interval_s > 0) {
      const c = l.is_focused ? "Focused" : "Background";
      return `${l.effective_interval_s.toFixed(1)}s (${c})`;
    }
    return l.telemetry_state === "real" ? "1.0s (Real-Time)" : l.telemetry_state === "eco" ? "5.0s (Eco Background)" : "Unknown";
  };
  return /* @__PURE__ */ t("div", { className: "rounded-t-xl bg-slate-950/95 border-b-2 border-amber-500/40 text-slate-200 text-xs font-mono p-4 space-y-4 shadow-2xl animate-in slide-in-from-top-2 duration-200 select-text", children: [
    /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ t("div", { className: "p-1.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30", children: /* @__PURE__ */ t(ft, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ t("div", { className: "font-bold text-slate-100 flex items-center gap-2", children: [
            /* @__PURE__ */ t("span", { children: "HA Integration & Fleet Telemetry Inspector" }),
            /* @__PURE__ */ t("span", { className: "text-[10px] px-1.5 py-0.2 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30 uppercase tracking-widest font-sans font-semibold", children: "DEV" })
          ] }),
          /* @__PURE__ */ t("div", { className: "text-[11px] text-slate-400 font-sans", children: "Live hardware calibration, timing cadences & state machine engine" })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ t(
          "span",
          {
            className: `px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${e.telemetry_state === "real" ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/40 animate-pulse" : e.telemetry_state === "eco" ? "bg-sky-500/20 text-sky-300 border-sky-500/40" : "bg-slate-700/40 text-slate-400 border-slate-600/40"}`,
            children: [
              "STATE: ",
              e.telemetry_state?.toUpperCase() || "OFF"
            ]
          }
        ),
        /* @__PURE__ */ t(
          "button",
          {
            onClick: s,
            className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 transition font-sans font-medium text-[11px]",
            title: "Copy full telemetry JSON payload for bug reporting",
            children: [
              a ? /* @__PURE__ */ t(Ne, { className: "h-3.5 w-3.5 text-emerald-400" }) : /* @__PURE__ */ t(Sr, { className: "h-3.5 w-3.5 text-slate-300" }),
              /* @__PURE__ */ t("span", { children: a ? "Copied JSON" : "Copy Payload" })
            ]
          }
        ),
        /* @__PURE__ */ t(
          "button",
          {
            onClick: r,
            className: "p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition",
            title: "Close Debug Drawer",
            children: /* @__PURE__ */ t(Ar, { className: "h-4 w-4" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3", children: [
      /* @__PURE__ */ t("div", { className: "p-3 rounded-lg bg-slate-900/90 border border-slate-800 space-y-2", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 font-semibold text-amber-400 border-b border-slate-800/80 pb-1.5", children: [
          /* @__PURE__ */ t(pe, { className: "h-3.5 w-3.5" }),
          /* @__PURE__ */ t("span", { children: "Cadence & Poller Engine" })
        ] }),
        /* @__PURE__ */ t("div", { className: "space-y-1 text-[11px]", children: [
          /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ t("span", { className: "text-slate-400", children: "Telemetry State:" }),
            /* @__PURE__ */ t("span", { className: "font-semibold text-slate-200", children: e.telemetry_state || "off" })
          ] }),
          /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ t("span", { className: "text-slate-400", children: "Effective Interval:" }),
            /* @__PURE__ */ t("span", { className: "text-sky-300 font-semibold", children: i(e) })
          ] }),
          /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ t("span", { className: "text-slate-400", children: "Verbose Debug Switch:" }),
            /* @__PURE__ */ t(
              "span",
              {
                className: e.is_verbose_debug ? "text-amber-400 font-bold" : "text-slate-400",
                children: e.is_verbose_debug ? "ACTIVE (ON)" : "INACTIVE (OFF)"
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ t("span", { className: "text-slate-400", children: "Presence State:" }),
            /* @__PURE__ */ t(
              "span",
              {
                className: e.is_online !== !1 ? "text-emerald-400" : "text-rose-400",
                children: e.presence_state || (e.is_online ? "online" : "offline")
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ t("span", { className: "text-slate-400", children: "Last Telemetry Seen:" }),
            /* @__PURE__ */ t("span", { className: "text-slate-300 truncate max-w-[130px]", children: e.last_seen ? e.last_seen.split("T")[1]?.slice(0, 8) : "N/A" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "p-3 rounded-lg bg-slate-900/90 border border-slate-800 space-y-2", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 font-semibold text-sky-400 border-b border-slate-800/80 pb-1.5", children: [
          /* @__PURE__ */ t(ce, { className: "h-3.5 w-3.5" }),
          /* @__PURE__ */ t("span", { children: "Factory Calibration & Silicon" })
        ] }),
        /* @__PURE__ */ t("div", { className: "space-y-1 text-[11px]", children: [
          /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ t("span", { className: "text-slate-400", children: "Identity Source:" }),
            /* @__PURE__ */ t("span", { className: "text-slate-200 truncate max-w-[150px]", title: o.identity_source, children: o.identity_source || "Factory NVS" })
          ] }),
          /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ t("span", { className: "text-slate-400", children: "Hardware SKU:" }),
            /* @__PURE__ */ t("span", { className: "text-slate-200", children: o.hw_sku || "OH-ESP32-R10" })
          ] }),
          /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ t("span", { className: "text-slate-400", children: "Mfg Batch / CRC:" }),
            /* @__PURE__ */ t("span", { className: "text-slate-200", children: [
              o.mfg_batch || "2026-W46",
              " (",
              o.identity_crc || "0x6732",
              ")"
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ t("span", { className: "text-slate-400", children: "Vref Cal / Divider:" }),
            /* @__PURE__ */ t("span", { className: "text-slate-200", children: [
              o.cal_vref ?? 1100,
              " mV / ",
              o.adc_divider ?? "2.000"
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ t("span", { className: "text-slate-400", children: "Hardware Rev:" }),
            /* @__PURE__ */ t("span", { className: "text-slate-200", children: e.board_rev || "1.0" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "p-3 rounded-lg bg-slate-900/90 border border-slate-800 space-y-2", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 font-semibold text-emerald-400 border-b border-slate-800/80 pb-1.5", children: [
          /* @__PURE__ */ t(ye, { className: "h-3.5 w-3.5" }),
          /* @__PURE__ */ t("span", { children: "Power Rails & Transient Dips" })
        ] }),
        /* @__PURE__ */ t("div", { className: "space-y-1 text-[11px]", children: [
          /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ t("span", { className: "text-slate-400", children: "Supply Rail:" }),
            /* @__PURE__ */ t("span", { className: "font-bold text-slate-100", children: o.supply_voltage !== void 0 ? `${o.supply_voltage} V` : "N/A" })
          ] }),
          /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ t("span", { className: "text-slate-400", children: "Cold Boot Voltage:" }),
            /* @__PURE__ */ t("span", { className: "text-slate-200", children: o.cold_voltage !== void 0 ? `${o.cold_voltage} V` : `${o.v_cold_mv ?? "N/A"} mV` })
          ] }),
          /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ t("span", { className: "text-slate-400", children: "Max RF Load Dip:" }),
            /* @__PURE__ */ t("span", { className: Number(o.voltage_dip_mv || 0) > 300 ? "text-amber-400 font-bold" : "text-slate-200", children: o.voltage_dip_mv !== void 0 ? `${o.voltage_dip_mv} mV` : "N/A" })
          ] }),
          /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ t("span", { className: "text-slate-400", children: "Power Fault Flag:" }),
            /* @__PURE__ */ t("span", { className: o.power_fault ? "text-rose-400 font-bold" : "text-emerald-400", children: o.power_fault ? "FAULT DETECTED" : "NOMINAL" })
          ] }),
          /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ t("span", { className: "text-slate-400", children: "Brownouts Counter:" }),
            /* @__PURE__ */ t("span", { className: Number(o.brownouts || 0) > 0 ? "text-rose-400" : "text-slate-300", children: o.brownouts ?? 0 })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "p-3 rounded-lg bg-slate-900/90 border border-slate-800 space-y-2", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 font-semibold text-purple-400 border-b border-slate-800/80 pb-1.5", children: [
          /* @__PURE__ */ t(je, { className: "h-3.5 w-3.5" }),
          /* @__PURE__ */ t("span", { children: "ESP32 Heap & Watchdog" })
        ] }),
        /* @__PURE__ */ t("div", { className: "space-y-1 text-[11px]", children: [
          /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ t("span", { className: "text-slate-400", children: "Free / Min Heap:" }),
            /* @__PURE__ */ t("span", { className: "text-slate-200 font-semibold", children: [
              o.free_heap_kb ?? "N/A",
              " KB / ",
              o.min_heap_kb ?? "N/A",
              " KB"
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ t("span", { className: "text-slate-400", children: "Internal Die Temp:" }),
            /* @__PURE__ */ t("span", { className: "text-slate-200", children: o.internal_temp_c !== void 0 ? `${o.internal_temp_c} °C` : "N/A" })
          ] }),
          /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ t("span", { className: "text-slate-400", children: "Active Partition:" }),
            /* @__PURE__ */ t("span", { className: "text-amber-300 font-semibold", children: e.active_slot || o.active_slot || "ota_0" })
          ] }),
          /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ t("span", { className: "text-slate-400", children: "Boot Count:" }),
            /* @__PURE__ */ t("span", { className: "text-slate-200", children: o.boot_count ?? 1 })
          ] }),
          /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ t("span", { className: "text-slate-400", children: "Reset Reason:" }),
            /* @__PURE__ */ t("span", { className: "text-slate-300 truncate max-w-[140px]", children: o.reset_reason || "Power On" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "p-3 rounded-lg bg-slate-900/90 border border-slate-800 space-y-2", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 font-semibold text-rose-400 border-b border-slate-800/80 pb-1.5", children: [
          /* @__PURE__ */ t(Sn, { className: "h-3.5 w-3.5" }),
          /* @__PURE__ */ t("span", { children: "HVAC Protocol & Bus Health" })
        ] }),
        /* @__PURE__ */ t("div", { className: "space-y-1 text-[11px]", children: [
          /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ t("span", { className: "text-slate-400", children: "Cable Disconnected:" }),
            /* @__PURE__ */ t("span", { className: o.cable_disconnected ? "text-rose-400 font-bold" : "text-emerald-400", children: o.cable_disconnected ? "DISCONNECTED" : "CONNECTED" })
          ] }),
          /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ t("span", { className: "text-slate-400", children: "Polarity Reversed:" }),
            /* @__PURE__ */ t("span", { className: o.polarity_reversed ? "text-rose-400 font-bold" : "text-emerald-400", children: o.polarity_reversed ? "INVERTED" : "NORMAL" })
          ] }),
          /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ t("span", { className: "text-slate-400", children: "Framing / Parity Errs:" }),
            /* @__PURE__ */ t("span", { className: Number(o.framing_errors || 0) + Number(o.parity_errors || 0) > 0 ? "text-amber-400 font-bold" : "text-slate-300", children: [
              o.framing_errors ?? 0,
              " / ",
              o.parity_errors ?? 0
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ t("span", { className: "text-slate-400", children: "Profile Mismatch:" }),
            /* @__PURE__ */ t("span", { className: o.profile_mismatch ? "text-rose-400 font-bold" : "text-slate-300", children: o.profile_mismatch ? "MISMATCH" : "OK" })
          ] }),
          /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ t("span", { className: "text-slate-400", children: "Driver Lib:" }),
            /* @__PURE__ */ t("span", { className: "text-slate-300 truncate max-w-[130px]", title: o.driver_lib, children: o.driver_lib || "MitsubishiCN105" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "p-3 rounded-lg bg-slate-900/90 border border-slate-800 space-y-2", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 font-semibold text-teal-400 border-b border-slate-800/80 pb-1.5", children: [
          /* @__PURE__ */ t(ve, { className: "h-3.5 w-3.5" }),
          /* @__PURE__ */ t("span", { children: "Network & HA Bindings" })
        ] }),
        /* @__PURE__ */ t("div", { className: "space-y-1 text-[11px]", children: [
          /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ t("span", { className: "text-slate-400", children: "Host IP / Port:" }),
            /* @__PURE__ */ t("span", { className: "text-slate-200 font-semibold", children: [
              e.host,
              ":6053"
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ t("span", { className: "text-slate-400", children: "OTA Stream Port:" }),
            /* @__PURE__ */ t("span", { className: "text-slate-200", children: e.ota_port || 3232 })
          ] }),
          /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ t("span", { className: "text-slate-400", children: "Wi-Fi RSSI:" }),
            /* @__PURE__ */ t("span", { className: "text-slate-200", children: o.wifi_rssi ? `${o.wifi_rssi} dBm` : "N/A" })
          ] }),
          /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ t("span", { className: "text-slate-400", children: "Config Entry ID:" }),
            /* @__PURE__ */ t("span", { className: "text-slate-400 truncate max-w-[120px]", title: e.entry_id, children: e.entry_id })
          ] }),
          /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ t("span", { className: "text-slate-400", children: "Node ID:" }),
            /* @__PURE__ */ t("span", { className: "text-slate-400 truncate max-w-[120px]", title: e.node_id, children: e.node_id })
          ] })
        ] })
      ] })
    ] })
  ] });
}, uo = ({
  node: e,
  isExpanded: r,
  selectedBrand: a,
  selectedVersion: n,
  isSubmitting: o,
  errorMessage: s,
  onToggle: i,
  onBrandChange: l,
  onVersionChange: c,
  onFlash: d
}) => {
  const p = V((u) => u.setActiveModal), h = V((u) => u.cancelFlash), [f, m] = W.useState(!1), g = e.is_online !== !1, _ = !!e.latest_version && e.latest_version !== e.installed_version;
  return /* @__PURE__ */ t(
    "div",
    {
      className: `rounded-xl border shadow-sm transition-all mb-4 ${_ ? "border-amber-500/40 bg-ha-card ring-1 ring-amber-500/20" : "border-ha-border bg-ha-card"} ${r || f ? "overflow-visible" : "overflow-hidden"}`,
      children: [
        f && /* @__PURE__ */ t(
          Hr,
          {
            node: e,
            onClose: () => m(!1)
          }
        ),
        /* @__PURE__ */ t(
          "div",
          {
            onClick: () => i(e.node_id),
            className: `flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-4.5 cursor-pointer transition-colors gap-3 select-none ${_ ? "bg-amber-500/[0.03] hover:bg-amber-500/[0.07]" : "hover:bg-slate-800/30"}`,
            children: [
              /* @__PURE__ */ t("div", { className: "flex items-center gap-3.5 min-w-0", children: [
                /* @__PURE__ */ t(
                  "div",
                  {
                    className: `p-2 rounded-lg border transition-transform duration-200 shrink-0 ${r ? "bg-slate-800 border-slate-700 rotate-180" : "bg-slate-900 border-ha-border"}`,
                    children: /* @__PURE__ */ t(bt, { className: "h-4 w-4 text-ha-muted" })
                  }
                ),
                /* @__PURE__ */ t(Lr, { isOnline: g }),
                /* @__PURE__ */ t("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ t("div", { className: "text-base font-semibold text-ha-text flex items-center gap-2 truncate", children: [
                    /* @__PURE__ */ t("span", { className: "truncate", children: e.name || "OpenHVAC" }),
                    e.serial_number && /* @__PURE__ */ t("span", { className: "font-mono text-sm text-ha-muted font-normal", children: [
                      "• SN: ",
                      e.serial_number
                    ] })
                  ] }),
                  /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-2 text-sm text-ha-muted mt-0.5 font-mono", children: [
                    /* @__PURE__ */ t("span", { className: "text-ha-text font-sans", children: e.area || "Unassigned" }),
                    /* @__PURE__ */ t("span", { children: "•" }),
                    /* @__PURE__ */ t(
                      "span",
                      {
                        className: g ? "text-ha-muted" : "text-rose-400 font-semibold",
                        children: [
                          e.host,
                          !g && " (Offline)"
                        ]
                      }
                    )
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-2 sm:self-center self-start shrink-0", children: [
                e.ota_in_progress && /* @__PURE__ */ t(eo, { progress: e.ota_progress }),
                /* @__PURE__ */ t(Gn, { isAuthentic: !0 }),
                /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    onClick: (u) => {
                      u.stopPropagation(), m(!f);
                    },
                    className: `p-1.5 rounded-lg border transition ${f ? "bg-amber-500/20 text-amber-300 border-amber-500/50" : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-border/40 hover:text-ha-text"}`,
                    title: "Toggle Integration & Telemetry Debugger (Dev)",
                    children: /* @__PURE__ */ t(ft, { className: "h-4 w-4" })
                  }
                )
              ] })
            ]
          }
        ),
        r && /* @__PURE__ */ t("div", { className: "p-4 sm:p-5 pt-3 border-t border-ha-border bg-ha-bg/60 space-y-5 overflow-visible animate-in fade-in-50 duration-150", children: [
          /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b border-ha-border", children: [
            /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5", children: [
              /* @__PURE__ */ t(
                D,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (u) => {
                    u.stopPropagation(), p("restart", e);
                  },
                  className: "h-9 px-3 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ t(Mr, { className: "h-4 w-4 text-amber-400" }),
                    /* @__PURE__ */ t("span", { children: "Restart" })
                  ]
                }
              ),
              /* @__PURE__ */ t(
                D,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (u) => {
                    u.stopPropagation(), p("rollback", e);
                  },
                  className: "h-9 px-3 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ t(wn, { className: "h-4 w-4 text-sky-400" }),
                    /* @__PURE__ */ t("span", { children: "Slot Rollback" })
                  ]
                }
              ),
              /* @__PURE__ */ t(
                D,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (u) => {
                    u.stopPropagation(), p("changelog", e, n);
                  },
                  className: "h-9 px-3 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ t(be, { className: "h-4 w-4 text-ha-muted" }),
                    /* @__PURE__ */ t("span", { children: "Changelog" })
                  ]
                }
              ),
              /* @__PURE__ */ t(
                D,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (u) => {
                    u.stopPropagation(), p("terminal", e);
                  },
                  className: "h-9 px-3 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center gap-2",
                  title: "Open live on-demand diagnostic stream and bus sniffer",
                  children: [
                    /* @__PURE__ */ t(ot, { className: "h-4 w-4 text-emerald-400" }),
                    /* @__PURE__ */ t("span", { children: "Live Terminal" })
                  ]
                }
              )
            ] }),
            e.ota_in_progress && /* @__PURE__ */ t(
              D,
              {
                variant: "destructive",
                size: "sm",
                onClick: (u) => {
                  u.stopPropagation(), h(e.entry_id);
                },
                className: "h-9 px-3 text-sm bg-rose-600/20 text-rose-300 border border-rose-500/30 hover:bg-rose-600/40 flex items-center gap-1.5",
                children: [
                  /* @__PURE__ */ t(Ja, { className: "h-4 w-4" }),
                  /* @__PURE__ */ t("span", { children: "Cancel OTA" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ t("div", { className: "text-sm font-semibold text-ha-muted flex items-center gap-2 mb-3", children: [
              /* @__PURE__ */ t(pe, { className: "h-4 w-4 text-sky-400" }),
              /* @__PURE__ */ t("span", { children: "Hardware & Bus Diagnostics" })
            ] }),
            /* @__PURE__ */ t(no, { node: e })
          ] }),
          /* @__PURE__ */ t("div", { className: "pt-3 border-t border-ha-border overflow-visible", children: /* @__PURE__ */ t(
            zr,
            {
              id: e.node_id,
              currentBrand: e.brand,
              currentVersion: e.installed_version,
              latestVersion: e.latest_version,
              availableBrands: e.available_brands || [e.brand],
              availableBrandDescriptors: e.available_brand_descriptors,
              availableVersions: e.available_versions || [e.installed_version],
              brandAvailableVersions: e.brand_available_versions,
              isOnline: g,
              isFlashing: e.ota_in_progress,
              progress: e.ota_progress,
              statusMessage: e.status_message,
              selectedBrand: a,
              selectedVersion: n,
              isSubmitting: o,
              errorMessage: s,
              onBrandChange: (u) => l(e.node_id, u),
              onVersionChange: (u) => c(e.node_id, u),
              onFlash: () => d(e),
              onViewChangelog: (u) => p("changelog", e, u)
            }
          ) })
        ] })
      ]
    }
  );
}, fo = ({ candidates: e }) => {
  const r = V((l) => l.adoptCandidate), [a, n] = j(null), [o, s] = j(/* @__PURE__ */ new Set());
  if (!e || e.length === 0) return null;
  const i = async (l) => {
    n(l.entry_id);
    try {
      await r(l.entry_id) && s((d) => /* @__PURE__ */ new Set([...d, l.entry_id]));
    } finally {
      n(null);
    }
  };
  return /* @__PURE__ */ t("div", { className: "mb-6 space-y-2", children: e.map((l) => {
    const c = a === l.entry_id, d = o.has(l.entry_id);
    return /* @__PURE__ */ t(
      "div",
      {
        className: "rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3",
        children: [
          /* @__PURE__ */ t("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ t("div", { className: "p-2 rounded-lg bg-amber-500/20 text-amber-400 shrink-0", children: /* @__PURE__ */ t(ye, { className: "h-4 w-4" }) }),
            /* @__PURE__ */ t("div", { children: [
              /* @__PURE__ */ t("div", { className: "text-sm font-semibold text-amber-300 flex items-center gap-2", children: [
                /* @__PURE__ */ t("span", { children: [
                  "Unmanaged Controller Detected: ",
                  l.title
                ] }),
                /* @__PURE__ */ t("span", { className: "font-mono text-xs px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-200", children: l.brand.toUpperCase() })
              ] }),
              /* @__PURE__ */ t("div", { className: "text-xs text-amber-200/80 mt-0.5", children: [
                "Host: ",
                /* @__PURE__ */ t("span", { className: "font-mono text-amber-100", children: l.host }),
                " • MAC:",
                " ",
                /* @__PURE__ */ t("span", { className: "font-mono text-amber-100", children: l.mac }),
                ". Ready for LinkerLabs supervisor adoption."
              ] })
            ] })
          ] }),
          /* @__PURE__ */ t(
            D,
            {
              size: "sm",
              disabled: c || d,
              onClick: () => i(l),
              className: "text-xs bg-amber-600 hover:bg-amber-500 text-white shrink-0 font-medium flex items-center gap-1.5 self-start sm:self-center",
              children: [
                c ? /* @__PURE__ */ t(le, { className: "h-3.5 w-3.5 animate-spin" }) : d ? /* @__PURE__ */ t(Ne, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
                /* @__PURE__ */ t("span", { children: d ? "Adopted" : c ? "Adopting..." : "Adopt into LinkerLabs" })
              ]
            }
          )
        ]
      },
      l.entry_id
    );
  }) });
}, yt = Oe({}), wt = ({ open: e, onOpenChange: r, children: a }) => /* @__PURE__ */ t(yt.Provider, { value: { open: e, onOpenChange: r }, children: a }), jr = q(({ className: e, ...r }, a) => {
  const { onOpenChange: n } = J(yt);
  return /* @__PURE__ */ t(
    "div",
    {
      ref: a,
      onClick: () => n?.(!1),
      className: U(
        "fixed inset-0 z-50 bg-black/80 backdrop-blur-xs transition-opacity animate-in fade-in duration-150",
        e
      ),
      ...r
    }
  );
});
jr.displayName = "DialogOverlay";
const Ie = q(({ className: e, children: r, ...a }, n) => {
  const { open: o, onOpenChange: s } = J(yt), i = $a();
  if (G(() => {
    if (!o) return;
    const c = (d) => {
      d.key === "Escape" && s?.(!1);
    };
    return window.addEventListener("keydown", c), () => window.removeEventListener("keydown", c);
  }, [o, s]), !o) return null;
  const l = /* @__PURE__ */ t("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4", children: [
    /* @__PURE__ */ t(jr, {}),
    /* @__PURE__ */ t(
      "div",
      {
        ref: n,
        role: "dialog",
        "aria-modal": "true",
        className: U(
          "relative z-50 grid w-full max-w-lg gap-4 border border-slate-800 bg-slate-900 p-6 shadow-2xl rounded-xl animate-in zoom-in-95 fade-in duration-150",
          e
        ),
        ...a,
        children: [
          r,
          /* @__PURE__ */ t(
            "button",
            {
              onClick: () => s?.(!1),
              className: "absolute right-4 top-4 rounded-sm text-slate-400 hover:text-white transition-opacity focus:outline-none",
              children: [
                /* @__PURE__ */ t(Ar, { className: "h-4 w-4" }),
                /* @__PURE__ */ t("span", { className: "sr-only", children: "Close" })
              ]
            }
          )
        ]
      }
    )
  ] });
  return i ? mr(l, i) : l;
});
Ie.displayName = "DialogContent";
const qe = ({
  className: e,
  ...r
}) => /* @__PURE__ */ t(
  "div",
  {
    className: U(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      e
    ),
    ...r
  }
);
qe.displayName = "DialogHeader";
const Nt = ({
  className: e,
  ...r
}) => /* @__PURE__ */ t(
  "div",
  {
    className: U(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      e
    ),
    ...r
  }
);
Nt.displayName = "DialogFooter";
const We = q(({ className: e, ...r }, a) => /* @__PURE__ */ t(
  "h2",
  {
    ref: a,
    className: U(
      "text-lg font-semibold leading-none tracking-tight text-foreground",
      e
    ),
    ...r
  }
));
We.displayName = "DialogTitle";
const Ge = q(({ className: e, ...r }, a) => /* @__PURE__ */ t(
  "p",
  {
    ref: a,
    className: U("text-sm text-muted-foreground", e),
    ...r
  }
));
Ge.displayName = "DialogDescription";
const It = ({
  open: e,
  onClose: r,
  title: a,
  description: n,
  icon: o,
  iconContainerClass: s = "bg-amber-500/10 text-amber-400 border border-amber-500/20",
  confirmLabel: i,
  confirmingLabel: l,
  confirmedLabel: c,
  confirmButtonClass: d = "bg-amber-600 hover:bg-amber-500 text-white",
  onConfirm: p
}) => {
  const [h, f] = j(!1), [m, g] = j(!1), _ = () => {
    h || (g(!1), r());
  }, u = async () => {
    f(!0);
    try {
      await p(), g(!0), setTimeout(() => {
        _();
      }, 1200);
    } finally {
      f(!1);
    }
  };
  return /* @__PURE__ */ t(wt, { open: e, onOpenChange: _, children: /* @__PURE__ */ t(Ie, { className: "max-w-md bg-ha-card border border-ha-border text-ha-text rounded-xl shadow-2xl", children: [
    /* @__PURE__ */ t(qe, { children: [
      /* @__PURE__ */ t(
        "div",
        {
          className: `h-10 w-10 rounded-xl flex items-center justify-center mb-2 ${s}`,
          children: o
        }
      ),
      /* @__PURE__ */ t(We, { className: "text-base font-semibold text-ha-text", children: a }),
      /* @__PURE__ */ t(Ge, { className: "text-xs text-ha-muted pt-1 leading-relaxed", children: n })
    ] }),
    /* @__PURE__ */ t(Nt, { className: "mt-4 gap-2", children: [
      /* @__PURE__ */ t(
        D,
        {
          variant: "outline",
          size: "sm",
          disabled: h,
          onClick: _,
          className: "text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ t(
        D,
        {
          size: "sm",
          disabled: h || m,
          onClick: u,
          className: `text-xs font-medium flex items-center gap-1.5 transition-colors ${d}`,
          children: [
            h ? /* @__PURE__ */ t(le, { className: "h-3.5 w-3.5 animate-spin" }) : m ? /* @__PURE__ */ t(Ne, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
            /* @__PURE__ */ t("span", { children: m ? c : h ? l : i })
          ]
        }
      )
    ] })
  ] }) });
};
var bo = { "": ["<em>", "</em>"], _: ["<strong>", "</strong>"], "*": ["<strong>", "</strong>"], "~": ["<s>", "</s>"], "\n": ["<br />"], " ": ["<br />"], "-": ["<hr />"] };
function qt(e) {
  return e.replace(RegExp("^" + (e.match(/^(\t| )+/) || "")[0], "gm"), "");
}
function _e(e) {
  return (e + "").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function st(e, r) {
  var a, n, o, s, i, l = /((?:^|\n+)(?:\n---+|\* \*(?: \*)+)\n)|(?:^``` *(\w*)\n([\s\S]*?)\n```$)|((?:(?:^|\n+)(?:\t|  {2,}).+)+\n*)|((?:(?:^|\n)([>*+-]|\d+\.)\s+.*)+)|(?:!\[([^\]]*?)\]\(([^)]+?)\))|(\[)|(\](?:\(([^)]+?)\))?)|(?:(?:^|\n+)([^\s].*)\n(-{3,}|={3,})(?:\n+|$))|(?:(?:^|\n+)(#{1,6})\s*(.+)(?:\n+|$))|(?:`([^`].*?)`)|(  \n\n*|\n{2,}|__|\*\*|[_*]|~~)/gm, c = [], d = "", p = r || {}, h = 0;
  function f(g) {
    var _ = bo[g[1] || ""], u = c[c.length - 1] == g;
    return _ ? _[1] ? (u ? c.pop() : c.push(g), _[0 | u]) : _[0] : g;
  }
  function m() {
    for (var g = ""; c.length; ) g += f(c[c.length - 1]);
    return g;
  }
  for (e = e.replace(/^\[(.+?)\]:\s*(.+)$/gm, function(g, _, u) {
    return p[_.toLowerCase()] = u, "";
  }).replace(/^\n+|\n+$/g, ""); o = l.exec(e); ) n = e.substring(h, o.index), h = l.lastIndex, a = o[0], n.match(/[^\\](\\\\)*\\$/) || ((i = o[3] || o[4]) ? a = '<pre class="code ' + (o[4] ? "poetry" : o[2].toLowerCase()) + '"><code' + (o[2] ? ' class="language-' + o[2].toLowerCase() + '"' : "") + ">" + qt(_e(i).replace(/^\n+|\n+$/g, "")) + "</code></pre>" : (i = o[6]) ? (i.match(/\./) && (o[5] = o[5].replace(/^\d+/gm, "")), s = st(qt(o[5].replace(/^\s*[>*+.-]/gm, ""))), i == ">" ? i = "blockquote" : (i = i.match(/\./) ? "ol" : "ul", s = s.replace(/^(.*)(\n|$)/gm, "<li>$1</li>")), a = "<" + i + ">" + s + "</" + i + ">") : o[8] ? a = '<img src="' + _e(o[8]) + '" alt="' + _e(o[7]) + '">' : o[10] ? (d = d.replace("<a>", '<a href="' + _e(o[11] || p[n.toLowerCase()]) + '">'), a = m() + "</a>") : o[9] ? a = "<a>" : o[12] || o[14] ? a = "<" + (i = "h" + (o[14] ? o[14].length : o[13] > "=" ? 1 : 2)) + ">" + st(o[12] || o[15], p) + "</" + i + ">" : o[16] ? a = "<code>" + _e(o[16]) + "</code>" : (o[17] || o[1]) && (a = f(o[17] || "--"))), d += n, d += a;
  return (d + e.substring(h) + m()).replace(/^\n+|\n+$/g, "");
}
const go = () => {
  const {
    activeModal: e,
    setActiveModal: r,
    restartNode: a,
    rollbackNode: n,
    getReleaseNotes: o,
    selectedBrands: s,
    selectedVersions: i
  } = V(), [l, c] = j(!1), [d, p] = j(null), h = e.node, f = e.type !== null && h !== null, m = e.targetVersion || (h ? i[h.node_id] : void 0) || h?.latest_version || h?.installed_version, g = de(() => d ? st(d) : "", [d]);
  G(() => {
    if (e.type === "changelog" && h) {
      c(!0);
      const u = e.targetVersion || i[h.node_id] || h.latest_version || h.installed_version, v = s[h.node_id] || h.brand;
      o(u, v).then((b) => {
        p(
          b || "No release notes available for this version."
        );
      }).finally(() => c(!1));
    } else
      p(null);
  }, [
    e.type,
    e.targetVersion,
    h,
    i,
    s,
    o
  ]);
  const _ = () => {
    r(null);
  };
  return !f || !h ? null : /* @__PURE__ */ t(H, { children: [
    /* @__PURE__ */ t(
      It,
      {
        open: e.type === "restart",
        onClose: _,
        icon: /* @__PURE__ */ t(Mr, { className: "h-5 w-5" }),
        iconContainerClass: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
        title: `Restart Controller (${h.mac_suffix})?`,
        description: /* @__PURE__ */ t(H, { children: [
          "This triggers a software reboot of ",
          /* @__PURE__ */ t("strong", { children: h.name }),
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
          await a(h.entry_id);
        }
      }
    ),
    /* @__PURE__ */ t(
      It,
      {
        open: e.type === "rollback",
        onClose: _,
        icon: /* @__PURE__ */ t(Ue, { className: "h-5 w-5" }),
        iconContainerClass: "bg-rose-500/10 text-rose-400 border border-rose-500/20",
        title: "Rollback Active Boot Partition?",
        description: /* @__PURE__ */ t(H, { children: [
          "The controller will immediately toggle its active partition from",
          " ",
          /* @__PURE__ */ t("span", { className: "font-mono text-sky-400 font-semibold", children: h.active_slot }),
          " ",
          "to the alternate slot",
          " ",
          /* @__PURE__ */ t("span", { className: "font-mono text-sky-400 font-semibold", children: h.active_slot === "ota_0" ? "ota_1" : "ota_0" }),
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
    e.type === "changelog" && /* @__PURE__ */ t(wt, { open: !0, onOpenChange: _, children: /* @__PURE__ */ t(Ie, { className: "max-w-xl bg-ha-card border border-ha-border text-ha-text max-h-[80vh] flex flex-col rounded-xl shadow-2xl", children: [
      /* @__PURE__ */ t(qe, { children: [
        /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ t(be, { className: "h-5 w-5 text-sky-400" }),
          /* @__PURE__ */ t(We, { className: "text-base text-ha-text font-semibold flex items-center gap-2", children: [
            /* @__PURE__ */ t("span", { children: "Firmware Changelog" }),
            m && /* @__PURE__ */ t("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-400 border border-sky-500/30 font-medium", children: m })
          ] })
        ] }),
        /* @__PURE__ */ t(Ge, { className: "text-xs text-ha-muted mt-1", children: "Official release notes and differential update summary from GitHub Releases." })
      ] }),
      /* @__PURE__ */ t("div", { className: "flex-1 overflow-y-auto my-3 p-4 rounded-lg bg-ha-bg border border-ha-border text-xs text-ha-text leading-relaxed select-text shadow-inner [&_h1]:text-sm [&_h1]:font-bold [&_h1]:text-ha-text [&_h1]:mb-2.5 [&_h2]:text-xs [&_h2]:font-bold [&_h2]:text-sky-400 [&_h2]:mt-3.5 [&_h2]:mb-1.5 [&_h3]:text-xs [&_h3]:font-semibold [&_h3]:text-ha-text [&_h3]:mt-2.5 [&_p]:mb-2 [&_p]:text-ha-muted [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-2 [&_ul]:space-y-1 [&_li]:text-ha-muted [&_li]:text-xs [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:bg-ha-card [&_code]:text-amber-300 [&_code]:font-mono [&_code]:text-[11px] [&_pre]:p-3 [&_pre]:rounded-lg [&_pre]:bg-slate-900/80 [&_pre]:border [&_pre]:border-ha-border/60 [&_pre]:overflow-x-auto [&_pre]:my-2 [&_a]:text-sky-400 [&_a]:underline [&_strong]:text-ha-text [&_strong]:font-semibold", children: l ? /* @__PURE__ */ t("div", { className: "flex items-center justify-center p-8 gap-2 text-ha-muted", children: [
        /* @__PURE__ */ t(le, { className: "h-4 w-4 animate-spin text-sky-400" }),
        /* @__PURE__ */ t("span", { children: "Loading release notes..." })
      ] }) : d ? /* @__PURE__ */ t("div", { dangerouslySetInnerHTML: { __html: g } }) : /* @__PURE__ */ t("span", { className: "text-ha-muted italic", children: "No release notes available for this version." }) }),
      /* @__PURE__ */ t(Nt, { children: /* @__PURE__ */ t(
        D,
        {
          variant: "outline",
          size: "sm",
          onClick: _,
          className: "text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text",
          children: "Close"
        }
      ) })
    ] }) })
  ] });
};
function _o(e = /* @__PURE__ */ new Date()) {
  const r = (a, n = 2) => String(a).padStart(n, "0");
  return `${r(e.getHours())}:${r(e.getMinutes())}:${r(e.getSeconds())}.${r(e.getMilliseconds(), 3)}`;
}
const xo = () => {
  const { activeModal: e, setActiveModal: r, subscribeTerminal: a, sendTerminalData: n } = V(), o = e.type === "terminal" ? e.node : null, s = e.type === "terminal" && o !== null, [i, l] = j([]), [c, d] = j("connecting"), [p, h] = j(""), [f, m] = j(!0), [g, _] = j(!1), [u, v] = j(""), [b, $] = j(!1), w = fe(null);
  G(() => {
    if (!s || !o) return;
    l([]), d("connecting"), h("");
    let x, C = !0;
    return a(
      o.entry_id,
      (N) => {
        C && l((L) => [...L.slice(-499), N]);
      },
      (N) => {
        C && l(N);
      },
      (N, L) => {
        C && (d(N), L && h(L));
      }
    ).then((N) => {
      C ? x = N : N();
    }), () => {
      C = !1, x && x();
    };
  }, [s, o, a]), G(() => {
    f && w.current && (w.current.scrollTop = w.current.scrollHeight);
  }, [i, f]);
  const B = () => {
    if (!w.current) return;
    const { scrollTop: x, scrollHeight: C, clientHeight: N } = w.current, L = C - x - N < 40;
    L !== f && m(L);
  }, M = () => {
    r(null);
  }, T = () => {
    if (i.length === 0) return;
    const x = i.map((C) => `[${C.timestamp}] ${C.text}`).join(`
`);
    navigator.clipboard.writeText(x), _(!0), setTimeout(() => _(!1), 2e3);
  }, P = () => {
    l([]);
  }, O = ht(
    async (x) => {
      const C = (x ?? u).trim();
      if (!(!C || !o || b)) {
        $(!0);
        try {
          const N = _o();
          l((L) => [
            ...L.slice(-499),
            { timestamp: N, text: `> ${C}`, level: "tx" }
          ]), await n(o.entry_id, C), x || v("");
        } finally {
          $(!1);
        }
      }
    },
    [u, o, b, n]
  );
  return !s || !o ? null : /* @__PURE__ */ t(wt, { open: !0, onOpenChange: M, children: /* @__PURE__ */ t(Ie, { className: "max-w-4xl max-h-[92vh] flex flex-col p-4 sm:p-6 bg-slate-950 border border-slate-800 text-slate-100 rounded-xl shadow-2xl", children: [
    /* @__PURE__ */ t(qe, { className: "border-b border-slate-800 pb-3", children: /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ t("div", { className: "h-9 w-9 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center", children: /* @__PURE__ */ t(ot, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ t(We, { className: "text-base text-white font-semibold flex items-center gap-2", children: [
            /* @__PURE__ */ t("span", { children: "Diagnostic Stream" }),
            /* @__PURE__ */ t("span", { className: "font-mono text-xs font-normal text-slate-400", children: [
              "(",
              o.name || "OpenHVAC",
              " • ",
              o.host,
              ":8888)"
            ] })
          ] }),
          /* @__PURE__ */ t(Ge, { className: "text-xs text-slate-400 mt-0.5", children: "On-demand raw diagnostic TCP stream and RS-485/UART bus monitor" })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2 pr-6", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono border border-slate-800 bg-slate-900", children: [
          c === "connected" && /* @__PURE__ */ t(H, { children: [
            /* @__PURE__ */ t("span", { className: "relative flex h-2 w-2", children: [
              /* @__PURE__ */ t("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }),
              /* @__PURE__ */ t("span", { className: "relative inline-flex rounded-full h-2 w-2 bg-emerald-500" })
            ] }),
            /* @__PURE__ */ t("span", { className: "text-emerald-400", children: "Online (8888)" })
          ] }),
          (c === "connecting" || c === "reconnecting") && /* @__PURE__ */ t(H, { children: [
            /* @__PURE__ */ t(le, { className: "h-3 w-3 animate-spin text-amber-400" }),
            /* @__PURE__ */ t("span", { className: "text-amber-400 capitalize", children: [
              c,
              "..."
            ] })
          ] }),
          c === "disconnected" && /* @__PURE__ */ t(H, { children: [
            /* @__PURE__ */ t(Ut, { className: "h-2 w-2 text-slate-500" }),
            /* @__PURE__ */ t("span", { className: "text-slate-400", children: "Disconnected" })
          ] }),
          c === "error" && /* @__PURE__ */ t(H, { children: [
            /* @__PURE__ */ t(Ut, { className: "h-2 w-2 text-rose-500" }),
            /* @__PURE__ */ t("span", { className: "text-rose-400", title: p, children: "Error" })
          ] })
        ] }),
        /* @__PURE__ */ t(
          D,
          {
            variant: "outline",
            size: "sm",
            onClick: T,
            disabled: i.length === 0,
            className: "h-8 px-2.5 text-xs border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800 flex items-center gap-1.5",
            title: "Copy console logs to clipboard",
            children: g ? /* @__PURE__ */ t(H, { children: [
              /* @__PURE__ */ t(Ne, { className: "h-3.5 w-3.5 text-emerald-400" }),
              /* @__PURE__ */ t("span", { className: "text-emerald-400", children: "Copied" })
            ] }) : /* @__PURE__ */ t(H, { children: [
              /* @__PURE__ */ t(Sr, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ t("span", { children: "Copy" })
            ] })
          }
        ),
        /* @__PURE__ */ t(
          D,
          {
            variant: "outline",
            size: "sm",
            onClick: P,
            disabled: i.length === 0,
            className: "h-8 px-2.5 text-xs border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800 flex items-center gap-1.5",
            title: "Clear terminal buffer",
            children: [
              /* @__PURE__ */ t(On, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ t("span", { children: "Clear" })
            ]
          }
        ),
        /* @__PURE__ */ t(
          D,
          {
            variant: "outline",
            size: "sm",
            onClick: () => m((x) => !x),
            className: `h-8 px-2.5 text-xs border-slate-800 flex items-center gap-1.5 ${f ? "bg-slate-800 text-sky-400 border-sky-500/30" : "bg-slate-900 text-slate-400 hover:bg-slate-800"}`,
            title: "Toggle sticky auto-scroll",
            children: [
              /* @__PURE__ */ t(Ya, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ t("span", { children: f ? "Follow ON" : "Follow OFF" })
            ]
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ t(
      "div",
      {
        ref: w,
        onScroll: B,
        className: "my-3 flex-1 overflow-y-auto max-h-[58vh] min-h-[360px] bg-[#070a10] border border-slate-800/80 rounded-lg p-3 font-mono text-xs leading-relaxed select-text shadow-inner",
        children: i.length === 0 ? /* @__PURE__ */ t("div", { className: "h-full flex flex-col items-center justify-center text-slate-500 py-16", children: c === "connecting" ? /* @__PURE__ */ t(H, { children: [
          /* @__PURE__ */ t(le, { className: "h-6 w-6 animate-spin text-amber-400 mb-2" }),
          /* @__PURE__ */ t("p", { children: [
            "Connecting to ",
            o.host,
            ":8888..."
          ] }),
          /* @__PURE__ */ t("p", { className: "text-[11px] text-slate-600 mt-1", children: "Opening raw TCP diagnostic stream socket on demand" })
        ] }) : /* @__PURE__ */ t(H, { children: [
          /* @__PURE__ */ t(ot, { className: "h-8 w-8 text-slate-600 mb-2" }),
          /* @__PURE__ */ t("p", { children: "Stream connected. Awaiting HVAC frames or telemetry..." })
        ] }) }) : /* @__PURE__ */ t("div", { className: "space-y-0.5", children: i.map((x, C) => {
          let N = "text-slate-300";
          return x.level === "rx" ? N = "text-emerald-400" : x.level === "tx" ? N = "text-cyan-400" : x.level === "error" ? N = "text-rose-400 font-semibold" : x.level === "warn" ? N = "text-amber-400" : x.level === "system" && (N = "text-purple-400"), /* @__PURE__ */ t(
            "div",
            {
              className: "flex items-start gap-2 py-0.5 hover:bg-slate-900/50 rounded px-1",
              children: [
                /* @__PURE__ */ t("span", { className: "text-slate-600 select-none shrink-0 font-mono text-[11px]", children: x.timestamp }),
                /* @__PURE__ */ t("span", { className: `break-all ${N}`, children: x.text })
              ]
            },
            C
          );
        }) })
      }
    ),
    /* @__PURE__ */ t("div", { className: "pt-2 border-t border-slate-800 space-y-2", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2 text-xs", children: [
        /* @__PURE__ */ t("span", { className: "text-slate-500 select-none", children: "Quick commands:" }),
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => O("status"),
            className: "px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 font-mono text-[11px] transition-colors",
            children: "status"
          }
        ),
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => O("reboot"),
            className: "px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 font-mono text-[11px] transition-colors",
            children: "reboot"
          }
        ),
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => O("info"),
            className: "px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 font-mono text-[11px] transition-colors",
            children: "info"
          }
        )
      ] }),
      /* @__PURE__ */ t(
        "form",
        {
          onSubmit: (x) => {
            x.preventDefault(), O();
          },
          className: "flex items-center gap-2",
          children: [
            /* @__PURE__ */ t("div", { className: "relative flex-1", children: [
              /* @__PURE__ */ t("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 font-mono text-sm select-none", children: ">" }),
              /* @__PURE__ */ t(
                "input",
                {
                  type: "text",
                  value: u,
                  onChange: (x) => v(x.target.value),
                  placeholder: "Type command or packet bytes (e.g. status) and press Enter...",
                  disabled: c !== "connected" || b,
                  className: "w-full pl-7 pr-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 disabled:opacity-50"
                }
              )
            ] }),
            /* @__PURE__ */ t(
              D,
              {
                type: "submit",
                size: "sm",
                disabled: c !== "connected" || !u.trim() || b,
                className: "h-9 px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium rounded-lg flex items-center gap-1.5",
                children: [
                  b ? /* @__PURE__ */ t(le, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ t(jn, { className: "h-3.5 w-3.5" }),
                  /* @__PURE__ */ t("span", { children: "Send" })
                ]
              }
            )
          ]
        }
      )
    ] })
  ] }) });
}, vo = () => {
  const {
    hass: e,
    fleetNodes: r,
    unmanagedCandidates: a,
    isRefreshing: n,
    expandedNodes: o,
    searchQuery: s,
    filterStatus: i,
    selectedBrands: l,
    selectedVersions: c,
    submitting: d,
    errors: p,
    setSearchQuery: h,
    setFilterStatus: f,
    expandAll: m,
    collapseAll: g,
    subscribeFleet: _,
    refreshFleet: u,
    probeNode: v,
    toggleAccordion: b,
    setSelectedBrand: $,
    setSelectedVersion: w,
    flashNode: B,
    batchFlash: M
  } = V(), T = fe(null);
  G(() => {
    let S;
    return _().then((z) => {
      S = z;
    }), v(), () => {
      S && S();
    };
  }, [_, v]), G(() => {
    const S = T.current;
    if (!S) return;
    let z = S.querySelector("ha-menu-button");
    z || (z = document.createElement("ha-menu-button"), S.appendChild(z)), e && (z.hass = e);
  }, [e]);
  const P = de(() => {
    const S = s.toLowerCase().trim();
    return r.filter((z) => {
      if (i === "online" && z.is_online === !1 || i === "offline" && z.is_online !== !1 || i === "outdated" && (!z.latest_version || z.latest_version === z.installed_version))
        return !1;
      if (S) {
        const F = (z.name || "").toLowerCase().includes(S), Z = (z.area || "").toLowerCase().includes(S), X = (z.host || "").toLowerCase().includes(S), ee = (z.mac || "").toLowerCase().includes(S), ge = (z.brand || "").toLowerCase().includes(S), Ke = (z.mac_suffix || "").toLowerCase().includes(S);
        return F || Z || X || ee || ge || Ke;
      }
      return !0;
    });
  }, [r, s, i]), O = r.length, x = r.filter((S) => S.is_online !== !1).length, C = O - x, N = r.filter(
    (S) => S.latest_version && S.latest_version !== S.installed_version
  ).length, L = r.length > 0 && o.size === r.length;
  return /* @__PURE__ */ t("div", { className: "h-full w-full flex flex-col bg-ha-bg text-ha-text font-sans selection:bg-sky-500/30 overflow-hidden", children: [
    /* @__PURE__ */ t(go, {}),
    /* @__PURE__ */ t(xo, {}),
    /* @__PURE__ */ t("header", { className: "shrink-0 flex items-center justify-between border-b border-ha-border bg-ha-card px-4 sm:px-6 lg:px-8 py-3.5 shadow-sm z-10", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-3.5", children: [
        /* @__PURE__ */ t(
          "div",
          {
            ref: T,
            className: "flex items-center md:hidden"
          }
        ),
        /* @__PURE__ */ t("div", { className: "h-10 w-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0", children: /* @__PURE__ */ t(ce, { className: "h-6 w-6" }) }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ t("h1", { className: "text-lg sm:text-xl font-bold text-ha-text tracking-tight", children: "LinkerLabs Firmware Supervisory" }),
          /* @__PURE__ */ t("p", { className: "text-sm text-ha-muted hidden sm:block", children: "OpenHVAC controller fleet & differential firmware manager" })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5", children: [
        N > 0 && /* @__PURE__ */ t(
          D,
          {
            size: "sm",
            onClick: () => M(),
            className: "hidden md:flex text-sm bg-amber-600 hover:bg-amber-500 text-white font-medium items-center gap-2 h-9 px-3.5",
            children: [
              /* @__PURE__ */ t(_t, { className: "h-4 w-4" }),
              /* @__PURE__ */ t("span", { children: [
                "Update All (",
                N,
                ")"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ t(
          D,
          {
            variant: "outline",
            size: "sm",
            disabled: n,
            onClick: () => u(),
            className: "flex items-center gap-2 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 h-9 px-3.5",
            children: [
              /* @__PURE__ */ t(
                $r,
                {
                  className: `h-4 w-4 text-sky-400 ${n ? "animate-spin" : ""}`
                }
              ),
              /* @__PURE__ */ t("span", { className: "hidden sm:inline", children: n ? "Checking Fleet..." : "Refresh" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ t("main", { className: "flex-1 w-full overflow-y-auto overflow-x-hidden p-4 sm:p-6 lg:p-8 space-y-5 pb-32", children: [
      /* @__PURE__ */ t(ho, {}),
      /* @__PURE__ */ t(fo, { candidates: a }),
      /* @__PURE__ */ t("div", { className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-ha-card p-3.5 rounded-xl border border-ha-border", children: [
        /* @__PURE__ */ t("div", { className: "relative flex-1 min-w-[220px]", children: [
          /* @__PURE__ */ t(zn, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ha-muted" }),
          /* @__PURE__ */ t(
            "input",
            {
              type: "text",
              value: s,
              onChange: (S) => h(S.target.value),
              placeholder: "Search controllers...",
              className: "w-full pl-10 pr-3.5 py-2 text-sm bg-ha-bg border border-ha-border rounded-lg text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-sky-500/50"
            }
          )
        ] }),
        /* @__PURE__ */ t("div", { className: "flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 select-none", children: [
          /* @__PURE__ */ t(
            Se,
            {
              id: "all",
              label: "All",
              count: O,
              active: i === "all",
              onClick: f
            }
          ),
          /* @__PURE__ */ t(
            Se,
            {
              id: "outdated",
              label: "Updates",
              count: N,
              active: i === "outdated",
              onClick: f
            }
          ),
          /* @__PURE__ */ t(
            Se,
            {
              id: "online",
              label: "Online",
              count: x,
              active: i === "online",
              onClick: f
            }
          ),
          /* @__PURE__ */ t(
            Se,
            {
              id: "offline",
              label: "Offline",
              count: C,
              active: i === "offline",
              onClick: f
            }
          ),
          /* @__PURE__ */ t("div", { className: "h-5 w-px bg-ha-border mx-1 shrink-0" }),
          /* @__PURE__ */ t(
            D,
            {
              variant: "outline",
              size: "sm",
              onClick: L ? g : m,
              className: "h-8 px-2.5 text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-white shrink-0 flex items-center gap-1.5",
              children: L ? /* @__PURE__ */ t(H, { children: [
                /* @__PURE__ */ t(on, { className: "h-4 w-4" }),
                /* @__PURE__ */ t("span", { className: "hidden md:inline", children: "Collapse" })
              ] }) : /* @__PURE__ */ t(H, { children: [
                /* @__PURE__ */ t(bt, { className: "h-4 w-4" }),
                /* @__PURE__ */ t("span", { className: "hidden md:inline", children: "Expand" })
              ] })
            }
          )
        ] })
      ] }),
      P.length === 0 ? /* @__PURE__ */ t("div", { className: "text-center py-16 border border-dashed border-ha-border rounded-xl bg-ha-card/40 p-8", children: [
        /* @__PURE__ */ t(ce, { className: "h-10 w-10 text-ha-muted mx-auto mb-3 opacity-50" }),
        /* @__PURE__ */ t("p", { className: "text-base font-medium text-ha-text", children: "No matching OpenHVAC controllers found" }),
        /* @__PURE__ */ t("p", { className: "text-sm text-ha-muted mt-1", children: "Try adjusting your search query or filter status." })
      ] }) : /* @__PURE__ */ t("div", { className: "space-y-4", children: P.map((S) => /* @__PURE__ */ t(
        uo,
        {
          node: S,
          isExpanded: o.has(S.node_id),
          selectedBrand: l[S.node_id] || S.brand,
          selectedVersion: c[S.node_id] || S.latest_version || S.installed_version,
          isSubmitting: !!d[S.node_id],
          errorMessage: p[S.node_id],
          onToggle: b,
          onBrandChange: $,
          onVersionChange: w,
          onFlash: B
        },
        S.node_id
      )) })
    ] })
  ] });
}, Vr = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}.\\!container{width:100%!important}.container{width:100%}@media(min-width:640px){.\\!container{max-width:640px!important}.container{max-width:640px}}@media(min-width:768px){.\\!container{max-width:768px!important}.container{max-width:768px}}@media(min-width:1024px){.\\!container{max-width:1024px!important}.container{max-width:1024px}}@media(min-width:1280px){.\\!container{max-width:1280px!important}.container{max-width:1280px}}@media(min-width:1536px){.\\!container{max-width:1536px!important}.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.inset-0{inset:0}.left-0{left:0}.left-3{left:.75rem}.left-3\\.5{left:.875rem}.right-2\\.5{right:.625rem}.right-4{right:1rem}.top-1\\/2{top:50%}.top-4{top:1rem}.top-full{top:100%}.z-10{z-index:10}.z-50{z-index:50}.m-0{margin:0}.m-2{margin:.5rem}.-mx-1{margin-left:-.25rem;margin-right:-.25rem}.mx-1{margin-left:.25rem;margin-right:.25rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-3{margin-top:.75rem;margin-bottom:.75rem}.mb-0\\.5{margin-bottom:.125rem}.mb-1\\.5{margin-bottom:.375rem}.mb-2{margin-bottom:.5rem}.mb-2\\.5{margin-bottom:.625rem}.mb-3{margin-bottom:.75rem}.mb-4{margin-bottom:1rem}.mb-6{margin-bottom:1.5rem}.ml-1\\.5{margin-left:.375rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.mr-1{margin-right:.25rem}.mr-1\\.5{margin-right:.375rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-1\\.5{margin-top:.375rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.block{display:block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.h-10{height:2.5rem}.h-11{height:2.75rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-7{height:1.75rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-full{height:100%}.h-px{height:1px}.max-h-64{max-height:16rem}.max-h-\\[58vh\\]{max-height:58vh}.max-h-\\[80vh\\]{max-height:80vh}.max-h-\\[92vh\\]{max-height:92vh}.min-h-\\[360px\\]{min-height:360px}.min-h-full{min-height:100%}.min-h-screen{min-height:100vh}.w-10{width:2.5rem}.w-11{width:2.75rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-5{width:1.25rem}.w-6{width:1.5rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-full{width:100%}.w-px{width:1px}.min-w-0{min-width:0px}.min-w-\\[220px\\]{min-width:220px}.min-w-\\[8rem\\]{min-width:8rem}.max-w-4xl{max-width:56rem}.max-w-\\[120px\\]{max-width:120px}.max-w-\\[130px\\]{max-width:130px}.max-w-\\[140px\\]{max-width:140px}.max-w-\\[150px\\]{max-width:150px}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-xl{max-width:36rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-not-allowed{cursor:not-allowed}.cursor-pointer{cursor:pointer}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-text{-webkit-user-select:text;-moz-user-select:text;user-select:text}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.items-baseline{align-items:baseline}.items-stretch{align-items:stretch}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-3\\.5{gap:.875rem}.gap-4{gap:1rem}.space-y-0\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.125rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.125rem * var(--tw-space-y-reverse))}.space-y-1>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.25rem * var(--tw-space-y-reverse))}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-2\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.625rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.625rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-3\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.875rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.875rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.self-start{align-self:flex-start}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overflow-x-hidden{overflow-x:hidden}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre-wrap{white-space:pre-wrap}.break-all{word-break:break-all}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:1rem}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-sm{border-radius:calc(var(--radius) - 4px)}.rounded-xl{border-radius:.75rem}.rounded-t-xl{border-top-left-radius:.75rem;border-top-right-radius:.75rem}.border{border-width:1px}.border-b{border-bottom-width:1px}.border-b-2{border-bottom-width:2px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-amber-500\\/20{border-color:#f59e0b33}.border-amber-500\\/30{border-color:#f59e0b4d}.border-amber-500\\/40{border-color:#f59e0b66}.border-amber-500\\/50{border-color:#f59e0b80}.border-border{border-color:hsl(var(--border))}.border-cyan-500\\/30{border-color:#06b6d44d}.border-emerald-500\\/20{border-color:#10b98133}.border-emerald-500\\/30{border-color:#10b9814d}.border-emerald-500\\/40{border-color:#10b98166}.border-fuchsia-500\\/25{border-color:#d946ef40}.border-fuchsia-500\\/30{border-color:#d946ef4d}.border-ha-border{border-color:var(--ha-card-border)}.border-indigo-500\\/30{border-color:#6366f14d}.border-purple-500\\/20{border-color:#a855f733}.border-rose-500\\/20{border-color:#f43f5e33}.border-rose-500\\/30{border-color:#f43f5e4d}.border-rose-900\\/50{border-color:#88133780}.border-sky-500\\/25{border-color:#0ea5e940}.border-sky-500\\/30{border-color:#0ea5e94d}.border-sky-500\\/40{border-color:#0ea5e966}.border-slate-600\\/40{border-color:#47556966}.border-slate-700{--tw-border-opacity: 1;border-color:rgb(51 65 85 / var(--tw-border-opacity, 1))}.border-slate-700\\/50{border-color:#33415580}.border-slate-700\\/60{border-color:#33415599}.border-slate-800{--tw-border-opacity: 1;border-color:rgb(30 41 59 / var(--tw-border-opacity, 1))}.border-slate-800\\/80{border-color:#1e293bcc}.border-transparent{border-color:transparent}.border-violet-500\\/30{border-color:#8b5cf64d}.bg-\\[\\#070a10\\]{--tw-bg-opacity: 1;background-color:rgb(7 10 16 / var(--tw-bg-opacity, 1))}.bg-amber-400{--tw-bg-opacity: 1;background-color:rgb(251 191 36 / var(--tw-bg-opacity, 1))}.bg-amber-500\\/10{background-color:#f59e0b1a}.bg-amber-500\\/15{background-color:#f59e0b26}.bg-amber-500\\/20{background-color:#f59e0b33}.bg-amber-500\\/\\[0\\.03\\]{background-color:#f59e0b08}.bg-amber-600{--tw-bg-opacity: 1;background-color:rgb(217 119 6 / var(--tw-bg-opacity, 1))}.bg-black\\/80{background-color:#000c}.bg-card{background-color:hsl(var(--card))}.bg-cyan-500\\/10{background-color:#06b6d41a}.bg-destructive{background-color:hsl(var(--destructive))}.bg-emerald-400{--tw-bg-opacity: 1;background-color:rgb(52 211 153 / var(--tw-bg-opacity, 1))}.bg-emerald-500{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.bg-emerald-500\\/10{background-color:#10b9811a}.bg-emerald-500\\/15{background-color:#10b98126}.bg-emerald-500\\/20{background-color:#10b98133}.bg-emerald-600{--tw-bg-opacity: 1;background-color:rgb(5 150 105 / var(--tw-bg-opacity, 1))}.bg-fuchsia-500\\/10{background-color:#d946ef1a}.bg-fuchsia-500\\/15{background-color:#d946ef26}.bg-ha-bg{background-color:var(--ha-bg)}.bg-ha-border{background-color:var(--ha-card-border)}.bg-ha-card{background-color:var(--ha-card)}.bg-indigo-500\\/10{background-color:#6366f11a}.bg-primary{background-color:hsl(var(--primary))}.bg-purple-500\\/10{background-color:#a855f71a}.bg-rose-500{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.bg-rose-500\\/10{background-color:#f43f5e1a}.bg-rose-500\\/20{background-color:#f43f5e33}.bg-rose-600{--tw-bg-opacity: 1;background-color:rgb(225 29 72 / var(--tw-bg-opacity, 1))}.bg-rose-600\\/20{background-color:#e11d4833}.bg-rose-950\\/40{background-color:#4c051966}.bg-rose-950\\/60{background-color:#4c051999}.bg-secondary{background-color:hsl(var(--secondary))}.bg-sky-400{--tw-bg-opacity: 1;background-color:rgb(56 189 248 / var(--tw-bg-opacity, 1))}.bg-sky-500{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.bg-sky-500\\/10{background-color:#0ea5e91a}.bg-sky-500\\/15{background-color:#0ea5e926}.bg-sky-500\\/20{background-color:#0ea5e933}.bg-sky-600{--tw-bg-opacity: 1;background-color:rgb(2 132 199 / var(--tw-bg-opacity, 1))}.bg-slate-500{--tw-bg-opacity: 1;background-color:rgb(100 116 139 / var(--tw-bg-opacity, 1))}.bg-slate-700\\/40{background-color:#33415566}.bg-slate-800{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.bg-slate-800\\/80{background-color:#1e293bcc}.bg-slate-900{--tw-bg-opacity: 1;background-color:rgb(15 23 42 / var(--tw-bg-opacity, 1))}.bg-slate-900\\/90{background-color:#0f172ae6}.bg-slate-950{--tw-bg-opacity: 1;background-color:rgb(2 6 23 / var(--tw-bg-opacity, 1))}.bg-slate-950\\/95{background-color:#020617f2}.bg-transparent{background-color:transparent}.bg-violet-500\\/10{background-color:#8b5cf61a}.bg-white\\/20{background-color:#fff3}.bg-gradient-to-br{background-image:linear-gradient(to bottom right,var(--tw-gradient-stops))}.bg-gradient-to-r{background-image:linear-gradient(to right,var(--tw-gradient-stops))}.from-amber-500\\/10{--tw-gradient-from: rgb(245 158 11 / .1) var(--tw-gradient-from-position);--tw-gradient-to: rgb(245 158 11 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.from-amber-600{--tw-gradient-from: #d97706 var(--tw-gradient-from-position);--tw-gradient-to: rgb(217 119 6 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.from-fuchsia-700{--tw-gradient-from: #a21caf var(--tw-gradient-from-position);--tw-gradient-to: rgb(162 28 175 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.from-sky-500{--tw-gradient-from: #0ea5e9 var(--tw-gradient-from-position);--tw-gradient-to: rgb(14 165 233 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.via-ha-card{--tw-gradient-to: rgb(255 255 255 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--ha-card) var(--tw-gradient-via-position), var(--tw-gradient-to)}.to-amber-500{--tw-gradient-to: #f59e0b var(--tw-gradient-to-position)}.to-blue-600{--tw-gradient-to: #2563eb var(--tw-gradient-to-position)}.to-ha-card{--tw-gradient-to: var(--ha-card) var(--tw-gradient-to-position)}.to-sky-600{--tw-gradient-to: #0284c7 var(--tw-gradient-to-position)}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1{padding:.25rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-2\\.5{padding:.625rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-6{padding:1.5rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-8{padding-left:2rem;padding-right:2rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-16{padding-top:4rem;padding-bottom:4rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-3\\.5{padding-top:.875rem;padding-bottom:.875rem}.pb-1{padding-bottom:.25rem}.pb-1\\.5{padding-bottom:.375rem}.pb-3{padding-bottom:.75rem}.pb-32{padding-bottom:8rem}.pl-10{padding-left:2.5rem}.pl-3{padding-left:.75rem}.pl-7{padding-left:1.75rem}.pr-3{padding-right:.75rem}.pr-3\\.5{padding-right:.875rem}.pr-6{padding-right:1.5rem}.pr-8{padding-right:2rem}.pt-0{padding-top:0}.pt-0\\.5{padding-top:.125rem}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.text-left{text-align:left}.text-center{text-align:center}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.font-sans{font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-base{font-size:1rem;line-height:1.5rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xs{font-size:.75rem;line-height:1rem}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.capitalize{text-transform:capitalize}.italic{font-style:italic}.leading-none{line-height:1}.leading-relaxed{line-height:1.625}.tracking-tight{letter-spacing:-.025em}.tracking-wide{letter-spacing:.025em}.tracking-wider{letter-spacing:.05em}.tracking-widest{letter-spacing:.1em}.text-amber-100{--tw-text-opacity: 1;color:rgb(254 243 199 / var(--tw-text-opacity, 1))}.text-amber-200{--tw-text-opacity: 1;color:rgb(253 230 138 / var(--tw-text-opacity, 1))}.text-amber-200\\/80{color:#fde68acc}.text-amber-300{--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.text-amber-400{--tw-text-opacity: 1;color:rgb(251 191 36 / var(--tw-text-opacity, 1))}.text-card-foreground{color:hsl(var(--card-foreground))}.text-cyan-400{--tw-text-opacity: 1;color:rgb(34 211 238 / var(--tw-text-opacity, 1))}.text-destructive-foreground{color:hsl(var(--destructive-foreground))}.text-emerald-300{--tw-text-opacity: 1;color:rgb(110 231 183 / var(--tw-text-opacity, 1))}.text-emerald-400{--tw-text-opacity: 1;color:rgb(52 211 153 / var(--tw-text-opacity, 1))}.text-emerald-400\\/90{color:#34d399e6}.text-foreground{color:hsl(var(--foreground))}.text-fuchsia-300{--tw-text-opacity: 1;color:rgb(240 171 252 / var(--tw-text-opacity, 1))}.text-fuchsia-400{--tw-text-opacity: 1;color:rgb(232 121 249 / var(--tw-text-opacity, 1))}.text-fuchsia-400\\/80{color:#e879f9cc}.text-ha-muted{color:var(--ha-text-secondary)}.text-ha-text{color:var(--ha-text-primary)}.text-indigo-300{--tw-text-opacity: 1;color:rgb(165 180 252 / var(--tw-text-opacity, 1))}.text-muted-foreground{color:hsl(var(--muted-foreground))}.text-primary{color:hsl(var(--primary))}.text-primary-foreground{color:hsl(var(--primary-foreground))}.text-purple-300{--tw-text-opacity: 1;color:rgb(216 180 254 / var(--tw-text-opacity, 1))}.text-purple-400{--tw-text-opacity: 1;color:rgb(192 132 252 / var(--tw-text-opacity, 1))}.text-rose-200{--tw-text-opacity: 1;color:rgb(254 205 211 / var(--tw-text-opacity, 1))}.text-rose-300{--tw-text-opacity: 1;color:rgb(253 164 175 / var(--tw-text-opacity, 1))}.text-rose-300\\/80{color:#fda4afcc}.text-rose-400{--tw-text-opacity: 1;color:rgb(251 113 133 / var(--tw-text-opacity, 1))}.text-rose-400\\/60{color:#fb718599}.text-rose-500{--tw-text-opacity: 1;color:rgb(244 63 94 / var(--tw-text-opacity, 1))}.text-secondary-foreground{color:hsl(var(--secondary-foreground))}.text-sky-300{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.text-sky-400{--tw-text-opacity: 1;color:rgb(56 189 248 / var(--tw-text-opacity, 1))}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-200{--tw-text-opacity: 1;color:rgb(226 232 240 / var(--tw-text-opacity, 1))}.text-slate-300{--tw-text-opacity: 1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-slate-600{--tw-text-opacity: 1;color:rgb(71 85 105 / var(--tw-text-opacity, 1))}.text-teal-400{--tw-text-opacity: 1;color:rgb(45 212 191 / var(--tw-text-opacity, 1))}.text-violet-300{--tw-text-opacity: 1;color:rgb(196 181 253 / var(--tw-text-opacity, 1))}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline{text-decoration-line:underline}.underline-offset-2{text-underline-offset:2px}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-75{opacity:.75}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-inner{--tw-shadow: inset 0 2px 4px 0 rgb(0 0 0 / .05);--tw-shadow-colored: inset 0 2px 4px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.ring-1{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-amber-500\\/20{--tw-ring-color: rgb(245 158 11 / .2)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-100{transition-duration:.1s}.duration-150{transition-duration:.15s}.duration-200{transition-duration:.2s}.duration-300{transition-duration:.3s}@keyframes enter{0%{opacity:var(--tw-enter-opacity, 1);transform:translate3d(var(--tw-enter-translate-x, 0),var(--tw-enter-translate-y, 0),0) scale3d(var(--tw-enter-scale, 1),var(--tw-enter-scale, 1),var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity, 1);transform:translate3d(var(--tw-exit-translate-x, 0),var(--tw-exit-translate-y, 0),0) scale3d(var(--tw-exit-scale, 1),var(--tw-exit-scale, 1),var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))}}.animate-in{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.fade-in{--tw-enter-opacity: 0}.fade-in-50{--tw-enter-opacity: .5}.zoom-in-95{--tw-enter-scale: .95}.slide-in-from-top-2{--tw-enter-translate-y: -.5rem}.duration-100{animation-duration:.1s}.duration-150{animation-duration:.15s}.duration-200{animation-duration:.2s}.duration-300{animation-duration:.3s}.running{animation-play-state:running}:host{display:block;box-sizing:border-box}:host(openhvac-panel){display:flex;flex-direction:column;width:100%;height:100%;height:100dvh;overflow:hidden;box-sizing:border-box}:host(openhvac-card){display:block;width:100%;box-sizing:border-box}:host,:root,.openhvac-scope,#ha-portal-root{--radius: .5rem;--ha-bg: var(--primary-background-color, #0b0f19);--ha-card: var(--card-background-color, var(--ha-card-background, #111827));--ha-card-subtle: var(--secondary-background-color, #1a2234);--ha-card-border: var(--divider-color, rgba(255, 255, 255, .12));--ha-primary: var(--primary-color, #0284c7);--ha-text-primary: var(--primary-text-color, #f3f4f6);--ha-text-secondary: var(--secondary-text-color, #9ca3af);--ha-success: var(--success-color, #10b981);--ha-warning: var(--warning-color, #f59e0b);--ha-error: var(--error-color, #ef4444);font-size:14px;line-height:1.5;font-family:var(--ha-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif);color:var(--ha-text-primary);background-color:var(--ha-bg)}.ha-react-app-root{width:100%;min-height:100%;box-sizing:border-box}:host(openhvac-panel) .ha-react-app-root{height:100%;display:flex;flex-direction:column;overflow:hidden}*,*:before,*:after{box-sizing:border-box}:host,.ha-react-app-root,main{scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.22) transparent}::-webkit-scrollbar{width:8px;height:8px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#fff3;border-radius:4px}::-webkit-scrollbar-thumb:hover{background:#ffffff61}.selection\\:bg-sky-500 *::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500 *::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30 *::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30 *::selection{background-color:#0ea5e94d}.selection\\:text-white *::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white *::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:bg-sky-500::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30::selection{background-color:#0ea5e94d}.selection\\:text-white::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.placeholder\\:text-slate-600::-moz-placeholder{--tw-text-opacity: 1;color:rgb(71 85 105 / var(--tw-text-opacity, 1))}.placeholder\\:text-slate-600::placeholder{--tw-text-opacity: 1;color:rgb(71 85 105 / var(--tw-text-opacity, 1))}.hover\\:bg-accent:hover{background-color:hsl(var(--accent))}.hover\\:bg-amber-500:hover{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.hover\\:bg-amber-500\\/30:hover{background-color:#f59e0b4d}.hover\\:bg-amber-500\\/\\[0\\.07\\]:hover{background-color:#f59e0b12}.hover\\:bg-destructive\\/80:hover{background-color:hsl(var(--destructive) / .8)}.hover\\:bg-destructive\\/90:hover{background-color:hsl(var(--destructive) / .9)}.hover\\:bg-emerald-500:hover{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.hover\\:bg-primary\\/80:hover{background-color:hsl(var(--primary) / .8)}.hover\\:bg-primary\\/90:hover{background-color:hsl(var(--primary) / .9)}.hover\\:bg-rose-500:hover{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.hover\\:bg-rose-500\\/30:hover{background-color:#f43f5e4d}.hover\\:bg-rose-600\\/40:hover{background-color:#e11d4866}.hover\\:bg-secondary\\/80:hover{background-color:hsl(var(--secondary) / .8)}.hover\\:bg-sky-500:hover{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-700:hover{--tw-bg-opacity: 1;background-color:rgb(51 65 85 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800:hover{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800\\/30:hover{background-color:#1e293b4d}.hover\\:bg-slate-800\\/40:hover{background-color:#1e293b66}.hover\\:bg-slate-900\\/50:hover{background-color:#0f172a80}.hover\\:from-amber-500:hover{--tw-gradient-from: #f59e0b var(--tw-gradient-from-position);--tw-gradient-to: rgb(245 158 11 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.hover\\:from-fuchsia-600:hover{--tw-gradient-from: #c026d3 var(--tw-gradient-from-position);--tw-gradient-to: rgb(192 38 211 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.hover\\:from-sky-400:hover{--tw-gradient-from: #38bdf8 var(--tw-gradient-from-position);--tw-gradient-to: rgb(56 189 248 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.hover\\:to-amber-400:hover{--tw-gradient-to: #fbbf24 var(--tw-gradient-to-position)}.hover\\:to-blue-500:hover{--tw-gradient-to: #3b82f6 var(--tw-gradient-to-position)}.hover\\:to-sky-500:hover{--tw-gradient-to: #0ea5e9 var(--tw-gradient-to-position)}.hover\\:text-accent-foreground:hover{color:hsl(var(--accent-foreground))}.hover\\:text-ha-text:hover{color:var(--ha-text-primary)}.hover\\:text-sky-300:hover{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.hover\\:text-slate-200:hover{--tw-text-opacity: 1;color:rgb(226 232 240 / var(--tw-text-opacity, 1))}.hover\\:text-white:hover{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:underline:hover{text-decoration-line:underline}.focus\\:border-emerald-500\\/50:focus{border-color:#10b98180}.focus\\:border-sky-400:focus{--tw-border-opacity: 1;border-color:rgb(56 189 248 / var(--tw-border-opacity, 1))}.focus\\:border-sky-500\\/50:focus{border-color:#0ea5e980}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-1:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-emerald-500\\/30:focus{--tw-ring-color: rgb(16 185 129 / .3)}.focus\\:ring-ring:focus{--tw-ring-color: hsl(var(--ring))}.focus\\:ring-sky-500:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(14 165 233 / var(--tw-ring-opacity, 1))}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-1:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-color: hsl(var(--ring))}.active\\:bg-rose-500\\/40:active{background-color:#f43f5e66}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-50:disabled{opacity:.5}@media(min-width:640px){.sm\\:col-span-3{grid-column:span 3 / span 3}.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:self-center{align-self:center}.sm\\:p-5{padding:1.25rem}.sm\\:p-6{padding:1.5rem}.sm\\:px-6{padding-left:1.5rem;padding-right:1.5rem}.sm\\:pb-0{padding-bottom:0}.sm\\:text-left{text-align:left}.sm\\:text-xl{font-size:1.25rem;line-height:1.75rem}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}.md\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.md\\:grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}.md\\:flex-row{flex-direction:row}.md\\:items-center{align-items:center}}@media(min-width:1024px){.lg\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.lg\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.lg\\:p-8{padding:2rem}.lg\\:px-8{padding-left:2rem;padding-right:2rem}}.\\[\\&_a\\]\\:text-sky-400 a{--tw-text-opacity: 1;color:rgb(56 189 248 / var(--tw-text-opacity, 1))}.\\[\\&_a\\]\\:underline a{text-decoration-line:underline}.\\[\\&_code\\]\\:rounded code{border-radius:.25rem}.\\[\\&_code\\]\\:bg-ha-card code{background-color:var(--ha-card)}.\\[\\&_code\\]\\:px-1\\.5 code{padding-left:.375rem;padding-right:.375rem}.\\[\\&_code\\]\\:py-0\\.5 code{padding-top:.125rem;padding-bottom:.125rem}.\\[\\&_code\\]\\:font-mono code{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.\\[\\&_code\\]\\:text-\\[11px\\] code{font-size:11px}.\\[\\&_code\\]\\:text-amber-300 code{--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.\\[\\&_h1\\]\\:mb-2\\.5 h1{margin-bottom:.625rem}.\\[\\&_h1\\]\\:text-sm h1{font-size:.875rem;line-height:1.25rem}.\\[\\&_h1\\]\\:font-bold h1{font-weight:700}.\\[\\&_h1\\]\\:text-ha-text h1{color:var(--ha-text-primary)}.\\[\\&_h2\\]\\:mb-1\\.5 h2{margin-bottom:.375rem}.\\[\\&_h2\\]\\:mt-3\\.5 h2{margin-top:.875rem}.\\[\\&_h2\\]\\:text-xs h2{font-size:.75rem;line-height:1rem}.\\[\\&_h2\\]\\:font-bold h2{font-weight:700}.\\[\\&_h2\\]\\:text-sky-400 h2{--tw-text-opacity: 1;color:rgb(56 189 248 / var(--tw-text-opacity, 1))}.\\[\\&_h3\\]\\:mt-2\\.5 h3{margin-top:.625rem}.\\[\\&_h3\\]\\:text-xs h3{font-size:.75rem;line-height:1rem}.\\[\\&_h3\\]\\:font-semibold h3{font-weight:600}.\\[\\&_h3\\]\\:text-ha-text h3{color:var(--ha-text-primary)}.\\[\\&_li\\]\\:text-xs li{font-size:.75rem;line-height:1rem}.\\[\\&_li\\]\\:text-ha-muted li{color:var(--ha-text-secondary)}.\\[\\&_p\\]\\:mb-2 p{margin-bottom:.5rem}.\\[\\&_p\\]\\:text-ha-muted p{color:var(--ha-text-secondary)}.\\[\\&_pre\\]\\:my-2 pre{margin-top:.5rem;margin-bottom:.5rem}.\\[\\&_pre\\]\\:overflow-x-auto pre{overflow-x:auto}.\\[\\&_pre\\]\\:rounded-lg pre{border-radius:var(--radius)}.\\[\\&_pre\\]\\:border pre{border-width:1px}.\\[\\&_pre\\]\\:bg-slate-900\\/80 pre{background-color:#0f172acc}.\\[\\&_pre\\]\\:p-3 pre{padding:.75rem}.\\[\\&_strong\\]\\:font-semibold strong{font-weight:600}.\\[\\&_strong\\]\\:text-ha-text strong{color:var(--ha-text-primary)}.\\[\\&_ul\\]\\:mb-2 ul{margin-bottom:.5rem}.\\[\\&_ul\\]\\:list-disc ul{list-style-type:disc}.\\[\\&_ul\\]\\:space-y-1 ul>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.25rem * var(--tw-space-y-reverse))}.\\[\\&_ul\\]\\:pl-5 ul{padding-left:1.25rem}', yo = yr({
  component: vo,
  styles: Vr,
  onHassChange: (e) => V.getState().setHass(e)
}), wo = ({
  hass: e,
  config: r
}) => {
  const a = V((k) => k.hass), n = V((k) => k.selectedBrands), o = V((k) => k.selectedVersions), s = V((k) => k.submitting), i = V((k) => k.errors), l = V((k) => k.subscribeFleet), c = V((k) => k.setSelectedBrand), d = V((k) => k.setSelectedVersion), p = V((k) => k.fleetNodes), h = V((k) => k.flashEntity), f = V((k) => k.focusNode), [m, g] = W.useState(!1), _ = e || a, u = W.useMemo(() => {
    if (r?.entity) return r.entity;
    if (_?.states) {
      const k = Object.keys(_.states).find(
        (Y) => Y.startsWith("update.linkerlabs_") || Y.startsWith("update.") && Y.includes("openhvac")
      );
      return k || Object.keys(_.states).find((Y) => Y.startsWith("update."));
    }
  }, [r?.entity, _?.states]), v = u ? _?.states[u] : void 0, b = v?.attributes || {}, $ = !!(v && v.state !== "unavailable"), w = Math.min(Math.max(b.update_percentage ?? 0, 0), 100), B = !!(b.in_progress || u && s[u]), M = (b.current_brand || "mitsubishi").toLowerCase(), T = b.installed_version || (v?.state !== "off" && v?.state !== "on" && v?.state !== "unavailable" ? v?.state : "v1.0.0") || "v1.0.0", P = b.hw_revision || "Rev 1.0", O = b.active_partition || "ota_0", x = b.status_message || `Flashing target partition (${w}%)...`, C = b.available_brands && b.available_brands.length > 0 ? b.available_brands : [M], N = b.available_versions && b.available_versions.length > 0 ? b.available_versions : [];
  if (G(() => {
    let k;
    l().then((Dr) => {
      k = Dr;
    });
    const Y = b.node_id || b.clean_mac;
    return Y && f(Y), () => {
      k && k(), Y && f(null);
    };
  }, [l, f, b.node_id, b.clean_mac]), G(() => {
    if (u) {
      if (!n[u] && C.length > 0) {
        const k = C.includes(M) ? M : C[0];
        c(u, k);
      }
      if (!o[u]) {
        const k = b.latest_version || (N.length > 0 ? N[0] : "");
        k && d(u, k);
      }
    }
  }, [
    u,
    n,
    o,
    C,
    N,
    M,
    b.latest_version,
    c,
    d
  ]), !_ || !u)
    return /* @__PURE__ */ t("div", { className: "p-4 text-xs text-ha-muted", children: "Searching for OpenHVAC firmware entities..." });
  if (!v)
    return /* @__PURE__ */ t("div", { className: "p-4 text-xs text-rose-400", children: [
      "Entity ",
      /* @__PURE__ */ t("strong", { children: u }),
      " not found in Home Assistant."
    ] });
  const L = n[u] || M, S = o[u] || b.latest_version || T, z = !!s[u], F = i[u], Z = r?.title || b.device_name || (b.mac_suffix ? `OpenHVAC — ${b.mac_suffix}` : "OpenHVAC"), X = [
    b.serial_number ? `SN: ${b.serial_number}` : "Firmware Manager",
    b.area ? `Area: ${b.area}` : null,
    b.ip_address ? b.ip_address : null
  ].filter(Boolean), ee = () => {
    h(u, L, S);
  }, ge = !!b.latest_version && b.latest_version !== T, Ke = W.useMemo(() => p.find(
    (k) => k.entry_id === b.entry_id || k.clean_mac === b.clean_mac || b.mac_suffix && k.mac_suffix === b.mac_suffix
  ) || {
    entry_id: u || "openhvac",
    node_id: b.node_id || u || "openhvac",
    name: Z,
    area: b.area || null,
    mac: b.mac || "N/A",
    clean_mac: b.clean_mac || "N/A",
    mac_suffix: b.mac_suffix || "",
    serial_number: b.serial_number || "",
    host: b.ip_address || "N/A",
    ota_port: 3232,
    model: b.model || "OPENHVAC",
    board_rev: P,
    brand: M,
    target_brand: L,
    installed_version: T,
    latest_version: b.latest_version || T,
    active_slot: O,
    available_brands: C,
    available_versions: N,
    is_online: $,
    ota_in_progress: B,
    ota_progress: w,
    status_message: x,
    is_verbose_debug: b.is_verbose_debug,
    telemetry_state: b.telemetry_state || ($ ? "eco" : "off"),
    presence_state: b.presence_state || ($ ? "online" : "offline"),
    last_seen: b.last_seen || null,
    advanced_telemetry: b.advanced_telemetry || {}
  }, [
    p,
    b,
    u,
    Z,
    P,
    M,
    L,
    T,
    O,
    C,
    N,
    $,
    B,
    w,
    x
  ]);
  return /* @__PURE__ */ t("div", { className: "rounded-xl border border-ha-border bg-ha-card text-ha-text shadow-sm p-4 space-y-4 font-sans select-none overflow-hidden", children: [
    m && /* @__PURE__ */ t(
      Hr,
      {
        node: Ke,
        onClose: () => g(!1)
      }
    ),
    /* @__PURE__ */ t("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ t("div", { className: "h-8 w-8 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0", children: /* @__PURE__ */ t(ce, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ t("h3", { className: "text-sm font-semibold text-ha-text tracking-tight", children: Z }),
          /* @__PURE__ */ t("p", { className: "text-[11px] text-ha-muted", children: X.join(" • ") })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ t(to, { rev: P }),
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => g(!m),
            className: `p-1.5 rounded-lg border transition ${m ? "bg-amber-500/20 text-amber-300 border-amber-500/50" : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-border/40 hover:text-ha-text"}`,
            title: "Toggle Integration & Telemetry Debugger (Dev)",
            children: /* @__PURE__ */ t(ft, { className: "h-4 w-4" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-1.5", children: [
      b.mac_suffix && /* @__PURE__ */ t("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60", children: [
        "SN: ",
        b.mac_suffix
      ] }),
      /* @__PURE__ */ t(Kn, { isOnline: $ }),
      /* @__PURE__ */ t(Zn, { brand: M }),
      /* @__PURE__ */ t(Xn, { slot: O }),
      /* @__PURE__ */ t(Yn, { version: T, hasUpdate: ge }),
      ge && b.release_scope && /* @__PURE__ */ t(Qn, { scope: b.release_scope }),
      ge && b.is_prerelease && /* @__PURE__ */ t(Jn, {}),
      /* @__PURE__ */ t("span", { className: "text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 font-medium", children: [
        /* @__PURE__ */ t(He, { className: "h-3 w-3" }),
        " CRC-32 OK"
      ] })
    ] }),
    /* @__PURE__ */ t(
      zr,
      {
        id: u,
        currentBrand: M,
        currentVersion: T,
        latestVersion: b.latest_version,
        availableBrands: C,
        availableBrandDescriptors: b.available_brand_descriptors,
        availableVersions: N,
        brandAvailableVersions: b.brand_available_versions,
        isOnline: $,
        isFlashing: B,
        progress: w,
        statusMessage: x,
        selectedBrand: L,
        selectedVersion: S,
        isSubmitting: z,
        errorMessage: F,
        onBrandChange: (k) => c(u, k),
        onVersionChange: (k) => d(u, k),
        onFlash: ee,
        buttonLabel: "Flash Engine via LAN",
        compact: !0
      }
    )
  ] });
}, No = yr({
  component: wo,
  styles: Vr,
  cardSize: 4,
  getStubConfig: (e, r) => {
    if (r && r.length > 0) {
      const a = r.find(
        (n) => n.includes("firmware") || n.startsWith("update.")
      );
      if (a) return { entity: a };
    }
    return { entity: "update.linkerlabs_openhvac_974b30_firmware" };
  }
});
window.customIconsets = window.customIconsets || {};
window.customIconsets.openhvac = async () => ({
  path: "M9.33,5.06L2.39,11.95L9.33,18.89L16.22,12.0L13.69,9.42L12.33,10.78L13.5,12.0L9.38,16.12L5.16,12.0L9.28,7.83L10.27,8.72L11.62,7.36ZM14.62,5.06L7.73,11.95L10.27,14.53L11.62,13.17L10.45,11.95L14.58,7.83L18.8,11.95L14.67,16.12L13.69,15.23L12.33,16.59L14.62,18.89L21.56,11.95Z",
  viewBox: "0 0 24 24"
});
try {
  customElements.get("openhvac-card") || customElements.define("openhvac-card", No);
} catch {
}
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", yo);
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
  Aa as HassErrorBoundary,
  No as OpenHVACCard,
  yo as OpenHVACPanel,
  vr as PortalContext,
  Ma as PortalProvider,
  Fa as adoptStylesheet,
  La as createAdoptedStylesheet,
  yr as createHassElement,
  $a as usePortalContainer
};
