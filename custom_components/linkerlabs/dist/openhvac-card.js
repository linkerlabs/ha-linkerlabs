var S, Yt, re, tt, Te, Xt, Fe, Jt, pt, rt, er, Ue = Symbol.for("pv"), Ve = {}, He = [], ea = /^m(i|n|o|s|text|space)$/, qe = Array.isArray, Ie = He.slice, ae = Object.assign;
function ie(e) {
  e && e.parentNode && e.remove();
}
function ee(e, t, a) {
  var n, o, s, i = {}, l = arguments.length;
  for (s in t) s == "key" ? n = t[s] : s == "ref" && typeof e != "function" ? o = t[s] : i[s] = t[s];
  return l > 2 && (i.children = l > 3 ? Ie.call(arguments, 2) : a), le(e, i, n, o, null);
}
function ta(e, t, a) {
  var n, o, s, i = ae({}, e.props), l = arguments.length;
  for (s in t) s == "key" ? n = t[s] : s == "ref" && typeof e.type != "function" ? o = t[s] : i[s] = t[s];
  return l > 2 && (i.children = l > 3 ? Ie.call(arguments, 2) : a), le(e.type, i, n !== void 0 ? n : e.key, o !== void 0 ? o : e.ref, null);
}
function le(e, t, a, n, o) {
  var s = { type: e, props: t, key: a, ref: n, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: Ue, __v: o || ++Yt, __i: -1, __u: 0 };
  return !o && S.vnode && S.vnode(s), s;
}
function ra() {
  return { current: null };
}
function P(e) {
  return e.children;
}
function Y(e, t) {
  this.props = e, this.context = t, this.__g = 0;
}
function ne(e, t) {
  if (t == null) return e.__ && ne(e.__, e.__i + 1);
  for (var a; t < e.__k.length; t++) if ((a = e.__k[t]) && a.__e) return a.__e;
  return typeof e.type != "function" || e.props.__P ? null : ne(e);
}
function aa(e) {
  var t, a = e.__v, n = a.__e, o = [], s = [], i = e.__P;
  i && ((t = ae({ constructor: Ue }, a)).__v = a.__v + 1, S.vnode && S.vnode(t), ut(i, t, a, e.__n, i.namespaceURI, 32 & a.__u ? [n] : null, o, n || ne(a), 32 & a.__u, s), t.__v = a.__v, t.__.__k[t.__i] = t, sr(o, t, s), a.__ = a.__e = null, t.__e != n && tr(t));
}
function tr(e) {
  if ((e = e.__) && e.__c && !e.props.__P) return e.__e = null, e.__k.some(function(t) {
    return t && (e.__e = t.__e);
  }), tr(e);
}
function at(e) {
  (8 & e.__g || (e.__g |= 8, re.push(e), Te++)) && tt == S.debounceRendering || ((tt = S.debounceRendering) || queueMicrotask)(rr);
}
function rr() {
  try {
    for (var e, t = 1; re.length; ) re.length > t && re.sort(Xt), e = re.shift(), t = re.length, 8 & e.__g && aa(e);
  } finally {
    (Te = re.length) && (tt || queueMicrotask)(rr);
  }
}
function ar(e, t, a, n, o, s, i, l, c, d, m) {
  var u, h, p, g, _, x, N = n.__k || He, f = t.length;
  for (c = na(a, t, N, c, f), u = 0; u < f; u++) (p = a.__k[u]) != null && (h = ~p.__i && N[p.__i] || Ve, p.__i = u, x = ut(e, p, h, o, s, i, l, c, d, m), g = p.__e, (h.ref != p.ref || 8 & h.__u) && (h.ref && ht(h.ref, null, p, h), p.ref && m.push(p.ref, p.__c || g, p)), _ = _ || g, 4 & p.__u ? (c = nr(p, c, e, !h.__v), h.__e && (h.__e = null)) : typeof p.type == "function" && x !== void 0 ? c = x : g && (c = g.nextSibling), p.__u &= -21);
  return a.__e = _, c;
}
function na(e, t, a, n, o) {
  var s, i, l, c, d, m, u, h, p, g = a.length, _ = g, x = 0, N = 0, f = e.__k = Array(o);
  for (s = 0; s < o; s++) (i = t[s]) != null && typeof i != "boolean" && typeof i != "function" ? (typeof i != "object" || i.constructor === String ? i = f[s] = le(null, i) : qe(i) ? i = f[s] = le(P, { children: i }) : i.constructor === Ue && i.__b ? i = f[s] = le(i.type, i.props, i.key, i.ref, i.__v) : f[s] = i, c = s + x, i.__ = e, i.__b = e.__b + 1, l = null, ~(d = i.__i = oa(i, a, c, _)) && (_--, (l = a[d]) && (l.__u |= 2)), l && l.__v ? (i.__u |= 16, d == c - 1 ? x-- : d == c + 1 ? x++ : d != c && (d > c ? x-- : x++, N = 1)) : (~d || (o > g ? x-- : o < g && x++), typeof i.type != "function" && (i.__u |= 4))) : f[s] = null;
  if (N) {
    for (m = [], u = [], s = 0; s < o; s++) if ((i = f[s]) && 16 & i.__u) {
      for (x = 0, h = m.length; x < h; ) m[p = x + h >> 1] < i.__i ? x = p + 1 : h = p;
      m[x] = i.__i, u[s] = x + 1;
    }
    for (x = m.length; s--; ) u[s] && (u[s] == x ? x-- : f[s].__u |= 4);
  }
  if (_) for (s = 0; s < g; s++) !(l = a[s]) || 2 & l.__u || (l.__e == n && (n = ne(l)), ft(l, l));
  return n;
}
function nr(e, t, a, n) {
  var o, s, i, l;
  if (typeof e.type == "function") {
    if (e.props.__P) return t;
    if (o = e.__k) for (s = 0; s < o.length; s++) o[s] && (o[s].__ = e, t = nr(o[s], t, a, !1));
    return t;
  }
  for (t && !t.parentNode && (t = ne(e)) && !t.parentNode && (t = null), i = e.__e, l = t; l && l.nodeType == 8; ) l = l.nextSibling;
  for (i != l && (!n && a.moveBefore && i.parentNode ? a.moveBefore(i, t) : a.insertBefore(i, t || null)), t = i; (t = t && t.nextSibling) && t.nodeType == 8 && !t.data.startsWith("$s"); ) ;
  return t;
}
function ce(e, t) {
  return t = t || [], e != null && typeof e != "boolean" && (qe(e) ? e.some(function(a) {
    ce(a, t);
  }) : t.push(e)), t;
}
function oa(e, t, a, n) {
  var o, s = e.key, i = e.type, l = t[a], c = l && !(2 & l.__u);
  if (l === null && s == null || c && s == l.key && i == l.type) return a;
  if (n > (c ? 1 : 0)) {
    for (o = a - 1; o >= 0; o--) if ((l = t[o]) && !(2 & l.__u) && s == l.key && i == l.type) return o;
    for (o = a + 1; o < t.length; o++) if ((l = t[o]) && !(2 & l.__u) && s == l.key && i == l.type) return o;
  }
  return -1;
}
function Lt(e, t, a) {
  a == null && (a = ""), t[0] == "-" ? e.setProperty(t, a) : e[t] = a;
}
function Le(e, t, a, n, o) {
  var s, i;
  if (t == "style") if (typeof a == "string") e.style.cssText = a;
  else {
    if (typeof n == "string" && (e.style.cssText = n = ""), n) for (t in n) a && t in a || Lt(e.style, t);
    if (a) for (t in a) n && a[t] == n[t] || Lt(e.style, t, a[t]);
  }
  else if (t[0] == "o" && t[1] == "n") typeof a != "function" && (a = null), typeof n != "function" && (n = null), (e.__e || (e.__e = {}))[t] = a, a && n || (i = rt[t] || (rt[t] = sa(t)), (e.__a || (e.__a = {}))[t] = pt, s = t != (t = t.replace(Jt, "$1")), (t = t.slice(2))[0] < "a" && (t = t.toLowerCase()), a ? e.addEventListener(t, i, s) : e.removeEventListener(t, i, s));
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
function sa(e) {
  return function(t) {
    var a = this.__e;
    if (a) {
      if (a = a[e], t[Fe] == null) t[Fe] = pt++;
      else if (t[Fe] < this.__a[e]) return;
      return a(S.event ? S.event(t) : t);
    }
  };
}
function ut(e, t, a, n, o, s, i, l, c, d) {
  var m, u, h, p, g, _, x, N, f, w, C, b, H, z, B, j, y, A, $ = t.type;
  if (t.constructor !== Ue) return null;
  128 & a.__u && (c = 32 & a.__u, m = a.__c.__z) && (t.__u |= c, u = s = [], m.nodeType == 8 ? l = ze(m, s) : s.push(m), l = s[0] || l), (m = S.__b) && m(t);
  e: if (typeof $ == "function") {
    h = i.length;
    try {
      if (N = t.props, f = (m = $.prototype) && m.render, w = (m = $.contextType) && n[m.__c], C = m ? w ? w.props.value : m.__ : n, (p = a.__c) ? (t.__c = p, 2 & p.__g && (p.__g |= 1)) : (f ? t.__c = p = new $(N, C) : (t.__c = p = new Y(N, C), p.constructor = $, p.render = la), w && w.sub(p), p.state || (p.state = {}), p.__n = n, p.__g |= 8, p.__h = [], p.__k = []), f && (p.__s || (p.__s = p.state), $.getDerivedStateFromProps && (p.__s == p.state && (p.__s = ae({}, p.__s)), ae(p.__s, $.getDerivedStateFromProps(N, p.__s)))), g = p.props, _ = p.state, p.__v = t, a.__c) {
        if (N !== g && f && !$.getDerivedStateFromProps && p.componentWillReceiveProps && p.componentWillReceiveProps(N, C), t.__v == a.__v && !(8 & p.__g) || !(4 & p.__g) && p.shouldComponentUpdate && p.shouldComponentUpdate(N, p.__s, C) === !1) {
          t.__v != a.__v && (p.props = N, p.state = p.__s, p.__g &= -9), t.__e = a.__e, t.__k = a.__k, t.__k.some(function(M) {
            M && (M.__ = t);
          }), He.push.apply(p.__h, p.__k), p.__k = [], p.__h.length && i.push(p), l = ne(a);
          break e;
        }
        p.componentWillUpdate && p.componentWillUpdate(N, p.__s, C), f && p.componentDidUpdate && p.__h.push(function() {
          p.componentDidUpdate(g, _, x);
        });
      } else f && !$.getDerivedStateFromProps && p.componentWillMount && p.componentWillMount(), f && p.componentDidMount && p.__h.push(p.componentDidMount);
      p.context = C, p.props = N, p.__P = e, p.__g &= -5, b = S.__r, H = f ? 25 : 0;
      do
        p.__g &= -9, b && b(t), m = p.render(p.props, p.state = p.__s, p.context);
      while (8 & p.__g && ++H < 25);
      f && (He.push.apply(p.__h, p.__k), p.__k = []), p.state = p.__s, p.getChildContext && (n = ae({}, n, p.getChildContext())), f && a.__c && p.getSnapshotBeforeUpdate && (x = p.getSnapshotBeforeUpdate(g, _)), z = m && m.type === P && m.key == null ? m.props.children : m, N.__P && (m = l, o = (e = N.__P).namespaceURI, c = s = null, a.props && a.props.__P != e && (a.__k.some(function(M) {
        M && ft(M, M);
      }), a.__k = null), l = a.__k ? ne(a, 0) : null), l = ar(e, qe(z) ? z : [z], t, a, n, o, s, i, l, c, d), N.__P && (t.__e = null, l = m), t.__u &= -161, u && u.some(ie), p.__h.length && i.push(p), 1 & p.__g && (p.__g &= -4);
    } catch (M) {
      if (i.length = h, t.__v = null, c || s) if (M && M.then) {
        if (t.__u |= 128 | c, s) {
          for (~(y = s.indexOf(l || void 0)) || (y = s.length); (A = s[y - 1]) && A.nodeType == 8; ) y--;
          for (; y < s.length; y++) if (A = s[y]) if (s[y] = null, B) {
            if (A == j) break;
          } else {
            if (A.nodeType != 8) break;
            A.data.startsWith("$s") && (j = ze(B = A));
          }
        }
        if (!B) {
          for (; l && l.nodeType == 8 && l.nextSibling; ) l = l.nextSibling;
          B = l;
        }
        (m = ze(B = t.__c.__z || (t.__c.__z = B))) ? (t.__e = B, l = m) : t.__e = l, l = l && l.nextSibling;
      } else s && s.some(ie);
      else t.__e = a.__e;
      t.__k || (t.__k = a.__k || []), M && M.then || or(t), S.__e(M, t, a);
    }
  } else l = t.__e = ia(a.__e, t, a, n, o, s, i, c, d, e);
  return (m = S.diffed) && m(t), l;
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
function or(e) {
  e && (e.__c && (e.__c.__g |= 4), e.__k && e.__k.some(or));
}
function sr(e, t, a) {
  for (var n = 0; n < a.length; ) ht(a[n++], a[n++], a[n++]);
  S.__c && S.__c(t, e), e.some(function(o) {
    try {
      e = o.__h, o.__h = [], e.some(function(s) {
        s.call(o);
      });
    } catch (s) {
      S.__e(s, o.__v);
    }
  });
}
function ia(e, t, a, n, o, s, i, l, c, d) {
  var m, u, h, p, g, _, x, N, f = a.props || Ve, w = t.props, C = t.type;
  if (C == "svg" ? o = "http://www.w3.org/2000/svg" : C == "math" ? o = "http://www.w3.org/1998/Math/MathML" : o || (o = "http://www.w3.org/1999/xhtml"), s) {
    for (m = 0; m < s.length; m++) if ((g = s[m]) && (C ? g.localName == C : g.nodeType == 3)) {
      e = g, s[m] = null;
      break;
    }
  }
  if (!e) {
    if (N = d.ownerDocument || document, !C) return N.createTextNode(w);
    e = N.createElementNS(o, C, w.is ? w : d), l && (S.__m && S.__m(t, s), l = !1), s = null;
  }
  if (C) {
    if (d = C == "template" && e.content || e, s = C == "textarea" && w.defaultValue != null ? null : s && Ie.call(d.childNodes), !l && s) for (f = {}, m = 0; m < e.attributes.length; m++) f[(g = e.attributes[m]).name] = g.value;
    for (m in f) g = f[m], m == "dangerouslySetInnerHTML" ? h = g : m == "children" || m in w || m == "value" && "defaultValue" in w || m == "checked" && "defaultChecked" in w || Le(e, m, null, g, o);
    for (m in w) g = w[m], m == "children" ? p = g : m == "dangerouslySetInnerHTML" ? u = g : m == "value" ? _ = g : m == "checked" ? x = g : l && typeof g != "function" || f[m] === g || Le(e, m, g, f[m], o);
    u ? (l || h && (u.__html == h.__html || u.__html == e.innerHTML) || (e.innerHTML = u.__html), t.__k = []) : (h && (e.textContent = ""), (C == "foreignObject" || o == "http://www.w3.org/1998/Math/MathML" && ea.test(C)) && (o = "http://www.w3.org/1999/xhtml"), ar(d, qe(p) ? p : [p], t, a, n, o, s, i, s ? s[0] : a.__k && ne(a, 0), l, c), s && s.some(ie)), l && C != "textarea" || (m = "value", C == "progress" && _ == null ? e.removeAttribute(m) : _ == null || _ === e[m] && (C != "progress" || _) || Le(e, m, _, f[m], o), m = "checked", x != null && x != e[m] && Le(e, m, x, f[m], o));
  } else f === w || l && e.data == w || (e.data = w);
  return e;
}
function ht(e, t, a, n) {
  try {
    typeof e == "function" ? t ? t.__x = e(t) || 1 : n && (n = n.__c || n.__e) && (t = n.__x) && (n.__x = null, typeof t == "function" ? t() : e(null)) : e.current = t;
  } catch (o) {
    S.__e(o, a);
  }
}
function ft(e, t, a) {
  var n, o, s, i;
  if (S.unmount && S.unmount(e), !(n = e.ref) || n.current && n.current != e.__e || ht(n, null, t, e), n = e.__c) {
    if (n.componentWillUnmount) try {
      n.componentWillUnmount();
    } catch (l) {
      S.__e(l, t);
    }
    n.__P = n.__n = null;
  }
  if (n = e.__k) for (i = 0; i < n.length; i++) n[i] && ft(n[i], t, typeof e.type != "function" || a && !e.props.__P);
  !a && (n = e.__c) && (n = n.__z) && (o = ze(n, s = [])) && (n == e.__e && s.some(ie), ie(o), ie(n)), a || ie(e.__e), e.__e = e.__c = e.__ = null;
}
function la(e, t, a) {
  return this.constructor(e, a);
}
function bt(e, t) {
  var a, n, o, s;
  S.__ && S.__(e, t), t.nodeType == 9 && (t = t.documentElement), n = (a = e && 32 & e.__u) ? null : t.__k, t.__k = le(P, { children: [e] }), o = [], s = [], ut(t, t.__k, n || Ve, Ve, t.namespaceURI, n ? null : t.firstChild ? Ie.call(t.childNodes) : null, o, n ? n.__e : t.firstChild, a, s), sr(o, t.__k, s), t.__k.props.children = null;
}
function ca(e, t) {
  e && typeof e == "object" && (e.__u |= 32), bt(e, t);
}
function We(e) {
  function t(a) {
    var n, o;
    return this.getChildContext || (n = /* @__PURE__ */ new Set(), (o = {})[t.__c] = this, this.getChildContext = function() {
      return o;
    }, this.shouldComponentUpdate = function(s) {
      this.props.value != s.value && n.forEach(function(i) {
        i.__g |= 4, at(i);
      });
    }, this.sub = function(s) {
      n.add(s);
      var i = s.componentWillUnmount;
      s.componentWillUnmount = function() {
        n.delete(s), i && i.call(s);
      };
    }), a.children;
  }
  return t.__c = "__cC" + er++, t.__ = e, t.Provider = (t.Consumer = function(a, n) {
    return a.children(n);
  }).contextType = t, t;
}
function da(e) {
  return e.children;
}
function ma(e, t) {
  return le(da, { __P: t, children: e });
}
S = { __e: function(e, t, a, n) {
  for (var o, s, i; t = t.__; ) if ((o = t.__c) && !(1 & o.__g)) {
    o.__g |= 4;
    try {
      if ((i = (s = o.constructor) && s.getDerivedStateFromError) && o.setState(s.getDerivedStateFromError(e)), o.componentDidCatch && (o.componentDidCatch(e, n || {}), i = 1), i && 8 & o.__g) return void (o.__g |= 2);
    } catch (l) {
      e = l;
    }
  }
  throw Te = 0, e;
} }, Yt = 0, Y.prototype.setState = function(e, t) {
  var a = this.__s;
  a && a != this.state || (a = this.__s = ae({}, this.state)), typeof e == "function" && (e = e(ae({}, a), this.props)), e && (ae(a, e), this.__v && (t && this.__k.push(t), at(this)));
}, Y.prototype.forceUpdate = function(e) {
  this.__v && (this.__g |= 4, e && this.__h.push(e), at(this));
}, Y.prototype.render = P, re = [], Te = 0, Xt = function(e, t) {
  return e.__v.__b - t.__v.__b;
}, Fe = Symbol(), Jt = /(PointerCapture)$|Capture$/i, pt = 0, rt = {}, er = 0;
var pa = Symbol.for("pv"), ua = 0;
function r(e, t, a, n, o, s) {
  t || (t = {});
  var i, l, c = t;
  if ("ref" in c && typeof e != "function") for (l in c = {}, t) l == "ref" ? i = t[l] : c[l] = t[l];
  var d = { type: e, props: c, key: a, ref: i, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: pa, __v: --ua, __i: -1, __u: 0 };
  return S.vnode && S.vnode(d), d;
}
var oe, O, Xe, Mt, nt = Object.is, ue = 0, ir = [], ot = [], E = S, Ft = E.__b, zt = E.__r, Pt = E.diffed, Tt = E.__c, Vt = E.unmount, Ht = E.__;
function fe(e, t) {
  E.__h && E.__h(O, e, ue || t), ue = 0;
  var a = O.__H || (O.__H = { __: [], __h: [] });
  return e >= a.__.length && a.__.push({}), a.__[e];
}
function U(e) {
  return ue = 1, gt(mr, e);
}
function gt(e, t, a) {
  var n = fe(oe++, 2);
  if (n.t = e, !n.__c && (n.__ = [a ? a(t) : mr(void 0, t), function(s) {
    var i = (n.__N || n.__)[0], l = n.t(i, s);
    nt(i, l) || (n.__N = [l, n.__[1]], n.__c.setState({}));
  }], n.__c = O, !O.__f)) {
    O.__f = !0;
    var o = O.shouldComponentUpdate;
    O.shouldComponentUpdate = function(s, i, l) {
      var c = this.__H;
      if (!c) return !0;
      var d = !1, m = this.props != s;
      if (c.__.some(function(h) {
        h.__N && (d = !0, nt(h.__[0], h.__N[0]) || (m = !0));
      }), o) {
        var u = o.call(this, s, i, l);
        return d ? u || m : u;
      }
      return !d || m;
    };
  }
  return n.__;
}
function G(e, t) {
  var a = fe(oe++, 3);
  !E.__s && xt(a.__H, t) && (a.__P = !0, a.__ = e, a.u = t, O.__H.__h.push(a));
}
function ve(e, t) {
  var a = fe(oe++, 4);
  !E.__s && xt(a.__H, t) && (a.__P = !1, a.__ = e, a.u = t, O.__h.push(a));
}
function be(e) {
  return ue = 5, me(function() {
    return { current: e };
  }, []);
}
function lr(e, t, a) {
  ue = 6, ve(function() {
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
function me(e, t) {
  var a = fe(oe++, 7);
  return xt(a.__H, t) && (a.__ = e(), a.__H = t), a.__;
}
function _t(e, t) {
  return ue = 8, me(function() {
    return e;
  }, t);
}
function te(e) {
  var t = O.context[e.__c], a = fe(oe++, 9);
  return a.c = e, t ? (a.__ == null && (a.__ = !0, t.sub(O)), t.props.value) : e.__;
}
function cr(e, t) {
  E.useDebugValue && E.useDebugValue(t ? t(e) : e);
}
function dr() {
  var e = fe(oe++, 11);
  if (!e.__) {
    for (var t = O.__v; !t.__m && t.__; ) t = t.__;
    var a = t.__m || (t.__m = [0, 0]);
    e.__ = "P" + a[0] + "-" + a[1]++;
  }
  return e.__;
}
function ha() {
  var e;
  do {
    for (; e = ot.shift(); ) try {
      xe(e);
    } catch (a) {
      E.__e(a, { __: (e = e.__P) && e.__v });
    }
    for (; e = ir.shift(); ) {
      var t = e.__H;
      if (e.__P && t) try {
        t.__h.some(xe), t.__h.some(st), t.__h = [];
      } catch (a) {
        t.__h = [], E.__e(a, e.__v);
      }
    }
  } while (ot.length);
}
E.__b = function(e) {
  O = null, Ft && Ft(e);
}, E.__ = function(e, t) {
  e && t.__k && t.__k.__m && (e.__m = t.__k.__m), Ht && Ht(e, t);
}, E.__r = function(e) {
  zt && zt(e), oe = 0;
  var t = (O = e.__c).__H;
  t && (Xe == O ? O.__h = [] : (t.__h.some(xe), t.__h.some(st), oe = 0), t.__h = [], t.__.some(function(a) {
    a.__N && (a.__ = a.__N), a.u = a.__N = void 0;
  })), Xe = O;
}, E.diffed = function(e) {
  Pt && Pt(e);
  var t = e.__c;
  t && t.__H && (t.__H.__h.length && Bt(ir.push(t)), t.__H.__.some(function(a) {
    a.u && (a.__H = a.u);
  })), Xe = O = null;
}, E.__c = function(e, t) {
  t.some(function(a) {
    try {
      a.__h.some(xe), a.__h = a.__h.filter(function(n) {
        return !n.__ || st(n);
      });
    } catch (n) {
      a.__h = [function() {
        throw n;
      }];
    }
  }), Tt && Tt(e, t);
}, E.unmount = function(e) {
  Vt && Vt(e);
  var t, a, n = e.__c;
  n && n.__H && (n.__H.__.some(function(o) {
    try {
      if (o.__P && o.__c) {
        if (a === void 0) {
          for (a = e.__; a && (!a.__c || !a.__c.__P); ) a = a.__;
          a = a && a.__c;
        }
        o.__P = a, Bt(ot.push(o));
      } else xe(o);
    } catch (s) {
      t = s;
    }
  }), n.__H = void 0, t && E.__e(t, n.__v));
};
var Rt = typeof requestAnimationFrame == "function";
function fa(e) {
  var t, a = function() {
    clearTimeout(n), Rt && cancelAnimationFrame(t), setTimeout(e);
  }, n = setTimeout(a, 35);
  Rt && (t = requestAnimationFrame(a));
}
function Bt(e) {
  e != 1 && Mt == E.requestAnimationFrame || ((Mt = E.requestAnimationFrame) || fa)(ha);
}
function xe(e) {
  var t = O, a = e.__c;
  typeof a == "function" && (e.__c = void 0, a()), O = t;
}
function st(e) {
  var t = O;
  e.__c = e.__(), O = t;
}
function xt(e, t) {
  return !e || e.length != t.length || t.some(function(a, n) {
    return !nt(a, e[n]);
  });
}
function mr(e, t) {
  return typeof t == "function" ? t(e) : t;
}
var Dt = function(e, t, a) {
  return e == null ? null : ce(ce(e).map(t.bind(a)));
}, ba = { map: Dt, forEach: Dt, count: function(e) {
  return e ? ce(e).length : 0;
}, only: function(e) {
  var t = ce(e);
  if (t.length != 1) throw "Children.only";
  return t[0];
}, toArray: ce }, Re = Object.assign;
function it(e, t) {
  for (var a in e) if (a != "__source" && e[a] !== t[a]) return !0;
  for (var n in t) if (n != "__source" && !(n in e)) return !0;
  return !1;
}
var ga = /^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;
function _a() {
  function e(t, a) {
    this.props = t, this.context = a;
  }
  return (e.prototype = new Y()).isPureReactComponent = !0, e.prototype.shouldComponentUpdate = function(t, a) {
    return it(this.props, t) || it(this.state, a);
  }, e;
}
var xa = /* @__PURE__ */ _a(), va = Symbol.for("react.forward_ref");
function W(e) {
  function t(a) {
    var n = Re({}, a);
    return delete n.ref, e(n, a.ref || null);
  }
  return t.$$typeof = va, t.render = e, t.prototype.isReactComponent = !0, t.displayName = "ForwardRef(" + (e.displayName || e.name) + ")", t;
}
function pr(e) {
  e();
}
function ur(e) {
  return e;
}
function hr() {
  return [!1, pr];
}
var fr = ve;
function ya(e) {
  var t = be(e);
  return t.current = e, function() {
    return t.current.apply(void 0, arguments);
  };
}
function wa(e, t) {
  function a(o) {
    var s = this.props.ref;
    return s != o.ref && s && (typeof s == "function" ? s(null) : s.current = null), t ? !t(this.props, o) || s != o.ref : it(this.props, o);
  }
  function n(o) {
    return this.shouldComponentUpdate = a, ee(e, o);
  }
  return n.displayName = "Memo(" + (e.displayName || e.name) + ")", n.prototype.isReactComponent = !0, n.type = e, n;
}
function br(e, t) {
  var a = ma(e, t);
  return a.containerInfo = t, a;
}
var pe, Pe, Et, gr = Symbol.for("react.element"), ka = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, Na = /[A-Z0-9]/g, Ca = typeof document < "u", _r = /* @__PURE__ */ vr(function(e, t, a) {
  var n = S.__s || Pe ? (a || t)() : t(), o = U({ t: { __: n, u: t } }), s = o[0].t, i = o[1];
  return ve(function() {
    s.__ = n, s.u = t, Je(s) && i({ t: s });
  }, [e, n, t]), G(function() {
    return Je(s) && i({ t: s }), e(function() {
      Je(s) && i({ t: s });
    });
  }, [e]), n;
});
function Je(e) {
  try {
    return !Object.is(e.__, e.u());
  } catch {
    return !0;
  }
}
var Sa = function(e) {
  return /fil|che|rad/.test(e);
};
function xr(e, t, a) {
  return t.__k == null && (t.textContent = ""), bt(e, t), typeof a == "function" && a(), e ? e.__c : null;
}
function $a(e, t, a) {
  return ca(e, t), typeof a == "function" && a(), e ? e.__c : null;
}
Y.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
  Object.defineProperty(Y.prototype, e, { configurable: !0, get: function() {
    return this["UNSAFE_" + e];
  }, set: function(t) {
    Object.defineProperty(this, e, { configurable: !0, writable: !0, value: t });
  } });
});
var Ot = S.event;
S.event = function(e) {
  return Ot && (e = Ot(e)), e.persist = function() {
  }, e.isPropagationStopped = function() {
    return this.cancelBubble;
  }, e.isDefaultPrevented = function() {
    return this.defaultPrevented;
  }, e.nativeEvent = e;
};
var Aa = { configurable: !0, get: function() {
  return this.class;
} }, jt = S.vnode;
function vr(e) {
  if (!Et) {
    Et = !0;
    var t = S.__r;
    S.__r = function(n) {
      t && t(n), 32 & n.__u && (Pe = n), pe = n.__c;
    };
    var a = S.diffed;
    S.diffed = function(n) {
      a && a(n), pe = null, Pe == n && (Pe = null);
    };
  }
  return e;
}
S.vnode = function(e) {
  if (typeof e.type == "string") (function(n) {
    var o = n.props, s = n.type, i = {}, l = s.indexOf("-") == -1;
    for (var c in o) {
      var d = o[c];
      if (!(c == "value" && "defaultValue" in o && d == null || Ca && c == "children" && s == "noscript" || c == "class" || c == "className")) {
        if (c == "style" && d && d.constructor == Object) {
          var m = void 0;
          for (var u in d) typeof d[u] != "number" || ga.test(u) || (m || (m = d = Re({}, d)), d[u] += "px");
        } else if (c == "defaultValue" && "value" in o && o.value == null) c = "value";
        else if (c == "download" && d === !0) d = "";
        else if (c == "translate" && d === "no") d = !1;
        else if (c[0] == "o" && c[1] == "n") {
          var h = c.toLowerCase();
          h == "ondoubleclick" ? c = "ondblclick" : h != "onchange" || s != "input" && s != "textarea" || Sa(o.type) ? h == "onfocus" ? c = "onfocusin" : h == "onblur" && (c = "onfocusout") : h = c = "oninput", h == "oninput" && i[c = h] && (c = "oninputCapture");
        } else l && ka.test(c) ? c = c.replace(Na, "-$&").toLowerCase() : d === null && (d = void 0);
        i[c] = d;
      }
    }
    if (s == "select") {
      var p = i.defaultValue != null ? i.defaultValue : i.multiple && Array.isArray(i.value) ? i.value : null;
      p != null && (i.value = ce(o.children).forEach(function(g) {
        g.props.selected = i.multiple ? p.indexOf(g.props.value) != -1 : p == g.props.value;
      }));
    }
    o.class && !o.className ? (i.class = o.class, Object.defineProperty(i, "className", Aa)) : o.className && (i.class = i.className = o.className), n.props = i;
  })(e);
  else if (typeof e.type == "function" && ("ref" in e.props && "prototype" in e.type && e.type.prototype.render && (e.ref = e.props.ref, delete e.props.ref), e.type.defaultProps)) {
    var t = Re({}, e.props);
    for (var a in e.type.defaultProps) t[a] === void 0 && (t[a] = e.type.defaultProps[a]);
    e.props = t;
  }
  e.ref && !("ref" in e.props) && Object.defineProperty(e.props, "ref", { value: e.ref, configurable: !0, writable: !0 }), e.$$typeof = gr, jt && jt(e);
};
var yr = /* @__PURE__ */ vr(function(e) {
  if (e.then) {
    if (e.status == "fulfilled") return e.value;
    throw e.status == "rejected" ? e.reason : (e.status || (e.status = "pending", e.then(function(n) {
      e.status = "fulfilled", e.value = n;
    }, function(n) {
      e.status = "rejected", e.reason = n;
    })), e);
  }
  var t = e.__c, a = pe.__n[t];
  return a ? (pe[t] || (pe[t] = !0, a.sub(pe)), a.props.value) : e.__;
}), La = { ReactCurrentDispatcher: { current: { readContext: yr, useCallback: _t, useContext: te, useDebugValue: cr, useDeferredValue: ur, useEffect: G, useId: dr, useImperativeHandle: lr, useInsertionEffect: fr, useLayoutEffect: ve, useMemo: me, useReducer: gt, useRef: be, useState: U, useSyncExternalStore: _r, useTransition: hr } } }, Ma = Symbol.for("pv");
function wr(e, t, a) {
  if (e) {
    var n = e.__c && e.__c.__H;
    n && (n.__.forEach(function(o) {
      o.__P != null && (typeof o.__c == "function" && o.__c(), o.__c = o.__H = void 0);
    }), n.__h = e.__c.__h = []), typeof e.type == "string" && (e.__u |= 8), (e = Re({ constructor: Ma }, e)).__c != null && (e.__c.__P == a && (e.__c.__P = t), e.__c.__g |= 4, e.__c = e.ref = null), e.__k = e.__k && e.__k.map(function(o) {
      return wr(o, t, a);
    });
  }
  return e;
}
function kr(e, t, a) {
  return e && a && (e.__v = null, e.__k = e.__k && e.__k.map(function(n) {
    return kr(n, t, a);
  }), e.__c && e.__c.__P == t && (e.__e && a.appendChild(e.__e), e.__c.__g |= 4, e.__c.__P = a)), e;
}
function Fa() {
  function e() {
    this.__u = 0, this.i = null, this.__b = null;
  }
  return (function() {
    var t = S.__e;
    S.__e = function(n, o, s, i) {
      if (n && n.then) {
        for (var l, c = o; c = c.__; ) if ((l = c.__c) && l.__c) return s && !s.__c && (o.__c.__H = void 0), l.__c(n, o);
      }
      t(n, o, s, i);
    };
    var a = S.unmount;
    S.unmount = function(n) {
      var o = n.__c;
      o && o.__R && o.__R(), a && a(n);
    };
  })(), (e.prototype = new Y()).__c = function(t, a) {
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
          n.__v.__k[0] = kr(d, d.__c.__P, d.__c.__O);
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
        this.__v.__k[0] = wr(this.__b, n, o.__O = o.__P);
      }
      this.__b = null;
    }
    return [ee(P, null, a.__a ? null : t.children), a.__a && ee(P, null, t.fallback)];
  }, e;
}
var za = /* @__PURE__ */ Fa();
function Pa(e) {
  var t, a, n, o = null;
  function s(i) {
    if (t || (t = e()).then(function(l) {
      l && (o = l.default || l), n = !0;
    }, function(l) {
      a = l, n = !0;
    }), a) throw a;
    if (!n) throw t;
    return o ? ee(o, i) : null;
  }
  return s.displayName = "Lazy", s;
}
function Ta(e) {
  return ee.bind(null, e);
}
function Be(e) {
  return !!e && e.$$typeof === gr;
}
function Va(e) {
  return Be(e) && e.type == P;
}
function Ha(e) {
  return !!e && typeof e.displayName == "string" && e.displayName.indexOf("Memo(") == 0;
}
function Ra(e) {
  return Be(e) ? ta.apply(null, arguments) : e;
}
function Nr(e) {
  return !!e.__k && (bt(null, e), !0);
}
function Ba(e) {
  return e && (e.__v && e.__v.__e || e.nodeType == 1 && e) || null;
}
var Da = function(e, t) {
  var a, n = S.debounceRendering;
  S.debounceRendering = function(s) {
    a = s;
  };
  try {
    var o = e(t);
    return a && a(), o;
  } finally {
    S.debounceRendering = n;
  }
};
function Ea(e, t) {
  return e(t);
}
var I = { useState: U, useId: dr, useReducer: gt, useEffect: G, useLayoutEffect: ve, useInsertionEffect: fr, useTransition: hr, useDeferredValue: ur, useSyncExternalStore: _r, useEffectEvent: ya, startTransition: pr, useRef: be, useImperativeHandle: lr, useMemo: me, useCallback: _t, useContext: te, use: yr, useDebugValue: cr, version: "19.0.0", Children: ba, render: xr, hydrate: $a, unmountComponentAtNode: Nr, createPortal: br, createElement: ee, createContext: We, createFactory: Ta, cloneElement: Ra, createRef: ra, Fragment: P, isValidElement: Be, isElement: Be, isFragment: Va, isMemo: Ha, findDOMNode: Ba, Component: Y, PureComponent: xa, memo: wa, forwardRef: W, flushSync: Da, unstable_batchedUpdates: Ea, StrictMode: P, Suspense: za, lazy: Pa, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: La };
function Oa(e) {
  return {
    // eslint-disable-next-line
    render: function(t) {
      xr(t, e);
    },
    // eslint-disable-next-line
    unmount: function() {
      Nr(e);
    }
  };
}
const Cr = We(null);
function ja() {
  return te(Cr) ?? void 0;
}
const Ua = ({ container: e, children: t }) => /* @__PURE__ */ r(Cr.Provider, { value: e, children: t });
class qa extends Y {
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
function Ia(e) {
  const t = new CSSStyleSheet();
  try {
    t.replaceSync(e);
  } catch (a) {
    console.warn("[HassBridge] Failed to construct CSSStyleSheet synchronously:", a);
  }
  return t;
}
function Wa(e, t, a) {
  if ("adoptedStyleSheets" in e && Array.isArray(e.adoptedStyleSheets))
    e.adoptedStyleSheets = [...e.adoptedStyleSheets, t];
  else {
    const n = document.createElement("style");
    n.textContent = a, e.appendChild(n);
  }
}
function Sr(e) {
  const { component: t, styles: a, onHassChange: n, cardSize: o = 4, getStubConfig: s } = e, i = Ia(a);
  class l extends HTMLElement {
    constructor() {
      super(), this._shadowRoot = this.attachShadow({ mode: "open" }), Wa(this._shadowRoot, i, a), this._appContainer = document.createElement("div"), this._appContainer.className = "ha-react-app-root w-full min-h-full dark", this._portalContainer = document.createElement("div"), this._portalContainer.className = "ha-react-portal-root dark", this._shadowRoot.appendChild(this._appContainer), this._shadowRoot.appendChild(this._portalContainer);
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
      this._root || (this._root = Oa(this._appContainer)), this._syncTheme(), this._render();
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
        /* @__PURE__ */ r(qa, { name: m, children: /* @__PURE__ */ r(Ua, { container: this._portalContainer, children: /* @__PURE__ */ r(t, { ...d }) }) })
      );
    }
  }
  return l;
}
const Ut = (e) => {
  let t;
  const a = /* @__PURE__ */ new Set(), n = (d, m) => {
    const u = typeof d == "function" ? d(t) : d;
    if (!Object.is(u, t)) {
      const h = t;
      t = m ?? (typeof u != "object" || u === null) ? u : Object.assign({}, t, u), a.forEach((p) => p(t, h));
    }
  }, o = () => t, l = { setState: n, getState: o, getInitialState: () => c, subscribe: (d) => (a.add(d), () => a.delete(d)) }, c = t = e(n, o, l);
  return l;
}, Ga = ((e) => e ? Ut(e) : Ut), Ka = (e) => e;
function Za(e, t = Ka) {
  const a = I.useSyncExternalStore(
    e.subscribe,
    I.useCallback(() => t(e.getState()), [e, t]),
    () => t(e.getInitialState())
  );
  return I.useDebugValue(a), a;
}
const qt = (e) => {
  const t = Ga(e), a = (n) => Za(t, n);
  return Object.assign(a, t), a;
}, Qa = ((e) => e ? qt(e) : qt);
async function q(e, t) {
  if (!e?.connection) return null;
  try {
    return await e.connection.sendMessagePromise(t);
  } catch (a) {
    return a?.code === "unknown_command" ? console.debug(`WebSocket RPC endpoint [${t.type}] not registered on backend.`) : console.error(`WebSocket RPC failed [${t.type}]:`, a), null;
  }
}
const et = /* @__PURE__ */ new Map(), Ya = (e, t) => ({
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
              case "snapshot": {
                const i = s.data, l = i?.managed_nodes || s.managed_nodes || [], c = i?.unmanaged_candidates || s.unmanaged_candidates || [], d = i?.summary || null;
                e((m) => {
                  const u = { ...m.selectedBrands }, h = { ...m.selectedVersions };
                  for (const p of l)
                    u[p.node_id] || (u[p.node_id] = p.brand), h[p.node_id] || (h[p.node_id] = p.latest_version || p.installed_version);
                  return {
                    fleetNodes: l,
                    unmanagedCandidates: c,
                    fleetSummary: d,
                    isLoading: !1,
                    selectedBrands: u,
                    selectedVersions: h
                  };
                });
                break;
              }
              case "ota_progress": {
                const { node_id: i, in_progress: l, progress: c, status: d, state: m } = s.data;
                e((u) => ({
                  fleetNodes: u.fleetNodes.map(
                    (h) => h.node_id === i ? {
                      ...h,
                      ota_in_progress: l,
                      ota_state: m || h.ota_state,
                      ota_progress: c,
                      status_message: d
                    } : h
                  )
                }));
                break;
              }
              case "action_progress": {
                const { node_id: i, in_progress: l, progress: c, status: d, state: m } = s.data;
                e((u) => ({
                  fleetNodes: u.fleetNodes.map(
                    (h) => h.node_id === i ? {
                      ...h,
                      action_in_progress: l,
                      action_state: m || h.action_state,
                      status_message: d
                    } : h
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
      return o?.code === "unknown_command" ? (console.debug("LinkerLabs fleet subscription endpoint not registered; backend integration not yet active."), e({ isLoading: !1 }), () => {
      }) : (console.warn("WebSocket subscription fallback to polling:", o), await n(), () => {
      });
    }
  },
  fetchFleet: async (a = !1) => {
    const { hass: n } = t();
    if (!n) return;
    a || e({ isLoading: !0 });
    const o = await q(n, {
      type: "linkerlabs/fleet/get_devices"
    });
    if (o) {
      const s = o.managed_nodes || [], i = o.unmanaged_candidates || [], l = o.summary || null;
      e((c) => {
        const d = { ...c.selectedBrands }, m = { ...c.selectedVersions };
        for (const u of s)
          d[u.node_id] || (d[u.node_id] = u.brand), m[u.node_id] || (m[u.node_id] = u.latest_version || u.installed_version);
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
    const { hass: a, fetchFleet: n } = t();
    if (a) {
      e({ isRefreshing: !0 });
      try {
        await q(a, { type: "linkerlabs/fleet/refresh" }), await q(a, { type: "linkerlabs/fleet/probe_node" }), await n(!0);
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
    a && (s.entry_id = a), await q(n, s), await o(!0);
  },
  restartNode: async (a) => {
    const { hass: n } = t();
    return n ? (await q(n, {
      type: "linkerlabs/fleet/restart_node",
      entry_id: a
    }))?.success ?? !1 : !1;
  },
  adoptCandidate: async (a) => {
    const { hass: n, unmanagedCandidates: o, fetchFleet: s } = t(), i = o.find(
      (c) => c.entry_id === a || c.mac === a
    );
    if (!i || !n) return !1;
    const l = await q(n, {
      type: "linkerlabs/fleet/adopt_device",
      entry_id: i.entry_id,
      mac: i.mac,
      host: i.host
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  requestDiagnostics: async (a, n) => {
    const { minIntervalMs: o = 0, timeout: s = 4 } = n || {}, i = t(), l = i.telemetryTimestamps[a] || 0;
    if (o > 0 && Date.now() - l < o) {
      const m = i.fleetNodes.find(
        (u) => u.entry_id === a || u.node_id === a
      );
      if (m?.advanced_telemetry && Object.keys(m.advanced_telemetry).length > 0)
        return m.advanced_telemetry;
    }
    const c = et.get(a);
    if (c)
      return c;
    e((m) => ({
      isFetchingTelemetry: { ...m.isFetchingTelemetry, [a]: !0 }
    }));
    const d = (async () => {
      try {
        const { hass: m } = t(), u = new Promise((g, _) => {
          setTimeout(() => _(new Error("Telemetry request timeout")), (s + 2) * 1e3);
        }), h = q(m, {
          type: "linkerlabs/node/request_diagnostics",
          entry_id: a,
          timeout: s
        }), p = await Promise.race([h, u]);
        if (p?.diagnostics) {
          const g = Date.now();
          return e((_) => ({
            telemetryTimestamps: { ..._.telemetryTimestamps, [a]: g },
            fleetNodes: _.fleetNodes.map(
              (x) => x.entry_id === a || x.node_id === a ? { ...x, advanced_telemetry: p.diagnostics } : x
            )
          })), p.diagnostics;
        }
        return null;
      } catch {
        return null;
      } finally {
        et.delete(a), e((m) => ({
          isFetchingTelemetry: { ...m.isFetchingTelemetry, [a]: !1 }
        }));
      }
    })();
    return et.set(a, d), d;
  },
  setVerboseDebug: async (a, n) => {
    const { hass: o } = t();
    e((s) => ({
      isTogglingVerboseDebug: { ...s.isTogglingVerboseDebug, [a]: !0 },
      fleetNodes: s.fleetNodes.map(
        (i) => i.entry_id === a || i.node_id === a ? { ...i, is_verbose_debug: n } : i
      )
    }));
    try {
      const s = await q(o, {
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
    const { hass: o } = t();
    return (await q(o, {
      type: "linkerlabs/node/save_metadata",
      entry_id: a,
      ...n
    }))?.success ? (e((i) => ({
      fleetNodes: i.fleetNodes.map(
        (l) => l.entry_id === a || l.node_id === a ? { ...l, ...n } : l
      )
    })), !0) : !1;
  }
}), Xa = (e, t) => ({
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
        const c = n.toLowerCase(), d = l.brand_available_versions?.[c], m = d && d.length > 0 ? d : c === l.brand.toLowerCase() ? l.available_versions : [];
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
      const m = d instanceof Error ? d.message : String(d);
      e((u) => ({
        errors: { ...u.errors, [a.node_id]: m }
      }));
    } finally {
      e((d) => ({
        submitting: { ...d.submitting, [a.node_id]: !1 }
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
    const l = await q(n, {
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
    const l = await q(n, {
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
    const l = await q(n, {
      type: "linkerlabs/fleet/cancel_flash",
      entry_id: i.entry_id,
      node_id: i.node_id
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  batchFlash: async (a, n, o) => {
    const { hass: s, fleetNodes: i, selectedBrands: l, selectedVersions: c, fetchFleet: d } = t();
    if (!s) return;
    const m = o ? i.filter((u) => o.includes(u.node_id)) : i.filter((u) => u.is_online !== !1);
    for (const u of m) {
      const h = n || l[u.node_id] || u.brand, p = a || c[u.node_id] || u.latest_version;
      e((g) => ({
        submitting: { ...g.submitting, [u.node_id]: !0 }
      }));
      try {
        await s.connection.sendMessagePromise({
          type: "linkerlabs/fleet/flash_node",
          entry_id: u.entry_id,
          target_brand: h,
          target_version: p
        });
      } catch (g) {
        const _ = g instanceof Error ? g.message : String(g);
        e((x) => ({
          errors: { ...x.errors, [u.node_id]: _ }
        }));
      } finally {
        e((g) => ({
          submitting: { ...g.submitting, [u.node_id]: !1 }
        }));
      }
    }
    await d(!0);
  },
  getReleaseNotes: async (a, n) => {
    const { hass: o, changelogCache: s } = t(), i = a || "latest", l = n ? `${n}/${i}` : i;
    if (s[l])
      return s[l];
    const c = await q(o, {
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
}), Ja = (e, t) => ({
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
  sendTerminalData: async (a, n) => (await q(t().hass, {
    type: "linkerlabs/terminal/send",
    entry_id: a,
    data: n
  }))?.success ?? !1
}), en = (e, t) => ({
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
      l && s(l.entry_id);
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
}), V = Qa((e, t, a) => ({
  hass: null,
  setHass: (n) => {
    e({ hass: n });
  },
  ...Ya(e, t),
  ...Xa(e, t),
  ...Ja(e, t),
  ...en(e, t)
}));
function tn(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown") return "—";
  const t = typeof e == "number" ? e : parseInt(String(e), 10);
  if (isNaN(t)) return "—";
  const a = Math.floor(t / 3600), n = Math.floor(t % 3600 / 60);
  return a > 24 ? `${Math.floor(a / 24)}d ${a % 24}h` : `${a}h ${n}m`;
}
function vt(e, t) {
  if (!e || !t) return !1;
  const a = e.replace(/^v/, "").split("(")[0].trim(), n = t.replace(/^v/, "").split("(")[0].trim();
  return !a || !n || a === "unknown" || n === "unknown" || a.startsWith("202") ? !1 : a !== n;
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
function rn(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { bars: 0, label: "Offline", raw: "—", color: "text-ha-muted" };
  const t = String(e), a = typeof e == "number" ? e : parseInt(t, 10);
  return isNaN(a) ? { bars: 0, label: "Offline", raw: "—", color: "text-ha-muted" } : a >= -60 ? { bars: 4, label: `${a} dBm (Excellent)`, raw: `${a} dBm`, color: "text-emerald-400" } : a >= -70 ? { bars: 3, label: `${a} dBm (Good)`, raw: `${a} dBm`, color: "text-emerald-400" } : a >= -80 ? { bars: 2, label: `${a} dBm (Fair)`, raw: `${a} dBm`, color: "text-amber-400" } : { bars: 1, label: `${a} dBm (Weak)`, raw: `${a} dBm`, color: "text-rose-400" };
}
function an(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { status: "normal", label: "Offline", volts: null, badgeClass: "text-ha-muted" };
  const t = typeof e == "number" ? e : parseFloat(String(e));
  return isNaN(t) ? { status: "normal", label: "Offline", volts: null, badgeClass: "text-ha-muted" } : t >= 3.15 && t <= 3.45 ? { status: "normal", label: `${t.toFixed(2)}V`, volts: t, badgeClass: "text-emerald-400" } : t >= 3 && t <= 3.6 ? { status: "warning", label: `${t.toFixed(2)}V (Marginal)`, volts: t, badgeClass: "text-amber-400" } : { status: "critical", label: `${t.toFixed(2)}V (Fault)`, volts: t, badgeClass: "text-rose-400 font-bold" };
}
function $r(e, t) {
  const n = V((o) => o.hass);
  return me(() => {
    const o = e.is_online !== !1, s = Object.values(e.diagnostics || {}), i = (v) => {
      const R = s.find(v);
      if (!R) return null;
      const Z = n?.states?.[R.entity_id], J = Z && Z.state !== "unavailable" && Z.state !== "unknown" ? Z.state : R.state;
      return !J || J === "unavailable" || J === "unknown" ? null : J;
    }, l = i((v) => v.entity_id.includes("supply_voltage") || v.entity_id.includes("voltage")), c = i((v) => v.entity_id.includes("power_supply_fault")), d = o && (c === "on" || e.advanced_telemetry?.power_fault === !0), m = an(l || e.advanced_telemetry?.supply_voltage), u = l && !isNaN(parseFloat(l)) ? `${parseFloat(l).toFixed(2)} V` : e.advanced_telemetry?.supply_voltage != null ? `${Number(e.advanced_telemetry.supply_voltage).toFixed(2)} V (Cached)` : o ? "3.30 V" : "—", h = i(
      (v) => v.entity_id.includes("bus_cable_disconnected") || v.entity_id.includes("silent")
    ), p = i((v) => v.entity_id.includes("bus_polarity")), g = i((v) => v.entity_id.includes("bus_protocol_port")) || (o ? "UART2 (CN105/S21)" : "Offline"), _ = o && (h === "on" || e.advanced_telemetry?.cable_disconnected === !0), x = o && (p === "on" || e.advanced_telemetry?.polarity_reversed === !0), N = o && !_ && !x, w = i((v) => v.entity_id.includes("reset_reason")) || e.advanced_telemetry?.reset_reason || "Power-on / Normal", b = i((v) => v.entity_id.includes("boot_count")) || (e.advanced_telemetry?.boot_count != null ? String(e.advanced_telemetry.boot_count) : "1"), H = e.active_slot || "ota_0", z = i((v) => v.entity_id.includes("outdoor_temperature")), B = i((v) => v.entity_id.includes("compressor_frequency")), j = z && !isNaN(parseFloat(z)) ? `${parseFloat(z).toFixed(1)}°C` : null, y = B && !isNaN(parseFloat(B)) ? `${parseInt(B, 10)} Hz` : null, A = i((v) => v.entity_id.includes("wifi_signal") || v.entity_id.includes("wifi")), $ = rn(A || (e.advanced_telemetry?.initial_rssi != null ? e.advanced_telemetry.initial_rssi : null)), M = i((v) => v.entity_id.includes("uptime")), X = tn(M), K = [];
    return d && K.push("24VAC / 3V3 Rail Power Fault Detected"), _ && K.push("HVAC Comm Cable Disconnected or Silent"), x && K.push("HVAC UART Bus Polarity Reversed"), {
      voltage: {
        raw: u,
        volts: m.volts,
        isFault: d,
        health: m
      },
      bus: {
        cableDisconnected: _,
        polarityReversed: x,
        port: g,
        isHealthy: N
      },
      silicon: {
        resetReason: w,
        bootCount: b,
        activeSlot: H
      },
      hvac: {
        outdoorTemp: j,
        compressorHz: y
      },
      network: {
        wifiSignal: $,
        uptime: X,
        host: e.host,
        port: e.ota_port
      },
      hasAlert: K.length > 0,
      alertMessages: K
    };
  }, [e, n]);
}
function yt(e, t) {
  const a = V((d) => d.mockAllUpdatesAvailable), n = typeof e == "object" && e !== null ? e.installed_version : e, o = typeof e == "object" && e !== null ? e.latest_version : t, s = vt(n, o), i = !!a;
  return {
    hasUpdate: i || s,
    isRealUpdate: s,
    isMocked: i,
    targetVersion: s ? o || "" : i ? "v0.2.0-preview" : o || ""
  };
}
function It(e, t, a) {
  if (a) return !0;
  const n = typeof e == "object" && e !== null ? e.installed_version : e, o = typeof e == "object" && e !== null ? e.latest_version : t;
  return vt(n, o);
}
function Ar(e) {
  var t, a, n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var o = e.length;
    for (t = 0; t < o; t++) e[t] && (a = Ar(e[t])) && (n && (n += " "), n += a);
  } else for (a in e) e[a] && (n && (n += " "), n += a);
  return n;
}
function Lr() {
  for (var e, t, a = 0, n = "", o = arguments.length; a < o; a++) (e = arguments[a]) && (t = Ar(e)) && (n && (n += " "), n += t);
  return n;
}
const Wt = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, Gt = Lr, Mr = (e, t) => (a) => {
  var n;
  if (t?.variants == null) return Gt(e, a?.class, a?.className);
  const { variants: o, defaultVariants: s } = t, i = Object.keys(o).map((d) => {
    const m = a?.[d], u = s?.[d];
    if (m === null) return null;
    const h = Wt(m) || Wt(u);
    return o[d][h];
  }), l = a && Object.entries(a).reduce((d, m) => {
    let [u, h] = m;
    return h === void 0 || (d[u] = h), d;
  }, {}), c = t == null || (n = t.compoundVariants) === null || n === void 0 ? void 0 : n.reduce((d, m) => {
    let { class: u, className: h, ...p } = m;
    return Object.entries(p).every((g) => {
      let [_, x] = g;
      return Array.isArray(x) ? x.includes({
        ...s,
        ...l
      }[_]) : {
        ...s,
        ...l
      }[_] === x;
    }) ? [
      ...d,
      u,
      h
    ] : d;
  }, []);
  return Gt(e, i, c, a?.class, a?.className);
};
function T(...e) {
  return Lr(e);
}
const nn = Mr(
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
function ye({ className: e, variant: t, ...a }) {
  return /* @__PURE__ */ r("div", { className: T(nn({ variant: t }), e), ...a });
}
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const on = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Fr = (...e) => e.filter((t, a, n) => !!t && t.trim() !== "" && n.indexOf(t) === a).join(" ").trim();
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var sn = {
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
const ln = W(
  ({
    color: e = "currentColor",
    size: t = 24,
    strokeWidth: a = 2,
    absoluteStrokeWidth: n,
    className: o = "",
    children: s,
    iconNode: i,
    ...l
  }, c) => ee(
    "svg",
    {
      ref: c,
      ...sn,
      width: t,
      height: t,
      stroke: e,
      strokeWidth: n ? Number(a) * 24 / Number(t) : a,
      className: Fr("lucide", o),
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
const L = (e, t) => {
  const a = W(
    ({ className: n, ...o }, s) => ee(ln, {
      ref: s,
      iconNode: t,
      className: Fr(`lucide-${on(e)}`, n),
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
const cn = [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
], he = L("Activity", cn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dn = [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
], mn = L("ArrowDown", dn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pn = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m4.9 4.9 14.2 14.2", key: "1m5liu" }]
], un = L("Ban", pn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hn = [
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
], fn = L("Bug", hn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bn = [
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
], gn = L("Cable", bn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _n = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], we = L("Check", _n);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xn = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], wt = L("ChevronDown", xn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vn = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]], yn = L("ChevronUp", vn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wn = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
], zr = L("CircleAlert", wn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const kn = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m16 12-4-4-4 4", key: "177agl" }],
  ["path", { d: "M12 16V8", key: "1sbj14" }]
], Nn = L("CircleArrowUp", kn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Cn = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], ct = L("CircleCheck", Cn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Sn = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]], Kt = L("Circle", Sn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $n = [
  ["path", { d: "M12 13v8", key: "1l5pq0" }],
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }]
], An = L("CloudUpload", $n);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ln = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], Pr = L("Copy", Ln);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Mn = [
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
], Ge = L("Cpu", Mn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fn = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
], ke = L("FileText", Fn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zn = [
  ["line", { x1: "6", x2: "6", y1: "3", y2: "15", key: "17qcm7" }],
  ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["path", { d: "M18 9a9 9 0 0 1-9 9", key: "n2h4wq" }]
], Pn = L("GitBranch", zn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Tn = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
], Vn = L("History", Tn);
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
], De = L("Layers", Hn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Rn = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]], de = L("LoaderCircle", Rn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Bn = [
  ["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", key: "1vaf9d" }],
  ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", key: "u1ii0m" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", key: "1j5fej" }],
  ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", key: "10b0cb" }]
], Dn = L("Radio", Bn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const En = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], Tr = L("RefreshCw", En);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const On = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], Vr = L("RotateCcw", On);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jn = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
], Un = L("Search", jn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qn = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
], In = L("Send", qn);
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
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], Ee = L("ShieldCheck", Wn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Gn = [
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
], kt = L("Sparkles", Gn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Kn = [
  ["polyline", { points: "4 17 10 11 4 5", key: "akl6gq" }],
  ["line", { x1: "12", x2: "20", y1: "19", y2: "19", key: "q2wloq" }]
], dt = L("Terminal", Kn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zn = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
], Qn = L("Trash2", Zn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Yn = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
], Ne = L("TriangleAlert", Yn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xn = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
], Jn = L("Wifi", Xn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const eo = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], Hr = L("X", eo);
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
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
], Nt = L("Zap", to), ro = ({ isAuthentic: e = !0, className: t = "" }) => /* @__PURE__ */ r(
  "span",
  {
    className: `inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md text-[10px] sm:text-[11px] font-mono uppercase font-semibold tracking-wide border ${e ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" : "bg-rose-500/10 text-rose-400 border-rose-500/30"} ${t}`,
    title: e ? "Verified Authentic LinkerLabs Hardware" : "Unverified Hardware",
    children: [
      /* @__PURE__ */ r(Ee, { className: "h-3 sm:h-3.5 w-3 sm:w-3.5" }),
      /* @__PURE__ */ r("span", { className: "hidden sm:inline", children: e ? "Genuine Hardware" : "Unverified HW" }),
      /* @__PURE__ */ r("span", { className: "sm:hidden", children: e ? "Genuine" : "Unverified" })
    ]
  }
), Rr = ({
  isOnline: e,
  hasUpdate: t = !1,
  hasError: a = !1,
  status: n,
  className: o = ""
}) => {
  const s = n || (a ? "error" : e ? t ? "update" : "online" : "offline");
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
}, ao = ({
  isOnline: e,
  hasUpdate: t = !1,
  hasError: a = !1,
  status: n,
  showLabel: o = !0,
  className: s = ""
}) => {
  const i = n || (a ? "error" : e ? t ? "update" : "online" : "offline"), l = {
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
          Rr,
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
}, no = ({ brand: e, className: t = "" }) => /* @__PURE__ */ r(ye, { variant: "brand", className: t, children: e.toUpperCase() }), oo = ({ version: e, hasUpdate: t = !1, className: a = "" }) => {
  const n = e || "1.0.0", s = (n.includes("/") ? n.split("/").pop() : n).replace(/^v/, "");
  return /* @__PURE__ */ r(
    ye,
    {
      variant: t ? "version" : "outline",
      className: `${t ? "border-amber-500/40 text-amber-300 font-semibold" : "border-ha-border text-ha-text"} ${a}`,
      children: [
        t && /* @__PURE__ */ r(kt, { className: "h-2.5 w-2.5 mr-1 text-amber-400" }),
        "v",
        s,
        t && " (Update)"
      ]
    }
  );
}, so = ({ scope: e = "brand", className: t = "" }) => {
  const a = e === "brand";
  return /* @__PURE__ */ r(
    "span",
    {
      className: `inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium font-mono uppercase tracking-wide border ${a ? "bg-violet-500/10 text-violet-300 border-violet-500/30" : "bg-sky-500/10 text-sky-300 border-sky-500/30"} ${t}`,
      children: a ? "Brand Patch" : "Fleet Core"
    }
  );
}, io = ({ stage: e = "pre", className: t = "" }) => {
  const a = (e || "pre").toLowerCase();
  return /* @__PURE__ */ r(
    "span",
    {
      className: `inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono uppercase font-semibold border bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30 ${t}`,
      children: a
    }
  );
}, lo = ({ slot: e, className: t = "" }) => /* @__PURE__ */ r(ye, { variant: "slot", className: t, children: [
  /* @__PURE__ */ r(De, { className: "h-2.5 w-2.5 mr-1" }),
  e
] }), co = ({ progress: e, className: t = "" }) => /* @__PURE__ */ r(
  ye,
  {
    variant: "flashing",
    className: `flex items-center gap-1.5 animate-pulse ${t}`,
    children: /* @__PURE__ */ r("span", { children: [
      "Flashing ",
      Math.round(e),
      "%"
    ] })
  }
), mo = ({ rev: e, className: t = "" }) => /* @__PURE__ */ r(
  "span",
  {
    className: `text-[11px] font-mono px-2 py-0.5 rounded bg-ha-card-subtle text-ha-text border border-ha-border ${t}`,
    children: e
  }
), Me = ({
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
), Ce = W(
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
        className: T(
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
Ce.displayName = "OpenCard";
const po = ({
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
    className: T(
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
), Oe = ({
  icon: e,
  title: t,
  badge: a,
  actions: n,
  className: o
}) => /* @__PURE__ */ r(
  "div",
  {
    className: T(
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
), se = ({
  icon: e,
  label: t,
  value: a,
  badge: n,
  subValue: o,
  className: s,
  variant: i = "default"
}) => /* @__PURE__ */ r(
  "div",
  {
    className: T(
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
        n
      ] }),
      /* @__PURE__ */ r("div", { className: "text-ha-text font-semibold text-sm truncate", children: a }),
      o && /* @__PURE__ */ r("div", { className: "text-[11px] text-ha-muted font-mono truncate mt-0.5", children: o })
    ]
  }
), Br = ({
  variant: e = "warning",
  icon: t,
  title: a,
  description: n,
  actions: o,
  className: s
}) => /* @__PURE__ */ r(
  "div",
  {
    className: T(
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
), F = ({
  label: e,
  value: t,
  status: a = "normal",
  title: n,
  className: o
}) => {
  const s = {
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
      className: T(
        "flex items-center justify-between gap-2 text-[11px] leading-relaxed py-0.5 px-1 rounded hover:bg-white/[0.02] transition-colors",
        o
      ),
      title: n,
      children: [
        /* @__PURE__ */ r("span", { className: "text-ha-muted shrink-0 select-none", children: e }),
        /* @__PURE__ */ r(
          "div",
          {
            className: T(
              "font-mono text-right truncate max-w-[65%]",
              s[a]
            ),
            children: t
          }
        )
      ]
    }
  );
}, Ct = We({}), uo = ({ open: e, onOpenChange: t, children: a }) => /* @__PURE__ */ r(Ct.Provider, { value: { open: e, onOpenChange: t }, children: a }), Dr = W(({ className: e, ...t }, a) => {
  const { onOpenChange: n } = te(Ct);
  return /* @__PURE__ */ r(
    "div",
    {
      ref: a,
      onClick: () => n?.(!1),
      className: T(
        "fixed inset-0 z-50 bg-black/80 backdrop-blur-xs transition-opacity animate-in fade-in duration-150",
        e
      ),
      ...t
    }
  );
});
Dr.displayName = "DialogOverlay";
const ho = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
  full: "max-w-6xl"
}, Er = W(({ className: e, children: t, size: a = "md", overlayClassName: n, ...o }, s) => {
  const { open: i, onOpenChange: l } = te(Ct), c = ja();
  if (G(() => {
    if (!i) return;
    const m = (u) => {
      u.key === "Escape" && l?.(!1);
    };
    return window.addEventListener("keydown", m), () => window.removeEventListener("keydown", m);
  }, [i, l]), !i) return null;
  const d = /* @__PURE__ */ r(
    "div",
    {
      className: T(
        "fixed inset-0 z-50 overflow-y-auto overscroll-contain p-2 sm:p-4 md:p-6 flex min-h-full items-center justify-center",
        n
      ),
      children: [
        /* @__PURE__ */ r(Dr, {}),
        /* @__PURE__ */ r(
          "div",
          {
            ref: s,
            role: "dialog",
            "aria-modal": "true",
            className: T(
              "relative z-50 flex flex-col w-full my-auto min-h-0",
              // Responsive max height preventing off-screen overflow on mobile
              "max-h-[calc(100vh-1.5rem)] max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100vh-3rem)] sm:max-h-[calc(100dvh-3rem)]",
              // Size tiers
              ho[a],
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
                    /* @__PURE__ */ r(Hr, { className: "h-4 w-4" }),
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
  return c ? br(d, c) : d;
});
Er.displayName = "DialogContent";
const Or = ({
  className: e,
  ...t
}) => /* @__PURE__ */ r(
  "div",
  {
    className: T(
      "flex-1 min-h-0 overflow-y-auto overscroll-contain pr-1 -mr-1",
      e
    ),
    ...t
  }
);
Or.displayName = "DialogBody";
const jr = ({
  className: e,
  ...t
}) => /* @__PURE__ */ r(
  "div",
  {
    className: T(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      e
    ),
    ...t
  }
);
jr.displayName = "DialogHeader";
const Ur = ({
  className: e,
  ...t
}) => /* @__PURE__ */ r(
  "div",
  {
    className: T(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      e
    ),
    ...t
  }
);
Ur.displayName = "DialogFooter";
const qr = W(({ className: e, ...t }, a) => /* @__PURE__ */ r(
  "h2",
  {
    ref: a,
    className: T(
      "text-lg font-semibold leading-none tracking-tight text-foreground",
      e
    ),
    ...t
  }
));
qr.displayName = "DialogTitle";
const Ir = W(({ className: e, ...t }, a) => /* @__PURE__ */ r(
  "p",
  {
    ref: a,
    className: T("text-sm text-muted-foreground", e),
    ...t
  }
));
Ir.displayName = "DialogDescription";
const St = ({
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
  className: u,
  bodyClassName: h
}) => /* @__PURE__ */ r(uo, { open: e, onOpenChange: t, children: /* @__PURE__ */ r(Er, { size: a, className: T("overflow-hidden", u), children: [
  (n || s || o || c) && /* @__PURE__ */ r(jr, { className: "border-b border-ha-border pb-3 sm:pb-4 text-left", children: /* @__PURE__ */ r("div", { className: "flex flex-wrap items-start justify-between gap-3 pr-8", children: [
    /* @__PURE__ */ r("div", { className: "flex items-start gap-2.5 sm:gap-3 min-w-0", children: [
      s && /* @__PURE__ */ r(
        "div",
        {
          className: T(
            "h-9 w-9 sm:h-10 sm:w-10 rounded-xl shrink-0 flex items-center justify-center border border-ha-border bg-ha-card-subtle text-ha-primary",
            i
          ),
          children: s
        }
      ),
      /* @__PURE__ */ r("div", { className: "min-w-0 space-y-0.5", children: [
        n && /* @__PURE__ */ r(qr, { className: "text-sm sm:text-base font-semibold text-ha-text flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ r("span", { children: n }),
          l
        ] }),
        o && /* @__PURE__ */ r(Ir, { className: "text-xs text-ha-muted leading-relaxed line-clamp-2 sm:line-clamp-none", children: o })
      ] })
    ] }),
    c && /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5 shrink-0 self-center", children: c })
  ] }) }),
  m && /* @__PURE__ */ r(Or, { className: T("py-1", h), children: m }),
  d && /* @__PURE__ */ r(Ur, { className: "pt-2 sm:pt-3 border-t border-ha-border", children: d })
] }) }), fo = ({
  node: e
}) => {
  const t = $r(e), { voltage: a, bus: n, silicon: o, network: s, hasAlert: i, alertMessages: l } = t, { hasUpdate: c, targetVersion: d } = yt(e), m = e.installed_version ? e.installed_version.startsWith("v") ? e.installed_version : `v${e.installed_version}` : "v1.0.0", u = lt(e.brand), h = e.advanced_telemetry?.driver_lib || (e.is_online !== !1 ? "Awaiting Telemetry..." : "Offline"), p = I.useMemo(() => e.advanced_telemetry?.commit && e.advanced_telemetry.commit !== "unknown" ? String(e.advanced_telemetry.commit).slice(0, 7) : e.advanced_telemetry?.git_commit && e.advanced_telemetry.git_commit !== "unknown" ? String(e.advanced_telemetry.git_commit).slice(0, 7) : e.latest_release_info?.tag ? e.latest_release_info.tag : e.mac_suffix ? `#${e.mac_suffix}` : "—", [e]);
  return /* @__PURE__ */ r("div", { className: "space-y-4", children: [
    i && /* @__PURE__ */ r(
      Br,
      {
        variant: "error",
        icon: /* @__PURE__ */ r(Ne, { className: "h-4 w-4 text-rose-400" }),
        title: "Hardware Diagnostics Alert:",
        description: /* @__PURE__ */ r("div", { className: "flex flex-wrap gap-x-4 gap-y-1", children: l.map((g, _) => /* @__PURE__ */ r("span", { children: [
          "• ",
          g
        ] }, _)) })
      }
    ),
    /* @__PURE__ */ r("div", { children: [
      /* @__PURE__ */ r(
        Oe,
        {
          icon: /* @__PURE__ */ r(Ee, { className: "h-3.5 w-3.5 text-sky-400" }),
          title: "Hardware & Firmware Identity"
        }
      ),
      /* @__PURE__ */ r("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-3", children: [
        /* @__PURE__ */ r(
          se,
          {
            icon: /* @__PURE__ */ r(Ge, { className: "h-3.5 w-3.5 text-sky-400" }),
            label: "HVAC Firmware Engine",
            badge: /* @__PURE__ */ r("span", { className: "font-mono text-[11px] uppercase font-semibold px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/25", children: e.brand }),
            value: /* @__PURE__ */ r("span", { className: "font-bold", children: u }),
            subValue: /* @__PURE__ */ r("span", { children: [
              "Driver:",
              " ",
              /* @__PURE__ */ r(
                "span",
                {
                  className: e.advanced_telemetry?.driver_lib ? "text-sky-300 font-medium" : "text-ha-muted",
                  children: h
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ r(
          se,
          {
            icon: /* @__PURE__ */ r(Pn, { className: "h-3.5 w-3.5 text-purple-400" }),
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
              /* @__PURE__ */ r("span", { className: "text-ha-text font-medium", children: p })
            ] })
          }
        ),
        /* @__PURE__ */ r(
          se,
          {
            icon: /* @__PURE__ */ r(De, { className: "h-3.5 w-3.5 text-emerald-400" }),
            label: "PCB Revision",
            badge: /* @__PURE__ */ r("span", { className: "font-mono text-[11px] px-2 py-0.5 rounded bg-ha-card-subtle text-ha-text border border-ha-border font-medium", children: e.board_rev || "Rev 1.0" }),
            value: e.model || "OpenHVAC Controller",
            subValue: /* @__PURE__ */ r("span", { children: [
              "MAC: ",
              /* @__PURE__ */ r("span", { className: "text-ha-text font-medium", children: e.mac })
            ] })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ r("div", { children: [
      /* @__PURE__ */ r(
        Oe,
        {
          icon: /* @__PURE__ */ r(he, { className: "h-3.5 w-3.5 text-sky-400" }),
          title: "Pre-Flight System & Safety Readiness"
        }
      ),
      /* @__PURE__ */ r("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3", children: [
        /* @__PURE__ */ r(
          se,
          {
            icon: /* @__PURE__ */ r(
              Nt,
              {
                className: `h-3.5 w-3.5 ${a.isFault ? "text-rose-400" : "text-emerald-400"}`
              }
            ),
            label: "3V3 Rail Voltage",
            value: /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ r("span", { children: a.raw }),
              e.is_online !== !1 && a.health.label !== "Offline" && /* @__PURE__ */ r(
                "span",
                {
                  className: `text-[11px] px-1.5 py-0.5 rounded font-sans font-medium ${a.isFault ? "bg-rose-500/20 text-rose-300" : "bg-emerald-500/10 text-emerald-400"}`,
                  children: a.health.label
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ r(
          se,
          {
            icon: /* @__PURE__ */ r(Jn, { className: `h-3.5 w-3.5 ${s.wifiSignal.color}` }),
            label: "Wi-Fi & LAN",
            value: /* @__PURE__ */ r("span", { className: s.wifiSignal.color, children: s.wifiSignal.label }),
            subValue: `${s.host}:${s.port}`
          }
        ),
        /* @__PURE__ */ r(
          se,
          {
            icon: /* @__PURE__ */ r(De, { className: "h-3.5 w-3.5 text-sky-400" }),
            label: "Boot Partition",
            value: /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ r("span", { className: "text-sky-400", children: o.activeSlot }),
              e.flash_status === "verifying" && /* @__PURE__ */ r("span", { className: "text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/25 animate-pulse", children: "TRIAL" })
            ] }),
            subValue: `Target: ${o.activeSlot === "ota_0" ? "ota_1" : "ota_0"}`
          }
        ),
        /* @__PURE__ */ r(
          se,
          {
            icon: /* @__PURE__ */ r(
              gn,
              {
                className: `h-3.5 w-3.5 ${n.isHealthy ? "text-emerald-400" : "text-ha-muted"}`
              }
            ),
            label: "HVAC Bus Cable",
            value: n.cableDisconnected ? /* @__PURE__ */ r("span", { className: "text-rose-400", children: "Disconnected" }) : n.polarityReversed ? /* @__PURE__ */ r("span", { className: "text-amber-400", children: "Inverted" }) : n.isHealthy ? /* @__PURE__ */ r("span", { className: "text-emerald-400 flex items-center gap-1 font-sans", children: [
              /* @__PURE__ */ r(Ee, { className: "h-3.5 w-3.5" }),
              "Active"
            ] }) : /* @__PURE__ */ r("span", { className: "text-ha-muted font-normal", children: "Offline" }),
            subValue: s.uptime
          }
        )
      ] })
    ] })
  ] });
}, bo = Mr(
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
), D = W(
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
      className: T(bo({ variant: t, size: a, className: e })),
      ...d,
      children: n ? /* @__PURE__ */ r(P, { children: [
        /* @__PURE__ */ r(de, { className: "h-3.5 w-3.5 animate-spin shrink-0 mr-1.5" }),
        /* @__PURE__ */ r("span", { children: o || l })
      ] }) : /* @__PURE__ */ r(P, { children: [
        s && /* @__PURE__ */ r("span", { className: "mr-1.5 shrink-0 inline-flex items-center", children: s }),
        l,
        i && /* @__PURE__ */ r("span", { className: "ml-1.5 shrink-0 inline-flex items-center", children: i })
      ] })
    }
  )
);
D.displayName = "Button";
const Se = We({
  open: !1,
  setOpen: () => {
  }
}), Wr = ({ value: e, onValueChange: t, disabled: a, children: n }) => {
  const [o, s] = U(!1);
  return /* @__PURE__ */ r(
    Se.Provider,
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
}, Gr = ({ placeholder: e, children: t }) => {
  const { value: a } = te(Se);
  return /* @__PURE__ */ r("span", { className: "truncate block font-medium", children: t || a || e || "Select option..." });
}, $t = W(({ className: e, children: t, ...a }, n) => {
  const { open: o, setOpen: s, disabled: i } = te(Se);
  return /* @__PURE__ */ r(
    "button",
    {
      ref: n,
      type: "button",
      disabled: i,
      onClick: () => !i && s(!o),
      className: T(
        "flex h-10 w-full items-center justify-between rounded-lg border border-ha-border bg-ha-card px-3.5 py-2 text-sm text-ha-text shadow-sm placeholder:text-ha-muted/60 focus:outline-none focus:ring-1 focus:ring-sky-500 disabled:cursor-not-allowed disabled:opacity-50",
        e
      ),
      ...a,
      children: [
        /* @__PURE__ */ r("div", { className: "flex-1 text-left truncate", children: t }),
        /* @__PURE__ */ r(
          wt,
          {
            className: T(
              "h-4 w-4 opacity-60 ml-2 shrink-0 transition-transform duration-150",
              o && "rotate-180"
            )
          }
        )
      ]
    }
  );
});
$t.displayName = "SelectTrigger";
const At = W(({ className: e, children: t, ...a }, n) => {
  const { open: o, setOpen: s } = te(Se), i = be(null);
  return G(() => {
    if (!o) return;
    const l = (d) => {
      const m = d.composedPath();
      if (i.current && !m.includes(i.current)) {
        const u = i.current.parentElement;
        (!u || !m.includes(u)) && s(!1);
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
      className: T(
        "absolute top-full left-0 mt-1.5 z-50 w-full min-w-[8rem] max-h-64 overflow-y-auto rounded-lg border border-ha-border bg-ha-card text-ha-text shadow-2xl p-1.5 animate-in fade-in zoom-in-95 duration-100",
        e
      ),
      ...a,
      children: t
    }
  ) : null;
});
At.displayName = "SelectContent";
const go = W(({ className: e, ...t }, a) => /* @__PURE__ */ r(
  "div",
  {
    ref: a,
    className: T(
      "px-3 py-1.5 text-xs font-semibold text-ha-muted",
      e
    ),
    ...t
  }
));
go.displayName = "SelectLabel";
const je = W(({ className: e, children: t, value: a, ...n }, o) => {
  const { value: s, onValueChange: i, setOpen: l } = te(Se), c = s === a;
  return /* @__PURE__ */ r(
    "div",
    {
      ref: o,
      role: "option",
      "aria-selected": c,
      onClick: () => {
        i?.(a), l(!1);
      },
      className: T(
        "relative flex w-full cursor-pointer select-none items-center rounded-md py-2 pl-3 pr-8 text-sm outline-none hover:bg-ha-card-subtle hover:text-ha-text transition-colors",
        c && "bg-ha-card-subtle text-ha-primary font-semibold",
        e
      ),
      ...n,
      children: [
        /* @__PURE__ */ r("span", { className: "truncate", children: t }),
        c && /* @__PURE__ */ r("span", { className: "absolute right-2.5 flex h-4 w-4 items-center justify-center", children: /* @__PURE__ */ r(we, { className: "h-4 w-4 text-sky-400" }) })
      ]
    }
  );
});
je.displayName = "SelectItem";
const _o = W(({ className: e, ...t }, a) => /* @__PURE__ */ r(
  "div",
  {
    ref: a,
    className: T("-mx-1 my-1 h-px bg-ha-border", e),
    ...t
  }
));
_o.displayName = "SelectSeparator";
const xo = ({
  selectedBrand: e,
  availableBrands: t,
  brandDescriptorsMap: a = {},
  disabled: n = !1,
  onBrandChange: o
}) => {
  const s = I.useMemo(() => {
    const l = t.length > 0 ? t : [e];
    return Array.from(new Set(l));
  }, [t, e]), i = a[e.toLowerCase()] || lt(e);
  return /* @__PURE__ */ r("div", { children: [
    /* @__PURE__ */ r("label", { className: "text-xs font-semibold text-ha-muted mb-1.5 block", children: "HVAC Protocol Engine" }),
    /* @__PURE__ */ r(
      Wr,
      {
        value: e,
        disabled: n,
        onValueChange: o,
        children: [
          /* @__PURE__ */ r($t, { children: /* @__PURE__ */ r(Gr, { placeholder: "Select HVAC brand", children: i }) }),
          /* @__PURE__ */ r(At, { children: s.map((l) => /* @__PURE__ */ r(je, { value: l, children: a[l.toLowerCase()] || lt(l) }, l)) })
        ]
      }
    )
  ] });
}, vo = ({
  selectedVersion: e,
  versionOptions: t,
  latestVersion: a,
  disabled: n = !1,
  onVersionChange: o,
  onViewChangelog: s
}) => {
  const i = t.length > 0, { stableVersions: l, prereleaseVersions: c } = I.useMemo(() => {
    const p = [], g = [];
    return t.forEach((_) => {
      (_.includes("/") ? _.split("/").pop() : _).includes("-") ? g.push(_) : p.push(_);
    }), { stableVersions: p, prereleaseVersions: g };
  }, [t]), d = e && t.includes(e) ? e : i ? t[0] : "", m = d.includes("/") ? d.split("/").pop() : d, u = m.includes("-");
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
            /* @__PURE__ */ r(ke, { className: "h-3 w-3" }),
            /* @__PURE__ */ r("span", { children: "Changelog" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ r(
      Wr,
      {
        value: i ? d : "",
        disabled: n || !i,
        onValueChange: o,
        children: [
          /* @__PURE__ */ r($t, { className: i ? "" : "opacity-60 bg-ha-bg/40", children: /* @__PURE__ */ r(Gr, { placeholder: "No release on Git", children: i && m ? /* @__PURE__ */ r("span", { children: [
            m,
            " ",
            u ? "(Pre-release)" : ""
          ] }) : /* @__PURE__ */ r("span", { className: "text-ha-muted/50 italic font-normal", children: "No release available on Git" }) }) }),
          /* @__PURE__ */ r(At, { children: i ? /* @__PURE__ */ r(P, { children: [
            l.length === 0 ? /* @__PURE__ */ r("div", { className: "px-2.5 py-1.5 text-[11px] text-ha-muted/50 font-mono italic border-b border-ha-border/40", children: "No major release yet" }) : l.map((p) => {
              const g = p.includes("/") ? p.split("/").pop() : p;
              return /* @__PURE__ */ r(je, { value: p, children: [
                /* @__PURE__ */ r("span", { className: "font-mono", children: g }),
                /* @__PURE__ */ r("span", { className: "text-xs text-ha-muted ml-2 font-normal", children: "(Stable)" }),
                (p === a || g === a) && /* @__PURE__ */ r("span", { className: "ml-1.5 text-[11px] text-emerald-400 font-semibold font-sans", children: "(Latest)" })
              ] }, p);
            }),
            c.length > 0 && /* @__PURE__ */ r(P, { children: [
              /* @__PURE__ */ r("div", { className: "px-2.5 pt-2 pb-1 text-[10px] font-semibold text-fuchsia-400 uppercase tracking-wider font-mono", children: "Pre-releases" }),
              c.map((p) => {
                const g = p.includes("/") ? p.split("/").pop() : p;
                return /* @__PURE__ */ r(je, { value: p, children: [
                  /* @__PURE__ */ r("span", { className: "font-mono text-fuchsia-300", children: g }),
                  /* @__PURE__ */ r("span", { className: "text-xs text-fuchsia-400/80 ml-2 font-normal", children: "(Pre-release)" }),
                  (p === a || g === a) && /* @__PURE__ */ r("span", { className: "ml-1.5 text-[11px] text-emerald-400 font-semibold font-sans", children: "(Latest)" })
                ] }, p);
              })
            ] })
          ] }) : /* @__PURE__ */ r("div", { className: "p-3 text-center text-xs text-ha-muted/60 italic font-mono", children: "No firmware release published on Git yet" }) })
        ]
      }
    )
  ] });
}, Kr = W(
  ({ className: e, value: t = 0, ...a }, n) => /* @__PURE__ */ r(
    "div",
    {
      ref: n,
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": t,
      className: T(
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
Kr.displayName = "Progress";
const yo = ({
  isOnline: e,
  isFlashing: t,
  isSubmitting: a,
  hasReleases: n,
  isIdentical: o,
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
      /* @__PURE__ */ r(Kr, { value: s, className: "h-2.5" })
    ] });
  const m = c ? c.split("/").pop() : "", u = l || (a ? "Initiating OTA..." : n ? o ? "Re-flash Selected Firmware" : m ? `Flash Firmware (${m})` : "Flash Differential Firmware" : "No Release Available");
  return /* @__PURE__ */ r("div", { className: "space-y-2 pt-1", children: [
    /* @__PURE__ */ r("div", { className: "flex items-center gap-3", children: /* @__PURE__ */ r(
      D,
      {
        size: "sm",
        onClick: d,
        disabled: !e || a || !n,
        className: "h-10 px-4 text-sm font-medium flex items-center gap-2 bg-sky-600 hover:bg-sky-500 text-white shadow-sm transition-all",
        children: [
          /* @__PURE__ */ r(An, { className: "h-4 w-4" }),
          /* @__PURE__ */ r("span", { children: u })
        ]
      }
    ) }),
    !n && /* @__PURE__ */ r("p", { className: "text-xs text-ha-muted/60 flex items-center gap-1.5 italic font-sans pt-0.5", children: [
      /* @__PURE__ */ r(zr, { className: "h-3.5 w-3.5 text-ha-muted/50 shrink-0" }),
      /* @__PURE__ */ r("span", { children: "No compiled firmware binaries have been published on GitHub for this brand yet." })
    ] })
  ] });
}, wo = ({
  isPrerelease: e,
  errorMessage: t,
  onViewChangelog: a
}) => t ? /* @__PURE__ */ r("div", { className: "p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-center gap-2", children: [
  /* @__PURE__ */ r(zr, { className: "h-4 w-4 shrink-0 text-rose-400" }),
  /* @__PURE__ */ r("span", { children: t })
] }) : e ? /* @__PURE__ */ r("div", { className: "p-2.5 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/25 text-fuchsia-300 text-xs flex flex-wrap items-center justify-between gap-2 font-sans", children: [
  /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ r(Ne, { className: "h-3.5 w-3.5 shrink-0 text-fuchsia-400" }),
    /* @__PURE__ */ r("span", { children: "Experimental pre-release build. Active telemetry guards and dual-partition OTA rollback protection enabled." })
  ] }),
  a && /* @__PURE__ */ r(
    "button",
    {
      type: "button",
      onClick: a,
      className: "inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 font-medium underline underline-offset-2 shrink-0 cursor-pointer",
      children: [
        /* @__PURE__ */ r(ke, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ r("span", { children: "View Changelog" })
      ]
    }
  )
] }) : null, ko = ({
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
  selectedBrand: u,
  selectedVersion: h,
  isSubmitting: p,
  errorMessage: g,
  onBrandChange: _,
  onVersionChange: x,
  onFlash: N,
  onViewChangelog: f,
  buttonLabel: w,
  compact: C = !1
}) => {
  const b = u.toLowerCase() === e.toLowerCase() && h.toLowerCase() === t.toLowerCase(), H = I.useMemo(() => {
    const y = {};
    return o?.forEach((A) => {
      y[A.key.toLowerCase()] = A.label;
    }), y;
  }, [o]), z = I.useMemo(() => {
    const y = u.toLowerCase();
    return i && Array.isArray(i[y]) ? i[y] : y === e.toLowerCase() ? s || [] : [];
  }, [i, u, e, s]), B = z.length > 0, j = h ? h.includes("-") : !1;
  return I.useEffect(() => {
    B ? (!h || !z.includes(h)) && x(z[0]) : h && x("");
  }, [B, z, h, x]), /* @__PURE__ */ r("div", { className: "space-y-3.5 font-sans", children: [
    !C && /* @__PURE__ */ r(
      Oe,
      {
        icon: /* @__PURE__ */ r(Ge, { className: "h-4 w-4 text-sky-400" }),
        title: "Firmware Lifecycle & Differential Flashing",
        className: "mb-1.5"
      }
    ),
    /* @__PURE__ */ r("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
      /* @__PURE__ */ r(
        xo,
        {
          selectedBrand: u,
          availableBrands: n,
          brandDescriptorsMap: H,
          disabled: c || p,
          onBrandChange: _
        }
      ),
      /* @__PURE__ */ r(
        vo,
        {
          selectedVersion: h,
          versionOptions: z,
          latestVersion: a,
          disabled: c || p,
          onVersionChange: x,
          onViewChangelog: f
        }
      )
    ] }),
    /* @__PURE__ */ r(
      wo,
      {
        isPrerelease: j,
        errorMessage: g,
        onViewChangelog: f && h ? () => f(h) : void 0
      }
    ),
    /* @__PURE__ */ r(
      yo,
      {
        isOnline: l,
        isFlashing: c,
        isSubmitting: p,
        hasReleases: B,
        isIdentical: b,
        progress: d,
        statusMessage: m,
        buttonLabel: w,
        selectedVersion: h,
        onFlash: N
      }
    )
  ] });
}, Zr = ko, No = () => {
  const {
    fleetSummary: e,
    fleetNodes: t,
    isRefreshing: a,
    refreshFleet: n,
    setActiveModal: o,
    batchFlash: s
  } = V();
  e?.brand_versions;
  const i = Object.keys(e?.brands || {}), l = i.length === 1, c = l ? i[0] : null, m = !!V((w) => w.mockAllUpdatesAvailable), u = !!(e?.has_stable_release || e?.latest_stable_version || t.some((w) => !!w.latest_stable_version) || m), h = e?.latest_stable_version || t.find((w) => !!w.latest_stable_version)?.latest_stable_version || (m ? "v1.0.0" : null), p = h ? h.includes("/") ? h.split("/").pop() : h : null, g = u || m ? t.filter(
    (w) => m || !!w.latest_stable_version && vt(w.installed_version, w.latest_stable_version)
  ) : [], _ = g.length, x = u && t.length > 0 && _ === 0, N = Array.from(
    new Set(g.map((w) => w.brand.toUpperCase()))
  ), f = () => {
    const C = t[0] || {
      entry_id: "fleet_latest",
      node_id: "fleet_latest",
      name: "OpenHVAC Fleet",
      installed_version: p || "Initial",
      latest_version: p || "Initial",
      brand: c || "mitsubishi"
    };
    o("changelog", C);
  };
  return /* @__PURE__ */ r(
    Ce,
    {
      variant: _ > 0 ? "warning" : "default",
      padding: "default",
      className: "transition-all duration-200",
      children: /* @__PURE__ */ r("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4", children: [
        /* @__PURE__ */ r("div", { className: "flex items-start sm:items-center gap-3 sm:gap-3.5 min-w-0", children: [
          /* @__PURE__ */ r(
            "div",
            {
              className: `h-9 w-9 sm:h-11 sm:w-11 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 border ${_ > 0 ? "bg-amber-500/15 border-amber-500/30 text-amber-400" : u ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : "bg-ha-card-subtle border-ha-border text-ha-muted"}`,
              children: _ > 0 ? /* @__PURE__ */ r(Nn, { className: "h-5 w-5 sm:h-6 sm:w-6" }) : /* @__PURE__ */ r(ct, { className: "h-5 w-5 sm:h-6 sm:w-6" })
            }
          ),
          /* @__PURE__ */ r("div", { className: "min-w-0", children: [
            /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2", children: [
              /* @__PURE__ */ r("h2", { className: "text-sm sm:text-base font-bold text-ha-text tracking-tight flex items-center gap-1.5 sm:gap-2", children: [
                /* @__PURE__ */ r("span", { children: "Fleet Firmware" }),
                u && p ? l && c && /* @__PURE__ */ r("span", { className: "font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-400 border border-sky-500/30 font-medium", children: [
                  c.toUpperCase(),
                  " • ",
                  p
                ] }) : /* @__PURE__ */ r("span", { className: "font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full bg-ha-card-subtle text-ha-muted border border-ha-border font-medium", children: "No Stable Release" })
              ] }),
              u ? /* @__PURE__ */ r("span", { className: "font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full border font-medium bg-ha-card-subtle text-ha-text border-ha-border", children: "Stable Channel" }) : /* @__PURE__ */ r("span", { className: "font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full border font-medium bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30", children: "Pre-release Testing" }),
              _ > 0 ? /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/30", children: [
                /* @__PURE__ */ r(Ne, { className: "h-3 w-3" }),
                /* @__PURE__ */ r("span", { children: [
                  _,
                  " ",
                  _ === 1 ? "Node" : "Nodes",
                  " Outdated"
                ] })
              ] }) : u && x ? /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30", children: [
                /* @__PURE__ */ r(ct, { className: "h-3 w-3" }),
                /* @__PURE__ */ r("span", { children: "All Up to Date" })
              ] }) : /* @__PURE__ */ r("span", { className: "hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-ha-card-subtle text-ha-muted border border-ha-border", children: "No Major Release Yet" })
            ] }),
            /* @__PURE__ */ r("p", { className: "text-xs sm:text-sm text-ha-muted mt-1 leading-relaxed", children: _ > 0 ? /* @__PURE__ */ r("span", { children: [
              "Differential OTA update ready for",
              " ",
              /* @__PURE__ */ r("strong", { className: "text-ha-text font-semibold", children: N.join(", ") }),
              ". Controllers can be updated over LAN without losing calibration."
            ] }) : u ? /* @__PURE__ */ r("span", { children: "Your OpenHVAC controllers are running the verified stable release with active telemetry guards." }) : /* @__PURE__ */ r("span", { children: "No production stable release on GitHub yet. Individual controllers can be tested with pre-release builds below." }) })
          ] })
        ] }),
        /* @__PURE__ */ r("div", { className: "grid grid-cols-2 gap-2 w-full sm:w-auto sm:flex sm:items-center sm:gap-2.5 shrink-0 pt-1 sm:pt-0", children: [
          /* @__PURE__ */ r(
            D,
            {
              variant: "outline",
              size: "sm",
              onClick: f,
              className: "h-9 px-3 sm:px-3.5 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
              children: [
                /* @__PURE__ */ r(ke, { className: "h-4 w-4 text-sky-400 shrink-0" }),
                /* @__PURE__ */ r("span", { className: "truncate", children: "Changelog" })
              ]
            }
          ),
          /* @__PURE__ */ r(
            D,
            {
              variant: "outline",
              size: "sm",
              disabled: a,
              onClick: () => n(),
              className: "h-9 px-3 sm:px-3.5 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
              children: [
                /* @__PURE__ */ r(
                  Tr,
                  {
                    className: `h-4 w-4 text-sky-400 shrink-0 ${a ? "animate-spin" : ""}`
                  }
                ),
                /* @__PURE__ */ r("span", { className: "truncate", children: a ? "Checking..." : "Check Updates" })
              ]
            }
          ),
          _ > 0 && p && /* @__PURE__ */ r(
            D,
            {
              size: "sm",
              onClick: () => s(p),
              className: "col-span-2 sm:col-span-1 h-9 px-4 text-xs sm:text-sm bg-amber-600 hover:bg-amber-500 text-white font-medium flex items-center justify-center gap-2 shadow-sm transition-colors",
              children: [
                /* @__PURE__ */ r(kt, { className: "h-4 w-4 shrink-0" }),
                /* @__PURE__ */ r("span", { children: [
                  "Update Fleet (",
                  _,
                  ")"
                ] })
              ]
            }
          )
        ] })
      ] })
    }
  );
}, Qr = ({
  node: e,
  onClose: t
}) => {
  const [a, n] = U(!1), o = e.advanced_telemetry || {}, s = () => {
    const c = {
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
    navigator.clipboard.writeText(JSON.stringify(c, null, 2)), n(!0), setTimeout(() => n(!1), 2e3);
  }, i = (c) => {
    if (c.telemetry_state === "off" || c.is_online === !1)
      return "0 Hz (Dormant Sleep)";
    if (typeof c.effective_interval_s == "number" && c.effective_interval_s > 0) {
      const d = c.is_focused ? "Focused" : "Background";
      return `${c.effective_interval_s.toFixed(1)}s (${d})`;
    }
    return c.telemetry_state === "real" ? "1.0s (Real-Time)" : c.telemetry_state === "eco" ? "5.0s (Eco Background)" : "Unknown";
  }, l = (c) => c ? c.includes("T") ? c.split("T")[1]?.slice(0, 8) || c : c.slice(-8) : "N/A";
  return /* @__PURE__ */ r("div", { className: "rounded-2xl bg-ha-card/90 backdrop-blur-md border border-white/[0.06] text-ha-text text-xs p-4 sm:p-5 space-y-4 shadow-xl animate-in fade-in-50 duration-150 select-text", children: [
    /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/[0.05]", children: [
      /* @__PURE__ */ r("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ r("div", { className: "p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-xs shrink-0", children: /* @__PURE__ */ r(he, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ r("div", { children: [
          /* @__PURE__ */ r("div", { className: "font-semibold text-sm text-ha-text tracking-tight", children: "Hardware & Fleet Telemetry Inspector" }),
          /* @__PURE__ */ r("div", { className: "text-[11px] text-ha-muted", children: "Live hardware calibration, timing cadences & protocol state engine" })
        ] })
      ] }),
      /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ r(
          "span",
          {
            className: T(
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
          D,
          {
            variant: "outline",
            size: "sm",
            onClick: s,
            className: "h-7 px-2.5 text-xs bg-ha-card-subtle/80 border border-white/[0.08] text-ha-text hover:bg-white/[0.06] rounded-lg gap-1.5 transition",
            title: "Copy full telemetry JSON payload for bug reporting and support",
            children: [
              a ? /* @__PURE__ */ r(we, { className: "h-3.5 w-3.5 text-emerald-400" }) : /* @__PURE__ */ r(Pr, { className: "h-3.5 w-3.5 text-ha-muted" }),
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
            children: /* @__PURE__ */ r(Hr, { className: "h-4 w-4" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ r("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3", children: [
      /* @__PURE__ */ r("div", { className: "p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2", children: [
        /* @__PURE__ */ r("div", { className: "flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight", children: [
          /* @__PURE__ */ r("span", { className: "p-1 rounded-md bg-amber-500/10 text-amber-400 shrink-0", children: /* @__PURE__ */ r(he, { className: "h-3.5 w-3.5" }) }),
          /* @__PURE__ */ r("span", { children: "Cadence & Poller Engine" })
        ] }),
        /* @__PURE__ */ r("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ r(
            F,
            {
              label: "Telemetry State",
              value: e.telemetry_state || "off",
              status: e.telemetry_state === "real" ? "success" : e.telemetry_state === "eco" ? "info" : "muted"
            }
          ),
          /* @__PURE__ */ r(
            F,
            {
              label: "Effective Interval",
              value: i(e),
              status: "info"
            }
          ),
          /* @__PURE__ */ r(
            F,
            {
              label: "Verbose Debug Switch",
              value: e.is_verbose_debug ? "ACTIVE (ON)" : "INACTIVE (OFF)",
              status: e.is_verbose_debug ? "warning" : "muted"
            }
          ),
          /* @__PURE__ */ r(
            F,
            {
              label: "Presence State",
              value: e.presence_state || (e.is_online ? "online" : "offline"),
              status: e.is_online !== !1 ? "success" : "error"
            }
          ),
          /* @__PURE__ */ r(
            F,
            {
              label: "Last Telemetry Seen",
              value: l(e.last_seen),
              status: "muted"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ r("div", { className: "p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2", children: [
        /* @__PURE__ */ r("div", { className: "flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight", children: [
          /* @__PURE__ */ r("span", { className: "p-1 rounded-md bg-sky-500/10 text-sky-400 shrink-0", children: /* @__PURE__ */ r(Ge, { className: "h-3.5 w-3.5" }) }),
          /* @__PURE__ */ r("span", { children: "Factory Calibration & Silicon" })
        ] }),
        /* @__PURE__ */ r("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ r(
            F,
            {
              label: "Identity Source",
              value: o.identity_source || "Factory NVS",
              title: o.identity_source
            }
          ),
          /* @__PURE__ */ r(
            F,
            {
              label: "Hardware SKU",
              value: o.hw_sku || "OH-ESP32-R10"
            }
          ),
          /* @__PURE__ */ r(
            F,
            {
              label: "Mfg Batch / CRC",
              value: `${o.mfg_batch || "2026-W46"} (${o.identity_crc || "0x6732"})`
            }
          ),
          /* @__PURE__ */ r(
            F,
            {
              label: "Vref Cal / Divider",
              value: `${o.cal_vref ?? 1100} mV / ${o.adc_divider ?? "2.000"}`
            }
          ),
          /* @__PURE__ */ r(
            F,
            {
              label: "Hardware Rev",
              value: e.board_rev || "Rev 1.0"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ r("div", { className: "p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2", children: [
        /* @__PURE__ */ r("div", { className: "flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight", children: [
          /* @__PURE__ */ r("span", { className: "p-1 rounded-md bg-emerald-500/10 text-emerald-400 shrink-0", children: /* @__PURE__ */ r(Nt, { className: "h-3.5 w-3.5" }) }),
          /* @__PURE__ */ r("span", { children: "Power Rails & Transient Dips" })
        ] }),
        /* @__PURE__ */ r("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ r(
            F,
            {
              label: "Supply Rail",
              value: o.supply_voltage !== void 0 ? `${o.supply_voltage} V` : "N/A",
              status: o.supply_voltage && Number(o.supply_voltage) < 3 ? "error" : "normal"
            }
          ),
          /* @__PURE__ */ r(
            F,
            {
              label: "Cold Boot Voltage",
              value: o.cold_voltage !== void 0 ? `${o.cold_voltage} V` : o.v_cold_mv != null ? `${(o.v_cold_mv / 1e3).toFixed(2)} V` : "N/A"
            }
          ),
          /* @__PURE__ */ r(
            F,
            {
              label: "Max RF Load Dip",
              value: o.voltage_dip_mv !== void 0 ? `${o.voltage_dip_mv} mV` : "N/A",
              status: Number(o.voltage_dip_mv || 0) > 300 ? "warning" : "normal"
            }
          ),
          /* @__PURE__ */ r(
            F,
            {
              label: "Power Fault Flag",
              value: o.power_fault ? "FAULT DETECTED" : "NOMINAL",
              status: o.power_fault ? "error" : "success"
            }
          ),
          /* @__PURE__ */ r(
            F,
            {
              label: "Brownouts Counter",
              value: o.brownouts ?? 0,
              status: Number(o.brownouts || 0) > 0 ? "error" : "normal"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ r("div", { className: "p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2", children: [
        /* @__PURE__ */ r("div", { className: "flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight", children: [
          /* @__PURE__ */ r("span", { className: "p-1 rounded-md bg-purple-500/10 text-purple-400 shrink-0", children: /* @__PURE__ */ r(De, { className: "h-3.5 w-3.5" }) }),
          /* @__PURE__ */ r("span", { children: "ESP32 Heap & Watchdog" })
        ] }),
        /* @__PURE__ */ r("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ r(
            F,
            {
              label: "Free / Min Heap",
              value: `${o.free_heap_kb ?? "N/A"} KB / ${o.min_heap_kb ?? "N/A"} KB`
            }
          ),
          /* @__PURE__ */ r(
            F,
            {
              label: "Internal Die Temp",
              value: o.internal_temp_c !== void 0 ? `${o.internal_temp_c} °C` : "N/A"
            }
          ),
          /* @__PURE__ */ r(
            F,
            {
              label: "Active Partition",
              value: e.active_slot || o.active_slot || "ota_0",
              status: "warning"
            }
          ),
          /* @__PURE__ */ r(
            F,
            {
              label: "Boot Count",
              value: o.boot_count ?? 1
            }
          ),
          /* @__PURE__ */ r(
            F,
            {
              label: "Reset Reason",
              value: o.reset_reason || "Power On"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ r("div", { className: "p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2", children: [
        /* @__PURE__ */ r("div", { className: "flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight", children: [
          /* @__PURE__ */ r("span", { className: "p-1 rounded-md bg-rose-500/10 text-rose-400 shrink-0", children: /* @__PURE__ */ r(Dn, { className: "h-3.5 w-3.5" }) }),
          /* @__PURE__ */ r("span", { children: "HVAC Protocol & Bus Health" })
        ] }),
        /* @__PURE__ */ r("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ r(
            F,
            {
              label: "Cable Disconnected",
              value: o.cable_disconnected ? "DISCONNECTED" : "CONNECTED",
              status: o.cable_disconnected ? "error" : "success"
            }
          ),
          /* @__PURE__ */ r(
            F,
            {
              label: "Polarity Reversed",
              value: o.polarity_reversed ? "INVERTED" : "NORMAL",
              status: o.polarity_reversed ? "error" : "success"
            }
          ),
          /* @__PURE__ */ r(
            F,
            {
              label: "Framing / Parity Errs",
              value: `${o.framing_errors ?? 0} / ${o.parity_errors ?? 0}`,
              status: Number(o.framing_errors || 0) + Number(o.parity_errors || 0) > 0 ? "warning" : "normal"
            }
          ),
          /* @__PURE__ */ r(
            F,
            {
              label: "Profile Mismatch",
              value: o.profile_mismatch ? "MISMATCH" : "OK",
              status: o.profile_mismatch ? "error" : "normal"
            }
          ),
          /* @__PURE__ */ r(
            F,
            {
              label: "Driver Lib",
              value: o.driver_lib || "MitsubishiCN105",
              title: o.driver_lib
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ r("div", { className: "p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2", children: [
        /* @__PURE__ */ r("div", { className: "flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight", children: [
          /* @__PURE__ */ r("span", { className: "p-1 rounded-md bg-teal-500/10 text-teal-400 shrink-0", children: /* @__PURE__ */ r(Ee, { className: "h-3.5 w-3.5" }) }),
          /* @__PURE__ */ r("span", { children: "Network & HA Bindings" })
        ] }),
        /* @__PURE__ */ r("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ r(
            F,
            {
              label: "Host IP / Port",
              value: `${e.host}:6053`
            }
          ),
          /* @__PURE__ */ r(
            F,
            {
              label: "OTA Stream Port",
              value: e.ota_port || 3232
            }
          ),
          /* @__PURE__ */ r(
            F,
            {
              label: "Wi-Fi RSSI",
              value: o.wifi_rssi ? `${o.wifi_rssi} dBm` : "N/A"
            }
          ),
          /* @__PURE__ */ r(
            F,
            {
              label: "Config Entry ID",
              value: e.entry_id,
              title: e.entry_id,
              status: "muted"
            }
          ),
          /* @__PURE__ */ r(
            F,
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
}, Co = ({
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
  const m = V((b) => b.setActiveModal), u = V((b) => b.cancelFlash), h = V((b) => b.dismissRollbackAlert), p = V((b) => b.focusNode), g = V((b) => b.probeNode), [_, x] = I.useState(!1);
  I.useEffect(() => {
    if (!_) return;
    const b = e.node_id || e.entry_id;
    return g(e.entry_id), p(b), () => {
      p(null);
    };
  }, [_, e.node_id, e.entry_id, p, g]);
  const N = $r(e), f = e.is_online !== !1, { hasUpdate: w } = yt(e), C = !!(N.hasAlert || e.ota_state === "failed" || e.action_state === "failed");
  return /* @__PURE__ */ r(
    Ce,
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
                    children: /* @__PURE__ */ r(wt, { className: "h-4 w-4 text-ha-muted" })
                  }
                ),
                /* @__PURE__ */ r(
                  Rr,
                  {
                    isOnline: f,
                    hasUpdate: w,
                    hasError: C
                  }
                ),
                /* @__PURE__ */ r("div", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ r("div", { className: "text-sm sm:text-base font-semibold text-ha-text truncate", children: e.name || "OpenHVAC" }),
                  /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-ha-muted mt-0.5 font-mono", children: [
                    /* @__PURE__ */ r("span", { className: "text-ha-text font-sans", children: e.area || "Unassigned" }),
                    /* @__PURE__ */ r("span", { children: "•" }),
                    /* @__PURE__ */ r("span", { className: "text-ha-muted", children: [
                      e.host,
                      !f && " (Offline)"
                    ] }),
                    e.serial_number && /* @__PURE__ */ r(P, { children: [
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
                e.ota_in_progress && /* @__PURE__ */ r(co, { progress: e.ota_progress }),
                e.flash_status === "verifying" && !e.ota_in_progress && /* @__PURE__ */ r(
                  ye,
                  {
                    variant: "outline",
                    className: "bg-amber-500/10 text-amber-300 border-amber-500/30 text-[11px] font-medium animate-pulse hidden sm:inline-flex",
                    title: "ESP-IDF 30-second trial qualification window in progress",
                    children: "Trial Qualifying (~30s)"
                  }
                ),
                /* @__PURE__ */ r(ro, { isAuthentic: !0 }),
                /* @__PURE__ */ r(
                  "button",
                  {
                    type: "button",
                    onClick: (b) => {
                      b.stopPropagation(), !_ && !t && i(e.node_id), x(!_);
                    },
                    className: `p-1.5 rounded-lg border transition ${_ ? "bg-amber-500/20 text-amber-300 border-amber-500/50" : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-border/40 hover:text-ha-text"}`,
                    title: "Toggle Live Hardware & Telemetry Inspector",
                    children: /* @__PURE__ */ r(he, { className: "h-4 w-4" })
                  }
                )
              ] })
            ]
          }
        ),
        t && /* @__PURE__ */ r("div", { className: "p-3.5 sm:p-5 pt-3 border-t border-ha-border bg-ha-bg/60 space-y-4 sm:space-y-5 overflow-visible animate-in fade-in-50 duration-150", children: [
          e.rollback_alert?.active && /* @__PURE__ */ r("div", { className: "rounded-lg bg-rose-500/10 border border-rose-500/30 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-rose-300 animate-in fade-in-50", children: [
            /* @__PURE__ */ r("div", { className: "flex items-start gap-2.5", children: [
              /* @__PURE__ */ r(Ne, { className: "h-5 w-5 text-rose-400 shrink-0 mt-0.5" }),
              /* @__PURE__ */ r("div", { className: "text-xs sm:text-sm", children: [
                /* @__PURE__ */ r("span", { className: "font-semibold text-rose-200", children: "OTA Firmware Rollback Triggered:" }),
                " ",
                "The update to",
                " ",
                /* @__PURE__ */ r("span", { className: "font-mono font-medium text-rose-100", children: e.rollback_alert.attempted_version || "target version" }),
                " ",
                "encountered a fault during edge trial qualification and automatically reverted to safe partition",
                " ",
                /* @__PURE__ */ r("span", { className: "font-mono font-medium text-rose-100", children: e.rollback_alert.reverted_slot || "ota_0" }),
                " ",
                "(Reason:",
                " ",
                /* @__PURE__ */ r("span", { className: "font-mono text-rose-200", children: e.rollback_alert.reason || "ota_rollback_triggered" }),
                ")."
              ] })
            ] }),
            /* @__PURE__ */ r(
              D,
              {
                variant: "outline",
                size: "sm",
                onClick: (b) => {
                  b.stopPropagation(), h(e.node_id);
                },
                className: "border-rose-500/40 bg-rose-950/40 text-rose-200 hover:bg-rose-900/60 hover:text-white shrink-0 self-end sm:self-center h-8 px-3 text-xs",
                children: "Dismiss Alert"
              }
            )
          ] }),
          /* @__PURE__ */ r("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-ha-border", children: [
            /* @__PURE__ */ r("div", { className: "grid grid-cols-2 gap-2 sm:flex sm:items-center sm:gap-2.5 w-full sm:w-auto", children: [
              /* @__PURE__ */ r(
                D,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (b) => {
                    b.stopPropagation(), m("restart", e);
                  },
                  className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
                  children: [
                    /* @__PURE__ */ r(Vr, { className: "h-4 w-4 text-amber-400 shrink-0" }),
                    /* @__PURE__ */ r("span", { className: "truncate", children: "Restart" })
                  ]
                }
              ),
              /* @__PURE__ */ r(
                D,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (b) => {
                    b.stopPropagation(), m("rollback", e);
                  },
                  className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
                  children: [
                    /* @__PURE__ */ r(Vn, { className: "h-4 w-4 text-sky-400 shrink-0" }),
                    /* @__PURE__ */ r("span", { className: "truncate", children: "Slot Rollback" })
                  ]
                }
              ),
              /* @__PURE__ */ r(
                D,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (b) => {
                    b.stopPropagation(), m("changelog", e, n);
                  },
                  className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
                  children: [
                    /* @__PURE__ */ r(ke, { className: "h-4 w-4 text-ha-muted shrink-0" }),
                    /* @__PURE__ */ r("span", { className: "truncate", children: "Changelog" })
                  ]
                }
              ),
              /* @__PURE__ */ r(
                D,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (b) => {
                    b.stopPropagation(), m("terminal", e);
                  },
                  className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
                  title: "Open live on-demand diagnostic stream and bus sniffer",
                  children: [
                    /* @__PURE__ */ r(dt, { className: "h-4 w-4 text-emerald-400 shrink-0" }),
                    /* @__PURE__ */ r("span", { className: "truncate", children: "Live Terminal" })
                  ]
                }
              )
            ] }),
            e.ota_in_progress && /* @__PURE__ */ r(
              D,
              {
                variant: "destructive",
                size: "sm",
                onClick: (b) => {
                  b.stopPropagation(), u(e.entry_id);
                },
                className: "h-10 sm:h-9 px-3 text-xs sm:text-sm bg-rose-600/20 text-rose-300 border border-rose-500/30 hover:bg-rose-600/40 flex items-center justify-center gap-1.5 w-full sm:w-auto",
                children: [
                  /* @__PURE__ */ r(un, { className: "h-4 w-4" }),
                  /* @__PURE__ */ r("span", { children: "Cancel OTA" })
                ]
              }
            )
          ] }),
          _ && /* @__PURE__ */ r(
            Qr,
            {
              node: e,
              onClose: () => x(!1)
            }
          ),
          /* @__PURE__ */ r("div", { children: [
            /* @__PURE__ */ r(
              Oe,
              {
                icon: /* @__PURE__ */ r(he, { className: "h-4 w-4 text-sky-400" }),
                title: "Hardware & Bus Diagnostics",
                className: "mb-3"
              }
            ),
            /* @__PURE__ */ r(fo, { node: e })
          ] }),
          /* @__PURE__ */ r("div", { className: "pt-3 border-t border-ha-border overflow-visible", children: /* @__PURE__ */ r(
            Zr,
            {
              id: e.node_id,
              currentBrand: e.brand,
              currentVersion: e.installed_version,
              latestVersion: e.latest_version,
              availableBrands: e.available_brands || [e.brand],
              availableBrandDescriptors: e.available_brand_descriptors,
              availableVersions: e.available_versions || [e.installed_version],
              brandAvailableVersions: e.brand_available_versions,
              isOnline: f,
              isFlashing: e.ota_in_progress,
              progress: e.ota_progress,
              statusMessage: e.status_message,
              selectedBrand: a,
              selectedVersion: n,
              isSubmitting: o,
              errorMessage: s,
              onBrandChange: (b) => l(e.node_id, b),
              onVersionChange: (b) => c(e.node_id, b),
              onFlash: () => d(e),
              onViewChangelog: (b) => m("changelog", e, b)
            }
          ) })
        ] })
      ]
    }
  );
}, So = ({ candidates: e }) => {
  const t = V((l) => l.adoptCandidate), [a, n] = U(null), [o, s] = U(/* @__PURE__ */ new Set());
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
      Br,
      {
        variant: "warning",
        icon: /* @__PURE__ */ r("div", { className: "p-2 rounded-lg bg-amber-500/20 text-amber-400", children: /* @__PURE__ */ r(Nt, { className: "h-4 w-4" }) }),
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
          D,
          {
            size: "sm",
            disabled: c || d,
            onClick: () => i(l),
            className: "text-xs bg-amber-600 hover:bg-amber-500 text-white shrink-0 font-medium flex items-center gap-1.5",
            children: [
              c ? /* @__PURE__ */ r(de, { className: "h-3.5 w-3.5 animate-spin" }) : d ? /* @__PURE__ */ r(we, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
              /* @__PURE__ */ r("span", { children: d ? "Adopted" : c ? "Adopting..." : "Adopt into LinkerLabs" })
            ]
          }
        )
      },
      l.entry_id
    );
  }) });
}, Zt = ({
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
  const [u, h] = U(!1), [p, g] = U(!1), _ = () => {
    u || (g(!1), t());
  };
  return /* @__PURE__ */ r(
    St,
    {
      open: e,
      onOpenChange: _,
      size: "sm",
      icon: o,
      iconClassName: s,
      title: a,
      subtitle: n,
      footer: /* @__PURE__ */ r("div", { className: "flex items-center justify-end gap-2 w-full", children: [
        /* @__PURE__ */ r(
          D,
          {
            variant: "outline",
            size: "sm",
            disabled: u,
            onClick: _,
            className: "text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ r(
          D,
          {
            size: "sm",
            disabled: u || p,
            onClick: async () => {
              h(!0);
              try {
                await m(), g(!0), setTimeout(() => {
                  _();
                }, 1200);
              } finally {
                h(!1);
              }
            },
            className: `text-xs font-medium flex items-center gap-1.5 transition-colors ${d}`,
            children: [
              u ? /* @__PURE__ */ r(de, { className: "h-3.5 w-3.5 animate-spin" }) : p ? /* @__PURE__ */ r(we, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
              /* @__PURE__ */ r("span", { children: p ? c : u ? l : i })
            ]
          }
        )
      ] })
    }
  );
};
var $o = { "": ["<em>", "</em>"], _: ["<strong>", "</strong>"], "*": ["<strong>", "</strong>"], "~": ["<s>", "</s>"], "\n": ["<br />"], " ": ["<br />"], "-": ["<hr />"] };
function Qt(e) {
  return e.replace(RegExp("^" + (e.match(/^(\t| )+/) || "")[0], "gm"), "");
}
function _e(e) {
  return (e + "").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function mt(e, t) {
  var a, n, o, s, i, l = /((?:^|\n+)(?:\n---+|\* \*(?: \*)+)\n)|(?:^``` *(\w*)\n([\s\S]*?)\n```$)|((?:(?:^|\n+)(?:\t|  {2,}).+)+\n*)|((?:(?:^|\n)([>*+-]|\d+\.)\s+.*)+)|(?:!\[([^\]]*?)\]\(([^)]+?)\))|(\[)|(\](?:\(([^)]+?)\))?)|(?:(?:^|\n+)([^\s].*)\n(-{3,}|={3,})(?:\n+|$))|(?:(?:^|\n+)(#{1,6})\s*(.+)(?:\n+|$))|(?:`([^`].*?)`)|(  \n\n*|\n{2,}|__|\*\*|[_*]|~~)/gm, c = [], d = "", m = t || {}, u = 0;
  function h(g) {
    var _ = $o[g[1] || ""], x = c[c.length - 1] == g;
    return _ ? _[1] ? (x ? c.pop() : c.push(g), _[0 | x]) : _[0] : g;
  }
  function p() {
    for (var g = ""; c.length; ) g += h(c[c.length - 1]);
    return g;
  }
  for (e = e.replace(/^\[(.+?)\]:\s*(.+)$/gm, function(g, _, x) {
    return m[_.toLowerCase()] = x, "";
  }).replace(/^\n+|\n+$/g, ""); o = l.exec(e); ) n = e.substring(u, o.index), u = l.lastIndex, a = o[0], n.match(/[^\\](\\\\)*\\$/) || ((i = o[3] || o[4]) ? a = '<pre class="code ' + (o[4] ? "poetry" : o[2].toLowerCase()) + '"><code' + (o[2] ? ' class="language-' + o[2].toLowerCase() + '"' : "") + ">" + Qt(_e(i).replace(/^\n+|\n+$/g, "")) + "</code></pre>" : (i = o[6]) ? (i.match(/\./) && (o[5] = o[5].replace(/^\d+/gm, "")), s = mt(Qt(o[5].replace(/^\s*[>*+.-]/gm, ""))), i == ">" ? i = "blockquote" : (i = i.match(/\./) ? "ol" : "ul", s = s.replace(/^(.*)(\n|$)/gm, "<li>$1</li>")), a = "<" + i + ">" + s + "</" + i + ">") : o[8] ? a = '<img src="' + _e(o[8]) + '" alt="' + _e(o[7]) + '">' : o[10] ? (d = d.replace("<a>", '<a href="' + _e(o[11] || m[n.toLowerCase()]) + '">'), a = p() + "</a>") : o[9] ? a = "<a>" : o[12] || o[14] ? a = "<" + (i = "h" + (o[14] ? o[14].length : o[13] > "=" ? 1 : 2)) + ">" + mt(o[12] || o[15], m) + "</" + i + ">" : o[16] ? a = "<code>" + _e(o[16]) + "</code>" : (o[17] || o[1]) && (a = h(o[17] || "--"))), d += n, d += a;
  return (d + e.substring(u) + p()).replace(/^\n+|\n+$/g, "");
}
const Ao = () => {
  const {
    activeModal: e,
    setActiveModal: t,
    restartNode: a,
    rollbackNode: n,
    getReleaseNotes: o,
    selectedBrands: s,
    selectedVersions: i
  } = V(), [l, c] = U(!1), [d, m] = U(null), u = e.node, h = e.type !== null && u !== null, p = e.targetVersion || (u ? i[u.node_id] : void 0) || u?.latest_version || u?.installed_version, g = me(() => d ? mt(d) : "", [d]);
  G(() => {
    if (e.type === "changelog" && u) {
      c(!0);
      const x = e.targetVersion || i[u.node_id] || u.latest_version || u.installed_version, N = s[u.node_id] || u.brand;
      o(x, N).then((f) => {
        m(
          f || "No release notes available for this version."
        );
      }).finally(() => c(!1));
    } else
      m(null);
  }, [
    e.type,
    e.targetVersion,
    u,
    i,
    s,
    o
  ]);
  const _ = () => {
    t(null);
  };
  return !h || !u ? null : /* @__PURE__ */ r(P, { children: [
    /* @__PURE__ */ r(
      Zt,
      {
        open: e.type === "restart",
        onClose: _,
        icon: /* @__PURE__ */ r(Vr, { className: "h-5 w-5" }),
        iconContainerClass: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
        title: `Restart Controller (${u.mac_suffix})?`,
        description: /* @__PURE__ */ r(P, { children: [
          "This triggers a software reboot of ",
          /* @__PURE__ */ r("strong", { children: u.name }),
          " on IP",
          " ",
          u.host,
          ". HVAC communication will momentarily pause and resume in ~5 seconds."
        ] }),
        confirmLabel: "Confirm Restart",
        confirmingLabel: "Rebooting...",
        confirmedLabel: "Reboot Signal Sent",
        confirmButtonClass: "bg-amber-600 hover:bg-amber-500 text-white",
        onConfirm: async () => {
          await a(u.entry_id);
        }
      }
    ),
    /* @__PURE__ */ r(
      Zt,
      {
        open: e.type === "rollback",
        onClose: _,
        icon: /* @__PURE__ */ r(Ne, { className: "h-5 w-5" }),
        iconContainerClass: "bg-rose-500/10 text-rose-400 border border-rose-500/20",
        title: "Rollback Active Boot Partition?",
        description: /* @__PURE__ */ r(P, { children: [
          "The controller will immediately toggle its active partition from",
          " ",
          /* @__PURE__ */ r("span", { className: "font-mono text-sky-400 font-semibold", children: u.active_slot }),
          " ",
          "to the alternate slot",
          " ",
          /* @__PURE__ */ r("span", { className: "font-mono text-sky-400 font-semibold", children: u.active_slot === "ota_0" ? "ota_1" : "ota_0" }),
          ". Use this if a recent firmware or brand change resulted in communication errors."
        ] }),
        confirmLabel: "Execute Rollback",
        confirmingLabel: "Toggling Slot...",
        confirmedLabel: "Partition Toggled",
        confirmButtonClass: "bg-rose-600 hover:bg-rose-500 text-white",
        onConfirm: async () => {
          await n(u.entry_id);
        }
      }
    ),
    e.type === "changelog" && /* @__PURE__ */ r(
      St,
      {
        open: !0,
        onOpenChange: _,
        size: "lg",
        icon: /* @__PURE__ */ r(ke, { className: "h-5 w-5 text-sky-400" }),
        title: "Firmware Changelog",
        badge: p ? /* @__PURE__ */ r("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-400 border border-sky-500/30 font-medium", children: p }) : void 0,
        subtitle: "Official release notes and differential update summary from GitHub Releases.",
        footer: /* @__PURE__ */ r(
          D,
          {
            variant: "outline",
            size: "sm",
            onClick: _,
            className: "text-xs border-ha-border bg-ha-card text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle",
            children: "Close"
          }
        ),
        children: /* @__PURE__ */ r("div", { className: "prose-ha p-3 sm:p-4 rounded-lg bg-ha-bg border border-ha-border select-text shadow-inner", children: l ? /* @__PURE__ */ r("div", { className: "flex items-center justify-center p-8 gap-2 text-ha-muted", children: [
          /* @__PURE__ */ r(de, { className: "h-4 w-4 animate-spin text-sky-400" }),
          /* @__PURE__ */ r("span", { children: "Loading release notes..." })
        ] }) : d ? /* @__PURE__ */ r("div", { dangerouslySetInnerHTML: { __html: g } }) : /* @__PURE__ */ r("span", { className: "text-ha-muted italic", children: "No release notes available for this version." }) })
      }
    )
  ] });
};
function Lo(e = /* @__PURE__ */ new Date()) {
  const t = (a, n = 2) => String(a).padStart(n, "0");
  return `${t(e.getHours())}:${t(e.getMinutes())}:${t(e.getSeconds())}.${t(e.getMilliseconds(), 3)}`;
}
const Mo = () => {
  const { activeModal: e, setActiveModal: t, subscribeTerminal: a, sendTerminalData: n } = V(), o = e.type === "terminal" ? e.node : null, s = e.type === "terminal" && o !== null, [i, l] = U([]), [c, d] = U("connecting"), [m, u] = U(""), [h, p] = U(!0), [g, _] = U(!1), [x, N] = U(""), [f, w] = U(!1), C = be(null);
  G(() => {
    if (!s || !o) return;
    l([]), d("connecting"), u("");
    let y, A = !0;
    return a(
      o.entry_id,
      ($) => {
        A && l((M) => [...M.slice(-499), $]);
      },
      ($) => {
        A && l($);
      },
      ($, M) => {
        A && (d($), M && u(M));
      }
    ).then(($) => {
      A ? y = $ : $();
    }), () => {
      A = !1, y && y();
    };
  }, [s, o, a]), G(() => {
    h && C.current && (C.current.scrollTop = C.current.scrollHeight);
  }, [i, h]);
  const b = () => {
    if (!C.current) return;
    const { scrollTop: y, scrollHeight: A, clientHeight: $ } = C.current, M = A - y - $ < 40;
    M !== h && p(M);
  }, H = () => {
    t(null);
  }, z = () => {
    if (i.length === 0) return;
    const y = i.map((A) => `[${A.timestamp}] ${A.text}`).join(`
`);
    navigator.clipboard.writeText(y), _(!0), setTimeout(() => _(!1), 2e3);
  }, B = () => {
    l([]);
  }, j = _t(
    async (y) => {
      const A = (y ?? x).trim();
      if (!(!A || !o || f)) {
        w(!0);
        try {
          const $ = Lo();
          l((M) => [
            ...M.slice(-499),
            { timestamp: $, text: `> ${A}`, level: "tx" }
          ]), await n(o.entry_id, A), y || N("");
        } finally {
          w(!1);
        }
      }
    },
    [x, o, f, n]
  );
  return !s || !o ? null : /* @__PURE__ */ r(
    St,
    {
      open: !0,
      onOpenChange: H,
      size: "xl",
      icon: /* @__PURE__ */ r(dt, { className: "h-5 w-5" }),
      iconClassName: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      title: /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ r("span", { children: "Diagnostic Stream" }),
        /* @__PURE__ */ r("span", { className: "font-mono text-xs font-normal text-ha-muted hidden sm:inline", children: [
          "(",
          o.name || "OpenHVAC",
          " • ",
          o.host,
          ":8888)"
        ] })
      ] }),
      subtitle: "On-demand raw diagnostic TCP stream and RS-485/UART bus monitor",
      headerActions: /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2", children: [
        /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-mono border border-ha-border bg-ha-card-subtle", children: [
          c === "connected" && /* @__PURE__ */ r(P, { children: [
            /* @__PURE__ */ r("span", { className: "relative flex h-2 w-2", children: [
              /* @__PURE__ */ r("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }),
              /* @__PURE__ */ r("span", { className: "relative inline-flex rounded-full h-2 w-2 bg-emerald-500" })
            ] }),
            /* @__PURE__ */ r("span", { className: "text-emerald-400 text-[11px] sm:text-xs", children: "Online" })
          ] }),
          (c === "connecting" || c === "reconnecting") && /* @__PURE__ */ r(P, { children: [
            /* @__PURE__ */ r(de, { className: "h-3 w-3 animate-spin text-amber-400" }),
            /* @__PURE__ */ r("span", { className: "text-amber-400 capitalize text-[11px] sm:text-xs", children: [
              c,
              "..."
            ] })
          ] }),
          c === "disconnected" && /* @__PURE__ */ r(P, { children: [
            /* @__PURE__ */ r(Kt, { className: "h-2 w-2 text-ha-muted" }),
            /* @__PURE__ */ r("span", { className: "text-ha-muted text-[11px] sm:text-xs", children: "Disconnected" })
          ] }),
          c === "error" && /* @__PURE__ */ r(P, { children: [
            /* @__PURE__ */ r(Kt, { className: "h-2 w-2 text-rose-500" }),
            /* @__PURE__ */ r("span", { className: "text-rose-400 text-[11px] sm:text-xs", title: m, children: "Error" })
          ] })
        ] }),
        /* @__PURE__ */ r(
          D,
          {
            variant: "outline",
            size: "sm",
            onClick: z,
            disabled: i.length === 0,
            className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1.5",
            title: "Copy console logs to clipboard",
            children: g ? /* @__PURE__ */ r(P, { children: [
              /* @__PURE__ */ r(we, { className: "h-3.5 w-3.5 text-emerald-400" }),
              /* @__PURE__ */ r("span", { className: "text-emerald-400 hidden sm:inline", children: "Copied" })
            ] }) : /* @__PURE__ */ r(P, { children: [
              /* @__PURE__ */ r(Pr, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ r("span", { className: "hidden sm:inline", children: "Copy" })
            ] })
          }
        ),
        /* @__PURE__ */ r(
          D,
          {
            variant: "outline",
            size: "sm",
            onClick: B,
            disabled: i.length === 0,
            className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1.5",
            title: "Clear terminal buffer",
            children: [
              /* @__PURE__ */ r(Qn, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ r("span", { className: "hidden sm:inline", children: "Clear" })
            ]
          }
        ),
        /* @__PURE__ */ r(
          D,
          {
            variant: "outline",
            size: "sm",
            onClick: () => p((y) => !y),
            className: `h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1.5 ${h ? "bg-ha-card-subtle text-sky-400 border-sky-500/30" : "bg-ha-card text-ha-muted hover:bg-ha-card-subtle hover:text-ha-text"}`,
            title: "Toggle sticky auto-scroll",
            children: [
              /* @__PURE__ */ r(mn, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ r("span", { className: "hidden sm:inline", children: h ? "Follow ON" : "Follow OFF" })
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
              onClick: () => j("status"),
              className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/40 text-ha-text border border-ha-border font-mono text-[11px] transition-colors",
              children: "status"
            }
          ),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: () => j("reboot"),
              className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/40 text-ha-text border border-ha-border font-mono text-[11px] transition-colors",
              children: "reboot"
            }
          ),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: () => j("info"),
              className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/40 text-ha-text border border-ha-border font-mono text-[11px] transition-colors",
              children: "info"
            }
          )
        ] }),
        /* @__PURE__ */ r(
          "form",
          {
            onSubmit: (y) => {
              y.preventDefault(), j();
            },
            className: "flex items-center gap-2",
            children: [
              /* @__PURE__ */ r("div", { className: "relative flex-1 min-w-0", children: [
                /* @__PURE__ */ r("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-ha-muted font-mono text-sm select-none", children: ">" }),
                /* @__PURE__ */ r(
                  "input",
                  {
                    type: "text",
                    value: x,
                    onChange: (y) => N(y.target.value),
                    placeholder: "Type command (e.g. status) and press Enter...",
                    disabled: c !== "connected" || f,
                    className: "w-full pl-7 pr-3 py-2 bg-ha-bg border border-ha-border rounded-lg text-xs font-mono text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-ha-primary focus:ring-1 focus:ring-ha-primary/30 disabled:opacity-50"
                  }
                )
              ] }),
              /* @__PURE__ */ r(
                D,
                {
                  type: "submit",
                  size: "sm",
                  disabled: c !== "connected" || !x.trim() || f,
                  className: "h-9 px-3 sm:px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium rounded-lg shrink-0 flex items-center gap-1.5",
                  children: [
                    f ? /* @__PURE__ */ r(de, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ r(In, { className: "h-3.5 w-3.5" }),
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
          ref: C,
          onScroll: b,
          className: "my-1 sm:my-2 flex-1 overflow-y-auto max-h-[50vh] sm:max-h-[58vh] min-h-[220px] sm:min-h-[340px] bg-ha-bg border border-ha-border text-ha-text rounded-lg p-2.5 sm:p-3 font-mono text-xs leading-relaxed select-text shadow-inner",
          children: i.length === 0 ? /* @__PURE__ */ r("div", { className: "h-full flex flex-col items-center justify-center text-ha-muted py-12 sm:py-16", children: c === "connecting" ? /* @__PURE__ */ r(P, { children: [
            /* @__PURE__ */ r(de, { className: "h-6 w-6 animate-spin text-amber-400 mb-2" }),
            /* @__PURE__ */ r("p", { children: [
              "Connecting to ",
              o.host,
              ":8888..."
            ] }),
            /* @__PURE__ */ r("p", { className: "text-[11px] text-ha-muted/70 mt-1", children: "Opening raw TCP diagnostic stream socket on demand" })
          ] }) : /* @__PURE__ */ r(P, { children: [
            /* @__PURE__ */ r(dt, { className: "h-8 w-8 text-ha-muted/70 mb-2" }),
            /* @__PURE__ */ r("p", { children: "Stream connected. Awaiting HVAC frames or telemetry..." })
          ] }) }) : /* @__PURE__ */ r("div", { className: "space-y-0.5", children: i.map((y, A) => {
            let $ = "text-ha-text";
            return y.level === "rx" ? $ = "text-emerald-400" : y.level === "tx" ? $ = "text-cyan-400" : y.level === "error" ? $ = "text-rose-400 font-semibold" : y.level === "warn" ? $ = "text-amber-400" : y.level === "system" && ($ = "text-purple-400"), /* @__PURE__ */ r(
              "div",
              {
                className: "flex items-start gap-2 py-0.5 hover:bg-ha-card-subtle/50 rounded px-1",
                children: [
                  /* @__PURE__ */ r("span", { className: "text-ha-muted/70 select-none shrink-0 font-mono text-[11px]", children: y.timestamp }),
                  /* @__PURE__ */ r("span", { className: `break-all ${$}`, children: y.text })
                ]
              },
              A
            );
          }) })
        }
      )
    }
  );
}, Yr = ({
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
), Fo = () => {
  const {
    hass: e,
    fleetNodes: t,
    unmanagedCandidates: a,
    isRefreshing: n,
    expandedNodes: o,
    searchQuery: s,
    filterStatus: i,
    selectedBrands: l,
    selectedVersions: c,
    submitting: d,
    errors: m,
    setSearchQuery: u,
    setFilterStatus: h,
    expandAll: p,
    collapseAll: g,
    subscribeFleet: _,
    refreshFleet: x,
    probeNode: N,
    toggleAccordion: f,
    setSelectedBrand: w,
    setSelectedVersion: C,
    flashNode: b,
    batchFlash: H,
    mockAllUpdatesAvailable: z,
    toggleMockAllUpdates: B
  } = V(), j = be(null);
  G(() => {
    let v;
    return _().then((R) => {
      v = R;
    }), N(), () => {
      v && v();
    };
  }, [_, N]), G(() => {
    const v = j.current;
    if (!v) return;
    let R = v.querySelector("ha-menu-button");
    R || (R = document.createElement("ha-menu-button"), v.appendChild(R)), e && (R.hass = e);
  }, [e]);
  const y = me(() => {
    const v = s.toLowerCase().trim();
    return t.filter((R) => {
      if (i === "online" && R.is_online === !1 || i === "offline" && R.is_online !== !1 || i === "outdated" && !It(R, void 0, z))
        return !1;
      if (v) {
        const Z = (R.name || "").toLowerCase().includes(v), J = (R.area || "").toLowerCase().includes(v), Ke = (R.host || "").toLowerCase().includes(v), Ze = (R.mac || "").toLowerCase().includes(v), ge = (R.brand || "").toLowerCase().includes(v), Qe = (R.mac_suffix || "").toLowerCase().includes(v);
        return Z || J || Ke || Ze || ge || Qe;
      }
      return !0;
    });
  }, [t, s, i, z]), A = t.length, $ = t.filter((v) => v.is_online !== !1).length, M = A - $, X = t.filter(
    (v) => It(v, void 0, z)
  ).length, K = t.length > 0 && o.size === t.length;
  return /* @__PURE__ */ r("div", { className: "h-full w-full flex flex-col bg-ha-bg text-ha-text font-sans selection:bg-sky-500/30 overflow-hidden", children: [
    /* @__PURE__ */ r(Ao, {}),
    /* @__PURE__ */ r(Mo, {}),
    /* @__PURE__ */ r("header", { className: "shrink-0 flex items-center justify-between border-b border-ha-border bg-ha-card px-4 sm:px-6 lg:px-8 py-3.5 shadow-sm z-10", children: [
      /* @__PURE__ */ r("div", { className: "flex items-center gap-3.5", children: [
        /* @__PURE__ */ r(
          "div",
          {
            ref: j,
            className: "flex items-center md:hidden"
          }
        ),
        /* @__PURE__ */ r("div", { className: "h-10 w-10 rounded-xl bg-ha-card-subtle border border-ha-border flex items-center justify-center p-2 shrink-0 shadow-inner", children: /* @__PURE__ */ r(Yr, { className: "h-5 w-auto" }) }),
        /* @__PURE__ */ r("div", { children: [
          /* @__PURE__ */ r("h1", { className: "text-lg sm:text-xl font-bold text-ha-text tracking-tight", children: "LinkerLabs Firmware Supervisory" }),
          /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted hidden sm:block", children: "OpenHVAC controller fleet & differential firmware manager" })
        ] })
      ] }),
      /* @__PURE__ */ r("div", { className: "flex items-center gap-2.5", children: [
        X > 0 && /* @__PURE__ */ r(
          D,
          {
            size: "sm",
            onClick: () => H(),
            className: "hidden md:flex text-sm bg-amber-600 hover:bg-amber-500 text-white font-medium items-center gap-2 h-9 px-3.5",
            children: [
              /* @__PURE__ */ r(kt, { className: "h-4 w-4" }),
              /* @__PURE__ */ r("span", { children: [
                "Update All (",
                X,
                ")"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ r(
          D,
          {
            variant: "outline",
            size: "sm",
            disabled: n,
            onClick: () => x(),
            className: "flex items-center gap-2 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle h-9 px-3.5",
            children: [
              /* @__PURE__ */ r(
                Tr,
                {
                  className: `h-4 w-4 text-sky-400 ${n ? "animate-spin" : ""}`
                }
              ),
              /* @__PURE__ */ r("span", { className: "hidden sm:inline", children: n ? "Checking Fleet..." : "Refresh" })
            ]
          }
        ),
        /* @__PURE__ */ r(
          D,
          {
            variant: "outline",
            size: "sm",
            onClick: () => B(),
            className: `flex items-center gap-1.5 text-xs border h-9 px-3 transition ${z ? "bg-amber-500/20 text-amber-300 border-amber-500/50" : "border-ha-border bg-ha-card text-ha-muted hover:text-ha-text"}`,
            title: "Dev: Simulate pending updates on all entities for cosmetic testing",
            children: [
              /* @__PURE__ */ r(fn, { className: "h-4 w-4 text-amber-400" }),
              /* @__PURE__ */ r("span", { className: "hidden lg:inline", children: [
                "Mock Updates: ",
                z ? "ON" : "OFF"
              ] })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ r("main", { className: "flex-1 w-full overflow-y-auto overflow-x-hidden p-3 sm:p-5 lg:p-8 space-y-3.5 sm:space-y-5 pb-24 sm:pb-32", children: [
      /* @__PURE__ */ r(No, {}),
      /* @__PURE__ */ r(So, { candidates: a }),
      /* @__PURE__ */ r(
        Ce,
        {
          padding: "sm",
          className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3",
          children: [
            /* @__PURE__ */ r("div", { className: "relative flex-1 min-w-[220px]", children: [
              /* @__PURE__ */ r(Un, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ha-muted" }),
              /* @__PURE__ */ r(
                "input",
                {
                  type: "text",
                  value: s,
                  onChange: (v) => u(v.target.value),
                  placeholder: "Search controllers...",
                  className: "w-full pl-10 pr-3.5 py-2 text-sm bg-ha-bg border border-ha-border rounded-lg text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-sky-500/50"
                }
              )
            ] }),
            /* @__PURE__ */ r("div", { className: "flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 select-none", children: [
              /* @__PURE__ */ r(
                Me,
                {
                  id: "all",
                  label: "All",
                  count: A,
                  active: i === "all",
                  onClick: h
                }
              ),
              /* @__PURE__ */ r(
                Me,
                {
                  id: "outdated",
                  label: "Updates",
                  count: X,
                  active: i === "outdated",
                  onClick: h
                }
              ),
              /* @__PURE__ */ r(
                Me,
                {
                  id: "online",
                  label: "Online",
                  count: $,
                  active: i === "online",
                  onClick: h
                }
              ),
              /* @__PURE__ */ r(
                Me,
                {
                  id: "offline",
                  label: "Offline",
                  count: M,
                  active: i === "offline",
                  onClick: h
                }
              ),
              /* @__PURE__ */ r("div", { className: "h-5 w-px bg-ha-border mx-1 shrink-0" }),
              /* @__PURE__ */ r(
                D,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: K ? g : p,
                  className: "h-8 px-2.5 text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-white shrink-0 flex items-center gap-1.5",
                  children: K ? /* @__PURE__ */ r(P, { children: [
                    /* @__PURE__ */ r(yn, { className: "h-4 w-4" }),
                    /* @__PURE__ */ r("span", { className: "hidden md:inline", children: "Collapse" })
                  ] }) : /* @__PURE__ */ r(P, { children: [
                    /* @__PURE__ */ r(wt, { className: "h-4 w-4" }),
                    /* @__PURE__ */ r("span", { className: "hidden md:inline", children: "Expand" })
                  ] })
                }
              )
            ] })
          ]
        }
      ),
      y.length === 0 ? /* @__PURE__ */ r("div", { className: "text-center py-16 border border-dashed border-ha-border rounded-xl bg-ha-card/40 p-8", children: [
        /* @__PURE__ */ r(Ge, { className: "h-10 w-10 text-ha-muted mx-auto mb-3 opacity-50" }),
        /* @__PURE__ */ r("p", { className: "text-base font-medium text-ha-text", children: "No matching OpenHVAC controllers found" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted mt-1", children: "Try adjusting your search query or filter status." })
      ] }) : /* @__PURE__ */ r("div", { className: "space-y-4", children: y.map((v) => /* @__PURE__ */ r(
        Co,
        {
          node: v,
          isExpanded: o.has(v.node_id),
          selectedBrand: l[v.node_id] || v.brand,
          selectedVersion: c[v.node_id] || v.latest_version || v.installed_version,
          isSubmitting: !!d[v.node_id],
          errorMessage: m[v.node_id],
          onToggle: f,
          onBrandChange: w,
          onVersionChange: C,
          onFlash: b
        },
        v.node_id
      )) })
    ] })
  ] });
}, Xr = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}.\\!container{width:100%!important}.container{width:100%}@media(min-width:640px){.\\!container{max-width:640px!important}.container{max-width:640px}}@media(min-width:768px){.\\!container{max-width:768px!important}.container{max-width:768px}}@media(min-width:1024px){.\\!container{max-width:1024px!important}.container{max-width:1024px}}@media(min-width:1280px){.\\!container{max-width:1280px!important}.container{max-width:1280px}}@media(min-width:1536px){.\\!container{max-width:1536px!important}.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.inset-0{inset:0}.left-0{left:0}.left-3{left:.75rem}.left-3\\.5{left:.875rem}.right-2\\.5{right:.625rem}.right-3{right:.75rem}.top-1\\/2{top:50%}.top-3{top:.75rem}.top-full{top:100%}.z-10{z-index:10}.z-50{z-index:50}.col-span-2{grid-column:span 2 / span 2}.m-0{margin:0}.m-2{margin:.5rem}.-mx-1{margin-left:-.25rem;margin-right:-.25rem}.mx-1{margin-left:.25rem;margin-right:.25rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-auto{margin-top:auto;margin-bottom:auto}.-mr-1{margin-right:-.25rem}.mb-0\\.5{margin-bottom:.125rem}.mb-1{margin-bottom:.25rem}.mb-1\\.5{margin-bottom:.375rem}.mb-2{margin-bottom:.5rem}.mb-2\\.5{margin-bottom:.625rem}.mb-3{margin-bottom:.75rem}.mb-4{margin-bottom:1rem}.mb-6{margin-bottom:1.5rem}.ml-1\\.5{margin-left:.375rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.mr-1{margin-right:.25rem}.mr-1\\.5{margin-right:.375rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-1\\.5{margin-top:.375rem}.mt-6{margin-top:1.5rem}.line-clamp-2{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}.block{display:block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.h-10{height:2.5rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-7{height:1.75rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-full{height:100%}.h-px{height:1px}.max-h-64{max-height:16rem}.max-h-\\[50vh\\]{max-height:50vh}.max-h-\\[calc\\(100dvh-1\\.5rem\\)\\]{max-height:calc(100dvh - 1.5rem)}.max-h-\\[calc\\(100vh-1\\.5rem\\)\\]{max-height:calc(100vh - 1.5rem)}.min-h-0{min-height:0px}.min-h-\\[220px\\]{min-height:220px}.min-h-full{min-height:100%}.min-h-screen{min-height:100vh}.w-10{width:2.5rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-5{width:1.25rem}.w-6{width:1.5rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-auto{width:auto}.w-full{width:100%}.w-px{width:1px}.min-w-0{min-width:0px}.min-w-\\[220px\\]{min-width:220px}.min-w-\\[8rem\\]{min-width:8rem}.max-w-2xl{max-width:42rem}.max-w-4xl{max-width:56rem}.max-w-6xl{max-width:72rem}.max-w-\\[65\\%\\]{max-width:65%}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-sm{max-width:24rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-pointer{cursor:pointer}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-text{-webkit-user-select:text;-moz-user-select:text;user-select:text}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.items-baseline{align-items:baseline}.items-stretch{align-items:stretch}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-3\\.5{gap:.875rem}.gap-x-4{-moz-column-gap:1rem;column-gap:1rem}.gap-y-1{row-gap:.25rem}.space-y-0\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.125rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.125rem * var(--tw-space-y-reverse))}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-2\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.625rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.625rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-3\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.875rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.875rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.self-start{align-self:flex-start}.self-end{align-self:flex-end}.self-center{align-self:center}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overflow-x-hidden{overflow-x:hidden}.overscroll-contain{overscroll-behavior:contain}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre-wrap{white-space:pre-wrap}.break-all{word-break:break-all}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:1rem}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-xl{border-radius:.75rem}.border{border-width:1px}.border-b{border-bottom-width:1px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-amber-500\\/20{border-color:#f59e0b33}.border-amber-500\\/25{border-color:#f59e0b40}.border-amber-500\\/30{border-color:#f59e0b4d}.border-amber-500\\/40{border-color:#f59e0b66}.border-amber-500\\/50{border-color:#f59e0b80}.border-border{border-color:var(--ha-card-border)}.border-cyan-500\\/30{border-color:#06b6d44d}.border-emerald-500\\/20{border-color:#10b98133}.border-emerald-500\\/30{border-color:#10b9814d}.border-fuchsia-500\\/25{border-color:#d946ef40}.border-fuchsia-500\\/30{border-color:#d946ef4d}.border-ha-border{border-color:var(--ha-card-border)}.border-indigo-500\\/30{border-color:#6366f14d}.border-purple-500\\/20{border-color:#a855f733}.border-rose-500\\/20{border-color:#f43f5e33}.border-rose-500\\/30{border-color:#f43f5e4d}.border-rose-500\\/40{border-color:#f43f5e66}.border-rose-900\\/50{border-color:#88133780}.border-sky-500\\/25{border-color:#0ea5e940}.border-sky-500\\/30{border-color:#0ea5e94d}.border-sky-500\\/40{border-color:#0ea5e966}.border-slate-700{--tw-border-opacity: 1;border-color:rgb(51 65 85 / var(--tw-border-opacity, 1))}.border-slate-800{--tw-border-opacity: 1;border-color:rgb(30 41 59 / var(--tw-border-opacity, 1))}.border-transparent{border-color:transparent}.border-violet-500\\/30{border-color:#8b5cf64d}.border-white\\/\\[0\\.04\\]{border-color:#ffffff0a}.border-white\\/\\[0\\.05\\]{border-color:#ffffff0d}.border-white\\/\\[0\\.06\\]{border-color:#ffffff0f}.border-white\\/\\[0\\.08\\]{border-color:#ffffff14}.bg-amber-400{--tw-bg-opacity: 1;background-color:rgb(251 191 36 / var(--tw-bg-opacity, 1))}.bg-amber-500{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.bg-amber-500\\/10{background-color:#f59e0b1a}.bg-amber-500\\/15{background-color:#f59e0b26}.bg-amber-500\\/20{background-color:#f59e0b33}.bg-amber-600{--tw-bg-opacity: 1;background-color:rgb(217 119 6 / var(--tw-bg-opacity, 1))}.bg-black\\/80{background-color:#000c}.bg-card{background-color:var(--ha-card)}.bg-cyan-500\\/10{background-color:#06b6d41a}.bg-destructive{background-color:var(--ha-error)}.bg-emerald-400{--tw-bg-opacity: 1;background-color:rgb(52 211 153 / var(--tw-bg-opacity, 1))}.bg-emerald-500{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.bg-emerald-500\\/10{background-color:#10b9811a}.bg-emerald-500\\/15{background-color:#10b98126}.bg-emerald-600{--tw-bg-opacity: 1;background-color:rgb(5 150 105 / var(--tw-bg-opacity, 1))}.bg-fuchsia-500\\/10{background-color:#d946ef1a}.bg-fuchsia-500\\/15{background-color:#d946ef26}.bg-ha-bg{background-color:var(--ha-bg)}.bg-ha-border{background-color:var(--ha-card-border)}.bg-ha-card{background-color:var(--ha-card)}.bg-ha-card-subtle{background-color:var(--ha-card-subtle)}.bg-ha-muted{background-color:var(--ha-text-secondary)}.bg-ha-primary{background-color:var(--ha-primary)}.bg-indigo-500\\/10{background-color:#6366f11a}.bg-primary{background-color:var(--ha-primary)}.bg-purple-500\\/10{background-color:#a855f71a}.bg-rose-400{--tw-bg-opacity: 1;background-color:rgb(251 113 133 / var(--tw-bg-opacity, 1))}.bg-rose-500{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.bg-rose-500\\/10{background-color:#f43f5e1a}.bg-rose-500\\/20{background-color:#f43f5e33}.bg-rose-600{--tw-bg-opacity: 1;background-color:rgb(225 29 72 / var(--tw-bg-opacity, 1))}.bg-rose-600\\/20{background-color:#e11d4833}.bg-rose-950\\/40{background-color:#4c051966}.bg-rose-950\\/60{background-color:#4c051999}.bg-secondary{background-color:var(--ha-card-subtle)}.bg-sky-400{--tw-bg-opacity: 1;background-color:rgb(56 189 248 / var(--tw-bg-opacity, 1))}.bg-sky-500{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.bg-sky-500\\/10{background-color:#0ea5e91a}.bg-sky-500\\/15{background-color:#0ea5e926}.bg-sky-600{--tw-bg-opacity: 1;background-color:rgb(2 132 199 / var(--tw-bg-opacity, 1))}.bg-slate-800{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.bg-slate-900{--tw-bg-opacity: 1;background-color:rgb(15 23 42 / var(--tw-bg-opacity, 1))}.bg-slate-950{--tw-bg-opacity: 1;background-color:rgb(2 6 23 / var(--tw-bg-opacity, 1))}.bg-teal-500\\/10{background-color:#14b8a61a}.bg-transparent{background-color:transparent}.bg-violet-500\\/10{background-color:#8b5cf61a}.bg-white\\/20{background-color:#fff3}.bg-gradient-to-br{background-image:linear-gradient(to bottom right,var(--tw-gradient-stops))}.from-amber-500\\/10{--tw-gradient-from: rgb(245 158 11 / .1) var(--tw-gradient-from-position);--tw-gradient-to: rgb(245 158 11 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.via-ha-card{--tw-gradient-to: rgb(255 255 255 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--ha-card) var(--tw-gradient-via-position), var(--tw-gradient-to)}.to-ha-card{--tw-gradient-to: var(--ha-card) var(--tw-gradient-to-position)}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1{padding:.25rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-2\\.5{padding:.625rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-6{padding:1.5rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-8{padding-left:2rem;padding-right:2rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-12{padding-top:3rem;padding-bottom:3rem}.py-16{padding-top:4rem;padding-bottom:4rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-3\\.5{padding-top:.875rem;padding-bottom:.875rem}.pb-1{padding-bottom:.25rem}.pb-24{padding-bottom:6rem}.pb-3{padding-bottom:.75rem}.pl-10{padding-left:2.5rem}.pl-3{padding-left:.75rem}.pl-7{padding-left:1.75rem}.pr-1{padding-right:.25rem}.pr-3{padding-right:.75rem}.pr-3\\.5{padding-right:.875rem}.pr-8{padding-right:2rem}.pt-0{padding-top:0}.pt-0\\.5{padding-top:.125rem}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.font-sans{font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-base{font-size:1rem;line-height:1.5rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xs{font-size:.75rem;line-height:1rem}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.capitalize{text-transform:capitalize}.italic{font-style:italic}.leading-none{line-height:1}.leading-relaxed{line-height:1.625}.tracking-tight{letter-spacing:-.025em}.tracking-wide{letter-spacing:.025em}.tracking-wider{letter-spacing:.05em}.text-amber-100{--tw-text-opacity: 1;color:rgb(254 243 199 / var(--tw-text-opacity, 1))}.text-amber-200{--tw-text-opacity: 1;color:rgb(253 230 138 / var(--tw-text-opacity, 1))}.text-amber-300{--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.text-amber-400{--tw-text-opacity: 1;color:rgb(251 191 36 / var(--tw-text-opacity, 1))}.text-card-foreground{color:var(--ha-text-primary)}.text-cyan-400{--tw-text-opacity: 1;color:rgb(34 211 238 / var(--tw-text-opacity, 1))}.text-destructive-foreground{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.text-emerald-300{--tw-text-opacity: 1;color:rgb(110 231 183 / var(--tw-text-opacity, 1))}.text-emerald-400{--tw-text-opacity: 1;color:rgb(52 211 153 / var(--tw-text-opacity, 1))}.text-foreground{color:var(--ha-text-primary)}.text-fuchsia-300{--tw-text-opacity: 1;color:rgb(240 171 252 / var(--tw-text-opacity, 1))}.text-fuchsia-400{--tw-text-opacity: 1;color:rgb(232 121 249 / var(--tw-text-opacity, 1))}.text-fuchsia-400\\/80{color:#e879f9cc}.text-ha-muted{color:var(--ha-text-secondary)}.text-ha-primary{color:var(--ha-primary)}.text-ha-text{color:var(--ha-text-primary)}.text-indigo-300{--tw-text-opacity: 1;color:rgb(165 180 252 / var(--tw-text-opacity, 1))}.text-muted-foreground{color:var(--ha-text-secondary)}.text-primary{color:var(--ha-primary)}.text-primary-foreground{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.text-purple-300{--tw-text-opacity: 1;color:rgb(216 180 254 / var(--tw-text-opacity, 1))}.text-purple-400{--tw-text-opacity: 1;color:rgb(192 132 252 / var(--tw-text-opacity, 1))}.text-rose-100{--tw-text-opacity: 1;color:rgb(255 228 230 / var(--tw-text-opacity, 1))}.text-rose-200{--tw-text-opacity: 1;color:rgb(254 205 211 / var(--tw-text-opacity, 1))}.text-rose-300{--tw-text-opacity: 1;color:rgb(253 164 175 / var(--tw-text-opacity, 1))}.text-rose-300\\/80{color:#fda4afcc}.text-rose-400{--tw-text-opacity: 1;color:rgb(251 113 133 / var(--tw-text-opacity, 1))}.text-rose-400\\/60{color:#fb718599}.text-rose-500{--tw-text-opacity: 1;color:rgb(244 63 94 / var(--tw-text-opacity, 1))}.text-secondary-foreground{color:var(--ha-text-primary)}.text-sky-300{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.text-sky-400{--tw-text-opacity: 1;color:rgb(56 189 248 / var(--tw-text-opacity, 1))}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-300{--tw-text-opacity: 1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-teal-400{--tw-text-opacity: 1;color:rgb(45 212 191 / var(--tw-text-opacity, 1))}.text-violet-300{--tw-text-opacity: 1;color:rgb(196 181 253 / var(--tw-text-opacity, 1))}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline{text-decoration-line:underline}.underline-offset-2{text-underline-offset:2px}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-75{opacity:.75}.opacity-90{opacity:.9}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-inner{--tw-shadow: inset 0 2px 4px 0 rgb(0 0 0 / .05);--tw-shadow-colored: inset 0 2px 4px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-xl{--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-amber-500\\/50{--tw-shadow-color: rgb(245 158 11 / .5);--tw-shadow: var(--tw-shadow-colored)}.shadow-emerald-500\\/50{--tw-shadow-color: rgb(16 185 129 / .5);--tw-shadow: var(--tw-shadow-colored)}.shadow-rose-500\\/50{--tw-shadow-color: rgb(244 63 94 / .5);--tw-shadow: var(--tw-shadow-colored)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.backdrop-blur-md{--tw-backdrop-blur: blur(12px);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.transition{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-100{transition-duration:.1s}.duration-150{transition-duration:.15s}.duration-200{transition-duration:.2s}.duration-300{transition-duration:.3s}@keyframes enter{0%{opacity:var(--tw-enter-opacity, 1);transform:translate3d(var(--tw-enter-translate-x, 0),var(--tw-enter-translate-y, 0),0) scale3d(var(--tw-enter-scale, 1),var(--tw-enter-scale, 1),var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity, 1);transform:translate3d(var(--tw-exit-translate-x, 0),var(--tw-exit-translate-y, 0),0) scale3d(var(--tw-exit-scale, 1),var(--tw-exit-scale, 1),var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))}}.animate-in{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.fade-in{--tw-enter-opacity: 0}.fade-in-50{--tw-enter-opacity: .5}.zoom-in-95{--tw-enter-scale: .95}.duration-100{animation-duration:.1s}.duration-150{animation-duration:.15s}.duration-200{animation-duration:.2s}.duration-300{animation-duration:.3s}.running{animation-play-state:running}:host{display:block;box-sizing:border-box}:host(openhvac-panel){display:flex;flex-direction:column;width:100%;height:100%;height:100dvh;overflow:hidden;box-sizing:border-box}:host(openhvac-card){display:block;width:100%;box-sizing:border-box}:host,:root,.ha-react-app-root,.ha-react-portal-root,.openhvac-scope,#ha-portal-root{--radius: .5rem;--ha-bg: var(--primary-background-color, #0b0f19);--ha-card: var(--card-background-color, var(--ha-card-background, #111827));--ha-card-subtle: var(--secondary-background-color, #1a2234);--ha-card-border: var(--ha-card-border-color, rgba(255, 255, 255, .08));--ha-border-subtle: rgba(255, 255, 255, .04);--ha-primary: var(--primary-color, #0284c7);--ha-text-primary: var(--primary-text-color, #f3f4f6);--ha-text-secondary: var(--secondary-text-color, #9ca3af);--ha-success: var(--success-color, #10b981);--ha-warning: var(--warning-color, #f59e0b);--ha-error: var(--error-color, #ef4444);font-size:14px;line-height:1.5;font-family:var(--ha-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif);color:var(--ha-text-primary);background-color:var(--ha-bg)}.ha-react-app-root{width:100%;min-height:100%;box-sizing:border-box}:host(openhvac-panel) .ha-react-app-root{height:100%;display:flex;flex-direction:column;overflow:hidden}*,*:before,*:after{box-sizing:border-box}:host,.ha-react-app-root,main{scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.22) transparent}::-webkit-scrollbar{width:8px;height:8px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#fff3;border-radius:4px}::-webkit-scrollbar-thumb:hover{background:#ffffff61}.prose-ha{color:var(--ha-text-primary);line-height:1.6}.prose-ha h1{font-size:.95rem;font-weight:700;color:var(--ha-text-primary);margin-bottom:.5rem}.prose-ha h2{font-size:.85rem;font-weight:700;color:var(--ha-primary);margin-top:.75rem;margin-bottom:.35rem}.prose-ha h3{font-size:.8rem;font-weight:600;color:var(--ha-text-primary);margin-top:.5rem;margin-bottom:.25rem}.prose-ha p{margin-bottom:.5rem;color:var(--ha-text-secondary);font-size:.75rem}.prose-ha ul{list-style-type:disc;padding-left:1.25rem;margin-bottom:.5rem;display:flex;flex-direction:column;gap:.25rem}.prose-ha li{font-size:.75rem;color:var(--ha-text-secondary)}.prose-ha code{padding:.15rem .35rem;border-radius:.25rem;background:var(--ha-card-subtle);color:#f59e0b;font-family:monospace;font-size:.75rem}.prose-ha pre{padding:.75rem;border-radius:.5rem;background:var(--ha-card-subtle);border:1px solid var(--ha-card-border);overflow-x:auto;margin:.5rem 0;font-family:monospace;font-size:.75rem}.prose-ha a{color:var(--ha-primary);text-decoration:underline}.prose-ha strong{color:var(--ha-text-primary);font-weight:600}.selection\\:bg-sky-500 *::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500 *::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30 *::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30 *::selection{background-color:#0ea5e94d}.selection\\:text-white *::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white *::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:bg-sky-500::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30::selection{background-color:#0ea5e94d}.selection\\:text-white::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:border-white\\/\\[0\\.08\\]:hover{border-color:#ffffff14}.hover\\:border-white\\/\\[0\\.12\\]:hover{border-color:#ffffff1f}.hover\\:bg-amber-500:hover{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.hover\\:bg-amber-500\\/30:hover{background-color:#f59e0b4d}.hover\\:bg-emerald-500:hover{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.hover\\:bg-ha-card-subtle:hover{background-color:var(--ha-card-subtle)}.hover\\:bg-rose-500:hover{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.hover\\:bg-rose-500\\/30:hover{background-color:#f43f5e4d}.hover\\:bg-rose-600\\/40:hover{background-color:#e11d4866}.hover\\:bg-rose-900\\/60:hover{background-color:#88133799}.hover\\:bg-sky-500:hover{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-700:hover{--tw-bg-opacity: 1;background-color:rgb(51 65 85 / var(--tw-bg-opacity, 1))}.hover\\:bg-white\\/\\[0\\.02\\]:hover{background-color:#ffffff05}.hover\\:bg-white\\/\\[0\\.06\\]:hover{background-color:#ffffff0f}.hover\\:text-ha-text:hover{color:var(--ha-text-primary)}.hover\\:text-sky-300:hover{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.hover\\:text-white:hover{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:opacity-90:hover{opacity:.9}.focus\\:border-ha-primary:focus{border-color:var(--ha-primary)}.focus\\:border-sky-400:focus{--tw-border-opacity: 1;border-color:rgb(56 189 248 / var(--tw-border-opacity, 1))}.focus\\:border-sky-500\\/50:focus{border-color:#0ea5e980}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-1:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-ha-primary:focus{--tw-ring-color: var(--ha-primary)}.focus\\:ring-ring:focus{--tw-ring-color: var(--ha-primary)}.focus\\:ring-sky-500:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(14 165 233 / var(--tw-ring-opacity, 1))}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-1:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-color: var(--ha-primary)}.active\\:bg-rose-500\\/40:active{background-color:#f43f5e66}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-50:disabled{opacity:.5}@media(min-width:640px){.sm\\:right-4{right:1rem}.sm\\:top-4{top:1rem}.sm\\:col-span-1{grid-column:span 1 / span 1}.sm\\:col-span-3{grid-column:span 3 / span 3}.sm\\:my-2{margin-top:.5rem;margin-bottom:.5rem}.sm\\:mt-0{margin-top:0}.sm\\:line-clamp-none{overflow:visible;display:block;-webkit-box-orient:horizontal;-webkit-line-clamp:none}.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:flex{display:flex}.sm\\:inline-flex{display:inline-flex}.sm\\:hidden{display:none}.sm\\:h-10{height:2.5rem}.sm\\:h-11{height:2.75rem}.sm\\:h-3\\.5{height:.875rem}.sm\\:h-6{height:1.5rem}.sm\\:h-8{height:2rem}.sm\\:h-9{height:2.25rem}.sm\\:max-h-\\[58vh\\]{max-height:58vh}.sm\\:max-h-\\[calc\\(100dvh-3rem\\)\\]{max-height:calc(100dvh - 3rem)}.sm\\:max-h-\\[calc\\(100vh-3rem\\)\\]{max-height:calc(100vh - 3rem)}.sm\\:min-h-\\[340px\\]{min-height:340px}.sm\\:w-10{width:2.5rem}.sm\\:w-11{width:2.75rem}.sm\\:w-3\\.5{width:.875rem}.sm\\:w-6{width:1.5rem}.sm\\:w-auto{width:auto}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:gap-2{gap:.5rem}.sm\\:gap-2\\.5{gap:.625rem}.sm\\:gap-3{gap:.75rem}.sm\\:gap-3\\.5{gap:.875rem}.sm\\:gap-4{gap:1rem}.sm\\:space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.sm\\:self-center{align-self:center}.sm\\:rounded-xl{border-radius:.75rem}.sm\\:p-2{padding:.5rem}.sm\\:p-3{padding:.75rem}.sm\\:p-4{padding:1rem}.sm\\:p-5{padding:1.25rem}.sm\\:p-6{padding:1.5rem}.sm\\:px-2\\.5{padding-left:.625rem;padding-right:.625rem}.sm\\:px-3\\.5{padding-left:.875rem;padding-right:.875rem}.sm\\:px-4{padding-left:1rem;padding-right:1rem}.sm\\:px-6{padding-left:1.5rem;padding-right:1.5rem}.sm\\:py-1{padding-top:.25rem;padding-bottom:.25rem}.sm\\:py-16{padding-top:4rem;padding-bottom:4rem}.sm\\:pb-0{padding-bottom:0}.sm\\:pb-32{padding-bottom:8rem}.sm\\:pb-4{padding-bottom:1rem}.sm\\:pt-0{padding-top:0}.sm\\:pt-3{padding-top:.75rem}.sm\\:text-left{text-align:left}.sm\\:text-\\[11px\\]{font-size:11px}.sm\\:text-base{font-size:1rem;line-height:1.5rem}.sm\\:text-sm{font-size:.875rem;line-height:1.25rem}.sm\\:text-xl{font-size:1.25rem;line-height:1.75rem}.sm\\:text-xs{font-size:.75rem;line-height:1rem}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}.md\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.md\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.md\\:grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}.md\\:flex-row{flex-direction:row}.md\\:items-center{align-items:center}.md\\:p-6{padding:1.5rem}}@media(min-width:1024px){.lg\\:inline{display:inline}.lg\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.lg\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.lg\\:p-8{padding:2rem}.lg\\:px-8{padding-left:2rem;padding-right:2rem}}', zo = Sr({
  component: Fo,
  styles: Xr,
  onHassChange: (e) => V.getState().setHass(e)
}), Po = ({
  hass: e,
  config: t
}) => {
  const a = V((k) => k.hass), n = V((k) => k.selectedBrands), o = V((k) => k.selectedVersions), s = V((k) => k.submitting), i = V((k) => k.errors), l = V((k) => k.subscribeFleet), c = V((k) => k.setSelectedBrand), d = V((k) => k.setSelectedVersion), m = V((k) => k.fleetNodes), u = V((k) => k.flashNode), h = V((k) => k.flashEntity), p = V((k) => k.focusNode), g = V((k) => k.probeNode), [_, x] = I.useState(!1), N = e || a, f = I.useMemo(() => {
    if (m.length) {
      if (t?.mac) {
        const k = t.mac.replace(/[:-]/g, "").toLowerCase(), Q = m.find((Ae) => Ae.clean_mac.toLowerCase() === k);
        if (Q) return Q;
      }
      if (t?.entity) {
        const k = t.entity, Q = m.find(
          (Ae) => Ae.entry_id === k || k.includes(Ae.clean_mac)
        );
        if (Q) return Q;
      }
      return m[0];
    }
  }, [m, t?.mac, t?.entity]), w = I.useMemo(() => {
    if (t?.entity) return t.entity;
    if (f) return f.node_id;
    if (N?.states) {
      const k = Object.keys(N.states).find(
        (Q) => Q.includes("openhvac") || Q.startsWith("sensor.openhvac_") || Q.startsWith("climate.openhvac_")
      );
      if (k) return k;
    }
  }, [t?.entity, f, N?.states]), C = w && N?.states ? N.states[w] : void 0, b = C?.attributes || {}, H = f ? f.node_id : w || "openhvac", z = f ? f.is_online !== !1 : !!(C && C.state !== "unavailable"), B = Math.min(
    Math.max(f ? f.ota_progress : b.update_percentage ?? 0, 0),
    100
  ), j = !!(f ? f.ota_in_progress || s[H] : b.in_progress || w && s[w]), y = (f ? f.brand : b.current_brand || "mitsubishi").toLowerCase(), A = (f ? f.installed_version : b.installed_version) || "v1.0.0", $ = (f ? f.latest_version : b.latest_version) || A, M = f ? `Rev ${f.board_rev}` : b.hw_revision || "Rev 1.0", X = f ? f.active_slot : b.active_partition || "ota_0", K = (f ? f.status_message : b.status_message) || (j ? `Flashing target partition (${B}%)...` : "Idle"), v = f && f.available_brands && f.available_brands.length > 0 ? f.available_brands : b.available_brands && b.available_brands.length > 0 ? b.available_brands : [y], R = f && f.available_versions && f.available_versions.length > 0 ? f.available_versions : b.available_versions && b.available_versions.length > 0 ? b.available_versions : [];
  if (G(() => {
    let k;
    return l().then((Q) => {
      k = Q;
    }), () => {
      k && k();
    };
  }, [l]), G(() => {
    if (!_) return;
    const k = f?.clean_mac || b.node_id || b.clean_mac;
    if (k)
      return g(f?.entry_id || b.entry_id || k), p(k), () => {
        p(null);
      };
  }, [_, f, b.node_id, b.clean_mac, b.entry_id, p, g]), G(() => {
    if (H) {
      if (!n[H] && v.length > 0) {
        const k = v.includes(y) ? y : v[0];
        c(H, k);
      }
      o[H] || d(H, $);
    }
  }, [
    H,
    n,
    o,
    v,
    R,
    y,
    $,
    c,
    d
  ]), !N)
    return /* @__PURE__ */ r("div", { className: "p-4 text-xs text-ha-muted", children: "Connecting to Home Assistant..." });
  if (!f && !C)
    return /* @__PURE__ */ r("div", { className: "p-4 text-xs text-ha-muted", children: "Searching for OpenHVAC controllers..." });
  const Z = n[H] || y, J = o[H] || $, Ke = !!s[H], Ze = i[H], ge = t?.title || f?.name || b.device_name || (f?.mac_suffix ? `OpenHVAC — ${f.mac_suffix}` : "OpenHVAC"), Qe = [
    f?.serial_number || b.serial_number ? `SN: ${f?.serial_number || b.serial_number}` : "Firmware Manager",
    f?.area || b.area ? `Area: ${f?.area || b.area}` : null,
    f?.host || b.ip_address ? f?.host || b.ip_address : null
  ].filter(Boolean), Jr = () => {
    f ? u(f) : w && h(w, Z, J);
  }, { hasUpdate: $e } = yt(A, $), Ye = I.useMemo(() => f || m.find(
    (k) => k.entry_id === b.entry_id || k.clean_mac === b.clean_mac || b.mac_suffix && k.mac_suffix === b.mac_suffix
  ) || {
    entry_id: w || "openhvac",
    node_id: b.node_id || w || "openhvac",
    name: ge,
    area: b.area || null,
    mac: b.mac || "N/A",
    clean_mac: b.clean_mac || "N/A",
    mac_suffix: b.mac_suffix || "",
    serial_number: b.serial_number || "",
    host: b.ip_address || "N/A",
    ota_port: 3232,
    model: b.model || "OPENHVAC",
    board_rev: M,
    brand: y,
    target_brand: Z,
    installed_version: A,
    latest_version: $,
    active_slot: X,
    available_brands: v,
    available_versions: R,
    is_online: z,
    ota_in_progress: j,
    ota_progress: B,
    status_message: K,
    is_verbose_debug: b.is_verbose_debug,
    telemetry_state: b.telemetry_state || (z ? "eco" : "off"),
    presence_state: b.presence_state || (z ? "online" : "offline"),
    last_seen: b.last_seen || null,
    advanced_telemetry: b.advanced_telemetry || {},
    ota_state: "idle",
    action_state: "idle"
  }, [
    f,
    m,
    b,
    w,
    ge,
    M,
    y,
    Z,
    A,
    $,
    X,
    v,
    R,
    z,
    j,
    B,
    K
  ]);
  return /* @__PURE__ */ r(Ce, { padding: "default", className: "space-y-4 select-none overflow-hidden", children: [
    /* @__PURE__ */ r(
      po,
      {
        icon: /* @__PURE__ */ r("div", { className: "h-8 w-8 rounded-lg bg-ha-card-subtle border border-ha-border flex items-center justify-center p-1.5 shrink-0 shadow-inner", children: /* @__PURE__ */ r(Yr, { className: "h-4 w-auto" }) }),
        title: ge,
        subtitle: Qe.join(" • "),
        actions: /* @__PURE__ */ r(P, { children: [
          /* @__PURE__ */ r(mo, { rev: M }),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: () => x(!_),
              className: `p-1.5 rounded-lg border transition ${_ ? "bg-amber-500/20 text-amber-300 border-amber-500/50" : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-border/40 hover:text-ha-text"}`,
              title: "Toggle Live Hardware & Telemetry Inspector",
              children: /* @__PURE__ */ r(he, { className: "h-4 w-4" })
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-1.5", children: [
      b.mac_suffix && /* @__PURE__ */ r("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-ha-card-subtle text-ha-text border border-ha-border", children: [
        "SN: ",
        b.mac_suffix
      ] }),
      /* @__PURE__ */ r(
        ao,
        {
          isOnline: z,
          hasUpdate: $e,
          hasError: Ye?.ota_state === "failed" || Ye?.action_state === "failed"
        }
      ),
      /* @__PURE__ */ r(no, { brand: y }),
      /* @__PURE__ */ r(lo, { slot: X }),
      /* @__PURE__ */ r(oo, { version: A, hasUpdate: $e }),
      $e && b.release_scope && /* @__PURE__ */ r(so, { scope: b.release_scope }),
      $e && b.is_prerelease && /* @__PURE__ */ r(io, {}),
      /* @__PURE__ */ r("span", { className: "text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 font-medium", children: [
        /* @__PURE__ */ r(ct, { className: "h-3 w-3" }),
        " CRC-32 OK"
      ] })
    ] }),
    _ && /* @__PURE__ */ r(
      Qr,
      {
        node: Ye,
        onClose: () => x(!1)
      }
    ),
    /* @__PURE__ */ r(
      Zr,
      {
        id: H,
        currentBrand: y,
        currentVersion: A,
        latestVersion: $,
        availableBrands: v,
        availableBrandDescriptors: f?.available_brand_descriptors || b.available_brand_descriptors,
        availableVersions: R,
        brandAvailableVersions: f?.brand_available_versions || b.brand_available_versions,
        isOnline: z,
        isFlashing: j,
        progress: B,
        statusMessage: K,
        selectedBrand: Z,
        selectedVersion: J,
        isSubmitting: Ke,
        errorMessage: Ze,
        onBrandChange: (k) => c(H, k),
        onVersionChange: (k) => d(H, k),
        onFlash: Jr,
        buttonLabel: "Flash Engine via LAN",
        compact: !0
      }
    )
  ] });
}, To = Sr({
  component: Po,
  styles: Xr,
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
  customElements.get("openhvac-card") || customElements.define("openhvac-card", To);
} catch {
}
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", zo);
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
  qa as HassErrorBoundary,
  To as OpenHVACCard,
  zo as OpenHVACPanel,
  Cr as PortalContext,
  Ua as PortalProvider,
  Wa as adoptStylesheet,
  Ia as createAdoptedStylesheet,
  Sr as createHassElement,
  ja as usePortalContainer
};
