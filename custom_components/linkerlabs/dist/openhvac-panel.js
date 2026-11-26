var D, fr, ae, it, Be, br, Pe, gr, wt, st, xr, Ye = Symbol.for("pv"), Ue = {}, je = [], ya = /^m(i|n|o|s|text|space)$/, qe = Array.isArray, Ge = je.slice, ne = Object.assign;
function me(e) {
  e && e.parentNode && e.remove();
}
function we(e, t, r) {
  var n, i, o, s = {}, l = arguments.length;
  for (o in t) o == "key" ? n = t[o] : o == "ref" && typeof e != "function" ? i = t[o] : s[o] = t[o];
  return l > 2 && (s.children = l > 3 ? Ge.call(arguments, 2) : r), he(e, s, n, i, null);
}
function Na(e, t, r) {
  var n, i, o, s = ne({}, e.props), l = arguments.length;
  for (o in t) o == "key" ? n = t[o] : o == "ref" && typeof e.type != "function" ? i = t[o] : s[o] = t[o];
  return l > 2 && (s.children = l > 3 ? Ge.call(arguments, 2) : r), he(e.type, s, n !== void 0 ? n : e.key, i !== void 0 ? i : e.ref, null);
}
function he(e, t, r, n, i) {
  var o = { type: e, props: t, key: r, ref: n, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: Ye, __v: i || ++fr, __i: -1, __u: 0 };
  return !i && D.vnode && D.vnode(o), o;
}
function ka() {
  return { current: null };
}
function E(e) {
  return e.children;
}
function ee(e, t) {
  this.props = e, this.context = t, this.__g = 0;
}
function oe(e, t) {
  if (t == null) return e.__ && oe(e.__, e.__i + 1);
  for (var r; t < e.__k.length; t++) if ((r = e.__k[t]) && r.__e) return r.__e;
  return typeof e.type != "function" || e.props.__P ? null : oe(e);
}
function Ca(e) {
  var t, r = e.__v, n = r.__e, i = [], o = [], s = e.__P;
  s && ((t = ne({ constructor: Ye }, r)).__v = r.__v + 1, D.vnode && D.vnode(t), _t(s, t, r, e.__n, s.namespaceURI, 32 & r.__u ? [n] : null, i, n || oe(r), 32 & r.__u, o), t.__v = r.__v, t.__.__k[t.__i] = t, kr(i, t, o), r.__ = r.__e = null, t.__e != n && vr(t));
}
function vr(e) {
  if ((e = e.__) && e.__c && !e.props.__P) return e.__e = null, e.__k.some(function(t) {
    return t && (e.__e = t.__e);
  }), vr(e);
}
function lt(e) {
  (8 & e.__g || (e.__g |= 8, ae.push(e), Be++)) && it == D.debounceRendering || ((it = D.debounceRendering) || queueMicrotask)(wr);
}
function wr() {
  try {
    for (var e, t = 1; ae.length; ) ae.length > t && ae.sort(br), e = ae.shift(), t = ae.length, 8 & e.__g && Ca(e);
  } finally {
    (Be = ae.length) && (it || queueMicrotask)(wr);
  }
}
function _r(e, t, r, n, i, o, s, l, c, d, u) {
  var b, f, m, p, g, x, v = n.__k || je, _ = t.length;
  for (c = La(r, t, v, c, _), b = 0; b < _; b++) (m = r.__k[b]) != null && (f = ~m.__i && v[m.__i] || Ue, m.__i = b, x = _t(e, m, f, i, o, s, l, c, d, u), p = m.__e, (f.ref != m.ref || 8 & f.__u) && (f.ref && yt(f.ref, null, m, f), m.ref && u.push(m.ref, m.__c || p, m)), g = g || p, 4 & m.__u ? (c = yr(m, c, e, !f.__v), f.__e && (f.__e = null)) : typeof m.type == "function" && x !== void 0 ? c = x : p && (c = p.nextSibling), m.__u &= -21);
  return r.__e = g, c;
}
function La(e, t, r, n, i) {
  var o, s, l, c, d, u, b, f, m, p = r.length, g = p, x = 0, v = 0, _ = e.__k = Array(i);
  for (o = 0; o < i; o++) (s = t[o]) != null && typeof s != "boolean" && typeof s != "function" ? (typeof s != "object" || s.constructor === String ? s = _[o] = he(null, s) : qe(s) ? s = _[o] = he(E, { children: s }) : s.constructor === Ye && s.__b ? s = _[o] = he(s.type, s.props, s.key, s.ref, s.__v) : _[o] = s, c = o + x, s.__ = e, s.__b = e.__b + 1, l = null, ~(d = s.__i = Sa(s, r, c, g)) && (g--, (l = r[d]) && (l.__u |= 2)), l && l.__v ? (s.__u |= 16, d == c - 1 ? x-- : d == c + 1 ? x++ : d != c && (d > c ? x-- : x++, v = 1)) : (~d || (i > p ? x-- : i < p && x++), typeof s.type != "function" && (s.__u |= 4))) : _[o] = null;
  if (v) {
    for (u = [], b = [], o = 0; o < i; o++) if ((s = _[o]) && 16 & s.__u) {
      for (x = 0, f = u.length; x < f; ) u[m = x + f >> 1] < s.__i ? x = m + 1 : f = m;
      u[x] = s.__i, b[o] = x + 1;
    }
    for (x = u.length; o--; ) b[o] && (b[o] == x ? x-- : _[o].__u |= 4);
  }
  if (g) for (o = 0; o < p; o++) !(l = r[o]) || 2 & l.__u || (l.__e == n && (n = oe(l)), Nt(l, l));
  return n;
}
function yr(e, t, r, n) {
  var i, o, s, l;
  if (typeof e.type == "function") {
    if (e.props.__P) return t;
    if (i = e.__k) for (o = 0; o < i.length; o++) i[o] && (i[o].__ = e, t = yr(i[o], t, r, !1));
    return t;
  }
  for (t && !t.parentNode && (t = oe(e)) && !t.parentNode && (t = null), s = e.__e, l = t; l && l.nodeType == 8; ) l = l.nextSibling;
  for (s != l && (!n && r.moveBefore && s.parentNode ? r.moveBefore(s, t) : r.insertBefore(s, t || null)), t = s; (t = t && t.nextSibling) && t.nodeType == 8 && !t.data.startsWith("$s"); ) ;
  return t;
}
function pe(e, t) {
  return t = t || [], e != null && typeof e != "boolean" && (qe(e) ? e.some(function(r) {
    pe(r, t);
  }) : t.push(e)), t;
}
function Sa(e, t, r, n) {
  var i, o = e.key, s = e.type, l = t[r], c = l && !(2 & l.__u);
  if (l === null && o == null || c && o == l.key && s == l.type) return r;
  if (n > (c ? 1 : 0)) {
    for (i = r - 1; i >= 0; i--) if ((l = t[i]) && !(2 & l.__u) && o == l.key && s == l.type) return i;
    for (i = r + 1; i < t.length; i++) if ((l = t[i]) && !(2 & l.__u) && o == l.key && s == l.type) return i;
  }
  return -1;
}
function zt(e, t, r) {
  r == null && (r = ""), t[0] == "-" ? e.setProperty(t, r) : e[t] = r;
}
function Fe(e, t, r, n, i) {
  var o, s;
  if (t == "style") if (typeof r == "string") e.style.cssText = r;
  else {
    if (typeof n == "string" && (e.style.cssText = n = ""), n) for (t in n) r && t in r || zt(e.style, t);
    if (r) for (t in r) n && r[t] == n[t] || zt(e.style, t, r[t]);
  }
  else if (t[0] == "o" && t[1] == "n") typeof r != "function" && (r = null), typeof n != "function" && (n = null), (e.__e || (e.__e = {}))[t] = r, r && n || (s = st[t] || (st[t] = Aa(t)), (e.__a || (e.__a = {}))[t] = wt, o = t != (t = t.replace(gr, "$1")), (t = t.slice(2))[0] < "a" && (t = t.toLowerCase()), r ? e.addEventListener(t, s, o) : e.removeEventListener(t, s, o));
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
function Aa(e) {
  return function(t) {
    var r = this.__e;
    if (r) {
      if (r = r[e], t[Pe] == null) t[Pe] = wt++;
      else if (t[Pe] < this.__a[e]) return;
      return r(D.event ? D.event(t) : t);
    }
  };
}
function _t(e, t, r, n, i, o, s, l, c, d) {
  var u, b, f, m, p, g, x, v, _, w, C, y, h, L, P, $, F, V, S = t.type;
  if (t.constructor !== Ye) return null;
  128 & r.__u && (c = 32 & r.__u, u = r.__c.__z) && (t.__u |= c, b = o = [], u.nodeType == 8 ? l = Re(u, o) : o.push(u), l = o[0] || l), (u = D.__b) && u(t);
  e: if (typeof S == "function") {
    f = s.length;
    try {
      if (v = t.props, _ = (u = S.prototype) && u.render, w = (u = S.contextType) && n[u.__c], C = u ? w ? w.props.value : u.__ : n, (m = r.__c) ? (t.__c = m, 2 & m.__g && (m.__g |= 1)) : (_ ? t.__c = m = new S(v, C) : (t.__c = m = new ee(v, C), m.constructor = S, m.render = Va), w && w.sub(m), m.state || (m.state = {}), m.__n = n, m.__g |= 8, m.__h = [], m.__k = []), _ && (m.__s || (m.__s = m.state), S.getDerivedStateFromProps && (m.__s == m.state && (m.__s = ne({}, m.__s)), ne(m.__s, S.getDerivedStateFromProps(v, m.__s)))), p = m.props, g = m.state, m.__v = t, r.__c) {
        if (v !== p && _ && !S.getDerivedStateFromProps && m.componentWillReceiveProps && m.componentWillReceiveProps(v, C), t.__v == r.__v && !(8 & m.__g) || !(4 & m.__g) && m.shouldComponentUpdate && m.shouldComponentUpdate(v, m.__s, C) === !1) {
          t.__v != r.__v && (m.props = v, m.state = m.__s, m.__g &= -9), t.__e = r.__e, t.__k = r.__k, t.__k.some(function(M) {
            M && (M.__ = t);
          }), je.push.apply(m.__h, m.__k), m.__k = [], m.__h.length && s.push(m), l = oe(r);
          break e;
        }
        m.componentWillUpdate && m.componentWillUpdate(v, m.__s, C), _ && m.componentDidUpdate && m.__h.push(function() {
          m.componentDidUpdate(p, g, x);
        });
      } else _ && !S.getDerivedStateFromProps && m.componentWillMount && m.componentWillMount(), _ && m.componentDidMount && m.__h.push(m.componentDidMount);
      m.context = C, m.props = v, m.__P = e, m.__g &= -5, y = D.__r, h = _ ? 25 : 0;
      do
        m.__g &= -9, y && y(t), u = m.render(m.props, m.state = m.__s, m.context);
      while (8 & m.__g && ++h < 25);
      _ && (je.push.apply(m.__h, m.__k), m.__k = []), m.state = m.__s, m.getChildContext && (n = ne({}, n, m.getChildContext())), _ && r.__c && m.getSnapshotBeforeUpdate && (x = m.getSnapshotBeforeUpdate(p, g)), L = u && u.type === E && u.key == null ? u.props.children : u, v.__P && (u = l, i = (e = v.__P).namespaceURI, c = o = null, r.props && r.props.__P != e && (r.__k.some(function(M) {
        M && Nt(M, M);
      }), r.__k = null), l = r.__k ? oe(r, 0) : null), l = _r(e, qe(L) ? L : [L], t, r, n, i, o, s, l, c, d), v.__P && (t.__e = null, l = u), t.__u &= -161, b && b.some(me), m.__h.length && s.push(m), 1 & m.__g && (m.__g &= -4);
    } catch (M) {
      if (s.length = f, t.__v = null, c || o) if (M && M.then) {
        if (t.__u |= 128 | c, o) {
          for (~(F = o.indexOf(l || void 0)) || (F = o.length); (V = o[F - 1]) && V.nodeType == 8; ) F--;
          for (; F < o.length; F++) if (V = o[F]) if (o[F] = null, P) {
            if (V == $) break;
          } else {
            if (V.nodeType != 8) break;
            V.data.startsWith("$s") && ($ = Re(P = V));
          }
        }
        if (!P) {
          for (; l && l.nodeType == 8 && l.nextSibling; ) l = l.nextSibling;
          P = l;
        }
        (u = Re(P = t.__c.__z || (t.__c.__z = P))) ? (t.__e = P, l = u) : t.__e = l, l = l && l.nextSibling;
      } else o && o.some(me);
      else t.__e = r.__e;
      t.__k || (t.__k = r.__k || []), M && M.then || Nr(t), D.__e(M, t, r);
    }
  } else l = t.__e = Ha(r.__e, t, r, n, i, o, s, c, d, e);
  return (u = D.diffed) && u(t), l;
}
function Re(e, t) {
  if (e && e.nodeType == 8 && e.data.startsWith("$s")) for (var r = 1; e = e.nextSibling; ) {
    if (e.nodeType == 8) {
      if (e.data.startsWith("$s")) r++;
      else if (e.data.startsWith("/$s") && !--r) return e;
    }
    t && t.push(e);
  }
}
function Nr(e) {
  e && (e.__c && (e.__c.__g |= 4), e.__k && e.__k.some(Nr));
}
function kr(e, t, r) {
  for (var n = 0; n < r.length; ) yt(r[n++], r[n++], r[n++]);
  D.__c && D.__c(t, e), e.some(function(i) {
    try {
      e = i.__h, i.__h = [], e.some(function(o) {
        o.call(i);
      });
    } catch (o) {
      D.__e(o, i.__v);
    }
  });
}
function Ha(e, t, r, n, i, o, s, l, c, d) {
  var u, b, f, m, p, g, x, v, _ = r.props || Ue, w = t.props, C = t.type;
  if (C == "svg" ? i = "http://www.w3.org/2000/svg" : C == "math" ? i = "http://www.w3.org/1998/Math/MathML" : i || (i = "http://www.w3.org/1999/xhtml"), o) {
    for (u = 0; u < o.length; u++) if ((p = o[u]) && (C ? p.localName == C : p.nodeType == 3)) {
      e = p, o[u] = null;
      break;
    }
  }
  if (!e) {
    if (v = d.ownerDocument || document, !C) return v.createTextNode(w);
    e = v.createElementNS(i, C, w.is ? w : d), l && (D.__m && D.__m(t, o), l = !1), o = null;
  }
  if (C) {
    if (d = C == "template" && e.content || e, o = C == "textarea" && w.defaultValue != null ? null : o && Ge.call(d.childNodes), !l && o) for (_ = {}, u = 0; u < e.attributes.length; u++) _[(p = e.attributes[u]).name] = p.value;
    for (u in _) p = _[u], u == "dangerouslySetInnerHTML" ? f = p : u == "children" || u in w || u == "value" && "defaultValue" in w || u == "checked" && "defaultChecked" in w || Fe(e, u, null, p, i);
    for (u in w) p = w[u], u == "children" ? m = p : u == "dangerouslySetInnerHTML" ? b = p : u == "value" ? g = p : u == "checked" ? x = p : l && typeof p != "function" || _[u] === p || Fe(e, u, p, _[u], i);
    b ? (l || f && (b.__html == f.__html || b.__html == e.innerHTML) || (e.innerHTML = b.__html), t.__k = []) : (f && (e.textContent = ""), (C == "foreignObject" || i == "http://www.w3.org/1998/Math/MathML" && ya.test(C)) && (i = "http://www.w3.org/1999/xhtml"), _r(d, qe(m) ? m : [m], t, r, n, i, o, s, o ? o[0] : r.__k && oe(r, 0), l, c), o && o.some(me)), l && C != "textarea" || (u = "value", C == "progress" && g == null ? e.removeAttribute(u) : g == null || g === e[u] && (C != "progress" || g) || Fe(e, u, g, _[u], i), u = "checked", x != null && x != e[u] && Fe(e, u, x, _[u], i));
  } else _ === w || l && e.data == w || (e.data = w);
  return e;
}
function yt(e, t, r, n) {
  try {
    typeof e == "function" ? t ? t.__x = e(t) || 1 : n && (n = n.__c || n.__e) && (t = n.__x) && (n.__x = null, typeof t == "function" ? t() : e(null)) : e.current = t;
  } catch (i) {
    D.__e(i, r);
  }
}
function Nt(e, t, r) {
  var n, i, o, s;
  if (D.unmount && D.unmount(e), !(n = e.ref) || n.current && n.current != e.__e || yt(n, null, t, e), n = e.__c) {
    if (n.componentWillUnmount) try {
      n.componentWillUnmount();
    } catch (l) {
      D.__e(l, t);
    }
    n.__P = n.__n = null;
  }
  if (n = e.__k) for (s = 0; s < n.length; s++) n[s] && Nt(n[s], t, typeof e.type != "function" || r && !e.props.__P);
  !r && (n = e.__c) && (n = n.__z) && (i = Re(n, o = [])) && (n == e.__e && o.some(me), me(i), me(n)), r || me(e.__e), e.__e = e.__c = e.__ = null;
}
function Va(e, t, r) {
  return this.constructor(e, r);
}
function kt(e, t) {
  var r, n, i, o;
  D.__ && D.__(e, t), t.nodeType == 9 && (t = t.documentElement), n = (r = e && 32 & e.__u) ? null : t.__k, t.__k = he(E, { children: [e] }), i = [], o = [], _t(t, t.__k, n || Ue, Ue, t.namespaceURI, n ? null : t.firstChild ? Ge.call(t.childNodes) : null, i, n ? n.__e : t.firstChild, r, o), kr(i, t.__k, o), t.__k.props.children = null;
}
function Ma(e, t) {
  e && typeof e == "object" && (e.__u |= 32), kt(e, t);
}
function Xe(e) {
  function t(r) {
    var n, i;
    return this.getChildContext || (n = /* @__PURE__ */ new Set(), (i = {})[t.__c] = this, this.getChildContext = function() {
      return i;
    }, this.shouldComponentUpdate = function(o) {
      this.props.value != o.value && n.forEach(function(s) {
        s.__g |= 4, lt(s);
      });
    }, this.sub = function(o) {
      n.add(o);
      var s = o.componentWillUnmount;
      o.componentWillUnmount = function() {
        n.delete(o), s && s.call(o);
      };
    }), r.children;
  }
  return t.__c = "__cC" + xr++, t.__ = e, t.Provider = (t.Consumer = function(r, n) {
    return r.children(n);
  }).contextType = t, t;
}
function Ta(e) {
  return e.children;
}
function $a(e, t) {
  return he(Ta, { __P: t, children: e });
}
D = { __e: function(e, t, r, n) {
  for (var i, o, s; t = t.__; ) if ((i = t.__c) && !(1 & i.__g)) {
    i.__g |= 4;
    try {
      if ((s = (o = i.constructor) && o.getDerivedStateFromError) && i.setState(o.getDerivedStateFromError(e)), i.componentDidCatch && (i.componentDidCatch(e, n || {}), s = 1), s && 8 & i.__g) return void (i.__g |= 2);
    } catch (l) {
      e = l;
    }
  }
  throw Be = 0, e;
} }, fr = 0, ee.prototype.setState = function(e, t) {
  var r = this.__s;
  r && r != this.state || (r = this.__s = ne({}, this.state)), typeof e == "function" && (e = e(ne({}, r), this.props)), e && (ne(r, e), this.__v && (t && this.__k.push(t), lt(this)));
}, ee.prototype.forceUpdate = function(e) {
  this.__v && (this.__g |= 4, e && this.__h.push(e), lt(this));
}, ee.prototype.render = E, ae = [], Be = 0, br = function(e, t) {
  return e.__v.__b - t.__v.__b;
}, Pe = Symbol(), gr = /(PointerCapture)$|Capture$/i, wt = 0, st = {}, xr = 0;
var Da = Symbol.for("pv"), Fa = 0;
function a(e, t, r, n, i, o) {
  t || (t = {});
  var s, l, c = t;
  if ("ref" in c && typeof e != "function") for (l in c = {}, t) l == "ref" ? s = t[l] : c[l] = t[l];
  var d = { type: e, props: c, key: r, ref: s, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: Da, __v: --Fa, __i: -1, __u: 0 };
  return D.vnode && D.vnode(d), d;
}
var ie, U, tt, It, ct = Object.is, _e = 0, Cr = [], dt = [], B = D, Bt = B.__b, Ut = B.__r, jt = B.diffed, Wt = B.__c, Zt = B.unmount, Kt = B.__;
function Ne(e, t) {
  B.__h && B.__h(U, e, _e || t), _e = 0;
  var r = U.__H || (U.__H = { __: [], __h: [] });
  return e >= r.__.length && r.__.push({}), r.__[e];
}
function A(e) {
  return _e = 1, Ct(Hr, e);
}
function Ct(e, t, r) {
  var n = Ne(ie++, 2);
  if (n.t = e, !n.__c && (n.__ = [r ? r(t) : Hr(void 0, t), function(o) {
    var s = (n.__N || n.__)[0], l = n.t(s, o);
    ct(s, l) || (n.__N = [l, n.__[1]], n.__c.setState({}));
  }], n.__c = U, !U.__f)) {
    U.__f = !0;
    var i = U.shouldComponentUpdate;
    U.shouldComponentUpdate = function(o, s, l) {
      var c = this.__H;
      if (!c) return !0;
      var d = !1, u = this.props != o;
      if (c.__.some(function(f) {
        f.__N && (d = !0, ct(f.__[0], f.__N[0]) || (u = !0));
      }), i) {
        var b = i.call(this, o, s, l);
        return d ? b || u : b;
      }
      return !d || u;
    };
  }
  return n.__;
}
function Y(e, t) {
  var r = Ne(ie++, 3);
  !B.__s && Lt(r.__H, t) && (r.__P = !0, r.__ = e, r.u = t, U.__H.__h.push(r));
}
function ke(e, t) {
  var r = Ne(ie++, 4);
  !B.__s && Lt(r.__H, t) && (r.__P = !1, r.__ = e, r.u = t, U.__h.push(r));
}
function X(e) {
  return _e = 5, Q(function() {
    return { current: e };
  }, []);
}
function Lr(e, t, r) {
  _e = 6, ke(function() {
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
  var r = Ne(ie++, 7);
  return Lt(r.__H, t) && (r.__ = e(), r.__H = t), r.__;
}
function K(e, t) {
  return _e = 8, Q(function() {
    return e;
  }, t);
}
function te(e) {
  var t = U.context[e.__c], r = Ne(ie++, 9);
  return r.c = e, t ? (r.__ == null && (r.__ = !0, t.sub(U)), t.props.value) : e.__;
}
function Sr(e, t) {
  B.useDebugValue && B.useDebugValue(t ? t(e) : e);
}
function Ar() {
  var e = Ne(ie++, 11);
  if (!e.__) {
    for (var t = U.__v; !t.__m && t.__; ) t = t.__;
    var r = t.__m || (t.__m = [0, 0]);
    e.__ = "P" + r[0] + "-" + r[1]++;
  }
  return e.__;
}
function Pa() {
  var e;
  do {
    for (; e = dt.shift(); ) try {
      Ae(e);
    } catch (r) {
      B.__e(r, { __: (e = e.__P) && e.__v });
    }
    for (; e = Cr.shift(); ) {
      var t = e.__H;
      if (e.__P && t) try {
        t.__h.some(Ae), t.__h.some(ut), t.__h = [];
      } catch (r) {
        t.__h = [], B.__e(r, e.__v);
      }
    }
  } while (dt.length);
}
B.__b = function(e) {
  U = null, Bt && Bt(e);
}, B.__ = function(e, t) {
  e && t.__k && t.__k.__m && (e.__m = t.__k.__m), Kt && Kt(e, t);
}, B.__r = function(e) {
  Ut && Ut(e), ie = 0;
  var t = (U = e.__c).__H;
  t && (tt == U ? U.__h = [] : (t.__h.some(Ae), t.__h.some(ut), ie = 0), t.__h = [], t.__.some(function(r) {
    r.__N && (r.__ = r.__N), r.u = r.__N = void 0;
  })), tt = U;
}, B.diffed = function(e) {
  jt && jt(e);
  var t = e.__c;
  t && t.__H && (t.__H.__h.length && qt(Cr.push(t)), t.__H.__.some(function(r) {
    r.u && (r.__H = r.u);
  })), tt = U = null;
}, B.__c = function(e, t) {
  t.some(function(r) {
    try {
      r.__h.some(Ae), r.__h = r.__h.filter(function(n) {
        return !n.__ || ut(n);
      });
    } catch (n) {
      r.__h = [function() {
        throw n;
      }];
    }
  }), Wt && Wt(e, t);
}, B.unmount = function(e) {
  Zt && Zt(e);
  var t, r, n = e.__c;
  n && n.__H && (n.__H.__.some(function(i) {
    try {
      if (i.__P && i.__c) {
        if (r === void 0) {
          for (r = e.__; r && (!r.__c || !r.__c.__P); ) r = r.__;
          r = r && r.__c;
        }
        i.__P = r, qt(dt.push(i));
      } else Ae(i);
    } catch (o) {
      t = o;
    }
  }), n.__H = void 0, t && B.__e(t, n.__v));
};
var Yt = typeof requestAnimationFrame == "function";
function Ra(e) {
  var t, r = function() {
    clearTimeout(n), Yt && cancelAnimationFrame(t), setTimeout(e);
  }, n = setTimeout(r, 35);
  Yt && (t = requestAnimationFrame(r));
}
function qt(e) {
  e != 1 && It == B.requestAnimationFrame || ((It = B.requestAnimationFrame) || Ra)(Pa);
}
function Ae(e) {
  var t = U, r = e.__c;
  typeof r == "function" && (e.__c = void 0, r()), U = t;
}
function ut(e) {
  var t = U;
  e.__c = e.__(), U = t;
}
function Lt(e, t) {
  return !e || e.length != t.length || t.some(function(r, n) {
    return !ct(r, e[n]);
  });
}
function Hr(e, t) {
  return typeof t == "function" ? t(e) : t;
}
var Gt = function(e, t, r) {
  return e == null ? null : pe(pe(e).map(t.bind(r)));
}, Ea = { map: Gt, forEach: Gt, count: function(e) {
  return e ? pe(e).length : 0;
}, only: function(e) {
  var t = pe(e);
  if (t.length != 1) throw "Children.only";
  return t[0];
}, toArray: pe }, We = Object.assign;
function mt(e, t) {
  for (var r in e) if (r != "__source" && e[r] !== t[r]) return !0;
  for (var n in t) if (n != "__source" && !(n in e)) return !0;
  return !1;
}
var Oa = /^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;
function za() {
  function e(t, r) {
    this.props = t, this.context = r;
  }
  return (e.prototype = new ee()).isPureReactComponent = !0, e.prototype.shouldComponentUpdate = function(t, r) {
    return mt(this.props, t) || mt(this.state, r);
  }, e;
}
var Ia = /* @__PURE__ */ za(), Ba = Symbol.for("react.forward_ref");
function q(e) {
  function t(r) {
    var n = We({}, r);
    return delete n.ref, e(n, r.ref || null);
  }
  return t.$$typeof = Ba, t.render = e, t.prototype.isReactComponent = !0, t.displayName = "ForwardRef(" + (e.displayName || e.name) + ")", t;
}
function Vr(e) {
  e();
}
function Mr(e) {
  return e;
}
function Tr() {
  return [!1, Vr];
}
var $r = ke;
function Ua(e) {
  var t = X(e);
  return t.current = e, function() {
    return t.current.apply(void 0, arguments);
  };
}
function ja(e, t) {
  function r(i) {
    var o = this.props.ref;
    return o != i.ref && o && (typeof o == "function" ? o(null) : o.current = null), t ? !t(this.props, i) || o != i.ref : mt(this.props, i);
  }
  function n(i) {
    return this.shouldComponentUpdate = r, we(e, i);
  }
  return n.displayName = "Memo(" + (e.displayName || e.name) + ")", n.prototype.isReactComponent = !0, n.type = e, n;
}
function Dr(e, t) {
  var r = $a(e, t);
  return r.containerInfo = t, r;
}
var ge, Ee, Xt, Fr = Symbol.for("react.element"), Wa = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, Za = /[A-Z0-9]/g, Ka = typeof document < "u", Pr = /* @__PURE__ */ Er(function(e, t, r) {
  var n = D.__s || Ee ? (r || t)() : t(), i = A({ t: { __: n, u: t } }), o = i[0].t, s = i[1];
  return ke(function() {
    o.__ = n, o.u = t, rt(o) && s({ t: o });
  }, [e, n, t]), Y(function() {
    return rt(o) && s({ t: o }), e(function() {
      rt(o) && s({ t: o });
    });
  }, [e]), n;
});
function rt(e) {
  try {
    return !Object.is(e.__, e.u());
  } catch {
    return !0;
  }
}
var Ya = function(e) {
  return /fil|che|rad/.test(e);
};
function Rr(e, t, r) {
  return t.__k == null && (t.textContent = ""), kt(e, t), typeof r == "function" && r(), e ? e.__c : null;
}
function qa(e, t, r) {
  return Ma(e, t), typeof r == "function" && r(), e ? e.__c : null;
}
ee.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
  Object.defineProperty(ee.prototype, e, { configurable: !0, get: function() {
    return this["UNSAFE_" + e];
  }, set: function(t) {
    Object.defineProperty(this, e, { configurable: !0, writable: !0, value: t });
  } });
});
var Qt = D.event;
D.event = function(e) {
  return Qt && (e = Qt(e)), e.persist = function() {
  }, e.isPropagationStopped = function() {
    return this.cancelBubble;
  }, e.isDefaultPrevented = function() {
    return this.defaultPrevented;
  }, e.nativeEvent = e;
};
var Ga = { configurable: !0, get: function() {
  return this.class;
} }, Jt = D.vnode;
function Er(e) {
  if (!Xt) {
    Xt = !0;
    var t = D.__r;
    D.__r = function(n) {
      t && t(n), 32 & n.__u && (Ee = n), ge = n.__c;
    };
    var r = D.diffed;
    D.diffed = function(n) {
      r && r(n), ge = null, Ee == n && (Ee = null);
    };
  }
  return e;
}
D.vnode = function(e) {
  if (typeof e.type == "string") (function(n) {
    var i = n.props, o = n.type, s = {}, l = o.indexOf("-") == -1;
    for (var c in i) {
      var d = i[c];
      if (!(c == "value" && "defaultValue" in i && d == null || Ka && c == "children" && o == "noscript" || c == "class" || c == "className")) {
        if (c == "style" && d && d.constructor == Object) {
          var u = void 0;
          for (var b in d) typeof d[b] != "number" || Oa.test(b) || (u || (u = d = We({}, d)), d[b] += "px");
        } else if (c == "defaultValue" && "value" in i && i.value == null) c = "value";
        else if (c == "download" && d === !0) d = "";
        else if (c == "translate" && d === "no") d = !1;
        else if (c[0] == "o" && c[1] == "n") {
          var f = c.toLowerCase();
          f == "ondoubleclick" ? c = "ondblclick" : f != "onchange" || o != "input" && o != "textarea" || Ya(i.type) ? f == "onfocus" ? c = "onfocusin" : f == "onblur" && (c = "onfocusout") : f = c = "oninput", f == "oninput" && s[c = f] && (c = "oninputCapture");
        } else l && Wa.test(c) ? c = c.replace(Za, "-$&").toLowerCase() : d === null && (d = void 0);
        s[c] = d;
      }
    }
    if (o == "select") {
      var m = s.defaultValue != null ? s.defaultValue : s.multiple && Array.isArray(s.value) ? s.value : null;
      m != null && (s.value = pe(i.children).forEach(function(p) {
        p.props.selected = s.multiple ? m.indexOf(p.props.value) != -1 : m == p.props.value;
      }));
    }
    i.class && !i.className ? (s.class = i.class, Object.defineProperty(s, "className", Ga)) : i.className && (s.class = s.className = i.className), n.props = s;
  })(e);
  else if (typeof e.type == "function" && ("ref" in e.props && "prototype" in e.type && e.type.prototype.render && (e.ref = e.props.ref, delete e.props.ref), e.type.defaultProps)) {
    var t = We({}, e.props);
    for (var r in e.type.defaultProps) t[r] === void 0 && (t[r] = e.type.defaultProps[r]);
    e.props = t;
  }
  e.ref && !("ref" in e.props) && Object.defineProperty(e.props, "ref", { value: e.ref, configurable: !0, writable: !0 }), e.$$typeof = Fr, Jt && Jt(e);
};
var Or = /* @__PURE__ */ Er(function(e) {
  if (e.then) {
    if (e.status == "fulfilled") return e.value;
    throw e.status == "rejected" ? e.reason : (e.status || (e.status = "pending", e.then(function(n) {
      e.status = "fulfilled", e.value = n;
    }, function(n) {
      e.status = "rejected", e.reason = n;
    })), e);
  }
  var t = e.__c, r = ge.__n[t];
  return r ? (ge[t] || (ge[t] = !0, r.sub(ge)), r.props.value) : e.__;
}), Xa = { ReactCurrentDispatcher: { current: { readContext: Or, useCallback: K, useContext: te, useDebugValue: Sr, useDeferredValue: Mr, useEffect: Y, useId: Ar, useImperativeHandle: Lr, useInsertionEffect: $r, useLayoutEffect: ke, useMemo: Q, useReducer: Ct, useRef: X, useState: A, useSyncExternalStore: Pr, useTransition: Tr } } }, Qa = Symbol.for("pv");
function zr(e, t, r) {
  if (e) {
    var n = e.__c && e.__c.__H;
    n && (n.__.forEach(function(i) {
      i.__P != null && (typeof i.__c == "function" && i.__c(), i.__c = i.__H = void 0);
    }), n.__h = e.__c.__h = []), typeof e.type == "string" && (e.__u |= 8), (e = We({ constructor: Qa }, e)).__c != null && (e.__c.__P == r && (e.__c.__P = t), e.__c.__g |= 4, e.__c = e.ref = null), e.__k = e.__k && e.__k.map(function(i) {
      return zr(i, t, r);
    });
  }
  return e;
}
function Ir(e, t, r) {
  return e && r && (e.__v = null, e.__k = e.__k && e.__k.map(function(n) {
    return Ir(n, t, r);
  }), e.__c && e.__c.__P == t && (e.__e && r.appendChild(e.__e), e.__c.__g |= 4, e.__c.__P = r)), e;
}
function Ja() {
  function e() {
    this.__u = 0, this.i = null, this.__b = null;
  }
  return (function() {
    var t = D.__e;
    D.__e = function(n, i, o, s) {
      if (n && n.then) {
        for (var l, c = i; c = c.__; ) if ((l = c.__c) && l.__c) return o && !o.__c && (i.__c.__H = void 0), l.__c(n, i);
      }
      t(n, i, o, s);
    };
    var r = D.unmount;
    D.unmount = function(n) {
      var i = n.__c;
      i && i.__R && i.__R(), r && r(n);
    };
  })(), (e.prototype = new ee()).__c = function(t, r) {
    var n = this, i = r.__c;
    this.i == null && (this.i = []), this.i.push(i);
    var o = !1, s = function() {
      !o && n.__P && (o = !0, i.__R = null, c());
    };
    i.__R = s;
    var l = i.__P;
    i.__P = null;
    var c = function() {
      if (!--n.__u) {
        if (n.state.__a) {
          var d = n.state.__a;
          n.__v.__k[0] = Ir(d, d.__c.__P, d.__c.__O);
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
        var n = document.createElement("div"), i = this.__v.__k[0].__c;
        this.__v.__k[0] = zr(this.__b, n, i.__O = i.__P);
      }
      this.__b = null;
    }
    return [we(E, null, r.__a ? null : t.children), r.__a && we(E, null, t.fallback)];
  }, e;
}
var en = /* @__PURE__ */ Ja();
function tn(e) {
  var t, r, n, i = null;
  function o(s) {
    if (t || (t = e()).then(function(l) {
      l && (i = l.default || l), n = !0;
    }, function(l) {
      r = l, n = !0;
    }), r) throw r;
    if (!n) throw t;
    return i ? we(i, s) : null;
  }
  return o.displayName = "Lazy", o;
}
function rn(e) {
  return we.bind(null, e);
}
function ye(e) {
  return !!e && e.$$typeof === Fr;
}
function an(e) {
  return ye(e) && e.type == E;
}
function nn(e) {
  return !!e && typeof e.displayName == "string" && e.displayName.indexOf("Memo(") == 0;
}
function on(e) {
  return ye(e) ? Na.apply(null, arguments) : e;
}
function Br(e) {
  return !!e.__k && (kt(null, e), !0);
}
function sn(e) {
  return e && (e.__v && e.__v.__e || e.nodeType == 1 && e) || null;
}
var ln = function(e, t) {
  var r, n = D.debounceRendering;
  D.debounceRendering = function(o) {
    r = o;
  };
  try {
    var i = e(t);
    return r && r(), i;
  } finally {
    D.debounceRendering = n;
  }
};
function cn(e, t) {
  return e(t);
}
var ve = { useState: A, useId: Ar, useReducer: Ct, useEffect: Y, useLayoutEffect: ke, useInsertionEffect: $r, useTransition: Tr, useDeferredValue: Mr, useSyncExternalStore: Pr, useEffectEvent: Ua, startTransition: Vr, useRef: X, useImperativeHandle: Lr, useMemo: Q, useCallback: K, useContext: te, use: Or, useDebugValue: Sr, version: "19.0.0", Children: Ea, render: Rr, hydrate: qa, unmountComponentAtNode: Br, createPortal: Dr, createElement: we, createContext: Xe, createFactory: rn, cloneElement: on, createRef: ka, Fragment: E, isValidElement: ye, isElement: ye, isFragment: an, isMemo: nn, findDOMNode: sn, Component: ee, PureComponent: Ia, memo: ja, forwardRef: q, flushSync: ln, unstable_batchedUpdates: cn, StrictMode: E, Suspense: en, lazy: tn, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: Xa };
function dn(e) {
  return {
    // eslint-disable-next-line
    render: function(t) {
      Rr(t, e);
    },
    // eslint-disable-next-line
    unmount: function() {
      Br(e);
    }
  };
}
const Ur = Xe(null);
function un() {
  return te(Ur) ?? void 0;
}
const mn = ({ container: e, children: t }) => /* @__PURE__ */ a(Ur.Provider, { value: e, children: t });
class hn extends ee {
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
function pn(e) {
  const t = new CSSStyleSheet();
  try {
    t.replaceSync(e);
  } catch (r) {
    console.warn("[HassBridge] Failed to construct CSSStyleSheet synchronously:", r);
  }
  return t;
}
function fn(e, t, r) {
  if ("adoptedStyleSheets" in e && Array.isArray(e.adoptedStyleSheets))
    e.adoptedStyleSheets = [...e.adoptedStyleSheets, t];
  else {
    const n = document.createElement("style");
    n.textContent = r, e.appendChild(n);
  }
}
function bn(e) {
  const { component: t, styles: r, onHassChange: n, cardSize: i = 4, getStubConfig: o } = e, s = pn(r);
  class l extends HTMLElement {
    constructor() {
      super(), this._shadowRoot = this.attachShadow({ mode: "open" }), fn(this._shadowRoot, s, r), this._appContainer = document.createElement("div"), this._appContainer.className = "ha-react-app-root w-full min-h-full", this._portalContainer = document.createElement("div"), this._portalContainer.className = "ha-react-portal-root", this._shadowRoot.appendChild(this._appContainer), this._shadowRoot.appendChild(this._portalContainer);
    }
    // --- Home Assistant Card Lifecycle ---
    setConfig(d) {
      this._config = d, this._render();
    }
    getCardSize() {
      return typeof i == "function" && this._config ? i(this._config) : typeof i == "number" ? i : 4;
    }
    static getStubConfig(d, u) {
      return o ? o(d, u) : {};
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
      this._root || (this._root = dn(this._appContainer)), this._syncTheme(), this._render();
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
        /* @__PURE__ */ a(hn, { name: u, children: /* @__PURE__ */ a(mn, { container: this._portalContainer, children: /* @__PURE__ */ a(t, { ...d }) }) })
      );
    }
  }
  return l;
}
const er = (e) => {
  let t;
  const r = /* @__PURE__ */ new Set(), n = (d, u) => {
    const b = typeof d == "function" ? d(t) : d;
    if (!Object.is(b, t)) {
      const f = t;
      t = u ?? (typeof b != "object" || b === null) ? b : Object.assign({}, t, b), r.forEach((m) => m(t, f));
    }
  }, i = () => t, l = { setState: n, getState: i, getInitialState: () => c, subscribe: (d) => (r.add(d), () => r.delete(d)) }, c = t = e(n, i, l);
  return l;
}, gn = ((e) => e ? er(e) : er), xn = (e) => e;
function vn(e, t = xn) {
  const r = ve.useSyncExternalStore(
    e.subscribe,
    ve.useCallback(() => t(e.getState()), [e, t]),
    () => t(e.getInitialState())
  );
  return ve.useDebugValue(r), r;
}
const tr = (e) => {
  const t = gn(e), r = (n) => vn(t, n);
  return Object.assign(r, t), r;
}, wn = ((e) => e ? tr(e) : tr);
function jr(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown") return null;
  const t = typeof e == "number" ? Math.floor(e) : parseInt(String(e), 10);
  if (isNaN(t) || t < 0) return null;
  const r = Math.floor(t / 86400), n = Math.floor(t % 86400 / 3600), i = Math.floor(t % 3600 / 60), o = t % 60, s = [];
  return r > 0 && s.push(`${r}d`), (n > 0 || r > 0) && s.push(`${n}h`), (i > 0 || n > 0 || r > 0) && s.push(`${i}m`), s.push(`${o}s`), s.join(" ");
}
function St(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { bars: 0, label: "", raw: null, color: "text-ha-muted" };
  const t = String(e), r = typeof e == "number" ? e : parseInt(t, 10);
  return isNaN(r) ? { bars: 0, label: "", raw: null, color: "text-ha-muted" } : r >= -60 ? { bars: 4, label: `${r} dBm (Excellent)`, raw: `${r} dBm`, color: "text-ok" } : r >= -70 ? { bars: 3, label: `${r} dBm (Good)`, raw: `${r} dBm`, color: "text-ok" } : r >= -80 ? { bars: 2, label: `${r} dBm (Fair)`, raw: `${r} dBm`, color: "text-warn" } : { bars: 1, label: `${r} dBm (Weak)`, raw: `${r} dBm`, color: "text-fault" };
}
function _n(e, t) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { status: "normal", label: "", volts: null, badgeClass: "text-ha-muted" };
  const r = typeof e == "number" ? e : parseFloat(String(e));
  return isNaN(r) ? { status: "normal", label: "", volts: null, badgeClass: "text-ha-muted" } : t ? { status: "critical", label: "Fault", volts: r, badgeClass: "text-fault font-bold" } : r >= 3.15 && r <= 3.45 ? { status: "normal", label: "OK", volts: r, badgeClass: "text-ok font-semibold" } : r >= 3 && r <= 3.6 ? { status: "warning", label: "Fault", volts: r, badgeClass: "text-fault font-bold" } : r < 1 ? { status: "warning", label: "Bench", volts: r, badgeClass: "text-warn" } : { status: "critical", label: "Fault", volts: r, badgeClass: "text-fault font-bold" };
}
function Te(e, t, r = {}) {
  const { withRelative: n = !1, withDatePrefix: i = !1, fallback: o = null } = r;
  if (!e) return o;
  try {
    const s = new Date(e);
    if (isNaN(s.getTime())) return o || e;
    const l = t?.locale, c = l?.time_zone || t?.config?.time_zone || void 0, d = l?.language || void 0, u = l?.time_format, b = {
      timeZone: c,
      hour: u === "12" ? "numeric" : "2-digit",
      minute: "2-digit",
      second: "2-digit"
    };
    u === "12" ? b.hour12 = !0 : u === "24" && (b.hourCycle = "h23");
    const m = new Intl.DateTimeFormat(d, b).format(s), p = Date.now() - s.getTime(), g = Math.max(0, Math.floor(p / 1e3));
    let x = "";
    g < 60 ? x = "just now" : g < 3600 ? x = `${Math.floor(g / 60)}m ago` : g < 86400 ? x = `${Math.floor(g / 3600)}h ago` : x = `${Math.floor(g / 86400)}d ago`;
    let v = "";
    if (i) {
      const w = new Intl.DateTimeFormat(d, {
        timeZone: c,
        year: "numeric",
        month: "numeric",
        day: "numeric"
      }), C = w.format(s), y = w.format(/* @__PURE__ */ new Date());
      if (C === y)
        v = "Today at ";
      else {
        const h = new Date(Date.now() - 864e5), L = w.format(h);
        C === L ? v = "Yesterday at " : v = `${new Intl.DateTimeFormat(d, {
          timeZone: c,
          month: "short",
          day: "numeric"
        }).format(s)}, `;
      }
    }
    const _ = `${v}${m}`;
    return n ? `${_} (${x})` : _;
  } catch {
    return o || e;
  }
}
function rr(e) {
  if (e === 0) return "0 Bytes";
  const t = 1024, r = ["Bytes", "KB", "MB"], n = Math.floor(Math.log(e) / Math.log(t));
  return `${parseFloat((e / Math.pow(t, n)).toFixed(2))} ${r[n]}`;
}
function He(e) {
  if (e == null) return;
  let t = String(e).trim();
  if (!t || t === "unknown" || t === "None" || t === "—" || t === "null" || t === "undefined")
    return;
  const r = /-dirty$/i.test(t);
  t = t.replace(/-dirty$/i, ""), t.includes("@") && (t = t.split("@").pop() || t);
  const n = t.match(/-g([0-9a-fA-F]{7,40})/);
  if (n) {
    const o = n[1].slice(0, 7).toLowerCase();
    return r ? `${o}-dirty` : o;
  }
  /^g[0-9a-fA-F]{7,}$/i.test(t) && (t = t.slice(1));
  const i = t.match(/^[0-9a-fA-F]{7,}/);
  if (i) {
    const o = i[0].slice(0, 7).toLowerCase();
    return r ? `${o}-dirty` : o;
  }
  if (/^[0-9a-fA-F]{4,7}$/.test(t)) {
    const o = t.toLowerCase();
    return r ? `${o}-dirty` : o;
  }
}
function Wr(e, t) {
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
      const o = i < 1e11 ? i * 1e3 : i;
      try {
        r = new Date(o).toISOString();
      } catch {
        r = e;
      }
    } else
      r = e;
  }
  if (!r) return null;
  const n = Te(r, t, {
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
function z(e) {
  if (e == null || e === "" || e === "unknown" || e === "nan")
    return;
  const t = typeof e == "number" ? e : parseFloat(String(e));
  return isNaN(t) ? void 0 : t;
}
function I(e) {
  if (e == null || e === "" || e === "unknown" || e === "None" || e === "—")
    return;
  const t = String(e).trim();
  return t.length > 0 ? t : void 0;
}
function ht(e) {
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
    return I(e);
  }
}
function Zr(e, t) {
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
    return I(e);
  }
}
function yn(e) {
  const t = e || {}, r = I(t.board_rev) || I(t.hw_rev), i = I(t.identity_status) === "genuine_calibrated", o = I(t.commit) || I(t.git_commit), s = typeof t.official_build == "boolean" ? t.official_build : void 0, l = s === !1 ? !0 : typeof t.is_community == "boolean" ? t.is_community : typeof t.community == "boolean" ? t.community : void 0, c = I(t.channel) ?? I(t.release_channel), d = {
    identitySource: ht(t.identity_source),
    hwSku: Zr(t.hw_sku, r),
    mfgBatch: I(t.mfg_batch),
    identityCrc: I(t.identity_crc),
    calVrefMv: z(t.cal_vref) ?? z(t.cal_vref_mv),
    adcDivider: z(t.adc_divider),
    boardRev: r,
    flashSizeMb: z(t.flash_size_mb),
    commitHash: He(o),
    buildTime: z(t.build_time) ?? z(t.compile_time) ?? z(t.compilation_time),
    isSigned: i,
    officialBuild: s,
    isCommunity: l,
    channel: c
  }, u = {
    runningSlot: I(t.running_slot) || I(t.active_slot) || I(t.slot),
    targetSlot: I(t.target_slot),
    otaState: I(t.ota_state),
    flashStatus: t.flash_status,
    rollbackReason: I(t.reason) || I(t.rollback_reason),
    revertedSlot: I(t.reverted_slot),
    attemptedVersion: I(t.attempted_version),
    officialBuild: s
  }, b = z(t.cold_voltage), f = z(t.v_cold_mv), m = b !== void 0 ? b : f !== void 0 ? f / 1e3 : void 0, p = I(t.hvac_lib_version) || I(t.driver_lib), g = I(t.hvac_driver) || I(t.driver_name), x = {
    supplyVoltage: z(t.supply_voltage),
    coldVoltage: m,
    voltageDipMv: z(t.voltage_dip_mv),
    powerFault: typeof t.power_fault == "boolean" ? t.power_fault : void 0,
    brownouts: z(t.brownouts),
    internalTempC: z(t.internal_temp_c),
    freeHeapKb: z(t.free_heap_kb),
    minHeapKb: z(t.min_heap_kb),
    cableDisconnected: typeof t.cable_disconnected == "boolean" ? t.cable_disconnected : void 0,
    polarityReversed: typeof t.polarity_reversed == "boolean" ? t.polarity_reversed : void 0,
    hvacOnline: typeof t.hvac_online == "boolean" ? t.hvac_online : void 0,
    latencyMs: z(t.latency_ms),
    framingErrors: z(t.framing_errors),
    parityErrors: z(t.parity_errors),
    fifoOverflows: z(t.fifo_overflows),
    busStatus: I(t.bus_status),
    baud: z(t.baud),
    profileMismatch: typeof t.profile_mismatch == "boolean" ? t.profile_mismatch : void 0,
    safeRecovery: typeof t.safe_recovery == "boolean" ? t.safe_recovery : void 0,
    unstableBoots: z(t.unstable_boots),
    hvacLibVersion: p,
    hvacDriver: g,
    outdoorTempC: z(t.outdoor_temp_c),
    compressorHz: z(t.compressor_frequency),
    wifiRssi: z(t.wifi_rssi) ?? z(t.initial_rssi),
    uptimeSeconds: z(t.uptime_s),
    officialBuild: s,
    isCommunity: l,
    channel: c
  };
  return {
    static: d,
    ota: u,
    live: x,
    raw: t
  };
}
async function j(e, t) {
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
    telemetry: yn(e.advanced_telemetry)
  };
}
const fe = /* @__PURE__ */ new Map(), Nn = (e, t) => ({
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
        (o) => {
          if (!(!o || !o.event))
            switch (o.event) {
              case "snapshot":
              case "fleet_updated": {
                const s = o.data, c = (s?.managed_nodes || o.managed_nodes || []).map(Ce), d = s?.unmanaged_candidates || o.unmanaged_candidates || [], u = s?.summary || null;
                e((b) => ({
                  fleetNodes: c,
                  unmanagedCandidates: d,
                  fleetSummary: u,
                  catalog: s?.catalog ?? b.catalog,
                  isLoading: !1
                }));
                break;
              }
              case "ota_progress": {
                const { node_id: s, entry_id: l, in_progress: c, progress: d, status: u, state: b, flash_status: f, ac_response: m } = o.data, p = c === !1 || b === "completed" || b === "failed";
                e((g) => ({
                  fleetNodes: g.fleetNodes.map((x) => x.node_id === s || l && x.entry_id === l || x.clean_mac && s && s.includes(x.clean_mac) ? {
                    ...x,
                    ota_in_progress: !p && !!c,
                    ota_state: b || x.ota_state,
                    ota_progress: d,
                    status_message: u,
                    // flash_status is STRICTLY event-driven from backend — never inferred on the frontend.
                    // Only update if the backend explicitly sends a value in this ota_progress payload.
                    flash_status: f ?? x.flash_status,
                    ac_response: m !== void 0 ? m : x.ac_response
                  } : x)
                }));
                break;
              }
              case "action_progress": {
                const { node_id: s, entry_id: l, in_progress: c, progress: d, status: u, state: b } = o.data, f = c === !1 || b === "completed" || b === "failed";
                e((m) => ({
                  fleetNodes: m.fleetNodes.map((p) => p.node_id === s || l && p.entry_id === l || p.clean_mac && s && s.includes(p.clean_mac) ? {
                    ...p,
                    action_in_progress: !f && !!c,
                    action_state: b || p.action_state,
                    action_progress: typeof d == "number" ? d : p.action_progress,
                    status_message: u
                  } : p)
                }));
                break;
              }
              case "node_status": {
                const { node_id: s, entry_id: l, is_online: c } = o.data;
                e((d) => ({
                  fleetNodes: d.fleetNodes.map((u) => u.node_id === s || l && u.entry_id === l || u.clean_mac && s && s.includes(u.clean_mac) ? { ...u, is_online: c } : u)
                }));
                break;
              }
              case "node_registered":
              case "node_updated": {
                const s = Ce(o.data.node);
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
                const { node_id: s } = o.data;
                e((l) => ({
                  fleetNodes: l.fleetNodes.filter((c) => c.node_id !== s)
                }));
                break;
              }
              case "candidates_updated": {
                e({ unmanagedCandidates: o.data.candidates || [] });
                break;
              }
              case "telemetry_updated": {
                const { node_id: s, advanced_telemetry: l } = o.data;
                e((c) => ({
                  fleetNodes: c.fleetNodes.map(
                    (d) => d.node_id === s || d.entry_id === s ? Ce({ ...d, advanced_telemetry: l }) : d
                  )
                }));
                break;
              }
            }
        },
        { type: "linkerlabs/fleet/subscribe" }
      );
    } catch (i) {
      return i?.code === "unknown_command" ? (console.debug("LinkerLabs fleet subscription endpoint not registered; backend integration not yet active."), e({ isLoading: !1 }), () => {
      }) : (console.warn("WebSocket subscription fallback to polling:", i), await n(), () => {
      });
    }
  },
  fetchFleet: async (r = !1) => {
    const { hass: n } = t();
    if (!n) return;
    r || e({ isLoading: !0 });
    const i = await j(n, {
      type: "linkerlabs/fleet/get_devices"
    });
    if (i) {
      const s = (i.managed_nodes || []).map(Ce), l = i.unmanaged_candidates || [], c = i.summary || null;
      e((d) => ({
        fleetNodes: s,
        unmanagedCandidates: l,
        fleetSummary: c,
        catalog: i.catalog ?? d.catalog,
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
        await j(r, { type: "linkerlabs/fleet/refresh" }), await j(r, { type: "linkerlabs/fleet/probe_node" }), await n(!0);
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
    const o = {
      type: "linkerlabs/fleet/probe_node"
    };
    r && (o.entry_id = r), await j(n, o), await i(!0);
  },
  restartNode: async (r) => {
    const { hass: n } = t();
    return n ? (await j(n, {
      type: "linkerlabs/fleet/restart_node",
      entry_id: r
    }))?.success ?? !1 : !1;
  },
  adoptCandidate: async (r) => {
    const { hass: n, unmanagedCandidates: i, fetchFleet: o } = t(), s = i.find(
      (c) => c.entry_id === r || c.mac === r
    );
    if (!s || !n) return !1;
    const l = await j(n, {
      type: "linkerlabs/fleet/adopt_node",
      candidate_id: s.entry_id,
      entry_id: s.entry_id,
      mac: s.mac,
      host: s.host
    });
    return l && l.success !== !1 ? (await o(!0), !0) : !1;
  },
  requestDiagnostics: async (r, n) => {
    const { minIntervalMs: i = 0, timeout: o = 4, subpath: s = "live" } = n || {}, l = t(), c = l.fleetNodes.find(
      (p) => p.entry_id === r || p.node_id === r
    ), d = c?.node_id || r, u = c?.entry_id || r, b = l.telemetryTimestamps[u] || l.telemetryTimestamps[d] || 0;
    if (i > 0 && Date.now() - b < i && c?.advanced_telemetry && Object.keys(c.advanced_telemetry).length > 0)
      return c.advanced_telemetry;
    const f = fe.get(u) || fe.get(d);
    if (f)
      return f;
    e((p) => ({
      isFetchingTelemetry: {
        ...p.isFetchingTelemetry,
        [u]: !0,
        [d]: !0
      }
    }));
    const m = (async () => {
      try {
        const { hass: p } = t(), g = new Promise((_, w) => {
          setTimeout(() => w(new Error("Telemetry request timeout")), (o + 2) * 1e3);
        }), x = j(p, {
          type: "linkerlabs/node/request_diagnostics",
          entry_id: u,
          timeout: o,
          subpath: s
        }), v = await Promise.race([x, g]);
        if (v?.diagnostics) {
          const _ = Date.now();
          return e((w) => ({
            telemetryTimestamps: {
              ...w.telemetryTimestamps,
              [u]: _,
              [d]: _
            },
            fleetNodes: w.fleetNodes.map(
              (C) => C.entry_id === u || C.node_id === d ? Ce({ ...C, advanced_telemetry: { ...C.advanced_telemetry || {}, ...v.diagnostics } }) : C
            )
          })), v.diagnostics;
        }
        return null;
      } catch {
        return null;
      } finally {
        fe.delete(u), fe.delete(d), e((p) => ({
          isFetchingTelemetry: {
            ...p.isFetchingTelemetry,
            [u]: !1,
            [d]: !1
          }
        }));
      }
    })();
    return fe.set(u, m), fe.set(d, m), m;
  },
  setVerboseDebug: async (r, n) => {
    const { hass: i, fleetNodes: o } = t(), s = o.find(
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
      const d = await j(i, {
        type: "linkerlabs/node/set_verbose_debug",
        entry_id: c,
        enabled: n
      });
      return d && d.success !== void 0 ? (e((u) => ({
        fleetNodes: u.fleetNodes.map(
          (b) => b.entry_id === c || b.node_id === l ? { ...b, is_verbose_debug: d.is_verbose_debug } : b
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
        await j(n, {
          type: "linkerlabs/fleet/focus_node",
          node_id: r
        });
      } catch {
      }
  },
  saveNodeMetadata: async (r, n) => {
    const { hass: i } = t();
    return (await j(i, {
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
function At(e) {
  return e.filter(
    (t) => t.update?.available === !0 && t.is_online !== !1 && !t.ota_in_progress
  );
}
function Qe(e) {
  return k((t) => t.fleetNodes.find((r) => r.node_id === e));
}
const kn = (e, t) => ({
  submitting: {},
  errors: {},
  changelogCache: {},
  flashNode: async (r, n, i) => {
    const { hass: o, fetchFleet: s } = t();
    if (!o?.connection) return !1;
    e((l) => ({
      submitting: { ...l.submitting, [r.node_id]: !0 },
      errors: { ...l.errors, [r.node_id]: "" }
    }));
    try {
      return await o.connection.sendMessagePromise({
        type: "linkerlabs/fleet/flash_node",
        entry_id: r.entry_id,
        target_brand: n,
        target_version: i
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
    const { hass: i, fetchFleet: o } = t(), s = await j(i, {
      type: "linkerlabs/fleet/set_node_channel",
      entry_id: r.entry_id,
      channel: n
    });
    return await o(!0), !!s?.success;
  },
  rollbackNode: async (r) => {
    const { hass: n, fleetNodes: i, fetchFleet: o } = t(), s = i.find(
      (c) => c.node_id === r || c.entry_id === r
    );
    if (!s || !n) return !1;
    const l = await j(n, {
      type: "linkerlabs/fleet/rollback_node",
      entry_id: s.entry_id,
      node_id: s.node_id
    });
    return l && l.success !== !1 ? (await o(!0), !0) : !1;
  },
  dismissRollbackAlert: async (r) => {
    const { hass: n, fleetNodes: i, fetchFleet: o } = t(), s = i.find(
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
    const l = await j(n, {
      type: "linkerlabs/fleet/dismiss_rollback_alert",
      entry_id: s.entry_id,
      node_id: s.node_id
    });
    return l && l.success !== !1 ? (await o(!0), !0) : !1;
  },
  cancelFlash: async (r) => {
    const { hass: n, fleetNodes: i, fetchFleet: o } = t(), s = i.find(
      (c) => c.node_id === r || c.entry_id === r
    );
    if (!s || !n) return !1;
    const l = await j(n, {
      type: "linkerlabs/fleet/cancel_flash",
      entry_id: s.entry_id,
      node_id: s.node_id
    });
    return l && l.success !== !1 ? (await o(!0), !0) : !1;
  },
  updateAll: async () => {
    const { hass: r, fleetNodes: n, fetchFleet: i } = t(), o = At(n), s = o.map((l) => l.node_id);
    if (!(!r || s.length === 0)) {
      e((l) => {
        const c = { ...l.submitting };
        for (const d of o) c[d.node_id] = !0;
        return { submitting: c };
      });
      try {
        await j(r, { type: "linkerlabs/fleet/batch_flash", node_ids: s });
      } finally {
        e((l) => {
          const c = { ...l.submitting };
          for (const d of o) c[d.node_id] = !1;
          return { submitting: c };
        }), await i(!0);
      }
    }
  },
  getReleaseNotes: async (r, n) => {
    const { hass: i, changelogCache: o } = t(), s = r || "latest", l = n ? `${n}/${s}` : s;
    if (o[l])
      return o[l];
    const c = await j(i, {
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
  }
}), Cn = (e, t) => ({
  subscribeTerminal: async (r, n, i, o) => {
    const { hass: s } = t();
    if (!s?.connection) return () => {
    };
    try {
      return await s.connection.subscribeMessage(
        (c) => {
          c?.type === "line" && c.line ? n(c.line) : c?.type === "history" && Array.isArray(c.history) ? i?.(c.history) : c?.type === "state" && c.state && o?.(c.state, c.detail);
        },
        {
          type: "linkerlabs/terminal/subscribe",
          entry_id: r
        }
      );
    } catch (l) {
      const c = l instanceof Error ? l.message : String(l);
      return o?.("error", c), () => {
      };
    }
  },
  sendTerminalData: async (r, n) => (await j(t().hass, {
    type: "linkerlabs/terminal/send",
    entry_id: r,
    data: n
  }))?.success ?? !1
}), Ln = (e, t) => ({
  expandedNodes: /* @__PURE__ */ new Set(),
  detailNodeId: null,
  searchQuery: "",
  activeModal: { type: null, node: null },
  setSearchQuery: (r) => e({ searchQuery: r }),
  toggleExpanded: (r) => {
    const { expandedNodes: n, fleetNodes: i, probeNode: o } = t(), s = new Set(n);
    if (s.has(r))
      s.delete(r);
    else {
      s.add(r);
      const l = i.find((c) => c.node_id === r);
      l?.is_online && o(l.entry_id);
    }
    e({ expandedNodes: s });
  },
  openDetail: (r) => {
    const { fleetNodes: n, probeNode: i } = t();
    if (r) {
      const o = n.find((s) => s.node_id === r);
      o?.is_online && i(o.entry_id);
    }
    e({ detailNodeId: r });
  },
  setActiveModal: (r, n = null, i) => {
    e({ activeModal: { type: r, node: n ?? null, targetVersion: i } });
  }
}), k = wn((e, t, r) => ({
  hass: null,
  setHass: (n) => {
    e({ hass: n });
  },
  ...Nn(e, t),
  ...kn(e, t),
  ...Cn(e, t),
  ...Ln(e, t)
}));
function Kr(e) {
  var t, r, n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var i = e.length;
    for (t = 0; t < i; t++) e[t] && (r = Kr(e[t])) && (n && (n += " "), n += r);
  } else for (r in e) e[r] && (n && (n += " "), n += r);
  return n;
}
function Yr() {
  for (var e, t, r = 0, n = "", i = arguments.length; r < i; r++) (e = arguments[r]) && (t = Kr(e)) && (n && (n += " "), n += t);
  return n;
}
function N(...e) {
  return Yr(e);
}
const Sn = q(
  ({ className: e, variant: t = "default", padding: r = "default", ...n }, i) => {
    const o = {
      default: "bg-ha-card border-ha-border text-ha-text shadow-sm",
      subtle: "bg-ha-card-subtle border-ha-border/60 text-ha-text",
      ghost: "bg-transparent border-transparent text-ha-text",
      warning: "bg-gradient-to-br from-warn/10 via-ha-card to-ha-card border-warn/30 text-ha-text shadow-sm",
      alert: "bg-fault/10 border-fault/30 text-fault"
    }, s = {
      none: "p-0",
      sm: "p-2.5 sm:p-3",
      default: "p-3.5 sm:p-4.5",
      lg: "p-4 sm:p-6"
    };
    return /* @__PURE__ */ a(
      "div",
      {
        ref: i,
        className: N(
          "rounded-xl border transition-all font-sans",
          o[t],
          s[r],
          e
        ),
        ...n
      }
    );
  }
);
Sn.displayName = "OpenCard";
const ar = ({
  icon: e,
  title: t,
  badge: r,
  actions: n,
  className: i
}) => /* @__PURE__ */ a(
  "div",
  {
    className: N(
      "flex items-center justify-between gap-2 mb-2.5 select-none",
      i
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
function pt(e) {
  return e == null || e === "" || e === "unknown" || e === "None" || e === "—" || e === "N/A" || typeof e == "number" && isNaN(e);
}
const W = ({
  value: e,
  format: t,
  unit: r,
  placeholder: n = "—",
  isMismatch: i = !1,
  mismatchReason: o,
  className: s,
  placeholderClassName: l,
  title: c
}) => {
  if (pt(e))
    return /* @__PURE__ */ a(
      "span",
      {
        className: N("text-ha-muted/60 font-mono select-none tracking-widest", l, s),
        title: c || "No telemetry received from node",
        children: n
      }
    );
  const d = t ? t(e) : e;
  return pt(d) ? /* @__PURE__ */ a(
    "span",
    {
      className: N("text-ha-muted/60 font-mono select-none tracking-widest", l, s),
      title: c || "No telemetry received from node",
      children: n
    }
  ) : /* @__PURE__ */ a(
    "span",
    {
      className: N(
        "inline-flex items-center gap-1",
        i && "text-warn font-semibold",
        s
      ),
      title: i ? o || "Telemetry mismatch detected" : c,
      children: [
        /* @__PURE__ */ a("span", { children: [
          d,
          r ? ` ${r}` : ""
        ] }),
        i && /* @__PURE__ */ a(
          "span",
          {
            className: "inline-block w-1.5 h-1.5 rounded-full bg-warn shrink-0",
            title: o || "Mismatch detected"
          }
        )
      ]
    }
  );
}, de = ({
  icon: e,
  label: t,
  value: r,
  format: n,
  unit: i,
  badge: o,
  subValue: s,
  className: l,
  variant: c = "default"
}) => /* @__PURE__ */ a(
  "div",
  {
    className: N(
      "rounded-xl border p-3 flex flex-col justify-between text-sm transition-colors shadow-xs",
      c === "default" ? "bg-ha-card border-ha-border hover:border-ha-divider" : "bg-ha-card-subtle/50 border-ha-border/60 hover:border-ha-border",
      l
    ),
    children: [
      /* @__PURE__ */ a("div", { className: "text-ha-muted text-xs font-medium flex items-center justify-between gap-1 mb-1", children: [
        /* @__PURE__ */ a("span", { className: "flex items-center gap-1.5 truncate", children: [
          e,
          /* @__PURE__ */ a("span", { className: "truncate", children: t })
        ] }),
        o
      ] }),
      /* @__PURE__ */ a("div", { className: "text-ha-text font-semibold text-sm truncate", children: ye(r) && !i && !n ? r : /* @__PURE__ */ a(W, { value: r, format: n, unit: i }) }),
      s && /* @__PURE__ */ a("div", { className: "text-xs text-ha-muted font-mono truncate mt-0.5", children: s })
    ]
  }
), qr = ({
  source: e = "telemetry",
  tooltip: t,
  className: r
}) => e === "telemetry" || e === "config" ? null : e === "entity" ? /* @__PURE__ */ a(
  "span",
  {
    className: N(
      "inline-flex items-center px-1.5 py-0.5 rounded text-xs font-sans font-medium uppercase tracking-wider bg-warn/10 text-warn border border-warn/25 shrink-0 select-none cursor-help",
      r
    ),
    title: t || "Fallback: Sourced from Home Assistant periodic entity (not live RPC telemetry)",
    children: "HA Entity"
  }
) : e === "cached" ? /* @__PURE__ */ a(
  "span",
  {
    className: N(
      "inline-flex items-center px-1.5 py-0.5 rounded text-xs font-sans font-medium uppercase tracking-wider bg-ha-card-subtle text-ha-muted border border-ha-border shrink-0 select-none cursor-help",
      r
    ),
    title: t || "Cached: Sourced from previous telemetry snapshot",
    children: "Cached"
  }
) : null, An = ({
  label: e,
  value: t,
  format: r,
  unit: n,
  isMismatch: i,
  mismatchReason: o,
  placeholder: s = "—",
  status: l = "normal",
  source: c = "telemetry",
  sourceTooltip: d,
  title: u,
  className: b
}) => {
  const f = {
    normal: "text-ha-text",
    success: "text-ok font-semibold",
    warning: "text-warn font-semibold",
    error: "text-fault font-bold",
    info: "text-info font-semibold",
    muted: "text-ha-muted"
  };
  return /* @__PURE__ */ a(
    "div",
    {
      className: N(
        "flex items-center justify-between gap-2 text-xs leading-relaxed py-0.5 px-1 rounded hover:bg-ha-card-subtle transition-colors",
        b
      ),
      title: u,
      children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted shrink-0 select-none", children: e }),
        /* @__PURE__ */ a("div", { className: "flex items-center justify-end gap-1.5 max-w-[70%]", children: [
          /* @__PURE__ */ a(
            "div",
            {
              className: N(
                "font-mono text-right truncate",
                f[l]
              ),
              children: ye(t) && !n && !r ? t : /* @__PURE__ */ a(
                W,
                {
                  value: t,
                  format: r,
                  unit: n,
                  placeholder: s,
                  isMismatch: i,
                  mismatchReason: o
                }
              )
            }
          ),
          /* @__PURE__ */ a(qr, { source: c, tooltip: d })
        ] })
      ]
    }
  );
};
var Hn = "M6.59,0.66C8.93,-1.15 11.47,1.06 12.04,4.5C12.47,4.5 12.89,4.62 13.27,4.84C13.79,4.24 14.25,3.42 14.07,2.5C13.65,0.35 16.06,-1.39 18.35,1.58C20.16,3.92 17.95,6.46 14.5,7.03C14.5,7.46 14.39,7.89 14.16,8.27C14.76,8.78 15.58,9.24 16.5,9.06C18.63,8.64 20.38,11.04 17.41,13.34C15.07,15.15 12.53,12.94 11.96,9.5C11.53,9.5 11.11,9.37 10.74,9.15C10.22,9.75 9.75,10.58 9.93,11.5C10.35,13.64 7.94,15.39 5.65,12.42C3.83,10.07 6.05,7.53 9.5,6.97C9.5,6.54 9.63,6.12 9.85,5.74C9.25,5.23 8.43,4.76 7.5,4.94C5.37,5.36 3.62,2.96 6.59,0.66M5,16H7A2,2 0 0,1 9,18V24H7V22H5V24H3V18A2,2 0 0,1 5,16M5,18V20H7V18H5M12.93,16H15L12.07,24H10L12.93,16M18,16H21V18H18V22H21V24H18A2,2 0 0,1 16,22V18A2,2 0 0,1 18,16Z", Vn = "M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z", Mn = "M8.27,3L3,8.27V15.73L8.27,21H15.73C17.5,19.24 21,15.73 21,15.73V8.27L15.73,3M9.1,5H14.9L19,9.1V14.9L14.9,19H9.1L5,14.9V9.1M11,15H13V17H11V15M11,7H13V13H11V7", Tn = "M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16", $n = "M19.5,3.09L15,7.59V4H13V11H20V9H16.41L20.91,4.5L19.5,3.09M4,13V15H7.59L3.09,19.5L4.5,20.91L9,16.41V20H11V13H4Z", Dn = "M11,4H13V16L18.5,10.5L19.92,11.92L12,19.84L4.08,11.92L5.5,10.5L11,16V4Z", Fn = "M10,21V19H6.41L10.91,14.5L9.5,13.09L5,17.59V14H3V21H10M14.5,10.91L19,6.41V10H21V3H14V5H17.59L13.09,9.5L14.5,10.91Z", Pn = "M12,7L17,12H14V16H10V12H7L12,7M12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20Z", Rn = "M20,8H17.19C16.74,7.2 16.12,6.5 15.37,6L17,4.41L15.59,3L13.42,5.17C12.96,5.06 12.5,5 12,5C11.5,5 11.05,5.06 10.59,5.17L8.41,3L7,4.41L8.62,6C7.87,6.5 7.26,7.21 6.81,8H4V10H6.09C6.03,10.33 6,10.66 6,11V12H4V14H6V15C6,15.34 6.03,15.67 6.09,16H4V18H6.81C8.47,20.87 12.14,21.84 15,20.18C15.91,19.66 16.67,18.9 17.19,18H20V16H17.91C17.97,15.67 18,15.34 18,15V14H20V12H18V11C18,10.66 17.97,10.33 17.91,10H20V8M16,15A4,4 0 0,1 12,19A4,4 0 0,1 8,15V11A4,4 0 0,1 12,7A4,4 0 0,1 16,11V15M14,10V12H10V10H14M10,14H14V16H10V14Z", En = "M7.05 3.5C5.68 4.88 5.68 7.1 7.05 8.47L15.54 16.95C16.12 17.54 16.12 18.5 15.54 19.07C14.95 19.66 14 19.66 13.41 19.07L9.17 14.83L10.23 13.77L6.7 10.23L6.34 10.59L4.93 9.17C4.54 8.78 3.91 8.78 3.5 9.17L2.1 10.59C1.71 11 1.71 11.61 2.1 12L3.5 13.41L3.16 13.77L6.7 17.3L7.76 16.24L12 20.5C13.37 21.85 15.58 21.85 16.95 20.5C18.32 19.12 18.32 16.9 16.95 15.54L8.46 7.05C7.88 6.46 7.88 5.5 8.46 4.93C9.05 4.34 10 4.34 10.59 4.93L14.83 9.17L13.77 10.23L17.3 13.77L17.66 13.41L19.07 14.83C19.46 15.22 20.1 15.22 20.5 14.83L21.9 13.41C22.29 13 22.29 12.39 21.9 12L20.5 10.59L20.84 10.23L17.3 6.7L16.24 7.76L12 3.5C10.63 2.15 8.42 2.15 7.05 3.5M2.81 11.29L4.22 9.88L5.64 11.29L4.22 12.71M18.36 12.71L19.78 11.29L21.19 12.71L19.78 14.12Z", On = "M12 12H17V17H12V12M19 3H18V1H16V3H8V1H6V3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M19 5V7H5V5H19M5 19V9H19V19H5Z", zn = "M12 2C17.5 2 22 6.5 22 12S17.5 22 12 22 2 17.5 2 12 6.5 2 12 2M12 4C10.1 4 8.4 4.6 7.1 5.7L18.3 16.9C19.3 15.5 20 13.8 20 12C20 7.6 16.4 4 12 4M16.9 18.3L5.7 7.1C4.6 8.4 4 10.1 4 12C4 16.4 7.6 20 12 20C13.9 20 15.6 19.4 16.9 18.3Z", In = "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z", Bn = "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z", Un = "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z", jn = "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z", Wn = "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z", Zn = "M6,4H18V5H21V7H18V9H21V11H18V13H21V15H18V17H21V19H18V20H6V19H3V17H6V15H3V13H6V11H3V9H6V7H3V5H6V4M11,15V18H12V15H11M13,15V18H14V15H13M15,15V18H16V15H15Z", Kn = "M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z", Yn = "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z", qn = "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z", Gn = "M6.5 20Q4.22 20 2.61 18.43 1 16.85 1 14.58 1 12.63 2.17 11.1 3.35 9.57 5.25 9.15 5.88 6.85 7.75 5.43 9.63 4 12 4 14.93 4 16.96 6.04 19 8.07 19 11 20.73 11.2 21.86 12.5 23 13.78 23 15.5 23 17.38 21.69 18.69 20.38 20 18.5 20H13Q12.18 20 11.59 19.41 11 18.83 11 18V12.85L9.4 14.4L8 13L12 9L16 13L14.6 14.4L13 12.85V18H18.5Q19.55 18 20.27 17.27 21 16.55 21 15.5 21 14.45 20.27 13.73 19.55 13 18.5 13H17V11Q17 8.93 15.54 7.46 14.08 6 12 6 9.93 6 8.46 7.46 7 8.93 7 11H6.5Q5.05 11 4.03 12.03 3 13.05 3 14.5 3 15.95 4.03 17 5.05 18 6.5 18H9V20M12 13Z", Xn = "M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z", Qn = "M20,19V7H4V19H20M20,3A2,2 0 0,1 22,5V19A2,2 0 0,1 20,21H4A2,2 0 0,1 2,19V5C2,3.89 2.9,3 4,3H20M13,17V15H18V17H13M9.58,13L5.57,9H8.4L11.7,12.3C12.09,12.69 12.09,13.33 11.7,13.72L8.42,17H5.59L9.58,13Z", Jn = "M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z", eo = "M17 3H5C3.89 3 3 3.9 3 5V19C3 20.1 3.89 21 5 21H19C20.1 21 21 20.1 21 19V7L17 3M19 19H5V5H16.17L19 7.83V19M12 12C10.34 12 9 13.34 9 15S10.34 18 12 18 15 16.66 15 15 13.66 12 12 12M6 6H15V10H6V6Z", to = "M19,1L17.74,3.75L15,5L17.74,6.26L19,9L20.25,6.26L23,5L20.25,3.75M9,4L6.5,9.5L1,12L6.5,14.5L9,20L11.5,14.5L17,12L11.5,9.5M19,15L17.74,17.74L15,19L17.74,20.25L19,23L20.25,20.25L23,19L20.25,17.74", ro = "M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z", ao = "M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z", no = "M14,2L20,8V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2H14M18,20V9H13V4H6V20H18M12,12L16,16H13.5V19H10.5V16H8L12,12Z", oo = "M7,2H17L13.5,9H17L10,22V14H7V2M9,4V12H12V14.66L14,11H10.24L13.76,4H9Z", io = "M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M12,4A6,6 0 0,0 6,10C6,13.31 8.69,16 12.1,16L11.22,13.77C10.95,13.29 11.11,12.68 11.59,12.4L12.45,11.9C12.93,11.63 13.54,11.79 13.82,12.27L15.74,14.69C17.12,13.59 18,11.9 18,10A6,6 0 0,0 12,4M12,9A1,1 0 0,1 13,10A1,1 0 0,1 12,11A1,1 0 0,1 11,10A1,1 0 0,1 12,9M7,18A1,1 0 0,0 6,19A1,1 0 0,0 7,20A1,1 0 0,0 8,19A1,1 0 0,0 7,18M12.09,13.27L14.58,19.58L17.17,18.08L12.95,12.77L12.09,13.27Z", so = "M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3", lo = "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z", co = "M12,18.54L19.37,12.8L21,14.07L12,21.07L3,14.07L4.62,12.81L12,18.54M12,16L3,9L12,2L21,9L12,16M12,4.53L6.26,9L12,13.47L17.74,9L12,4.53Z", uo = "M12,4V2A10,10 0 0,0 2,12H4A8,8 0 0,1 12,4Z", mo = "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z", ho = "M14,19H18V5H14M6,19H10V5H6V19Z", po = "M8,5.14V19.14L19,12.14L8,5.14Z", fo = "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z", bo = "M3,13H5.79L10.1,4.79L11.28,13.75L14.5,9.66L17.83,13H21V15H17L14.67,12.67L9.92,18.73L8.94,11.31L7,15H3V13Z", go = "M12,10A2,2 0 0,1 14,12C14,12.5 13.82,12.94 13.53,13.29L16.7,22H14.57L12,14.93L9.43,22H7.3L10.47,13.29C10.18,12.94 10,12.5 10,12A2,2 0 0,1 12,10M12,8A4,4 0 0,0 8,12C8,12.5 8.1,13 8.28,13.46L7.4,15.86C6.53,14.81 6,13.47 6,12A6,6 0 0,1 12,6A6,6 0 0,1 18,12C18,13.47 17.47,14.81 16.6,15.86L15.72,13.46C15.9,13 16,12.5 16,12A4,4 0 0,0 12,8M12,4A8,8 0 0,0 4,12C4,14.36 5,16.5 6.64,17.94L5.92,19.94C3.54,18.11 2,15.23 2,12A10,10 0 0,1 12,2A10,10 0 0,1 22,12C22,15.23 20.46,18.11 18.08,19.94L17.36,17.94C19,16.5 20,14.36 20,12A8,8 0 0,0 12,4Z", xo = "M17.65,6.35C16.2,4.9 14.21,4 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z", vo = "M12,4C14.1,4 16.1,4.8 17.6,6.3C20.7,9.4 20.7,14.5 17.6,17.6C15.8,19.5 13.3,20.2 10.9,19.9L11.4,17.9C13.1,18.1 14.9,17.5 16.2,16.2C18.5,13.9 18.5,10.1 16.2,7.7C15.1,6.6 13.5,6 12,6V10.6L7,5.6L12,0.6V4M6.3,17.6C3.7,15 3.3,11 5.1,7.9L6.6,9.4C5.5,11.6 5.9,14.4 7.8,16.2C8.3,16.7 8.9,17.1 9.6,17.4L9,19.4C8,19 7.1,18.4 6.3,17.6Z", wo = "M16.89,15.5L18.31,16.89C19.21,15.73 19.76,14.39 19.93,13H17.91C17.77,13.87 17.43,14.72 16.89,15.5M13,17.9V19.92C14.39,19.75 15.74,19.21 16.9,18.31L15.46,16.87C14.71,17.41 13.87,17.76 13,17.9M19.93,11C19.76,9.61 19.21,8.27 18.31,7.11L16.89,8.53C17.43,9.28 17.77,10.13 17.91,11M15.55,5.55L11,1V4.07C7.06,4.56 4,7.92 4,12C4,16.08 7.05,19.44 11,19.93V17.91C8.16,17.43 6,14.97 6,12C6,9.03 8.16,6.57 11,6.09V10L15.55,5.55Z", _o = "M2,21L23,12L2,3V10L17,12L2,14V21Z", yo = "M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M11,7H13V13H11V7M11,15H13V17H11V15Z", No = "M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M10,17L6,13L7.41,11.59L10,14.17L16.59,7.58L18,9", ko = "M13,14C9.64,14 8.54,15.35 8.18,16.24C9.25,16.7 10,17.76 10,19A3,3 0 0,1 7,22A3,3 0 0,1 4,19C4,17.69 4.83,16.58 6,16.17V7.83C4.83,7.42 4,6.31 4,5A3,3 0 0,1 7,2A3,3 0 0,1 10,5C10,6.31 9.17,7.42 8,7.83V13.12C8.88,12.47 10.16,12 12,12C14.67,12 15.56,10.66 15.85,9.77C14.77,9.32 14,8.25 14,7A3,3 0 0,1 17,4A3,3 0 0,1 20,7C20,8.34 19.12,9.5 17.91,9.86C17.65,11.29 16.68,14 13,14M7,18A1,1 0 0,0 6,19A1,1 0 0,0 7,20A1,1 0 0,0 8,19A1,1 0 0,0 7,18M7,4A1,1 0 0,0 6,5A1,1 0 0,0 7,6A1,1 0 0,0 8,5A1,1 0 0,0 7,4M17,6A1,1 0 0,0 16,7A1,1 0 0,0 17,8A1,1 0 0,0 18,7A1,1 0 0,0 17,6Z", Co = "M21,9L17,5V8H10V10H17V13M7,11L3,15L7,19V16H14V14H7V11Z", Lo = "M5,3C3.89,3 3,3.89 3,5V19C3,20.11 3.89,21 5,21H19C20.11,21 21,20.11 21,19V5C21,3.89 20.11,3 19,3H5M5,5H19V19H5V5M7,7V9H17V7H7M7,11V13H17V11H7M7,15V17H14V15H7Z", So = "M9,3V4H4V6H5V19A2,2 0 0,0 7,21H17A2,2 0 0,0 19,19V6H20V4H15V3H9M7,6H17V19H7V6M9,8V17H11V8H9M13,8V17H15V8H13Z", Ao = "M3,17V19H9V17H3M3,5V7H13V5H3M13,21V19H21V17H13V15H11V21H13M7,9V11H3V13H7V15H9V9H7M21,13V11H11V13H21M15,9H17V7H21V5H17V3H15V9Z", Ho = "M13.5,7A6.5,6.5 0 0,1 20,13.5A6.5,6.5 0 0,1 13.5,20H10V18H13.5C16,18 18,16 18,13.5C18,11 16,9 13.5,9H7.83L10.91,12.09L9.5,13.5L4,8L9.5,2.5L10.92,3.91L7.83,7H13.5M6,18H8V20H6V18Z", Vo = "M12,21L15.6,16.2C14.6,15.45 13.35,15 12,15C10.65,15 9.4,15.45 8.4,16.2L12,21M12,3C7.95,3 4.21,4.34 1.2,6.6L3,9C5.5,7.12 8.62,6 12,6C15.38,6 18.5,7.12 21,9L22.8,6.6C19.79,4.34 16.05,3 12,3M12,9C9.3,9 6.81,9.89 4.8,11.4L6.6,13.8C8.1,12.67 9.97,12 12,12C14.03,12 15.9,12.67 17.4,13.8L19.2,11.4C17.19,9.89 14.7,9 12,9Z", Mo = "M2.28,3L1,4.27L2.47,5.74C2.04,6 1.61,6.29 1.2,6.6L3,9C3.53,8.6 4.08,8.25 4.66,7.93L6.89,10.16C6.15,10.5 5.44,10.91 4.8,11.4L6.6,13.8C7.38,13.22 8.26,12.77 9.2,12.47L11.75,15C10.5,15.07 9.34,15.5 8.4,16.2L12,21L14.46,17.73L17.74,21L19,19.72M12,3C9.85,3 7.8,3.38 5.9,4.07L8.29,6.47C9.5,6.16 10.72,6 12,6C15.38,6 18.5,7.11 21,9L22.8,6.6C19.79,4.34 16.06,3 12,3M12,9C11.62,9 11.25,9 10.88,9.05L14.07,12.25C15.29,12.53 16.43,13.07 17.4,13.8L19.2,11.4C17.2,9.89 14.7,9 12,9Z", To = "M21,5H3V7H21V5M3,19H10V17H3V19M3,13H18C19,13 20,13.43 20,15C20,16.57 19,17 18,17H16V15L12,18L16,21V19H18C20.95,19 22,17.73 22,15C22,12.28 21,11 18,11H3V13Z";
function H(e, t) {
  const r = ({ className: n, title: i, ...o }) => /* @__PURE__ */ a(
    "svg",
    {
      viewBox: "0 0 24 24",
      width: "24",
      height: "24",
      fill: "currentColor",
      "aria-hidden": i ? void 0 : !0,
      role: i ? "img" : void 0,
      className: n,
      ...o,
      children: [
        i && /* @__PURE__ */ a("title", { children: i }),
        /* @__PURE__ */ a("path", { d: e })
      ]
    }
  );
  return r.displayName = t, r;
}
const Ve = H(bo, "Activity"), ft = H(Hn, "AirConditioner"), Gr = H(Vn, "AlertCircle"), at = H(Mn, "AlertOctagon"), Ht = H(Tn, "AlertTriangle"), Xr = H(Dn, "ArrowDown"), $o = H(Pn, "ArrowUpCircle");
H(zn, "Ban");
H(Rn, "Bug");
const Do = H(En, "Cable");
H(On, "Calendar");
const se = H(In, "Check"), Ze = H(Bn, "CheckCircle2"), Vt = H(Un, "ChevronDown"), Fo = H(jn, "ChevronRight");
H(Wn, "ChevronUp");
const nr = H(Kn, "Circle"), Po = H(Yn, "Clock"), Mt = H(Jn, "Copy"), Je = H(Zn, "Cpu"), Ro = H(ao, "Download"), Tt = H(Lo, "FileText"), bt = H(no, "FileUp"), Eo = H(ko, "GitBranch"), Qr = H(io, "HardDrive"), Jr = H(so, "History"), gt = H(lo, "Info"), Ke = H(co, "Layers"), J = H(uo, "Loader2"), Oo = H(Fn, "Maximize2"), zo = H($n, "Minimize2"), Io = H(ro, "MoreVertical"), Bo = H(ho, "Pause"), Uo = H(po, "Play"), jo = H(fo, "Plus"), Wo = H(go, "Radio"), Zo = H(xo, "RefreshCw"), ea = H(vo, "RotateCcw"), Ko = H(wo, "RotateCw"), Yo = H(eo, "Save"), $t = H(mo, "Search"), qo = H(_o, "Send"), ta = H(Xn, "Settings");
H(yo, "ShieldAlert");
const Me = H(No, "ShieldCheck"), Go = H(Ao, "Sliders");
H(to, "Sparkles");
const Xo = H(Co, "SwapHorizontal"), Dt = H(Qn, "Terminal"), Qo = H(So, "Trash2"), Jo = H(Ho, "Undo"), ei = H(Gn, "UploadCloud"), ti = H(Vo, "Wifi"), ra = H(Mo, "WifiOff"), ri = H(To, "WrapText"), et = H(qn, "X"), aa = H(oo, "Zap"), Ft = Xe({}), ai = ({ open: e, onOpenChange: t, children: r }) => /* @__PURE__ */ a(Ft.Provider, { value: { open: e, onOpenChange: t }, children: r }), na = q(({ className: e, ...t }, r) => {
  const { onOpenChange: n } = te(Ft);
  return /* @__PURE__ */ a(
    "div",
    {
      ref: r,
      onClick: () => n?.(!1),
      className: N(
        "fixed inset-0 z-50 bg-black/80 backdrop-blur-xs transition-opacity animate-in fade-in duration-150",
        e
      ),
      ...t
    }
  );
});
na.displayName = "DialogOverlay";
const ni = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
  full: "max-w-6xl"
}, oa = q(({ className: e, children: t, size: r = "md", overlayClassName: n, ...i }, o) => {
  const { open: s, onOpenChange: l } = te(Ft), c = un();
  if (Y(() => {
    if (!s) return;
    const u = (b) => {
      b.key === "Escape" && l?.(!1);
    };
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u);
  }, [s, l]), !s) return null;
  const d = /* @__PURE__ */ a(
    "div",
    {
      className: N(
        "fixed inset-0 z-50 overflow-y-auto overscroll-contain p-2 sm:p-4 md:p-6 flex min-h-full items-center justify-center",
        n
      ),
      children: [
        /* @__PURE__ */ a(na, {}),
        /* @__PURE__ */ a(
          "div",
          {
            ref: o,
            role: "dialog",
            "aria-modal": "true",
            className: N(
              "relative z-50 flex flex-col w-full my-auto min-h-0",
              // Responsive max height preventing off-screen overflow on mobile
              "max-h-[calc(100vh-1.5rem)] max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100vh-3rem)] sm:max-h-[calc(100dvh-3rem)]",
              // Size tiers
              ni[r],
              // Theme styling
              "border border-ha-border bg-ha-card text-ha-text shadow-2xl rounded-2xl sm:rounded-xl",
              // Internal spacing
              "p-4 sm:p-6 gap-3 sm:gap-4",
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
                    /* @__PURE__ */ a(et, { className: "h-4 w-4" }),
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
  return c ? Dr(d, c) : d;
});
oa.displayName = "DialogContent";
const ia = ({
  className: e,
  ...t
}) => /* @__PURE__ */ a(
  "div",
  {
    className: N(
      "flex-1 min-h-0 overflow-y-auto overscroll-contain pr-1 -mr-1",
      e
    ),
    ...t
  }
);
ia.displayName = "DialogBody";
const sa = ({
  className: e,
  ...t
}) => /* @__PURE__ */ a(
  "div",
  {
    className: N(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      e
    ),
    ...t
  }
);
sa.displayName = "DialogHeader";
const la = ({
  className: e,
  ...t
}) => /* @__PURE__ */ a(
  "div",
  {
    className: N(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      e
    ),
    ...t
  }
);
la.displayName = "DialogFooter";
const ca = q(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "h2",
  {
    ref: r,
    className: N(
      "text-lg font-semibold leading-none tracking-tight text-foreground",
      e
    ),
    ...t
  }
));
ca.displayName = "DialogTitle";
const da = q(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "p",
  {
    ref: r,
    className: N("text-sm text-muted-foreground", e),
    ...t
  }
));
da.displayName = "DialogDescription";
const re = ({
  open: e,
  onOpenChange: t,
  size: r = "md",
  title: n,
  subtitle: i,
  icon: o,
  iconClassName: s,
  badge: l,
  headerActions: c,
  footer: d,
  children: u,
  className: b,
  bodyClassName: f
}) => /* @__PURE__ */ a(ai, { open: e, onOpenChange: t, children: /* @__PURE__ */ a(oa, { size: r, className: N("overflow-hidden", b), children: [
  (n || o || i || c) && /* @__PURE__ */ a(sa, { className: "border-b border-ha-border pb-3 sm:pb-4 text-left", children: /* @__PURE__ */ a("div", { className: "flex flex-wrap items-start justify-between gap-3 pr-8", children: [
    /* @__PURE__ */ a("div", { className: "flex items-start gap-2.5 sm:gap-3 min-w-0", children: [
      o && /* @__PURE__ */ a(
        "div",
        {
          className: N(
            "h-9 w-9 sm:h-10 sm:w-10 rounded-xl shrink-0 flex items-center justify-center border border-ha-border bg-ha-card-subtle text-ha-primary",
            s
          ),
          children: o
        }
      ),
      /* @__PURE__ */ a("div", { className: "min-w-0 space-y-0.5", children: [
        n && /* @__PURE__ */ a(ca, { className: "text-sm sm:text-base font-semibold text-ha-text flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ a("span", { children: n }),
          l
        ] }),
        i && /* @__PURE__ */ a(da, { className: "text-xs text-ha-muted leading-relaxed line-clamp-2 sm:line-clamp-none", children: i })
      ] })
    ] }),
    c && /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 shrink-0 self-center", children: c })
  ] }) }),
  u && /* @__PURE__ */ a(ia, { className: N("py-1", f), children: u }),
  d && /* @__PURE__ */ a(la, { className: "pt-2 sm:pt-3 border-t border-ha-border", children: d })
] }) }), Le = ({
  icon: e,
  title: t,
  description: r,
  badge: n,
  children: i,
  disabled: o = !1,
  onClick: s,
  className: l,
  noBorder: c = !1
}) => /* @__PURE__ */ a(
  "div",
  {
    onClick: o ? void 0 : s,
    className: N(
      "py-3 sm:py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4",
      !c && "border-b border-ha-border/60",
      o && "opacity-50 pointer-events-none",
      s && !o && "cursor-pointer hover:bg-ha-card-subtle/40 -mx-2 px-2 rounded-lg transition-colors",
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
), or = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, ir = Yr, ua = (e, t) => (r) => {
  var n;
  if (t?.variants == null) return ir(e, r?.class, r?.className);
  const { variants: i, defaultVariants: o } = t, s = Object.keys(i).map((d) => {
    const u = r?.[d], b = o?.[d];
    if (u === null) return null;
    const f = or(u) || or(b);
    return i[d][f];
  }), l = r && Object.entries(r).reduce((d, u) => {
    let [b, f] = u;
    return f === void 0 || (d[b] = f), d;
  }, {}), c = t == null || (n = t.compoundVariants) === null || n === void 0 ? void 0 : n.reduce((d, u) => {
    let { class: b, className: f, ...m } = u;
    return Object.entries(m).every((p) => {
      let [g, x] = p;
      return Array.isArray(x) ? x.includes({
        ...o,
        ...l
      }[g]) : {
        ...o,
        ...l
      }[g] === x;
    }) ? [
      ...d,
      b,
      f
    ] : d;
  }, []);
  return ir(e, s, c, r?.class, r?.className);
}, oi = ua(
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
), T = q(
  ({
    className: e,
    variant: t,
    size: r,
    isLoading: n = !1,
    loadingText: i,
    leftIcon: o,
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
      className: N(oi({ variant: t, size: r, className: e })),
      ...d,
      children: n ? /* @__PURE__ */ a(E, { children: [
        /* @__PURE__ */ a(J, { className: "h-3.5 w-3.5 animate-spin shrink-0 mr-1.5" }),
        /* @__PURE__ */ a("span", { children: i || l })
      ] }) : /* @__PURE__ */ a(E, { children: [
        o && /* @__PURE__ */ a("span", { className: "mr-1.5 shrink-0 inline-flex items-center", children: o }),
        l,
        s && /* @__PURE__ */ a("span", { className: "ml-1.5 shrink-0 inline-flex items-center", children: s })
      ] })
    }
  )
);
T.displayName = "Button";
const ii = ({
  open: e,
  onClose: t,
  title: r,
  description: n,
  icon: i,
  iconContainerClass: o = "bg-warn/10 text-warn border border-warn/20",
  confirmLabel: s,
  confirmingLabel: l,
  confirmedLabel: c,
  confirmButtonClass: d = "bg-warn hover:bg-warn/90 text-primary-foreground",
  onConfirm: u
}) => {
  const [b, f] = A(!1), [m, p] = A(!1), g = () => {
    b || (p(!1), t());
  };
  return /* @__PURE__ */ a(
    re,
    {
      open: e,
      onOpenChange: g,
      size: "sm",
      icon: i,
      iconClassName: o,
      title: r,
      subtitle: n,
      footer: /* @__PURE__ */ a("div", { className: "flex items-center justify-end gap-2 w-full", children: [
        /* @__PURE__ */ a(
          T,
          {
            variant: "outline",
            size: "sm",
            disabled: b,
            onClick: g,
            className: "text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ a(
          T,
          {
            size: "sm",
            disabled: b || m,
            onClick: async () => {
              f(!0);
              try {
                await u(), p(!0), setTimeout(() => {
                  g();
                }, 1200);
              } finally {
                f(!1);
              }
            },
            className: `text-xs font-medium flex items-center gap-1.5 transition-colors ${d}`,
            children: [
              b ? /* @__PURE__ */ a(J, { className: "h-3.5 w-3.5 animate-spin" }) : m ? /* @__PURE__ */ a(se, { className: "h-3.5 w-3.5 text-ok" }) : null,
              /* @__PURE__ */ a("span", { children: m ? c : b ? l : s })
            ]
          }
        )
      ] })
    }
  );
};
var si = { "": ["<em>", "</em>"], _: ["<strong>", "</strong>"], "*": ["<strong>", "</strong>"], "~": ["<s>", "</s>"], "\n": ["<br />"], " ": ["<br />"], "-": ["<hr />"] };
function sr(e) {
  return e.replace(RegExp("^" + (e.match(/^(\t| )+/) || "")[0], "gm"), "");
}
function Se(e) {
  return (e + "").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function xt(e, t) {
  var r, n, i, o, s, l = /((?:^|\n+)(?:\n---+|\* \*(?: \*)+)\n)|(?:^``` *(\w*)\n([\s\S]*?)\n```$)|((?:(?:^|\n+)(?:\t|  {2,}).+)+\n*)|((?:(?:^|\n)([>*+-]|\d+\.)\s+.*)+)|(?:!\[([^\]]*?)\]\(([^)]+?)\))|(\[)|(\](?:\(([^)]+?)\))?)|(?:(?:^|\n+)([^\s].*)\n(-{3,}|={3,})(?:\n+|$))|(?:(?:^|\n+)(#{1,6})\s*(.+)(?:\n+|$))|(?:`([^`].*?)`)|(  \n\n*|\n{2,}|__|\*\*|[_*]|~~)/gm, c = [], d = "", u = t || {}, b = 0;
  function f(p) {
    var g = si[p[1] || ""], x = c[c.length - 1] == p;
    return g ? g[1] ? (x ? c.pop() : c.push(p), g[0 | x]) : g[0] : p;
  }
  function m() {
    for (var p = ""; c.length; ) p += f(c[c.length - 1]);
    return p;
  }
  for (e = e.replace(/^\[(.+?)\]:\s*(.+)$/gm, function(p, g, x) {
    return u[g.toLowerCase()] = x, "";
  }).replace(/^\n+|\n+$/g, ""); i = l.exec(e); ) n = e.substring(b, i.index), b = l.lastIndex, r = i[0], n.match(/[^\\](\\\\)*\\$/) || ((s = i[3] || i[4]) ? r = '<pre class="code ' + (i[4] ? "poetry" : i[2].toLowerCase()) + '"><code' + (i[2] ? ' class="language-' + i[2].toLowerCase() + '"' : "") + ">" + sr(Se(s).replace(/^\n+|\n+$/g, "")) + "</code></pre>" : (s = i[6]) ? (s.match(/\./) && (i[5] = i[5].replace(/^\d+/gm, "")), o = xt(sr(i[5].replace(/^\s*[>*+.-]/gm, ""))), s == ">" ? s = "blockquote" : (s = s.match(/\./) ? "ol" : "ul", o = o.replace(/^(.*)(\n|$)/gm, "<li>$1</li>")), r = "<" + s + ">" + o + "</" + s + ">") : i[8] ? r = '<img src="' + Se(i[8]) + '" alt="' + Se(i[7]) + '">' : i[10] ? (d = d.replace("<a>", '<a href="' + Se(i[11] || u[n.toLowerCase()]) + '">'), r = m() + "</a>") : i[9] ? r = "<a>" : i[12] || i[14] ? r = "<" + (s = "h" + (i[14] ? i[14].length : i[13] > "=" ? 1 : 2)) + ">" + xt(i[12] || i[15], u) + "</" + s + ">" : i[16] ? r = "<code>" + Se(i[16]) + "</code>" : (i[17] || i[1]) && (r = f(i[17] || "--"))), d += n, d += r;
  return (d + e.substring(b) + m()).replace(/^\n+|\n+$/g, "");
}
const lr = 233, cr = 2882360370, li = 1330140739, ci = 1984 * 1024, di = ["linkerlabs.openhvac", "openhvac"];
function ue(e, t, r) {
  const n = [];
  for (let i = 0; i < r; i++) {
    const o = e.getUint8(t + i);
    if (o === 0) break;
    n.push(o);
  }
  return String.fromCharCode(...n).trim();
}
async function ui(e) {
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
  if (t > ci)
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
  const r = Math.min(t, 256 * 1024), i = await e.slice(0, r).arrayBuffer(), o = new DataView(i), s = o.getUint8(0);
  if (s !== lr)
    return {
      isValid: !1,
      projectName: "unknown",
      version: "unknown",
      brand: "unknown",
      buildTimestamp: "unknown",
      idfVersion: "unknown",
      elfSha256: "—",
      fileSize: t,
      rejectionReason: `Invalid ESP32 image header: expected magic byte 0x${lr.toString(16).toUpperCase()}, found 0x${s.toString(16).toUpperCase()}.`
    };
  let l = -1;
  const c = r - 176;
  for (let w = 32; w <= c; w += 4)
    if (o.getUint32(w, !0) === cr) {
      l = w;
      break;
    }
  if (l === -1) {
    for (let w = 0; w <= c; w++)
      if (o.getUint32(w, !0) === cr) {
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
  const d = ue(o, l + 16, 32), u = ue(o, l + 48, 32), b = ue(o, l + 80, 16), f = ue(o, l + 96, 16), m = ue(o, l + 112, 32);
  let p = "";
  for (let w = 0; w < 32; w++) {
    const C = o.getUint8(l + 144 + w);
    p += C.toString(16).padStart(2, "0");
  }
  const g = u.toLowerCase();
  if (!di.some(
    (w) => g === w || g.startsWith(`${w}.`) || g.startsWith(`${w}-`)
  ))
    return {
      isValid: !1,
      projectName: u || "unknown",
      version: d || "unknown",
      brand: "unknown",
      buildTimestamp: `${f} ${b}`.trim() || "unknown",
      idfVersion: m || "unknown",
      elfSha256: p,
      fileSize: t,
      rejectionReason: `Foreign project binary rejected ('${u || "unknown"}'). Only official LinkerLabs OpenHVAC firmware ('linkerlabs.openhvac') is allowed.`
    };
  let v = "universal", _ = d;
  for (let w = 0; w <= r - 80; w += 4)
    if (o.getUint32(w, !0) === li) {
      const C = ue(o, w + 8, 16), y = ue(o, w + 24, 16);
      C && (v = C), y && (_ = y);
      break;
    }
  return {
    isValid: !0,
    projectName: u,
    version: _ || "custom",
    brand: v,
    buildTimestamp: `${f} ${b}`.trim() || "unknown",
    idfVersion: m,
    elfSha256: p,
    fileSize: t
  };
}
function mi(e, t) {
  const r = k((y) => y.hass), n = k((y) => y.fetchFleet), [i, o] = A(null), [s, l] = A(null), [c, d] = A(!1), [u, b] = A(!1), [f, m] = A(0), [p, g] = A(null), [x, v] = A(null), _ = K(async (y) => {
    o(y), g(null), v(null), d(!0);
    try {
      const h = await ui(y);
      l(h), h.isValid || g(h.rejectionReason || "Invalid firmware image.");
    } catch (h) {
      const L = h instanceof Error ? h.message : String(h);
      g(`Failed to inspect binary: ${L}`), l(null);
    } finally {
      d(!1);
    }
  }, []), w = K(() => {
    o(null), l(null), g(null), v(null), m(0), b(!1);
  }, []), C = K(async () => {
    if (!(!i || !s || !s.isValid || !e || !r)) {
      b(!0), g(null), m(0);
      try {
        const y = r.auth;
        let h = "";
        if (typeof y?.getAccessToken == "function")
          try {
            h = await y.getAccessToken();
          } catch (F) {
            console.warn("[OpenHVAC] Failed to refresh access token via auth.getAccessToken():", F);
          }
        h || (h = y?.data?.access_token || y?.accessToken || y?._accessToken || "");
        const L = new FormData();
        L.append("file", i, i.name);
        const P = await new Promise((F, V) => {
          const S = new XMLHttpRequest();
          S.open("POST", "/api/linkerlabs/ota_upload", !0), h && S.setRequestHeader("Authorization", `Bearer ${h}`), S.upload.onprogress = (M) => {
            if (M.lengthComputable) {
              const O = Math.min(100, Math.round(M.loaded / M.total * 100));
              m(O);
            }
          }, S.onload = () => {
            if (S.status >= 200 && S.status < 300)
              try {
                const M = JSON.parse(S.responseText);
                M.success && M.staging_id ? F(M.staging_id) : V(new Error(M.message || M.error || "Upload failed"));
              } catch {
                V(new Error("Invalid response from server"));
              }
            else
              try {
                const M = JSON.parse(S.responseText);
                V(new Error(M.message || M.error || `HTTP ${S.status}`));
              } catch {
                V(new Error(`Server upload rejected with HTTP ${S.status}`));
              }
          }, S.onerror = () => {
            V(new Error("Network connection error during upload"));
          }, S.send(L);
        }), $ = await j(r, {
          type: "linkerlabs/fleet/flash_manual",
          entry_id: e.entry_id,
          staging_id: P
        });
        if (!$ || $.success === !1)
          throw new Error("Failed to initiate OTA flashing task on node");
        await n(!0), t && t();
      } catch (y) {
        const h = y instanceof Error ? y.message : String(y);
        g(h);
      } finally {
        b(!1);
      }
    }
  }, [i, s, e, r, n, t]);
  return {
    file: i,
    inspection: s,
    isInspecting: c,
    isUploading: u,
    uploadProgress: f,
    error: p,
    successMessage: x,
    handleSelectFile: _,
    handleClear: w,
    handleUploadAndFlash: C
  };
}
const hi = ua(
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
function Pt({ className: e, variant: t, ...r }) {
  return /* @__PURE__ */ a("div", { className: N(hi({ variant: t }), e), ...r });
}
const Rt = q(
  ({ className: e, value: t = 0, ...r }, n) => /* @__PURE__ */ a(
    "div",
    {
      ref: n,
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": t,
      className: N(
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
Rt.displayName = "Progress";
const pi = ({
  open: e,
  onClose: t,
  node: r
}) => {
  const n = X(null), [i, o] = A(!1), {
    file: s,
    inspection: l,
    isInspecting: c,
    isUploading: d,
    uploadProgress: u,
    error: b,
    successMessage: f,
    handleSelectFile: m,
    handleClear: p,
    handleUploadAndFlash: g
  } = mi(r, () => {
    p(), t();
  });
  if (!r) return null;
  const x = (y) => {
    y.preventDefault(), y.stopPropagation(), o(!0);
  }, v = (y) => {
    y.preventDefault(), y.stopPropagation(), o(!1);
  }, _ = (y) => {
    if (y.preventDefault(), y.stopPropagation(), o(!1), y.dataTransfer?.files && y.dataTransfer.files.length > 0) {
      const h = y.dataTransfer.files[0];
      m(h);
    }
  }, w = (y) => {
    const h = y.target;
    h.files && h.files.length > 0 && m(h.files[0]);
  }, C = !s || !l || !l.isValid || c || d || r.is_online === !1;
  return /* @__PURE__ */ a(
    re,
    {
      open: e,
      onOpenChange: (y) => {
        !y && !d && (p(), t());
      },
      size: "md",
      icon: /* @__PURE__ */ a(bt, { className: "h-5 w-5" }),
      iconClassName: "bg-info/10 text-info border border-info/20",
      title: /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ a("span", { children: "Manual OTA Binary Flasher" }),
        /* @__PURE__ */ a(
          Pt,
          {
            variant: "outline",
            className: "font-mono text-xs bg-ha-card-subtle text-ha-muted border-ha-border",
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
          T,
          {
            type: "button",
            variant: "ghost",
            size: "sm",
            onClick: () => {
              p(), t();
            },
            disabled: d,
            className: "text-ha-muted hover:text-ha-text",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ a(
          T,
          {
            type: "button",
            size: "sm",
            onClick: g,
            disabled: C,
            className: "bg-ha-primary hover:bg-ha-primary/90 text-primary-foreground flex items-center gap-2",
            children: d ? /* @__PURE__ */ a(E, { children: [
              /* @__PURE__ */ a(J, { className: "h-4 w-4 animate-spin shrink-0" }),
              /* @__PURE__ */ a("span", { children: [
                "Uploading to Hub (",
                u,
                "%)..."
              ] })
            ] }) : /* @__PURE__ */ a(E, { children: [
              /* @__PURE__ */ a(bt, { className: "h-4 w-4 shrink-0" }),
              /* @__PURE__ */ a("span", { children: "Upload & Flash Image" })
            ] })
          }
        )
      ] }),
      children: /* @__PURE__ */ a("div", { className: "space-y-4", children: [
        r.is_online === !1 && /* @__PURE__ */ a("div", { className: "rounded-lg bg-fault/10 border border-fault/30 p-3 text-fault text-xs sm:text-sm flex items-center gap-2.5", children: [
          /* @__PURE__ */ a(at, { className: "h-4 w-4 text-fault shrink-0" }),
          /* @__PURE__ */ a("span", { children: "Target controller is currently offline. Power on the device to flash." })
        ] }),
        /* @__PURE__ */ a(
          "input",
          {
            ref: n,
            type: "file",
            accept: ".ota.bin",
            onChange: w,
            className: "hidden"
          }
        ),
        !s && /* @__PURE__ */ a(
          "div",
          {
            onDragOver: x,
            onDragLeave: v,
            onDrop: _,
            onClick: () => n.current?.click(),
            className: `border-2 border-dashed rounded-xl p-6 sm:p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-colors ${i ? "border-ha-primary bg-ha-primary/10" : "border-ha-border hover:border-ha-primary/50 bg-ha-card-subtle/40 hover:bg-ha-card-subtle"}`,
            children: [
              /* @__PURE__ */ a("div", { className: "h-12 w-12 rounded-xl bg-ha-card border border-ha-border flex items-center justify-center text-ha-primary mb-3 shadow-inner", children: /* @__PURE__ */ a(ei, { className: "h-6 w-6" }) }),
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
              /* @__PURE__ */ a("div", { className: "mt-4 flex items-center gap-1.5 text-xs font-medium text-ha-muted bg-ha-card px-2.5 py-1 rounded-md border border-ha-border", children: [
                /* @__PURE__ */ a(Me, { className: "h-3.5 w-3.5 text-info shrink-0" }),
                /* @__PURE__ */ a("span", { children: "Strict Silicon Gate: Only LinkerLabs OpenHVAC images accepted" })
              ] })
            ]
          }
        ),
        c && /* @__PURE__ */ a("div", { className: "rounded-xl border border-ha-border bg-ha-card-subtle/50 p-6 flex flex-col items-center justify-center text-center", children: [
          /* @__PURE__ */ a(J, { className: "h-6 w-6 text-ha-primary animate-spin mb-2" }),
          /* @__PURE__ */ a("div", { className: "text-sm font-medium text-ha-text", children: "Parsing ESP-IDF Binary Headers..." }),
          /* @__PURE__ */ a("div", { className: "text-xs text-ha-muted mt-0.5", children: "Validating signature and partition bounds" })
        ] }),
        s && !c && l && !l.isValid && /* @__PURE__ */ a("div", { className: "space-y-3", children: [
          /* @__PURE__ */ a("div", { className: "rounded-xl bg-fault/10 border border-fault/30 p-4 text-fault", children: /* @__PURE__ */ a("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ a(at, { className: "h-5 w-5 text-fault shrink-0 mt-0.5" }),
            /* @__PURE__ */ a("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ a("div", { className: "text-sm font-semibold text-fault", children: "Firmware Image Rejected" }),
              /* @__PURE__ */ a("div", { className: "text-xs mt-1 text-fault/90 leading-relaxed font-sans", children: l.rejectionReason }),
              /* @__PURE__ */ a("div", { className: "text-xs text-fault mt-2 font-mono", children: [
                "File: ",
                s.name,
                " (",
                rr(s.size),
                ")"
              ] })
            ] })
          ] }) }),
          /* @__PURE__ */ a(
            T,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              onClick: p,
              className: "w-full border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle",
              children: "Choose a Different Binary"
            }
          )
        ] }),
        s && !c && l && l.isValid && /* @__PURE__ */ a("div", { className: "space-y-3.5", children: [
          /* @__PURE__ */ a("div", { className: "flex items-center justify-between p-3 rounded-lg bg-ha-card-subtle border border-ha-border", children: [
            /* @__PURE__ */ a("div", { className: "flex items-center gap-2.5 min-w-0", children: [
              /* @__PURE__ */ a("div", { className: "h-8 w-8 rounded-lg bg-ok/15 border border-ok/30 flex items-center justify-center text-ok shrink-0", children: /* @__PURE__ */ a(Ze, { className: "h-4 w-4" }) }),
              /* @__PURE__ */ a("div", { className: "min-w-0", children: [
                /* @__PURE__ */ a("div", { className: "text-sm font-semibold text-ha-text truncate", children: s.name }),
                /* @__PURE__ */ a("div", { className: "text-xs text-ha-muted font-mono", children: rr(l.fileSize) })
              ] })
            ] }),
            !d && /* @__PURE__ */ a(
              "button",
              {
                type: "button",
                onClick: p,
                className: "p-1 rounded-md text-ha-muted hover:text-ha-text hover:bg-ha-border/40 transition",
                title: "Remove selected file",
                children: /* @__PURE__ */ a(et, { className: "h-4 w-4" })
              }
            )
          ] }),
          /* @__PURE__ */ a("div", { className: "grid grid-cols-2 gap-2 text-xs font-sans", children: [
            { label: "Project Signature", icon: Me, color: "text-ok", val: l.projectName, mono: !0, truncate: !0 },
            { label: "Target Chip", icon: Je, color: "text-info", val: "ESP32 (WROOM-32UE)" },
            { label: "Embedded Version", icon: Ke, color: "text-warn", val: l.version, mono: !0 },
            { label: "Detected Profile", icon: Qr, color: "text-info", val: l.brand, capitalize: !0 }
          ].map(({ label: y, icon: h, color: L, val: P, mono: $, truncate: F, capitalize: V }) => /* @__PURE__ */ a("div", { className: "p-2.5 rounded-lg border border-ha-border bg-ha-card", children: [
            /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 text-ha-muted mb-1", children: [
              /* @__PURE__ */ a(h, { className: `h-3.5 w-3.5 ${L}` }),
              /* @__PURE__ */ a("span", { children: y })
            ] }),
            /* @__PURE__ */ a("div", { className: `font-semibold text-ha-text ${$ ? "font-mono" : ""} ${F ? "truncate" : ""} ${V ? "capitalize" : ""}`, children: P })
          ] }, y)) }),
          /* @__PURE__ */ a("div", { className: "p-2.5 rounded-lg border border-ha-border bg-ha-card-subtle/50 text-xs text-ha-muted space-y-1 font-mono", children: [
            /* @__PURE__ */ a("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ a("span", { children: "Build Date:" }),
              /* @__PURE__ */ a("span", { className: "text-ha-text", children: l.buildTimestamp })
            ] }),
            /* @__PURE__ */ a("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ a("span", { children: "ELF SHA-256:" }),
              /* @__PURE__ */ a("span", { className: "text-ha-text truncate max-w-[200px]", title: l.elfSha256, children: [
                l.elfSha256.slice(0, 16),
                "…"
              ] })
            ] })
          ] })
        ] }),
        d && /* @__PURE__ */ a("div", { className: "space-y-2 pt-1 animate-in fade-in-50", children: [
          /* @__PURE__ */ a("div", { className: "flex items-center justify-between text-xs", children: [
            /* @__PURE__ */ a("span", { className: "text-ha-muted", children: "Uploading binary to Home Assistant hub..." }),
            /* @__PURE__ */ a("span", { className: "font-mono font-semibold text-ha-primary", children: [
              u,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ a(Rt, { value: u, className: "h-2" })
        ] }),
        b && /* @__PURE__ */ a("div", { className: "rounded-lg bg-fault/10 border border-fault/30 p-3 text-fault text-xs flex items-center gap-2", children: [
          /* @__PURE__ */ a(at, { className: "h-4 w-4 text-fault shrink-0" }),
          /* @__PURE__ */ a("span", { children: b })
        ] }),
        f && !b && /* @__PURE__ */ a("div", { className: "rounded-lg bg-ok/10 border border-ok/30 p-3 text-ok text-xs flex items-center gap-2", children: [
          /* @__PURE__ */ a(Ze, { className: "h-4 w-4 text-ok shrink-0" }),
          /* @__PURE__ */ a("span", { children: f })
        ] })
      ] })
    }
  );
}, ma = q(
  ({
    checked: e = !1,
    onCheckedChange: t,
    disabled: r = !1,
    id: n,
    size: i = "default",
    activeColorClass: o = "bg-ha-primary border-ha-primary",
    className: s,
    "aria-label": l
  }, c) => {
    const d = () => {
      r || t?.(!e);
    }, u = (f) => {
      r || (f.key === " " || f.key === "Enter") && (f.preventDefault(), t?.(!e));
    }, b = i === "sm";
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
        className: N(
          "peer relative inline-flex shrink-0 cursor-pointer items-center rounded-full border transition-colors select-none",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-ha-primary focus-visible:ring-offset-1 focus-visible:ring-offset-ha-card",
          b ? "h-4 w-7 border-transparent" : "h-5 w-9 border-transparent",
          e ? o : "bg-ha-card-subtle border-ha-border hover:border-ha-border/80",
          r && "cursor-not-allowed opacity-50",
          s
        ),
        children: /* @__PURE__ */ a(
          "span",
          {
            className: N(
              "pointer-events-none block rounded-full bg-white shadow-sm ring-0 transition-transform duration-150 ease-in-out",
              b ? N("h-3 w-3", e ? "translate-x-3.5" : "translate-x-0.5") : N("h-4 w-4", e ? "translate-x-4.5" : "translate-x-0.5")
            )
          }
        )
      }
    );
  }
);
ma.displayName = "Switch";
const Oe = q(
  ({
    checked: e = !1,
    onCheckedChange: t,
    disabled: r = !1,
    id: n,
    label: i,
    description: o,
    className: s,
    boxClassName: l,
    "aria-label": c
  }, d) => {
    const u = () => {
      r || t?.(!e);
    }, f = /* @__PURE__ */ a(
      "div",
      {
        ref: d,
        id: n,
        role: "checkbox",
        "aria-checked": e,
        "aria-disabled": r,
        "aria-label": c || (typeof i == "string" ? i : void 0),
        tabIndex: r ? -1 : 0,
        onClick: u,
        onKeyDown: (m) => {
          r || (m.key === " " || m.key === "Enter") && (m.preventDefault(), t?.(!e));
        },
        className: N(
          "h-4 w-4 shrink-0 rounded border transition-colors select-none",
          "flex items-center justify-center cursor-pointer",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-ha-primary focus-visible:ring-offset-1 focus-visible:ring-offset-ha-card",
          e ? "bg-ha-primary border-ha-primary text-primary-foreground shadow-xs" : "bg-ha-card border-ha-border text-transparent hover:border-ha-border/90",
          r && "cursor-not-allowed opacity-50 border-ha-border bg-ha-card-subtle",
          l
        ),
        children: /* @__PURE__ */ a(
          se,
          {
            className: N(
              "h-3 w-3 stroke-[3] transition-transform duration-100",
              e ? "scale-100 opacity-100" : "scale-50 opacity-0"
            )
          }
        )
      }
    );
    return !i && !o ? f : /* @__PURE__ */ a(
      "div",
      {
        onClick: u,
        className: N(
          "flex items-start gap-2.5 select-none",
          r ? "cursor-not-allowed opacity-60" : "cursor-pointer",
          s
        ),
        children: [
          /* @__PURE__ */ a("div", { className: "pt-0.5", children: f }),
          /* @__PURE__ */ a("div", { className: "space-y-0.5", children: [
            i && /* @__PURE__ */ a("label", { className: "text-xs font-medium text-ha-text leading-tight block cursor-pointer", children: i }),
            o && /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted leading-relaxed block", children: o })
          ] })
        ]
      }
    );
  }
);
Oe.displayName = "Checkbox";
const fi = ({
  indoorModel: e,
  setIndoorModel: t,
  outdoorModel: r,
  setOutdoorModel: n,
  locationTag: i,
  setLocationTag: o,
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
          value: i,
          onChange: (d) => o(d.target.value),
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
function bi(e) {
  const t = k((v) => v.saveNodeMetadata), [r, n] = A(""), [i, o] = A(""), [s, l] = A(""), [c, d] = A(""), [u, b] = A(!1), [f, m] = A(!1), [p, g] = A(null);
  Y(() => {
    e && (n(e.indoor_model || ""), o(e.outdoor_model || ""), l(e.location_tag || ""), d(e.custom_notes || ""), m(!1), g(null));
  }, [e]);
  const x = K(async () => {
    if (!e) return !1;
    b(!0), m(!1), g(null);
    try {
      const v = await t(e.entry_id, {
        indoor_model: r.trim(),
        outdoor_model: i.trim(),
        location_tag: s.trim(),
        custom_notes: c.trim()
      });
      return v && (m(!0), setTimeout(() => m(!1), 2500)), v;
    } catch (v) {
      return g(v?.message || "Failed to save field notes."), !1;
    } finally {
      b(!1);
    }
  }, [e, r, i, s, c, t]);
  return {
    indoorModel: r,
    setIndoorModel: n,
    outdoorModel: i,
    setOutdoorModel: o,
    locationTag: s,
    setLocationTag: l,
    customNotes: c,
    setCustomNotes: d,
    isSaving: u,
    saveSuccess: f,
    errorMessage: p,
    saveMetadata: x
  };
}
const $e = Xe({
  open: !1,
  setOpen: () => {
  }
}), gi = ({ value: e, onValueChange: t, disabled: r, children: n }) => {
  const [i, o] = A(!1);
  return /* @__PURE__ */ a(
    $e.Provider,
    {
      value: {
        value: e,
        onValueChange: t,
        open: i,
        setOpen: o,
        disabled: r
      },
      children: /* @__PURE__ */ a("div", { className: "relative w-full", children: n })
    }
  );
}, xi = ({ placeholder: e, children: t }) => {
  const { value: r } = te($e);
  return /* @__PURE__ */ a("span", { className: "truncate block font-medium", children: t || r || e || "Select option..." });
}, ha = q(({ className: e, children: t, ...r }, n) => {
  const { open: i, setOpen: o, disabled: s } = te($e);
  return /* @__PURE__ */ a(
    "button",
    {
      ref: n,
      type: "button",
      disabled: s,
      onClick: () => !s && o(!i),
      className: N(
        "flex h-10 w-full items-center justify-between rounded-lg border border-ha-border bg-ha-card px-3.5 py-2 text-sm text-ha-text shadow-sm placeholder:text-ha-muted/60 focus:outline-none focus:ring-1 focus:ring-info disabled:cursor-not-allowed disabled:opacity-50",
        e
      ),
      ...r,
      children: [
        /* @__PURE__ */ a("div", { className: "flex-1 text-left truncate", children: t }),
        /* @__PURE__ */ a(
          Vt,
          {
            className: N(
              "h-4 w-4 opacity-60 ml-2 shrink-0 transition-transform duration-150",
              i && "rotate-180"
            )
          }
        )
      ]
    }
  );
});
ha.displayName = "SelectTrigger";
const pa = q(({ className: e, children: t, ...r }, n) => {
  const { open: i, setOpen: o } = te($e), s = X(null);
  return Y(() => {
    if (!i) return;
    const l = (d) => {
      const u = d.composedPath();
      if (s.current && !u.includes(s.current)) {
        const b = s.current.parentElement;
        (!b || !u.includes(b)) && o(!1);
      }
    }, c = (d) => {
      d.key === "Escape" && o(!1);
    };
    return window.addEventListener("pointerdown", l), window.addEventListener("keydown", c), () => {
      window.removeEventListener("pointerdown", l), window.removeEventListener("keydown", c);
    };
  }, [i, o]), i ? /* @__PURE__ */ a(
    "div",
    {
      ref: (l) => {
        s.current = l, typeof n == "function" ? n(l) : n && (n.current = l);
      },
      className: N(
        "absolute top-full left-0 mt-1.5 z-50 w-full min-w-[8rem] max-h-64 overflow-y-auto rounded-lg border border-ha-border bg-ha-card text-ha-text shadow-2xl p-1.5 animate-in fade-in zoom-in-95 duration-100",
        e
      ),
      ...r,
      children: t
    }
  ) : null;
});
pa.displayName = "SelectContent";
const vi = q(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "div",
  {
    ref: r,
    className: N(
      "px-3 py-1.5 text-xs font-semibold text-ha-muted",
      e
    ),
    ...t
  }
));
vi.displayName = "SelectLabel";
const ze = q(({ className: e, children: t, value: r, ...n }, i) => {
  const { value: o, onValueChange: s, setOpen: l } = te($e), c = o === r;
  return /* @__PURE__ */ a(
    "div",
    {
      ref: i,
      role: "option",
      "aria-selected": c,
      onClick: () => {
        s?.(r), l(!1);
      },
      className: N(
        "relative flex w-full cursor-pointer select-none items-center rounded-md py-2 pl-3 pr-8 text-sm outline-none hover:bg-ha-card-subtle hover:text-ha-text transition-colors",
        c && "bg-ha-card-subtle text-ha-primary font-semibold",
        e
      ),
      ...n,
      children: [
        /* @__PURE__ */ a("span", { className: "truncate", children: t }),
        c && /* @__PURE__ */ a("span", { className: "absolute right-2.5 flex h-4 w-4 items-center justify-center", children: /* @__PURE__ */ a(se, { className: "h-4 w-4 text-info" }) })
      ]
    }
  );
});
ze.displayName = "SelectItem";
const wi = q(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "div",
  {
    ref: r,
    className: N("-mx-1 my-1 h-px bg-ha-border", e),
    ...t
  }
));
wi.displayName = "SelectSeparator";
const _i = ({
  open: e,
  onClose: t,
  node: r
}) => {
  const n = k((R) => R.hass), i = k(
    (R) => r ? !!R.isTogglingVerboseDebug[r.entry_id] : !1
  ), o = k((R) => R.setVerboseDebug);
  k((R) => R.requestDiagnostics);
  const {
    indoorModel: s,
    setIndoorModel: l,
    outdoorModel: c,
    setOutdoorModel: d,
    locationTag: u,
    setLocationTag: b,
    customNotes: f,
    setCustomNotes: m,
    saveMetadata: p
  } = bi(r), [g, x] = A("responsive"), [v, _] = A(!0), [w, C] = A(!1), [y, h] = A(!1), [L, P] = A(!1), [$, F] = A(!1), [V, S] = A(null);
  if (Y(() => {
    S(null), F(!1);
  }, [r, e]), !e || !r) return null;
  const M = async (R) => {
    if (r.is_online)
      try {
        await o(r.entry_id, R);
      } catch (G) {
        S(G?.message || "Failed to toggle debug logging.");
      }
  }, O = async () => {
    P(!0), S(null), F(!1);
    try {
      const R = await p();
      if (n)
        try {
          await j(n, {
            type: "linkerlabs/firmware/set_hvac_polarity",
            entry_id: r.entry_id,
            inv_rx: w,
            inv_tx: y
          });
        } catch {
        }
      R ? (F(!0), setTimeout(() => {
        F(!1), t();
      }, 1200)) : S("Failed to save configuration to Home Assistant backend.");
    } catch (R) {
      S(R?.message || "An unexpected error occurred while saving.");
    } finally {
      P(!1);
    }
  };
  return /* @__PURE__ */ a(
    re,
    {
      open: e,
      onOpenChange: t,
      size: "lg",
      icon: /* @__PURE__ */ a(ta, { className: "h-5 w-5 text-info" }),
      title: `Controller Settings (${r.mac_suffix})`,
      subtitle: `${r.name || "OpenHVAC Controller"} • IP: ${r.host || "Unknown"}`,
      badge: /* @__PURE__ */ a("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-ha-card-subtle text-ha-text border border-ha-border", children: r.brand ? r.brand.toUpperCase() : "UNASSIGNED" }),
      footer: /* @__PURE__ */ a("div", { className: "w-full flex flex-col sm:flex-row items-center justify-between gap-3", children: [
        /* @__PURE__ */ a("div", { className: "text-xs min-h-5 flex items-center", children: [
          $ && /* @__PURE__ */ a("span", { className: "text-ok flex items-center gap-1.5 font-medium animate-in fade-in", children: [
            /* @__PURE__ */ a(Ze, { className: "h-4 w-4" }),
            "Settings saved permanently to Home Assistant host."
          ] }),
          V && /* @__PURE__ */ a("span", { className: "text-fault flex items-center gap-1.5 font-medium animate-in fade-in", children: [
            /* @__PURE__ */ a(Gr, { className: "h-4 w-4 shrink-0" }),
            V
          ] })
        ] }),
        /* @__PURE__ */ a("div", { className: "flex items-center gap-2 self-end sm:self-center", children: [
          /* @__PURE__ */ a(
            T,
            {
              variant: "outline",
              size: "sm",
              disabled: L,
              onClick: t,
              className: "border-ha-border bg-ha-card text-ha-muted hover:text-ha-text",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ a(
            T,
            {
              size: "sm",
              isLoading: L,
              loadingText: "Saving...",
              onClick: O,
              leftIcon: /* @__PURE__ */ a(Yo, { className: "h-4 w-4" }),
              className: "bg-ha-primary hover:bg-info/90 text-primary-foreground font-medium",
              children: "Save Settings"
            }
          )
        ] })
      ] }),
      children: /* @__PURE__ */ a("div", { className: "space-y-6 py-2 select-text", children: [
        /* @__PURE__ */ a("div", { className: "space-y-1", children: [
          /* @__PURE__ */ a("div", { className: "flex items-center gap-2 pb-2 border-b border-ha-border", children: [
            /* @__PURE__ */ a(Ve, { className: "h-4 w-4 text-info" }),
            /* @__PURE__ */ a("h3", { className: "text-xs font-semibold text-ha-text uppercase tracking-wider", children: "Telemetry & Protocol Diagnostics" })
          ] }),
          /* @__PURE__ */ a(
            Le,
            {
              icon: /* @__PURE__ */ a(Je, { className: "h-4 w-4 text-warn" }),
              title: "Verbose Protocol Debugging",
              description: "Stream raw UART packet frames, byte dumps, and internal state transitions over TCP port 8888. Automatically reverts to OFF when panel closes.",
              badge: r.is_verbose_debug ? /* @__PURE__ */ a("span", { className: "text-xs uppercase font-mono px-1.5 py-0.5 rounded bg-warn/20 text-warn border border-warn/40 flex items-center gap-1", children: [
                /* @__PURE__ */ a("span", { className: "h-1.5 w-1.5 rounded-full bg-warn animate-pulse" }),
                "Active"
              ] }) : void 0,
              children: /* @__PURE__ */ a(
                ma,
                {
                  checked: !!r.is_verbose_debug,
                  disabled: i || r.is_online === !1,
                  activeColorClass: "bg-warn border-warn",
                  onCheckedChange: M,
                  "aria-label": "Toggle Verbose Protocol Debugging"
                }
              )
            }
          ),
          /* @__PURE__ */ a(
            Le,
            {
              icon: /* @__PURE__ */ a(Go, { className: "h-4 w-4 text-info" }),
              title: "Telemetry Stream Cadence",
              description: "Sampling frequency for live HVAC temperatures, power rails, and silicon diagnostics.",
              children: /* @__PURE__ */ a("div", { className: "w-56", children: /* @__PURE__ */ a(gi, { value: g, onValueChange: x, children: [
                /* @__PURE__ */ a(ha, { className: "h-8 text-xs bg-ha-bg", children: /* @__PURE__ */ a(xi, { placeholder: "Select mode" }) }),
                /* @__PURE__ */ a(pa, { children: [
                  /* @__PURE__ */ a(ze, { value: "responsive", children: "Responsive (1.0s focused / 15s fleet)" }),
                  /* @__PURE__ */ a(ze, { value: "balanced", children: "Balanced (2.0s focused / 20s fleet)" }),
                  /* @__PURE__ */ a(ze, { value: "eco", children: "Eco Mode (5.0s focused / 30s fleet)" })
                ] })
              ] }) })
            }
          ),
          /* @__PURE__ */ a(
            Le,
            {
              icon: /* @__PURE__ */ a(Ko, { className: "h-4 w-4 text-ok" }),
              title: "Auto-Query On Expansion",
              description: "Automatically trigger on-demand hardware diagnostics when expanding this controller card.",
              noBorder: !0,
              children: /* @__PURE__ */ a(
                Oe,
                {
                  checked: v,
                  onCheckedChange: _,
                  "aria-label": "Toggle Auto-Query On Expansion"
                }
              )
            }
          )
        ] }),
        /* @__PURE__ */ a("div", { className: "space-y-1", children: [
          /* @__PURE__ */ a("div", { className: "flex items-center gap-2 pb-2 border-b border-ha-border", children: [
            /* @__PURE__ */ a(Qr, { className: "h-4 w-4 text-info" }),
            /* @__PURE__ */ a("h3", { className: "text-xs font-semibold text-ha-text uppercase tracking-wider", children: "HVAC Bus Signal & Polarity" })
          ] }),
          /* @__PURE__ */ a(
            Le,
            {
              title: "Invert UART RX Signal",
              description: "Invert receiver logic levels (active-low vs active-high). Required for optocoupler-isolated CN105/S21 adapter boards.",
              children: /* @__PURE__ */ a(
                Oe,
                {
                  checked: w,
                  onCheckedChange: C,
                  "aria-label": "Invert UART RX Signal"
                }
              )
            }
          ),
          /* @__PURE__ */ a(
            Le,
            {
              title: "Invert UART TX Signal",
              description: "Invert transmitter logic levels. Leave unchecked for standard direct 3.3V UART connections.",
              noBorder: !0,
              children: /* @__PURE__ */ a(
                Oe,
                {
                  checked: y,
                  onCheckedChange: h,
                  "aria-label": "Invert UART TX Signal"
                }
              )
            }
          )
        ] }),
        /* @__PURE__ */ a("div", { className: "space-y-3", children: [
          /* @__PURE__ */ a("div", { className: "flex items-center gap-2 pb-2 border-b border-ha-border", children: [
            /* @__PURE__ */ a(Tt, { className: "h-4 w-4 text-info" }),
            /* @__PURE__ */ a("h3", { className: "text-xs font-semibold text-ha-text uppercase tracking-wider", children: "Physical Installation & Field Notes" })
          ] }),
          /* @__PURE__ */ a(
            fi,
            {
              indoorModel: s,
              setIndoorModel: l,
              outdoorModel: c,
              setOutdoorModel: d,
              locationTag: u,
              setLocationTag: b,
              customNotes: f,
              setCustomNotes: m
            }
          )
        ] })
      ] })
    }
  );
}, vt = {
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
}, De = {
  stable: "Stable",
  prerelease: "Early access"
}, nt = (e) => e ? `the ${e} port` : "the AC connector", fa = {
  cable_disconnected: {
    title: "Cable unplugged",
    fix: ({ port: e }) => `Make sure the adapter is firmly plugged into ${nt(e)} on the indoor unit.`
  },
  bus_silent: {
    title: "Your AC isn't answering",
    fix: ({ port: e }) => `Check the adapter is in ${nt(e)}. If it is, the selected AC brand may not match your unit.`
  },
  polarity_reversed: {
    title: "Data lines are swapped",
    fix: ({ port: e }) => `Check the wiring of the cable at ${nt(e)}.`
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
}, xe = [
  { key: "download", label: "Downloading", states: ["preflight", "downloading", "verifying"] },
  { key: "install", label: "Installing", states: ["flashing"] },
  { key: "restart", label: "Restarting", states: ["rebooting"] },
  { key: "check", label: "Checking", states: ["verifying_slot"] },
  { key: "connect", label: "Connecting to your AC", states: ["awaiting_ac"] }
];
function yi(e) {
  return e ? e === "completed" ? xe.length : xe.findIndex((t) => t.states.includes(e)) : -1;
}
function ba(e, t) {
  return e ? `${e.brand_name} · ${e.protocol_port}` : t;
}
const ga = ({ state: e, progress: t, compact: r = !1 }) => {
  const n = yi(e), i = xe[Math.max(0, Math.min(n, xe.length - 1))], o = e === "flashing";
  return r ? /* @__PURE__ */ a("div", { className: "w-full min-w-0 space-y-1.5", children: [
    /* @__PURE__ */ a("div", { className: "flex items-center justify-between gap-2 text-sm", children: [
      /* @__PURE__ */ a("span", { className: "flex items-center gap-2 min-w-0 text-ha-text", children: [
        /* @__PURE__ */ a(J, { className: "h-4 w-4 animate-spin text-info shrink-0" }),
        /* @__PURE__ */ a("span", { className: "truncate", children: [
          i ? i.label : "Preparing",
          "…"
        ] })
      ] }),
      /* @__PURE__ */ a("span", { className: "text-xs text-ha-muted shrink-0", children: [
        "Step ",
        Math.max(1, n + 1),
        " of ",
        xe.length
      ] })
    ] }),
    o && /* @__PURE__ */ a(Rt, { value: t, className: "h-1.5 border-0" })
  ] }) : /* @__PURE__ */ a("ol", { className: "space-y-2.5", children: xe.map((s, l) => {
    const c = l < n, d = l === n;
    return /* @__PURE__ */ a("li", { className: "flex items-center gap-3 text-sm", children: [
      /* @__PURE__ */ a(
        "span",
        {
          className: N(
            "h-6 w-6 rounded-full flex items-center justify-center shrink-0 border",
            c && "bg-ok text-primary-foreground border-ok",
            d && "border-info text-info",
            !c && !d && "border-ha-border text-ha-muted"
          ),
          children: c ? /* @__PURE__ */ a(se, { className: "h-4 w-4" }) : d ? /* @__PURE__ */ a(J, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ a("span", { className: "text-xs", children: l + 1 })
        }
      ),
      /* @__PURE__ */ a(
        "span",
        {
          className: N(
            d ? "text-ha-text font-medium" : c ? "text-ha-text" : "text-ha-muted"
          ),
          children: [
            s.label,
            d && s.key === "install" ? ` (${Math.round(t)}%)` : ""
          ]
        }
      )
    ] }, s.key);
  }) });
};
function dr(e, t) {
  const r = t.track ?? "stable", n = e.targets?.[r];
  if (n) return { brand: e, channel: r, release: n, needsEarlyAccess: !1 };
  const i = e.targets?.prerelease;
  return i ? { brand: e, channel: "prerelease", release: i, needsEarlyAccess: !0 } : null;
}
const Ni = ({ nodeId: e, onClose: t }) => {
  const r = Qe(e), n = k(($) => $.catalog), i = k(($) => $.flashNode), o = k(($) => $.setNodeChannel), s = k(($) => $.errors[e]), [l, c] = A("pick"), [d, u] = A(null), [b, f] = A(!1), [m, p] = A({
    brand: null,
    plan: null
  }), g = X(!1), x = X(void 0);
  if (Y(() => {
    if (l !== "installing" || !r) return;
    if (r.ota_in_progress) {
      g.current = !0;
      return;
    }
    const $ = r.ota_state === "completed" || r.ota_state === "failed";
    (g.current || $ && r.ota_state !== x.current) && c("result");
  }, [l, r?.ota_in_progress, r?.ota_state, r]), !r) return null;
  const v = n?.brands ?? [], _ = !r.brand, w = async ($) => {
    p({
      brand: r.brand,
      plan: r.brand ? C(r.brand) : null
    }), g.current = !1, x.current = r.ota_state, c("installing"), $.needsEarlyAccess && await o(r, "prerelease"), await i(r, $.brand.key, $.release.version) || c("result");
  }, C = ($) => {
    const F = v.find((V) => V.key === $);
    return F ? dr(F, r) : null;
  }, y = r.ota_state === "failed" || !!s && l === "result", h = r.ac_response === "ok";
  let L, P;
  if (l === "pick")
    L = /* @__PURE__ */ a("div", { className: "space-y-3", children: [
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: "Choose the brand of the indoor unit this adapter is plugged into. The adapter will install the matching firmware over your network." }),
      v.length === 0 ? /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted py-6 text-center", children: "The firmware list hasn't loaded yet. Check your internet connection and try again." }) : /* @__PURE__ */ a("ul", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2", children: v.map(($) => {
        const F = dr($, r), V = $.key === r.brand;
        return /* @__PURE__ */ a("li", { children: /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            disabled: !F || V,
            onClick: () => {
              F && (u(F), f(!1), c("confirm"));
            },
            className: N(
              "w-full text-left rounded-lg border px-3 py-3 transition-colors",
              "border-ha-border hover:border-ha-primary hover:bg-ha-card-subtle/50",
              "disabled:hover:border-ha-border disabled:hover:bg-transparent disabled:cursor-default",
              V && "border-ha-primary"
            ),
            children: [
              /* @__PURE__ */ a("span", { className: "flex items-center justify-between gap-2", children: [
                /* @__PURE__ */ a("span", { className: "text-sm font-medium", children: $.brand_name }),
                V && /* @__PURE__ */ a("span", { className: "text-xs text-ha-primary", children: "Current" })
              ] }),
              /* @__PURE__ */ a("span", { className: "block text-sm text-ha-muted", children: [
                "Uses the ",
                $.protocol_port,
                " port"
              ] }),
              F?.needsEarlyAccess && !V && /* @__PURE__ */ a("span", { className: "block text-xs text-info mt-1", children: "Early access only" })
            ]
          }
        ) }, $.key);
      }) })
    ] }), P = /* @__PURE__ */ a(T, { variant: "ghost", onClick: t, children: "Cancel" });
  else if (l === "confirm" && d) {
    const $ = d.needsEarlyAccess && !b;
    L = /* @__PURE__ */ a("div", { className: "space-y-4", children: [
      /* @__PURE__ */ a("div", { className: "flex gap-3 rounded-lg bg-ha-card-subtle/60 p-3", children: [
        /* @__PURE__ */ a(ft, { className: "h-6 w-6 shrink-0 text-ha-primary" }),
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
            De[d.channel]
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
            checked: b,
            onChange: (F) => f(F.currentTarget.checked)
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
    ] }), P = /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ a(T, { variant: "ghost", onClick: () => c("pick"), children: "Back" }),
      /* @__PURE__ */ a(T, { disabled: $, onClick: () => w(d), children: [
        "Install ",
        d.brand.brand_name,
        " firmware"
      ] })
    ] });
  } else if (l === "installing")
    L = /* @__PURE__ */ a("div", { className: "space-y-4", children: [
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
        "Installing ",
        d?.brand.brand_name,
        " firmware. Keep the indoor unit powered. You can close this window; progress also shows on the adapter's card."
      ] }),
      /* @__PURE__ */ a(ga, { state: r.ota_state, progress: r.ota_progress })
    ] }), P = /* @__PURE__ */ a(T, { variant: "ghost", onClick: t, children: "Close" });
  else {
    const $ = m.plan;
    y ? (L = /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(Ht, { className: "h-6 w-6 shrink-0 text-fault" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "The installation didn't finish" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
          s || r.status_message || "The adapter kept its previous firmware.",
          " Your adapter is still usable."
        ] })
      ] })
    ] }), P = /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ a(T, { variant: "ghost", onClick: t, children: "Close" }),
      d && /* @__PURE__ */ a(T, { onClick: () => w(d), children: "Try again" })
    ] })) : h ? (L = /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(Ze, { className: "h-6 w-6 shrink-0 text-ok" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "Talking to your AC" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
          d?.brand.brand_name,
          " firmware ",
          d?.release.version,
          " is installed and your indoor unit is answering."
        ] })
      ] })
    ] }), P = /* @__PURE__ */ a(T, { onClick: t, children: "Done" })) : (L = /* @__PURE__ */ a("div", { className: "space-y-3", children: /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(gt, { className: "h-6 w-6 shrink-0 text-warn" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "Installed, but your AC isn't answering yet" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
          "The firmware installed correctly. Check that the adapter is plugged into the",
          " ",
          d?.brand.protocol_port,
          " port and the indoor unit is powered. If your AC is a different brand, pick another one."
        ] })
      ] })
    ] }) }), P = /* @__PURE__ */ a(E, { children: [
      $ && m.brand !== d?.brand.key && /* @__PURE__ */ a(T, { variant: "ghost", onClick: () => w($), children: [
        "Switch back to ",
        $.brand.brand_name
      ] }),
      /* @__PURE__ */ a(T, { variant: "outline", onClick: () => c("pick"), children: "Try another brand" }),
      /* @__PURE__ */ a(T, { onClick: t, children: "Done" })
    ] }));
  }
  return /* @__PURE__ */ a(
    re,
    {
      open: !0,
      onOpenChange: ($) => !$ && t(),
      size: "md",
      icon: l === "result" && h && !y ? /* @__PURE__ */ a(se, { className: "h-5 w-5" }) : /* @__PURE__ */ a(ft, { className: "h-5 w-5" }),
      title: _ ? `Set up ${r.name}` : `Change AC for ${r.name}`,
      subtitle: l === "pick" ? "Which AC is this adapter connected to?" : void 0,
      footer: /* @__PURE__ */ a("div", { className: "flex flex-wrap justify-end gap-2 w-full", children: P }),
      children: /* @__PURE__ */ a("div", { className: "py-2", children: L })
    }
  );
};
function Et(e) {
  return k(
    (t) => e ? t.catalog?.brands.find((r) => r.key === e) : void 0
  );
}
function xa(e) {
  const t = k((i) => i.setActiveModal), r = e.is_online !== !1, n = e.ota_in_progress || !!e.action_in_progress;
  return Q(
    () => [
      {
        key: "change_ac",
        label: "Change AC brand",
        icon: Xo,
        onSelect: () => t("change_ac", e),
        disabled: !r || n
      },
      {
        key: "version_history",
        label: "Version history",
        icon: Jr,
        onSelect: () => t("version_history", e),
        disabled: !e.brand
      },
      {
        key: "changelog",
        label: "What's new",
        icon: Tt,
        onSelect: () => t("changelog", e, e.update?.to_version ?? e.installed_version ?? void 0),
        disabled: !e.brand
      },
      {
        key: "restart",
        label: "Restart adapter",
        icon: ea,
        onSelect: () => t("restart", e),
        disabled: !r || n,
        separated: !0
      },
      {
        key: "terminal",
        label: "Live terminal",
        icon: Dt,
        onSelect: () => t("terminal", e),
        disabled: !r
      },
      {
        key: "settings",
        label: "Settings & notes",
        icon: ta,
        onSelect: () => t("settings", e)
      },
      {
        key: "manual_ota",
        label: "Install a file…",
        icon: bt,
        onSelect: () => t("manual_ota", e),
        disabled: !r || n,
        separated: !0
      },
      {
        key: "rollback",
        label: "Go back to previous version",
        icon: Jo,
        onSelect: () => t("rollback", e),
        disabled: !r || n,
        destructive: !0
      }
    ],
    [e, r, n, t]
  );
}
const ur = (e) => e && e.replace(/^v/, ""), ki = ({ nodeId: e, onClose: t }) => {
  const r = Qe(e), n = k((f) => f.hass), i = k((f) => f.flashNode), o = k((f) => f.setActiveModal), s = Et(r?.brand), [l, c] = A(null);
  if (!r) return null;
  const d = ur(r.installed_version), u = r.is_online !== !1, b = r.ota_in_progress || !!r.action_in_progress;
  return /* @__PURE__ */ a(
    re,
    {
      open: !0,
      onOpenChange: (f) => !f && t(),
      size: "md",
      icon: /* @__PURE__ */ a(Jr, { className: "h-5 w-5" }),
      title: "Version history",
      subtitle: s ? `${s.brand_name} firmware for ${r.name}` : r.name,
      footer: /* @__PURE__ */ a(T, { variant: "ghost", onClick: t, children: "Close" }),
      children: !s || s.history.length === 0 ? /* @__PURE__ */ a("p", { className: "py-6 text-center text-sm text-ha-muted", children: "No versions published for this AC brand." }) : /* @__PURE__ */ a("ul", { className: "divide-y divide-ha-divider", children: s.history.map((f) => {
        const m = ur(f.version) === d, p = Te(f.published_at, n, { withDatePrefix: !0 });
        return /* @__PURE__ */ a("li", { className: "py-3 flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ a("div", { className: "min-w-0", children: [
            /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: [
              f.version,
              /* @__PURE__ */ a("span", { className: "text-ha-muted font-normal", children: [
                " ",
                "· ",
                De[f.channel] ?? f.channel
              ] })
            ] }),
            p && /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted", children: p })
          ] }),
          /* @__PURE__ */ a("div", { className: "flex items-center gap-2 shrink-0", children: [
            /* @__PURE__ */ a(
              T,
              {
                variant: "ghost",
                size: "sm",
                className: "text-ha-primary",
                onClick: () => o("changelog", r, f.version),
                children: "Notes"
              }
            ),
            m ? /* @__PURE__ */ a("span", { className: "text-xs text-ha-muted px-2", children: "Installed" }) : l === f.version ? /* @__PURE__ */ a(
              T,
              {
                size: "sm",
                disabled: !u || b,
                onClick: async () => {
                  await i(r, s.key, f.version), t();
                },
                children: "Confirm install"
              }
            ) : /* @__PURE__ */ a(
              T,
              {
                variant: "outline",
                size: "sm",
                disabled: !u || b,
                className: N(!u && "opacity-50"),
                onClick: () => c(f.version),
                children: "Install"
              }
            )
          ] })
        ] }, f.version);
      }) })
    }
  );
}, Ci = ({ onClose: e }) => {
  const t = k((o) => o.fleetNodes), r = k((o) => o.catalog), n = k((o) => o.updateAll), i = Q(() => At(t), [t]);
  return /* @__PURE__ */ a(
    re,
    {
      open: !0,
      onOpenChange: (o) => !o && e(),
      size: "md",
      icon: /* @__PURE__ */ a($o, { className: "h-5 w-5" }),
      title: `Update ${i.length} ${i.length === 1 ? "adapter" : "adapters"}?`,
      subtitle: "Each adapter installs the latest firmware for its own AC brand. Keep the indoor units powered.",
      footer: /* @__PURE__ */ a("div", { className: "flex justify-end gap-2 w-full", children: [
        /* @__PURE__ */ a(T, { variant: "ghost", onClick: e, children: "Cancel" }),
        /* @__PURE__ */ a(
          T,
          {
            disabled: i.length === 0,
            onClick: () => {
              n(), e();
            },
            children: "Update"
          }
        )
      ] }),
      children: /* @__PURE__ */ a("ul", { className: "divide-y divide-ha-divider", children: i.map((o) => {
        const s = r?.brands.find((l) => l.key === o.brand);
        return /* @__PURE__ */ a("li", { className: "py-2.5 flex items-center justify-between gap-3 text-sm", children: [
          /* @__PURE__ */ a("div", { className: "min-w-0", children: [
            /* @__PURE__ */ a("p", { className: "font-medium truncate", children: o.name }),
            /* @__PURE__ */ a("p", { className: "text-ha-muted truncate", children: s?.brand_name ?? o.brand })
          ] }),
          /* @__PURE__ */ a("div", { className: "text-right shrink-0", children: [
            /* @__PURE__ */ a("p", { children: [
              o.update?.from_version ?? "—",
              " → ",
              o.update?.to_version
            ] }),
            o.update?.channel && /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted", children: De[o.update.channel] ?? o.update.channel })
          ] })
        ] }, o.node_id);
      }) })
    }
  );
}, Li = () => {
  const e = k((x) => x.activeModal), t = k((x) => x.setActiveModal), r = k((x) => x.restartNode), n = k((x) => x.rollbackNode), i = k((x) => x.getReleaseNotes), [o, s] = A(!1), [l, c] = A(null), d = e.node, u = e.type !== null && d !== null, b = e.targetVersion || d?.update?.to_version || d?.installed_version || void 0, f = Q(() => l ? xt(l) : "", [l]);
  Y(() => {
    if (e.type === "changelog" && d) {
      s(!0);
      const x = e.targetVersion || d.update?.to_version || d.installed_version || "", v = d.brand || "";
      x && v ? i(x, v).then((_) => {
        c(
          _ || "No release notes available for this version."
        );
      }).finally(() => s(!1)) : (c("No release notes available for unassigned brand."), s(!1));
    } else
      c(null);
  }, [
    e.type,
    e.targetVersion,
    d,
    i
  ]);
  const m = () => {
    t(null);
  };
  if (e.type === "update_all")
    return /* @__PURE__ */ a(Ci, { onClose: m });
  if (!u || !d) return null;
  if (e.type === "change_ac")
    return /* @__PURE__ */ a(Ni, { nodeId: d.node_id, onClose: m });
  if (e.type === "version_history")
    return /* @__PURE__ */ a(ki, { nodeId: d.node_id, onClose: m });
  const p = e.type === "restart" || e.type === "rollback", g = e.type === "rollback";
  return /* @__PURE__ */ a(E, { children: [
    p && /* @__PURE__ */ a(
      ii,
      {
        open: !0,
        onClose: m,
        icon: g ? /* @__PURE__ */ a(Ht, { className: "h-5 w-5" }) : /* @__PURE__ */ a(ea, { className: "h-5 w-5" }),
        iconContainerClass: g ? "bg-fault/10 text-fault border border-fault/20" : "bg-warn/10 text-warn border border-warn/20",
        title: g ? "Go back to the previous version?" : `Restart ${d.name}?`,
        description: g ? /* @__PURE__ */ a(E, { children: "The adapter will switch back to the firmware it ran before the last install. Use this if the last update or brand change stopped your AC from responding." }) : /* @__PURE__ */ a(E, { children: "The adapter restarts and reconnects in about 5 seconds. Your AC keeps running; control pauses briefly." }),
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
      re,
      {
        open: !0,
        onOpenChange: m,
        size: "lg",
        icon: /* @__PURE__ */ a(Tt, { className: "h-5 w-5 text-info" }),
        title: "What's new",
        badge: b ? /* @__PURE__ */ a("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-info/15 text-info border border-info/30 font-medium", children: b }) : void 0,
        subtitle: "Release notes for this firmware version.",
        footer: /* @__PURE__ */ a(
          T,
          {
            variant: "outline",
            size: "sm",
            onClick: m,
            className: "text-xs border-ha-border bg-ha-card text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle",
            children: "Close"
          }
        ),
        children: /* @__PURE__ */ a("div", { className: "prose-ha p-3 sm:p-4 rounded-lg bg-ha-bg border border-ha-border select-text shadow-inner", children: o ? /* @__PURE__ */ a("div", { className: "flex items-center justify-center p-8 gap-2 text-ha-muted", children: [
          /* @__PURE__ */ a(J, { className: "h-4 w-4 animate-spin text-info" }),
          /* @__PURE__ */ a("span", { children: "Loading release notes..." })
        ] }) : l ? /* @__PURE__ */ a("div", { dangerouslySetInnerHTML: { __html: f } }) : /* @__PURE__ */ a("span", { className: "text-ha-muted italic", children: "No release notes available for this version." }) })
      }
    ),
    /* @__PURE__ */ a(
      pi,
      {
        open: e.type === "manual_ota",
        onClose: m,
        node: d
      }
    ),
    /* @__PURE__ */ a(
      _i,
      {
        open: e.type === "settings",
        onClose: m,
        node: d
      }
    )
  ] });
}, mr = {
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
}, Ie = /(?:\u001b\[|(?<=\s|^|\(|\[)\[)(\d{1,2}(?:;\d{1,2})*)m/g;
function hr(e) {
  return e ? e.replace(Ie, "") : "";
}
function Si(e, t = "text-ha-text") {
  if (!e) return [];
  if (!e.includes("m") || !/\[\d/.test(e))
    return [{ text: e, className: t }];
  const r = [];
  let n = t, i = !1, o = 0;
  Ie.lastIndex = 0;
  let s;
  for (; (s = Ie.exec(e)) !== null; ) {
    const l = e.slice(o, s.index);
    l.length > 0 && r.push({
      text: l,
      className: n + (i ? " font-bold" : "")
    });
    const d = s[1].split(";").map((u) => parseInt(u, 10));
    for (const u of d)
      u === 0 ? (n = t, i = !1) : u === 1 ? i = !0 : u === 2 ? n = "text-ha-muted" : mr[u] && (n = mr[u]);
    o = Ie.lastIndex;
  }
  return o < e.length && r.push({
    text: e.slice(o),
    className: n + (i ? " font-bold" : "")
  }), r.length > 0 ? r : [{ text: e, className: t }];
}
function Ai(e = /* @__PURE__ */ new Date()) {
  const t = (r, n = 2) => String(r).padStart(n, "0");
  return `${t(e.getHours())}:${t(e.getMinutes())}:${t(e.getSeconds())}.${t(e.getMilliseconds(), 3)}`;
}
function Hi(e, t) {
  const r = k((V) => V.subscribeTerminal), n = k((V) => V.sendTerminalData), [i, o] = A([]), [s, l] = A("connecting"), [c, d] = A(""), [u, b] = A(!1), [f, m] = A(!1), [p, g] = A(""), [x, v] = A([]), [_, w] = A(-1), [C, y] = A(!1);
  Y(() => {
    if (!t || !e) return;
    o([]), l("connecting"), d(""), b(!1);
    let V, S = !0;
    return r(
      e.entry_id,
      (M) => {
        S && o((O) => [...O.slice(-499), M]);
      },
      (M) => {
        S && o(M);
      },
      (M, O) => {
        S && (l(M), O && d(O));
      }
    ).then((M) => {
      S ? V = M : M();
    }), () => {
      S = !1, V && V();
    };
  }, [t, e, r]);
  const h = K(() => {
    o([]);
  }, []), L = K(
    (V, S = !1) => {
      if (V.length === 0) return;
      const M = V.map((O) => {
        const R = hr(O.text);
        return S ? `[${O.timestamp}] ${R}` : R;
      }).join(`
`);
      navigator.clipboard.writeText(M), m(!0), setTimeout(() => m(!1), 2e3);
    },
    []
  ), P = K(() => {
    if (i.length === 0) return;
    const S = i.map(
      (Z) => `[${Z.timestamp}] ${hr(Z.text)}`
    ).join(`
`), M = new Blob([S], { type: "text/plain;charset=utf-8" }), O = URL.createObjectURL(M), R = document.createElement("a");
    R.href = O;
    const G = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-").slice(0, 19), le = e?.clean_mac || e?.name || "openhvac";
    R.download = `diag_${le}_${G}.log`, document.body.appendChild(R), R.click(), document.body.removeChild(R), URL.revokeObjectURL(O);
  }, [i, e]), $ = K(
    async (V) => {
      const S = (V ?? p).trim();
      if (!(!S || !e || C)) {
        y(!0);
        try {
          const M = Ai();
          o((O) => [
            ...O.slice(-499),
            { timestamp: M, text: `> ${S}`, level: "tx" }
          ]), v((O) => [...O.slice(-49), S]), w(-1), await n(e.entry_id, S), V || g("");
        } finally {
          y(!1);
        }
      }
    },
    [p, e, C, n]
  ), F = K(
    (V) => {
      if (V.key === "ArrowUp") {
        if (V.preventDefault(), x.length === 0) return;
        const S = _ === -1 ? x.length - 1 : Math.max(0, _ - 1);
        w(S), g(x[S]);
      } else if (V.key === "ArrowDown") {
        if (V.preventDefault(), _ === -1) return;
        const S = _ + 1;
        S >= x.length ? (w(-1), g("")) : (w(S), g(x[S]));
      }
    },
    [x, _]
  );
  return {
    lines: i,
    connectionState: s,
    statusDetail: c,
    isPaused: u,
    setIsPaused: b,
    copied: f,
    commandInput: p,
    setCommandInput: g,
    isSending: C,
    handleClear: h,
    handleCopyLogs: L,
    handleExportLogs: P,
    handleSendCommand: $,
    handleInputKeyDown: F
  };
}
function Vi(e) {
  const [t, r] = A(""), [n, i] = A("all"), o = Q(() => {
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
    setActiveFilter: i,
    filteredLines: o,
    resetFilters: () => {
      r(""), i("all");
    }
  };
}
function Mi({
  dependency: e,
  isPaused: t = !1,
  initialAutoScroll: r = !0
}) {
  const [n, i] = A(r), o = X(null), s = X(null), l = K(() => {
    const f = o.current;
    f && (f.scrollTop = f.scrollHeight, requestAnimationFrame(() => {
      o.current && (o.current.scrollTop = o.current.scrollHeight);
    }));
  }, []);
  Y(() => {
    n && !t && l();
  }, [e, n, t, l]);
  const c = K((f) => {
    const m = o.current;
    if (m) {
      if (f.deltaY < 0)
        i(!1);
      else if (f.deltaY > 0) {
        const { scrollTop: p, scrollHeight: g, clientHeight: x } = m;
        g - Math.ceil(p) - x <= 25 && i(!0);
      }
    }
  }, []), d = K((f) => {
    f.touches.length > 0 && (s.current = f.touches[0].clientY);
  }, []), u = K((f) => {
    const m = o.current;
    if (!m || s.current === null || f.touches.length === 0) return;
    const p = f.touches[0].clientY, g = s.current - p;
    if (g < -10)
      i(!1);
    else if (g > 10) {
      const { scrollTop: x, scrollHeight: v, clientHeight: _ } = m;
      v - Math.ceil(x) - _ <= 25 && i(!0);
    }
  }, []), b = K(() => {
    i((f) => {
      const m = !f;
      return m && l(), m;
    });
  }, [l]);
  return {
    scrollContainerRef: o,
    autoScroll: n,
    setAutoScroll: i,
    scrollToBottom: l,
    handleWheel: c,
    handleTouchStart: d,
    handleTouchMove: u,
    toggleAutoScroll: b
  };
}
const Ti = ({
  connectionState: e,
  statusDetail: t,
  isPaused: r,
  onTogglePause: n,
  autoScroll: i,
  onToggleAutoScroll: o,
  wrapLines: s,
  onToggleWrap: l,
  showHaTimestamp: c,
  onToggleHaTimestamp: d,
  copied: u,
  onCopyLogs: b,
  hasLines: f,
  onExportLogs: m,
  onClear: p,
  isMaximized: g,
  onToggleMaximize: x
}) => /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center gap-1 sm:gap-1.5", children: [
  /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-mono border border-ha-border bg-ha-card-subtle", children: [
    e === "connected" && /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ a("span", { className: "relative flex h-2 w-2", children: [
        /* @__PURE__ */ a("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-ok opacity-75" }),
        /* @__PURE__ */ a("span", { className: "relative inline-flex rounded-full h-2 w-2 bg-ok" })
      ] }),
      /* @__PURE__ */ a("span", { className: "text-ok text-xs sm:text-xs", children: "Online" })
    ] }),
    (e === "connecting" || e === "reconnecting") && /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ a(J, { className: "h-3 w-3 animate-spin text-warn" }),
      /* @__PURE__ */ a("span", { className: "text-warn capitalize text-xs sm:text-xs", children: [
        e,
        "..."
      ] })
    ] }),
    e === "disconnected" && /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ a(nr, { className: "h-2 w-2 text-ha-muted" }),
      /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs sm:text-xs", children: "Disconnected" })
    ] }),
    e === "error" && /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ a(nr, { className: "h-2 w-2 text-fault" }),
      /* @__PURE__ */ a("span", { className: "text-fault text-xs sm:text-xs", title: t, children: "Error" })
    ] })
  ] }),
  /* @__PURE__ */ a(
    T,
    {
      variant: "outline",
      size: "sm",
      onClick: o,
      className: N(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border flex items-center gap-1 transition-colors",
        i ? "bg-info/15 text-info border-info/40 shadow-xs" : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-card-subtle hover:text-ha-text"
      ),
      title: i ? "Following newest lines (click to lock position)" : "Follow OFF (click to auto-scroll to newest lines)",
      children: [
        /* @__PURE__ */ a(Xr, { className: N("h-3.5 w-3.5", i && "animate-pulse") }),
        /* @__PURE__ */ a("span", { className: "hidden sm:inline font-medium", children: i ? "Follow ON" : "Follow OFF" })
      ]
    }
  ),
  /* @__PURE__ */ a(
    T,
    {
      variant: "outline",
      size: "sm",
      onClick: n,
      className: N(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1",
        r ? "bg-warn/15 text-warn border-warn/30" : "bg-ha-card text-ha-text hover:bg-ha-card-subtle"
      ),
      title: r ? "Resume stream" : "Freeze stream for inspection",
      children: [
        r ? /* @__PURE__ */ a(Uo, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ a(Bo, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { className: "hidden md:inline", children: r ? "Resume" : "Pause" })
      ]
    }
  ),
  /* @__PURE__ */ a(
    T,
    {
      variant: "outline",
      size: "sm",
      onClick: l,
      className: N(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1",
        s ? "bg-ha-card-subtle text-info border-info/30" : "bg-ha-card text-ha-muted hover:bg-ha-card-subtle hover:text-ha-text"
      ),
      title: "Toggle word wrap (keep disabled for aligned tables and hex frames)",
      children: [
        /* @__PURE__ */ a(ri, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { className: "hidden md:inline", children: s ? "Wrap ON" : "No Wrap" })
      ]
    }
  ),
  /* @__PURE__ */ a(
    T,
    {
      variant: "outline",
      size: "sm",
      onClick: d,
      className: N(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1",
        c ? "bg-ha-card-subtle text-info border-info/30" : "bg-ha-card text-ha-muted hover:bg-ha-card-subtle hover:text-ha-text"
      ),
      title: "Toggle Home Assistant arrival timestamps",
      children: [
        /* @__PURE__ */ a(Po, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { className: "hidden lg:inline", children: c ? "HA Time ON" : "HA Time OFF" })
      ]
    }
  ),
  /* @__PURE__ */ a(
    T,
    {
      variant: "outline",
      size: "sm",
      onClick: b,
      disabled: !f,
      className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1",
      title: "Copy clean logs (ANSI escape codes stripped)",
      children: u ? /* @__PURE__ */ a(E, { children: [
        /* @__PURE__ */ a(se, { className: "h-3.5 w-3.5 text-ok" }),
        /* @__PURE__ */ a("span", { className: "text-ok hidden sm:inline", children: "Copied" })
      ] }) : /* @__PURE__ */ a(E, { children: [
        /* @__PURE__ */ a(Mt, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: "Copy" })
      ] })
    }
  ),
  /* @__PURE__ */ a(
    T,
    {
      variant: "outline",
      size: "sm",
      onClick: m,
      disabled: !f,
      className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1",
      title: "Download full log session file",
      children: [
        /* @__PURE__ */ a(Ro, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { className: "hidden md:inline", children: "Export" })
      ]
    }
  ),
  /* @__PURE__ */ a(
    T,
    {
      variant: "outline",
      size: "sm",
      onClick: p,
      disabled: !f,
      className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1",
      title: "Clear terminal buffer",
      children: [
        /* @__PURE__ */ a(Qo, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: "Clear" })
      ]
    }
  ),
  /* @__PURE__ */ a(
    T,
    {
      variant: "outline",
      size: "sm",
      onClick: x,
      className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1",
      title: g ? "Restore default window" : "Expand to fullscreen",
      children: g ? /* @__PURE__ */ a(zo, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ a(Oo, { className: "h-3.5 w-3.5" })
    }
  )
] }), $i = ({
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
        className: N(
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
        className: N(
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
        className: N(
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
        className: N(
          "px-2 py-0.5 rounded text-xs font-medium transition-colors",
          t === "system" ? "bg-info/20 text-info border border-info/40" : "bg-ha-card-subtle text-ha-muted hover:text-info hover:bg-ha-border"
        ),
        children: "System"
      }
    )
  ] }),
  /* @__PURE__ */ a("div", { className: "relative min-w-[140px] sm:min-w-[200px]", children: [
    /* @__PURE__ */ a($t, { className: "absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-ha-muted pointer-events-none" }),
    /* @__PURE__ */ a(
      "input",
      {
        type: "text",
        value: n,
        onChange: (o) => i(o.target.value),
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
        children: /* @__PURE__ */ a(et, { className: "h-3 w-3" })
      }
    )
  ] })
] }), va = ve.memo(
  ({ line: e, wrapLines: t, showHaTimestamp: r }) => {
    let n = "text-ha-text";
    e.level === "rx" ? n = "text-ok" : e.level === "tx" ? n = "text-info" : e.level === "error" ? n = "text-fault font-semibold" : e.level === "warn" ? n = "text-warn" : e.level === "system" && (n = "text-info");
    const i = Si(e.text, n);
    return /* @__PURE__ */ a(
      "div",
      {
        className: N(
          "flex items-start gap-2 py-0.25 hover:bg-ha-card-subtle rounded px-1 group",
          t ? "whitespace-pre-wrap break-words" : "whitespace-pre"
        ),
        children: [
          r && /* @__PURE__ */ a("span", { className: "text-ha-muted/50 select-none shrink-0 font-terminal text-xs leading-tight pt-0.5", children: e.timestamp }),
          /* @__PURE__ */ a("div", { className: "flex-1 font-terminal text-[11.5px] sm:text-[12px] leading-tight tracking-tight", children: i.map((o, s) => /* @__PURE__ */ a("span", { className: o.className, children: o.text }, s)) })
        ]
      }
    );
  }
);
va.displayName = "TerminalLineRow";
const Di = ({
  scrollRef: e,
  onWheel: t,
  onTouchStart: r,
  onTouchMove: n,
  lines: i,
  connectionState: o,
  host: s,
  port: l = 8888,
  isMaximized: c,
  wrapLines: d,
  showHaTimestamp: u,
  hasFilterActive: b,
  onResetFilters: f
}) => /* @__PURE__ */ a(
  "div",
  {
    ref: e,
    onWheel: t,
    onTouchStart: r,
    onTouchMove: n,
    className: N(
      "flex-1 overflow-auto rounded-lg p-2.5 sm:p-3 font-terminal text-xs select-text shadow-2xl border border-ha-border/80",
      "bg-[#070a11] text-slate-100",
      c ? "min-h-[380px] max-h-none h-full" : "min-h-[260px] sm:min-h-[360px] max-h-[50vh] sm:max-h-[56vh]"
    ),
    children: i.length === 0 ? /* @__PURE__ */ a("div", { className: "h-full flex flex-col items-center justify-center text-ha-muted py-12 sm:py-16", children: o === "connecting" ? /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ a(J, { className: "h-6 w-6 animate-spin text-warn mb-2" }),
      /* @__PURE__ */ a("p", { className: "font-terminal text-xs", children: [
        "Connecting to ",
        s,
        ":",
        l,
        "..."
      ] }),
      /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted/70 mt-1", children: "Opening raw TCP diagnostic stream socket on demand" })
    ] }) : b ? /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ a($t, { className: "h-7 w-7 text-ha-muted/60 mb-2" }),
      /* @__PURE__ */ a("p", { className: "font-terminal text-xs", children: "No matching log lines found" }),
      /* @__PURE__ */ a(
        "button",
        {
          type: "button",
          onClick: f,
          className: "mt-2 text-xs text-info hover:underline",
          children: "Reset filters"
        }
      )
    ] }) : /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ a(Dt, { className: "h-8 w-8 text-ha-muted/70 mb-2" }),
      /* @__PURE__ */ a("p", { className: "font-terminal text-xs", children: "Stream connected. Awaiting HVAC frames or telemetry..." })
    ] }) }) : /* @__PURE__ */ a("div", { className: "space-y-0.5", children: i.map((m, p) => /* @__PURE__ */ a(
      va,
      {
        line: m,
        wrapLines: d,
        showHaTimestamp: u
      },
      p
    )) })
  }
), Fi = ({
  filteredCount: e,
  totalCount: t,
  isPaused: r,
  autoScroll: n,
  onToggleAutoScroll: i,
  port: o = 8888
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
      o
    ] }),
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        onClick: i,
        className: N(
          "hover:underline flex items-center gap-1",
          n ? "text-info" : "text-ha-muted"
        ),
        children: [
          /* @__PURE__ */ a(Xr, { className: "h-3 w-3" }),
          /* @__PURE__ */ a("span", { children: n ? "Follow ON" : "Follow OFF" })
        ]
      }
    )
  ] })
] }), Pi = ({
  commandInput: e,
  onCommandInputChange: t,
  onKeyDown: r,
  onSendCommand: n,
  isConnected: i,
  isSending: o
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
              disabled: !i || o,
              className: "w-full pl-7 pr-3 py-2 bg-ha-bg border border-ha-border rounded-lg text-xs font-terminal text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-ha-primary focus:ring-1 focus:ring-ha-primary/30 disabled:opacity-50"
            }
          )
        ] }),
        /* @__PURE__ */ a(
          T,
          {
            type: "submit",
            size: "sm",
            disabled: !i || !e.trim() || o,
            className: "h-9 px-3 sm:px-4 bg-ok hover:bg-ok text-white text-xs font-medium rounded-lg shrink-0 flex items-center gap-1.5",
            children: [
              o ? /* @__PURE__ */ a(J, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ a(qo, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: "Send" })
            ]
          }
        )
      ]
    }
  )
] }), Ri = () => {
  const { activeModal: e, setActiveModal: t } = k(), r = e.type === "terminal" ? e.node : null, n = e.type === "terminal" && r !== null, {
    lines: i,
    connectionState: o,
    statusDetail: s,
    isPaused: l,
    setIsPaused: c,
    copied: d,
    commandInput: u,
    setCommandInput: b,
    isSending: f,
    handleClear: m,
    handleCopyLogs: p,
    handleExportLogs: g,
    handleSendCommand: x,
    handleInputKeyDown: v
  } = Hi(r, n), {
    searchQuery: _,
    setSearchQuery: w,
    activeFilter: C,
    setActiveFilter: y,
    filteredLines: h,
    resetFilters: L
  } = Vi(i), [P, $] = A(!1), [F, V] = A(!1), [S, M] = A(!1), {
    scrollContainerRef: O,
    autoScroll: R,
    handleWheel: G,
    handleTouchStart: le,
    handleTouchMove: Z,
    toggleAutoScroll: Ot
  } = Mi({
    dependency: h.length,
    isPaused: l,
    initialAutoScroll: !0
  });
  return !n || !r ? null : /* @__PURE__ */ a(
    re,
    {
      open: !0,
      onOpenChange: () => t(null),
      size: P ? "full" : "xl",
      bodyClassName: "overflow-hidden flex flex-col flex-1 min-h-0",
      className: N(
        "flex flex-col transition-all duration-150 ease-out",
        P ? "max-w-[96vw] sm:max-w-[96vw] w-[96vw] h-[92vh] sm:h-[94vh] max-h-[96vh] p-3 sm:p-5" : "max-h-[88vh]"
      ),
      icon: /* @__PURE__ */ a(Dt, { className: "h-5 w-5" }),
      iconClassName: "bg-ok/10 text-ok border-ok/20",
      title: /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ a("span", { children: "Diagnostic Console" }),
        /* @__PURE__ */ a("span", { className: "font-mono text-xs font-normal text-ha-muted hidden sm:inline", children: [
          "(",
          r.name || "OpenHVAC",
          " • ",
          r.host,
          ":",
          r.diag_port || 8888,
          ")"
        ] })
      ] }),
      subtitle: "Raw TCP diagnostic stream, RS-485/UART bus sniffer & silicon health monitor",
      headerActions: /* @__PURE__ */ a(
        Ti,
        {
          connectionState: o,
          statusDetail: s,
          isPaused: l,
          onTogglePause: () => c((ce) => !ce),
          autoScroll: R,
          onToggleAutoScroll: Ot,
          wrapLines: F,
          onToggleWrap: () => V((ce) => !ce),
          showHaTimestamp: S,
          onToggleHaTimestamp: () => M((ce) => !ce),
          copied: d,
          onCopyLogs: () => p(h, S),
          hasLines: h.length > 0,
          onExportLogs: g,
          onClear: m,
          isMaximized: P,
          onToggleMaximize: () => $((ce) => !ce)
        }
      ),
      footer: /* @__PURE__ */ a(
        Pi,
        {
          commandInput: u,
          onCommandInputChange: b,
          onKeyDown: v,
          onSendCommand: x,
          isConnected: o === "connected",
          isSending: f
        }
      ),
      children: /* @__PURE__ */ a("div", { className: "flex flex-col flex-1 min-h-0 space-y-2", children: [
        /* @__PURE__ */ a(
          $i,
          {
            totalCount: i.length,
            activeFilter: C,
            onFilterChange: y,
            searchQuery: _,
            onSearchChange: w
          }
        ),
        /* @__PURE__ */ a(
          Di,
          {
            scrollRef: O,
            onWheel: G,
            onTouchStart: le,
            onTouchMove: Z,
            lines: h,
            connectionState: o,
            host: r.host,
            port: r.diag_port,
            isMaximized: P,
            wrapLines: F,
            showHaTimestamp: S,
            hasFilterActive: _ !== "" || C !== "all",
            onResetFilters: L
          }
        ),
        /* @__PURE__ */ a(
          Fi,
          {
            filteredCount: h.length,
            totalCount: i.length,
            isPaused: l,
            autoScroll: R,
            onToggleAutoScroll: Ot,
            port: r.diag_port
          }
        )
      ] })
    }
  );
}, Ei = {
  ok: "text-ok",
  info: "text-info",
  warn: "text-warn",
  fault: "text-fault",
  muted: "text-ha-muted"
}, Oi = {
  ok: "bg-ok/10 text-ok",
  info: "bg-info/10 text-info",
  warn: "bg-warn/15 text-warn",
  fault: "bg-fault/10 text-fault",
  muted: "bg-ha-card-subtle text-ha-muted"
}, wa = ({
  health: e,
  className: t
}) => {
  const { label: r, tone: n } = vt[e] ?? vt.offline, i = e === "updating" || e === "verifying" || e === "maintenance";
  return /* @__PURE__ */ a(
    "span",
    {
      className: N(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
        Oi[n],
        t
      ),
      children: [
        /* @__PURE__ */ a("span", { className: N("h-2 w-2 rounded-full bg-current", i && "animate-pulse"), "aria-hidden": !0 }),
        r
      ]
    }
  );
}, zi = ({
  items: e,
  label: t = "More actions",
  className: r
}) => {
  const [n, i] = A(!1), o = X(null);
  return Y(() => {
    if (!n) return;
    const s = (c) => {
      const d = c.composedPath();
      o.current && !d.includes(o.current) && i(!1);
    }, l = (c) => {
      c.key === "Escape" && i(!1);
    };
    return window.addEventListener("pointerdown", s, !0), window.addEventListener("keydown", l), () => {
      window.removeEventListener("pointerdown", s, !0), window.removeEventListener("keydown", l);
    };
  }, [n]), /* @__PURE__ */ a("div", { ref: o, className: N("relative", r), children: [
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        "aria-label": t,
        title: t,
        "aria-haspopup": "menu",
        "aria-expanded": n,
        onClick: (s) => {
          s.stopPropagation(), i((l) => !l);
        },
        className: "allow-offline h-9 w-9 rounded-full flex items-center justify-center text-ha-muted hover:bg-ha-card-subtle hover:text-ha-text transition-colors",
        children: /* @__PURE__ */ a(Io, { className: "h-5 w-5" })
      }
    ),
    n && /* @__PURE__ */ a(
      "div",
      {
        role: "menu",
        className: "absolute right-0 bottom-full mb-1 z-30 min-w-[220px] rounded-lg border border-ha-border bg-ha-card py-1 shadow-lg",
        children: e.map((s) => /* @__PURE__ */ a(E, { children: [
          s.separated && /* @__PURE__ */ a("div", { className: "my-1 h-px bg-ha-divider" }),
          /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              role: "menuitem",
              disabled: s.disabled,
              onClick: (l) => {
                l.stopPropagation(), i(!1), s.onSelect();
              },
              className: N(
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
};
function Ii(e, t) {
  const n = k((i) => i.hass);
  return Q(() => {
    const i = e.is_online !== !1, o = e.advanced_telemetry || {}, s = o.supply_voltage != null ? Number(o.supply_voltage) : null, l = s == null, c = i && o.power_fault === !0, d = _n(s, c), u = s != null ? `${s.toFixed(2)} V` : null, b = o.bus_status, f = typeof o.cable_disconnected == "boolean" || typeof o.polarity_reversed == "boolean" || !!b, m = i && (o.cable_disconnected === !0 || b === "cable_disconnected"), p = i && (o.polarity_reversed === !0 || b === "polarity_inverted"), g = i && (o.safe_recovery === !0 || b === "safe_recovery"), x = i && b === "boot_grace", v = o.hvac_lib_version || o.driver_lib, _ = o.hvac_driver || o.driver_name, w = _ ? `${_}${v ? ` (v${v})` : ""}` : v ? `v${v}` : null, C = i && f && !m && !p && !g && !x, y = o.reset_reason || null, h = o.boot_count != null ? String(o.boot_count) : null, L = o.running_slot || e.active_slot || null, P = o.internal_temp_c != null ? `${Number(o.internal_temp_c).toFixed(1)} °C` : null, $ = o.free_heap_kb != null ? Math.round(Number(o.free_heap_kb)) : null, F = o.min_heap_kb != null ? Math.round(Number(o.min_heap_kb)) : null, V = o.outdoor_temp_c != null ? `${Number(o.outdoor_temp_c).toFixed(1)}°C` : null, S = o.compressor_frequency != null ? `${Math.round(Number(o.compressor_frequency))} Hz` : null, M = o.wifi_rssi == null && o.initial_rssi == null, O = o.wifi_rssi ?? o.initial_rssi ?? null, R = St(O), G = o.uptime_s != null ? o.uptime_s : null, le = jr(G), Z = [];
    return c && Z.push("24VAC / 3V3 Rail Power Fault Detected"), m && Z.push("HVAC Comm Cable Disconnected or Silent"), p && Z.push("HVAC UART Bus Polarity Reversed"), g && Z.push(
      o.unstable_boots != null ? `Safe Recovery: HVAC Bus Isolated (${o.unstable_boots} Crashes)` : "Safe Recovery: HVAC Bus Isolated"
    ), {
      voltage: {
        raw: u,
        volts: d.volts,
        isFault: c,
        isFallback: l,
        health: d
      },
      bus: {
        hasBusInfo: f,
        cableDisconnected: m,
        polarityReversed: p,
        safeRecovery: g,
        port: w,
        isHealthy: C
      },
      silicon: {
        resetReason: y,
        bootCount: h,
        activeSlot: L,
        dieTemp: P,
        freeHeapKb: $,
        minHeapKb: F
      },
      hvac: {
        outdoorTemp: V,
        compressorHz: S
      },
      network: {
        wifiSignal: R,
        uptime: le,
        host: e.host,
        port: e.ota_port,
        isWifiFallback: M
      },
      hasAlert: Z.length > 0,
      alertMessages: Z
    };
  }, [e, n]);
}
function Bi(e, t, r) {
  const n = e.telemetry, i = e.advanced_telemetry || {}, o = e.installed_version ? e.installed_version.startsWith("v") ? e.installed_version : `v${e.installed_version}` : void 0, s = n?.static?.commitHash || He(i.commit) || He(i.git_commit), l = n?.static?.buildTime ?? i.build_time ?? i.compile_time ?? i.compilation_time, c = l ? Wr(l, t) ?? void 0 : void 0, d = e.brand ? r?.brands.find((v) => v.key === e.brand) : void 0, u = d ? `${d.brand_name} (${d.protocol_port})` : e.brand ?? void 0, b = n?.live?.hvacLibVersion || i.hvac_lib_version || i.driver_lib, f = b ? `v${b}` : void 0, m = n?.live?.wifiRssi ?? i.wifi_rssi ?? i.initial_rssi ?? null, p = St(m), g = n?.live?.uptimeSeconds ?? i.uptime_s ?? null, x = jr(g);
  return {
    displayVersion: o,
    commitHash: s,
    buildTimeDisplay: c,
    friendlyBrand: u,
    hvacDriverDisplay: f,
    wifiSignal: p,
    uptime: x
  };
}
function Ui(e) {
  const t = k((n) => n.hass), r = k((n) => n.catalog);
  return Q(() => Bi(e, t, r), [e, t, r]);
}
const ji = ({ variant: e = "full", label: t, className: r = "" }) => {
  const n = e === "compact";
  return /* @__PURE__ */ a(
    Pt,
    {
      variant: "outline",
      className: N(
        "font-mono font-medium animate-pulse bg-warn/10 text-warn border-warn/30",
        n ? "text-xs px-1.5 py-0.5" : "text-xs",
        r
      ),
      title: "ESP-IDF trial qualification window in progress",
      children: t || (n ? "TRIAL" : "Trial Qualifying (~30s)")
    }
  );
}, Wi = ({ label: e = "SEALED", className: t = "" }) => /* @__PURE__ */ a(
  Pt,
  {
    variant: "outline",
    className: N(
      "text-xs font-mono font-medium px-1.5 py-0.5 bg-ok/15 text-ok border-ok/30 animate-in fade-in",
      t
    ),
    title: "Firmware stability confirmed and marked valid in otadata",
    children: e
  }
), Zi = ({ commitHash: e, className: t = "" }) => {
  const [r, n] = ve.useState(!1);
  if (!e || pt(e))
    return /* @__PURE__ */ a(W, { value: e });
  const i = e.endsWith("-dirty"), o = i ? e.slice(0, -6) : e;
  return /* @__PURE__ */ a(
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
      title: r ? "Copied to clipboard!" : i ? `Commit ${e} (uncommitted local modifications) - Click to copy` : `Commit ${e} - Click to copy`,
      className: N(
        "inline-flex items-center gap-1.5 font-mono text-xs transition-colors group cursor-pointer bg-transparent border-0 p-0 text-left outline-none",
        t
      ),
      children: [
        /* @__PURE__ */ a("span", { className: "text-ha-text font-medium group-hover:text-ha-primary transition-colors", children: o }),
        i && /* @__PURE__ */ a("span", { className: "text-xs font-semibold uppercase px-1.5 py-0.5 rounded bg-warn/20 text-warn border border-warn/30 tracking-wider", children: "dirty" }),
        r ? /* @__PURE__ */ a(se, { className: "h-2.5 w-2.5 text-ok animate-in zoom-in-50" }) : /* @__PURE__ */ a(Mt, { className: "h-2.5 w-2.5 text-ha-muted opacity-0 group-hover:opacity-100 transition-opacity" })
      ]
    }
  );
}, Ki = ({
  node: e
}) => {
  const t = Ii(e), { voltage: r, bus: n, silicon: i, network: o } = t, s = Ui(e), l = !!e.update?.available, c = e.update?.to_version ?? "";
  return /* @__PURE__ */ a("div", { className: "space-y-4", children: [
    /* @__PURE__ */ a("div", { children: [
      /* @__PURE__ */ a(
        ar,
        {
          icon: /* @__PURE__ */ a(Me, { className: "h-3.5 w-3.5 text-info" }),
          title: "Hardware & firmware"
        }
      ),
      /* @__PURE__ */ a("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-3", children: [
        /* @__PURE__ */ a(
          de,
          {
            icon: /* @__PURE__ */ a(Je, { className: "h-3.5 w-3.5 text-info" }),
            label: "HVAC Firmware Engine",
            badge: e.brand ? /* @__PURE__ */ a("span", { className: "font-mono text-xs uppercase font-semibold px-2 py-0.5 rounded bg-info/10 text-info border border-info/25", children: e.brand }) : void 0,
            value: /* @__PURE__ */ a("span", { className: "font-bold", children: /* @__PURE__ */ a(W, { value: s.friendlyBrand }) }),
            subValue: /* @__PURE__ */ a("div", { className: "flex flex-col gap-1 mt-0.5", children: [
              /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 text-xs", children: [
                /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs", children: "Driver:" }),
                /* @__PURE__ */ a(
                  "span",
                  {
                    className: s.hvacDriverDisplay ? "text-info font-medium" : "text-ha-muted",
                    children: /* @__PURE__ */ a(W, { value: s.hvacDriverDisplay })
                  }
                )
              ] }),
              s.uptime && /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 text-xs text-ha-muted", children: [
                /* @__PURE__ */ a("span", { children: "Uptime:" }),
                /* @__PURE__ */ a("span", { className: "text-ha-text font-medium font-mono", children: s.uptime })
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ a(
          de,
          {
            icon: /* @__PURE__ */ a(Eo, { className: "h-3.5 w-3.5 text-info" }),
            label: "OpenHVAC Firmware",
            badge: e.track ? /* @__PURE__ */ a(
              "span",
              {
                className: N(
                  "text-xs px-1.5 py-0.5 rounded font-medium",
                  e.track === "prerelease" ? "bg-info/10 text-info" : "bg-ha-card-subtle text-ha-muted"
                ),
                children: e.track === "prerelease" ? "Early access" : "Stable"
              }
            ) : void 0,
            value: /* @__PURE__ */ a("div", { className: "flex items-baseline gap-1.5", children: [
              /* @__PURE__ */ a("span", { className: "font-bold", children: /* @__PURE__ */ a(W, { value: s.displayVersion }) }),
              l && /* @__PURE__ */ a("span", { className: "text-xs font-sans font-medium text-warn", children: [
                "(Update: ",
                c,
                ")"
              ] })
            ] }),
            subValue: /* @__PURE__ */ a("div", { className: "flex flex-col gap-1 mt-0.5", children: [
              /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 text-xs", children: [
                /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs", children: "Commit:" }),
                /* @__PURE__ */ a(Zi, { commitHash: s.commitHash })
              ] }),
              s.buildTimeDisplay && /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 text-xs text-ha-muted", children: [
                /* @__PURE__ */ a("span", { children: "Built:" }),
                /* @__PURE__ */ a("span", { className: "text-ha-text font-medium", children: s.buildTimeDisplay })
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ a(
          de,
          {
            icon: /* @__PURE__ */ a(Ke, { className: "h-3.5 w-3.5 text-ok" }),
            label: "PCB Revision",
            badge: /* @__PURE__ */ a("span", { className: "font-mono text-xs px-2 py-0.5 rounded bg-ha-card-subtle text-ha-text border border-ha-border font-medium", children: /* @__PURE__ */ a(W, { value: e.board_rev }) }),
            value: e.model,
            subValue: /* @__PURE__ */ a("span", { children: [
              "MAC: ",
              /* @__PURE__ */ a("span", { className: "text-ha-text font-medium", children: /* @__PURE__ */ a(W, { value: e.mac }) }),
              i.dieTemp && /* @__PURE__ */ a(E, { children: [
                " • ",
                /* @__PURE__ */ a("span", { className: "text-ha-text font-medium", children: i.dieTemp })
              ] })
            ] })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ a("div", { children: [
      /* @__PURE__ */ a(
        ar,
        {
          icon: /* @__PURE__ */ a(Ve, { className: "h-3.5 w-3.5 text-info" }),
          title: "Power, network & bus"
        }
      ),
      /* @__PURE__ */ a("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3", children: [
        /* @__PURE__ */ a(
          de,
          {
            icon: /* @__PURE__ */ a(
              aa,
              {
                className: `h-3.5 w-3.5 ${r.isFault || r.health.status === "critical" ? "text-fault" : "text-ok"}`
              }
            ),
            label: "MCU Rail Voltage",
            value: /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ a(W, { value: r.raw }),
              e.is_online !== !1 && r.raw && r.health.label && /* @__PURE__ */ a(
                "span",
                {
                  className: `text-xs px-1.5 py-0.5 rounded font-sans font-semibold border ${r.isFault || r.health.status === "critical" ? "bg-fault/20 text-fault border-fault/30" : r.health.status === "warning" && r.health.label !== "OK" ? "bg-warn/20 text-warn border-warn/30" : "bg-ok/10 text-ok border-ok/25"}`,
                  children: r.health.label
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ a(
          de,
          {
            icon: /* @__PURE__ */ a(ti, { className: `h-3.5 w-3.5 ${o.wifiSignal.color}` }),
            label: "Wi-Fi & LAN",
            badge: o.isWifiFallback ? /* @__PURE__ */ a(qr, { source: "entity" }) : void 0,
            value: o.wifiSignal.raw ? /* @__PURE__ */ a("span", { className: o.wifiSignal.color, children: o.wifiSignal.label }) : /* @__PURE__ */ a(W, { value: null }),
            subValue: `${o.host}:${o.port}`
          }
        ),
        /* @__PURE__ */ a(
          de,
          {
            icon: /* @__PURE__ */ a(Ke, { className: "h-3.5 w-3.5 text-info" }),
            label: "Boot Partition",
            value: /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ a("span", { className: "text-info font-bold", children: /* @__PURE__ */ a(W, { value: i.activeSlot }) }),
              e.flash_status === "verifying" && e.ota_state !== "completed" && /* @__PURE__ */ a(ji, { variant: "compact" }),
              (e.ota_state === "completed" || !!e.status_message && e.status_message.includes("[Sealed]")) && /* @__PURE__ */ a(Wi, {})
            ] }),
            subValue: i.activeSlot === "ota_0" ? "Target: ota_1" : i.activeSlot === "ota_1" ? "Target: ota_0" : void 0
          }
        ),
        /* @__PURE__ */ a(
          de,
          {
            icon: /* @__PURE__ */ a(
              Do,
              {
                className: `h-3.5 w-3.5 ${n.isHealthy ? "text-ok" : n.cableDisconnected ? "text-fault" : "text-ha-muted"}`
              }
            ),
            label: "HVAC Bus Cable",
            value: n.cableDisconnected ? /* @__PURE__ */ a("span", { className: "text-fault font-semibold", children: "Disconnected" }) : n.polarityReversed ? /* @__PURE__ */ a("span", { className: "text-warn font-semibold", children: "Inverted" }) : n.isHealthy ? /* @__PURE__ */ a("span", { className: "text-ok flex items-center gap-1 font-sans font-medium", children: [
              /* @__PURE__ */ a(Me, { className: "h-3.5 w-3.5" }),
              "Active"
            ] }) : /* @__PURE__ */ a(W, { value: null }),
            subValue: n.port || o.uptime || void 0
          }
        )
      ] })
    ] })
  ] });
};
function Yi(e) {
  if (e.telemetry_state === "off" || e.is_online === !1)
    return "0 Hz (Dormant Sleep)";
  if (typeof e.effective_interval_s == "number" && e.effective_interval_s > 0) {
    const t = e.is_focused ? "Focused" : "Background";
    return `${e.effective_interval_s.toFixed(1)}s (${t})`;
  }
  return e.telemetry_state === "real" ? "1.0s (Real-Time)" : e.telemetry_state === "eco" ? "5.0s (Eco Background)" : "Unknown";
}
function qi(e, t) {
  const r = e.telemetry, n = e.advanced_telemetry || {}, i = Te(e.last_seen, t, {
    withDatePrefix: !1,
    fallback: e.last_seen_time || e.last_seen_formatted
  }), o = r?.static?.mfgBatch || n.mfg_batch, s = r?.static?.identityCrc || n.identity_crc, l = o && s ? `${o} (${s})` : o || s || void 0, c = r?.static?.calVrefMv ?? n.cal_vref ?? n.cal_vref_mv, d = r?.static?.adcDivider ?? n.adc_divider, u = c != null && d != null ? `${c} mV / ${d}` : c != null ? `${c} mV` : d != null ? `div ${d}` : void 0, b = r?.live?.freeHeapKb ?? n.free_heap_kb, f = r?.live?.minHeapKb ?? n.min_heap_kb, m = b != null && f != null ? `${Number(b).toFixed(0)} KB / ${Number(f).toFixed(0)} KB` : b != null ? `${Number(b).toFixed(0)} KB` : f != null ? `min ${Number(f).toFixed(0)} KB` : void 0, p = (r?.live?.busStatus || n.bus_status || e.bus_status || "").toLowerCase(), g = r?.live?.latencyMs ?? n.latency_ms, x = r?.live?.framingErrors ?? n.framing_errors, v = r?.live?.parityErrors ?? n.parity_errors, _ = r?.live?.fifoOverflows ?? n.fifo_overflows, w = r?.live?.cableDisconnected ?? n.cable_disconnected, C = r?.live?.polarityReversed ?? n.polarity_reversed;
  let y, h = "normal", L;
  p === "boot_grace" ? (y = "Initializing (Grace Period)", h = "info", L = "Waiting for initial HVAC bus handshake…") : p === "synced" ? (y = "Connected", h = "success", L = "HVAC bus synchronized and active.") : p === "cable_disconnected" ? (y = "Disconnected", h = "error", L = "No response from HVAC unit. Check that the cable is plugged in and the AC unit is powered on.") : p === "polarity_inverted" ? (y = "Polarity Reversed", h = "error", L = "Signal polarity is inverted. Swap the A/B (or +/-) wires on the HVAC terminal block.") : p === "noisy" ? (y = "Signal Noise / Baud Fault", h = "warning", L = `High framing errors detected (${x ?? 0}). Check for loose wiring, EMI near power lines, or baud rate mismatch.`) : p === "parity_error" ? (y = "Parity / Data Corruption", h = "warning", L = `Parity errors detected (${v ?? 0}). Verify serial parity settings or check cable shielding/grounding.`) : p === "protocol_mismatch" ? (y = "Protocol Mismatch", h = "warning", L = "Bus traffic detected, but protocol does not match the selected HVAC brand.") : w === !0 ? (y = "Disconnected", h = "error", L = "No response from HVAC unit. Check that the cable is plugged in and the AC unit is powered on.") : C === !0 ? (y = "Polarity Reversed", h = "error", L = "Signal polarity is inverted. Swap the A/B (or +/-) wires on the HVAC terminal block.") : w === !1 ? (y = "Connected", h = "success", L = "HVAC bus synchronized and active.") : (y = "—", h = "normal", L = "—");
  const P = g != null ? `${g} ms` : void 0, F = x != null || v != null || _ != null ? `Framing: ${x ?? 0} | Parity: ${v ?? 0}${_ != null ? ` | FIFO: ${_}` : ""}` : void 0, V = Number(x || 0) + Number(v || 0) + Number(_ || 0) > 0 ? "warning" : "normal", S = r?.live?.baud ?? n.baud, M = S != null ? `${S} baud` : void 0, O = r?.live?.hvacDriver || n.hvac_driver || n.driver || n.driver_name || e.brand, R = O ? O.charAt(0).toUpperCase() + O.slice(1) : void 0, G = r?.live?.hvacLibVersion || n.hvac_lib_version || n.driver_lib, le = R && G ? `${R} v${G}` : R || (G ? `v${G}` : void 0);
  return [
    // Domain 1: Cadence & Poller Engine
    {
      id: "cadence",
      title: "Cadence & Poller Engine",
      iconType: "activity",
      colorClass: "text-warn",
      badgeBg: "bg-warn/10",
      rows: [
        {
          label: "Telemetry State",
          value: e.telemetry_state || "off",
          status: e.telemetry_state === "real" ? "success" : e.telemetry_state === "eco" ? "info" : "muted"
        },
        {
          label: "Effective Interval",
          value: Yi(e),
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
          value: i,
          status: "muted"
        }
      ]
    },
    // Domain 2: Factory Calibration & Silicon
    {
      id: "silicon",
      title: "Factory Calibration & Silicon",
      iconType: "cpu",
      colorClass: "text-info",
      badgeBg: "bg-info/10",
      rows: [
        {
          label: "Identity Source",
          value: r?.static?.identitySource || ht(n.identity_source),
          title: r?.static?.identitySource || ht(n.identity_source)
        },
        {
          label: "Hardware SKU",
          value: e.serial_number || r?.static?.hwSku || Zr(n.hw_sku, e.board_rev)
        },
        {
          label: "Mfg Batch / CRC",
          value: l
        },
        {
          label: "Hardware Rev",
          value: e.board_rev || r?.static?.boardRev
        },
        {
          label: "Signature Status",
          value: r?.static?.isSigned || n.identity_status === "genuine_calibrated" ? "Genuine Signed (Ed25519)" : n.auth_sig && n.auth_sig !== "unknown" ? "Bench Provisioned (Unburned)" : "Unsigned / Unburned",
          status: r?.static?.isSigned || n.identity_status === "genuine_calibrated" ? "success" : "muted"
        },
        {
          label: "Git Commit",
          value: r?.static?.commitHash || He(n.commit) || He(n.git_commit)
        },
        {
          label: "Build Timestamp",
          value: Wr(
            r?.static?.buildTime ?? n.build_time ?? n.compile_time ?? n.compilation_time,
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
      colorClass: "text-ok",
      badgeBg: "bg-ok/10",
      rows: [
        {
          label: "Supply Rail",
          value: r?.live?.supplyVoltage ?? n.supply_voltage,
          unit: "V",
          format: (Z) => Number(Z).toFixed(2),
          status: r?.live?.powerFault ? "error" : "normal"
        },
        {
          label: "Cold Boot Voltage",
          value: r?.live?.coldVoltage,
          unit: "V",
          format: (Z) => Number(Z).toFixed(2)
        },
        {
          label: "Max RF Load Dip",
          value: r?.live?.voltageDipMv ?? n.voltage_dip_mv,
          unit: "mV",
          status: Number(r?.live?.voltageDipMv ?? n.voltage_dip_mv ?? 0) > 300 ? "warning" : "normal"
        },
        {
          label: "Vref Cal / Divider",
          value: u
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
      colorClass: "text-info",
      badgeBg: "bg-info/10",
      rows: [
        {
          label: "Free / Min Heap",
          value: m
        },
        {
          label: "Internal Die Temp",
          value: r?.live?.internalTempC ?? n.internal_temp_c,
          unit: "°C",
          format: (Z) => Number(Z).toFixed(1)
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
      colorClass: "text-fault",
      badgeBg: "bg-fault/10",
      rows: [
        {
          label: "HVAC Bus Status",
          value: y,
          status: h,
          title: L
        },
        {
          label: "Diagnosis & Action",
          value: L,
          title: L,
          status: h === "error" || h === "warning" || h === "info" ? h : "muted"
        },
        {
          label: "Response Latency",
          value: P
        },
        {
          label: "Hardware UART Errors",
          value: F,
          status: V
        },
        {
          label: "Bus Baud Rate",
          value: M
        },
        {
          label: "HVAC Protocol Driver",
          value: le
        }
      ]
    },
    // Domain 6: Network & Home Assistant Bindings
    {
      id: "network",
      title: "Network & HA Bindings",
      iconType: "shield",
      colorClass: "text-info",
      badgeBg: "bg-info/10",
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
const Gi = {
  activity: Ve,
  cpu: Je,
  zap: aa,
  layers: Ke,
  radio: Wo,
  shield: Me
}, Xi = ({
  node: e,
  onClose: t
}) => {
  const [r, n] = A(!1), i = k((l) => l.hass), o = ve.useMemo(
    () => qi(e, i),
    [e, i]
  ), s = () => {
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
  return /* @__PURE__ */ a("div", { className: "rounded-2xl bg-ha-card/90 backdrop-blur-md border border-ha-border text-ha-text text-xs p-4 sm:p-5 space-y-4 shadow-xl animate-in fade-in-50 duration-150 select-text", children: [
    /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-ha-border", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ a("div", { className: "p-2 rounded-xl bg-warn/10 text-warn border border-warn/20 shadow-xs shrink-0", children: /* @__PURE__ */ a(Ve, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ a("div", { className: "font-semibold text-sm text-ha-text tracking-tight", children: "Hardware & Fleet Telemetry Inspector" }),
          /* @__PURE__ */ a("div", { className: "text-xs text-ha-muted", children: "Live hardware calibration, timing cadences & protocol state engine" })
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ a(
          "span",
          {
            className: N(
              "px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider border font-mono",
              e.telemetry_state === "real" ? "bg-ok/15 text-ok border-ok/30 animate-pulse" : e.telemetry_state === "eco" ? "bg-info/15 text-info border-info/30" : "bg-ha-card-subtle text-ha-muted border-ha-border"
            ),
            children: [
              "STATE: ",
              e.telemetry_state?.toUpperCase() || "OFF"
            ]
          }
        ),
        /* @__PURE__ */ a(
          T,
          {
            variant: "outline",
            size: "sm",
            onClick: s,
            className: "h-7 px-2.5 text-xs bg-ha-card-subtle/80 border border-ha-border text-ha-text hover:bg-ha-card-subtle rounded-lg gap-1.5 transition",
            title: "Copy full telemetry JSON payload for bug reporting and support",
            children: [
              r ? /* @__PURE__ */ a(se, { className: "h-3.5 w-3.5 text-ok" }) : /* @__PURE__ */ a(Mt, { className: "h-3.5 w-3.5 text-ha-muted" }),
              /* @__PURE__ */ a("span", { children: r ? "Copied" : "Copy Payload" })
            ]
          }
        ),
        /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            onClick: t,
            className: "p-1.5 rounded-lg text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle transition",
            title: "Close Inspector",
            children: /* @__PURE__ */ a(et, { className: "h-4 w-4" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ a("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3", children: o.map((l) => {
      const c = Gi[l.iconType] || Ve;
      return /* @__PURE__ */ a(
        "div",
        {
          className: "p-3.5 rounded-xl bg-ha-bg/60 border border-ha-border/60 hover:border-ha-border transition-colors space-y-2",
          children: [
            /* @__PURE__ */ a("div", { className: "flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight", children: [
              /* @__PURE__ */ a(
                "span",
                {
                  className: N(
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
              An,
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
}, ot = ({
  title: e,
  children: t,
  className: r
}) => /* @__PURE__ */ a("section", { className: N("space-y-2", r), children: [
  /* @__PURE__ */ a("h4", { className: "text-sm font-medium text-ha-muted", children: e }),
  t
] }), be = ({
  label: e,
  children: t,
  action: r
}) => /* @__PURE__ */ a("div", { className: "flex items-center justify-between gap-3 py-1.5 text-sm min-h-[36px]", children: [
  /* @__PURE__ */ a("span", { className: "text-ha-muted w-28 shrink-0", children: e }),
  /* @__PURE__ */ a("span", { className: "flex-1 min-w-0 break-words select-text", children: t }),
  r && /* @__PURE__ */ a("span", { className: "shrink-0", children: r })
] }), Qi = ({
  reason: e,
  port: t,
  stale: r
}) => {
  const n = fa[e.code];
  if (!n) return null;
  const i = e.severity === "fault" ? Gr : Ht, o = r ? "text-ha-muted" : e.severity === "fault" ? "text-fault" : "text-warn";
  return /* @__PURE__ */ a("li", { className: "flex gap-3", children: [
    /* @__PURE__ */ a(i, { className: N("h-5 w-5 shrink-0 mt-0.5", o) }),
    /* @__PURE__ */ a("div", { className: "min-w-0", children: [
      /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: [
        r && /* @__PURE__ */ a("span", { className: "text-ha-muted font-normal", children: "Last reported: " }),
        n.title
      ] }),
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: n.fix({ port: t, params: e.params }) })
    ] })
  ] });
}, _a = ({ node: e }) => {
  const t = k((h) => h.hass), r = k((h) => h.setActiveModal), n = k((h) => h.setNodeChannel), i = k((h) => h.updateNode), o = k((h) => !!h.submitting[e.node_id]), s = k((h) => h.focusNode), l = k((h) => h.probeNode), c = Et(e.brand), d = xa(e), [u, b] = A(!1), [f, m] = A(!1), p = e.is_online !== !1, g = e.ota_in_progress || !!e.action_in_progress, x = c?.protocol_port ?? null, v = e.health_reasons ?? [];
  Y(() => {
    if (!(!u || !p))
      return l(e.entry_id), s(e.node_id), () => {
        s(null);
      };
  }, [u, p, e.entry_id, e.node_id, s, l]);
  const _ = Te(e.last_seen, t, {
    withRelative: !0,
    fallback: e.last_seen_formatted ?? null
  }), w = async (h) => {
    if (h !== e.track) {
      m(!0);
      try {
        await n(e, h);
      } finally {
        m(!1);
      }
    }
  }, C = d.filter((h) => ["restart", "terminal", "settings"].includes(h.key)), y = d.filter((h) => ["manual_ota", "rollback"].includes(h.key));
  return /* @__PURE__ */ a("div", { className: "space-y-5", "data-device-offline": !p, children: [
    (!p || v.length > 0) && /* @__PURE__ */ a(ot, { title: "Status", children: [
      !p && /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
        /* @__PURE__ */ a(ra, { className: "h-5 w-5 shrink-0 mt-0.5 text-ha-muted" }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "Can't reach the adapter" }),
          /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
            "Check that the indoor unit has power and the adapter is on your Wi-Fi.",
            _ ? ` Last seen ${_}.` : ""
          ] })
        ] })
      ] }),
      v.length > 0 && /* @__PURE__ */ a("ul", { className: "space-y-3", children: v.map((h) => /* @__PURE__ */ a(Qi, { reason: h, port: x, stale: !p }, h.code)) })
    ] }),
    /* @__PURE__ */ a(ot, { title: "AC & firmware", children: [
      /* @__PURE__ */ a("div", { className: "divide-y divide-ha-divider", children: [
        /* @__PURE__ */ a(
          be,
          {
            label: "Connected to",
            action: /* @__PURE__ */ a(
              T,
              {
                variant: "outline",
                size: "sm",
                disabled: !p || g,
                onClick: () => r("change_ac", e),
                children: "Change"
              }
            ),
            children: /* @__PURE__ */ a(W, { value: ba(c, e.brand) })
          }
        ),
        /* @__PURE__ */ a(
          be,
          {
            label: "Firmware",
            action: e.update?.available && e.update.to_version && !g ? /* @__PURE__ */ a(T, { size: "sm", disabled: !p, isLoading: o, onClick: () => i(e), children: [
              "Update to ",
              e.update.to_version
            ] }) : void 0,
            children: /* @__PURE__ */ a(W, { value: e.installed_version })
          }
        ),
        /* @__PURE__ */ a("div", { className: "py-2 space-y-2", children: [
          /* @__PURE__ */ a("div", { className: "flex items-center justify-between gap-3 text-sm", children: [
            /* @__PURE__ */ a("span", { className: "text-ha-muted w-28 shrink-0", children: "Updates" }),
            /* @__PURE__ */ a(
              "div",
              {
                role: "radiogroup",
                "aria-label": "Release track",
                className: "inline-flex rounded-lg border border-ha-border p-0.5 bg-ha-bg",
                children: ["stable", "prerelease"].map((h) => /* @__PURE__ */ a(
                  "button",
                  {
                    type: "button",
                    role: "radio",
                    "aria-checked": e.track === h,
                    disabled: f || g,
                    onClick: () => w(h),
                    className: N(
                      "allow-offline px-3 py-1 text-sm rounded-md transition-colors",
                      e.track === h ? "bg-ha-primary text-primary-foreground" : "text-ha-muted hover:text-ha-text"
                    ),
                    children: De[h]
                  },
                  h
                ))
              }
            )
          ] }),
          e.track_state === "early_access_only" && /* @__PURE__ */ a("p", { className: "flex gap-2 text-sm text-ha-muted", children: [
            /* @__PURE__ */ a(gt, { className: "h-4 w-4 shrink-0 mt-0.5 text-info" }),
            /* @__PURE__ */ a("span", { children: [
              "There's no stable release for ",
              c?.brand_name ?? "this AC",
              " yet. Choose Early access to get the latest firmware."
            ] })
          ] }),
          e.track_state === "no_releases" && /* @__PURE__ */ a("p", { className: "flex gap-2 text-sm text-ha-muted", children: [
            /* @__PURE__ */ a(gt, { className: "h-4 w-4 shrink-0 mt-0.5 text-info" }),
            /* @__PURE__ */ a("span", { children: "No firmware has been published for this AC brand yet." })
          ] }),
          e.track === "prerelease" && e.track_state === "available" && /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: "Early access gets new firmware first. It's tested, but may have rough edges." })
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "flex flex-wrap gap-2 pt-1", children: d.filter((h) => h.key === "version_history" || h.key === "changelog").map((h) => /* @__PURE__ */ a(T, { variant: "ghost", size: "sm", disabled: h.disabled, onClick: h.onSelect, className: "allow-offline text-ha-primary", children: h.label }, h.key)) })
    ] }),
    /* @__PURE__ */ a(ot, { title: "Adapter", children: [
      /* @__PURE__ */ a("div", { className: "divide-y divide-ha-divider", children: [
        /* @__PURE__ */ a(be, { label: "IP address", children: /* @__PURE__ */ a(W, { value: e.host }) }),
        /* @__PURE__ */ a(be, { label: "MAC", children: /* @__PURE__ */ a(W, { value: e.mac }) }),
        /* @__PURE__ */ a(be, { label: "Serial", children: /* @__PURE__ */ a(W, { value: e.serial_number }) }),
        p && _ && /* @__PURE__ */ a(be, { label: "Last update", children: _ })
      ] }),
      /* @__PURE__ */ a("div", { className: "flex flex-wrap gap-2 pt-1", children: C.map((h) => /* @__PURE__ */ a(T, { variant: "outline", size: "sm", disabled: h.disabled, onClick: h.onSelect, className: "gap-2", children: [
        h.icon && /* @__PURE__ */ a(h.icon, { className: "h-4 w-4" }),
        h.label
      ] }, h.key)) })
    ] }),
    /* @__PURE__ */ a("section", { className: "space-y-3", children: [
      /* @__PURE__ */ a(
        "button",
        {
          type: "button",
          onClick: () => b((h) => !h),
          "aria-expanded": u,
          className: "allow-offline flex items-center gap-1 text-sm font-medium text-ha-muted hover:text-ha-text",
          children: [
            /* @__PURE__ */ a(Vt, { className: N("h-4 w-4 transition-transform", u && "rotate-180") }),
            "Diagnostics & advanced"
          ]
        }
      ),
      u && /* @__PURE__ */ a("div", { className: "space-y-4", children: [
        /* @__PURE__ */ a(Ki, { node: e }),
        /* @__PURE__ */ a(Xi, { node: e, onClose: () => b(!1) }),
        /* @__PURE__ */ a("div", { className: "flex flex-wrap gap-2", children: y.map((h) => /* @__PURE__ */ a(
          T,
          {
            variant: "outline",
            size: "sm",
            disabled: h.disabled,
            onClick: h.onSelect,
            className: N("gap-2", h.destructive && "text-fault"),
            children: [
              h.icon && /* @__PURE__ */ a(h.icon, { className: "h-4 w-4" }),
              h.label
            ]
          },
          h.key
        )) })
      ] })
    ] })
  ] });
}, Ji = ["", "weak", "fair", "good", "excellent"], es = ["preflight", "downloading", "verifying", "flashing"], ts = ({ nodeId: e, detailMode: t }) => {
  const r = Qe(e), n = k((c) => c.expandedNodes.has(e)), i = k((c) => c.toggleExpanded), o = k((c) => c.openDetail);
  if (!r) return null;
  const s = t === "inline" && n, l = () => t === "inline" ? i(e) : o(e);
  return /* @__PURE__ */ a(
    "article",
    {
      className: N(
        "flex flex-col rounded-[var(--radius)] border border-ha-border bg-ha-card text-ha-text",
        "shadow-[var(--ha-shadow)]"
      ),
      "data-device-offline": r.is_online === !1,
      children: [
        /* @__PURE__ */ a(rs, { node: r, onDetails: l, expanded: s }),
        s && /* @__PURE__ */ a("div", { className: "border-t border-ha-divider px-4 py-4", children: /* @__PURE__ */ a(_a, { node: r }) }),
        /* @__PURE__ */ a(as, { node: r, onDetails: l, expanded: s, detailMode: t })
      ]
    }
  );
}, rs = ({
  node: e,
  onDetails: t,
  expanded: r
}) => {
  const n = Et(e.brand), i = ba(n, e.brand), o = St(e.advanced_telemetry?.wifi_rssi ?? null), s = e.health_reasons?.[0], l = vt[e.health]?.tone ?? "muted";
  let c;
  return e.health === "offline" ? c = /* @__PURE__ */ a("span", { className: "text-ha-muted", children: "Can't reach the adapter" }) : s && e.health !== "updating" && e.health !== "verifying" ? c = /* @__PURE__ */ a("span", { className: Ei[l], children: fa[s.code]?.title }) : e.health === "not_configured" ? c = /* @__PURE__ */ a("span", { className: "text-warn", children: "Choose which AC this adapter is connected to" }) : c = /* @__PURE__ */ a("span", { className: "text-ha-muted", children: "No problems reported" }), /* @__PURE__ */ a(
    "button",
    {
      type: "button",
      onClick: t,
      "aria-expanded": r,
      className: "allow-offline text-left px-4 pt-4 pb-3 space-y-2 rounded-t-[var(--radius)] hover:bg-ha-card-subtle/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ha-primary",
      children: [
        /* @__PURE__ */ a("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ a("div", { className: "min-w-0", children: [
            /* @__PURE__ */ a("h3", { className: "text-base font-medium truncate", children: e.name }),
            e.area && /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted truncate", children: e.area })
          ] }),
          /* @__PURE__ */ a(wa, { health: e.health, className: "shrink-0 mt-0.5" })
        ] }),
        /* @__PURE__ */ a("dl", { className: "text-sm space-y-1", children: [
          /* @__PURE__ */ a("div", { className: "flex gap-2 min-w-0", children: [
            /* @__PURE__ */ a("dt", { className: "text-ha-muted w-20 shrink-0", children: "AC" }),
            /* @__PURE__ */ a("dd", { className: "truncate", children: /* @__PURE__ */ a(W, { value: i }) })
          ] }),
          /* @__PURE__ */ a("div", { className: "flex gap-2 min-w-0", children: [
            /* @__PURE__ */ a("dt", { className: "text-ha-muted w-20 shrink-0", children: "Firmware" }),
            /* @__PURE__ */ a("dd", { className: "truncate", children: [
              /* @__PURE__ */ a(W, { value: e.installed_version }),
              e.track && e.installed_version && /* @__PURE__ */ a("span", { className: "text-ha-muted", children: [
                " · ",
                De[e.track]
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ a("p", { className: "text-sm flex items-center gap-2 min-w-0", children: [
          /* @__PURE__ */ a("span", { className: "truncate", children: c }),
          e.health !== "offline" && o.bars > 0 && /* @__PURE__ */ a("span", { className: "text-ha-muted shrink-0", children: [
            "· Wi-Fi ",
            Ji[o.bars]
          ] })
        ] })
      ]
    }
  );
}, as = ({ node: e, onDetails: t, expanded: r, detailMode: n }) => {
  const i = k((g) => g.hass), o = k((g) => !!g.submitting[e.node_id]), s = k((g) => g.errors[e.node_id]), l = k((g) => g.updateNode), c = k((g) => g.cancelFlash), d = k((g) => g.dismissRollbackAlert), u = k((g) => g.setActiveModal), b = xa(e), m = /* @__PURE__ */ a(
    T,
    {
      variant: "ghost",
      size: "sm",
      onClick: t,
      className: "allow-offline text-ha-primary gap-1",
      "aria-expanded": n === "inline" ? r : void 0,
      children: [
        r ? "Hide details" : "Details",
        /* @__PURE__ */ a(n === "inline" ? Vt : Fo, { className: N("h-4 w-4 transition-transform", r && "rotate-180") })
      ]
    }
  );
  let p;
  if (e.ota_in_progress)
    p = /* @__PURE__ */ a("div", { className: "flex items-center gap-3 w-full min-w-0", children: [
      /* @__PURE__ */ a(ga, { state: e.ota_state, progress: e.ota_progress, compact: !0 }),
      e.ota_state && es.includes(e.ota_state) && /* @__PURE__ */ a(T, { variant: "ghost", size: "sm", onClick: () => c(e.entry_id), children: "Cancel" })
    ] });
  else if (e.action_in_progress)
    p = /* @__PURE__ */ a("span", { className: "flex items-center gap-2 text-sm text-ha-muted", children: [
      /* @__PURE__ */ a(J, { className: "h-4 w-4 animate-spin text-info" }),
      " Restarting…"
    ] });
  else if (e.health === "offline") {
    const g = Te(e.last_seen, i, {
      withRelative: !0,
      fallback: e.last_seen_formatted ?? null
    });
    p = /* @__PURE__ */ a("span", { className: "flex items-center gap-2 text-sm text-ha-muted min-w-0", children: [
      /* @__PURE__ */ a(ra, { className: "h-4 w-4 shrink-0" }),
      /* @__PURE__ */ a("span", { className: "truncate", children: g ? `Last seen ${g}` : "Offline" })
    ] });
  } else e.health === "not_configured" ? p = /* @__PURE__ */ a(T, { onClick: () => u("change_ac", e), children: "Set up" }) : e.health === "rolled_back" ? p = /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ a(T, { variant: "outline", onClick: () => d(e.node_id), children: "Got it" }),
    m
  ] }) : e.update?.available && e.update.to_version ? p = /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ a(T, { onClick: () => l(e), isLoading: o, loadingText: "Starting…", children: [
      "Update to ",
      e.update.to_version
    ] }),
    m
  ] }) : e.health === "no_ac_response" || e.health === "fault" || e.health === "safe_recovery" ? p = /* @__PURE__ */ a(T, { variant: "outline", onClick: t, className: "allow-offline", children: "Troubleshoot" }) : p = m;
  return /* @__PURE__ */ a("footer", { className: "mt-auto border-t border-ha-divider px-4 py-2.5 space-y-1", children: [
    /* @__PURE__ */ a("div", { className: "flex items-center justify-between gap-2 min-h-[40px]", children: [
      /* @__PURE__ */ a("div", { className: "min-w-0 flex-1 flex items-center", children: p }),
      /* @__PURE__ */ a(zi, { items: b, label: `More actions for ${e.name}` })
    ] }),
    s && /* @__PURE__ */ a("p", { className: "text-xs text-fault", children: s })
  ] });
}, ns = () => {
  const e = k((n) => n.detailNodeId), t = k((n) => n.openDetail), r = Qe(e ?? "");
  return !e || !r ? null : /* @__PURE__ */ a(
    re,
    {
      open: !0,
      onOpenChange: (n) => !n && t(null),
      size: "lg",
      title: r.name,
      badge: /* @__PURE__ */ a(wa, { health: r.health }),
      subtitle: r.area ?? void 0,
      children: /* @__PURE__ */ a("div", { className: "py-2", children: /* @__PURE__ */ a(_a, { node: r }) })
    }
  );
}, os = ({ candidate: e }) => {
  const t = k((s) => s.adoptCandidate), [r, n] = A(!1), [i, o] = A(!1);
  return /* @__PURE__ */ a("article", { className: "flex flex-col rounded-[var(--radius)] border-2 border-dashed border-ha-border bg-ha-card/60 text-ha-text", children: [
    /* @__PURE__ */ a("div", { className: "px-4 pt-4 pb-3 space-y-1 flex-1", children: [
      /* @__PURE__ */ a("div", { className: "flex items-start justify-between gap-3", children: [
        /* @__PURE__ */ a("h3", { className: "text-base font-medium truncate", children: "New OpenHVAC adapter found" }),
        /* @__PURE__ */ a(jo, { className: "h-5 w-5 text-ha-primary shrink-0" })
      ] }),
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted truncate", children: e.title }),
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted truncate", children: e.host }),
      i && /* @__PURE__ */ a("p", { className: "text-xs text-fault", children: "Couldn't add it. Make sure it's set up in the ESPHome integration first." })
    ] }),
    /* @__PURE__ */ a("footer", { className: "border-t border-ha-divider px-4 py-2.5 min-h-[61px] flex items-center", children: /* @__PURE__ */ a(
      T,
      {
        isLoading: r,
        loadingText: "Adding…",
        onClick: async () => {
          n(!0), o(!1);
          const s = await t(e.entry_id);
          n(!1), s || o(!0);
        },
        children: "Add adapter"
      }
    ) })
  ] });
}, pr = { twoColumns: 820, threeColumns: 1500 };
function is(e) {
  return e >= pr.threeColumns ? 3 : e >= pr.twoColumns ? 2 : 1;
}
function ss() {
  const e = X(null), [t, r] = A(1);
  return ke(() => {
    const n = e.current;
    if (!n) return;
    const i = () => r(is(n.clientWidth));
    i();
    const o = new ResizeObserver(i);
    return o.observe(n), () => o.disconnect();
  }, []), [e, t];
}
const ls = 6, cs = [
  "fault",
  "no_ac_response",
  "rolled_back",
  "safe_recovery",
  "not_configured"
];
function ds(e, t) {
  if (e.length === 0) return "";
  const r = [`${e.length} ${e.length === 1 ? "adapter" : "adapters"}`];
  t > 0 && r.push(`${t} ${t === 1 ? "update" : "updates"} ready`);
  const n = e.filter((o) => cs.includes(o.health)).length;
  n > 0 && r.push(`${n} ${n === 1 ? "needs" : "need"} attention`);
  const i = e.filter((o) => o.health === "offline").length;
  return i > 0 && r.push(`${i} offline`), r.join(" · ");
}
const us = ({ narrow: e }) => {
  const t = k((h) => h.fleetNodes), r = k((h) => h.unmanagedCandidates), n = k((h) => h.isLoading), i = k((h) => h.isRefreshing), o = k((h) => h.searchQuery), s = k((h) => h.setSearchQuery), l = k((h) => h.subscribeFleet), c = k((h) => h.refreshFleet), d = k((h) => h.probeNode), u = k((h) => h.setActiveModal), b = X(null), [f, m] = ss(), [p, g] = A(!1);
  Y(() => {
    let h;
    return l().then((L) => {
      h = L;
    }), d(), () => h?.();
  }, [l, d]), Y(() => {
    const h = b.current;
    if (!h) return;
    let L = h.querySelector("ha-menu-button");
    L || (L = document.createElement("ha-menu-button"), h.appendChild(L)), L.hass = k.getState().hass, L.narrow = !!e;
  }, [e]);
  const x = Q(() => At(t), [t]), v = ds(t, x.length), _ = Q(() => {
    const h = o.toLowerCase().trim();
    return h ? t.filter(
      (L) => [L.name, L.area, L.host, L.mac, L.brand].some((P) => (P || "").toLowerCase().includes(h))
    ) : t;
  }, [t, o]), w = t.length > ls, C = m === 1 ? "inline" : "dialog", y = !n && t.length === 0 && r.length === 0;
  return /* @__PURE__ */ a("div", { className: "h-full w-full flex flex-col bg-ha-bg text-ha-text font-sans overflow-hidden", children: [
    /* @__PURE__ */ a(Li, {}),
    /* @__PURE__ */ a(Ri, {}),
    C === "dialog" && /* @__PURE__ */ a(ns, {}),
    /* @__PURE__ */ a(
      "header",
      {
        className: "shrink-0 h-14 flex items-center gap-1 pl-1 pr-2 sm:pr-4 z-10",
        style: { background: "var(--ha-header-bg)", color: "var(--ha-header-text)" },
        children: [
          /* @__PURE__ */ a("div", { ref: b, className: "flex items-center" }),
          /* @__PURE__ */ a("h1", { className: "text-lg font-normal ml-3 shrink-0", children: "OpenHVAC" }),
          m > 1 && /* @__PURE__ */ a("span", { className: "ml-4 text-sm opacity-80 truncate min-w-0", children: v }),
          /* @__PURE__ */ a("div", { className: "ml-auto flex items-center gap-1 shrink-0", children: [
            x.length > 0 && /* @__PURE__ */ a(
              "button",
              {
                type: "button",
                onClick: () => u("update_all"),
                className: "h-9 px-3 rounded-full text-sm font-medium whitespace-nowrap hover:bg-[color-mix(in_srgb,currentColor_12%,transparent)] transition-colors",
                children: [
                  "Update all (",
                  x.length,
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
                children: /* @__PURE__ */ a(Zo, { className: N("h-6 w-6", (i || p) && "animate-spin") })
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ a("main", { className: "flex-1 w-full overflow-y-auto overflow-x-hidden", children: /* @__PURE__ */ a("div", { ref: f, className: "p-4 sm:p-6 space-y-4 pb-24", children: [
      v && m === 1 && /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: v }),
      w && /* @__PURE__ */ a("div", { className: "relative max-w-md", children: [
        /* @__PURE__ */ a($t, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-ha-muted" }),
        /* @__PURE__ */ a(
          "input",
          {
            type: "search",
            value: o,
            onInput: (h) => s(h.target.value),
            placeholder: "Search adapters",
            "aria-label": "Search adapters",
            className: "w-full h-10 pl-10 pr-3 text-sm bg-ha-card border border-ha-border rounded-full text-ha-text placeholder:text-ha-muted focus:outline-none focus:border-ha-primary"
          }
        )
      ] }),
      n && t.length === 0 ? /* @__PURE__ */ a("div", { className: "flex items-center justify-center gap-2 py-24 text-ha-muted", children: [
        /* @__PURE__ */ a(J, { className: "h-5 w-5 animate-spin" }),
        /* @__PURE__ */ a("span", { className: "text-sm", children: "Loading adapters…" })
      ] }) : y ? /* @__PURE__ */ a("div", { className: "text-center py-20 px-6 max-w-md mx-auto space-y-2", children: [
        /* @__PURE__ */ a(ft, { className: "h-12 w-12 mx-auto text-ha-muted" }),
        /* @__PURE__ */ a("p", { className: "text-base font-medium", children: "No OpenHVAC adapters yet" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: "Plug an adapter into your indoor unit and add it when Home Assistant discovers it. It will show up here automatically." })
      ] }) : /* @__PURE__ */ a(E, { children: [
        /* @__PURE__ */ a(
          "div",
          {
            className: "grid gap-4",
            style: {
              gridTemplateColumns: `repeat(${m}, minmax(0, 1fr))`,
              alignItems: m === 1 ? "start" : "stretch"
            },
            children: [
              r.map((h) => /* @__PURE__ */ a(os, { candidate: h }, h.entry_id)),
              _.map((h) => /* @__PURE__ */ a(ts, { nodeId: h.node_id, detailMode: C }, h.node_id))
            ]
          }
        ),
        w && _.length === 0 && /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted text-center py-8", children: [
          'No adapters match "',
          o,
          '".'
        ] })
      ] })
    ] }) })
  ] });
}, ms = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}.\\!container{width:100%!important}.container{width:100%}@media(min-width:640px){.\\!container{max-width:640px!important}.container{max-width:640px}}@media(min-width:768px){.\\!container{max-width:768px!important}.container{max-width:768px}}@media(min-width:1024px){.\\!container{max-width:1024px!important}.container{max-width:1024px}}@media(min-width:1280px){.\\!container{max-width:1280px!important}.container{max-width:1280px}}@media(min-width:1536px){.\\!container{max-width:1536px!important}.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.pointer-events-none{pointer-events:none}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.inset-0{inset:0}.bottom-full{bottom:100%}.left-0{left:0}.left-2{left:.5rem}.left-3{left:.75rem}.right-0{right:0}.right-1\\.5{right:.375rem}.right-2\\.5{right:.625rem}.right-3{right:.75rem}.top-1\\/2{top:50%}.top-3{top:.75rem}.top-full{top:100%}.z-10{z-index:10}.z-30{z-index:30}.z-50{z-index:50}.m-0{margin:0}.m-2{margin:.5rem}.-mx-1{margin-left:-.25rem;margin-right:-.25rem}.-mx-2{margin-left:-.5rem;margin-right:-.5rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-auto{margin-top:auto;margin-bottom:auto}.-mr-1{margin-right:-.25rem}.mb-1{margin-bottom:.25rem}.mb-2{margin-bottom:.5rem}.mb-2\\.5{margin-bottom:.625rem}.mb-3{margin-bottom:.75rem}.ml-1\\.5{margin-left:.375rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.ml-4{margin-left:1rem}.ml-auto{margin-left:auto}.mr-1\\.5{margin-right:.375rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-1\\.5{margin-top:.375rem}.mt-2{margin-top:.5rem}.mt-4{margin-top:1rem}.mt-auto{margin-top:auto}.line-clamp-2{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}.block{display:block}.inline-block{display:inline-block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.h-1\\.5{height:.375rem}.h-10{height:2.5rem}.h-12{height:3rem}.h-14{height:3.5rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-7{height:1.75rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-\\[92vh\\]{height:92vh}.h-full{height:100%}.h-px{height:1px}.h-screen{height:100vh}.max-h-64{max-height:16rem}.max-h-\\[50vh\\]{max-height:50vh}.max-h-\\[88vh\\]{max-height:88vh}.max-h-\\[96vh\\]{max-height:96vh}.max-h-\\[calc\\(100dvh-1\\.5rem\\)\\]{max-height:calc(100dvh - 1.5rem)}.max-h-\\[calc\\(100vh-1\\.5rem\\)\\]{max-height:calc(100vh - 1.5rem)}.max-h-none{max-height:none}.min-h-0{min-height:0px}.min-h-5{min-height:1.25rem}.min-h-\\[260px\\]{min-height:260px}.min-h-\\[36px\\]{min-height:36px}.min-h-\\[380px\\]{min-height:380px}.min-h-\\[40px\\]{min-height:40px}.min-h-\\[61px\\]{min-height:61px}.min-h-full{min-height:100%}.w-1\\.5{width:.375rem}.w-10{width:2.5rem}.w-12{width:3rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-20{width:5rem}.w-24{width:6rem}.w-28{width:7rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-5{width:1.25rem}.w-56{width:14rem}.w-6{width:1.5rem}.w-7{width:1.75rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-\\[96vw\\]{width:96vw}.w-auto{width:auto}.w-full{width:100%}.min-w-0{min-width:0px}.min-w-\\[140px\\]{min-width:140px}.min-w-\\[220px\\]{min-width:220px}.min-w-\\[8rem\\]{min-width:8rem}.max-w-2xl{max-width:42rem}.max-w-4xl{max-width:56rem}.max-w-6xl{max-width:72rem}.max-w-\\[200px\\]{max-width:200px}.max-w-\\[70\\%\\]{max-width:70%}.max-w-\\[96vw\\]{max-width:96vw}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-sm{max-width:24rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-0\\.5{--tw-translate-x: .125rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-3\\.5{--tw-translate-x: .875rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.scale-100{--tw-scale-x: 1;--tw-scale-y: 1;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.scale-50{--tw-scale-x: .5;--tw-scale-y: .5;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-help{cursor:help}.cursor-not-allowed{cursor:not-allowed}.cursor-pointer{cursor:pointer}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-text{-webkit-user-select:text;-moz-user-select:text;user-select:text}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.items-baseline{align-items:baseline}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-4{gap:1rem}.space-y-0\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.125rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.125rem * var(--tw-space-y-reverse))}.space-y-1>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.25rem * var(--tw-space-y-reverse))}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-2\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.625rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.625rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-3\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.875rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.875rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.space-y-6>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.5rem * var(--tw-space-y-reverse))}.divide-y>:not([hidden])~:not([hidden]){--tw-divide-y-reverse: 0;border-top-width:calc(1px * calc(1 - var(--tw-divide-y-reverse)));border-bottom-width:calc(1px * var(--tw-divide-y-reverse))}.divide-ha-divider>:not([hidden])~:not([hidden]){--tw-divide-opacity: 1;border-color:color-mix(in srgb,var(--ha-divider) calc(var(--tw-divide-opacity, 1) * 100%),transparent)}.self-start{align-self:flex-start}.self-end{align-self:flex-end}.self-center{align-self:center}.overflow-auto{overflow:auto}.overflow-hidden{overflow:hidden}.overflow-y-auto{overflow-y:auto}.overflow-x-hidden{overflow-x:hidden}.overscroll-contain{overscroll-behavior:contain}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre{white-space:pre}.whitespace-pre-wrap{white-space:pre-wrap}.break-words{overflow-wrap:break-word}.break-all{word-break:break-all}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:1rem}.rounded-\\[var\\(--radius\\)\\]{border-radius:var(--radius)}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-xl{border-radius:.75rem}.rounded-t-\\[var\\(--radius\\)\\]{border-top-left-radius:var(--radius);border-top-right-radius:var(--radius)}.border{border-width:1px}.border-0{border-width:0px}.border-2{border-width:2px}.border-b{border-bottom-width:1px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-border{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-fault\\/20{border-color:color-mix(in srgb,var(--oh-fault) 20%,transparent)}.border-fault\\/30{border-color:color-mix(in srgb,var(--oh-fault) 30%,transparent)}.border-fault\\/40{border-color:color-mix(in srgb,var(--oh-fault) 40%,transparent)}.border-ha-border{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-ha-border\\/60{border-color:color-mix(in srgb,var(--ha-card-border) 60%,transparent)}.border-ha-border\\/80{border-color:color-mix(in srgb,var(--ha-card-border) 80%,transparent)}.border-ha-divider{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-divider) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-ha-primary{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-info{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--oh-info) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-info\\/20{border-color:color-mix(in srgb,var(--oh-info) 20%,transparent)}.border-info\\/25{border-color:color-mix(in srgb,var(--oh-info) 25%,transparent)}.border-info\\/30{border-color:color-mix(in srgb,var(--oh-info) 30%,transparent)}.border-info\\/40{border-color:color-mix(in srgb,var(--oh-info) 40%,transparent)}.border-ok{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--oh-ok) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-ok\\/20{border-color:color-mix(in srgb,var(--oh-ok) 20%,transparent)}.border-ok\\/25{border-color:color-mix(in srgb,var(--oh-ok) 25%,transparent)}.border-ok\\/30{border-color:color-mix(in srgb,var(--oh-ok) 30%,transparent)}.border-transparent{border-color:transparent}.border-warn{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--oh-warn) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-warn\\/20{border-color:color-mix(in srgb,var(--oh-warn) 20%,transparent)}.border-warn\\/25{border-color:color-mix(in srgb,var(--oh-warn) 25%,transparent)}.border-warn\\/30{border-color:color-mix(in srgb,var(--oh-warn) 30%,transparent)}.border-warn\\/40{border-color:color-mix(in srgb,var(--oh-warn) 40%,transparent)}.border-warn\\/50{border-color:color-mix(in srgb,var(--oh-warn) 50%,transparent)}.bg-\\[\\#070a11\\]{--tw-bg-opacity: 1;background-color:rgb(7 10 17 / var(--tw-bg-opacity, 1))}.bg-black\\/80{background-color:#000c}.bg-card{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-current{background-color:currentColor}.bg-destructive,.bg-fault{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-fault) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-fault\\/10{background-color:color-mix(in srgb,var(--oh-fault) 10%,transparent)}.bg-fault\\/20{background-color:color-mix(in srgb,var(--oh-fault) 20%,transparent)}.bg-ha-bg{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-bg) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-bg\\/60{background-color:color-mix(in srgb,var(--ha-bg) 60%,transparent)}.bg-ha-border{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-border\\/30{background-color:color-mix(in srgb,var(--ha-card-border) 30%,transparent)}.bg-ha-card{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-card-subtle{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-subtle) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-card-subtle\\/40{background-color:color-mix(in srgb,var(--ha-card-subtle) 40%,transparent)}.bg-ha-card-subtle\\/50{background-color:color-mix(in srgb,var(--ha-card-subtle) 50%,transparent)}.bg-ha-card-subtle\\/60{background-color:color-mix(in srgb,var(--ha-card-subtle) 60%,transparent)}.bg-ha-card-subtle\\/80{background-color:color-mix(in srgb,var(--ha-card-subtle) 80%,transparent)}.bg-ha-card\\/60{background-color:color-mix(in srgb,var(--ha-card) 60%,transparent)}.bg-ha-card\\/90{background-color:color-mix(in srgb,var(--ha-card) 90%,transparent)}.bg-ha-divider{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-divider) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-muted{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-primary{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-primary\\/10{background-color:color-mix(in srgb,var(--ha-primary) 10%,transparent)}.bg-info\\/10{background-color:color-mix(in srgb,var(--oh-info) 10%,transparent)}.bg-info\\/15{background-color:color-mix(in srgb,var(--oh-info) 15%,transparent)}.bg-info\\/20{background-color:color-mix(in srgb,var(--oh-info) 20%,transparent)}.bg-ok{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-ok) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ok\\/10{background-color:color-mix(in srgb,var(--oh-ok) 10%,transparent)}.bg-ok\\/15{background-color:color-mix(in srgb,var(--oh-ok) 15%,transparent)}.bg-primary{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-secondary{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-subtle) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-transparent{background-color:transparent}.bg-warn{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-warn) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-warn\\/10{background-color:color-mix(in srgb,var(--oh-warn) 10%,transparent)}.bg-warn\\/15{background-color:color-mix(in srgb,var(--oh-warn) 15%,transparent)}.bg-warn\\/20{background-color:color-mix(in srgb,var(--oh-warn) 20%,transparent)}.bg-white{--tw-bg-opacity: 1;background-color:rgb(255 255 255 / var(--tw-bg-opacity, 1))}.bg-gradient-to-br{background-image:linear-gradient(to bottom right,var(--tw-gradient-stops))}.from-warn\\/10{--tw-gradient-from: color-mix(in srgb, var(--oh-warn) 10% , transparent) var(--tw-gradient-from-position);--tw-gradient-to: rgb(255 255 255 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.via-ha-card{--tw-gradient-to: color-mix(in srgb, var(--ha-card) 0% , transparent) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), color-mix(in srgb, var(--ha-card) 100% , transparent) var(--tw-gradient-via-position), var(--tw-gradient-to)}.to-ha-card{--tw-gradient-to: color-mix(in srgb, var(--ha-card) 100% , transparent) var(--tw-gradient-to-position)}.stroke-\\[3\\]{stroke-width:3}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1{padding:.25rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-2\\.5{padding:.625rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-6{padding:1.5rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-6{padding-left:1.5rem;padding-right:1.5rem}.px-8{padding-left:2rem;padding-right:2rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-12{padding-top:3rem;padding-bottom:3rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-2\\.5{padding-top:.625rem;padding-bottom:.625rem}.py-20{padding-top:5rem;padding-bottom:5rem}.py-24{padding-top:6rem;padding-bottom:6rem}.py-3{padding-top:.75rem;padding-bottom:.75rem}.py-4{padding-top:1rem;padding-bottom:1rem}.py-6{padding-top:1.5rem;padding-bottom:1.5rem}.py-8{padding-top:2rem;padding-bottom:2rem}.pb-2{padding-bottom:.5rem}.pb-24{padding-bottom:6rem}.pb-3{padding-bottom:.75rem}.pl-1{padding-left:.25rem}.pl-10{padding-left:2.5rem}.pl-3{padding-left:.75rem}.pl-7{padding-left:1.75rem}.pr-1{padding-right:.25rem}.pr-2{padding-right:.5rem}.pr-3{padding-right:.75rem}.pr-6{padding-right:1.5rem}.pr-8{padding-right:2rem}.pt-0{padding-top:0}.pt-0\\.5{padding-top:.125rem}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-4{padding-top:1rem}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.font-sans{font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}.text-\\[11\\.5px\\]{font-size:11.5px}.text-base{font-size:16px;line-height:24px}.text-lg{font-size:20px;line-height:28px}.text-sm{font-size:14px;line-height:20px}.text-xs{font-size:12px;line-height:16px}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.capitalize{text-transform:capitalize}.italic{font-style:italic}.leading-none{line-height:1}.leading-relaxed{line-height:1.625}.leading-tight{line-height:1.25}.tracking-tight{letter-spacing:-.025em}.tracking-wider{letter-spacing:.05em}.tracking-widest{letter-spacing:.1em}.text-card-foreground{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-destructive-foreground{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.text-fault{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-fault) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-fault\\/60{color:color-mix(in srgb,var(--oh-fault) 60%,transparent)}.text-fault\\/80{color:color-mix(in srgb,var(--oh-fault) 80%,transparent)}.text-fault\\/90{color:color-mix(in srgb,var(--oh-fault) 90%,transparent)}.text-foreground{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-ha-muted{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-ha-muted\\/50{color:color-mix(in srgb,var(--ha-text-secondary) 50%,transparent)}.text-ha-muted\\/60{color:color-mix(in srgb,var(--ha-text-secondary) 60%,transparent)}.text-ha-muted\\/70{color:color-mix(in srgb,var(--ha-text-secondary) 70%,transparent)}.text-ha-muted\\/80{color:color-mix(in srgb,var(--ha-text-secondary) 80%,transparent)}.text-ha-primary{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-ha-text{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-info{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-info) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-muted-foreground{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-ok{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-ok) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-primary{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-primary-foreground{color:var(--text-primary-color, #ffffff)}.text-secondary-foreground{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-200{--tw-text-opacity: 1;color:rgb(226 232 240 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-transparent{color:transparent}.text-warn{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-warn) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline{text-decoration-line:underline}.underline-offset-2{text-underline-offset:2px}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.accent-\\[var\\(--ha-primary\\)\\]{accent-color:var(--ha-primary)}.opacity-0{opacity:0}.opacity-100{opacity:1}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-75{opacity:.75}.opacity-80{opacity:.8}.opacity-90{opacity:.9}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-inner{--tw-shadow: inset 0 2px 4px 0 rgb(0 0 0 / .05);--tw-shadow-colored: inset 0 2px 4px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-lg{--tw-shadow: 0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1);--tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-xl{--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[var\\(--ha-shadow\\)\\]{--tw-shadow-color: var(--ha-shadow);--tw-shadow: var(--tw-shadow-colored)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.ring-0{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(0px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.backdrop-blur-md{--tw-backdrop-blur: blur(12px);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.transition{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-100{transition-duration:.1s}.duration-150{transition-duration:.15s}.duration-200{transition-duration:.2s}.duration-300{transition-duration:.3s}.ease-in-out{transition-timing-function:cubic-bezier(.4,0,.2,1)}.ease-out{transition-timing-function:cubic-bezier(0,0,.2,1)}@keyframes enter{0%{opacity:var(--tw-enter-opacity, 1);transform:translate3d(var(--tw-enter-translate-x, 0),var(--tw-enter-translate-y, 0),0) scale3d(var(--tw-enter-scale, 1),var(--tw-enter-scale, 1),var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity, 1);transform:translate3d(var(--tw-exit-translate-x, 0),var(--tw-exit-translate-y, 0),0) scale3d(var(--tw-exit-scale, 1),var(--tw-exit-scale, 1),var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))}}.animate-in{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.fade-in{--tw-enter-opacity: 0}.fade-in-50{--tw-enter-opacity: .5}.zoom-in-50{--tw-enter-scale: .5}.zoom-in-95{--tw-enter-scale: .95}.duration-100{animation-duration:.1s}.duration-150{animation-duration:.15s}.duration-200{animation-duration:.2s}.duration-300{animation-duration:.3s}.ease-in-out{animation-timing-function:cubic-bezier(.4,0,.2,1)}.ease-out{animation-timing-function:cubic-bezier(0,0,.2,1)}.running{animation-play-state:running}.paused{animation-play-state:paused}:host{display:block;box-sizing:border-box}:host(openhvac-panel){display:flex;flex-direction:column;width:100%;height:100%;height:100dvh;overflow:hidden;box-sizing:border-box}:host(openhvac-card){display:block;width:100%;box-sizing:border-box}:host,:root,.ha-react-app-root,.ha-react-portal-root,.openhvac-scope,#ha-portal-root{--radius: var(--ha-card-border-radius, 12px);--ha-bg: var(--primary-background-color, #fafafa);--ha-card: var(--card-background-color, var(--ha-card-background, #ffffff));--ha-card-subtle: var(--secondary-background-color, #e5e5e5);--ha-card-border: var(--ha-card-border-color, var(--divider-color, rgba(0, 0, 0, .12)));--ha-divider: var(--divider-color, rgba(0, 0, 0, .12));--ha-primary: var(--primary-color, #03a9f4);--ha-text-primary: var(--primary-text-color, #212121);--ha-text-secondary: var(--secondary-text-color, #727272);--ha-header-bg: var(--app-header-background-color, var(--ha-primary));--ha-header-text: var(--app-header-text-color, var(--text-primary-color, #ffffff));--ha-shadow: var(--ha-card-box-shadow, none);--oh-ok: var(--success-color, #43a047);--oh-warn: var(--warning-color, #ffa600);--oh-fault: var(--error-color, #db4437);--oh-info: var(--info-color, #039be5);--ha-success: var(--oh-ok);--ha-warning: var(--oh-warn);--ha-error: var(--oh-fault);font-size:14px;line-height:1.5;font-family:var(--ha-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif);color:var(--ha-text-primary);background-color:var(--ha-bg);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.ha-react-app-root{width:100%;min-height:100%;box-sizing:border-box}:host(openhvac-panel) .ha-react-app-root{height:100%;display:flex;flex-direction:column;overflow:hidden}*,*:before,*:after{box-sizing:border-box}:host,.ha-react-app-root,main{scrollbar-width:thin;scrollbar-color:var(--ha-divider) transparent}.font-terminal{font-family:ui-monospace,SFMono-Regular,SF Mono,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:"liga" 0,"calt" 0;letter-spacing:-.01em}::-webkit-scrollbar{width:8px;height:8px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:var(--ha-divider);border-radius:4px}::-webkit-scrollbar-thumb:hover{background:var(--ha-text-secondary)}.prose-ha{color:var(--ha-text-primary);line-height:1.6}.prose-ha h1{font-size:.95rem;font-weight:700;color:var(--ha-text-primary);margin-bottom:.5rem}.prose-ha h2{font-size:.85rem;font-weight:700;color:var(--ha-primary);margin-top:.75rem;margin-bottom:.35rem}.prose-ha h3{font-size:.8rem;font-weight:600;color:var(--ha-text-primary);margin-top:.5rem;margin-bottom:.25rem}.prose-ha p{margin-bottom:.5rem;color:var(--ha-text-secondary);font-size:.75rem}.prose-ha ul{list-style-type:disc;padding-left:1.25rem;margin-bottom:.5rem;display:flex;flex-direction:column;gap:.25rem}.prose-ha li{font-size:.75rem;color:var(--ha-text-secondary)}.prose-ha code{padding:.15rem .35rem;border-radius:.25rem;background:var(--ha-card-subtle);color:var(--oh-warn);font-family:monospace;font-size:.75rem}.prose-ha pre{padding:.75rem;border-radius:.5rem;background:var(--ha-card-subtle);border:1px solid var(--ha-card-border);overflow-x:auto;margin:.5rem 0;font-family:monospace;font-size:.75rem}.prose-ha a{color:var(--ha-primary);text-decoration:underline}.prose-ha strong{color:var(--ha-text-primary);font-weight:600}[data-device-offline=true] button:not(.allow-offline),[data-device-offline=true] [role=button]:not(.allow-offline),[data-device-offline=true] input,[data-device-offline=true] select{pointer-events:none;opacity:.5}@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.01ms!important;transition-duration:.01ms!important}}.placeholder\\:text-ha-muted::-moz-placeholder{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.placeholder\\:text-ha-muted::placeholder{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.placeholder\\:text-ha-muted\\/60::-moz-placeholder{color:color-mix(in srgb,var(--ha-text-secondary) 60%,transparent)}.placeholder\\:text-ha-muted\\/60::placeholder{color:color-mix(in srgb,var(--ha-text-secondary) 60%,transparent)}.hover\\:border-ha-border:hover{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.hover\\:border-ha-border\\/80:hover{border-color:color-mix(in srgb,var(--ha-card-border) 80%,transparent)}.hover\\:border-ha-border\\/90:hover{border-color:color-mix(in srgb,var(--ha-card-border) 90%,transparent)}.hover\\:border-ha-divider:hover{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-divider) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.hover\\:border-ha-primary:hover{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.hover\\:border-ha-primary\\/50:hover{border-color:color-mix(in srgb,var(--ha-primary) 50%,transparent)}.hover\\:bg-\\[color-mix\\(in_srgb\\,currentColor_12\\%\\,transparent\\)\\]:hover{background-color:color-mix(in srgb,currentColor 12%,transparent)}.hover\\:bg-destructive\\/80:hover{background-color:color-mix(in srgb,var(--oh-fault) 80%,transparent)}.hover\\:bg-destructive\\/90:hover{background-color:color-mix(in srgb,var(--oh-fault) 90%,transparent)}.hover\\:bg-fault\\/30:hover{background-color:color-mix(in srgb,var(--oh-fault) 30%,transparent)}.hover\\:bg-fault\\/90:hover{background-color:color-mix(in srgb,var(--oh-fault) 90%,transparent)}.hover\\:bg-ha-border:hover{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.hover\\:bg-ha-border\\/40:hover{background-color:color-mix(in srgb,var(--ha-card-border) 40%,transparent)}.hover\\:bg-ha-border\\/60:hover{background-color:color-mix(in srgb,var(--ha-card-border) 60%,transparent)}.hover\\:bg-ha-card-subtle:hover{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-subtle) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.hover\\:bg-ha-card-subtle\\/40:hover{background-color:color-mix(in srgb,var(--ha-card-subtle) 40%,transparent)}.hover\\:bg-ha-card-subtle\\/50:hover{background-color:color-mix(in srgb,var(--ha-card-subtle) 50%,transparent)}.hover\\:bg-ha-primary\\/90:hover{background-color:color-mix(in srgb,var(--ha-primary) 90%,transparent)}.hover\\:bg-info\\/90:hover{background-color:color-mix(in srgb,var(--oh-info) 90%,transparent)}.hover\\:bg-ok:hover{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-ok) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.hover\\:bg-primary\\/80:hover{background-color:color-mix(in srgb,var(--ha-primary) 80%,transparent)}.hover\\:bg-primary\\/90:hover{background-color:color-mix(in srgb,var(--ha-primary) 90%,transparent)}.hover\\:bg-secondary\\/80:hover{background-color:color-mix(in srgb,var(--ha-card-subtle) 80%,transparent)}.hover\\:bg-warn\\/30:hover{background-color:color-mix(in srgb,var(--oh-warn) 30%,transparent)}.hover\\:bg-warn\\/90:hover{background-color:color-mix(in srgb,var(--oh-warn) 90%,transparent)}.hover\\:text-fault:hover{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-fault) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.hover\\:text-ha-text:hover{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.hover\\:text-info:hover{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-info) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:opacity-90:hover{opacity:.9}.focus\\:border-ha-primary:focus{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-1:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-ha-primary:focus{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus\\:ring-ha-primary\\/30:focus{--tw-ring-color: color-mix(in srgb, var(--ha-primary) 30% , transparent)}.focus\\:ring-info:focus{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--oh-info) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus\\:ring-ring:focus{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-1:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-2:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ha-primary:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus-visible\\:ring-offset-1:focus-visible{--tw-ring-offset-width: 1px}.focus-visible\\:ring-offset-ha-card:focus-visible{--tw-ring-offset-color: color-mix(in srgb, var(--ha-card) 100% , transparent)}.active\\:bg-fault\\/40:active{background-color:color-mix(in srgb,var(--oh-fault) 40%,transparent)}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-default:disabled{cursor:default}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-40:disabled{opacity:.4}.disabled\\:opacity-50:disabled{opacity:.5}.disabled\\:opacity-60:disabled{opacity:.6}.disabled\\:hover\\:border-ha-border:hover:disabled{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.disabled\\:hover\\:bg-transparent:hover:disabled{background-color:transparent}.group:hover .group-hover\\:text-ha-primary{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.group:hover .group-hover\\:opacity-100{opacity:1}@media(min-width:640px){.sm\\:right-4{right:1rem}.sm\\:top-4{top:1rem}.sm\\:col-span-3{grid-column:span 3 / span 3}.sm\\:mt-0{margin-top:0}.sm\\:line-clamp-none{overflow:visible;display:block;-webkit-box-orient:horizontal;-webkit-line-clamp:none}.sm\\:inline{display:inline}.sm\\:h-10{height:2.5rem}.sm\\:h-8{height:2rem}.sm\\:h-\\[94vh\\]{height:94vh}.sm\\:max-h-\\[56vh\\]{max-height:56vh}.sm\\:max-h-\\[calc\\(100dvh-3rem\\)\\]{max-height:calc(100dvh - 3rem)}.sm\\:max-h-\\[calc\\(100vh-3rem\\)\\]{max-height:calc(100vh - 3rem)}.sm\\:min-h-\\[360px\\]{min-height:360px}.sm\\:w-10{width:2.5rem}.sm\\:min-w-\\[200px\\]{min-width:200px}.sm\\:max-w-\\[96vw\\]{max-width:96vw}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:gap-1\\.5{gap:.375rem}.sm\\:gap-2{gap:.5rem}.sm\\:gap-3{gap:.75rem}.sm\\:gap-4{gap:1rem}.sm\\:space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:self-center{align-self:center}.sm\\:rounded-xl{border-radius:.75rem}.sm\\:p-3{padding:.75rem}.sm\\:p-4{padding:1rem}.sm\\:p-5{padding:1.25rem}.sm\\:p-6{padding:1.5rem}.sm\\:p-8{padding:2rem}.sm\\:px-2\\.5{padding-left:.625rem;padding-right:.625rem}.sm\\:px-4{padding-left:1rem;padding-right:1rem}.sm\\:py-16{padding-top:4rem;padding-bottom:4rem}.sm\\:py-3\\.5{padding-top:.875rem;padding-bottom:.875rem}.sm\\:pb-4{padding-bottom:1rem}.sm\\:pr-4{padding-right:1rem}.sm\\:pt-3{padding-top:.75rem}.sm\\:text-left{text-align:left}.sm\\:text-\\[12px\\]{font-size:12px}.sm\\:text-base{font-size:16px;line-height:24px}.sm\\:text-sm{font-size:14px;line-height:20px}.sm\\:text-xs{font-size:12px;line-height:16px}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.md\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.md\\:grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}.md\\:p-6{padding:1.5rem}}@media(min-width:1024px){.lg\\:inline{display:inline}.lg\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.lg\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}}', hs = bn({
  component: us,
  styles: ms,
  onHassChange: (e) => k.getState().setHass(e)
});
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", hs);
} catch {
}
export {
  hn as HassErrorBoundary,
  hs as OpenHVACPanel,
  Ur as PortalContext,
  mn as PortalProvider,
  fn as adoptStylesheet,
  pn as createAdoptedStylesheet,
  bn as createHassElement,
  un as usePortalContainer
};
