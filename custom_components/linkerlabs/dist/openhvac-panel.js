var E, or, le, Et, it, lr, et, cr, Kt, Dt, dr, ht = Symbol.for("pv"), st = {}, ot = [], In = /^m(i|n|o|s|text|space)$/, mt = Array.isArray, pt = ot.slice, ce = Object.assign;
function we(e) {
  e && e.parentNode && e.remove();
}
function Se(e, t, r) {
  var n, i, s, o = {}, l = arguments.length;
  for (s in t) s == "key" ? n = t[s] : s == "ref" && typeof e != "function" ? i = t[s] : o[s] = t[s];
  return l > 2 && (o.children = l > 3 ? pt.call(arguments, 2) : r), xe(e, o, n, i, null);
}
function zn(e, t, r) {
  var n, i, s, o = ce({}, e.props), l = arguments.length;
  for (s in t) s == "key" ? n = t[s] : s == "ref" && typeof e.type != "function" ? i = t[s] : o[s] = t[s];
  return l > 2 && (o.children = l > 3 ? pt.call(arguments, 2) : r), xe(e.type, o, n !== void 0 ? n : e.key, i !== void 0 ? i : e.ref, null);
}
function xe(e, t, r, n, i) {
  var s = { type: e, props: t, key: r, ref: n, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: ht, __v: i || ++or, __i: -1, __u: 0 };
  return !i && E.vnode && E.vnode(s), s;
}
function Bn() {
  return { current: null };
}
function $(e) {
  return e.children;
}
function ne(e, t) {
  this.props = e, this.context = t, this.__g = 0;
}
function de(e, t) {
  if (t == null) return e.__ && de(e.__, e.__i + 1);
  for (var r; t < e.__k.length; t++) if ((r = e.__k[t]) && r.__e) return r.__e;
  return typeof e.type != "function" || e.props.__P ? null : de(e);
}
function Un(e) {
  var t, r = e.__v, n = r.__e, i = [], s = [], o = e.__P;
  o && ((t = ce({ constructor: ht }, r)).__v = r.__v + 1, E.vnode && E.vnode(t), Xt(o, t, r, e.__n, o.namespaceURI, 32 & r.__u ? [n] : null, i, n || de(r), 32 & r.__u, s), t.__v = r.__v, t.__.__k[t.__i] = t, gr(i, t, s), r.__ = r.__e = null, t.__e != n && ur(t));
}
function ur(e) {
  if ((e = e.__) && e.__c && !e.props.__P) return e.__e = null, e.__k.some(function(t) {
    return t && (e.__e = t.__e);
  }), ur(e);
}
function Ot(e) {
  (8 & e.__g || (e.__g |= 8, le.push(e), it++)) && Et == E.debounceRendering || ((Et = E.debounceRendering) || queueMicrotask)(hr);
}
function hr() {
  try {
    for (var e, t = 1; le.length; ) le.length > t && le.sort(lr), e = le.shift(), t = le.length, 8 & e.__g && Un(e);
  } finally {
    (it = le.length) && (Et || queueMicrotask)(hr);
  }
}
function mr(e, t, r, n, i, s, o, l, c, u, d) {
  var m, p, h, f, g, b, v = n.__k || ot, y = t.length;
  for (c = Wn(r, t, v, c, y), m = 0; m < y; m++) (h = r.__k[m]) != null && (p = ~h.__i && v[h.__i] || st, h.__i = m, b = Xt(e, h, p, i, s, o, l, c, u, d), f = h.__e, (p.ref != h.ref || 8 & p.__u) && (p.ref && Jt(p.ref, null, h, p), h.ref && d.push(h.ref, h.__c || f, h)), g = g || f, 4 & h.__u ? (c = pr(h, c, e, !p.__v), p.__e && (p.__e = null)) : typeof h.type == "function" && b !== void 0 ? c = b : f && (c = f.nextSibling), h.__u &= -21);
  return r.__e = g, c;
}
function Wn(e, t, r, n, i) {
  var s, o, l, c, u, d, m, p, h, f = r.length, g = f, b = 0, v = 0, y = e.__k = Array(i);
  for (s = 0; s < i; s++) (o = t[s]) != null && typeof o != "boolean" && typeof o != "function" ? (typeof o != "object" || o.constructor === String ? o = y[s] = xe(null, o) : mt(o) ? o = y[s] = xe($, { children: o }) : o.constructor === ht && o.__b ? o = y[s] = xe(o.type, o.props, o.key, o.ref, o.__v) : y[s] = o, c = s + b, o.__ = e, o.__b = e.__b + 1, l = null, ~(u = o.__i = jn(o, r, c, g)) && (g--, (l = r[u]) && (l.__u |= 2)), l && l.__v ? (o.__u |= 16, u == c - 1 ? b-- : u == c + 1 ? b++ : u != c && (u > c ? b-- : b++, v = 1)) : (~u || (i > f ? b-- : i < f && b++), typeof o.type != "function" && (o.__u |= 4))) : y[s] = null;
  if (v) {
    for (d = [], m = [], s = 0; s < i; s++) if ((o = y[s]) && 16 & o.__u) {
      for (b = 0, p = d.length; b < p; ) d[h = b + p >> 1] < o.__i ? b = h + 1 : p = h;
      d[b] = o.__i, m[s] = b + 1;
    }
    for (b = d.length; s--; ) m[s] && (m[s] == b ? b-- : y[s].__u |= 4);
  }
  if (g) for (s = 0; s < f; s++) !(l = r[s]) || 2 & l.__u || (l.__e == n && (n = de(l)), Qt(l, l));
  return n;
}
function pr(e, t, r, n) {
  var i, s, o, l;
  if (typeof e.type == "function") {
    if (e.props.__P) return t;
    if (i = e.__k) for (s = 0; s < i.length; s++) i[s] && (i[s].__ = e, t = pr(i[s], t, r, !1));
    return t;
  }
  for (t && !t.parentNode && (t = de(e)) && !t.parentNode && (t = null), o = e.__e, l = t; l && l.nodeType == 8; ) l = l.nextSibling;
  for (o != l && (!n && r.moveBefore && o.parentNode ? r.moveBefore(o, t) : r.insertBefore(o, t || null)), t = o; (t = t && t.nextSibling) && t.nodeType == 8 && !t.data.startsWith("$s"); ) ;
  return t;
}
function ye(e, t) {
  return t = t || [], e != null && typeof e != "boolean" && (mt(e) ? e.some(function(r) {
    ye(r, t);
  }) : t.push(e)), t;
}
function jn(e, t, r, n) {
  var i, s = e.key, o = e.type, l = t[r], c = l && !(2 & l.__u);
  if (l === null && s == null || c && s == l.key && o == l.type) return r;
  if (n > (c ? 1 : 0)) {
    for (i = r - 1; i >= 0; i--) if ((l = t[i]) && !(2 & l.__u) && s == l.key && o == l.type) return i;
    for (i = r + 1; i < t.length; i++) if ((l = t[i]) && !(2 & l.__u) && s == l.key && o == l.type) return i;
  }
  return -1;
}
function xa(e, t, r) {
  r == null && (r = ""), t[0] == "-" ? e.setProperty(t, r) : e[t] = r;
}
function Xe(e, t, r, n, i) {
  var s, o;
  if (t == "style") if (typeof r == "string") e.style.cssText = r;
  else {
    if (typeof n == "string" && (e.style.cssText = n = ""), n) for (t in n) r && t in r || xa(e.style, t);
    if (r) for (t in r) n && r[t] == n[t] || xa(e.style, t, r[t]);
  }
  else if (t[0] == "o" && t[1] == "n") typeof r != "function" && (r = null), typeof n != "function" && (n = null), (e.__e || (e.__e = {}))[t] = r, r && n || (o = Dt[t] || (Dt[t] = Zn(t)), (e.__a || (e.__a = {}))[t] = Kt, s = t != (t = t.replace(cr, "$1")), (t = t.slice(2))[0] < "a" && (t = t.toLowerCase()), r ? e.addEventListener(t, o, s) : e.removeEventListener(t, o, s));
  else {
    if (i == "http://www.w3.org/2000/svg") t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
    else if (t != "width" && t != "height" && t != "href" && t != "list" && t != "form" && t != "tabIndex" && t != "download" && t != "rowSpan" && t != "colSpan" && t != "role" && t != "popover" && t in e) try {
      return void (e[t] = r ?? "");
    } catch {
    }
    if (typeof r == "function") return;
    r == null || r === !1 && t[4] != "-" ? e.removeAttribute(t) : e.setAttribute(t, t == "popover" && r == 1 ? "" : r);
  }
}
function Zn(e) {
  return function(t) {
    var r = this.__e;
    if (r) {
      if (r = r[e], t[et] == null) t[et] = Kt++;
      else if (t[et] < this.__a[e]) return;
      return r(E.event ? E.event(t) : t);
    }
  };
}
function Xt(e, t, r, n, i, s, o, l, c, u) {
  var d, m, p, h, f, g, b, v, y, w, C, M, L, V, D, P, A, S, R = t.type;
  if (t.constructor !== ht) return null;
  128 & r.__u && (c = 32 & r.__u, d = r.__c.__z) && (t.__u |= c, m = s = [], d.nodeType == 8 ? l = tt(d, s) : s.push(d), l = s[0] || l), (d = E.__b) && d(t);
  e: if (typeof R == "function") {
    p = o.length;
    try {
      if (v = t.props, y = (d = R.prototype) && d.render, w = (d = R.contextType) && n[d.__c], C = d ? w ? w.props.value : d.__ : n, (h = r.__c) ? (t.__c = h, 2 & h.__g && (h.__g |= 1)) : (y ? t.__c = h = new R(v, C) : (t.__c = h = new ne(v, C), h.constructor = R, h.render = Gn), w && w.sub(h), h.state || (h.state = {}), h.__n = n, h.__g |= 8, h.__h = [], h.__k = []), y && (h.__s || (h.__s = h.state), R.getDerivedStateFromProps && (h.__s == h.state && (h.__s = ce({}, h.__s)), ce(h.__s, R.getDerivedStateFromProps(v, h.__s)))), f = h.props, g = h.state, h.__v = t, r.__c) {
        if (v !== f && y && !R.getDerivedStateFromProps && h.componentWillReceiveProps && h.componentWillReceiveProps(v, C), t.__v == r.__v && !(8 & h.__g) || !(4 & h.__g) && h.shouldComponentUpdate && h.shouldComponentUpdate(v, h.__s, C) === !1) {
          t.__v != r.__v && (h.props = v, h.state = h.__s, h.__g &= -9), t.__e = r.__e, t.__k = r.__k, t.__k.some(function(z) {
            z && (z.__ = t);
          }), ot.push.apply(h.__h, h.__k), h.__k = [], h.__h.length && o.push(h), l = de(r);
          break e;
        }
        h.componentWillUpdate && h.componentWillUpdate(v, h.__s, C), y && h.componentDidUpdate && h.__h.push(function() {
          h.componentDidUpdate(f, g, b);
        });
      } else y && !R.getDerivedStateFromProps && h.componentWillMount && h.componentWillMount(), y && h.componentDidMount && h.__h.push(h.componentDidMount);
      h.context = C, h.props = v, h.__P = e, h.__g &= -5, M = E.__r, L = y ? 25 : 0;
      do
        h.__g &= -9, M && M(t), d = h.render(h.props, h.state = h.__s, h.context);
      while (8 & h.__g && ++L < 25);
      y && (ot.push.apply(h.__h, h.__k), h.__k = []), h.state = h.__s, h.getChildContext && (n = ce({}, n, h.getChildContext())), y && r.__c && h.getSnapshotBeforeUpdate && (b = h.getSnapshotBeforeUpdate(f, g)), V = d && d.type === $ && d.key == null ? d.props.children : d, v.__P && (d = l, i = (e = v.__P).namespaceURI, c = s = null, r.props && r.props.__P != e && (r.__k.some(function(z) {
        z && Qt(z, z);
      }), r.__k = null), l = r.__k ? de(r, 0) : null), l = mr(e, mt(V) ? V : [V], t, r, n, i, s, o, l, c, u), v.__P && (t.__e = null, l = d), t.__u &= -161, m && m.some(we), h.__h.length && o.push(h), 1 & h.__g && (h.__g &= -4);
    } catch (z) {
      if (o.length = p, t.__v = null, c || s) if (z && z.then) {
        if (t.__u |= 128 | c, s) {
          for (~(A = s.indexOf(l || void 0)) || (A = s.length); (S = s[A - 1]) && S.nodeType == 8; ) A--;
          for (; A < s.length; A++) if (S = s[A]) if (s[A] = null, D) {
            if (S == P) break;
          } else {
            if (S.nodeType != 8) break;
            S.data.startsWith("$s") && (P = tt(D = S));
          }
        }
        if (!D) {
          for (; l && l.nodeType == 8 && l.nextSibling; ) l = l.nextSibling;
          D = l;
        }
        (d = tt(D = t.__c.__z || (t.__c.__z = D))) ? (t.__e = D, l = d) : t.__e = l, l = l && l.nextSibling;
      } else s && s.some(we);
      else t.__e = r.__e;
      t.__k || (t.__k = r.__k || []), z && z.then || fr(t), E.__e(z, t, r);
    }
  } else l = t.__e = Yn(r.__e, t, r, n, i, s, o, c, u, e);
  return (d = E.diffed) && d(t), l;
}
function tt(e, t) {
  if (e && e.nodeType == 8 && e.data.startsWith("$s")) for (var r = 1; e = e.nextSibling; ) {
    if (e.nodeType == 8) {
      if (e.data.startsWith("$s")) r++;
      else if (e.data.startsWith("/$s") && !--r) return e;
    }
    t && t.push(e);
  }
}
function fr(e) {
  e && (e.__c && (e.__c.__g |= 4), e.__k && e.__k.some(fr));
}
function gr(e, t, r) {
  for (var n = 0; n < r.length; ) Jt(r[n++], r[n++], r[n++]);
  E.__c && E.__c(t, e), e.some(function(i) {
    try {
      e = i.__h, i.__h = [], e.some(function(s) {
        s.call(i);
      });
    } catch (s) {
      E.__e(s, i.__v);
    }
  });
}
function Yn(e, t, r, n, i, s, o, l, c, u) {
  var d, m, p, h, f, g, b, v, y = r.props || st, w = t.props, C = t.type;
  if (C == "svg" ? i = "http://www.w3.org/2000/svg" : C == "math" ? i = "http://www.w3.org/1998/Math/MathML" : i || (i = "http://www.w3.org/1999/xhtml"), s) {
    for (d = 0; d < s.length; d++) if ((f = s[d]) && (C ? f.localName == C : f.nodeType == 3)) {
      e = f, s[d] = null;
      break;
    }
  }
  if (!e) {
    if (v = u.ownerDocument || document, !C) return v.createTextNode(w);
    e = v.createElementNS(i, C, w.is ? w : u), l && (E.__m && E.__m(t, s), l = !1), s = null;
  }
  if (C) {
    if (u = C == "template" && e.content || e, s = C == "textarea" && w.defaultValue != null ? null : s && pt.call(u.childNodes), !l && s) for (y = {}, d = 0; d < e.attributes.length; d++) y[(f = e.attributes[d]).name] = f.value;
    for (d in y) f = y[d], d == "dangerouslySetInnerHTML" ? p = f : d == "children" || d in w || d == "value" && "defaultValue" in w || d == "checked" && "defaultChecked" in w || Xe(e, d, null, f, i);
    for (d in w) f = w[d], d == "children" ? h = f : d == "dangerouslySetInnerHTML" ? m = f : d == "value" ? g = f : d == "checked" ? b = f : l && typeof f != "function" || y[d] === f || Xe(e, d, f, y[d], i);
    m ? (l || p && (m.__html == p.__html || m.__html == e.innerHTML) || (e.innerHTML = m.__html), t.__k = []) : (p && (e.textContent = ""), (C == "foreignObject" || i == "http://www.w3.org/1998/Math/MathML" && In.test(C)) && (i = "http://www.w3.org/1999/xhtml"), mr(u, mt(h) ? h : [h], t, r, n, i, s, o, s ? s[0] : r.__k && de(r, 0), l, c), s && s.some(we)), l && C != "textarea" || (d = "value", C == "progress" && g == null ? e.removeAttribute(d) : g == null || g === e[d] && (C != "progress" || g) || Xe(e, d, g, y[d], i), d = "checked", b != null && b != e[d] && Xe(e, d, b, y[d], i));
  } else y === w || l && e.data == w || (e.data = w);
  return e;
}
function Jt(e, t, r, n) {
  try {
    typeof e == "function" ? t ? t.__x = e(t) || 1 : n && (n = n.__c || n.__e) && (t = n.__x) && (n.__x = null, typeof t == "function" ? t() : e(null)) : e.current = t;
  } catch (i) {
    E.__e(i, r);
  }
}
function Qt(e, t, r) {
  var n, i, s, o;
  if (E.unmount && E.unmount(e), !(n = e.ref) || n.current && n.current != e.__e || Jt(n, null, t, e), n = e.__c) {
    if (n.componentWillUnmount) try {
      n.componentWillUnmount();
    } catch (l) {
      E.__e(l, t);
    }
    n.__P = n.__n = null;
  }
  if (n = e.__k) for (o = 0; o < n.length; o++) n[o] && Qt(n[o], t, typeof e.type != "function" || r && !e.props.__P);
  !r && (n = e.__c) && (n = n.__z) && (i = tt(n, s = [])) && (n == e.__e && s.some(we), we(i), we(n)), r || we(e.__e), e.__e = e.__c = e.__ = null;
}
function Gn(e, t, r) {
  return this.constructor(e, r);
}
function ea(e, t) {
  var r, n, i, s;
  E.__ && E.__(e, t), t.nodeType == 9 && (t = t.documentElement), n = (r = e && 32 & e.__u) ? null : t.__k, t.__k = xe($, { children: [e] }), i = [], s = [], Xt(t, t.__k, n || st, st, t.namespaceURI, n ? null : t.firstChild ? pt.call(t.childNodes) : null, i, n ? n.__e : t.firstChild, r, s), gr(i, t.__k, s), t.__k.props.children = null;
}
function qn(e, t) {
  e && typeof e == "object" && (e.__u |= 32), ea(e, t);
}
function ta(e) {
  function t(r) {
    var n, i;
    return this.getChildContext || (n = /* @__PURE__ */ new Set(), (i = {})[t.__c] = this, this.getChildContext = function() {
      return i;
    }, this.shouldComponentUpdate = function(s) {
      this.props.value != s.value && n.forEach(function(o) {
        o.__g |= 4, Ot(o);
      });
    }, this.sub = function(s) {
      n.add(s);
      var o = s.componentWillUnmount;
      s.componentWillUnmount = function() {
        n.delete(s), o && o.call(s);
      };
    }), r.children;
  }
  return t.__c = "__cC" + dr++, t.__ = e, t.Provider = (t.Consumer = function(r, n) {
    return r.children(n);
  }).contextType = t, t;
}
function Kn(e) {
  return e.children;
}
function Xn(e, t) {
  return xe(Kn, { __P: t, children: e });
}
E = { __e: function(e, t, r, n) {
  for (var i, s, o; t = t.__; ) if ((i = t.__c) && !(1 & i.__g)) {
    i.__g |= 4;
    try {
      if ((o = (s = i.constructor) && s.getDerivedStateFromError) && i.setState(s.getDerivedStateFromError(e)), i.componentDidCatch && (i.componentDidCatch(e, n || {}), o = 1), o && 8 & i.__g) return void (i.__g |= 2);
    } catch (l) {
      e = l;
    }
  }
  throw it = 0, e;
} }, or = 0, ne.prototype.setState = function(e, t) {
  var r = this.__s;
  r && r != this.state || (r = this.__s = ce({}, this.state)), typeof e == "function" && (e = e(ce({}, r), this.props)), e && (ce(r, e), this.__v && (t && this.__k.push(t), Ot(this)));
}, ne.prototype.forceUpdate = function(e) {
  this.__v && (this.__g |= 4, e && this.__h.push(e), Ot(this));
}, ne.prototype.render = $, le = [], it = 0, lr = function(e, t) {
  return e.__v.__b - t.__v.__b;
}, et = Symbol(), cr = /(PointerCapture)$|Capture$/i, Kt = 0, Dt = {}, dr = 0;
var Jn = Symbol.for("pv"), Qn = 0;
function a(e, t, r, n, i, s) {
  t || (t = {});
  var o, l, c = t;
  if ("ref" in c && typeof e != "function") for (l in c = {}, t) l == "ref" ? o = t[l] : c[l] = t[l];
  var u = { type: e, props: c, key: r, ref: o, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: Jn, __v: --Qn, __i: -1, __u: 0 };
  return E.vnode && E.vnode(u), u;
}
var ue, j, At, ya, Pt = Object.is, He = 0, br = [], Ft = [], W = E, _a = W.__b, ka = W.__r, Na = W.diffed, Ca = W.__c, Aa = W.unmount, La = W.__;
function Ve(e, t) {
  W.__h && W.__h(j, e, He || t), He = 0;
  var r = j.__H || (j.__H = { __: [], __h: [] });
  return e >= r.__.length && r.__.push({}), r.__[e];
}
function N(e) {
  return He = 1, aa(yr, e);
}
function aa(e, t, r) {
  var n = Ve(ue++, 2);
  if (n.t = e, !n.__c && (n.__ = [r ? r(t) : yr(void 0, t), function(s) {
    var o = (n.__N || n.__)[0], l = n.t(o, s);
    Pt(o, l) || (n.__N = [l, n.__[1]], n.__c.setState({}));
  }], n.__c = j, !j.__f)) {
    j.__f = !0;
    var i = j.shouldComponentUpdate;
    j.shouldComponentUpdate = function(s, o, l) {
      var c = this.__H;
      if (!c) return !0;
      var u = !1, d = this.props != s;
      if (c.__.some(function(p) {
        p.__N && (u = !0, Pt(p.__[0], p.__N[0]) || (d = !0));
      }), i) {
        var m = i.call(this, s, o, l);
        return u ? m || d : m;
      }
      return !u || d;
    };
  }
  return n.__;
}
function I(e, t) {
  var r = Ve(ue++, 3);
  !W.__s && ra(r.__H, t) && (r.__P = !0, r.__ = e, r.u = t, j.__H.__h.push(r));
}
function Ne(e, t) {
  var r = Ve(ue++, 4);
  !W.__s && ra(r.__H, t) && (r.__P = !1, r.__ = e, r.u = t, j.__h.push(r));
}
function J(e) {
  return He = 5, Q(function() {
    return { current: e };
  }, []);
}
function wr(e, t, r) {
  He = 6, Ne(function() {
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
function Q(e, t) {
  var r = Ve(ue++, 7);
  return ra(r.__H, t) && (r.__ = e(), r.__H = t), r.__;
}
function X(e, t) {
  return He = 8, Q(function() {
    return e;
  }, t);
}
function ze(e) {
  var t = j.context[e.__c], r = Ve(ue++, 9);
  return r.c = e, t ? (r.__ == null && (r.__ = !0, t.sub(j)), t.props.value) : e.__;
}
function vr(e, t) {
  W.useDebugValue && W.useDebugValue(t ? t(e) : e);
}
function xr() {
  var e = Ve(ue++, 11);
  if (!e.__) {
    for (var t = j.__v; !t.__m && t.__; ) t = t.__;
    var r = t.__m || (t.__m = [0, 0]);
    e.__ = "P" + r[0] + "-" + r[1]++;
  }
  return e.__;
}
function ei() {
  var e;
  do {
    for (; e = Ft.shift(); ) try {
      De(e);
    } catch (r) {
      W.__e(r, { __: (e = e.__P) && e.__v });
    }
    for (; e = br.shift(); ) {
      var t = e.__H;
      if (e.__P && t) try {
        t.__h.some(De), t.__h.some(It), t.__h = [];
      } catch (r) {
        t.__h = [], W.__e(r, e.__v);
      }
    }
  } while (Ft.length);
}
W.__b = function(e) {
  j = null, _a && _a(e);
}, W.__ = function(e, t) {
  e && t.__k && t.__k.__m && (e.__m = t.__k.__m), La && La(e, t);
}, W.__r = function(e) {
  ka && ka(e), ue = 0;
  var t = (j = e.__c).__H;
  t && (At == j ? j.__h = [] : (t.__h.some(De), t.__h.some(It), ue = 0), t.__h = [], t.__.some(function(r) {
    r.__N && (r.__ = r.__N), r.u = r.__N = void 0;
  })), At = j;
}, W.diffed = function(e) {
  Na && Na(e);
  var t = e.__c;
  t && t.__H && (t.__H.__h.length && Ha(br.push(t)), t.__H.__.some(function(r) {
    r.u && (r.__H = r.u);
  })), At = j = null;
}, W.__c = function(e, t) {
  t.some(function(r) {
    try {
      r.__h.some(De), r.__h = r.__h.filter(function(n) {
        return !n.__ || It(n);
      });
    } catch (n) {
      r.__h = [function() {
        throw n;
      }];
    }
  }), Ca && Ca(e, t);
}, W.unmount = function(e) {
  Aa && Aa(e);
  var t, r, n = e.__c;
  n && n.__H && (n.__H.__.some(function(i) {
    try {
      if (i.__P && i.__c) {
        if (r === void 0) {
          for (r = e.__; r && (!r.__c || !r.__c.__P); ) r = r.__;
          r = r && r.__c;
        }
        i.__P = r, Ha(Ft.push(i));
      } else De(i);
    } catch (s) {
      t = s;
    }
  }), n.__H = void 0, t && W.__e(t, n.__v));
};
var Sa = typeof requestAnimationFrame == "function";
function ti(e) {
  var t, r = function() {
    clearTimeout(n), Sa && cancelAnimationFrame(t), setTimeout(e);
  }, n = setTimeout(r, 35);
  Sa && (t = requestAnimationFrame(r));
}
function Ha(e) {
  e != 1 && ya == W.requestAnimationFrame || ((ya = W.requestAnimationFrame) || ti)(ei);
}
function De(e) {
  var t = j, r = e.__c;
  typeof r == "function" && (e.__c = void 0, r()), j = t;
}
function It(e) {
  var t = j;
  e.__c = e.__(), j = t;
}
function ra(e, t) {
  return !e || e.length != t.length || t.some(function(r, n) {
    return !Pt(r, e[n]);
  });
}
function yr(e, t) {
  return typeof t == "function" ? t(e) : t;
}
var Ta = function(e, t, r) {
  return e == null ? null : ye(ye(e).map(t.bind(r)));
}, ai = { map: Ta, forEach: Ta, count: function(e) {
  return e ? ye(e).length : 0;
}, only: function(e) {
  var t = ye(e);
  if (t.length != 1) throw "Children.only";
  return t[0];
}, toArray: ye }, lt = Object.assign;
function zt(e, t) {
  for (var r in e) if (r != "__source" && e[r] !== t[r]) return !0;
  for (var n in t) if (n != "__source" && !(n in e)) return !0;
  return !1;
}
var ri = /^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;
function ni() {
  function e(t, r) {
    this.props = t, this.context = r;
  }
  return (e.prototype = new ne()).isPureReactComponent = !0, e.prototype.shouldComponentUpdate = function(t, r) {
    return zt(this.props, t) || zt(this.state, r);
  }, e;
}
var ii = /* @__PURE__ */ ni(), si = Symbol.for("react.forward_ref");
function oe(e) {
  function t(r) {
    var n = lt({}, r);
    return delete n.ref, e(n, r.ref || null);
  }
  return t.$$typeof = si, t.render = e, t.prototype.isReactComponent = !0, t.displayName = "ForwardRef(" + (e.displayName || e.name) + ")", t;
}
function _r(e) {
  e();
}
function kr(e) {
  return e;
}
function Nr() {
  return [!1, _r];
}
var Cr = Ne;
function oi(e) {
  var t = J(e);
  return t.current = e, function() {
    return t.current.apply(void 0, arguments);
  };
}
function li(e, t) {
  function r(i) {
    var s = this.props.ref;
    return s != i.ref && s && (typeof s == "function" ? s(null) : s.current = null), t ? !t(this.props, i) || s != i.ref : zt(this.props, i);
  }
  function n(i) {
    return this.shouldComponentUpdate = r, Se(e, i);
  }
  return n.displayName = "Memo(" + (e.displayName || e.name) + ")", n.prototype.isReactComponent = !0, n.type = e, n;
}
function Ar(e, t) {
  var r = Xn(e, t);
  return r.containerInfo = t, r;
}
var Le, at, Ma, Lr = Symbol.for("react.element"), ci = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, di = /[A-Z0-9]/g, ui = typeof document < "u", Sr = /* @__PURE__ */ Tr(function(e, t, r) {
  var n = E.__s || at ? (r || t)() : t(), i = N({ t: { __: n, u: t } }), s = i[0].t, o = i[1];
  return Ne(function() {
    s.__ = n, s.u = t, Lt(s) && o({ t: s });
  }, [e, n, t]), I(function() {
    return Lt(s) && o({ t: s }), e(function() {
      Lt(s) && o({ t: s });
    });
  }, [e]), n;
});
function Lt(e) {
  try {
    return !Object.is(e.__, e.u());
  } catch {
    return !0;
  }
}
var hi = function(e) {
  return /fil|che|rad/.test(e);
};
function Hr(e, t, r) {
  return t.__k == null && (t.textContent = ""), ea(e, t), typeof r == "function" && r(), e ? e.__c : null;
}
function mi(e, t, r) {
  return qn(e, t), typeof r == "function" && r(), e ? e.__c : null;
}
ne.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
  Object.defineProperty(ne.prototype, e, { configurable: !0, get: function() {
    return this["UNSAFE_" + e];
  }, set: function(t) {
    Object.defineProperty(this, e, { configurable: !0, writable: !0, value: t });
  } });
});
var Va = E.event;
E.event = function(e) {
  return Va && (e = Va(e)), e.persist = function() {
  }, e.isPropagationStopped = function() {
    return this.cancelBubble;
  }, e.isDefaultPrevented = function() {
    return this.defaultPrevented;
  }, e.nativeEvent = e;
};
var pi = { configurable: !0, get: function() {
  return this.class;
} }, $a = E.vnode;
function Tr(e) {
  if (!Ma) {
    Ma = !0;
    var t = E.__r;
    E.__r = function(n) {
      t && t(n), 32 & n.__u && (at = n), Le = n.__c;
    };
    var r = E.diffed;
    E.diffed = function(n) {
      r && r(n), Le = null, at == n && (at = null);
    };
  }
  return e;
}
E.vnode = function(e) {
  if (typeof e.type == "string") (function(n) {
    var i = n.props, s = n.type, o = {}, l = s.indexOf("-") == -1;
    for (var c in i) {
      var u = i[c];
      if (!(c == "value" && "defaultValue" in i && u == null || ui && c == "children" && s == "noscript" || c == "class" || c == "className")) {
        if (c == "style" && u && u.constructor == Object) {
          var d = void 0;
          for (var m in u) typeof u[m] != "number" || ri.test(m) || (d || (d = u = lt({}, u)), u[m] += "px");
        } else if (c == "defaultValue" && "value" in i && i.value == null) c = "value";
        else if (c == "download" && u === !0) u = "";
        else if (c == "translate" && u === "no") u = !1;
        else if (c[0] == "o" && c[1] == "n") {
          var p = c.toLowerCase();
          p == "ondoubleclick" ? c = "ondblclick" : p != "onchange" || s != "input" && s != "textarea" || hi(i.type) ? p == "onfocus" ? c = "onfocusin" : p == "onblur" && (c = "onfocusout") : p = c = "oninput", p == "oninput" && o[c = p] && (c = "oninputCapture");
        } else l && ci.test(c) ? c = c.replace(di, "-$&").toLowerCase() : u === null && (u = void 0);
        o[c] = u;
      }
    }
    if (s == "select") {
      var h = o.defaultValue != null ? o.defaultValue : o.multiple && Array.isArray(o.value) ? o.value : null;
      h != null && (o.value = ye(i.children).forEach(function(f) {
        f.props.selected = o.multiple ? h.indexOf(f.props.value) != -1 : h == f.props.value;
      }));
    }
    i.class && !i.className ? (o.class = i.class, Object.defineProperty(o, "className", pi)) : i.className && (o.class = o.className = i.className), n.props = o;
  })(e);
  else if (typeof e.type == "function" && ("ref" in e.props && "prototype" in e.type && e.type.prototype.render && (e.ref = e.props.ref, delete e.props.ref), e.type.defaultProps)) {
    var t = lt({}, e.props);
    for (var r in e.type.defaultProps) t[r] === void 0 && (t[r] = e.type.defaultProps[r]);
    e.props = t;
  }
  e.ref && !("ref" in e.props) && Object.defineProperty(e.props, "ref", { value: e.ref, configurable: !0, writable: !0 }), e.$$typeof = Lr, $a && $a(e);
};
var Mr = /* @__PURE__ */ Tr(function(e) {
  if (e.then) {
    if (e.status == "fulfilled") return e.value;
    throw e.status == "rejected" ? e.reason : (e.status || (e.status = "pending", e.then(function(n) {
      e.status = "fulfilled", e.value = n;
    }, function(n) {
      e.status = "rejected", e.reason = n;
    })), e);
  }
  var t = e.__c, r = Le.__n[t];
  return r ? (Le[t] || (Le[t] = !0, r.sub(Le)), r.props.value) : e.__;
}), fi = { ReactCurrentDispatcher: { current: { readContext: Mr, useCallback: X, useContext: ze, useDebugValue: vr, useDeferredValue: kr, useEffect: I, useId: xr, useImperativeHandle: wr, useInsertionEffect: Cr, useLayoutEffect: Ne, useMemo: Q, useReducer: aa, useRef: J, useState: N, useSyncExternalStore: Sr, useTransition: Nr } } }, gi = Symbol.for("pv");
function Vr(e, t, r) {
  if (e) {
    var n = e.__c && e.__c.__H;
    n && (n.__.forEach(function(i) {
      i.__P != null && (typeof i.__c == "function" && i.__c(), i.__c = i.__H = void 0);
    }), n.__h = e.__c.__h = []), typeof e.type == "string" && (e.__u |= 8), (e = lt({ constructor: gi }, e)).__c != null && (e.__c.__P == r && (e.__c.__P = t), e.__c.__g |= 4, e.__c = e.ref = null), e.__k = e.__k && e.__k.map(function(i) {
      return Vr(i, t, r);
    });
  }
  return e;
}
function $r(e, t, r) {
  return e && r && (e.__v = null, e.__k = e.__k && e.__k.map(function(n) {
    return $r(n, t, r);
  }), e.__c && e.__c.__P == t && (e.__e && r.appendChild(e.__e), e.__c.__g |= 4, e.__c.__P = r)), e;
}
function bi() {
  function e() {
    this.__u = 0, this.i = null, this.__b = null;
  }
  return (function() {
    var t = E.__e;
    E.__e = function(n, i, s, o) {
      if (n && n.then) {
        for (var l, c = i; c = c.__; ) if ((l = c.__c) && l.__c) return s && !s.__c && (i.__c.__H = void 0), l.__c(n, i);
      }
      t(n, i, s, o);
    };
    var r = E.unmount;
    E.unmount = function(n) {
      var i = n.__c;
      i && i.__R && i.__R(), r && r(n);
    };
  })(), (e.prototype = new ne()).__c = function(t, r) {
    var n = this, i = r.__c;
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
          n.__v.__k[0] = $r(u, u.__c.__P, u.__c.__O);
        }
        var d;
        for (n.setState({ __a: n.__b = null }); d = n.i.pop(); ) d.__P = l, d.forceUpdate();
      }
    };
    this.__u++ || 32 & r.__u || this.setState({ __a: this.__b = this.__v.__k[0] }), t.then(o, o);
  }, e.prototype.componentWillUnmount = function() {
    this.i = [], this.state.__a && (this.__v.__k[0] = this.state.__a);
  }, e.prototype.render = function(t, r) {
    if (this.__b) {
      if (this.__v.__k) {
        var n = document.createElement("div"), i = this.__v.__k[0].__c;
        this.__v.__k[0] = Vr(this.__b, n, i.__O = i.__P);
      }
      this.__b = null;
    }
    return [Se($, null, r.__a ? null : t.children), r.__a && Se($, null, t.fallback)];
  }, e;
}
var wi = /* @__PURE__ */ bi();
function vi(e) {
  var t, r, n, i = null;
  function s(o) {
    if (t || (t = e()).then(function(l) {
      l && (i = l.default || l), n = !0;
    }, function(l) {
      r = l, n = !0;
    }), r) throw r;
    if (!n) throw t;
    return i ? Se(i, o) : null;
  }
  return s.displayName = "Lazy", s;
}
function xi(e) {
  return Se.bind(null, e);
}
function ct(e) {
  return !!e && e.$$typeof === Lr;
}
function yi(e) {
  return ct(e) && e.type == $;
}
function _i(e) {
  return !!e && typeof e.displayName == "string" && e.displayName.indexOf("Memo(") == 0;
}
function ki(e) {
  return ct(e) ? zn.apply(null, arguments) : e;
}
function Rr(e) {
  return !!e.__k && (ea(null, e), !0);
}
function Ni(e) {
  return e && (e.__v && e.__v.__e || e.nodeType == 1 && e) || null;
}
var Ci = function(e, t) {
  var r, n = E.debounceRendering;
  E.debounceRendering = function(s) {
    r = s;
  };
  try {
    var i = e(t);
    return r && r(), i;
  } finally {
    E.debounceRendering = n;
  }
};
function Ai(e, t) {
  return e(t);
}
var rt = { useState: N, useId: xr, useReducer: aa, useEffect: I, useLayoutEffect: Ne, useInsertionEffect: Cr, useTransition: Nr, useDeferredValue: kr, useSyncExternalStore: Sr, useEffectEvent: oi, startTransition: _r, useRef: J, useImperativeHandle: wr, useMemo: Q, useCallback: X, useContext: ze, use: Mr, useDebugValue: vr, version: "19.0.0", Children: ai, render: Hr, hydrate: mi, unmountComponentAtNode: Rr, createPortal: Ar, createElement: Se, createContext: ta, createFactory: xi, cloneElement: ki, createRef: Bn, Fragment: $, isValidElement: ct, isElement: ct, isFragment: yi, isMemo: _i, findDOMNode: Ni, Component: ne, PureComponent: ii, memo: li, forwardRef: oe, flushSync: Ci, unstable_batchedUpdates: Ai, StrictMode: $, Suspense: wi, lazy: vi, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: fi };
function Li(e) {
  return {
    // eslint-disable-next-line
    render: function(t) {
      Hr(t, e);
    },
    // eslint-disable-next-line
    unmount: function() {
      Rr(e);
    }
  };
}
const Er = ta(null);
function Si() {
  return ze(Er) ?? void 0;
}
const Hi = ({ container: e, children: t }) => /* @__PURE__ */ a(Er.Provider, { value: e, children: t });
class Ti extends ne {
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
function Mi(e) {
  const t = new CSSStyleSheet();
  try {
    t.replaceSync(e);
  } catch (r) {
    console.warn("[HassBridge] Failed to construct CSSStyleSheet synchronously:", r);
  }
  return t;
}
function Vi(e, t, r) {
  if ("adoptedStyleSheets" in e && Array.isArray(e.adoptedStyleSheets))
    e.adoptedStyleSheets = [...e.adoptedStyleSheets, t];
  else {
    const n = document.createElement("style");
    n.textContent = r, e.appendChild(n);
  }
}
function $i(e) {
  const { component: t, styles: r, onHassChange: n, cardSize: i = 4, getStubConfig: s } = e, o = Mi(r);
  class l extends HTMLElement {
    constructor() {
      super(), this._shadowRoot = this.attachShadow({ mode: "open" }), Vi(this._shadowRoot, o, r), this._appContainer = document.createElement("div"), this._appContainer.className = "ha-react-app-root w-full min-h-full", this._portalContainer = document.createElement("div"), this._portalContainer.className = "ha-react-portal-root", this._shadowRoot.appendChild(this._appContainer), this._shadowRoot.appendChild(this._portalContainer);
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
      this._root || (this._root = Li(this._appContainer)), this._syncTheme(), this._render();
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
        /* @__PURE__ */ a(Ti, { name: d, children: /* @__PURE__ */ a(Hi, { container: this._portalContainer, children: /* @__PURE__ */ a(t, { ...u }) }) })
      );
    }
  }
  return l;
}
const Ra = (e) => {
  let t;
  const r = /* @__PURE__ */ new Set(), n = (u, d) => {
    const m = typeof u == "function" ? u(t) : u;
    if (!Object.is(m, t)) {
      const p = t;
      t = d ?? (typeof m != "object" || m === null) ? m : Object.assign({}, t, m), r.forEach((h) => h(t, p));
    }
  }, i = () => t, l = { setState: n, getState: i, getInitialState: () => c, subscribe: (u) => (r.add(u), () => r.delete(u)) }, c = t = e(n, i, l);
  return l;
}, Ri = ((e) => e ? Ra(e) : Ra), Ei = (e) => e;
function Di(e, t = Ei) {
  const r = rt.useSyncExternalStore(
    e.subscribe,
    rt.useCallback(() => t(e.getState()), [e, t]),
    () => t(e.getInitialState())
  );
  return rt.useDebugValue(r), r;
}
const Ea = (e) => {
  const t = Ri(e), r = (n) => Di(t, n);
  return Object.assign(r, t), r;
}, Oi = ((e) => e ? Ea(e) : Ea);
function Dr(e) {
  var t, r, n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var i = e.length;
    for (t = 0; t < i; t++) e[t] && (r = Dr(e[t])) && (n && (n += " "), n += r);
  } else for (r in e) e[r] && (n && (n += " "), n += r);
  return n;
}
function Or() {
  for (var e, t, r = 0, n = "", i = arguments.length; r < i; r++) (e = arguments[r]) && (t = Dr(e)) && (n && (n += " "), n += t);
  return n;
}
function _(...e) {
  return Or(e);
}
function Pr(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown") return null;
  const t = typeof e == "number" ? Math.floor(e) : parseInt(String(e), 10);
  if (isNaN(t) || t < 0) return null;
  const r = Math.floor(t / 86400), n = Math.floor(t % 86400 / 3600), i = Math.floor(t % 3600 / 60), s = t % 60, o = [];
  return r > 0 && o.push(`${r}d`), (n > 0 || r > 0) && o.push(`${n}h`), (i > 0 || n > 0 || r > 0) && o.push(`${i}m`), o.push(`${s}s`), o.join(" ");
}
function Fr(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { bars: 0, label: "", raw: null, color: "text-ha-muted" };
  const t = String(e), r = typeof e == "number" ? e : parseInt(t, 10);
  return isNaN(r) ? { bars: 0, label: "", raw: null, color: "text-ha-muted" } : r >= -60 ? { bars: 4, label: `${r} dBm (Excellent)`, raw: `${r} dBm`, color: "text-ok" } : r >= -70 ? { bars: 3, label: `${r} dBm (Good)`, raw: `${r} dBm`, color: "text-ok" } : r >= -80 ? { bars: 2, label: `${r} dBm (Fair)`, raw: `${r} dBm`, color: "text-warn" } : { bars: 1, label: `${r} dBm (Weak)`, raw: `${r} dBm`, color: "text-fault" };
}
function Pi(e, t) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { status: "normal", label: "", volts: null, badgeClass: "text-ha-muted" };
  const r = typeof e == "number" ? e : parseFloat(String(e));
  return isNaN(r) ? { status: "normal", label: "", volts: null, badgeClass: "text-ha-muted" } : r >= 3.15 && r <= 3.45 ? { status: "normal", label: "OK", volts: r, badgeClass: "text-ok font-semibold" } : r >= 3 && r <= 3.6 ? { status: "warning", label: "Fault", volts: r, badgeClass: "text-fault font-bold" } : r < 1 ? { status: "warning", label: "Bench", volts: r, badgeClass: "text-warn" } : { status: "critical", label: "Fault", volts: r, badgeClass: "text-fault font-bold" };
}
function Be(e, t, r = {}) {
  const { withRelative: n = !1, withDatePrefix: i = !1, fallback: s = null } = r;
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
    const h = new Intl.DateTimeFormat(u, m).format(o), f = Date.now() - o.getTime(), g = Math.max(0, Math.floor(f / 1e3));
    let b = "";
    g < 60 ? b = "just now" : g < 3600 ? b = `${Math.floor(g / 60)}m ago` : g < 86400 ? b = `${Math.floor(g / 3600)}h ago` : b = `${Math.floor(g / 86400)}d ago`;
    let v = "";
    if (i) {
      const w = new Intl.DateTimeFormat(u, {
        timeZone: c,
        year: "numeric",
        month: "numeric",
        day: "numeric"
      }), C = w.format(o), M = w.format(/* @__PURE__ */ new Date());
      if (C === M)
        v = "Today at ";
      else {
        const L = new Date(Date.now() - 864e5), V = w.format(L);
        C === V ? v = "Yesterday at " : v = `${new Intl.DateTimeFormat(u, {
          timeZone: c,
          month: "short",
          day: "numeric"
        }).format(o)}, `;
      }
    }
    const y = `${v}${h}`;
    return n ? `${y} (${b})` : y;
  } catch {
    return s || e;
  }
}
function Bt(e) {
  if (e === 0) return "0 Bytes";
  const t = 1024, r = ["Bytes", "KB", "MB"], n = Math.floor(Math.log(e) / Math.log(t));
  return `${parseFloat((e / Math.pow(t, n)).toFixed(2))} ${r[n]}`;
}
function na(e) {
  if (e == null) return;
  let t = String(e).trim();
  if (!t || t === "unknown" || t === "None" || t === "—" || t === "null" || t === "undefined")
    return;
  const r = /-dirty$/i.test(t);
  t = t.replace(/-dirty$/i, ""), t.includes("@") && (t = t.split("@").pop() || t);
  const n = t.match(/-g([0-9a-fA-F]{7,40})/);
  if (n) {
    const s = n[1].slice(0, 7).toLowerCase();
    return r ? `${s}-dirty` : s;
  }
  /^g[0-9a-fA-F]{7,}$/i.test(t) && (t = t.slice(1));
  const i = t.match(/^[0-9a-fA-F]{7,}/);
  if (i) {
    const s = i[0].slice(0, 7).toLowerCase();
    return r ? `${s}-dirty` : s;
  }
  if (/^[0-9a-fA-F]{4,7}$/.test(t)) {
    const s = t.toLowerCase();
    return r ? `${s}-dirty` : s;
  }
}
function Fi(e, t) {
  if (e == null || e === "" || e === "unknown" || e === "—")
    return null;
  let r = null;
  if (typeof e == "number" && e > 0) {
    const i = e < 1e11 ? e * 1e3 : e;
    try {
      r = new Date(i).toISOString();
    } catch {
      return null;
    }
  } else if (typeof e == "string") {
    const i = Number(e);
    if (!isNaN(i) && i > 1e8) {
      const s = i < 1e11 ? i * 1e3 : i;
      try {
        r = new Date(s).toISOString();
      } catch {
        r = e;
      }
    } else
      r = e;
  }
  if (!r) return null;
  const n = Be(r, t, {
    withDatePrefix: !0
  });
  if (n && n !== r)
    return n;
  try {
    const i = new Date(r);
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
function Ii(e) {
  const t = Pr(e);
  if (!t) return null;
  const r = t.split(" ");
  return r.length === 1 ? t : r.filter((n) => !n.endsWith("s")).slice(0, 2).join(" ");
}
function Ut(e) {
  if (e == null || e === "") return null;
  const t = typeof e == "number" ? e : parseFloat(String(e));
  return Number.isFinite(t) ? t : null;
}
function Wt(e, t) {
  if (e instanceof Error && e.message) return e.message;
  if (typeof e == "object" && e !== null && "message" in e) {
    const r = e.message;
    if (typeof r == "string" && r) return r;
  }
  return t;
}
function Ir(e) {
  if (typeof e == "object" && e !== null && "code" in e) {
    const t = e.code;
    if (typeof t == "string") return t;
  }
}
function St(e, t, r) {
  return e.node_id === t || !!(r && e.entry_id === r) || !!(e.clean_mac && t && t.includes(e.clean_mac));
}
function zi(e, t) {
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
      const { node_id: r, entry_id: n, in_progress: i, progress: s, status: o, state: l, flash_status: c, ac_response: u } = t.data, d = i === !1 || l === "completed" || l === "failed";
      return {
        fleetNodes: e.fleetNodes.map(
          (m) => St(m, r, n) ? {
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
      const { node_id: r, entry_id: n, in_progress: i, progress: s, status: o, state: l } = t.data, c = i === !1 || l === "completed" || l === "failed";
      return {
        fleetNodes: e.fleetNodes.map(
          (u) => St(u, r, n) ? {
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
      const { node_id: r, entry_id: n, is_online: i } = t.data;
      return {
        fleetNodes: e.fleetNodes.map((s) => St(s, r, n) ? { ...s, is_online: i } : s)
      };
    }
    case "node_registered":
    case "node_updated": {
      const r = t.data.node;
      return {
        fleetNodes: e.fleetNodes.some((i) => i.node_id === r.node_id) ? e.fleetNodes.map((i) => i.node_id === r.node_id ? r : i) : [...e.fleetNodes, r]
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
          (i) => i.node_id === r || i.entry_id === r ? { ...i, advanced_telemetry: n } : i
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
  } catch (r) {
    return Ir(r) === "unknown_command" ? console.debug(`WebSocket RPC endpoint [${t.type}] not registered on backend.`) : console.error(`WebSocket RPC failed [${t.type}]:`, r), null;
  }
}
async function _e(e, t) {
  const { hass: r, fetchFleet: n } = e();
  if (!r?.connection) return "Not connected to Home Assistant";
  try {
    return await r.connection.sendMessagePromise(t), await n(!0), null;
  } catch (i) {
    return i?.message || String(i);
  }
}
const Ae = /* @__PURE__ */ new Map(), Bi = (e, t) => ({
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
        (s) => {
          !s || !s.event || e((o) => zi(o, s));
        },
        { type: "linkerlabs/fleet/subscribe" }
      );
    } catch (i) {
      return Ir(i) === "unknown_command" ? (console.debug("LinkerLabs fleet subscription endpoint not registered; backend integration not yet active."), e({ isLoading: !1 }), () => {
      }) : (console.warn("WebSocket subscription fallback to polling:", i), await n(), () => {
      });
    }
  },
  fetchFleet: async (r = !1) => {
    const { hass: n } = t();
    if (!n) return;
    r || e({ isLoading: !0 });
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
    const { hass: r, fetchFleet: n } = t();
    if (r) {
      e({ isRefreshing: !0 });
      try {
        await q(r, { type: "linkerlabs/fleet/refresh" }), await q(r, { type: "linkerlabs/fleet/probe_node" }), await n(!0);
      } catch (i) {
        console.error("Fleet refresh failed:", i);
      } finally {
        e({ isRefreshing: !1 });
      }
    }
  },
  probeNode: async (r) => {
    const { hass: n, fetchFleet: i } = t();
    if (!n) return;
    const s = {
      type: "linkerlabs/fleet/probe_node"
    };
    r && (s.entry_id = r), await q(n, s), await i(!0);
  },
  restartNode: async (r) => {
    const { hass: n } = t();
    return n ? (await q(n, {
      type: "linkerlabs/fleet/restart_node",
      entry_id: r
    }))?.success ?? !1 : !1;
  },
  dismissFailure: async (r, n) => {
    const { hass: i } = t();
    return i ? (e((o) => ({
      fleetNodes: o.fleetNodes.map((l) => {
        if (l.entry_id !== r.entry_id) return l;
        const { [n]: c, ...u } = l.failures;
        return { ...l, failures: u };
      })
    })), (await q(i, {
      type: "linkerlabs/fleet/dismiss_failure",
      entry_id: r.entry_id,
      process: n
    }))?.success ?? !1) : !1;
  },
  adoptCandidate: async (r, n) => {
    const { hass: i, fetchFleet: s } = t();
    if (!i) return "failed";
    const o = await q(i, {
      type: "linkerlabs/fleet/adopt_node",
      candidate_id: r,
      ...n ? { area_id: n } : {}
    });
    return await s(!0), o?.outcome ?? "failed";
  },
  removeNode: (r) => _e(t, { type: "linkerlabs/fleet/remove_node", entry_id: r.entry_id }),
  renameNode: (r, n) => _e(t, { type: "linkerlabs/fleet/rename_node", entry_id: r.entry_id, name: n }),
  fetchActivity: async (r, n) => {
    const { hass: i } = t();
    return i ? (await q(i, {
      type: "linkerlabs/fleet/get_activity",
      entry_id: r,
      limit: n?.limit ?? 150,
      ...n?.source ? { source: n.source } : {}
    }))?.entries ?? [] : [];
  },
  fetchRestarts: async (r) => {
    const { hass: n } = t();
    return n ? await q(n, { type: "linkerlabs/node/get_restarts", entry_id: r }) ?? null : null;
  },
  requestDiagnostics: async (r, n) => {
    const { minIntervalMs: i = 0, timeout: s = 4, subpath: o = "live" } = n || {}, l = t(), c = l.fleetNodes.find(
      (f) => f.entry_id === r || f.node_id === r
    ), u = c?.node_id || r, d = c?.entry_id || r, m = l.telemetryTimestamps[d] || l.telemetryTimestamps[u] || 0;
    if (i > 0 && Date.now() - m < i && c?.advanced_telemetry && Object.keys(c.advanced_telemetry).length > 0)
      return c.advanced_telemetry;
    const p = Ae.get(d) || Ae.get(u);
    if (p)
      return p;
    e((f) => ({
      isFetchingTelemetry: {
        ...f.isFetchingTelemetry,
        [d]: !0,
        [u]: !0
      }
    }));
    const h = (async () => {
      try {
        const { hass: f } = t(), g = new Promise((y, w) => {
          setTimeout(() => w(new Error("Telemetry request timeout")), (s + 2) * 1e3);
        }), b = q(f, {
          type: "linkerlabs/node/request_diagnostics",
          entry_id: d,
          timeout: s,
          subpath: o
        }), v = await Promise.race([b, g]);
        if (v?.diagnostics) {
          const y = Date.now();
          return e((w) => ({
            telemetryTimestamps: {
              ...w.telemetryTimestamps,
              [d]: y,
              [u]: y
            },
            fleetNodes: w.fleetNodes.map(
              (C) => C.entry_id === d || C.node_id === u ? (
                // The reply is the node's complete telemetry state: replace, never merge over keys it left out.
                { ...C, advanced_telemetry: { ...v.diagnostics } }
              ) : C
            )
          })), v.diagnostics;
        }
        return null;
      } catch {
        return null;
      } finally {
        Ae.delete(d), Ae.delete(u), e((f) => ({
          isFetchingTelemetry: {
            ...f.isFetchingTelemetry,
            [d]: !1,
            [u]: !1
          }
        }));
      }
    })();
    return Ae.set(d, h), Ae.set(u, h), h;
  },
  setVerboseDebug: async (r, n) => {
    const { hass: i, fleetNodes: s } = t(), o = s.find(
      (u) => u.entry_id === r || u.node_id === r
    ), l = o?.node_id || r, c = o?.entry_id || r;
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
    const { hass: i } = t();
    return (await q(i, {
      type: "linkerlabs/node/save_metadata",
      entry_id: r,
      ...n
    }))?.success ? (e((o) => ({
      fleetNodes: o.fleetNodes.map(
        (l) => l.entry_id === r || l.node_id === r ? { ...l, ...n } : l
      )
    })), !0) : !1;
  }
}), ia = "The firmware is still being verified. Give it a minute.";
function Ue(e) {
  return e.ota_in_progress || !!e.action_in_progress || e.recipe?.state === "applying" || e.recipe?.state === "awaiting_ac" || e.setup?.phase === "completing" || e.setup?.phase === "resetting" || e.trial_active;
}
function sa(e) {
  return e.filter(
    (t) => t.update?.available === !0 && t.is_online !== !1 && !Ue(t)
  );
}
function Ce(e) {
  return x((t) => t.fleetNodes.find((r) => r.node_id === e));
}
const Ui = (e, t) => ({
  submitting: {},
  errors: {},
  changelogCache: {},
  flashNode: async (r, n, i) => {
    const { hass: s, fetchFleet: o } = t();
    if (!s?.connection) return !1;
    e((l) => ({
      submitting: { ...l.submitting, [r.node_id]: !0 },
      errors: { ...l.errors, [r.node_id]: "" }
    }));
    try {
      return await s.connection.sendMessagePromise({
        type: "linkerlabs/fleet/flash_node",
        entry_id: r.entry_id,
        target_brand: n,
        target_version: i
      }), await o(!0), !0;
    } catch (l) {
      const c = l instanceof Error ? l.message : String(l);
      return e((u) => ({ errors: { ...u.errors, [r.node_id]: c } })), !1;
    } finally {
      e((l) => ({ submitting: { ...l.submitting, [r.node_id]: !1 } }));
    }
  },
  updateNode: async (r) => {
    const { flashNode: n } = t();
    return !r.brand || !r.update?.available || !r.update.to_version ? !1 : n(r, r.brand, r.update.to_version);
  },
  setNodeChannel: async (r, n) => {
    const { hass: i, fetchFleet: s } = t(), o = await q(i, {
      type: "linkerlabs/fleet/set_node_channel",
      entry_id: r.entry_id,
      channel: n
    });
    return await s(!0), !!o?.success;
  },
  rollbackNode: async (r) => {
    const { hass: n, fleetNodes: i, fetchFleet: s } = t(), o = i.find(
      (c) => c.node_id === r || c.entry_id === r
    );
    if (!o || !n) return !1;
    const l = await q(n, {
      type: "linkerlabs/fleet/rollback_node",
      entry_id: o.entry_id
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  dismissRollbackAlert: async (r) => {
    const { hass: n, fleetNodes: i, fetchFleet: s } = t(), o = i.find(
      (c) => c.node_id === r || c.entry_id === r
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
  cancelFlash: async (r) => {
    const { hass: n, fleetNodes: i, fetchFleet: s } = t(), o = i.find(
      (c) => c.node_id === r || c.entry_id === r
    );
    if (!o || !n) return !1;
    const l = await q(n, {
      type: "linkerlabs/fleet/cancel_flash",
      entry_id: o.entry_id
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  updateAll: async () => {
    const { hass: r, fleetNodes: n, fetchFleet: i } = t(), s = sa(n), o = s.map((l) => l.node_id);
    if (!(!r || o.length === 0)) {
      e((l) => {
        const c = { ...l.submitting };
        for (const u of s) c[u.node_id] = !0;
        return { submitting: c };
      });
      try {
        await q(r, { type: "linkerlabs/fleet/batch_flash", node_ids: o });
      } finally {
        e((l) => {
          const c = { ...l.submitting };
          for (const u of s) c[u.node_id] = !1;
          return { submitting: c };
        }), await i(!0);
      }
    }
  },
  getReleaseNotes: async (r, n) => {
    const { hass: i, changelogCache: s } = t(), o = r || "latest", l = n ? `${n}/${o}` : o;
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
  applyRecipe: async (r, n) => {
    const i = { type: "linkerlabs/node/apply_recipe", entry_id: r.entry_id };
    return "recipeId" in n ? i.recipe_id = n.recipeId : i.custom = n.custom, _e(t, i);
  },
  revertRecipe: async (r) => _e(t, { type: "linkerlabs/node/revert_recipe", entry_id: r.entry_id }),
  useDefaultRecipe: async (r) => _e(t, { type: "linkerlabs/node/use_default_recipe", entry_id: r.entry_id })
}), Wi = (e, t) => ({
  completeSetup: (r) => _e(t, { type: "linkerlabs/node/setup_complete", entry_id: r.entry_id }),
  resetSetup: (r, n) => _e(t, { type: "linkerlabs/node/setup_reset", entry_id: r.entry_id, scope: n })
}), ji = /* @__PURE__ */ new Set(["failed", "cancelled", "expired"]);
function Zi(e) {
  return e?.message || String(e);
}
const Yi = (e, t) => {
  const r = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new WeakSet(), i = (d) => {
    r.get(d)?.(), r.delete(d);
  }, s = (d) => {
    i(d), e((m) => {
      const { [d]: p, ...h } = m.supportJobs;
      return { supportJobs: h };
    });
  }, o = (d) => (m) => {
    if (m === null) return s(d);
    e((p) => ({ supportJobs: { ...p.supportJobs, [m.entry_id]: m } })), ji.has(m.phase) && i(m.entry_id);
  }, l = async (d, m) => {
    const { hass: p } = t();
    if (!p?.connection) return "Not connected to Home Assistant";
    i(d);
    try {
      const h = await p.connection.subscribeMessage(o(d), m, {
        resubscribe: !1
      });
      return r.set(d, h), u(), null;
    } catch (h) {
      return Zi(h);
    }
  }, c = async (d) => {
    r.has(d) || await l(d, { type: "linkerlabs/support/watch", entry_id: d });
  }, u = () => {
    const d = t().hass?.connection;
    !d?.addEventListener || n.has(d) || (n.add(d), d.addEventListener("ready", () => {
      for (const m of [...r.keys()])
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
}, Gi = (e, t) => ({
  subscribeTerminal: async (r, n, i, s) => {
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
          entry_id: r
        }
      );
    } catch (l) {
      const c = l, u = typeof c?.message == "string" ? c.message : String(l);
      return s?.("error", u, typeof c?.code == "string" ? c.code : void 0), () => {
      };
    }
  },
  sendTerminalData: async (r, n) => (await q(t().hass, {
    type: "linkerlabs/terminal/send",
    entry_id: r,
    data: n
  }))?.success ?? !1
}), qi = (e, t) => ({
  expandedNodes: /* @__PURE__ */ new Set(),
  detailNodeId: null,
  requestedTab: null,
  searchQuery: "",
  activeModal: { type: null, node: null },
  setSearchQuery: (r) => e({ searchQuery: r }),
  toggleExpanded: (r) => {
    const { expandedNodes: n, fleetNodes: i, probeNode: s } = t(), o = new Set(n);
    if (o.has(r))
      o.delete(r);
    else {
      o.add(r);
      const l = i.find((c) => c.node_id === r);
      l?.is_online && s(l.entry_id);
    }
    e({ expandedNodes: o });
  },
  openDetail: (r, n) => {
    const { fleetNodes: i, probeNode: s } = t();
    if (r) {
      const o = i.find((l) => l.node_id === r);
      o?.is_online && s(o.entry_id);
    }
    e({ detailNodeId: r, requestedTab: r && n ? { nodeId: r, tab: n } : null });
  },
  showDetailTab: (r, n) => {
    const { expandedNodes: i, fleetNodes: s, probeNode: o } = t(), l = new Set(i);
    if (!l.has(r)) {
      l.add(r);
      const c = s.find((u) => u.node_id === r);
      c?.is_online && o(c.entry_id);
    }
    e({ expandedNodes: l, requestedTab: { nodeId: r, tab: n } });
  },
  takeRequestedTab: (r) => {
    const { requestedTab: n } = t();
    return !n || n.nodeId !== r ? null : (e({ requestedTab: null }), n.tab);
  },
  setActiveModal: (r, n = null, i) => {
    e({ activeModal: { type: r, node: n ?? null, targetVersion: i } });
  }
}), x = Oi((e, t, r) => ({
  hass: null,
  setHass: (n) => {
    e({ hass: n });
  },
  ...Bi(e, t),
  ...Ui(e, t),
  ...Wi(e, t),
  ...Yi(e, t),
  ...Gi(e, t),
  ...qi(e, t)
})), Re = "Health check failed", Ki = {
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
}, Xi = /* @__PURE__ */ new Set(["", "none", "unknown"]);
function Ji(e) {
  const t = typeof e == "string" ? e.trim() : "";
  return Xi.has(t.toLowerCase()) ? null : Ki[t.toLowerCase()] ?? t;
}
const Qi = {
  probation_passed: "Passed its trial",
  ota_started: "Sealed when an update started",
  router_absent: "Sealed without Wi-Fi (router not visible)",
  credentials_changed: "Sealed without Wi-Fi (password seems to have changed)",
  setup_ap_ok: "Sealed after an update through the setup hotspot"
};
function zr(e) {
  const t = typeof e == "string" ? e.trim() : "";
  return t ? Qi[t] ?? t : null;
}
const es = {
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
function Br(e) {
  const t = typeof e == "string" ? e.trim() : "";
  return t ? es[t] ?? { label: t } : null;
}
const ts = {
  auth: "while checking the update password",
  prepare: "while preparing to receive the file",
  write: "while writing the firmware",
  verify: "while checking the received firmware",
  finish: "while finishing the update"
}, as = {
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
function rs(e, t) {
  const r = typeof e == "string" ? e.trim() : "";
  if (!r) return null;
  const n = as[r] ?? r, i = typeof t == "string" ? ts[t.trim()] : void 0;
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
}, oa = "Home Assistant set a new security key. Reconnecting to the adapter.";
function ns(e) {
  const t = (r, n, i, s) => ({ id: r, label: n, value: i, detail: s });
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
const is = (e) => `/config/devices/device/${e}`, ss = "/config/integrations/integration/esphome", We = {
  stable: "Stable",
  prerelease: "Early access"
}, Ht = (e) => e ? `the ${e} port` : "the AC connector", ft = {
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
    fix: ({ port: e }) => `Make sure the adapter is firmly plugged into ${Ht(e)} on the indoor unit.`
  },
  bus_silent: {
    title: "Your AC isn't answering",
    fix: ({ port: e }) => `Check the adapter is in ${Ht(e)}. If it is, the selected AC brand may not match your unit.`
  },
  polarity_reversed: {
    title: "Data lines are swapped",
    fix: ({ port: e }) => `Check the cable at ${Ht(e)}. Some indoor unit models use inverted data lines: pick your model under Connection settings.`
  },
  power_fault: {
    title: "Power problem",
    fix: ({ params: e }) => e.supply_voltage != null ? `The adapter's supply dropped to ${e.supply_voltage} V. Check the cable and connector.` : "The adapter's supply voltage is out of range. Check the cable and connector."
  },
  rolled_back: {
    title: "The last update was reverted",
    fix: ({ params: e }) => {
      const t = Ji(e.reason), r = e.attempted_version ? `Version ${e.attempted_version} didn't start correctly, so the adapter went back to its previous version.` : "The new version didn't start correctly, so the adapter went back to its previous version.";
      return t ? `${r} Reason: ${t}.` : r;
    }
  },
  safe_recovery: {
    title: "The adapter stopped controlling the AC",
    fix: ({ params: e }) => e.hvac_disabled ? "After repeated crashes the adapter switched its control off to protect the unit. Home Assistant cannot change the temperature, mode or fan. The AC keeps its last setting and runs its own thermostat and remote. This does not clear by itself: choose Restart adapter, or unplug the adapter for a few seconds. If it comes back, reinstall the firmware, or use Collect diagnostics and send the file." : "The adapter stopped talking to the AC to protect it. Choose Restart adapter. If this keeps happening, reinstall the firmware."
  }
}, ge = [
  { key: "download", label: "Downloading", hint: "Getting the file and making sure it is intact.", states: ["preflight", "downloading", "verifying"] },
  { key: "install", label: "Installing", hint: "Sending the new version to the adapter.", states: ["flashing"] },
  { key: "restart", label: "Restarting", hint: "The adapter is restarting into the new version.", states: ["rebooting"] },
  { key: "check", label: "Checking", hint: "Trial run: the new version must stay stable, or the adapter switches back by itself.", states: ["verifying_slot"] },
  { key: "connect", label: "Connecting to your AC", hint: "Waiting for your AC to answer on the new version.", states: ["awaiting_ac"] }
];
function os(e) {
  return e ? e === "completed" ? ge.length : ge.findIndex((t) => t.states.includes(e)) : -1;
}
function la(e, t) {
  return e ? `${e.brand_name} · ${e.protocol_port}` : t;
}
const ls = { none: "N", even: "E", odd: "O" };
function dt(e) {
  const t = [];
  return e.baud && t.push(`${e.baud} baud`), e.parity && e.stop_bits ? t.push(`8${ls[e.parity]}${e.stop_bits}`) : e.parity ? t.push(`parity ${e.parity}`) : e.stop_bits && t.push(`${e.stop_bits} stop bit${e.stop_bits === 2 ? "s" : ""}`), t.length ? t.join(" · ") : null;
}
function Te(e) {
  if (e.inv_rx === void 0 && e.inv_tx === void 0) return null;
  const t = [e.inv_rx && "RX", e.inv_tx && "TX"].filter(Boolean);
  return t.length === 0 ? "Normal lines" : `${t.join(" and ")} inverted`;
}
function Da(e) {
  return [Te(e), dt(e)].filter(Boolean).join(" · ") || "No changes";
}
const cs = {
  needs_firmware: "Needs a firmware update",
  needs_format_support: "Needs firmware that can change the baud rate"
}, Oa = [
  { key: "send", label: "Sending settings", states: ["applying"] },
  { key: "check", label: "Checking your AC answers", states: ["awaiting_ac"] }
];
function gt(e) {
  const t = e?.active;
  return t ? t.source === "compiled" || !t.id ? "Standard" : t.id === "custom" ? "Custom" : e?.recipes.find((r) => r.id === t.id)?.name ?? t.id : null;
}
function Ur(e) {
  const t = re[e.health]?.label ?? re.offline.label;
  if (e.health !== "no_ac_response" && e.health !== "fault") return t;
  const r = e.health_reasons?.[0];
  return r && ft[r.code]?.title || t;
}
function ds(e, t) {
  return t === "key_problem" ? { secured: !1, tone: "warn", label: "Security key problem: ESPHome is waiting for you" } : t === "securing" ? { secured: !1, tone: "info", label: `Securing: ${oa}` } : e === void 0 ? null : e ? { secured: !0, tone: "ok", label: "Secured: control, updates and diagnostics are encrypted with the adapter's security key" } : { secured: !1, tone: "muted", label: "Not secured: Home Assistant holds no security key for this adapter" };
}
const us = {
  restarting: "Restarting the adapter",
  rebooting: "Restarting the adapter",
  rolling_back: "Going back to the previous version",
  verifying: "Checking the adapter came back"
}, hs = {
  ota: "The update didn't finish",
  action: "The adapter didn't finish restarting",
  recipe: "The settings weren't applied",
  setup: "The setup didn't finish"
}, jt = {
  offline: "The adapter can't be reached. Check that the indoor unit has power and the adapter is on your Wi-Fi.",
  connect_failed: "Couldn't connect to the adapter. Check that it's on your Wi-Fi, then try again.",
  connection_lost: "The connection to the adapter dropped. Check your Wi-Fi signal, then try again.",
  timeout: "The adapter stopped responding. Give it a minute (or switch its power off and on), then try again.",
  board_rejected: "The adapter refused the request. Try again; if it keeps happening, use Collect diagnostics and send the file.",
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
  board_ota_error: "The adapter ended the update itself. Try again; if it keeps happening, use Collect diagnostics and send the file.",
  unknown: "Something unexpected went wrong. Try again; if it keeps happening, use Collect diagnostics and send the file."
};
function ms(e) {
  return e.process !== "ota" || e.progress == null || e.progress <= 0 || e.progress >= 100 ? null : `It stopped at ${Math.round(e.progress)}%.`;
}
function Oe(e) {
  const t = jt[e.code] ?? jt.unknown, r = e.code === "board_ota_error" || e.code === "image_rejected" ? rs(e.reason, e.stage) : null, n = r ? `${r} ${t}` : t, i = ms(e);
  return { title: hs[e.process], hint: i ? `${i} ${n}` : n };
}
function ps(e, t, r) {
  if (!e.key || e.key === t.key) return [];
  const n = e.name ?? e.key, i = [`The adapter switches from ${n} to ${t.brand_name} and talks to your AC in a different way.`];
  return r && i.push(`The connection settings you saved for ${n} are reset once the new firmware has started successfully.`), i.push(`The ${n} firmware stays on the adapter, so you can go back afterwards.`), i;
}
function fs(e) {
  switch (e?.status) {
    case "verified":
      return { genuine: !0, tone: "ok", label: "Genuine LinkerLabs hardware: signed by the shop and verified" };
    case "invalid":
      return { genuine: !1, tone: "warn", label: "Not verified: the signature does not match this board" };
    case "unknown_key":
      return { genuine: !1, tone: "warn", label: "Signed with a key this version does not know: update the integration" };
    default:
      return null;
  }
}
function Pa(e) {
  return !e || e.status === "unknown" ? null : { text: e.label ?? e.status, genuine: e.status === "verified" };
}
const Wr = {
  ok: "text-ok",
  info: "text-info",
  warn: "text-warn",
  fault: "text-fault",
  muted: "text-ha-muted"
}, gs = {
  ok: "bg-ok/10 text-ok",
  info: "bg-info/10 text-info",
  warn: "bg-warn/15 text-warn",
  fault: "bg-fault/10 text-fault",
  muted: "bg-ha-card-subtle text-ha-muted"
}, jr = ({
  health: e,
  label: t,
  className: r,
  dot: n = !0
}) => {
  const { label: i, tone: s } = re[e] ?? re.offline, o = t ?? i, l = e === "updating" || e === "verifying" || e === "maintenance" || e === "securing";
  return /* @__PURE__ */ a(
    "span",
    {
      className: _(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
        gs[s],
        r
      ),
      children: [
        n && /* @__PURE__ */ a("span", { className: _("h-2 w-2 rounded-full bg-current", l && "animate-pulse"), "aria-hidden": !0 }),
        o
      ]
    }
  );
}, Pe = oe(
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
Pe.displayName = "Progress";
var bs = "M6.59,0.66C8.93,-1.15 11.47,1.06 12.04,4.5C12.47,4.5 12.89,4.62 13.27,4.84C13.79,4.24 14.25,3.42 14.07,2.5C13.65,0.35 16.06,-1.39 18.35,1.58C20.16,3.92 17.95,6.46 14.5,7.03C14.5,7.46 14.39,7.89 14.16,8.27C14.76,8.78 15.58,9.24 16.5,9.06C18.63,8.64 20.38,11.04 17.41,13.34C15.07,15.15 12.53,12.94 11.96,9.5C11.53,9.5 11.11,9.37 10.74,9.15C10.22,9.75 9.75,10.58 9.93,11.5C10.35,13.64 7.94,15.39 5.65,12.42C3.83,10.07 6.05,7.53 9.5,6.97C9.5,6.54 9.63,6.12 9.85,5.74C9.25,5.23 8.43,4.76 7.5,4.94C5.37,5.36 3.62,2.96 6.59,0.66M5,16H7A2,2 0 0,1 9,18V24H7V22H5V24H3V18A2,2 0 0,1 5,16M5,18V20H7V18H5M12.93,16H15L12.07,24H10L12.93,16M18,16H21V18H18V22H21V24H18A2,2 0 0,1 16,22V18A2,2 0 0,1 18,16Z", ws = "M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z", vs = "M8.27,3L3,8.27V15.73L8.27,21H15.73C17.5,19.24 21,15.73 21,15.73V8.27L15.73,3M9.1,5H14.9L19,9.1V14.9L14.9,19H9.1L5,14.9V9.1M11,15H13V17H11V15M11,7H13V13H11V7", xs = "M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16", ys = "M19.5,3.09L15,7.59V4H13V11H20V9H16.41L20.91,4.5L19.5,3.09M4,13V15H7.59L3.09,19.5L4.5,20.91L9,16.41V20H11V13H4Z", _s = "M11,4H13V16L18.5,10.5L19.92,11.92L12,19.84L4.08,11.92L5.5,10.5L11,16V4Z", ks = "M10,21V19H6.41L10.91,14.5L9.5,13.09L5,17.59V14H3V21H10M14.5,10.91L19,6.41V10H21V3H14V5H17.59L13.09,9.5L14.5,10.91Z", Ns = "M12,7L17,12H14V16H10V12H7L12,7M12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20Z", Cs = "M20,8H17.19C16.74,7.2 16.12,6.5 15.37,6L17,4.41L15.59,3L13.42,5.17C12.96,5.06 12.5,5 12,5C11.5,5 11.05,5.06 10.59,5.17L8.41,3L7,4.41L8.62,6C7.87,6.5 7.26,7.21 6.81,8H4V10H6.09C6.03,10.33 6,10.66 6,11V12H4V14H6V15C6,15.34 6.03,15.67 6.09,16H4V18H6.81C8.47,20.87 12.14,21.84 15,20.18C15.91,19.66 16.67,18.9 17.19,18H20V16H17.91C17.97,15.67 18,15.34 18,15V14H20V12H18V11C18,10.66 17.97,10.33 17.91,10H20V8M16,15A4,4 0 0,1 12,19A4,4 0 0,1 8,15V11A4,4 0 0,1 12,7A4,4 0 0,1 16,11V15M14,10V12H10V10H14M10,14H14V16H10V14Z", As = "M7.05 3.5C5.68 4.88 5.68 7.1 7.05 8.47L15.54 16.95C16.12 17.54 16.12 18.5 15.54 19.07C14.95 19.66 14 19.66 13.41 19.07L9.17 14.83L10.23 13.77L6.7 10.23L6.34 10.59L4.93 9.17C4.54 8.78 3.91 8.78 3.5 9.17L2.1 10.59C1.71 11 1.71 11.61 2.1 12L3.5 13.41L3.16 13.77L6.7 17.3L7.76 16.24L12 20.5C13.37 21.85 15.58 21.85 16.95 20.5C18.32 19.12 18.32 16.9 16.95 15.54L8.46 7.05C7.88 6.46 7.88 5.5 8.46 4.93C9.05 4.34 10 4.34 10.59 4.93L14.83 9.17L13.77 10.23L17.3 13.77L17.66 13.41L19.07 14.83C19.46 15.22 20.1 15.22 20.5 14.83L21.9 13.41C22.29 13 22.29 12.39 21.9 12L20.5 10.59L20.84 10.23L17.3 6.7L16.24 7.76L12 3.5C10.63 2.15 8.42 2.15 7.05 3.5M2.81 11.29L4.22 9.88L5.64 11.29L4.22 12.71M18.36 12.71L19.78 11.29L21.19 12.71L19.78 14.12Z", Ls = "M12 12H17V17H12V12M19 3H18V1H16V3H8V1H6V3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M19 5V7H5V5H19M5 19V9H19V19H5Z", Ss = "M12 2C17.5 2 22 6.5 22 12S17.5 22 12 22 2 17.5 2 12 6.5 2 12 2M12 4C10.1 4 8.4 4.6 7.1 5.7L18.3 16.9C19.3 15.5 20 13.8 20 12C20 7.6 16.4 4 12 4M16.9 18.3L5.7 7.1C4.6 8.4 4 10.1 4 12C4 16.4 7.6 20 12 20C13.9 20 15.6 19.4 16.9 18.3Z", Hs = "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z", Ts = "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z", Ms = "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z", Vs = "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z", $s = "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z", Rs = "M6,4H18V5H21V7H18V9H21V11H18V13H21V15H18V17H21V19H18V20H6V19H3V17H6V15H3V13H6V11H3V9H6V7H3V5H6V4M11,15V18H12V15H11M13,15V18H14V15H13M15,15V18H16V15H15Z", Es = "M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z", Ds = "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z", Os = "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z", Ps = "M6.5 20Q4.22 20 2.61 18.43 1 16.85 1 14.58 1 12.63 2.17 11.1 3.35 9.57 5.25 9.15 5.88 6.85 7.75 5.43 9.63 4 12 4 14.93 4 16.96 6.04 19 8.07 19 11 20.73 11.2 21.86 12.5 23 13.78 23 15.5 23 17.38 21.69 18.69 20.38 20 18.5 20H13Q12.18 20 11.59 19.41 11 18.83 11 18V12.85L9.4 14.4L8 13L12 9L16 13L14.6 14.4L13 12.85V18H18.5Q19.55 18 20.27 17.27 21 16.55 21 15.5 21 14.45 20.27 13.73 19.55 13 18.5 13H17V11Q17 8.93 15.54 7.46 14.08 6 12 6 9.93 6 8.46 7.46 7 8.93 7 11H6.5Q5.05 11 4.03 12.03 3 13.05 3 14.5 3 15.95 4.03 17 5.05 18 6.5 18H9V20M12 13Z", Fs = "M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z", Is = "M20,19V7H4V19H20M20,3A2,2 0 0,1 22,5V19A2,2 0 0,1 20,21H4A2,2 0 0,1 2,19V5C2,3.89 2.9,3 4,3H20M13,17V15H18V17H13M9.58,13L5.57,9H8.4L11.7,12.3C12.09,12.69 12.09,13.33 11.7,13.72L8.42,17H5.59L9.58,13Z", zs = "M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z", Bs = "M17 3H5C3.89 3 3 3.9 3 5V19C3 20.1 3.89 21 5 21H19C20.1 21 21 20.1 21 19V7L17 3M19 19H5V5H16.17L19 7.83V19M12 12C10.34 12 9 13.34 9 15S10.34 18 12 18 15 16.66 15 15 13.66 12 12 12M6 6H15V10H6V6Z", Us = "M19,1L17.74,3.75L15,5L17.74,6.26L19,9L20.25,6.26L23,5L20.25,3.75M9,4L6.5,9.5L1,12L6.5,14.5L9,20L11.5,14.5L17,12L11.5,9.5M19,15L17.74,17.74L15,19L17.74,20.25L19,23L20.25,20.25L23,19L20.25,17.74", Ws = "M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z", js = "M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z", Zs = "M14,2L20,8V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2H14M18,20V9H13V4H6V20H18M12,12L16,16H13.5V19H10.5V16H8L12,12Z", Ys = "M7,2H17L13.5,9H17L10,22V14H7V2M9,4V12H12V14.66L14,11H10.24L13.76,4H9Z", Gs = "M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M12,4A6,6 0 0,0 6,10C6,13.31 8.69,16 12.1,16L11.22,13.77C10.95,13.29 11.11,12.68 11.59,12.4L12.45,11.9C12.93,11.63 13.54,11.79 13.82,12.27L15.74,14.69C17.12,13.59 18,11.9 18,10A6,6 0 0,0 12,4M12,9A1,1 0 0,1 13,10A1,1 0 0,1 12,11A1,1 0 0,1 11,10A1,1 0 0,1 12,9M7,18A1,1 0 0,0 6,19A1,1 0 0,0 7,20A1,1 0 0,0 8,19A1,1 0 0,0 7,18M12.09,13.27L14.58,19.58L17.17,18.08L12.95,12.77L12.09,13.27Z", qs = "M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3", Ks = "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z", Xs = "M12,18.54L19.37,12.8L21,14.07L12,21.07L3,14.07L4.62,12.81L12,18.54M12,16L3,9L12,2L21,9L12,16M12,4.53L6.26,9L12,13.47L17.74,9L12,4.53Z", Js = "M12,4V2A10,10 0 0,0 2,12H4A8,8 0 0,1 12,4Z", Qs = "M10 13C11.1 13 12 13.89 12 15C12 16.11 11.11 17 10 17S8 16.11 8 15 8.9 13 10 13M18 1C15.24 1 13 3.24 13 6V8H4C2.9 8 2 8.9 2 10V20C2 21.1 2.9 22 4 22H16C17.1 22 18 21.1 18 20V10C18 8.9 17.1 8 16 8H15V6C15 4.34 16.34 3 18 3S21 4.34 21 6V8H23V6C23 3.24 20.76 1 18 1M16 10V20H4V10H16Z", eo = "M12,17C10.89,17 10,16.1 10,15C10,13.89 10.89,13 12,13A2,2 0 0,1 14,15A2,2 0 0,1 12,17M18,20V10H6V20H18M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6C4.89,22 4,21.1 4,20V10C4,8.89 4.89,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z", to = "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z", ao = "M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z", ro = "M14,19H18V5H14M6,19H10V5H6V19Z", no = "M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z", io = "M8,5.14V19.14L19,12.14L8,5.14Z", so = "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z", oo = "M3,13H5.79L10.1,4.79L11.28,13.75L14.5,9.66L17.83,13H21V15H17L14.67,12.67L9.92,18.73L8.94,11.31L7,15H3V13Z", lo = "M12,10A2,2 0 0,1 14,12C14,12.5 13.82,12.94 13.53,13.29L16.7,22H14.57L12,14.93L9.43,22H7.3L10.47,13.29C10.18,12.94 10,12.5 10,12A2,2 0 0,1 12,10M12,8A4,4 0 0,0 8,12C8,12.5 8.1,13 8.28,13.46L7.4,15.86C6.53,14.81 6,13.47 6,12A6,6 0 0,1 12,6A6,6 0 0,1 18,12C18,13.47 17.47,14.81 16.6,15.86L15.72,13.46C15.9,13 16,12.5 16,12A4,4 0 0,0 12,8M12,4A8,8 0 0,0 4,12C4,14.36 5,16.5 6.64,17.94L5.92,19.94C3.54,18.11 2,15.23 2,12A10,10 0 0,1 12,2A10,10 0 0,1 22,12C22,15.23 20.46,18.11 18.08,19.94L17.36,17.94C19,16.5 20,14.36 20,12A8,8 0 0,0 12,4Z", co = "M17.65,6.35C16.2,4.9 14.21,4 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z", uo = "M12,4C14.1,4 16.1,4.8 17.6,6.3C20.7,9.4 20.7,14.5 17.6,17.6C15.8,19.5 13.3,20.2 10.9,19.9L11.4,17.9C13.1,18.1 14.9,17.5 16.2,16.2C18.5,13.9 18.5,10.1 16.2,7.7C15.1,6.6 13.5,6 12,6V10.6L7,5.6L12,0.6V4M6.3,17.6C3.7,15 3.3,11 5.1,7.9L6.6,9.4C5.5,11.6 5.9,14.4 7.8,16.2C8.3,16.7 8.9,17.1 9.6,17.4L9,19.4C8,19 7.1,18.4 6.3,17.6Z", ho = "M16.89,15.5L18.31,16.89C19.21,15.73 19.76,14.39 19.93,13H17.91C17.77,13.87 17.43,14.72 16.89,15.5M13,17.9V19.92C14.39,19.75 15.74,19.21 16.9,18.31L15.46,16.87C14.71,17.41 13.87,17.76 13,17.9M19.93,11C19.76,9.61 19.21,8.27 18.31,7.11L16.89,8.53C17.43,9.28 17.77,10.13 17.91,11M15.55,5.55L11,1V4.07C7.06,4.56 4,7.92 4,12C4,16.08 7.05,19.44 11,19.93V17.91C8.16,17.43 6,14.97 6,12C6,9.03 8.16,6.57 11,6.09V10L15.55,5.55Z", mo = "M2,21L23,12L2,3V10L17,12L2,14V21Z", po = "M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M11,7H13V13H11V7M11,15H13V17H11V15Z", fo = "M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M10,17L6,13L7.41,11.59L10,14.17L16.59,7.58L18,9", go = "M13,14C9.64,14 8.54,15.35 8.18,16.24C9.25,16.7 10,17.76 10,19A3,3 0 0,1 7,22A3,3 0 0,1 4,19C4,17.69 4.83,16.58 6,16.17V7.83C4.83,7.42 4,6.31 4,5A3,3 0 0,1 7,2A3,3 0 0,1 10,5C10,6.31 9.17,7.42 8,7.83V13.12C8.88,12.47 10.16,12 12,12C14.67,12 15.56,10.66 15.85,9.77C14.77,9.32 14,8.25 14,7A3,3 0 0,1 17,4A3,3 0 0,1 20,7C20,8.34 19.12,9.5 17.91,9.86C17.65,11.29 16.68,14 13,14M7,18A1,1 0 0,0 6,19A1,1 0 0,0 7,20A1,1 0 0,0 8,19A1,1 0 0,0 7,18M7,4A1,1 0 0,0 6,5A1,1 0 0,0 7,6A1,1 0 0,0 8,5A1,1 0 0,0 7,4M17,6A1,1 0 0,0 16,7A1,1 0 0,0 17,8A1,1 0 0,0 18,7A1,1 0 0,0 17,6Z", bo = "M21,9L17,5V8H10V10H17V13M7,11L3,15L7,19V16H14V14H7V11Z", wo = "M5,3C3.89,3 3,3.89 3,5V19C3,20.11 3.89,21 5,21H19C20.11,21 21,20.11 21,19V5C21,3.89 20.11,3 19,3H5M5,5H19V19H5V5M7,7V9H17V7H7M7,11V13H17V11H7M7,15V17H14V15H7Z", vo = "M9,3V4H4V6H5V19A2,2 0 0,0 7,21H17A2,2 0 0,0 19,19V6H20V4H15V3H9M7,6H17V19H7V6M9,8V17H11V8H9M13,8V17H15V8H13Z", xo = "M3,17V19H9V17H3M3,5V7H13V5H3M13,21V19H21V17H13V15H11V21H13M7,9V11H3V13H7V15H9V9H7M21,13V11H11V13H21M15,9H17V7H21V5H17V3H15V9Z", yo = "M13.5,7A6.5,6.5 0 0,1 20,13.5A6.5,6.5 0 0,1 13.5,20H10V18H13.5C16,18 18,16 18,13.5C18,11 16,9 13.5,9H7.83L10.91,12.09L9.5,13.5L4,8L9.5,2.5L10.92,3.91L7.83,7H13.5M6,18H8V20H6V18Z", _o = "M12,21L15.6,16.2C14.6,15.45 13.35,15 12,15C10.65,15 9.4,15.45 8.4,16.2L12,21M12,3C7.95,3 4.21,4.34 1.2,6.6L3,9C5.5,7.12 8.62,6 12,6C15.38,6 18.5,7.12 21,9L22.8,6.6C19.79,4.34 16.05,3 12,3M12,9C9.3,9 6.81,9.89 4.8,11.4L6.6,13.8C8.1,12.67 9.97,12 12,12C14.03,12 15.9,12.67 17.4,13.8L19.2,11.4C17.19,9.89 14.7,9 12,9Z", ko = "M2.28,3L1,4.27L2.47,5.74C2.04,6 1.61,6.29 1.2,6.6L3,9C3.53,8.6 4.08,8.25 4.66,7.93L6.89,10.16C6.15,10.5 5.44,10.91 4.8,11.4L6.6,13.8C7.38,13.22 8.26,12.77 9.2,12.47L11.75,15C10.5,15.07 9.34,15.5 8.4,16.2L12,21L14.46,17.73L17.74,21L19,19.72M12,3C9.85,3 7.8,3.38 5.9,4.07L8.29,6.47C9.5,6.16 10.72,6 12,6C15.38,6 18.5,7.11 21,9L22.8,6.6C19.79,4.34 16.06,3 12,3M12,9C11.62,9 11.25,9 10.88,9.05L14.07,12.25C15.29,12.53 16.43,13.07 17.4,13.8L19.2,11.4C17.2,9.89 14.7,9 12,9Z", No = "M21,5H3V7H21V5M3,19H10V17H3V19M3,13H18C19,13 20,13.43 20,15C20,16.57 19,17 18,17H16V15L12,18L16,21V19H18C20.95,19 22,17.73 22,15C22,12.28 21,11 18,11H3V13Z";
function T(e, t) {
  const r = ({ className: n, title: i, ...s }) => /* @__PURE__ */ a(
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
        i && /* @__PURE__ */ a("title", { children: i }),
        /* @__PURE__ */ a("path", { d: e })
      ]
    }
  );
  return r.displayName = t, r;
}
const Co = T(oo, "Activity"), je = T(bs, "AirConditioner"), bt = T(ws, "AlertCircle"), Tt = T(vs, "AlertOctagon"), te = T(xs, "AlertTriangle"), Zr = T(_s, "ArrowDown"), Ao = T(Ns, "ArrowUpCircle");
T(Ss, "Ban");
T(Cs, "Bug");
const Lo = T(As, "Cable");
T(Ls, "Calendar");
const se = T(Hs, "Check"), he = T(Ts, "CheckCircle2"), $e = T(Ms, "ChevronDown"), So = T(Vs, "ChevronRight");
T($s, "ChevronUp");
const Fa = T(Es, "Circle"), Yr = T(Ds, "Clock"), ca = T(zs, "Copy"), Ho = T(Rs, "Cpu"), Gr = T(js, "Download"), Me = T(wo, "FileText"), qr = T(Zs, "FileUp");
T(go, "GitBranch");
T(Gs, "HardDrive");
const Kr = T(qs, "History"), ie = T(Ks, "Info");
T(Xs, "Layers");
const Z = T(Js, "Loader2"), To = T(eo, "Lock"), Mo = T(Qs, "LockOpen");
T(ks, "Maximize2");
T(ys, "Minimize2");
const Vo = T(Ws, "MoreVertical"), $o = T(ao, "ExternalLink"), Ro = T(ro, "Pause"), Eo = T(io, "Play"), Ze = T(so, "Plus");
T(lo, "Radio");
const Do = T(co, "RefreshCw"), Fe = T(uo, "RotateCcw");
T(ho, "RotateCw");
const Oo = T(Bs, "Save"), da = T(to, "Search"), Po = T(mo, "Send"), Xr = T(no, "Pencil"), Jr = T(Fs, "Settings"), Qr = T(po, "ShieldAlert"), ua = T(fo, "ShieldCheck");
T(xo, "Sliders");
T(Us, "Sparkles");
const Fo = T(bo, "SwapHorizontal"), ha = T(Is, "Terminal"), ma = T(vo, "Trash2"), Io = T(yo, "Undo"), en = T(Ps, "UploadCloud");
T(_o, "Wifi");
const tn = T(ko, "WifiOff"), zo = T(No, "WrapText"), wt = T(Os, "X");
T(Ys, "Zap");
function Bo(e, t) {
  const r = e === "verifying_slot", [n, i] = N(null), [s, o] = N(() => Date.now());
  return I(() => {
    if (!r) {
      i(null);
      return;
    }
    i((c) => c ?? { startedAt: Date.now(), total: null }), o(Date.now());
    const l = setInterval(() => o(Date.now()), 1e3);
    return () => clearInterval(l);
  }, [r]), I(() => {
    r && t && t > 0 && i((l) => l && l.total === null ? { ...l, total: t } : l);
  }, [r, t]), n ? { elapsed: Math.max(0, Math.floor((s - n.startedAt) / 1e3)), total: n.total } : null;
}
function Uo(e) {
  if (e.total === null) return `${e.elapsed} s`;
  const t = e.total - e.elapsed;
  return t > 0 ? `${t} s left` : "Almost done";
}
const vt = ({ state: e, progress: t, probationS: r, extended: n = !1, compact: i = !1 }) => {
  const s = os(e), o = ge[Math.max(0, Math.min(s, ge.length - 1))], l = e === "flashing", c = Bo(e, n ? null : r), u = n && e === "verifying_slot" ? { label: "waiting for Wi-Fi" } : c ? { label: Uo(c) } : null;
  return i ? /* @__PURE__ */ a("div", { className: "w-full min-w-0 space-y-1.5", children: [
    /* @__PURE__ */ a("div", { className: "flex items-center justify-between gap-2 text-sm", children: [
      /* @__PURE__ */ a("span", { className: "flex items-center gap-2 min-w-0 text-ha-text", children: [
        /* @__PURE__ */ a(Z, { className: "h-4 w-4 animate-spin text-info shrink-0" }),
        /* @__PURE__ */ a("span", { className: "truncate", children: [
          o ? o.label : "Preparing",
          "…"
        ] }),
        u && /* @__PURE__ */ a("span", { className: "text-ha-muted shrink-0 tabular-nums", children: [
          "· ",
          u.label
        ] })
      ] }),
      /* @__PURE__ */ a("span", { className: "text-xs text-ha-muted shrink-0", children: [
        "Step ",
        Math.max(1, s + 1),
        " of ",
        ge.length
      ] })
    ] }),
    l && /* @__PURE__ */ a(Pe, { value: t, className: "h-1.5 border-0" })
  ] }) : /* @__PURE__ */ a("div", { className: "space-y-3", children: [
    /* @__PURE__ */ a("ol", { className: "space-y-2.5", children: ge.map((d, m) => {
      const p = m < s, h = m === s;
      return /* @__PURE__ */ a("li", { className: "flex items-center gap-3 text-sm", children: [
        /* @__PURE__ */ a(
          "span",
          {
            className: _(
              "h-6 w-6 rounded-full flex items-center justify-center shrink-0 border",
              p && "bg-ok text-primary-foreground border-ok",
              h && "border-info text-info",
              !p && !h && "border-ha-border text-ha-muted"
            ),
            children: p ? /* @__PURE__ */ a(se, { className: "h-4 w-4" }) : h ? /* @__PURE__ */ a(Z, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ a("span", { className: "text-xs", children: m + 1 })
          }
        ),
        /* @__PURE__ */ a("span", { className: _(h ? "text-ha-text font-medium" : p ? "text-ha-text" : "text-ha-muted"), children: [
          d.label,
          h && d.key === "install" ? ` (${Math.round(t)}%)` : "",
          h && u && d.key === "check" && /* @__PURE__ */ a("span", { className: "font-normal text-info tabular-nums", children: [
            " · ",
            u.label
          ] })
        ] })
      ] }, d.key);
    }) }),
    o && s >= 0 && s < ge.length && /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: o.hint })
  ] });
}, Wo = oe(
  ({ className: e, variant: t = "default", padding: r = "default", ...n }, i) => {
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
    return /* @__PURE__ */ a(
      "div",
      {
        ref: i,
        className: _(
          "rounded-xl border transition-all font-sans",
          s[t],
          o[r],
          e
        ),
        ...n
      }
    );
  }
);
Wo.displayName = "OpenCard";
const jo = ({
  variant: e = "warning",
  icon: t,
  title: r,
  description: n,
  actions: i,
  className: s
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
      i && /* @__PURE__ */ a("div", { className: "shrink-0 flex items-center gap-2 self-start sm:self-center", children: i })
    ]
  }
), pa = ta({}), Zo = ({ open: e, onOpenChange: t, children: r }) => /* @__PURE__ */ a(pa.Provider, { value: { open: e, onOpenChange: t }, children: r }), an = oe(({ className: e, ...t }, r) => {
  const { onOpenChange: n } = ze(pa);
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
an.displayName = "DialogOverlay";
const Yo = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
  full: "max-w-6xl"
}, rn = oe(({ className: e, children: t, size: r = "md", overlayClassName: n, ...i }, s) => {
  const { open: o, onOpenChange: l } = ze(pa), c = Si();
  if (I(() => {
    if (!o) return;
    const d = (m) => {
      m.key === "Escape" && l?.(!1);
    };
    return window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d);
  }, [o, l]), !o) return null;
  const u = /* @__PURE__ */ a(
    "div",
    {
      className: _(
        "fixed inset-0 z-50 overflow-y-auto overscroll-contain p-2 sm:p-4 md:p-6 flex min-h-full items-center justify-center",
        n
      ),
      children: [
        /* @__PURE__ */ a(an, {}),
        /* @__PURE__ */ a(
          "div",
          {
            ref: s,
            role: "dialog",
            "aria-modal": "true",
            className: _(
              "relative z-50 flex flex-col w-full my-auto min-h-0",
              // Responsive max height preventing off-screen overflow on mobile
              // Follows the overlay (fixed inset-0, padded), not viewport units: the panel can sit under Home Assistant chrome
              "max-h-full",
              // Size tiers
              Yo[r],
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
              /* @__PURE__ */ a(
                "button",
                {
                  type: "button",
                  onClick: () => l?.(!1),
                  "aria-label": "Close dialog",
                  className: "absolute right-3 top-3 sm:right-4 sm:top-4 z-10 rounded-lg p-1.5 text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle transition-colors focus:outline-none focus:ring-1 focus:ring-ha-primary",
                  children: [
                    /* @__PURE__ */ a(wt, { className: "h-4 w-4" }),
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
  return c ? Ar(u, c) : u;
});
rn.displayName = "DialogContent";
const nn = ({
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
nn.displayName = "DialogBody";
const sn = ({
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
sn.displayName = "DialogHeader";
const on = ({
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
on.displayName = "DialogFooter";
const ln = oe(({ className: e, ...t }, r) => /* @__PURE__ */ a(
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
ln.displayName = "DialogTitle";
const cn = oe(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "p",
  {
    ref: r,
    className: _("text-sm text-muted-foreground", e),
    ...t
  }
));
cn.displayName = "DialogDescription";
const Ia = {
  e: "right-0 top-4 bottom-4 w-2 cursor-ew-resize",
  w: "left-0 top-4 bottom-4 w-2 cursor-ew-resize",
  s: "bottom-0 left-4 right-4 h-2 cursor-ns-resize",
  se: "bottom-0 right-0 h-5 w-5 cursor-nwse-resize",
  sw: "bottom-0 left-0 h-5 w-5 cursor-nesw-resize"
}, Go = ({
  handleProps: e,
  className: t
}) => /* @__PURE__ */ a("div", { className: _("hidden sm:block", t), "aria-hidden": !0, children: [
  Object.keys(Ia).map((r) => /* @__PURE__ */ a(
    "div",
    {
      "data-edge": r,
      title: "Drag to resize · double-click to reset",
      className: _("absolute z-20 touch-none select-none", Ia[r]),
      ...e
    },
    r
  )),
  /* @__PURE__ */ a("span", { className: "pointer-events-none absolute bottom-1.5 right-1.5 h-2.5 w-2.5 border-b-2 border-r-2 border-ha-muted/50 rounded-br-sm" })
] });
function qo(e) {
  if (!e) return null;
  try {
    const t = JSON.parse(localStorage.getItem(e) ?? "null");
    return t && Number.isFinite(t.w) && Number.isFinite(t.h) ? { w: t.w, h: t.h } : null;
  } catch {
    return null;
  }
}
function Mt(e, t) {
  if (e)
    try {
      t ? localStorage.setItem(e, JSON.stringify(t)) : localStorage.removeItem(e);
    } catch {
    }
}
const za = (e, t, r) => Math.min(Math.max(e, t), Math.max(t, r));
function Ko({
  minWidth: e = 560,
  minHeight: t = 420,
  margin: r = 24,
  storageKey: n
} = {}) {
  const i = J(null), s = J(null), [o, l] = N(() => qo(n)), [c, u] = N(!1), d = (f, g) => {
    f.style.width = `${g.w}px`, f.style.height = `${g.h}px`;
  }, m = Q(() => {
    const f = (g, b) => {
      const v = s.current;
      if (!v) return;
      cancelAnimationFrame(v.raf), s.current = null, g.currentTarget.releasePointerCapture?.(g.pointerId), u(!1);
      const y = i.current;
      y && (delete y.dataset.resizing, y.style.willChange = ""), b && v.moved && (y && d(y, v.next), l(v.next), Mt(n, v.next));
    };
    return {
      onPointerDown: (g) => {
        const b = i.current;
        if (g.button !== 0 || !b) return;
        const v = b.getBoundingClientRect();
        s.current = {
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
        const b = s.current, v = i.current;
        if (!b || !v) return;
        const y = g.clientX - b.startX, w = g.clientY - b.startY;
        let { w: C, h: M } = b.next;
        b.edge.includes("e") && (C = b.startW + 2 * y), (b.edge === "w" || b.edge === "sw") && (C = b.startW - 2 * y), b.edge.includes("s") && (M = b.startH + 2 * w), b.next = {
          w: za(C, e, window.innerWidth - r * 2),
          h: za(M, t, window.innerHeight - r * 2)
        }, b.moved || (b.moved = !0, v.style.maxWidth = "none", v.style.willChange = "width, height", v.dataset.resizing = "true", u(!0)), b.raf || (b.raf = requestAnimationFrame(() => {
          b.raf = 0, d(v, b.next);
        }));
      },
      onPointerUp: (g) => f(g, !0),
      onPointerCancel: (g) => f(g, !1),
      onDoubleClick: () => {
        l(null), Mt(n, null);
      }
    };
  }, [e, t, r, n]), p = Q(
    () => o ? { width: `min(${o.w}px, 100%)`, height: o.h, maxWidth: "none" } : void 0,
    [o]
  ), h = X(() => {
    l(null), Mt(n, null);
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
const ee = ({
  open: e,
  onOpenChange: t,
  size: r = "md",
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
  const f = Ko(typeof h == "object" ? h : {}), g = !!h, b = g && f.fixed;
  return /* @__PURE__ */ a(Zo, { open: e, onOpenChange: t, children: /* @__PURE__ */ a(
    rn,
    {
      ref: g ? f.ref : void 0,
      style: g ? f.style : void 0,
      size: r,
      className: _("overflow-hidden", m),
      children: [
        (n || s || i || c) && /* @__PURE__ */ a(sn, { className: "border-b border-ha-border pb-3 sm:pb-4 text-left", children: /* @__PURE__ */ a("div", { className: "flex flex-wrap items-start justify-between gap-3 pr-8", children: [
          /* @__PURE__ */ a("div", { className: "flex items-start gap-2.5 sm:gap-3 min-w-0", children: [
            s && /* @__PURE__ */ a(
              "div",
              {
                className: _(
                  "h-9 w-9 sm:h-10 sm:w-10 rounded-xl shrink-0 flex items-center justify-center border border-ha-border bg-ha-card-subtle text-ha-primary",
                  o
                ),
                children: s
              }
            ),
            /* @__PURE__ */ a("div", { className: "min-w-0 space-y-0.5", children: [
              n && /* @__PURE__ */ a(ln, { className: "text-sm sm:text-base font-medium text-ha-text flex flex-wrap items-center gap-2", children: [
                /* @__PURE__ */ a("span", { children: n }),
                l
              ] }),
              i && /* @__PURE__ */ a(cn, { className: "text-xs text-ha-muted leading-relaxed line-clamp-2 sm:line-clamp-none", children: i })
            ] })
          ] }),
          c && /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 shrink-0 self-center", children: c })
        ] }) }),
        d && /* @__PURE__ */ a(nn, { className: _("py-1", b && "flex flex-col", p), children: typeof d == "function" ? d({ fixed: b }) : d }),
        u && /* @__PURE__ */ a(on, { className: "pt-2 sm:pt-3 border-t border-ha-border", children: u }),
        g && /* @__PURE__ */ a(Go, { handleProps: f.handleProps })
      ]
    }
  ) });
};
function Ba(e) {
  return e == null || e === "" || e === "unknown" || e === "None" || e === "—" || e === "N/A" || typeof e == "number" && isNaN(e);
}
const ve = ({
  value: e,
  format: t,
  unit: r,
  placeholder: n = "—",
  isMismatch: i = !1,
  mismatchReason: s,
  className: o,
  placeholderClassName: l,
  title: c
}) => {
  if (Ba(e))
    return /* @__PURE__ */ a(
      "span",
      {
        className: _("text-ha-muted/60 font-mono select-none tracking-widest", l, o),
        title: c || "No telemetry received from node",
        children: n
      }
    );
  const u = t ? t(e) : e;
  return Ba(u) ? /* @__PURE__ */ a(
    "span",
    {
      className: _("text-ha-muted/60 font-mono select-none tracking-widest", l, o),
      title: c || "No telemetry received from node",
      children: n
    }
  ) : /* @__PURE__ */ a(
    "span",
    {
      className: _(
        "inline-flex items-center gap-1",
        i && "text-warn font-semibold",
        o
      ),
      title: i ? s || "Telemetry mismatch detected" : c,
      children: [
        /* @__PURE__ */ a("span", { children: [
          u,
          r ? ` ${r}` : ""
        ] }),
        i && /* @__PURE__ */ a(
          "span",
          {
            className: "inline-block w-1.5 h-1.5 rounded-full bg-warn shrink-0",
            title: s || "Mismatch detected"
          }
        )
      ]
    }
  );
}, Xo = ({
  icon: e,
  title: t,
  description: r,
  badge: n,
  children: i,
  disabled: s = !1,
  onClick: o,
  className: l,
  noBorder: c = !1
}) => /* @__PURE__ */ a(
  "div",
  {
    onClick: s ? void 0 : o,
    className: _(
      "py-3 sm:py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4",
      !c && "border-b border-ha-border/60",
      s && "opacity-50 pointer-events-none",
      o && !s && "cursor-pointer hover:bg-ha-card-subtle/40 -mx-2 px-2 rounded-lg transition-colors",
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
      /* @__PURE__ */ a("div", { className: "shrink-0 flex items-center justify-end self-end sm:self-center", children: i })
    ]
  }
), Je = ({ label: e, children: t, action: r }) => /* @__PURE__ */ a("div", { className: "flex items-center justify-between gap-3 py-1.5 text-sm min-h-[36px]", children: [
  /* @__PURE__ */ a("span", { className: "text-ha-muted w-28 shrink-0", children: e }),
  /* @__PURE__ */ a("span", { className: "flex-1 min-w-0 break-words select-text", children: t }),
  r && /* @__PURE__ */ a("span", { className: "shrink-0", children: r })
] }), dn = ({ value: e, label: t, className: r }) => {
  const [n, i] = N(!1), s = J(void 0);
  return I(() => () => clearTimeout(s.current), []), /* @__PURE__ */ a(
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
      className: _(
        "allow-offline shrink-0 p-1 rounded text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle transition-colors",
        r
      ),
      children: n ? /* @__PURE__ */ a(se, { className: "h-4 w-4 text-ok" }) : /* @__PURE__ */ a(ca, { className: "h-4 w-4" })
    }
  );
}, Jo = ({ value: e, label: t, mono: r, className: n }) => /* @__PURE__ */ a("span", { className: _("inline-flex items-center gap-1 min-w-0", n), children: [
  /* @__PURE__ */ a("span", { className: _("truncate select-text", r && "font-mono"), children: e }),
  /* @__PURE__ */ a(dn, { value: e, label: t })
] }), Qo = {
  ok: "bg-ok text-ok",
  info: "bg-info text-info",
  warn: "bg-warn text-warn",
  fault: "bg-fault text-fault",
  muted: "bg-ha-muted text-ha-muted"
}, Ye = ({ tone: e, pulse: t = "none", label: r, className: n }) => /* @__PURE__ */ a(
  "span",
  {
    role: r ? "img" : void 0,
    "aria-label": r,
    "aria-hidden": r ? void 0 : !0,
    title: r,
    "data-pulse": t,
    className: _("presence-dot inline-block h-2 w-2 shrink-0 rounded-full", Qo[e], n)
  }
), el = /* @__PURE__ */ new Set(["", "unknown", "—"]);
function un(e) {
  return typeof e == "number" ? e : typeof e == "string" && /^\d+$/.test(e.trim()) ? parseInt(e, 10) : null;
}
function hn(e) {
  if (e == null) return;
  const t = String(e).trim();
  return el.has(t) ? void 0 : t;
}
const tl = {
  0: "Unknown",
  1: "eFuse (locked)",
  2: "Factory data",
  3: "Unprovisioned"
};
function al(e) {
  const t = un(e);
  return t !== null ? tl[t] : hn(e);
}
function rl(e) {
  if (un(e) === null)
    return hn(e);
}
const fa = { official: "Official", community: "Community", local: "Local build" };
function xt(e) {
  const t = e.advanced_telemetry ?? {}, r = na(t.commit ?? t.git_commit), n = !!(r && r.endsWith("-dirty")), i = typeof t.official_build == "boolean" ? t.official_build : e.official_build, s = typeof t.is_community == "boolean" ? t.is_community : e.is_community;
  return { kind: n ? "local" : i === !0 ? "official" : i === !1 || s === !0 ? "community" : null, commit: r ? r.replace(/-dirty$/, "") : null, dirty: n };
}
const nl = { stable: "Stable", prerelease: "Early access" };
function il(e) {
  const t = (e ?? "").trim().replace(/^v/i, "");
  return /^\d+\.\d+\.\d+/.test(t) ? /^\d+\.\d+\.\d+-/.test(t) ? "prerelease" : "stable" : null;
}
function ut(e) {
  const { kind: t } = xt(e);
  if (t === "official") {
    const r = il(e.installed_version);
    return r ? nl[r] : null;
  }
  return t ? fa[t] : null;
}
const sl = {
  bootable: "Ready to revert",
  empty: "Empty",
  invalid: "Not a valid image",
  condemned: "Failed its trial"
}, ol = {
  none: null,
  rollback: "Rolled back after a failed trial",
  revert: "Reverted to the previous firmware",
  first_install: "First install",
  brand_switch: "AC brand changed",
  update: "Updated",
  downgrade: "Downgraded",
  rebuild: "Rebuilt"
}, ll = (e) => e.charAt(0).toUpperCase() + e.slice(1);
function ga(e) {
  if (!e || !e.brand && !e.version) return null;
  const t = [e.brand ? ll(e.brand) : null, e.version].filter(Boolean).join(" "), r = na(e.commit);
  return r ? `${t} (${r})` : t;
}
function cl(e) {
  return e ? sl[e] ?? null : null;
}
function dl(e) {
  return e ? ol[e] ?? null : null;
}
function ul(e) {
  if (!e) return "The adapter has not reported its previous firmware yet.";
  if (e.can_revert) {
    const t = ga(e);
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
function hl(e) {
  return e.revert_changes_brand === !0 ? "The AC protocol will change, and the saved connection recipe will be reset." : null;
}
const ml = ["static", "power", "system"], F = Ut, G = (e) => {
  if (e == null) return null;
  const t = String(e).trim();
  return t && t !== "unknown" && t !== "None" ? t : null;
}, ae = (...e) => {
  const t = e.filter(Boolean);
  return t.length ? t.join(" · ") : null;
}, pl = { virgin: "Not done yet", configured: "Done" }, fl = ["", "Weak", "Fair", "Good", "Excellent"], gl = {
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
function bl(e) {
  return e.is_online === !1 || e.telemetry_state === "off" ? "Paused" : typeof e.effective_interval_s == "number" && e.effective_interval_s > 0 ? `Every ${e.effective_interval_s.toFixed(1)} s${e.is_focused ? " (live)" : ""}` : null;
}
function ba(e, t, r = "panel") {
  return wl(vl(e, t), r);
}
function wl(e, t) {
  return t === "support" ? e : e.map((r) => ({ ...r, fields: r.fields.filter((n) => !n.supportOnly && !(n.hideWhenEmpty && n.value === null)) })).filter((r) => r.fields.length > 0);
}
function vl(e, t) {
  const r = e.advanced_telemetry || {}, n = e.is_online !== !1, i = e.recipe?.active ?? null, s = F(r.wifi_rssi ?? r.initial_rssi), o = Fr(s), l = Be(e.last_seen, t, {
    withRelative: !0,
    fallback: e.last_seen_formatted ?? null
  }), c = String(r.bus_status || e.bus_status || "").toLowerCase(), u = gl[c] ?? (c ? { label: c.replace(/_/g, " ") } : null), d = F(r.framing_errors), m = F(r.parity_errors), p = F(r.fifo_overflows), h = F(r.break_detects), f = [d, m, p, h].reduce((Ct, Fn) => Ct + (Fn ?? 0), 0), g = [d, m, p, h].some((Ct) => Ct !== null), b = G(r.hvac_integration), v = b === "generic" ? "Built in" : ae(b, G(r.hvac_lib_version)), y = F(r.supply_voltage), w = r.power_fault === !0, C = F(r.brownouts), M = F(r.v_cold_mv), L = F(r.v_post_rf_mv), V = F(r.voltage_dip_mv), D = F(r.peak_noise_mv), P = F(r.free_heap_kb), A = F(r.min_heap_kb), S = F(r.free_block_kb), R = F(r.heap_frag_pct), z = F(r.unstable_boots), B = F(r.nvs_used), H = F(r.nvs_total), U = F(r.nvs_ns), Y = F(r.internal_temp_c), K = G(r.identity_status), _t = K === "signed" || K === "genuine_calibrated" || K === "genuine_signed", kt = K === "signed" || K === "genuine_calibrated" || K === "genuine_signed" ? "Signed" : K === "unsigned" ? "Unsigned" : K === "unknown_revision" ? "Unknown hardware revision" : K?.replace(/_/g, " ") ?? null, me = xt(e), Nt = e.previous_firmware, Ke = Br(r.wifi_gate), Pn = G(e.board_rev) ?? (G(r.board_rev) ? `Rev ${G(r.board_rev)}` : null);
  return [
    {
      key: "connection",
      title: "Connection",
      fields: [
        { key: "status", label: "Status", value: n ? ae("Online", l && `updated ${l}`) : ae("Offline", l && `last seen ${l}`), tone: n ? void 0 : "warn", ok: n },
        {
          key: "wifi",
          label: "Wi‑Fi",
          value: o.raw ? `${fl[o.bars]} (${o.raw})` : null,
          tone: o.bars === 1 ? "warn" : void 0,
          ok: o.bars >= 3,
          hint: o.bars === 1 ? "Weak signal can delay commands. Consider moving the access point closer." : void 0
        },
        { key: "ip", label: "IP address", value: G(e.host), code: !0 },
        { key: "wifi_check", label: "Wi‑Fi check", value: Ke?.label ?? null, tone: Ke?.tone, ok: Ke?.ok, hint: Ke?.hint, advanced: !0, hideWhenEmpty: !0 },
        { key: "wifi_aps", label: "Networks seen", value: F(r.wifi_aps) !== null ? String(F(r.wifi_aps)) : null, advanced: !0, hideWhenEmpty: !0 },
        { key: "wifi_own", label: "Your network visible", value: typeof r.wifi_own_ssid == "boolean" ? r.wifi_own_ssid ? "Yes" : "No" : null, advanced: !0, hideWhenEmpty: !0 },
        { key: "wifi_reason", label: "Last Wi‑Fi disconnect code", value: F(r.wifi_last_reason) !== null ? String(F(r.wifi_last_reason)) : null, code: !0, advanced: !0, hideWhenEmpty: !0 },
        { key: "uptime", label: "Running for", value: Pr(F(r.uptime_s)) },
        { key: "refresh", label: "Refresh rate", value: bl(e), advanced: !0 },
        { key: "ports", label: "Ports", value: ae(`API ${e.api_port ?? "—"}`, `OTA ${e.ota_port}`, e.diag_port ? `Terminal ${e.diag_port}` : null), advanced: !0 }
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
          value: g ? f === 0 ? "None" : `${f}` : null,
          tone: f > 0 ? "warn" : void 0,
          ok: g && f === 0,
          hint: f > 0 ? ae(
            d ? `${d} framing` : null,
            m ? `${m} parity` : null,
            p ? `${p} overflow` : null,
            h ? `${h} line breaks` : null
          ) ?? void 0 : void 0
        },
        { key: "latency", label: "Response time", value: F(r.latency_ms) !== null ? `${F(r.latency_ms)} ms` : null },
        {
          key: "recipe",
          label: "Connection profile",
          // Firmware reports the recipe id in `recipe` (LAYERED builds) or `driver` (older builds).
          value: gt(e.recipe) ?? G(r.recipe) ?? G(r.driver)
        },
        { key: "inversion", label: "Line inversion", value: i ? Te(i.uart) : null, advanced: !0 },
        {
          key: "format",
          label: "Data format",
          value: i ? dt(i.uart) : F(r.baud) !== null ? `${F(r.baud)} baud` : null,
          advanced: !0
        },
        { key: "library", label: "Protocol library", value: v, advanced: !0, hideWhenEmpty: !0 },
        { key: "noise", label: "Peak line noise", value: D !== null ? `${D} mV` : null, advanced: !0 }
      ]
    },
    {
      key: "power",
      title: "Power",
      fields: [
        {
          key: "supply",
          label: "Supply voltage",
          value: y !== null ? `${y.toFixed(2)} V` : null,
          tone: w ? "fault" : void 0,
          ok: y !== null && !w && Pi(y).label === "OK",
          hint: w ? "Out of range. Check the cable and connector." : void 0
        },
        { key: "power_status", label: "Power status", value: G(r.power_status)?.replace(/_/g, " ") ?? null, advanced: !0 },
        {
          key: "brownouts",
          label: "Brownouts",
          value: C !== null ? C === 0 ? "None" : String(C) : null,
          tone: C && C > 0 ? "warn" : void 0,
          hint: C && C > 0 ? "The supply dipped low enough to reset the adapter." : void 0
        },
        { key: "cold", label: "Voltage at power-on", value: M !== null ? `${(M / 1e3).toFixed(2)} V` : null, advanced: !0 },
        { key: "post_rf", label: "Voltage with Wi‑Fi on", value: L !== null ? `${(L / 1e3).toFixed(2)} V` : null, advanced: !0 },
        { key: "dip", label: "Largest dip under load", value: V !== null ? `${V} mV` : null, tone: V !== null && V > 300 ? "warn" : void 0, advanced: !0 },
        { key: "divider", label: "ADC divider", value: G(r.adc_divider), supportOnly: !0 }
      ]
    },
    {
      key: "firmware",
      title: "Firmware",
      fields: [
        { key: "version", label: "Version", value: ae(G(e.installed_version), ut(e)) },
        { key: "slot", label: "Running partition", value: G(e.active_slot), code: !0 },
        {
          key: "trial",
          label: "Trial run",
          value: e.trial_active ? e.trial_extended ? "Waiting for Wi-Fi to confirm stability" : ae("Checking stability", e.trial_remaining_s ? `${e.trial_remaining_s} s left` : null) : null,
          advanced: !0,
          hideWhenEmpty: !0
        },
        { key: "sealed", label: "Verified by", value: zr(r.seal_reason), advanced: !0, hideWhenEmpty: !0 },
        { key: "prev_fw", label: "Previous firmware", value: ae(ga(Nt), cl(Nt?.status)), advanced: !0 },
        { key: "last_change", label: "Last firmware change", value: dl(Nt?.last_change), advanced: !0 },
        { key: "commit", label: "Commit", value: na(r.commit) ?? null, code: !0, advanced: !0 },
        { key: "branch", label: "Branch", value: G(r.branch), code: !0, advanced: !0, hideWhenEmpty: !0 },
        { key: "built", label: "Built", value: Fi(r.build_time, t), advanced: !0 },
        { key: "official", label: "Official build", value: me.kind === null ? null : me.kind === "official" ? "Yes" : me.kind === "local" ? "No (built from uncommitted changes)" : "No (community build)", ok: me.kind === "official", advanced: !0 },
        {
          key: "rollbacks",
          label: "Automatic rollbacks",
          // The firmware sends the count only above zero; once it has answered at all, no count means none.
          value: F(r.rollback_cnt) !== null ? String(F(r.rollback_cnt)) : r.official_build !== void 0 ? "None" : null,
          advanced: !0
        }
      ]
    },
    {
      key: "hardware",
      title: "Hardware",
      fields: [
        { key: "board", label: "Board", value: ae(G(r.board_name), Pn) },
        { key: "mac", label: "MAC address", value: G(e.mac), code: !0 },
        { key: "serial", label: "Serial number", value: G(e.serial_number), code: !0 },
        { key: "identity", label: "Authenticity", value: Pa(e.authenticity)?.text ?? kt, ok: Pa(e.authenticity)?.genuine ?? _t },
        { key: "sku", label: "Hardware SKU", value: rl(r.hw_sku) ?? null, code: !0, supportOnly: !0 },
        { key: "batch", label: "Manufacturing batch", value: G(r.mfg_batch), code: !0, supportOnly: !0 },
        { key: "id_source", label: "Identity source", value: al(r.identity_source) ?? null, supportOnly: !0 },
        { key: "temp", label: "Chip temperature", value: Y !== null ? `${Y.toFixed(1)} °C` : null, tone: Y !== null && Y > 80 ? "warn" : void 0, advanced: !0 }
      ]
    },
    {
      key: "system",
      title: "System",
      fields: [
        { key: "reset", label: "Last restart reason", value: G(r.reset_reason), advanced: !0 },
        { key: "boots", label: "Boot count", value: F(r.boot_count) !== null ? String(F(r.boot_count)) : null, advanced: !0 },
        { key: "unstable", label: "Crash restarts in a row", value: z !== null ? z === 0 ? "None" : String(z) : null, tone: z && z > 0 ? "warn" : void 0, advanced: !0 },
        { key: "heap", label: "Free memory", value: ae(P !== null ? `${Math.round(P)} KB free` : null, A !== null ? `${Math.round(A)} KB lowest` : null), advanced: !0 },
        { key: "block", label: "Largest free block", value: ae(S !== null ? `${Math.round(S)} KB` : null, R !== null ? `${R}% fragmented` : null), advanced: !0 },
        { key: "setup", label: "Setup", value: pl[e.setup?.state ?? ""] ?? null, advanced: !0 },
        {
          key: "nvs",
          label: "Settings storage",
          value: B !== null && H !== null ? ae(`${B} of ${H} entries used`, U !== null ? `${U} groups` : null) : null,
          advanced: !0,
          hideWhenEmpty: !0
        },
        { key: "verbose", label: "Verbose logging", value: e.is_verbose_debug === void 0 ? null : e.is_verbose_debug ? "On" : "Off", advanced: !0 },
        { key: "entry", label: "Config entry ID", value: G(e.entry_id), code: !0, supportOnly: !0 },
        { key: "node", label: "Node ID", value: G(e.node_id), code: !0, supportOnly: !0 }
      ]
    }
  ];
}
const xl = ["h-1.5", "h-2.5", "h-3.5", "h-[18px]"], mn = ({
  rssi: e,
  showDbm: t = !1,
  className: r
}) => {
  const n = Fr(e);
  if (n.bars === 0)
    return /* @__PURE__ */ a("span", { className: _("text-ha-muted", r), title: "Signal strength not reported", children: "—" });
  const i = /* @__PURE__ */ a(
    "span",
    {
      role: "img",
      "aria-label": `Wi-Fi ${n.label}`,
      title: n.label,
      className: _("inline-flex items-end gap-[2px] h-[18px]", n.color),
      children: xl.map((s, o) => /* @__PURE__ */ a("span", { className: _("w-[3px] rounded-[1px] bg-current", s, o >= n.bars && "opacity-25") }, o))
    }
  );
  return t ? /* @__PURE__ */ a("span", { className: _("inline-flex items-center gap-2", r), children: [
    i,
    /* @__PURE__ */ a("span", { className: "tabular-nums", children: n.raw })
  ] }) : /* @__PURE__ */ a("span", { className: r, children: i });
}, yl = [
  ["connection", "uptime", "Running for", "text"],
  ["connection", "wifi", "Wi‑Fi", "wifi"],
  ["bus", "link", "AC link", "text"],
  ["power", "supply", "Supply", "text"],
  ["connection", "ip", "IP address", "copy"],
  ["firmware", "slot", "Partition", "text"]
], _l = ({ field: e, kind: t, rssi: r }) => {
  const n = e?.value ?? null;
  if (n === null) return /* @__PURE__ */ a(ve, { value: null });
  if (t === "copy") return /* @__PURE__ */ a(Jo, { value: n, label: e?.label, mono: !0 });
  if (t === "wifi")
    return /* @__PURE__ */ a(mn, { rssi: r, showDbm: !0 });
  const i = e?.tone === "fault" ? "fault" : e?.tone === "warn" ? "warn" : e?.ok ? "ok" : null;
  return /* @__PURE__ */ a("span", { className: "inline-flex items-center gap-2 min-w-0", children: [
    i && /* @__PURE__ */ a(Ye, { tone: i }),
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
}, kl = ({ node: e }) => {
  const t = x((s) => s.hass), r = Q(() => ba(e, t), [e, t]), n = e.advanced_telemetry ?? {}, i = n.wifi_rssi ?? n.initial_rssi ?? null;
  return /* @__PURE__ */ a("dl", { className: "grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-3", children: yl.map(([s, o, l, c]) => /* @__PURE__ */ a("div", { className: "min-w-0", children: [
    /* @__PURE__ */ a("dt", { className: "text-xs text-ha-muted", children: l }),
    /* @__PURE__ */ a("dd", { className: "text-sm min-w-0", children: /* @__PURE__ */ a(_l, { field: r.find((u) => u.key === s)?.fields.find((u) => u.key === o), kind: c, rssi: i }) })
  ] }, `${s}.${o}`)) });
};
function Nl(e) {
  for (let t = e.parentElement; t; t = t.parentElement) {
    const r = getComputedStyle(t);
    if (/(auto|scroll|hidden|clip)/.test(r.overflowY)) {
      const n = t.getBoundingClientRect();
      return { top: Math.max(n.top, 0), bottom: Math.min(n.bottom, window.innerHeight) };
    }
  }
  return { top: 0, bottom: window.innerHeight };
}
function Cl(e, t) {
  const n = e.top - t.top - 12, i = t.bottom - e.bottom - 12, s = n >= i;
  return { up: s, maxHeight: Math.max(120, Math.floor(s ? n : i)) };
}
const Al = ({
  items: e,
  label: t = "More actions",
  className: r
}) => {
  const [n, i] = N(!1), s = J(null), [o, l] = N({ up: !0, maxHeight: 400 });
  return Ne(() => {
    const c = s.current;
    !n || !c || l(Cl(c.getBoundingClientRect(), Nl(c)));
  }, [n]), I(() => {
    if (!n) return;
    const c = (d) => {
      const m = d.composedPath();
      s.current && !m.includes(s.current) && i(!1);
    }, u = (d) => {
      d.key === "Escape" && i(!1);
    };
    return window.addEventListener("pointerdown", c, !0), window.addEventListener("keydown", u), () => {
      window.removeEventListener("pointerdown", c, !0), window.removeEventListener("keydown", u);
    };
  }, [n]), /* @__PURE__ */ a("div", { ref: s, className: _("relative", r), children: [
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        "aria-label": t,
        title: t,
        "aria-haspopup": "menu",
        "aria-expanded": n,
        onClick: (c) => {
          c.stopPropagation(), i((u) => !u);
        },
        className: "allow-offline h-9 w-9 rounded-full flex items-center justify-center text-ha-muted hover:bg-ha-card-subtle hover:text-ha-text transition-colors",
        children: /* @__PURE__ */ a(Vo, { className: "h-5 w-5" })
      }
    ),
    n && /* @__PURE__ */ a(
      "div",
      {
        role: "menu",
        style: { maxHeight: o.maxHeight },
        className: _(
          "absolute right-0 z-30 min-w-[220px] overflow-y-auto rounded-lg border border-ha-border bg-ha-card py-1 shadow-lg",
          o.up ? "bottom-full mb-1" : "top-full mt-1"
        ),
        children: e.map((c) => /* @__PURE__ */ a($, { children: [
          c.separated && /* @__PURE__ */ a("div", { className: "my-1 h-px bg-ha-divider" }),
          /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              role: "menuitem",
              disabled: c.disabled,
              title: c.disabled ? c.hint : void 0,
              onClick: (u) => {
                u.stopPropagation(), i(!1), c.onSelect();
              },
              className: _(
                "allow-offline w-full flex items-center gap-3 px-3 py-2 text-sm text-left transition-colors",
                "hover:bg-ha-card-subtle disabled:opacity-40 disabled:pointer-events-none",
                c.destructive ? "text-fault" : "text-ha-text"
              ),
              children: [
                c.icon && /* @__PURE__ */ a(c.icon, { className: "h-5 w-5 shrink-0 text-ha-muted" }),
                /* @__PURE__ */ a("span", { children: c.label })
              ]
            }
          )
        ] }, c.key))
      }
    )
  ] });
}, Ua = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, Wa = Or, pn = (e, t) => (r) => {
  var n;
  if (t?.variants == null) return Wa(e, r?.class, r?.className);
  const { variants: i, defaultVariants: s } = t, o = Object.keys(i).map((u) => {
    const d = r?.[u], m = s?.[u];
    if (d === null) return null;
    const p = Ua(d) || Ua(m);
    return i[u][p];
  }), l = r && Object.entries(r).reduce((u, d) => {
    let [m, p] = d;
    return p === void 0 || (u[m] = p), u;
  }, {}), c = t == null || (n = t.compoundVariants) === null || n === void 0 ? void 0 : n.reduce((u, d) => {
    let { class: m, className: p, ...h } = d;
    return Object.entries(h).every((f) => {
      let [g, b] = f;
      return Array.isArray(b) ? b.includes({
        ...s,
        ...l
      }[g]) : {
        ...s,
        ...l
      }[g] === b;
    }) ? [
      ...u,
      m,
      p
    ] : u;
  }, []);
  return Wa(e, o, c, r?.class, r?.className);
}, Zt = pn(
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
), k = oe(
  ({
    className: e,
    variant: t,
    size: r,
    isLoading: n = !1,
    loadingText: i,
    leftIcon: s,
    rightIcon: o,
    children: l,
    disabled: c,
    ...u
  }, d) => /* @__PURE__ */ a(
    "button",
    {
      ref: d,
      disabled: c || n,
      "aria-busy": n,
      className: _(Zt({ variant: t, size: r, className: e })),
      ...u,
      children: n ? /* @__PURE__ */ a($, { children: [
        /* @__PURE__ */ a(Z, { className: "h-3.5 w-3.5 animate-spin shrink-0 mr-1.5" }),
        /* @__PURE__ */ a("span", { children: i || l })
      ] }) : /* @__PURE__ */ a($, { children: [
        s && /* @__PURE__ */ a("span", { className: "mr-1.5 shrink-0 inline-flex items-center", children: s }),
        l,
        o && /* @__PURE__ */ a("span", { className: "ml-1.5 shrink-0 inline-flex items-center", children: o })
      ] })
    }
  )
);
k.displayName = "Button";
function yt(e) {
  return x(
    (t) => e ? t.catalog?.brands.find((r) => r.key === e) : void 0
  );
}
function fn(e) {
  const t = x((i) => i.setActiveModal), r = e.is_online !== !1, n = Ue(e);
  return Q(
    () => [
      {
        key: "rename_node",
        label: "Rename",
        icon: Xr,
        onSelect: () => t("rename_node", e)
      },
      {
        key: "change_ac",
        label: "Change AC brand",
        icon: Fo,
        onSelect: () => t("change_ac", e),
        disabled: !r || n
      },
      {
        key: "version_history",
        label: "Version history",
        icon: Kr,
        onSelect: () => t("version_history", e),
        disabled: !e.brand
      },
      {
        key: "changelog",
        label: "What's new",
        icon: Me,
        onSelect: () => t("changelog", e, e.update?.to_version ?? e.installed_version ?? void 0),
        disabled: !e.brand
      },
      {
        key: "restart",
        label: "Restart adapter",
        icon: Fe,
        onSelect: () => t("restart", e),
        disabled: !r || n,
        separated: !0
      },
      {
        key: "reset_setup",
        label: "Run setup again",
        icon: Fe,
        onSelect: () => t("reset_setup", e),
        disabled: !r || n || !e.setup.supported,
        separated: !0
      },
      {
        key: "factory_reset",
        label: "Factory reset",
        icon: te,
        onSelect: () => t("factory_reset", e),
        disabled: !r || n || !e.setup.supported || !e.setup.can_reset_full,
        hint: e.trial_active ? ia : void 0,
        destructive: !0
      },
      {
        key: "settings",
        label: "Settings & notes",
        icon: Jr,
        onSelect: () => t("settings", e)
      },
      {
        key: "remove_node",
        label: "Remove from LinkerLabs",
        icon: ma,
        onSelect: () => t("remove_node", e),
        disabled: n,
        separated: !0,
        destructive: !0
      }
    ],
    [e, r, n, t]
  );
}
const Ll = ({
  node: e,
  className: t
}) => {
  const r = ds(e.has_security_key, e.health);
  if (!r) return null;
  const n = r.secured ? To : Mo;
  return /* @__PURE__ */ a(
    "span",
    {
      role: "img",
      "aria-label": r.label,
      title: r.label,
      className: _("inline-flex shrink-0", Wr[r.tone], t),
      children: /* @__PURE__ */ a(n, { className: "h-4 w-4" })
    }
  );
}, Sl = ({ node: e, className: t }) => {
  const r = fs(e.authenticity);
  if (!r) return null;
  const n = r.genuine ? ua : Qr;
  return /* @__PURE__ */ a("span", { role: "img", "aria-label": r.label, title: r.label, className: _("inline-flex shrink-0", Wr[r.tone], t), children: /* @__PURE__ */ a(n, { className: "h-4 w-4" }) });
}, gn = ({ className: e }) => /* @__PURE__ */ a(
  "a",
  {
    href: ss,
    target: "_top",
    className: _(
      "allow-offline inline-flex h-9 items-center rounded-md border border-ha-border px-4 text-sm font-medium",
      "text-ha-primary hover:bg-ha-card-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ha-primary",
      e
    ),
    children: "Open ESPHome"
  }
), ja = {
  unreachable: "The adapter did not answer on its diagnostic port. Check that it is powered and on the network.",
  refused: "Diagnostics are off: the adapter closes the port while it is in safe recovery.",
  closed: "The adapter hung up before the session started. It may still be starting; try again in a moment.",
  key_required: "This adapter has a security key that Home Assistant does not hold. Open the ESPHome integration and give it the key.",
  no_key_on_board: "Home Assistant holds a key but the adapter has none (it may have been reset). Answer the prompt in the ESPHome integration.",
  wrong_key: "The adapter rejected the key stored in the ESPHome integration. Re-enter the key there.",
  handshake_failed: "The encrypted diagnostic session could not be set up. Collect diagnostics and report it.",
  encryption_unsupported: "This Home Assistant cannot open an encrypted diagnostic session. Update Home Assistant."
};
function Hl(e, t) {
  return e && Object.prototype.hasOwnProperty.call(ja, e) ? ja[e] : t || "The diagnostic session could not be opened.";
}
const Za = {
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
}, nt = /(?:\u001b\[|(?<=\s|^|\(|\[)\[)(\d{1,2}(?:;\d{1,2})*)m/g;
function Ya(e) {
  return e ? e.replace(nt, "") : "";
}
function Tl(e, t = "text-ha-text") {
  if (!e) return [];
  if (!e.includes("m") || !/\[\d/.test(e))
    return [{ text: e, className: t }];
  const r = [];
  let n = t, i = !1, s = 0;
  nt.lastIndex = 0;
  let o;
  for (; (o = nt.exec(e)) !== null; ) {
    const l = e.slice(s, o.index);
    l.length > 0 && r.push({
      text: l,
      className: n + (i ? " font-bold" : "")
    });
    const u = o[1].split(";").map((d) => parseInt(d, 10));
    for (const d of u)
      d === 0 ? (n = t, i = !1) : d === 1 ? i = !0 : d === 2 ? n = "text-ha-muted" : Za[d] && (n = Za[d]);
    s = nt.lastIndex;
  }
  return s < e.length && r.push({
    text: e.slice(s),
    className: n + (i ? " font-bold" : "")
  }), r.length > 0 ? r : [{ text: e, className: t }];
}
function Ml(e = /* @__PURE__ */ new Date()) {
  const t = (r, n = 2) => String(r).padStart(n, "0");
  return `${t(e.getHours())}:${t(e.getMinutes())}:${t(e.getSeconds())}.${t(e.getMilliseconds(), 3)}`;
}
function Vl(e, t) {
  const r = x((B) => B.subscribeTerminal), n = x((B) => B.sendTerminalData), [i, s] = N([]), o = J(0), l = (B) => ({ ...B, id: o.current++ }), [c, u] = N("connecting"), [d, m] = N(""), [p, h] = N(!1), [f, g] = N(!1), [b, v] = N(""), [y, w] = N([]), [C, M] = N(-1), [L, V] = N(!1), D = e?.entry_id;
  I(() => {
    if (!D) return;
    s([]), u("connecting"), m(""), h(!1);
    let B, H = !0;
    return r(
      D,
      (U) => {
        H && s((Y) => [...Y.slice(-499), l(U)]);
      },
      (U) => {
        H && s(U.map(l));
      },
      (U, Y, K) => {
        H && (u(U), m(U === "error" ? Hl(K, Y) : ""));
      }
    ).then((U) => {
      H ? B = U : U();
    }), () => {
      H = !1, B && B();
    };
  }, [t, D, r]);
  const P = X(() => {
    s([]);
  }, []), A = X(
    (B, H = !1) => {
      if (B.length === 0) return;
      const U = B.map((Y) => {
        const K = Ya(Y.text);
        return H ? `[${Y.timestamp}] ${K}` : K;
      }).join(`
`);
      navigator.clipboard.writeText(U), g(!0), setTimeout(() => g(!1), 2e3);
    },
    []
  ), S = X(() => {
    if (i.length === 0) return;
    const H = i.map(
      (me) => `[${me.timestamp}] ${Ya(me.text)}`
    ).join(`
`), U = new Blob([H], { type: "text/plain;charset=utf-8" }), Y = URL.createObjectURL(U), K = document.createElement("a");
    K.href = Y;
    const _t = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-").slice(0, 19), kt = e?.clean_mac || e?.name || "openhvac";
    K.download = `diag_${kt}_${_t}.log`, document.body.appendChild(K), K.click(), document.body.removeChild(K), URL.revokeObjectURL(Y);
  }, [i, e]), R = X(
    async (B) => {
      const H = (B ?? b).trim();
      if (!(!H || !e || L)) {
        V(!0);
        try {
          const U = Ml();
          s((Y) => [
            ...Y.slice(-499),
            l({ timestamp: U, text: `> ${H}`, level: "tx" })
          ]), w((Y) => [...Y.slice(-49), H]), M(-1), await n(e.entry_id, H), B || v("");
        } finally {
          V(!1);
        }
      }
    },
    [b, e, L, n]
  ), z = X(
    (B) => {
      if (B.key === "ArrowUp") {
        if (B.preventDefault(), y.length === 0) return;
        const H = C === -1 ? y.length - 1 : Math.max(0, C - 1);
        M(H), v(y[H]);
      } else if (B.key === "ArrowDown") {
        if (B.preventDefault(), C === -1) return;
        const H = C + 1;
        H >= y.length ? (M(-1), v("")) : (M(H), v(y[H]));
      }
    },
    [y, C]
  );
  return {
    lines: i,
    connectionState: c,
    statusDetail: d,
    isPaused: p,
    setIsPaused: h,
    copied: f,
    commandInput: b,
    setCommandInput: v,
    isSending: L,
    handleClear: P,
    handleCopyLogs: A,
    handleExportLogs: S,
    handleSendCommand: R,
    handleInputKeyDown: z
  };
}
function $l(e) {
  const [t, r] = N(""), [n, i] = N("all"), s = Q(() => {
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
    setSearchQuery: r,
    activeFilter: n,
    setActiveFilter: i,
    filteredLines: s,
    resetFilters: () => {
      r(""), i("all");
    }
  };
}
function Rl({
  dependency: e,
  isPaused: t = !1,
  initialAutoScroll: r = !0
}) {
  const [n, i] = N(r), s = J(null), o = J(null), l = X(() => {
    const p = s.current;
    p && (p.scrollTop = p.scrollHeight, requestAnimationFrame(() => {
      s.current && (s.current.scrollTop = s.current.scrollHeight);
    }));
  }, []);
  I(() => {
    n && !t && l();
  }, [e, n, t, l]);
  const c = X((p) => {
    const h = s.current;
    if (h) {
      if (p.deltaY < 0)
        i(!1);
      else if (p.deltaY > 0) {
        const { scrollTop: f, scrollHeight: g, clientHeight: b } = h;
        g - Math.ceil(f) - b <= 25 && i(!0);
      }
    }
  }, []), u = X((p) => {
    p.touches.length > 0 && (o.current = p.touches[0].clientY);
  }, []), d = X((p) => {
    const h = s.current;
    if (!h || o.current === null || p.touches.length === 0) return;
    const f = p.touches[0].clientY, g = o.current - f;
    if (g < -10)
      i(!1);
    else if (g > 10) {
      const { scrollTop: b, scrollHeight: v, clientHeight: y } = h;
      v - Math.ceil(b) - y <= 25 && i(!0);
    }
  }, []), m = X(() => {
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
const El = ({
  connectionState: e,
  statusDetail: t,
  isPaused: r,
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
  onClear: f
}) => /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center gap-1 sm:gap-1.5", children: [
  /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-mono border border-ha-border bg-ha-card-subtle", children: [
    e === "connected" && /* @__PURE__ */ a($, { children: [
      /* @__PURE__ */ a("span", { className: "relative flex h-2 w-2", children: [
        /* @__PURE__ */ a("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-ok opacity-75" }),
        /* @__PURE__ */ a("span", { className: "relative inline-flex rounded-full h-2 w-2 bg-ok" })
      ] }),
      /* @__PURE__ */ a("span", { className: "text-ok text-xs sm:text-xs", children: "Online" })
    ] }),
    (e === "connecting" || e === "reconnecting") && /* @__PURE__ */ a($, { children: [
      /* @__PURE__ */ a(Z, { className: "h-3 w-3 animate-spin text-warn" }),
      /* @__PURE__ */ a("span", { className: "text-warn capitalize text-xs sm:text-xs", children: [
        e,
        "..."
      ] })
    ] }),
    e === "disconnected" && /* @__PURE__ */ a($, { children: [
      /* @__PURE__ */ a(Fa, { className: "h-2 w-2 text-ha-muted" }),
      /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs sm:text-xs", children: "Disconnected" })
    ] }),
    e === "error" && /* @__PURE__ */ a($, { children: [
      /* @__PURE__ */ a(Fa, { className: "h-2 w-2 text-fault" }),
      /* @__PURE__ */ a("span", { className: "text-fault text-xs sm:text-xs", title: t, children: "Error" })
    ] })
  ] }),
  /* @__PURE__ */ a(
    k,
    {
      variant: "outline",
      size: "sm",
      onClick: s,
      className: _(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border flex items-center gap-1 transition-colors",
        i ? "bg-info/15 text-info border-info/40 shadow-xs" : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-card-subtle hover:text-ha-text"
      ),
      title: i ? "Following newest lines (click to lock position)" : "Follow OFF (click to auto-scroll to newest lines)",
      children: [
        /* @__PURE__ */ a(Zr, { className: _("h-3.5 w-3.5", i && "animate-pulse") }),
        /* @__PURE__ */ a("span", { className: "hidden sm:inline font-medium", children: i ? "Follow ON" : "Follow OFF" })
      ]
    }
  ),
  /* @__PURE__ */ a(
    k,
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
        r ? /* @__PURE__ */ a(Eo, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ a(Ro, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { className: "hidden md:inline", children: r ? "Resume" : "Pause" })
      ]
    }
  ),
  /* @__PURE__ */ a(
    k,
    {
      variant: "outline",
      size: "sm",
      onClick: l,
      className: _(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1",
        o ? "bg-ha-card-subtle text-info border-info/30" : "bg-ha-card text-ha-muted hover:bg-ha-card-subtle hover:text-ha-text"
      ),
      title: "Toggle word wrap (keep disabled for aligned tables and hex frames)",
      children: [
        /* @__PURE__ */ a(zo, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { className: "hidden md:inline", children: o ? "Wrap ON" : "No Wrap" })
      ]
    }
  ),
  /* @__PURE__ */ a(
    k,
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
        /* @__PURE__ */ a(Yr, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { className: "hidden lg:inline", children: c ? "HA Time ON" : "HA Time OFF" })
      ]
    }
  ),
  /* @__PURE__ */ a(
    k,
    {
      variant: "outline",
      size: "sm",
      onClick: m,
      disabled: !p,
      className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1",
      title: "Copy clean logs (ANSI escape codes stripped)",
      children: d ? /* @__PURE__ */ a($, { children: [
        /* @__PURE__ */ a(se, { className: "h-3.5 w-3.5 text-ok" }),
        /* @__PURE__ */ a("span", { className: "text-ok hidden sm:inline", children: "Copied" })
      ] }) : /* @__PURE__ */ a($, { children: [
        /* @__PURE__ */ a(ca, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: "Copy" })
      ] })
    }
  ),
  /* @__PURE__ */ a(
    k,
    {
      variant: "outline",
      size: "sm",
      onClick: h,
      disabled: !p,
      className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1",
      title: "Download full log session file",
      children: [
        /* @__PURE__ */ a(Gr, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { className: "hidden md:inline", children: "Export" })
      ]
    }
  ),
  /* @__PURE__ */ a(
    k,
    {
      variant: "outline",
      size: "sm",
      onClick: f,
      disabled: !p,
      className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1",
      title: "Clear terminal buffer",
      children: [
        /* @__PURE__ */ a(ma, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: "Clear" })
      ]
    }
  )
] }), Dl = ({
  totalCount: e,
  activeFilter: t,
  onFilterChange: r,
  searchQuery: n,
  onSearchChange: i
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
    /* @__PURE__ */ a(da, { className: "absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-ha-muted pointer-events-none" }),
    /* @__PURE__ */ a(
      "input",
      {
        type: "text",
        value: n,
        onChange: (s) => i(s.target.value),
        placeholder: "Search stream...",
        className: "w-full pl-7 pr-6 py-1 bg-ha-card-subtle border border-ha-border rounded text-xs font-terminal text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-ha-primary"
      }
    ),
    n && /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        onClick: () => i(""),
        className: "absolute right-1.5 top-1/2 -translate-y-1/2 text-ha-muted hover:text-ha-text",
        children: /* @__PURE__ */ a(wt, { className: "h-3 w-3" })
      }
    )
  ] })
] }), bn = rt.memo(
  ({ line: e, wrapLines: t, showHaTimestamp: r }) => {
    let n = "text-ha-text";
    e.level === "rx" ? n = "text-ok" : e.level === "tx" ? n = "text-info" : e.level === "error" ? n = "text-fault font-semibold" : e.level === "warn" ? n = "text-warn" : e.level === "system" && (n = "text-info");
    const i = Tl(e.text, n);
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
          /* @__PURE__ */ a("div", { className: "flex-1 font-terminal text-[11.5px] sm:text-[12px] leading-tight tracking-tight", children: i.map((s, o) => /* @__PURE__ */ a("span", { className: s.className, children: s.text }, o)) })
        ]
      }
    );
  }
);
bn.displayName = "TerminalLineRow";
const Ol = ({
  scrollRef: e,
  onWheel: t,
  onTouchStart: r,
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
    children: i.length === 0 ? /* @__PURE__ */ a("div", { className: "h-full flex flex-col items-center justify-center text-ha-muted py-12 sm:py-16", children: s === "connecting" ? /* @__PURE__ */ a($, { children: [
      /* @__PURE__ */ a(Z, { className: "h-6 w-6 animate-spin text-warn mb-2" }),
      /* @__PURE__ */ a("p", { className: "font-terminal text-xs", children: [
        "Connecting to ",
        o,
        ":",
        l,
        "..."
      ] }),
      /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted/70 mt-1", children: "Opening raw TCP diagnostic stream socket on demand" })
    ] }) : m ? /* @__PURE__ */ a($, { children: [
      /* @__PURE__ */ a(da, { className: "h-7 w-7 text-ha-muted/60 mb-2" }),
      /* @__PURE__ */ a("p", { className: "font-terminal text-xs", children: "No matching log lines found" }),
      /* @__PURE__ */ a(
        "button",
        {
          type: "button",
          onClick: p,
          className: "mt-2 text-xs text-info hover:underline",
          children: "Reset filters"
        }
      )
    ] }) : /* @__PURE__ */ a($, { children: [
      /* @__PURE__ */ a(ha, { className: "h-8 w-8 text-ha-muted/70 mb-2" }),
      /* @__PURE__ */ a("p", { className: "font-terminal text-xs", children: s === "connected" ? "Stream connected. Awaiting HVAC frames or telemetry..." : "No diagnostic stream." })
    ] }) }) : (
      // Unwrapped lines make the list as wide as the longest one, so the screen scrolls horizontally
      // (touch, trackpad or shift+wheel) instead of cutting long frames off.
      /* @__PURE__ */ a("div", { className: _("space-y-0.5", !u && "w-max min-w-full"), children: i.map((h, f) => /* @__PURE__ */ a(
        bn,
        {
          line: h,
          wrapLines: u,
          showHaTimestamp: d
        },
        h.id ?? f
      )) })
    )
  }
), Pl = ({
  filteredCount: e,
  totalCount: t,
  isPaused: r,
  autoScroll: n,
  onToggleAutoScroll: i,
  port: s = 8888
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
      s
    ] }),
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        onClick: i,
        className: _(
          "hover:underline flex items-center gap-1",
          n ? "text-info" : "text-ha-muted"
        ),
        children: [
          /* @__PURE__ */ a(Zr, { className: "h-3 w-3" }),
          /* @__PURE__ */ a("span", { children: n ? "Follow ON" : "Follow OFF" })
        ]
      }
    )
  ] })
] }), Fl = ({
  commandInput: e,
  onCommandInputChange: t,
  onKeyDown: r,
  onSendCommand: n,
  isConnected: i,
  isSending: s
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
      onSubmit: (o) => {
        o.preventDefault(), n();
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
              onChange: (o) => t(o.target.value),
              onKeyDown: r,
              placeholder: "Type command (e.g. status) and press Enter...",
              disabled: !i || s,
              className: "w-full pl-7 pr-3 py-2 bg-ha-bg border border-ha-border rounded-lg text-xs font-terminal text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-ha-primary focus:ring-1 focus:ring-ha-primary/30 disabled:opacity-50"
            }
          )
        ] }),
        /* @__PURE__ */ a(
          k,
          {
            type: "submit",
            size: "sm",
            disabled: !i || !e.trim() || s,
            className: "h-9 px-3 sm:px-4 bg-ok hover:bg-ok text-white text-xs font-medium rounded-lg shrink-0 flex items-center gap-1.5",
            children: [
              s ? /* @__PURE__ */ a(Z, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ a(Po, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: "Send" })
            ]
          }
        )
      ]
    }
  )
] }), Il = ({
  node: e,
  fill: t = !1,
  className: r
}) => {
  const n = Vl(e, !0), { searchQuery: i, setSearchQuery: s, activeFilter: o, setActiveFilter: l, filteredLines: c, resetFilters: u } = $l(n.lines), [d, m] = N(!1), [p, h] = N(!1), f = Rl({
    dependency: c.length,
    isPaused: n.isPaused,
    initialAutoScroll: !0
  });
  return /* @__PURE__ */ a("div", { className: _("flex flex-col gap-2 min-h-0 min-w-0", t && "h-full", r), children: [
    /* @__PURE__ */ a(
      El,
      {
        connectionState: n.connectionState,
        statusDetail: n.statusDetail,
        isPaused: n.isPaused,
        onTogglePause: () => n.setIsPaused((g) => !g),
        autoScroll: f.autoScroll,
        onToggleAutoScroll: f.toggleAutoScroll,
        wrapLines: d,
        onToggleWrap: () => m((g) => !g),
        showHaTimestamp: p,
        onToggleHaTimestamp: () => h((g) => !g),
        copied: n.copied,
        onCopyLogs: () => n.handleCopyLogs(c, p),
        hasLines: c.length > 0,
        onExportLogs: n.handleExportLogs,
        onClear: n.handleClear
      }
    ),
    /* @__PURE__ */ a(
      Dl,
      {
        totalCount: n.lines.length,
        activeFilter: o,
        onFilterChange: l,
        searchQuery: i,
        onSearchChange: s
      }
    ),
    n.connectionState === "error" && n.statusDetail && /* @__PURE__ */ a("p", { role: "alert", className: "rounded-md border border-fault/40 px-2.5 py-1.5 text-xs text-fault", children: n.statusDetail }),
    /* @__PURE__ */ a("div", { className: _("flex flex-col", t ? "flex-1 min-h-0" : "flex-1"), children: /* @__PURE__ */ a(
      Ol,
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
        wrapLines: d,
        showHaTimestamp: p,
        hasFilterActive: i !== "" || o !== "all",
        onResetFilters: u
      }
    ) }),
    /* @__PURE__ */ a(
      Pl,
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
      Fl,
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
}, Ge = ({
  open: e,
  onClose: t,
  title: r,
  description: n,
  icon: i,
  iconContainerClass: s = "bg-warn/10 text-warn border border-warn/20",
  confirmLabel: o,
  confirmingLabel: l,
  confirmedLabel: c,
  confirmButtonClass: u = "bg-warn hover:bg-warn/90 text-primary-foreground",
  onConfirm: d
}) => {
  const [m, p] = N(!1), [h, f] = N(!1), g = () => {
    m || (f(!1), t());
  };
  return /* @__PURE__ */ a(
    ee,
    {
      open: e,
      onOpenChange: g,
      size: "sm",
      icon: i,
      iconClassName: s,
      title: r,
      subtitle: n,
      footer: /* @__PURE__ */ a("div", { className: "flex items-center justify-end gap-2 w-full", children: [
        /* @__PURE__ */ a(
          k,
          {
            variant: "outline",
            size: "sm",
            disabled: m,
            onClick: g,
            className: "text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ a(
          k,
          {
            size: "sm",
            disabled: m || h,
            onClick: async () => {
              p(!0);
              try {
                await d(), f(!0), setTimeout(() => {
                  g();
                }, 1200);
              } finally {
                p(!1);
              }
            },
            className: `text-xs font-medium flex items-center gap-1.5 transition-colors ${u}`,
            children: [
              m ? /* @__PURE__ */ a(Z, { className: "h-3.5 w-3.5 animate-spin" }) : h ? /* @__PURE__ */ a(se, { className: "h-3.5 w-3.5 text-ok" }) : null,
              /* @__PURE__ */ a("span", { children: h ? c : m ? l : o })
            ]
          }
        )
      ] })
    }
  );
}, zl = ({ node: e, onClose: t }) => {
  const r = x((n) => n.restartNode);
  return /* @__PURE__ */ a(
    Ge,
    {
      open: !0,
      onClose: t,
      icon: /* @__PURE__ */ a(Fe, { className: "h-5 w-5" }),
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
}, Bl = ({ node: e, onClose: t }) => {
  const r = x((s) => s.rollbackNode), n = e.previous_firmware, i = n ? hl(n) : null;
  return /* @__PURE__ */ a(
    Ge,
    {
      open: !0,
      onClose: t,
      icon: /* @__PURE__ */ a(te, { className: "h-5 w-5" }),
      iconContainerClass: "bg-fault/10 text-fault border border-fault/20",
      title: "Go back to the previous firmware?",
      description: /* @__PURE__ */ a($, { children: [
        "The adapter will switch to ",
        ga(n) ?? "the firmware in its other slot",
        " and restart. Use this if the last update or brand change stopped your AC from responding.",
        i && /* @__PURE__ */ a("span", { className: "block mt-2 font-medium text-warn", children: i })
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
}, Ul = ({ node: e, onClose: t }) => {
  const r = x((n) => n.removeNode);
  return /* @__PURE__ */ a(
    Ge,
    {
      open: !0,
      onClose: t,
      icon: /* @__PURE__ */ a(ma, { className: "h-5 w-5" }),
      iconContainerClass: "bg-fault/10 text-fault border border-fault/20",
      title: `Remove ${e.name} from LinkerLabs?`,
      description: /* @__PURE__ */ a($, { children: [
        "LinkerLabs forgets this adapter and its saved notes. The adapter itself is not touched, and its ESPHome device stays in Home Assistant, so you can add it here again at any time.",
        /* @__PURE__ */ a("span", { className: "block mt-2", children: "To remove it from Home Assistant completely, delete its ESPHome integration entry; LinkerLabs follows automatically." })
      ] }),
      confirmLabel: "Remove",
      confirmingLabel: "Removing…",
      confirmedLabel: "Removed",
      confirmButtonClass: "bg-fault hover:bg-fault/90 text-primary-foreground",
      onConfirm: async () => {
        const n = await r(e);
        if (n) throw new Error(n);
      }
    }
  );
}, Wl = 64, jl = ({ node: e, onClose: t }) => {
  const r = x((g) => g.renameNode), [n, i] = N(e.custom_name ?? ""), [s, o] = N(!1), [l, c] = N(!1), [u, d] = N(null), m = n.trim(), p = m === (e.custom_name ?? ""), h = () => {
    s || t();
  }, f = async () => {
    o(!0), d(null);
    const g = await r(e, m);
    if (o(!1), g) {
      d(g);
      return;
    }
    c(!0), setTimeout(t, 900);
  };
  return /* @__PURE__ */ a(
    ee,
    {
      open: !0,
      onOpenChange: h,
      size: "sm",
      icon: /* @__PURE__ */ a(Xr, { className: "h-5 w-5" }),
      iconClassName: "bg-ha-primary/10 text-ha-primary border border-ha-primary/20",
      title: "Rename this adapter",
      subtitle: "The name you choose is used by the thermostat card and the device page in Home Assistant too. Entity ids and automations are not changed.",
      footer: /* @__PURE__ */ a("div", { className: "flex items-center justify-end gap-2 w-full", children: [
        /* @__PURE__ */ a(k, { variant: "outline", size: "sm", disabled: s, onClick: h, className: "text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text", children: "Cancel" }),
        /* @__PURE__ */ a(k, { size: "sm", disabled: s || l || p, onClick: f, className: "text-xs font-medium flex items-center gap-1.5", children: [
          s ? /* @__PURE__ */ a(Z, { className: "h-3.5 w-3.5 animate-spin" }) : l ? /* @__PURE__ */ a(se, { className: "h-3.5 w-3.5 text-ok" }) : null,
          /* @__PURE__ */ a("span", { children: l ? "Saved" : s ? "Saving…" : m ? "Save name" : "Use default name" })
        ] })
      ] }),
      children: /* @__PURE__ */ a("div", { className: "py-2 space-y-1.5", children: [
        /* @__PURE__ */ a("label", { htmlFor: "rename-node", className: "text-xs font-medium text-ha-muted block", children: "Name" }),
        /* @__PURE__ */ a(
          "input",
          {
            id: "rename-node",
            type: "text",
            value: n,
            maxLength: Wl,
            autoFocus: !0,
            placeholder: e.custom_name ? "Leave empty to use the default name" : e.name,
            onChange: (g) => i(g.target.value),
            onKeyDown: (g) => {
              g.key === "Enter" && !p && !s && f();
            },
            className: "w-full px-2.5 py-1.5 rounded-lg bg-ha-bg border border-ha-border text-ha-text text-sm focus:outline-none focus:border-ha-primary transition-colors"
          }
        ),
        /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted", children: 'For example "Living room AC". Empty goes back to the default name.' }),
        u && /* @__PURE__ */ a("p", { className: "text-xs text-fault", children: u })
      ] })
    }
  );
}, qe = oe(
  ({
    checked: e = !1,
    onCheckedChange: t,
    disabled: r = !1,
    id: n,
    size: i = "default",
    activeColorClass: s = "bg-ha-primary border-ha-primary",
    className: o,
    "aria-label": l
  }, c) => {
    const u = () => {
      r || t?.(!e);
    }, d = (p) => {
      r || (p.key === " " || p.key === "Enter") && (p.preventDefault(), t?.(!e));
    }, m = i === "sm";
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
        onClick: u,
        onKeyDown: d,
        className: _(
          "peer relative inline-flex shrink-0 cursor-pointer items-center rounded-full border transition-colors select-none",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-ha-primary focus-visible:ring-offset-1 focus-visible:ring-offset-ha-card",
          m ? "h-4 w-7 border-transparent" : "h-5 w-9 border-transparent",
          e ? s : "bg-ha-card-subtle border-ha-border hover:border-ha-border/80",
          r && "cursor-not-allowed opacity-50",
          o
        ),
        children: /* @__PURE__ */ a(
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
qe.displayName = "Switch";
const Zl = ({
  indoorModel: e,
  setIndoorModel: t,
  outdoorModel: r,
  setOutdoorModel: n,
  locationTag: i,
  setLocationTag: s,
  customNotes: o,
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
          onChange: (u) => t(u.target.value),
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
          onChange: (u) => n(u.target.value),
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
          value: i,
          onChange: (u) => s(u.target.value),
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
        value: o,
        onChange: (u) => l(u.target.value),
        placeholder: "Record installation dates, refrigerant line checks, wiring revisions, or maintenance logs...",
        rows: c,
        className: "w-full px-2.5 py-2 rounded-lg bg-ha-bg border border-ha-border text-ha-text text-xs focus:outline-none focus:border-ha-primary transition-colors"
      }
    )
  ] })
] });
function Yl(e) {
  const t = x((v) => v.saveNodeMetadata), [r, n] = N(""), [i, s] = N(""), [o, l] = N(""), [c, u] = N(""), [d, m] = N(!1), [p, h] = N(!1), [f, g] = N(null);
  I(() => {
    e && (n(e.indoor_model || ""), s(e.outdoor_model || ""), l(e.location_tag || ""), u(e.custom_notes || ""), h(!1), g(null));
  }, [e]);
  const b = X(async () => {
    if (!e) return !1;
    m(!0), h(!1), g(null);
    try {
      const v = await t(e.entry_id, {
        indoor_model: r.trim(),
        outdoor_model: i.trim(),
        location_tag: o.trim(),
        custom_notes: c.trim()
      });
      return v && (h(!0), setTimeout(() => h(!1), 2500)), v;
    } catch (v) {
      return g(Wt(v, "Failed to save field notes.")), !1;
    } finally {
      m(!1);
    }
  }, [e, r, i, o, c, t]);
  return {
    indoorModel: r,
    setIndoorModel: n,
    outdoorModel: i,
    setOutdoorModel: s,
    locationTag: o,
    setLocationTag: l,
    customNotes: c,
    setCustomNotes: u,
    isSaving: d,
    saveSuccess: p,
    errorMessage: f,
    saveMetadata: b
  };
}
const wn = ({ node: e, onSaved: t, onCancel: r }) => {
  const n = x(
    (L) => e ? !!L.isTogglingVerboseDebug[e.entry_id] : !1
  ), i = x((L) => L.setVerboseDebug), {
    indoorModel: s,
    setIndoorModel: o,
    outdoorModel: l,
    setOutdoorModel: c,
    locationTag: u,
    setLocationTag: d,
    customNotes: m,
    setCustomNotes: p,
    saveMetadata: h
  } = Yl(e), [f, g] = N(!1), [b, v] = N(!1), [y, w] = N(null);
  I(() => {
    w(null), v(!1);
  }, [e.entry_id]);
  const C = async (L) => {
    if (e.is_online)
      try {
        await i(e.entry_id, L);
      } catch (V) {
        w(Wt(V, "Failed to toggle debug logging."));
      }
  }, M = async () => {
    g(!0), w(null), v(!1);
    try {
      await h() ? (v(!0), setTimeout(() => {
        v(!1), t?.();
      }, 1200)) : w("Failed to save configuration to Home Assistant backend.");
    } catch (L) {
      w(Wt(L, "An unexpected error occurred while saving."));
    } finally {
      g(!1);
    }
  };
  return /* @__PURE__ */ a("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ a("div", { className: "space-y-6 py-2 select-text", children: [
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("div", { className: "flex items-center gap-2 pb-2 border-b border-ha-border", children: [
          /* @__PURE__ */ a(Co, { className: "h-4 w-4 text-info" }),
          /* @__PURE__ */ a("h3", { className: "text-xs font-semibold text-ha-text uppercase tracking-wider", children: "Protocol Diagnostics" })
        ] }),
        /* @__PURE__ */ a(
          Xo,
          {
            icon: /* @__PURE__ */ a(Ho, { className: "h-4 w-4 text-warn" }),
            title: "Verbose Protocol Debugging",
            description: "Stream raw UART packet frames, byte dumps, and internal state transitions over TCP port 8888. Automatically reverts to OFF when panel closes.",
            noBorder: !0,
            badge: e.is_verbose_debug ? /* @__PURE__ */ a("span", { className: "text-xs uppercase font-mono px-1.5 py-0.5 rounded bg-warn/20 text-warn border border-warn/40 flex items-center gap-1", children: [
              /* @__PURE__ */ a("span", { className: "h-1.5 w-1.5 rounded-full bg-warn animate-pulse" }),
              "Active"
            ] }) : void 0,
            children: /* @__PURE__ */ a(
              qe,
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
          /* @__PURE__ */ a(Me, { className: "h-4 w-4 text-info" }),
          /* @__PURE__ */ a("h3", { className: "text-xs font-semibold text-ha-text uppercase tracking-wider", children: "Physical Installation & Field Notes" })
        ] }),
        /* @__PURE__ */ a(
          Zl,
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
    /* @__PURE__ */ a("div", { className: "pt-3 border-t border-ha-border", children: /* @__PURE__ */ a("div", { className: "w-full flex flex-col sm:flex-row items-center justify-between gap-3", children: [
      /* @__PURE__ */ a("div", { className: "text-xs min-h-5 flex items-center", children: [
        b && /* @__PURE__ */ a("span", { className: "text-ok flex items-center gap-1.5 font-medium animate-in fade-in", children: [
          /* @__PURE__ */ a(he, { className: "h-4 w-4" }),
          "Settings saved permanently to Home Assistant host."
        ] }),
        y && /* @__PURE__ */ a("span", { className: "text-fault flex items-center gap-1.5 font-medium animate-in fade-in", children: [
          /* @__PURE__ */ a(bt, { className: "h-4 w-4 shrink-0" }),
          y
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "flex items-center gap-2 self-end sm:self-center", children: [
        r && /* @__PURE__ */ a(
          k,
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
          k,
          {
            size: "sm",
            isLoading: f,
            loadingText: "Saving...",
            onClick: M,
            leftIcon: /* @__PURE__ */ a(Oo, { className: "h-4 w-4" }),
            className: "bg-ha-primary hover:bg-info/90 text-primary-foreground font-medium",
            children: "Save Settings"
          }
        )
      ] })
    ] }) })
  ] });
}, Gl = ({ open: e, onClose: t, node: r }) => !e || !r ? null : /* @__PURE__ */ a(
  ee,
  {
    open: e,
    onOpenChange: t,
    size: "lg",
    icon: /* @__PURE__ */ a(Jr, { className: "h-5 w-5 text-info" }),
    title: `Controller Settings (${r.mac_suffix})`,
    subtitle: `${r.name || "OpenHVAC Controller"} • IP: ${r.host || "Unknown"}`,
    badge: /* @__PURE__ */ a("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-ha-card-subtle text-ha-text border border-ha-border", children: r.brand ? r.brand.toUpperCase() : "UNASSIGNED" }),
    children: /* @__PURE__ */ a(wn, { node: r, onSaved: t, onCancel: t })
  }
), ql = ["preflight", "downloading", "verifying", "flashing"];
function Kl(e) {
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
function Xl(e) {
  const [t, r] = N(null), n = J(e);
  n.current = e;
  const i = J(e.ota_in_progress);
  return I(() => {
    e.ota_in_progress ? r(null) : i.current && r(Kl(n.current)), i.current = e.ota_in_progress;
  }, [e.ota_in_progress]), { result: t, dismiss: () => r(null) };
}
const Jl = {
  ok: "border-ok/30 bg-ok/10",
  warn: "border-warn/30 bg-warn/10"
}, Ql = { ok: he, warn: te }, ec = { ok: "text-ok", warn: "text-warn" }, tc = ({ node: e }) => {
  const t = x((c) => c.cancelFlash), { result: r, dismiss: n } = Xl(e), i = J(null), s = e.recipe?.state === "applying" || e.recipe?.state === "awaiting_ac", o = e.ota_in_progress || !!e.action_in_progress || s;
  if (I(() => {
    (o || r) && i.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [o, r]), !o && !r) return null;
  if (e.ota_in_progress)
    return /* @__PURE__ */ a("div", { ref: i, className: "rounded-lg border border-info/30 bg-info/5 p-3 space-y-3", role: "status", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center justify-between gap-3", children: [
        /* @__PURE__ */ a("h4", { className: "text-sm font-medium", children: "Updating firmware" }),
        e.ota_state && ql.includes(e.ota_state) && /* @__PURE__ */ a(k, { variant: "ghost", size: "sm", onClick: () => t(e.entry_id), children: "Cancel" })
      ] }),
      /* @__PURE__ */ a(vt, { state: e.ota_state, progress: e.ota_progress, probationS: e.trial_remaining_s, extended: e.trial_extended }),
      e.ota_state === "flashing" && /* @__PURE__ */ a(Pe, { value: e.ota_progress, className: "h-1.5 border-0" }),
      /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted", children: "Keep the adapter powered. Your AC keeps running." })
    ] });
  if (e.action_in_progress) {
    const c = e.action_state && us[e.action_state] || "Working", u = e.action_progress ?? 0;
    return /* @__PURE__ */ a("div", { ref: i, className: "rounded-lg border border-info/30 bg-info/5 p-3 space-y-2", role: "status", children: [
      /* @__PURE__ */ a("p", { className: "flex items-center gap-2 text-sm font-medium", children: [
        /* @__PURE__ */ a(Z, { className: "h-4 w-4 animate-spin text-info" }),
        c,
        "…"
      ] }),
      u > 0 && /* @__PURE__ */ a(Pe, { value: u, className: "h-1.5 border-0" })
    ] });
  }
  if (s)
    return /* @__PURE__ */ a("div", { ref: i, className: "rounded-lg border border-info/30 bg-info/5 p-3", role: "status", children: /* @__PURE__ */ a("p", { className: "flex items-center gap-2 text-sm font-medium", children: [
      /* @__PURE__ */ a(Z, { className: "h-4 w-4 animate-spin text-info" }),
      e.recipe?.state === "awaiting_ac" ? "Waiting for your AC to answer…" : "Applying connection settings…"
    ] }) });
  const l = Ql[r.tone];
  return /* @__PURE__ */ a(
    "div",
    {
      ref: i,
      role: "status",
      className: _("flex items-start gap-3 rounded-lg border p-3", Jl[r.tone]),
      children: [
        /* @__PURE__ */ a(l, { className: _("h-5 w-5 shrink-0 mt-0.5", ec[r.tone]) }),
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
            children: /* @__PURE__ */ a(wt, { className: "h-4 w-4" })
          }
        )
      ]
    }
  );
}, ac = ["ota", "recipe", "action", "setup"], rc = ({ node: e }) => {
  const t = x((n) => n.dismissFailure), r = ac.map((n) => e.failures?.[n]).filter((n) => n !== void 0);
  return r.length === 0 ? null : /* @__PURE__ */ a("div", { className: "space-y-2", role: "status", children: r.map((n) => {
    const { title: i, hint: s } = Oe(n);
    return /* @__PURE__ */ a(
      jo,
      {
        variant: "error",
        icon: /* @__PURE__ */ a(bt, { className: "h-5 w-5" }),
        title: i,
        description: s,
        actions: /* @__PURE__ */ a(k, { variant: "ghost", size: "sm", onClick: () => t(e, n.process), children: "Dismiss" })
      },
      n.process
    );
  }) });
}, Ga = 233, qa = 2882360370, nc = 1330140739, ic = 1984 * 1024, sc = ["linkerlabs.openhvac", "openhvac"];
function pe(e, t, r) {
  const n = [];
  for (let i = 0; i < r; i++) {
    const s = e.getUint8(t + i);
    if (s === 0) break;
    n.push(s);
  }
  return String.fromCharCode(...n).trim();
}
async function oc(e) {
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
  if (t > ic)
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
  const r = Math.min(t, 256 * 1024), i = await e.slice(0, r).arrayBuffer(), s = new DataView(i), o = s.getUint8(0);
  if (o !== Ga)
    return {
      isValid: !1,
      projectName: "unknown",
      version: "unknown",
      brand: "unknown",
      buildTimestamp: "unknown",
      idfVersion: "unknown",
      elfSha256: "—",
      fileSize: t,
      rejectionReason: `Invalid ESP32 image header: expected magic byte 0x${Ga.toString(16).toUpperCase()}, found 0x${o.toString(16).toUpperCase()}.`
    };
  let l = -1;
  const c = r - 176;
  for (let w = 32; w <= c; w += 4)
    if (s.getUint32(w, !0) === qa) {
      l = w;
      break;
    }
  if (l === -1) {
    for (let w = 0; w <= c; w++)
      if (s.getUint32(w, !0) === qa) {
        l = w;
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
  const u = pe(s, l + 16, 32), d = pe(s, l + 48, 32), m = pe(s, l + 80, 16), p = pe(s, l + 96, 16), h = pe(s, l + 112, 32);
  let f = "";
  for (let w = 0; w < 32; w++) {
    const C = s.getUint8(l + 144 + w);
    f += C.toString(16).padStart(2, "0");
  }
  const g = d.toLowerCase();
  if (!sc.some(
    (w) => g === w || g.startsWith(`${w}.`) || g.startsWith(`${w}-`)
  ))
    return {
      isValid: !1,
      projectName: d || "unknown",
      version: u || "unknown",
      brand: "unknown",
      buildTimestamp: `${p} ${m}`.trim() || "unknown",
      idfVersion: h || "unknown",
      elfSha256: f,
      fileSize: t,
      rejectionReason: `Foreign project binary rejected ('${d || "unknown"}'). Only official LinkerLabs OpenHVAC firmware ('linkerlabs.openhvac') is allowed.`
    };
  let v = "universal", y = u;
  for (let w = 0; w <= r - 80; w += 4)
    if (s.getUint32(w, !0) === nc) {
      const C = pe(s, w + 8, 16), M = pe(s, w + 24, 16);
      C && (v = C), M && (y = M);
      break;
    }
  return {
    isValid: !0,
    projectName: d,
    version: y || "custom",
    brand: v,
    buildTimestamp: `${p} ${m}`.trim() || "unknown",
    idfVersion: h,
    elfSha256: f,
    fileSize: t
  };
}
const lc = 6e4;
async function Ka(e, t = {}) {
  if (!e) return "";
  const r = t.now ?? Date.now(), n = e.data?.expires, i = e.expired === !0 || typeof n == "number" && n - r < lc;
  if ((t.force || i) && typeof e.refreshAccessToken == "function")
    try {
      await e.refreshAccessToken();
    } catch {
    }
  return e.accessToken || e.data?.access_token || "";
}
const cc = "4 MB";
function dc(e) {
  return e === 413 ? `A proxy in front of Home Assistant refused the upload because the file is too large for it (HTTP 413). Raise its request body limit to at least ${cc} (nginx: client_max_body_size), or open Home Assistant directly by its IP address and try again.` : e === 401 ? "Home Assistant no longer accepts this session. Reload the page and try again." : `Server upload rejected with HTTP ${e}`;
}
const uc = "/api/linkerlabs/ota_upload";
class vn extends Error {
  constructor(t, r) {
    super(r), this.status = t, this.name = "UploadHttpError";
  }
}
function Xa(e, t, r) {
  const n = new FormData();
  return n.append("file", e, e.name), new Promise((i, s) => {
    const o = new XMLHttpRequest();
    o.open("POST", uc, !0), t && o.setRequestHeader("Authorization", `Bearer ${t}`), o.upload.onprogress = (l) => {
      l.lengthComputable && r(Math.min(100, Math.round(l.loaded / l.total * 100)));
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
        l = dc(o.status);
      }
      s(new vn(o.status, l));
    }, o.onerror = () => s(new Error("Network connection error during upload")), o.send(n);
  });
}
async function hc(e, t, r) {
  try {
    return await Xa(e, await Ka(t), r);
  } catch (n) {
    if (n instanceof vn && n.status === 401)
      return Xa(e, await Ka(t, { force: !0 }), r);
    throw n;
  }
}
function mc(e, t) {
  const r = x((M) => M.hass), n = x((M) => M.fetchFleet), [i, s] = N(null), [o, l] = N(null), [c, u] = N(!1), [d, m] = N(!1), [p, h] = N(0), [f, g] = N(null), [b, v] = N(null), y = X(async (M) => {
    s(M), g(null), v(null), u(!0);
    try {
      const L = await oc(M);
      l(L), L.isValid || g(L.rejectionReason || "Invalid firmware image.");
    } catch (L) {
      const V = L instanceof Error ? L.message : String(L);
      g(`Failed to inspect binary: ${V}`), l(null);
    } finally {
      u(!1);
    }
  }, []), w = X(() => {
    s(null), l(null), g(null), v(null), h(0), m(!1);
  }, []), C = X(async () => {
    if (!(!i || !o || !o.isValid || !e || !r)) {
      m(!0), g(null), h(0);
      try {
        const M = await hc(i, r.auth, h), L = await q(r, {
          type: "linkerlabs/fleet/flash_manual",
          entry_id: e.entry_id,
          staging_id: M
        });
        if (!L || L.success === !1)
          throw new Error("Failed to initiate OTA flashing task on node");
        await n(!0), t && t();
      } catch (M) {
        const L = M instanceof Error ? M.message : String(M);
        g(L);
      } finally {
        m(!1);
      }
    }
  }, [i, o, e, r, n, t]);
  return {
    file: i,
    inspection: o,
    isInspecting: c,
    isUploading: d,
    uploadProgress: p,
    error: f,
    successMessage: b,
    handleSelectFile: y,
    handleClear: w,
    handleUploadAndFlash: C
  };
}
const Qe = ({ label: e, value: t, mono: r }) => /* @__PURE__ */ a("div", { className: "min-w-0", children: [
  /* @__PURE__ */ a("dt", { className: "text-xs text-ha-muted", children: e }),
  /* @__PURE__ */ a("dd", { className: _("text-sm truncate", r && "font-mono"), title: t, children: t })
] }), pc = ({ node: e, onDone: t }) => {
  const r = J(null), [n, i] = N(!1), {
    file: s,
    inspection: o,
    isInspecting: l,
    isUploading: c,
    uploadProgress: u,
    error: d,
    handleSelectFile: m,
    handleClear: p,
    handleUploadAndFlash: h
  } = mc(e, () => {
    p(), t();
  }), f = e.is_online === !1, g = !!(s && o?.isValid), b = () => {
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
        onChange: (y) => {
          const w = y.target.files?.[0];
          w && m(w);
        }
      }
    ),
    f && /* @__PURE__ */ a("p", { className: "flex items-center gap-2 text-sm text-fault", children: [
      /* @__PURE__ */ a(Tt, { className: "h-4 w-4 shrink-0" }),
      " The adapter is offline. Power it on to install."
    ] }),
    !s && /* @__PURE__ */ a(
      "div",
      {
        role: "button",
        tabIndex: 0,
        onClick: () => r.current?.click(),
        onKeyDown: (y) => (y.key === "Enter" || y.key === " ") && r.current?.click(),
        onDragOver: (y) => {
          y.preventDefault(), i(!0);
        },
        onDragLeave: () => i(!1),
        onDrop: (y) => {
          y.preventDefault(), i(!1);
          const w = y.dataTransfer?.files?.[0];
          w && m(w);
        },
        className: _(
          "flex flex-col items-center gap-1.5 rounded-lg border-2 border-dashed px-4 py-6 text-center cursor-pointer transition-colors",
          n ? "border-ha-primary bg-ha-primary/10" : "border-ha-border hover:border-ha-primary/60"
        ),
        children: [
          /* @__PURE__ */ a(en, { className: "h-7 w-7 text-ha-primary" }),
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
      /* @__PURE__ */ a(Z, { className: "h-4 w-4 animate-spin text-info" }),
      " Checking the file…"
    ] }),
    s && !l && o && !o.isValid && /* @__PURE__ */ a("div", { className: "space-y-2", children: [
      /* @__PURE__ */ a("p", { className: "flex gap-2 text-sm text-fault", children: [
        /* @__PURE__ */ a(Tt, { className: "h-4 w-4 shrink-0 mt-0.5" }),
        /* @__PURE__ */ a("span", { children: [
          /* @__PURE__ */ a("span", { className: "font-medium", children: "This file can't be installed." }),
          " ",
          o.rejectionReason
        ] })
      ] }),
      /* @__PURE__ */ a(k, { variant: "outline", size: "sm", onClick: p, children: "Choose a different file" })
    ] }),
    s && !l && o?.isValid && /* @__PURE__ */ a("div", { className: "space-y-3", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center justify-between gap-2", children: [
        /* @__PURE__ */ a("p", { className: "flex items-center gap-2 min-w-0 text-sm font-medium", children: [
          /* @__PURE__ */ a(he, { className: "h-4 w-4 shrink-0 text-ok" }),
          /* @__PURE__ */ a("span", { className: "truncate", children: s.name }),
          /* @__PURE__ */ a("span", { className: "text-xs font-normal text-ha-muted shrink-0", children: Bt(o.fileSize) })
        ] }),
        !c && /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            onClick: p,
            title: "Remove file",
            "aria-label": "Remove file",
            className: "shrink-0 p-1 rounded text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle",
            children: /* @__PURE__ */ a(wt, { className: "h-4 w-4" })
          }
        )
      ] }),
      /* @__PURE__ */ a("dl", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: [
        /* @__PURE__ */ a(Qe, { label: "Version", value: o.version, mono: !0 }),
        /* @__PURE__ */ a(Qe, { label: "AC brand", value: o.brand }),
        /* @__PURE__ */ a(Qe, { label: "Built", value: o.buildTimestamp }),
        /* @__PURE__ */ a(Qe, { label: "Signature", value: o.projectName, mono: !0 })
      ] }),
      /* @__PURE__ */ a("p", { className: "flex items-center gap-1.5 text-xs text-ha-muted", children: [
        /* @__PURE__ */ a(ua, { className: "h-3.5 w-3.5 text-ok shrink-0" }),
        "Verified as an OpenHVAC image. The adapter keeps the current version to fall back on."
      ] })
    ] }),
    c && /* @__PURE__ */ a("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ a("div", { className: "flex justify-between text-sm", children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted", children: "Sending the file to Home Assistant…" }),
        /* @__PURE__ */ a("span", { className: "font-medium", children: [
          u,
          "%"
        ] })
      ] }),
      /* @__PURE__ */ a(Pe, { value: u, className: "h-1.5 border-0" })
    ] }),
    d && s && o?.isValid && /* @__PURE__ */ a("p", { className: "flex gap-2 text-sm text-fault", children: [
      /* @__PURE__ */ a(Tt, { className: "h-4 w-4 shrink-0 mt-0.5" }),
      /* @__PURE__ */ a("span", { children: d })
    ] }),
    /* @__PURE__ */ a("div", { className: "flex items-center justify-end gap-2", children: [
      /* @__PURE__ */ a(k, { variant: "ghost", size: "sm", onClick: b, disabled: c, children: "Cancel" }),
      /* @__PURE__ */ a(
        k,
        {
          size: "sm",
          onClick: h,
          disabled: !g || l || c || f,
          isLoading: c,
          loadingText: "Sending…",
          leftIcon: /* @__PURE__ */ a(qr, { className: "h-4 w-4" }),
          children: "Install"
        }
      )
    ] })
  ] });
}, Ja = ({ title: e, hint: t, action: r }) => /* @__PURE__ */ a("div", { className: "flex items-center justify-between gap-3 py-2", children: [
  /* @__PURE__ */ a("div", { className: "min-w-0", children: [
    /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: e }),
    /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: t })
  ] }),
  /* @__PURE__ */ a("div", { className: "shrink-0", children: r })
] }), fc = ({ node: e, disabled: t }) => {
  const r = x((l) => l.setActiveModal), [n, i] = N(!1), [s, o] = N(!1);
  return /* @__PURE__ */ a("div", { className: "pt-1", children: [
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        "aria-expanded": n,
        onClick: () => i((l) => !l),
        className: "allow-offline flex items-center gap-1 text-sm font-medium text-ha-muted hover:text-ha-text",
        children: [
          /* @__PURE__ */ a($e, { className: _("h-4 w-4 transition-transform", !n && "-rotate-90") }),
          "Advanced"
        ]
      }
    ),
    n && /* @__PURE__ */ a("div", { className: "mt-1 pl-5 divide-y divide-ha-divider", children: [
      s ? /* @__PURE__ */ a("div", { className: "py-2", children: /* @__PURE__ */ a(
        pc,
        {
          node: e,
          onDone: () => {
            o(!1), i(!1);
          }
        }
      ) }) : /* @__PURE__ */ a(
        Ja,
        {
          title: "Install from a file",
          hint: "Use a firmware file from your computer instead of a published release.",
          action: /* @__PURE__ */ a(k, { variant: "outline", size: "sm", disabled: t, onClick: () => o(!0), className: "gap-2", children: [
            /* @__PURE__ */ a(qr, { className: "h-4 w-4" }),
            "Choose file"
          ] })
        }
      ),
      /* @__PURE__ */ a(
        Ja,
        {
          title: "Go back to the previous firmware",
          hint: e.trial_active ? ia : ul(e.previous_firmware),
          action: /* @__PURE__ */ a(
            k,
            {
              variant: "outline",
              size: "sm",
              disabled: t || !e.previous_firmware?.can_revert,
              onClick: () => r("rollback", e),
              className: "gap-2 text-fault",
              children: [
                /* @__PURE__ */ a(Io, { className: "h-4 w-4" }),
                "Go back"
              ]
            }
          )
        }
      )
    ] })
  ] });
};
function xn(e, t = 250) {
  const [r, n] = N(() => Date.now());
  return I(() => {
    if (!e) return;
    n(Date.now());
    const i = setInterval(() => n(Date.now()), t);
    return () => clearInterval(i);
  }, [e, t]), r;
}
const gc = [10, 30, 60], bc = 30, wc = {
  10: "Quick look",
  30: "Recommended",
  60: "For a problem that comes and goes"
}, yn = /* @__PURE__ */ new Set(["restarting", "capturing", "reading", "packaging"]), Ie = (e) => !!e && yn.has(e.phase);
function vc(e) {
  return e ? yn.has(e.phase) ? "running" : e.phase === "ready" ? "ready" : e.phase === "failed" ? "failed" : "options" : "options";
}
function wa(e, t) {
  return e.capture_ends_at ? Math.max(0, Math.ceil((Date.parse(e.capture_ends_at) - t) / 1e3)) : null;
}
function xc(e, t) {
  if (!e.capture_ends_at || !e.capture_started_at) return 0;
  const r = Date.parse(e.capture_started_at), n = Date.parse(e.capture_ends_at);
  return n > r ? Math.min(1, Math.max(0, (t - r) / (n - r))) : 1;
}
function yc(e) {
  return [...e.restart_first ? ["restarting"] : [], "capturing", "reading", "packaging"];
}
function _c(e, t) {
  const r = yc(e), n = r.indexOf(e.phase), i = n === -1 && e.phase === "ready" ? r.length : n, s = wa(e, t), o = {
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
  return r.map((c, u) => ({
    key: c,
    label: l[c],
    state: u < i ? "done" : u === i ? "active" : "pending",
    detail: u === i ? o[c] : null
  }));
}
function kc(e, t) {
  return Ie(t) ? "A collection is already running for this adapter." : e.ota_in_progress ? "An update is running. Collect diagnostics when it has finished." : null;
}
function Nc(e) {
  return e.is_online === !1 ? "The adapter is offline." : e.trial_active ? ia : e.action_in_progress || e.ota_in_progress ? "The adapter is busy." : null;
}
function Cc(e, t) {
  if (!e || !Ie(e)) return "Collect diagnostics";
  if (e.phase === "restarting") return "Restarting…";
  if (e.phase === "capturing") {
    const r = wa(e, t);
    return r === null ? "Collecting…" : `Collecting… ${r} s`;
  }
  return e.phase === "packaging" ? "Packing…" : "Collecting…";
}
function Ac(e, t) {
  return e.expires_at ? Math.max(0, Math.ceil((Date.parse(e.expires_at) - t) / 6e4)) : null;
}
const Lc = [
  { value: null, label: "All" },
  { value: "presence", label: "Connection" },
  { value: "telemetry", label: "Readings" },
  { value: "firmware", label: "Firmware events" },
  { value: "ota", label: "Install" },
  { value: "failure", label: "Failures" }
];
function _n(e) {
  const t = new Date(e);
  return Number.isNaN(t.getTime()) ? "—" : t.toLocaleTimeString([], { hour12: !1 });
}
function Yt(e) {
  const t = Object.entries(e.fields).filter(([, n]) => n !== "").map(([n, i]) => `${n}=${i}`), r = e.count > 1 ? ` ×${e.count}` : "";
  return [e.event, ...t].join(" ") + r;
}
function Sc(e) {
  return `${_n(e.at)}  ${e.source}  ${Yt(e)}`;
}
const Hc = 150, Tc = ({ node: e }) => {
  const t = x((m) => m.fetchActivity), [r, n] = N(!1), [i, s] = N(null), [o, l] = N(null), [c, u] = N(!1), d = X(async () => {
    u(!0), l(await t(e.entry_id, { source: i, limit: Hc })), u(!1);
  }, [t, e.entry_id, i]);
  return I(() => {
    r && d();
  }, [r, d]), /* @__PURE__ */ a("div", { className: "space-y-2", children: [
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        onClick: () => n((m) => !m),
        "aria-expanded": r,
        className: "allow-offline flex items-center gap-1 text-sm font-medium text-ha-primary",
        children: [
          /* @__PURE__ */ a($e, { className: _("h-4 w-4 transition-transform", r && "rotate-180") }),
          r ? "Hide activity log" : "Show activity log"
        ]
      }
    ),
    r && /* @__PURE__ */ a("div", { className: "space-y-2", children: [
      /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
        /* @__PURE__ */ a("div", { className: "flex flex-wrap gap-1", children: Lc.map((m) => /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            onClick: () => s(m.value),
            className: _(
              "allow-offline px-2 py-0.5 rounded text-xs font-medium transition-colors",
              i === m.value ? "bg-ha-primary text-primary-foreground" : "bg-ha-card-subtle text-ha-muted hover:text-ha-text hover:bg-ha-border"
            ),
            children: m.label
          },
          m.label
        )) }),
        /* @__PURE__ */ a(k, { variant: "outline", size: "sm", className: "allow-offline", isLoading: c, onClick: d, children: "Refresh" })
      ] }),
      /* @__PURE__ */ a("div", { className: "max-h-72 overflow-auto rounded border border-ha-divider bg-ha-card-subtle p-2 font-mono text-xs leading-relaxed select-text", children: o === null || o.length === 0 ? /* @__PURE__ */ a("p", { className: "text-ha-muted", children: o === null ? "Loading…" : "Nothing recorded yet." }) : [...o].reverse().map((m) => /* @__PURE__ */ a("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ a("span", { className: "shrink-0 text-ha-muted", children: _n(m.at) }),
        /* @__PURE__ */ a("span", { className: "shrink-0 text-ha-muted w-16 truncate", children: m.source }),
        /* @__PURE__ */ a("span", { className: "min-w-0 break-words", children: Yt(m) })
      ] }, `${m.first_at}-${m.source}-${m.event}-${Yt(m)}`)) })
    ] })
  ] });
}, Mc = {
  restart: "Restart asked by Home Assistant",
  update: "Update from Home Assistant",
  revert: "Revert asked by Home Assistant",
  factory_reset: "Factory reset from Home Assistant"
};
function Vc(e) {
  const t = e.count > 1 ? ` ×${e.count}` : "";
  return e.cause ? Mc[e.cause] + t : e.change === "rollback" ? "Rolled back to the previous firmware" + t : e.unexpected ? (e.reason ?? "Restarted") + t : "New firmware installed" + t;
}
function $c(e) {
  if (e < 60) return `${e} s`;
  const t = Math.floor(e / 60);
  if (t < 60) return `${t} min`;
  const r = Math.floor(t / 60);
  return r < 24 ? `${r} h ${t % 60} min` : `${Math.floor(r / 24)} d ${r % 24} h`;
}
function Rc(e) {
  const t = [];
  return (e.cause || !e.unexpected || e.change) && e.reason && t.push(e.reason), e.ran_for_s !== null && t.push(`ran at least ${$c(e.ran_for_s)} before`), e.min_heap_kb !== null && t.push(`lowest free memory ${e.min_heap_kb} kB`), e.wifi_rssi !== null && t.push(`Wi‑Fi ${e.wifi_rssi} dBm`), e.version && t.push(e.version), e.missed > 0 && t.push(`${e.missed} more not seen`), t.join(" · ");
}
function Ec(e) {
  return e.filter((t) => t.unexpected).reduce((t, r) => t + r.count + r.missed, 0);
}
const Qa = 5;
function er(e) {
  const t = new Date(e);
  return Number.isNaN(t.getTime()) ? "—" : t.toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
}
const Dc = ({ node: e }) => {
  const t = x((u) => u.fetchRestarts), [r, n] = N(null), [i, s] = N(!1), o = e.advanced_telemetry?.boot_id;
  if (I(() => {
    let u = !0;
    return t(e.entry_id).then((d) => u && n(d)), () => {
      u = !1;
    };
  }, [t, e.entry_id, o]), !r) return null;
  const l = [...r.entries].reverse(), c = Ec(l);
  return /* @__PURE__ */ a("section", { className: "space-y-2", children: [
    /* @__PURE__ */ a("div", { className: "flex flex-wrap items-baseline justify-between gap-2 pb-1 border-b border-ha-divider", children: [
      /* @__PURE__ */ a("h4", { className: "text-sm font-medium", children: "Restart history" }),
      r.since && /* @__PURE__ */ a("span", { className: _("text-xs", c > 0 ? "text-warn" : "text-ha-muted"), children: [
        c,
        " unexpected since ",
        er(r.since)
      ] })
    ] }),
    l.length === 0 ? /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: "No restarts recorded yet." }) : /* @__PURE__ */ a("ul", { className: "divide-y divide-ha-divider", children: (i ? l : l.slice(0, Qa)).map((u) => /* @__PURE__ */ a("li", { className: "flex gap-3 py-2 text-sm", children: [
      /* @__PURE__ */ a("span", { className: "h-5 flex items-center shrink-0", children: /* @__PURE__ */ a(Ye, { tone: u.unexpected ? "warn" : "ok" }) }),
      /* @__PURE__ */ a("span", { className: "w-28 shrink-0 text-ha-muted", children: er(u.last_at) }),
      /* @__PURE__ */ a("span", { className: "min-w-0 select-text", children: [
        /* @__PURE__ */ a("span", { className: _("block", u.unexpected && "text-warn"), children: Vc(u) }),
        /* @__PURE__ */ a("span", { className: "block text-xs text-ha-muted", children: Rc(u) })
      ] })
    ] }, `${u.at}-${u.boot_count}`)) }),
    l.length > Qa && /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        onClick: () => s((u) => !u),
        "aria-expanded": i,
        className: "allow-offline flex items-center gap-1 text-sm font-medium text-ha-primary",
        children: [
          /* @__PURE__ */ a($e, { className: _("h-4 w-4 transition-transform", i && "rotate-180") }),
          i ? "Show fewer" : `Show all ${l.length}`
        ]
      }
    )
  ] });
}, Oc = "—", ke = (e) => e == null || e === "" ? Oc : String(e);
function O(e, t) {
  return `- ${e}: ${ke(t)}`;
}
function fe(e, t) {
  return `## ${e}
${t.join(`
`)}`;
}
function Pc(e) {
  const t = re[e.health]?.label, r = [O("State", t ? `${t} (${e.health})` : e.health)];
  if (e.health_reasons?.length)
    for (const n of e.health_reasons) {
      const i = ft[n.code]?.title, s = Object.keys(n.params ?? {}).length ? ` ${JSON.stringify(n.params)}` : "";
      r.push(`- Reason: ${n.code} [${n.severity}]${i ? ` – ${i}` : ""}${s}`);
    }
  else
    r.push("- Reasons: none");
  return r.push(O("Presence", e.presence_state)), r.push(O("AC answering after last install", e.ac_response)), r;
}
function Fc(e) {
  const t = e.advanced_telemetry ?? {}, r = xt(e), n = r.kind ? fa[r.kind] : null, i = [
    O("Installed", e.installed_version),
    O("Updates follow", e.track ? We[e.track] : null),
    O("Build", n),
    O("Running as", ut(e)),
    O("Commit", r.commit ? `${r.commit}${r.dirty ? " (uncommitted changes)" : ""}` : null),
    O("Running partition", e.active_slot),
    O("Trial run", e.trial_active ? e.trial_extended ? "extended (waiting for Wi-Fi)" : "in progress" : "no"),
    O("Verified by", zr(t.seal_reason)),
    O("Wi-Fi check", Br(t.wifi_gate)?.label),
    O("Automatic rollbacks", t.rollback_cnt)
  ];
  return e.update?.available ? i.push(O("Update available", `${ke(e.update.from_version)} → ${ke(e.update.to_version)}`)) : i.push("- Update available: no"), i;
}
function Ic(e) {
  const t = [
    O("Install state", e.ota_in_progress ? `${e.ota_state} (${Math.round(e.ota_progress)}%)` : e.ota_state),
    O("Flash result", e.flash_status),
    O("Failure reason", e.fail_reason),
    O("Last status message", e.status_message)
  ], r = e.trial_remaining_s;
  typeof r == "number" && r > 0 && t.push(O("Trial length (s)", r)), e.action_in_progress && t.push(O("Maintenance action", `${e.action_state} (${Math.round(e.action_progress ?? 0)}%)`));
  for (const i of Object.values(e.failures ?? {})) {
    if (!i) continue;
    const s = [i.stage, i.progress != null ? `${Math.round(i.progress)}%` : null].filter(Boolean).join(" at ");
    t.push(O(`Last ${i.process} failure`, `${i.code}${s ? ` (${s})` : ""} at ${i.at}`)), i.reason && t.push(O(`Last ${i.process} failure reason`, i.reason)), i.detail && t.push(O(`Last ${i.process} failure detail`, i.detail));
  }
  const n = e.rollback_alert;
  return n?.active && t.push(
    O("Rollback alert", `${ke(n.attempted_version)} reverted from ${ke(n.reverted_slot)}; reason: ${ke(n.reason)}${n.dismissed_at ? " (dismissed)" : ""}`)
  ), t;
}
function zc(e) {
  const t = e.recipe, r = [
    O("Brand", e.brand),
    O("Indoor model", e.indoor_model),
    O("Outdoor model", e.outdoor_model)
  ];
  return t ? (r.push(O("Connection profile", gt(t))), r.push(O("Profile source", t.active?.source)), r.push(O("Overrides", t.active?.overrides?.length ? t.active.overrides.join(", ") : null)), r.push(O("Profile change state", t.state))) : r.push("- Connection profile: not supported by the backend for this node"), r;
}
function kn(e, t, r = []) {
  const n = [
    "# OpenHVAC support report",
    [
      O("Generated", (/* @__PURE__ */ new Date()).toISOString()),
      O("Home Assistant", t?.config?.version),
      O("Browser", typeof navigator < "u" ? navigator.userAgent : null)
    ].join(`
`),
    fe("Device", [
      O("Model", e.model),
      O("Board", e.board_rev),
      O("MAC", e.mac),
      O("Serial", e.serial_number),
      O("IP", e.host)
    ]),
    fe("Health", Pc(e)),
    fe("Firmware", Fc(e)),
    fe("Last install / action", Ic(e)),
    fe("AC", zc(e))
  ];
  for (const i of ba(e, t, "support"))
    n.push(
      fe(
        i.title,
        i.fields.map((s) => {
          const o = s.tone === "fault" ? " [FAULT]" : s.tone === "warn" ? " [WARNING]" : "", l = s.tone && s.hint ? ` – ${s.hint}` : "";
          return `- ${s.label}: ${ke(s.value)}${o}${l}`;
        })
      )
    );
  return r.length && n.push(fe("Recent activity", r.map(Sc))), n.push(
    "## Raw telemetry\n```json\n" + JSON.stringify(e.advanced_telemetry ?? {}, null, 2) + "\n```"
  ), n.join(`

`) + `
`;
}
const Bc = ({ field: e }) => {
  const t = e.tone === "fault" ? bt : te;
  return /* @__PURE__ */ a("div", { className: "flex items-start gap-3 py-2 text-sm", children: [
    /* @__PURE__ */ a("dt", { className: "w-40 shrink-0 text-ha-muted", children: e.label }),
    /* @__PURE__ */ a("dd", { className: "flex-1 min-w-0", children: [
      /* @__PURE__ */ a("div", { className: "flex items-start gap-1.5", children: [
        e.ok && !e.tone && /* @__PURE__ */ a("span", { className: "h-5 flex items-center shrink-0", children: /* @__PURE__ */ a(Ye, { tone: "ok" }) }),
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
        e.code && e.value && /* @__PURE__ */ a(dn, { value: e.value, label: e.label })
      ] }),
      e.tone && e.hint && /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted mt-0.5", children: e.hint })
    ] })
  ] });
}, Uc = ({ node: e }) => {
  const t = x((w) => w.hass), r = x((w) => w.focusNode), n = x((w) => w.probeNode), i = x((w) => w.fetchActivity), s = x((w) => w.requestDiagnostics), o = x((w) => w.setActiveModal), l = x((w) => w.watchSupport), c = x((w) => w.supportJobs[e.entry_id]), u = xn(Ie(c)), d = e.is_online !== !1, [m, p] = N(!0), [h, f] = N(!1), [g, b] = N(null);
  I(() => {
    l(e);
  }, [e.entry_id, l]), I(() => {
    if (!d) return;
    let w = !1;
    return (async () => {
      for (const C of ml) {
        if (w) return;
        await s(e.entry_id, { subpath: C });
      }
    })(), () => {
      w = !0;
    };
  }, [d, e.entry_id, s]), I(() => {
    if (!(!m || !d))
      return n(e.entry_id), r(e.node_id), () => {
        r(null);
      };
  }, [m, d, e.entry_id, e.node_id, r, n]);
  const y = Q(() => ba(e, t), [e, t]).map((w) => ({ ...w, fields: w.fields.filter((C) => h || !C.advanced || C.tone) })).filter((w) => w.fields.length > 0);
  return /* @__PURE__ */ a("div", { className: "space-y-4", children: [
    /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ a("label", { className: "flex items-center gap-2.5 text-sm cursor-pointer", children: [
        /* @__PURE__ */ a(qe, { checked: m && d, disabled: !d, onCheckedChange: p }),
        /* @__PURE__ */ a("span", { children: "Live updates" })
      ] }),
      /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center gap-2", children: [
        /* @__PURE__ */ a(
          k,
          {
            variant: "outline",
            size: "sm",
            className: "allow-offline gap-2",
            onClick: () => o("support", e),
            children: [
              Ie(c) ? /* @__PURE__ */ a(Z, { className: "h-4 w-4 animate-spin text-info" }) : /* @__PURE__ */ a(Me, { className: "h-4 w-4" }),
              Cc(c, u)
            ]
          }
        ),
        /* @__PURE__ */ a(
          k,
          {
            variant: "outline",
            size: "sm",
            className: "allow-offline gap-2",
            onClick: async () => {
              try {
                d && await s(e.entry_id, { subpath: "system" });
                const w = await i(e.entry_id, { limit: 60 }), C = x.getState().fleetNodes.find((M) => M.entry_id === e.entry_id) ?? e;
                await navigator.clipboard.writeText(kn(C, t, w)), b("done");
              } catch {
                b("failed");
              }
              setTimeout(() => b(null), 2500);
            },
            children: [
              g === "done" ? /* @__PURE__ */ a(se, { className: "h-4 w-4 text-ok" }) : /* @__PURE__ */ a(ca, { className: "h-4 w-4" }),
              g === "done" ? "Copied" : g === "failed" ? "Couldn't copy" : "Copy for support"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ a("div", { className: "[column-width:340px] [column-gap:40px]", children: y.map((w) => /* @__PURE__ */ a("section", { className: "break-inside-avoid mb-4", children: [
      /* @__PURE__ */ a("h4", { className: "text-sm font-medium pb-1 border-b border-ha-divider", children: w.title }),
      /* @__PURE__ */ a("dl", { className: "divide-y divide-ha-divider", children: w.fields.map((C) => /* @__PURE__ */ a(Bc, { field: C }, C.key)) })
    ] }, w.key)) }),
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        onClick: () => f((w) => !w),
        "aria-expanded": h,
        className: "allow-offline flex items-center gap-1 text-sm font-medium text-ha-primary",
        children: [
          /* @__PURE__ */ a($e, { className: _("h-4 w-4 transition-transform", h && "rotate-180") }),
          h ? "Show less" : "Show all details"
        ]
      }
    ),
    /* @__PURE__ */ a(Dc, { node: e }),
    /* @__PURE__ */ a(Tc, { node: e })
  ] });
}, Wc = {
  control: je,
  updates: en,
  diagnostics: ha
}, jc = ({ hasKey: e }) => {
  const t = ns(e), r = e ? ua : Qr, n = e ? "text-ok" : "text-warn";
  return /* @__PURE__ */ a("section", { "aria-label": "Security", className: "overflow-hidden rounded-xl border border-ha-border", children: [
    /* @__PURE__ */ a("div", { className: _("flex items-center gap-3 px-4 py-3", e ? "bg-ok/10" : "bg-warn/10"), children: [
      /* @__PURE__ */ a(r, { className: _("h-7 w-7 shrink-0", n) }),
      /* @__PURE__ */ a("div", { className: "min-w-0", children: [
        /* @__PURE__ */ a("h4", { className: "text-sm font-medium", children: t.title }),
        /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted", children: t.note })
      ] })
    ] }),
    /* @__PURE__ */ a("ul", { className: "grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-ha-divider border-t border-ha-border", children: t.areas.map((i) => {
      const s = Wc[i.id];
      return /* @__PURE__ */ a("li", { className: "min-w-0 px-4 py-3", children: [
        /* @__PURE__ */ a("p", { className: "flex items-center gap-2 text-xs text-ha-muted", children: [
          /* @__PURE__ */ a(s, { className: "h-4 w-4 shrink-0" }),
          i.label
        ] }),
        /* @__PURE__ */ a("p", { className: _("mt-1 text-sm font-medium", !e && n), children: i.value }),
        /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted", children: i.detail })
      ] }, i.id);
    }) })
  ] });
}, Zc = [
  ["overview", "Overview"],
  ["diagnostics", "Diagnostics"],
  ["terminal", "Terminal"],
  ["settings", "Settings"]
], Yc = {
  dialogSize: "xl",
  pane: "h-[min(58vh,520px)]",
  paneMin: "min-h-[min(58vh,520px)]"
}, Gc = {
  dialogSize: "full",
  pane: "h-[min(72vh,760px)]",
  paneMin: "min-h-[min(72vh,760px)]"
}, qc = {
  terminal: Gc
};
function Nn(e = "overview") {
  const [t, r] = N(e), n = qc[t] ?? Yc, i = X(() => r(e), [e]);
  return Q(() => ({ tab: t, setTab: r, layout: n, reset: i }), [t, n, i]);
}
function Cn(e, t, r = !0) {
  const n = x((s) => s.requestedTab), i = x((s) => s.takeRequestedTab);
  I(() => {
    if (!r || !e || n?.nodeId !== e) return;
    const s = i(e);
    s && t(s);
  }, [r, e, n, i, t]);
}
const Vt = ({
  title: e,
  children: t,
  className: r
}) => /* @__PURE__ */ a("section", { className: _("space-y-2", r), children: [
  /* @__PURE__ */ a("h4", { className: "text-sm font-medium text-ha-muted", children: e }),
  t
] }), Kc = ({
  reason: e,
  port: t,
  stale: r
}) => {
  const n = ft[e.code];
  if (!n) return null;
  const i = e.code.startsWith("key_");
  r = r && !i;
  const s = e.severity === "fault" ? bt : te, o = r ? "text-ha-muted" : e.severity === "fault" ? "text-fault" : "text-warn";
  return /* @__PURE__ */ a("li", { className: "flex gap-3", children: [
    /* @__PURE__ */ a(s, { className: _("h-5 w-5 shrink-0 mt-0.5", o) }),
    /* @__PURE__ */ a("div", { className: "min-w-0", children: [
      /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: [
        r && /* @__PURE__ */ a("span", { className: "text-ha-muted font-normal", children: "Last reported: " }),
        n.title
      ] }),
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: n.fix({ port: t, params: e.params }) }),
      i && /* @__PURE__ */ a(gn, { className: "mt-2" })
    ] })
  ] });
}, An = ({
  node: e,
  tabs: t,
  fixed: r = !1
}) => {
  const n = Nn(), { tab: i, setTab: s, layout: o } = t ?? n;
  Cn(e.node_id, s, !t), I(() => {
    e.ota_in_progress && s("overview");
  }, [e.ota_in_progress, s]);
  const l = r ? "flex-1 min-h-0" : o.pane, c = x((A) => A.hass), u = x((A) => A.setActiveModal), d = x((A) => A.setNodeChannel), m = x((A) => A.updateNode), p = x((A) => !!A.submitting[e.node_id]), h = yt(e.brand), f = fn(e), [g, b] = N(!1), v = e.is_online !== !1, y = Ue(e), w = h?.protocol_port ?? null, C = e.health_reasons ?? [], M = xt(e), L = Be(e.last_seen, c, {
    withRelative: !0,
    fallback: e.last_seen_formatted ?? null
  }), V = async (A) => {
    if (A !== e.track) {
      b(!0);
      try {
        await d(e, A);
      } finally {
        b(!1);
      }
    }
  }, D = f.find((A) => A.key === "restart"), P = /* @__PURE__ */ a("div", { className: "flex items-center gap-2 border-b border-ha-divider -mt-1 shrink-0", children: [
    /* @__PURE__ */ a("div", { role: "tablist", "aria-label": "Adapter details", className: "flex gap-1 flex-1 min-w-0 overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden", children: Zc.map(([A, S]) => /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        role: "tab",
        "aria-selected": i === A,
        onClick: () => s(A),
        className: _(
          "allow-offline px-3 sm:px-4 py-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap",
          i === A ? "border-ha-primary text-ha-primary" : "border-transparent text-ha-muted hover:text-ha-text"
        ),
        children: S
      },
      A
    )) }),
    D && /* @__PURE__ */ a(
      k,
      {
        variant: "ghost",
        size: "sm",
        disabled: D.disabled,
        onClick: D.onSelect,
        className: "shrink-0 gap-1.5 mb-1",
        title: "Restart adapter",
        children: [
          /* @__PURE__ */ a(Fe, { className: "h-4 w-4" }),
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
        P,
        i === "terminal" ? /* @__PURE__ */ a("div", { className: _(l, "min-w-0"), children: v ? /* @__PURE__ */ a(Il, { node: e, fill: !0 }) : /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted py-8 text-center", children: "The console is available when the adapter is online." }) }) : i === "settings" ? /* @__PURE__ */ a("div", { className: _(l, "overflow-y-auto pr-1"), children: /* @__PURE__ */ a(wn, { node: e }) }) : i === "diagnostics" ? /* @__PURE__ */ a("div", { className: _(l, "overflow-y-auto pr-1 space-y-4"), children: /* @__PURE__ */ a(Uc, { node: e }) }) : /* @__PURE__ */ a("div", { className: _(r ? "flex-1 min-h-0 overflow-y-auto pr-1" : o.paneMin, "space-y-5"), children: [
          /* @__PURE__ */ a(tc, { node: e }),
          /* @__PURE__ */ a(rc, { node: e }),
          (!v || C.length > 0 || e.health === "securing") && /* @__PURE__ */ a(Vt, { title: "Status", children: [
            e.health === "securing" && /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ a(Z, { className: "h-5 w-5 shrink-0 mt-0.5 animate-spin text-info" }),
              /* @__PURE__ */ a("p", { className: "text-sm", children: oa })
            ] }),
            !v && e.health !== "securing" && /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ a(tn, { className: "h-5 w-5 shrink-0 mt-0.5 text-ha-muted" }),
              /* @__PURE__ */ a("div", { children: [
                /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "Can't reach the adapter" }),
                /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
                  "Check that the indoor unit has power and the adapter is on your Wi-Fi.",
                  L ? ` Last seen ${L}.` : ""
                ] })
              ] })
            ] }),
            C.length > 0 && /* @__PURE__ */ a("ul", { className: "space-y-3", children: C.map((A) => /* @__PURE__ */ a(Kc, { reason: A, port: w, stale: !v }, A.code)) })
          ] }),
          v && /* @__PURE__ */ a(Vt, { title: "At a glance", children: /* @__PURE__ */ a(kl, { node: e }) }),
          e.has_security_key !== void 0 && e.health !== "securing" && e.health !== "key_problem" && /* @__PURE__ */ a(jc, { hasKey: e.has_security_key }),
          /* @__PURE__ */ a(Vt, { title: "AC & firmware", children: [
            /* @__PURE__ */ a("div", { className: "divide-y divide-ha-divider", children: [
              /* @__PURE__ */ a(
                Je,
                {
                  label: "Connected to",
                  action: /* @__PURE__ */ a(
                    k,
                    {
                      variant: "outline",
                      size: "sm",
                      disabled: !v || y,
                      onClick: () => u("change_ac", e),
                      children: "Change"
                    }
                  ),
                  children: /* @__PURE__ */ a(ve, { value: la(h, e.brand) })
                }
              ),
              e.brand && e.recipe && /* @__PURE__ */ a(
                Je,
                {
                  label: "Connection",
                  action: e.recipe.supported ? /* @__PURE__ */ a(
                    k,
                    {
                      variant: "outline",
                      size: "sm",
                      disabled: !v || y,
                      onClick: () => u("recipe", e),
                      children: "Change"
                    }
                  ) : void 0,
                  children: e.recipe.supported ? /* @__PURE__ */ a($, { children: [
                    /* @__PURE__ */ a(ve, { value: gt(e.recipe) }),
                    e.recipe.active && e.recipe.active.source === "nvs" && Te(e.recipe.active.uart) && /* @__PURE__ */ a("span", { className: "block text-xs text-ha-muted", children: Te(e.recipe.active.uart) }),
                    e.recipe.active?.source === "compiled" && e.recipe.suggested.length > 0 && /* @__PURE__ */ a("span", { className: "block text-xs text-info", children: "A profile matches your indoor unit model" })
                  ] }) : /* @__PURE__ */ a("span", { className: "text-ha-muted", children: "Needs a firmware update to change" })
                }
              ),
              /* @__PURE__ */ a(
                Je,
                {
                  label: "Firmware",
                  action: e.update?.available && e.update.to_version && !y ? /* @__PURE__ */ a(k, { size: "sm", disabled: !v, isLoading: p, onClick: () => m(e), children: [
                    "Update to ",
                    e.update.to_version
                  ] }) : void 0,
                  children: /* @__PURE__ */ a(ve, { value: e.installed_version })
                }
              ),
              /* @__PURE__ */ a(Je, { label: "Build", children: M.kind || M.commit ? /* @__PURE__ */ a("span", { className: "flex flex-wrap items-center gap-x-2 gap-y-1", children: [
                M.kind && /* @__PURE__ */ a("span", { className: "inline-flex items-center gap-1.5", children: [
                  /* @__PURE__ */ a(Ye, { tone: M.kind === "official" ? "ok" : M.kind === "local" ? "warn" : "info" }),
                  fa[M.kind]
                ] }),
                M.commit && /* @__PURE__ */ a("code", { className: "font-mono text-sm", children: M.commit }),
                M.dirty && /* @__PURE__ */ a("span", { className: "text-xs text-warn", title: "Built from files that had uncommitted changes", children: "uncommitted changes" })
              ] }) : /* @__PURE__ */ a(ve, { value: null }) }),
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
                          disabled: g || y,
                          onClick: () => V(A),
                          className: _(
                            "allow-offline px-3 py-1 text-sm rounded-md transition-colors",
                            e.track === A ? "bg-ha-primary text-primary-foreground" : "text-ha-muted hover:text-ha-text"
                          ),
                          children: We[A]
                        },
                        A
                      ))
                    }
                  )
                ] }),
                e.track_state === "early_access_only" && /* @__PURE__ */ a("p", { className: "flex gap-2 text-sm text-ha-muted", children: [
                  /* @__PURE__ */ a(ie, { className: "h-4 w-4 shrink-0 mt-0.5 text-info" }),
                  /* @__PURE__ */ a("span", { children: [
                    "There's no stable release for ",
                    h?.brand_name ?? "this AC",
                    " yet. Choose Early access to get the latest firmware."
                  ] })
                ] }),
                e.track_state === "no_releases" && /* @__PURE__ */ a("p", { className: "flex gap-2 text-sm text-ha-muted", children: [
                  /* @__PURE__ */ a(ie, { className: "h-4 w-4 shrink-0 mt-0.5 text-info" }),
                  /* @__PURE__ */ a("span", { children: "No firmware has been published for this AC brand yet." })
                ] }),
                e.track === "prerelease" && e.track_state === "available" && /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: "Early access gets new firmware first. It's tested, but may have rough edges." })
              ] })
            ] }),
            /* @__PURE__ */ a(fc, { node: e, disabled: !v || y }),
            /* @__PURE__ */ a("div", { className: "flex flex-wrap gap-2 pt-1", children: f.filter((A) => A.key === "version_history" || A.key === "changelog").map((A) => /* @__PURE__ */ a(k, { variant: "ghost", size: "sm", disabled: A.disabled, onClick: A.onSelect, className: "allow-offline text-ha-primary", children: A.label }, A.key)) })
          ] })
        ] })
      ]
    }
  );
}, Xc = pn(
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
function Jc({ className: e, variant: t, ...r }) {
  return /* @__PURE__ */ a("div", { className: _(Xc({ variant: t }), e), ...r });
}
function Qc(e) {
  if (!e.brand) return null;
  const r = e.available_brand_descriptors?.find((n) => n.key === e.brand)?.label?.split(" (")[0].trim();
  return r || e.brand.charAt(0).toUpperCase() + e.brand.slice(1);
}
const Ln = ({ node: e }) => {
  const t = Qc(e);
  return t ? /* @__PURE__ */ a(Jc, { variant: "brand", className: "normal-case tracking-normal", title: `Air conditioner brand: ${t}`, children: t }) : null;
};
function ed(e) {
  const { health: t, presence_state: r } = e;
  if (t === "key_problem")
    return { tone: "warn", pulse: "none", label: re[t].label };
  if (t === "securing")
    return { tone: "info", pulse: "fast", label: re[t].label };
  if (t === "offline" || r === "offline" || e.is_online === !1)
    return { tone: "muted", pulse: "none", label: "Offline" };
  if (t === "updating" || t === "verifying" || t === "maintenance")
    return { tone: "info", pulse: "fast", label: re[t].label };
  if (r === "unresponsive" || r === "reconnecting")
    return {
      tone: "warn",
      pulse: "fast",
      label: r === "reconnecting" ? "Reconnecting" : "Not responding"
    };
  const { tone: n, label: i } = re[t] ?? re.offline;
  return { tone: t === "update_available" ? "ok" : n, pulse: "slow", label: i };
}
const td = ({ node: e, className: t }) => {
  const { tone: r, pulse: n, label: i } = ed(e);
  return /* @__PURE__ */ a(Ye, { tone: r, pulse: n, label: i, className: _("h-2.5 w-2.5", t) });
}, ad = ({ nodeId: e }) => {
  const t = x((n) => {
    const i = n.fleetNodes.find((s) => s.node_id === e)?.advanced_telemetry;
    return Ut(i?.wifi_rssi ?? i?.initial_rssi);
  }), r = x(
    (n) => Ut(n.fleetNodes.find((i) => i.node_id === e)?.advanced_telemetry?.uptime_s)
  );
  return /* @__PURE__ */ a("div", { className: "flex items-center gap-4 text-sm text-ha-muted", children: [
    /* @__PURE__ */ a("span", { className: "inline-flex items-center gap-1.5", title: "Time since the adapter last restarted", children: [
      /* @__PURE__ */ a(Yr, { className: "h-4 w-4", "aria-hidden": !0 }),
      /* @__PURE__ */ a("span", { className: "text-ha-text", children: Ii(r) ?? "—" })
    ] }),
    /* @__PURE__ */ a(mn, { rssi: t, showDbm: !0 })
  ] });
}, Sn = ({ className: e, title: t, ...r }) => /* @__PURE__ */ a(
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
), rd = ({ node: e, className: t }) => {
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
        /* @__PURE__ */ a(Sn, { className: "h-4" }),
        /* @__PURE__ */ a(
          td,
          {
            node: e,
            className: "absolute -bottom-1 -right-1 ring-2 ring-ha-card box-content"
          }
        )
      ]
    }
  );
}, nd = ["preflight", "downloading", "verifying", "flashing"], id = ({ nodeId: e, detailMode: t }) => {
  const r = Ce(e), n = x((d) => d.expandedNodes.has(e)), i = x((d) => d.toggleExpanded), s = x((d) => d.openDetail), o = x((d) => d.showDetailTab);
  if (!r) return null;
  const l = t === "inline" && n, c = () => t === "inline" ? i(e) : s(e), u = () => t === "inline" ? o(e, "terminal") : s(e, "terminal");
  return /* @__PURE__ */ a(
    "article",
    {
      className: _(
        "flex flex-col rounded-[var(--radius)] border border-ha-border bg-ha-card text-ha-text",
        "shadow-[var(--ha-shadow)]"
      ),
      "data-device-offline": r.is_online === !1,
      children: [
        /* @__PURE__ */ a(sd, { node: r, onDetails: c, expanded: l }),
        l && /* @__PURE__ */ a("div", { className: "border-t border-ha-divider px-4 py-4", children: /* @__PURE__ */ a(An, { node: r }) }),
        /* @__PURE__ */ a(
          od,
          {
            node: r,
            onDetails: c,
            onTerminal: u,
            expanded: l,
            detailMode: t
          }
        )
      ]
    }
  );
}, sd = ({
  node: e,
  onDetails: t,
  expanded: r
}) => {
  const n = yt(e.brand), i = la(n, e.brand), s = e.is_online !== !1 && e.health !== "offline";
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
            /* @__PURE__ */ a(rd, { node: e }),
            /* @__PURE__ */ a("div", { className: "min-w-0", children: [
              /* @__PURE__ */ a("h3", { className: "text-base font-medium truncate", children: e.name }),
              /* @__PURE__ */ a("div", { className: "flex items-center gap-2 min-w-0", children: [
                /* @__PURE__ */ a(Ln, { node: e }),
                e.area && /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted truncate", children: e.area })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ a("div", { className: "flex items-center gap-2 shrink-0", children: [
            /* @__PURE__ */ a(Sl, { node: e }),
            /* @__PURE__ */ a(Ll, { node: e }),
            e.health !== "ok" && /* @__PURE__ */ a(jr, { health: e.health, label: Ur(e), dot: !1 })
          ] })
        ] }),
        /* @__PURE__ */ a("dl", { className: "text-sm space-y-1", children: [
          /* @__PURE__ */ a("div", { className: "flex gap-2 min-w-0", children: [
            /* @__PURE__ */ a("dt", { className: "text-ha-muted w-20 shrink-0", children: "AC" }),
            /* @__PURE__ */ a("dd", { className: "truncate", children: /* @__PURE__ */ a(ve, { value: i }) })
          ] }),
          /* @__PURE__ */ a("div", { className: "flex gap-2 min-w-0", children: [
            /* @__PURE__ */ a("dt", { className: "text-ha-muted w-20 shrink-0", children: "Firmware" }),
            /* @__PURE__ */ a("dd", { className: "truncate", children: [
              /* @__PURE__ */ a(ve, { value: e.installed_version }),
              e.installed_version && ut(e) && /* @__PURE__ */ a("span", { className: "text-ha-muted", children: [
                " · ",
                ut(e)
              ] })
            ] })
          ] })
        ] }),
        e.health === "key_problem" && e.health_reasons[0] && /* @__PURE__ */ a("p", { className: "text-sm text-warn truncate", children: ft[e.health_reasons[0].code]?.title }),
        e.health === "securing" && /* @__PURE__ */ a("p", { className: "text-sm text-info", children: oa }),
        (e.health === "not_configured" || e.setup.needs_onboarding) && /* @__PURE__ */ a("p", { className: "text-sm text-warn truncate", children: "Choose which AC this adapter is connected to" }),
        s && /* @__PURE__ */ a(ad, { nodeId: e.node_id })
      ]
    }
  );
}, od = ({ node: e, onDetails: t, onTerminal: r, expanded: n, detailMode: i }) => {
  const s = x((b) => b.hass), o = x((b) => !!b.submitting[e.node_id]), l = x((b) => b.errors[e.node_id]), c = x((b) => b.updateNode), u = x((b) => b.cancelFlash), d = x((b) => b.dismissRollbackAlert), m = x((b) => b.setActiveModal), p = fn(e), f = /* @__PURE__ */ a(
    k,
    {
      variant: "ghost",
      size: "sm",
      onClick: t,
      className: "allow-offline text-ha-primary gap-1",
      "aria-expanded": i === "inline" ? n : void 0,
      children: [
        n ? "Hide details" : "Details",
        /* @__PURE__ */ a(i === "inline" ? $e : So, { className: _("h-4 w-4 transition-transform", n && "rotate-180") })
      ]
    }
  );
  let g;
  if (e.ota_in_progress)
    g = /* @__PURE__ */ a("div", { className: "flex items-center gap-3 w-full min-w-0", children: [
      /* @__PURE__ */ a(vt, { state: e.ota_state, progress: e.ota_progress, probationS: e.trial_remaining_s, extended: e.trial_extended, compact: !0 }),
      e.ota_state && nd.includes(e.ota_state) && /* @__PURE__ */ a(k, { variant: "ghost", size: "sm", onClick: () => u(e.entry_id), children: "Cancel" })
    ] });
  else if (e.action_in_progress)
    g = /* @__PURE__ */ a("span", { className: "flex items-center gap-2 text-sm text-ha-muted", children: [
      /* @__PURE__ */ a(Z, { className: "h-4 w-4 animate-spin text-info" }),
      " Restarting…"
    ] });
  else if (e.health === "securing")
    g = /* @__PURE__ */ a("span", { className: "flex items-center gap-2 text-sm text-ha-muted", children: [
      /* @__PURE__ */ a(Z, { className: "h-4 w-4 animate-spin text-info" }),
      " Reconnecting…"
    ] });
  else if (e.health === "key_problem")
    g = /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ a(gn, {}),
      f
    ] });
  else if (e.health === "offline") {
    const b = Be(e.last_seen, s, {
      withRelative: !0,
      fallback: e.last_seen_formatted ?? null
    });
    g = /* @__PURE__ */ a("span", { className: "flex items-center gap-2 text-sm text-ha-muted min-w-0", children: [
      /* @__PURE__ */ a(tn, { className: "h-4 w-4 shrink-0" }),
      /* @__PURE__ */ a("span", { className: "truncate", children: b ? `Last seen ${b}` : "Offline" })
    ] });
  } else e.setup.needs_onboarding ? g = /* @__PURE__ */ a(k, { onClick: () => m("setup", e), children: "Set up" }) : e.health === "not_configured" ? g = /* @__PURE__ */ a(k, { onClick: () => m("change_ac", e), children: "Set up" }) : e.health === "rolled_back" ? g = /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ a(k, { variant: "outline", onClick: () => d(e.node_id), children: "Got it" }),
    f
  ] }) : e.update?.available && e.update.to_version ? g = /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ a(k, { onClick: () => c(e), isLoading: o, loadingText: "Starting…", children: [
      "Update to ",
      e.update.to_version
    ] }),
    f
  ] }) : e.health === "no_ac_response" || e.health === "fault" || e.health === "safe_recovery" ? g = /* @__PURE__ */ a(k, { variant: "outline", onClick: t, className: "allow-offline", children: "Troubleshoot" }) : g = f;
  return /* @__PURE__ */ a("footer", { className: "mt-auto border-t border-ha-divider px-4 py-2.5 space-y-1", children: [
    /* @__PURE__ */ a("div", { className: "flex items-center justify-between gap-2 min-h-[40px]", children: [
      /* @__PURE__ */ a("div", { className: "min-w-0 flex-1 flex items-center", children: g }),
      /* @__PURE__ */ a("div", { className: "flex items-center gap-1 shrink-0", children: [
        e.device_id && /* @__PURE__ */ a(
          "a",
          {
            href: is(e.device_id),
            target: "_top",
            title: "Open the device in Home Assistant",
            "aria-label": `Open ${e.name} in Home Assistant`,
            className: "allow-offline h-10 w-10 rounded-full inline-flex items-center justify-center text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ha-primary",
            children: /* @__PURE__ */ a($o, { className: "h-5 w-5" })
          }
        ),
        /* @__PURE__ */ a(
          k,
          {
            variant: "ghost",
            size: "icon",
            title: "Live terminal",
            "aria-label": `Live terminal for ${e.name}`,
            disabled: e.is_online === !1,
            onClick: r,
            children: /* @__PURE__ */ a(ha, { className: "h-5 w-5" })
          }
        ),
        /* @__PURE__ */ a(Al, { items: p, label: `More actions for ${e.name}` })
      ] })
    ] }),
    l && /* @__PURE__ */ a("p", { className: "text-xs text-fault", children: l })
  ] });
}, ld = () => {
  const e = x((s) => s.detailNodeId), t = x((s) => s.openDetail), r = Ce(e ?? ""), n = Nn(), { reset: i } = n;
  return I(() => {
    i();
  }, [e, i]), Cn(e, n.setTab), !e || !r ? null : /* @__PURE__ */ a(
    ee,
    {
      open: !0,
      onOpenChange: (s) => !s && t(null),
      size: n.layout.dialogSize,
      resizable: { storageKey: "openhvac.detail-dialog.size" },
      icon: /* @__PURE__ */ a(Sn, { className: "h-[18px]" }),
      iconClassName: "text-ha-text",
      title: r.name,
      badge: /* @__PURE__ */ a(jr, { health: r.health, label: Ur(r) }),
      subtitle: /* @__PURE__ */ a("span", { className: "inline-flex items-center gap-2", children: [
        /* @__PURE__ */ a(Ln, { node: r }),
        r.area
      ] }),
      children: ({ fixed: s }) => /* @__PURE__ */ a("div", { className: s ? "py-2 flex-1 min-h-0 flex flex-col" : "py-2", children: /* @__PURE__ */ a(An, { node: r, tabs: n, fixed: s }) })
    }
  );
};
function Hn(e, t) {
  const r = t.track ?? "stable", n = e.targets?.[r];
  if (n) return { brand: e, channel: r, release: n, needsEarlyAccess: !1 };
  const i = e.targets?.prerelease;
  return i ? { brand: e, channel: "prerelease", release: i, needsEarlyAccess: !0 } : null;
}
function Tn(e, t, r) {
  const n = J(!1), i = J(void 0);
  return I(() => {
    if (!t || !e) return;
    if (e.ota_in_progress) {
      n.current = !0;
      return;
    }
    const s = e.ota_state === "completed" || e.ota_state === "failed";
    (n.current || s && e.ota_state !== i.current) && r();
  }, [t, e?.ota_in_progress, e?.ota_state, e]), X(() => {
    n.current = !1, i.current = e?.ota_state;
  }, [e?.ota_state]);
}
const Mn = ({
  node: e,
  plan: t,
  currentBrand: r,
  installs: n = !0,
  acceptEarly: i,
  onAcceptEarly: s
}) => /* @__PURE__ */ a("div", { className: "space-y-4", children: [
  /* @__PURE__ */ a("div", { className: "flex gap-3 rounded-lg bg-ha-card-subtle/60 p-3", children: [
    /* @__PURE__ */ a(je, { className: "h-6 w-6 shrink-0 text-ha-primary" }),
    /* @__PURE__ */ a("p", { className: "text-sm", children: [
      "Plug the adapter into the ",
      /* @__PURE__ */ a("strong", { children: t.brand.protocol_port }),
      " port on your",
      " ",
      /* @__PURE__ */ a("strong", { children: t.brand.brand_name }),
      " indoor unit",
      n ? ", then install" : "",
      "."
    ] })
  ] }),
  n && /* @__PURE__ */ a("dl", { className: "text-sm space-y-1", children: [
    /* @__PURE__ */ a("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ a("dt", { className: "text-ha-muted w-24", children: "Firmware" }),
      /* @__PURE__ */ a("dd", { children: [
        t.release.version,
        " · ",
        We[t.channel]
      ] })
    ] }),
    /* @__PURE__ */ a("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ a("dt", { className: "text-ha-muted w-24", children: "Takes" }),
      /* @__PURE__ */ a("dd", { children: "About 2 minutes. Keep the indoor unit powered." })
    ] })
  ] }),
  n && ps(
    { key: e.brand, name: r?.brand_name ?? null },
    t.brand,
    e.recipe?.active?.source === "nvs"
  ).map((o) => /* @__PURE__ */ a("p", { className: "flex gap-2 text-sm text-ha-muted", children: [
    /* @__PURE__ */ a(ie, { className: "h-4 w-4 shrink-0 mt-0.5 text-info" }),
    o
  ] }, o)),
  n && t.needsEarlyAccess && /* @__PURE__ */ a("label", { className: "flex gap-3 items-start rounded-lg border border-ha-border p-3 cursor-pointer", children: [
    /* @__PURE__ */ a(
      "input",
      {
        type: "checkbox",
        className: "mt-1 accent-[var(--ha-primary)]",
        checked: i,
        onChange: (o) => s(o.currentTarget.checked)
      }
    ),
    /* @__PURE__ */ a("span", { className: "text-sm", children: [
      /* @__PURE__ */ a("span", { className: "font-medium", children: "Use Early access for this adapter" }),
      /* @__PURE__ */ a("span", { className: "block text-ha-muted", children: [
        t.brand.brand_name,
        " has no stable release yet. Early access firmware is tested, but may have rough edges. You can switch back to Stable later."
      ] })
    ] })
  ] })
] }), Vn = ({ node: e, brands: t, allowCurrent: r = !1, onPick: n }) => /* @__PURE__ */ a("div", { className: "space-y-3", children: [
  /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: "Choose the brand of the indoor unit this adapter is plugged into. The adapter will install the matching firmware over your network." }),
  t.length === 0 ? /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted py-6 text-center", children: "The firmware list hasn't loaded yet. Check your internet connection and try again." }) : /* @__PURE__ */ a("ul", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2", children: t.map((i) => {
    const s = Hn(i, e), o = i.key === e.brand;
    return /* @__PURE__ */ a("li", { children: /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        disabled: !s || o && !r,
        onClick: () => s && n(s),
        className: _(
          "w-full text-left rounded-lg border px-3 py-3 transition-colors",
          "border-ha-border hover:border-ha-primary hover:bg-ha-card-subtle/50",
          "disabled:hover:border-ha-border disabled:hover:bg-transparent disabled:cursor-default",
          o && "border-ha-primary"
        ),
        children: [
          /* @__PURE__ */ a("span", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ a("span", { className: "text-sm font-medium", children: i.brand_name }),
            o && /* @__PURE__ */ a("span", { className: "text-xs text-ha-primary", children: "Current" })
          ] }),
          /* @__PURE__ */ a("span", { className: "block text-sm text-ha-muted", children: [
            "Uses the ",
            i.protocol_port,
            " port"
          ] }),
          s?.needsEarlyAccess && !o && /* @__PURE__ */ a("span", { className: "block text-xs text-info mt-1", children: "Early access only" })
        ]
      }
    ) }, i.key);
  }) })
] }), cd = ({ nodeId: e, onClose: t }) => {
  const r = Ce(e), n = x((S) => S.catalog), i = x((S) => S.flashNode), s = x((S) => S.setNodeChannel), o = x((S) => S.setActiveModal), l = x((S) => S.errors[e]), [c, u] = N("pick"), [d, m] = N(null), [p, h] = N(!1), [f, g] = N({
    brand: null,
    plan: null
  }), b = Tn(r, c === "installing", () => u("result"));
  if (!r) return null;
  const v = n?.brands ?? [], y = !r.brand, w = async (S) => {
    g({
      brand: r.brand,
      plan: r.brand ? C(r.brand) : null
    }), b(), u("installing"), S.needsEarlyAccess && await s(r, "prerelease"), await i(r, S.brand.key, S.release.version) || u("result");
  }, C = (S) => {
    const R = v.find((z) => z.key === S);
    return R ? Hn(R, r) : null;
  }, M = v.find((S) => S.key === r.brand), L = r.previous_firmware, V = r.ota_state === "failed" || !!l && c === "result", D = r.ac_response === "ok";
  let P, A;
  if (c === "pick")
    P = /* @__PURE__ */ a(
      Vn,
      {
        node: r,
        brands: v,
        onPick: (S) => {
          m(S), h(!1), u("confirm");
        }
      }
    ), A = /* @__PURE__ */ a(k, { variant: "ghost", onClick: t, children: "Cancel" });
  else if (c === "confirm" && d) {
    const S = d.needsEarlyAccess && !p;
    P = /* @__PURE__ */ a(
      Mn,
      {
        node: r,
        plan: d,
        currentBrand: M,
        acceptEarly: p,
        onAcceptEarly: h
      }
    ), A = /* @__PURE__ */ a($, { children: [
      /* @__PURE__ */ a(k, { variant: "ghost", onClick: () => u("pick"), children: "Back" }),
      /* @__PURE__ */ a(k, { disabled: S, onClick: () => w(d), children: [
        "Install ",
        d.brand.brand_name,
        " firmware"
      ] })
    ] });
  } else if (c === "installing")
    P = /* @__PURE__ */ a("div", { className: "space-y-4", children: [
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
        "Installing ",
        d?.brand.brand_name,
        " firmware. Keep the indoor unit powered. You can close this window; progress also shows on the adapter's card."
      ] }),
      /* @__PURE__ */ a(vt, { state: r.ota_state, progress: r.ota_progress, probationS: r.trial_remaining_s, extended: r.trial_extended })
    ] }), A = /* @__PURE__ */ a(k, { variant: "ghost", onClick: t, children: "Close" });
  else {
    const S = f.plan;
    V ? (P = /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(te, { className: "h-6 w-6 shrink-0 text-fault" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "The installation didn't finish" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
          l || (r.failures.ota ? Oe(r.failures.ota).hint : "The adapter kept its previous firmware."),
          " ",
          "Your adapter is still usable."
        ] })
      ] })
    ] }), A = /* @__PURE__ */ a($, { children: [
      /* @__PURE__ */ a(k, { variant: "ghost", onClick: t, children: "Close" }),
      d && /* @__PURE__ */ a(k, { onClick: () => w(d), children: "Try again" })
    ] })) : D ? (P = /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(he, { className: "h-6 w-6 shrink-0 text-ok" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "Talking to your AC" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
          d?.brand.brand_name,
          " firmware ",
          d?.release.version,
          " is installed and your indoor unit is answering."
        ] })
      ] })
    ] }), A = /* @__PURE__ */ a(k, { onClick: t, children: "Done" })) : (P = /* @__PURE__ */ a("div", { className: "space-y-3", children: /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(ie, { className: "h-6 w-6 shrink-0 text-warn" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "Installed, but your AC isn't answering yet" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
          "The firmware installed correctly. Check that the adapter is plugged into the",
          " ",
          d?.brand.protocol_port,
          " port and the indoor unit is powered. If your AC is a different brand, pick another one."
        ] })
      ] })
    ] }) }), A = /* @__PURE__ */ a($, { children: [
      S && f.brand !== d?.brand.key && // The old firmware is still in the other slot: switching back needs no download.
      /* @__PURE__ */ a(
        k,
        {
          variant: "ghost",
          onClick: () => L?.can_revert && L.brand === f.brand ? o("rollback", r) : w(S),
          children: [
            "Switch back to ",
            S.brand.brand_name
          ]
        }
      ),
      /* @__PURE__ */ a(k, { variant: "outline", onClick: () => u("pick"), children: "Try another brand" }),
      /* @__PURE__ */ a(k, { onClick: t, children: "Done" })
    ] }));
  }
  return /* @__PURE__ */ a(
    ee,
    {
      open: !0,
      onOpenChange: (S) => !S && t(),
      size: "md",
      icon: c === "result" && D && !V ? /* @__PURE__ */ a(se, { className: "h-5 w-5" }) : /* @__PURE__ */ a(je, { className: "h-5 w-5" }),
      title: y ? `Set up ${r.name}` : `Change AC for ${r.name}`,
      subtitle: c === "pick" ? "Which AC is this adapter connected to?" : void 0,
      footer: /* @__PURE__ */ a("div", { className: "flex flex-wrap justify-end gap-2 w-full", children: A }),
      children: /* @__PURE__ */ a("div", { className: "py-2", children: P })
    }
  );
};
var dd = { "": ["<em>", "</em>"], _: ["<strong>", "</strong>"], "*": ["<strong>", "</strong>"], "~": ["<s>", "</s>"], "\n": ["<br />"], " ": ["<br />"], "-": ["<hr />"] };
function tr(e) {
  return e.replace(RegExp("^" + (e.match(/^(\t| )+/) || "")[0], "gm"), "");
}
function Ee(e) {
  return (e + "").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function Gt(e, t) {
  var r, n, i, s, o, l = /((?:^|\n+)(?:\n---+|\* \*(?: \*)+)\n)|(?:^``` *(\w*)\n([\s\S]*?)\n```$)|((?:(?:^|\n+)(?:\t|  {2,}).+)+\n*)|((?:(?:^|\n)([>*+-]|\d+\.)\s+.*)+)|(?:!\[([^\]]*?)\]\(([^)]+?)\))|(\[)|(\](?:\(([^)]+?)\))?)|(?:(?:^|\n+)([^\s].*)\n(-{3,}|={3,})(?:\n+|$))|(?:(?:^|\n+)(#{1,6})\s*(.+)(?:\n+|$))|(?:`([^`].*?)`)|(  \n\n*|\n{2,}|__|\*\*|[_*]|~~)/gm, c = [], u = "", d = t || {}, m = 0;
  function p(f) {
    var g = dd[f[1] || ""], b = c[c.length - 1] == f;
    return g ? g[1] ? (b ? c.pop() : c.push(f), g[0 | b]) : g[0] : f;
  }
  function h() {
    for (var f = ""; c.length; ) f += p(c[c.length - 1]);
    return f;
  }
  for (e = e.replace(/^\[(.+?)\]:\s*(.+)$/gm, function(f, g, b) {
    return d[g.toLowerCase()] = b, "";
  }).replace(/^\n+|\n+$/g, ""); i = l.exec(e); ) n = e.substring(m, i.index), m = l.lastIndex, r = i[0], n.match(/[^\\](\\\\)*\\$/) || ((o = i[3] || i[4]) ? r = '<pre class="code ' + (i[4] ? "poetry" : i[2].toLowerCase()) + '"><code' + (i[2] ? ' class="language-' + i[2].toLowerCase() + '"' : "") + ">" + tr(Ee(o).replace(/^\n+|\n+$/g, "")) + "</code></pre>" : (o = i[6]) ? (o.match(/\./) && (i[5] = i[5].replace(/^\d+/gm, "")), s = Gt(tr(i[5].replace(/^\s*[>*+.-]/gm, ""))), o == ">" ? o = "blockquote" : (o = o.match(/\./) ? "ol" : "ul", s = s.replace(/^(.*)(\n|$)/gm, "<li>$1</li>")), r = "<" + o + ">" + s + "</" + o + ">") : i[8] ? r = '<img src="' + Ee(i[8]) + '" alt="' + Ee(i[7]) + '">' : i[10] ? (u = u.replace("<a>", '<a href="' + Ee(i[11] || d[n.toLowerCase()]) + '">'), r = h() + "</a>") : i[9] ? r = "<a>" : i[12] || i[14] ? r = "<" + (o = "h" + (i[14] ? i[14].length : i[13] > "=" ? 1 : 2)) + ">" + Gt(i[12] || i[15], d) + "</" + o + ">" : i[16] ? r = "<code>" + Ee(i[16]) + "</code>" : (i[17] || i[1]) && (r = p(i[17] || "--"))), u += n, u += r;
  return (u + e.substring(m) + h()).replace(/^\n+|\n+$/g, "");
}
const ud = ({ node: e, targetVersion: t, onClose: r }) => {
  const n = x((m) => m.getReleaseNotes), [i, s] = N(!0), [o, l] = N(null), c = t || e.update?.to_version || e.installed_version || "", u = e.brand || "";
  I(() => {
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
  const d = Q(() => o ? Gt(o) : "", [o]);
  return /* @__PURE__ */ a(
    ee,
    {
      open: !0,
      onOpenChange: r,
      size: "lg",
      icon: /* @__PURE__ */ a(Me, { className: "h-5 w-5 text-info" }),
      title: "What's new",
      badge: c ? /* @__PURE__ */ a("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-info/15 text-info border border-info/30 font-medium", children: c }) : void 0,
      subtitle: "Release notes for this firmware version.",
      footer: /* @__PURE__ */ a(
        k,
        {
          variant: "outline",
          size: "sm",
          onClick: r,
          className: "text-xs border-ha-border bg-ha-card text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle",
          children: "Close"
        }
      ),
      children: /* @__PURE__ */ a("div", { className: "prose-ha p-3 sm:p-4 rounded-lg bg-ha-bg border border-ha-border select-text shadow-inner", children: i ? /* @__PURE__ */ a("div", { className: "flex items-center justify-center p-8 gap-2 text-ha-muted", children: [
        /* @__PURE__ */ a(Z, { className: "h-4 w-4 animate-spin text-info" }),
        /* @__PURE__ */ a("span", { children: "Loading release notes..." })
      ] }) : o ? /* @__PURE__ */ a("div", { dangerouslySetInnerHTML: { __html: d } }) : /* @__PURE__ */ a("span", { className: "text-ha-muted italic", children: "No release notes available for this version." }) })
    }
  );
}, hd = [1200, 2400, 4800, 9600, 19200, 38400, 57600, 115200], $t = ({ label: e, value: t, disabled: r, options: n, onChange: i }) => /* @__PURE__ */ a("label", { className: "flex items-center justify-between gap-3 text-sm py-1.5", children: [
  /* @__PURE__ */ a("span", { className: _(r && "text-ha-muted"), children: e }),
  /* @__PURE__ */ a(
    "select",
    {
      value: t,
      disabled: r,
      onChange: (s) => i(s.currentTarget.value),
      className: "rounded-md border border-ha-border bg-ha-bg text-ha-text px-2 py-1 text-sm disabled:opacity-60",
      children: n.map(([s, o]) => /* @__PURE__ */ a("option", { value: s, children: o }, s))
    }
  )
] }), md = ({ node: e, value: t, onChange: r }) => {
  const [n, i] = N(
    t.baud !== void 0 || t.parity !== void 0 || t.stop_bits !== void 0
  ), s = !!e.recipe?.format_supported, o = (l) => {
    const c = { ...t, ...l };
    Object.keys(c).forEach((u) => c[u] === void 0 && delete c[u]), r(c);
  };
  return /* @__PURE__ */ a("div", { className: "space-y-3", children: [
    /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: `Only change these if your installer or the AC's documentation says so. Under Advanced, anything left on "Brand default" keeps the brand's own setting.` }),
    /* @__PURE__ */ a("div", { className: "divide-y divide-ha-divider", children: [
      ["inv_rx", "Invert RX line", "Data coming from the AC"],
      ["inv_tx", "Invert TX line", "Data going to the AC"]
    ].map(([l, c, u]) => /* @__PURE__ */ a("label", { className: "flex items-center justify-between gap-3 py-2 cursor-pointer", children: [
      /* @__PURE__ */ a("span", { children: [
        /* @__PURE__ */ a("span", { className: "block text-sm", children: c }),
        /* @__PURE__ */ a("span", { className: "block text-xs text-ha-muted", children: u })
      ] }),
      /* @__PURE__ */ a(qe, { checked: !!t[l], onCheckedChange: (d) => o({ [l]: d }), "aria-label": c })
    ] }, l)) }),
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        onClick: () => i((l) => !l),
        "aria-expanded": n,
        className: "flex items-center gap-1 text-sm font-medium text-ha-primary",
        children: [
          /* @__PURE__ */ a($e, { className: _("h-4 w-4 transition-transform", n && "rotate-180") }),
          "Advanced"
        ]
      }
    ),
    n && /* @__PURE__ */ a("div", { className: "rounded-lg border border-ha-border p-3 space-y-1", children: [
      !s && /* @__PURE__ */ a("p", { className: "flex gap-2 text-xs text-ha-muted pb-1", children: [
        /* @__PURE__ */ a(ie, { className: "h-4 w-4 shrink-0 text-info" }),
        "This firmware can't change the baud rate or data format yet."
      ] }),
      /* @__PURE__ */ a(
        $t,
        {
          label: "Baud rate",
          disabled: !s,
          value: t.baud ? String(t.baud) : "",
          options: [["", "Brand default"], ...hd.map((l) => [String(l), `${l}`])],
          onChange: (l) => o({ baud: l ? Number(l) : void 0 })
        }
      ),
      /* @__PURE__ */ a(
        $t,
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
      /* @__PURE__ */ a(
        $t,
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
}, Rt = ({ title: e, detail: t, badge: r, current: n, disabledReason: i, onClick: s }) => /* @__PURE__ */ a(
  "button",
  {
    type: "button",
    disabled: !!i,
    onClick: s,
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
      i && /* @__PURE__ */ a("span", { className: "block text-xs text-warn mt-1", children: i })
    ]
  }
), pd = ({ state: e }) => {
  const t = Oa.findIndex((r) => r.states.includes(e));
  return /* @__PURE__ */ a("ol", { className: "space-y-2.5", children: Oa.map((r, n) => {
    const i = t > n || e === "completed", s = n === t;
    return /* @__PURE__ */ a("li", { className: "flex items-center gap-3 text-sm", children: [
      /* @__PURE__ */ a(
        "span",
        {
          className: _(
            "h-6 w-6 rounded-full flex items-center justify-center shrink-0 border",
            i && "bg-ok text-primary-foreground border-ok",
            s && "border-info text-info",
            !i && !s && "border-ha-border text-ha-muted"
          ),
          children: i ? /* @__PURE__ */ a(se, { className: "h-4 w-4" }) : s ? /* @__PURE__ */ a(Z, { className: "h-4 w-4 animate-spin" }) : n + 1
        }
      ),
      /* @__PURE__ */ a("span", { className: _(!i && !s && "text-ha-muted"), children: r.label })
    ] }, r.key);
  }) });
}, ar = ["applying", "awaiting_ac"], fd = ({ nodeId: e, onClose: t }) => {
  const r = Ce(e), n = yt(r?.brand ?? null), i = x((H) => H.applyRecipe), s = x((H) => H.revertRecipe), o = x((H) => H.useDefaultRecipe), l = x((H) => H.setActiveModal), c = r?.recipe ?? null, u = c ? ar.includes(c.state) : !1, [d, m] = N(u ? "applying" : "pick"), [p, h] = N(() => {
    const H = c?.active;
    return H ? { inv_rx: !!H.uart.inv_rx, inv_tx: !!H.uart.inv_tx } : { inv_rx: !1, inv_tx: !1 };
  }), [f, g] = N(null), [b, v] = N(null), y = J(u), w = J(c?.state);
  if (I(() => {
    if (d !== "applying" || !c) return;
    if (ar.includes(c.state)) {
      y.current = !0;
      return;
    }
    (c.state === "completed" || c.state === "failed") && (y.current || c.state !== w.current) && m("result");
  }, [d, c?.state, c]), !r || !c) return null;
  const C = async (H, U) => {
    g(H), v(null), y.current = !1, w.current = c.state, m("applying");
    const Y = U ? await U() : H.kind === "recipe" ? await i(r, { recipeId: H.recipe.id }) : H.kind === "custom" ? await i(r, { custom: H.uart }) : H.kind === "default" ? await o(r) : await s(r);
    Y && (v(Y), m("result"));
  }, M = r.is_online !== !1, L = Ue(r), V = c.active, D = V ? V.source === "compiled" ? null : V.id : void 0, P = new Set(c.suggested), A = [...c.recipes].sort((H, U) => Number(P.has(U.id)) - Number(P.has(H.id))), S = n?.uart ?? null;
  let R, z;
  if (!c.supported)
    R = /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(ie, { className: "h-6 w-6 shrink-0 text-info" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "This firmware can't change connection settings" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: "Update the adapter to the latest firmware, then come back here to pick the settings for your indoor unit." })
      ] })
    ] }), z = /* @__PURE__ */ a(k, { onClick: t, children: "Close" });
  else if (d === "pick")
    R = /* @__PURE__ */ a("div", { className: "space-y-3", children: [
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
        "Most indoor units work with the standard settings. Some models need different ones; pick yours if it's listed.",
        !r.indoor_model && c.recipes.length > 0 && /* @__PURE__ */ a($, { children: [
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
          Rt,
          {
            title: "Standard",
            detail: S ? `${n?.brand_name ?? "Brand"} default · ${Da(S)}` : "The brand's own settings",
            current: D === null,
            onClick: () => C({ kind: "default" })
          }
        ) }),
        A.map((H) => /* @__PURE__ */ a("li", { children: /* @__PURE__ */ a(
          Rt,
          {
            title: H.name,
            detail: [Da(H.uart), H.models.length > 1 ? `Models: ${H.models.join(", ")}` : null, H.notes || null].filter(Boolean).join(" · "),
            current: D === H.id,
            badge: P.has(H.id) ? /* @__PURE__ */ a("span", { className: "text-xs text-ok shrink-0", children: "Matches your unit" }) : H.verified ? /* @__PURE__ */ a("span", { className: "text-xs text-ha-muted shrink-0", children: "Verified" }) : void 0,
            disabledReason: H.blocked ? cs[H.blocked] : null,
            onClick: () => C({ kind: "recipe", recipe: H })
          }
        ) }, H.id)),
        /* @__PURE__ */ a("li", { children: /* @__PURE__ */ a(
          Rt,
          {
            title: "Custom…",
            detail: "Set the line inversion yourself",
            current: D === "custom",
            onClick: () => m("custom")
          }
        ) })
      ] })
    ] }), z = /* @__PURE__ */ a(k, { variant: "ghost", onClick: t, children: "Cancel" });
  else if (d === "custom")
    R = /* @__PURE__ */ a(md, { node: r, value: p, onChange: h }), z = /* @__PURE__ */ a($, { children: [
      /* @__PURE__ */ a(k, { variant: "ghost", onClick: () => m("pick"), children: "Back" }),
      /* @__PURE__ */ a(k, { onClick: () => C({ kind: "custom", uart: p }), children: "Apply" })
    ] });
  else if (d === "applying")
    R = /* @__PURE__ */ a("div", { className: "space-y-4", children: [
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: "Applying the new settings. This takes about 30 seconds; the AC keeps running as it was." }),
      /* @__PURE__ */ a(pd, { state: c.state })
    ] }), z = /* @__PURE__ */ a(k, { variant: "ghost", onClick: t, children: "Close" });
  else {
    const H = !!b || c.state === "failed", U = f?.kind === "recipe" ? `Settings for ${f.recipe.name}` : f?.kind === "custom" ? "Your custom settings" : f?.kind === "revert" ? "Your previous settings" : "Standard settings";
    H ? (R = /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(te, { className: "h-6 w-6 shrink-0 text-fault" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "The settings weren't applied" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: b || (r.failures.recipe ? Oe(r.failures.recipe).hint : "The adapter kept its previous settings.") })
      ] })
    ] }), z = /* @__PURE__ */ a($, { children: [
      /* @__PURE__ */ a(k, { variant: "ghost", onClick: t, children: "Close" }),
      /* @__PURE__ */ a(k, { variant: "outline", onClick: () => m("pick"), children: "Choose again" })
    ] })) : c.ac_response === "ok" ? (R = /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(he, { className: "h-6 w-6 shrink-0 text-ok" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "Talking to your AC" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
          U,
          " are active and your indoor unit is answering."
        ] }),
        c.persisted === !1 && /* @__PURE__ */ a("p", { className: "text-sm text-warn", children: "The adapter could not save them, so they are lost when it restarts. Apply them again after a restart." })
      ] })
    ] }), z = /* @__PURE__ */ a(k, { onClick: t, children: "Done" })) : (R = /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(ie, { className: "h-6 w-6 shrink-0 text-warn" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "Didn't work: your AC isn't answering" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
          U,
          " are active, but the indoor unit stopped responding. Go back to the previous settings, or try another option."
        ] })
      ] })
    ] }), z = /* @__PURE__ */ a($, { children: [
      /* @__PURE__ */ a(k, { variant: "ghost", onClick: t, children: "Keep anyway" }),
      /* @__PURE__ */ a(k, { variant: "outline", onClick: () => m("pick"), children: "Try another" }),
      c.can_revert && /* @__PURE__ */ a(k, { onClick: () => C({ kind: "revert" }, () => s(r)), children: "Go back" })
    ] }));
  }
  const B = !M || L;
  return /* @__PURE__ */ a(
    ee,
    {
      open: !0,
      onOpenChange: (H) => !H && t(),
      size: "md",
      icon: /* @__PURE__ */ a(Lo, { className: "h-5 w-5" }),
      title: `Connection settings for ${r.name}`,
      subtitle: d === "pick" && V ? `Now using: ${gt(c)}${Te(V.uart) ? ` · ${Te(V.uart)}` : ""}${dt(V.uart) ? ` · ${dt(V.uart)}` : ""}` : void 0,
      footer: /* @__PURE__ */ a("div", { className: "flex flex-wrap justify-end gap-2 w-full", children: z }),
      children: /* @__PURE__ */ a("div", { className: "py-2", children: B && (d === "pick" || d === "custom") ? /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: M ? "Wait for the current task on this adapter to finish." : "The adapter is offline." }) : R })
    }
  );
}, rr = (e) => e && e.replace(/^v/, ""), gd = ({ nodeId: e, onClose: t }) => {
  const r = Ce(e), n = x((p) => p.hass), i = x((p) => p.flashNode), s = x((p) => p.setActiveModal), o = yt(r?.brand), [l, c] = N(null);
  if (!r) return null;
  const u = rr(r.installed_version), d = r.is_online !== !1, m = Ue(r);
  return /* @__PURE__ */ a(
    ee,
    {
      open: !0,
      onOpenChange: (p) => !p && t(),
      size: "md",
      icon: /* @__PURE__ */ a(Kr, { className: "h-5 w-5" }),
      title: "Version history",
      subtitle: o ? `${o.brand_name} firmware for ${r.name}` : r.name,
      footer: /* @__PURE__ */ a(k, { variant: "ghost", onClick: t, children: "Close" }),
      children: !o || o.history.length === 0 ? /* @__PURE__ */ a("p", { className: "py-6 text-center text-sm text-ha-muted", children: "No versions published for this AC brand." }) : /* @__PURE__ */ a("ul", { className: "divide-y divide-ha-divider", children: o.history.map((p) => {
        const h = rr(p.version) === u, f = Be(p.published_at, n, { withDatePrefix: !0 });
        return /* @__PURE__ */ a("li", { className: "py-3 flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ a("div", { className: "min-w-0", children: [
            /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: [
              p.version,
              /* @__PURE__ */ a("span", { className: "text-ha-muted font-normal", children: [
                " ",
                "· ",
                We[p.channel] ?? p.channel
              ] })
            ] }),
            f && /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted", children: f })
          ] }),
          /* @__PURE__ */ a("div", { className: "flex items-center gap-2 shrink-0", children: [
            /* @__PURE__ */ a(
              k,
              {
                variant: "ghost",
                size: "sm",
                className: "text-ha-primary",
                onClick: () => s("changelog", r, p.version),
                children: "Notes"
              }
            ),
            h ? /* @__PURE__ */ a("span", { className: "text-xs text-ha-muted px-2", children: "Installed" }) : l === p.version ? /* @__PURE__ */ a(
              k,
              {
                size: "sm",
                disabled: !d || m,
                onClick: async () => {
                  await i(r, o.key, p.version), t();
                },
                children: "Confirm install"
              }
            ) : /* @__PURE__ */ a(
              k,
              {
                variant: "outline",
                size: "sm",
                disabled: !d || m,
                className: _(!d && "opacity-50"),
                onClick: () => c(p.version),
                children: "Install"
              }
            )
          ] })
        ] }, p.version);
      }) })
    }
  );
}, bd = ({ onClose: e }) => {
  const t = x((s) => s.fleetNodes), r = x((s) => s.catalog), n = x((s) => s.updateAll), i = Q(() => sa(t), [t]);
  return /* @__PURE__ */ a(
    ee,
    {
      open: !0,
      onOpenChange: (s) => !s && e(),
      size: "md",
      icon: /* @__PURE__ */ a(Ao, { className: "h-5 w-5" }),
      title: `Update ${i.length} ${i.length === 1 ? "adapter" : "adapters"}?`,
      subtitle: "Each adapter installs the latest firmware for its own AC brand. Keep the indoor units powered.",
      footer: /* @__PURE__ */ a("div", { className: "flex justify-end gap-2 w-full", children: [
        /* @__PURE__ */ a(k, { variant: "ghost", onClick: e, children: "Cancel" }),
        /* @__PURE__ */ a(
          k,
          {
            disabled: i.length === 0,
            onClick: () => {
              n(), e();
            },
            children: "Update"
          }
        )
      ] }),
      children: /* @__PURE__ */ a("ul", { className: "divide-y divide-ha-divider", children: i.map((s) => {
        const o = r?.brands.find((l) => l.key === s.brand);
        return /* @__PURE__ */ a("li", { className: "py-2.5 flex items-center justify-between gap-3 text-sm", children: [
          /* @__PURE__ */ a("div", { className: "min-w-0", children: [
            /* @__PURE__ */ a("p", { className: "font-medium truncate", children: s.name }),
            /* @__PURE__ */ a("p", { className: "text-ha-muted truncate", children: o?.brand_name ?? s.brand })
          ] }),
          /* @__PURE__ */ a("div", { className: "text-right shrink-0", children: [
            /* @__PURE__ */ a("p", { children: [
              s.update?.from_version ?? "—",
              " → ",
              s.update?.to_version
            ] }),
            s.update?.channel && /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted", children: We[s.update.channel] ?? s.update.channel })
          ] })
        ] }, s.node_id);
      }) })
    }
  );
}, $n = {
  esphome_pending: "New OpenHVAC adapter found",
  ready: "OpenHVAC adapter ready to add"
}, Rn = {
  esphome_pending: "Sets it up in Home Assistant and adds it here.",
  ready: "Already connected to Home Assistant."
}, En = {
  esphome_pending: "Set up adapter",
  ready: "Add adapter"
}, wd = {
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
}, vd = "/config/integrations/dashboard";
function xd(e) {
  return Object.values(e?.areas ?? {}).map((t) => ({ id: t.area_id, name: t.name })).sort((t, r) => t.name.localeCompare(r.name));
}
const yd = ({ candidate: e }) => {
  const t = x((r) => r.setActiveModal);
  return /* @__PURE__ */ a(
    "article",
    {
      className: "flex flex-col sm:flex-row sm:items-center gap-3 rounded-[var(--radius)] border-2 border-ha-primary bg-ha-primary/10 px-4 py-3 text-ha-text shadow-[0_0_0_4px_color-mix(in_srgb,var(--ha-primary)_15%,transparent)]",
      children: [
        /* @__PURE__ */ a("span", { className: "hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground", children: /* @__PURE__ */ a(Ze, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ a("div", { className: "min-w-0 flex-1 space-y-0.5", children: [
          /* @__PURE__ */ a("h3", { className: "text-base font-medium", children: $n[e.stage] }),
          /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted truncate", children: [
            e.title,
            e.host ? ` · ${e.host}` : ""
          ] }),
          /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted", children: Rn[e.stage] })
        ] }),
        /* @__PURE__ */ a(k, { className: "shrink-0 self-start sm:self-center", onClick: () => t("add_adapter"), children: En[e.stage] })
      ]
    }
  );
};
function _d(e) {
  return e.ota_in_progress || e.trial_active ? "installing" : e.setup.phase === "completing" ? "finishing" : "pick";
}
function kd(e, t) {
  return e.setup.state === "configured" ? "done" : t;
}
function Nd(e) {
  return e.ac_response !== "none" && e.health !== "no_ac_response";
}
function Cd(e) {
  return e.trial_active ? "verifying" : e.setup.phase === "completing" ? "completing" : e.setup.phase === "failed" ? "failed" : "ready";
}
function Dn(e, t) {
  const r = Ce(e), n = x((A) => A.catalog), i = x((A) => A.flashNode), s = x((A) => A.setNodeChannel), o = x((A) => A.completeSetup), l = x((A) => A.setActiveModal), c = x((A) => A.errors[e]), [u, d] = N(null), [m, p] = N(null), [h, f] = N(!1), [g, b] = N(null), v = u ?? (r ? _d(r) : "pick"), y = Tn(
    r,
    v === "installing",
    () => d(r?.ota_state === "failed" ? "install_failed" : "finishing")
  );
  if (!r) return null;
  const w = n?.brands ?? [], C = kd(r, v), M = m?.brand.key === r.brand, L = async () => {
    b(null), d("finishing"), b(await o(r));
  }, V = async (A) => {
    b(null), y(), d("installing"), A.needsEarlyAccess && await s(r, "prerelease"), await i(r, A.brand.key, A.release.version) || d("install_failed");
  };
  let D, P;
  if (C === "pick")
    D = /* @__PURE__ */ a(
      Vn,
      {
        node: r,
        brands: w,
        allowCurrent: !0,
        onPick: (A) => {
          p(A), f(!1), d("confirm");
        }
      }
    ), P = /* @__PURE__ */ a(k, { variant: "ghost", onClick: t, children: "Later" });
  else if (C === "confirm" && m)
    D = /* @__PURE__ */ a("div", { className: "space-y-3", children: [
      /* @__PURE__ */ a(
        Mn,
        {
          node: r,
          plan: m,
          currentBrand: w.find((A) => A.key === r.brand),
          installs: !M,
          acceptEarly: h,
          onAcceptEarly: f
        }
      ),
      g && /* @__PURE__ */ a("p", { className: "text-sm text-fault", children: g })
    ] }), P = /* @__PURE__ */ a($, { children: [
      /* @__PURE__ */ a(k, { variant: "ghost", onClick: () => d("pick"), children: "Back" }),
      M ? /* @__PURE__ */ a(k, { onClick: L, children: "Finish setup" }) : /* @__PURE__ */ a(k, { disabled: m.needsEarlyAccess && !h, onClick: () => V(m), children: [
        "Install ",
        m.brand.brand_name,
        " firmware"
      ] })
    ] });
  else if (C === "installing")
    D = /* @__PURE__ */ a("div", { className: "space-y-4", children: [
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: "Installing the firmware for your AC. Keep the indoor unit powered. You can close this window; progress also shows on the adapter's card." }),
      /* @__PURE__ */ a(vt, { state: r.ota_state, progress: r.ota_progress, probationS: r.trial_remaining_s, extended: r.trial_extended })
    ] }), P = /* @__PURE__ */ a(k, { variant: "ghost", onClick: t, children: "Close" });
  else if (C === "install_failed")
    D = /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(te, { className: "h-6 w-6 shrink-0 text-fault" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "The installation didn't finish" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
          c || (r.failures.ota ? Oe(r.failures.ota).hint : "The adapter kept its previous firmware."),
          " ",
          "Your adapter is still usable."
        ] })
      ] })
    ] }), P = /* @__PURE__ */ a($, { children: [
      /* @__PURE__ */ a(k, { variant: "ghost", onClick: t, children: "Close" }),
      /* @__PURE__ */ a(k, { onClick: () => m ? V(m) : d("pick"), children: "Try again" })
    ] });
  else if (C === "finishing") {
    const A = Cd(r);
    A === "failed" ? (D = /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(te, { className: "h-6 w-6 shrink-0 text-fault" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "The setup didn't finish" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: r.failures.setup ? Oe(r.failures.setup).hint : "The adapter didn't confirm the setup." })
      ] })
    ] }), P = /* @__PURE__ */ a($, { children: [
      /* @__PURE__ */ a(k, { variant: "ghost", onClick: t, children: "Close" }),
      /* @__PURE__ */ a(k, { onClick: L, children: "Try again" })
    ] })) : A === "ready" ? (D = /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(ie, { className: "h-6 w-6 shrink-0 text-info" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "One more step" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: "Confirm that the adapter is set up for your AC." }),
        (g ?? c) && /* @__PURE__ */ a("p", { className: "text-sm text-fault", children: g ?? c })
      ] })
    ] }), P = /* @__PURE__ */ a($, { children: [
      /* @__PURE__ */ a(k, { variant: "ghost", onClick: t, children: "Later" }),
      /* @__PURE__ */ a(k, { onClick: L, children: "Finish setup" })
    ] })) : (D = /* @__PURE__ */ a("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ a(Z, { className: "h-5 w-5 animate-spin text-info" }),
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: A === "verifying" ? "Checking that the new firmware runs well…" : "Finishing the setup…" })
    ] }), P = /* @__PURE__ */ a(k, { variant: "ghost", onClick: t, children: "Close" }));
  } else {
    const A = Nd(r);
    D = A ? /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(he, { className: "h-6 w-6 shrink-0 text-ok" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "All set" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: "Your adapter is set up and talking to your AC." })
      ] })
    ] }) : /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(ie, { className: "h-6 w-6 shrink-0 text-warn" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "Set up, but your AC isn't answering yet" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: "Check that the adapter is plugged into the right port and the indoor unit is powered. Some units need different connection settings." })
      ] })
    ] }), P = /* @__PURE__ */ a($, { children: [
      !A && r.recipe?.supported && /* @__PURE__ */ a(k, { variant: "outline", onClick: () => l("recipe", r), children: "Connection settings" }),
      /* @__PURE__ */ a(k, { onClick: t, children: "Done" })
    ] });
  }
  return {
    node: r,
    shown: C,
    subtitle: C === "pick" ? "Which AC is this adapter connected to?" : void 0,
    body: /* @__PURE__ */ a("div", { className: "py-2", children: D }),
    footer: /* @__PURE__ */ a("div", { className: "flex flex-wrap justify-end gap-2 w-full", children: P })
  };
}
const Ad = ({ nodeId: e, onClose: t }) => {
  const r = Dn(e, t);
  return r ? /* @__PURE__ */ a(
    ee,
    {
      open: !0,
      onOpenChange: (n) => !n && t(),
      size: "md",
      icon: r.shown === "done" ? /* @__PURE__ */ a(se, { className: "h-5 w-5" }) : /* @__PURE__ */ a(je, { className: "h-5 w-5" }),
      title: `Set up ${r.node.name}`,
      subtitle: r.subtitle,
      footer: r.footer,
      children: r.body
    }
  ) : null;
}, Ld = ({ node: e, onClose: t }) => {
  const r = x((n) => n.resetSetup);
  return /* @__PURE__ */ a(
    Ge,
    {
      open: !0,
      onClose: t,
      icon: /* @__PURE__ */ a(Fe, { className: "h-5 w-5" }),
      iconContainerClass: "bg-warn/10 text-warn border border-warn/20",
      title: `Run the setup of ${e.name} again?`,
      description: "This erases the saved connection settings and the finished-setup mark. The adapter keeps its Wi-Fi and stays online, and the setup starts again.",
      confirmLabel: "Run setup again",
      confirmingLabel: "Resetting…",
      confirmedLabel: "Done",
      confirmButtonClass: "bg-warn hover:bg-warn/90 text-primary-foreground",
      onConfirm: async () => {
        await r(e, "setup");
      }
    }
  );
}, Sd = ({ node: e, onClose: t }) => {
  const r = x((n) => n.resetSetup);
  return /* @__PURE__ */ a(
    Ge,
    {
      open: !0,
      onClose: t,
      icon: /* @__PURE__ */ a(te, { className: "h-5 w-5" }),
      iconContainerClass: "bg-fault/10 text-fault border border-fault/20",
      title: `Factory reset ${e.name}?`,
      description: /* @__PURE__ */ a($, { children: [
        "This erases the saved connection settings, the finished-setup mark and the Wi-Fi password, then restarts the adapter.",
        /* @__PURE__ */ a("span", { className: "block mt-2 font-medium text-warn", children: "The adapter goes offline until someone joins its own setup Wi-Fi network and enters the home Wi-Fi again. That needs you to be next to it." })
      ] }),
      confirmLabel: "Factory reset",
      confirmingLabel: "Resetting…",
      confirmedLabel: "Reset sent",
      confirmButtonClass: "bg-fault hover:bg-fault/90 text-primary-foreground",
      onConfirm: async () => {
        await r(e, "full");
      }
    }
  );
};
function Hd(e, t) {
  const r = x((p) => p.adoptCandidate), n = x((p) => p.hass), i = Q(() => xd(n), [n]), [s, o] = N(""), [l, c] = N(!1), [u, d] = N(null);
  return { areas: i, areaId: s, setAreaId: o, adding: l, note: u, add: async () => {
    c(!0), d(null);
    const p = await r(e.entry_id, s || void 0);
    return c(!1), p === "added" ? t?.(e) : d(wd[p]), p;
  } };
}
const Td = 9e4, be = [
  { phase: "find", label: "Connect" },
  { phase: "add", label: "Add" },
  { phase: "name", label: "Name" },
  { phase: "setup", label: "AC brand" }
];
function Md(e) {
  return e === "done" ? be.length : be.findIndex((t) => t.phase === e);
}
function nr(e) {
  return (e ?? "").toLowerCase().replace(/[^0-9a-f]/g, "");
}
function On(e, t) {
  const r = nr(t);
  return r ? e.find((n) => nr(n.mac) === r) ?? null : null;
}
function Vd(e) {
  return e.health === "not_configured" || !!e.setup?.needs_onboarding;
}
function $d(e) {
  const { candidates: t, nodes: r, addedMac: n, named: i } = e;
  if (n) {
    const s = On(r, n);
    return s ? i ? Vd(s) ? "setup" : "done" : "name" : "add";
  }
  return t.length > 0 ? "add" : "find";
}
function Rd(e) {
  return e >= Td;
}
const Ed = "/config/integrations/dashboard/add?domain=linkerlabs", Dd = [
  { title: "The adapter has power", text: "Check that it is plugged in and powered." },
  {
    title: "It is on your home Wi-Fi",
    text: "On your phone, join the network called OpenHVAC … Setup and choose your home Wi-Fi in the page that opens. Pick the same network Home Assistant is on."
  },
  {
    title: "Home Assistant can reach it",
    text: "Home Assistant and the adapter must be on the same network. Some routers keep guest networks apart or do not pass discovery between networks."
  },
  {
    title: "ESPHome is installed in Home Assistant",
    text: "Adapters are added through Home Assistant's ESPHome integration. If you removed it, add it again in Settings, Devices & services."
  },
  {
    title: "Add it by its address",
    text: "If you know the adapter's IP address (look in your router), add it by hand.",
    link: { label: "Add by IP address", href: Ed }
  }
];
function Od(e) {
  return new URLSearchParams(e).get("add") === "1";
}
function Pd(e) {
  const t = new URLSearchParams(e);
  t.delete("add");
  const r = t.toString();
  return r ? `?${r}` : "";
}
const Fd = { info: "text-info", warn: "text-warn", fault: "text-fault" }, Id = 64, va = ({ phase: e }) => {
  const t = Md(e), r = Math.min(t, be.length - 1);
  return /* @__PURE__ */ a("div", { className: "space-y-1.5 pt-0.5", role: "group", "aria-label": "Progress", children: [
    /* @__PURE__ */ a("ol", { className: "flex gap-1.5", children: be.map((n, i) => /* @__PURE__ */ a(
      "li",
      {
        "aria-current": i === t ? "step" : void 0,
        "aria-label": `${n.label}${i < t ? ", done" : ""}`,
        className: `h-1.5 flex-1 rounded-full transition-colors ${i < t ? "bg-ok" : i === t ? "bg-ha-primary" : "bg-ha-border"}`
      },
      n.phase
    )) }),
    /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted", children: t >= be.length ? "All done" : /* @__PURE__ */ a($, { children: [
      "Step ",
      r + 1,
      " of ",
      be.length,
      ": ",
      /* @__PURE__ */ a("span", { className: "text-ha-text font-medium", children: be[r].label })
    ] }) })
  ] });
}, zd = ({ elapsedMs: e }) => /* @__PURE__ */ a("div", { className: "space-y-4", children: [
  /* @__PURE__ */ a("ol", { className: "list-decimal pl-5 space-y-1.5 text-sm text-ha-muted", children: [
    /* @__PURE__ */ a("li", { children: "Plug the adapter into your indoor unit." }),
    /* @__PURE__ */ a("li", { children: [
      "On your phone, connect to its Wi-Fi network ",
      /* @__PURE__ */ a("span", { className: "text-ha-text font-medium", children: "OpenHVAC … Setup" }),
      " and choose your home Wi-Fi."
    ] }),
    /* @__PURE__ */ a("li", { children: "Within a minute it appears here." })
  ] }),
  /* @__PURE__ */ a("p", { className: "flex items-center gap-2 text-sm text-ha-muted", role: "status", children: [
    /* @__PURE__ */ a(Z, { className: "h-4 w-4 animate-spin" }),
    "Looking for adapters on your network…"
  ] }),
  Rd(e) && /* @__PURE__ */ a("section", { className: "rounded-lg border border-warn/30 bg-warn/5 p-3 space-y-2", "aria-label": "Nothing found yet", children: [
    /* @__PURE__ */ a("p", { className: "flex items-center gap-2 text-sm font-medium text-ha-text", children: [
      /* @__PURE__ */ a(te, { className: "h-4 w-4 text-warn" }),
      "Nothing yet. Check these:"
    ] }),
    /* @__PURE__ */ a("ul", { className: "space-y-2", children: Dd.map((t) => /* @__PURE__ */ a("li", { className: "text-sm", children: [
      /* @__PURE__ */ a("span", { className: "font-medium text-ha-text", children: [
        t.title,
        "."
      ] }),
      " ",
      /* @__PURE__ */ a("span", { className: "text-ha-muted", children: t.text }),
      t.link && /* @__PURE__ */ a($, { children: [
        " ",
        /* @__PURE__ */ a("a", { className: "underline text-ha-primary", href: t.link.href, target: "_top", children: t.link.label })
      ] })
    ] }, t.title)) })
  ] })
] }), Bd = ({
  candidate: e,
  onAdded: t
}) => {
  const { areas: r, areaId: n, setAreaId: i, adding: s, note: o, add: l } = Hd(e, t);
  return /* @__PURE__ */ a("li", { className: "rounded-lg border border-ha-border bg-ha-card p-3 space-y-2", children: [
    /* @__PURE__ */ a("div", { className: "min-w-0", children: [
      /* @__PURE__ */ a("p", { className: "text-sm font-medium truncate", children: $n[e.stage] }),
      /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted truncate", children: [
        e.title,
        e.host ? ` · ${e.host}` : ""
      ] }),
      /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted", children: Rn[e.stage] })
    ] }),
    /* @__PURE__ */ a("div", { className: "flex items-end gap-2", children: [
      r.length > 0 && /* @__PURE__ */ a("label", { className: "flex-1 text-xs text-ha-muted", children: [
        "Area",
        /* @__PURE__ */ a(
          "select",
          {
            value: n,
            disabled: s,
            onChange: (c) => i(c.target.value),
            className: "mt-1 block w-full h-9 rounded-lg border border-ha-border bg-ha-card px-3 text-sm text-ha-text focus:outline-none focus:border-ha-primary disabled:opacity-60",
            children: [
              /* @__PURE__ */ a("option", { value: "", children: "No area" }),
              r.map((c) => /* @__PURE__ */ a("option", { value: c.id, children: c.name }, c.id))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ a(k, { isLoading: s, loadingText: "Adding…", onClick: () => void l(), children: En[e.stage] })
    ] }),
    o && /* @__PURE__ */ a("p", { className: `text-xs ${Fd[o.tone]}`, children: [
      o.text,
      o.openHomeAssistant && /* @__PURE__ */ a($, { children: [
        " ",
        /* @__PURE__ */ a("a", { className: "underline", href: vd, target: "_top", children: "Open Home Assistant" })
      ] })
    ] })
  ] });
}, Ud = ({
  nodeName: e,
  onDone: t,
  onRename: r
}) => {
  const [n, i] = N(""), [s, o] = N(!1), [l, c] = N(null), u = async () => {
    o(!0), c(null);
    const d = await r(n.trim());
    o(!1), d ? c(d) : t();
  };
  return /* @__PURE__ */ a("div", { className: "space-y-2", children: [
    /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: "Added. Give it a name you will recognise; Home Assistant's thermostat card uses it too." }),
    /* @__PURE__ */ a("label", { htmlFor: "add-adapter-name", className: "text-xs font-medium text-ha-muted block", children: "Name" }),
    /* @__PURE__ */ a(
      "input",
      {
        id: "add-adapter-name",
        type: "text",
        value: n,
        maxLength: Id,
        autoFocus: !0,
        placeholder: e,
        onChange: (d) => i(d.target.value),
        onKeyDown: (d) => {
          d.key === "Enter" && n.trim() && !s && u();
        },
        className: "w-full px-2.5 py-1.5 rounded-lg bg-ha-bg border border-ha-border text-ha-text text-sm focus:outline-none focus:border-ha-primary transition-colors"
      }
    ),
    /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted", children: `For example "Living room AC". You can change it later from the card's menu.` }),
    l && /* @__PURE__ */ a("p", { className: "text-xs text-fault", children: l }),
    /* @__PURE__ */ a("div", { className: "flex justify-end gap-2 pt-1", children: [
      /* @__PURE__ */ a(k, { variant: "outline", size: "sm", disabled: s, onClick: t, children: "Skip" }),
      /* @__PURE__ */ a(k, { size: "sm", isLoading: s, loadingText: "Saving…", disabled: !n.trim(), onClick: () => void u(), children: "Save name" })
    ] })
  ] });
}, Wd = ({ nodeId: e, phase: t, onClose: r }) => {
  const n = Dn(e, r);
  return /* @__PURE__ */ a(
    ee,
    {
      open: !0,
      onOpenChange: (i) => !i && r(),
      size: "md",
      icon: /* @__PURE__ */ a(Ze, { className: "h-5 w-5" }),
      iconClassName: "bg-ha-primary/10 text-ha-primary border border-ha-primary/20",
      title: "Add an adapter",
      subtitle: /* @__PURE__ */ a(va, { phase: t }),
      footer: n?.footer,
      children: n?.body
    }
  );
}, jd = ({ node: e, onClose: t }) => {
  const r = x((s) => s.catalog), n = x((s) => s.setActiveModal), i = la(r?.brands.find((s) => s.key === e.brand), e.brand);
  return /* @__PURE__ */ a(
    ee,
    {
      open: !0,
      onOpenChange: (s) => !s && t(),
      size: "md",
      icon: /* @__PURE__ */ a(Ze, { className: "h-5 w-5" }),
      iconClassName: "bg-ha-primary/10 text-ha-primary border border-ha-primary/20",
      title: "Add an adapter",
      subtitle: /* @__PURE__ */ a(va, { phase: "done" }),
      footer: /* @__PURE__ */ a("div", { className: "flex flex-wrap justify-end gap-2 w-full", children: [
        /* @__PURE__ */ a(k, { variant: "outline", onClick: () => n("change_ac", e), children: "Change AC brand" }),
        /* @__PURE__ */ a(k, { onClick: t, children: "Keep it" })
      ] }),
      children: /* @__PURE__ */ a("div", { className: "py-2 flex gap-3", children: [
        /* @__PURE__ */ a(he, { className: "h-6 w-6 shrink-0 text-ok" }),
        /* @__PURE__ */ a("div", { className: "space-y-1", children: [
          /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: [
            e.name,
            " was already set up"
          ] }),
          /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
            i ? `It is set for ${i}. ` : "",
            "Keep that if it matches your air conditioner, or change the brand."
          ] })
        ] })
      ] })
    }
  );
}, Zd = ({ onClose: e }) => {
  const t = x((f) => f.unmanagedCandidates), r = x((f) => f.fleetNodes), n = x((f) => f.renameNode), [i, s] = N(null), [o, l] = N(!1), [c, u] = N(!1), [d, m] = N(0), p = $d({ candidates: t, nodes: r, addedMac: i, named: o }), h = On(r, i);
  return I(() => {
    if (p !== "find") return;
    const f = Date.now() - d, g = window.setInterval(() => m(Date.now() - f), 1e3);
    return () => window.clearInterval(g);
  }, [p]), I(() => {
    p === "setup" && u(!0);
  }, [p]), h && p === "done" && !c ? /* @__PURE__ */ a(jd, { node: h, onClose: e }) : h && (p === "setup" || p === "done") ? /* @__PURE__ */ a(Wd, { nodeId: h.node_id, phase: p, onClose: e }) : /* @__PURE__ */ a(
    ee,
    {
      open: !0,
      onOpenChange: (f) => !f && e(),
      size: "md",
      icon: /* @__PURE__ */ a(Ze, { className: "h-5 w-5" }),
      iconClassName: "bg-ha-primary/10 text-ha-primary border border-ha-primary/20",
      title: "Add an adapter",
      subtitle: /* @__PURE__ */ a(va, { phase: p }),
      footer: /* @__PURE__ */ a("div", { className: "flex items-center justify-end gap-2 w-full", children: /* @__PURE__ */ a(k, { variant: "outline", size: "sm", onClick: e, children: "Close" }) }),
      children: /* @__PURE__ */ a("div", { className: "py-2", children: [
        p === "find" && /* @__PURE__ */ a(zd, { elapsedMs: d }),
        p === "add" && /* @__PURE__ */ a("ul", { className: "space-y-3", children: [
          t.map((f) => /* @__PURE__ */ a(Bd, { candidate: f, onAdded: (g) => s(g.mac) }, f.entry_id)),
          i && t.length === 0 && /* @__PURE__ */ a("li", { className: "flex items-center gap-2 text-sm text-ha-muted", role: "status", children: [
            /* @__PURE__ */ a(Z, { className: "h-4 w-4 animate-spin" }),
            "Finishing…"
          ] })
        ] }),
        p === "name" && h && /* @__PURE__ */ a(Ud, { nodeName: h.name, onDone: () => l(!0), onRename: (f) => n(h, f) })
      ] })
    }
  );
}, ir = { twoColumns: 820, threeColumns: 1500 };
function Yd(e) {
  return e >= ir.threeColumns ? 3 : e >= ir.twoColumns ? 2 : 1;
}
function Gd() {
  const e = J(null), [t, r] = N(1);
  return Ne(() => {
    const n = e.current;
    if (!n) return;
    const i = () => r(Yd(n.clientWidth));
    i();
    const s = new ResizeObserver(i);
    return s.observe(n), () => s.disconnect();
  }, []), [e, t];
}
const qt = 26, sr = 2 * Math.PI * qt, qd = ({ fraction: e, secondsLeft: t }) => /* @__PURE__ */ a(
  "div",
  {
    role: "progressbar",
    "aria-label": "Recording the diagnostic log",
    "aria-valuemin": 0,
    "aria-valuemax": 100,
    "aria-valuenow": Math.round(e * 100),
    className: "relative h-16 w-16 shrink-0",
    children: [
      /* @__PURE__ */ a("svg", { viewBox: "0 0 64 64", className: "h-16 w-16 -rotate-90", "aria-hidden": "true", children: [
        /* @__PURE__ */ a("circle", { cx: "32", cy: "32", r: qt, fill: "none", strokeWidth: "5", className: "stroke-ha-divider" }),
        /* @__PURE__ */ a(
          "circle",
          {
            cx: "32",
            cy: "32",
            r: qt,
            fill: "none",
            strokeWidth: "5",
            strokeLinecap: "round",
            className: "stroke-ha-primary",
            strokeDasharray: sr,
            strokeDashoffset: sr * (1 - e)
          }
        )
      ] }),
      /* @__PURE__ */ a("span", { className: "absolute inset-0 flex items-center justify-center text-sm font-medium tabular-nums", children: t === null ? "…" : t })
    ]
  }
), Kd = ({ nodeId: e, onClose: t }) => {
  const r = Ce(e), n = x((S) => S.hass), i = x((S) => r ? S.supportJobs[r.entry_id] : void 0), s = x((S) => S.startSupport), o = x((S) => S.watchSupport), l = x((S) => S.cancelSupport), c = x((S) => S.forgetSupport), u = x((S) => S.fetchActivity), [d, m] = N(bc), [p, h] = N(!1), [f, g] = N(!1), [b, v] = N(null), y = xn(!!i && (Ie(i) || i.phase === "ready")), w = r?.entry_id;
  if (I(() => {
    r && o(r);
  }, [w]), !r) return null;
  const C = vc(i), M = kc(r, i), L = Nc(r), V = p && !L, D = async () => {
    g(!0), v(null);
    const S = await u(r.entry_id, { limit: 60 }), R = await s(r, d, kn(r, n, S), V);
    g(!1), R && v(R);
  };
  let P, A;
  if (C === "options")
    P = /* @__PURE__ */ a("div", { className: "space-y-4", children: [
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: "Collects what a maintainer needs to understand a problem: the adapter's state, its own diagnostic log for a few seconds, and this integration's activity, in one file you can attach to an issue." }),
      i?.phase === "expired" && /* @__PURE__ */ a("p", { className: "flex gap-2 text-sm text-ha-muted", children: [
        /* @__PURE__ */ a(ie, { className: "h-4 w-4 shrink-0 mt-0.5 text-info" }),
        "The last file is no longer kept. Collect it again."
      ] }),
      /* @__PURE__ */ a("fieldset", { className: "space-y-2", children: [
        /* @__PURE__ */ a("legend", { className: "text-sm font-medium mb-1", children: "How long should the log be recorded?" }),
        /* @__PURE__ */ a("div", { className: "grid grid-cols-3 gap-2", children: gc.map((S) => /* @__PURE__ */ a(
          "label",
          {
            className: _(
              "cursor-pointer rounded-lg border px-3 py-2.5 text-center transition-colors",
              "border-ha-border hover:border-ha-primary has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ha-primary",
              d === S && "border-ha-primary bg-ha-card-subtle/60"
            ),
            children: [
              /* @__PURE__ */ a(
                "input",
                {
                  type: "radio",
                  name: "duration",
                  className: "sr-only",
                  checked: d === S,
                  onChange: () => m(S)
                }
              ),
              /* @__PURE__ */ a("span", { className: "block text-sm font-medium", children: [
                S,
                " s"
              ] }),
              /* @__PURE__ */ a("span", { className: "block text-xs text-ha-muted", children: wc[S] })
            ]
          },
          S
        )) }),
        /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted", children: "Try the problem again while it records. Verbose logging is switched on for the recording and off again afterwards." })
      ] }),
      /* @__PURE__ */ a(
        "label",
        {
          className: _(
            "flex items-start gap-3 rounded-lg border border-ha-border px-3 py-2.5",
            L ? "opacity-60" : "cursor-pointer"
          ),
          children: [
            /* @__PURE__ */ a(qe, { checked: V, disabled: !!L, onCheckedChange: h, className: "mt-0.5" }),
            /* @__PURE__ */ a("span", { className: "text-sm", children: [
              /* @__PURE__ */ a("span", { className: "font-medium", children: "Restart the adapter first" }),
              /* @__PURE__ */ a("span", { className: "block text-ha-muted", children: L ?? "Records its startup too, which helps when the problem happens at power-up. Adds about 15 seconds; your AC keeps running and its control pauses briefly." })
            ] })
          ]
        }
      ),
      r.is_online === !1 && /* @__PURE__ */ a("p", { className: "flex gap-2 text-sm text-warn", children: [
        /* @__PURE__ */ a(te, { className: "h-4 w-4 shrink-0 mt-0.5" }),
        "The adapter is offline, so the file will only hold what Home Assistant knows."
      ] }),
      /* @__PURE__ */ a("details", { className: "rounded-lg border border-ha-border px-3 py-2 text-sm", children: [
        /* @__PURE__ */ a("summary", { className: "cursor-pointer font-medium", children: "What goes into the file" }),
        /* @__PURE__ */ a("ul", { className: "mt-2 list-disc pl-5 space-y-1 text-ha-muted", children: [
          /* @__PURE__ */ a("li", { children: "The adapter's state, firmware, recipe, setup and everything it reports." }),
          /* @__PURE__ */ a("li", { children: "Its diagnostic log for the chosen time, and Home Assistant's log lines about this integration." }),
          /* @__PURE__ */ a("li", { children: "The integration's activity trail, versions and open Repairs." }),
          /* @__PURE__ */ a("li", { children: "The readable report from the Diagnostics tab." })
        ] }),
        /* @__PURE__ */ a("p", { className: "mt-2", children: [
          /* @__PURE__ */ a("span", { className: "font-medium", children: "Removed:" }),
          " IP addresses, Wi-Fi network names (also the neighbours' that the adapter sees), passwords and tokens, your adapter's name, area and notes.",
          " ",
          /* @__PURE__ */ a("span", { className: "font-medium", children: "Kept, so the adapter can be identified:" }),
          " its MAC address and serial number."
        ] })
      ] }),
      (M || b) && /* @__PURE__ */ a("p", { className: "text-sm text-fault", children: M ?? b })
    ] }), A = /* @__PURE__ */ a($, { children: [
      /* @__PURE__ */ a(k, { variant: "ghost", onClick: t, children: "Close" }),
      /* @__PURE__ */ a(k, { onClick: D, isLoading: f, loadingText: "Starting…", disabled: !!M, children: "Collect diagnostics" })
    ] });
  else if (C === "running" && i) {
    const S = _c(i, y);
    P = /* @__PURE__ */ a("div", { className: "space-y-4", children: [
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", "aria-live": "polite", children: i.phase === "capturing" ? "Recording the adapter's diagnostic log. Try the problem again now." : i.phase === "packaging" ? "Almost done: packing the file and removing private details." : "Reading the adapter's state." }),
      /* @__PURE__ */ a("ol", { className: "space-y-3", children: S.map((R) => /* @__PURE__ */ a("li", { className: "flex items-center gap-3 min-h-8", children: [
        R.key === "capturing" && R.state === "active" ? /* @__PURE__ */ a(qd, { fraction: xc(i, y), secondsLeft: wa(i, y) }) : /* @__PURE__ */ a("span", { className: "flex h-8 w-8 items-center justify-center shrink-0", children: R.state === "done" ? /* @__PURE__ */ a(se, { className: "h-5 w-5 text-ok" }) : R.state === "active" ? /* @__PURE__ */ a(Z, { className: "h-5 w-5 animate-spin text-info" }) : /* @__PURE__ */ a("span", { className: "h-2 w-2 rounded-full bg-ha-divider" }) }),
        /* @__PURE__ */ a("span", { className: _("text-sm", R.state === "pending" && "text-ha-muted"), children: [
          R.label,
          R.detail && R.key !== "capturing" && /* @__PURE__ */ a("span", { className: "text-ha-muted tabular-nums", children: [
            " · ",
            R.detail
          ] })
        ] })
      ] }, R.key)) }),
      /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted", children: "You can close this window; it keeps running and the Diagnostics tab shows it." })
    ] }), A = /* @__PURE__ */ a($, { children: [
      /* @__PURE__ */ a(k, { variant: "ghost", onClick: () => void l(r), children: "Cancel collection" }),
      /* @__PURE__ */ a(k, { variant: "outline", onClick: t, children: "Close" })
    ] });
  } else if (C === "ready" && i) {
    const S = Ac(i, y);
    P = /* @__PURE__ */ a("div", { className: "space-y-4", children: [
      /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
        /* @__PURE__ */ a(he, { className: "h-6 w-6 shrink-0 text-ok" }),
        /* @__PURE__ */ a("div", { className: "space-y-0.5 min-w-0", children: [
          /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "Your file is ready" }),
          /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted break-all", children: [
            i.filename,
            " · ",
            Bt(i.size_bytes),
            S !== null && ` · kept for ${S} more minute${S === 1 ? "" : "s"}`
          ] })
        ] })
      ] }),
      /* @__PURE__ */ a("ol", { className: "space-y-3 text-sm", children: [
        /* @__PURE__ */ a("li", { className: "flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ a("span", { children: "1. Download it" }),
          /* @__PURE__ */ a(
            "a",
            {
              href: i.download_url,
              download: i.filename ?? void 0,
              className: _(Zt({ variant: "default", size: "sm" }), "gap-2"),
              children: [
                /* @__PURE__ */ a(Gr, { className: "h-4 w-4" }),
                "Download"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ a("li", { className: "flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ a("span", { children: "2. Open the issue form" }),
          /* @__PURE__ */ a(
            "a",
            {
              href: i.issue_url,
              target: "_blank",
              rel: "noopener noreferrer",
              className: Zt({ variant: "outline", size: "sm" }),
              children: "Open on GitHub"
            }
          )
        ] }),
        /* @__PURE__ */ a("li", { className: "text-ha-muted", children: '3. Drag the file into the "Diagnostics file" field and send the issue.' })
      ] }),
      /* @__PURE__ */ a("details", { className: "rounded-lg border border-ha-border px-3 py-2 text-sm", children: [
        /* @__PURE__ */ a("summary", { className: "cursor-pointer font-medium", children: [
          "What is inside (",
          i.files.length,
          " files)"
        ] }),
        /* @__PURE__ */ a("ul", { className: "mt-2 space-y-1 max-h-40 overflow-y-auto", children: i.files.map((R) => /* @__PURE__ */ a("li", { className: "flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ a("span", { className: "flex items-center gap-2 min-w-0", children: [
            /* @__PURE__ */ a(Me, { className: "h-4 w-4 shrink-0 text-ha-muted" }),
            /* @__PURE__ */ a("span", { className: "truncate font-mono text-xs", children: R.name })
          ] }),
          /* @__PURE__ */ a("span", { className: "text-xs text-ha-muted tabular-nums shrink-0", children: Bt(R.size) })
        ] }, R.name)) })
      ] })
    ] }), A = /* @__PURE__ */ a($, { children: [
      /* @__PURE__ */ a(
        k,
        {
          variant: "ghost",
          onClick: () => {
            c(r);
          },
          children: "Collect again"
        }
      ),
      /* @__PURE__ */ a(k, { onClick: t, children: "Done" })
    ] });
  } else
    P = /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(te, { className: "h-6 w-6 shrink-0 text-fault" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "The diagnostics couldn't be collected" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: jt[i?.error ?? "unknown"] })
      ] })
    ] }), A = /* @__PURE__ */ a($, { children: [
      /* @__PURE__ */ a(k, { variant: "ghost", onClick: t, children: "Close" }),
      /* @__PURE__ */ a(k, { onClick: () => c(r), children: "Try again" })
    ] });
  return /* @__PURE__ */ a(
    ee,
    {
      open: !0,
      onOpenChange: (S) => !S && t(),
      size: "md",
      icon: /* @__PURE__ */ a(Me, { className: "h-5 w-5" }),
      title: "Collect diagnostics",
      subtitle: C === "options" ? "One file for a bug report" : void 0,
      footer: /* @__PURE__ */ a("div", { className: "flex flex-wrap justify-end gap-2 w-full", children: A }),
      children: /* @__PURE__ */ a("div", { className: "py-2", children: P })
    }
  );
}, Xd = {
  restart: { needsNode: !0, render: ({ node: e, close: t }) => /* @__PURE__ */ a(zl, { node: e, onClose: t }) },
  rollback: { needsNode: !0, render: ({ node: e, close: t }) => /* @__PURE__ */ a(Bl, { node: e, onClose: t }) },
  changelog: {
    needsNode: !0,
    render: ({ node: e, targetVersion: t, close: r }) => /* @__PURE__ */ a(ud, { node: e, targetVersion: t, onClose: r })
  },
  settings: {
    needsNode: !0,
    render: ({ node: e, close: t }) => /* @__PURE__ */ a(Gl, { open: !0, onClose: t, node: e })
  },
  change_ac: {
    needsNode: !0,
    render: ({ node: e, close: t }) => /* @__PURE__ */ a(cd, { nodeId: e.node_id, onClose: t })
  },
  recipe: {
    needsNode: !0,
    render: ({ node: e, close: t }) => /* @__PURE__ */ a(fd, { nodeId: e.node_id, onClose: t })
  },
  setup: {
    needsNode: !0,
    render: ({ node: e, close: t }) => /* @__PURE__ */ a(Ad, { nodeId: e.node_id, onClose: t })
  },
  reset_setup: { needsNode: !0, render: ({ node: e, close: t }) => /* @__PURE__ */ a(Ld, { node: e, onClose: t }) },
  factory_reset: { needsNode: !0, render: ({ node: e, close: t }) => /* @__PURE__ */ a(Sd, { node: e, onClose: t }) },
  rename_node: { needsNode: !0, render: ({ node: e, close: t }) => /* @__PURE__ */ a(jl, { node: e, onClose: t }) },
  remove_node: { needsNode: !0, render: ({ node: e, close: t }) => /* @__PURE__ */ a(Ul, { node: e, onClose: t }) },
  support: {
    needsNode: !0,
    render: ({ node: e, close: t }) => /* @__PURE__ */ a(Kd, { nodeId: e.node_id, onClose: t })
  },
  version_history: {
    needsNode: !0,
    render: ({ node: e, close: t }) => /* @__PURE__ */ a(gd, { nodeId: e.node_id, onClose: t })
  },
  update_all: { needsNode: !1, render: ({ close: e }) => /* @__PURE__ */ a(bd, { onClose: e }) },
  add_adapter: { needsNode: !1, render: ({ close: e }) => /* @__PURE__ */ a(Zd, { onClose: e }) }
}, Jd = () => {
  const { type: e, node: t, targetVersion: r } = x((o) => o.activeModal), n = x((o) => o.setActiveModal);
  if (!e) return null;
  const i = Xd[e];
  if (i.needsNode && !t) return null;
  const s = () => n(null);
  return /* @__PURE__ */ a($, { children: i.render({ node: t, targetVersion: r, close: s }) });
}, Qd = ({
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
), eu = 6, tu = [
  "key_problem",
  "fault",
  "no_ac_response",
  "rolled_back",
  "safe_recovery",
  "not_configured"
];
function au(e, t) {
  if (e.length === 0) return "";
  const r = [`${e.length} ${e.length === 1 ? "adapter" : "adapters"}`];
  t > 0 && r.push(`${t} ${t === 1 ? "update" : "updates"} ready`);
  const n = e.filter((s) => tu.includes(s.health)).length;
  n > 0 && r.push(`${n} ${n === 1 ? "needs" : "need"} attention`);
  const i = e.filter((s) => s.health === "offline").length;
  return i > 0 && r.push(`${i} offline`), r.join(" · ");
}
const ru = ({ narrow: e }) => {
  const t = x((L) => L.fleetNodes), r = x((L) => L.unmanagedCandidates), n = x((L) => L.isLoading), i = x((L) => L.isRefreshing), s = x((L) => L.searchQuery), o = x((L) => L.setSearchQuery), l = x((L) => L.subscribeFleet), c = x((L) => L.refreshFleet), u = x((L) => L.probeNode), d = x((L) => L.setActiveModal), m = J(null), [p, h] = Gd(), [f, g] = N(!1);
  I(() => {
    let L;
    return l().then((V) => {
      L = V;
    }), u(), () => L?.();
  }, [l, u]), I(() => {
    Od(window.location.search) && (d("add_adapter"), window.history.replaceState(null, "", `${window.location.pathname}${Pd(window.location.search)}${window.location.hash}`));
  }, [d]), I(() => {
    const L = m.current;
    if (!L) return;
    let V = L.querySelector("ha-menu-button");
    V || (V = document.createElement("ha-menu-button"), L.appendChild(V)), V.hass = x.getState().hass, V.narrow = !!e;
  }, [e]);
  const b = Q(() => sa(t), [t]), v = au(t, b.length), y = Q(() => {
    const L = s.toLowerCase().trim();
    return L ? t.filter(
      (V) => [V.name, V.area, V.host, V.mac, V.brand].some((D) => (D || "").toLowerCase().includes(L))
    ) : t;
  }, [t, s]), w = t.length > eu, C = h === 1 ? "inline" : "dialog", M = !n && t.length === 0 && r.length === 0;
  return /* @__PURE__ */ a("div", { className: "h-full w-full flex flex-col bg-ha-bg text-ha-text font-sans overflow-hidden", children: [
    /* @__PURE__ */ a(Jd, {}),
    C === "dialog" && /* @__PURE__ */ a(ld, {}),
    /* @__PURE__ */ a(
      "header",
      {
        className: "shrink-0 h-14 flex items-center gap-1 pl-1 pr-2 sm:pr-4 z-10",
        style: { background: "var(--ha-header-bg)", color: "var(--ha-header-text)" },
        children: [
          /* @__PURE__ */ a("div", { ref: m, className: "flex items-center" }),
          /* @__PURE__ */ a("h1", { className: "ml-3 min-w-0 flex items-center gap-2 text-lg font-normal whitespace-nowrap", children: [
            /* @__PURE__ */ a(Qd, { className: "h-5 w-auto" }),
            /* @__PURE__ */ a("span", { className: "font-medium", children: "LinkerLabs" }),
            /* @__PURE__ */ a("span", { className: "opacity-75", children: "Companion" })
          ] }),
          h > 1 && /* @__PURE__ */ a("span", { className: "ml-4 text-sm opacity-80 truncate min-w-0", children: v }),
          /* @__PURE__ */ a("div", { className: "ml-auto flex items-center gap-1 shrink-0", children: [
            /* @__PURE__ */ a(
              "button",
              {
                type: "button",
                onClick: () => d("add_adapter"),
                title: "Add an adapter",
                className: "h-9 px-3 rounded-full text-sm font-medium whitespace-nowrap flex items-center gap-1.5 hover:bg-[color-mix(in_srgb,currentColor_12%,transparent)] transition-colors",
                children: [
                  /* @__PURE__ */ a(Ze, { className: "h-5 w-5" }),
                  /* @__PURE__ */ a("span", { className: h > 1 ? "" : "sr-only", children: "Add adapter" })
                ]
              }
            ),
            b.length > 0 && /* @__PURE__ */ a(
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
            /* @__PURE__ */ a(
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
                children: /* @__PURE__ */ a(Do, { className: _("h-6 w-6", (i || f) && "animate-spin") })
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ a("main", { className: "flex-1 w-full overflow-y-auto overflow-x-hidden", children: /* @__PURE__ */ a("div", { ref: p, className: "p-4 sm:p-6 space-y-4 pb-24", children: [
      v && h === 1 && /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: v }),
      w && /* @__PURE__ */ a("div", { className: "relative max-w-md", children: [
        /* @__PURE__ */ a(da, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-ha-muted" }),
        /* @__PURE__ */ a(
          "input",
          {
            type: "search",
            value: s,
            onInput: (L) => o(L.target.value),
            placeholder: "Search adapters",
            "aria-label": "Search adapters",
            className: "w-full h-10 pl-10 pr-3 text-sm bg-ha-card border border-ha-border rounded-full text-ha-text placeholder:text-ha-muted focus:outline-none focus:border-ha-primary"
          }
        )
      ] }),
      n && t.length === 0 ? /* @__PURE__ */ a("div", { className: "flex items-center justify-center gap-2 py-24 text-ha-muted", children: [
        /* @__PURE__ */ a(Z, { className: "h-5 w-5 animate-spin" }),
        /* @__PURE__ */ a("span", { className: "text-sm", children: "Loading adapters…" })
      ] }) : M ? /* @__PURE__ */ a("div", { className: "py-16 px-6 max-w-md mx-auto space-y-4", children: [
        /* @__PURE__ */ a("div", { className: "text-center space-y-2", children: [
          /* @__PURE__ */ a(je, { className: "h-12 w-12 mx-auto text-ha-muted" }),
          /* @__PURE__ */ a("p", { className: "text-base font-medium", children: "No OpenHVAC adapters yet" })
        ] }),
        /* @__PURE__ */ a("ol", { className: "list-decimal pl-5 space-y-1.5 text-sm text-ha-muted", children: [
          /* @__PURE__ */ a("li", { children: "Plug the adapter into your indoor unit." }),
          /* @__PURE__ */ a("li", { children: [
            "Connect to its Wi-Fi network ",
            /* @__PURE__ */ a("span", { className: "text-ha-text font-medium", children: "OpenHVAC … Setup" }),
            " and choose your home Wi-Fi."
          ] }),
          /* @__PURE__ */ a("li", { children: "Within a minute it appears here. Press Set up adapter." })
        ] }),
        /* @__PURE__ */ a("div", { className: "text-center", children: /* @__PURE__ */ a(k, { onClick: () => d("add_adapter"), children: "Add an adapter" }) })
      ] }) : /* @__PURE__ */ a($, { children: [
        r.length > 0 && /* @__PURE__ */ a("div", { className: "space-y-3", children: r.map((L) => /* @__PURE__ */ a(yd, { candidate: L }, L.entry_id)) }),
        /* @__PURE__ */ a(
          "div",
          {
            className: "grid gap-4",
            style: {
              gridTemplateColumns: `repeat(${h}, minmax(0, 1fr))`,
              alignItems: h === 1 ? "start" : "stretch"
            },
            children: y.map((L) => /* @__PURE__ */ a(id, { nodeId: L.node_id, detailMode: C }, L.node_id))
          }
        ),
        w && y.length === 0 && /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted text-center py-8", children: [
          'No adapters match "',
          s,
          '".'
        ] })
      ] })
    ] }) })
  ] });
}, nu = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:var(--oh-font);font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}h1,h2,h3,h4{font-weight:500;letter-spacing:.005em}:host,.ha-react-app-root,.ha-react-portal-root{font-variant-numeric:tabular-nums;text-rendering:optimizeLegibility}.\\!container{width:100%!important}.container{width:100%}@media(min-width:640px){.\\!container{max-width:640px!important}.container{max-width:640px}}@media(min-width:768px){.\\!container{max-width:768px!important}.container{max-width:768px}}@media(min-width:1024px){.\\!container{max-width:1024px!important}.container{max-width:1024px}}@media(min-width:1280px){.\\!container{max-width:1280px!important}.container{max-width:1280px}}@media(min-width:1536px){.\\!container{max-width:1536px!important}.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.pointer-events-none{pointer-events:none}.visible{visibility:visible}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.inset-0{inset:0}.-bottom-1{bottom:-.25rem}.-right-1{right:-.25rem}.bottom-0{bottom:0}.bottom-1\\.5{bottom:.375rem}.bottom-4{bottom:1rem}.bottom-full{bottom:100%}.left-0{left:0}.left-2{left:.5rem}.left-3{left:.75rem}.left-4{left:1rem}.right-0{right:0}.right-1\\.5{right:.375rem}.right-2\\.5{right:.625rem}.right-3{right:.75rem}.right-4{right:1rem}.top-1\\/2{top:50%}.top-3{top:.75rem}.top-4{top:1rem}.top-full{top:100%}.z-10{z-index:10}.z-20{z-index:20}.z-30{z-index:30}.z-50{z-index:50}.m-0{margin:0}.m-2{margin:.5rem}.-mx-1{margin-left:-.25rem;margin-right:-.25rem}.-mx-2{margin-left:-.5rem;margin-right:-.5rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-auto{margin-top:auto;margin-bottom:auto}.-mr-1{margin-right:-.25rem}.-mt-1{margin-top:-.25rem}.mb-1{margin-bottom:.25rem}.mb-2{margin-bottom:.5rem}.mb-2\\.5{margin-bottom:.625rem}.mb-4{margin-bottom:1rem}.ml-1\\.5{margin-left:.375rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.ml-4{margin-left:1rem}.ml-auto{margin-left:auto}.mr-1\\.5{margin-right:.375rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-1\\.5{margin-top:.375rem}.mt-2{margin-top:.5rem}.mt-auto{margin-top:auto}.box-content{box-sizing:content-box}.line-clamp-2{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}.block{display:block}.inline-block{display:inline-block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.table{display:table}.grid{display:grid}.hidden{display:none}.h-1\\.5{height:.375rem}.h-10{height:2.5rem}.h-12{height:3rem}.h-14{height:3.5rem}.h-16{height:4rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-7{height:1.75rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-\\[18px\\]{height:18px}.h-\\[min\\(58vh\\,520px\\)\\]{height:min(58vh,520px)}.h-\\[min\\(72vh\\,760px\\)\\]{height:min(72vh,760px)}.h-full{height:100%}.h-px{height:1px}.h-screen{height:100vh}.max-h-40{max-height:10rem}.max-h-64{max-height:16rem}.max-h-72{max-height:18rem}.max-h-\\[50vh\\]{max-height:50vh}.max-h-full{max-height:100%}.min-h-0{min-height:0px}.min-h-5{min-height:1.25rem}.min-h-8{min-height:2rem}.min-h-\\[260px\\]{min-height:260px}.min-h-\\[36px\\]{min-height:36px}.min-h-\\[40px\\]{min-height:40px}.min-h-\\[min\\(58vh\\,520px\\)\\]{min-height:min(58vh,520px)}.min-h-\\[min\\(72vh\\,760px\\)\\]{min-height:min(72vh,760px)}.min-h-full{min-height:100%}.w-1\\.5{width:.375rem}.w-10{width:2.5rem}.w-12{width:3rem}.w-16{width:4rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-20{width:5rem}.w-24{width:6rem}.w-28{width:7rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-40{width:10rem}.w-5{width:1.25rem}.w-6{width:1.5rem}.w-7{width:1.75rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-\\[3px\\]{width:3px}.w-auto{width:auto}.w-full{width:100%}.w-max{width:-moz-max-content;width:max-content}.min-w-0{min-width:0px}.min-w-\\[140px\\]{min-width:140px}.min-w-\\[220px\\]{min-width:220px}.min-w-\\[8rem\\]{min-width:8rem}.min-w-full{min-width:100%}.max-w-2xl{max-width:42rem}.max-w-4xl{max-width:56rem}.max-w-6xl{max-width:72rem}.max-w-full{max-width:100%}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-sm{max-width:24rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.grow{flex-grow:1}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-0\\.5{--tw-translate-x: .125rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-3\\.5{--tw-translate-x: .875rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-\\[18px\\]{--tw-translate-x: 18px;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.-rotate-90{--tw-rotate: -90deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-ew-resize{cursor:ew-resize}.cursor-nesw-resize{cursor:nesw-resize}.cursor-not-allowed{cursor:not-allowed}.cursor-ns-resize{cursor:ns-resize}.cursor-nwse-resize{cursor:nwse-resize}.cursor-pointer{cursor:pointer}.touch-none{touch-action:none}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-text{-webkit-user-select:text;-moz-user-select:text;user-select:text}.resize{resize:both}.list-decimal{list-style-type:decimal}.list-disc{list-style-type:disc}.break-inside-avoid{-moz-column-break-inside:avoid;break-inside:avoid}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-end{align-items:flex-end}.items-center{align-items:center}.items-baseline{align-items:baseline}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-4{gap:1rem}.gap-5{gap:1.25rem}.gap-\\[2px\\]{gap:2px}.gap-x-2{-moz-column-gap:.5rem;column-gap:.5rem}.gap-x-4{-moz-column-gap:1rem;column-gap:1rem}.gap-y-1{row-gap:.25rem}.gap-y-3{row-gap:.75rem}.space-y-0\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.125rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.125rem * var(--tw-space-y-reverse))}.space-y-1>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.25rem * var(--tw-space-y-reverse))}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-2\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.625rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.625rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.space-y-6>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.5rem * var(--tw-space-y-reverse))}.divide-y>:not([hidden])~:not([hidden]){--tw-divide-y-reverse: 0;border-top-width:calc(1px * calc(1 - var(--tw-divide-y-reverse)));border-bottom-width:calc(1px * var(--tw-divide-y-reverse))}.divide-ha-divider>:not([hidden])~:not([hidden]){--tw-divide-opacity: 1;border-color:color-mix(in srgb,var(--ha-divider) calc(var(--tw-divide-opacity, 1) * 100%),transparent)}.self-start{align-self:flex-start}.self-end{align-self:flex-end}.self-center{align-self:center}.overflow-auto{overflow:auto}.overflow-hidden{overflow:hidden}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overflow-x-hidden{overflow-x:hidden}.overflow-y-hidden{overflow-y:hidden}.overscroll-contain{overscroll-behavior:contain}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre{white-space:pre}.whitespace-pre-wrap{white-space:pre-wrap}.break-words{overflow-wrap:break-word}.break-all{word-break:break-all}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:1rem}.rounded-\\[1px\\]{border-radius:1px}.rounded-\\[var\\(--radius\\)\\]{border-radius:var(--radius)}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-xl{border-radius:.75rem}.rounded-t-\\[var\\(--radius\\)\\]{border-top-left-radius:var(--radius);border-top-right-radius:var(--radius)}.rounded-br-sm{border-bottom-right-radius:calc(var(--radius) - 4px)}.border{border-width:1px}.border-0{border-width:0px}.border-2{border-width:2px}.border-b{border-bottom-width:1px}.border-b-2{border-bottom-width:2px}.border-r-2{border-right-width:2px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-border{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-fault\\/20{border-color:color-mix(in srgb,var(--oh-fault) 20%,transparent)}.border-fault\\/30{border-color:color-mix(in srgb,var(--oh-fault) 30%,transparent)}.border-fault\\/40{border-color:color-mix(in srgb,var(--oh-fault) 40%,transparent)}.border-ha-border{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-ha-border\\/60{border-color:color-mix(in srgb,var(--ha-card-border) 60%,transparent)}.border-ha-border\\/80{border-color:color-mix(in srgb,var(--ha-card-border) 80%,transparent)}.border-ha-divider{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-divider) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-ha-divider\\/60{border-color:color-mix(in srgb,var(--ha-divider) 60%,transparent)}.border-ha-muted\\/50{border-color:color-mix(in srgb,var(--ha-text-secondary) 50%,transparent)}.border-ha-primary{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-ha-primary\\/20{border-color:color-mix(in srgb,var(--ha-primary) 20%,transparent)}.border-info{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--oh-info) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-info\\/30{border-color:color-mix(in srgb,var(--oh-info) 30%,transparent)}.border-info\\/40{border-color:color-mix(in srgb,var(--oh-info) 40%,transparent)}.border-ok{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--oh-ok) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-ok\\/30{border-color:color-mix(in srgb,var(--oh-ok) 30%,transparent)}.border-transparent{border-color:transparent}.border-warn{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--oh-warn) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-warn\\/20{border-color:color-mix(in srgb,var(--oh-warn) 20%,transparent)}.border-warn\\/30{border-color:color-mix(in srgb,var(--oh-warn) 30%,transparent)}.border-warn\\/40{border-color:color-mix(in srgb,var(--oh-warn) 40%,transparent)}.bg-\\[\\#070a11\\]{--tw-bg-opacity: 1;background-color:rgb(7 10 17 / var(--tw-bg-opacity, 1))}.bg-black\\/80{background-color:#000c}.bg-card{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-current{background-color:currentColor}.bg-destructive,.bg-fault{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-fault) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-fault\\/10{background-color:color-mix(in srgb,var(--oh-fault) 10%,transparent)}.bg-fault\\/20{background-color:color-mix(in srgb,var(--oh-fault) 20%,transparent)}.bg-ha-bg{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-bg) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-border{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-card{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-card-subtle{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-subtle) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-card-subtle\\/40{background-color:color-mix(in srgb,var(--ha-card-subtle) 40%,transparent)}.bg-ha-card-subtle\\/60{background-color:color-mix(in srgb,var(--ha-card-subtle) 60%,transparent)}.bg-ha-divider{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-divider) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-muted{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-primary{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-primary\\/10{background-color:color-mix(in srgb,var(--ha-primary) 10%,transparent)}.bg-info{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-info) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-info\\/10{background-color:color-mix(in srgb,var(--oh-info) 10%,transparent)}.bg-info\\/15{background-color:color-mix(in srgb,var(--oh-info) 15%,transparent)}.bg-info\\/20{background-color:color-mix(in srgb,var(--oh-info) 20%,transparent)}.bg-info\\/5{background-color:color-mix(in srgb,var(--oh-info) 5%,transparent)}.bg-ok{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-ok) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ok\\/10{background-color:color-mix(in srgb,var(--oh-ok) 10%,transparent)}.bg-primary{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-secondary{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-subtle) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-transparent{background-color:transparent}.bg-warn{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-warn) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-warn\\/10{background-color:color-mix(in srgb,var(--oh-warn) 10%,transparent)}.bg-warn\\/15{background-color:color-mix(in srgb,var(--oh-warn) 15%,transparent)}.bg-warn\\/20{background-color:color-mix(in srgb,var(--oh-warn) 20%,transparent)}.bg-warn\\/5{background-color:color-mix(in srgb,var(--oh-warn) 5%,transparent)}.bg-white{--tw-bg-opacity: 1;background-color:rgb(255 255 255 / var(--tw-bg-opacity, 1))}.bg-gradient-to-br{background-image:linear-gradient(to bottom right,var(--tw-gradient-stops))}.from-warn\\/10{--tw-gradient-from: color-mix(in srgb, var(--oh-warn) 10% , transparent) var(--tw-gradient-from-position);--tw-gradient-to: rgb(255 255 255 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.via-ha-card{--tw-gradient-to: color-mix(in srgb, var(--ha-card) 0% , transparent) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), color-mix(in srgb, var(--ha-card) 100% , transparent) var(--tw-gradient-via-position), var(--tw-gradient-to)}.to-ha-card{--tw-gradient-to: color-mix(in srgb, var(--ha-card) 100% , transparent) var(--tw-gradient-to-position)}.stroke-ha-divider{stroke:color-mix(in srgb,var(--ha-divider) 100%,transparent)}.stroke-ha-primary{stroke:color-mix(in srgb,var(--ha-primary) 100%,transparent)}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1{padding:.25rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-2\\.5{padding:.625rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-6{padding-left:1.5rem;padding-right:1.5rem}.px-8{padding-left:2rem;padding-right:2rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-12{padding-top:3rem;padding-bottom:3rem}.py-16{padding-top:4rem;padding-bottom:4rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-2\\.5{padding-top:.625rem;padding-bottom:.625rem}.py-24{padding-top:6rem;padding-bottom:6rem}.py-3{padding-top:.75rem;padding-bottom:.75rem}.py-4{padding-top:1rem;padding-bottom:1rem}.py-6{padding-top:1.5rem;padding-bottom:1.5rem}.py-8{padding-top:2rem;padding-bottom:2rem}.pb-1{padding-bottom:.25rem}.pb-2{padding-bottom:.5rem}.pb-24{padding-bottom:6rem}.pb-3{padding-bottom:.75rem}.pl-1{padding-left:.25rem}.pl-10{padding-left:2.5rem}.pl-3{padding-left:.75rem}.pl-5{padding-left:1.25rem}.pl-7{padding-left:1.75rem}.pr-1{padding-right:.25rem}.pr-2{padding-right:.5rem}.pr-3{padding-right:.75rem}.pr-6{padding-right:1.5rem}.pr-8{padding-right:2rem}.pt-0{padding-top:0}.pt-0\\.5{padding-top:.125rem}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.pt-4{padding-top:1rem}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.font-sans{font-family:var(--oh-font)}.text-\\[11\\.5px\\]{font-size:11.5px}.text-base{font-size:16px;line-height:24px}.text-lg{font-size:20px;line-height:28px}.text-sm{font-size:14px;line-height:20px}.text-xs{font-size:12px;line-height:16px}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.capitalize{text-transform:capitalize}.normal-case{text-transform:none}.italic{font-style:italic}.tabular-nums{--tw-numeric-spacing: tabular-nums;font-variant-numeric:var(--tw-ordinal) var(--tw-slashed-zero) var(--tw-numeric-figure) var(--tw-numeric-spacing) var(--tw-numeric-fraction)}.leading-none{line-height:1}.leading-relaxed{line-height:1.625}.leading-tight{line-height:1.25}.tracking-normal{letter-spacing:0em}.tracking-tight{letter-spacing:-.025em}.tracking-wider{letter-spacing:.05em}.tracking-widest{letter-spacing:.1em}.text-card-foreground{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-destructive-foreground{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.text-fault{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-fault) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-fault\\/60{color:color-mix(in srgb,var(--oh-fault) 60%,transparent)}.text-fault\\/80{color:color-mix(in srgb,var(--oh-fault) 80%,transparent)}.text-foreground{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-ha-muted{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-ha-muted\\/50{color:color-mix(in srgb,var(--ha-text-secondary) 50%,transparent)}.text-ha-muted\\/60{color:color-mix(in srgb,var(--ha-text-secondary) 60%,transparent)}.text-ha-muted\\/70{color:color-mix(in srgb,var(--ha-text-secondary) 70%,transparent)}.text-ha-muted\\/80{color:color-mix(in srgb,var(--ha-text-secondary) 80%,transparent)}.text-ha-primary{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-ha-text{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-info{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-info) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-muted-foreground{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-ok{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-ok) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-primary{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-primary-foreground{color:var(--text-primary-color, #ffffff)}.text-secondary-foreground{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-200{--tw-text-opacity: 1;color:rgb(226 232 240 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-warn{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-warn) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline{text-decoration-line:underline}.underline-offset-2{text-underline-offset:2px}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.accent-\\[var\\(--ha-primary\\)\\]{accent-color:var(--ha-primary)}.opacity-25{opacity:.25}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-75{opacity:.75}.opacity-80{opacity:.8}.opacity-90{opacity:.9}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[0_0_0_4px_color-mix\\(in_srgb\\,var\\(--ha-primary\\)_15\\%\\,transparent\\)\\]{--tw-shadow: 0 0 0 4px color-mix(in srgb,var(--ha-primary) 15%,transparent);--tw-shadow-colored: 0 0 0 4px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-inner{--tw-shadow: inset 0 2px 4px 0 rgb(0 0 0 / .05);--tw-shadow-colored: inset 0 2px 4px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-lg{--tw-shadow: 0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1);--tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[var\\(--ha-shadow\\)\\]{--tw-shadow-color: var(--ha-shadow);--tw-shadow: var(--tw-shadow-colored)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.ring{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(3px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-0{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(0px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-2{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-ha-card{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-card) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-100{transition-duration:.1s}.duration-150{transition-duration:.15s}.duration-300{transition-duration:.3s}.ease-in-out{transition-timing-function:cubic-bezier(.4,0,.2,1)}@keyframes enter{0%{opacity:var(--tw-enter-opacity, 1);transform:translate3d(var(--tw-enter-translate-x, 0),var(--tw-enter-translate-y, 0),0) scale3d(var(--tw-enter-scale, 1),var(--tw-enter-scale, 1),var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity, 1);transform:translate3d(var(--tw-exit-translate-x, 0),var(--tw-exit-translate-y, 0),0) scale3d(var(--tw-exit-scale, 1),var(--tw-exit-scale, 1),var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))}}.animate-in{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.fade-in{--tw-enter-opacity: 0}.zoom-in-95{--tw-enter-scale: .95}.duration-100{animation-duration:.1s}.duration-150{animation-duration:.15s}.duration-300{animation-duration:.3s}.ease-in-out{animation-timing-function:cubic-bezier(.4,0,.2,1)}.running{animation-play-state:running}.paused{animation-play-state:paused}.\\[column-gap\\:40px\\]{-moz-column-gap:40px;column-gap:40px}.\\[column-width\\:340px\\]{-moz-column-width:340px;column-width:340px}.\\[contain-intrinsic-size\\:auto_15px\\]{contain-intrinsic-size:auto 15px}.\\[contain\\:layout_paint_style\\]{contain:layout paint style}.\\[content-visibility\\:auto\\]{content-visibility:auto}.\\[scrollbar-width\\:none\\]{scrollbar-width:none}:host{display:block;box-sizing:border-box}:host(openhvac-panel){display:flex;flex-direction:column;width:100%;height:100%;height:100dvh;overflow:hidden;box-sizing:border-box}:host(openhvac-card){display:block;width:100%;box-sizing:border-box}:host,:root,.ha-react-app-root,.ha-react-portal-root,.openhvac-scope,#ha-portal-root{--radius: var(--ha-card-border-radius, 12px);--ha-bg: var(--primary-background-color, #fafafa);--ha-card: var(--card-background-color, var(--ha-card-background, #ffffff));--ha-card-subtle: var(--secondary-background-color, #e5e5e5);--ha-card-border: var(--ha-card-border-color, var(--divider-color, rgba(0, 0, 0, .12)));--ha-divider: var(--divider-color, rgba(0, 0, 0, .12));--ha-primary: var(--primary-color, #03a9f4);--ha-brand: #0ea5e9;--ha-text-primary: var(--primary-text-color, #212121);--ha-text-secondary: var(--secondary-text-color, #727272);--ha-header-bg: var(--app-header-background-color, var(--ha-primary));--ha-header-text: var(--app-header-text-color, var(--text-primary-color, #ffffff));--ha-shadow: var(--ha-card-box-shadow, none);--oh-ok: var(--success-color, #43a047);--oh-warn: var(--warning-color, #ffa600);--oh-fault: var(--error-color, #db4437);--oh-info: var(--info-color, #039be5);--ha-success: var(--oh-ok);--ha-warning: var(--oh-warn);--ha-error: var(--oh-fault);font-size:14px;line-height:1.5;--oh-font: Roboto, "Noto", -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Arial, sans-serif;font-family:var(--oh-font);color:var(--ha-text-primary);background-color:var(--ha-bg);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.ha-react-app-root{width:100%;min-height:100%;box-sizing:border-box}:host(openhvac-panel) .ha-react-app-root{height:100%;display:flex;flex-direction:column;overflow:hidden}*,*:before,*:after{box-sizing:border-box}:host,.ha-react-app-root,main{scrollbar-width:thin;scrollbar-color:var(--ha-divider) transparent}.font-terminal{font-family:ui-monospace,SFMono-Regular,SF Mono,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:"liga" 0,"calt" 0;letter-spacing:-.01em}::-webkit-scrollbar{width:8px;height:8px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:var(--ha-divider);border-radius:4px}::-webkit-scrollbar-thumb:hover{background:var(--ha-text-secondary)}.prose-ha{color:var(--ha-text-primary);line-height:1.6}.prose-ha h1{font-size:.95rem;font-weight:700;color:var(--ha-text-primary);margin-bottom:.5rem}.prose-ha h2{font-size:.85rem;font-weight:700;color:var(--ha-primary);margin-top:.75rem;margin-bottom:.35rem}.prose-ha h3{font-size:.8rem;font-weight:600;color:var(--ha-text-primary);margin-top:.5rem;margin-bottom:.25rem}.prose-ha p{margin-bottom:.5rem;color:var(--ha-text-secondary);font-size:.75rem}.prose-ha ul{list-style-type:disc;padding-left:1.25rem;margin-bottom:.5rem;display:flex;flex-direction:column;gap:.25rem}.prose-ha li{font-size:.75rem;color:var(--ha-text-secondary)}.prose-ha code{padding:.15rem .35rem;border-radius:.25rem;background:var(--ha-card-subtle);color:var(--oh-warn);font-family:monospace;font-size:.75rem}.prose-ha pre{padding:.75rem;border-radius:.5rem;background:var(--ha-card-subtle);border:1px solid var(--ha-card-border);overflow-x:auto;margin:.5rem 0;font-family:monospace;font-size:.75rem}.prose-ha a{color:var(--ha-primary);text-decoration:underline}.prose-ha strong{color:var(--ha-text-primary);font-weight:600}[data-device-offline=true] button:not(.allow-offline),[data-device-offline=true] [role=button]:not(.allow-offline),[data-device-offline=true] input,[data-device-offline=true] select{pointer-events:none;opacity:.5}@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.01ms!important;transition-duration:.01ms!important}}@keyframes presence-ring{0%{box-shadow:0 0 color-mix(in srgb,currentColor 55%,transparent)}70%{box-shadow:0 0 0 7px transparent}to{box-shadow:0 0 0 0 transparent}}.presence-dot[data-pulse=slow]{animation:presence-ring 2.4s ease-out infinite}.presence-dot[data-pulse=fast]{animation:presence-ring 1s ease-out infinite}[data-resizing=true]{box-shadow:none!important;-webkit-user-select:none;-moz-user-select:none;user-select:none}[data-resizing=true] *:not([data-edge]){pointer-events:none;transition:none!important}.placeholder\\:text-ha-muted::-moz-placeholder{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.placeholder\\:text-ha-muted::placeholder{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.placeholder\\:text-ha-muted\\/60::-moz-placeholder{color:color-mix(in srgb,var(--ha-text-secondary) 60%,transparent)}.placeholder\\:text-ha-muted\\/60::placeholder{color:color-mix(in srgb,var(--ha-text-secondary) 60%,transparent)}.hover\\:border-ha-border\\/80:hover{border-color:color-mix(in srgb,var(--ha-card-border) 80%,transparent)}.hover\\:border-ha-primary:hover{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.hover\\:border-ha-primary\\/60:hover{border-color:color-mix(in srgb,var(--ha-primary) 60%,transparent)}.hover\\:bg-\\[color-mix\\(in_srgb\\,currentColor_12\\%\\,transparent\\)\\]:hover{background-color:color-mix(in srgb,currentColor 12%,transparent)}.hover\\:bg-destructive\\/80:hover{background-color:color-mix(in srgb,var(--oh-fault) 80%,transparent)}.hover\\:bg-destructive\\/90:hover{background-color:color-mix(in srgb,var(--oh-fault) 90%,transparent)}.hover\\:bg-fault\\/30:hover{background-color:color-mix(in srgb,var(--oh-fault) 30%,transparent)}.hover\\:bg-fault\\/90:hover{background-color:color-mix(in srgb,var(--oh-fault) 90%,transparent)}.hover\\:bg-ha-border:hover{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.hover\\:bg-ha-border\\/60:hover{background-color:color-mix(in srgb,var(--ha-card-border) 60%,transparent)}.hover\\:bg-ha-card-subtle:hover{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-subtle) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.hover\\:bg-ha-card-subtle\\/40:hover{background-color:color-mix(in srgb,var(--ha-card-subtle) 40%,transparent)}.hover\\:bg-ha-card-subtle\\/50:hover{background-color:color-mix(in srgb,var(--ha-card-subtle) 50%,transparent)}.hover\\:bg-info\\/90:hover{background-color:color-mix(in srgb,var(--oh-info) 90%,transparent)}.hover\\:bg-ok:hover{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-ok) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.hover\\:bg-primary\\/80:hover{background-color:color-mix(in srgb,var(--ha-primary) 80%,transparent)}.hover\\:bg-primary\\/90:hover{background-color:color-mix(in srgb,var(--ha-primary) 90%,transparent)}.hover\\:bg-secondary\\/80:hover{background-color:color-mix(in srgb,var(--ha-card-subtle) 80%,transparent)}.hover\\:bg-warn\\/90:hover{background-color:color-mix(in srgb,var(--oh-warn) 90%,transparent)}.hover\\:text-fault:hover{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-fault) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.hover\\:text-ha-text:hover{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.hover\\:text-info:hover{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-info) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:opacity-90:hover{opacity:.9}.focus\\:border-ha-primary:focus{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-1:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-ha-primary:focus{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus\\:ring-ha-primary\\/30:focus{--tw-ring-color: color-mix(in srgb, var(--ha-primary) 30% , transparent)}.focus\\:ring-info:focus{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--oh-info) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus\\:ring-ring:focus{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-1:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-2:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ha-primary:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus-visible\\:ring-offset-1:focus-visible{--tw-ring-offset-width: 1px}.focus-visible\\:ring-offset-ha-card:focus-visible{--tw-ring-offset-color: color-mix(in srgb, var(--ha-card) 100% , transparent)}.active\\:bg-fault\\/40:active{background-color:color-mix(in srgb,var(--oh-fault) 40%,transparent)}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-default:disabled{cursor:default}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-40:disabled{opacity:.4}.disabled\\:opacity-50:disabled{opacity:.5}.disabled\\:opacity-60:disabled{opacity:.6}.disabled\\:hover\\:border-ha-border:hover:disabled{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.disabled\\:hover\\:bg-transparent:hover:disabled{background-color:transparent}.has-\\[\\:focus-visible\\]\\:ring-2:has(:focus-visible){--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.has-\\[\\:focus-visible\\]\\:ring-ha-primary:has(:focus-visible){--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}@media(min-width:640px){.sm\\:right-4{right:1rem}.sm\\:top-4{top:1rem}.sm\\:mt-0{margin-top:0}.sm\\:line-clamp-none{overflow:visible;display:block;-webkit-box-orient:horizontal;-webkit-line-clamp:none}.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:flex{display:flex}.sm\\:h-10{height:2.5rem}.sm\\:h-8{height:2rem}.sm\\:max-h-\\[56vh\\]{max-height:56vh}.sm\\:min-h-\\[360px\\]{min-height:360px}.sm\\:w-10{width:2.5rem}.sm\\:min-w-\\[200px\\]{min-width:200px}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:gap-1\\.5{gap:.375rem}.sm\\:gap-2{gap:.5rem}.sm\\:gap-3{gap:.75rem}.sm\\:gap-4{gap:1rem}.sm\\:space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:divide-x>:not([hidden])~:not([hidden]){--tw-divide-x-reverse: 0;border-right-width:calc(1px * var(--tw-divide-x-reverse));border-left-width:calc(1px * calc(1 - var(--tw-divide-x-reverse)))}.sm\\:divide-y-0>:not([hidden])~:not([hidden]){--tw-divide-y-reverse: 0;border-top-width:calc(0px * calc(1 - var(--tw-divide-y-reverse)));border-bottom-width:calc(0px * var(--tw-divide-y-reverse))}.sm\\:self-center{align-self:center}.sm\\:rounded-xl{border-radius:.75rem}.sm\\:p-3{padding:.75rem}.sm\\:p-4{padding:1rem}.sm\\:p-6{padding:1.5rem}.sm\\:p-\\[18px\\]{padding:18px}.sm\\:px-2\\.5{padding-left:.625rem;padding-right:.625rem}.sm\\:px-4{padding-left:1rem;padding-right:1rem}.sm\\:py-16{padding-top:4rem;padding-bottom:4rem}.sm\\:py-3\\.5{padding-top:.875rem;padding-bottom:.875rem}.sm\\:pb-4{padding-bottom:1rem}.sm\\:pr-4{padding-right:1rem}.sm\\:pt-3{padding-top:.75rem}.sm\\:text-left{text-align:left}.sm\\:text-\\[12px\\]{font-size:12px}.sm\\:text-base{font-size:16px;line-height:24px}.sm\\:text-sm{font-size:14px;line-height:20px}.sm\\:text-xs{font-size:12px;line-height:16px}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:p-6{padding:1.5rem}}@media(min-width:1024px){.lg\\:inline{display:inline}}.\\[\\&\\:\\:-webkit-scrollbar\\]\\:hidden::-webkit-scrollbar{display:none}', iu = $i({
  component: ru,
  styles: nu,
  onHassChange: (e) => x.getState().setHass(e)
});
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", iu);
} catch {
}
export {
  Ti as HassErrorBoundary,
  iu as OpenHVACPanel,
  Er as PortalContext,
  Hi as PortalProvider,
  Vi as adoptStylesheet,
  Mi as createAdoptedStylesheet,
  $i as createHassElement,
  Si as usePortalContainer
};
