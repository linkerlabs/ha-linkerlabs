var P, wr, le, pt, et, kr, Ye, Nr, St, ft, Cr, ot = Symbol.for("pv"), tt = {}, rt = [], Ia = /^m(i|n|o|s|text|space)$/, st = Array.isArray, it = rt.slice, ce = Object.assign;
function be(e) {
  e && e.parentNode && e.remove();
}
function ne(e, t, a) {
  var n, o, s, i = {}, l = arguments.length;
  for (s in t) s == "key" ? n = t[s] : s == "ref" && typeof e != "function" ? o = t[s] : i[s] = t[s];
  return l > 2 && (i.children = l > 3 ? it.call(arguments, 2) : a), ge(e, i, n, o, null);
}
function qa(e, t, a) {
  var n, o, s, i = ce({}, e.props), l = arguments.length;
  for (s in t) s == "key" ? n = t[s] : s == "ref" && typeof e.type != "function" ? o = t[s] : i[s] = t[s];
  return l > 2 && (i.children = l > 3 ? it.call(arguments, 2) : a), ge(e.type, i, n !== void 0 ? n : e.key, o !== void 0 ? o : e.ref, null);
}
function ge(e, t, a, n, o) {
  var s = { type: e, props: t, key: a, ref: n, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: ot, __v: o || ++wr, __i: -1, __u: 0 };
  return !o && P.vnode && P.vnode(s), s;
}
function Wa() {
  return { current: null };
}
function E(e) {
  return e.children;
}
function ae(e, t) {
  this.props = e, this.context = t, this.__g = 0;
}
function de(e, t) {
  if (t == null) return e.__ && de(e.__, e.__i + 1);
  for (var a; t < e.__k.length; t++) if ((a = e.__k[t]) && a.__e) return a.__e;
  return typeof e.type != "function" || e.props.__P ? null : de(e);
}
function Ka(e) {
  var t, a = e.__v, n = a.__e, o = [], s = [], i = e.__P;
  i && ((t = ce({ constructor: ot }, a)).__v = a.__v + 1, P.vnode && P.vnode(t), At(i, t, a, e.__n, i.namespaceURI, 32 & a.__u ? [n] : null, o, n || de(a), 32 & a.__u, s), t.__v = a.__v, t.__.__k[t.__i] = t, Tr(o, t, s), a.__ = a.__e = null, t.__e != n && Sr(t));
}
function Sr(e) {
  if ((e = e.__) && e.__c && !e.props.__P) return e.__e = null, e.__k.some(function(t) {
    return t && (e.__e = t.__e);
  }), Sr(e);
}
function bt(e) {
  (8 & e.__g || (e.__g |= 8, le.push(e), et++)) && pt == P.debounceRendering || ((pt = P.debounceRendering) || queueMicrotask)(Ar);
}
function Ar() {
  try {
    for (var e, t = 1; le.length; ) le.length > t && le.sort(kr), e = le.shift(), t = le.length, 8 & e.__g && Ka(e);
  } finally {
    (et = le.length) && (pt || queueMicrotask)(Ar);
  }
}
function $r(e, t, a, n, o, s, i, l, c, d, m) {
  var h, p, u, f, b, v, _ = n.__k || rt, y = t.length;
  for (c = Ga(a, t, _, c, y), h = 0; h < y; h++) (u = a.__k[h]) != null && (p = ~u.__i && _[u.__i] || tt, u.__i = h, v = At(e, u, p, o, s, i, l, c, d, m), f = u.__e, (p.ref != u.ref || 8 & p.__u) && (p.ref && $t(p.ref, null, u, p), u.ref && m.push(u.ref, u.__c || f, u)), b = b || f, 4 & u.__u ? (c = Mr(u, c, e, !p.__v), p.__e && (p.__e = null)) : typeof u.type == "function" && v !== void 0 ? c = v : f && (c = f.nextSibling), u.__u &= -21);
  return a.__e = b, c;
}
function Ga(e, t, a, n, o) {
  var s, i, l, c, d, m, h, p, u, f = a.length, b = f, v = 0, _ = 0, y = e.__k = Array(o);
  for (s = 0; s < o; s++) (i = t[s]) != null && typeof i != "boolean" && typeof i != "function" ? (typeof i != "object" || i.constructor === String ? i = y[s] = ge(null, i) : st(i) ? i = y[s] = ge(E, { children: i }) : i.constructor === ot && i.__b ? i = y[s] = ge(i.type, i.props, i.key, i.ref, i.__v) : y[s] = i, c = s + v, i.__ = e, i.__b = e.__b + 1, l = null, ~(d = i.__i = Ya(i, a, c, b)) && (b--, (l = a[d]) && (l.__u |= 2)), l && l.__v ? (i.__u |= 16, d == c - 1 ? v-- : d == c + 1 ? v++ : d != c && (d > c ? v-- : v++, _ = 1)) : (~d || (o > f ? v-- : o < f && v++), typeof i.type != "function" && (i.__u |= 4))) : y[s] = null;
  if (_) {
    for (m = [], h = [], s = 0; s < o; s++) if ((i = y[s]) && 16 & i.__u) {
      for (v = 0, p = m.length; v < p; ) m[u = v + p >> 1] < i.__i ? v = u + 1 : p = u;
      m[v] = i.__i, h[s] = v + 1;
    }
    for (v = m.length; s--; ) h[s] && (h[s] == v ? v-- : y[s].__u |= 4);
  }
  if (b) for (s = 0; s < f; s++) !(l = a[s]) || 2 & l.__u || (l.__e == n && (n = de(l)), Mt(l, l));
  return n;
}
function Mr(e, t, a, n) {
  var o, s, i, l;
  if (typeof e.type == "function") {
    if (e.props.__P) return t;
    if (o = e.__k) for (s = 0; s < o.length; s++) o[s] && (o[s].__ = e, t = Mr(o[s], t, a, !1));
    return t;
  }
  for (t && !t.parentNode && (t = de(e)) && !t.parentNode && (t = null), i = e.__e, l = t; l && l.nodeType == 8; ) l = l.nextSibling;
  for (i != l && (!n && a.moveBefore && i.parentNode ? a.moveBefore(i, t) : a.insertBefore(i, t || null)), t = i; (t = t && t.nextSibling) && t.nodeType == 8 && !t.data.startsWith("$s"); ) ;
  return t;
}
function xe(e, t) {
  return t = t || [], e != null && typeof e != "boolean" && (st(e) ? e.some(function(a) {
    xe(a, t);
  }) : t.push(e)), t;
}
function Ya(e, t, a, n) {
  var o, s = e.key, i = e.type, l = t[a], c = l && !(2 & l.__u);
  if (l === null && s == null || c && s == l.key && i == l.type) return a;
  if (n > (c ? 1 : 0)) {
    for (o = a - 1; o >= 0; o--) if ((l = t[o]) && !(2 & l.__u) && s == l.key && i == l.type) return o;
    for (o = a + 1; o < t.length; o++) if ((l = t[o]) && !(2 & l.__u) && s == l.key && i == l.type) return o;
  }
  return -1;
}
function Yt(e, t, a) {
  a == null && (a = ""), t[0] == "-" ? e.setProperty(t, a) : e[t] = a;
}
function Ke(e, t, a, n, o) {
  var s, i;
  if (t == "style") if (typeof a == "string") e.style.cssText = a;
  else {
    if (typeof n == "string" && (e.style.cssText = n = ""), n) for (t in n) a && t in a || Yt(e.style, t);
    if (a) for (t in a) n && a[t] == n[t] || Yt(e.style, t, a[t]);
  }
  else if (t[0] == "o" && t[1] == "n") typeof a != "function" && (a = null), typeof n != "function" && (n = null), (e.__e || (e.__e = {}))[t] = a, a && n || (i = ft[t] || (ft[t] = Xa(t)), (e.__a || (e.__a = {}))[t] = St, s = t != (t = t.replace(Nr, "$1")), (t = t.slice(2))[0] < "a" && (t = t.toLowerCase()), a ? e.addEventListener(t, i, s) : e.removeEventListener(t, i, s));
  else {
    if (o == "http://www.w3.org/2000/svg") t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
    else if (t != "width" && t != "height" && t != "href" && t != "list" && t != "form" && t != "tabIndex" && t != "download" && t != "rowSpan" && t != "colSpan" && t != "role" && t != "popover" && t in e) try {
      return void (e[t] = a ?? "");
    } catch {
    }
    if (typeof a == "function") return;
    a == null || a === !1 && t[4] != "-" ? e.removeAttribute(t) : e.setAttribute(t, t == "popover" && a == 1 ? "" : a);
  }
}
function Xa(e) {
  return function(t) {
    var a = this.__e;
    if (a) {
      if (a = a[e], t[Ye] == null) t[Ye] = St++;
      else if (t[Ye] < this.__a[e]) return;
      return a(P.event ? P.event(t) : t);
    }
  };
}
function At(e, t, a, n, o, s, i, l, c, d) {
  var m, h, p, u, f, b, v, _, y, g, N, $, A, k, T, B, M, D, C = t.type;
  if (t.constructor !== ot) return null;
  128 & a.__u && (c = 32 & a.__u, m = a.__c.__z) && (t.__u |= c, h = s = [], m.nodeType == 8 ? l = Xe(m, s) : s.push(m), l = s[0] || l), (m = P.__b) && m(t);
  e: if (typeof C == "function") {
    p = i.length;
    try {
      if (_ = t.props, y = (m = C.prototype) && m.render, g = (m = C.contextType) && n[m.__c], N = m ? g ? g.props.value : m.__ : n, (u = a.__c) ? (t.__c = u, 2 & u.__g && (u.__g |= 1)) : (y ? t.__c = u = new C(_, N) : (t.__c = u = new ae(_, N), u.constructor = C, u.render = Za), g && g.sub(u), u.state || (u.state = {}), u.__n = n, u.__g |= 8, u.__h = [], u.__k = []), y && (u.__s || (u.__s = u.state), C.getDerivedStateFromProps && (u.__s == u.state && (u.__s = ce({}, u.__s)), ce(u.__s, C.getDerivedStateFromProps(_, u.__s)))), f = u.props, b = u.state, u.__v = t, a.__c) {
        if (_ !== f && y && !C.getDerivedStateFromProps && u.componentWillReceiveProps && u.componentWillReceiveProps(_, N), t.__v == a.__v && !(8 & u.__g) || !(4 & u.__g) && u.shouldComponentUpdate && u.shouldComponentUpdate(_, u.__s, N) === !1) {
          t.__v != a.__v && (u.props = _, u.state = u.__s, u.__g &= -9), t.__e = a.__e, t.__k = a.__k, t.__k.some(function(F) {
            F && (F.__ = t);
          }), rt.push.apply(u.__h, u.__k), u.__k = [], u.__h.length && i.push(u), l = de(a);
          break e;
        }
        u.componentWillUpdate && u.componentWillUpdate(_, u.__s, N), y && u.componentDidUpdate && u.__h.push(function() {
          u.componentDidUpdate(f, b, v);
        });
      } else y && !C.getDerivedStateFromProps && u.componentWillMount && u.componentWillMount(), y && u.componentDidMount && u.__h.push(u.componentDidMount);
      u.context = N, u.props = _, u.__P = e, u.__g &= -5, $ = P.__r, A = y ? 25 : 0;
      do
        u.__g &= -9, $ && $(t), m = u.render(u.props, u.state = u.__s, u.context);
      while (8 & u.__g && ++A < 25);
      y && (rt.push.apply(u.__h, u.__k), u.__k = []), u.state = u.__s, u.getChildContext && (n = ce({}, n, u.getChildContext())), y && a.__c && u.getSnapshotBeforeUpdate && (v = u.getSnapshotBeforeUpdate(f, b)), k = m && m.type === E && m.key == null ? m.props.children : m, _.__P && (m = l, o = (e = _.__P).namespaceURI, c = s = null, a.props && a.props.__P != e && (a.__k.some(function(F) {
        F && Mt(F, F);
      }), a.__k = null), l = a.__k ? de(a, 0) : null), l = $r(e, st(k) ? k : [k], t, a, n, o, s, i, l, c, d), _.__P && (t.__e = null, l = m), t.__u &= -161, h && h.some(be), u.__h.length && i.push(u), 1 & u.__g && (u.__g &= -4);
    } catch (F) {
      if (i.length = p, t.__v = null, c || s) if (F && F.then) {
        if (t.__u |= 128 | c, s) {
          for (~(M = s.indexOf(l || void 0)) || (M = s.length); (D = s[M - 1]) && D.nodeType == 8; ) M--;
          for (; M < s.length; M++) if (D = s[M]) if (s[M] = null, T) {
            if (D == B) break;
          } else {
            if (D.nodeType != 8) break;
            D.data.startsWith("$s") && (B = Xe(T = D));
          }
        }
        if (!T) {
          for (; l && l.nodeType == 8 && l.nextSibling; ) l = l.nextSibling;
          T = l;
        }
        (m = Xe(T = t.__c.__z || (t.__c.__z = T))) ? (t.__e = T, l = m) : t.__e = l, l = l && l.nextSibling;
      } else s && s.some(be);
      else t.__e = a.__e;
      t.__k || (t.__k = a.__k || []), F && F.then || Fr(t), P.__e(F, t, a);
    }
  } else l = t.__e = Qa(a.__e, t, a, n, o, s, i, c, d, e);
  return (m = P.diffed) && m(t), l;
}
function Xe(e, t) {
  if (e && e.nodeType == 8 && e.data.startsWith("$s")) for (var a = 1; e = e.nextSibling; ) {
    if (e.nodeType == 8) {
      if (e.data.startsWith("$s")) a++;
      else if (e.data.startsWith("/$s") && !--a) return e;
    }
    t && t.push(e);
  }
}
function Fr(e) {
  e && (e.__c && (e.__c.__g |= 4), e.__k && e.__k.some(Fr));
}
function Tr(e, t, a) {
  for (var n = 0; n < a.length; ) $t(a[n++], a[n++], a[n++]);
  P.__c && P.__c(t, e), e.some(function(o) {
    try {
      e = o.__h, o.__h = [], e.some(function(s) {
        s.call(o);
      });
    } catch (s) {
      P.__e(s, o.__v);
    }
  });
}
function Qa(e, t, a, n, o, s, i, l, c, d) {
  var m, h, p, u, f, b, v, _, y = a.props || tt, g = t.props, N = t.type;
  if (N == "svg" ? o = "http://www.w3.org/2000/svg" : N == "math" ? o = "http://www.w3.org/1998/Math/MathML" : o || (o = "http://www.w3.org/1999/xhtml"), s) {
    for (m = 0; m < s.length; m++) if ((f = s[m]) && (N ? f.localName == N : f.nodeType == 3)) {
      e = f, s[m] = null;
      break;
    }
  }
  if (!e) {
    if (_ = d.ownerDocument || document, !N) return _.createTextNode(g);
    e = _.createElementNS(o, N, g.is ? g : d), l && (P.__m && P.__m(t, s), l = !1), s = null;
  }
  if (N) {
    if (d = N == "template" && e.content || e, s = N == "textarea" && g.defaultValue != null ? null : s && it.call(d.childNodes), !l && s) for (y = {}, m = 0; m < e.attributes.length; m++) y[(f = e.attributes[m]).name] = f.value;
    for (m in y) f = y[m], m == "dangerouslySetInnerHTML" ? p = f : m == "children" || m in g || m == "value" && "defaultValue" in g || m == "checked" && "defaultChecked" in g || Ke(e, m, null, f, o);
    for (m in g) f = g[m], m == "children" ? u = f : m == "dangerouslySetInnerHTML" ? h = f : m == "value" ? b = f : m == "checked" ? v = f : l && typeof f != "function" || y[m] === f || Ke(e, m, f, y[m], o);
    h ? (l || p && (h.__html == p.__html || h.__html == e.innerHTML) || (e.innerHTML = h.__html), t.__k = []) : (p && (e.textContent = ""), (N == "foreignObject" || o == "http://www.w3.org/1998/Math/MathML" && Ia.test(N)) && (o = "http://www.w3.org/1999/xhtml"), $r(d, st(u) ? u : [u], t, a, n, o, s, i, s ? s[0] : a.__k && de(a, 0), l, c), s && s.some(be)), l && N != "textarea" || (m = "value", N == "progress" && b == null ? e.removeAttribute(m) : b == null || b === e[m] && (N != "progress" || b) || Ke(e, m, b, y[m], o), m = "checked", v != null && v != e[m] && Ke(e, m, v, y[m], o));
  } else y === g || l && e.data == g || (e.data = g);
  return e;
}
function $t(e, t, a, n) {
  try {
    typeof e == "function" ? t ? t.__x = e(t) || 1 : n && (n = n.__c || n.__e) && (t = n.__x) && (n.__x = null, typeof t == "function" ? t() : e(null)) : e.current = t;
  } catch (o) {
    P.__e(o, a);
  }
}
function Mt(e, t, a) {
  var n, o, s, i;
  if (P.unmount && P.unmount(e), !(n = e.ref) || n.current && n.current != e.__e || $t(n, null, t, e), n = e.__c) {
    if (n.componentWillUnmount) try {
      n.componentWillUnmount();
    } catch (l) {
      P.__e(l, t);
    }
    n.__P = n.__n = null;
  }
  if (n = e.__k) for (i = 0; i < n.length; i++) n[i] && Mt(n[i], t, typeof e.type != "function" || a && !e.props.__P);
  !a && (n = e.__c) && (n = n.__z) && (o = Xe(n, s = [])) && (n == e.__e && s.some(be), be(o), be(n)), a || be(e.__e), e.__e = e.__c = e.__ = null;
}
function Za(e, t, a) {
  return this.constructor(e, a);
}
function Ft(e, t) {
  var a, n, o, s;
  P.__ && P.__(e, t), t.nodeType == 9 && (t = t.documentElement), n = (a = e && 32 & e.__u) ? null : t.__k, t.__k = ge(E, { children: [e] }), o = [], s = [], At(t, t.__k, n || tt, tt, t.namespaceURI, n ? null : t.firstChild ? it.call(t.childNodes) : null, o, n ? n.__e : t.firstChild, a, s), Tr(o, t.__k, s), t.__k.props.children = null;
}
function Ja(e, t) {
  e && typeof e == "object" && (e.__u |= 32), Ft(e, t);
}
function lt(e) {
  function t(a) {
    var n, o;
    return this.getChildContext || (n = /* @__PURE__ */ new Set(), (o = {})[t.__c] = this, this.getChildContext = function() {
      return o;
    }, this.shouldComponentUpdate = function(s) {
      this.props.value != s.value && n.forEach(function(i) {
        i.__g |= 4, bt(i);
      });
    }, this.sub = function(s) {
      n.add(s);
      var i = s.componentWillUnmount;
      s.componentWillUnmount = function() {
        n.delete(s), i && i.call(s);
      };
    }), a.children;
  }
  return t.__c = "__cC" + Cr++, t.__ = e, t.Provider = (t.Consumer = function(a, n) {
    return a.children(n);
  }).contextType = t, t;
}
function en(e) {
  return e.children;
}
function tn(e, t) {
  return ge(en, { __P: t, children: e });
}
P = { __e: function(e, t, a, n) {
  for (var o, s, i; t = t.__; ) if ((o = t.__c) && !(1 & o.__g)) {
    o.__g |= 4;
    try {
      if ((i = (s = o.constructor) && s.getDerivedStateFromError) && o.setState(s.getDerivedStateFromError(e)), o.componentDidCatch && (o.componentDidCatch(e, n || {}), i = 1), i && 8 & o.__g) return void (o.__g |= 2);
    } catch (l) {
      e = l;
    }
  }
  throw et = 0, e;
} }, wr = 0, ae.prototype.setState = function(e, t) {
  var a = this.__s;
  a && a != this.state || (a = this.__s = ce({}, this.state)), typeof e == "function" && (e = e(ce({}, a), this.props)), e && (ce(a, e), this.__v && (t && this.__k.push(t), bt(this)));
}, ae.prototype.forceUpdate = function(e) {
  this.__v && (this.__g |= 4, e && this.__h.push(e), bt(this));
}, ae.prototype.render = E, le = [], et = 0, kr = function(e, t) {
  return e.__v.__b - t.__v.__b;
}, Ye = Symbol(), Nr = /(PointerCapture)$|Capture$/i, St = 0, ft = {}, Cr = 0;
var rn = Symbol.for("pv"), an = 0;
function r(e, t, a, n, o, s) {
  t || (t = {});
  var i, l, c = t;
  if ("ref" in c && typeof e != "function") for (l in c = {}, t) l == "ref" ? i = t[l] : c[l] = t[l];
  var d = { type: e, props: c, key: a, ref: i, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: rn, __v: --an, __i: -1, __u: 0 };
  return P.vnode && P.vnode(d), d;
}
var me, q, ut, Xt, gt = Object.is, Se = 0, Dr = [], xt = [], I = P, Qt = I.__b, Zt = I.__r, Jt = I.diffed, er = I.__c, tr = I.unmount, rr = I.__;
function Me(e, t) {
  I.__h && I.__h(q, e, Se || t), Se = 0;
  var a = q.__H || (q.__H = { __: [], __h: [] });
  return e >= a.__.length && a.__.push({}), a.__[e];
}
function V(e) {
  return Se = 1, Tt(Pr, e);
}
function Tt(e, t, a) {
  var n = Me(me++, 2);
  if (n.t = e, !n.__c && (n.__ = [a ? a(t) : Pr(void 0, t), function(s) {
    var i = (n.__N || n.__)[0], l = n.t(i, s);
    gt(i, l) || (n.__N = [l, n.__[1]], n.__c.setState({}));
  }], n.__c = q, !q.__f)) {
    q.__f = !0;
    var o = q.shouldComponentUpdate;
    q.shouldComponentUpdate = function(s, i, l) {
      var c = this.__H;
      if (!c) return !0;
      var d = !1, m = this.props != s;
      if (c.__.some(function(p) {
        p.__N && (d = !0, gt(p.__[0], p.__N[0]) || (m = !0));
      }), o) {
        var h = o.call(this, s, i, l);
        return d ? h || m : h;
      }
      return !d || m;
    };
  }
  return n.__;
}
function Z(e, t) {
  var a = Me(me++, 3);
  !I.__s && Dt(a.__H, t) && (a.__P = !0, a.__ = e, a.u = t, q.__H.__h.push(a));
}
function Be(e, t) {
  var a = Me(me++, 4);
  !I.__s && Dt(a.__H, t) && (a.__P = !1, a.__ = e, a.u = t, q.__h.push(a));
}
function oe(e) {
  return Se = 5, re(function() {
    return { current: e };
  }, []);
}
function Lr(e, t, a) {
  Se = 6, Be(function() {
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
function re(e, t) {
  var a = Me(me++, 7);
  return Dt(a.__H, t) && (a.__ = e(), a.__H = t), a.__;
}
function Q(e, t) {
  return Se = 8, re(function() {
    return e;
  }, t);
}
function ie(e) {
  var t = q.context[e.__c], a = Me(me++, 9);
  return a.c = e, t ? (a.__ == null && (a.__ = !0, t.sub(q)), t.props.value) : e.__;
}
function Vr(e, t) {
  I.useDebugValue && I.useDebugValue(t ? t(e) : e);
}
function Rr() {
  var e = Me(me++, 11);
  if (!e.__) {
    for (var t = q.__v; !t.__m && t.__; ) t = t.__;
    var a = t.__m || (t.__m = [0, 0]);
    e.__ = "P" + a[0] + "-" + a[1]++;
  }
  return e.__;
}
function nn() {
  var e;
  do {
    for (; e = xt.shift(); ) try {
      Re(e);
    } catch (a) {
      I.__e(a, { __: (e = e.__P) && e.__v });
    }
    for (; e = Dr.shift(); ) {
      var t = e.__H;
      if (e.__P && t) try {
        t.__h.some(Re), t.__h.some(vt), t.__h = [];
      } catch (a) {
        t.__h = [], I.__e(a, e.__v);
      }
    }
  } while (xt.length);
}
I.__b = function(e) {
  q = null, Qt && Qt(e);
}, I.__ = function(e, t) {
  e && t.__k && t.__k.__m && (e.__m = t.__k.__m), rr && rr(e, t);
}, I.__r = function(e) {
  Zt && Zt(e), me = 0;
  var t = (q = e.__c).__H;
  t && (ut == q ? q.__h = [] : (t.__h.some(Re), t.__h.some(vt), me = 0), t.__h = [], t.__.some(function(a) {
    a.__N && (a.__ = a.__N), a.u = a.__N = void 0;
  })), ut = q;
}, I.diffed = function(e) {
  Jt && Jt(e);
  var t = e.__c;
  t && t.__H && (t.__H.__h.length && nr(Dr.push(t)), t.__H.__.some(function(a) {
    a.u && (a.__H = a.u);
  })), ut = q = null;
}, I.__c = function(e, t) {
  t.some(function(a) {
    try {
      a.__h.some(Re), a.__h = a.__h.filter(function(n) {
        return !n.__ || vt(n);
      });
    } catch (n) {
      a.__h = [function() {
        throw n;
      }];
    }
  }), er && er(e, t);
}, I.unmount = function(e) {
  tr && tr(e);
  var t, a, n = e.__c;
  n && n.__H && (n.__H.__.some(function(o) {
    try {
      if (o.__P && o.__c) {
        if (a === void 0) {
          for (a = e.__; a && (!a.__c || !a.__c.__P); ) a = a.__;
          a = a && a.__c;
        }
        o.__P = a, nr(xt.push(o));
      } else Re(o);
    } catch (s) {
      t = s;
    }
  }), n.__H = void 0, t && I.__e(t, n.__v));
};
var ar = typeof requestAnimationFrame == "function";
function on(e) {
  var t, a = function() {
    clearTimeout(n), ar && cancelAnimationFrame(t), setTimeout(e);
  }, n = setTimeout(a, 35);
  ar && (t = requestAnimationFrame(a));
}
function nr(e) {
  e != 1 && Xt == I.requestAnimationFrame || ((Xt = I.requestAnimationFrame) || on)(nn);
}
function Re(e) {
  var t = q, a = e.__c;
  typeof a == "function" && (e.__c = void 0, a()), q = t;
}
function vt(e) {
  var t = q;
  e.__c = e.__(), q = t;
}
function Dt(e, t) {
  return !e || e.length != t.length || t.some(function(a, n) {
    return !gt(a, e[n]);
  });
}
function Pr(e, t) {
  return typeof t == "function" ? t(e) : t;
}
var or = function(e, t, a) {
  return e == null ? null : xe(xe(e).map(t.bind(a)));
}, sn = { map: or, forEach: or, count: function(e) {
  return e ? xe(e).length : 0;
}, only: function(e) {
  var t = xe(e);
  if (t.length != 1) throw "Children.only";
  return t[0];
}, toArray: xe }, at = Object.assign;
function yt(e, t) {
  for (var a in e) if (a != "__source" && e[a] !== t[a]) return !0;
  for (var n in t) if (n != "__source" && !(n in e)) return !0;
  return !1;
}
var ln = /^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;
function cn() {
  function e(t, a) {
    this.props = t, this.context = a;
  }
  return (e.prototype = new ae()).isPureReactComponent = !0, e.prototype.shouldComponentUpdate = function(t, a) {
    return yt(this.props, t) || yt(this.state, a);
  }, e;
}
var dn = /* @__PURE__ */ cn(), mn = Symbol.for("react.forward_ref");
function Y(e) {
  function t(a) {
    var n = at({}, a);
    return delete n.ref, e(n, a.ref || null);
  }
  return t.$$typeof = mn, t.render = e, t.prototype.isReactComponent = !0, t.displayName = "ForwardRef(" + (e.displayName || e.name) + ")", t;
}
function zr(e) {
  e();
}
function Br(e) {
  return e;
}
function Hr() {
  return [!1, zr];
}
var Er = Be;
function un(e) {
  var t = oe(e);
  return t.current = e, function() {
    return t.current.apply(void 0, arguments);
  };
}
function hn(e, t) {
  function a(o) {
    var s = this.props.ref;
    return s != o.ref && s && (typeof s == "function" ? s(null) : s.current = null), t ? !t(this.props, o) || s != o.ref : yt(this.props, o);
  }
  function n(o) {
    return this.shouldComponentUpdate = a, ne(e, o);
  }
  return n.displayName = "Memo(" + (e.displayName || e.name) + ")", n.prototype.isReactComponent = !0, n.type = e, n;
}
function Or(e, t) {
  var a = tn(e, t);
  return a.containerInfo = t, a;
}
var Ne, Qe, sr, jr = Symbol.for("react.element"), pn = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, fn = /[A-Z0-9]/g, bn = typeof document < "u", Ur = /* @__PURE__ */ qr(function(e, t, a) {
  var n = P.__s || Qe ? (a || t)() : t(), o = V({ t: { __: n, u: t } }), s = o[0].t, i = o[1];
  return Be(function() {
    s.__ = n, s.u = t, ht(s) && i({ t: s });
  }, [e, n, t]), Z(function() {
    return ht(s) && i({ t: s }), e(function() {
      ht(s) && i({ t: s });
    });
  }, [e]), n;
});
function ht(e) {
  try {
    return !Object.is(e.__, e.u());
  } catch {
    return !0;
  }
}
var gn = function(e) {
  return /fil|che|rad/.test(e);
};
function Ir(e, t, a) {
  return t.__k == null && (t.textContent = ""), Ft(e, t), typeof a == "function" && a(), e ? e.__c : null;
}
function xn(e, t, a) {
  return Ja(e, t), typeof a == "function" && a(), e ? e.__c : null;
}
ae.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
  Object.defineProperty(ae.prototype, e, { configurable: !0, get: function() {
    return this["UNSAFE_" + e];
  }, set: function(t) {
    Object.defineProperty(this, e, { configurable: !0, writable: !0, value: t });
  } });
});
var ir = P.event;
P.event = function(e) {
  return ir && (e = ir(e)), e.persist = function() {
  }, e.isPropagationStopped = function() {
    return this.cancelBubble;
  }, e.isDefaultPrevented = function() {
    return this.defaultPrevented;
  }, e.nativeEvent = e;
};
var vn = { configurable: !0, get: function() {
  return this.class;
} }, lr = P.vnode;
function qr(e) {
  if (!sr) {
    sr = !0;
    var t = P.__r;
    P.__r = function(n) {
      t && t(n), 32 & n.__u && (Qe = n), Ne = n.__c;
    };
    var a = P.diffed;
    P.diffed = function(n) {
      a && a(n), Ne = null, Qe == n && (Qe = null);
    };
  }
  return e;
}
P.vnode = function(e) {
  if (typeof e.type == "string") (function(n) {
    var o = n.props, s = n.type, i = {}, l = s.indexOf("-") == -1;
    for (var c in o) {
      var d = o[c];
      if (!(c == "value" && "defaultValue" in o && d == null || bn && c == "children" && s == "noscript" || c == "class" || c == "className")) {
        if (c == "style" && d && d.constructor == Object) {
          var m = void 0;
          for (var h in d) typeof d[h] != "number" || ln.test(h) || (m || (m = d = at({}, d)), d[h] += "px");
        } else if (c == "defaultValue" && "value" in o && o.value == null) c = "value";
        else if (c == "download" && d === !0) d = "";
        else if (c == "translate" && d === "no") d = !1;
        else if (c[0] == "o" && c[1] == "n") {
          var p = c.toLowerCase();
          p == "ondoubleclick" ? c = "ondblclick" : p != "onchange" || s != "input" && s != "textarea" || gn(o.type) ? p == "onfocus" ? c = "onfocusin" : p == "onblur" && (c = "onfocusout") : p = c = "oninput", p == "oninput" && i[c = p] && (c = "oninputCapture");
        } else l && pn.test(c) ? c = c.replace(fn, "-$&").toLowerCase() : d === null && (d = void 0);
        i[c] = d;
      }
    }
    if (s == "select") {
      var u = i.defaultValue != null ? i.defaultValue : i.multiple && Array.isArray(i.value) ? i.value : null;
      u != null && (i.value = xe(o.children).forEach(function(f) {
        f.props.selected = i.multiple ? u.indexOf(f.props.value) != -1 : u == f.props.value;
      }));
    }
    o.class && !o.className ? (i.class = o.class, Object.defineProperty(i, "className", vn)) : o.className && (i.class = i.className = o.className), n.props = i;
  })(e);
  else if (typeof e.type == "function" && ("ref" in e.props && "prototype" in e.type && e.type.prototype.render && (e.ref = e.props.ref, delete e.props.ref), e.type.defaultProps)) {
    var t = at({}, e.props);
    for (var a in e.type.defaultProps) t[a] === void 0 && (t[a] = e.type.defaultProps[a]);
    e.props = t;
  }
  e.ref && !("ref" in e.props) && Object.defineProperty(e.props, "ref", { value: e.ref, configurable: !0, writable: !0 }), e.$$typeof = jr, lr && lr(e);
};
var Wr = /* @__PURE__ */ qr(function(e) {
  if (e.then) {
    if (e.status == "fulfilled") return e.value;
    throw e.status == "rejected" ? e.reason : (e.status || (e.status = "pending", e.then(function(n) {
      e.status = "fulfilled", e.value = n;
    }, function(n) {
      e.status = "rejected", e.reason = n;
    })), e);
  }
  var t = e.__c, a = Ne.__n[t];
  return a ? (Ne[t] || (Ne[t] = !0, a.sub(Ne)), a.props.value) : e.__;
}), yn = { ReactCurrentDispatcher: { current: { readContext: Wr, useCallback: Q, useContext: ie, useDebugValue: Vr, useDeferredValue: Br, useEffect: Z, useId: Rr, useImperativeHandle: Lr, useInsertionEffect: Er, useLayoutEffect: Be, useMemo: re, useReducer: Tt, useRef: oe, useState: V, useSyncExternalStore: Ur, useTransition: Hr } } }, _n = Symbol.for("pv");
function Kr(e, t, a) {
  if (e) {
    var n = e.__c && e.__c.__H;
    n && (n.__.forEach(function(o) {
      o.__P != null && (typeof o.__c == "function" && o.__c(), o.__c = o.__H = void 0);
    }), n.__h = e.__c.__h = []), typeof e.type == "string" && (e.__u |= 8), (e = at({ constructor: _n }, e)).__c != null && (e.__c.__P == a && (e.__c.__P = t), e.__c.__g |= 4, e.__c = e.ref = null), e.__k = e.__k && e.__k.map(function(o) {
      return Kr(o, t, a);
    });
  }
  return e;
}
function Gr(e, t, a) {
  return e && a && (e.__v = null, e.__k = e.__k && e.__k.map(function(n) {
    return Gr(n, t, a);
  }), e.__c && e.__c.__P == t && (e.__e && a.appendChild(e.__e), e.__c.__g |= 4, e.__c.__P = a)), e;
}
function wn() {
  function e() {
    this.__u = 0, this.i = null, this.__b = null;
  }
  return (function() {
    var t = P.__e;
    P.__e = function(n, o, s, i) {
      if (n && n.then) {
        for (var l, c = o; c = c.__; ) if ((l = c.__c) && l.__c) return s && !s.__c && (o.__c.__H = void 0), l.__c(n, o);
      }
      t(n, o, s, i);
    };
    var a = P.unmount;
    P.unmount = function(n) {
      var o = n.__c;
      o && o.__R && o.__R(), a && a(n);
    };
  })(), (e.prototype = new ae()).__c = function(t, a) {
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
          n.__v.__k[0] = Gr(d, d.__c.__P, d.__c.__O);
        }
        var m;
        for (n.setState({ __a: n.__b = null }); m = n.i.pop(); ) m.__P = l, m.forceUpdate();
      }
    };
    this.__u++ || 32 & a.__u || this.setState({ __a: this.__b = this.__v.__k[0] }), t.then(i, i);
  }, e.prototype.componentWillUnmount = function() {
    this.i = [], this.state.__a && (this.__v.__k[0] = this.state.__a);
  }, e.prototype.render = function(t, a) {
    if (this.__b) {
      if (this.__v.__k) {
        var n = document.createElement("div"), o = this.__v.__k[0].__c;
        this.__v.__k[0] = Kr(this.__b, n, o.__O = o.__P);
      }
      this.__b = null;
    }
    return [ne(E, null, a.__a ? null : t.children), a.__a && ne(E, null, t.fallback)];
  }, e;
}
var kn = /* @__PURE__ */ wn();
function Nn(e) {
  var t, a, n, o = null;
  function s(i) {
    if (t || (t = e()).then(function(l) {
      l && (o = l.default || l), n = !0;
    }, function(l) {
      a = l, n = !0;
    }), a) throw a;
    if (!n) throw t;
    return o ? ne(o, i) : null;
  }
  return s.displayName = "Lazy", s;
}
function Cn(e) {
  return ne.bind(null, e);
}
function Ae(e) {
  return !!e && e.$$typeof === jr;
}
function Sn(e) {
  return Ae(e) && e.type == E;
}
function An(e) {
  return !!e && typeof e.displayName == "string" && e.displayName.indexOf("Memo(") == 0;
}
function $n(e) {
  return Ae(e) ? qa.apply(null, arguments) : e;
}
function Yr(e) {
  return !!e.__k && (Ft(null, e), !0);
}
function Mn(e) {
  return e && (e.__v && e.__v.__e || e.nodeType == 1 && e) || null;
}
var Fn = function(e, t) {
  var a, n = P.debounceRendering;
  P.debounceRendering = function(s) {
    a = s;
  };
  try {
    var o = e(t);
    return a && a(), o;
  } finally {
    P.debounceRendering = n;
  }
};
function Tn(e, t) {
  return e(t);
}
var J = { useState: V, useId: Rr, useReducer: Tt, useEffect: Z, useLayoutEffect: Be, useInsertionEffect: Er, useTransition: Hr, useDeferredValue: Br, useSyncExternalStore: Ur, useEffectEvent: un, startTransition: zr, useRef: oe, useImperativeHandle: Lr, useMemo: re, useCallback: Q, useContext: ie, use: Wr, useDebugValue: Vr, version: "19.0.0", Children: sn, render: Ir, hydrate: xn, unmountComponentAtNode: Yr, createPortal: Or, createElement: ne, createContext: lt, createFactory: Cn, cloneElement: $n, createRef: Wa, Fragment: E, isValidElement: Ae, isElement: Ae, isFragment: Sn, isMemo: An, findDOMNode: Mn, Component: ae, PureComponent: dn, memo: hn, forwardRef: Y, flushSync: Fn, unstable_batchedUpdates: Tn, StrictMode: E, Suspense: kn, lazy: Nn, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: yn };
function Dn(e) {
  return {
    // eslint-disable-next-line
    render: function(t) {
      Ir(t, e);
    },
    // eslint-disable-next-line
    unmount: function() {
      Yr(e);
    }
  };
}
const Xr = lt(null);
function Ln() {
  return ie(Xr) ?? void 0;
}
const Vn = ({ container: e, children: t }) => /* @__PURE__ */ r(Xr.Provider, { value: e, children: t });
class Rn extends ae {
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
      return /* @__PURE__ */ r("div", { className: "p-4 rounded-xl border border-rose-500/30 bg-rose-950/40 text-rose-200 text-xs font-sans space-y-3 m-2 select-none", children: [
        /* @__PURE__ */ r("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ r("div", { className: "flex items-center gap-2 font-semibold text-rose-400", children: [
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
              className: "px-2.5 py-1 text-[11px] font-medium rounded-md bg-rose-500/20 hover:bg-rose-500/30 active:bg-rose-500/40 text-rose-300 border border-rose-500/30 transition-colors",
              children: "Retry Render"
            }
          )
        ] }),
        /* @__PURE__ */ r("p", { className: "font-mono text-[11px] text-rose-300/80 bg-rose-950/60 p-2 rounded border border-rose-900/50 break-all", children: a }),
        /* @__PURE__ */ r("p", { className: "text-[10px] text-rose-400/60", children: "The rest of your Home Assistant dashboard remains active. If this error persists, inspect your browser console logs for the full trace." })
      ] });
    }
    return this.props.children;
  }
}
function Pn(e) {
  const t = new CSSStyleSheet();
  try {
    t.replaceSync(e);
  } catch (a) {
    console.warn("[HassBridge] Failed to construct CSSStyleSheet synchronously:", a);
  }
  return t;
}
function zn(e, t, a) {
  if ("adoptedStyleSheets" in e && Array.isArray(e.adoptedStyleSheets))
    e.adoptedStyleSheets = [...e.adoptedStyleSheets, t];
  else {
    const n = document.createElement("style");
    n.textContent = a, e.appendChild(n);
  }
}
function Qr(e) {
  const { component: t, styles: a, onHassChange: n, cardSize: o = 4, getStubConfig: s } = e, i = Pn(a);
  class l extends HTMLElement {
    constructor() {
      super(), this._shadowRoot = this.attachShadow({ mode: "open" }), zn(this._shadowRoot, i, a), this._appContainer = document.createElement("div"), this._appContainer.className = "ha-react-app-root w-full min-h-full dark", this._portalContainer = document.createElement("div"), this._portalContainer.className = "ha-react-portal-root dark", this._shadowRoot.appendChild(this._appContainer), this._shadowRoot.appendChild(this._portalContainer);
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
      this._root || (this._root = Dn(this._appContainer)), this._syncTheme(), this._render();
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
        /* @__PURE__ */ r(Rn, { name: m, children: /* @__PURE__ */ r(Vn, { container: this._portalContainer, children: /* @__PURE__ */ r(t, { ...d }) }) })
      );
    }
  }
  return l;
}
const cr = (e) => {
  let t;
  const a = /* @__PURE__ */ new Set(), n = (d, m) => {
    const h = typeof d == "function" ? d(t) : d;
    if (!Object.is(h, t)) {
      const p = t;
      t = m ?? (typeof h != "object" || h === null) ? h : Object.assign({}, t, h), a.forEach((u) => u(t, p));
    }
  }, o = () => t, l = { setState: n, getState: o, getInitialState: () => c, subscribe: (d) => (a.add(d), () => a.delete(d)) }, c = t = e(n, o, l);
  return l;
}, Bn = ((e) => e ? cr(e) : cr), Hn = (e) => e;
function En(e, t = Hn) {
  const a = J.useSyncExternalStore(
    e.subscribe,
    J.useCallback(() => t(e.getState()), [e, t]),
    () => t(e.getInitialState())
  );
  return J.useDebugValue(a), a;
}
const dr = (e) => {
  const t = Bn(e), a = (n) => En(t, n);
  return Object.assign(a, t), a;
}, On = ((e) => e ? dr(e) : dr);
function Zr(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown") return null;
  const t = typeof e == "number" ? Math.floor(e) : parseInt(String(e), 10);
  if (isNaN(t) || t < 0) return null;
  const a = Math.floor(t / 86400), n = Math.floor(t % 86400 / 3600), o = Math.floor(t % 3600 / 60), s = t % 60, i = [];
  return a > 0 && i.push(`${a}d`), (n > 0 || a > 0) && i.push(`${n}h`), (o > 0 || n > 0 || a > 0) && i.push(`${o}m`), i.push(`${s}s`), i.join(" ");
}
function Lt(e, t) {
  if (!e || !t) return !1;
  const a = e.replace(/^v/, "").split("(")[0].trim(), n = t.replace(/^v/, "").split("(")[0].trim();
  return !a || !n || a === "unknown" || n === "unknown" || a.startsWith("202") ? !1 : a !== n;
}
function _t(e) {
  return {
    mitsubishi: "Mitsubishi Electric (CN105)",
    daikin: "Daikin (S21)",
    midea: "Midea / Carrier / Pioneer",
    panasonic: "Panasonic (CZ-TACG1)",
    hisense: "Hisense (UART)"
  }[e.toLowerCase()] || e.replace(/_/g, " ").replace(/\b\w/g, (a) => a.toUpperCase());
}
function Jr(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { bars: 0, label: "", raw: null, color: "text-ha-muted" };
  const t = String(e), a = typeof e == "number" ? e : parseInt(t, 10);
  return isNaN(a) ? { bars: 0, label: "", raw: null, color: "text-ha-muted" } : a >= -60 ? { bars: 4, label: `${a} dBm (Excellent)`, raw: `${a} dBm`, color: "text-emerald-400" } : a >= -70 ? { bars: 3, label: `${a} dBm (Good)`, raw: `${a} dBm`, color: "text-emerald-400" } : a >= -80 ? { bars: 2, label: `${a} dBm (Fair)`, raw: `${a} dBm`, color: "text-amber-400" } : { bars: 1, label: `${a} dBm (Weak)`, raw: `${a} dBm`, color: "text-rose-400" };
}
function jn(e, t) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { status: "normal", label: "", volts: null, badgeClass: "text-ha-muted" };
  const a = typeof e == "number" ? e : parseFloat(String(e));
  return isNaN(a) ? { status: "normal", label: "", volts: null, badgeClass: "text-ha-muted" } : t ? { status: "critical", label: "Fault", volts: a, badgeClass: "text-rose-400 font-bold" } : a >= 3.15 && a <= 3.45 ? { status: "normal", label: "OK", volts: a, badgeClass: "text-emerald-400 font-semibold" } : a >= 3 && a <= 3.6 ? { status: "warning", label: "Fault", volts: a, badgeClass: "text-rose-400 font-bold" } : a < 1 ? { status: "warning", label: "Bench", volts: a, badgeClass: "text-amber-400" } : { status: "critical", label: "Fault", volts: a, badgeClass: "text-rose-400 font-bold" };
}
function Vt(e, t, a = {}) {
  const { withRelative: n = !1, withDatePrefix: o = !1, fallback: s = null } = a;
  if (!e) return s;
  try {
    const i = new Date(e);
    if (isNaN(i.getTime())) return s || e;
    const l = t?.locale, c = l?.time_zone || t?.config?.time_zone || void 0, d = l?.language || void 0, m = l?.time_format, h = {
      timeZone: c,
      hour: m === "12" ? "numeric" : "2-digit",
      minute: "2-digit",
      second: "2-digit"
    };
    m === "12" ? h.hour12 = !0 : m === "24" && (h.hourCycle = "h23");
    const u = new Intl.DateTimeFormat(d, h).format(i), f = Date.now() - i.getTime(), b = Math.max(0, Math.floor(f / 1e3));
    let v = "";
    b < 60 ? v = "just now" : b < 3600 ? v = `${Math.floor(b / 60)}m ago` : b < 86400 ? v = `${Math.floor(b / 3600)}h ago` : v = `${Math.floor(b / 86400)}d ago`;
    let _ = "";
    if (o) {
      const g = new Intl.DateTimeFormat(d, {
        timeZone: c,
        year: "numeric",
        month: "numeric",
        day: "numeric"
      }), N = g.format(i), $ = g.format(/* @__PURE__ */ new Date());
      if (N === $)
        _ = "Today at ";
      else {
        const A = new Date(Date.now() - 864e5), k = g.format(A);
        N === k ? _ = "Yesterday at " : _ = `${new Intl.DateTimeFormat(d, {
          timeZone: c,
          month: "short",
          day: "numeric"
        }).format(i)}, `;
      }
    }
    const y = `${_}${u}`;
    return n ? `${y} (${v})` : y;
  } catch {
    return s || e;
  }
}
function mr(e) {
  if (e === 0) return "0 Bytes";
  const t = 1024, a = ["Bytes", "KB", "MB"], n = Math.floor(Math.log(e) / Math.log(t));
  return `${parseFloat((e / Math.pow(t, n)).toFixed(2))} ${a[n]}`;
}
function Pe(e) {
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
  const o = t.match(/^[0-9a-fA-F]{7,}/);
  if (o) {
    const s = o[0].slice(0, 7).toLowerCase();
    return a ? `${s}-dirty` : s;
  }
  if (/^[0-9a-fA-F]{4,7}$/.test(t)) {
    const s = t.toLowerCase();
    return a ? `${s}-dirty` : s;
  }
}
function ea(e, t) {
  if (e == null || e === "" || e === "unknown" || e === "—")
    return null;
  let a = null;
  if (typeof e == "number" && e > 0) {
    const o = e < 1e11 ? e * 1e3 : e;
    try {
      a = new Date(o).toISOString();
    } catch {
      return null;
    }
  } else if (typeof e == "string") {
    const o = Number(e);
    if (!isNaN(o) && o > 1e8) {
      const s = o < 1e11 ? o * 1e3 : o;
      try {
        a = new Date(s).toISOString();
      } catch {
        a = e;
      }
    } else
      a = e;
  }
  if (!a) return null;
  const n = Vt(a, t, {
    withDatePrefix: !0
  });
  if (n && n !== a)
    return n;
  try {
    const o = new Date(a);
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
function j(e) {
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
function wt(e) {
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
function ta(e, t) {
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
function Un(e) {
  const t = e || {}, a = U(t.board_rev) || U(t.hw_rev), o = U(t.identity_status) === "genuine_calibrated", s = U(t.commit) || U(t.git_commit), i = typeof t.official_build == "boolean" ? t.official_build : void 0, l = i === !1 ? !0 : typeof t.is_community == "boolean" ? t.is_community : typeof t.community == "boolean" ? t.community : void 0, c = U(t.channel) ?? U(t.release_channel), d = {
    identitySource: wt(t.identity_source),
    hwSku: ta(t.hw_sku, a),
    mfgBatch: U(t.mfg_batch),
    identityCrc: U(t.identity_crc),
    calVrefMv: j(t.cal_vref) ?? j(t.cal_vref_mv),
    adcDivider: j(t.adc_divider),
    boardRev: a,
    flashSizeMb: j(t.flash_size_mb),
    commitHash: Pe(s),
    buildTime: j(t.build_time) ?? j(t.compile_time) ?? j(t.compilation_time),
    isSigned: o,
    officialBuild: i,
    isCommunity: l,
    channel: c
  }, m = {
    runningSlot: U(t.running_slot) || U(t.active_slot) || U(t.slot),
    targetSlot: U(t.target_slot),
    otaState: U(t.ota_state),
    flashStatus: t.flash_status,
    rollbackReason: U(t.reason) || U(t.rollback_reason),
    revertedSlot: U(t.reverted_slot),
    attemptedVersion: U(t.attempted_version),
    officialBuild: i
  }, h = j(t.cold_voltage), p = j(t.v_cold_mv), u = h !== void 0 ? h : p !== void 0 ? p / 1e3 : void 0, f = U(t.hvac_lib_version) || U(t.driver_lib), b = U(t.hvac_driver) || U(t.driver_name), v = {
    supplyVoltage: j(t.supply_voltage),
    coldVoltage: u,
    voltageDipMv: j(t.voltage_dip_mv),
    powerFault: typeof t.power_fault == "boolean" ? t.power_fault : void 0,
    brownouts: j(t.brownouts),
    internalTempC: j(t.internal_temp_c),
    freeHeapKb: j(t.free_heap_kb),
    minHeapKb: j(t.min_heap_kb),
    cableDisconnected: typeof t.cable_disconnected == "boolean" ? t.cable_disconnected : void 0,
    polarityReversed: typeof t.polarity_reversed == "boolean" ? t.polarity_reversed : void 0,
    hvacOnline: typeof t.hvac_online == "boolean" ? t.hvac_online : void 0,
    latencyMs: j(t.latency_ms),
    framingErrors: j(t.framing_errors),
    parityErrors: j(t.parity_errors),
    fifoOverflows: j(t.fifo_overflows),
    busStatus: U(t.bus_status),
    baud: j(t.baud),
    profileMismatch: typeof t.profile_mismatch == "boolean" ? t.profile_mismatch : void 0,
    safeRecovery: typeof t.safe_recovery == "boolean" ? t.safe_recovery : void 0,
    unstableBoots: j(t.unstable_boots),
    hvacLibVersion: f,
    hvacDriver: b,
    outdoorTempC: j(t.outdoor_temp_c),
    compressorHz: j(t.compressor_frequency),
    wifiRssi: j(t.wifi_rssi) ?? j(t.initial_rssi),
    uptimeSeconds: j(t.uptime_s),
    officialBuild: i,
    isCommunity: l,
    channel: c
  };
  return {
    static: d,
    ota: m,
    live: v,
    raw: t
  };
}
async function K(e, t) {
  if (!e?.connection) return null;
  try {
    return await e.connection.sendMessagePromise(t);
  } catch (a) {
    return a?.code === "unknown_command" ? console.debug(`WebSocket RPC endpoint [${t.type}] not registered on backend.`) : console.error(`WebSocket RPC failed [${t.type}]:`, a), null;
  }
}
function De(e) {
  return {
    ...e,
    telemetry: Un(e.advanced_telemetry)
  };
}
function ur(e, t, a) {
  const n = { ...t }, o = { ...a };
  for (const s of e) {
    n[s.node_id] === void 0 && s.brand && (n[s.node_id] = s.brand);
    const i = s.latest_version || s.installed_version;
    o[s.node_id] === void 0 && i && (o[s.node_id] = i);
  }
  return { brands: n, versions: o };
}
const ke = /* @__PURE__ */ new Map(), In = (e, t) => ({
  fleetNodes: [],
  unmanagedCandidates: [],
  fleetSummary: null,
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
          if (!(!s || !s.event))
            switch (s.event) {
              case "snapshot":
              case "fleet_updated": {
                const i = s.data, c = (i?.managed_nodes || s.managed_nodes || []).map(De), d = i?.unmanaged_candidates || s.unmanaged_candidates || [], m = i?.summary || null;
                e((h) => {
                  const { brands: p, versions: u } = ur(
                    c,
                    h.selectedBrands,
                    h.selectedVersions
                  );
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
                const { node_id: i, entry_id: l, in_progress: c, progress: d, status: m, state: h, flash_status: p } = s.data, u = c === !1 || h === "completed" || h === "failed";
                e((f) => ({
                  fleetNodes: f.fleetNodes.map((b) => b.node_id === i || l && b.entry_id === l || b.clean_mac && i && i.includes(b.clean_mac) ? {
                    ...b,
                    ota_in_progress: !u && !!c,
                    ota_state: h || b.ota_state,
                    ota_progress: d,
                    status_message: m,
                    // flash_status is STRICTLY event-driven from backend — never inferred on the frontend.
                    // Only update if the backend explicitly sends a value in this ota_progress payload.
                    flash_status: p ?? b.flash_status
                  } : b)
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
                const i = De(s.data.node);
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
                    (d) => d.node_id === i || d.entry_id === i ? De({ ...d, advanced_telemetry: l }) : d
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
  fetchFleet: async (a = !1) => {
    const { hass: n } = t();
    if (!n) return;
    a || e({ isLoading: !0 });
    const o = await K(n, {
      type: "linkerlabs/fleet/get_devices"
    });
    if (o) {
      const i = (o.managed_nodes || []).map(De), l = o.unmanaged_candidates || [], c = o.summary || null;
      e((d) => {
        const { brands: m, versions: h } = ur(
          i,
          d.selectedBrands,
          d.selectedVersions
        );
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
    const { hass: a, fetchFleet: n } = t();
    if (a) {
      e({ isRefreshing: !0 });
      try {
        await K(a, { type: "linkerlabs/fleet/refresh" }), await K(a, { type: "linkerlabs/fleet/probe_node" }), await n(!0);
      } catch (o) {
        console.error("Fleet refresh failed:", o);
      } finally {
        e({ isRefreshing: !1 });
      }
    }
  },
  probeNode: async (a) => {
    const { hass: n, fetchFleet: o } = t();
    if (!n) return;
    const s = {
      type: "linkerlabs/fleet/probe_node"
    };
    a && (s.entry_id = a), await K(n, s), await o(!0);
  },
  restartNode: async (a) => {
    const { hass: n } = t();
    return n ? (await K(n, {
      type: "linkerlabs/fleet/restart_node",
      entry_id: a
    }))?.success ?? !1 : !1;
  },
  adoptCandidate: async (a) => {
    const { hass: n, unmanagedCandidates: o, fetchFleet: s } = t(), i = o.find(
      (c) => c.entry_id === a || c.mac === a
    );
    if (!i || !n) return !1;
    const l = await K(n, {
      type: "linkerlabs/fleet/adopt_node",
      candidate_id: i.entry_id,
      entry_id: i.entry_id,
      mac: i.mac,
      host: i.host
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  requestDiagnostics: async (a, n) => {
    const { minIntervalMs: o = 0, timeout: s = 4, subpath: i = "live" } = n || {}, l = t(), c = l.fleetNodes.find(
      (f) => f.entry_id === a || f.node_id === a
    ), d = c?.node_id || a, m = c?.entry_id || a, h = l.telemetryTimestamps[m] || l.telemetryTimestamps[d] || 0;
    if (o > 0 && Date.now() - h < o && c?.advanced_telemetry && Object.keys(c.advanced_telemetry).length > 0)
      return c.advanced_telemetry;
    const p = ke.get(m) || ke.get(d);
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
        const { hass: f } = t(), b = new Promise((y, g) => {
          setTimeout(() => g(new Error("Telemetry request timeout")), (s + 2) * 1e3);
        }), v = K(f, {
          type: "linkerlabs/node/request_diagnostics",
          entry_id: m,
          timeout: s,
          subpath: i
        }), _ = await Promise.race([v, b]);
        if (_?.diagnostics) {
          const y = Date.now();
          return e((g) => ({
            telemetryTimestamps: {
              ...g.telemetryTimestamps,
              [m]: y,
              [d]: y
            },
            fleetNodes: g.fleetNodes.map(
              (N) => N.entry_id === m || N.node_id === d ? De({ ...N, advanced_telemetry: { ...N.advanced_telemetry || {}, ..._.diagnostics } }) : N
            )
          })), _.diagnostics;
        }
        return null;
      } catch {
        return null;
      } finally {
        ke.delete(m), ke.delete(d), e((f) => ({
          isFetchingTelemetry: {
            ...f.isFetchingTelemetry,
            [m]: !1,
            [d]: !1
          }
        }));
      }
    })();
    return ke.set(m, u), ke.set(d, u), u;
  },
  setVerboseDebug: async (a, n) => {
    const { hass: o, fleetNodes: s } = t(), i = s.find(
      (d) => d.entry_id === a || d.node_id === a
    ), l = i?.node_id || a, c = i?.entry_id || a;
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
      const d = await K(o, {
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
  focusNode: async (a) => {
    const { hass: n } = t();
    if (n)
      try {
        await K(n, {
          type: "linkerlabs/fleet/focus_node",
          node_id: a
        });
      } catch {
      }
  },
  saveNodeMetadata: async (a, n) => {
    const { hass: o } = t();
    return (await K(o, {
      type: "linkerlabs/node/save_metadata",
      entry_id: a,
      ...n
    }))?.success ? (e((i) => ({
      fleetNodes: i.fleetNodes.map(
        (l) => l.entry_id === a || l.node_id === a ? { ...l, ...n } : l
      )
    })), !0) : !1;
  }
}), qn = (e, t) => ({
  selectedBrands: {},
  selectedVersions: {},
  submitting: {},
  errors: {},
  changelogCache: {},
  setSelectedBrand: (a, n) => {
    e((o) => {
      const i = { selectedBrands: { ...o.selectedBrands, [a]: n } }, l = o.fleetNodes.find(
        (c) => c.node_id === a || c.clean_mac === a || c.entry_id === a
      );
      if (l) {
        const c = n.toLowerCase(), d = l.brand_available_versions?.[c], m = d && d.length > 0 ? d : c === (l.brand ? l.brand.toLowerCase() : "") ? l.available_versions : [];
        m.length > 0 && (i.selectedVersions = {
          ...o.selectedVersions,
          [a]: m[0]
        });
      }
      return i;
    });
  },
  setSelectedVersion: (a, n) => {
    e((o) => ({
      selectedVersions: { ...o.selectedVersions, [a]: n }
    }));
  },
  flashNode: async (a) => {
    const { hass: n, selectedBrands: o, selectedVersions: s, fetchFleet: i } = t();
    if (!n?.connection) return;
    const l = o[a.node_id] || a.brand, c = s[a.node_id] || a.latest_version;
    e((d) => ({
      submitting: {
        ...d.submitting,
        [a.node_id]: !0,
        [a.entry_id]: !0
      },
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
      const m = d instanceof Error ? d.message : String(d);
      e((h) => ({
        errors: { ...h.errors, [a.node_id]: m }
      }));
    } finally {
      e((d) => ({
        submitting: {
          ...d.submitting,
          [a.node_id]: !1,
          [a.entry_id]: !1
        }
      }));
    }
  },
  flashEntity: async (a, n, o) => {
    const { hass: s } = t();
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
    const { hass: n, fleetNodes: o, fetchFleet: s } = t(), i = o.find(
      (c) => c.node_id === a || c.entry_id === a
    );
    if (!i || !n) return !1;
    const l = await K(n, {
      type: "linkerlabs/fleet/rollback_node",
      entry_id: i.entry_id,
      node_id: i.node_id
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  dismissRollbackAlert: async (a) => {
    const { hass: n, fleetNodes: o, fetchFleet: s } = t(), i = o.find(
      (c) => c.node_id === a || c.entry_id === a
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
    const l = await K(n, {
      type: "linkerlabs/fleet/dismiss_rollback_alert",
      entry_id: i.entry_id,
      node_id: i.node_id
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  cancelFlash: async (a) => {
    const { hass: n, fleetNodes: o, fetchFleet: s } = t(), i = o.find(
      (c) => c.node_id === a || c.entry_id === a
    );
    if (!i || !n) return !1;
    const l = await K(n, {
      type: "linkerlabs/fleet/cancel_flash",
      entry_id: i.entry_id,
      node_id: i.node_id
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  batchFlash: async (a, n, o) => {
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
      await K(s, {
        type: "linkerlabs/fleet/batch_flash",
        node_ids: d,
        target_version: a,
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
  getReleaseNotes: async (a, n) => {
    const { hass: o, changelogCache: s } = t(), i = a || "latest", l = n ? `${n}/${i}` : i;
    if (s[l])
      return s[l];
    const c = await K(o, {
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
}), Wn = (e, t) => ({
  subscribeTerminal: async (a, n, o, s) => {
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
          entry_id: a
        }
      );
    } catch (l) {
      const c = l instanceof Error ? l.message : String(l);
      return s?.("error", c), () => {
      };
    }
  },
  sendTerminalData: async (a, n) => (await K(t().hass, {
    type: "linkerlabs/terminal/send",
    entry_id: a,
    data: n
  }))?.success ?? !1
}), Kn = (e, t) => ({
  expandedNodes: /* @__PURE__ */ new Set(),
  searchQuery: "",
  filterStatus: "all",
  activeModal: { type: null, node: null },
  mockAllUpdatesAvailable: !1,
  setSearchQuery: (a) => e({ searchQuery: a }),
  setFilterStatus: (a) => e({ filterStatus: a }),
  toggleMockAllUpdates: () => e((a) => ({ mockAllUpdatesAvailable: !a.mockAllUpdatesAvailable })),
  toggleAccordion: (a) => {
    const { expandedNodes: n, fleetNodes: o, probeNode: s } = t(), i = new Set(n);
    if (i.has(a))
      i.delete(a);
    else {
      i.add(a);
      const l = o.find((c) => c.node_id === a);
      l && l.is_online && s(l.entry_id);
    }
    e({ expandedNodes: i });
  },
  expandAll: () => {
    const { fleetNodes: a, focusNode: n } = t();
    e({ expandedNodes: new Set(a.map((o) => o.node_id)) }), n(null);
  },
  collapseAll: () => {
    const { focusNode: a } = t();
    e({ expandedNodes: /* @__PURE__ */ new Set() }), a(null);
  },
  setActiveModal: (a, n = null, o) => {
    e({ activeModal: { type: a, node: n ?? null, targetVersion: o } });
  }
}), w = On((e, t, a) => ({
  hass: null,
  setHass: (n) => {
    e({ hass: n });
  },
  ...In(e, t),
  ...qn(e, t),
  ...Wn(e, t),
  ...Kn(e, t)
}));
function ra(e, t) {
  const n = w((o) => o.hass);
  return re(() => {
    const o = e.is_online !== !1, s = e.advanced_telemetry || {}, i = s.supply_voltage != null ? Number(s.supply_voltage) : null, l = i == null, c = o && s.power_fault === !0, d = jn(i, c), m = i != null ? `${i.toFixed(2)} V` : null, h = s.bus_status, p = typeof s.cable_disconnected == "boolean" || typeof s.polarity_reversed == "boolean" || !!h, u = o && (s.cable_disconnected === !0 || h === "cable_disconnected"), f = o && (s.polarity_reversed === !0 || h === "polarity_inverted"), b = o && (s.safe_recovery === !0 || h === "safe_recovery"), v = o && h === "boot_grace", _ = s.hvac_lib_version || s.driver_lib, y = s.hvac_driver || s.driver_name, g = y ? `${y}${_ ? ` (v${_})` : ""}` : _ ? `v${_}` : null, N = o && p && !u && !f && !b && !v, $ = s.reset_reason || null, A = s.boot_count != null ? String(s.boot_count) : null, k = s.running_slot || e.active_slot || null, T = s.internal_temp_c != null ? `${Number(s.internal_temp_c).toFixed(1)} °C` : null, B = s.free_heap_kb != null ? Math.round(Number(s.free_heap_kb)) : null, M = s.min_heap_kb != null ? Math.round(Number(s.min_heap_kb)) : null, D = s.outdoor_temp_c != null ? `${Number(s.outdoor_temp_c).toFixed(1)}°C` : null, C = s.compressor_frequency != null ? `${Math.round(Number(s.compressor_frequency))} Hz` : null, F = s.wifi_rssi == null && s.initial_rssi == null, H = s.wifi_rssi ?? s.initial_rssi ?? null, x = Jr(H), L = s.uptime_s != null ? s.uptime_s : null, X = Zr(L), W = [];
    return c && W.push("24VAC / 3V3 Rail Power Fault Detected"), u && W.push("HVAC Comm Cable Disconnected or Silent"), f && W.push("HVAC UART Bus Polarity Reversed"), b && W.push(`Safe Recovery: HVAC Bus Isolated (${s.unstable_boots || 3} Crashes)`), {
      voltage: {
        raw: m,
        volts: d.volts,
        isFault: c,
        isFallback: l,
        health: d
      },
      bus: {
        hasBusInfo: p,
        cableDisconnected: u,
        polarityReversed: f,
        safeRecovery: b,
        port: g,
        isHealthy: N
      },
      silicon: {
        resetReason: $,
        bootCount: A,
        activeSlot: k,
        dieTemp: T,
        freeHeapKb: B,
        minHeapKb: M
      },
      hvac: {
        outdoorTemp: D,
        compressorHz: C
      },
      network: {
        wifiSignal: x,
        uptime: X,
        host: e.host,
        port: e.ota_port,
        isWifiFallback: F
      },
      hasAlert: W.length > 0,
      alertMessages: W
    };
  }, [e, n]);
}
function Rt(e, t) {
  const a = w((d) => d.mockAllUpdatesAvailable), n = typeof e == "object" && e !== null ? e.installed_version : e, o = typeof e == "object" && e !== null ? e.latest_version : t, s = Lt(n, o), i = !!a;
  return {
    hasUpdate: i || s,
    isRealUpdate: s,
    isMocked: i,
    targetVersion: s ? o || "" : i ? "v0.2.0-preview" : o || ""
  };
}
function hr(e, t, a) {
  if (a) return !0;
  const n = typeof e == "object" && e !== null ? e.installed_version : e, o = typeof e == "object" && e !== null ? e.latest_version : t;
  return Lt(n, o);
}
function aa(e) {
  var t, a, n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var o = e.length;
    for (t = 0; t < o; t++) e[t] && (a = aa(e[t])) && (n && (n += " "), n += a);
  } else for (a in e) e[a] && (n && (n += " "), n += a);
  return n;
}
function na() {
  for (var e, t, a = 0, n = "", o = arguments.length; a < o; a++) (e = arguments[a]) && (t = aa(e)) && (n && (n += " "), n += t);
  return n;
}
const pr = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, fr = na, oa = (e, t) => (a) => {
  var n;
  if (t?.variants == null) return fr(e, a?.class, a?.className);
  const { variants: o, defaultVariants: s } = t, i = Object.keys(o).map((d) => {
    const m = a?.[d], h = s?.[d];
    if (m === null) return null;
    const p = pr(m) || pr(h);
    return o[d][p];
  }), l = a && Object.entries(a).reduce((d, m) => {
    let [h, p] = m;
    return p === void 0 || (d[h] = p), d;
  }, {}), c = t == null || (n = t.compoundVariants) === null || n === void 0 ? void 0 : n.reduce((d, m) => {
    let { class: h, className: p, ...u } = m;
    return Object.entries(u).every((f) => {
      let [b, v] = f;
      return Array.isArray(v) ? v.includes({
        ...s,
        ...l
      }[b]) : {
        ...s,
        ...l
      }[b] === v;
    }) ? [
      ...d,
      h,
      p
    ] : d;
  }, []);
  return fr(e, i, c, a?.class, a?.className);
};
function S(...e) {
  return na(e);
}
const Gn = oa(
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
function ee({ className: e, variant: t, ...a }) {
  return /* @__PURE__ */ r("div", { className: S(Gn({ variant: t }), e), ...a });
}
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Yn = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), sa = (...e) => e.filter((t, a, n) => !!t && t.trim() !== "" && n.indexOf(t) === a).join(" ").trim();
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Xn = {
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
const Qn = Y(
  ({
    color: e = "currentColor",
    size: t = 24,
    strokeWidth: a = 2,
    absoluteStrokeWidth: n,
    className: o = "",
    children: s,
    iconNode: i,
    ...l
  }, c) => ne(
    "svg",
    {
      ref: c,
      ...Xn,
      width: t,
      height: t,
      stroke: e,
      strokeWidth: n ? Number(a) * 24 / Number(t) : a,
      className: sa("lucide", o),
      ...l
    },
    [
      ...i.map(([d, m]) => ne(d, m)),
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
const R = (e, t) => {
  const a = Y(
    ({ className: n, ...o }, s) => ne(Qn, {
      ref: s,
      iconNode: t,
      className: sa(`lucide-${Yn(e)}`, n),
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
const Zn = [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
], ye = R("Activity", Zn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jn = [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
], ia = R("ArrowDown", Jn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const eo = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m4.9 4.9 14.2 14.2", key: "1m5liu" }]
], to = R("Ban", eo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ro = [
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
], ao = R("Bug", ro);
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
], oo = R("Cable", no);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const so = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], _e = R("Check", so);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const io = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], Pt = R("ChevronDown", io);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const lo = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]], co = R("ChevronUp", lo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mo = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
], zt = R("CircleAlert", mo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const uo = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m16 12-4-4-4 4", key: "177agl" }],
  ["path", { d: "M12 16V8", key: "1sbj14" }]
], ho = R("CircleArrowUp", uo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const po = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], ue = R("CircleCheck", po);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fo = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]], br = R("Circle", fo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bo = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
], la = R("Clock", bo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const go = [
  ["path", { d: "M12 13v8", key: "1l5pq0" }],
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }]
], ca = R("CloudUpload", go);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xo = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], Bt = R("Copy", xo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vo = [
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
], Fe = R("Cpu", vo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yo = [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
  ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }]
], _o = R("Download", yo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wo = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
], Te = R("FileText", wo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ko = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M12 12v6", key: "3ahymv" }],
  ["path", { d: "m15 15-3-3-3 3", key: "15xj92" }]
], kt = R("FileUp", ko);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const No = [
  ["line", { x1: "6", x2: "6", y1: "3", y2: "15", key: "17qcm7" }],
  ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["path", { d: "M18 9a9 9 0 0 1-9 9", key: "n2h4wq" }]
], Co = R("GitBranch", No);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const So = [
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
], da = R("HardDrive", So);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ao = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
], $o = R("History", Ao);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Mo = [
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
], ze = R("Layers", Mo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fo = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]], se = R("LoaderCircle", Fo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const To = [
  ["polyline", { points: "15 3 21 3 21 9", key: "mznyad" }],
  ["polyline", { points: "9 21 3 21 3 15", key: "1avn1i" }],
  ["line", { x1: "21", x2: "14", y1: "3", y2: "10", key: "ota7mn" }],
  ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]
], Do = R("Maximize2", To);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Lo = [
  ["polyline", { points: "4 14 10 14 10 20", key: "11kfnr" }],
  ["polyline", { points: "20 10 14 10 14 4", key: "rlmsce" }],
  ["line", { x1: "14", x2: "21", y1: "10", y2: "3", key: "o5lafz" }],
  ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]
], Vo = R("Minimize2", Lo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ro = [
  ["path", { d: "M12 16h.01", key: "1drbdi" }],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  [
    "path",
    {
      d: "M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z",
      key: "1fd625"
    }
  ]
], Ce = R("OctagonAlert", Ro);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Po = [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
], zo = R("Pause", Po);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Bo = [["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]], Ho = R("Play", Bo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Eo = [
  ["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", key: "1vaf9d" }],
  ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", key: "u1ii0m" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", key: "1j5fej" }],
  ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", key: "10b0cb" }]
], Oo = R("Radio", Eo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jo = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], ma = R("RefreshCw", jo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Uo = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], ua = R("RotateCcw", Uo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Io = [
  ["path", { d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8", key: "1p45f6" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }]
], qo = R("RotateCw", Io);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Wo = [
  [
    "path",
    {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
], Ko = R("Save", Wo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Go = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
], Ht = R("Search", Go);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Yo = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
], Xo = R("Send", Yo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qo = [
  [
    "path",
    {
      d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
      key: "1qme2f"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], ha = R("Settings", Qo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zo = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  ["path", { d: "M12 16h.01", key: "1drbdi" }]
], pa = R("ShieldAlert", Zo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jo = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], $e = R("ShieldCheck", Jo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const es = [
  ["line", { x1: "4", x2: "4", y1: "21", y2: "14", key: "1p332r" }],
  ["line", { x1: "4", x2: "4", y1: "10", y2: "3", key: "gb41h5" }],
  ["line", { x1: "12", x2: "12", y1: "21", y2: "12", key: "hf2csr" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "3", key: "1kfi7u" }],
  ["line", { x1: "20", x2: "20", y1: "21", y2: "16", key: "1lhrwl" }],
  ["line", { x1: "20", x2: "20", y1: "12", y2: "3", key: "16vvfq" }],
  ["line", { x1: "2", x2: "6", y1: "14", y2: "14", key: "1uebub" }],
  ["line", { x1: "10", x2: "14", y1: "8", y2: "8", key: "1yglbp" }],
  ["line", { x1: "18", x2: "22", y1: "16", y2: "16", key: "1jxqpz" }]
], ts = R("SlidersVertical", es);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rs = [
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
], Et = R("Sparkles", rs);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const as = [
  ["polyline", { points: "4 17 10 11 4 5", key: "akl6gq" }],
  ["line", { x1: "12", x2: "20", y1: "19", y2: "19", key: "q2wloq" }]
], Ot = R("Terminal", as);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ns = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
], os = R("Trash2", ns);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ss = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
], He = R("TriangleAlert", ss);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const is = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 5.17-2.69", key: "1dl1wf" }],
  ["path", { d: "M19 12.859a10 10 0 0 0-2.007-1.523", key: "4k23kn" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 4.177-2.643", key: "1grhjp" }],
  ["path", { d: "M22 8.82a15 15 0 0 0-11.288-3.764", key: "z3jwby" }],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
], ls = R("WifiOff", is);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const cs = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
], ds = R("Wifi", cs);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ms = [
  ["line", { x1: "3", x2: "21", y1: "6", y2: "6", key: "4m8b97" }],
  ["path", { d: "M3 12h15a3 3 0 1 1 0 6h-4", key: "1cl7v7" }],
  ["polyline", { points: "16 16 14 18 16 20", key: "1jznyi" }],
  ["line", { x1: "3", x2: "10", y1: "18", y2: "18", key: "1h33wv" }]
], us = R("WrapText", ms);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hs = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], Ee = R("X", hs);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ps = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
], jt = R("Zap", ps), Oe = Y(
  ({ className: e, variant: t = "default", padding: a = "default", ...n }, o) => {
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
    return /* @__PURE__ */ r(
      "div",
      {
        ref: o,
        className: S(
          "rounded-xl border transition-all font-sans",
          s[t],
          i[a],
          e
        ),
        ...n
      }
    );
  }
);
Oe.displayName = "OpenCard";
const fs = ({
  icon: e,
  title: t,
  subtitle: a,
  actions: n,
  className: o,
  onClick: s
}) => /* @__PURE__ */ r(
  "div",
  {
    onClick: s,
    className: S(
      "flex items-center justify-between gap-3 select-none",
      s && "cursor-pointer hover:opacity-90 transition-opacity",
      o
    ),
    children: [
      /* @__PURE__ */ r("div", { className: "flex items-center gap-3 min-w-0 flex-1", children: [
        e && /* @__PURE__ */ r("div", { className: "shrink-0", children: e }),
        /* @__PURE__ */ r("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ r("div", { className: "text-sm sm:text-base font-semibold text-ha-text tracking-tight truncate", children: t }),
          a && /* @__PURE__ */ r("div", { className: "text-[11px] sm:text-xs text-ha-muted mt-0.5 truncate", children: a })
        ] })
      ] }),
      n && /* @__PURE__ */ r("div", { className: "flex items-center gap-2 shrink-0", children: n })
    ]
  }
), Nt = ({
  icon: e,
  title: t,
  badge: a,
  actions: n,
  className: o
}) => /* @__PURE__ */ r(
  "div",
  {
    className: S(
      "flex items-center justify-between gap-2 mb-2.5 select-none",
      o
    ),
    children: [
      /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5 text-xs font-bold text-ha-muted uppercase tracking-wider", children: [
        e,
        /* @__PURE__ */ r("span", { children: t }),
        a
      ] }),
      n && /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: n })
    ]
  }
);
function nt(e) {
  return e == null || e === "" || e === "unknown" || e === "None" || e === "—" || e === "N/A" || typeof e == "number" && isNaN(e);
}
const G = ({
  value: e,
  format: t,
  unit: a,
  placeholder: n = "—",
  isMismatch: o = !1,
  mismatchReason: s,
  className: i,
  placeholderClassName: l,
  title: c
}) => {
  if (nt(e))
    return /* @__PURE__ */ r(
      "span",
      {
        className: S("text-ha-muted/60 font-mono select-none tracking-widest", l, i),
        title: c || "No telemetry received from node",
        children: n
      }
    );
  const d = t ? t(e) : e;
  return nt(d) ? /* @__PURE__ */ r(
    "span",
    {
      className: S("text-ha-muted/60 font-mono select-none tracking-widest", l, i),
      title: c || "No telemetry received from node",
      children: n
    }
  ) : /* @__PURE__ */ r(
    "span",
    {
      className: S(
        "inline-flex items-center gap-1",
        o && "text-amber-400 font-semibold",
        i
      ),
      title: o ? s || "Telemetry mismatch detected" : c,
      children: [
        /* @__PURE__ */ r("span", { children: [
          d,
          a ? ` ${a}` : ""
        ] }),
        o && /* @__PURE__ */ r(
          "span",
          {
            className: "inline-block w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse shrink-0",
            title: s || "Mismatch detected"
          }
        )
      ]
    }
  );
}, pe = ({
  icon: e,
  label: t,
  value: a,
  format: n,
  unit: o,
  badge: s,
  subValue: i,
  className: l,
  variant: c = "default"
}) => /* @__PURE__ */ r(
  "div",
  {
    className: S(
      "rounded-xl border p-3 flex flex-col justify-between text-sm transition-colors shadow-xs",
      c === "default" ? "bg-ha-card border-white/[0.06] hover:border-white/[0.12]" : "bg-ha-card-subtle/50 border-white/[0.04] hover:border-white/[0.08]",
      l
    ),
    children: [
      /* @__PURE__ */ r("div", { className: "text-ha-muted text-xs font-medium flex items-center justify-between gap-1 mb-1", children: [
        /* @__PURE__ */ r("span", { className: "flex items-center gap-1.5 truncate", children: [
          e,
          /* @__PURE__ */ r("span", { className: "truncate", children: t })
        ] }),
        s
      ] }),
      /* @__PURE__ */ r("div", { className: "text-ha-text font-semibold text-sm truncate", children: Ae(a) && !o && !n ? a : /* @__PURE__ */ r(G, { value: a, format: n, unit: o }) }),
      i && /* @__PURE__ */ r("div", { className: "text-[11px] text-ha-muted font-mono truncate mt-0.5", children: i })
    ]
  }
), je = ({
  variant: e = "warning",
  icon: t,
  title: a,
  description: n,
  actions: o,
  className: s
}) => /* @__PURE__ */ r(
  "div",
  {
    className: S(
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
      /* @__PURE__ */ r("div", { className: "flex items-start gap-3 min-w-0", children: [
        t && /* @__PURE__ */ r("div", { className: "shrink-0 mt-0.5 sm:mt-0", children: t }),
        /* @__PURE__ */ r("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ r("div", { className: "text-sm font-semibold", children: a }),
          n && /* @__PURE__ */ r("div", { className: "text-xs opacity-90 mt-0.5", children: n })
        ] })
      ] }),
      o && /* @__PURE__ */ r("div", { className: "shrink-0 flex items-center gap-2 self-start sm:self-center", children: o })
    ]
  }
), fa = ({
  source: e = "telemetry",
  tooltip: t,
  className: a
}) => e === "telemetry" || e === "config" ? null : e === "entity" ? /* @__PURE__ */ r(
  "span",
  {
    className: S(
      "inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-sans font-medium uppercase tracking-wider bg-amber-500/10 text-amber-300 border border-amber-500/25 shrink-0 select-none cursor-help",
      a
    ),
    title: t || "Fallback: Sourced from Home Assistant periodic entity (not live RPC telemetry)",
    children: "HA Entity"
  }
) : e === "cached" ? /* @__PURE__ */ r(
  "span",
  {
    className: S(
      "inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-sans font-medium uppercase tracking-wider bg-ha-card-subtle text-ha-muted border border-ha-border shrink-0 select-none cursor-help",
      a
    ),
    title: t || "Cached: Sourced from previous telemetry snapshot",
    children: "Cached"
  }
) : null, bs = ({
  label: e,
  value: t,
  format: a,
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
  return /* @__PURE__ */ r(
    "div",
    {
      className: S(
        "flex items-center justify-between gap-2 text-[11px] leading-relaxed py-0.5 px-1 rounded hover:bg-white/[0.02] transition-colors",
        h
      ),
      title: m,
      children: [
        /* @__PURE__ */ r("span", { className: "text-ha-muted shrink-0 select-none", children: e }),
        /* @__PURE__ */ r("div", { className: "flex items-center justify-end gap-1.5 max-w-[70%]", children: [
          /* @__PURE__ */ r(
            "div",
            {
              className: S(
                "font-mono text-right truncate",
                p[l]
              ),
              children: Ae(t) && !n && !a ? t : /* @__PURE__ */ r(
                G,
                {
                  value: t,
                  format: a,
                  unit: n,
                  placeholder: i,
                  isMismatch: o,
                  mismatchReason: s
                }
              )
            }
          ),
          /* @__PURE__ */ r(fa, { source: c, tooltip: d })
        ] })
      ]
    }
  );
}, ba = ({
  isOnline: e,
  lastSeen: t,
  lastSeenFormatted: a,
  showBanner: n = !0,
  bannerMessage: o = "Device is offline — Hardware actions, telemetry, and differential flashing are paused.",
  className: s,
  children: i,
  ...l
}) => {
  const c = w((m) => m.hass), d = re(() => !t && !a ? null : Vt(t, c, {
    withRelative: !0,
    withDatePrefix: !0,
    fallback: a
  }), [t, a, c]);
  return /* @__PURE__ */ r("div", { className: S("relative space-y-3", s), ...l, children: [
    !e && n && /* @__PURE__ */ r("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-lg bg-ha-card-subtle/90 border border-ha-border text-xs text-ha-muted select-none animate-in fade-in-50 duration-150", children: [
      /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ r(ls, { className: "h-4 w-4 text-amber-400 shrink-0" }),
        /* @__PURE__ */ r("span", { className: "font-sans leading-relaxed", children: o })
      ] }),
      d && /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5 text-ha-muted shrink-0 font-mono text-[11px] bg-ha-card px-2.5 py-1 rounded-md border border-ha-border/70 self-start sm:self-auto", children: [
        /* @__PURE__ */ r(la, { className: "h-3 w-3 text-amber-400 shrink-0" }),
        /* @__PURE__ */ r("span", { children: [
          "Last seen: ",
          d
        ] })
      ] })
    ] }),
    /* @__PURE__ */ r(
      "div",
      {
        "data-device-offline": !e,
        className: S("transition-all duration-200", !e && "cursor-not-allowed"),
        children: i
      }
    )
  ] });
}, Ut = lt({}), gs = ({ open: e, onOpenChange: t, children: a }) => /* @__PURE__ */ r(Ut.Provider, { value: { open: e, onOpenChange: t }, children: a }), ga = Y(({ className: e, ...t }, a) => {
  const { onOpenChange: n } = ie(Ut);
  return /* @__PURE__ */ r(
    "div",
    {
      ref: a,
      onClick: () => n?.(!1),
      className: S(
        "fixed inset-0 z-50 bg-black/80 backdrop-blur-xs transition-opacity animate-in fade-in duration-150",
        e
      ),
      ...t
    }
  );
});
ga.displayName = "DialogOverlay";
const xs = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
  full: "max-w-6xl"
}, xa = Y(({ className: e, children: t, size: a = "md", overlayClassName: n, ...o }, s) => {
  const { open: i, onOpenChange: l } = ie(Ut), c = Ln();
  if (Z(() => {
    if (!i) return;
    const m = (h) => {
      h.key === "Escape" && l?.(!1);
    };
    return window.addEventListener("keydown", m), () => window.removeEventListener("keydown", m);
  }, [i, l]), !i) return null;
  const d = /* @__PURE__ */ r(
    "div",
    {
      className: S(
        "fixed inset-0 z-50 overflow-y-auto overscroll-contain p-2 sm:p-4 md:p-6 flex min-h-full items-center justify-center",
        n
      ),
      children: [
        /* @__PURE__ */ r(ga, {}),
        /* @__PURE__ */ r(
          "div",
          {
            ref: s,
            role: "dialog",
            "aria-modal": "true",
            className: S(
              "relative z-50 flex flex-col w-full my-auto min-h-0",
              // Responsive max height preventing off-screen overflow on mobile
              "max-h-[calc(100vh-1.5rem)] max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100vh-3rem)] sm:max-h-[calc(100dvh-3rem)]",
              // Size tiers
              xs[a],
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
              /* @__PURE__ */ r(
                "button",
                {
                  type: "button",
                  onClick: () => l?.(!1),
                  "aria-label": "Close dialog",
                  className: "absolute right-3 top-3 sm:right-4 sm:top-4 z-10 rounded-lg p-1.5 text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle transition-colors focus:outline-none focus:ring-1 focus:ring-ha-primary",
                  children: [
                    /* @__PURE__ */ r(Ee, { className: "h-4 w-4" }),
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
  return c ? Or(d, c) : d;
});
xa.displayName = "DialogContent";
const va = ({
  className: e,
  ...t
}) => /* @__PURE__ */ r(
  "div",
  {
    className: S(
      "flex-1 min-h-0 overflow-y-auto overscroll-contain pr-1 -mr-1",
      e
    ),
    ...t
  }
);
va.displayName = "DialogBody";
const ya = ({
  className: e,
  ...t
}) => /* @__PURE__ */ r(
  "div",
  {
    className: S(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      e
    ),
    ...t
  }
);
ya.displayName = "DialogHeader";
const _a = ({
  className: e,
  ...t
}) => /* @__PURE__ */ r(
  "div",
  {
    className: S(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      e
    ),
    ...t
  }
);
_a.displayName = "DialogFooter";
const wa = Y(({ className: e, ...t }, a) => /* @__PURE__ */ r(
  "h2",
  {
    ref: a,
    className: S(
      "text-lg font-semibold leading-none tracking-tight text-foreground",
      e
    ),
    ...t
  }
));
wa.displayName = "DialogTitle";
const ka = Y(({ className: e, ...t }, a) => /* @__PURE__ */ r(
  "p",
  {
    ref: a,
    className: S("text-sm text-muted-foreground", e),
    ...t
  }
));
ka.displayName = "DialogDescription";
const Ue = ({
  open: e,
  onOpenChange: t,
  size: a = "md",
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
}) => /* @__PURE__ */ r(gs, { open: e, onOpenChange: t, children: /* @__PURE__ */ r(xa, { size: a, className: S("overflow-hidden", h), children: [
  (n || s || o || c) && /* @__PURE__ */ r(ya, { className: "border-b border-ha-border pb-3 sm:pb-4 text-left", children: /* @__PURE__ */ r("div", { className: "flex flex-wrap items-start justify-between gap-3 pr-8", children: [
    /* @__PURE__ */ r("div", { className: "flex items-start gap-2.5 sm:gap-3 min-w-0", children: [
      s && /* @__PURE__ */ r(
        "div",
        {
          className: S(
            "h-9 w-9 sm:h-10 sm:w-10 rounded-xl shrink-0 flex items-center justify-center border border-ha-border bg-ha-card-subtle text-ha-primary",
            i
          ),
          children: s
        }
      ),
      /* @__PURE__ */ r("div", { className: "min-w-0 space-y-0.5", children: [
        n && /* @__PURE__ */ r(wa, { className: "text-sm sm:text-base font-semibold text-ha-text flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ r("span", { children: n }),
          l
        ] }),
        o && /* @__PURE__ */ r(ka, { className: "text-xs text-ha-muted leading-relaxed line-clamp-2 sm:line-clamp-none", children: o })
      ] })
    ] }),
    c && /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5 shrink-0 self-center", children: c })
  ] }) }),
  m && /* @__PURE__ */ r(va, { className: S("py-1", p), children: m }),
  d && /* @__PURE__ */ r(_a, { className: "pt-2 sm:pt-3 border-t border-ha-border", children: d })
] }) }), Le = ({
  icon: e,
  title: t,
  description: a,
  badge: n,
  children: o,
  disabled: s = !1,
  onClick: i,
  className: l,
  noBorder: c = !1
}) => /* @__PURE__ */ r(
  "div",
  {
    onClick: s ? void 0 : i,
    className: S(
      "py-3 sm:py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4",
      !c && "border-b border-ha-border/60",
      s && "opacity-50 pointer-events-none",
      i && !s && "cursor-pointer hover:bg-ha-card-subtle/40 -mx-2 px-2 rounded-lg transition-colors",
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
          a && /* @__PURE__ */ r("p", { className: "text-[11px] sm:text-xs text-ha-muted leading-relaxed", children: a })
        ] })
      ] }),
      /* @__PURE__ */ r("div", { className: "shrink-0 flex items-center justify-end self-end sm:self-center", children: o })
    ]
  }
), Na = ({ isAuthentic: e, className: t = "" }) => /* @__PURE__ */ r(
  ee,
  {
    variant: "outline",
    className: S(
      "gap-1.5 font-mono uppercase font-semibold tracking-wide text-[10px] sm:text-[11px] px-2 sm:px-2.5 py-0.5 sm:py-1",
      e ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" : "bg-rose-500/10 text-rose-400 border-rose-500/30",
      t
    ),
    title: e ? "Verified Authentic LinkerLabs Hardware" : "Unverified Hardware",
    children: [
      /* @__PURE__ */ r($e, { className: "h-3 sm:h-3.5 w-3 sm:w-3.5" }),
      /* @__PURE__ */ r("span", { className: "hidden sm:inline", children: e ? "Genuine Hardware" : "Unverified HW" }),
      /* @__PURE__ */ r("span", { className: "sm:hidden", children: e ? "Genuine" : "Unverified" })
    ]
  }
);
function Ca(e, t = {}) {
  return t.explicitStatus ? t.explicitStatus : e ? t.hasError ? "error" : t.hasUpdate ? "update" : "online" : "offline";
}
const Sa = ({
  isOnline: e,
  hasUpdate: t = !1,
  hasError: a = !1,
  status: n,
  className: o = ""
}) => {
  const s = Ca(e, {
    hasError: a,
    hasUpdate: t,
    explicitStatus: n
  });
  return /* @__PURE__ */ r("div", { className: `relative flex items-center justify-center shrink-0 ${o}`, children: [
    s === "error" && /* @__PURE__ */ r("span", { className: "relative flex h-2.5 w-2.5", title: "Error / Diagnostic Fault", children: [
      /* @__PURE__ */ r("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" }),
      /* @__PURE__ */ r("span", { className: "relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500 shadow-sm shadow-rose-500/50" })
    ] }),
    s === "update" && /* @__PURE__ */ r("span", { className: "relative flex h-2.5 w-2.5", title: "Firmware Update Available", children: [
      /* @__PURE__ */ r("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" }),
      /* @__PURE__ */ r("span", { className: "relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500 shadow-sm shadow-amber-500/50" })
    ] }),
    s === "online" && /* @__PURE__ */ r("span", { className: "relative flex h-2.5 w-2.5", title: "Online & Healthy", children: [
      /* @__PURE__ */ r("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }),
      /* @__PURE__ */ r("span", { className: "relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 shadow-sm shadow-emerald-500/50" })
    ] }),
    s === "offline" && /* @__PURE__ */ r(
      "span",
      {
        className: "inline-flex rounded-full h-2.5 w-2.5 bg-ha-muted/80 border border-ha-muted/40",
        title: "Offline"
      }
    )
  ] });
}, vs = ({
  isOnline: e,
  hasUpdate: t = !1,
  hasError: a = !1,
  status: n,
  showLabel: o = !0,
  className: s = ""
}) => {
  const i = Ca(e, {
    hasError: a,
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
  return /* @__PURE__ */ r(
    "div",
    {
      className: `inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium border ${l.border} ${s}`,
      children: [
        /* @__PURE__ */ r(
          Sa,
          {
            status: i,
            isOnline: e,
            hasUpdate: t,
            hasError: a
          }
        ),
        o && /* @__PURE__ */ r("span", { className: "font-sans text-[11px] font-medium", children: l.label })
      ]
    }
  );
}, ys = ({ brand: e, className: t = "" }) => /* @__PURE__ */ r(ee, { variant: "brand", className: t, children: /* @__PURE__ */ r(G, { value: e, format: (a) => String(a).toUpperCase() }) }), _s = ({ version: e, hasUpdate: t = !1, className: a = "" }) => {
  const n = !nt(e);
  return /* @__PURE__ */ r(
    ee,
    {
      variant: n && t ? "version" : "outline",
      className: S(
        n && t ? "border-amber-500/40 text-amber-300 font-semibold" : "border-ha-border text-ha-text",
        a
      ),
      children: /* @__PURE__ */ r(
        G,
        {
          value: e,
          format: (o) => {
            const s = String(o), l = (s.includes("/") ? s.split("/").pop() : s).replace(/^v/, "");
            return /* @__PURE__ */ r(E, { children: [
              t && /* @__PURE__ */ r(Et, { className: "h-2.5 w-2.5 mr-1 text-amber-400 inline" }),
              "v",
              l,
              t && " (Update)"
            ] });
          }
        }
      )
    }
  );
}, ws = ({ scope: e = "brand", className: t = "" }) => {
  const a = e === "brand";
  return /* @__PURE__ */ r(
    ee,
    {
      variant: "outline",
      className: S(
        "text-[10px] font-medium font-mono uppercase tracking-wide px-1.5 py-0.5",
        a ? "bg-violet-500/10 text-violet-300 border-violet-500/30" : "bg-sky-500/10 text-sky-300 border-sky-500/30",
        t
      ),
      children: a ? "Brand Patch" : "Fleet Core"
    }
  );
}, ks = ({ stage: e = "pre", className: t = "" }) => /* @__PURE__ */ r(
  ee,
  {
    variant: "outline",
    className: S(
      "text-[10px] font-mono uppercase font-semibold px-1.5 py-0.5 bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30",
      t
    ),
    children: (e || "pre").toLowerCase()
  }
), Ns = ({ slot: e, className: t = "" }) => /* @__PURE__ */ r(ee, { variant: "slot", className: t, children: [
  /* @__PURE__ */ r(ze, { className: "h-2.5 w-2.5 mr-1" }),
  /* @__PURE__ */ r(G, { value: e })
] }), Cs = ({ progress: e, otaState: t, statusMessage: a, className: n = "" }) => t === "verifying_slot" || !!a && a.toLowerCase().includes("probation") ? /* @__PURE__ */ r(
  ee,
  {
    variant: "outline",
    className: S(
      "bg-amber-500/15 text-amber-300 border-amber-500/40 text-[11px] font-medium flex items-center gap-1.5 animate-pulse",
      n
    ),
    children: [
      /* @__PURE__ */ r("span", { className: "h-2 w-2 rounded-full bg-amber-400" }),
      /* @__PURE__ */ r("span", { children: "Probation Trial" })
    ]
  }
) : /* @__PURE__ */ r(
  ee,
  {
    variant: "flashing",
    className: S("flex items-center gap-1.5 animate-pulse", n),
    children: /* @__PURE__ */ r("span", { children: [
      "Flashing ",
      Math.round(e),
      "%"
    ] })
  }
), Ss = ({ rev: e, className: t = "" }) => /* @__PURE__ */ r(ee, { variant: "version", className: S("px-2 py-0.5 font-normal", t), children: /* @__PURE__ */ r(G, { value: e }) }), Aa = ({ label: e = "Updated Successfully", className: t = "" }) => /* @__PURE__ */ r(
  ee,
  {
    variant: "outline",
    className: S(
      "bg-emerald-500/15 text-emerald-300 border-emerald-500/40 text-[11px] font-semibold flex items-center gap-1 animate-in fade-in",
      t
    ),
    title: "Firmware update completed and stability sealed",
    children: [
      /* @__PURE__ */ r(ue, { className: "h-3 w-3 text-emerald-400" }),
      /* @__PURE__ */ r("span", { children: e })
    ]
  }
), It = ({ variant: e = "full", label: t, className: a = "" }) => {
  const n = e === "compact";
  return /* @__PURE__ */ r(
    ee,
    {
      variant: "outline",
      className: S(
        "font-mono font-medium animate-pulse bg-amber-500/10 text-amber-300 border-amber-500/30",
        n ? "text-[10px] px-1.5 py-0.5" : "text-[11px]",
        a
      ),
      title: "ESP-IDF trial qualification window in progress",
      children: t || (n ? "TRIAL" : "Trial Qualifying (~30s)")
    }
  );
}, As = ({ label: e = "SEALED", className: t = "" }) => /* @__PURE__ */ r(
  ee,
  {
    variant: "outline",
    className: S(
      "text-[10px] font-mono font-medium px-1.5 py-0.5 bg-emerald-500/15 text-emerald-300 border-emerald-500/30 animate-in fade-in",
      t
    ),
    title: "Firmware stability confirmed and marked valid in otadata",
    children: e
  }
), $s = ({ commitHash: e, className: t = "" }) => {
  const [a, n] = J.useState(!1);
  if (!e || nt(e))
    return /* @__PURE__ */ r(G, { value: e });
  const o = e.endsWith("-dirty"), s = o ? e.slice(0, -6) : e;
  return /* @__PURE__ */ r(
    "button",
    {
      type: "button",
      onClick: (l) => {
        l.stopPropagation();
        try {
          navigator.clipboard.writeText(e), n(!0), setTimeout(() => n(!1), 2e3);
        } catch {
        }
      },
      title: a ? "Copied to clipboard!" : o ? `Commit ${e} (uncommitted local modifications) - Click to copy` : `Commit ${e} - Click to copy`,
      className: S(
        "inline-flex items-center gap-1.5 font-mono text-[11px] transition-colors group cursor-pointer bg-transparent border-0 p-0 text-left outline-none",
        t
      ),
      children: [
        /* @__PURE__ */ r("span", { className: "text-ha-text font-medium group-hover:text-ha-primary transition-colors", children: s }),
        o && /* @__PURE__ */ r("span", { className: "text-[9px] font-semibold uppercase px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 tracking-wider", children: "dirty" }),
        a ? /* @__PURE__ */ r(_e, { className: "h-2.5 w-2.5 text-emerald-400 animate-in zoom-in-50" }) : /* @__PURE__ */ r(Bt, { className: "h-2.5 w-2.5 text-ha-muted opacity-0 group-hover:opacity-100 transition-opacity" })
      ]
    }
  );
}, Ge = ({
  id: e,
  label: t,
  count: a,
  active: n,
  onClick: o
}) => /* @__PURE__ */ r(
  "button",
  {
    onClick: () => o(e),
    className: `px-3 py-1.5 text-sm rounded-lg font-medium transition-colors flex items-center gap-2 shrink-0 select-none ${n ? "bg-sky-500 text-white shadow-sm" : "bg-ha-bg text-ha-muted hover:text-ha-text border border-ha-border"}`,
    children: [
      /* @__PURE__ */ r("span", { children: t }),
      /* @__PURE__ */ r(
        "span",
        {
          className: `text-xs px-2 py-0.5 rounded-full ${n ? "bg-white/20 text-white font-semibold" : "bg-ha-card-subtle text-ha-text"}`,
          children: a
        }
      )
    ]
  }
);
function Ms(e, t) {
  const a = e.telemetry, n = e.advanced_telemetry || {}, o = e.installed_version ? e.installed_version.startsWith("v") ? e.installed_version : `v${e.installed_version}` : void 0, s = a?.static?.commitHash || Pe(n.commit) || Pe(n.git_commit), i = a?.static?.buildTime ?? n.build_time ?? n.compile_time ?? n.compilation_time, l = i ? ea(i, t) ?? void 0 : void 0, c = e.brand ? _t(e.brand) : void 0, d = a?.live?.hvacLibVersion || n.hvac_lib_version || n.driver_lib, m = d ? `v${d}` : void 0, h = a?.live?.wifiRssi ?? n.wifi_rssi ?? n.initial_rssi ?? null, p = Jr(h), u = a?.live?.uptimeSeconds ?? n.uptime_s ?? null, f = Zr(u);
  return {
    displayVersion: o,
    commitHash: s,
    buildTimeDisplay: l,
    friendlyBrand: c,
    hvacDriverDisplay: m,
    wifiSignal: p,
    uptime: f
  };
}
function Fs(e) {
  const t = w((a) => a.hass);
  return re(() => Ms(e, t), [e, t]);
}
const Ts = ({
  node: e
}) => {
  const t = ra(e), { voltage: a, bus: n, silicon: o, network: s, hasAlert: i, alertMessages: l } = t, c = Fs(e), { hasUpdate: d, targetVersion: m } = Rt(e);
  return /* @__PURE__ */ r("div", { className: "space-y-4", children: [
    i && /* @__PURE__ */ r(
      je,
      {
        variant: "error",
        icon: /* @__PURE__ */ r(He, { className: "h-4 w-4 text-rose-400" }),
        title: "Hardware Diagnostics Alert:",
        description: /* @__PURE__ */ r("div", { className: "flex flex-wrap gap-x-4 gap-y-1", children: l.map((h, p) => /* @__PURE__ */ r("span", { children: [
          "• ",
          h
        ] }, p)) })
      }
    ),
    /* @__PURE__ */ r("div", { children: [
      /* @__PURE__ */ r(
        Nt,
        {
          icon: /* @__PURE__ */ r($e, { className: "h-3.5 w-3.5 text-sky-400" }),
          title: "Hardware & Firmware Identity"
        }
      ),
      /* @__PURE__ */ r("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-3", children: [
        /* @__PURE__ */ r(
          pe,
          {
            icon: /* @__PURE__ */ r(Fe, { className: "h-3.5 w-3.5 text-sky-400" }),
            label: "HVAC Firmware Engine",
            badge: e.brand ? /* @__PURE__ */ r("span", { className: "font-mono text-[11px] uppercase font-semibold px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/25", children: e.brand }) : void 0,
            value: /* @__PURE__ */ r("span", { className: "font-bold", children: /* @__PURE__ */ r(G, { value: c.friendlyBrand }) }),
            subValue: /* @__PURE__ */ r("div", { className: "flex flex-col gap-1 mt-0.5", children: [
              /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5 text-xs", children: [
                /* @__PURE__ */ r("span", { className: "text-ha-muted text-[11px]", children: "Driver:" }),
                /* @__PURE__ */ r(
                  "span",
                  {
                    className: c.hvacDriverDisplay ? "text-sky-300 font-medium" : "text-ha-muted",
                    children: /* @__PURE__ */ r(G, { value: c.hvacDriverDisplay })
                  }
                )
              ] }),
              c.uptime && /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5 text-[11px] text-ha-muted", children: [
                /* @__PURE__ */ r("span", { children: "Uptime:" }),
                /* @__PURE__ */ r("span", { className: "text-ha-text font-medium font-mono", children: c.uptime })
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ r(
          pe,
          {
            icon: /* @__PURE__ */ r(Co, { className: "h-3.5 w-3.5 text-purple-400" }),
            label: "OpenHVAC Firmware",
            badge: (() => {
              const h = e.advanced_telemetry || {}, u = !!(((typeof h.official_build == "boolean" ? h.official_build : void 0) ?? e.telemetry?.live?.officialBuild ?? e.telemetry?.ota?.officialBuild ?? e.telemetry?.static?.officialBuild ?? (typeof e.official_build == "boolean" ? e.official_build : void 0)) === !1 || e.is_community || h.is_community || h.community || e.telemetry?.static?.isCommunity || e.telemetry?.live?.isCommunity || e.channel === "community" || h.channel === "community" || h.release_channel === "community"), f = !!(!u && (e.is_prerelease || h.is_prerelease || e.latest_release_info?.is_prerelease || e.channel === "prerelease" || h.channel === "prerelease" || h.release_channel === "prerelease"));
              return /* @__PURE__ */ r(
                "span",
                {
                  className: S(
                    "font-mono text-[11px] px-1.5 py-0.5 rounded border font-medium",
                    u ? "bg-sky-500/10 text-sky-300 border-sky-500/20" : f ? "bg-amber-500/10 text-amber-300 border-amber-500/20" : "bg-purple-500/10 text-purple-300 border-purple-500/20"
                  ),
                  children: u ? "Community" : f ? "Pre-release" : "Release"
                }
              );
            })(),
            value: /* @__PURE__ */ r("div", { className: "flex items-baseline gap-1.5", children: [
              /* @__PURE__ */ r("span", { className: "font-bold", children: /* @__PURE__ */ r(G, { value: c.displayVersion }) }),
              d && /* @__PURE__ */ r("span", { className: "text-[11px] font-sans font-medium text-amber-400", children: [
                "(Update: ",
                m,
                ")"
              ] })
            ] }),
            subValue: /* @__PURE__ */ r("div", { className: "flex flex-col gap-1 mt-0.5", children: [
              /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5 text-xs", children: [
                /* @__PURE__ */ r("span", { className: "text-ha-muted text-[11px]", children: "Commit:" }),
                /* @__PURE__ */ r($s, { commitHash: c.commitHash })
              ] }),
              c.buildTimeDisplay && /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5 text-[11px] text-ha-muted", children: [
                /* @__PURE__ */ r("span", { children: "Built:" }),
                /* @__PURE__ */ r("span", { className: "text-ha-text font-medium", children: c.buildTimeDisplay })
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ r(
          pe,
          {
            icon: /* @__PURE__ */ r(ze, { className: "h-3.5 w-3.5 text-emerald-400" }),
            label: "PCB Revision",
            badge: /* @__PURE__ */ r("span", { className: "font-mono text-[11px] px-2 py-0.5 rounded bg-ha-card-subtle text-ha-text border border-ha-border font-medium", children: /* @__PURE__ */ r(G, { value: e.board_rev }) }),
            value: e.model,
            subValue: /* @__PURE__ */ r("span", { children: [
              "MAC: ",
              /* @__PURE__ */ r("span", { className: "text-ha-text font-medium", children: /* @__PURE__ */ r(G, { value: e.mac }) }),
              o.dieTemp && /* @__PURE__ */ r(E, { children: [
                " • ",
                /* @__PURE__ */ r("span", { className: "text-ha-text font-medium", children: o.dieTemp })
              ] })
            ] })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ r("div", { children: [
      /* @__PURE__ */ r(
        Nt,
        {
          icon: /* @__PURE__ */ r(ye, { className: "h-3.5 w-3.5 text-sky-400" }),
          title: "Pre-Flight System & Safety Readiness"
        }
      ),
      /* @__PURE__ */ r("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3", children: [
        /* @__PURE__ */ r(
          pe,
          {
            icon: /* @__PURE__ */ r(
              jt,
              {
                className: `h-3.5 w-3.5 ${a.isFault || a.health.status === "critical" ? "text-rose-400" : "text-emerald-400"}`
              }
            ),
            label: "MCU Rail Voltage",
            value: /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ r(G, { value: a.raw }),
              e.is_online !== !1 && a.raw && a.health.label && /* @__PURE__ */ r(
                "span",
                {
                  className: `text-[11px] px-1.5 py-0.5 rounded font-sans font-semibold border ${a.isFault || a.health.status === "critical" ? "bg-rose-500/20 text-rose-300 border-rose-500/30" : a.health.status === "warning" && a.health.label !== "OK" ? "bg-amber-500/20 text-amber-300 border-amber-500/30" : "bg-emerald-500/10 text-emerald-400 border-emerald-500/25"}`,
                  children: a.health.label
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ r(
          pe,
          {
            icon: /* @__PURE__ */ r(ds, { className: `h-3.5 w-3.5 ${s.wifiSignal.color}` }),
            label: "Wi-Fi & LAN",
            badge: s.isWifiFallback ? /* @__PURE__ */ r(fa, { source: "entity" }) : void 0,
            value: s.wifiSignal.raw ? /* @__PURE__ */ r("span", { className: s.wifiSignal.color, children: s.wifiSignal.label }) : /* @__PURE__ */ r(G, { value: null }),
            subValue: `${s.host}:${s.port}`
          }
        ),
        /* @__PURE__ */ r(
          pe,
          {
            icon: /* @__PURE__ */ r(ze, { className: "h-3.5 w-3.5 text-sky-400" }),
            label: "Boot Partition",
            value: /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ r("span", { className: "text-sky-400 font-bold", children: /* @__PURE__ */ r(G, { value: o.activeSlot }) }),
              e.flash_status === "verifying" && e.ota_state !== "completed" && /* @__PURE__ */ r(It, { variant: "compact" }),
              (e.ota_state === "completed" || !!e.status_message && e.status_message.includes("[Sealed]")) && /* @__PURE__ */ r(As, {})
            ] }),
            subValue: o.activeSlot === "ota_0" ? "Target: ota_1" : o.activeSlot === "ota_1" ? "Target: ota_0" : void 0
          }
        ),
        /* @__PURE__ */ r(
          pe,
          {
            icon: /* @__PURE__ */ r(
              oo,
              {
                className: `h-3.5 w-3.5 ${n.isHealthy ? "text-emerald-400" : n.cableDisconnected ? "text-rose-400" : "text-ha-muted"}`
              }
            ),
            label: "HVAC Bus Cable",
            value: n.cableDisconnected ? /* @__PURE__ */ r("span", { className: "text-rose-400 font-semibold", children: "Disconnected" }) : n.polarityReversed ? /* @__PURE__ */ r("span", { className: "text-amber-400 font-semibold", children: "Inverted" }) : n.isHealthy ? /* @__PURE__ */ r("span", { className: "text-emerald-400 flex items-center gap-1 font-sans font-medium", children: [
              /* @__PURE__ */ r($e, { className: "h-3.5 w-3.5" }),
              "Active"
            ] }) : /* @__PURE__ */ r(G, { value: null }),
            subValue: n.port || s.uptime || void 0
          }
        )
      ] })
    ] })
  ] });
}, Ds = oa(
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
), O = Y(
  ({
    className: e,
    variant: t,
    size: a,
    isLoading: n = !1,
    loadingText: o,
    leftIcon: s,
    rightIcon: i,
    children: l,
    disabled: c,
    ...d
  }, m) => /* @__PURE__ */ r(
    "button",
    {
      ref: m,
      disabled: c || n,
      "aria-busy": n,
      className: S(Ds({ variant: t, size: a, className: e })),
      ...d,
      children: n ? /* @__PURE__ */ r(E, { children: [
        /* @__PURE__ */ r(se, { className: "h-3.5 w-3.5 animate-spin shrink-0 mr-1.5" }),
        /* @__PURE__ */ r("span", { children: o || l })
      ] }) : /* @__PURE__ */ r(E, { children: [
        s && /* @__PURE__ */ r("span", { className: "mr-1.5 shrink-0 inline-flex items-center", children: s }),
        l,
        i && /* @__PURE__ */ r("span", { className: "ml-1.5 shrink-0 inline-flex items-center", children: i })
      ] })
    }
  )
);
O.displayName = "Button";
const Ie = lt({
  open: !1,
  setOpen: () => {
  }
}), qt = ({ value: e, onValueChange: t, disabled: a, children: n }) => {
  const [o, s] = V(!1);
  return /* @__PURE__ */ r(
    Ie.Provider,
    {
      value: {
        value: e,
        onValueChange: t,
        open: o,
        setOpen: s,
        disabled: a
      },
      children: /* @__PURE__ */ r("div", { className: "relative w-full", children: n })
    }
  );
}, Wt = ({ placeholder: e, children: t }) => {
  const { value: a } = ie(Ie);
  return /* @__PURE__ */ r("span", { className: "truncate block font-medium", children: t || a || e || "Select option..." });
}, ct = Y(({ className: e, children: t, ...a }, n) => {
  const { open: o, setOpen: s, disabled: i } = ie(Ie);
  return /* @__PURE__ */ r(
    "button",
    {
      ref: n,
      type: "button",
      disabled: i,
      onClick: () => !i && s(!o),
      className: S(
        "flex h-10 w-full items-center justify-between rounded-lg border border-ha-border bg-ha-card px-3.5 py-2 text-sm text-ha-text shadow-sm placeholder:text-ha-muted/60 focus:outline-none focus:ring-1 focus:ring-sky-500 disabled:cursor-not-allowed disabled:opacity-50",
        e
      ),
      ...a,
      children: [
        /* @__PURE__ */ r("div", { className: "flex-1 text-left truncate", children: t }),
        /* @__PURE__ */ r(
          Pt,
          {
            className: S(
              "h-4 w-4 opacity-60 ml-2 shrink-0 transition-transform duration-150",
              o && "rotate-180"
            )
          }
        )
      ]
    }
  );
});
ct.displayName = "SelectTrigger";
const dt = Y(({ className: e, children: t, ...a }, n) => {
  const { open: o, setOpen: s } = ie(Ie), i = oe(null);
  return Z(() => {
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
  }, [o, s]), o ? /* @__PURE__ */ r(
    "div",
    {
      ref: (l) => {
        i.current = l, typeof n == "function" ? n(l) : n && (n.current = l);
      },
      className: S(
        "absolute top-full left-0 mt-1.5 z-50 w-full min-w-[8rem] max-h-64 overflow-y-auto rounded-lg border border-ha-border bg-ha-card text-ha-text shadow-2xl p-1.5 animate-in fade-in zoom-in-95 duration-100",
        e
      ),
      ...a,
      children: t
    }
  ) : null;
});
dt.displayName = "SelectContent";
const Ls = Y(({ className: e, ...t }, a) => /* @__PURE__ */ r(
  "div",
  {
    ref: a,
    className: S(
      "px-3 py-1.5 text-xs font-semibold text-ha-muted",
      e
    ),
    ...t
  }
));
Ls.displayName = "SelectLabel";
const ve = Y(({ className: e, children: t, value: a, ...n }, o) => {
  const { value: s, onValueChange: i, setOpen: l } = ie(Ie), c = s === a;
  return /* @__PURE__ */ r(
    "div",
    {
      ref: o,
      role: "option",
      "aria-selected": c,
      onClick: () => {
        i?.(a), l(!1);
      },
      className: S(
        "relative flex w-full cursor-pointer select-none items-center rounded-md py-2 pl-3 pr-8 text-sm outline-none hover:bg-ha-card-subtle hover:text-ha-text transition-colors",
        c && "bg-ha-card-subtle text-ha-primary font-semibold",
        e
      ),
      ...n,
      children: [
        /* @__PURE__ */ r("span", { className: "truncate", children: t }),
        c && /* @__PURE__ */ r("span", { className: "absolute right-2.5 flex h-4 w-4 items-center justify-center", children: /* @__PURE__ */ r(_e, { className: "h-4 w-4 text-sky-400" }) })
      ]
    }
  );
});
ve.displayName = "SelectItem";
const Vs = Y(({ className: e, ...t }, a) => /* @__PURE__ */ r(
  "div",
  {
    ref: a,
    className: S("-mx-1 my-1 h-px bg-ha-border", e),
    ...t
  }
));
Vs.displayName = "SelectSeparator";
const Rs = ({
  selectedBrand: e,
  availableBrands: t,
  brandDescriptorsMap: a = {},
  disabled: n = !1,
  onBrandChange: o
}) => {
  const s = J.useMemo(() => {
    const l = t.length > 0 ? t : [e];
    return Array.from(new Set(l));
  }, [t, e]), i = a[e.toLowerCase()] || _t(e);
  return /* @__PURE__ */ r("div", { children: [
    /* @__PURE__ */ r("label", { className: "text-xs font-semibold text-ha-muted mb-1.5 block", children: "HVAC Protocol Engine" }),
    /* @__PURE__ */ r(
      qt,
      {
        value: e,
        disabled: n,
        onValueChange: o,
        children: [
          /* @__PURE__ */ r(ct, { children: /* @__PURE__ */ r(Wt, { placeholder: "Select HVAC brand", children: i }) }),
          /* @__PURE__ */ r(dt, { children: s.map((l) => /* @__PURE__ */ r(ve, { value: l, children: a[l.toLowerCase()] || _t(l) }, l)) })
        ]
      }
    )
  ] });
}, Ps = ({
  selectedVersion: e,
  versionOptions: t,
  latestVersion: a,
  disabled: n = !1,
  onVersionChange: o,
  onViewChangelog: s
}) => {
  const i = t.length > 0, { stableVersions: l, prereleaseVersions: c } = J.useMemo(() => {
    const u = [], f = [];
    return t.forEach((b) => {
      (b.includes("/") ? b.split("/").pop() : b).includes("-") ? f.push(b) : u.push(b);
    }), { stableVersions: u, prereleaseVersions: f };
  }, [t]), d = e && t.includes(e) ? e : i ? t[0] : "", m = d.includes("/") ? d.split("/").pop() : d, h = m.includes("-");
  return /* @__PURE__ */ r("div", { children: [
    /* @__PURE__ */ r("div", { className: "flex items-center justify-between mb-1.5", children: [
      /* @__PURE__ */ r("label", { className: "text-xs font-semibold text-ha-muted block", children: "Target Release" }),
      i && s && /* @__PURE__ */ r(
        "button",
        {
          type: "button",
          onClick: () => s(d),
          className: "text-[11px] text-sky-400 hover:text-sky-300 font-medium flex items-center gap-1 transition-colors hover:underline cursor-pointer",
          children: [
            /* @__PURE__ */ r(Te, { className: "h-3 w-3" }),
            /* @__PURE__ */ r("span", { children: "Changelog" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ r(
      qt,
      {
        value: i ? d : "",
        disabled: n || !i,
        onValueChange: o,
        children: [
          /* @__PURE__ */ r(ct, { className: i ? "" : "opacity-60 bg-ha-bg/40", children: /* @__PURE__ */ r(Wt, { placeholder: "No release on Git", children: i && m ? /* @__PURE__ */ r("span", { children: [
            m,
            " ",
            h ? "(Pre-release)" : ""
          ] }) : /* @__PURE__ */ r("span", { className: "text-ha-muted/50 italic font-normal", children: "No release available on Git" }) }) }),
          /* @__PURE__ */ r(dt, { children: i ? /* @__PURE__ */ r(E, { children: [
            l.length === 0 ? /* @__PURE__ */ r("div", { className: "px-2.5 py-1.5 text-[11px] text-ha-muted/50 font-mono italic border-b border-ha-border/40", children: "No major release yet" }) : l.map((u) => {
              const f = u.includes("/") ? u.split("/").pop() : u;
              return /* @__PURE__ */ r(ve, { value: u, children: [
                /* @__PURE__ */ r("span", { className: "font-mono", children: f }),
                /* @__PURE__ */ r("span", { className: "text-xs text-ha-muted ml-2 font-normal", children: "(Stable)" }),
                (u === a || f === a) && /* @__PURE__ */ r("span", { className: "ml-1.5 text-[11px] text-emerald-400 font-semibold font-sans", children: "(Latest)" })
              ] }, u);
            }),
            c.length > 0 && /* @__PURE__ */ r(E, { children: [
              /* @__PURE__ */ r("div", { className: "px-2.5 pt-2 pb-1 text-[10px] font-semibold text-fuchsia-400 uppercase tracking-wider font-mono", children: "Pre-releases" }),
              c.map((u) => {
                const f = u.includes("/") ? u.split("/").pop() : u;
                return /* @__PURE__ */ r(ve, { value: u, children: [
                  /* @__PURE__ */ r("span", { className: "font-mono text-fuchsia-300", children: f }),
                  /* @__PURE__ */ r("span", { className: "text-xs text-fuchsia-400/80 ml-2 font-normal", children: "(Pre-release)" }),
                  (u === a || f === a) && /* @__PURE__ */ r("span", { className: "ml-1.5 text-[11px] text-emerald-400 font-semibold font-sans", children: "(Latest)" })
                ] }, u);
              })
            ] })
          ] }) : /* @__PURE__ */ r("div", { className: "p-3 text-center text-xs text-ha-muted/60 italic font-mono", children: "No firmware release published on Git yet" }) })
        ]
      }
    )
  ] });
}, Kt = Y(
  ({ className: e, value: t = 0, ...a }, n) => /* @__PURE__ */ r(
    "div",
    {
      ref: n,
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": t,
      className: S(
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
Kt.displayName = "Progress";
const zs = ({
  isOnline: e,
  isFlashing: t,
  isSubmitting: a,
  hasReleases: n,
  isIdentical: o,
  progress: s,
  statusMessage: i,
  otaState: l,
  buttonLabel: c,
  selectedVersion: d,
  onFlash: m
}) => {
  if (t)
    return l === "verifying_slot" || !!i && i.toLowerCase().includes("probation") ? /* @__PURE__ */ r("div", { className: "rounded-lg bg-amber-500/10 border border-amber-500/40 p-3.5 space-y-2.5 animate-in fade-in-50", children: [
      /* @__PURE__ */ r("div", { className: "flex items-center justify-between text-sm font-medium text-amber-300", children: [
        /* @__PURE__ */ r("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ r(pa, { className: "h-4 w-4 text-amber-400 animate-pulse shrink-0" }),
          /* @__PURE__ */ r("span", { className: "font-semibold text-amber-200", children: i || "Probation: Qualifying stability (30s window)..." })
        ] }),
        /* @__PURE__ */ r(It, { variant: "compact" })
      ] }),
      /* @__PURE__ */ r("div", { className: "text-xs text-amber-300/80", children: "Silicon watchdog observing runtime qualification gates. Rollback will self-trigger on crash." })
    ] }) : /* @__PURE__ */ r("div", { className: "rounded-lg bg-ha-card border border-sky-500/30 p-3.5 space-y-2.5", children: [
      /* @__PURE__ */ r("div", { className: "flex items-center justify-between text-sm font-medium text-sky-300", children: [
        /* @__PURE__ */ r("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ r("span", { className: "h-2.5 w-2.5 rounded-full bg-sky-400 animate-ping" }),
          /* @__PURE__ */ r("span", { children: i || "Streaming binary over LAN..." })
        ] }),
        /* @__PURE__ */ r("span", { className: "font-mono font-semibold", children: [
          Math.round(s),
          "%"
        ] })
      ] }),
      /* @__PURE__ */ r(Kt, { value: s, className: "h-2.5" })
    ] });
  if (l === "failed" && i && i !== "Idle")
    return /* @__PURE__ */ r("div", { className: "rounded-lg bg-rose-500/10 border border-rose-500/40 p-3.5 space-y-2 animate-in fade-in-50", children: /* @__PURE__ */ r("div", { className: "flex items-center justify-between text-sm font-medium text-rose-300", children: [
      /* @__PURE__ */ r("span", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ r(Ce, { className: "h-4 w-4 text-rose-400 shrink-0" }),
        /* @__PURE__ */ r("span", { className: "font-semibold text-rose-200", children: i || "OTA Flashing / Verification Failed" })
      ] }),
      /* @__PURE__ */ r("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-200 border border-rose-500/30 uppercase tracking-wider font-bold", children: "FAILED" })
    ] }) });
  const p = d ? d.split("/").pop() : "", u = c || (e ? a ? "Initiating OTA..." : n ? o ? "Re-flash Selected Firmware" : p ? `Flash Firmware (${p})` : "Flash Differential Firmware" : "No Release Available" : "Device Offline");
  return /* @__PURE__ */ r("div", { className: "space-y-2 pt-1", children: [
    /* @__PURE__ */ r("div", { className: "flex items-center gap-3", children: /* @__PURE__ */ r(
      O,
      {
        size: "sm",
        onClick: m,
        disabled: !e || a || !n,
        className: "h-10 px-4 text-sm font-medium flex items-center gap-2 bg-sky-600 hover:bg-sky-500 text-white shadow-sm transition-all",
        children: [
          /* @__PURE__ */ r(ca, { className: "h-4 w-4" }),
          /* @__PURE__ */ r("span", { children: u })
        ]
      }
    ) }),
    !n && /* @__PURE__ */ r("p", { className: "text-xs text-ha-muted/60 flex items-center gap-1.5 italic font-sans pt-0.5", children: [
      /* @__PURE__ */ r(zt, { className: "h-3.5 w-3.5 text-ha-muted/50 shrink-0" }),
      /* @__PURE__ */ r("span", { children: "No compiled firmware binaries have been published on GitHub for this brand yet." })
    ] })
  ] });
}, Bs = ({
  isPrerelease: e,
  errorMessage: t,
  onViewChangelog: a
}) => t ? /* @__PURE__ */ r("div", { className: "p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-center gap-2", children: [
  /* @__PURE__ */ r(zt, { className: "h-4 w-4 shrink-0 text-rose-400" }),
  /* @__PURE__ */ r("span", { children: t })
] }) : e ? /* @__PURE__ */ r("div", { className: "p-2.5 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/25 text-fuchsia-300 text-xs flex flex-wrap items-center justify-between gap-2 font-sans", children: [
  /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ r(He, { className: "h-3.5 w-3.5 shrink-0 text-fuchsia-400" }),
    /* @__PURE__ */ r("span", { children: "Experimental pre-release build. Active telemetry guards and dual-partition OTA rollback protection enabled." })
  ] }),
  a && /* @__PURE__ */ r(
    "button",
    {
      type: "button",
      onClick: a,
      className: "inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 font-medium underline underline-offset-2 shrink-0 cursor-pointer",
      children: [
        /* @__PURE__ */ r(Te, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ r("span", { children: "View Changelog" })
      ]
    }
  )
] }) : null, Hs = ({
  currentBrand: e,
  currentVersion: t,
  latestVersion: a,
  availableBrands: n,
  availableBrandDescriptors: o,
  availableVersions: s,
  brandAvailableVersions: i,
  isOnline: l,
  isFlashing: c,
  progress: d,
  statusMessage: m,
  otaState: h,
  selectedBrand: p,
  selectedVersion: u,
  isSubmitting: f,
  errorMessage: b,
  onBrandChange: v,
  onVersionChange: _,
  onFlash: y,
  onViewChangelog: g,
  buttonLabel: N,
  compact: $ = !1
}) => {
  const A = !!(e && t && p.toLowerCase() === e.toLowerCase() && u.toLowerCase() === t.toLowerCase()), k = J.useMemo(() => {
    const D = {};
    return o?.forEach((C) => {
      D[C.key.toLowerCase()] = C.label;
    }), D;
  }, [o]), T = J.useMemo(() => {
    const D = p.toLowerCase();
    return i && Array.isArray(i[D]) ? i[D] : e && D === e.toLowerCase() ? s || [] : [];
  }, [i, p, e, s]), B = T.length > 0, M = u ? u.includes("-") : !1;
  return J.useEffect(() => {
    B && T.length > 0 && (!u || !T.includes(u)) && u !== T[0] && _(T[0]);
  }, [B, T, u, _]), /* @__PURE__ */ r("div", { className: "space-y-3.5 font-sans", children: [
    !$ && /* @__PURE__ */ r(
      Nt,
      {
        icon: /* @__PURE__ */ r(Fe, { className: "h-4 w-4 text-sky-400" }),
        title: "Firmware Lifecycle & Differential Flashing",
        className: "mb-1.5"
      }
    ),
    /* @__PURE__ */ r("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
      /* @__PURE__ */ r(
        Rs,
        {
          selectedBrand: p,
          availableBrands: n,
          brandDescriptorsMap: k,
          disabled: c || f,
          onBrandChange: v
        }
      ),
      /* @__PURE__ */ r(
        Ps,
        {
          selectedVersion: u,
          versionOptions: T,
          latestVersion: a ?? void 0,
          disabled: c || f,
          onVersionChange: _,
          onViewChangelog: g
        }
      )
    ] }),
    /* @__PURE__ */ r(
      Bs,
      {
        isPrerelease: M,
        errorMessage: b,
        onViewChangelog: g && u ? () => g(u) : void 0
      }
    ),
    /* @__PURE__ */ r(
      zs,
      {
        isOnline: l,
        isFlashing: c,
        isSubmitting: f,
        hasReleases: B,
        isIdentical: A,
        progress: d,
        statusMessage: m,
        otaState: h,
        buttonLabel: N,
        selectedVersion: u,
        onFlash: y
      }
    )
  ] });
}, $a = Hs, Es = () => {
  const e = w((g) => g.fleetSummary), t = w((g) => g.fleetNodes), a = w((g) => g.isRefreshing), n = w((g) => g.refreshFleet), o = w((g) => g.setActiveModal), s = w((g) => g.batchFlash);
  e?.brand_versions;
  const i = Object.keys(e?.brands || {}), l = i.length === 1, c = l ? i[0] : null, m = !!w((g) => g.mockAllUpdatesAvailable), h = !!(e?.has_stable_release || e?.latest_stable_version || t.some((g) => !!g.latest_stable_version) || m), p = e?.latest_stable_version || t.find((g) => !!g.latest_stable_version)?.latest_stable_version || (m ? "v1.0.0" : null), u = p ? p.includes("/") ? p.split("/").pop() : p : null, f = h || m ? t.filter(
    (g) => m || !!g.latest_stable_version && Lt(g.installed_version, g.latest_stable_version)
  ) : [], b = f.length, v = h && t.length > 0 && b === 0, _ = Array.from(
    new Set(f.filter((g) => g.brand).map((g) => g.brand.toUpperCase()))
  ), y = () => {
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
  return /* @__PURE__ */ r(
    Oe,
    {
      variant: b > 0 ? "warning" : "default",
      padding: "default",
      className: "transition-all duration-200",
      children: /* @__PURE__ */ r("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4", children: [
        /* @__PURE__ */ r("div", { className: "flex items-start sm:items-center gap-3 sm:gap-3.5 min-w-0", children: [
          /* @__PURE__ */ r(
            "div",
            {
              className: `h-9 w-9 sm:h-11 sm:w-11 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 border ${b > 0 ? "bg-amber-500/15 border-amber-500/30 text-amber-400" : h ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : "bg-ha-card-subtle border-ha-border text-ha-muted"}`,
              children: b > 0 ? /* @__PURE__ */ r(ho, { className: "h-5 w-5 sm:h-6 sm:w-6" }) : /* @__PURE__ */ r(ue, { className: "h-5 w-5 sm:h-6 sm:w-6" })
            }
          ),
          /* @__PURE__ */ r("div", { className: "min-w-0", children: [
            /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2", children: [
              /* @__PURE__ */ r("h2", { className: "text-sm sm:text-base font-bold text-ha-text tracking-tight flex items-center gap-1.5 sm:gap-2", children: [
                /* @__PURE__ */ r("span", { children: "Fleet Firmware" }),
                h && u ? l && c && /* @__PURE__ */ r("span", { className: "font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-400 border border-sky-500/30 font-medium", children: [
                  c.toUpperCase(),
                  " • ",
                  u
                ] }) : /* @__PURE__ */ r("span", { className: "font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full bg-ha-card-subtle text-ha-muted border border-ha-border font-medium", children: "No Stable Release" })
              ] }),
              h ? /* @__PURE__ */ r("span", { className: "font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full border font-medium bg-ha-card-subtle text-ha-text border-ha-border", children: "Stable Channel" }) : /* @__PURE__ */ r("span", { className: "font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full border font-medium bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30", children: "Pre-release Testing" }),
              b > 0 ? /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/30", children: [
                /* @__PURE__ */ r(He, { className: "h-3 w-3" }),
                /* @__PURE__ */ r("span", { children: [
                  b,
                  " ",
                  b === 1 ? "Node" : "Nodes",
                  " Outdated"
                ] })
              ] }) : h && v ? /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30", children: [
                /* @__PURE__ */ r(ue, { className: "h-3 w-3" }),
                /* @__PURE__ */ r("span", { children: "All Up to Date" })
              ] }) : /* @__PURE__ */ r("span", { className: "hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-ha-card-subtle text-ha-muted border border-ha-border", children: "No Major Release Yet" })
            ] }),
            /* @__PURE__ */ r("p", { className: "text-xs sm:text-sm text-ha-muted mt-1 leading-relaxed", children: b > 0 ? /* @__PURE__ */ r("span", { children: [
              "Differential OTA update ready for",
              " ",
              /* @__PURE__ */ r("strong", { className: "text-ha-text font-semibold", children: _.join(", ") }),
              ". Controllers can be updated over LAN without losing calibration."
            ] }) : h ? /* @__PURE__ */ r("span", { children: "Your OpenHVAC controllers are running the verified stable release with active telemetry guards." }) : /* @__PURE__ */ r("span", { children: "No production stable release on GitHub yet. Individual controllers can be tested with pre-release builds below." }) })
          ] })
        ] }),
        /* @__PURE__ */ r("div", { className: "grid grid-cols-2 gap-2 w-full sm:w-auto sm:flex sm:items-center sm:gap-2.5 shrink-0 pt-1 sm:pt-0", children: [
          /* @__PURE__ */ r(
            O,
            {
              variant: "outline",
              size: "sm",
              onClick: y,
              className: "h-9 px-3 sm:px-3.5 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
              children: [
                /* @__PURE__ */ r(Te, { className: "h-4 w-4 text-sky-400 shrink-0" }),
                /* @__PURE__ */ r("span", { className: "truncate", children: "Changelog" })
              ]
            }
          ),
          /* @__PURE__ */ r(
            O,
            {
              variant: "outline",
              size: "sm",
              disabled: a,
              onClick: () => n(),
              className: "h-9 px-3 sm:px-3.5 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
              children: [
                /* @__PURE__ */ r(
                  ma,
                  {
                    className: `h-4 w-4 text-sky-400 shrink-0 ${a ? "animate-spin" : ""}`
                  }
                ),
                /* @__PURE__ */ r("span", { className: "truncate", children: a ? "Checking..." : "Check Updates" })
              ]
            }
          ),
          b > 0 && u && /* @__PURE__ */ r(
            O,
            {
              size: "sm",
              onClick: () => s(u),
              className: "col-span-2 sm:col-span-1 h-9 px-4 text-xs sm:text-sm bg-amber-600 hover:bg-amber-500 text-white font-medium flex items-center justify-center gap-2 shadow-sm transition-colors",
              children: [
                /* @__PURE__ */ r(Et, { className: "h-4 w-4 shrink-0" }),
                /* @__PURE__ */ r("span", { children: [
                  "Update Fleet (",
                  b,
                  ")"
                ] })
              ]
            }
          )
        ] })
      ] })
    }
  );
}, Ma = ({
  statusMessage: e,
  countdown: t,
  onDismiss: a,
  className: n
}) => /* @__PURE__ */ r(
  je,
  {
    variant: "success",
    icon: /* @__PURE__ */ r(ue, { className: "h-5 w-5 text-emerald-400 shrink-0 mt-0.5" }),
    title: "Firmware Update Complete",
    description: /* @__PURE__ */ r("span", { children: [
      e || "Active partition validated and committed to otadata. Rollback cancelled.",
      t !== void 0 && t > 0 && /* @__PURE__ */ r("span", { className: "font-mono text-[11px] text-emerald-400/90 ml-2", children: [
        "(Dismissing in ",
        t,
        "s)"
      ] })
    ] }),
    actions: /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: (o) => {
          o.stopPropagation(), a();
        },
        className: "p-1 rounded text-emerald-300 hover:text-emerald-100 hover:bg-emerald-500/20 transition",
        title: "Dismiss",
        children: /* @__PURE__ */ r(Ee, { className: "h-4 w-4" })
      }
    ),
    className: n
  }
), Fa = ({
  attemptedVersion: e,
  revertedSlot: t,
  reason: a,
  onInspect: n,
  onDismiss: o,
  className: s
}) => /* @__PURE__ */ r(
  je,
  {
    variant: "error",
    icon: /* @__PURE__ */ r(Ce, { className: "h-5 w-5 text-rose-400 shrink-0 mt-0.5" }),
    title: "Firmware Rollback Detected",
    description: /* @__PURE__ */ r("span", { children: [
      "Version",
      " ",
      /* @__PURE__ */ r("span", { className: "font-mono font-medium text-rose-100", children: /* @__PURE__ */ r(G, { value: e }) }),
      " ",
      "failed to boot and rolled back to",
      " ",
      /* @__PURE__ */ r("span", { className: "font-mono font-medium text-rose-100", children: /* @__PURE__ */ r(G, { value: t }) }),
      a ? ` (${a}).` : "."
    ] }),
    actions: /* @__PURE__ */ r(E, { children: [
      /* @__PURE__ */ r(
        O,
        {
          variant: "outline",
          size: "sm",
          onClick: (i) => {
            i.stopPropagation(), n();
          },
          className: "border-rose-500/40 bg-rose-950/40 text-rose-200 hover:bg-rose-900/60 hover:text-white shrink-0 h-8 px-2.5 text-xs",
          children: "Inspect Diagnostics"
        }
      ),
      /* @__PURE__ */ r(
        O,
        {
          variant: "outline",
          size: "sm",
          onClick: (i) => {
            i.stopPropagation(), o();
          },
          className: "border-rose-500/40 bg-rose-950/40 text-rose-200 hover:bg-rose-900/60 hover:text-white shrink-0 h-8 px-2.5 text-xs allow-offline",
          children: "Dismiss"
        }
      )
    ] }),
    className: s
  }
);
function Ta(e, t, a = 5) {
  const [n, o] = V(!1), [s, i] = V(a), l = oe(e), c = e === "completed" || !!t && (t.toLowerCase().includes("sealed") || t.toLowerCase().includes("completed"));
  Z(() => {
    if (e === "flashing" || e === "downloading" || e === "verifying_slot" || e === "rebooting") {
      o(!1), i(a), l.current = e;
      return;
    }
    if (c && !n) {
      const m = setInterval(() => {
        i((h) => h <= 1 ? (clearInterval(m), o(!0), 0) : h - 1);
      }, 1e3);
      return l.current = e, () => clearInterval(m);
    }
    c || (o(!1), i(a)), l.current = e;
  }, [e, t, c, n, a]);
  const d = () => {
    o(!0);
  };
  return {
    showNotice: !!(c && !n && s > 0),
    countdown: s,
    dismissNotice: d
  };
}
const gr = 233, xr = 2882360370, Os = 1330140739, js = 1984 * 1024, Us = ["linkerlabs.openhvac", "openhvac"];
function fe(e, t, a) {
  const n = [];
  for (let o = 0; o < a; o++) {
    const s = e.getUint8(t + o);
    if (s === 0) break;
    n.push(s);
  }
  return String.fromCharCode(...n).trim();
}
async function Is(e) {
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
  if (t > js)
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
  const a = Math.min(t, 256 * 1024), o = await e.slice(0, a).arrayBuffer(), s = new DataView(o), i = s.getUint8(0);
  if (i !== gr)
    return {
      isValid: !1,
      projectName: "unknown",
      version: "unknown",
      brand: "unknown",
      buildTimestamp: "unknown",
      idfVersion: "unknown",
      elfSha256: "—",
      fileSize: t,
      rejectionReason: `Invalid ESP32 image header: expected magic byte 0x${gr.toString(16).toUpperCase()}, found 0x${i.toString(16).toUpperCase()}.`
    };
  let l = -1;
  const c = a - 176;
  for (let g = 32; g <= c; g += 4)
    if (s.getUint32(g, !0) === xr) {
      l = g;
      break;
    }
  if (l === -1) {
    for (let g = 0; g <= c; g++)
      if (s.getUint32(g, !0) === xr) {
        l = g;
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
  const d = fe(s, l + 16, 32), m = fe(s, l + 48, 32), h = fe(s, l + 80, 16), p = fe(s, l + 96, 16), u = fe(s, l + 112, 32);
  let f = "";
  for (let g = 0; g < 32; g++) {
    const N = s.getUint8(l + 144 + g);
    f += N.toString(16).padStart(2, "0");
  }
  const b = m.toLowerCase();
  if (!Us.some(
    (g) => b === g || b.startsWith(`${g}.`) || b.startsWith(`${g}-`)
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
  let _ = "universal", y = d;
  for (let g = 0; g <= a - 80; g += 4)
    if (s.getUint32(g, !0) === Os) {
      const N = fe(s, g + 8, 16), $ = fe(s, g + 24, 16);
      N && (_ = N), $ && (y = $);
      break;
    }
  return {
    isValid: !0,
    projectName: m,
    version: y || "custom",
    brand: _,
    buildTimestamp: `${p} ${h}`.trim() || "unknown",
    idfVersion: u,
    elfSha256: f,
    fileSize: t
  };
}
function qs(e, t) {
  const a = w(($) => $.hass), n = w(($) => $.fetchFleet), [o, s] = V(null), [i, l] = V(null), [c, d] = V(!1), [m, h] = V(!1), [p, u] = V(0), [f, b] = V(null), [v, _] = V(null), y = Q(async ($) => {
    s($), b(null), _(null), d(!0);
    try {
      const A = await Is($);
      l(A), A.isValid || b(A.rejectionReason || "Invalid firmware image.");
    } catch (A) {
      const k = A instanceof Error ? A.message : String(A);
      b(`Failed to inspect binary: ${k}`), l(null);
    } finally {
      d(!1);
    }
  }, []), g = Q(() => {
    s(null), l(null), b(null), _(null), u(0), h(!1);
  }, []), N = Q(async () => {
    if (!(!o || !i || !i.isValid || !e || !a)) {
      h(!0), b(null), u(0);
      try {
        const $ = a.auth;
        let A = "";
        if (typeof $?.getAccessToken == "function")
          try {
            A = await $.getAccessToken();
          } catch (M) {
            console.warn("[OpenHVAC] Failed to refresh access token via auth.getAccessToken():", M);
          }
        A || (A = $?.data?.access_token || $?.accessToken || $?._accessToken || "");
        const k = new FormData();
        k.append("file", o, o.name);
        const T = await new Promise((M, D) => {
          const C = new XMLHttpRequest();
          C.open("POST", "/api/linkerlabs/ota_upload", !0), A && C.setRequestHeader("Authorization", `Bearer ${A}`), C.upload.onprogress = (F) => {
            if (F.lengthComputable) {
              const H = Math.min(100, Math.round(F.loaded / F.total * 100));
              u(H);
            }
          }, C.onload = () => {
            if (C.status >= 200 && C.status < 300)
              try {
                const F = JSON.parse(C.responseText);
                F.success && F.staging_id ? M(F.staging_id) : D(new Error(F.message || F.error || "Upload failed"));
              } catch {
                D(new Error("Invalid response from server"));
              }
            else
              try {
                const F = JSON.parse(C.responseText);
                D(new Error(F.message || F.error || `HTTP ${C.status}`));
              } catch {
                D(new Error(`Server upload rejected with HTTP ${C.status}`));
              }
          }, C.onerror = () => {
            D(new Error("Network connection error during upload"));
          }, C.send(k);
        }), B = await K(a, {
          type: "linkerlabs/fleet/flash_manual",
          entry_id: e.entry_id,
          staging_id: T
        });
        if (!B || B.success === !1)
          throw new Error("Failed to initiate OTA flashing task on node");
        await n(!0), t && t();
      } catch ($) {
        const A = $ instanceof Error ? $.message : String($);
        b(A);
      } finally {
        h(!1);
      }
    }
  }, [o, i, e, a, n, t]);
  return {
    file: o,
    inspection: i,
    isInspecting: c,
    isUploading: m,
    uploadProgress: p,
    error: f,
    successMessage: v,
    handleSelectFile: y,
    handleClear: g,
    handleUploadAndFlash: N
  };
}
const Ws = ({
  open: e,
  onClose: t,
  node: a
}) => {
  const n = oe(null), [o, s] = V(!1), i = w((k) => k.expandedNodes), l = w((k) => k.toggleAccordion), {
    file: c,
    inspection: d,
    isInspecting: m,
    isUploading: h,
    uploadProgress: p,
    error: u,
    successMessage: f,
    handleSelectFile: b,
    handleClear: v,
    handleUploadAndFlash: _
  } = qs(a, () => {
    a && !i.has(a.node_id) && l(a.node_id), v(), t();
  });
  if (!a) return null;
  const y = (k) => {
    k.preventDefault(), k.stopPropagation(), s(!0);
  }, g = (k) => {
    k.preventDefault(), k.stopPropagation(), s(!1);
  }, N = (k) => {
    if (k.preventDefault(), k.stopPropagation(), s(!1), k.dataTransfer?.files && k.dataTransfer.files.length > 0) {
      const T = k.dataTransfer.files[0];
      b(T);
    }
  }, $ = (k) => {
    const T = k.target;
    T.files && T.files.length > 0 && b(T.files[0]);
  }, A = !c || !d || !d.isValid || m || h || a.is_online === !1;
  return /* @__PURE__ */ r(
    Ue,
    {
      open: e,
      onOpenChange: (k) => {
        !k && !h && (v(), t());
      },
      size: "md",
      icon: /* @__PURE__ */ r(kt, { className: "h-5 w-5" }),
      iconClassName: "bg-purple-500/10 text-purple-400 border border-purple-500/20",
      title: /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ r("span", { children: "Manual OTA Binary Flasher" }),
        /* @__PURE__ */ r(
          ee,
          {
            variant: "outline",
            className: "font-mono text-[11px] bg-ha-card-subtle text-ha-muted border-ha-border",
            children: a.mac_suffix
          }
        )
      ] }),
      subtitle: /* @__PURE__ */ r("span", { children: [
        "Flash a custom or developer differential ",
        /* @__PURE__ */ r("code", { className: "font-mono text-ha-text font-semibold", children: ".ota.bin" }),
        " directly to ",
        /* @__PURE__ */ r("strong", { children: a.name }),
        " over LAN port 3232."
      ] }),
      footer: /* @__PURE__ */ r("div", { className: "flex items-center justify-between w-full", children: [
        /* @__PURE__ */ r(
          O,
          {
            type: "button",
            variant: "ghost",
            size: "sm",
            onClick: () => {
              v(), t();
            },
            disabled: h,
            className: "text-ha-muted hover:text-ha-text",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ r(
          O,
          {
            type: "button",
            size: "sm",
            onClick: _,
            disabled: A,
            className: "bg-ha-primary hover:bg-ha-primary/90 text-white flex items-center gap-2",
            children: h ? /* @__PURE__ */ r(E, { children: [
              /* @__PURE__ */ r(se, { className: "h-4 w-4 animate-spin shrink-0" }),
              /* @__PURE__ */ r("span", { children: [
                "Uploading to Hub (",
                p,
                "%)..."
              ] })
            ] }) : /* @__PURE__ */ r(E, { children: [
              /* @__PURE__ */ r(kt, { className: "h-4 w-4 shrink-0" }),
              /* @__PURE__ */ r("span", { children: "Upload & Flash Image" })
            ] })
          }
        )
      ] }),
      children: /* @__PURE__ */ r("div", { className: "space-y-4", children: [
        a.is_online === !1 && /* @__PURE__ */ r("div", { className: "rounded-lg bg-rose-500/10 border border-rose-500/30 p-3 text-rose-300 text-xs sm:text-sm flex items-center gap-2.5", children: [
          /* @__PURE__ */ r(Ce, { className: "h-4 w-4 text-rose-400 shrink-0" }),
          /* @__PURE__ */ r("span", { children: "Target controller is currently offline. Power on the device to flash." })
        ] }),
        /* @__PURE__ */ r(
          "input",
          {
            ref: n,
            type: "file",
            accept: ".ota.bin",
            onChange: $,
            className: "hidden"
          }
        ),
        !c && /* @__PURE__ */ r(
          "div",
          {
            onDragOver: y,
            onDragLeave: g,
            onDrop: N,
            onClick: () => n.current?.click(),
            className: `border-2 border-dashed rounded-xl p-6 sm:p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-colors ${o ? "border-ha-primary bg-ha-primary/10" : "border-ha-border hover:border-ha-primary/50 bg-ha-card-subtle/40 hover:bg-ha-card-subtle"}`,
            children: [
              /* @__PURE__ */ r("div", { className: "h-12 w-12 rounded-xl bg-ha-card border border-ha-border flex items-center justify-center text-ha-primary mb-3 shadow-inner", children: /* @__PURE__ */ r(ca, { className: "h-6 w-6" }) }),
              /* @__PURE__ */ r("div", { className: "text-sm font-semibold text-ha-text", children: [
                "Drag & drop your firmware image here, or",
                " ",
                /* @__PURE__ */ r("span", { className: "text-ha-primary underline underline-offset-2", children: "browse" })
              ] }),
              /* @__PURE__ */ r("div", { className: "text-xs text-ha-muted mt-1.5 max-w-sm", children: [
                "Supports ESP32 differential ",
                /* @__PURE__ */ r("span", { className: "font-mono text-ha-text font-semibold", children: ".ota.bin" }),
                " images only (maximum 1.98 MB)."
              ] }),
              /* @__PURE__ */ r("div", { className: "mt-4 flex items-center gap-1.5 text-[11px] font-medium text-ha-muted bg-ha-card px-2.5 py-1 rounded-md border border-ha-border", children: [
                /* @__PURE__ */ r($e, { className: "h-3.5 w-3.5 text-sky-400 shrink-0" }),
                /* @__PURE__ */ r("span", { children: "Strict Silicon Gate: Only LinkerLabs OpenHVAC images accepted" })
              ] })
            ]
          }
        ),
        m && /* @__PURE__ */ r("div", { className: "rounded-xl border border-ha-border bg-ha-card-subtle/50 p-6 flex flex-col items-center justify-center text-center", children: [
          /* @__PURE__ */ r(se, { className: "h-6 w-6 text-ha-primary animate-spin mb-2" }),
          /* @__PURE__ */ r("div", { className: "text-sm font-medium text-ha-text", children: "Parsing ESP-IDF Binary Headers..." }),
          /* @__PURE__ */ r("div", { className: "text-xs text-ha-muted mt-0.5", children: "Validating signature and partition bounds" })
        ] }),
        c && !m && d && !d.isValid && /* @__PURE__ */ r("div", { className: "space-y-3", children: [
          /* @__PURE__ */ r("div", { className: "rounded-xl bg-rose-500/10 border border-rose-500/30 p-4 text-rose-300", children: /* @__PURE__ */ r("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ r(Ce, { className: "h-5 w-5 text-rose-400 shrink-0 mt-0.5" }),
            /* @__PURE__ */ r("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ r("div", { className: "text-sm font-semibold text-rose-200", children: "Firmware Image Rejected" }),
              /* @__PURE__ */ r("div", { className: "text-xs mt-1 text-rose-300/90 leading-relaxed font-sans", children: d.rejectionReason }),
              /* @__PURE__ */ r("div", { className: "text-[11px] text-rose-400 mt-2 font-mono", children: [
                "File: ",
                c.name,
                " (",
                mr(c.size),
                ")"
              ] })
            ] })
          ] }) }),
          /* @__PURE__ */ r(
            O,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              onClick: v,
              className: "w-full border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle",
              children: "Choose a Different Binary"
            }
          )
        ] }),
        c && !m && d && d.isValid && /* @__PURE__ */ r("div", { className: "space-y-3.5", children: [
          /* @__PURE__ */ r("div", { className: "flex items-center justify-between p-3 rounded-lg bg-ha-card-subtle border border-ha-border", children: [
            /* @__PURE__ */ r("div", { className: "flex items-center gap-2.5 min-w-0", children: [
              /* @__PURE__ */ r("div", { className: "h-8 w-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0", children: /* @__PURE__ */ r(ue, { className: "h-4 w-4" }) }),
              /* @__PURE__ */ r("div", { className: "min-w-0", children: [
                /* @__PURE__ */ r("div", { className: "text-sm font-semibold text-ha-text truncate", children: c.name }),
                /* @__PURE__ */ r("div", { className: "text-xs text-ha-muted font-mono", children: mr(d.fileSize) })
              ] })
            ] }),
            !h && /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                onClick: v,
                className: "p-1 rounded-md text-ha-muted hover:text-ha-text hover:bg-ha-border/40 transition",
                title: "Remove selected file",
                children: /* @__PURE__ */ r(Ee, { className: "h-4 w-4" })
              }
            )
          ] }),
          /* @__PURE__ */ r("div", { className: "grid grid-cols-2 gap-2 text-xs font-sans", children: [
            { label: "Project Signature", icon: $e, color: "text-emerald-400", val: d.projectName, mono: !0, truncate: !0 },
            { label: "Target Chip", icon: Fe, color: "text-sky-400", val: "ESP32 (WROOM-32UE)" },
            { label: "Embedded Version", icon: ze, color: "text-amber-400", val: d.version, mono: !0 },
            { label: "Detected Profile", icon: da, color: "text-purple-400", val: d.brand, capitalize: !0 }
          ].map(({ label: k, icon: T, color: B, val: M, mono: D, truncate: C, capitalize: F }) => /* @__PURE__ */ r("div", { className: "p-2.5 rounded-lg border border-ha-border bg-ha-card", children: [
            /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5 text-ha-muted mb-1", children: [
              /* @__PURE__ */ r(T, { className: `h-3.5 w-3.5 ${B}` }),
              /* @__PURE__ */ r("span", { children: k })
            ] }),
            /* @__PURE__ */ r("div", { className: `font-semibold text-ha-text ${D ? "font-mono" : ""} ${C ? "truncate" : ""} ${F ? "capitalize" : ""}`, children: M })
          ] }, k)) }),
          /* @__PURE__ */ r("div", { className: "p-2.5 rounded-lg border border-ha-border bg-ha-card-subtle/50 text-[11px] text-ha-muted space-y-1 font-mono", children: [
            /* @__PURE__ */ r("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ r("span", { children: "Build Date:" }),
              /* @__PURE__ */ r("span", { className: "text-ha-text", children: d.buildTimestamp })
            ] }),
            /* @__PURE__ */ r("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ r("span", { children: "ELF SHA-256:" }),
              /* @__PURE__ */ r("span", { className: "text-ha-text truncate max-w-[200px]", title: d.elfSha256, children: [
                d.elfSha256.slice(0, 16),
                "…"
              ] })
            ] })
          ] })
        ] }),
        h && /* @__PURE__ */ r("div", { className: "space-y-2 pt-1 animate-in fade-in-50", children: [
          /* @__PURE__ */ r("div", { className: "flex items-center justify-between text-xs", children: [
            /* @__PURE__ */ r("span", { className: "text-ha-muted", children: "Uploading binary to Home Assistant hub..." }),
            /* @__PURE__ */ r("span", { className: "font-mono font-semibold text-ha-primary", children: [
              p,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ r(Kt, { value: p, className: "h-2" })
        ] }),
        u && /* @__PURE__ */ r("div", { className: "rounded-lg bg-rose-500/10 border border-rose-500/30 p-3 text-rose-300 text-xs flex items-center gap-2", children: [
          /* @__PURE__ */ r(Ce, { className: "h-4 w-4 text-rose-400 shrink-0" }),
          /* @__PURE__ */ r("span", { children: u })
        ] }),
        f && !u && /* @__PURE__ */ r("div", { className: "rounded-lg bg-emerald-500/10 border border-emerald-500/30 p-3 text-emerald-300 text-xs flex items-center gap-2", children: [
          /* @__PURE__ */ r(ue, { className: "h-4 w-4 text-emerald-400 shrink-0" }),
          /* @__PURE__ */ r("span", { children: f })
        ] })
      ] })
    }
  );
};
function Ks(e) {
  if (e.telemetry_state === "off" || e.is_online === !1)
    return "0 Hz (Dormant Sleep)";
  if (typeof e.effective_interval_s == "number" && e.effective_interval_s > 0) {
    const t = e.is_focused ? "Focused" : "Background";
    return `${e.effective_interval_s.toFixed(1)}s (${t})`;
  }
  return e.telemetry_state === "real" ? "1.0s (Real-Time)" : e.telemetry_state === "eco" ? "5.0s (Eco Background)" : "Unknown";
}
function Gs(e, t) {
  const a = e.telemetry, n = e.advanced_telemetry || {}, o = Vt(e.last_seen, t, {
    withDatePrefix: !1,
    fallback: e.last_seen_time || e.last_seen_formatted
  }), s = a?.static?.mfgBatch || n.mfg_batch, i = a?.static?.identityCrc || n.identity_crc, l = s && i ? `${s} (${i})` : s || i || void 0, c = a?.static?.calVrefMv ?? n.cal_vref ?? n.cal_vref_mv, d = a?.static?.adcDivider ?? n.adc_divider, m = c != null && d != null ? `${c} mV / ${d}` : c != null ? `${c} mV` : d != null ? `div ${d}` : void 0, h = a?.live?.freeHeapKb ?? n.free_heap_kb, p = a?.live?.minHeapKb ?? n.min_heap_kb, u = h != null && p != null ? `${Number(h).toFixed(0)} KB / ${Number(p).toFixed(0)} KB` : h != null ? `${Number(h).toFixed(0)} KB` : p != null ? `min ${Number(p).toFixed(0)} KB` : void 0, f = (a?.live?.busStatus || n.bus_status || e.bus_status || "").toLowerCase(), b = a?.live?.latencyMs ?? n.latency_ms, v = a?.live?.framingErrors ?? n.framing_errors, _ = a?.live?.parityErrors ?? n.parity_errors, y = a?.live?.fifoOverflows ?? n.fifo_overflows, g = a?.live?.cableDisconnected ?? n.cable_disconnected, N = a?.live?.polarityReversed ?? n.polarity_reversed;
  let $, A = "normal", k;
  f === "boot_grace" ? ($ = "Initializing (Grace Period)", A = "info", k = "Waiting for initial HVAC bus handshake…") : f === "synced" ? ($ = "Connected", A = "success", k = "HVAC bus synchronized and active.") : f === "cable_disconnected" ? ($ = "Disconnected", A = "error", k = "No response from HVAC unit. Check that the cable is plugged in and the AC unit is powered on.") : f === "polarity_inverted" ? ($ = "Polarity Reversed", A = "error", k = "Signal polarity is inverted. Swap the A/B (or +/-) wires on the HVAC terminal block.") : f === "noisy" ? ($ = "Signal Noise / Baud Fault", A = "warning", k = `High framing errors detected (${v ?? 0}). Check for loose wiring, EMI near power lines, or baud rate mismatch.`) : f === "parity_error" ? ($ = "Parity / Data Corruption", A = "warning", k = `Parity errors detected (${_ ?? 0}). Verify serial parity settings or check cable shielding/grounding.`) : f === "protocol_mismatch" ? ($ = "Protocol Mismatch", A = "warning", k = "Bus traffic detected, but protocol does not match the selected HVAC brand.") : g === !0 ? ($ = "Disconnected", A = "error", k = "No response from HVAC unit. Check that the cable is plugged in and the AC unit is powered on.") : N === !0 ? ($ = "Polarity Reversed", A = "error", k = "Signal polarity is inverted. Swap the A/B (or +/-) wires on the HVAC terminal block.") : g === !1 ? ($ = "Connected", A = "success", k = "HVAC bus synchronized and active.") : ($ = "—", A = "normal", k = "—");
  const T = b != null ? `${b} ms` : void 0, M = v != null || _ != null || y != null ? `Framing: ${v ?? 0} | Parity: ${_ ?? 0}${y != null ? ` | FIFO: ${y}` : ""}` : void 0, D = Number(v || 0) + Number(_ || 0) + Number(y || 0) > 0 ? "warning" : "normal", C = a?.live?.baud ?? n.baud, F = C != null ? `${C} baud` : void 0, H = a?.live?.hvacDriver || n.hvac_driver || n.driver || n.driver_name || e.brand, x = H ? H.charAt(0).toUpperCase() + H.slice(1) : void 0, L = a?.live?.hvacLibVersion || n.hvac_lib_version || n.driver_lib, X = x && L ? `${x} v${L}` : x || (L ? `v${L}` : void 0);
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
          value: Ks(e),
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
          value: a?.static?.identitySource || wt(n.identity_source),
          title: a?.static?.identitySource || wt(n.identity_source)
        },
        {
          label: "Hardware SKU",
          value: e.serial_number || a?.static?.hwSku || ta(n.hw_sku, e.board_rev)
        },
        {
          label: "Mfg Batch / CRC",
          value: l
        },
        {
          label: "Hardware Rev",
          value: e.board_rev || a?.static?.boardRev
        },
        {
          label: "Signature Status",
          value: a?.static?.isSigned || n.identity_status === "genuine_calibrated" ? "Genuine Signed (Ed25519)" : n.auth_sig && n.auth_sig !== "unknown" ? "Bench Provisioned (Unburned)" : "Unsigned / Unburned",
          status: a?.static?.isSigned || n.identity_status === "genuine_calibrated" ? "success" : "muted"
        },
        {
          label: "Git Commit",
          value: a?.static?.commitHash || Pe(n.commit) || Pe(n.git_commit)
        },
        {
          label: "Build Timestamp",
          value: ea(
            a?.static?.buildTime ?? n.build_time ?? n.compile_time ?? n.compilation_time,
            t
          )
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
          value: a?.live?.supplyVoltage ?? n.supply_voltage,
          unit: "V",
          format: (W) => Number(W).toFixed(2),
          status: a?.live?.powerFault ? "error" : "normal"
        },
        {
          label: "Cold Boot Voltage",
          value: a?.live?.coldVoltage,
          unit: "V",
          format: (W) => Number(W).toFixed(2)
        },
        {
          label: "Max RF Load Dip",
          value: a?.live?.voltageDipMv ?? n.voltage_dip_mv,
          unit: "mV",
          status: Number(a?.live?.voltageDipMv ?? n.voltage_dip_mv ?? 0) > 300 ? "warning" : "normal"
        },
        {
          label: "Vref Cal / Divider",
          value: m
        },
        {
          label: "Power Fault Flag",
          value: a?.live?.powerFault !== void 0 ? a.live.powerFault ? "FAULT DETECTED" : "NOMINAL" : void 0,
          status: a?.live?.powerFault ? "error" : "success"
        },
        {
          label: "Brownouts Counter",
          value: a?.live?.brownouts ?? n.brownouts,
          status: Number(a?.live?.brownouts ?? n.brownouts ?? 0) > 0 ? "error" : "normal"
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
          value: a?.live?.internalTempC ?? n.internal_temp_c,
          unit: "°C",
          format: (W) => Number(W).toFixed(1)
        },
        {
          label: "Active Partition",
          value: e.active_slot || a?.ota?.runningSlot || n.running_slot,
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
          label: "HVAC Bus Status",
          value: $,
          status: A,
          title: k
        },
        {
          label: "Diagnosis & Action",
          value: k,
          title: k,
          status: A === "error" || A === "warning" || A === "info" ? A : "muted"
        },
        {
          label: "Response Latency",
          value: T
        },
        {
          label: "Hardware UART Errors",
          value: M,
          status: D
        },
        {
          label: "Bus Baud Rate",
          value: F
        },
        {
          label: "HVAC Protocol Driver",
          value: X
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
          value: a?.live?.wifiRssi ?? n.wifi_rssi ?? n.initial_rssi,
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
const Ys = {
  activity: ye,
  cpu: Fe,
  zap: jt,
  layers: ze,
  radio: Oo,
  shield: $e
}, Da = ({
  node: e,
  onClose: t
}) => {
  const [a, n] = V(!1), o = w((l) => l.hass), s = J.useMemo(
    () => Gs(e, o),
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
  return /* @__PURE__ */ r("div", { className: "rounded-2xl bg-ha-card/90 backdrop-blur-md border border-white/[0.06] text-ha-text text-xs p-4 sm:p-5 space-y-4 shadow-xl animate-in fade-in-50 duration-150 select-text", children: [
    /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/[0.05]", children: [
      /* @__PURE__ */ r("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ r("div", { className: "p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-xs shrink-0", children: /* @__PURE__ */ r(ye, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ r("div", { children: [
          /* @__PURE__ */ r("div", { className: "font-semibold text-sm text-ha-text tracking-tight", children: "Hardware & Fleet Telemetry Inspector" }),
          /* @__PURE__ */ r("div", { className: "text-[11px] text-ha-muted", children: "Live hardware calibration, timing cadences & protocol state engine" })
        ] })
      ] }),
      /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ r(
          "span",
          {
            className: S(
              "px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border font-mono",
              e.telemetry_state === "real" ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30 animate-pulse" : e.telemetry_state === "eco" ? "bg-sky-500/15 text-sky-400 border-sky-500/30" : "bg-ha-card-subtle text-ha-muted border-white/[0.06]"
            ),
            children: [
              "STATE: ",
              e.telemetry_state?.toUpperCase() || "OFF"
            ]
          }
        ),
        /* @__PURE__ */ r(
          O,
          {
            variant: "outline",
            size: "sm",
            onClick: i,
            className: "h-7 px-2.5 text-xs bg-ha-card-subtle/80 border border-white/[0.08] text-ha-text hover:bg-white/[0.06] rounded-lg gap-1.5 transition",
            title: "Copy full telemetry JSON payload for bug reporting and support",
            children: [
              a ? /* @__PURE__ */ r(_e, { className: "h-3.5 w-3.5 text-emerald-400" }) : /* @__PURE__ */ r(Bt, { className: "h-3.5 w-3.5 text-ha-muted" }),
              /* @__PURE__ */ r("span", { children: a ? "Copied" : "Copy Payload" })
            ]
          }
        ),
        /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            onClick: t,
            className: "p-1.5 rounded-lg text-ha-muted hover:text-ha-text hover:bg-white/[0.06] transition",
            title: "Close Inspector",
            children: /* @__PURE__ */ r(Ee, { className: "h-4 w-4" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ r("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3", children: s.map((l) => {
      const c = Ys[l.iconType] || ye;
      return /* @__PURE__ */ r(
        "div",
        {
          className: "p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2",
          children: [
            /* @__PURE__ */ r("div", { className: "flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight", children: [
              /* @__PURE__ */ r(
                "span",
                {
                  className: S(
                    "p-1 rounded-md shrink-0",
                    l.badgeBg,
                    l.colorClass
                  ),
                  children: /* @__PURE__ */ r(c, { className: "h-3.5 w-3.5" })
                }
              ),
              /* @__PURE__ */ r("span", { children: l.title })
            ] }),
            /* @__PURE__ */ r("div", { className: "space-y-0.5", children: l.rows.map((d) => /* @__PURE__ */ r(
              bs,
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
}, Xs = ({
  node: e,
  isExpanded: t,
  selectedBrand: a,
  selectedVersion: n,
  isSubmitting: o,
  errorMessage: s,
  onToggle: i,
  onBrandChange: l,
  onVersionChange: c,
  onFlash: d
}) => {
  const m = w((M) => M.setActiveModal), h = w((M) => M.cancelFlash), p = w((M) => M.dismissRollbackAlert), u = w((M) => M.focusNode), f = w((M) => M.probeNode), [b, v] = J.useState(!1), {
    showNotice: _,
    countdown: y,
    dismissNotice: g
  } = Ta(e.ota_state, e.status_message, 5);
  J.useEffect(() => {
    if (!b) return;
    const M = e.node_id || e.entry_id;
    return f(e.entry_id), u(M), () => {
      u(null);
    };
  }, [b, e.node_id, e.entry_id, u, f]);
  const N = ra(e), $ = e.is_online !== !1, { hasUpdate: A } = Rt(e), k = $ && !!N.hasAlert, T = J.useMemo(
    () => e.available_brands && e.available_brands.length > 0 ? e.available_brands : e.brand ? [e.brand] : [],
    [e.available_brands, e.brand]
  ), B = J.useMemo(
    () => e.available_versions && e.available_versions.length > 0 ? e.available_versions : e.installed_version ? [e.installed_version] : [],
    [e.available_versions, e.installed_version]
  );
  return /* @__PURE__ */ r(
    Oe,
    {
      padding: "none",
      className: `mb-4 transition-all ${t ? "overflow-visible" : "overflow-hidden"}`,
      children: [
        /* @__PURE__ */ r(
          "div",
          {
            onClick: () => i(e.node_id),
            className: "flex items-center justify-between p-3.5 sm:p-4.5 cursor-pointer hover:bg-ha-card-subtle/50 transition-colors gap-2.5 sm:gap-3 select-none",
            children: [
              /* @__PURE__ */ r("div", { className: "flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1", children: [
                /* @__PURE__ */ r(
                  "div",
                  {
                    className: `p-1.5 sm:p-2 rounded-lg border transition-transform duration-200 shrink-0 ${t ? "bg-ha-card-subtle border-ha-border rotate-180" : "bg-ha-card border-ha-border"}`,
                    children: /* @__PURE__ */ r(Pt, { className: "h-4 w-4 text-ha-muted" })
                  }
                ),
                /* @__PURE__ */ r(
                  Sa,
                  {
                    isOnline: $,
                    hasUpdate: A,
                    hasError: k
                  }
                ),
                /* @__PURE__ */ r("div", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ r("div", { className: "text-sm sm:text-base font-semibold text-ha-text truncate", children: e.name || "OpenHVAC" }),
                  /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-ha-muted mt-0.5 font-mono", children: [
                    /* @__PURE__ */ r("span", { className: "text-ha-text font-sans", children: e.area || "Unassigned" }),
                    /* @__PURE__ */ r("span", { children: "•" }),
                    /* @__PURE__ */ r("span", { className: "text-ha-muted", children: [
                      e.host,
                      !$ && " (Offline)"
                    ] }),
                    e.serial_number && /* @__PURE__ */ r(E, { children: [
                      /* @__PURE__ */ r("span", { children: "•" }),
                      /* @__PURE__ */ r("span", { className: "text-ha-muted/80", children: [
                        "SN: ",
                        e.serial_number
                      ] })
                    ] })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5 sm:gap-2 shrink-0", children: [
                (e.has_rollback_alert || e.rollback_alert?.active) && /* @__PURE__ */ r(
                  ee,
                  {
                    variant: "outline",
                    className: "bg-rose-500/15 text-rose-300 border-rose-500/40 text-[11px] font-semibold animate-pulse flex items-center gap-1",
                    title: `Rollback detected: reverted to ${e.rollback_alert?.reverted_slot || "previous slot"}`,
                    children: [
                      /* @__PURE__ */ r(Ce, { className: "h-3 w-3 text-rose-400" }),
                      /* @__PURE__ */ r("span", { className: "hidden xs:inline", children: "Rollback" })
                    ]
                  }
                ),
                e.ota_in_progress && /* @__PURE__ */ r(
                  Cs,
                  {
                    progress: e.ota_progress,
                    otaState: e.ota_state,
                    statusMessage: e.status_message
                  }
                ),
                _ && !e.ota_in_progress && /* @__PURE__ */ r(Aa, {}),
                e.flash_status === "verifying" && !e.ota_in_progress && !_ && /* @__PURE__ */ r(It, { variant: "full", className: "hidden sm:inline-flex" }),
                e.identity_status === "genuine_calibrated" && /* @__PURE__ */ r(Na, { isAuthentic: !0 }),
                (e.telemetry?.live?.safeRecovery || e.advanced_telemetry?.safe_recovery) && /* @__PURE__ */ r(
                  ee,
                  {
                    variant: "outline",
                    className: "bg-amber-500/15 text-amber-300 border-amber-500/40 text-[11px] font-medium flex items-center gap-1.5 animate-pulse",
                    title: "Safe Recovery: HVAC bus isolated due to repeated crashes",
                    children: [
                      /* @__PURE__ */ r(pa, { className: "h-3 w-3 text-amber-400" }),
                      /* @__PURE__ */ r("span", { children: "Safe Recovery" })
                    ]
                  }
                ),
                /* @__PURE__ */ r(
                  "button",
                  {
                    type: "button",
                    onClick: (M) => {
                      M.stopPropagation(), !b && !t && i(e.node_id), v(!b);
                    },
                    className: `p-1.5 rounded-lg border transition ${b ? "bg-amber-500/20 text-amber-300 border-amber-500/50" : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-border/40 hover:text-ha-text"}`,
                    title: "Toggle Live Hardware & Telemetry Inspector",
                    children: /* @__PURE__ */ r(ye, { className: "h-4 w-4" })
                  }
                )
              ] })
            ]
          }
        ),
        t && /* @__PURE__ */ r("div", { className: "p-3.5 sm:p-5 pt-3 border-t border-ha-border bg-ha-bg/60 space-y-4 sm:space-y-5 overflow-visible animate-in fade-in-50 duration-150", children: [
          _ && /* @__PURE__ */ r(
            Ma,
            {
              statusMessage: e.status_message,
              countdown: y,
              onDismiss: g
            }
          ),
          (e.has_rollback_alert || e.rollback_alert?.active) && /* @__PURE__ */ r(
            Fa,
            {
              attemptedVersion: e.rollback_alert?.attempted_version,
              revertedSlot: e.rollback_alert?.reverted_slot,
              reason: e.rollback_alert?.reason,
              onInspect: () => v(!0),
              onDismiss: () => p(e.node_id)
            }
          ),
          (e.telemetry?.live?.safeRecovery || e.advanced_telemetry?.safe_recovery) && /* @__PURE__ */ r(
            je,
            {
              variant: "warning",
              icon: /* @__PURE__ */ r(He, { className: "h-5 w-5 text-amber-400 shrink-0 mt-0.5" }),
              title: "Safe Recovery Mode Active",
              description: /* @__PURE__ */ r("span", { children: [
                "HVAC serial bus communication is halted to isolate the equipment after",
                " ",
                e.telemetry?.live?.unstableBoots || e.advanced_telemetry?.unstable_boots || "3",
                " ",
                "consecutive software crashes (",
                e.advanced_telemetry?.reset_reason || "Panic",
                "). Wi-Fi and OTA management remain online for diagnosis. Safe Recovery will self-heal after 30 seconds of stable runtime."
              ] }),
              actions: /* @__PURE__ */ r(
                O,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (M) => {
                    M.stopPropagation(), v(!0);
                  },
                  className: "border-amber-500/40 bg-amber-950/40 text-amber-200 hover:bg-amber-900/60 hover:text-white shrink-0 h-8 px-2.5 text-xs",
                  children: "Inspect Diagnostics"
                }
              )
            }
          ),
          /* @__PURE__ */ r(
            ba,
            {
              isOnline: $,
              lastSeen: e.last_seen,
              lastSeenFormatted: e.last_seen_formatted,
              children: [
                /* @__PURE__ */ r("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-ha-border", children: [
                  /* @__PURE__ */ r("div", { className: "grid grid-cols-2 gap-2 sm:flex sm:items-center sm:gap-2.5 w-full sm:w-auto", children: [
                    { type: "restart", label: "Restart", icon: ua, color: "text-amber-400" },
                    { type: "rollback", label: "Slot Rollback", icon: $o, color: "text-sky-400" },
                    { type: "changelog", label: "Changelog", icon: Te, color: "text-ha-muted", allowOffline: !0 },
                    { type: "terminal", label: "Live Terminal", icon: Ot, color: "text-emerald-400", title: "Open live on-demand diagnostic stream and bus sniffer" },
                    { type: "manual_ota", label: "Manual Flash", icon: kt, color: "text-purple-400", title: "Upload and flash a custom or local .bin / .ota.bin image directly over LAN" },
                    { type: "settings", label: "Settings", icon: ha, color: "text-sky-400", title: "Configure controller settings, debug mode, and installation metadata" }
                  ].map(({ type: M, label: D, icon: C, color: F, allowOffline: H, title: x }) => /* @__PURE__ */ r(
                    O,
                    {
                      variant: "outline",
                      size: "sm",
                      onClick: (L) => {
                        L.stopPropagation(), m(M, e, M === "changelog" ? n : void 0);
                      },
                      title: x,
                      className: `h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2 ${H ? "allow-offline" : ""}`,
                      children: [
                        /* @__PURE__ */ r(C, { className: `h-4 w-4 shrink-0 ${F}` }),
                        /* @__PURE__ */ r("span", { className: "truncate", children: D })
                      ]
                    },
                    M
                  )) }),
                  e.ota_in_progress && /* @__PURE__ */ r(
                    O,
                    {
                      variant: "destructive",
                      size: "sm",
                      onClick: (M) => {
                        M.stopPropagation(), h(e.entry_id);
                      },
                      className: "h-10 sm:h-9 px-3 text-xs sm:text-sm bg-rose-600/20 text-rose-300 border border-rose-500/30 hover:bg-rose-600/40 flex items-center justify-center gap-1.5 w-full sm:w-auto",
                      children: [
                        /* @__PURE__ */ r(to, { className: "h-4 w-4" }),
                        /* @__PURE__ */ r("span", { children: "Cancel OTA" })
                      ]
                    }
                  )
                ] }),
                b && /* @__PURE__ */ r(
                  Da,
                  {
                    node: e,
                    onClose: () => v(!1)
                  }
                ),
                /* @__PURE__ */ r(Ts, { node: e }),
                /* @__PURE__ */ r("div", { className: "pt-3 border-t border-ha-border overflow-visible", children: /* @__PURE__ */ r(
                  $a,
                  {
                    id: e.node_id,
                    currentBrand: e.brand,
                    currentVersion: e.installed_version,
                    latestVersion: e.latest_version,
                    availableBrands: T,
                    availableBrandDescriptors: e.available_brand_descriptors,
                    availableVersions: B,
                    brandAvailableVersions: e.brand_available_versions,
                    isOnline: $,
                    isFlashing: e.ota_in_progress,
                    progress: e.ota_progress,
                    statusMessage: e.status_message,
                    otaState: e.ota_state,
                    selectedBrand: a,
                    selectedVersion: n,
                    isSubmitting: o,
                    errorMessage: s,
                    onBrandChange: (M) => l(e.node_id, M),
                    onVersionChange: (M) => c(e.node_id, M),
                    onFlash: () => d(e),
                    onViewChangelog: (M) => m("changelog", e, M)
                  }
                ) })
              ]
            }
          )
        ] })
      ]
    }
  );
}, Qs = ({ candidates: e }) => {
  const t = w((l) => l.adoptCandidate), [a, n] = V(null), [o, s] = V(/* @__PURE__ */ new Set());
  if (!e || e.length === 0) return null;
  const i = async (l) => {
    n(l.entry_id);
    try {
      await t(l.entry_id) && s((d) => /* @__PURE__ */ new Set([...d, l.entry_id]));
    } finally {
      n(null);
    }
  };
  return /* @__PURE__ */ r("div", { className: "mb-6 space-y-2", children: e.map((l) => {
    const c = a === l.entry_id, d = o.has(l.entry_id);
    return /* @__PURE__ */ r(
      je,
      {
        variant: "warning",
        icon: /* @__PURE__ */ r("div", { className: "p-2 rounded-lg bg-amber-500/20 text-amber-400", children: /* @__PURE__ */ r(jt, { className: "h-4 w-4" }) }),
        title: /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ r("span", { children: [
            "Unmanaged Controller Detected: ",
            l.title
          ] }),
          /* @__PURE__ */ r("span", { className: "font-mono text-xs px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-200", children: l.brand.toUpperCase() })
        ] }),
        description: /* @__PURE__ */ r("div", { children: [
          "Host: ",
          /* @__PURE__ */ r("span", { className: "font-mono text-amber-100", children: l.host }),
          " • MAC:",
          " ",
          /* @__PURE__ */ r("span", { className: "font-mono text-amber-100", children: l.mac }),
          ". Ready for LinkerLabs supervisor adoption."
        ] }),
        actions: /* @__PURE__ */ r(
          O,
          {
            size: "sm",
            disabled: c || d,
            onClick: () => i(l),
            className: "text-xs bg-amber-600 hover:bg-amber-500 text-white shrink-0 font-medium flex items-center gap-1.5",
            children: [
              c ? /* @__PURE__ */ r(se, { className: "h-3.5 w-3.5 animate-spin" }) : d ? /* @__PURE__ */ r(_e, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
              /* @__PURE__ */ r("span", { children: d ? "Adopted" : c ? "Adopting..." : "Adopt into LinkerLabs" })
            ]
          }
        )
      },
      l.entry_id
    );
  }) });
}, Zs = ({
  open: e,
  onClose: t,
  title: a,
  description: n,
  icon: o,
  iconContainerClass: s = "bg-amber-500/10 text-amber-400 border border-amber-500/20",
  confirmLabel: i,
  confirmingLabel: l,
  confirmedLabel: c,
  confirmButtonClass: d = "bg-amber-600 hover:bg-amber-500 text-white",
  onConfirm: m
}) => {
  const [h, p] = V(!1), [u, f] = V(!1), b = () => {
    h || (f(!1), t());
  };
  return /* @__PURE__ */ r(
    Ue,
    {
      open: e,
      onOpenChange: b,
      size: "sm",
      icon: o,
      iconClassName: s,
      title: a,
      subtitle: n,
      footer: /* @__PURE__ */ r("div", { className: "flex items-center justify-end gap-2 w-full", children: [
        /* @__PURE__ */ r(
          O,
          {
            variant: "outline",
            size: "sm",
            disabled: h,
            onClick: b,
            className: "text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ r(
          O,
          {
            size: "sm",
            disabled: h || u,
            onClick: async () => {
              p(!0);
              try {
                await m(), f(!0), setTimeout(() => {
                  b();
                }, 1200);
              } finally {
                p(!1);
              }
            },
            className: `text-xs font-medium flex items-center gap-1.5 transition-colors ${d}`,
            children: [
              h ? /* @__PURE__ */ r(se, { className: "h-3.5 w-3.5 animate-spin" }) : u ? /* @__PURE__ */ r(_e, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
              /* @__PURE__ */ r("span", { children: u ? c : h ? l : i })
            ]
          }
        )
      ] })
    }
  );
};
var Js = { "": ["<em>", "</em>"], _: ["<strong>", "</strong>"], "*": ["<strong>", "</strong>"], "~": ["<s>", "</s>"], "\n": ["<br />"], " ": ["<br />"], "-": ["<hr />"] };
function vr(e) {
  return e.replace(RegExp("^" + (e.match(/^(\t| )+/) || "")[0], "gm"), "");
}
function Ve(e) {
  return (e + "").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function Ct(e, t) {
  var a, n, o, s, i, l = /((?:^|\n+)(?:\n---+|\* \*(?: \*)+)\n)|(?:^``` *(\w*)\n([\s\S]*?)\n```$)|((?:(?:^|\n+)(?:\t|  {2,}).+)+\n*)|((?:(?:^|\n)([>*+-]|\d+\.)\s+.*)+)|(?:!\[([^\]]*?)\]\(([^)]+?)\))|(\[)|(\](?:\(([^)]+?)\))?)|(?:(?:^|\n+)([^\s].*)\n(-{3,}|={3,})(?:\n+|$))|(?:(?:^|\n+)(#{1,6})\s*(.+)(?:\n+|$))|(?:`([^`].*?)`)|(  \n\n*|\n{2,}|__|\*\*|[_*]|~~)/gm, c = [], d = "", m = t || {}, h = 0;
  function p(f) {
    var b = Js[f[1] || ""], v = c[c.length - 1] == f;
    return b ? b[1] ? (v ? c.pop() : c.push(f), b[0 | v]) : b[0] : f;
  }
  function u() {
    for (var f = ""; c.length; ) f += p(c[c.length - 1]);
    return f;
  }
  for (e = e.replace(/^\[(.+?)\]:\s*(.+)$/gm, function(f, b, v) {
    return m[b.toLowerCase()] = v, "";
  }).replace(/^\n+|\n+$/g, ""); o = l.exec(e); ) n = e.substring(h, o.index), h = l.lastIndex, a = o[0], n.match(/[^\\](\\\\)*\\$/) || ((i = o[3] || o[4]) ? a = '<pre class="code ' + (o[4] ? "poetry" : o[2].toLowerCase()) + '"><code' + (o[2] ? ' class="language-' + o[2].toLowerCase() + '"' : "") + ">" + vr(Ve(i).replace(/^\n+|\n+$/g, "")) + "</code></pre>" : (i = o[6]) ? (i.match(/\./) && (o[5] = o[5].replace(/^\d+/gm, "")), s = Ct(vr(o[5].replace(/^\s*[>*+.-]/gm, ""))), i == ">" ? i = "blockquote" : (i = i.match(/\./) ? "ol" : "ul", s = s.replace(/^(.*)(\n|$)/gm, "<li>$1</li>")), a = "<" + i + ">" + s + "</" + i + ">") : o[8] ? a = '<img src="' + Ve(o[8]) + '" alt="' + Ve(o[7]) + '">' : o[10] ? (d = d.replace("<a>", '<a href="' + Ve(o[11] || m[n.toLowerCase()]) + '">'), a = u() + "</a>") : o[9] ? a = "<a>" : o[12] || o[14] ? a = "<" + (i = "h" + (o[14] ? o[14].length : o[13] > "=" ? 1 : 2)) + ">" + Ct(o[12] || o[15], m) + "</" + i + ">" : o[16] ? a = "<code>" + Ve(o[16]) + "</code>" : (o[17] || o[1]) && (a = p(o[17] || "--"))), d += n, d += a;
  return (d + e.substring(h) + u()).replace(/^\n+|\n+$/g, "");
}
const La = Y(
  ({
    checked: e = !1,
    onCheckedChange: t,
    disabled: a = !1,
    id: n,
    size: o = "default",
    activeColorClass: s = "bg-ha-primary border-ha-primary",
    className: i,
    "aria-label": l
  }, c) => {
    const d = () => {
      a || t?.(!e);
    }, m = (p) => {
      a || (p.key === " " || p.key === "Enter") && (p.preventDefault(), t?.(!e));
    }, h = o === "sm";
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
        onClick: d,
        onKeyDown: m,
        className: S(
          "peer relative inline-flex shrink-0 cursor-pointer items-center rounded-full border transition-colors select-none",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-ha-primary focus-visible:ring-offset-1 focus-visible:ring-offset-ha-card",
          h ? "h-4 w-7 border-transparent" : "h-5 w-9 border-transparent",
          e ? s : "bg-ha-card-subtle border-ha-border hover:border-ha-border/80",
          a && "cursor-not-allowed opacity-50",
          i
        ),
        children: /* @__PURE__ */ r(
          "span",
          {
            className: S(
              "pointer-events-none block rounded-full bg-white shadow-sm ring-0 transition-transform duration-150 ease-in-out",
              h ? S("h-3 w-3", e ? "translate-x-3.5" : "translate-x-0.5") : S("h-4 w-4", e ? "translate-x-4.5" : "translate-x-0.5")
            )
          }
        )
      }
    );
  }
);
La.displayName = "Switch";
const Ze = Y(
  ({
    checked: e = !1,
    onCheckedChange: t,
    disabled: a = !1,
    id: n,
    label: o,
    description: s,
    className: i,
    boxClassName: l,
    "aria-label": c
  }, d) => {
    const m = () => {
      a || t?.(!e);
    }, p = /* @__PURE__ */ r(
      "div",
      {
        ref: d,
        id: n,
        role: "checkbox",
        "aria-checked": e,
        "aria-disabled": a,
        "aria-label": c || (typeof o == "string" ? o : void 0),
        tabIndex: a ? -1 : 0,
        onClick: m,
        onKeyDown: (u) => {
          a || (u.key === " " || u.key === "Enter") && (u.preventDefault(), t?.(!e));
        },
        className: S(
          "h-4 w-4 shrink-0 rounded border transition-colors select-none",
          "flex items-center justify-center cursor-pointer",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-ha-primary focus-visible:ring-offset-1 focus-visible:ring-offset-ha-card",
          e ? "bg-ha-primary border-ha-primary text-white shadow-xs" : "bg-ha-card border-ha-border text-transparent hover:border-ha-border/90",
          a && "cursor-not-allowed opacity-50 border-ha-border bg-ha-card-subtle",
          l
        ),
        children: /* @__PURE__ */ r(
          _e,
          {
            className: S(
              "h-3 w-3 stroke-[3] transition-transform duration-100",
              e ? "scale-100 opacity-100" : "scale-50 opacity-0"
            )
          }
        )
      }
    );
    return !o && !s ? p : /* @__PURE__ */ r(
      "div",
      {
        onClick: m,
        className: S(
          "flex items-start gap-2.5 select-none",
          a ? "cursor-not-allowed opacity-60" : "cursor-pointer",
          i
        ),
        children: [
          /* @__PURE__ */ r("div", { className: "pt-0.5", children: p }),
          /* @__PURE__ */ r("div", { className: "space-y-0.5", children: [
            o && /* @__PURE__ */ r("label", { className: "text-xs font-medium text-ha-text leading-tight block cursor-pointer", children: o }),
            s && /* @__PURE__ */ r("p", { className: "text-[11px] text-ha-muted leading-relaxed block", children: s })
          ] })
        ]
      }
    );
  }
);
Ze.displayName = "Checkbox";
const ei = ({
  indoorModel: e,
  setIndoorModel: t,
  outdoorModel: a,
  setOutdoorModel: n,
  locationTag: o,
  setLocationTag: s,
  customNotes: i,
  setCustomNotes: l,
  rows: c = 3
}) => /* @__PURE__ */ r("div", { className: "space-y-3", children: [
  /* @__PURE__ */ r("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3", children: [
    /* @__PURE__ */ r("div", { className: "space-y-1", children: [
      /* @__PURE__ */ r("label", { className: "text-[11px] font-medium text-ha-muted block", children: "Indoor Unit Model" }),
      /* @__PURE__ */ r(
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
    /* @__PURE__ */ r("div", { className: "space-y-1", children: [
      /* @__PURE__ */ r("label", { className: "text-[11px] font-medium text-ha-muted block", children: "Outdoor Condenser Model" }),
      /* @__PURE__ */ r(
        "input",
        {
          type: "text",
          value: a,
          onChange: (d) => n(d.target.value),
          placeholder: "e.g. MUZ-AP25VG",
          className: "w-full px-2.5 py-1.5 rounded-lg bg-ha-bg border border-ha-border text-ha-text text-xs focus:outline-none focus:border-ha-primary transition-colors"
        }
      )
    ] }),
    /* @__PURE__ */ r("div", { className: "space-y-1", children: [
      /* @__PURE__ */ r("label", { className: "text-[11px] font-medium text-ha-muted block", children: "Location / Breaker Tag" }),
      /* @__PURE__ */ r(
        "input",
        {
          type: "text",
          value: o,
          onChange: (d) => s(d.target.value),
          placeholder: "e.g. Server Room / Circuit 14",
          className: "w-full px-2.5 py-1.5 rounded-lg bg-ha-bg border border-ha-border text-ha-text text-xs focus:outline-none focus:border-ha-primary transition-colors"
        }
      )
    ] })
  ] }),
  /* @__PURE__ */ r("div", { className: "space-y-1", children: [
    /* @__PURE__ */ r("label", { className: "text-[11px] font-medium text-ha-muted block", children: "Technician Field & Maintenance Notes" }),
    /* @__PURE__ */ r(
      "textarea",
      {
        value: i,
        onChange: (d) => l(d.target.value),
        placeholder: "Record installation dates, refrigerant line checks, wiring revisions, or maintenance logs...",
        rows: c,
        className: "w-full px-2.5 py-2 rounded-lg bg-ha-bg border border-ha-border text-ha-text text-xs focus:outline-none focus:border-ha-primary transition-colors"
      }
    )
  ] })
] });
function ti(e) {
  const t = w((_) => _.saveNodeMetadata), [a, n] = V(""), [o, s] = V(""), [i, l] = V(""), [c, d] = V(""), [m, h] = V(!1), [p, u] = V(!1), [f, b] = V(null);
  Z(() => {
    e && (n(e.indoor_model || ""), s(e.outdoor_model || ""), l(e.location_tag || ""), d(e.custom_notes || ""), u(!1), b(null));
  }, [e]);
  const v = Q(async () => {
    if (!e) return !1;
    h(!0), u(!1), b(null);
    try {
      const _ = await t(e.entry_id, {
        indoor_model: a.trim(),
        outdoor_model: o.trim(),
        location_tag: i.trim(),
        custom_notes: c.trim()
      });
      return _ && (u(!0), setTimeout(() => u(!1), 2500)), _;
    } catch (_) {
      return b(_?.message || "Failed to save field notes."), !1;
    } finally {
      h(!1);
    }
  }, [e, a, o, i, c, t]);
  return {
    indoorModel: a,
    setIndoorModel: n,
    outdoorModel: o,
    setOutdoorModel: s,
    locationTag: i,
    setLocationTag: l,
    customNotes: c,
    setCustomNotes: d,
    isSaving: m,
    saveSuccess: p,
    errorMessage: f,
    saveMetadata: v
  };
}
const ri = ({
  open: e,
  onClose: t,
  node: a
}) => {
  const n = w((x) => x.hass), o = w(
    (x) => a ? !!x.isTogglingVerboseDebug[a.entry_id] : !1
  ), s = w((x) => x.setVerboseDebug);
  w((x) => x.requestDiagnostics);
  const {
    indoorModel: i,
    setIndoorModel: l,
    outdoorModel: c,
    setOutdoorModel: d,
    locationTag: m,
    setLocationTag: h,
    customNotes: p,
    setCustomNotes: u,
    saveMetadata: f
  } = ti(a), [b, v] = V("responsive"), [_, y] = V(!0), [g, N] = V(!1), [$, A] = V(!1), [k, T] = V(!1), [B, M] = V(!1), [D, C] = V(null);
  if (Z(() => {
    C(null), M(!1);
  }, [a, e]), !e || !a) return null;
  const F = async (x) => {
    if (a.is_online)
      try {
        await s(a.entry_id, x);
      } catch (L) {
        C(L?.message || "Failed to toggle debug logging.");
      }
  }, H = async () => {
    T(!0), C(null), M(!1);
    try {
      const x = await f();
      if (n)
        try {
          await K(n, {
            type: "linkerlabs/firmware/set_hvac_polarity",
            entry_id: a.entry_id,
            inv_rx: g,
            inv_tx: $
          });
        } catch {
        }
      x ? (M(!0), setTimeout(() => {
        M(!1), t();
      }, 1200)) : C("Failed to save configuration to Home Assistant backend.");
    } catch (x) {
      C(x?.message || "An unexpected error occurred while saving.");
    } finally {
      T(!1);
    }
  };
  return /* @__PURE__ */ r(
    Ue,
    {
      open: e,
      onOpenChange: t,
      size: "lg",
      icon: /* @__PURE__ */ r(ha, { className: "h-5 w-5 text-sky-400" }),
      title: `Controller Settings (${a.mac_suffix})`,
      subtitle: `${a.name || "OpenHVAC Controller"} • IP: ${a.host || "Unknown"}`,
      badge: /* @__PURE__ */ r("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-ha-card-subtle text-ha-text border border-ha-border", children: a.brand ? a.brand.toUpperCase() : "UNASSIGNED" }),
      footer: /* @__PURE__ */ r("div", { className: "w-full flex flex-col sm:flex-row items-center justify-between gap-3", children: [
        /* @__PURE__ */ r("div", { className: "text-xs min-h-5 flex items-center", children: [
          B && /* @__PURE__ */ r("span", { className: "text-emerald-400 flex items-center gap-1.5 font-medium animate-in fade-in", children: [
            /* @__PURE__ */ r(ue, { className: "h-4 w-4" }),
            "Settings saved permanently to Home Assistant host."
          ] }),
          D && /* @__PURE__ */ r("span", { className: "text-rose-400 flex items-center gap-1.5 font-medium animate-in fade-in", children: [
            /* @__PURE__ */ r(zt, { className: "h-4 w-4 shrink-0" }),
            D
          ] })
        ] }),
        /* @__PURE__ */ r("div", { className: "flex items-center gap-2 self-end sm:self-center", children: [
          /* @__PURE__ */ r(
            O,
            {
              variant: "outline",
              size: "sm",
              disabled: k,
              onClick: t,
              className: "border-ha-border bg-ha-card text-ha-muted hover:text-ha-text",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ r(
            O,
            {
              size: "sm",
              isLoading: k,
              loadingText: "Saving...",
              onClick: H,
              leftIcon: /* @__PURE__ */ r(Ko, { className: "h-4 w-4" }),
              className: "bg-ha-primary hover:bg-sky-500 text-white font-medium",
              children: "Save Settings"
            }
          )
        ] })
      ] }),
      children: /* @__PURE__ */ r("div", { className: "space-y-6 py-2 select-text", children: [
        /* @__PURE__ */ r("div", { className: "space-y-1", children: [
          /* @__PURE__ */ r("div", { className: "flex items-center gap-2 pb-2 border-b border-ha-border", children: [
            /* @__PURE__ */ r(ye, { className: "h-4 w-4 text-sky-400" }),
            /* @__PURE__ */ r("h3", { className: "text-xs font-semibold text-ha-text uppercase tracking-wider", children: "Telemetry & Protocol Diagnostics" })
          ] }),
          /* @__PURE__ */ r(
            Le,
            {
              icon: /* @__PURE__ */ r(Fe, { className: "h-4 w-4 text-amber-400" }),
              title: "Verbose Protocol Debugging",
              description: "Stream raw UART packet frames, byte dumps, and internal state transitions over TCP port 8888. Automatically reverts to OFF when panel closes.",
              badge: a.is_verbose_debug ? /* @__PURE__ */ r("span", { className: "text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1", children: [
                /* @__PURE__ */ r("span", { className: "h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" }),
                "Active"
              ] }) : void 0,
              children: /* @__PURE__ */ r(
                La,
                {
                  checked: !!a.is_verbose_debug,
                  disabled: o || a.is_online === !1,
                  activeColorClass: "bg-amber-500 border-amber-500",
                  onCheckedChange: F,
                  "aria-label": "Toggle Verbose Protocol Debugging"
                }
              )
            }
          ),
          /* @__PURE__ */ r(
            Le,
            {
              icon: /* @__PURE__ */ r(ts, { className: "h-4 w-4 text-sky-400" }),
              title: "Telemetry Stream Cadence",
              description: "Sampling frequency for live HVAC temperatures, power rails, and silicon diagnostics.",
              children: /* @__PURE__ */ r("div", { className: "w-56", children: /* @__PURE__ */ r(qt, { value: b, onValueChange: v, children: [
                /* @__PURE__ */ r(ct, { className: "h-8 text-xs bg-ha-bg", children: /* @__PURE__ */ r(Wt, { placeholder: "Select mode" }) }),
                /* @__PURE__ */ r(dt, { children: [
                  /* @__PURE__ */ r(ve, { value: "responsive", children: "Responsive (1.0s focused / 15s fleet)" }),
                  /* @__PURE__ */ r(ve, { value: "balanced", children: "Balanced (2.0s focused / 20s fleet)" }),
                  /* @__PURE__ */ r(ve, { value: "eco", children: "Eco Mode (5.0s focused / 30s fleet)" })
                ] })
              ] }) })
            }
          ),
          /* @__PURE__ */ r(
            Le,
            {
              icon: /* @__PURE__ */ r(qo, { className: "h-4 w-4 text-emerald-400" }),
              title: "Auto-Query On Expansion",
              description: "Automatically trigger on-demand hardware diagnostics when expanding this controller card.",
              noBorder: !0,
              children: /* @__PURE__ */ r(
                Ze,
                {
                  checked: _,
                  onCheckedChange: y,
                  "aria-label": "Toggle Auto-Query On Expansion"
                }
              )
            }
          )
        ] }),
        /* @__PURE__ */ r("div", { className: "space-y-1", children: [
          /* @__PURE__ */ r("div", { className: "flex items-center gap-2 pb-2 border-b border-ha-border", children: [
            /* @__PURE__ */ r(da, { className: "h-4 w-4 text-purple-400" }),
            /* @__PURE__ */ r("h3", { className: "text-xs font-semibold text-ha-text uppercase tracking-wider", children: "HVAC Bus Signal & Polarity" })
          ] }),
          /* @__PURE__ */ r(
            Le,
            {
              title: "Invert UART RX Signal",
              description: "Invert receiver logic levels (active-low vs active-high). Required for optocoupler-isolated CN105/S21 adapter boards.",
              children: /* @__PURE__ */ r(
                Ze,
                {
                  checked: g,
                  onCheckedChange: N,
                  "aria-label": "Invert UART RX Signal"
                }
              )
            }
          ),
          /* @__PURE__ */ r(
            Le,
            {
              title: "Invert UART TX Signal",
              description: "Invert transmitter logic levels. Leave unchecked for standard direct 3.3V UART connections.",
              noBorder: !0,
              children: /* @__PURE__ */ r(
                Ze,
                {
                  checked: $,
                  onCheckedChange: A,
                  "aria-label": "Invert UART TX Signal"
                }
              )
            }
          )
        ] }),
        /* @__PURE__ */ r("div", { className: "space-y-3", children: [
          /* @__PURE__ */ r("div", { className: "flex items-center gap-2 pb-2 border-b border-ha-border", children: [
            /* @__PURE__ */ r(Te, { className: "h-4 w-4 text-sky-400" }),
            /* @__PURE__ */ r("h3", { className: "text-xs font-semibold text-ha-text uppercase tracking-wider", children: "Physical Installation & Field Notes" })
          ] }),
          /* @__PURE__ */ r(
            ei,
            {
              indoorModel: i,
              setIndoorModel: l,
              outdoorModel: c,
              setOutdoorModel: d,
              locationTag: m,
              setLocationTag: h,
              customNotes: p,
              setCustomNotes: u
            }
          )
        ] })
      ] })
    }
  );
}, ai = () => {
  const e = w((y) => y.activeModal), t = w((y) => y.setActiveModal), a = w((y) => y.restartNode), n = w((y) => y.rollbackNode), o = w((y) => y.getReleaseNotes), s = w((y) => y.selectedBrands), i = w((y) => y.selectedVersions), [l, c] = V(!1), [d, m] = V(null), h = e.node, p = e.type !== null && h !== null, u = e.targetVersion || (h ? i[h.node_id] : void 0) || h?.latest_version || h?.installed_version, f = re(() => d ? Ct(d) : "", [d]);
  Z(() => {
    if (e.type === "changelog" && h) {
      c(!0);
      const y = e.targetVersion || i[h.node_id] || h.latest_version || h.installed_version || "", g = s[h.node_id] || h.brand || "";
      y && g ? o(y, g).then((N) => {
        m(
          N || "No release notes available for this version."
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
  const b = () => {
    t(null);
  };
  if (!p || !h) return null;
  const v = e.type === "restart" || e.type === "rollback", _ = e.type === "rollback";
  return /* @__PURE__ */ r(E, { children: [
    v && /* @__PURE__ */ r(
      Zs,
      {
        open: !0,
        onClose: b,
        icon: _ ? /* @__PURE__ */ r(He, { className: "h-5 w-5" }) : /* @__PURE__ */ r(ua, { className: "h-5 w-5" }),
        iconContainerClass: _ ? "bg-rose-500/10 text-rose-400 border border-rose-500/20" : "bg-amber-500/10 text-amber-400 border border-amber-500/20",
        title: _ ? "Rollback Active Boot Partition?" : `Restart Controller (${h.mac_suffix})?`,
        description: _ ? /* @__PURE__ */ r(E, { children: [
          "The controller will immediately toggle its active partition from",
          " ",
          /* @__PURE__ */ r("span", { className: "font-mono text-sky-400 font-semibold", children: h.active_slot }),
          " to the alternate slot",
          " ",
          /* @__PURE__ */ r("span", { className: "font-mono text-sky-400 font-semibold", children: h.active_slot === "ota_0" ? "ota_1" : "ota_0" }),
          ". Use this if a recent firmware or brand change resulted in communication errors."
        ] }) : /* @__PURE__ */ r(E, { children: [
          "This triggers a software reboot of ",
          /* @__PURE__ */ r("strong", { children: h.name }),
          " on IP ",
          h.host,
          ". HVAC communication will momentarily pause and resume in ~5 seconds."
        ] }),
        confirmLabel: _ ? "Execute Rollback" : "Confirm Restart",
        confirmingLabel: _ ? "Toggling Slot..." : "Rebooting...",
        confirmedLabel: _ ? "Partition Toggled" : "Reboot Signal Sent",
        confirmButtonClass: _ ? "bg-rose-600 hover:bg-rose-500 text-white" : "bg-amber-600 hover:bg-amber-500 text-white",
        onConfirm: async () => {
          _ ? await n(h.entry_id) : await a(h.entry_id);
        }
      }
    ),
    e.type === "changelog" && /* @__PURE__ */ r(
      Ue,
      {
        open: !0,
        onOpenChange: b,
        size: "lg",
        icon: /* @__PURE__ */ r(Te, { className: "h-5 w-5 text-sky-400" }),
        title: "Firmware Changelog",
        badge: u ? /* @__PURE__ */ r("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-400 border border-sky-500/30 font-medium", children: u }) : void 0,
        subtitle: "Official release notes and differential update summary from GitHub Releases.",
        footer: /* @__PURE__ */ r(
          O,
          {
            variant: "outline",
            size: "sm",
            onClick: b,
            className: "text-xs border-ha-border bg-ha-card text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle",
            children: "Close"
          }
        ),
        children: /* @__PURE__ */ r("div", { className: "prose-ha p-3 sm:p-4 rounded-lg bg-ha-bg border border-ha-border select-text shadow-inner", children: l ? /* @__PURE__ */ r("div", { className: "flex items-center justify-center p-8 gap-2 text-ha-muted", children: [
          /* @__PURE__ */ r(se, { className: "h-4 w-4 animate-spin text-sky-400" }),
          /* @__PURE__ */ r("span", { children: "Loading release notes..." })
        ] }) : d ? /* @__PURE__ */ r("div", { dangerouslySetInnerHTML: { __html: f } }) : /* @__PURE__ */ r("span", { className: "text-ha-muted italic", children: "No release notes available for this version." }) })
      }
    ),
    /* @__PURE__ */ r(
      Ws,
      {
        open: e.type === "manual_ota",
        onClose: b,
        node: h
      }
    ),
    /* @__PURE__ */ r(
      ri,
      {
        open: e.type === "settings",
        onClose: b,
        node: h
      }
    )
  ] });
}, yr = {
  // Standard Foreground
  30: "text-slate-500",
  // Black / Dark Gray
  31: "text-rose-400 font-medium",
  // Red
  32: "text-emerald-400",
  // Green
  33: "text-amber-400",
  // Yellow
  34: "text-sky-400",
  // Blue
  35: "text-purple-400",
  // Magenta
  36: "text-cyan-400",
  // Cyan
  37: "text-slate-200",
  // White
  // Bright Foreground
  90: "text-slate-400",
  // Bright Black (Gray)
  91: "text-rose-300 font-semibold",
  // Bright Red
  92: "text-emerald-300",
  // Bright Green
  93: "text-amber-300",
  // Bright Yellow
  94: "text-sky-300",
  // Bright Blue
  95: "text-purple-300",
  // Bright Magenta
  96: "text-cyan-300",
  // Bright Cyan
  97: "text-white font-semibold"
  // Bright White
}, Je = /(?:\u001b\[|(?<=\s|^|\(|\[)\[)(\d{1,2}(?:;\d{1,2})*)m/g;
function _r(e) {
  return e ? e.replace(Je, "") : "";
}
function ni(e, t = "text-ha-text") {
  if (!e) return [];
  if (!e.includes("m") || !/\[\d/.test(e))
    return [{ text: e, className: t }];
  const a = [];
  let n = t, o = !1, s = 0;
  Je.lastIndex = 0;
  let i;
  for (; (i = Je.exec(e)) !== null; ) {
    const l = e.slice(s, i.index);
    l.length > 0 && a.push({
      text: l,
      className: n + (o ? " font-bold" : "")
    });
    const d = i[1].split(";").map((m) => parseInt(m, 10));
    for (const m of d)
      m === 0 ? (n = t, o = !1) : m === 1 ? o = !0 : m === 2 ? n = "text-ha-muted" : yr[m] && (n = yr[m]);
    s = Je.lastIndex;
  }
  return s < e.length && a.push({
    text: e.slice(s),
    className: n + (o ? " font-bold" : "")
  }), a.length > 0 ? a : [{ text: e, className: t }];
}
function oi(e = /* @__PURE__ */ new Date()) {
  const t = (a, n = 2) => String(a).padStart(n, "0");
  return `${t(e.getHours())}:${t(e.getMinutes())}:${t(e.getSeconds())}.${t(e.getMilliseconds(), 3)}`;
}
function si(e, t) {
  const a = w((D) => D.subscribeTerminal), n = w((D) => D.sendTerminalData), [o, s] = V([]), [i, l] = V("connecting"), [c, d] = V(""), [m, h] = V(!1), [p, u] = V(!1), [f, b] = V(""), [v, _] = V([]), [y, g] = V(-1), [N, $] = V(!1);
  Z(() => {
    if (!t || !e) return;
    s([]), l("connecting"), d(""), h(!1);
    let D, C = !0;
    return a(
      e.entry_id,
      (F) => {
        C && s((H) => [...H.slice(-499), F]);
      },
      (F) => {
        C && s(F);
      },
      (F, H) => {
        C && (l(F), H && d(H));
      }
    ).then((F) => {
      C ? D = F : F();
    }), () => {
      C = !1, D && D();
    };
  }, [t, e, a]);
  const A = Q(() => {
    s([]);
  }, []), k = Q(
    (D, C = !1) => {
      if (D.length === 0) return;
      const F = D.map((H) => {
        const x = _r(H.text);
        return C ? `[${H.timestamp}] ${x}` : x;
      }).join(`
`);
      navigator.clipboard.writeText(F), u(!0), setTimeout(() => u(!1), 2e3);
    },
    []
  ), T = Q(() => {
    if (o.length === 0) return;
    const C = o.map(
      (W) => `[${W.timestamp}] ${_r(W.text)}`
    ).join(`
`), F = new Blob([C], { type: "text/plain;charset=utf-8" }), H = URL.createObjectURL(F), x = document.createElement("a");
    x.href = H;
    const L = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-").slice(0, 19), X = e?.clean_mac || e?.name || "openhvac";
    x.download = `diag_${X}_${L}.log`, document.body.appendChild(x), x.click(), document.body.removeChild(x), URL.revokeObjectURL(H);
  }, [o, e]), B = Q(
    async (D) => {
      const C = (D ?? f).trim();
      if (!(!C || !e || N)) {
        $(!0);
        try {
          const F = oi();
          s((H) => [
            ...H.slice(-499),
            { timestamp: F, text: `> ${C}`, level: "tx" }
          ]), _((H) => [...H.slice(-49), C]), g(-1), await n(e.entry_id, C), D || b("");
        } finally {
          $(!1);
        }
      }
    },
    [f, e, N, n]
  ), M = Q(
    (D) => {
      if (D.key === "ArrowUp") {
        if (D.preventDefault(), v.length === 0) return;
        const C = y === -1 ? v.length - 1 : Math.max(0, y - 1);
        g(C), b(v[C]);
      } else if (D.key === "ArrowDown") {
        if (D.preventDefault(), y === -1) return;
        const C = y + 1;
        C >= v.length ? (g(-1), b("")) : (g(C), b(v[C]));
      }
    },
    [v, y]
  );
  return {
    lines: o,
    connectionState: i,
    statusDetail: c,
    isPaused: m,
    setIsPaused: h,
    copied: p,
    commandInput: f,
    setCommandInput: b,
    isSending: N,
    handleClear: A,
    handleCopyLogs: k,
    handleExportLogs: T,
    handleSendCommand: B,
    handleInputKeyDown: M
  };
}
function ii(e) {
  const [t, a] = V(""), [n, o] = V("all"), s = re(() => {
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
    setSearchQuery: a,
    activeFilter: n,
    setActiveFilter: o,
    filteredLines: s,
    resetFilters: () => {
      a(""), o("all");
    }
  };
}
function li({
  dependency: e,
  isPaused: t = !1,
  initialAutoScroll: a = !0
}) {
  const [n, o] = V(a), s = oe(null), i = oe(null), l = Q(() => {
    const p = s.current;
    p && (p.scrollTop = p.scrollHeight, requestAnimationFrame(() => {
      s.current && (s.current.scrollTop = s.current.scrollHeight);
    }));
  }, []);
  Z(() => {
    n && !t && l();
  }, [e, n, t, l]);
  const c = Q((p) => {
    const u = s.current;
    if (u) {
      if (p.deltaY < 0)
        o(!1);
      else if (p.deltaY > 0) {
        const { scrollTop: f, scrollHeight: b, clientHeight: v } = u;
        b - Math.ceil(f) - v <= 25 && o(!0);
      }
    }
  }, []), d = Q((p) => {
    p.touches.length > 0 && (i.current = p.touches[0].clientY);
  }, []), m = Q((p) => {
    const u = s.current;
    if (!u || i.current === null || p.touches.length === 0) return;
    const f = p.touches[0].clientY, b = i.current - f;
    if (b < -10)
      o(!1);
    else if (b > 10) {
      const { scrollTop: v, scrollHeight: _, clientHeight: y } = u;
      _ - Math.ceil(v) - y <= 25 && o(!0);
    }
  }, []), h = Q(() => {
    o((p) => {
      const u = !p;
      return u && l(), u;
    });
  }, [l]);
  return {
    scrollContainerRef: s,
    autoScroll: n,
    setAutoScroll: o,
    scrollToBottom: l,
    handleWheel: c,
    handleTouchStart: d,
    handleTouchMove: m,
    toggleAutoScroll: h
  };
}
const ci = ({
  connectionState: e,
  statusDetail: t,
  isPaused: a,
  onTogglePause: n,
  autoScroll: o,
  onToggleAutoScroll: s,
  wrapLines: i,
  onToggleWrap: l,
  showHaTimestamp: c,
  onToggleHaTimestamp: d,
  copied: m,
  onCopyLogs: h,
  hasLines: p,
  onExportLogs: u,
  onClear: f,
  isMaximized: b,
  onToggleMaximize: v
}) => /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-1 sm:gap-1.5", children: [
  /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-mono border border-ha-border bg-ha-card-subtle", children: [
    e === "connected" && /* @__PURE__ */ r(E, { children: [
      /* @__PURE__ */ r("span", { className: "relative flex h-2 w-2", children: [
        /* @__PURE__ */ r("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }),
        /* @__PURE__ */ r("span", { className: "relative inline-flex rounded-full h-2 w-2 bg-emerald-500" })
      ] }),
      /* @__PURE__ */ r("span", { className: "text-emerald-400 text-[11px] sm:text-xs", children: "Online" })
    ] }),
    (e === "connecting" || e === "reconnecting") && /* @__PURE__ */ r(E, { children: [
      /* @__PURE__ */ r(se, { className: "h-3 w-3 animate-spin text-amber-400" }),
      /* @__PURE__ */ r("span", { className: "text-amber-400 capitalize text-[11px] sm:text-xs", children: [
        e,
        "..."
      ] })
    ] }),
    e === "disconnected" && /* @__PURE__ */ r(E, { children: [
      /* @__PURE__ */ r(br, { className: "h-2 w-2 text-ha-muted" }),
      /* @__PURE__ */ r("span", { className: "text-ha-muted text-[11px] sm:text-xs", children: "Disconnected" })
    ] }),
    e === "error" && /* @__PURE__ */ r(E, { children: [
      /* @__PURE__ */ r(br, { className: "h-2 w-2 text-rose-500" }),
      /* @__PURE__ */ r("span", { className: "text-rose-400 text-[11px] sm:text-xs", title: t, children: "Error" })
    ] })
  ] }),
  /* @__PURE__ */ r(
    O,
    {
      variant: "outline",
      size: "sm",
      onClick: s,
      className: S(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border flex items-center gap-1 transition-colors",
        o ? "bg-sky-500/15 text-sky-400 border-sky-500/40 shadow-xs" : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-card-subtle hover:text-ha-text"
      ),
      title: o ? "Following newest lines (click to lock position)" : "Follow OFF (click to auto-scroll to newest lines)",
      children: [
        /* @__PURE__ */ r(ia, { className: S("h-3.5 w-3.5", o && "animate-pulse") }),
        /* @__PURE__ */ r("span", { className: "hidden sm:inline font-medium", children: o ? "Follow ON" : "Follow OFF" })
      ]
    }
  ),
  /* @__PURE__ */ r(
    O,
    {
      variant: "outline",
      size: "sm",
      onClick: n,
      className: S(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1",
        a ? "bg-amber-500/15 text-amber-400 border-amber-500/30" : "bg-ha-card text-ha-text hover:bg-ha-card-subtle"
      ),
      title: a ? "Resume stream" : "Freeze stream for inspection",
      children: [
        a ? /* @__PURE__ */ r(Ho, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ r(zo, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ r("span", { className: "hidden md:inline", children: a ? "Resume" : "Pause" })
      ]
    }
  ),
  /* @__PURE__ */ r(
    O,
    {
      variant: "outline",
      size: "sm",
      onClick: l,
      className: S(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1",
        i ? "bg-ha-card-subtle text-sky-400 border-sky-500/30" : "bg-ha-card text-ha-muted hover:bg-ha-card-subtle hover:text-ha-text"
      ),
      title: "Toggle word wrap (keep disabled for aligned tables and hex frames)",
      children: [
        /* @__PURE__ */ r(us, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ r("span", { className: "hidden md:inline", children: i ? "Wrap ON" : "No Wrap" })
      ]
    }
  ),
  /* @__PURE__ */ r(
    O,
    {
      variant: "outline",
      size: "sm",
      onClick: d,
      className: S(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1",
        c ? "bg-ha-card-subtle text-sky-400 border-sky-500/30" : "bg-ha-card text-ha-muted hover:bg-ha-card-subtle hover:text-ha-text"
      ),
      title: "Toggle Home Assistant arrival timestamps",
      children: [
        /* @__PURE__ */ r(la, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ r("span", { className: "hidden lg:inline", children: c ? "HA Time ON" : "HA Time OFF" })
      ]
    }
  ),
  /* @__PURE__ */ r(
    O,
    {
      variant: "outline",
      size: "sm",
      onClick: h,
      disabled: !p,
      className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1",
      title: "Copy clean logs (ANSI escape codes stripped)",
      children: m ? /* @__PURE__ */ r(E, { children: [
        /* @__PURE__ */ r(_e, { className: "h-3.5 w-3.5 text-emerald-400" }),
        /* @__PURE__ */ r("span", { className: "text-emerald-400 hidden sm:inline", children: "Copied" })
      ] }) : /* @__PURE__ */ r(E, { children: [
        /* @__PURE__ */ r(Bt, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ r("span", { className: "hidden sm:inline", children: "Copy" })
      ] })
    }
  ),
  /* @__PURE__ */ r(
    O,
    {
      variant: "outline",
      size: "sm",
      onClick: u,
      disabled: !p,
      className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1",
      title: "Download full log session file",
      children: [
        /* @__PURE__ */ r(_o, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ r("span", { className: "hidden md:inline", children: "Export" })
      ]
    }
  ),
  /* @__PURE__ */ r(
    O,
    {
      variant: "outline",
      size: "sm",
      onClick: f,
      disabled: !p,
      className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1",
      title: "Clear terminal buffer",
      children: [
        /* @__PURE__ */ r(os, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ r("span", { className: "hidden sm:inline", children: "Clear" })
      ]
    }
  ),
  /* @__PURE__ */ r(
    O,
    {
      variant: "outline",
      size: "sm",
      onClick: v,
      className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1",
      title: b ? "Restore default window" : "Expand to fullscreen",
      children: b ? /* @__PURE__ */ r(Vo, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ r(Do, { className: "h-3.5 w-3.5" })
    }
  )
] }), di = ({
  totalCount: e,
  activeFilter: t,
  onFilterChange: a,
  searchQuery: n,
  onSearchChange: o
}) => /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center justify-between gap-2 px-1", children: [
  /* @__PURE__ */ r("div", { className: "flex items-center gap-1 text-xs", children: [
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: () => a("all"),
        className: S(
          "px-2 py-0.5 rounded text-[11px] font-medium transition-colors",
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
        className: S(
          "px-2 py-0.5 rounded text-[11px] font-medium transition-colors",
          t === "errors" ? "bg-rose-500/20 text-rose-300 border border-rose-500/40" : "bg-ha-card-subtle text-ha-muted hover:text-rose-400 hover:bg-ha-border"
        ),
        children: "Errors"
      }
    ),
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: () => a("bus"),
        className: S(
          "px-2 py-0.5 rounded text-[11px] font-medium transition-colors",
          t === "bus" ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40" : "bg-ha-card-subtle text-ha-muted hover:text-cyan-400 hover:bg-ha-border"
        ),
        children: "HVAC Bus"
      }
    ),
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: () => a("system"),
        className: S(
          "px-2 py-0.5 rounded text-[11px] font-medium transition-colors",
          t === "system" ? "bg-purple-500/20 text-purple-300 border border-purple-500/40" : "bg-ha-card-subtle text-ha-muted hover:text-purple-400 hover:bg-ha-border"
        ),
        children: "System"
      }
    )
  ] }),
  /* @__PURE__ */ r("div", { className: "relative min-w-[140px] sm:min-w-[200px]", children: [
    /* @__PURE__ */ r(Ht, { className: "absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-ha-muted pointer-events-none" }),
    /* @__PURE__ */ r(
      "input",
      {
        type: "text",
        value: n,
        onChange: (s) => o(s.target.value),
        placeholder: "Search stream...",
        className: "w-full pl-7 pr-6 py-1 bg-ha-card-subtle border border-ha-border rounded text-[11px] font-terminal text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-ha-primary"
      }
    ),
    n && /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: () => o(""),
        className: "absolute right-1.5 top-1/2 -translate-y-1/2 text-ha-muted hover:text-ha-text",
        children: /* @__PURE__ */ r(Ee, { className: "h-3 w-3" })
      }
    )
  ] })
] }), Va = J.memo(
  ({ line: e, wrapLines: t, showHaTimestamp: a }) => {
    let n = "text-ha-text";
    e.level === "rx" ? n = "text-emerald-400" : e.level === "tx" ? n = "text-cyan-400" : e.level === "error" ? n = "text-rose-400 font-semibold" : e.level === "warn" ? n = "text-amber-400" : e.level === "system" && (n = "text-purple-400");
    const o = ni(e.text, n);
    return /* @__PURE__ */ r(
      "div",
      {
        className: S(
          "flex items-start gap-2 py-0.25 hover:bg-white/[0.04] rounded px-1 group",
          t ? "whitespace-pre-wrap break-words" : "whitespace-pre"
        ),
        children: [
          a && /* @__PURE__ */ r("span", { className: "text-ha-muted/50 select-none shrink-0 font-terminal text-[11px] leading-tight pt-0.5", children: e.timestamp }),
          /* @__PURE__ */ r("div", { className: "flex-1 font-terminal text-[11.5px] sm:text-[12px] leading-tight tracking-tight", children: o.map((s, i) => /* @__PURE__ */ r("span", { className: s.className, children: s.text }, i)) })
        ]
      }
    );
  }
);
Va.displayName = "TerminalLineRow";
const mi = ({
  scrollRef: e,
  onWheel: t,
  onTouchStart: a,
  onTouchMove: n,
  lines: o,
  connectionState: s,
  host: i,
  port: l = 8888,
  isMaximized: c,
  wrapLines: d,
  showHaTimestamp: m,
  hasFilterActive: h,
  onResetFilters: p
}) => /* @__PURE__ */ r(
  "div",
  {
    ref: e,
    onWheel: t,
    onTouchStart: a,
    onTouchMove: n,
    className: S(
      "flex-1 overflow-auto rounded-lg p-2.5 sm:p-3 font-terminal text-xs select-text shadow-2xl border border-ha-border/80",
      "bg-[#070a11] text-slate-100",
      c ? "min-h-[380px] max-h-none h-full" : "min-h-[260px] sm:min-h-[360px] max-h-[50vh] sm:max-h-[56vh]"
    ),
    children: o.length === 0 ? /* @__PURE__ */ r("div", { className: "h-full flex flex-col items-center justify-center text-ha-muted py-12 sm:py-16", children: s === "connecting" ? /* @__PURE__ */ r(E, { children: [
      /* @__PURE__ */ r(se, { className: "h-6 w-6 animate-spin text-amber-400 mb-2" }),
      /* @__PURE__ */ r("p", { className: "font-terminal text-xs", children: [
        "Connecting to ",
        i,
        ":",
        l,
        "..."
      ] }),
      /* @__PURE__ */ r("p", { className: "text-[11px] text-ha-muted/70 mt-1", children: "Opening raw TCP diagnostic stream socket on demand" })
    ] }) : h ? /* @__PURE__ */ r(E, { children: [
      /* @__PURE__ */ r(Ht, { className: "h-7 w-7 text-ha-muted/60 mb-2" }),
      /* @__PURE__ */ r("p", { className: "font-terminal text-xs", children: "No matching log lines found" }),
      /* @__PURE__ */ r(
        "button",
        {
          type: "button",
          onClick: p,
          className: "mt-2 text-[11px] text-sky-400 hover:underline",
          children: "Reset filters"
        }
      )
    ] }) : /* @__PURE__ */ r(E, { children: [
      /* @__PURE__ */ r(Ot, { className: "h-8 w-8 text-ha-muted/70 mb-2" }),
      /* @__PURE__ */ r("p", { className: "font-terminal text-xs", children: "Stream connected. Awaiting HVAC frames or telemetry..." })
    ] }) }) : /* @__PURE__ */ r("div", { className: "space-y-0.5", children: o.map((u, f) => /* @__PURE__ */ r(
      Va,
      {
        line: u,
        wrapLines: d,
        showHaTimestamp: m
      },
      f
    )) })
  }
), ui = ({
  filteredCount: e,
  totalCount: t,
  isPaused: a,
  autoScroll: n,
  onToggleAutoScroll: o,
  port: s = 8888
}) => /* @__PURE__ */ r("div", { className: "flex items-center justify-between px-1 text-[11px] font-terminal text-ha-muted/80", children: [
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
    a && /* @__PURE__ */ r("span", { className: "text-amber-400 font-medium animate-pulse", children: "[PAUSED]" })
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
        onClick: o,
        className: S(
          "hover:underline flex items-center gap-1",
          n ? "text-sky-400" : "text-ha-muted"
        ),
        children: [
          /* @__PURE__ */ r(ia, { className: "h-3 w-3" }),
          /* @__PURE__ */ r("span", { children: n ? "Follow ON" : "Follow OFF" })
        ]
      }
    )
  ] })
] }), hi = ({
  commandInput: e,
  onCommandInputChange: t,
  onKeyDown: a,
  onSendCommand: n,
  isConnected: o,
  isSending: s
}) => /* @__PURE__ */ r("div", { className: "w-full space-y-2", children: [
  /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs", children: [
    /* @__PURE__ */ r("span", { className: "text-ha-muted select-none text-[11px] sm:text-xs", children: "Quick commands:" }),
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: () => n("status"),
        className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/60 text-ha-text border border-ha-border font-terminal text-[11px] transition-colors",
        children: "status"
      }
    ),
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: () => n("info"),
        className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/60 text-ha-text border border-ha-border font-terminal text-[11px] transition-colors",
        children: "info"
      }
    ),
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: () => n("reboot"),
        className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/60 text-ha-text border border-ha-border font-terminal text-[11px] transition-colors",
        children: "reboot"
      }
    ),
    /* @__PURE__ */ r("span", { className: "text-ha-muted/60 text-[10px] hidden md:inline ml-auto", children: "Tip: Use ↑ / ↓ arrow keys in input for command history" })
  ] }),
  /* @__PURE__ */ r(
    "form",
    {
      onSubmit: (i) => {
        i.preventDefault(), n();
      },
      className: "flex items-center gap-2",
      children: [
        /* @__PURE__ */ r("div", { className: "relative flex-1 min-w-0", children: [
          /* @__PURE__ */ r("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-emerald-400 font-terminal text-sm select-none", children: ">" }),
          /* @__PURE__ */ r(
            "input",
            {
              type: "text",
              value: e,
              onChange: (i) => t(i.target.value),
              onKeyDown: a,
              placeholder: "Type command (e.g. status) and press Enter...",
              disabled: !o || s,
              className: "w-full pl-7 pr-3 py-2 bg-ha-bg border border-ha-border rounded-lg text-xs font-terminal text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-ha-primary focus:ring-1 focus:ring-ha-primary/30 disabled:opacity-50"
            }
          )
        ] }),
        /* @__PURE__ */ r(
          O,
          {
            type: "submit",
            size: "sm",
            disabled: !o || !e.trim() || s,
            className: "h-9 px-3 sm:px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium rounded-lg shrink-0 flex items-center gap-1.5",
            children: [
              s ? /* @__PURE__ */ r(se, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ r(Xo, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ r("span", { className: "hidden sm:inline", children: "Send" })
            ]
          }
        )
      ]
    }
  )
] }), pi = () => {
  const { activeModal: e, setActiveModal: t } = w(), a = e.type === "terminal" ? e.node : null, n = e.type === "terminal" && a !== null, {
    lines: o,
    connectionState: s,
    statusDetail: i,
    isPaused: l,
    setIsPaused: c,
    copied: d,
    commandInput: m,
    setCommandInput: h,
    isSending: p,
    handleClear: u,
    handleCopyLogs: f,
    handleExportLogs: b,
    handleSendCommand: v,
    handleInputKeyDown: _
  } = si(a, n), {
    searchQuery: y,
    setSearchQuery: g,
    activeFilter: N,
    setActiveFilter: $,
    filteredLines: A,
    resetFilters: k
  } = ii(o), [T, B] = V(!1), [M, D] = V(!1), [C, F] = V(!1), {
    scrollContainerRef: H,
    autoScroll: x,
    handleWheel: L,
    handleTouchStart: X,
    handleTouchMove: W,
    toggleAutoScroll: we
  } = li({
    dependency: A.length,
    isPaused: l,
    initialAutoScroll: !0
  });
  return !n || !a ? null : /* @__PURE__ */ r(
    Ue,
    {
      open: !0,
      onOpenChange: () => t(null),
      size: T ? "full" : "xl",
      bodyClassName: "overflow-hidden flex flex-col flex-1 min-h-0",
      className: S(
        "flex flex-col transition-all duration-150 ease-out",
        T ? "max-w-[96vw] sm:max-w-[96vw] w-[96vw] h-[92vh] sm:h-[94vh] max-h-[96vh] p-3 sm:p-5" : "max-h-[88vh]"
      ),
      icon: /* @__PURE__ */ r(Ot, { className: "h-5 w-5" }),
      iconClassName: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      title: /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ r("span", { children: "Diagnostic Console" }),
        /* @__PURE__ */ r("span", { className: "font-mono text-xs font-normal text-ha-muted hidden sm:inline", children: [
          "(",
          a.name || "OpenHVAC",
          " • ",
          a.host,
          ":",
          a.diag_port || 8888,
          ")"
        ] })
      ] }),
      subtitle: "Raw TCP diagnostic stream, RS-485/UART bus sniffer & silicon health monitor",
      headerActions: /* @__PURE__ */ r(
        ci,
        {
          connectionState: s,
          statusDetail: i,
          isPaused: l,
          onTogglePause: () => c((te) => !te),
          autoScroll: x,
          onToggleAutoScroll: we,
          wrapLines: M,
          onToggleWrap: () => D((te) => !te),
          showHaTimestamp: C,
          onToggleHaTimestamp: () => F((te) => !te),
          copied: d,
          onCopyLogs: () => f(A, C),
          hasLines: A.length > 0,
          onExportLogs: b,
          onClear: u,
          isMaximized: T,
          onToggleMaximize: () => B((te) => !te)
        }
      ),
      footer: /* @__PURE__ */ r(
        hi,
        {
          commandInput: m,
          onCommandInputChange: h,
          onKeyDown: _,
          onSendCommand: v,
          isConnected: s === "connected",
          isSending: p
        }
      ),
      children: /* @__PURE__ */ r("div", { className: "flex flex-col flex-1 min-h-0 space-y-2", children: [
        /* @__PURE__ */ r(
          di,
          {
            totalCount: o.length,
            activeFilter: N,
            onFilterChange: $,
            searchQuery: y,
            onSearchChange: g
          }
        ),
        /* @__PURE__ */ r(
          mi,
          {
            scrollRef: H,
            onWheel: L,
            onTouchStart: X,
            onTouchMove: W,
            lines: A,
            connectionState: s,
            host: a.host,
            port: a.diag_port,
            isMaximized: T,
            wrapLines: M,
            showHaTimestamp: C,
            hasFilterActive: y !== "" || N !== "all",
            onResetFilters: k
          }
        ),
        /* @__PURE__ */ r(
          ui,
          {
            filteredCount: A.length,
            totalCount: o.length,
            isPaused: l,
            autoScroll: x,
            onToggleAutoScroll: we,
            port: a.diag_port
          }
        )
      ] })
    }
  );
}, Ra = ({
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
          fill: "#ffffff"
        }
      ),
      /* @__PURE__ */ r(
        "polygon",
        {
          points: "244.311,88.388 155.923,176.777 126.398,147.252 144.076,129.574 155.923,141.421 208.956,88.388 155.923,35.355 102.89,88.388 117.913,103.411 100.235,121.089 67.535,88.388 155.923,0",
          fill: "#0ea5e9"
        }
      )
    ] })
  }
), fi = () => {
  const e = w((x) => x.fleetNodes), t = w((x) => x.unmanagedCandidates), a = w((x) => x.isRefreshing), n = w((x) => x.expandedNodes), o = w((x) => x.searchQuery), s = w((x) => x.filterStatus), i = w((x) => x.selectedBrands), l = w((x) => x.selectedVersions), c = w((x) => x.submitting), d = w((x) => x.errors), m = w((x) => x.setSearchQuery), h = w((x) => x.setFilterStatus), p = w((x) => x.expandAll), u = w((x) => x.collapseAll), f = w((x) => x.subscribeFleet), b = w((x) => x.refreshFleet), v = w((x) => x.probeNode), _ = w((x) => x.toggleAccordion), y = w((x) => x.setSelectedBrand), g = w((x) => x.setSelectedVersion), N = w((x) => x.flashNode), $ = w((x) => x.batchFlash), A = w((x) => x.mockAllUpdatesAvailable), k = w((x) => x.toggleMockAllUpdates), T = oe(null);
  Z(() => {
    let x;
    return f().then((L) => {
      x = L;
    }), v(), () => {
      x && x();
    };
  }, [f, v]), Z(() => {
    const x = T.current;
    if (!x) return;
    let L = x.querySelector("ha-menu-button");
    L || (L = document.createElement("ha-menu-button"), x.appendChild(L));
    const X = w.getState().hass;
    X && (L.hass = X);
  }, []);
  const B = re(() => {
    const x = o.toLowerCase().trim();
    return e.filter((L) => {
      if (s === "online" && L.is_online === !1 || s === "offline" && L.is_online !== !1 || s === "outdated" && !hr(L, void 0, A))
        return !1;
      if (x) {
        const X = (L.name || "").toLowerCase().includes(x), W = (L.area || "").toLowerCase().includes(x), we = (L.host || "").toLowerCase().includes(x), he = (L.mac || "").toLowerCase().includes(x), te = (L.brand || "").toLowerCase().includes(x), qe = (L.mac_suffix || "").toLowerCase().includes(x);
        return X || W || we || he || te || qe;
      }
      return !0;
    });
  }, [e, o, s, A]), M = e.length, D = e.filter((x) => x.is_online !== !1).length, C = M - D, F = e.filter(
    (x) => hr(x, void 0, A)
  ).length, H = e.length > 0 && n.size === e.length;
  return /* @__PURE__ */ r("div", { className: "h-full w-full flex flex-col bg-ha-bg text-ha-text font-sans selection:bg-sky-500/30 overflow-hidden", children: [
    /* @__PURE__ */ r(ai, {}),
    /* @__PURE__ */ r(pi, {}),
    /* @__PURE__ */ r("header", { className: "shrink-0 flex items-center justify-between border-b border-ha-border bg-ha-card px-4 sm:px-6 lg:px-8 py-3.5 shadow-sm z-10", children: [
      /* @__PURE__ */ r("div", { className: "flex items-center gap-3.5", children: [
        /* @__PURE__ */ r(
          "div",
          {
            ref: T,
            className: "flex items-center md:hidden"
          }
        ),
        /* @__PURE__ */ r("div", { className: "h-10 w-10 rounded-xl bg-ha-card-subtle border border-ha-border flex items-center justify-center p-2 shrink-0 shadow-inner", children: /* @__PURE__ */ r(Ra, { className: "h-5 w-auto" }) }),
        /* @__PURE__ */ r("div", { children: [
          /* @__PURE__ */ r("h1", { className: "text-lg sm:text-xl font-bold text-ha-text tracking-tight", children: "LinkerLabs Firmware Supervisory" }),
          /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted hidden sm:block", children: "OpenHVAC controller fleet & differential firmware manager" })
        ] })
      ] }),
      /* @__PURE__ */ r("div", { className: "flex items-center gap-2.5", children: [
        F > 0 && /* @__PURE__ */ r(
          O,
          {
            size: "sm",
            onClick: () => $(),
            className: "hidden md:flex text-sm bg-amber-600 hover:bg-amber-500 text-white font-medium items-center gap-2 h-9 px-3.5",
            children: [
              /* @__PURE__ */ r(Et, { className: "h-4 w-4" }),
              /* @__PURE__ */ r("span", { children: [
                "Update All (",
                F,
                ")"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ r(
          O,
          {
            variant: "outline",
            size: "sm",
            disabled: a,
            onClick: () => b(),
            className: "flex items-center gap-2 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle h-9 px-3.5",
            children: [
              /* @__PURE__ */ r(
                ma,
                {
                  className: `h-4 w-4 text-sky-400 ${a ? "animate-spin" : ""}`
                }
              ),
              /* @__PURE__ */ r("span", { className: "hidden sm:inline", children: a ? "Checking Fleet..." : "Refresh" })
            ]
          }
        ),
        /* @__PURE__ */ r(
          O,
          {
            variant: "outline",
            size: "sm",
            onClick: () => k(),
            className: `flex items-center gap-1.5 text-xs border h-9 px-3 transition ${A ? "bg-amber-500/20 text-amber-300 border-amber-500/50" : "border-ha-border bg-ha-card text-ha-muted hover:text-ha-text"}`,
            title: "Dev: Simulate pending updates on all entities for cosmetic testing",
            children: [
              /* @__PURE__ */ r(ao, { className: "h-4 w-4 text-amber-400" }),
              /* @__PURE__ */ r("span", { className: "hidden lg:inline", children: [
                "Mock Updates: ",
                A ? "ON" : "OFF"
              ] })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ r("main", { className: "flex-1 w-full overflow-y-auto overflow-x-hidden p-3 sm:p-5 lg:p-8 space-y-3.5 sm:space-y-5 pb-24 sm:pb-32", children: [
      /* @__PURE__ */ r(Es, {}),
      /* @__PURE__ */ r(Qs, { candidates: t }),
      /* @__PURE__ */ r(
        Oe,
        {
          padding: "sm",
          className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3",
          children: [
            /* @__PURE__ */ r("div", { className: "relative flex-1 min-w-[220px]", children: [
              /* @__PURE__ */ r(Ht, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ha-muted" }),
              /* @__PURE__ */ r(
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
            /* @__PURE__ */ r("div", { className: "flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 select-none", children: [
              /* @__PURE__ */ r(
                Ge,
                {
                  id: "all",
                  label: "All",
                  count: M,
                  active: s === "all",
                  onClick: h
                }
              ),
              /* @__PURE__ */ r(
                Ge,
                {
                  id: "outdated",
                  label: "Updates",
                  count: F,
                  active: s === "outdated",
                  onClick: h
                }
              ),
              /* @__PURE__ */ r(
                Ge,
                {
                  id: "online",
                  label: "Online",
                  count: D,
                  active: s === "online",
                  onClick: h
                }
              ),
              /* @__PURE__ */ r(
                Ge,
                {
                  id: "offline",
                  label: "Offline",
                  count: C,
                  active: s === "offline",
                  onClick: h
                }
              ),
              /* @__PURE__ */ r("div", { className: "h-5 w-px bg-ha-border mx-1 shrink-0" }),
              /* @__PURE__ */ r(
                O,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: H ? u : p,
                  className: "h-8 px-2.5 text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-white shrink-0 flex items-center gap-1.5",
                  children: H ? /* @__PURE__ */ r(E, { children: [
                    /* @__PURE__ */ r(co, { className: "h-4 w-4" }),
                    /* @__PURE__ */ r("span", { className: "hidden md:inline", children: "Collapse" })
                  ] }) : /* @__PURE__ */ r(E, { children: [
                    /* @__PURE__ */ r(Pt, { className: "h-4 w-4" }),
                    /* @__PURE__ */ r("span", { className: "hidden md:inline", children: "Expand" })
                  ] })
                }
              )
            ] })
          ]
        }
      ),
      B.length === 0 ? /* @__PURE__ */ r("div", { className: "text-center py-16 border border-dashed border-ha-border rounded-xl bg-ha-card/40 p-8", children: [
        /* @__PURE__ */ r(Fe, { className: "h-10 w-10 text-ha-muted mx-auto mb-3 opacity-50" }),
        /* @__PURE__ */ r("p", { className: "text-base font-medium text-ha-text", children: "No matching OpenHVAC controllers found" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted mt-1", children: "Try adjusting your search query or filter status." })
      ] }) : /* @__PURE__ */ r("div", { className: "space-y-4", children: B.map((x) => /* @__PURE__ */ r(
        Xs,
        {
          node: x,
          isExpanded: n.has(x.node_id),
          selectedBrand: i[x.node_id] ?? (x.brand || ""),
          selectedVersion: l[x.node_id] ?? (x.latest_version || x.installed_version || ""),
          isSubmitting: !!c[x.node_id],
          errorMessage: d[x.node_id],
          onToggle: _,
          onBrandChange: y,
          onVersionChange: g,
          onFlash: N
        },
        x.node_id
      )) })
    ] })
  ] });
}, Pa = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}.\\!container{width:100%!important}.container{width:100%}@media(min-width:640px){.\\!container{max-width:640px!important}.container{max-width:640px}}@media(min-width:768px){.\\!container{max-width:768px!important}.container{max-width:768px}}@media(min-width:1024px){.\\!container{max-width:1024px!important}.container{max-width:1024px}}@media(min-width:1280px){.\\!container{max-width:1280px!important}.container{max-width:1280px}}@media(min-width:1536px){.\\!container{max-width:1536px!important}.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.pointer-events-none{pointer-events:none}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.inset-0{inset:0}.left-0{left:0}.left-2{left:.5rem}.left-3{left:.75rem}.left-3\\.5{left:.875rem}.right-1\\.5{right:.375rem}.right-2\\.5{right:.625rem}.right-3{right:.75rem}.top-1\\/2{top:50%}.top-3{top:.75rem}.top-full{top:100%}.isolate{isolation:isolate}.z-10{z-index:10}.z-50{z-index:50}.col-span-2{grid-column:span 2 / span 2}.m-0{margin:0}.m-2{margin:.5rem}.-mx-1{margin-left:-.25rem;margin-right:-.25rem}.-mx-2{margin-left:-.5rem;margin-right:-.5rem}.mx-1{margin-left:.25rem;margin-right:.25rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-auto{margin-top:auto;margin-bottom:auto}.-mr-1{margin-right:-.25rem}.mb-1{margin-bottom:.25rem}.mb-1\\.5{margin-bottom:.375rem}.mb-2{margin-bottom:.5rem}.mb-2\\.5{margin-bottom:.625rem}.mb-3{margin-bottom:.75rem}.mb-4{margin-bottom:1rem}.mb-6{margin-bottom:1.5rem}.ml-1\\.5{margin-left:.375rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.ml-auto{margin-left:auto}.mr-1{margin-right:.25rem}.mr-1\\.5{margin-right:.375rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-1\\.5{margin-top:.375rem}.mt-2{margin-top:.5rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.line-clamp-2{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}.block{display:block}.inline-block{display:inline-block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.h-1\\.5{height:.375rem}.h-10{height:2.5rem}.h-12{height:3rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-7{height:1.75rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-\\[92vh\\]{height:92vh}.h-full{height:100%}.h-px{height:1px}.max-h-64{max-height:16rem}.max-h-\\[50vh\\]{max-height:50vh}.max-h-\\[88vh\\]{max-height:88vh}.max-h-\\[96vh\\]{max-height:96vh}.max-h-\\[calc\\(100dvh-1\\.5rem\\)\\]{max-height:calc(100dvh - 1.5rem)}.max-h-\\[calc\\(100vh-1\\.5rem\\)\\]{max-height:calc(100vh - 1.5rem)}.max-h-none{max-height:none}.min-h-0{min-height:0px}.min-h-5{min-height:1.25rem}.min-h-\\[260px\\]{min-height:260px}.min-h-\\[380px\\]{min-height:380px}.min-h-full{min-height:100%}.min-h-screen{min-height:100vh}.w-1\\.5{width:.375rem}.w-10{width:2.5rem}.w-12{width:3rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-5{width:1.25rem}.w-56{width:14rem}.w-6{width:1.5rem}.w-7{width:1.75rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-\\[96vw\\]{width:96vw}.w-auto{width:auto}.w-full{width:100%}.w-px{width:1px}.min-w-0{min-width:0px}.min-w-\\[140px\\]{min-width:140px}.min-w-\\[220px\\]{min-width:220px}.min-w-\\[8rem\\]{min-width:8rem}.max-w-2xl{max-width:42rem}.max-w-4xl{max-width:56rem}.max-w-6xl{max-width:72rem}.max-w-\\[200px\\]{max-width:200px}.max-w-\\[70\\%\\]{max-width:70%}.max-w-\\[96vw\\]{max-width:96vw}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-sm{max-width:24rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-0\\.5{--tw-translate-x: .125rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-3\\.5{--tw-translate-x: .875rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.scale-100{--tw-scale-x: 1;--tw-scale-y: 1;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.scale-50{--tw-scale-x: .5;--tw-scale-y: .5;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-help{cursor:help}.cursor-not-allowed{cursor:not-allowed}.cursor-pointer{cursor:pointer}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-text{-webkit-user-select:text;-moz-user-select:text;user-select:text}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.items-baseline{align-items:baseline}.items-stretch{align-items:stretch}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-3\\.5{gap:.875rem}.gap-x-4{-moz-column-gap:1rem;column-gap:1rem}.gap-y-1{row-gap:.25rem}.space-y-0\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.125rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.125rem * var(--tw-space-y-reverse))}.space-y-1>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.25rem * var(--tw-space-y-reverse))}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-2\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.625rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.625rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-3\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.875rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.875rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-6>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.5rem * var(--tw-space-y-reverse))}.self-start{align-self:flex-start}.self-end{align-self:flex-end}.self-center{align-self:center}.overflow-auto{overflow:auto}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overflow-x-hidden{overflow-x:hidden}.overscroll-contain{overscroll-behavior:contain}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre{white-space:pre}.whitespace-pre-wrap{white-space:pre-wrap}.break-words{overflow-wrap:break-word}.break-all{word-break:break-all}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:1rem}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-xl{border-radius:.75rem}.border{border-width:1px}.border-0{border-width:0px}.border-2{border-width:2px}.border-b{border-bottom-width:1px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-amber-500{--tw-border-opacity: 1;border-color:rgb(245 158 11 / var(--tw-border-opacity, 1))}.border-amber-500\\/20{border-color:#f59e0b33}.border-amber-500\\/25{border-color:#f59e0b40}.border-amber-500\\/30{border-color:#f59e0b4d}.border-amber-500\\/40{border-color:#f59e0b66}.border-amber-500\\/50{border-color:#f59e0b80}.border-border{border-color:var(--ha-card-border)}.border-cyan-500\\/30{border-color:#06b6d44d}.border-cyan-500\\/40{border-color:#06b6d466}.border-emerald-500\\/20{border-color:#10b98133}.border-emerald-500\\/25{border-color:#10b98140}.border-emerald-500\\/30{border-color:#10b9814d}.border-emerald-500\\/40{border-color:#10b98166}.border-fuchsia-500\\/25{border-color:#d946ef40}.border-fuchsia-500\\/30{border-color:#d946ef4d}.border-ha-border{border-color:var(--ha-card-border)}.border-ha-primary{border-color:var(--ha-primary)}.border-indigo-500\\/30{border-color:#6366f14d}.border-purple-500\\/20{border-color:#a855f733}.border-purple-500\\/40{border-color:#a855f766}.border-rose-500\\/20{border-color:#f43f5e33}.border-rose-500\\/30{border-color:#f43f5e4d}.border-rose-500\\/40{border-color:#f43f5e66}.border-rose-900\\/50{border-color:#88133780}.border-sky-500\\/20{border-color:#0ea5e933}.border-sky-500\\/25{border-color:#0ea5e940}.border-sky-500\\/30{border-color:#0ea5e94d}.border-sky-500\\/40{border-color:#0ea5e966}.border-slate-700{--tw-border-opacity: 1;border-color:rgb(51 65 85 / var(--tw-border-opacity, 1))}.border-slate-800{--tw-border-opacity: 1;border-color:rgb(30 41 59 / var(--tw-border-opacity, 1))}.border-transparent{border-color:transparent}.border-violet-500\\/30{border-color:#8b5cf64d}.border-white\\/\\[0\\.04\\]{border-color:#ffffff0a}.border-white\\/\\[0\\.05\\]{border-color:#ffffff0d}.border-white\\/\\[0\\.06\\]{border-color:#ffffff0f}.border-white\\/\\[0\\.08\\]{border-color:#ffffff14}.bg-\\[\\#070a11\\]{--tw-bg-opacity: 1;background-color:rgb(7 10 17 / var(--tw-bg-opacity, 1))}.bg-amber-400{--tw-bg-opacity: 1;background-color:rgb(251 191 36 / var(--tw-bg-opacity, 1))}.bg-amber-500{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.bg-amber-500\\/10{background-color:#f59e0b1a}.bg-amber-500\\/15{background-color:#f59e0b26}.bg-amber-500\\/20{background-color:#f59e0b33}.bg-amber-600{--tw-bg-opacity: 1;background-color:rgb(217 119 6 / var(--tw-bg-opacity, 1))}.bg-amber-950\\/40{background-color:#451a0366}.bg-black\\/80{background-color:#000c}.bg-card{background-color:var(--ha-card)}.bg-cyan-500\\/10{background-color:#06b6d41a}.bg-cyan-500\\/20{background-color:#06b6d433}.bg-destructive{background-color:var(--ha-error)}.bg-emerald-400{--tw-bg-opacity: 1;background-color:rgb(52 211 153 / var(--tw-bg-opacity, 1))}.bg-emerald-500{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.bg-emerald-500\\/10{background-color:#10b9811a}.bg-emerald-500\\/15{background-color:#10b98126}.bg-emerald-600{--tw-bg-opacity: 1;background-color:rgb(5 150 105 / var(--tw-bg-opacity, 1))}.bg-fuchsia-500\\/10{background-color:#d946ef1a}.bg-fuchsia-500\\/15{background-color:#d946ef26}.bg-ha-bg{background-color:var(--ha-bg)}.bg-ha-border{background-color:var(--ha-card-border)}.bg-ha-card{background-color:var(--ha-card)}.bg-ha-card-subtle{background-color:var(--ha-card-subtle)}.bg-ha-muted{background-color:var(--ha-text-secondary)}.bg-ha-primary{background-color:var(--ha-primary)}.bg-indigo-500\\/10{background-color:#6366f11a}.bg-primary{background-color:var(--ha-primary)}.bg-purple-500\\/10{background-color:#a855f71a}.bg-purple-500\\/20{background-color:#a855f733}.bg-rose-400{--tw-bg-opacity: 1;background-color:rgb(251 113 133 / var(--tw-bg-opacity, 1))}.bg-rose-500{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.bg-rose-500\\/10{background-color:#f43f5e1a}.bg-rose-500\\/15{background-color:#f43f5e26}.bg-rose-500\\/20{background-color:#f43f5e33}.bg-rose-600{--tw-bg-opacity: 1;background-color:rgb(225 29 72 / var(--tw-bg-opacity, 1))}.bg-rose-600\\/20{background-color:#e11d4833}.bg-rose-950\\/40{background-color:#4c051966}.bg-rose-950\\/60{background-color:#4c051999}.bg-secondary{background-color:var(--ha-card-subtle)}.bg-sky-400{--tw-bg-opacity: 1;background-color:rgb(56 189 248 / var(--tw-bg-opacity, 1))}.bg-sky-500{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.bg-sky-500\\/10{background-color:#0ea5e91a}.bg-sky-500\\/15{background-color:#0ea5e926}.bg-sky-600{--tw-bg-opacity: 1;background-color:rgb(2 132 199 / var(--tw-bg-opacity, 1))}.bg-slate-800{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.bg-slate-900{--tw-bg-opacity: 1;background-color:rgb(15 23 42 / var(--tw-bg-opacity, 1))}.bg-slate-950{--tw-bg-opacity: 1;background-color:rgb(2 6 23 / var(--tw-bg-opacity, 1))}.bg-teal-500\\/10{background-color:#14b8a61a}.bg-transparent{background-color:transparent}.bg-violet-500\\/10{background-color:#8b5cf61a}.bg-white{--tw-bg-opacity: 1;background-color:rgb(255 255 255 / var(--tw-bg-opacity, 1))}.bg-white\\/20{background-color:#fff3}.bg-gradient-to-br{background-image:linear-gradient(to bottom right,var(--tw-gradient-stops))}.from-amber-500\\/10{--tw-gradient-from: rgb(245 158 11 / .1) var(--tw-gradient-from-position);--tw-gradient-to: rgb(245 158 11 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.via-ha-card{--tw-gradient-to: rgb(255 255 255 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--ha-card) var(--tw-gradient-via-position), var(--tw-gradient-to)}.to-ha-card{--tw-gradient-to: var(--ha-card) var(--tw-gradient-to-position)}.stroke-\\[3\\]{stroke-width:3}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1{padding:.25rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-2\\.5{padding:.625rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-6{padding:1.5rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-8{padding-left:2rem;padding-right:2rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-12{padding-top:3rem;padding-bottom:3rem}.py-16{padding-top:4rem;padding-bottom:4rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-2\\.5{padding-top:.625rem;padding-bottom:.625rem}.py-3{padding-top:.75rem;padding-bottom:.75rem}.py-3\\.5{padding-top:.875rem;padding-bottom:.875rem}.pb-1{padding-bottom:.25rem}.pb-2{padding-bottom:.5rem}.pb-24{padding-bottom:6rem}.pb-3{padding-bottom:.75rem}.pl-10{padding-left:2.5rem}.pl-3{padding-left:.75rem}.pl-7{padding-left:1.75rem}.pr-1{padding-right:.25rem}.pr-3{padding-right:.75rem}.pr-3\\.5{padding-right:.875rem}.pr-6{padding-right:1.5rem}.pr-8{padding-right:2rem}.pt-0{padding-top:0}.pt-0\\.5{padding-top:.125rem}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.font-sans{font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}.text-\\[10px\\]{font-size:10px}.text-\\[11\\.5px\\]{font-size:11.5px}.text-\\[11px\\]{font-size:11px}.text-\\[9px\\]{font-size:9px}.text-base{font-size:1rem;line-height:1.5rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xs{font-size:.75rem;line-height:1rem}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.capitalize{text-transform:capitalize}.italic{font-style:italic}.leading-none{line-height:1}.leading-relaxed{line-height:1.625}.leading-tight{line-height:1.25}.tracking-tight{letter-spacing:-.025em}.tracking-wide{letter-spacing:.025em}.tracking-wider{letter-spacing:.05em}.tracking-widest{letter-spacing:.1em}.text-amber-100{--tw-text-opacity: 1;color:rgb(254 243 199 / var(--tw-text-opacity, 1))}.text-amber-200{--tw-text-opacity: 1;color:rgb(253 230 138 / var(--tw-text-opacity, 1))}.text-amber-300{--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.text-amber-300\\/80{color:#fcd34dcc}.text-amber-400{--tw-text-opacity: 1;color:rgb(251 191 36 / var(--tw-text-opacity, 1))}.text-card-foreground{color:var(--ha-text-primary)}.text-cyan-300{--tw-text-opacity: 1;color:rgb(103 232 249 / var(--tw-text-opacity, 1))}.text-cyan-400{--tw-text-opacity: 1;color:rgb(34 211 238 / var(--tw-text-opacity, 1))}.text-destructive-foreground{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.text-emerald-300{--tw-text-opacity: 1;color:rgb(110 231 183 / var(--tw-text-opacity, 1))}.text-emerald-400{--tw-text-opacity: 1;color:rgb(52 211 153 / var(--tw-text-opacity, 1))}.text-emerald-400\\/90{color:#34d399e6}.text-foreground{color:var(--ha-text-primary)}.text-fuchsia-300{--tw-text-opacity: 1;color:rgb(240 171 252 / var(--tw-text-opacity, 1))}.text-fuchsia-400{--tw-text-opacity: 1;color:rgb(232 121 249 / var(--tw-text-opacity, 1))}.text-fuchsia-400\\/80{color:#e879f9cc}.text-ha-muted{color:var(--ha-text-secondary)}.text-ha-primary{color:var(--ha-primary)}.text-ha-text{color:var(--ha-text-primary)}.text-indigo-300{--tw-text-opacity: 1;color:rgb(165 180 252 / var(--tw-text-opacity, 1))}.text-muted-foreground{color:var(--ha-text-secondary)}.text-primary{color:var(--ha-primary)}.text-primary-foreground{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.text-purple-300{--tw-text-opacity: 1;color:rgb(216 180 254 / var(--tw-text-opacity, 1))}.text-purple-400{--tw-text-opacity: 1;color:rgb(192 132 252 / var(--tw-text-opacity, 1))}.text-rose-100{--tw-text-opacity: 1;color:rgb(255 228 230 / var(--tw-text-opacity, 1))}.text-rose-200{--tw-text-opacity: 1;color:rgb(254 205 211 / var(--tw-text-opacity, 1))}.text-rose-300{--tw-text-opacity: 1;color:rgb(253 164 175 / var(--tw-text-opacity, 1))}.text-rose-300\\/80{color:#fda4afcc}.text-rose-300\\/90{color:#fda4afe6}.text-rose-400{--tw-text-opacity: 1;color:rgb(251 113 133 / var(--tw-text-opacity, 1))}.text-rose-400\\/60{color:#fb718599}.text-rose-500{--tw-text-opacity: 1;color:rgb(244 63 94 / var(--tw-text-opacity, 1))}.text-secondary-foreground{color:var(--ha-text-primary)}.text-sky-300{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.text-sky-400{--tw-text-opacity: 1;color:rgb(56 189 248 / var(--tw-text-opacity, 1))}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-200{--tw-text-opacity: 1;color:rgb(226 232 240 / var(--tw-text-opacity, 1))}.text-slate-300{--tw-text-opacity: 1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-teal-400{--tw-text-opacity: 1;color:rgb(45 212 191 / var(--tw-text-opacity, 1))}.text-transparent{color:transparent}.text-violet-300{--tw-text-opacity: 1;color:rgb(196 181 253 / var(--tw-text-opacity, 1))}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline{text-decoration-line:underline}.underline-offset-2{text-underline-offset:2px}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-0{opacity:0}.opacity-100{opacity:1}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-75{opacity:.75}.opacity-90{opacity:.9}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-inner{--tw-shadow: inset 0 2px 4px 0 rgb(0 0 0 / .05);--tw-shadow-colored: inset 0 2px 4px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-xl{--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-amber-500\\/50{--tw-shadow-color: rgb(245 158 11 / .5);--tw-shadow: var(--tw-shadow-colored)}.shadow-emerald-500\\/50{--tw-shadow-color: rgb(16 185 129 / .5);--tw-shadow: var(--tw-shadow-colored)}.shadow-rose-500\\/50{--tw-shadow-color: rgb(244 63 94 / .5);--tw-shadow: var(--tw-shadow-colored)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.ring-0{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(0px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.backdrop-blur-md{--tw-backdrop-blur: blur(12px);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.transition{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-100{transition-duration:.1s}.duration-150{transition-duration:.15s}.duration-200{transition-duration:.2s}.duration-300{transition-duration:.3s}.ease-in-out{transition-timing-function:cubic-bezier(.4,0,.2,1)}.ease-out{transition-timing-function:cubic-bezier(0,0,.2,1)}@keyframes enter{0%{opacity:var(--tw-enter-opacity, 1);transform:translate3d(var(--tw-enter-translate-x, 0),var(--tw-enter-translate-y, 0),0) scale3d(var(--tw-enter-scale, 1),var(--tw-enter-scale, 1),var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity, 1);transform:translate3d(var(--tw-exit-translate-x, 0),var(--tw-exit-translate-y, 0),0) scale3d(var(--tw-exit-scale, 1),var(--tw-exit-scale, 1),var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))}}.animate-in{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.fade-in{--tw-enter-opacity: 0}.fade-in-50{--tw-enter-opacity: .5}.zoom-in-50{--tw-enter-scale: .5}.zoom-in-95{--tw-enter-scale: .95}.duration-100{animation-duration:.1s}.duration-150{animation-duration:.15s}.duration-200{animation-duration:.2s}.duration-300{animation-duration:.3s}.ease-in-out{animation-timing-function:cubic-bezier(.4,0,.2,1)}.ease-out{animation-timing-function:cubic-bezier(0,0,.2,1)}.running{animation-play-state:running}.paused{animation-play-state:paused}:host{display:block;box-sizing:border-box}:host(openhvac-panel){display:flex;flex-direction:column;width:100%;height:100%;height:100dvh;overflow:hidden;box-sizing:border-box}:host(openhvac-card){display:block;width:100%;box-sizing:border-box}:host,:root,.ha-react-app-root,.ha-react-portal-root,.openhvac-scope,#ha-portal-root{--radius: .5rem;--ha-bg: var(--primary-background-color, #0b0f19);--ha-card: var(--card-background-color, var(--ha-card-background, #111827));--ha-card-subtle: var(--secondary-background-color, #1a2234);--ha-card-border: var(--ha-card-border-color, rgba(255, 255, 255, .08));--ha-border-subtle: rgba(255, 255, 255, .04);--ha-primary: var(--primary-color, #0284c7);--ha-text-primary: var(--primary-text-color, #f3f4f6);--ha-text-secondary: var(--secondary-text-color, #9ca3af);--ha-success: var(--success-color, #10b981);--ha-warning: var(--warning-color, #f59e0b);--ha-error: var(--error-color, #ef4444);font-size:14px;line-height:1.5;font-family:var(--ha-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif);color:var(--ha-text-primary);background-color:var(--ha-bg);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.ha-react-app-root{width:100%;min-height:100%;box-sizing:border-box}:host(openhvac-panel) .ha-react-app-root{height:100%;display:flex;flex-direction:column;overflow:hidden}*,*:before,*:after{box-sizing:border-box}:host,.ha-react-app-root,main{scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.22) transparent}.font-terminal{font-family:ui-monospace,SFMono-Regular,SF Mono,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:"liga" 0,"calt" 0;letter-spacing:-.01em}::-webkit-scrollbar{width:8px;height:8px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#fff3;border-radius:4px}::-webkit-scrollbar-thumb:hover{background:#ffffff61}.prose-ha{color:var(--ha-text-primary);line-height:1.6}.prose-ha h1{font-size:.95rem;font-weight:700;color:var(--ha-text-primary);margin-bottom:.5rem}.prose-ha h2{font-size:.85rem;font-weight:700;color:var(--ha-primary);margin-top:.75rem;margin-bottom:.35rem}.prose-ha h3{font-size:.8rem;font-weight:600;color:var(--ha-text-primary);margin-top:.5rem;margin-bottom:.25rem}.prose-ha p{margin-bottom:.5rem;color:var(--ha-text-secondary);font-size:.75rem}.prose-ha ul{list-style-type:disc;padding-left:1.25rem;margin-bottom:.5rem;display:flex;flex-direction:column;gap:.25rem}.prose-ha li{font-size:.75rem;color:var(--ha-text-secondary)}.prose-ha code{padding:.15rem .35rem;border-radius:.25rem;background:var(--ha-card-subtle);color:#f59e0b;font-family:monospace;font-size:.75rem}.prose-ha pre{padding:.75rem;border-radius:.5rem;background:var(--ha-card-subtle);border:1px solid var(--ha-card-border);overflow-x:auto;margin:.5rem 0;font-family:monospace;font-size:.75rem}.prose-ha a{color:var(--ha-primary);text-decoration:underline}.prose-ha strong{color:var(--ha-text-primary);font-weight:600}[data-device-offline=true]{opacity:.52;filter:grayscale(65%);pointer-events:none;-webkit-user-select:none;-moz-user-select:none;user-select:none;cursor:not-allowed;transition:opacity .2s ease,filter .2s ease}[data-device-offline=true] .allow-offline{pointer-events:auto;filter:none;opacity:1;cursor:pointer}.selection\\:bg-sky-500 *::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500 *::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30 *::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30 *::selection{background-color:#0ea5e94d}.selection\\:text-white *::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white *::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:bg-sky-500::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30::selection{background-color:#0ea5e94d}.selection\\:text-white::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:border-white\\/\\[0\\.08\\]:hover{border-color:#ffffff14}.hover\\:border-white\\/\\[0\\.12\\]:hover{border-color:#ffffff1f}.hover\\:bg-amber-500:hover{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.hover\\:bg-amber-500\\/30:hover{background-color:#f59e0b4d}.hover\\:bg-amber-900\\/60:hover{background-color:#78350f99}.hover\\:bg-emerald-500:hover{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.hover\\:bg-emerald-500\\/20:hover{background-color:#10b98133}.hover\\:bg-ha-border:hover{background-color:var(--ha-card-border)}.hover\\:bg-ha-card-subtle:hover{background-color:var(--ha-card-subtle)}.hover\\:bg-rose-500:hover{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.hover\\:bg-rose-500\\/30:hover{background-color:#f43f5e4d}.hover\\:bg-rose-600\\/40:hover{background-color:#e11d4866}.hover\\:bg-rose-900\\/60:hover{background-color:#88133799}.hover\\:bg-sky-500:hover{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-700:hover{--tw-bg-opacity: 1;background-color:rgb(51 65 85 / var(--tw-bg-opacity, 1))}.hover\\:bg-white\\/\\[0\\.02\\]:hover{background-color:#ffffff05}.hover\\:bg-white\\/\\[0\\.04\\]:hover{background-color:#ffffff0a}.hover\\:bg-white\\/\\[0\\.06\\]:hover{background-color:#ffffff0f}.hover\\:text-cyan-400:hover{--tw-text-opacity: 1;color:rgb(34 211 238 / var(--tw-text-opacity, 1))}.hover\\:text-emerald-100:hover{--tw-text-opacity: 1;color:rgb(209 250 229 / var(--tw-text-opacity, 1))}.hover\\:text-ha-text:hover{color:var(--ha-text-primary)}.hover\\:text-purple-400:hover{--tw-text-opacity: 1;color:rgb(192 132 252 / var(--tw-text-opacity, 1))}.hover\\:text-rose-400:hover{--tw-text-opacity: 1;color:rgb(251 113 133 / var(--tw-text-opacity, 1))}.hover\\:text-sky-300:hover{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.hover\\:text-white:hover{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:opacity-90:hover{opacity:.9}.focus\\:border-ha-primary:focus{border-color:var(--ha-primary)}.focus\\:border-sky-500\\/50:focus{border-color:#0ea5e980}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-1:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-ha-primary:focus{--tw-ring-color: var(--ha-primary)}.focus\\:ring-ring:focus{--tw-ring-color: var(--ha-primary)}.focus\\:ring-sky-500:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(14 165 233 / var(--tw-ring-opacity, 1))}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-1:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-2:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ha-primary:focus-visible{--tw-ring-color: var(--ha-primary)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-color: var(--ha-primary)}.focus-visible\\:ring-offset-1:focus-visible{--tw-ring-offset-width: 1px}.focus-visible\\:ring-offset-ha-card:focus-visible{--tw-ring-offset-color: var(--ha-card)}.active\\:bg-rose-500\\/40:active{background-color:#f43f5e66}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-50:disabled{opacity:.5}.group:hover .group-hover\\:text-ha-primary{color:var(--ha-primary)}.group:hover .group-hover\\:opacity-100{opacity:1}@media(min-width:640px){.sm\\:right-4{right:1rem}.sm\\:top-4{top:1rem}.sm\\:col-span-1{grid-column:span 1 / span 1}.sm\\:col-span-3{grid-column:span 3 / span 3}.sm\\:mt-0{margin-top:0}.sm\\:line-clamp-none{overflow:visible;display:block;-webkit-box-orient:horizontal;-webkit-line-clamp:none}.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:flex{display:flex}.sm\\:inline-flex{display:inline-flex}.sm\\:hidden{display:none}.sm\\:h-10{height:2.5rem}.sm\\:h-11{height:2.75rem}.sm\\:h-3\\.5{height:.875rem}.sm\\:h-6{height:1.5rem}.sm\\:h-8{height:2rem}.sm\\:h-9{height:2.25rem}.sm\\:h-\\[94vh\\]{height:94vh}.sm\\:max-h-\\[56vh\\]{max-height:56vh}.sm\\:max-h-\\[calc\\(100dvh-3rem\\)\\]{max-height:calc(100dvh - 3rem)}.sm\\:max-h-\\[calc\\(100vh-3rem\\)\\]{max-height:calc(100vh - 3rem)}.sm\\:min-h-\\[360px\\]{min-height:360px}.sm\\:w-10{width:2.5rem}.sm\\:w-11{width:2.75rem}.sm\\:w-3\\.5{width:.875rem}.sm\\:w-6{width:1.5rem}.sm\\:w-auto{width:auto}.sm\\:min-w-\\[200px\\]{min-width:200px}.sm\\:max-w-\\[96vw\\]{max-width:96vw}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:gap-1\\.5{gap:.375rem}.sm\\:gap-2{gap:.5rem}.sm\\:gap-2\\.5{gap:.625rem}.sm\\:gap-3{gap:.75rem}.sm\\:gap-3\\.5{gap:.875rem}.sm\\:gap-4{gap:1rem}.sm\\:space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.sm\\:self-auto{align-self:auto}.sm\\:self-center{align-self:center}.sm\\:rounded-xl{border-radius:.75rem}.sm\\:p-2{padding:.5rem}.sm\\:p-3{padding:.75rem}.sm\\:p-4{padding:1rem}.sm\\:p-5{padding:1.25rem}.sm\\:p-6{padding:1.5rem}.sm\\:p-8{padding:2rem}.sm\\:px-2\\.5{padding-left:.625rem;padding-right:.625rem}.sm\\:px-3\\.5{padding-left:.875rem;padding-right:.875rem}.sm\\:px-4{padding-left:1rem;padding-right:1rem}.sm\\:px-6{padding-left:1.5rem;padding-right:1.5rem}.sm\\:py-1{padding-top:.25rem;padding-bottom:.25rem}.sm\\:py-16{padding-top:4rem;padding-bottom:4rem}.sm\\:py-3\\.5{padding-top:.875rem;padding-bottom:.875rem}.sm\\:pb-0{padding-bottom:0}.sm\\:pb-32{padding-bottom:8rem}.sm\\:pb-4{padding-bottom:1rem}.sm\\:pt-0{padding-top:0}.sm\\:pt-3{padding-top:.75rem}.sm\\:text-left{text-align:left}.sm\\:text-\\[11px\\]{font-size:11px}.sm\\:text-\\[12px\\]{font-size:12px}.sm\\:text-base{font-size:1rem;line-height:1.5rem}.sm\\:text-sm{font-size:.875rem;line-height:1.25rem}.sm\\:text-xl{font-size:1.25rem;line-height:1.75rem}.sm\\:text-xs{font-size:.75rem;line-height:1rem}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}.md\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.md\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.md\\:grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}.md\\:flex-row{flex-direction:row}.md\\:items-center{align-items:center}.md\\:p-6{padding:1.5rem}}@media(min-width:1024px){.lg\\:inline{display:inline}.lg\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.lg\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.lg\\:p-8{padding:2rem}.lg\\:px-8{padding-left:2rem;padding-right:2rem}}', bi = Qr({
  component: fi,
  styles: Pa,
  onHassChange: (e) => w.getState().setHass(e)
});
function gi(e, t = [], a, n = {}) {
  return re(() => {
    let o;
    if (t.length > 0) {
      if (e?.mac) {
        const T = e.mac.replace(/[:-]/g, "").toLowerCase();
        o = t.find((B) => B.clean_mac.toLowerCase() === T);
      }
      if (!o && e?.entity) {
        const T = e.entity;
        o = t.find(
          (B) => B.entry_id === T || T.includes(B.clean_mac)
        );
      }
      o || (o = t[0]);
    }
    let s = e?.entity;
    if (!s && o && (s = o.node_id), !s && a?.states) {
      const T = Object.keys(a.states).find(
        (B) => B.includes("openhvac") || B.startsWith("sensor.openhvac_") || B.startsWith("climate.openhvac_")
      );
      T && (s = T);
    }
    const i = s && a?.states ? a.states[s] : void 0, l = i?.attributes || {}, c = o ? o.node_id : s || "openhvac", d = o ? o.is_online !== !1 : !!(i && i.state !== "unavailable"), m = Math.min(
      Math.max(o ? o.ota_progress : l.update_percentage ?? 0, 0),
      100
    ), h = !!(o ? o.ota_in_progress || n[c] || n[o.entry_id] : l.in_progress || s && n[s]), p = (o ? o.brand : l.current_brand)?.toLowerCase(), u = o ? o.installed_version : l.installed_version, f = o ? o.latest_version : l.latest_version || u, b = o ? o.board_rev ? `Rev ${o.board_rev}` : void 0 : l.hw_revision ? `Rev ${l.hw_revision}` : void 0, v = o ? o.active_slot : l.active_partition, _ = (o ? o.status_message : l.status_message) || (h ? `Flashing target partition (${m}%)...` : "Idle"), y = o && o.available_brands && o.available_brands.length > 0 ? o.available_brands : l.available_brands && l.available_brands.length > 0 ? l.available_brands : p ? [p] : [], g = o && o.available_versions && o.available_versions.length > 0 ? o.available_versions : l.available_versions && l.available_versions.length > 0 ? l.available_versions : [], N = e?.title || o?.name || l.device_name || (o?.mac_suffix ? `OpenHVAC — ${o.mac_suffix}` : "OpenHVAC"), $ = [
      o?.serial_number || l.serial_number ? `SN: ${o?.serial_number || l.serial_number}` : "Firmware Manager",
      o?.area || l.area ? `Area: ${o?.area || l.area}` : null,
      o?.host || l.ip_address ? o?.host || l.ip_address : null
    ].filter(Boolean), A = o || {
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
      board_rev: b ?? null,
      brand: p ?? null,
      target_brand: p ?? null,
      installed_version: u ?? null,
      latest_version: f ?? null,
      active_slot: v ?? null,
      available_brands: y,
      available_versions: g,
      is_online: d,
      ota_in_progress: h,
      ota_progress: m,
      status_message: _,
      advanced_telemetry: l.advanced_telemetry || {}
    }, k = o?.clean_mac || l.node_id || l.clean_mac;
    return {
      nodeKey: c,
      isOnline: d,
      progress: m,
      isFlashing: h,
      currentBrand: p,
      currentVersion: u,
      latestVersion: f,
      hwRevision: b,
      activeSlot: v,
      statusMessage: _,
      availableBrands: y,
      availableVersions: g,
      matchedNode: o,
      cardFleetNode: A,
      targetEntity: s,
      deviceTitle: N,
      subtitleParts: $,
      probeTargetId: k
    };
  }, [e?.title, e?.mac, e?.entity, t, a?.states, n]);
}
const xi = ({
  hass: e,
  config: t
}) => {
  const a = w((z) => z.hass), n = w((z) => z.selectedBrands), o = w((z) => z.selectedVersions), s = w((z) => z.submitting), i = w((z) => z.errors), l = w((z) => z.subscribeFleet), c = w((z) => z.setSelectedBrand), d = w((z) => z.setSelectedVersion), m = w((z) => z.fleetNodes), h = w((z) => z.flashNode), p = w((z) => z.flashEntity), u = w((z) => z.focusNode), f = w((z) => z.probeNode), b = w((z) => z.dismissRollbackAlert), [v, _] = V(!1), y = e || a, {
    nodeKey: g,
    isOnline: N,
    progress: $,
    isFlashing: A,
    currentBrand: k,
    currentVersion: T,
    latestVersion: B,
    hwRevision: M,
    activeSlot: D,
    statusMessage: C,
    availableBrands: F,
    availableVersions: H,
    matchedNode: x,
    cardFleetNode: L,
    targetEntity: X,
    deviceTitle: W,
    subtitleParts: we,
    probeTargetId: he
  } = gi(t, m, y, s);
  if (Z(() => {
    let z;
    return l().then((Ua) => {
      z = Ua;
    }), () => {
      z && z();
    };
  }, [l]), Z(() => {
    if (!(!v || !he))
      return f(x?.entry_id || he), u(he), () => {
        u(null);
      };
  }, [v, he, x?.entry_id, u, f]), Z(() => {
    if (g) {
      if (!n[g] && F.length > 0) {
        const z = k && F.includes(k) ? k : F[0];
        c(g, z);
      }
      if (!o[g]) {
        const z = B || (H.length > 0 ? H[0] : "");
        z && d(g, z);
      }
    }
  }, [
    g,
    n,
    o,
    F,
    H,
    k,
    B,
    c,
    d
  ]), !y)
    return /* @__PURE__ */ r("div", { className: "p-4 text-xs text-ha-muted", children: "Connecting to Home Assistant..." });
  if (!x && !X)
    return /* @__PURE__ */ r("div", { className: "p-4 text-xs text-ha-muted", children: "Searching for OpenHVAC controllers..." });
  const te = n[g] ?? (k || ""), qe = o[g] ?? (B || T || ""), za = !!s[g], Ba = i[g], Ha = () => {
    x ? h(x) : X && p(X, te, qe || "");
  }, { hasUpdate: We } = Rt(T, B), {
    showNotice: Gt,
    countdown: Ea,
    dismissNotice: Oa
  } = Ta(L?.ota_state, L?.status_message, 5), ja = !!(L?.has_rollback_alert || L?.rollback_alert?.active), mt = L?.rollback_alert || {};
  return /* @__PURE__ */ r(Oe, { padding: "default", className: "space-y-4 select-none overflow-hidden", children: [
    /* @__PURE__ */ r(
      fs,
      {
        icon: /* @__PURE__ */ r("div", { className: "h-8 w-8 rounded-lg bg-ha-card-subtle border border-ha-border flex items-center justify-center p-1.5 shrink-0 shadow-inner", children: /* @__PURE__ */ r(Ra, { className: "h-4 w-auto" }) }),
        title: W,
        subtitle: we.join(" • "),
        actions: /* @__PURE__ */ r(E, { children: [
          /* @__PURE__ */ r(Ss, { rev: M }),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: () => _(!v),
              className: `p-1.5 rounded-lg border transition ${v ? "bg-amber-500/20 text-amber-300 border-amber-500/50" : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-border/40 hover:text-ha-text"}`,
              title: "Toggle Live Hardware & Telemetry Inspector",
              children: /* @__PURE__ */ r(ye, { className: "h-4 w-4" })
            }
          )
        ] })
      }
    ),
    Gt && /* @__PURE__ */ r(
      Ma,
      {
        statusMessage: L?.status_message,
        countdown: Ea,
        onDismiss: Oa
      }
    ),
    ja && /* @__PURE__ */ r(
      Fa,
      {
        attemptedVersion: mt.attempted_version,
        revertedSlot: mt.reverted_slot,
        reason: mt.reason,
        onInspect: () => _(!0),
        onDismiss: () => {
          const z = x?.entry_id || x?.node_id || g;
          b(z);
        }
      }
    ),
    /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-1.5", children: [
      Gt && /* @__PURE__ */ r(Aa, {}),
      L?.mac_suffix && /* @__PURE__ */ r("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-ha-card-subtle text-ha-text border border-ha-border", children: [
        "SN: ",
        L.mac_suffix
      ] }),
      /* @__PURE__ */ r(
        vs,
        {
          isOnline: N,
          hasUpdate: We,
          hasError: N && !!(L?.advanced_telemetry?.power_fault || L?.advanced_telemetry?.cable_disconnected || L?.advanced_telemetry?.polarity_reversed)
        }
      ),
      /* @__PURE__ */ r(ys, { brand: k }),
      /* @__PURE__ */ r(Ns, { slot: D }),
      /* @__PURE__ */ r(_s, { version: T, hasUpdate: We }),
      We && L?.latest_release_info?.scope && /* @__PURE__ */ r(ws, { scope: L.latest_release_info.scope }),
      We && L?.latest_release_info?.is_prerelease && /* @__PURE__ */ r(ks, {}),
      !!(L?.telemetry?.static.identityCrc || L?.advanced_telemetry?.identity_crc) && /* @__PURE__ */ r("span", { className: "text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 font-medium", children: [
        /* @__PURE__ */ r(ue, { className: "h-3 w-3" }),
        " CRC-32 OK"
      ] }),
      L?.identity_status === "genuine_calibrated" && /* @__PURE__ */ r(Na, { isAuthentic: !0 })
    ] }),
    v && /* @__PURE__ */ r(
      Da,
      {
        node: L,
        onClose: () => _(!1)
      }
    ),
    /* @__PURE__ */ r(
      ba,
      {
        isOnline: N,
        lastSeen: L?.last_seen,
        lastSeenFormatted: L?.last_seen_formatted,
        children: /* @__PURE__ */ r(
          $a,
          {
            id: g,
            currentBrand: k,
            currentVersion: T,
            latestVersion: B,
            availableBrands: F,
            availableBrandDescriptors: L?.available_brand_descriptors,
            availableVersions: H,
            brandAvailableVersions: L?.brand_available_versions,
            isOnline: N,
            isFlashing: A,
            progress: $,
            statusMessage: C,
            otaState: L?.ota_state,
            selectedBrand: te,
            selectedVersion: qe || "",
            isSubmitting: za,
            errorMessage: Ba,
            onBrandChange: (z) => c(g, z),
            onVersionChange: (z) => d(g, z),
            onFlash: Ha,
            buttonLabel: "Flash Engine via LAN",
            compact: !0
          }
        )
      }
    )
  ] });
}, vi = Qr({
  component: xi,
  styles: Pa,
  cardSize: 4,
  getStubConfig: (e, t) => {
    if (t && t.length > 0) {
      const a = t.find(
        (n) => n.includes("openhvac") || n.startsWith("sensor.openhvac_")
      );
      return a ? { entity: a } : { entity: t[0] };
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
  customElements.get("openhvac-card") || customElements.define("openhvac-card", vi);
} catch {
}
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", bi);
} catch {
}
window.customCards = window.customCards || [];
window.customCards.some((e) => e.type === "openhvac-card") || window.customCards.push({
  type: "openhvac-card",
  name: "LinkerLabs OpenHVAC Firmware Manager Card",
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
  Rn as HassErrorBoundary,
  vi as OpenHVACCard,
  bi as OpenHVACPanel,
  Xr as PortalContext,
  Vn as PortalProvider,
  zn as adoptStylesheet,
  Pn as createAdoptedStylesheet,
  Qr as createHassElement,
  Ln as usePortalContainer
};
