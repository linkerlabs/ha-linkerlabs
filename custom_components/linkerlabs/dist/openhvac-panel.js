var $, Ea, oe, Tt, Qe, Pa, Ye, za, zt, Ht, Ia, it = Symbol.for("pv"), Je = {}, et = [], an = /^m(i|n|o|s|text|space)$/, ot = Array.isArray, st = et.slice, se = Object.assign;
function fe(e) {
  e && e.parentNode && e.remove();
}
function Ne(e, t, a) {
  var n, i, o, s = {}, l = arguments.length;
  for (o in t) o == "key" ? n = t[o] : o == "ref" && typeof e != "function" ? i = t[o] : s[o] = t[o];
  return l > 2 && (s.children = l > 3 ? st.call(arguments, 2) : a), be(e, s, n, i, null);
}
function rn(e, t, a) {
  var n, i, o, s = se({}, e.props), l = arguments.length;
  for (o in t) o == "key" ? n = t[o] : o == "ref" && typeof e.type != "function" ? i = t[o] : s[o] = t[o];
  return l > 2 && (s.children = l > 3 ? st.call(arguments, 2) : a), be(e.type, s, n !== void 0 ? n : e.key, i !== void 0 ? i : e.ref, null);
}
function be(e, t, a, n, i) {
  var o = { type: e, props: t, key: a, ref: n, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: it, __v: i || ++Ea, __i: -1, __u: 0 };
  return !i && $.vnode && $.vnode(o), o;
}
function nn() {
  return { current: null };
}
function E(e) {
  return e.children;
}
function te(e, t) {
  this.props = e, this.context = t, this.__g = 0;
}
function ce(e, t) {
  if (t == null) return e.__ && ce(e.__, e.__i + 1);
  for (var a; t < e.__k.length; t++) if ((a = e.__k[t]) && a.__e) return a.__e;
  return typeof e.type != "function" || e.props.__P ? null : ce(e);
}
function on(e) {
  var t, a = e.__v, n = a.__e, i = [], o = [], s = e.__P;
  s && ((t = se({ constructor: it }, a)).__v = a.__v + 1, $.vnode && $.vnode(t), It(s, t, a, e.__n, s.namespaceURI, 32 & a.__u ? [n] : null, i, n || ce(a), 32 & a.__u, o), t.__v = a.__v, t.__.__k[t.__i] = t, Ya(i, t, o), a.__ = a.__e = null, t.__e != n && Ba(t));
}
function Ba(e) {
  if ((e = e.__) && e.__c && !e.props.__P) return e.__e = null, e.__k.some(function(t) {
    return t && (e.__e = t.__e);
  }), Ba(e);
}
function Mt(e) {
  (8 & e.__g || (e.__g |= 8, oe.push(e), Qe++)) && Tt == $.debounceRendering || ((Tt = $.debounceRendering) || queueMicrotask)(ja);
}
function ja() {
  try {
    for (var e, t = 1; oe.length; ) oe.length > t && oe.sort(Pa), e = oe.shift(), t = oe.length, 8 & e.__g && on(e);
  } finally {
    (Qe = oe.length) && (Tt || queueMicrotask)(ja);
  }
}
function Ua(e, t, a, n, i, o, s, l, c, d, u) {
  var m, p, h, g, f, b, v = n.__k || et, w = t.length;
  for (c = sn(a, t, v, c, w), m = 0; m < w; m++) (h = a.__k[m]) != null && (p = ~h.__i && v[h.__i] || Je, h.__i = m, b = It(e, h, p, i, o, s, l, c, d, u), g = h.__e, (p.ref != h.ref || 8 & p.__u) && (p.ref && Bt(p.ref, null, h, p), h.ref && u.push(h.ref, h.__c || g, h)), f = f || g, 4 & h.__u ? (c = Wa(h, c, e, !p.__v), p.__e && (p.__e = null)) : typeof h.type == "function" && b !== void 0 ? c = b : g && (c = g.nextSibling), h.__u &= -21);
  return a.__e = f, c;
}
function sn(e, t, a, n, i) {
  var o, s, l, c, d, u, m, p, h, g = a.length, f = g, b = 0, v = 0, w = e.__k = Array(i);
  for (o = 0; o < i; o++) (s = t[o]) != null && typeof s != "boolean" && typeof s != "function" ? (typeof s != "object" || s.constructor === String ? s = w[o] = be(null, s) : ot(s) ? s = w[o] = be(E, { children: s }) : s.constructor === it && s.__b ? s = w[o] = be(s.type, s.props, s.key, s.ref, s.__v) : w[o] = s, c = o + b, s.__ = e, s.__b = e.__b + 1, l = null, ~(d = s.__i = ln(s, a, c, f)) && (f--, (l = a[d]) && (l.__u |= 2)), l && l.__v ? (s.__u |= 16, d == c - 1 ? b-- : d == c + 1 ? b++ : d != c && (d > c ? b-- : b++, v = 1)) : (~d || (i > g ? b-- : i < g && b++), typeof s.type != "function" && (s.__u |= 4))) : w[o] = null;
  if (v) {
    for (u = [], m = [], o = 0; o < i; o++) if ((s = w[o]) && 16 & s.__u) {
      for (b = 0, p = u.length; b < p; ) u[h = b + p >> 1] < s.__i ? b = h + 1 : p = h;
      u[b] = s.__i, m[o] = b + 1;
    }
    for (b = u.length; o--; ) m[o] && (m[o] == b ? b-- : w[o].__u |= 4);
  }
  if (f) for (o = 0; o < g; o++) !(l = a[o]) || 2 & l.__u || (l.__e == n && (n = ce(l)), jt(l, l));
  return n;
}
function Wa(e, t, a, n) {
  var i, o, s, l;
  if (typeof e.type == "function") {
    if (e.props.__P) return t;
    if (i = e.__k) for (o = 0; o < i.length; o++) i[o] && (i[o].__ = e, t = Wa(i[o], t, a, !1));
    return t;
  }
  for (t && !t.parentNode && (t = ce(e)) && !t.parentNode && (t = null), s = e.__e, l = t; l && l.nodeType == 8; ) l = l.nextSibling;
  for (s != l && (!n && a.moveBefore && s.parentNode ? a.moveBefore(s, t) : a.insertBefore(s, t || null)), t = s; (t = t && t.nextSibling) && t.nodeType == 8 && !t.data.startsWith("$s"); ) ;
  return t;
}
function ve(e, t) {
  return t = t || [], e != null && typeof e != "boolean" && (ot(e) ? e.some(function(a) {
    ve(a, t);
  }) : t.push(e)), t;
}
function ln(e, t, a, n) {
  var i, o = e.key, s = e.type, l = t[a], c = l && !(2 & l.__u);
  if (l === null && o == null || c && o == l.key && s == l.type) return a;
  if (n > (c ? 1 : 0)) {
    for (i = a - 1; i >= 0; i--) if ((l = t[i]) && !(2 & l.__u) && o == l.key && s == l.type) return i;
    for (i = a + 1; i < t.length; i++) if ((l = t[i]) && !(2 & l.__u) && o == l.key && s == l.type) return i;
  }
  return -1;
}
function na(e, t, a) {
  a == null && (a = ""), t[0] == "-" ? e.setProperty(t, a) : e[t] = a;
}
function Ue(e, t, a, n, i) {
  var o, s;
  if (t == "style") if (typeof a == "string") e.style.cssText = a;
  else {
    if (typeof n == "string" && (e.style.cssText = n = ""), n) for (t in n) a && t in a || na(e.style, t);
    if (a) for (t in a) n && a[t] == n[t] || na(e.style, t, a[t]);
  }
  else if (t[0] == "o" && t[1] == "n") typeof a != "function" && (a = null), typeof n != "function" && (n = null), (e.__e || (e.__e = {}))[t] = a, a && n || (s = Ht[t] || (Ht[t] = cn(t)), (e.__a || (e.__a = {}))[t] = zt, o = t != (t = t.replace(za, "$1")), (t = t.slice(2))[0] < "a" && (t = t.toLowerCase()), a ? e.addEventListener(t, s, o) : e.removeEventListener(t, s, o));
  else {
    if (i == "http://www.w3.org/2000/svg") t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
    else if (t != "width" && t != "height" && t != "href" && t != "list" && t != "form" && t != "tabIndex" && t != "download" && t != "rowSpan" && t != "colSpan" && t != "role" && t != "popover" && t in e) try {
      return void (e[t] = a ?? "");
    } catch {
    }
    if (typeof a == "function") return;
    a == null || a === !1 && t[4] != "-" ? e.removeAttribute(t) : e.setAttribute(t, t == "popover" && a == 1 ? "" : a);
  }
}
function cn(e) {
  return function(t) {
    var a = this.__e;
    if (a) {
      if (a = a[e], t[Ye] == null) t[Ye] = zt++;
      else if (t[Ye] < this.__a[e]) return;
      return a($.event ? $.event(t) : t);
    }
  };
}
function It(e, t, a, n, i, o, s, l, c, d) {
  var u, m, p, h, g, f, b, v, w, _, A, T, y, V, F, P, x, M, R = t.type;
  if (t.constructor !== it) return null;
  128 & a.__u && (c = 32 & a.__u, u = a.__c.__z) && (t.__u |= c, m = o = [], u.nodeType == 8 ? l = qe(u, o) : o.push(u), l = o[0] || l), (u = $.__b) && u(t);
  e: if (typeof R == "function") {
    p = s.length;
    try {
      if (v = t.props, w = (u = R.prototype) && u.render, _ = (u = R.contextType) && n[u.__c], A = u ? _ ? _.props.value : u.__ : n, (h = a.__c) ? (t.__c = h, 2 & h.__g && (h.__g |= 1)) : (w ? t.__c = h = new R(v, A) : (t.__c = h = new te(v, A), h.constructor = R, h.render = un), _ && _.sub(h), h.state || (h.state = {}), h.__n = n, h.__g |= 8, h.__h = [], h.__k = []), w && (h.__s || (h.__s = h.state), R.getDerivedStateFromProps && (h.__s == h.state && (h.__s = se({}, h.__s)), se(h.__s, R.getDerivedStateFromProps(v, h.__s)))), g = h.props, f = h.state, h.__v = t, a.__c) {
        if (v !== g && w && !R.getDerivedStateFromProps && h.componentWillReceiveProps && h.componentWillReceiveProps(v, A), t.__v == a.__v && !(8 & h.__g) || !(4 & h.__g) && h.shouldComponentUpdate && h.shouldComponentUpdate(v, h.__s, A) === !1) {
          t.__v != a.__v && (h.props = v, h.state = h.__s, h.__g &= -9), t.__e = a.__e, t.__k = a.__k, t.__k.some(function(D) {
            D && (D.__ = t);
          }), et.push.apply(h.__h, h.__k), h.__k = [], h.__h.length && s.push(h), l = ce(a);
          break e;
        }
        h.componentWillUpdate && h.componentWillUpdate(v, h.__s, A), w && h.componentDidUpdate && h.__h.push(function() {
          h.componentDidUpdate(g, f, b);
        });
      } else w && !R.getDerivedStateFromProps && h.componentWillMount && h.componentWillMount(), w && h.componentDidMount && h.__h.push(h.componentDidMount);
      h.context = A, h.props = v, h.__P = e, h.__g &= -5, T = $.__r, y = w ? 25 : 0;
      do
        h.__g &= -9, T && T(t), u = h.render(h.props, h.state = h.__s, h.context);
      while (8 & h.__g && ++y < 25);
      w && (et.push.apply(h.__h, h.__k), h.__k = []), h.state = h.__s, h.getChildContext && (n = se({}, n, h.getChildContext())), w && a.__c && h.getSnapshotBeforeUpdate && (b = h.getSnapshotBeforeUpdate(g, f)), V = u && u.type === E && u.key == null ? u.props.children : u, v.__P && (u = l, i = (e = v.__P).namespaceURI, c = o = null, a.props && a.props.__P != e && (a.__k.some(function(D) {
        D && jt(D, D);
      }), a.__k = null), l = a.__k ? ce(a, 0) : null), l = Ua(e, ot(V) ? V : [V], t, a, n, i, o, s, l, c, d), v.__P && (t.__e = null, l = u), t.__u &= -161, m && m.some(fe), h.__h.length && s.push(h), 1 & h.__g && (h.__g &= -4);
    } catch (D) {
      if (s.length = p, t.__v = null, c || o) if (D && D.then) {
        if (t.__u |= 128 | c, o) {
          for (~(x = o.indexOf(l || void 0)) || (x = o.length); (M = o[x - 1]) && M.nodeType == 8; ) x--;
          for (; x < o.length; x++) if (M = o[x]) if (o[x] = null, F) {
            if (M == P) break;
          } else {
            if (M.nodeType != 8) break;
            M.data.startsWith("$s") && (P = qe(F = M));
          }
        }
        if (!F) {
          for (; l && l.nodeType == 8 && l.nextSibling; ) l = l.nextSibling;
          F = l;
        }
        (u = qe(F = t.__c.__z || (t.__c.__z = F))) ? (t.__e = F, l = u) : t.__e = l, l = l && l.nextSibling;
      } else o && o.some(fe);
      else t.__e = a.__e;
      t.__k || (t.__k = a.__k || []), D && D.then || Za(t), $.__e(D, t, a);
    }
  } else l = t.__e = dn(a.__e, t, a, n, i, o, s, c, d, e);
  return (u = $.diffed) && u(t), l;
}
function qe(e, t) {
  if (e && e.nodeType == 8 && e.data.startsWith("$s")) for (var a = 1; e = e.nextSibling; ) {
    if (e.nodeType == 8) {
      if (e.data.startsWith("$s")) a++;
      else if (e.data.startsWith("/$s") && !--a) return e;
    }
    t && t.push(e);
  }
}
function Za(e) {
  e && (e.__c && (e.__c.__g |= 4), e.__k && e.__k.some(Za));
}
function Ya(e, t, a) {
  for (var n = 0; n < a.length; ) Bt(a[n++], a[n++], a[n++]);
  $.__c && $.__c(t, e), e.some(function(i) {
    try {
      e = i.__h, i.__h = [], e.some(function(o) {
        o.call(i);
      });
    } catch (o) {
      $.__e(o, i.__v);
    }
  });
}
function dn(e, t, a, n, i, o, s, l, c, d) {
  var u, m, p, h, g, f, b, v, w = a.props || Je, _ = t.props, A = t.type;
  if (A == "svg" ? i = "http://www.w3.org/2000/svg" : A == "math" ? i = "http://www.w3.org/1998/Math/MathML" : i || (i = "http://www.w3.org/1999/xhtml"), o) {
    for (u = 0; u < o.length; u++) if ((g = o[u]) && (A ? g.localName == A : g.nodeType == 3)) {
      e = g, o[u] = null;
      break;
    }
  }
  if (!e) {
    if (v = d.ownerDocument || document, !A) return v.createTextNode(_);
    e = v.createElementNS(i, A, _.is ? _ : d), l && ($.__m && $.__m(t, o), l = !1), o = null;
  }
  if (A) {
    if (d = A == "template" && e.content || e, o = A == "textarea" && _.defaultValue != null ? null : o && st.call(d.childNodes), !l && o) for (w = {}, u = 0; u < e.attributes.length; u++) w[(g = e.attributes[u]).name] = g.value;
    for (u in w) g = w[u], u == "dangerouslySetInnerHTML" ? p = g : u == "children" || u in _ || u == "value" && "defaultValue" in _ || u == "checked" && "defaultChecked" in _ || Ue(e, u, null, g, i);
    for (u in _) g = _[u], u == "children" ? h = g : u == "dangerouslySetInnerHTML" ? m = g : u == "value" ? f = g : u == "checked" ? b = g : l && typeof g != "function" || w[u] === g || Ue(e, u, g, w[u], i);
    m ? (l || p && (m.__html == p.__html || m.__html == e.innerHTML) || (e.innerHTML = m.__html), t.__k = []) : (p && (e.textContent = ""), (A == "foreignObject" || i == "http://www.w3.org/1998/Math/MathML" && an.test(A)) && (i = "http://www.w3.org/1999/xhtml"), Ua(d, ot(h) ? h : [h], t, a, n, i, o, s, o ? o[0] : a.__k && ce(a, 0), l, c), o && o.some(fe)), l && A != "textarea" || (u = "value", A == "progress" && f == null ? e.removeAttribute(u) : f == null || f === e[u] && (A != "progress" || f) || Ue(e, u, f, w[u], i), u = "checked", b != null && b != e[u] && Ue(e, u, b, w[u], i));
  } else w === _ || l && e.data == _ || (e.data = _);
  return e;
}
function Bt(e, t, a, n) {
  try {
    typeof e == "function" ? t ? t.__x = e(t) || 1 : n && (n = n.__c || n.__e) && (t = n.__x) && (n.__x = null, typeof t == "function" ? t() : e(null)) : e.current = t;
  } catch (i) {
    $.__e(i, a);
  }
}
function jt(e, t, a) {
  var n, i, o, s;
  if ($.unmount && $.unmount(e), !(n = e.ref) || n.current && n.current != e.__e || Bt(n, null, t, e), n = e.__c) {
    if (n.componentWillUnmount) try {
      n.componentWillUnmount();
    } catch (l) {
      $.__e(l, t);
    }
    n.__P = n.__n = null;
  }
  if (n = e.__k) for (s = 0; s < n.length; s++) n[s] && jt(n[s], t, typeof e.type != "function" || a && !e.props.__P);
  !a && (n = e.__c) && (n = n.__z) && (i = qe(n, o = [])) && (n == e.__e && o.some(fe), fe(i), fe(n)), a || fe(e.__e), e.__e = e.__c = e.__ = null;
}
function un(e, t, a) {
  return this.constructor(e, a);
}
function Ut(e, t) {
  var a, n, i, o;
  $.__ && $.__(e, t), t.nodeType == 9 && (t = t.documentElement), n = (a = e && 32 & e.__u) ? null : t.__k, t.__k = be(E, { children: [e] }), i = [], o = [], It(t, t.__k, n || Je, Je, t.namespaceURI, n ? null : t.firstChild ? st.call(t.childNodes) : null, i, n ? n.__e : t.firstChild, a, o), Ya(i, t.__k, o), t.__k.props.children = null;
}
function hn(e, t) {
  e && typeof e == "object" && (e.__u |= 32), Ut(e, t);
}
function Wt(e) {
  function t(a) {
    var n, i;
    return this.getChildContext || (n = /* @__PURE__ */ new Set(), (i = {})[t.__c] = this, this.getChildContext = function() {
      return i;
    }, this.shouldComponentUpdate = function(o) {
      this.props.value != o.value && n.forEach(function(s) {
        s.__g |= 4, Mt(s);
      });
    }, this.sub = function(o) {
      n.add(o);
      var s = o.componentWillUnmount;
      o.componentWillUnmount = function() {
        n.delete(o), s && s.call(o);
      };
    }), a.children;
  }
  return t.__c = "__cC" + Ia++, t.__ = e, t.Provider = (t.Consumer = function(a, n) {
    return a.children(n);
  }).contextType = t, t;
}
function mn(e) {
  return e.children;
}
function pn(e, t) {
  return be(mn, { __P: t, children: e });
}
$ = { __e: function(e, t, a, n) {
  for (var i, o, s; t = t.__; ) if ((i = t.__c) && !(1 & i.__g)) {
    i.__g |= 4;
    try {
      if ((s = (o = i.constructor) && o.getDerivedStateFromError) && i.setState(o.getDerivedStateFromError(e)), i.componentDidCatch && (i.componentDidCatch(e, n || {}), s = 1), s && 8 & i.__g) return void (i.__g |= 2);
    } catch (l) {
      e = l;
    }
  }
  throw Qe = 0, e;
} }, Ea = 0, te.prototype.setState = function(e, t) {
  var a = this.__s;
  a && a != this.state || (a = this.__s = se({}, this.state)), typeof e == "function" && (e = e(se({}, a), this.props)), e && (se(a, e), this.__v && (t && this.__k.push(t), Mt(this)));
}, te.prototype.forceUpdate = function(e) {
  this.__v && (this.__g |= 4, e && this.__h.push(e), Mt(this));
}, te.prototype.render = E, oe = [], Qe = 0, Pa = function(e, t) {
  return e.__v.__b - t.__v.__b;
}, Ye = Symbol(), za = /(PointerCapture)$|Capture$/i, zt = 0, Ht = {}, Ia = 0;
var fn = Symbol.for("pv"), gn = 0;
function r(e, t, a, n, i, o) {
  t || (t = {});
  var s, l, c = t;
  if ("ref" in c && typeof e != "function") for (l in c = {}, t) l == "ref" ? s = t[l] : c[l] = t[l];
  var d = { type: e, props: c, key: a, ref: s, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: fn, __v: --gn, __i: -1, __u: 0 };
  return $.vnode && $.vnode(d), d;
}
var de, Z, xt, ia, Vt = Object.is, Ce = 0, qa = [], $t = [], W = $, oa = W.__b, sa = W.__r, la = W.diffed, ca = W.__c, da = W.unmount, ua = W.__;
function Ae(e, t) {
  W.__h && W.__h(Z, e, Ce || t), Ce = 0;
  var a = Z.__H || (Z.__H = { __: [], __h: [] });
  return e >= a.__.length && a.__.push({}), a.__[e];
}
function L(e) {
  return Ce = 1, Zt(Qa, e);
}
function Zt(e, t, a) {
  var n = Ae(de++, 2);
  if (n.t = e, !n.__c && (n.__ = [a ? a(t) : Qa(void 0, t), function(o) {
    var s = (n.__N || n.__)[0], l = n.t(s, o);
    Vt(s, l) || (n.__N = [l, n.__[1]], n.__c.setState({}));
  }], n.__c = Z, !Z.__f)) {
    Z.__f = !0;
    var i = Z.shouldComponentUpdate;
    Z.shouldComponentUpdate = function(o, s, l) {
      var c = this.__H;
      if (!c) return !0;
      var d = !1, u = this.props != o;
      if (c.__.some(function(p) {
        p.__N && (d = !0, Vt(p.__[0], p.__N[0]) || (u = !0));
      }), i) {
        var m = i.call(this, o, s, l);
        return d ? m || u : m;
      }
      return !d || u;
    };
  }
  return n.__;
}
function U(e, t) {
  var a = Ae(de++, 3);
  !W.__s && Yt(a.__H, t) && (a.__P = !0, a.__ = e, a.u = t, Z.__H.__h.push(a));
}
function Se(e, t) {
  var a = Ae(de++, 4);
  !W.__s && Yt(a.__H, t) && (a.__P = !1, a.__ = e, a.u = t, Z.__h.push(a));
}
function K(e) {
  return Ce = 5, X(function() {
    return { current: e };
  }, []);
}
function Ga(e, t, a) {
  Ce = 6, Se(function() {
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
function X(e, t) {
  var a = Ae(de++, 7);
  return Yt(a.__H, t) && (a.__ = e(), a.__H = t), a.__;
}
function G(e, t) {
  return Ce = 8, X(function() {
    return e;
  }, t);
}
function Ee(e) {
  var t = Z.context[e.__c], a = Ae(de++, 9);
  return a.c = e, t ? (a.__ == null && (a.__ = !0, t.sub(Z)), t.props.value) : e.__;
}
function Ka(e, t) {
  W.useDebugValue && W.useDebugValue(t ? t(e) : e);
}
function Xa() {
  var e = Ae(de++, 11);
  if (!e.__) {
    for (var t = Z.__v; !t.__m && t.__; ) t = t.__;
    var a = t.__m || (t.__m = [0, 0]);
    e.__ = "P" + a[0] + "-" + a[1]++;
  }
  return e.__;
}
function bn() {
  var e;
  do {
    for (; e = $t.shift(); ) try {
      $e(e);
    } catch (a) {
      W.__e(a, { __: (e = e.__P) && e.__v });
    }
    for (; e = qa.shift(); ) {
      var t = e.__H;
      if (e.__P && t) try {
        t.__h.some($e), t.__h.some(Rt), t.__h = [];
      } catch (a) {
        t.__h = [], W.__e(a, e.__v);
      }
    }
  } while ($t.length);
}
W.__b = function(e) {
  Z = null, oa && oa(e);
}, W.__ = function(e, t) {
  e && t.__k && t.__k.__m && (e.__m = t.__k.__m), ua && ua(e, t);
}, W.__r = function(e) {
  sa && sa(e), de = 0;
  var t = (Z = e.__c).__H;
  t && (xt == Z ? Z.__h = [] : (t.__h.some($e), t.__h.some(Rt), de = 0), t.__h = [], t.__.some(function(a) {
    a.__N && (a.__ = a.__N), a.u = a.__N = void 0;
  })), xt = Z;
}, W.diffed = function(e) {
  la && la(e);
  var t = e.__c;
  t && t.__H && (t.__H.__h.length && ma(qa.push(t)), t.__H.__.some(function(a) {
    a.u && (a.__H = a.u);
  })), xt = Z = null;
}, W.__c = function(e, t) {
  t.some(function(a) {
    try {
      a.__h.some($e), a.__h = a.__h.filter(function(n) {
        return !n.__ || Rt(n);
      });
    } catch (n) {
      a.__h = [function() {
        throw n;
      }];
    }
  }), ca && ca(e, t);
}, W.unmount = function(e) {
  da && da(e);
  var t, a, n = e.__c;
  n && n.__H && (n.__H.__.some(function(i) {
    try {
      if (i.__P && i.__c) {
        if (a === void 0) {
          for (a = e.__; a && (!a.__c || !a.__c.__P); ) a = a.__;
          a = a && a.__c;
        }
        i.__P = a, ma($t.push(i));
      } else $e(i);
    } catch (o) {
      t = o;
    }
  }), n.__H = void 0, t && W.__e(t, n.__v));
};
var ha = typeof requestAnimationFrame == "function";
function vn(e) {
  var t, a = function() {
    clearTimeout(n), ha && cancelAnimationFrame(t), setTimeout(e);
  }, n = setTimeout(a, 35);
  ha && (t = requestAnimationFrame(a));
}
function ma(e) {
  e != 1 && ia == W.requestAnimationFrame || ((ia = W.requestAnimationFrame) || vn)(bn);
}
function $e(e) {
  var t = Z, a = e.__c;
  typeof a == "function" && (e.__c = void 0, a()), Z = t;
}
function Rt(e) {
  var t = Z;
  e.__c = e.__(), Z = t;
}
function Yt(e, t) {
  return !e || e.length != t.length || t.some(function(a, n) {
    return !Vt(a, e[n]);
  });
}
function Qa(e, t) {
  return typeof t == "function" ? t(e) : t;
}
var pa = function(e, t, a) {
  return e == null ? null : ve(ve(e).map(t.bind(a)));
}, wn = { map: pa, forEach: pa, count: function(e) {
  return e ? ve(e).length : 0;
}, only: function(e) {
  var t = ve(e);
  if (t.length != 1) throw "Children.only";
  return t[0];
}, toArray: ve }, tt = Object.assign;
function Dt(e, t) {
  for (var a in e) if (a != "__source" && e[a] !== t[a]) return !0;
  for (var n in t) if (n != "__source" && !(n in e)) return !0;
  return !1;
}
var xn = /^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;
function _n() {
  function e(t, a) {
    this.props = t, this.context = a;
  }
  return (e.prototype = new te()).isPureReactComponent = !0, e.prototype.shouldComponentUpdate = function(t, a) {
    return Dt(this.props, t) || Dt(this.state, a);
  }, e;
}
var yn = /* @__PURE__ */ _n(), kn = Symbol.for("react.forward_ref");
function ne(e) {
  function t(a) {
    var n = tt({}, a);
    return delete n.ref, e(n, a.ref || null);
  }
  return t.$$typeof = kn, t.render = e, t.prototype.isReactComponent = !0, t.displayName = "ForwardRef(" + (e.displayName || e.name) + ")", t;
}
function Ja(e) {
  e();
}
function er(e) {
  return e;
}
function tr() {
  return [!1, Ja];
}
var ar = Se;
function Nn(e) {
  var t = K(e);
  return t.current = e, function() {
    return t.current.apply(void 0, arguments);
  };
}
function Cn(e, t) {
  function a(i) {
    var o = this.props.ref;
    return o != i.ref && o && (typeof o == "function" ? o(null) : o.current = null), t ? !t(this.props, i) || o != i.ref : Dt(this.props, i);
  }
  function n(i) {
    return this.shouldComponentUpdate = a, Ne(e, i);
  }
  return n.displayName = "Memo(" + (e.displayName || e.name) + ")", n.prototype.isReactComponent = !0, n.type = e, n;
}
function rr(e, t) {
  var a = pn(e, t);
  return a.containerInfo = t, a;
}
var ke, Ge, fa, nr = Symbol.for("react.element"), Ln = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, An = /[A-Z0-9]/g, Sn = typeof document < "u", ir = /* @__PURE__ */ sr(function(e, t, a) {
  var n = $.__s || Ge ? (a || t)() : t(), i = L({ t: { __: n, u: t } }), o = i[0].t, s = i[1];
  return Se(function() {
    o.__ = n, o.u = t, _t(o) && s({ t: o });
  }, [e, n, t]), U(function() {
    return _t(o) && s({ t: o }), e(function() {
      _t(o) && s({ t: o });
    });
  }, [e]), n;
});
function _t(e) {
  try {
    return !Object.is(e.__, e.u());
  } catch {
    return !0;
  }
}
var Tn = function(e) {
  return /fil|che|rad/.test(e);
};
function or(e, t, a) {
  return t.__k == null && (t.textContent = ""), Ut(e, t), typeof a == "function" && a(), e ? e.__c : null;
}
function Hn(e, t, a) {
  return hn(e, t), typeof a == "function" && a(), e ? e.__c : null;
}
te.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
  Object.defineProperty(te.prototype, e, { configurable: !0, get: function() {
    return this["UNSAFE_" + e];
  }, set: function(t) {
    Object.defineProperty(this, e, { configurable: !0, writable: !0, value: t });
  } });
});
var ga = $.event;
$.event = function(e) {
  return ga && (e = ga(e)), e.persist = function() {
  }, e.isPropagationStopped = function() {
    return this.cancelBubble;
  }, e.isDefaultPrevented = function() {
    return this.defaultPrevented;
  }, e.nativeEvent = e;
};
var Mn = { configurable: !0, get: function() {
  return this.class;
} }, ba = $.vnode;
function sr(e) {
  if (!fa) {
    fa = !0;
    var t = $.__r;
    $.__r = function(n) {
      t && t(n), 32 & n.__u && (Ge = n), ke = n.__c;
    };
    var a = $.diffed;
    $.diffed = function(n) {
      a && a(n), ke = null, Ge == n && (Ge = null);
    };
  }
  return e;
}
$.vnode = function(e) {
  if (typeof e.type == "string") (function(n) {
    var i = n.props, o = n.type, s = {}, l = o.indexOf("-") == -1;
    for (var c in i) {
      var d = i[c];
      if (!(c == "value" && "defaultValue" in i && d == null || Sn && c == "children" && o == "noscript" || c == "class" || c == "className")) {
        if (c == "style" && d && d.constructor == Object) {
          var u = void 0;
          for (var m in d) typeof d[m] != "number" || xn.test(m) || (u || (u = d = tt({}, d)), d[m] += "px");
        } else if (c == "defaultValue" && "value" in i && i.value == null) c = "value";
        else if (c == "download" && d === !0) d = "";
        else if (c == "translate" && d === "no") d = !1;
        else if (c[0] == "o" && c[1] == "n") {
          var p = c.toLowerCase();
          p == "ondoubleclick" ? c = "ondblclick" : p != "onchange" || o != "input" && o != "textarea" || Tn(i.type) ? p == "onfocus" ? c = "onfocusin" : p == "onblur" && (c = "onfocusout") : p = c = "oninput", p == "oninput" && s[c = p] && (c = "oninputCapture");
        } else l && Ln.test(c) ? c = c.replace(An, "-$&").toLowerCase() : d === null && (d = void 0);
        s[c] = d;
      }
    }
    if (o == "select") {
      var h = s.defaultValue != null ? s.defaultValue : s.multiple && Array.isArray(s.value) ? s.value : null;
      h != null && (s.value = ve(i.children).forEach(function(g) {
        g.props.selected = s.multiple ? h.indexOf(g.props.value) != -1 : h == g.props.value;
      }));
    }
    i.class && !i.className ? (s.class = i.class, Object.defineProperty(s, "className", Mn)) : i.className && (s.class = s.className = i.className), n.props = s;
  })(e);
  else if (typeof e.type == "function" && ("ref" in e.props && "prototype" in e.type && e.type.prototype.render && (e.ref = e.props.ref, delete e.props.ref), e.type.defaultProps)) {
    var t = tt({}, e.props);
    for (var a in e.type.defaultProps) t[a] === void 0 && (t[a] = e.type.defaultProps[a]);
    e.props = t;
  }
  e.ref && !("ref" in e.props) && Object.defineProperty(e.props, "ref", { value: e.ref, configurable: !0, writable: !0 }), e.$$typeof = nr, ba && ba(e);
};
var lr = /* @__PURE__ */ sr(function(e) {
  if (e.then) {
    if (e.status == "fulfilled") return e.value;
    throw e.status == "rejected" ? e.reason : (e.status || (e.status = "pending", e.then(function(n) {
      e.status = "fulfilled", e.value = n;
    }, function(n) {
      e.status = "rejected", e.reason = n;
    })), e);
  }
  var t = e.__c, a = ke.__n[t];
  return a ? (ke[t] || (ke[t] = !0, a.sub(ke)), a.props.value) : e.__;
}), Vn = { ReactCurrentDispatcher: { current: { readContext: lr, useCallback: G, useContext: Ee, useDebugValue: Ka, useDeferredValue: er, useEffect: U, useId: Xa, useImperativeHandle: Ga, useInsertionEffect: ar, useLayoutEffect: Se, useMemo: X, useReducer: Zt, useRef: K, useState: L, useSyncExternalStore: ir, useTransition: tr } } }, $n = Symbol.for("pv");
function cr(e, t, a) {
  if (e) {
    var n = e.__c && e.__c.__H;
    n && (n.__.forEach(function(i) {
      i.__P != null && (typeof i.__c == "function" && i.__c(), i.__c = i.__H = void 0);
    }), n.__h = e.__c.__h = []), typeof e.type == "string" && (e.__u |= 8), (e = tt({ constructor: $n }, e)).__c != null && (e.__c.__P == a && (e.__c.__P = t), e.__c.__g |= 4, e.__c = e.ref = null), e.__k = e.__k && e.__k.map(function(i) {
      return cr(i, t, a);
    });
  }
  return e;
}
function dr(e, t, a) {
  return e && a && (e.__v = null, e.__k = e.__k && e.__k.map(function(n) {
    return dr(n, t, a);
  }), e.__c && e.__c.__P == t && (e.__e && a.appendChild(e.__e), e.__c.__g |= 4, e.__c.__P = a)), e;
}
function Rn() {
  function e() {
    this.__u = 0, this.i = null, this.__b = null;
  }
  return (function() {
    var t = $.__e;
    $.__e = function(n, i, o, s) {
      if (n && n.then) {
        for (var l, c = i; c = c.__; ) if ((l = c.__c) && l.__c) return o && !o.__c && (i.__c.__H = void 0), l.__c(n, i);
      }
      t(n, i, o, s);
    };
    var a = $.unmount;
    $.unmount = function(n) {
      var i = n.__c;
      i && i.__R && i.__R(), a && a(n);
    };
  })(), (e.prototype = new te()).__c = function(t, a) {
    var n = this, i = a.__c;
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
          n.__v.__k[0] = dr(d, d.__c.__P, d.__c.__O);
        }
        var u;
        for (n.setState({ __a: n.__b = null }); u = n.i.pop(); ) u.__P = l, u.forceUpdate();
      }
    };
    this.__u++ || 32 & a.__u || this.setState({ __a: this.__b = this.__v.__k[0] }), t.then(s, s);
  }, e.prototype.componentWillUnmount = function() {
    this.i = [], this.state.__a && (this.__v.__k[0] = this.state.__a);
  }, e.prototype.render = function(t, a) {
    if (this.__b) {
      if (this.__v.__k) {
        var n = document.createElement("div"), i = this.__v.__k[0].__c;
        this.__v.__k[0] = cr(this.__b, n, i.__O = i.__P);
      }
      this.__b = null;
    }
    return [Ne(E, null, a.__a ? null : t.children), a.__a && Ne(E, null, t.fallback)];
  }, e;
}
var Dn = /* @__PURE__ */ Rn();
function Fn(e) {
  var t, a, n, i = null;
  function o(s) {
    if (t || (t = e()).then(function(l) {
      l && (i = l.default || l), n = !0;
    }, function(l) {
      a = l, n = !0;
    }), a) throw a;
    if (!n) throw t;
    return i ? Ne(i, s) : null;
  }
  return o.displayName = "Lazy", o;
}
function On(e) {
  return Ne.bind(null, e);
}
function at(e) {
  return !!e && e.$$typeof === nr;
}
function En(e) {
  return at(e) && e.type == E;
}
function Pn(e) {
  return !!e && typeof e.displayName == "string" && e.displayName.indexOf("Memo(") == 0;
}
function zn(e) {
  return at(e) ? rn.apply(null, arguments) : e;
}
function ur(e) {
  return !!e.__k && (Ut(null, e), !0);
}
function In(e) {
  return e && (e.__v && e.__v.__e || e.nodeType == 1 && e) || null;
}
var Bn = function(e, t) {
  var a, n = $.debounceRendering;
  $.debounceRendering = function(o) {
    a = o;
  };
  try {
    var i = e(t);
    return a && a(), i;
  } finally {
    $.debounceRendering = n;
  }
};
function jn(e, t) {
  return e(t);
}
var Ke = { useState: L, useId: Xa, useReducer: Zt, useEffect: U, useLayoutEffect: Se, useInsertionEffect: ar, useTransition: tr, useDeferredValue: er, useSyncExternalStore: ir, useEffectEvent: Nn, startTransition: Ja, useRef: K, useImperativeHandle: Ga, useMemo: X, useCallback: G, useContext: Ee, use: lr, useDebugValue: Ka, version: "19.0.0", Children: wn, render: or, hydrate: Hn, unmountComponentAtNode: ur, createPortal: rr, createElement: Ne, createContext: Wt, createFactory: On, cloneElement: zn, createRef: nn, Fragment: E, isValidElement: at, isElement: at, isFragment: En, isMemo: Pn, findDOMNode: In, Component: te, PureComponent: yn, memo: Cn, forwardRef: ne, flushSync: Bn, unstable_batchedUpdates: jn, StrictMode: E, Suspense: Dn, lazy: Fn, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: Vn };
function Un(e) {
  return {
    // eslint-disable-next-line
    render: function(t) {
      or(t, e);
    },
    // eslint-disable-next-line
    unmount: function() {
      ur(e);
    }
  };
}
const hr = Wt(null);
function Wn() {
  return Ee(hr) ?? void 0;
}
const Zn = ({ container: e, children: t }) => /* @__PURE__ */ r(hr.Provider, { value: e, children: t });
class Yn extends te {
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
      return /* @__PURE__ */ r("div", { className: "p-4 rounded-xl border border-fault/30 bg-fault/10 text-fault text-xs font-sans space-y-3 m-2 select-none", children: [
        /* @__PURE__ */ r("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ r("div", { className: "flex items-center gap-2 font-semibold text-fault", children: [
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
              className: "px-2.5 py-1 text-xs font-medium rounded-md bg-fault/20 hover:bg-fault/30 active:bg-fault/40 text-fault border border-fault/30 transition-colors",
              children: "Retry Render"
            }
          )
        ] }),
        /* @__PURE__ */ r("p", { className: "font-mono text-xs text-fault/80 bg-fault/10 p-2 rounded border border-fault/30 break-all", children: a }),
        /* @__PURE__ */ r("p", { className: "text-xs text-fault/60", children: "The rest of your Home Assistant dashboard remains active. If this error persists, inspect your browser console logs for the full trace." })
      ] });
    }
    return this.props.children;
  }
}
function qn(e) {
  const t = new CSSStyleSheet();
  try {
    t.replaceSync(e);
  } catch (a) {
    console.warn("[HassBridge] Failed to construct CSSStyleSheet synchronously:", a);
  }
  return t;
}
function Gn(e, t, a) {
  if ("adoptedStyleSheets" in e && Array.isArray(e.adoptedStyleSheets))
    e.adoptedStyleSheets = [...e.adoptedStyleSheets, t];
  else {
    const n = document.createElement("style");
    n.textContent = a, e.appendChild(n);
  }
}
function Kn(e) {
  const { component: t, styles: a, onHassChange: n, cardSize: i = 4, getStubConfig: o } = e, s = qn(a);
  class l extends HTMLElement {
    constructor() {
      super(), this._shadowRoot = this.attachShadow({ mode: "open" }), Gn(this._shadowRoot, s, a), this._appContainer = document.createElement("div"), this._appContainer.className = "ha-react-app-root w-full min-h-full", this._portalContainer = document.createElement("div"), this._portalContainer.className = "ha-react-portal-root", this._shadowRoot.appendChild(this._appContainer), this._shadowRoot.appendChild(this._portalContainer);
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
      this._root || (this._root = Un(this._appContainer)), this._syncTheme(), this._render();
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
        /* @__PURE__ */ r(Yn, { name: u, children: /* @__PURE__ */ r(Zn, { container: this._portalContainer, children: /* @__PURE__ */ r(t, { ...d }) }) })
      );
    }
  }
  return l;
}
const va = (e) => {
  let t;
  const a = /* @__PURE__ */ new Set(), n = (d, u) => {
    const m = typeof d == "function" ? d(t) : d;
    if (!Object.is(m, t)) {
      const p = t;
      t = u ?? (typeof m != "object" || m === null) ? m : Object.assign({}, t, m), a.forEach((h) => h(t, p));
    }
  }, i = () => t, l = { setState: n, getState: i, getInitialState: () => c, subscribe: (d) => (a.add(d), () => a.delete(d)) }, c = t = e(n, i, l);
  return l;
}, Xn = ((e) => e ? va(e) : va), Qn = (e) => e;
function Jn(e, t = Qn) {
  const a = Ke.useSyncExternalStore(
    e.subscribe,
    Ke.useCallback(() => t(e.getState()), [e, t]),
    () => t(e.getInitialState())
  );
  return Ke.useDebugValue(a), a;
}
const wa = (e) => {
  const t = Xn(e), a = (n) => Jn(t, n);
  return Object.assign(a, t), a;
}, ei = ((e) => e ? wa(e) : wa);
function mr(e) {
  var t, a, n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var i = e.length;
    for (t = 0; t < i; t++) e[t] && (a = mr(e[t])) && (n && (n += " "), n += a);
  } else for (a in e) e[a] && (n && (n += " "), n += a);
  return n;
}
function pr() {
  for (var e, t, a = 0, n = "", i = arguments.length; a < i; a++) (e = arguments[a]) && (t = mr(e)) && (n && (n += " "), n += t);
  return n;
}
function k(...e) {
  return pr(e);
}
function fr(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown") return null;
  const t = typeof e == "number" ? Math.floor(e) : parseInt(String(e), 10);
  if (isNaN(t) || t < 0) return null;
  const a = Math.floor(t / 86400), n = Math.floor(t % 86400 / 3600), i = Math.floor(t % 3600 / 60), o = t % 60, s = [];
  return a > 0 && s.push(`${a}d`), (n > 0 || a > 0) && s.push(`${n}h`), (i > 0 || n > 0 || a > 0) && s.push(`${i}m`), s.push(`${o}s`), s.join(" ");
}
function gr(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { bars: 0, label: "", raw: null, color: "text-ha-muted" };
  const t = String(e), a = typeof e == "number" ? e : parseInt(t, 10);
  return isNaN(a) ? { bars: 0, label: "", raw: null, color: "text-ha-muted" } : a >= -60 ? { bars: 4, label: `${a} dBm (Excellent)`, raw: `${a} dBm`, color: "text-ok" } : a >= -70 ? { bars: 3, label: `${a} dBm (Good)`, raw: `${a} dBm`, color: "text-ok" } : a >= -80 ? { bars: 2, label: `${a} dBm (Fair)`, raw: `${a} dBm`, color: "text-warn" } : { bars: 1, label: `${a} dBm (Weak)`, raw: `${a} dBm`, color: "text-fault" };
}
function ti(e, t) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { status: "normal", label: "", volts: null, badgeClass: "text-ha-muted" };
  const a = typeof e == "number" ? e : parseFloat(String(e));
  return isNaN(a) ? { status: "normal", label: "", volts: null, badgeClass: "text-ha-muted" } : a >= 3.15 && a <= 3.45 ? { status: "normal", label: "OK", volts: a, badgeClass: "text-ok font-semibold" } : a >= 3 && a <= 3.6 ? { status: "warning", label: "Fault", volts: a, badgeClass: "text-fault font-bold" } : a < 1 ? { status: "warning", label: "Bench", volts: a, badgeClass: "text-warn" } : { status: "critical", label: "Fault", volts: a, badgeClass: "text-fault font-bold" };
}
function Pe(e, t, a = {}) {
  const { withRelative: n = !1, withDatePrefix: i = !1, fallback: o = null } = a;
  if (!e) return o;
  try {
    const s = new Date(e);
    if (isNaN(s.getTime())) return o || e;
    const l = t?.locale, c = l?.time_zone || t?.config?.time_zone || void 0, d = l?.language || void 0, u = l?.time_format, m = {
      timeZone: c,
      hour: u === "12" ? "numeric" : "2-digit",
      minute: "2-digit",
      second: "2-digit"
    };
    u === "12" ? m.hour12 = !0 : u === "24" && (m.hourCycle = "h23");
    const h = new Intl.DateTimeFormat(d, m).format(s), g = Date.now() - s.getTime(), f = Math.max(0, Math.floor(g / 1e3));
    let b = "";
    f < 60 ? b = "just now" : f < 3600 ? b = `${Math.floor(f / 60)}m ago` : f < 86400 ? b = `${Math.floor(f / 3600)}h ago` : b = `${Math.floor(f / 86400)}d ago`;
    let v = "";
    if (i) {
      const _ = new Intl.DateTimeFormat(d, {
        timeZone: c,
        year: "numeric",
        month: "numeric",
        day: "numeric"
      }), A = _.format(s), T = _.format(/* @__PURE__ */ new Date());
      if (A === T)
        v = "Today at ";
      else {
        const y = new Date(Date.now() - 864e5), V = _.format(y);
        A === V ? v = "Yesterday at " : v = `${new Intl.DateTimeFormat(d, {
          timeZone: c,
          month: "short",
          day: "numeric"
        }).format(s)}, `;
      }
    }
    const w = `${v}${h}`;
    return n ? `${w} (${b})` : w;
  } catch {
    return o || e;
  }
}
function ai(e) {
  if (e === 0) return "0 Bytes";
  const t = 1024, a = ["Bytes", "KB", "MB"], n = Math.floor(Math.log(e) / Math.log(t));
  return `${parseFloat((e / Math.pow(t, n)).toFixed(2))} ${a[n]}`;
}
function qt(e) {
  if (e == null) return;
  let t = String(e).trim();
  if (!t || t === "unknown" || t === "None" || t === "—" || t === "null" || t === "undefined")
    return;
  const a = /-dirty$/i.test(t);
  t = t.replace(/-dirty$/i, ""), t.includes("@") && (t = t.split("@").pop() || t);
  const n = t.match(/-g([0-9a-fA-F]{7,40})/);
  if (n) {
    const o = n[1].slice(0, 7).toLowerCase();
    return a ? `${o}-dirty` : o;
  }
  /^g[0-9a-fA-F]{7,}$/i.test(t) && (t = t.slice(1));
  const i = t.match(/^[0-9a-fA-F]{7,}/);
  if (i) {
    const o = i[0].slice(0, 7).toLowerCase();
    return a ? `${o}-dirty` : o;
  }
  if (/^[0-9a-fA-F]{4,7}$/.test(t)) {
    const o = t.toLowerCase();
    return a ? `${o}-dirty` : o;
  }
}
function ri(e, t) {
  if (e == null || e === "" || e === "unknown" || e === "—")
    return null;
  let a = null;
  if (typeof e == "number" && e > 0) {
    const i = e < 1e11 ? e * 1e3 : e;
    try {
      a = new Date(i).toISOString();
    } catch {
      return null;
    }
  } else if (typeof e == "string") {
    const i = Number(e);
    if (!isNaN(i) && i > 1e8) {
      const o = i < 1e11 ? i * 1e3 : i;
      try {
        a = new Date(o).toISOString();
      } catch {
        a = e;
      }
    } else
      a = e;
  }
  if (!a) return null;
  const n = Pe(a, t, {
    withDatePrefix: !0
  });
  if (n && n !== a)
    return n;
  try {
    const i = new Date(a);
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
function ni(e) {
  const t = fr(e);
  if (!t) return null;
  const a = t.split(" ");
  return a.length === 1 ? t : a.filter((n) => !n.endsWith("s")).slice(0, 2).join(" ");
}
function Ft(e) {
  if (e == null || e === "") return null;
  const t = typeof e == "number" ? e : parseFloat(String(e));
  return Number.isFinite(t) ? t : null;
}
function Ot(e, t) {
  if (e instanceof Error && e.message) return e.message;
  if (typeof e == "object" && e !== null && "message" in e) {
    const a = e.message;
    if (typeof a == "string" && a) return a;
  }
  return t;
}
function br(e) {
  if (typeof e == "object" && e !== null && "code" in e) {
    const t = e.code;
    if (typeof t == "string") return t;
  }
}
function yt(e, t, a) {
  return e.node_id === t || !!(a && e.entry_id === a) || !!(e.clean_mac && t && t.includes(e.clean_mac));
}
function ii(e, t) {
  switch (t.event) {
    case "snapshot":
    case "fleet_updated": {
      const a = t.data;
      return {
        fleetNodes: a?.managed_nodes || t.managed_nodes || [],
        unmanagedCandidates: a?.unmanaged_candidates || t.unmanaged_candidates || [],
        fleetSummary: a?.summary || null,
        catalog: a?.catalog ?? e.catalog,
        isLoading: !1
      };
    }
    case "ota_progress": {
      const { node_id: a, entry_id: n, in_progress: i, progress: o, status: s, state: l, flash_status: c, ac_response: d } = t.data, u = i === !1 || l === "completed" || l === "failed";
      return {
        fleetNodes: e.fleetNodes.map(
          (m) => yt(m, a, n) ? {
            ...m,
            ota_in_progress: !u && !!i,
            ota_state: l || m.ota_state,
            ota_progress: o,
            status_message: s,
            // flash_status is STRICTLY event-driven from the backend, never inferred here.
            flash_status: c ?? m.flash_status,
            ac_response: d !== void 0 ? d : m.ac_response
          } : m
        )
      };
    }
    case "action_progress": {
      const { node_id: a, entry_id: n, in_progress: i, progress: o, status: s, state: l } = t.data, c = i === !1 || l === "completed" || l === "failed";
      return {
        fleetNodes: e.fleetNodes.map(
          (d) => yt(d, a, n) ? {
            ...d,
            action_in_progress: !c && !!i,
            action_state: l || d.action_state,
            action_progress: typeof o == "number" ? o : d.action_progress,
            status_message: s
          } : d
        )
      };
    }
    case "node_status": {
      const { node_id: a, entry_id: n, is_online: i } = t.data;
      return {
        fleetNodes: e.fleetNodes.map((o) => yt(o, a, n) ? { ...o, is_online: i } : o)
      };
    }
    case "node_registered":
    case "node_updated": {
      const a = t.data.node;
      return {
        fleetNodes: e.fleetNodes.some((i) => i.node_id === a.node_id) ? e.fleetNodes.map((i) => i.node_id === a.node_id ? a : i) : [...e.fleetNodes, a]
      };
    }
    case "node_unregistered":
      return { fleetNodes: e.fleetNodes.filter((a) => a.node_id !== t.data.node_id) };
    case "candidates_updated":
      return { unmanagedCandidates: t.data.candidates || [] };
    case "telemetry_updated": {
      const { node_id: a, advanced_telemetry: n } = t.data;
      return {
        fleetNodes: e.fleetNodes.map(
          (i) => i.node_id === a || i.entry_id === a ? { ...i, advanced_telemetry: n } : i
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
  } catch (a) {
    return br(a) === "unknown_command" ? console.debug(`WebSocket RPC endpoint [${t.type}] not registered on backend.`) : console.error(`WebSocket RPC failed [${t.type}]:`, a), null;
  }
}
const ye = /* @__PURE__ */ new Map(), oi = (e, t) => ({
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
    const { hass: a, fetchFleet: n } = t();
    if (!a?.connection) return () => {
    };
    e({ isLoading: !0 });
    try {
      return await a.connection.subscribeMessage(
        (o) => {
          !o || !o.event || e((s) => ii(s, o));
        },
        { type: "linkerlabs/fleet/subscribe" }
      );
    } catch (i) {
      return br(i) === "unknown_command" ? (console.debug("LinkerLabs fleet subscription endpoint not registered; backend integration not yet active."), e({ isLoading: !1 }), () => {
      }) : (console.warn("WebSocket subscription fallback to polling:", i), await n(), () => {
      });
    }
  },
  fetchFleet: async (a = !1) => {
    const { hass: n } = t();
    if (!n) return;
    a || e({ isLoading: !0 });
    const i = await q(n, {
      type: "linkerlabs/fleet/get_devices"
    });
    if (i) {
      const o = i.managed_nodes || [], s = i.unmanaged_candidates || [], l = i.summary || null;
      e((c) => ({
        fleetNodes: o,
        unmanagedCandidates: s,
        fleetSummary: l,
        catalog: i.catalog ?? c.catalog,
        isLoading: !1
      }));
    } else
      e({ isLoading: !1 });
  },
  refreshFleet: async () => {
    const { hass: a, fetchFleet: n } = t();
    if (a) {
      e({ isRefreshing: !0 });
      try {
        await q(a, { type: "linkerlabs/fleet/refresh" }), await q(a, { type: "linkerlabs/fleet/probe_node" }), await n(!0);
      } catch (i) {
        console.error("Fleet refresh failed:", i);
      } finally {
        e({ isRefreshing: !1 });
      }
    }
  },
  probeNode: async (a) => {
    const { hass: n, fetchFleet: i } = t();
    if (!n) return;
    const o = {
      type: "linkerlabs/fleet/probe_node"
    };
    a && (o.entry_id = a), await q(n, o), await i(!0);
  },
  restartNode: async (a) => {
    const { hass: n } = t();
    return n ? (await q(n, {
      type: "linkerlabs/fleet/restart_node",
      entry_id: a
    }))?.success ?? !1 : !1;
  },
  dismissFailure: async (a, n) => {
    const { hass: i } = t();
    return i ? (e((s) => ({
      fleetNodes: s.fleetNodes.map((l) => {
        if (l.entry_id !== a.entry_id) return l;
        const { [n]: c, ...d } = l.failures;
        return { ...l, failures: d };
      })
    })), (await q(i, {
      type: "linkerlabs/fleet/dismiss_failure",
      entry_id: a.entry_id,
      process: n
    }))?.success ?? !1) : !1;
  },
  adoptCandidate: async (a, n) => {
    const { hass: i, fetchFleet: o } = t();
    if (!i) return "failed";
    const s = await q(i, {
      type: "linkerlabs/fleet/adopt_node",
      candidate_id: a,
      ...n ? { area_id: n } : {}
    });
    return await o(!0), s?.outcome ?? "failed";
  },
  fetchActivity: async (a, n) => {
    const { hass: i } = t();
    return i ? (await q(i, {
      type: "linkerlabs/fleet/get_activity",
      entry_id: a,
      limit: n?.limit ?? 150,
      ...n?.source ? { source: n.source } : {}
    }))?.entries ?? [] : [];
  },
  requestDiagnostics: async (a, n) => {
    const { minIntervalMs: i = 0, timeout: o = 4, subpath: s = "live" } = n || {}, l = t(), c = l.fleetNodes.find(
      (g) => g.entry_id === a || g.node_id === a
    ), d = c?.node_id || a, u = c?.entry_id || a, m = l.telemetryTimestamps[u] || l.telemetryTimestamps[d] || 0;
    if (i > 0 && Date.now() - m < i && c?.advanced_telemetry && Object.keys(c.advanced_telemetry).length > 0)
      return c.advanced_telemetry;
    const p = ye.get(u) || ye.get(d);
    if (p)
      return p;
    e((g) => ({
      isFetchingTelemetry: {
        ...g.isFetchingTelemetry,
        [u]: !0,
        [d]: !0
      }
    }));
    const h = (async () => {
      try {
        const { hass: g } = t(), f = new Promise((w, _) => {
          setTimeout(() => _(new Error("Telemetry request timeout")), (o + 2) * 1e3);
        }), b = q(g, {
          type: "linkerlabs/node/request_diagnostics",
          entry_id: u,
          timeout: o,
          subpath: s
        }), v = await Promise.race([b, f]);
        if (v?.diagnostics) {
          const w = Date.now();
          return e((_) => ({
            telemetryTimestamps: {
              ..._.telemetryTimestamps,
              [u]: w,
              [d]: w
            },
            fleetNodes: _.fleetNodes.map(
              (A) => A.entry_id === u || A.node_id === d ? (
                // The reply is the node's complete telemetry state: replace, never merge over keys it left out.
                { ...A, advanced_telemetry: { ...v.diagnostics } }
              ) : A
            )
          })), v.diagnostics;
        }
        return null;
      } catch {
        return null;
      } finally {
        ye.delete(u), ye.delete(d), e((g) => ({
          isFetchingTelemetry: {
            ...g.isFetchingTelemetry,
            [u]: !1,
            [d]: !1
          }
        }));
      }
    })();
    return ye.set(u, h), ye.set(d, h), h;
  },
  setVerboseDebug: async (a, n) => {
    const { hass: i, fleetNodes: o } = t(), s = o.find(
      (d) => d.entry_id === a || d.node_id === a
    ), l = s?.node_id || a, c = s?.entry_id || a;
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
      const d = await q(i, {
        type: "linkerlabs/node/set_verbose_debug",
        entry_id: c,
        enabled: n
      });
      return d && d.success !== void 0 ? (e((u) => ({
        fleetNodes: u.fleetNodes.map(
          (m) => m.entry_id === c || m.node_id === l ? { ...m, is_verbose_debug: d.is_verbose_debug } : m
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
        await q(n, {
          type: "linkerlabs/fleet/focus_node",
          node_id: a
        });
      } catch {
      }
  },
  saveNodeMetadata: async (a, n) => {
    const { hass: i } = t();
    return (await q(i, {
      type: "linkerlabs/node/save_metadata",
      entry_id: a,
      ...n
    }))?.success ? (e((s) => ({
      fleetNodes: s.fleetNodes.map(
        (l) => l.entry_id === a || l.node_id === a ? { ...l, ...n } : l
      )
    })), !0) : !1;
  }
});
async function Re(e, t) {
  const { hass: a, fetchFleet: n } = e();
  if (!a?.connection) return "Not connected to Home Assistant";
  try {
    return await a.connection.sendMessagePromise(t), await n(!0), null;
  } catch (i) {
    return i?.message || String(i);
  }
}
const vr = "The firmware is still being verified. Give it a minute.";
function ze(e) {
  return e.ota_in_progress || !!e.action_in_progress || e.recipe?.state === "applying" || e.recipe?.state === "awaiting_ac" || e.setup?.phase === "completing" || e.setup?.phase === "resetting" || e.trial_active;
}
function Gt(e) {
  return e.filter(
    (t) => t.update?.available === !0 && t.is_online !== !1 && !ze(t)
  );
}
function Te(e) {
  return N((t) => t.fleetNodes.find((a) => a.node_id === e));
}
const si = (e, t) => ({
  submitting: {},
  errors: {},
  changelogCache: {},
  flashNode: async (a, n, i) => {
    const { hass: o, fetchFleet: s } = t();
    if (!o?.connection) return !1;
    e((l) => ({
      submitting: { ...l.submitting, [a.node_id]: !0 },
      errors: { ...l.errors, [a.node_id]: "" }
    }));
    try {
      return await o.connection.sendMessagePromise({
        type: "linkerlabs/fleet/flash_node",
        entry_id: a.entry_id,
        target_brand: n,
        target_version: i
      }), await s(!0), !0;
    } catch (l) {
      const c = l instanceof Error ? l.message : String(l);
      return e((d) => ({ errors: { ...d.errors, [a.node_id]: c } })), !1;
    } finally {
      e((l) => ({ submitting: { ...l.submitting, [a.node_id]: !1 } }));
    }
  },
  updateNode: async (a) => {
    const { flashNode: n } = t();
    return !a.brand || !a.update?.available || !a.update.to_version ? !1 : n(a, a.brand, a.update.to_version);
  },
  setNodeChannel: async (a, n) => {
    const { hass: i, fetchFleet: o } = t(), s = await q(i, {
      type: "linkerlabs/fleet/set_node_channel",
      entry_id: a.entry_id,
      channel: n
    });
    return await o(!0), !!s?.success;
  },
  rollbackNode: async (a) => {
    const { hass: n, fleetNodes: i, fetchFleet: o } = t(), s = i.find(
      (c) => c.node_id === a || c.entry_id === a
    );
    if (!s || !n) return !1;
    const l = await q(n, {
      type: "linkerlabs/fleet/rollback_node",
      entry_id: s.entry_id
    });
    return l && l.success !== !1 ? (await o(!0), !0) : !1;
  },
  dismissRollbackAlert: async (a) => {
    const { hass: n, fleetNodes: i, fetchFleet: o } = t(), s = i.find(
      (c) => c.node_id === a || c.entry_id === a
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
    const l = await q(n, {
      type: "linkerlabs/fleet/dismiss_rollback_alert",
      entry_id: s.entry_id
    });
    return l && l.success !== !1 ? (await o(!0), !0) : !1;
  },
  cancelFlash: async (a) => {
    const { hass: n, fleetNodes: i, fetchFleet: o } = t(), s = i.find(
      (c) => c.node_id === a || c.entry_id === a
    );
    if (!s || !n) return !1;
    const l = await q(n, {
      type: "linkerlabs/fleet/cancel_flash",
      entry_id: s.entry_id
    });
    return l && l.success !== !1 ? (await o(!0), !0) : !1;
  },
  updateAll: async () => {
    const { hass: a, fleetNodes: n, fetchFleet: i } = t(), o = Gt(n), s = o.map((l) => l.node_id);
    if (!(!a || s.length === 0)) {
      e((l) => {
        const c = { ...l.submitting };
        for (const d of o) c[d.node_id] = !0;
        return { submitting: c };
      });
      try {
        await q(a, { type: "linkerlabs/fleet/batch_flash", node_ids: s });
      } finally {
        e((l) => {
          const c = { ...l.submitting };
          for (const d of o) c[d.node_id] = !1;
          return { submitting: c };
        }), await i(!0);
      }
    }
  },
  getReleaseNotes: async (a, n) => {
    const { hass: i, changelogCache: o } = t(), s = a || "latest", l = n ? `${n}/${s}` : s;
    if (o[l])
      return o[l];
    const c = await q(i, {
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
  },
  applyRecipe: async (a, n) => {
    const i = { type: "linkerlabs/node/apply_recipe", entry_id: a.entry_id };
    return "recipeId" in n ? i.recipe_id = n.recipeId : i.custom = n.custom, Re(t, i);
  },
  revertRecipe: async (a) => Re(t, { type: "linkerlabs/node/revert_recipe", entry_id: a.entry_id }),
  useDefaultRecipe: async (a) => Re(t, { type: "linkerlabs/node/use_default_recipe", entry_id: a.entry_id })
}), li = (e, t) => ({
  completeSetup: (a) => Re(t, { type: "linkerlabs/node/setup_complete", entry_id: a.entry_id }),
  resetSetup: (a, n) => Re(t, { type: "linkerlabs/node/setup_reset", entry_id: a.entry_id, scope: n })
}), ci = (e, t) => ({
  subscribeTerminal: async (a, n, i, o) => {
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
          entry_id: a
        }
      );
    } catch (l) {
      const c = l instanceof Error ? l.message : String(l);
      return o?.("error", c), () => {
      };
    }
  },
  sendTerminalData: async (a, n) => (await q(t().hass, {
    type: "linkerlabs/terminal/send",
    entry_id: a,
    data: n
  }))?.success ?? !1
}), di = (e, t) => ({
  expandedNodes: /* @__PURE__ */ new Set(),
  detailNodeId: null,
  requestedTab: null,
  searchQuery: "",
  activeModal: { type: null, node: null },
  setSearchQuery: (a) => e({ searchQuery: a }),
  toggleExpanded: (a) => {
    const { expandedNodes: n, fleetNodes: i, probeNode: o } = t(), s = new Set(n);
    if (s.has(a))
      s.delete(a);
    else {
      s.add(a);
      const l = i.find((c) => c.node_id === a);
      l?.is_online && o(l.entry_id);
    }
    e({ expandedNodes: s });
  },
  openDetail: (a, n) => {
    const { fleetNodes: i, probeNode: o } = t();
    if (a) {
      const s = i.find((l) => l.node_id === a);
      s?.is_online && o(s.entry_id);
    }
    e({ detailNodeId: a, requestedTab: a && n ? { nodeId: a, tab: n } : null });
  },
  showDetailTab: (a, n) => {
    const { expandedNodes: i, fleetNodes: o, probeNode: s } = t(), l = new Set(i);
    if (!l.has(a)) {
      l.add(a);
      const c = o.find((d) => d.node_id === a);
      c?.is_online && s(c.entry_id);
    }
    e({ expandedNodes: l, requestedTab: { nodeId: a, tab: n } });
  },
  takeRequestedTab: (a) => {
    const { requestedTab: n } = t();
    return !n || n.nodeId !== a ? null : (e({ requestedTab: null }), n.tab);
  },
  setActiveModal: (a, n = null, i) => {
    e({ activeModal: { type: a, node: n ?? null, targetVersion: i } });
  }
}), N = ei((e, t, a) => ({
  hass: null,
  setHass: (n) => {
    e({ hass: n });
  },
  ...oi(e, t),
  ...si(e, t),
  ...li(e, t),
  ...ci(e, t),
  ...di(e, t)
})), Me = "Health check failed", ui = {
  reset_during_trial: "Reset before it was verified (power cut, crash or restart)",
  wifi_cannot_associate: "Could not join your Wi-Fi although the network is in range",
  ota_component_failed: `${Me} (OTA component)`,
  scheduler_starvation: `${Me} (scheduler starved)`,
  dram_starvation: `${Me} (out of memory)`,
  dram_fragmentation: `${Me} (memory fragmented)`,
  stack_headroom_low: `${Me} (stack headroom too low)`,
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
}, hi = /* @__PURE__ */ new Set(["", "none", "unknown"]);
function mi(e) {
  const t = typeof e == "string" ? e.trim() : "";
  return hi.has(t.toLowerCase()) ? null : ui[t.toLowerCase()] ?? t;
}
const pi = {
  probation_passed: "Passed its trial",
  ota_started: "Sealed when an update started",
  router_absent: "Sealed without Wi-Fi (router not visible)",
  credentials_changed: "Sealed without Wi-Fi (password seems to have changed)",
  setup_ap_ok: "Sealed after an update through the setup hotspot"
};
function wr(e) {
  const t = typeof e == "string" ? e.trim() : "";
  return t ? pi[t] ?? t : null;
}
const fi = {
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
function xr(e) {
  const t = typeof e == "string" ? e.trim() : "";
  return t ? fi[t] ?? { label: t } : null;
}
const gi = {
  auth: "while checking the update password",
  prepare: "while preparing to receive the file",
  write: "while writing the firmware",
  verify: "while checking the received firmware",
  finish: "while finishing the update"
}, bi = {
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
function vi(e, t) {
  const a = typeof e == "string" ? e.trim() : "";
  if (!a) return null;
  const n = bi[a] ?? a, i = typeof t == "string" ? gi[t.trim()] : void 0;
  return i ? `${n} It happened ${i}.` : n;
}
const le = {
  ok: { label: "Working", tone: "ok" },
  update_available: { label: "Update ready", tone: "info" },
  updating: { label: "Updating", tone: "info" },
  verifying: { label: "Checking", tone: "info" },
  maintenance: { label: "Restarting", tone: "info" },
  identifying: { label: "Reading adapter", tone: "info" },
  not_configured: { label: "Needs setup", tone: "warn" },
  rolled_back: { label: "Update reverted", tone: "warn" },
  safe_recovery: { label: "Paused", tone: "warn" },
  fault: { label: "Problem", tone: "fault" },
  no_ac_response: { label: "AC not responding", tone: "fault" },
  offline: { label: "Offline", tone: "muted" }
}, Ie = {
  stable: "Stable",
  prerelease: "Early access"
}, kt = (e) => e ? `the ${e} port` : "the AC connector", Kt = {
  cable_disconnected: {
    title: "Cable unplugged",
    fix: ({ port: e }) => `Make sure the adapter is firmly plugged into ${kt(e)} on the indoor unit.`
  },
  bus_silent: {
    title: "Your AC isn't answering",
    fix: ({ port: e }) => `Check the adapter is in ${kt(e)}. If it is, the selected AC brand may not match your unit.`
  },
  polarity_reversed: {
    title: "Data lines are swapped",
    fix: ({ port: e }) => `Check the cable at ${kt(e)}. Some indoor unit models use inverted data lines: pick your model under Connection settings.`
  },
  power_fault: {
    title: "Power problem",
    fix: ({ params: e }) => e.supply_voltage != null ? `The adapter's supply dropped to ${e.supply_voltage} V. Check the cable and connector.` : "The adapter's supply voltage is out of range. Check the cable and connector."
  },
  rolled_back: {
    title: "The last update was reverted",
    fix: ({ params: e }) => {
      const t = mi(e.reason), a = e.attempted_version ? `Version ${e.attempted_version} didn't start correctly, so the adapter went back to its previous version.` : "The new version didn't start correctly, so the adapter went back to its previous version.";
      return t ? `${a} Reason: ${t}.` : a;
    }
  },
  safe_recovery: {
    title: "Communication paused after repeated errors",
    fix: () => "The adapter stopped talking to the AC to protect it and will retry by itself. If this keeps happening, reinstall the firmware."
  }
}, pe = [
  { key: "download", label: "Downloading", hint: "Getting the file and making sure it is intact.", states: ["preflight", "downloading", "verifying"] },
  { key: "install", label: "Installing", hint: "Sending the new version to the adapter.", states: ["flashing"] },
  { key: "restart", label: "Restarting", hint: "The adapter is restarting into the new version.", states: ["rebooting"] },
  { key: "check", label: "Checking", hint: "Trial run: the new version must stay stable, or the adapter switches back by itself.", states: ["verifying_slot"] },
  { key: "connect", label: "Connecting to your AC", hint: "Waiting for your AC to answer on the new version.", states: ["awaiting_ac"] }
];
function wi(e) {
  return e ? e === "completed" ? pe.length : pe.findIndex((t) => t.states.includes(e)) : -1;
}
function _r(e, t) {
  return e ? `${e.brand_name} · ${e.protocol_port}` : t;
}
const xi = { none: "N", even: "E", odd: "O" };
function rt(e) {
  const t = [];
  return e.baud && t.push(`${e.baud} baud`), e.parity && e.stop_bits ? t.push(`8${xi[e.parity]}${e.stop_bits}`) : e.parity ? t.push(`parity ${e.parity}`) : e.stop_bits && t.push(`${e.stop_bits} stop bit${e.stop_bits === 2 ? "s" : ""}`), t.length ? t.join(" · ") : null;
}
function Le(e) {
  if (e.inv_rx === void 0 && e.inv_tx === void 0) return null;
  const t = [e.inv_rx && "RX", e.inv_tx && "TX"].filter(Boolean);
  return t.length === 0 ? "Normal lines" : `${t.join(" and ")} inverted`;
}
function xa(e) {
  return [Le(e), rt(e)].filter(Boolean).join(" · ") || "No changes";
}
const _i = {
  needs_firmware: "Needs a firmware update",
  needs_format_support: "Needs firmware that can change the baud rate"
}, _a = [
  { key: "send", label: "Sending settings", states: ["applying"] },
  { key: "check", label: "Checking your AC answers", states: ["awaiting_ac"] }
];
function lt(e) {
  const t = e?.active;
  return t ? t.source === "compiled" || !t.id ? "Standard" : t.id === "custom" ? "Custom" : e?.recipes.find((a) => a.id === t.id)?.name ?? t.id : null;
}
function yr(e) {
  const t = le[e.health]?.label ?? le.offline.label;
  if (e.health !== "no_ac_response" && e.health !== "fault") return t;
  const a = e.health_reasons?.[0];
  return a && Kt[a.code]?.title || t;
}
const yi = {
  restarting: "Restarting the adapter",
  rebooting: "Restarting the adapter",
  rolling_back: "Going back to the previous version",
  verifying: "Checking the adapter came back"
}, ki = {
  ota: "The update didn't finish",
  action: "The adapter didn't finish restarting",
  recipe: "The settings weren't applied",
  setup: "The setup didn't finish"
}, ya = {
  offline: "The adapter can't be reached. Check that the indoor unit has power and the adapter is on your Wi-Fi.",
  connect_failed: "Couldn't connect to the adapter. Check that it's on your Wi-Fi, then try again.",
  connection_lost: "The connection to the adapter dropped. Check your Wi-Fi signal, then try again.",
  timeout: "The adapter stopped responding. Give it a minute (or switch its power off and on), then try again.",
  board_rejected: "The adapter refused the request. Try again; if it keeps happening, copy the support report.",
  checksum_mismatch: "The file didn't pass the adapter's integrity check. Choose it again, or download a fresh copy.",
  auth_failed: "The adapter refused the update password. Check the OTA password for this adapter.",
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
  board_ota_error: "The adapter ended the update itself. Try again; if it keeps happening, copy the support report.",
  unknown: "Something unexpected went wrong. Try again; if it keeps happening, copy the support report."
};
function Ni(e) {
  return e.process !== "ota" || e.progress == null || e.progress <= 0 || e.progress >= 100 ? null : `It stopped at ${Math.round(e.progress)}%.`;
}
function De(e) {
  const t = ya[e.code] ?? ya.unknown, a = e.code === "board_ota_error" || e.code === "image_rejected" ? vi(e.reason, e.stage) : null, n = a ? `${a} ${t}` : t, i = Ni(e);
  return { title: ki[e.process], hint: i ? `${i} ${n}` : n };
}
function Ci(e, t, a) {
  if (!e.key || e.key === t.key) return [];
  const n = e.name ?? e.key, i = [`The adapter switches from ${n} to ${t.brand_name} and talks to your AC in a different way.`];
  return a && i.push(`The connection settings you saved for ${n} are reset once the new firmware has started successfully.`), i.push(`The ${n} firmware stays on the adapter, so you can go back afterwards.`), i;
}
const Li = {
  ok: "bg-ok/10 text-ok",
  info: "bg-info/10 text-info",
  warn: "bg-warn/15 text-warn",
  fault: "bg-fault/10 text-fault",
  muted: "bg-ha-card-subtle text-ha-muted"
}, kr = ({
  health: e,
  label: t,
  className: a,
  dot: n = !0
}) => {
  const { label: i, tone: o } = le[e] ?? le.offline, s = t ?? i, l = e === "updating" || e === "verifying" || e === "maintenance";
  return /* @__PURE__ */ r(
    "span",
    {
      className: k(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
        Li[o],
        a
      ),
      children: [
        n && /* @__PURE__ */ r("span", { className: k("h-2 w-2 rounded-full bg-current", l && "animate-pulse"), "aria-hidden": !0 }),
        s
      ]
    }
  );
}, Fe = ne(
  ({ className: e, value: t = 0, ...a }, n) => /* @__PURE__ */ r(
    "div",
    {
      ref: n,
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": t,
      className: k(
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
Fe.displayName = "Progress";
var Ai = "M6.59,0.66C8.93,-1.15 11.47,1.06 12.04,4.5C12.47,4.5 12.89,4.62 13.27,4.84C13.79,4.24 14.25,3.42 14.07,2.5C13.65,0.35 16.06,-1.39 18.35,1.58C20.16,3.92 17.95,6.46 14.5,7.03C14.5,7.46 14.39,7.89 14.16,8.27C14.76,8.78 15.58,9.24 16.5,9.06C18.63,8.64 20.38,11.04 17.41,13.34C15.07,15.15 12.53,12.94 11.96,9.5C11.53,9.5 11.11,9.37 10.74,9.15C10.22,9.75 9.75,10.58 9.93,11.5C10.35,13.64 7.94,15.39 5.65,12.42C3.83,10.07 6.05,7.53 9.5,6.97C9.5,6.54 9.63,6.12 9.85,5.74C9.25,5.23 8.43,4.76 7.5,4.94C5.37,5.36 3.62,2.96 6.59,0.66M5,16H7A2,2 0 0,1 9,18V24H7V22H5V24H3V18A2,2 0 0,1 5,16M5,18V20H7V18H5M12.93,16H15L12.07,24H10L12.93,16M18,16H21V18H18V22H21V24H18A2,2 0 0,1 16,22V18A2,2 0 0,1 18,16Z", Si = "M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z", Ti = "M8.27,3L3,8.27V15.73L8.27,21H15.73C17.5,19.24 21,15.73 21,15.73V8.27L15.73,3M9.1,5H14.9L19,9.1V14.9L14.9,19H9.1L5,14.9V9.1M11,15H13V17H11V15M11,7H13V13H11V7", Hi = "M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16", Mi = "M19.5,3.09L15,7.59V4H13V11H20V9H16.41L20.91,4.5L19.5,3.09M4,13V15H7.59L3.09,19.5L4.5,20.91L9,16.41V20H11V13H4Z", Vi = "M11,4H13V16L18.5,10.5L19.92,11.92L12,19.84L4.08,11.92L5.5,10.5L11,16V4Z", $i = "M10,21V19H6.41L10.91,14.5L9.5,13.09L5,17.59V14H3V21H10M14.5,10.91L19,6.41V10H21V3H14V5H17.59L13.09,9.5L14.5,10.91Z", Ri = "M12,7L17,12H14V16H10V12H7L12,7M12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20Z", Di = "M20,8H17.19C16.74,7.2 16.12,6.5 15.37,6L17,4.41L15.59,3L13.42,5.17C12.96,5.06 12.5,5 12,5C11.5,5 11.05,5.06 10.59,5.17L8.41,3L7,4.41L8.62,6C7.87,6.5 7.26,7.21 6.81,8H4V10H6.09C6.03,10.33 6,10.66 6,11V12H4V14H6V15C6,15.34 6.03,15.67 6.09,16H4V18H6.81C8.47,20.87 12.14,21.84 15,20.18C15.91,19.66 16.67,18.9 17.19,18H20V16H17.91C17.97,15.67 18,15.34 18,15V14H20V12H18V11C18,10.66 17.97,10.33 17.91,10H20V8M16,15A4,4 0 0,1 12,19A4,4 0 0,1 8,15V11A4,4 0 0,1 12,7A4,4 0 0,1 16,11V15M14,10V12H10V10H14M10,14H14V16H10V14Z", Fi = "M7.05 3.5C5.68 4.88 5.68 7.1 7.05 8.47L15.54 16.95C16.12 17.54 16.12 18.5 15.54 19.07C14.95 19.66 14 19.66 13.41 19.07L9.17 14.83L10.23 13.77L6.7 10.23L6.34 10.59L4.93 9.17C4.54 8.78 3.91 8.78 3.5 9.17L2.1 10.59C1.71 11 1.71 11.61 2.1 12L3.5 13.41L3.16 13.77L6.7 17.3L7.76 16.24L12 20.5C13.37 21.85 15.58 21.85 16.95 20.5C18.32 19.12 18.32 16.9 16.95 15.54L8.46 7.05C7.88 6.46 7.88 5.5 8.46 4.93C9.05 4.34 10 4.34 10.59 4.93L14.83 9.17L13.77 10.23L17.3 13.77L17.66 13.41L19.07 14.83C19.46 15.22 20.1 15.22 20.5 14.83L21.9 13.41C22.29 13 22.29 12.39 21.9 12L20.5 10.59L20.84 10.23L17.3 6.7L16.24 7.76L12 3.5C10.63 2.15 8.42 2.15 7.05 3.5M2.81 11.29L4.22 9.88L5.64 11.29L4.22 12.71M18.36 12.71L19.78 11.29L21.19 12.71L19.78 14.12Z", Oi = "M12 12H17V17H12V12M19 3H18V1H16V3H8V1H6V3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M19 5V7H5V5H19M5 19V9H19V19H5Z", Ei = "M12 2C17.5 2 22 6.5 22 12S17.5 22 12 22 2 17.5 2 12 6.5 2 12 2M12 4C10.1 4 8.4 4.6 7.1 5.7L18.3 16.9C19.3 15.5 20 13.8 20 12C20 7.6 16.4 4 12 4M16.9 18.3L5.7 7.1C4.6 8.4 4 10.1 4 12C4 16.4 7.6 20 12 20C13.9 20 15.6 19.4 16.9 18.3Z", Pi = "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z", zi = "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z", Ii = "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z", Bi = "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z", ji = "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z", Ui = "M6,4H18V5H21V7H18V9H21V11H18V13H21V15H18V17H21V19H18V20H6V19H3V17H6V15H3V13H6V11H3V9H6V7H3V5H6V4M11,15V18H12V15H11M13,15V18H14V15H13M15,15V18H16V15H15Z", Wi = "M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z", Zi = "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z", Yi = "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z", qi = "M6.5 20Q4.22 20 2.61 18.43 1 16.85 1 14.58 1 12.63 2.17 11.1 3.35 9.57 5.25 9.15 5.88 6.85 7.75 5.43 9.63 4 12 4 14.93 4 16.96 6.04 19 8.07 19 11 20.73 11.2 21.86 12.5 23 13.78 23 15.5 23 17.38 21.69 18.69 20.38 20 18.5 20H13Q12.18 20 11.59 19.41 11 18.83 11 18V12.85L9.4 14.4L8 13L12 9L16 13L14.6 14.4L13 12.85V18H18.5Q19.55 18 20.27 17.27 21 16.55 21 15.5 21 14.45 20.27 13.73 19.55 13 18.5 13H17V11Q17 8.93 15.54 7.46 14.08 6 12 6 9.93 6 8.46 7.46 7 8.93 7 11H6.5Q5.05 11 4.03 12.03 3 13.05 3 14.5 3 15.95 4.03 17 5.05 18 6.5 18H9V20M12 13Z", Gi = "M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z", Ki = "M20,19V7H4V19H20M20,3A2,2 0 0,1 22,5V19A2,2 0 0,1 20,21H4A2,2 0 0,1 2,19V5C2,3.89 2.9,3 4,3H20M13,17V15H18V17H13M9.58,13L5.57,9H8.4L11.7,12.3C12.09,12.69 12.09,13.33 11.7,13.72L8.42,17H5.59L9.58,13Z", Xi = "M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z", Qi = "M17 3H5C3.89 3 3 3.9 3 5V19C3 20.1 3.89 21 5 21H19C20.1 21 21 20.1 21 19V7L17 3M19 19H5V5H16.17L19 7.83V19M12 12C10.34 12 9 13.34 9 15S10.34 18 12 18 15 16.66 15 15 13.66 12 12 12M6 6H15V10H6V6Z", Ji = "M19,1L17.74,3.75L15,5L17.74,6.26L19,9L20.25,6.26L23,5L20.25,3.75M9,4L6.5,9.5L1,12L6.5,14.5L9,20L11.5,14.5L17,12L11.5,9.5M19,15L17.74,17.74L15,19L17.74,20.25L19,23L20.25,20.25L23,19L20.25,17.74", eo = "M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z", to = "M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z", ao = "M14,2L20,8V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2H14M18,20V9H13V4H6V20H18M12,12L16,16H13.5V19H10.5V16H8L12,12Z", ro = "M7,2H17L13.5,9H17L10,22V14H7V2M9,4V12H12V14.66L14,11H10.24L13.76,4H9Z", no = "M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M12,4A6,6 0 0,0 6,10C6,13.31 8.69,16 12.1,16L11.22,13.77C10.95,13.29 11.11,12.68 11.59,12.4L12.45,11.9C12.93,11.63 13.54,11.79 13.82,12.27L15.74,14.69C17.12,13.59 18,11.9 18,10A6,6 0 0,0 12,4M12,9A1,1 0 0,1 13,10A1,1 0 0,1 12,11A1,1 0 0,1 11,10A1,1 0 0,1 12,9M7,18A1,1 0 0,0 6,19A1,1 0 0,0 7,20A1,1 0 0,0 8,19A1,1 0 0,0 7,18M12.09,13.27L14.58,19.58L17.17,18.08L12.95,12.77L12.09,13.27Z", io = "M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3", oo = "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z", so = "M12,18.54L19.37,12.8L21,14.07L12,21.07L3,14.07L4.62,12.81L12,18.54M12,16L3,9L12,2L21,9L12,16M12,4.53L6.26,9L12,13.47L17.74,9L12,4.53Z", lo = "M12,4V2A10,10 0 0,0 2,12H4A8,8 0 0,1 12,4Z", co = "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z", uo = "M14,19H18V5H14M6,19H10V5H6V19Z", ho = "M8,5.14V19.14L19,12.14L8,5.14Z", mo = "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z", po = "M3,13H5.79L10.1,4.79L11.28,13.75L14.5,9.66L17.83,13H21V15H17L14.67,12.67L9.92,18.73L8.94,11.31L7,15H3V13Z", fo = "M12,10A2,2 0 0,1 14,12C14,12.5 13.82,12.94 13.53,13.29L16.7,22H14.57L12,14.93L9.43,22H7.3L10.47,13.29C10.18,12.94 10,12.5 10,12A2,2 0 0,1 12,10M12,8A4,4 0 0,0 8,12C8,12.5 8.1,13 8.28,13.46L7.4,15.86C6.53,14.81 6,13.47 6,12A6,6 0 0,1 12,6A6,6 0 0,1 18,12C18,13.47 17.47,14.81 16.6,15.86L15.72,13.46C15.9,13 16,12.5 16,12A4,4 0 0,0 12,8M12,4A8,8 0 0,0 4,12C4,14.36 5,16.5 6.64,17.94L5.92,19.94C3.54,18.11 2,15.23 2,12A10,10 0 0,1 12,2A10,10 0 0,1 22,12C22,15.23 20.46,18.11 18.08,19.94L17.36,17.94C19,16.5 20,14.36 20,12A8,8 0 0,0 12,4Z", go = "M17.65,6.35C16.2,4.9 14.21,4 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z", bo = "M12,4C14.1,4 16.1,4.8 17.6,6.3C20.7,9.4 20.7,14.5 17.6,17.6C15.8,19.5 13.3,20.2 10.9,19.9L11.4,17.9C13.1,18.1 14.9,17.5 16.2,16.2C18.5,13.9 18.5,10.1 16.2,7.7C15.1,6.6 13.5,6 12,6V10.6L7,5.6L12,0.6V4M6.3,17.6C3.7,15 3.3,11 5.1,7.9L6.6,9.4C5.5,11.6 5.9,14.4 7.8,16.2C8.3,16.7 8.9,17.1 9.6,17.4L9,19.4C8,19 7.1,18.4 6.3,17.6Z", vo = "M16.89,15.5L18.31,16.89C19.21,15.73 19.76,14.39 19.93,13H17.91C17.77,13.87 17.43,14.72 16.89,15.5M13,17.9V19.92C14.39,19.75 15.74,19.21 16.9,18.31L15.46,16.87C14.71,17.41 13.87,17.76 13,17.9M19.93,11C19.76,9.61 19.21,8.27 18.31,7.11L16.89,8.53C17.43,9.28 17.77,10.13 17.91,11M15.55,5.55L11,1V4.07C7.06,4.56 4,7.92 4,12C4,16.08 7.05,19.44 11,19.93V17.91C8.16,17.43 6,14.97 6,12C6,9.03 8.16,6.57 11,6.09V10L15.55,5.55Z", wo = "M2,21L23,12L2,3V10L17,12L2,14V21Z", xo = "M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M11,7H13V13H11V7M11,15H13V17H11V15Z", _o = "M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M10,17L6,13L7.41,11.59L10,14.17L16.59,7.58L18,9", yo = "M13,14C9.64,14 8.54,15.35 8.18,16.24C9.25,16.7 10,17.76 10,19A3,3 0 0,1 7,22A3,3 0 0,1 4,19C4,17.69 4.83,16.58 6,16.17V7.83C4.83,7.42 4,6.31 4,5A3,3 0 0,1 7,2A3,3 0 0,1 10,5C10,6.31 9.17,7.42 8,7.83V13.12C8.88,12.47 10.16,12 12,12C14.67,12 15.56,10.66 15.85,9.77C14.77,9.32 14,8.25 14,7A3,3 0 0,1 17,4A3,3 0 0,1 20,7C20,8.34 19.12,9.5 17.91,9.86C17.65,11.29 16.68,14 13,14M7,18A1,1 0 0,0 6,19A1,1 0 0,0 7,20A1,1 0 0,0 8,19A1,1 0 0,0 7,18M7,4A1,1 0 0,0 6,5A1,1 0 0,0 7,6A1,1 0 0,0 8,5A1,1 0 0,0 7,4M17,6A1,1 0 0,0 16,7A1,1 0 0,0 17,8A1,1 0 0,0 18,7A1,1 0 0,0 17,6Z", ko = "M21,9L17,5V8H10V10H17V13M7,11L3,15L7,19V16H14V14H7V11Z", No = "M5,3C3.89,3 3,3.89 3,5V19C3,20.11 3.89,21 5,21H19C20.11,21 21,20.11 21,19V5C21,3.89 20.11,3 19,3H5M5,5H19V19H5V5M7,7V9H17V7H7M7,11V13H17V11H7M7,15V17H14V15H7Z", Co = "M9,3V4H4V6H5V19A2,2 0 0,0 7,21H17A2,2 0 0,0 19,19V6H20V4H15V3H9M7,6H17V19H7V6M9,8V17H11V8H9M13,8V17H15V8H13Z", Lo = "M3,17V19H9V17H3M3,5V7H13V5H3M13,21V19H21V17H13V15H11V21H13M7,9V11H3V13H7V15H9V9H7M21,13V11H11V13H21M15,9H17V7H21V5H17V3H15V9Z", Ao = "M13.5,7A6.5,6.5 0 0,1 20,13.5A6.5,6.5 0 0,1 13.5,20H10V18H13.5C16,18 18,16 18,13.5C18,11 16,9 13.5,9H7.83L10.91,12.09L9.5,13.5L4,8L9.5,2.5L10.92,3.91L7.83,7H13.5M6,18H8V20H6V18Z", So = "M12,21L15.6,16.2C14.6,15.45 13.35,15 12,15C10.65,15 9.4,15.45 8.4,16.2L12,21M12,3C7.95,3 4.21,4.34 1.2,6.6L3,9C5.5,7.12 8.62,6 12,6C15.38,6 18.5,7.12 21,9L22.8,6.6C19.79,4.34 16.05,3 12,3M12,9C9.3,9 6.81,9.89 4.8,11.4L6.6,13.8C8.1,12.67 9.97,12 12,12C14.03,12 15.9,12.67 17.4,13.8L19.2,11.4C17.19,9.89 14.7,9 12,9Z", To = "M2.28,3L1,4.27L2.47,5.74C2.04,6 1.61,6.29 1.2,6.6L3,9C3.53,8.6 4.08,8.25 4.66,7.93L6.89,10.16C6.15,10.5 5.44,10.91 4.8,11.4L6.6,13.8C7.38,13.22 8.26,12.77 9.2,12.47L11.75,15C10.5,15.07 9.34,15.5 8.4,16.2L12,21L14.46,17.73L17.74,21L19,19.72M12,3C9.85,3 7.8,3.38 5.9,4.07L8.29,6.47C9.5,6.16 10.72,6 12,6C15.38,6 18.5,7.11 21,9L22.8,6.6C19.79,4.34 16.06,3 12,3M12,9C11.62,9 11.25,9 10.88,9.05L14.07,12.25C15.29,12.53 16.43,13.07 17.4,13.8L19.2,11.4C17.2,9.89 14.7,9 12,9Z", Ho = "M21,5H3V7H21V5M3,19H10V17H3V19M3,13H18C19,13 20,13.43 20,15C20,16.57 19,17 18,17H16V15L12,18L16,21V19H18C20.95,19 22,17.73 22,15C22,12.28 21,11 18,11H3V13Z";
function H(e, t) {
  const a = ({ className: n, title: i, ...o }) => /* @__PURE__ */ r(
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
        i && /* @__PURE__ */ r("title", { children: i }),
        /* @__PURE__ */ r("path", { d: e })
      ]
    }
  );
  return a.displayName = t, a;
}
const Mo = H(po, "Activity"), ct = H(Ai, "AirConditioner"), dt = H(Si, "AlertCircle"), Nt = H(Ti, "AlertOctagon"), ae = H(Hi, "AlertTriangle"), Nr = H(Vi, "ArrowDown"), Vo = H(Ri, "ArrowUpCircle");
H(Ei, "Ban");
H(Di, "Bug");
const $o = H(Fi, "Cable");
H(Oi, "Calendar");
const ue = H(Pi, "Check"), He = H(zi, "CheckCircle2"), Be = H(Ii, "ChevronDown"), Ro = H(Bi, "ChevronRight");
H(ji, "ChevronUp");
const ka = H(Wi, "Circle"), Cr = H(Zi, "Clock"), Xt = H(Xi, "Copy"), Do = H(Ui, "Cpu"), Fo = H(to, "Download"), Qt = H(No, "FileText"), Lr = H(ao, "FileUp");
H(yo, "GitBranch");
H(no, "HardDrive");
const Ar = H(io, "History"), re = H(oo, "Info");
H(so, "Layers");
const Q = H(lo, "Loader2");
H($i, "Maximize2");
H(Mi, "Minimize2");
const Oo = H(eo, "MoreVertical"), Eo = H(uo, "Pause"), Po = H(ho, "Play"), zo = H(mo, "Plus");
H(fo, "Radio");
const Io = H(go, "RefreshCw"), Oe = H(bo, "RotateCcw");
H(vo, "RotateCw");
const Bo = H(Qi, "Save"), Jt = H(co, "Search"), jo = H(wo, "Send"), Sr = H(Gi, "Settings");
H(xo, "ShieldAlert");
const Uo = H(_o, "ShieldCheck");
H(Lo, "Sliders");
H(Ji, "Sparkles");
const Wo = H(ko, "SwapHorizontal"), Tr = H(Ki, "Terminal"), Zo = H(Co, "Trash2"), Yo = H(Ao, "Undo"), qo = H(qi, "UploadCloud");
H(So, "Wifi");
const Hr = H(To, "WifiOff"), Go = H(Ho, "WrapText"), ut = H(Yi, "X");
H(ro, "Zap");
function Ko(e, t) {
  const a = e === "verifying_slot", [n, i] = L(null), [o, s] = L(() => Date.now());
  return U(() => {
    if (!a) {
      i(null);
      return;
    }
    i((c) => c ?? { startedAt: Date.now(), total: null }), s(Date.now());
    const l = setInterval(() => s(Date.now()), 1e3);
    return () => clearInterval(l);
  }, [a]), U(() => {
    a && t && t > 0 && i((l) => l && l.total === null ? { ...l, total: t } : l);
  }, [a, t]), n ? { elapsed: Math.max(0, Math.floor((o - n.startedAt) / 1e3)), total: n.total } : null;
}
function Xo(e) {
  if (e.total === null) return `${e.elapsed} s`;
  const t = e.total - e.elapsed;
  return t > 0 ? `${t} s left` : "Almost done";
}
const ht = ({ state: e, progress: t, probationS: a, extended: n = !1, compact: i = !1 }) => {
  const o = wi(e), s = pe[Math.max(0, Math.min(o, pe.length - 1))], l = e === "flashing", c = Ko(e, n ? null : a), d = n && e === "verifying_slot" ? { label: "waiting for Wi-Fi" } : c ? { label: Xo(c) } : null;
  return i ? /* @__PURE__ */ r("div", { className: "w-full min-w-0 space-y-1.5", children: [
    /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2 text-sm", children: [
      /* @__PURE__ */ r("span", { className: "flex items-center gap-2 min-w-0 text-ha-text", children: [
        /* @__PURE__ */ r(Q, { className: "h-4 w-4 animate-spin text-info shrink-0" }),
        /* @__PURE__ */ r("span", { className: "truncate", children: [
          s ? s.label : "Preparing",
          "…"
        ] }),
        d && /* @__PURE__ */ r("span", { className: "text-ha-muted shrink-0 tabular-nums", children: [
          "· ",
          d.label
        ] })
      ] }),
      /* @__PURE__ */ r("span", { className: "text-xs text-ha-muted shrink-0", children: [
        "Step ",
        Math.max(1, o + 1),
        " of ",
        pe.length
      ] })
    ] }),
    l && /* @__PURE__ */ r(Fe, { value: t, className: "h-1.5 border-0" })
  ] }) : /* @__PURE__ */ r("div", { className: "space-y-3", children: [
    /* @__PURE__ */ r("ol", { className: "space-y-2.5", children: pe.map((u, m) => {
      const p = m < o, h = m === o;
      return /* @__PURE__ */ r("li", { className: "flex items-center gap-3 text-sm", children: [
        /* @__PURE__ */ r(
          "span",
          {
            className: k(
              "h-6 w-6 rounded-full flex items-center justify-center shrink-0 border",
              p && "bg-ok text-primary-foreground border-ok",
              h && "border-info text-info",
              !p && !h && "border-ha-border text-ha-muted"
            ),
            children: p ? /* @__PURE__ */ r(ue, { className: "h-4 w-4" }) : h ? /* @__PURE__ */ r(Q, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ r("span", { className: "text-xs", children: m + 1 })
          }
        ),
        /* @__PURE__ */ r("span", { className: k(h ? "text-ha-text font-medium" : p ? "text-ha-text" : "text-ha-muted"), children: [
          u.label,
          h && u.key === "install" ? ` (${Math.round(t)}%)` : "",
          h && d && u.key === "check" && /* @__PURE__ */ r("span", { className: "font-normal text-info tabular-nums", children: [
            " · ",
            d.label
          ] })
        ] })
      ] }, u.key);
    }) }),
    s && o >= 0 && o < pe.length && /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: s.hint })
  ] });
}, Qo = ne(
  ({ className: e, variant: t = "default", padding: a = "default", ...n }, i) => {
    const o = {
      default: "bg-ha-card border-ha-border text-ha-text shadow-sm",
      subtle: "bg-ha-card-subtle border-ha-border/60 text-ha-text",
      ghost: "bg-transparent border-transparent text-ha-text",
      warning: "bg-gradient-to-br from-warn/10 via-ha-card to-ha-card border-warn/30 text-ha-text shadow-sm",
      alert: "bg-fault/10 border-fault/30 text-fault"
    }, s = {
      none: "p-0",
      sm: "p-2.5 sm:p-3",
      default: "p-3.5 sm:p-[18px]",
      lg: "p-4 sm:p-6"
    };
    return /* @__PURE__ */ r(
      "div",
      {
        ref: i,
        className: k(
          "rounded-xl border transition-all font-sans",
          o[t],
          s[a],
          e
        ),
        ...n
      }
    );
  }
);
Qo.displayName = "OpenCard";
const Jo = ({
  variant: e = "warning",
  icon: t,
  title: a,
  description: n,
  actions: i,
  className: o
}) => /* @__PURE__ */ r(
  "div",
  {
    className: k(
      "rounded-xl border p-3.5 sm:p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-sans",
      {
        warning: "bg-warn/10 border-warn/30 text-warn",
        error: "bg-fault/10 border-fault/30 text-fault",
        info: "bg-info/10 border-info/30 text-info",
        success: "bg-ok/10 border-ok/30 text-ok"
      }[e],
      o
    ),
    children: [
      /* @__PURE__ */ r("div", { className: "flex items-start gap-3 min-w-0", children: [
        t && /* @__PURE__ */ r("div", { className: "shrink-0 mt-0.5 sm:mt-0", children: t }),
        /* @__PURE__ */ r("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ r("div", { className: "text-sm font-semibold", children: a }),
          n && /* @__PURE__ */ r("div", { className: "text-xs opacity-90 mt-0.5", children: n })
        ] })
      ] }),
      i && /* @__PURE__ */ r("div", { className: "shrink-0 flex items-center gap-2 self-start sm:self-center", children: i })
    ]
  }
), ea = Wt({}), es = ({ open: e, onOpenChange: t, children: a }) => /* @__PURE__ */ r(ea.Provider, { value: { open: e, onOpenChange: t }, children: a }), Mr = ne(({ className: e, ...t }, a) => {
  const { onOpenChange: n } = Ee(ea);
  return /* @__PURE__ */ r(
    "div",
    {
      ref: a,
      onClick: () => n?.(!1),
      className: k(
        "fixed inset-0 z-50 bg-black/80 transition-opacity animate-in fade-in duration-150",
        e
      ),
      ...t
    }
  );
});
Mr.displayName = "DialogOverlay";
const ts = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
  full: "max-w-6xl"
}, Vr = ne(({ className: e, children: t, size: a = "md", overlayClassName: n, ...i }, o) => {
  const { open: s, onOpenChange: l } = Ee(ea), c = Wn();
  if (U(() => {
    if (!s) return;
    const u = (m) => {
      m.key === "Escape" && l?.(!1);
    };
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u);
  }, [s, l]), !s) return null;
  const d = /* @__PURE__ */ r(
    "div",
    {
      className: k(
        "fixed inset-0 z-50 overflow-y-auto overscroll-contain p-2 sm:p-4 md:p-6 flex min-h-full items-center justify-center",
        n
      ),
      children: [
        /* @__PURE__ */ r(Mr, {}),
        /* @__PURE__ */ r(
          "div",
          {
            ref: o,
            role: "dialog",
            "aria-modal": "true",
            className: k(
              "relative z-50 flex flex-col w-full my-auto min-h-0",
              // Responsive max height preventing off-screen overflow on mobile
              "max-h-[calc(100vh-1.5rem)] max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100vh-3rem)] sm:max-h-[calc(100dvh-3rem)]",
              // Size tiers
              ts[a],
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
              /* @__PURE__ */ r(
                "button",
                {
                  type: "button",
                  onClick: () => l?.(!1),
                  "aria-label": "Close dialog",
                  className: "absolute right-3 top-3 sm:right-4 sm:top-4 z-10 rounded-lg p-1.5 text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle transition-colors focus:outline-none focus:ring-1 focus:ring-ha-primary",
                  children: [
                    /* @__PURE__ */ r(ut, { className: "h-4 w-4" }),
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
  return c ? rr(d, c) : d;
});
Vr.displayName = "DialogContent";
const $r = ({
  className: e,
  ...t
}) => /* @__PURE__ */ r(
  "div",
  {
    className: k(
      "flex-1 min-h-0 overflow-y-auto overscroll-contain pr-1 -mr-1",
      e
    ),
    ...t
  }
);
$r.displayName = "DialogBody";
const Rr = ({
  className: e,
  ...t
}) => /* @__PURE__ */ r(
  "div",
  {
    className: k(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      e
    ),
    ...t
  }
);
Rr.displayName = "DialogHeader";
const Dr = ({
  className: e,
  ...t
}) => /* @__PURE__ */ r(
  "div",
  {
    className: k(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      e
    ),
    ...t
  }
);
Dr.displayName = "DialogFooter";
const Fr = ne(({ className: e, ...t }, a) => /* @__PURE__ */ r(
  "h2",
  {
    ref: a,
    className: k(
      "text-lg font-medium leading-none tracking-tight text-foreground",
      e
    ),
    ...t
  }
));
Fr.displayName = "DialogTitle";
const Or = ne(({ className: e, ...t }, a) => /* @__PURE__ */ r(
  "p",
  {
    ref: a,
    className: k("text-sm text-muted-foreground", e),
    ...t
  }
));
Or.displayName = "DialogDescription";
const Na = {
  e: "right-0 top-4 bottom-4 w-2 cursor-ew-resize",
  w: "left-0 top-4 bottom-4 w-2 cursor-ew-resize",
  s: "bottom-0 left-4 right-4 h-2 cursor-ns-resize",
  se: "bottom-0 right-0 h-5 w-5 cursor-nwse-resize",
  sw: "bottom-0 left-0 h-5 w-5 cursor-nesw-resize"
}, as = ({
  handleProps: e,
  className: t
}) => /* @__PURE__ */ r("div", { className: k("hidden sm:block", t), "aria-hidden": !0, children: [
  Object.keys(Na).map((a) => /* @__PURE__ */ r(
    "div",
    {
      "data-edge": a,
      title: "Drag to resize · double-click to reset",
      className: k("absolute z-20 touch-none select-none", Na[a]),
      ...e
    },
    a
  )),
  /* @__PURE__ */ r("span", { className: "pointer-events-none absolute bottom-1.5 right-1.5 h-2.5 w-2.5 border-b-2 border-r-2 border-ha-muted/50 rounded-br-sm" })
] });
function rs(e) {
  if (!e) return null;
  try {
    const t = JSON.parse(localStorage.getItem(e) ?? "null");
    return t && Number.isFinite(t.w) && Number.isFinite(t.h) ? { w: t.w, h: t.h } : null;
  } catch {
    return null;
  }
}
function Ct(e, t) {
  if (e)
    try {
      t ? localStorage.setItem(e, JSON.stringify(t)) : localStorage.removeItem(e);
    } catch {
    }
}
const Ca = (e, t, a) => Math.min(Math.max(e, t), Math.max(t, a));
function ns({
  minWidth: e = 560,
  minHeight: t = 420,
  margin: a = 24,
  storageKey: n
} = {}) {
  const i = K(null), o = K(null), [s, l] = L(() => rs(n)), [c, d] = L(!1), u = (g, f) => {
    g.style.width = `${f.w}px`, g.style.height = `${f.h}px`;
  }, m = X(() => {
    const g = (f, b) => {
      const v = o.current;
      if (!v) return;
      cancelAnimationFrame(v.raf), o.current = null, f.currentTarget.releasePointerCapture?.(f.pointerId), d(!1);
      const w = i.current;
      w && (delete w.dataset.resizing, w.style.willChange = ""), b && v.moved && (w && u(w, v.next), l(v.next), Ct(n, v.next));
    };
    return {
      onPointerDown: (f) => {
        const b = i.current;
        if (f.button !== 0 || !b) return;
        const v = b.getBoundingClientRect();
        o.current = {
          edge: f.currentTarget.dataset.edge,
          startX: f.clientX,
          startY: f.clientY,
          startW: v.width,
          startH: v.height,
          next: { w: v.width, h: v.height },
          moved: !1,
          raf: 0
        }, f.currentTarget.setPointerCapture(f.pointerId), f.preventDefault();
      },
      onPointerMove: (f) => {
        const b = o.current, v = i.current;
        if (!b || !v) return;
        const w = f.clientX - b.startX, _ = f.clientY - b.startY;
        let { w: A, h: T } = b.next;
        b.edge.includes("e") && (A = b.startW + 2 * w), (b.edge === "w" || b.edge === "sw") && (A = b.startW - 2 * w), b.edge.includes("s") && (T = b.startH + 2 * _), b.next = {
          w: Ca(A, e, window.innerWidth - a * 2),
          h: Ca(T, t, window.innerHeight - a * 2)
        }, b.moved || (b.moved = !0, v.style.maxWidth = "none", v.style.willChange = "width, height", v.dataset.resizing = "true", d(!0)), b.raf || (b.raf = requestAnimationFrame(() => {
          b.raf = 0, u(v, b.next);
        }));
      },
      onPointerUp: (f) => g(f, !0),
      onPointerCancel: (f) => g(f, !1),
      onDoubleClick: () => {
        l(null), Ct(n, null);
      }
    };
  }, [e, t, a, n]), p = X(
    () => s ? { width: `min(${s.w}px, 100%)`, height: s.h, maxWidth: "none" } : void 0,
    [s]
  ), h = G(() => {
    l(null), Ct(n, null);
  }, [n]);
  return {
    /** Attach to the dialog box (OpenModal `contentRef`). */
    ref: i,
    /** Apply to the dialog box (OpenModal `contentStyle`). */
    style: p,
    handleProps: m,
    /** True once the user has set a size (or is dragging): content should fill the box. */
    fixed: s !== null || c,
    reset: h
  };
}
const ie = ({
  open: e,
  onOpenChange: t,
  size: a = "md",
  title: n,
  subtitle: i,
  icon: o,
  iconClassName: s,
  badge: l,
  headerActions: c,
  footer: d,
  children: u,
  className: m,
  bodyClassName: p,
  resizable: h
}) => {
  const g = ns(typeof h == "object" ? h : {}), f = !!h, b = f && g.fixed;
  return /* @__PURE__ */ r(es, { open: e, onOpenChange: t, children: /* @__PURE__ */ r(
    Vr,
    {
      ref: f ? g.ref : void 0,
      style: f ? g.style : void 0,
      size: a,
      className: k("overflow-hidden", m),
      children: [
        (n || o || i || c) && /* @__PURE__ */ r(Rr, { className: "border-b border-ha-border pb-3 sm:pb-4 text-left", children: /* @__PURE__ */ r("div", { className: "flex flex-wrap items-start justify-between gap-3 pr-8", children: [
          /* @__PURE__ */ r("div", { className: "flex items-start gap-2.5 sm:gap-3 min-w-0", children: [
            o && /* @__PURE__ */ r(
              "div",
              {
                className: k(
                  "h-9 w-9 sm:h-10 sm:w-10 rounded-xl shrink-0 flex items-center justify-center border border-ha-border bg-ha-card-subtle text-ha-primary",
                  s
                ),
                children: o
              }
            ),
            /* @__PURE__ */ r("div", { className: "min-w-0 space-y-0.5", children: [
              n && /* @__PURE__ */ r(Fr, { className: "text-sm sm:text-base font-medium text-ha-text flex flex-wrap items-center gap-2", children: [
                /* @__PURE__ */ r("span", { children: n }),
                l
              ] }),
              i && /* @__PURE__ */ r(Or, { className: "text-xs text-ha-muted leading-relaxed line-clamp-2 sm:line-clamp-none", children: i })
            ] })
          ] }),
          c && /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5 shrink-0 self-center", children: c })
        ] }) }),
        u && /* @__PURE__ */ r($r, { className: k("py-1", b && "flex flex-col", p), children: typeof u == "function" ? u({ fixed: b }) : u }),
        d && /* @__PURE__ */ r(Dr, { className: "pt-2 sm:pt-3 border-t border-ha-border", children: d }),
        f && /* @__PURE__ */ r(as, { handleProps: g.handleProps })
      ]
    }
  ) });
};
function La(e) {
  return e == null || e === "" || e === "unknown" || e === "None" || e === "—" || e === "N/A" || typeof e == "number" && isNaN(e);
}
const ge = ({
  value: e,
  format: t,
  unit: a,
  placeholder: n = "—",
  isMismatch: i = !1,
  mismatchReason: o,
  className: s,
  placeholderClassName: l,
  title: c
}) => {
  if (La(e))
    return /* @__PURE__ */ r(
      "span",
      {
        className: k("text-ha-muted/60 font-mono select-none tracking-widest", l, s),
        title: c || "No telemetry received from node",
        children: n
      }
    );
  const d = t ? t(e) : e;
  return La(d) ? /* @__PURE__ */ r(
    "span",
    {
      className: k("text-ha-muted/60 font-mono select-none tracking-widest", l, s),
      title: c || "No telemetry received from node",
      children: n
    }
  ) : /* @__PURE__ */ r(
    "span",
    {
      className: k(
        "inline-flex items-center gap-1",
        i && "text-warn font-semibold",
        s
      ),
      title: i ? o || "Telemetry mismatch detected" : c,
      children: [
        /* @__PURE__ */ r("span", { children: [
          d,
          a ? ` ${a}` : ""
        ] }),
        i && /* @__PURE__ */ r(
          "span",
          {
            className: "inline-block w-1.5 h-1.5 rounded-full bg-warn shrink-0",
            title: o || "Mismatch detected"
          }
        )
      ]
    }
  );
}, is = ({
  icon: e,
  title: t,
  description: a,
  badge: n,
  children: i,
  disabled: o = !1,
  onClick: s,
  className: l,
  noBorder: c = !1
}) => /* @__PURE__ */ r(
  "div",
  {
    onClick: o ? void 0 : s,
    className: k(
      "py-3 sm:py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4",
      !c && "border-b border-ha-border/60",
      o && "opacity-50 pointer-events-none",
      s && !o && "cursor-pointer hover:bg-ha-card-subtle/40 -mx-2 px-2 rounded-lg transition-colors",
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
          a && /* @__PURE__ */ r("p", { className: "text-xs sm:text-xs text-ha-muted leading-relaxed", children: a })
        ] })
      ] }),
      /* @__PURE__ */ r("div", { className: "shrink-0 flex items-center justify-end self-end sm:self-center", children: i })
    ]
  }
), We = ({ label: e, children: t, action: a }) => /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-3 py-1.5 text-sm min-h-[36px]", children: [
  /* @__PURE__ */ r("span", { className: "text-ha-muted w-28 shrink-0", children: e }),
  /* @__PURE__ */ r("span", { className: "flex-1 min-w-0 break-words select-text", children: t }),
  a && /* @__PURE__ */ r("span", { className: "shrink-0", children: a })
] }), Er = ({ value: e, label: t, className: a }) => {
  const [n, i] = L(!1), o = K(void 0);
  return U(() => () => clearTimeout(o.current), []), /* @__PURE__ */ r(
    "button",
    {
      type: "button",
      onClick: async (l) => {
        l.stopPropagation();
        try {
          await navigator.clipboard?.writeText(e), i(!0), clearTimeout(o.current), o.current = setTimeout(() => i(!1), 1500);
        } catch {
        }
      },
      title: n ? "Copied" : `Copy${t ? ` ${t}` : ""}`,
      "aria-label": n ? "Copied" : `Copy ${t ?? e}`,
      className: k(
        "allow-offline shrink-0 p-1 rounded text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle transition-colors",
        a
      ),
      children: n ? /* @__PURE__ */ r(ue, { className: "h-4 w-4 text-ok" }) : /* @__PURE__ */ r(Xt, { className: "h-4 w-4" })
    }
  );
}, os = ({ value: e, label: t, mono: a, className: n }) => /* @__PURE__ */ r("span", { className: k("inline-flex items-center gap-1 min-w-0", n), children: [
  /* @__PURE__ */ r("span", { className: k("truncate select-text", a && "font-mono"), children: e }),
  /* @__PURE__ */ r(Er, { value: e, label: t })
] }), ss = {
  ok: "bg-ok text-ok",
  info: "bg-info text-info",
  warn: "bg-warn text-warn",
  fault: "bg-fault text-fault",
  muted: "bg-ha-muted text-ha-muted"
}, mt = ({ tone: e, pulse: t = "none", label: a, className: n }) => /* @__PURE__ */ r(
  "span",
  {
    role: a ? "img" : void 0,
    "aria-label": a,
    "aria-hidden": a ? void 0 : !0,
    title: a,
    "data-pulse": t,
    className: k("presence-dot inline-block h-2 w-2 shrink-0 rounded-full", ss[e], n)
  }
), ls = /* @__PURE__ */ new Set(["", "unknown", "—"]);
function Pr(e) {
  return typeof e == "number" ? e : typeof e == "string" && /^\d+$/.test(e.trim()) ? parseInt(e, 10) : null;
}
function zr(e) {
  if (e == null) return;
  const t = String(e).trim();
  return ls.has(t) ? void 0 : t;
}
const cs = {
  0: "Unknown",
  1: "eFuse (locked)",
  2: "Factory data",
  3: "Unprovisioned"
};
function ds(e) {
  const t = Pr(e);
  return t !== null ? cs[t] : zr(e);
}
function us(e) {
  if (Pr(e) === null)
    return zr(e);
}
const ta = { official: "Official", community: "Community", local: "Local build" };
function pt(e) {
  const t = e.advanced_telemetry ?? {}, a = qt(t.commit ?? t.git_commit), n = !!(a && a.endsWith("-dirty")), i = typeof t.official_build == "boolean" ? t.official_build : e.official_build, o = typeof t.is_community == "boolean" ? t.is_community : e.is_community;
  return { kind: n ? "local" : i === !0 ? "official" : i === !1 || o === !0 ? "community" : null, commit: a ? a.replace(/-dirty$/, "") : null, dirty: n };
}
const hs = { stable: "Stable", prerelease: "Early access" };
function ms(e) {
  const t = (e ?? "").trim().replace(/^v/i, "");
  return /^\d+\.\d+\.\d+/.test(t) ? /^\d+\.\d+\.\d+-/.test(t) ? "prerelease" : "stable" : null;
}
function nt(e) {
  const { kind: t } = pt(e);
  if (t === "official") {
    const a = ms(e.installed_version);
    return a ? hs[a] : null;
  }
  return t ? ta[t] : null;
}
const ps = {
  bootable: "Ready to revert",
  empty: "Empty",
  invalid: "Not a valid image",
  condemned: "Failed its trial"
}, fs = {
  none: null,
  rollback: "Rolled back after a failed trial",
  revert: "Reverted to the previous firmware",
  first_install: "First install",
  brand_switch: "AC brand changed",
  update: "Updated",
  downgrade: "Downgraded",
  rebuild: "Rebuilt"
}, gs = (e) => e.charAt(0).toUpperCase() + e.slice(1);
function aa(e) {
  if (!e || !e.brand && !e.version) return null;
  const t = [e.brand ? gs(e.brand) : null, e.version].filter(Boolean).join(" "), a = qt(e.commit);
  return a ? `${t} (${a})` : t;
}
function bs(e) {
  return e ? ps[e] ?? null : null;
}
function vs(e) {
  return e ? fs[e] ?? null : null;
}
function ws(e) {
  if (!e) return "The adapter has not reported its previous firmware yet.";
  if (e.can_revert) {
    const t = aa(e);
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
function xs(e) {
  return e.revert_changes_brand === !0 ? "The AC protocol will change, and the saved connection recipe will be reset." : null;
}
const z = Ft, Y = (e) => {
  if (e == null) return null;
  const t = String(e).trim();
  return t && t !== "unknown" && t !== "None" ? t : null;
}, J = (...e) => {
  const t = e.filter(Boolean);
  return t.length ? t.join(" · ") : null;
}, _s = { virgin: "Not done yet", configured: "Done" }, ys = ["", "Weak", "Fair", "Good", "Excellent"], ks = {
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
    label: "Paused after repeated errors",
    tone: "warn",
    hint: "Retries automatically after a stable period."
  }
};
function Ns(e) {
  return e.is_online === !1 || e.telemetry_state === "off" ? "Paused" : typeof e.effective_interval_s == "number" && e.effective_interval_s > 0 ? `Every ${e.effective_interval_s.toFixed(1)} s${e.is_focused ? " (live)" : ""}` : null;
}
function ra(e, t) {
  const a = e.advanced_telemetry || {}, n = e.is_online !== !1, i = e.recipe?.active ?? null, o = z(a.wifi_rssi ?? a.initial_rssi), s = gr(o), l = Pe(e.last_seen, t, {
    withRelative: !0,
    fallback: e.last_seen_formatted ?? null
  }), c = String(a.bus_status || e.bus_status || "").toLowerCase(), d = ks[c] ?? (c ? { label: c.replace(/_/g, " ") } : null), u = z(a.framing_errors), m = z(a.parity_errors), p = z(a.fifo_overflows), h = z(a.break_detects), g = [u, m, p, h].reduce((wt, tn) => wt + (tn ?? 0), 0), f = [u, m, p, h].some((wt) => wt !== null), b = J(Y(a.hvac_integration), Y(a.hvac_lib_version)), v = z(a.supply_voltage), w = a.power_fault === !0, _ = z(a.brownouts), A = z(a.v_cold_mv), T = z(a.v_post_rf_mv), y = z(a.voltage_dip_mv), V = z(a.peak_noise_mv), F = z(a.free_heap_kb), P = z(a.min_heap_kb), x = z(a.free_block_kb), M = z(a.heap_frag_pct), R = z(a.unstable_boots), D = z(a.nvs_used), I = z(a.nvs_total), S = z(a.nvs_ns), B = z(a.internal_temp_c), j = Y(a.identity_status), ee = j === "signed" || j === "genuine_calibrated" || j === "genuine_signed", vt = j === "signed" || j === "genuine_calibrated" || j === "genuine_signed" ? "Signed" : j === "unsigned" ? "Unsigned" : j === "unknown_revision" ? "Unknown hardware revision" : j?.replace(/_/g, " ") ?? null, xe = pt(e), _e = e.previous_firmware, je = xr(a.wifi_gate), en = Y(e.board_rev) ?? (Y(a.board_rev) ? `Rev ${Y(a.board_rev)}` : null);
  return [
    {
      key: "connection",
      title: "Connection",
      fields: [
        { key: "status", label: "Status", value: n ? J("Online", l && `updated ${l}`) : J("Offline", l && `last seen ${l}`), tone: n ? void 0 : "warn", ok: n },
        {
          key: "wifi",
          label: "Wi‑Fi",
          value: s.raw ? `${ys[s.bars]} (${s.raw})` : null,
          tone: s.bars === 1 ? "warn" : void 0,
          ok: s.bars >= 3,
          hint: s.bars === 1 ? "Weak signal can delay commands. Consider moving the access point closer." : void 0
        },
        { key: "ip", label: "IP address", value: Y(e.host), code: !0 },
        { key: "wifi_check", label: "Wi‑Fi check", value: je?.label ?? null, tone: je?.tone, ok: je?.ok, hint: je?.hint, advanced: !0 },
        { key: "wifi_aps", label: "Networks seen", value: z(a.wifi_aps) !== null ? String(z(a.wifi_aps)) : null, advanced: !0 },
        { key: "wifi_own", label: "Your network visible", value: typeof a.wifi_own_ssid == "boolean" ? a.wifi_own_ssid ? "Yes" : "No" : null, advanced: !0 },
        { key: "wifi_reason", label: "Last Wi‑Fi disconnect code", value: z(a.wifi_last_reason) !== null ? String(z(a.wifi_last_reason)) : null, code: !0, advanced: !0 },
        { key: "uptime", label: "Running for", value: fr(z(a.uptime_s)) },
        { key: "refresh", label: "Refresh rate", value: Ns(e), advanced: !0 },
        { key: "ports", label: "Ports", value: J(`API ${e.api_port ?? "—"}`, `OTA ${e.ota_port}`, e.diag_port ? `Terminal ${e.diag_port}` : null), advanced: !0 }
      ]
    },
    {
      key: "bus",
      title: "AC connection",
      fields: [
        { key: "link", label: "Link", value: d?.label ?? null, tone: d?.tone, ok: c === "synced" || c === "polarity_healed", hint: d?.hint },
        {
          key: "errors",
          label: "Transmission errors",
          value: f ? g === 0 ? "None" : `${g}` : null,
          tone: g > 0 ? "warn" : void 0,
          ok: f && g === 0,
          hint: g > 0 ? J(
            u ? `${u} framing` : null,
            m ? `${m} parity` : null,
            p ? `${p} overflow` : null,
            h ? `${h} line breaks` : null
          ) ?? void 0 : void 0
        },
        { key: "latency", label: "Response time", value: z(a.latency_ms) !== null ? `${z(a.latency_ms)} ms` : null },
        {
          key: "recipe",
          label: "Connection profile",
          // Firmware reports the recipe id in `recipe` (LAYERED builds) or `driver` (older builds).
          value: lt(e.recipe) ?? Y(a.recipe) ?? Y(a.driver)
        },
        { key: "inversion", label: "Line inversion", value: i ? Le(i.uart) : null, advanced: !0 },
        {
          key: "format",
          label: "Data format",
          value: i ? rt(i.uart) : z(a.baud) !== null ? `${z(a.baud)} baud` : null,
          advanced: !0
        },
        { key: "library", label: "Protocol library", value: b, advanced: !0 },
        { key: "noise", label: "Peak line noise", value: V !== null ? `${V} mV` : null, advanced: !0 }
      ]
    },
    {
      key: "power",
      title: "Power",
      fields: [
        {
          key: "supply",
          label: "Supply voltage",
          value: v !== null ? `${v.toFixed(2)} V` : null,
          tone: w ? "fault" : void 0,
          ok: v !== null && !w && ti(v).label === "OK",
          hint: w ? "Out of range. Check the cable and connector." : void 0
        },
        {
          key: "brownouts",
          label: "Brownouts",
          value: _ !== null ? String(_) : null,
          tone: _ && _ > 0 ? "warn" : void 0,
          hint: _ && _ > 0 ? "The supply dipped low enough to reset the adapter." : void 0
        },
        { key: "cold", label: "Voltage at power-on", value: A !== null ? `${(A / 1e3).toFixed(2)} V` : null, advanced: !0 },
        { key: "post_rf", label: "Voltage with Wi‑Fi on", value: T !== null ? `${(T / 1e3).toFixed(2)} V` : null, advanced: !0 },
        { key: "dip", label: "Largest dip under load", value: y !== null ? `${y} mV` : null, tone: y !== null && y > 300 ? "warn" : void 0, advanced: !0 },
        { key: "divider", label: "ADC divider", value: Y(a.adc_divider), advanced: !0 },
        { key: "power_status", label: "Power status", value: Y(a.power_status)?.replace(/_/g, " ") ?? null, advanced: !0 }
      ]
    },
    {
      key: "firmware",
      title: "Firmware",
      fields: [
        { key: "version", label: "Version", value: J(Y(e.installed_version), nt(e)) },
        { key: "slot", label: "Running partition", value: Y(e.active_slot), code: !0 },
        {
          key: "trial",
          label: "Trial run",
          value: e.trial_active ? e.trial_extended ? "Waiting for Wi-Fi to confirm stability" : J("Checking stability", e.trial_remaining_s ? `${e.trial_remaining_s} s left` : null) : null,
          advanced: !0
        },
        { key: "sealed", label: "Verified by", value: wr(a.seal_reason), advanced: !0 },
        { key: "prev_fw", label: "Previous firmware", value: J(aa(_e), bs(_e?.status)), advanced: !0 },
        { key: "last_change", label: "Last firmware change", value: vs(_e?.last_change), advanced: !0 },
        { key: "commit", label: "Commit", value: qt(a.commit) ?? null, code: !0, advanced: !0 },
        { key: "branch", label: "Branch", value: Y(a.branch), code: !0, advanced: !0 },
        { key: "built", label: "Built", value: ri(a.build_time, t), advanced: !0 },
        { key: "official", label: "Official build", value: xe.kind === null ? null : xe.kind === "official" ? "Yes" : xe.kind === "local" ? "No (built from uncommitted changes)" : "No (community build)", ok: xe.kind === "official", advanced: !0 },
        { key: "rollbacks", label: "Automatic rollbacks", value: z(a.rollback_cnt) !== null ? String(z(a.rollback_cnt)) : null, advanced: !0 }
      ]
    },
    {
      key: "hardware",
      title: "Hardware",
      fields: [
        { key: "board", label: "Board", value: J(Y(a.board_name), en) },
        { key: "mac", label: "MAC address", value: Y(e.mac), code: !0 },
        { key: "serial", label: "Serial number", value: Y(e.serial_number), code: !0 },
        { key: "identity", label: "Authenticity", value: vt, ok: ee, advanced: !0 },
        { key: "sku", label: "Hardware SKU", value: us(a.hw_sku) ?? null, code: !0, advanced: !0 },
        { key: "batch", label: "Manufacturing batch", value: Y(a.mfg_batch), code: !0, advanced: !0 },
        { key: "id_source", label: "Identity source", value: ds(a.identity_source) ?? null, advanced: !0 },
        { key: "temp", label: "Chip temperature", value: B !== null ? `${B.toFixed(1)} °C` : null, tone: B !== null && B > 80 ? "warn" : void 0, advanced: !0 }
      ]
    },
    {
      key: "system",
      title: "System",
      fields: [
        { key: "reset", label: "Last restart reason", value: Y(a.reset_reason), advanced: !0 },
        { key: "boots", label: "Boot count", value: z(a.boot_count) !== null ? String(z(a.boot_count)) : null, advanced: !0 },
        { key: "unstable", label: "Crash restarts in a row", value: R !== null ? String(R) : null, tone: R && R > 0 ? "warn" : void 0, advanced: !0 },
        { key: "heap", label: "Free memory", value: J(F !== null ? `${Math.round(F)} KB free` : null, P !== null ? `${Math.round(P)} KB lowest` : null), advanced: !0 },
        { key: "block", label: "Largest free block", value: J(x !== null ? `${Math.round(x)} KB` : null, M !== null ? `${M}% fragmented` : null), advanced: !0 },
        { key: "setup", label: "Setup", value: _s[e.setup?.state ?? ""] ?? null, advanced: !0 },
        {
          key: "nvs",
          label: "Settings storage",
          value: D !== null && I !== null ? J(`${D} of ${I} entries used`, S !== null ? `${S} groups` : null) : null,
          advanced: !0
        },
        { key: "verbose", label: "Verbose logging", value: e.is_verbose_debug === void 0 ? null : e.is_verbose_debug ? "On" : "Off", advanced: !0 },
        { key: "entry", label: "Config entry ID", value: Y(e.entry_id), code: !0, advanced: !0 },
        { key: "node", label: "Node ID", value: Y(e.node_id), code: !0, advanced: !0 }
      ]
    }
  ];
}
const Cs = ["h-1.5", "h-2.5", "h-3.5", "h-[18px]"], Ir = ({
  rssi: e,
  showDbm: t = !1,
  className: a
}) => {
  const n = gr(e);
  if (n.bars === 0)
    return /* @__PURE__ */ r("span", { className: k("text-ha-muted", a), title: "Signal strength not reported", children: "—" });
  const i = /* @__PURE__ */ r(
    "span",
    {
      role: "img",
      "aria-label": `Wi-Fi ${n.label}`,
      title: n.label,
      className: k("inline-flex items-end gap-[2px] h-[18px]", n.color),
      children: Cs.map((o, s) => /* @__PURE__ */ r("span", { className: k("w-[3px] rounded-[1px] bg-current", o, s >= n.bars && "opacity-25") }, s))
    }
  );
  return t ? /* @__PURE__ */ r("span", { className: k("inline-flex items-center gap-2", a), children: [
    i,
    /* @__PURE__ */ r("span", { className: "tabular-nums", children: n.raw })
  ] }) : /* @__PURE__ */ r("span", { className: a, children: i });
}, Ls = [
  ["connection", "uptime", "Running for", "text"],
  ["connection", "wifi", "Wi‑Fi", "wifi"],
  ["bus", "link", "AC link", "text"],
  ["power", "supply", "Supply", "text"],
  ["connection", "ip", "IP address", "copy"],
  ["firmware", "slot", "Partition", "text"]
], As = ({ field: e, kind: t, rssi: a }) => {
  const n = e?.value ?? null;
  if (n === null) return /* @__PURE__ */ r(ge, { value: null });
  if (t === "copy") return /* @__PURE__ */ r(os, { value: n, label: e?.label, mono: !0 });
  if (t === "wifi")
    return /* @__PURE__ */ r(Ir, { rssi: a, showDbm: !0 });
  const i = e?.tone === "fault" ? "fault" : e?.tone === "warn" ? "warn" : e?.ok ? "ok" : null;
  return /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-2 min-w-0", children: [
    i && /* @__PURE__ */ r(mt, { tone: i }),
    /* @__PURE__ */ r(
      "span",
      {
        className: k(
          "truncate select-text",
          e?.code && "font-mono",
          e?.tone === "warn" && "text-warn",
          e?.tone === "fault" && "text-fault"
        ),
        children: n
      }
    )
  ] });
}, Ss = ({ node: e }) => {
  const t = N((o) => o.hass), a = X(() => ra(e, t), [e, t]), n = e.advanced_telemetry ?? {}, i = n.wifi_rssi ?? n.initial_rssi ?? null;
  return /* @__PURE__ */ r("dl", { className: "grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-3", children: Ls.map(([o, s, l, c]) => /* @__PURE__ */ r("div", { className: "min-w-0", children: [
    /* @__PURE__ */ r("dt", { className: "text-xs text-ha-muted", children: l }),
    /* @__PURE__ */ r("dd", { className: "text-sm min-w-0", children: /* @__PURE__ */ r(As, { field: a.find((d) => d.key === o)?.fields.find((d) => d.key === s), kind: c, rssi: i }) })
  ] }, `${o}.${s}`)) });
}, Ts = ({
  items: e,
  label: t = "More actions",
  className: a
}) => {
  const [n, i] = L(!1), o = K(null);
  return U(() => {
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
  }, [n]), /* @__PURE__ */ r("div", { ref: o, className: k("relative", a), children: [
    /* @__PURE__ */ r(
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
        children: /* @__PURE__ */ r(Oo, { className: "h-5 w-5" })
      }
    ),
    n && /* @__PURE__ */ r(
      "div",
      {
        role: "menu",
        className: "absolute right-0 bottom-full mb-1 z-30 min-w-[220px] rounded-lg border border-ha-border bg-ha-card py-1 shadow-lg",
        children: e.map((s) => /* @__PURE__ */ r(E, { children: [
          s.separated && /* @__PURE__ */ r("div", { className: "my-1 h-px bg-ha-divider" }),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              role: "menuitem",
              disabled: s.disabled,
              title: s.disabled ? s.hint : void 0,
              onClick: (l) => {
                l.stopPropagation(), i(!1), s.onSelect();
              },
              className: k(
                "allow-offline w-full flex items-center gap-3 px-3 py-2 text-sm text-left transition-colors",
                "hover:bg-ha-card-subtle disabled:opacity-40 disabled:pointer-events-none",
                s.destructive ? "text-fault" : "text-ha-text"
              ),
              children: [
                s.icon && /* @__PURE__ */ r(s.icon, { className: "h-5 w-5 shrink-0 text-ha-muted" }),
                /* @__PURE__ */ r("span", { children: s.label })
              ]
            }
          )
        ] }, s.key))
      }
    )
  ] });
}, Aa = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, Sa = pr, Hs = (e, t) => (a) => {
  var n;
  if (t?.variants == null) return Sa(e, a?.class, a?.className);
  const { variants: i, defaultVariants: o } = t, s = Object.keys(i).map((d) => {
    const u = a?.[d], m = o?.[d];
    if (u === null) return null;
    const p = Aa(u) || Aa(m);
    return i[d][p];
  }), l = a && Object.entries(a).reduce((d, u) => {
    let [m, p] = u;
    return p === void 0 || (d[m] = p), d;
  }, {}), c = t == null || (n = t.compoundVariants) === null || n === void 0 ? void 0 : n.reduce((d, u) => {
    let { class: m, className: p, ...h } = u;
    return Object.entries(h).every((g) => {
      let [f, b] = g;
      return Array.isArray(b) ? b.includes({
        ...o,
        ...l
      }[f]) : {
        ...o,
        ...l
      }[f] === b;
    }) ? [
      ...d,
      m,
      p
    ] : d;
  }, []);
  return Sa(e, s, c, a?.class, a?.className);
}, Ms = Hs(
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
), C = ne(
  ({
    className: e,
    variant: t,
    size: a,
    isLoading: n = !1,
    loadingText: i,
    leftIcon: o,
    rightIcon: s,
    children: l,
    disabled: c,
    ...d
  }, u) => /* @__PURE__ */ r(
    "button",
    {
      ref: u,
      disabled: c || n,
      "aria-busy": n,
      className: k(Ms({ variant: t, size: a, className: e })),
      ...d,
      children: n ? /* @__PURE__ */ r(E, { children: [
        /* @__PURE__ */ r(Q, { className: "h-3.5 w-3.5 animate-spin shrink-0 mr-1.5" }),
        /* @__PURE__ */ r("span", { children: i || l })
      ] }) : /* @__PURE__ */ r(E, { children: [
        o && /* @__PURE__ */ r("span", { className: "mr-1.5 shrink-0 inline-flex items-center", children: o }),
        l,
        s && /* @__PURE__ */ r("span", { className: "ml-1.5 shrink-0 inline-flex items-center", children: s })
      ] })
    }
  )
);
C.displayName = "Button";
function ft(e) {
  return N(
    (t) => e ? t.catalog?.brands.find((a) => a.key === e) : void 0
  );
}
function Br(e) {
  const t = N((i) => i.setActiveModal), a = e.is_online !== !1, n = ze(e);
  return X(
    () => [
      {
        key: "change_ac",
        label: "Change AC brand",
        icon: Wo,
        onSelect: () => t("change_ac", e),
        disabled: !a || n
      },
      {
        key: "version_history",
        label: "Version history",
        icon: Ar,
        onSelect: () => t("version_history", e),
        disabled: !e.brand
      },
      {
        key: "changelog",
        label: "What's new",
        icon: Qt,
        onSelect: () => t("changelog", e, e.update?.to_version ?? e.installed_version ?? void 0),
        disabled: !e.brand
      },
      {
        key: "restart",
        label: "Restart adapter",
        icon: Oe,
        onSelect: () => t("restart", e),
        disabled: !a || n,
        separated: !0
      },
      {
        key: "reset_setup",
        label: "Run setup again",
        icon: Oe,
        onSelect: () => t("reset_setup", e),
        disabled: !a || n || !e.setup.supported,
        separated: !0
      },
      {
        key: "factory_reset",
        label: "Factory reset",
        icon: ae,
        onSelect: () => t("factory_reset", e),
        disabled: !a || n || !e.setup.supported || !e.setup.can_reset_full,
        hint: e.trial_active ? vr : void 0,
        destructive: !0
      },
      {
        key: "settings",
        label: "Settings & notes",
        icon: Sr,
        onSelect: () => t("settings", e)
      }
    ],
    [e, a, n, t]
  );
}
const Ta = {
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
}, Xe = /(?:\u001b\[|(?<=\s|^|\(|\[)\[)(\d{1,2}(?:;\d{1,2})*)m/g;
function Ha(e) {
  return e ? e.replace(Xe, "") : "";
}
function Vs(e, t = "text-ha-text") {
  if (!e) return [];
  if (!e.includes("m") || !/\[\d/.test(e))
    return [{ text: e, className: t }];
  const a = [];
  let n = t, i = !1, o = 0;
  Xe.lastIndex = 0;
  let s;
  for (; (s = Xe.exec(e)) !== null; ) {
    const l = e.slice(o, s.index);
    l.length > 0 && a.push({
      text: l,
      className: n + (i ? " font-bold" : "")
    });
    const d = s[1].split(";").map((u) => parseInt(u, 10));
    for (const u of d)
      u === 0 ? (n = t, i = !1) : u === 1 ? i = !0 : u === 2 ? n = "text-ha-muted" : Ta[u] && (n = Ta[u]);
    o = Xe.lastIndex;
  }
  return o < e.length && a.push({
    text: e.slice(o),
    className: n + (i ? " font-bold" : "")
  }), a.length > 0 ? a : [{ text: e, className: t }];
}
function $s(e = /* @__PURE__ */ new Date()) {
  const t = (a, n = 2) => String(a).padStart(n, "0");
  return `${t(e.getHours())}:${t(e.getMinutes())}:${t(e.getSeconds())}.${t(e.getMilliseconds(), 3)}`;
}
function Rs(e, t) {
  const a = N((I) => I.subscribeTerminal), n = N((I) => I.sendTerminalData), [i, o] = L([]), s = K(0), l = (I) => ({ ...I, id: s.current++ }), [c, d] = L("connecting"), [u, m] = L(""), [p, h] = L(!1), [g, f] = L(!1), [b, v] = L(""), [w, _] = L([]), [A, T] = L(-1), [y, V] = L(!1), F = e?.entry_id;
  U(() => {
    if (!F) return;
    o([]), d("connecting"), m(""), h(!1);
    let I, S = !0;
    return a(
      F,
      (B) => {
        S && o((j) => [...j.slice(-499), l(B)]);
      },
      (B) => {
        S && o(B.map(l));
      },
      (B, j) => {
        S && (d(B), j && m(j));
      }
    ).then((B) => {
      S ? I = B : B();
    }), () => {
      S = !1, I && I();
    };
  }, [t, F, a]);
  const P = G(() => {
    o([]);
  }, []), x = G(
    (I, S = !1) => {
      if (I.length === 0) return;
      const B = I.map((j) => {
        const ee = Ha(j.text);
        return S ? `[${j.timestamp}] ${ee}` : ee;
      }).join(`
`);
      navigator.clipboard.writeText(B), f(!0), setTimeout(() => f(!1), 2e3);
    },
    []
  ), M = G(() => {
    if (i.length === 0) return;
    const S = i.map(
      (_e) => `[${_e.timestamp}] ${Ha(_e.text)}`
    ).join(`
`), B = new Blob([S], { type: "text/plain;charset=utf-8" }), j = URL.createObjectURL(B), ee = document.createElement("a");
    ee.href = j;
    const vt = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-").slice(0, 19), xe = e?.clean_mac || e?.name || "openhvac";
    ee.download = `diag_${xe}_${vt}.log`, document.body.appendChild(ee), ee.click(), document.body.removeChild(ee), URL.revokeObjectURL(j);
  }, [i, e]), R = G(
    async (I) => {
      const S = (I ?? b).trim();
      if (!(!S || !e || y)) {
        V(!0);
        try {
          const B = $s();
          o((j) => [
            ...j.slice(-499),
            l({ timestamp: B, text: `> ${S}`, level: "tx" })
          ]), _((j) => [...j.slice(-49), S]), T(-1), await n(e.entry_id, S), I || v("");
        } finally {
          V(!1);
        }
      }
    },
    [b, e, y, n]
  ), D = G(
    (I) => {
      if (I.key === "ArrowUp") {
        if (I.preventDefault(), w.length === 0) return;
        const S = A === -1 ? w.length - 1 : Math.max(0, A - 1);
        T(S), v(w[S]);
      } else if (I.key === "ArrowDown") {
        if (I.preventDefault(), A === -1) return;
        const S = A + 1;
        S >= w.length ? (T(-1), v("")) : (T(S), v(w[S]));
      }
    },
    [w, A]
  );
  return {
    lines: i,
    connectionState: c,
    statusDetail: u,
    isPaused: p,
    setIsPaused: h,
    copied: g,
    commandInput: b,
    setCommandInput: v,
    isSending: y,
    handleClear: P,
    handleCopyLogs: x,
    handleExportLogs: M,
    handleSendCommand: R,
    handleInputKeyDown: D
  };
}
function Ds(e) {
  const [t, a] = L(""), [n, i] = L("all"), o = X(() => {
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
    setActiveFilter: i,
    filteredLines: o,
    resetFilters: () => {
      a(""), i("all");
    }
  };
}
function Fs({
  dependency: e,
  isPaused: t = !1,
  initialAutoScroll: a = !0
}) {
  const [n, i] = L(a), o = K(null), s = K(null), l = G(() => {
    const p = o.current;
    p && (p.scrollTop = p.scrollHeight, requestAnimationFrame(() => {
      o.current && (o.current.scrollTop = o.current.scrollHeight);
    }));
  }, []);
  U(() => {
    n && !t && l();
  }, [e, n, t, l]);
  const c = G((p) => {
    const h = o.current;
    if (h) {
      if (p.deltaY < 0)
        i(!1);
      else if (p.deltaY > 0) {
        const { scrollTop: g, scrollHeight: f, clientHeight: b } = h;
        f - Math.ceil(g) - b <= 25 && i(!0);
      }
    }
  }, []), d = G((p) => {
    p.touches.length > 0 && (s.current = p.touches[0].clientY);
  }, []), u = G((p) => {
    const h = o.current;
    if (!h || s.current === null || p.touches.length === 0) return;
    const g = p.touches[0].clientY, f = s.current - g;
    if (f < -10)
      i(!1);
    else if (f > 10) {
      const { scrollTop: b, scrollHeight: v, clientHeight: w } = h;
      v - Math.ceil(b) - w <= 25 && i(!0);
    }
  }, []), m = G(() => {
    i((p) => {
      const h = !p;
      return h && l(), h;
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
    toggleAutoScroll: m
  };
}
const Os = ({
  connectionState: e,
  statusDetail: t,
  isPaused: a,
  onTogglePause: n,
  autoScroll: i,
  onToggleAutoScroll: o,
  wrapLines: s,
  onToggleWrap: l,
  showHaTimestamp: c,
  onToggleHaTimestamp: d,
  copied: u,
  onCopyLogs: m,
  hasLines: p,
  onExportLogs: h,
  onClear: g
}) => /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-1 sm:gap-1.5", children: [
  /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-mono border border-ha-border bg-ha-card-subtle", children: [
    e === "connected" && /* @__PURE__ */ r(E, { children: [
      /* @__PURE__ */ r("span", { className: "relative flex h-2 w-2", children: [
        /* @__PURE__ */ r("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-ok opacity-75" }),
        /* @__PURE__ */ r("span", { className: "relative inline-flex rounded-full h-2 w-2 bg-ok" })
      ] }),
      /* @__PURE__ */ r("span", { className: "text-ok text-xs sm:text-xs", children: "Online" })
    ] }),
    (e === "connecting" || e === "reconnecting") && /* @__PURE__ */ r(E, { children: [
      /* @__PURE__ */ r(Q, { className: "h-3 w-3 animate-spin text-warn" }),
      /* @__PURE__ */ r("span", { className: "text-warn capitalize text-xs sm:text-xs", children: [
        e,
        "..."
      ] })
    ] }),
    e === "disconnected" && /* @__PURE__ */ r(E, { children: [
      /* @__PURE__ */ r(ka, { className: "h-2 w-2 text-ha-muted" }),
      /* @__PURE__ */ r("span", { className: "text-ha-muted text-xs sm:text-xs", children: "Disconnected" })
    ] }),
    e === "error" && /* @__PURE__ */ r(E, { children: [
      /* @__PURE__ */ r(ka, { className: "h-2 w-2 text-fault" }),
      /* @__PURE__ */ r("span", { className: "text-fault text-xs sm:text-xs", title: t, children: "Error" })
    ] })
  ] }),
  /* @__PURE__ */ r(
    C,
    {
      variant: "outline",
      size: "sm",
      onClick: o,
      className: k(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border flex items-center gap-1 transition-colors",
        i ? "bg-info/15 text-info border-info/40 shadow-xs" : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-card-subtle hover:text-ha-text"
      ),
      title: i ? "Following newest lines (click to lock position)" : "Follow OFF (click to auto-scroll to newest lines)",
      children: [
        /* @__PURE__ */ r(Nr, { className: k("h-3.5 w-3.5", i && "animate-pulse") }),
        /* @__PURE__ */ r("span", { className: "hidden sm:inline font-medium", children: i ? "Follow ON" : "Follow OFF" })
      ]
    }
  ),
  /* @__PURE__ */ r(
    C,
    {
      variant: "outline",
      size: "sm",
      onClick: n,
      className: k(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1",
        a ? "bg-warn/15 text-warn border-warn/30" : "bg-ha-card text-ha-text hover:bg-ha-card-subtle"
      ),
      title: a ? "Resume stream" : "Freeze stream for inspection",
      children: [
        a ? /* @__PURE__ */ r(Po, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ r(Eo, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ r("span", { className: "hidden md:inline", children: a ? "Resume" : "Pause" })
      ]
    }
  ),
  /* @__PURE__ */ r(
    C,
    {
      variant: "outline",
      size: "sm",
      onClick: l,
      className: k(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1",
        s ? "bg-ha-card-subtle text-info border-info/30" : "bg-ha-card text-ha-muted hover:bg-ha-card-subtle hover:text-ha-text"
      ),
      title: "Toggle word wrap (keep disabled for aligned tables and hex frames)",
      children: [
        /* @__PURE__ */ r(Go, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ r("span", { className: "hidden md:inline", children: s ? "Wrap ON" : "No Wrap" })
      ]
    }
  ),
  /* @__PURE__ */ r(
    C,
    {
      variant: "outline",
      size: "sm",
      onClick: d,
      className: k(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1",
        c ? "bg-ha-card-subtle text-info border-info/30" : "bg-ha-card text-ha-muted hover:bg-ha-card-subtle hover:text-ha-text"
      ),
      title: "Toggle Home Assistant arrival timestamps",
      children: [
        /* @__PURE__ */ r(Cr, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ r("span", { className: "hidden lg:inline", children: c ? "HA Time ON" : "HA Time OFF" })
      ]
    }
  ),
  /* @__PURE__ */ r(
    C,
    {
      variant: "outline",
      size: "sm",
      onClick: m,
      disabled: !p,
      className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1",
      title: "Copy clean logs (ANSI escape codes stripped)",
      children: u ? /* @__PURE__ */ r(E, { children: [
        /* @__PURE__ */ r(ue, { className: "h-3.5 w-3.5 text-ok" }),
        /* @__PURE__ */ r("span", { className: "text-ok hidden sm:inline", children: "Copied" })
      ] }) : /* @__PURE__ */ r(E, { children: [
        /* @__PURE__ */ r(Xt, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ r("span", { className: "hidden sm:inline", children: "Copy" })
      ] })
    }
  ),
  /* @__PURE__ */ r(
    C,
    {
      variant: "outline",
      size: "sm",
      onClick: h,
      disabled: !p,
      className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1",
      title: "Download full log session file",
      children: [
        /* @__PURE__ */ r(Fo, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ r("span", { className: "hidden md:inline", children: "Export" })
      ]
    }
  ),
  /* @__PURE__ */ r(
    C,
    {
      variant: "outline",
      size: "sm",
      onClick: g,
      disabled: !p,
      className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1",
      title: "Clear terminal buffer",
      children: [
        /* @__PURE__ */ r(Zo, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ r("span", { className: "hidden sm:inline", children: "Clear" })
      ]
    }
  )
] }), Es = ({
  totalCount: e,
  activeFilter: t,
  onFilterChange: a,
  searchQuery: n,
  onSearchChange: i
}) => /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center justify-between gap-2 px-1", children: [
  /* @__PURE__ */ r("div", { className: "flex items-center gap-1 text-xs", children: [
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: () => a("all"),
        className: k(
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
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: () => a("errors"),
        className: k(
          "px-2 py-0.5 rounded text-xs font-medium transition-colors",
          t === "errors" ? "bg-fault/20 text-fault border border-fault/40" : "bg-ha-card-subtle text-ha-muted hover:text-fault hover:bg-ha-border"
        ),
        children: "Errors"
      }
    ),
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: () => a("bus"),
        className: k(
          "px-2 py-0.5 rounded text-xs font-medium transition-colors",
          t === "bus" ? "bg-info/20 text-info border border-info/40" : "bg-ha-card-subtle text-ha-muted hover:text-info hover:bg-ha-border"
        ),
        children: "HVAC Bus"
      }
    ),
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: () => a("system"),
        className: k(
          "px-2 py-0.5 rounded text-xs font-medium transition-colors",
          t === "system" ? "bg-info/20 text-info border border-info/40" : "bg-ha-card-subtle text-ha-muted hover:text-info hover:bg-ha-border"
        ),
        children: "System"
      }
    )
  ] }),
  /* @__PURE__ */ r("div", { className: "relative min-w-[140px] sm:min-w-[200px]", children: [
    /* @__PURE__ */ r(Jt, { className: "absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-ha-muted pointer-events-none" }),
    /* @__PURE__ */ r(
      "input",
      {
        type: "text",
        value: n,
        onChange: (o) => i(o.target.value),
        placeholder: "Search stream...",
        className: "w-full pl-7 pr-6 py-1 bg-ha-card-subtle border border-ha-border rounded text-xs font-terminal text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-ha-primary"
      }
    ),
    n && /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: () => i(""),
        className: "absolute right-1.5 top-1/2 -translate-y-1/2 text-ha-muted hover:text-ha-text",
        children: /* @__PURE__ */ r(ut, { className: "h-3 w-3" })
      }
    )
  ] })
] }), jr = Ke.memo(
  ({ line: e, wrapLines: t, showHaTimestamp: a }) => {
    let n = "text-ha-text";
    e.level === "rx" ? n = "text-ok" : e.level === "tx" ? n = "text-info" : e.level === "error" ? n = "text-fault font-semibold" : e.level === "warn" ? n = "text-warn" : e.level === "system" && (n = "text-info");
    const i = Vs(e.text, n);
    return /* @__PURE__ */ r(
      "div",
      {
        className: k(
          "flex items-start gap-2 hover:bg-ha-card-subtle rounded px-1 group",
          // Wrapped rows reflow on every resize, so off-screen ones skip layout/paint. Not for unwrapped
          // rows: paint containment would clip long lines to the row box and kill horizontal scrolling.
          t ? "whitespace-pre-wrap break-words [content-visibility:auto] [contain-intrinsic-size:auto_15px]" : "whitespace-pre"
        ),
        children: [
          a && /* @__PURE__ */ r("span", { className: "text-ha-muted/50 select-none shrink-0 font-terminal text-xs leading-tight pt-0.5", children: e.timestamp }),
          /* @__PURE__ */ r("div", { className: "flex-1 font-terminal text-[11.5px] sm:text-[12px] leading-tight tracking-tight", children: i.map((o, s) => /* @__PURE__ */ r("span", { className: o.className, children: o.text }, s)) })
        ]
      }
    );
  }
);
jr.displayName = "TerminalLineRow";
const Ps = ({
  scrollRef: e,
  onWheel: t,
  onTouchStart: a,
  onTouchMove: n,
  lines: i,
  connectionState: o,
  host: s,
  port: l = 8888,
  fill: c = !1,
  wrapLines: d,
  showHaTimestamp: u,
  hasFilterActive: m,
  onResetFilters: p
}) => /* @__PURE__ */ r(
  "div",
  {
    ref: e,
    onWheel: t,
    onTouchStart: a,
    onTouchMove: n,
    className: k(
      "flex-1 min-w-0 max-w-full overflow-auto overscroll-contain rounded-lg p-2.5 sm:p-3 font-terminal text-xs select-text shadow-2xl border border-ha-border/80",
      "bg-[#070a11] text-slate-100",
      c ? "min-h-0 h-full" : "min-h-[260px] sm:min-h-[360px] max-h-[50vh] sm:max-h-[56vh]"
    ),
    children: i.length === 0 ? /* @__PURE__ */ r("div", { className: "h-full flex flex-col items-center justify-center text-ha-muted py-12 sm:py-16", children: o === "connecting" ? /* @__PURE__ */ r(E, { children: [
      /* @__PURE__ */ r(Q, { className: "h-6 w-6 animate-spin text-warn mb-2" }),
      /* @__PURE__ */ r("p", { className: "font-terminal text-xs", children: [
        "Connecting to ",
        s,
        ":",
        l,
        "..."
      ] }),
      /* @__PURE__ */ r("p", { className: "text-xs text-ha-muted/70 mt-1", children: "Opening raw TCP diagnostic stream socket on demand" })
    ] }) : m ? /* @__PURE__ */ r(E, { children: [
      /* @__PURE__ */ r(Jt, { className: "h-7 w-7 text-ha-muted/60 mb-2" }),
      /* @__PURE__ */ r("p", { className: "font-terminal text-xs", children: "No matching log lines found" }),
      /* @__PURE__ */ r(
        "button",
        {
          type: "button",
          onClick: p,
          className: "mt-2 text-xs text-info hover:underline",
          children: "Reset filters"
        }
      )
    ] }) : /* @__PURE__ */ r(E, { children: [
      /* @__PURE__ */ r(Tr, { className: "h-8 w-8 text-ha-muted/70 mb-2" }),
      /* @__PURE__ */ r("p", { className: "font-terminal text-xs", children: "Stream connected. Awaiting HVAC frames or telemetry..." })
    ] }) }) : (
      // Unwrapped lines make the list as wide as the longest one, so the screen scrolls horizontally
      // (touch, trackpad or shift+wheel) instead of cutting long frames off.
      /* @__PURE__ */ r("div", { className: k("space-y-0.5", !d && "w-max min-w-full"), children: i.map((h, g) => /* @__PURE__ */ r(
        jr,
        {
          line: h,
          wrapLines: d,
          showHaTimestamp: u
        },
        h.id ?? g
      )) })
    )
  }
), zs = ({
  filteredCount: e,
  totalCount: t,
  isPaused: a,
  autoScroll: n,
  onToggleAutoScroll: i,
  port: o = 8888
}) => /* @__PURE__ */ r("div", { className: "flex items-center justify-between px-1 text-xs font-terminal text-ha-muted/80", children: [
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
    a && /* @__PURE__ */ r("span", { className: "text-warn font-medium animate-pulse", children: "[PAUSED]" })
  ] }),
  /* @__PURE__ */ r("div", { className: "flex items-center gap-3", children: [
    /* @__PURE__ */ r("span", { children: [
      "TCP ",
      o
    ] }),
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: i,
        className: k(
          "hover:underline flex items-center gap-1",
          n ? "text-info" : "text-ha-muted"
        ),
        children: [
          /* @__PURE__ */ r(Nr, { className: "h-3 w-3" }),
          /* @__PURE__ */ r("span", { children: n ? "Follow ON" : "Follow OFF" })
        ]
      }
    )
  ] })
] }), Is = ({
  commandInput: e,
  onCommandInputChange: t,
  onKeyDown: a,
  onSendCommand: n,
  isConnected: i,
  isSending: o
}) => /* @__PURE__ */ r("div", { className: "w-full space-y-2", children: [
  /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs", children: [
    /* @__PURE__ */ r("span", { className: "text-ha-muted select-none text-xs sm:text-xs", children: "Quick commands:" }),
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: () => n("status"),
        className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/60 text-ha-text border border-ha-border font-terminal text-xs transition-colors",
        children: "status"
      }
    ),
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: () => n("info"),
        className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/60 text-ha-text border border-ha-border font-terminal text-xs transition-colors",
        children: "info"
      }
    ),
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: () => n("reboot"),
        className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/60 text-ha-text border border-ha-border font-terminal text-xs transition-colors",
        children: "reboot"
      }
    ),
    /* @__PURE__ */ r("span", { className: "text-ha-muted/60 text-xs hidden md:inline ml-auto", children: "Tip: Use ↑ / ↓ arrow keys in input for command history" })
  ] }),
  /* @__PURE__ */ r(
    "form",
    {
      onSubmit: (s) => {
        s.preventDefault(), n();
      },
      className: "flex items-center gap-2",
      children: [
        /* @__PURE__ */ r("div", { className: "relative flex-1 min-w-0", children: [
          /* @__PURE__ */ r("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-ok font-terminal text-sm select-none", children: ">" }),
          /* @__PURE__ */ r(
            "input",
            {
              type: "text",
              value: e,
              onChange: (s) => t(s.target.value),
              onKeyDown: a,
              placeholder: "Type command (e.g. status) and press Enter...",
              disabled: !i || o,
              className: "w-full pl-7 pr-3 py-2 bg-ha-bg border border-ha-border rounded-lg text-xs font-terminal text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-ha-primary focus:ring-1 focus:ring-ha-primary/30 disabled:opacity-50"
            }
          )
        ] }),
        /* @__PURE__ */ r(
          C,
          {
            type: "submit",
            size: "sm",
            disabled: !i || !e.trim() || o,
            className: "h-9 px-3 sm:px-4 bg-ok hover:bg-ok text-white text-xs font-medium rounded-lg shrink-0 flex items-center gap-1.5",
            children: [
              o ? /* @__PURE__ */ r(Q, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ r(jo, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ r("span", { className: "hidden sm:inline", children: "Send" })
            ]
          }
        )
      ]
    }
  )
] }), Bs = ({
  node: e,
  fill: t = !1,
  className: a
}) => {
  const n = Rs(e, !0), { searchQuery: i, setSearchQuery: o, activeFilter: s, setActiveFilter: l, filteredLines: c, resetFilters: d } = Ds(n.lines), [u, m] = L(!1), [p, h] = L(!1), g = Fs({
    dependency: c.length,
    isPaused: n.isPaused,
    initialAutoScroll: !0
  });
  return /* @__PURE__ */ r("div", { className: k("flex flex-col gap-2 min-h-0 min-w-0", t && "h-full", a), children: [
    /* @__PURE__ */ r(
      Os,
      {
        connectionState: n.connectionState,
        statusDetail: n.statusDetail,
        isPaused: n.isPaused,
        onTogglePause: () => n.setIsPaused((f) => !f),
        autoScroll: g.autoScroll,
        onToggleAutoScroll: g.toggleAutoScroll,
        wrapLines: u,
        onToggleWrap: () => m((f) => !f),
        showHaTimestamp: p,
        onToggleHaTimestamp: () => h((f) => !f),
        copied: n.copied,
        onCopyLogs: () => n.handleCopyLogs(c, p),
        hasLines: c.length > 0,
        onExportLogs: n.handleExportLogs,
        onClear: n.handleClear
      }
    ),
    /* @__PURE__ */ r(
      Es,
      {
        totalCount: n.lines.length,
        activeFilter: s,
        onFilterChange: l,
        searchQuery: i,
        onSearchChange: o
      }
    ),
    /* @__PURE__ */ r("div", { className: k("flex flex-col", t ? "flex-1 min-h-0" : "flex-1"), children: /* @__PURE__ */ r(
      Ps,
      {
        scrollRef: g.scrollContainerRef,
        onWheel: g.handleWheel,
        onTouchStart: g.handleTouchStart,
        onTouchMove: g.handleTouchMove,
        lines: c,
        connectionState: n.connectionState,
        host: e.host,
        port: e.diag_port,
        fill: t,
        wrapLines: u,
        showHaTimestamp: p,
        hasFilterActive: i !== "" || s !== "all",
        onResetFilters: d
      }
    ) }),
    /* @__PURE__ */ r(
      zs,
      {
        filteredCount: c.length,
        totalCount: n.lines.length,
        isPaused: n.isPaused,
        autoScroll: g.autoScroll,
        onToggleAutoScroll: g.toggleAutoScroll,
        port: e.diag_port
      }
    ),
    /* @__PURE__ */ r(
      Is,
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
}, gt = ({
  open: e,
  onClose: t,
  title: a,
  description: n,
  icon: i,
  iconContainerClass: o = "bg-warn/10 text-warn border border-warn/20",
  confirmLabel: s,
  confirmingLabel: l,
  confirmedLabel: c,
  confirmButtonClass: d = "bg-warn hover:bg-warn/90 text-primary-foreground",
  onConfirm: u
}) => {
  const [m, p] = L(!1), [h, g] = L(!1), f = () => {
    m || (g(!1), t());
  };
  return /* @__PURE__ */ r(
    ie,
    {
      open: e,
      onOpenChange: f,
      size: "sm",
      icon: i,
      iconClassName: o,
      title: a,
      subtitle: n,
      footer: /* @__PURE__ */ r("div", { className: "flex items-center justify-end gap-2 w-full", children: [
        /* @__PURE__ */ r(
          C,
          {
            variant: "outline",
            size: "sm",
            disabled: m,
            onClick: f,
            className: "text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ r(
          C,
          {
            size: "sm",
            disabled: m || h,
            onClick: async () => {
              p(!0);
              try {
                await u(), g(!0), setTimeout(() => {
                  f();
                }, 1200);
              } finally {
                p(!1);
              }
            },
            className: `text-xs font-medium flex items-center gap-1.5 transition-colors ${d}`,
            children: [
              m ? /* @__PURE__ */ r(Q, { className: "h-3.5 w-3.5 animate-spin" }) : h ? /* @__PURE__ */ r(ue, { className: "h-3.5 w-3.5 text-ok" }) : null,
              /* @__PURE__ */ r("span", { children: h ? c : m ? l : s })
            ]
          }
        )
      ] })
    }
  );
}, js = ({ node: e, onClose: t }) => {
  const a = N((n) => n.restartNode);
  return /* @__PURE__ */ r(
    gt,
    {
      open: !0,
      onClose: t,
      icon: /* @__PURE__ */ r(Oe, { className: "h-5 w-5" }),
      iconContainerClass: "bg-warn/10 text-warn border border-warn/20",
      title: `Restart ${e.name}?`,
      description: "The adapter restarts and reconnects in about 5 seconds. Your AC keeps running; control pauses briefly.",
      confirmLabel: "Restart",
      confirmingLabel: "Restarting…",
      confirmedLabel: "Restart sent",
      confirmButtonClass: "bg-warn hover:bg-warn/90 text-primary-foreground",
      onConfirm: async () => {
        await a(e.entry_id);
      }
    }
  );
}, Us = ({ node: e, onClose: t }) => {
  const a = N((o) => o.rollbackNode), n = e.previous_firmware, i = n ? xs(n) : null;
  return /* @__PURE__ */ r(
    gt,
    {
      open: !0,
      onClose: t,
      icon: /* @__PURE__ */ r(ae, { className: "h-5 w-5" }),
      iconContainerClass: "bg-fault/10 text-fault border border-fault/20",
      title: "Go back to the previous firmware?",
      description: /* @__PURE__ */ r(E, { children: [
        "The adapter will switch to ",
        aa(n) ?? "the firmware in its other slot",
        " and restart. Use this if the last update or brand change stopped your AC from responding.",
        i && /* @__PURE__ */ r("span", { className: "block mt-2 font-medium text-warn", children: i })
      ] }),
      confirmLabel: "Go back",
      confirmingLabel: "Switching…",
      confirmedLabel: "Switched",
      confirmButtonClass: "bg-fault hover:bg-fault/90 text-primary-foreground",
      onConfirm: async () => {
        await a(e.entry_id);
      }
    }
  );
}, bt = ne(
  ({
    checked: e = !1,
    onCheckedChange: t,
    disabled: a = !1,
    id: n,
    size: i = "default",
    activeColorClass: o = "bg-ha-primary border-ha-primary",
    className: s,
    "aria-label": l
  }, c) => {
    const d = () => {
      a || t?.(!e);
    }, u = (p) => {
      a || (p.key === " " || p.key === "Enter") && (p.preventDefault(), t?.(!e));
    }, m = i === "sm";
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
        onKeyDown: u,
        className: k(
          "peer relative inline-flex shrink-0 cursor-pointer items-center rounded-full border transition-colors select-none",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-ha-primary focus-visible:ring-offset-1 focus-visible:ring-offset-ha-card",
          m ? "h-4 w-7 border-transparent" : "h-5 w-9 border-transparent",
          e ? o : "bg-ha-card-subtle border-ha-border hover:border-ha-border/80",
          a && "cursor-not-allowed opacity-50",
          s
        ),
        children: /* @__PURE__ */ r(
          "span",
          {
            className: k(
              "pointer-events-none block rounded-full bg-white shadow-sm ring-0 transition-transform duration-150 ease-in-out",
              m ? k("h-3 w-3", e ? "translate-x-3.5" : "translate-x-0.5") : k("h-4 w-4", e ? "translate-x-[18px]" : "translate-x-0.5")
            )
          }
        )
      }
    );
  }
);
bt.displayName = "Switch";
const Ws = ({
  indoorModel: e,
  setIndoorModel: t,
  outdoorModel: a,
  setOutdoorModel: n,
  locationTag: i,
  setLocationTag: o,
  customNotes: s,
  setCustomNotes: l,
  rows: c = 3
}) => /* @__PURE__ */ r("div", { className: "space-y-3", children: [
  /* @__PURE__ */ r("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3", children: [
    /* @__PURE__ */ r("div", { className: "space-y-1", children: [
      /* @__PURE__ */ r("label", { className: "text-xs font-medium text-ha-muted block", children: "Indoor Unit Model" }),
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
      /* @__PURE__ */ r("label", { className: "text-xs font-medium text-ha-muted block", children: "Outdoor Condenser Model" }),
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
      /* @__PURE__ */ r("label", { className: "text-xs font-medium text-ha-muted block", children: "Location / Breaker Tag" }),
      /* @__PURE__ */ r(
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
  /* @__PURE__ */ r("div", { className: "space-y-1", children: [
    /* @__PURE__ */ r("label", { className: "text-xs font-medium text-ha-muted block", children: "Technician Field & Maintenance Notes" }),
    /* @__PURE__ */ r(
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
function Zs(e) {
  const t = N((v) => v.saveNodeMetadata), [a, n] = L(""), [i, o] = L(""), [s, l] = L(""), [c, d] = L(""), [u, m] = L(!1), [p, h] = L(!1), [g, f] = L(null);
  U(() => {
    e && (n(e.indoor_model || ""), o(e.outdoor_model || ""), l(e.location_tag || ""), d(e.custom_notes || ""), h(!1), f(null));
  }, [e]);
  const b = G(async () => {
    if (!e) return !1;
    m(!0), h(!1), f(null);
    try {
      const v = await t(e.entry_id, {
        indoor_model: a.trim(),
        outdoor_model: i.trim(),
        location_tag: s.trim(),
        custom_notes: c.trim()
      });
      return v && (h(!0), setTimeout(() => h(!1), 2500)), v;
    } catch (v) {
      return f(Ot(v, "Failed to save field notes.")), !1;
    } finally {
      m(!1);
    }
  }, [e, a, i, s, c, t]);
  return {
    indoorModel: a,
    setIndoorModel: n,
    outdoorModel: i,
    setOutdoorModel: o,
    locationTag: s,
    setLocationTag: l,
    customNotes: c,
    setCustomNotes: d,
    isSaving: u,
    saveSuccess: p,
    errorMessage: g,
    saveMetadata: b
  };
}
const Ur = ({ node: e, onSaved: t, onCancel: a }) => {
  const n = N(
    (y) => e ? !!y.isTogglingVerboseDebug[e.entry_id] : !1
  ), i = N((y) => y.setVerboseDebug), {
    indoorModel: o,
    setIndoorModel: s,
    outdoorModel: l,
    setOutdoorModel: c,
    locationTag: d,
    setLocationTag: u,
    customNotes: m,
    setCustomNotes: p,
    saveMetadata: h
  } = Zs(e), [g, f] = L(!1), [b, v] = L(!1), [w, _] = L(null);
  U(() => {
    _(null), v(!1);
  }, [e.entry_id]);
  const A = async (y) => {
    if (e.is_online)
      try {
        await i(e.entry_id, y);
      } catch (V) {
        _(Ot(V, "Failed to toggle debug logging."));
      }
  }, T = async () => {
    f(!0), _(null), v(!1);
    try {
      await h() ? (v(!0), setTimeout(() => {
        v(!1), t?.();
      }, 1200)) : _("Failed to save configuration to Home Assistant backend.");
    } catch (y) {
      _(Ot(y, "An unexpected error occurred while saving."));
    } finally {
      f(!1);
    }
  };
  return /* @__PURE__ */ r("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ r("div", { className: "space-y-6 py-2 select-text", children: [
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("div", { className: "flex items-center gap-2 pb-2 border-b border-ha-border", children: [
          /* @__PURE__ */ r(Mo, { className: "h-4 w-4 text-info" }),
          /* @__PURE__ */ r("h3", { className: "text-xs font-semibold text-ha-text uppercase tracking-wider", children: "Protocol Diagnostics" })
        ] }),
        /* @__PURE__ */ r(
          is,
          {
            icon: /* @__PURE__ */ r(Do, { className: "h-4 w-4 text-warn" }),
            title: "Verbose Protocol Debugging",
            description: "Stream raw UART packet frames, byte dumps, and internal state transitions over TCP port 8888. Automatically reverts to OFF when panel closes.",
            noBorder: !0,
            badge: e.is_verbose_debug ? /* @__PURE__ */ r("span", { className: "text-xs uppercase font-mono px-1.5 py-0.5 rounded bg-warn/20 text-warn border border-warn/40 flex items-center gap-1", children: [
              /* @__PURE__ */ r("span", { className: "h-1.5 w-1.5 rounded-full bg-warn animate-pulse" }),
              "Active"
            ] }) : void 0,
            children: /* @__PURE__ */ r(
              bt,
              {
                checked: !!e.is_verbose_debug,
                disabled: n || e.is_online === !1,
                activeColorClass: "bg-warn border-warn",
                onCheckedChange: A,
                "aria-label": "Toggle Verbose Protocol Debugging"
              }
            )
          }
        )
      ] }),
      /* @__PURE__ */ r("div", { className: "space-y-3", children: [
        /* @__PURE__ */ r("div", { className: "flex items-center gap-2 pb-2 border-b border-ha-border", children: [
          /* @__PURE__ */ r(Qt, { className: "h-4 w-4 text-info" }),
          /* @__PURE__ */ r("h3", { className: "text-xs font-semibold text-ha-text uppercase tracking-wider", children: "Physical Installation & Field Notes" })
        ] }),
        /* @__PURE__ */ r(
          Ws,
          {
            indoorModel: o,
            setIndoorModel: s,
            outdoorModel: l,
            setOutdoorModel: c,
            locationTag: d,
            setLocationTag: u,
            customNotes: m,
            setCustomNotes: p
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ r("div", { className: "pt-3 border-t border-ha-border", children: /* @__PURE__ */ r("div", { className: "w-full flex flex-col sm:flex-row items-center justify-between gap-3", children: [
      /* @__PURE__ */ r("div", { className: "text-xs min-h-5 flex items-center", children: [
        b && /* @__PURE__ */ r("span", { className: "text-ok flex items-center gap-1.5 font-medium animate-in fade-in", children: [
          /* @__PURE__ */ r(He, { className: "h-4 w-4" }),
          "Settings saved permanently to Home Assistant host."
        ] }),
        w && /* @__PURE__ */ r("span", { className: "text-fault flex items-center gap-1.5 font-medium animate-in fade-in", children: [
          /* @__PURE__ */ r(dt, { className: "h-4 w-4 shrink-0" }),
          w
        ] })
      ] }),
      /* @__PURE__ */ r("div", { className: "flex items-center gap-2 self-end sm:self-center", children: [
        a && /* @__PURE__ */ r(
          C,
          {
            variant: "outline",
            size: "sm",
            disabled: g,
            onClick: a,
            className: "border-ha-border bg-ha-card text-ha-muted hover:text-ha-text",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ r(
          C,
          {
            size: "sm",
            isLoading: g,
            loadingText: "Saving...",
            onClick: T,
            leftIcon: /* @__PURE__ */ r(Bo, { className: "h-4 w-4" }),
            className: "bg-ha-primary hover:bg-info/90 text-primary-foreground font-medium",
            children: "Save Settings"
          }
        )
      ] })
    ] }) })
  ] });
}, Ys = ({ open: e, onClose: t, node: a }) => !e || !a ? null : /* @__PURE__ */ r(
  ie,
  {
    open: e,
    onOpenChange: t,
    size: "lg",
    icon: /* @__PURE__ */ r(Sr, { className: "h-5 w-5 text-info" }),
    title: `Controller Settings (${a.mac_suffix})`,
    subtitle: `${a.name || "OpenHVAC Controller"} • IP: ${a.host || "Unknown"}`,
    badge: /* @__PURE__ */ r("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-ha-card-subtle text-ha-text border border-ha-border", children: a.brand ? a.brand.toUpperCase() : "UNASSIGNED" }),
    children: /* @__PURE__ */ r(Ur, { node: a, onSaved: t, onCancel: t })
  }
), qs = ["preflight", "downloading", "verifying", "flashing"];
function Gs(e) {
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
function Ks(e) {
  const [t, a] = L(null), n = K(e);
  n.current = e;
  const i = K(e.ota_in_progress);
  return U(() => {
    e.ota_in_progress ? a(null) : i.current && a(Gs(n.current)), i.current = e.ota_in_progress;
  }, [e.ota_in_progress]), { result: t, dismiss: () => a(null) };
}
const Xs = {
  ok: "border-ok/30 bg-ok/10",
  warn: "border-warn/30 bg-warn/10"
}, Qs = { ok: He, warn: ae }, Js = { ok: "text-ok", warn: "text-warn" }, el = ({ node: e }) => {
  const t = N((c) => c.cancelFlash), { result: a, dismiss: n } = Ks(e), i = K(null), o = e.recipe?.state === "applying" || e.recipe?.state === "awaiting_ac", s = e.ota_in_progress || !!e.action_in_progress || o;
  if (U(() => {
    (s || a) && i.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [s, a]), !s && !a) return null;
  if (e.ota_in_progress)
    return /* @__PURE__ */ r("div", { ref: i, className: "rounded-lg border border-info/30 bg-info/5 p-3 space-y-3", role: "status", children: [
      /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-3", children: [
        /* @__PURE__ */ r("h4", { className: "text-sm font-medium", children: "Updating firmware" }),
        e.ota_state && qs.includes(e.ota_state) && /* @__PURE__ */ r(C, { variant: "ghost", size: "sm", onClick: () => t(e.entry_id), children: "Cancel" })
      ] }),
      /* @__PURE__ */ r(ht, { state: e.ota_state, progress: e.ota_progress, probationS: e.trial_remaining_s, extended: e.trial_extended }),
      e.ota_state === "flashing" && /* @__PURE__ */ r(Fe, { value: e.ota_progress, className: "h-1.5 border-0" }),
      /* @__PURE__ */ r("p", { className: "text-xs text-ha-muted", children: "Keep the adapter powered. Your AC keeps running." })
    ] });
  if (e.action_in_progress) {
    const c = e.action_state && yi[e.action_state] || "Working", d = e.action_progress ?? 0;
    return /* @__PURE__ */ r("div", { ref: i, className: "rounded-lg border border-info/30 bg-info/5 p-3 space-y-2", role: "status", children: [
      /* @__PURE__ */ r("p", { className: "flex items-center gap-2 text-sm font-medium", children: [
        /* @__PURE__ */ r(Q, { className: "h-4 w-4 animate-spin text-info" }),
        c,
        "…"
      ] }),
      d > 0 && /* @__PURE__ */ r(Fe, { value: d, className: "h-1.5 border-0" })
    ] });
  }
  if (o)
    return /* @__PURE__ */ r("div", { ref: i, className: "rounded-lg border border-info/30 bg-info/5 p-3", role: "status", children: /* @__PURE__ */ r("p", { className: "flex items-center gap-2 text-sm font-medium", children: [
      /* @__PURE__ */ r(Q, { className: "h-4 w-4 animate-spin text-info" }),
      e.recipe?.state === "awaiting_ac" ? "Waiting for your AC to answer…" : "Applying connection settings…"
    ] }) });
  const l = Qs[a.tone];
  return /* @__PURE__ */ r(
    "div",
    {
      ref: i,
      role: "status",
      className: k("flex items-start gap-3 rounded-lg border p-3", Xs[a.tone]),
      children: [
        /* @__PURE__ */ r(l, { className: k("h-5 w-5 shrink-0 mt-0.5", Js[a.tone]) }),
        /* @__PURE__ */ r("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: a.title }),
          a.detail && /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: a.detail })
        ] }),
        /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            onClick: n,
            "aria-label": "Dismiss",
            className: "allow-offline shrink-0 p-1 rounded text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle",
            children: /* @__PURE__ */ r(ut, { className: "h-4 w-4" })
          }
        )
      ]
    }
  );
}, tl = ["ota", "recipe", "action", "setup"], al = ({ node: e }) => {
  const t = N((n) => n.dismissFailure), a = tl.map((n) => e.failures?.[n]).filter((n) => n !== void 0);
  return a.length === 0 ? null : /* @__PURE__ */ r("div", { className: "space-y-2", role: "status", children: a.map((n) => {
    const { title: i, hint: o } = De(n);
    return /* @__PURE__ */ r(
      Jo,
      {
        variant: "error",
        icon: /* @__PURE__ */ r(dt, { className: "h-5 w-5" }),
        title: i,
        description: o,
        actions: /* @__PURE__ */ r(C, { variant: "ghost", size: "sm", onClick: () => t(e, n.process), children: "Dismiss" })
      },
      n.process
    );
  }) });
}, Ma = 233, Va = 2882360370, rl = 1330140739, nl = 1984 * 1024, il = ["linkerlabs.openhvac", "openhvac"];
function he(e, t, a) {
  const n = [];
  for (let i = 0; i < a; i++) {
    const o = e.getUint8(t + i);
    if (o === 0) break;
    n.push(o);
  }
  return String.fromCharCode(...n).trim();
}
async function ol(e) {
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
  if (t > nl)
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
  const a = Math.min(t, 256 * 1024), i = await e.slice(0, a).arrayBuffer(), o = new DataView(i), s = o.getUint8(0);
  if (s !== Ma)
    return {
      isValid: !1,
      projectName: "unknown",
      version: "unknown",
      brand: "unknown",
      buildTimestamp: "unknown",
      idfVersion: "unknown",
      elfSha256: "—",
      fileSize: t,
      rejectionReason: `Invalid ESP32 image header: expected magic byte 0x${Ma.toString(16).toUpperCase()}, found 0x${s.toString(16).toUpperCase()}.`
    };
  let l = -1;
  const c = a - 176;
  for (let _ = 32; _ <= c; _ += 4)
    if (o.getUint32(_, !0) === Va) {
      l = _;
      break;
    }
  if (l === -1) {
    for (let _ = 0; _ <= c; _++)
      if (o.getUint32(_, !0) === Va) {
        l = _;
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
  const d = he(o, l + 16, 32), u = he(o, l + 48, 32), m = he(o, l + 80, 16), p = he(o, l + 96, 16), h = he(o, l + 112, 32);
  let g = "";
  for (let _ = 0; _ < 32; _++) {
    const A = o.getUint8(l + 144 + _);
    g += A.toString(16).padStart(2, "0");
  }
  const f = u.toLowerCase();
  if (!il.some(
    (_) => f === _ || f.startsWith(`${_}.`) || f.startsWith(`${_}-`)
  ))
    return {
      isValid: !1,
      projectName: u || "unknown",
      version: d || "unknown",
      brand: "unknown",
      buildTimestamp: `${p} ${m}`.trim() || "unknown",
      idfVersion: h || "unknown",
      elfSha256: g,
      fileSize: t,
      rejectionReason: `Foreign project binary rejected ('${u || "unknown"}'). Only official LinkerLabs OpenHVAC firmware ('linkerlabs.openhvac') is allowed.`
    };
  let v = "universal", w = d;
  for (let _ = 0; _ <= a - 80; _ += 4)
    if (o.getUint32(_, !0) === rl) {
      const A = he(o, _ + 8, 16), T = he(o, _ + 24, 16);
      A && (v = A), T && (w = T);
      break;
    }
  return {
    isValid: !0,
    projectName: u,
    version: w || "custom",
    brand: v,
    buildTimestamp: `${p} ${m}`.trim() || "unknown",
    idfVersion: h,
    elfSha256: g,
    fileSize: t
  };
}
const sl = "4 MB";
function ll(e) {
  return e === 413 ? `A proxy in front of Home Assistant refused the upload because the file is too large for it (HTTP 413). Raise its request body limit to at least ${sl} (nginx: client_max_body_size), or open Home Assistant directly by its IP address and try again.` : `Server upload rejected with HTTP ${e}`;
}
function cl(e, t) {
  const a = N((T) => T.hass), n = N((T) => T.fetchFleet), [i, o] = L(null), [s, l] = L(null), [c, d] = L(!1), [u, m] = L(!1), [p, h] = L(0), [g, f] = L(null), [b, v] = L(null), w = G(async (T) => {
    o(T), f(null), v(null), d(!0);
    try {
      const y = await ol(T);
      l(y), y.isValid || f(y.rejectionReason || "Invalid firmware image.");
    } catch (y) {
      const V = y instanceof Error ? y.message : String(y);
      f(`Failed to inspect binary: ${V}`), l(null);
    } finally {
      d(!1);
    }
  }, []), _ = G(() => {
    o(null), l(null), f(null), v(null), h(0), m(!1);
  }, []), A = G(async () => {
    if (!(!i || !s || !s.isValid || !e || !a)) {
      m(!0), f(null), h(0);
      try {
        const T = a.auth;
        let y = "";
        if (typeof T?.getAccessToken == "function")
          try {
            y = await T.getAccessToken();
          } catch (x) {
            console.warn("[OpenHVAC] Failed to refresh access token via auth.getAccessToken():", x);
          }
        y || (y = T?.data?.access_token || T?.accessToken || T?._accessToken || "");
        const V = new FormData();
        V.append("file", i, i.name);
        const F = await new Promise((x, M) => {
          const R = new XMLHttpRequest();
          R.open("POST", "/api/linkerlabs/ota_upload", !0), y && R.setRequestHeader("Authorization", `Bearer ${y}`), R.upload.onprogress = (D) => {
            if (D.lengthComputable) {
              const I = Math.min(100, Math.round(D.loaded / D.total * 100));
              h(I);
            }
          }, R.onload = () => {
            if (R.status >= 200 && R.status < 300)
              try {
                const D = JSON.parse(R.responseText);
                D.success && D.staging_id ? x(D.staging_id) : M(new Error(D.message || D.error || "Upload failed"));
              } catch {
                M(new Error("Invalid response from server"));
              }
            else
              try {
                const D = JSON.parse(R.responseText);
                M(new Error(D.message || D.error || `HTTP ${R.status}`));
              } catch {
                M(new Error(ll(R.status)));
              }
          }, R.onerror = () => {
            M(new Error("Network connection error during upload"));
          }, R.send(V);
        }), P = await q(a, {
          type: "linkerlabs/fleet/flash_manual",
          entry_id: e.entry_id,
          staging_id: F
        });
        if (!P || P.success === !1)
          throw new Error("Failed to initiate OTA flashing task on node");
        await n(!0), t && t();
      } catch (T) {
        const y = T instanceof Error ? T.message : String(T);
        f(y);
      } finally {
        m(!1);
      }
    }
  }, [i, s, e, a, n, t]);
  return {
    file: i,
    inspection: s,
    isInspecting: c,
    isUploading: u,
    uploadProgress: p,
    error: g,
    successMessage: b,
    handleSelectFile: w,
    handleClear: _,
    handleUploadAndFlash: A
  };
}
const Ze = ({ label: e, value: t, mono: a }) => /* @__PURE__ */ r("div", { className: "min-w-0", children: [
  /* @__PURE__ */ r("dt", { className: "text-xs text-ha-muted", children: e }),
  /* @__PURE__ */ r("dd", { className: k("text-sm truncate", a && "font-mono"), title: t, children: t })
] }), dl = ({ node: e, onDone: t }) => {
  const a = K(null), [n, i] = L(!1), {
    file: o,
    inspection: s,
    isInspecting: l,
    isUploading: c,
    uploadProgress: d,
    error: u,
    handleSelectFile: m,
    handleClear: p,
    handleUploadAndFlash: h
  } = cl(e, () => {
    p(), t();
  }), g = e.is_online === !1, f = !!(o && s?.isValid), b = () => {
    p(), t();
  };
  return /* @__PURE__ */ r("div", { className: "space-y-3 rounded-lg border border-ha-border bg-ha-card-subtle/40 p-3", children: [
    /* @__PURE__ */ r(
      "input",
      {
        ref: a,
        type: "file",
        accept: ".ota.bin",
        className: "hidden",
        onChange: (w) => {
          const _ = w.target.files?.[0];
          _ && m(_);
        }
      }
    ),
    g && /* @__PURE__ */ r("p", { className: "flex items-center gap-2 text-sm text-fault", children: [
      /* @__PURE__ */ r(Nt, { className: "h-4 w-4 shrink-0" }),
      " The adapter is offline. Power it on to install."
    ] }),
    !o && /* @__PURE__ */ r(
      "div",
      {
        role: "button",
        tabIndex: 0,
        onClick: () => a.current?.click(),
        onKeyDown: (w) => (w.key === "Enter" || w.key === " ") && a.current?.click(),
        onDragOver: (w) => {
          w.preventDefault(), i(!0);
        },
        onDragLeave: () => i(!1),
        onDrop: (w) => {
          w.preventDefault(), i(!1);
          const _ = w.dataTransfer?.files?.[0];
          _ && m(_);
        },
        className: k(
          "flex flex-col items-center gap-1.5 rounded-lg border-2 border-dashed px-4 py-6 text-center cursor-pointer transition-colors",
          n ? "border-ha-primary bg-ha-primary/10" : "border-ha-border hover:border-ha-primary/60"
        ),
        children: [
          /* @__PURE__ */ r(qo, { className: "h-7 w-7 text-ha-primary" }),
          /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: [
            "Drop a firmware file here or ",
            /* @__PURE__ */ r("span", { className: "text-ha-primary underline underline-offset-2", children: "browse" })
          ] }),
          /* @__PURE__ */ r("p", { className: "text-xs text-ha-muted", children: [
            /* @__PURE__ */ r("span", { className: "font-mono", children: ".ota.bin" }),
            " files for OpenHVAC adapters only · up to 1.98 MB"
          ] })
        ]
      }
    ),
    l && /* @__PURE__ */ r("p", { className: "flex items-center gap-2 text-sm text-ha-muted", children: [
      /* @__PURE__ */ r(Q, { className: "h-4 w-4 animate-spin text-info" }),
      " Checking the file…"
    ] }),
    o && !l && s && !s.isValid && /* @__PURE__ */ r("div", { className: "space-y-2", children: [
      /* @__PURE__ */ r("p", { className: "flex gap-2 text-sm text-fault", children: [
        /* @__PURE__ */ r(Nt, { className: "h-4 w-4 shrink-0 mt-0.5" }),
        /* @__PURE__ */ r("span", { children: [
          /* @__PURE__ */ r("span", { className: "font-medium", children: "This file can't be installed." }),
          " ",
          s.rejectionReason
        ] })
      ] }),
      /* @__PURE__ */ r(C, { variant: "outline", size: "sm", onClick: p, children: "Choose a different file" })
    ] }),
    o && !l && s?.isValid && /* @__PURE__ */ r("div", { className: "space-y-3", children: [
      /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2", children: [
        /* @__PURE__ */ r("p", { className: "flex items-center gap-2 min-w-0 text-sm font-medium", children: [
          /* @__PURE__ */ r(He, { className: "h-4 w-4 shrink-0 text-ok" }),
          /* @__PURE__ */ r("span", { className: "truncate", children: o.name }),
          /* @__PURE__ */ r("span", { className: "text-xs font-normal text-ha-muted shrink-0", children: ai(s.fileSize) })
        ] }),
        !c && /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            onClick: p,
            title: "Remove file",
            "aria-label": "Remove file",
            className: "shrink-0 p-1 rounded text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle",
            children: /* @__PURE__ */ r(ut, { className: "h-4 w-4" })
          }
        )
      ] }),
      /* @__PURE__ */ r("dl", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: [
        /* @__PURE__ */ r(Ze, { label: "Version", value: s.version, mono: !0 }),
        /* @__PURE__ */ r(Ze, { label: "AC brand", value: s.brand }),
        /* @__PURE__ */ r(Ze, { label: "Built", value: s.buildTimestamp }),
        /* @__PURE__ */ r(Ze, { label: "Signature", value: s.projectName, mono: !0 })
      ] }),
      /* @__PURE__ */ r("p", { className: "flex items-center gap-1.5 text-xs text-ha-muted", children: [
        /* @__PURE__ */ r(Uo, { className: "h-3.5 w-3.5 text-ok shrink-0" }),
        "Verified as an OpenHVAC image. The adapter keeps the current version to fall back on."
      ] })
    ] }),
    c && /* @__PURE__ */ r("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ r("div", { className: "flex justify-between text-sm", children: [
        /* @__PURE__ */ r("span", { className: "text-ha-muted", children: "Sending the file to Home Assistant…" }),
        /* @__PURE__ */ r("span", { className: "font-medium", children: [
          d,
          "%"
        ] })
      ] }),
      /* @__PURE__ */ r(Fe, { value: d, className: "h-1.5 border-0" })
    ] }),
    u && o && s?.isValid && /* @__PURE__ */ r("p", { className: "flex gap-2 text-sm text-fault", children: [
      /* @__PURE__ */ r(Nt, { className: "h-4 w-4 shrink-0 mt-0.5" }),
      /* @__PURE__ */ r("span", { children: u })
    ] }),
    /* @__PURE__ */ r("div", { className: "flex items-center justify-end gap-2", children: [
      /* @__PURE__ */ r(C, { variant: "ghost", size: "sm", onClick: b, disabled: c, children: "Cancel" }),
      /* @__PURE__ */ r(
        C,
        {
          size: "sm",
          onClick: h,
          disabled: !f || l || c || g,
          isLoading: c,
          loadingText: "Sending…",
          leftIcon: /* @__PURE__ */ r(Lr, { className: "h-4 w-4" }),
          children: "Install"
        }
      )
    ] })
  ] });
}, $a = ({ title: e, hint: t, action: a }) => /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-3 py-2", children: [
  /* @__PURE__ */ r("div", { className: "min-w-0", children: [
    /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: e }),
    /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: t })
  ] }),
  /* @__PURE__ */ r("div", { className: "shrink-0", children: a })
] }), ul = ({ node: e, disabled: t }) => {
  const a = N((l) => l.setActiveModal), [n, i] = L(!1), [o, s] = L(!1);
  return /* @__PURE__ */ r("div", { className: "pt-1", children: [
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        "aria-expanded": n,
        onClick: () => i((l) => !l),
        className: "allow-offline flex items-center gap-1 text-sm font-medium text-ha-muted hover:text-ha-text",
        children: [
          /* @__PURE__ */ r(Be, { className: k("h-4 w-4 transition-transform", !n && "-rotate-90") }),
          "Advanced"
        ]
      }
    ),
    n && /* @__PURE__ */ r("div", { className: "mt-1 pl-5 divide-y divide-ha-divider", children: [
      o ? /* @__PURE__ */ r("div", { className: "py-2", children: /* @__PURE__ */ r(
        dl,
        {
          node: e,
          onDone: () => {
            s(!1), i(!1);
          }
        }
      ) }) : /* @__PURE__ */ r(
        $a,
        {
          title: "Install from a file",
          hint: "Use a firmware file from your computer instead of a published release.",
          action: /* @__PURE__ */ r(C, { variant: "outline", size: "sm", disabled: t, onClick: () => s(!0), className: "gap-2", children: [
            /* @__PURE__ */ r(Lr, { className: "h-4 w-4" }),
            "Choose file"
          ] })
        }
      ),
      /* @__PURE__ */ r(
        $a,
        {
          title: "Go back to the previous firmware",
          hint: e.trial_active ? vr : ws(e.previous_firmware),
          action: /* @__PURE__ */ r(
            C,
            {
              variant: "outline",
              size: "sm",
              disabled: t || !e.previous_firmware?.can_revert,
              onClick: () => a("rollback", e),
              className: "gap-2 text-fault",
              children: [
                /* @__PURE__ */ r(Yo, { className: "h-4 w-4" }),
                "Go back"
              ]
            }
          )
        }
      )
    ] })
  ] });
}, hl = [
  { value: null, label: "All" },
  { value: "presence", label: "Connection" },
  { value: "telemetry", label: "Readings" },
  { value: "firmware", label: "Firmware events" },
  { value: "ota", label: "Install" },
  { value: "failure", label: "Failures" }
];
function Wr(e) {
  const t = new Date(e);
  return Number.isNaN(t.getTime()) ? "—" : t.toLocaleTimeString([], { hour12: !1 });
}
function Et(e) {
  const t = Object.entries(e.fields).filter(([, n]) => n !== "").map(([n, i]) => `${n}=${i}`), a = e.count > 1 ? ` ×${e.count}` : "";
  return [e.event, ...t].join(" ") + a;
}
function ml(e) {
  return `${Wr(e.at)}  ${e.source}  ${Et(e)}`;
}
const pl = 150, fl = ({ node: e }) => {
  const t = N((m) => m.fetchActivity), [a, n] = L(!1), [i, o] = L(null), [s, l] = L(null), [c, d] = L(!1), u = G(async () => {
    d(!0), l(await t(e.entry_id, { source: i, limit: pl })), d(!1);
  }, [t, e.entry_id, i]);
  return U(() => {
    a && u();
  }, [a, u]), /* @__PURE__ */ r("div", { className: "space-y-2", children: [
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: () => n((m) => !m),
        "aria-expanded": a,
        className: "allow-offline flex items-center gap-1 text-sm font-medium text-ha-primary",
        children: [
          /* @__PURE__ */ r(Be, { className: k("h-4 w-4 transition-transform", a && "rotate-180") }),
          a ? "Hide activity log" : "Show activity log"
        ]
      }
    ),
    a && /* @__PURE__ */ r("div", { className: "space-y-2", children: [
      /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
        /* @__PURE__ */ r("div", { className: "flex flex-wrap gap-1", children: hl.map((m) => /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            onClick: () => o(m.value),
            className: k(
              "allow-offline px-2 py-0.5 rounded text-xs font-medium transition-colors",
              i === m.value ? "bg-ha-primary text-primary-foreground" : "bg-ha-card-subtle text-ha-muted hover:text-ha-text hover:bg-ha-border"
            ),
            children: m.label
          },
          m.label
        )) }),
        /* @__PURE__ */ r(C, { variant: "outline", size: "sm", className: "allow-offline", isLoading: c, onClick: u, children: "Refresh" })
      ] }),
      /* @__PURE__ */ r("div", { className: "max-h-72 overflow-auto rounded border border-ha-divider bg-ha-card-subtle p-2 font-mono text-xs leading-relaxed select-text", children: s === null || s.length === 0 ? /* @__PURE__ */ r("p", { className: "text-ha-muted", children: s === null ? "Loading…" : "Nothing recorded yet." }) : [...s].reverse().map((m) => /* @__PURE__ */ r("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ r("span", { className: "shrink-0 text-ha-muted", children: Wr(m.at) }),
        /* @__PURE__ */ r("span", { className: "shrink-0 text-ha-muted w-16 truncate", children: m.source }),
        /* @__PURE__ */ r("span", { className: "min-w-0 break-words", children: Et(m) })
      ] }, `${m.first_at}-${m.source}-${m.event}-${Et(m)}`)) })
    ] })
  ] });
}, gl = "—", we = (e) => e == null || e === "" ? gl : String(e);
function O(e, t) {
  return `- ${e}: ${we(t)}`;
}
function me(e, t) {
  return `## ${e}
${t.join(`
`)}`;
}
function bl(e) {
  const t = le[e.health]?.label, a = [O("State", t ? `${t} (${e.health})` : e.health)];
  if (e.health_reasons?.length)
    for (const n of e.health_reasons) {
      const i = Kt[n.code]?.title, o = Object.keys(n.params ?? {}).length ? ` ${JSON.stringify(n.params)}` : "";
      a.push(`- Reason: ${n.code} [${n.severity}]${i ? ` – ${i}` : ""}${o}`);
    }
  else
    a.push("- Reasons: none");
  return a.push(O("Presence", e.presence_state)), a.push(O("AC answering after last install", e.ac_response)), a;
}
function vl(e) {
  const t = e.advanced_telemetry ?? {}, a = pt(e), n = a.kind ? ta[a.kind] : null, i = [
    O("Installed", e.installed_version),
    O("Updates follow", e.track ? Ie[e.track] : null),
    O("Build", n),
    O("Running as", nt(e)),
    O("Commit", a.commit ? `${a.commit}${a.dirty ? " (uncommitted changes)" : ""}` : null),
    O("Running partition", e.active_slot),
    O("Trial run", e.trial_active ? e.trial_extended ? "extended (waiting for Wi-Fi)" : "in progress" : "no"),
    O("Verified by", wr(t.seal_reason)),
    O("Wi-Fi check", xr(t.wifi_gate)?.label),
    O("Automatic rollbacks", t.rollback_cnt)
  ];
  return e.update?.available ? i.push(O("Update available", `${we(e.update.from_version)} → ${we(e.update.to_version)}`)) : i.push("- Update available: no"), i;
}
function wl(e) {
  const t = [
    O("Install state", e.ota_in_progress ? `${e.ota_state} (${Math.round(e.ota_progress)}%)` : e.ota_state),
    O("Flash result", e.flash_status),
    O("Failure reason", e.fail_reason),
    O("Last status message", e.status_message)
  ], a = e.trial_remaining_s;
  typeof a == "number" && a > 0 && t.push(O("Trial length (s)", a)), e.action_in_progress && t.push(O("Maintenance action", `${e.action_state} (${Math.round(e.action_progress ?? 0)}%)`));
  for (const i of Object.values(e.failures ?? {})) {
    if (!i) continue;
    const o = [i.stage, i.progress != null ? `${Math.round(i.progress)}%` : null].filter(Boolean).join(" at ");
    t.push(O(`Last ${i.process} failure`, `${i.code}${o ? ` (${o})` : ""} at ${i.at}`)), i.reason && t.push(O(`Last ${i.process} failure reason`, i.reason)), i.detail && t.push(O(`Last ${i.process} failure detail`, i.detail));
  }
  const n = e.rollback_alert;
  return n?.active && t.push(
    O("Rollback alert", `${we(n.attempted_version)} reverted from ${we(n.reverted_slot)}; reason: ${we(n.reason)}${n.dismissed_at ? " (dismissed)" : ""}`)
  ), t;
}
function xl(e) {
  const t = e.recipe, a = [
    O("Brand", e.brand),
    O("Indoor model", e.indoor_model),
    O("Outdoor model", e.outdoor_model)
  ];
  return t ? (a.push(O("Connection profile", lt(t))), a.push(O("Profile source", t.active?.source)), a.push(O("Overrides", t.active?.overrides?.length ? t.active.overrides.join(", ") : null)), a.push(O("Profile change state", t.state))) : a.push("- Connection profile: not supported by the backend for this node"), a;
}
function _l(e, t, a = []) {
  const n = [
    "# OpenHVAC support report",
    [
      O("Generated", (/* @__PURE__ */ new Date()).toISOString()),
      O("Home Assistant", t?.config?.version),
      O("Browser", typeof navigator < "u" ? navigator.userAgent : null)
    ].join(`
`),
    me("Device", [
      O("Model", e.model),
      O("Board", e.board_rev),
      O("MAC", e.mac),
      O("Serial", e.serial_number),
      O("IP", e.host)
    ]),
    me("Health", bl(e)),
    me("Firmware", vl(e)),
    me("Last install / action", wl(e)),
    me("AC", xl(e))
  ];
  for (const i of ra(e, t))
    n.push(
      me(
        i.title,
        i.fields.map((o) => {
          const s = o.tone === "fault" ? " [FAULT]" : o.tone === "warn" ? " [WARNING]" : "", l = o.tone && o.hint ? ` – ${o.hint}` : "";
          return `- ${o.label}: ${we(o.value)}${s}${l}`;
        })
      )
    );
  return a.length && n.push(me("Recent activity", a.map(ml))), n.push(
    "## Raw telemetry\n```json\n" + JSON.stringify(e.advanced_telemetry ?? {}, null, 2) + "\n```"
  ), n.join(`

`) + `
`;
}
const yl = ({ field: e }) => {
  const t = e.tone === "fault" ? dt : ae;
  return /* @__PURE__ */ r("div", { className: "flex items-start gap-3 py-2 text-sm", children: [
    /* @__PURE__ */ r("dt", { className: "w-40 shrink-0 text-ha-muted", children: e.label }),
    /* @__PURE__ */ r("dd", { className: "flex-1 min-w-0", children: [
      /* @__PURE__ */ r("div", { className: "flex items-start gap-1.5", children: [
        e.ok && !e.tone && /* @__PURE__ */ r("span", { className: "h-5 flex items-center shrink-0", children: /* @__PURE__ */ r(mt, { tone: "ok" }) }),
        e.tone && /* @__PURE__ */ r(t, { className: k("h-4 w-4 shrink-0 mt-0.5", e.tone === "fault" ? "text-fault" : "text-warn") }),
        /* @__PURE__ */ r(
          "span",
          {
            className: k(
              "min-w-0 break-words select-text",
              e.code && "font-mono",
              e.value === null && "text-ha-muted",
              e.tone === "fault" && "text-fault",
              e.tone === "warn" && "text-warn"
            ),
            children: e.value ?? "—"
          }
        ),
        e.code && e.value && /* @__PURE__ */ r(Er, { value: e.value, label: e.label })
      ] }),
      e.tone && e.hint && /* @__PURE__ */ r("p", { className: "text-xs text-ha-muted mt-0.5", children: e.hint })
    ] })
  ] });
}, kl = ({ node: e }) => {
  const t = N((f) => f.hass), a = N((f) => f.focusNode), n = N((f) => f.probeNode), i = N((f) => f.fetchActivity), o = N((f) => f.requestDiagnostics), s = e.is_online !== !1, [l, c] = L(!0), [d, u] = L(!1), [m, p] = L(null);
  U(() => {
    if (!(!l || !s))
      return n(e.entry_id), a(e.node_id), () => {
        a(null);
      };
  }, [l, s, e.entry_id, e.node_id, a, n]);
  const g = X(() => ra(e, t), [e, t]).map((f) => ({ ...f, fields: f.fields.filter((b) => d || !b.advanced || b.tone) })).filter((f) => f.fields.length > 0);
  return /* @__PURE__ */ r("div", { className: "space-y-4", children: [
    /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ r("label", { className: "flex items-center gap-2.5 text-sm cursor-pointer", children: [
        /* @__PURE__ */ r(bt, { checked: l && s, disabled: !s, onCheckedChange: c }),
        /* @__PURE__ */ r("span", { children: "Live updates" })
      ] }),
      /* @__PURE__ */ r(
        C,
        {
          variant: "outline",
          size: "sm",
          className: "allow-offline gap-2",
          onClick: async () => {
            try {
              s && await o(e.entry_id, { subpath: "system" });
              const f = await i(e.entry_id, { limit: 60 }), b = N.getState().fleetNodes.find((v) => v.entry_id === e.entry_id) ?? e;
              await navigator.clipboard.writeText(_l(b, t, f)), p("done");
            } catch {
              p("failed");
            }
            setTimeout(() => p(null), 2500);
          },
          children: [
            m === "done" ? /* @__PURE__ */ r(ue, { className: "h-4 w-4 text-ok" }) : /* @__PURE__ */ r(Xt, { className: "h-4 w-4" }),
            m === "done" ? "Copied" : m === "failed" ? "Couldn't copy" : "Copy for support"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ r("div", { className: "[column-width:340px] [column-gap:40px]", children: g.map((f) => /* @__PURE__ */ r("section", { className: "break-inside-avoid mb-4", children: [
      /* @__PURE__ */ r("h4", { className: "text-sm font-medium pb-1 border-b border-ha-divider", children: f.title }),
      /* @__PURE__ */ r("dl", { className: "divide-y divide-ha-divider", children: f.fields.map((b) => /* @__PURE__ */ r(yl, { field: b }, b.key)) })
    ] }, f.key)) }),
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: () => u((f) => !f),
        "aria-expanded": d,
        className: "allow-offline flex items-center gap-1 text-sm font-medium text-ha-primary",
        children: [
          /* @__PURE__ */ r(Be, { className: k("h-4 w-4 transition-transform", d && "rotate-180") }),
          d ? "Show less" : "Show all details"
        ]
      }
    ),
    /* @__PURE__ */ r(fl, { node: e })
  ] });
}, Nl = [
  ["overview", "Overview"],
  ["diagnostics", "Diagnostics"],
  ["terminal", "Terminal"],
  ["settings", "Settings"]
], Cl = {
  dialogSize: "xl",
  pane: "h-[min(58vh,520px)]",
  paneMin: "min-h-[min(58vh,520px)]"
}, Ll = {
  dialogSize: "full",
  pane: "h-[min(72vh,760px)]",
  paneMin: "min-h-[min(72vh,760px)]"
}, Al = {
  terminal: Ll
};
function Zr(e = "overview") {
  const [t, a] = L(e), n = Al[t] ?? Cl, i = G(() => a(e), [e]);
  return X(() => ({ tab: t, setTab: a, layout: n, reset: i }), [t, n, i]);
}
function Yr(e, t, a = !0) {
  const n = N((o) => o.requestedTab), i = N((o) => o.takeRequestedTab);
  U(() => {
    if (!a || !e || n?.nodeId !== e) return;
    const o = i(e);
    o && t(o);
  }, [a, e, n, i, t]);
}
const Lt = ({
  title: e,
  children: t,
  className: a
}) => /* @__PURE__ */ r("section", { className: k("space-y-2", a), children: [
  /* @__PURE__ */ r("h4", { className: "text-sm font-medium text-ha-muted", children: e }),
  t
] }), Sl = ({
  reason: e,
  port: t,
  stale: a
}) => {
  const n = Kt[e.code];
  if (!n) return null;
  const i = e.severity === "fault" ? dt : ae, o = a ? "text-ha-muted" : e.severity === "fault" ? "text-fault" : "text-warn";
  return /* @__PURE__ */ r("li", { className: "flex gap-3", children: [
    /* @__PURE__ */ r(i, { className: k("h-5 w-5 shrink-0 mt-0.5", o) }),
    /* @__PURE__ */ r("div", { className: "min-w-0", children: [
      /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: [
        a && /* @__PURE__ */ r("span", { className: "text-ha-muted font-normal", children: "Last reported: " }),
        n.title
      ] }),
      /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: n.fix({ port: t, params: e.params }) })
    ] })
  ] });
}, qr = ({
  node: e,
  tabs: t,
  fixed: a = !1
}) => {
  const n = Zr(), { tab: i, setTab: o, layout: s } = t ?? n;
  Yr(e.node_id, o, !t), U(() => {
    e.ota_in_progress && o("overview");
  }, [e.ota_in_progress, o]);
  const l = a ? "flex-1 min-h-0" : s.pane, c = N((x) => x.hass), d = N((x) => x.setActiveModal), u = N((x) => x.setNodeChannel), m = N((x) => x.updateNode), p = N((x) => !!x.submitting[e.node_id]), h = ft(e.brand), g = Br(e), [f, b] = L(!1), v = e.is_online !== !1, w = ze(e), _ = h?.protocol_port ?? null, A = e.health_reasons ?? [], T = pt(e), y = Pe(e.last_seen, c, {
    withRelative: !0,
    fallback: e.last_seen_formatted ?? null
  }), V = async (x) => {
    if (x !== e.track) {
      b(!0);
      try {
        await u(e, x);
      } finally {
        b(!1);
      }
    }
  }, F = g.find((x) => x.key === "restart"), P = /* @__PURE__ */ r("div", { className: "flex items-center gap-2 border-b border-ha-divider -mt-1 shrink-0", children: [
    /* @__PURE__ */ r("div", { role: "tablist", "aria-label": "Adapter details", className: "flex gap-1 flex-1 min-w-0 overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden", children: Nl.map(([x, M]) => /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        role: "tab",
        "aria-selected": i === x,
        onClick: () => o(x),
        className: k(
          "allow-offline px-3 sm:px-4 py-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap",
          i === x ? "border-ha-primary text-ha-primary" : "border-transparent text-ha-muted hover:text-ha-text"
        ),
        children: M
      },
      x
    )) }),
    F && /* @__PURE__ */ r(
      C,
      {
        variant: "ghost",
        size: "sm",
        disabled: F.disabled,
        onClick: F.onSelect,
        className: "shrink-0 gap-1.5 mb-1",
        title: "Restart adapter",
        children: [
          /* @__PURE__ */ r(Oe, { className: "h-4 w-4" }),
          /* @__PURE__ */ r("span", { className: "hidden sm:inline", children: "Restart" })
        ]
      }
    )
  ] });
  return /* @__PURE__ */ r(
    "div",
    {
      className: a ? "flex flex-col gap-5 flex-1 min-h-0" : "space-y-5",
      "data-device-offline": !v,
      children: [
        P,
        i === "terminal" ? /* @__PURE__ */ r("div", { className: k(l, "min-w-0"), children: v ? /* @__PURE__ */ r(Bs, { node: e, fill: !0 }) : /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted py-8 text-center", children: "The console is available when the adapter is online." }) }) : i === "settings" ? /* @__PURE__ */ r("div", { className: k(l, "overflow-y-auto pr-1"), children: /* @__PURE__ */ r(Ur, { node: e }) }) : i === "diagnostics" ? /* @__PURE__ */ r("div", { className: k(l, "overflow-y-auto pr-1 space-y-4"), children: /* @__PURE__ */ r(kl, { node: e }) }) : /* @__PURE__ */ r("div", { className: k(a ? "flex-1 min-h-0 overflow-y-auto pr-1" : s.paneMin, "space-y-5"), children: [
          /* @__PURE__ */ r(el, { node: e }),
          /* @__PURE__ */ r(al, { node: e }),
          (!v || A.length > 0) && /* @__PURE__ */ r(Lt, { title: "Status", children: [
            !v && /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ r(Hr, { className: "h-5 w-5 shrink-0 mt-0.5 text-ha-muted" }),
              /* @__PURE__ */ r("div", { children: [
                /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "Can't reach the adapter" }),
                /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: [
                  "Check that the indoor unit has power and the adapter is on your Wi-Fi.",
                  y ? ` Last seen ${y}.` : ""
                ] })
              ] })
            ] }),
            A.length > 0 && /* @__PURE__ */ r("ul", { className: "space-y-3", children: A.map((x) => /* @__PURE__ */ r(Sl, { reason: x, port: _, stale: !v }, x.code)) })
          ] }),
          v && /* @__PURE__ */ r(Lt, { title: "At a glance", children: /* @__PURE__ */ r(Ss, { node: e }) }),
          /* @__PURE__ */ r(Lt, { title: "AC & firmware", children: [
            /* @__PURE__ */ r("div", { className: "divide-y divide-ha-divider", children: [
              /* @__PURE__ */ r(
                We,
                {
                  label: "Connected to",
                  action: /* @__PURE__ */ r(
                    C,
                    {
                      variant: "outline",
                      size: "sm",
                      disabled: !v || w,
                      onClick: () => d("change_ac", e),
                      children: "Change"
                    }
                  ),
                  children: /* @__PURE__ */ r(ge, { value: _r(h, e.brand) })
                }
              ),
              e.brand && e.recipe && /* @__PURE__ */ r(
                We,
                {
                  label: "Connection",
                  action: e.recipe.supported ? /* @__PURE__ */ r(
                    C,
                    {
                      variant: "outline",
                      size: "sm",
                      disabled: !v || w,
                      onClick: () => d("recipe", e),
                      children: "Change"
                    }
                  ) : void 0,
                  children: e.recipe.supported ? /* @__PURE__ */ r(E, { children: [
                    /* @__PURE__ */ r(ge, { value: lt(e.recipe) }),
                    e.recipe.active && e.recipe.active.source === "nvs" && Le(e.recipe.active.uart) && /* @__PURE__ */ r("span", { className: "block text-xs text-ha-muted", children: Le(e.recipe.active.uart) }),
                    e.recipe.active?.source === "compiled" && e.recipe.suggested.length > 0 && /* @__PURE__ */ r("span", { className: "block text-xs text-info", children: "A profile matches your indoor unit model" })
                  ] }) : /* @__PURE__ */ r("span", { className: "text-ha-muted", children: "Needs a firmware update to change" })
                }
              ),
              /* @__PURE__ */ r(
                We,
                {
                  label: "Firmware",
                  action: e.update?.available && e.update.to_version && !w ? /* @__PURE__ */ r(C, { size: "sm", disabled: !v, isLoading: p, onClick: () => m(e), children: [
                    "Update to ",
                    e.update.to_version
                  ] }) : void 0,
                  children: /* @__PURE__ */ r(ge, { value: e.installed_version })
                }
              ),
              /* @__PURE__ */ r(We, { label: "Build", children: T.kind || T.commit ? /* @__PURE__ */ r("span", { className: "flex flex-wrap items-center gap-x-2 gap-y-1", children: [
                T.kind && /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1.5", children: [
                  /* @__PURE__ */ r(mt, { tone: T.kind === "official" ? "ok" : T.kind === "local" ? "warn" : "info" }),
                  ta[T.kind]
                ] }),
                T.commit && /* @__PURE__ */ r("code", { className: "font-mono text-sm", children: T.commit }),
                T.dirty && /* @__PURE__ */ r("span", { className: "text-xs text-warn", title: "Built from files that had uncommitted changes", children: "uncommitted changes" })
              ] }) : /* @__PURE__ */ r(ge, { value: null }) }),
              /* @__PURE__ */ r("div", { className: "py-2 space-y-2", children: [
                /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-3 text-sm", children: [
                  /* @__PURE__ */ r("span", { className: "text-ha-muted w-28 shrink-0", children: "Updates" }),
                  /* @__PURE__ */ r(
                    "div",
                    {
                      role: "radiogroup",
                      "aria-label": "Release track",
                      className: "inline-flex rounded-lg border border-ha-border p-0.5 bg-ha-bg",
                      children: ["stable", "prerelease"].map((x) => /* @__PURE__ */ r(
                        "button",
                        {
                          type: "button",
                          role: "radio",
                          "aria-checked": e.track === x,
                          disabled: f || w,
                          onClick: () => V(x),
                          className: k(
                            "allow-offline px-3 py-1 text-sm rounded-md transition-colors",
                            e.track === x ? "bg-ha-primary text-primary-foreground" : "text-ha-muted hover:text-ha-text"
                          ),
                          children: Ie[x]
                        },
                        x
                      ))
                    }
                  )
                ] }),
                e.track_state === "early_access_only" && /* @__PURE__ */ r("p", { className: "flex gap-2 text-sm text-ha-muted", children: [
                  /* @__PURE__ */ r(re, { className: "h-4 w-4 shrink-0 mt-0.5 text-info" }),
                  /* @__PURE__ */ r("span", { children: [
                    "There's no stable release for ",
                    h?.brand_name ?? "this AC",
                    " yet. Choose Early access to get the latest firmware."
                  ] })
                ] }),
                e.track_state === "no_releases" && /* @__PURE__ */ r("p", { className: "flex gap-2 text-sm text-ha-muted", children: [
                  /* @__PURE__ */ r(re, { className: "h-4 w-4 shrink-0 mt-0.5 text-info" }),
                  /* @__PURE__ */ r("span", { children: "No firmware has been published for this AC brand yet." })
                ] }),
                e.track === "prerelease" && e.track_state === "available" && /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: "Early access gets new firmware first. It's tested, but may have rough edges." })
              ] })
            ] }),
            /* @__PURE__ */ r(ul, { node: e, disabled: !v || w }),
            /* @__PURE__ */ r("div", { className: "flex flex-wrap gap-2 pt-1", children: g.filter((x) => x.key === "version_history" || x.key === "changelog").map((x) => /* @__PURE__ */ r(C, { variant: "ghost", size: "sm", disabled: x.disabled, onClick: x.onSelect, className: "allow-offline text-ha-primary", children: x.label }, x.key)) })
          ] })
        ] })
      ]
    }
  );
};
function Tl(e) {
  const { health: t, presence_state: a } = e;
  if (t === "offline" || a === "offline" || e.is_online === !1)
    return { tone: "muted", pulse: "none", label: "Offline" };
  if (t === "updating" || t === "verifying" || t === "maintenance")
    return { tone: "info", pulse: "fast", label: le[t].label };
  if (a === "unresponsive" || a === "reconnecting")
    return {
      tone: "warn",
      pulse: "fast",
      label: a === "reconnecting" ? "Reconnecting" : "Not responding"
    };
  const { tone: n, label: i } = le[t] ?? le.offline;
  return { tone: t === "update_available" ? "ok" : n, pulse: "slow", label: i };
}
const Hl = ({ node: e, className: t }) => {
  const { tone: a, pulse: n, label: i } = Tl(e);
  return /* @__PURE__ */ r(mt, { tone: a, pulse: n, label: i, className: k("h-2.5 w-2.5", t) });
}, Ml = ({ nodeId: e }) => {
  const t = N((n) => {
    const i = n.fleetNodes.find((o) => o.node_id === e)?.advanced_telemetry;
    return Ft(i?.wifi_rssi ?? i?.initial_rssi);
  }), a = N(
    (n) => Ft(n.fleetNodes.find((i) => i.node_id === e)?.advanced_telemetry?.uptime_s)
  );
  return /* @__PURE__ */ r("div", { className: "flex items-center gap-4 text-sm text-ha-muted", children: [
    /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1.5", title: "Time since the adapter last restarted", children: [
      /* @__PURE__ */ r(Cr, { className: "h-4 w-4", "aria-hidden": !0 }),
      /* @__PURE__ */ r("span", { className: "text-ha-text", children: ni(a) ?? "—" })
    ] }),
    /* @__PURE__ */ r(Ir, { rssi: t, showDbm: !0 })
  ] });
}, Gr = ({ className: e, title: t, ...a }) => /* @__PURE__ */ r(
  "svg",
  {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 3.5 28 17",
    fill: "none",
    role: t ? "img" : void 0,
    "aria-hidden": t ? void 0 : !0,
    className: k("h-5 w-auto", e),
    ...a,
    children: [
      t && /* @__PURE__ */ r("title", { children: t }),
      /* @__PURE__ */ r(
        "path",
        {
          fill: "currentColor",
          fillRule: "evenodd",
          d: "M3 4.5C1.89543 4.5 1 5.39543 1 6.5V13C1 14.1046 1.89543 15 3 15H25C26.1046 15 27 14.1046 27 13V6.5C27 5.39543 26.1046 4.5 25 4.5H3ZM5.5 11.75C5.08579 11.75 4.75 12.0858 4.75 12.5C4.75 12.9142 5.08579 13.25 5.5 13.25H22.5C22.9142 13.25 23.25 12.9142 23.25 12.5C23.25 12.0858 22.9142 11.75 22.5 11.75H5.5ZM23.25 8C23.25 8.55228 22.8023 9 22.25 9C21.6977 9 21.25 8.55228 21.25 8C21.25 7.44772 21.6977 7 22.25 7C22.8023 7 23.25 7.44772 23.25 8Z"
        }
      ),
      /* @__PURE__ */ r(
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
), Vl = ({ node: e, className: t }) => {
  const a = e.is_online === !1 || e.health === "offline";
  return /* @__PURE__ */ r(
    "span",
    {
      className: k(
        "relative inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl",
        // Quiet tile so only the mark stands out.
        "bg-ha-card-subtle/40 border border-ha-divider/60",
        a ? "text-ha-muted" : "text-ha-text",
        t
      ),
      children: [
        /* @__PURE__ */ r(Gr, { className: "h-4" }),
        /* @__PURE__ */ r(
          Hl,
          {
            node: e,
            className: "absolute -bottom-1 -right-1 ring-2 ring-ha-card box-content"
          }
        )
      ]
    }
  );
}, $l = ["preflight", "downloading", "verifying", "flashing"], Rl = ({ nodeId: e, detailMode: t }) => {
  const a = Te(e), n = N((u) => u.expandedNodes.has(e)), i = N((u) => u.toggleExpanded), o = N((u) => u.openDetail), s = N((u) => u.showDetailTab);
  if (!a) return null;
  const l = t === "inline" && n, c = () => t === "inline" ? i(e) : o(e), d = () => t === "inline" ? s(e, "terminal") : o(e, "terminal");
  return /* @__PURE__ */ r(
    "article",
    {
      className: k(
        "flex flex-col rounded-[var(--radius)] border border-ha-border bg-ha-card text-ha-text",
        "shadow-[var(--ha-shadow)]"
      ),
      "data-device-offline": a.is_online === !1,
      children: [
        /* @__PURE__ */ r(Dl, { node: a, onDetails: c, expanded: l }),
        l && /* @__PURE__ */ r("div", { className: "border-t border-ha-divider px-4 py-4", children: /* @__PURE__ */ r(qr, { node: a }) }),
        /* @__PURE__ */ r(
          Fl,
          {
            node: a,
            onDetails: c,
            onTerminal: d,
            expanded: l,
            detailMode: t
          }
        )
      ]
    }
  );
}, Dl = ({
  node: e,
  onDetails: t,
  expanded: a
}) => {
  const n = ft(e.brand), i = _r(n, e.brand), o = e.is_online !== !1 && e.health !== "offline";
  return /* @__PURE__ */ r(
    "button",
    {
      type: "button",
      onClick: t,
      "aria-expanded": a,
      className: "allow-offline text-left px-4 pt-4 pb-3 space-y-2 rounded-t-[var(--radius)] hover:bg-ha-card-subtle/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ha-primary",
      children: [
        /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ r("div", { className: "flex items-center gap-3 min-w-0", children: [
            /* @__PURE__ */ r(Vl, { node: e }),
            /* @__PURE__ */ r("div", { className: "min-w-0", children: [
              /* @__PURE__ */ r("h3", { className: "text-base font-medium truncate", children: e.name }),
              e.area && /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted truncate", children: e.area })
            ] })
          ] }),
          /* @__PURE__ */ r(kr, { health: e.health, label: yr(e), dot: !1, className: "shrink-0" })
        ] }),
        /* @__PURE__ */ r("dl", { className: "text-sm space-y-1", children: [
          /* @__PURE__ */ r("div", { className: "flex gap-2 min-w-0", children: [
            /* @__PURE__ */ r("dt", { className: "text-ha-muted w-20 shrink-0", children: "AC" }),
            /* @__PURE__ */ r("dd", { className: "truncate", children: /* @__PURE__ */ r(ge, { value: i }) })
          ] }),
          /* @__PURE__ */ r("div", { className: "flex gap-2 min-w-0", children: [
            /* @__PURE__ */ r("dt", { className: "text-ha-muted w-20 shrink-0", children: "Firmware" }),
            /* @__PURE__ */ r("dd", { className: "truncate", children: [
              /* @__PURE__ */ r(ge, { value: e.installed_version }),
              e.installed_version && nt(e) && /* @__PURE__ */ r("span", { className: "text-ha-muted", children: [
                " · ",
                nt(e)
              ] })
            ] })
          ] })
        ] }),
        (e.health === "not_configured" || e.setup.needs_onboarding) && /* @__PURE__ */ r("p", { className: "text-sm text-warn truncate", children: "Choose which AC this adapter is connected to" }),
        o && /* @__PURE__ */ r(Ml, { nodeId: e.node_id }),
        "    "
      ]
    }
  );
}, Fl = ({ node: e, onDetails: t, onTerminal: a, expanded: n, detailMode: i }) => {
  const o = N((b) => b.hass), s = N((b) => !!b.submitting[e.node_id]), l = N((b) => b.errors[e.node_id]), c = N((b) => b.updateNode), d = N((b) => b.cancelFlash), u = N((b) => b.dismissRollbackAlert), m = N((b) => b.setActiveModal), p = Br(e), g = /* @__PURE__ */ r(
    C,
    {
      variant: "ghost",
      size: "sm",
      onClick: t,
      className: "allow-offline text-ha-primary gap-1",
      "aria-expanded": i === "inline" ? n : void 0,
      children: [
        n ? "Hide details" : "Details",
        /* @__PURE__ */ r(i === "inline" ? Be : Ro, { className: k("h-4 w-4 transition-transform", n && "rotate-180") })
      ]
    }
  );
  let f;
  if (e.ota_in_progress)
    f = /* @__PURE__ */ r("div", { className: "flex items-center gap-3 w-full min-w-0", children: [
      /* @__PURE__ */ r(ht, { state: e.ota_state, progress: e.ota_progress, probationS: e.trial_remaining_s, extended: e.trial_extended, compact: !0 }),
      e.ota_state && $l.includes(e.ota_state) && /* @__PURE__ */ r(C, { variant: "ghost", size: "sm", onClick: () => d(e.entry_id), children: "Cancel" })
    ] });
  else if (e.action_in_progress)
    f = /* @__PURE__ */ r("span", { className: "flex items-center gap-2 text-sm text-ha-muted", children: [
      /* @__PURE__ */ r(Q, { className: "h-4 w-4 animate-spin text-info" }),
      " Restarting…"
    ] });
  else if (e.health === "offline") {
    const b = Pe(e.last_seen, o, {
      withRelative: !0,
      fallback: e.last_seen_formatted ?? null
    });
    f = /* @__PURE__ */ r("span", { className: "flex items-center gap-2 text-sm text-ha-muted min-w-0", children: [
      /* @__PURE__ */ r(Hr, { className: "h-4 w-4 shrink-0" }),
      /* @__PURE__ */ r("span", { className: "truncate", children: b ? `Last seen ${b}` : "Offline" })
    ] });
  } else e.setup.needs_onboarding ? f = /* @__PURE__ */ r(C, { onClick: () => m("setup", e), children: "Set up" }) : e.health === "not_configured" ? f = /* @__PURE__ */ r(C, { onClick: () => m("change_ac", e), children: "Set up" }) : e.health === "rolled_back" ? f = /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ r(C, { variant: "outline", onClick: () => u(e.node_id), children: "Got it" }),
    g
  ] }) : e.update?.available && e.update.to_version ? f = /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ r(C, { onClick: () => c(e), isLoading: s, loadingText: "Starting…", children: [
      "Update to ",
      e.update.to_version
    ] }),
    g
  ] }) : e.health === "no_ac_response" || e.health === "fault" || e.health === "safe_recovery" ? f = /* @__PURE__ */ r(C, { variant: "outline", onClick: t, className: "allow-offline", children: "Troubleshoot" }) : f = g;
  return /* @__PURE__ */ r("footer", { className: "mt-auto border-t border-ha-divider px-4 py-2.5 space-y-1", children: [
    /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2 min-h-[40px]", children: [
      /* @__PURE__ */ r("div", { className: "min-w-0 flex-1 flex items-center", children: f }),
      /* @__PURE__ */ r("div", { className: "flex items-center gap-1 shrink-0", children: [
        /* @__PURE__ */ r(
          C,
          {
            variant: "ghost",
            size: "icon",
            title: "Live terminal",
            "aria-label": `Live terminal for ${e.name}`,
            disabled: e.is_online === !1,
            onClick: a,
            children: /* @__PURE__ */ r(Tr, { className: "h-5 w-5" })
          }
        ),
        /* @__PURE__ */ r(Ts, { items: p, label: `More actions for ${e.name}` })
      ] })
    ] }),
    l && /* @__PURE__ */ r("p", { className: "text-xs text-fault", children: l })
  ] });
}, Ol = () => {
  const e = N((o) => o.detailNodeId), t = N((o) => o.openDetail), a = Te(e ?? ""), n = Zr(), { reset: i } = n;
  return U(() => {
    i();
  }, [e, i]), Yr(e, n.setTab), !e || !a ? null : /* @__PURE__ */ r(
    ie,
    {
      open: !0,
      onOpenChange: (o) => !o && t(null),
      size: n.layout.dialogSize,
      resizable: { storageKey: "openhvac.detail-dialog.size" },
      icon: /* @__PURE__ */ r(Gr, { className: "h-[18px]" }),
      iconClassName: "text-ha-text",
      title: a.name,
      badge: /* @__PURE__ */ r(kr, { health: a.health, label: yr(a) }),
      subtitle: a.area ?? void 0,
      children: ({ fixed: o }) => /* @__PURE__ */ r("div", { className: o ? "py-2 flex-1 min-h-0 flex flex-col" : "py-2", children: /* @__PURE__ */ r(qr, { node: a, tabs: n, fixed: o }) })
    }
  );
};
function Kr(e, t) {
  const a = t.track ?? "stable", n = e.targets?.[a];
  if (n) return { brand: e, channel: a, release: n, needsEarlyAccess: !1 };
  const i = e.targets?.prerelease;
  return i ? { brand: e, channel: "prerelease", release: i, needsEarlyAccess: !0 } : null;
}
function Xr(e, t, a) {
  const n = K(!1), i = K(void 0);
  return U(() => {
    if (!t || !e) return;
    if (e.ota_in_progress) {
      n.current = !0;
      return;
    }
    const o = e.ota_state === "completed" || e.ota_state === "failed";
    (n.current || o && e.ota_state !== i.current) && a();
  }, [t, e?.ota_in_progress, e?.ota_state, e]), G(() => {
    n.current = !1, i.current = e?.ota_state;
  }, [e?.ota_state]);
}
const Qr = ({
  node: e,
  plan: t,
  currentBrand: a,
  installs: n = !0,
  acceptEarly: i,
  onAcceptEarly: o
}) => /* @__PURE__ */ r("div", { className: "space-y-4", children: [
  /* @__PURE__ */ r("div", { className: "flex gap-3 rounded-lg bg-ha-card-subtle/60 p-3", children: [
    /* @__PURE__ */ r(ct, { className: "h-6 w-6 shrink-0 text-ha-primary" }),
    /* @__PURE__ */ r("p", { className: "text-sm", children: [
      "Plug the adapter into the ",
      /* @__PURE__ */ r("strong", { children: t.brand.protocol_port }),
      " port on your",
      " ",
      /* @__PURE__ */ r("strong", { children: t.brand.brand_name }),
      " indoor unit",
      n ? ", then install" : "",
      "."
    ] })
  ] }),
  n && /* @__PURE__ */ r("dl", { className: "text-sm space-y-1", children: [
    /* @__PURE__ */ r("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ r("dt", { className: "text-ha-muted w-24", children: "Firmware" }),
      /* @__PURE__ */ r("dd", { children: [
        t.release.version,
        " · ",
        Ie[t.channel]
      ] })
    ] }),
    /* @__PURE__ */ r("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ r("dt", { className: "text-ha-muted w-24", children: "Takes" }),
      /* @__PURE__ */ r("dd", { children: "About 2 minutes. Keep the indoor unit powered." })
    ] })
  ] }),
  n && Ci(
    { key: e.brand, name: a?.brand_name ?? null },
    t.brand,
    e.recipe?.active?.source === "nvs"
  ).map((s) => /* @__PURE__ */ r("p", { className: "flex gap-2 text-sm text-ha-muted", children: [
    /* @__PURE__ */ r(re, { className: "h-4 w-4 shrink-0 mt-0.5 text-info" }),
    s
  ] }, s)),
  n && t.needsEarlyAccess && /* @__PURE__ */ r("label", { className: "flex gap-3 items-start rounded-lg border border-ha-border p-3 cursor-pointer", children: [
    /* @__PURE__ */ r(
      "input",
      {
        type: "checkbox",
        className: "mt-1 accent-[var(--ha-primary)]",
        checked: i,
        onChange: (s) => o(s.currentTarget.checked)
      }
    ),
    /* @__PURE__ */ r("span", { className: "text-sm", children: [
      /* @__PURE__ */ r("span", { className: "font-medium", children: "Use Early access for this adapter" }),
      /* @__PURE__ */ r("span", { className: "block text-ha-muted", children: [
        t.brand.brand_name,
        " has no stable release yet. Early access firmware is tested, but may have rough edges. You can switch back to Stable later."
      ] })
    ] })
  ] })
] }), Jr = ({ node: e, brands: t, allowCurrent: a = !1, onPick: n }) => /* @__PURE__ */ r("div", { className: "space-y-3", children: [
  /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: "Choose the brand of the indoor unit this adapter is plugged into. The adapter will install the matching firmware over your network." }),
  t.length === 0 ? /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted py-6 text-center", children: "The firmware list hasn't loaded yet. Check your internet connection and try again." }) : /* @__PURE__ */ r("ul", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2", children: t.map((i) => {
    const o = Kr(i, e), s = i.key === e.brand;
    return /* @__PURE__ */ r("li", { children: /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        disabled: !o || s && !a,
        onClick: () => o && n(o),
        className: k(
          "w-full text-left rounded-lg border px-3 py-3 transition-colors",
          "border-ha-border hover:border-ha-primary hover:bg-ha-card-subtle/50",
          "disabled:hover:border-ha-border disabled:hover:bg-transparent disabled:cursor-default",
          s && "border-ha-primary"
        ),
        children: [
          /* @__PURE__ */ r("span", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ r("span", { className: "text-sm font-medium", children: i.brand_name }),
            s && /* @__PURE__ */ r("span", { className: "text-xs text-ha-primary", children: "Current" })
          ] }),
          /* @__PURE__ */ r("span", { className: "block text-sm text-ha-muted", children: [
            "Uses the ",
            i.protocol_port,
            " port"
          ] }),
          o?.needsEarlyAccess && !s && /* @__PURE__ */ r("span", { className: "block text-xs text-info mt-1", children: "Early access only" })
        ]
      }
    ) }, i.key);
  }) })
] }), El = ({ nodeId: e, onClose: t }) => {
  const a = Te(e), n = N((M) => M.catalog), i = N((M) => M.flashNode), o = N((M) => M.setNodeChannel), s = N((M) => M.setActiveModal), l = N((M) => M.errors[e]), [c, d] = L("pick"), [u, m] = L(null), [p, h] = L(!1), [g, f] = L({
    brand: null,
    plan: null
  }), b = Xr(a, c === "installing", () => d("result"));
  if (!a) return null;
  const v = n?.brands ?? [], w = !a.brand, _ = async (M) => {
    f({
      brand: a.brand,
      plan: a.brand ? A(a.brand) : null
    }), b(), d("installing"), M.needsEarlyAccess && await o(a, "prerelease"), await i(a, M.brand.key, M.release.version) || d("result");
  }, A = (M) => {
    const R = v.find((D) => D.key === M);
    return R ? Kr(R, a) : null;
  }, T = v.find((M) => M.key === a.brand), y = a.previous_firmware, V = a.ota_state === "failed" || !!l && c === "result", F = a.ac_response === "ok";
  let P, x;
  if (c === "pick")
    P = /* @__PURE__ */ r(
      Jr,
      {
        node: a,
        brands: v,
        onPick: (M) => {
          m(M), h(!1), d("confirm");
        }
      }
    ), x = /* @__PURE__ */ r(C, { variant: "ghost", onClick: t, children: "Cancel" });
  else if (c === "confirm" && u) {
    const M = u.needsEarlyAccess && !p;
    P = /* @__PURE__ */ r(
      Qr,
      {
        node: a,
        plan: u,
        currentBrand: T,
        acceptEarly: p,
        onAcceptEarly: h
      }
    ), x = /* @__PURE__ */ r(E, { children: [
      /* @__PURE__ */ r(C, { variant: "ghost", onClick: () => d("pick"), children: "Back" }),
      /* @__PURE__ */ r(C, { disabled: M, onClick: () => _(u), children: [
        "Install ",
        u.brand.brand_name,
        " firmware"
      ] })
    ] });
  } else if (c === "installing")
    P = /* @__PURE__ */ r("div", { className: "space-y-4", children: [
      /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: [
        "Installing ",
        u?.brand.brand_name,
        " firmware. Keep the indoor unit powered. You can close this window; progress also shows on the adapter's card."
      ] }),
      /* @__PURE__ */ r(ht, { state: a.ota_state, progress: a.ota_progress, probationS: a.trial_remaining_s, extended: a.trial_extended })
    ] }), x = /* @__PURE__ */ r(C, { variant: "ghost", onClick: t, children: "Close" });
  else {
    const M = g.plan;
    V ? (P = /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ r(ae, { className: "h-6 w-6 shrink-0 text-fault" }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "The installation didn't finish" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: [
          l || (a.failures.ota ? De(a.failures.ota).hint : "The adapter kept its previous firmware."),
          " ",
          "Your adapter is still usable."
        ] })
      ] })
    ] }), x = /* @__PURE__ */ r(E, { children: [
      /* @__PURE__ */ r(C, { variant: "ghost", onClick: t, children: "Close" }),
      u && /* @__PURE__ */ r(C, { onClick: () => _(u), children: "Try again" })
    ] })) : F ? (P = /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ r(He, { className: "h-6 w-6 shrink-0 text-ok" }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "Talking to your AC" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: [
          u?.brand.brand_name,
          " firmware ",
          u?.release.version,
          " is installed and your indoor unit is answering."
        ] })
      ] })
    ] }), x = /* @__PURE__ */ r(C, { onClick: t, children: "Done" })) : (P = /* @__PURE__ */ r("div", { className: "space-y-3", children: /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ r(re, { className: "h-6 w-6 shrink-0 text-warn" }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "Installed, but your AC isn't answering yet" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: [
          "The firmware installed correctly. Check that the adapter is plugged into the",
          " ",
          u?.brand.protocol_port,
          " port and the indoor unit is powered. If your AC is a different brand, pick another one."
        ] })
      ] })
    ] }) }), x = /* @__PURE__ */ r(E, { children: [
      M && g.brand !== u?.brand.key && // The old firmware is still in the other slot: switching back needs no download.
      /* @__PURE__ */ r(
        C,
        {
          variant: "ghost",
          onClick: () => y?.can_revert && y.brand === g.brand ? s("rollback", a) : _(M),
          children: [
            "Switch back to ",
            M.brand.brand_name
          ]
        }
      ),
      /* @__PURE__ */ r(C, { variant: "outline", onClick: () => d("pick"), children: "Try another brand" }),
      /* @__PURE__ */ r(C, { onClick: t, children: "Done" })
    ] }));
  }
  return /* @__PURE__ */ r(
    ie,
    {
      open: !0,
      onOpenChange: (M) => !M && t(),
      size: "md",
      icon: c === "result" && F && !V ? /* @__PURE__ */ r(ue, { className: "h-5 w-5" }) : /* @__PURE__ */ r(ct, { className: "h-5 w-5" }),
      title: w ? `Set up ${a.name}` : `Change AC for ${a.name}`,
      subtitle: c === "pick" ? "Which AC is this adapter connected to?" : void 0,
      footer: /* @__PURE__ */ r("div", { className: "flex flex-wrap justify-end gap-2 w-full", children: x }),
      children: /* @__PURE__ */ r("div", { className: "py-2", children: P })
    }
  );
};
var Pl = { "": ["<em>", "</em>"], _: ["<strong>", "</strong>"], "*": ["<strong>", "</strong>"], "~": ["<s>", "</s>"], "\n": ["<br />"], " ": ["<br />"], "-": ["<hr />"] };
function Ra(e) {
  return e.replace(RegExp("^" + (e.match(/^(\t| )+/) || "")[0], "gm"), "");
}
function Ve(e) {
  return (e + "").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function Pt(e, t) {
  var a, n, i, o, s, l = /((?:^|\n+)(?:\n---+|\* \*(?: \*)+)\n)|(?:^``` *(\w*)\n([\s\S]*?)\n```$)|((?:(?:^|\n+)(?:\t|  {2,}).+)+\n*)|((?:(?:^|\n)([>*+-]|\d+\.)\s+.*)+)|(?:!\[([^\]]*?)\]\(([^)]+?)\))|(\[)|(\](?:\(([^)]+?)\))?)|(?:(?:^|\n+)([^\s].*)\n(-{3,}|={3,})(?:\n+|$))|(?:(?:^|\n+)(#{1,6})\s*(.+)(?:\n+|$))|(?:`([^`].*?)`)|(  \n\n*|\n{2,}|__|\*\*|[_*]|~~)/gm, c = [], d = "", u = t || {}, m = 0;
  function p(g) {
    var f = Pl[g[1] || ""], b = c[c.length - 1] == g;
    return f ? f[1] ? (b ? c.pop() : c.push(g), f[0 | b]) : f[0] : g;
  }
  function h() {
    for (var g = ""; c.length; ) g += p(c[c.length - 1]);
    return g;
  }
  for (e = e.replace(/^\[(.+?)\]:\s*(.+)$/gm, function(g, f, b) {
    return u[f.toLowerCase()] = b, "";
  }).replace(/^\n+|\n+$/g, ""); i = l.exec(e); ) n = e.substring(m, i.index), m = l.lastIndex, a = i[0], n.match(/[^\\](\\\\)*\\$/) || ((s = i[3] || i[4]) ? a = '<pre class="code ' + (i[4] ? "poetry" : i[2].toLowerCase()) + '"><code' + (i[2] ? ' class="language-' + i[2].toLowerCase() + '"' : "") + ">" + Ra(Ve(s).replace(/^\n+|\n+$/g, "")) + "</code></pre>" : (s = i[6]) ? (s.match(/\./) && (i[5] = i[5].replace(/^\d+/gm, "")), o = Pt(Ra(i[5].replace(/^\s*[>*+.-]/gm, ""))), s == ">" ? s = "blockquote" : (s = s.match(/\./) ? "ol" : "ul", o = o.replace(/^(.*)(\n|$)/gm, "<li>$1</li>")), a = "<" + s + ">" + o + "</" + s + ">") : i[8] ? a = '<img src="' + Ve(i[8]) + '" alt="' + Ve(i[7]) + '">' : i[10] ? (d = d.replace("<a>", '<a href="' + Ve(i[11] || u[n.toLowerCase()]) + '">'), a = h() + "</a>") : i[9] ? a = "<a>" : i[12] || i[14] ? a = "<" + (s = "h" + (i[14] ? i[14].length : i[13] > "=" ? 1 : 2)) + ">" + Pt(i[12] || i[15], u) + "</" + s + ">" : i[16] ? a = "<code>" + Ve(i[16]) + "</code>" : (i[17] || i[1]) && (a = p(i[17] || "--"))), d += n, d += a;
  return (d + e.substring(m) + h()).replace(/^\n+|\n+$/g, "");
}
const zl = ({ node: e, targetVersion: t, onClose: a }) => {
  const n = N((m) => m.getReleaseNotes), [i, o] = L(!0), [s, l] = L(null), c = t || e.update?.to_version || e.installed_version || "", d = e.brand || "";
  U(() => {
    if (!c || !d) {
      l("No release notes available for unassigned brand."), o(!1);
      return;
    }
    let m = !1;
    return o(!0), n(c, d).then((p) => {
      m || l(p || "No release notes available for this version.");
    }).finally(() => {
      m || o(!1);
    }), () => {
      m = !0;
    };
  }, [c, d, n]);
  const u = X(() => s ? Pt(s) : "", [s]);
  return /* @__PURE__ */ r(
    ie,
    {
      open: !0,
      onOpenChange: a,
      size: "lg",
      icon: /* @__PURE__ */ r(Qt, { className: "h-5 w-5 text-info" }),
      title: "What's new",
      badge: c ? /* @__PURE__ */ r("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-info/15 text-info border border-info/30 font-medium", children: c }) : void 0,
      subtitle: "Release notes for this firmware version.",
      footer: /* @__PURE__ */ r(
        C,
        {
          variant: "outline",
          size: "sm",
          onClick: a,
          className: "text-xs border-ha-border bg-ha-card text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle",
          children: "Close"
        }
      ),
      children: /* @__PURE__ */ r("div", { className: "prose-ha p-3 sm:p-4 rounded-lg bg-ha-bg border border-ha-border select-text shadow-inner", children: i ? /* @__PURE__ */ r("div", { className: "flex items-center justify-center p-8 gap-2 text-ha-muted", children: [
        /* @__PURE__ */ r(Q, { className: "h-4 w-4 animate-spin text-info" }),
        /* @__PURE__ */ r("span", { children: "Loading release notes..." })
      ] }) : s ? /* @__PURE__ */ r("div", { dangerouslySetInnerHTML: { __html: u } }) : /* @__PURE__ */ r("span", { className: "text-ha-muted italic", children: "No release notes available for this version." }) })
    }
  );
}, Il = [1200, 2400, 4800, 9600, 19200, 38400, 57600, 115200], At = ({ label: e, value: t, disabled: a, options: n, onChange: i }) => /* @__PURE__ */ r("label", { className: "flex items-center justify-between gap-3 text-sm py-1.5", children: [
  /* @__PURE__ */ r("span", { className: k(a && "text-ha-muted"), children: e }),
  /* @__PURE__ */ r(
    "select",
    {
      value: t,
      disabled: a,
      onChange: (o) => i(o.currentTarget.value),
      className: "rounded-md border border-ha-border bg-ha-bg text-ha-text px-2 py-1 text-sm disabled:opacity-60",
      children: n.map(([o, s]) => /* @__PURE__ */ r("option", { value: o, children: s }, o))
    }
  )
] }), Bl = ({ node: e, value: t, onChange: a }) => {
  const [n, i] = L(
    t.baud !== void 0 || t.parity !== void 0 || t.stop_bits !== void 0
  ), o = !!e.recipe?.format_supported, s = (l) => {
    const c = { ...t, ...l };
    Object.keys(c).forEach((d) => c[d] === void 0 && delete c[d]), a(c);
  };
  return /* @__PURE__ */ r("div", { className: "space-y-3", children: [
    /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: `Only change these if your installer or the AC's documentation says so. Under Advanced, anything left on "Brand default" keeps the brand's own setting.` }),
    /* @__PURE__ */ r("div", { className: "divide-y divide-ha-divider", children: [
      ["inv_rx", "Invert RX line", "Data coming from the AC"],
      ["inv_tx", "Invert TX line", "Data going to the AC"]
    ].map(([l, c, d]) => /* @__PURE__ */ r("label", { className: "flex items-center justify-between gap-3 py-2 cursor-pointer", children: [
      /* @__PURE__ */ r("span", { children: [
        /* @__PURE__ */ r("span", { className: "block text-sm", children: c }),
        /* @__PURE__ */ r("span", { className: "block text-xs text-ha-muted", children: d })
      ] }),
      /* @__PURE__ */ r(bt, { checked: !!t[l], onCheckedChange: (u) => s({ [l]: u }), "aria-label": c })
    ] }, l)) }),
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: () => i((l) => !l),
        "aria-expanded": n,
        className: "flex items-center gap-1 text-sm font-medium text-ha-primary",
        children: [
          /* @__PURE__ */ r(Be, { className: k("h-4 w-4 transition-transform", n && "rotate-180") }),
          "Advanced"
        ]
      }
    ),
    n && /* @__PURE__ */ r("div", { className: "rounded-lg border border-ha-border p-3 space-y-1", children: [
      !o && /* @__PURE__ */ r("p", { className: "flex gap-2 text-xs text-ha-muted pb-1", children: [
        /* @__PURE__ */ r(re, { className: "h-4 w-4 shrink-0 text-info" }),
        "This firmware can't change the baud rate or data format yet."
      ] }),
      /* @__PURE__ */ r(
        At,
        {
          label: "Baud rate",
          disabled: !o,
          value: t.baud ? String(t.baud) : "",
          options: [["", "Brand default"], ...Il.map((l) => [String(l), `${l}`])],
          onChange: (l) => s({ baud: l ? Number(l) : void 0 })
        }
      ),
      /* @__PURE__ */ r(
        At,
        {
          label: "Parity",
          disabled: !o,
          value: t.parity ?? "",
          options: [
            ["", "Brand default"],
            ["none", "None"],
            ["even", "Even"],
            ["odd", "Odd"]
          ],
          onChange: (l) => s({ parity: l || void 0 })
        }
      ),
      /* @__PURE__ */ r(
        At,
        {
          label: "Stop bits",
          disabled: !o,
          value: t.stop_bits ? String(t.stop_bits) : "",
          options: [
            ["", "Brand default"],
            ["1", "1"],
            ["2", "2"]
          ],
          onChange: (l) => s({ stop_bits: l ? Number(l) : void 0 })
        }
      )
    ] })
  ] });
}, St = ({ title: e, detail: t, badge: a, current: n, disabledReason: i, onClick: o }) => /* @__PURE__ */ r(
  "button",
  {
    type: "button",
    disabled: !!i,
    onClick: o,
    className: k(
      "w-full text-left rounded-lg border px-3 py-3 transition-colors",
      "border-ha-border hover:border-ha-primary hover:bg-ha-card-subtle/50",
      "disabled:hover:border-ha-border disabled:hover:bg-transparent disabled:cursor-default disabled:opacity-60",
      n && "border-ha-primary"
    ),
    children: [
      /* @__PURE__ */ r("span", { className: "flex items-center justify-between gap-2", children: [
        /* @__PURE__ */ r("span", { className: "text-sm font-medium break-words min-w-0", children: e }),
        n ? /* @__PURE__ */ r("span", { className: "text-xs text-ha-primary shrink-0", children: "Current" }) : a
      ] }),
      /* @__PURE__ */ r("span", { className: "block text-sm text-ha-muted break-words", children: t }),
      i && /* @__PURE__ */ r("span", { className: "block text-xs text-warn mt-1", children: i })
    ]
  }
), jl = ({ state: e }) => {
  const t = _a.findIndex((a) => a.states.includes(e));
  return /* @__PURE__ */ r("ol", { className: "space-y-2.5", children: _a.map((a, n) => {
    const i = t > n || e === "completed", o = n === t;
    return /* @__PURE__ */ r("li", { className: "flex items-center gap-3 text-sm", children: [
      /* @__PURE__ */ r(
        "span",
        {
          className: k(
            "h-6 w-6 rounded-full flex items-center justify-center shrink-0 border",
            i && "bg-ok text-primary-foreground border-ok",
            o && "border-info text-info",
            !i && !o && "border-ha-border text-ha-muted"
          ),
          children: i ? /* @__PURE__ */ r(ue, { className: "h-4 w-4" }) : o ? /* @__PURE__ */ r(Q, { className: "h-4 w-4 animate-spin" }) : n + 1
        }
      ),
      /* @__PURE__ */ r("span", { className: k(!i && !o && "text-ha-muted"), children: a.label })
    ] }, a.key);
  }) });
}, Da = ["applying", "awaiting_ac"], Ul = ({ nodeId: e, onClose: t }) => {
  const a = Te(e), n = ft(a?.brand ?? null), i = N((S) => S.applyRecipe), o = N((S) => S.revertRecipe), s = N((S) => S.useDefaultRecipe), l = N((S) => S.setActiveModal), c = a?.recipe ?? null, d = c ? Da.includes(c.state) : !1, [u, m] = L(d ? "applying" : "pick"), [p, h] = L(() => {
    const S = c?.active;
    return S ? { inv_rx: !!S.uart.inv_rx, inv_tx: !!S.uart.inv_tx } : { inv_rx: !1, inv_tx: !1 };
  }), [g, f] = L(null), [b, v] = L(null), w = K(d), _ = K(c?.state);
  if (U(() => {
    if (u !== "applying" || !c) return;
    if (Da.includes(c.state)) {
      w.current = !0;
      return;
    }
    (c.state === "completed" || c.state === "failed") && (w.current || c.state !== _.current) && m("result");
  }, [u, c?.state, c]), !a || !c) return null;
  const A = async (S, B) => {
    f(S), v(null), w.current = !1, _.current = c.state, m("applying");
    const j = B ? await B() : S.kind === "recipe" ? await i(a, { recipeId: S.recipe.id }) : S.kind === "custom" ? await i(a, { custom: S.uart }) : S.kind === "default" ? await s(a) : await o(a);
    j && (v(j), m("result"));
  }, T = a.is_online !== !1, y = ze(a), V = c.active, F = V ? V.source === "compiled" ? null : V.id : void 0, P = new Set(c.suggested), x = [...c.recipes].sort((S, B) => Number(P.has(B.id)) - Number(P.has(S.id))), M = n?.uart ?? null;
  let R, D;
  if (!c.supported)
    R = /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ r(re, { className: "h-6 w-6 shrink-0 text-info" }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "This firmware can't change connection settings" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: "Update the adapter to the latest firmware, then come back here to pick the settings for your indoor unit." })
      ] })
    ] }), D = /* @__PURE__ */ r(C, { onClick: t, children: "Close" });
  else if (u === "pick")
    R = /* @__PURE__ */ r("div", { className: "space-y-3", children: [
      /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: [
        "Most indoor units work with the standard settings. Some models need different ones; pick yours if it's listed.",
        !a.indoor_model && c.recipes.length > 0 && /* @__PURE__ */ r(E, { children: [
          " ",
          "Add your indoor unit model in",
          " ",
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              className: "text-ha-primary underline-offset-2 hover:underline",
              onClick: () => l("settings", a),
              children: "Settings"
            }
          ),
          " ",
          "and we'll suggest the right one."
        ] })
      ] }),
      /* @__PURE__ */ r("ul", { className: "space-y-2", children: [
        /* @__PURE__ */ r("li", { children: /* @__PURE__ */ r(
          St,
          {
            title: "Standard",
            detail: M ? `${n?.brand_name ?? "Brand"} default · ${xa(M)}` : "The brand's own settings",
            current: F === null,
            onClick: () => A({ kind: "default" })
          }
        ) }),
        x.map((S) => /* @__PURE__ */ r("li", { children: /* @__PURE__ */ r(
          St,
          {
            title: S.name,
            detail: [xa(S.uart), S.models.length > 1 ? `Models: ${S.models.join(", ")}` : null, S.notes || null].filter(Boolean).join(" · "),
            current: F === S.id,
            badge: P.has(S.id) ? /* @__PURE__ */ r("span", { className: "text-xs text-ok shrink-0", children: "Matches your unit" }) : S.verified ? /* @__PURE__ */ r("span", { className: "text-xs text-ha-muted shrink-0", children: "Verified" }) : void 0,
            disabledReason: S.blocked ? _i[S.blocked] : null,
            onClick: () => A({ kind: "recipe", recipe: S })
          }
        ) }, S.id)),
        /* @__PURE__ */ r("li", { children: /* @__PURE__ */ r(
          St,
          {
            title: "Custom…",
            detail: "Set the line inversion yourself",
            current: F === "custom",
            onClick: () => m("custom")
          }
        ) })
      ] })
    ] }), D = /* @__PURE__ */ r(C, { variant: "ghost", onClick: t, children: "Cancel" });
  else if (u === "custom")
    R = /* @__PURE__ */ r(Bl, { node: a, value: p, onChange: h }), D = /* @__PURE__ */ r(E, { children: [
      /* @__PURE__ */ r(C, { variant: "ghost", onClick: () => m("pick"), children: "Back" }),
      /* @__PURE__ */ r(C, { onClick: () => A({ kind: "custom", uart: p }), children: "Apply" })
    ] });
  else if (u === "applying")
    R = /* @__PURE__ */ r("div", { className: "space-y-4", children: [
      /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: "Applying the new settings. This takes about 30 seconds; the AC keeps running as it was." }),
      /* @__PURE__ */ r(jl, { state: c.state })
    ] }), D = /* @__PURE__ */ r(C, { variant: "ghost", onClick: t, children: "Close" });
  else {
    const S = !!b || c.state === "failed", B = g?.kind === "recipe" ? `Settings for ${g.recipe.name}` : g?.kind === "custom" ? "Your custom settings" : g?.kind === "revert" ? "Your previous settings" : "Standard settings";
    S ? (R = /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ r(ae, { className: "h-6 w-6 shrink-0 text-fault" }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "The settings weren't applied" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: b || (a.failures.recipe ? De(a.failures.recipe).hint : "The adapter kept its previous settings.") })
      ] })
    ] }), D = /* @__PURE__ */ r(E, { children: [
      /* @__PURE__ */ r(C, { variant: "ghost", onClick: t, children: "Close" }),
      /* @__PURE__ */ r(C, { variant: "outline", onClick: () => m("pick"), children: "Choose again" })
    ] })) : c.ac_response === "ok" ? (R = /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ r(He, { className: "h-6 w-6 shrink-0 text-ok" }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "Talking to your AC" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: [
          B,
          " are active and your indoor unit is answering."
        ] }),
        c.persisted === !1 && /* @__PURE__ */ r("p", { className: "text-sm text-warn", children: "The adapter could not save them, so they are lost when it restarts. Apply them again after a restart." })
      ] })
    ] }), D = /* @__PURE__ */ r(C, { onClick: t, children: "Done" })) : (R = /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ r(re, { className: "h-6 w-6 shrink-0 text-warn" }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "Didn't work: your AC isn't answering" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: [
          B,
          " are active, but the indoor unit stopped responding. Go back to the previous settings, or try another option."
        ] })
      ] })
    ] }), D = /* @__PURE__ */ r(E, { children: [
      /* @__PURE__ */ r(C, { variant: "ghost", onClick: t, children: "Keep anyway" }),
      /* @__PURE__ */ r(C, { variant: "outline", onClick: () => m("pick"), children: "Try another" }),
      c.can_revert && /* @__PURE__ */ r(C, { onClick: () => A({ kind: "revert" }, () => o(a)), children: "Go back" })
    ] }));
  }
  const I = !T || y;
  return /* @__PURE__ */ r(
    ie,
    {
      open: !0,
      onOpenChange: (S) => !S && t(),
      size: "md",
      icon: /* @__PURE__ */ r($o, { className: "h-5 w-5" }),
      title: `Connection settings for ${a.name}`,
      subtitle: u === "pick" && V ? `Now using: ${lt(c)}${Le(V.uart) ? ` · ${Le(V.uart)}` : ""}${rt(V.uart) ? ` · ${rt(V.uart)}` : ""}` : void 0,
      footer: /* @__PURE__ */ r("div", { className: "flex flex-wrap justify-end gap-2 w-full", children: D }),
      children: /* @__PURE__ */ r("div", { className: "py-2", children: I && (u === "pick" || u === "custom") ? /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: T ? "Wait for the current task on this adapter to finish." : "The adapter is offline." }) : R })
    }
  );
}, Fa = (e) => e && e.replace(/^v/, ""), Wl = ({ nodeId: e, onClose: t }) => {
  const a = Te(e), n = N((p) => p.hass), i = N((p) => p.flashNode), o = N((p) => p.setActiveModal), s = ft(a?.brand), [l, c] = L(null);
  if (!a) return null;
  const d = Fa(a.installed_version), u = a.is_online !== !1, m = ze(a);
  return /* @__PURE__ */ r(
    ie,
    {
      open: !0,
      onOpenChange: (p) => !p && t(),
      size: "md",
      icon: /* @__PURE__ */ r(Ar, { className: "h-5 w-5" }),
      title: "Version history",
      subtitle: s ? `${s.brand_name} firmware for ${a.name}` : a.name,
      footer: /* @__PURE__ */ r(C, { variant: "ghost", onClick: t, children: "Close" }),
      children: !s || s.history.length === 0 ? /* @__PURE__ */ r("p", { className: "py-6 text-center text-sm text-ha-muted", children: "No versions published for this AC brand." }) : /* @__PURE__ */ r("ul", { className: "divide-y divide-ha-divider", children: s.history.map((p) => {
        const h = Fa(p.version) === d, g = Pe(p.published_at, n, { withDatePrefix: !0 });
        return /* @__PURE__ */ r("li", { className: "py-3 flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ r("div", { className: "min-w-0", children: [
            /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: [
              p.version,
              /* @__PURE__ */ r("span", { className: "text-ha-muted font-normal", children: [
                " ",
                "· ",
                Ie[p.channel] ?? p.channel
              ] })
            ] }),
            g && /* @__PURE__ */ r("p", { className: "text-xs text-ha-muted", children: g })
          ] }),
          /* @__PURE__ */ r("div", { className: "flex items-center gap-2 shrink-0", children: [
            /* @__PURE__ */ r(
              C,
              {
                variant: "ghost",
                size: "sm",
                className: "text-ha-primary",
                onClick: () => o("changelog", a, p.version),
                children: "Notes"
              }
            ),
            h ? /* @__PURE__ */ r("span", { className: "text-xs text-ha-muted px-2", children: "Installed" }) : l === p.version ? /* @__PURE__ */ r(
              C,
              {
                size: "sm",
                disabled: !u || m,
                onClick: async () => {
                  await i(a, s.key, p.version), t();
                },
                children: "Confirm install"
              }
            ) : /* @__PURE__ */ r(
              C,
              {
                variant: "outline",
                size: "sm",
                disabled: !u || m,
                className: k(!u && "opacity-50"),
                onClick: () => c(p.version),
                children: "Install"
              }
            )
          ] })
        ] }, p.version);
      }) })
    }
  );
}, Zl = ({ onClose: e }) => {
  const t = N((o) => o.fleetNodes), a = N((o) => o.catalog), n = N((o) => o.updateAll), i = X(() => Gt(t), [t]);
  return /* @__PURE__ */ r(
    ie,
    {
      open: !0,
      onOpenChange: (o) => !o && e(),
      size: "md",
      icon: /* @__PURE__ */ r(Vo, { className: "h-5 w-5" }),
      title: `Update ${i.length} ${i.length === 1 ? "adapter" : "adapters"}?`,
      subtitle: "Each adapter installs the latest firmware for its own AC brand. Keep the indoor units powered.",
      footer: /* @__PURE__ */ r("div", { className: "flex justify-end gap-2 w-full", children: [
        /* @__PURE__ */ r(C, { variant: "ghost", onClick: e, children: "Cancel" }),
        /* @__PURE__ */ r(
          C,
          {
            disabled: i.length === 0,
            onClick: () => {
              n(), e();
            },
            children: "Update"
          }
        )
      ] }),
      children: /* @__PURE__ */ r("ul", { className: "divide-y divide-ha-divider", children: i.map((o) => {
        const s = a?.brands.find((l) => l.key === o.brand);
        return /* @__PURE__ */ r("li", { className: "py-2.5 flex items-center justify-between gap-3 text-sm", children: [
          /* @__PURE__ */ r("div", { className: "min-w-0", children: [
            /* @__PURE__ */ r("p", { className: "font-medium truncate", children: o.name }),
            /* @__PURE__ */ r("p", { className: "text-ha-muted truncate", children: s?.brand_name ?? o.brand })
          ] }),
          /* @__PURE__ */ r("div", { className: "text-right shrink-0", children: [
            /* @__PURE__ */ r("p", { children: [
              o.update?.from_version ?? "—",
              " → ",
              o.update?.to_version
            ] }),
            o.update?.channel && /* @__PURE__ */ r("p", { className: "text-xs text-ha-muted", children: Ie[o.update.channel] ?? o.update.channel })
          ] })
        ] }, o.node_id);
      }) })
    }
  );
}, Yl = {
  esphome_pending: "New OpenHVAC adapter found",
  ready: "OpenHVAC adapter ready to add"
}, ql = {
  esphome_pending: "Sets it up in Home Assistant and adds it here.",
  ready: "Already connected to Home Assistant."
}, Gl = {
  esphome_pending: "Set up adapter",
  ready: "Add adapter"
}, Kl = {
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
}, Xl = "/config/integrations/dashboard";
function Ql(e) {
  return Object.values(e?.areas ?? {}).map((t) => ({ id: t.area_id, name: t.name })).sort((t, a) => t.name.localeCompare(a.name));
}
const Jl = { info: "text-info", warn: "text-warn", fault: "text-fault" }, ec = ({ candidate: e }) => {
  const t = N((u) => u.adoptCandidate), a = N((u) => u.hass), n = X(() => Ql(a), [a]), [i, o] = L(""), [s, l] = L(!1), [c, d] = L(null);
  return /* @__PURE__ */ r("article", { className: "flex flex-col rounded-[var(--radius)] border-2 border-dashed border-ha-border bg-ha-card/60 text-ha-text", children: [
    /* @__PURE__ */ r("div", { className: "px-4 pt-4 pb-3 space-y-1 flex-1", children: [
      /* @__PURE__ */ r("div", { className: "flex items-start justify-between gap-3", children: [
        /* @__PURE__ */ r("h3", { className: "text-base font-medium truncate", children: Yl[e.stage] }),
        /* @__PURE__ */ r(zo, { className: "h-5 w-5 text-ha-primary shrink-0" })
      ] }),
      /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted truncate", children: e.title }),
      e.host && /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted truncate", children: e.host }),
      /* @__PURE__ */ r("p", { className: "text-xs text-ha-muted", children: ql[e.stage] }),
      n.length > 0 && /* @__PURE__ */ r("label", { className: "block pt-2 text-xs text-ha-muted", children: [
        "Area",
        /* @__PURE__ */ r(
          "select",
          {
            value: i,
            disabled: s,
            onChange: (u) => o(u.target.value),
            className: "mt-1 block w-full h-9 rounded-lg border border-ha-border bg-ha-card px-3 text-sm text-ha-text focus:outline-none focus:border-ha-primary disabled:opacity-60",
            children: [
              /* @__PURE__ */ r("option", { value: "", children: "No area" }),
              n.map((u) => /* @__PURE__ */ r("option", { value: u.id, children: u.name }, u.id))
            ]
          }
        )
      ] }),
      c && /* @__PURE__ */ r("p", { className: `text-xs ${Jl[c.tone]}`, children: [
        c.text,
        c.openHomeAssistant && /* @__PURE__ */ r(E, { children: [
          " ",
          /* @__PURE__ */ r("a", { className: "underline", href: Xl, target: "_top", children: "Open Home Assistant" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ r("footer", { className: "border-t border-ha-divider px-4 py-2.5 min-h-[61px] flex items-center", children: /* @__PURE__ */ r(
      C,
      {
        isLoading: s,
        loadingText: "Adding…",
        onClick: async () => {
          l(!0), d(null);
          const u = await t(e.entry_id, i || void 0);
          l(!1), u !== "added" && d(Kl[u]);
        },
        children: Gl[e.stage]
      }
    ) })
  ] });
}, Oa = { twoColumns: 820, threeColumns: 1500 };
function tc(e) {
  return e >= Oa.threeColumns ? 3 : e >= Oa.twoColumns ? 2 : 1;
}
function ac() {
  const e = K(null), [t, a] = L(1);
  return Se(() => {
    const n = e.current;
    if (!n) return;
    const i = () => a(tc(n.clientWidth));
    i();
    const o = new ResizeObserver(i);
    return o.observe(n), () => o.disconnect();
  }, []), [e, t];
}
function rc(e) {
  return e.ota_in_progress || e.trial_active ? "installing" : e.setup.phase === "completing" ? "finishing" : "pick";
}
function nc(e, t) {
  return e.setup.state === "configured" ? "done" : t;
}
function ic(e) {
  return e.trial_active ? "verifying" : e.setup.phase === "completing" ? "completing" : e.setup.phase === "failed" ? "failed" : "ready";
}
const oc = ({ nodeId: e, onClose: t }) => {
  const a = Te(e), n = N((x) => x.catalog), i = N((x) => x.flashNode), o = N((x) => x.setNodeChannel), s = N((x) => x.completeSetup), l = N((x) => x.setActiveModal), c = N((x) => x.errors[e]), [d, u] = L(null), [m, p] = L(null), [h, g] = L(!1), [f, b] = L(null), v = d ?? (a ? rc(a) : "pick"), w = Xr(
    a,
    v === "installing",
    () => u(a?.ota_state === "failed" ? "install_failed" : "finishing")
  );
  if (!a) return null;
  const _ = n?.brands ?? [], A = nc(a, v), T = m?.brand.key === a.brand, y = async () => {
    b(null), u("finishing"), b(await s(a));
  }, V = async (x) => {
    b(null), w(), u("installing"), x.needsEarlyAccess && await o(a, "prerelease"), await i(a, x.brand.key, x.release.version) || u("install_failed");
  };
  let F, P;
  if (A === "pick")
    F = /* @__PURE__ */ r(
      Jr,
      {
        node: a,
        brands: _,
        allowCurrent: !0,
        onPick: (x) => {
          p(x), g(!1), u("confirm");
        }
      }
    ), P = /* @__PURE__ */ r(C, { variant: "ghost", onClick: t, children: "Later" });
  else if (A === "confirm" && m)
    F = /* @__PURE__ */ r("div", { className: "space-y-3", children: [
      /* @__PURE__ */ r(
        Qr,
        {
          node: a,
          plan: m,
          currentBrand: _.find((x) => x.key === a.brand),
          installs: !T,
          acceptEarly: h,
          onAcceptEarly: g
        }
      ),
      f && /* @__PURE__ */ r("p", { className: "text-sm text-fault", children: f })
    ] }), P = /* @__PURE__ */ r(E, { children: [
      /* @__PURE__ */ r(C, { variant: "ghost", onClick: () => u("pick"), children: "Back" }),
      T ? /* @__PURE__ */ r(C, { onClick: y, children: "Finish setup" }) : /* @__PURE__ */ r(C, { disabled: m.needsEarlyAccess && !h, onClick: () => V(m), children: [
        "Install ",
        m.brand.brand_name,
        " firmware"
      ] })
    ] });
  else if (A === "installing")
    F = /* @__PURE__ */ r("div", { className: "space-y-4", children: [
      /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: "Installing the firmware for your AC. Keep the indoor unit powered. You can close this window; progress also shows on the adapter's card." }),
      /* @__PURE__ */ r(ht, { state: a.ota_state, progress: a.ota_progress, probationS: a.trial_remaining_s, extended: a.trial_extended })
    ] }), P = /* @__PURE__ */ r(C, { variant: "ghost", onClick: t, children: "Close" });
  else if (A === "install_failed")
    F = /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ r(ae, { className: "h-6 w-6 shrink-0 text-fault" }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "The installation didn't finish" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: [
          c || (a.failures.ota ? De(a.failures.ota).hint : "The adapter kept its previous firmware."),
          " ",
          "Your adapter is still usable."
        ] })
      ] })
    ] }), P = /* @__PURE__ */ r(E, { children: [
      /* @__PURE__ */ r(C, { variant: "ghost", onClick: t, children: "Close" }),
      /* @__PURE__ */ r(C, { onClick: () => m ? V(m) : u("pick"), children: "Try again" })
    ] });
  else if (A === "finishing") {
    const x = ic(a);
    x === "failed" ? (F = /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ r(ae, { className: "h-6 w-6 shrink-0 text-fault" }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "The setup didn't finish" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: a.failures.setup ? De(a.failures.setup).hint : "The adapter didn't confirm the setup." })
      ] })
    ] }), P = /* @__PURE__ */ r(E, { children: [
      /* @__PURE__ */ r(C, { variant: "ghost", onClick: t, children: "Close" }),
      /* @__PURE__ */ r(C, { onClick: y, children: "Try again" })
    ] })) : x === "ready" ? (F = /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ r(re, { className: "h-6 w-6 shrink-0 text-info" }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "One more step" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: "Confirm that the adapter is set up for your AC." }),
        (f ?? c) && /* @__PURE__ */ r("p", { className: "text-sm text-fault", children: f ?? c })
      ] })
    ] }), P = /* @__PURE__ */ r(E, { children: [
      /* @__PURE__ */ r(C, { variant: "ghost", onClick: t, children: "Later" }),
      /* @__PURE__ */ r(C, { onClick: y, children: "Finish setup" })
    ] })) : (F = /* @__PURE__ */ r("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ r(Q, { className: "h-5 w-5 animate-spin text-info" }),
      /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: x === "verifying" ? "Checking that the new firmware runs well…" : "Finishing the setup…" })
    ] }), P = /* @__PURE__ */ r(C, { variant: "ghost", onClick: t, children: "Close" }));
  } else {
    const x = a.ac_response === "ok";
    F = x ? /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ r(He, { className: "h-6 w-6 shrink-0 text-ok" }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "All set" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: "Your adapter is set up and talking to your AC." })
      ] })
    ] }) : /* @__PURE__ */ r("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ r(re, { className: "h-6 w-6 shrink-0 text-warn" }),
      /* @__PURE__ */ r("div", { className: "space-y-1", children: [
        /* @__PURE__ */ r("p", { className: "text-sm font-medium", children: "Set up, but your AC isn't answering yet" }),
        /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: "Check that the adapter is plugged into the right port and the indoor unit is powered. Some units need different connection settings." })
      ] })
    ] }), P = /* @__PURE__ */ r(E, { children: [
      !x && a.recipe?.supported && /* @__PURE__ */ r(C, { variant: "outline", onClick: () => l("recipe", a), children: "Connection settings" }),
      /* @__PURE__ */ r(C, { onClick: t, children: "Done" })
    ] });
  }
  return /* @__PURE__ */ r(
    ie,
    {
      open: !0,
      onOpenChange: (x) => !x && t(),
      size: "md",
      icon: A === "done" ? /* @__PURE__ */ r(ue, { className: "h-5 w-5" }) : /* @__PURE__ */ r(ct, { className: "h-5 w-5" }),
      title: `Set up ${a.name}`,
      subtitle: A === "pick" ? "Which AC is this adapter connected to?" : void 0,
      footer: /* @__PURE__ */ r("div", { className: "flex flex-wrap justify-end gap-2 w-full", children: P }),
      children: /* @__PURE__ */ r("div", { className: "py-2", children: F })
    }
  );
}, sc = ({ node: e, onClose: t }) => {
  const a = N((n) => n.resetSetup);
  return /* @__PURE__ */ r(
    gt,
    {
      open: !0,
      onClose: t,
      icon: /* @__PURE__ */ r(Oe, { className: "h-5 w-5" }),
      iconContainerClass: "bg-warn/10 text-warn border border-warn/20",
      title: `Run the setup of ${e.name} again?`,
      description: "This erases the saved connection settings and the finished-setup mark. The adapter keeps its Wi-Fi and stays online, and the setup starts again.",
      confirmLabel: "Run setup again",
      confirmingLabel: "Resetting…",
      confirmedLabel: "Done",
      confirmButtonClass: "bg-warn hover:bg-warn/90 text-primary-foreground",
      onConfirm: async () => {
        await a(e, "setup");
      }
    }
  );
}, lc = ({ node: e, onClose: t }) => {
  const a = N((n) => n.resetSetup);
  return /* @__PURE__ */ r(
    gt,
    {
      open: !0,
      onClose: t,
      icon: /* @__PURE__ */ r(ae, { className: "h-5 w-5" }),
      iconContainerClass: "bg-fault/10 text-fault border border-fault/20",
      title: `Factory reset ${e.name}?`,
      description: /* @__PURE__ */ r(E, { children: [
        "This erases the saved connection settings, the finished-setup mark and the Wi-Fi password, then restarts the adapter.",
        /* @__PURE__ */ r("span", { className: "block mt-2 font-medium text-warn", children: "The adapter goes offline until someone joins its own setup Wi-Fi network and enters the home Wi-Fi again. That needs you to be next to it." })
      ] }),
      confirmLabel: "Factory reset",
      confirmingLabel: "Resetting…",
      confirmedLabel: "Reset sent",
      confirmButtonClass: "bg-fault hover:bg-fault/90 text-primary-foreground",
      onConfirm: async () => {
        await a(e, "full");
      }
    }
  );
}, cc = {
  restart: { needsNode: !0, render: ({ node: e, close: t }) => /* @__PURE__ */ r(js, { node: e, onClose: t }) },
  rollback: { needsNode: !0, render: ({ node: e, close: t }) => /* @__PURE__ */ r(Us, { node: e, onClose: t }) },
  changelog: {
    needsNode: !0,
    render: ({ node: e, targetVersion: t, close: a }) => /* @__PURE__ */ r(zl, { node: e, targetVersion: t, onClose: a })
  },
  settings: {
    needsNode: !0,
    render: ({ node: e, close: t }) => /* @__PURE__ */ r(Ys, { open: !0, onClose: t, node: e })
  },
  change_ac: {
    needsNode: !0,
    render: ({ node: e, close: t }) => /* @__PURE__ */ r(El, { nodeId: e.node_id, onClose: t })
  },
  recipe: {
    needsNode: !0,
    render: ({ node: e, close: t }) => /* @__PURE__ */ r(Ul, { nodeId: e.node_id, onClose: t })
  },
  setup: {
    needsNode: !0,
    render: ({ node: e, close: t }) => /* @__PURE__ */ r(oc, { nodeId: e.node_id, onClose: t })
  },
  reset_setup: { needsNode: !0, render: ({ node: e, close: t }) => /* @__PURE__ */ r(sc, { node: e, onClose: t }) },
  factory_reset: { needsNode: !0, render: ({ node: e, close: t }) => /* @__PURE__ */ r(lc, { node: e, onClose: t }) },
  version_history: {
    needsNode: !0,
    render: ({ node: e, close: t }) => /* @__PURE__ */ r(Wl, { nodeId: e.node_id, onClose: t })
  },
  update_all: { needsNode: !1, render: ({ close: e }) => /* @__PURE__ */ r(Zl, { onClose: e }) }
}, dc = () => {
  const { type: e, node: t, targetVersion: a } = N((s) => s.activeModal), n = N((s) => s.setActiveModal);
  if (!e) return null;
  const i = cc[e];
  if (i.needsNode && !t) return null;
  const o = () => n(null);
  return /* @__PURE__ */ r(E, { children: i.render({ node: t, targetVersion: a, close: o }) });
}, uc = ({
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
          fill: "currentColor"
        }
      ),
      /* @__PURE__ */ r(
        "polygon",
        {
          points: "244.311,88.388 155.923,176.777 126.398,147.252 144.076,129.574 155.923,141.421 208.956,88.388 155.923,35.355 102.89,88.388 117.913,103.411 100.235,121.089 67.535,88.388 155.923,0",
          fill: "var(--ha-brand)"
        }
      )
    ] })
  }
), hc = 6, mc = [
  "fault",
  "no_ac_response",
  "rolled_back",
  "safe_recovery",
  "not_configured"
];
function pc(e, t) {
  if (e.length === 0) return "";
  const a = [`${e.length} ${e.length === 1 ? "adapter" : "adapters"}`];
  t > 0 && a.push(`${t} ${t === 1 ? "update" : "updates"} ready`);
  const n = e.filter((o) => mc.includes(o.health)).length;
  n > 0 && a.push(`${n} ${n === 1 ? "needs" : "need"} attention`);
  const i = e.filter((o) => o.health === "offline").length;
  return i > 0 && a.push(`${i} offline`), a.join(" · ");
}
const fc = ({ narrow: e }) => {
  const t = N((y) => y.fleetNodes), a = N((y) => y.unmanagedCandidates), n = N((y) => y.isLoading), i = N((y) => y.isRefreshing), o = N((y) => y.searchQuery), s = N((y) => y.setSearchQuery), l = N((y) => y.subscribeFleet), c = N((y) => y.refreshFleet), d = N((y) => y.probeNode), u = N((y) => y.setActiveModal), m = K(null), [p, h] = ac(), [g, f] = L(!1);
  U(() => {
    let y;
    return l().then((V) => {
      y = V;
    }), d(), () => y?.();
  }, [l, d]), U(() => {
    const y = m.current;
    if (!y) return;
    let V = y.querySelector("ha-menu-button");
    V || (V = document.createElement("ha-menu-button"), y.appendChild(V)), V.hass = N.getState().hass, V.narrow = !!e;
  }, [e]);
  const b = X(() => Gt(t), [t]), v = pc(t, b.length), w = X(() => {
    const y = o.toLowerCase().trim();
    return y ? t.filter(
      (V) => [V.name, V.area, V.host, V.mac, V.brand].some((F) => (F || "").toLowerCase().includes(y))
    ) : t;
  }, [t, o]), _ = t.length > hc, A = h === 1 ? "inline" : "dialog", T = !n && t.length === 0 && a.length === 0;
  return /* @__PURE__ */ r("div", { className: "h-full w-full flex flex-col bg-ha-bg text-ha-text font-sans overflow-hidden", children: [
    /* @__PURE__ */ r(dc, {}),
    A === "dialog" && /* @__PURE__ */ r(Ol, {}),
    /* @__PURE__ */ r(
      "header",
      {
        className: "shrink-0 h-14 flex items-center gap-1 pl-1 pr-2 sm:pr-4 z-10",
        style: { background: "var(--ha-header-bg)", color: "var(--ha-header-text)" },
        children: [
          /* @__PURE__ */ r("div", { ref: m, className: "flex items-center" }),
          /* @__PURE__ */ r("h1", { className: "ml-3 min-w-0 flex items-center gap-2 text-lg font-normal whitespace-nowrap", children: [
            /* @__PURE__ */ r(uc, { className: "h-5 w-auto" }),
            /* @__PURE__ */ r("span", { className: "font-medium", children: "LinkerLabs" }),
            /* @__PURE__ */ r("span", { className: "opacity-75", children: "Companion" })
          ] }),
          h > 1 && /* @__PURE__ */ r("span", { className: "ml-4 text-sm opacity-80 truncate min-w-0", children: v }),
          /* @__PURE__ */ r("div", { className: "ml-auto flex items-center gap-1 shrink-0", children: [
            b.length > 0 && /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                onClick: () => u("update_all"),
                className: "h-9 px-3 rounded-full text-sm font-medium whitespace-nowrap hover:bg-[color-mix(in_srgb,currentColor_12%,transparent)] transition-colors",
                children: [
                  "Update all (",
                  b.length,
                  ")"
                ]
              }
            ),
            /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                title: "Check for firmware updates",
                "aria-label": "Check for firmware updates",
                disabled: i,
                onClick: async () => {
                  f(!0);
                  try {
                    await c();
                  } finally {
                    f(!1);
                  }
                },
                className: "h-10 w-10 rounded-full flex items-center justify-center hover:bg-[color-mix(in_srgb,currentColor_12%,transparent)] transition-colors disabled:opacity-60",
                children: /* @__PURE__ */ r(Io, { className: k("h-6 w-6", (i || g) && "animate-spin") })
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ r("main", { className: "flex-1 w-full overflow-y-auto overflow-x-hidden", children: /* @__PURE__ */ r("div", { ref: p, className: "p-4 sm:p-6 space-y-4 pb-24", children: [
      v && h === 1 && /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted", children: v }),
      _ && /* @__PURE__ */ r("div", { className: "relative max-w-md", children: [
        /* @__PURE__ */ r(Jt, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-ha-muted" }),
        /* @__PURE__ */ r(
          "input",
          {
            type: "search",
            value: o,
            onInput: (y) => s(y.target.value),
            placeholder: "Search adapters",
            "aria-label": "Search adapters",
            className: "w-full h-10 pl-10 pr-3 text-sm bg-ha-card border border-ha-border rounded-full text-ha-text placeholder:text-ha-muted focus:outline-none focus:border-ha-primary"
          }
        )
      ] }),
      n && t.length === 0 ? /* @__PURE__ */ r("div", { className: "flex items-center justify-center gap-2 py-24 text-ha-muted", children: [
        /* @__PURE__ */ r(Q, { className: "h-5 w-5 animate-spin" }),
        /* @__PURE__ */ r("span", { className: "text-sm", children: "Loading adapters…" })
      ] }) : T ? /* @__PURE__ */ r("div", { className: "py-16 px-6 max-w-md mx-auto space-y-4", children: [
        /* @__PURE__ */ r("div", { className: "text-center space-y-2", children: [
          /* @__PURE__ */ r(ct, { className: "h-12 w-12 mx-auto text-ha-muted" }),
          /* @__PURE__ */ r("p", { className: "text-base font-medium", children: "No OpenHVAC adapters yet" })
        ] }),
        /* @__PURE__ */ r("ol", { className: "list-decimal pl-5 space-y-1.5 text-sm text-ha-muted", children: [
          /* @__PURE__ */ r("li", { children: "Plug the adapter into your indoor unit." }),
          /* @__PURE__ */ r("li", { children: [
            "Connect to its Wi-Fi network ",
            /* @__PURE__ */ r("span", { className: "text-ha-text font-medium", children: "OpenHVAC … Setup" }),
            " and choose your home Wi-Fi."
          ] }),
          /* @__PURE__ */ r("li", { children: "Within a minute it appears here. Press Set up adapter." })
        ] })
      ] }) : /* @__PURE__ */ r(E, { children: [
        /* @__PURE__ */ r(
          "div",
          {
            className: "grid gap-4",
            style: {
              gridTemplateColumns: `repeat(${h}, minmax(0, 1fr))`,
              alignItems: h === 1 ? "start" : "stretch"
            },
            children: [
              a.map((y) => /* @__PURE__ */ r(ec, { candidate: y }, y.entry_id)),
              w.map((y) => /* @__PURE__ */ r(Rl, { nodeId: y.node_id, detailMode: A }, y.node_id))
            ]
          }
        ),
        _ && w.length === 0 && /* @__PURE__ */ r("p", { className: "text-sm text-ha-muted text-center py-8", children: [
          'No adapters match "',
          o,
          '".'
        ] })
      ] })
    ] }) })
  ] });
}, gc = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:var(--oh-font);font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}h1,h2,h3,h4{font-weight:500;letter-spacing:.005em}:host,.ha-react-app-root,.ha-react-portal-root{font-variant-numeric:tabular-nums;text-rendering:optimizeLegibility}.\\!container{width:100%!important}.container{width:100%}@media(min-width:640px){.\\!container{max-width:640px!important}.container{max-width:640px}}@media(min-width:768px){.\\!container{max-width:768px!important}.container{max-width:768px}}@media(min-width:1024px){.\\!container{max-width:1024px!important}.container{max-width:1024px}}@media(min-width:1280px){.\\!container{max-width:1280px!important}.container{max-width:1280px}}@media(min-width:1536px){.\\!container{max-width:1536px!important}.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.pointer-events-none{pointer-events:none}.visible{visibility:visible}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.inset-0{inset:0}.-bottom-1{bottom:-.25rem}.-right-1{right:-.25rem}.bottom-0{bottom:0}.bottom-1\\.5{bottom:.375rem}.bottom-4{bottom:1rem}.bottom-full{bottom:100%}.left-0{left:0}.left-2{left:.5rem}.left-3{left:.75rem}.left-4{left:1rem}.right-0{right:0}.right-1\\.5{right:.375rem}.right-2\\.5{right:.625rem}.right-3{right:.75rem}.right-4{right:1rem}.top-1\\/2{top:50%}.top-3{top:.75rem}.top-4{top:1rem}.top-full{top:100%}.z-10{z-index:10}.z-20{z-index:20}.z-30{z-index:30}.z-50{z-index:50}.m-0{margin:0}.m-2{margin:.5rem}.-mx-1{margin-left:-.25rem;margin-right:-.25rem}.-mx-2{margin-left:-.5rem;margin-right:-.5rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-auto{margin-top:auto;margin-bottom:auto}.-mr-1{margin-right:-.25rem}.-mt-1{margin-top:-.25rem}.mb-1{margin-bottom:.25rem}.mb-2{margin-bottom:.5rem}.mb-2\\.5{margin-bottom:.625rem}.mb-4{margin-bottom:1rem}.ml-1\\.5{margin-left:.375rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.ml-4{margin-left:1rem}.ml-auto{margin-left:auto}.mr-1\\.5{margin-right:.375rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-1\\.5{margin-top:.375rem}.mt-2{margin-top:.5rem}.mt-auto{margin-top:auto}.box-content{box-sizing:content-box}.line-clamp-2{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}.block{display:block}.inline-block{display:inline-block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.table{display:table}.grid{display:grid}.hidden{display:none}.h-1\\.5{height:.375rem}.h-10{height:2.5rem}.h-12{height:3rem}.h-14{height:3.5rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-7{height:1.75rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-\\[18px\\]{height:18px}.h-\\[min\\(58vh\\,520px\\)\\]{height:min(58vh,520px)}.h-\\[min\\(72vh\\,760px\\)\\]{height:min(72vh,760px)}.h-full{height:100%}.h-px{height:1px}.h-screen{height:100vh}.max-h-64{max-height:16rem}.max-h-72{max-height:18rem}.max-h-\\[50vh\\]{max-height:50vh}.max-h-\\[calc\\(100dvh-1\\.5rem\\)\\]{max-height:calc(100dvh - 1.5rem)}.max-h-\\[calc\\(100vh-1\\.5rem\\)\\]{max-height:calc(100vh - 1.5rem)}.min-h-0{min-height:0px}.min-h-5{min-height:1.25rem}.min-h-\\[260px\\]{min-height:260px}.min-h-\\[36px\\]{min-height:36px}.min-h-\\[40px\\]{min-height:40px}.min-h-\\[61px\\]{min-height:61px}.min-h-\\[min\\(58vh\\,520px\\)\\]{min-height:min(58vh,520px)}.min-h-\\[min\\(72vh\\,760px\\)\\]{min-height:min(72vh,760px)}.min-h-full{min-height:100%}.w-1\\.5{width:.375rem}.w-10{width:2.5rem}.w-12{width:3rem}.w-16{width:4rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-20{width:5rem}.w-24{width:6rem}.w-28{width:7rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-40{width:10rem}.w-5{width:1.25rem}.w-6{width:1.5rem}.w-7{width:1.75rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-\\[3px\\]{width:3px}.w-auto{width:auto}.w-full{width:100%}.w-max{width:-moz-max-content;width:max-content}.min-w-0{min-width:0px}.min-w-\\[140px\\]{min-width:140px}.min-w-\\[220px\\]{min-width:220px}.min-w-\\[8rem\\]{min-width:8rem}.min-w-full{min-width:100%}.max-w-2xl{max-width:42rem}.max-w-4xl{max-width:56rem}.max-w-6xl{max-width:72rem}.max-w-full{max-width:100%}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-sm{max-width:24rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.grow{flex-grow:1}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-0\\.5{--tw-translate-x: .125rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-3\\.5{--tw-translate-x: .875rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-\\[18px\\]{--tw-translate-x: 18px;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.-rotate-90{--tw-rotate: -90deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-ew-resize{cursor:ew-resize}.cursor-nesw-resize{cursor:nesw-resize}.cursor-not-allowed{cursor:not-allowed}.cursor-ns-resize{cursor:ns-resize}.cursor-nwse-resize{cursor:nwse-resize}.cursor-pointer{cursor:pointer}.touch-none{touch-action:none}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-text{-webkit-user-select:text;-moz-user-select:text;user-select:text}.resize{resize:both}.list-decimal{list-style-type:decimal}.break-inside-avoid{-moz-column-break-inside:avoid;break-inside:avoid}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-end{align-items:flex-end}.items-center{align-items:center}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-4{gap:1rem}.gap-5{gap:1.25rem}.gap-\\[2px\\]{gap:2px}.gap-x-2{-moz-column-gap:.5rem;column-gap:.5rem}.gap-x-4{-moz-column-gap:1rem;column-gap:1rem}.gap-y-1{row-gap:.25rem}.gap-y-3{row-gap:.75rem}.space-y-0\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.125rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.125rem * var(--tw-space-y-reverse))}.space-y-1>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.25rem * var(--tw-space-y-reverse))}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-2\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.625rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.625rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.space-y-6>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.5rem * var(--tw-space-y-reverse))}.divide-y>:not([hidden])~:not([hidden]){--tw-divide-y-reverse: 0;border-top-width:calc(1px * calc(1 - var(--tw-divide-y-reverse)));border-bottom-width:calc(1px * var(--tw-divide-y-reverse))}.divide-ha-divider>:not([hidden])~:not([hidden]){--tw-divide-opacity: 1;border-color:color-mix(in srgb,var(--ha-divider) calc(var(--tw-divide-opacity, 1) * 100%),transparent)}.self-start{align-self:flex-start}.self-end{align-self:flex-end}.self-center{align-self:center}.overflow-auto{overflow:auto}.overflow-hidden{overflow:hidden}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overflow-x-hidden{overflow-x:hidden}.overflow-y-hidden{overflow-y:hidden}.overscroll-contain{overscroll-behavior:contain}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre{white-space:pre}.whitespace-pre-wrap{white-space:pre-wrap}.break-words{overflow-wrap:break-word}.break-all{word-break:break-all}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:1rem}.rounded-\\[1px\\]{border-radius:1px}.rounded-\\[var\\(--radius\\)\\]{border-radius:var(--radius)}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-xl{border-radius:.75rem}.rounded-t-\\[var\\(--radius\\)\\]{border-top-left-radius:var(--radius);border-top-right-radius:var(--radius)}.rounded-br-sm{border-bottom-right-radius:calc(var(--radius) - 4px)}.border{border-width:1px}.border-0{border-width:0px}.border-2{border-width:2px}.border-b{border-bottom-width:1px}.border-b-2{border-bottom-width:2px}.border-r-2{border-right-width:2px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-border{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-fault\\/20{border-color:color-mix(in srgb,var(--oh-fault) 20%,transparent)}.border-fault\\/30{border-color:color-mix(in srgb,var(--oh-fault) 30%,transparent)}.border-fault\\/40{border-color:color-mix(in srgb,var(--oh-fault) 40%,transparent)}.border-ha-border{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-ha-border\\/60{border-color:color-mix(in srgb,var(--ha-card-border) 60%,transparent)}.border-ha-border\\/80{border-color:color-mix(in srgb,var(--ha-card-border) 80%,transparent)}.border-ha-divider{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-divider) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-ha-divider\\/60{border-color:color-mix(in srgb,var(--ha-divider) 60%,transparent)}.border-ha-muted\\/50{border-color:color-mix(in srgb,var(--ha-text-secondary) 50%,transparent)}.border-ha-primary{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-info{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--oh-info) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-info\\/30{border-color:color-mix(in srgb,var(--oh-info) 30%,transparent)}.border-info\\/40{border-color:color-mix(in srgb,var(--oh-info) 40%,transparent)}.border-ok{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--oh-ok) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-ok\\/30{border-color:color-mix(in srgb,var(--oh-ok) 30%,transparent)}.border-transparent{border-color:transparent}.border-warn{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--oh-warn) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-warn\\/20{border-color:color-mix(in srgb,var(--oh-warn) 20%,transparent)}.border-warn\\/30{border-color:color-mix(in srgb,var(--oh-warn) 30%,transparent)}.border-warn\\/40{border-color:color-mix(in srgb,var(--oh-warn) 40%,transparent)}.bg-\\[\\#070a11\\]{--tw-bg-opacity: 1;background-color:rgb(7 10 17 / var(--tw-bg-opacity, 1))}.bg-black\\/80{background-color:#000c}.bg-card{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-current{background-color:currentColor}.bg-destructive,.bg-fault{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-fault) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-fault\\/10{background-color:color-mix(in srgb,var(--oh-fault) 10%,transparent)}.bg-fault\\/20{background-color:color-mix(in srgb,var(--oh-fault) 20%,transparent)}.bg-ha-bg{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-bg) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-border{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-card{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-card-subtle{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-subtle) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-card-subtle\\/40{background-color:color-mix(in srgb,var(--ha-card-subtle) 40%,transparent)}.bg-ha-card-subtle\\/60{background-color:color-mix(in srgb,var(--ha-card-subtle) 60%,transparent)}.bg-ha-card\\/60{background-color:color-mix(in srgb,var(--ha-card) 60%,transparent)}.bg-ha-divider{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-divider) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-muted{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-primary{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-primary\\/10{background-color:color-mix(in srgb,var(--ha-primary) 10%,transparent)}.bg-info{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-info) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-info\\/10{background-color:color-mix(in srgb,var(--oh-info) 10%,transparent)}.bg-info\\/15{background-color:color-mix(in srgb,var(--oh-info) 15%,transparent)}.bg-info\\/20{background-color:color-mix(in srgb,var(--oh-info) 20%,transparent)}.bg-info\\/5{background-color:color-mix(in srgb,var(--oh-info) 5%,transparent)}.bg-ok{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-ok) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ok\\/10{background-color:color-mix(in srgb,var(--oh-ok) 10%,transparent)}.bg-primary{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-secondary{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-subtle) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-transparent{background-color:transparent}.bg-warn{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-warn) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-warn\\/10{background-color:color-mix(in srgb,var(--oh-warn) 10%,transparent)}.bg-warn\\/15{background-color:color-mix(in srgb,var(--oh-warn) 15%,transparent)}.bg-warn\\/20{background-color:color-mix(in srgb,var(--oh-warn) 20%,transparent)}.bg-white{--tw-bg-opacity: 1;background-color:rgb(255 255 255 / var(--tw-bg-opacity, 1))}.bg-gradient-to-br{background-image:linear-gradient(to bottom right,var(--tw-gradient-stops))}.from-warn\\/10{--tw-gradient-from: color-mix(in srgb, var(--oh-warn) 10% , transparent) var(--tw-gradient-from-position);--tw-gradient-to: rgb(255 255 255 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.via-ha-card{--tw-gradient-to: color-mix(in srgb, var(--ha-card) 0% , transparent) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), color-mix(in srgb, var(--ha-card) 100% , transparent) var(--tw-gradient-via-position), var(--tw-gradient-to)}.to-ha-card{--tw-gradient-to: color-mix(in srgb, var(--ha-card) 100% , transparent) var(--tw-gradient-to-position)}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1{padding:.25rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-2\\.5{padding:.625rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-6{padding-left:1.5rem;padding-right:1.5rem}.px-8{padding-left:2rem;padding-right:2rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-12{padding-top:3rem;padding-bottom:3rem}.py-16{padding-top:4rem;padding-bottom:4rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-2\\.5{padding-top:.625rem;padding-bottom:.625rem}.py-24{padding-top:6rem;padding-bottom:6rem}.py-3{padding-top:.75rem;padding-bottom:.75rem}.py-4{padding-top:1rem;padding-bottom:1rem}.py-6{padding-top:1.5rem;padding-bottom:1.5rem}.py-8{padding-top:2rem;padding-bottom:2rem}.pb-1{padding-bottom:.25rem}.pb-2{padding-bottom:.5rem}.pb-24{padding-bottom:6rem}.pb-3{padding-bottom:.75rem}.pl-1{padding-left:.25rem}.pl-10{padding-left:2.5rem}.pl-3{padding-left:.75rem}.pl-5{padding-left:1.25rem}.pl-7{padding-left:1.75rem}.pr-1{padding-right:.25rem}.pr-2{padding-right:.5rem}.pr-3{padding-right:.75rem}.pr-6{padding-right:1.5rem}.pr-8{padding-right:2rem}.pt-0{padding-top:0}.pt-0\\.5{padding-top:.125rem}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.pt-4{padding-top:1rem}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.font-sans{font-family:var(--oh-font)}.text-\\[11\\.5px\\]{font-size:11.5px}.text-base{font-size:16px;line-height:24px}.text-lg{font-size:20px;line-height:28px}.text-sm{font-size:14px;line-height:20px}.text-xs{font-size:12px;line-height:16px}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.capitalize{text-transform:capitalize}.italic{font-style:italic}.tabular-nums{--tw-numeric-spacing: tabular-nums;font-variant-numeric:var(--tw-ordinal) var(--tw-slashed-zero) var(--tw-numeric-figure) var(--tw-numeric-spacing) var(--tw-numeric-fraction)}.leading-none{line-height:1}.leading-relaxed{line-height:1.625}.leading-tight{line-height:1.25}.tracking-tight{letter-spacing:-.025em}.tracking-wider{letter-spacing:.05em}.tracking-widest{letter-spacing:.1em}.text-card-foreground{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-destructive-foreground{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.text-fault{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-fault) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-fault\\/60{color:color-mix(in srgb,var(--oh-fault) 60%,transparent)}.text-fault\\/80{color:color-mix(in srgb,var(--oh-fault) 80%,transparent)}.text-foreground{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-ha-muted{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-ha-muted\\/50{color:color-mix(in srgb,var(--ha-text-secondary) 50%,transparent)}.text-ha-muted\\/60{color:color-mix(in srgb,var(--ha-text-secondary) 60%,transparent)}.text-ha-muted\\/70{color:color-mix(in srgb,var(--ha-text-secondary) 70%,transparent)}.text-ha-muted\\/80{color:color-mix(in srgb,var(--ha-text-secondary) 80%,transparent)}.text-ha-primary{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-ha-text{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-info{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-info) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-muted-foreground{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-ok{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-ok) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-primary{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-primary-foreground{color:var(--text-primary-color, #ffffff)}.text-secondary-foreground{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-200{--tw-text-opacity: 1;color:rgb(226 232 240 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-warn{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-warn) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline{text-decoration-line:underline}.underline-offset-2{text-underline-offset:2px}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.accent-\\[var\\(--ha-primary\\)\\]{accent-color:var(--ha-primary)}.opacity-25{opacity:.25}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-75{opacity:.75}.opacity-80{opacity:.8}.opacity-90{opacity:.9}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-inner{--tw-shadow: inset 0 2px 4px 0 rgb(0 0 0 / .05);--tw-shadow-colored: inset 0 2px 4px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-lg{--tw-shadow: 0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1);--tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[var\\(--ha-shadow\\)\\]{--tw-shadow-color: var(--ha-shadow);--tw-shadow: var(--tw-shadow-colored)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.ring{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(3px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-0{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(0px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-2{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-ha-card{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-card) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-100{transition-duration:.1s}.duration-150{transition-duration:.15s}.duration-300{transition-duration:.3s}.ease-in-out{transition-timing-function:cubic-bezier(.4,0,.2,1)}@keyframes enter{0%{opacity:var(--tw-enter-opacity, 1);transform:translate3d(var(--tw-enter-translate-x, 0),var(--tw-enter-translate-y, 0),0) scale3d(var(--tw-enter-scale, 1),var(--tw-enter-scale, 1),var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity, 1);transform:translate3d(var(--tw-exit-translate-x, 0),var(--tw-exit-translate-y, 0),0) scale3d(var(--tw-exit-scale, 1),var(--tw-exit-scale, 1),var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))}}.animate-in{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.fade-in{--tw-enter-opacity: 0}.zoom-in-95{--tw-enter-scale: .95}.duration-100{animation-duration:.1s}.duration-150{animation-duration:.15s}.duration-300{animation-duration:.3s}.ease-in-out{animation-timing-function:cubic-bezier(.4,0,.2,1)}.running{animation-play-state:running}.paused{animation-play-state:paused}.\\[column-gap\\:40px\\]{-moz-column-gap:40px;column-gap:40px}.\\[column-width\\:340px\\]{-moz-column-width:340px;column-width:340px}.\\[contain-intrinsic-size\\:auto_15px\\]{contain-intrinsic-size:auto 15px}.\\[contain\\:layout_paint_style\\]{contain:layout paint style}.\\[content-visibility\\:auto\\]{content-visibility:auto}.\\[scrollbar-width\\:none\\]{scrollbar-width:none}:host{display:block;box-sizing:border-box}:host(openhvac-panel){display:flex;flex-direction:column;width:100%;height:100%;height:100dvh;overflow:hidden;box-sizing:border-box}:host(openhvac-card){display:block;width:100%;box-sizing:border-box}:host,:root,.ha-react-app-root,.ha-react-portal-root,.openhvac-scope,#ha-portal-root{--radius: var(--ha-card-border-radius, 12px);--ha-bg: var(--primary-background-color, #fafafa);--ha-card: var(--card-background-color, var(--ha-card-background, #ffffff));--ha-card-subtle: var(--secondary-background-color, #e5e5e5);--ha-card-border: var(--ha-card-border-color, var(--divider-color, rgba(0, 0, 0, .12)));--ha-divider: var(--divider-color, rgba(0, 0, 0, .12));--ha-primary: var(--primary-color, #03a9f4);--ha-brand: #0ea5e9;--ha-text-primary: var(--primary-text-color, #212121);--ha-text-secondary: var(--secondary-text-color, #727272);--ha-header-bg: var(--app-header-background-color, var(--ha-primary));--ha-header-text: var(--app-header-text-color, var(--text-primary-color, #ffffff));--ha-shadow: var(--ha-card-box-shadow, none);--oh-ok: var(--success-color, #43a047);--oh-warn: var(--warning-color, #ffa600);--oh-fault: var(--error-color, #db4437);--oh-info: var(--info-color, #039be5);--ha-success: var(--oh-ok);--ha-warning: var(--oh-warn);--ha-error: var(--oh-fault);font-size:14px;line-height:1.5;--oh-font: Roboto, "Noto", -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Arial, sans-serif;font-family:var(--oh-font);color:var(--ha-text-primary);background-color:var(--ha-bg);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.ha-react-app-root{width:100%;min-height:100%;box-sizing:border-box}:host(openhvac-panel) .ha-react-app-root{height:100%;display:flex;flex-direction:column;overflow:hidden}*,*:before,*:after{box-sizing:border-box}:host,.ha-react-app-root,main{scrollbar-width:thin;scrollbar-color:var(--ha-divider) transparent}.font-terminal{font-family:ui-monospace,SFMono-Regular,SF Mono,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:"liga" 0,"calt" 0;letter-spacing:-.01em}::-webkit-scrollbar{width:8px;height:8px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:var(--ha-divider);border-radius:4px}::-webkit-scrollbar-thumb:hover{background:var(--ha-text-secondary)}.prose-ha{color:var(--ha-text-primary);line-height:1.6}.prose-ha h1{font-size:.95rem;font-weight:700;color:var(--ha-text-primary);margin-bottom:.5rem}.prose-ha h2{font-size:.85rem;font-weight:700;color:var(--ha-primary);margin-top:.75rem;margin-bottom:.35rem}.prose-ha h3{font-size:.8rem;font-weight:600;color:var(--ha-text-primary);margin-top:.5rem;margin-bottom:.25rem}.prose-ha p{margin-bottom:.5rem;color:var(--ha-text-secondary);font-size:.75rem}.prose-ha ul{list-style-type:disc;padding-left:1.25rem;margin-bottom:.5rem;display:flex;flex-direction:column;gap:.25rem}.prose-ha li{font-size:.75rem;color:var(--ha-text-secondary)}.prose-ha code{padding:.15rem .35rem;border-radius:.25rem;background:var(--ha-card-subtle);color:var(--oh-warn);font-family:monospace;font-size:.75rem}.prose-ha pre{padding:.75rem;border-radius:.5rem;background:var(--ha-card-subtle);border:1px solid var(--ha-card-border);overflow-x:auto;margin:.5rem 0;font-family:monospace;font-size:.75rem}.prose-ha a{color:var(--ha-primary);text-decoration:underline}.prose-ha strong{color:var(--ha-text-primary);font-weight:600}[data-device-offline=true] button:not(.allow-offline),[data-device-offline=true] [role=button]:not(.allow-offline),[data-device-offline=true] input,[data-device-offline=true] select{pointer-events:none;opacity:.5}@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.01ms!important;transition-duration:.01ms!important}}@keyframes presence-ring{0%{box-shadow:0 0 color-mix(in srgb,currentColor 55%,transparent)}70%{box-shadow:0 0 0 7px transparent}to{box-shadow:0 0 0 0 transparent}}.presence-dot[data-pulse=slow]{animation:presence-ring 2.4s ease-out infinite}.presence-dot[data-pulse=fast]{animation:presence-ring 1s ease-out infinite}[data-resizing=true]{box-shadow:none!important;-webkit-user-select:none;-moz-user-select:none;user-select:none}[data-resizing=true] *:not([data-edge]){pointer-events:none;transition:none!important}.placeholder\\:text-ha-muted::-moz-placeholder{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.placeholder\\:text-ha-muted::placeholder{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.placeholder\\:text-ha-muted\\/60::-moz-placeholder{color:color-mix(in srgb,var(--ha-text-secondary) 60%,transparent)}.placeholder\\:text-ha-muted\\/60::placeholder{color:color-mix(in srgb,var(--ha-text-secondary) 60%,transparent)}.hover\\:border-ha-border\\/80:hover{border-color:color-mix(in srgb,var(--ha-card-border) 80%,transparent)}.hover\\:border-ha-primary:hover{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.hover\\:border-ha-primary\\/60:hover{border-color:color-mix(in srgb,var(--ha-primary) 60%,transparent)}.hover\\:bg-\\[color-mix\\(in_srgb\\,currentColor_12\\%\\,transparent\\)\\]:hover{background-color:color-mix(in srgb,currentColor 12%,transparent)}.hover\\:bg-destructive\\/80:hover{background-color:color-mix(in srgb,var(--oh-fault) 80%,transparent)}.hover\\:bg-destructive\\/90:hover{background-color:color-mix(in srgb,var(--oh-fault) 90%,transparent)}.hover\\:bg-fault\\/30:hover{background-color:color-mix(in srgb,var(--oh-fault) 30%,transparent)}.hover\\:bg-fault\\/90:hover{background-color:color-mix(in srgb,var(--oh-fault) 90%,transparent)}.hover\\:bg-ha-border:hover{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.hover\\:bg-ha-border\\/60:hover{background-color:color-mix(in srgb,var(--ha-card-border) 60%,transparent)}.hover\\:bg-ha-card-subtle:hover{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-subtle) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.hover\\:bg-ha-card-subtle\\/40:hover{background-color:color-mix(in srgb,var(--ha-card-subtle) 40%,transparent)}.hover\\:bg-ha-card-subtle\\/50:hover{background-color:color-mix(in srgb,var(--ha-card-subtle) 50%,transparent)}.hover\\:bg-info\\/90:hover{background-color:color-mix(in srgb,var(--oh-info) 90%,transparent)}.hover\\:bg-ok:hover{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-ok) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.hover\\:bg-primary\\/80:hover{background-color:color-mix(in srgb,var(--ha-primary) 80%,transparent)}.hover\\:bg-primary\\/90:hover{background-color:color-mix(in srgb,var(--ha-primary) 90%,transparent)}.hover\\:bg-secondary\\/80:hover{background-color:color-mix(in srgb,var(--ha-card-subtle) 80%,transparent)}.hover\\:bg-warn\\/90:hover{background-color:color-mix(in srgb,var(--oh-warn) 90%,transparent)}.hover\\:text-fault:hover{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-fault) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.hover\\:text-ha-text:hover{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.hover\\:text-info:hover{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-info) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:opacity-90:hover{opacity:.9}.focus\\:border-ha-primary:focus{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-1:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-ha-primary:focus{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus\\:ring-ha-primary\\/30:focus{--tw-ring-color: color-mix(in srgb, var(--ha-primary) 30% , transparent)}.focus\\:ring-info:focus{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--oh-info) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus\\:ring-ring:focus{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-1:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-2:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ha-primary:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus-visible\\:ring-offset-1:focus-visible{--tw-ring-offset-width: 1px}.focus-visible\\:ring-offset-ha-card:focus-visible{--tw-ring-offset-color: color-mix(in srgb, var(--ha-card) 100% , transparent)}.active\\:bg-fault\\/40:active{background-color:color-mix(in srgb,var(--oh-fault) 40%,transparent)}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-default:disabled{cursor:default}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-40:disabled{opacity:.4}.disabled\\:opacity-50:disabled{opacity:.5}.disabled\\:opacity-60:disabled{opacity:.6}.disabled\\:hover\\:border-ha-border:hover:disabled{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.disabled\\:hover\\:bg-transparent:hover:disabled{background-color:transparent}@media(min-width:640px){.sm\\:right-4{right:1rem}.sm\\:top-4{top:1rem}.sm\\:mt-0{margin-top:0}.sm\\:line-clamp-none{overflow:visible;display:block;-webkit-box-orient:horizontal;-webkit-line-clamp:none}.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:h-10{height:2.5rem}.sm\\:h-8{height:2rem}.sm\\:max-h-\\[56vh\\]{max-height:56vh}.sm\\:max-h-\\[calc\\(100dvh-3rem\\)\\]{max-height:calc(100dvh - 3rem)}.sm\\:max-h-\\[calc\\(100vh-3rem\\)\\]{max-height:calc(100vh - 3rem)}.sm\\:min-h-\\[360px\\]{min-height:360px}.sm\\:w-10{width:2.5rem}.sm\\:min-w-\\[200px\\]{min-width:200px}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:gap-1\\.5{gap:.375rem}.sm\\:gap-2{gap:.5rem}.sm\\:gap-3{gap:.75rem}.sm\\:gap-4{gap:1rem}.sm\\:space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:self-center{align-self:center}.sm\\:rounded-xl{border-radius:.75rem}.sm\\:p-3{padding:.75rem}.sm\\:p-4{padding:1rem}.sm\\:p-6{padding:1.5rem}.sm\\:p-\\[18px\\]{padding:18px}.sm\\:px-2\\.5{padding-left:.625rem;padding-right:.625rem}.sm\\:px-4{padding-left:1rem;padding-right:1rem}.sm\\:py-16{padding-top:4rem;padding-bottom:4rem}.sm\\:py-3\\.5{padding-top:.875rem;padding-bottom:.875rem}.sm\\:pb-4{padding-bottom:1rem}.sm\\:pr-4{padding-right:1rem}.sm\\:pt-3{padding-top:.75rem}.sm\\:text-left{text-align:left}.sm\\:text-\\[12px\\]{font-size:12px}.sm\\:text-base{font-size:16px;line-height:24px}.sm\\:text-sm{font-size:14px;line-height:20px}.sm\\:text-xs{font-size:12px;line-height:16px}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:p-6{padding:1.5rem}}@media(min-width:1024px){.lg\\:inline{display:inline}}.\\[\\&\\:\\:-webkit-scrollbar\\]\\:hidden::-webkit-scrollbar{display:none}', bc = Kn({
  component: fc,
  styles: gc,
  onHassChange: (e) => N.getState().setHass(e)
});
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", bc);
} catch {
}
export {
  Yn as HassErrorBoundary,
  bc as OpenHVACPanel,
  hr as PortalContext,
  Zn as PortalProvider,
  Gn as adoptStylesheet,
  qn as createAdoptedStylesheet,
  Kn as createHassElement,
  Wn as usePortalContainer
};
