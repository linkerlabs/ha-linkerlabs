var S, rr, re, nt, Pe, ar, Le, or, bt, st, nr, Oe = Symbol.for("pv"), ze = {}, Ve = [], Jr = /^m(i|n|o|s|text|space)$/, je = Array.isArray, Ue = Ve.slice, ae = Object.assign;
function ie(e) {
  e && e.parentNode && e.remove();
}
function ee(e, t, r) {
  var o, n, s, i = {}, l = arguments.length;
  for (s in t) s == "key" ? o = t[s] : s == "ref" && typeof e != "function" ? n = t[s] : i[s] = t[s];
  return l > 2 && (i.children = l > 3 ? Ue.call(arguments, 2) : r), le(e, i, o, n, null);
}
function ea(e, t, r) {
  var o, n, s, i = ae({}, e.props), l = arguments.length;
  for (s in t) s == "key" ? o = t[s] : s == "ref" && typeof e.type != "function" ? n = t[s] : i[s] = t[s];
  return l > 2 && (i.children = l > 3 ? Ue.call(arguments, 2) : r), le(e.type, i, o !== void 0 ? o : e.key, n !== void 0 ? n : e.ref, null);
}
function le(e, t, r, o, n) {
  var s = { type: e, props: t, key: r, ref: o, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: Oe, __v: n || ++rr, __i: -1, __u: 0 };
  return !n && S.vnode && S.vnode(s), s;
}
function ta() {
  return { current: null };
}
function z(e) {
  return e.children;
}
function Q(e, t) {
  this.props = e, this.context = t, this.__g = 0;
}
function oe(e, t) {
  if (t == null) return e.__ && oe(e.__, e.__i + 1);
  for (var r; t < e.__k.length; t++) if ((r = e.__k[t]) && r.__e) return r.__e;
  return typeof e.type != "function" || e.props.__P ? null : oe(e);
}
function ra(e) {
  var t, r = e.__v, o = r.__e, n = [], s = [], i = e.__P;
  i && ((t = ae({ constructor: Oe }, r)).__v = r.__v + 1, S.vnode && S.vnode(t), gt(i, t, r, e.__n, i.namespaceURI, 32 & r.__u ? [o] : null, n, o || oe(r), 32 & r.__u, s), t.__v = r.__v, t.__.__k[t.__i] = t, mr(n, t, s), r.__ = r.__e = null, t.__e != o && sr(t));
}
function sr(e) {
  if ((e = e.__) && e.__c && !e.props.__P) return e.__e = null, e.__k.some(function(t) {
    return t && (e.__e = t.__e);
  }), sr(e);
}
function it(e) {
  (8 & e.__g || (e.__g |= 8, re.push(e), Pe++)) && nt == S.debounceRendering || ((nt = S.debounceRendering) || queueMicrotask)(ir);
}
function ir() {
  try {
    for (var e, t = 1; re.length; ) re.length > t && re.sort(ar), e = re.shift(), t = re.length, 8 & e.__g && ra(e);
  } finally {
    (Pe = re.length) && (nt || queueMicrotask)(ir);
  }
}
function lr(e, t, r, o, n, s, i, l, c, d, p) {
  var u, h, m, b, g, _, C = o.__k || Ve, f = t.length;
  for (c = aa(r, t, C, c, f), u = 0; u < f; u++) (m = r.__k[u]) != null && (h = ~m.__i && C[m.__i] || ze, m.__i = u, _ = gt(e, m, h, n, s, i, l, c, d, p), b = m.__e, (h.ref != m.ref || 8 & h.__u) && (h.ref && _t(h.ref, null, m, h), m.ref && p.push(m.ref, m.__c || b, m)), g = g || b, 4 & m.__u ? (c = cr(m, c, e, !h.__v), h.__e && (h.__e = null)) : typeof m.type == "function" && _ !== void 0 ? c = _ : b && (c = b.nextSibling), m.__u &= -21);
  return r.__e = g, c;
}
function aa(e, t, r, o, n) {
  var s, i, l, c, d, p, u, h, m, b = r.length, g = b, _ = 0, C = 0, f = e.__k = Array(n);
  for (s = 0; s < n; s++) (i = t[s]) != null && typeof i != "boolean" && typeof i != "function" ? (typeof i != "object" || i.constructor === String ? i = f[s] = le(null, i) : je(i) ? i = f[s] = le(z, { children: i }) : i.constructor === Oe && i.__b ? i = f[s] = le(i.type, i.props, i.key, i.ref, i.__v) : f[s] = i, c = s + _, i.__ = e, i.__b = e.__b + 1, l = null, ~(d = i.__i = oa(i, r, c, g)) && (g--, (l = r[d]) && (l.__u |= 2)), l && l.__v ? (i.__u |= 16, d == c - 1 ? _-- : d == c + 1 ? _++ : d != c && (d > c ? _-- : _++, C = 1)) : (~d || (n > b ? _-- : n < b && _++), typeof i.type != "function" && (i.__u |= 4))) : f[s] = null;
  if (C) {
    for (p = [], u = [], s = 0; s < n; s++) if ((i = f[s]) && 16 & i.__u) {
      for (_ = 0, h = p.length; _ < h; ) p[m = _ + h >> 1] < i.__i ? _ = m + 1 : h = m;
      p[_] = i.__i, u[s] = _ + 1;
    }
    for (_ = p.length; s--; ) u[s] && (u[s] == _ ? _-- : f[s].__u |= 4);
  }
  if (g) for (s = 0; s < b; s++) !(l = r[s]) || 2 & l.__u || (l.__e == o && (o = oe(l)), xt(l, l));
  return o;
}
function cr(e, t, r, o) {
  var n, s, i, l;
  if (typeof e.type == "function") {
    if (e.props.__P) return t;
    if (n = e.__k) for (s = 0; s < n.length; s++) n[s] && (n[s].__ = e, t = cr(n[s], t, r, !1));
    return t;
  }
  for (t && !t.parentNode && (t = oe(e)) && !t.parentNode && (t = null), i = e.__e, l = t; l && l.nodeType == 8; ) l = l.nextSibling;
  for (i != l && (!o && r.moveBefore && i.parentNode ? r.moveBefore(i, t) : r.insertBefore(i, t || null)), t = i; (t = t && t.nextSibling) && t.nodeType == 8 && !t.data.startsWith("$s"); ) ;
  return t;
}
function ce(e, t) {
  return t = t || [], e != null && typeof e != "boolean" && (je(e) ? e.some(function(r) {
    ce(r, t);
  }) : t.push(e)), t;
}
function oa(e, t, r, o) {
  var n, s = e.key, i = e.type, l = t[r], c = l && !(2 & l.__u);
  if (l === null && s == null || c && s == l.key && i == l.type) return r;
  if (o > (c ? 1 : 0)) {
    for (n = r - 1; n >= 0; n--) if ((l = t[n]) && !(2 & l.__u) && s == l.key && i == l.type) return n;
    for (n = r + 1; n < t.length; n++) if ((l = t[n]) && !(2 & l.__u) && s == l.key && i == l.type) return n;
  }
  return -1;
}
function Vt(e, t, r) {
  r == null && (r = ""), t[0] == "-" ? e.setProperty(t, r) : e[t] = r;
}
function $e(e, t, r, o, n) {
  var s, i;
  if (t == "style") if (typeof r == "string") e.style.cssText = r;
  else {
    if (typeof o == "string" && (e.style.cssText = o = ""), o) for (t in o) r && t in r || Vt(e.style, t);
    if (r) for (t in r) o && r[t] == o[t] || Vt(e.style, t, r[t]);
  }
  else if (t[0] == "o" && t[1] == "n") typeof r != "function" && (r = null), typeof o != "function" && (o = null), (e.__e || (e.__e = {}))[t] = r, r && o || (i = st[t] || (st[t] = na(t)), (e.__a || (e.__a = {}))[t] = bt, s = t != (t = t.replace(or, "$1")), (t = t.slice(2))[0] < "a" && (t = t.toLowerCase()), r ? e.addEventListener(t, i, s) : e.removeEventListener(t, i, s));
  else {
    if (n == "http://www.w3.org/2000/svg") t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
    else if (t != "width" && t != "height" && t != "href" && t != "list" && t != "form" && t != "tabIndex" && t != "download" && t != "rowSpan" && t != "colSpan" && t != "role" && t != "popover" && t in e) try {
      return void (e[t] = r ?? "");
    } catch {
    }
    if (typeof r == "function") return;
    r == null || r === !1 && t[4] != "-" ? e.removeAttribute(t) : e.setAttribute(t, t == "popover" && r == 1 ? "" : r);
  }
}
function na(e) {
  return function(t) {
    var r = this.__e;
    if (r) {
      if (r = r[e], t[Le] == null) t[Le] = bt++;
      else if (t[Le] < this.__a[e]) return;
      return r(S.event ? S.event(t) : t);
    }
  };
}
function gt(e, t, r, o, n, s, i, l, c, d) {
  var p, u, h, m, b, g, _, C, f, k, x, y, H, P, R, j, w, A, $ = t.type;
  if (t.constructor !== Oe) return null;
  128 & r.__u && (c = 32 & r.__u, p = r.__c.__z) && (t.__u |= c, u = s = [], p.nodeType == 8 ? l = Me(p, s) : s.push(p), l = s[0] || l), (p = S.__b) && p(t);
  e: if (typeof $ == "function") {
    h = i.length;
    try {
      if (C = t.props, f = (p = $.prototype) && p.render, k = (p = $.contextType) && o[p.__c], x = p ? k ? k.props.value : p.__ : o, (m = r.__c) ? (t.__c = m, 2 & m.__g && (m.__g |= 1)) : (f ? t.__c = m = new $(C, x) : (t.__c = m = new Q(C, x), m.constructor = $, m.render = ia), k && k.sub(m), m.state || (m.state = {}), m.__n = o, m.__g |= 8, m.__h = [], m.__k = []), f && (m.__s || (m.__s = m.state), $.getDerivedStateFromProps && (m.__s == m.state && (m.__s = ae({}, m.__s)), ae(m.__s, $.getDerivedStateFromProps(C, m.__s)))), b = m.props, g = m.state, m.__v = t, r.__c) {
        if (C !== b && f && !$.getDerivedStateFromProps && m.componentWillReceiveProps && m.componentWillReceiveProps(C, x), t.__v == r.__v && !(8 & m.__g) || !(4 & m.__g) && m.shouldComponentUpdate && m.shouldComponentUpdate(C, m.__s, x) === !1) {
          t.__v != r.__v && (m.props = C, m.state = m.__s, m.__g &= -9), t.__e = r.__e, t.__k = r.__k, t.__k.some(function(M) {
            M && (M.__ = t);
          }), Ve.push.apply(m.__h, m.__k), m.__k = [], m.__h.length && i.push(m), l = oe(r);
          break e;
        }
        m.componentWillUpdate && m.componentWillUpdate(C, m.__s, x), f && m.componentDidUpdate && m.__h.push(function() {
          m.componentDidUpdate(b, g, _);
        });
      } else f && !$.getDerivedStateFromProps && m.componentWillMount && m.componentWillMount(), f && m.componentDidMount && m.__h.push(m.componentDidMount);
      m.context = x, m.props = C, m.__P = e, m.__g &= -5, y = S.__r, H = f ? 25 : 0;
      do
        m.__g &= -9, y && y(t), p = m.render(m.props, m.state = m.__s, m.context);
      while (8 & m.__g && ++H < 25);
      f && (Ve.push.apply(m.__h, m.__k), m.__k = []), m.state = m.__s, m.getChildContext && (o = ae({}, o, m.getChildContext())), f && r.__c && m.getSnapshotBeforeUpdate && (_ = m.getSnapshotBeforeUpdate(b, g)), P = p && p.type === z && p.key == null ? p.props.children : p, C.__P && (p = l, n = (e = C.__P).namespaceURI, c = s = null, r.props && r.props.__P != e && (r.__k.some(function(M) {
        M && xt(M, M);
      }), r.__k = null), l = r.__k ? oe(r, 0) : null), l = lr(e, je(P) ? P : [P], t, r, o, n, s, i, l, c, d), C.__P && (t.__e = null, l = p), t.__u &= -161, u && u.some(ie), m.__h.length && i.push(m), 1 & m.__g && (m.__g &= -4);
    } catch (M) {
      if (i.length = h, t.__v = null, c || s) if (M && M.then) {
        if (t.__u |= 128 | c, s) {
          for (~(w = s.indexOf(l || void 0)) || (w = s.length); (A = s[w - 1]) && A.nodeType == 8; ) w--;
          for (; w < s.length; w++) if (A = s[w]) if (s[w] = null, R) {
            if (A == j) break;
          } else {
            if (A.nodeType != 8) break;
            A.data.startsWith("$s") && (j = Me(R = A));
          }
        }
        if (!R) {
          for (; l && l.nodeType == 8 && l.nextSibling; ) l = l.nextSibling;
          R = l;
        }
        (p = Me(R = t.__c.__z || (t.__c.__z = R))) ? (t.__e = R, l = p) : t.__e = l, l = l && l.nextSibling;
      } else s && s.some(ie);
      else t.__e = r.__e;
      t.__k || (t.__k = r.__k || []), M && M.then || dr(t), S.__e(M, t, r);
    }
  } else l = t.__e = sa(r.__e, t, r, o, n, s, i, c, d, e);
  return (p = S.diffed) && p(t), l;
}
function Me(e, t) {
  if (e && e.nodeType == 8 && e.data.startsWith("$s")) for (var r = 1; e = e.nextSibling; ) {
    if (e.nodeType == 8) {
      if (e.data.startsWith("$s")) r++;
      else if (e.data.startsWith("/$s") && !--r) return e;
    }
    t && t.push(e);
  }
}
function dr(e) {
  e && (e.__c && (e.__c.__g |= 4), e.__k && e.__k.some(dr));
}
function mr(e, t, r) {
  for (var o = 0; o < r.length; ) _t(r[o++], r[o++], r[o++]);
  S.__c && S.__c(t, e), e.some(function(n) {
    try {
      e = n.__h, n.__h = [], e.some(function(s) {
        s.call(n);
      });
    } catch (s) {
      S.__e(s, n.__v);
    }
  });
}
function sa(e, t, r, o, n, s, i, l, c, d) {
  var p, u, h, m, b, g, _, C, f = r.props || ze, k = t.props, x = t.type;
  if (x == "svg" ? n = "http://www.w3.org/2000/svg" : x == "math" ? n = "http://www.w3.org/1998/Math/MathML" : n || (n = "http://www.w3.org/1999/xhtml"), s) {
    for (p = 0; p < s.length; p++) if ((b = s[p]) && (x ? b.localName == x : b.nodeType == 3)) {
      e = b, s[p] = null;
      break;
    }
  }
  if (!e) {
    if (C = d.ownerDocument || document, !x) return C.createTextNode(k);
    e = C.createElementNS(n, x, k.is ? k : d), l && (S.__m && S.__m(t, s), l = !1), s = null;
  }
  if (x) {
    if (d = x == "template" && e.content || e, s = x == "textarea" && k.defaultValue != null ? null : s && Ue.call(d.childNodes), !l && s) for (f = {}, p = 0; p < e.attributes.length; p++) f[(b = e.attributes[p]).name] = b.value;
    for (p in f) b = f[p], p == "dangerouslySetInnerHTML" ? h = b : p == "children" || p in k || p == "value" && "defaultValue" in k || p == "checked" && "defaultChecked" in k || $e(e, p, null, b, n);
    for (p in k) b = k[p], p == "children" ? m = b : p == "dangerouslySetInnerHTML" ? u = b : p == "value" ? g = b : p == "checked" ? _ = b : l && typeof b != "function" || f[p] === b || $e(e, p, b, f[p], n);
    u ? (l || h && (u.__html == h.__html || u.__html == e.innerHTML) || (e.innerHTML = u.__html), t.__k = []) : (h && (e.textContent = ""), (x == "foreignObject" || n == "http://www.w3.org/1998/Math/MathML" && Jr.test(x)) && (n = "http://www.w3.org/1999/xhtml"), lr(d, je(m) ? m : [m], t, r, o, n, s, i, s ? s[0] : r.__k && oe(r, 0), l, c), s && s.some(ie)), l && x != "textarea" || (p = "value", x == "progress" && g == null ? e.removeAttribute(p) : g == null || g === e[p] && (x != "progress" || g) || $e(e, p, g, f[p], n), p = "checked", _ != null && _ != e[p] && $e(e, p, _, f[p], n));
  } else f === k || l && e.data == k || (e.data = k);
  return e;
}
function _t(e, t, r, o) {
  try {
    typeof e == "function" ? t ? t.__x = e(t) || 1 : o && (o = o.__c || o.__e) && (t = o.__x) && (o.__x = null, typeof t == "function" ? t() : e(null)) : e.current = t;
  } catch (n) {
    S.__e(n, r);
  }
}
function xt(e, t, r) {
  var o, n, s, i;
  if (S.unmount && S.unmount(e), !(o = e.ref) || o.current && o.current != e.__e || _t(o, null, t, e), o = e.__c) {
    if (o.componentWillUnmount) try {
      o.componentWillUnmount();
    } catch (l) {
      S.__e(l, t);
    }
    o.__P = o.__n = null;
  }
  if (o = e.__k) for (i = 0; i < o.length; i++) o[i] && xt(o[i], t, typeof e.type != "function" || r && !e.props.__P);
  !r && (o = e.__c) && (o = o.__z) && (n = Me(o, s = [])) && (o == e.__e && s.some(ie), ie(n), ie(o)), r || ie(e.__e), e.__e = e.__c = e.__ = null;
}
function ia(e, t, r) {
  return this.constructor(e, r);
}
function vt(e, t) {
  var r, o, n, s;
  S.__ && S.__(e, t), t.nodeType == 9 && (t = t.documentElement), o = (r = e && 32 & e.__u) ? null : t.__k, t.__k = le(z, { children: [e] }), n = [], s = [], gt(t, t.__k, o || ze, ze, t.namespaceURI, o ? null : t.firstChild ? Ue.call(t.childNodes) : null, n, o ? o.__e : t.firstChild, r, s), mr(n, t.__k, s), t.__k.props.children = null;
}
function la(e, t) {
  e && typeof e == "object" && (e.__u |= 32), vt(e, t);
}
function qe(e) {
  function t(r) {
    var o, n;
    return this.getChildContext || (o = /* @__PURE__ */ new Set(), (n = {})[t.__c] = this, this.getChildContext = function() {
      return n;
    }, this.shouldComponentUpdate = function(s) {
      this.props.value != s.value && o.forEach(function(i) {
        i.__g |= 4, it(i);
      });
    }, this.sub = function(s) {
      o.add(s);
      var i = s.componentWillUnmount;
      s.componentWillUnmount = function() {
        o.delete(s), i && i.call(s);
      };
    }), r.children;
  }
  return t.__c = "__cC" + nr++, t.__ = e, t.Provider = (t.Consumer = function(r, o) {
    return r.children(o);
  }).contextType = t, t;
}
function ca(e) {
  return e.children;
}
function da(e, t) {
  return le(ca, { __P: t, children: e });
}
S = { __e: function(e, t, r, o) {
  for (var n, s, i; t = t.__; ) if ((n = t.__c) && !(1 & n.__g)) {
    n.__g |= 4;
    try {
      if ((i = (s = n.constructor) && s.getDerivedStateFromError) && n.setState(s.getDerivedStateFromError(e)), n.componentDidCatch && (n.componentDidCatch(e, o || {}), i = 1), i && 8 & n.__g) return void (n.__g |= 2);
    } catch (l) {
      e = l;
    }
  }
  throw Pe = 0, e;
} }, rr = 0, Q.prototype.setState = function(e, t) {
  var r = this.__s;
  r && r != this.state || (r = this.__s = ae({}, this.state)), typeof e == "function" && (e = e(ae({}, r), this.props)), e && (ae(r, e), this.__v && (t && this.__k.push(t), it(this)));
}, Q.prototype.forceUpdate = function(e) {
  this.__v && (this.__g |= 4, e && this.__h.push(e), it(this));
}, Q.prototype.render = z, re = [], Pe = 0, ar = function(e, t) {
  return e.__v.__b - t.__v.__b;
}, Le = Symbol(), or = /(PointerCapture)$|Capture$/i, bt = 0, st = {}, nr = 0;
var ma = Symbol.for("pv"), pa = 0;
function a(e, t, r, o, n, s) {
  t || (t = {});
  var i, l, c = t;
  if ("ref" in c && typeof e != "function") for (l in c = {}, t) l == "ref" ? i = t[l] : c[l] = t[l];
  var d = { type: e, props: c, key: r, ref: i, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: ma, __v: --pa, __i: -1, __u: 0 };
  return S.vnode && S.vnode(d), d;
}
var ne, B, rt, Ht, lt = Object.is, ue = 0, pr = [], ct = [], E = S, Tt = E.__b, Rt = E.__r, Et = E.diffed, Bt = E.__c, Dt = E.unmount, Ot = E.__;
function fe(e, t) {
  E.__h && E.__h(B, e, ue || t), ue = 0;
  var r = B.__H || (B.__H = { __: [], __h: [] });
  return e >= r.__.length && r.__.push({}), r.__[e];
}
function U(e) {
  return ue = 1, yt(br, e);
}
function yt(e, t, r) {
  var o = fe(ne++, 2);
  if (o.t = e, !o.__c && (o.__ = [r ? r(t) : br(void 0, t), function(s) {
    var i = (o.__N || o.__)[0], l = o.t(i, s);
    lt(i, l) || (o.__N = [l, o.__[1]], o.__c.setState({}));
  }], o.__c = B, !B.__f)) {
    B.__f = !0;
    var n = B.shouldComponentUpdate;
    B.shouldComponentUpdate = function(s, i, l) {
      var c = this.__H;
      if (!c) return !0;
      var d = !1, p = this.props != s;
      if (c.__.some(function(h) {
        h.__N && (d = !0, lt(h.__[0], h.__N[0]) || (p = !0));
      }), n) {
        var u = n.call(this, s, i, l);
        return d ? u || p : u;
      }
      return !d || p;
    };
  }
  return o.__;
}
function G(e, t) {
  var r = fe(ne++, 3);
  !E.__s && kt(r.__H, t) && (r.__P = !0, r.__ = e, r.u = t, B.__H.__h.push(r));
}
function ve(e, t) {
  var r = fe(ne++, 4);
  !E.__s && kt(r.__H, t) && (r.__P = !1, r.__ = e, r.u = t, B.__h.push(r));
}
function be(e) {
  return ue = 5, me(function() {
    return { current: e };
  }, []);
}
function ur(e, t, r) {
  ue = 6, ve(function() {
    if (typeof e == "function") {
      var o = e(t());
      return function() {
        e(null), typeof o == "function" && o();
      };
    }
    if (e) return e.current = t(), function() {
      return e.current = null;
    };
  }, r == null ? r : r.concat(e));
}
function me(e, t) {
  var r = fe(ne++, 7);
  return kt(r.__H, t) && (r.__ = e(), r.__H = t), r.__;
}
function wt(e, t) {
  return ue = 8, me(function() {
    return e;
  }, t);
}
function te(e) {
  var t = B.context[e.__c], r = fe(ne++, 9);
  return r.c = e, t ? (r.__ == null && (r.__ = !0, t.sub(B)), t.props.value) : e.__;
}
function hr(e, t) {
  E.useDebugValue && E.useDebugValue(t ? t(e) : e);
}
function fr() {
  var e = fe(ne++, 11);
  if (!e.__) {
    for (var t = B.__v; !t.__m && t.__; ) t = t.__;
    var r = t.__m || (t.__m = [0, 0]);
    e.__ = "P" + r[0] + "-" + r[1]++;
  }
  return e.__;
}
function ua() {
  var e;
  do {
    for (; e = ct.shift(); ) try {
      xe(e);
    } catch (r) {
      E.__e(r, { __: (e = e.__P) && e.__v });
    }
    for (; e = pr.shift(); ) {
      var t = e.__H;
      if (e.__P && t) try {
        t.__h.some(xe), t.__h.some(dt), t.__h = [];
      } catch (r) {
        t.__h = [], E.__e(r, e.__v);
      }
    }
  } while (ct.length);
}
E.__b = function(e) {
  B = null, Tt && Tt(e);
}, E.__ = function(e, t) {
  e && t.__k && t.__k.__m && (e.__m = t.__k.__m), Ot && Ot(e, t);
}, E.__r = function(e) {
  Rt && Rt(e), ne = 0;
  var t = (B = e.__c).__H;
  t && (rt == B ? B.__h = [] : (t.__h.some(xe), t.__h.some(dt), ne = 0), t.__h = [], t.__.some(function(r) {
    r.__N && (r.__ = r.__N), r.u = r.__N = void 0;
  })), rt = B;
}, E.diffed = function(e) {
  Et && Et(e);
  var t = e.__c;
  t && t.__H && (t.__H.__h.length && Ut(pr.push(t)), t.__H.__.some(function(r) {
    r.u && (r.__H = r.u);
  })), rt = B = null;
}, E.__c = function(e, t) {
  t.some(function(r) {
    try {
      r.__h.some(xe), r.__h = r.__h.filter(function(o) {
        return !o.__ || dt(o);
      });
    } catch (o) {
      r.__h = [function() {
        throw o;
      }];
    }
  }), Bt && Bt(e, t);
}, E.unmount = function(e) {
  Dt && Dt(e);
  var t, r, o = e.__c;
  o && o.__H && (o.__H.__.some(function(n) {
    try {
      if (n.__P && n.__c) {
        if (r === void 0) {
          for (r = e.__; r && (!r.__c || !r.__c.__P); ) r = r.__;
          r = r && r.__c;
        }
        n.__P = r, Ut(ct.push(n));
      } else xe(n);
    } catch (s) {
      t = s;
    }
  }), o.__H = void 0, t && E.__e(t, o.__v));
};
var jt = typeof requestAnimationFrame == "function";
function ha(e) {
  var t, r = function() {
    clearTimeout(o), jt && cancelAnimationFrame(t), setTimeout(e);
  }, o = setTimeout(r, 35);
  jt && (t = requestAnimationFrame(r));
}
function Ut(e) {
  e != 1 && Ht == E.requestAnimationFrame || ((Ht = E.requestAnimationFrame) || ha)(ua);
}
function xe(e) {
  var t = B, r = e.__c;
  typeof r == "function" && (e.__c = void 0, r()), B = t;
}
function dt(e) {
  var t = B;
  e.__c = e.__(), B = t;
}
function kt(e, t) {
  return !e || e.length != t.length || t.some(function(r, o) {
    return !lt(r, e[o]);
  });
}
function br(e, t) {
  return typeof t == "function" ? t(e) : t;
}
var qt = function(e, t, r) {
  return e == null ? null : ce(ce(e).map(t.bind(r)));
}, fa = { map: qt, forEach: qt, count: function(e) {
  return e ? ce(e).length : 0;
}, only: function(e) {
  var t = ce(e);
  if (t.length != 1) throw "Children.only";
  return t[0];
}, toArray: ce }, He = Object.assign;
function mt(e, t) {
  for (var r in e) if (r != "__source" && e[r] !== t[r]) return !0;
  for (var o in t) if (o != "__source" && !(o in e)) return !0;
  return !1;
}
var ba = /^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;
function ga() {
  function e(t, r) {
    this.props = t, this.context = r;
  }
  return (e.prototype = new Q()).isPureReactComponent = !0, e.prototype.shouldComponentUpdate = function(t, r) {
    return mt(this.props, t) || mt(this.state, r);
  }, e;
}
var _a = /* @__PURE__ */ ga(), xa = Symbol.for("react.forward_ref");
function I(e) {
  function t(r) {
    var o = He({}, r);
    return delete o.ref, e(o, r.ref || null);
  }
  return t.$$typeof = xa, t.render = e, t.prototype.isReactComponent = !0, t.displayName = "ForwardRef(" + (e.displayName || e.name) + ")", t;
}
function gr(e) {
  e();
}
function _r(e) {
  return e;
}
function xr() {
  return [!1, gr];
}
var vr = ve;
function va(e) {
  var t = be(e);
  return t.current = e, function() {
    return t.current.apply(void 0, arguments);
  };
}
function ya(e, t) {
  function r(n) {
    var s = this.props.ref;
    return s != n.ref && s && (typeof s == "function" ? s(null) : s.current = null), t ? !t(this.props, n) || s != n.ref : mt(this.props, n);
  }
  function o(n) {
    return this.shouldComponentUpdate = r, ee(e, n);
  }
  return o.displayName = "Memo(" + (e.displayName || e.name) + ")", o.prototype.isReactComponent = !0, o.type = e, o;
}
function yr(e, t) {
  var r = da(e, t);
  return r.containerInfo = t, r;
}
var pe, Fe, It, wr = Symbol.for("react.element"), wa = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, ka = /[A-Z0-9]/g, Na = typeof document < "u", kr = /* @__PURE__ */ Cr(function(e, t, r) {
  var o = S.__s || Fe ? (r || t)() : t(), n = U({ t: { __: o, u: t } }), s = n[0].t, i = n[1];
  return ve(function() {
    s.__ = o, s.u = t, at(s) && i({ t: s });
  }, [e, o, t]), G(function() {
    return at(s) && i({ t: s }), e(function() {
      at(s) && i({ t: s });
    });
  }, [e]), o;
});
function at(e) {
  try {
    return !Object.is(e.__, e.u());
  } catch {
    return !0;
  }
}
var Ca = function(e) {
  return /fil|che|rad/.test(e);
};
function Nr(e, t, r) {
  return t.__k == null && (t.textContent = ""), vt(e, t), typeof r == "function" && r(), e ? e.__c : null;
}
function Sa(e, t, r) {
  return la(e, t), typeof r == "function" && r(), e ? e.__c : null;
}
Q.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
  Object.defineProperty(Q.prototype, e, { configurable: !0, get: function() {
    return this["UNSAFE_" + e];
  }, set: function(t) {
    Object.defineProperty(this, e, { configurable: !0, writable: !0, value: t });
  } });
});
var Wt = S.event;
S.event = function(e) {
  return Wt && (e = Wt(e)), e.persist = function() {
  }, e.isPropagationStopped = function() {
    return this.cancelBubble;
  }, e.isDefaultPrevented = function() {
    return this.defaultPrevented;
  }, e.nativeEvent = e;
};
var $a = { configurable: !0, get: function() {
  return this.class;
} }, Gt = S.vnode;
function Cr(e) {
  if (!It) {
    It = !0;
    var t = S.__r;
    S.__r = function(o) {
      t && t(o), 32 & o.__u && (Fe = o), pe = o.__c;
    };
    var r = S.diffed;
    S.diffed = function(o) {
      r && r(o), pe = null, Fe == o && (Fe = null);
    };
  }
  return e;
}
S.vnode = function(e) {
  if (typeof e.type == "string") (function(o) {
    var n = o.props, s = o.type, i = {}, l = s.indexOf("-") == -1;
    for (var c in n) {
      var d = n[c];
      if (!(c == "value" && "defaultValue" in n && d == null || Na && c == "children" && s == "noscript" || c == "class" || c == "className")) {
        if (c == "style" && d && d.constructor == Object) {
          var p = void 0;
          for (var u in d) typeof d[u] != "number" || ba.test(u) || (p || (p = d = He({}, d)), d[u] += "px");
        } else if (c == "defaultValue" && "value" in n && n.value == null) c = "value";
        else if (c == "download" && d === !0) d = "";
        else if (c == "translate" && d === "no") d = !1;
        else if (c[0] == "o" && c[1] == "n") {
          var h = c.toLowerCase();
          h == "ondoubleclick" ? c = "ondblclick" : h != "onchange" || s != "input" && s != "textarea" || Ca(n.type) ? h == "onfocus" ? c = "onfocusin" : h == "onblur" && (c = "onfocusout") : h = c = "oninput", h == "oninput" && i[c = h] && (c = "oninputCapture");
        } else l && wa.test(c) ? c = c.replace(ka, "-$&").toLowerCase() : d === null && (d = void 0);
        i[c] = d;
      }
    }
    if (s == "select") {
      var m = i.defaultValue != null ? i.defaultValue : i.multiple && Array.isArray(i.value) ? i.value : null;
      m != null && (i.value = ce(n.children).forEach(function(b) {
        b.props.selected = i.multiple ? m.indexOf(b.props.value) != -1 : m == b.props.value;
      }));
    }
    n.class && !n.className ? (i.class = n.class, Object.defineProperty(i, "className", $a)) : n.className && (i.class = i.className = n.className), o.props = i;
  })(e);
  else if (typeof e.type == "function" && ("ref" in e.props && "prototype" in e.type && e.type.prototype.render && (e.ref = e.props.ref, delete e.props.ref), e.type.defaultProps)) {
    var t = He({}, e.props);
    for (var r in e.type.defaultProps) t[r] === void 0 && (t[r] = e.type.defaultProps[r]);
    e.props = t;
  }
  e.ref && !("ref" in e.props) && Object.defineProperty(e.props, "ref", { value: e.ref, configurable: !0, writable: !0 }), e.$$typeof = wr, Gt && Gt(e);
};
var Sr = /* @__PURE__ */ Cr(function(e) {
  if (e.then) {
    if (e.status == "fulfilled") return e.value;
    throw e.status == "rejected" ? e.reason : (e.status || (e.status = "pending", e.then(function(o) {
      e.status = "fulfilled", e.value = o;
    }, function(o) {
      e.status = "rejected", e.reason = o;
    })), e);
  }
  var t = e.__c, r = pe.__n[t];
  return r ? (pe[t] || (pe[t] = !0, r.sub(pe)), r.props.value) : e.__;
}), Aa = { ReactCurrentDispatcher: { current: { readContext: Sr, useCallback: wt, useContext: te, useDebugValue: hr, useDeferredValue: _r, useEffect: G, useId: fr, useImperativeHandle: ur, useInsertionEffect: vr, useLayoutEffect: ve, useMemo: me, useReducer: yt, useRef: be, useState: U, useSyncExternalStore: kr, useTransition: xr } } }, La = Symbol.for("pv");
function $r(e, t, r) {
  if (e) {
    var o = e.__c && e.__c.__H;
    o && (o.__.forEach(function(n) {
      n.__P != null && (typeof n.__c == "function" && n.__c(), n.__c = n.__H = void 0);
    }), o.__h = e.__c.__h = []), typeof e.type == "string" && (e.__u |= 8), (e = He({ constructor: La }, e)).__c != null && (e.__c.__P == r && (e.__c.__P = t), e.__c.__g |= 4, e.__c = e.ref = null), e.__k = e.__k && e.__k.map(function(n) {
      return $r(n, t, r);
    });
  }
  return e;
}
function Ar(e, t, r) {
  return e && r && (e.__v = null, e.__k = e.__k && e.__k.map(function(o) {
    return Ar(o, t, r);
  }), e.__c && e.__c.__P == t && (e.__e && r.appendChild(e.__e), e.__c.__g |= 4, e.__c.__P = r)), e;
}
function Ma() {
  function e() {
    this.__u = 0, this.i = null, this.__b = null;
  }
  return (function() {
    var t = S.__e;
    S.__e = function(o, n, s, i) {
      if (o && o.then) {
        for (var l, c = n; c = c.__; ) if ((l = c.__c) && l.__c) return s && !s.__c && (n.__c.__H = void 0), l.__c(o, n);
      }
      t(o, n, s, i);
    };
    var r = S.unmount;
    S.unmount = function(o) {
      var n = o.__c;
      n && n.__R && n.__R(), r && r(o);
    };
  })(), (e.prototype = new Q()).__c = function(t, r) {
    var o = this, n = r.__c;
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
          o.__v.__k[0] = Ar(d, d.__c.__P, d.__c.__O);
        }
        var p;
        for (o.setState({ __a: o.__b = null }); p = o.i.pop(); ) p.__P = l, p.forceUpdate();
      }
    };
    this.__u++ || 32 & r.__u || this.setState({ __a: this.__b = this.__v.__k[0] }), t.then(i, i);
  }, e.prototype.componentWillUnmount = function() {
    this.i = [], this.state.__a && (this.__v.__k[0] = this.state.__a);
  }, e.prototype.render = function(t, r) {
    if (this.__b) {
      if (this.__v.__k) {
        var o = document.createElement("div"), n = this.__v.__k[0].__c;
        this.__v.__k[0] = $r(this.__b, o, n.__O = n.__P);
      }
      this.__b = null;
    }
    return [ee(z, null, r.__a ? null : t.children), r.__a && ee(z, null, t.fallback)];
  }, e;
}
var Fa = /* @__PURE__ */ Ma();
function Pa(e) {
  var t, r, o, n = null;
  function s(i) {
    if (t || (t = e()).then(function(l) {
      l && (n = l.default || l), o = !0;
    }, function(l) {
      r = l, o = !0;
    }), r) throw r;
    if (!o) throw t;
    return n ? ee(n, i) : null;
  }
  return s.displayName = "Lazy", s;
}
function za(e) {
  return ee.bind(null, e);
}
function Te(e) {
  return !!e && e.$$typeof === wr;
}
function Va(e) {
  return Te(e) && e.type == z;
}
function Ha(e) {
  return !!e && typeof e.displayName == "string" && e.displayName.indexOf("Memo(") == 0;
}
function Ta(e) {
  return Te(e) ? ea.apply(null, arguments) : e;
}
function Lr(e) {
  return !!e.__k && (vt(null, e), !0);
}
function Ra(e) {
  return e && (e.__v && e.__v.__e || e.nodeType == 1 && e) || null;
}
var Ea = function(e, t) {
  var r, o = S.debounceRendering;
  S.debounceRendering = function(s) {
    r = s;
  };
  try {
    var n = e(t);
    return r && r(), n;
  } finally {
    S.debounceRendering = o;
  }
};
function Ba(e, t) {
  return e(t);
}
var q = { useState: U, useId: fr, useReducer: yt, useEffect: G, useLayoutEffect: ve, useInsertionEffect: vr, useTransition: xr, useDeferredValue: _r, useSyncExternalStore: kr, useEffectEvent: va, startTransition: gr, useRef: be, useImperativeHandle: ur, useMemo: me, useCallback: wt, useContext: te, use: Sr, useDebugValue: hr, version: "19.0.0", Children: fa, render: Nr, hydrate: Sa, unmountComponentAtNode: Lr, createPortal: yr, createElement: ee, createContext: qe, createFactory: za, cloneElement: Ta, createRef: ta, Fragment: z, isValidElement: Te, isElement: Te, isFragment: Va, isMemo: Ha, findDOMNode: Ra, Component: Q, PureComponent: _a, memo: ya, forwardRef: I, flushSync: Ea, unstable_batchedUpdates: Ba, StrictMode: z, Suspense: Fa, lazy: Pa, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: Aa };
function Da(e) {
  return {
    // eslint-disable-next-line
    render: function(t) {
      Nr(t, e);
    },
    // eslint-disable-next-line
    unmount: function() {
      Lr(e);
    }
  };
}
const Mr = qe(null);
function Oa() {
  return te(Mr) ?? void 0;
}
const ja = ({ container: e, children: t }) => /* @__PURE__ */ a(Mr.Provider, { value: e, children: t });
class Ua extends Q {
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
function qa(e) {
  const t = new CSSStyleSheet();
  try {
    t.replaceSync(e);
  } catch (r) {
    console.warn("[HassBridge] Failed to construct CSSStyleSheet synchronously:", r);
  }
  return t;
}
function Ia(e, t, r) {
  if ("adoptedStyleSheets" in e && Array.isArray(e.adoptedStyleSheets))
    e.adoptedStyleSheets = [...e.adoptedStyleSheets, t];
  else {
    const o = document.createElement("style");
    o.textContent = r, e.appendChild(o);
  }
}
function Fr(e) {
  const { component: t, styles: r, onHassChange: o, cardSize: n = 4, getStubConfig: s } = e, i = qa(r);
  class l extends HTMLElement {
    constructor() {
      super(), this._shadowRoot = this.attachShadow({ mode: "open" }), Ia(this._shadowRoot, i, r), this._appContainer = document.createElement("div"), this._appContainer.className = "ha-react-app-root w-full min-h-full dark", this._portalContainer = document.createElement("div"), this._portalContainer.className = "ha-react-portal-root dark", this._shadowRoot.appendChild(this._appContainer), this._shadowRoot.appendChild(this._portalContainer);
    }
    // --- Home Assistant Card Lifecycle ---
    setConfig(d) {
      this._config = d, this._render();
    }
    getCardSize() {
      return typeof n == "function" && this._config ? n(this._config) : typeof n == "number" ? n : 4;
    }
    static getStubConfig(d, p) {
      return s ? s(d, p) : {};
    }
    // --- Home Assistant Panel & Card State Sync ---
    set hass(d) {
      this._hass = d, this._syncTheme(), o && o(d), this._render();
    }
    set narrow(d) {
      this._narrow = d, this._render();
    }
    set panel(d) {
      this._panel = d, this._render();
    }
    // --- Web Component Mount / Unmount ---
    connectedCallback() {
      this._root || (this._root = Da(this._appContainer)), this._syncTheme(), this._render();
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
      }, p = t.displayName || t.name || "OpenHVAC";
      this._root.render(
        /* @__PURE__ */ a(Ua, { name: p, children: /* @__PURE__ */ a(ja, { container: this._portalContainer, children: /* @__PURE__ */ a(t, { ...d }) }) })
      );
    }
  }
  return l;
}
const Kt = (e) => {
  let t;
  const r = /* @__PURE__ */ new Set(), o = (d, p) => {
    const u = typeof d == "function" ? d(t) : d;
    if (!Object.is(u, t)) {
      const h = t;
      t = p ?? (typeof u != "object" || u === null) ? u : Object.assign({}, t, u), r.forEach((m) => m(t, h));
    }
  }, n = () => t, l = { setState: o, getState: n, getInitialState: () => c, subscribe: (d) => (r.add(d), () => r.delete(d)) }, c = t = e(o, n, l);
  return l;
}, Wa = ((e) => e ? Kt(e) : Kt), Ga = (e) => e;
function Ka(e, t = Ga) {
  const r = q.useSyncExternalStore(
    e.subscribe,
    q.useCallback(() => t(e.getState()), [e, t]),
    () => t(e.getInitialState())
  );
  return q.useDebugValue(r), r;
}
const Zt = (e) => {
  const t = Wa(e), r = (o) => Ka(t, o);
  return Object.assign(r, t), r;
}, Za = ((e) => e ? Zt(e) : Zt);
async function W(e, t) {
  if (!e?.connection) return null;
  try {
    return await e.connection.sendMessagePromise(t);
  } catch (r) {
    return r?.code === "unknown_command" ? console.debug(`WebSocket RPC endpoint [${t.type}] not registered on backend.`) : console.error(`WebSocket RPC failed [${t.type}]:`, r), null;
  }
}
const ot = /* @__PURE__ */ new Map(), Ya = (e, t) => ({
  fleetNodes: [],
  unmanagedCandidates: [],
  fleetSummary: null,
  isLoading: !0,
  isRefreshing: !1,
  telemetryTimestamps: {},
  isFetchingTelemetry: {},
  isTogglingVerboseDebug: {},
  subscribeFleet: async () => {
    const { hass: r, fetchFleet: o } = t();
    if (!r?.connection) return () => {
    };
    e({ isLoading: !0 });
    try {
      return await r.connection.subscribeMessage(
        (s) => {
          if (!(!s || !s.event))
            switch (s.event) {
              case "snapshot": {
                const i = s.data, l = i?.managed_nodes || s.managed_nodes || [], c = i?.unmanaged_candidates || s.unmanaged_candidates || [], d = i?.summary || null;
                e((p) => {
                  const u = { ...p.selectedBrands }, h = { ...p.selectedVersions };
                  for (const m of l)
                    u[m.node_id] || (u[m.node_id] = m.brand), h[m.node_id] || (h[m.node_id] = m.latest_version || m.installed_version);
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
                const { node_id: i, in_progress: l, progress: c, status: d, state: p } = s.data;
                e((u) => ({
                  fleetNodes: u.fleetNodes.map(
                    (h) => h.node_id === i ? {
                      ...h,
                      ota_in_progress: l,
                      ota_state: p || h.ota_state,
                      ota_progress: c,
                      status_message: d
                    } : h
                  )
                }));
                break;
              }
              case "action_progress": {
                const { node_id: i, in_progress: l, progress: c, status: d, state: p } = s.data;
                e((u) => ({
                  fleetNodes: u.fleetNodes.map(
                    (h) => h.node_id === i ? {
                      ...h,
                      action_in_progress: l,
                      action_state: p || h.action_state,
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
    } catch (n) {
      return n?.code === "unknown_command" ? (console.debug("LinkerLabs fleet subscription endpoint not registered; backend integration not yet active."), e({ isLoading: !1 }), () => {
      }) : (console.warn("WebSocket subscription fallback to polling:", n), await o(), () => {
      });
    }
  },
  fetchFleet: async (r = !1) => {
    const { hass: o } = t();
    if (!o) return;
    r || e({ isLoading: !0 });
    const n = await W(o, {
      type: "linkerlabs/fleet/get_devices"
    });
    if (n) {
      const s = n.managed_nodes || [], i = n.unmanaged_candidates || [], l = n.summary || null;
      e((c) => {
        const d = { ...c.selectedBrands }, p = { ...c.selectedVersions };
        for (const u of s)
          d[u.node_id] || (d[u.node_id] = u.brand), p[u.node_id] || (p[u.node_id] = u.latest_version || u.installed_version);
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
    const { hass: r, fetchFleet: o } = t();
    if (r) {
      e({ isRefreshing: !0 });
      try {
        await W(r, { type: "linkerlabs/fleet/refresh" }), await W(r, { type: "linkerlabs/fleet/probe_node" }), await o(!0);
      } catch (n) {
        console.error("Fleet refresh failed:", n);
      } finally {
        e({ isRefreshing: !1 });
      }
    }
  },
  probeNode: async (r) => {
    const { hass: o, fetchFleet: n } = t();
    if (!o) return;
    const s = {
      type: "linkerlabs/fleet/probe_node"
    };
    r && (s.entry_id = r), await W(o, s), await n(!0);
  },
  restartNode: async (r) => {
    const { hass: o } = t();
    return o ? (await W(o, {
      type: "linkerlabs/fleet/restart_node",
      entry_id: r
    }))?.success ?? !1 : !1;
  },
  adoptCandidate: async (r) => {
    const { hass: o, unmanagedCandidates: n, fetchFleet: s } = t(), i = n.find(
      (c) => c.entry_id === r || c.mac === r
    );
    if (!i || !o) return !1;
    const l = await W(o, {
      type: "linkerlabs/fleet/adopt_device",
      entry_id: i.entry_id,
      mac: i.mac,
      host: i.host
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  requestDiagnostics: async (r, o) => {
    const { minIntervalMs: n = 0, timeout: s = 4 } = o || {}, i = t(), l = i.telemetryTimestamps[r] || 0;
    if (n > 0 && Date.now() - l < n) {
      const p = i.fleetNodes.find(
        (u) => u.entry_id === r || u.node_id === r
      );
      if (p?.advanced_telemetry && Object.keys(p.advanced_telemetry).length > 0)
        return p.advanced_telemetry;
    }
    const c = ot.get(r);
    if (c)
      return c;
    e((p) => ({
      isFetchingTelemetry: { ...p.isFetchingTelemetry, [r]: !0 }
    }));
    const d = (async () => {
      try {
        const { hass: p } = t(), u = new Promise((b, g) => {
          setTimeout(() => g(new Error("Telemetry request timeout")), (s + 2) * 1e3);
        }), h = W(p, {
          type: "linkerlabs/node/request_diagnostics",
          entry_id: r,
          timeout: s
        }), m = await Promise.race([h, u]);
        if (m?.diagnostics) {
          const b = Date.now();
          return e((g) => ({
            telemetryTimestamps: { ...g.telemetryTimestamps, [r]: b },
            fleetNodes: g.fleetNodes.map(
              (_) => _.entry_id === r || _.node_id === r ? { ..._, advanced_telemetry: m.diagnostics } : _
            )
          })), m.diagnostics;
        }
        return null;
      } catch {
        return null;
      } finally {
        ot.delete(r), e((p) => ({
          isFetchingTelemetry: { ...p.isFetchingTelemetry, [r]: !1 }
        }));
      }
    })();
    return ot.set(r, d), d;
  },
  setVerboseDebug: async (r, o) => {
    const { hass: n } = t();
    e((s) => ({
      isTogglingVerboseDebug: { ...s.isTogglingVerboseDebug, [r]: !0 },
      fleetNodes: s.fleetNodes.map(
        (i) => i.entry_id === r || i.node_id === r ? { ...i, is_verbose_debug: o } : i
      )
    }));
    try {
      const s = await W(n, {
        type: "linkerlabs/node/set_verbose_debug",
        entry_id: r,
        enabled: o
      });
      return s && s.success !== void 0 ? (e((i) => ({
        fleetNodes: i.fleetNodes.map(
          (l) => l.entry_id === r || l.node_id === r ? { ...l, is_verbose_debug: s.is_verbose_debug } : l
        )
      })), s.success) : !1;
    } finally {
      e((s) => ({
        isTogglingVerboseDebug: { ...s.isTogglingVerboseDebug, [r]: !1 }
      }));
    }
  },
  focusNode: async (r) => {
    const { hass: o } = t();
    if (o)
      try {
        await W(o, {
          type: "linkerlabs/fleet/focus_node",
          node_id: r
        });
      } catch {
      }
  },
  saveNodeMetadata: async (r, o) => {
    const { hass: n } = t();
    return (await W(n, {
      type: "linkerlabs/node/save_metadata",
      entry_id: r,
      ...o
    }))?.success ? (e((i) => ({
      fleetNodes: i.fleetNodes.map(
        (l) => l.entry_id === r || l.node_id === r ? { ...l, ...o } : l
      )
    })), !0) : !1;
  }
}), Qa = (e, t) => ({
  selectedBrands: {},
  selectedVersions: {},
  submitting: {},
  errors: {},
  changelogCache: {},
  setSelectedBrand: (r, o) => {
    e((n) => {
      const i = { selectedBrands: { ...n.selectedBrands, [r]: o } }, l = n.fleetNodes.find(
        (c) => c.node_id === r || c.clean_mac === r || c.entry_id === r
      );
      if (l) {
        const c = o.toLowerCase(), d = l.brand_available_versions?.[c], p = d && d.length > 0 ? d : c === l.brand.toLowerCase() ? l.available_versions : [];
        p.length > 0 && (i.selectedVersions = {
          ...n.selectedVersions,
          [r]: p[0]
        });
      }
      return i;
    });
  },
  setSelectedVersion: (r, o) => {
    e((n) => ({
      selectedVersions: { ...n.selectedVersions, [r]: o }
    }));
  },
  flashNode: async (r) => {
    const { hass: o, selectedBrands: n, selectedVersions: s, fetchFleet: i } = t();
    if (!o?.connection) return;
    const l = n[r.node_id] || r.brand, c = s[r.node_id] || r.latest_version;
    e((d) => ({
      submitting: { ...d.submitting, [r.node_id]: !0 },
      errors: { ...d.errors, [r.node_id]: "" }
    }));
    try {
      await o.connection.sendMessagePromise({
        type: "linkerlabs/fleet/flash_node",
        entry_id: r.entry_id,
        target_brand: l,
        target_version: c
      }), await i(!0);
    } catch (d) {
      const p = d instanceof Error ? d.message : String(d);
      e((u) => ({
        errors: { ...u.errors, [r.node_id]: p }
      }));
    } finally {
      e((d) => ({
        submitting: { ...d.submitting, [r.node_id]: !1 }
      }));
    }
  },
  flashEntity: async (r, o, n) => {
    const { hass: s } = t();
    if (s) {
      e((i) => ({
        submitting: { ...i.submitting, [r]: !0 },
        errors: { ...i.errors, [r]: "" }
      }));
      try {
        await s.callService("linkerlabs", "flash_firmware", {
          entity_id: r,
          target_brand: o,
          target_version: n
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
    const { hass: o, fleetNodes: n, fetchFleet: s } = t(), i = n.find(
      (c) => c.node_id === r || c.entry_id === r
    );
    if (!i || !o) return !1;
    const l = await W(o, {
      type: "linkerlabs/fleet/rollback_node",
      entry_id: i.entry_id,
      node_id: i.node_id
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  cancelFlash: async (r) => {
    const { hass: o, fleetNodes: n, fetchFleet: s } = t(), i = n.find(
      (c) => c.node_id === r || c.entry_id === r
    );
    if (!i || !o) return !1;
    const l = await W(o, {
      type: "linkerlabs/fleet/cancel_flash",
      entry_id: i.entry_id,
      node_id: i.node_id
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  batchFlash: async (r, o, n) => {
    const { hass: s, fleetNodes: i, selectedBrands: l, selectedVersions: c, fetchFleet: d } = t();
    if (!s) return;
    const p = n ? i.filter((u) => n.includes(u.node_id)) : i.filter((u) => u.is_online !== !1);
    for (const u of p) {
      const h = o || l[u.node_id] || u.brand, m = r || c[u.node_id] || u.latest_version;
      e((b) => ({
        submitting: { ...b.submitting, [u.node_id]: !0 }
      }));
      try {
        await s.connection.sendMessagePromise({
          type: "linkerlabs/fleet/flash_node",
          entry_id: u.entry_id,
          target_brand: h,
          target_version: m
        });
      } catch (b) {
        const g = b instanceof Error ? b.message : String(b);
        e((_) => ({
          errors: { ..._.errors, [u.node_id]: g }
        }));
      } finally {
        e((b) => ({
          submitting: { ...b.submitting, [u.node_id]: !1 }
        }));
      }
    }
    await d(!0);
  },
  getReleaseNotes: async (r, o) => {
    const { hass: n, changelogCache: s } = t(), i = r || "latest", l = o ? `${o}/${i}` : i;
    if (s[l])
      return s[l];
    const c = await W(n, {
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
}), Xa = (e, t) => ({
  subscribeTerminal: async (r, o, n, s) => {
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
          entry_id: r
        }
      );
    } catch (l) {
      const c = l instanceof Error ? l.message : String(l);
      return s?.("error", c), () => {
      };
    }
  },
  sendTerminalData: async (r, o) => (await W(t().hass, {
    type: "linkerlabs/terminal/send",
    entry_id: r,
    data: o
  }))?.success ?? !1
}), Ja = (e, t) => ({
  expandedNodes: /* @__PURE__ */ new Set(),
  searchQuery: "",
  filterStatus: "all",
  activeModal: { type: null, node: null },
  mockAllUpdatesAvailable: !1,
  setSearchQuery: (r) => e({ searchQuery: r }),
  setFilterStatus: (r) => e({ filterStatus: r }),
  toggleMockAllUpdates: () => e((r) => ({ mockAllUpdatesAvailable: !r.mockAllUpdatesAvailable })),
  toggleAccordion: (r) => {
    const { expandedNodes: o, fleetNodes: n, probeNode: s } = t(), i = new Set(o);
    if (i.has(r))
      i.delete(r);
    else {
      i.add(r);
      const l = n.find((c) => c.node_id === r);
      l && s(l.entry_id);
    }
    e({ expandedNodes: i });
  },
  expandAll: () => {
    const { fleetNodes: r, focusNode: o } = t();
    e({ expandedNodes: new Set(r.map((n) => n.node_id)) }), o(null);
  },
  collapseAll: () => {
    const { focusNode: r } = t();
    e({ expandedNodes: /* @__PURE__ */ new Set() }), r(null);
  },
  setActiveModal: (r, o = null, n) => {
    e({ activeModal: { type: r, node: o ?? null, targetVersion: n } });
  }
}), V = Za((e, t, r) => ({
  hass: null,
  setHass: (o) => {
    e({ hass: o });
  },
  ...Ya(e, t),
  ...Qa(e, t),
  ...Xa(e, t),
  ...Ja(e, t)
}));
function eo(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown") return "—";
  const t = typeof e == "number" ? e : parseInt(String(e), 10);
  if (isNaN(t)) return "—";
  const r = Math.floor(t / 3600), o = Math.floor(t % 3600 / 60);
  return r > 24 ? `${Math.floor(r / 24)}d ${r % 24}h` : `${r}h ${o}m`;
}
function Nt(e, t) {
  if (!e || !t) return !1;
  const r = e.replace(/^v/, "").split("(")[0].trim(), o = t.replace(/^v/, "").split("(")[0].trim();
  return !r || !o || r === "unknown" || o === "unknown" || r.startsWith("202") ? !1 : r !== o;
}
function pt(e) {
  return {
    mitsubishi: "Mitsubishi Electric (CN105)",
    daikin: "Daikin (S21)",
    midea: "Midea / Carrier / Pioneer",
    panasonic: "Panasonic (CZ-TACG1)",
    hisense: "Hisense (UART)"
  }[e.toLowerCase()] || e.replace(/_/g, " ").replace(/\b\w/g, (r) => r.toUpperCase());
}
function to(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { bars: 0, label: "Offline", raw: "—", color: "text-slate-500" };
  const t = String(e), r = typeof e == "number" ? e : parseInt(t, 10);
  return isNaN(r) ? { bars: 0, label: "Offline", raw: "—", color: "text-slate-500" } : r >= -60 ? { bars: 4, label: `${r} dBm (Excellent)`, raw: `${r} dBm`, color: "text-emerald-400" } : r >= -70 ? { bars: 3, label: `${r} dBm (Good)`, raw: `${r} dBm`, color: "text-emerald-400" } : r >= -80 ? { bars: 2, label: `${r} dBm (Fair)`, raw: `${r} dBm`, color: "text-amber-400" } : { bars: 1, label: `${r} dBm (Weak)`, raw: `${r} dBm`, color: "text-rose-400" };
}
function ro(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { status: "normal", label: "Offline", volts: null, badgeClass: "text-slate-500" };
  const t = typeof e == "number" ? e : parseFloat(String(e));
  return isNaN(t) ? { status: "normal", label: "Offline", volts: null, badgeClass: "text-slate-500" } : t >= 3.15 && t <= 3.45 ? { status: "normal", label: `${t.toFixed(2)}V`, volts: t, badgeClass: "text-emerald-400" } : t >= 3 && t <= 3.6 ? { status: "warning", label: `${t.toFixed(2)}V (Marginal)`, volts: t, badgeClass: "text-amber-400" } : { status: "critical", label: `${t.toFixed(2)}V (Fault)`, volts: t, badgeClass: "text-rose-400 font-bold" };
}
function Pr(e, t) {
  const o = V((n) => n.hass);
  return me(() => {
    const n = e.is_online !== !1, s = Object.values(e.diagnostics || {}), i = (v) => {
      const T = s.find(v);
      if (!T) return null;
      const Z = o?.states?.[T.entity_id], J = Z && Z.state !== "unavailable" && Z.state !== "unknown" ? Z.state : T.state;
      return !J || J === "unavailable" || J === "unknown" ? null : J;
    }, l = i((v) => v.entity_id.includes("supply_voltage") || v.entity_id.includes("voltage")), c = i((v) => v.entity_id.includes("power_supply_fault")), d = n && (c === "on" || e.advanced_telemetry?.power_fault === !0), p = ro(l || e.advanced_telemetry?.supply_voltage), u = l && !isNaN(parseFloat(l)) ? `${parseFloat(l).toFixed(2)} V` : e.advanced_telemetry?.supply_voltage != null ? `${Number(e.advanced_telemetry.supply_voltage).toFixed(2)} V (Cached)` : n ? "3.30 V" : "—", h = i(
      (v) => v.entity_id.includes("bus_cable_disconnected") || v.entity_id.includes("silent")
    ), m = i((v) => v.entity_id.includes("bus_polarity")), b = i((v) => v.entity_id.includes("bus_protocol_port")) || (n ? "UART2 (CN105/S21)" : "Offline"), g = n && (h === "on" || e.advanced_telemetry?.cable_disconnected === !0), _ = n && (m === "on" || e.advanced_telemetry?.polarity_reversed === !0), C = n && !g && !_, k = i((v) => v.entity_id.includes("reset_reason")) || e.advanced_telemetry?.reset_reason || "Power-on / Normal", y = i((v) => v.entity_id.includes("boot_count")) || (e.advanced_telemetry?.boot_count != null ? String(e.advanced_telemetry.boot_count) : "1"), H = e.active_slot || "ota_0", P = i((v) => v.entity_id.includes("outdoor_temperature")), R = i((v) => v.entity_id.includes("compressor_frequency")), j = P && !isNaN(parseFloat(P)) ? `${parseFloat(P).toFixed(1)}°C` : null, w = R && !isNaN(parseFloat(R)) ? `${parseInt(R, 10)} Hz` : null, A = i((v) => v.entity_id.includes("wifi_signal") || v.entity_id.includes("wifi")), $ = to(A || (e.advanced_telemetry?.initial_rssi != null ? e.advanced_telemetry.initial_rssi : null)), M = i((v) => v.entity_id.includes("uptime")), X = eo(M), K = [];
    return d && K.push("24VAC / 3V3 Rail Power Fault Detected"), g && K.push("HVAC Comm Cable Disconnected or Silent"), _ && K.push("HVAC UART Bus Polarity Reversed"), {
      voltage: {
        raw: u,
        volts: p.volts,
        isFault: d,
        health: p
      },
      bus: {
        cableDisconnected: g,
        polarityReversed: _,
        port: b,
        isHealthy: C
      },
      silicon: {
        resetReason: k,
        bootCount: y,
        activeSlot: H
      },
      hvac: {
        outdoorTemp: j,
        compressorHz: w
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
  }, [e, o]);
}
function Ct(e, t) {
  const r = V((d) => d.mockAllUpdatesAvailable), o = typeof e == "object" && e !== null ? e.installed_version : e, n = typeof e == "object" && e !== null ? e.latest_version : t, s = Nt(o, n), i = !!r;
  return {
    hasUpdate: i || s,
    isRealUpdate: s,
    isMocked: i,
    targetVersion: s ? n || "" : i ? "v0.2.0-preview" : n || ""
  };
}
function Yt(e, t, r) {
  if (r) return !0;
  const o = typeof e == "object" && e !== null ? e.installed_version : e, n = typeof e == "object" && e !== null ? e.latest_version : t;
  return Nt(o, n);
}
function zr(e) {
  var t, r, o = "";
  if (typeof e == "string" || typeof e == "number") o += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var n = e.length;
    for (t = 0; t < n; t++) e[t] && (r = zr(e[t])) && (o && (o += " "), o += r);
  } else for (r in e) e[r] && (o && (o += " "), o += r);
  return o;
}
function Vr() {
  for (var e, t, r = 0, o = "", n = arguments.length; r < n; r++) (e = arguments[r]) && (t = zr(e)) && (o && (o += " "), o += t);
  return o;
}
const Qt = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, Xt = Vr, Hr = (e, t) => (r) => {
  var o;
  if (t?.variants == null) return Xt(e, r?.class, r?.className);
  const { variants: n, defaultVariants: s } = t, i = Object.keys(n).map((d) => {
    const p = r?.[d], u = s?.[d];
    if (p === null) return null;
    const h = Qt(p) || Qt(u);
    return n[d][h];
  }), l = r && Object.entries(r).reduce((d, p) => {
    let [u, h] = p;
    return h === void 0 || (d[u] = h), d;
  }, {}), c = t == null || (o = t.compoundVariants) === null || o === void 0 ? void 0 : o.reduce((d, p) => {
    let { class: u, className: h, ...m } = p;
    return Object.entries(m).every((b) => {
      let [g, _] = b;
      return Array.isArray(_) ? _.includes({
        ...s,
        ...l
      }[g]) : {
        ...s,
        ...l
      }[g] === _;
    }) ? [
      ...d,
      u,
      h
    ] : d;
  }, []);
  return Xt(e, i, c, r?.class, r?.className);
};
function O(...e) {
  return Vr(e);
}
const ao = Hr(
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
function Ie({ className: e, variant: t, ...r }) {
  return /* @__PURE__ */ a("div", { className: O(ao({ variant: t }), e), ...r });
}
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const oo = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Tr = (...e) => e.filter((t, r, o) => !!t && t.trim() !== "" && o.indexOf(t) === r).join(" ").trim();
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var no = {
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
const so = I(
  ({
    color: e = "currentColor",
    size: t = 24,
    strokeWidth: r = 2,
    absoluteStrokeWidth: o,
    className: n = "",
    children: s,
    iconNode: i,
    ...l
  }, c) => ee(
    "svg",
    {
      ref: c,
      ...no,
      width: t,
      height: t,
      stroke: e,
      strokeWidth: o ? Number(r) * 24 / Number(t) : r,
      className: Tr("lucide", n),
      ...l
    },
    [
      ...i.map(([d, p]) => ee(d, p)),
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
  const r = I(
    ({ className: o, ...n }, s) => ee(so, {
      ref: s,
      iconNode: t,
      className: Tr(`lucide-${oo(e)}`, o),
      ...n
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
const io = [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
], he = L("Activity", io);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const lo = [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
], co = L("ArrowDown", lo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mo = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m4.9 4.9 14.2 14.2", key: "1m5liu" }]
], po = L("Ban", mo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const uo = [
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
], ho = L("Bug", uo);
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
], bo = L("Cable", fo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const go = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], ye = L("Check", go);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _o = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], St = L("ChevronDown", _o);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xo = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]], vo = L("ChevronUp", xo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yo = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
], Rr = L("CircleAlert", yo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wo = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m16 12-4-4-4 4", key: "177agl" }],
  ["path", { d: "M12 16V8", key: "1sbj14" }]
], ko = L("CircleArrowUp", wo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const No = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], ut = L("CircleCheck", No);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Co = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]], Jt = L("Circle", Co);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const So = [
  ["path", { d: "M12 13v8", key: "1l5pq0" }],
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }]
], $o = L("CloudUpload", So);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ao = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], Er = L("Copy", Ao);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Lo = [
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
], We = L("Cpu", Lo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Mo = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
], we = L("FileText", Mo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fo = [
  ["line", { x1: "6", x2: "6", y1: "3", y2: "15", key: "17qcm7" }],
  ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["path", { d: "M18 9a9 9 0 0 1-9 9", key: "n2h4wq" }]
], Po = L("GitBranch", Fo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zo = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
], Vo = L("History", zo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ho = [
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
], Re = L("Layers", Ho);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const To = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]], de = L("LoaderCircle", To);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ro = [
  ["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", key: "1vaf9d" }],
  ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", key: "u1ii0m" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", key: "1j5fej" }],
  ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", key: "10b0cb" }]
], Eo = L("Radio", Ro);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Bo = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], Br = L("RefreshCw", Bo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Do = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], Dr = L("RotateCcw", Do);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Oo = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
], jo = L("Search", Oo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Uo = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
], qo = L("Send", Uo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Io = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], Ee = L("ShieldCheck", Io);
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
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
], $t = L("Sparkles", Wo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Go = [
  ["polyline", { points: "4 17 10 11 4 5", key: "akl6gq" }],
  ["line", { x1: "12", x2: "20", y1: "19", y2: "19", key: "q2wloq" }]
], ht = L("Terminal", Go);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ko = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
], Zo = L("Trash2", Ko);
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
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
], Ge = L("TriangleAlert", Yo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qo = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
], Xo = L("Wifi", Qo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jo = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], Or = L("X", Jo);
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
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
], At = L("Zap", en), tn = ({ isAuthentic: e = !0, className: t = "" }) => /* @__PURE__ */ a(
  "span",
  {
    className: `inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md text-[10px] sm:text-[11px] font-mono uppercase font-semibold tracking-wide border ${e ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" : "bg-rose-500/10 text-rose-400 border-rose-500/30"} ${t}`,
    title: e ? "Verified Authentic LinkerLabs Hardware" : "Unverified Hardware",
    children: [
      /* @__PURE__ */ a(Ee, { className: "h-3 sm:h-3.5 w-3 sm:w-3.5" }),
      /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: e ? "Genuine Hardware" : "Unverified HW" }),
      /* @__PURE__ */ a("span", { className: "sm:hidden", children: e ? "Genuine" : "Unverified" })
    ]
  }
), jr = ({
  isOnline: e,
  hasUpdate: t = !1,
  hasError: r = !1,
  status: o,
  className: n = ""
}) => {
  const s = o || (r ? "error" : e ? t ? "update" : "online" : "offline");
  return /* @__PURE__ */ a("div", { className: `relative flex items-center justify-center shrink-0 ${n}`, children: [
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
        className: "inline-flex rounded-full h-2.5 w-2.5 bg-slate-500/80 border border-slate-400/40",
        title: "Offline"
      }
    )
  ] });
}, rn = ({
  isOnline: e,
  hasUpdate: t = !1,
  hasError: r = !1,
  status: o,
  showLabel: n = !0,
  className: s = ""
}) => {
  const i = o || (r ? "error" : e ? t ? "update" : "online" : "offline"), l = {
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
      border: "border-slate-500/20 bg-slate-500/10 text-slate-400",
      label: "Offline"
    }
  }[i];
  return /* @__PURE__ */ a(
    "div",
    {
      className: `inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium border ${l.border} ${s}`,
      children: [
        /* @__PURE__ */ a(
          jr,
          {
            status: i,
            isOnline: e,
            hasUpdate: t,
            hasError: r
          }
        ),
        n && /* @__PURE__ */ a("span", { className: "font-sans text-[11px] font-medium", children: l.label })
      ]
    }
  );
}, an = ({ brand: e, className: t = "" }) => /* @__PURE__ */ a(Ie, { variant: "brand", className: t, children: e.toUpperCase() }), on = ({ version: e, hasUpdate: t = !1, className: r = "" }) => {
  const o = e || "1.0.0", s = (o.includes("/") ? o.split("/").pop() : o).replace(/^v/, "");
  return /* @__PURE__ */ a(
    Ie,
    {
      variant: t ? "version" : "outline",
      className: `${t ? "border-amber-500/40 text-amber-300 font-semibold" : "border-slate-700/60 text-slate-300"} ${r}`,
      children: [
        t && /* @__PURE__ */ a($t, { className: "h-2.5 w-2.5 mr-1 text-amber-400" }),
        "v",
        s,
        t && " (Update)"
      ]
    }
  );
}, nn = ({ scope: e = "brand", className: t = "" }) => {
  const r = e === "brand";
  return /* @__PURE__ */ a(
    "span",
    {
      className: `inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium font-mono uppercase tracking-wide border ${r ? "bg-violet-500/10 text-violet-300 border-violet-500/30" : "bg-sky-500/10 text-sky-300 border-sky-500/30"} ${t}`,
      children: r ? "Brand Patch" : "Fleet Core"
    }
  );
}, sn = ({ stage: e = "pre", className: t = "" }) => {
  const r = (e || "pre").toLowerCase();
  return /* @__PURE__ */ a(
    "span",
    {
      className: `inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono uppercase font-semibold border bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30 ${t}`,
      children: r
    }
  );
}, ln = ({ slot: e, className: t = "" }) => /* @__PURE__ */ a(Ie, { variant: "slot", className: t, children: [
  /* @__PURE__ */ a(Re, { className: "h-2.5 w-2.5 mr-1" }),
  e
] }), cn = ({ progress: e, className: t = "" }) => /* @__PURE__ */ a(
  Ie,
  {
    variant: "flashing",
    className: `flex items-center gap-1.5 animate-pulse ${t}`,
    children: /* @__PURE__ */ a("span", { children: [
      "Flashing ",
      Math.round(e),
      "%"
    ] })
  }
), dn = ({ rev: e, className: t = "" }) => /* @__PURE__ */ a(
  "span",
  {
    className: `text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60 ${t}`,
    children: e
  }
), Ae = ({
  id: e,
  label: t,
  count: r,
  active: o,
  onClick: n
}) => /* @__PURE__ */ a(
  "button",
  {
    onClick: () => n(e),
    className: `px-3 py-1.5 text-sm rounded-lg font-medium transition-colors flex items-center gap-2 shrink-0 select-none ${o ? "bg-sky-500 text-white shadow-sm" : "bg-ha-bg text-ha-muted hover:text-ha-text border border-ha-border"}`,
    children: [
      /* @__PURE__ */ a("span", { children: t }),
      /* @__PURE__ */ a(
        "span",
        {
          className: `text-xs px-2 py-0.5 rounded-full ${o ? "bg-white/20 text-white font-semibold" : "bg-slate-800 text-slate-300"}`,
          children: r
        }
      )
    ]
  }
), ke = I(
  ({ className: e, variant: t = "default", padding: r = "default", ...o }, n) => {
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
        ref: n,
        className: O(
          "rounded-xl border transition-all font-sans",
          s[t],
          i[r],
          e
        ),
        ...o
      }
    );
  }
);
ke.displayName = "OpenCard";
const mn = ({
  icon: e,
  title: t,
  subtitle: r,
  actions: o,
  className: n,
  onClick: s
}) => /* @__PURE__ */ a(
  "div",
  {
    onClick: s,
    className: O(
      "flex items-center justify-between gap-3 select-none",
      s && "cursor-pointer hover:opacity-90 transition-opacity",
      n
    ),
    children: [
      /* @__PURE__ */ a("div", { className: "flex items-center gap-3 min-w-0 flex-1", children: [
        e && /* @__PURE__ */ a("div", { className: "shrink-0", children: e }),
        /* @__PURE__ */ a("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ a("div", { className: "text-sm sm:text-base font-semibold text-ha-text tracking-tight truncate", children: t }),
          r && /* @__PURE__ */ a("div", { className: "text-[11px] sm:text-xs text-ha-muted mt-0.5 truncate", children: r })
        ] })
      ] }),
      o && /* @__PURE__ */ a("div", { className: "flex items-center gap-2 shrink-0", children: o })
    ]
  }
), Be = ({
  icon: e,
  title: t,
  badge: r,
  actions: o,
  className: n
}) => /* @__PURE__ */ a(
  "div",
  {
    className: O(
      "flex items-center justify-between gap-2 mb-2.5 select-none",
      n
    ),
    children: [
      /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 text-xs font-bold text-ha-muted uppercase tracking-wider", children: [
        e,
        /* @__PURE__ */ a("span", { children: t }),
        r
      ] }),
      o && /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: o })
    ]
  }
), se = ({
  icon: e,
  label: t,
  value: r,
  badge: o,
  subValue: n,
  className: s,
  variant: i = "default"
}) => /* @__PURE__ */ a(
  "div",
  {
    className: O(
      "rounded-lg border p-3 flex flex-col justify-between text-sm transition-colors",
      i === "default" ? "bg-ha-card border-ha-border" : "bg-ha-card-subtle border-ha-border/60",
      s
    ),
    children: [
      /* @__PURE__ */ a("div", { className: "text-ha-muted text-xs font-medium flex items-center justify-between gap-1 mb-1", children: [
        /* @__PURE__ */ a("span", { className: "flex items-center gap-1.5 truncate", children: [
          e,
          /* @__PURE__ */ a("span", { className: "truncate", children: t })
        ] }),
        o
      ] }),
      /* @__PURE__ */ a("div", { className: "text-ha-text font-semibold text-sm truncate", children: r }),
      n && /* @__PURE__ */ a("div", { className: "text-[11px] text-ha-muted font-mono truncate mt-0.5", children: n })
    ]
  }
), Ur = ({
  variant: e = "warning",
  icon: t,
  title: r,
  description: o,
  actions: n,
  className: s
}) => /* @__PURE__ */ a(
  "div",
  {
    className: O(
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
          o && /* @__PURE__ */ a("div", { className: "text-xs opacity-90 mt-0.5", children: o })
        ] })
      ] }),
      n && /* @__PURE__ */ a("div", { className: "shrink-0 flex items-center gap-2 self-start sm:self-center", children: n })
    ]
  }
), F = ({
  label: e,
  value: t,
  status: r = "normal",
  title: o,
  className: n
}) => {
  const s = {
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
      className: O(
        "flex items-center justify-between gap-2 text-[11px] leading-tight py-0.5",
        n
      ),
      title: o,
      children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted shrink-0 select-none", children: [
          e,
          ":"
        ] }),
        /* @__PURE__ */ a(
          "div",
          {
            className: O(
              "font-mono text-right truncate max-w-[65%]",
              s[r]
            ),
            children: t
          }
        )
      ]
    }
  );
}, pn = ({
  node: e
}) => {
  const t = Pr(e), { voltage: r, bus: o, silicon: n, network: s, hasAlert: i, alertMessages: l } = t, { hasUpdate: c, targetVersion: d } = Ct(e), p = e.installed_version ? e.installed_version.startsWith("v") ? e.installed_version : `v${e.installed_version}` : "v1.0.0", u = pt(e.brand), h = e.advanced_telemetry?.driver_lib || (e.is_online !== !1 ? "Awaiting Telemetry..." : "Offline"), m = q.useMemo(() => e.advanced_telemetry?.commit && e.advanced_telemetry.commit !== "unknown" ? String(e.advanced_telemetry.commit).slice(0, 7) : e.advanced_telemetry?.git_commit && e.advanced_telemetry.git_commit !== "unknown" ? String(e.advanced_telemetry.git_commit).slice(0, 7) : e.latest_release_info?.tag ? e.latest_release_info.tag : e.mac_suffix ? `#${e.mac_suffix}` : "—", [e]);
  return /* @__PURE__ */ a("div", { className: "space-y-4", children: [
    i && /* @__PURE__ */ a(
      Ur,
      {
        variant: "error",
        icon: /* @__PURE__ */ a(Ge, { className: "h-4 w-4 text-rose-400" }),
        title: "Hardware Diagnostics Alert:",
        description: /* @__PURE__ */ a("div", { className: "flex flex-wrap gap-x-4 gap-y-1", children: l.map((b, g) => /* @__PURE__ */ a("span", { children: [
          "• ",
          b
        ] }, g)) })
      }
    ),
    /* @__PURE__ */ a("div", { children: [
      /* @__PURE__ */ a(
        Be,
        {
          icon: /* @__PURE__ */ a(Ee, { className: "h-3.5 w-3.5 text-sky-400" }),
          title: "Hardware & Firmware Identity"
        }
      ),
      /* @__PURE__ */ a("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-3", children: [
        /* @__PURE__ */ a(
          se,
          {
            icon: /* @__PURE__ */ a(We, { className: "h-3.5 w-3.5 text-sky-400" }),
            label: "HVAC Firmware Engine",
            badge: /* @__PURE__ */ a("span", { className: "font-mono text-[11px] uppercase font-semibold px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/25", children: e.brand }),
            value: /* @__PURE__ */ a("span", { className: "font-bold", children: u }),
            subValue: /* @__PURE__ */ a("span", { children: [
              "Driver:",
              " ",
              /* @__PURE__ */ a(
                "span",
                {
                  className: e.advanced_telemetry?.driver_lib ? "text-sky-300 font-medium" : "text-ha-muted",
                  children: h
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ a(
          se,
          {
            icon: /* @__PURE__ */ a(Po, { className: "h-3.5 w-3.5 text-purple-400" }),
            label: "OpenHVAC Firmware",
            badge: /* @__PURE__ */ a("span", { className: "font-mono text-[11px] px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20 font-medium", children: e.latest_release_info?.is_prerelease ? "Pre-release" : "Release" }),
            value: /* @__PURE__ */ a("div", { className: "flex items-baseline gap-1.5", children: [
              /* @__PURE__ */ a("span", { className: "font-bold", children: p }),
              c && /* @__PURE__ */ a("span", { className: "text-[11px] font-sans font-medium text-amber-400", children: [
                "(Update: ",
                d,
                ")"
              ] })
            ] }),
            subValue: /* @__PURE__ */ a("span", { children: [
              "Commit: ",
              /* @__PURE__ */ a("span", { className: "text-ha-text font-medium", children: m })
            ] })
          }
        ),
        /* @__PURE__ */ a(
          se,
          {
            icon: /* @__PURE__ */ a(Re, { className: "h-3.5 w-3.5 text-emerald-400" }),
            label: "PCB Revision",
            badge: /* @__PURE__ */ a("span", { className: "font-mono text-[11px] px-2 py-0.5 rounded bg-ha-card-subtle text-ha-text border border-ha-border font-medium", children: e.board_rev || "Rev 1.0" }),
            value: e.model || "OpenHVAC Controller",
            subValue: /* @__PURE__ */ a("span", { children: [
              "MAC: ",
              /* @__PURE__ */ a("span", { className: "text-ha-text font-medium", children: e.mac })
            ] })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ a("div", { children: [
      /* @__PURE__ */ a(
        Be,
        {
          icon: /* @__PURE__ */ a(he, { className: "h-3.5 w-3.5 text-sky-400" }),
          title: "Pre-Flight System & Safety Readiness"
        }
      ),
      /* @__PURE__ */ a("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3", children: [
        /* @__PURE__ */ a(
          se,
          {
            icon: /* @__PURE__ */ a(
              At,
              {
                className: `h-3.5 w-3.5 ${r.isFault ? "text-rose-400" : "text-emerald-400"}`
              }
            ),
            label: "3V3 Rail Voltage",
            value: /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ a("span", { children: r.raw }),
              e.is_online !== !1 && r.health.label !== "Offline" && /* @__PURE__ */ a(
                "span",
                {
                  className: `text-[11px] px-1.5 py-0.5 rounded font-sans font-medium ${r.isFault ? "bg-rose-500/20 text-rose-300" : "bg-emerald-500/10 text-emerald-400"}`,
                  children: r.health.label
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ a(
          se,
          {
            icon: /* @__PURE__ */ a(Xo, { className: `h-3.5 w-3.5 ${s.wifiSignal.color}` }),
            label: "Wi-Fi & LAN",
            value: /* @__PURE__ */ a("span", { className: s.wifiSignal.color, children: s.wifiSignal.label }),
            subValue: `${s.host}:${s.port}`
          }
        ),
        /* @__PURE__ */ a(
          se,
          {
            icon: /* @__PURE__ */ a(Re, { className: "h-3.5 w-3.5 text-sky-400" }),
            label: "Boot Partition",
            value: /* @__PURE__ */ a("span", { className: "text-sky-400", children: n.activeSlot }),
            subValue: `Target: ${n.activeSlot === "ota_0" ? "ota_1" : "ota_0"}`
          }
        ),
        /* @__PURE__ */ a(
          se,
          {
            icon: /* @__PURE__ */ a(
              bo,
              {
                className: `h-3.5 w-3.5 ${o.isHealthy ? "text-emerald-400" : "text-ha-muted"}`
              }
            ),
            label: "HVAC Bus Cable",
            value: o.cableDisconnected ? /* @__PURE__ */ a("span", { className: "text-rose-400", children: "Disconnected" }) : o.polarityReversed ? /* @__PURE__ */ a("span", { className: "text-amber-400", children: "Inverted" }) : o.isHealthy ? /* @__PURE__ */ a("span", { className: "text-emerald-400 flex items-center gap-1 font-sans", children: [
              /* @__PURE__ */ a(Ee, { className: "h-3.5 w-3.5" }),
              "Active"
            ] }) : /* @__PURE__ */ a("span", { className: "text-ha-muted font-normal", children: "Offline" }),
            subValue: s.uptime
          }
        )
      ] })
    ] })
  ] });
}, un = Hr(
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
), D = I(
  ({
    className: e,
    variant: t,
    size: r,
    isLoading: o = !1,
    loadingText: n,
    leftIcon: s,
    rightIcon: i,
    children: l,
    disabled: c,
    ...d
  }, p) => /* @__PURE__ */ a(
    "button",
    {
      ref: p,
      disabled: c || o,
      "aria-busy": o,
      className: O(un({ variant: t, size: r, className: e })),
      ...d,
      children: o ? /* @__PURE__ */ a(z, { children: [
        /* @__PURE__ */ a(de, { className: "h-3.5 w-3.5 animate-spin shrink-0 mr-1.5" }),
        /* @__PURE__ */ a("span", { children: n || l })
      ] }) : /* @__PURE__ */ a(z, { children: [
        s && /* @__PURE__ */ a("span", { className: "mr-1.5 shrink-0 inline-flex items-center", children: s }),
        l,
        i && /* @__PURE__ */ a("span", { className: "ml-1.5 shrink-0 inline-flex items-center", children: i })
      ] })
    }
  )
);
D.displayName = "Button";
const Ne = qe({
  open: !1,
  setOpen: () => {
  }
}), qr = ({ value: e, onValueChange: t, disabled: r, children: o }) => {
  const [n, s] = U(!1);
  return /* @__PURE__ */ a(
    Ne.Provider,
    {
      value: {
        value: e,
        onValueChange: t,
        open: n,
        setOpen: s,
        disabled: r
      },
      children: /* @__PURE__ */ a("div", { className: "relative w-full", children: o })
    }
  );
}, Ir = ({ placeholder: e, children: t }) => {
  const { value: r } = te(Ne);
  return /* @__PURE__ */ a("span", { className: "truncate block font-medium", children: t || r || e || "Select option..." });
}, Lt = I(({ className: e, children: t, ...r }, o) => {
  const { open: n, setOpen: s, disabled: i } = te(Ne);
  return /* @__PURE__ */ a(
    "button",
    {
      ref: o,
      type: "button",
      disabled: i,
      onClick: () => !i && s(!n),
      className: O(
        "flex h-10 w-full items-center justify-between rounded-lg border border-ha-border bg-ha-card px-3.5 py-2 text-sm text-ha-text shadow-sm placeholder:text-ha-muted/60 focus:outline-none focus:ring-1 focus:ring-sky-500 disabled:cursor-not-allowed disabled:opacity-50",
        e
      ),
      ...r,
      children: [
        /* @__PURE__ */ a("div", { className: "flex-1 text-left truncate", children: t }),
        /* @__PURE__ */ a(
          St,
          {
            className: O(
              "h-4 w-4 opacity-60 ml-2 shrink-0 transition-transform duration-150",
              n && "rotate-180"
            )
          }
        )
      ]
    }
  );
});
Lt.displayName = "SelectTrigger";
const Mt = I(({ className: e, children: t, ...r }, o) => {
  const { open: n, setOpen: s } = te(Ne), i = be(null);
  return G(() => {
    if (!n) return;
    const l = (d) => {
      const p = d.composedPath();
      if (i.current && !p.includes(i.current)) {
        const u = i.current.parentElement;
        (!u || !p.includes(u)) && s(!1);
      }
    }, c = (d) => {
      d.key === "Escape" && s(!1);
    };
    return window.addEventListener("pointerdown", l), window.addEventListener("keydown", c), () => {
      window.removeEventListener("pointerdown", l), window.removeEventListener("keydown", c);
    };
  }, [n, s]), n ? /* @__PURE__ */ a(
    "div",
    {
      ref: (l) => {
        i.current = l, typeof o == "function" ? o(l) : o && (o.current = l);
      },
      className: O(
        "absolute top-full left-0 mt-1.5 z-50 w-full min-w-[8rem] max-h-64 overflow-y-auto rounded-lg border border-ha-border bg-ha-card text-ha-text shadow-2xl p-1.5 animate-in fade-in zoom-in-95 duration-100",
        e
      ),
      ...r,
      children: t
    }
  ) : null;
});
Mt.displayName = "SelectContent";
const hn = I(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "div",
  {
    ref: r,
    className: O(
      "px-3 py-1.5 text-xs font-semibold text-ha-muted",
      e
    ),
    ...t
  }
));
hn.displayName = "SelectLabel";
const De = I(({ className: e, children: t, value: r, ...o }, n) => {
  const { value: s, onValueChange: i, setOpen: l } = te(Ne), c = s === r;
  return /* @__PURE__ */ a(
    "div",
    {
      ref: n,
      role: "option",
      "aria-selected": c,
      onClick: () => {
        i?.(r), l(!1);
      },
      className: O(
        "relative flex w-full cursor-pointer select-none items-center rounded-md py-2 pl-3 pr-8 text-sm outline-none hover:bg-slate-800 hover:text-white transition-colors",
        c && "bg-slate-800 text-sky-400 font-semibold",
        e
      ),
      ...o,
      children: [
        /* @__PURE__ */ a("span", { className: "truncate", children: t }),
        c && /* @__PURE__ */ a("span", { className: "absolute right-2.5 flex h-4 w-4 items-center justify-center", children: /* @__PURE__ */ a(ye, { className: "h-4 w-4 text-sky-400" }) })
      ]
    }
  );
});
De.displayName = "SelectItem";
const fn = I(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "div",
  {
    ref: r,
    className: O("-mx-1 my-1 h-px bg-ha-border", e),
    ...t
  }
));
fn.displayName = "SelectSeparator";
const bn = ({
  selectedBrand: e,
  availableBrands: t,
  brandDescriptorsMap: r = {},
  disabled: o = !1,
  onBrandChange: n
}) => {
  const s = q.useMemo(() => {
    const l = t.length > 0 ? t : [e];
    return Array.from(new Set(l));
  }, [t, e]), i = r[e.toLowerCase()] || pt(e);
  return /* @__PURE__ */ a("div", { children: [
    /* @__PURE__ */ a("label", { className: "text-xs font-semibold text-ha-muted mb-1.5 block", children: "HVAC Protocol Engine" }),
    /* @__PURE__ */ a(
      qr,
      {
        value: e,
        disabled: o,
        onValueChange: n,
        children: [
          /* @__PURE__ */ a(Lt, { children: /* @__PURE__ */ a(Ir, { placeholder: "Select HVAC brand", children: i }) }),
          /* @__PURE__ */ a(Mt, { children: s.map((l) => /* @__PURE__ */ a(De, { value: l, children: r[l.toLowerCase()] || pt(l) }, l)) })
        ]
      }
    )
  ] });
}, gn = ({
  selectedVersion: e,
  versionOptions: t,
  latestVersion: r,
  disabled: o = !1,
  onVersionChange: n,
  onViewChangelog: s
}) => {
  const i = t.length > 0, { stableVersions: l, prereleaseVersions: c } = q.useMemo(() => {
    const m = [], b = [];
    return t.forEach((g) => {
      (g.includes("/") ? g.split("/").pop() : g).includes("-") ? b.push(g) : m.push(g);
    }), { stableVersions: m, prereleaseVersions: b };
  }, [t]), d = e && t.includes(e) ? e : i ? t[0] : "", p = d.includes("/") ? d.split("/").pop() : d, u = p.includes("-");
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
            /* @__PURE__ */ a(we, { className: "h-3 w-3" }),
            /* @__PURE__ */ a("span", { children: "Changelog" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ a(
      qr,
      {
        value: i ? d : "",
        disabled: o || !i,
        onValueChange: n,
        children: [
          /* @__PURE__ */ a(Lt, { className: i ? "" : "opacity-60 bg-ha-bg/40", children: /* @__PURE__ */ a(Ir, { placeholder: "No release on Git", children: i && p ? /* @__PURE__ */ a("span", { children: [
            p,
            " ",
            u ? "(Pre-release)" : ""
          ] }) : /* @__PURE__ */ a("span", { className: "text-ha-muted/50 italic font-normal", children: "No release available on Git" }) }) }),
          /* @__PURE__ */ a(Mt, { children: i ? /* @__PURE__ */ a(z, { children: [
            l.length === 0 ? /* @__PURE__ */ a("div", { className: "px-2.5 py-1.5 text-[11px] text-ha-muted/50 font-mono italic border-b border-ha-border/40", children: "No major release yet" }) : l.map((m) => {
              const b = m.includes("/") ? m.split("/").pop() : m;
              return /* @__PURE__ */ a(De, { value: m, children: [
                /* @__PURE__ */ a("span", { className: "font-mono", children: b }),
                /* @__PURE__ */ a("span", { className: "text-xs text-ha-muted ml-2 font-normal", children: "(Stable)" }),
                (m === r || b === r) && /* @__PURE__ */ a("span", { className: "ml-1.5 text-[11px] text-emerald-400 font-semibold font-sans", children: "(Latest)" })
              ] }, m);
            }),
            c.length > 0 && /* @__PURE__ */ a(z, { children: [
              /* @__PURE__ */ a("div", { className: "px-2.5 pt-2 pb-1 text-[10px] font-semibold text-fuchsia-400 uppercase tracking-wider font-mono", children: "Pre-releases" }),
              c.map((m) => {
                const b = m.includes("/") ? m.split("/").pop() : m;
                return /* @__PURE__ */ a(De, { value: m, children: [
                  /* @__PURE__ */ a("span", { className: "font-mono text-fuchsia-300", children: b }),
                  /* @__PURE__ */ a("span", { className: "text-xs text-fuchsia-400/80 ml-2 font-normal", children: "(Pre-release)" }),
                  (m === r || b === r) && /* @__PURE__ */ a("span", { className: "ml-1.5 text-[11px] text-emerald-400 font-semibold font-sans", children: "(Latest)" })
                ] }, m);
              })
            ] })
          ] }) : /* @__PURE__ */ a("div", { className: "p-3 text-center text-xs text-ha-muted/60 italic font-mono", children: "No firmware release published on Git yet" }) })
        ]
      }
    )
  ] });
}, Wr = I(
  ({ className: e, value: t = 0, ...r }, o) => /* @__PURE__ */ a(
    "div",
    {
      ref: o,
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": t,
      className: O(
        "relative h-2.5 w-full overflow-hidden rounded-full bg-slate-800/80 border border-slate-700/50",
        e
      ),
      ...r,
      children: /* @__PURE__ */ a(
        "div",
        {
          className: "h-full bg-gradient-to-r from-sky-500 to-blue-600 transition-all duration-300",
          style: { width: `${Math.min(Math.max(t || 0, 0), 100)}%` }
        }
      )
    }
  )
);
Wr.displayName = "Progress";
const _n = ({
  isOnline: e,
  isFlashing: t,
  isSubmitting: r,
  hasReleases: o,
  isIdentical: n,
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
      /* @__PURE__ */ a(Wr, { value: s, className: "h-2.5" })
    ] });
  const p = c?.includes("-"), u = l || (r ? "Initiating OTA..." : o ? n ? "Re-flash Selected Firmware" : p ? `Flash ${c ? c.split("/").pop() : "Firmware"} (Pre-release)` : "Flash Differential Firmware" : "No Release on Git");
  return /* @__PURE__ */ a("div", { className: "space-y-2 pt-1", children: [
    /* @__PURE__ */ a("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ a(
        D,
        {
          size: "sm",
          onClick: d,
          disabled: !e || r || !o,
          className: `h-10 px-4 text-sm font-medium flex items-center gap-2 shadow-sm ${o ? p ? "bg-gradient-to-r from-fuchsia-700 to-sky-600 hover:from-fuchsia-600 hover:to-sky-500 text-white" : "bg-sky-600 hover:bg-sky-500 text-white" : "bg-slate-800 text-slate-500 border border-slate-700/50 cursor-not-allowed opacity-60"}`,
          children: [
            /* @__PURE__ */ a($o, { className: "h-4 w-4" }),
            /* @__PURE__ */ a("span", { children: u })
          ]
        }
      ),
      /* @__PURE__ */ a("span", { className: "text-xs font-mono text-ha-muted hidden sm:inline", children: "Port 3232 Direct LAN Push" })
    ] }),
    !o && /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted/60 flex items-center gap-1.5 italic font-sans pt-0.5", children: [
      /* @__PURE__ */ a(Rr, { className: "h-3.5 w-3.5 text-ha-muted/50 shrink-0" }),
      /* @__PURE__ */ a("span", { children: "No compiled firmware binaries have been published on GitHub for this brand yet." })
    ] })
  ] });
}, xn = ({
  isPrerelease: e,
  errorMessage: t,
  onViewChangelog: r
}) => t ? /* @__PURE__ */ a("div", { className: "p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-center gap-2", children: [
  /* @__PURE__ */ a(Rr, { className: "h-4 w-4 shrink-0 text-rose-400" }),
  /* @__PURE__ */ a("span", { children: t })
] }) : e ? /* @__PURE__ */ a("div", { className: "p-2.5 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/25 text-fuchsia-300 text-xs flex flex-wrap items-center justify-between gap-2 font-sans", children: [
  /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ a(Ge, { className: "h-3.5 w-3.5 shrink-0 text-fuchsia-400" }),
    /* @__PURE__ */ a("span", { children: "Experimental pre-release build. Active telemetry guards and dual-partition OTA rollback protection enabled." })
  ] }),
  r && /* @__PURE__ */ a(
    "button",
    {
      type: "button",
      onClick: r,
      className: "inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 font-medium underline underline-offset-2 shrink-0 cursor-pointer",
      children: [
        /* @__PURE__ */ a(we, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { children: "View Changelog" })
      ]
    }
  )
] }) : null, vn = ({
  currentBrand: e,
  currentVersion: t,
  latestVersion: r,
  availableBrands: o,
  availableBrandDescriptors: n,
  availableVersions: s,
  brandAvailableVersions: i,
  isOnline: l,
  isFlashing: c,
  progress: d,
  statusMessage: p,
  selectedBrand: u,
  selectedVersion: h,
  isSubmitting: m,
  errorMessage: b,
  onBrandChange: g,
  onVersionChange: _,
  onFlash: C,
  onViewChangelog: f,
  buttonLabel: k,
  compact: x = !1
}) => {
  const y = u.toLowerCase() === e.toLowerCase() && h.toLowerCase() === t.toLowerCase(), H = q.useMemo(() => {
    const w = {};
    return n?.forEach((A) => {
      w[A.key.toLowerCase()] = A.label;
    }), w;
  }, [n]), P = q.useMemo(() => {
    const w = u.toLowerCase();
    return i && Array.isArray(i[w]) ? i[w] : w === e.toLowerCase() ? s || [] : [];
  }, [i, u, e, s]), R = P.length > 0, j = h ? h.includes("-") : !1;
  return q.useEffect(() => {
    R ? (!h || !P.includes(h)) && _(P[0]) : h && _("");
  }, [R, P, h, _]), /* @__PURE__ */ a("div", { className: "space-y-3.5 font-sans", children: [
    !x && /* @__PURE__ */ a(
      Be,
      {
        icon: /* @__PURE__ */ a(We, { className: "h-4 w-4 text-sky-400" }),
        title: "Firmware Lifecycle & Differential Flashing",
        className: "mb-1.5"
      }
    ),
    /* @__PURE__ */ a("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
      /* @__PURE__ */ a(
        bn,
        {
          selectedBrand: u,
          availableBrands: o,
          brandDescriptorsMap: H,
          disabled: c || m,
          onBrandChange: g
        }
      ),
      /* @__PURE__ */ a(
        gn,
        {
          selectedVersion: h,
          versionOptions: P,
          latestVersion: r,
          disabled: c || m,
          onVersionChange: _,
          onViewChangelog: f
        }
      )
    ] }),
    /* @__PURE__ */ a(
      xn,
      {
        isPrerelease: j,
        errorMessage: b,
        onViewChangelog: f && h ? () => f(h) : void 0
      }
    ),
    /* @__PURE__ */ a(
      _n,
      {
        isOnline: l,
        isFlashing: c,
        isSubmitting: m,
        hasReleases: R,
        isIdentical: y,
        progress: d,
        statusMessage: p,
        buttonLabel: k,
        selectedVersion: h,
        onFlash: C
      }
    )
  ] });
}, Gr = vn, yn = () => {
  const {
    fleetSummary: e,
    fleetNodes: t,
    isRefreshing: r,
    refreshFleet: o,
    setActiveModal: n,
    batchFlash: s
  } = V();
  e?.brand_versions;
  const i = Object.keys(e?.brands || {}), l = i.length === 1, c = l ? i[0] : null, p = !!V((k) => k.mockAllUpdatesAvailable), u = !!(e?.has_stable_release || e?.latest_stable_version || t.some((k) => !!k.latest_stable_version) || p), h = e?.latest_stable_version || t.find((k) => !!k.latest_stable_version)?.latest_stable_version || (p ? "v1.0.0" : null), m = h ? h.includes("/") ? h.split("/").pop() : h : null, b = u || p ? t.filter(
    (k) => p || !!k.latest_stable_version && Nt(k.installed_version, k.latest_stable_version)
  ) : [], g = b.length, _ = u && t.length > 0 && g === 0, C = Array.from(
    new Set(b.map((k) => k.brand.toUpperCase()))
  ), f = () => {
    const x = t[0] || {
      entry_id: "fleet_latest",
      node_id: "fleet_latest",
      name: "OpenHVAC Fleet",
      installed_version: m || "Initial",
      latest_version: m || "Initial",
      brand: c || "mitsubishi"
    };
    n("changelog", x);
  };
  return /* @__PURE__ */ a(
    ke,
    {
      variant: g > 0 ? "warning" : "default",
      padding: "default",
      className: "transition-all duration-200",
      children: /* @__PURE__ */ a("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4", children: [
        /* @__PURE__ */ a("div", { className: "flex items-start sm:items-center gap-3 sm:gap-3.5 min-w-0", children: [
          /* @__PURE__ */ a(
            "div",
            {
              className: `h-9 w-9 sm:h-11 sm:w-11 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 border ${g > 0 ? "bg-amber-500/15 border-amber-500/30 text-amber-400" : u ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : "bg-ha-card-subtle border-ha-border text-ha-muted"}`,
              children: g > 0 ? /* @__PURE__ */ a(ko, { className: "h-5 w-5 sm:h-6 sm:w-6" }) : /* @__PURE__ */ a(ut, { className: "h-5 w-5 sm:h-6 sm:w-6" })
            }
          ),
          /* @__PURE__ */ a("div", { className: "min-w-0", children: [
            /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2", children: [
              /* @__PURE__ */ a("h2", { className: "text-sm sm:text-base font-bold text-ha-text tracking-tight flex items-center gap-1.5 sm:gap-2", children: [
                /* @__PURE__ */ a("span", { children: "Fleet Firmware" }),
                u && m ? l && c && /* @__PURE__ */ a("span", { className: "font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-400 border border-sky-500/30 font-medium", children: [
                  c.toUpperCase(),
                  " • ",
                  m
                ] }) : /* @__PURE__ */ a("span", { className: "font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700/60 font-medium", children: "No Stable Release" })
              ] }),
              u ? /* @__PURE__ */ a("span", { className: "font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full border font-medium bg-slate-800 text-slate-300 border-slate-700/60", children: "Stable Channel" }) : /* @__PURE__ */ a("span", { className: "font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full border font-medium bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30", children: "Pre-release Testing" }),
              g > 0 ? /* @__PURE__ */ a("span", { className: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/30", children: [
                /* @__PURE__ */ a(Ge, { className: "h-3 w-3" }),
                /* @__PURE__ */ a("span", { children: [
                  g,
                  " ",
                  g === 1 ? "Node" : "Nodes",
                  " Outdated"
                ] })
              ] }) : u && _ ? /* @__PURE__ */ a("span", { className: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30", children: [
                /* @__PURE__ */ a(ut, { className: "h-3 w-3" }),
                /* @__PURE__ */ a("span", { children: "All Up to Date" })
              ] }) : /* @__PURE__ */ a("span", { className: "hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-800 text-slate-400 border border-slate-700/60", children: "No Major Release Yet" })
            ] }),
            /* @__PURE__ */ a("p", { className: "text-xs sm:text-sm text-ha-muted mt-1 leading-relaxed", children: g > 0 ? /* @__PURE__ */ a("span", { children: [
              "Differential OTA update ready for",
              " ",
              /* @__PURE__ */ a("strong", { className: "text-ha-text font-semibold", children: C.join(", ") }),
              ". Controllers can be updated over LAN without losing calibration."
            ] }) : u ? /* @__PURE__ */ a("span", { children: "Your OpenHVAC controllers are running the verified stable release with active telemetry guards." }) : /* @__PURE__ */ a("span", { children: "No production stable release on GitHub yet. Individual controllers can be tested with pre-release builds below." }) })
          ] })
        ] }),
        /* @__PURE__ */ a("div", { className: "grid grid-cols-2 gap-2 w-full sm:w-auto sm:flex sm:items-center sm:gap-2.5 shrink-0 pt-1 sm:pt-0", children: [
          /* @__PURE__ */ a(
            D,
            {
              variant: "outline",
              size: "sm",
              onClick: f,
              className: "h-9 px-3 sm:px-3.5 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center justify-center gap-2",
              children: [
                /* @__PURE__ */ a(we, { className: "h-4 w-4 text-sky-400 shrink-0" }),
                /* @__PURE__ */ a("span", { className: "truncate", children: "Changelog" })
              ]
            }
          ),
          /* @__PURE__ */ a(
            D,
            {
              variant: "outline",
              size: "sm",
              disabled: r,
              onClick: () => o(),
              className: "h-9 px-3 sm:px-3.5 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center justify-center gap-2",
              children: [
                /* @__PURE__ */ a(
                  Br,
                  {
                    className: `h-4 w-4 text-sky-400 shrink-0 ${r ? "animate-spin" : ""}`
                  }
                ),
                /* @__PURE__ */ a("span", { className: "truncate", children: r ? "Checking..." : "Check Updates" })
              ]
            }
          ),
          g > 0 && m && /* @__PURE__ */ a(
            D,
            {
              size: "sm",
              onClick: () => s(m),
              className: "col-span-2 sm:col-span-1 h-9 px-4 text-xs sm:text-sm bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white font-semibold flex items-center justify-center gap-2 shadow-sm",
              children: [
                /* @__PURE__ */ a($t, { className: "h-4 w-4 shrink-0" }),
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
}, Kr = ({
  node: e,
  onClose: t
}) => {
  const [r, o] = U(!1), n = e.advanced_telemetry || {}, s = () => {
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
      advanced_telemetry: n,
      diagnostics_summary: e.diagnostics,
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    };
    navigator.clipboard.writeText(JSON.stringify(c, null, 2)), o(!0), setTimeout(() => o(!1), 2e3);
  }, i = (c) => {
    if (c.telemetry_state === "off" || c.is_online === !1)
      return "0 Hz (Dormant Sleep)";
    if (typeof c.effective_interval_s == "number" && c.effective_interval_s > 0) {
      const d = c.is_focused ? "Focused" : "Background";
      return `${c.effective_interval_s.toFixed(1)}s (${d})`;
    }
    return c.telemetry_state === "real" ? "1.0s (Real-Time)" : c.telemetry_state === "eco" ? "5.0s (Eco Background)" : "Unknown";
  }, l = (c) => c ? c.includes("T") ? c.split("T")[1]?.slice(0, 8) || c : c.slice(-8) : "N/A";
  return /* @__PURE__ */ a("div", { className: "rounded-t-xl bg-ha-card border-b-2 border-amber-500/50 text-ha-text text-xs p-3.5 sm:p-4 space-y-3.5 shadow-xl animate-in slide-in-from-top-2 duration-200 select-text", children: [
    /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-ha-border", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ a("div", { className: "p-1.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/30 shrink-0", children: /* @__PURE__ */ a(he, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ a("div", { className: "font-bold text-sm text-ha-text flex items-center gap-2", children: /* @__PURE__ */ a("span", { children: "Hardware & Fleet Telemetry Inspector" }) }),
          /* @__PURE__ */ a("div", { className: "text-[11px] text-ha-muted", children: "Live hardware calibration, timing cadences & protocol state engine" })
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ a(
          "span",
          {
            className: O(
              "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border font-mono",
              e.telemetry_state === "real" ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30 animate-pulse" : e.telemetry_state === "eco" ? "bg-sky-500/15 text-sky-400 border-sky-500/30" : "bg-ha-card-subtle text-ha-muted border-ha-border"
            ),
            children: [
              "STATE: ",
              e.telemetry_state?.toUpperCase() || "OFF"
            ]
          }
        ),
        /* @__PURE__ */ a(
          D,
          {
            variant: "outline",
            size: "sm",
            onClick: s,
            className: "h-7 px-2.5 text-xs bg-ha-card-subtle border-ha-border text-ha-text hover:bg-ha-border/40 gap-1.5",
            title: "Copy full telemetry JSON payload for bug reporting and support",
            children: [
              r ? /* @__PURE__ */ a(ye, { className: "h-3.5 w-3.5 text-emerald-400" }) : /* @__PURE__ */ a(Er, { className: "h-3.5 w-3.5 text-ha-muted" }),
              /* @__PURE__ */ a("span", { children: r ? "Copied" : "Copy Payload" })
            ]
          }
        ),
        /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            onClick: t,
            className: "p-1 rounded-lg text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle transition border border-transparent hover:border-ha-border",
            title: "Close Inspector",
            children: /* @__PURE__ */ a(Or, { className: "h-4 w-4" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ a("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3", children: [
      /* @__PURE__ */ a("div", { className: "p-3 rounded-lg bg-ha-card-subtle border border-ha-border/70 space-y-1.5", children: [
        /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 font-semibold text-amber-400 border-b border-ha-border/60 pb-1.5 text-xs", children: [
          /* @__PURE__ */ a(he, { className: "h-3.5 w-3.5" }),
          /* @__PURE__ */ a("span", { children: "Cadence & Poller Engine" })
        ] }),
        /* @__PURE__ */ a("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ a(
            F,
            {
              label: "Telemetry State",
              value: e.telemetry_state || "off",
              status: e.telemetry_state === "real" ? "success" : e.telemetry_state === "eco" ? "info" : "muted"
            }
          ),
          /* @__PURE__ */ a(
            F,
            {
              label: "Effective Interval",
              value: i(e),
              status: "info"
            }
          ),
          /* @__PURE__ */ a(
            F,
            {
              label: "Verbose Debug Switch",
              value: e.is_verbose_debug ? "ACTIVE (ON)" : "INACTIVE (OFF)",
              status: e.is_verbose_debug ? "warning" : "muted"
            }
          ),
          /* @__PURE__ */ a(
            F,
            {
              label: "Presence State",
              value: e.presence_state || (e.is_online ? "online" : "offline"),
              status: e.is_online !== !1 ? "success" : "error"
            }
          ),
          /* @__PURE__ */ a(
            F,
            {
              label: "Last Telemetry Seen",
              value: l(e.last_seen),
              status: "muted"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "p-3 rounded-lg bg-ha-card-subtle border border-ha-border/70 space-y-1.5", children: [
        /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 font-semibold text-sky-400 border-b border-ha-border/60 pb-1.5 text-xs", children: [
          /* @__PURE__ */ a(We, { className: "h-3.5 w-3.5" }),
          /* @__PURE__ */ a("span", { children: "Factory Calibration & Silicon" })
        ] }),
        /* @__PURE__ */ a("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ a(
            F,
            {
              label: "Identity Source",
              value: n.identity_source || "Factory NVS",
              title: n.identity_source
            }
          ),
          /* @__PURE__ */ a(
            F,
            {
              label: "Hardware SKU",
              value: n.hw_sku || "OH-ESP32-R10"
            }
          ),
          /* @__PURE__ */ a(
            F,
            {
              label: "Mfg Batch / CRC",
              value: `${n.mfg_batch || "2026-W46"} (${n.identity_crc || "0x6732"})`
            }
          ),
          /* @__PURE__ */ a(
            F,
            {
              label: "Vref Cal / Divider",
              value: `${n.cal_vref ?? 1100} mV / ${n.adc_divider ?? "2.000"}`
            }
          ),
          /* @__PURE__ */ a(
            F,
            {
              label: "Hardware Rev",
              value: e.board_rev || "Rev 1.0"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "p-3 rounded-lg bg-ha-card-subtle border border-ha-border/70 space-y-1.5", children: [
        /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 font-semibold text-emerald-400 border-b border-ha-border/60 pb-1.5 text-xs", children: [
          /* @__PURE__ */ a(At, { className: "h-3.5 w-3.5" }),
          /* @__PURE__ */ a("span", { children: "Power Rails & Transient Dips" })
        ] }),
        /* @__PURE__ */ a("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ a(
            F,
            {
              label: "Supply Rail",
              value: n.supply_voltage !== void 0 ? `${n.supply_voltage} V` : "N/A",
              status: n.supply_voltage && Number(n.supply_voltage) < 3 ? "error" : "normal"
            }
          ),
          /* @__PURE__ */ a(
            F,
            {
              label: "Cold Boot Voltage",
              value: n.cold_voltage !== void 0 ? `${n.cold_voltage} V` : n.v_cold_mv != null ? `${(n.v_cold_mv / 1e3).toFixed(2)} V` : "N/A"
            }
          ),
          /* @__PURE__ */ a(
            F,
            {
              label: "Max RF Load Dip",
              value: n.voltage_dip_mv !== void 0 ? `${n.voltage_dip_mv} mV` : "N/A",
              status: Number(n.voltage_dip_mv || 0) > 300 ? "warning" : "normal"
            }
          ),
          /* @__PURE__ */ a(
            F,
            {
              label: "Power Fault Flag",
              value: n.power_fault ? "FAULT DETECTED" : "NOMINAL",
              status: n.power_fault ? "error" : "success"
            }
          ),
          /* @__PURE__ */ a(
            F,
            {
              label: "Brownouts Counter",
              value: n.brownouts ?? 0,
              status: Number(n.brownouts || 0) > 0 ? "error" : "normal"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "p-3 rounded-lg bg-ha-card-subtle border border-ha-border/70 space-y-1.5", children: [
        /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 font-semibold text-purple-400 border-b border-ha-border/60 pb-1.5 text-xs", children: [
          /* @__PURE__ */ a(Re, { className: "h-3.5 w-3.5" }),
          /* @__PURE__ */ a("span", { children: "ESP32 Heap & Watchdog" })
        ] }),
        /* @__PURE__ */ a("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ a(
            F,
            {
              label: "Free / Min Heap",
              value: `${n.free_heap_kb ?? "N/A"} KB / ${n.min_heap_kb ?? "N/A"} KB`
            }
          ),
          /* @__PURE__ */ a(
            F,
            {
              label: "Internal Die Temp",
              value: n.internal_temp_c !== void 0 ? `${n.internal_temp_c} °C` : "N/A"
            }
          ),
          /* @__PURE__ */ a(
            F,
            {
              label: "Active Partition",
              value: e.active_slot || n.active_slot || "ota_0",
              status: "warning"
            }
          ),
          /* @__PURE__ */ a(
            F,
            {
              label: "Boot Count",
              value: n.boot_count ?? 1
            }
          ),
          /* @__PURE__ */ a(
            F,
            {
              label: "Reset Reason",
              value: n.reset_reason || "Power On"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "p-3 rounded-lg bg-ha-card-subtle border border-ha-border/70 space-y-1.5", children: [
        /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 font-semibold text-rose-400 border-b border-ha-border/60 pb-1.5 text-xs", children: [
          /* @__PURE__ */ a(Eo, { className: "h-3.5 w-3.5" }),
          /* @__PURE__ */ a("span", { children: "HVAC Protocol & Bus Health" })
        ] }),
        /* @__PURE__ */ a("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ a(
            F,
            {
              label: "Cable Disconnected",
              value: n.cable_disconnected ? "DISCONNECTED" : "CONNECTED",
              status: n.cable_disconnected ? "error" : "success"
            }
          ),
          /* @__PURE__ */ a(
            F,
            {
              label: "Polarity Reversed",
              value: n.polarity_reversed ? "INVERTED" : "NORMAL",
              status: n.polarity_reversed ? "error" : "success"
            }
          ),
          /* @__PURE__ */ a(
            F,
            {
              label: "Framing / Parity Errs",
              value: `${n.framing_errors ?? 0} / ${n.parity_errors ?? 0}`,
              status: Number(n.framing_errors || 0) + Number(n.parity_errors || 0) > 0 ? "warning" : "normal"
            }
          ),
          /* @__PURE__ */ a(
            F,
            {
              label: "Profile Mismatch",
              value: n.profile_mismatch ? "MISMATCH" : "OK",
              status: n.profile_mismatch ? "error" : "normal"
            }
          ),
          /* @__PURE__ */ a(
            F,
            {
              label: "Driver Lib",
              value: n.driver_lib || "MitsubishiCN105",
              title: n.driver_lib
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "p-3 rounded-lg bg-ha-card-subtle border border-ha-border/70 space-y-1.5", children: [
        /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 font-semibold text-teal-400 border-b border-ha-border/60 pb-1.5 text-xs", children: [
          /* @__PURE__ */ a(Ee, { className: "h-3.5 w-3.5" }),
          /* @__PURE__ */ a("span", { children: "Network & HA Bindings" })
        ] }),
        /* @__PURE__ */ a("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ a(
            F,
            {
              label: "Host IP / Port",
              value: `${e.host}:6053`
            }
          ),
          /* @__PURE__ */ a(
            F,
            {
              label: "OTA Stream Port",
              value: e.ota_port || 3232
            }
          ),
          /* @__PURE__ */ a(
            F,
            {
              label: "Wi-Fi RSSI",
              value: n.wifi_rssi ? `${n.wifi_rssi} dBm` : "N/A"
            }
          ),
          /* @__PURE__ */ a(
            F,
            {
              label: "Config Entry ID",
              value: e.entry_id,
              title: e.entry_id,
              status: "muted"
            }
          ),
          /* @__PURE__ */ a(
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
}, wn = ({
  node: e,
  isExpanded: t,
  selectedBrand: r,
  selectedVersion: o,
  isSubmitting: n,
  errorMessage: s,
  onToggle: i,
  onBrandChange: l,
  onVersionChange: c,
  onFlash: d
}) => {
  const p = V((x) => x.setActiveModal), u = V((x) => x.cancelFlash), h = V((x) => x.focusNode), m = V((x) => x.probeNode), [b, g] = q.useState(!1);
  q.useEffect(() => {
    if (!b) return;
    const x = e.node_id || e.entry_id;
    return m(e.entry_id), h(x), () => {
      h(null);
    };
  }, [b, e.node_id, e.entry_id, h, m]);
  const _ = Pr(e), C = e.is_online !== !1, { hasUpdate: f } = Ct(e), k = !!(_.hasAlert || e.ota_state === "failed" || e.action_state === "failed");
  return /* @__PURE__ */ a(
    ke,
    {
      padding: "none",
      className: `mb-4 transition-all ${t || b ? "overflow-visible" : "overflow-hidden"}`,
      children: [
        b && /* @__PURE__ */ a(
          Kr,
          {
            node: e,
            onClose: () => g(!1)
          }
        ),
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
                    children: /* @__PURE__ */ a(St, { className: "h-4 w-4 text-ha-muted" })
                  }
                ),
                /* @__PURE__ */ a(
                  jr,
                  {
                    isOnline: C,
                    hasUpdate: f,
                    hasError: k
                  }
                ),
                /* @__PURE__ */ a("div", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ a("div", { className: "text-sm sm:text-base font-semibold text-ha-text truncate", children: e.name || "OpenHVAC" }),
                  /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-ha-muted mt-0.5 font-mono", children: [
                    /* @__PURE__ */ a("span", { className: "text-ha-text font-sans", children: e.area || "Unassigned" }),
                    /* @__PURE__ */ a("span", { children: "•" }),
                    /* @__PURE__ */ a("span", { className: "text-ha-muted", children: [
                      e.host,
                      !C && " (Offline)"
                    ] }),
                    e.serial_number && /* @__PURE__ */ a(z, { children: [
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
                e.ota_in_progress && /* @__PURE__ */ a(cn, { progress: e.ota_progress }),
                /* @__PURE__ */ a(tn, { isAuthentic: !0 }),
                /* @__PURE__ */ a(
                  "button",
                  {
                    type: "button",
                    onClick: (x) => {
                      x.stopPropagation(), g(!b);
                    },
                    className: `p-1.5 rounded-lg border transition ${b ? "bg-amber-500/20 text-amber-300 border-amber-500/50" : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-border/40 hover:text-ha-text"}`,
                    title: "Toggle Live Hardware & Telemetry Inspector",
                    children: /* @__PURE__ */ a(he, { className: "h-4 w-4" })
                  }
                )
              ] })
            ]
          }
        ),
        t && /* @__PURE__ */ a("div", { className: "p-3.5 sm:p-5 pt-3 border-t border-ha-border bg-ha-bg/60 space-y-4 sm:space-y-5 overflow-visible animate-in fade-in-50 duration-150", children: [
          /* @__PURE__ */ a("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-ha-border", children: [
            /* @__PURE__ */ a("div", { className: "grid grid-cols-2 gap-2 sm:flex sm:items-center sm:gap-2.5 w-full sm:w-auto", children: [
              /* @__PURE__ */ a(
                D,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (x) => {
                    x.stopPropagation(), p("restart", e);
                  },
                  className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center justify-center gap-2",
                  children: [
                    /* @__PURE__ */ a(Dr, { className: "h-4 w-4 text-amber-400 shrink-0" }),
                    /* @__PURE__ */ a("span", { className: "truncate", children: "Restart" })
                  ]
                }
              ),
              /* @__PURE__ */ a(
                D,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (x) => {
                    x.stopPropagation(), p("rollback", e);
                  },
                  className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center justify-center gap-2",
                  children: [
                    /* @__PURE__ */ a(Vo, { className: "h-4 w-4 text-sky-400 shrink-0" }),
                    /* @__PURE__ */ a("span", { className: "truncate", children: "Slot Rollback" })
                  ]
                }
              ),
              /* @__PURE__ */ a(
                D,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (x) => {
                    x.stopPropagation(), p("changelog", e, o);
                  },
                  className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center justify-center gap-2",
                  children: [
                    /* @__PURE__ */ a(we, { className: "h-4 w-4 text-ha-muted shrink-0" }),
                    /* @__PURE__ */ a("span", { className: "truncate", children: "Changelog" })
                  ]
                }
              ),
              /* @__PURE__ */ a(
                D,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (x) => {
                    x.stopPropagation(), p("terminal", e);
                  },
                  className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center justify-center gap-2",
                  title: "Open live on-demand diagnostic stream and bus sniffer",
                  children: [
                    /* @__PURE__ */ a(ht, { className: "h-4 w-4 text-emerald-400 shrink-0" }),
                    /* @__PURE__ */ a("span", { className: "truncate", children: "Live Terminal" })
                  ]
                }
              )
            ] }),
            e.ota_in_progress && /* @__PURE__ */ a(
              D,
              {
                variant: "destructive",
                size: "sm",
                onClick: (x) => {
                  x.stopPropagation(), u(e.entry_id);
                },
                className: "h-10 sm:h-9 px-3 text-xs sm:text-sm bg-rose-600/20 text-rose-300 border border-rose-500/30 hover:bg-rose-600/40 flex items-center justify-center gap-1.5 w-full sm:w-auto",
                children: [
                  /* @__PURE__ */ a(po, { className: "h-4 w-4" }),
                  /* @__PURE__ */ a("span", { children: "Cancel OTA" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ a(
              Be,
              {
                icon: /* @__PURE__ */ a(he, { className: "h-4 w-4 text-sky-400" }),
                title: "Hardware & Bus Diagnostics",
                className: "mb-3"
              }
            ),
            /* @__PURE__ */ a(pn, { node: e })
          ] }),
          /* @__PURE__ */ a("div", { className: "pt-3 border-t border-ha-border overflow-visible", children: /* @__PURE__ */ a(
            Gr,
            {
              id: e.node_id,
              currentBrand: e.brand,
              currentVersion: e.installed_version,
              latestVersion: e.latest_version,
              availableBrands: e.available_brands || [e.brand],
              availableBrandDescriptors: e.available_brand_descriptors,
              availableVersions: e.available_versions || [e.installed_version],
              brandAvailableVersions: e.brand_available_versions,
              isOnline: C,
              isFlashing: e.ota_in_progress,
              progress: e.ota_progress,
              statusMessage: e.status_message,
              selectedBrand: r,
              selectedVersion: o,
              isSubmitting: n,
              errorMessage: s,
              onBrandChange: (x) => l(e.node_id, x),
              onVersionChange: (x) => c(e.node_id, x),
              onFlash: () => d(e),
              onViewChangelog: (x) => p("changelog", e, x)
            }
          ) })
        ] })
      ]
    }
  );
}, kn = ({ candidates: e }) => {
  const t = V((l) => l.adoptCandidate), [r, o] = U(null), [n, s] = U(/* @__PURE__ */ new Set());
  if (!e || e.length === 0) return null;
  const i = async (l) => {
    o(l.entry_id);
    try {
      await t(l.entry_id) && s((d) => /* @__PURE__ */ new Set([...d, l.entry_id]));
    } finally {
      o(null);
    }
  };
  return /* @__PURE__ */ a("div", { className: "mb-6 space-y-2", children: e.map((l) => {
    const c = r === l.entry_id, d = n.has(l.entry_id);
    return /* @__PURE__ */ a(
      Ur,
      {
        variant: "warning",
        icon: /* @__PURE__ */ a("div", { className: "p-2 rounded-lg bg-amber-500/20 text-amber-400", children: /* @__PURE__ */ a(At, { className: "h-4 w-4" }) }),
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
          D,
          {
            size: "sm",
            disabled: c || d,
            onClick: () => i(l),
            className: "text-xs bg-amber-600 hover:bg-amber-500 text-white shrink-0 font-medium flex items-center gap-1.5",
            children: [
              c ? /* @__PURE__ */ a(de, { className: "h-3.5 w-3.5 animate-spin" }) : d ? /* @__PURE__ */ a(ye, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
              /* @__PURE__ */ a("span", { children: d ? "Adopted" : c ? "Adopting..." : "Adopt into LinkerLabs" })
            ]
          }
        )
      },
      l.entry_id
    );
  }) });
}, Ft = qe({}), Pt = ({ open: e, onOpenChange: t, children: r }) => /* @__PURE__ */ a(Ft.Provider, { value: { open: e, onOpenChange: t }, children: r }), Zr = I(({ className: e, ...t }, r) => {
  const { onOpenChange: o } = te(Ft);
  return /* @__PURE__ */ a(
    "div",
    {
      ref: r,
      onClick: () => o?.(!1),
      className: O(
        "fixed inset-0 z-50 bg-black/80 backdrop-blur-xs transition-opacity animate-in fade-in duration-150",
        e
      ),
      ...t
    }
  );
});
Zr.displayName = "DialogOverlay";
const Ke = I(({ className: e, children: t, ...r }, o) => {
  const { open: n, onOpenChange: s } = te(Ft), i = Oa();
  if (G(() => {
    if (!n) return;
    const c = (d) => {
      d.key === "Escape" && s?.(!1);
    };
    return window.addEventListener("keydown", c), () => window.removeEventListener("keydown", c);
  }, [n, s]), !n) return null;
  const l = /* @__PURE__ */ a("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4", children: [
    /* @__PURE__ */ a(Zr, {}),
    /* @__PURE__ */ a(
      "div",
      {
        ref: o,
        role: "dialog",
        "aria-modal": "true",
        className: O(
          "relative z-50 grid w-full max-w-lg gap-4 border border-slate-800 bg-slate-900 p-6 shadow-2xl rounded-xl animate-in zoom-in-95 fade-in duration-150",
          e
        ),
        ...r,
        children: [
          t,
          /* @__PURE__ */ a(
            "button",
            {
              onClick: () => s?.(!1),
              className: "absolute right-4 top-4 rounded-sm text-slate-400 hover:text-white transition-opacity focus:outline-none",
              children: [
                /* @__PURE__ */ a(Or, { className: "h-4 w-4" }),
                /* @__PURE__ */ a("span", { className: "sr-only", children: "Close" })
              ]
            }
          )
        ]
      }
    )
  ] });
  return i ? yr(l, i) : l;
});
Ke.displayName = "DialogContent";
const Ze = ({
  className: e,
  ...t
}) => /* @__PURE__ */ a(
  "div",
  {
    className: O(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      e
    ),
    ...t
  }
);
Ze.displayName = "DialogHeader";
const zt = ({
  className: e,
  ...t
}) => /* @__PURE__ */ a(
  "div",
  {
    className: O(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      e
    ),
    ...t
  }
);
zt.displayName = "DialogFooter";
const Ye = I(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "h2",
  {
    ref: r,
    className: O(
      "text-lg font-semibold leading-none tracking-tight text-foreground",
      e
    ),
    ...t
  }
));
Ye.displayName = "DialogTitle";
const Qe = I(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "p",
  {
    ref: r,
    className: O("text-sm text-muted-foreground", e),
    ...t
  }
));
Qe.displayName = "DialogDescription";
const er = ({
  open: e,
  onClose: t,
  title: r,
  description: o,
  icon: n,
  iconContainerClass: s = "bg-amber-500/10 text-amber-400 border border-amber-500/20",
  confirmLabel: i,
  confirmingLabel: l,
  confirmedLabel: c,
  confirmButtonClass: d = "bg-amber-600 hover:bg-amber-500 text-white",
  onConfirm: p
}) => {
  const [u, h] = U(!1), [m, b] = U(!1), g = () => {
    u || (b(!1), t());
  }, _ = async () => {
    h(!0);
    try {
      await p(), b(!0), setTimeout(() => {
        g();
      }, 1200);
    } finally {
      h(!1);
    }
  };
  return /* @__PURE__ */ a(Pt, { open: e, onOpenChange: g, children: /* @__PURE__ */ a(Ke, { className: "max-w-md bg-ha-card border border-ha-border text-ha-text rounded-xl shadow-2xl", children: [
    /* @__PURE__ */ a(Ze, { children: [
      /* @__PURE__ */ a(
        "div",
        {
          className: `h-10 w-10 rounded-xl flex items-center justify-center mb-2 ${s}`,
          children: n
        }
      ),
      /* @__PURE__ */ a(Ye, { className: "text-base font-semibold text-ha-text", children: r }),
      /* @__PURE__ */ a(Qe, { className: "text-xs text-ha-muted pt-1 leading-relaxed", children: o })
    ] }),
    /* @__PURE__ */ a(zt, { className: "mt-4 gap-2", children: [
      /* @__PURE__ */ a(
        D,
        {
          variant: "outline",
          size: "sm",
          disabled: u,
          onClick: g,
          className: "text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ a(
        D,
        {
          size: "sm",
          disabled: u || m,
          onClick: _,
          className: `text-xs font-medium flex items-center gap-1.5 transition-colors ${d}`,
          children: [
            u ? /* @__PURE__ */ a(de, { className: "h-3.5 w-3.5 animate-spin" }) : m ? /* @__PURE__ */ a(ye, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
            /* @__PURE__ */ a("span", { children: m ? c : u ? l : i })
          ]
        }
      )
    ] })
  ] }) });
};
var Nn = { "": ["<em>", "</em>"], _: ["<strong>", "</strong>"], "*": ["<strong>", "</strong>"], "~": ["<s>", "</s>"], "\n": ["<br />"], " ": ["<br />"], "-": ["<hr />"] };
function tr(e) {
  return e.replace(RegExp("^" + (e.match(/^(\t| )+/) || "")[0], "gm"), "");
}
function _e(e) {
  return (e + "").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function ft(e, t) {
  var r, o, n, s, i, l = /((?:^|\n+)(?:\n---+|\* \*(?: \*)+)\n)|(?:^``` *(\w*)\n([\s\S]*?)\n```$)|((?:(?:^|\n+)(?:\t|  {2,}).+)+\n*)|((?:(?:^|\n)([>*+-]|\d+\.)\s+.*)+)|(?:!\[([^\]]*?)\]\(([^)]+?)\))|(\[)|(\](?:\(([^)]+?)\))?)|(?:(?:^|\n+)([^\s].*)\n(-{3,}|={3,})(?:\n+|$))|(?:(?:^|\n+)(#{1,6})\s*(.+)(?:\n+|$))|(?:`([^`].*?)`)|(  \n\n*|\n{2,}|__|\*\*|[_*]|~~)/gm, c = [], d = "", p = t || {}, u = 0;
  function h(b) {
    var g = Nn[b[1] || ""], _ = c[c.length - 1] == b;
    return g ? g[1] ? (_ ? c.pop() : c.push(b), g[0 | _]) : g[0] : b;
  }
  function m() {
    for (var b = ""; c.length; ) b += h(c[c.length - 1]);
    return b;
  }
  for (e = e.replace(/^\[(.+?)\]:\s*(.+)$/gm, function(b, g, _) {
    return p[g.toLowerCase()] = _, "";
  }).replace(/^\n+|\n+$/g, ""); n = l.exec(e); ) o = e.substring(u, n.index), u = l.lastIndex, r = n[0], o.match(/[^\\](\\\\)*\\$/) || ((i = n[3] || n[4]) ? r = '<pre class="code ' + (n[4] ? "poetry" : n[2].toLowerCase()) + '"><code' + (n[2] ? ' class="language-' + n[2].toLowerCase() + '"' : "") + ">" + tr(_e(i).replace(/^\n+|\n+$/g, "")) + "</code></pre>" : (i = n[6]) ? (i.match(/\./) && (n[5] = n[5].replace(/^\d+/gm, "")), s = ft(tr(n[5].replace(/^\s*[>*+.-]/gm, ""))), i == ">" ? i = "blockquote" : (i = i.match(/\./) ? "ol" : "ul", s = s.replace(/^(.*)(\n|$)/gm, "<li>$1</li>")), r = "<" + i + ">" + s + "</" + i + ">") : n[8] ? r = '<img src="' + _e(n[8]) + '" alt="' + _e(n[7]) + '">' : n[10] ? (d = d.replace("<a>", '<a href="' + _e(n[11] || p[o.toLowerCase()]) + '">'), r = m() + "</a>") : n[9] ? r = "<a>" : n[12] || n[14] ? r = "<" + (i = "h" + (n[14] ? n[14].length : n[13] > "=" ? 1 : 2)) + ">" + ft(n[12] || n[15], p) + "</" + i + ">" : n[16] ? r = "<code>" + _e(n[16]) + "</code>" : (n[17] || n[1]) && (r = h(n[17] || "--"))), d += o, d += r;
  return (d + e.substring(u) + m()).replace(/^\n+|\n+$/g, "");
}
const Cn = () => {
  const {
    activeModal: e,
    setActiveModal: t,
    restartNode: r,
    rollbackNode: o,
    getReleaseNotes: n,
    selectedBrands: s,
    selectedVersions: i
  } = V(), [l, c] = U(!1), [d, p] = U(null), u = e.node, h = e.type !== null && u !== null, m = e.targetVersion || (u ? i[u.node_id] : void 0) || u?.latest_version || u?.installed_version, b = me(() => d ? ft(d) : "", [d]);
  G(() => {
    if (e.type === "changelog" && u) {
      c(!0);
      const _ = e.targetVersion || i[u.node_id] || u.latest_version || u.installed_version, C = s[u.node_id] || u.brand;
      n(_, C).then((f) => {
        p(
          f || "No release notes available for this version."
        );
      }).finally(() => c(!1));
    } else
      p(null);
  }, [
    e.type,
    e.targetVersion,
    u,
    i,
    s,
    n
  ]);
  const g = () => {
    t(null);
  };
  return !h || !u ? null : /* @__PURE__ */ a(z, { children: [
    /* @__PURE__ */ a(
      er,
      {
        open: e.type === "restart",
        onClose: g,
        icon: /* @__PURE__ */ a(Dr, { className: "h-5 w-5" }),
        iconContainerClass: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
        title: `Restart Controller (${u.mac_suffix})?`,
        description: /* @__PURE__ */ a(z, { children: [
          "This triggers a software reboot of ",
          /* @__PURE__ */ a("strong", { children: u.name }),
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
          await r(u.entry_id);
        }
      }
    ),
    /* @__PURE__ */ a(
      er,
      {
        open: e.type === "rollback",
        onClose: g,
        icon: /* @__PURE__ */ a(Ge, { className: "h-5 w-5" }),
        iconContainerClass: "bg-rose-500/10 text-rose-400 border border-rose-500/20",
        title: "Rollback Active Boot Partition?",
        description: /* @__PURE__ */ a(z, { children: [
          "The controller will immediately toggle its active partition from",
          " ",
          /* @__PURE__ */ a("span", { className: "font-mono text-sky-400 font-semibold", children: u.active_slot }),
          " ",
          "to the alternate slot",
          " ",
          /* @__PURE__ */ a("span", { className: "font-mono text-sky-400 font-semibold", children: u.active_slot === "ota_0" ? "ota_1" : "ota_0" }),
          ". Use this if a recent firmware or brand change resulted in communication errors."
        ] }),
        confirmLabel: "Execute Rollback",
        confirmingLabel: "Toggling Slot...",
        confirmedLabel: "Partition Toggled",
        confirmButtonClass: "bg-rose-600 hover:bg-rose-500 text-white",
        onConfirm: async () => {
          await o(u.entry_id);
        }
      }
    ),
    e.type === "changelog" && /* @__PURE__ */ a(Pt, { open: !0, onOpenChange: g, children: /* @__PURE__ */ a(Ke, { className: "max-w-xl bg-ha-card border border-ha-border text-ha-text max-h-[80vh] flex flex-col rounded-xl shadow-2xl", children: [
      /* @__PURE__ */ a(Ze, { children: [
        /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ a(we, { className: "h-5 w-5 text-sky-400" }),
          /* @__PURE__ */ a(Ye, { className: "text-base text-ha-text font-semibold flex items-center gap-2", children: [
            /* @__PURE__ */ a("span", { children: "Firmware Changelog" }),
            m && /* @__PURE__ */ a("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-400 border border-sky-500/30 font-medium", children: m })
          ] })
        ] }),
        /* @__PURE__ */ a(Qe, { className: "text-xs text-ha-muted mt-1", children: "Official release notes and differential update summary from GitHub Releases." })
      ] }),
      /* @__PURE__ */ a("div", { className: "flex-1 overflow-y-auto my-3 p-4 rounded-lg bg-ha-bg border border-ha-border text-xs text-ha-text leading-relaxed select-text shadow-inner [&_h1]:text-sm [&_h1]:font-bold [&_h1]:text-ha-text [&_h1]:mb-2.5 [&_h2]:text-xs [&_h2]:font-bold [&_h2]:text-sky-400 [&_h2]:mt-3.5 [&_h2]:mb-1.5 [&_h3]:text-xs [&_h3]:font-semibold [&_h3]:text-ha-text [&_h3]:mt-2.5 [&_p]:mb-2 [&_p]:text-ha-muted [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-2 [&_ul]:space-y-1 [&_li]:text-ha-muted [&_li]:text-xs [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:bg-ha-card [&_code]:text-amber-300 [&_code]:font-mono [&_code]:text-[11px] [&_pre]:p-3 [&_pre]:rounded-lg [&_pre]:bg-slate-900/80 [&_pre]:border [&_pre]:border-ha-border/60 [&_pre]:overflow-x-auto [&_pre]:my-2 [&_a]:text-sky-400 [&_a]:underline [&_strong]:text-ha-text [&_strong]:font-semibold", children: l ? /* @__PURE__ */ a("div", { className: "flex items-center justify-center p-8 gap-2 text-ha-muted", children: [
        /* @__PURE__ */ a(de, { className: "h-4 w-4 animate-spin text-sky-400" }),
        /* @__PURE__ */ a("span", { children: "Loading release notes..." })
      ] }) : d ? /* @__PURE__ */ a("div", { dangerouslySetInnerHTML: { __html: b } }) : /* @__PURE__ */ a("span", { className: "text-ha-muted italic", children: "No release notes available for this version." }) }),
      /* @__PURE__ */ a(zt, { children: /* @__PURE__ */ a(
        D,
        {
          variant: "outline",
          size: "sm",
          onClick: g,
          className: "text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text",
          children: "Close"
        }
      ) })
    ] }) })
  ] });
};
function Sn(e = /* @__PURE__ */ new Date()) {
  const t = (r, o = 2) => String(r).padStart(o, "0");
  return `${t(e.getHours())}:${t(e.getMinutes())}:${t(e.getSeconds())}.${t(e.getMilliseconds(), 3)}`;
}
const $n = () => {
  const { activeModal: e, setActiveModal: t, subscribeTerminal: r, sendTerminalData: o } = V(), n = e.type === "terminal" ? e.node : null, s = e.type === "terminal" && n !== null, [i, l] = U([]), [c, d] = U("connecting"), [p, u] = U(""), [h, m] = U(!0), [b, g] = U(!1), [_, C] = U(""), [f, k] = U(!1), x = be(null);
  G(() => {
    if (!s || !n) return;
    l([]), d("connecting"), u("");
    let w, A = !0;
    return r(
      n.entry_id,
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
      A ? w = $ : $();
    }), () => {
      A = !1, w && w();
    };
  }, [s, n, r]), G(() => {
    h && x.current && (x.current.scrollTop = x.current.scrollHeight);
  }, [i, h]);
  const y = () => {
    if (!x.current) return;
    const { scrollTop: w, scrollHeight: A, clientHeight: $ } = x.current, M = A - w - $ < 40;
    M !== h && m(M);
  }, H = () => {
    t(null);
  }, P = () => {
    if (i.length === 0) return;
    const w = i.map((A) => `[${A.timestamp}] ${A.text}`).join(`
`);
    navigator.clipboard.writeText(w), g(!0), setTimeout(() => g(!1), 2e3);
  }, R = () => {
    l([]);
  }, j = wt(
    async (w) => {
      const A = (w ?? _).trim();
      if (!(!A || !n || f)) {
        k(!0);
        try {
          const $ = Sn();
          l((M) => [
            ...M.slice(-499),
            { timestamp: $, text: `> ${A}`, level: "tx" }
          ]), await o(n.entry_id, A), w || C("");
        } finally {
          k(!1);
        }
      }
    },
    [_, n, f, o]
  );
  return !s || !n ? null : /* @__PURE__ */ a(Pt, { open: !0, onOpenChange: H, children: /* @__PURE__ */ a(Ke, { className: "max-w-4xl max-h-[92vh] flex flex-col p-4 sm:p-6 bg-slate-950 border border-slate-800 text-slate-100 rounded-xl shadow-2xl", children: [
    /* @__PURE__ */ a(Ze, { className: "border-b border-slate-800 pb-3", children: /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ a("div", { className: "h-9 w-9 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center", children: /* @__PURE__ */ a(ht, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ a(Ye, { className: "text-base text-white font-semibold flex items-center gap-2", children: [
            /* @__PURE__ */ a("span", { children: "Diagnostic Stream" }),
            /* @__PURE__ */ a("span", { className: "font-mono text-xs font-normal text-slate-400", children: [
              "(",
              n.name || "OpenHVAC",
              " • ",
              n.host,
              ":8888)"
            ] })
          ] }),
          /* @__PURE__ */ a(Qe, { className: "text-xs text-slate-400 mt-0.5", children: "On-demand raw diagnostic TCP stream and RS-485/UART bus monitor" })
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "flex items-center gap-2 pr-6", children: [
        /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono border border-slate-800 bg-slate-900", children: [
          c === "connected" && /* @__PURE__ */ a(z, { children: [
            /* @__PURE__ */ a("span", { className: "relative flex h-2 w-2", children: [
              /* @__PURE__ */ a("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }),
              /* @__PURE__ */ a("span", { className: "relative inline-flex rounded-full h-2 w-2 bg-emerald-500" })
            ] }),
            /* @__PURE__ */ a("span", { className: "text-emerald-400", children: "Online (8888)" })
          ] }),
          (c === "connecting" || c === "reconnecting") && /* @__PURE__ */ a(z, { children: [
            /* @__PURE__ */ a(de, { className: "h-3 w-3 animate-spin text-amber-400" }),
            /* @__PURE__ */ a("span", { className: "text-amber-400 capitalize", children: [
              c,
              "..."
            ] })
          ] }),
          c === "disconnected" && /* @__PURE__ */ a(z, { children: [
            /* @__PURE__ */ a(Jt, { className: "h-2 w-2 text-slate-500" }),
            /* @__PURE__ */ a("span", { className: "text-slate-400", children: "Disconnected" })
          ] }),
          c === "error" && /* @__PURE__ */ a(z, { children: [
            /* @__PURE__ */ a(Jt, { className: "h-2 w-2 text-rose-500" }),
            /* @__PURE__ */ a("span", { className: "text-rose-400", title: p, children: "Error" })
          ] })
        ] }),
        /* @__PURE__ */ a(
          D,
          {
            variant: "outline",
            size: "sm",
            onClick: P,
            disabled: i.length === 0,
            className: "h-8 px-2.5 text-xs border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800 flex items-center gap-1.5",
            title: "Copy console logs to clipboard",
            children: b ? /* @__PURE__ */ a(z, { children: [
              /* @__PURE__ */ a(ye, { className: "h-3.5 w-3.5 text-emerald-400" }),
              /* @__PURE__ */ a("span", { className: "text-emerald-400", children: "Copied" })
            ] }) : /* @__PURE__ */ a(z, { children: [
              /* @__PURE__ */ a(Er, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ a("span", { children: "Copy" })
            ] })
          }
        ),
        /* @__PURE__ */ a(
          D,
          {
            variant: "outline",
            size: "sm",
            onClick: R,
            disabled: i.length === 0,
            className: "h-8 px-2.5 text-xs border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800 flex items-center gap-1.5",
            title: "Clear terminal buffer",
            children: [
              /* @__PURE__ */ a(Zo, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ a("span", { children: "Clear" })
            ]
          }
        ),
        /* @__PURE__ */ a(
          D,
          {
            variant: "outline",
            size: "sm",
            onClick: () => m((w) => !w),
            className: `h-8 px-2.5 text-xs border-slate-800 flex items-center gap-1.5 ${h ? "bg-slate-800 text-sky-400 border-sky-500/30" : "bg-slate-900 text-slate-400 hover:bg-slate-800"}`,
            title: "Toggle sticky auto-scroll",
            children: [
              /* @__PURE__ */ a(co, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ a("span", { children: h ? "Follow ON" : "Follow OFF" })
            ]
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ a(
      "div",
      {
        ref: x,
        onScroll: y,
        className: "my-3 flex-1 overflow-y-auto max-h-[58vh] min-h-[360px] bg-[#070a10] border border-slate-800/80 rounded-lg p-3 font-mono text-xs leading-relaxed select-text shadow-inner",
        children: i.length === 0 ? /* @__PURE__ */ a("div", { className: "h-full flex flex-col items-center justify-center text-slate-500 py-16", children: c === "connecting" ? /* @__PURE__ */ a(z, { children: [
          /* @__PURE__ */ a(de, { className: "h-6 w-6 animate-spin text-amber-400 mb-2" }),
          /* @__PURE__ */ a("p", { children: [
            "Connecting to ",
            n.host,
            ":8888..."
          ] }),
          /* @__PURE__ */ a("p", { className: "text-[11px] text-slate-600 mt-1", children: "Opening raw TCP diagnostic stream socket on demand" })
        ] }) : /* @__PURE__ */ a(z, { children: [
          /* @__PURE__ */ a(ht, { className: "h-8 w-8 text-slate-600 mb-2" }),
          /* @__PURE__ */ a("p", { children: "Stream connected. Awaiting HVAC frames or telemetry..." })
        ] }) }) : /* @__PURE__ */ a("div", { className: "space-y-0.5", children: i.map((w, A) => {
          let $ = "text-slate-300";
          return w.level === "rx" ? $ = "text-emerald-400" : w.level === "tx" ? $ = "text-cyan-400" : w.level === "error" ? $ = "text-rose-400 font-semibold" : w.level === "warn" ? $ = "text-amber-400" : w.level === "system" && ($ = "text-purple-400"), /* @__PURE__ */ a(
            "div",
            {
              className: "flex items-start gap-2 py-0.5 hover:bg-slate-900/50 rounded px-1",
              children: [
                /* @__PURE__ */ a("span", { className: "text-slate-600 select-none shrink-0 font-mono text-[11px]", children: w.timestamp }),
                /* @__PURE__ */ a("span", { className: `break-all ${$}`, children: w.text })
              ]
            },
            A
          );
        }) })
      }
    ),
    /* @__PURE__ */ a("div", { className: "pt-2 border-t border-slate-800 space-y-2", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center gap-2 text-xs", children: [
        /* @__PURE__ */ a("span", { className: "text-slate-500 select-none", children: "Quick commands:" }),
        /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            onClick: () => j("status"),
            className: "px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 font-mono text-[11px] transition-colors",
            children: "status"
          }
        ),
        /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            onClick: () => j("reboot"),
            className: "px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 font-mono text-[11px] transition-colors",
            children: "reboot"
          }
        ),
        /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            onClick: () => j("info"),
            className: "px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 font-mono text-[11px] transition-colors",
            children: "info"
          }
        )
      ] }),
      /* @__PURE__ */ a(
        "form",
        {
          onSubmit: (w) => {
            w.preventDefault(), j();
          },
          className: "flex items-center gap-2",
          children: [
            /* @__PURE__ */ a("div", { className: "relative flex-1", children: [
              /* @__PURE__ */ a("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 font-mono text-sm select-none", children: ">" }),
              /* @__PURE__ */ a(
                "input",
                {
                  type: "text",
                  value: _,
                  onChange: (w) => C(w.target.value),
                  placeholder: "Type command or packet bytes (e.g. status) and press Enter...",
                  disabled: c !== "connected" || f,
                  className: "w-full pl-7 pr-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 disabled:opacity-50"
                }
              )
            ] }),
            /* @__PURE__ */ a(
              D,
              {
                type: "submit",
                size: "sm",
                disabled: c !== "connected" || !_.trim() || f,
                className: "h-9 px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium rounded-lg flex items-center gap-1.5",
                children: [
                  f ? /* @__PURE__ */ a(de, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ a(qo, { className: "h-3.5 w-3.5" }),
                  /* @__PURE__ */ a("span", { children: "Send" })
                ]
              }
            )
          ]
        }
      )
    ] })
  ] }) });
}, Yr = ({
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
), An = () => {
  const {
    hass: e,
    fleetNodes: t,
    unmanagedCandidates: r,
    isRefreshing: o,
    expandedNodes: n,
    searchQuery: s,
    filterStatus: i,
    selectedBrands: l,
    selectedVersions: c,
    submitting: d,
    errors: p,
    setSearchQuery: u,
    setFilterStatus: h,
    expandAll: m,
    collapseAll: b,
    subscribeFleet: g,
    refreshFleet: _,
    probeNode: C,
    toggleAccordion: f,
    setSelectedBrand: k,
    setSelectedVersion: x,
    flashNode: y,
    batchFlash: H,
    mockAllUpdatesAvailable: P,
    toggleMockAllUpdates: R
  } = V(), j = be(null);
  G(() => {
    let v;
    return g().then((T) => {
      v = T;
    }), C(), () => {
      v && v();
    };
  }, [g, C]), G(() => {
    const v = j.current;
    if (!v) return;
    let T = v.querySelector("ha-menu-button");
    T || (T = document.createElement("ha-menu-button"), v.appendChild(T)), e && (T.hass = e);
  }, [e]);
  const w = me(() => {
    const v = s.toLowerCase().trim();
    return t.filter((T) => {
      if (i === "online" && T.is_online === !1 || i === "offline" && T.is_online !== !1 || i === "outdated" && !Yt(T, void 0, P))
        return !1;
      if (v) {
        const Z = (T.name || "").toLowerCase().includes(v), J = (T.area || "").toLowerCase().includes(v), Xe = (T.host || "").toLowerCase().includes(v), Je = (T.mac || "").toLowerCase().includes(v), ge = (T.brand || "").toLowerCase().includes(v), et = (T.mac_suffix || "").toLowerCase().includes(v);
        return Z || J || Xe || Je || ge || et;
      }
      return !0;
    });
  }, [t, s, i, P]), A = t.length, $ = t.filter((v) => v.is_online !== !1).length, M = A - $, X = t.filter(
    (v) => Yt(v, void 0, P)
  ).length, K = t.length > 0 && n.size === t.length;
  return /* @__PURE__ */ a("div", { className: "h-full w-full flex flex-col bg-ha-bg text-ha-text font-sans selection:bg-sky-500/30 overflow-hidden", children: [
    /* @__PURE__ */ a(Cn, {}),
    /* @__PURE__ */ a($n, {}),
    /* @__PURE__ */ a("header", { className: "shrink-0 flex items-center justify-between border-b border-ha-border bg-ha-card px-4 sm:px-6 lg:px-8 py-3.5 shadow-sm z-10", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center gap-3.5", children: [
        /* @__PURE__ */ a(
          "div",
          {
            ref: j,
            className: "flex items-center md:hidden"
          }
        ),
        /* @__PURE__ */ a("div", { className: "h-10 w-10 rounded-xl bg-ha-card-subtle border border-ha-border flex items-center justify-center p-2 shrink-0 shadow-inner", children: /* @__PURE__ */ a(Yr, { className: "h-5 w-auto" }) }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ a("h1", { className: "text-lg sm:text-xl font-bold text-ha-text tracking-tight", children: "LinkerLabs Firmware Supervisory" }),
          /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted hidden sm:block", children: "OpenHVAC controller fleet & differential firmware manager" })
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "flex items-center gap-2.5", children: [
        X > 0 && /* @__PURE__ */ a(
          D,
          {
            size: "sm",
            onClick: () => H(),
            className: "hidden md:flex text-sm bg-amber-600 hover:bg-amber-500 text-white font-medium items-center gap-2 h-9 px-3.5",
            children: [
              /* @__PURE__ */ a($t, { className: "h-4 w-4" }),
              /* @__PURE__ */ a("span", { children: [
                "Update All (",
                X,
                ")"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ a(
          D,
          {
            variant: "outline",
            size: "sm",
            disabled: o,
            onClick: () => _(),
            className: "flex items-center gap-2 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle h-9 px-3.5",
            children: [
              /* @__PURE__ */ a(
                Br,
                {
                  className: `h-4 w-4 text-sky-400 ${o ? "animate-spin" : ""}`
                }
              ),
              /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: o ? "Checking Fleet..." : "Refresh" })
            ]
          }
        ),
        /* @__PURE__ */ a(
          D,
          {
            variant: "outline",
            size: "sm",
            onClick: () => R(),
            className: `flex items-center gap-1.5 text-xs border h-9 px-3 transition ${P ? "bg-amber-500/20 text-amber-300 border-amber-500/50" : "border-ha-border bg-ha-card text-ha-muted hover:text-ha-text"}`,
            title: "Dev: Simulate pending updates on all entities for cosmetic testing",
            children: [
              /* @__PURE__ */ a(ho, { className: "h-4 w-4 text-amber-400" }),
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
      /* @__PURE__ */ a(yn, {}),
      /* @__PURE__ */ a(kn, { candidates: r }),
      /* @__PURE__ */ a(
        ke,
        {
          padding: "sm",
          className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3",
          children: [
            /* @__PURE__ */ a("div", { className: "relative flex-1 min-w-[220px]", children: [
              /* @__PURE__ */ a(jo, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ha-muted" }),
              /* @__PURE__ */ a(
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
            /* @__PURE__ */ a("div", { className: "flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 select-none", children: [
              /* @__PURE__ */ a(
                Ae,
                {
                  id: "all",
                  label: "All",
                  count: A,
                  active: i === "all",
                  onClick: h
                }
              ),
              /* @__PURE__ */ a(
                Ae,
                {
                  id: "outdated",
                  label: "Updates",
                  count: X,
                  active: i === "outdated",
                  onClick: h
                }
              ),
              /* @__PURE__ */ a(
                Ae,
                {
                  id: "online",
                  label: "Online",
                  count: $,
                  active: i === "online",
                  onClick: h
                }
              ),
              /* @__PURE__ */ a(
                Ae,
                {
                  id: "offline",
                  label: "Offline",
                  count: M,
                  active: i === "offline",
                  onClick: h
                }
              ),
              /* @__PURE__ */ a("div", { className: "h-5 w-px bg-ha-border mx-1 shrink-0" }),
              /* @__PURE__ */ a(
                D,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: K ? b : m,
                  className: "h-8 px-2.5 text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-white shrink-0 flex items-center gap-1.5",
                  children: K ? /* @__PURE__ */ a(z, { children: [
                    /* @__PURE__ */ a(vo, { className: "h-4 w-4" }),
                    /* @__PURE__ */ a("span", { className: "hidden md:inline", children: "Collapse" })
                  ] }) : /* @__PURE__ */ a(z, { children: [
                    /* @__PURE__ */ a(St, { className: "h-4 w-4" }),
                    /* @__PURE__ */ a("span", { className: "hidden md:inline", children: "Expand" })
                  ] })
                }
              )
            ] })
          ]
        }
      ),
      w.length === 0 ? /* @__PURE__ */ a("div", { className: "text-center py-16 border border-dashed border-ha-border rounded-xl bg-ha-card/40 p-8", children: [
        /* @__PURE__ */ a(We, { className: "h-10 w-10 text-ha-muted mx-auto mb-3 opacity-50" }),
        /* @__PURE__ */ a("p", { className: "text-base font-medium text-ha-text", children: "No matching OpenHVAC controllers found" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted mt-1", children: "Try adjusting your search query or filter status." })
      ] }) : /* @__PURE__ */ a("div", { className: "space-y-4", children: w.map((v) => /* @__PURE__ */ a(
        wn,
        {
          node: v,
          isExpanded: n.has(v.node_id),
          selectedBrand: l[v.node_id] || v.brand,
          selectedVersion: c[v.node_id] || v.latest_version || v.installed_version,
          isSubmitting: !!d[v.node_id],
          errorMessage: p[v.node_id],
          onToggle: f,
          onBrandChange: k,
          onVersionChange: x,
          onFlash: y
        },
        v.node_id
      )) })
    ] })
  ] });
}, Qr = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}.\\!container{width:100%!important}.container{width:100%}@media(min-width:640px){.\\!container{max-width:640px!important}.container{max-width:640px}}@media(min-width:768px){.\\!container{max-width:768px!important}.container{max-width:768px}}@media(min-width:1024px){.\\!container{max-width:1024px!important}.container{max-width:1024px}}@media(min-width:1280px){.\\!container{max-width:1280px!important}.container{max-width:1280px}}@media(min-width:1536px){.\\!container{max-width:1536px!important}.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.inset-0{inset:0}.left-0{left:0}.left-3{left:.75rem}.left-3\\.5{left:.875rem}.right-2\\.5{right:.625rem}.right-4{right:1rem}.top-1\\/2{top:50%}.top-4{top:1rem}.top-full{top:100%}.z-10{z-index:10}.z-50{z-index:50}.col-span-2{grid-column:span 2 / span 2}.m-0{margin:0}.m-2{margin:.5rem}.-mx-1{margin-left:-.25rem;margin-right:-.25rem}.mx-1{margin-left:.25rem;margin-right:.25rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-3{margin-top:.75rem;margin-bottom:.75rem}.mb-0\\.5{margin-bottom:.125rem}.mb-1{margin-bottom:.25rem}.mb-1\\.5{margin-bottom:.375rem}.mb-2{margin-bottom:.5rem}.mb-2\\.5{margin-bottom:.625rem}.mb-3{margin-bottom:.75rem}.mb-4{margin-bottom:1rem}.mb-6{margin-bottom:1.5rem}.ml-1\\.5{margin-left:.375rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.mr-1{margin-right:.25rem}.mr-1\\.5{margin-right:.375rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-1\\.5{margin-top:.375rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.block{display:block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.h-10{height:2.5rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-7{height:1.75rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-full{height:100%}.h-px{height:1px}.max-h-64{max-height:16rem}.max-h-\\[58vh\\]{max-height:58vh}.max-h-\\[80vh\\]{max-height:80vh}.max-h-\\[92vh\\]{max-height:92vh}.min-h-\\[360px\\]{min-height:360px}.min-h-full{min-height:100%}.min-h-screen{min-height:100vh}.w-10{width:2.5rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-5{width:1.25rem}.w-6{width:1.5rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-auto{width:auto}.w-full{width:100%}.w-px{width:1px}.min-w-0{min-width:0px}.min-w-\\[220px\\]{min-width:220px}.min-w-\\[8rem\\]{min-width:8rem}.max-w-4xl{max-width:56rem}.max-w-\\[65\\%\\]{max-width:65%}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-xl{max-width:36rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-not-allowed{cursor:not-allowed}.cursor-pointer{cursor:pointer}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-text{-webkit-user-select:text;-moz-user-select:text;user-select:text}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.items-baseline{align-items:baseline}.items-stretch{align-items:stretch}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-3\\.5{gap:.875rem}.gap-4{gap:1rem}.gap-x-4{-moz-column-gap:1rem;column-gap:1rem}.gap-y-1{row-gap:.25rem}.space-y-0\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.125rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.125rem * var(--tw-space-y-reverse))}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-2\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.625rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.625rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-3\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.875rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.875rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.self-start{align-self:flex-start}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overflow-x-hidden{overflow-x:hidden}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre-wrap{white-space:pre-wrap}.break-all{word-break:break-all}.rounded{border-radius:.25rem}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-sm{border-radius:calc(var(--radius) - 4px)}.rounded-xl{border-radius:.75rem}.rounded-t-xl{border-top-left-radius:.75rem;border-top-right-radius:.75rem}.border{border-width:1px}.border-b{border-bottom-width:1px}.border-b-2{border-bottom-width:2px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-amber-500\\/20{border-color:#f59e0b33}.border-amber-500\\/30{border-color:#f59e0b4d}.border-amber-500\\/40{border-color:#f59e0b66}.border-amber-500\\/50{border-color:#f59e0b80}.border-border{border-color:var(--ha-card-border)}.border-cyan-500\\/30{border-color:#06b6d44d}.border-emerald-500\\/20{border-color:#10b98133}.border-emerald-500\\/30{border-color:#10b9814d}.border-fuchsia-500\\/25{border-color:#d946ef40}.border-fuchsia-500\\/30{border-color:#d946ef4d}.border-ha-border{border-color:var(--ha-card-border)}.border-indigo-500\\/30{border-color:#6366f14d}.border-purple-500\\/20{border-color:#a855f733}.border-rose-500\\/20{border-color:#f43f5e33}.border-rose-500\\/30{border-color:#f43f5e4d}.border-rose-900\\/50{border-color:#88133780}.border-sky-500\\/25{border-color:#0ea5e940}.border-sky-500\\/30{border-color:#0ea5e94d}.border-sky-500\\/40{border-color:#0ea5e966}.border-slate-400\\/40{border-color:#94a3b866}.border-slate-500\\/20{border-color:#64748b33}.border-slate-700{--tw-border-opacity: 1;border-color:rgb(51 65 85 / var(--tw-border-opacity, 1))}.border-slate-700\\/50{border-color:#33415580}.border-slate-700\\/60{border-color:#33415599}.border-slate-800{--tw-border-opacity: 1;border-color:rgb(30 41 59 / var(--tw-border-opacity, 1))}.border-slate-800\\/80{border-color:#1e293bcc}.border-transparent{border-color:transparent}.border-violet-500\\/30{border-color:#8b5cf64d}.bg-\\[\\#070a10\\]{--tw-bg-opacity: 1;background-color:rgb(7 10 16 / var(--tw-bg-opacity, 1))}.bg-amber-400{--tw-bg-opacity: 1;background-color:rgb(251 191 36 / var(--tw-bg-opacity, 1))}.bg-amber-500{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.bg-amber-500\\/10{background-color:#f59e0b1a}.bg-amber-500\\/15{background-color:#f59e0b26}.bg-amber-500\\/20{background-color:#f59e0b33}.bg-amber-600{--tw-bg-opacity: 1;background-color:rgb(217 119 6 / var(--tw-bg-opacity, 1))}.bg-black\\/80{background-color:#000c}.bg-card{background-color:var(--ha-card)}.bg-cyan-500\\/10{background-color:#06b6d41a}.bg-destructive{background-color:var(--ha-error)}.bg-emerald-400{--tw-bg-opacity: 1;background-color:rgb(52 211 153 / var(--tw-bg-opacity, 1))}.bg-emerald-500{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.bg-emerald-500\\/10{background-color:#10b9811a}.bg-emerald-500\\/15{background-color:#10b98126}.bg-emerald-600{--tw-bg-opacity: 1;background-color:rgb(5 150 105 / var(--tw-bg-opacity, 1))}.bg-fuchsia-500\\/10{background-color:#d946ef1a}.bg-fuchsia-500\\/15{background-color:#d946ef26}.bg-ha-bg{background-color:var(--ha-bg)}.bg-ha-border{background-color:var(--ha-card-border)}.bg-ha-card{background-color:var(--ha-card)}.bg-ha-card-subtle{background-color:var(--ha-card-subtle)}.bg-indigo-500\\/10{background-color:#6366f11a}.bg-primary{background-color:var(--ha-primary)}.bg-purple-500\\/10{background-color:#a855f71a}.bg-rose-400{--tw-bg-opacity: 1;background-color:rgb(251 113 133 / var(--tw-bg-opacity, 1))}.bg-rose-500{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.bg-rose-500\\/10{background-color:#f43f5e1a}.bg-rose-500\\/20{background-color:#f43f5e33}.bg-rose-600{--tw-bg-opacity: 1;background-color:rgb(225 29 72 / var(--tw-bg-opacity, 1))}.bg-rose-600\\/20{background-color:#e11d4833}.bg-rose-950\\/40{background-color:#4c051966}.bg-rose-950\\/60{background-color:#4c051999}.bg-secondary{background-color:var(--ha-card-subtle)}.bg-sky-400{--tw-bg-opacity: 1;background-color:rgb(56 189 248 / var(--tw-bg-opacity, 1))}.bg-sky-500{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.bg-sky-500\\/10{background-color:#0ea5e91a}.bg-sky-500\\/15{background-color:#0ea5e926}.bg-sky-600{--tw-bg-opacity: 1;background-color:rgb(2 132 199 / var(--tw-bg-opacity, 1))}.bg-slate-500{--tw-bg-opacity: 1;background-color:rgb(100 116 139 / var(--tw-bg-opacity, 1))}.bg-slate-500\\/10{background-color:#64748b1a}.bg-slate-500\\/80{background-color:#64748bcc}.bg-slate-800{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.bg-slate-800\\/80{background-color:#1e293bcc}.bg-slate-900{--tw-bg-opacity: 1;background-color:rgb(15 23 42 / var(--tw-bg-opacity, 1))}.bg-slate-900\\/90{background-color:#0f172ae6}.bg-slate-950{--tw-bg-opacity: 1;background-color:rgb(2 6 23 / var(--tw-bg-opacity, 1))}.bg-transparent{background-color:transparent}.bg-violet-500\\/10{background-color:#8b5cf61a}.bg-white\\/20{background-color:#fff3}.bg-gradient-to-br{background-image:linear-gradient(to bottom right,var(--tw-gradient-stops))}.bg-gradient-to-r{background-image:linear-gradient(to right,var(--tw-gradient-stops))}.from-amber-500\\/10{--tw-gradient-from: rgb(245 158 11 / .1) var(--tw-gradient-from-position);--tw-gradient-to: rgb(245 158 11 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.from-amber-600{--tw-gradient-from: #d97706 var(--tw-gradient-from-position);--tw-gradient-to: rgb(217 119 6 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.from-fuchsia-700{--tw-gradient-from: #a21caf var(--tw-gradient-from-position);--tw-gradient-to: rgb(162 28 175 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.from-sky-500{--tw-gradient-from: #0ea5e9 var(--tw-gradient-from-position);--tw-gradient-to: rgb(14 165 233 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.via-ha-card{--tw-gradient-to: rgb(255 255 255 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--ha-card) var(--tw-gradient-via-position), var(--tw-gradient-to)}.to-amber-500{--tw-gradient-to: #f59e0b var(--tw-gradient-to-position)}.to-blue-600{--tw-gradient-to: #2563eb var(--tw-gradient-to-position)}.to-ha-card{--tw-gradient-to: var(--ha-card) var(--tw-gradient-to-position)}.to-sky-600{--tw-gradient-to: #0284c7 var(--tw-gradient-to-position)}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1{padding:.25rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-2\\.5{padding:.625rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-6{padding:1.5rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-8{padding-left:2rem;padding-right:2rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-16{padding-top:4rem;padding-bottom:4rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-3\\.5{padding-top:.875rem;padding-bottom:.875rem}.pb-1{padding-bottom:.25rem}.pb-1\\.5{padding-bottom:.375rem}.pb-24{padding-bottom:6rem}.pb-3{padding-bottom:.75rem}.pl-10{padding-left:2.5rem}.pl-3{padding-left:.75rem}.pl-7{padding-left:1.75rem}.pr-3{padding-right:.75rem}.pr-3\\.5{padding-right:.875rem}.pr-6{padding-right:1.5rem}.pr-8{padding-right:2rem}.pt-0{padding-top:0}.pt-0\\.5{padding-top:.125rem}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.font-sans{font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-base{font-size:1rem;line-height:1.5rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xs{font-size:.75rem;line-height:1rem}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.capitalize{text-transform:capitalize}.italic{font-style:italic}.leading-none{line-height:1}.leading-relaxed{line-height:1.625}.leading-tight{line-height:1.25}.tracking-tight{letter-spacing:-.025em}.tracking-wide{letter-spacing:.025em}.tracking-wider{letter-spacing:.05em}.text-amber-100{--tw-text-opacity: 1;color:rgb(254 243 199 / var(--tw-text-opacity, 1))}.text-amber-200{--tw-text-opacity: 1;color:rgb(253 230 138 / var(--tw-text-opacity, 1))}.text-amber-300{--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.text-amber-400{--tw-text-opacity: 1;color:rgb(251 191 36 / var(--tw-text-opacity, 1))}.text-card-foreground{color:var(--ha-text-primary)}.text-cyan-400{--tw-text-opacity: 1;color:rgb(34 211 238 / var(--tw-text-opacity, 1))}.text-destructive-foreground{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.text-emerald-300{--tw-text-opacity: 1;color:rgb(110 231 183 / var(--tw-text-opacity, 1))}.text-emerald-400{--tw-text-opacity: 1;color:rgb(52 211 153 / var(--tw-text-opacity, 1))}.text-foreground{color:var(--ha-text-primary)}.text-fuchsia-300{--tw-text-opacity: 1;color:rgb(240 171 252 / var(--tw-text-opacity, 1))}.text-fuchsia-400{--tw-text-opacity: 1;color:rgb(232 121 249 / var(--tw-text-opacity, 1))}.text-fuchsia-400\\/80{color:#e879f9cc}.text-ha-muted{color:var(--ha-text-secondary)}.text-ha-text{color:var(--ha-text-primary)}.text-indigo-300{--tw-text-opacity: 1;color:rgb(165 180 252 / var(--tw-text-opacity, 1))}.text-muted-foreground{color:var(--ha-text-secondary)}.text-primary{color:var(--ha-primary)}.text-primary-foreground{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.text-purple-300{--tw-text-opacity: 1;color:rgb(216 180 254 / var(--tw-text-opacity, 1))}.text-purple-400{--tw-text-opacity: 1;color:rgb(192 132 252 / var(--tw-text-opacity, 1))}.text-rose-200{--tw-text-opacity: 1;color:rgb(254 205 211 / var(--tw-text-opacity, 1))}.text-rose-300{--tw-text-opacity: 1;color:rgb(253 164 175 / var(--tw-text-opacity, 1))}.text-rose-300\\/80{color:#fda4afcc}.text-rose-400{--tw-text-opacity: 1;color:rgb(251 113 133 / var(--tw-text-opacity, 1))}.text-rose-400\\/60{color:#fb718599}.text-rose-500{--tw-text-opacity: 1;color:rgb(244 63 94 / var(--tw-text-opacity, 1))}.text-secondary-foreground{color:var(--ha-text-primary)}.text-sky-300{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.text-sky-400{--tw-text-opacity: 1;color:rgb(56 189 248 / var(--tw-text-opacity, 1))}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-300{--tw-text-opacity: 1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-slate-600{--tw-text-opacity: 1;color:rgb(71 85 105 / var(--tw-text-opacity, 1))}.text-teal-400{--tw-text-opacity: 1;color:rgb(45 212 191 / var(--tw-text-opacity, 1))}.text-violet-300{--tw-text-opacity: 1;color:rgb(196 181 253 / var(--tw-text-opacity, 1))}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline{text-decoration-line:underline}.underline-offset-2{text-underline-offset:2px}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-75{opacity:.75}.opacity-90{opacity:.9}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-inner{--tw-shadow: inset 0 2px 4px 0 rgb(0 0 0 / .05);--tw-shadow-colored: inset 0 2px 4px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-xl{--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-amber-500\\/50{--tw-shadow-color: rgb(245 158 11 / .5);--tw-shadow: var(--tw-shadow-colored)}.shadow-emerald-500\\/50{--tw-shadow-color: rgb(16 185 129 / .5);--tw-shadow: var(--tw-shadow-colored)}.shadow-rose-500\\/50{--tw-shadow-color: rgb(244 63 94 / .5);--tw-shadow: var(--tw-shadow-colored)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-100{transition-duration:.1s}.duration-150{transition-duration:.15s}.duration-200{transition-duration:.2s}.duration-300{transition-duration:.3s}@keyframes enter{0%{opacity:var(--tw-enter-opacity, 1);transform:translate3d(var(--tw-enter-translate-x, 0),var(--tw-enter-translate-y, 0),0) scale3d(var(--tw-enter-scale, 1),var(--tw-enter-scale, 1),var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity, 1);transform:translate3d(var(--tw-exit-translate-x, 0),var(--tw-exit-translate-y, 0),0) scale3d(var(--tw-exit-scale, 1),var(--tw-exit-scale, 1),var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))}}.animate-in{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.fade-in{--tw-enter-opacity: 0}.fade-in-50{--tw-enter-opacity: .5}.zoom-in-95{--tw-enter-scale: .95}.slide-in-from-top-2{--tw-enter-translate-y: -.5rem}.duration-100{animation-duration:.1s}.duration-150{animation-duration:.15s}.duration-200{animation-duration:.2s}.duration-300{animation-duration:.3s}.running{animation-play-state:running}:host{display:block;box-sizing:border-box}:host(openhvac-panel){display:flex;flex-direction:column;width:100%;height:100%;height:100dvh;overflow:hidden;box-sizing:border-box}:host(openhvac-card){display:block;width:100%;box-sizing:border-box}:host,:root,.ha-react-app-root,.ha-react-portal-root,.openhvac-scope,#ha-portal-root{--radius: .5rem;--ha-bg: var(--primary-background-color, #0b0f19);--ha-card: var(--card-background-color, var(--ha-card-background, #111827));--ha-card-subtle: var(--secondary-background-color, #1a2234);--ha-card-border: var(--divider-color, rgba(255, 255, 255, .12));--ha-primary: var(--primary-color, #0284c7);--ha-text-primary: var(--primary-text-color, #f3f4f6);--ha-text-secondary: var(--secondary-text-color, #9ca3af);--ha-success: var(--success-color, #10b981);--ha-warning: var(--warning-color, #f59e0b);--ha-error: var(--error-color, #ef4444);font-size:14px;line-height:1.5;font-family:var(--ha-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif);color:var(--ha-text-primary);background-color:var(--ha-bg)}.ha-react-app-root{width:100%;min-height:100%;box-sizing:border-box}:host(openhvac-panel) .ha-react-app-root{height:100%;display:flex;flex-direction:column;overflow:hidden}*,*:before,*:after{box-sizing:border-box}:host,.ha-react-app-root,main{scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.22) transparent}::-webkit-scrollbar{width:8px;height:8px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#fff3;border-radius:4px}::-webkit-scrollbar-thumb:hover{background:#ffffff61}.selection\\:bg-sky-500 *::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500 *::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30 *::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30 *::selection{background-color:#0ea5e94d}.selection\\:text-white *::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white *::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:bg-sky-500::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30::selection{background-color:#0ea5e94d}.selection\\:text-white::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.placeholder\\:text-slate-600::-moz-placeholder{--tw-text-opacity: 1;color:rgb(71 85 105 / var(--tw-text-opacity, 1))}.placeholder\\:text-slate-600::placeholder{--tw-text-opacity: 1;color:rgb(71 85 105 / var(--tw-text-opacity, 1))}.hover\\:border-ha-border:hover{border-color:var(--ha-card-border)}.hover\\:bg-accent:hover{background-color:var(--ha-card-subtle)}.hover\\:bg-amber-500:hover{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.hover\\:bg-amber-500\\/30:hover{background-color:#f59e0b4d}.hover\\:bg-emerald-500:hover{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.hover\\:bg-ha-card-subtle:hover{background-color:var(--ha-card-subtle)}.hover\\:bg-rose-500:hover{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.hover\\:bg-rose-500\\/30:hover{background-color:#f43f5e4d}.hover\\:bg-rose-600\\/40:hover{background-color:#e11d4866}.hover\\:bg-sky-500:hover{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-700:hover{--tw-bg-opacity: 1;background-color:rgb(51 65 85 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800:hover{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800\\/40:hover{background-color:#1e293b66}.hover\\:bg-slate-900\\/50:hover{background-color:#0f172a80}.hover\\:from-amber-500:hover{--tw-gradient-from: #f59e0b var(--tw-gradient-from-position);--tw-gradient-to: rgb(245 158 11 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.hover\\:from-fuchsia-600:hover{--tw-gradient-from: #c026d3 var(--tw-gradient-from-position);--tw-gradient-to: rgb(192 38 211 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.hover\\:from-sky-400:hover{--tw-gradient-from: #38bdf8 var(--tw-gradient-from-position);--tw-gradient-to: rgb(56 189 248 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.hover\\:to-amber-400:hover{--tw-gradient-to: #fbbf24 var(--tw-gradient-to-position)}.hover\\:to-blue-500:hover{--tw-gradient-to: #3b82f6 var(--tw-gradient-to-position)}.hover\\:to-sky-500:hover{--tw-gradient-to: #0ea5e9 var(--tw-gradient-to-position)}.hover\\:text-accent-foreground:hover,.hover\\:text-ha-text:hover{color:var(--ha-text-primary)}.hover\\:text-sky-300:hover{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.hover\\:text-white:hover{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:opacity-90:hover{opacity:.9}.focus\\:border-emerald-500\\/50:focus{border-color:#10b98180}.focus\\:border-sky-400:focus{--tw-border-opacity: 1;border-color:rgb(56 189 248 / var(--tw-border-opacity, 1))}.focus\\:border-sky-500\\/50:focus{border-color:#0ea5e980}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-1:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-emerald-500\\/30:focus{--tw-ring-color: rgb(16 185 129 / .3)}.focus\\:ring-ring:focus{--tw-ring-color: var(--ha-primary)}.focus\\:ring-sky-500:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(14 165 233 / var(--tw-ring-opacity, 1))}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-1:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-color: var(--ha-primary)}.active\\:bg-rose-500\\/40:active{background-color:#f43f5e66}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-50:disabled{opacity:.5}@media(min-width:640px){.sm\\:col-span-1{grid-column:span 1 / span 1}.sm\\:col-span-3{grid-column:span 3 / span 3}.sm\\:mt-0{margin-top:0}.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:flex{display:flex}.sm\\:inline-flex{display:inline-flex}.sm\\:hidden{display:none}.sm\\:h-11{height:2.75rem}.sm\\:h-3\\.5{height:.875rem}.sm\\:h-6{height:1.5rem}.sm\\:h-9{height:2.25rem}.sm\\:w-11{width:2.75rem}.sm\\:w-3\\.5{width:.875rem}.sm\\:w-6{width:1.5rem}.sm\\:w-auto{width:auto}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:gap-2{gap:.5rem}.sm\\:gap-2\\.5{gap:.625rem}.sm\\:gap-3{gap:.75rem}.sm\\:gap-3\\.5{gap:.875rem}.sm\\:gap-4{gap:1rem}.sm\\:space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.sm\\:self-center{align-self:center}.sm\\:rounded-xl{border-radius:.75rem}.sm\\:p-2{padding:.5rem}.sm\\:p-3{padding:.75rem}.sm\\:p-4{padding:1rem}.sm\\:p-5{padding:1.25rem}.sm\\:p-6{padding:1.5rem}.sm\\:px-2\\.5{padding-left:.625rem;padding-right:.625rem}.sm\\:px-3\\.5{padding-left:.875rem;padding-right:.875rem}.sm\\:px-6{padding-left:1.5rem;padding-right:1.5rem}.sm\\:py-1{padding-top:.25rem;padding-bottom:.25rem}.sm\\:pb-0{padding-bottom:0}.sm\\:pb-32{padding-bottom:8rem}.sm\\:pt-0{padding-top:0}.sm\\:text-left{text-align:left}.sm\\:text-\\[11px\\]{font-size:11px}.sm\\:text-base{font-size:1rem;line-height:1.5rem}.sm\\:text-sm{font-size:.875rem;line-height:1.25rem}.sm\\:text-xl{font-size:1.25rem;line-height:1.75rem}.sm\\:text-xs{font-size:.75rem;line-height:1rem}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}.md\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.md\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.md\\:grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}.md\\:flex-row{flex-direction:row}.md\\:items-center{align-items:center}}@media(min-width:1024px){.lg\\:inline{display:inline}.lg\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.lg\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.lg\\:p-8{padding:2rem}.lg\\:px-8{padding-left:2rem;padding-right:2rem}}.\\[\\&_a\\]\\:text-sky-400 a{--tw-text-opacity: 1;color:rgb(56 189 248 / var(--tw-text-opacity, 1))}.\\[\\&_a\\]\\:underline a{text-decoration-line:underline}.\\[\\&_code\\]\\:rounded code{border-radius:.25rem}.\\[\\&_code\\]\\:bg-ha-card code{background-color:var(--ha-card)}.\\[\\&_code\\]\\:px-1\\.5 code{padding-left:.375rem;padding-right:.375rem}.\\[\\&_code\\]\\:py-0\\.5 code{padding-top:.125rem;padding-bottom:.125rem}.\\[\\&_code\\]\\:font-mono code{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.\\[\\&_code\\]\\:text-\\[11px\\] code{font-size:11px}.\\[\\&_code\\]\\:text-amber-300 code{--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.\\[\\&_h1\\]\\:mb-2\\.5 h1{margin-bottom:.625rem}.\\[\\&_h1\\]\\:text-sm h1{font-size:.875rem;line-height:1.25rem}.\\[\\&_h1\\]\\:font-bold h1{font-weight:700}.\\[\\&_h1\\]\\:text-ha-text h1{color:var(--ha-text-primary)}.\\[\\&_h2\\]\\:mb-1\\.5 h2{margin-bottom:.375rem}.\\[\\&_h2\\]\\:mt-3\\.5 h2{margin-top:.875rem}.\\[\\&_h2\\]\\:text-xs h2{font-size:.75rem;line-height:1rem}.\\[\\&_h2\\]\\:font-bold h2{font-weight:700}.\\[\\&_h2\\]\\:text-sky-400 h2{--tw-text-opacity: 1;color:rgb(56 189 248 / var(--tw-text-opacity, 1))}.\\[\\&_h3\\]\\:mt-2\\.5 h3{margin-top:.625rem}.\\[\\&_h3\\]\\:text-xs h3{font-size:.75rem;line-height:1rem}.\\[\\&_h3\\]\\:font-semibold h3{font-weight:600}.\\[\\&_h3\\]\\:text-ha-text h3{color:var(--ha-text-primary)}.\\[\\&_li\\]\\:text-xs li{font-size:.75rem;line-height:1rem}.\\[\\&_li\\]\\:text-ha-muted li{color:var(--ha-text-secondary)}.\\[\\&_p\\]\\:mb-2 p{margin-bottom:.5rem}.\\[\\&_p\\]\\:text-ha-muted p{color:var(--ha-text-secondary)}.\\[\\&_pre\\]\\:my-2 pre{margin-top:.5rem;margin-bottom:.5rem}.\\[\\&_pre\\]\\:overflow-x-auto pre{overflow-x:auto}.\\[\\&_pre\\]\\:rounded-lg pre{border-radius:var(--radius)}.\\[\\&_pre\\]\\:border pre{border-width:1px}.\\[\\&_pre\\]\\:bg-slate-900\\/80 pre{background-color:#0f172acc}.\\[\\&_pre\\]\\:p-3 pre{padding:.75rem}.\\[\\&_strong\\]\\:font-semibold strong{font-weight:600}.\\[\\&_strong\\]\\:text-ha-text strong{color:var(--ha-text-primary)}.\\[\\&_ul\\]\\:mb-2 ul{margin-bottom:.5rem}.\\[\\&_ul\\]\\:list-disc ul{list-style-type:disc}.\\[\\&_ul\\]\\:space-y-1 ul>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.25rem * var(--tw-space-y-reverse))}.\\[\\&_ul\\]\\:pl-5 ul{padding-left:1.25rem}', Ln = Fr({
  component: An,
  styles: Qr,
  onHassChange: (e) => V.getState().setHass(e)
}), Mn = ({
  hass: e,
  config: t
}) => {
  const r = V((N) => N.hass), o = V((N) => N.selectedBrands), n = V((N) => N.selectedVersions), s = V((N) => N.submitting), i = V((N) => N.errors), l = V((N) => N.subscribeFleet), c = V((N) => N.setSelectedBrand), d = V((N) => N.setSelectedVersion), p = V((N) => N.fleetNodes), u = V((N) => N.flashNode), h = V((N) => N.flashEntity), m = V((N) => N.focusNode), b = V((N) => N.probeNode), [g, _] = q.useState(!1), C = e || r, f = q.useMemo(() => {
    if (p.length) {
      if (t?.mac) {
        const N = t.mac.replace(/[:-]/g, "").toLowerCase(), Y = p.find((Se) => Se.clean_mac.toLowerCase() === N);
        if (Y) return Y;
      }
      if (t?.entity) {
        const N = t.entity, Y = p.find(
          (Se) => Se.entry_id === N || N.includes(Se.clean_mac)
        );
        if (Y) return Y;
      }
      return p[0];
    }
  }, [p, t?.mac, t?.entity]), k = q.useMemo(() => {
    if (t?.entity) return t.entity;
    if (f) return f.node_id;
    if (C?.states) {
      const N = Object.keys(C.states).find(
        (Y) => Y.includes("openhvac") || Y.startsWith("sensor.openhvac_") || Y.startsWith("climate.openhvac_")
      );
      if (N) return N;
    }
  }, [t?.entity, f, C?.states]), x = k && C?.states ? C.states[k] : void 0, y = x?.attributes || {}, H = f ? f.node_id : k || "openhvac", P = f ? f.is_online !== !1 : !!(x && x.state !== "unavailable"), R = Math.min(
    Math.max(f ? f.ota_progress : y.update_percentage ?? 0, 0),
    100
  ), j = !!(f ? f.ota_in_progress || s[H] : y.in_progress || k && s[k]), w = (f ? f.brand : y.current_brand || "mitsubishi").toLowerCase(), A = (f ? f.installed_version : y.installed_version) || "v1.0.0", $ = (f ? f.latest_version : y.latest_version) || A, M = f ? `Rev ${f.board_rev}` : y.hw_revision || "Rev 1.0", X = f ? f.active_slot : y.active_partition || "ota_0", K = (f ? f.status_message : y.status_message) || (j ? `Flashing target partition (${R}%)...` : "Idle"), v = f && f.available_brands && f.available_brands.length > 0 ? f.available_brands : y.available_brands && y.available_brands.length > 0 ? y.available_brands : [w], T = f && f.available_versions && f.available_versions.length > 0 ? f.available_versions : y.available_versions && y.available_versions.length > 0 ? y.available_versions : [];
  if (G(() => {
    let N;
    return l().then((Y) => {
      N = Y;
    }), () => {
      N && N();
    };
  }, [l]), G(() => {
    if (!g) return;
    const N = f?.clean_mac || y.node_id || y.clean_mac;
    if (N)
      return b(f?.entry_id || y.entry_id || N), m(N), () => {
        m(null);
      };
  }, [g, f, y.node_id, y.clean_mac, y.entry_id, m, b]), G(() => {
    if (H) {
      if (!o[H] && v.length > 0) {
        const N = v.includes(w) ? w : v[0];
        c(H, N);
      }
      n[H] || d(H, $);
    }
  }, [
    H,
    o,
    n,
    v,
    T,
    w,
    $,
    c,
    d
  ]), !C)
    return /* @__PURE__ */ a("div", { className: "p-4 text-xs text-ha-muted", children: "Connecting to Home Assistant..." });
  if (!f && !x)
    return /* @__PURE__ */ a("div", { className: "p-4 text-xs text-ha-muted", children: "Searching for OpenHVAC controllers..." });
  const Z = o[H] || w, J = n[H] || $, Xe = !!s[H], Je = i[H], ge = t?.title || f?.name || y.device_name || (f?.mac_suffix ? `OpenHVAC — ${f.mac_suffix}` : "OpenHVAC"), et = [
    f?.serial_number || y.serial_number ? `SN: ${f?.serial_number || y.serial_number}` : "Firmware Manager",
    f?.area || y.area ? `Area: ${f?.area || y.area}` : null,
    f?.host || y.ip_address ? f?.host || y.ip_address : null
  ].filter(Boolean), Xr = () => {
    f ? u(f) : k && h(k, Z, J);
  }, { hasUpdate: Ce } = Ct(A, $), tt = q.useMemo(() => f || p.find(
    (N) => N.entry_id === y.entry_id || N.clean_mac === y.clean_mac || y.mac_suffix && N.mac_suffix === y.mac_suffix
  ) || {
    entry_id: k || "openhvac",
    node_id: y.node_id || k || "openhvac",
    name: ge,
    area: y.area || null,
    mac: y.mac || "N/A",
    clean_mac: y.clean_mac || "N/A",
    mac_suffix: y.mac_suffix || "",
    serial_number: y.serial_number || "",
    host: y.ip_address || "N/A",
    ota_port: 3232,
    model: y.model || "OPENHVAC",
    board_rev: M,
    brand: w,
    target_brand: Z,
    installed_version: A,
    latest_version: $,
    active_slot: X,
    available_brands: v,
    available_versions: T,
    is_online: P,
    ota_in_progress: j,
    ota_progress: R,
    status_message: K,
    is_verbose_debug: y.is_verbose_debug,
    telemetry_state: y.telemetry_state || (P ? "eco" : "off"),
    presence_state: y.presence_state || (P ? "online" : "offline"),
    last_seen: y.last_seen || null,
    advanced_telemetry: y.advanced_telemetry || {},
    ota_state: "idle",
    action_state: "idle"
  }, [
    f,
    p,
    y,
    k,
    ge,
    M,
    w,
    Z,
    A,
    $,
    X,
    v,
    T,
    P,
    j,
    R,
    K
  ]);
  return /* @__PURE__ */ a(ke, { padding: "default", className: "space-y-4 select-none overflow-hidden", children: [
    g && /* @__PURE__ */ a(
      Kr,
      {
        node: tt,
        onClose: () => _(!1)
      }
    ),
    /* @__PURE__ */ a(
      mn,
      {
        icon: /* @__PURE__ */ a("div", { className: "h-8 w-8 rounded-lg bg-ha-card-subtle border border-ha-border flex items-center justify-center p-1.5 shrink-0 shadow-inner", children: /* @__PURE__ */ a(Yr, { className: "h-4 w-auto" }) }),
        title: ge,
        subtitle: et.join(" • "),
        actions: /* @__PURE__ */ a(z, { children: [
          /* @__PURE__ */ a(dn, { rev: M }),
          /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              onClick: () => _(!g),
              className: `p-1.5 rounded-lg border transition ${g ? "bg-amber-500/20 text-amber-300 border-amber-500/50" : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-border/40 hover:text-ha-text"}`,
              title: "Toggle Live Hardware & Telemetry Inspector",
              children: /* @__PURE__ */ a(he, { className: "h-4 w-4" })
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center gap-1.5", children: [
      y.mac_suffix && /* @__PURE__ */ a("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60", children: [
        "SN: ",
        y.mac_suffix
      ] }),
      /* @__PURE__ */ a(
        rn,
        {
          isOnline: P,
          hasUpdate: Ce,
          hasError: tt?.ota_state === "failed" || tt?.action_state === "failed"
        }
      ),
      /* @__PURE__ */ a(an, { brand: w }),
      /* @__PURE__ */ a(ln, { slot: X }),
      /* @__PURE__ */ a(on, { version: A, hasUpdate: Ce }),
      Ce && y.release_scope && /* @__PURE__ */ a(nn, { scope: y.release_scope }),
      Ce && y.is_prerelease && /* @__PURE__ */ a(sn, {}),
      /* @__PURE__ */ a("span", { className: "text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 font-medium", children: [
        /* @__PURE__ */ a(ut, { className: "h-3 w-3" }),
        " CRC-32 OK"
      ] })
    ] }),
    /* @__PURE__ */ a(
      Gr,
      {
        id: H,
        currentBrand: w,
        currentVersion: A,
        latestVersion: $,
        availableBrands: v,
        availableBrandDescriptors: f?.available_brand_descriptors || y.available_brand_descriptors,
        availableVersions: T,
        brandAvailableVersions: f?.brand_available_versions || y.brand_available_versions,
        isOnline: P,
        isFlashing: j,
        progress: R,
        statusMessage: K,
        selectedBrand: Z,
        selectedVersion: J,
        isSubmitting: Xe,
        errorMessage: Je,
        onBrandChange: (N) => c(H, N),
        onVersionChange: (N) => d(H, N),
        onFlash: Xr,
        buttonLabel: "Flash Engine via LAN",
        compact: !0
      }
    )
  ] });
}, Fn = Fr({
  component: Mn,
  styles: Qr,
  cardSize: 4,
  getStubConfig: (e, t) => {
    if (t && t.length > 0) {
      const r = t.find(
        (o) => o.includes("openhvac") || o.startsWith("sensor.openhvac_")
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
  customElements.get("openhvac-card") || customElements.define("openhvac-card", Fn);
} catch {
}
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", Ln);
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
  Ua as HassErrorBoundary,
  Fn as OpenHVACCard,
  Ln as OpenHVACPanel,
  Mr as PortalContext,
  ja as PortalProvider,
  Ia as adoptStylesheet,
  qa as createAdoptedStylesheet,
  Fr as createHassElement,
  Oa as usePortalContainer
};
