var T, ir, re, it, Ie, lr, Be, cr, xt, lt, dr, Qe = Symbol.for("pv"), qe = {}, We = [], fa = /^m(i|n|o|s|text|space)$/, Ye = Array.isArray, Xe = We.slice, ae = Object.assign;
function de(e) {
  e && e.parentNode && e.remove();
}
function ee(e, r, a) {
  var o, n, s, i = {}, l = arguments.length;
  for (s in r) s == "key" ? o = r[s] : s == "ref" && typeof e != "function" ? n = r[s] : i[s] = r[s];
  return l > 2 && (i.children = l > 3 ? Xe.call(arguments, 2) : a), me(e, i, o, n, null);
}
function ba(e, r, a) {
  var o, n, s, i = ae({}, e.props), l = arguments.length;
  for (s in r) s == "key" ? o = r[s] : s == "ref" && typeof e.type != "function" ? n = r[s] : i[s] = r[s];
  return l > 2 && (i.children = l > 3 ? Xe.call(arguments, 2) : a), me(e.type, i, o !== void 0 ? o : e.key, n !== void 0 ? n : e.ref, null);
}
function me(e, r, a, o, n) {
  var s = { type: e, props: r, key: a, ref: o, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: Qe, __v: n || ++ir, __i: -1, __u: 0 };
  return !n && T.vnode && T.vnode(s), s;
}
function ga() {
  return { current: null };
}
function D(e) {
  return e.children;
}
function Y(e, r) {
  this.props = e, this.context = r, this.__g = 0;
}
function ne(e, r) {
  if (r == null) return e.__ && ne(e.__, e.__i + 1);
  for (var a; r < e.__k.length; r++) if ((a = e.__k[r]) && a.__e) return a.__e;
  return typeof e.type != "function" || e.props.__P ? null : ne(e);
}
function _a(e) {
  var r, a = e.__v, o = a.__e, n = [], s = [], i = e.__P;
  i && ((r = ae({ constructor: Qe }, a)).__v = a.__v + 1, T.vnode && T.vnode(r), vt(i, r, a, e.__n, i.namespaceURI, 32 & a.__u ? [o] : null, n, o || ne(a), 32 & a.__u, s), r.__v = a.__v, r.__.__k[r.__i] = r, br(n, r, s), a.__ = a.__e = null, r.__e != o && mr(r));
}
function mr(e) {
  if ((e = e.__) && e.__c && !e.props.__P) return e.__e = null, e.__k.some(function(r) {
    return r && (e.__e = r.__e);
  }), mr(e);
}
function ct(e) {
  (8 & e.__g || (e.__g |= 8, re.push(e), Ie++)) && it == T.debounceRendering || ((it = T.debounceRendering) || queueMicrotask)(hr);
}
function hr() {
  try {
    for (var e, r = 1; re.length; ) re.length > r && re.sort(lr), e = re.shift(), r = re.length, 8 & e.__g && _a(e);
  } finally {
    (Ie = re.length) && (it || queueMicrotask)(hr);
  }
}
function ur(e, r, a, o, n, s, i, l, c, d, m) {
  var u, b, h, f, g, _, C = o.__k || We, y = r.length;
  for (c = xa(a, r, C, c, y), u = 0; u < y; u++) (h = a.__k[u]) != null && (b = ~h.__i && C[h.__i] || qe, h.__i = u, _ = vt(e, h, b, n, s, i, l, c, d, m), f = h.__e, (b.ref != h.ref || 8 & b.__u) && (b.ref && yt(b.ref, null, h, b), h.ref && m.push(h.ref, h.__c || f, h)), g = g || f, 4 & h.__u ? (c = pr(h, c, e, !b.__v), b.__e && (b.__e = null)) : typeof h.type == "function" && _ !== void 0 ? c = _ : f && (c = f.nextSibling), h.__u &= -21);
  return a.__e = g, c;
}
function xa(e, r, a, o, n) {
  var s, i, l, c, d, m, u, b, h, f = a.length, g = f, _ = 0, C = 0, y = e.__k = Array(n);
  for (s = 0; s < n; s++) (i = r[s]) != null && typeof i != "boolean" && typeof i != "function" ? (typeof i != "object" || i.constructor === String ? i = y[s] = me(null, i) : Ye(i) ? i = y[s] = me(D, { children: i }) : i.constructor === Qe && i.__b ? i = y[s] = me(i.type, i.props, i.key, i.ref, i.__v) : y[s] = i, c = s + _, i.__ = e, i.__b = e.__b + 1, l = null, ~(d = i.__i = va(i, a, c, g)) && (g--, (l = a[d]) && (l.__u |= 2)), l && l.__v ? (i.__u |= 16, d == c - 1 ? _-- : d == c + 1 ? _++ : d != c && (d > c ? _-- : _++, C = 1)) : (~d || (n > f ? _-- : n < f && _++), typeof i.type != "function" && (i.__u |= 4))) : y[s] = null;
  if (C) {
    for (m = [], u = [], s = 0; s < n; s++) if ((i = y[s]) && 16 & i.__u) {
      for (_ = 0, b = m.length; _ < b; ) m[h = _ + b >> 1] < i.__i ? _ = h + 1 : b = h;
      m[_] = i.__i, u[s] = _ + 1;
    }
    for (_ = m.length; s--; ) u[s] && (u[s] == _ ? _-- : y[s].__u |= 4);
  }
  if (g) for (s = 0; s < f; s++) !(l = a[s]) || 2 & l.__u || (l.__e == o && (o = ne(l)), wt(l, l));
  return o;
}
function pr(e, r, a, o) {
  var n, s, i, l;
  if (typeof e.type == "function") {
    if (e.props.__P) return r;
    if (n = e.__k) for (s = 0; s < n.length; s++) n[s] && (n[s].__ = e, r = pr(n[s], r, a, !1));
    return r;
  }
  for (r && !r.parentNode && (r = ne(e)) && !r.parentNode && (r = null), i = e.__e, l = r; l && l.nodeType == 8; ) l = l.nextSibling;
  for (i != l && (!o && a.moveBefore && i.parentNode ? a.moveBefore(i, r) : a.insertBefore(i, r || null)), r = i; (r = r && r.nextSibling) && r.nodeType == 8 && !r.data.startsWith("$s"); ) ;
  return r;
}
function he(e, r) {
  return r = r || [], e != null && typeof e != "boolean" && (Ye(e) ? e.some(function(a) {
    he(a, r);
  }) : r.push(e)), r;
}
function va(e, r, a, o) {
  var n, s = e.key, i = e.type, l = r[a], c = l && !(2 & l.__u);
  if (l === null && s == null || c && s == l.key && i == l.type) return a;
  if (o > (c ? 1 : 0)) {
    for (n = a - 1; n >= 0; n--) if ((l = r[n]) && !(2 & l.__u) && s == l.key && i == l.type) return n;
    for (n = a + 1; n < r.length; n++) if ((l = r[n]) && !(2 & l.__u) && s == l.key && i == l.type) return n;
  }
  return -1;
}
function Dt(e, r, a) {
  a == null && (a = ""), r[0] == "-" ? e.setProperty(r, a) : e[r] = a;
}
function Ee(e, r, a, o, n) {
  var s, i;
  if (r == "style") if (typeof a == "string") e.style.cssText = a;
  else {
    if (typeof o == "string" && (e.style.cssText = o = ""), o) for (r in o) a && r in a || Dt(e.style, r);
    if (a) for (r in a) o && a[r] == o[r] || Dt(e.style, r, a[r]);
  }
  else if (r[0] == "o" && r[1] == "n") typeof a != "function" && (a = null), typeof o != "function" && (o = null), (e.__e || (e.__e = {}))[r] = a, a && o || (i = lt[r] || (lt[r] = ya(r)), (e.__a || (e.__a = {}))[r] = xt, s = r != (r = r.replace(cr, "$1")), (r = r.slice(2))[0] < "a" && (r = r.toLowerCase()), a ? e.addEventListener(r, i, s) : e.removeEventListener(r, i, s));
  else {
    if (n == "http://www.w3.org/2000/svg") r = r.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
    else if (r != "width" && r != "height" && r != "href" && r != "list" && r != "form" && r != "tabIndex" && r != "download" && r != "rowSpan" && r != "colSpan" && r != "role" && r != "popover" && r in e) try {
      return void (e[r] = a ?? "");
    } catch {
    }
    if (typeof a == "function") return;
    a == null || a === !1 && r[4] != "-" ? e.removeAttribute(r) : e.setAttribute(r, r == "popover" && a == 1 ? "" : a);
  }
}
function ya(e) {
  return function(r) {
    var a = this.__e;
    if (a) {
      if (a = a[e], r[Be] == null) r[Be] = xt++;
      else if (r[Be] < this.__a[e]) return;
      return a(T.event ? T.event(r) : r);
    }
  };
}
function vt(e, r, a, o, n, s, i, l, c, d) {
  var m, u, b, h, f, g, _, C, y, p, N, w, x, S, z, j, A, L, M = r.type;
  if (r.constructor !== Qe) return null;
  128 & a.__u && (c = 32 & a.__u, m = a.__c.__z) && (r.__u |= c, u = s = [], m.nodeType == 8 ? l = Oe(m, s) : s.push(m), l = s[0] || l), (m = T.__b) && m(r);
  e: if (typeof M == "function") {
    b = i.length;
    try {
      if (C = r.props, y = (m = M.prototype) && m.render, p = (m = M.contextType) && o[m.__c], N = m ? p ? p.props.value : m.__ : o, (h = a.__c) ? (r.__c = h, 2 & h.__g && (h.__g |= 1)) : (y ? r.__c = h = new M(C, N) : (r.__c = h = new Y(C, N), h.constructor = M, h.render = ka), p && p.sub(h), h.state || (h.state = {}), h.__n = o, h.__g |= 8, h.__h = [], h.__k = []), y && (h.__s || (h.__s = h.state), M.getDerivedStateFromProps && (h.__s == h.state && (h.__s = ae({}, h.__s)), ae(h.__s, M.getDerivedStateFromProps(C, h.__s)))), f = h.props, g = h.state, h.__v = r, a.__c) {
        if (C !== f && y && !M.getDerivedStateFromProps && h.componentWillReceiveProps && h.componentWillReceiveProps(C, N), r.__v == a.__v && !(8 & h.__g) || !(4 & h.__g) && h.shouldComponentUpdate && h.shouldComponentUpdate(C, h.__s, N) === !1) {
          r.__v != a.__v && (h.props = C, h.state = h.__s, h.__g &= -9), r.__e = a.__e, r.__k = a.__k, r.__k.some(function(F) {
            F && (F.__ = r);
          }), We.push.apply(h.__h, h.__k), h.__k = [], h.__h.length && i.push(h), l = ne(a);
          break e;
        }
        h.componentWillUpdate && h.componentWillUpdate(C, h.__s, N), y && h.componentDidUpdate && h.__h.push(function() {
          h.componentDidUpdate(f, g, _);
        });
      } else y && !M.getDerivedStateFromProps && h.componentWillMount && h.componentWillMount(), y && h.componentDidMount && h.__h.push(h.componentDidMount);
      h.context = N, h.props = C, h.__P = e, h.__g &= -5, w = T.__r, x = y ? 25 : 0;
      do
        h.__g &= -9, w && w(r), m = h.render(h.props, h.state = h.__s, h.context);
      while (8 & h.__g && ++x < 25);
      y && (We.push.apply(h.__h, h.__k), h.__k = []), h.state = h.__s, h.getChildContext && (o = ae({}, o, h.getChildContext())), y && a.__c && h.getSnapshotBeforeUpdate && (_ = h.getSnapshotBeforeUpdate(f, g)), S = m && m.type === D && m.key == null ? m.props.children : m, C.__P && (m = l, n = (e = C.__P).namespaceURI, c = s = null, a.props && a.props.__P != e && (a.__k.some(function(F) {
        F && wt(F, F);
      }), a.__k = null), l = a.__k ? ne(a, 0) : null), l = ur(e, Ye(S) ? S : [S], r, a, o, n, s, i, l, c, d), C.__P && (r.__e = null, l = m), r.__u &= -161, u && u.some(de), h.__h.length && i.push(h), 1 & h.__g && (h.__g &= -4);
    } catch (F) {
      if (i.length = b, r.__v = null, c || s) if (F && F.then) {
        if (r.__u |= 128 | c, s) {
          for (~(A = s.indexOf(l || void 0)) || (A = s.length); (L = s[A - 1]) && L.nodeType == 8; ) A--;
          for (; A < s.length; A++) if (L = s[A]) if (s[A] = null, z) {
            if (L == j) break;
          } else {
            if (L.nodeType != 8) break;
            L.data.startsWith("$s") && (j = Oe(z = L));
          }
        }
        if (!z) {
          for (; l && l.nodeType == 8 && l.nextSibling; ) l = l.nextSibling;
          z = l;
        }
        (m = Oe(z = r.__c.__z || (r.__c.__z = z))) ? (r.__e = z, l = m) : r.__e = l, l = l && l.nextSibling;
      } else s && s.some(de);
      else r.__e = a.__e;
      r.__k || (r.__k = a.__k || []), F && F.then || fr(r), T.__e(F, r, a);
    }
  } else l = r.__e = wa(a.__e, r, a, o, n, s, i, c, d, e);
  return (m = T.diffed) && m(r), l;
}
function Oe(e, r) {
  if (e && e.nodeType == 8 && e.data.startsWith("$s")) for (var a = 1; e = e.nextSibling; ) {
    if (e.nodeType == 8) {
      if (e.data.startsWith("$s")) a++;
      else if (e.data.startsWith("/$s") && !--a) return e;
    }
    r && r.push(e);
  }
}
function fr(e) {
  e && (e.__c && (e.__c.__g |= 4), e.__k && e.__k.some(fr));
}
function br(e, r, a) {
  for (var o = 0; o < a.length; ) yt(a[o++], a[o++], a[o++]);
  T.__c && T.__c(r, e), e.some(function(n) {
    try {
      e = n.__h, n.__h = [], e.some(function(s) {
        s.call(n);
      });
    } catch (s) {
      T.__e(s, n.__v);
    }
  });
}
function wa(e, r, a, o, n, s, i, l, c, d) {
  var m, u, b, h, f, g, _, C, y = a.props || qe, p = r.props, N = r.type;
  if (N == "svg" ? n = "http://www.w3.org/2000/svg" : N == "math" ? n = "http://www.w3.org/1998/Math/MathML" : n || (n = "http://www.w3.org/1999/xhtml"), s) {
    for (m = 0; m < s.length; m++) if ((f = s[m]) && (N ? f.localName == N : f.nodeType == 3)) {
      e = f, s[m] = null;
      break;
    }
  }
  if (!e) {
    if (C = d.ownerDocument || document, !N) return C.createTextNode(p);
    e = C.createElementNS(n, N, p.is ? p : d), l && (T.__m && T.__m(r, s), l = !1), s = null;
  }
  if (N) {
    if (d = N == "template" && e.content || e, s = N == "textarea" && p.defaultValue != null ? null : s && Xe.call(d.childNodes), !l && s) for (y = {}, m = 0; m < e.attributes.length; m++) y[(f = e.attributes[m]).name] = f.value;
    for (m in y) f = y[m], m == "dangerouslySetInnerHTML" ? b = f : m == "children" || m in p || m == "value" && "defaultValue" in p || m == "checked" && "defaultChecked" in p || Ee(e, m, null, f, n);
    for (m in p) f = p[m], m == "children" ? h = f : m == "dangerouslySetInnerHTML" ? u = f : m == "value" ? g = f : m == "checked" ? _ = f : l && typeof f != "function" || y[m] === f || Ee(e, m, f, y[m], n);
    u ? (l || b && (u.__html == b.__html || u.__html == e.innerHTML) || (e.innerHTML = u.__html), r.__k = []) : (b && (e.textContent = ""), (N == "foreignObject" || n == "http://www.w3.org/1998/Math/MathML" && fa.test(N)) && (n = "http://www.w3.org/1999/xhtml"), ur(d, Ye(h) ? h : [h], r, a, o, n, s, i, s ? s[0] : a.__k && ne(a, 0), l, c), s && s.some(de)), l && N != "textarea" || (m = "value", N == "progress" && g == null ? e.removeAttribute(m) : g == null || g === e[m] && (N != "progress" || g) || Ee(e, m, g, y[m], n), m = "checked", _ != null && _ != e[m] && Ee(e, m, _, y[m], n));
  } else y === p || l && e.data == p || (e.data = p);
  return e;
}
function yt(e, r, a, o) {
  try {
    typeof e == "function" ? r ? r.__x = e(r) || 1 : o && (o = o.__c || o.__e) && (r = o.__x) && (o.__x = null, typeof r == "function" ? r() : e(null)) : e.current = r;
  } catch (n) {
    T.__e(n, a);
  }
}
function wt(e, r, a) {
  var o, n, s, i;
  if (T.unmount && T.unmount(e), !(o = e.ref) || o.current && o.current != e.__e || yt(o, null, r, e), o = e.__c) {
    if (o.componentWillUnmount) try {
      o.componentWillUnmount();
    } catch (l) {
      T.__e(l, r);
    }
    o.__P = o.__n = null;
  }
  if (o = e.__k) for (i = 0; i < o.length; i++) o[i] && wt(o[i], r, typeof e.type != "function" || a && !e.props.__P);
  !a && (o = e.__c) && (o = o.__z) && (n = Oe(o, s = [])) && (o == e.__e && s.some(de), de(n), de(o)), a || de(e.__e), e.__e = e.__c = e.__ = null;
}
function ka(e, r, a) {
  return this.constructor(e, a);
}
function kt(e, r) {
  var a, o, n, s;
  T.__ && T.__(e, r), r.nodeType == 9 && (r = r.documentElement), o = (a = e && 32 & e.__u) ? null : r.__k, r.__k = me(D, { children: [e] }), n = [], s = [], vt(r, r.__k, o || qe, qe, r.namespaceURI, o ? null : r.firstChild ? Xe.call(r.childNodes) : null, n, o ? o.__e : r.firstChild, a, s), br(n, r.__k, s), r.__k.props.children = null;
}
function Na(e, r) {
  e && typeof e == "object" && (e.__u |= 32), kt(e, r);
}
function Je(e) {
  function r(a) {
    var o, n;
    return this.getChildContext || (o = /* @__PURE__ */ new Set(), (n = {})[r.__c] = this, this.getChildContext = function() {
      return n;
    }, this.shouldComponentUpdate = function(s) {
      this.props.value != s.value && o.forEach(function(i) {
        i.__g |= 4, ct(i);
      });
    }, this.sub = function(s) {
      o.add(s);
      var i = s.componentWillUnmount;
      s.componentWillUnmount = function() {
        o.delete(s), i && i.call(s);
      };
    }), a.children;
  }
  return r.__c = "__cC" + dr++, r.__ = e, r.Provider = (r.Consumer = function(a, o) {
    return a.children(o);
  }).contextType = r, r;
}
function Ca(e) {
  return e.children;
}
function Sa(e, r) {
  return me(Ca, { __P: r, children: e });
}
T = { __e: function(e, r, a, o) {
  for (var n, s, i; r = r.__; ) if ((n = r.__c) && !(1 & n.__g)) {
    n.__g |= 4;
    try {
      if ((i = (s = n.constructor) && s.getDerivedStateFromError) && n.setState(s.getDerivedStateFromError(e)), n.componentDidCatch && (n.componentDidCatch(e, o || {}), i = 1), i && 8 & n.__g) return void (n.__g |= 2);
    } catch (l) {
      e = l;
    }
  }
  throw Ie = 0, e;
} }, ir = 0, Y.prototype.setState = function(e, r) {
  var a = this.__s;
  a && a != this.state || (a = this.__s = ae({}, this.state)), typeof e == "function" && (e = e(ae({}, a), this.props)), e && (ae(a, e), this.__v && (r && this.__k.push(r), ct(this)));
}, Y.prototype.forceUpdate = function(e) {
  this.__v && (this.__g |= 4, e && this.__h.push(e), ct(this));
}, Y.prototype.render = D, re = [], Ie = 0, lr = function(e, r) {
  return e.__v.__b - r.__v.__b;
}, Be = Symbol(), cr = /(PointerCapture)$|Capture$/i, xt = 0, lt = {}, dr = 0;
var $a = Symbol.for("pv"), Aa = 0;
function t(e, r, a, o, n, s) {
  r || (r = {});
  var i, l, c = r;
  if ("ref" in c && typeof e != "function") for (l in c = {}, r) l == "ref" ? i = r[l] : c[l] = r[l];
  var d = { type: e, props: c, key: a, ref: i, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: $a, __v: --Aa, __i: -1, __u: 0 };
  return T.vnode && T.vnode(d), d;
}
var oe, O, ot, Ht, dt = Object.is, ve = 0, gr = [], mt = [], B = T, Rt = B.__b, Et = B.__r, jt = B.diffed, Bt = B.__c, Ot = B.unmount, Ut = B.__;
function we(e, r) {
  B.__h && B.__h(O, e, ve || r), ve = 0;
  var a = O.__H || (O.__H = { __: [], __h: [] });
  return e >= a.__.length && a.__.push({}), a.__[e];
}
function E(e) {
  return ve = 1, Nt(yr, e);
}
function Nt(e, r, a) {
  var o = we(oe++, 2);
  if (o.t = e, !o.__c && (o.__ = [a ? a(r) : yr(void 0, r), function(s) {
    var i = (o.__N || o.__)[0], l = o.t(i, s);
    dt(i, l) || (o.__N = [l, o.__[1]], o.__c.setState({}));
  }], o.__c = O, !O.__f)) {
    O.__f = !0;
    var n = O.shouldComponentUpdate;
    O.shouldComponentUpdate = function(s, i, l) {
      var c = this.__H;
      if (!c) return !0;
      var d = !1, m = this.props != s;
      if (c.__.some(function(b) {
        b.__N && (d = !0, dt(b.__[0], b.__N[0]) || (m = !0));
      }), n) {
        var u = n.call(this, s, i, l);
        return d ? u || m : u;
      }
      return !d || m;
    };
  }
  return o.__;
}
function K(e, r) {
  var a = we(oe++, 3);
  !B.__s && Ct(a.__H, r) && (a.__P = !0, a.__ = e, a.u = r, O.__H.__h.push(a));
}
function Fe(e, r) {
  var a = we(oe++, 4);
  !B.__s && Ct(a.__H, r) && (a.__P = !1, a.__ = e, a.u = r, O.__h.push(a));
}
function ue(e) {
  return ve = 5, ie(function() {
    return { current: e };
  }, []);
}
function _r(e, r, a) {
  ve = 6, Fe(function() {
    if (typeof e == "function") {
      var o = e(r());
      return function() {
        e(null), typeof o == "function" && o();
      };
    }
    if (e) return e.current = r(), function() {
      return e.current = null;
    };
  }, a == null ? a : a.concat(e));
}
function ie(e, r) {
  var a = we(oe++, 7);
  return Ct(a.__H, r) && (a.__ = e(), a.__H = r), a.__;
}
function _e(e, r) {
  return ve = 8, ie(function() {
    return e;
  }, r);
}
function te(e) {
  var r = O.context[e.__c], a = we(oe++, 9);
  return a.c = e, r ? (a.__ == null && (a.__ = !0, r.sub(O)), r.props.value) : e.__;
}
function xr(e, r) {
  B.useDebugValue && B.useDebugValue(r ? r(e) : e);
}
function vr() {
  var e = we(oe++, 11);
  if (!e.__) {
    for (var r = O.__v; !r.__m && r.__; ) r = r.__;
    var a = r.__m || (r.__m = [0, 0]);
    e.__ = "P" + a[0] + "-" + a[1]++;
  }
  return e.__;
}
function Ma() {
  var e;
  do {
    for (; e = mt.shift(); ) try {
      Se(e);
    } catch (a) {
      B.__e(a, { __: (e = e.__P) && e.__v });
    }
    for (; e = gr.shift(); ) {
      var r = e.__H;
      if (e.__P && r) try {
        r.__h.some(Se), r.__h.some(ht), r.__h = [];
      } catch (a) {
        r.__h = [], B.__e(a, e.__v);
      }
    }
  } while (mt.length);
}
B.__b = function(e) {
  O = null, Rt && Rt(e);
}, B.__ = function(e, r) {
  e && r.__k && r.__k.__m && (e.__m = r.__k.__m), Ut && Ut(e, r);
}, B.__r = function(e) {
  Et && Et(e), oe = 0;
  var r = (O = e.__c).__H;
  r && (ot == O ? O.__h = [] : (r.__h.some(Se), r.__h.some(ht), oe = 0), r.__h = [], r.__.some(function(a) {
    a.__N && (a.__ = a.__N), a.u = a.__N = void 0;
  })), ot = O;
}, B.diffed = function(e) {
  jt && jt(e);
  var r = e.__c;
  r && r.__H && (r.__H.__h.length && qt(gr.push(r)), r.__H.__.some(function(a) {
    a.u && (a.__H = a.u);
  })), ot = O = null;
}, B.__c = function(e, r) {
  r.some(function(a) {
    try {
      a.__h.some(Se), a.__h = a.__h.filter(function(o) {
        return !o.__ || ht(o);
      });
    } catch (o) {
      a.__h = [function() {
        throw o;
      }];
    }
  }), Bt && Bt(e, r);
}, B.unmount = function(e) {
  Ot && Ot(e);
  var r, a, o = e.__c;
  o && o.__H && (o.__H.__.some(function(n) {
    try {
      if (n.__P && n.__c) {
        if (a === void 0) {
          for (a = e.__; a && (!a.__c || !a.__c.__P); ) a = a.__;
          a = a && a.__c;
        }
        n.__P = a, qt(mt.push(n));
      } else Se(n);
    } catch (s) {
      r = s;
    }
  }), o.__H = void 0, r && B.__e(r, o.__v));
};
var It = typeof requestAnimationFrame == "function";
function Fa(e) {
  var r, a = function() {
    clearTimeout(o), It && cancelAnimationFrame(r), setTimeout(e);
  }, o = setTimeout(a, 35);
  It && (r = requestAnimationFrame(a));
}
function qt(e) {
  e != 1 && Ht == B.requestAnimationFrame || ((Ht = B.requestAnimationFrame) || Fa)(Ma);
}
function Se(e) {
  var r = O, a = e.__c;
  typeof a == "function" && (e.__c = void 0, a()), O = r;
}
function ht(e) {
  var r = O;
  e.__c = e.__(), O = r;
}
function Ct(e, r) {
  return !e || e.length != r.length || r.some(function(a, o) {
    return !dt(a, e[o]);
  });
}
function yr(e, r) {
  return typeof r == "function" ? r(e) : r;
}
var Wt = function(e, r, a) {
  return e == null ? null : he(he(e).map(r.bind(a)));
}, La = { map: Wt, forEach: Wt, count: function(e) {
  return e ? he(e).length : 0;
}, only: function(e) {
  var r = he(e);
  if (r.length != 1) throw "Children.only";
  return r[0];
}, toArray: he }, Ge = Object.assign;
function ut(e, r) {
  for (var a in e) if (a != "__source" && e[a] !== r[a]) return !0;
  for (var o in r) if (o != "__source" && !(o in e)) return !0;
  return !1;
}
var Ta = /^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;
function Pa() {
  function e(r, a) {
    this.props = r, this.context = a;
  }
  return (e.prototype = new Y()).isPureReactComponent = !0, e.prototype.shouldComponentUpdate = function(r, a) {
    return ut(this.props, r) || ut(this.state, a);
  }, e;
}
var za = /* @__PURE__ */ Pa(), Va = Symbol.for("react.forward_ref");
function W(e) {
  function r(a) {
    var o = Ge({}, a);
    return delete o.ref, e(o, a.ref || null);
  }
  return r.$$typeof = Va, r.render = e, r.prototype.isReactComponent = !0, r.displayName = "ForwardRef(" + (e.displayName || e.name) + ")", r;
}
function wr(e) {
  e();
}
function kr(e) {
  return e;
}
function Nr() {
  return [!1, wr];
}
var Cr = Fe;
function Da(e) {
  var r = ue(e);
  return r.current = e, function() {
    return r.current.apply(void 0, arguments);
  };
}
function Ha(e, r) {
  function a(n) {
    var s = this.props.ref;
    return s != n.ref && s && (typeof s == "function" ? s(null) : s.current = null), r ? !r(this.props, n) || s != n.ref : ut(this.props, n);
  }
  function o(n) {
    return this.shouldComponentUpdate = a, ee(e, n);
  }
  return o.displayName = "Memo(" + (e.displayName || e.name) + ")", o.prototype.isReactComponent = !0, o.type = e, o;
}
function Sr(e, r) {
  var a = Sa(e, r);
  return a.containerInfo = r, a;
}
var ge, Ue, Gt, $r = Symbol.for("react.element"), Ra = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, Ea = /[A-Z0-9]/g, ja = typeof document < "u", Ar = /* @__PURE__ */ Fr(function(e, r, a) {
  var o = T.__s || Ue ? (a || r)() : r(), n = E({ t: { __: o, u: r } }), s = n[0].t, i = n[1];
  return Fe(function() {
    s.__ = o, s.u = r, st(s) && i({ t: s });
  }, [e, o, r]), K(function() {
    return st(s) && i({ t: s }), e(function() {
      st(s) && i({ t: s });
    });
  }, [e]), o;
});
function st(e) {
  try {
    return !Object.is(e.__, e.u());
  } catch {
    return !0;
  }
}
var Ba = function(e) {
  return /fil|che|rad/.test(e);
};
function Mr(e, r, a) {
  return r.__k == null && (r.textContent = ""), kt(e, r), typeof a == "function" && a(), e ? e.__c : null;
}
function Oa(e, r, a) {
  return Na(e, r), typeof a == "function" && a(), e ? e.__c : null;
}
Y.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
  Object.defineProperty(Y.prototype, e, { configurable: !0, get: function() {
    return this["UNSAFE_" + e];
  }, set: function(r) {
    Object.defineProperty(this, e, { configurable: !0, writable: !0, value: r });
  } });
});
var Kt = T.event;
T.event = function(e) {
  return Kt && (e = Kt(e)), e.persist = function() {
  }, e.isPropagationStopped = function() {
    return this.cancelBubble;
  }, e.isDefaultPrevented = function() {
    return this.defaultPrevented;
  }, e.nativeEvent = e;
};
var Ua = { configurable: !0, get: function() {
  return this.class;
} }, Zt = T.vnode;
function Fr(e) {
  if (!Gt) {
    Gt = !0;
    var r = T.__r;
    T.__r = function(o) {
      r && r(o), 32 & o.__u && (Ue = o), ge = o.__c;
    };
    var a = T.diffed;
    T.diffed = function(o) {
      a && a(o), ge = null, Ue == o && (Ue = null);
    };
  }
  return e;
}
T.vnode = function(e) {
  if (typeof e.type == "string") (function(o) {
    var n = o.props, s = o.type, i = {}, l = s.indexOf("-") == -1;
    for (var c in n) {
      var d = n[c];
      if (!(c == "value" && "defaultValue" in n && d == null || ja && c == "children" && s == "noscript" || c == "class" || c == "className")) {
        if (c == "style" && d && d.constructor == Object) {
          var m = void 0;
          for (var u in d) typeof d[u] != "number" || Ta.test(u) || (m || (m = d = Ge({}, d)), d[u] += "px");
        } else if (c == "defaultValue" && "value" in n && n.value == null) c = "value";
        else if (c == "download" && d === !0) d = "";
        else if (c == "translate" && d === "no") d = !1;
        else if (c[0] == "o" && c[1] == "n") {
          var b = c.toLowerCase();
          b == "ondoubleclick" ? c = "ondblclick" : b != "onchange" || s != "input" && s != "textarea" || Ba(n.type) ? b == "onfocus" ? c = "onfocusin" : b == "onblur" && (c = "onfocusout") : b = c = "oninput", b == "oninput" && i[c = b] && (c = "oninputCapture");
        } else l && Ra.test(c) ? c = c.replace(Ea, "-$&").toLowerCase() : d === null && (d = void 0);
        i[c] = d;
      }
    }
    if (s == "select") {
      var h = i.defaultValue != null ? i.defaultValue : i.multiple && Array.isArray(i.value) ? i.value : null;
      h != null && (i.value = he(n.children).forEach(function(f) {
        f.props.selected = i.multiple ? h.indexOf(f.props.value) != -1 : h == f.props.value;
      }));
    }
    n.class && !n.className ? (i.class = n.class, Object.defineProperty(i, "className", Ua)) : n.className && (i.class = i.className = n.className), o.props = i;
  })(e);
  else if (typeof e.type == "function" && ("ref" in e.props && "prototype" in e.type && e.type.prototype.render && (e.ref = e.props.ref, delete e.props.ref), e.type.defaultProps)) {
    var r = Ge({}, e.props);
    for (var a in e.type.defaultProps) r[a] === void 0 && (r[a] = e.type.defaultProps[a]);
    e.props = r;
  }
  e.ref && !("ref" in e.props) && Object.defineProperty(e.props, "ref", { value: e.ref, configurable: !0, writable: !0 }), e.$$typeof = $r, Zt && Zt(e);
};
var Lr = /* @__PURE__ */ Fr(function(e) {
  if (e.then) {
    if (e.status == "fulfilled") return e.value;
    throw e.status == "rejected" ? e.reason : (e.status || (e.status = "pending", e.then(function(o) {
      e.status = "fulfilled", e.value = o;
    }, function(o) {
      e.status = "rejected", e.reason = o;
    })), e);
  }
  var r = e.__c, a = ge.__n[r];
  return a ? (ge[r] || (ge[r] = !0, a.sub(ge)), a.props.value) : e.__;
}), Ia = { ReactCurrentDispatcher: { current: { readContext: Lr, useCallback: _e, useContext: te, useDebugValue: xr, useDeferredValue: kr, useEffect: K, useId: vr, useImperativeHandle: _r, useInsertionEffect: Cr, useLayoutEffect: Fe, useMemo: ie, useReducer: Nt, useRef: ue, useState: E, useSyncExternalStore: Ar, useTransition: Nr } } }, qa = Symbol.for("pv");
function Tr(e, r, a) {
  if (e) {
    var o = e.__c && e.__c.__H;
    o && (o.__.forEach(function(n) {
      n.__P != null && (typeof n.__c == "function" && n.__c(), n.__c = n.__H = void 0);
    }), o.__h = e.__c.__h = []), typeof e.type == "string" && (e.__u |= 8), (e = Ge({ constructor: qa }, e)).__c != null && (e.__c.__P == a && (e.__c.__P = r), e.__c.__g |= 4, e.__c = e.ref = null), e.__k = e.__k && e.__k.map(function(n) {
      return Tr(n, r, a);
    });
  }
  return e;
}
function Pr(e, r, a) {
  return e && a && (e.__v = null, e.__k = e.__k && e.__k.map(function(o) {
    return Pr(o, r, a);
  }), e.__c && e.__c.__P == r && (e.__e && a.appendChild(e.__e), e.__c.__g |= 4, e.__c.__P = a)), e;
}
function Wa() {
  function e() {
    this.__u = 0, this.i = null, this.__b = null;
  }
  return (function() {
    var r = T.__e;
    T.__e = function(o, n, s, i) {
      if (o && o.then) {
        for (var l, c = n; c = c.__; ) if ((l = c.__c) && l.__c) return s && !s.__c && (n.__c.__H = void 0), l.__c(o, n);
      }
      r(o, n, s, i);
    };
    var a = T.unmount;
    T.unmount = function(o) {
      var n = o.__c;
      n && n.__R && n.__R(), a && a(o);
    };
  })(), (e.prototype = new Y()).__c = function(r, a) {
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
          o.__v.__k[0] = Pr(d, d.__c.__P, d.__c.__O);
        }
        var m;
        for (o.setState({ __a: o.__b = null }); m = o.i.pop(); ) m.__P = l, m.forceUpdate();
      }
    };
    this.__u++ || 32 & a.__u || this.setState({ __a: this.__b = this.__v.__k[0] }), r.then(i, i);
  }, e.prototype.componentWillUnmount = function() {
    this.i = [], this.state.__a && (this.__v.__k[0] = this.state.__a);
  }, e.prototype.render = function(r, a) {
    if (this.__b) {
      if (this.__v.__k) {
        var o = document.createElement("div"), n = this.__v.__k[0].__c;
        this.__v.__k[0] = Tr(this.__b, o, n.__O = n.__P);
      }
      this.__b = null;
    }
    return [ee(D, null, a.__a ? null : r.children), a.__a && ee(D, null, r.fallback)];
  }, e;
}
var Ga = /* @__PURE__ */ Wa();
function Ka(e) {
  var r, a, o, n = null;
  function s(i) {
    if (r || (r = e()).then(function(l) {
      l && (n = l.default || l), o = !0;
    }, function(l) {
      a = l, o = !0;
    }), a) throw a;
    if (!o) throw r;
    return n ? ee(n, i) : null;
  }
  return s.displayName = "Lazy", s;
}
function Za(e) {
  return ee.bind(null, e);
}
function Ke(e) {
  return !!e && e.$$typeof === $r;
}
function Qa(e) {
  return Ke(e) && e.type == D;
}
function Ya(e) {
  return !!e && typeof e.displayName == "string" && e.displayName.indexOf("Memo(") == 0;
}
function Xa(e) {
  return Ke(e) ? ba.apply(null, arguments) : e;
}
function zr(e) {
  return !!e.__k && (kt(null, e), !0);
}
function Ja(e) {
  return e && (e.__v && e.__v.__e || e.nodeType == 1 && e) || null;
}
var en = function(e, r) {
  var a, o = T.debounceRendering;
  T.debounceRendering = function(s) {
    a = s;
  };
  try {
    var n = e(r);
    return a && a(), n;
  } finally {
    T.debounceRendering = o;
  }
};
function tn(e, r) {
  return e(r);
}
var q = { useState: E, useId: vr, useReducer: Nt, useEffect: K, useLayoutEffect: Fe, useInsertionEffect: Cr, useTransition: Nr, useDeferredValue: kr, useSyncExternalStore: Ar, useEffectEvent: Da, startTransition: wr, useRef: ue, useImperativeHandle: _r, useMemo: ie, useCallback: _e, useContext: te, use: Lr, useDebugValue: xr, version: "19.0.0", Children: La, render: Mr, hydrate: Oa, unmountComponentAtNode: zr, createPortal: Sr, createElement: ee, createContext: Je, createFactory: Za, cloneElement: Xa, createRef: ga, Fragment: D, isValidElement: Ke, isElement: Ke, isFragment: Qa, isMemo: Ya, findDOMNode: Ja, Component: Y, PureComponent: za, memo: Ha, forwardRef: W, flushSync: en, unstable_batchedUpdates: tn, StrictMode: D, Suspense: Ga, lazy: Ka, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: Ia };
function rn(e) {
  return {
    // eslint-disable-next-line
    render: function(r) {
      Mr(r, e);
    },
    // eslint-disable-next-line
    unmount: function() {
      zr(e);
    }
  };
}
const Vr = Je(null);
function an() {
  return te(Vr) ?? void 0;
}
const nn = ({ container: e, children: r }) => /* @__PURE__ */ t(Vr.Provider, { value: e, children: r });
class on extends Y {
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
function sn(e) {
  const r = new CSSStyleSheet();
  try {
    r.replaceSync(e);
  } catch (a) {
    console.warn("[HassBridge] Failed to construct CSSStyleSheet synchronously:", a);
  }
  return r;
}
function ln(e, r, a) {
  if ("adoptedStyleSheets" in e && Array.isArray(e.adoptedStyleSheets))
    e.adoptedStyleSheets = [...e.adoptedStyleSheets, r];
  else {
    const o = document.createElement("style");
    o.textContent = a, e.appendChild(o);
  }
}
function Dr(e) {
  const { component: r, styles: a, onHassChange: o, cardSize: n = 4, getStubConfig: s } = e, i = sn(a);
  class l extends HTMLElement {
    constructor() {
      super(), this._shadowRoot = this.attachShadow({ mode: "open" }), ln(this._shadowRoot, i, a), this._appContainer = document.createElement("div"), this._appContainer.className = "ha-react-app-root w-full min-h-full dark", this._portalContainer = document.createElement("div"), this._portalContainer.className = "ha-react-portal-root dark", this._shadowRoot.appendChild(this._appContainer), this._shadowRoot.appendChild(this._portalContainer);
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
      this._root || (this._root = rn(this._appContainer)), this._syncTheme(), this._render();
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
      }, m = r.displayName || r.name || "OpenHVAC";
      this._root.render(
        /* @__PURE__ */ t(on, { name: m, children: /* @__PURE__ */ t(nn, { container: this._portalContainer, children: /* @__PURE__ */ t(r, { ...d }) }) })
      );
    }
  }
  return l;
}
const Qt = (e) => {
  let r;
  const a = /* @__PURE__ */ new Set(), o = (d, m) => {
    const u = typeof d == "function" ? d(r) : d;
    if (!Object.is(u, r)) {
      const b = r;
      r = m ?? (typeof u != "object" || u === null) ? u : Object.assign({}, r, u), a.forEach((h) => h(r, b));
    }
  }, n = () => r, l = { setState: o, getState: n, getInitialState: () => c, subscribe: (d) => (a.add(d), () => a.delete(d)) }, c = r = e(o, n, l);
  return l;
}, cn = ((e) => e ? Qt(e) : Qt), dn = (e) => e;
function mn(e, r = dn) {
  const a = q.useSyncExternalStore(
    e.subscribe,
    q.useCallback(() => r(e.getState()), [e, r]),
    () => r(e.getInitialState())
  );
  return q.useDebugValue(a), a;
}
const Yt = (e) => {
  const r = cn(e), a = (o) => mn(r, o);
  return Object.assign(a, r), a;
}, hn = ((e) => e ? Yt(e) : Yt);
async function I(e, r) {
  if (!e?.connection) return null;
  try {
    return await e.connection.sendMessagePromise(r);
  } catch (a) {
    return a?.code === "unknown_command" ? console.debug(`WebSocket RPC endpoint [${r.type}] not registered on backend.`) : console.error(`WebSocket RPC failed [${r.type}]:`, a), null;
  }
}
const be = /* @__PURE__ */ new Map(), un = (e, r) => ({
  fleetNodes: [],
  unmanagedCandidates: [],
  fleetSummary: null,
  isLoading: !0,
  isRefreshing: !1,
  telemetryTimestamps: {},
  isFetchingTelemetry: {},
  isTogglingVerboseDebug: {},
  subscribeFleet: async () => {
    const { hass: a, fetchFleet: o } = r();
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
                  const u = { ...m.selectedBrands }, b = { ...m.selectedVersions };
                  for (const h of l) {
                    !u[h.node_id] && h.brand && (u[h.node_id] = h.brand);
                    const f = h.latest_version || h.installed_version;
                    !b[h.node_id] && f && (b[h.node_id] = f);
                  }
                  return {
                    fleetNodes: l,
                    unmanagedCandidates: c,
                    fleetSummary: d,
                    isLoading: !1,
                    selectedBrands: u,
                    selectedVersions: b
                  };
                });
                break;
              }
              case "ota_progress": {
                const { node_id: i, entry_id: l, in_progress: c, progress: d, status: m, state: u } = s.data, b = c === !1 || u === "completed" || u === "failed";
                e((h) => ({
                  fleetNodes: h.fleetNodes.map((f) => f.node_id === i || l && f.entry_id === l || f.clean_mac && i && i.includes(f.clean_mac) ? {
                    ...f,
                    ota_in_progress: !b && !!c,
                    ota_state: u || f.ota_state,
                    ota_progress: d,
                    status_message: m
                  } : f)
                }));
                break;
              }
              case "action_progress": {
                const { node_id: i, entry_id: l, in_progress: c, progress: d, status: m, state: u } = s.data, b = c === !1 || u === "completed" || u === "failed";
                e((h) => ({
                  fleetNodes: h.fleetNodes.map((f) => f.node_id === i || l && f.entry_id === l || f.clean_mac && i && i.includes(f.clean_mac) ? {
                    ...f,
                    action_in_progress: !b && !!c,
                    action_state: u || f.action_state,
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
    const { hass: o } = r();
    if (!o) return;
    a || e({ isLoading: !0 });
    const n = await I(o, {
      type: "linkerlabs/fleet/get_devices"
    });
    if (n) {
      const s = n.managed_nodes || [], i = n.unmanaged_candidates || [], l = n.summary || null;
      e((c) => {
        const d = { ...c.selectedBrands }, m = { ...c.selectedVersions };
        for (const u of s) {
          !d[u.node_id] && u.brand && (d[u.node_id] = u.brand);
          const b = u.latest_version || u.installed_version;
          !m[u.node_id] && b && (m[u.node_id] = b);
        }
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
    const { hass: a, fetchFleet: o } = r();
    if (a) {
      e({ isRefreshing: !0 });
      try {
        await I(a, { type: "linkerlabs/fleet/refresh" }), await I(a, { type: "linkerlabs/fleet/probe_node" }), await o(!0);
      } catch (n) {
        console.error("Fleet refresh failed:", n);
      } finally {
        e({ isRefreshing: !1 });
      }
    }
  },
  probeNode: async (a) => {
    const { hass: o, fetchFleet: n } = r();
    if (!o) return;
    const s = {
      type: "linkerlabs/fleet/probe_node"
    };
    a && (s.entry_id = a), await I(o, s), await n(!0);
  },
  restartNode: async (a) => {
    const { hass: o } = r();
    return o ? (await I(o, {
      type: "linkerlabs/fleet/restart_node",
      entry_id: a
    }))?.success ?? !1 : !1;
  },
  adoptCandidate: async (a) => {
    const { hass: o, unmanagedCandidates: n, fetchFleet: s } = r(), i = n.find(
      (c) => c.entry_id === a || c.mac === a
    );
    if (!i || !o) return !1;
    const l = await I(o, {
      type: "linkerlabs/fleet/adopt_node",
      candidate_id: i.entry_id,
      entry_id: i.entry_id,
      mac: i.mac,
      host: i.host
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  requestDiagnostics: async (a, o) => {
    const { minIntervalMs: n = 0, timeout: s = 4, subpath: i = "live" } = o || {}, l = r(), c = l.fleetNodes.find(
      (f) => f.entry_id === a || f.node_id === a
    ), d = c?.node_id || a, m = c?.entry_id || a, u = l.telemetryTimestamps[m] || l.telemetryTimestamps[d] || 0;
    if (n > 0 && Date.now() - u < n && c?.advanced_telemetry && Object.keys(c.advanced_telemetry).length > 0)
      return c.advanced_telemetry;
    const b = be.get(m) || be.get(d);
    if (b)
      return b;
    e((f) => ({
      isFetchingTelemetry: {
        ...f.isFetchingTelemetry,
        [m]: !0,
        [d]: !0
      }
    }));
    const h = (async () => {
      try {
        const { hass: f } = r(), g = new Promise((y, p) => {
          setTimeout(() => p(new Error("Telemetry request timeout")), (s + 2) * 1e3);
        }), _ = I(f, {
          type: "linkerlabs/node/request_diagnostics",
          entry_id: m,
          timeout: s,
          subpath: i
        }), C = await Promise.race([_, g]);
        if (C?.diagnostics) {
          const y = Date.now();
          return e((p) => ({
            telemetryTimestamps: {
              ...p.telemetryTimestamps,
              [m]: y,
              [d]: y
            },
            fleetNodes: p.fleetNodes.map(
              (N) => N.entry_id === m || N.node_id === d ? { ...N, advanced_telemetry: { ...N.advanced_telemetry || {}, ...C.diagnostics } } : N
            )
          })), C.diagnostics;
        }
        return null;
      } catch {
        return null;
      } finally {
        be.delete(m), be.delete(d), e((f) => ({
          isFetchingTelemetry: {
            ...f.isFetchingTelemetry,
            [m]: !1,
            [d]: !1
          }
        }));
      }
    })();
    return be.set(m, h), be.set(d, h), h;
  },
  setVerboseDebug: async (a, o) => {
    const { hass: n, fleetNodes: s } = r(), i = s.find(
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
      const d = await I(n, {
        type: "linkerlabs/node/set_verbose_debug",
        entry_id: c,
        enabled: o
      });
      return d && d.success !== void 0 ? (e((m) => ({
        fleetNodes: m.fleetNodes.map(
          (u) => u.entry_id === c || u.node_id === l ? { ...u, is_verbose_debug: d.is_verbose_debug } : u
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
    const { hass: o } = r();
    if (o)
      try {
        await I(o, {
          type: "linkerlabs/fleet/focus_node",
          node_id: a
        });
      } catch {
      }
  },
  saveNodeMetadata: async (a, o) => {
    const { hass: n } = r();
    return (await I(n, {
      type: "linkerlabs/node/save_metadata",
      entry_id: a,
      ...o
    }))?.success ? (e((i) => ({
      fleetNodes: i.fleetNodes.map(
        (l) => l.entry_id === a || l.node_id === a ? { ...l, ...o } : l
      )
    })), !0) : !1;
  }
}), pn = (e, r) => ({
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
        const c = o.toLowerCase(), d = l.brand_available_versions?.[c], m = d && d.length > 0 ? d : c === (l.brand ? l.brand.toLowerCase() : "") ? l.available_versions : [];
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
    const { hass: o, selectedBrands: n, selectedVersions: s, fetchFleet: i } = r();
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
      e((u) => ({
        errors: { ...u.errors, [a.node_id]: m }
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
    const { hass: s } = r();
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
    const { hass: o, fleetNodes: n, fetchFleet: s } = r(), i = n.find(
      (c) => c.node_id === a || c.entry_id === a
    );
    if (!i || !o) return !1;
    const l = await I(o, {
      type: "linkerlabs/fleet/rollback_node",
      entry_id: i.entry_id,
      node_id: i.node_id
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  dismissRollbackAlert: async (a) => {
    const { hass: o, fleetNodes: n, fetchFleet: s } = r(), i = n.find(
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
    const l = await I(o, {
      type: "linkerlabs/fleet/dismiss_rollback_alert",
      entry_id: i.entry_id,
      node_id: i.node_id
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  cancelFlash: async (a) => {
    const { hass: o, fleetNodes: n, fetchFleet: s } = r(), i = n.find(
      (c) => c.node_id === a || c.entry_id === a
    );
    if (!i || !o) return !1;
    const l = await I(o, {
      type: "linkerlabs/fleet/cancel_flash",
      entry_id: i.entry_id,
      node_id: i.node_id
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  batchFlash: async (a, o, n) => {
    const { hass: s, fleetNodes: i, fetchFleet: l } = r();
    if (!s) return;
    const c = n ? i.filter((m) => n.includes(m.node_id)) : i.filter((m) => m.is_online !== !1);
    if (c.length === 0) return;
    const d = c.map((m) => m.node_id);
    e((m) => {
      const u = { ...m.submitting };
      for (const b of c)
        u[b.node_id] = !0, u[b.entry_id] = !0;
      return { submitting: u };
    });
    try {
      await I(s, {
        type: "linkerlabs/fleet/batch_flash",
        node_ids: d,
        target_version: a,
        target_brand: o
      });
    } catch (m) {
      const u = m instanceof Error ? m.message : String(m);
      e((b) => {
        const h = { ...b.errors };
        for (const f of c)
          h[f.node_id] = u;
        return { errors: h };
      });
    } finally {
      e((m) => {
        const u = { ...m.submitting };
        for (const b of c)
          u[b.node_id] = !1, u[b.entry_id] = !1;
        return { submitting: u };
      });
    }
    await l(!0);
  },
  getReleaseNotes: async (a, o) => {
    const { hass: n, changelogCache: s } = r(), i = a || "latest", l = o ? `${o}/${i}` : i;
    if (s[l])
      return s[l];
    const c = await I(n, {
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
}), fn = (e, r) => ({
  subscribeTerminal: async (a, o, n, s) => {
    const { hass: i } = r();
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
  sendTerminalData: async (a, o) => (await I(r().hass, {
    type: "linkerlabs/terminal/send",
    entry_id: a,
    data: o
  }))?.success ?? !1
}), bn = (e, r) => ({
  expandedNodes: /* @__PURE__ */ new Set(),
  searchQuery: "",
  filterStatus: "all",
  activeModal: { type: null, node: null },
  mockAllUpdatesAvailable: !1,
  setSearchQuery: (a) => e({ searchQuery: a }),
  setFilterStatus: (a) => e({ filterStatus: a }),
  toggleMockAllUpdates: () => e((a) => ({ mockAllUpdatesAvailable: !a.mockAllUpdatesAvailable })),
  toggleAccordion: (a) => {
    const { expandedNodes: o, fleetNodes: n, probeNode: s } = r(), i = new Set(o);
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
    const { fleetNodes: a, focusNode: o } = r();
    e({ expandedNodes: new Set(a.map((n) => n.node_id)) }), o(null);
  },
  collapseAll: () => {
    const { focusNode: a } = r();
    e({ expandedNodes: /* @__PURE__ */ new Set() }), a(null);
  },
  setActiveModal: (a, o = null, n) => {
    e({ activeModal: { type: a, node: o ?? null, targetVersion: n } });
  }
}), k = hn((e, r, a) => ({
  hass: null,
  setHass: (o) => {
    e({ hass: o });
  },
  ...un(e, r),
  ...pn(e, r),
  ...fn(e, r),
  ...bn(e, r)
}));
function gn(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown") return "—";
  const r = typeof e == "number" ? e : parseInt(String(e), 10);
  if (isNaN(r)) return "—";
  const a = Math.floor(r / 3600), o = Math.floor(r % 3600 / 60);
  return a > 24 ? `${Math.floor(a / 24)}d ${a % 24}h` : `${a}h ${o}m`;
}
function St(e, r) {
  if (!e || !r) return !1;
  const a = e.replace(/^v/, "").split("(")[0].trim(), o = r.replace(/^v/, "").split("(")[0].trim();
  return !a || !o || a === "unknown" || o === "unknown" || a.startsWith("202") ? !1 : a !== o;
}
function pt(e) {
  return {
    mitsubishi: "Mitsubishi Electric (CN105)",
    daikin: "Daikin (S21)",
    midea: "Midea / Carrier / Pioneer",
    panasonic: "Panasonic (CZ-TACG1)",
    hisense: "Hisense (UART)"
  }[e.toLowerCase()] || e.replace(/_/g, " ").replace(/\b\w/g, (a) => a.toUpperCase());
}
function _n(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { bars: 0, label: "Offline", raw: "—", color: "text-ha-muted" };
  const r = String(e), a = typeof e == "number" ? e : parseInt(r, 10);
  return isNaN(a) ? { bars: 0, label: "Offline", raw: "—", color: "text-ha-muted" } : a >= -60 ? { bars: 4, label: `${a} dBm (Excellent)`, raw: `${a} dBm`, color: "text-emerald-400" } : a >= -70 ? { bars: 3, label: `${a} dBm (Good)`, raw: `${a} dBm`, color: "text-emerald-400" } : a >= -80 ? { bars: 2, label: `${a} dBm (Fair)`, raw: `${a} dBm`, color: "text-amber-400" } : { bars: 1, label: `${a} dBm (Weak)`, raw: `${a} dBm`, color: "text-rose-400" };
}
function xn(e, r) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { status: "normal", label: "Offline", volts: null, badgeClass: "text-ha-muted" };
  const a = typeof e == "number" ? e : parseFloat(String(e));
  return isNaN(a) ? { status: "normal", label: "Offline", volts: null, badgeClass: "text-ha-muted" } : r ? { status: "critical", label: "Fault", volts: a, badgeClass: "text-rose-400 font-bold" } : a >= 3.15 && a <= 3.45 ? { status: "normal", label: "OK", volts: a, badgeClass: "text-emerald-400 font-semibold" } : a >= 3 && a <= 3.6 ? { status: "warning", label: "Fault", volts: a, badgeClass: "text-rose-400 font-bold" } : a < 1 ? { status: "warning", label: "Bench", volts: a, badgeClass: "text-amber-400" } : { status: "critical", label: "Fault", volts: a, badgeClass: "text-rose-400 font-bold" };
}
function Hr(e, r, a = {}) {
  const { withRelative: o = !1, withDatePrefix: n = !1, fallback: s = null } = a;
  if (!e) return s || "N/A";
  try {
    const i = new Date(e);
    if (isNaN(i.getTime())) return s || e;
    const l = r?.locale, c = l?.time_zone || r?.config?.time_zone || void 0, d = l?.language || void 0, m = l?.time_format;
    let u, b;
    m === "12" ? u = !0 : m === "24" && (u = !1, b = "h23");
    const h = {
      timeZone: c,
      hour: m === "12" ? "numeric" : "2-digit",
      minute: "2-digit",
      second: "2-digit"
    };
    u !== void 0 && (h.hour12 = u), b !== void 0 && (h.hourCycle = b);
    const g = new Intl.DateTimeFormat(d, h).format(i), _ = Date.now() - i.getTime(), C = Math.max(0, Math.floor(_ / 1e3));
    let y = "";
    C < 60 ? y = "just now" : C < 3600 ? y = `${Math.floor(C / 60)}m ago` : C < 86400 ? y = `${Math.floor(C / 3600)}h ago` : y = `${Math.floor(C / 86400)}d ago`;
    let p = "";
    if (n) {
      const w = new Intl.DateTimeFormat(d, {
        timeZone: c,
        year: "numeric",
        month: "numeric",
        day: "numeric"
      }), x = w.format(i), S = w.format(/* @__PURE__ */ new Date());
      if (x === S)
        p = "Today at ";
      else {
        const z = new Date(Date.now() - 864e5), j = w.format(z);
        x === j ? p = "Yesterday at " : p = `${new Intl.DateTimeFormat(d, {
          timeZone: c,
          month: "short",
          day: "numeric"
        }).format(i)}, `;
      }
    }
    const N = `${p}${g}`;
    return o ? `${N} (${y})` : N;
  } catch {
    return s || e;
  }
}
function Rr(e, r) {
  const o = k((n) => n.hass);
  return ie(() => {
    const n = e.is_online !== !1, s = e.advanced_telemetry || {}, i = s.supply_voltage != null ? Number(s.supply_voltage) : null, l = i == null, c = n && s.power_fault === !0, d = xn(i, c), m = i != null ? `${i.toFixed(2)} V` : "—", u = n && s.cable_disconnected === !0, b = n && s.polarity_reversed === !0, h = s.hvac_lib_version || s.driver_lib, f = s.hvac_driver || s.driver_name, g = f ? `${f}${h ? ` (v${h})` : ""}` : h ? `v${h}` : "—", _ = n && !u && !b, C = s.reset_reason || "—", y = s.boot_count != null ? String(s.boot_count) : "—", p = s.running_slot || e.active_slot || "—", N = s.internal_temp_c != null ? `${Number(s.internal_temp_c).toFixed(1)} °C` : null, w = s.free_heap_kb != null ? Math.round(Number(s.free_heap_kb)) : null, x = s.min_heap_kb != null ? Math.round(Number(s.min_heap_kb)) : null, S = s.outdoor_temp_c != null ? `${Number(s.outdoor_temp_c).toFixed(1)}°C` : null, z = s.compressor_frequency != null ? `${Math.round(Number(s.compressor_frequency))} Hz` : null, j = s.wifi_rssi == null && s.initial_rssi == null, A = s.wifi_rssi ?? s.initial_rssi ?? null, L = _n(A), M = s.uptime_s != null ? s.uptime_s : null, F = gn(M), G = [];
    return c && G.push("24VAC / 3V3 Rail Power Fault Detected"), u && G.push("HVAC Comm Cable Disconnected or Silent"), b && G.push("HVAC UART Bus Polarity Reversed"), {
      voltage: {
        raw: m,
        volts: d.volts,
        isFault: c,
        isFallback: l,
        health: d
      },
      bus: {
        cableDisconnected: u,
        polarityReversed: b,
        port: g,
        isHealthy: _
      },
      silicon: {
        resetReason: C,
        bootCount: y,
        activeSlot: p,
        dieTemp: N,
        freeHeapKb: w,
        minHeapKb: x
      },
      hvac: {
        outdoorTemp: S,
        compressorHz: z
      },
      network: {
        wifiSignal: L,
        uptime: F,
        host: e.host,
        port: e.ota_port,
        isWifiFallback: j
      },
      hasAlert: G.length > 0,
      alertMessages: G
    };
  }, [e, o]);
}
function $t(e, r) {
  const a = k((d) => d.mockAllUpdatesAvailable), o = typeof e == "object" && e !== null ? e.installed_version : e, n = typeof e == "object" && e !== null ? e.latest_version : r, s = St(o, n), i = !!a;
  return {
    hasUpdate: i || s,
    isRealUpdate: s,
    isMocked: i,
    targetVersion: s ? n || "" : i ? "v0.2.0-preview" : n || ""
  };
}
function Xt(e, r, a) {
  if (a) return !0;
  const o = typeof e == "object" && e !== null ? e.installed_version : e, n = typeof e == "object" && e !== null ? e.latest_version : r;
  return St(o, n);
}
function Er(e) {
  var r, a, o = "";
  if (typeof e == "string" || typeof e == "number") o += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var n = e.length;
    for (r = 0; r < n; r++) e[r] && (a = Er(e[r])) && (o && (o += " "), o += a);
  } else for (a in e) e[a] && (o && (o += " "), o += a);
  return o;
}
function jr() {
  for (var e, r, a = 0, o = "", n = arguments.length; a < n; a++) (e = arguments[a]) && (r = Er(e)) && (o && (o += " "), o += r);
  return o;
}
const Jt = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, er = jr, Br = (e, r) => (a) => {
  var o;
  if (r?.variants == null) return er(e, a?.class, a?.className);
  const { variants: n, defaultVariants: s } = r, i = Object.keys(n).map((d) => {
    const m = a?.[d], u = s?.[d];
    if (m === null) return null;
    const b = Jt(m) || Jt(u);
    return n[d][b];
  }), l = a && Object.entries(a).reduce((d, m) => {
    let [u, b] = m;
    return b === void 0 || (d[u] = b), d;
  }, {}), c = r == null || (o = r.compoundVariants) === null || o === void 0 ? void 0 : o.reduce((d, m) => {
    let { class: u, className: b, ...h } = m;
    return Object.entries(h).every((f) => {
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
      u,
      b
    ] : d;
  }, []);
  return er(e, i, c, a?.class, a?.className);
};
function V(...e) {
  return jr(e);
}
const vn = Br(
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
function se({ className: e, variant: r, ...a }) {
  return /* @__PURE__ */ t("div", { className: V(vn({ variant: r }), e), ...a });
}
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yn = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Or = (...e) => e.filter((r, a, o) => !!r && r.trim() !== "" && o.indexOf(r) === a).join(" ").trim();
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var wn = {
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
const kn = W(
  ({
    color: e = "currentColor",
    size: r = 24,
    strokeWidth: a = 2,
    absoluteStrokeWidth: o,
    className: n = "",
    children: s,
    iconNode: i,
    ...l
  }, c) => ee(
    "svg",
    {
      ref: c,
      ...wn,
      width: r,
      height: r,
      stroke: e,
      strokeWidth: o ? Number(a) * 24 / Number(r) : a,
      className: Or("lucide", n),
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
const P = (e, r) => {
  const a = W(
    ({ className: o, ...n }, s) => ee(kn, {
      ref: s,
      iconNode: r,
      className: Or(`lucide-${yn(e)}`, o),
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
const Nn = [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
], $e = P("Activity", Nn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Cn = [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
], Sn = P("ArrowDown", Cn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $n = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m4.9 4.9 14.2 14.2", key: "1m5liu" }]
], An = P("Ban", $n);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Mn = [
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
], Fn = P("Bug", Mn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ln = [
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
], Tn = P("Cable", Ln);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pn = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], Le = P("Check", Pn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zn = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], At = P("ChevronDown", zn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Vn = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]], Dn = P("ChevronUp", Vn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Hn = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
], Ur = P("CircleAlert", Hn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Rn = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m16 12-4-4-4 4", key: "177agl" }],
  ["path", { d: "M12 16V8", key: "1sbj14" }]
], En = P("CircleArrowUp", Rn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jn = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], Ae = P("CircleCheck", jn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Bn = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]], tr = P("Circle", Bn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const On = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
], Un = P("Clock", On);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const In = [
  ["path", { d: "M12 13v8", key: "1l5pq0" }],
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }]
], Ir = P("CloudUpload", In);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qn = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], qr = P("Copy", qn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Wn = [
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
], Te = P("Cpu", Wn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Gn = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
], Pe = P("FileText", Gn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Kn = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M12 12v6", key: "3ahymv" }],
  ["path", { d: "m15 15-3-3-3 3", key: "15xj92" }]
], ft = P("FileUp", Kn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zn = [
  ["line", { x1: "6", x2: "6", y1: "3", y2: "15", key: "17qcm7" }],
  ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["path", { d: "M18 9a9 9 0 0 1-9 9", key: "n2h4wq" }]
], Qn = P("GitBranch", Zn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Yn = [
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
], Xn = P("HardDrive", Yn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jn = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
], eo = P("History", Jn);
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
], Me = P("Layers", to);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ro = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]], J = P("LoaderCircle", ro);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ao = [
  ["path", { d: "M12 16h.01", key: "1drbdi" }],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  [
    "path",
    {
      d: "M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z",
      key: "1fd625"
    }
  ]
], xe = P("OctagonAlert", ao);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const no = [
  ["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", key: "1vaf9d" }],
  ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", key: "u1ii0m" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", key: "1j5fej" }],
  ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", key: "10b0cb" }]
], oo = P("Radio", no);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const so = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], Wr = P("RefreshCw", so);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const io = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], Gr = P("RotateCcw", io);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const lo = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
], co = P("Search", lo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mo = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
], ho = P("Send", mo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const uo = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], ye = P("ShieldCheck", uo);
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
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
], Mt = P("Sparkles", po);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fo = [
  ["polyline", { points: "4 17 10 11 4 5", key: "akl6gq" }],
  ["line", { x1: "12", x2: "20", y1: "19", y2: "19", key: "q2wloq" }]
], bt = P("Terminal", fo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bo = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
], go = P("Trash2", bo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _o = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
], et = P("TriangleAlert", _o);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xo = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 5.17-2.69", key: "1dl1wf" }],
  ["path", { d: "M19 12.859a10 10 0 0 0-2.007-1.523", key: "4k23kn" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 4.177-2.643", key: "1grhjp" }],
  ["path", { d: "M22 8.82a15 15 0 0 0-11.288-3.764", key: "z3jwby" }],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
], vo = P("WifiOff", xo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yo = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
], wo = P("Wifi", yo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ko = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], Ft = P("X", ko);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const No = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
], Lt = P("Zap", No), Co = ({ isAuthentic: e = !0, className: r = "" }) => /* @__PURE__ */ t(
  "span",
  {
    className: `inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md text-[10px] sm:text-[11px] font-mono uppercase font-semibold tracking-wide border ${e ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" : "bg-rose-500/10 text-rose-400 border-rose-500/30"} ${r}`,
    title: e ? "Verified Authentic LinkerLabs Hardware" : "Unverified Hardware",
    children: [
      /* @__PURE__ */ t(ye, { className: "h-3 sm:h-3.5 w-3 sm:w-3.5" }),
      /* @__PURE__ */ t("span", { className: "hidden sm:inline", children: e ? "Genuine Hardware" : "Unverified HW" }),
      /* @__PURE__ */ t("span", { className: "sm:hidden", children: e ? "Genuine" : "Unverified" })
    ]
  }
);
function Kr(e, r = {}) {
  return r.explicitStatus ? r.explicitStatus : e ? r.hasError ? "error" : r.hasUpdate ? "update" : "online" : "offline";
}
const Zr = ({
  isOnline: e,
  hasUpdate: r = !1,
  hasError: a = !1,
  status: o,
  className: n = ""
}) => {
  const s = Kr(e, {
    hasError: a,
    hasUpdate: r,
    explicitStatus: o
  });
  return /* @__PURE__ */ t("div", { className: `relative flex items-center justify-center shrink-0 ${n}`, children: [
    s === "error" && /* @__PURE__ */ t("span", { className: "relative flex h-2.5 w-2.5", title: "Error / Diagnostic Fault", children: [
      /* @__PURE__ */ t("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" }),
      /* @__PURE__ */ t("span", { className: "relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500 shadow-sm shadow-rose-500/50" })
    ] }),
    s === "update" && /* @__PURE__ */ t("span", { className: "relative flex h-2.5 w-2.5", title: "Firmware Update Available", children: [
      /* @__PURE__ */ t("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" }),
      /* @__PURE__ */ t("span", { className: "relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500 shadow-sm shadow-amber-500/50" })
    ] }),
    s === "online" && /* @__PURE__ */ t("span", { className: "relative flex h-2.5 w-2.5", title: "Online & Healthy", children: [
      /* @__PURE__ */ t("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }),
      /* @__PURE__ */ t("span", { className: "relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 shadow-sm shadow-emerald-500/50" })
    ] }),
    s === "offline" && /* @__PURE__ */ t(
      "span",
      {
        className: "inline-flex rounded-full h-2.5 w-2.5 bg-ha-muted/80 border border-ha-muted/40",
        title: "Offline"
      }
    )
  ] });
}, So = ({
  isOnline: e,
  hasUpdate: r = !1,
  hasError: a = !1,
  status: o,
  showLabel: n = !0,
  className: s = ""
}) => {
  const i = Kr(e, {
    hasError: a,
    hasUpdate: r,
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
  return /* @__PURE__ */ t(
    "div",
    {
      className: `inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium border ${l.border} ${s}`,
      children: [
        /* @__PURE__ */ t(
          Zr,
          {
            status: i,
            isOnline: e,
            hasUpdate: r,
            hasError: a
          }
        ),
        n && /* @__PURE__ */ t("span", { className: "font-sans text-[11px] font-medium", children: l.label })
      ]
    }
  );
}, $o = ({ brand: e, className: r = "" }) => /* @__PURE__ */ t(se, { variant: "brand", className: r, children: e.toUpperCase() }), Ao = ({ version: e, hasUpdate: r = !1, className: a = "" }) => {
  if (!e)
    return /* @__PURE__ */ t(
      se,
      {
        variant: "outline",
        className: `border-ha-border text-ha-muted ${a}`,
        children: "—"
      }
    );
  const o = e, s = (o.includes("/") ? o.split("/").pop() : o).replace(/^v/, "");
  return /* @__PURE__ */ t(
    se,
    {
      variant: r ? "version" : "outline",
      className: `${r ? "border-amber-500/40 text-amber-300 font-semibold" : "border-ha-border text-ha-text"} ${a}`,
      children: [
        r && /* @__PURE__ */ t(Mt, { className: "h-2.5 w-2.5 mr-1 text-amber-400" }),
        "v",
        s,
        r && " (Update)"
      ]
    }
  );
}, Mo = ({ scope: e = "brand", className: r = "" }) => {
  const a = e === "brand";
  return /* @__PURE__ */ t(
    "span",
    {
      className: `inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium font-mono uppercase tracking-wide border ${a ? "bg-violet-500/10 text-violet-300 border-violet-500/30" : "bg-sky-500/10 text-sky-300 border-sky-500/30"} ${r}`,
      children: a ? "Brand Patch" : "Fleet Core"
    }
  );
}, Fo = ({ stage: e = "pre", className: r = "" }) => {
  const a = (e || "pre").toLowerCase();
  return /* @__PURE__ */ t(
    "span",
    {
      className: `inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono uppercase font-semibold border bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30 ${r}`,
      children: a
    }
  );
}, Lo = ({ slot: e, className: r = "" }) => /* @__PURE__ */ t(se, { variant: "slot", className: r, children: [
  /* @__PURE__ */ t(Me, { className: "h-2.5 w-2.5 mr-1" }),
  e
] }), To = ({ progress: e, className: r = "" }) => /* @__PURE__ */ t(
  se,
  {
    variant: "flashing",
    className: `flex items-center gap-1.5 animate-pulse ${r}`,
    children: /* @__PURE__ */ t("span", { children: [
      "Flashing ",
      Math.round(e),
      "%"
    ] })
  }
), Po = ({ rev: e, className: r = "" }) => /* @__PURE__ */ t(
  "span",
  {
    className: `text-[11px] font-mono px-2 py-0.5 rounded bg-ha-card-subtle text-ha-text border border-ha-border ${r}`,
    children: e
  }
), je = ({
  id: e,
  label: r,
  count: a,
  active: o,
  onClick: n
}) => /* @__PURE__ */ t(
  "button",
  {
    onClick: () => n(e),
    className: `px-3 py-1.5 text-sm rounded-lg font-medium transition-colors flex items-center gap-2 shrink-0 select-none ${o ? "bg-sky-500 text-white shadow-sm" : "bg-ha-bg text-ha-muted hover:text-ha-text border border-ha-border"}`,
    children: [
      /* @__PURE__ */ t("span", { children: r }),
      /* @__PURE__ */ t(
        "span",
        {
          className: `text-xs px-2 py-0.5 rounded-full ${o ? "bg-white/20 text-white font-semibold" : "bg-ha-card-subtle text-ha-text"}`,
          children: a
        }
      )
    ]
  }
), ze = W(
  ({ className: e, variant: r = "default", padding: a = "default", ...o }, n) => {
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
    return /* @__PURE__ */ t(
      "div",
      {
        ref: n,
        className: V(
          "rounded-xl border transition-all font-sans",
          s[r],
          i[a],
          e
        ),
        ...o
      }
    );
  }
);
ze.displayName = "OpenCard";
const zo = ({
  icon: e,
  title: r,
  subtitle: a,
  actions: o,
  className: n,
  onClick: s
}) => /* @__PURE__ */ t(
  "div",
  {
    onClick: s,
    className: V(
      "flex items-center justify-between gap-3 select-none",
      s && "cursor-pointer hover:opacity-90 transition-opacity",
      n
    ),
    children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-3 min-w-0 flex-1", children: [
        e && /* @__PURE__ */ t("div", { className: "shrink-0", children: e }),
        /* @__PURE__ */ t("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ t("div", { className: "text-sm sm:text-base font-semibold text-ha-text tracking-tight truncate", children: r }),
          a && /* @__PURE__ */ t("div", { className: "text-[11px] sm:text-xs text-ha-muted mt-0.5 truncate", children: a })
        ] })
      ] }),
      o && /* @__PURE__ */ t("div", { className: "flex items-center gap-2 shrink-0", children: o })
    ]
  }
), gt = ({
  icon: e,
  title: r,
  badge: a,
  actions: o,
  className: n
}) => /* @__PURE__ */ t(
  "div",
  {
    className: V(
      "flex items-center justify-between gap-2 mb-2.5 select-none",
      n
    ),
    children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 text-xs font-bold text-ha-muted uppercase tracking-wider", children: [
        e,
        /* @__PURE__ */ t("span", { children: r }),
        a
      ] }),
      o && /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: o })
    ]
  }
), le = ({
  icon: e,
  label: r,
  value: a,
  badge: o,
  subValue: n,
  className: s,
  variant: i = "default"
}) => /* @__PURE__ */ t(
  "div",
  {
    className: V(
      "rounded-xl border p-3 flex flex-col justify-between text-sm transition-colors shadow-xs",
      i === "default" ? "bg-ha-card border-white/[0.06] hover:border-white/[0.12]" : "bg-ha-card-subtle/50 border-white/[0.04] hover:border-white/[0.08]",
      s
    ),
    children: [
      /* @__PURE__ */ t("div", { className: "text-ha-muted text-xs font-medium flex items-center justify-between gap-1 mb-1", children: [
        /* @__PURE__ */ t("span", { className: "flex items-center gap-1.5 truncate", children: [
          e,
          /* @__PURE__ */ t("span", { className: "truncate", children: r })
        ] }),
        o
      ] }),
      /* @__PURE__ */ t("div", { className: "text-ha-text font-semibold text-sm truncate", children: a }),
      n && /* @__PURE__ */ t("div", { className: "text-[11px] text-ha-muted font-mono truncate mt-0.5", children: n })
    ]
  }
), Qr = ({
  variant: e = "warning",
  icon: r,
  title: a,
  description: o,
  actions: n,
  className: s
}) => /* @__PURE__ */ t(
  "div",
  {
    className: V(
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
      /* @__PURE__ */ t("div", { className: "flex items-start gap-3 min-w-0", children: [
        r && /* @__PURE__ */ t("div", { className: "shrink-0 mt-0.5 sm:mt-0", children: r }),
        /* @__PURE__ */ t("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ t("div", { className: "text-sm font-semibold", children: a }),
          o && /* @__PURE__ */ t("div", { className: "text-xs opacity-90 mt-0.5", children: o })
        ] })
      ] }),
      n && /* @__PURE__ */ t("div", { className: "shrink-0 flex items-center gap-2 self-start sm:self-center", children: n })
    ]
  }
), Yr = ({
  source: e = "telemetry",
  tooltip: r,
  className: a
}) => e === "telemetry" || e === "config" ? null : e === "entity" ? /* @__PURE__ */ t(
  "span",
  {
    className: V(
      "inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-sans font-medium uppercase tracking-wider bg-amber-500/10 text-amber-300 border border-amber-500/25 shrink-0 select-none cursor-help",
      a
    ),
    title: r || "Fallback: Sourced from Home Assistant periodic entity (not live RPC telemetry)",
    children: "HA Entity"
  }
) : e === "cached" ? /* @__PURE__ */ t(
  "span",
  {
    className: V(
      "inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-sans font-medium uppercase tracking-wider bg-ha-card-subtle text-ha-muted border border-ha-border shrink-0 select-none cursor-help",
      a
    ),
    title: r || "Cached: Sourced from previous telemetry snapshot",
    children: "Cached"
  }
) : null, R = ({
  label: e,
  value: r,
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
  return /* @__PURE__ */ t(
    "div",
    {
      className: V(
        "flex items-center justify-between gap-2 text-[11px] leading-relaxed py-0.5 px-1 rounded hover:bg-white/[0.02] transition-colors",
        i
      ),
      title: s,
      children: [
        /* @__PURE__ */ t("span", { className: "text-ha-muted shrink-0 select-none", children: e }),
        /* @__PURE__ */ t("div", { className: "flex items-center justify-end gap-1.5 max-w-[70%]", children: [
          /* @__PURE__ */ t(
            "div",
            {
              className: V(
                "font-mono text-right truncate",
                l[a]
              ),
              children: r
            }
          ),
          /* @__PURE__ */ t(Yr, { source: o, tooltip: n })
        ] })
      ]
    }
  );
}, Xr = ({
  isOnline: e,
  lastSeen: r,
  lastSeenFormatted: a,
  showBanner: o = !0,
  bannerMessage: n = "Device is offline — Hardware actions, telemetry, and differential flashing are paused.",
  className: s,
  children: i,
  ...l
}) => {
  const c = k((m) => m.hass), d = ie(() => !r && !a ? null : Hr(r, c, {
    withRelative: !0,
    withDatePrefix: !0,
    fallback: a
  }), [r, a, c]);
  return /* @__PURE__ */ t("div", { className: V("relative space-y-3", s), ...l, children: [
    !e && o && /* @__PURE__ */ t("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-lg bg-ha-card-subtle/90 border border-ha-border text-xs text-ha-muted select-none animate-in fade-in-50 duration-150", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ t(vo, { className: "h-4 w-4 text-amber-400 shrink-0" }),
        /* @__PURE__ */ t("span", { className: "font-sans leading-relaxed", children: n })
      ] }),
      d && /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 text-ha-muted shrink-0 font-mono text-[11px] bg-ha-card px-2.5 py-1 rounded-md border border-ha-border/70 self-start sm:self-auto", children: [
        /* @__PURE__ */ t(Un, { className: "h-3 w-3 text-amber-400 shrink-0" }),
        /* @__PURE__ */ t("span", { children: [
          "Last seen: ",
          d
        ] })
      ] })
    ] }),
    /* @__PURE__ */ t(
      "div",
      {
        "data-device-offline": !e,
        className: V("transition-all duration-200", !e && "cursor-not-allowed"),
        children: i
      }
    )
  ] });
}, Tt = Je({}), Vo = ({ open: e, onOpenChange: r, children: a }) => /* @__PURE__ */ t(Tt.Provider, { value: { open: e, onOpenChange: r }, children: a }), Jr = W(({ className: e, ...r }, a) => {
  const { onOpenChange: o } = te(Tt);
  return /* @__PURE__ */ t(
    "div",
    {
      ref: a,
      onClick: () => o?.(!1),
      className: V(
        "fixed inset-0 z-50 bg-black/80 backdrop-blur-xs transition-opacity animate-in fade-in duration-150",
        e
      ),
      ...r
    }
  );
});
Jr.displayName = "DialogOverlay";
const Do = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
  full: "max-w-6xl"
}, ea = W(({ className: e, children: r, size: a = "md", overlayClassName: o, ...n }, s) => {
  const { open: i, onOpenChange: l } = te(Tt), c = an();
  if (K(() => {
    if (!i) return;
    const m = (u) => {
      u.key === "Escape" && l?.(!1);
    };
    return window.addEventListener("keydown", m), () => window.removeEventListener("keydown", m);
  }, [i, l]), !i) return null;
  const d = /* @__PURE__ */ t(
    "div",
    {
      className: V(
        "fixed inset-0 z-50 overflow-y-auto overscroll-contain p-2 sm:p-4 md:p-6 flex min-h-full items-center justify-center",
        o
      ),
      children: [
        /* @__PURE__ */ t(Jr, {}),
        /* @__PURE__ */ t(
          "div",
          {
            ref: s,
            role: "dialog",
            "aria-modal": "true",
            className: V(
              "relative z-50 flex flex-col w-full my-auto min-h-0",
              // Responsive max height preventing off-screen overflow on mobile
              "max-h-[calc(100vh-1.5rem)] max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100vh-3rem)] sm:max-h-[calc(100dvh-3rem)]",
              // Size tiers
              Do[a],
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
              r,
              /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => l?.(!1),
                  "aria-label": "Close dialog",
                  className: "absolute right-3 top-3 sm:right-4 sm:top-4 z-10 rounded-lg p-1.5 text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle transition-colors focus:outline-none focus:ring-1 focus:ring-ha-primary",
                  children: [
                    /* @__PURE__ */ t(Ft, { className: "h-4 w-4" }),
                    /* @__PURE__ */ t("span", { className: "sr-only", children: "Close" })
                  ]
                }
              )
            ]
          }
        )
      ]
    }
  );
  return c ? Sr(d, c) : d;
});
ea.displayName = "DialogContent";
const ta = ({
  className: e,
  ...r
}) => /* @__PURE__ */ t(
  "div",
  {
    className: V(
      "flex-1 min-h-0 overflow-y-auto overscroll-contain pr-1 -mr-1",
      e
    ),
    ...r
  }
);
ta.displayName = "DialogBody";
const ra = ({
  className: e,
  ...r
}) => /* @__PURE__ */ t(
  "div",
  {
    className: V(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      e
    ),
    ...r
  }
);
ra.displayName = "DialogHeader";
const aa = ({
  className: e,
  ...r
}) => /* @__PURE__ */ t(
  "div",
  {
    className: V(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      e
    ),
    ...r
  }
);
aa.displayName = "DialogFooter";
const na = W(({ className: e, ...r }, a) => /* @__PURE__ */ t(
  "h2",
  {
    ref: a,
    className: V(
      "text-lg font-semibold leading-none tracking-tight text-foreground",
      e
    ),
    ...r
  }
));
na.displayName = "DialogTitle";
const oa = W(({ className: e, ...r }, a) => /* @__PURE__ */ t(
  "p",
  {
    ref: a,
    className: V("text-sm text-muted-foreground", e),
    ...r
  }
));
oa.displayName = "DialogDescription";
const tt = ({
  open: e,
  onOpenChange: r,
  size: a = "md",
  title: o,
  subtitle: n,
  icon: s,
  iconClassName: i,
  badge: l,
  headerActions: c,
  footer: d,
  children: m,
  className: u,
  bodyClassName: b
}) => /* @__PURE__ */ t(Vo, { open: e, onOpenChange: r, children: /* @__PURE__ */ t(ea, { size: a, className: V("overflow-hidden", u), children: [
  (o || s || n || c) && /* @__PURE__ */ t(ra, { className: "border-b border-ha-border pb-3 sm:pb-4 text-left", children: /* @__PURE__ */ t("div", { className: "flex flex-wrap items-start justify-between gap-3 pr-8", children: [
    /* @__PURE__ */ t("div", { className: "flex items-start gap-2.5 sm:gap-3 min-w-0", children: [
      s && /* @__PURE__ */ t(
        "div",
        {
          className: V(
            "h-9 w-9 sm:h-10 sm:w-10 rounded-xl shrink-0 flex items-center justify-center border border-ha-border bg-ha-card-subtle text-ha-primary",
            i
          ),
          children: s
        }
      ),
      /* @__PURE__ */ t("div", { className: "min-w-0 space-y-0.5", children: [
        o && /* @__PURE__ */ t(na, { className: "text-sm sm:text-base font-semibold text-ha-text flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ t("span", { children: o }),
          l
        ] }),
        n && /* @__PURE__ */ t(oa, { className: "text-xs text-ha-muted leading-relaxed line-clamp-2 sm:line-clamp-none", children: n })
      ] })
    ] }),
    c && /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 shrink-0 self-center", children: c })
  ] }) }),
  m && /* @__PURE__ */ t(ta, { className: V("py-1", b), children: m }),
  d && /* @__PURE__ */ t(aa, { className: "pt-2 sm:pt-3 border-t border-ha-border", children: d })
] }) }), Ne = ({
  value: e,
  unit: r,
  placeholder: a = "—",
  isMismatch: o = !1,
  mismatchReason: n,
  className: s,
  placeholderClassName: i,
  title: l
}) => e == null || e === "" || e === "unknown" || e === "None" ? /* @__PURE__ */ t(
  "span",
  {
    className: V("text-ha-muted/60 font-mono select-none tracking-widest", i, s),
    title: l || "No telemetry received from node",
    children: a
  }
) : /* @__PURE__ */ t(
  "span",
  {
    className: V(
      "inline-flex items-center gap-1",
      o && "text-amber-400 font-semibold",
      s
    ),
    title: o ? n || "Telemetry mismatch detected" : l,
    children: [
      /* @__PURE__ */ t("span", { children: [
        e,
        r ? ` ${r}` : ""
      ] }),
      o && /* @__PURE__ */ t(
        "span",
        {
          className: "inline-block w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse shrink-0",
          title: n || "Mismatch detected"
        }
      )
    ]
  }
), Ho = ({
  node: e
}) => {
  const r = Rr(e), { voltage: a, bus: o, silicon: n, network: s, hasAlert: i, alertMessages: l } = r, { hasUpdate: c, targetVersion: d } = $t(e);
  e.installed_version && (e.installed_version.startsWith("v") ? e.installed_version : `${e.installed_version}`);
  const m = e.brand ? pt(e.brand) : "—", u = e.advanced_telemetry?.hvac_lib_version || e.advanced_telemetry?.driver_lib, b = u ? `v${u}` : "—", h = q.useMemo(() => e.advanced_telemetry?.commit && e.advanced_telemetry.commit !== "unknown" ? String(e.advanced_telemetry.commit).slice(0, 7) : e.advanced_telemetry?.git_commit && e.advanced_telemetry.git_commit !== "unknown" ? String(e.advanced_telemetry.git_commit).slice(0, 7) : "—", [e]);
  return /* @__PURE__ */ t("div", { className: "space-y-4", children: [
    i && /* @__PURE__ */ t(
      Qr,
      {
        variant: "error",
        icon: /* @__PURE__ */ t(et, { className: "h-4 w-4 text-rose-400" }),
        title: "Hardware Diagnostics Alert:",
        description: /* @__PURE__ */ t("div", { className: "flex flex-wrap gap-x-4 gap-y-1", children: l.map((f, g) => /* @__PURE__ */ t("span", { children: [
          "• ",
          f
        ] }, g)) })
      }
    ),
    /* @__PURE__ */ t("div", { children: [
      /* @__PURE__ */ t(
        gt,
        {
          icon: /* @__PURE__ */ t(ye, { className: "h-3.5 w-3.5 text-sky-400" }),
          title: "Hardware & Firmware Identity"
        }
      ),
      /* @__PURE__ */ t("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-3", children: [
        /* @__PURE__ */ t(
          le,
          {
            icon: /* @__PURE__ */ t(Te, { className: "h-3.5 w-3.5 text-sky-400" }),
            label: "HVAC Firmware Engine",
            badge: e.brand ? /* @__PURE__ */ t("span", { className: "font-mono text-[11px] uppercase font-semibold px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/25", children: e.brand }) : void 0,
            value: /* @__PURE__ */ t("span", { className: "font-bold", children: /* @__PURE__ */ t(Ne, { value: e.brand ? m : null }) }),
            subValue: /* @__PURE__ */ t("span", { children: [
              "Driver:",
              " ",
              /* @__PURE__ */ t(
                "span",
                {
                  className: u ? "text-sky-300 font-medium" : "text-ha-muted",
                  children: b
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ t(
          le,
          {
            icon: /* @__PURE__ */ t(Qn, { className: "h-3.5 w-3.5 text-purple-400" }),
            label: "OpenHVAC Firmware",
            badge: /* @__PURE__ */ t("span", { className: "font-mono text-[11px] px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20 font-medium", children: e.latest_release_info?.is_prerelease ? "Pre-release" : "Release" }),
            value: /* @__PURE__ */ t("div", { className: "flex items-baseline gap-1.5", children: [
              /* @__PURE__ */ t("span", { className: "font-bold", children: /* @__PURE__ */ t(
                Ne,
                {
                  value: e.installed_version ? e.installed_version.startsWith("v") ? e.installed_version : `v${e.installed_version}` : null
                }
              ) }),
              c && /* @__PURE__ */ t("span", { className: "text-[11px] font-sans font-medium text-amber-400", children: [
                "(Update: ",
                d,
                ")"
              ] })
            ] }),
            subValue: /* @__PURE__ */ t("span", { children: [
              "Commit: ",
              /* @__PURE__ */ t("span", { className: "text-ha-text font-medium", children: h })
            ] })
          }
        ),
        /* @__PURE__ */ t(
          le,
          {
            icon: /* @__PURE__ */ t(Me, { className: "h-3.5 w-3.5 text-emerald-400" }),
            label: "PCB Revision",
            badge: /* @__PURE__ */ t("span", { className: "font-mono text-[11px] px-2 py-0.5 rounded bg-ha-card-subtle text-ha-text border border-ha-border font-medium", children: /* @__PURE__ */ t(Ne, { value: e.board_rev }) }),
            value: /* @__PURE__ */ t(Ne, { value: e.model }),
            subValue: /* @__PURE__ */ t("span", { children: [
              "MAC: ",
              /* @__PURE__ */ t("span", { className: "text-ha-text font-medium", children: /* @__PURE__ */ t(Ne, { value: e.mac }) }),
              n.dieTemp && /* @__PURE__ */ t(D, { children: [
                " • ",
                /* @__PURE__ */ t("span", { className: "text-ha-text font-medium", children: n.dieTemp })
              ] })
            ] })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ t("div", { children: [
      /* @__PURE__ */ t(
        gt,
        {
          icon: /* @__PURE__ */ t($e, { className: "h-3.5 w-3.5 text-sky-400" }),
          title: "Pre-Flight System & Safety Readiness"
        }
      ),
      /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3", children: [
        /* @__PURE__ */ t(
          le,
          {
            icon: /* @__PURE__ */ t(
              Lt,
              {
                className: `h-3.5 w-3.5 ${a.isFault || a.health.status === "critical" ? "text-rose-400" : "text-emerald-400"}`
              }
            ),
            label: "MCU Rail Voltage",
            value: /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ t("span", { children: a.raw }),
              e.is_online !== !1 && a.health.label !== "Offline" && /* @__PURE__ */ t(
                "span",
                {
                  className: `text-[11px] px-1.5 py-0.5 rounded font-sans font-semibold border ${a.isFault || a.health.status === "critical" ? "bg-rose-500/20 text-rose-300 border-rose-500/30" : a.health.status === "warning" && a.health.label !== "OK" ? "bg-amber-500/20 text-amber-300 border-amber-500/30" : "bg-emerald-500/10 text-emerald-400 border-emerald-500/25"}`,
                  children: a.health.label
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ t(
          le,
          {
            icon: /* @__PURE__ */ t(wo, { className: `h-3.5 w-3.5 ${s.wifiSignal.color}` }),
            label: "Wi-Fi & LAN",
            badge: s.isWifiFallback ? /* @__PURE__ */ t(Yr, { source: "entity" }) : void 0,
            value: /* @__PURE__ */ t("span", { className: s.wifiSignal.color, children: s.wifiSignal.label }),
            subValue: `${s.host}:${s.port}`
          }
        ),
        /* @__PURE__ */ t(
          le,
          {
            icon: /* @__PURE__ */ t(Me, { className: "h-3.5 w-3.5 text-sky-400" }),
            label: "Boot Partition",
            value: /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ t("span", { className: "text-sky-400", children: n.activeSlot }),
              e.flash_status === "verifying" && /* @__PURE__ */ t("span", { className: "text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/25 animate-pulse", children: "TRIAL" })
            ] }),
            subValue: n.activeSlot === "ota_0" ? "Target: ota_1" : n.activeSlot === "ota_1" ? "Target: ota_0" : void 0
          }
        ),
        /* @__PURE__ */ t(
          le,
          {
            icon: /* @__PURE__ */ t(
              Tn,
              {
                className: `h-3.5 w-3.5 ${o.isHealthy ? "text-emerald-400" : "text-ha-muted"}`
              }
            ),
            label: "HVAC Bus Cable",
            value: o.cableDisconnected ? /* @__PURE__ */ t("span", { className: "text-rose-400", children: "Disconnected" }) : o.polarityReversed ? /* @__PURE__ */ t("span", { className: "text-amber-400", children: "Inverted" }) : o.isHealthy ? /* @__PURE__ */ t("span", { className: "text-emerald-400 flex items-center gap-1 font-sans", children: [
              /* @__PURE__ */ t(ye, { className: "h-3.5 w-3.5" }),
              "Active"
            ] }) : /* @__PURE__ */ t("span", { className: "text-ha-muted font-normal", children: "Offline" }),
            subValue: s.uptime
          }
        )
      ] })
    ] })
  ] });
}, Ro = Br(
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
), H = W(
  ({
    className: e,
    variant: r,
    size: a,
    isLoading: o = !1,
    loadingText: n,
    leftIcon: s,
    rightIcon: i,
    children: l,
    disabled: c,
    ...d
  }, m) => /* @__PURE__ */ t(
    "button",
    {
      ref: m,
      disabled: c || o,
      "aria-busy": o,
      className: V(Ro({ variant: r, size: a, className: e })),
      ...d,
      children: o ? /* @__PURE__ */ t(D, { children: [
        /* @__PURE__ */ t(J, { className: "h-3.5 w-3.5 animate-spin shrink-0 mr-1.5" }),
        /* @__PURE__ */ t("span", { children: n || l })
      ] }) : /* @__PURE__ */ t(D, { children: [
        s && /* @__PURE__ */ t("span", { className: "mr-1.5 shrink-0 inline-flex items-center", children: s }),
        l,
        i && /* @__PURE__ */ t("span", { className: "ml-1.5 shrink-0 inline-flex items-center", children: i })
      ] })
    }
  )
);
H.displayName = "Button";
const Ve = Je({
  open: !1,
  setOpen: () => {
  }
}), sa = ({ value: e, onValueChange: r, disabled: a, children: o }) => {
  const [n, s] = E(!1);
  return /* @__PURE__ */ t(
    Ve.Provider,
    {
      value: {
        value: e,
        onValueChange: r,
        open: n,
        setOpen: s,
        disabled: a
      },
      children: /* @__PURE__ */ t("div", { className: "relative w-full", children: o })
    }
  );
}, ia = ({ placeholder: e, children: r }) => {
  const { value: a } = te(Ve);
  return /* @__PURE__ */ t("span", { className: "truncate block font-medium", children: r || a || e || "Select option..." });
}, Pt = W(({ className: e, children: r, ...a }, o) => {
  const { open: n, setOpen: s, disabled: i } = te(Ve);
  return /* @__PURE__ */ t(
    "button",
    {
      ref: o,
      type: "button",
      disabled: i,
      onClick: () => !i && s(!n),
      className: V(
        "flex h-10 w-full items-center justify-between rounded-lg border border-ha-border bg-ha-card px-3.5 py-2 text-sm text-ha-text shadow-sm placeholder:text-ha-muted/60 focus:outline-none focus:ring-1 focus:ring-sky-500 disabled:cursor-not-allowed disabled:opacity-50",
        e
      ),
      ...a,
      children: [
        /* @__PURE__ */ t("div", { className: "flex-1 text-left truncate", children: r }),
        /* @__PURE__ */ t(
          At,
          {
            className: V(
              "h-4 w-4 opacity-60 ml-2 shrink-0 transition-transform duration-150",
              n && "rotate-180"
            )
          }
        )
      ]
    }
  );
});
Pt.displayName = "SelectTrigger";
const zt = W(({ className: e, children: r, ...a }, o) => {
  const { open: n, setOpen: s } = te(Ve), i = ue(null);
  return K(() => {
    if (!n) return;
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
  }, [n, s]), n ? /* @__PURE__ */ t(
    "div",
    {
      ref: (l) => {
        i.current = l, typeof o == "function" ? o(l) : o && (o.current = l);
      },
      className: V(
        "absolute top-full left-0 mt-1.5 z-50 w-full min-w-[8rem] max-h-64 overflow-y-auto rounded-lg border border-ha-border bg-ha-card text-ha-text shadow-2xl p-1.5 animate-in fade-in zoom-in-95 duration-100",
        e
      ),
      ...a,
      children: r
    }
  ) : null;
});
zt.displayName = "SelectContent";
const Eo = W(({ className: e, ...r }, a) => /* @__PURE__ */ t(
  "div",
  {
    ref: a,
    className: V(
      "px-3 py-1.5 text-xs font-semibold text-ha-muted",
      e
    ),
    ...r
  }
));
Eo.displayName = "SelectLabel";
const Ze = W(({ className: e, children: r, value: a, ...o }, n) => {
  const { value: s, onValueChange: i, setOpen: l } = te(Ve), c = s === a;
  return /* @__PURE__ */ t(
    "div",
    {
      ref: n,
      role: "option",
      "aria-selected": c,
      onClick: () => {
        i?.(a), l(!1);
      },
      className: V(
        "relative flex w-full cursor-pointer select-none items-center rounded-md py-2 pl-3 pr-8 text-sm outline-none hover:bg-ha-card-subtle hover:text-ha-text transition-colors",
        c && "bg-ha-card-subtle text-ha-primary font-semibold",
        e
      ),
      ...o,
      children: [
        /* @__PURE__ */ t("span", { className: "truncate", children: r }),
        c && /* @__PURE__ */ t("span", { className: "absolute right-2.5 flex h-4 w-4 items-center justify-center", children: /* @__PURE__ */ t(Le, { className: "h-4 w-4 text-sky-400" }) })
      ]
    }
  );
});
Ze.displayName = "SelectItem";
const jo = W(({ className: e, ...r }, a) => /* @__PURE__ */ t(
  "div",
  {
    ref: a,
    className: V("-mx-1 my-1 h-px bg-ha-border", e),
    ...r
  }
));
jo.displayName = "SelectSeparator";
const Bo = ({
  selectedBrand: e,
  availableBrands: r,
  brandDescriptorsMap: a = {},
  disabled: o = !1,
  onBrandChange: n
}) => {
  const s = q.useMemo(() => {
    const l = r.length > 0 ? r : [e];
    return Array.from(new Set(l));
  }, [r, e]), i = a[e.toLowerCase()] || pt(e);
  return /* @__PURE__ */ t("div", { children: [
    /* @__PURE__ */ t("label", { className: "text-xs font-semibold text-ha-muted mb-1.5 block", children: "HVAC Protocol Engine" }),
    /* @__PURE__ */ t(
      sa,
      {
        value: e,
        disabled: o,
        onValueChange: n,
        children: [
          /* @__PURE__ */ t(Pt, { children: /* @__PURE__ */ t(ia, { placeholder: "Select HVAC brand", children: i }) }),
          /* @__PURE__ */ t(zt, { children: s.map((l) => /* @__PURE__ */ t(Ze, { value: l, children: a[l.toLowerCase()] || pt(l) }, l)) })
        ]
      }
    )
  ] });
}, Oo = ({
  selectedVersion: e,
  versionOptions: r,
  latestVersion: a,
  disabled: o = !1,
  onVersionChange: n,
  onViewChangelog: s
}) => {
  const i = r.length > 0, { stableVersions: l, prereleaseVersions: c } = q.useMemo(() => {
    const h = [], f = [];
    return r.forEach((g) => {
      (g.includes("/") ? g.split("/").pop() : g).includes("-") ? f.push(g) : h.push(g);
    }), { stableVersions: h, prereleaseVersions: f };
  }, [r]), d = e && r.includes(e) ? e : i ? r[0] : "", m = d.includes("/") ? d.split("/").pop() : d, u = m.includes("-");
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
            /* @__PURE__ */ t(Pe, { className: "h-3 w-3" }),
            /* @__PURE__ */ t("span", { children: "Changelog" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ t(
      sa,
      {
        value: i ? d : "",
        disabled: o || !i,
        onValueChange: n,
        children: [
          /* @__PURE__ */ t(Pt, { className: i ? "" : "opacity-60 bg-ha-bg/40", children: /* @__PURE__ */ t(ia, { placeholder: "No release on Git", children: i && m ? /* @__PURE__ */ t("span", { children: [
            m,
            " ",
            u ? "(Pre-release)" : ""
          ] }) : /* @__PURE__ */ t("span", { className: "text-ha-muted/50 italic font-normal", children: "No release available on Git" }) }) }),
          /* @__PURE__ */ t(zt, { children: i ? /* @__PURE__ */ t(D, { children: [
            l.length === 0 ? /* @__PURE__ */ t("div", { className: "px-2.5 py-1.5 text-[11px] text-ha-muted/50 font-mono italic border-b border-ha-border/40", children: "No major release yet" }) : l.map((h) => {
              const f = h.includes("/") ? h.split("/").pop() : h;
              return /* @__PURE__ */ t(Ze, { value: h, children: [
                /* @__PURE__ */ t("span", { className: "font-mono", children: f }),
                /* @__PURE__ */ t("span", { className: "text-xs text-ha-muted ml-2 font-normal", children: "(Stable)" }),
                (h === a || f === a) && /* @__PURE__ */ t("span", { className: "ml-1.5 text-[11px] text-emerald-400 font-semibold font-sans", children: "(Latest)" })
              ] }, h);
            }),
            c.length > 0 && /* @__PURE__ */ t(D, { children: [
              /* @__PURE__ */ t("div", { className: "px-2.5 pt-2 pb-1 text-[10px] font-semibold text-fuchsia-400 uppercase tracking-wider font-mono", children: "Pre-releases" }),
              c.map((h) => {
                const f = h.includes("/") ? h.split("/").pop() : h;
                return /* @__PURE__ */ t(Ze, { value: h, children: [
                  /* @__PURE__ */ t("span", { className: "font-mono text-fuchsia-300", children: f }),
                  /* @__PURE__ */ t("span", { className: "text-xs text-fuchsia-400/80 ml-2 font-normal", children: "(Pre-release)" }),
                  (h === a || f === a) && /* @__PURE__ */ t("span", { className: "ml-1.5 text-[11px] text-emerald-400 font-semibold font-sans", children: "(Latest)" })
                ] }, h);
              })
            ] })
          ] }) : /* @__PURE__ */ t("div", { className: "p-3 text-center text-xs text-ha-muted/60 italic font-mono", children: "No firmware release published on Git yet" }) })
        ]
      }
    )
  ] });
}, Vt = W(
  ({ className: e, value: r = 0, ...a }, o) => /* @__PURE__ */ t(
    "div",
    {
      ref: o,
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": r,
      className: V(
        "relative h-2.5 w-full overflow-hidden rounded-full bg-ha-card-subtle border border-ha-border",
        e
      ),
      ...a,
      children: /* @__PURE__ */ t(
        "div",
        {
          className: "h-full bg-ha-primary transition-all duration-300",
          style: { width: `${Math.min(Math.max(r || 0, 0), 100)}%` }
        }
      )
    }
  )
);
Vt.displayName = "Progress";
const Uo = ({
  isOnline: e,
  isFlashing: r,
  isSubmitting: a,
  hasReleases: o,
  isIdentical: n,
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
      /* @__PURE__ */ t(Vt, { value: s, className: "h-2.5" })
    ] });
  const m = c ? c.split("/").pop() : "", u = l || (e ? a ? "Initiating OTA..." : o ? n ? "Re-flash Selected Firmware" : m ? `Flash Firmware (${m})` : "Flash Differential Firmware" : "No Release Available" : "Device Offline");
  return /* @__PURE__ */ t("div", { className: "space-y-2 pt-1", children: [
    /* @__PURE__ */ t("div", { className: "flex items-center gap-3", children: /* @__PURE__ */ t(
      H,
      {
        size: "sm",
        onClick: d,
        disabled: !e || a || !o,
        className: "h-10 px-4 text-sm font-medium flex items-center gap-2 bg-sky-600 hover:bg-sky-500 text-white shadow-sm transition-all",
        children: [
          /* @__PURE__ */ t(Ir, { className: "h-4 w-4" }),
          /* @__PURE__ */ t("span", { children: u })
        ]
      }
    ) }),
    !o && /* @__PURE__ */ t("p", { className: "text-xs text-ha-muted/60 flex items-center gap-1.5 italic font-sans pt-0.5", children: [
      /* @__PURE__ */ t(Ur, { className: "h-3.5 w-3.5 text-ha-muted/50 shrink-0" }),
      /* @__PURE__ */ t("span", { children: "No compiled firmware binaries have been published on GitHub for this brand yet." })
    ] })
  ] });
}, Io = ({
  isPrerelease: e,
  errorMessage: r,
  onViewChangelog: a
}) => r ? /* @__PURE__ */ t("div", { className: "p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-center gap-2", children: [
  /* @__PURE__ */ t(Ur, { className: "h-4 w-4 shrink-0 text-rose-400" }),
  /* @__PURE__ */ t("span", { children: r })
] }) : e ? /* @__PURE__ */ t("div", { className: "p-2.5 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/25 text-fuchsia-300 text-xs flex flex-wrap items-center justify-between gap-2 font-sans", children: [
  /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ t(et, { className: "h-3.5 w-3.5 shrink-0 text-fuchsia-400" }),
    /* @__PURE__ */ t("span", { children: "Experimental pre-release build. Active telemetry guards and dual-partition OTA rollback protection enabled." })
  ] }),
  a && /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      onClick: a,
      className: "inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 font-medium underline underline-offset-2 shrink-0 cursor-pointer",
      children: [
        /* @__PURE__ */ t(Pe, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ t("span", { children: "View Changelog" })
      ]
    }
  )
] }) : null, qo = ({
  currentBrand: e,
  currentVersion: r,
  latestVersion: a,
  availableBrands: o,
  availableBrandDescriptors: n,
  availableVersions: s,
  brandAvailableVersions: i,
  isOnline: l,
  isFlashing: c,
  progress: d,
  statusMessage: m,
  selectedBrand: u,
  selectedVersion: b,
  isSubmitting: h,
  errorMessage: f,
  onBrandChange: g,
  onVersionChange: _,
  onFlash: C,
  onViewChangelog: y,
  buttonLabel: p,
  compact: N = !1
}) => {
  const w = !!(e && r && u.toLowerCase() === e.toLowerCase() && b.toLowerCase() === r.toLowerCase()), x = q.useMemo(() => {
    const A = {};
    return n?.forEach((L) => {
      A[L.key.toLowerCase()] = L.label;
    }), A;
  }, [n]), S = q.useMemo(() => {
    const A = u.toLowerCase();
    return i && Array.isArray(i[A]) ? i[A] : e && A === e.toLowerCase() ? s || [] : [];
  }, [i, u, e, s]), z = S.length > 0, j = b ? b.includes("-") : !1;
  return q.useEffect(() => {
    z ? (!b || !S.includes(b)) && _(S[0]) : b && _("");
  }, [z, S, b, _]), /* @__PURE__ */ t("div", { className: "space-y-3.5 font-sans", children: [
    !N && /* @__PURE__ */ t(
      gt,
      {
        icon: /* @__PURE__ */ t(Te, { className: "h-4 w-4 text-sky-400" }),
        title: "Firmware Lifecycle & Differential Flashing",
        className: "mb-1.5"
      }
    ),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
      /* @__PURE__ */ t(
        Bo,
        {
          selectedBrand: u,
          availableBrands: o,
          brandDescriptorsMap: x,
          disabled: c || h,
          onBrandChange: g
        }
      ),
      /* @__PURE__ */ t(
        Oo,
        {
          selectedVersion: b,
          versionOptions: S,
          latestVersion: a ?? void 0,
          disabled: c || h,
          onVersionChange: _,
          onViewChangelog: y
        }
      )
    ] }),
    /* @__PURE__ */ t(
      Io,
      {
        isPrerelease: j,
        errorMessage: f,
        onViewChangelog: y && b ? () => y(b) : void 0
      }
    ),
    /* @__PURE__ */ t(
      Uo,
      {
        isOnline: l,
        isFlashing: c,
        isSubmitting: h,
        hasReleases: z,
        isIdentical: w,
        progress: d,
        statusMessage: m,
        buttonLabel: p,
        selectedVersion: b,
        onFlash: C
      }
    )
  ] });
}, la = qo, Wo = () => {
  const e = k((p) => p.fleetSummary), r = k((p) => p.fleetNodes), a = k((p) => p.isRefreshing), o = k((p) => p.refreshFleet), n = k((p) => p.setActiveModal), s = k((p) => p.batchFlash);
  e?.brand_versions;
  const i = Object.keys(e?.brands || {}), l = i.length === 1, c = l ? i[0] : null, m = !!k((p) => p.mockAllUpdatesAvailable), u = !!(e?.has_stable_release || e?.latest_stable_version || r.some((p) => !!p.latest_stable_version) || m), b = e?.latest_stable_version || r.find((p) => !!p.latest_stable_version)?.latest_stable_version || (m ? "v1.0.0" : null), h = b ? b.includes("/") ? b.split("/").pop() : b : null, f = u || m ? r.filter(
    (p) => m || !!p.latest_stable_version && St(p.installed_version, p.latest_stable_version)
  ) : [], g = f.length, _ = u && r.length > 0 && g === 0, C = Array.from(
    new Set(f.map((p) => (p.brand || "—").toUpperCase()))
  ), y = () => {
    const N = r[0] || {
      entry_id: "fleet_latest",
      node_id: "fleet_latest",
      name: "OpenHVAC Fleet",
      installed_version: h || "—",
      latest_version: h || "—",
      brand: c || null
    };
    n("changelog", N);
  };
  return /* @__PURE__ */ t(
    ze,
    {
      variant: g > 0 ? "warning" : "default",
      padding: "default",
      className: "transition-all duration-200",
      children: /* @__PURE__ */ t("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4", children: [
        /* @__PURE__ */ t("div", { className: "flex items-start sm:items-center gap-3 sm:gap-3.5 min-w-0", children: [
          /* @__PURE__ */ t(
            "div",
            {
              className: `h-9 w-9 sm:h-11 sm:w-11 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 border ${g > 0 ? "bg-amber-500/15 border-amber-500/30 text-amber-400" : u ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : "bg-ha-card-subtle border-ha-border text-ha-muted"}`,
              children: g > 0 ? /* @__PURE__ */ t(En, { className: "h-5 w-5 sm:h-6 sm:w-6" }) : /* @__PURE__ */ t(Ae, { className: "h-5 w-5 sm:h-6 sm:w-6" })
            }
          ),
          /* @__PURE__ */ t("div", { className: "min-w-0", children: [
            /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2", children: [
              /* @__PURE__ */ t("h2", { className: "text-sm sm:text-base font-bold text-ha-text tracking-tight flex items-center gap-1.5 sm:gap-2", children: [
                /* @__PURE__ */ t("span", { children: "Fleet Firmware" }),
                u && h ? l && c && /* @__PURE__ */ t("span", { className: "font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-400 border border-sky-500/30 font-medium", children: [
                  c.toUpperCase(),
                  " • ",
                  h
                ] }) : /* @__PURE__ */ t("span", { className: "font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full bg-ha-card-subtle text-ha-muted border border-ha-border font-medium", children: "No Stable Release" })
              ] }),
              u ? /* @__PURE__ */ t("span", { className: "font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full border font-medium bg-ha-card-subtle text-ha-text border-ha-border", children: "Stable Channel" }) : /* @__PURE__ */ t("span", { className: "font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full border font-medium bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30", children: "Pre-release Testing" }),
              g > 0 ? /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/30", children: [
                /* @__PURE__ */ t(et, { className: "h-3 w-3" }),
                /* @__PURE__ */ t("span", { children: [
                  g,
                  " ",
                  g === 1 ? "Node" : "Nodes",
                  " Outdated"
                ] })
              ] }) : u && _ ? /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30", children: [
                /* @__PURE__ */ t(Ae, { className: "h-3 w-3" }),
                /* @__PURE__ */ t("span", { children: "All Up to Date" })
              ] }) : /* @__PURE__ */ t("span", { className: "hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-ha-card-subtle text-ha-muted border border-ha-border", children: "No Major Release Yet" })
            ] }),
            /* @__PURE__ */ t("p", { className: "text-xs sm:text-sm text-ha-muted mt-1 leading-relaxed", children: g > 0 ? /* @__PURE__ */ t("span", { children: [
              "Differential OTA update ready for",
              " ",
              /* @__PURE__ */ t("strong", { className: "text-ha-text font-semibold", children: C.join(", ") }),
              ". Controllers can be updated over LAN without losing calibration."
            ] }) : u ? /* @__PURE__ */ t("span", { children: "Your OpenHVAC controllers are running the verified stable release with active telemetry guards." }) : /* @__PURE__ */ t("span", { children: "No production stable release on GitHub yet. Individual controllers can be tested with pre-release builds below." }) })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-2 w-full sm:w-auto sm:flex sm:items-center sm:gap-2.5 shrink-0 pt-1 sm:pt-0", children: [
          /* @__PURE__ */ t(
            H,
            {
              variant: "outline",
              size: "sm",
              onClick: y,
              className: "h-9 px-3 sm:px-3.5 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
              children: [
                /* @__PURE__ */ t(Pe, { className: "h-4 w-4 text-sky-400 shrink-0" }),
                /* @__PURE__ */ t("span", { className: "truncate", children: "Changelog" })
              ]
            }
          ),
          /* @__PURE__ */ t(
            H,
            {
              variant: "outline",
              size: "sm",
              disabled: a,
              onClick: () => o(),
              className: "h-9 px-3 sm:px-3.5 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
              children: [
                /* @__PURE__ */ t(
                  Wr,
                  {
                    className: `h-4 w-4 text-sky-400 shrink-0 ${a ? "animate-spin" : ""}`
                  }
                ),
                /* @__PURE__ */ t("span", { className: "truncate", children: a ? "Checking..." : "Check Updates" })
              ]
            }
          ),
          g > 0 && h && /* @__PURE__ */ t(
            H,
            {
              size: "sm",
              onClick: () => s(h),
              className: "col-span-2 sm:col-span-1 h-9 px-4 text-xs sm:text-sm bg-amber-600 hover:bg-amber-500 text-white font-medium flex items-center justify-center gap-2 shadow-sm transition-colors",
              children: [
                /* @__PURE__ */ t(Mt, { className: "h-4 w-4 shrink-0" }),
                /* @__PURE__ */ t("span", { children: [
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
}, rr = 233, ar = 2882360370, Go = 1330140739, Ko = 1984 * 1024, Zo = ["linkerlabs.openhvac", "openhvac"];
function ce(e, r, a) {
  const o = [];
  for (let n = 0; n < a; n++) {
    const s = e.getUint8(r + n);
    if (s === 0) break;
    o.push(s);
  }
  return String.fromCharCode(...o).trim();
}
async function Qo(e) {
  const r = e.size;
  if (!e.name.toLowerCase().endsWith(".ota.bin"))
    return {
      isValid: !1,
      projectName: "unknown",
      version: "unknown",
      brand: "unknown",
      buildTimestamp: "unknown",
      idfVersion: "unknown",
      elfSha256: "—",
      fileSize: r,
      rejectionReason: `Invalid file extension ('${e.name}'). Only differential OTA images ending strictly in '.ota.bin' are permitted (e.g. 'openhvac-mitsubishi-0.1.0.ota.bin'). Factory binaries (.bin) cannot be flashed over LAN.`
    };
  if (r < 256)
    return {
      isValid: !1,
      projectName: "unknown",
      version: "unknown",
      brand: "unknown",
      buildTimestamp: "unknown",
      idfVersion: "unknown",
      elfSha256: "—",
      fileSize: r,
      rejectionReason: "File is too small to be a valid ESP32 firmware binary."
    };
  if (r > Ko)
    return {
      isValid: !1,
      projectName: "unknown",
      version: "unknown",
      brand: "unknown",
      buildTimestamp: "unknown",
      idfVersion: "unknown",
      elfSha256: "—",
      fileSize: r,
      rejectionReason: `File size (${(r / 1024 / 1024).toFixed(2)} MB) exceeds the 1.98 MB partition capacity limit.`
    };
  const a = Math.min(r, 256 * 1024), n = await e.slice(0, a).arrayBuffer(), s = new DataView(n), i = s.getUint8(0);
  if (i !== rr)
    return {
      isValid: !1,
      projectName: "unknown",
      version: "unknown",
      brand: "unknown",
      buildTimestamp: "unknown",
      idfVersion: "unknown",
      elfSha256: "—",
      fileSize: r,
      rejectionReason: `Invalid ESP32 image header: expected magic byte 0x${rr.toString(16).toUpperCase()}, found 0x${i.toString(16).toUpperCase()}.`
    };
  let l = -1;
  const c = a - 176;
  for (let p = 32; p <= c; p += 4)
    if (s.getUint32(p, !0) === ar) {
      l = p;
      break;
    }
  if (l === -1) {
    for (let p = 0; p <= c; p++)
      if (s.getUint32(p, !0) === ar) {
        l = p;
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
      fileSize: r,
      rejectionReason: "Missing ESP-IDF application descriptor (esp_app_desc_t). File is not a valid compiled ESP32 firmware image."
    };
  const d = ce(s, l + 16, 32), m = ce(s, l + 48, 32), u = ce(s, l + 80, 16), b = ce(s, l + 96, 16), h = ce(s, l + 112, 32);
  let f = "";
  for (let p = 0; p < 32; p++) {
    const N = s.getUint8(l + 144 + p);
    f += N.toString(16).padStart(2, "0");
  }
  const g = m.toLowerCase();
  if (!Zo.some(
    (p) => g === p || g.startsWith(`${p}.`) || g.startsWith(`${p}-`)
  ))
    return {
      isValid: !1,
      projectName: m || "unknown",
      version: d || "unknown",
      brand: "unknown",
      buildTimestamp: `${b} ${u}`.trim() || "unknown",
      idfVersion: h || "unknown",
      elfSha256: f,
      fileSize: r,
      rejectionReason: `Foreign project binary rejected ('${m || "unknown"}'). Only official LinkerLabs OpenHVAC firmware ('linkerlabs.openhvac') is allowed.`
    };
  let C = "universal", y = d;
  for (let p = 0; p <= a - 80; p += 4)
    if (s.getUint32(p, !0) === Go) {
      const N = ce(s, p + 8, 16), w = ce(s, p + 24, 16);
      N && (C = N), w && (y = w);
      break;
    }
  return {
    isValid: !0,
    projectName: m,
    version: y || "custom",
    brand: C,
    buildTimestamp: `${b} ${u}`.trim() || "unknown",
    idfVersion: h,
    elfSha256: f,
    fileSize: r
  };
}
function Yo(e, r) {
  const a = k((w) => w.hass), o = k((w) => w.fetchFleet), [n, s] = E(null), [i, l] = E(null), [c, d] = E(!1), [m, u] = E(!1), [b, h] = E(0), [f, g] = E(null), [_, C] = E(null), y = _e(async (w) => {
    s(w), g(null), C(null), d(!0);
    try {
      const x = await Qo(w);
      l(x), x.isValid || g(x.rejectionReason || "Invalid firmware image.");
    } catch (x) {
      const S = x instanceof Error ? x.message : String(x);
      g(`Failed to inspect binary: ${S}`), l(null);
    } finally {
      d(!1);
    }
  }, []), p = _e(() => {
    s(null), l(null), g(null), C(null), h(0), u(!1);
  }, []), N = _e(async () => {
    if (!(!n || !i || !i.isValid || !e || !a)) {
      u(!0), g(null), h(0);
      try {
        const w = a.auth, x = w?.data?.access_token || w?.accessToken || w?._accessToken || "", S = new FormData();
        S.append("file", n, n.name);
        const z = await new Promise((A, L) => {
          const M = new XMLHttpRequest();
          M.open("POST", "/api/linkerlabs/ota_upload", !0), x && M.setRequestHeader("Authorization", `Bearer ${x}`), M.upload.onprogress = (F) => {
            if (F.lengthComputable) {
              const G = Math.min(100, Math.round(F.loaded / F.total * 100));
              h(G);
            }
          }, M.onload = () => {
            if (M.status >= 200 && M.status < 300)
              try {
                const F = JSON.parse(M.responseText);
                F.success && F.staging_id ? A(F.staging_id) : L(new Error(F.message || F.error || "Upload failed"));
              } catch {
                L(new Error("Invalid response from server"));
              }
            else
              try {
                const F = JSON.parse(M.responseText);
                L(new Error(F.message || F.error || `HTTP ${M.status}`));
              } catch {
                L(new Error(`Server upload rejected with HTTP ${M.status}`));
              }
          }, M.onerror = () => {
            L(new Error("Network connection error during upload"));
          }, M.send(S);
        }), j = await I(a, {
          type: "linkerlabs/fleet/flash_manual",
          entry_id: e.entry_id,
          staging_id: z
        });
        if (!j || j.success === !1)
          throw new Error("Failed to initiate OTA flashing task on node");
        await o(!0), r && r();
      } catch (w) {
        const x = w instanceof Error ? w.message : String(w);
        g(x);
      } finally {
        u(!1);
      }
    }
  }, [n, i, e, a, o, r]);
  return {
    file: n,
    inspection: i,
    isInspecting: c,
    isUploading: m,
    uploadProgress: b,
    error: f,
    successMessage: _,
    handleSelectFile: y,
    handleClear: p,
    handleUploadAndFlash: N
  };
}
function nr(e) {
  if (e === 0) return "0 Bytes";
  const r = 1024, a = ["Bytes", "KB", "MB"], o = Math.floor(Math.log(e) / Math.log(r));
  return `${parseFloat((e / Math.pow(r, o)).toFixed(2))} ${a[o]}`;
}
const Xo = ({
  open: e,
  onClose: r,
  node: a
}) => {
  const o = ue(null), [n, s] = E(!1), i = k((S) => S.expandedNodes), l = k((S) => S.toggleAccordion), {
    file: c,
    inspection: d,
    isInspecting: m,
    isUploading: u,
    uploadProgress: b,
    error: h,
    successMessage: f,
    handleSelectFile: g,
    handleClear: _,
    handleUploadAndFlash: C
  } = Yo(a, () => {
    a && !i.has(a.node_id) && l(a.node_id), _(), r();
  });
  if (!a) return null;
  const y = (S) => {
    S.preventDefault(), S.stopPropagation(), s(!0);
  }, p = (S) => {
    S.preventDefault(), S.stopPropagation(), s(!1);
  }, N = (S) => {
    if (S.preventDefault(), S.stopPropagation(), s(!1), S.dataTransfer?.files && S.dataTransfer.files.length > 0) {
      const z = S.dataTransfer.files[0];
      g(z);
    }
  }, w = (S) => {
    const z = S.target;
    z.files && z.files.length > 0 && g(z.files[0]);
  }, x = !c || !d || !d.isValid || m || u || a.is_online === !1;
  return /* @__PURE__ */ t(
    tt,
    {
      open: e,
      onOpenChange: (S) => {
        !S && !u && (_(), r());
      },
      size: "md",
      icon: /* @__PURE__ */ t(ft, { className: "h-5 w-5" }),
      iconClassName: "bg-purple-500/10 text-purple-400 border border-purple-500/20",
      title: /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ t("span", { children: "Manual OTA Binary Flasher" }),
        /* @__PURE__ */ t(
          se,
          {
            variant: "outline",
            className: "font-mono text-[11px] bg-ha-card-subtle text-ha-muted border-ha-border",
            children: a.mac_suffix
          }
        )
      ] }),
      subtitle: /* @__PURE__ */ t("span", { children: [
        "Flash a custom or developer differential ",
        /* @__PURE__ */ t("code", { className: "font-mono text-ha-text font-semibold", children: ".ota.bin" }),
        " directly to ",
        /* @__PURE__ */ t("strong", { children: a.name }),
        " over LAN port 3232."
      ] }),
      footer: /* @__PURE__ */ t("div", { className: "flex items-center justify-between w-full", children: [
        /* @__PURE__ */ t(
          H,
          {
            type: "button",
            variant: "ghost",
            size: "sm",
            onClick: () => {
              _(), r();
            },
            disabled: u,
            className: "text-ha-muted hover:text-ha-text",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ t(
          H,
          {
            type: "button",
            size: "sm",
            onClick: C,
            disabled: x,
            className: "bg-ha-primary hover:bg-ha-primary/90 text-white flex items-center gap-2",
            children: u ? /* @__PURE__ */ t(D, { children: [
              /* @__PURE__ */ t(J, { className: "h-4 w-4 animate-spin shrink-0" }),
              /* @__PURE__ */ t("span", { children: [
                "Uploading to Hub (",
                b,
                "%)..."
              ] })
            ] }) : /* @__PURE__ */ t(D, { children: [
              /* @__PURE__ */ t(ft, { className: "h-4 w-4 shrink-0" }),
              /* @__PURE__ */ t("span", { children: "Upload & Flash Image" })
            ] })
          }
        )
      ] }),
      children: /* @__PURE__ */ t("div", { className: "space-y-4", children: [
        a.is_online === !1 && /* @__PURE__ */ t("div", { className: "rounded-lg bg-rose-500/10 border border-rose-500/30 p-3 text-rose-300 text-xs sm:text-sm flex items-center gap-2.5", children: [
          /* @__PURE__ */ t(xe, { className: "h-4 w-4 text-rose-400 shrink-0" }),
          /* @__PURE__ */ t("span", { children: "Target controller is currently offline. Power on the device to flash." })
        ] }),
        /* @__PURE__ */ t(
          "input",
          {
            ref: o,
            type: "file",
            accept: ".ota.bin",
            onChange: w,
            className: "hidden"
          }
        ),
        !c && /* @__PURE__ */ t(
          "div",
          {
            onDragOver: y,
            onDragLeave: p,
            onDrop: N,
            onClick: () => o.current?.click(),
            className: `border-2 border-dashed rounded-xl p-6 sm:p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-colors ${n ? "border-ha-primary bg-ha-primary/10" : "border-ha-border hover:border-ha-primary/50 bg-ha-card-subtle/40 hover:bg-ha-card-subtle"}`,
            children: [
              /* @__PURE__ */ t("div", { className: "h-12 w-12 rounded-xl bg-ha-card border border-ha-border flex items-center justify-center text-ha-primary mb-3 shadow-inner", children: /* @__PURE__ */ t(Ir, { className: "h-6 w-6" }) }),
              /* @__PURE__ */ t("div", { className: "text-sm font-semibold text-ha-text", children: [
                "Drag & drop your firmware image here, or",
                " ",
                /* @__PURE__ */ t("span", { className: "text-ha-primary underline underline-offset-2", children: "browse" })
              ] }),
              /* @__PURE__ */ t("div", { className: "text-xs text-ha-muted mt-1.5 max-w-sm", children: [
                "Supports ESP32 differential ",
                /* @__PURE__ */ t("span", { className: "font-mono text-ha-text font-semibold", children: ".ota.bin" }),
                " images only (maximum 1.98 MB)."
              ] }),
              /* @__PURE__ */ t("div", { className: "mt-4 flex items-center gap-1.5 text-[11px] font-medium text-ha-muted bg-ha-card px-2.5 py-1 rounded-md border border-ha-border", children: [
                /* @__PURE__ */ t(ye, { className: "h-3.5 w-3.5 text-sky-400 shrink-0" }),
                /* @__PURE__ */ t("span", { children: "Strict Silicon Gate: Only LinkerLabs OpenHVAC images accepted" })
              ] })
            ]
          }
        ),
        m && /* @__PURE__ */ t("div", { className: "rounded-xl border border-ha-border bg-ha-card-subtle/50 p-6 flex flex-col items-center justify-center text-center", children: [
          /* @__PURE__ */ t(J, { className: "h-6 w-6 text-ha-primary animate-spin mb-2" }),
          /* @__PURE__ */ t("div", { className: "text-sm font-medium text-ha-text", children: "Parsing ESP-IDF Binary Headers..." }),
          /* @__PURE__ */ t("div", { className: "text-xs text-ha-muted mt-0.5", children: "Validating signature and partition bounds" })
        ] }),
        c && !m && d && !d.isValid && /* @__PURE__ */ t("div", { className: "space-y-3", children: [
          /* @__PURE__ */ t("div", { className: "rounded-xl bg-rose-500/10 border border-rose-500/30 p-4 text-rose-300", children: /* @__PURE__ */ t("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ t(xe, { className: "h-5 w-5 text-rose-400 shrink-0 mt-0.5" }),
            /* @__PURE__ */ t("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ t("div", { className: "text-sm font-semibold text-rose-200", children: "Firmware Image Rejected" }),
              /* @__PURE__ */ t("div", { className: "text-xs mt-1 text-rose-300/90 leading-relaxed font-sans", children: d.rejectionReason }),
              /* @__PURE__ */ t("div", { className: "text-[11px] text-rose-400 mt-2 font-mono", children: [
                "File: ",
                c.name,
                " (",
                nr(c.size),
                ")"
              ] })
            ] })
          ] }) }),
          /* @__PURE__ */ t(
            H,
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
        c && !m && d && d.isValid && /* @__PURE__ */ t("div", { className: "space-y-3.5", children: [
          /* @__PURE__ */ t("div", { className: "flex items-center justify-between p-3 rounded-lg bg-ha-card-subtle border border-ha-border", children: [
            /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5 min-w-0", children: [
              /* @__PURE__ */ t("div", { className: "h-8 w-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0", children: /* @__PURE__ */ t(Ae, { className: "h-4 w-4" }) }),
              /* @__PURE__ */ t("div", { className: "min-w-0", children: [
                /* @__PURE__ */ t("div", { className: "text-sm font-semibold text-ha-text truncate", children: c.name }),
                /* @__PURE__ */ t("div", { className: "text-xs text-ha-muted font-mono", children: nr(d.fileSize) })
              ] })
            ] }),
            !u && /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: _,
                className: "p-1 rounded-md text-ha-muted hover:text-ha-text hover:bg-ha-border/40 transition",
                title: "Remove selected file",
                children: /* @__PURE__ */ t(Ft, { className: "h-4 w-4" })
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-2 text-xs font-sans", children: [
            /* @__PURE__ */ t("div", { className: "p-2.5 rounded-lg border border-ha-border bg-ha-card", children: [
              /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 text-ha-muted mb-1", children: [
                /* @__PURE__ */ t(ye, { className: "h-3.5 w-3.5 text-emerald-400" }),
                /* @__PURE__ */ t("span", { children: "Project Signature" })
              ] }),
              /* @__PURE__ */ t("div", { className: "font-mono font-semibold text-ha-text truncate", children: d.projectName })
            ] }),
            /* @__PURE__ */ t("div", { className: "p-2.5 rounded-lg border border-ha-border bg-ha-card", children: [
              /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 text-ha-muted mb-1", children: [
                /* @__PURE__ */ t(Te, { className: "h-3.5 w-3.5 text-sky-400" }),
                /* @__PURE__ */ t("span", { children: "Target Chip" })
              ] }),
              /* @__PURE__ */ t("div", { className: "font-semibold text-ha-text", children: "ESP32 (WROOM-32UE)" })
            ] }),
            /* @__PURE__ */ t("div", { className: "p-2.5 rounded-lg border border-ha-border bg-ha-card", children: [
              /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 text-ha-muted mb-1", children: [
                /* @__PURE__ */ t(Me, { className: "h-3.5 w-3.5 text-amber-400" }),
                /* @__PURE__ */ t("span", { children: "Embedded Version" })
              ] }),
              /* @__PURE__ */ t("div", { className: "font-mono font-semibold text-ha-text", children: d.version })
            ] }),
            /* @__PURE__ */ t("div", { className: "p-2.5 rounded-lg border border-ha-border bg-ha-card", children: [
              /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 text-ha-muted mb-1", children: [
                /* @__PURE__ */ t(Xn, { className: "h-3.5 w-3.5 text-purple-400" }),
                /* @__PURE__ */ t("span", { children: "Detected Profile" })
              ] }),
              /* @__PURE__ */ t("div", { className: "font-semibold text-ha-text capitalize", children: d.brand })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "p-2.5 rounded-lg border border-ha-border bg-ha-card-subtle/50 text-[11px] text-ha-muted space-y-1 font-mono", children: [
            /* @__PURE__ */ t("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ t("span", { children: "Build Date:" }),
              /* @__PURE__ */ t("span", { className: "text-ha-text", children: d.buildTimestamp })
            ] }),
            /* @__PURE__ */ t("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ t("span", { children: "ELF SHA-256:" }),
              /* @__PURE__ */ t("span", { className: "text-ha-text truncate max-w-[200px]", title: d.elfSha256, children: [
                d.elfSha256.slice(0, 16),
                "…"
              ] })
            ] })
          ] })
        ] }),
        u && /* @__PURE__ */ t("div", { className: "space-y-2 pt-1 animate-in fade-in-50", children: [
          /* @__PURE__ */ t("div", { className: "flex items-center justify-between text-xs", children: [
            /* @__PURE__ */ t("span", { className: "text-ha-muted", children: "Uploading binary to Home Assistant hub..." }),
            /* @__PURE__ */ t("span", { className: "font-mono font-semibold text-ha-primary", children: [
              b,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ t(Vt, { value: b, className: "h-2" })
        ] }),
        h && /* @__PURE__ */ t("div", { className: "rounded-lg bg-rose-500/10 border border-rose-500/30 p-3 text-rose-300 text-xs flex items-center gap-2", children: [
          /* @__PURE__ */ t(xe, { className: "h-4 w-4 text-rose-400 shrink-0" }),
          /* @__PURE__ */ t("span", { children: h })
        ] }),
        f && !h && /* @__PURE__ */ t("div", { className: "rounded-lg bg-emerald-500/10 border border-emerald-500/30 p-3 text-emerald-300 text-xs flex items-center gap-2", children: [
          /* @__PURE__ */ t(Ae, { className: "h-4 w-4 text-emerald-400 shrink-0" }),
          /* @__PURE__ */ t("span", { children: f })
        ] })
      ] })
    }
  );
}, ca = ({
  node: e,
  onClose: r
}) => {
  const [a, o] = E(!1), n = e.advanced_telemetry || {}, l = Object.values(e.diagnostics || {}).find(
    (f) => f.entity_id.includes("internal_temp") || f.entity_id.includes("die_temp") || f.name?.toLowerCase().includes("internal temp") || f.device_class === "temperature" && f.name?.toLowerCase().includes("internal")
  )?.state, c = n.internal_temp_c !== void 0 && n.internal_temp_c !== null ? `${Number(n.internal_temp_c).toFixed(1)} °C` : "—", d = n.wifi_rssi !== void 0 && n.wifi_rssi !== null ? `${n.wifi_rssi} dBm` : n.initial_rssi !== void 0 && n.initial_rssi !== null ? `${n.initial_rssi} dBm` : "—", m = () => {
    const f = {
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
    navigator.clipboard.writeText(JSON.stringify(f, null, 2)), o(!0), setTimeout(() => o(!1), 2e3);
  }, u = (f) => {
    if (f.telemetry_state === "off" || f.is_online === !1)
      return "0 Hz (Dormant Sleep)";
    if (typeof f.effective_interval_s == "number" && f.effective_interval_s > 0) {
      const g = f.is_focused ? "Focused" : "Background";
      return `${f.effective_interval_s.toFixed(1)}s (${g})`;
    }
    return f.telemetry_state === "real" ? "1.0s (Real-Time)" : f.telemetry_state === "eco" ? "5.0s (Eco Background)" : "Unknown";
  }, b = k((f) => f.hass), h = Hr(e.last_seen, b, {
    withDatePrefix: !1,
    fallback: e.last_seen_time || e.last_seen_formatted
  });
  return /* @__PURE__ */ t("div", { className: "rounded-2xl bg-ha-card/90 backdrop-blur-md border border-white/[0.06] text-ha-text text-xs p-4 sm:p-5 space-y-4 shadow-xl animate-in fade-in-50 duration-150 select-text", children: [
    /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/[0.05]", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ t("div", { className: "p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-xs shrink-0", children: /* @__PURE__ */ t($e, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ t("div", { className: "font-semibold text-sm text-ha-text tracking-tight", children: "Hardware & Fleet Telemetry Inspector" }),
          /* @__PURE__ */ t("div", { className: "text-[11px] text-ha-muted", children: "Live hardware calibration, timing cadences & protocol state engine" })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ t(
          "span",
          {
            className: V(
              "px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border font-mono",
              e.telemetry_state === "real" ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30 animate-pulse" : e.telemetry_state === "eco" ? "bg-sky-500/15 text-sky-400 border-sky-500/30" : "bg-ha-card-subtle text-ha-muted border-white/[0.06]"
            ),
            children: [
              "STATE: ",
              e.telemetry_state?.toUpperCase() || "OFF"
            ]
          }
        ),
        /* @__PURE__ */ t(
          H,
          {
            variant: "outline",
            size: "sm",
            onClick: m,
            className: "h-7 px-2.5 text-xs bg-ha-card-subtle/80 border border-white/[0.08] text-ha-text hover:bg-white/[0.06] rounded-lg gap-1.5 transition",
            title: "Copy full telemetry JSON payload for bug reporting and support",
            children: [
              a ? /* @__PURE__ */ t(Le, { className: "h-3.5 w-3.5 text-emerald-400" }) : /* @__PURE__ */ t(qr, { className: "h-3.5 w-3.5 text-ha-muted" }),
              /* @__PURE__ */ t("span", { children: a ? "Copied" : "Copy Payload" })
            ]
          }
        ),
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: r,
            className: "p-1.5 rounded-lg text-ha-muted hover:text-ha-text hover:bg-white/[0.06] transition",
            title: "Close Inspector",
            children: /* @__PURE__ */ t(Ft, { className: "h-4 w-4" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3", children: [
      /* @__PURE__ */ t("div", { className: "p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight", children: [
          /* @__PURE__ */ t("span", { className: "p-1 rounded-md bg-amber-500/10 text-amber-400 shrink-0", children: /* @__PURE__ */ t($e, { className: "h-3.5 w-3.5" }) }),
          /* @__PURE__ */ t("span", { children: "Cadence & Poller Engine" })
        ] }),
        /* @__PURE__ */ t("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ t(
            R,
            {
              label: "Telemetry State",
              value: e.telemetry_state || "off",
              status: e.telemetry_state === "real" ? "success" : e.telemetry_state === "eco" ? "info" : "muted"
            }
          ),
          /* @__PURE__ */ t(
            R,
            {
              label: "Effective Interval",
              value: u(e),
              status: "info"
            }
          ),
          /* @__PURE__ */ t(
            R,
            {
              label: "Verbose Debug Switch",
              value: e.is_verbose_debug ? "ACTIVE (ON)" : "INACTIVE (OFF)",
              status: e.is_verbose_debug ? "warning" : "muted"
            }
          ),
          /* @__PURE__ */ t(
            R,
            {
              label: "Presence State",
              value: e.presence_state || (e.is_online ? "online" : "offline"),
              status: e.is_online !== !1 ? "success" : "error"
            }
          ),
          /* @__PURE__ */ t(
            R,
            {
              label: "Last Telemetry Seen",
              value: h,
              status: "muted"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight", children: [
          /* @__PURE__ */ t("span", { className: "p-1 rounded-md bg-sky-500/10 text-sky-400 shrink-0", children: /* @__PURE__ */ t(Te, { className: "h-3.5 w-3.5" }) }),
          /* @__PURE__ */ t("span", { children: "Factory Calibration & Silicon" })
        ] }),
        /* @__PURE__ */ t("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ t(
            R,
            {
              label: "Identity Source",
              value: n.identity_source || "—",
              title: n.identity_source
            }
          ),
          /* @__PURE__ */ t(
            R,
            {
              label: "Hardware SKU",
              value: n.hw_sku || "—"
            }
          ),
          /* @__PURE__ */ t(
            R,
            {
              label: "Mfg Batch / CRC",
              value: n.mfg_batch || n.identity_crc ? `${n.mfg_batch || "—"} (${n.identity_crc || "—"})` : "—"
            }
          ),
          /* @__PURE__ */ t(
            R,
            {
              label: "Vref Cal / Divider",
              value: n.cal_vref != null || n.adc_divider != null ? `${n.cal_vref ?? "—"} mV / ${n.adc_divider ?? "—"}` : "—"
            }
          ),
          /* @__PURE__ */ t(
            R,
            {
              label: "Hardware Rev",
              value: e.board_rev || "—"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight", children: [
          /* @__PURE__ */ t("span", { className: "p-1 rounded-md bg-emerald-500/10 text-emerald-400 shrink-0", children: /* @__PURE__ */ t(Lt, { className: "h-3.5 w-3.5" }) }),
          /* @__PURE__ */ t("span", { children: "Power Rails & Transient Dips" })
        ] }),
        /* @__PURE__ */ t("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ t(
            R,
            {
              label: "Supply Rail",
              value: n.supply_voltage !== void 0 ? `${Number(n.supply_voltage).toFixed(2)} V` : "—",
              status: n.power_fault ? "error" : "normal"
            }
          ),
          /* @__PURE__ */ t(
            R,
            {
              label: "Cold Boot Voltage",
              value: n.cold_voltage !== void 0 ? `${Number(n.cold_voltage).toFixed(2)} V` : n.v_cold_mv != null ? `${(n.v_cold_mv / 1e3).toFixed(2)} V` : "—"
            }
          ),
          /* @__PURE__ */ t(
            R,
            {
              label: "Max RF Load Dip",
              value: n.voltage_dip_mv !== void 0 ? `${n.voltage_dip_mv} mV` : "—",
              status: Number(n.voltage_dip_mv || 0) > 300 ? "warning" : "normal"
            }
          ),
          /* @__PURE__ */ t(
            R,
            {
              label: "Power Fault Flag",
              value: n.power_fault ? "FAULT DETECTED" : "NOMINAL",
              status: n.power_fault ? "error" : "success"
            }
          ),
          /* @__PURE__ */ t(
            R,
            {
              label: "Brownouts Counter",
              value: n.brownouts ?? 0,
              status: Number(n.brownouts || 0) > 0 ? "error" : "normal"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight", children: [
          /* @__PURE__ */ t("span", { className: "p-1 rounded-md bg-purple-500/10 text-purple-400 shrink-0", children: /* @__PURE__ */ t(Me, { className: "h-3.5 w-3.5" }) }),
          /* @__PURE__ */ t("span", { children: "ESP32 Heap & Watchdog" })
        ] }),
        /* @__PURE__ */ t("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ t(
            R,
            {
              label: "Free / Min Heap",
              value: `${n.free_heap_kb != null ? Number(n.free_heap_kb).toFixed(0) : "—"} KB / ${n.min_heap_kb != null ? Number(n.min_heap_kb).toFixed(0) : "—"} KB`
            }
          ),
          /* @__PURE__ */ t(
            R,
            {
              label: "Internal Die Temp",
              value: c,
              source: "telemetry",
              sourceTooltip: void 0
            }
          ),
          /* @__PURE__ */ t(
            R,
            {
              label: "Active Partition",
              value: e.active_slot || n.active_slot || "—",
              status: "warning"
            }
          ),
          /* @__PURE__ */ t(
            R,
            {
              label: "Boot Count",
              value: n.boot_count != null ? n.boot_count : "—"
            }
          ),
          /* @__PURE__ */ t(
            R,
            {
              label: "Reset Reason",
              value: n.reset_reason || "—"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight", children: [
          /* @__PURE__ */ t("span", { className: "p-1 rounded-md bg-rose-500/10 text-rose-400 shrink-0", children: /* @__PURE__ */ t(oo, { className: "h-3.5 w-3.5" }) }),
          /* @__PURE__ */ t("span", { children: "HVAC Protocol & Bus Health" })
        ] }),
        /* @__PURE__ */ t("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ t(
            R,
            {
              label: "Cable Disconnected",
              value: n.cable_disconnected ? "DISCONNECTED" : "CONNECTED",
              status: n.cable_disconnected ? "error" : "success"
            }
          ),
          /* @__PURE__ */ t(
            R,
            {
              label: "Polarity Reversed",
              value: n.polarity_reversed ? "INVERTED" : "NORMAL",
              status: n.polarity_reversed ? "error" : "success"
            }
          ),
          /* @__PURE__ */ t(
            R,
            {
              label: "Framing / Parity Errs",
              value: `${n.framing_errors ?? 0} / ${n.parity_errors ?? 0}`,
              status: Number(n.framing_errors || 0) + Number(n.parity_errors || 0) > 0 ? "warning" : "normal"
            }
          ),
          /* @__PURE__ */ t(
            R,
            {
              label: "Profile Mismatch",
              value: n.profile_mismatch ? "MISMATCH" : "OK",
              status: n.profile_mismatch ? "error" : "normal"
            }
          ),
          /* @__PURE__ */ t(
            R,
            {
              label: "HVAC Lib Version",
              value: n.hvac_lib_version || n.driver_lib || "—",
              title: n.hvac_lib_version || n.driver_lib
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight", children: [
          /* @__PURE__ */ t("span", { className: "p-1 rounded-md bg-teal-500/10 text-teal-400 shrink-0", children: /* @__PURE__ */ t(ye, { className: "h-3.5 w-3.5" }) }),
          /* @__PURE__ */ t("span", { children: "Network & HA Bindings" })
        ] }),
        /* @__PURE__ */ t("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ t(
            R,
            {
              label: "Host IP / Port",
              value: `${e.host}:6053`
            }
          ),
          /* @__PURE__ */ t(
            R,
            {
              label: "OTA Stream Port",
              value: e.ota_port || 3232
            }
          ),
          /* @__PURE__ */ t(
            R,
            {
              label: "Wi-Fi RSSI",
              value: d,
              source: "telemetry",
              sourceTooltip: void 0
            }
          ),
          /* @__PURE__ */ t(
            R,
            {
              label: "Config Entry ID",
              value: e.entry_id,
              title: e.entry_id,
              status: "muted"
            }
          ),
          /* @__PURE__ */ t(
            R,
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
}, Jo = ({
  node: e,
  isExpanded: r,
  selectedBrand: a,
  selectedVersion: o,
  isSubmitting: n,
  errorMessage: s,
  onToggle: i,
  onBrandChange: l,
  onVersionChange: c,
  onFlash: d
}) => {
  const m = k((w) => w.setActiveModal), u = k((w) => w.cancelFlash), b = k((w) => w.dismissRollbackAlert), h = k((w) => w.focusNode), f = k((w) => w.probeNode), [g, _] = q.useState(!1);
  q.useEffect(() => {
    if (!g) return;
    const w = e.node_id || e.entry_id;
    return f(e.entry_id), h(w), () => {
      h(null);
    };
  }, [g, e.node_id, e.entry_id, h, f]);
  const C = Rr(e), y = e.is_online !== !1, { hasUpdate: p } = $t(e), N = y && !!C.hasAlert;
  return /* @__PURE__ */ t(
    ze,
    {
      padding: "none",
      className: `mb-4 transition-all ${r ? "overflow-visible" : "overflow-hidden"}`,
      children: [
        /* @__PURE__ */ t(
          "div",
          {
            onClick: () => i(e.node_id),
            className: "flex items-center justify-between p-3.5 sm:p-4.5 cursor-pointer hover:bg-ha-card-subtle/50 transition-colors gap-2.5 sm:gap-3 select-none",
            children: [
              /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1", children: [
                /* @__PURE__ */ t(
                  "div",
                  {
                    className: `p-1.5 sm:p-2 rounded-lg border transition-transform duration-200 shrink-0 ${r ? "bg-ha-card-subtle border-ha-border rotate-180" : "bg-ha-card border-ha-border"}`,
                    children: /* @__PURE__ */ t(At, { className: "h-4 w-4 text-ha-muted" })
                  }
                ),
                /* @__PURE__ */ t(
                  Zr,
                  {
                    isOnline: y,
                    hasUpdate: p,
                    hasError: N
                  }
                ),
                /* @__PURE__ */ t("div", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ t("div", { className: "text-sm sm:text-base font-semibold text-ha-text truncate", children: e.name || "OpenHVAC" }),
                  /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-ha-muted mt-0.5 font-mono", children: [
                    /* @__PURE__ */ t("span", { className: "text-ha-text font-sans", children: e.area || "Unassigned" }),
                    /* @__PURE__ */ t("span", { children: "•" }),
                    /* @__PURE__ */ t("span", { className: "text-ha-muted", children: [
                      e.host,
                      !y && " (Offline)"
                    ] }),
                    e.serial_number && /* @__PURE__ */ t(D, { children: [
                      /* @__PURE__ */ t("span", { children: "•" }),
                      /* @__PURE__ */ t("span", { className: "text-ha-muted/80", children: [
                        "SN: ",
                        e.serial_number
                      ] })
                    ] })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 sm:gap-2 shrink-0", children: [
                (e.has_rollback_alert || e.rollback_alert?.active) && /* @__PURE__ */ t(
                  se,
                  {
                    variant: "outline",
                    className: "bg-rose-500/15 text-rose-300 border-rose-500/40 text-[11px] font-semibold animate-pulse flex items-center gap-1",
                    title: `Rollback detected: reverted to ${e.rollback_alert?.reverted_slot || "—"}`,
                    children: [
                      /* @__PURE__ */ t(xe, { className: "h-3 w-3 text-rose-400" }),
                      /* @__PURE__ */ t("span", { className: "hidden xs:inline", children: "Rollback" })
                    ]
                  }
                ),
                e.ota_in_progress && /* @__PURE__ */ t(To, { progress: e.ota_progress }),
                e.flash_status === "verifying" && !e.ota_in_progress && /* @__PURE__ */ t(
                  se,
                  {
                    variant: "outline",
                    className: "bg-amber-500/10 text-amber-300 border-amber-500/30 text-[11px] font-medium animate-pulse hidden sm:inline-flex",
                    title: "ESP-IDF 30-second trial qualification window in progress",
                    children: "Trial Qualifying (~30s)"
                  }
                ),
                /* @__PURE__ */ t(Co, { isAuthentic: !0 }),
                /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    onClick: (w) => {
                      w.stopPropagation(), !g && !r && i(e.node_id), _(!g);
                    },
                    className: `p-1.5 rounded-lg border transition ${g ? "bg-amber-500/20 text-amber-300 border-amber-500/50" : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-border/40 hover:text-ha-text"}`,
                    title: "Toggle Live Hardware & Telemetry Inspector",
                    children: /* @__PURE__ */ t($e, { className: "h-4 w-4" })
                  }
                )
              ] })
            ]
          }
        ),
        r && /* @__PURE__ */ t("div", { className: "p-3.5 sm:p-5 pt-3 border-t border-ha-border bg-ha-bg/60 space-y-4 sm:space-y-5 overflow-visible animate-in fade-in-50 duration-150", children: [
          (e.has_rollback_alert || e.rollback_alert?.active) && /* @__PURE__ */ t("div", { className: "rounded-lg bg-rose-500/10 border border-rose-500/30 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-rose-300 animate-in fade-in-50", children: [
            /* @__PURE__ */ t("div", { className: "flex items-start gap-2.5", children: [
              /* @__PURE__ */ t(xe, { className: "h-5 w-5 text-rose-400 shrink-0 mt-0.5" }),
              /* @__PURE__ */ t("div", { className: "text-xs sm:text-sm", children: [
                /* @__PURE__ */ t("span", { className: "font-semibold text-rose-200", children: "Firmware Rollback Detected:" }),
                " ",
                "Version",
                " ",
                /* @__PURE__ */ t("span", { className: "font-mono font-medium text-rose-100", children: e.rollback_alert?.attempted_version || "—" }),
                " ",
                "failed to boot and rolled back to",
                " ",
                /* @__PURE__ */ t("span", { className: "font-mono font-medium text-rose-100", children: e.rollback_alert?.reverted_slot || "—" }),
                " ",
                "(",
                e.rollback_alert?.reason || "unknown",
                ")."
              ] })
            ] }),
            /* @__PURE__ */ t("div", { className: "flex items-center gap-2 shrink-0 self-end sm:self-center", children: [
              /* @__PURE__ */ t(
                H,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (w) => {
                    w.stopPropagation(), _(!0);
                  },
                  className: "border-rose-500/40 bg-rose-950/40 text-rose-200 hover:bg-rose-900/60 hover:text-white shrink-0 h-8 px-2.5 text-xs",
                  children: "Inspect Diagnostics"
                }
              ),
              /* @__PURE__ */ t(
                H,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (w) => {
                    w.stopPropagation(), b(e.node_id);
                  },
                  className: "border-rose-500/40 bg-rose-950/40 text-rose-200 hover:bg-rose-900/60 hover:text-white shrink-0 h-8 px-2.5 text-xs allow-offline",
                  children: "Dismiss"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ t(
            Xr,
            {
              isOnline: y,
              lastSeen: e.last_seen,
              lastSeenFormatted: e.last_seen_formatted,
              children: [
                /* @__PURE__ */ t("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-ha-border", children: [
                  /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-2 sm:flex sm:items-center sm:gap-2.5 w-full sm:w-auto", children: [
                    /* @__PURE__ */ t(
                      H,
                      {
                        variant: "outline",
                        size: "sm",
                        onClick: (w) => {
                          w.stopPropagation(), m("restart", e);
                        },
                        className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
                        children: [
                          /* @__PURE__ */ t(Gr, { className: "h-4 w-4 text-amber-400 shrink-0" }),
                          /* @__PURE__ */ t("span", { className: "truncate", children: "Restart" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ t(
                      H,
                      {
                        variant: "outline",
                        size: "sm",
                        onClick: (w) => {
                          w.stopPropagation(), m("rollback", e);
                        },
                        className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
                        children: [
                          /* @__PURE__ */ t(eo, { className: "h-4 w-4 text-sky-400 shrink-0" }),
                          /* @__PURE__ */ t("span", { className: "truncate", children: "Slot Rollback" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ t(
                      H,
                      {
                        variant: "outline",
                        size: "sm",
                        onClick: (w) => {
                          w.stopPropagation(), m("changelog", e, o);
                        },
                        className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2 allow-offline",
                        children: [
                          /* @__PURE__ */ t(Pe, { className: "h-4 w-4 text-ha-muted shrink-0" }),
                          /* @__PURE__ */ t("span", { className: "truncate", children: "Changelog" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ t(
                      H,
                      {
                        variant: "outline",
                        size: "sm",
                        onClick: (w) => {
                          w.stopPropagation(), m("terminal", e);
                        },
                        className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
                        title: "Open live on-demand diagnostic stream and bus sniffer",
                        children: [
                          /* @__PURE__ */ t(bt, { className: "h-4 w-4 text-emerald-400 shrink-0" }),
                          /* @__PURE__ */ t("span", { className: "truncate", children: "Live Terminal" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ t(
                      H,
                      {
                        variant: "outline",
                        size: "sm",
                        onClick: (w) => {
                          w.stopPropagation(), m("manual_ota", e);
                        },
                        className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
                        title: "Upload and flash a custom or local .bin / .ota.bin image directly over LAN",
                        children: [
                          /* @__PURE__ */ t(ft, { className: "h-4 w-4 text-purple-400 shrink-0" }),
                          /* @__PURE__ */ t("span", { className: "truncate", children: "Manual Flash" })
                        ]
                      }
                    )
                  ] }),
                  e.ota_in_progress && /* @__PURE__ */ t(
                    H,
                    {
                      variant: "destructive",
                      size: "sm",
                      onClick: (w) => {
                        w.stopPropagation(), u(e.entry_id);
                      },
                      className: "h-10 sm:h-9 px-3 text-xs sm:text-sm bg-rose-600/20 text-rose-300 border border-rose-500/30 hover:bg-rose-600/40 flex items-center justify-center gap-1.5 w-full sm:w-auto",
                      children: [
                        /* @__PURE__ */ t(An, { className: "h-4 w-4" }),
                        /* @__PURE__ */ t("span", { children: "Cancel OTA" })
                      ]
                    }
                  )
                ] }),
                g && /* @__PURE__ */ t(
                  ca,
                  {
                    node: e,
                    onClose: () => _(!1)
                  }
                ),
                /* @__PURE__ */ t(Ho, { node: e }),
                /* @__PURE__ */ t("div", { className: "pt-3 border-t border-ha-border overflow-visible", children: /* @__PURE__ */ t(
                  la,
                  {
                    id: e.node_id,
                    currentBrand: e.brand,
                    currentVersion: e.installed_version,
                    latestVersion: e.latest_version,
                    availableBrands: e.available_brands || (e.brand ? [e.brand] : []),
                    availableBrandDescriptors: e.available_brand_descriptors,
                    availableVersions: e.available_versions || (e.installed_version ? [e.installed_version] : []),
                    brandAvailableVersions: e.brand_available_versions,
                    isOnline: y,
                    isFlashing: e.ota_in_progress,
                    progress: e.ota_progress,
                    statusMessage: e.status_message,
                    selectedBrand: a,
                    selectedVersion: o,
                    isSubmitting: n,
                    errorMessage: s,
                    onBrandChange: (w) => l(e.node_id, w),
                    onVersionChange: (w) => c(e.node_id, w),
                    onFlash: () => d(e),
                    onViewChangelog: (w) => m("changelog", e, w)
                  }
                ) })
              ]
            }
          )
        ] })
      ]
    }
  );
}, es = ({ candidates: e }) => {
  const r = k((l) => l.adoptCandidate), [a, o] = E(null), [n, s] = E(/* @__PURE__ */ new Set());
  if (!e || e.length === 0) return null;
  const i = async (l) => {
    o(l.entry_id);
    try {
      await r(l.entry_id) && s((d) => /* @__PURE__ */ new Set([...d, l.entry_id]));
    } finally {
      o(null);
    }
  };
  return /* @__PURE__ */ t("div", { className: "mb-6 space-y-2", children: e.map((l) => {
    const c = a === l.entry_id, d = n.has(l.entry_id);
    return /* @__PURE__ */ t(
      Qr,
      {
        variant: "warning",
        icon: /* @__PURE__ */ t("div", { className: "p-2 rounded-lg bg-amber-500/20 text-amber-400", children: /* @__PURE__ */ t(Lt, { className: "h-4 w-4" }) }),
        title: /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ t("span", { children: [
            "Unmanaged Controller Detected: ",
            l.title
          ] }),
          /* @__PURE__ */ t("span", { className: "font-mono text-xs px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-200", children: l.brand.toUpperCase() })
        ] }),
        description: /* @__PURE__ */ t("div", { children: [
          "Host: ",
          /* @__PURE__ */ t("span", { className: "font-mono text-amber-100", children: l.host }),
          " • MAC:",
          " ",
          /* @__PURE__ */ t("span", { className: "font-mono text-amber-100", children: l.mac }),
          ". Ready for LinkerLabs supervisor adoption."
        ] }),
        actions: /* @__PURE__ */ t(
          H,
          {
            size: "sm",
            disabled: c || d,
            onClick: () => i(l),
            className: "text-xs bg-amber-600 hover:bg-amber-500 text-white shrink-0 font-medium flex items-center gap-1.5",
            children: [
              c ? /* @__PURE__ */ t(J, { className: "h-3.5 w-3.5 animate-spin" }) : d ? /* @__PURE__ */ t(Le, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
              /* @__PURE__ */ t("span", { children: d ? "Adopted" : c ? "Adopting..." : "Adopt into LinkerLabs" })
            ]
          }
        )
      },
      l.entry_id
    );
  }) });
}, or = ({
  open: e,
  onClose: r,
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
  const [u, b] = E(!1), [h, f] = E(!1), g = () => {
    u || (f(!1), r());
  };
  return /* @__PURE__ */ t(
    tt,
    {
      open: e,
      onOpenChange: g,
      size: "sm",
      icon: n,
      iconClassName: s,
      title: a,
      subtitle: o,
      footer: /* @__PURE__ */ t("div", { className: "flex items-center justify-end gap-2 w-full", children: [
        /* @__PURE__ */ t(
          H,
          {
            variant: "outline",
            size: "sm",
            disabled: u,
            onClick: g,
            className: "text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ t(
          H,
          {
            size: "sm",
            disabled: u || h,
            onClick: async () => {
              b(!0);
              try {
                await m(), f(!0), setTimeout(() => {
                  g();
                }, 1200);
              } finally {
                b(!1);
              }
            },
            className: `text-xs font-medium flex items-center gap-1.5 transition-colors ${d}`,
            children: [
              u ? /* @__PURE__ */ t(J, { className: "h-3.5 w-3.5 animate-spin" }) : h ? /* @__PURE__ */ t(Le, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
              /* @__PURE__ */ t("span", { children: h ? c : u ? l : i })
            ]
          }
        )
      ] })
    }
  );
};
var ts = { "": ["<em>", "</em>"], _: ["<strong>", "</strong>"], "*": ["<strong>", "</strong>"], "~": ["<s>", "</s>"], "\n": ["<br />"], " ": ["<br />"], "-": ["<hr />"] };
function sr(e) {
  return e.replace(RegExp("^" + (e.match(/^(\t| )+/) || "")[0], "gm"), "");
}
function Ce(e) {
  return (e + "").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function _t(e, r) {
  var a, o, n, s, i, l = /((?:^|\n+)(?:\n---+|\* \*(?: \*)+)\n)|(?:^``` *(\w*)\n([\s\S]*?)\n```$)|((?:(?:^|\n+)(?:\t|  {2,}).+)+\n*)|((?:(?:^|\n)([>*+-]|\d+\.)\s+.*)+)|(?:!\[([^\]]*?)\]\(([^)]+?)\))|(\[)|(\](?:\(([^)]+?)\))?)|(?:(?:^|\n+)([^\s].*)\n(-{3,}|={3,})(?:\n+|$))|(?:(?:^|\n+)(#{1,6})\s*(.+)(?:\n+|$))|(?:`([^`].*?)`)|(  \n\n*|\n{2,}|__|\*\*|[_*]|~~)/gm, c = [], d = "", m = r || {}, u = 0;
  function b(f) {
    var g = ts[f[1] || ""], _ = c[c.length - 1] == f;
    return g ? g[1] ? (_ ? c.pop() : c.push(f), g[0 | _]) : g[0] : f;
  }
  function h() {
    for (var f = ""; c.length; ) f += b(c[c.length - 1]);
    return f;
  }
  for (e = e.replace(/^\[(.+?)\]:\s*(.+)$/gm, function(f, g, _) {
    return m[g.toLowerCase()] = _, "";
  }).replace(/^\n+|\n+$/g, ""); n = l.exec(e); ) o = e.substring(u, n.index), u = l.lastIndex, a = n[0], o.match(/[^\\](\\\\)*\\$/) || ((i = n[3] || n[4]) ? a = '<pre class="code ' + (n[4] ? "poetry" : n[2].toLowerCase()) + '"><code' + (n[2] ? ' class="language-' + n[2].toLowerCase() + '"' : "") + ">" + sr(Ce(i).replace(/^\n+|\n+$/g, "")) + "</code></pre>" : (i = n[6]) ? (i.match(/\./) && (n[5] = n[5].replace(/^\d+/gm, "")), s = _t(sr(n[5].replace(/^\s*[>*+.-]/gm, ""))), i == ">" ? i = "blockquote" : (i = i.match(/\./) ? "ol" : "ul", s = s.replace(/^(.*)(\n|$)/gm, "<li>$1</li>")), a = "<" + i + ">" + s + "</" + i + ">") : n[8] ? a = '<img src="' + Ce(n[8]) + '" alt="' + Ce(n[7]) + '">' : n[10] ? (d = d.replace("<a>", '<a href="' + Ce(n[11] || m[o.toLowerCase()]) + '">'), a = h() + "</a>") : n[9] ? a = "<a>" : n[12] || n[14] ? a = "<" + (i = "h" + (n[14] ? n[14].length : n[13] > "=" ? 1 : 2)) + ">" + _t(n[12] || n[15], m) + "</" + i + ">" : n[16] ? a = "<code>" + Ce(n[16]) + "</code>" : (n[17] || n[1]) && (a = b(n[17] || "--"))), d += o, d += a;
  return (d + e.substring(u) + h()).replace(/^\n+|\n+$/g, "");
}
const rs = () => {
  const e = k((_) => _.activeModal), r = k((_) => _.setActiveModal), a = k((_) => _.restartNode), o = k((_) => _.rollbackNode), n = k((_) => _.getReleaseNotes), s = k((_) => _.selectedBrands), i = k((_) => _.selectedVersions), [l, c] = E(!1), [d, m] = E(null), u = e.node, b = e.type !== null && u !== null, h = e.targetVersion || (u ? i[u.node_id] : void 0) || u?.latest_version || u?.installed_version, f = ie(() => d ? _t(d) : "", [d]);
  K(() => {
    if (e.type === "changelog" && u) {
      c(!0);
      const _ = e.targetVersion || i[u.node_id] || u.latest_version || u.installed_version || "", C = s[u.node_id] || u.brand || "";
      _ && C ? n(_, C).then((y) => {
        m(
          y || "No release notes available for this version."
        );
      }).finally(() => c(!1)) : (m("No release notes available for unassigned brand."), c(!1));
    } else
      m(null);
  }, [
    e.type,
    e.targetVersion,
    u,
    i,
    s,
    n
  ]);
  const g = () => {
    r(null);
  };
  return !b || !u ? null : /* @__PURE__ */ t(D, { children: [
    /* @__PURE__ */ t(
      or,
      {
        open: e.type === "restart",
        onClose: g,
        icon: /* @__PURE__ */ t(Gr, { className: "h-5 w-5" }),
        iconContainerClass: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
        title: `Restart Controller (${u.mac_suffix})?`,
        description: /* @__PURE__ */ t(D, { children: [
          "This triggers a software reboot of ",
          /* @__PURE__ */ t("strong", { children: u.name }),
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
    /* @__PURE__ */ t(
      or,
      {
        open: e.type === "rollback",
        onClose: g,
        icon: /* @__PURE__ */ t(et, { className: "h-5 w-5" }),
        iconContainerClass: "bg-rose-500/10 text-rose-400 border border-rose-500/20",
        title: "Rollback Active Boot Partition?",
        description: /* @__PURE__ */ t(D, { children: [
          "The controller will immediately toggle its active partition from",
          " ",
          /* @__PURE__ */ t("span", { className: "font-mono text-sky-400 font-semibold", children: u.active_slot }),
          " ",
          "to the alternate slot",
          " ",
          /* @__PURE__ */ t("span", { className: "font-mono text-sky-400 font-semibold", children: u.active_slot === "ota_0" ? "ota_1" : "ota_0" }),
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
    e.type === "changelog" && /* @__PURE__ */ t(
      tt,
      {
        open: !0,
        onOpenChange: g,
        size: "lg",
        icon: /* @__PURE__ */ t(Pe, { className: "h-5 w-5 text-sky-400" }),
        title: "Firmware Changelog",
        badge: h ? /* @__PURE__ */ t("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-400 border border-sky-500/30 font-medium", children: h }) : void 0,
        subtitle: "Official release notes and differential update summary from GitHub Releases.",
        footer: /* @__PURE__ */ t(
          H,
          {
            variant: "outline",
            size: "sm",
            onClick: g,
            className: "text-xs border-ha-border bg-ha-card text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle",
            children: "Close"
          }
        ),
        children: /* @__PURE__ */ t("div", { className: "prose-ha p-3 sm:p-4 rounded-lg bg-ha-bg border border-ha-border select-text shadow-inner", children: l ? /* @__PURE__ */ t("div", { className: "flex items-center justify-center p-8 gap-2 text-ha-muted", children: [
          /* @__PURE__ */ t(J, { className: "h-4 w-4 animate-spin text-sky-400" }),
          /* @__PURE__ */ t("span", { children: "Loading release notes..." })
        ] }) : d ? /* @__PURE__ */ t("div", { dangerouslySetInnerHTML: { __html: f } }) : /* @__PURE__ */ t("span", { className: "text-ha-muted italic", children: "No release notes available for this version." }) })
      }
    ),
    /* @__PURE__ */ t(
      Xo,
      {
        open: e.type === "manual_ota",
        onClose: g,
        node: u
      }
    )
  ] });
};
function as(e = /* @__PURE__ */ new Date()) {
  const r = (a, o = 2) => String(a).padStart(o, "0");
  return `${r(e.getHours())}:${r(e.getMinutes())}:${r(e.getSeconds())}.${r(e.getMilliseconds(), 3)}`;
}
const ns = () => {
  const { activeModal: e, setActiveModal: r, subscribeTerminal: a, sendTerminalData: o } = k(), n = e.type === "terminal" ? e.node : null, s = e.type === "terminal" && n !== null, [i, l] = E([]), [c, d] = E("connecting"), [m, u] = E(""), [b, h] = E(!0), [f, g] = E(!1), [_, C] = E(""), [y, p] = E(!1), N = ue(null);
  K(() => {
    if (!s || !n) return;
    l([]), d("connecting"), u("");
    let A, L = !0;
    return a(
      n.entry_id,
      (M) => {
        L && l((F) => [...F.slice(-499), M]);
      },
      (M) => {
        L && l(M);
      },
      (M, F) => {
        L && (d(M), F && u(F));
      }
    ).then((M) => {
      L ? A = M : M();
    }), () => {
      L = !1, A && A();
    };
  }, [s, n, a]), K(() => {
    b && N.current && (N.current.scrollTop = N.current.scrollHeight);
  }, [i, b]);
  const w = () => {
    if (!N.current) return;
    const { scrollTop: A, scrollHeight: L, clientHeight: M } = N.current, F = L - A - M < 40;
    F !== b && h(F);
  }, x = () => {
    r(null);
  }, S = () => {
    if (i.length === 0) return;
    const A = i.map((L) => `[${L.timestamp}] ${L.text}`).join(`
`);
    navigator.clipboard.writeText(A), g(!0), setTimeout(() => g(!1), 2e3);
  }, z = () => {
    l([]);
  }, j = _e(
    async (A) => {
      const L = (A ?? _).trim();
      if (!(!L || !n || y)) {
        p(!0);
        try {
          const M = as();
          l((F) => [
            ...F.slice(-499),
            { timestamp: M, text: `> ${L}`, level: "tx" }
          ]), await o(n.entry_id, L), A || C("");
        } finally {
          p(!1);
        }
      }
    },
    [_, n, y, o]
  );
  return !s || !n ? null : /* @__PURE__ */ t(
    tt,
    {
      open: !0,
      onOpenChange: x,
      size: "xl",
      icon: /* @__PURE__ */ t(bt, { className: "h-5 w-5" }),
      iconClassName: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      title: /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ t("span", { children: "Diagnostic Stream" }),
        /* @__PURE__ */ t("span", { className: "font-mono text-xs font-normal text-ha-muted hidden sm:inline", children: [
          "(",
          n.name || "OpenHVAC",
          " • ",
          n.host,
          ":",
          n.diag_port || 8888,
          ")"
        ] })
      ] }),
      subtitle: "On-demand raw diagnostic TCP stream and RS-485/UART bus monitor",
      headerActions: /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-mono border border-ha-border bg-ha-card-subtle", children: [
          c === "connected" && /* @__PURE__ */ t(D, { children: [
            /* @__PURE__ */ t("span", { className: "relative flex h-2 w-2", children: [
              /* @__PURE__ */ t("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }),
              /* @__PURE__ */ t("span", { className: "relative inline-flex rounded-full h-2 w-2 bg-emerald-500" })
            ] }),
            /* @__PURE__ */ t("span", { className: "text-emerald-400 text-[11px] sm:text-xs", children: "Online" })
          ] }),
          (c === "connecting" || c === "reconnecting") && /* @__PURE__ */ t(D, { children: [
            /* @__PURE__ */ t(J, { className: "h-3 w-3 animate-spin text-amber-400" }),
            /* @__PURE__ */ t("span", { className: "text-amber-400 capitalize text-[11px] sm:text-xs", children: [
              c,
              "..."
            ] })
          ] }),
          c === "disconnected" && /* @__PURE__ */ t(D, { children: [
            /* @__PURE__ */ t(tr, { className: "h-2 w-2 text-ha-muted" }),
            /* @__PURE__ */ t("span", { className: "text-ha-muted text-[11px] sm:text-xs", children: "Disconnected" })
          ] }),
          c === "error" && /* @__PURE__ */ t(D, { children: [
            /* @__PURE__ */ t(tr, { className: "h-2 w-2 text-rose-500" }),
            /* @__PURE__ */ t("span", { className: "text-rose-400 text-[11px] sm:text-xs", title: m, children: "Error" })
          ] })
        ] }),
        /* @__PURE__ */ t(
          H,
          {
            variant: "outline",
            size: "sm",
            onClick: S,
            disabled: i.length === 0,
            className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1.5",
            title: "Copy console logs to clipboard",
            children: f ? /* @__PURE__ */ t(D, { children: [
              /* @__PURE__ */ t(Le, { className: "h-3.5 w-3.5 text-emerald-400" }),
              /* @__PURE__ */ t("span", { className: "text-emerald-400 hidden sm:inline", children: "Copied" })
            ] }) : /* @__PURE__ */ t(D, { children: [
              /* @__PURE__ */ t(qr, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ t("span", { className: "hidden sm:inline", children: "Copy" })
            ] })
          }
        ),
        /* @__PURE__ */ t(
          H,
          {
            variant: "outline",
            size: "sm",
            onClick: z,
            disabled: i.length === 0,
            className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1.5",
            title: "Clear terminal buffer",
            children: [
              /* @__PURE__ */ t(go, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ t("span", { className: "hidden sm:inline", children: "Clear" })
            ]
          }
        ),
        /* @__PURE__ */ t(
          H,
          {
            variant: "outline",
            size: "sm",
            onClick: () => h((A) => !A),
            className: `h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1.5 ${b ? "bg-ha-card-subtle text-sky-400 border-sky-500/30" : "bg-ha-card text-ha-muted hover:bg-ha-card-subtle hover:text-ha-text"}`,
            title: "Toggle sticky auto-scroll",
            children: [
              /* @__PURE__ */ t(Sn, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ t("span", { className: "hidden sm:inline", children: b ? "Follow ON" : "Follow OFF" })
            ]
          }
        )
      ] }),
      footer: /* @__PURE__ */ t("div", { className: "w-full space-y-2", children: [
        /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs", children: [
          /* @__PURE__ */ t("span", { className: "text-ha-muted select-none text-[11px] sm:text-xs", children: "Quick commands:" }),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => j("status"),
              className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/40 text-ha-text border border-ha-border font-mono text-[11px] transition-colors",
              children: "status"
            }
          ),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => j("reboot"),
              className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/40 text-ha-text border border-ha-border font-mono text-[11px] transition-colors",
              children: "reboot"
            }
          ),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => j("info"),
              className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/40 text-ha-text border border-ha-border font-mono text-[11px] transition-colors",
              children: "info"
            }
          )
        ] }),
        /* @__PURE__ */ t(
          "form",
          {
            onSubmit: (A) => {
              A.preventDefault(), j();
            },
            className: "flex items-center gap-2",
            children: [
              /* @__PURE__ */ t("div", { className: "relative flex-1 min-w-0", children: [
                /* @__PURE__ */ t("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-ha-muted font-mono text-sm select-none", children: ">" }),
                /* @__PURE__ */ t(
                  "input",
                  {
                    type: "text",
                    value: _,
                    onChange: (A) => C(A.target.value),
                    placeholder: "Type command (e.g. status) and press Enter...",
                    disabled: c !== "connected" || y,
                    className: "w-full pl-7 pr-3 py-2 bg-ha-bg border border-ha-border rounded-lg text-xs font-mono text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-ha-primary focus:ring-1 focus:ring-ha-primary/30 disabled:opacity-50"
                  }
                )
              ] }),
              /* @__PURE__ */ t(
                H,
                {
                  type: "submit",
                  size: "sm",
                  disabled: c !== "connected" || !_.trim() || y,
                  className: "h-9 px-3 sm:px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium rounded-lg shrink-0 flex items-center gap-1.5",
                  children: [
                    y ? /* @__PURE__ */ t(J, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ t(ho, { className: "h-3.5 w-3.5" }),
                    /* @__PURE__ */ t("span", { className: "hidden sm:inline", children: "Send" })
                  ]
                }
              )
            ]
          }
        )
      ] }),
      children: /* @__PURE__ */ t(
        "div",
        {
          ref: N,
          onScroll: w,
          className: "my-1 sm:my-2 flex-1 overflow-y-auto max-h-[50vh] sm:max-h-[58vh] min-h-[220px] sm:min-h-[340px] bg-ha-bg border border-ha-border text-ha-text rounded-lg p-2.5 sm:p-3 font-mono text-xs leading-relaxed select-text shadow-inner",
          children: i.length === 0 ? /* @__PURE__ */ t("div", { className: "h-full flex flex-col items-center justify-center text-ha-muted py-12 sm:py-16", children: c === "connecting" ? /* @__PURE__ */ t(D, { children: [
            /* @__PURE__ */ t(J, { className: "h-6 w-6 animate-spin text-amber-400 mb-2" }),
            /* @__PURE__ */ t("p", { children: [
              "Connecting to ",
              n.host,
              ":",
              n.diag_port || 8888,
              "..."
            ] }),
            /* @__PURE__ */ t("p", { className: "text-[11px] text-ha-muted/70 mt-1", children: "Opening raw TCP diagnostic stream socket on demand" })
          ] }) : /* @__PURE__ */ t(D, { children: [
            /* @__PURE__ */ t(bt, { className: "h-8 w-8 text-ha-muted/70 mb-2" }),
            /* @__PURE__ */ t("p", { children: "Stream connected. Awaiting HVAC frames or telemetry..." })
          ] }) }) : /* @__PURE__ */ t("div", { className: "space-y-0.5", children: i.map((A, L) => {
            let M = "text-ha-text";
            return A.level === "rx" ? M = "text-emerald-400" : A.level === "tx" ? M = "text-cyan-400" : A.level === "error" ? M = "text-rose-400 font-semibold" : A.level === "warn" ? M = "text-amber-400" : A.level === "system" && (M = "text-purple-400"), /* @__PURE__ */ t(
              "div",
              {
                className: "flex items-start gap-2 py-0.5 hover:bg-ha-card-subtle/50 rounded px-1",
                children: [
                  /* @__PURE__ */ t("span", { className: "text-ha-muted/70 select-none shrink-0 font-mono text-[11px]", children: A.timestamp }),
                  /* @__PURE__ */ t("span", { className: `break-all ${M}`, children: A.text })
                ]
              },
              L
            );
          }) })
        }
      )
    }
  );
}, da = ({
  className: e = "h-5 w-auto",
  size: r
}) => /* @__PURE__ */ t(
  "svg",
  {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 244.311 176.777",
    width: r,
    height: r,
    className: e,
    fill: "none",
    role: "img",
    "aria-label": "LinkerLabs",
    children: /* @__PURE__ */ t("g", { id: "linkerlabs-logo", children: [
      /* @__PURE__ */ t(
        "polygon",
        {
          points: "88.388,176.777 0,88.388 88.388,0 117.913,29.525 100.235,47.202 88.388,35.355 35.355,88.388 88.388,141.421 141.421,88.388 126.398,73.365 144.076,55.688 176.777,88.388",
          fill: "#ffffff"
        }
      ),
      /* @__PURE__ */ t(
        "polygon",
        {
          points: "244.311,88.388 155.923,176.777 126.398,147.252 144.076,129.574 155.923,141.421 208.956,88.388 155.923,35.355 102.89,88.388 117.913,103.411 100.235,121.089 67.535,88.388 155.923,0",
          fill: "#0ea5e9"
        }
      )
    ] })
  }
), os = () => {
  const e = k((v) => v.fleetNodes), r = k((v) => v.unmanagedCandidates), a = k((v) => v.isRefreshing), o = k((v) => v.expandedNodes), n = k((v) => v.searchQuery), s = k((v) => v.filterStatus), i = k((v) => v.selectedBrands), l = k((v) => v.selectedVersions), c = k((v) => v.submitting), d = k((v) => v.errors), m = k((v) => v.setSearchQuery), u = k((v) => v.setFilterStatus), b = k((v) => v.expandAll), h = k((v) => v.collapseAll), f = k((v) => v.subscribeFleet), g = k((v) => v.refreshFleet), _ = k((v) => v.probeNode), C = k((v) => v.toggleAccordion), y = k((v) => v.setSelectedBrand), p = k((v) => v.setSelectedVersion), N = k((v) => v.flashNode), w = k((v) => v.batchFlash), x = k((v) => v.mockAllUpdatesAvailable), S = k((v) => v.toggleMockAllUpdates), z = ue(null);
  K(() => {
    let v;
    return f().then((U) => {
      v = U;
    }), _(), () => {
      v && v();
    };
  }, [f, _]), K(() => {
    const v = z.current;
    if (!v) return;
    let U = v.querySelector("ha-menu-button");
    U || (U = document.createElement("ha-menu-button"), v.appendChild(U));
    const Z = k.getState().hass;
    Z && (U.hass = Z);
  }, []);
  const j = ie(() => {
    const v = n.toLowerCase().trim();
    return e.filter((U) => {
      if (s === "online" && U.is_online === !1 || s === "offline" && U.is_online !== !1 || s === "outdated" && !Xt(U, void 0, x))
        return !1;
      if (v) {
        const Z = (U.name || "").toLowerCase().includes(v), pe = (U.area || "").toLowerCase().includes(v), fe = (U.host || "").toLowerCase().includes(v), De = (U.mac || "").toLowerCase().includes(v), rt = (U.brand || "").toLowerCase().includes(v), at = (U.mac_suffix || "").toLowerCase().includes(v);
        return Z || pe || fe || De || rt || at;
      }
      return !0;
    });
  }, [e, n, s, x]), A = e.length, L = e.filter((v) => v.is_online !== !1).length, M = A - L, F = e.filter(
    (v) => Xt(v, void 0, x)
  ).length, G = e.length > 0 && o.size === e.length;
  return /* @__PURE__ */ t("div", { className: "h-full w-full flex flex-col bg-ha-bg text-ha-text font-sans selection:bg-sky-500/30 overflow-hidden", children: [
    /* @__PURE__ */ t(rs, {}),
    /* @__PURE__ */ t(ns, {}),
    /* @__PURE__ */ t("header", { className: "shrink-0 flex items-center justify-between border-b border-ha-border bg-ha-card px-4 sm:px-6 lg:px-8 py-3.5 shadow-sm z-10", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-3.5", children: [
        /* @__PURE__ */ t(
          "div",
          {
            ref: z,
            className: "flex items-center md:hidden"
          }
        ),
        /* @__PURE__ */ t("div", { className: "h-10 w-10 rounded-xl bg-ha-card-subtle border border-ha-border flex items-center justify-center p-2 shrink-0 shadow-inner", children: /* @__PURE__ */ t(da, { className: "h-5 w-auto" }) }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ t("h1", { className: "text-lg sm:text-xl font-bold text-ha-text tracking-tight", children: "LinkerLabs Firmware Supervisory" }),
          /* @__PURE__ */ t("p", { className: "text-sm text-ha-muted hidden sm:block", children: "OpenHVAC controller fleet & differential firmware manager" })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5", children: [
        F > 0 && /* @__PURE__ */ t(
          H,
          {
            size: "sm",
            onClick: () => w(),
            className: "hidden md:flex text-sm bg-amber-600 hover:bg-amber-500 text-white font-medium items-center gap-2 h-9 px-3.5",
            children: [
              /* @__PURE__ */ t(Mt, { className: "h-4 w-4" }),
              /* @__PURE__ */ t("span", { children: [
                "Update All (",
                F,
                ")"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ t(
          H,
          {
            variant: "outline",
            size: "sm",
            disabled: a,
            onClick: () => g(),
            className: "flex items-center gap-2 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle h-9 px-3.5",
            children: [
              /* @__PURE__ */ t(
                Wr,
                {
                  className: `h-4 w-4 text-sky-400 ${a ? "animate-spin" : ""}`
                }
              ),
              /* @__PURE__ */ t("span", { className: "hidden sm:inline", children: a ? "Checking Fleet..." : "Refresh" })
            ]
          }
        ),
        /* @__PURE__ */ t(
          H,
          {
            variant: "outline",
            size: "sm",
            onClick: () => S(),
            className: `flex items-center gap-1.5 text-xs border h-9 px-3 transition ${x ? "bg-amber-500/20 text-amber-300 border-amber-500/50" : "border-ha-border bg-ha-card text-ha-muted hover:text-ha-text"}`,
            title: "Dev: Simulate pending updates on all entities for cosmetic testing",
            children: [
              /* @__PURE__ */ t(Fn, { className: "h-4 w-4 text-amber-400" }),
              /* @__PURE__ */ t("span", { className: "hidden lg:inline", children: [
                "Mock Updates: ",
                x ? "ON" : "OFF"
              ] })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ t("main", { className: "flex-1 w-full overflow-y-auto overflow-x-hidden p-3 sm:p-5 lg:p-8 space-y-3.5 sm:space-y-5 pb-24 sm:pb-32", children: [
      /* @__PURE__ */ t(Wo, {}),
      /* @__PURE__ */ t(es, { candidates: r }),
      /* @__PURE__ */ t(
        ze,
        {
          padding: "sm",
          className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3",
          children: [
            /* @__PURE__ */ t("div", { className: "relative flex-1 min-w-[220px]", children: [
              /* @__PURE__ */ t(co, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ha-muted" }),
              /* @__PURE__ */ t(
                "input",
                {
                  type: "text",
                  value: n,
                  onChange: (v) => m(v.target.value),
                  placeholder: "Search controllers...",
                  className: "w-full pl-10 pr-3.5 py-2 text-sm bg-ha-bg border border-ha-border rounded-lg text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-sky-500/50"
                }
              )
            ] }),
            /* @__PURE__ */ t("div", { className: "flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 select-none", children: [
              /* @__PURE__ */ t(
                je,
                {
                  id: "all",
                  label: "All",
                  count: A,
                  active: s === "all",
                  onClick: u
                }
              ),
              /* @__PURE__ */ t(
                je,
                {
                  id: "outdated",
                  label: "Updates",
                  count: F,
                  active: s === "outdated",
                  onClick: u
                }
              ),
              /* @__PURE__ */ t(
                je,
                {
                  id: "online",
                  label: "Online",
                  count: L,
                  active: s === "online",
                  onClick: u
                }
              ),
              /* @__PURE__ */ t(
                je,
                {
                  id: "offline",
                  label: "Offline",
                  count: M,
                  active: s === "offline",
                  onClick: u
                }
              ),
              /* @__PURE__ */ t("div", { className: "h-5 w-px bg-ha-border mx-1 shrink-0" }),
              /* @__PURE__ */ t(
                H,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: G ? h : b,
                  className: "h-8 px-2.5 text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-white shrink-0 flex items-center gap-1.5",
                  children: G ? /* @__PURE__ */ t(D, { children: [
                    /* @__PURE__ */ t(Dn, { className: "h-4 w-4" }),
                    /* @__PURE__ */ t("span", { className: "hidden md:inline", children: "Collapse" })
                  ] }) : /* @__PURE__ */ t(D, { children: [
                    /* @__PURE__ */ t(At, { className: "h-4 w-4" }),
                    /* @__PURE__ */ t("span", { className: "hidden md:inline", children: "Expand" })
                  ] })
                }
              )
            ] })
          ]
        }
      ),
      j.length === 0 ? /* @__PURE__ */ t("div", { className: "text-center py-16 border border-dashed border-ha-border rounded-xl bg-ha-card/40 p-8", children: [
        /* @__PURE__ */ t(Te, { className: "h-10 w-10 text-ha-muted mx-auto mb-3 opacity-50" }),
        /* @__PURE__ */ t("p", { className: "text-base font-medium text-ha-text", children: "No matching OpenHVAC controllers found" }),
        /* @__PURE__ */ t("p", { className: "text-sm text-ha-muted mt-1", children: "Try adjusting your search query or filter status." })
      ] }) : /* @__PURE__ */ t("div", { className: "space-y-4", children: j.map((v) => /* @__PURE__ */ t(
        Jo,
        {
          node: v,
          isExpanded: o.has(v.node_id),
          selectedBrand: i[v.node_id] || v.brand || "",
          selectedVersion: l[v.node_id] || v.latest_version || v.installed_version || "",
          isSubmitting: !!c[v.node_id],
          errorMessage: d[v.node_id],
          onToggle: C,
          onBrandChange: y,
          onVersionChange: p,
          onFlash: N
        },
        v.node_id
      )) })
    ] })
  ] });
}, ma = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}.\\!container{width:100%!important}.container{width:100%}@media(min-width:640px){.\\!container{max-width:640px!important}.container{max-width:640px}}@media(min-width:768px){.\\!container{max-width:768px!important}.container{max-width:768px}}@media(min-width:1024px){.\\!container{max-width:1024px!important}.container{max-width:1024px}}@media(min-width:1280px){.\\!container{max-width:1280px!important}.container{max-width:1280px}}@media(min-width:1536px){.\\!container{max-width:1536px!important}.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.inset-0{inset:0}.left-0{left:0}.left-3{left:.75rem}.left-3\\.5{left:.875rem}.right-2\\.5{right:.625rem}.right-3{right:.75rem}.top-1\\/2{top:50%}.top-3{top:.75rem}.top-full{top:100%}.z-10{z-index:10}.z-50{z-index:50}.col-span-2{grid-column:span 2 / span 2}.m-0{margin:0}.m-2{margin:.5rem}.-mx-1{margin-left:-.25rem;margin-right:-.25rem}.mx-1{margin-left:.25rem;margin-right:.25rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-auto{margin-top:auto;margin-bottom:auto}.-mr-1{margin-right:-.25rem}.mb-0\\.5{margin-bottom:.125rem}.mb-1{margin-bottom:.25rem}.mb-1\\.5{margin-bottom:.375rem}.mb-2{margin-bottom:.5rem}.mb-2\\.5{margin-bottom:.625rem}.mb-3{margin-bottom:.75rem}.mb-4{margin-bottom:1rem}.mb-6{margin-bottom:1.5rem}.ml-1\\.5{margin-left:.375rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.mr-1{margin-right:.25rem}.mr-1\\.5{margin-right:.375rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-1\\.5{margin-top:.375rem}.mt-2{margin-top:.5rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.line-clamp-2{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}.block{display:block}.inline-block{display:inline-block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.h-1\\.5{height:.375rem}.h-10{height:2.5rem}.h-12{height:3rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-7{height:1.75rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-full{height:100%}.h-px{height:1px}.max-h-64{max-height:16rem}.max-h-\\[50vh\\]{max-height:50vh}.max-h-\\[calc\\(100dvh-1\\.5rem\\)\\]{max-height:calc(100dvh - 1.5rem)}.max-h-\\[calc\\(100vh-1\\.5rem\\)\\]{max-height:calc(100vh - 1.5rem)}.min-h-0{min-height:0px}.min-h-\\[220px\\]{min-height:220px}.min-h-full{min-height:100%}.min-h-screen{min-height:100vh}.w-1\\.5{width:.375rem}.w-10{width:2.5rem}.w-12{width:3rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-5{width:1.25rem}.w-6{width:1.5rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-auto{width:auto}.w-full{width:100%}.w-px{width:1px}.min-w-0{min-width:0px}.min-w-\\[220px\\]{min-width:220px}.min-w-\\[8rem\\]{min-width:8rem}.max-w-2xl{max-width:42rem}.max-w-4xl{max-width:56rem}.max-w-6xl{max-width:72rem}.max-w-\\[200px\\]{max-width:200px}.max-w-\\[70\\%\\]{max-width:70%}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-sm{max-width:24rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-help{cursor:help}.cursor-not-allowed{cursor:not-allowed}.cursor-pointer{cursor:pointer}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-text{-webkit-user-select:text;-moz-user-select:text;user-select:text}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.items-baseline{align-items:baseline}.items-stretch{align-items:stretch}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-3\\.5{gap:.875rem}.gap-x-4{-moz-column-gap:1rem;column-gap:1rem}.gap-y-1{row-gap:.25rem}.space-y-0\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.125rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.125rem * var(--tw-space-y-reverse))}.space-y-1>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.25rem * var(--tw-space-y-reverse))}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-2\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.625rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.625rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-3\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.875rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.875rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.self-start{align-self:flex-start}.self-end{align-self:flex-end}.self-center{align-self:center}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overflow-x-hidden{overflow-x:hidden}.overscroll-contain{overscroll-behavior:contain}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre-wrap{white-space:pre-wrap}.break-all{word-break:break-all}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:1rem}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-xl{border-radius:.75rem}.border{border-width:1px}.border-2{border-width:2px}.border-b{border-bottom-width:1px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-amber-500\\/20{border-color:#f59e0b33}.border-amber-500\\/25{border-color:#f59e0b40}.border-amber-500\\/30{border-color:#f59e0b4d}.border-amber-500\\/40{border-color:#f59e0b66}.border-amber-500\\/50{border-color:#f59e0b80}.border-border{border-color:var(--ha-card-border)}.border-cyan-500\\/30{border-color:#06b6d44d}.border-emerald-500\\/20{border-color:#10b98133}.border-emerald-500\\/25{border-color:#10b98140}.border-emerald-500\\/30{border-color:#10b9814d}.border-fuchsia-500\\/25{border-color:#d946ef40}.border-fuchsia-500\\/30{border-color:#d946ef4d}.border-ha-border{border-color:var(--ha-card-border)}.border-ha-primary{border-color:var(--ha-primary)}.border-indigo-500\\/30{border-color:#6366f14d}.border-purple-500\\/20{border-color:#a855f733}.border-rose-500\\/20{border-color:#f43f5e33}.border-rose-500\\/30{border-color:#f43f5e4d}.border-rose-500\\/40{border-color:#f43f5e66}.border-rose-900\\/50{border-color:#88133780}.border-sky-500\\/25{border-color:#0ea5e940}.border-sky-500\\/30{border-color:#0ea5e94d}.border-sky-500\\/40{border-color:#0ea5e966}.border-slate-700{--tw-border-opacity: 1;border-color:rgb(51 65 85 / var(--tw-border-opacity, 1))}.border-slate-800{--tw-border-opacity: 1;border-color:rgb(30 41 59 / var(--tw-border-opacity, 1))}.border-transparent{border-color:transparent}.border-violet-500\\/30{border-color:#8b5cf64d}.border-white\\/\\[0\\.04\\]{border-color:#ffffff0a}.border-white\\/\\[0\\.05\\]{border-color:#ffffff0d}.border-white\\/\\[0\\.06\\]{border-color:#ffffff0f}.border-white\\/\\[0\\.08\\]{border-color:#ffffff14}.bg-amber-400{--tw-bg-opacity: 1;background-color:rgb(251 191 36 / var(--tw-bg-opacity, 1))}.bg-amber-500{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.bg-amber-500\\/10{background-color:#f59e0b1a}.bg-amber-500\\/15{background-color:#f59e0b26}.bg-amber-500\\/20{background-color:#f59e0b33}.bg-amber-600{--tw-bg-opacity: 1;background-color:rgb(217 119 6 / var(--tw-bg-opacity, 1))}.bg-black\\/80{background-color:#000c}.bg-card{background-color:var(--ha-card)}.bg-cyan-500\\/10{background-color:#06b6d41a}.bg-destructive{background-color:var(--ha-error)}.bg-emerald-400{--tw-bg-opacity: 1;background-color:rgb(52 211 153 / var(--tw-bg-opacity, 1))}.bg-emerald-500{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.bg-emerald-500\\/10{background-color:#10b9811a}.bg-emerald-500\\/15{background-color:#10b98126}.bg-emerald-600{--tw-bg-opacity: 1;background-color:rgb(5 150 105 / var(--tw-bg-opacity, 1))}.bg-fuchsia-500\\/10{background-color:#d946ef1a}.bg-fuchsia-500\\/15{background-color:#d946ef26}.bg-ha-bg{background-color:var(--ha-bg)}.bg-ha-border{background-color:var(--ha-card-border)}.bg-ha-card{background-color:var(--ha-card)}.bg-ha-card-subtle{background-color:var(--ha-card-subtle)}.bg-ha-muted{background-color:var(--ha-text-secondary)}.bg-ha-primary{background-color:var(--ha-primary)}.bg-indigo-500\\/10{background-color:#6366f11a}.bg-primary{background-color:var(--ha-primary)}.bg-purple-500\\/10{background-color:#a855f71a}.bg-rose-400{--tw-bg-opacity: 1;background-color:rgb(251 113 133 / var(--tw-bg-opacity, 1))}.bg-rose-500{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.bg-rose-500\\/10{background-color:#f43f5e1a}.bg-rose-500\\/15{background-color:#f43f5e26}.bg-rose-500\\/20{background-color:#f43f5e33}.bg-rose-600{--tw-bg-opacity: 1;background-color:rgb(225 29 72 / var(--tw-bg-opacity, 1))}.bg-rose-600\\/20{background-color:#e11d4833}.bg-rose-950\\/40{background-color:#4c051966}.bg-rose-950\\/60{background-color:#4c051999}.bg-secondary{background-color:var(--ha-card-subtle)}.bg-sky-400{--tw-bg-opacity: 1;background-color:rgb(56 189 248 / var(--tw-bg-opacity, 1))}.bg-sky-500{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.bg-sky-500\\/10{background-color:#0ea5e91a}.bg-sky-500\\/15{background-color:#0ea5e926}.bg-sky-600{--tw-bg-opacity: 1;background-color:rgb(2 132 199 / var(--tw-bg-opacity, 1))}.bg-slate-800{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.bg-slate-900{--tw-bg-opacity: 1;background-color:rgb(15 23 42 / var(--tw-bg-opacity, 1))}.bg-slate-950{--tw-bg-opacity: 1;background-color:rgb(2 6 23 / var(--tw-bg-opacity, 1))}.bg-teal-500\\/10{background-color:#14b8a61a}.bg-transparent{background-color:transparent}.bg-violet-500\\/10{background-color:#8b5cf61a}.bg-white\\/20{background-color:#fff3}.bg-gradient-to-br{background-image:linear-gradient(to bottom right,var(--tw-gradient-stops))}.from-amber-500\\/10{--tw-gradient-from: rgb(245 158 11 / .1) var(--tw-gradient-from-position);--tw-gradient-to: rgb(245 158 11 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.via-ha-card{--tw-gradient-to: rgb(255 255 255 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--ha-card) var(--tw-gradient-via-position), var(--tw-gradient-to)}.to-ha-card{--tw-gradient-to: var(--ha-card) var(--tw-gradient-to-position)}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1{padding:.25rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-2\\.5{padding:.625rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-6{padding:1.5rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-8{padding-left:2rem;padding-right:2rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-12{padding-top:3rem;padding-bottom:3rem}.py-16{padding-top:4rem;padding-bottom:4rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-2\\.5{padding-top:.625rem;padding-bottom:.625rem}.py-3\\.5{padding-top:.875rem;padding-bottom:.875rem}.pb-1{padding-bottom:.25rem}.pb-24{padding-bottom:6rem}.pb-3{padding-bottom:.75rem}.pl-10{padding-left:2.5rem}.pl-3{padding-left:.75rem}.pl-7{padding-left:1.75rem}.pr-1{padding-right:.25rem}.pr-3{padding-right:.75rem}.pr-3\\.5{padding-right:.875rem}.pr-8{padding-right:2rem}.pt-0{padding-top:0}.pt-0\\.5{padding-top:.125rem}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.font-sans{font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-\\[9px\\]{font-size:9px}.text-base{font-size:1rem;line-height:1.5rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xs{font-size:.75rem;line-height:1rem}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.capitalize{text-transform:capitalize}.italic{font-style:italic}.leading-none{line-height:1}.leading-relaxed{line-height:1.625}.tracking-tight{letter-spacing:-.025em}.tracking-wide{letter-spacing:.025em}.tracking-wider{letter-spacing:.05em}.tracking-widest{letter-spacing:.1em}.text-amber-100{--tw-text-opacity: 1;color:rgb(254 243 199 / var(--tw-text-opacity, 1))}.text-amber-200{--tw-text-opacity: 1;color:rgb(253 230 138 / var(--tw-text-opacity, 1))}.text-amber-300{--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.text-amber-400{--tw-text-opacity: 1;color:rgb(251 191 36 / var(--tw-text-opacity, 1))}.text-card-foreground{color:var(--ha-text-primary)}.text-cyan-400{--tw-text-opacity: 1;color:rgb(34 211 238 / var(--tw-text-opacity, 1))}.text-destructive-foreground{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.text-emerald-300{--tw-text-opacity: 1;color:rgb(110 231 183 / var(--tw-text-opacity, 1))}.text-emerald-400{--tw-text-opacity: 1;color:rgb(52 211 153 / var(--tw-text-opacity, 1))}.text-foreground{color:var(--ha-text-primary)}.text-fuchsia-300{--tw-text-opacity: 1;color:rgb(240 171 252 / var(--tw-text-opacity, 1))}.text-fuchsia-400{--tw-text-opacity: 1;color:rgb(232 121 249 / var(--tw-text-opacity, 1))}.text-fuchsia-400\\/80{color:#e879f9cc}.text-ha-muted{color:var(--ha-text-secondary)}.text-ha-primary{color:var(--ha-primary)}.text-ha-text{color:var(--ha-text-primary)}.text-indigo-300{--tw-text-opacity: 1;color:rgb(165 180 252 / var(--tw-text-opacity, 1))}.text-muted-foreground{color:var(--ha-text-secondary)}.text-primary{color:var(--ha-primary)}.text-primary-foreground{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.text-purple-300{--tw-text-opacity: 1;color:rgb(216 180 254 / var(--tw-text-opacity, 1))}.text-purple-400{--tw-text-opacity: 1;color:rgb(192 132 252 / var(--tw-text-opacity, 1))}.text-rose-100{--tw-text-opacity: 1;color:rgb(255 228 230 / var(--tw-text-opacity, 1))}.text-rose-200{--tw-text-opacity: 1;color:rgb(254 205 211 / var(--tw-text-opacity, 1))}.text-rose-300{--tw-text-opacity: 1;color:rgb(253 164 175 / var(--tw-text-opacity, 1))}.text-rose-300\\/80{color:#fda4afcc}.text-rose-300\\/90{color:#fda4afe6}.text-rose-400{--tw-text-opacity: 1;color:rgb(251 113 133 / var(--tw-text-opacity, 1))}.text-rose-400\\/60{color:#fb718599}.text-rose-500{--tw-text-opacity: 1;color:rgb(244 63 94 / var(--tw-text-opacity, 1))}.text-secondary-foreground{color:var(--ha-text-primary)}.text-sky-300{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.text-sky-400{--tw-text-opacity: 1;color:rgb(56 189 248 / var(--tw-text-opacity, 1))}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-300{--tw-text-opacity: 1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-teal-400{--tw-text-opacity: 1;color:rgb(45 212 191 / var(--tw-text-opacity, 1))}.text-violet-300{--tw-text-opacity: 1;color:rgb(196 181 253 / var(--tw-text-opacity, 1))}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline{text-decoration-line:underline}.underline-offset-2{text-underline-offset:2px}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-75{opacity:.75}.opacity-90{opacity:.9}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-inner{--tw-shadow: inset 0 2px 4px 0 rgb(0 0 0 / .05);--tw-shadow-colored: inset 0 2px 4px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-xl{--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-amber-500\\/50{--tw-shadow-color: rgb(245 158 11 / .5);--tw-shadow: var(--tw-shadow-colored)}.shadow-emerald-500\\/50{--tw-shadow-color: rgb(16 185 129 / .5);--tw-shadow: var(--tw-shadow-colored)}.shadow-rose-500\\/50{--tw-shadow-color: rgb(244 63 94 / .5);--tw-shadow: var(--tw-shadow-colored)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.backdrop-blur-md{--tw-backdrop-blur: blur(12px);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.transition{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-100{transition-duration:.1s}.duration-150{transition-duration:.15s}.duration-200{transition-duration:.2s}.duration-300{transition-duration:.3s}@keyframes enter{0%{opacity:var(--tw-enter-opacity, 1);transform:translate3d(var(--tw-enter-translate-x, 0),var(--tw-enter-translate-y, 0),0) scale3d(var(--tw-enter-scale, 1),var(--tw-enter-scale, 1),var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity, 1);transform:translate3d(var(--tw-exit-translate-x, 0),var(--tw-exit-translate-y, 0),0) scale3d(var(--tw-exit-scale, 1),var(--tw-exit-scale, 1),var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))}}.animate-in{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.fade-in{--tw-enter-opacity: 0}.fade-in-50{--tw-enter-opacity: .5}.zoom-in-95{--tw-enter-scale: .95}.duration-100{animation-duration:.1s}.duration-150{animation-duration:.15s}.duration-200{animation-duration:.2s}.duration-300{animation-duration:.3s}.running{animation-play-state:running}.paused{animation-play-state:paused}:host{display:block;box-sizing:border-box}:host(openhvac-panel){display:flex;flex-direction:column;width:100%;height:100%;height:100dvh;overflow:hidden;box-sizing:border-box}:host(openhvac-card){display:block;width:100%;box-sizing:border-box}:host,:root,.ha-react-app-root,.ha-react-portal-root,.openhvac-scope,#ha-portal-root{--radius: .5rem;--ha-bg: var(--primary-background-color, #0b0f19);--ha-card: var(--card-background-color, var(--ha-card-background, #111827));--ha-card-subtle: var(--secondary-background-color, #1a2234);--ha-card-border: var(--ha-card-border-color, rgba(255, 255, 255, .08));--ha-border-subtle: rgba(255, 255, 255, .04);--ha-primary: var(--primary-color, #0284c7);--ha-text-primary: var(--primary-text-color, #f3f4f6);--ha-text-secondary: var(--secondary-text-color, #9ca3af);--ha-success: var(--success-color, #10b981);--ha-warning: var(--warning-color, #f59e0b);--ha-error: var(--error-color, #ef4444);font-size:14px;line-height:1.5;font-family:var(--ha-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif);color:var(--ha-text-primary);background-color:var(--ha-bg)}.ha-react-app-root{width:100%;min-height:100%;box-sizing:border-box}:host(openhvac-panel) .ha-react-app-root{height:100%;display:flex;flex-direction:column;overflow:hidden}*,*:before,*:after{box-sizing:border-box}:host,.ha-react-app-root,main{scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.22) transparent}::-webkit-scrollbar{width:8px;height:8px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#fff3;border-radius:4px}::-webkit-scrollbar-thumb:hover{background:#ffffff61}.prose-ha{color:var(--ha-text-primary);line-height:1.6}.prose-ha h1{font-size:.95rem;font-weight:700;color:var(--ha-text-primary);margin-bottom:.5rem}.prose-ha h2{font-size:.85rem;font-weight:700;color:var(--ha-primary);margin-top:.75rem;margin-bottom:.35rem}.prose-ha h3{font-size:.8rem;font-weight:600;color:var(--ha-text-primary);margin-top:.5rem;margin-bottom:.25rem}.prose-ha p{margin-bottom:.5rem;color:var(--ha-text-secondary);font-size:.75rem}.prose-ha ul{list-style-type:disc;padding-left:1.25rem;margin-bottom:.5rem;display:flex;flex-direction:column;gap:.25rem}.prose-ha li{font-size:.75rem;color:var(--ha-text-secondary)}.prose-ha code{padding:.15rem .35rem;border-radius:.25rem;background:var(--ha-card-subtle);color:#f59e0b;font-family:monospace;font-size:.75rem}.prose-ha pre{padding:.75rem;border-radius:.5rem;background:var(--ha-card-subtle);border:1px solid var(--ha-card-border);overflow-x:auto;margin:.5rem 0;font-family:monospace;font-size:.75rem}.prose-ha a{color:var(--ha-primary);text-decoration:underline}.prose-ha strong{color:var(--ha-text-primary);font-weight:600}[data-device-offline=true]{opacity:.52;filter:grayscale(65%);pointer-events:none;-webkit-user-select:none;-moz-user-select:none;user-select:none;cursor:not-allowed;transition:opacity .2s ease,filter .2s ease}[data-device-offline=true] .allow-offline{pointer-events:auto;filter:none;opacity:1;cursor:pointer}.selection\\:bg-sky-500 *::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500 *::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30 *::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30 *::selection{background-color:#0ea5e94d}.selection\\:text-white *::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white *::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:bg-sky-500::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30::selection{background-color:#0ea5e94d}.selection\\:text-white::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:border-white\\/\\[0\\.08\\]:hover{border-color:#ffffff14}.hover\\:border-white\\/\\[0\\.12\\]:hover{border-color:#ffffff1f}.hover\\:bg-amber-500:hover{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.hover\\:bg-amber-500\\/30:hover{background-color:#f59e0b4d}.hover\\:bg-emerald-500:hover{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.hover\\:bg-ha-card-subtle:hover{background-color:var(--ha-card-subtle)}.hover\\:bg-rose-500:hover{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.hover\\:bg-rose-500\\/30:hover{background-color:#f43f5e4d}.hover\\:bg-rose-600\\/40:hover{background-color:#e11d4866}.hover\\:bg-rose-900\\/60:hover{background-color:#88133799}.hover\\:bg-sky-500:hover{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-700:hover{--tw-bg-opacity: 1;background-color:rgb(51 65 85 / var(--tw-bg-opacity, 1))}.hover\\:bg-white\\/\\[0\\.02\\]:hover{background-color:#ffffff05}.hover\\:bg-white\\/\\[0\\.06\\]:hover{background-color:#ffffff0f}.hover\\:text-ha-text:hover{color:var(--ha-text-primary)}.hover\\:text-sky-300:hover{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.hover\\:text-white:hover{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:opacity-90:hover{opacity:.9}.focus\\:border-ha-primary:focus{border-color:var(--ha-primary)}.focus\\:border-sky-400:focus{--tw-border-opacity: 1;border-color:rgb(56 189 248 / var(--tw-border-opacity, 1))}.focus\\:border-sky-500\\/50:focus{border-color:#0ea5e980}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-1:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-ha-primary:focus{--tw-ring-color: var(--ha-primary)}.focus\\:ring-ring:focus{--tw-ring-color: var(--ha-primary)}.focus\\:ring-sky-500:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(14 165 233 / var(--tw-ring-opacity, 1))}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-1:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-color: var(--ha-primary)}.active\\:bg-rose-500\\/40:active{background-color:#f43f5e66}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-50:disabled{opacity:.5}@media(min-width:640px){.sm\\:right-4{right:1rem}.sm\\:top-4{top:1rem}.sm\\:col-span-1{grid-column:span 1 / span 1}.sm\\:col-span-3{grid-column:span 3 / span 3}.sm\\:my-2{margin-top:.5rem;margin-bottom:.5rem}.sm\\:mt-0{margin-top:0}.sm\\:line-clamp-none{overflow:visible;display:block;-webkit-box-orient:horizontal;-webkit-line-clamp:none}.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:flex{display:flex}.sm\\:inline-flex{display:inline-flex}.sm\\:hidden{display:none}.sm\\:h-10{height:2.5rem}.sm\\:h-11{height:2.75rem}.sm\\:h-3\\.5{height:.875rem}.sm\\:h-6{height:1.5rem}.sm\\:h-8{height:2rem}.sm\\:h-9{height:2.25rem}.sm\\:max-h-\\[58vh\\]{max-height:58vh}.sm\\:max-h-\\[calc\\(100dvh-3rem\\)\\]{max-height:calc(100dvh - 3rem)}.sm\\:max-h-\\[calc\\(100vh-3rem\\)\\]{max-height:calc(100vh - 3rem)}.sm\\:min-h-\\[340px\\]{min-height:340px}.sm\\:w-10{width:2.5rem}.sm\\:w-11{width:2.75rem}.sm\\:w-3\\.5{width:.875rem}.sm\\:w-6{width:1.5rem}.sm\\:w-auto{width:auto}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:gap-2{gap:.5rem}.sm\\:gap-2\\.5{gap:.625rem}.sm\\:gap-3{gap:.75rem}.sm\\:gap-3\\.5{gap:.875rem}.sm\\:gap-4{gap:1rem}.sm\\:space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.sm\\:self-auto{align-self:auto}.sm\\:self-center{align-self:center}.sm\\:rounded-xl{border-radius:.75rem}.sm\\:p-2{padding:.5rem}.sm\\:p-3{padding:.75rem}.sm\\:p-4{padding:1rem}.sm\\:p-5{padding:1.25rem}.sm\\:p-6{padding:1.5rem}.sm\\:p-8{padding:2rem}.sm\\:px-2\\.5{padding-left:.625rem;padding-right:.625rem}.sm\\:px-3\\.5{padding-left:.875rem;padding-right:.875rem}.sm\\:px-4{padding-left:1rem;padding-right:1rem}.sm\\:px-6{padding-left:1.5rem;padding-right:1.5rem}.sm\\:py-1{padding-top:.25rem;padding-bottom:.25rem}.sm\\:py-16{padding-top:4rem;padding-bottom:4rem}.sm\\:pb-0{padding-bottom:0}.sm\\:pb-32{padding-bottom:8rem}.sm\\:pb-4{padding-bottom:1rem}.sm\\:pt-0{padding-top:0}.sm\\:pt-3{padding-top:.75rem}.sm\\:text-left{text-align:left}.sm\\:text-\\[11px\\]{font-size:11px}.sm\\:text-base{font-size:1rem;line-height:1.5rem}.sm\\:text-sm{font-size:.875rem;line-height:1.25rem}.sm\\:text-xl{font-size:1.25rem;line-height:1.75rem}.sm\\:text-xs{font-size:.75rem;line-height:1rem}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}.md\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.md\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.md\\:grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}.md\\:flex-row{flex-direction:row}.md\\:items-center{align-items:center}.md\\:p-6{padding:1.5rem}}@media(min-width:1024px){.lg\\:inline{display:inline}.lg\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.lg\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.lg\\:p-8{padding:2rem}.lg\\:px-8{padding-left:2rem;padding-right:2rem}}', ss = Dr({
  component: os,
  styles: ma,
  onHassChange: (e) => k.getState().setHass(e)
}), is = ({
  hass: e,
  config: r
}) => {
  const a = k(($) => $.hass), o = k(($) => $.selectedBrands), n = k(($) => $.selectedVersions), s = k(($) => $.submitting), i = k(($) => $.errors), l = k(($) => $.subscribeFleet), c = k(($) => $.setSelectedBrand), d = k(($) => $.setSelectedVersion), m = k(($) => $.fleetNodes), u = k(($) => $.flashNode), b = k(($) => $.flashEntity), h = k(($) => $.focusNode), f = k(($) => $.probeNode), g = k(($) => $.dismissRollbackAlert), [_, C] = q.useState(!1), y = e || a, p = q.useMemo(() => {
    if (m.length) {
      if (r?.mac) {
        const $ = r.mac.replace(/[:-]/g, "").toLowerCase(), Q = m.find((Re) => Re.clean_mac.toLowerCase() === $);
        if (Q) return Q;
      }
      if (r?.entity) {
        const $ = r.entity, Q = m.find(
          (Re) => Re.entry_id === $ || $.includes(Re.clean_mac)
        );
        if (Q) return Q;
      }
      return m[0];
    }
  }, [m, r?.mac, r?.entity]), N = q.useMemo(() => {
    if (r?.entity) return r.entity;
    if (p) return p.node_id;
    if (y?.states) {
      const $ = Object.keys(y.states).find(
        (Q) => Q.includes("openhvac") || Q.startsWith("sensor.openhvac_") || Q.startsWith("climate.openhvac_")
      );
      if ($) return $;
    }
  }, [r?.entity, p, y?.states]), w = N && y?.states ? y.states[N] : void 0, x = w?.attributes || {}, S = p ? p.node_id : N || "openhvac", z = p ? p.is_online !== !1 : !!(w && w.state !== "unavailable"), j = Math.min(
    Math.max(p ? p.ota_progress : x.update_percentage ?? 0, 0),
    100
  ), A = !!(p ? p.ota_in_progress || s[S] || s[p.entry_id] : x.in_progress || N && s[N]), L = (p ? p.brand || "" : x.current_brand || "").toLowerCase(), M = (p ? p.installed_version : x.installed_version) || "—", F = (p ? p.latest_version : x.latest_version) || M, G = p ? p.board_rev ? `Rev ${p.board_rev}` : "—" : x.hw_revision ? `Rev ${x.hw_revision}` : "—", v = p ? p.active_slot || "—" : x.active_partition || "—", U = (p ? p.status_message : x.status_message) || (A ? `Flashing target partition (${j}%)...` : "Idle"), Z = p && p.available_brands && p.available_brands.length > 0 ? p.available_brands : x.available_brands && x.available_brands.length > 0 ? x.available_brands : L ? [L] : [], pe = p && p.available_versions && p.available_versions.length > 0 ? p.available_versions : x.available_versions && x.available_versions.length > 0 ? x.available_versions : [];
  if (K(() => {
    let $;
    return l().then((Q) => {
      $ = Q;
    }), () => {
      $ && $();
    };
  }, [l]), K(() => {
    if (!_) return;
    const $ = p?.clean_mac || x.node_id || x.clean_mac;
    if ($)
      return f(p?.entry_id || x.entry_id || $), h($), () => {
        h(null);
      };
  }, [_, p, x.node_id, x.clean_mac, x.entry_id, h, f]), K(() => {
    if (S) {
      if (!o[S] && Z.length > 0) {
        const $ = Z.includes(L) ? L : Z[0];
        c(S, $);
      }
      n[S] || d(S, F);
    }
  }, [
    S,
    o,
    n,
    Z,
    pe,
    L,
    F,
    c,
    d
  ]), !y)
    return /* @__PURE__ */ t("div", { className: "p-4 text-xs text-ha-muted", children: "Connecting to Home Assistant..." });
  if (!p && !w)
    return /* @__PURE__ */ t("div", { className: "p-4 text-xs text-ha-muted", children: "Searching for OpenHVAC controllers..." });
  const fe = o[S] || L, De = n[S] || F, rt = !!s[S], at = i[S], nt = r?.title || p?.name || x.device_name || (p?.mac_suffix ? `OpenHVAC — ${p.mac_suffix}` : "OpenHVAC"), ha = [
    p?.serial_number || x.serial_number ? `SN: ${p?.serial_number || x.serial_number}` : "Firmware Manager",
    p?.area || x.area ? `Area: ${p?.area || x.area}` : null,
    p?.host || x.ip_address ? p?.host || x.ip_address : null
  ].filter(Boolean), ua = () => {
    p ? u(p) : N && b(N, fe, De);
  }, { hasUpdate: He } = $t(M, F), X = q.useMemo(() => p || m.find(
    ($) => $.entry_id === x.entry_id || $.clean_mac === x.clean_mac || x.mac_suffix && $.mac_suffix === x.mac_suffix
  ) || {
    entry_id: N || "openhvac",
    node_id: x.node_id || N || "openhvac",
    name: nt,
    area: x.area || null,
    mac: x.mac || "—",
    clean_mac: x.clean_mac || "—",
    mac_suffix: x.mac_suffix || "",
    serial_number: x.serial_number || "",
    host: x.ip_address || "—",
    ota_port: 3232,
    model: x.model || "OPENHVAC",
    board_rev: G,
    brand: L,
    target_brand: fe,
    installed_version: M,
    latest_version: F,
    active_slot: v,
    available_brands: Z,
    available_versions: pe,
    is_online: z,
    ota_in_progress: A,
    ota_progress: j,
    status_message: U,
    is_verbose_debug: x.is_verbose_debug,
    telemetry_state: x.telemetry_state || (z ? "eco" : "off"),
    presence_state: x.presence_state || (z ? "online" : "offline"),
    last_seen: x.last_seen || null,
    last_seen_formatted: x.last_seen_formatted || null,
    last_seen_time: x.last_seen_time || null,
    advanced_telemetry: x.advanced_telemetry || {},
    ota_state: "idle",
    action_state: "idle",
    rollback_alert: x.rollback_alert || {},
    has_rollback_alert: x.has_rollback_alert || !!x.rollback_alert?.active
  }, [
    p,
    m,
    x,
    N,
    nt,
    G,
    L,
    fe,
    M,
    F,
    v,
    Z,
    pe,
    z,
    A,
    j,
    U
  ]), pa = !!(X?.has_rollback_alert || X?.rollback_alert?.active || x.has_rollback_alert || x.rollback_alert?.active), ke = X?.rollback_alert || x.rollback_alert || {};
  return /* @__PURE__ */ t(ze, { padding: "default", className: "space-y-4 select-none overflow-hidden", children: [
    /* @__PURE__ */ t(
      zo,
      {
        icon: /* @__PURE__ */ t("div", { className: "h-8 w-8 rounded-lg bg-ha-card-subtle border border-ha-border flex items-center justify-center p-1.5 shrink-0 shadow-inner", children: /* @__PURE__ */ t(da, { className: "h-4 w-auto" }) }),
        title: nt,
        subtitle: ha.join(" • "),
        actions: /* @__PURE__ */ t(D, { children: [
          /* @__PURE__ */ t(Po, { rev: G }),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => C(!_),
              className: `p-1.5 rounded-lg border transition ${_ ? "bg-amber-500/20 text-amber-300 border-amber-500/50" : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-border/40 hover:text-ha-text"}`,
              title: "Toggle Live Hardware & Telemetry Inspector",
              children: /* @__PURE__ */ t($e, { className: "h-4 w-4" })
            }
          )
        ] })
      }
    ),
    pa && /* @__PURE__ */ t("div", { className: "rounded-lg bg-rose-500/10 border border-rose-500/30 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-rose-300 animate-in fade-in-50", children: [
      /* @__PURE__ */ t("div", { className: "flex items-start gap-2.5", children: [
        /* @__PURE__ */ t(xe, { className: "h-5 w-5 text-rose-400 shrink-0 mt-0.5" }),
        /* @__PURE__ */ t("div", { className: "text-xs sm:text-sm", children: [
          /* @__PURE__ */ t("span", { className: "font-semibold text-rose-200", children: "Firmware Rollback Detected:" }),
          " ",
          "Version",
          " ",
          /* @__PURE__ */ t("span", { className: "font-mono font-medium text-rose-100", children: ke.attempted_version || "target version" }),
          " ",
          "failed to boot and",
          " ",
          ke.reverted_slot ? /* @__PURE__ */ t(D, { children: [
            "rolled back to",
            " ",
            /* @__PURE__ */ t("span", { className: "font-mono font-medium text-rose-100", children: ke.reverted_slot })
          ] }) : "rolled back",
          ke.reason ? ` (${ke.reason}).` : "."
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2 shrink-0 self-end sm:self-center", children: [
        /* @__PURE__ */ t(
          H,
          {
            variant: "outline",
            size: "sm",
            onClick: () => C(!0),
            className: "border-rose-500/40 bg-rose-950/40 text-rose-200 hover:bg-rose-900/60 hover:text-white h-8 px-2.5 text-xs",
            children: "Inspect Diagnostics"
          }
        ),
        /* @__PURE__ */ t(
          H,
          {
            variant: "outline",
            size: "sm",
            onClick: () => {
              const $ = p?.entry_id || p?.node_id || S;
              g($);
            },
            className: "border-rose-500/40 bg-rose-950/40 text-rose-200 hover:bg-rose-900/60 hover:text-white h-8 px-2.5 text-xs allow-offline",
            children: "Dismiss"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-1.5", children: [
      x.mac_suffix && /* @__PURE__ */ t("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-ha-card-subtle text-ha-text border border-ha-border", children: [
        "SN: ",
        x.mac_suffix
      ] }),
      /* @__PURE__ */ t(
        So,
        {
          isOnline: z,
          hasUpdate: He,
          hasError: z && !!(X?.advanced_telemetry?.power_fault || X?.advanced_telemetry?.cable_disconnected || X?.advanced_telemetry?.polarity_reversed)
        }
      ),
      /* @__PURE__ */ t($o, { brand: L }),
      /* @__PURE__ */ t(Lo, { slot: v }),
      /* @__PURE__ */ t(Ao, { version: M, hasUpdate: He }),
      He && x.release_scope && /* @__PURE__ */ t(Mo, { scope: x.release_scope }),
      He && x.is_prerelease && /* @__PURE__ */ t(Fo, {}),
      /* @__PURE__ */ t("span", { className: "text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 font-medium", children: [
        /* @__PURE__ */ t(Ae, { className: "h-3 w-3" }),
        " CRC-32 OK"
      ] })
    ] }),
    _ && /* @__PURE__ */ t(
      ca,
      {
        node: X,
        onClose: () => C(!1)
      }
    ),
    /* @__PURE__ */ t(
      Xr,
      {
        isOnline: z,
        lastSeen: X?.last_seen || x.last_seen,
        lastSeenFormatted: X?.last_seen_formatted,
        children: /* @__PURE__ */ t(
          la,
          {
            id: S,
            currentBrand: L,
            currentVersion: M,
            latestVersion: F,
            availableBrands: Z,
            availableBrandDescriptors: p?.available_brand_descriptors || x.available_brand_descriptors,
            availableVersions: pe,
            brandAvailableVersions: p?.brand_available_versions || x.brand_available_versions,
            isOnline: z,
            isFlashing: A,
            progress: j,
            statusMessage: U,
            selectedBrand: fe,
            selectedVersion: De,
            isSubmitting: rt,
            errorMessage: at,
            onBrandChange: ($) => c(S, $),
            onVersionChange: ($) => d(S, $),
            onFlash: ua,
            buttonLabel: "Flash Engine via LAN",
            compact: !0
          }
        )
      }
    )
  ] });
}, ls = Dr({
  component: is,
  styles: ma,
  cardSize: 4,
  getStubConfig: (e, r) => {
    if (r && r.length > 0) {
      const a = r.find(
        (o) => o.includes("openhvac") || o.startsWith("sensor.openhvac_")
      );
      return a ? { entity: a } : { entity: r[0] };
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
  customElements.get("openhvac-card") || customElements.define("openhvac-card", ls);
} catch {
}
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", ss);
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
  on as HassErrorBoundary,
  ls as OpenHVACCard,
  ss as OpenHVACPanel,
  Vr as PortalContext,
  nn as PortalProvider,
  ln as adoptStylesheet,
  sn as createAdoptedStylesheet,
  Dr as createHassElement,
  an as usePortalContainer
};
