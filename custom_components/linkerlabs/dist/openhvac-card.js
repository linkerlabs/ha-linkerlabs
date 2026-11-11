var w, Vt, Y, Ee, ve, Tt, be, Bt, Ye, Oe, jt, $e = Symbol.for("pv"), we = {}, ye = [], Tr = /^m(i|n|o|s|text|space)$/, Le = Array.isArray, Ae = ye.slice, Q = Object.assign;
function te(e) {
  e && e.parentNode && e.remove();
}
function Z(e, t, r) {
  var o, n, s, i = {}, l = arguments.length;
  for (s in t) s == "key" ? o = t[s] : s == "ref" && typeof e != "function" ? n = t[s] : i[s] = t[s];
  return l > 2 && (i.children = l > 3 ? Ae.call(arguments, 2) : r), re(e, i, o, n, null);
}
function Br(e, t, r) {
  var o, n, s, i = Q({}, e.props), l = arguments.length;
  for (s in t) s == "key" ? o = t[s] : s == "ref" && typeof e.type != "function" ? n = t[s] : i[s] = t[s];
  return l > 2 && (i.children = l > 3 ? Ae.call(arguments, 2) : r), re(e.type, i, o !== void 0 ? o : e.key, n !== void 0 ? n : e.ref, null);
}
function re(e, t, r, o, n) {
  var s = { type: e, props: t, key: r, ref: o, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: $e, __v: n || ++Vt, __i: -1, __u: 0 };
  return !n && w.vnode && w.vnode(s), s;
}
function jr() {
  return { current: null };
}
function M(e) {
  return e.children;
}
function W(e, t) {
  this.props = e, this.context = t, this.__g = 0;
}
function X(e, t) {
  if (t == null) return e.__ && X(e.__, e.__i + 1);
  for (var r; t < e.__k.length; t++) if ((r = e.__k[t]) && r.__e) return r.__e;
  return typeof e.type != "function" || e.props.__P ? null : X(e);
}
function Er(e) {
  var t, r = e.__v, o = r.__e, n = [], s = [], i = e.__P;
  i && ((t = Q({ constructor: $e }, r)).__v = r.__v + 1, w.vnode && w.vnode(t), Qe(i, t, r, e.__n, i.namespaceURI, 32 & r.__u ? [o] : null, n, o || X(r), 32 & r.__u, s), t.__v = r.__v, t.__.__k[t.__i] = t, It(n, t, s), r.__ = r.__e = null, t.__e != o && Et(t));
}
function Et(e) {
  if ((e = e.__) && e.__c && !e.props.__P) return e.__e = null, e.__k.some(function(t) {
    return t && (e.__e = t.__e);
  }), Et(e);
}
function De(e) {
  (8 & e.__g || (e.__g |= 8, Y.push(e), ve++)) && Ee == w.debounceRendering || ((Ee = w.debounceRendering) || queueMicrotask)(Ot);
}
function Ot() {
  try {
    for (var e, t = 1; Y.length; ) Y.length > t && Y.sort(Tt), e = Y.shift(), t = Y.length, 8 & e.__g && Er(e);
  } finally {
    (ve = Y.length) && (Ee || queueMicrotask)(Ot);
  }
}
function Dt(e, t, r, o, n, s, i, l, d, m, u) {
  var p, f, c, h, b, _, x = o.__k || ye, v = t.length;
  for (d = Or(r, t, x, d, v), p = 0; p < v; p++) (c = r.__k[p]) != null && (f = ~c.__i && x[c.__i] || we, c.__i = p, _ = Qe(e, c, f, n, s, i, l, d, m, u), h = c.__e, (f.ref != c.ref || 8 & f.__u) && (f.ref && Xe(f.ref, null, c, f), c.ref && u.push(c.ref, c.__c || h, c)), b = b || h, 4 & c.__u ? (d = Ut(c, d, e, !f.__v), f.__e && (f.__e = null)) : typeof c.type == "function" && _ !== void 0 ? d = _ : h && (d = h.nextSibling), c.__u &= -21);
  return r.__e = b, d;
}
function Or(e, t, r, o, n) {
  var s, i, l, d, m, u, p, f, c, h = r.length, b = h, _ = 0, x = 0, v = e.__k = Array(n);
  for (s = 0; s < n; s++) (i = t[s]) != null && typeof i != "boolean" && typeof i != "function" ? (typeof i != "object" || i.constructor === String ? i = v[s] = re(null, i) : Le(i) ? i = v[s] = re(M, { children: i }) : i.constructor === $e && i.__b ? i = v[s] = re(i.type, i.props, i.key, i.ref, i.__v) : v[s] = i, d = s + _, i.__ = e, i.__b = e.__b + 1, l = null, ~(m = i.__i = Dr(i, r, d, b)) && (b--, (l = r[m]) && (l.__u |= 2)), l && l.__v ? (i.__u |= 16, m == d - 1 ? _-- : m == d + 1 ? _++ : m != d && (m > d ? _-- : _++, x = 1)) : (~m || (n > h ? _-- : n < h && _++), typeof i.type != "function" && (i.__u |= 4))) : v[s] = null;
  if (x) {
    for (u = [], p = [], s = 0; s < n; s++) if ((i = v[s]) && 16 & i.__u) {
      for (_ = 0, f = u.length; _ < f; ) u[c = _ + f >> 1] < i.__i ? _ = c + 1 : f = c;
      u[_] = i.__i, p[s] = _ + 1;
    }
    for (_ = u.length; s--; ) p[s] && (p[s] == _ ? _-- : v[s].__u |= 4);
  }
  if (b) for (s = 0; s < h; s++) !(l = r[s]) || 2 & l.__u || (l.__e == o && (o = X(l)), Je(l, l));
  return o;
}
function Ut(e, t, r, o) {
  var n, s, i, l;
  if (typeof e.type == "function") {
    if (e.props.__P) return t;
    if (n = e.__k) for (s = 0; s < n.length; s++) n[s] && (n[s].__ = e, t = Ut(n[s], t, r, !1));
    return t;
  }
  for (t && !t.parentNode && (t = X(e)) && !t.parentNode && (t = null), i = e.__e, l = t; l && l.nodeType == 8; ) l = l.nextSibling;
  for (i != l && (!o && r.moveBefore && i.parentNode ? r.moveBefore(i, t) : r.insertBefore(i, t || null)), t = i; (t = t && t.nextSibling) && t.nodeType == 8 && !t.data.startsWith("$s"); ) ;
  return t;
}
function ae(e, t) {
  return t = t || [], e != null && typeof e != "boolean" && (Le(e) ? e.some(function(r) {
    ae(r, t);
  }) : t.push(e)), t;
}
function Dr(e, t, r, o) {
  var n, s = e.key, i = e.type, l = t[r], d = l && !(2 & l.__u);
  if (l === null && s == null || d && s == l.key && i == l.type) return r;
  if (o > (d ? 1 : 0)) {
    for (n = r - 1; n >= 0; n--) if ((l = t[n]) && !(2 & l.__u) && s == l.key && i == l.type) return n;
    for (n = r + 1; n < t.length; n++) if ((l = t[n]) && !(2 & l.__u) && s == l.key && i == l.type) return n;
  }
  return -1;
}
function ut(e, t, r) {
  r == null && (r = ""), t[0] == "-" ? e.setProperty(t, r) : e[t] = r;
}
function fe(e, t, r, o, n) {
  var s, i;
  if (t == "style") if (typeof r == "string") e.style.cssText = r;
  else {
    if (typeof o == "string" && (e.style.cssText = o = ""), o) for (t in o) r && t in r || ut(e.style, t);
    if (r) for (t in r) o && r[t] == o[t] || ut(e.style, t, r[t]);
  }
  else if (t[0] == "o" && t[1] == "n") typeof r != "function" && (r = null), typeof o != "function" && (o = null), (e.__e || (e.__e = {}))[t] = r, r && o || (i = Oe[t] || (Oe[t] = Ur(t)), (e.__a || (e.__a = {}))[t] = Ye, s = t != (t = t.replace(Bt, "$1")), (t = t.slice(2))[0] < "a" && (t = t.toLowerCase()), r ? e.addEventListener(t, i, s) : e.removeEventListener(t, i, s));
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
function Ur(e) {
  return function(t) {
    var r = this.__e;
    if (r) {
      if (r = r[e], t[be] == null) t[be] = Ye++;
      else if (t[be] < this.__a[e]) return;
      return r(w.event ? w.event(t) : t);
    }
  };
}
function Qe(e, t, r, o, n, s, i, l, d, m) {
  var u, p, f, c, h, b, _, x, v, $, k, U, E, H, F, V, g, C, y = t.type;
  if (t.constructor !== $e) return null;
  128 & r.__u && (d = 32 & r.__u, u = r.__c.__z) && (t.__u |= d, p = s = [], u.nodeType == 8 ? l = _e(u, s) : s.push(u), l = s[0] || l), (u = w.__b) && u(t);
  e: if (typeof y == "function") {
    f = i.length;
    try {
      if (x = t.props, v = (u = y.prototype) && u.render, $ = (u = y.contextType) && o[u.__c], k = u ? $ ? $.props.value : u.__ : o, (c = r.__c) ? (t.__c = c, 2 & c.__g && (c.__g |= 1)) : (v ? t.__c = c = new y(x, k) : (t.__c = c = new W(x, k), c.constructor = y, c.render = Ir), $ && $.sub(c), c.state || (c.state = {}), c.__n = o, c.__g |= 8, c.__h = [], c.__k = []), v && (c.__s || (c.__s = c.state), y.getDerivedStateFromProps && (c.__s == c.state && (c.__s = Q({}, c.__s)), Q(c.__s, y.getDerivedStateFromProps(x, c.__s)))), h = c.props, b = c.state, c.__v = t, r.__c) {
        if (x !== h && v && !y.getDerivedStateFromProps && c.componentWillReceiveProps && c.componentWillReceiveProps(x, k), t.__v == r.__v && !(8 & c.__g) || !(4 & c.__g) && c.shouldComponentUpdate && c.shouldComponentUpdate(x, c.__s, k) === !1) {
          t.__v != r.__v && (c.props = x, c.state = c.__s, c.__g &= -9), t.__e = r.__e, t.__k = r.__k, t.__k.some(function(A) {
            A && (A.__ = t);
          }), ye.push.apply(c.__h, c.__k), c.__k = [], c.__h.length && i.push(c), l = X(r);
          break e;
        }
        c.componentWillUpdate && c.componentWillUpdate(x, c.__s, k), v && c.componentDidUpdate && c.__h.push(function() {
          c.componentDidUpdate(h, b, _);
        });
      } else v && !y.getDerivedStateFromProps && c.componentWillMount && c.componentWillMount(), v && c.componentDidMount && c.__h.push(c.componentDidMount);
      c.context = k, c.props = x, c.__P = e, c.__g &= -5, U = w.__r, E = v ? 25 : 0;
      do
        c.__g &= -9, U && U(t), u = c.render(c.props, c.state = c.__s, c.context);
      while (8 & c.__g && ++E < 25);
      v && (ye.push.apply(c.__h, c.__k), c.__k = []), c.state = c.__s, c.getChildContext && (o = Q({}, o, c.getChildContext())), v && r.__c && c.getSnapshotBeforeUpdate && (_ = c.getSnapshotBeforeUpdate(h, b)), H = u && u.type === M && u.key == null ? u.props.children : u, x.__P && (u = l, n = (e = x.__P).namespaceURI, d = s = null, r.props && r.props.__P != e && (r.__k.some(function(A) {
        A && Je(A, A);
      }), r.__k = null), l = r.__k ? X(r, 0) : null), l = Dt(e, Le(H) ? H : [H], t, r, o, n, s, i, l, d, m), x.__P && (t.__e = null, l = u), t.__u &= -161, p && p.some(te), c.__h.length && i.push(c), 1 & c.__g && (c.__g &= -4);
    } catch (A) {
      if (i.length = f, t.__v = null, d || s) if (A && A.then) {
        if (t.__u |= 128 | d, s) {
          for (~(g = s.indexOf(l || void 0)) || (g = s.length); (C = s[g - 1]) && C.nodeType == 8; ) g--;
          for (; g < s.length; g++) if (C = s[g]) if (s[g] = null, F) {
            if (C == V) break;
          } else {
            if (C.nodeType != 8) break;
            C.data.startsWith("$s") && (V = _e(F = C));
          }
        }
        if (!F) {
          for (; l && l.nodeType == 8 && l.nextSibling; ) l = l.nextSibling;
          F = l;
        }
        (u = _e(F = t.__c.__z || (t.__c.__z = F))) ? (t.__e = F, l = u) : t.__e = l, l = l && l.nextSibling;
      } else s && s.some(te);
      else t.__e = r.__e;
      t.__k || (t.__k = r.__k || []), A && A.then || qt(t), w.__e(A, t, r);
    }
  } else l = t.__e = qr(r.__e, t, r, o, n, s, i, d, m, e);
  return (u = w.diffed) && u(t), l;
}
function _e(e, t) {
  if (e && e.nodeType == 8 && e.data.startsWith("$s")) for (var r = 1; e = e.nextSibling; ) {
    if (e.nodeType == 8) {
      if (e.data.startsWith("$s")) r++;
      else if (e.data.startsWith("/$s") && !--r) return e;
    }
    t && t.push(e);
  }
}
function qt(e) {
  e && (e.__c && (e.__c.__g |= 4), e.__k && e.__k.some(qt));
}
function It(e, t, r) {
  for (var o = 0; o < r.length; ) Xe(r[o++], r[o++], r[o++]);
  w.__c && w.__c(t, e), e.some(function(n) {
    try {
      e = n.__h, n.__h = [], e.some(function(s) {
        s.call(n);
      });
    } catch (s) {
      w.__e(s, n.__v);
    }
  });
}
function qr(e, t, r, o, n, s, i, l, d, m) {
  var u, p, f, c, h, b, _, x, v = r.props || we, $ = t.props, k = t.type;
  if (k == "svg" ? n = "http://www.w3.org/2000/svg" : k == "math" ? n = "http://www.w3.org/1998/Math/MathML" : n || (n = "http://www.w3.org/1999/xhtml"), s) {
    for (u = 0; u < s.length; u++) if ((h = s[u]) && (k ? h.localName == k : h.nodeType == 3)) {
      e = h, s[u] = null;
      break;
    }
  }
  if (!e) {
    if (x = m.ownerDocument || document, !k) return x.createTextNode($);
    e = x.createElementNS(n, k, $.is ? $ : m), l && (w.__m && w.__m(t, s), l = !1), s = null;
  }
  if (k) {
    if (m = k == "template" && e.content || e, s = k == "textarea" && $.defaultValue != null ? null : s && Ae.call(m.childNodes), !l && s) for (v = {}, u = 0; u < e.attributes.length; u++) v[(h = e.attributes[u]).name] = h.value;
    for (u in v) h = v[u], u == "dangerouslySetInnerHTML" ? f = h : u == "children" || u in $ || u == "value" && "defaultValue" in $ || u == "checked" && "defaultChecked" in $ || fe(e, u, null, h, n);
    for (u in $) h = $[u], u == "children" ? c = h : u == "dangerouslySetInnerHTML" ? p = h : u == "value" ? b = h : u == "checked" ? _ = h : l && typeof h != "function" || v[u] === h || fe(e, u, h, v[u], n);
    p ? (l || f && (p.__html == f.__html || p.__html == e.innerHTML) || (e.innerHTML = p.__html), t.__k = []) : (f && (e.textContent = ""), (k == "foreignObject" || n == "http://www.w3.org/1998/Math/MathML" && Tr.test(k)) && (n = "http://www.w3.org/1999/xhtml"), Dt(m, Le(c) ? c : [c], t, r, o, n, s, i, s ? s[0] : r.__k && X(r, 0), l, d), s && s.some(te)), l && k != "textarea" || (u = "value", k == "progress" && b == null ? e.removeAttribute(u) : b == null || b === e[u] && (k != "progress" || b) || fe(e, u, b, v[u], n), u = "checked", _ != null && _ != e[u] && fe(e, u, _, v[u], n));
  } else v === $ || l && e.data == $ || (e.data = $);
  return e;
}
function Xe(e, t, r, o) {
  try {
    typeof e == "function" ? t ? t.__x = e(t) || 1 : o && (o = o.__c || o.__e) && (t = o.__x) && (o.__x = null, typeof t == "function" ? t() : e(null)) : e.current = t;
  } catch (n) {
    w.__e(n, r);
  }
}
function Je(e, t, r) {
  var o, n, s, i;
  if (w.unmount && w.unmount(e), !(o = e.ref) || o.current && o.current != e.__e || Xe(o, null, t, e), o = e.__c) {
    if (o.componentWillUnmount) try {
      o.componentWillUnmount();
    } catch (l) {
      w.__e(l, t);
    }
    o.__P = o.__n = null;
  }
  if (o = e.__k) for (i = 0; i < o.length; i++) o[i] && Je(o[i], t, typeof e.type != "function" || r && !e.props.__P);
  !r && (o = e.__c) && (o = o.__z) && (n = _e(o, s = [])) && (o == e.__e && s.some(te), te(n), te(o)), r || te(e.__e), e.__e = e.__c = e.__ = null;
}
function Ir(e, t, r) {
  return this.constructor(e, r);
}
function et(e, t) {
  var r, o, n, s;
  w.__ && w.__(e, t), t.nodeType == 9 && (t = t.documentElement), o = (r = e && 32 & e.__u) ? null : t.__k, t.__k = re(M, { children: [e] }), n = [], s = [], Qe(t, t.__k, o || we, we, t.namespaceURI, o ? null : t.firstChild ? Ae.call(t.childNodes) : null, n, o ? o.__e : t.firstChild, r, s), It(n, t.__k, s), t.__k.props.children = null;
}
function Wr(e, t) {
  e && typeof e == "object" && (e.__u |= 32), et(e, t);
}
function Me(e) {
  function t(r) {
    var o, n;
    return this.getChildContext || (o = /* @__PURE__ */ new Set(), (n = {})[t.__c] = this, this.getChildContext = function() {
      return n;
    }, this.shouldComponentUpdate = function(s) {
      this.props.value != s.value && o.forEach(function(i) {
        i.__g |= 4, De(i);
      });
    }, this.sub = function(s) {
      o.add(s);
      var i = s.componentWillUnmount;
      s.componentWillUnmount = function() {
        o.delete(s), i && i.call(s);
      };
    }), r.children;
  }
  return t.__c = "__cC" + jt++, t.__ = e, t.Provider = (t.Consumer = function(r, o) {
    return r.children(o);
  }).contextType = t, t;
}
function Gr(e) {
  return e.children;
}
function Zr(e, t) {
  return re(Gr, { __P: t, children: e });
}
w = { __e: function(e, t, r, o) {
  for (var n, s, i; t = t.__; ) if ((n = t.__c) && !(1 & n.__g)) {
    n.__g |= 4;
    try {
      if ((i = (s = n.constructor) && s.getDerivedStateFromError) && n.setState(s.getDerivedStateFromError(e)), n.componentDidCatch && (n.componentDidCatch(e, o || {}), i = 1), i && 8 & n.__g) return void (n.__g |= 2);
    } catch (l) {
      e = l;
    }
  }
  throw ve = 0, e;
} }, Vt = 0, W.prototype.setState = function(e, t) {
  var r = this.__s;
  r && r != this.state || (r = this.__s = Q({}, this.state)), typeof e == "function" && (e = e(Q({}, r), this.props)), e && (Q(r, e), this.__v && (t && this.__k.push(t), De(this)));
}, W.prototype.forceUpdate = function(e) {
  this.__v && (this.__g |= 4, e && this.__h.push(e), De(this));
}, W.prototype.render = M, Y = [], ve = 0, Tt = function(e, t) {
  return e.__v.__b - t.__v.__b;
}, be = Symbol(), Bt = /(PointerCapture)$|Capture$/i, Ye = 0, Oe = {}, jt = 0;
var Kr = Symbol.for("pv"), Yr = 0;
function a(e, t, r, o, n, s) {
  t || (t = {});
  var i, l, d = t;
  if ("ref" in d && typeof e != "function") for (l in d = {}, t) l == "ref" ? i = t[l] : d[l] = t[l];
  var m = { type: e, props: d, key: r, ref: i, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: Kr, __v: --Yr, __i: -1, __u: 0 };
  return w.vnode && w.vnode(m), m;
}
var J, P, Be, pt, Ue = Object.is, ie = 0, Wt = [], qe = [], z = w, ht = z.__b, ft = z.__r, gt = z.diffed, bt = z.__c, _t = z.unmount, xt = z.__;
function le(e, t) {
  z.__h && z.__h(P, e, ie || t), ie = 0;
  var r = P.__H || (P.__H = { __: [], __h: [] });
  return e >= r.__.length && r.__.push({}), r.__[e];
}
function j(e) {
  return ie = 1, tt(Yt, e);
}
function tt(e, t, r) {
  var o = le(J++, 2);
  if (o.t = e, !o.__c && (o.__ = [r ? r(t) : Yt(void 0, t), function(s) {
    var i = (o.__N || o.__)[0], l = o.t(i, s);
    Ue(i, l) || (o.__N = [l, o.__[1]], o.__c.setState({}));
  }], o.__c = P, !P.__f)) {
    P.__f = !0;
    var n = P.shouldComponentUpdate;
    P.shouldComponentUpdate = function(s, i, l) {
      var d = this.__H;
      if (!d) return !0;
      var m = !1, u = this.props != s;
      if (d.__.some(function(f) {
        f.__N && (m = !0, Ue(f.__[0], f.__N[0]) || (u = !0));
      }), n) {
        var p = n.call(this, s, i, l);
        return m ? p || u : p;
      }
      return !m || u;
    };
  }
  return o.__;
}
function q(e, t) {
  var r = le(J++, 3);
  !z.__s && at(r.__H, t) && (r.__P = !0, r.__ = e, r.u = t, P.__H.__h.push(r));
}
function ue(e, t) {
  var r = le(J++, 4);
  !z.__s && at(r.__H, t) && (r.__P = !1, r.__ = e, r.u = t, P.__h.push(r));
}
function ce(e) {
  return ie = 5, oe(function() {
    return { current: e };
  }, []);
}
function Gt(e, t, r) {
  ie = 6, ue(function() {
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
function oe(e, t) {
  var r = le(J++, 7);
  return at(r.__H, t) && (r.__ = e(), r.__H = t), r.__;
}
function rt(e, t) {
  return ie = 8, oe(function() {
    return e;
  }, t);
}
function K(e) {
  var t = P.context[e.__c], r = le(J++, 9);
  return r.c = e, t ? (r.__ == null && (r.__ = !0, t.sub(P)), t.props.value) : e.__;
}
function Zt(e, t) {
  z.useDebugValue && z.useDebugValue(t ? t(e) : e);
}
function Kt() {
  var e = le(J++, 11);
  if (!e.__) {
    for (var t = P.__v; !t.__m && t.__; ) t = t.__;
    var r = t.__m || (t.__m = [0, 0]);
    e.__ = "P" + r[0] + "-" + r[1]++;
  }
  return e.__;
}
function Qr() {
  var e;
  do {
    for (; e = qe.shift(); ) try {
      me(e);
    } catch (r) {
      z.__e(r, { __: (e = e.__P) && e.__v });
    }
    for (; e = Wt.shift(); ) {
      var t = e.__H;
      if (e.__P && t) try {
        t.__h.some(me), t.__h.some(Ie), t.__h = [];
      } catch (r) {
        t.__h = [], z.__e(r, e.__v);
      }
    }
  } while (qe.length);
}
z.__b = function(e) {
  P = null, ht && ht(e);
}, z.__ = function(e, t) {
  e && t.__k && t.__k.__m && (e.__m = t.__k.__m), xt && xt(e, t);
}, z.__r = function(e) {
  ft && ft(e), J = 0;
  var t = (P = e.__c).__H;
  t && (Be == P ? P.__h = [] : (t.__h.some(me), t.__h.some(Ie), J = 0), t.__h = [], t.__.some(function(r) {
    r.__N && (r.__ = r.__N), r.u = r.__N = void 0;
  })), Be = P;
}, z.diffed = function(e) {
  gt && gt(e);
  var t = e.__c;
  t && t.__H && (t.__H.__h.length && wt(Wt.push(t)), t.__H.__.some(function(r) {
    r.u && (r.__H = r.u);
  })), Be = P = null;
}, z.__c = function(e, t) {
  t.some(function(r) {
    try {
      r.__h.some(me), r.__h = r.__h.filter(function(o) {
        return !o.__ || Ie(o);
      });
    } catch (o) {
      r.__h = [function() {
        throw o;
      }];
    }
  }), bt && bt(e, t);
}, z.unmount = function(e) {
  _t && _t(e);
  var t, r, o = e.__c;
  o && o.__H && (o.__H.__.some(function(n) {
    try {
      if (n.__P && n.__c) {
        if (r === void 0) {
          for (r = e.__; r && (!r.__c || !r.__c.__P); ) r = r.__;
          r = r && r.__c;
        }
        n.__P = r, wt(qe.push(n));
      } else me(n);
    } catch (s) {
      t = s;
    }
  }), o.__H = void 0, t && z.__e(t, o.__v));
};
var vt = typeof requestAnimationFrame == "function";
function Xr(e) {
  var t, r = function() {
    clearTimeout(o), vt && cancelAnimationFrame(t), setTimeout(e);
  }, o = setTimeout(r, 35);
  vt && (t = requestAnimationFrame(r));
}
function wt(e) {
  e != 1 && pt == z.requestAnimationFrame || ((pt = z.requestAnimationFrame) || Xr)(Qr);
}
function me(e) {
  var t = P, r = e.__c;
  typeof r == "function" && (e.__c = void 0, r()), P = t;
}
function Ie(e) {
  var t = P;
  e.__c = e.__(), P = t;
}
function at(e, t) {
  return !e || e.length != t.length || t.some(function(r, o) {
    return !Ue(r, e[o]);
  });
}
function Yt(e, t) {
  return typeof t == "function" ? t(e) : t;
}
var yt = function(e, t, r) {
  return e == null ? null : ae(ae(e).map(t.bind(r)));
}, Jr = { map: yt, forEach: yt, count: function(e) {
  return e ? ae(e).length : 0;
}, only: function(e) {
  var t = ae(e);
  if (t.length != 1) throw "Children.only";
  return t[0];
}, toArray: ae }, ke = Object.assign;
function We(e, t) {
  for (var r in e) if (r != "__source" && e[r] !== t[r]) return !0;
  for (var o in t) if (o != "__source" && !(o in e)) return !0;
  return !1;
}
var ea = /^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;
function ta() {
  function e(t, r) {
    this.props = t, this.context = r;
  }
  return (e.prototype = new W()).isPureReactComponent = !0, e.prototype.shouldComponentUpdate = function(t, r) {
    return We(this.props, t) || We(this.state, r);
  }, e;
}
var ra = /* @__PURE__ */ ta(), aa = Symbol.for("react.forward_ref");
function D(e) {
  function t(r) {
    var o = ke({}, r);
    return delete o.ref, e(o, r.ref || null);
  }
  return t.$$typeof = aa, t.render = e, t.prototype.isReactComponent = !0, t.displayName = "ForwardRef(" + (e.displayName || e.name) + ")", t;
}
function Qt(e) {
  e();
}
function Xt(e) {
  return e;
}
function Jt() {
  return [!1, Qt];
}
var er = ue;
function oa(e) {
  var t = ce(e);
  return t.current = e, function() {
    return t.current.apply(void 0, arguments);
  };
}
function na(e, t) {
  function r(n) {
    var s = this.props.ref;
    return s != n.ref && s && (typeof s == "function" ? s(null) : s.current = null), t ? !t(this.props, n) || s != n.ref : We(this.props, n);
  }
  function o(n) {
    return this.shouldComponentUpdate = r, Z(e, n);
  }
  return o.displayName = "Memo(" + (e.displayName || e.name) + ")", o.prototype.isReactComponent = !0, o.type = e, o;
}
function tr(e, t) {
  var r = Zr(e, t);
  return r.containerInfo = t, r;
}
var ne, xe, kt, rr = Symbol.for("react.element"), sa = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, ia = /[A-Z0-9]/g, la = typeof document < "u", ar = /* @__PURE__ */ nr(function(e, t, r) {
  var o = w.__s || xe ? (r || t)() : t(), n = j({ t: { __: o, u: t } }), s = n[0].t, i = n[1];
  return ue(function() {
    s.__ = o, s.u = t, je(s) && i({ t: s });
  }, [e, o, t]), q(function() {
    return je(s) && i({ t: s }), e(function() {
      je(s) && i({ t: s });
    });
  }, [e]), o;
});
function je(e) {
  try {
    return !Object.is(e.__, e.u());
  } catch {
    return !0;
  }
}
var ca = function(e) {
  return /fil|che|rad/.test(e);
};
function or(e, t, r) {
  return t.__k == null && (t.textContent = ""), et(e, t), typeof r == "function" && r(), e ? e.__c : null;
}
function da(e, t, r) {
  return Wr(e, t), typeof r == "function" && r(), e ? e.__c : null;
}
W.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
  Object.defineProperty(W.prototype, e, { configurable: !0, get: function() {
    return this["UNSAFE_" + e];
  }, set: function(t) {
    Object.defineProperty(this, e, { configurable: !0, writable: !0, value: t });
  } });
});
var Nt = w.event;
w.event = function(e) {
  return Nt && (e = Nt(e)), e.persist = function() {
  }, e.isPropagationStopped = function() {
    return this.cancelBubble;
  }, e.isDefaultPrevented = function() {
    return this.defaultPrevented;
  }, e.nativeEvent = e;
};
var ma = { configurable: !0, get: function() {
  return this.class;
} }, Ct = w.vnode;
function nr(e) {
  if (!kt) {
    kt = !0;
    var t = w.__r;
    w.__r = function(o) {
      t && t(o), 32 & o.__u && (xe = o), ne = o.__c;
    };
    var r = w.diffed;
    w.diffed = function(o) {
      r && r(o), ne = null, xe == o && (xe = null);
    };
  }
  return e;
}
w.vnode = function(e) {
  if (typeof e.type == "string") (function(o) {
    var n = o.props, s = o.type, i = {}, l = s.indexOf("-") == -1;
    for (var d in n) {
      var m = n[d];
      if (!(d == "value" && "defaultValue" in n && m == null || la && d == "children" && s == "noscript" || d == "class" || d == "className")) {
        if (d == "style" && m && m.constructor == Object) {
          var u = void 0;
          for (var p in m) typeof m[p] != "number" || ea.test(p) || (u || (u = m = ke({}, m)), m[p] += "px");
        } else if (d == "defaultValue" && "value" in n && n.value == null) d = "value";
        else if (d == "download" && m === !0) m = "";
        else if (d == "translate" && m === "no") m = !1;
        else if (d[0] == "o" && d[1] == "n") {
          var f = d.toLowerCase();
          f == "ondoubleclick" ? d = "ondblclick" : f != "onchange" || s != "input" && s != "textarea" || ca(n.type) ? f == "onfocus" ? d = "onfocusin" : f == "onblur" && (d = "onfocusout") : f = d = "oninput", f == "oninput" && i[d = f] && (d = "oninputCapture");
        } else l && sa.test(d) ? d = d.replace(ia, "-$&").toLowerCase() : m === null && (m = void 0);
        i[d] = m;
      }
    }
    if (s == "select") {
      var c = i.defaultValue != null ? i.defaultValue : i.multiple && Array.isArray(i.value) ? i.value : null;
      c != null && (i.value = ae(n.children).forEach(function(h) {
        h.props.selected = i.multiple ? c.indexOf(h.props.value) != -1 : c == h.props.value;
      }));
    }
    n.class && !n.className ? (i.class = n.class, Object.defineProperty(i, "className", ma)) : n.className && (i.class = i.className = n.className), o.props = i;
  })(e);
  else if (typeof e.type == "function" && ("ref" in e.props && "prototype" in e.type && e.type.prototype.render && (e.ref = e.props.ref, delete e.props.ref), e.type.defaultProps)) {
    var t = ke({}, e.props);
    for (var r in e.type.defaultProps) t[r] === void 0 && (t[r] = e.type.defaultProps[r]);
    e.props = t;
  }
  e.ref && !("ref" in e.props) && Object.defineProperty(e.props, "ref", { value: e.ref, configurable: !0, writable: !0 }), e.$$typeof = rr, Ct && Ct(e);
};
var sr = /* @__PURE__ */ nr(function(e) {
  if (e.then) {
    if (e.status == "fulfilled") return e.value;
    throw e.status == "rejected" ? e.reason : (e.status || (e.status = "pending", e.then(function(o) {
      e.status = "fulfilled", e.value = o;
    }, function(o) {
      e.status = "rejected", e.reason = o;
    })), e);
  }
  var t = e.__c, r = ne.__n[t];
  return r ? (ne[t] || (ne[t] = !0, r.sub(ne)), r.props.value) : e.__;
}), ua = { ReactCurrentDispatcher: { current: { readContext: sr, useCallback: rt, useContext: K, useDebugValue: Zt, useDeferredValue: Xt, useEffect: q, useId: Kt, useImperativeHandle: Gt, useInsertionEffect: er, useLayoutEffect: ue, useMemo: oe, useReducer: tt, useRef: ce, useState: j, useSyncExternalStore: ar, useTransition: Jt } } }, pa = Symbol.for("pv");
function ir(e, t, r) {
  if (e) {
    var o = e.__c && e.__c.__H;
    o && (o.__.forEach(function(n) {
      n.__P != null && (typeof n.__c == "function" && n.__c(), n.__c = n.__H = void 0);
    }), o.__h = e.__c.__h = []), typeof e.type == "string" && (e.__u |= 8), (e = ke({ constructor: pa }, e)).__c != null && (e.__c.__P == r && (e.__c.__P = t), e.__c.__g |= 4, e.__c = e.ref = null), e.__k = e.__k && e.__k.map(function(n) {
      return ir(n, t, r);
    });
  }
  return e;
}
function lr(e, t, r) {
  return e && r && (e.__v = null, e.__k = e.__k && e.__k.map(function(o) {
    return lr(o, t, r);
  }), e.__c && e.__c.__P == t && (e.__e && r.appendChild(e.__e), e.__c.__g |= 4, e.__c.__P = r)), e;
}
function ha() {
  function e() {
    this.__u = 0, this.i = null, this.__b = null;
  }
  return (function() {
    var t = w.__e;
    w.__e = function(o, n, s, i) {
      if (o && o.then) {
        for (var l, d = n; d = d.__; ) if ((l = d.__c) && l.__c) return s && !s.__c && (n.__c.__H = void 0), l.__c(o, n);
      }
      t(o, n, s, i);
    };
    var r = w.unmount;
    w.unmount = function(o) {
      var n = o.__c;
      n && n.__R && n.__R(), r && r(o);
    };
  })(), (e.prototype = new W()).__c = function(t, r) {
    var o = this, n = r.__c;
    this.i == null && (this.i = []), this.i.push(n);
    var s = !1, i = function() {
      !s && o.__P && (s = !0, n.__R = null, d());
    };
    n.__R = i;
    var l = n.__P;
    n.__P = null;
    var d = function() {
      if (!--o.__u) {
        if (o.state.__a) {
          var m = o.state.__a;
          o.__v.__k[0] = lr(m, m.__c.__P, m.__c.__O);
        }
        var u;
        for (o.setState({ __a: o.__b = null }); u = o.i.pop(); ) u.__P = l, u.forceUpdate();
      }
    };
    this.__u++ || 32 & r.__u || this.setState({ __a: this.__b = this.__v.__k[0] }), t.then(i, i);
  }, e.prototype.componentWillUnmount = function() {
    this.i = [], this.state.__a && (this.__v.__k[0] = this.state.__a);
  }, e.prototype.render = function(t, r) {
    if (this.__b) {
      if (this.__v.__k) {
        var o = document.createElement("div"), n = this.__v.__k[0].__c;
        this.__v.__k[0] = ir(this.__b, o, n.__O = n.__P);
      }
      this.__b = null;
    }
    return [Z(M, null, r.__a ? null : t.children), r.__a && Z(M, null, t.fallback)];
  }, e;
}
var fa = /* @__PURE__ */ ha();
function ga(e) {
  var t, r, o, n = null;
  function s(i) {
    if (t || (t = e()).then(function(l) {
      l && (n = l.default || l), o = !0;
    }, function(l) {
      r = l, o = !0;
    }), r) throw r;
    if (!o) throw t;
    return n ? Z(n, i) : null;
  }
  return s.displayName = "Lazy", s;
}
function ba(e) {
  return Z.bind(null, e);
}
function Ne(e) {
  return !!e && e.$$typeof === rr;
}
function _a(e) {
  return Ne(e) && e.type == M;
}
function xa(e) {
  return !!e && typeof e.displayName == "string" && e.displayName.indexOf("Memo(") == 0;
}
function va(e) {
  return Ne(e) ? Br.apply(null, arguments) : e;
}
function cr(e) {
  return !!e.__k && (et(null, e), !0);
}
function wa(e) {
  return e && (e.__v && e.__v.__e || e.nodeType == 1 && e) || null;
}
var ya = function(e, t) {
  var r, o = w.debounceRendering;
  w.debounceRendering = function(s) {
    r = s;
  };
  try {
    var n = e(t);
    return r && r(), n;
  } finally {
    w.debounceRendering = o;
  }
};
function ka(e, t) {
  return e(t);
}
var G = { useState: j, useId: Kt, useReducer: tt, useEffect: q, useLayoutEffect: ue, useInsertionEffect: er, useTransition: Jt, useDeferredValue: Xt, useSyncExternalStore: ar, useEffectEvent: oa, startTransition: Qt, useRef: ce, useImperativeHandle: Gt, useMemo: oe, useCallback: rt, useContext: K, use: sr, useDebugValue: Zt, version: "19.0.0", Children: Jr, render: or, hydrate: da, unmountComponentAtNode: cr, createPortal: tr, createElement: Z, createContext: Me, createFactory: ba, cloneElement: va, createRef: jr, Fragment: M, isValidElement: Ne, isElement: Ne, isFragment: _a, isMemo: xa, findDOMNode: wa, Component: W, PureComponent: ra, memo: na, forwardRef: D, flushSync: ya, unstable_batchedUpdates: ka, StrictMode: M, Suspense: fa, lazy: ga, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: ua };
function Na(e) {
  return {
    // eslint-disable-next-line
    render: function(t) {
      or(t, e);
    },
    // eslint-disable-next-line
    unmount: function() {
      cr(e);
    }
  };
}
const dr = Me(null);
function Ca() {
  return K(dr) ?? void 0;
}
const Sa = ({ container: e, children: t }) => /* @__PURE__ */ a(dr.Provider, { value: e, children: t });
class $a extends W {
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
function La(e) {
  const t = new CSSStyleSheet();
  try {
    t.replaceSync(e);
  } catch (r) {
    console.warn("[HassBridge] Failed to construct CSSStyleSheet synchronously:", r);
  }
  return t;
}
function Aa(e, t, r) {
  if ("adoptedStyleSheets" in e && Array.isArray(e.adoptedStyleSheets))
    e.adoptedStyleSheets = [...e.adoptedStyleSheets, t];
  else {
    const o = document.createElement("style");
    o.textContent = r, e.appendChild(o);
  }
}
function mr(e) {
  const { component: t, styles: r, onHassChange: o, cardSize: n = 4, getStubConfig: s } = e, i = La(r);
  class l extends HTMLElement {
    constructor() {
      super(), this._shadowRoot = this.attachShadow({ mode: "open" }), Aa(this._shadowRoot, i, r), this._appContainer = document.createElement("div"), this._appContainer.className = "ha-react-app-root w-full min-h-full dark", this._portalContainer = document.createElement("div"), this._portalContainer.className = "ha-react-portal-root dark", this._shadowRoot.appendChild(this._appContainer), this._shadowRoot.appendChild(this._portalContainer);
    }
    // --- Home Assistant Card Lifecycle ---
    setConfig(m) {
      this._config = m, this._render();
    }
    getCardSize() {
      return typeof n == "function" && this._config ? n(this._config) : typeof n == "number" ? n : 4;
    }
    static getStubConfig(m, u) {
      return s ? s(m, u) : {};
    }
    // --- Home Assistant Panel & Card State Sync ---
    set hass(m) {
      this._hass = m, this._syncTheme(), o && o(m), this._render();
    }
    set narrow(m) {
      this._narrow = m, this._render();
    }
    set panel(m) {
      this._panel = m, this._render();
    }
    // --- Web Component Mount / Unmount ---
    connectedCallback() {
      this._root || (this._root = Na(this._appContainer)), this._syncTheme(), this._render();
    }
    disconnectedCallback() {
      this._root && (this._root.unmount(), this._root = void 0);
    }
    _syncTheme() {
      this._hass?.themes?.darkMode !== !1 ? (this._appContainer.classList.add("dark"), this._portalContainer.classList.add("dark"), this._appContainer.classList.remove("light"), this._portalContainer.classList.remove("light")) : (this._appContainer.classList.remove("dark"), this._portalContainer.classList.remove("dark"), this._appContainer.classList.add("light"), this._portalContainer.classList.add("light"));
    }
    _render() {
      if (!this._root) return;
      const m = {
        hass: this._hass,
        config: this._config,
        narrow: this._narrow,
        panel: this._panel
      }, u = t.displayName || t.name || "OpenHVAC";
      this._root.render(
        /* @__PURE__ */ a($a, { name: u, children: /* @__PURE__ */ a(Sa, { container: this._portalContainer, children: /* @__PURE__ */ a(t, { ...m }) }) })
      );
    }
  }
  return l;
}
const St = (e) => {
  let t;
  const r = /* @__PURE__ */ new Set(), o = (m, u) => {
    const p = typeof m == "function" ? m(t) : m;
    if (!Object.is(p, t)) {
      const f = t;
      t = u ?? (typeof p != "object" || p === null) ? p : Object.assign({}, t, p), r.forEach((c) => c(t, f));
    }
  }, n = () => t, l = { setState: o, getState: n, getInitialState: () => d, subscribe: (m) => (r.add(m), () => r.delete(m)) }, d = t = e(o, n, l);
  return l;
}, Ma = ((e) => e ? St(e) : St), za = (e) => e;
function Pa(e, t = za) {
  const r = G.useSyncExternalStore(
    e.subscribe,
    G.useCallback(() => t(e.getState()), [e, t]),
    () => t(e.getInitialState())
  );
  return G.useDebugValue(r), r;
}
const $t = (e) => {
  const t = Ma(e), r = (o) => Pa(t, o);
  return Object.assign(r, t), r;
}, Ha = ((e) => e ? $t(e) : $t);
async function I(e, t) {
  if (!e?.connection) return null;
  try {
    return await e.connection.sendMessagePromise(t);
  } catch (r) {
    return console.error(`WebSocket RPC failed [${t.type}]:`, r), null;
  }
}
const Ra = (e, t) => ({
  fleetNodes: [],
  unmanagedCandidates: [],
  fleetSummary: null,
  isLoading: !0,
  isRefreshing: !1,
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
                const i = s.data, l = i?.managed_nodes || s.managed_nodes || [], d = i?.unmanaged_candidates || s.unmanaged_candidates || [], m = i?.summary || null;
                e((u) => {
                  const p = { ...u.selectedBrands }, f = { ...u.selectedVersions };
                  for (const c of l)
                    p[c.node_id] || (p[c.node_id] = c.brand), f[c.node_id] || (f[c.node_id] = c.latest_version || c.installed_version);
                  return {
                    fleetNodes: l,
                    unmanagedCandidates: d,
                    fleetSummary: m,
                    isLoading: !1,
                    selectedBrands: p,
                    selectedVersions: f
                  };
                });
                break;
              }
              case "ota_progress": {
                const { node_id: i, in_progress: l, progress: d, status: m } = s.data;
                e((u) => ({
                  fleetNodes: u.fleetNodes.map(
                    (p) => p.node_id === i ? {
                      ...p,
                      ota_in_progress: l,
                      ota_progress: d,
                      status_message: m
                    } : p
                  )
                }));
                break;
              }
              case "node_status": {
                const { node_id: i, is_online: l } = s.data;
                e((d) => ({
                  fleetNodes: d.fleetNodes.map(
                    (m) => m.node_id === i ? { ...m, is_online: l } : m
                  )
                }));
                break;
              }
              case "node_registered":
              case "node_updated": {
                const i = s.data.node;
                e((l) => ({
                  fleetNodes: l.fleetNodes.some(
                    (m) => m.node_id === i.node_id
                  ) ? l.fleetNodes.map(
                    (m) => m.node_id === i.node_id ? i : m
                  ) : [...l.fleetNodes, i]
                }));
                break;
              }
              case "node_unregistered": {
                const { node_id: i } = s.data;
                e((l) => ({
                  fleetNodes: l.fleetNodes.filter((d) => d.node_id !== i)
                }));
                break;
              }
              case "candidates_updated": {
                e({ unmanagedCandidates: s.data.candidates || [] });
                break;
              }
            }
        },
        { type: "linkerlabs/fleet/subscribe" }
      );
    } catch (n) {
      return console.warn("WebSocket subscription fallback to polling:", n), await o(), () => {
      };
    }
  },
  fetchFleet: async (r = !1) => {
    const { hass: o } = t();
    if (!o) return;
    r || e({ isLoading: !0 });
    const n = await I(o, {
      type: "linkerlabs/fleet/get_devices"
    });
    if (n) {
      const s = n.managed_nodes || [], i = n.unmanaged_candidates || [], l = n.summary || null;
      e((d) => {
        const m = { ...d.selectedBrands }, u = { ...d.selectedVersions };
        for (const p of s)
          m[p.node_id] || (m[p.node_id] = p.brand), u[p.node_id] || (u[p.node_id] = p.latest_version || p.installed_version);
        return {
          fleetNodes: s,
          unmanagedCandidates: i,
          fleetSummary: l,
          isLoading: !1,
          selectedBrands: m,
          selectedVersions: u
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
        await I(r, { type: "linkerlabs/fleet/refresh" }), await I(r, { type: "linkerlabs/fleet/probe_node" }), await o(!0);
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
    r && (s.entry_id = r), await I(o, s), await n(!0);
  },
  restartNode: async (r) => {
    const { hass: o } = t();
    return o ? (await I(o, {
      type: "linkerlabs/fleet/restart_node",
      entry_id: r
    }))?.success ?? !1 : !1;
  },
  adoptCandidate: async (r) => {
    const { hass: o, unmanagedCandidates: n, fetchFleet: s } = t(), i = n.find(
      (d) => d.entry_id === r || d.mac === r
    );
    if (!i || !o) return !1;
    const l = await I(o, {
      type: "linkerlabs/fleet/adopt_device",
      entry_id: i.entry_id,
      mac: i.mac,
      host: i.host
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  }
}), Fa = (e, t) => ({
  selectedBrands: {},
  selectedVersions: {},
  submitting: {},
  errors: {},
  changelogCache: {},
  setSelectedBrand: (r, o) => {
    e((n) => ({
      selectedBrands: { ...n.selectedBrands, [r]: o }
    }));
  },
  setSelectedVersion: (r, o) => {
    e((n) => ({
      selectedVersions: { ...n.selectedVersions, [r]: o }
    }));
  },
  flashNode: async (r) => {
    const { hass: o, selectedBrands: n, selectedVersions: s, fetchFleet: i } = t();
    if (!o?.connection) return;
    const l = n[r.node_id] || r.brand, d = s[r.node_id] || r.latest_version;
    e((m) => ({
      submitting: { ...m.submitting, [r.node_id]: !0 },
      errors: { ...m.errors, [r.node_id]: "" }
    }));
    try {
      await o.connection.sendMessagePromise({
        type: "linkerlabs/fleet/flash_node",
        entry_id: r.entry_id,
        target_brand: l,
        target_version: d
      }), await i(!0);
    } catch (m) {
      const u = m instanceof Error ? m.message : String(m);
      e((p) => ({
        errors: { ...p.errors, [r.node_id]: u }
      }));
    } finally {
      e((m) => ({
        submitting: { ...m.submitting, [r.node_id]: !1 }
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
        e((d) => ({
          errors: { ...d.errors, [r]: l }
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
      (d) => d.node_id === r || d.entry_id === r
    );
    if (!i || !o) return !1;
    const l = await I(o, {
      type: "linkerlabs/fleet/rollback_node",
      entry_id: i.entry_id,
      node_id: i.node_id
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  cancelFlash: async (r) => {
    const { hass: o, fleetNodes: n, fetchFleet: s } = t(), i = n.find(
      (d) => d.node_id === r || d.entry_id === r
    );
    if (!i || !o) return !1;
    const l = await I(o, {
      type: "linkerlabs/fleet/cancel_flash",
      entry_id: i.entry_id,
      node_id: i.node_id
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  batchFlash: async (r, o, n) => {
    const { hass: s, fleetNodes: i, selectedBrands: l, selectedVersions: d, fetchFleet: m } = t();
    if (!s) return;
    const u = n ? i.filter((p) => n.includes(p.node_id)) : i.filter((p) => p.is_online !== !1);
    for (const p of u) {
      const f = o || l[p.node_id] || p.brand, c = r || d[p.node_id] || p.latest_version;
      e((h) => ({
        submitting: { ...h.submitting, [p.node_id]: !0 }
      }));
      try {
        await s.connection.sendMessagePromise({
          type: "linkerlabs/fleet/flash_node",
          entry_id: p.entry_id,
          target_brand: f,
          target_version: c
        });
      } catch (h) {
        const b = h instanceof Error ? h.message : String(h);
        e((_) => ({
          errors: { ..._.errors, [p.node_id]: b }
        }));
      } finally {
        e((h) => ({
          submitting: { ...h.submitting, [p.node_id]: !1 }
        }));
      }
    }
    await m(!0);
  },
  getReleaseNotes: async (r, o) => {
    const { hass: n, changelogCache: s } = t(), i = r || "latest", l = o ? `${o}/${i}` : i;
    if (s[l])
      return s[l];
    const d = await I(n, {
      type: "linkerlabs/fleet/get_release_notes",
      version: i,
      brand: o || void 0
    });
    return d && d.release_notes ? (e((m) => ({
      changelogCache: {
        ...m.changelogCache,
        [l]: d.release_notes
      }
    })), d.release_notes) : null;
  }
}), Va = (e, t) => ({
  subscribeTerminal: async (r, o, n, s) => {
    const { hass: i } = t();
    if (!i?.connection) return () => {
    };
    try {
      return await i.connection.subscribeMessage(
        (d) => {
          d?.type === "line" && d.line ? o(d.line) : d?.type === "history" && Array.isArray(d.history) ? n?.(d.history) : d?.type === "state" && d.state && s?.(d.state, d.detail);
        },
        {
          type: "linkerlabs/terminal/subscribe",
          entry_id: r
        }
      );
    } catch (l) {
      const d = l instanceof Error ? l.message : String(l);
      return s?.("error", d), () => {
      };
    }
  },
  sendTerminalData: async (r, o) => (await I(t().hass, {
    type: "linkerlabs/terminal/send",
    entry_id: r,
    data: o
  }))?.success ?? !1
}), Ta = (e, t) => ({
  expandedNodes: /* @__PURE__ */ new Set(),
  searchQuery: "",
  filterStatus: "all",
  activeModal: { type: null, node: null },
  setSearchQuery: (r) => e({ searchQuery: r }),
  setFilterStatus: (r) => e({ filterStatus: r }),
  toggleAccordion: (r) => {
    const { expandedNodes: o, fleetNodes: n, probeNode: s } = t(), i = new Set(o);
    if (i.has(r))
      i.delete(r);
    else {
      i.add(r);
      const l = n.find((d) => d.node_id === r);
      l && s(l.entry_id);
    }
    e({ expandedNodes: i });
  },
  expandAll: () => {
    const { fleetNodes: r } = t();
    e({ expandedNodes: new Set(r.map((o) => o.node_id)) });
  },
  collapseAll: () => {
    e({ expandedNodes: /* @__PURE__ */ new Set() });
  },
  setActiveModal: (r, o = null, n) => {
    e({ activeModal: { type: r, node: o ?? null, targetVersion: n } });
  }
}), B = Ha((e, t, r) => ({
  hass: null,
  setHass: (o) => {
    e({ hass: o });
  },
  ...Ra(e, t),
  ...Fa(e, t),
  ...Va(e, t),
  ...Ta(e, t)
}));
function Ba(e) {
  if (e == null || e === "") return "N/A";
  const t = typeof e == "number" ? e : parseInt(String(e), 10);
  if (isNaN(t)) return String(e);
  const r = Math.floor(t / 3600), o = Math.floor(t % 3600 / 60);
  return r > 24 ? `${Math.floor(r / 24)}d ${r % 24}h` : `${r}h ${o}m`;
}
function Lt(e) {
  return {
    mitsubishi: "Mitsubishi Electric (CN105)",
    daikin: "Daikin (S21)",
    midea: "Midea / Carrier / Pioneer",
    panasonic: "Panasonic (CZ-TACG1)",
    hisense: "Hisense (UART)"
  }[e.toLowerCase()] || e.replace(/_/g, " ").replace(/\b\w/g, (r) => r.toUpperCase());
}
function ja(e) {
  if (e == null || e === "")
    return { bars: 0, label: "Unknown", raw: "N/A", color: "text-slate-500" };
  const t = String(e), r = typeof e == "number" ? e : parseInt(t, 10);
  return isNaN(r) ? { bars: 0, label: t, raw: t, color: "text-slate-500" } : r >= -60 ? { bars: 4, label: `${r} dBm (Excellent)`, raw: `${r} dBm`, color: "text-emerald-400" } : r >= -70 ? { bars: 3, label: `${r} dBm (Good)`, raw: `${r} dBm`, color: "text-emerald-400" } : r >= -80 ? { bars: 2, label: `${r} dBm (Fair)`, raw: `${r} dBm`, color: "text-amber-400" } : { bars: 1, label: `${r} dBm (Weak)`, raw: `${r} dBm`, color: "text-rose-400" };
}
function Ea(e) {
  if (e == null || e === "")
    return { status: "normal", label: "N/A", volts: null, badgeClass: "text-slate-400" };
  const t = typeof e == "number" ? e : parseFloat(String(e));
  return isNaN(t) ? { status: "normal", label: String(e), volts: null, badgeClass: "text-slate-400" } : t >= 3.15 && t <= 3.45 ? { status: "normal", label: `${t.toFixed(2)}V`, volts: t, badgeClass: "text-emerald-400" } : t >= 3 && t <= 3.6 ? { status: "warning", label: `${t.toFixed(2)}V (Marginal)`, volts: t, badgeClass: "text-amber-400" } : { status: "critical", label: `${t.toFixed(2)}V (Fault)`, volts: t, badgeClass: "text-rose-400 font-bold" };
}
function Oa(e, t) {
  const o = B((n) => n.hass);
  return oe(() => {
    const n = Object.values(e.diagnostics || {}), s = (g) => {
      const C = n.find(g);
      if (!C) return null;
      const y = o?.states?.[C.entity_id];
      return y && y.state !== "unavailable" && y.state !== "unknown" ? y.state : C.state || null;
    }, i = s((g) => g.entity_id.includes("supply_voltage") || g.entity_id.includes("voltage")), d = s((g) => g.entity_id.includes("power_supply_fault")) === "on", m = Ea(i), u = s(
      (g) => g.entity_id.includes("bus_cable_disconnected") || g.entity_id.includes("silent")
    ), p = s((g) => g.entity_id.includes("bus_polarity")), f = s((g) => g.entity_id.includes("bus_protocol_port")) || "UART2 (CN105/S21)", c = u === "on", h = p === "on", b = !c && !h, _ = s((g) => g.entity_id.includes("reset_reason")) || "Power-on / Normal", x = s((g) => g.entity_id.includes("boot_count")) || "1", v = e.active_slot || "ota_0", $ = s((g) => g.entity_id.includes("outdoor_temperature")), k = s((g) => g.entity_id.includes("compressor_frequency")), U = s((g) => g.entity_id.includes("wifi_signal") || g.entity_id.includes("wifi")), E = ja(U), H = s((g) => g.entity_id.includes("uptime")), F = Ba(H), V = [];
    return d && V.push("24VAC / 3V3 Rail Power Fault Detected"), c && V.push("HVAC Comm Cable Disconnected or Silent"), h && V.push("HVAC UART Bus Polarity Reversed"), {
      voltage: {
        raw: i ? `${i} V` : "3.30 V",
        volts: m.volts,
        isFault: d,
        health: m
      },
      bus: {
        cableDisconnected: c,
        polarityReversed: h,
        port: f,
        isHealthy: b
      },
      silicon: {
        resetReason: _,
        bootCount: x,
        activeSlot: v
      },
      hvac: {
        outdoorTemp: $ ? `${$}°C` : null,
        compressorHz: k ? `${k} Hz` : null
      },
      network: {
        wifiSignal: E,
        uptime: F,
        host: e.host,
        port: e.ota_port
      },
      hasAlert: V.length > 0,
      alertMessages: V
    };
  }, [e, o]);
}
function ur(e) {
  var t, r, o = "";
  if (typeof e == "string" || typeof e == "number") o += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var n = e.length;
    for (t = 0; t < n; t++) e[t] && (r = ur(e[t])) && (o && (o += " "), o += r);
  } else for (r in e) e[r] && (o && (o += " "), o += r);
  return o;
}
function pr() {
  for (var e, t, r = 0, o = "", n = arguments.length; r < n; r++) (e = arguments[r]) && (t = ur(e)) && (o && (o += " "), o += t);
  return o;
}
const At = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, Mt = pr, hr = (e, t) => (r) => {
  var o;
  if (t?.variants == null) return Mt(e, r?.class, r?.className);
  const { variants: n, defaultVariants: s } = t, i = Object.keys(n).map((m) => {
    const u = r?.[m], p = s?.[m];
    if (u === null) return null;
    const f = At(u) || At(p);
    return n[m][f];
  }), l = r && Object.entries(r).reduce((m, u) => {
    let [p, f] = u;
    return f === void 0 || (m[p] = f), m;
  }, {}), d = t == null || (o = t.compoundVariants) === null || o === void 0 ? void 0 : o.reduce((m, u) => {
    let { class: p, className: f, ...c } = u;
    return Object.entries(c).every((h) => {
      let [b, _] = h;
      return Array.isArray(_) ? _.includes({
        ...s,
        ...l
      }[b]) : {
        ...s,
        ...l
      }[b] === _;
    }) ? [
      ...m,
      p,
      f
    ] : m;
  }, []);
  return Mt(e, i, d, r?.class, r?.className);
};
function O(...e) {
  return pr(e);
}
const Da = hr(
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
function ze({ className: e, variant: t, ...r }) {
  return /* @__PURE__ */ a("div", { className: O(Da({ variant: t }), e), ...r });
}
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ua = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), fr = (...e) => e.filter((t, r, o) => !!t && t.trim() !== "" && o.indexOf(t) === r).join(" ").trim();
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var qa = {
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
const Ia = D(
  ({
    color: e = "currentColor",
    size: t = 24,
    strokeWidth: r = 2,
    absoluteStrokeWidth: o,
    className: n = "",
    children: s,
    iconNode: i,
    ...l
  }, d) => Z(
    "svg",
    {
      ref: d,
      ...qa,
      width: t,
      height: t,
      stroke: e,
      strokeWidth: o ? Number(r) * 24 / Number(t) : r,
      className: fr("lucide", n),
      ...l
    },
    [
      ...i.map(([m, u]) => Z(m, u)),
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
const S = (e, t) => {
  const r = D(
    ({ className: o, ...n }, s) => Z(Ia, {
      ref: s,
      iconNode: t,
      className: fr(`lucide-${Ua(e)}`, o),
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
const Wa = [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
], gr = S("Activity", Wa);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ga = [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
], Za = S("ArrowDown", Ga);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ka = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m4.9 4.9 14.2 14.2", key: "1m5liu" }]
], Ya = S("Ban", Ka);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qa = [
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
], Xa = S("Cable", Qa);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ja = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], Pe = S("Check", Ja);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const eo = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], ot = S("ChevronDown", eo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const to = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]], ro = S("ChevronUp", to);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ao = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
], br = S("CircleAlert", ao);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const oo = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m16 12-4-4-4 4", key: "177agl" }],
  ["path", { d: "M12 16V8", key: "1sbj14" }]
], no = S("CircleArrowUp", oo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const so = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], Ge = S("CircleCheck", so);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const io = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]], zt = S("Circle", io);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const lo = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
], co = S("Clock", lo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mo = [
  ["path", { d: "M12 13v8", key: "1l5pq0" }],
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }]
], uo = S("CloudUpload", mo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const po = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], ho = S("Copy", po);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fo = [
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
], Ce = S("Cpu", fo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const go = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
], pe = S("FileText", go);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bo = [
  ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
  ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
], _o = S("Gauge", bo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xo = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
], vo = S("History", xo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wo = [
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
], _r = S("Layers", wo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yo = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]], se = S("LoaderCircle", yo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ko = [
  ["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", key: "1vaf9d" }],
  ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", key: "u1ii0m" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", key: "1j5fej" }],
  ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", key: "10b0cb" }]
], Pt = S("Radio", ko);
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
], xr = S("RefreshCw", No);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Co = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], nt = S("RotateCcw", Co);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const So = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
], $o = S("Search", So);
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
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
], Ao = S("Send", Lo);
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
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], Ht = S("ShieldCheck", Mo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zo = [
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
], st = S("Sparkles", zo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Po = [
  ["polyline", { points: "4 17 10 11 4 5", key: "akl6gq" }],
  ["line", { x1: "12", x2: "20", y1: "19", y2: "19", key: "q2wloq" }]
], Ze = S("Terminal", Po);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ho = [
  ["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]
], Ro = S("Thermometer", Ho);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fo = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
], Vo = S("Trash2", Fo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const To = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
], He = S("TriangleAlert", To);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Bo = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
], jo = S("Wifi", Bo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Eo = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], Oo = S("X", Eo);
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
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
], vr = S("Zap", Do), wr = ({ isOnline: e, className: t = "" }) => /* @__PURE__ */ a("div", { className: `relative flex items-center justify-center shrink-0 ${t}`, children: e ? /* @__PURE__ */ a("span", { className: "relative flex h-2.5 w-2.5", children: [
  /* @__PURE__ */ a("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }),
  /* @__PURE__ */ a("span", { className: "relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" })
] }) : /* @__PURE__ */ a("span", { className: "inline-flex rounded-full h-2.5 w-2.5 bg-rose-500" }) }), Uo = ({ isOnline: e, showLabel: t = !0, className: r = "" }) => /* @__PURE__ */ a(
  "div",
  {
    className: `inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium border ${e ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400" : "border-rose-500/20 bg-rose-500/10 text-rose-400"} ${r}`,
    children: [
      /* @__PURE__ */ a(wr, { isOnline: e }),
      t && /* @__PURE__ */ a("span", { className: "font-sans text-[11px] font-medium", children: e ? "Online" : "Offline" })
    ]
  }
), yr = ({ brand: e, className: t = "" }) => /* @__PURE__ */ a(ze, { variant: "brand", className: t, children: e.toUpperCase() }), kr = ({ version: e, hasUpdate: t = !1, className: r = "" }) => {
  const o = e || "1.0.0", s = (o.includes("/") ? o.split("/").pop() : o).replace(/^v/, "");
  return /* @__PURE__ */ a(
    ze,
    {
      variant: t ? "version" : "outline",
      className: `${t ? "border-amber-500/40 text-amber-300 font-semibold" : "border-slate-700/60 text-slate-300"} ${r}`,
      children: [
        t && /* @__PURE__ */ a(st, { className: "h-2.5 w-2.5 mr-1 text-amber-400" }),
        "v",
        s,
        t && " (Update)"
      ]
    }
  );
}, Nr = ({ scope: e = "brand", className: t = "" }) => {
  const r = e === "brand";
  return /* @__PURE__ */ a(
    "span",
    {
      className: `inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium font-mono uppercase tracking-wide border ${r ? "bg-violet-500/10 text-violet-300 border-violet-500/30" : "bg-sky-500/10 text-sky-300 border-sky-500/30"} ${t}`,
      children: r ? "Brand Patch" : "Fleet Core"
    }
  );
}, Cr = ({ stage: e = "pre", className: t = "" }) => {
  const r = (e || "pre").toLowerCase();
  return /* @__PURE__ */ a(
    "span",
    {
      className: `inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono uppercase font-semibold border bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30 ${t}`,
      children: r
    }
  );
}, Sr = ({ slot: e, className: t = "" }) => /* @__PURE__ */ a(ze, { variant: "slot", className: t, children: [
  /* @__PURE__ */ a(_r, { className: "h-2.5 w-2.5 mr-1" }),
  e
] }), qo = ({ progress: e, className: t = "" }) => /* @__PURE__ */ a(
  ze,
  {
    variant: "flashing",
    className: `flex items-center gap-1.5 animate-pulse ${t}`,
    children: /* @__PURE__ */ a("span", { children: [
      "Flashing ",
      Math.round(e),
      "%"
    ] })
  }
), Io = ({ rev: e, className: t = "" }) => /* @__PURE__ */ a(
  "span",
  {
    className: `text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60 ${t}`,
    children: e
  }
), ge = ({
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
), Wo = ({
  node: e
}) => {
  const t = Oa(e), { voltage: r, bus: o, silicon: n, hvac: s, network: i, hasAlert: l, alertMessages: d } = t;
  return /* @__PURE__ */ a("div", { className: "space-y-4", children: [
    l && /* @__PURE__ */ a("div", { className: "p-3.5 rounded-lg border border-rose-500/30 bg-rose-500/10 text-rose-300 text-sm flex flex-wrap gap-4 items-center", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center gap-2 font-semibold text-rose-400", children: [
        /* @__PURE__ */ a(He, { className: "h-4 w-4" }),
        /* @__PURE__ */ a("span", { children: "Hardware Diagnostics Alert:" })
      ] }),
      d.map((m, u) => /* @__PURE__ */ a("span", { children: [
        "• ",
        m
      ] }, u))
    ] }),
    /* @__PURE__ */ a("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 text-sm", children: [
      /* @__PURE__ */ a("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ a(Pt, { className: "h-3.5 w-3.5 text-sky-400" }),
          " LAN Socket"
        ] }),
        /* @__PURE__ */ a("span", { className: "font-mono text-ha-text font-semibold text-sm mt-1 block truncate", children: [
          i.host,
          ":",
          i.port
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ a(_r, { className: "h-3.5 w-3.5 text-sky-400" }),
          " Boot Slot"
        ] }),
        /* @__PURE__ */ a("span", { className: "font-mono text-sky-400 font-semibold text-sm mt-1 block", children: [
          n.activeSlot,
          " ",
          /* @__PURE__ */ a("span", { className: "text-xs text-ha-muted font-normal", children: "(Ping-Pong)" })
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ a(
            vr,
            {
              className: `h-3.5 w-3.5 ${r.isFault ? "text-rose-400" : "text-emerald-400"}`
            }
          ),
          " ",
          "3V3 Rail Voltage"
        ] }),
        /* @__PURE__ */ a("span", { className: "font-mono text-ha-text font-semibold text-sm mt-1 flex items-center gap-2", children: [
          r.raw,
          /* @__PURE__ */ a(
            "span",
            {
              className: `text-xs px-1.5 py-0.5 rounded font-sans font-medium ${r.isFault ? "bg-rose-500/20 text-rose-300" : "bg-emerald-500/10 text-emerald-400"}`,
              children: r.health.label
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ a(
            Xa,
            {
              className: `h-3.5 w-3.5 ${o.isHealthy ? "text-emerald-400" : "text-rose-400"}`
            }
          ),
          " ",
          "HVAC Bus Cable"
        ] }),
        /* @__PURE__ */ a("span", { className: "text-ha-text font-semibold text-sm mt-1 flex items-center gap-1", children: o.cableDisconnected ? /* @__PURE__ */ a("span", { className: "text-rose-400", children: "Disconnected" }) : o.polarityReversed ? /* @__PURE__ */ a("span", { className: "text-amber-400", children: "Polarity Inverted" }) : /* @__PURE__ */ a("span", { className: "text-emerald-400 flex items-center gap-1.5", children: [
          /* @__PURE__ */ a(Ht, { className: "h-3.5 w-3.5" }),
          o.port ? `Active (${o.port})` : "Active"
        ] }) })
      ] }),
      /* @__PURE__ */ a("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ a(jo, { className: `h-3.5 w-3.5 ${i.wifiSignal.color}` }),
          " Wi-Fi RSSI"
        ] }),
        /* @__PURE__ */ a(
          "span",
          {
            className: `font-mono font-semibold text-sm mt-1 block ${i.wifiSignal.color}`,
            children: i.wifiSignal.label
          }
        )
      ] }),
      /* @__PURE__ */ a("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ a(co, { className: "h-3.5 w-3.5 text-ha-muted" }),
          " Uptime"
        ] }),
        /* @__PURE__ */ a("span", { className: "text-ha-text font-semibold text-sm mt-1 block truncate", children: i.uptime })
      ] }),
      /* @__PURE__ */ a("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ a(nt, { className: "h-3.5 w-3.5 text-ha-muted" }),
          " Reset Reason"
        ] }),
        /* @__PURE__ */ a("span", { className: "text-ha-text font-semibold text-sm mt-1 block truncate", children: n.resetReason })
      ] }),
      /* @__PURE__ */ a("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ a(gr, { className: "h-3.5 w-3.5 text-ha-muted" }),
          " Boot Counter"
        ] }),
        /* @__PURE__ */ a("span", { className: "font-mono text-ha-text font-semibold text-sm mt-1 block", children: [
          "#",
          n.bootCount
        ] })
      ] }),
      s.outdoorTemp && /* @__PURE__ */ a("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ a(Ro, { className: "h-3.5 w-3.5 text-sky-400" }),
          " Outdoor Temp"
        ] }),
        /* @__PURE__ */ a("span", { className: "font-mono text-ha-text font-semibold text-sm mt-1 block", children: s.outdoorTemp })
      ] }),
      s.compressorHz && /* @__PURE__ */ a("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ a(_o, { className: "h-3.5 w-3.5 text-amber-400" }),
          " Compressor"
        ] }),
        /* @__PURE__ */ a("span", { className: "font-mono text-ha-text font-semibold text-sm mt-1 block", children: s.compressorHz })
      ] }),
      /* @__PURE__ */ a("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ a(Ht, { className: "h-3.5 w-3.5 text-emerald-400" }),
          " Factory Calibration"
        ] }),
        /* @__PURE__ */ a("span", { className: "font-mono text-emerald-400 font-semibold text-sm mt-1 block truncate", children: "0xf000 (Locked)" })
      ] }),
      /* @__PURE__ */ a("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ a(Pt, { className: "h-3.5 w-3.5 text-ha-muted" }),
          " Hardware MAC"
        ] }),
        /* @__PURE__ */ a("span", { className: "font-mono text-ha-text font-semibold text-sm mt-1 block truncate", children: e.mac })
      ] })
    ] })
  ] });
}, Go = hr(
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
), T = D(
  ({ className: e, variant: t, size: r, ...o }, n) => /* @__PURE__ */ a(
    "button",
    {
      className: O(Go({ variant: t, size: r, className: e })),
      ref: n,
      ...o
    }
  )
);
T.displayName = "Button";
const he = Me({
  open: !1,
  setOpen: () => {
  }
}), $r = ({ value: e, onValueChange: t, disabled: r, children: o }) => {
  const [n, s] = j(!1);
  return /* @__PURE__ */ a(
    he.Provider,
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
}, Lr = ({ placeholder: e, children: t }) => {
  const { value: r } = K(he);
  return /* @__PURE__ */ a("span", { className: "truncate block font-medium", children: t || r || e || "Select option..." });
}, it = D(({ className: e, children: t, ...r }, o) => {
  const { open: n, setOpen: s, disabled: i } = K(he);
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
          ot,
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
it.displayName = "SelectTrigger";
const lt = D(({ className: e, children: t, ...r }, o) => {
  const { open: n, setOpen: s } = K(he), i = ce(null);
  return q(() => {
    if (!n) return;
    const l = (m) => {
      const u = m.composedPath();
      if (i.current && !u.includes(i.current)) {
        const p = i.current.parentElement;
        (!p || !u.includes(p)) && s(!1);
      }
    }, d = (m) => {
      m.key === "Escape" && s(!1);
    };
    return window.addEventListener("pointerdown", l), window.addEventListener("keydown", d), () => {
      window.removeEventListener("pointerdown", l), window.removeEventListener("keydown", d);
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
lt.displayName = "SelectContent";
const Zo = D(({ className: e, ...t }, r) => /* @__PURE__ */ a(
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
Zo.displayName = "SelectLabel";
const Se = D(({ className: e, children: t, value: r, ...o }, n) => {
  const { value: s, onValueChange: i, setOpen: l } = K(he), d = s === r;
  return /* @__PURE__ */ a(
    "div",
    {
      ref: n,
      role: "option",
      "aria-selected": d,
      onClick: () => {
        i?.(r), l(!1);
      },
      className: O(
        "relative flex w-full cursor-pointer select-none items-center rounded-md py-2 pl-3 pr-8 text-sm outline-none hover:bg-slate-800 hover:text-white transition-colors",
        d && "bg-slate-800 text-sky-400 font-semibold",
        e
      ),
      ...o,
      children: [
        /* @__PURE__ */ a("span", { className: "truncate", children: t }),
        d && /* @__PURE__ */ a("span", { className: "absolute right-2.5 flex h-4 w-4 items-center justify-center", children: /* @__PURE__ */ a(Pe, { className: "h-4 w-4 text-sky-400" }) })
      ]
    }
  );
});
Se.displayName = "SelectItem";
const Ko = D(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "div",
  {
    ref: r,
    className: O("-mx-1 my-1 h-px bg-ha-border", e),
    ...t
  }
));
Ko.displayName = "SelectSeparator";
const Yo = ({
  selectedBrand: e,
  availableBrands: t,
  brandDescriptorsMap: r = {},
  disabled: o = !1,
  onBrandChange: n
}) => {
  const s = G.useMemo(() => {
    const l = t.length > 0 ? t : [e];
    return Array.from(new Set(l));
  }, [t, e]), i = r[e.toLowerCase()] || Lt(e);
  return /* @__PURE__ */ a("div", { children: [
    /* @__PURE__ */ a("label", { className: "text-xs font-semibold text-ha-muted mb-1.5 block", children: "HVAC Protocol Engine" }),
    /* @__PURE__ */ a(
      $r,
      {
        value: e,
        disabled: o,
        onValueChange: n,
        children: [
          /* @__PURE__ */ a(it, { children: /* @__PURE__ */ a(Lr, { placeholder: "Select HVAC brand", children: i }) }),
          /* @__PURE__ */ a(lt, { children: s.map((l) => /* @__PURE__ */ a(Se, { value: l, children: r[l.toLowerCase()] || Lt(l) }, l)) })
        ]
      }
    )
  ] });
}, Qo = ({
  selectedVersion: e,
  versionOptions: t,
  latestVersion: r,
  disabled: o = !1,
  onVersionChange: n,
  onViewChangelog: s
}) => {
  const i = t.length > 0, { stableVersions: l, prereleaseVersions: d } = G.useMemo(() => {
    const c = [], h = [];
    return t.forEach((b) => {
      (b.includes("/") ? b.split("/").pop() : b).includes("-") ? h.push(b) : c.push(b);
    }), { stableVersions: c, prereleaseVersions: h };
  }, [t]), m = e && t.includes(e) ? e : i ? t[0] : "", u = m.includes("/") ? m.split("/").pop() : m, p = u.includes("-");
  return /* @__PURE__ */ a("div", { children: [
    /* @__PURE__ */ a("div", { className: "flex items-center justify-between mb-1.5", children: [
      /* @__PURE__ */ a("label", { className: "text-xs font-semibold text-ha-muted block", children: "Target Release" }),
      i && s && /* @__PURE__ */ a(
        "button",
        {
          type: "button",
          onClick: () => s(m),
          className: "text-[11px] text-sky-400 hover:text-sky-300 font-medium flex items-center gap-1 transition-colors hover:underline cursor-pointer",
          children: [
            /* @__PURE__ */ a(pe, { className: "h-3 w-3" }),
            /* @__PURE__ */ a("span", { children: "Changelog" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ a(
      $r,
      {
        value: i ? m : "",
        disabled: o || !i,
        onValueChange: n,
        children: [
          /* @__PURE__ */ a(it, { className: i ? "" : "opacity-60 bg-ha-bg/40", children: /* @__PURE__ */ a(Lr, { placeholder: "No release on Git", children: i && u ? /* @__PURE__ */ a("span", { children: [
            u,
            " ",
            p ? "(Pre-release)" : ""
          ] }) : /* @__PURE__ */ a("span", { className: "text-ha-muted/50 italic font-normal", children: "No release available on Git" }) }) }),
          /* @__PURE__ */ a(lt, { children: i ? /* @__PURE__ */ a(M, { children: [
            l.length === 0 ? /* @__PURE__ */ a("div", { className: "px-2.5 py-1.5 text-[11px] text-ha-muted/50 font-mono italic border-b border-ha-border/40", children: "No major release yet" }) : l.map((c) => {
              const h = c.includes("/") ? c.split("/").pop() : c;
              return /* @__PURE__ */ a(Se, { value: c, children: [
                /* @__PURE__ */ a("span", { className: "font-mono", children: h }),
                /* @__PURE__ */ a("span", { className: "text-xs text-ha-muted ml-2 font-normal", children: "(Stable)" }),
                (c === r || h === r) && /* @__PURE__ */ a("span", { className: "ml-1.5 text-[11px] text-emerald-400 font-semibold font-sans", children: "(Latest)" })
              ] }, c);
            }),
            d.length > 0 && /* @__PURE__ */ a(M, { children: [
              /* @__PURE__ */ a("div", { className: "px-2.5 pt-2 pb-1 text-[10px] font-semibold text-fuchsia-400 uppercase tracking-wider font-mono", children: "Pre-releases" }),
              d.map((c) => {
                const h = c.includes("/") ? c.split("/").pop() : c;
                return /* @__PURE__ */ a(Se, { value: c, children: [
                  /* @__PURE__ */ a("span", { className: "font-mono text-fuchsia-300", children: h }),
                  /* @__PURE__ */ a("span", { className: "text-xs text-fuchsia-400/80 ml-2 font-normal", children: "(Pre-release)" }),
                  (c === r || h === r) && /* @__PURE__ */ a("span", { className: "ml-1.5 text-[11px] text-emerald-400 font-semibold font-sans", children: "(Latest)" })
                ] }, c);
              })
            ] })
          ] }) : /* @__PURE__ */ a("div", { className: "p-3 text-center text-xs text-ha-muted/60 italic font-mono", children: "No firmware release published on Git yet" }) })
        ]
      }
    )
  ] });
}, Ar = D(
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
Ar.displayName = "Progress";
const Xo = ({
  isOnline: e,
  isFlashing: t,
  isSubmitting: r,
  hasReleases: o,
  isIdentical: n,
  progress: s,
  statusMessage: i,
  buttonLabel: l,
  selectedVersion: d,
  onFlash: m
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
      /* @__PURE__ */ a(Ar, { value: s, className: "h-2.5" })
    ] });
  const u = d?.includes("-"), p = l || (r ? "Initiating OTA..." : o ? n ? "Re-flash Selected Firmware" : u ? `Flash ${d ? d.split("/").pop() : "Firmware"} (Pre-release)` : "Flash Differential Firmware" : "No Release on Git");
  return /* @__PURE__ */ a("div", { className: "space-y-2 pt-1", children: [
    /* @__PURE__ */ a("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ a(
        T,
        {
          size: "sm",
          onClick: m,
          disabled: !e || r || !o,
          className: `h-10 px-4 text-sm font-medium flex items-center gap-2 shadow-sm ${o ? u ? "bg-gradient-to-r from-fuchsia-700 to-sky-600 hover:from-fuchsia-600 hover:to-sky-500 text-white" : "bg-sky-600 hover:bg-sky-500 text-white" : "bg-slate-800 text-slate-500 border border-slate-700/50 cursor-not-allowed opacity-60"}`,
          children: [
            /* @__PURE__ */ a(uo, { className: "h-4 w-4" }),
            /* @__PURE__ */ a("span", { children: p })
          ]
        }
      ),
      /* @__PURE__ */ a("span", { className: "text-xs font-mono text-ha-muted hidden sm:inline", children: "Port 3232 Direct LAN Push" })
    ] }),
    !o && /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted/60 flex items-center gap-1.5 italic font-sans pt-0.5", children: [
      /* @__PURE__ */ a(br, { className: "h-3.5 w-3.5 text-ha-muted/50 shrink-0" }),
      /* @__PURE__ */ a("span", { children: "No compiled firmware binaries have been published on GitHub for this brand yet." })
    ] })
  ] });
}, Jo = ({
  isPrerelease: e,
  errorMessage: t,
  onViewChangelog: r
}) => t ? /* @__PURE__ */ a("div", { className: "p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-center gap-2", children: [
  /* @__PURE__ */ a(br, { className: "h-4 w-4 shrink-0 text-rose-400" }),
  /* @__PURE__ */ a("span", { children: t })
] }) : e ? /* @__PURE__ */ a("div", { className: "p-2.5 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/25 text-fuchsia-300 text-xs flex flex-wrap items-center justify-between gap-2 font-sans", children: [
  /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ a(He, { className: "h-3.5 w-3.5 shrink-0 text-fuchsia-400" }),
    /* @__PURE__ */ a("span", { children: "Experimental pre-release build. Active telemetry guards and dual-partition OTA rollback protection enabled." })
  ] }),
  r && /* @__PURE__ */ a(
    "button",
    {
      type: "button",
      onClick: r,
      className: "inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 font-medium underline underline-offset-2 shrink-0 cursor-pointer",
      children: [
        /* @__PURE__ */ a(pe, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { children: "View Changelog" })
      ]
    }
  )
] }) : null, en = ({
  currentBrand: e,
  currentVersion: t,
  latestVersion: r,
  availableBrands: o,
  availableBrandDescriptors: n,
  availableVersions: s,
  brandAvailableVersions: i,
  isOnline: l,
  isFlashing: d,
  progress: m,
  statusMessage: u,
  selectedBrand: p,
  selectedVersion: f,
  isSubmitting: c,
  errorMessage: h,
  onBrandChange: b,
  onVersionChange: _,
  onFlash: x,
  onViewChangelog: v,
  buttonLabel: $,
  compact: k = !1
}) => {
  const U = p.toLowerCase() === e.toLowerCase() && f.toLowerCase() === t.toLowerCase(), E = G.useMemo(() => {
    const g = {};
    return n?.forEach((C) => {
      g[C.key.toLowerCase()] = C.label;
    }), g;
  }, [n]), H = G.useMemo(() => {
    const g = p.toLowerCase();
    return i && i[g] !== void 0 ? i[g] : s;
  }, [i, p, s]), F = H.length > 0, V = f ? f.includes("-") : !1;
  return G.useEffect(() => {
    F && (!f || !H.includes(f)) && _(H[0]);
  }, [F, H, f, _]), /* @__PURE__ */ a("div", { className: "space-y-3.5 font-sans", children: [
    !k && /* @__PURE__ */ a("div", { className: "text-sm font-semibold text-ha-muted flex items-center gap-2 mb-1.5", children: [
      /* @__PURE__ */ a(Ce, { className: "h-4 w-4 text-sky-400" }),
      /* @__PURE__ */ a("span", { children: "Firmware Lifecycle & Differential Flashing" })
    ] }),
    /* @__PURE__ */ a("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
      /* @__PURE__ */ a(
        Yo,
        {
          selectedBrand: p,
          availableBrands: o,
          brandDescriptorsMap: E,
          disabled: d || c,
          onBrandChange: b
        }
      ),
      /* @__PURE__ */ a(
        Qo,
        {
          selectedVersion: f,
          versionOptions: H,
          latestVersion: r,
          disabled: d || c,
          onVersionChange: _,
          onViewChangelog: v
        }
      )
    ] }),
    /* @__PURE__ */ a(
      Jo,
      {
        isPrerelease: V,
        errorMessage: h,
        onViewChangelog: v && f ? () => v(f) : void 0
      }
    ),
    /* @__PURE__ */ a(
      Xo,
      {
        isOnline: l,
        isFlashing: d,
        isSubmitting: c,
        hasReleases: F,
        isIdentical: U,
        progress: m,
        statusMessage: u,
        buttonLabel: $,
        selectedVersion: f,
        onFlash: x
      }
    )
  ] });
}, Mr = en, tn = () => {
  const {
    fleetSummary: e,
    fleetNodes: t,
    isRefreshing: r,
    refreshFleet: o,
    setActiveModal: n,
    batchFlash: s
  } = B();
  e?.brand_versions;
  const i = Object.keys(e?.brands || {}), l = i.length === 1, d = l ? i[0] : null, m = !!(e?.has_stable_release || e?.latest_stable_version || t.some((x) => !!x.latest_stable_version)), u = e?.latest_stable_version || t.find((x) => !!x.latest_stable_version)?.latest_stable_version, p = u ? u.includes("/") ? u.split("/").pop() : u : null, f = m ? t.filter(
    (x) => x.latest_stable_version && x.latest_stable_version !== x.installed_version
  ) : [], c = f.length, h = m && t.length > 0 && c === 0, b = Array.from(
    new Set(f.map((x) => x.brand.toUpperCase()))
  ), _ = () => {
    const v = t[0] || {
      entry_id: "fleet_latest",
      node_id: "fleet_latest",
      name: "OpenHVAC Fleet",
      installed_version: p || "Initial",
      latest_version: p || "Initial",
      brand: d || "mitsubishi"
    };
    n("changelog", v);
  };
  return /* @__PURE__ */ a(
    "div",
    {
      className: `rounded-2xl border p-4 sm:p-5 shadow-sm transition-all duration-200 ${c > 0 ? "bg-gradient-to-br from-amber-500/10 via-ha-card to-ha-card border-amber-500/30" : "bg-ha-card border-ha-border"}`,
      children: /* @__PURE__ */ a("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-4", children: [
        /* @__PURE__ */ a("div", { className: "flex items-start sm:items-center gap-3.5 min-w-0", children: [
          /* @__PURE__ */ a(
            "div",
            {
              className: `h-11 w-11 rounded-xl flex items-center justify-center shrink-0 border ${c > 0 ? "bg-amber-500/15 border-amber-500/30 text-amber-400" : m ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : "bg-slate-800 border-slate-700/60 text-slate-400"}`,
              children: c > 0 ? /* @__PURE__ */ a(no, { className: "h-6 w-6" }) : /* @__PURE__ */ a(Ge, { className: "h-6 w-6" })
            }
          ),
          /* @__PURE__ */ a("div", { className: "min-w-0", children: [
            /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center gap-2", children: [
              /* @__PURE__ */ a("h2", { className: "text-base font-bold text-ha-text tracking-tight flex items-center gap-2", children: [
                /* @__PURE__ */ a("span", { children: "Fleet Firmware" }),
                m && p ? l && d && /* @__PURE__ */ a("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-400 border border-sky-500/30 font-medium", children: [
                  d.toUpperCase(),
                  " • ",
                  p
                ] }) : /* @__PURE__ */ a("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700/60 font-medium", children: "No Stable Release on Git" })
              ] }),
              m ? /* @__PURE__ */ a("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full border font-medium bg-slate-800 text-slate-300 border-slate-700/60", children: "Stable Channel" }) : /* @__PURE__ */ a("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full border font-medium bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30", children: "Pre-release Testing" }),
              c > 0 ? /* @__PURE__ */ a("span", { className: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/30", children: [
                /* @__PURE__ */ a(He, { className: "h-3 w-3" }),
                /* @__PURE__ */ a("span", { children: [
                  c,
                  " ",
                  c === 1 ? "Node" : "Nodes",
                  " Outdated"
                ] })
              ] }) : m && h ? /* @__PURE__ */ a("span", { className: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30", children: [
                /* @__PURE__ */ a(Ge, { className: "h-3 w-3" }),
                /* @__PURE__ */ a("span", { children: "All Up to Date" })
              ] }) : /* @__PURE__ */ a("span", { className: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-800 text-slate-400 border border-slate-700/60", children: "No Major Release Yet" })
            ] }),
            /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted mt-0.5", children: c > 0 ? /* @__PURE__ */ a("span", { children: [
              "Differential OTA update ready for",
              " ",
              /* @__PURE__ */ a("strong", { className: "text-ha-text font-semibold", children: b.join(", ") }),
              ". Controllers can be updated over LAN without losing calibration."
            ] }) : m ? /* @__PURE__ */ a("span", { children: "Your OpenHVAC controllers are running the verified stable release with active telemetry guards." }) : /* @__PURE__ */ a("span", { children: "No production stable release has been published on GitHub yet. Individual controllers can be tested with pre-release builds below." }) })
          ] })
        ] }),
        /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center gap-2.5 sm:self-center self-start shrink-0", children: [
          /* @__PURE__ */ a(
            T,
            {
              variant: "outline",
              size: "sm",
              onClick: _,
              className: "h-9 px-3.5 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center gap-2",
              children: [
                /* @__PURE__ */ a(pe, { className: "h-4 w-4 text-sky-400" }),
                /* @__PURE__ */ a("span", { children: "Changelog" })
              ]
            }
          ),
          /* @__PURE__ */ a(
            T,
            {
              variant: "outline",
              size: "sm",
              disabled: r,
              onClick: () => o(),
              className: "h-9 px-3.5 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center gap-2",
              children: [
                /* @__PURE__ */ a(
                  xr,
                  {
                    className: `h-4 w-4 text-sky-400 ${r ? "animate-spin" : ""}`
                  }
                ),
                /* @__PURE__ */ a("span", { children: r ? "Checking..." : "Check for Updates" })
              ]
            }
          ),
          c > 0 && p && /* @__PURE__ */ a(
            T,
            {
              size: "sm",
              onClick: () => s(p),
              className: "h-9 px-4 text-sm bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white font-semibold flex items-center gap-2 shadow-sm",
              children: [
                /* @__PURE__ */ a(st, { className: "h-4 w-4" }),
                /* @__PURE__ */ a("span", { children: [
                  "Update Fleet (",
                  c,
                  ")"
                ] })
              ]
            }
          )
        ] })
      ] })
    }
  );
}, rn = ({
  node: e,
  isExpanded: t,
  selectedBrand: r,
  selectedVersion: o,
  isSubmitting: n,
  errorMessage: s,
  onToggle: i,
  onBrandChange: l,
  onVersionChange: d,
  onFlash: m
}) => {
  const u = B((h) => h.setActiveModal), p = B((h) => h.cancelFlash), f = e.is_online !== !1, c = !!e.latest_version && e.latest_version !== e.installed_version;
  return /* @__PURE__ */ a(
    "div",
    {
      className: `rounded-xl border shadow-sm transition-all mb-4 ${c ? "border-amber-500/40 bg-ha-card ring-1 ring-amber-500/20" : "border-ha-border bg-ha-card"} ${t ? "overflow-visible" : "overflow-hidden"}`,
      children: [
        /* @__PURE__ */ a(
          "div",
          {
            onClick: () => i(e.node_id),
            className: `flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-4.5 cursor-pointer transition-colors gap-3 select-none ${c ? "bg-amber-500/[0.03] hover:bg-amber-500/[0.07]" : "hover:bg-slate-800/30"}`,
            children: [
              /* @__PURE__ */ a("div", { className: "flex items-center gap-3.5 min-w-0", children: [
                /* @__PURE__ */ a(
                  "div",
                  {
                    className: `p-2 rounded-lg border transition-transform duration-200 shrink-0 ${t ? "bg-slate-800 border-slate-700 rotate-180" : "bg-slate-900 border-ha-border"}`,
                    children: /* @__PURE__ */ a(ot, { className: "h-4 w-4 text-ha-muted" })
                  }
                ),
                /* @__PURE__ */ a(wr, { isOnline: f }),
                /* @__PURE__ */ a("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ a("div", { className: "text-base font-semibold text-ha-text flex items-center gap-2 truncate", children: [
                    /* @__PURE__ */ a("span", { className: "truncate", children: e.name || "OpenHVAC" }),
                    e.serial_number && /* @__PURE__ */ a("span", { className: "font-mono text-sm text-ha-muted font-normal", children: [
                      "• SN: ",
                      e.serial_number
                    ] })
                  ] }),
                  /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center gap-2 text-sm text-ha-muted mt-0.5 font-mono", children: [
                    /* @__PURE__ */ a("span", { className: "text-ha-text font-sans", children: e.area || "Unassigned" }),
                    /* @__PURE__ */ a("span", { children: "•" }),
                    /* @__PURE__ */ a(
                      "span",
                      {
                        className: f ? "text-ha-muted" : "text-rose-400 font-semibold",
                        children: [
                          e.host,
                          !f && " (Offline)"
                        ]
                      }
                    )
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center gap-2 sm:self-center self-start shrink-0", children: [
                e.ota_in_progress && /* @__PURE__ */ a(qo, { progress: e.ota_progress }),
                /* @__PURE__ */ a(yr, { brand: e.brand }),
                /* @__PURE__ */ a(Sr, { slot: e.active_slot }),
                /* @__PURE__ */ a(
                  kr,
                  {
                    version: e.installed_version,
                    hasUpdate: c
                  }
                ),
                c && e.latest_release_info?.scope && /* @__PURE__ */ a(Nr, { scope: e.latest_release_info.scope }),
                c && e.latest_release_info?.is_prerelease && /* @__PURE__ */ a(Cr, { stage: e.latest_release_info.prerelease_stage })
              ] })
            ]
          }
        ),
        t && /* @__PURE__ */ a("div", { className: "p-4 sm:p-5 pt-3 border-t border-ha-border bg-ha-bg/60 space-y-5 overflow-visible animate-in fade-in-50 duration-150", children: [
          /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b border-ha-border", children: [
            /* @__PURE__ */ a("div", { className: "flex items-center gap-2.5", children: [
              /* @__PURE__ */ a(
                T,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (h) => {
                    h.stopPropagation(), u("restart", e);
                  },
                  className: "h-9 px-3 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ a(nt, { className: "h-4 w-4 text-amber-400" }),
                    /* @__PURE__ */ a("span", { children: "Restart" })
                  ]
                }
              ),
              /* @__PURE__ */ a(
                T,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (h) => {
                    h.stopPropagation(), u("rollback", e);
                  },
                  className: "h-9 px-3 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ a(vo, { className: "h-4 w-4 text-sky-400" }),
                    /* @__PURE__ */ a("span", { children: "Slot Rollback" })
                  ]
                }
              ),
              /* @__PURE__ */ a(
                T,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (h) => {
                    h.stopPropagation(), u("changelog", e, o);
                  },
                  className: "h-9 px-3 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ a(pe, { className: "h-4 w-4 text-ha-muted" }),
                    /* @__PURE__ */ a("span", { children: "Changelog" })
                  ]
                }
              ),
              /* @__PURE__ */ a(
                T,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (h) => {
                    h.stopPropagation(), u("terminal", e);
                  },
                  className: "h-9 px-3 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center gap-2",
                  title: "Open live on-demand diagnostic stream and bus sniffer",
                  children: [
                    /* @__PURE__ */ a(Ze, { className: "h-4 w-4 text-emerald-400" }),
                    /* @__PURE__ */ a("span", { children: "Live Terminal" })
                  ]
                }
              )
            ] }),
            e.ota_in_progress && /* @__PURE__ */ a(
              T,
              {
                variant: "destructive",
                size: "sm",
                onClick: (h) => {
                  h.stopPropagation(), p(e.entry_id);
                },
                className: "h-9 px-3 text-sm bg-rose-600/20 text-rose-300 border border-rose-500/30 hover:bg-rose-600/40 flex items-center gap-1.5",
                children: [
                  /* @__PURE__ */ a(Ya, { className: "h-4 w-4" }),
                  /* @__PURE__ */ a("span", { children: "Cancel OTA" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ a("div", { className: "text-sm font-semibold text-ha-muted flex items-center gap-2 mb-3", children: [
              /* @__PURE__ */ a(gr, { className: "h-4 w-4 text-sky-400" }),
              /* @__PURE__ */ a("span", { children: "Hardware & Bus Diagnostics" })
            ] }),
            /* @__PURE__ */ a(Wo, { node: e })
          ] }),
          /* @__PURE__ */ a("div", { className: "pt-3 border-t border-ha-border overflow-visible", children: /* @__PURE__ */ a(
            Mr,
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
              selectedBrand: r,
              selectedVersion: o,
              isSubmitting: n,
              errorMessage: s,
              onBrandChange: (h) => l(e.node_id, h),
              onVersionChange: (h) => d(e.node_id, h),
              onFlash: () => m(e),
              onViewChangelog: (h) => u("changelog", e, h)
            }
          ) })
        ] })
      ]
    }
  );
}, an = ({ candidates: e }) => {
  const t = B((l) => l.adoptCandidate), [r, o] = j(null), [n, s] = j(/* @__PURE__ */ new Set());
  if (!e || e.length === 0) return null;
  const i = async (l) => {
    o(l.entry_id);
    try {
      await t(l.entry_id) && s((m) => /* @__PURE__ */ new Set([...m, l.entry_id]));
    } finally {
      o(null);
    }
  };
  return /* @__PURE__ */ a("div", { className: "mb-6 space-y-2", children: e.map((l) => {
    const d = r === l.entry_id, m = n.has(l.entry_id);
    return /* @__PURE__ */ a(
      "div",
      {
        className: "rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3",
        children: [
          /* @__PURE__ */ a("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ a("div", { className: "p-2 rounded-lg bg-amber-500/20 text-amber-400 shrink-0", children: /* @__PURE__ */ a(vr, { className: "h-4 w-4" }) }),
            /* @__PURE__ */ a("div", { children: [
              /* @__PURE__ */ a("div", { className: "text-sm font-semibold text-amber-300 flex items-center gap-2", children: [
                /* @__PURE__ */ a("span", { children: [
                  "Unmanaged Controller Detected: ",
                  l.title
                ] }),
                /* @__PURE__ */ a("span", { className: "font-mono text-xs px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-200", children: l.brand.toUpperCase() })
              ] }),
              /* @__PURE__ */ a("div", { className: "text-xs text-amber-200/80 mt-0.5", children: [
                "Host: ",
                /* @__PURE__ */ a("span", { className: "font-mono text-amber-100", children: l.host }),
                " • MAC:",
                " ",
                /* @__PURE__ */ a("span", { className: "font-mono text-amber-100", children: l.mac }),
                ". Ready for LinkerLabs supervisor adoption."
              ] })
            ] })
          ] }),
          /* @__PURE__ */ a(
            T,
            {
              size: "sm",
              disabled: d || m,
              onClick: () => i(l),
              className: "text-xs bg-amber-600 hover:bg-amber-500 text-white shrink-0 font-medium flex items-center gap-1.5 self-start sm:self-center",
              children: [
                d ? /* @__PURE__ */ a(se, { className: "h-3.5 w-3.5 animate-spin" }) : m ? /* @__PURE__ */ a(Pe, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
                /* @__PURE__ */ a("span", { children: m ? "Adopted" : d ? "Adopting..." : "Adopt into LinkerLabs" })
              ]
            }
          )
        ]
      },
      l.entry_id
    );
  }) });
}, ct = Me({}), dt = ({ open: e, onOpenChange: t, children: r }) => /* @__PURE__ */ a(ct.Provider, { value: { open: e, onOpenChange: t }, children: r }), zr = D(({ className: e, ...t }, r) => {
  const { onOpenChange: o } = K(ct);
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
zr.displayName = "DialogOverlay";
const Re = D(({ className: e, children: t, ...r }, o) => {
  const { open: n, onOpenChange: s } = K(ct), i = Ca();
  if (q(() => {
    if (!n) return;
    const d = (m) => {
      m.key === "Escape" && s?.(!1);
    };
    return window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d);
  }, [n, s]), !n) return null;
  const l = /* @__PURE__ */ a("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4", children: [
    /* @__PURE__ */ a(zr, {}),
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
                /* @__PURE__ */ a(Oo, { className: "h-4 w-4" }),
                /* @__PURE__ */ a("span", { className: "sr-only", children: "Close" })
              ]
            }
          )
        ]
      }
    )
  ] });
  return i ? tr(l, i) : l;
});
Re.displayName = "DialogContent";
const Fe = ({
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
Fe.displayName = "DialogHeader";
const mt = ({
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
mt.displayName = "DialogFooter";
const Ve = D(({ className: e, ...t }, r) => /* @__PURE__ */ a(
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
Ve.displayName = "DialogTitle";
const Te = D(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "p",
  {
    ref: r,
    className: O("text-sm text-muted-foreground", e),
    ...t
  }
));
Te.displayName = "DialogDescription";
const Rt = ({
  open: e,
  onClose: t,
  title: r,
  description: o,
  icon: n,
  iconContainerClass: s = "bg-amber-500/10 text-amber-400 border border-amber-500/20",
  confirmLabel: i,
  confirmingLabel: l,
  confirmedLabel: d,
  confirmButtonClass: m = "bg-amber-600 hover:bg-amber-500 text-white",
  onConfirm: u
}) => {
  const [p, f] = j(!1), [c, h] = j(!1), b = () => {
    p || (h(!1), t());
  }, _ = async () => {
    f(!0);
    try {
      await u(), h(!0), setTimeout(() => {
        b();
      }, 1200);
    } finally {
      f(!1);
    }
  };
  return /* @__PURE__ */ a(dt, { open: e, onOpenChange: b, children: /* @__PURE__ */ a(Re, { className: "max-w-md bg-ha-card border border-ha-border text-ha-text rounded-xl shadow-2xl", children: [
    /* @__PURE__ */ a(Fe, { children: [
      /* @__PURE__ */ a(
        "div",
        {
          className: `h-10 w-10 rounded-xl flex items-center justify-center mb-2 ${s}`,
          children: n
        }
      ),
      /* @__PURE__ */ a(Ve, { className: "text-base font-semibold text-ha-text", children: r }),
      /* @__PURE__ */ a(Te, { className: "text-xs text-ha-muted pt-1 leading-relaxed", children: o })
    ] }),
    /* @__PURE__ */ a(mt, { className: "mt-4 gap-2", children: [
      /* @__PURE__ */ a(
        T,
        {
          variant: "outline",
          size: "sm",
          disabled: p,
          onClick: b,
          className: "text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ a(
        T,
        {
          size: "sm",
          disabled: p || c,
          onClick: _,
          className: `text-xs font-medium flex items-center gap-1.5 transition-colors ${m}`,
          children: [
            p ? /* @__PURE__ */ a(se, { className: "h-3.5 w-3.5 animate-spin" }) : c ? /* @__PURE__ */ a(Pe, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
            /* @__PURE__ */ a("span", { children: c ? d : p ? l : i })
          ]
        }
      )
    ] })
  ] }) });
};
var on = { "": ["<em>", "</em>"], _: ["<strong>", "</strong>"], "*": ["<strong>", "</strong>"], "~": ["<s>", "</s>"], "\n": ["<br />"], " ": ["<br />"], "-": ["<hr />"] };
function Ft(e) {
  return e.replace(RegExp("^" + (e.match(/^(\t| )+/) || "")[0], "gm"), "");
}
function de(e) {
  return (e + "").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function Ke(e, t) {
  var r, o, n, s, i, l = /((?:^|\n+)(?:\n---+|\* \*(?: \*)+)\n)|(?:^``` *(\w*)\n([\s\S]*?)\n```$)|((?:(?:^|\n+)(?:\t|  {2,}).+)+\n*)|((?:(?:^|\n)([>*+-]|\d+\.)\s+.*)+)|(?:!\[([^\]]*?)\]\(([^)]+?)\))|(\[)|(\](?:\(([^)]+?)\))?)|(?:(?:^|\n+)([^\s].*)\n(-{3,}|={3,})(?:\n+|$))|(?:(?:^|\n+)(#{1,6})\s*(.+)(?:\n+|$))|(?:`([^`].*?)`)|(  \n\n*|\n{2,}|__|\*\*|[_*]|~~)/gm, d = [], m = "", u = t || {}, p = 0;
  function f(h) {
    var b = on[h[1] || ""], _ = d[d.length - 1] == h;
    return b ? b[1] ? (_ ? d.pop() : d.push(h), b[0 | _]) : b[0] : h;
  }
  function c() {
    for (var h = ""; d.length; ) h += f(d[d.length - 1]);
    return h;
  }
  for (e = e.replace(/^\[(.+?)\]:\s*(.+)$/gm, function(h, b, _) {
    return u[b.toLowerCase()] = _, "";
  }).replace(/^\n+|\n+$/g, ""); n = l.exec(e); ) o = e.substring(p, n.index), p = l.lastIndex, r = n[0], o.match(/[^\\](\\\\)*\\$/) || ((i = n[3] || n[4]) ? r = '<pre class="code ' + (n[4] ? "poetry" : n[2].toLowerCase()) + '"><code' + (n[2] ? ' class="language-' + n[2].toLowerCase() + '"' : "") + ">" + Ft(de(i).replace(/^\n+|\n+$/g, "")) + "</code></pre>" : (i = n[6]) ? (i.match(/\./) && (n[5] = n[5].replace(/^\d+/gm, "")), s = Ke(Ft(n[5].replace(/^\s*[>*+.-]/gm, ""))), i == ">" ? i = "blockquote" : (i = i.match(/\./) ? "ol" : "ul", s = s.replace(/^(.*)(\n|$)/gm, "<li>$1</li>")), r = "<" + i + ">" + s + "</" + i + ">") : n[8] ? r = '<img src="' + de(n[8]) + '" alt="' + de(n[7]) + '">' : n[10] ? (m = m.replace("<a>", '<a href="' + de(n[11] || u[o.toLowerCase()]) + '">'), r = c() + "</a>") : n[9] ? r = "<a>" : n[12] || n[14] ? r = "<" + (i = "h" + (n[14] ? n[14].length : n[13] > "=" ? 1 : 2)) + ">" + Ke(n[12] || n[15], u) + "</" + i + ">" : n[16] ? r = "<code>" + de(n[16]) + "</code>" : (n[17] || n[1]) && (r = f(n[17] || "--"))), m += o, m += r;
  return (m + e.substring(p) + c()).replace(/^\n+|\n+$/g, "");
}
const nn = () => {
  const {
    activeModal: e,
    setActiveModal: t,
    restartNode: r,
    rollbackNode: o,
    getReleaseNotes: n,
    selectedBrands: s,
    selectedVersions: i
  } = B(), [l, d] = j(!1), [m, u] = j(null), p = e.node, f = e.type !== null && p !== null, c = e.targetVersion || (p ? i[p.node_id] : void 0) || p?.latest_version || p?.installed_version, h = oe(() => m ? Ke(m) : "", [m]);
  q(() => {
    if (e.type === "changelog" && p) {
      d(!0);
      const _ = e.targetVersion || i[p.node_id] || p.latest_version || p.installed_version, x = s[p.node_id] || p.brand;
      n(_, x).then((v) => {
        u(
          v || "No release notes available for this version."
        );
      }).finally(() => d(!1));
    } else
      u(null);
  }, [
    e.type,
    e.targetVersion,
    p,
    i,
    s,
    n
  ]);
  const b = () => {
    t(null);
  };
  return !f || !p ? null : /* @__PURE__ */ a(M, { children: [
    /* @__PURE__ */ a(
      Rt,
      {
        open: e.type === "restart",
        onClose: b,
        icon: /* @__PURE__ */ a(nt, { className: "h-5 w-5" }),
        iconContainerClass: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
        title: `Restart Controller (${p.mac_suffix})?`,
        description: /* @__PURE__ */ a(M, { children: [
          "This triggers a software reboot of ",
          /* @__PURE__ */ a("strong", { children: p.name }),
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
          await r(p.entry_id);
        }
      }
    ),
    /* @__PURE__ */ a(
      Rt,
      {
        open: e.type === "rollback",
        onClose: b,
        icon: /* @__PURE__ */ a(He, { className: "h-5 w-5" }),
        iconContainerClass: "bg-rose-500/10 text-rose-400 border border-rose-500/20",
        title: "Rollback Active Boot Partition?",
        description: /* @__PURE__ */ a(M, { children: [
          "The controller will immediately toggle its active partition from",
          " ",
          /* @__PURE__ */ a("span", { className: "font-mono text-sky-400 font-semibold", children: p.active_slot }),
          " ",
          "to the alternate slot",
          " ",
          /* @__PURE__ */ a("span", { className: "font-mono text-sky-400 font-semibold", children: p.active_slot === "ota_0" ? "ota_1" : "ota_0" }),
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
    e.type === "changelog" && /* @__PURE__ */ a(dt, { open: !0, onOpenChange: b, children: /* @__PURE__ */ a(Re, { className: "max-w-xl bg-ha-card border border-ha-border text-ha-text max-h-[80vh] flex flex-col rounded-xl shadow-2xl", children: [
      /* @__PURE__ */ a(Fe, { children: [
        /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ a(pe, { className: "h-5 w-5 text-sky-400" }),
          /* @__PURE__ */ a(Ve, { className: "text-base text-ha-text font-semibold flex items-center gap-2", children: [
            /* @__PURE__ */ a("span", { children: "Firmware Changelog" }),
            c && /* @__PURE__ */ a("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-400 border border-sky-500/30 font-medium", children: c })
          ] })
        ] }),
        /* @__PURE__ */ a(Te, { className: "text-xs text-ha-muted mt-1", children: "Official release notes and differential update summary from GitHub Releases." })
      ] }),
      /* @__PURE__ */ a("div", { className: "flex-1 overflow-y-auto my-3 p-4 rounded-lg bg-ha-bg border border-ha-border text-xs text-ha-text leading-relaxed select-text shadow-inner [&_h1]:text-sm [&_h1]:font-bold [&_h1]:text-ha-text [&_h1]:mb-2.5 [&_h2]:text-xs [&_h2]:font-bold [&_h2]:text-sky-400 [&_h2]:mt-3.5 [&_h2]:mb-1.5 [&_h3]:text-xs [&_h3]:font-semibold [&_h3]:text-ha-text [&_h3]:mt-2.5 [&_p]:mb-2 [&_p]:text-ha-muted [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-2 [&_ul]:space-y-1 [&_li]:text-ha-muted [&_li]:text-xs [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:bg-ha-card [&_code]:text-amber-300 [&_code]:font-mono [&_code]:text-[11px] [&_pre]:p-3 [&_pre]:rounded-lg [&_pre]:bg-slate-900/80 [&_pre]:border [&_pre]:border-ha-border/60 [&_pre]:overflow-x-auto [&_pre]:my-2 [&_a]:text-sky-400 [&_a]:underline [&_strong]:text-ha-text [&_strong]:font-semibold", children: l ? /* @__PURE__ */ a("div", { className: "flex items-center justify-center p-8 gap-2 text-ha-muted", children: [
        /* @__PURE__ */ a(se, { className: "h-4 w-4 animate-spin text-sky-400" }),
        /* @__PURE__ */ a("span", { children: "Loading release notes..." })
      ] }) : m ? /* @__PURE__ */ a("div", { dangerouslySetInnerHTML: { __html: h } }) : /* @__PURE__ */ a("span", { className: "text-ha-muted italic", children: "No release notes available for this version." }) }),
      /* @__PURE__ */ a(mt, { children: /* @__PURE__ */ a(
        T,
        {
          variant: "outline",
          size: "sm",
          onClick: b,
          className: "text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text",
          children: "Close"
        }
      ) })
    ] }) })
  ] });
};
function sn(e = /* @__PURE__ */ new Date()) {
  const t = (r, o = 2) => String(r).padStart(o, "0");
  return `${t(e.getHours())}:${t(e.getMinutes())}:${t(e.getSeconds())}.${t(e.getMilliseconds(), 3)}`;
}
const ln = () => {
  const { activeModal: e, setActiveModal: t, subscribeTerminal: r, sendTerminalData: o } = B(), n = e.type === "terminal" ? e.node : null, s = e.type === "terminal" && n !== null, [i, l] = j([]), [d, m] = j("connecting"), [u, p] = j(""), [f, c] = j(!0), [h, b] = j(!1), [_, x] = j(""), [v, $] = j(!1), k = ce(null);
  q(() => {
    if (!s || !n) return;
    l([]), m("connecting"), p("");
    let g, C = !0;
    return r(
      n.entry_id,
      (y) => {
        C && l((A) => [...A.slice(-499), y]);
      },
      (y) => {
        C && l(y);
      },
      (y, A) => {
        C && (m(
          y
        ), A && p(A));
      }
    ).then((y) => {
      C ? g = y : y();
    }), () => {
      C = !1, g && g();
    };
  }, [s, n, r]), q(() => {
    f && k.current && (k.current.scrollTop = k.current.scrollHeight);
  }, [i, f]);
  const U = () => {
    if (!k.current) return;
    const { scrollTop: g, scrollHeight: C, clientHeight: y } = k.current, A = C - g - y < 40;
    A !== f && c(A);
  }, E = () => {
    t(null);
  }, H = () => {
    if (i.length === 0) return;
    const g = i.map((C) => `[${C.timestamp}] ${C.text}`).join(`
`);
    navigator.clipboard.writeText(g), b(!0), setTimeout(() => b(!1), 2e3);
  }, F = () => {
    l([]);
  }, V = rt(
    async (g) => {
      const C = (g ?? _).trim();
      if (!(!C || !n || v)) {
        $(!0);
        try {
          const y = sn();
          l((A) => [
            ...A.slice(-499),
            { timestamp: y, text: `> ${C}`, level: "tx" }
          ]), await o(n.entry_id, C), g || x("");
        } finally {
          $(!1);
        }
      }
    },
    [_, n, v, o]
  );
  return !s || !n ? null : /* @__PURE__ */ a(dt, { open: !0, onOpenChange: E, children: /* @__PURE__ */ a(Re, { className: "max-w-4xl max-h-[92vh] flex flex-col p-4 sm:p-6 bg-slate-950 border border-slate-800 text-slate-100 rounded-xl shadow-2xl", children: [
    /* @__PURE__ */ a(Fe, { className: "border-b border-slate-800 pb-3", children: /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ a("div", { className: "h-9 w-9 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center", children: /* @__PURE__ */ a(Ze, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ a(Ve, { className: "text-base text-white font-semibold flex items-center gap-2", children: [
            /* @__PURE__ */ a("span", { children: "Diagnostic Stream" }),
            /* @__PURE__ */ a("span", { className: "font-mono text-xs font-normal text-slate-400", children: [
              "(",
              n.name || "OpenHVAC",
              " • ",
              n.host,
              ":8888)"
            ] })
          ] }),
          /* @__PURE__ */ a(Te, { className: "text-xs text-slate-400 mt-0.5", children: "On-demand raw diagnostic TCP stream and RS-485/UART bus monitor" })
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "flex items-center gap-2 pr-6", children: [
        /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono border border-slate-800 bg-slate-900", children: [
          d === "connected" && /* @__PURE__ */ a(M, { children: [
            /* @__PURE__ */ a("span", { className: "relative flex h-2 w-2", children: [
              /* @__PURE__ */ a("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }),
              /* @__PURE__ */ a("span", { className: "relative inline-flex rounded-full h-2 w-2 bg-emerald-500" })
            ] }),
            /* @__PURE__ */ a("span", { className: "text-emerald-400", children: "Online (8888)" })
          ] }),
          d === "connecting" && /* @__PURE__ */ a(M, { children: [
            /* @__PURE__ */ a(se, { className: "h-3 w-3 animate-spin text-amber-400" }),
            /* @__PURE__ */ a("span", { className: "text-amber-400", children: "Connecting..." })
          ] }),
          d === "disconnected" && /* @__PURE__ */ a(M, { children: [
            /* @__PURE__ */ a(zt, { className: "h-2 w-2 text-slate-500" }),
            /* @__PURE__ */ a("span", { className: "text-slate-400", children: "Disconnected" })
          ] }),
          d === "error" && /* @__PURE__ */ a(M, { children: [
            /* @__PURE__ */ a(zt, { className: "h-2 w-2 text-rose-500" }),
            /* @__PURE__ */ a("span", { className: "text-rose-400", title: u, children: "Error" })
          ] })
        ] }),
        /* @__PURE__ */ a(
          T,
          {
            variant: "outline",
            size: "sm",
            onClick: H,
            disabled: i.length === 0,
            className: "h-8 px-2.5 text-xs border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800 flex items-center gap-1.5",
            title: "Copy console logs to clipboard",
            children: h ? /* @__PURE__ */ a(M, { children: [
              /* @__PURE__ */ a(Pe, { className: "h-3.5 w-3.5 text-emerald-400" }),
              /* @__PURE__ */ a("span", { className: "text-emerald-400", children: "Copied" })
            ] }) : /* @__PURE__ */ a(M, { children: [
              /* @__PURE__ */ a(ho, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ a("span", { children: "Copy" })
            ] })
          }
        ),
        /* @__PURE__ */ a(
          T,
          {
            variant: "outline",
            size: "sm",
            onClick: F,
            disabled: i.length === 0,
            className: "h-8 px-2.5 text-xs border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800 flex items-center gap-1.5",
            title: "Clear terminal buffer",
            children: [
              /* @__PURE__ */ a(Vo, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ a("span", { children: "Clear" })
            ]
          }
        ),
        /* @__PURE__ */ a(
          T,
          {
            variant: "outline",
            size: "sm",
            onClick: () => c((g) => !g),
            className: `h-8 px-2.5 text-xs border-slate-800 flex items-center gap-1.5 ${f ? "bg-slate-800 text-sky-400 border-sky-500/30" : "bg-slate-900 text-slate-400 hover:bg-slate-800"}`,
            title: "Toggle sticky auto-scroll",
            children: [
              /* @__PURE__ */ a(Za, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ a("span", { children: f ? "Follow ON" : "Follow OFF" })
            ]
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ a(
      "div",
      {
        ref: k,
        onScroll: U,
        className: "my-3 flex-1 overflow-y-auto max-h-[58vh] min-h-[360px] bg-[#070a10] border border-slate-800/80 rounded-lg p-3 font-mono text-xs leading-relaxed select-text shadow-inner",
        children: i.length === 0 ? /* @__PURE__ */ a("div", { className: "h-full flex flex-col items-center justify-center text-slate-500 py-16", children: d === "connecting" ? /* @__PURE__ */ a(M, { children: [
          /* @__PURE__ */ a(se, { className: "h-6 w-6 animate-spin text-amber-400 mb-2" }),
          /* @__PURE__ */ a("p", { children: [
            "Connecting to ",
            n.host,
            ":8888..."
          ] }),
          /* @__PURE__ */ a("p", { className: "text-[11px] text-slate-600 mt-1", children: "Opening raw TCP diagnostic stream socket on demand" })
        ] }) : /* @__PURE__ */ a(M, { children: [
          /* @__PURE__ */ a(Ze, { className: "h-8 w-8 text-slate-600 mb-2" }),
          /* @__PURE__ */ a("p", { children: "Stream connected. Awaiting HVAC frames or telemetry..." })
        ] }) }) : /* @__PURE__ */ a("div", { className: "space-y-0.5", children: i.map((g, C) => {
          let y = "text-slate-300";
          return g.level === "rx" ? y = "text-emerald-400" : g.level === "tx" ? y = "text-cyan-400" : g.level === "error" ? y = "text-rose-400 font-semibold" : g.level === "warn" ? y = "text-amber-400" : g.level === "system" && (y = "text-purple-400"), /* @__PURE__ */ a(
            "div",
            {
              className: "flex items-start gap-2 py-0.5 hover:bg-slate-900/50 rounded px-1",
              children: [
                /* @__PURE__ */ a("span", { className: "text-slate-600 select-none shrink-0 font-mono text-[11px]", children: g.timestamp }),
                /* @__PURE__ */ a("span", { className: `break-all ${y}`, children: g.text })
              ]
            },
            C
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
            onClick: () => V("status"),
            className: "px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 font-mono text-[11px] transition-colors",
            children: "status"
          }
        ),
        /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            onClick: () => V("reboot"),
            className: "px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 font-mono text-[11px] transition-colors",
            children: "reboot"
          }
        ),
        /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            onClick: () => V("info"),
            className: "px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 font-mono text-[11px] transition-colors",
            children: "info"
          }
        )
      ] }),
      /* @__PURE__ */ a(
        "form",
        {
          onSubmit: (g) => {
            g.preventDefault(), V();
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
                  onChange: (g) => x(g.target.value),
                  placeholder: "Type command or packet bytes (e.g. status) and press Enter...",
                  disabled: d !== "connected" || v,
                  className: "w-full pl-7 pr-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 disabled:opacity-50"
                }
              )
            ] }),
            /* @__PURE__ */ a(
              T,
              {
                type: "submit",
                size: "sm",
                disabled: d !== "connected" || !_.trim() || v,
                className: "h-9 px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium rounded-lg flex items-center gap-1.5",
                children: [
                  v ? /* @__PURE__ */ a(se, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ a(Ao, { className: "h-3.5 w-3.5" }),
                  /* @__PURE__ */ a("span", { children: "Send" })
                ]
              }
            )
          ]
        }
      )
    ] })
  ] }) });
}, cn = () => {
  const {
    hass: e,
    fleetNodes: t,
    unmanagedCandidates: r,
    isRefreshing: o,
    expandedNodes: n,
    searchQuery: s,
    filterStatus: i,
    selectedBrands: l,
    selectedVersions: d,
    submitting: m,
    errors: u,
    setSearchQuery: p,
    setFilterStatus: f,
    expandAll: c,
    collapseAll: h,
    subscribeFleet: b,
    refreshFleet: _,
    probeNode: x,
    toggleAccordion: v,
    setSelectedBrand: $,
    setSelectedVersion: k,
    flashNode: U,
    batchFlash: E
  } = B(), H = ce(null);
  q(() => {
    let N;
    return b().then((R) => {
      N = R;
    }), x(), () => {
      N && N();
    };
  }, [b, x]), q(() => {
    const N = H.current;
    if (!N) return;
    let R = N.querySelector("ha-menu-button");
    R || (R = document.createElement("ha-menu-button"), N.appendChild(R)), e && (R.hass = e);
  }, [e]);
  const F = oe(() => {
    const N = s.toLowerCase().trim();
    return t.filter((R) => {
      if (i === "online" && R.is_online === !1 || i === "offline" && R.is_online !== !1 || i === "outdated" && (!R.latest_version || R.latest_version === R.installed_version))
        return !1;
      if (N) {
        const L = (R.name || "").toLowerCase().includes(N), ee = (R.area || "").toLowerCase().includes(N), Hr = (R.host || "").toLowerCase().includes(N), Rr = (R.mac || "").toLowerCase().includes(N), Fr = (R.brand || "").toLowerCase().includes(N), Vr = (R.mac_suffix || "").toLowerCase().includes(N);
        return L || ee || Hr || Rr || Fr || Vr;
      }
      return !0;
    });
  }, [t, s, i]), V = t.length, g = t.filter((N) => N.is_online !== !1).length, C = V - g, y = t.filter(
    (N) => N.latest_version && N.latest_version !== N.installed_version
  ).length, A = t.length > 0 && n.size === t.length;
  return /* @__PURE__ */ a("div", { className: "min-h-full flex flex-col bg-ha-bg text-ha-text font-sans selection:bg-sky-500/30", children: [
    /* @__PURE__ */ a(nn, {}),
    /* @__PURE__ */ a(ln, {}),
    /* @__PURE__ */ a("header", { className: "flex items-center justify-between border-b border-ha-border bg-ha-card px-4 sm:px-6 py-4 shadow-sm", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center gap-3.5", children: [
        /* @__PURE__ */ a(
          "div",
          {
            ref: H,
            className: "flex items-center md:hidden"
          }
        ),
        /* @__PURE__ */ a("div", { className: "h-10 w-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0", children: /* @__PURE__ */ a(Ce, { className: "h-6 w-6" }) }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ a("h1", { className: "text-lg sm:text-xl font-bold text-ha-text tracking-tight", children: "LinkerLabs Firmware Supervisory" }),
          /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted hidden sm:block", children: "OpenHVAC controller fleet & differential firmware manager" })
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "flex items-center gap-2.5", children: [
        y > 0 && /* @__PURE__ */ a(
          T,
          {
            size: "sm",
            onClick: () => E(),
            className: "hidden md:flex text-sm bg-amber-600 hover:bg-amber-500 text-white font-medium items-center gap-2 h-9 px-3.5",
            children: [
              /* @__PURE__ */ a(st, { className: "h-4 w-4" }),
              /* @__PURE__ */ a("span", { children: [
                "Update All (",
                y,
                ")"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ a(
          T,
          {
            variant: "outline",
            size: "sm",
            disabled: o,
            onClick: () => _(),
            className: "flex items-center gap-2 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 h-9 px-3.5",
            children: [
              /* @__PURE__ */ a(
                xr,
                {
                  className: `h-4 w-4 text-sky-400 ${o ? "animate-spin" : ""}`
                }
              ),
              /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: o ? "Checking Fleet..." : "Refresh" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ a("main", { className: "flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 space-y-5 pb-32", children: [
      /* @__PURE__ */ a(tn, {}),
      /* @__PURE__ */ a(an, { candidates: r }),
      /* @__PURE__ */ a("div", { className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-ha-card p-3.5 rounded-xl border border-ha-border", children: [
        /* @__PURE__ */ a("div", { className: "relative flex-1 min-w-[220px]", children: [
          /* @__PURE__ */ a($o, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ha-muted" }),
          /* @__PURE__ */ a(
            "input",
            {
              type: "text",
              value: s,
              onChange: (N) => p(N.target.value),
              placeholder: "Search controllers...",
              className: "w-full pl-10 pr-3.5 py-2 text-sm bg-ha-bg border border-ha-border rounded-lg text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-sky-500/50"
            }
          )
        ] }),
        /* @__PURE__ */ a("div", { className: "flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 select-none", children: [
          /* @__PURE__ */ a(
            ge,
            {
              id: "all",
              label: "All",
              count: V,
              active: i === "all",
              onClick: f
            }
          ),
          /* @__PURE__ */ a(
            ge,
            {
              id: "outdated",
              label: "Updates",
              count: y,
              active: i === "outdated",
              onClick: f
            }
          ),
          /* @__PURE__ */ a(
            ge,
            {
              id: "online",
              label: "Online",
              count: g,
              active: i === "online",
              onClick: f
            }
          ),
          /* @__PURE__ */ a(
            ge,
            {
              id: "offline",
              label: "Offline",
              count: C,
              active: i === "offline",
              onClick: f
            }
          ),
          /* @__PURE__ */ a("div", { className: "h-5 w-px bg-ha-border mx-1 shrink-0" }),
          /* @__PURE__ */ a(
            T,
            {
              variant: "outline",
              size: "sm",
              onClick: A ? h : c,
              className: "h-8 px-2.5 text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-white shrink-0 flex items-center gap-1.5",
              children: A ? /* @__PURE__ */ a(M, { children: [
                /* @__PURE__ */ a(ro, { className: "h-4 w-4" }),
                /* @__PURE__ */ a("span", { className: "hidden md:inline", children: "Collapse" })
              ] }) : /* @__PURE__ */ a(M, { children: [
                /* @__PURE__ */ a(ot, { className: "h-4 w-4" }),
                /* @__PURE__ */ a("span", { className: "hidden md:inline", children: "Expand" })
              ] })
            }
          )
        ] })
      ] }),
      F.length === 0 ? /* @__PURE__ */ a("div", { className: "text-center py-16 border border-dashed border-ha-border rounded-xl bg-ha-card/40 p-8", children: [
        /* @__PURE__ */ a(Ce, { className: "h-10 w-10 text-ha-muted mx-auto mb-3 opacity-50" }),
        /* @__PURE__ */ a("p", { className: "text-base font-medium text-ha-text", children: "No matching OpenHVAC controllers found" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted mt-1", children: "Try adjusting your search query or filter status." })
      ] }) : /* @__PURE__ */ a("div", { className: "space-y-4", children: F.map((N) => /* @__PURE__ */ a(
        rn,
        {
          node: N,
          isExpanded: n.has(N.node_id),
          selectedBrand: l[N.node_id] || N.brand,
          selectedVersion: d[N.node_id] || N.latest_version || N.installed_version,
          isSubmitting: !!m[N.node_id],
          errorMessage: u[N.node_id],
          onToggle: v,
          onBrandChange: $,
          onVersionChange: k,
          onFlash: U
        },
        N.node_id
      )) })
    ] })
  ] });
}, Pr = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}.\\!container{width:100%!important}.container{width:100%}@media(min-width:640px){.\\!container{max-width:640px!important}.container{max-width:640px}}@media(min-width:768px){.\\!container{max-width:768px!important}.container{max-width:768px}}@media(min-width:1024px){.\\!container{max-width:1024px!important}.container{max-width:1024px}}@media(min-width:1280px){.\\!container{max-width:1280px!important}.container{max-width:1280px}}@media(min-width:1536px){.\\!container{max-width:1536px!important}.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.inset-0{inset:0}.left-0{left:0}.left-3{left:.75rem}.left-3\\.5{left:.875rem}.right-2\\.5{right:.625rem}.right-4{right:1rem}.top-1\\/2{top:50%}.top-4{top:1rem}.top-full{top:100%}.z-50{z-index:50}.m-0{margin:0}.m-2{margin:.5rem}.-mx-1{margin-left:-.25rem;margin-right:-.25rem}.mx-1{margin-left:.25rem;margin-right:.25rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-3{margin-top:.75rem;margin-bottom:.75rem}.mb-1\\.5{margin-bottom:.375rem}.mb-2{margin-bottom:.5rem}.mb-3{margin-bottom:.75rem}.mb-4{margin-bottom:1rem}.mb-6{margin-bottom:1.5rem}.ml-1\\.5{margin-left:.375rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.mr-1{margin-right:.25rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-1\\.5{margin-top:.375rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.block{display:block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.h-10{height:2.5rem}.h-11{height:2.75rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-full{height:100%}.h-px{height:1px}.max-h-64{max-height:16rem}.max-h-\\[58vh\\]{max-height:58vh}.max-h-\\[80vh\\]{max-height:80vh}.max-h-\\[92vh\\]{max-height:92vh}.min-h-\\[360px\\]{min-height:360px}.min-h-full{min-height:100%}.min-h-screen{min-height:100vh}.w-10{width:2.5rem}.w-11{width:2.75rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-5{width:1.25rem}.w-6{width:1.5rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-full{width:100%}.w-px{width:1px}.min-w-0{min-width:0px}.min-w-\\[220px\\]{min-width:220px}.min-w-\\[8rem\\]{min-width:8rem}.max-w-4xl{max-width:56rem}.max-w-6xl{max-width:72rem}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-xl{max-width:36rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-not-allowed{cursor:not-allowed}.cursor-pointer{cursor:pointer}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-text{-webkit-user-select:text;-moz-user-select:text;user-select:text}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.items-stretch{align-items:stretch}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-3\\.5{gap:.875rem}.gap-4{gap:1rem}.space-y-0\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.125rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.125rem * var(--tw-space-y-reverse))}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-2\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.625rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.625rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-3\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.875rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.875rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.self-start{align-self:flex-start}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.break-all{word-break:break-all}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:1rem}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-sm{border-radius:calc(var(--radius) - 4px)}.rounded-xl{border-radius:.75rem}.border{border-width:1px}.border-b{border-bottom-width:1px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-amber-500\\/20{border-color:#f59e0b33}.border-amber-500\\/30{border-color:#f59e0b4d}.border-amber-500\\/40{border-color:#f59e0b66}.border-border{border-color:hsl(var(--border))}.border-cyan-500\\/30{border-color:#06b6d44d}.border-emerald-500\\/20{border-color:#10b98133}.border-emerald-500\\/30{border-color:#10b9814d}.border-fuchsia-500\\/25{border-color:#d946ef40}.border-fuchsia-500\\/30{border-color:#d946ef4d}.border-ha-border{border-color:var(--ha-card-border)}.border-indigo-500\\/30{border-color:#6366f14d}.border-rose-500\\/20{border-color:#f43f5e33}.border-rose-500\\/30{border-color:#f43f5e4d}.border-rose-900\\/50{border-color:#88133780}.border-sky-500\\/30{border-color:#0ea5e94d}.border-sky-500\\/40{border-color:#0ea5e966}.border-slate-700{--tw-border-opacity: 1;border-color:rgb(51 65 85 / var(--tw-border-opacity, 1))}.border-slate-700\\/50{border-color:#33415580}.border-slate-700\\/60{border-color:#33415599}.border-slate-800{--tw-border-opacity: 1;border-color:rgb(30 41 59 / var(--tw-border-opacity, 1))}.border-slate-800\\/80{border-color:#1e293bcc}.border-transparent{border-color:transparent}.border-violet-500\\/30{border-color:#8b5cf64d}.bg-\\[\\#070a10\\]{--tw-bg-opacity: 1;background-color:rgb(7 10 16 / var(--tw-bg-opacity, 1))}.bg-amber-500\\/10{background-color:#f59e0b1a}.bg-amber-500\\/15{background-color:#f59e0b26}.bg-amber-500\\/20{background-color:#f59e0b33}.bg-amber-500\\/\\[0\\.03\\]{background-color:#f59e0b08}.bg-amber-600{--tw-bg-opacity: 1;background-color:rgb(217 119 6 / var(--tw-bg-opacity, 1))}.bg-black\\/80{background-color:#000c}.bg-card{background-color:hsl(var(--card))}.bg-cyan-500\\/10{background-color:#06b6d41a}.bg-destructive{background-color:hsl(var(--destructive))}.bg-emerald-400{--tw-bg-opacity: 1;background-color:rgb(52 211 153 / var(--tw-bg-opacity, 1))}.bg-emerald-500{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.bg-emerald-500\\/10{background-color:#10b9811a}.bg-emerald-500\\/15{background-color:#10b98126}.bg-emerald-600{--tw-bg-opacity: 1;background-color:rgb(5 150 105 / var(--tw-bg-opacity, 1))}.bg-fuchsia-500\\/10{background-color:#d946ef1a}.bg-fuchsia-500\\/15{background-color:#d946ef26}.bg-ha-bg{background-color:var(--ha-bg)}.bg-ha-border{background-color:var(--ha-card-border)}.bg-ha-card{background-color:var(--ha-card)}.bg-indigo-500\\/10{background-color:#6366f11a}.bg-primary{background-color:hsl(var(--primary))}.bg-rose-500{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.bg-rose-500\\/10{background-color:#f43f5e1a}.bg-rose-500\\/20{background-color:#f43f5e33}.bg-rose-600{--tw-bg-opacity: 1;background-color:rgb(225 29 72 / var(--tw-bg-opacity, 1))}.bg-rose-600\\/20{background-color:#e11d4833}.bg-rose-950\\/40{background-color:#4c051966}.bg-rose-950\\/60{background-color:#4c051999}.bg-secondary{background-color:hsl(var(--secondary))}.bg-sky-400{--tw-bg-opacity: 1;background-color:rgb(56 189 248 / var(--tw-bg-opacity, 1))}.bg-sky-500{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.bg-sky-500\\/10{background-color:#0ea5e91a}.bg-sky-500\\/15{background-color:#0ea5e926}.bg-sky-600{--tw-bg-opacity: 1;background-color:rgb(2 132 199 / var(--tw-bg-opacity, 1))}.bg-slate-800{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.bg-slate-800\\/80{background-color:#1e293bcc}.bg-slate-900{--tw-bg-opacity: 1;background-color:rgb(15 23 42 / var(--tw-bg-opacity, 1))}.bg-slate-900\\/90{background-color:#0f172ae6}.bg-slate-950{--tw-bg-opacity: 1;background-color:rgb(2 6 23 / var(--tw-bg-opacity, 1))}.bg-transparent{background-color:transparent}.bg-violet-500\\/10{background-color:#8b5cf61a}.bg-white\\/20{background-color:#fff3}.bg-gradient-to-br{background-image:linear-gradient(to bottom right,var(--tw-gradient-stops))}.bg-gradient-to-r{background-image:linear-gradient(to right,var(--tw-gradient-stops))}.from-amber-500\\/10{--tw-gradient-from: rgb(245 158 11 / .1) var(--tw-gradient-from-position);--tw-gradient-to: rgb(245 158 11 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.from-amber-600{--tw-gradient-from: #d97706 var(--tw-gradient-from-position);--tw-gradient-to: rgb(217 119 6 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.from-fuchsia-700{--tw-gradient-from: #a21caf var(--tw-gradient-from-position);--tw-gradient-to: rgb(162 28 175 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.from-sky-500{--tw-gradient-from: #0ea5e9 var(--tw-gradient-from-position);--tw-gradient-to: rgb(14 165 233 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.via-ha-card{--tw-gradient-to: rgb(255 255 255 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--ha-card) var(--tw-gradient-via-position), var(--tw-gradient-to)}.to-amber-500{--tw-gradient-to: #f59e0b var(--tw-gradient-to-position)}.to-blue-600{--tw-gradient-to: #2563eb var(--tw-gradient-to-position)}.to-ha-card{--tw-gradient-to: var(--ha-card) var(--tw-gradient-to-position)}.to-sky-600{--tw-gradient-to: #0284c7 var(--tw-gradient-to-position)}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-2\\.5{padding:.625rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-6{padding:1.5rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-8{padding-left:2rem;padding-right:2rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-16{padding-top:4rem;padding-bottom:4rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-4{padding-top:1rem;padding-bottom:1rem}.pb-1{padding-bottom:.25rem}.pb-3{padding-bottom:.75rem}.pb-32{padding-bottom:8rem}.pl-10{padding-left:2.5rem}.pl-3{padding-left:.75rem}.pl-7{padding-left:1.75rem}.pr-3{padding-right:.75rem}.pr-3\\.5{padding-right:.875rem}.pr-6{padding-right:1.5rem}.pr-8{padding-right:2rem}.pt-0{padding-top:0}.pt-0\\.5{padding-top:.125rem}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.text-left{text-align:left}.text-center{text-align:center}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.font-sans{font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-base{font-size:1rem;line-height:1.5rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xs{font-size:.75rem;line-height:1rem}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.italic{font-style:italic}.leading-none{line-height:1}.leading-relaxed{line-height:1.625}.tracking-tight{letter-spacing:-.025em}.tracking-wide{letter-spacing:.025em}.tracking-wider{letter-spacing:.05em}.text-amber-100{--tw-text-opacity: 1;color:rgb(254 243 199 / var(--tw-text-opacity, 1))}.text-amber-200{--tw-text-opacity: 1;color:rgb(253 230 138 / var(--tw-text-opacity, 1))}.text-amber-200\\/80{color:#fde68acc}.text-amber-300{--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.text-amber-400{--tw-text-opacity: 1;color:rgb(251 191 36 / var(--tw-text-opacity, 1))}.text-card-foreground{color:hsl(var(--card-foreground))}.text-cyan-400{--tw-text-opacity: 1;color:rgb(34 211 238 / var(--tw-text-opacity, 1))}.text-destructive-foreground{color:hsl(var(--destructive-foreground))}.text-emerald-300{--tw-text-opacity: 1;color:rgb(110 231 183 / var(--tw-text-opacity, 1))}.text-emerald-400{--tw-text-opacity: 1;color:rgb(52 211 153 / var(--tw-text-opacity, 1))}.text-foreground{color:hsl(var(--foreground))}.text-fuchsia-300{--tw-text-opacity: 1;color:rgb(240 171 252 / var(--tw-text-opacity, 1))}.text-fuchsia-400{--tw-text-opacity: 1;color:rgb(232 121 249 / var(--tw-text-opacity, 1))}.text-fuchsia-400\\/80{color:#e879f9cc}.text-ha-muted{color:var(--ha-text-secondary)}.text-ha-text{color:var(--ha-text-primary)}.text-indigo-300{--tw-text-opacity: 1;color:rgb(165 180 252 / var(--tw-text-opacity, 1))}.text-muted-foreground{color:hsl(var(--muted-foreground))}.text-primary{color:hsl(var(--primary))}.text-primary-foreground{color:hsl(var(--primary-foreground))}.text-purple-400{--tw-text-opacity: 1;color:rgb(192 132 252 / var(--tw-text-opacity, 1))}.text-rose-200{--tw-text-opacity: 1;color:rgb(254 205 211 / var(--tw-text-opacity, 1))}.text-rose-300{--tw-text-opacity: 1;color:rgb(253 164 175 / var(--tw-text-opacity, 1))}.text-rose-300\\/80{color:#fda4afcc}.text-rose-400{--tw-text-opacity: 1;color:rgb(251 113 133 / var(--tw-text-opacity, 1))}.text-rose-400\\/60{color:#fb718599}.text-rose-500{--tw-text-opacity: 1;color:rgb(244 63 94 / var(--tw-text-opacity, 1))}.text-secondary-foreground{color:hsl(var(--secondary-foreground))}.text-sky-300{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.text-sky-400{--tw-text-opacity: 1;color:rgb(56 189 248 / var(--tw-text-opacity, 1))}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-300{--tw-text-opacity: 1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-slate-600{--tw-text-opacity: 1;color:rgb(71 85 105 / var(--tw-text-opacity, 1))}.text-violet-300{--tw-text-opacity: 1;color:rgb(196 181 253 / var(--tw-text-opacity, 1))}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline{text-decoration-line:underline}.underline-offset-2{text-underline-offset:2px}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-75{opacity:.75}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-inner{--tw-shadow: inset 0 2px 4px 0 rgb(0 0 0 / .05);--tw-shadow-colored: inset 0 2px 4px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.ring-1{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-amber-500\\/20{--tw-ring-color: rgb(245 158 11 / .2)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-100{transition-duration:.1s}.duration-150{transition-duration:.15s}.duration-200{transition-duration:.2s}.duration-300{transition-duration:.3s}@keyframes enter{0%{opacity:var(--tw-enter-opacity, 1);transform:translate3d(var(--tw-enter-translate-x, 0),var(--tw-enter-translate-y, 0),0) scale3d(var(--tw-enter-scale, 1),var(--tw-enter-scale, 1),var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity, 1);transform:translate3d(var(--tw-exit-translate-x, 0),var(--tw-exit-translate-y, 0),0) scale3d(var(--tw-exit-scale, 1),var(--tw-exit-scale, 1),var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))}}.animate-in{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.fade-in{--tw-enter-opacity: 0}.fade-in-50{--tw-enter-opacity: .5}.zoom-in-95{--tw-enter-scale: .95}.duration-100{animation-duration:.1s}.duration-150{animation-duration:.15s}.duration-200{animation-duration:.2s}.duration-300{animation-duration:.3s}.running{animation-play-state:running}:host{display:block;height:100%;box-sizing:border-box;overflow-y:auto;-webkit-overflow-scrolling:touch}:host,:root,.openhvac-scope,#ha-portal-root{--radius: .5rem;--ha-bg: var(--primary-background-color, #0b0f19);--ha-card: var(--card-background-color, var(--ha-card-background, #111827));--ha-card-subtle: var(--secondary-background-color, #1a2234);--ha-card-border: var(--divider-color, rgba(255, 255, 255, .12));--ha-primary: var(--primary-color, #0284c7);--ha-text-primary: var(--primary-text-color, #f3f4f6);--ha-text-secondary: var(--secondary-text-color, #9ca3af);--ha-success: var(--success-color, #10b981);--ha-warning: var(--warning-color, #f59e0b);--ha-error: var(--error-color, #ef4444);font-size:14px;line-height:1.5;font-family:var(--ha-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif);color:var(--ha-text-primary);background-color:var(--ha-bg)}.ha-react-app-root{min-height:100%;width:100%;box-sizing:border-box}*,*:before,*:after{box-sizing:border-box}::-webkit-scrollbar{width:6px;height:6px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#ffffff26;border-radius:3px}::-webkit-scrollbar-thumb:hover{background:#ffffff4d}.selection\\:bg-sky-500 *::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500 *::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30 *::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30 *::selection{background-color:#0ea5e94d}.selection\\:text-white *::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white *::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:bg-sky-500::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30::selection{background-color:#0ea5e94d}.selection\\:text-white::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.placeholder\\:text-slate-600::-moz-placeholder{--tw-text-opacity: 1;color:rgb(71 85 105 / var(--tw-text-opacity, 1))}.placeholder\\:text-slate-600::placeholder{--tw-text-opacity: 1;color:rgb(71 85 105 / var(--tw-text-opacity, 1))}.hover\\:bg-accent:hover{background-color:hsl(var(--accent))}.hover\\:bg-amber-500:hover{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.hover\\:bg-amber-500\\/\\[0\\.07\\]:hover{background-color:#f59e0b12}.hover\\:bg-destructive\\/80:hover{background-color:hsl(var(--destructive) / .8)}.hover\\:bg-destructive\\/90:hover{background-color:hsl(var(--destructive) / .9)}.hover\\:bg-emerald-500:hover{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.hover\\:bg-primary\\/80:hover{background-color:hsl(var(--primary) / .8)}.hover\\:bg-primary\\/90:hover{background-color:hsl(var(--primary) / .9)}.hover\\:bg-rose-500:hover{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.hover\\:bg-rose-500\\/30:hover{background-color:#f43f5e4d}.hover\\:bg-rose-600\\/40:hover{background-color:#e11d4866}.hover\\:bg-secondary\\/80:hover{background-color:hsl(var(--secondary) / .8)}.hover\\:bg-sky-500:hover{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-700:hover{--tw-bg-opacity: 1;background-color:rgb(51 65 85 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800:hover{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800\\/30:hover{background-color:#1e293b4d}.hover\\:bg-slate-800\\/40:hover{background-color:#1e293b66}.hover\\:bg-slate-900\\/50:hover{background-color:#0f172a80}.hover\\:from-amber-500:hover{--tw-gradient-from: #f59e0b var(--tw-gradient-from-position);--tw-gradient-to: rgb(245 158 11 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.hover\\:from-fuchsia-600:hover{--tw-gradient-from: #c026d3 var(--tw-gradient-from-position);--tw-gradient-to: rgb(192 38 211 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.hover\\:from-sky-400:hover{--tw-gradient-from: #38bdf8 var(--tw-gradient-from-position);--tw-gradient-to: rgb(56 189 248 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.hover\\:to-amber-400:hover{--tw-gradient-to: #fbbf24 var(--tw-gradient-to-position)}.hover\\:to-blue-500:hover{--tw-gradient-to: #3b82f6 var(--tw-gradient-to-position)}.hover\\:to-sky-500:hover{--tw-gradient-to: #0ea5e9 var(--tw-gradient-to-position)}.hover\\:text-accent-foreground:hover{color:hsl(var(--accent-foreground))}.hover\\:text-ha-text:hover{color:var(--ha-text-primary)}.hover\\:text-sky-300:hover{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.hover\\:text-white:hover{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:underline:hover{text-decoration-line:underline}.focus\\:border-emerald-500\\/50:focus{border-color:#10b98180}.focus\\:border-sky-500\\/50:focus{border-color:#0ea5e980}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-1:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-emerald-500\\/30:focus{--tw-ring-color: rgb(16 185 129 / .3)}.focus\\:ring-ring:focus{--tw-ring-color: hsl(var(--ring))}.focus\\:ring-sky-500:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(14 165 233 / var(--tw-ring-opacity, 1))}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-1:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-color: hsl(var(--ring))}.active\\:bg-rose-500\\/40:active{background-color:#f43f5e66}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-50:disabled{opacity:.5}@media(min-width:640px){.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:self-center{align-self:center}.sm\\:p-5{padding:1.25rem}.sm\\:p-6{padding:1.5rem}.sm\\:px-6{padding-left:1.5rem;padding-right:1.5rem}.sm\\:pb-0{padding-bottom:0}.sm\\:text-left{text-align:left}.sm\\:text-xl{font-size:1.25rem;line-height:1.75rem}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}.md\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.md\\:flex-row{flex-direction:row}.md\\:items-center{align-items:center}}@media(min-width:1024px){.lg\\:grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}}.\\[\\&_a\\]\\:text-sky-400 a{--tw-text-opacity: 1;color:rgb(56 189 248 / var(--tw-text-opacity, 1))}.\\[\\&_a\\]\\:underline a{text-decoration-line:underline}.\\[\\&_code\\]\\:rounded code{border-radius:.25rem}.\\[\\&_code\\]\\:bg-ha-card code{background-color:var(--ha-card)}.\\[\\&_code\\]\\:px-1\\.5 code{padding-left:.375rem;padding-right:.375rem}.\\[\\&_code\\]\\:py-0\\.5 code{padding-top:.125rem;padding-bottom:.125rem}.\\[\\&_code\\]\\:font-mono code{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.\\[\\&_code\\]\\:text-\\[11px\\] code{font-size:11px}.\\[\\&_code\\]\\:text-amber-300 code{--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.\\[\\&_h1\\]\\:mb-2\\.5 h1{margin-bottom:.625rem}.\\[\\&_h1\\]\\:text-sm h1{font-size:.875rem;line-height:1.25rem}.\\[\\&_h1\\]\\:font-bold h1{font-weight:700}.\\[\\&_h1\\]\\:text-ha-text h1{color:var(--ha-text-primary)}.\\[\\&_h2\\]\\:mb-1\\.5 h2{margin-bottom:.375rem}.\\[\\&_h2\\]\\:mt-3\\.5 h2{margin-top:.875rem}.\\[\\&_h2\\]\\:text-xs h2{font-size:.75rem;line-height:1rem}.\\[\\&_h2\\]\\:font-bold h2{font-weight:700}.\\[\\&_h2\\]\\:text-sky-400 h2{--tw-text-opacity: 1;color:rgb(56 189 248 / var(--tw-text-opacity, 1))}.\\[\\&_h3\\]\\:mt-2\\.5 h3{margin-top:.625rem}.\\[\\&_h3\\]\\:text-xs h3{font-size:.75rem;line-height:1rem}.\\[\\&_h3\\]\\:font-semibold h3{font-weight:600}.\\[\\&_h3\\]\\:text-ha-text h3{color:var(--ha-text-primary)}.\\[\\&_li\\]\\:text-xs li{font-size:.75rem;line-height:1rem}.\\[\\&_li\\]\\:text-ha-muted li{color:var(--ha-text-secondary)}.\\[\\&_p\\]\\:mb-2 p{margin-bottom:.5rem}.\\[\\&_p\\]\\:text-ha-muted p{color:var(--ha-text-secondary)}.\\[\\&_pre\\]\\:my-2 pre{margin-top:.5rem;margin-bottom:.5rem}.\\[\\&_pre\\]\\:overflow-x-auto pre{overflow-x:auto}.\\[\\&_pre\\]\\:rounded-lg pre{border-radius:var(--radius)}.\\[\\&_pre\\]\\:border pre{border-width:1px}.\\[\\&_pre\\]\\:bg-slate-900\\/80 pre{background-color:#0f172acc}.\\[\\&_pre\\]\\:p-3 pre{padding:.75rem}.\\[\\&_strong\\]\\:font-semibold strong{font-weight:600}.\\[\\&_strong\\]\\:text-ha-text strong{color:var(--ha-text-primary)}.\\[\\&_ul\\]\\:mb-2 ul{margin-bottom:.5rem}.\\[\\&_ul\\]\\:list-disc ul{list-style-type:disc}.\\[\\&_ul\\]\\:space-y-1 ul>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.25rem * var(--tw-space-y-reverse))}.\\[\\&_ul\\]\\:pl-5 ul{padding-left:1.25rem}', dn = mr({
  component: cn,
  styles: Pr,
  onHassChange: (e) => B.getState().setHass(e)
}), mn = ({
  hass: e,
  config: t
}) => {
  const r = B((L) => L.hass), o = B((L) => L.selectedBrands), n = B((L) => L.selectedVersions), s = B((L) => L.submitting), i = B((L) => L.errors), l = B((L) => L.setSelectedBrand), d = B((L) => L.setSelectedVersion), m = B((L) => L.flashEntity), u = e || r, p = G.useMemo(() => {
    if (t?.entity) return t.entity;
    if (u?.states) {
      const L = Object.keys(u.states).find(
        (ee) => ee.startsWith("update.linkerlabs_") || ee.startsWith("update.") && ee.includes("openhvac")
      );
      return L || Object.keys(u.states).find((ee) => ee.startsWith("update."));
    }
  }, [t?.entity, u?.states]), f = p ? u?.states[p] : void 0, c = f?.attributes || {}, h = !!(f && f.state !== "unavailable"), b = Math.min(Math.max(c.update_percentage ?? 0, 0), 100), _ = !!(c.in_progress || p && s[p]), x = (c.current_brand || "mitsubishi").toLowerCase(), v = c.installed_version || (f?.state !== "off" && f?.state !== "on" && f?.state !== "unavailable" ? f?.state : "v1.0.0") || "v1.0.0", $ = c.hw_revision || "Rev 1.0", k = c.active_partition || "ota_0", U = c.status_message || `Flashing target partition (${b}%)...`, E = c.available_brands && c.available_brands.length > 0 ? c.available_brands : [x], H = c.available_versions && c.available_versions.length > 0 ? c.available_versions : [];
  if (q(() => {
    if (p) {
      if (!o[p] && E.length > 0) {
        const L = E.includes(x) ? x : E[0];
        l(p, L);
      }
      if (!n[p]) {
        const L = c.latest_version || (H.length > 0 ? H[0] : "");
        L && d(p, L);
      }
    }
  }, [
    p,
    o,
    n,
    E,
    H,
    x,
    c.latest_version,
    l,
    d
  ]), !u || !p)
    return /* @__PURE__ */ a("div", { className: "p-4 text-xs text-ha-muted", children: "Searching for OpenHVAC firmware entities..." });
  if (!f)
    return /* @__PURE__ */ a("div", { className: "p-4 text-xs text-rose-400", children: [
      "Entity ",
      /* @__PURE__ */ a("strong", { children: p }),
      " not found in Home Assistant."
    ] });
  const F = o[p] || x, V = n[p] || c.latest_version || v, g = !!s[p], C = i[p], y = t?.title || c.device_name || (c.mac_suffix ? `OpenHVAC — ${c.mac_suffix}` : "OpenHVAC"), A = [
    c.serial_number ? `SN: ${c.serial_number}` : "Firmware Manager",
    c.area ? `Area: ${c.area}` : null,
    c.ip_address ? c.ip_address : null
  ].filter(Boolean), N = () => {
    m(p, F, V);
  }, R = !!c.latest_version && c.latest_version !== v;
  return /* @__PURE__ */ a("div", { className: "rounded-xl border border-ha-border bg-ha-card text-ha-text shadow-sm p-4 space-y-4 font-sans select-none", children: [
    /* @__PURE__ */ a("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ a("div", { className: "h-8 w-8 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0", children: /* @__PURE__ */ a(Ce, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ a("h3", { className: "text-sm font-semibold text-ha-text tracking-tight", children: y }),
          /* @__PURE__ */ a("p", { className: "text-[11px] text-ha-muted", children: A.join(" • ") })
        ] })
      ] }),
      /* @__PURE__ */ a(Io, { rev: $ })
    ] }),
    /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center gap-1.5", children: [
      c.mac_suffix && /* @__PURE__ */ a("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60", children: [
        "SN: ",
        c.mac_suffix
      ] }),
      /* @__PURE__ */ a(Uo, { isOnline: h }),
      /* @__PURE__ */ a(yr, { brand: x }),
      /* @__PURE__ */ a(Sr, { slot: k }),
      /* @__PURE__ */ a(kr, { version: v, hasUpdate: R }),
      R && c.release_scope && /* @__PURE__ */ a(Nr, { scope: c.release_scope }),
      R && c.is_prerelease && /* @__PURE__ */ a(Cr, {}),
      /* @__PURE__ */ a("span", { className: "text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 font-medium", children: [
        /* @__PURE__ */ a(Ge, { className: "h-3 w-3" }),
        " CRC-32 OK"
      ] })
    ] }),
    /* @__PURE__ */ a(
      Mr,
      {
        id: p,
        currentBrand: x,
        currentVersion: v,
        latestVersion: c.latest_version,
        availableBrands: E,
        availableBrandDescriptors: c.available_brand_descriptors,
        availableVersions: H,
        brandAvailableVersions: c.brand_available_versions,
        isOnline: h,
        isFlashing: _,
        progress: b,
        statusMessage: U,
        selectedBrand: F,
        selectedVersion: V,
        isSubmitting: g,
        errorMessage: C,
        onBrandChange: (L) => l(p, L),
        onVersionChange: (L) => d(p, L),
        onFlash: N,
        buttonLabel: "Flash Engine via LAN",
        compact: !0
      }
    )
  ] });
}, un = mr({
  component: mn,
  styles: Pr,
  cardSize: 4,
  getStubConfig: (e, t) => {
    if (t && t.length > 0) {
      const r = t.find(
        (o) => o.includes("firmware") || o.startsWith("update.")
      );
      if (r) return { entity: r };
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
  customElements.get("openhvac-card") || customElements.define("openhvac-card", un);
} catch {
}
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", dn);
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
  $a as HassErrorBoundary,
  un as OpenHVACCard,
  dn as OpenHVACPanel,
  dr as PortalContext,
  Sa as PortalProvider,
  Aa as adoptStylesheet,
  La as createAdoptedStylesheet,
  mr as createHassElement,
  Ca as usePortalContainer
};
