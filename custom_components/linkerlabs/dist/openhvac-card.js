var x, Lt, K, Fe, _e, zt, fe, Ht, Ze, Te, Vt, Ne = Symbol.for("pv"), xe = {}, ve = [], Mr = /^m(i|n|o|s|text|space)$/, Ce = Array.isArray, Se = ve.slice, Q = Object.assign;
function ee(e) {
  e && e.parentNode && e.remove();
}
function Z(e, t, r) {
  var n, s, o, i = {}, l = arguments.length;
  for (o in t) o == "key" ? n = t[o] : o == "ref" && typeof e != "function" ? s = t[o] : i[o] = t[o];
  return l > 2 && (i.children = l > 3 ? Se.call(arguments, 2) : r), te(e, i, n, s, null);
}
function Ar(e, t, r) {
  var n, s, o, i = Q({}, e.props), l = arguments.length;
  for (o in t) o == "key" ? n = t[o] : o == "ref" && typeof e.type != "function" ? s = t[o] : i[o] = t[o];
  return l > 2 && (i.children = l > 3 ? Se.call(arguments, 2) : r), te(e.type, i, n !== void 0 ? n : e.key, s !== void 0 ? s : e.ref, null);
}
function te(e, t, r, n, s) {
  var o = { type: e, props: t, key: r, ref: n, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: Ne, __v: s || ++Lt, __i: -1, __u: 0 };
  return !s && x.vnode && x.vnode(o), o;
}
function Lr() {
  return { current: null };
}
function V(e) {
  return e.children;
}
function I(e, t) {
  this.props = e, this.context = t, this.__g = 0;
}
function X(e, t) {
  if (t == null) return e.__ && X(e.__, e.__i + 1);
  for (var r; t < e.__k.length; t++) if ((r = e.__k[t]) && r.__e) return r.__e;
  return typeof e.type != "function" || e.props.__P ? null : X(e);
}
function zr(e) {
  var t, r = e.__v, n = r.__e, s = [], o = [], i = e.__P;
  i && ((t = Q({ constructor: Ne }, r)).__v = r.__v + 1, x.vnode && x.vnode(t), Ge(i, t, r, e.__n, i.namespaceURI, 32 & r.__u ? [n] : null, s, n || X(r), 32 & r.__u, o), t.__v = r.__v, t.__.__k[t.__i] = t, jt(s, t, o), r.__ = r.__e = null, t.__e != n && Pt(t));
}
function Pt(e) {
  if ((e = e.__) && e.__c && !e.props.__P) return e.__e = null, e.__k.some(function(t) {
    return t && (e.__e = t.__e);
  }), Pt(e);
}
function Ee(e) {
  (8 & e.__g || (e.__g |= 8, K.push(e), _e++)) && Fe == x.debounceRendering || ((Fe = x.debounceRendering) || queueMicrotask)(Rt);
}
function Rt() {
  try {
    for (var e, t = 1; K.length; ) K.length > t && K.sort(zt), e = K.shift(), t = K.length, 8 & e.__g && zr(e);
  } finally {
    (_e = K.length) && (Fe || queueMicrotask)(Rt);
  }
}
function Ft(e, t, r, n, s, o, i, l, d, u, m) {
  var p, h, c, f, v, _, y = n.__k || ve, b = t.length;
  for (d = Hr(r, t, y, d, b), p = 0; p < b; p++) (c = r.__k[p]) != null && (h = ~c.__i && y[c.__i] || xe, c.__i = p, _ = Ge(e, c, h, s, o, i, l, d, u, m), f = c.__e, (h.ref != c.ref || 8 & h.__u) && (h.ref && Ke(h.ref, null, c, h), c.ref && m.push(c.ref, c.__c || f, c)), v = v || f, 4 & c.__u ? (d = Tt(c, d, e, !h.__v), h.__e && (h.__e = null)) : typeof c.type == "function" && _ !== void 0 ? d = _ : f && (d = f.nextSibling), c.__u &= -21);
  return r.__e = v, d;
}
function Hr(e, t, r, n, s) {
  var o, i, l, d, u, m, p, h, c, f = r.length, v = f, _ = 0, y = 0, b = e.__k = Array(s);
  for (o = 0; o < s; o++) (i = t[o]) != null && typeof i != "boolean" && typeof i != "function" ? (typeof i != "object" || i.constructor === String ? i = b[o] = te(null, i) : Ce(i) ? i = b[o] = te(V, { children: i }) : i.constructor === Ne && i.__b ? i = b[o] = te(i.type, i.props, i.key, i.ref, i.__v) : b[o] = i, d = o + _, i.__ = e, i.__b = e.__b + 1, l = null, ~(u = i.__i = Vr(i, r, d, v)) && (v--, (l = r[u]) && (l.__u |= 2)), l && l.__v ? (i.__u |= 16, u == d - 1 ? _-- : u == d + 1 ? _++ : u != d && (u > d ? _-- : _++, y = 1)) : (~u || (s > f ? _-- : s < f && _++), typeof i.type != "function" && (i.__u |= 4))) : b[o] = null;
  if (y) {
    for (m = [], p = [], o = 0; o < s; o++) if ((i = b[o]) && 16 & i.__u) {
      for (_ = 0, h = m.length; _ < h; ) m[c = _ + h >> 1] < i.__i ? _ = c + 1 : h = c;
      m[_] = i.__i, p[o] = _ + 1;
    }
    for (_ = m.length; o--; ) p[o] && (p[o] == _ ? _-- : b[o].__u |= 4);
  }
  if (v) for (o = 0; o < f; o++) !(l = r[o]) || 2 & l.__u || (l.__e == n && (n = X(l)), Qe(l, l));
  return n;
}
function Tt(e, t, r, n) {
  var s, o, i, l;
  if (typeof e.type == "function") {
    if (e.props.__P) return t;
    if (s = e.__k) for (o = 0; o < s.length; o++) s[o] && (s[o].__ = e, t = Tt(s[o], t, r, !1));
    return t;
  }
  for (t && !t.parentNode && (t = X(e)) && !t.parentNode && (t = null), i = e.__e, l = t; l && l.nodeType == 8; ) l = l.nextSibling;
  for (i != l && (!n && r.moveBefore && i.parentNode ? r.moveBefore(i, t) : r.insertBefore(i, t || null)), t = i; (t = t && t.nextSibling) && t.nodeType == 8 && !t.data.startsWith("$s"); ) ;
  return t;
}
function re(e, t) {
  return t = t || [], e != null && typeof e != "boolean" && (Ce(e) ? e.some(function(r) {
    re(r, t);
  }) : t.push(e)), t;
}
function Vr(e, t, r, n) {
  var s, o = e.key, i = e.type, l = t[r], d = l && !(2 & l.__u);
  if (l === null && o == null || d && o == l.key && i == l.type) return r;
  if (n > (d ? 1 : 0)) {
    for (s = r - 1; s >= 0; s--) if ((l = t[s]) && !(2 & l.__u) && o == l.key && i == l.type) return s;
    for (s = r + 1; s < t.length; s++) if ((l = t[s]) && !(2 & l.__u) && o == l.key && i == l.type) return s;
  }
  return -1;
}
function st(e, t, r) {
  r == null && (r = ""), t[0] == "-" ? e.setProperty(t, r) : e[t] = r;
}
function pe(e, t, r, n, s) {
  var o, i;
  if (t == "style") if (typeof r == "string") e.style.cssText = r;
  else {
    if (typeof n == "string" && (e.style.cssText = n = ""), n) for (t in n) r && t in r || st(e.style, t);
    if (r) for (t in r) n && r[t] == n[t] || st(e.style, t, r[t]);
  }
  else if (t[0] == "o" && t[1] == "n") typeof r != "function" && (r = null), typeof n != "function" && (n = null), (e.__e || (e.__e = {}))[t] = r, r && n || (i = Te[t] || (Te[t] = Pr(t)), (e.__a || (e.__a = {}))[t] = Ze, o = t != (t = t.replace(Ht, "$1")), (t = t.slice(2))[0] < "a" && (t = t.toLowerCase()), r ? e.addEventListener(t, i, o) : e.removeEventListener(t, i, o));
  else {
    if (s == "http://www.w3.org/2000/svg") t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
    else if (t != "width" && t != "height" && t != "href" && t != "list" && t != "form" && t != "tabIndex" && t != "download" && t != "rowSpan" && t != "colSpan" && t != "role" && t != "popover" && t in e) try {
      return void (e[t] = r ?? "");
    } catch {
    }
    if (typeof r == "function") return;
    r == null || r === !1 && t[4] != "-" ? e.removeAttribute(t) : e.setAttribute(t, t == "popover" && r == 1 ? "" : r);
  }
}
function Pr(e) {
  return function(t) {
    var r = this.__e;
    if (r) {
      if (r = r[e], t[fe] == null) t[fe] = Ze++;
      else if (t[fe] < this.__a[e]) return;
      return r(x.event ? x.event(t) : t);
    }
  };
}
function Ge(e, t, r, n, s, o, i, l, d, u) {
  var m, p, h, c, f, v, _, y, b, $, k, U, j, M, P, F, g, S, w = t.type;
  if (t.constructor !== Ne) return null;
  128 & r.__u && (d = 32 & r.__u, m = r.__c.__z) && (t.__u |= d, p = o = [], m.nodeType == 8 ? l = ge(m, o) : o.push(m), l = o[0] || l), (m = x.__b) && m(t);
  e: if (typeof w == "function") {
    h = i.length;
    try {
      if (y = t.props, b = (m = w.prototype) && m.render, $ = (m = w.contextType) && n[m.__c], k = m ? $ ? $.props.value : m.__ : n, (c = r.__c) ? (t.__c = c, 2 & c.__g && (c.__g |= 1)) : (b ? t.__c = c = new w(y, k) : (t.__c = c = new I(y, k), c.constructor = w, c.render = Fr), $ && $.sub(c), c.state || (c.state = {}), c.__n = n, c.__g |= 8, c.__h = [], c.__k = []), b && (c.__s || (c.__s = c.state), w.getDerivedStateFromProps && (c.__s == c.state && (c.__s = Q({}, c.__s)), Q(c.__s, w.getDerivedStateFromProps(y, c.__s)))), f = c.props, v = c.state, c.__v = t, r.__c) {
        if (y !== f && b && !w.getDerivedStateFromProps && c.componentWillReceiveProps && c.componentWillReceiveProps(y, k), t.__v == r.__v && !(8 & c.__g) || !(4 & c.__g) && c.shouldComponentUpdate && c.shouldComponentUpdate(y, c.__s, k) === !1) {
          t.__v != r.__v && (c.props = y, c.state = c.__s, c.__g &= -9), t.__e = r.__e, t.__k = r.__k, t.__k.some(function(L) {
            L && (L.__ = t);
          }), ve.push.apply(c.__h, c.__k), c.__k = [], c.__h.length && i.push(c), l = X(r);
          break e;
        }
        c.componentWillUpdate && c.componentWillUpdate(y, c.__s, k), b && c.componentDidUpdate && c.__h.push(function() {
          c.componentDidUpdate(f, v, _);
        });
      } else b && !w.getDerivedStateFromProps && c.componentWillMount && c.componentWillMount(), b && c.componentDidMount && c.__h.push(c.componentDidMount);
      c.context = k, c.props = y, c.__P = e, c.__g &= -5, U = x.__r, j = b ? 25 : 0;
      do
        c.__g &= -9, U && U(t), m = c.render(c.props, c.state = c.__s, c.context);
      while (8 & c.__g && ++j < 25);
      b && (ve.push.apply(c.__h, c.__k), c.__k = []), c.state = c.__s, c.getChildContext && (n = Q({}, n, c.getChildContext())), b && r.__c && c.getSnapshotBeforeUpdate && (_ = c.getSnapshotBeforeUpdate(f, v)), M = m && m.type === V && m.key == null ? m.props.children : m, y.__P && (m = l, s = (e = y.__P).namespaceURI, d = o = null, r.props && r.props.__P != e && (r.__k.some(function(L) {
        L && Qe(L, L);
      }), r.__k = null), l = r.__k ? X(r, 0) : null), l = Ft(e, Ce(M) ? M : [M], t, r, n, s, o, i, l, d, u), y.__P && (t.__e = null, l = m), t.__u &= -161, p && p.some(ee), c.__h.length && i.push(c), 1 & c.__g && (c.__g &= -4);
    } catch (L) {
      if (i.length = h, t.__v = null, d || o) if (L && L.then) {
        if (t.__u |= 128 | d, o) {
          for (~(g = o.indexOf(l || void 0)) || (g = o.length); (S = o[g - 1]) && S.nodeType == 8; ) g--;
          for (; g < o.length; g++) if (S = o[g]) if (o[g] = null, P) {
            if (S == F) break;
          } else {
            if (S.nodeType != 8) break;
            S.data.startsWith("$s") && (F = ge(P = S));
          }
        }
        if (!P) {
          for (; l && l.nodeType == 8 && l.nextSibling; ) l = l.nextSibling;
          P = l;
        }
        (m = ge(P = t.__c.__z || (t.__c.__z = P))) ? (t.__e = P, l = m) : t.__e = l, l = l && l.nextSibling;
      } else o && o.some(ee);
      else t.__e = r.__e;
      t.__k || (t.__k = r.__k || []), L && L.then || Et(t), x.__e(L, t, r);
    }
  } else l = t.__e = Rr(r.__e, t, r, n, s, o, i, d, u, e);
  return (m = x.diffed) && m(t), l;
}
function ge(e, t) {
  if (e && e.nodeType == 8 && e.data.startsWith("$s")) for (var r = 1; e = e.nextSibling; ) {
    if (e.nodeType == 8) {
      if (e.data.startsWith("$s")) r++;
      else if (e.data.startsWith("/$s") && !--r) return e;
    }
    t && t.push(e);
  }
}
function Et(e) {
  e && (e.__c && (e.__c.__g |= 4), e.__k && e.__k.some(Et));
}
function jt(e, t, r) {
  for (var n = 0; n < r.length; ) Ke(r[n++], r[n++], r[n++]);
  x.__c && x.__c(t, e), e.some(function(s) {
    try {
      e = s.__h, s.__h = [], e.some(function(o) {
        o.call(s);
      });
    } catch (o) {
      x.__e(o, s.__v);
    }
  });
}
function Rr(e, t, r, n, s, o, i, l, d, u) {
  var m, p, h, c, f, v, _, y, b = r.props || xe, $ = t.props, k = t.type;
  if (k == "svg" ? s = "http://www.w3.org/2000/svg" : k == "math" ? s = "http://www.w3.org/1998/Math/MathML" : s || (s = "http://www.w3.org/1999/xhtml"), o) {
    for (m = 0; m < o.length; m++) if ((f = o[m]) && (k ? f.localName == k : f.nodeType == 3)) {
      e = f, o[m] = null;
      break;
    }
  }
  if (!e) {
    if (y = u.ownerDocument || document, !k) return y.createTextNode($);
    e = y.createElementNS(s, k, $.is ? $ : u), l && (x.__m && x.__m(t, o), l = !1), o = null;
  }
  if (k) {
    if (u = k == "template" && e.content || e, o = k == "textarea" && $.defaultValue != null ? null : o && Se.call(u.childNodes), !l && o) for (b = {}, m = 0; m < e.attributes.length; m++) b[(f = e.attributes[m]).name] = f.value;
    for (m in b) f = b[m], m == "dangerouslySetInnerHTML" ? h = f : m == "children" || m in $ || m == "value" && "defaultValue" in $ || m == "checked" && "defaultChecked" in $ || pe(e, m, null, f, s);
    for (m in $) f = $[m], m == "children" ? c = f : m == "dangerouslySetInnerHTML" ? p = f : m == "value" ? v = f : m == "checked" ? _ = f : l && typeof f != "function" || b[m] === f || pe(e, m, f, b[m], s);
    p ? (l || h && (p.__html == h.__html || p.__html == e.innerHTML) || (e.innerHTML = p.__html), t.__k = []) : (h && (e.textContent = ""), (k == "foreignObject" || s == "http://www.w3.org/1998/Math/MathML" && Mr.test(k)) && (s = "http://www.w3.org/1999/xhtml"), Ft(u, Ce(c) ? c : [c], t, r, n, s, o, i, o ? o[0] : r.__k && X(r, 0), l, d), o && o.some(ee)), l && k != "textarea" || (m = "value", k == "progress" && v == null ? e.removeAttribute(m) : v == null || v === e[m] && (k != "progress" || v) || pe(e, m, v, b[m], s), m = "checked", _ != null && _ != e[m] && pe(e, m, _, b[m], s));
  } else b === $ || l && e.data == $ || (e.data = $);
  return e;
}
function Ke(e, t, r, n) {
  try {
    typeof e == "function" ? t ? t.__x = e(t) || 1 : n && (n = n.__c || n.__e) && (t = n.__x) && (n.__x = null, typeof t == "function" ? t() : e(null)) : e.current = t;
  } catch (s) {
    x.__e(s, r);
  }
}
function Qe(e, t, r) {
  var n, s, o, i;
  if (x.unmount && x.unmount(e), !(n = e.ref) || n.current && n.current != e.__e || Ke(n, null, t, e), n = e.__c) {
    if (n.componentWillUnmount) try {
      n.componentWillUnmount();
    } catch (l) {
      x.__e(l, t);
    }
    n.__P = n.__n = null;
  }
  if (n = e.__k) for (i = 0; i < n.length; i++) n[i] && Qe(n[i], t, typeof e.type != "function" || r && !e.props.__P);
  !r && (n = e.__c) && (n = n.__z) && (s = ge(n, o = [])) && (n == e.__e && o.some(ee), ee(s), ee(n)), r || ee(e.__e), e.__e = e.__c = e.__ = null;
}
function Fr(e, t, r) {
  return this.constructor(e, r);
}
function Xe(e, t) {
  var r, n, s, o;
  x.__ && x.__(e, t), t.nodeType == 9 && (t = t.documentElement), n = (r = e && 32 & e.__u) ? null : t.__k, t.__k = te(V, { children: [e] }), s = [], o = [], Ge(t, t.__k, n || xe, xe, t.namespaceURI, n ? null : t.firstChild ? Se.call(t.childNodes) : null, s, n ? n.__e : t.firstChild, r, o), jt(s, t.__k, o), t.__k.props.children = null;
}
function Tr(e, t) {
  e && typeof e == "object" && (e.__u |= 32), Xe(e, t);
}
function $e(e) {
  function t(r) {
    var n, s;
    return this.getChildContext || (n = /* @__PURE__ */ new Set(), (s = {})[t.__c] = this, this.getChildContext = function() {
      return s;
    }, this.shouldComponentUpdate = function(o) {
      this.props.value != o.value && n.forEach(function(i) {
        i.__g |= 4, Ee(i);
      });
    }, this.sub = function(o) {
      n.add(o);
      var i = o.componentWillUnmount;
      o.componentWillUnmount = function() {
        n.delete(o), i && i.call(o);
      };
    }), r.children;
  }
  return t.__c = "__cC" + Vt++, t.__ = e, t.Provider = (t.Consumer = function(r, n) {
    return r.children(n);
  }).contextType = t, t;
}
function Er(e) {
  return e.children;
}
function jr(e, t) {
  return te(Er, { __P: t, children: e });
}
x = { __e: function(e, t, r, n) {
  for (var s, o, i; t = t.__; ) if ((s = t.__c) && !(1 & s.__g)) {
    s.__g |= 4;
    try {
      if ((i = (o = s.constructor) && o.getDerivedStateFromError) && s.setState(o.getDerivedStateFromError(e)), s.componentDidCatch && (s.componentDidCatch(e, n || {}), i = 1), i && 8 & s.__g) return void (s.__g |= 2);
    } catch (l) {
      e = l;
    }
  }
  throw _e = 0, e;
} }, Lt = 0, I.prototype.setState = function(e, t) {
  var r = this.__s;
  r && r != this.state || (r = this.__s = Q({}, this.state)), typeof e == "function" && (e = e(Q({}, r), this.props)), e && (Q(r, e), this.__v && (t && this.__k.push(t), Ee(this)));
}, I.prototype.forceUpdate = function(e) {
  this.__v && (this.__g |= 4, e && this.__h.push(e), Ee(this));
}, I.prototype.render = V, K = [], _e = 0, zt = function(e, t) {
  return e.__v.__b - t.__v.__b;
}, fe = Symbol(), Ht = /(PointerCapture)$|Capture$/i, Ze = 0, Te = {}, Vt = 0;
var Br = Symbol.for("pv"), Or = 0;
function a(e, t, r, n, s, o) {
  t || (t = {});
  var i, l, d = t;
  if ("ref" in d && typeof e != "function") for (l in d = {}, t) l == "ref" ? i = t[l] : d[l] = t[l];
  var u = { type: e, props: d, key: r, ref: i, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: Br, __v: --Or, __i: -1, __u: 0 };
  return x.vnode && x.vnode(u), u;
}
var Y, H, Pe, it, je = Object.is, oe = 0, Bt = [], Be = [], z = x, lt = z.__b, ct = z.__r, dt = z.diffed, ut = z.__c, mt = z.unmount, pt = z.__;
function se(e, t) {
  z.__h && z.__h(H, e, oe || t), oe = 0;
  var r = H.__H || (H.__H = { __: [], __h: [] });
  return e >= r.__.length && r.__.push({}), r.__[e];
}
function E(e) {
  return oe = 1, Ye(qt, e);
}
function Ye(e, t, r) {
  var n = se(Y++, 2);
  if (n.t = e, !n.__c && (n.__ = [r ? r(t) : qt(void 0, t), function(o) {
    var i = (n.__N || n.__)[0], l = n.t(i, o);
    je(i, l) || (n.__N = [l, n.__[1]], n.__c.setState({}));
  }], n.__c = H, !H.__f)) {
    H.__f = !0;
    var s = H.shouldComponentUpdate;
    H.shouldComponentUpdate = function(o, i, l) {
      var d = this.__H;
      if (!d) return !0;
      var u = !1, m = this.props != o;
      if (d.__.some(function(h) {
        h.__N && (u = !0, je(h.__[0], h.__N[0]) || (m = !0));
      }), s) {
        var p = s.call(this, o, i, l);
        return u ? p || m : p;
      }
      return !u || m;
    };
  }
  return n.__;
}
function q(e, t) {
  var r = se(Y++, 3);
  !z.__s && et(r.__H, t) && (r.__P = !0, r.__ = e, r.u = t, H.__H.__h.push(r));
}
function ue(e, t) {
  var r = se(Y++, 4);
  !z.__s && et(r.__H, t) && (r.__P = !1, r.__ = e, r.u = t, H.__h.push(r));
}
function ie(e) {
  return oe = 5, le(function() {
    return { current: e };
  }, []);
}
function Ot(e, t, r) {
  oe = 6, ue(function() {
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
function le(e, t) {
  var r = se(Y++, 7);
  return et(r.__H, t) && (r.__ = e(), r.__H = t), r.__;
}
function Je(e, t) {
  return oe = 8, le(function() {
    return e;
  }, t);
}
function G(e) {
  var t = H.context[e.__c], r = se(Y++, 9);
  return r.c = e, t ? (r.__ == null && (r.__ = !0, t.sub(H)), t.props.value) : e.__;
}
function Dt(e, t) {
  z.useDebugValue && z.useDebugValue(t ? t(e) : e);
}
function Ut() {
  var e = se(Y++, 11);
  if (!e.__) {
    for (var t = H.__v; !t.__m && t.__; ) t = t.__;
    var r = t.__m || (t.__m = [0, 0]);
    e.__ = "P" + r[0] + "-" + r[1]++;
  }
  return e.__;
}
function Dr() {
  var e;
  do {
    for (; e = Be.shift(); ) try {
      ce(e);
    } catch (r) {
      z.__e(r, { __: (e = e.__P) && e.__v });
    }
    for (; e = Bt.shift(); ) {
      var t = e.__H;
      if (e.__P && t) try {
        t.__h.some(ce), t.__h.some(Oe), t.__h = [];
      } catch (r) {
        t.__h = [], z.__e(r, e.__v);
      }
    }
  } while (Be.length);
}
z.__b = function(e) {
  H = null, lt && lt(e);
}, z.__ = function(e, t) {
  e && t.__k && t.__k.__m && (e.__m = t.__k.__m), pt && pt(e, t);
}, z.__r = function(e) {
  ct && ct(e), Y = 0;
  var t = (H = e.__c).__H;
  t && (Pe == H ? H.__h = [] : (t.__h.some(ce), t.__h.some(Oe), Y = 0), t.__h = [], t.__.some(function(r) {
    r.__N && (r.__ = r.__N), r.u = r.__N = void 0;
  })), Pe = H;
}, z.diffed = function(e) {
  dt && dt(e);
  var t = e.__c;
  t && t.__H && (t.__H.__h.length && ft(Bt.push(t)), t.__H.__.some(function(r) {
    r.u && (r.__H = r.u);
  })), Pe = H = null;
}, z.__c = function(e, t) {
  t.some(function(r) {
    try {
      r.__h.some(ce), r.__h = r.__h.filter(function(n) {
        return !n.__ || Oe(n);
      });
    } catch (n) {
      r.__h = [function() {
        throw n;
      }];
    }
  }), ut && ut(e, t);
}, z.unmount = function(e) {
  mt && mt(e);
  var t, r, n = e.__c;
  n && n.__H && (n.__H.__.some(function(s) {
    try {
      if (s.__P && s.__c) {
        if (r === void 0) {
          for (r = e.__; r && (!r.__c || !r.__c.__P); ) r = r.__;
          r = r && r.__c;
        }
        s.__P = r, ft(Be.push(s));
      } else ce(s);
    } catch (o) {
      t = o;
    }
  }), n.__H = void 0, t && z.__e(t, n.__v));
};
var ht = typeof requestAnimationFrame == "function";
function Ur(e) {
  var t, r = function() {
    clearTimeout(n), ht && cancelAnimationFrame(t), setTimeout(e);
  }, n = setTimeout(r, 35);
  ht && (t = requestAnimationFrame(r));
}
function ft(e) {
  e != 1 && it == z.requestAnimationFrame || ((it = z.requestAnimationFrame) || Ur)(Dr);
}
function ce(e) {
  var t = H, r = e.__c;
  typeof r == "function" && (e.__c = void 0, r()), H = t;
}
function Oe(e) {
  var t = H;
  e.__c = e.__(), H = t;
}
function et(e, t) {
  return !e || e.length != t.length || t.some(function(r, n) {
    return !je(r, e[n]);
  });
}
function qt(e, t) {
  return typeof t == "function" ? t(e) : t;
}
var gt = function(e, t, r) {
  return e == null ? null : re(re(e).map(t.bind(r)));
}, qr = { map: gt, forEach: gt, count: function(e) {
  return e ? re(e).length : 0;
}, only: function(e) {
  var t = re(e);
  if (t.length != 1) throw "Children.only";
  return t[0];
}, toArray: re }, ye = Object.assign;
function De(e, t) {
  for (var r in e) if (r != "__source" && e[r] !== t[r]) return !0;
  for (var n in t) if (n != "__source" && !(n in e)) return !0;
  return !1;
}
var Wr = /^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;
function Ir() {
  function e(t, r) {
    this.props = t, this.context = r;
  }
  return (e.prototype = new I()).isPureReactComponent = !0, e.prototype.shouldComponentUpdate = function(t, r) {
    return De(this.props, t) || De(this.state, r);
  }, e;
}
var Zr = /* @__PURE__ */ Ir(), Gr = Symbol.for("react.forward_ref");
function D(e) {
  function t(r) {
    var n = ye({}, r);
    return delete n.ref, e(n, r.ref || null);
  }
  return t.$$typeof = Gr, t.render = e, t.prototype.isReactComponent = !0, t.displayName = "ForwardRef(" + (e.displayName || e.name) + ")", t;
}
function Wt(e) {
  e();
}
function It(e) {
  return e;
}
function Zt() {
  return [!1, Wt];
}
var Gt = ue;
function Kr(e) {
  var t = ie(e);
  return t.current = e, function() {
    return t.current.apply(void 0, arguments);
  };
}
function Qr(e, t) {
  function r(s) {
    var o = this.props.ref;
    return o != s.ref && o && (typeof o == "function" ? o(null) : o.current = null), t ? !t(this.props, s) || o != s.ref : De(this.props, s);
  }
  function n(s) {
    return this.shouldComponentUpdate = r, Z(e, s);
  }
  return n.displayName = "Memo(" + (e.displayName || e.name) + ")", n.prototype.isReactComponent = !0, n.type = e, n;
}
function Kt(e, t) {
  var r = jr(e, t);
  return r.containerInfo = t, r;
}
var ae, be, bt, Qt = Symbol.for("react.element"), Xr = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, Yr = /[A-Z0-9]/g, Jr = typeof document < "u", Xt = /* @__PURE__ */ Jt(function(e, t, r) {
  var n = x.__s || be ? (r || t)() : t(), s = E({ t: { __: n, u: t } }), o = s[0].t, i = s[1];
  return ue(function() {
    o.__ = n, o.u = t, Re(o) && i({ t: o });
  }, [e, n, t]), q(function() {
    return Re(o) && i({ t: o }), e(function() {
      Re(o) && i({ t: o });
    });
  }, [e]), n;
});
function Re(e) {
  try {
    return !Object.is(e.__, e.u());
  } catch {
    return !0;
  }
}
var ea = function(e) {
  return /fil|che|rad/.test(e);
};
function Yt(e, t, r) {
  return t.__k == null && (t.textContent = ""), Xe(e, t), typeof r == "function" && r(), e ? e.__c : null;
}
function ta(e, t, r) {
  return Tr(e, t), typeof r == "function" && r(), e ? e.__c : null;
}
I.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
  Object.defineProperty(I.prototype, e, { configurable: !0, get: function() {
    return this["UNSAFE_" + e];
  }, set: function(t) {
    Object.defineProperty(this, e, { configurable: !0, writable: !0, value: t });
  } });
});
var _t = x.event;
x.event = function(e) {
  return _t && (e = _t(e)), e.persist = function() {
  }, e.isPropagationStopped = function() {
    return this.cancelBubble;
  }, e.isDefaultPrevented = function() {
    return this.defaultPrevented;
  }, e.nativeEvent = e;
};
var ra = { configurable: !0, get: function() {
  return this.class;
} }, xt = x.vnode;
function Jt(e) {
  if (!bt) {
    bt = !0;
    var t = x.__r;
    x.__r = function(n) {
      t && t(n), 32 & n.__u && (be = n), ae = n.__c;
    };
    var r = x.diffed;
    x.diffed = function(n) {
      r && r(n), ae = null, be == n && (be = null);
    };
  }
  return e;
}
x.vnode = function(e) {
  if (typeof e.type == "string") (function(n) {
    var s = n.props, o = n.type, i = {}, l = o.indexOf("-") == -1;
    for (var d in s) {
      var u = s[d];
      if (!(d == "value" && "defaultValue" in s && u == null || Jr && d == "children" && o == "noscript" || d == "class" || d == "className")) {
        if (d == "style" && u && u.constructor == Object) {
          var m = void 0;
          for (var p in u) typeof u[p] != "number" || Wr.test(p) || (m || (m = u = ye({}, u)), u[p] += "px");
        } else if (d == "defaultValue" && "value" in s && s.value == null) d = "value";
        else if (d == "download" && u === !0) u = "";
        else if (d == "translate" && u === "no") u = !1;
        else if (d[0] == "o" && d[1] == "n") {
          var h = d.toLowerCase();
          h == "ondoubleclick" ? d = "ondblclick" : h != "onchange" || o != "input" && o != "textarea" || ea(s.type) ? h == "onfocus" ? d = "onfocusin" : h == "onblur" && (d = "onfocusout") : h = d = "oninput", h == "oninput" && i[d = h] && (d = "oninputCapture");
        } else l && Xr.test(d) ? d = d.replace(Yr, "-$&").toLowerCase() : u === null && (u = void 0);
        i[d] = u;
      }
    }
    if (o == "select") {
      var c = i.defaultValue != null ? i.defaultValue : i.multiple && Array.isArray(i.value) ? i.value : null;
      c != null && (i.value = re(s.children).forEach(function(f) {
        f.props.selected = i.multiple ? c.indexOf(f.props.value) != -1 : c == f.props.value;
      }));
    }
    s.class && !s.className ? (i.class = s.class, Object.defineProperty(i, "className", ra)) : s.className && (i.class = i.className = s.className), n.props = i;
  })(e);
  else if (typeof e.type == "function" && ("ref" in e.props && "prototype" in e.type && e.type.prototype.render && (e.ref = e.props.ref, delete e.props.ref), e.type.defaultProps)) {
    var t = ye({}, e.props);
    for (var r in e.type.defaultProps) t[r] === void 0 && (t[r] = e.type.defaultProps[r]);
    e.props = t;
  }
  e.ref && !("ref" in e.props) && Object.defineProperty(e.props, "ref", { value: e.ref, configurable: !0, writable: !0 }), e.$$typeof = Qt, xt && xt(e);
};
var er = /* @__PURE__ */ Jt(function(e) {
  if (e.then) {
    if (e.status == "fulfilled") return e.value;
    throw e.status == "rejected" ? e.reason : (e.status || (e.status = "pending", e.then(function(n) {
      e.status = "fulfilled", e.value = n;
    }, function(n) {
      e.status = "rejected", e.reason = n;
    })), e);
  }
  var t = e.__c, r = ae.__n[t];
  return r ? (ae[t] || (ae[t] = !0, r.sub(ae)), r.props.value) : e.__;
}), aa = { ReactCurrentDispatcher: { current: { readContext: er, useCallback: Je, useContext: G, useDebugValue: Dt, useDeferredValue: It, useEffect: q, useId: Ut, useImperativeHandle: Ot, useInsertionEffect: Gt, useLayoutEffect: ue, useMemo: le, useReducer: Ye, useRef: ie, useState: E, useSyncExternalStore: Xt, useTransition: Zt } } }, na = Symbol.for("pv");
function tr(e, t, r) {
  if (e) {
    var n = e.__c && e.__c.__H;
    n && (n.__.forEach(function(s) {
      s.__P != null && (typeof s.__c == "function" && s.__c(), s.__c = s.__H = void 0);
    }), n.__h = e.__c.__h = []), typeof e.type == "string" && (e.__u |= 8), (e = ye({ constructor: na }, e)).__c != null && (e.__c.__P == r && (e.__c.__P = t), e.__c.__g |= 4, e.__c = e.ref = null), e.__k = e.__k && e.__k.map(function(s) {
      return tr(s, t, r);
    });
  }
  return e;
}
function rr(e, t, r) {
  return e && r && (e.__v = null, e.__k = e.__k && e.__k.map(function(n) {
    return rr(n, t, r);
  }), e.__c && e.__c.__P == t && (e.__e && r.appendChild(e.__e), e.__c.__g |= 4, e.__c.__P = r)), e;
}
function oa() {
  function e() {
    this.__u = 0, this.i = null, this.__b = null;
  }
  return (function() {
    var t = x.__e;
    x.__e = function(n, s, o, i) {
      if (n && n.then) {
        for (var l, d = s; d = d.__; ) if ((l = d.__c) && l.__c) return o && !o.__c && (s.__c.__H = void 0), l.__c(n, s);
      }
      t(n, s, o, i);
    };
    var r = x.unmount;
    x.unmount = function(n) {
      var s = n.__c;
      s && s.__R && s.__R(), r && r(n);
    };
  })(), (e.prototype = new I()).__c = function(t, r) {
    var n = this, s = r.__c;
    this.i == null && (this.i = []), this.i.push(s);
    var o = !1, i = function() {
      !o && n.__P && (o = !0, s.__R = null, d());
    };
    s.__R = i;
    var l = s.__P;
    s.__P = null;
    var d = function() {
      if (!--n.__u) {
        if (n.state.__a) {
          var u = n.state.__a;
          n.__v.__k[0] = rr(u, u.__c.__P, u.__c.__O);
        }
        var m;
        for (n.setState({ __a: n.__b = null }); m = n.i.pop(); ) m.__P = l, m.forceUpdate();
      }
    };
    this.__u++ || 32 & r.__u || this.setState({ __a: this.__b = this.__v.__k[0] }), t.then(i, i);
  }, e.prototype.componentWillUnmount = function() {
    this.i = [], this.state.__a && (this.__v.__k[0] = this.state.__a);
  }, e.prototype.render = function(t, r) {
    if (this.__b) {
      if (this.__v.__k) {
        var n = document.createElement("div"), s = this.__v.__k[0].__c;
        this.__v.__k[0] = tr(this.__b, n, s.__O = s.__P);
      }
      this.__b = null;
    }
    return [Z(V, null, r.__a ? null : t.children), r.__a && Z(V, null, t.fallback)];
  }, e;
}
var sa = /* @__PURE__ */ oa();
function ia(e) {
  var t, r, n, s = null;
  function o(i) {
    if (t || (t = e()).then(function(l) {
      l && (s = l.default || l), n = !0;
    }, function(l) {
      r = l, n = !0;
    }), r) throw r;
    if (!n) throw t;
    return s ? Z(s, i) : null;
  }
  return o.displayName = "Lazy", o;
}
function la(e) {
  return Z.bind(null, e);
}
function we(e) {
  return !!e && e.$$typeof === Qt;
}
function ca(e) {
  return we(e) && e.type == V;
}
function da(e) {
  return !!e && typeof e.displayName == "string" && e.displayName.indexOf("Memo(") == 0;
}
function ua(e) {
  return we(e) ? Ar.apply(null, arguments) : e;
}
function ar(e) {
  return !!e.__k && (Xe(null, e), !0);
}
function ma(e) {
  return e && (e.__v && e.__v.__e || e.nodeType == 1 && e) || null;
}
var pa = function(e, t) {
  var r, n = x.debounceRendering;
  x.debounceRendering = function(o) {
    r = o;
  };
  try {
    var s = e(t);
    return r && r(), s;
  } finally {
    x.debounceRendering = n;
  }
};
function ha(e, t) {
  return e(t);
}
var de = { useState: E, useId: Ut, useReducer: Ye, useEffect: q, useLayoutEffect: ue, useInsertionEffect: Gt, useTransition: Zt, useDeferredValue: It, useSyncExternalStore: Xt, useEffectEvent: Kr, startTransition: Wt, useRef: ie, useImperativeHandle: Ot, useMemo: le, useCallback: Je, useContext: G, use: er, useDebugValue: Dt, version: "19.0.0", Children: qr, render: Yt, hydrate: ta, unmountComponentAtNode: ar, createPortal: Kt, createElement: Z, createContext: $e, createFactory: la, cloneElement: ua, createRef: Lr, Fragment: V, isValidElement: we, isElement: we, isFragment: ca, isMemo: da, findDOMNode: ma, Component: I, PureComponent: Zr, memo: Qr, forwardRef: D, flushSync: pa, unstable_batchedUpdates: ha, StrictMode: V, Suspense: sa, lazy: ia, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: aa };
function fa(e) {
  return {
    // eslint-disable-next-line
    render: function(t) {
      Yt(t, e);
    },
    // eslint-disable-next-line
    unmount: function() {
      ar(e);
    }
  };
}
const nr = $e(null);
function ga() {
  return G(nr) ?? void 0;
}
const ba = ({ container: e, children: t }) => /* @__PURE__ */ a(nr.Provider, { value: e, children: t });
class _a extends I {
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
function xa(e) {
  const t = new CSSStyleSheet();
  try {
    t.replaceSync(e);
  } catch (r) {
    console.warn("[HassBridge] Failed to construct CSSStyleSheet synchronously:", r);
  }
  return t;
}
function va(e, t, r) {
  if ("adoptedStyleSheets" in e && Array.isArray(e.adoptedStyleSheets))
    e.adoptedStyleSheets = [...e.adoptedStyleSheets, t];
  else {
    const n = document.createElement("style");
    n.textContent = r, e.appendChild(n);
  }
}
function or(e) {
  const { component: t, styles: r, onHassChange: n, cardSize: s = 4, getStubConfig: o } = e, i = xa(r);
  class l extends HTMLElement {
    constructor() {
      super(), this._shadowRoot = this.attachShadow({ mode: "open" }), va(this._shadowRoot, i, r), this._appContainer = document.createElement("div"), this._appContainer.className = "ha-react-app-root w-full min-h-full dark", this._portalContainer = document.createElement("div"), this._portalContainer.className = "ha-react-portal-root dark", this._shadowRoot.appendChild(this._appContainer), this._shadowRoot.appendChild(this._portalContainer);
    }
    // --- Home Assistant Card Lifecycle ---
    setConfig(u) {
      this._config = u, this._render();
    }
    getCardSize() {
      return typeof s == "function" && this._config ? s(this._config) : typeof s == "number" ? s : 4;
    }
    static getStubConfig(u, m) {
      return o ? o(u, m) : {};
    }
    // --- Home Assistant Panel & Card State Sync ---
    set hass(u) {
      this._hass = u, this._syncTheme(), n && n(u), this._render();
    }
    set narrow(u) {
      this._narrow = u, this._render();
    }
    set panel(u) {
      this._panel = u, this._render();
    }
    // --- Web Component Mount / Unmount ---
    connectedCallback() {
      this._root || (this._root = fa(this._appContainer)), this._syncTheme(), this._render();
    }
    disconnectedCallback() {
      this._root && (this._root.unmount(), this._root = void 0);
    }
    _syncTheme() {
      this._hass?.themes?.darkMode !== !1 ? (this._appContainer.classList.add("dark"), this._portalContainer.classList.add("dark"), this._appContainer.classList.remove("light"), this._portalContainer.classList.remove("light")) : (this._appContainer.classList.remove("dark"), this._portalContainer.classList.remove("dark"), this._appContainer.classList.add("light"), this._portalContainer.classList.add("light"));
    }
    _render() {
      if (!this._root) return;
      const u = {
        hass: this._hass,
        config: this._config,
        narrow: this._narrow,
        panel: this._panel
      }, m = t.displayName || t.name || "OpenHVAC";
      this._root.render(
        /* @__PURE__ */ a(_a, { name: m, children: /* @__PURE__ */ a(ba, { container: this._portalContainer, children: /* @__PURE__ */ a(t, { ...u }) }) })
      );
    }
  }
  return l;
}
const vt = (e) => {
  let t;
  const r = /* @__PURE__ */ new Set(), n = (u, m) => {
    const p = typeof u == "function" ? u(t) : u;
    if (!Object.is(p, t)) {
      const h = t;
      t = m ?? (typeof p != "object" || p === null) ? p : Object.assign({}, t, p), r.forEach((c) => c(t, h));
    }
  }, s = () => t, l = { setState: n, getState: s, getInitialState: () => d, subscribe: (u) => (r.add(u), () => r.delete(u)) }, d = t = e(n, s, l);
  return l;
}, ya = ((e) => e ? vt(e) : vt), wa = (e) => e;
function ka(e, t = wa) {
  const r = de.useSyncExternalStore(
    e.subscribe,
    de.useCallback(() => t(e.getState()), [e, t]),
    () => t(e.getInitialState())
  );
  return de.useDebugValue(r), r;
}
const yt = (e) => {
  const t = ya(e), r = (n) => ka(t, n);
  return Object.assign(r, t), r;
}, Na = ((e) => e ? yt(e) : yt);
async function W(e, t) {
  if (!e?.connection) return null;
  try {
    return await e.connection.sendMessagePromise(t);
  } catch (r) {
    return console.error(`WebSocket RPC failed [${t.type}]:`, r), null;
  }
}
const Ca = (e, t) => ({
  fleetNodes: [],
  unmanagedCandidates: [],
  fleetSummary: null,
  isLoading: !0,
  isRefreshing: !1,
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
              case "snapshot": {
                const i = o.data, l = i?.managed_nodes || o.managed_nodes || [], d = i?.unmanaged_candidates || o.unmanaged_candidates || [], u = i?.summary || null;
                e((m) => {
                  const p = { ...m.selectedBrands }, h = { ...m.selectedVersions };
                  for (const c of l)
                    p[c.node_id] || (p[c.node_id] = c.brand), h[c.node_id] || (h[c.node_id] = c.latest_version || c.installed_version);
                  return {
                    fleetNodes: l,
                    unmanagedCandidates: d,
                    fleetSummary: u,
                    isLoading: !1,
                    selectedBrands: p,
                    selectedVersions: h
                  };
                });
                break;
              }
              case "ota_progress": {
                const { node_id: i, in_progress: l, progress: d, status: u } = o.data;
                e((m) => ({
                  fleetNodes: m.fleetNodes.map(
                    (p) => p.node_id === i ? {
                      ...p,
                      ota_in_progress: l,
                      ota_progress: d,
                      status_message: u
                    } : p
                  )
                }));
                break;
              }
              case "node_status": {
                const { node_id: i, is_online: l } = o.data;
                e((d) => ({
                  fleetNodes: d.fleetNodes.map(
                    (u) => u.node_id === i ? { ...u, is_online: l } : u
                  )
                }));
                break;
              }
              case "node_registered":
              case "node_updated": {
                const i = o.data.node;
                e((l) => ({
                  fleetNodes: l.fleetNodes.some(
                    (u) => u.node_id === i.node_id
                  ) ? l.fleetNodes.map(
                    (u) => u.node_id === i.node_id ? i : u
                  ) : [...l.fleetNodes, i]
                }));
                break;
              }
              case "node_unregistered": {
                const { node_id: i } = o.data;
                e((l) => ({
                  fleetNodes: l.fleetNodes.filter((d) => d.node_id !== i)
                }));
                break;
              }
              case "candidates_updated": {
                e({ unmanagedCandidates: o.data.candidates || [] });
                break;
              }
            }
        },
        { type: "linkerlabs/fleet/subscribe" }
      );
    } catch (s) {
      return console.warn("WebSocket subscription fallback to polling:", s), await n(), () => {
      };
    }
  },
  fetchFleet: async (r = !1) => {
    const { hass: n } = t();
    if (!n) return;
    r || e({ isLoading: !0 });
    const s = await W(n, {
      type: "linkerlabs/fleet/get_devices"
    });
    if (s) {
      const o = s.managed_nodes || [], i = s.unmanaged_candidates || [], l = s.summary || null;
      e((d) => {
        const u = { ...d.selectedBrands }, m = { ...d.selectedVersions };
        for (const p of o)
          u[p.node_id] || (u[p.node_id] = p.brand), m[p.node_id] || (m[p.node_id] = p.latest_version || p.installed_version);
        return {
          fleetNodes: o,
          unmanagedCandidates: i,
          fleetSummary: l,
          isLoading: !1,
          selectedBrands: u,
          selectedVersions: m
        };
      });
    } else
      e({ isLoading: !1 });
  },
  refreshFleet: async () => {
    const { hass: r, fetchFleet: n } = t();
    if (r) {
      e({ isRefreshing: !0 });
      try {
        await W(r, { type: "linkerlabs/fleet/refresh" }), await W(r, { type: "linkerlabs/fleet/probe_node" }), await n(!0);
      } catch (s) {
        console.error("Fleet refresh failed:", s);
      } finally {
        e({ isRefreshing: !1 });
      }
    }
  },
  probeNode: async (r) => {
    const { hass: n, fetchFleet: s } = t();
    if (!n) return;
    const o = {
      type: "linkerlabs/fleet/probe_node"
    };
    r && (o.entry_id = r), await W(n, o), await s(!0);
  },
  restartNode: async (r) => {
    const { hass: n } = t();
    return n ? (await W(n, {
      type: "linkerlabs/fleet/restart_node",
      entry_id: r
    }))?.success ?? !1 : !1;
  },
  adoptCandidate: async (r) => {
    const { hass: n, unmanagedCandidates: s, fetchFleet: o } = t(), i = s.find(
      (d) => d.entry_id === r || d.mac === r
    );
    if (!i || !n) return !1;
    const l = await W(n, {
      type: "linkerlabs/fleet/adopt_device",
      entry_id: i.entry_id,
      mac: i.mac,
      host: i.host
    });
    return l && l.success !== !1 ? (await o(!0), !0) : !1;
  }
}), Sa = (e, t) => ({
  selectedBrands: {},
  selectedVersions: {},
  submitting: {},
  errors: {},
  changelogCache: {},
  setSelectedBrand: (r, n) => {
    e((s) => ({
      selectedBrands: { ...s.selectedBrands, [r]: n }
    }));
  },
  setSelectedVersion: (r, n) => {
    e((s) => ({
      selectedVersions: { ...s.selectedVersions, [r]: n }
    }));
  },
  flashNode: async (r) => {
    const { hass: n, selectedBrands: s, selectedVersions: o, fetchFleet: i } = t();
    if (!n?.connection) return;
    const l = s[r.node_id] || r.brand, d = o[r.node_id] || r.latest_version;
    e((u) => ({
      submitting: { ...u.submitting, [r.node_id]: !0 },
      errors: { ...u.errors, [r.node_id]: "" }
    }));
    try {
      await n.connection.sendMessagePromise({
        type: "linkerlabs/fleet/flash_node",
        entry_id: r.entry_id,
        target_brand: l,
        target_version: d
      }), await i(!0);
    } catch (u) {
      const m = u instanceof Error ? u.message : String(u);
      e((p) => ({
        errors: { ...p.errors, [r.node_id]: m }
      }));
    } finally {
      e((u) => ({
        submitting: { ...u.submitting, [r.node_id]: !1 }
      }));
    }
  },
  flashEntity: async (r, n, s) => {
    const { hass: o } = t();
    if (o) {
      e((i) => ({
        submitting: { ...i.submitting, [r]: !0 },
        errors: { ...i.errors, [r]: "" }
      }));
      try {
        await o.callService("linkerlabs", "flash_firmware", {
          entity_id: r,
          target_brand: n,
          target_version: s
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
    const { hass: n, fleetNodes: s, fetchFleet: o } = t(), i = s.find(
      (d) => d.node_id === r || d.entry_id === r
    );
    if (!i || !n) return !1;
    const l = await W(n, {
      type: "linkerlabs/fleet/rollback_node",
      entry_id: i.entry_id,
      node_id: i.node_id
    });
    return l && l.success !== !1 ? (await o(!0), !0) : !1;
  },
  cancelFlash: async (r) => {
    const { hass: n, fleetNodes: s, fetchFleet: o } = t(), i = s.find(
      (d) => d.node_id === r || d.entry_id === r
    );
    if (!i || !n) return !1;
    const l = await W(n, {
      type: "linkerlabs/fleet/cancel_flash",
      entry_id: i.entry_id,
      node_id: i.node_id
    });
    return l && l.success !== !1 ? (await o(!0), !0) : !1;
  },
  batchFlash: async (r, n, s) => {
    const { hass: o, fleetNodes: i, selectedBrands: l, selectedVersions: d, fetchFleet: u } = t();
    if (!o) return;
    const m = s ? i.filter((p) => s.includes(p.node_id)) : i.filter((p) => p.is_online !== !1);
    for (const p of m) {
      const h = n || l[p.node_id] || p.brand, c = r || d[p.node_id] || p.latest_version;
      e((f) => ({
        submitting: { ...f.submitting, [p.node_id]: !0 }
      }));
      try {
        await o.connection.sendMessagePromise({
          type: "linkerlabs/fleet/flash_node",
          entry_id: p.entry_id,
          target_brand: h,
          target_version: c
        });
      } catch (f) {
        const v = f instanceof Error ? f.message : String(f);
        e((_) => ({
          errors: { ..._.errors, [p.node_id]: v }
        }));
      } finally {
        e((f) => ({
          submitting: { ...f.submitting, [p.node_id]: !1 }
        }));
      }
    }
    await u(!0);
  },
  getReleaseNotes: async (r) => {
    const { hass: n, changelogCache: s } = t(), o = r || "latest";
    if (s[o])
      return s[o];
    const i = await W(n, {
      type: "linkerlabs/fleet/get_release_notes",
      version: o
    });
    return i && i.release_notes ? (e((l) => ({
      changelogCache: {
        ...l.changelogCache,
        [o]: i.release_notes
      }
    })), i.release_notes) : null;
  }
}), $a = (e, t) => ({
  subscribeTerminal: async (r, n, s, o) => {
    const { hass: i } = t();
    if (!i?.connection) return () => {
    };
    try {
      return await i.connection.subscribeMessage(
        (d) => {
          d?.type === "line" && d.line ? n(d.line) : d?.type === "history" && Array.isArray(d.history) ? s?.(d.history) : d?.type === "state" && d.state && o?.(d.state, d.detail);
        },
        {
          type: "linkerlabs/terminal/subscribe",
          entry_id: r
        }
      );
    } catch (l) {
      const d = l instanceof Error ? l.message : String(l);
      return o?.("error", d), () => {
      };
    }
  },
  sendTerminalData: async (r, n) => (await W(t().hass, {
    type: "linkerlabs/terminal/send",
    entry_id: r,
    data: n
  }))?.success ?? !1
}), Ma = (e, t) => ({
  expandedNodes: /* @__PURE__ */ new Set(),
  searchQuery: "",
  filterStatus: "all",
  activeModal: { type: null, node: null },
  setSearchQuery: (r) => e({ searchQuery: r }),
  setFilterStatus: (r) => e({ filterStatus: r }),
  toggleAccordion: (r) => {
    const { expandedNodes: n, fleetNodes: s, probeNode: o } = t(), i = new Set(n);
    if (i.has(r))
      i.delete(r);
    else {
      i.add(r);
      const l = s.find((d) => d.node_id === r);
      l && o(l.entry_id);
    }
    e({ expandedNodes: i });
  },
  expandAll: () => {
    const { fleetNodes: r } = t();
    e({ expandedNodes: new Set(r.map((n) => n.node_id)) });
  },
  collapseAll: () => {
    e({ expandedNodes: /* @__PURE__ */ new Set() });
  },
  setActiveModal: (r, n = null) => {
    e({ activeModal: { type: r, node: n ?? null } });
  }
}), B = Na((e, t, r) => ({
  hass: null,
  setHass: (n) => {
    e({ hass: n });
  },
  ...Ca(e, t),
  ...Sa(e, t),
  ...$a(e, t),
  ...Ma(e, t)
}));
function Aa(e) {
  if (e == null || e === "") return "N/A";
  const t = typeof e == "number" ? e : parseInt(String(e), 10);
  if (isNaN(t)) return String(e);
  const r = Math.floor(t / 3600), n = Math.floor(t % 3600 / 60);
  return r > 24 ? `${Math.floor(r / 24)}d ${r % 24}h` : `${r}h ${n}m`;
}
function La(e) {
  return {
    mitsubishi: "Mitsubishi Electric (CN105)",
    daikin: "Daikin (S21)",
    midea: "Midea / Carrier / Pioneer",
    panasonic: "Panasonic (CZ-TACG1)",
    hisense: "Hisense (UART)"
  }[e.toLowerCase()] || e.replace(/_/g, " ").replace(/\b\w/g, (r) => r.toUpperCase());
}
function za(e) {
  if (e == null || e === "")
    return { bars: 0, label: "Unknown", raw: "N/A", color: "text-slate-500" };
  const t = String(e), r = typeof e == "number" ? e : parseInt(t, 10);
  return isNaN(r) ? { bars: 0, label: t, raw: t, color: "text-slate-500" } : r >= -60 ? { bars: 4, label: `${r} dBm (Excellent)`, raw: `${r} dBm`, color: "text-emerald-400" } : r >= -70 ? { bars: 3, label: `${r} dBm (Good)`, raw: `${r} dBm`, color: "text-emerald-400" } : r >= -80 ? { bars: 2, label: `${r} dBm (Fair)`, raw: `${r} dBm`, color: "text-amber-400" } : { bars: 1, label: `${r} dBm (Weak)`, raw: `${r} dBm`, color: "text-rose-400" };
}
function Ha(e) {
  if (e == null || e === "")
    return { status: "normal", label: "N/A", volts: null, badgeClass: "text-slate-400" };
  const t = typeof e == "number" ? e : parseFloat(String(e));
  return isNaN(t) ? { status: "normal", label: String(e), volts: null, badgeClass: "text-slate-400" } : t >= 3.15 && t <= 3.45 ? { status: "normal", label: `${t.toFixed(2)}V`, volts: t, badgeClass: "text-emerald-400" } : t >= 3 && t <= 3.6 ? { status: "warning", label: `${t.toFixed(2)}V (Marginal)`, volts: t, badgeClass: "text-amber-400" } : { status: "critical", label: `${t.toFixed(2)}V (Fault)`, volts: t, badgeClass: "text-rose-400 font-bold" };
}
function Va(e, t) {
  const n = B((s) => s.hass);
  return le(() => {
    const s = Object.values(e.diagnostics || {}), o = (g) => {
      const S = s.find(g);
      if (!S) return null;
      const w = n?.states?.[S.entity_id];
      return w && w.state !== "unavailable" && w.state !== "unknown" ? w.state : S.state || null;
    }, i = o((g) => g.entity_id.includes("supply_voltage") || g.entity_id.includes("voltage")), d = o((g) => g.entity_id.includes("power_supply_fault")) === "on", u = Ha(i), m = o(
      (g) => g.entity_id.includes("bus_cable_disconnected") || g.entity_id.includes("silent")
    ), p = o((g) => g.entity_id.includes("bus_polarity")), h = o((g) => g.entity_id.includes("bus_protocol_port")) || "UART2 (CN105/S21)", c = m === "on", f = p === "on", v = !c && !f, _ = o((g) => g.entity_id.includes("reset_reason")) || "Power-on / Normal", y = o((g) => g.entity_id.includes("boot_count")) || "1", b = e.active_slot || "ota_0", $ = o((g) => g.entity_id.includes("outdoor_temperature")), k = o((g) => g.entity_id.includes("compressor_frequency")), U = o((g) => g.entity_id.includes("wifi_signal") || g.entity_id.includes("wifi")), j = za(U), M = o((g) => g.entity_id.includes("uptime")), P = Aa(M), F = [];
    return d && F.push("24VAC / 3V3 Rail Power Fault Detected"), c && F.push("HVAC Comm Cable Disconnected or Silent"), f && F.push("HVAC UART Bus Polarity Reversed"), {
      voltage: {
        raw: i ? `${i} V` : "3.30 V",
        volts: u.volts,
        isFault: d,
        health: u
      },
      bus: {
        cableDisconnected: c,
        polarityReversed: f,
        port: h,
        isHealthy: v
      },
      silicon: {
        resetReason: _,
        bootCount: y,
        activeSlot: b
      },
      hvac: {
        outdoorTemp: $ ? `${$}°C` : null,
        compressorHz: k ? `${k} Hz` : null
      },
      network: {
        wifiSignal: j,
        uptime: P,
        host: e.host,
        port: e.ota_port
      },
      hasAlert: F.length > 0,
      alertMessages: F
    };
  }, [e, n]);
}
function sr(e) {
  var t, r, n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = sr(e[t])) && (n && (n += " "), n += r);
  } else for (r in e) e[r] && (n && (n += " "), n += r);
  return n;
}
function ir() {
  for (var e, t, r = 0, n = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = sr(e)) && (n && (n += " "), n += t);
  return n;
}
const wt = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, kt = ir, lr = (e, t) => (r) => {
  var n;
  if (t?.variants == null) return kt(e, r?.class, r?.className);
  const { variants: s, defaultVariants: o } = t, i = Object.keys(s).map((u) => {
    const m = r?.[u], p = o?.[u];
    if (m === null) return null;
    const h = wt(m) || wt(p);
    return s[u][h];
  }), l = r && Object.entries(r).reduce((u, m) => {
    let [p, h] = m;
    return h === void 0 || (u[p] = h), u;
  }, {}), d = t == null || (n = t.compoundVariants) === null || n === void 0 ? void 0 : n.reduce((u, m) => {
    let { class: p, className: h, ...c } = m;
    return Object.entries(c).every((f) => {
      let [v, _] = f;
      return Array.isArray(_) ? _.includes({
        ...o,
        ...l
      }[v]) : {
        ...o,
        ...l
      }[v] === _;
    }) ? [
      ...u,
      p,
      h
    ] : u;
  }, []);
  return kt(e, i, d, r?.class, r?.className);
};
function O(...e) {
  return ir(e);
}
const Pa = lr(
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
function Me({ className: e, variant: t, ...r }) {
  return /* @__PURE__ */ a("div", { className: O(Pa({ variant: t }), e), ...r });
}
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ra = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), cr = (...e) => e.filter((t, r, n) => !!t && t.trim() !== "" && n.indexOf(t) === r).join(" ").trim();
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Fa = {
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
const Ta = D(
  ({
    color: e = "currentColor",
    size: t = 24,
    strokeWidth: r = 2,
    absoluteStrokeWidth: n,
    className: s = "",
    children: o,
    iconNode: i,
    ...l
  }, d) => Z(
    "svg",
    {
      ref: d,
      ...Fa,
      width: t,
      height: t,
      stroke: e,
      strokeWidth: n ? Number(r) * 24 / Number(t) : r,
      className: cr("lucide", s),
      ...l
    },
    [
      ...i.map(([u, m]) => Z(u, m)),
      ...Array.isArray(o) ? o : [o]
    ]
  )
);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const C = (e, t) => {
  const r = D(
    ({ className: n, ...s }, o) => Z(Ta, {
      ref: o,
      iconNode: t,
      className: cr(`lucide-${Ra(e)}`, n),
      ...s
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
const Ea = [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
], dr = C("Activity", Ea);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ja = [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
], Ba = C("ArrowDown", ja);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Oa = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m4.9 4.9 14.2 14.2", key: "1m5liu" }]
], Da = C("Ban", Oa);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ua = [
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
], qa = C("Cable", Ua);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Wa = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], Ae = C("Check", Wa);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ia = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], tt = C("ChevronDown", Ia);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Za = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]], Ga = C("ChevronUp", Za);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ka = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
], Qa = C("CircleAlert", Ka);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xa = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], Ya = C("CircleCheck", Xa);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ja = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]], Nt = C("Circle", Ja);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const en = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
], tn = C("Clock", en);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rn = [
  ["path", { d: "M12 13v8", key: "1l5pq0" }],
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }]
], an = C("CloudUpload", rn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const nn = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], on = C("Copy", nn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const sn = [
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
], ke = C("Cpu", sn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ln = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
], ur = C("FileText", ln);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const cn = [
  ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
  ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
], dn = C("Gauge", cn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const un = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
], mn = C("History", un);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pn = [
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
], mr = C("Layers", pn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hn = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]], ne = C("LoaderCircle", hn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fn = [
  ["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", key: "1vaf9d" }],
  ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", key: "u1ii0m" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", key: "1j5fej" }],
  ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", key: "10b0cb" }]
], Ct = C("Radio", fn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gn = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], bn = C("RefreshCw", gn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _n = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], rt = C("RotateCcw", _n);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xn = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
], vn = C("Search", xn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yn = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
], wn = C("Send", yn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const kn = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], St = C("ShieldCheck", kn);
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
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
], pr = C("Sparkles", Nn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Cn = [
  ["polyline", { points: "4 17 10 11 4 5", key: "akl6gq" }],
  ["line", { x1: "12", x2: "20", y1: "19", y2: "19", key: "q2wloq" }]
], Ue = C("Terminal", Cn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Sn = [
  ["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]
], $n = C("Thermometer", Sn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Mn = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
], An = C("Trash2", Mn);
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
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
], hr = C("TriangleAlert", Ln);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zn = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
], Hn = C("Wifi", zn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Vn = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], Pn = C("X", Vn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Rn = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
], fr = C("Zap", Rn), gr = ({ isOnline: e, className: t = "" }) => /* @__PURE__ */ a("div", { className: `relative flex items-center justify-center shrink-0 ${t}`, children: e ? /* @__PURE__ */ a("span", { className: "relative flex h-2.5 w-2.5", children: [
  /* @__PURE__ */ a("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }),
  /* @__PURE__ */ a("span", { className: "relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" })
] }) : /* @__PURE__ */ a("span", { className: "inline-flex rounded-full h-2.5 w-2.5 bg-rose-500" }) }), Fn = ({ isOnline: e, showLabel: t = !0, className: r = "" }) => /* @__PURE__ */ a(
  "div",
  {
    className: `inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium border ${e ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400" : "border-rose-500/20 bg-rose-500/10 text-rose-400"} ${r}`,
    children: [
      /* @__PURE__ */ a(gr, { isOnline: e }),
      t && /* @__PURE__ */ a("span", { className: "font-sans text-[11px] font-medium", children: e ? "Online" : "Offline" })
    ]
  }
), br = ({ brand: e, className: t = "" }) => /* @__PURE__ */ a(Me, { variant: "brand", className: t, children: e.toUpperCase() }), _r = ({ version: e, hasUpdate: t = !1, className: r = "" }) => /* @__PURE__ */ a(
  Me,
  {
    variant: t ? "version" : "outline",
    className: `${t ? "border-amber-500/40 text-amber-300 font-semibold" : "border-slate-700/60 text-slate-300"} ${r}`,
    children: [
      t && /* @__PURE__ */ a(pr, { className: "h-2.5 w-2.5 mr-1 text-amber-400" }),
      "v",
      e,
      t && " (Update)"
    ]
  }
), xr = ({ slot: e, className: t = "" }) => /* @__PURE__ */ a(Me, { variant: "slot", className: t, children: [
  /* @__PURE__ */ a(mr, { className: "h-2.5 w-2.5 mr-1" }),
  e
] }), Tn = ({ progress: e, className: t = "" }) => /* @__PURE__ */ a(
  Me,
  {
    variant: "flashing",
    className: `flex items-center gap-1.5 animate-pulse ${t}`,
    children: /* @__PURE__ */ a("span", { children: [
      "Flashing ",
      Math.round(e),
      "%"
    ] })
  }
), En = ({ rev: e, className: t = "" }) => /* @__PURE__ */ a(
  "span",
  {
    className: `text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60 ${t}`,
    children: e
  }
), he = ({
  id: e,
  label: t,
  count: r,
  active: n,
  onClick: s
}) => /* @__PURE__ */ a(
  "button",
  {
    onClick: () => s(e),
    className: `px-3 py-1.5 text-sm rounded-lg font-medium transition-colors flex items-center gap-2 shrink-0 select-none ${n ? "bg-sky-500 text-white shadow-sm" : "bg-ha-bg text-ha-muted hover:text-ha-text border border-ha-border"}`,
    children: [
      /* @__PURE__ */ a("span", { children: t }),
      /* @__PURE__ */ a(
        "span",
        {
          className: `text-xs px-2 py-0.5 rounded-full ${n ? "bg-white/20 text-white font-semibold" : "bg-slate-800 text-slate-300"}`,
          children: r
        }
      )
    ]
  }
), jn = ({
  node: e
}) => {
  const t = Va(e), { voltage: r, bus: n, silicon: s, hvac: o, network: i, hasAlert: l, alertMessages: d } = t;
  return /* @__PURE__ */ a("div", { className: "space-y-4", children: [
    l && /* @__PURE__ */ a("div", { className: "p-3.5 rounded-lg border border-rose-500/30 bg-rose-500/10 text-rose-300 text-sm flex flex-wrap gap-4 items-center", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center gap-2 font-semibold text-rose-400", children: [
        /* @__PURE__ */ a(hr, { className: "h-4 w-4" }),
        /* @__PURE__ */ a("span", { children: "Hardware Diagnostics Alert:" })
      ] }),
      d.map((u, m) => /* @__PURE__ */ a("span", { children: [
        "• ",
        u
      ] }, m))
    ] }),
    /* @__PURE__ */ a("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 text-sm", children: [
      /* @__PURE__ */ a("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ a(Ct, { className: "h-3.5 w-3.5 text-sky-400" }),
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
          /* @__PURE__ */ a(mr, { className: "h-3.5 w-3.5 text-sky-400" }),
          " Boot Slot"
        ] }),
        /* @__PURE__ */ a("span", { className: "font-mono text-sky-400 font-semibold text-sm mt-1 block", children: [
          s.activeSlot,
          " ",
          /* @__PURE__ */ a("span", { className: "text-xs text-ha-muted font-normal", children: "(Ping-Pong)" })
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ a(
            fr,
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
            qa,
            {
              className: `h-3.5 w-3.5 ${n.isHealthy ? "text-emerald-400" : "text-rose-400"}`
            }
          ),
          " ",
          "HVAC Bus Cable"
        ] }),
        /* @__PURE__ */ a("span", { className: "text-ha-text font-semibold text-sm mt-1 flex items-center gap-1", children: n.cableDisconnected ? /* @__PURE__ */ a("span", { className: "text-rose-400", children: "Disconnected" }) : n.polarityReversed ? /* @__PURE__ */ a("span", { className: "text-amber-400", children: "Polarity Inverted" }) : /* @__PURE__ */ a("span", { className: "text-emerald-400 flex items-center gap-1.5", children: [
          /* @__PURE__ */ a(St, { className: "h-3.5 w-3.5" }),
          n.port ? `Active (${n.port})` : "Active"
        ] }) })
      ] }),
      /* @__PURE__ */ a("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ a(Hn, { className: `h-3.5 w-3.5 ${i.wifiSignal.color}` }),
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
          /* @__PURE__ */ a(tn, { className: "h-3.5 w-3.5 text-ha-muted" }),
          " Uptime"
        ] }),
        /* @__PURE__ */ a("span", { className: "text-ha-text font-semibold text-sm mt-1 block truncate", children: i.uptime })
      ] }),
      /* @__PURE__ */ a("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ a(rt, { className: "h-3.5 w-3.5 text-ha-muted" }),
          " Reset Reason"
        ] }),
        /* @__PURE__ */ a("span", { className: "text-ha-text font-semibold text-sm mt-1 block truncate", children: s.resetReason })
      ] }),
      /* @__PURE__ */ a("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ a(dr, { className: "h-3.5 w-3.5 text-ha-muted" }),
          " Boot Counter"
        ] }),
        /* @__PURE__ */ a("span", { className: "font-mono text-ha-text font-semibold text-sm mt-1 block", children: [
          "#",
          s.bootCount
        ] })
      ] }),
      o.outdoorTemp && /* @__PURE__ */ a("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ a($n, { className: "h-3.5 w-3.5 text-sky-400" }),
          " Outdoor Temp"
        ] }),
        /* @__PURE__ */ a("span", { className: "font-mono text-ha-text font-semibold text-sm mt-1 block", children: o.outdoorTemp })
      ] }),
      o.compressorHz && /* @__PURE__ */ a("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ a(dn, { className: "h-3.5 w-3.5 text-amber-400" }),
          " Compressor"
        ] }),
        /* @__PURE__ */ a("span", { className: "font-mono text-ha-text font-semibold text-sm mt-1 block", children: o.compressorHz })
      ] }),
      /* @__PURE__ */ a("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ a(St, { className: "h-3.5 w-3.5 text-emerald-400" }),
          " Factory Calibration"
        ] }),
        /* @__PURE__ */ a("span", { className: "font-mono text-emerald-400 font-semibold text-sm mt-1 block truncate", children: "0xf000 (Locked)" })
      ] }),
      /* @__PURE__ */ a("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ a(Ct, { className: "h-3.5 w-3.5 text-ha-muted" }),
          " Hardware MAC"
        ] }),
        /* @__PURE__ */ a("span", { className: "font-mono text-ha-text font-semibold text-sm mt-1 block truncate", children: e.mac })
      ] })
    ] })
  ] });
}, Bn = lr(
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
  ({ className: e, variant: t, size: r, ...n }, s) => /* @__PURE__ */ a(
    "button",
    {
      className: O(Bn({ variant: t, size: r, className: e })),
      ref: s,
      ...n
    }
  )
);
T.displayName = "Button";
const vr = D(
  ({ className: e, value: t = 0, ...r }, n) => /* @__PURE__ */ a(
    "div",
    {
      ref: n,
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
vr.displayName = "Progress";
const me = $e({
  open: !1,
  setOpen: () => {
  }
}), $t = ({ value: e, onValueChange: t, disabled: r, children: n }) => {
  const [s, o] = E(!1);
  return /* @__PURE__ */ a(
    me.Provider,
    {
      value: {
        value: e,
        onValueChange: t,
        open: s,
        setOpen: o,
        disabled: r
      },
      children: /* @__PURE__ */ a("div", { className: "relative w-full", children: n })
    }
  );
}, Mt = ({ placeholder: e }) => {
  const { value: t } = G(me);
  return /* @__PURE__ */ a("span", { className: "truncate block font-medium", children: t || e || "Select option..." });
}, qe = D(({ className: e, children: t, ...r }, n) => {
  const { open: s, setOpen: o, disabled: i } = G(me);
  return /* @__PURE__ */ a(
    "button",
    {
      ref: n,
      type: "button",
      disabled: i,
      onClick: () => !i && o(!s),
      className: O(
        "flex h-10 w-full items-center justify-between rounded-lg border border-ha-border bg-ha-card px-3.5 py-2 text-sm text-ha-text shadow-sm placeholder:text-ha-muted/60 focus:outline-none focus:ring-1 focus:ring-sky-500 disabled:cursor-not-allowed disabled:opacity-50",
        e
      ),
      ...r,
      children: [
        /* @__PURE__ */ a("div", { className: "flex-1 text-left truncate", children: t }),
        /* @__PURE__ */ a(
          tt,
          {
            className: O(
              "h-4 w-4 opacity-60 ml-2 shrink-0 transition-transform duration-150",
              s && "rotate-180"
            )
          }
        )
      ]
    }
  );
});
qe.displayName = "SelectTrigger";
const We = D(({ className: e, children: t, ...r }, n) => {
  const { open: s, setOpen: o } = G(me), i = ie(null);
  return q(() => {
    if (!s) return;
    const l = (u) => {
      const m = u.composedPath();
      if (i.current && !m.includes(i.current)) {
        const p = i.current.parentElement;
        (!p || !m.includes(p)) && o(!1);
      }
    }, d = (u) => {
      u.key === "Escape" && o(!1);
    };
    return window.addEventListener("pointerdown", l), window.addEventListener("keydown", d), () => {
      window.removeEventListener("pointerdown", l), window.removeEventListener("keydown", d);
    };
  }, [s, o]), s ? /* @__PURE__ */ a(
    "div",
    {
      ref: (l) => {
        i.current = l, typeof n == "function" ? n(l) : n && (n.current = l);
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
We.displayName = "SelectContent";
const On = D(({ className: e, ...t }, r) => /* @__PURE__ */ a(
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
On.displayName = "SelectLabel";
const Ie = D(({ className: e, children: t, value: r, ...n }, s) => {
  const { value: o, onValueChange: i, setOpen: l } = G(me), d = o === r;
  return /* @__PURE__ */ a(
    "div",
    {
      ref: s,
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
      ...n,
      children: [
        /* @__PURE__ */ a("span", { className: "truncate", children: t }),
        d && /* @__PURE__ */ a("span", { className: "absolute right-2.5 flex h-4 w-4 items-center justify-center", children: /* @__PURE__ */ a(Ae, { className: "h-4 w-4 text-sky-400" }) })
      ]
    }
  );
});
Ie.displayName = "SelectItem";
const Dn = D(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "div",
  {
    ref: r,
    className: O("-mx-1 my-1 h-px bg-ha-border", e),
    ...t
  }
));
Dn.displayName = "SelectSeparator";
const yr = ({
  currentBrand: e,
  currentVersion: t,
  latestVersion: r,
  availableBrands: n,
  availableBrandDescriptors: s,
  availableVersions: o,
  isOnline: i,
  isFlashing: l,
  progress: d,
  statusMessage: u,
  selectedBrand: m,
  selectedVersion: p,
  isSubmitting: h,
  errorMessage: c,
  onBrandChange: f,
  onVersionChange: v,
  onFlash: _,
  buttonLabel: y,
  compact: b = !1
}) => {
  const $ = m.toLowerCase() === e.toLowerCase() && p.toLowerCase() === t.toLowerCase(), k = de.useMemo(() => {
    const M = {};
    return s?.forEach((P) => {
      M[P.key.toLowerCase()] = P.label;
    }), M;
  }, [s]), U = n.length > 0 ? n : [e], j = o.length > 0 ? o : [t];
  return /* @__PURE__ */ a("div", { className: "space-y-3.5 font-sans", children: [
    !b && /* @__PURE__ */ a("div", { className: "text-sm font-semibold text-ha-muted flex items-center gap-2 mb-1.5", children: [
      /* @__PURE__ */ a(ke, { className: "h-4 w-4 text-sky-400" }),
      /* @__PURE__ */ a("span", { children: "Firmware Lifecycle & Differential Flashing" })
    ] }),
    /* @__PURE__ */ a("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ a("label", { className: "text-xs font-semibold text-ha-muted mb-1.5 block", children: "HVAC Protocol Engine" }),
        /* @__PURE__ */ a(
          $t,
          {
            value: m,
            disabled: l || h,
            onValueChange: f,
            children: [
              /* @__PURE__ */ a(qe, { children: /* @__PURE__ */ a(Mt, { placeholder: "Select HVAC brand" }) }),
              /* @__PURE__ */ a(We, { children: U.map((M) => /* @__PURE__ */ a(Ie, { value: M, children: k[M.toLowerCase()] || La(M) }, M)) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ a("label", { className: "text-xs font-semibold text-ha-muted mb-1.5 block", children: "Target Release" }),
        /* @__PURE__ */ a(
          $t,
          {
            value: p,
            disabled: l || h,
            onValueChange: v,
            children: [
              /* @__PURE__ */ a(qe, { children: /* @__PURE__ */ a(Mt, { placeholder: "Select release" }) }),
              /* @__PURE__ */ a(We, { children: j.map((M) => /* @__PURE__ */ a(Ie, { value: M, children: [
                M,
                " ",
                M === r ? "(Latest)" : ""
              ] }, M)) })
            ]
          }
        )
      ] })
    ] }),
    l ? /* @__PURE__ */ a("div", { className: "rounded-lg bg-ha-card border border-sky-500/30 p-3.5 space-y-2.5", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center justify-between text-sm font-medium text-sky-300", children: [
        /* @__PURE__ */ a("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ a("span", { className: "h-2.5 w-2.5 rounded-full bg-sky-400 animate-ping" }),
          /* @__PURE__ */ a("span", { children: u || "Streaming binary over LAN..." })
        ] }),
        /* @__PURE__ */ a("span", { className: "font-mono font-semibold", children: [
          Math.round(d),
          "%"
        ] })
      ] }),
      /* @__PURE__ */ a(vr, { value: d, className: "h-2.5" })
    ] }) : /* @__PURE__ */ a("div", { className: "flex items-center gap-3 pt-1", children: [
      /* @__PURE__ */ a(
        T,
        {
          size: "sm",
          onClick: _,
          disabled: !i || h,
          className: "h-10 px-4 text-sm font-medium bg-sky-600 hover:bg-sky-500 text-white flex items-center gap-2 shadow-sm",
          children: [
            /* @__PURE__ */ a(an, { className: "h-4 w-4" }),
            /* @__PURE__ */ a("span", { children: h ? "Initiating OTA..." : y || ($ ? "Re-flash Selected Firmware" : "Flash Differential Firmware") })
          ]
        }
      ),
      /* @__PURE__ */ a("span", { className: "text-xs font-mono text-ha-muted hidden sm:inline", children: "Port 3232 Direct LAN Push" })
    ] }),
    c && /* @__PURE__ */ a("div", { className: "p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-center gap-2", children: [
      /* @__PURE__ */ a(Qa, { className: "h-4 w-4 shrink-0 text-rose-400" }),
      /* @__PURE__ */ a("span", { children: c })
    ] })
  ] });
}, Un = ({
  node: e,
  isExpanded: t,
  selectedBrand: r,
  selectedVersion: n,
  isSubmitting: s,
  errorMessage: o,
  onToggle: i,
  onBrandChange: l,
  onVersionChange: d,
  onFlash: u
}) => {
  const m = B((f) => f.setActiveModal), p = B((f) => f.cancelFlash), h = e.is_online !== !1, c = !!e.latest_version && e.latest_version !== e.installed_version;
  return /* @__PURE__ */ a(
    "div",
    {
      className: `rounded-xl border border-ha-border bg-ha-card shadow-sm transition-all mb-4 ${t ? "overflow-visible" : "overflow-hidden"}`,
      children: [
        /* @__PURE__ */ a(
          "div",
          {
            onClick: () => i(e.node_id),
            className: "flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-4.5 cursor-pointer hover:bg-slate-800/30 transition-colors gap-3 select-none",
            children: [
              /* @__PURE__ */ a("div", { className: "flex items-center gap-3.5 min-w-0", children: [
                /* @__PURE__ */ a(
                  "div",
                  {
                    className: `p-2 rounded-lg border transition-transform duration-200 shrink-0 ${t ? "bg-slate-800 border-slate-700 rotate-180" : "bg-slate-900 border-ha-border"}`,
                    children: /* @__PURE__ */ a(tt, { className: "h-4 w-4 text-ha-muted" })
                  }
                ),
                /* @__PURE__ */ a(gr, { isOnline: h }),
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
                        className: h ? "text-ha-muted" : "text-rose-400 font-semibold",
                        children: [
                          e.host,
                          !h && " (Offline)"
                        ]
                      }
                    )
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center gap-2 sm:self-center self-start shrink-0", children: [
                e.ota_in_progress && /* @__PURE__ */ a(Tn, { progress: e.ota_progress }),
                /* @__PURE__ */ a(br, { brand: e.brand }),
                /* @__PURE__ */ a(xr, { slot: e.active_slot }),
                /* @__PURE__ */ a(
                  _r,
                  {
                    version: e.installed_version,
                    hasUpdate: c
                  }
                )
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
                  onClick: (f) => {
                    f.stopPropagation(), m("restart", e);
                  },
                  className: "h-9 px-3 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ a(rt, { className: "h-4 w-4 text-amber-400" }),
                    /* @__PURE__ */ a("span", { children: "Restart" })
                  ]
                }
              ),
              /* @__PURE__ */ a(
                T,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (f) => {
                    f.stopPropagation(), m("rollback", e);
                  },
                  className: "h-9 px-3 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ a(mn, { className: "h-4 w-4 text-sky-400" }),
                    /* @__PURE__ */ a("span", { children: "Slot Rollback" })
                  ]
                }
              ),
              /* @__PURE__ */ a(
                T,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (f) => {
                    f.stopPropagation(), m("changelog", e);
                  },
                  className: "h-9 px-3 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ a(ur, { className: "h-4 w-4 text-ha-muted" }),
                    /* @__PURE__ */ a("span", { children: "Changelog" })
                  ]
                }
              ),
              /* @__PURE__ */ a(
                T,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (f) => {
                    f.stopPropagation(), m("terminal", e);
                  },
                  className: "h-9 px-3 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center gap-2",
                  title: "Open live on-demand diagnostic stream and bus sniffer",
                  children: [
                    /* @__PURE__ */ a(Ue, { className: "h-4 w-4 text-emerald-400" }),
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
                onClick: (f) => {
                  f.stopPropagation(), p(e.entry_id);
                },
                className: "h-9 px-3 text-sm bg-rose-600/20 text-rose-300 border border-rose-500/30 hover:bg-rose-600/40 flex items-center gap-1.5",
                children: [
                  /* @__PURE__ */ a(Da, { className: "h-4 w-4" }),
                  /* @__PURE__ */ a("span", { children: "Cancel OTA" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ a("div", { className: "text-sm font-semibold text-ha-muted flex items-center gap-2 mb-3", children: [
              /* @__PURE__ */ a(dr, { className: "h-4 w-4 text-sky-400" }),
              /* @__PURE__ */ a("span", { children: "Hardware & Bus Diagnostics" })
            ] }),
            /* @__PURE__ */ a(jn, { node: e })
          ] }),
          /* @__PURE__ */ a("div", { className: "pt-3 border-t border-ha-border overflow-visible", children: /* @__PURE__ */ a(
            yr,
            {
              id: e.node_id,
              currentBrand: e.brand,
              currentVersion: e.installed_version,
              latestVersion: e.latest_version,
              availableBrands: e.available_brands || [e.brand],
              availableBrandDescriptors: e.available_brand_descriptors,
              availableVersions: e.available_versions || [e.installed_version],
              isOnline: h,
              isFlashing: e.ota_in_progress,
              progress: e.ota_progress,
              statusMessage: e.status_message,
              selectedBrand: r,
              selectedVersion: n,
              isSubmitting: s,
              errorMessage: o,
              onBrandChange: (f) => l(e.node_id, f),
              onVersionChange: (f) => d(e.node_id, f),
              onFlash: () => u(e)
            }
          ) })
        ] })
      ]
    }
  );
}, qn = ({ candidates: e }) => {
  const t = B((l) => l.adoptCandidate), [r, n] = E(null), [s, o] = E(/* @__PURE__ */ new Set());
  if (!e || e.length === 0) return null;
  const i = async (l) => {
    n(l.entry_id);
    try {
      await t(l.entry_id) && o((u) => /* @__PURE__ */ new Set([...u, l.entry_id]));
    } finally {
      n(null);
    }
  };
  return /* @__PURE__ */ a("div", { className: "mb-6 space-y-2", children: e.map((l) => {
    const d = r === l.entry_id, u = s.has(l.entry_id);
    return /* @__PURE__ */ a(
      "div",
      {
        className: "rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3",
        children: [
          /* @__PURE__ */ a("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ a("div", { className: "p-2 rounded-lg bg-amber-500/20 text-amber-400 shrink-0", children: /* @__PURE__ */ a(fr, { className: "h-4 w-4" }) }),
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
              disabled: d || u,
              onClick: () => i(l),
              className: "text-xs bg-amber-600 hover:bg-amber-500 text-white shrink-0 font-medium flex items-center gap-1.5 self-start sm:self-center",
              children: [
                d ? /* @__PURE__ */ a(ne, { className: "h-3.5 w-3.5 animate-spin" }) : u ? /* @__PURE__ */ a(Ae, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
                /* @__PURE__ */ a("span", { children: u ? "Adopted" : d ? "Adopting..." : "Adopt into LinkerLabs" })
              ]
            }
          )
        ]
      },
      l.entry_id
    );
  }) });
}, at = $e({}), nt = ({ open: e, onOpenChange: t, children: r }) => /* @__PURE__ */ a(at.Provider, { value: { open: e, onOpenChange: t }, children: r }), wr = D(({ className: e, ...t }, r) => {
  const { onOpenChange: n } = G(at);
  return /* @__PURE__ */ a(
    "div",
    {
      ref: r,
      onClick: () => n?.(!1),
      className: O(
        "fixed inset-0 z-50 bg-black/80 backdrop-blur-xs transition-opacity animate-in fade-in duration-150",
        e
      ),
      ...t
    }
  );
});
wr.displayName = "DialogOverlay";
const Le = D(({ className: e, children: t, ...r }, n) => {
  const { open: s, onOpenChange: o } = G(at), i = ga();
  if (q(() => {
    if (!s) return;
    const d = (u) => {
      u.key === "Escape" && o?.(!1);
    };
    return window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d);
  }, [s, o]), !s) return null;
  const l = /* @__PURE__ */ a("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4", children: [
    /* @__PURE__ */ a(wr, {}),
    /* @__PURE__ */ a(
      "div",
      {
        ref: n,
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
              onClick: () => o?.(!1),
              className: "absolute right-4 top-4 rounded-sm text-slate-400 hover:text-white transition-opacity focus:outline-none",
              children: [
                /* @__PURE__ */ a(Pn, { className: "h-4 w-4" }),
                /* @__PURE__ */ a("span", { className: "sr-only", children: "Close" })
              ]
            }
          )
        ]
      }
    )
  ] });
  return i ? Kt(l, i) : l;
});
Le.displayName = "DialogContent";
const ze = ({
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
ze.displayName = "DialogHeader";
const ot = ({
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
ot.displayName = "DialogFooter";
const He = D(({ className: e, ...t }, r) => /* @__PURE__ */ a(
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
He.displayName = "DialogTitle";
const Ve = D(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "p",
  {
    ref: r,
    className: O("text-sm text-muted-foreground", e),
    ...t
  }
));
Ve.displayName = "DialogDescription";
const At = ({
  open: e,
  onClose: t,
  title: r,
  description: n,
  icon: s,
  iconContainerClass: o = "bg-amber-500/10 text-amber-400 border border-amber-500/20",
  confirmLabel: i,
  confirmingLabel: l,
  confirmedLabel: d,
  confirmButtonClass: u = "bg-amber-600 hover:bg-amber-500 text-white",
  onConfirm: m
}) => {
  const [p, h] = E(!1), [c, f] = E(!1), v = () => {
    p || (f(!1), t());
  }, _ = async () => {
    h(!0);
    try {
      await m(), f(!0), setTimeout(() => {
        v();
      }, 1200);
    } finally {
      h(!1);
    }
  };
  return /* @__PURE__ */ a(nt, { open: e, onOpenChange: v, children: /* @__PURE__ */ a(Le, { className: "max-w-md bg-ha-card border border-ha-border text-ha-text rounded-xl shadow-2xl", children: [
    /* @__PURE__ */ a(ze, { children: [
      /* @__PURE__ */ a(
        "div",
        {
          className: `h-10 w-10 rounded-xl flex items-center justify-center mb-2 ${o}`,
          children: s
        }
      ),
      /* @__PURE__ */ a(He, { className: "text-base font-semibold text-ha-text", children: r }),
      /* @__PURE__ */ a(Ve, { className: "text-xs text-ha-muted pt-1 leading-relaxed", children: n })
    ] }),
    /* @__PURE__ */ a(ot, { className: "mt-4 gap-2", children: [
      /* @__PURE__ */ a(
        T,
        {
          variant: "outline",
          size: "sm",
          disabled: p,
          onClick: v,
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
          className: `text-xs font-medium flex items-center gap-1.5 transition-colors ${u}`,
          children: [
            p ? /* @__PURE__ */ a(ne, { className: "h-3.5 w-3.5 animate-spin" }) : c ? /* @__PURE__ */ a(Ae, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
            /* @__PURE__ */ a("span", { children: c ? d : p ? l : i })
          ]
        }
      )
    ] })
  ] }) });
}, Wn = () => {
  const {
    activeModal: e,
    setActiveModal: t,
    restartNode: r,
    rollbackNode: n,
    getReleaseNotes: s
  } = B(), [o, i] = E(!1), [l, d] = E(null), u = e.node, m = e.type !== null && u !== null;
  q(() => {
    if (e.type === "changelog" && u) {
      i(!0);
      const h = u.latest_version || u.installed_version;
      s(h).then((c) => {
        d(
          c || "No release notes available for this version."
        );
      }).finally(() => i(!1));
    } else
      d(null);
  }, [e.type, u, s]);
  const p = () => {
    t(null);
  };
  return !m || !u ? null : /* @__PURE__ */ a(V, { children: [
    /* @__PURE__ */ a(
      At,
      {
        open: e.type === "restart",
        onClose: p,
        icon: /* @__PURE__ */ a(rt, { className: "h-5 w-5" }),
        iconContainerClass: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
        title: `Restart Controller (${u.mac_suffix})?`,
        description: /* @__PURE__ */ a(V, { children: [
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
      At,
      {
        open: e.type === "rollback",
        onClose: p,
        icon: /* @__PURE__ */ a(hr, { className: "h-5 w-5" }),
        iconContainerClass: "bg-rose-500/10 text-rose-400 border border-rose-500/20",
        title: "Rollback Active Boot Partition?",
        description: /* @__PURE__ */ a(V, { children: [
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
          await n(u.entry_id);
        }
      }
    ),
    e.type === "changelog" && /* @__PURE__ */ a(nt, { open: !0, onOpenChange: p, children: /* @__PURE__ */ a(Le, { className: "max-w-xl bg-ha-card border border-ha-border text-ha-text max-h-[80vh] flex flex-col rounded-xl shadow-2xl", children: [
      /* @__PURE__ */ a(ze, { children: [
        /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ a(ur, { className: "h-5 w-5 text-sky-400" }),
          /* @__PURE__ */ a(He, { className: "text-base text-ha-text font-semibold", children: [
            "Firmware Changelog —",
            " ",
            u.latest_version || u.installed_version
          ] })
        ] }),
        /* @__PURE__ */ a(Ve, { className: "text-xs text-ha-muted mt-1", children: "Official release notes and differential update summary from GitHub Releases." })
      ] }),
      /* @__PURE__ */ a("div", { className: "flex-1 overflow-y-auto my-3 p-3.5 rounded-lg bg-ha-bg border border-ha-border font-mono text-xs text-ha-text whitespace-pre-wrap leading-relaxed select-text shadow-inner", children: o ? /* @__PURE__ */ a("div", { className: "flex items-center justify-center p-8 gap-2 text-ha-muted", children: [
        /* @__PURE__ */ a(ne, { className: "h-4 w-4 animate-spin text-sky-400" }),
        /* @__PURE__ */ a("span", { children: "Loading release notes..." })
      ] }) : l }),
      /* @__PURE__ */ a(ot, { children: /* @__PURE__ */ a(
        T,
        {
          variant: "outline",
          size: "sm",
          onClick: p,
          className: "text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text",
          children: "Close"
        }
      ) })
    ] }) })
  ] });
};
function In(e = /* @__PURE__ */ new Date()) {
  const t = (r, n = 2) => String(r).padStart(n, "0");
  return `${t(e.getHours())}:${t(e.getMinutes())}:${t(e.getSeconds())}.${t(e.getMilliseconds(), 3)}`;
}
const Zn = () => {
  const { activeModal: e, setActiveModal: t, subscribeTerminal: r, sendTerminalData: n } = B(), s = e.type === "terminal" ? e.node : null, o = e.type === "terminal" && s !== null, [i, l] = E([]), [d, u] = E("connecting"), [m, p] = E(""), [h, c] = E(!0), [f, v] = E(!1), [_, y] = E(""), [b, $] = E(!1), k = ie(null);
  q(() => {
    if (!o || !s) return;
    l([]), u("connecting"), p("");
    let g, S = !0;
    return r(
      s.entry_id,
      (w) => {
        S && l((L) => [...L.slice(-499), w]);
      },
      (w) => {
        S && l(w);
      },
      (w, L) => {
        S && (u(
          w
        ), L && p(L));
      }
    ).then((w) => {
      S ? g = w : w();
    }), () => {
      S = !1, g && g();
    };
  }, [o, s, r]), q(() => {
    h && k.current && (k.current.scrollTop = k.current.scrollHeight);
  }, [i, h]);
  const U = () => {
    if (!k.current) return;
    const { scrollTop: g, scrollHeight: S, clientHeight: w } = k.current, L = S - g - w < 40;
    L !== h && c(L);
  }, j = () => {
    t(null);
  }, M = () => {
    if (i.length === 0) return;
    const g = i.map((S) => `[${S.timestamp}] ${S.text}`).join(`
`);
    navigator.clipboard.writeText(g), v(!0), setTimeout(() => v(!1), 2e3);
  }, P = () => {
    l([]);
  }, F = Je(
    async (g) => {
      const S = (g ?? _).trim();
      if (!(!S || !s || b)) {
        $(!0);
        try {
          const w = In();
          l((L) => [
            ...L.slice(-499),
            { timestamp: w, text: `> ${S}`, level: "tx" }
          ]), await n(s.entry_id, S), g || y("");
        } finally {
          $(!1);
        }
      }
    },
    [_, s, b, n]
  );
  return !o || !s ? null : /* @__PURE__ */ a(nt, { open: !0, onOpenChange: j, children: /* @__PURE__ */ a(Le, { className: "max-w-4xl max-h-[92vh] flex flex-col p-4 sm:p-6 bg-slate-950 border border-slate-800 text-slate-100 rounded-xl shadow-2xl", children: [
    /* @__PURE__ */ a(ze, { className: "border-b border-slate-800 pb-3", children: /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ a("div", { className: "h-9 w-9 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center", children: /* @__PURE__ */ a(Ue, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ a(He, { className: "text-base text-white font-semibold flex items-center gap-2", children: [
            /* @__PURE__ */ a("span", { children: "Diagnostic Stream" }),
            /* @__PURE__ */ a("span", { className: "font-mono text-xs font-normal text-slate-400", children: [
              "(",
              s.name || "OpenHVAC",
              " • ",
              s.host,
              ":8888)"
            ] })
          ] }),
          /* @__PURE__ */ a(Ve, { className: "text-xs text-slate-400 mt-0.5", children: "On-demand raw diagnostic TCP stream and RS-485/UART bus monitor" })
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "flex items-center gap-2 pr-6", children: [
        /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono border border-slate-800 bg-slate-900", children: [
          d === "connected" && /* @__PURE__ */ a(V, { children: [
            /* @__PURE__ */ a("span", { className: "relative flex h-2 w-2", children: [
              /* @__PURE__ */ a("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }),
              /* @__PURE__ */ a("span", { className: "relative inline-flex rounded-full h-2 w-2 bg-emerald-500" })
            ] }),
            /* @__PURE__ */ a("span", { className: "text-emerald-400", children: "Online (8888)" })
          ] }),
          d === "connecting" && /* @__PURE__ */ a(V, { children: [
            /* @__PURE__ */ a(ne, { className: "h-3 w-3 animate-spin text-amber-400" }),
            /* @__PURE__ */ a("span", { className: "text-amber-400", children: "Connecting..." })
          ] }),
          d === "disconnected" && /* @__PURE__ */ a(V, { children: [
            /* @__PURE__ */ a(Nt, { className: "h-2 w-2 text-slate-500" }),
            /* @__PURE__ */ a("span", { className: "text-slate-400", children: "Disconnected" })
          ] }),
          d === "error" && /* @__PURE__ */ a(V, { children: [
            /* @__PURE__ */ a(Nt, { className: "h-2 w-2 text-rose-500" }),
            /* @__PURE__ */ a("span", { className: "text-rose-400", title: m, children: "Error" })
          ] })
        ] }),
        /* @__PURE__ */ a(
          T,
          {
            variant: "outline",
            size: "sm",
            onClick: M,
            disabled: i.length === 0,
            className: "h-8 px-2.5 text-xs border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800 flex items-center gap-1.5",
            title: "Copy console logs to clipboard",
            children: f ? /* @__PURE__ */ a(V, { children: [
              /* @__PURE__ */ a(Ae, { className: "h-3.5 w-3.5 text-emerald-400" }),
              /* @__PURE__ */ a("span", { className: "text-emerald-400", children: "Copied" })
            ] }) : /* @__PURE__ */ a(V, { children: [
              /* @__PURE__ */ a(on, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ a("span", { children: "Copy" })
            ] })
          }
        ),
        /* @__PURE__ */ a(
          T,
          {
            variant: "outline",
            size: "sm",
            onClick: P,
            disabled: i.length === 0,
            className: "h-8 px-2.5 text-xs border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800 flex items-center gap-1.5",
            title: "Clear terminal buffer",
            children: [
              /* @__PURE__ */ a(An, { className: "h-3.5 w-3.5" }),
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
            className: `h-8 px-2.5 text-xs border-slate-800 flex items-center gap-1.5 ${h ? "bg-slate-800 text-sky-400 border-sky-500/30" : "bg-slate-900 text-slate-400 hover:bg-slate-800"}`,
            title: "Toggle sticky auto-scroll",
            children: [
              /* @__PURE__ */ a(Ba, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ a("span", { children: h ? "Follow ON" : "Follow OFF" })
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
        children: i.length === 0 ? /* @__PURE__ */ a("div", { className: "h-full flex flex-col items-center justify-center text-slate-500 py-16", children: d === "connecting" ? /* @__PURE__ */ a(V, { children: [
          /* @__PURE__ */ a(ne, { className: "h-6 w-6 animate-spin text-amber-400 mb-2" }),
          /* @__PURE__ */ a("p", { children: [
            "Connecting to ",
            s.host,
            ":8888..."
          ] }),
          /* @__PURE__ */ a("p", { className: "text-[11px] text-slate-600 mt-1", children: "Opening raw TCP diagnostic stream socket on demand" })
        ] }) : /* @__PURE__ */ a(V, { children: [
          /* @__PURE__ */ a(Ue, { className: "h-8 w-8 text-slate-600 mb-2" }),
          /* @__PURE__ */ a("p", { children: "Stream connected. Awaiting HVAC frames or telemetry..." })
        ] }) }) : /* @__PURE__ */ a("div", { className: "space-y-0.5", children: i.map((g, S) => {
          let w = "text-slate-300";
          return g.level === "rx" ? w = "text-emerald-400" : g.level === "tx" ? w = "text-cyan-400" : g.level === "error" ? w = "text-rose-400 font-semibold" : g.level === "warn" ? w = "text-amber-400" : g.level === "system" && (w = "text-purple-400"), /* @__PURE__ */ a(
            "div",
            {
              className: "flex items-start gap-2 py-0.5 hover:bg-slate-900/50 rounded px-1",
              children: [
                /* @__PURE__ */ a("span", { className: "text-slate-600 select-none shrink-0 font-mono text-[11px]", children: g.timestamp }),
                /* @__PURE__ */ a("span", { className: `break-all ${w}`, children: g.text })
              ]
            },
            S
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
            onClick: () => F("status"),
            className: "px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 font-mono text-[11px] transition-colors",
            children: "status"
          }
        ),
        /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            onClick: () => F("reboot"),
            className: "px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 font-mono text-[11px] transition-colors",
            children: "reboot"
          }
        ),
        /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            onClick: () => F("info"),
            className: "px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 font-mono text-[11px] transition-colors",
            children: "info"
          }
        )
      ] }),
      /* @__PURE__ */ a(
        "form",
        {
          onSubmit: (g) => {
            g.preventDefault(), F();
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
                  onChange: (g) => y(g.target.value),
                  placeholder: "Type command or packet bytes (e.g. status) and press Enter...",
                  disabled: d !== "connected" || b,
                  className: "w-full pl-7 pr-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 disabled:opacity-50"
                }
              )
            ] }),
            /* @__PURE__ */ a(
              T,
              {
                type: "submit",
                size: "sm",
                disabled: d !== "connected" || !_.trim() || b,
                className: "h-9 px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium rounded-lg flex items-center gap-1.5",
                children: [
                  b ? /* @__PURE__ */ a(ne, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ a(wn, { className: "h-3.5 w-3.5" }),
                  /* @__PURE__ */ a("span", { children: "Send" })
                ]
              }
            )
          ]
        }
      )
    ] })
  ] }) });
}, Gn = () => {
  const {
    hass: e,
    fleetNodes: t,
    unmanagedCandidates: r,
    isRefreshing: n,
    expandedNodes: s,
    searchQuery: o,
    filterStatus: i,
    selectedBrands: l,
    selectedVersions: d,
    submitting: u,
    errors: m,
    setSearchQuery: p,
    setFilterStatus: h,
    expandAll: c,
    collapseAll: f,
    subscribeFleet: v,
    refreshFleet: _,
    probeNode: y,
    toggleAccordion: b,
    setSelectedBrand: $,
    setSelectedVersion: k,
    flashNode: U,
    batchFlash: j
  } = B(), M = ie(null);
  q(() => {
    let N;
    return v().then((R) => {
      N = R;
    }), y(), () => {
      N && N();
    };
  }, [v, y]), q(() => {
    const N = M.current;
    if (!N) return;
    let R = N.querySelector("ha-menu-button");
    R || (R = document.createElement("ha-menu-button"), N.appendChild(R)), e && (R.hass = e);
  }, [e]);
  const P = le(() => {
    const N = o.toLowerCase().trim();
    return t.filter((R) => {
      if (i === "online" && R.is_online === !1 || i === "offline" && R.is_online !== !1 || i === "outdated" && (!R.latest_version || R.latest_version === R.installed_version))
        return !1;
      if (N) {
        const A = (R.name || "").toLowerCase().includes(N), J = (R.area || "").toLowerCase().includes(N), Nr = (R.host || "").toLowerCase().includes(N), Cr = (R.mac || "").toLowerCase().includes(N), Sr = (R.brand || "").toLowerCase().includes(N), $r = (R.mac_suffix || "").toLowerCase().includes(N);
        return A || J || Nr || Cr || Sr || $r;
      }
      return !0;
    });
  }, [t, o, i]), F = t.length, g = t.filter((N) => N.is_online !== !1).length, S = F - g, w = t.filter(
    (N) => N.latest_version && N.latest_version !== N.installed_version
  ).length, L = t.length > 0 && s.size === t.length;
  return /* @__PURE__ */ a("div", { className: "min-h-full flex flex-col bg-ha-bg text-ha-text font-sans selection:bg-sky-500/30", children: [
    /* @__PURE__ */ a(Wn, {}),
    /* @__PURE__ */ a(Zn, {}),
    /* @__PURE__ */ a("header", { className: "flex items-center justify-between border-b border-ha-border bg-ha-card px-4 sm:px-6 py-4 shadow-sm", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center gap-3.5", children: [
        /* @__PURE__ */ a(
          "div",
          {
            ref: M,
            className: "flex items-center md:hidden"
          }
        ),
        /* @__PURE__ */ a("div", { className: "h-10 w-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0", children: /* @__PURE__ */ a(ke, { className: "h-6 w-6" }) }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ a("h1", { className: "text-lg sm:text-xl font-bold text-ha-text tracking-tight", children: "LinkerLabs Firmware Supervisory" }),
          /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted hidden sm:block", children: "OpenHVAC controller fleet & differential firmware manager" })
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "flex items-center gap-2.5", children: [
        w > 0 && /* @__PURE__ */ a(
          T,
          {
            size: "sm",
            onClick: () => j(),
            className: "hidden md:flex text-sm bg-amber-600 hover:bg-amber-500 text-white font-medium items-center gap-2 h-9 px-3.5",
            children: [
              /* @__PURE__ */ a(pr, { className: "h-4 w-4" }),
              /* @__PURE__ */ a("span", { children: [
                "Update All (",
                w,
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
            disabled: n,
            onClick: () => _(),
            className: "flex items-center gap-2 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 h-9 px-3.5",
            children: [
              /* @__PURE__ */ a(
                bn,
                {
                  className: `h-4 w-4 text-sky-400 ${n ? "animate-spin" : ""}`
                }
              ),
              /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: n ? "Checking Fleet..." : "Refresh" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ a("main", { className: "flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 space-y-5 pb-32", children: [
      /* @__PURE__ */ a(qn, { candidates: r }),
      /* @__PURE__ */ a("div", { className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-ha-card p-3.5 rounded-xl border border-ha-border", children: [
        /* @__PURE__ */ a("div", { className: "relative flex-1 min-w-[220px]", children: [
          /* @__PURE__ */ a(vn, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ha-muted" }),
          /* @__PURE__ */ a(
            "input",
            {
              type: "text",
              value: o,
              onChange: (N) => p(N.target.value),
              placeholder: "Search controllers...",
              className: "w-full pl-10 pr-3.5 py-2 text-sm bg-ha-bg border border-ha-border rounded-lg text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-sky-500/50"
            }
          )
        ] }),
        /* @__PURE__ */ a("div", { className: "flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 select-none", children: [
          /* @__PURE__ */ a(
            he,
            {
              id: "all",
              label: "All",
              count: F,
              active: i === "all",
              onClick: h
            }
          ),
          /* @__PURE__ */ a(
            he,
            {
              id: "outdated",
              label: "Updates",
              count: w,
              active: i === "outdated",
              onClick: h
            }
          ),
          /* @__PURE__ */ a(
            he,
            {
              id: "online",
              label: "Online",
              count: g,
              active: i === "online",
              onClick: h
            }
          ),
          /* @__PURE__ */ a(
            he,
            {
              id: "offline",
              label: "Offline",
              count: S,
              active: i === "offline",
              onClick: h
            }
          ),
          /* @__PURE__ */ a("div", { className: "h-5 w-px bg-ha-border mx-1 shrink-0" }),
          /* @__PURE__ */ a(
            T,
            {
              variant: "outline",
              size: "sm",
              onClick: L ? f : c,
              className: "h-8 px-2.5 text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-white shrink-0 flex items-center gap-1.5",
              children: L ? /* @__PURE__ */ a(V, { children: [
                /* @__PURE__ */ a(Ga, { className: "h-4 w-4" }),
                /* @__PURE__ */ a("span", { className: "hidden md:inline", children: "Collapse" })
              ] }) : /* @__PURE__ */ a(V, { children: [
                /* @__PURE__ */ a(tt, { className: "h-4 w-4" }),
                /* @__PURE__ */ a("span", { className: "hidden md:inline", children: "Expand" })
              ] })
            }
          )
        ] })
      ] }),
      P.length === 0 ? /* @__PURE__ */ a("div", { className: "text-center py-16 border border-dashed border-ha-border rounded-xl bg-ha-card/40 p-8", children: [
        /* @__PURE__ */ a(ke, { className: "h-10 w-10 text-ha-muted mx-auto mb-3 opacity-50" }),
        /* @__PURE__ */ a("p", { className: "text-base font-medium text-ha-text", children: "No matching OpenHVAC controllers found" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted mt-1", children: "Try adjusting your search query or filter status." })
      ] }) : /* @__PURE__ */ a("div", { className: "space-y-4", children: P.map((N) => /* @__PURE__ */ a(
        Un,
        {
          node: N,
          isExpanded: s.has(N.node_id),
          selectedBrand: l[N.node_id] || N.brand,
          selectedVersion: d[N.node_id] || N.latest_version || N.installed_version,
          isSubmitting: !!u[N.node_id],
          errorMessage: m[N.node_id],
          onToggle: b,
          onBrandChange: $,
          onVersionChange: k,
          onFlash: U
        },
        N.node_id
      )) })
    ] })
  ] });
}, kr = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}.\\!container{width:100%!important}.container{width:100%}@media(min-width:640px){.\\!container{max-width:640px!important}.container{max-width:640px}}@media(min-width:768px){.\\!container{max-width:768px!important}.container{max-width:768px}}@media(min-width:1024px){.\\!container{max-width:1024px!important}.container{max-width:1024px}}@media(min-width:1280px){.\\!container{max-width:1280px!important}.container{max-width:1280px}}@media(min-width:1536px){.\\!container{max-width:1536px!important}.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.inset-0{inset:0}.left-0{left:0}.left-3{left:.75rem}.left-3\\.5{left:.875rem}.right-2\\.5{right:.625rem}.right-4{right:1rem}.top-1\\/2{top:50%}.top-4{top:1rem}.top-full{top:100%}.z-50{z-index:50}.m-0{margin:0}.m-2{margin:.5rem}.-mx-1{margin-left:-.25rem;margin-right:-.25rem}.mx-1{margin-left:.25rem;margin-right:.25rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-3{margin-top:.75rem;margin-bottom:.75rem}.mb-1\\.5{margin-bottom:.375rem}.mb-2{margin-bottom:.5rem}.mb-3{margin-bottom:.75rem}.mb-4{margin-bottom:1rem}.mb-6{margin-bottom:1.5rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.mr-1{margin-right:.25rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-1\\.5{margin-top:.375rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.block{display:block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.h-10{height:2.5rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-full{height:100%}.h-px{height:1px}.max-h-64{max-height:16rem}.max-h-\\[58vh\\]{max-height:58vh}.max-h-\\[80vh\\]{max-height:80vh}.max-h-\\[92vh\\]{max-height:92vh}.min-h-\\[360px\\]{min-height:360px}.min-h-full{min-height:100%}.min-h-screen{min-height:100vh}.w-10{width:2.5rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-5{width:1.25rem}.w-6{width:1.5rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-full{width:100%}.w-px{width:1px}.min-w-0{min-width:0px}.min-w-\\[220px\\]{min-width:220px}.min-w-\\[8rem\\]{min-width:8rem}.max-w-4xl{max-width:56rem}.max-w-6xl{max-width:72rem}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-xl{max-width:36rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-pointer{cursor:pointer}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-text{-webkit-user-select:text;-moz-user-select:text;user-select:text}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.items-stretch{align-items:stretch}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-3\\.5{gap:.875rem}.gap-4{gap:1rem}.space-y-0\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.125rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.125rem * var(--tw-space-y-reverse))}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-2\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.625rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.625rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-3\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.875rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.875rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.self-start{align-self:flex-start}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre-wrap{white-space:pre-wrap}.break-all{word-break:break-all}.rounded{border-radius:.25rem}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-sm{border-radius:calc(var(--radius) - 4px)}.rounded-xl{border-radius:.75rem}.border{border-width:1px}.border-b{border-bottom-width:1px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-amber-500\\/20{border-color:#f59e0b33}.border-amber-500\\/30{border-color:#f59e0b4d}.border-amber-500\\/40{border-color:#f59e0b66}.border-border{border-color:hsl(var(--border))}.border-cyan-500\\/30{border-color:#06b6d44d}.border-emerald-500\\/20{border-color:#10b98133}.border-emerald-500\\/30{border-color:#10b9814d}.border-ha-border{border-color:var(--ha-card-border)}.border-indigo-500\\/30{border-color:#6366f14d}.border-rose-500\\/20{border-color:#f43f5e33}.border-rose-500\\/30{border-color:#f43f5e4d}.border-rose-900\\/50{border-color:#88133780}.border-sky-500\\/30{border-color:#0ea5e94d}.border-sky-500\\/40{border-color:#0ea5e966}.border-slate-700{--tw-border-opacity: 1;border-color:rgb(51 65 85 / var(--tw-border-opacity, 1))}.border-slate-700\\/50{border-color:#33415580}.border-slate-700\\/60{border-color:#33415599}.border-slate-800{--tw-border-opacity: 1;border-color:rgb(30 41 59 / var(--tw-border-opacity, 1))}.border-slate-800\\/80{border-color:#1e293bcc}.border-transparent{border-color:transparent}.bg-\\[\\#070a10\\]{--tw-bg-opacity: 1;background-color:rgb(7 10 16 / var(--tw-bg-opacity, 1))}.bg-amber-500\\/10{background-color:#f59e0b1a}.bg-amber-500\\/20{background-color:#f59e0b33}.bg-amber-600{--tw-bg-opacity: 1;background-color:rgb(217 119 6 / var(--tw-bg-opacity, 1))}.bg-black\\/80{background-color:#000c}.bg-card{background-color:hsl(var(--card))}.bg-cyan-500\\/10{background-color:#06b6d41a}.bg-destructive{background-color:hsl(var(--destructive))}.bg-emerald-400{--tw-bg-opacity: 1;background-color:rgb(52 211 153 / var(--tw-bg-opacity, 1))}.bg-emerald-500{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.bg-emerald-500\\/10{background-color:#10b9811a}.bg-emerald-600{--tw-bg-opacity: 1;background-color:rgb(5 150 105 / var(--tw-bg-opacity, 1))}.bg-ha-bg{background-color:var(--ha-bg)}.bg-ha-border{background-color:var(--ha-card-border)}.bg-ha-card{background-color:var(--ha-card)}.bg-indigo-500\\/10{background-color:#6366f11a}.bg-primary{background-color:hsl(var(--primary))}.bg-rose-500{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.bg-rose-500\\/10{background-color:#f43f5e1a}.bg-rose-500\\/20{background-color:#f43f5e33}.bg-rose-600{--tw-bg-opacity: 1;background-color:rgb(225 29 72 / var(--tw-bg-opacity, 1))}.bg-rose-600\\/20{background-color:#e11d4833}.bg-rose-950\\/40{background-color:#4c051966}.bg-rose-950\\/60{background-color:#4c051999}.bg-secondary{background-color:hsl(var(--secondary))}.bg-sky-400{--tw-bg-opacity: 1;background-color:rgb(56 189 248 / var(--tw-bg-opacity, 1))}.bg-sky-500{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.bg-sky-500\\/10{background-color:#0ea5e91a}.bg-sky-500\\/15{background-color:#0ea5e926}.bg-sky-600{--tw-bg-opacity: 1;background-color:rgb(2 132 199 / var(--tw-bg-opacity, 1))}.bg-slate-800{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.bg-slate-800\\/80{background-color:#1e293bcc}.bg-slate-900{--tw-bg-opacity: 1;background-color:rgb(15 23 42 / var(--tw-bg-opacity, 1))}.bg-slate-900\\/90{background-color:#0f172ae6}.bg-slate-950{--tw-bg-opacity: 1;background-color:rgb(2 6 23 / var(--tw-bg-opacity, 1))}.bg-transparent{background-color:transparent}.bg-white\\/20{background-color:#fff3}.bg-gradient-to-r{background-image:linear-gradient(to right,var(--tw-gradient-stops))}.from-sky-500{--tw-gradient-from: #0ea5e9 var(--tw-gradient-from-position);--tw-gradient-to: rgb(14 165 233 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.to-blue-600{--tw-gradient-to: #2563eb var(--tw-gradient-to-position)}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-6{padding:1.5rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-8{padding-left:2rem;padding-right:2rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-16{padding-top:4rem;padding-bottom:4rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-4{padding-top:1rem;padding-bottom:1rem}.pb-1{padding-bottom:.25rem}.pb-3{padding-bottom:.75rem}.pb-32{padding-bottom:8rem}.pl-10{padding-left:2.5rem}.pl-3{padding-left:.75rem}.pl-7{padding-left:1.75rem}.pr-3{padding-right:.75rem}.pr-3\\.5{padding-right:.875rem}.pr-6{padding-right:1.5rem}.pr-8{padding-right:2rem}.pt-0{padding-top:0}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.text-left{text-align:left}.text-center{text-align:center}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.font-sans{font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-base{font-size:1rem;line-height:1.5rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xs{font-size:.75rem;line-height:1rem}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.leading-none{line-height:1}.leading-relaxed{line-height:1.625}.tracking-tight{letter-spacing:-.025em}.tracking-wider{letter-spacing:.05em}.text-amber-100{--tw-text-opacity: 1;color:rgb(254 243 199 / var(--tw-text-opacity, 1))}.text-amber-200{--tw-text-opacity: 1;color:rgb(253 230 138 / var(--tw-text-opacity, 1))}.text-amber-200\\/80{color:#fde68acc}.text-amber-300{--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.text-amber-400{--tw-text-opacity: 1;color:rgb(251 191 36 / var(--tw-text-opacity, 1))}.text-card-foreground{color:hsl(var(--card-foreground))}.text-cyan-400{--tw-text-opacity: 1;color:rgb(34 211 238 / var(--tw-text-opacity, 1))}.text-destructive-foreground{color:hsl(var(--destructive-foreground))}.text-emerald-300{--tw-text-opacity: 1;color:rgb(110 231 183 / var(--tw-text-opacity, 1))}.text-emerald-400{--tw-text-opacity: 1;color:rgb(52 211 153 / var(--tw-text-opacity, 1))}.text-foreground{color:hsl(var(--foreground))}.text-ha-muted{color:var(--ha-text-secondary)}.text-ha-text{color:var(--ha-text-primary)}.text-indigo-300{--tw-text-opacity: 1;color:rgb(165 180 252 / var(--tw-text-opacity, 1))}.text-muted-foreground{color:hsl(var(--muted-foreground))}.text-primary{color:hsl(var(--primary))}.text-primary-foreground{color:hsl(var(--primary-foreground))}.text-purple-400{--tw-text-opacity: 1;color:rgb(192 132 252 / var(--tw-text-opacity, 1))}.text-rose-200{--tw-text-opacity: 1;color:rgb(254 205 211 / var(--tw-text-opacity, 1))}.text-rose-300{--tw-text-opacity: 1;color:rgb(253 164 175 / var(--tw-text-opacity, 1))}.text-rose-300\\/80{color:#fda4afcc}.text-rose-400{--tw-text-opacity: 1;color:rgb(251 113 133 / var(--tw-text-opacity, 1))}.text-rose-400\\/60{color:#fb718599}.text-rose-500{--tw-text-opacity: 1;color:rgb(244 63 94 / var(--tw-text-opacity, 1))}.text-secondary-foreground{color:hsl(var(--secondary-foreground))}.text-sky-300{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.text-sky-400{--tw-text-opacity: 1;color:rgb(56 189 248 / var(--tw-text-opacity, 1))}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-300{--tw-text-opacity: 1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-slate-600{--tw-text-opacity: 1;color:rgb(71 85 105 / var(--tw-text-opacity, 1))}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-75{opacity:.75}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-inner{--tw-shadow: inset 0 2px 4px 0 rgb(0 0 0 / .05);--tw-shadow-colored: inset 0 2px 4px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-100{transition-duration:.1s}.duration-150{transition-duration:.15s}.duration-200{transition-duration:.2s}.duration-300{transition-duration:.3s}@keyframes enter{0%{opacity:var(--tw-enter-opacity, 1);transform:translate3d(var(--tw-enter-translate-x, 0),var(--tw-enter-translate-y, 0),0) scale3d(var(--tw-enter-scale, 1),var(--tw-enter-scale, 1),var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity, 1);transform:translate3d(var(--tw-exit-translate-x, 0),var(--tw-exit-translate-y, 0),0) scale3d(var(--tw-exit-scale, 1),var(--tw-exit-scale, 1),var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))}}.animate-in{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.fade-in{--tw-enter-opacity: 0}.fade-in-50{--tw-enter-opacity: .5}.zoom-in-95{--tw-enter-scale: .95}.duration-100{animation-duration:.1s}.duration-150{animation-duration:.15s}.duration-200{animation-duration:.2s}.duration-300{animation-duration:.3s}:host{display:block;height:100%;box-sizing:border-box;overflow-y:auto;-webkit-overflow-scrolling:touch}:host,:root,.openhvac-scope,#ha-portal-root{--radius: .5rem;--ha-bg: var(--primary-background-color, #0b0f19);--ha-card: var(--card-background-color, var(--ha-card-background, #111827));--ha-card-subtle: var(--secondary-background-color, #1a2234);--ha-card-border: var(--divider-color, rgba(255, 255, 255, .12));--ha-primary: var(--primary-color, #0284c7);--ha-text-primary: var(--primary-text-color, #f3f4f6);--ha-text-secondary: var(--secondary-text-color, #9ca3af);--ha-success: var(--success-color, #10b981);--ha-warning: var(--warning-color, #f59e0b);--ha-error: var(--error-color, #ef4444);font-size:14px;line-height:1.5;font-family:var(--ha-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif);color:var(--ha-text-primary);background-color:var(--ha-bg)}.ha-react-app-root{min-height:100%;width:100%;box-sizing:border-box}*,*:before,*:after{box-sizing:border-box}::-webkit-scrollbar{width:6px;height:6px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#ffffff26;border-radius:3px}::-webkit-scrollbar-thumb:hover{background:#ffffff4d}.selection\\:bg-sky-500 *::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500 *::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30 *::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30 *::selection{background-color:#0ea5e94d}.selection\\:text-white *::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white *::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:bg-sky-500::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30::selection{background-color:#0ea5e94d}.selection\\:text-white::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.placeholder\\:text-slate-600::-moz-placeholder{--tw-text-opacity: 1;color:rgb(71 85 105 / var(--tw-text-opacity, 1))}.placeholder\\:text-slate-600::placeholder{--tw-text-opacity: 1;color:rgb(71 85 105 / var(--tw-text-opacity, 1))}.hover\\:bg-accent:hover{background-color:hsl(var(--accent))}.hover\\:bg-amber-500:hover{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.hover\\:bg-destructive\\/80:hover{background-color:hsl(var(--destructive) / .8)}.hover\\:bg-destructive\\/90:hover{background-color:hsl(var(--destructive) / .9)}.hover\\:bg-emerald-500:hover{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.hover\\:bg-primary\\/80:hover{background-color:hsl(var(--primary) / .8)}.hover\\:bg-primary\\/90:hover{background-color:hsl(var(--primary) / .9)}.hover\\:bg-rose-500:hover{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.hover\\:bg-rose-500\\/30:hover{background-color:#f43f5e4d}.hover\\:bg-rose-600\\/40:hover{background-color:#e11d4866}.hover\\:bg-secondary\\/80:hover{background-color:hsl(var(--secondary) / .8)}.hover\\:bg-sky-500:hover{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-700:hover{--tw-bg-opacity: 1;background-color:rgb(51 65 85 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800:hover{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800\\/30:hover{background-color:#1e293b4d}.hover\\:bg-slate-800\\/40:hover{background-color:#1e293b66}.hover\\:bg-slate-900\\/50:hover{background-color:#0f172a80}.hover\\:from-sky-400:hover{--tw-gradient-from: #38bdf8 var(--tw-gradient-from-position);--tw-gradient-to: rgb(56 189 248 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.hover\\:to-blue-500:hover{--tw-gradient-to: #3b82f6 var(--tw-gradient-to-position)}.hover\\:text-accent-foreground:hover{color:hsl(var(--accent-foreground))}.hover\\:text-ha-text:hover{color:var(--ha-text-primary)}.hover\\:text-white:hover{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:underline:hover{text-decoration-line:underline}.focus\\:border-emerald-500\\/50:focus{border-color:#10b98180}.focus\\:border-sky-500\\/50:focus{border-color:#0ea5e980}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-1:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-emerald-500\\/30:focus{--tw-ring-color: rgb(16 185 129 / .3)}.focus\\:ring-ring:focus{--tw-ring-color: hsl(var(--ring))}.focus\\:ring-sky-500:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(14 165 233 / var(--tw-ring-opacity, 1))}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-1:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-color: hsl(var(--ring))}.active\\:bg-rose-500\\/40:active{background-color:#f43f5e66}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-50:disabled{opacity:.5}@media(min-width:640px){.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:self-center{align-self:center}.sm\\:p-5{padding:1.25rem}.sm\\:p-6{padding:1.5rem}.sm\\:px-6{padding-left:1.5rem;padding-right:1.5rem}.sm\\:pb-0{padding-bottom:0}.sm\\:text-left{text-align:left}.sm\\:text-xl{font-size:1.25rem;line-height:1.75rem}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}.md\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}}@media(min-width:1024px){.lg\\:grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}}', Kn = or({
  component: Gn,
  styles: kr,
  onHassChange: (e) => B.getState().setHass(e)
}), Qn = ({
  hass: e,
  config: t
}) => {
  const r = B((A) => A.hass), n = B((A) => A.selectedBrands), s = B((A) => A.selectedVersions), o = B((A) => A.submitting), i = B((A) => A.errors), l = B((A) => A.setSelectedBrand), d = B((A) => A.setSelectedVersion), u = B((A) => A.flashEntity), m = e || r, p = de.useMemo(() => {
    if (t?.entity) return t.entity;
    if (m?.states) {
      const A = Object.keys(m.states).find(
        (J) => J.startsWith("update.linkerlabs_") || J.startsWith("update.") && J.includes("openhvac")
      );
      return A || Object.keys(m.states).find((J) => J.startsWith("update."));
    }
  }, [t?.entity, m?.states]), h = p ? m?.states[p] : void 0, c = h?.attributes || {}, f = !!(h && h.state !== "unavailable"), v = Math.min(Math.max(c.update_percentage ?? 0, 0), 100), _ = !!(c.in_progress || p && o[p]), y = (c.current_brand || "mitsubishi").toLowerCase(), b = c.installed_version || (h?.state !== "off" && h?.state !== "on" && h?.state !== "unavailable" ? h?.state : "v1.0.0") || "v1.0.0", $ = c.hw_revision || "Rev 1.0", k = c.active_partition || "ota_0", U = c.status_message || `Flashing target partition (${v}%)...`, j = c.available_brands && c.available_brands.length > 0 ? c.available_brands : ["mitsubishi", "daikin", "panasonic", "hisense", "midea"], M = c.available_versions && c.available_versions.length > 0 ? c.available_versions : [b, c.latest_version].filter(Boolean);
  if (q(() => {
    if (p) {
      if (!n[p] && j.length > 0) {
        const A = j.includes(y) ? y : j[0];
        l(p, A);
      }
      if (!s[p] && M.length > 0) {
        const A = c.latest_version || b;
        d(p, A);
      }
    }
  }, [
    p,
    n,
    s,
    j,
    M,
    y,
    b,
    c.latest_version,
    l,
    d
  ]), !m || !p)
    return /* @__PURE__ */ a("div", { className: "p-4 text-xs text-ha-muted", children: "Searching for OpenHVAC firmware entities..." });
  if (!h)
    return /* @__PURE__ */ a("div", { className: "p-4 text-xs text-rose-400", children: [
      "Entity ",
      /* @__PURE__ */ a("strong", { children: p }),
      " not found in Home Assistant."
    ] });
  const P = n[p] || y, F = s[p] || c.latest_version || b, g = !!o[p], S = i[p], w = t?.title || c.device_name || (c.mac_suffix ? `OpenHVAC — ${c.mac_suffix}` : "OpenHVAC"), L = [
    c.serial_number ? `SN: ${c.serial_number}` : "Firmware Manager",
    c.area ? `Area: ${c.area}` : null,
    c.ip_address ? c.ip_address : null
  ].filter(Boolean), N = () => {
    u(p, P, F);
  }, R = !!c.latest_version && c.latest_version !== b;
  return /* @__PURE__ */ a("div", { className: "rounded-xl border border-ha-border bg-ha-card text-ha-text shadow-sm p-4 space-y-4 font-sans select-none", children: [
    /* @__PURE__ */ a("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ a("div", { className: "h-8 w-8 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0", children: /* @__PURE__ */ a(ke, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ a("h3", { className: "text-sm font-semibold text-ha-text tracking-tight", children: w }),
          /* @__PURE__ */ a("p", { className: "text-[11px] text-ha-muted", children: L.join(" • ") })
        ] })
      ] }),
      /* @__PURE__ */ a(En, { rev: $ })
    ] }),
    /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center gap-1.5", children: [
      c.mac_suffix && /* @__PURE__ */ a("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60", children: [
        "SN: ",
        c.mac_suffix
      ] }),
      /* @__PURE__ */ a(Fn, { isOnline: f }),
      /* @__PURE__ */ a(br, { brand: y }),
      /* @__PURE__ */ a(xr, { slot: k }),
      /* @__PURE__ */ a(_r, { version: b, hasUpdate: R }),
      /* @__PURE__ */ a("span", { className: "text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 font-medium", children: [
        /* @__PURE__ */ a(Ya, { className: "h-3 w-3" }),
        " CRC-32 OK"
      ] })
    ] }),
    /* @__PURE__ */ a(
      yr,
      {
        id: p,
        currentBrand: y,
        currentVersion: b,
        latestVersion: c.latest_version,
        availableBrands: j,
        availableVersions: M,
        isOnline: f,
        isFlashing: _,
        progress: v,
        statusMessage: U,
        selectedBrand: P,
        selectedVersion: F,
        isSubmitting: g,
        errorMessage: S,
        onBrandChange: (A) => l(p, A),
        onVersionChange: (A) => d(p, A),
        onFlash: N,
        buttonLabel: "Flash Engine via LAN",
        compact: !0
      }
    )
  ] });
}, Xn = or({
  component: Qn,
  styles: kr,
  cardSize: 4,
  getStubConfig: (e, t) => {
    if (t && t.length > 0) {
      const r = t.find(
        (n) => n.includes("firmware") || n.startsWith("update.")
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
  customElements.get("openhvac-card") || customElements.define("openhvac-card", Xn);
} catch {
}
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", Kn);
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
  _a as HassErrorBoundary,
  Xn as OpenHVACCard,
  Kn as OpenHVACPanel,
  nr as PortalContext,
  ba as PortalProvider,
  va as adoptStylesheet,
  xa as createAdoptedStylesheet,
  or as createHassElement,
  ga as usePortalContainer
};
