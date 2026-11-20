var A, Jt, ne, tt, Pe, er, Te, tr, ht, rt, rr, Ue = Symbol.for("pv"), De = {}, He = [], la = /^m(i|n|o|s|text|space)$/, Ie = Array.isArray, qe = He.slice, oe = Object.assign;
function de(e) {
  e && e.parentNode && e.remove();
}
function te(e, t, a) {
  var o, n, s, i = {}, l = arguments.length;
  for (s in t) s == "key" ? o = t[s] : s == "ref" && typeof e != "function" ? n = t[s] : i[s] = t[s];
  return l > 2 && (i.children = l > 3 ? qe.call(arguments, 2) : a), me(e, i, o, n, null);
}
function ca(e, t, a) {
  var o, n, s, i = oe({}, e.props), l = arguments.length;
  for (s in t) s == "key" ? o = t[s] : s == "ref" && typeof e.type != "function" ? n = t[s] : i[s] = t[s];
  return l > 2 && (i.children = l > 3 ? qe.call(arguments, 2) : a), me(e.type, i, o !== void 0 ? o : e.key, n !== void 0 ? n : e.ref, null);
}
function me(e, t, a, o, n) {
  var s = { type: e, props: t, key: a, ref: o, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: Ue, __v: n || ++Jt, __i: -1, __u: 0 };
  return !n && A.vnode && A.vnode(s), s;
}
function da() {
  return { current: null };
}
function H(e) {
  return e.children;
}
function X(e, t) {
  this.props = e, this.context = t, this.__g = 0;
}
function se(e, t) {
  if (t == null) return e.__ && se(e.__, e.__i + 1);
  for (var a; t < e.__k.length; t++) if ((a = e.__k[t]) && a.__e) return a.__e;
  return typeof e.type != "function" || e.props.__P ? null : se(e);
}
function ma(e) {
  var t, a = e.__v, o = a.__e, n = [], s = [], i = e.__P;
  i && ((t = oe({ constructor: Ue }, a)).__v = a.__v + 1, A.vnode && A.vnode(t), ft(i, t, a, e.__n, i.namespaceURI, 32 & a.__u ? [o] : null, n, o || se(a), 32 & a.__u, s), t.__v = a.__v, t.__.__k[t.__i] = t, lr(n, t, s), a.__ = a.__e = null, t.__e != o && ar(t));
}
function ar(e) {
  if ((e = e.__) && e.__c && !e.props.__P) return e.__e = null, e.__k.some(function(t) {
    return t && (e.__e = t.__e);
  }), ar(e);
}
function at(e) {
  (8 & e.__g || (e.__g |= 8, ne.push(e), Pe++)) && tt == A.debounceRendering || ((tt = A.debounceRendering) || queueMicrotask)(nr);
}
function nr() {
  try {
    for (var e, t = 1; ne.length; ) ne.length > t && ne.sort(er), e = ne.shift(), t = ne.length, 8 & e.__g && ma(e);
  } finally {
    (Pe = ne.length) && (tt || queueMicrotask)(nr);
  }
}
function or(e, t, a, o, n, s, i, l, c, d, m) {
  var p, f, u, b, v, _, k = o.__k || He, g = t.length;
  for (c = ua(a, t, k, c, g), p = 0; p < g; p++) (u = a.__k[p]) != null && (f = ~u.__i && k[u.__i] || De, u.__i = p, _ = ft(e, u, f, n, s, i, l, c, d, m), b = u.__e, (f.ref != u.ref || 8 & f.__u) && (f.ref && bt(f.ref, null, u, f), u.ref && m.push(u.ref, u.__c || b, u)), v = v || b, 4 & u.__u ? (c = sr(u, c, e, !f.__v), f.__e && (f.__e = null)) : typeof u.type == "function" && _ !== void 0 ? c = _ : b && (c = b.nextSibling), u.__u &= -21);
  return a.__e = v, c;
}
function ua(e, t, a, o, n) {
  var s, i, l, c, d, m, p, f, u, b = a.length, v = b, _ = 0, k = 0, g = e.__k = Array(n);
  for (s = 0; s < n; s++) (i = t[s]) != null && typeof i != "boolean" && typeof i != "function" ? (typeof i != "object" || i.constructor === String ? i = g[s] = me(null, i) : Ie(i) ? i = g[s] = me(H, { children: i }) : i.constructor === Ue && i.__b ? i = g[s] = me(i.type, i.props, i.key, i.ref, i.__v) : g[s] = i, c = s + _, i.__ = e, i.__b = e.__b + 1, l = null, ~(d = i.__i = pa(i, a, c, v)) && (v--, (l = a[d]) && (l.__u |= 2)), l && l.__v ? (i.__u |= 16, d == c - 1 ? _-- : d == c + 1 ? _++ : d != c && (d > c ? _-- : _++, k = 1)) : (~d || (n > b ? _-- : n < b && _++), typeof i.type != "function" && (i.__u |= 4))) : g[s] = null;
  if (k) {
    for (m = [], p = [], s = 0; s < n; s++) if ((i = g[s]) && 16 & i.__u) {
      for (_ = 0, f = m.length; _ < f; ) m[u = _ + f >> 1] < i.__i ? _ = u + 1 : f = u;
      m[_] = i.__i, p[s] = _ + 1;
    }
    for (_ = m.length; s--; ) p[s] && (p[s] == _ ? _-- : g[s].__u |= 4);
  }
  if (v) for (s = 0; s < b; s++) !(l = a[s]) || 2 & l.__u || (l.__e == o && (o = se(l)), gt(l, l));
  return o;
}
function sr(e, t, a, o) {
  var n, s, i, l;
  if (typeof e.type == "function") {
    if (e.props.__P) return t;
    if (n = e.__k) for (s = 0; s < n.length; s++) n[s] && (n[s].__ = e, t = sr(n[s], t, a, !1));
    return t;
  }
  for (t && !t.parentNode && (t = se(e)) && !t.parentNode && (t = null), i = e.__e, l = t; l && l.nodeType == 8; ) l = l.nextSibling;
  for (i != l && (!o && a.moveBefore && i.parentNode ? a.moveBefore(i, t) : a.insertBefore(i, t || null)), t = i; (t = t && t.nextSibling) && t.nodeType == 8 && !t.data.startsWith("$s"); ) ;
  return t;
}
function ue(e, t) {
  return t = t || [], e != null && typeof e != "boolean" && (Ie(e) ? e.some(function(a) {
    ue(a, t);
  }) : t.push(e)), t;
}
function pa(e, t, a, o) {
  var n, s = e.key, i = e.type, l = t[a], c = l && !(2 & l.__u);
  if (l === null && s == null || c && s == l.key && i == l.type) return a;
  if (o > (c ? 1 : 0)) {
    for (n = a - 1; n >= 0; n--) if ((l = t[n]) && !(2 & l.__u) && s == l.key && i == l.type) return n;
    for (n = a + 1; n < t.length; n++) if ((l = t[n]) && !(2 & l.__u) && s == l.key && i == l.type) return n;
  }
  return -1;
}
function Ft(e, t, a) {
  a == null && (a = ""), t[0] == "-" ? e.setProperty(t, a) : e[t] = a;
}
function Le(e, t, a, o, n) {
  var s, i;
  if (t == "style") if (typeof a == "string") e.style.cssText = a;
  else {
    if (typeof o == "string" && (e.style.cssText = o = ""), o) for (t in o) a && t in a || Ft(e.style, t);
    if (a) for (t in a) o && a[t] == o[t] || Ft(e.style, t, a[t]);
  }
  else if (t[0] == "o" && t[1] == "n") typeof a != "function" && (a = null), typeof o != "function" && (o = null), (e.__e || (e.__e = {}))[t] = a, a && o || (i = rt[t] || (rt[t] = ha(t)), (e.__a || (e.__a = {}))[t] = ht, s = t != (t = t.replace(tr, "$1")), (t = t.slice(2))[0] < "a" && (t = t.toLowerCase()), a ? e.addEventListener(t, i, s) : e.removeEventListener(t, i, s));
  else {
    if (n == "http://www.w3.org/2000/svg") t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
    else if (t != "width" && t != "height" && t != "href" && t != "list" && t != "form" && t != "tabIndex" && t != "download" && t != "rowSpan" && t != "colSpan" && t != "role" && t != "popover" && t in e) try {
      return void (e[t] = a ?? "");
    } catch {
    }
    if (typeof a == "function") return;
    a == null || a === !1 && t[4] != "-" ? e.removeAttribute(t) : e.setAttribute(t, t == "popover" && a == 1 ? "" : a);
  }
}
function ha(e) {
  return function(t) {
    var a = this.__e;
    if (a) {
      if (a = a[e], t[Te] == null) t[Te] = ht++;
      else if (t[Te] < this.__a[e]) return;
      return a(A.event ? A.event(t) : t);
    }
  };
}
function ft(e, t, a, o, n, s, i, l, c, d) {
  var m, p, f, u, b, v, _, k, g, h, S, C, y, F, P, U, $, M, L = t.type;
  if (t.constructor !== Ue) return null;
  128 & a.__u && (c = 32 & a.__u, m = a.__c.__z) && (t.__u |= c, p = s = [], m.nodeType == 8 ? l = ze(m, s) : s.push(m), l = s[0] || l), (m = A.__b) && m(t);
  e: if (typeof L == "function") {
    f = i.length;
    try {
      if (k = t.props, g = (m = L.prototype) && m.render, h = (m = L.contextType) && o[m.__c], S = m ? h ? h.props.value : m.__ : o, (u = a.__c) ? (t.__c = u, 2 & u.__g && (u.__g |= 1)) : (g ? t.__c = u = new L(k, S) : (t.__c = u = new X(k, S), u.constructor = L, u.render = ba), h && h.sub(u), u.state || (u.state = {}), u.__n = o, u.__g |= 8, u.__h = [], u.__k = []), g && (u.__s || (u.__s = u.state), L.getDerivedStateFromProps && (u.__s == u.state && (u.__s = oe({}, u.__s)), oe(u.__s, L.getDerivedStateFromProps(k, u.__s)))), b = u.props, v = u.state, u.__v = t, a.__c) {
        if (k !== b && g && !L.getDerivedStateFromProps && u.componentWillReceiveProps && u.componentWillReceiveProps(k, S), t.__v == a.__v && !(8 & u.__g) || !(4 & u.__g) && u.shouldComponentUpdate && u.shouldComponentUpdate(k, u.__s, S) === !1) {
          t.__v != a.__v && (u.props = k, u.state = u.__s, u.__g &= -9), t.__e = a.__e, t.__k = a.__k, t.__k.some(function(T) {
            T && (T.__ = t);
          }), He.push.apply(u.__h, u.__k), u.__k = [], u.__h.length && i.push(u), l = se(a);
          break e;
        }
        u.componentWillUpdate && u.componentWillUpdate(k, u.__s, S), g && u.componentDidUpdate && u.__h.push(function() {
          u.componentDidUpdate(b, v, _);
        });
      } else g && !L.getDerivedStateFromProps && u.componentWillMount && u.componentWillMount(), g && u.componentDidMount && u.__h.push(u.componentDidMount);
      u.context = S, u.props = k, u.__P = e, u.__g &= -5, C = A.__r, y = g ? 25 : 0;
      do
        u.__g &= -9, C && C(t), m = u.render(u.props, u.state = u.__s, u.context);
      while (8 & u.__g && ++y < 25);
      g && (He.push.apply(u.__h, u.__k), u.__k = []), u.state = u.__s, u.getChildContext && (o = oe({}, o, u.getChildContext())), g && a.__c && u.getSnapshotBeforeUpdate && (_ = u.getSnapshotBeforeUpdate(b, v)), F = m && m.type === H && m.key == null ? m.props.children : m, k.__P && (m = l, n = (e = k.__P).namespaceURI, c = s = null, a.props && a.props.__P != e && (a.__k.some(function(T) {
        T && gt(T, T);
      }), a.__k = null), l = a.__k ? se(a, 0) : null), l = or(e, Ie(F) ? F : [F], t, a, o, n, s, i, l, c, d), k.__P && (t.__e = null, l = m), t.__u &= -161, p && p.some(de), u.__h.length && i.push(u), 1 & u.__g && (u.__g &= -4);
    } catch (T) {
      if (i.length = f, t.__v = null, c || s) if (T && T.then) {
        if (t.__u |= 128 | c, s) {
          for (~($ = s.indexOf(l || void 0)) || ($ = s.length); (M = s[$ - 1]) && M.nodeType == 8; ) $--;
          for (; $ < s.length; $++) if (M = s[$]) if (s[$] = null, P) {
            if (M == U) break;
          } else {
            if (M.nodeType != 8) break;
            M.data.startsWith("$s") && (U = ze(P = M));
          }
        }
        if (!P) {
          for (; l && l.nodeType == 8 && l.nextSibling; ) l = l.nextSibling;
          P = l;
        }
        (m = ze(P = t.__c.__z || (t.__c.__z = P))) ? (t.__e = P, l = m) : t.__e = l, l = l && l.nextSibling;
      } else s && s.some(de);
      else t.__e = a.__e;
      t.__k || (t.__k = a.__k || []), T && T.then || ir(t), A.__e(T, t, a);
    }
  } else l = t.__e = fa(a.__e, t, a, o, n, s, i, c, d, e);
  return (m = A.diffed) && m(t), l;
}
function ze(e, t) {
  if (e && e.nodeType == 8 && e.data.startsWith("$s")) for (var a = 1; e = e.nextSibling; ) {
    if (e.nodeType == 8) {
      if (e.data.startsWith("$s")) a++;
      else if (e.data.startsWith("/$s") && !--a) return e;
    }
    t && t.push(e);
  }
}
function ir(e) {
  e && (e.__c && (e.__c.__g |= 4), e.__k && e.__k.some(ir));
}
function lr(e, t, a) {
  for (var o = 0; o < a.length; ) bt(a[o++], a[o++], a[o++]);
  A.__c && A.__c(t, e), e.some(function(n) {
    try {
      e = n.__h, n.__h = [], e.some(function(s) {
        s.call(n);
      });
    } catch (s) {
      A.__e(s, n.__v);
    }
  });
}
function fa(e, t, a, o, n, s, i, l, c, d) {
  var m, p, f, u, b, v, _, k, g = a.props || De, h = t.props, S = t.type;
  if (S == "svg" ? n = "http://www.w3.org/2000/svg" : S == "math" ? n = "http://www.w3.org/1998/Math/MathML" : n || (n = "http://www.w3.org/1999/xhtml"), s) {
    for (m = 0; m < s.length; m++) if ((b = s[m]) && (S ? b.localName == S : b.nodeType == 3)) {
      e = b, s[m] = null;
      break;
    }
  }
  if (!e) {
    if (k = d.ownerDocument || document, !S) return k.createTextNode(h);
    e = k.createElementNS(n, S, h.is ? h : d), l && (A.__m && A.__m(t, s), l = !1), s = null;
  }
  if (S) {
    if (d = S == "template" && e.content || e, s = S == "textarea" && h.defaultValue != null ? null : s && qe.call(d.childNodes), !l && s) for (g = {}, m = 0; m < e.attributes.length; m++) g[(b = e.attributes[m]).name] = b.value;
    for (m in g) b = g[m], m == "dangerouslySetInnerHTML" ? f = b : m == "children" || m in h || m == "value" && "defaultValue" in h || m == "checked" && "defaultChecked" in h || Le(e, m, null, b, n);
    for (m in h) b = h[m], m == "children" ? u = b : m == "dangerouslySetInnerHTML" ? p = b : m == "value" ? v = b : m == "checked" ? _ = b : l && typeof b != "function" || g[m] === b || Le(e, m, b, g[m], n);
    p ? (l || f && (p.__html == f.__html || p.__html == e.innerHTML) || (e.innerHTML = p.__html), t.__k = []) : (f && (e.textContent = ""), (S == "foreignObject" || n == "http://www.w3.org/1998/Math/MathML" && la.test(S)) && (n = "http://www.w3.org/1999/xhtml"), or(d, Ie(u) ? u : [u], t, a, o, n, s, i, s ? s[0] : a.__k && se(a, 0), l, c), s && s.some(de)), l && S != "textarea" || (m = "value", S == "progress" && v == null ? e.removeAttribute(m) : v == null || v === e[m] && (S != "progress" || v) || Le(e, m, v, g[m], n), m = "checked", _ != null && _ != e[m] && Le(e, m, _, g[m], n));
  } else g === h || l && e.data == h || (e.data = h);
  return e;
}
function bt(e, t, a, o) {
  try {
    typeof e == "function" ? t ? t.__x = e(t) || 1 : o && (o = o.__c || o.__e) && (t = o.__x) && (o.__x = null, typeof t == "function" ? t() : e(null)) : e.current = t;
  } catch (n) {
    A.__e(n, a);
  }
}
function gt(e, t, a) {
  var o, n, s, i;
  if (A.unmount && A.unmount(e), !(o = e.ref) || o.current && o.current != e.__e || bt(o, null, t, e), o = e.__c) {
    if (o.componentWillUnmount) try {
      o.componentWillUnmount();
    } catch (l) {
      A.__e(l, t);
    }
    o.__P = o.__n = null;
  }
  if (o = e.__k) for (i = 0; i < o.length; i++) o[i] && gt(o[i], t, typeof e.type != "function" || a && !e.props.__P);
  !a && (o = e.__c) && (o = o.__z) && (n = ze(o, s = [])) && (o == e.__e && s.some(de), de(n), de(o)), a || de(e.__e), e.__e = e.__c = e.__ = null;
}
function ba(e, t, a) {
  return this.constructor(e, a);
}
function _t(e, t) {
  var a, o, n, s;
  A.__ && A.__(e, t), t.nodeType == 9 && (t = t.documentElement), o = (a = e && 32 & e.__u) ? null : t.__k, t.__k = me(H, { children: [e] }), n = [], s = [], ft(t, t.__k, o || De, De, t.namespaceURI, o ? null : t.firstChild ? qe.call(t.childNodes) : null, n, o ? o.__e : t.firstChild, a, s), lr(n, t.__k, s), t.__k.props.children = null;
}
function ga(e, t) {
  e && typeof e == "object" && (e.__u |= 32), _t(e, t);
}
function We(e) {
  function t(a) {
    var o, n;
    return this.getChildContext || (o = /* @__PURE__ */ new Set(), (n = {})[t.__c] = this, this.getChildContext = function() {
      return n;
    }, this.shouldComponentUpdate = function(s) {
      this.props.value != s.value && o.forEach(function(i) {
        i.__g |= 4, at(i);
      });
    }, this.sub = function(s) {
      o.add(s);
      var i = s.componentWillUnmount;
      s.componentWillUnmount = function() {
        o.delete(s), i && i.call(s);
      };
    }), a.children;
  }
  return t.__c = "__cC" + rr++, t.__ = e, t.Provider = (t.Consumer = function(a, o) {
    return a.children(o);
  }).contextType = t, t;
}
function _a(e) {
  return e.children;
}
function xa(e, t) {
  return me(_a, { __P: t, children: e });
}
A = { __e: function(e, t, a, o) {
  for (var n, s, i; t = t.__; ) if ((n = t.__c) && !(1 & n.__g)) {
    n.__g |= 4;
    try {
      if ((i = (s = n.constructor) && s.getDerivedStateFromError) && n.setState(s.getDerivedStateFromError(e)), n.componentDidCatch && (n.componentDidCatch(e, o || {}), i = 1), i && 8 & n.__g) return void (n.__g |= 2);
    } catch (l) {
      e = l;
    }
  }
  throw Pe = 0, e;
} }, Jt = 0, X.prototype.setState = function(e, t) {
  var a = this.__s;
  a && a != this.state || (a = this.__s = oe({}, this.state)), typeof e == "function" && (e = e(oe({}, a), this.props)), e && (oe(a, e), this.__v && (t && this.__k.push(t), at(this)));
}, X.prototype.forceUpdate = function(e) {
  this.__v && (this.__g |= 4, e && this.__h.push(e), at(this));
}, X.prototype.render = H, ne = [], Pe = 0, er = function(e, t) {
  return e.__v.__b - t.__v.__b;
}, Te = Symbol(), tr = /(PointerCapture)$|Capture$/i, ht = 0, rt = {}, rr = 0;
var va = Symbol.for("pv"), ya = 0;
function r(e, t, a, o, n, s) {
  t || (t = {});
  var i, l, c = t;
  if ("ref" in c && typeof e != "function") for (l in c = {}, t) l == "ref" ? i = t[l] : c[l] = t[l];
  var d = { type: e, props: c, key: a, ref: i, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: va, __v: --ya, __i: -1, __u: 0 };
  return A.vnode && A.vnode(d), d;
}
var ie, j, Je, Tt, nt = Object.is, be = 0, cr = [], ot = [], O = A, zt = O.__b, Rt = O.__r, Pt = O.diffed, Dt = O.__c, Ht = O.unmount, Vt = O.__;
function _e(e, t) {
  O.__h && O.__h(j, e, be || t), be = 0;
  var a = j.__H || (j.__H = { __: [], __h: [] });
  return e >= a.__.length && a.__.push({}), a.__[e];
}
function I(e) {
  return be = 1, xt(pr, e);
}
function xt(e, t, a) {
  var o = _e(ie++, 2);
  if (o.t = e, !o.__c && (o.__ = [a ? a(t) : pr(void 0, t), function(s) {
    var i = (o.__N || o.__)[0], l = o.t(i, s);
    nt(i, l) || (o.__N = [l, o.__[1]], o.__c.setState({}));
  }], o.__c = j, !j.__f)) {
    j.__f = !0;
    var n = j.shouldComponentUpdate;
    j.shouldComponentUpdate = function(s, i, l) {
      var c = this.__H;
      if (!c) return !0;
      var d = !1, m = this.props != s;
      if (c.__.some(function(f) {
        f.__N && (d = !0, nt(f.__[0], f.__N[0]) || (m = !0));
      }), n) {
        var p = n.call(this, s, i, l);
        return d ? p || m : p;
      }
      return !d || m;
    };
  }
  return o.__;
}
function G(e, t) {
  var a = _e(ie++, 3);
  !O.__s && yt(a.__H, t) && (a.__P = !0, a.__ = e, a.u = t, j.__H.__h.push(a));
}
function ke(e, t) {
  var a = _e(ie++, 4);
  !O.__s && yt(a.__H, t) && (a.__P = !1, a.__ = e, a.u = t, j.__h.push(a));
}
function xe(e) {
  return be = 5, le(function() {
    return { current: e };
  }, []);
}
function dr(e, t, a) {
  be = 6, ke(function() {
    if (typeof e == "function") {
      var o = e(t());
      return function() {
        e(null), typeof o == "function" && o();
      };
    }
    if (e) return e.current = t(), function() {
      return e.current = null;
    };
  }, a == null ? a : a.concat(e));
}
function le(e, t) {
  var a = _e(ie++, 7);
  return yt(a.__H, t) && (a.__ = e(), a.__H = t), a.__;
}
function vt(e, t) {
  return be = 8, le(function() {
    return e;
  }, t);
}
function re(e) {
  var t = j.context[e.__c], a = _e(ie++, 9);
  return a.c = e, t ? (a.__ == null && (a.__ = !0, t.sub(j)), t.props.value) : e.__;
}
function mr(e, t) {
  O.useDebugValue && O.useDebugValue(t ? t(e) : e);
}
function ur() {
  var e = _e(ie++, 11);
  if (!e.__) {
    for (var t = j.__v; !t.__m && t.__; ) t = t.__;
    var a = t.__m || (t.__m = [0, 0]);
    e.__ = "P" + a[0] + "-" + a[1]++;
  }
  return e.__;
}
function wa() {
  var e;
  do {
    for (; e = ot.shift(); ) try {
      ye(e);
    } catch (a) {
      O.__e(a, { __: (e = e.__P) && e.__v });
    }
    for (; e = cr.shift(); ) {
      var t = e.__H;
      if (e.__P && t) try {
        t.__h.some(ye), t.__h.some(st), t.__h = [];
      } catch (a) {
        t.__h = [], O.__e(a, e.__v);
      }
    }
  } while (ot.length);
}
O.__b = function(e) {
  j = null, zt && zt(e);
}, O.__ = function(e, t) {
  e && t.__k && t.__k.__m && (e.__m = t.__k.__m), Vt && Vt(e, t);
}, O.__r = function(e) {
  Rt && Rt(e), ie = 0;
  var t = (j = e.__c).__H;
  t && (Je == j ? j.__h = [] : (t.__h.some(ye), t.__h.some(st), ie = 0), t.__h = [], t.__.some(function(a) {
    a.__N && (a.__ = a.__N), a.u = a.__N = void 0;
  })), Je = j;
}, O.diffed = function(e) {
  Pt && Pt(e);
  var t = e.__c;
  t && t.__H && (t.__H.__h.length && Et(cr.push(t)), t.__H.__.some(function(a) {
    a.u && (a.__H = a.u);
  })), Je = j = null;
}, O.__c = function(e, t) {
  t.some(function(a) {
    try {
      a.__h.some(ye), a.__h = a.__h.filter(function(o) {
        return !o.__ || st(o);
      });
    } catch (o) {
      a.__h = [function() {
        throw o;
      }];
    }
  }), Dt && Dt(e, t);
}, O.unmount = function(e) {
  Ht && Ht(e);
  var t, a, o = e.__c;
  o && o.__H && (o.__H.__.some(function(n) {
    try {
      if (n.__P && n.__c) {
        if (a === void 0) {
          for (a = e.__; a && (!a.__c || !a.__c.__P); ) a = a.__;
          a = a && a.__c;
        }
        n.__P = a, Et(ot.push(n));
      } else ye(n);
    } catch (s) {
      t = s;
    }
  }), o.__H = void 0, t && O.__e(t, o.__v));
};
var Bt = typeof requestAnimationFrame == "function";
function ka(e) {
  var t, a = function() {
    clearTimeout(o), Bt && cancelAnimationFrame(t), setTimeout(e);
  }, o = setTimeout(a, 35);
  Bt && (t = requestAnimationFrame(a));
}
function Et(e) {
  e != 1 && Tt == O.requestAnimationFrame || ((Tt = O.requestAnimationFrame) || ka)(wa);
}
function ye(e) {
  var t = j, a = e.__c;
  typeof a == "function" && (e.__c = void 0, a()), j = t;
}
function st(e) {
  var t = j;
  e.__c = e.__(), j = t;
}
function yt(e, t) {
  return !e || e.length != t.length || t.some(function(a, o) {
    return !nt(a, e[o]);
  });
}
function pr(e, t) {
  return typeof t == "function" ? t(e) : t;
}
var Ot = function(e, t, a) {
  return e == null ? null : ue(ue(e).map(t.bind(a)));
}, Na = { map: Ot, forEach: Ot, count: function(e) {
  return e ? ue(e).length : 0;
}, only: function(e) {
  var t = ue(e);
  if (t.length != 1) throw "Children.only";
  return t[0];
}, toArray: ue }, Ve = Object.assign;
function it(e, t) {
  for (var a in e) if (a != "__source" && e[a] !== t[a]) return !0;
  for (var o in t) if (o != "__source" && !(o in e)) return !0;
  return !1;
}
var Ca = /^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;
function Sa() {
  function e(t, a) {
    this.props = t, this.context = a;
  }
  return (e.prototype = new X()).isPureReactComponent = !0, e.prototype.shouldComponentUpdate = function(t, a) {
    return it(this.props, t) || it(this.state, a);
  }, e;
}
var $a = /* @__PURE__ */ Sa(), Aa = Symbol.for("react.forward_ref");
function K(e) {
  function t(a) {
    var o = Ve({}, a);
    return delete o.ref, e(o, a.ref || null);
  }
  return t.$$typeof = Aa, t.render = e, t.prototype.isReactComponent = !0, t.displayName = "ForwardRef(" + (e.displayName || e.name) + ")", t;
}
function hr(e) {
  e();
}
function fr(e) {
  return e;
}
function br() {
  return [!1, hr];
}
var gr = ke;
function Ma(e) {
  var t = xe(e);
  return t.current = e, function() {
    return t.current.apply(void 0, arguments);
  };
}
function La(e, t) {
  function a(n) {
    var s = this.props.ref;
    return s != n.ref && s && (typeof s == "function" ? s(null) : s.current = null), t ? !t(this.props, n) || s != n.ref : it(this.props, n);
  }
  function o(n) {
    return this.shouldComponentUpdate = a, te(e, n);
  }
  return o.displayName = "Memo(" + (e.displayName || e.name) + ")", o.prototype.isReactComponent = !0, o.type = e, o;
}
function _r(e, t) {
  var a = xa(e, t);
  return a.containerInfo = t, a;
}
var fe, Re, jt, xr = Symbol.for("react.element"), Fa = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, Ta = /[A-Z0-9]/g, za = typeof document < "u", vr = /* @__PURE__ */ wr(function(e, t, a) {
  var o = A.__s || Re ? (a || t)() : t(), n = I({ t: { __: o, u: t } }), s = n[0].t, i = n[1];
  return ke(function() {
    s.__ = o, s.u = t, et(s) && i({ t: s });
  }, [e, o, t]), G(function() {
    return et(s) && i({ t: s }), e(function() {
      et(s) && i({ t: s });
    });
  }, [e]), o;
});
function et(e) {
  try {
    return !Object.is(e.__, e.u());
  } catch {
    return !0;
  }
}
var Ra = function(e) {
  return /fil|che|rad/.test(e);
};
function yr(e, t, a) {
  return t.__k == null && (t.textContent = ""), _t(e, t), typeof a == "function" && a(), e ? e.__c : null;
}
function Pa(e, t, a) {
  return ga(e, t), typeof a == "function" && a(), e ? e.__c : null;
}
X.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
  Object.defineProperty(X.prototype, e, { configurable: !0, get: function() {
    return this["UNSAFE_" + e];
  }, set: function(t) {
    Object.defineProperty(this, e, { configurable: !0, writable: !0, value: t });
  } });
});
var Ut = A.event;
A.event = function(e) {
  return Ut && (e = Ut(e)), e.persist = function() {
  }, e.isPropagationStopped = function() {
    return this.cancelBubble;
  }, e.isDefaultPrevented = function() {
    return this.defaultPrevented;
  }, e.nativeEvent = e;
};
var Da = { configurable: !0, get: function() {
  return this.class;
} }, It = A.vnode;
function wr(e) {
  if (!jt) {
    jt = !0;
    var t = A.__r;
    A.__r = function(o) {
      t && t(o), 32 & o.__u && (Re = o), fe = o.__c;
    };
    var a = A.diffed;
    A.diffed = function(o) {
      a && a(o), fe = null, Re == o && (Re = null);
    };
  }
  return e;
}
A.vnode = function(e) {
  if (typeof e.type == "string") (function(o) {
    var n = o.props, s = o.type, i = {}, l = s.indexOf("-") == -1;
    for (var c in n) {
      var d = n[c];
      if (!(c == "value" && "defaultValue" in n && d == null || za && c == "children" && s == "noscript" || c == "class" || c == "className")) {
        if (c == "style" && d && d.constructor == Object) {
          var m = void 0;
          for (var p in d) typeof d[p] != "number" || Ca.test(p) || (m || (m = d = Ve({}, d)), d[p] += "px");
        } else if (c == "defaultValue" && "value" in n && n.value == null) c = "value";
        else if (c == "download" && d === !0) d = "";
        else if (c == "translate" && d === "no") d = !1;
        else if (c[0] == "o" && c[1] == "n") {
          var f = c.toLowerCase();
          f == "ondoubleclick" ? c = "ondblclick" : f != "onchange" || s != "input" && s != "textarea" || Ra(n.type) ? f == "onfocus" ? c = "onfocusin" : f == "onblur" && (c = "onfocusout") : f = c = "oninput", f == "oninput" && i[c = f] && (c = "oninputCapture");
        } else l && Fa.test(c) ? c = c.replace(Ta, "-$&").toLowerCase() : d === null && (d = void 0);
        i[c] = d;
      }
    }
    if (s == "select") {
      var u = i.defaultValue != null ? i.defaultValue : i.multiple && Array.isArray(i.value) ? i.value : null;
      u != null && (i.value = ue(n.children).forEach(function(b) {
        b.props.selected = i.multiple ? u.indexOf(b.props.value) != -1 : u == b.props.value;
      }));
    }
    n.class && !n.className ? (i.class = n.class, Object.defineProperty(i, "className", Da)) : n.className && (i.class = i.className = n.className), o.props = i;
  })(e);
  else if (typeof e.type == "function" && ("ref" in e.props && "prototype" in e.type && e.type.prototype.render && (e.ref = e.props.ref, delete e.props.ref), e.type.defaultProps)) {
    var t = Ve({}, e.props);
    for (var a in e.type.defaultProps) t[a] === void 0 && (t[a] = e.type.defaultProps[a]);
    e.props = t;
  }
  e.ref && !("ref" in e.props) && Object.defineProperty(e.props, "ref", { value: e.ref, configurable: !0, writable: !0 }), e.$$typeof = xr, It && It(e);
};
var kr = /* @__PURE__ */ wr(function(e) {
  if (e.then) {
    if (e.status == "fulfilled") return e.value;
    throw e.status == "rejected" ? e.reason : (e.status || (e.status = "pending", e.then(function(o) {
      e.status = "fulfilled", e.value = o;
    }, function(o) {
      e.status = "rejected", e.reason = o;
    })), e);
  }
  var t = e.__c, a = fe.__n[t];
  return a ? (fe[t] || (fe[t] = !0, a.sub(fe)), a.props.value) : e.__;
}), Ha = { ReactCurrentDispatcher: { current: { readContext: kr, useCallback: vt, useContext: re, useDebugValue: mr, useDeferredValue: fr, useEffect: G, useId: ur, useImperativeHandle: dr, useInsertionEffect: gr, useLayoutEffect: ke, useMemo: le, useReducer: xt, useRef: xe, useState: I, useSyncExternalStore: vr, useTransition: br } } }, Va = Symbol.for("pv");
function Nr(e, t, a) {
  if (e) {
    var o = e.__c && e.__c.__H;
    o && (o.__.forEach(function(n) {
      n.__P != null && (typeof n.__c == "function" && n.__c(), n.__c = n.__H = void 0);
    }), o.__h = e.__c.__h = []), typeof e.type == "string" && (e.__u |= 8), (e = Ve({ constructor: Va }, e)).__c != null && (e.__c.__P == a && (e.__c.__P = t), e.__c.__g |= 4, e.__c = e.ref = null), e.__k = e.__k && e.__k.map(function(n) {
      return Nr(n, t, a);
    });
  }
  return e;
}
function Cr(e, t, a) {
  return e && a && (e.__v = null, e.__k = e.__k && e.__k.map(function(o) {
    return Cr(o, t, a);
  }), e.__c && e.__c.__P == t && (e.__e && a.appendChild(e.__e), e.__c.__g |= 4, e.__c.__P = a)), e;
}
function Ba() {
  function e() {
    this.__u = 0, this.i = null, this.__b = null;
  }
  return (function() {
    var t = A.__e;
    A.__e = function(o, n, s, i) {
      if (o && o.then) {
        for (var l, c = n; c = c.__; ) if ((l = c.__c) && l.__c) return s && !s.__c && (n.__c.__H = void 0), l.__c(o, n);
      }
      t(o, n, s, i);
    };
    var a = A.unmount;
    A.unmount = function(o) {
      var n = o.__c;
      n && n.__R && n.__R(), a && a(o);
    };
  })(), (e.prototype = new X()).__c = function(t, a) {
    var o = this, n = a.__c;
    this.i == null && (this.i = []), this.i.push(n);
    var s = !1, i = function() {
      !s && o.__P && (s = !0, n.__R = null, c());
    };
    n.__R = i;
    var l = n.__P;
    n.__P = null;
    var c = function() {
      if (!--o.__u) {
        if (o.state.__a) {
          var d = o.state.__a;
          o.__v.__k[0] = Cr(d, d.__c.__P, d.__c.__O);
        }
        var m;
        for (o.setState({ __a: o.__b = null }); m = o.i.pop(); ) m.__P = l, m.forceUpdate();
      }
    };
    this.__u++ || 32 & a.__u || this.setState({ __a: this.__b = this.__v.__k[0] }), t.then(i, i);
  }, e.prototype.componentWillUnmount = function() {
    this.i = [], this.state.__a && (this.__v.__k[0] = this.state.__a);
  }, e.prototype.render = function(t, a) {
    if (this.__b) {
      if (this.__v.__k) {
        var o = document.createElement("div"), n = this.__v.__k[0].__c;
        this.__v.__k[0] = Nr(this.__b, o, n.__O = n.__P);
      }
      this.__b = null;
    }
    return [te(H, null, a.__a ? null : t.children), a.__a && te(H, null, t.fallback)];
  }, e;
}
var Ea = /* @__PURE__ */ Ba();
function Oa(e) {
  var t, a, o, n = null;
  function s(i) {
    if (t || (t = e()).then(function(l) {
      l && (n = l.default || l), o = !0;
    }, function(l) {
      a = l, o = !0;
    }), a) throw a;
    if (!o) throw t;
    return n ? te(n, i) : null;
  }
  return s.displayName = "Lazy", s;
}
function ja(e) {
  return te.bind(null, e);
}
function Be(e) {
  return !!e && e.$$typeof === xr;
}
function Ua(e) {
  return Be(e) && e.type == H;
}
function Ia(e) {
  return !!e && typeof e.displayName == "string" && e.displayName.indexOf("Memo(") == 0;
}
function qa(e) {
  return Be(e) ? ca.apply(null, arguments) : e;
}
function Sr(e) {
  return !!e.__k && (_t(null, e), !0);
}
function Wa(e) {
  return e && (e.__v && e.__v.__e || e.nodeType == 1 && e) || null;
}
var Ka = function(e, t) {
  var a, o = A.debounceRendering;
  A.debounceRendering = function(s) {
    a = s;
  };
  try {
    var n = e(t);
    return a && a(), n;
  } finally {
    A.debounceRendering = o;
  }
};
function Ga(e, t) {
  return e(t);
}
var W = { useState: I, useId: ur, useReducer: xt, useEffect: G, useLayoutEffect: ke, useInsertionEffect: gr, useTransition: br, useDeferredValue: fr, useSyncExternalStore: vr, useEffectEvent: Ma, startTransition: hr, useRef: xe, useImperativeHandle: dr, useMemo: le, useCallback: vt, useContext: re, use: kr, useDebugValue: mr, version: "19.0.0", Children: Na, render: yr, hydrate: Pa, unmountComponentAtNode: Sr, createPortal: _r, createElement: te, createContext: We, createFactory: ja, cloneElement: qa, createRef: da, Fragment: H, isValidElement: Be, isElement: Be, isFragment: Ua, isMemo: Ia, findDOMNode: Wa, Component: X, PureComponent: $a, memo: La, forwardRef: K, flushSync: Ka, unstable_batchedUpdates: Ga, StrictMode: H, Suspense: Ea, lazy: Oa, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: Ha };
function Za(e) {
  return {
    // eslint-disable-next-line
    render: function(t) {
      yr(t, e);
    },
    // eslint-disable-next-line
    unmount: function() {
      Sr(e);
    }
  };
}
const $r = We(null);
function Qa() {
  return re($r) ?? void 0;
}
const Ya = ({ container: e, children: t }) => /* @__PURE__ */ r($r.Provider, { value: e, children: t });
class Xa extends X {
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
function Ja(e) {
  const t = new CSSStyleSheet();
  try {
    t.replaceSync(e);
  } catch (a) {
    console.warn("[HassBridge] Failed to construct CSSStyleSheet synchronously:", a);
  }
  return t;
}
function en(e, t, a) {
  if ("adoptedStyleSheets" in e && Array.isArray(e.adoptedStyleSheets))
    e.adoptedStyleSheets = [...e.adoptedStyleSheets, t];
  else {
    const o = document.createElement("style");
    o.textContent = a, e.appendChild(o);
  }
}
function Ar(e) {
  const { component: t, styles: a, onHassChange: o, cardSize: n = 4, getStubConfig: s } = e, i = Ja(a);
  class l extends HTMLElement {
    constructor() {
      super(), this._shadowRoot = this.attachShadow({ mode: "open" }), en(this._shadowRoot, i, a), this._appContainer = document.createElement("div"), this._appContainer.className = "ha-react-app-root w-full min-h-full dark", this._portalContainer = document.createElement("div"), this._portalContainer.className = "ha-react-portal-root dark", this._shadowRoot.appendChild(this._appContainer), this._shadowRoot.appendChild(this._portalContainer);
    }
    // --- Home Assistant Card Lifecycle ---
    setConfig(d) {
      this._config = d, this._render();
    }
    getCardSize() {
      return typeof n == "function" && this._config ? n(this._config) : typeof n == "number" ? n : 4;
    }
    static getStubConfig(d, m) {
      return s ? s(d, m) : {};
    }
    // --- Home Assistant Panel & Card State Sync ---
    set hass(d) {
      this._hass = d, this._syncTheme(), o ? o(d) : this._render();
    }
    set narrow(d) {
      this._narrow = d, this._render();
    }
    set panel(d) {
      this._panel = d, this._render();
    }
    // --- Web Component Mount / Unmount ---
    connectedCallback() {
      this._root || (this._root = Za(this._appContainer)), this._syncTheme(), this._render();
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
        /* @__PURE__ */ r(Xa, { name: m, children: /* @__PURE__ */ r(Ya, { container: this._portalContainer, children: /* @__PURE__ */ r(t, { ...d }) }) })
      );
    }
  }
  return l;
}
const qt = (e) => {
  let t;
  const a = /* @__PURE__ */ new Set(), o = (d, m) => {
    const p = typeof d == "function" ? d(t) : d;
    if (!Object.is(p, t)) {
      const f = t;
      t = m ?? (typeof p != "object" || p === null) ? p : Object.assign({}, t, p), a.forEach((u) => u(t, f));
    }
  }, n = () => t, l = { setState: o, getState: n, getInitialState: () => c, subscribe: (d) => (a.add(d), () => a.delete(d)) }, c = t = e(o, n, l);
  return l;
}, tn = ((e) => e ? qt(e) : qt), rn = (e) => e;
function an(e, t = rn) {
  const a = W.useSyncExternalStore(
    e.subscribe,
    W.useCallback(() => t(e.getState()), [e, t]),
    () => t(e.getInitialState())
  );
  return W.useDebugValue(a), a;
}
const Wt = (e) => {
  const t = tn(e), a = (o) => an(t, o);
  return Object.assign(a, t), a;
}, nn = ((e) => e ? Wt(e) : Wt);
async function q(e, t) {
  if (!e?.connection) return null;
  try {
    return await e.connection.sendMessagePromise(t);
  } catch (a) {
    return a?.code === "unknown_command" ? console.debug(`WebSocket RPC endpoint [${t.type}] not registered on backend.`) : console.error(`WebSocket RPC failed [${t.type}]:`, a), null;
  }
}
const he = /* @__PURE__ */ new Map(), on = (e, t) => ({
  fleetNodes: [],
  unmanagedCandidates: [],
  fleetSummary: null,
  isLoading: !0,
  isRefreshing: !1,
  telemetryTimestamps: {},
  isFetchingTelemetry: {},
  isTogglingVerboseDebug: {},
  subscribeFleet: async () => {
    const { hass: a, fetchFleet: o } = t();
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
                const i = s.data, l = i?.managed_nodes || s.managed_nodes || [], c = i?.unmanaged_candidates || s.unmanaged_candidates || [], d = i?.summary || null;
                e((m) => {
                  const p = { ...m.selectedBrands }, f = { ...m.selectedVersions };
                  for (const u of l)
                    p[u.node_id] || (p[u.node_id] = u.brand), f[u.node_id] || (f[u.node_id] = u.latest_version || u.installed_version);
                  return {
                    fleetNodes: l,
                    unmanagedCandidates: c,
                    fleetSummary: d,
                    isLoading: !1,
                    selectedBrands: p,
                    selectedVersions: f
                  };
                });
                break;
              }
              case "ota_progress": {
                const { node_id: i, entry_id: l, in_progress: c, progress: d, status: m, state: p } = s.data, f = c === !1 || p === "completed" || p === "failed";
                e((u) => ({
                  fleetNodes: u.fleetNodes.map((b) => b.node_id === i || l && b.entry_id === l || b.clean_mac && i && i.includes(b.clean_mac) ? {
                    ...b,
                    ota_in_progress: !f && !!c,
                    ota_state: p || b.ota_state,
                    ota_progress: d,
                    status_message: m
                  } : b)
                }));
                break;
              }
              case "action_progress": {
                const { node_id: i, entry_id: l, in_progress: c, progress: d, status: m, state: p } = s.data, f = c === !1 || p === "completed" || p === "failed";
                e((u) => ({
                  fleetNodes: u.fleetNodes.map((b) => b.node_id === i || l && b.entry_id === l || b.clean_mac && i && i.includes(b.clean_mac) ? {
                    ...b,
                    action_in_progress: !f && !!c,
                    action_state: p || b.action_state,
                    action_progress: typeof d == "number" ? d : b.action_progress,
                    status_message: m
                  } : b)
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
    } catch (n) {
      return n?.code === "unknown_command" ? (console.debug("LinkerLabs fleet subscription endpoint not registered; backend integration not yet active."), e({ isLoading: !1 }), () => {
      }) : (console.warn("WebSocket subscription fallback to polling:", n), await o(), () => {
      });
    }
  },
  fetchFleet: async (a = !1) => {
    const { hass: o } = t();
    if (!o) return;
    a || e({ isLoading: !0 });
    const n = await q(o, {
      type: "linkerlabs/fleet/get_devices"
    });
    if (n) {
      const s = n.managed_nodes || [], i = n.unmanaged_candidates || [], l = n.summary || null;
      e((c) => {
        const d = { ...c.selectedBrands }, m = { ...c.selectedVersions };
        for (const p of s)
          d[p.node_id] || (d[p.node_id] = p.brand), m[p.node_id] || (m[p.node_id] = p.latest_version || p.installed_version);
        return {
          fleetNodes: s,
          unmanagedCandidates: i,
          fleetSummary: l,
          isLoading: !1,
          selectedBrands: d,
          selectedVersions: m
        };
      });
    } else
      e({ isLoading: !1 });
  },
  refreshFleet: async () => {
    const { hass: a, fetchFleet: o } = t();
    if (a) {
      e({ isRefreshing: !0 });
      try {
        await q(a, { type: "linkerlabs/fleet/refresh" }), await q(a, { type: "linkerlabs/fleet/probe_node" }), await o(!0);
      } catch (n) {
        console.error("Fleet refresh failed:", n);
      } finally {
        e({ isRefreshing: !1 });
      }
    }
  },
  probeNode: async (a) => {
    const { hass: o, fetchFleet: n } = t();
    if (!o) return;
    const s = {
      type: "linkerlabs/fleet/probe_node"
    };
    a && (s.entry_id = a), await q(o, s), await n(!0);
  },
  restartNode: async (a) => {
    const { hass: o } = t();
    return o ? (await q(o, {
      type: "linkerlabs/fleet/restart_node",
      entry_id: a
    }))?.success ?? !1 : !1;
  },
  adoptCandidate: async (a) => {
    const { hass: o, unmanagedCandidates: n, fetchFleet: s } = t(), i = n.find(
      (c) => c.entry_id === a || c.mac === a
    );
    if (!i || !o) return !1;
    const l = await q(o, {
      type: "linkerlabs/fleet/adopt_node",
      candidate_id: i.entry_id,
      entry_id: i.entry_id,
      mac: i.mac,
      host: i.host
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  requestDiagnostics: async (a, o) => {
    const { minIntervalMs: n = 0, timeout: s = 4 } = o || {}, i = t(), l = i.fleetNodes.find(
      (u) => u.entry_id === a || u.node_id === a
    ), c = l?.node_id || a, d = l?.entry_id || a, m = i.telemetryTimestamps[d] || i.telemetryTimestamps[c] || 0;
    if (n > 0 && Date.now() - m < n && l?.advanced_telemetry && Object.keys(l.advanced_telemetry).length > 0)
      return l.advanced_telemetry;
    const p = he.get(d) || he.get(c);
    if (p)
      return p;
    e((u) => ({
      isFetchingTelemetry: {
        ...u.isFetchingTelemetry,
        [d]: !0,
        [c]: !0
      }
    }));
    const f = (async () => {
      try {
        const { hass: u } = t(), b = new Promise((k, g) => {
          setTimeout(() => g(new Error("Telemetry request timeout")), (s + 2) * 1e3);
        }), v = q(u, {
          type: "linkerlabs/node/request_diagnostics",
          entry_id: d,
          timeout: s
        }), _ = await Promise.race([v, b]);
        if (_?.diagnostics) {
          const k = Date.now();
          return e((g) => ({
            telemetryTimestamps: {
              ...g.telemetryTimestamps,
              [d]: k,
              [c]: k
            },
            fleetNodes: g.fleetNodes.map(
              (h) => h.entry_id === d || h.node_id === c ? { ...h, advanced_telemetry: _.diagnostics } : h
            )
          })), _.diagnostics;
        }
        return null;
      } catch {
        return null;
      } finally {
        he.delete(d), he.delete(c), e((u) => ({
          isFetchingTelemetry: {
            ...u.isFetchingTelemetry,
            [d]: !1,
            [c]: !1
          }
        }));
      }
    })();
    return he.set(d, f), he.set(c, f), f;
  },
  setVerboseDebug: async (a, o) => {
    const { hass: n, fleetNodes: s } = t(), i = s.find(
      (d) => d.entry_id === a || d.node_id === a
    ), l = i?.node_id || a, c = i?.entry_id || a;
    e((d) => ({
      isTogglingVerboseDebug: {
        ...d.isTogglingVerboseDebug,
        [c]: !0,
        [l]: !0
      },
      fleetNodes: d.fleetNodes.map(
        (m) => m.entry_id === c || m.node_id === l ? { ...m, is_verbose_debug: o } : m
      )
    }));
    try {
      const d = await q(n, {
        type: "linkerlabs/node/set_verbose_debug",
        entry_id: c,
        enabled: o
      });
      return d && d.success !== void 0 ? (e((m) => ({
        fleetNodes: m.fleetNodes.map(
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
  focusNode: async (a) => {
    const { hass: o } = t();
    if (o)
      try {
        await q(o, {
          type: "linkerlabs/fleet/focus_node",
          node_id: a
        });
      } catch {
      }
  },
  saveNodeMetadata: async (a, o) => {
    const { hass: n } = t();
    return (await q(n, {
      type: "linkerlabs/node/save_metadata",
      entry_id: a,
      ...o
    }))?.success ? (e((i) => ({
      fleetNodes: i.fleetNodes.map(
        (l) => l.entry_id === a || l.node_id === a ? { ...l, ...o } : l
      )
    })), !0) : !1;
  }
}), sn = (e, t) => ({
  selectedBrands: {},
  selectedVersions: {},
  submitting: {},
  errors: {},
  changelogCache: {},
  setSelectedBrand: (a, o) => {
    e((n) => {
      const i = { selectedBrands: { ...n.selectedBrands, [a]: o } }, l = n.fleetNodes.find(
        (c) => c.node_id === a || c.clean_mac === a || c.entry_id === a
      );
      if (l) {
        const c = o.toLowerCase(), d = l.brand_available_versions?.[c], m = d && d.length > 0 ? d : c === l.brand.toLowerCase() ? l.available_versions : [];
        m.length > 0 && (i.selectedVersions = {
          ...n.selectedVersions,
          [a]: m[0]
        });
      }
      return i;
    });
  },
  setSelectedVersion: (a, o) => {
    e((n) => ({
      selectedVersions: { ...n.selectedVersions, [a]: o }
    }));
  },
  flashNode: async (a) => {
    const { hass: o, selectedBrands: n, selectedVersions: s, fetchFleet: i } = t();
    if (!o?.connection) return;
    const l = n[a.node_id] || a.brand, c = s[a.node_id] || a.latest_version;
    e((d) => ({
      submitting: {
        ...d.submitting,
        [a.node_id]: !0,
        [a.entry_id]: !0
      },
      errors: { ...d.errors, [a.node_id]: "" }
    }));
    try {
      await o.connection.sendMessagePromise({
        type: "linkerlabs/fleet/flash_node",
        entry_id: a.entry_id,
        target_brand: l,
        target_version: c
      }), await i(!0);
    } catch (d) {
      const m = d instanceof Error ? d.message : String(d);
      e((p) => ({
        errors: { ...p.errors, [a.node_id]: m }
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
  flashEntity: async (a, o, n) => {
    const { hass: s } = t();
    if (s) {
      e((i) => ({
        submitting: { ...i.submitting, [a]: !0 },
        errors: { ...i.errors, [a]: "" }
      }));
      try {
        await s.callService("linkerlabs", "flash_firmware", {
          entity_id: a,
          target_brand: o,
          target_version: n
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
    const { hass: o, fleetNodes: n, fetchFleet: s } = t(), i = n.find(
      (c) => c.node_id === a || c.entry_id === a
    );
    if (!i || !o) return !1;
    const l = await q(o, {
      type: "linkerlabs/fleet/rollback_node",
      entry_id: i.entry_id,
      node_id: i.node_id
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  dismissRollbackAlert: async (a) => {
    const { hass: o, fleetNodes: n, fetchFleet: s } = t(), i = n.find(
      (c) => c.node_id === a || c.entry_id === a
    );
    if (!i || !o) return !1;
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
    const l = await q(o, {
      type: "linkerlabs/fleet/dismiss_rollback_alert",
      entry_id: i.entry_id,
      node_id: i.node_id
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  cancelFlash: async (a) => {
    const { hass: o, fleetNodes: n, fetchFleet: s } = t(), i = n.find(
      (c) => c.node_id === a || c.entry_id === a
    );
    if (!i || !o) return !1;
    const l = await q(o, {
      type: "linkerlabs/fleet/cancel_flash",
      entry_id: i.entry_id,
      node_id: i.node_id
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  batchFlash: async (a, o, n) => {
    const { hass: s, fleetNodes: i, fetchFleet: l } = t();
    if (!s) return;
    const c = n ? i.filter((m) => n.includes(m.node_id)) : i.filter((m) => m.is_online !== !1);
    if (c.length === 0) return;
    const d = c.map((m) => m.node_id);
    e((m) => {
      const p = { ...m.submitting };
      for (const f of c)
        p[f.node_id] = !0, p[f.entry_id] = !0;
      return { submitting: p };
    });
    try {
      await q(s, {
        type: "linkerlabs/fleet/batch_flash",
        node_ids: d,
        target_version: a,
        target_brand: o
      });
    } catch (m) {
      const p = m instanceof Error ? m.message : String(m);
      e((f) => {
        const u = { ...f.errors };
        for (const b of c)
          u[b.node_id] = p;
        return { errors: u };
      });
    } finally {
      e((m) => {
        const p = { ...m.submitting };
        for (const f of c)
          p[f.node_id] = !1, p[f.entry_id] = !1;
        return { submitting: p };
      });
    }
    await l(!0);
  },
  getReleaseNotes: async (a, o) => {
    const { hass: n, changelogCache: s } = t(), i = a || "latest", l = o ? `${o}/${i}` : i;
    if (s[l])
      return s[l];
    const c = await q(n, {
      type: "linkerlabs/fleet/get_release_notes",
      version: i,
      brand: o || void 0
    });
    return c && c.release_notes ? (e((d) => ({
      changelogCache: {
        ...d.changelogCache,
        [l]: c.release_notes
      }
    })), c.release_notes) : null;
  }
}), ln = (e, t) => ({
  subscribeTerminal: async (a, o, n, s) => {
    const { hass: i } = t();
    if (!i?.connection) return () => {
    };
    try {
      return await i.connection.subscribeMessage(
        (c) => {
          c?.type === "line" && c.line ? o(c.line) : c?.type === "history" && Array.isArray(c.history) ? n?.(c.history) : c?.type === "state" && c.state && s?.(c.state, c.detail);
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
  sendTerminalData: async (a, o) => (await q(t().hass, {
    type: "linkerlabs/terminal/send",
    entry_id: a,
    data: o
  }))?.success ?? !1
}), cn = (e, t) => ({
  expandedNodes: /* @__PURE__ */ new Set(),
  searchQuery: "",
  filterStatus: "all",
  activeModal: { type: null, node: null },
  mockAllUpdatesAvailable: !1,
  setSearchQuery: (a) => e({ searchQuery: a }),
  setFilterStatus: (a) => e({ filterStatus: a }),
  toggleMockAllUpdates: () => e((a) => ({ mockAllUpdatesAvailable: !a.mockAllUpdatesAvailable })),
  toggleAccordion: (a) => {
    const { expandedNodes: o, fleetNodes: n, probeNode: s } = t(), i = new Set(o);
    if (i.has(a))
      i.delete(a);
    else {
      i.add(a);
      const l = n.find((c) => c.node_id === a);
      l && l.is_online && s(l.entry_id);
    }
    e({ expandedNodes: i });
  },
  expandAll: () => {
    const { fleetNodes: a, focusNode: o } = t();
    e({ expandedNodes: new Set(a.map((n) => n.node_id)) }), o(null);
  },
  collapseAll: () => {
    const { focusNode: a } = t();
    e({ expandedNodes: /* @__PURE__ */ new Set() }), a(null);
  },
  setActiveModal: (a, o = null, n) => {
    e({ activeModal: { type: a, node: o ?? null, targetVersion: n } });
  }
}), w = nn((e, t, a) => ({
  hass: null,
  setHass: (o) => {
    e({ hass: o });
  },
  ...on(e, t),
  ...sn(e, t),
  ...ln(e, t),
  ...cn(e, t)
}));
function dn(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown") return "—";
  const t = typeof e == "number" ? e : parseInt(String(e), 10);
  if (isNaN(t)) return "—";
  const a = Math.floor(t / 3600), o = Math.floor(t % 3600 / 60);
  return a > 24 ? `${Math.floor(a / 24)}d ${a % 24}h` : `${a}h ${o}m`;
}
function wt(e, t) {
  if (!e || !t) return !1;
  const a = e.replace(/^v/, "").split("(")[0].trim(), o = t.replace(/^v/, "").split("(")[0].trim();
  return !a || !o || a === "unknown" || o === "unknown" || a.startsWith("202") ? !1 : a !== o;
}
function lt(e) {
  return {
    mitsubishi: "Mitsubishi Electric (CN105)",
    daikin: "Daikin (S21)",
    midea: "Midea / Carrier / Pioneer",
    panasonic: "Panasonic (CZ-TACG1)",
    hisense: "Hisense (UART)"
  }[e.toLowerCase()] || e.replace(/_/g, " ").replace(/\b\w/g, (a) => a.toUpperCase());
}
function mn(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { bars: 0, label: "Offline", raw: "—", color: "text-ha-muted" };
  const t = String(e), a = typeof e == "number" ? e : parseInt(t, 10);
  return isNaN(a) ? { bars: 0, label: "Offline", raw: "—", color: "text-ha-muted" } : a >= -60 ? { bars: 4, label: `${a} dBm (Excellent)`, raw: `${a} dBm`, color: "text-emerald-400" } : a >= -70 ? { bars: 3, label: `${a} dBm (Good)`, raw: `${a} dBm`, color: "text-emerald-400" } : a >= -80 ? { bars: 2, label: `${a} dBm (Fair)`, raw: `${a} dBm`, color: "text-amber-400" } : { bars: 1, label: `${a} dBm (Weak)`, raw: `${a} dBm`, color: "text-rose-400" };
}
function un(e, t) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { status: "normal", label: "Offline", volts: null, badgeClass: "text-ha-muted" };
  const a = typeof e == "number" ? e : parseFloat(String(e));
  return isNaN(a) ? { status: "normal", label: "Offline", volts: null, badgeClass: "text-ha-muted" } : t ? { status: "critical", label: "Fault", volts: a, badgeClass: "text-rose-400 font-bold" } : a >= 3.15 && a <= 3.45 ? { status: "normal", label: "OK", volts: a, badgeClass: "text-emerald-400 font-semibold" } : a >= 3 && a <= 3.6 ? { status: "warning", label: "Fault", volts: a, badgeClass: "text-rose-400 font-bold" } : a < 1 ? { status: "warning", label: "Bench", volts: a, badgeClass: "text-amber-400" } : { status: "critical", label: "Fault", volts: a, badgeClass: "text-rose-400 font-bold" };
}
function Mr(e, t, a = {}) {
  const { withRelative: o = !1, withDatePrefix: n = !1, fallback: s = null } = a;
  if (!e) return s || "N/A";
  try {
    const i = new Date(e);
    if (isNaN(i.getTime())) return s || e;
    const l = t?.locale, c = l?.time_zone || t?.config?.time_zone || void 0, d = l?.language || void 0, m = l?.time_format;
    let p, f;
    m === "12" ? p = !0 : m === "24" && (p = !1, f = "h23");
    const u = {
      timeZone: c,
      hour: m === "12" ? "numeric" : "2-digit",
      minute: "2-digit",
      second: "2-digit"
    };
    p !== void 0 && (u.hour12 = p), f !== void 0 && (u.hourCycle = f);
    const v = new Intl.DateTimeFormat(d, u).format(i), _ = Date.now() - i.getTime(), k = Math.max(0, Math.floor(_ / 1e3));
    let g = "";
    k < 60 ? g = "just now" : k < 3600 ? g = `${Math.floor(k / 60)}m ago` : k < 86400 ? g = `${Math.floor(k / 3600)}h ago` : g = `${Math.floor(k / 86400)}d ago`;
    let h = "";
    if (n) {
      const C = new Intl.DateTimeFormat(d, {
        timeZone: c,
        year: "numeric",
        month: "numeric",
        day: "numeric"
      }), y = C.format(i), F = C.format(/* @__PURE__ */ new Date());
      if (y === F)
        h = "Today at ";
      else {
        const P = new Date(Date.now() - 864e5), U = C.format(P);
        y === U ? h = "Yesterday at " : h = `${new Intl.DateTimeFormat(d, {
          timeZone: c,
          month: "short",
          day: "numeric"
        }).format(i)}, `;
      }
    }
    const S = `${h}${v}`;
    return o ? `${S} (${g})` : S;
  } catch {
    return s || e;
  }
}
function Lr(e, t) {
  const o = w((n) => n.hass);
  return le(() => {
    const n = e.is_online !== !1, s = e.advanced_telemetry || {}, i = Object.values(e.diagnostics || {}), l = (E) => {
      const Y = i.find(E);
      if (!Y) return null;
      const Z = o?.states?.[Y.entity_id], J = Z && Z.state !== "unavailable" && Z.state !== "unknown" ? Z.state : Y.state;
      return !J || J === "unavailable" || J === "unknown" ? null : J;
    }, c = s.supply_voltage != null ? Number(s.supply_voltage) : null, d = c == null, m = n && s.power_fault === !0, p = un(c, m), f = c != null ? `${c.toFixed(2)} V` : n ? "3.30 V" : "—", u = n && s.cable_disconnected === !0, b = n && s.polarity_reversed === !0, v = s.driver_lib ? `UART2 (${s.driver_lib})` : n ? "UART2 (CN105/S21)" : "Offline", _ = n && !u && !b, k = s.reset_reason || "Power On", g = s.boot_count != null ? String(s.boot_count) : "1", h = s.running_slot || e.active_slot || "ota_0", S = s.internal_temp_c != null ? `${Number(s.internal_temp_c).toFixed(1)} °C` : null, C = s.free_heap_kb != null ? Math.round(Number(s.free_heap_kb)) : null, y = s.min_heap_kb != null ? Math.round(Number(s.min_heap_kb)) : null, F = l((E) => E.entity_id.includes("outdoor_temperature")), P = l((E) => E.entity_id.includes("compressor_frequency")), U = F && !isNaN(parseFloat(F)) ? `${parseFloat(F).toFixed(1)}°C` : null, $ = P && !isNaN(parseFloat(P)) ? `${parseInt(P, 10)} Hz` : null, M = s.wifi_rssi == null && s.initial_rssi == null, L = s.wifi_rssi ?? s.initial_rssi ?? l((E) => E.entity_id.includes("wifi_signal") || E.entity_id.includes("wifi")), T = mn(L), ae = s.uptime_s != null ? s.uptime_s : l((E) => E.entity_id.includes("uptime")), x = dn(ae), B = [];
    return m && B.push("24VAC / 3V3 Rail Power Fault Detected"), u && B.push("HVAC Comm Cable Disconnected or Silent"), b && B.push("HVAC UART Bus Polarity Reversed"), {
      voltage: {
        raw: f,
        volts: p.volts,
        isFault: m,
        isFallback: d,
        health: p
      },
      bus: {
        cableDisconnected: u,
        polarityReversed: b,
        port: v,
        isHealthy: _
      },
      silicon: {
        resetReason: k,
        bootCount: g,
        activeSlot: h,
        dieTemp: S,
        freeHeapKb: C,
        minHeapKb: y
      },
      hvac: {
        outdoorTemp: U,
        compressorHz: $
      },
      network: {
        wifiSignal: T,
        uptime: x,
        host: e.host,
        port: e.ota_port,
        isWifiFallback: M
      },
      hasAlert: B.length > 0,
      alertMessages: B
    };
  }, [e, o]);
}
function kt(e, t) {
  const a = w((d) => d.mockAllUpdatesAvailable), o = typeof e == "object" && e !== null ? e.installed_version : e, n = typeof e == "object" && e !== null ? e.latest_version : t, s = wt(o, n), i = !!a;
  return {
    hasUpdate: i || s,
    isRealUpdate: s,
    isMocked: i,
    targetVersion: s ? n || "" : i ? "v0.2.0-preview" : n || ""
  };
}
function Kt(e, t, a) {
  if (a) return !0;
  const o = typeof e == "object" && e !== null ? e.installed_version : e, n = typeof e == "object" && e !== null ? e.latest_version : t;
  return wt(o, n);
}
function Fr(e) {
  var t, a, o = "";
  if (typeof e == "string" || typeof e == "number") o += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var n = e.length;
    for (t = 0; t < n; t++) e[t] && (a = Fr(e[t])) && (o && (o += " "), o += a);
  } else for (a in e) e[a] && (o && (o += " "), o += a);
  return o;
}
function Tr() {
  for (var e, t, a = 0, o = "", n = arguments.length; a < n; a++) (e = arguments[a]) && (t = Fr(e)) && (o && (o += " "), o += t);
  return o;
}
const Gt = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, Zt = Tr, zr = (e, t) => (a) => {
  var o;
  if (t?.variants == null) return Zt(e, a?.class, a?.className);
  const { variants: n, defaultVariants: s } = t, i = Object.keys(n).map((d) => {
    const m = a?.[d], p = s?.[d];
    if (m === null) return null;
    const f = Gt(m) || Gt(p);
    return n[d][f];
  }), l = a && Object.entries(a).reduce((d, m) => {
    let [p, f] = m;
    return f === void 0 || (d[p] = f), d;
  }, {}), c = t == null || (o = t.compoundVariants) === null || o === void 0 ? void 0 : o.reduce((d, m) => {
    let { class: p, className: f, ...u } = m;
    return Object.entries(u).every((b) => {
      let [v, _] = b;
      return Array.isArray(_) ? _.includes({
        ...s,
        ...l
      }[v]) : {
        ...s,
        ...l
      }[v] === _;
    }) ? [
      ...d,
      p,
      f
    ] : d;
  }, []);
  return Zt(e, i, c, a?.class, a?.className);
};
function R(...e) {
  return Tr(e);
}
const pn = zr(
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
function ge({ className: e, variant: t, ...a }) {
  return /* @__PURE__ */ r("div", { className: R(pn({ variant: t }), e), ...a });
}
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hn = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Rr = (...e) => e.filter((t, a, o) => !!t && t.trim() !== "" && o.indexOf(t) === a).join(" ").trim();
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var fn = {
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
const bn = K(
  ({
    color: e = "currentColor",
    size: t = 24,
    strokeWidth: a = 2,
    absoluteStrokeWidth: o,
    className: n = "",
    children: s,
    iconNode: i,
    ...l
  }, c) => te(
    "svg",
    {
      ref: c,
      ...fn,
      width: t,
      height: t,
      stroke: e,
      strokeWidth: o ? Number(a) * 24 / Number(t) : a,
      className: Rr("lucide", n),
      ...l
    },
    [
      ...i.map(([d, m]) => te(d, m)),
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
const z = (e, t) => {
  const a = K(
    ({ className: o, ...n }, s) => te(bn, {
      ref: s,
      iconNode: t,
      className: Rr(`lucide-${hn(e)}`, o),
      ...n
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
const gn = [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
], we = z("Activity", gn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _n = [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
], xn = z("ArrowDown", _n);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vn = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m4.9 4.9 14.2 14.2", key: "1m5liu" }]
], yn = z("Ban", vn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wn = [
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
], kn = z("Bug", wn);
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
], Cn = z("Cable", Nn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Sn = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], Ne = z("Check", Sn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $n = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], Nt = z("ChevronDown", $n);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const An = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]], Mn = z("ChevronUp", An);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ln = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
], Pr = z("CircleAlert", Ln);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fn = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m16 12-4-4-4 4", key: "177agl" }],
  ["path", { d: "M12 16V8", key: "1sbj14" }]
], Tn = z("CircleArrowUp", Fn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zn = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], ct = z("CircleCheck", zn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Rn = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]], Qt = z("Circle", Rn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pn = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
], Dn = z("Clock", Pn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Hn = [
  ["path", { d: "M12 13v8", key: "1l5pq0" }],
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }]
], Vn = z("CloudUpload", Hn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Bn = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], Dr = z("Copy", Bn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const En = [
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
], Ke = z("Cpu", En);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const On = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
], Ce = z("FileText", On);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jn = [
  ["line", { x1: "6", x2: "6", y1: "3", y2: "15", key: "17qcm7" }],
  ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["path", { d: "M18 9a9 9 0 0 1-9 9", key: "n2h4wq" }]
], Un = z("GitBranch", jn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const In = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
], qn = z("History", In);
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
], Ee = z("Layers", Wn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Kn = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]], pe = z("LoaderCircle", Kn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Gn = [
  ["path", { d: "M12 16h.01", key: "1drbdi" }],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  [
    "path",
    {
      d: "M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z",
      key: "1fd625"
    }
  ]
], dt = z("OctagonAlert", Gn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zn = [
  ["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", key: "1vaf9d" }],
  ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", key: "u1ii0m" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", key: "1j5fej" }],
  ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", key: "10b0cb" }]
], Qn = z("Radio", Zn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Yn = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], Hr = z("RefreshCw", Yn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xn = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], Vr = z("RotateCcw", Xn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jn = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
], eo = z("Search", Jn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const to = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
], ro = z("Send", to);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ao = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], Oe = z("ShieldCheck", ao);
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
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
], Ct = z("Sparkles", no);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const oo = [
  ["polyline", { points: "4 17 10 11 4 5", key: "akl6gq" }],
  ["line", { x1: "12", x2: "20", y1: "19", y2: "19", key: "q2wloq" }]
], mt = z("Terminal", oo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const so = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
], io = z("Trash2", so);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const lo = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
], Ge = z("TriangleAlert", lo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const co = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 5.17-2.69", key: "1dl1wf" }],
  ["path", { d: "M19 12.859a10 10 0 0 0-2.007-1.523", key: "4k23kn" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 4.177-2.643", key: "1grhjp" }],
  ["path", { d: "M22 8.82a15 15 0 0 0-11.288-3.764", key: "z3jwby" }],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
], mo = z("WifiOff", co);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const uo = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
], po = z("Wifi", uo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ho = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], Br = z("X", ho);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fo = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
], St = z("Zap", fo), bo = ({ isAuthentic: e = !0, className: t = "" }) => /* @__PURE__ */ r(
  "span",
  {
    className: `inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md text-[10px] sm:text-[11px] font-mono uppercase font-semibold tracking-wide border ${e ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" : "bg-rose-500/10 text-rose-400 border-rose-500/30"} ${t}`,
    title: e ? "Verified Authentic LinkerLabs Hardware" : "Unverified Hardware",
    children: [
      /* @__PURE__ */ r(Oe, { className: "h-3 sm:h-3.5 w-3 sm:w-3.5" }),
      /* @__PURE__ */ r("span", { className: "hidden sm:inline", children: e ? "Genuine Hardware" : "Unverified HW" }),
      /* @__PURE__ */ r("span", { className: "sm:hidden", children: e ? "Genuine" : "Unverified" })
    ]
  }
);
function Er(e, t = {}) {
  return t.explicitStatus ? t.explicitStatus : e ? t.hasError ? "error" : t.hasUpdate ? "update" : "online" : "offline";
}
const Or = ({
  isOnline: e,
  hasUpdate: t = !1,
  hasError: a = !1,
  status: o,
  className: n = ""
}) => {
  const s = Er(e, {
    hasError: a,
    hasUpdate: t,
    explicitStatus: o
  });
  return /* @__PURE__ */ r("div", { className: `relative flex items-center justify-center shrink-0 ${n}`, children: [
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
}, go = ({
  isOnline: e,
  hasUpdate: t = !1,
  hasError: a = !1,
  status: o,
  showLabel: n = !0,
  className: s = ""
}) => {
  const i = Er(e, {
    hasError: a,
    hasUpdate: t,
    explicitStatus: o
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
          Or,
          {
            status: i,
            isOnline: e,
            hasUpdate: t,
            hasError: a
          }
        ),
        n && /* @__PURE__ */ r("span", { className: "font-sans text-[11px] font-medium", children: l.label })
      ]
    }
  );
}, _o = ({ brand: e, className: t = "" }) => /* @__PURE__ */ r(ge, { variant: "brand", className: t, children: e.toUpperCase() }), xo = ({ version: e, hasUpdate: t = !1, className: a = "" }) => {
  const o = e || "1.0.0", s = (o.includes("/") ? o.split("/").pop() : o).replace(/^v/, "");
  return /* @__PURE__ */ r(
    ge,
    {
      variant: t ? "version" : "outline",
      className: `${t ? "border-amber-500/40 text-amber-300 font-semibold" : "border-ha-border text-ha-text"} ${a}`,
      children: [
        t && /* @__PURE__ */ r(Ct, { className: "h-2.5 w-2.5 mr-1 text-amber-400" }),
        "v",
        s,
        t && " (Update)"
      ]
    }
  );
}, vo = ({ scope: e = "brand", className: t = "" }) => {
  const a = e === "brand";
  return /* @__PURE__ */ r(
    "span",
    {
      className: `inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium font-mono uppercase tracking-wide border ${a ? "bg-violet-500/10 text-violet-300 border-violet-500/30" : "bg-sky-500/10 text-sky-300 border-sky-500/30"} ${t}`,
      children: a ? "Brand Patch" : "Fleet Core"
    }
  );
}, yo = ({ stage: e = "pre", className: t = "" }) => {
  const a = (e || "pre").toLowerCase();
  return /* @__PURE__ */ r(
    "span",
    {
      className: `inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono uppercase font-semibold border bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30 ${t}`,
      children: a
    }
  );
}, wo = ({ slot: e, className: t = "" }) => /* @__PURE__ */ r(ge, { variant: "slot", className: t, children: [
  /* @__PURE__ */ r(Ee, { className: "h-2.5 w-2.5 mr-1" }),
  e
] }), ko = ({ progress: e, className: t = "" }) => /* @__PURE__ */ r(
  ge,
  {
    variant: "flashing",
    className: `flex items-center gap-1.5 animate-pulse ${t}`,
    children: /* @__PURE__ */ r("span", { children: [
      "Flashing ",
      Math.round(e),
      "%"
    ] })
  }
), No = ({ rev: e, className: t = "" }) => /* @__PURE__ */ r(
  "span",
  {
    className: `text-[11px] font-mono px-2 py-0.5 rounded bg-ha-card-subtle text-ha-text border border-ha-border ${t}`,
    children: e
  }
), Fe = ({
  id: e,
  label: t,
  count: a,
  active: o,
  onClick: n
}) => /* @__PURE__ */ r(
  "button",
  {
    onClick: () => n(e),
    className: `px-3 py-1.5 text-sm rounded-lg font-medium transition-colors flex items-center gap-2 shrink-0 select-none ${o ? "bg-sky-500 text-white shadow-sm" : "bg-ha-bg text-ha-muted hover:text-ha-text border border-ha-border"}`,
    children: [
      /* @__PURE__ */ r("span", { children: t }),
      /* @__PURE__ */ r(
        "span",
        {
          className: `text-xs px-2 py-0.5 rounded-full ${o ? "bg-white/20 text-white font-semibold" : "bg-ha-card-subtle text-ha-text"}`,
          children: a
        }
      )
    ]
  }
), Se = K(
  ({ className: e, variant: t = "default", padding: a = "default", ...o }, n) => {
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
        ref: n,
        className: R(
          "rounded-xl border transition-all font-sans",
          s[t],
          i[a],
          e
        ),
        ...o
      }
    );
  }
);
Se.displayName = "OpenCard";
const Co = ({
  icon: e,
  title: t,
  subtitle: a,
  actions: o,
  className: n,
  onClick: s
}) => /* @__PURE__ */ r(
  "div",
  {
    onClick: s,
    className: R(
      "flex items-center justify-between gap-3 select-none",
      s && "cursor-pointer hover:opacity-90 transition-opacity",
      n
    ),
    children: [
      /* @__PURE__ */ r("div", { className: "flex items-center gap-3 min-w-0 flex-1", children: [
        e && /* @__PURE__ */ r("div", { className: "shrink-0", children: e }),
        /* @__PURE__ */ r("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ r("div", { className: "text-sm sm:text-base font-semibold text-ha-text tracking-tight truncate", children: t }),
          a && /* @__PURE__ */ r("div", { className: "text-[11px] sm:text-xs text-ha-muted mt-0.5 truncate", children: a })
        ] })
      ] }),
      o && /* @__PURE__ */ r("div", { className: "flex items-center gap-2 shrink-0", children: o })
    ]
  }
), ut = ({
  icon: e,
  title: t,
  badge: a,
  actions: o,
  className: n
}) => /* @__PURE__ */ r(
  "div",
  {
    className: R(
      "flex items-center justify-between gap-2 mb-2.5 select-none",
      n
    ),
    children: [
      /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5 text-xs font-bold text-ha-muted uppercase tracking-wider", children: [
        e,
        /* @__PURE__ */ r("span", { children: t }),
        a
      ] }),
      o && /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: o })
    ]
  }
), ce = ({
  icon: e,
  label: t,
  value: a,
  badge: o,
  subValue: n,
  className: s,
  variant: i = "default"
}) => /* @__PURE__ */ r(
  "div",
  {
    className: R(
      "rounded-xl border p-3 flex flex-col justify-between text-sm transition-colors shadow-xs",
      i === "default" ? "bg-ha-card border-white/[0.06] hover:border-white/[0.12]" : "bg-ha-card-subtle/50 border-white/[0.04] hover:border-white/[0.08]",
      s
    ),
    children: [
      /* @__PURE__ */ r("div", { className: "text-ha-muted text-xs font-medium flex items-center justify-between gap-1 mb-1", children: [
        /* @__PURE__ */ r("span", { className: "flex items-center gap-1.5 truncate", children: [
          e,
          /* @__PURE__ */ r("span", { className: "truncate", children: t })
        ] }),
        o
      ] }),
      /* @__PURE__ */ r("div", { className: "text-ha-text font-semibold text-sm truncate", children: a }),
      n && /* @__PURE__ */ r("div", { className: "text-[11px] text-ha-muted font-mono truncate mt-0.5", children: n })
    ]
  }
), jr = ({
  variant: e = "warning",
  icon: t,
  title: a,
  description: o,
  actions: n,
  className: s
}) => /* @__PURE__ */ r(
  "div",
  {
    className: R(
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
          o && /* @__PURE__ */ r("div", { className: "text-xs opacity-90 mt-0.5", children: o })
        ] })
      ] }),
      n && /* @__PURE__ */ r("div", { className: "shrink-0 flex items-center gap-2 self-start sm:self-center", children: n })
    ]
  }
), Ur = ({
  source: e = "telemetry",
  tooltip: t,
  className: a
}) => e === "telemetry" || e === "config" ? null : e === "entity" ? /* @__PURE__ */ r(
  "span",
  {
    className: R(
      "inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-sans font-medium uppercase tracking-wider bg-amber-500/10 text-amber-300 border border-amber-500/25 shrink-0 select-none cursor-help",
      a
    ),
    title: t || "Fallback: Sourced from Home Assistant periodic entity (not live RPC telemetry)",
    children: "HA Entity"
  }
) : e === "cached" ? /* @__PURE__ */ r(
  "span",
  {
    className: R(
      "inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-sans font-medium uppercase tracking-wider bg-ha-card-subtle text-ha-muted border border-ha-border shrink-0 select-none cursor-help",
      a
    ),
    title: t || "Cached: Sourced from previous telemetry snapshot",
    children: "Cached"
  }
) : null, D = ({
  label: e,
  value: t,
  status: a = "normal",
  source: o = "telemetry",
  sourceTooltip: n,
  title: s,
  className: i
}) => {
  const l = {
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
      className: R(
        "flex items-center justify-between gap-2 text-[11px] leading-relaxed py-0.5 px-1 rounded hover:bg-white/[0.02] transition-colors",
        i
      ),
      title: s,
      children: [
        /* @__PURE__ */ r("span", { className: "text-ha-muted shrink-0 select-none", children: e }),
        /* @__PURE__ */ r("div", { className: "flex items-center justify-end gap-1.5 max-w-[70%]", children: [
          /* @__PURE__ */ r(
            "div",
            {
              className: R(
                "font-mono text-right truncate",
                l[a]
              ),
              children: t
            }
          ),
          /* @__PURE__ */ r(Ur, { source: o, tooltip: n })
        ] })
      ]
    }
  );
}, Ir = ({
  isOnline: e,
  lastSeen: t,
  lastSeenFormatted: a,
  showBanner: o = !0,
  bannerMessage: n = "Device is offline — Hardware actions, telemetry, and differential flashing are paused.",
  className: s,
  children: i,
  ...l
}) => {
  const c = w((m) => m.hass), d = le(() => !t && !a ? null : Mr(t, c, {
    withRelative: !0,
    withDatePrefix: !0,
    fallback: a
  }), [t, a, c]);
  return /* @__PURE__ */ r("div", { className: R("relative space-y-3", s), ...l, children: [
    !e && o && /* @__PURE__ */ r("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-lg bg-ha-card-subtle/90 border border-ha-border text-xs text-ha-muted select-none animate-in fade-in-50 duration-150", children: [
      /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ r(mo, { className: "h-4 w-4 text-amber-400 shrink-0" }),
        /* @__PURE__ */ r("span", { className: "font-sans leading-relaxed", children: n })
      ] }),
      d && /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5 text-ha-muted shrink-0 font-mono text-[11px] bg-ha-card px-2.5 py-1 rounded-md border border-ha-border/70 self-start sm:self-auto", children: [
        /* @__PURE__ */ r(Dn, { className: "h-3 w-3 text-amber-400 shrink-0" }),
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
        className: R("transition-all duration-200", !e && "cursor-not-allowed"),
        children: i
      }
    )
  ] });
}, $t = We({}), So = ({ open: e, onOpenChange: t, children: a }) => /* @__PURE__ */ r($t.Provider, { value: { open: e, onOpenChange: t }, children: a }), qr = K(({ className: e, ...t }, a) => {
  const { onOpenChange: o } = re($t);
  return /* @__PURE__ */ r(
    "div",
    {
      ref: a,
      onClick: () => o?.(!1),
      className: R(
        "fixed inset-0 z-50 bg-black/80 backdrop-blur-xs transition-opacity animate-in fade-in duration-150",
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
}, Wr = K(({ className: e, children: t, size: a = "md", overlayClassName: o, ...n }, s) => {
  const { open: i, onOpenChange: l } = re($t), c = Qa();
  if (G(() => {
    if (!i) return;
    const m = (p) => {
      p.key === "Escape" && l?.(!1);
    };
    return window.addEventListener("keydown", m), () => window.removeEventListener("keydown", m);
  }, [i, l]), !i) return null;
  const d = /* @__PURE__ */ r(
    "div",
    {
      className: R(
        "fixed inset-0 z-50 overflow-y-auto overscroll-contain p-2 sm:p-4 md:p-6 flex min-h-full items-center justify-center",
        o
      ),
      children: [
        /* @__PURE__ */ r(qr, {}),
        /* @__PURE__ */ r(
          "div",
          {
            ref: s,
            role: "dialog",
            "aria-modal": "true",
            className: R(
              "relative z-50 flex flex-col w-full my-auto min-h-0",
              // Responsive max height preventing off-screen overflow on mobile
              "max-h-[calc(100vh-1.5rem)] max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100vh-3rem)] sm:max-h-[calc(100dvh-3rem)]",
              // Size tiers
              $o[a],
              // Theme styling
              "border border-ha-border bg-ha-card text-ha-text shadow-2xl rounded-2xl sm:rounded-xl",
              // Internal spacing
              "p-4 sm:p-6 gap-3 sm:gap-4",
              // Entrance animation
              "animate-in zoom-in-95 fade-in duration-150",
              e
            ),
            ...n,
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
                    /* @__PURE__ */ r(Br, { className: "h-4 w-4" }),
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
  return c ? _r(d, c) : d;
});
Wr.displayName = "DialogContent";
const Kr = ({
  className: e,
  ...t
}) => /* @__PURE__ */ r(
  "div",
  {
    className: R(
      "flex-1 min-h-0 overflow-y-auto overscroll-contain pr-1 -mr-1",
      e
    ),
    ...t
  }
);
Kr.displayName = "DialogBody";
const Gr = ({
  className: e,
  ...t
}) => /* @__PURE__ */ r(
  "div",
  {
    className: R(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      e
    ),
    ...t
  }
);
Gr.displayName = "DialogHeader";
const Zr = ({
  className: e,
  ...t
}) => /* @__PURE__ */ r(
  "div",
  {
    className: R(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      e
    ),
    ...t
  }
);
Zr.displayName = "DialogFooter";
const Qr = K(({ className: e, ...t }, a) => /* @__PURE__ */ r(
  "h2",
  {
    ref: a,
    className: R(
      "text-lg font-semibold leading-none tracking-tight text-foreground",
      e
    ),
    ...t
  }
));
Qr.displayName = "DialogTitle";
const Yr = K(({ className: e, ...t }, a) => /* @__PURE__ */ r(
  "p",
  {
    ref: a,
    className: R("text-sm text-muted-foreground", e),
    ...t
  }
));
Yr.displayName = "DialogDescription";
const At = ({
  open: e,
  onOpenChange: t,
  size: a = "md",
  title: o,
  subtitle: n,
  icon: s,
  iconClassName: i,
  badge: l,
  headerActions: c,
  footer: d,
  children: m,
  className: p,
  bodyClassName: f
}) => /* @__PURE__ */ r(So, { open: e, onOpenChange: t, children: /* @__PURE__ */ r(Wr, { size: a, className: R("overflow-hidden", p), children: [
  (o || s || n || c) && /* @__PURE__ */ r(Gr, { className: "border-b border-ha-border pb-3 sm:pb-4 text-left", children: /* @__PURE__ */ r("div", { className: "flex flex-wrap items-start justify-between gap-3 pr-8", children: [
    /* @__PURE__ */ r("div", { className: "flex items-start gap-2.5 sm:gap-3 min-w-0", children: [
      s && /* @__PURE__ */ r(
        "div",
        {
          className: R(
            "h-9 w-9 sm:h-10 sm:w-10 rounded-xl shrink-0 flex items-center justify-center border border-ha-border bg-ha-card-subtle text-ha-primary",
            i
          ),
          children: s
        }
      ),
      /* @__PURE__ */ r("div", { className: "min-w-0 space-y-0.5", children: [
        o && /* @__PURE__ */ r(Qr, { className: "text-sm sm:text-base font-semibold text-ha-text flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ r("span", { children: o }),
          l
        ] }),
        n && /* @__PURE__ */ r(Yr, { className: "text-xs text-ha-muted leading-relaxed line-clamp-2 sm:line-clamp-none", children: n })
      ] })
    ] }),
    c && /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5 shrink-0 self-center", children: c })
  ] }) }),
  m && /* @__PURE__ */ r(Kr, { className: R("py-1", f), children: m }),
  d && /* @__PURE__ */ r(Zr, { className: "pt-2 sm:pt-3 border-t border-ha-border", children: d })
] }) }), Ao = ({
  node: e
}) => {
  const t = Lr(e), { voltage: a, bus: o, silicon: n, network: s, hasAlert: i, alertMessages: l } = t, { hasUpdate: c, targetVersion: d } = kt(e), m = e.installed_version ? e.installed_version.startsWith("v") ? e.installed_version : `v${e.installed_version}` : "v1.0.0", p = lt(e.brand), f = W.useMemo(() => e.available_brand_descriptors?.find(
    (_) => _.key.toLowerCase() === e.brand?.toLowerCase()
  ), [e.available_brand_descriptors, e.brand]), u = {
    mitsubishi: "MitsubishiCN105 (UART2)",
    daikin: "DaikinS21 (UART2)",
    midea: "MideaUART (UART2)",
    panasonic: "PanasonicCZ (UART2)",
    hisense: "HisenseUART (UART2)"
  }, b = e.advanced_telemetry?.driver_lib || e.advanced_telemetry?.driver || e.advanced_telemetry?.recipe || u[e.brand?.toLowerCase() || ""] || (f?.port ? `${f.port} (UART2)` : e.is_online !== !1 ? "UART2 Driver" : "Offline"), v = W.useMemo(() => e.advanced_telemetry?.commit && e.advanced_telemetry.commit !== "unknown" ? String(e.advanced_telemetry.commit).slice(0, 7) : e.advanced_telemetry?.git_commit && e.advanced_telemetry.git_commit !== "unknown" ? String(e.advanced_telemetry.git_commit).slice(0, 7) : e.latest_release_info?.tag ? e.latest_release_info.tag : e.mac_suffix ? `#${e.mac_suffix}` : "—", [e]);
  return /* @__PURE__ */ r("div", { className: "space-y-4", children: [
    i && /* @__PURE__ */ r(
      jr,
      {
        variant: "error",
        icon: /* @__PURE__ */ r(Ge, { className: "h-4 w-4 text-rose-400" }),
        title: "Hardware Diagnostics Alert:",
        description: /* @__PURE__ */ r("div", { className: "flex flex-wrap gap-x-4 gap-y-1", children: l.map((_, k) => /* @__PURE__ */ r("span", { children: [
          "• ",
          _
        ] }, k)) })
      }
    ),
    /* @__PURE__ */ r("div", { children: [
      /* @__PURE__ */ r(
        ut,
        {
          icon: /* @__PURE__ */ r(Oe, { className: "h-3.5 w-3.5 text-sky-400" }),
          title: "Hardware & Firmware Identity"
        }
      ),
      /* @__PURE__ */ r("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-3", children: [
        /* @__PURE__ */ r(
          ce,
          {
            icon: /* @__PURE__ */ r(Ke, { className: "h-3.5 w-3.5 text-sky-400" }),
            label: "HVAC Firmware Engine",
            badge: /* @__PURE__ */ r("span", { className: "font-mono text-[11px] uppercase font-semibold px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/25", children: e.brand }),
            value: /* @__PURE__ */ r("span", { className: "font-bold", children: p }),
            subValue: /* @__PURE__ */ r("span", { children: [
              "Driver:",
              " ",
              /* @__PURE__ */ r(
                "span",
                {
                  className: e.advanced_telemetry?.driver_lib ? "text-sky-300 font-medium" : "text-ha-muted",
                  children: b
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ r(
          ce,
          {
            icon: /* @__PURE__ */ r(Un, { className: "h-3.5 w-3.5 text-purple-400" }),
            label: "OpenHVAC Firmware",
            badge: /* @__PURE__ */ r("span", { className: "font-mono text-[11px] px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20 font-medium", children: e.latest_release_info?.is_prerelease ? "Pre-release" : "Release" }),
            value: /* @__PURE__ */ r("div", { className: "flex items-baseline gap-1.5", children: [
              /* @__PURE__ */ r("span", { className: "font-bold", children: m }),
              c && /* @__PURE__ */ r("span", { className: "text-[11px] font-sans font-medium text-amber-400", children: [
                "(Update: ",
                d,
                ")"
              ] })
            ] }),
            subValue: /* @__PURE__ */ r("span", { children: [
              "Commit: ",
              /* @__PURE__ */ r("span", { className: "text-ha-text font-medium", children: v })
            ] })
          }
        ),
        /* @__PURE__ */ r(
          ce,
          {
            icon: /* @__PURE__ */ r(Ee, { className: "h-3.5 w-3.5 text-emerald-400" }),
            label: "PCB Revision",
            badge: /* @__PURE__ */ r("span", { className: "font-mono text-[11px] px-2 py-0.5 rounded bg-ha-card-subtle text-ha-text border border-ha-border font-medium", children: e.board_rev || "Rev 1.0" }),
            value: e.model || "OpenHVAC Controller",
            subValue: /* @__PURE__ */ r("span", { children: [
              "MAC: ",
              /* @__PURE__ */ r("span", { className: "text-ha-text font-medium", children: e.mac }),
              n.dieTemp && /* @__PURE__ */ r(H, { children: [
                " • ",
                /* @__PURE__ */ r("span", { className: "text-ha-text font-medium", children: n.dieTemp })
              ] })
            ] })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ r("div", { children: [
      /* @__PURE__ */ r(
        ut,
        {
          icon: /* @__PURE__ */ r(we, { className: "h-3.5 w-3.5 text-sky-400" }),
          title: "Pre-Flight System & Safety Readiness"
        }
      ),
      /* @__PURE__ */ r("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3", children: [
        /* @__PURE__ */ r(
          ce,
          {
            icon: /* @__PURE__ */ r(
              St,
              {
                className: `h-3.5 w-3.5 ${a.isFault || a.health.status === "critical" ? "text-rose-400" : "text-emerald-400"}`
              }
            ),
            label: "MCU Rail Voltage",
            value: /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ r("span", { children: a.raw }),
              e.is_online !== !1 && a.health.label !== "Offline" && /* @__PURE__ */ r(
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
          ce,
          {
            icon: /* @__PURE__ */ r(po, { className: `h-3.5 w-3.5 ${s.wifiSignal.color}` }),
            label: "Wi-Fi & LAN",
            badge: s.isWifiFallback ? /* @__PURE__ */ r(Ur, { source: "entity" }) : void 0,
            value: /* @__PURE__ */ r("span", { className: s.wifiSignal.color, children: s.wifiSignal.label }),
            subValue: `${s.host}:${s.port}`
          }
        ),
        /* @__PURE__ */ r(
          ce,
          {
            icon: /* @__PURE__ */ r(Ee, { className: "h-3.5 w-3.5 text-sky-400" }),
            label: "Boot Partition",
            value: /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ r("span", { className: "text-sky-400", children: n.activeSlot }),
              e.flash_status === "verifying" && /* @__PURE__ */ r("span", { className: "text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/25 animate-pulse", children: "TRIAL" })
            ] }),
            subValue: `Target: ${n.activeSlot === "ota_0" ? "ota_1" : "ota_0"}`
          }
        ),
        /* @__PURE__ */ r(
          ce,
          {
            icon: /* @__PURE__ */ r(
              Cn,
              {
                className: `h-3.5 w-3.5 ${o.isHealthy ? "text-emerald-400" : "text-ha-muted"}`
              }
            ),
            label: "HVAC Bus Cable",
            value: o.cableDisconnected ? /* @__PURE__ */ r("span", { className: "text-rose-400", children: "Disconnected" }) : o.polarityReversed ? /* @__PURE__ */ r("span", { className: "text-amber-400", children: "Inverted" }) : o.isHealthy ? /* @__PURE__ */ r("span", { className: "text-emerald-400 flex items-center gap-1 font-sans", children: [
              /* @__PURE__ */ r(Oe, { className: "h-3.5 w-3.5" }),
              "Active"
            ] }) : /* @__PURE__ */ r("span", { className: "text-ha-muted font-normal", children: "Offline" }),
            subValue: s.uptime
          }
        )
      ] })
    ] })
  ] });
}, Mo = zr(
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
), V = K(
  ({
    className: e,
    variant: t,
    size: a,
    isLoading: o = !1,
    loadingText: n,
    leftIcon: s,
    rightIcon: i,
    children: l,
    disabled: c,
    ...d
  }, m) => /* @__PURE__ */ r(
    "button",
    {
      ref: m,
      disabled: c || o,
      "aria-busy": o,
      className: R(Mo({ variant: t, size: a, className: e })),
      ...d,
      children: o ? /* @__PURE__ */ r(H, { children: [
        /* @__PURE__ */ r(pe, { className: "h-3.5 w-3.5 animate-spin shrink-0 mr-1.5" }),
        /* @__PURE__ */ r("span", { children: n || l })
      ] }) : /* @__PURE__ */ r(H, { children: [
        s && /* @__PURE__ */ r("span", { className: "mr-1.5 shrink-0 inline-flex items-center", children: s }),
        l,
        i && /* @__PURE__ */ r("span", { className: "ml-1.5 shrink-0 inline-flex items-center", children: i })
      ] })
    }
  )
);
V.displayName = "Button";
const $e = We({
  open: !1,
  setOpen: () => {
  }
}), Xr = ({ value: e, onValueChange: t, disabled: a, children: o }) => {
  const [n, s] = I(!1);
  return /* @__PURE__ */ r(
    $e.Provider,
    {
      value: {
        value: e,
        onValueChange: t,
        open: n,
        setOpen: s,
        disabled: a
      },
      children: /* @__PURE__ */ r("div", { className: "relative w-full", children: o })
    }
  );
}, Jr = ({ placeholder: e, children: t }) => {
  const { value: a } = re($e);
  return /* @__PURE__ */ r("span", { className: "truncate block font-medium", children: t || a || e || "Select option..." });
}, Mt = K(({ className: e, children: t, ...a }, o) => {
  const { open: n, setOpen: s, disabled: i } = re($e);
  return /* @__PURE__ */ r(
    "button",
    {
      ref: o,
      type: "button",
      disabled: i,
      onClick: () => !i && s(!n),
      className: R(
        "flex h-10 w-full items-center justify-between rounded-lg border border-ha-border bg-ha-card px-3.5 py-2 text-sm text-ha-text shadow-sm placeholder:text-ha-muted/60 focus:outline-none focus:ring-1 focus:ring-sky-500 disabled:cursor-not-allowed disabled:opacity-50",
        e
      ),
      ...a,
      children: [
        /* @__PURE__ */ r("div", { className: "flex-1 text-left truncate", children: t }),
        /* @__PURE__ */ r(
          Nt,
          {
            className: R(
              "h-4 w-4 opacity-60 ml-2 shrink-0 transition-transform duration-150",
              n && "rotate-180"
            )
          }
        )
      ]
    }
  );
});
Mt.displayName = "SelectTrigger";
const Lt = K(({ className: e, children: t, ...a }, o) => {
  const { open: n, setOpen: s } = re($e), i = xe(null);
  return G(() => {
    if (!n) return;
    const l = (d) => {
      const m = d.composedPath();
      if (i.current && !m.includes(i.current)) {
        const p = i.current.parentElement;
        (!p || !m.includes(p)) && s(!1);
      }
    }, c = (d) => {
      d.key === "Escape" && s(!1);
    };
    return window.addEventListener("pointerdown", l), window.addEventListener("keydown", c), () => {
      window.removeEventListener("pointerdown", l), window.removeEventListener("keydown", c);
    };
  }, [n, s]), n ? /* @__PURE__ */ r(
    "div",
    {
      ref: (l) => {
        i.current = l, typeof o == "function" ? o(l) : o && (o.current = l);
      },
      className: R(
        "absolute top-full left-0 mt-1.5 z-50 w-full min-w-[8rem] max-h-64 overflow-y-auto rounded-lg border border-ha-border bg-ha-card text-ha-text shadow-2xl p-1.5 animate-in fade-in zoom-in-95 duration-100",
        e
      ),
      ...a,
      children: t
    }
  ) : null;
});
Lt.displayName = "SelectContent";
const Lo = K(({ className: e, ...t }, a) => /* @__PURE__ */ r(
  "div",
  {
    ref: a,
    className: R(
      "px-3 py-1.5 text-xs font-semibold text-ha-muted",
      e
    ),
    ...t
  }
));
Lo.displayName = "SelectLabel";
const je = K(({ className: e, children: t, value: a, ...o }, n) => {
  const { value: s, onValueChange: i, setOpen: l } = re($e), c = s === a;
  return /* @__PURE__ */ r(
    "div",
    {
      ref: n,
      role: "option",
      "aria-selected": c,
      onClick: () => {
        i?.(a), l(!1);
      },
      className: R(
        "relative flex w-full cursor-pointer select-none items-center rounded-md py-2 pl-3 pr-8 text-sm outline-none hover:bg-ha-card-subtle hover:text-ha-text transition-colors",
        c && "bg-ha-card-subtle text-ha-primary font-semibold",
        e
      ),
      ...o,
      children: [
        /* @__PURE__ */ r("span", { className: "truncate", children: t }),
        c && /* @__PURE__ */ r("span", { className: "absolute right-2.5 flex h-4 w-4 items-center justify-center", children: /* @__PURE__ */ r(Ne, { className: "h-4 w-4 text-sky-400" }) })
      ]
    }
  );
});
je.displayName = "SelectItem";
const Fo = K(({ className: e, ...t }, a) => /* @__PURE__ */ r(
  "div",
  {
    ref: a,
    className: R("-mx-1 my-1 h-px bg-ha-border", e),
    ...t
  }
));
Fo.displayName = "SelectSeparator";
const To = ({
  selectedBrand: e,
  availableBrands: t,
  brandDescriptorsMap: a = {},
  disabled: o = !1,
  onBrandChange: n
}) => {
  const s = W.useMemo(() => {
    const l = t.length > 0 ? t : [e];
    return Array.from(new Set(l));
  }, [t, e]), i = a[e.toLowerCase()] || lt(e);
  return /* @__PURE__ */ r("div", { children: [
    /* @__PURE__ */ r("label", { className: "text-xs font-semibold text-ha-muted mb-1.5 block", children: "HVAC Protocol Engine" }),
    /* @__PURE__ */ r(
      Xr,
      {
        value: e,
        disabled: o,
        onValueChange: n,
        children: [
          /* @__PURE__ */ r(Mt, { children: /* @__PURE__ */ r(Jr, { placeholder: "Select HVAC brand", children: i }) }),
          /* @__PURE__ */ r(Lt, { children: s.map((l) => /* @__PURE__ */ r(je, { value: l, children: a[l.toLowerCase()] || lt(l) }, l)) })
        ]
      }
    )
  ] });
}, zo = ({
  selectedVersion: e,
  versionOptions: t,
  latestVersion: a,
  disabled: o = !1,
  onVersionChange: n,
  onViewChangelog: s
}) => {
  const i = t.length > 0, { stableVersions: l, prereleaseVersions: c } = W.useMemo(() => {
    const u = [], b = [];
    return t.forEach((v) => {
      (v.includes("/") ? v.split("/").pop() : v).includes("-") ? b.push(v) : u.push(v);
    }), { stableVersions: u, prereleaseVersions: b };
  }, [t]), d = e && t.includes(e) ? e : i ? t[0] : "", m = d.includes("/") ? d.split("/").pop() : d, p = m.includes("-");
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
            /* @__PURE__ */ r(Ce, { className: "h-3 w-3" }),
            /* @__PURE__ */ r("span", { children: "Changelog" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ r(
      Xr,
      {
        value: i ? d : "",
        disabled: o || !i,
        onValueChange: n,
        children: [
          /* @__PURE__ */ r(Mt, { className: i ? "" : "opacity-60 bg-ha-bg/40", children: /* @__PURE__ */ r(Jr, { placeholder: "No release on Git", children: i && m ? /* @__PURE__ */ r("span", { children: [
            m,
            " ",
            p ? "(Pre-release)" : ""
          ] }) : /* @__PURE__ */ r("span", { className: "text-ha-muted/50 italic font-normal", children: "No release available on Git" }) }) }),
          /* @__PURE__ */ r(Lt, { children: i ? /* @__PURE__ */ r(H, { children: [
            l.length === 0 ? /* @__PURE__ */ r("div", { className: "px-2.5 py-1.5 text-[11px] text-ha-muted/50 font-mono italic border-b border-ha-border/40", children: "No major release yet" }) : l.map((u) => {
              const b = u.includes("/") ? u.split("/").pop() : u;
              return /* @__PURE__ */ r(je, { value: u, children: [
                /* @__PURE__ */ r("span", { className: "font-mono", children: b }),
                /* @__PURE__ */ r("span", { className: "text-xs text-ha-muted ml-2 font-normal", children: "(Stable)" }),
                (u === a || b === a) && /* @__PURE__ */ r("span", { className: "ml-1.5 text-[11px] text-emerald-400 font-semibold font-sans", children: "(Latest)" })
              ] }, u);
            }),
            c.length > 0 && /* @__PURE__ */ r(H, { children: [
              /* @__PURE__ */ r("div", { className: "px-2.5 pt-2 pb-1 text-[10px] font-semibold text-fuchsia-400 uppercase tracking-wider font-mono", children: "Pre-releases" }),
              c.map((u) => {
                const b = u.includes("/") ? u.split("/").pop() : u;
                return /* @__PURE__ */ r(je, { value: u, children: [
                  /* @__PURE__ */ r("span", { className: "font-mono text-fuchsia-300", children: b }),
                  /* @__PURE__ */ r("span", { className: "text-xs text-fuchsia-400/80 ml-2 font-normal", children: "(Pre-release)" }),
                  (u === a || b === a) && /* @__PURE__ */ r("span", { className: "ml-1.5 text-[11px] text-emerald-400 font-semibold font-sans", children: "(Latest)" })
                ] }, u);
              })
            ] })
          ] }) : /* @__PURE__ */ r("div", { className: "p-3 text-center text-xs text-ha-muted/60 italic font-mono", children: "No firmware release published on Git yet" }) })
        ]
      }
    )
  ] });
}, ea = K(
  ({ className: e, value: t = 0, ...a }, o) => /* @__PURE__ */ r(
    "div",
    {
      ref: o,
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": t,
      className: R(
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
ea.displayName = "Progress";
const Ro = ({
  isOnline: e,
  isFlashing: t,
  isSubmitting: a,
  hasReleases: o,
  isIdentical: n,
  progress: s,
  statusMessage: i,
  buttonLabel: l,
  selectedVersion: c,
  onFlash: d
}) => {
  if (t)
    return /* @__PURE__ */ r("div", { className: "rounded-lg bg-ha-card border border-sky-500/30 p-3.5 space-y-2.5", children: [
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
      /* @__PURE__ */ r(ea, { value: s, className: "h-2.5" })
    ] });
  const m = c ? c.split("/").pop() : "", p = l || (e ? a ? "Initiating OTA..." : o ? n ? "Re-flash Selected Firmware" : m ? `Flash Firmware (${m})` : "Flash Differential Firmware" : "No Release Available" : "Device Offline");
  return /* @__PURE__ */ r("div", { className: "space-y-2 pt-1", children: [
    /* @__PURE__ */ r("div", { className: "flex items-center gap-3", children: /* @__PURE__ */ r(
      V,
      {
        size: "sm",
        onClick: d,
        disabled: !e || a || !o,
        className: "h-10 px-4 text-sm font-medium flex items-center gap-2 bg-sky-600 hover:bg-sky-500 text-white shadow-sm transition-all",
        children: [
          /* @__PURE__ */ r(Vn, { className: "h-4 w-4" }),
          /* @__PURE__ */ r("span", { children: p })
        ]
      }
    ) }),
    !o && /* @__PURE__ */ r("p", { className: "text-xs text-ha-muted/60 flex items-center gap-1.5 italic font-sans pt-0.5", children: [
      /* @__PURE__ */ r(Pr, { className: "h-3.5 w-3.5 text-ha-muted/50 shrink-0" }),
      /* @__PURE__ */ r("span", { children: "No compiled firmware binaries have been published on GitHub for this brand yet." })
    ] })
  ] });
}, Po = ({
  isPrerelease: e,
  errorMessage: t,
  onViewChangelog: a
}) => t ? /* @__PURE__ */ r("div", { className: "p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-center gap-2", children: [
  /* @__PURE__ */ r(Pr, { className: "h-4 w-4 shrink-0 text-rose-400" }),
  /* @__PURE__ */ r("span", { children: t })
] }) : e ? /* @__PURE__ */ r("div", { className: "p-2.5 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/25 text-fuchsia-300 text-xs flex flex-wrap items-center justify-between gap-2 font-sans", children: [
  /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ r(Ge, { className: "h-3.5 w-3.5 shrink-0 text-fuchsia-400" }),
    /* @__PURE__ */ r("span", { children: "Experimental pre-release build. Active telemetry guards and dual-partition OTA rollback protection enabled." })
  ] }),
  a && /* @__PURE__ */ r(
    "button",
    {
      type: "button",
      onClick: a,
      className: "inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 font-medium underline underline-offset-2 shrink-0 cursor-pointer",
      children: [
        /* @__PURE__ */ r(Ce, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ r("span", { children: "View Changelog" })
      ]
    }
  )
] }) : null, Do = ({
  currentBrand: e,
  currentVersion: t,
  latestVersion: a,
  availableBrands: o,
  availableBrandDescriptors: n,
  availableVersions: s,
  brandAvailableVersions: i,
  isOnline: l,
  isFlashing: c,
  progress: d,
  statusMessage: m,
  selectedBrand: p,
  selectedVersion: f,
  isSubmitting: u,
  errorMessage: b,
  onBrandChange: v,
  onVersionChange: _,
  onFlash: k,
  onViewChangelog: g,
  buttonLabel: h,
  compact: S = !1
}) => {
  const C = p.toLowerCase() === e.toLowerCase() && f.toLowerCase() === t.toLowerCase(), y = W.useMemo(() => {
    const $ = {};
    return n?.forEach((M) => {
      $[M.key.toLowerCase()] = M.label;
    }), $;
  }, [n]), F = W.useMemo(() => {
    const $ = p.toLowerCase();
    return i && Array.isArray(i[$]) ? i[$] : $ === e.toLowerCase() ? s || [] : [];
  }, [i, p, e, s]), P = F.length > 0, U = f ? f.includes("-") : !1;
  return W.useEffect(() => {
    P ? (!f || !F.includes(f)) && _(F[0]) : f && _("");
  }, [P, F, f, _]), /* @__PURE__ */ r("div", { className: "space-y-3.5 font-sans", children: [
    !S && /* @__PURE__ */ r(
      ut,
      {
        icon: /* @__PURE__ */ r(Ke, { className: "h-4 w-4 text-sky-400" }),
        title: "Firmware Lifecycle & Differential Flashing",
        className: "mb-1.5"
      }
    ),
    /* @__PURE__ */ r("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
      /* @__PURE__ */ r(
        To,
        {
          selectedBrand: p,
          availableBrands: o,
          brandDescriptorsMap: y,
          disabled: c || u,
          onBrandChange: v
        }
      ),
      /* @__PURE__ */ r(
        zo,
        {
          selectedVersion: f,
          versionOptions: F,
          latestVersion: a,
          disabled: c || u,
          onVersionChange: _,
          onViewChangelog: g
        }
      )
    ] }),
    /* @__PURE__ */ r(
      Po,
      {
        isPrerelease: U,
        errorMessage: b,
        onViewChangelog: g && f ? () => g(f) : void 0
      }
    ),
    /* @__PURE__ */ r(
      Ro,
      {
        isOnline: l,
        isFlashing: c,
        isSubmitting: u,
        hasReleases: P,
        isIdentical: C,
        progress: d,
        statusMessage: m,
        buttonLabel: h,
        selectedVersion: f,
        onFlash: k
      }
    )
  ] });
}, ta = Do, Ho = () => {
  const e = w((h) => h.fleetSummary), t = w((h) => h.fleetNodes), a = w((h) => h.isRefreshing), o = w((h) => h.refreshFleet), n = w((h) => h.setActiveModal), s = w((h) => h.batchFlash);
  e?.brand_versions;
  const i = Object.keys(e?.brands || {}), l = i.length === 1, c = l ? i[0] : null, m = !!w((h) => h.mockAllUpdatesAvailable), p = !!(e?.has_stable_release || e?.latest_stable_version || t.some((h) => !!h.latest_stable_version) || m), f = e?.latest_stable_version || t.find((h) => !!h.latest_stable_version)?.latest_stable_version || (m ? "v1.0.0" : null), u = f ? f.includes("/") ? f.split("/").pop() : f : null, b = p || m ? t.filter(
    (h) => m || !!h.latest_stable_version && wt(h.installed_version, h.latest_stable_version)
  ) : [], v = b.length, _ = p && t.length > 0 && v === 0, k = Array.from(
    new Set(b.map((h) => h.brand.toUpperCase()))
  ), g = () => {
    const S = t[0] || {
      entry_id: "fleet_latest",
      node_id: "fleet_latest",
      name: "OpenHVAC Fleet",
      installed_version: u || "Initial",
      latest_version: u || "Initial",
      brand: c || "mitsubishi"
    };
    n("changelog", S);
  };
  return /* @__PURE__ */ r(
    Se,
    {
      variant: v > 0 ? "warning" : "default",
      padding: "default",
      className: "transition-all duration-200",
      children: /* @__PURE__ */ r("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4", children: [
        /* @__PURE__ */ r("div", { className: "flex items-start sm:items-center gap-3 sm:gap-3.5 min-w-0", children: [
          /* @__PURE__ */ r(
            "div",
            {
              className: `h-9 w-9 sm:h-11 sm:w-11 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 border ${v > 0 ? "bg-amber-500/15 border-amber-500/30 text-amber-400" : p ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : "bg-ha-card-subtle border-ha-border text-ha-muted"}`,
              children: v > 0 ? /* @__PURE__ */ r(Tn, { className: "h-5 w-5 sm:h-6 sm:w-6" }) : /* @__PURE__ */ r(ct, { className: "h-5 w-5 sm:h-6 sm:w-6" })
            }
          ),
          /* @__PURE__ */ r("div", { className: "min-w-0", children: [
            /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2", children: [
              /* @__PURE__ */ r("h2", { className: "text-sm sm:text-base font-bold text-ha-text tracking-tight flex items-center gap-1.5 sm:gap-2", children: [
                /* @__PURE__ */ r("span", { children: "Fleet Firmware" }),
                p && u ? l && c && /* @__PURE__ */ r("span", { className: "font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-400 border border-sky-500/30 font-medium", children: [
                  c.toUpperCase(),
                  " • ",
                  u
                ] }) : /* @__PURE__ */ r("span", { className: "font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full bg-ha-card-subtle text-ha-muted border border-ha-border font-medium", children: "No Stable Release" })
              ] }),
              p ? /* @__PURE__ */ r("span", { className: "font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full border font-medium bg-ha-card-subtle text-ha-text border-ha-border", children: "Stable Channel" }) : /* @__PURE__ */ r("span", { className: "font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full border font-medium bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30", children: "Pre-release Testing" }),
              v > 0 ? /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/30", children: [
                /* @__PURE__ */ r(Ge, { className: "h-3 w-3" }),
                /* @__PURE__ */ r("span", { children: [
                  v,
                  " ",
                  v === 1 ? "Node" : "Nodes",
                  " Outdated"
                ] })
              ] }) : p && _ ? /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30", children: [
                /* @__PURE__ */ r(ct, { className: "h-3 w-3" }),
                /* @__PURE__ */ r("span", { children: "All Up to Date" })
              ] }) : /* @__PURE__ */ r("span", { className: "hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-ha-card-subtle text-ha-muted border border-ha-border", children: "No Major Release Yet" })
            ] }),
            /* @__PURE__ */ r("p", { className: "text-xs sm:text-sm text-ha-muted mt-1 leading-relaxed", children: v > 0 ? /* @__PURE__ */ r("span", { children: [
              "Differential OTA update ready for",
              " ",
              /* @__PURE__ */ r("strong", { className: "text-ha-text font-semibold", children: k.join(", ") }),
              ". Controllers can be updated over LAN without losing calibration."
            ] }) : p ? /* @__PURE__ */ r("span", { children: "Your OpenHVAC controllers are running the verified stable release with active telemetry guards." }) : /* @__PURE__ */ r("span", { children: "No production stable release on GitHub yet. Individual controllers can be tested with pre-release builds below." }) })
          ] })
        ] }),
        /* @__PURE__ */ r("div", { className: "grid grid-cols-2 gap-2 w-full sm:w-auto sm:flex sm:items-center sm:gap-2.5 shrink-0 pt-1 sm:pt-0", children: [
          /* @__PURE__ */ r(
            V,
            {
              variant: "outline",
              size: "sm",
              onClick: g,
              className: "h-9 px-3 sm:px-3.5 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
              children: [
                /* @__PURE__ */ r(Ce, { className: "h-4 w-4 text-sky-400 shrink-0" }),
                /* @__PURE__ */ r("span", { className: "truncate", children: "Changelog" })
              ]
            }
          ),
          /* @__PURE__ */ r(
            V,
            {
              variant: "outline",
              size: "sm",
              disabled: a,
              onClick: () => o(),
              className: "h-9 px-3 sm:px-3.5 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
              children: [
                /* @__PURE__ */ r(
                  Hr,
                  {
                    className: `h-4 w-4 text-sky-400 shrink-0 ${a ? "animate-spin" : ""}`
                  }
                ),
                /* @__PURE__ */ r("span", { className: "truncate", children: a ? "Checking..." : "Check Updates" })
              ]
            }
          ),
          v > 0 && u && /* @__PURE__ */ r(
            V,
            {
              size: "sm",
              onClick: () => s(u),
              className: "col-span-2 sm:col-span-1 h-9 px-4 text-xs sm:text-sm bg-amber-600 hover:bg-amber-500 text-white font-medium flex items-center justify-center gap-2 shadow-sm transition-colors",
              children: [
                /* @__PURE__ */ r(Ct, { className: "h-4 w-4 shrink-0" }),
                /* @__PURE__ */ r("span", { children: [
                  "Update Fleet (",
                  v,
                  ")"
                ] })
              ]
            }
          )
        ] })
      ] })
    }
  );
}, ra = ({
  node: e,
  onClose: t
}) => {
  const [a, o] = I(!1), n = e.advanced_telemetry || {}, s = Object.values(e.diagnostics || {}), l = s.find(
    (g) => g.entity_id.includes("internal_temp") || g.entity_id.includes("die_temp") || g.name?.toLowerCase().includes("internal temp") || g.device_class === "temperature" && g.name?.toLowerCase().includes("internal")
  )?.state, c = n.internal_temp_c === void 0 && l !== void 0 && l !== "nan", d = n.internal_temp_c !== void 0 ? `${Number(n.internal_temp_c).toFixed(1)} °C` : l && l !== "nan" && !isNaN(parseFloat(l)) ? `${parseFloat(l).toFixed(1)} °C` : "N/A", p = s.find(
    (g) => g.entity_id.includes("wifi_signal") || g.entity_id.includes("wifi")
  )?.state, f = n.wifi_rssi === void 0 && n.initial_rssi === void 0 && p !== void 0 && p !== "nan", u = n.wifi_rssi !== void 0 ? `${n.wifi_rssi} dBm` : n.initial_rssi !== void 0 ? `${n.initial_rssi} dBm` : p && p !== "nan" && !isNaN(parseInt(p, 10)) ? `${p} dBm` : "N/A", b = () => {
    const g = {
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
      advanced_telemetry: {
        ...n,
        ...n.internal_temp_c === void 0 && l && !isNaN(parseFloat(l)) ? { internal_temp_c: parseFloat(l) } : {}
      },
      diagnostics_summary: e.diagnostics,
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    };
    navigator.clipboard.writeText(JSON.stringify(g, null, 2)), o(!0), setTimeout(() => o(!1), 2e3);
  }, v = (g) => {
    if (g.telemetry_state === "off" || g.is_online === !1)
      return "0 Hz (Dormant Sleep)";
    if (typeof g.effective_interval_s == "number" && g.effective_interval_s > 0) {
      const h = g.is_focused ? "Focused" : "Background";
      return `${g.effective_interval_s.toFixed(1)}s (${h})`;
    }
    return g.telemetry_state === "real" ? "1.0s (Real-Time)" : g.telemetry_state === "eco" ? "5.0s (Eco Background)" : "Unknown";
  }, _ = w((g) => g.hass), k = Mr(e.last_seen, _, {
    withDatePrefix: !1,
    fallback: e.last_seen_time || e.last_seen_formatted
  });
  return /* @__PURE__ */ r("div", { className: "rounded-2xl bg-ha-card/90 backdrop-blur-md border border-white/[0.06] text-ha-text text-xs p-4 sm:p-5 space-y-4 shadow-xl animate-in fade-in-50 duration-150 select-text", children: [
    /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/[0.05]", children: [
      /* @__PURE__ */ r("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ r("div", { className: "p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-xs shrink-0", children: /* @__PURE__ */ r(we, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ r("div", { children: [
          /* @__PURE__ */ r("div", { className: "font-semibold text-sm text-ha-text tracking-tight", children: "Hardware & Fleet Telemetry Inspector" }),
          /* @__PURE__ */ r("div", { className: "text-[11px] text-ha-muted", children: "Live hardware calibration, timing cadences & protocol state engine" })
        ] })
      ] }),
      /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ r(
          "span",
          {
            className: R(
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
          V,
          {
            variant: "outline",
            size: "sm",
            onClick: b,
            className: "h-7 px-2.5 text-xs bg-ha-card-subtle/80 border border-white/[0.08] text-ha-text hover:bg-white/[0.06] rounded-lg gap-1.5 transition",
            title: "Copy full telemetry JSON payload for bug reporting and support",
            children: [
              a ? /* @__PURE__ */ r(Ne, { className: "h-3.5 w-3.5 text-emerald-400" }) : /* @__PURE__ */ r(Dr, { className: "h-3.5 w-3.5 text-ha-muted" }),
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
            children: /* @__PURE__ */ r(Br, { className: "h-4 w-4" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ r("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3", children: [
      /* @__PURE__ */ r("div", { className: "p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2", children: [
        /* @__PURE__ */ r("div", { className: "flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight", children: [
          /* @__PURE__ */ r("span", { className: "p-1 rounded-md bg-amber-500/10 text-amber-400 shrink-0", children: /* @__PURE__ */ r(we, { className: "h-3.5 w-3.5" }) }),
          /* @__PURE__ */ r("span", { children: "Cadence & Poller Engine" })
        ] }),
        /* @__PURE__ */ r("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ r(
            D,
            {
              label: "Telemetry State",
              value: e.telemetry_state || "off",
              status: e.telemetry_state === "real" ? "success" : e.telemetry_state === "eco" ? "info" : "muted"
            }
          ),
          /* @__PURE__ */ r(
            D,
            {
              label: "Effective Interval",
              value: v(e),
              status: "info"
            }
          ),
          /* @__PURE__ */ r(
            D,
            {
              label: "Verbose Debug Switch",
              value: e.is_verbose_debug ? "ACTIVE (ON)" : "INACTIVE (OFF)",
              status: e.is_verbose_debug ? "warning" : "muted"
            }
          ),
          /* @__PURE__ */ r(
            D,
            {
              label: "Presence State",
              value: e.presence_state || (e.is_online ? "online" : "offline"),
              status: e.is_online !== !1 ? "success" : "error"
            }
          ),
          /* @__PURE__ */ r(
            D,
            {
              label: "Last Telemetry Seen",
              value: k,
              status: "muted"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ r("div", { className: "p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2", children: [
        /* @__PURE__ */ r("div", { className: "flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight", children: [
          /* @__PURE__ */ r("span", { className: "p-1 rounded-md bg-sky-500/10 text-sky-400 shrink-0", children: /* @__PURE__ */ r(Ke, { className: "h-3.5 w-3.5" }) }),
          /* @__PURE__ */ r("span", { children: "Factory Calibration & Silicon" })
        ] }),
        /* @__PURE__ */ r("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ r(
            D,
            {
              label: "Identity Source",
              value: n.identity_source || "Factory NVS",
              title: n.identity_source
            }
          ),
          /* @__PURE__ */ r(
            D,
            {
              label: "Hardware SKU",
              value: n.hw_sku || "OH-ESP32-R10"
            }
          ),
          /* @__PURE__ */ r(
            D,
            {
              label: "Mfg Batch / CRC",
              value: `${n.mfg_batch || "2026-W46"} (${n.identity_crc || "0x6732"})`
            }
          ),
          /* @__PURE__ */ r(
            D,
            {
              label: "Vref Cal / Divider",
              value: `${n.cal_vref ?? 1100} mV / ${n.adc_divider ?? "2.000"}`
            }
          ),
          /* @__PURE__ */ r(
            D,
            {
              label: "Hardware Rev",
              value: e.board_rev || "Rev 1.0"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ r("div", { className: "p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2", children: [
        /* @__PURE__ */ r("div", { className: "flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight", children: [
          /* @__PURE__ */ r("span", { className: "p-1 rounded-md bg-emerald-500/10 text-emerald-400 shrink-0", children: /* @__PURE__ */ r(St, { className: "h-3.5 w-3.5" }) }),
          /* @__PURE__ */ r("span", { children: "Power Rails & Transient Dips" })
        ] }),
        /* @__PURE__ */ r("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ r(
            D,
            {
              label: "Supply Rail",
              value: n.supply_voltage !== void 0 ? `${Number(n.supply_voltage).toFixed(2)} V` : "N/A",
              status: n.power_fault ? "error" : "normal"
            }
          ),
          /* @__PURE__ */ r(
            D,
            {
              label: "Cold Boot Voltage",
              value: n.cold_voltage !== void 0 ? `${Number(n.cold_voltage).toFixed(2)} V` : n.v_cold_mv != null ? `${(n.v_cold_mv / 1e3).toFixed(2)} V` : "N/A"
            }
          ),
          /* @__PURE__ */ r(
            D,
            {
              label: "Max RF Load Dip",
              value: n.voltage_dip_mv !== void 0 ? `${n.voltage_dip_mv} mV` : "N/A",
              status: Number(n.voltage_dip_mv || 0) > 300 ? "warning" : "normal"
            }
          ),
          /* @__PURE__ */ r(
            D,
            {
              label: "Power Fault Flag",
              value: n.power_fault ? "FAULT DETECTED" : "NOMINAL",
              status: n.power_fault ? "error" : "success"
            }
          ),
          /* @__PURE__ */ r(
            D,
            {
              label: "Brownouts Counter",
              value: n.brownouts ?? 0,
              status: Number(n.brownouts || 0) > 0 ? "error" : "normal"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ r("div", { className: "p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2", children: [
        /* @__PURE__ */ r("div", { className: "flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight", children: [
          /* @__PURE__ */ r("span", { className: "p-1 rounded-md bg-purple-500/10 text-purple-400 shrink-0", children: /* @__PURE__ */ r(Ee, { className: "h-3.5 w-3.5" }) }),
          /* @__PURE__ */ r("span", { children: "ESP32 Heap & Watchdog" })
        ] }),
        /* @__PURE__ */ r("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ r(
            D,
            {
              label: "Free / Min Heap",
              value: `${n.free_heap_kb != null ? Number(n.free_heap_kb).toFixed(0) : "N/A"} KB / ${n.min_heap_kb != null ? Number(n.min_heap_kb).toFixed(0) : "N/A"} KB`
            }
          ),
          /* @__PURE__ */ r(
            D,
            {
              label: "Internal Die Temp",
              value: d,
              source: c ? "entity" : "telemetry",
              sourceTooltip: c ? "Fallback: Sourced from Home Assistant 60s periodic entity (not live RPC telemetry)" : void 0
            }
          ),
          /* @__PURE__ */ r(
            D,
            {
              label: "Active Partition",
              value: e.active_slot || n.active_slot || "ota_0",
              status: "warning"
            }
          ),
          /* @__PURE__ */ r(
            D,
            {
              label: "Boot Count",
              value: n.boot_count ?? 1
            }
          ),
          /* @__PURE__ */ r(
            D,
            {
              label: "Reset Reason",
              value: n.reset_reason || "Power On"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ r("div", { className: "p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2", children: [
        /* @__PURE__ */ r("div", { className: "flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight", children: [
          /* @__PURE__ */ r("span", { className: "p-1 rounded-md bg-rose-500/10 text-rose-400 shrink-0", children: /* @__PURE__ */ r(Qn, { className: "h-3.5 w-3.5" }) }),
          /* @__PURE__ */ r("span", { children: "HVAC Protocol & Bus Health" })
        ] }),
        /* @__PURE__ */ r("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ r(
            D,
            {
              label: "Cable Disconnected",
              value: n.cable_disconnected ? "DISCONNECTED" : "CONNECTED",
              status: n.cable_disconnected ? "error" : "success"
            }
          ),
          /* @__PURE__ */ r(
            D,
            {
              label: "Polarity Reversed",
              value: n.polarity_reversed ? "INVERTED" : "NORMAL",
              status: n.polarity_reversed ? "error" : "success"
            }
          ),
          /* @__PURE__ */ r(
            D,
            {
              label: "Framing / Parity Errs",
              value: `${n.framing_errors ?? 0} / ${n.parity_errors ?? 0}`,
              status: Number(n.framing_errors || 0) + Number(n.parity_errors || 0) > 0 ? "warning" : "normal"
            }
          ),
          /* @__PURE__ */ r(
            D,
            {
              label: "Profile Mismatch",
              value: n.profile_mismatch ? "MISMATCH" : "OK",
              status: n.profile_mismatch ? "error" : "normal"
            }
          ),
          /* @__PURE__ */ r(
            D,
            {
              label: "Driver Lib",
              value: n.driver_lib || "MitsubishiCN105",
              title: n.driver_lib
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ r("div", { className: "p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2", children: [
        /* @__PURE__ */ r("div", { className: "flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight", children: [
          /* @__PURE__ */ r("span", { className: "p-1 rounded-md bg-teal-500/10 text-teal-400 shrink-0", children: /* @__PURE__ */ r(Oe, { className: "h-3.5 w-3.5" }) }),
          /* @__PURE__ */ r("span", { children: "Network & HA Bindings" })
        ] }),
        /* @__PURE__ */ r("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ r(
            D,
            {
              label: "Host IP / Port",
              value: `${e.host}:6053`
            }
          ),
          /* @__PURE__ */ r(
            D,
            {
              label: "OTA Stream Port",
              value: e.ota_port || 3232
            }
          ),
          /* @__PURE__ */ r(
            D,
            {
              label: "Wi-Fi RSSI",
              value: u,
              source: f ? "entity" : "telemetry",
              sourceTooltip: f ? "Fallback: Sourced from Home Assistant 60s periodic entity (not live RPC telemetry)" : void 0
            }
          ),
          /* @__PURE__ */ r(
            D,
            {
              label: "Config Entry ID",
              value: e.entry_id,
              title: e.entry_id,
              status: "muted"
            }
          ),
          /* @__PURE__ */ r(
            D,
            {
              label: "Node ID",
              value: e.node_id,
              title: e.node_id,
              status: "muted"
            }
          )
        ] })
      ] })
    ] })
  ] });
}, Vo = ({
  node: e,
  isExpanded: t,
  selectedBrand: a,
  selectedVersion: o,
  isSubmitting: n,
  errorMessage: s,
  onToggle: i,
  onBrandChange: l,
  onVersionChange: c,
  onFlash: d
}) => {
  const m = w((C) => C.setActiveModal), p = w((C) => C.cancelFlash), f = w((C) => C.dismissRollbackAlert), u = w((C) => C.focusNode), b = w((C) => C.probeNode), [v, _] = W.useState(!1);
  W.useEffect(() => {
    if (!v) return;
    const C = e.node_id || e.entry_id;
    return b(e.entry_id), u(C), () => {
      u(null);
    };
  }, [v, e.node_id, e.entry_id, u, b]);
  const k = Lr(e), g = e.is_online !== !1, { hasUpdate: h } = kt(e), S = g && !!k.hasAlert;
  return /* @__PURE__ */ r(
    Se,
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
                    children: /* @__PURE__ */ r(Nt, { className: "h-4 w-4 text-ha-muted" })
                  }
                ),
                /* @__PURE__ */ r(
                  Or,
                  {
                    isOnline: g,
                    hasUpdate: h,
                    hasError: S
                  }
                ),
                /* @__PURE__ */ r("div", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ r("div", { className: "text-sm sm:text-base font-semibold text-ha-text truncate", children: e.name || "OpenHVAC" }),
                  /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-ha-muted mt-0.5 font-mono", children: [
                    /* @__PURE__ */ r("span", { className: "text-ha-text font-sans", children: e.area || "Unassigned" }),
                    /* @__PURE__ */ r("span", { children: "•" }),
                    /* @__PURE__ */ r("span", { className: "text-ha-muted", children: [
                      e.host,
                      !g && " (Offline)"
                    ] }),
                    e.serial_number && /* @__PURE__ */ r(H, { children: [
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
                  ge,
                  {
                    variant: "outline",
                    className: "bg-rose-500/15 text-rose-300 border-rose-500/40 text-[11px] font-semibold animate-pulse flex items-center gap-1",
                    title: `Rollback detected: reverted to ${e.rollback_alert?.reverted_slot || "ota_0"}`,
                    children: [
                      /* @__PURE__ */ r(dt, { className: "h-3 w-3 text-rose-400" }),
                      /* @__PURE__ */ r("span", { className: "hidden xs:inline", children: "Rollback" })
                    ]
                  }
                ),
                e.ota_in_progress && /* @__PURE__ */ r(ko, { progress: e.ota_progress }),
                e.flash_status === "verifying" && !e.ota_in_progress && /* @__PURE__ */ r(
                  ge,
                  {
                    variant: "outline",
                    className: "bg-amber-500/10 text-amber-300 border-amber-500/30 text-[11px] font-medium animate-pulse hidden sm:inline-flex",
                    title: "ESP-IDF 30-second trial qualification window in progress",
                    children: "Trial Qualifying (~30s)"
                  }
                ),
                /* @__PURE__ */ r(bo, { isAuthentic: !0 }),
                /* @__PURE__ */ r(
                  "button",
                  {
                    type: "button",
                    onClick: (C) => {
                      C.stopPropagation(), !v && !t && i(e.node_id), _(!v);
                    },
                    className: `p-1.5 rounded-lg border transition ${v ? "bg-amber-500/20 text-amber-300 border-amber-500/50" : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-border/40 hover:text-ha-text"}`,
                    title: "Toggle Live Hardware & Telemetry Inspector",
                    children: /* @__PURE__ */ r(we, { className: "h-4 w-4" })
                  }
                )
              ] })
            ]
          }
        ),
        t && /* @__PURE__ */ r("div", { className: "p-3.5 sm:p-5 pt-3 border-t border-ha-border bg-ha-bg/60 space-y-4 sm:space-y-5 overflow-visible animate-in fade-in-50 duration-150", children: [
          (e.has_rollback_alert || e.rollback_alert?.active) && /* @__PURE__ */ r("div", { className: "rounded-lg bg-rose-500/10 border border-rose-500/30 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-rose-300 animate-in fade-in-50", children: [
            /* @__PURE__ */ r("div", { className: "flex items-start gap-2.5", children: [
              /* @__PURE__ */ r(dt, { className: "h-5 w-5 text-rose-400 shrink-0 mt-0.5" }),
              /* @__PURE__ */ r("div", { className: "text-xs sm:text-sm", children: [
                /* @__PURE__ */ r("span", { className: "font-semibold text-rose-200", children: "Firmware Rollback Detected:" }),
                " ",
                "Version",
                " ",
                /* @__PURE__ */ r("span", { className: "font-mono font-medium text-rose-100", children: e.rollback_alert?.attempted_version || "target version" }),
                " ",
                "failed to boot and rolled back to",
                " ",
                /* @__PURE__ */ r("span", { className: "font-mono font-medium text-rose-100", children: e.rollback_alert?.reverted_slot || "ota_0" }),
                " ",
                "(",
                e.rollback_alert?.reason || "bootloop_detected",
                ")."
              ] })
            ] }),
            /* @__PURE__ */ r("div", { className: "flex items-center gap-2 shrink-0 self-end sm:self-center", children: [
              /* @__PURE__ */ r(
                V,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (C) => {
                    C.stopPropagation(), _(!0);
                  },
                  className: "border-rose-500/40 bg-rose-950/40 text-rose-200 hover:bg-rose-900/60 hover:text-white shrink-0 h-8 px-2.5 text-xs",
                  children: "Inspect Diagnostics"
                }
              ),
              /* @__PURE__ */ r(
                V,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (C) => {
                    C.stopPropagation(), f(e.node_id);
                  },
                  className: "border-rose-500/40 bg-rose-950/40 text-rose-200 hover:bg-rose-900/60 hover:text-white shrink-0 h-8 px-2.5 text-xs allow-offline",
                  children: "Dismiss"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ r(
            Ir,
            {
              isOnline: g,
              lastSeen: e.last_seen,
              lastSeenFormatted: e.last_seen_formatted,
              children: [
                /* @__PURE__ */ r("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-ha-border", children: [
                  /* @__PURE__ */ r("div", { className: "grid grid-cols-2 gap-2 sm:flex sm:items-center sm:gap-2.5 w-full sm:w-auto", children: [
                    /* @__PURE__ */ r(
                      V,
                      {
                        variant: "outline",
                        size: "sm",
                        onClick: (C) => {
                          C.stopPropagation(), m("restart", e);
                        },
                        className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
                        children: [
                          /* @__PURE__ */ r(Vr, { className: "h-4 w-4 text-amber-400 shrink-0" }),
                          /* @__PURE__ */ r("span", { className: "truncate", children: "Restart" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ r(
                      V,
                      {
                        variant: "outline",
                        size: "sm",
                        onClick: (C) => {
                          C.stopPropagation(), m("rollback", e);
                        },
                        className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
                        children: [
                          /* @__PURE__ */ r(qn, { className: "h-4 w-4 text-sky-400 shrink-0" }),
                          /* @__PURE__ */ r("span", { className: "truncate", children: "Slot Rollback" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ r(
                      V,
                      {
                        variant: "outline",
                        size: "sm",
                        onClick: (C) => {
                          C.stopPropagation(), m("changelog", e, o);
                        },
                        className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2 allow-offline",
                        children: [
                          /* @__PURE__ */ r(Ce, { className: "h-4 w-4 text-ha-muted shrink-0" }),
                          /* @__PURE__ */ r("span", { className: "truncate", children: "Changelog" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ r(
                      V,
                      {
                        variant: "outline",
                        size: "sm",
                        onClick: (C) => {
                          C.stopPropagation(), m("terminal", e);
                        },
                        className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
                        title: "Open live on-demand diagnostic stream and bus sniffer",
                        children: [
                          /* @__PURE__ */ r(mt, { className: "h-4 w-4 text-emerald-400 shrink-0" }),
                          /* @__PURE__ */ r("span", { className: "truncate", children: "Live Terminal" })
                        ]
                      }
                    )
                  ] }),
                  e.ota_in_progress && /* @__PURE__ */ r(
                    V,
                    {
                      variant: "destructive",
                      size: "sm",
                      onClick: (C) => {
                        C.stopPropagation(), p(e.entry_id);
                      },
                      className: "h-10 sm:h-9 px-3 text-xs sm:text-sm bg-rose-600/20 text-rose-300 border border-rose-500/30 hover:bg-rose-600/40 flex items-center justify-center gap-1.5 w-full sm:w-auto",
                      children: [
                        /* @__PURE__ */ r(yn, { className: "h-4 w-4" }),
                        /* @__PURE__ */ r("span", { children: "Cancel OTA" })
                      ]
                    }
                  )
                ] }),
                v && /* @__PURE__ */ r(
                  ra,
                  {
                    node: e,
                    onClose: () => _(!1)
                  }
                ),
                /* @__PURE__ */ r(Ao, { node: e }),
                /* @__PURE__ */ r("div", { className: "pt-3 border-t border-ha-border overflow-visible", children: /* @__PURE__ */ r(
                  ta,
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
                    selectedVersion: o,
                    isSubmitting: n,
                    errorMessage: s,
                    onBrandChange: (C) => l(e.node_id, C),
                    onVersionChange: (C) => c(e.node_id, C),
                    onFlash: () => d(e),
                    onViewChangelog: (C) => m("changelog", e, C)
                  }
                ) })
              ]
            }
          )
        ] })
      ]
    }
  );
}, Bo = ({ candidates: e }) => {
  const t = w((l) => l.adoptCandidate), [a, o] = I(null), [n, s] = I(/* @__PURE__ */ new Set());
  if (!e || e.length === 0) return null;
  const i = async (l) => {
    o(l.entry_id);
    try {
      await t(l.entry_id) && s((d) => /* @__PURE__ */ new Set([...d, l.entry_id]));
    } finally {
      o(null);
    }
  };
  return /* @__PURE__ */ r("div", { className: "mb-6 space-y-2", children: e.map((l) => {
    const c = a === l.entry_id, d = n.has(l.entry_id);
    return /* @__PURE__ */ r(
      jr,
      {
        variant: "warning",
        icon: /* @__PURE__ */ r("div", { className: "p-2 rounded-lg bg-amber-500/20 text-amber-400", children: /* @__PURE__ */ r(St, { className: "h-4 w-4" }) }),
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
          V,
          {
            size: "sm",
            disabled: c || d,
            onClick: () => i(l),
            className: "text-xs bg-amber-600 hover:bg-amber-500 text-white shrink-0 font-medium flex items-center gap-1.5",
            children: [
              c ? /* @__PURE__ */ r(pe, { className: "h-3.5 w-3.5 animate-spin" }) : d ? /* @__PURE__ */ r(Ne, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
              /* @__PURE__ */ r("span", { children: d ? "Adopted" : c ? "Adopting..." : "Adopt into LinkerLabs" })
            ]
          }
        )
      },
      l.entry_id
    );
  }) });
}, Yt = ({
  open: e,
  onClose: t,
  title: a,
  description: o,
  icon: n,
  iconContainerClass: s = "bg-amber-500/10 text-amber-400 border border-amber-500/20",
  confirmLabel: i,
  confirmingLabel: l,
  confirmedLabel: c,
  confirmButtonClass: d = "bg-amber-600 hover:bg-amber-500 text-white",
  onConfirm: m
}) => {
  const [p, f] = I(!1), [u, b] = I(!1), v = () => {
    p || (b(!1), t());
  };
  return /* @__PURE__ */ r(
    At,
    {
      open: e,
      onOpenChange: v,
      size: "sm",
      icon: n,
      iconClassName: s,
      title: a,
      subtitle: o,
      footer: /* @__PURE__ */ r("div", { className: "flex items-center justify-end gap-2 w-full", children: [
        /* @__PURE__ */ r(
          V,
          {
            variant: "outline",
            size: "sm",
            disabled: p,
            onClick: v,
            className: "text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ r(
          V,
          {
            size: "sm",
            disabled: p || u,
            onClick: async () => {
              f(!0);
              try {
                await m(), b(!0), setTimeout(() => {
                  v();
                }, 1200);
              } finally {
                f(!1);
              }
            },
            className: `text-xs font-medium flex items-center gap-1.5 transition-colors ${d}`,
            children: [
              p ? /* @__PURE__ */ r(pe, { className: "h-3.5 w-3.5 animate-spin" }) : u ? /* @__PURE__ */ r(Ne, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
              /* @__PURE__ */ r("span", { children: u ? c : p ? l : i })
            ]
          }
        )
      ] })
    }
  );
};
var Eo = { "": ["<em>", "</em>"], _: ["<strong>", "</strong>"], "*": ["<strong>", "</strong>"], "~": ["<s>", "</s>"], "\n": ["<br />"], " ": ["<br />"], "-": ["<hr />"] };
function Xt(e) {
  return e.replace(RegExp("^" + (e.match(/^(\t| )+/) || "")[0], "gm"), "");
}
function ve(e) {
  return (e + "").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function pt(e, t) {
  var a, o, n, s, i, l = /((?:^|\n+)(?:\n---+|\* \*(?: \*)+)\n)|(?:^``` *(\w*)\n([\s\S]*?)\n```$)|((?:(?:^|\n+)(?:\t|  {2,}).+)+\n*)|((?:(?:^|\n)([>*+-]|\d+\.)\s+.*)+)|(?:!\[([^\]]*?)\]\(([^)]+?)\))|(\[)|(\](?:\(([^)]+?)\))?)|(?:(?:^|\n+)([^\s].*)\n(-{3,}|={3,})(?:\n+|$))|(?:(?:^|\n+)(#{1,6})\s*(.+)(?:\n+|$))|(?:`([^`].*?)`)|(  \n\n*|\n{2,}|__|\*\*|[_*]|~~)/gm, c = [], d = "", m = t || {}, p = 0;
  function f(b) {
    var v = Eo[b[1] || ""], _ = c[c.length - 1] == b;
    return v ? v[1] ? (_ ? c.pop() : c.push(b), v[0 | _]) : v[0] : b;
  }
  function u() {
    for (var b = ""; c.length; ) b += f(c[c.length - 1]);
    return b;
  }
  for (e = e.replace(/^\[(.+?)\]:\s*(.+)$/gm, function(b, v, _) {
    return m[v.toLowerCase()] = _, "";
  }).replace(/^\n+|\n+$/g, ""); n = l.exec(e); ) o = e.substring(p, n.index), p = l.lastIndex, a = n[0], o.match(/[^\\](\\\\)*\\$/) || ((i = n[3] || n[4]) ? a = '<pre class="code ' + (n[4] ? "poetry" : n[2].toLowerCase()) + '"><code' + (n[2] ? ' class="language-' + n[2].toLowerCase() + '"' : "") + ">" + Xt(ve(i).replace(/^\n+|\n+$/g, "")) + "</code></pre>" : (i = n[6]) ? (i.match(/\./) && (n[5] = n[5].replace(/^\d+/gm, "")), s = pt(Xt(n[5].replace(/^\s*[>*+.-]/gm, ""))), i == ">" ? i = "blockquote" : (i = i.match(/\./) ? "ol" : "ul", s = s.replace(/^(.*)(\n|$)/gm, "<li>$1</li>")), a = "<" + i + ">" + s + "</" + i + ">") : n[8] ? a = '<img src="' + ve(n[8]) + '" alt="' + ve(n[7]) + '">' : n[10] ? (d = d.replace("<a>", '<a href="' + ve(n[11] || m[o.toLowerCase()]) + '">'), a = u() + "</a>") : n[9] ? a = "<a>" : n[12] || n[14] ? a = "<" + (i = "h" + (n[14] ? n[14].length : n[13] > "=" ? 1 : 2)) + ">" + pt(n[12] || n[15], m) + "</" + i + ">" : n[16] ? a = "<code>" + ve(n[16]) + "</code>" : (n[17] || n[1]) && (a = f(n[17] || "--"))), d += o, d += a;
  return (d + e.substring(p) + u()).replace(/^\n+|\n+$/g, "");
}
const Oo = () => {
  const e = w((_) => _.activeModal), t = w((_) => _.setActiveModal), a = w((_) => _.restartNode), o = w((_) => _.rollbackNode), n = w((_) => _.getReleaseNotes), s = w((_) => _.selectedBrands), i = w((_) => _.selectedVersions), [l, c] = I(!1), [d, m] = I(null), p = e.node, f = e.type !== null && p !== null, u = e.targetVersion || (p ? i[p.node_id] : void 0) || p?.latest_version || p?.installed_version, b = le(() => d ? pt(d) : "", [d]);
  G(() => {
    if (e.type === "changelog" && p) {
      c(!0);
      const _ = e.targetVersion || i[p.node_id] || p.latest_version || p.installed_version, k = s[p.node_id] || p.brand;
      n(_, k).then((g) => {
        m(
          g || "No release notes available for this version."
        );
      }).finally(() => c(!1));
    } else
      m(null);
  }, [
    e.type,
    e.targetVersion,
    p,
    i,
    s,
    n
  ]);
  const v = () => {
    t(null);
  };
  return !f || !p ? null : /* @__PURE__ */ r(H, { children: [
    /* @__PURE__ */ r(
      Yt,
      {
        open: e.type === "restart",
        onClose: v,
        icon: /* @__PURE__ */ r(Vr, { className: "h-5 w-5" }),
        iconContainerClass: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
        title: `Restart Controller (${p.mac_suffix})?`,
        description: /* @__PURE__ */ r(H, { children: [
          "This triggers a software reboot of ",
          /* @__PURE__ */ r("strong", { children: p.name }),
          " on IP",
          " ",
          p.host,
          ". HVAC communication will momentarily pause and resume in ~5 seconds."
        ] }),
        confirmLabel: "Confirm Restart",
        confirmingLabel: "Rebooting...",
        confirmedLabel: "Reboot Signal Sent",
        confirmButtonClass: "bg-amber-600 hover:bg-amber-500 text-white",
        onConfirm: async () => {
          await a(p.entry_id);
        }
      }
    ),
    /* @__PURE__ */ r(
      Yt,
      {
        open: e.type === "rollback",
        onClose: v,
        icon: /* @__PURE__ */ r(Ge, { className: "h-5 w-5" }),
        iconContainerClass: "bg-rose-500/10 text-rose-400 border border-rose-500/20",
        title: "Rollback Active Boot Partition?",
        description: /* @__PURE__ */ r(H, { children: [
          "The controller will immediately toggle its active partition from",
          " ",
          /* @__PURE__ */ r("span", { className: "font-mono text-sky-400 font-semibold", children: p.active_slot }),
          " ",
          "to the alternate slot",
          " ",
          /* @__PURE__ */ r("span", { className: "font-mono text-sky-400 font-semibold", children: p.active_slot === "ota_0" ? "ota_1" : "ota_0" }),
          ". Use this if a recent firmware or brand change resulted in communication errors."
        ] }),
        confirmLabel: "Execute Rollback",
        confirmingLabel: "Toggling Slot...",
        confirmedLabel: "Partition Toggled",
        confirmButtonClass: "bg-rose-600 hover:bg-rose-500 text-white",
        onConfirm: async () => {
          await o(p.entry_id);
        }
      }
    ),
    e.type === "changelog" && /* @__PURE__ */ r(
      At,
      {
        open: !0,
        onOpenChange: v,
        size: "lg",
        icon: /* @__PURE__ */ r(Ce, { className: "h-5 w-5 text-sky-400" }),
        title: "Firmware Changelog",
        badge: u ? /* @__PURE__ */ r("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-400 border border-sky-500/30 font-medium", children: u }) : void 0,
        subtitle: "Official release notes and differential update summary from GitHub Releases.",
        footer: /* @__PURE__ */ r(
          V,
          {
            variant: "outline",
            size: "sm",
            onClick: v,
            className: "text-xs border-ha-border bg-ha-card text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle",
            children: "Close"
          }
        ),
        children: /* @__PURE__ */ r("div", { className: "prose-ha p-3 sm:p-4 rounded-lg bg-ha-bg border border-ha-border select-text shadow-inner", children: l ? /* @__PURE__ */ r("div", { className: "flex items-center justify-center p-8 gap-2 text-ha-muted", children: [
          /* @__PURE__ */ r(pe, { className: "h-4 w-4 animate-spin text-sky-400" }),
          /* @__PURE__ */ r("span", { children: "Loading release notes..." })
        ] }) : d ? /* @__PURE__ */ r("div", { dangerouslySetInnerHTML: { __html: b } }) : /* @__PURE__ */ r("span", { className: "text-ha-muted italic", children: "No release notes available for this version." }) })
      }
    )
  ] });
};
function jo(e = /* @__PURE__ */ new Date()) {
  const t = (a, o = 2) => String(a).padStart(o, "0");
  return `${t(e.getHours())}:${t(e.getMinutes())}:${t(e.getSeconds())}.${t(e.getMilliseconds(), 3)}`;
}
const Uo = () => {
  const { activeModal: e, setActiveModal: t, subscribeTerminal: a, sendTerminalData: o } = w(), n = e.type === "terminal" ? e.node : null, s = e.type === "terminal" && n !== null, [i, l] = I([]), [c, d] = I("connecting"), [m, p] = I(""), [f, u] = I(!0), [b, v] = I(!1), [_, k] = I(""), [g, h] = I(!1), S = xe(null);
  G(() => {
    if (!s || !n) return;
    l([]), d("connecting"), p("");
    let $, M = !0;
    return a(
      n.entry_id,
      (L) => {
        M && l((T) => [...T.slice(-499), L]);
      },
      (L) => {
        M && l(L);
      },
      (L, T) => {
        M && (d(L), T && p(T));
      }
    ).then((L) => {
      M ? $ = L : L();
    }), () => {
      M = !1, $ && $();
    };
  }, [s, n, a]), G(() => {
    f && S.current && (S.current.scrollTop = S.current.scrollHeight);
  }, [i, f]);
  const C = () => {
    if (!S.current) return;
    const { scrollTop: $, scrollHeight: M, clientHeight: L } = S.current, T = M - $ - L < 40;
    T !== f && u(T);
  }, y = () => {
    t(null);
  }, F = () => {
    if (i.length === 0) return;
    const $ = i.map((M) => `[${M.timestamp}] ${M.text}`).join(`
`);
    navigator.clipboard.writeText($), v(!0), setTimeout(() => v(!1), 2e3);
  }, P = () => {
    l([]);
  }, U = vt(
    async ($) => {
      const M = ($ ?? _).trim();
      if (!(!M || !n || g)) {
        h(!0);
        try {
          const L = jo();
          l((T) => [
            ...T.slice(-499),
            { timestamp: L, text: `> ${M}`, level: "tx" }
          ]), await o(n.entry_id, M), $ || k("");
        } finally {
          h(!1);
        }
      }
    },
    [_, n, g, o]
  );
  return !s || !n ? null : /* @__PURE__ */ r(
    At,
    {
      open: !0,
      onOpenChange: y,
      size: "xl",
      icon: /* @__PURE__ */ r(mt, { className: "h-5 w-5" }),
      iconClassName: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      title: /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ r("span", { children: "Diagnostic Stream" }),
        /* @__PURE__ */ r("span", { className: "font-mono text-xs font-normal text-ha-muted hidden sm:inline", children: [
          "(",
          n.name || "OpenHVAC",
          " • ",
          n.host,
          ":8888)"
        ] })
      ] }),
      subtitle: "On-demand raw diagnostic TCP stream and RS-485/UART bus monitor",
      headerActions: /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2", children: [
        /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-mono border border-ha-border bg-ha-card-subtle", children: [
          c === "connected" && /* @__PURE__ */ r(H, { children: [
            /* @__PURE__ */ r("span", { className: "relative flex h-2 w-2", children: [
              /* @__PURE__ */ r("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }),
              /* @__PURE__ */ r("span", { className: "relative inline-flex rounded-full h-2 w-2 bg-emerald-500" })
            ] }),
            /* @__PURE__ */ r("span", { className: "text-emerald-400 text-[11px] sm:text-xs", children: "Online" })
          ] }),
          (c === "connecting" || c === "reconnecting") && /* @__PURE__ */ r(H, { children: [
            /* @__PURE__ */ r(pe, { className: "h-3 w-3 animate-spin text-amber-400" }),
            /* @__PURE__ */ r("span", { className: "text-amber-400 capitalize text-[11px] sm:text-xs", children: [
              c,
              "..."
            ] })
          ] }),
          c === "disconnected" && /* @__PURE__ */ r(H, { children: [
            /* @__PURE__ */ r(Qt, { className: "h-2 w-2 text-ha-muted" }),
            /* @__PURE__ */ r("span", { className: "text-ha-muted text-[11px] sm:text-xs", children: "Disconnected" })
          ] }),
          c === "error" && /* @__PURE__ */ r(H, { children: [
            /* @__PURE__ */ r(Qt, { className: "h-2 w-2 text-rose-500" }),
            /* @__PURE__ */ r("span", { className: "text-rose-400 text-[11px] sm:text-xs", title: m, children: "Error" })
          ] })
        ] }),
        /* @__PURE__ */ r(
          V,
          {
            variant: "outline",
            size: "sm",
            onClick: F,
            disabled: i.length === 0,
            className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1.5",
            title: "Copy console logs to clipboard",
            children: b ? /* @__PURE__ */ r(H, { children: [
              /* @__PURE__ */ r(Ne, { className: "h-3.5 w-3.5 text-emerald-400" }),
              /* @__PURE__ */ r("span", { className: "text-emerald-400 hidden sm:inline", children: "Copied" })
            ] }) : /* @__PURE__ */ r(H, { children: [
              /* @__PURE__ */ r(Dr, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ r("span", { className: "hidden sm:inline", children: "Copy" })
            ] })
          }
        ),
        /* @__PURE__ */ r(
          V,
          {
            variant: "outline",
            size: "sm",
            onClick: P,
            disabled: i.length === 0,
            className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1.5",
            title: "Clear terminal buffer",
            children: [
              /* @__PURE__ */ r(io, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ r("span", { className: "hidden sm:inline", children: "Clear" })
            ]
          }
        ),
        /* @__PURE__ */ r(
          V,
          {
            variant: "outline",
            size: "sm",
            onClick: () => u(($) => !$),
            className: `h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1.5 ${f ? "bg-ha-card-subtle text-sky-400 border-sky-500/30" : "bg-ha-card text-ha-muted hover:bg-ha-card-subtle hover:text-ha-text"}`,
            title: "Toggle sticky auto-scroll",
            children: [
              /* @__PURE__ */ r(xn, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ r("span", { className: "hidden sm:inline", children: f ? "Follow ON" : "Follow OFF" })
            ]
          }
        )
      ] }),
      footer: /* @__PURE__ */ r("div", { className: "w-full space-y-2", children: [
        /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs", children: [
          /* @__PURE__ */ r("span", { className: "text-ha-muted select-none text-[11px] sm:text-xs", children: "Quick commands:" }),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: () => U("status"),
              className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/40 text-ha-text border border-ha-border font-mono text-[11px] transition-colors",
              children: "status"
            }
          ),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: () => U("reboot"),
              className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/40 text-ha-text border border-ha-border font-mono text-[11px] transition-colors",
              children: "reboot"
            }
          ),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: () => U("info"),
              className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/40 text-ha-text border border-ha-border font-mono text-[11px] transition-colors",
              children: "info"
            }
          )
        ] }),
        /* @__PURE__ */ r(
          "form",
          {
            onSubmit: ($) => {
              $.preventDefault(), U();
            },
            className: "flex items-center gap-2",
            children: [
              /* @__PURE__ */ r("div", { className: "relative flex-1 min-w-0", children: [
                /* @__PURE__ */ r("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-ha-muted font-mono text-sm select-none", children: ">" }),
                /* @__PURE__ */ r(
                  "input",
                  {
                    type: "text",
                    value: _,
                    onChange: ($) => k($.target.value),
                    placeholder: "Type command (e.g. status) and press Enter...",
                    disabled: c !== "connected" || g,
                    className: "w-full pl-7 pr-3 py-2 bg-ha-bg border border-ha-border rounded-lg text-xs font-mono text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-ha-primary focus:ring-1 focus:ring-ha-primary/30 disabled:opacity-50"
                  }
                )
              ] }),
              /* @__PURE__ */ r(
                V,
                {
                  type: "submit",
                  size: "sm",
                  disabled: c !== "connected" || !_.trim() || g,
                  className: "h-9 px-3 sm:px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium rounded-lg shrink-0 flex items-center gap-1.5",
                  children: [
                    g ? /* @__PURE__ */ r(pe, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ r(ro, { className: "h-3.5 w-3.5" }),
                    /* @__PURE__ */ r("span", { className: "hidden sm:inline", children: "Send" })
                  ]
                }
              )
            ]
          }
        )
      ] }),
      children: /* @__PURE__ */ r(
        "div",
        {
          ref: S,
          onScroll: C,
          className: "my-1 sm:my-2 flex-1 overflow-y-auto max-h-[50vh] sm:max-h-[58vh] min-h-[220px] sm:min-h-[340px] bg-ha-bg border border-ha-border text-ha-text rounded-lg p-2.5 sm:p-3 font-mono text-xs leading-relaxed select-text shadow-inner",
          children: i.length === 0 ? /* @__PURE__ */ r("div", { className: "h-full flex flex-col items-center justify-center text-ha-muted py-12 sm:py-16", children: c === "connecting" ? /* @__PURE__ */ r(H, { children: [
            /* @__PURE__ */ r(pe, { className: "h-6 w-6 animate-spin text-amber-400 mb-2" }),
            /* @__PURE__ */ r("p", { children: [
              "Connecting to ",
              n.host,
              ":8888..."
            ] }),
            /* @__PURE__ */ r("p", { className: "text-[11px] text-ha-muted/70 mt-1", children: "Opening raw TCP diagnostic stream socket on demand" })
          ] }) : /* @__PURE__ */ r(H, { children: [
            /* @__PURE__ */ r(mt, { className: "h-8 w-8 text-ha-muted/70 mb-2" }),
            /* @__PURE__ */ r("p", { children: "Stream connected. Awaiting HVAC frames or telemetry..." })
          ] }) }) : /* @__PURE__ */ r("div", { className: "space-y-0.5", children: i.map(($, M) => {
            let L = "text-ha-text";
            return $.level === "rx" ? L = "text-emerald-400" : $.level === "tx" ? L = "text-cyan-400" : $.level === "error" ? L = "text-rose-400 font-semibold" : $.level === "warn" ? L = "text-amber-400" : $.level === "system" && (L = "text-purple-400"), /* @__PURE__ */ r(
              "div",
              {
                className: "flex items-start gap-2 py-0.5 hover:bg-ha-card-subtle/50 rounded px-1",
                children: [
                  /* @__PURE__ */ r("span", { className: "text-ha-muted/70 select-none shrink-0 font-mono text-[11px]", children: $.timestamp }),
                  /* @__PURE__ */ r("span", { className: `break-all ${L}`, children: $.text })
                ]
              },
              M
            );
          }) })
        }
      )
    }
  );
}, aa = ({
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
), Io = () => {
  const e = w((x) => x.fleetNodes), t = w((x) => x.unmanagedCandidates), a = w((x) => x.isRefreshing), o = w((x) => x.expandedNodes), n = w((x) => x.searchQuery), s = w((x) => x.filterStatus), i = w((x) => x.selectedBrands), l = w((x) => x.selectedVersions), c = w((x) => x.submitting), d = w((x) => x.errors), m = w((x) => x.setSearchQuery), p = w((x) => x.setFilterStatus), f = w((x) => x.expandAll), u = w((x) => x.collapseAll), b = w((x) => x.subscribeFleet), v = w((x) => x.refreshFleet), _ = w((x) => x.probeNode), k = w((x) => x.toggleAccordion), g = w((x) => x.setSelectedBrand), h = w((x) => x.setSelectedVersion), S = w((x) => x.flashNode), C = w((x) => x.batchFlash), y = w((x) => x.mockAllUpdatesAvailable), F = w((x) => x.toggleMockAllUpdates), P = xe(null);
  G(() => {
    let x;
    return b().then((B) => {
      x = B;
    }), _(), () => {
      x && x();
    };
  }, [b, _]), G(() => {
    const x = P.current;
    if (!x) return;
    let B = x.querySelector("ha-menu-button");
    B || (B = document.createElement("ha-menu-button"), x.appendChild(B));
    const E = w.getState().hass;
    E && (B.hass = E);
  }, []);
  const U = le(() => {
    const x = n.toLowerCase().trim();
    return e.filter((B) => {
      if (s === "online" && B.is_online === !1 || s === "offline" && B.is_online !== !1 || s === "outdated" && !Kt(B, void 0, y))
        return !1;
      if (x) {
        const E = (B.name || "").toLowerCase().includes(x), Y = (B.area || "").toLowerCase().includes(x), Z = (B.host || "").toLowerCase().includes(x), J = (B.mac || "").toLowerCase().includes(x), Ze = (B.brand || "").toLowerCase().includes(x), Qe = (B.mac_suffix || "").toLowerCase().includes(x);
        return E || Y || Z || J || Ze || Qe;
      }
      return !0;
    });
  }, [e, n, s, y]), $ = e.length, M = e.filter((x) => x.is_online !== !1).length, L = $ - M, T = e.filter(
    (x) => Kt(x, void 0, y)
  ).length, ae = e.length > 0 && o.size === e.length;
  return /* @__PURE__ */ r("div", { className: "h-full w-full flex flex-col bg-ha-bg text-ha-text font-sans selection:bg-sky-500/30 overflow-hidden", children: [
    /* @__PURE__ */ r(Oo, {}),
    /* @__PURE__ */ r(Uo, {}),
    /* @__PURE__ */ r("header", { className: "shrink-0 flex items-center justify-between border-b border-ha-border bg-ha-card px-4 sm:px-6 lg:px-8 py-3.5 shadow-sm z-10", children: [
      /* @__PURE__ */ r("div", { className: "flex items-center gap-3.5", children: [
        /* @__PURE__ */ r(
          "div",
          {
            ref: P,
            className: "flex items-center md:hidden"
          }
        ),
        /* @__PURE__ */ r("div", { className: "h-10 w-10 rounded-xl bg-ha-card-subtle border border-ha-border flex items-center justify-center p-2 shrink-0 shadow-inner", children: /* @__PURE__ */ r(aa, { className: "h-5 w-auto" }) }),
        /* @__PURE__ */ r("div", { children: [
          /* @__PURE__ */ r("h1", { className: "text-lg sm:text-xl font-bold text-ha-text tracking-tight", children: "LinkerLabs Firmware Supervisory" }),
          /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted hidden sm:block", children: "OpenHVAC controller fleet & differential firmware manager" })
        ] })
      ] }),
      /* @__PURE__ */ r("div", { className: "flex items-center gap-2.5", children: [
        T > 0 && /* @__PURE__ */ r(
          V,
          {
            size: "sm",
            onClick: () => C(),
            className: "hidden md:flex text-sm bg-amber-600 hover:bg-amber-500 text-white font-medium items-center gap-2 h-9 px-3.5",
            children: [
              /* @__PURE__ */ r(Ct, { className: "h-4 w-4" }),
              /* @__PURE__ */ r("span", { children: [
                "Update All (",
                T,
                ")"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ r(
          V,
          {
            variant: "outline",
            size: "sm",
            disabled: a,
            onClick: () => v(),
            className: "flex items-center gap-2 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle h-9 px-3.5",
            children: [
              /* @__PURE__ */ r(
                Hr,
                {
                  className: `h-4 w-4 text-sky-400 ${a ? "animate-spin" : ""}`
                }
              ),
              /* @__PURE__ */ r("span", { className: "hidden sm:inline", children: a ? "Checking Fleet..." : "Refresh" })
            ]
          }
        ),
        /* @__PURE__ */ r(
          V,
          {
            variant: "outline",
            size: "sm",
            onClick: () => F(),
            className: `flex items-center gap-1.5 text-xs border h-9 px-3 transition ${y ? "bg-amber-500/20 text-amber-300 border-amber-500/50" : "border-ha-border bg-ha-card text-ha-muted hover:text-ha-text"}`,
            title: "Dev: Simulate pending updates on all entities for cosmetic testing",
            children: [
              /* @__PURE__ */ r(kn, { className: "h-4 w-4 text-amber-400" }),
              /* @__PURE__ */ r("span", { className: "hidden lg:inline", children: [
                "Mock Updates: ",
                y ? "ON" : "OFF"
              ] })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ r("main", { className: "flex-1 w-full overflow-y-auto overflow-x-hidden p-3 sm:p-5 lg:p-8 space-y-3.5 sm:space-y-5 pb-24 sm:pb-32", children: [
      /* @__PURE__ */ r(Ho, {}),
      /* @__PURE__ */ r(Bo, { candidates: t }),
      /* @__PURE__ */ r(
        Se,
        {
          padding: "sm",
          className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3",
          children: [
            /* @__PURE__ */ r("div", { className: "relative flex-1 min-w-[220px]", children: [
              /* @__PURE__ */ r(eo, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ha-muted" }),
              /* @__PURE__ */ r(
                "input",
                {
                  type: "text",
                  value: n,
                  onChange: (x) => m(x.target.value),
                  placeholder: "Search controllers...",
                  className: "w-full pl-10 pr-3.5 py-2 text-sm bg-ha-bg border border-ha-border rounded-lg text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-sky-500/50"
                }
              )
            ] }),
            /* @__PURE__ */ r("div", { className: "flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 select-none", children: [
              /* @__PURE__ */ r(
                Fe,
                {
                  id: "all",
                  label: "All",
                  count: $,
                  active: s === "all",
                  onClick: p
                }
              ),
              /* @__PURE__ */ r(
                Fe,
                {
                  id: "outdated",
                  label: "Updates",
                  count: T,
                  active: s === "outdated",
                  onClick: p
                }
              ),
              /* @__PURE__ */ r(
                Fe,
                {
                  id: "online",
                  label: "Online",
                  count: M,
                  active: s === "online",
                  onClick: p
                }
              ),
              /* @__PURE__ */ r(
                Fe,
                {
                  id: "offline",
                  label: "Offline",
                  count: L,
                  active: s === "offline",
                  onClick: p
                }
              ),
              /* @__PURE__ */ r("div", { className: "h-5 w-px bg-ha-border mx-1 shrink-0" }),
              /* @__PURE__ */ r(
                V,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: ae ? u : f,
                  className: "h-8 px-2.5 text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-white shrink-0 flex items-center gap-1.5",
                  children: ae ? /* @__PURE__ */ r(H, { children: [
                    /* @__PURE__ */ r(Mn, { className: "h-4 w-4" }),
                    /* @__PURE__ */ r("span", { className: "hidden md:inline", children: "Collapse" })
                  ] }) : /* @__PURE__ */ r(H, { children: [
                    /* @__PURE__ */ r(Nt, { className: "h-4 w-4" }),
                    /* @__PURE__ */ r("span", { className: "hidden md:inline", children: "Expand" })
                  ] })
                }
              )
            ] })
          ]
        }
      ),
      U.length === 0 ? /* @__PURE__ */ r("div", { className: "text-center py-16 border border-dashed border-ha-border rounded-xl bg-ha-card/40 p-8", children: [
        /* @__PURE__ */ r(Ke, { className: "h-10 w-10 text-ha-muted mx-auto mb-3 opacity-50" }),
        /* @__PURE__ */ r("p", { className: "text-base font-medium text-ha-text", children: "No matching OpenHVAC controllers found" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted mt-1", children: "Try adjusting your search query or filter status." })
      ] }) : /* @__PURE__ */ r("div", { className: "space-y-4", children: U.map((x) => /* @__PURE__ */ r(
        Vo,
        {
          node: x,
          isExpanded: o.has(x.node_id),
          selectedBrand: i[x.node_id] || x.brand,
          selectedVersion: l[x.node_id] || x.latest_version || x.installed_version,
          isSubmitting: !!c[x.node_id],
          errorMessage: d[x.node_id],
          onToggle: k,
          onBrandChange: g,
          onVersionChange: h,
          onFlash: S
        },
        x.node_id
      )) })
    ] })
  ] });
}, na = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}.\\!container{width:100%!important}.container{width:100%}@media(min-width:640px){.\\!container{max-width:640px!important}.container{max-width:640px}}@media(min-width:768px){.\\!container{max-width:768px!important}.container{max-width:768px}}@media(min-width:1024px){.\\!container{max-width:1024px!important}.container{max-width:1024px}}@media(min-width:1280px){.\\!container{max-width:1280px!important}.container{max-width:1280px}}@media(min-width:1536px){.\\!container{max-width:1536px!important}.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.inset-0{inset:0}.left-0{left:0}.left-3{left:.75rem}.left-3\\.5{left:.875rem}.right-2\\.5{right:.625rem}.right-3{right:.75rem}.top-1\\/2{top:50%}.top-3{top:.75rem}.top-full{top:100%}.z-10{z-index:10}.z-50{z-index:50}.col-span-2{grid-column:span 2 / span 2}.m-0{margin:0}.m-2{margin:.5rem}.-mx-1{margin-left:-.25rem;margin-right:-.25rem}.mx-1{margin-left:.25rem;margin-right:.25rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-auto{margin-top:auto;margin-bottom:auto}.-mr-1{margin-right:-.25rem}.mb-0\\.5{margin-bottom:.125rem}.mb-1{margin-bottom:.25rem}.mb-1\\.5{margin-bottom:.375rem}.mb-2{margin-bottom:.5rem}.mb-2\\.5{margin-bottom:.625rem}.mb-3{margin-bottom:.75rem}.mb-4{margin-bottom:1rem}.mb-6{margin-bottom:1.5rem}.ml-1\\.5{margin-left:.375rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.mr-1{margin-right:.25rem}.mr-1\\.5{margin-right:.375rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-1\\.5{margin-top:.375rem}.mt-6{margin-top:1.5rem}.line-clamp-2{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}.block{display:block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.h-10{height:2.5rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-7{height:1.75rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-full{height:100%}.h-px{height:1px}.max-h-64{max-height:16rem}.max-h-\\[50vh\\]{max-height:50vh}.max-h-\\[calc\\(100dvh-1\\.5rem\\)\\]{max-height:calc(100dvh - 1.5rem)}.max-h-\\[calc\\(100vh-1\\.5rem\\)\\]{max-height:calc(100vh - 1.5rem)}.min-h-0{min-height:0px}.min-h-\\[220px\\]{min-height:220px}.min-h-full{min-height:100%}.min-h-screen{min-height:100vh}.w-10{width:2.5rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-5{width:1.25rem}.w-6{width:1.5rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-auto{width:auto}.w-full{width:100%}.w-px{width:1px}.min-w-0{min-width:0px}.min-w-\\[220px\\]{min-width:220px}.min-w-\\[8rem\\]{min-width:8rem}.max-w-2xl{max-width:42rem}.max-w-4xl{max-width:56rem}.max-w-6xl{max-width:72rem}.max-w-\\[70\\%\\]{max-width:70%}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-sm{max-width:24rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-help{cursor:help}.cursor-not-allowed{cursor:not-allowed}.cursor-pointer{cursor:pointer}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-text{-webkit-user-select:text;-moz-user-select:text;user-select:text}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.items-baseline{align-items:baseline}.items-stretch{align-items:stretch}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-3\\.5{gap:.875rem}.gap-x-4{-moz-column-gap:1rem;column-gap:1rem}.gap-y-1{row-gap:.25rem}.space-y-0\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.125rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.125rem * var(--tw-space-y-reverse))}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-2\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.625rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.625rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-3\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.875rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.875rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.self-start{align-self:flex-start}.self-end{align-self:flex-end}.self-center{align-self:center}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overflow-x-hidden{overflow-x:hidden}.overscroll-contain{overscroll-behavior:contain}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre-wrap{white-space:pre-wrap}.break-all{word-break:break-all}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:1rem}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-xl{border-radius:.75rem}.border{border-width:1px}.border-b{border-bottom-width:1px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-amber-500\\/20{border-color:#f59e0b33}.border-amber-500\\/25{border-color:#f59e0b40}.border-amber-500\\/30{border-color:#f59e0b4d}.border-amber-500\\/40{border-color:#f59e0b66}.border-amber-500\\/50{border-color:#f59e0b80}.border-border{border-color:var(--ha-card-border)}.border-cyan-500\\/30{border-color:#06b6d44d}.border-emerald-500\\/20{border-color:#10b98133}.border-emerald-500\\/25{border-color:#10b98140}.border-emerald-500\\/30{border-color:#10b9814d}.border-fuchsia-500\\/25{border-color:#d946ef40}.border-fuchsia-500\\/30{border-color:#d946ef4d}.border-ha-border{border-color:var(--ha-card-border)}.border-indigo-500\\/30{border-color:#6366f14d}.border-purple-500\\/20{border-color:#a855f733}.border-rose-500\\/20{border-color:#f43f5e33}.border-rose-500\\/30{border-color:#f43f5e4d}.border-rose-500\\/40{border-color:#f43f5e66}.border-rose-900\\/50{border-color:#88133780}.border-sky-500\\/25{border-color:#0ea5e940}.border-sky-500\\/30{border-color:#0ea5e94d}.border-sky-500\\/40{border-color:#0ea5e966}.border-slate-700{--tw-border-opacity: 1;border-color:rgb(51 65 85 / var(--tw-border-opacity, 1))}.border-slate-800{--tw-border-opacity: 1;border-color:rgb(30 41 59 / var(--tw-border-opacity, 1))}.border-transparent{border-color:transparent}.border-violet-500\\/30{border-color:#8b5cf64d}.border-white\\/\\[0\\.04\\]{border-color:#ffffff0a}.border-white\\/\\[0\\.05\\]{border-color:#ffffff0d}.border-white\\/\\[0\\.06\\]{border-color:#ffffff0f}.border-white\\/\\[0\\.08\\]{border-color:#ffffff14}.bg-amber-400{--tw-bg-opacity: 1;background-color:rgb(251 191 36 / var(--tw-bg-opacity, 1))}.bg-amber-500{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.bg-amber-500\\/10{background-color:#f59e0b1a}.bg-amber-500\\/15{background-color:#f59e0b26}.bg-amber-500\\/20{background-color:#f59e0b33}.bg-amber-600{--tw-bg-opacity: 1;background-color:rgb(217 119 6 / var(--tw-bg-opacity, 1))}.bg-black\\/80{background-color:#000c}.bg-card{background-color:var(--ha-card)}.bg-cyan-500\\/10{background-color:#06b6d41a}.bg-destructive{background-color:var(--ha-error)}.bg-emerald-400{--tw-bg-opacity: 1;background-color:rgb(52 211 153 / var(--tw-bg-opacity, 1))}.bg-emerald-500{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.bg-emerald-500\\/10{background-color:#10b9811a}.bg-emerald-500\\/15{background-color:#10b98126}.bg-emerald-600{--tw-bg-opacity: 1;background-color:rgb(5 150 105 / var(--tw-bg-opacity, 1))}.bg-fuchsia-500\\/10{background-color:#d946ef1a}.bg-fuchsia-500\\/15{background-color:#d946ef26}.bg-ha-bg{background-color:var(--ha-bg)}.bg-ha-border{background-color:var(--ha-card-border)}.bg-ha-card{background-color:var(--ha-card)}.bg-ha-card-subtle{background-color:var(--ha-card-subtle)}.bg-ha-muted{background-color:var(--ha-text-secondary)}.bg-ha-primary{background-color:var(--ha-primary)}.bg-indigo-500\\/10{background-color:#6366f11a}.bg-primary{background-color:var(--ha-primary)}.bg-purple-500\\/10{background-color:#a855f71a}.bg-rose-400{--tw-bg-opacity: 1;background-color:rgb(251 113 133 / var(--tw-bg-opacity, 1))}.bg-rose-500{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.bg-rose-500\\/10{background-color:#f43f5e1a}.bg-rose-500\\/15{background-color:#f43f5e26}.bg-rose-500\\/20{background-color:#f43f5e33}.bg-rose-600{--tw-bg-opacity: 1;background-color:rgb(225 29 72 / var(--tw-bg-opacity, 1))}.bg-rose-600\\/20{background-color:#e11d4833}.bg-rose-950\\/40{background-color:#4c051966}.bg-rose-950\\/60{background-color:#4c051999}.bg-secondary{background-color:var(--ha-card-subtle)}.bg-sky-400{--tw-bg-opacity: 1;background-color:rgb(56 189 248 / var(--tw-bg-opacity, 1))}.bg-sky-500{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.bg-sky-500\\/10{background-color:#0ea5e91a}.bg-sky-500\\/15{background-color:#0ea5e926}.bg-sky-600{--tw-bg-opacity: 1;background-color:rgb(2 132 199 / var(--tw-bg-opacity, 1))}.bg-slate-800{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.bg-slate-900{--tw-bg-opacity: 1;background-color:rgb(15 23 42 / var(--tw-bg-opacity, 1))}.bg-slate-950{--tw-bg-opacity: 1;background-color:rgb(2 6 23 / var(--tw-bg-opacity, 1))}.bg-teal-500\\/10{background-color:#14b8a61a}.bg-transparent{background-color:transparent}.bg-violet-500\\/10{background-color:#8b5cf61a}.bg-white\\/20{background-color:#fff3}.bg-gradient-to-br{background-image:linear-gradient(to bottom right,var(--tw-gradient-stops))}.from-amber-500\\/10{--tw-gradient-from: rgb(245 158 11 / .1) var(--tw-gradient-from-position);--tw-gradient-to: rgb(245 158 11 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.via-ha-card{--tw-gradient-to: rgb(255 255 255 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--ha-card) var(--tw-gradient-via-position), var(--tw-gradient-to)}.to-ha-card{--tw-gradient-to: var(--ha-card) var(--tw-gradient-to-position)}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1{padding:.25rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-2\\.5{padding:.625rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-6{padding:1.5rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-8{padding-left:2rem;padding-right:2rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-12{padding-top:3rem;padding-bottom:3rem}.py-16{padding-top:4rem;padding-bottom:4rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-2\\.5{padding-top:.625rem;padding-bottom:.625rem}.py-3\\.5{padding-top:.875rem;padding-bottom:.875rem}.pb-1{padding-bottom:.25rem}.pb-24{padding-bottom:6rem}.pb-3{padding-bottom:.75rem}.pl-10{padding-left:2.5rem}.pl-3{padding-left:.75rem}.pl-7{padding-left:1.75rem}.pr-1{padding-right:.25rem}.pr-3{padding-right:.75rem}.pr-3\\.5{padding-right:.875rem}.pr-8{padding-right:2rem}.pt-0{padding-top:0}.pt-0\\.5{padding-top:.125rem}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.font-sans{font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-\\[9px\\]{font-size:9px}.text-base{font-size:1rem;line-height:1.5rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xs{font-size:.75rem;line-height:1rem}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.capitalize{text-transform:capitalize}.italic{font-style:italic}.leading-none{line-height:1}.leading-relaxed{line-height:1.625}.tracking-tight{letter-spacing:-.025em}.tracking-wide{letter-spacing:.025em}.tracking-wider{letter-spacing:.05em}.text-amber-100{--tw-text-opacity: 1;color:rgb(254 243 199 / var(--tw-text-opacity, 1))}.text-amber-200{--tw-text-opacity: 1;color:rgb(253 230 138 / var(--tw-text-opacity, 1))}.text-amber-300{--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.text-amber-400{--tw-text-opacity: 1;color:rgb(251 191 36 / var(--tw-text-opacity, 1))}.text-card-foreground{color:var(--ha-text-primary)}.text-cyan-400{--tw-text-opacity: 1;color:rgb(34 211 238 / var(--tw-text-opacity, 1))}.text-destructive-foreground{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.text-emerald-300{--tw-text-opacity: 1;color:rgb(110 231 183 / var(--tw-text-opacity, 1))}.text-emerald-400{--tw-text-opacity: 1;color:rgb(52 211 153 / var(--tw-text-opacity, 1))}.text-foreground{color:var(--ha-text-primary)}.text-fuchsia-300{--tw-text-opacity: 1;color:rgb(240 171 252 / var(--tw-text-opacity, 1))}.text-fuchsia-400{--tw-text-opacity: 1;color:rgb(232 121 249 / var(--tw-text-opacity, 1))}.text-fuchsia-400\\/80{color:#e879f9cc}.text-ha-muted{color:var(--ha-text-secondary)}.text-ha-primary{color:var(--ha-primary)}.text-ha-text{color:var(--ha-text-primary)}.text-indigo-300{--tw-text-opacity: 1;color:rgb(165 180 252 / var(--tw-text-opacity, 1))}.text-muted-foreground{color:var(--ha-text-secondary)}.text-primary{color:var(--ha-primary)}.text-primary-foreground{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.text-purple-300{--tw-text-opacity: 1;color:rgb(216 180 254 / var(--tw-text-opacity, 1))}.text-purple-400{--tw-text-opacity: 1;color:rgb(192 132 252 / var(--tw-text-opacity, 1))}.text-rose-100{--tw-text-opacity: 1;color:rgb(255 228 230 / var(--tw-text-opacity, 1))}.text-rose-200{--tw-text-opacity: 1;color:rgb(254 205 211 / var(--tw-text-opacity, 1))}.text-rose-300{--tw-text-opacity: 1;color:rgb(253 164 175 / var(--tw-text-opacity, 1))}.text-rose-300\\/80{color:#fda4afcc}.text-rose-400{--tw-text-opacity: 1;color:rgb(251 113 133 / var(--tw-text-opacity, 1))}.text-rose-400\\/60{color:#fb718599}.text-rose-500{--tw-text-opacity: 1;color:rgb(244 63 94 / var(--tw-text-opacity, 1))}.text-secondary-foreground{color:var(--ha-text-primary)}.text-sky-300{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.text-sky-400{--tw-text-opacity: 1;color:rgb(56 189 248 / var(--tw-text-opacity, 1))}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-300{--tw-text-opacity: 1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-teal-400{--tw-text-opacity: 1;color:rgb(45 212 191 / var(--tw-text-opacity, 1))}.text-violet-300{--tw-text-opacity: 1;color:rgb(196 181 253 / var(--tw-text-opacity, 1))}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline{text-decoration-line:underline}.underline-offset-2{text-underline-offset:2px}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-75{opacity:.75}.opacity-90{opacity:.9}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-inner{--tw-shadow: inset 0 2px 4px 0 rgb(0 0 0 / .05);--tw-shadow-colored: inset 0 2px 4px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-xl{--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-amber-500\\/50{--tw-shadow-color: rgb(245 158 11 / .5);--tw-shadow: var(--tw-shadow-colored)}.shadow-emerald-500\\/50{--tw-shadow-color: rgb(16 185 129 / .5);--tw-shadow: var(--tw-shadow-colored)}.shadow-rose-500\\/50{--tw-shadow-color: rgb(244 63 94 / .5);--tw-shadow: var(--tw-shadow-colored)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.backdrop-blur-md{--tw-backdrop-blur: blur(12px);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.transition{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-100{transition-duration:.1s}.duration-150{transition-duration:.15s}.duration-200{transition-duration:.2s}.duration-300{transition-duration:.3s}@keyframes enter{0%{opacity:var(--tw-enter-opacity, 1);transform:translate3d(var(--tw-enter-translate-x, 0),var(--tw-enter-translate-y, 0),0) scale3d(var(--tw-enter-scale, 1),var(--tw-enter-scale, 1),var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity, 1);transform:translate3d(var(--tw-exit-translate-x, 0),var(--tw-exit-translate-y, 0),0) scale3d(var(--tw-exit-scale, 1),var(--tw-exit-scale, 1),var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))}}.animate-in{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.fade-in{--tw-enter-opacity: 0}.fade-in-50{--tw-enter-opacity: .5}.zoom-in-95{--tw-enter-scale: .95}.duration-100{animation-duration:.1s}.duration-150{animation-duration:.15s}.duration-200{animation-duration:.2s}.duration-300{animation-duration:.3s}.running{animation-play-state:running}.paused{animation-play-state:paused}:host{display:block;box-sizing:border-box}:host(openhvac-panel){display:flex;flex-direction:column;width:100%;height:100%;height:100dvh;overflow:hidden;box-sizing:border-box}:host(openhvac-card){display:block;width:100%;box-sizing:border-box}:host,:root,.ha-react-app-root,.ha-react-portal-root,.openhvac-scope,#ha-portal-root{--radius: .5rem;--ha-bg: var(--primary-background-color, #0b0f19);--ha-card: var(--card-background-color, var(--ha-card-background, #111827));--ha-card-subtle: var(--secondary-background-color, #1a2234);--ha-card-border: var(--ha-card-border-color, rgba(255, 255, 255, .08));--ha-border-subtle: rgba(255, 255, 255, .04);--ha-primary: var(--primary-color, #0284c7);--ha-text-primary: var(--primary-text-color, #f3f4f6);--ha-text-secondary: var(--secondary-text-color, #9ca3af);--ha-success: var(--success-color, #10b981);--ha-warning: var(--warning-color, #f59e0b);--ha-error: var(--error-color, #ef4444);font-size:14px;line-height:1.5;font-family:var(--ha-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif);color:var(--ha-text-primary);background-color:var(--ha-bg)}.ha-react-app-root{width:100%;min-height:100%;box-sizing:border-box}:host(openhvac-panel) .ha-react-app-root{height:100%;display:flex;flex-direction:column;overflow:hidden}*,*:before,*:after{box-sizing:border-box}:host,.ha-react-app-root,main{scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.22) transparent}::-webkit-scrollbar{width:8px;height:8px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#fff3;border-radius:4px}::-webkit-scrollbar-thumb:hover{background:#ffffff61}.prose-ha{color:var(--ha-text-primary);line-height:1.6}.prose-ha h1{font-size:.95rem;font-weight:700;color:var(--ha-text-primary);margin-bottom:.5rem}.prose-ha h2{font-size:.85rem;font-weight:700;color:var(--ha-primary);margin-top:.75rem;margin-bottom:.35rem}.prose-ha h3{font-size:.8rem;font-weight:600;color:var(--ha-text-primary);margin-top:.5rem;margin-bottom:.25rem}.prose-ha p{margin-bottom:.5rem;color:var(--ha-text-secondary);font-size:.75rem}.prose-ha ul{list-style-type:disc;padding-left:1.25rem;margin-bottom:.5rem;display:flex;flex-direction:column;gap:.25rem}.prose-ha li{font-size:.75rem;color:var(--ha-text-secondary)}.prose-ha code{padding:.15rem .35rem;border-radius:.25rem;background:var(--ha-card-subtle);color:#f59e0b;font-family:monospace;font-size:.75rem}.prose-ha pre{padding:.75rem;border-radius:.5rem;background:var(--ha-card-subtle);border:1px solid var(--ha-card-border);overflow-x:auto;margin:.5rem 0;font-family:monospace;font-size:.75rem}.prose-ha a{color:var(--ha-primary);text-decoration:underline}.prose-ha strong{color:var(--ha-text-primary);font-weight:600}[data-device-offline=true]{opacity:.52;filter:grayscale(65%);pointer-events:none;-webkit-user-select:none;-moz-user-select:none;user-select:none;cursor:not-allowed;transition:opacity .2s ease,filter .2s ease}[data-device-offline=true] .allow-offline{pointer-events:auto;filter:none;opacity:1;cursor:pointer}.selection\\:bg-sky-500 *::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500 *::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30 *::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30 *::selection{background-color:#0ea5e94d}.selection\\:text-white *::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white *::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:bg-sky-500::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30::selection{background-color:#0ea5e94d}.selection\\:text-white::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:border-white\\/\\[0\\.08\\]:hover{border-color:#ffffff14}.hover\\:border-white\\/\\[0\\.12\\]:hover{border-color:#ffffff1f}.hover\\:bg-amber-500:hover{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.hover\\:bg-amber-500\\/30:hover{background-color:#f59e0b4d}.hover\\:bg-emerald-500:hover{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.hover\\:bg-ha-card-subtle:hover{background-color:var(--ha-card-subtle)}.hover\\:bg-rose-500:hover{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.hover\\:bg-rose-500\\/30:hover{background-color:#f43f5e4d}.hover\\:bg-rose-600\\/40:hover{background-color:#e11d4866}.hover\\:bg-rose-900\\/60:hover{background-color:#88133799}.hover\\:bg-sky-500:hover{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-700:hover{--tw-bg-opacity: 1;background-color:rgb(51 65 85 / var(--tw-bg-opacity, 1))}.hover\\:bg-white\\/\\[0\\.02\\]:hover{background-color:#ffffff05}.hover\\:bg-white\\/\\[0\\.06\\]:hover{background-color:#ffffff0f}.hover\\:text-ha-text:hover{color:var(--ha-text-primary)}.hover\\:text-sky-300:hover{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.hover\\:text-white:hover{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:opacity-90:hover{opacity:.9}.focus\\:border-ha-primary:focus{border-color:var(--ha-primary)}.focus\\:border-sky-400:focus{--tw-border-opacity: 1;border-color:rgb(56 189 248 / var(--tw-border-opacity, 1))}.focus\\:border-sky-500\\/50:focus{border-color:#0ea5e980}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-1:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-ha-primary:focus{--tw-ring-color: var(--ha-primary)}.focus\\:ring-ring:focus{--tw-ring-color: var(--ha-primary)}.focus\\:ring-sky-500:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(14 165 233 / var(--tw-ring-opacity, 1))}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-1:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-color: var(--ha-primary)}.active\\:bg-rose-500\\/40:active{background-color:#f43f5e66}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-50:disabled{opacity:.5}@media(min-width:640px){.sm\\:right-4{right:1rem}.sm\\:top-4{top:1rem}.sm\\:col-span-1{grid-column:span 1 / span 1}.sm\\:col-span-3{grid-column:span 3 / span 3}.sm\\:my-2{margin-top:.5rem;margin-bottom:.5rem}.sm\\:mt-0{margin-top:0}.sm\\:line-clamp-none{overflow:visible;display:block;-webkit-box-orient:horizontal;-webkit-line-clamp:none}.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:flex{display:flex}.sm\\:inline-flex{display:inline-flex}.sm\\:hidden{display:none}.sm\\:h-10{height:2.5rem}.sm\\:h-11{height:2.75rem}.sm\\:h-3\\.5{height:.875rem}.sm\\:h-6{height:1.5rem}.sm\\:h-8{height:2rem}.sm\\:h-9{height:2.25rem}.sm\\:max-h-\\[58vh\\]{max-height:58vh}.sm\\:max-h-\\[calc\\(100dvh-3rem\\)\\]{max-height:calc(100dvh - 3rem)}.sm\\:max-h-\\[calc\\(100vh-3rem\\)\\]{max-height:calc(100vh - 3rem)}.sm\\:min-h-\\[340px\\]{min-height:340px}.sm\\:w-10{width:2.5rem}.sm\\:w-11{width:2.75rem}.sm\\:w-3\\.5{width:.875rem}.sm\\:w-6{width:1.5rem}.sm\\:w-auto{width:auto}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:gap-2{gap:.5rem}.sm\\:gap-2\\.5{gap:.625rem}.sm\\:gap-3{gap:.75rem}.sm\\:gap-3\\.5{gap:.875rem}.sm\\:gap-4{gap:1rem}.sm\\:space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.sm\\:self-auto{align-self:auto}.sm\\:self-center{align-self:center}.sm\\:rounded-xl{border-radius:.75rem}.sm\\:p-2{padding:.5rem}.sm\\:p-3{padding:.75rem}.sm\\:p-4{padding:1rem}.sm\\:p-5{padding:1.25rem}.sm\\:p-6{padding:1.5rem}.sm\\:px-2\\.5{padding-left:.625rem;padding-right:.625rem}.sm\\:px-3\\.5{padding-left:.875rem;padding-right:.875rem}.sm\\:px-4{padding-left:1rem;padding-right:1rem}.sm\\:px-6{padding-left:1.5rem;padding-right:1.5rem}.sm\\:py-1{padding-top:.25rem;padding-bottom:.25rem}.sm\\:py-16{padding-top:4rem;padding-bottom:4rem}.sm\\:pb-0{padding-bottom:0}.sm\\:pb-32{padding-bottom:8rem}.sm\\:pb-4{padding-bottom:1rem}.sm\\:pt-0{padding-top:0}.sm\\:pt-3{padding-top:.75rem}.sm\\:text-left{text-align:left}.sm\\:text-\\[11px\\]{font-size:11px}.sm\\:text-base{font-size:1rem;line-height:1.5rem}.sm\\:text-sm{font-size:.875rem;line-height:1.25rem}.sm\\:text-xl{font-size:1.25rem;line-height:1.75rem}.sm\\:text-xs{font-size:.75rem;line-height:1rem}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}.md\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.md\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.md\\:grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}.md\\:flex-row{flex-direction:row}.md\\:items-center{align-items:center}.md\\:p-6{padding:1.5rem}}@media(min-width:1024px){.lg\\:inline{display:inline}.lg\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.lg\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.lg\\:p-8{padding:2rem}.lg\\:px-8{padding-left:2rem;padding-right:2rem}}', qo = Ar({
  component: Io,
  styles: na,
  onHassChange: (e) => w.getState().setHass(e)
}), Wo = ({
  hass: e,
  config: t
}) => {
  const a = w((N) => N.hass), o = w((N) => N.selectedBrands), n = w((N) => N.selectedVersions), s = w((N) => N.submitting), i = w((N) => N.errors), l = w((N) => N.subscribeFleet), c = w((N) => N.setSelectedBrand), d = w((N) => N.setSelectedVersion), m = w((N) => N.fleetNodes), p = w((N) => N.flashNode), f = w((N) => N.flashEntity), u = w((N) => N.focusNode), b = w((N) => N.probeNode), v = w((N) => N.dismissRollbackAlert), [_, k] = W.useState(!1), g = e || a, h = W.useMemo(() => {
    if (m.length) {
      if (t?.mac) {
        const N = t.mac.replace(/[:-]/g, "").toLowerCase(), Q = m.find((Me) => Me.clean_mac.toLowerCase() === N);
        if (Q) return Q;
      }
      if (t?.entity) {
        const N = t.entity, Q = m.find(
          (Me) => Me.entry_id === N || N.includes(Me.clean_mac)
        );
        if (Q) return Q;
      }
      return m[0];
    }
  }, [m, t?.mac, t?.entity]), S = W.useMemo(() => {
    if (t?.entity) return t.entity;
    if (h) return h.node_id;
    if (g?.states) {
      const N = Object.keys(g.states).find(
        (Q) => Q.includes("openhvac") || Q.startsWith("sensor.openhvac_") || Q.startsWith("climate.openhvac_")
      );
      if (N) return N;
    }
  }, [t?.entity, h, g?.states]), C = S && g?.states ? g.states[S] : void 0, y = C?.attributes || {}, F = h ? h.node_id : S || "openhvac", P = h ? h.is_online !== !1 : !!(C && C.state !== "unavailable"), U = Math.min(
    Math.max(h ? h.ota_progress : y.update_percentage ?? 0, 0),
    100
  ), $ = !!(h ? h.ota_in_progress || s[F] || s[h.entry_id] : y.in_progress || S && s[S]), M = (h ? h.brand : y.current_brand || "mitsubishi").toLowerCase(), L = (h ? h.installed_version : y.installed_version) || "v1.0.0", T = (h ? h.latest_version : y.latest_version) || L, ae = h ? `Rev ${h.board_rev}` : y.hw_revision || "Rev 1.0", x = h ? h.active_slot : y.active_partition || "ota_0", B = (h ? h.status_message : y.status_message) || ($ ? `Flashing target partition (${U}%)...` : "Idle"), E = h && h.available_brands && h.available_brands.length > 0 ? h.available_brands : y.available_brands && y.available_brands.length > 0 ? y.available_brands : [M], Y = h && h.available_versions && h.available_versions.length > 0 ? h.available_versions : y.available_versions && y.available_versions.length > 0 ? y.available_versions : [];
  if (G(() => {
    let N;
    return l().then((Q) => {
      N = Q;
    }), () => {
      N && N();
    };
  }, [l]), G(() => {
    if (!_) return;
    const N = h?.clean_mac || y.node_id || y.clean_mac;
    if (N)
      return b(h?.entry_id || y.entry_id || N), u(N), () => {
        u(null);
      };
  }, [_, h, y.node_id, y.clean_mac, y.entry_id, u, b]), G(() => {
    if (F) {
      if (!o[F] && E.length > 0) {
        const N = E.includes(M) ? M : E[0];
        c(F, N);
      }
      n[F] || d(F, T);
    }
  }, [
    F,
    o,
    n,
    E,
    Y,
    M,
    T,
    c,
    d
  ]), !g)
    return /* @__PURE__ */ r("div", { className: "p-4 text-xs text-ha-muted", children: "Connecting to Home Assistant..." });
  if (!h && !C)
    return /* @__PURE__ */ r("div", { className: "p-4 text-xs text-ha-muted", children: "Searching for OpenHVAC controllers..." });
  const Z = o[F] || M, J = n[F] || T, Ze = !!s[F], Qe = i[F], Ye = t?.title || h?.name || y.device_name || (h?.mac_suffix ? `OpenHVAC — ${h.mac_suffix}` : "OpenHVAC"), oa = [
    h?.serial_number || y.serial_number ? `SN: ${h?.serial_number || y.serial_number}` : "Firmware Manager",
    h?.area || y.area ? `Area: ${h?.area || y.area}` : null,
    h?.host || y.ip_address ? h?.host || y.ip_address : null
  ].filter(Boolean), sa = () => {
    h ? p(h) : S && f(S, Z, J);
  }, { hasUpdate: Ae } = kt(L, T), ee = W.useMemo(() => h || m.find(
    (N) => N.entry_id === y.entry_id || N.clean_mac === y.clean_mac || y.mac_suffix && N.mac_suffix === y.mac_suffix
  ) || {
    entry_id: S || "openhvac",
    node_id: y.node_id || S || "openhvac",
    name: Ye,
    area: y.area || null,
    mac: y.mac || "N/A",
    clean_mac: y.clean_mac || "N/A",
    mac_suffix: y.mac_suffix || "",
    serial_number: y.serial_number || "",
    host: y.ip_address || "N/A",
    ota_port: 3232,
    model: y.model || "OPENHVAC",
    board_rev: ae,
    brand: M,
    target_brand: Z,
    installed_version: L,
    latest_version: T,
    active_slot: x,
    available_brands: E,
    available_versions: Y,
    is_online: P,
    ota_in_progress: $,
    ota_progress: U,
    status_message: B,
    is_verbose_debug: y.is_verbose_debug,
    telemetry_state: y.telemetry_state || (P ? "eco" : "off"),
    presence_state: y.presence_state || (P ? "online" : "offline"),
    last_seen: y.last_seen || null,
    last_seen_formatted: y.last_seen_formatted || null,
    last_seen_time: y.last_seen_time || null,
    advanced_telemetry: y.advanced_telemetry || {},
    ota_state: "idle",
    action_state: "idle",
    rollback_alert: y.rollback_alert || {},
    has_rollback_alert: y.has_rollback_alert || !!y.rollback_alert?.active
  }, [
    h,
    m,
    y,
    S,
    Ye,
    ae,
    M,
    Z,
    L,
    T,
    x,
    E,
    Y,
    P,
    $,
    U,
    B
  ]), ia = !!(ee?.has_rollback_alert || ee?.rollback_alert?.active || y.has_rollback_alert || y.rollback_alert?.active), Xe = ee?.rollback_alert || y.rollback_alert || {};
  return /* @__PURE__ */ r(Se, { padding: "default", className: "space-y-4 select-none overflow-hidden", children: [
    /* @__PURE__ */ r(
      Co,
      {
        icon: /* @__PURE__ */ r("div", { className: "h-8 w-8 rounded-lg bg-ha-card-subtle border border-ha-border flex items-center justify-center p-1.5 shrink-0 shadow-inner", children: /* @__PURE__ */ r(aa, { className: "h-4 w-auto" }) }),
        title: Ye,
        subtitle: oa.join(" • "),
        actions: /* @__PURE__ */ r(H, { children: [
          /* @__PURE__ */ r(No, { rev: ae }),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: () => k(!_),
              className: `p-1.5 rounded-lg border transition ${_ ? "bg-amber-500/20 text-amber-300 border-amber-500/50" : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-border/40 hover:text-ha-text"}`,
              title: "Toggle Live Hardware & Telemetry Inspector",
              children: /* @__PURE__ */ r(we, { className: "h-4 w-4" })
            }
          )
        ] })
      }
    ),
    ia && /* @__PURE__ */ r("div", { className: "rounded-lg bg-rose-500/10 border border-rose-500/30 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-rose-300 animate-in fade-in-50", children: [
      /* @__PURE__ */ r("div", { className: "flex items-start gap-2.5", children: [
        /* @__PURE__ */ r(dt, { className: "h-5 w-5 text-rose-400 shrink-0 mt-0.5" }),
        /* @__PURE__ */ r("div", { className: "text-xs sm:text-sm", children: [
          /* @__PURE__ */ r("span", { className: "font-semibold text-rose-200", children: "Firmware Rollback Detected:" }),
          " ",
          "Version",
          " ",
          /* @__PURE__ */ r("span", { className: "font-mono font-medium text-rose-100", children: Xe.attempted_version || "target version" }),
          " ",
          "failed to boot and rolled back to",
          " ",
          /* @__PURE__ */ r("span", { className: "font-mono font-medium text-rose-100", children: Xe.reverted_slot || "ota_0" }),
          " ",
          "(",
          Xe.reason || "bootloop_detected",
          ")."
        ] })
      ] }),
      /* @__PURE__ */ r("div", { className: "flex items-center gap-2 shrink-0 self-end sm:self-center", children: [
        /* @__PURE__ */ r(
          V,
          {
            variant: "outline",
            size: "sm",
            onClick: () => k(!0),
            className: "border-rose-500/40 bg-rose-950/40 text-rose-200 hover:bg-rose-900/60 hover:text-white h-8 px-2.5 text-xs",
            children: "Inspect Diagnostics"
          }
        ),
        /* @__PURE__ */ r(
          V,
          {
            variant: "outline",
            size: "sm",
            onClick: () => {
              const N = h?.entry_id || h?.node_id || F;
              v(N);
            },
            className: "border-rose-500/40 bg-rose-950/40 text-rose-200 hover:bg-rose-900/60 hover:text-white h-8 px-2.5 text-xs allow-offline",
            children: "Dismiss"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-1.5", children: [
      y.mac_suffix && /* @__PURE__ */ r("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-ha-card-subtle text-ha-text border border-ha-border", children: [
        "SN: ",
        y.mac_suffix
      ] }),
      /* @__PURE__ */ r(
        go,
        {
          isOnline: P,
          hasUpdate: Ae,
          hasError: P && !!(ee?.advanced_telemetry?.power_fault || ee?.advanced_telemetry?.cable_disconnected || ee?.advanced_telemetry?.polarity_reversed)
        }
      ),
      /* @__PURE__ */ r(_o, { brand: M }),
      /* @__PURE__ */ r(wo, { slot: x }),
      /* @__PURE__ */ r(xo, { version: L, hasUpdate: Ae }),
      Ae && y.release_scope && /* @__PURE__ */ r(vo, { scope: y.release_scope }),
      Ae && y.is_prerelease && /* @__PURE__ */ r(yo, {}),
      /* @__PURE__ */ r("span", { className: "text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 font-medium", children: [
        /* @__PURE__ */ r(ct, { className: "h-3 w-3" }),
        " CRC-32 OK"
      ] })
    ] }),
    _ && /* @__PURE__ */ r(
      ra,
      {
        node: ee,
        onClose: () => k(!1)
      }
    ),
    /* @__PURE__ */ r(
      Ir,
      {
        isOnline: P,
        lastSeen: ee?.last_seen || y.last_seen,
        lastSeenFormatted: ee?.last_seen_formatted,
        children: /* @__PURE__ */ r(
          ta,
          {
            id: F,
            currentBrand: M,
            currentVersion: L,
            latestVersion: T,
            availableBrands: E,
            availableBrandDescriptors: h?.available_brand_descriptors || y.available_brand_descriptors,
            availableVersions: Y,
            brandAvailableVersions: h?.brand_available_versions || y.brand_available_versions,
            isOnline: P,
            isFlashing: $,
            progress: U,
            statusMessage: B,
            selectedBrand: Z,
            selectedVersion: J,
            isSubmitting: Ze,
            errorMessage: Qe,
            onBrandChange: (N) => c(F, N),
            onVersionChange: (N) => d(F, N),
            onFlash: sa,
            buttonLabel: "Flash Engine via LAN",
            compact: !0
          }
        )
      }
    )
  ] });
}, Ko = Ar({
  component: Wo,
  styles: na,
  cardSize: 4,
  getStubConfig: (e, t) => {
    if (t && t.length > 0) {
      const a = t.find(
        (o) => o.includes("openhvac") || o.startsWith("sensor.openhvac_")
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
  customElements.get("openhvac-card") || customElements.define("openhvac-card", Ko);
} catch {
}
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", qo);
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
  Xa as HassErrorBoundary,
  Ko as OpenHVACCard,
  qo as OpenHVACPanel,
  $r as PortalContext,
  Ya as PortalProvider,
  en as adoptStylesheet,
  Ja as createAdoptedStylesheet,
  Ar as createHassElement,
  Qa as usePortalContainer
};
