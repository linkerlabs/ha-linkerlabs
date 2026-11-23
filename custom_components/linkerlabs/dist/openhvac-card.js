var L, fr, oe, mt, Xe, br, We, gr, Nt, ut, xr, et = Symbol.for("pv"), Ze = {}, Qe = [], La = /^m(i|n|o|s|text|space)$/, tt = Array.isArray, rt = Qe.slice, se = Object.assign;
function ue(e) {
  e && e.parentNode && e.remove();
}
function te(e, r, a) {
  var n, o, s, i = {}, l = arguments.length;
  for (s in r) s == "key" ? n = r[s] : s == "ref" && typeof e != "function" ? o = r[s] : i[s] = r[s];
  return l > 2 && (i.children = l > 3 ? rt.call(arguments, 2) : a), he(e, i, n, o, null);
}
function Pa(e, r, a) {
  var n, o, s, i = se({}, e.props), l = arguments.length;
  for (s in r) s == "key" ? n = r[s] : s == "ref" && typeof e.type != "function" ? o = r[s] : i[s] = r[s];
  return l > 2 && (i.children = l > 3 ? rt.call(arguments, 2) : a), he(e.type, i, n !== void 0 ? n : e.key, o !== void 0 ? o : e.ref, null);
}
function he(e, r, a, n, o) {
  var s = { type: e, props: r, key: a, ref: n, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: et, __v: o || ++fr, __i: -1, __u: 0 };
  return !o && L.vnode && L.vnode(s), s;
}
function Ra() {
  return { current: null };
}
function H(e) {
  return e.children;
}
function Z(e, r) {
  this.props = e, this.context = r, this.__g = 0;
}
function ie(e, r) {
  if (r == null) return e.__ && ie(e.__, e.__i + 1);
  for (var a; r < e.__k.length; r++) if ((a = e.__k[r]) && a.__e) return a.__e;
  return typeof e.type != "function" || e.props.__P ? null : ie(e);
}
function za(e) {
  var r, a = e.__v, n = a.__e, o = [], s = [], i = e.__P;
  i && ((r = se({ constructor: et }, a)).__v = a.__v + 1, L.vnode && L.vnode(r), Ct(i, r, a, e.__n, i.namespaceURI, 32 & a.__u ? [n] : null, o, n || ie(a), 32 & a.__u, s), r.__v = a.__v, r.__.__k[r.__i] = r, Nr(o, r, s), a.__ = a.__e = null, r.__e != n && vr(r));
}
function vr(e) {
  if ((e = e.__) && e.__c && !e.props.__P) return e.__e = null, e.__k.some(function(r) {
    return r && (e.__e = r.__e);
  }), vr(e);
}
function ht(e) {
  (8 & e.__g || (e.__g |= 8, oe.push(e), Xe++)) && mt == L.debounceRendering || ((mt = L.debounceRendering) || queueMicrotask)(_r);
}
function _r() {
  try {
    for (var e, r = 1; oe.length; ) oe.length > r && oe.sort(br), e = oe.shift(), r = oe.length, 8 & e.__g && za(e);
  } finally {
    (Xe = oe.length) && (mt || queueMicrotask)(_r);
  }
}
function yr(e, r, a, n, o, s, i, l, c, d, m) {
  var h, p, u, f, g, x, y = n.__k || Qe, w = r.length;
  for (c = Ba(a, r, y, c, w), h = 0; h < w; h++) (u = a.__k[h]) != null && (p = ~u.__i && y[u.__i] || Ze, u.__i = h, x = Ct(e, u, p, o, s, i, l, c, d, m), f = u.__e, (p.ref != u.ref || 8 & p.__u) && (p.ref && St(p.ref, null, u, p), u.ref && m.push(u.ref, u.__c || f, u)), g = g || f, 4 & u.__u ? (c = wr(u, c, e, !p.__v), p.__e && (p.__e = null)) : typeof u.type == "function" && x !== void 0 ? c = x : f && (c = f.nextSibling), u.__u &= -21);
  return a.__e = g, c;
}
function Ba(e, r, a, n, o) {
  var s, i, l, c, d, m, h, p, u, f = a.length, g = f, x = 0, y = 0, w = e.__k = Array(o);
  for (s = 0; s < o; s++) (i = r[s]) != null && typeof i != "boolean" && typeof i != "function" ? (typeof i != "object" || i.constructor === String ? i = w[s] = he(null, i) : tt(i) ? i = w[s] = he(H, { children: i }) : i.constructor === et && i.__b ? i = w[s] = he(i.type, i.props, i.key, i.ref, i.__v) : w[s] = i, c = s + x, i.__ = e, i.__b = e.__b + 1, l = null, ~(d = i.__i = Ha(i, a, c, g)) && (g--, (l = a[d]) && (l.__u |= 2)), l && l.__v ? (i.__u |= 16, d == c - 1 ? x-- : d == c + 1 ? x++ : d != c && (d > c ? x-- : x++, y = 1)) : (~d || (o > f ? x-- : o < f && x++), typeof i.type != "function" && (i.__u |= 4))) : w[s] = null;
  if (y) {
    for (m = [], h = [], s = 0; s < o; s++) if ((i = w[s]) && 16 & i.__u) {
      for (x = 0, p = m.length; x < p; ) m[u = x + p >> 1] < i.__i ? x = u + 1 : p = u;
      m[x] = i.__i, h[s] = x + 1;
    }
    for (x = m.length; s--; ) h[s] && (h[s] == x ? x-- : w[s].__u |= 4);
  }
  if (g) for (s = 0; s < f; s++) !(l = a[s]) || 2 & l.__u || (l.__e == n && (n = ie(l)), At(l, l));
  return n;
}
function wr(e, r, a, n) {
  var o, s, i, l;
  if (typeof e.type == "function") {
    if (e.props.__P) return r;
    if (o = e.__k) for (s = 0; s < o.length; s++) o[s] && (o[s].__ = e, r = wr(o[s], r, a, !1));
    return r;
  }
  for (r && !r.parentNode && (r = ie(e)) && !r.parentNode && (r = null), i = e.__e, l = r; l && l.nodeType == 8; ) l = l.nextSibling;
  for (i != l && (!n && a.moveBefore && i.parentNode ? a.moveBefore(i, r) : a.insertBefore(i, r || null)), r = i; (r = r && r.nextSibling) && r.nodeType == 8 && !r.data.startsWith("$s"); ) ;
  return r;
}
function pe(e, r) {
  return r = r || [], e != null && typeof e != "boolean" && (tt(e) ? e.some(function(a) {
    pe(a, r);
  }) : r.push(e)), r;
}
function Ha(e, r, a, n) {
  var o, s = e.key, i = e.type, l = r[a], c = l && !(2 & l.__u);
  if (l === null && s == null || c && s == l.key && i == l.type) return a;
  if (n > (c ? 1 : 0)) {
    for (o = a - 1; o >= 0; o--) if ((l = r[o]) && !(2 & l.__u) && s == l.key && i == l.type) return o;
    for (o = a + 1; o < r.length; o++) if ((l = r[o]) && !(2 & l.__u) && s == l.key && i == l.type) return o;
  }
  return -1;
}
function It(e, r, a) {
  a == null && (a = ""), r[0] == "-" ? e.setProperty(r, a) : e[r] = a;
}
function Ie(e, r, a, n, o) {
  var s, i;
  if (r == "style") if (typeof a == "string") e.style.cssText = a;
  else {
    if (typeof n == "string" && (e.style.cssText = n = ""), n) for (r in n) a && r in a || It(e.style, r);
    if (a) for (r in a) n && a[r] == n[r] || It(e.style, r, a[r]);
  }
  else if (r[0] == "o" && r[1] == "n") typeof a != "function" && (a = null), typeof n != "function" && (n = null), (e.__e || (e.__e = {}))[r] = a, a && n || (i = ut[r] || (ut[r] = Ea(r)), (e.__a || (e.__a = {}))[r] = Nt, s = r != (r = r.replace(gr, "$1")), (r = r.slice(2))[0] < "a" && (r = r.toLowerCase()), a ? e.addEventListener(r, i, s) : e.removeEventListener(r, i, s));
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
function Ea(e) {
  return function(r) {
    var a = this.__e;
    if (a) {
      if (a = a[e], r[We] == null) r[We] = Nt++;
      else if (r[We] < this.__a[e]) return;
      return a(L.event ? L.event(r) : r);
    }
  };
}
function Ct(e, r, a, n, o, s, i, l, c, d) {
  var m, h, p, u, f, g, x, y, w, b, N, $, V, S, _, B, A, D, C = r.type;
  if (r.constructor !== et) return null;
  128 & a.__u && (c = 32 & a.__u, m = a.__c.__z) && (r.__u |= c, h = s = [], m.nodeType == 8 ? l = Ke(m, s) : s.push(m), l = s[0] || l), (m = L.__b) && m(r);
  e: if (typeof C == "function") {
    p = i.length;
    try {
      if (y = r.props, w = (m = C.prototype) && m.render, b = (m = C.contextType) && n[m.__c], N = m ? b ? b.props.value : m.__ : n, (u = a.__c) ? (r.__c = u, 2 & u.__g && (u.__g |= 1)) : (w ? r.__c = u = new C(y, N) : (r.__c = u = new Z(y, N), u.constructor = C, u.render = Oa), b && b.sub(u), u.state || (u.state = {}), u.__n = n, u.__g |= 8, u.__h = [], u.__k = []), w && (u.__s || (u.__s = u.state), C.getDerivedStateFromProps && (u.__s == u.state && (u.__s = se({}, u.__s)), se(u.__s, C.getDerivedStateFromProps(y, u.__s)))), f = u.props, g = u.state, u.__v = r, a.__c) {
        if (y !== f && w && !C.getDerivedStateFromProps && u.componentWillReceiveProps && u.componentWillReceiveProps(y, N), r.__v == a.__v && !(8 & u.__g) || !(4 & u.__g) && u.shouldComponentUpdate && u.shouldComponentUpdate(y, u.__s, N) === !1) {
          r.__v != a.__v && (u.props = y, u.state = u.__s, u.__g &= -9), r.__e = a.__e, r.__k = a.__k, r.__k.some(function(M) {
            M && (M.__ = r);
          }), Qe.push.apply(u.__h, u.__k), u.__k = [], u.__h.length && i.push(u), l = ie(a);
          break e;
        }
        u.componentWillUpdate && u.componentWillUpdate(y, u.__s, N), w && u.componentDidUpdate && u.__h.push(function() {
          u.componentDidUpdate(f, g, x);
        });
      } else w && !C.getDerivedStateFromProps && u.componentWillMount && u.componentWillMount(), w && u.componentDidMount && u.__h.push(u.componentDidMount);
      u.context = N, u.props = y, u.__P = e, u.__g &= -5, $ = L.__r, V = w ? 25 : 0;
      do
        u.__g &= -9, $ && $(r), m = u.render(u.props, u.state = u.__s, u.context);
      while (8 & u.__g && ++V < 25);
      w && (Qe.push.apply(u.__h, u.__k), u.__k = []), u.state = u.__s, u.getChildContext && (n = se({}, n, u.getChildContext())), w && a.__c && u.getSnapshotBeforeUpdate && (x = u.getSnapshotBeforeUpdate(f, g)), S = m && m.type === H && m.key == null ? m.props.children : m, y.__P && (m = l, o = (e = y.__P).namespaceURI, c = s = null, a.props && a.props.__P != e && (a.__k.some(function(M) {
        M && At(M, M);
      }), a.__k = null), l = a.__k ? ie(a, 0) : null), l = yr(e, tt(S) ? S : [S], r, a, n, o, s, i, l, c, d), y.__P && (r.__e = null, l = m), r.__u &= -161, h && h.some(ue), u.__h.length && i.push(u), 1 & u.__g && (u.__g &= -4);
    } catch (M) {
      if (i.length = p, r.__v = null, c || s) if (M && M.then) {
        if (r.__u |= 128 | c, s) {
          for (~(A = s.indexOf(l || void 0)) || (A = s.length); (D = s[A - 1]) && D.nodeType == 8; ) A--;
          for (; A < s.length; A++) if (D = s[A]) if (s[A] = null, _) {
            if (D == B) break;
          } else {
            if (D.nodeType != 8) break;
            D.data.startsWith("$s") && (B = Ke(_ = D));
          }
        }
        if (!_) {
          for (; l && l.nodeType == 8 && l.nextSibling; ) l = l.nextSibling;
          _ = l;
        }
        (m = Ke(_ = r.__c.__z || (r.__c.__z = _))) ? (r.__e = _, l = m) : r.__e = l, l = l && l.nextSibling;
      } else s && s.some(ue);
      else r.__e = a.__e;
      r.__k || (r.__k = a.__k || []), M && M.then || kr(r), L.__e(M, r, a);
    }
  } else l = r.__e = ja(a.__e, r, a, n, o, s, i, c, d, e);
  return (m = L.diffed) && m(r), l;
}
function Ke(e, r) {
  if (e && e.nodeType == 8 && e.data.startsWith("$s")) for (var a = 1; e = e.nextSibling; ) {
    if (e.nodeType == 8) {
      if (e.data.startsWith("$s")) a++;
      else if (e.data.startsWith("/$s") && !--a) return e;
    }
    r && r.push(e);
  }
}
function kr(e) {
  e && (e.__c && (e.__c.__g |= 4), e.__k && e.__k.some(kr));
}
function Nr(e, r, a) {
  for (var n = 0; n < a.length; ) St(a[n++], a[n++], a[n++]);
  L.__c && L.__c(r, e), e.some(function(o) {
    try {
      e = o.__h, o.__h = [], e.some(function(s) {
        s.call(o);
      });
    } catch (s) {
      L.__e(s, o.__v);
    }
  });
}
function ja(e, r, a, n, o, s, i, l, c, d) {
  var m, h, p, u, f, g, x, y, w = a.props || Ze, b = r.props, N = r.type;
  if (N == "svg" ? o = "http://www.w3.org/2000/svg" : N == "math" ? o = "http://www.w3.org/1998/Math/MathML" : o || (o = "http://www.w3.org/1999/xhtml"), s) {
    for (m = 0; m < s.length; m++) if ((f = s[m]) && (N ? f.localName == N : f.nodeType == 3)) {
      e = f, s[m] = null;
      break;
    }
  }
  if (!e) {
    if (y = d.ownerDocument || document, !N) return y.createTextNode(b);
    e = y.createElementNS(o, N, b.is ? b : d), l && (L.__m && L.__m(r, s), l = !1), s = null;
  }
  if (N) {
    if (d = N == "template" && e.content || e, s = N == "textarea" && b.defaultValue != null ? null : s && rt.call(d.childNodes), !l && s) for (w = {}, m = 0; m < e.attributes.length; m++) w[(f = e.attributes[m]).name] = f.value;
    for (m in w) f = w[m], m == "dangerouslySetInnerHTML" ? p = f : m == "children" || m in b || m == "value" && "defaultValue" in b || m == "checked" && "defaultChecked" in b || Ie(e, m, null, f, o);
    for (m in b) f = b[m], m == "children" ? u = f : m == "dangerouslySetInnerHTML" ? h = f : m == "value" ? g = f : m == "checked" ? x = f : l && typeof f != "function" || w[m] === f || Ie(e, m, f, w[m], o);
    h ? (l || p && (h.__html == p.__html || h.__html == e.innerHTML) || (e.innerHTML = h.__html), r.__k = []) : (p && (e.textContent = ""), (N == "foreignObject" || o == "http://www.w3.org/1998/Math/MathML" && La.test(N)) && (o = "http://www.w3.org/1999/xhtml"), yr(d, tt(u) ? u : [u], r, a, n, o, s, i, s ? s[0] : a.__k && ie(a, 0), l, c), s && s.some(ue)), l && N != "textarea" || (m = "value", N == "progress" && g == null ? e.removeAttribute(m) : g == null || g === e[m] && (N != "progress" || g) || Ie(e, m, g, w[m], o), m = "checked", x != null && x != e[m] && Ie(e, m, x, w[m], o));
  } else w === b || l && e.data == b || (e.data = b);
  return e;
}
function St(e, r, a, n) {
  try {
    typeof e == "function" ? r ? r.__x = e(r) || 1 : n && (n = n.__c || n.__e) && (r = n.__x) && (n.__x = null, typeof r == "function" ? r() : e(null)) : e.current = r;
  } catch (o) {
    L.__e(o, a);
  }
}
function At(e, r, a) {
  var n, o, s, i;
  if (L.unmount && L.unmount(e), !(n = e.ref) || n.current && n.current != e.__e || St(n, null, r, e), n = e.__c) {
    if (n.componentWillUnmount) try {
      n.componentWillUnmount();
    } catch (l) {
      L.__e(l, r);
    }
    n.__P = n.__n = null;
  }
  if (n = e.__k) for (i = 0; i < n.length; i++) n[i] && At(n[i], r, typeof e.type != "function" || a && !e.props.__P);
  !a && (n = e.__c) && (n = n.__z) && (o = Ke(n, s = [])) && (n == e.__e && s.some(ue), ue(o), ue(n)), a || ue(e.__e), e.__e = e.__c = e.__ = null;
}
function Oa(e, r, a) {
  return this.constructor(e, a);
}
function $t(e, r) {
  var a, n, o, s;
  L.__ && L.__(e, r), r.nodeType == 9 && (r = r.documentElement), n = (a = e && 32 & e.__u) ? null : r.__k, r.__k = he(H, { children: [e] }), o = [], s = [], Ct(r, r.__k, n || Ze, Ze, r.namespaceURI, n ? null : r.firstChild ? rt.call(r.childNodes) : null, o, n ? n.__e : r.firstChild, a, s), Nr(o, r.__k, s), r.__k.props.children = null;
}
function Ua(e, r) {
  e && typeof e == "object" && (e.__u |= 32), $t(e, r);
}
function at(e) {
  function r(a) {
    var n, o;
    return this.getChildContext || (n = /* @__PURE__ */ new Set(), (o = {})[r.__c] = this, this.getChildContext = function() {
      return o;
    }, this.shouldComponentUpdate = function(s) {
      this.props.value != s.value && n.forEach(function(i) {
        i.__g |= 4, ht(i);
      });
    }, this.sub = function(s) {
      n.add(s);
      var i = s.componentWillUnmount;
      s.componentWillUnmount = function() {
        n.delete(s), i && i.call(s);
      };
    }), a.children;
  }
  return r.__c = "__cC" + xr++, r.__ = e, r.Provider = (r.Consumer = function(a, n) {
    return a.children(n);
  }).contextType = r, r;
}
function Ia(e) {
  return e.children;
}
function qa(e, r) {
  return he(Ia, { __P: r, children: e });
}
L = { __e: function(e, r, a, n) {
  for (var o, s, i; r = r.__; ) if ((o = r.__c) && !(1 & o.__g)) {
    o.__g |= 4;
    try {
      if ((i = (s = o.constructor) && s.getDerivedStateFromError) && o.setState(s.getDerivedStateFromError(e)), o.componentDidCatch && (o.componentDidCatch(e, n || {}), i = 1), i && 8 & o.__g) return void (o.__g |= 2);
    } catch (l) {
      e = l;
    }
  }
  throw Xe = 0, e;
} }, fr = 0, Z.prototype.setState = function(e, r) {
  var a = this.__s;
  a && a != this.state || (a = this.__s = se({}, this.state)), typeof e == "function" && (e = e(se({}, a), this.props)), e && (se(a, e), this.__v && (r && this.__k.push(r), ht(this)));
}, Z.prototype.forceUpdate = function(e) {
  this.__v && (this.__g |= 4, e && this.__h.push(e), ht(this));
}, Z.prototype.render = H, oe = [], Xe = 0, br = function(e, r) {
  return e.__v.__b - r.__v.__b;
}, We = Symbol(), gr = /(PointerCapture)$|Capture$/i, Nt = 0, ut = {}, xr = 0;
var Wa = Symbol.for("pv"), Ka = 0;
function t(e, r, a, n, o, s) {
  r || (r = {});
  var i, l, c = r;
  if ("ref" in c && typeof e != "function") for (l in c = {}, r) l == "ref" ? i = r[l] : c[l] = r[l];
  var d = { type: e, props: c, key: a, ref: i, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: Wa, __v: --Ka, __i: -1, __u: 0 };
  return L.vnode && L.vnode(d), d;
}
var le, O, ct, qt, pt = Object.is, we = 0, Cr = [], ft = [], j = L, Wt = j.__b, Kt = j.__r, Gt = j.diffed, Yt = j.__c, Xt = j.unmount, Zt = j.__;
function Ce(e, r) {
  j.__h && j.__h(O, e, we || r), we = 0;
  var a = O.__H || (O.__H = { __: [], __h: [] });
  return e >= a.__.length && a.__.push({}), a.__[e];
}
function z(e) {
  return we = 1, Mt(Mr, e);
}
function Mt(e, r, a) {
  var n = Ce(le++, 2);
  if (n.t = e, !n.__c && (n.__ = [a ? a(r) : Mr(void 0, r), function(s) {
    var i = (n.__N || n.__)[0], l = n.t(i, s);
    pt(i, l) || (n.__N = [l, n.__[1]], n.__c.setState({}));
  }], n.__c = O, !O.__f)) {
    O.__f = !0;
    var o = O.shouldComponentUpdate;
    O.shouldComponentUpdate = function(s, i, l) {
      var c = this.__H;
      if (!c) return !0;
      var d = !1, m = this.props != s;
      if (c.__.some(function(p) {
        p.__N && (d = !0, pt(p.__[0], p.__N[0]) || (m = !0));
      }), o) {
        var h = o.call(this, s, i, l);
        return d ? h || m : h;
      }
      return !d || m;
    };
  }
  return n.__;
}
function G(e, r) {
  var a = Ce(le++, 3);
  !j.__s && Ft(a.__H, r) && (a.__P = !0, a.__ = e, a.u = r, O.__H.__h.push(a));
}
function Le(e, r) {
  var a = Ce(le++, 4);
  !j.__s && Ft(a.__H, r) && (a.__P = !1, a.__ = e, a.u = r, O.__h.push(a));
}
function ce(e) {
  return we = 5, J(function() {
    return { current: e };
  }, []);
}
function Sr(e, r, a) {
  we = 6, Le(function() {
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
function J(e, r) {
  var a = Ce(le++, 7);
  return Ft(a.__H, r) && (a.__ = e(), a.__H = r), a.__;
}
function _e(e, r) {
  return we = 8, J(function() {
    return e;
  }, r);
}
function ae(e) {
  var r = O.context[e.__c], a = Ce(le++, 9);
  return a.c = e, r ? (a.__ == null && (a.__ = !0, r.sub(O)), r.props.value) : e.__;
}
function Ar(e, r) {
  j.useDebugValue && j.useDebugValue(r ? r(e) : e);
}
function $r() {
  var e = Ce(le++, 11);
  if (!e.__) {
    for (var r = O.__v; !r.__m && r.__; ) r = r.__;
    var a = r.__m || (r.__m = [0, 0]);
    e.__ = "P" + a[0] + "-" + a[1]++;
  }
  return e.__;
}
function Ga() {
  var e;
  do {
    for (; e = ft.shift(); ) try {
      De(e);
    } catch (a) {
      j.__e(a, { __: (e = e.__P) && e.__v });
    }
    for (; e = Cr.shift(); ) {
      var r = e.__H;
      if (e.__P && r) try {
        r.__h.some(De), r.__h.some(bt), r.__h = [];
      } catch (a) {
        r.__h = [], j.__e(a, e.__v);
      }
    }
  } while (ft.length);
}
j.__b = function(e) {
  O = null, Wt && Wt(e);
}, j.__ = function(e, r) {
  e && r.__k && r.__k.__m && (e.__m = r.__k.__m), Zt && Zt(e, r);
}, j.__r = function(e) {
  Kt && Kt(e), le = 0;
  var r = (O = e.__c).__H;
  r && (ct == O ? O.__h = [] : (r.__h.some(De), r.__h.some(bt), le = 0), r.__h = [], r.__.some(function(a) {
    a.__N && (a.__ = a.__N), a.u = a.__N = void 0;
  })), ct = O;
}, j.diffed = function(e) {
  Gt && Gt(e);
  var r = e.__c;
  r && r.__H && (r.__H.__h.length && Jt(Cr.push(r)), r.__H.__.some(function(a) {
    a.u && (a.__H = a.u);
  })), ct = O = null;
}, j.__c = function(e, r) {
  r.some(function(a) {
    try {
      a.__h.some(De), a.__h = a.__h.filter(function(n) {
        return !n.__ || bt(n);
      });
    } catch (n) {
      a.__h = [function() {
        throw n;
      }];
    }
  }), Yt && Yt(e, r);
}, j.unmount = function(e) {
  Xt && Xt(e);
  var r, a, n = e.__c;
  n && n.__H && (n.__H.__.some(function(o) {
    try {
      if (o.__P && o.__c) {
        if (a === void 0) {
          for (a = e.__; a && (!a.__c || !a.__c.__P); ) a = a.__;
          a = a && a.__c;
        }
        o.__P = a, Jt(ft.push(o));
      } else De(o);
    } catch (s) {
      r = s;
    }
  }), n.__H = void 0, r && j.__e(r, n.__v));
};
var Qt = typeof requestAnimationFrame == "function";
function Ya(e) {
  var r, a = function() {
    clearTimeout(n), Qt && cancelAnimationFrame(r), setTimeout(e);
  }, n = setTimeout(a, 35);
  Qt && (r = requestAnimationFrame(a));
}
function Jt(e) {
  e != 1 && qt == j.requestAnimationFrame || ((qt = j.requestAnimationFrame) || Ya)(Ga);
}
function De(e) {
  var r = O, a = e.__c;
  typeof a == "function" && (e.__c = void 0, a()), O = r;
}
function bt(e) {
  var r = O;
  e.__c = e.__(), O = r;
}
function Ft(e, r) {
  return !e || e.length != r.length || r.some(function(a, n) {
    return !pt(a, e[n]);
  });
}
function Mr(e, r) {
  return typeof r == "function" ? r(e) : r;
}
var er = function(e, r, a) {
  return e == null ? null : pe(pe(e).map(r.bind(a)));
}, Xa = { map: er, forEach: er, count: function(e) {
  return e ? pe(e).length : 0;
}, only: function(e) {
  var r = pe(e);
  if (r.length != 1) throw "Children.only";
  return r[0];
}, toArray: pe }, Je = Object.assign;
function gt(e, r) {
  for (var a in e) if (a != "__source" && e[a] !== r[a]) return !0;
  for (var n in r) if (n != "__source" && !(n in e)) return !0;
  return !1;
}
var Za = /^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;
function Qa() {
  function e(r, a) {
    this.props = r, this.context = a;
  }
  return (e.prototype = new Z()).isPureReactComponent = !0, e.prototype.shouldComponentUpdate = function(r, a) {
    return gt(this.props, r) || gt(this.state, a);
  }, e;
}
var Ja = /* @__PURE__ */ Qa(), en = Symbol.for("react.forward_ref");
function K(e) {
  function r(a) {
    var n = Je({}, a);
    return delete n.ref, e(n, a.ref || null);
  }
  return r.$$typeof = en, r.render = e, r.prototype.isReactComponent = !0, r.displayName = "ForwardRef(" + (e.displayName || e.name) + ")", r;
}
function Fr(e) {
  e();
}
function Tr(e) {
  return e;
}
function Dr() {
  return [!1, Fr];
}
var Vr = Le;
function tn(e) {
  var r = ce(e);
  return r.current = e, function() {
    return r.current.apply(void 0, arguments);
  };
}
function rn(e, r) {
  function a(o) {
    var s = this.props.ref;
    return s != o.ref && s && (typeof s == "function" ? s(null) : s.current = null), r ? !r(this.props, o) || s != o.ref : gt(this.props, o);
  }
  function n(o) {
    return this.shouldComponentUpdate = a, te(e, o);
  }
  return n.displayName = "Memo(" + (e.displayName || e.name) + ")", n.prototype.isReactComponent = !0, n.type = e, n;
}
function Lr(e, r) {
  var a = qa(e, r);
  return a.containerInfo = r, a;
}
var ve, Ge, tr, Pr = Symbol.for("react.element"), an = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, nn = /[A-Z0-9]/g, on = typeof document < "u", Rr = /* @__PURE__ */ Br(function(e, r, a) {
  var n = L.__s || Ge ? (a || r)() : r(), o = z({ t: { __: n, u: r } }), s = o[0].t, i = o[1];
  return Le(function() {
    s.__ = n, s.u = r, dt(s) && i({ t: s });
  }, [e, n, r]), G(function() {
    return dt(s) && i({ t: s }), e(function() {
      dt(s) && i({ t: s });
    });
  }, [e]), n;
});
function dt(e) {
  try {
    return !Object.is(e.__, e.u());
  } catch {
    return !0;
  }
}
var sn = function(e) {
  return /fil|che|rad/.test(e);
};
function zr(e, r, a) {
  return r.__k == null && (r.textContent = ""), $t(e, r), typeof a == "function" && a(), e ? e.__c : null;
}
function ln(e, r, a) {
  return Ua(e, r), typeof a == "function" && a(), e ? e.__c : null;
}
Z.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
  Object.defineProperty(Z.prototype, e, { configurable: !0, get: function() {
    return this["UNSAFE_" + e];
  }, set: function(r) {
    Object.defineProperty(this, e, { configurable: !0, writable: !0, value: r });
  } });
});
var rr = L.event;
L.event = function(e) {
  return rr && (e = rr(e)), e.persist = function() {
  }, e.isPropagationStopped = function() {
    return this.cancelBubble;
  }, e.isDefaultPrevented = function() {
    return this.defaultPrevented;
  }, e.nativeEvent = e;
};
var cn = { configurable: !0, get: function() {
  return this.class;
} }, ar = L.vnode;
function Br(e) {
  if (!tr) {
    tr = !0;
    var r = L.__r;
    L.__r = function(n) {
      r && r(n), 32 & n.__u && (Ge = n), ve = n.__c;
    };
    var a = L.diffed;
    L.diffed = function(n) {
      a && a(n), ve = null, Ge == n && (Ge = null);
    };
  }
  return e;
}
L.vnode = function(e) {
  if (typeof e.type == "string") (function(n) {
    var o = n.props, s = n.type, i = {}, l = s.indexOf("-") == -1;
    for (var c in o) {
      var d = o[c];
      if (!(c == "value" && "defaultValue" in o && d == null || on && c == "children" && s == "noscript" || c == "class" || c == "className")) {
        if (c == "style" && d && d.constructor == Object) {
          var m = void 0;
          for (var h in d) typeof d[h] != "number" || Za.test(h) || (m || (m = d = Je({}, d)), d[h] += "px");
        } else if (c == "defaultValue" && "value" in o && o.value == null) c = "value";
        else if (c == "download" && d === !0) d = "";
        else if (c == "translate" && d === "no") d = !1;
        else if (c[0] == "o" && c[1] == "n") {
          var p = c.toLowerCase();
          p == "ondoubleclick" ? c = "ondblclick" : p != "onchange" || s != "input" && s != "textarea" || sn(o.type) ? p == "onfocus" ? c = "onfocusin" : p == "onblur" && (c = "onfocusout") : p = c = "oninput", p == "oninput" && i[c = p] && (c = "oninputCapture");
        } else l && an.test(c) ? c = c.replace(nn, "-$&").toLowerCase() : d === null && (d = void 0);
        i[c] = d;
      }
    }
    if (s == "select") {
      var u = i.defaultValue != null ? i.defaultValue : i.multiple && Array.isArray(i.value) ? i.value : null;
      u != null && (i.value = pe(o.children).forEach(function(f) {
        f.props.selected = i.multiple ? u.indexOf(f.props.value) != -1 : u == f.props.value;
      }));
    }
    o.class && !o.className ? (i.class = o.class, Object.defineProperty(i, "className", cn)) : o.className && (i.class = i.className = o.className), n.props = i;
  })(e);
  else if (typeof e.type == "function" && ("ref" in e.props && "prototype" in e.type && e.type.prototype.render && (e.ref = e.props.ref, delete e.props.ref), e.type.defaultProps)) {
    var r = Je({}, e.props);
    for (var a in e.type.defaultProps) r[a] === void 0 && (r[a] = e.type.defaultProps[a]);
    e.props = r;
  }
  e.ref && !("ref" in e.props) && Object.defineProperty(e.props, "ref", { value: e.ref, configurable: !0, writable: !0 }), e.$$typeof = Pr, ar && ar(e);
};
var Hr = /* @__PURE__ */ Br(function(e) {
  if (e.then) {
    if (e.status == "fulfilled") return e.value;
    throw e.status == "rejected" ? e.reason : (e.status || (e.status = "pending", e.then(function(n) {
      e.status = "fulfilled", e.value = n;
    }, function(n) {
      e.status = "rejected", e.reason = n;
    })), e);
  }
  var r = e.__c, a = ve.__n[r];
  return a ? (ve[r] || (ve[r] = !0, a.sub(ve)), a.props.value) : e.__;
}), dn = { ReactCurrentDispatcher: { current: { readContext: Hr, useCallback: _e, useContext: ae, useDebugValue: Ar, useDeferredValue: Tr, useEffect: G, useId: $r, useImperativeHandle: Sr, useInsertionEffect: Vr, useLayoutEffect: Le, useMemo: J, useReducer: Mt, useRef: ce, useState: z, useSyncExternalStore: Rr, useTransition: Dr } } }, mn = Symbol.for("pv");
function Er(e, r, a) {
  if (e) {
    var n = e.__c && e.__c.__H;
    n && (n.__.forEach(function(o) {
      o.__P != null && (typeof o.__c == "function" && o.__c(), o.__c = o.__H = void 0);
    }), n.__h = e.__c.__h = []), typeof e.type == "string" && (e.__u |= 8), (e = Je({ constructor: mn }, e)).__c != null && (e.__c.__P == a && (e.__c.__P = r), e.__c.__g |= 4, e.__c = e.ref = null), e.__k = e.__k && e.__k.map(function(o) {
      return Er(o, r, a);
    });
  }
  return e;
}
function jr(e, r, a) {
  return e && a && (e.__v = null, e.__k = e.__k && e.__k.map(function(n) {
    return jr(n, r, a);
  }), e.__c && e.__c.__P == r && (e.__e && a.appendChild(e.__e), e.__c.__g |= 4, e.__c.__P = a)), e;
}
function un() {
  function e() {
    this.__u = 0, this.i = null, this.__b = null;
  }
  return (function() {
    var r = L.__e;
    L.__e = function(n, o, s, i) {
      if (n && n.then) {
        for (var l, c = o; c = c.__; ) if ((l = c.__c) && l.__c) return s && !s.__c && (o.__c.__H = void 0), l.__c(n, o);
      }
      r(n, o, s, i);
    };
    var a = L.unmount;
    L.unmount = function(n) {
      var o = n.__c;
      o && o.__R && o.__R(), a && a(n);
    };
  })(), (e.prototype = new Z()).__c = function(r, a) {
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
          n.__v.__k[0] = jr(d, d.__c.__P, d.__c.__O);
        }
        var m;
        for (n.setState({ __a: n.__b = null }); m = n.i.pop(); ) m.__P = l, m.forceUpdate();
      }
    };
    this.__u++ || 32 & a.__u || this.setState({ __a: this.__b = this.__v.__k[0] }), r.then(i, i);
  }, e.prototype.componentWillUnmount = function() {
    this.i = [], this.state.__a && (this.__v.__k[0] = this.state.__a);
  }, e.prototype.render = function(r, a) {
    if (this.__b) {
      if (this.__v.__k) {
        var n = document.createElement("div"), o = this.__v.__k[0].__c;
        this.__v.__k[0] = Er(this.__b, n, o.__O = o.__P);
      }
      this.__b = null;
    }
    return [te(H, null, a.__a ? null : r.children), a.__a && te(H, null, r.fallback)];
  }, e;
}
var hn = /* @__PURE__ */ un();
function pn(e) {
  var r, a, n, o = null;
  function s(i) {
    if (r || (r = e()).then(function(l) {
      l && (o = l.default || l), n = !0;
    }, function(l) {
      a = l, n = !0;
    }), a) throw a;
    if (!n) throw r;
    return o ? te(o, i) : null;
  }
  return s.displayName = "Lazy", s;
}
function fn(e) {
  return te.bind(null, e);
}
function ke(e) {
  return !!e && e.$$typeof === Pr;
}
function bn(e) {
  return ke(e) && e.type == H;
}
function gn(e) {
  return !!e && typeof e.displayName == "string" && e.displayName.indexOf("Memo(") == 0;
}
function xn(e) {
  return ke(e) ? Pa.apply(null, arguments) : e;
}
function Or(e) {
  return !!e.__k && ($t(null, e), !0);
}
function vn(e) {
  return e && (e.__v && e.__v.__e || e.nodeType == 1 && e) || null;
}
var _n = function(e, r) {
  var a, n = L.debounceRendering;
  L.debounceRendering = function(s) {
    a = s;
  };
  try {
    var o = e(r);
    return a && a(), o;
  } finally {
    L.debounceRendering = n;
  }
};
function yn(e, r) {
  return e(r);
}
var X = { useState: z, useId: $r, useReducer: Mt, useEffect: G, useLayoutEffect: Le, useInsertionEffect: Vr, useTransition: Dr, useDeferredValue: Tr, useSyncExternalStore: Rr, useEffectEvent: tn, startTransition: Fr, useRef: ce, useImperativeHandle: Sr, useMemo: J, useCallback: _e, useContext: ae, use: Hr, useDebugValue: Ar, version: "19.0.0", Children: Xa, render: zr, hydrate: ln, unmountComponentAtNode: Or, createPortal: Lr, createElement: te, createContext: at, createFactory: fn, cloneElement: xn, createRef: Ra, Fragment: H, isValidElement: ke, isElement: ke, isFragment: bn, isMemo: gn, findDOMNode: vn, Component: Z, PureComponent: Ja, memo: rn, forwardRef: K, flushSync: _n, unstable_batchedUpdates: yn, StrictMode: H, Suspense: hn, lazy: pn, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: dn };
function wn(e) {
  return {
    // eslint-disable-next-line
    render: function(r) {
      zr(r, e);
    },
    // eslint-disable-next-line
    unmount: function() {
      Or(e);
    }
  };
}
const Ur = at(null);
function kn() {
  return ae(Ur) ?? void 0;
}
const Nn = ({ container: e, children: r }) => /* @__PURE__ */ t(Ur.Provider, { value: e, children: r });
class Cn extends Z {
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
function Sn(e) {
  const r = new CSSStyleSheet();
  try {
    r.replaceSync(e);
  } catch (a) {
    console.warn("[HassBridge] Failed to construct CSSStyleSheet synchronously:", a);
  }
  return r;
}
function An(e, r, a) {
  if ("adoptedStyleSheets" in e && Array.isArray(e.adoptedStyleSheets))
    e.adoptedStyleSheets = [...e.adoptedStyleSheets, r];
  else {
    const n = document.createElement("style");
    n.textContent = a, e.appendChild(n);
  }
}
function Ir(e) {
  const { component: r, styles: a, onHassChange: n, cardSize: o = 4, getStubConfig: s } = e, i = Sn(a);
  class l extends HTMLElement {
    constructor() {
      super(), this._shadowRoot = this.attachShadow({ mode: "open" }), An(this._shadowRoot, i, a), this._appContainer = document.createElement("div"), this._appContainer.className = "ha-react-app-root w-full min-h-full dark", this._portalContainer = document.createElement("div"), this._portalContainer.className = "ha-react-portal-root dark", this._shadowRoot.appendChild(this._appContainer), this._shadowRoot.appendChild(this._portalContainer);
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
      this._root || (this._root = wn(this._appContainer)), this._syncTheme(), this._render();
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
        /* @__PURE__ */ t(Cn, { name: m, children: /* @__PURE__ */ t(Nn, { container: this._portalContainer, children: /* @__PURE__ */ t(r, { ...d }) }) })
      );
    }
  }
  return l;
}
const nr = (e) => {
  let r;
  const a = /* @__PURE__ */ new Set(), n = (d, m) => {
    const h = typeof d == "function" ? d(r) : d;
    if (!Object.is(h, r)) {
      const p = r;
      r = m ?? (typeof h != "object" || h === null) ? h : Object.assign({}, r, h), a.forEach((u) => u(r, p));
    }
  }, o = () => r, l = { setState: n, getState: o, getInitialState: () => c, subscribe: (d) => (a.add(d), () => a.delete(d)) }, c = r = e(n, o, l);
  return l;
}, $n = ((e) => e ? nr(e) : nr), Mn = (e) => e;
function Fn(e, r = Mn) {
  const a = X.useSyncExternalStore(
    e.subscribe,
    X.useCallback(() => r(e.getState()), [e, r]),
    () => r(e.getInitialState())
  );
  return X.useDebugValue(a), a;
}
const or = (e) => {
  const r = $n(e), a = (n) => Fn(r, n);
  return Object.assign(a, r), a;
}, Tn = ((e) => e ? or(e) : or);
function I(e) {
  if (e == null || e === "" || e === "unknown" || e === "nan")
    return;
  const r = typeof e == "number" ? e : parseFloat(String(e));
  return isNaN(r) ? void 0 : r;
}
function U(e) {
  if (e == null || e === "" || e === "unknown" || e === "None" || e === "—")
    return;
  const r = String(e).trim();
  return r.length > 0 ? r : void 0;
}
function Dn(e) {
  const r = e || {}, a = U(r.commit) || U(r.git_commit), n = {
    identitySource: U(r.identity_source),
    hwSku: U(r.hw_sku),
    mfgBatch: U(r.mfg_batch),
    identityCrc: U(r.identity_crc),
    calVrefMv: I(r.cal_vref) ?? I(r.cal_vref_mv),
    adcDivider: I(r.adc_divider),
    boardRev: U(r.board_rev) || U(r.hw_rev),
    flashSizeMb: I(r.flash_size_mb),
    commitHash: a ? a.slice(0, 7) : void 0
  }, o = {
    runningSlot: U(r.running_slot) || U(r.active_slot) || U(r.slot),
    targetSlot: U(r.target_slot),
    otaState: U(r.ota_state),
    flashStatus: r.flash_status,
    rollbackReason: U(r.reason) || U(r.rollback_reason),
    revertedSlot: U(r.reverted_slot),
    attemptedVersion: U(r.attempted_version)
  }, s = I(r.cold_voltage), i = I(r.v_cold_mv), l = s !== void 0 ? s : i !== void 0 ? i / 1e3 : void 0, c = U(r.hvac_lib_version) || U(r.driver_lib), d = U(r.hvac_driver) || U(r.driver_name), m = {
    supplyVoltage: I(r.supply_voltage),
    coldVoltage: l,
    voltageDipMv: I(r.voltage_dip_mv),
    powerFault: typeof r.power_fault == "boolean" ? r.power_fault : void 0,
    brownouts: I(r.brownouts),
    internalTempC: I(r.internal_temp_c),
    freeHeapKb: I(r.free_heap_kb),
    minHeapKb: I(r.min_heap_kb),
    cableDisconnected: typeof r.cable_disconnected == "boolean" ? r.cable_disconnected : void 0,
    polarityReversed: typeof r.polarity_reversed == "boolean" ? r.polarity_reversed : void 0,
    framingErrors: I(r.framing_errors),
    parityErrors: I(r.parity_errors),
    profileMismatch: typeof r.profile_mismatch == "boolean" ? r.profile_mismatch : void 0,
    safeRecovery: typeof r.safe_recovery == "boolean" ? r.safe_recovery : void 0,
    unstableBoots: I(r.unstable_boots),
    hvacLibVersion: c,
    hvacDriver: d,
    outdoorTempC: I(r.outdoor_temp_c),
    compressorHz: I(r.compressor_frequency),
    wifiRssi: I(r.wifi_rssi) ?? I(r.initial_rssi),
    uptimeSeconds: I(r.uptime_s)
  };
  return {
    static: n,
    ota: o,
    live: m,
    raw: r
  };
}
async function q(e, r) {
  if (!e?.connection) return null;
  try {
    return await e.connection.sendMessagePromise(r);
  } catch (a) {
    return a?.code === "unknown_command" ? console.debug(`WebSocket RPC endpoint [${r.type}] not registered on backend.`) : console.error(`WebSocket RPC failed [${r.type}]:`, a), null;
  }
}
function Me(e) {
  return {
    ...e,
    telemetry: Dn(e.advanced_telemetry)
  };
}
const xe = /* @__PURE__ */ new Map(), Vn = (e, r) => ({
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
              case "snapshot":
              case "fleet_updated": {
                const i = s.data, c = (i?.managed_nodes || s.managed_nodes || []).map(Me), d = i?.unmanaged_candidates || s.unmanaged_candidates || [], m = i?.summary || null;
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
                const { node_id: i, entry_id: l, in_progress: c, progress: d, status: m, state: h, flash_status: p } = s.data, u = c === !1 || h === "completed" || h === "failed", f = h === "completed" || !!m && m.includes("[Sealed]");
                e((g) => ({
                  fleetNodes: g.fleetNodes.map((x) => x.node_id === i || l && x.entry_id === l || x.clean_mac && i && i.includes(x.clean_mac) ? {
                    ...x,
                    ota_in_progress: !u && !!c,
                    ota_state: h || x.ota_state,
                    ota_progress: d,
                    status_message: m,
                    flash_status: p || (f ? "verified" : x.flash_status)
                  } : x)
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
                const i = Me(s.data.node);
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
                    (d) => d.node_id === i || d.entry_id === i ? Me({ ...d, advanced_telemetry: l }) : d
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
    const { hass: n } = r();
    if (!n) return;
    a || e({ isLoading: !0 });
    const o = await q(n, {
      type: "linkerlabs/fleet/get_devices"
    });
    if (o) {
      const i = (o.managed_nodes || []).map(Me), l = o.unmanaged_candidates || [], c = o.summary || null;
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
    const { hass: a, fetchFleet: n } = r();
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
    const { hass: n, fetchFleet: o } = r();
    if (!n) return;
    const s = {
      type: "linkerlabs/fleet/probe_node"
    };
    a && (s.entry_id = a), await q(n, s), await o(!0);
  },
  restartNode: async (a) => {
    const { hass: n } = r();
    return n ? (await q(n, {
      type: "linkerlabs/fleet/restart_node",
      entry_id: a
    }))?.success ?? !1 : !1;
  },
  adoptCandidate: async (a) => {
    const { hass: n, unmanagedCandidates: o, fetchFleet: s } = r(), i = o.find(
      (c) => c.entry_id === a || c.mac === a
    );
    if (!i || !n) return !1;
    const l = await q(n, {
      type: "linkerlabs/fleet/adopt_node",
      candidate_id: i.entry_id,
      entry_id: i.entry_id,
      mac: i.mac,
      host: i.host
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  requestDiagnostics: async (a, n) => {
    const { minIntervalMs: o = 0, timeout: s = 4, subpath: i = "live" } = n || {}, l = r(), c = l.fleetNodes.find(
      (f) => f.entry_id === a || f.node_id === a
    ), d = c?.node_id || a, m = c?.entry_id || a, h = l.telemetryTimestamps[m] || l.telemetryTimestamps[d] || 0;
    if (o > 0 && Date.now() - h < o && c?.advanced_telemetry && Object.keys(c.advanced_telemetry).length > 0)
      return c.advanced_telemetry;
    const p = xe.get(m) || xe.get(d);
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
        const { hass: f } = r(), g = new Promise((w, b) => {
          setTimeout(() => b(new Error("Telemetry request timeout")), (s + 2) * 1e3);
        }), x = q(f, {
          type: "linkerlabs/node/request_diagnostics",
          entry_id: m,
          timeout: s,
          subpath: i
        }), y = await Promise.race([x, g]);
        if (y?.diagnostics) {
          const w = Date.now();
          return e((b) => ({
            telemetryTimestamps: {
              ...b.telemetryTimestamps,
              [m]: w,
              [d]: w
            },
            fleetNodes: b.fleetNodes.map(
              (N) => N.entry_id === m || N.node_id === d ? Me({ ...N, advanced_telemetry: { ...N.advanced_telemetry || {}, ...y.diagnostics } }) : N
            )
          })), y.diagnostics;
        }
        return null;
      } catch {
        return null;
      } finally {
        xe.delete(m), xe.delete(d), e((f) => ({
          isFetchingTelemetry: {
            ...f.isFetchingTelemetry,
            [m]: !1,
            [d]: !1
          }
        }));
      }
    })();
    return xe.set(m, u), xe.set(d, u), u;
  },
  setVerboseDebug: async (a, n) => {
    const { hass: o, fleetNodes: s } = r(), i = s.find(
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
      const d = await q(o, {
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
    const { hass: n } = r();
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
    const { hass: o } = r();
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
}), Ln = (e, r) => ({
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
    const { hass: n, selectedBrands: o, selectedVersions: s, fetchFleet: i } = r();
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
    const l = await q(n, {
      type: "linkerlabs/fleet/rollback_node",
      entry_id: i.entry_id,
      node_id: i.node_id
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  dismissRollbackAlert: async (a) => {
    const { hass: n, fleetNodes: o, fetchFleet: s } = r(), i = o.find(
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
    const { hass: n, fleetNodes: o, fetchFleet: s } = r(), i = o.find(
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
    const { hass: s, fleetNodes: i, fetchFleet: l } = r();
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
      await q(s, {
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
    const { hass: o, changelogCache: s } = r(), i = a || "latest", l = n ? `${n}/${i}` : i;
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
}), Pn = (e, r) => ({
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
  sendTerminalData: async (a, n) => (await q(r().hass, {
    type: "linkerlabs/terminal/send",
    entry_id: a,
    data: n
  }))?.success ?? !1
}), Rn = (e, r) => ({
  expandedNodes: /* @__PURE__ */ new Set(),
  searchQuery: "",
  filterStatus: "all",
  activeModal: { type: null, node: null },
  mockAllUpdatesAvailable: !1,
  setSearchQuery: (a) => e({ searchQuery: a }),
  setFilterStatus: (a) => e({ filterStatus: a }),
  toggleMockAllUpdates: () => e((a) => ({ mockAllUpdatesAvailable: !a.mockAllUpdatesAvailable })),
  toggleAccordion: (a) => {
    const { expandedNodes: n, fleetNodes: o, probeNode: s } = r(), i = new Set(n);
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
}), k = Tn((e, r, a) => ({
  hass: null,
  setHass: (n) => {
    e({ hass: n });
  },
  ...Vn(e, r),
  ...Ln(e, r),
  ...Pn(e, r),
  ...Rn(e, r)
}));
function qr(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown") return null;
  const r = typeof e == "number" ? e : parseInt(String(e), 10);
  if (isNaN(r)) return null;
  const a = Math.floor(r / 3600), n = Math.floor(r % 3600 / 60);
  return a > 24 ? `${Math.floor(a / 24)}d ${a % 24}h` : `${a}h ${n}m`;
}
function Tt(e, r) {
  if (!e || !r) return !1;
  const a = e.replace(/^v/, "").split("(")[0].trim(), n = r.replace(/^v/, "").split("(")[0].trim();
  return !a || !n || a === "unknown" || n === "unknown" || a.startsWith("202") ? !1 : a !== n;
}
function xt(e) {
  return {
    mitsubishi: "Mitsubishi Electric (CN105)",
    daikin: "Daikin (S21)",
    midea: "Midea / Carrier / Pioneer",
    panasonic: "Panasonic (CZ-TACG1)",
    hisense: "Hisense (UART)"
  }[e.toLowerCase()] || e.replace(/_/g, " ").replace(/\b\w/g, (a) => a.toUpperCase());
}
function Wr(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { bars: 0, label: "", raw: null, color: "text-ha-muted" };
  const r = String(e), a = typeof e == "number" ? e : parseInt(r, 10);
  return isNaN(a) ? { bars: 0, label: "", raw: null, color: "text-ha-muted" } : a >= -60 ? { bars: 4, label: `${a} dBm (Excellent)`, raw: `${a} dBm`, color: "text-emerald-400" } : a >= -70 ? { bars: 3, label: `${a} dBm (Good)`, raw: `${a} dBm`, color: "text-emerald-400" } : a >= -80 ? { bars: 2, label: `${a} dBm (Fair)`, raw: `${a} dBm`, color: "text-amber-400" } : { bars: 1, label: `${a} dBm (Weak)`, raw: `${a} dBm`, color: "text-rose-400" };
}
function zn(e, r) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { status: "normal", label: "", volts: null, badgeClass: "text-ha-muted" };
  const a = typeof e == "number" ? e : parseFloat(String(e));
  return isNaN(a) ? { status: "normal", label: "", volts: null, badgeClass: "text-ha-muted" } : r ? { status: "critical", label: "Fault", volts: a, badgeClass: "text-rose-400 font-bold" } : a >= 3.15 && a <= 3.45 ? { status: "normal", label: "OK", volts: a, badgeClass: "text-emerald-400 font-semibold" } : a >= 3 && a <= 3.6 ? { status: "warning", label: "Fault", volts: a, badgeClass: "text-rose-400 font-bold" } : a < 1 ? { status: "warning", label: "Bench", volts: a, badgeClass: "text-amber-400" } : { status: "critical", label: "Fault", volts: a, badgeClass: "text-rose-400 font-bold" };
}
function Kr(e, r, a = {}) {
  const { withRelative: n = !1, withDatePrefix: o = !1, fallback: s = null } = a;
  if (!e) return s;
  try {
    const i = new Date(e);
    if (isNaN(i.getTime())) return s || e;
    const l = r?.locale, c = l?.time_zone || r?.config?.time_zone || void 0, d = l?.language || void 0, m = l?.time_format;
    let h, p;
    m === "12" ? h = !0 : m === "24" && (h = !1, p = "h23");
    const u = {
      timeZone: c,
      hour: m === "12" ? "numeric" : "2-digit",
      minute: "2-digit",
      second: "2-digit"
    };
    h !== void 0 && (u.hour12 = h), p !== void 0 && (u.hourCycle = p);
    const g = new Intl.DateTimeFormat(d, u).format(i), x = Date.now() - i.getTime(), y = Math.max(0, Math.floor(x / 1e3));
    let w = "";
    y < 60 ? w = "just now" : y < 3600 ? w = `${Math.floor(y / 60)}m ago` : y < 86400 ? w = `${Math.floor(y / 3600)}h ago` : w = `${Math.floor(y / 86400)}d ago`;
    let b = "";
    if (o) {
      const $ = new Intl.DateTimeFormat(d, {
        timeZone: c,
        year: "numeric",
        month: "numeric",
        day: "numeric"
      }), V = $.format(i), S = $.format(/* @__PURE__ */ new Date());
      if (V === S)
        b = "Today at ";
      else {
        const _ = new Date(Date.now() - 864e5), B = $.format(_);
        V === B ? b = "Yesterday at " : b = `${new Intl.DateTimeFormat(d, {
          timeZone: c,
          month: "short",
          day: "numeric"
        }).format(i)}, `;
      }
    }
    const N = `${b}${g}`;
    return n ? `${N} (${w})` : N;
  } catch {
    return s || e;
  }
}
function Gr(e, r) {
  const n = k((o) => o.hass);
  return J(() => {
    const o = e.is_online !== !1, s = e.advanced_telemetry || {}, i = s.supply_voltage != null ? Number(s.supply_voltage) : null, l = i == null, c = o && s.power_fault === !0, d = zn(i, c), m = i != null ? `${i.toFixed(2)} V` : null, h = typeof s.cable_disconnected == "boolean" || typeof s.polarity_reversed == "boolean", p = o && s.cable_disconnected === !0, u = o && s.polarity_reversed === !0, f = o && (s.safe_recovery === !0 || s.bus_status === "safe_recovery"), g = s.hvac_lib_version || s.driver_lib, x = s.hvac_driver || s.driver_name, y = x ? `${x}${g ? ` (v${g})` : ""}` : g ? `v${g}` : null, w = o && h && !p && !u && !f, b = s.reset_reason || null, N = s.boot_count != null ? String(s.boot_count) : null, $ = s.running_slot || e.active_slot || null, V = s.internal_temp_c != null ? `${Number(s.internal_temp_c).toFixed(1)} °C` : null, S = s.free_heap_kb != null ? Math.round(Number(s.free_heap_kb)) : null, _ = s.min_heap_kb != null ? Math.round(Number(s.min_heap_kb)) : null, B = s.outdoor_temp_c != null ? `${Number(s.outdoor_temp_c).toFixed(1)}°C` : null, A = s.compressor_frequency != null ? `${Math.round(Number(s.compressor_frequency))} Hz` : null, D = s.wifi_rssi == null && s.initial_rssi == null, C = s.wifi_rssi ?? s.initial_rssi ?? null, M = Wr(C), Y = s.uptime_s != null ? s.uptime_s : null, v = qr(Y), F = [];
    return c && F.push("24VAC / 3V3 Rail Power Fault Detected"), p && F.push("HVAC Comm Cable Disconnected or Silent"), u && F.push("HVAC UART Bus Polarity Reversed"), f && F.push(`Safe Recovery: HVAC Bus Isolated (${s.unstable_boots || 3} Crashes)`), {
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
        safeRecovery: f,
        port: y,
        isHealthy: w
      },
      silicon: {
        resetReason: b,
        bootCount: N,
        activeSlot: $,
        dieTemp: V,
        freeHeapKb: S,
        minHeapKb: _
      },
      hvac: {
        outdoorTemp: B,
        compressorHz: A
      },
      network: {
        wifiSignal: M,
        uptime: v,
        host: e.host,
        port: e.ota_port,
        isWifiFallback: D
      },
      hasAlert: F.length > 0,
      alertMessages: F
    };
  }, [e, n]);
}
function Dt(e, r) {
  const a = k((d) => d.mockAllUpdatesAvailable), n = typeof e == "object" && e !== null ? e.installed_version : e, o = typeof e == "object" && e !== null ? e.latest_version : r, s = Tt(n, o), i = !!a;
  return {
    hasUpdate: i || s,
    isRealUpdate: s,
    isMocked: i,
    targetVersion: s ? o || "" : i ? "v0.2.0-preview" : o || ""
  };
}
function sr(e, r, a) {
  if (a) return !0;
  const n = typeof e == "object" && e !== null ? e.installed_version : e, o = typeof e == "object" && e !== null ? e.latest_version : r;
  return Tt(n, o);
}
function Yr(e) {
  var r, a, n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var o = e.length;
    for (r = 0; r < o; r++) e[r] && (a = Yr(e[r])) && (n && (n += " "), n += a);
  } else for (a in e) e[a] && (n && (n += " "), n += a);
  return n;
}
function Xr() {
  for (var e, r, a = 0, n = "", o = arguments.length; a < o; a++) (e = arguments[a]) && (r = Yr(e)) && (n && (n += " "), n += r);
  return n;
}
const ir = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, lr = Xr, Zr = (e, r) => (a) => {
  var n;
  if (r?.variants == null) return lr(e, a?.class, a?.className);
  const { variants: o, defaultVariants: s } = r, i = Object.keys(o).map((d) => {
    const m = a?.[d], h = s?.[d];
    if (m === null) return null;
    const p = ir(m) || ir(h);
    return o[d][p];
  }), l = a && Object.entries(a).reduce((d, m) => {
    let [h, p] = m;
    return p === void 0 || (d[h] = p), d;
  }, {}), c = r == null || (n = r.compoundVariants) === null || n === void 0 ? void 0 : n.reduce((d, m) => {
    let { class: h, className: p, ...u } = m;
    return Object.entries(u).every((f) => {
      let [g, x] = f;
      return Array.isArray(x) ? x.includes({
        ...s,
        ...l
      }[g]) : {
        ...s,
        ...l
      }[g] === x;
    }) ? [
      ...d,
      h,
      p
    ] : d;
  }, []);
  return lr(e, i, c, a?.class, a?.className);
};
function T(...e) {
  return Xr(e);
}
const Bn = Zr(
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
function Q({ className: e, variant: r, ...a }) {
  return /* @__PURE__ */ t("div", { className: T(Bn({ variant: r }), e), ...a });
}
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Hn = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Qr = (...e) => e.filter((r, a, n) => !!r && r.trim() !== "" && n.indexOf(r) === a).join(" ").trim();
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var En = {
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
const jn = K(
  ({
    color: e = "currentColor",
    size: r = 24,
    strokeWidth: a = 2,
    absoluteStrokeWidth: n,
    className: o = "",
    children: s,
    iconNode: i,
    ...l
  }, c) => te(
    "svg",
    {
      ref: c,
      ...En,
      width: r,
      height: r,
      stroke: e,
      strokeWidth: n ? Number(a) * 24 / Number(r) : a,
      className: Qr("lucide", o),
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
const P = (e, r) => {
  const a = K(
    ({ className: n, ...o }, s) => te(jn, {
      ref: s,
      iconNode: r,
      className: Qr(`lucide-${Hn(e)}`, n),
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
const On = [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
], be = P("Activity", On);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Un = [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
], In = P("ArrowDown", Un);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qn = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m4.9 4.9 14.2 14.2", key: "1m5liu" }]
], Wn = P("Ban", qn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Kn = [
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
], Gn = P("Bug", Kn);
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
], Xn = P("Cable", Yn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zn = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], Se = P("Check", Zn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qn = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], Vt = P("ChevronDown", Qn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jn = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]], eo = P("ChevronUp", Jn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const to = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
], Lt = P("CircleAlert", to);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ro = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m16 12-4-4-4 4", key: "177agl" }],
  ["path", { d: "M12 16V8", key: "1sbj14" }]
], ao = P("CircleArrowUp", ro);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const no = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], re = P("CircleCheck", no);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const oo = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]], cr = P("Circle", oo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const so = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
], io = P("Clock", so);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const lo = [
  ["path", { d: "M12 13v8", key: "1l5pq0" }],
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }]
], Jr = P("CloudUpload", lo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const co = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], ea = P("Copy", co);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mo = [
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
], Ae = P("Cpu", mo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const uo = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
], $e = P("FileText", uo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ho = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M12 12v6", key: "3ahymv" }],
  ["path", { d: "m15 15-3-3-3 3", key: "15xj92" }]
], vt = P("FileUp", ho);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const po = [
  ["line", { x1: "6", x2: "6", y1: "3", y2: "15", key: "17qcm7" }],
  ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["path", { d: "M18 9a9 9 0 0 1-9 9", key: "n2h4wq" }]
], fo = P("GitBranch", po);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bo = [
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
], ta = P("HardDrive", bo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const go = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
], xo = P("History", go);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vo = [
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
], Ve = P("Layers", vo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _o = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]], ee = P("LoaderCircle", _o);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yo = [
  ["path", { d: "M12 16h.01", key: "1drbdi" }],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  [
    "path",
    {
      d: "M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z",
      key: "1fd625"
    }
  ]
], ye = P("OctagonAlert", yo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wo = [
  ["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", key: "1vaf9d" }],
  ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", key: "u1ii0m" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", key: "1j5fej" }],
  ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", key: "10b0cb" }]
], ko = P("Radio", wo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const No = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], ra = P("RefreshCw", No);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Co = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], aa = P("RotateCcw", Co);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const So = [
  ["path", { d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8", key: "1p45f6" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }]
], Ao = P("RotateCw", So);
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
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
], Mo = P("Save", $o);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fo = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
], To = P("Search", Fo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Do = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
], Vo = P("Send", Do);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Lo = [
  [
    "path",
    {
      d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
      key: "1qme2f"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], na = P("Settings", Lo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Po = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  ["path", { d: "M12 16h.01", key: "1drbdi" }]
], oa = P("ShieldAlert", Po);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ro = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], Ne = P("ShieldCheck", Ro);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zo = [
  ["line", { x1: "4", x2: "4", y1: "21", y2: "14", key: "1p332r" }],
  ["line", { x1: "4", x2: "4", y1: "10", y2: "3", key: "gb41h5" }],
  ["line", { x1: "12", x2: "12", y1: "21", y2: "12", key: "hf2csr" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "3", key: "1kfi7u" }],
  ["line", { x1: "20", x2: "20", y1: "21", y2: "16", key: "1lhrwl" }],
  ["line", { x1: "20", x2: "20", y1: "12", y2: "3", key: "16vvfq" }],
  ["line", { x1: "2", x2: "6", y1: "14", y2: "14", key: "1uebub" }],
  ["line", { x1: "10", x2: "14", y1: "8", y2: "8", key: "1yglbp" }],
  ["line", { x1: "18", x2: "22", y1: "16", y2: "16", key: "1jxqpz" }]
], Bo = P("SlidersVertical", zo);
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
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
], Pt = P("Sparkles", Ho);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Eo = [
  ["polyline", { points: "4 17 10 11 4 5", key: "akl6gq" }],
  ["line", { x1: "12", x2: "20", y1: "19", y2: "19", key: "q2wloq" }]
], _t = P("Terminal", Eo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jo = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
], Oo = P("Trash2", jo);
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
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
], Pe = P("TriangleAlert", Uo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Io = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 5.17-2.69", key: "1dl1wf" }],
  ["path", { d: "M19 12.859a10 10 0 0 0-2.007-1.523", key: "4k23kn" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 4.177-2.643", key: "1grhjp" }],
  ["path", { d: "M22 8.82a15 15 0 0 0-11.288-3.764", key: "z3jwby" }],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
], qo = P("WifiOff", Io);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Wo = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
], Ko = P("Wifi", Wo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Go = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], Re = P("X", Go);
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
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
], Rt = P("Zap", Yo), ze = K(
  ({ className: e, variant: r = "default", padding: a = "default", ...n }, o) => {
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
        ref: o,
        className: T(
          "rounded-xl border transition-all font-sans",
          s[r],
          i[a],
          e
        ),
        ...n
      }
    );
  }
);
ze.displayName = "OpenCard";
const Xo = ({
  icon: e,
  title: r,
  subtitle: a,
  actions: n,
  className: o,
  onClick: s
}) => /* @__PURE__ */ t(
  "div",
  {
    onClick: s,
    className: T(
      "flex items-center justify-between gap-3 select-none",
      s && "cursor-pointer hover:opacity-90 transition-opacity",
      o
    ),
    children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-3 min-w-0 flex-1", children: [
        e && /* @__PURE__ */ t("div", { className: "shrink-0", children: e }),
        /* @__PURE__ */ t("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ t("div", { className: "text-sm sm:text-base font-semibold text-ha-text tracking-tight truncate", children: r }),
          a && /* @__PURE__ */ t("div", { className: "text-[11px] sm:text-xs text-ha-muted mt-0.5 truncate", children: a })
        ] })
      ] }),
      n && /* @__PURE__ */ t("div", { className: "flex items-center gap-2 shrink-0", children: n })
    ]
  }
), yt = ({
  icon: e,
  title: r,
  badge: a,
  actions: n,
  className: o
}) => /* @__PURE__ */ t(
  "div",
  {
    className: T(
      "flex items-center justify-between gap-2 mb-2.5 select-none",
      o
    ),
    children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 text-xs font-bold text-ha-muted uppercase tracking-wider", children: [
        e,
        /* @__PURE__ */ t("span", { children: r }),
        a
      ] }),
      n && /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: n })
    ]
  }
);
function wt(e) {
  return e == null || e === "" || e === "unknown" || e === "None" || e === "—" || e === "N/A" || typeof e == "number" && isNaN(e);
}
const W = ({
  value: e,
  format: r,
  unit: a,
  placeholder: n = "—",
  isMismatch: o = !1,
  mismatchReason: s,
  className: i,
  placeholderClassName: l,
  title: c
}) => {
  if (wt(e))
    return /* @__PURE__ */ t(
      "span",
      {
        className: T("text-ha-muted/60 font-mono select-none tracking-widest", l, i),
        title: c || "No telemetry received from node",
        children: n
      }
    );
  const d = r ? r(e) : e;
  return wt(d) ? /* @__PURE__ */ t(
    "span",
    {
      className: T("text-ha-muted/60 font-mono select-none tracking-widest", l, i),
      title: c || "No telemetry received from node",
      children: n
    }
  ) : /* @__PURE__ */ t(
    "span",
    {
      className: T(
        "inline-flex items-center gap-1",
        o && "text-amber-400 font-semibold",
        i
      ),
      title: o ? s || "Telemetry mismatch detected" : c,
      children: [
        /* @__PURE__ */ t("span", { children: [
          d,
          a ? ` ${a}` : ""
        ] }),
        o && /* @__PURE__ */ t(
          "span",
          {
            className: "inline-block w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse shrink-0",
            title: s || "Mismatch detected"
          }
        )
      ]
    }
  );
}, de = ({
  icon: e,
  label: r,
  value: a,
  format: n,
  unit: o,
  badge: s,
  subValue: i,
  className: l,
  variant: c = "default"
}) => /* @__PURE__ */ t(
  "div",
  {
    className: T(
      "rounded-xl border p-3 flex flex-col justify-between text-sm transition-colors shadow-xs",
      c === "default" ? "bg-ha-card border-white/[0.06] hover:border-white/[0.12]" : "bg-ha-card-subtle/50 border-white/[0.04] hover:border-white/[0.08]",
      l
    ),
    children: [
      /* @__PURE__ */ t("div", { className: "text-ha-muted text-xs font-medium flex items-center justify-between gap-1 mb-1", children: [
        /* @__PURE__ */ t("span", { className: "flex items-center gap-1.5 truncate", children: [
          e,
          /* @__PURE__ */ t("span", { className: "truncate", children: r })
        ] }),
        s
      ] }),
      /* @__PURE__ */ t("div", { className: "text-ha-text font-semibold text-sm truncate", children: ke(a) && !o && !n ? a : /* @__PURE__ */ t(W, { value: a, format: n, unit: o }) }),
      i && /* @__PURE__ */ t("div", { className: "text-[11px] text-ha-muted font-mono truncate mt-0.5", children: i })
    ]
  }
), Be = ({
  variant: e = "warning",
  icon: r,
  title: a,
  description: n,
  actions: o,
  className: s
}) => /* @__PURE__ */ t(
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
      /* @__PURE__ */ t("div", { className: "flex items-start gap-3 min-w-0", children: [
        r && /* @__PURE__ */ t("div", { className: "shrink-0 mt-0.5 sm:mt-0", children: r }),
        /* @__PURE__ */ t("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ t("div", { className: "text-sm font-semibold", children: a }),
          n && /* @__PURE__ */ t("div", { className: "text-xs opacity-90 mt-0.5", children: n })
        ] })
      ] }),
      o && /* @__PURE__ */ t("div", { className: "shrink-0 flex items-center gap-2 self-start sm:self-center", children: o })
    ]
  }
), sa = ({
  source: e = "telemetry",
  tooltip: r,
  className: a
}) => e === "telemetry" || e === "config" ? null : e === "entity" ? /* @__PURE__ */ t(
  "span",
  {
    className: T(
      "inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-sans font-medium uppercase tracking-wider bg-amber-500/10 text-amber-300 border border-amber-500/25 shrink-0 select-none cursor-help",
      a
    ),
    title: r || "Fallback: Sourced from Home Assistant periodic entity (not live RPC telemetry)",
    children: "HA Entity"
  }
) : e === "cached" ? /* @__PURE__ */ t(
  "span",
  {
    className: T(
      "inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-sans font-medium uppercase tracking-wider bg-ha-card-subtle text-ha-muted border border-ha-border shrink-0 select-none cursor-help",
      a
    ),
    title: r || "Cached: Sourced from previous telemetry snapshot",
    children: "Cached"
  }
) : null, Zo = ({
  label: e,
  value: r,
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
  return /* @__PURE__ */ t(
    "div",
    {
      className: T(
        "flex items-center justify-between gap-2 text-[11px] leading-relaxed py-0.5 px-1 rounded hover:bg-white/[0.02] transition-colors",
        h
      ),
      title: m,
      children: [
        /* @__PURE__ */ t("span", { className: "text-ha-muted shrink-0 select-none", children: e }),
        /* @__PURE__ */ t("div", { className: "flex items-center justify-end gap-1.5 max-w-[70%]", children: [
          /* @__PURE__ */ t(
            "div",
            {
              className: T(
                "font-mono text-right truncate",
                p[l]
              ),
              children: ke(r) && !n && !a ? r : /* @__PURE__ */ t(
                W,
                {
                  value: r,
                  format: a,
                  unit: n,
                  placeholder: i,
                  isMismatch: o,
                  mismatchReason: s
                }
              )
            }
          ),
          /* @__PURE__ */ t(sa, { source: c, tooltip: d })
        ] })
      ]
    }
  );
}, ia = ({
  isOnline: e,
  lastSeen: r,
  lastSeenFormatted: a,
  showBanner: n = !0,
  bannerMessage: o = "Device is offline — Hardware actions, telemetry, and differential flashing are paused.",
  className: s,
  children: i,
  ...l
}) => {
  const c = k((m) => m.hass), d = J(() => !r && !a ? null : Kr(r, c, {
    withRelative: !0,
    withDatePrefix: !0,
    fallback: a
  }), [r, a, c]);
  return /* @__PURE__ */ t("div", { className: T("relative space-y-3", s), ...l, children: [
    !e && n && /* @__PURE__ */ t("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-lg bg-ha-card-subtle/90 border border-ha-border text-xs text-ha-muted select-none animate-in fade-in-50 duration-150", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ t(qo, { className: "h-4 w-4 text-amber-400 shrink-0" }),
        /* @__PURE__ */ t("span", { className: "font-sans leading-relaxed", children: o })
      ] }),
      d && /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 text-ha-muted shrink-0 font-mono text-[11px] bg-ha-card px-2.5 py-1 rounded-md border border-ha-border/70 self-start sm:self-auto", children: [
        /* @__PURE__ */ t(io, { className: "h-3 w-3 text-amber-400 shrink-0" }),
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
        className: T("transition-all duration-200", !e && "cursor-not-allowed"),
        children: i
      }
    )
  ] });
}, zt = at({}), Qo = ({ open: e, onOpenChange: r, children: a }) => /* @__PURE__ */ t(zt.Provider, { value: { open: e, onOpenChange: r }, children: a }), la = K(({ className: e, ...r }, a) => {
  const { onOpenChange: n } = ae(zt);
  return /* @__PURE__ */ t(
    "div",
    {
      ref: a,
      onClick: () => n?.(!1),
      className: T(
        "fixed inset-0 z-50 bg-black/80 backdrop-blur-xs transition-opacity animate-in fade-in duration-150",
        e
      ),
      ...r
    }
  );
});
la.displayName = "DialogOverlay";
const Jo = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
  full: "max-w-6xl"
}, ca = K(({ className: e, children: r, size: a = "md", overlayClassName: n, ...o }, s) => {
  const { open: i, onOpenChange: l } = ae(zt), c = kn();
  if (G(() => {
    if (!i) return;
    const m = (h) => {
      h.key === "Escape" && l?.(!1);
    };
    return window.addEventListener("keydown", m), () => window.removeEventListener("keydown", m);
  }, [i, l]), !i) return null;
  const d = /* @__PURE__ */ t(
    "div",
    {
      className: T(
        "fixed inset-0 z-50 overflow-y-auto overscroll-contain p-2 sm:p-4 md:p-6 flex min-h-full items-center justify-center",
        n
      ),
      children: [
        /* @__PURE__ */ t(la, {}),
        /* @__PURE__ */ t(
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
              Jo[a],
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
              r,
              /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => l?.(!1),
                  "aria-label": "Close dialog",
                  className: "absolute right-3 top-3 sm:right-4 sm:top-4 z-10 rounded-lg p-1.5 text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle transition-colors focus:outline-none focus:ring-1 focus:ring-ha-primary",
                  children: [
                    /* @__PURE__ */ t(Re, { className: "h-4 w-4" }),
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
  return c ? Lr(d, c) : d;
});
ca.displayName = "DialogContent";
const da = ({
  className: e,
  ...r
}) => /* @__PURE__ */ t(
  "div",
  {
    className: T(
      "flex-1 min-h-0 overflow-y-auto overscroll-contain pr-1 -mr-1",
      e
    ),
    ...r
  }
);
da.displayName = "DialogBody";
const ma = ({
  className: e,
  ...r
}) => /* @__PURE__ */ t(
  "div",
  {
    className: T(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      e
    ),
    ...r
  }
);
ma.displayName = "DialogHeader";
const ua = ({
  className: e,
  ...r
}) => /* @__PURE__ */ t(
  "div",
  {
    className: T(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      e
    ),
    ...r
  }
);
ua.displayName = "DialogFooter";
const ha = K(({ className: e, ...r }, a) => /* @__PURE__ */ t(
  "h2",
  {
    ref: a,
    className: T(
      "text-lg font-semibold leading-none tracking-tight text-foreground",
      e
    ),
    ...r
  }
));
ha.displayName = "DialogTitle";
const pa = K(({ className: e, ...r }, a) => /* @__PURE__ */ t(
  "p",
  {
    ref: a,
    className: T("text-sm text-muted-foreground", e),
    ...r
  }
));
pa.displayName = "DialogDescription";
const He = ({
  open: e,
  onOpenChange: r,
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
}) => /* @__PURE__ */ t(Qo, { open: e, onOpenChange: r, children: /* @__PURE__ */ t(ca, { size: a, className: T("overflow-hidden", h), children: [
  (n || s || o || c) && /* @__PURE__ */ t(ma, { className: "border-b border-ha-border pb-3 sm:pb-4 text-left", children: /* @__PURE__ */ t("div", { className: "flex flex-wrap items-start justify-between gap-3 pr-8", children: [
    /* @__PURE__ */ t("div", { className: "flex items-start gap-2.5 sm:gap-3 min-w-0", children: [
      s && /* @__PURE__ */ t(
        "div",
        {
          className: T(
            "h-9 w-9 sm:h-10 sm:w-10 rounded-xl shrink-0 flex items-center justify-center border border-ha-border bg-ha-card-subtle text-ha-primary",
            i
          ),
          children: s
        }
      ),
      /* @__PURE__ */ t("div", { className: "min-w-0 space-y-0.5", children: [
        n && /* @__PURE__ */ t(ha, { className: "text-sm sm:text-base font-semibold text-ha-text flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ t("span", { children: n }),
          l
        ] }),
        o && /* @__PURE__ */ t(pa, { className: "text-xs text-ha-muted leading-relaxed line-clamp-2 sm:line-clamp-none", children: o })
      ] })
    ] }),
    c && /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 shrink-0 self-center", children: c })
  ] }) }),
  m && /* @__PURE__ */ t(da, { className: T("py-1", p), children: m }),
  d && /* @__PURE__ */ t(ua, { className: "pt-2 sm:pt-3 border-t border-ha-border", children: d })
] }) }), Fe = ({
  icon: e,
  title: r,
  description: a,
  badge: n,
  children: o,
  disabled: s = !1,
  onClick: i,
  className: l,
  noBorder: c = !1
}) => /* @__PURE__ */ t(
  "div",
  {
    onClick: s ? void 0 : i,
    className: T(
      "py-3 sm:py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4",
      !c && "border-b border-ha-border/60",
      s && "opacity-50 pointer-events-none",
      i && !s && "cursor-pointer hover:bg-ha-card-subtle/40 -mx-2 px-2 rounded-lg transition-colors",
      l
    ),
    children: [
      /* @__PURE__ */ t("div", { className: "flex items-start gap-3 min-w-0 flex-1", children: [
        e && /* @__PURE__ */ t("div", { className: "h-8 w-8 rounded-lg shrink-0 flex items-center justify-center border border-ha-border bg-ha-card-subtle text-ha-primary mt-0.5", children: e }),
        /* @__PURE__ */ t("div", { className: "min-w-0 space-y-0.5", children: [
          /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-2", children: [
            /* @__PURE__ */ t("span", { className: "text-xs sm:text-sm font-semibold text-ha-text tracking-tight", children: r }),
            n
          ] }),
          a && /* @__PURE__ */ t("p", { className: "text-[11px] sm:text-xs text-ha-muted leading-relaxed", children: a })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "shrink-0 flex items-center justify-end self-end sm:self-center", children: o })
    ]
  }
), fa = ({ isAuthentic: e, className: r = "" }) => /* @__PURE__ */ t(
  "span",
  {
    className: `inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md text-[10px] sm:text-[11px] font-mono uppercase font-semibold tracking-wide border ${e ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" : "bg-rose-500/10 text-rose-400 border-rose-500/30"} ${r}`,
    title: e ? "Verified Authentic LinkerLabs Hardware" : "Unverified Hardware",
    children: [
      /* @__PURE__ */ t(Ne, { className: "h-3 sm:h-3.5 w-3 sm:w-3.5" }),
      /* @__PURE__ */ t("span", { className: "hidden sm:inline", children: e ? "Genuine Hardware" : "Unverified HW" }),
      /* @__PURE__ */ t("span", { className: "sm:hidden", children: e ? "Genuine" : "Unverified" })
    ]
  }
);
function ba(e, r = {}) {
  return r.explicitStatus ? r.explicitStatus : e ? r.hasError ? "error" : r.hasUpdate ? "update" : "online" : "offline";
}
const ga = ({
  isOnline: e,
  hasUpdate: r = !1,
  hasError: a = !1,
  status: n,
  className: o = ""
}) => {
  const s = ba(e, {
    hasError: a,
    hasUpdate: r,
    explicitStatus: n
  });
  return /* @__PURE__ */ t("div", { className: `relative flex items-center justify-center shrink-0 ${o}`, children: [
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
}, es = ({
  isOnline: e,
  hasUpdate: r = !1,
  hasError: a = !1,
  status: n,
  showLabel: o = !0,
  className: s = ""
}) => {
  const i = ba(e, {
    hasError: a,
    hasUpdate: r,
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
  return /* @__PURE__ */ t(
    "div",
    {
      className: `inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium border ${l.border} ${s}`,
      children: [
        /* @__PURE__ */ t(
          ga,
          {
            status: i,
            isOnline: e,
            hasUpdate: r,
            hasError: a
          }
        ),
        o && /* @__PURE__ */ t("span", { className: "font-sans text-[11px] font-medium", children: l.label })
      ]
    }
  );
}, ts = ({ brand: e, className: r = "" }) => /* @__PURE__ */ t(Q, { variant: "brand", className: r, children: /* @__PURE__ */ t(W, { value: e, format: (a) => String(a).toUpperCase() }) }), rs = ({ version: e, hasUpdate: r = !1, className: a = "" }) => {
  const n = !wt(e);
  return /* @__PURE__ */ t(
    Q,
    {
      variant: n && r ? "version" : "outline",
      className: T(
        n && r ? "border-amber-500/40 text-amber-300 font-semibold" : "border-ha-border text-ha-text",
        a
      ),
      children: /* @__PURE__ */ t(
        W,
        {
          value: e,
          format: (o) => {
            const s = String(o), l = (s.includes("/") ? s.split("/").pop() : s).replace(/^v/, "");
            return /* @__PURE__ */ t(H, { children: [
              r && /* @__PURE__ */ t(Pt, { className: "h-2.5 w-2.5 mr-1 text-amber-400 inline" }),
              "v",
              l,
              r && " (Update)"
            ] });
          }
        }
      )
    }
  );
}, as = ({ scope: e = "brand", className: r = "" }) => {
  const a = e === "brand";
  return /* @__PURE__ */ t(
    "span",
    {
      className: `inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium font-mono uppercase tracking-wide border ${a ? "bg-violet-500/10 text-violet-300 border-violet-500/30" : "bg-sky-500/10 text-sky-300 border-sky-500/30"} ${r}`,
      children: a ? "Brand Patch" : "Fleet Core"
    }
  );
}, ns = ({ stage: e = "pre", className: r = "" }) => {
  const a = (e || "pre").toLowerCase();
  return /* @__PURE__ */ t(
    "span",
    {
      className: `inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono uppercase font-semibold border bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30 ${r}`,
      children: a
    }
  );
}, os = ({ slot: e, className: r = "" }) => /* @__PURE__ */ t(Q, { variant: "slot", className: r, children: [
  /* @__PURE__ */ t(Ve, { className: "h-2.5 w-2.5 mr-1" }),
  /* @__PURE__ */ t(W, { value: e })
] }), ss = ({ progress: e, otaState: r, statusMessage: a, className: n = "" }) => r === "verifying_slot" || !!a && a.toLowerCase().includes("probation") ? /* @__PURE__ */ t(
  Q,
  {
    variant: "outline",
    className: `bg-amber-500/15 text-amber-300 border-amber-500/40 text-[11px] font-medium flex items-center gap-1.5 animate-pulse ${n}`,
    children: [
      /* @__PURE__ */ t("span", { className: "h-2 w-2 rounded-full bg-amber-400" }),
      /* @__PURE__ */ t("span", { children: "Probation Trial" })
    ]
  }
) : /* @__PURE__ */ t(
  Q,
  {
    variant: "flashing",
    className: `flex items-center gap-1.5 animate-pulse ${n}`,
    children: /* @__PURE__ */ t("span", { children: [
      "Flashing ",
      Math.round(e),
      "%"
    ] })
  }
), is = ({ rev: e, className: r = "" }) => /* @__PURE__ */ t(
  "span",
  {
    className: `text-[11px] font-mono px-2 py-0.5 rounded bg-ha-card-subtle text-ha-text border border-ha-border ${r}`,
    children: /* @__PURE__ */ t(W, { value: e })
  }
), xa = ({ label: e = "Updated Successfully", className: r = "" }) => /* @__PURE__ */ t(
  Q,
  {
    variant: "outline",
    className: T(
      "bg-emerald-500/15 text-emerald-300 border-emerald-500/40 text-[11px] font-semibold flex items-center gap-1 animate-in fade-in",
      r
    ),
    title: "Firmware update completed and stability sealed",
    children: [
      /* @__PURE__ */ t(re, { className: "h-3 w-3 text-emerald-400" }),
      /* @__PURE__ */ t("span", { children: e })
    ]
  }
), Bt = ({ variant: e = "full", label: r, className: a = "" }) => e === "compact" ? /* @__PURE__ */ t(
  "span",
  {
    className: T(
      "text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/25 animate-pulse",
      a
    ),
    title: "ESP-IDF trial qualification window in progress",
    children: r || "TRIAL"
  }
) : /* @__PURE__ */ t(
  Q,
  {
    variant: "outline",
    className: T(
      "bg-amber-500/10 text-amber-300 border-amber-500/30 text-[11px] font-medium animate-pulse",
      a
    ),
    title: "ESP-IDF 30-second trial qualification window in progress",
    children: r || "Trial Qualifying (~30s)"
  }
), va = ({ label: e = "SEALED", className: r = "" }) => /* @__PURE__ */ t(
  "span",
  {
    className: T(
      "text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 animate-in fade-in",
      r
    ),
    title: "Firmware stability confirmed and marked valid in otadata",
    children: e
  }
), qe = ({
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
          className: `text-xs px-2 py-0.5 rounded-full ${n ? "bg-white/20 text-white font-semibold" : "bg-ha-card-subtle text-ha-text"}`,
          children: a
        }
      )
    ]
  }
);
function ls(e) {
  const r = e.telemetry, a = e.advanced_telemetry || {}, n = e.installed_version ? e.installed_version.startsWith("v") ? e.installed_version : `v${e.installed_version}` : void 0, o = r?.static?.commitHash || (a.commit && a.commit !== "unknown" ? String(a.commit).slice(0, 7) : a.git_commit && a.git_commit !== "unknown" ? String(a.git_commit).slice(0, 7) : void 0), s = e.brand ? xt(e.brand) : void 0, i = r?.live?.hvacLibVersion || a.hvac_lib_version || a.driver_lib, l = i ? `v${i}` : void 0, c = r?.live?.wifiRssi ?? a.wifi_rssi ?? a.initial_rssi ?? null, d = Wr(c), m = r?.live?.uptimeSeconds ?? a.uptime_s ?? null, h = qr(m);
  return {
    displayVersion: n,
    commitHash: o,
    friendlyBrand: s,
    hvacDriverDisplay: l,
    wifiSignal: d,
    uptime: h
  };
}
function cs(e) {
  return J(() => ls(e), [e]);
}
const ds = ({
  node: e
}) => {
  const r = Gr(e), { voltage: a, bus: n, silicon: o, network: s, hasAlert: i, alertMessages: l } = r, c = cs(e), { hasUpdate: d, targetVersion: m } = Dt(e);
  return /* @__PURE__ */ t("div", { className: "space-y-4", children: [
    i && /* @__PURE__ */ t(
      Be,
      {
        variant: "error",
        icon: /* @__PURE__ */ t(Pe, { className: "h-4 w-4 text-rose-400" }),
        title: "Hardware Diagnostics Alert:",
        description: /* @__PURE__ */ t("div", { className: "flex flex-wrap gap-x-4 gap-y-1", children: l.map((h, p) => /* @__PURE__ */ t("span", { children: [
          "• ",
          h
        ] }, p)) })
      }
    ),
    /* @__PURE__ */ t("div", { children: [
      /* @__PURE__ */ t(
        yt,
        {
          icon: /* @__PURE__ */ t(Ne, { className: "h-3.5 w-3.5 text-sky-400" }),
          title: "Hardware & Firmware Identity"
        }
      ),
      /* @__PURE__ */ t("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-3", children: [
        /* @__PURE__ */ t(
          de,
          {
            icon: /* @__PURE__ */ t(Ae, { className: "h-3.5 w-3.5 text-sky-400" }),
            label: "HVAC Firmware Engine",
            badge: e.brand ? /* @__PURE__ */ t("span", { className: "font-mono text-[11px] uppercase font-semibold px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/25", children: e.brand }) : void 0,
            value: /* @__PURE__ */ t("span", { className: "font-bold", children: /* @__PURE__ */ t(W, { value: c.friendlyBrand }) }),
            subValue: /* @__PURE__ */ t("span", { children: [
              "Driver:",
              " ",
              /* @__PURE__ */ t(
                "span",
                {
                  className: c.hvacDriverDisplay ? "text-sky-300 font-medium" : "text-ha-muted",
                  children: /* @__PURE__ */ t(W, { value: c.hvacDriverDisplay })
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ t(
          de,
          {
            icon: /* @__PURE__ */ t(fo, { className: "h-3.5 w-3.5 text-purple-400" }),
            label: "OpenHVAC Firmware",
            badge: /* @__PURE__ */ t("span", { className: "font-mono text-[11px] px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20 font-medium", children: e.latest_release_info?.is_prerelease ? "Pre-release" : "Release" }),
            value: /* @__PURE__ */ t("div", { className: "flex items-baseline gap-1.5", children: [
              /* @__PURE__ */ t("span", { className: "font-bold", children: /* @__PURE__ */ t(W, { value: c.displayVersion }) }),
              d && /* @__PURE__ */ t("span", { className: "text-[11px] font-sans font-medium text-amber-400", children: [
                "(Update: ",
                m,
                ")"
              ] })
            ] }),
            subValue: /* @__PURE__ */ t("span", { children: [
              "Commit: ",
              /* @__PURE__ */ t("span", { className: "text-ha-text font-medium", children: /* @__PURE__ */ t(W, { value: c.commitHash }) })
            ] })
          }
        ),
        /* @__PURE__ */ t(
          de,
          {
            icon: /* @__PURE__ */ t(Ve, { className: "h-3.5 w-3.5 text-emerald-400" }),
            label: "PCB Revision",
            badge: /* @__PURE__ */ t("span", { className: "font-mono text-[11px] px-2 py-0.5 rounded bg-ha-card-subtle text-ha-text border border-ha-border font-medium", children: /* @__PURE__ */ t(W, { value: e.board_rev }) }),
            value: e.model,
            subValue: /* @__PURE__ */ t("span", { children: [
              "MAC: ",
              /* @__PURE__ */ t("span", { className: "text-ha-text font-medium", children: /* @__PURE__ */ t(W, { value: e.mac }) }),
              o.dieTemp && /* @__PURE__ */ t(H, { children: [
                " • ",
                /* @__PURE__ */ t("span", { className: "text-ha-text font-medium", children: o.dieTemp })
              ] })
            ] })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ t("div", { children: [
      /* @__PURE__ */ t(
        yt,
        {
          icon: /* @__PURE__ */ t(be, { className: "h-3.5 w-3.5 text-sky-400" }),
          title: "Pre-Flight System & Safety Readiness"
        }
      ),
      /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3", children: [
        /* @__PURE__ */ t(
          de,
          {
            icon: /* @__PURE__ */ t(
              Rt,
              {
                className: `h-3.5 w-3.5 ${a.isFault || a.health.status === "critical" ? "text-rose-400" : "text-emerald-400"}`
              }
            ),
            label: "MCU Rail Voltage",
            value: /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ t(W, { value: a.raw }),
              e.is_online !== !1 && a.raw && a.health.label && /* @__PURE__ */ t(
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
          de,
          {
            icon: /* @__PURE__ */ t(Ko, { className: `h-3.5 w-3.5 ${s.wifiSignal.color}` }),
            label: "Wi-Fi & LAN",
            badge: s.isWifiFallback ? /* @__PURE__ */ t(sa, { source: "entity" }) : void 0,
            value: s.wifiSignal.raw ? /* @__PURE__ */ t("span", { className: s.wifiSignal.color, children: s.wifiSignal.label }) : /* @__PURE__ */ t(W, { value: null }),
            subValue: `${s.host}:${s.port}`
          }
        ),
        /* @__PURE__ */ t(
          de,
          {
            icon: /* @__PURE__ */ t(Ve, { className: "h-3.5 w-3.5 text-sky-400" }),
            label: "Boot Partition",
            value: /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ t("span", { className: "text-sky-400 font-bold", children: /* @__PURE__ */ t(W, { value: o.activeSlot }) }),
              e.flash_status === "verifying" && e.ota_state !== "completed" && /* @__PURE__ */ t(Bt, { variant: "compact" }),
              (e.ota_state === "completed" || !!e.status_message && e.status_message.includes("[Sealed]")) && /* @__PURE__ */ t(va, {})
            ] }),
            subValue: o.activeSlot === "ota_0" ? "Target: ota_1" : o.activeSlot === "ota_1" ? "Target: ota_0" : void 0
          }
        ),
        /* @__PURE__ */ t(
          de,
          {
            icon: /* @__PURE__ */ t(
              Xn,
              {
                className: `h-3.5 w-3.5 ${n.isHealthy ? "text-emerald-400" : n.cableDisconnected ? "text-rose-400" : "text-ha-muted"}`
              }
            ),
            label: "HVAC Bus Cable",
            value: n.cableDisconnected ? /* @__PURE__ */ t("span", { className: "text-rose-400 font-semibold", children: "Disconnected" }) : n.polarityReversed ? /* @__PURE__ */ t("span", { className: "text-amber-400 font-semibold", children: "Inverted" }) : n.isHealthy ? /* @__PURE__ */ t("span", { className: "text-emerald-400 flex items-center gap-1 font-sans font-medium", children: [
              /* @__PURE__ */ t(Ne, { className: "h-3.5 w-3.5" }),
              "Active"
            ] }) : /* @__PURE__ */ t(W, { value: null }),
            subValue: n.port || s.uptime || void 0
          }
        )
      ] })
    ] })
  ] });
}, ms = Zr(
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
), E = K(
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
  }, m) => /* @__PURE__ */ t(
    "button",
    {
      ref: m,
      disabled: c || n,
      "aria-busy": n,
      className: T(ms({ variant: r, size: a, className: e })),
      ...d,
      children: n ? /* @__PURE__ */ t(H, { children: [
        /* @__PURE__ */ t(ee, { className: "h-3.5 w-3.5 animate-spin shrink-0 mr-1.5" }),
        /* @__PURE__ */ t("span", { children: o || l })
      ] }) : /* @__PURE__ */ t(H, { children: [
        s && /* @__PURE__ */ t("span", { className: "mr-1.5 shrink-0 inline-flex items-center", children: s }),
        l,
        i && /* @__PURE__ */ t("span", { className: "ml-1.5 shrink-0 inline-flex items-center", children: i })
      ] })
    }
  )
);
E.displayName = "Button";
const Ee = at({
  open: !1,
  setOpen: () => {
  }
}), Ht = ({ value: e, onValueChange: r, disabled: a, children: n }) => {
  const [o, s] = z(!1);
  return /* @__PURE__ */ t(
    Ee.Provider,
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
}, Et = ({ placeholder: e, children: r }) => {
  const { value: a } = ae(Ee);
  return /* @__PURE__ */ t("span", { className: "truncate block font-medium", children: r || a || e || "Select option..." });
}, nt = K(({ className: e, children: r, ...a }, n) => {
  const { open: o, setOpen: s, disabled: i } = ae(Ee);
  return /* @__PURE__ */ t(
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
        /* @__PURE__ */ t("div", { className: "flex-1 text-left truncate", children: r }),
        /* @__PURE__ */ t(
          Vt,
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
nt.displayName = "SelectTrigger";
const ot = K(({ className: e, children: r, ...a }, n) => {
  const { open: o, setOpen: s } = ae(Ee), i = ce(null);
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
  }, [o, s]), o ? /* @__PURE__ */ t(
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
      children: r
    }
  ) : null;
});
ot.displayName = "SelectContent";
const us = K(({ className: e, ...r }, a) => /* @__PURE__ */ t(
  "div",
  {
    ref: a,
    className: T(
      "px-3 py-1.5 text-xs font-semibold text-ha-muted",
      e
    ),
    ...r
  }
));
us.displayName = "SelectLabel";
const fe = K(({ className: e, children: r, value: a, ...n }, o) => {
  const { value: s, onValueChange: i, setOpen: l } = ae(Ee), c = s === a;
  return /* @__PURE__ */ t(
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
        /* @__PURE__ */ t("span", { className: "truncate", children: r }),
        c && /* @__PURE__ */ t("span", { className: "absolute right-2.5 flex h-4 w-4 items-center justify-center", children: /* @__PURE__ */ t(Se, { className: "h-4 w-4 text-sky-400" }) })
      ]
    }
  );
});
fe.displayName = "SelectItem";
const hs = K(({ className: e, ...r }, a) => /* @__PURE__ */ t(
  "div",
  {
    ref: a,
    className: T("-mx-1 my-1 h-px bg-ha-border", e),
    ...r
  }
));
hs.displayName = "SelectSeparator";
const ps = ({
  selectedBrand: e,
  availableBrands: r,
  brandDescriptorsMap: a = {},
  disabled: n = !1,
  onBrandChange: o
}) => {
  const s = X.useMemo(() => {
    const l = r.length > 0 ? r : [e];
    return Array.from(new Set(l));
  }, [r, e]), i = a[e.toLowerCase()] || xt(e);
  return /* @__PURE__ */ t("div", { children: [
    /* @__PURE__ */ t("label", { className: "text-xs font-semibold text-ha-muted mb-1.5 block", children: "HVAC Protocol Engine" }),
    /* @__PURE__ */ t(
      Ht,
      {
        value: e,
        disabled: n,
        onValueChange: o,
        children: [
          /* @__PURE__ */ t(nt, { children: /* @__PURE__ */ t(Et, { placeholder: "Select HVAC brand", children: i }) }),
          /* @__PURE__ */ t(ot, { children: s.map((l) => /* @__PURE__ */ t(fe, { value: l, children: a[l.toLowerCase()] || xt(l) }, l)) })
        ]
      }
    )
  ] });
}, fs = ({
  selectedVersion: e,
  versionOptions: r,
  latestVersion: a,
  disabled: n = !1,
  onVersionChange: o,
  onViewChangelog: s
}) => {
  const i = r.length > 0, { stableVersions: l, prereleaseVersions: c } = X.useMemo(() => {
    const u = [], f = [];
    return r.forEach((g) => {
      (g.includes("/") ? g.split("/").pop() : g).includes("-") ? f.push(g) : u.push(g);
    }), { stableVersions: u, prereleaseVersions: f };
  }, [r]), d = e && r.includes(e) ? e : i ? r[0] : "", m = d.includes("/") ? d.split("/").pop() : d, h = m.includes("-");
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
            /* @__PURE__ */ t($e, { className: "h-3 w-3" }),
            /* @__PURE__ */ t("span", { children: "Changelog" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ t(
      Ht,
      {
        value: i ? d : "",
        disabled: n || !i,
        onValueChange: o,
        children: [
          /* @__PURE__ */ t(nt, { className: i ? "" : "opacity-60 bg-ha-bg/40", children: /* @__PURE__ */ t(Et, { placeholder: "No release on Git", children: i && m ? /* @__PURE__ */ t("span", { children: [
            m,
            " ",
            h ? "(Pre-release)" : ""
          ] }) : /* @__PURE__ */ t("span", { className: "text-ha-muted/50 italic font-normal", children: "No release available on Git" }) }) }),
          /* @__PURE__ */ t(ot, { children: i ? /* @__PURE__ */ t(H, { children: [
            l.length === 0 ? /* @__PURE__ */ t("div", { className: "px-2.5 py-1.5 text-[11px] text-ha-muted/50 font-mono italic border-b border-ha-border/40", children: "No major release yet" }) : l.map((u) => {
              const f = u.includes("/") ? u.split("/").pop() : u;
              return /* @__PURE__ */ t(fe, { value: u, children: [
                /* @__PURE__ */ t("span", { className: "font-mono", children: f }),
                /* @__PURE__ */ t("span", { className: "text-xs text-ha-muted ml-2 font-normal", children: "(Stable)" }),
                (u === a || f === a) && /* @__PURE__ */ t("span", { className: "ml-1.5 text-[11px] text-emerald-400 font-semibold font-sans", children: "(Latest)" })
              ] }, u);
            }),
            c.length > 0 && /* @__PURE__ */ t(H, { children: [
              /* @__PURE__ */ t("div", { className: "px-2.5 pt-2 pb-1 text-[10px] font-semibold text-fuchsia-400 uppercase tracking-wider font-mono", children: "Pre-releases" }),
              c.map((u) => {
                const f = u.includes("/") ? u.split("/").pop() : u;
                return /* @__PURE__ */ t(fe, { value: u, children: [
                  /* @__PURE__ */ t("span", { className: "font-mono text-fuchsia-300", children: f }),
                  /* @__PURE__ */ t("span", { className: "text-xs text-fuchsia-400/80 ml-2 font-normal", children: "(Pre-release)" }),
                  (u === a || f === a) && /* @__PURE__ */ t("span", { className: "ml-1.5 text-[11px] text-emerald-400 font-semibold font-sans", children: "(Latest)" })
                ] }, u);
              })
            ] })
          ] }) : /* @__PURE__ */ t("div", { className: "p-3 text-center text-xs text-ha-muted/60 italic font-mono", children: "No firmware release published on Git yet" }) })
        ]
      }
    )
  ] });
}, jt = K(
  ({ className: e, value: r = 0, ...a }, n) => /* @__PURE__ */ t(
    "div",
    {
      ref: n,
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": r,
      className: T(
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
jt.displayName = "Progress";
function Ot(e, r, a = 5) {
  const [n, o] = z(!1), [s, i] = z(a), l = ce(e), c = e === "completed" || !!r && (r.toLowerCase().includes("sealed") || r.toLowerCase().includes("completed"));
  G(() => {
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
  }, [e, r, c, n, a]);
  const d = () => {
    o(!0);
  };
  return {
    showNotice: !!(c && !n && s > 0),
    countdown: s,
    dismissNotice: d
  };
}
const bs = ({
  isOnline: e,
  isFlashing: r,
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
  const {
    showNotice: h,
    countdown: p,
    dismissNotice: u
  } = Ot(l, i, 5);
  if (r)
    return l === "verifying_slot" || !!i && i.toLowerCase().includes("probation") ? /* @__PURE__ */ t("div", { className: "rounded-lg bg-amber-500/10 border border-amber-500/40 p-3.5 space-y-2.5 animate-in fade-in-50", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center justify-between text-sm font-medium text-amber-300", children: [
        /* @__PURE__ */ t("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ t(oa, { className: "h-4 w-4 text-amber-400 animate-pulse shrink-0" }),
          /* @__PURE__ */ t("span", { className: "font-semibold text-amber-200", children: i || "Probation: Qualifying stability (30s window)..." })
        ] }),
        /* @__PURE__ */ t(Bt, { variant: "compact" })
      ] }),
      /* @__PURE__ */ t("div", { className: "text-xs text-amber-300/80", children: "Silicon watchdog observing runtime qualification gates. Rollback will self-trigger on crash." })
    ] }) : /* @__PURE__ */ t("div", { className: "rounded-lg bg-ha-card border border-sky-500/30 p-3.5 space-y-2.5", children: [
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
      /* @__PURE__ */ t(jt, { value: s, className: "h-2.5" })
    ] });
  if (h)
    return /* @__PURE__ */ t("div", { className: "rounded-lg bg-emerald-500/10 border border-emerald-500/40 p-3.5 space-y-2 animate-in fade-in-50", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center justify-between text-sm font-medium text-emerald-300", children: [
        /* @__PURE__ */ t("span", { className: "flex items-center gap-2 min-w-0", children: [
          /* @__PURE__ */ t(re, { className: "h-4 w-4 text-emerald-400 shrink-0" }),
          /* @__PURE__ */ t("span", { className: "font-semibold text-emerald-200 truncate", children: i || "Firmware Stability Sealed (Probation Passed)" })
        ] }),
        /* @__PURE__ */ t("div", { className: "flex items-center gap-2 shrink-0", children: [
          /* @__PURE__ */ t(va, {}),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: u,
              className: "p-1 rounded text-emerald-400 hover:text-emerald-100 hover:bg-emerald-500/20 transition",
              title: "Dismiss",
              children: /* @__PURE__ */ t(Re, { className: "h-3.5 w-3.5" })
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "flex items-center justify-between text-xs text-emerald-300/80 pt-0.5", children: [
        /* @__PURE__ */ t("span", { children: "Partition validated and committed to otadata. Rollback cancelled." }),
        /* @__PURE__ */ t("span", { className: "font-mono text-[11px] text-emerald-400/90 shrink-0 ml-2", children: [
          "Dismissing in ",
          p,
          "s"
        ] })
      ] })
    ] });
  if (l === "failed" && i && i !== "Idle")
    return /* @__PURE__ */ t("div", { className: "rounded-lg bg-rose-500/10 border border-rose-500/40 p-3.5 space-y-2 animate-in fade-in-50", children: /* @__PURE__ */ t("div", { className: "flex items-center justify-between text-sm font-medium text-rose-300", children: [
      /* @__PURE__ */ t("span", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ t(ye, { className: "h-4 w-4 text-rose-400 shrink-0" }),
        /* @__PURE__ */ t("span", { className: "font-semibold text-rose-200", children: i || "OTA Flashing / Verification Failed" })
      ] }),
      /* @__PURE__ */ t("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-200 border border-rose-500/30 uppercase tracking-wider font-bold", children: "FAILED" })
    ] }) });
  const g = d ? d.split("/").pop() : "", x = c || (e ? a ? "Initiating OTA..." : n ? o ? "Re-flash Selected Firmware" : g ? `Flash Firmware (${g})` : "Flash Differential Firmware" : "No Release Available" : "Device Offline");
  return /* @__PURE__ */ t("div", { className: "space-y-2 pt-1", children: [
    /* @__PURE__ */ t("div", { className: "flex items-center gap-3", children: /* @__PURE__ */ t(
      E,
      {
        size: "sm",
        onClick: m,
        disabled: !e || a || !n,
        className: "h-10 px-4 text-sm font-medium flex items-center gap-2 bg-sky-600 hover:bg-sky-500 text-white shadow-sm transition-all",
        children: [
          /* @__PURE__ */ t(Jr, { className: "h-4 w-4" }),
          /* @__PURE__ */ t("span", { children: x })
        ]
      }
    ) }),
    !n && /* @__PURE__ */ t("p", { className: "text-xs text-ha-muted/60 flex items-center gap-1.5 italic font-sans pt-0.5", children: [
      /* @__PURE__ */ t(Lt, { className: "h-3.5 w-3.5 text-ha-muted/50 shrink-0" }),
      /* @__PURE__ */ t("span", { children: "No compiled firmware binaries have been published on GitHub for this brand yet." })
    ] })
  ] });
}, gs = ({
  isPrerelease: e,
  errorMessage: r,
  onViewChangelog: a
}) => r ? /* @__PURE__ */ t("div", { className: "p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-center gap-2", children: [
  /* @__PURE__ */ t(Lt, { className: "h-4 w-4 shrink-0 text-rose-400" }),
  /* @__PURE__ */ t("span", { children: r })
] }) : e ? /* @__PURE__ */ t("div", { className: "p-2.5 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/25 text-fuchsia-300 text-xs flex flex-wrap items-center justify-between gap-2 font-sans", children: [
  /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ t(Pe, { className: "h-3.5 w-3.5 shrink-0 text-fuchsia-400" }),
    /* @__PURE__ */ t("span", { children: "Experimental pre-release build. Active telemetry guards and dual-partition OTA rollback protection enabled." })
  ] }),
  a && /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      onClick: a,
      className: "inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 font-medium underline underline-offset-2 shrink-0 cursor-pointer",
      children: [
        /* @__PURE__ */ t($e, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ t("span", { children: "View Changelog" })
      ]
    }
  )
] }) : null, xs = ({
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
  statusMessage: m,
  otaState: h,
  selectedBrand: p,
  selectedVersion: u,
  isSubmitting: f,
  errorMessage: g,
  onBrandChange: x,
  onVersionChange: y,
  onFlash: w,
  onViewChangelog: b,
  buttonLabel: N,
  compact: $ = !1
}) => {
  const V = !!(e && r && p.toLowerCase() === e.toLowerCase() && u.toLowerCase() === r.toLowerCase()), S = X.useMemo(() => {
    const D = {};
    return o?.forEach((C) => {
      D[C.key.toLowerCase()] = C.label;
    }), D;
  }, [o]), _ = X.useMemo(() => {
    const D = p.toLowerCase();
    return i && Array.isArray(i[D]) ? i[D] : e && D === e.toLowerCase() ? s || [] : [];
  }, [i, p, e, s]), B = _.length > 0, A = u ? u.includes("-") : !1;
  return X.useEffect(() => {
    B ? (!u || !_.includes(u)) && y(_[0]) : u && y("");
  }, [B, _, u, y]), /* @__PURE__ */ t("div", { className: "space-y-3.5 font-sans", children: [
    !$ && /* @__PURE__ */ t(
      yt,
      {
        icon: /* @__PURE__ */ t(Ae, { className: "h-4 w-4 text-sky-400" }),
        title: "Firmware Lifecycle & Differential Flashing",
        className: "mb-1.5"
      }
    ),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
      /* @__PURE__ */ t(
        ps,
        {
          selectedBrand: p,
          availableBrands: n,
          brandDescriptorsMap: S,
          disabled: c || f,
          onBrandChange: x
        }
      ),
      /* @__PURE__ */ t(
        fs,
        {
          selectedVersion: u,
          versionOptions: _,
          latestVersion: a ?? void 0,
          disabled: c || f,
          onVersionChange: y,
          onViewChangelog: b
        }
      )
    ] }),
    /* @__PURE__ */ t(
      gs,
      {
        isPrerelease: A,
        errorMessage: g,
        onViewChangelog: b && u ? () => b(u) : void 0
      }
    ),
    /* @__PURE__ */ t(
      bs,
      {
        isOnline: l,
        isFlashing: c,
        isSubmitting: f,
        hasReleases: B,
        isIdentical: V,
        progress: d,
        statusMessage: m,
        otaState: h,
        buttonLabel: N,
        selectedVersion: u,
        onFlash: w
      }
    )
  ] });
}, _a = xs, vs = () => {
  const e = k((b) => b.fleetSummary), r = k((b) => b.fleetNodes), a = k((b) => b.isRefreshing), n = k((b) => b.refreshFleet), o = k((b) => b.setActiveModal), s = k((b) => b.batchFlash);
  e?.brand_versions;
  const i = Object.keys(e?.brands || {}), l = i.length === 1, c = l ? i[0] : null, m = !!k((b) => b.mockAllUpdatesAvailable), h = !!(e?.has_stable_release || e?.latest_stable_version || r.some((b) => !!b.latest_stable_version) || m), p = e?.latest_stable_version || r.find((b) => !!b.latest_stable_version)?.latest_stable_version || (m ? "v1.0.0" : null), u = p ? p.includes("/") ? p.split("/").pop() : p : null, f = h || m ? r.filter(
    (b) => m || !!b.latest_stable_version && Tt(b.installed_version, b.latest_stable_version)
  ) : [], g = f.length, x = h && r.length > 0 && g === 0, y = Array.from(
    new Set(f.filter((b) => b.brand).map((b) => b.brand.toUpperCase()))
  ), w = () => {
    const N = r[0] || {
      entry_id: "fleet_latest",
      node_id: "fleet_latest",
      name: "OpenHVAC Fleet",
      installed_version: u,
      latest_version: u,
      brand: c
    };
    o("changelog", N);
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
              className: `h-9 w-9 sm:h-11 sm:w-11 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 border ${g > 0 ? "bg-amber-500/15 border-amber-500/30 text-amber-400" : h ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : "bg-ha-card-subtle border-ha-border text-ha-muted"}`,
              children: g > 0 ? /* @__PURE__ */ t(ao, { className: "h-5 w-5 sm:h-6 sm:w-6" }) : /* @__PURE__ */ t(re, { className: "h-5 w-5 sm:h-6 sm:w-6" })
            }
          ),
          /* @__PURE__ */ t("div", { className: "min-w-0", children: [
            /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2", children: [
              /* @__PURE__ */ t("h2", { className: "text-sm sm:text-base font-bold text-ha-text tracking-tight flex items-center gap-1.5 sm:gap-2", children: [
                /* @__PURE__ */ t("span", { children: "Fleet Firmware" }),
                h && u ? l && c && /* @__PURE__ */ t("span", { className: "font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-400 border border-sky-500/30 font-medium", children: [
                  c.toUpperCase(),
                  " • ",
                  u
                ] }) : /* @__PURE__ */ t("span", { className: "font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full bg-ha-card-subtle text-ha-muted border border-ha-border font-medium", children: "No Stable Release" })
              ] }),
              h ? /* @__PURE__ */ t("span", { className: "font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full border font-medium bg-ha-card-subtle text-ha-text border-ha-border", children: "Stable Channel" }) : /* @__PURE__ */ t("span", { className: "font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full border font-medium bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30", children: "Pre-release Testing" }),
              g > 0 ? /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/30", children: [
                /* @__PURE__ */ t(Pe, { className: "h-3 w-3" }),
                /* @__PURE__ */ t("span", { children: [
                  g,
                  " ",
                  g === 1 ? "Node" : "Nodes",
                  " Outdated"
                ] })
              ] }) : h && x ? /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30", children: [
                /* @__PURE__ */ t(re, { className: "h-3 w-3" }),
                /* @__PURE__ */ t("span", { children: "All Up to Date" })
              ] }) : /* @__PURE__ */ t("span", { className: "hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-ha-card-subtle text-ha-muted border border-ha-border", children: "No Major Release Yet" })
            ] }),
            /* @__PURE__ */ t("p", { className: "text-xs sm:text-sm text-ha-muted mt-1 leading-relaxed", children: g > 0 ? /* @__PURE__ */ t("span", { children: [
              "Differential OTA update ready for",
              " ",
              /* @__PURE__ */ t("strong", { className: "text-ha-text font-semibold", children: y.join(", ") }),
              ". Controllers can be updated over LAN without losing calibration."
            ] }) : h ? /* @__PURE__ */ t("span", { children: "Your OpenHVAC controllers are running the verified stable release with active telemetry guards." }) : /* @__PURE__ */ t("span", { children: "No production stable release on GitHub yet. Individual controllers can be tested with pre-release builds below." }) })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-2 w-full sm:w-auto sm:flex sm:items-center sm:gap-2.5 shrink-0 pt-1 sm:pt-0", children: [
          /* @__PURE__ */ t(
            E,
            {
              variant: "outline",
              size: "sm",
              onClick: w,
              className: "h-9 px-3 sm:px-3.5 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
              children: [
                /* @__PURE__ */ t($e, { className: "h-4 w-4 text-sky-400 shrink-0" }),
                /* @__PURE__ */ t("span", { className: "truncate", children: "Changelog" })
              ]
            }
          ),
          /* @__PURE__ */ t(
            E,
            {
              variant: "outline",
              size: "sm",
              disabled: a,
              onClick: () => n(),
              className: "h-9 px-3 sm:px-3.5 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
              children: [
                /* @__PURE__ */ t(
                  ra,
                  {
                    className: `h-4 w-4 text-sky-400 shrink-0 ${a ? "animate-spin" : ""}`
                  }
                ),
                /* @__PURE__ */ t("span", { className: "truncate", children: a ? "Checking..." : "Check Updates" })
              ]
            }
          ),
          g > 0 && u && /* @__PURE__ */ t(
            E,
            {
              size: "sm",
              onClick: () => s(u),
              className: "col-span-2 sm:col-span-1 h-9 px-4 text-xs sm:text-sm bg-amber-600 hover:bg-amber-500 text-white font-medium flex items-center justify-center gap-2 shadow-sm transition-colors",
              children: [
                /* @__PURE__ */ t(Pt, { className: "h-4 w-4 shrink-0" }),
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
}, ya = ({
  statusMessage: e,
  countdown: r,
  onDismiss: a,
  className: n
}) => /* @__PURE__ */ t(
  Be,
  {
    variant: "success",
    icon: /* @__PURE__ */ t(re, { className: "h-5 w-5 text-emerald-400 shrink-0 mt-0.5" }),
    title: "Firmware Update Complete",
    description: /* @__PURE__ */ t("span", { children: [
      e || "Active partition validated and committed to otadata. Rollback cancelled.",
      r !== void 0 && r > 0 && /* @__PURE__ */ t("span", { className: "font-mono text-[11px] text-emerald-400/90 ml-2", children: [
        "(Dismissing in ",
        r,
        "s)"
      ] })
    ] }),
    actions: /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        onClick: (o) => {
          o.stopPropagation(), a();
        },
        className: "p-1 rounded text-emerald-300 hover:text-emerald-100 hover:bg-emerald-500/20 transition",
        title: "Dismiss",
        children: /* @__PURE__ */ t(Re, { className: "h-4 w-4" })
      }
    ),
    className: n
  }
), wa = ({
  attemptedVersion: e,
  revertedSlot: r,
  reason: a,
  onInspect: n,
  onDismiss: o,
  className: s
}) => /* @__PURE__ */ t(
  Be,
  {
    variant: "error",
    icon: /* @__PURE__ */ t(ye, { className: "h-5 w-5 text-rose-400 shrink-0 mt-0.5" }),
    title: "Firmware Rollback Detected",
    description: /* @__PURE__ */ t("span", { children: [
      "Version",
      " ",
      /* @__PURE__ */ t("span", { className: "font-mono font-medium text-rose-100", children: /* @__PURE__ */ t(W, { value: e }) }),
      " ",
      "failed to boot and rolled back to",
      " ",
      /* @__PURE__ */ t("span", { className: "font-mono font-medium text-rose-100", children: /* @__PURE__ */ t(W, { value: r }) }),
      a ? ` (${a}).` : "."
    ] }),
    actions: /* @__PURE__ */ t(H, { children: [
      /* @__PURE__ */ t(
        E,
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
      /* @__PURE__ */ t(
        E,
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
), dr = 233, mr = 2882360370, _s = 1330140739, ys = 1984 * 1024, ws = ["linkerlabs.openhvac", "openhvac"];
function me(e, r, a) {
  const n = [];
  for (let o = 0; o < a; o++) {
    const s = e.getUint8(r + o);
    if (s === 0) break;
    n.push(s);
  }
  return String.fromCharCode(...n).trim();
}
async function ks(e) {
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
  if (r > ys)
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
  const a = Math.min(r, 256 * 1024), o = await e.slice(0, a).arrayBuffer(), s = new DataView(o), i = s.getUint8(0);
  if (i !== dr)
    return {
      isValid: !1,
      projectName: "unknown",
      version: "unknown",
      brand: "unknown",
      buildTimestamp: "unknown",
      idfVersion: "unknown",
      elfSha256: "—",
      fileSize: r,
      rejectionReason: `Invalid ESP32 image header: expected magic byte 0x${dr.toString(16).toUpperCase()}, found 0x${i.toString(16).toUpperCase()}.`
    };
  let l = -1;
  const c = a - 176;
  for (let b = 32; b <= c; b += 4)
    if (s.getUint32(b, !0) === mr) {
      l = b;
      break;
    }
  if (l === -1) {
    for (let b = 0; b <= c; b++)
      if (s.getUint32(b, !0) === mr) {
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
      fileSize: r,
      rejectionReason: "Missing ESP-IDF application descriptor (esp_app_desc_t). File is not a valid compiled ESP32 firmware image."
    };
  const d = me(s, l + 16, 32), m = me(s, l + 48, 32), h = me(s, l + 80, 16), p = me(s, l + 96, 16), u = me(s, l + 112, 32);
  let f = "";
  for (let b = 0; b < 32; b++) {
    const N = s.getUint8(l + 144 + b);
    f += N.toString(16).padStart(2, "0");
  }
  const g = m.toLowerCase();
  if (!ws.some(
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
      fileSize: r,
      rejectionReason: `Foreign project binary rejected ('${m || "unknown"}'). Only official LinkerLabs OpenHVAC firmware ('linkerlabs.openhvac') is allowed.`
    };
  let y = "universal", w = d;
  for (let b = 0; b <= a - 80; b += 4)
    if (s.getUint32(b, !0) === _s) {
      const N = me(s, b + 8, 16), $ = me(s, b + 24, 16);
      N && (y = N), $ && (w = $);
      break;
    }
  return {
    isValid: !0,
    projectName: m,
    version: w || "custom",
    brand: y,
    buildTimestamp: `${p} ${h}`.trim() || "unknown",
    idfVersion: u,
    elfSha256: f,
    fileSize: r
  };
}
function Ns(e, r) {
  const a = k(($) => $.hass), n = k(($) => $.fetchFleet), [o, s] = z(null), [i, l] = z(null), [c, d] = z(!1), [m, h] = z(!1), [p, u] = z(0), [f, g] = z(null), [x, y] = z(null), w = _e(async ($) => {
    s($), g(null), y(null), d(!0);
    try {
      const V = await ks($);
      l(V), V.isValid || g(V.rejectionReason || "Invalid firmware image.");
    } catch (V) {
      const S = V instanceof Error ? V.message : String(V);
      g(`Failed to inspect binary: ${S}`), l(null);
    } finally {
      d(!1);
    }
  }, []), b = _e(() => {
    s(null), l(null), g(null), y(null), u(0), h(!1);
  }, []), N = _e(async () => {
    if (!(!o || !i || !i.isValid || !e || !a)) {
      h(!0), g(null), u(0);
      try {
        const $ = a.auth;
        let V = "";
        if (typeof $?.getAccessToken == "function")
          try {
            V = await $.getAccessToken();
          } catch (A) {
            console.warn("[OpenHVAC] Failed to refresh access token via auth.getAccessToken():", A);
          }
        V || (V = $?.data?.access_token || $?.accessToken || $?._accessToken || "");
        const S = new FormData();
        S.append("file", o, o.name);
        const _ = await new Promise((A, D) => {
          const C = new XMLHttpRequest();
          C.open("POST", "/api/linkerlabs/ota_upload", !0), V && C.setRequestHeader("Authorization", `Bearer ${V}`), C.upload.onprogress = (M) => {
            if (M.lengthComputable) {
              const Y = Math.min(100, Math.round(M.loaded / M.total * 100));
              u(Y);
            }
          }, C.onload = () => {
            if (C.status >= 200 && C.status < 300)
              try {
                const M = JSON.parse(C.responseText);
                M.success && M.staging_id ? A(M.staging_id) : D(new Error(M.message || M.error || "Upload failed"));
              } catch {
                D(new Error("Invalid response from server"));
              }
            else
              try {
                const M = JSON.parse(C.responseText);
                D(new Error(M.message || M.error || `HTTP ${C.status}`));
              } catch {
                D(new Error(`Server upload rejected with HTTP ${C.status}`));
              }
          }, C.onerror = () => {
            D(new Error("Network connection error during upload"));
          }, C.send(S);
        }), B = await q(a, {
          type: "linkerlabs/fleet/flash_manual",
          entry_id: e.entry_id,
          staging_id: _
        });
        if (!B || B.success === !1)
          throw new Error("Failed to initiate OTA flashing task on node");
        await n(!0), r && r();
      } catch ($) {
        const V = $ instanceof Error ? $.message : String($);
        g(V);
      } finally {
        h(!1);
      }
    }
  }, [o, i, e, a, n, r]);
  return {
    file: o,
    inspection: i,
    isInspecting: c,
    isUploading: m,
    uploadProgress: p,
    error: f,
    successMessage: x,
    handleSelectFile: w,
    handleClear: b,
    handleUploadAndFlash: N
  };
}
function ur(e) {
  if (e === 0) return "0 Bytes";
  const r = 1024, a = ["Bytes", "KB", "MB"], n = Math.floor(Math.log(e) / Math.log(r));
  return `${parseFloat((e / Math.pow(r, n)).toFixed(2))} ${a[n]}`;
}
const Cs = ({
  open: e,
  onClose: r,
  node: a
}) => {
  const n = ce(null), [o, s] = z(!1), i = k((S) => S.expandedNodes), l = k((S) => S.toggleAccordion), {
    file: c,
    inspection: d,
    isInspecting: m,
    isUploading: h,
    uploadProgress: p,
    error: u,
    successMessage: f,
    handleSelectFile: g,
    handleClear: x,
    handleUploadAndFlash: y
  } = Ns(a, () => {
    a && !i.has(a.node_id) && l(a.node_id), x(), r();
  });
  if (!a) return null;
  const w = (S) => {
    S.preventDefault(), S.stopPropagation(), s(!0);
  }, b = (S) => {
    S.preventDefault(), S.stopPropagation(), s(!1);
  }, N = (S) => {
    if (S.preventDefault(), S.stopPropagation(), s(!1), S.dataTransfer?.files && S.dataTransfer.files.length > 0) {
      const _ = S.dataTransfer.files[0];
      g(_);
    }
  }, $ = (S) => {
    const _ = S.target;
    _.files && _.files.length > 0 && g(_.files[0]);
  }, V = !c || !d || !d.isValid || m || h || a.is_online === !1;
  return /* @__PURE__ */ t(
    He,
    {
      open: e,
      onOpenChange: (S) => {
        !S && !h && (x(), r());
      },
      size: "md",
      icon: /* @__PURE__ */ t(vt, { className: "h-5 w-5" }),
      iconClassName: "bg-purple-500/10 text-purple-400 border border-purple-500/20",
      title: /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ t("span", { children: "Manual OTA Binary Flasher" }),
        /* @__PURE__ */ t(
          Q,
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
          E,
          {
            type: "button",
            variant: "ghost",
            size: "sm",
            onClick: () => {
              x(), r();
            },
            disabled: h,
            className: "text-ha-muted hover:text-ha-text",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ t(
          E,
          {
            type: "button",
            size: "sm",
            onClick: y,
            disabled: V,
            className: "bg-ha-primary hover:bg-ha-primary/90 text-white flex items-center gap-2",
            children: h ? /* @__PURE__ */ t(H, { children: [
              /* @__PURE__ */ t(ee, { className: "h-4 w-4 animate-spin shrink-0" }),
              /* @__PURE__ */ t("span", { children: [
                "Uploading to Hub (",
                p,
                "%)..."
              ] })
            ] }) : /* @__PURE__ */ t(H, { children: [
              /* @__PURE__ */ t(vt, { className: "h-4 w-4 shrink-0" }),
              /* @__PURE__ */ t("span", { children: "Upload & Flash Image" })
            ] })
          }
        )
      ] }),
      children: /* @__PURE__ */ t("div", { className: "space-y-4", children: [
        a.is_online === !1 && /* @__PURE__ */ t("div", { className: "rounded-lg bg-rose-500/10 border border-rose-500/30 p-3 text-rose-300 text-xs sm:text-sm flex items-center gap-2.5", children: [
          /* @__PURE__ */ t(ye, { className: "h-4 w-4 text-rose-400 shrink-0" }),
          /* @__PURE__ */ t("span", { children: "Target controller is currently offline. Power on the device to flash." })
        ] }),
        /* @__PURE__ */ t(
          "input",
          {
            ref: n,
            type: "file",
            accept: ".ota.bin",
            onChange: $,
            className: "hidden"
          }
        ),
        !c && /* @__PURE__ */ t(
          "div",
          {
            onDragOver: w,
            onDragLeave: b,
            onDrop: N,
            onClick: () => n.current?.click(),
            className: `border-2 border-dashed rounded-xl p-6 sm:p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-colors ${o ? "border-ha-primary bg-ha-primary/10" : "border-ha-border hover:border-ha-primary/50 bg-ha-card-subtle/40 hover:bg-ha-card-subtle"}`,
            children: [
              /* @__PURE__ */ t("div", { className: "h-12 w-12 rounded-xl bg-ha-card border border-ha-border flex items-center justify-center text-ha-primary mb-3 shadow-inner", children: /* @__PURE__ */ t(Jr, { className: "h-6 w-6" }) }),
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
                /* @__PURE__ */ t(Ne, { className: "h-3.5 w-3.5 text-sky-400 shrink-0" }),
                /* @__PURE__ */ t("span", { children: "Strict Silicon Gate: Only LinkerLabs OpenHVAC images accepted" })
              ] })
            ]
          }
        ),
        m && /* @__PURE__ */ t("div", { className: "rounded-xl border border-ha-border bg-ha-card-subtle/50 p-6 flex flex-col items-center justify-center text-center", children: [
          /* @__PURE__ */ t(ee, { className: "h-6 w-6 text-ha-primary animate-spin mb-2" }),
          /* @__PURE__ */ t("div", { className: "text-sm font-medium text-ha-text", children: "Parsing ESP-IDF Binary Headers..." }),
          /* @__PURE__ */ t("div", { className: "text-xs text-ha-muted mt-0.5", children: "Validating signature and partition bounds" })
        ] }),
        c && !m && d && !d.isValid && /* @__PURE__ */ t("div", { className: "space-y-3", children: [
          /* @__PURE__ */ t("div", { className: "rounded-xl bg-rose-500/10 border border-rose-500/30 p-4 text-rose-300", children: /* @__PURE__ */ t("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ t(ye, { className: "h-5 w-5 text-rose-400 shrink-0 mt-0.5" }),
            /* @__PURE__ */ t("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ t("div", { className: "text-sm font-semibold text-rose-200", children: "Firmware Image Rejected" }),
              /* @__PURE__ */ t("div", { className: "text-xs mt-1 text-rose-300/90 leading-relaxed font-sans", children: d.rejectionReason }),
              /* @__PURE__ */ t("div", { className: "text-[11px] text-rose-400 mt-2 font-mono", children: [
                "File: ",
                c.name,
                " (",
                ur(c.size),
                ")"
              ] })
            ] })
          ] }) }),
          /* @__PURE__ */ t(
            E,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              onClick: x,
              className: "w-full border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle",
              children: "Choose a Different Binary"
            }
          )
        ] }),
        c && !m && d && d.isValid && /* @__PURE__ */ t("div", { className: "space-y-3.5", children: [
          /* @__PURE__ */ t("div", { className: "flex items-center justify-between p-3 rounded-lg bg-ha-card-subtle border border-ha-border", children: [
            /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5 min-w-0", children: [
              /* @__PURE__ */ t("div", { className: "h-8 w-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0", children: /* @__PURE__ */ t(re, { className: "h-4 w-4" }) }),
              /* @__PURE__ */ t("div", { className: "min-w-0", children: [
                /* @__PURE__ */ t("div", { className: "text-sm font-semibold text-ha-text truncate", children: c.name }),
                /* @__PURE__ */ t("div", { className: "text-xs text-ha-muted font-mono", children: ur(d.fileSize) })
              ] })
            ] }),
            !h && /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: x,
                className: "p-1 rounded-md text-ha-muted hover:text-ha-text hover:bg-ha-border/40 transition",
                title: "Remove selected file",
                children: /* @__PURE__ */ t(Re, { className: "h-4 w-4" })
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-2 text-xs font-sans", children: [
            /* @__PURE__ */ t("div", { className: "p-2.5 rounded-lg border border-ha-border bg-ha-card", children: [
              /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 text-ha-muted mb-1", children: [
                /* @__PURE__ */ t(Ne, { className: "h-3.5 w-3.5 text-emerald-400" }),
                /* @__PURE__ */ t("span", { children: "Project Signature" })
              ] }),
              /* @__PURE__ */ t("div", { className: "font-mono font-semibold text-ha-text truncate", children: d.projectName })
            ] }),
            /* @__PURE__ */ t("div", { className: "p-2.5 rounded-lg border border-ha-border bg-ha-card", children: [
              /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 text-ha-muted mb-1", children: [
                /* @__PURE__ */ t(Ae, { className: "h-3.5 w-3.5 text-sky-400" }),
                /* @__PURE__ */ t("span", { children: "Target Chip" })
              ] }),
              /* @__PURE__ */ t("div", { className: "font-semibold text-ha-text", children: "ESP32 (WROOM-32UE)" })
            ] }),
            /* @__PURE__ */ t("div", { className: "p-2.5 rounded-lg border border-ha-border bg-ha-card", children: [
              /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 text-ha-muted mb-1", children: [
                /* @__PURE__ */ t(Ve, { className: "h-3.5 w-3.5 text-amber-400" }),
                /* @__PURE__ */ t("span", { children: "Embedded Version" })
              ] }),
              /* @__PURE__ */ t("div", { className: "font-mono font-semibold text-ha-text", children: d.version })
            ] }),
            /* @__PURE__ */ t("div", { className: "p-2.5 rounded-lg border border-ha-border bg-ha-card", children: [
              /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 text-ha-muted mb-1", children: [
                /* @__PURE__ */ t(ta, { className: "h-3.5 w-3.5 text-purple-400" }),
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
        h && /* @__PURE__ */ t("div", { className: "space-y-2 pt-1 animate-in fade-in-50", children: [
          /* @__PURE__ */ t("div", { className: "flex items-center justify-between text-xs", children: [
            /* @__PURE__ */ t("span", { className: "text-ha-muted", children: "Uploading binary to Home Assistant hub..." }),
            /* @__PURE__ */ t("span", { className: "font-mono font-semibold text-ha-primary", children: [
              p,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ t(jt, { value: p, className: "h-2" })
        ] }),
        u && /* @__PURE__ */ t("div", { className: "rounded-lg bg-rose-500/10 border border-rose-500/30 p-3 text-rose-300 text-xs flex items-center gap-2", children: [
          /* @__PURE__ */ t(ye, { className: "h-4 w-4 text-rose-400 shrink-0" }),
          /* @__PURE__ */ t("span", { children: u })
        ] }),
        f && !u && /* @__PURE__ */ t("div", { className: "rounded-lg bg-emerald-500/10 border border-emerald-500/30 p-3 text-emerald-300 text-xs flex items-center gap-2", children: [
          /* @__PURE__ */ t(re, { className: "h-4 w-4 text-emerald-400 shrink-0" }),
          /* @__PURE__ */ t("span", { children: f })
        ] })
      ] })
    }
  );
};
function Ss(e) {
  if (e.telemetry_state === "off" || e.is_online === !1)
    return "0 Hz (Dormant Sleep)";
  if (typeof e.effective_interval_s == "number" && e.effective_interval_s > 0) {
    const r = e.is_focused ? "Focused" : "Background";
    return `${e.effective_interval_s.toFixed(1)}s (${r})`;
  }
  return e.telemetry_state === "real" ? "1.0s (Real-Time)" : e.telemetry_state === "eco" ? "5.0s (Eco Background)" : "Unknown";
}
function As(e, r) {
  const a = e.telemetry, n = e.advanced_telemetry || {}, o = Kr(e.last_seen, r, {
    withDatePrefix: !1,
    fallback: e.last_seen_time || e.last_seen_formatted
  }), s = a?.static?.mfgBatch || n.mfg_batch, i = a?.static?.identityCrc || n.identity_crc, l = s && i ? `${s} (${i})` : s || i || void 0, c = a?.static?.calVrefMv ?? n.cal_vref ?? n.cal_vref_mv, d = a?.static?.adcDivider ?? n.adc_divider, m = c != null && d != null ? `${c} mV / ${d}` : c != null ? `${c} mV` : d != null ? `div ${d}` : void 0, h = a?.live?.freeHeapKb ?? n.free_heap_kb, p = a?.live?.minHeapKb ?? n.min_heap_kb, u = h != null && p != null ? `${Number(h).toFixed(0)} KB / ${Number(p).toFixed(0)} KB` : h != null ? `${Number(h).toFixed(0)} KB` : p != null ? `min ${Number(p).toFixed(0)} KB` : void 0, f = a?.live?.framingErrors ?? n.framing_errors, g = a?.live?.parityErrors ?? n.parity_errors, x = f != null || g != null ? `${f ?? 0} / ${g ?? 0}` : void 0;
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
          value: Ss(e),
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
          value: a?.static?.identitySource || n.identity_source,
          title: a?.static?.identitySource || n.identity_source
        },
        {
          label: "Hardware SKU",
          value: a?.static?.hwSku || n.hw_sku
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
          value: e.board_rev || a?.static?.boardRev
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
          format: (y) => Number(y).toFixed(2),
          status: a?.live?.powerFault ? "error" : "normal"
        },
        {
          label: "Cold Boot Voltage",
          value: a?.live?.coldVoltage,
          unit: "V",
          format: (y) => Number(y).toFixed(2)
        },
        {
          label: "Max RF Load Dip",
          value: a?.live?.voltageDipMv ?? n.voltage_dip_mv,
          unit: "mV",
          status: Number(a?.live?.voltageDipMv ?? n.voltage_dip_mv ?? 0) > 300 ? "warning" : "normal"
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
          format: (y) => Number(y).toFixed(1)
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
          label: "Cable Disconnected",
          value: a?.live?.cableDisconnected !== void 0 ? a.live.cableDisconnected ? "DISCONNECTED" : "CONNECTED" : void 0,
          status: a?.live?.cableDisconnected ? "error" : "success"
        },
        {
          label: "Polarity Reversed",
          value: a?.live?.polarityReversed !== void 0 ? a.live.polarityReversed ? "INVERTED" : "NORMAL" : void 0,
          status: a?.live?.polarityReversed ? "error" : "success"
        },
        {
          label: "Safe Recovery",
          value: a?.live?.safeRecovery !== void 0 ? a.live.safeRecovery ? `ACTIVE (${a.live.unstableBoots || 3} CRASHES)` : "INACTIVE" : void 0,
          status: a?.live?.safeRecovery ? "error" : "success"
        },
        {
          label: "Framing / Parity Errs",
          value: x,
          status: Number(f || 0) + Number(g || 0) > 0 ? "warning" : "normal"
        },
        {
          label: "Profile Mismatch",
          value: a?.live?.profileMismatch !== void 0 ? a.live.profileMismatch ? "MISMATCH" : "OK" : void 0,
          status: a?.live?.profileMismatch ? "error" : "normal"
        },
        {
          label: "HVAC Lib Version",
          value: a?.live?.hvacLibVersion || n.hvac_lib_version || n.driver_lib,
          title: a?.live?.hvacLibVersion || n.hvac_lib_version || n.driver_lib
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
const $s = {
  activity: be,
  cpu: Ae,
  zap: Rt,
  layers: Ve,
  radio: ko,
  shield: Ne
}, ka = ({
  node: e,
  onClose: r
}) => {
  const [a, n] = z(!1), o = k((l) => l.hass), s = X.useMemo(
    () => As(e, o),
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
  return /* @__PURE__ */ t("div", { className: "rounded-2xl bg-ha-card/90 backdrop-blur-md border border-white/[0.06] text-ha-text text-xs p-4 sm:p-5 space-y-4 shadow-xl animate-in fade-in-50 duration-150 select-text", children: [
    /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/[0.05]", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ t("div", { className: "p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-xs shrink-0", children: /* @__PURE__ */ t(be, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ t("div", { className: "font-semibold text-sm text-ha-text tracking-tight", children: "Hardware & Fleet Telemetry Inspector" }),
          /* @__PURE__ */ t("div", { className: "text-[11px] text-ha-muted", children: "Live hardware calibration, timing cadences & protocol state engine" })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ t(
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
        /* @__PURE__ */ t(
          E,
          {
            variant: "outline",
            size: "sm",
            onClick: i,
            className: "h-7 px-2.5 text-xs bg-ha-card-subtle/80 border border-white/[0.08] text-ha-text hover:bg-white/[0.06] rounded-lg gap-1.5 transition",
            title: "Copy full telemetry JSON payload for bug reporting and support",
            children: [
              a ? /* @__PURE__ */ t(Se, { className: "h-3.5 w-3.5 text-emerald-400" }) : /* @__PURE__ */ t(ea, { className: "h-3.5 w-3.5 text-ha-muted" }),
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
            children: /* @__PURE__ */ t(Re, { className: "h-4 w-4" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3", children: s.map((l) => {
      const c = $s[l.iconType] || be;
      return /* @__PURE__ */ t(
        "div",
        {
          className: "p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2",
          children: [
            /* @__PURE__ */ t("div", { className: "flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight", children: [
              /* @__PURE__ */ t(
                "span",
                {
                  className: T(
                    "p-1 rounded-md shrink-0",
                    l.badgeBg,
                    l.colorClass
                  ),
                  children: /* @__PURE__ */ t(c, { className: "h-3.5 w-3.5" })
                }
              ),
              /* @__PURE__ */ t("span", { children: l.title })
            ] }),
            /* @__PURE__ */ t("div", { className: "space-y-0.5", children: l.rows.map((d) => /* @__PURE__ */ t(
              Zo,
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
}, Ms = ({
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
  const m = k((_) => _.setActiveModal), h = k((_) => _.cancelFlash), p = k((_) => _.dismissRollbackAlert), u = k((_) => _.focusNode), f = k((_) => _.probeNode), [g, x] = X.useState(!1), {
    showNotice: y,
    countdown: w,
    dismissNotice: b
  } = Ot(e.ota_state, e.status_message, 5);
  X.useEffect(() => {
    if (!g) return;
    const _ = e.node_id || e.entry_id;
    return f(e.entry_id), u(_), () => {
      u(null);
    };
  }, [g, e.node_id, e.entry_id, u, f]);
  const N = Gr(e), $ = e.is_online !== !1, { hasUpdate: V } = Dt(e), S = $ && !!N.hasAlert;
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
                    children: /* @__PURE__ */ t(Vt, { className: "h-4 w-4 text-ha-muted" })
                  }
                ),
                /* @__PURE__ */ t(
                  ga,
                  {
                    isOnline: $,
                    hasUpdate: V,
                    hasError: S
                  }
                ),
                /* @__PURE__ */ t("div", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ t("div", { className: "text-sm sm:text-base font-semibold text-ha-text truncate", children: e.name || "OpenHVAC" }),
                  /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-ha-muted mt-0.5 font-mono", children: [
                    /* @__PURE__ */ t("span", { className: "text-ha-text font-sans", children: e.area || "Unassigned" }),
                    /* @__PURE__ */ t("span", { children: "•" }),
                    /* @__PURE__ */ t("span", { className: "text-ha-muted", children: [
                      e.host,
                      !$ && " (Offline)"
                    ] }),
                    e.serial_number && /* @__PURE__ */ t(H, { children: [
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
                  Q,
                  {
                    variant: "outline",
                    className: "bg-rose-500/15 text-rose-300 border-rose-500/40 text-[11px] font-semibold animate-pulse flex items-center gap-1",
                    title: `Rollback detected: reverted to ${e.rollback_alert?.reverted_slot || "previous slot"}`,
                    children: [
                      /* @__PURE__ */ t(ye, { className: "h-3 w-3 text-rose-400" }),
                      /* @__PURE__ */ t("span", { className: "hidden xs:inline", children: "Rollback" })
                    ]
                  }
                ),
                e.ota_in_progress && /* @__PURE__ */ t(
                  ss,
                  {
                    progress: e.ota_progress,
                    otaState: e.ota_state,
                    statusMessage: e.status_message
                  }
                ),
                y && !e.ota_in_progress && /* @__PURE__ */ t(xa, {}),
                e.flash_status === "verifying" && !e.ota_in_progress && !y && /* @__PURE__ */ t(Bt, { variant: "full", className: "hidden sm:inline-flex" }),
                e.identity_status && /* @__PURE__ */ t(fa, { isAuthentic: e.identity_status === "genuine_calibrated" }),
                (e.telemetry?.live?.safeRecovery || e.advanced_telemetry?.safe_recovery) && /* @__PURE__ */ t(
                  Q,
                  {
                    variant: "outline",
                    className: "bg-amber-500/15 text-amber-300 border-amber-500/40 text-[11px] font-medium flex items-center gap-1.5 animate-pulse",
                    title: "Safe Recovery: HVAC bus isolated due to repeated crashes",
                    children: [
                      /* @__PURE__ */ t(oa, { className: "h-3 w-3 text-amber-400" }),
                      /* @__PURE__ */ t("span", { children: "Safe Recovery" })
                    ]
                  }
                ),
                /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    onClick: (_) => {
                      _.stopPropagation(), !g && !r && i(e.node_id), x(!g);
                    },
                    className: `p-1.5 rounded-lg border transition ${g ? "bg-amber-500/20 text-amber-300 border-amber-500/50" : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-border/40 hover:text-ha-text"}`,
                    title: "Toggle Live Hardware & Telemetry Inspector",
                    children: /* @__PURE__ */ t(be, { className: "h-4 w-4" })
                  }
                )
              ] })
            ]
          }
        ),
        r && /* @__PURE__ */ t("div", { className: "p-3.5 sm:p-5 pt-3 border-t border-ha-border bg-ha-bg/60 space-y-4 sm:space-y-5 overflow-visible animate-in fade-in-50 duration-150", children: [
          y && /* @__PURE__ */ t(
            ya,
            {
              statusMessage: e.status_message,
              countdown: w,
              onDismiss: b
            }
          ),
          (e.has_rollback_alert || e.rollback_alert?.active) && /* @__PURE__ */ t(
            wa,
            {
              attemptedVersion: e.rollback_alert?.attempted_version,
              revertedSlot: e.rollback_alert?.reverted_slot,
              reason: e.rollback_alert?.reason,
              onInspect: () => x(!0),
              onDismiss: () => p(e.node_id)
            }
          ),
          (e.telemetry?.live?.safeRecovery || e.advanced_telemetry?.safe_recovery) && /* @__PURE__ */ t(
            Be,
            {
              variant: "warning",
              icon: /* @__PURE__ */ t(Pe, { className: "h-5 w-5 text-amber-400 shrink-0 mt-0.5" }),
              title: "Safe Recovery Mode Active",
              description: /* @__PURE__ */ t("span", { children: [
                "HVAC serial bus communication is halted to isolate the equipment after",
                " ",
                e.telemetry?.live?.unstableBoots || e.advanced_telemetry?.unstable_boots || "3",
                " ",
                "consecutive software crashes (",
                e.advanced_telemetry?.reset_reason || "Panic",
                "). Wi-Fi and OTA management remain online for diagnosis. Safe Recovery will self-heal after 30 seconds of stable runtime."
              ] }),
              actions: /* @__PURE__ */ t(
                E,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (_) => {
                    _.stopPropagation(), x(!0);
                  },
                  className: "border-amber-500/40 bg-amber-950/40 text-amber-200 hover:bg-amber-900/60 hover:text-white shrink-0 h-8 px-2.5 text-xs",
                  children: "Inspect Diagnostics"
                }
              )
            }
          ),
          /* @__PURE__ */ t(
            ia,
            {
              isOnline: $,
              lastSeen: e.last_seen,
              lastSeenFormatted: e.last_seen_formatted,
              children: [
                /* @__PURE__ */ t("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-ha-border", children: [
                  /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-2 sm:flex sm:items-center sm:gap-2.5 w-full sm:w-auto", children: [
                    /* @__PURE__ */ t(
                      E,
                      {
                        variant: "outline",
                        size: "sm",
                        onClick: (_) => {
                          _.stopPropagation(), m("restart", e);
                        },
                        className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
                        children: [
                          /* @__PURE__ */ t(aa, { className: "h-4 w-4 text-amber-400 shrink-0" }),
                          /* @__PURE__ */ t("span", { className: "truncate", children: "Restart" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ t(
                      E,
                      {
                        variant: "outline",
                        size: "sm",
                        onClick: (_) => {
                          _.stopPropagation(), m("rollback", e);
                        },
                        className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
                        children: [
                          /* @__PURE__ */ t(xo, { className: "h-4 w-4 text-sky-400 shrink-0" }),
                          /* @__PURE__ */ t("span", { className: "truncate", children: "Slot Rollback" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ t(
                      E,
                      {
                        variant: "outline",
                        size: "sm",
                        onClick: (_) => {
                          _.stopPropagation(), m("changelog", e, n);
                        },
                        className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2 allow-offline",
                        children: [
                          /* @__PURE__ */ t($e, { className: "h-4 w-4 text-ha-muted shrink-0" }),
                          /* @__PURE__ */ t("span", { className: "truncate", children: "Changelog" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ t(
                      E,
                      {
                        variant: "outline",
                        size: "sm",
                        onClick: (_) => {
                          _.stopPropagation(), m("terminal", e);
                        },
                        className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
                        title: "Open live on-demand diagnostic stream and bus sniffer",
                        children: [
                          /* @__PURE__ */ t(_t, { className: "h-4 w-4 text-emerald-400 shrink-0" }),
                          /* @__PURE__ */ t("span", { className: "truncate", children: "Live Terminal" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ t(
                      E,
                      {
                        variant: "outline",
                        size: "sm",
                        onClick: (_) => {
                          _.stopPropagation(), m("manual_ota", e);
                        },
                        className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
                        title: "Upload and flash a custom or local .bin / .ota.bin image directly over LAN",
                        children: [
                          /* @__PURE__ */ t(vt, { className: "h-4 w-4 text-purple-400 shrink-0" }),
                          /* @__PURE__ */ t("span", { className: "truncate", children: "Manual Flash" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ t(
                      E,
                      {
                        variant: "outline",
                        size: "sm",
                        onClick: (_) => {
                          _.stopPropagation(), m("settings", e);
                        },
                        className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
                        title: "Configure controller settings, debug mode, and installation metadata",
                        children: [
                          /* @__PURE__ */ t(na, { className: "h-4 w-4 text-sky-400 shrink-0" }),
                          /* @__PURE__ */ t("span", { className: "truncate", children: "Settings" })
                        ]
                      }
                    )
                  ] }),
                  e.ota_in_progress && /* @__PURE__ */ t(
                    E,
                    {
                      variant: "destructive",
                      size: "sm",
                      onClick: (_) => {
                        _.stopPropagation(), h(e.entry_id);
                      },
                      className: "h-10 sm:h-9 px-3 text-xs sm:text-sm bg-rose-600/20 text-rose-300 border border-rose-500/30 hover:bg-rose-600/40 flex items-center justify-center gap-1.5 w-full sm:w-auto",
                      children: [
                        /* @__PURE__ */ t(Wn, { className: "h-4 w-4" }),
                        /* @__PURE__ */ t("span", { children: "Cancel OTA" })
                      ]
                    }
                  )
                ] }),
                g && /* @__PURE__ */ t(
                  ka,
                  {
                    node: e,
                    onClose: () => x(!1)
                  }
                ),
                /* @__PURE__ */ t(ds, { node: e }),
                /* @__PURE__ */ t("div", { className: "pt-3 border-t border-ha-border overflow-visible", children: /* @__PURE__ */ t(
                  _a,
                  {
                    id: e.node_id,
                    currentBrand: e.brand,
                    currentVersion: e.installed_version,
                    latestVersion: e.latest_version,
                    availableBrands: e.available_brands || (e.brand ? [e.brand] : []),
                    availableBrandDescriptors: e.available_brand_descriptors,
                    availableVersions: e.available_versions || (e.installed_version ? [e.installed_version] : []),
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
                    onBrandChange: (_) => l(e.node_id, _),
                    onVersionChange: (_) => c(e.node_id, _),
                    onFlash: () => d(e),
                    onViewChangelog: (_) => m("changelog", e, _)
                  }
                ) })
              ]
            }
          )
        ] })
      ]
    }
  );
}, Fs = ({ candidates: e }) => {
  const r = k((l) => l.adoptCandidate), [a, n] = z(null), [o, s] = z(/* @__PURE__ */ new Set());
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
      Be,
      {
        variant: "warning",
        icon: /* @__PURE__ */ t("div", { className: "p-2 rounded-lg bg-amber-500/20 text-amber-400", children: /* @__PURE__ */ t(Rt, { className: "h-4 w-4" }) }),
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
          E,
          {
            size: "sm",
            disabled: c || d,
            onClick: () => i(l),
            className: "text-xs bg-amber-600 hover:bg-amber-500 text-white shrink-0 font-medium flex items-center gap-1.5",
            children: [
              c ? /* @__PURE__ */ t(ee, { className: "h-3.5 w-3.5 animate-spin" }) : d ? /* @__PURE__ */ t(Se, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
              /* @__PURE__ */ t("span", { children: d ? "Adopted" : c ? "Adopting..." : "Adopt into LinkerLabs" })
            ]
          }
        )
      },
      l.entry_id
    );
  }) });
}, hr = ({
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
  onConfirm: m
}) => {
  const [h, p] = z(!1), [u, f] = z(!1), g = () => {
    h || (f(!1), r());
  };
  return /* @__PURE__ */ t(
    He,
    {
      open: e,
      onOpenChange: g,
      size: "sm",
      icon: o,
      iconClassName: s,
      title: a,
      subtitle: n,
      footer: /* @__PURE__ */ t("div", { className: "flex items-center justify-end gap-2 w-full", children: [
        /* @__PURE__ */ t(
          E,
          {
            variant: "outline",
            size: "sm",
            disabled: h,
            onClick: g,
            className: "text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ t(
          E,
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
              h ? /* @__PURE__ */ t(ee, { className: "h-3.5 w-3.5 animate-spin" }) : u ? /* @__PURE__ */ t(Se, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
              /* @__PURE__ */ t("span", { children: u ? c : h ? l : i })
            ]
          }
        )
      ] })
    }
  );
};
var Ts = { "": ["<em>", "</em>"], _: ["<strong>", "</strong>"], "*": ["<strong>", "</strong>"], "~": ["<s>", "</s>"], "\n": ["<br />"], " ": ["<br />"], "-": ["<hr />"] };
function pr(e) {
  return e.replace(RegExp("^" + (e.match(/^(\t| )+/) || "")[0], "gm"), "");
}
function Te(e) {
  return (e + "").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function kt(e, r) {
  var a, n, o, s, i, l = /((?:^|\n+)(?:\n---+|\* \*(?: \*)+)\n)|(?:^``` *(\w*)\n([\s\S]*?)\n```$)|((?:(?:^|\n+)(?:\t|  {2,}).+)+\n*)|((?:(?:^|\n)([>*+-]|\d+\.)\s+.*)+)|(?:!\[([^\]]*?)\]\(([^)]+?)\))|(\[)|(\](?:\(([^)]+?)\))?)|(?:(?:^|\n+)([^\s].*)\n(-{3,}|={3,})(?:\n+|$))|(?:(?:^|\n+)(#{1,6})\s*(.+)(?:\n+|$))|(?:`([^`].*?)`)|(  \n\n*|\n{2,}|__|\*\*|[_*]|~~)/gm, c = [], d = "", m = r || {}, h = 0;
  function p(f) {
    var g = Ts[f[1] || ""], x = c[c.length - 1] == f;
    return g ? g[1] ? (x ? c.pop() : c.push(f), g[0 | x]) : g[0] : f;
  }
  function u() {
    for (var f = ""; c.length; ) f += p(c[c.length - 1]);
    return f;
  }
  for (e = e.replace(/^\[(.+?)\]:\s*(.+)$/gm, function(f, g, x) {
    return m[g.toLowerCase()] = x, "";
  }).replace(/^\n+|\n+$/g, ""); o = l.exec(e); ) n = e.substring(h, o.index), h = l.lastIndex, a = o[0], n.match(/[^\\](\\\\)*\\$/) || ((i = o[3] || o[4]) ? a = '<pre class="code ' + (o[4] ? "poetry" : o[2].toLowerCase()) + '"><code' + (o[2] ? ' class="language-' + o[2].toLowerCase() + '"' : "") + ">" + pr(Te(i).replace(/^\n+|\n+$/g, "")) + "</code></pre>" : (i = o[6]) ? (i.match(/\./) && (o[5] = o[5].replace(/^\d+/gm, "")), s = kt(pr(o[5].replace(/^\s*[>*+.-]/gm, ""))), i == ">" ? i = "blockquote" : (i = i.match(/\./) ? "ol" : "ul", s = s.replace(/^(.*)(\n|$)/gm, "<li>$1</li>")), a = "<" + i + ">" + s + "</" + i + ">") : o[8] ? a = '<img src="' + Te(o[8]) + '" alt="' + Te(o[7]) + '">' : o[10] ? (d = d.replace("<a>", '<a href="' + Te(o[11] || m[n.toLowerCase()]) + '">'), a = u() + "</a>") : o[9] ? a = "<a>" : o[12] || o[14] ? a = "<" + (i = "h" + (o[14] ? o[14].length : o[13] > "=" ? 1 : 2)) + ">" + kt(o[12] || o[15], m) + "</" + i + ">" : o[16] ? a = "<code>" + Te(o[16]) + "</code>" : (o[17] || o[1]) && (a = p(o[17] || "--"))), d += n, d += a;
  return (d + e.substring(h) + u()).replace(/^\n+|\n+$/g, "");
}
const Na = K(
  ({
    checked: e = !1,
    onCheckedChange: r,
    disabled: a = !1,
    id: n,
    size: o = "default",
    activeColorClass: s = "bg-ha-primary border-ha-primary",
    className: i,
    "aria-label": l
  }, c) => {
    const d = () => {
      a || r?.(!e);
    }, m = (p) => {
      a || (p.key === " " || p.key === "Enter") && (p.preventDefault(), r?.(!e));
    }, h = o === "sm";
    return /* @__PURE__ */ t(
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
        className: T(
          "peer relative inline-flex shrink-0 cursor-pointer items-center rounded-full border transition-colors select-none",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-ha-primary focus-visible:ring-offset-1 focus-visible:ring-offset-ha-card",
          h ? "h-4 w-7 border-transparent" : "h-5 w-9 border-transparent",
          e ? s : "bg-ha-card-subtle border-ha-border hover:border-ha-border/80",
          a && "cursor-not-allowed opacity-50",
          i
        ),
        children: /* @__PURE__ */ t(
          "span",
          {
            className: T(
              "pointer-events-none block rounded-full bg-white shadow-sm ring-0 transition-transform duration-150 ease-in-out",
              h ? T("h-3 w-3", e ? "translate-x-3.5" : "translate-x-0.5") : T("h-4 w-4", e ? "translate-x-4.5" : "translate-x-0.5")
            )
          }
        )
      }
    );
  }
);
Na.displayName = "Switch";
const Ye = K(
  ({
    checked: e = !1,
    onCheckedChange: r,
    disabled: a = !1,
    id: n,
    label: o,
    description: s,
    className: i,
    boxClassName: l,
    "aria-label": c
  }, d) => {
    const m = () => {
      a || r?.(!e);
    }, p = /* @__PURE__ */ t(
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
          a || (u.key === " " || u.key === "Enter") && (u.preventDefault(), r?.(!e));
        },
        className: T(
          "h-4 w-4 shrink-0 rounded border transition-colors select-none",
          "flex items-center justify-center cursor-pointer",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-ha-primary focus-visible:ring-offset-1 focus-visible:ring-offset-ha-card",
          e ? "bg-ha-primary border-ha-primary text-white shadow-xs" : "bg-ha-card border-ha-border text-transparent hover:border-ha-border/90",
          a && "cursor-not-allowed opacity-50 border-ha-border bg-ha-card-subtle",
          l
        ),
        children: /* @__PURE__ */ t(
          Se,
          {
            className: T(
              "h-3 w-3 stroke-[3] transition-transform duration-100",
              e ? "scale-100 opacity-100" : "scale-50 opacity-0"
            )
          }
        )
      }
    );
    return !o && !s ? p : /* @__PURE__ */ t(
      "div",
      {
        onClick: m,
        className: T(
          "flex items-start gap-2.5 select-none",
          a ? "cursor-not-allowed opacity-60" : "cursor-pointer",
          i
        ),
        children: [
          /* @__PURE__ */ t("div", { className: "pt-0.5", children: p }),
          /* @__PURE__ */ t("div", { className: "space-y-0.5", children: [
            o && /* @__PURE__ */ t("label", { className: "text-xs font-medium text-ha-text leading-tight block cursor-pointer", children: o }),
            s && /* @__PURE__ */ t("p", { className: "text-[11px] text-ha-muted leading-relaxed block", children: s })
          ] })
        ]
      }
    );
  }
);
Ye.displayName = "Checkbox";
const Ds = ({
  open: e,
  onClose: r,
  node: a
}) => {
  const n = k((v) => v.hass), o = k(
    (v) => a ? !!v.isTogglingVerboseDebug[a.entry_id] : !1
  ), s = k((v) => v.setVerboseDebug), i = k((v) => v.saveNodeMetadata);
  k((v) => v.requestDiagnostics);
  const [l, c] = z("responsive"), [d, m] = z(!0), [h, p] = z(!1), [u, f] = z(!1), [g, x] = z(""), [y, w] = z(""), [b, N] = z(""), [$, V] = z(""), [S, _] = z(!1), [B, A] = z(!1), [D, C] = z(null);
  if (G(() => {
    a && (x(a.indoor_model || ""), w(a.outdoor_model || ""), N(a.location_tag || ""), V(a.custom_notes || ""), C(null), A(!1));
  }, [a, e]), !e || !a) return null;
  const M = async (v) => {
    if (a.is_online)
      try {
        await s(a.entry_id, v);
      } catch (F) {
        C(F?.message || "Failed to toggle debug logging.");
      }
  }, Y = async () => {
    _(!0), C(null), A(!1);
    try {
      const v = await i(a.entry_id, {
        indoor_model: g.trim(),
        outdoor_model: y.trim(),
        location_tag: b.trim(),
        custom_notes: $.trim()
      });
      if (n)
        try {
          await q(n, {
            type: "linkerlabs/firmware/set_hvac_polarity",
            entry_id: a.entry_id,
            inv_rx: h,
            inv_tx: u
          });
        } catch {
        }
      v ? (A(!0), setTimeout(() => {
        A(!1), r();
      }, 1200)) : C("Failed to save configuration to Home Assistant backend.");
    } catch (v) {
      C(v?.message || "An unexpected error occurred while saving.");
    } finally {
      _(!1);
    }
  };
  return /* @__PURE__ */ t(
    He,
    {
      open: e,
      onOpenChange: r,
      size: "lg",
      icon: /* @__PURE__ */ t(na, { className: "h-5 w-5 text-sky-400" }),
      title: `Controller Settings (${a.mac_suffix})`,
      subtitle: `${a.name || "OpenHVAC Controller"} • IP: ${a.host || "Unknown"}`,
      badge: /* @__PURE__ */ t("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-ha-card-subtle text-ha-text border border-ha-border", children: a.brand ? a.brand.toUpperCase() : "UNASSIGNED" }),
      footer: /* @__PURE__ */ t("div", { className: "w-full flex flex-col sm:flex-row items-center justify-between gap-3", children: [
        /* @__PURE__ */ t("div", { className: "text-xs min-h-5 flex items-center", children: [
          B && /* @__PURE__ */ t("span", { className: "text-emerald-400 flex items-center gap-1.5 font-medium animate-in fade-in", children: [
            /* @__PURE__ */ t(re, { className: "h-4 w-4" }),
            "Settings saved permanently to Home Assistant host."
          ] }),
          D && /* @__PURE__ */ t("span", { className: "text-rose-400 flex items-center gap-1.5 font-medium animate-in fade-in", children: [
            /* @__PURE__ */ t(Lt, { className: "h-4 w-4 shrink-0" }),
            D
          ] })
        ] }),
        /* @__PURE__ */ t("div", { className: "flex items-center gap-2 self-end sm:self-center", children: [
          /* @__PURE__ */ t(
            E,
            {
              variant: "outline",
              size: "sm",
              disabled: S,
              onClick: r,
              className: "border-ha-border bg-ha-card text-ha-muted hover:text-ha-text",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ t(
            E,
            {
              size: "sm",
              isLoading: S,
              loadingText: "Saving...",
              onClick: Y,
              leftIcon: /* @__PURE__ */ t(Mo, { className: "h-4 w-4" }),
              className: "bg-ha-primary hover:bg-sky-500 text-white font-medium",
              children: "Save Settings"
            }
          )
        ] })
      ] }),
      children: /* @__PURE__ */ t("div", { className: "space-y-6 py-2 select-text", children: [
        /* @__PURE__ */ t("div", { className: "space-y-1", children: [
          /* @__PURE__ */ t("div", { className: "flex items-center gap-2 pb-2 border-b border-ha-border", children: [
            /* @__PURE__ */ t(be, { className: "h-4 w-4 text-sky-400" }),
            /* @__PURE__ */ t("h3", { className: "text-xs font-semibold text-ha-text uppercase tracking-wider", children: "Telemetry & Protocol Diagnostics" })
          ] }),
          /* @__PURE__ */ t(
            Fe,
            {
              icon: /* @__PURE__ */ t(Ae, { className: "h-4 w-4 text-amber-400" }),
              title: "Verbose Protocol Debugging",
              description: "Stream raw UART packet frames, byte dumps, and internal state transitions over TCP port 8888. Automatically reverts to OFF when panel closes.",
              badge: a.is_verbose_debug ? /* @__PURE__ */ t("span", { className: "text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1", children: [
                /* @__PURE__ */ t("span", { className: "h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" }),
                "Active"
              ] }) : void 0,
              children: /* @__PURE__ */ t(
                Na,
                {
                  checked: !!a.is_verbose_debug,
                  disabled: o || a.is_online === !1,
                  activeColorClass: "bg-amber-500 border-amber-500",
                  onCheckedChange: M,
                  "aria-label": "Toggle Verbose Protocol Debugging"
                }
              )
            }
          ),
          /* @__PURE__ */ t(
            Fe,
            {
              icon: /* @__PURE__ */ t(Bo, { className: "h-4 w-4 text-sky-400" }),
              title: "Telemetry Stream Cadence",
              description: "Sampling frequency for live HVAC temperatures, power rails, and silicon diagnostics.",
              children: /* @__PURE__ */ t("div", { className: "w-56", children: /* @__PURE__ */ t(Ht, { value: l, onValueChange: c, children: [
                /* @__PURE__ */ t(nt, { className: "h-8 text-xs bg-ha-bg", children: /* @__PURE__ */ t(Et, { placeholder: "Select mode" }) }),
                /* @__PURE__ */ t(ot, { children: [
                  /* @__PURE__ */ t(fe, { value: "responsive", children: "Responsive (1.0s focused / 15s fleet)" }),
                  /* @__PURE__ */ t(fe, { value: "balanced", children: "Balanced (2.0s focused / 20s fleet)" }),
                  /* @__PURE__ */ t(fe, { value: "eco", children: "Eco Mode (5.0s focused / 30s fleet)" })
                ] })
              ] }) })
            }
          ),
          /* @__PURE__ */ t(
            Fe,
            {
              icon: /* @__PURE__ */ t(Ao, { className: "h-4 w-4 text-emerald-400" }),
              title: "Auto-Query On Expansion",
              description: "Automatically trigger on-demand hardware diagnostics when expanding this controller card.",
              noBorder: !0,
              children: /* @__PURE__ */ t(
                Ye,
                {
                  checked: d,
                  onCheckedChange: m,
                  "aria-label": "Toggle Auto-Query On Expansion"
                }
              )
            }
          )
        ] }),
        /* @__PURE__ */ t("div", { className: "space-y-1", children: [
          /* @__PURE__ */ t("div", { className: "flex items-center gap-2 pb-2 border-b border-ha-border", children: [
            /* @__PURE__ */ t(ta, { className: "h-4 w-4 text-purple-400" }),
            /* @__PURE__ */ t("h3", { className: "text-xs font-semibold text-ha-text uppercase tracking-wider", children: "HVAC Bus Signal & Polarity" })
          ] }),
          /* @__PURE__ */ t(
            Fe,
            {
              title: "Invert UART RX Signal",
              description: "Invert receiver logic levels (active-low vs active-high). Required for optocoupler-isolated CN105/S21 adapter boards.",
              children: /* @__PURE__ */ t(
                Ye,
                {
                  checked: h,
                  onCheckedChange: p,
                  "aria-label": "Invert UART RX Signal"
                }
              )
            }
          ),
          /* @__PURE__ */ t(
            Fe,
            {
              title: "Invert UART TX Signal",
              description: "Invert transmitter logic levels. Leave unchecked for standard direct 3.3V UART connections.",
              noBorder: !0,
              children: /* @__PURE__ */ t(
                Ye,
                {
                  checked: u,
                  onCheckedChange: f,
                  "aria-label": "Invert UART TX Signal"
                }
              )
            }
          )
        ] }),
        /* @__PURE__ */ t("div", { className: "space-y-3", children: [
          /* @__PURE__ */ t("div", { className: "flex items-center gap-2 pb-2 border-b border-ha-border", children: [
            /* @__PURE__ */ t($e, { className: "h-4 w-4 text-sky-400" }),
            /* @__PURE__ */ t("h3", { className: "text-xs font-semibold text-ha-text uppercase tracking-wider", children: "Physical Installation & Field Notes" })
          ] }),
          /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3", children: [
            /* @__PURE__ */ t("div", { className: "space-y-1", children: [
              /* @__PURE__ */ t("label", { className: "text-[11px] font-medium text-ha-muted block", children: "Indoor Unit Model" }),
              /* @__PURE__ */ t(
                "input",
                {
                  type: "text",
                  value: g,
                  onChange: (v) => x(v.target.value),
                  placeholder: "e.g. MSZ-AP25VGK",
                  className: "w-full px-2.5 py-1.5 rounded-lg bg-ha-bg border border-ha-border text-ha-text text-xs focus:outline-none focus:border-ha-primary transition-colors"
                }
              )
            ] }),
            /* @__PURE__ */ t("div", { className: "space-y-1", children: [
              /* @__PURE__ */ t("label", { className: "text-[11px] font-medium text-ha-muted block", children: "Outdoor Condenser Model" }),
              /* @__PURE__ */ t(
                "input",
                {
                  type: "text",
                  value: y,
                  onChange: (v) => w(v.target.value),
                  placeholder: "e.g. MUZ-AP25VG",
                  className: "w-full px-2.5 py-1.5 rounded-lg bg-ha-bg border border-ha-border text-ha-text text-xs focus:outline-none focus:border-ha-primary transition-colors"
                }
              )
            ] }),
            /* @__PURE__ */ t("div", { className: "space-y-1", children: [
              /* @__PURE__ */ t("label", { className: "text-[11px] font-medium text-ha-muted block", children: "Location / Breaker Tag" }),
              /* @__PURE__ */ t(
                "input",
                {
                  type: "text",
                  value: b,
                  onChange: (v) => N(v.target.value),
                  placeholder: "e.g. Server Room / Circuit 14",
                  className: "w-full px-2.5 py-1.5 rounded-lg bg-ha-bg border border-ha-border text-ha-text text-xs focus:outline-none focus:border-ha-primary transition-colors"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "space-y-1", children: [
            /* @__PURE__ */ t("label", { className: "text-[11px] font-medium text-ha-muted block", children: "Technician Field & Maintenance Notes" }),
            /* @__PURE__ */ t(
              "textarea",
              {
                value: $,
                onChange: (v) => V(v.target.value),
                placeholder: "Record installation dates, refrigerant line checks, wiring revisions, or maintenance logs...",
                rows: 3,
                className: "w-full px-2.5 py-2 rounded-lg bg-ha-bg border border-ha-border text-ha-text text-xs focus:outline-none focus:border-ha-primary transition-colors"
              }
            )
          ] })
        ] })
      ] })
    }
  );
}, Vs = () => {
  const e = k((x) => x.activeModal), r = k((x) => x.setActiveModal), a = k((x) => x.restartNode), n = k((x) => x.rollbackNode), o = k((x) => x.getReleaseNotes), s = k((x) => x.selectedBrands), i = k((x) => x.selectedVersions), [l, c] = z(!1), [d, m] = z(null), h = e.node, p = e.type !== null && h !== null, u = e.targetVersion || (h ? i[h.node_id] : void 0) || h?.latest_version || h?.installed_version, f = J(() => d ? kt(d) : "", [d]);
  G(() => {
    if (e.type === "changelog" && h) {
      c(!0);
      const x = e.targetVersion || i[h.node_id] || h.latest_version || h.installed_version || "", y = s[h.node_id] || h.brand || "";
      x && y ? o(x, y).then((w) => {
        m(
          w || "No release notes available for this version."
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
    r(null);
  };
  return !p || !h ? null : /* @__PURE__ */ t(H, { children: [
    /* @__PURE__ */ t(
      hr,
      {
        open: e.type === "restart",
        onClose: g,
        icon: /* @__PURE__ */ t(aa, { className: "h-5 w-5" }),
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
      hr,
      {
        open: e.type === "rollback",
        onClose: g,
        icon: /* @__PURE__ */ t(Pe, { className: "h-5 w-5" }),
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
    e.type === "changelog" && /* @__PURE__ */ t(
      He,
      {
        open: !0,
        onOpenChange: g,
        size: "lg",
        icon: /* @__PURE__ */ t($e, { className: "h-5 w-5 text-sky-400" }),
        title: "Firmware Changelog",
        badge: u ? /* @__PURE__ */ t("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-400 border border-sky-500/30 font-medium", children: u }) : void 0,
        subtitle: "Official release notes and differential update summary from GitHub Releases.",
        footer: /* @__PURE__ */ t(
          E,
          {
            variant: "outline",
            size: "sm",
            onClick: g,
            className: "text-xs border-ha-border bg-ha-card text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle",
            children: "Close"
          }
        ),
        children: /* @__PURE__ */ t("div", { className: "prose-ha p-3 sm:p-4 rounded-lg bg-ha-bg border border-ha-border select-text shadow-inner", children: l ? /* @__PURE__ */ t("div", { className: "flex items-center justify-center p-8 gap-2 text-ha-muted", children: [
          /* @__PURE__ */ t(ee, { className: "h-4 w-4 animate-spin text-sky-400" }),
          /* @__PURE__ */ t("span", { children: "Loading release notes..." })
        ] }) : d ? /* @__PURE__ */ t("div", { dangerouslySetInnerHTML: { __html: f } }) : /* @__PURE__ */ t("span", { className: "text-ha-muted italic", children: "No release notes available for this version." }) })
      }
    ),
    /* @__PURE__ */ t(
      Cs,
      {
        open: e.type === "manual_ota",
        onClose: g,
        node: h
      }
    ),
    /* @__PURE__ */ t(
      Ds,
      {
        open: e.type === "settings",
        onClose: g,
        node: h
      }
    )
  ] });
};
function Ls(e = /* @__PURE__ */ new Date()) {
  const r = (a, n = 2) => String(a).padStart(n, "0");
  return `${r(e.getHours())}:${r(e.getMinutes())}:${r(e.getSeconds())}.${r(e.getMilliseconds(), 3)}`;
}
const Ps = () => {
  const { activeModal: e, setActiveModal: r, subscribeTerminal: a, sendTerminalData: n } = k(), o = e.type === "terminal" ? e.node : null, s = e.type === "terminal" && o !== null, [i, l] = z([]), [c, d] = z("connecting"), [m, h] = z(""), [p, u] = z(!0), [f, g] = z(!1), [x, y] = z(""), [w, b] = z(!1), N = ce(null);
  G(() => {
    if (!s || !o) return;
    l([]), d("connecting"), h("");
    let A, D = !0;
    return a(
      o.entry_id,
      (C) => {
        D && l((M) => [...M.slice(-499), C]);
      },
      (C) => {
        D && l(C);
      },
      (C, M) => {
        D && (d(C), M && h(M));
      }
    ).then((C) => {
      D ? A = C : C();
    }), () => {
      D = !1, A && A();
    };
  }, [s, o, a]), G(() => {
    p && N.current && (N.current.scrollTop = N.current.scrollHeight);
  }, [i, p]);
  const $ = () => {
    if (!N.current) return;
    const { scrollTop: A, scrollHeight: D, clientHeight: C } = N.current, M = D - A - C < 40;
    M !== p && u(M);
  }, V = () => {
    r(null);
  }, S = () => {
    if (i.length === 0) return;
    const A = i.map((D) => `[${D.timestamp}] ${D.text}`).join(`
`);
    navigator.clipboard.writeText(A), g(!0), setTimeout(() => g(!1), 2e3);
  }, _ = () => {
    l([]);
  }, B = _e(
    async (A) => {
      const D = (A ?? x).trim();
      if (!(!D || !o || w)) {
        b(!0);
        try {
          const C = Ls();
          l((M) => [
            ...M.slice(-499),
            { timestamp: C, text: `> ${D}`, level: "tx" }
          ]), await n(o.entry_id, D), A || y("");
        } finally {
          b(!1);
        }
      }
    },
    [x, o, w, n]
  );
  return !s || !o ? null : /* @__PURE__ */ t(
    He,
    {
      open: !0,
      onOpenChange: V,
      size: "xl",
      icon: /* @__PURE__ */ t(_t, { className: "h-5 w-5" }),
      iconClassName: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      title: /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ t("span", { children: "Diagnostic Stream" }),
        /* @__PURE__ */ t("span", { className: "font-mono text-xs font-normal text-ha-muted hidden sm:inline", children: [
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
      headerActions: /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-mono border border-ha-border bg-ha-card-subtle", children: [
          c === "connected" && /* @__PURE__ */ t(H, { children: [
            /* @__PURE__ */ t("span", { className: "relative flex h-2 w-2", children: [
              /* @__PURE__ */ t("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }),
              /* @__PURE__ */ t("span", { className: "relative inline-flex rounded-full h-2 w-2 bg-emerald-500" })
            ] }),
            /* @__PURE__ */ t("span", { className: "text-emerald-400 text-[11px] sm:text-xs", children: "Online" })
          ] }),
          (c === "connecting" || c === "reconnecting") && /* @__PURE__ */ t(H, { children: [
            /* @__PURE__ */ t(ee, { className: "h-3 w-3 animate-spin text-amber-400" }),
            /* @__PURE__ */ t("span", { className: "text-amber-400 capitalize text-[11px] sm:text-xs", children: [
              c,
              "..."
            ] })
          ] }),
          c === "disconnected" && /* @__PURE__ */ t(H, { children: [
            /* @__PURE__ */ t(cr, { className: "h-2 w-2 text-ha-muted" }),
            /* @__PURE__ */ t("span", { className: "text-ha-muted text-[11px] sm:text-xs", children: "Disconnected" })
          ] }),
          c === "error" && /* @__PURE__ */ t(H, { children: [
            /* @__PURE__ */ t(cr, { className: "h-2 w-2 text-rose-500" }),
            /* @__PURE__ */ t("span", { className: "text-rose-400 text-[11px] sm:text-xs", title: m, children: "Error" })
          ] })
        ] }),
        /* @__PURE__ */ t(
          E,
          {
            variant: "outline",
            size: "sm",
            onClick: S,
            disabled: i.length === 0,
            className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1.5",
            title: "Copy console logs to clipboard",
            children: f ? /* @__PURE__ */ t(H, { children: [
              /* @__PURE__ */ t(Se, { className: "h-3.5 w-3.5 text-emerald-400" }),
              /* @__PURE__ */ t("span", { className: "text-emerald-400 hidden sm:inline", children: "Copied" })
            ] }) : /* @__PURE__ */ t(H, { children: [
              /* @__PURE__ */ t(ea, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ t("span", { className: "hidden sm:inline", children: "Copy" })
            ] })
          }
        ),
        /* @__PURE__ */ t(
          E,
          {
            variant: "outline",
            size: "sm",
            onClick: _,
            disabled: i.length === 0,
            className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1.5",
            title: "Clear terminal buffer",
            children: [
              /* @__PURE__ */ t(Oo, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ t("span", { className: "hidden sm:inline", children: "Clear" })
            ]
          }
        ),
        /* @__PURE__ */ t(
          E,
          {
            variant: "outline",
            size: "sm",
            onClick: () => u((A) => !A),
            className: `h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1.5 ${p ? "bg-ha-card-subtle text-sky-400 border-sky-500/30" : "bg-ha-card text-ha-muted hover:bg-ha-card-subtle hover:text-ha-text"}`,
            title: "Toggle sticky auto-scroll",
            children: [
              /* @__PURE__ */ t(In, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ t("span", { className: "hidden sm:inline", children: p ? "Follow ON" : "Follow OFF" })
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
              onClick: () => B("status"),
              className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/40 text-ha-text border border-ha-border font-mono text-[11px] transition-colors",
              children: "status"
            }
          ),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => B("reboot"),
              className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/40 text-ha-text border border-ha-border font-mono text-[11px] transition-colors",
              children: "reboot"
            }
          ),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => B("info"),
              className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/40 text-ha-text border border-ha-border font-mono text-[11px] transition-colors",
              children: "info"
            }
          )
        ] }),
        /* @__PURE__ */ t(
          "form",
          {
            onSubmit: (A) => {
              A.preventDefault(), B();
            },
            className: "flex items-center gap-2",
            children: [
              /* @__PURE__ */ t("div", { className: "relative flex-1 min-w-0", children: [
                /* @__PURE__ */ t("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-ha-muted font-mono text-sm select-none", children: ">" }),
                /* @__PURE__ */ t(
                  "input",
                  {
                    type: "text",
                    value: x,
                    onChange: (A) => y(A.target.value),
                    placeholder: "Type command (e.g. status) and press Enter...",
                    disabled: c !== "connected" || w,
                    className: "w-full pl-7 pr-3 py-2 bg-ha-bg border border-ha-border rounded-lg text-xs font-mono text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-ha-primary focus:ring-1 focus:ring-ha-primary/30 disabled:opacity-50"
                  }
                )
              ] }),
              /* @__PURE__ */ t(
                E,
                {
                  type: "submit",
                  size: "sm",
                  disabled: c !== "connected" || !x.trim() || w,
                  className: "h-9 px-3 sm:px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium rounded-lg shrink-0 flex items-center gap-1.5",
                  children: [
                    w ? /* @__PURE__ */ t(ee, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ t(Vo, { className: "h-3.5 w-3.5" }),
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
          onScroll: $,
          className: "my-1 sm:my-2 flex-1 overflow-y-auto max-h-[50vh] sm:max-h-[58vh] min-h-[220px] sm:min-h-[340px] bg-ha-bg border border-ha-border text-ha-text rounded-lg p-2.5 sm:p-3 font-mono text-xs leading-relaxed select-text shadow-inner",
          children: i.length === 0 ? /* @__PURE__ */ t("div", { className: "h-full flex flex-col items-center justify-center text-ha-muted py-12 sm:py-16", children: c === "connecting" ? /* @__PURE__ */ t(H, { children: [
            /* @__PURE__ */ t(ee, { className: "h-6 w-6 animate-spin text-amber-400 mb-2" }),
            /* @__PURE__ */ t("p", { children: [
              "Connecting to ",
              o.host,
              ":",
              o.diag_port || 8888,
              "..."
            ] }),
            /* @__PURE__ */ t("p", { className: "text-[11px] text-ha-muted/70 mt-1", children: "Opening raw TCP diagnostic stream socket on demand" })
          ] }) : /* @__PURE__ */ t(H, { children: [
            /* @__PURE__ */ t(_t, { className: "h-8 w-8 text-ha-muted/70 mb-2" }),
            /* @__PURE__ */ t("p", { children: "Stream connected. Awaiting HVAC frames or telemetry..." })
          ] }) }) : /* @__PURE__ */ t("div", { className: "space-y-0.5", children: i.map((A, D) => {
            let C = "text-ha-text";
            return A.level === "rx" ? C = "text-emerald-400" : A.level === "tx" ? C = "text-cyan-400" : A.level === "error" ? C = "text-rose-400 font-semibold" : A.level === "warn" ? C = "text-amber-400" : A.level === "system" && (C = "text-purple-400"), /* @__PURE__ */ t(
              "div",
              {
                className: "flex items-start gap-2 py-0.5 hover:bg-ha-card-subtle/50 rounded px-1",
                children: [
                  /* @__PURE__ */ t("span", { className: "text-ha-muted/70 select-none shrink-0 font-mono text-[11px]", children: A.timestamp }),
                  /* @__PURE__ */ t("span", { className: `break-all ${C}`, children: A.text })
                ]
              },
              D
            );
          }) })
        }
      )
    }
  );
}, Ca = ({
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
), Rs = () => {
  const e = k((v) => v.fleetNodes), r = k((v) => v.unmanagedCandidates), a = k((v) => v.isRefreshing), n = k((v) => v.expandedNodes), o = k((v) => v.searchQuery), s = k((v) => v.filterStatus), i = k((v) => v.selectedBrands), l = k((v) => v.selectedVersions), c = k((v) => v.submitting), d = k((v) => v.errors), m = k((v) => v.setSearchQuery), h = k((v) => v.setFilterStatus), p = k((v) => v.expandAll), u = k((v) => v.collapseAll), f = k((v) => v.subscribeFleet), g = k((v) => v.refreshFleet), x = k((v) => v.probeNode), y = k((v) => v.toggleAccordion), w = k((v) => v.setSelectedBrand), b = k((v) => v.setSelectedVersion), N = k((v) => v.flashNode), $ = k((v) => v.batchFlash), V = k((v) => v.mockAllUpdatesAvailable), S = k((v) => v.toggleMockAllUpdates), _ = ce(null);
  G(() => {
    let v;
    return f().then((F) => {
      v = F;
    }), x(), () => {
      v && v();
    };
  }, [f, x]), G(() => {
    const v = _.current;
    if (!v) return;
    let F = v.querySelector("ha-menu-button");
    F || (F = document.createElement("ha-menu-button"), v.appendChild(F));
    const ne = k.getState().hass;
    ne && (F.hass = ne);
  }, []);
  const B = J(() => {
    const v = o.toLowerCase().trim();
    return e.filter((F) => {
      if (s === "online" && F.is_online === !1 || s === "offline" && F.is_online !== !1 || s === "outdated" && !sr(F, void 0, V))
        return !1;
      if (v) {
        const ne = (F.name || "").toLowerCase().includes(v), st = (F.area || "").toLowerCase().includes(v), it = (F.host || "").toLowerCase().includes(v), ge = (F.mac || "").toLowerCase().includes(v), je = (F.brand || "").toLowerCase().includes(v), Oe = (F.mac_suffix || "").toLowerCase().includes(v);
        return ne || st || it || ge || je || Oe;
      }
      return !0;
    });
  }, [e, o, s, V]), A = e.length, D = e.filter((v) => v.is_online !== !1).length, C = A - D, M = e.filter(
    (v) => sr(v, void 0, V)
  ).length, Y = e.length > 0 && n.size === e.length;
  return /* @__PURE__ */ t("div", { className: "h-full w-full flex flex-col bg-ha-bg text-ha-text font-sans selection:bg-sky-500/30 overflow-hidden", children: [
    /* @__PURE__ */ t(Vs, {}),
    /* @__PURE__ */ t(Ps, {}),
    /* @__PURE__ */ t("header", { className: "shrink-0 flex items-center justify-between border-b border-ha-border bg-ha-card px-4 sm:px-6 lg:px-8 py-3.5 shadow-sm z-10", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-3.5", children: [
        /* @__PURE__ */ t(
          "div",
          {
            ref: _,
            className: "flex items-center md:hidden"
          }
        ),
        /* @__PURE__ */ t("div", { className: "h-10 w-10 rounded-xl bg-ha-card-subtle border border-ha-border flex items-center justify-center p-2 shrink-0 shadow-inner", children: /* @__PURE__ */ t(Ca, { className: "h-5 w-auto" }) }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ t("h1", { className: "text-lg sm:text-xl font-bold text-ha-text tracking-tight", children: "LinkerLabs Firmware Supervisory" }),
          /* @__PURE__ */ t("p", { className: "text-sm text-ha-muted hidden sm:block", children: "OpenHVAC controller fleet & differential firmware manager" })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5", children: [
        M > 0 && /* @__PURE__ */ t(
          E,
          {
            size: "sm",
            onClick: () => $(),
            className: "hidden md:flex text-sm bg-amber-600 hover:bg-amber-500 text-white font-medium items-center gap-2 h-9 px-3.5",
            children: [
              /* @__PURE__ */ t(Pt, { className: "h-4 w-4" }),
              /* @__PURE__ */ t("span", { children: [
                "Update All (",
                M,
                ")"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ t(
          E,
          {
            variant: "outline",
            size: "sm",
            disabled: a,
            onClick: () => g(),
            className: "flex items-center gap-2 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle h-9 px-3.5",
            children: [
              /* @__PURE__ */ t(
                ra,
                {
                  className: `h-4 w-4 text-sky-400 ${a ? "animate-spin" : ""}`
                }
              ),
              /* @__PURE__ */ t("span", { className: "hidden sm:inline", children: a ? "Checking Fleet..." : "Refresh" })
            ]
          }
        ),
        /* @__PURE__ */ t(
          E,
          {
            variant: "outline",
            size: "sm",
            onClick: () => S(),
            className: `flex items-center gap-1.5 text-xs border h-9 px-3 transition ${V ? "bg-amber-500/20 text-amber-300 border-amber-500/50" : "border-ha-border bg-ha-card text-ha-muted hover:text-ha-text"}`,
            title: "Dev: Simulate pending updates on all entities for cosmetic testing",
            children: [
              /* @__PURE__ */ t(Gn, { className: "h-4 w-4 text-amber-400" }),
              /* @__PURE__ */ t("span", { className: "hidden lg:inline", children: [
                "Mock Updates: ",
                V ? "ON" : "OFF"
              ] })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ t("main", { className: "flex-1 w-full overflow-y-auto overflow-x-hidden p-3 sm:p-5 lg:p-8 space-y-3.5 sm:space-y-5 pb-24 sm:pb-32", children: [
      /* @__PURE__ */ t(vs, {}),
      /* @__PURE__ */ t(Fs, { candidates: r }),
      /* @__PURE__ */ t(
        ze,
        {
          padding: "sm",
          className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3",
          children: [
            /* @__PURE__ */ t("div", { className: "relative flex-1 min-w-[220px]", children: [
              /* @__PURE__ */ t(To, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ha-muted" }),
              /* @__PURE__ */ t(
                "input",
                {
                  type: "text",
                  value: o,
                  onChange: (v) => m(v.target.value),
                  placeholder: "Search controllers...",
                  className: "w-full pl-10 pr-3.5 py-2 text-sm bg-ha-bg border border-ha-border rounded-lg text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-sky-500/50"
                }
              )
            ] }),
            /* @__PURE__ */ t("div", { className: "flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 select-none", children: [
              /* @__PURE__ */ t(
                qe,
                {
                  id: "all",
                  label: "All",
                  count: A,
                  active: s === "all",
                  onClick: h
                }
              ),
              /* @__PURE__ */ t(
                qe,
                {
                  id: "outdated",
                  label: "Updates",
                  count: M,
                  active: s === "outdated",
                  onClick: h
                }
              ),
              /* @__PURE__ */ t(
                qe,
                {
                  id: "online",
                  label: "Online",
                  count: D,
                  active: s === "online",
                  onClick: h
                }
              ),
              /* @__PURE__ */ t(
                qe,
                {
                  id: "offline",
                  label: "Offline",
                  count: C,
                  active: s === "offline",
                  onClick: h
                }
              ),
              /* @__PURE__ */ t("div", { className: "h-5 w-px bg-ha-border mx-1 shrink-0" }),
              /* @__PURE__ */ t(
                E,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: Y ? u : p,
                  className: "h-8 px-2.5 text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-white shrink-0 flex items-center gap-1.5",
                  children: Y ? /* @__PURE__ */ t(H, { children: [
                    /* @__PURE__ */ t(eo, { className: "h-4 w-4" }),
                    /* @__PURE__ */ t("span", { className: "hidden md:inline", children: "Collapse" })
                  ] }) : /* @__PURE__ */ t(H, { children: [
                    /* @__PURE__ */ t(Vt, { className: "h-4 w-4" }),
                    /* @__PURE__ */ t("span", { className: "hidden md:inline", children: "Expand" })
                  ] })
                }
              )
            ] })
          ]
        }
      ),
      B.length === 0 ? /* @__PURE__ */ t("div", { className: "text-center py-16 border border-dashed border-ha-border rounded-xl bg-ha-card/40 p-8", children: [
        /* @__PURE__ */ t(Ae, { className: "h-10 w-10 text-ha-muted mx-auto mb-3 opacity-50" }),
        /* @__PURE__ */ t("p", { className: "text-base font-medium text-ha-text", children: "No matching OpenHVAC controllers found" }),
        /* @__PURE__ */ t("p", { className: "text-sm text-ha-muted mt-1", children: "Try adjusting your search query or filter status." })
      ] }) : /* @__PURE__ */ t("div", { className: "space-y-4", children: B.map((v) => /* @__PURE__ */ t(
        Ms,
        {
          node: v,
          isExpanded: n.has(v.node_id),
          selectedBrand: i[v.node_id] || v.brand || "",
          selectedVersion: l[v.node_id] || v.latest_version || v.installed_version || "",
          isSubmitting: !!c[v.node_id],
          errorMessage: d[v.node_id],
          onToggle: y,
          onBrandChange: w,
          onVersionChange: b,
          onFlash: N
        },
        v.node_id
      )) })
    ] })
  ] });
}, Sa = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}.\\!container{width:100%!important}.container{width:100%}@media(min-width:640px){.\\!container{max-width:640px!important}.container{max-width:640px}}@media(min-width:768px){.\\!container{max-width:768px!important}.container{max-width:768px}}@media(min-width:1024px){.\\!container{max-width:1024px!important}.container{max-width:1024px}}@media(min-width:1280px){.\\!container{max-width:1280px!important}.container{max-width:1280px}}@media(min-width:1536px){.\\!container{max-width:1536px!important}.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.pointer-events-none{pointer-events:none}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.inset-0{inset:0}.left-0{left:0}.left-3{left:.75rem}.left-3\\.5{left:.875rem}.right-2\\.5{right:.625rem}.right-3{right:.75rem}.top-1\\/2{top:50%}.top-3{top:.75rem}.top-full{top:100%}.isolate{isolation:isolate}.z-10{z-index:10}.z-50{z-index:50}.col-span-2{grid-column:span 2 / span 2}.m-0{margin:0}.m-2{margin:.5rem}.-mx-1{margin-left:-.25rem;margin-right:-.25rem}.-mx-2{margin-left:-.5rem;margin-right:-.5rem}.mx-1{margin-left:.25rem;margin-right:.25rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-auto{margin-top:auto;margin-bottom:auto}.-mr-1{margin-right:-.25rem}.mb-0\\.5{margin-bottom:.125rem}.mb-1{margin-bottom:.25rem}.mb-1\\.5{margin-bottom:.375rem}.mb-2{margin-bottom:.5rem}.mb-2\\.5{margin-bottom:.625rem}.mb-3{margin-bottom:.75rem}.mb-4{margin-bottom:1rem}.mb-6{margin-bottom:1.5rem}.ml-1\\.5{margin-left:.375rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.mr-1{margin-right:.25rem}.mr-1\\.5{margin-right:.375rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-1\\.5{margin-top:.375rem}.mt-2{margin-top:.5rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.line-clamp-2{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}.block{display:block}.inline-block{display:inline-block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.h-1\\.5{height:.375rem}.h-10{height:2.5rem}.h-12{height:3rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-7{height:1.75rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-full{height:100%}.h-px{height:1px}.max-h-64{max-height:16rem}.max-h-\\[50vh\\]{max-height:50vh}.max-h-\\[calc\\(100dvh-1\\.5rem\\)\\]{max-height:calc(100dvh - 1.5rem)}.max-h-\\[calc\\(100vh-1\\.5rem\\)\\]{max-height:calc(100vh - 1.5rem)}.min-h-0{min-height:0px}.min-h-5{min-height:1.25rem}.min-h-\\[220px\\]{min-height:220px}.min-h-full{min-height:100%}.min-h-screen{min-height:100vh}.w-1\\.5{width:.375rem}.w-10{width:2.5rem}.w-12{width:3rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-5{width:1.25rem}.w-56{width:14rem}.w-6{width:1.5rem}.w-7{width:1.75rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-auto{width:auto}.w-full{width:100%}.w-px{width:1px}.min-w-0{min-width:0px}.min-w-\\[220px\\]{min-width:220px}.min-w-\\[8rem\\]{min-width:8rem}.max-w-2xl{max-width:42rem}.max-w-4xl{max-width:56rem}.max-w-6xl{max-width:72rem}.max-w-\\[200px\\]{max-width:200px}.max-w-\\[70\\%\\]{max-width:70%}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-sm{max-width:24rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-0\\.5{--tw-translate-x: .125rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-3\\.5{--tw-translate-x: .875rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.scale-100{--tw-scale-x: 1;--tw-scale-y: 1;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.scale-50{--tw-scale-x: .5;--tw-scale-y: .5;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-help{cursor:help}.cursor-not-allowed{cursor:not-allowed}.cursor-pointer{cursor:pointer}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-text{-webkit-user-select:text;-moz-user-select:text;user-select:text}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.items-baseline{align-items:baseline}.items-stretch{align-items:stretch}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-3\\.5{gap:.875rem}.gap-x-4{-moz-column-gap:1rem;column-gap:1rem}.gap-y-1{row-gap:.25rem}.space-y-0\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.125rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.125rem * var(--tw-space-y-reverse))}.space-y-1>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.25rem * var(--tw-space-y-reverse))}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-2\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.625rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.625rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-3\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.875rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.875rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-6>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.5rem * var(--tw-space-y-reverse))}.self-start{align-self:flex-start}.self-end{align-self:flex-end}.self-center{align-self:center}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overflow-x-hidden{overflow-x:hidden}.overscroll-contain{overscroll-behavior:contain}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre-wrap{white-space:pre-wrap}.break-all{word-break:break-all}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:1rem}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-xl{border-radius:.75rem}.border{border-width:1px}.border-2{border-width:2px}.border-b{border-bottom-width:1px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-amber-500{--tw-border-opacity: 1;border-color:rgb(245 158 11 / var(--tw-border-opacity, 1))}.border-amber-500\\/20{border-color:#f59e0b33}.border-amber-500\\/25{border-color:#f59e0b40}.border-amber-500\\/30{border-color:#f59e0b4d}.border-amber-500\\/40{border-color:#f59e0b66}.border-amber-500\\/50{border-color:#f59e0b80}.border-border{border-color:var(--ha-card-border)}.border-cyan-500\\/30{border-color:#06b6d44d}.border-emerald-500\\/20{border-color:#10b98133}.border-emerald-500\\/25{border-color:#10b98140}.border-emerald-500\\/30{border-color:#10b9814d}.border-emerald-500\\/40{border-color:#10b98166}.border-fuchsia-500\\/25{border-color:#d946ef40}.border-fuchsia-500\\/30{border-color:#d946ef4d}.border-ha-border{border-color:var(--ha-card-border)}.border-ha-primary{border-color:var(--ha-primary)}.border-indigo-500\\/30{border-color:#6366f14d}.border-purple-500\\/20{border-color:#a855f733}.border-rose-500\\/20{border-color:#f43f5e33}.border-rose-500\\/30{border-color:#f43f5e4d}.border-rose-500\\/40{border-color:#f43f5e66}.border-rose-900\\/50{border-color:#88133780}.border-sky-500\\/25{border-color:#0ea5e940}.border-sky-500\\/30{border-color:#0ea5e94d}.border-sky-500\\/40{border-color:#0ea5e966}.border-slate-700{--tw-border-opacity: 1;border-color:rgb(51 65 85 / var(--tw-border-opacity, 1))}.border-slate-800{--tw-border-opacity: 1;border-color:rgb(30 41 59 / var(--tw-border-opacity, 1))}.border-transparent{border-color:transparent}.border-violet-500\\/30{border-color:#8b5cf64d}.border-white\\/\\[0\\.04\\]{border-color:#ffffff0a}.border-white\\/\\[0\\.05\\]{border-color:#ffffff0d}.border-white\\/\\[0\\.06\\]{border-color:#ffffff0f}.border-white\\/\\[0\\.08\\]{border-color:#ffffff14}.bg-amber-400{--tw-bg-opacity: 1;background-color:rgb(251 191 36 / var(--tw-bg-opacity, 1))}.bg-amber-500{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.bg-amber-500\\/10{background-color:#f59e0b1a}.bg-amber-500\\/15{background-color:#f59e0b26}.bg-amber-500\\/20{background-color:#f59e0b33}.bg-amber-600{--tw-bg-opacity: 1;background-color:rgb(217 119 6 / var(--tw-bg-opacity, 1))}.bg-amber-950\\/40{background-color:#451a0366}.bg-black\\/80{background-color:#000c}.bg-card{background-color:var(--ha-card)}.bg-cyan-500\\/10{background-color:#06b6d41a}.bg-destructive{background-color:var(--ha-error)}.bg-emerald-400{--tw-bg-opacity: 1;background-color:rgb(52 211 153 / var(--tw-bg-opacity, 1))}.bg-emerald-500{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.bg-emerald-500\\/10{background-color:#10b9811a}.bg-emerald-500\\/15{background-color:#10b98126}.bg-emerald-600{--tw-bg-opacity: 1;background-color:rgb(5 150 105 / var(--tw-bg-opacity, 1))}.bg-fuchsia-500\\/10{background-color:#d946ef1a}.bg-fuchsia-500\\/15{background-color:#d946ef26}.bg-ha-bg{background-color:var(--ha-bg)}.bg-ha-border{background-color:var(--ha-card-border)}.bg-ha-card{background-color:var(--ha-card)}.bg-ha-card-subtle{background-color:var(--ha-card-subtle)}.bg-ha-muted{background-color:var(--ha-text-secondary)}.bg-ha-primary{background-color:var(--ha-primary)}.bg-indigo-500\\/10{background-color:#6366f11a}.bg-primary{background-color:var(--ha-primary)}.bg-purple-500\\/10{background-color:#a855f71a}.bg-rose-400{--tw-bg-opacity: 1;background-color:rgb(251 113 133 / var(--tw-bg-opacity, 1))}.bg-rose-500{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.bg-rose-500\\/10{background-color:#f43f5e1a}.bg-rose-500\\/15{background-color:#f43f5e26}.bg-rose-500\\/20{background-color:#f43f5e33}.bg-rose-600{--tw-bg-opacity: 1;background-color:rgb(225 29 72 / var(--tw-bg-opacity, 1))}.bg-rose-600\\/20{background-color:#e11d4833}.bg-rose-950\\/40{background-color:#4c051966}.bg-rose-950\\/60{background-color:#4c051999}.bg-secondary{background-color:var(--ha-card-subtle)}.bg-sky-400{--tw-bg-opacity: 1;background-color:rgb(56 189 248 / var(--tw-bg-opacity, 1))}.bg-sky-500{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.bg-sky-500\\/10{background-color:#0ea5e91a}.bg-sky-500\\/15{background-color:#0ea5e926}.bg-sky-600{--tw-bg-opacity: 1;background-color:rgb(2 132 199 / var(--tw-bg-opacity, 1))}.bg-slate-800{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.bg-slate-900{--tw-bg-opacity: 1;background-color:rgb(15 23 42 / var(--tw-bg-opacity, 1))}.bg-slate-950{--tw-bg-opacity: 1;background-color:rgb(2 6 23 / var(--tw-bg-opacity, 1))}.bg-teal-500\\/10{background-color:#14b8a61a}.bg-transparent{background-color:transparent}.bg-violet-500\\/10{background-color:#8b5cf61a}.bg-white{--tw-bg-opacity: 1;background-color:rgb(255 255 255 / var(--tw-bg-opacity, 1))}.bg-white\\/20{background-color:#fff3}.bg-gradient-to-br{background-image:linear-gradient(to bottom right,var(--tw-gradient-stops))}.from-amber-500\\/10{--tw-gradient-from: rgb(245 158 11 / .1) var(--tw-gradient-from-position);--tw-gradient-to: rgb(245 158 11 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.via-ha-card{--tw-gradient-to: rgb(255 255 255 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--ha-card) var(--tw-gradient-via-position), var(--tw-gradient-to)}.to-ha-card{--tw-gradient-to: var(--ha-card) var(--tw-gradient-to-position)}.stroke-\\[3\\]{stroke-width:3}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1{padding:.25rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-2\\.5{padding:.625rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-6{padding:1.5rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-8{padding-left:2rem;padding-right:2rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-12{padding-top:3rem;padding-bottom:3rem}.py-16{padding-top:4rem;padding-bottom:4rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-2\\.5{padding-top:.625rem;padding-bottom:.625rem}.py-3{padding-top:.75rem;padding-bottom:.75rem}.py-3\\.5{padding-top:.875rem;padding-bottom:.875rem}.pb-1{padding-bottom:.25rem}.pb-2{padding-bottom:.5rem}.pb-24{padding-bottom:6rem}.pb-3{padding-bottom:.75rem}.pl-10{padding-left:2.5rem}.pl-3{padding-left:.75rem}.pl-7{padding-left:1.75rem}.pr-1{padding-right:.25rem}.pr-3{padding-right:.75rem}.pr-3\\.5{padding-right:.875rem}.pr-8{padding-right:2rem}.pt-0{padding-top:0}.pt-0\\.5{padding-top:.125rem}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.font-sans{font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-\\[9px\\]{font-size:9px}.text-base{font-size:1rem;line-height:1.5rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xs{font-size:.75rem;line-height:1rem}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.capitalize{text-transform:capitalize}.italic{font-style:italic}.leading-none{line-height:1}.leading-relaxed{line-height:1.625}.leading-tight{line-height:1.25}.tracking-tight{letter-spacing:-.025em}.tracking-wide{letter-spacing:.025em}.tracking-wider{letter-spacing:.05em}.tracking-widest{letter-spacing:.1em}.text-amber-100{--tw-text-opacity: 1;color:rgb(254 243 199 / var(--tw-text-opacity, 1))}.text-amber-200{--tw-text-opacity: 1;color:rgb(253 230 138 / var(--tw-text-opacity, 1))}.text-amber-300{--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.text-amber-300\\/80{color:#fcd34dcc}.text-amber-400{--tw-text-opacity: 1;color:rgb(251 191 36 / var(--tw-text-opacity, 1))}.text-card-foreground{color:var(--ha-text-primary)}.text-cyan-400{--tw-text-opacity: 1;color:rgb(34 211 238 / var(--tw-text-opacity, 1))}.text-destructive-foreground{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.text-emerald-200{--tw-text-opacity: 1;color:rgb(167 243 208 / var(--tw-text-opacity, 1))}.text-emerald-300{--tw-text-opacity: 1;color:rgb(110 231 183 / var(--tw-text-opacity, 1))}.text-emerald-300\\/80{color:#6ee7b7cc}.text-emerald-400{--tw-text-opacity: 1;color:rgb(52 211 153 / var(--tw-text-opacity, 1))}.text-emerald-400\\/90{color:#34d399e6}.text-foreground{color:var(--ha-text-primary)}.text-fuchsia-300{--tw-text-opacity: 1;color:rgb(240 171 252 / var(--tw-text-opacity, 1))}.text-fuchsia-400{--tw-text-opacity: 1;color:rgb(232 121 249 / var(--tw-text-opacity, 1))}.text-fuchsia-400\\/80{color:#e879f9cc}.text-ha-muted{color:var(--ha-text-secondary)}.text-ha-primary{color:var(--ha-primary)}.text-ha-text{color:var(--ha-text-primary)}.text-indigo-300{--tw-text-opacity: 1;color:rgb(165 180 252 / var(--tw-text-opacity, 1))}.text-muted-foreground{color:var(--ha-text-secondary)}.text-primary{color:var(--ha-primary)}.text-primary-foreground{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.text-purple-300{--tw-text-opacity: 1;color:rgb(216 180 254 / var(--tw-text-opacity, 1))}.text-purple-400{--tw-text-opacity: 1;color:rgb(192 132 252 / var(--tw-text-opacity, 1))}.text-rose-100{--tw-text-opacity: 1;color:rgb(255 228 230 / var(--tw-text-opacity, 1))}.text-rose-200{--tw-text-opacity: 1;color:rgb(254 205 211 / var(--tw-text-opacity, 1))}.text-rose-300{--tw-text-opacity: 1;color:rgb(253 164 175 / var(--tw-text-opacity, 1))}.text-rose-300\\/80{color:#fda4afcc}.text-rose-300\\/90{color:#fda4afe6}.text-rose-400{--tw-text-opacity: 1;color:rgb(251 113 133 / var(--tw-text-opacity, 1))}.text-rose-400\\/60{color:#fb718599}.text-rose-500{--tw-text-opacity: 1;color:rgb(244 63 94 / var(--tw-text-opacity, 1))}.text-secondary-foreground{color:var(--ha-text-primary)}.text-sky-300{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.text-sky-400{--tw-text-opacity: 1;color:rgb(56 189 248 / var(--tw-text-opacity, 1))}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-300{--tw-text-opacity: 1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-teal-400{--tw-text-opacity: 1;color:rgb(45 212 191 / var(--tw-text-opacity, 1))}.text-transparent{color:transparent}.text-violet-300{--tw-text-opacity: 1;color:rgb(196 181 253 / var(--tw-text-opacity, 1))}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline{text-decoration-line:underline}.underline-offset-2{text-underline-offset:2px}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-0{opacity:0}.opacity-100{opacity:1}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-75{opacity:.75}.opacity-90{opacity:.9}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-inner{--tw-shadow: inset 0 2px 4px 0 rgb(0 0 0 / .05);--tw-shadow-colored: inset 0 2px 4px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-xl{--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-amber-500\\/50{--tw-shadow-color: rgb(245 158 11 / .5);--tw-shadow: var(--tw-shadow-colored)}.shadow-emerald-500\\/50{--tw-shadow-color: rgb(16 185 129 / .5);--tw-shadow: var(--tw-shadow-colored)}.shadow-rose-500\\/50{--tw-shadow-color: rgb(244 63 94 / .5);--tw-shadow: var(--tw-shadow-colored)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.ring-0{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(0px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.backdrop-blur-md{--tw-backdrop-blur: blur(12px);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.transition{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-100{transition-duration:.1s}.duration-150{transition-duration:.15s}.duration-200{transition-duration:.2s}.duration-300{transition-duration:.3s}.ease-in-out{transition-timing-function:cubic-bezier(.4,0,.2,1)}@keyframes enter{0%{opacity:var(--tw-enter-opacity, 1);transform:translate3d(var(--tw-enter-translate-x, 0),var(--tw-enter-translate-y, 0),0) scale3d(var(--tw-enter-scale, 1),var(--tw-enter-scale, 1),var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity, 1);transform:translate3d(var(--tw-exit-translate-x, 0),var(--tw-exit-translate-y, 0),0) scale3d(var(--tw-exit-scale, 1),var(--tw-exit-scale, 1),var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))}}.animate-in{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.fade-in{--tw-enter-opacity: 0}.fade-in-50{--tw-enter-opacity: .5}.zoom-in-95{--tw-enter-scale: .95}.duration-100{animation-duration:.1s}.duration-150{animation-duration:.15s}.duration-200{animation-duration:.2s}.duration-300{animation-duration:.3s}.ease-in-out{animation-timing-function:cubic-bezier(.4,0,.2,1)}.running{animation-play-state:running}.paused{animation-play-state:paused}:host{display:block;box-sizing:border-box}:host(openhvac-panel){display:flex;flex-direction:column;width:100%;height:100%;height:100dvh;overflow:hidden;box-sizing:border-box}:host(openhvac-card){display:block;width:100%;box-sizing:border-box}:host,:root,.ha-react-app-root,.ha-react-portal-root,.openhvac-scope,#ha-portal-root{--radius: .5rem;--ha-bg: var(--primary-background-color, #0b0f19);--ha-card: var(--card-background-color, var(--ha-card-background, #111827));--ha-card-subtle: var(--secondary-background-color, #1a2234);--ha-card-border: var(--ha-card-border-color, rgba(255, 255, 255, .08));--ha-border-subtle: rgba(255, 255, 255, .04);--ha-primary: var(--primary-color, #0284c7);--ha-text-primary: var(--primary-text-color, #f3f4f6);--ha-text-secondary: var(--secondary-text-color, #9ca3af);--ha-success: var(--success-color, #10b981);--ha-warning: var(--warning-color, #f59e0b);--ha-error: var(--error-color, #ef4444);font-size:14px;line-height:1.5;font-family:var(--ha-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif);color:var(--ha-text-primary);background-color:var(--ha-bg)}.ha-react-app-root{width:100%;min-height:100%;box-sizing:border-box}:host(openhvac-panel) .ha-react-app-root{height:100%;display:flex;flex-direction:column;overflow:hidden}*,*:before,*:after{box-sizing:border-box}:host,.ha-react-app-root,main{scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.22) transparent}::-webkit-scrollbar{width:8px;height:8px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#fff3;border-radius:4px}::-webkit-scrollbar-thumb:hover{background:#ffffff61}.prose-ha{color:var(--ha-text-primary);line-height:1.6}.prose-ha h1{font-size:.95rem;font-weight:700;color:var(--ha-text-primary);margin-bottom:.5rem}.prose-ha h2{font-size:.85rem;font-weight:700;color:var(--ha-primary);margin-top:.75rem;margin-bottom:.35rem}.prose-ha h3{font-size:.8rem;font-weight:600;color:var(--ha-text-primary);margin-top:.5rem;margin-bottom:.25rem}.prose-ha p{margin-bottom:.5rem;color:var(--ha-text-secondary);font-size:.75rem}.prose-ha ul{list-style-type:disc;padding-left:1.25rem;margin-bottom:.5rem;display:flex;flex-direction:column;gap:.25rem}.prose-ha li{font-size:.75rem;color:var(--ha-text-secondary)}.prose-ha code{padding:.15rem .35rem;border-radius:.25rem;background:var(--ha-card-subtle);color:#f59e0b;font-family:monospace;font-size:.75rem}.prose-ha pre{padding:.75rem;border-radius:.5rem;background:var(--ha-card-subtle);border:1px solid var(--ha-card-border);overflow-x:auto;margin:.5rem 0;font-family:monospace;font-size:.75rem}.prose-ha a{color:var(--ha-primary);text-decoration:underline}.prose-ha strong{color:var(--ha-text-primary);font-weight:600}[data-device-offline=true]{opacity:.52;filter:grayscale(65%);pointer-events:none;-webkit-user-select:none;-moz-user-select:none;user-select:none;cursor:not-allowed;transition:opacity .2s ease,filter .2s ease}[data-device-offline=true] .allow-offline{pointer-events:auto;filter:none;opacity:1;cursor:pointer}.selection\\:bg-sky-500 *::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500 *::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30 *::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30 *::selection{background-color:#0ea5e94d}.selection\\:text-white *::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white *::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:bg-sky-500::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30::selection{background-color:#0ea5e94d}.selection\\:text-white::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:border-white\\/\\[0\\.08\\]:hover{border-color:#ffffff14}.hover\\:border-white\\/\\[0\\.12\\]:hover{border-color:#ffffff1f}.hover\\:bg-amber-500:hover{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.hover\\:bg-amber-500\\/30:hover{background-color:#f59e0b4d}.hover\\:bg-amber-900\\/60:hover{background-color:#78350f99}.hover\\:bg-emerald-500:hover{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.hover\\:bg-emerald-500\\/20:hover{background-color:#10b98133}.hover\\:bg-ha-card-subtle:hover{background-color:var(--ha-card-subtle)}.hover\\:bg-rose-500:hover{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.hover\\:bg-rose-500\\/30:hover{background-color:#f43f5e4d}.hover\\:bg-rose-600\\/40:hover{background-color:#e11d4866}.hover\\:bg-rose-900\\/60:hover{background-color:#88133799}.hover\\:bg-sky-500:hover{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-700:hover{--tw-bg-opacity: 1;background-color:rgb(51 65 85 / var(--tw-bg-opacity, 1))}.hover\\:bg-white\\/\\[0\\.02\\]:hover{background-color:#ffffff05}.hover\\:bg-white\\/\\[0\\.06\\]:hover{background-color:#ffffff0f}.hover\\:text-emerald-100:hover{--tw-text-opacity: 1;color:rgb(209 250 229 / var(--tw-text-opacity, 1))}.hover\\:text-ha-text:hover{color:var(--ha-text-primary)}.hover\\:text-sky-300:hover{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.hover\\:text-white:hover{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:opacity-90:hover{opacity:.9}.focus\\:border-ha-primary:focus{border-color:var(--ha-primary)}.focus\\:border-sky-400:focus{--tw-border-opacity: 1;border-color:rgb(56 189 248 / var(--tw-border-opacity, 1))}.focus\\:border-sky-500\\/50:focus{border-color:#0ea5e980}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-1:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-ha-primary:focus{--tw-ring-color: var(--ha-primary)}.focus\\:ring-ring:focus{--tw-ring-color: var(--ha-primary)}.focus\\:ring-sky-500:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(14 165 233 / var(--tw-ring-opacity, 1))}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-1:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-2:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ha-primary:focus-visible{--tw-ring-color: var(--ha-primary)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-color: var(--ha-primary)}.focus-visible\\:ring-offset-1:focus-visible{--tw-ring-offset-width: 1px}.focus-visible\\:ring-offset-ha-card:focus-visible{--tw-ring-offset-color: var(--ha-card)}.active\\:bg-rose-500\\/40:active{background-color:#f43f5e66}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-50:disabled{opacity:.5}@media(min-width:640px){.sm\\:right-4{right:1rem}.sm\\:top-4{top:1rem}.sm\\:col-span-1{grid-column:span 1 / span 1}.sm\\:col-span-3{grid-column:span 3 / span 3}.sm\\:my-2{margin-top:.5rem;margin-bottom:.5rem}.sm\\:mt-0{margin-top:0}.sm\\:line-clamp-none{overflow:visible;display:block;-webkit-box-orient:horizontal;-webkit-line-clamp:none}.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:flex{display:flex}.sm\\:inline-flex{display:inline-flex}.sm\\:hidden{display:none}.sm\\:h-10{height:2.5rem}.sm\\:h-11{height:2.75rem}.sm\\:h-3\\.5{height:.875rem}.sm\\:h-6{height:1.5rem}.sm\\:h-8{height:2rem}.sm\\:h-9{height:2.25rem}.sm\\:max-h-\\[58vh\\]{max-height:58vh}.sm\\:max-h-\\[calc\\(100dvh-3rem\\)\\]{max-height:calc(100dvh - 3rem)}.sm\\:max-h-\\[calc\\(100vh-3rem\\)\\]{max-height:calc(100vh - 3rem)}.sm\\:min-h-\\[340px\\]{min-height:340px}.sm\\:w-10{width:2.5rem}.sm\\:w-11{width:2.75rem}.sm\\:w-3\\.5{width:.875rem}.sm\\:w-6{width:1.5rem}.sm\\:w-auto{width:auto}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:gap-2{gap:.5rem}.sm\\:gap-2\\.5{gap:.625rem}.sm\\:gap-3{gap:.75rem}.sm\\:gap-3\\.5{gap:.875rem}.sm\\:gap-4{gap:1rem}.sm\\:space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.sm\\:self-auto{align-self:auto}.sm\\:self-center{align-self:center}.sm\\:rounded-xl{border-radius:.75rem}.sm\\:p-2{padding:.5rem}.sm\\:p-3{padding:.75rem}.sm\\:p-4{padding:1rem}.sm\\:p-5{padding:1.25rem}.sm\\:p-6{padding:1.5rem}.sm\\:p-8{padding:2rem}.sm\\:px-2\\.5{padding-left:.625rem;padding-right:.625rem}.sm\\:px-3\\.5{padding-left:.875rem;padding-right:.875rem}.sm\\:px-4{padding-left:1rem;padding-right:1rem}.sm\\:px-6{padding-left:1.5rem;padding-right:1.5rem}.sm\\:py-1{padding-top:.25rem;padding-bottom:.25rem}.sm\\:py-16{padding-top:4rem;padding-bottom:4rem}.sm\\:py-3\\.5{padding-top:.875rem;padding-bottom:.875rem}.sm\\:pb-0{padding-bottom:0}.sm\\:pb-32{padding-bottom:8rem}.sm\\:pb-4{padding-bottom:1rem}.sm\\:pt-0{padding-top:0}.sm\\:pt-3{padding-top:.75rem}.sm\\:text-left{text-align:left}.sm\\:text-\\[11px\\]{font-size:11px}.sm\\:text-base{font-size:1rem;line-height:1.5rem}.sm\\:text-sm{font-size:.875rem;line-height:1.25rem}.sm\\:text-xl{font-size:1.25rem;line-height:1.75rem}.sm\\:text-xs{font-size:.75rem;line-height:1rem}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}.md\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.md\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.md\\:grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}.md\\:flex-row{flex-direction:row}.md\\:items-center{align-items:center}.md\\:p-6{padding:1.5rem}}@media(min-width:1024px){.lg\\:inline{display:inline}.lg\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.lg\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.lg\\:p-8{padding:2rem}.lg\\:px-8{padding-left:2rem;padding-right:2rem}}', zs = Ir({
  component: Rs,
  styles: Sa,
  onHassChange: (e) => k.getState().setHass(e)
});
function Bs(e, r = [], a, n = {}) {
  return J(() => {
    let o;
    if (r.length > 0) {
      if (e?.mac) {
        const _ = e.mac.replace(/[:-]/g, "").toLowerCase();
        o = r.find((B) => B.clean_mac.toLowerCase() === _);
      }
      if (!o && e?.entity) {
        const _ = e.entity;
        o = r.find(
          (B) => B.entry_id === _ || _.includes(B.clean_mac)
        );
      }
      o || (o = r[0]);
    }
    let s = e?.entity;
    if (!s && o && (s = o.node_id), !s && a?.states) {
      const _ = Object.keys(a.states).find(
        (B) => B.includes("openhvac") || B.startsWith("sensor.openhvac_") || B.startsWith("climate.openhvac_")
      );
      _ && (s = _);
    }
    const i = s && a?.states ? a.states[s] : void 0, l = i?.attributes || {}, c = o ? o.node_id : s || "openhvac", d = o ? o.is_online !== !1 : !!(i && i.state !== "unavailable"), m = Math.min(
      Math.max(o ? o.ota_progress : l.update_percentage ?? 0, 0),
      100
    ), h = !!(o ? o.ota_in_progress || n[c] || n[o.entry_id] : l.in_progress || s && n[s]), p = (o ? o.brand : l.current_brand)?.toLowerCase(), u = o ? o.installed_version : l.installed_version, f = o ? o.latest_version : l.latest_version || u, g = o ? o.board_rev ? `Rev ${o.board_rev}` : void 0 : l.hw_revision ? `Rev ${l.hw_revision}` : void 0, x = o ? o.active_slot : l.active_partition, y = (o ? o.status_message : l.status_message) || (h ? `Flashing target partition (${m}%)...` : "Idle"), w = o && o.available_brands && o.available_brands.length > 0 ? o.available_brands : l.available_brands && l.available_brands.length > 0 ? l.available_brands : p ? [p] : [], b = o && o.available_versions && o.available_versions.length > 0 ? o.available_versions : l.available_versions && l.available_versions.length > 0 ? l.available_versions : [], N = e?.title || o?.name || l.device_name || (o?.mac_suffix ? `OpenHVAC — ${o.mac_suffix}` : "OpenHVAC"), $ = [
      o?.serial_number || l.serial_number ? `SN: ${o?.serial_number || l.serial_number}` : "Firmware Manager",
      o?.area || l.area ? `Area: ${o?.area || l.area}` : null,
      o?.host || l.ip_address ? o?.host || l.ip_address : null
    ].filter(Boolean), V = o || {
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
      active_slot: x ?? null,
      available_brands: w,
      available_versions: b,
      is_online: d,
      ota_in_progress: h,
      ota_progress: m,
      status_message: y,
      advanced_telemetry: l.advanced_telemetry || {}
    }, S = o?.clean_mac || l.node_id || l.clean_mac;
    return {
      nodeKey: c,
      isOnline: d,
      progress: m,
      isFlashing: h,
      currentBrand: p,
      currentVersion: u,
      latestVersion: f,
      hwRevision: g,
      activeSlot: x,
      statusMessage: y,
      availableBrands: w,
      availableVersions: b,
      matchedNode: o,
      cardFleetNode: V,
      targetEntity: s,
      deviceTitle: N,
      subtitleParts: $,
      probeTargetId: S
    };
  }, [e?.title, e?.mac, e?.entity, r, a?.states, n]);
}
const Hs = ({
  hass: e,
  config: r
}) => {
  const a = k((R) => R.hass), n = k((R) => R.selectedBrands), o = k((R) => R.selectedVersions), s = k((R) => R.submitting), i = k((R) => R.errors), l = k((R) => R.subscribeFleet), c = k((R) => R.setSelectedBrand), d = k((R) => R.setSelectedVersion), m = k((R) => R.fleetNodes), h = k((R) => R.flashNode), p = k((R) => R.flashEntity), u = k((R) => R.focusNode), f = k((R) => R.probeNode), g = k((R) => R.dismissRollbackAlert), [x, y] = z(!1), w = e || a, {
    nodeKey: b,
    isOnline: N,
    progress: $,
    isFlashing: V,
    currentBrand: S,
    currentVersion: _,
    latestVersion: B,
    hwRevision: A,
    activeSlot: D,
    statusMessage: C,
    availableBrands: M,
    availableVersions: Y,
    matchedNode: v,
    cardFleetNode: F,
    targetEntity: ne,
    deviceTitle: st,
    subtitleParts: it,
    probeTargetId: ge
  } = Bs(r, m, w, s);
  if (G(() => {
    let R;
    return l().then((Va) => {
      R = Va;
    }), () => {
      R && R();
    };
  }, [l]), G(() => {
    if (!(!x || !ge))
      return f(v?.entry_id || ge), u(ge), () => {
        u(null);
      };
  }, [x, ge, v?.entry_id, u, f]), G(() => {
    if (b) {
      if (!n[b] && M.length > 0) {
        const R = S && M.includes(S) ? S : M[0];
        c(b, R);
      }
      if (!o[b]) {
        const R = B || (Y.length > 0 ? Y[0] : "");
        R && d(b, R);
      }
    }
  }, [
    b,
    n,
    o,
    M,
    Y,
    S,
    B,
    c,
    d
  ]), !w)
    return /* @__PURE__ */ t("div", { className: "p-4 text-xs text-ha-muted", children: "Connecting to Home Assistant..." });
  if (!v && !ne)
    return /* @__PURE__ */ t("div", { className: "p-4 text-xs text-ha-muted", children: "Searching for OpenHVAC controllers..." });
  const je = n[b] || S || "", Oe = o[b] || B || _, Aa = !!s[b], $a = i[b], Ma = () => {
    v ? h(v) : ne && p(ne, je, Oe || "");
  }, { hasUpdate: Ue } = Dt(_, B), {
    showNotice: Ut,
    countdown: Fa,
    dismissNotice: Ta
  } = Ot(F?.ota_state, F?.status_message, 5), Da = !!(F?.has_rollback_alert || F?.rollback_alert?.active), lt = F?.rollback_alert || {};
  return /* @__PURE__ */ t(ze, { padding: "default", className: "space-y-4 select-none overflow-hidden", children: [
    /* @__PURE__ */ t(
      Xo,
      {
        icon: /* @__PURE__ */ t("div", { className: "h-8 w-8 rounded-lg bg-ha-card-subtle border border-ha-border flex items-center justify-center p-1.5 shrink-0 shadow-inner", children: /* @__PURE__ */ t(Ca, { className: "h-4 w-auto" }) }),
        title: st,
        subtitle: it.join(" • "),
        actions: /* @__PURE__ */ t(H, { children: [
          /* @__PURE__ */ t(is, { rev: A }),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => y(!x),
              className: `p-1.5 rounded-lg border transition ${x ? "bg-amber-500/20 text-amber-300 border-amber-500/50" : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-border/40 hover:text-ha-text"}`,
              title: "Toggle Live Hardware & Telemetry Inspector",
              children: /* @__PURE__ */ t(be, { className: "h-4 w-4" })
            }
          )
        ] })
      }
    ),
    Ut && /* @__PURE__ */ t(
      ya,
      {
        statusMessage: F?.status_message,
        countdown: Fa,
        onDismiss: Ta
      }
    ),
    Da && /* @__PURE__ */ t(
      wa,
      {
        attemptedVersion: lt.attempted_version,
        revertedSlot: lt.reverted_slot,
        reason: lt.reason,
        onInspect: () => y(!0),
        onDismiss: () => {
          const R = v?.entry_id || v?.node_id || b;
          g(R);
        }
      }
    ),
    /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-1.5", children: [
      Ut && /* @__PURE__ */ t(xa, {}),
      F?.mac_suffix && /* @__PURE__ */ t("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-ha-card-subtle text-ha-text border border-ha-border", children: [
        "SN: ",
        F.mac_suffix
      ] }),
      /* @__PURE__ */ t(
        es,
        {
          isOnline: N,
          hasUpdate: Ue,
          hasError: N && !!(F?.advanced_telemetry?.power_fault || F?.advanced_telemetry?.cable_disconnected || F?.advanced_telemetry?.polarity_reversed)
        }
      ),
      /* @__PURE__ */ t(ts, { brand: S }),
      /* @__PURE__ */ t(os, { slot: D }),
      /* @__PURE__ */ t(rs, { version: _, hasUpdate: Ue }),
      Ue && F?.latest_release_info?.scope && /* @__PURE__ */ t(as, { scope: F.latest_release_info.scope }),
      Ue && F?.latest_release_info?.is_prerelease && /* @__PURE__ */ t(ns, {}),
      !!(F?.telemetry?.static.identityCrc || F?.advanced_telemetry?.identity_crc) && /* @__PURE__ */ t("span", { className: "text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 font-medium", children: [
        /* @__PURE__ */ t(re, { className: "h-3 w-3" }),
        " CRC-32 OK"
      ] }),
      F?.identity_status && /* @__PURE__ */ t(
        fa,
        {
          isAuthentic: F.identity_status === "genuine_calibrated"
        }
      )
    ] }),
    x && /* @__PURE__ */ t(
      ka,
      {
        node: F,
        onClose: () => y(!1)
      }
    ),
    /* @__PURE__ */ t(
      ia,
      {
        isOnline: N,
        lastSeen: F?.last_seen,
        lastSeenFormatted: F?.last_seen_formatted,
        children: /* @__PURE__ */ t(
          _a,
          {
            id: b,
            currentBrand: S,
            currentVersion: _,
            latestVersion: B,
            availableBrands: M,
            availableBrandDescriptors: F?.available_brand_descriptors,
            availableVersions: Y,
            brandAvailableVersions: F?.brand_available_versions,
            isOnline: N,
            isFlashing: V,
            progress: $,
            statusMessage: C,
            otaState: F?.ota_state,
            selectedBrand: je,
            selectedVersion: Oe || "",
            isSubmitting: Aa,
            errorMessage: $a,
            onBrandChange: (R) => c(b, R),
            onVersionChange: (R) => d(b, R),
            onFlash: Ma,
            buttonLabel: "Flash Engine via LAN",
            compact: !0
          }
        )
      }
    )
  ] });
}, Es = Ir({
  component: Hs,
  styles: Sa,
  cardSize: 4,
  getStubConfig: (e, r) => {
    if (r && r.length > 0) {
      const a = r.find(
        (n) => n.includes("openhvac") || n.startsWith("sensor.openhvac_")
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
  customElements.get("openhvac-card") || customElements.define("openhvac-card", Es);
} catch {
}
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", zs);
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
  Cn as HassErrorBoundary,
  Es as OpenHVACCard,
  zs as OpenHVACPanel,
  Ur as PortalContext,
  Nn as PortalProvider,
  An as adoptStylesheet,
  Sn as createAdoptedStylesheet,
  Ir as createHassElement,
  kn as usePortalContainer
};
