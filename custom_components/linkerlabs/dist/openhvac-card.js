var v, Ht, Y, je, xe, Rt, be, Ft, Ze, Ee, Vt, Se = Symbol.for("pv"), we = {}, ve = [], Rr = /^m(i|n|o|s|text|space)$/, $e = Array.isArray, Ae = ve.slice, Q = Object.assign;
function te(e) {
  e && e.parentNode && e.remove();
}
function Z(e, t, r) {
  var n, s, o, i = {}, l = arguments.length;
  for (o in t) o == "key" ? n = t[o] : o == "ref" && typeof e != "function" ? s = t[o] : i[o] = t[o];
  return l > 2 && (i.children = l > 3 ? Ae.call(arguments, 2) : r), re(e, i, n, s, null);
}
function Fr(e, t, r) {
  var n, s, o, i = Q({}, e.props), l = arguments.length;
  for (o in t) o == "key" ? n = t[o] : o == "ref" && typeof e.type != "function" ? s = t[o] : i[o] = t[o];
  return l > 2 && (i.children = l > 3 ? Ae.call(arguments, 2) : r), re(e.type, i, n !== void 0 ? n : e.key, s !== void 0 ? s : e.ref, null);
}
function re(e, t, r, n, s) {
  var o = { type: e, props: t, key: r, ref: n, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: Se, __v: s || ++Ht, __i: -1, __u: 0 };
  return !s && v.vnode && v.vnode(o), o;
}
function Vr() {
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
function Tr(e) {
  var t, r = e.__v, n = r.__e, s = [], o = [], i = e.__P;
  i && ((t = Q({ constructor: Se }, r)).__v = r.__v + 1, v.vnode && v.vnode(t), Ke(i, t, r, e.__n, i.namespaceURI, 32 & r.__u ? [n] : null, s, n || X(r), 32 & r.__u, o), t.__v = r.__v, t.__.__k[t.__i] = t, Dt(s, t, o), r.__ = r.__e = null, t.__e != n && Tt(t));
}
function Tt(e) {
  if ((e = e.__) && e.__c && !e.props.__P) return e.__e = null, e.__k.some(function(t) {
    return t && (e.__e = t.__e);
  }), Tt(e);
}
function Oe(e) {
  (8 & e.__g || (e.__g |= 8, Y.push(e), xe++)) && je == v.debounceRendering || ((je = v.debounceRendering) || queueMicrotask)(Bt);
}
function Bt() {
  try {
    for (var e, t = 1; Y.length; ) Y.length > t && Y.sort(Rt), e = Y.shift(), t = Y.length, 8 & e.__g && Tr(e);
  } finally {
    (xe = Y.length) && (je || queueMicrotask)(Bt);
  }
}
function jt(e, t, r, n, s, o, i, l, d, m, u) {
  var p, f, c, h, x, g, _ = n.__k || ve, w = t.length;
  for (d = Br(r, t, _, d, w), p = 0; p < w; p++) (c = r.__k[p]) != null && (f = ~c.__i && _[c.__i] || we, c.__i = p, g = Ke(e, c, f, s, o, i, l, d, m, u), h = c.__e, (f.ref != c.ref || 8 & f.__u) && (f.ref && Ye(f.ref, null, c, f), c.ref && u.push(c.ref, c.__c || h, c)), x = x || h, 4 & c.__u ? (d = Et(c, d, e, !f.__v), f.__e && (f.__e = null)) : typeof c.type == "function" && g !== void 0 ? d = g : h && (d = h.nextSibling), c.__u &= -21);
  return r.__e = x, d;
}
function Br(e, t, r, n, s) {
  var o, i, l, d, m, u, p, f, c, h = r.length, x = h, g = 0, _ = 0, w = e.__k = Array(s);
  for (o = 0; o < s; o++) (i = t[o]) != null && typeof i != "boolean" && typeof i != "function" ? (typeof i != "object" || i.constructor === String ? i = w[o] = re(null, i) : $e(i) ? i = w[o] = re(M, { children: i }) : i.constructor === Se && i.__b ? i = w[o] = re(i.type, i.props, i.key, i.ref, i.__v) : w[o] = i, d = o + g, i.__ = e, i.__b = e.__b + 1, l = null, ~(m = i.__i = jr(i, r, d, x)) && (x--, (l = r[m]) && (l.__u |= 2)), l && l.__v ? (i.__u |= 16, m == d - 1 ? g-- : m == d + 1 ? g++ : m != d && (m > d ? g-- : g++, _ = 1)) : (~m || (s > h ? g-- : s < h && g++), typeof i.type != "function" && (i.__u |= 4))) : w[o] = null;
  if (_) {
    for (u = [], p = [], o = 0; o < s; o++) if ((i = w[o]) && 16 & i.__u) {
      for (g = 0, f = u.length; g < f; ) u[c = g + f >> 1] < i.__i ? g = c + 1 : f = c;
      u[g] = i.__i, p[o] = g + 1;
    }
    for (g = u.length; o--; ) p[o] && (p[o] == g ? g-- : w[o].__u |= 4);
  }
  if (x) for (o = 0; o < h; o++) !(l = r[o]) || 2 & l.__u || (l.__e == n && (n = X(l)), Qe(l, l));
  return n;
}
function Et(e, t, r, n) {
  var s, o, i, l;
  if (typeof e.type == "function") {
    if (e.props.__P) return t;
    if (s = e.__k) for (o = 0; o < s.length; o++) s[o] && (s[o].__ = e, t = Et(s[o], t, r, !1));
    return t;
  }
  for (t && !t.parentNode && (t = X(e)) && !t.parentNode && (t = null), i = e.__e, l = t; l && l.nodeType == 8; ) l = l.nextSibling;
  for (i != l && (!n && r.moveBefore && i.parentNode ? r.moveBefore(i, t) : r.insertBefore(i, t || null)), t = i; (t = t && t.nextSibling) && t.nodeType == 8 && !t.data.startsWith("$s"); ) ;
  return t;
}
function ae(e, t) {
  return t = t || [], e != null && typeof e != "boolean" && ($e(e) ? e.some(function(r) {
    ae(r, t);
  }) : t.push(e)), t;
}
function jr(e, t, r, n) {
  var s, o = e.key, i = e.type, l = t[r], d = l && !(2 & l.__u);
  if (l === null && o == null || d && o == l.key && i == l.type) return r;
  if (n > (d ? 1 : 0)) {
    for (s = r - 1; s >= 0; s--) if ((l = t[s]) && !(2 & l.__u) && o == l.key && i == l.type) return s;
    for (s = r + 1; s < t.length; s++) if ((l = t[s]) && !(2 & l.__u) && o == l.key && i == l.type) return s;
  }
  return -1;
}
function dt(e, t, r) {
  r == null && (r = ""), t[0] == "-" ? e.setProperty(t, r) : e[t] = r;
}
function he(e, t, r, n, s) {
  var o, i;
  if (t == "style") if (typeof r == "string") e.style.cssText = r;
  else {
    if (typeof n == "string" && (e.style.cssText = n = ""), n) for (t in n) r && t in r || dt(e.style, t);
    if (r) for (t in r) n && r[t] == n[t] || dt(e.style, t, r[t]);
  }
  else if (t[0] == "o" && t[1] == "n") typeof r != "function" && (r = null), typeof n != "function" && (n = null), (e.__e || (e.__e = {}))[t] = r, r && n || (i = Ee[t] || (Ee[t] = Er(t)), (e.__a || (e.__a = {}))[t] = Ze, o = t != (t = t.replace(Ft, "$1")), (t = t.slice(2))[0] < "a" && (t = t.toLowerCase()), r ? e.addEventListener(t, i, o) : e.removeEventListener(t, i, o));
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
function Er(e) {
  return function(t) {
    var r = this.__e;
    if (r) {
      if (r = r[e], t[be] == null) t[be] = Ze++;
      else if (t[be] < this.__a[e]) return;
      return r(v.event ? v.event(t) : t);
    }
  };
}
function Ke(e, t, r, n, s, o, i, l, d, m) {
  var u, p, f, c, h, x, g, _, w, $, k, U, E, H, F, V, b, C, y = t.type;
  if (t.constructor !== Se) return null;
  128 & r.__u && (d = 32 & r.__u, u = r.__c.__z) && (t.__u |= d, p = o = [], u.nodeType == 8 ? l = ge(u, o) : o.push(u), l = o[0] || l), (u = v.__b) && u(t);
  e: if (typeof y == "function") {
    f = i.length;
    try {
      if (_ = t.props, w = (u = y.prototype) && u.render, $ = (u = y.contextType) && n[u.__c], k = u ? $ ? $.props.value : u.__ : n, (c = r.__c) ? (t.__c = c, 2 & c.__g && (c.__g |= 1)) : (w ? t.__c = c = new y(_, k) : (t.__c = c = new W(_, k), c.constructor = y, c.render = Dr), $ && $.sub(c), c.state || (c.state = {}), c.__n = n, c.__g |= 8, c.__h = [], c.__k = []), w && (c.__s || (c.__s = c.state), y.getDerivedStateFromProps && (c.__s == c.state && (c.__s = Q({}, c.__s)), Q(c.__s, y.getDerivedStateFromProps(_, c.__s)))), h = c.props, x = c.state, c.__v = t, r.__c) {
        if (_ !== h && w && !y.getDerivedStateFromProps && c.componentWillReceiveProps && c.componentWillReceiveProps(_, k), t.__v == r.__v && !(8 & c.__g) || !(4 & c.__g) && c.shouldComponentUpdate && c.shouldComponentUpdate(_, c.__s, k) === !1) {
          t.__v != r.__v && (c.props = _, c.state = c.__s, c.__g &= -9), t.__e = r.__e, t.__k = r.__k, t.__k.some(function(L) {
            L && (L.__ = t);
          }), ve.push.apply(c.__h, c.__k), c.__k = [], c.__h.length && i.push(c), l = X(r);
          break e;
        }
        c.componentWillUpdate && c.componentWillUpdate(_, c.__s, k), w && c.componentDidUpdate && c.__h.push(function() {
          c.componentDidUpdate(h, x, g);
        });
      } else w && !y.getDerivedStateFromProps && c.componentWillMount && c.componentWillMount(), w && c.componentDidMount && c.__h.push(c.componentDidMount);
      c.context = k, c.props = _, c.__P = e, c.__g &= -5, U = v.__r, E = w ? 25 : 0;
      do
        c.__g &= -9, U && U(t), u = c.render(c.props, c.state = c.__s, c.context);
      while (8 & c.__g && ++E < 25);
      w && (ve.push.apply(c.__h, c.__k), c.__k = []), c.state = c.__s, c.getChildContext && (n = Q({}, n, c.getChildContext())), w && r.__c && c.getSnapshotBeforeUpdate && (g = c.getSnapshotBeforeUpdate(h, x)), H = u && u.type === M && u.key == null ? u.props.children : u, _.__P && (u = l, s = (e = _.__P).namespaceURI, d = o = null, r.props && r.props.__P != e && (r.__k.some(function(L) {
        L && Qe(L, L);
      }), r.__k = null), l = r.__k ? X(r, 0) : null), l = jt(e, $e(H) ? H : [H], t, r, n, s, o, i, l, d, m), _.__P && (t.__e = null, l = u), t.__u &= -161, p && p.some(te), c.__h.length && i.push(c), 1 & c.__g && (c.__g &= -4);
    } catch (L) {
      if (i.length = f, t.__v = null, d || o) if (L && L.then) {
        if (t.__u |= 128 | d, o) {
          for (~(b = o.indexOf(l || void 0)) || (b = o.length); (C = o[b - 1]) && C.nodeType == 8; ) b--;
          for (; b < o.length; b++) if (C = o[b]) if (o[b] = null, F) {
            if (C == V) break;
          } else {
            if (C.nodeType != 8) break;
            C.data.startsWith("$s") && (V = ge(F = C));
          }
        }
        if (!F) {
          for (; l && l.nodeType == 8 && l.nextSibling; ) l = l.nextSibling;
          F = l;
        }
        (u = ge(F = t.__c.__z || (t.__c.__z = F))) ? (t.__e = F, l = u) : t.__e = l, l = l && l.nextSibling;
      } else o && o.some(te);
      else t.__e = r.__e;
      t.__k || (t.__k = r.__k || []), L && L.then || Ot(t), v.__e(L, t, r);
    }
  } else l = t.__e = Or(r.__e, t, r, n, s, o, i, d, m, e);
  return (u = v.diffed) && u(t), l;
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
function Ot(e) {
  e && (e.__c && (e.__c.__g |= 4), e.__k && e.__k.some(Ot));
}
function Dt(e, t, r) {
  for (var n = 0; n < r.length; ) Ye(r[n++], r[n++], r[n++]);
  v.__c && v.__c(t, e), e.some(function(s) {
    try {
      e = s.__h, s.__h = [], e.some(function(o) {
        o.call(s);
      });
    } catch (o) {
      v.__e(o, s.__v);
    }
  });
}
function Or(e, t, r, n, s, o, i, l, d, m) {
  var u, p, f, c, h, x, g, _, w = r.props || we, $ = t.props, k = t.type;
  if (k == "svg" ? s = "http://www.w3.org/2000/svg" : k == "math" ? s = "http://www.w3.org/1998/Math/MathML" : s || (s = "http://www.w3.org/1999/xhtml"), o) {
    for (u = 0; u < o.length; u++) if ((h = o[u]) && (k ? h.localName == k : h.nodeType == 3)) {
      e = h, o[u] = null;
      break;
    }
  }
  if (!e) {
    if (_ = m.ownerDocument || document, !k) return _.createTextNode($);
    e = _.createElementNS(s, k, $.is ? $ : m), l && (v.__m && v.__m(t, o), l = !1), o = null;
  }
  if (k) {
    if (m = k == "template" && e.content || e, o = k == "textarea" && $.defaultValue != null ? null : o && Ae.call(m.childNodes), !l && o) for (w = {}, u = 0; u < e.attributes.length; u++) w[(h = e.attributes[u]).name] = h.value;
    for (u in w) h = w[u], u == "dangerouslySetInnerHTML" ? f = h : u == "children" || u in $ || u == "value" && "defaultValue" in $ || u == "checked" && "defaultChecked" in $ || he(e, u, null, h, s);
    for (u in $) h = $[u], u == "children" ? c = h : u == "dangerouslySetInnerHTML" ? p = h : u == "value" ? x = h : u == "checked" ? g = h : l && typeof h != "function" || w[u] === h || he(e, u, h, w[u], s);
    p ? (l || f && (p.__html == f.__html || p.__html == e.innerHTML) || (e.innerHTML = p.__html), t.__k = []) : (f && (e.textContent = ""), (k == "foreignObject" || s == "http://www.w3.org/1998/Math/MathML" && Rr.test(k)) && (s = "http://www.w3.org/1999/xhtml"), jt(m, $e(c) ? c : [c], t, r, n, s, o, i, o ? o[0] : r.__k && X(r, 0), l, d), o && o.some(te)), l && k != "textarea" || (u = "value", k == "progress" && x == null ? e.removeAttribute(u) : x == null || x === e[u] && (k != "progress" || x) || he(e, u, x, w[u], s), u = "checked", g != null && g != e[u] && he(e, u, g, w[u], s));
  } else w === $ || l && e.data == $ || (e.data = $);
  return e;
}
function Ye(e, t, r, n) {
  try {
    typeof e == "function" ? t ? t.__x = e(t) || 1 : n && (n = n.__c || n.__e) && (t = n.__x) && (n.__x = null, typeof t == "function" ? t() : e(null)) : e.current = t;
  } catch (s) {
    v.__e(s, r);
  }
}
function Qe(e, t, r) {
  var n, s, o, i;
  if (v.unmount && v.unmount(e), !(n = e.ref) || n.current && n.current != e.__e || Ye(n, null, t, e), n = e.__c) {
    if (n.componentWillUnmount) try {
      n.componentWillUnmount();
    } catch (l) {
      v.__e(l, t);
    }
    n.__P = n.__n = null;
  }
  if (n = e.__k) for (i = 0; i < n.length; i++) n[i] && Qe(n[i], t, typeof e.type != "function" || r && !e.props.__P);
  !r && (n = e.__c) && (n = n.__z) && (s = ge(n, o = [])) && (n == e.__e && o.some(te), te(s), te(n)), r || te(e.__e), e.__e = e.__c = e.__ = null;
}
function Dr(e, t, r) {
  return this.constructor(e, r);
}
function Xe(e, t) {
  var r, n, s, o;
  v.__ && v.__(e, t), t.nodeType == 9 && (t = t.documentElement), n = (r = e && 32 & e.__u) ? null : t.__k, t.__k = re(M, { children: [e] }), s = [], o = [], Ke(t, t.__k, n || we, we, t.namespaceURI, n ? null : t.firstChild ? Ae.call(t.childNodes) : null, s, n ? n.__e : t.firstChild, r, o), Dt(s, t.__k, o), t.__k.props.children = null;
}
function Ur(e, t) {
  e && typeof e == "object" && (e.__u |= 32), Xe(e, t);
}
function Le(e) {
  function t(r) {
    var n, s;
    return this.getChildContext || (n = /* @__PURE__ */ new Set(), (s = {})[t.__c] = this, this.getChildContext = function() {
      return s;
    }, this.shouldComponentUpdate = function(o) {
      this.props.value != o.value && n.forEach(function(i) {
        i.__g |= 4, Oe(i);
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
function qr(e) {
  return e.children;
}
function Ir(e, t) {
  return re(qr, { __P: t, children: e });
}
v = { __e: function(e, t, r, n) {
  for (var s, o, i; t = t.__; ) if ((s = t.__c) && !(1 & s.__g)) {
    s.__g |= 4;
    try {
      if ((i = (o = s.constructor) && o.getDerivedStateFromError) && s.setState(o.getDerivedStateFromError(e)), s.componentDidCatch && (s.componentDidCatch(e, n || {}), i = 1), i && 8 & s.__g) return void (s.__g |= 2);
    } catch (l) {
      e = l;
    }
  }
  throw xe = 0, e;
} }, Ht = 0, W.prototype.setState = function(e, t) {
  var r = this.__s;
  r && r != this.state || (r = this.__s = Q({}, this.state)), typeof e == "function" && (e = e(Q({}, r), this.props)), e && (Q(r, e), this.__v && (t && this.__k.push(t), Oe(this)));
}, W.prototype.forceUpdate = function(e) {
  this.__v && (this.__g |= 4, e && this.__h.push(e), Oe(this));
}, W.prototype.render = M, Y = [], xe = 0, Rt = function(e, t) {
  return e.__v.__b - t.__v.__b;
}, be = Symbol(), Ft = /(PointerCapture)$|Capture$/i, Ze = 0, Ee = {}, Vt = 0;
var Wr = Symbol.for("pv"), Gr = 0;
function a(e, t, r, n, s, o) {
  t || (t = {});
  var i, l, d = t;
  if ("ref" in d && typeof e != "function") for (l in d = {}, t) l == "ref" ? i = t[l] : d[l] = t[l];
  var m = { type: e, props: d, key: r, ref: i, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: Wr, __v: --Gr, __i: -1, __u: 0 };
  return v.vnode && v.vnode(m), m;
}
var J, P, Te, mt, De = Object.is, se = 0, Ut = [], Ue = [], z = v, ut = z.__b, pt = z.__r, ht = z.diffed, ft = z.__c, bt = z.unmount, gt = z.__;
function ie(e, t) {
  z.__h && z.__h(P, e, se || t), se = 0;
  var r = P.__H || (P.__H = { __: [], __h: [] });
  return e >= r.__.length && r.__.push({}), r.__[e];
}
function j(e) {
  return se = 1, Je(Gt, e);
}
function Je(e, t, r) {
  var n = ie(J++, 2);
  if (n.t = e, !n.__c && (n.__ = [r ? r(t) : Gt(void 0, t), function(o) {
    var i = (n.__N || n.__)[0], l = n.t(i, o);
    De(i, l) || (n.__N = [l, n.__[1]], n.__c.setState({}));
  }], n.__c = P, !P.__f)) {
    P.__f = !0;
    var s = P.shouldComponentUpdate;
    P.shouldComponentUpdate = function(o, i, l) {
      var d = this.__H;
      if (!d) return !0;
      var m = !1, u = this.props != o;
      if (d.__.some(function(f) {
        f.__N && (m = !0, De(f.__[0], f.__N[0]) || (u = !0));
      }), s) {
        var p = s.call(this, o, i, l);
        return m ? p || u : p;
      }
      return !m || u;
    };
  }
  return n.__;
}
function q(e, t) {
  var r = ie(J++, 3);
  !z.__s && tt(r.__H, t) && (r.__P = !0, r.__ = e, r.u = t, P.__H.__h.push(r));
}
function me(e, t) {
  var r = ie(J++, 4);
  !z.__s && tt(r.__H, t) && (r.__P = !1, r.__ = e, r.u = t, P.__h.push(r));
}
function le(e) {
  return se = 5, ce(function() {
    return { current: e };
  }, []);
}
function qt(e, t, r) {
  se = 6, me(function() {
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
function ce(e, t) {
  var r = ie(J++, 7);
  return tt(r.__H, t) && (r.__ = e(), r.__H = t), r.__;
}
function et(e, t) {
  return se = 8, ce(function() {
    return e;
  }, t);
}
function K(e) {
  var t = P.context[e.__c], r = ie(J++, 9);
  return r.c = e, t ? (r.__ == null && (r.__ = !0, t.sub(P)), t.props.value) : e.__;
}
function It(e, t) {
  z.useDebugValue && z.useDebugValue(t ? t(e) : e);
}
function Wt() {
  var e = ie(J++, 11);
  if (!e.__) {
    for (var t = P.__v; !t.__m && t.__; ) t = t.__;
    var r = t.__m || (t.__m = [0, 0]);
    e.__ = "P" + r[0] + "-" + r[1]++;
  }
  return e.__;
}
function Zr() {
  var e;
  do {
    for (; e = Ue.shift(); ) try {
      de(e);
    } catch (r) {
      z.__e(r, { __: (e = e.__P) && e.__v });
    }
    for (; e = Ut.shift(); ) {
      var t = e.__H;
      if (e.__P && t) try {
        t.__h.some(de), t.__h.some(qe), t.__h = [];
      } catch (r) {
        t.__h = [], z.__e(r, e.__v);
      }
    }
  } while (Ue.length);
}
z.__b = function(e) {
  P = null, ut && ut(e);
}, z.__ = function(e, t) {
  e && t.__k && t.__k.__m && (e.__m = t.__k.__m), gt && gt(e, t);
}, z.__r = function(e) {
  pt && pt(e), J = 0;
  var t = (P = e.__c).__H;
  t && (Te == P ? P.__h = [] : (t.__h.some(de), t.__h.some(qe), J = 0), t.__h = [], t.__.some(function(r) {
    r.__N && (r.__ = r.__N), r.u = r.__N = void 0;
  })), Te = P;
}, z.diffed = function(e) {
  ht && ht(e);
  var t = e.__c;
  t && t.__H && (t.__H.__h.length && xt(Ut.push(t)), t.__H.__.some(function(r) {
    r.u && (r.__H = r.u);
  })), Te = P = null;
}, z.__c = function(e, t) {
  t.some(function(r) {
    try {
      r.__h.some(de), r.__h = r.__h.filter(function(n) {
        return !n.__ || qe(n);
      });
    } catch (n) {
      r.__h = [function() {
        throw n;
      }];
    }
  }), ft && ft(e, t);
}, z.unmount = function(e) {
  bt && bt(e);
  var t, r, n = e.__c;
  n && n.__H && (n.__H.__.some(function(s) {
    try {
      if (s.__P && s.__c) {
        if (r === void 0) {
          for (r = e.__; r && (!r.__c || !r.__c.__P); ) r = r.__;
          r = r && r.__c;
        }
        s.__P = r, xt(Ue.push(s));
      } else de(s);
    } catch (o) {
      t = o;
    }
  }), n.__H = void 0, t && z.__e(t, n.__v));
};
var _t = typeof requestAnimationFrame == "function";
function Kr(e) {
  var t, r = function() {
    clearTimeout(n), _t && cancelAnimationFrame(t), setTimeout(e);
  }, n = setTimeout(r, 35);
  _t && (t = requestAnimationFrame(r));
}
function xt(e) {
  e != 1 && mt == z.requestAnimationFrame || ((mt = z.requestAnimationFrame) || Kr)(Zr);
}
function de(e) {
  var t = P, r = e.__c;
  typeof r == "function" && (e.__c = void 0, r()), P = t;
}
function qe(e) {
  var t = P;
  e.__c = e.__(), P = t;
}
function tt(e, t) {
  return !e || e.length != t.length || t.some(function(r, n) {
    return !De(r, e[n]);
  });
}
function Gt(e, t) {
  return typeof t == "function" ? t(e) : t;
}
var wt = function(e, t, r) {
  return e == null ? null : ae(ae(e).map(t.bind(r)));
}, Yr = { map: wt, forEach: wt, count: function(e) {
  return e ? ae(e).length : 0;
}, only: function(e) {
  var t = ae(e);
  if (t.length != 1) throw "Children.only";
  return t[0];
}, toArray: ae }, ye = Object.assign;
function Ie(e, t) {
  for (var r in e) if (r != "__source" && e[r] !== t[r]) return !0;
  for (var n in t) if (n != "__source" && !(n in e)) return !0;
  return !1;
}
var Qr = /^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;
function Xr() {
  function e(t, r) {
    this.props = t, this.context = r;
  }
  return (e.prototype = new W()).isPureReactComponent = !0, e.prototype.shouldComponentUpdate = function(t, r) {
    return Ie(this.props, t) || Ie(this.state, r);
  }, e;
}
var Jr = /* @__PURE__ */ Xr(), ea = Symbol.for("react.forward_ref");
function D(e) {
  function t(r) {
    var n = ye({}, r);
    return delete n.ref, e(n, r.ref || null);
  }
  return t.$$typeof = ea, t.render = e, t.prototype.isReactComponent = !0, t.displayName = "ForwardRef(" + (e.displayName || e.name) + ")", t;
}
function Zt(e) {
  e();
}
function Kt(e) {
  return e;
}
function Yt() {
  return [!1, Zt];
}
var Qt = me;
function ta(e) {
  var t = le(e);
  return t.current = e, function() {
    return t.current.apply(void 0, arguments);
  };
}
function ra(e, t) {
  function r(s) {
    var o = this.props.ref;
    return o != s.ref && o && (typeof o == "function" ? o(null) : o.current = null), t ? !t(this.props, s) || o != s.ref : Ie(this.props, s);
  }
  function n(s) {
    return this.shouldComponentUpdate = r, Z(e, s);
  }
  return n.displayName = "Memo(" + (e.displayName || e.name) + ")", n.prototype.isReactComponent = !0, n.type = e, n;
}
function Xt(e, t) {
  var r = Ir(e, t);
  return r.containerInfo = t, r;
}
var ne, _e, vt, Jt = Symbol.for("react.element"), aa = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, na = /[A-Z0-9]/g, oa = typeof document < "u", er = /* @__PURE__ */ rr(function(e, t, r) {
  var n = v.__s || _e ? (r || t)() : t(), s = j({ t: { __: n, u: t } }), o = s[0].t, i = s[1];
  return me(function() {
    o.__ = n, o.u = t, Be(o) && i({ t: o });
  }, [e, n, t]), q(function() {
    return Be(o) && i({ t: o }), e(function() {
      Be(o) && i({ t: o });
    });
  }, [e]), n;
});
function Be(e) {
  try {
    return !Object.is(e.__, e.u());
  } catch {
    return !0;
  }
}
var sa = function(e) {
  return /fil|che|rad/.test(e);
};
function tr(e, t, r) {
  return t.__k == null && (t.textContent = ""), Xe(e, t), typeof r == "function" && r(), e ? e.__c : null;
}
function ia(e, t, r) {
  return Ur(e, t), typeof r == "function" && r(), e ? e.__c : null;
}
W.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
  Object.defineProperty(W.prototype, e, { configurable: !0, get: function() {
    return this["UNSAFE_" + e];
  }, set: function(t) {
    Object.defineProperty(this, e, { configurable: !0, writable: !0, value: t });
  } });
});
var yt = v.event;
v.event = function(e) {
  return yt && (e = yt(e)), e.persist = function() {
  }, e.isPropagationStopped = function() {
    return this.cancelBubble;
  }, e.isDefaultPrevented = function() {
    return this.defaultPrevented;
  }, e.nativeEvent = e;
};
var la = { configurable: !0, get: function() {
  return this.class;
} }, kt = v.vnode;
function rr(e) {
  if (!vt) {
    vt = !0;
    var t = v.__r;
    v.__r = function(n) {
      t && t(n), 32 & n.__u && (_e = n), ne = n.__c;
    };
    var r = v.diffed;
    v.diffed = function(n) {
      r && r(n), ne = null, _e == n && (_e = null);
    };
  }
  return e;
}
v.vnode = function(e) {
  if (typeof e.type == "string") (function(n) {
    var s = n.props, o = n.type, i = {}, l = o.indexOf("-") == -1;
    for (var d in s) {
      var m = s[d];
      if (!(d == "value" && "defaultValue" in s && m == null || oa && d == "children" && o == "noscript" || d == "class" || d == "className")) {
        if (d == "style" && m && m.constructor == Object) {
          var u = void 0;
          for (var p in m) typeof m[p] != "number" || Qr.test(p) || (u || (u = m = ye({}, m)), m[p] += "px");
        } else if (d == "defaultValue" && "value" in s && s.value == null) d = "value";
        else if (d == "download" && m === !0) m = "";
        else if (d == "translate" && m === "no") m = !1;
        else if (d[0] == "o" && d[1] == "n") {
          var f = d.toLowerCase();
          f == "ondoubleclick" ? d = "ondblclick" : f != "onchange" || o != "input" && o != "textarea" || sa(s.type) ? f == "onfocus" ? d = "onfocusin" : f == "onblur" && (d = "onfocusout") : f = d = "oninput", f == "oninput" && i[d = f] && (d = "oninputCapture");
        } else l && aa.test(d) ? d = d.replace(na, "-$&").toLowerCase() : m === null && (m = void 0);
        i[d] = m;
      }
    }
    if (o == "select") {
      var c = i.defaultValue != null ? i.defaultValue : i.multiple && Array.isArray(i.value) ? i.value : null;
      c != null && (i.value = ae(s.children).forEach(function(h) {
        h.props.selected = i.multiple ? c.indexOf(h.props.value) != -1 : c == h.props.value;
      }));
    }
    s.class && !s.className ? (i.class = s.class, Object.defineProperty(i, "className", la)) : s.className && (i.class = i.className = s.className), n.props = i;
  })(e);
  else if (typeof e.type == "function" && ("ref" in e.props && "prototype" in e.type && e.type.prototype.render && (e.ref = e.props.ref, delete e.props.ref), e.type.defaultProps)) {
    var t = ye({}, e.props);
    for (var r in e.type.defaultProps) t[r] === void 0 && (t[r] = e.type.defaultProps[r]);
    e.props = t;
  }
  e.ref && !("ref" in e.props) && Object.defineProperty(e.props, "ref", { value: e.ref, configurable: !0, writable: !0 }), e.$$typeof = Jt, kt && kt(e);
};
var ar = /* @__PURE__ */ rr(function(e) {
  if (e.then) {
    if (e.status == "fulfilled") return e.value;
    throw e.status == "rejected" ? e.reason : (e.status || (e.status = "pending", e.then(function(n) {
      e.status = "fulfilled", e.value = n;
    }, function(n) {
      e.status = "rejected", e.reason = n;
    })), e);
  }
  var t = e.__c, r = ne.__n[t];
  return r ? (ne[t] || (ne[t] = !0, r.sub(ne)), r.props.value) : e.__;
}), ca = { ReactCurrentDispatcher: { current: { readContext: ar, useCallback: et, useContext: K, useDebugValue: It, useDeferredValue: Kt, useEffect: q, useId: Wt, useImperativeHandle: qt, useInsertionEffect: Qt, useLayoutEffect: me, useMemo: ce, useReducer: Je, useRef: le, useState: j, useSyncExternalStore: er, useTransition: Yt } } }, da = Symbol.for("pv");
function nr(e, t, r) {
  if (e) {
    var n = e.__c && e.__c.__H;
    n && (n.__.forEach(function(s) {
      s.__P != null && (typeof s.__c == "function" && s.__c(), s.__c = s.__H = void 0);
    }), n.__h = e.__c.__h = []), typeof e.type == "string" && (e.__u |= 8), (e = ye({ constructor: da }, e)).__c != null && (e.__c.__P == r && (e.__c.__P = t), e.__c.__g |= 4, e.__c = e.ref = null), e.__k = e.__k && e.__k.map(function(s) {
      return nr(s, t, r);
    });
  }
  return e;
}
function or(e, t, r) {
  return e && r && (e.__v = null, e.__k = e.__k && e.__k.map(function(n) {
    return or(n, t, r);
  }), e.__c && e.__c.__P == t && (e.__e && r.appendChild(e.__e), e.__c.__g |= 4, e.__c.__P = r)), e;
}
function ma() {
  function e() {
    this.__u = 0, this.i = null, this.__b = null;
  }
  return (function() {
    var t = v.__e;
    v.__e = function(n, s, o, i) {
      if (n && n.then) {
        for (var l, d = s; d = d.__; ) if ((l = d.__c) && l.__c) return o && !o.__c && (s.__c.__H = void 0), l.__c(n, s);
      }
      t(n, s, o, i);
    };
    var r = v.unmount;
    v.unmount = function(n) {
      var s = n.__c;
      s && s.__R && s.__R(), r && r(n);
    };
  })(), (e.prototype = new W()).__c = function(t, r) {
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
          var m = n.state.__a;
          n.__v.__k[0] = or(m, m.__c.__P, m.__c.__O);
        }
        var u;
        for (n.setState({ __a: n.__b = null }); u = n.i.pop(); ) u.__P = l, u.forceUpdate();
      }
    };
    this.__u++ || 32 & r.__u || this.setState({ __a: this.__b = this.__v.__k[0] }), t.then(i, i);
  }, e.prototype.componentWillUnmount = function() {
    this.i = [], this.state.__a && (this.__v.__k[0] = this.state.__a);
  }, e.prototype.render = function(t, r) {
    if (this.__b) {
      if (this.__v.__k) {
        var n = document.createElement("div"), s = this.__v.__k[0].__c;
        this.__v.__k[0] = nr(this.__b, n, s.__O = s.__P);
      }
      this.__b = null;
    }
    return [Z(M, null, r.__a ? null : t.children), r.__a && Z(M, null, t.fallback)];
  }, e;
}
var ua = /* @__PURE__ */ ma();
function pa(e) {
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
function ha(e) {
  return Z.bind(null, e);
}
function ke(e) {
  return !!e && e.$$typeof === Jt;
}
function fa(e) {
  return ke(e) && e.type == M;
}
function ba(e) {
  return !!e && typeof e.displayName == "string" && e.displayName.indexOf("Memo(") == 0;
}
function ga(e) {
  return ke(e) ? Fr.apply(null, arguments) : e;
}
function sr(e) {
  return !!e.__k && (Xe(null, e), !0);
}
function _a(e) {
  return e && (e.__v && e.__v.__e || e.nodeType == 1 && e) || null;
}
var xa = function(e, t) {
  var r, n = v.debounceRendering;
  v.debounceRendering = function(o) {
    r = o;
  };
  try {
    var s = e(t);
    return r && r(), s;
  } finally {
    v.debounceRendering = n;
  }
};
function wa(e, t) {
  return e(t);
}
var G = { useState: j, useId: Wt, useReducer: Je, useEffect: q, useLayoutEffect: me, useInsertionEffect: Qt, useTransition: Yt, useDeferredValue: Kt, useSyncExternalStore: er, useEffectEvent: ta, startTransition: Zt, useRef: le, useImperativeHandle: qt, useMemo: ce, useCallback: et, useContext: K, use: ar, useDebugValue: It, version: "19.0.0", Children: Yr, render: tr, hydrate: ia, unmountComponentAtNode: sr, createPortal: Xt, createElement: Z, createContext: Le, createFactory: ha, cloneElement: ga, createRef: Vr, Fragment: M, isValidElement: ke, isElement: ke, isFragment: fa, isMemo: ba, findDOMNode: _a, Component: W, PureComponent: Jr, memo: ra, forwardRef: D, flushSync: xa, unstable_batchedUpdates: wa, StrictMode: M, Suspense: ua, lazy: pa, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: ca };
function va(e) {
  return {
    // eslint-disable-next-line
    render: function(t) {
      tr(t, e);
    },
    // eslint-disable-next-line
    unmount: function() {
      sr(e);
    }
  };
}
const ir = Le(null);
function ya() {
  return K(ir) ?? void 0;
}
const ka = ({ container: e, children: t }) => /* @__PURE__ */ a(ir.Provider, { value: e, children: t });
class Na extends W {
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
function Ca(e) {
  const t = new CSSStyleSheet();
  try {
    t.replaceSync(e);
  } catch (r) {
    console.warn("[HassBridge] Failed to construct CSSStyleSheet synchronously:", r);
  }
  return t;
}
function Sa(e, t, r) {
  if ("adoptedStyleSheets" in e && Array.isArray(e.adoptedStyleSheets))
    e.adoptedStyleSheets = [...e.adoptedStyleSheets, t];
  else {
    const n = document.createElement("style");
    n.textContent = r, e.appendChild(n);
  }
}
function lr(e) {
  const { component: t, styles: r, onHassChange: n, cardSize: s = 4, getStubConfig: o } = e, i = Ca(r);
  class l extends HTMLElement {
    constructor() {
      super(), this._shadowRoot = this.attachShadow({ mode: "open" }), Sa(this._shadowRoot, i, r), this._appContainer = document.createElement("div"), this._appContainer.className = "ha-react-app-root w-full min-h-full dark", this._portalContainer = document.createElement("div"), this._portalContainer.className = "ha-react-portal-root dark", this._shadowRoot.appendChild(this._appContainer), this._shadowRoot.appendChild(this._portalContainer);
    }
    // --- Home Assistant Card Lifecycle ---
    setConfig(m) {
      this._config = m, this._render();
    }
    getCardSize() {
      return typeof s == "function" && this._config ? s(this._config) : typeof s == "number" ? s : 4;
    }
    static getStubConfig(m, u) {
      return o ? o(m, u) : {};
    }
    // --- Home Assistant Panel & Card State Sync ---
    set hass(m) {
      this._hass = m, this._syncTheme(), n && n(m), this._render();
    }
    set narrow(m) {
      this._narrow = m, this._render();
    }
    set panel(m) {
      this._panel = m, this._render();
    }
    // --- Web Component Mount / Unmount ---
    connectedCallback() {
      this._root || (this._root = va(this._appContainer)), this._syncTheme(), this._render();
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
        /* @__PURE__ */ a(Na, { name: u, children: /* @__PURE__ */ a(ka, { container: this._portalContainer, children: /* @__PURE__ */ a(t, { ...m }) }) })
      );
    }
  }
  return l;
}
const Nt = (e) => {
  let t;
  const r = /* @__PURE__ */ new Set(), n = (m, u) => {
    const p = typeof m == "function" ? m(t) : m;
    if (!Object.is(p, t)) {
      const f = t;
      t = u ?? (typeof p != "object" || p === null) ? p : Object.assign({}, t, p), r.forEach((c) => c(t, f));
    }
  }, s = () => t, l = { setState: n, getState: s, getInitialState: () => d, subscribe: (m) => (r.add(m), () => r.delete(m)) }, d = t = e(n, s, l);
  return l;
}, $a = ((e) => e ? Nt(e) : Nt), Aa = (e) => e;
function La(e, t = Aa) {
  const r = G.useSyncExternalStore(
    e.subscribe,
    G.useCallback(() => t(e.getState()), [e, t]),
    () => t(e.getInitialState())
  );
  return G.useDebugValue(r), r;
}
const Ct = (e) => {
  const t = $a(e), r = (n) => La(t, n);
  return Object.assign(r, t), r;
}, Ma = ((e) => e ? Ct(e) : Ct);
async function I(e, t) {
  if (!e?.connection) return null;
  try {
    return await e.connection.sendMessagePromise(t);
  } catch (r) {
    return console.error(`WebSocket RPC failed [${t.type}]:`, r), null;
  }
}
const za = (e, t) => ({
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
                const i = o.data, l = i?.managed_nodes || o.managed_nodes || [], d = i?.unmanaged_candidates || o.unmanaged_candidates || [], m = i?.summary || null;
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
                const { node_id: i, in_progress: l, progress: d, status: m } = o.data;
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
                const { node_id: i, is_online: l } = o.data;
                e((d) => ({
                  fleetNodes: d.fleetNodes.map(
                    (m) => m.node_id === i ? { ...m, is_online: l } : m
                  )
                }));
                break;
              }
              case "node_registered":
              case "node_updated": {
                const i = o.data.node;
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
    const s = await I(n, {
      type: "linkerlabs/fleet/get_devices"
    });
    if (s) {
      const o = s.managed_nodes || [], i = s.unmanaged_candidates || [], l = s.summary || null;
      e((d) => {
        const m = { ...d.selectedBrands }, u = { ...d.selectedVersions };
        for (const p of o)
          m[p.node_id] || (m[p.node_id] = p.brand), u[p.node_id] || (u[p.node_id] = p.latest_version || p.installed_version);
        return {
          fleetNodes: o,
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
    const { hass: r, fetchFleet: n } = t();
    if (r) {
      e({ isRefreshing: !0 });
      try {
        await I(r, { type: "linkerlabs/fleet/refresh" }), await I(r, { type: "linkerlabs/fleet/probe_node" }), await n(!0);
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
    r && (o.entry_id = r), await I(n, o), await s(!0);
  },
  restartNode: async (r) => {
    const { hass: n } = t();
    return n ? (await I(n, {
      type: "linkerlabs/fleet/restart_node",
      entry_id: r
    }))?.success ?? !1 : !1;
  },
  adoptCandidate: async (r) => {
    const { hass: n, unmanagedCandidates: s, fetchFleet: o } = t(), i = s.find(
      (d) => d.entry_id === r || d.mac === r
    );
    if (!i || !n) return !1;
    const l = await I(n, {
      type: "linkerlabs/fleet/adopt_device",
      entry_id: i.entry_id,
      mac: i.mac,
      host: i.host
    });
    return l && l.success !== !1 ? (await o(!0), !0) : !1;
  }
}), Pa = (e, t) => ({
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
    e((m) => ({
      submitting: { ...m.submitting, [r.node_id]: !0 },
      errors: { ...m.errors, [r.node_id]: "" }
    }));
    try {
      await n.connection.sendMessagePromise({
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
    const l = await I(n, {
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
    const l = await I(n, {
      type: "linkerlabs/fleet/cancel_flash",
      entry_id: i.entry_id,
      node_id: i.node_id
    });
    return l && l.success !== !1 ? (await o(!0), !0) : !1;
  },
  batchFlash: async (r, n, s) => {
    const { hass: o, fleetNodes: i, selectedBrands: l, selectedVersions: d, fetchFleet: m } = t();
    if (!o) return;
    const u = s ? i.filter((p) => s.includes(p.node_id)) : i.filter((p) => p.is_online !== !1);
    for (const p of u) {
      const f = n || l[p.node_id] || p.brand, c = r || d[p.node_id] || p.latest_version;
      e((h) => ({
        submitting: { ...h.submitting, [p.node_id]: !0 }
      }));
      try {
        await o.connection.sendMessagePromise({
          type: "linkerlabs/fleet/flash_node",
          entry_id: p.entry_id,
          target_brand: f,
          target_version: c
        });
      } catch (h) {
        const x = h instanceof Error ? h.message : String(h);
        e((g) => ({
          errors: { ...g.errors, [p.node_id]: x }
        }));
      } finally {
        e((h) => ({
          submitting: { ...h.submitting, [p.node_id]: !1 }
        }));
      }
    }
    await m(!0);
  },
  getReleaseNotes: async (r, n) => {
    const { hass: s, changelogCache: o } = t(), i = r || "latest", l = n ? `${n}/${i}` : i;
    if (o[l])
      return o[l];
    const d = await I(s, {
      type: "linkerlabs/fleet/get_release_notes",
      version: i,
      brand: n || void 0
    });
    return d && d.release_notes ? (e((m) => ({
      changelogCache: {
        ...m.changelogCache,
        [l]: d.release_notes
      }
    })), d.release_notes) : null;
  }
}), Ha = (e, t) => ({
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
  sendTerminalData: async (r, n) => (await I(t().hass, {
    type: "linkerlabs/terminal/send",
    entry_id: r,
    data: n
  }))?.success ?? !1
}), Ra = (e, t) => ({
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
  setActiveModal: (r, n = null, s) => {
    e({ activeModal: { type: r, node: n ?? null, targetVersion: s } });
  }
}), B = Ma((e, t, r) => ({
  hass: null,
  setHass: (n) => {
    e({ hass: n });
  },
  ...za(e, t),
  ...Pa(e, t),
  ...Ha(e, t),
  ...Ra(e, t)
}));
function Fa(e) {
  if (e == null || e === "") return "N/A";
  const t = typeof e == "number" ? e : parseInt(String(e), 10);
  if (isNaN(t)) return String(e);
  const r = Math.floor(t / 3600), n = Math.floor(t % 3600 / 60);
  return r > 24 ? `${Math.floor(r / 24)}d ${r % 24}h` : `${r}h ${n}m`;
}
function St(e) {
  return {
    mitsubishi: "Mitsubishi Electric (CN105)",
    daikin: "Daikin (S21)",
    midea: "Midea / Carrier / Pioneer",
    panasonic: "Panasonic (CZ-TACG1)",
    hisense: "Hisense (UART)"
  }[e.toLowerCase()] || e.replace(/_/g, " ").replace(/\b\w/g, (r) => r.toUpperCase());
}
function Va(e) {
  if (e == null || e === "")
    return { bars: 0, label: "Unknown", raw: "N/A", color: "text-slate-500" };
  const t = String(e), r = typeof e == "number" ? e : parseInt(t, 10);
  return isNaN(r) ? { bars: 0, label: t, raw: t, color: "text-slate-500" } : r >= -60 ? { bars: 4, label: `${r} dBm (Excellent)`, raw: `${r} dBm`, color: "text-emerald-400" } : r >= -70 ? { bars: 3, label: `${r} dBm (Good)`, raw: `${r} dBm`, color: "text-emerald-400" } : r >= -80 ? { bars: 2, label: `${r} dBm (Fair)`, raw: `${r} dBm`, color: "text-amber-400" } : { bars: 1, label: `${r} dBm (Weak)`, raw: `${r} dBm`, color: "text-rose-400" };
}
function Ta(e) {
  if (e == null || e === "")
    return { status: "normal", label: "N/A", volts: null, badgeClass: "text-slate-400" };
  const t = typeof e == "number" ? e : parseFloat(String(e));
  return isNaN(t) ? { status: "normal", label: String(e), volts: null, badgeClass: "text-slate-400" } : t >= 3.15 && t <= 3.45 ? { status: "normal", label: `${t.toFixed(2)}V`, volts: t, badgeClass: "text-emerald-400" } : t >= 3 && t <= 3.6 ? { status: "warning", label: `${t.toFixed(2)}V (Marginal)`, volts: t, badgeClass: "text-amber-400" } : { status: "critical", label: `${t.toFixed(2)}V (Fault)`, volts: t, badgeClass: "text-rose-400 font-bold" };
}
function Ba(e, t) {
  const n = B((s) => s.hass);
  return ce(() => {
    const s = Object.values(e.diagnostics || {}), o = (b) => {
      const C = s.find(b);
      if (!C) return null;
      const y = n?.states?.[C.entity_id];
      return y && y.state !== "unavailable" && y.state !== "unknown" ? y.state : C.state || null;
    }, i = o((b) => b.entity_id.includes("supply_voltage") || b.entity_id.includes("voltage")), d = o((b) => b.entity_id.includes("power_supply_fault")) === "on", m = Ta(i), u = o(
      (b) => b.entity_id.includes("bus_cable_disconnected") || b.entity_id.includes("silent")
    ), p = o((b) => b.entity_id.includes("bus_polarity")), f = o((b) => b.entity_id.includes("bus_protocol_port")) || "UART2 (CN105/S21)", c = u === "on", h = p === "on", x = !c && !h, g = o((b) => b.entity_id.includes("reset_reason")) || "Power-on / Normal", _ = o((b) => b.entity_id.includes("boot_count")) || "1", w = e.active_slot || "ota_0", $ = o((b) => b.entity_id.includes("outdoor_temperature")), k = o((b) => b.entity_id.includes("compressor_frequency")), U = o((b) => b.entity_id.includes("wifi_signal") || b.entity_id.includes("wifi")), E = Va(U), H = o((b) => b.entity_id.includes("uptime")), F = Fa(H), V = [];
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
        isHealthy: x
      },
      silicon: {
        resetReason: g,
        bootCount: _,
        activeSlot: w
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
  }, [e, n]);
}
function cr(e) {
  var t, r, n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = cr(e[t])) && (n && (n += " "), n += r);
  } else for (r in e) e[r] && (n && (n += " "), n += r);
  return n;
}
function dr() {
  for (var e, t, r = 0, n = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = cr(e)) && (n && (n += " "), n += t);
  return n;
}
const $t = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, At = dr, mr = (e, t) => (r) => {
  var n;
  if (t?.variants == null) return At(e, r?.class, r?.className);
  const { variants: s, defaultVariants: o } = t, i = Object.keys(s).map((m) => {
    const u = r?.[m], p = o?.[m];
    if (u === null) return null;
    const f = $t(u) || $t(p);
    return s[m][f];
  }), l = r && Object.entries(r).reduce((m, u) => {
    let [p, f] = u;
    return f === void 0 || (m[p] = f), m;
  }, {}), d = t == null || (n = t.compoundVariants) === null || n === void 0 ? void 0 : n.reduce((m, u) => {
    let { class: p, className: f, ...c } = u;
    return Object.entries(c).every((h) => {
      let [x, g] = h;
      return Array.isArray(g) ? g.includes({
        ...o,
        ...l
      }[x]) : {
        ...o,
        ...l
      }[x] === g;
    }) ? [
      ...m,
      p,
      f
    ] : m;
  }, []);
  return At(e, i, d, r?.class, r?.className);
};
function O(...e) {
  return dr(e);
}
const ja = mr(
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
  return /* @__PURE__ */ a("div", { className: O(ja({ variant: t }), e), ...r });
}
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ea = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), ur = (...e) => e.filter((t, r, n) => !!t && t.trim() !== "" && n.indexOf(t) === r).join(" ").trim();
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Oa = {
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
const Da = D(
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
      ...Oa,
      width: t,
      height: t,
      stroke: e,
      strokeWidth: n ? Number(r) * 24 / Number(t) : r,
      className: ur("lucide", s),
      ...l
    },
    [
      ...i.map(([m, u]) => Z(m, u)),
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
const S = (e, t) => {
  const r = D(
    ({ className: n, ...s }, o) => Z(Da, {
      ref: o,
      iconNode: t,
      className: ur(`lucide-${Ea(e)}`, n),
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
const Ua = [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
], pr = S("Activity", Ua);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qa = [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
], Ia = S("ArrowDown", qa);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Wa = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m4.9 4.9 14.2 14.2", key: "1m5liu" }]
], Ga = S("Ban", Wa);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Za = [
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
], Ka = S("Cable", Za);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ya = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], ze = S("Check", Ya);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qa = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], rt = S("ChevronDown", Qa);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xa = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]], Ja = S("ChevronUp", Xa);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const en = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
], hr = S("CircleAlert", en);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tn = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m16 12-4-4-4 4", key: "177agl" }],
  ["path", { d: "M12 16V8", key: "1sbj14" }]
], rn = S("CircleArrowUp", tn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const an = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], We = S("CircleCheck", an);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const nn = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]], Lt = S("Circle", nn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const on = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
], sn = S("Clock", on);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ln = [
  ["path", { d: "M12 13v8", key: "1l5pq0" }],
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }]
], cn = S("CloudUpload", ln);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dn = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], mn = S("Copy", dn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const un = [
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
], Ne = S("Cpu", un);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pn = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
], ue = S("FileText", pn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hn = [
  ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
  ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
], fn = S("Gauge", hn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bn = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
], gn = S("History", bn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _n = [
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
], fr = S("Layers", _n);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xn = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]], oe = S("LoaderCircle", xn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wn = [
  ["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", key: "1vaf9d" }],
  ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", key: "u1ii0m" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", key: "1j5fej" }],
  ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", key: "10b0cb" }]
], Mt = S("Radio", wn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vn = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], br = S("RefreshCw", vn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yn = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], at = S("RotateCcw", yn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const kn = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
], Nn = S("Search", kn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Cn = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
], Sn = S("Send", Cn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $n = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], zt = S("ShieldCheck", $n);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const An = [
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
], nt = S("Sparkles", An);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ln = [
  ["polyline", { points: "4 17 10 11 4 5", key: "akl6gq" }],
  ["line", { x1: "12", x2: "20", y1: "19", y2: "19", key: "q2wloq" }]
], Ge = S("Terminal", Ln);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Mn = [
  ["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]
], zn = S("Thermometer", Mn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pn = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
], Hn = S("Trash2", Pn);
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
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
], Pe = S("TriangleAlert", Rn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fn = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
], Vn = S("Wifi", Fn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Tn = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], Bn = S("X", Tn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jn = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
], gr = S("Zap", jn), _r = ({ isOnline: e, className: t = "" }) => /* @__PURE__ */ a("div", { className: `relative flex items-center justify-center shrink-0 ${t}`, children: e ? /* @__PURE__ */ a("span", { className: "relative flex h-2.5 w-2.5", children: [
  /* @__PURE__ */ a("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }),
  /* @__PURE__ */ a("span", { className: "relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" })
] }) : /* @__PURE__ */ a("span", { className: "inline-flex rounded-full h-2.5 w-2.5 bg-rose-500" }) }), En = ({ isOnline: e, showLabel: t = !0, className: r = "" }) => /* @__PURE__ */ a(
  "div",
  {
    className: `inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium border ${e ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400" : "border-rose-500/20 bg-rose-500/10 text-rose-400"} ${r}`,
    children: [
      /* @__PURE__ */ a(_r, { isOnline: e }),
      t && /* @__PURE__ */ a("span", { className: "font-sans text-[11px] font-medium", children: e ? "Online" : "Offline" })
    ]
  }
), xr = ({ brand: e, className: t = "" }) => /* @__PURE__ */ a(Me, { variant: "brand", className: t, children: e.toUpperCase() }), wr = ({ version: e, hasUpdate: t = !1, className: r = "" }) => {
  const n = e || "1.0.0", o = (n.includes("/") ? n.split("/").pop() : n).replace(/^v/, "");
  return /* @__PURE__ */ a(
    Me,
    {
      variant: t ? "version" : "outline",
      className: `${t ? "border-amber-500/40 text-amber-300 font-semibold" : "border-slate-700/60 text-slate-300"} ${r}`,
      children: [
        t && /* @__PURE__ */ a(nt, { className: "h-2.5 w-2.5 mr-1 text-amber-400" }),
        "v",
        o,
        t && " (Update)"
      ]
    }
  );
}, vr = ({ scope: e = "brand", className: t = "" }) => {
  const r = e === "brand";
  return /* @__PURE__ */ a(
    "span",
    {
      className: `inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium font-mono uppercase tracking-wide border ${r ? "bg-violet-500/10 text-violet-300 border-violet-500/30" : "bg-sky-500/10 text-sky-300 border-sky-500/30"} ${t}`,
      children: r ? "Brand Patch" : "Fleet Core"
    }
  );
}, yr = ({ stage: e = "pre", className: t = "" }) => {
  const r = (e || "pre").toLowerCase();
  return /* @__PURE__ */ a(
    "span",
    {
      className: `inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono uppercase font-semibold border bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30 ${t}`,
      children: r
    }
  );
}, kr = ({ slot: e, className: t = "" }) => /* @__PURE__ */ a(Me, { variant: "slot", className: t, children: [
  /* @__PURE__ */ a(fr, { className: "h-2.5 w-2.5 mr-1" }),
  e
] }), On = ({ progress: e, className: t = "" }) => /* @__PURE__ */ a(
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
), Dn = ({ rev: e, className: t = "" }) => /* @__PURE__ */ a(
  "span",
  {
    className: `text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60 ${t}`,
    children: e
  }
), fe = ({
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
), Un = ({
  node: e
}) => {
  const t = Ba(e), { voltage: r, bus: n, silicon: s, hvac: o, network: i, hasAlert: l, alertMessages: d } = t;
  return /* @__PURE__ */ a("div", { className: "space-y-4", children: [
    l && /* @__PURE__ */ a("div", { className: "p-3.5 rounded-lg border border-rose-500/30 bg-rose-500/10 text-rose-300 text-sm flex flex-wrap gap-4 items-center", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center gap-2 font-semibold text-rose-400", children: [
        /* @__PURE__ */ a(Pe, { className: "h-4 w-4" }),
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
          /* @__PURE__ */ a(Mt, { className: "h-3.5 w-3.5 text-sky-400" }),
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
          /* @__PURE__ */ a(fr, { className: "h-3.5 w-3.5 text-sky-400" }),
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
            gr,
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
            Ka,
            {
              className: `h-3.5 w-3.5 ${n.isHealthy ? "text-emerald-400" : "text-rose-400"}`
            }
          ),
          " ",
          "HVAC Bus Cable"
        ] }),
        /* @__PURE__ */ a("span", { className: "text-ha-text font-semibold text-sm mt-1 flex items-center gap-1", children: n.cableDisconnected ? /* @__PURE__ */ a("span", { className: "text-rose-400", children: "Disconnected" }) : n.polarityReversed ? /* @__PURE__ */ a("span", { className: "text-amber-400", children: "Polarity Inverted" }) : /* @__PURE__ */ a("span", { className: "text-emerald-400 flex items-center gap-1.5", children: [
          /* @__PURE__ */ a(zt, { className: "h-3.5 w-3.5" }),
          n.port ? `Active (${n.port})` : "Active"
        ] }) })
      ] }),
      /* @__PURE__ */ a("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ a(Vn, { className: `h-3.5 w-3.5 ${i.wifiSignal.color}` }),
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
          /* @__PURE__ */ a(sn, { className: "h-3.5 w-3.5 text-ha-muted" }),
          " Uptime"
        ] }),
        /* @__PURE__ */ a("span", { className: "text-ha-text font-semibold text-sm mt-1 block truncate", children: i.uptime })
      ] }),
      /* @__PURE__ */ a("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ a(at, { className: "h-3.5 w-3.5 text-ha-muted" }),
          " Reset Reason"
        ] }),
        /* @__PURE__ */ a("span", { className: "text-ha-text font-semibold text-sm mt-1 block truncate", children: s.resetReason })
      ] }),
      /* @__PURE__ */ a("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ a(pr, { className: "h-3.5 w-3.5 text-ha-muted" }),
          " Boot Counter"
        ] }),
        /* @__PURE__ */ a("span", { className: "font-mono text-ha-text font-semibold text-sm mt-1 block", children: [
          "#",
          s.bootCount
        ] })
      ] }),
      o.outdoorTemp && /* @__PURE__ */ a("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ a(zn, { className: "h-3.5 w-3.5 text-sky-400" }),
          " Outdoor Temp"
        ] }),
        /* @__PURE__ */ a("span", { className: "font-mono text-ha-text font-semibold text-sm mt-1 block", children: o.outdoorTemp })
      ] }),
      o.compressorHz && /* @__PURE__ */ a("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ a(fn, { className: "h-3.5 w-3.5 text-amber-400" }),
          " Compressor"
        ] }),
        /* @__PURE__ */ a("span", { className: "font-mono text-ha-text font-semibold text-sm mt-1 block", children: o.compressorHz })
      ] }),
      /* @__PURE__ */ a("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ a(zt, { className: "h-3.5 w-3.5 text-emerald-400" }),
          " Factory Calibration"
        ] }),
        /* @__PURE__ */ a("span", { className: "font-mono text-emerald-400 font-semibold text-sm mt-1 block truncate", children: "0xf000 (Locked)" })
      ] }),
      /* @__PURE__ */ a("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ a(Mt, { className: "h-3.5 w-3.5 text-ha-muted" }),
          " Hardware MAC"
        ] }),
        /* @__PURE__ */ a("span", { className: "font-mono text-ha-text font-semibold text-sm mt-1 block truncate", children: e.mac })
      ] })
    ] })
  ] });
}, qn = mr(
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
      className: O(qn({ variant: t, size: r, className: e })),
      ref: s,
      ...n
    }
  )
);
T.displayName = "Button";
const pe = Le({
  open: !1,
  setOpen: () => {
  }
}), Nr = ({ value: e, onValueChange: t, disabled: r, children: n }) => {
  const [s, o] = j(!1);
  return /* @__PURE__ */ a(
    pe.Provider,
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
}, Cr = ({ placeholder: e, children: t }) => {
  const { value: r } = K(pe);
  return /* @__PURE__ */ a("span", { className: "truncate block font-medium", children: t || r || e || "Select option..." });
}, ot = D(({ className: e, children: t, ...r }, n) => {
  const { open: s, setOpen: o, disabled: i } = K(pe);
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
          rt,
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
ot.displayName = "SelectTrigger";
const st = D(({ className: e, children: t, ...r }, n) => {
  const { open: s, setOpen: o } = K(pe), i = le(null);
  return q(() => {
    if (!s) return;
    const l = (m) => {
      const u = m.composedPath();
      if (i.current && !u.includes(i.current)) {
        const p = i.current.parentElement;
        (!p || !u.includes(p)) && o(!1);
      }
    }, d = (m) => {
      m.key === "Escape" && o(!1);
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
st.displayName = "SelectContent";
const In = D(({ className: e, ...t }, r) => /* @__PURE__ */ a(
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
In.displayName = "SelectLabel";
const Ce = D(({ className: e, children: t, value: r, ...n }, s) => {
  const { value: o, onValueChange: i, setOpen: l } = K(pe), d = o === r;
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
        d && /* @__PURE__ */ a("span", { className: "absolute right-2.5 flex h-4 w-4 items-center justify-center", children: /* @__PURE__ */ a(ze, { className: "h-4 w-4 text-sky-400" }) })
      ]
    }
  );
});
Ce.displayName = "SelectItem";
const Wn = D(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "div",
  {
    ref: r,
    className: O("-mx-1 my-1 h-px bg-ha-border", e),
    ...t
  }
));
Wn.displayName = "SelectSeparator";
const Gn = ({
  selectedBrand: e,
  availableBrands: t,
  brandDescriptorsMap: r = {},
  disabled: n = !1,
  onBrandChange: s
}) => {
  const o = G.useMemo(() => {
    const l = t.length > 0 ? t : [e];
    return Array.from(new Set(l));
  }, [t, e]), i = r[e.toLowerCase()] || St(e);
  return /* @__PURE__ */ a("div", { children: [
    /* @__PURE__ */ a("label", { className: "text-xs font-semibold text-ha-muted mb-1.5 block", children: "HVAC Protocol Engine" }),
    /* @__PURE__ */ a(
      Nr,
      {
        value: e,
        disabled: n,
        onValueChange: s,
        children: [
          /* @__PURE__ */ a(ot, { children: /* @__PURE__ */ a(Cr, { placeholder: "Select HVAC brand", children: i }) }),
          /* @__PURE__ */ a(st, { children: o.map((l) => /* @__PURE__ */ a(Ce, { value: l, children: r[l.toLowerCase()] || St(l) }, l)) })
        ]
      }
    )
  ] });
}, Zn = ({
  selectedVersion: e,
  versionOptions: t,
  latestVersion: r,
  disabled: n = !1,
  onVersionChange: s,
  onViewChangelog: o
}) => {
  const i = t.length > 0, { stableVersions: l, prereleaseVersions: d } = G.useMemo(() => {
    const c = [], h = [];
    return t.forEach((x) => {
      (x.includes("/") ? x.split("/").pop() : x).includes("-") ? h.push(x) : c.push(x);
    }), { stableVersions: c, prereleaseVersions: h };
  }, [t]), m = e && t.includes(e) ? e : i ? t[0] : "", u = m.includes("/") ? m.split("/").pop() : m, p = u.includes("-");
  return /* @__PURE__ */ a("div", { children: [
    /* @__PURE__ */ a("div", { className: "flex items-center justify-between mb-1.5", children: [
      /* @__PURE__ */ a("label", { className: "text-xs font-semibold text-ha-muted block", children: "Target Release" }),
      i && o && /* @__PURE__ */ a(
        "button",
        {
          type: "button",
          onClick: () => o(m),
          className: "text-[11px] text-sky-400 hover:text-sky-300 font-medium flex items-center gap-1 transition-colors hover:underline cursor-pointer",
          children: [
            /* @__PURE__ */ a(ue, { className: "h-3 w-3" }),
            /* @__PURE__ */ a("span", { children: "Changelog" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ a(
      Nr,
      {
        value: i ? m : "",
        disabled: n || !i,
        onValueChange: s,
        children: [
          /* @__PURE__ */ a(ot, { className: i ? "" : "opacity-60 bg-ha-bg/40", children: /* @__PURE__ */ a(Cr, { placeholder: "No release on Git", children: i && u ? /* @__PURE__ */ a("span", { children: [
            u,
            " ",
            p ? "(Pre-release)" : ""
          ] }) : /* @__PURE__ */ a("span", { className: "text-ha-muted/50 italic font-normal", children: "No release available on Git" }) }) }),
          /* @__PURE__ */ a(st, { children: i ? /* @__PURE__ */ a(M, { children: [
            l.length === 0 ? /* @__PURE__ */ a("div", { className: "px-2.5 py-1.5 text-[11px] text-ha-muted/50 font-mono italic border-b border-ha-border/40", children: "No major release yet" }) : l.map((c) => {
              const h = c.includes("/") ? c.split("/").pop() : c;
              return /* @__PURE__ */ a(Ce, { value: c, children: [
                /* @__PURE__ */ a("span", { className: "font-mono", children: h }),
                /* @__PURE__ */ a("span", { className: "text-xs text-ha-muted ml-2 font-normal", children: "(Stable)" }),
                (c === r || h === r) && /* @__PURE__ */ a("span", { className: "ml-1.5 text-[11px] text-emerald-400 font-semibold font-sans", children: "(Latest)" })
              ] }, c);
            }),
            d.length > 0 && /* @__PURE__ */ a(M, { children: [
              /* @__PURE__ */ a("div", { className: "px-2.5 pt-2 pb-1 text-[10px] font-semibold text-fuchsia-400 uppercase tracking-wider font-mono", children: "Pre-releases" }),
              d.map((c) => {
                const h = c.includes("/") ? c.split("/").pop() : c;
                return /* @__PURE__ */ a(Ce, { value: c, children: [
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
}, Sr = D(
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
Sr.displayName = "Progress";
const Kn = ({
  isOnline: e,
  isFlashing: t,
  isSubmitting: r,
  hasReleases: n,
  isIdentical: s,
  progress: o,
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
          Math.round(o),
          "%"
        ] })
      ] }),
      /* @__PURE__ */ a(Sr, { value: o, className: "h-2.5" })
    ] });
  const u = d?.includes("-"), p = l || (r ? "Initiating OTA..." : n ? s ? "Re-flash Selected Firmware" : u ? `Flash ${d ? d.split("/").pop() : "Firmware"} (Pre-release)` : "Flash Differential Firmware" : "No Release on Git");
  return /* @__PURE__ */ a("div", { className: "space-y-2 pt-1", children: [
    /* @__PURE__ */ a("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ a(
        T,
        {
          size: "sm",
          onClick: m,
          disabled: !e || r || !n,
          className: `h-10 px-4 text-sm font-medium flex items-center gap-2 shadow-sm ${n ? u ? "bg-gradient-to-r from-fuchsia-700 to-sky-600 hover:from-fuchsia-600 hover:to-sky-500 text-white" : "bg-sky-600 hover:bg-sky-500 text-white" : "bg-slate-800 text-slate-500 border border-slate-700/50 cursor-not-allowed opacity-60"}`,
          children: [
            /* @__PURE__ */ a(cn, { className: "h-4 w-4" }),
            /* @__PURE__ */ a("span", { children: p })
          ]
        }
      ),
      /* @__PURE__ */ a("span", { className: "text-xs font-mono text-ha-muted hidden sm:inline", children: "Port 3232 Direct LAN Push" })
    ] }),
    !n && /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted/60 flex items-center gap-1.5 italic font-sans pt-0.5", children: [
      /* @__PURE__ */ a(hr, { className: "h-3.5 w-3.5 text-ha-muted/50 shrink-0" }),
      /* @__PURE__ */ a("span", { children: "No compiled firmware binaries have been published on GitHub for this brand yet." })
    ] })
  ] });
}, Yn = ({
  isPrerelease: e,
  errorMessage: t,
  onViewChangelog: r
}) => t ? /* @__PURE__ */ a("div", { className: "p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-center gap-2", children: [
  /* @__PURE__ */ a(hr, { className: "h-4 w-4 shrink-0 text-rose-400" }),
  /* @__PURE__ */ a("span", { children: t })
] }) : e ? /* @__PURE__ */ a("div", { className: "p-2.5 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/25 text-fuchsia-300 text-xs flex flex-wrap items-center justify-between gap-2 font-sans", children: [
  /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ a(Pe, { className: "h-3.5 w-3.5 shrink-0 text-fuchsia-400" }),
    /* @__PURE__ */ a("span", { children: "Experimental pre-release build. Active telemetry guards and dual-partition OTA rollback protection enabled." })
  ] }),
  r && /* @__PURE__ */ a(
    "button",
    {
      type: "button",
      onClick: r,
      className: "inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 font-medium underline underline-offset-2 shrink-0 cursor-pointer",
      children: [
        /* @__PURE__ */ a(ue, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { children: "View Changelog" })
      ]
    }
  )
] }) : null, Qn = ({
  currentBrand: e,
  currentVersion: t,
  latestVersion: r,
  availableBrands: n,
  availableBrandDescriptors: s,
  availableVersions: o,
  brandAvailableVersions: i,
  isOnline: l,
  isFlashing: d,
  progress: m,
  statusMessage: u,
  selectedBrand: p,
  selectedVersion: f,
  isSubmitting: c,
  errorMessage: h,
  onBrandChange: x,
  onVersionChange: g,
  onFlash: _,
  onViewChangelog: w,
  buttonLabel: $,
  compact: k = !1
}) => {
  const U = p.toLowerCase() === e.toLowerCase() && f.toLowerCase() === t.toLowerCase(), E = G.useMemo(() => {
    const b = {};
    return s?.forEach((C) => {
      b[C.key.toLowerCase()] = C.label;
    }), b;
  }, [s]), H = G.useMemo(() => {
    const b = p.toLowerCase();
    return i && i[b] !== void 0 ? i[b] : o;
  }, [i, p, o]), F = H.length > 0, V = f ? f.includes("-") : !1;
  return G.useEffect(() => {
    F && (!f || !H.includes(f)) && g(H[0]);
  }, [F, H, f, g]), /* @__PURE__ */ a("div", { className: "space-y-3.5 font-sans", children: [
    !k && /* @__PURE__ */ a("div", { className: "text-sm font-semibold text-ha-muted flex items-center gap-2 mb-1.5", children: [
      /* @__PURE__ */ a(Ne, { className: "h-4 w-4 text-sky-400" }),
      /* @__PURE__ */ a("span", { children: "Firmware Lifecycle & Differential Flashing" })
    ] }),
    /* @__PURE__ */ a("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
      /* @__PURE__ */ a(
        Gn,
        {
          selectedBrand: p,
          availableBrands: n,
          brandDescriptorsMap: E,
          disabled: d || c,
          onBrandChange: x
        }
      ),
      /* @__PURE__ */ a(
        Zn,
        {
          selectedVersion: f,
          versionOptions: H,
          latestVersion: r,
          disabled: d || c,
          onVersionChange: g,
          onViewChangelog: w
        }
      )
    ] }),
    /* @__PURE__ */ a(
      Yn,
      {
        isPrerelease: V,
        errorMessage: h,
        onViewChangelog: w && f ? () => w(f) : void 0
      }
    ),
    /* @__PURE__ */ a(
      Kn,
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
        onFlash: _
      }
    )
  ] });
}, $r = Qn, Xn = () => {
  const {
    fleetSummary: e,
    fleetNodes: t,
    isRefreshing: r,
    refreshFleet: n,
    setActiveModal: s,
    batchFlash: o
  } = B();
  e?.brand_versions;
  const i = Object.keys(e?.brands || {}), l = i.length === 1, d = l ? i[0] : null, m = !!(e?.has_stable_release || e?.latest_stable_version || t.some((_) => !!_.latest_stable_version)), u = e?.latest_stable_version || t.find((_) => !!_.latest_stable_version)?.latest_stable_version, p = u ? u.includes("/") ? u.split("/").pop() : u : null, f = m ? t.filter(
    (_) => _.latest_stable_version && _.latest_stable_version !== _.installed_version
  ) : [], c = f.length, h = m && t.length > 0 && c === 0, x = Array.from(
    new Set(f.map((_) => _.brand.toUpperCase()))
  ), g = () => {
    const w = t[0] || {
      entry_id: "fleet_latest",
      node_id: "fleet_latest",
      name: "OpenHVAC Fleet",
      installed_version: p || "Initial",
      latest_version: p || "Initial",
      brand: d || "mitsubishi"
    };
    s("changelog", w);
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
              children: c > 0 ? /* @__PURE__ */ a(rn, { className: "h-6 w-6" }) : /* @__PURE__ */ a(We, { className: "h-6 w-6" })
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
                /* @__PURE__ */ a(Pe, { className: "h-3 w-3" }),
                /* @__PURE__ */ a("span", { children: [
                  c,
                  " ",
                  c === 1 ? "Node" : "Nodes",
                  " Outdated"
                ] })
              ] }) : m && h ? /* @__PURE__ */ a("span", { className: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30", children: [
                /* @__PURE__ */ a(We, { className: "h-3 w-3" }),
                /* @__PURE__ */ a("span", { children: "All Up to Date" })
              ] }) : /* @__PURE__ */ a("span", { className: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-800 text-slate-400 border border-slate-700/60", children: "No Major Release Yet" })
            ] }),
            /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted mt-0.5", children: c > 0 ? /* @__PURE__ */ a("span", { children: [
              "Differential OTA update ready for",
              " ",
              /* @__PURE__ */ a("strong", { className: "text-ha-text font-semibold", children: x.join(", ") }),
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
              onClick: g,
              className: "h-9 px-3.5 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center gap-2",
              children: [
                /* @__PURE__ */ a(ue, { className: "h-4 w-4 text-sky-400" }),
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
              onClick: () => n(),
              className: "h-9 px-3.5 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center gap-2",
              children: [
                /* @__PURE__ */ a(
                  br,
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
              onClick: () => o(p),
              className: "h-9 px-4 text-sm bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white font-semibold flex items-center gap-2 shadow-sm",
              children: [
                /* @__PURE__ */ a(nt, { className: "h-4 w-4" }),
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
}, Jn = ({
  node: e,
  isExpanded: t,
  selectedBrand: r,
  selectedVersion: n,
  isSubmitting: s,
  errorMessage: o,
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
                    children: /* @__PURE__ */ a(rt, { className: "h-4 w-4 text-ha-muted" })
                  }
                ),
                /* @__PURE__ */ a(_r, { isOnline: f }),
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
                e.ota_in_progress && /* @__PURE__ */ a(On, { progress: e.ota_progress }),
                /* @__PURE__ */ a(xr, { brand: e.brand }),
                /* @__PURE__ */ a(kr, { slot: e.active_slot }),
                /* @__PURE__ */ a(
                  wr,
                  {
                    version: e.installed_version,
                    hasUpdate: c
                  }
                ),
                c && e.latest_release_info?.scope && /* @__PURE__ */ a(vr, { scope: e.latest_release_info.scope }),
                c && e.latest_release_info?.is_prerelease && /* @__PURE__ */ a(yr, { stage: e.latest_release_info.prerelease_stage })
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
                    /* @__PURE__ */ a(at, { className: "h-4 w-4 text-amber-400" }),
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
                    /* @__PURE__ */ a(gn, { className: "h-4 w-4 text-sky-400" }),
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
                    h.stopPropagation(), u("changelog", e, n);
                  },
                  className: "h-9 px-3 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ a(ue, { className: "h-4 w-4 text-ha-muted" }),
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
                    /* @__PURE__ */ a(Ge, { className: "h-4 w-4 text-emerald-400" }),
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
                  /* @__PURE__ */ a(Ga, { className: "h-4 w-4" }),
                  /* @__PURE__ */ a("span", { children: "Cancel OTA" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ a("div", { className: "text-sm font-semibold text-ha-muted flex items-center gap-2 mb-3", children: [
              /* @__PURE__ */ a(pr, { className: "h-4 w-4 text-sky-400" }),
              /* @__PURE__ */ a("span", { children: "Hardware & Bus Diagnostics" })
            ] }),
            /* @__PURE__ */ a(Un, { node: e })
          ] }),
          /* @__PURE__ */ a("div", { className: "pt-3 border-t border-ha-border overflow-visible", children: /* @__PURE__ */ a(
            $r,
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
              selectedVersion: n,
              isSubmitting: s,
              errorMessage: o,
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
}, eo = ({ candidates: e }) => {
  const t = B((l) => l.adoptCandidate), [r, n] = j(null), [s, o] = j(/* @__PURE__ */ new Set());
  if (!e || e.length === 0) return null;
  const i = async (l) => {
    n(l.entry_id);
    try {
      await t(l.entry_id) && o((m) => /* @__PURE__ */ new Set([...m, l.entry_id]));
    } finally {
      n(null);
    }
  };
  return /* @__PURE__ */ a("div", { className: "mb-6 space-y-2", children: e.map((l) => {
    const d = r === l.entry_id, m = s.has(l.entry_id);
    return /* @__PURE__ */ a(
      "div",
      {
        className: "rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3",
        children: [
          /* @__PURE__ */ a("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ a("div", { className: "p-2 rounded-lg bg-amber-500/20 text-amber-400 shrink-0", children: /* @__PURE__ */ a(gr, { className: "h-4 w-4" }) }),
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
                d ? /* @__PURE__ */ a(oe, { className: "h-3.5 w-3.5 animate-spin" }) : m ? /* @__PURE__ */ a(ze, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
                /* @__PURE__ */ a("span", { children: m ? "Adopted" : d ? "Adopting..." : "Adopt into LinkerLabs" })
              ]
            }
          )
        ]
      },
      l.entry_id
    );
  }) });
}, it = Le({}), lt = ({ open: e, onOpenChange: t, children: r }) => /* @__PURE__ */ a(it.Provider, { value: { open: e, onOpenChange: t }, children: r }), Ar = D(({ className: e, ...t }, r) => {
  const { onOpenChange: n } = K(it);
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
Ar.displayName = "DialogOverlay";
const He = D(({ className: e, children: t, ...r }, n) => {
  const { open: s, onOpenChange: o } = K(it), i = ya();
  if (q(() => {
    if (!s) return;
    const d = (m) => {
      m.key === "Escape" && o?.(!1);
    };
    return window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d);
  }, [s, o]), !s) return null;
  const l = /* @__PURE__ */ a("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4", children: [
    /* @__PURE__ */ a(Ar, {}),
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
                /* @__PURE__ */ a(Bn, { className: "h-4 w-4" }),
                /* @__PURE__ */ a("span", { className: "sr-only", children: "Close" })
              ]
            }
          )
        ]
      }
    )
  ] });
  return i ? Xt(l, i) : l;
});
He.displayName = "DialogContent";
const Re = ({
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
Re.displayName = "DialogHeader";
const ct = ({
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
ct.displayName = "DialogFooter";
const Fe = D(({ className: e, ...t }, r) => /* @__PURE__ */ a(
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
Fe.displayName = "DialogTitle";
const Ve = D(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "p",
  {
    ref: r,
    className: O("text-sm text-muted-foreground", e),
    ...t
  }
));
Ve.displayName = "DialogDescription";
const Pt = ({
  open: e,
  onClose: t,
  title: r,
  description: n,
  icon: s,
  iconContainerClass: o = "bg-amber-500/10 text-amber-400 border border-amber-500/20",
  confirmLabel: i,
  confirmingLabel: l,
  confirmedLabel: d,
  confirmButtonClass: m = "bg-amber-600 hover:bg-amber-500 text-white",
  onConfirm: u
}) => {
  const [p, f] = j(!1), [c, h] = j(!1), x = () => {
    p || (h(!1), t());
  }, g = async () => {
    f(!0);
    try {
      await u(), h(!0), setTimeout(() => {
        x();
      }, 1200);
    } finally {
      f(!1);
    }
  };
  return /* @__PURE__ */ a(lt, { open: e, onOpenChange: x, children: /* @__PURE__ */ a(He, { className: "max-w-md bg-ha-card border border-ha-border text-ha-text rounded-xl shadow-2xl", children: [
    /* @__PURE__ */ a(Re, { children: [
      /* @__PURE__ */ a(
        "div",
        {
          className: `h-10 w-10 rounded-xl flex items-center justify-center mb-2 ${o}`,
          children: s
        }
      ),
      /* @__PURE__ */ a(Fe, { className: "text-base font-semibold text-ha-text", children: r }),
      /* @__PURE__ */ a(Ve, { className: "text-xs text-ha-muted pt-1 leading-relaxed", children: n })
    ] }),
    /* @__PURE__ */ a(ct, { className: "mt-4 gap-2", children: [
      /* @__PURE__ */ a(
        T,
        {
          variant: "outline",
          size: "sm",
          disabled: p,
          onClick: x,
          className: "text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ a(
        T,
        {
          size: "sm",
          disabled: p || c,
          onClick: g,
          className: `text-xs font-medium flex items-center gap-1.5 transition-colors ${m}`,
          children: [
            p ? /* @__PURE__ */ a(oe, { className: "h-3.5 w-3.5 animate-spin" }) : c ? /* @__PURE__ */ a(ze, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
            /* @__PURE__ */ a("span", { children: c ? d : p ? l : i })
          ]
        }
      )
    ] })
  ] }) });
}, to = () => {
  const {
    activeModal: e,
    setActiveModal: t,
    restartNode: r,
    rollbackNode: n,
    getReleaseNotes: s,
    selectedBrands: o,
    selectedVersions: i
  } = B(), [l, d] = j(!1), [m, u] = j(null), p = e.node, f = e.type !== null && p !== null, c = e.targetVersion || (p ? i[p.node_id] : void 0) || p?.latest_version || p?.installed_version;
  q(() => {
    if (e.type === "changelog" && p) {
      d(!0);
      const x = e.targetVersion || i[p.node_id] || p.latest_version || p.installed_version, g = o[p.node_id] || p.brand;
      s(x, g).then((_) => {
        u(
          _ || "No release notes available for this version."
        );
      }).finally(() => d(!1));
    } else
      u(null);
  }, [
    e.type,
    e.targetVersion,
    p,
    i,
    o,
    s
  ]);
  const h = () => {
    t(null);
  };
  return !f || !p ? null : /* @__PURE__ */ a(M, { children: [
    /* @__PURE__ */ a(
      Pt,
      {
        open: e.type === "restart",
        onClose: h,
        icon: /* @__PURE__ */ a(at, { className: "h-5 w-5" }),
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
      Pt,
      {
        open: e.type === "rollback",
        onClose: h,
        icon: /* @__PURE__ */ a(Pe, { className: "h-5 w-5" }),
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
          await n(p.entry_id);
        }
      }
    ),
    e.type === "changelog" && /* @__PURE__ */ a(lt, { open: !0, onOpenChange: h, children: /* @__PURE__ */ a(He, { className: "max-w-xl bg-ha-card border border-ha-border text-ha-text max-h-[80vh] flex flex-col rounded-xl shadow-2xl", children: [
      /* @__PURE__ */ a(Re, { children: [
        /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ a(ue, { className: "h-5 w-5 text-sky-400" }),
          /* @__PURE__ */ a(Fe, { className: "text-base text-ha-text font-semibold flex items-center gap-2", children: [
            /* @__PURE__ */ a("span", { children: "Firmware Changelog" }),
            c && /* @__PURE__ */ a("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-400 border border-sky-500/30 font-medium", children: c })
          ] })
        ] }),
        /* @__PURE__ */ a(Ve, { className: "text-xs text-ha-muted mt-1", children: "Official release notes and differential update summary from GitHub Releases." })
      ] }),
      /* @__PURE__ */ a("div", { className: "flex-1 overflow-y-auto my-3 p-3.5 rounded-lg bg-ha-bg border border-ha-border font-mono text-xs text-ha-text whitespace-pre-wrap leading-relaxed select-text shadow-inner", children: l ? /* @__PURE__ */ a("div", { className: "flex items-center justify-center p-8 gap-2 text-ha-muted", children: [
        /* @__PURE__ */ a(oe, { className: "h-4 w-4 animate-spin text-sky-400" }),
        /* @__PURE__ */ a("span", { children: "Loading release notes..." })
      ] }) : m }),
      /* @__PURE__ */ a(ct, { children: /* @__PURE__ */ a(
        T,
        {
          variant: "outline",
          size: "sm",
          onClick: h,
          className: "text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text",
          children: "Close"
        }
      ) })
    ] }) })
  ] });
};
function ro(e = /* @__PURE__ */ new Date()) {
  const t = (r, n = 2) => String(r).padStart(n, "0");
  return `${t(e.getHours())}:${t(e.getMinutes())}:${t(e.getSeconds())}.${t(e.getMilliseconds(), 3)}`;
}
const ao = () => {
  const { activeModal: e, setActiveModal: t, subscribeTerminal: r, sendTerminalData: n } = B(), s = e.type === "terminal" ? e.node : null, o = e.type === "terminal" && s !== null, [i, l] = j([]), [d, m] = j("connecting"), [u, p] = j(""), [f, c] = j(!0), [h, x] = j(!1), [g, _] = j(""), [w, $] = j(!1), k = le(null);
  q(() => {
    if (!o || !s) return;
    l([]), m("connecting"), p("");
    let b, C = !0;
    return r(
      s.entry_id,
      (y) => {
        C && l((L) => [...L.slice(-499), y]);
      },
      (y) => {
        C && l(y);
      },
      (y, L) => {
        C && (m(
          y
        ), L && p(L));
      }
    ).then((y) => {
      C ? b = y : y();
    }), () => {
      C = !1, b && b();
    };
  }, [o, s, r]), q(() => {
    f && k.current && (k.current.scrollTop = k.current.scrollHeight);
  }, [i, f]);
  const U = () => {
    if (!k.current) return;
    const { scrollTop: b, scrollHeight: C, clientHeight: y } = k.current, L = C - b - y < 40;
    L !== f && c(L);
  }, E = () => {
    t(null);
  }, H = () => {
    if (i.length === 0) return;
    const b = i.map((C) => `[${C.timestamp}] ${C.text}`).join(`
`);
    navigator.clipboard.writeText(b), x(!0), setTimeout(() => x(!1), 2e3);
  }, F = () => {
    l([]);
  }, V = et(
    async (b) => {
      const C = (b ?? g).trim();
      if (!(!C || !s || w)) {
        $(!0);
        try {
          const y = ro();
          l((L) => [
            ...L.slice(-499),
            { timestamp: y, text: `> ${C}`, level: "tx" }
          ]), await n(s.entry_id, C), b || _("");
        } finally {
          $(!1);
        }
      }
    },
    [g, s, w, n]
  );
  return !o || !s ? null : /* @__PURE__ */ a(lt, { open: !0, onOpenChange: E, children: /* @__PURE__ */ a(He, { className: "max-w-4xl max-h-[92vh] flex flex-col p-4 sm:p-6 bg-slate-950 border border-slate-800 text-slate-100 rounded-xl shadow-2xl", children: [
    /* @__PURE__ */ a(Re, { className: "border-b border-slate-800 pb-3", children: /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ a("div", { className: "h-9 w-9 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center", children: /* @__PURE__ */ a(Ge, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ a(Fe, { className: "text-base text-white font-semibold flex items-center gap-2", children: [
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
          d === "connected" && /* @__PURE__ */ a(M, { children: [
            /* @__PURE__ */ a("span", { className: "relative flex h-2 w-2", children: [
              /* @__PURE__ */ a("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }),
              /* @__PURE__ */ a("span", { className: "relative inline-flex rounded-full h-2 w-2 bg-emerald-500" })
            ] }),
            /* @__PURE__ */ a("span", { className: "text-emerald-400", children: "Online (8888)" })
          ] }),
          d === "connecting" && /* @__PURE__ */ a(M, { children: [
            /* @__PURE__ */ a(oe, { className: "h-3 w-3 animate-spin text-amber-400" }),
            /* @__PURE__ */ a("span", { className: "text-amber-400", children: "Connecting..." })
          ] }),
          d === "disconnected" && /* @__PURE__ */ a(M, { children: [
            /* @__PURE__ */ a(Lt, { className: "h-2 w-2 text-slate-500" }),
            /* @__PURE__ */ a("span", { className: "text-slate-400", children: "Disconnected" })
          ] }),
          d === "error" && /* @__PURE__ */ a(M, { children: [
            /* @__PURE__ */ a(Lt, { className: "h-2 w-2 text-rose-500" }),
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
              /* @__PURE__ */ a(ze, { className: "h-3.5 w-3.5 text-emerald-400" }),
              /* @__PURE__ */ a("span", { className: "text-emerald-400", children: "Copied" })
            ] }) : /* @__PURE__ */ a(M, { children: [
              /* @__PURE__ */ a(mn, { className: "h-3.5 w-3.5" }),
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
              /* @__PURE__ */ a(Hn, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ a("span", { children: "Clear" })
            ]
          }
        ),
        /* @__PURE__ */ a(
          T,
          {
            variant: "outline",
            size: "sm",
            onClick: () => c((b) => !b),
            className: `h-8 px-2.5 text-xs border-slate-800 flex items-center gap-1.5 ${f ? "bg-slate-800 text-sky-400 border-sky-500/30" : "bg-slate-900 text-slate-400 hover:bg-slate-800"}`,
            title: "Toggle sticky auto-scroll",
            children: [
              /* @__PURE__ */ a(Ia, { className: "h-3.5 w-3.5" }),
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
          /* @__PURE__ */ a(oe, { className: "h-6 w-6 animate-spin text-amber-400 mb-2" }),
          /* @__PURE__ */ a("p", { children: [
            "Connecting to ",
            s.host,
            ":8888..."
          ] }),
          /* @__PURE__ */ a("p", { className: "text-[11px] text-slate-600 mt-1", children: "Opening raw TCP diagnostic stream socket on demand" })
        ] }) : /* @__PURE__ */ a(M, { children: [
          /* @__PURE__ */ a(Ge, { className: "h-8 w-8 text-slate-600 mb-2" }),
          /* @__PURE__ */ a("p", { children: "Stream connected. Awaiting HVAC frames or telemetry..." })
        ] }) }) : /* @__PURE__ */ a("div", { className: "space-y-0.5", children: i.map((b, C) => {
          let y = "text-slate-300";
          return b.level === "rx" ? y = "text-emerald-400" : b.level === "tx" ? y = "text-cyan-400" : b.level === "error" ? y = "text-rose-400 font-semibold" : b.level === "warn" ? y = "text-amber-400" : b.level === "system" && (y = "text-purple-400"), /* @__PURE__ */ a(
            "div",
            {
              className: "flex items-start gap-2 py-0.5 hover:bg-slate-900/50 rounded px-1",
              children: [
                /* @__PURE__ */ a("span", { className: "text-slate-600 select-none shrink-0 font-mono text-[11px]", children: b.timestamp }),
                /* @__PURE__ */ a("span", { className: `break-all ${y}`, children: b.text })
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
          onSubmit: (b) => {
            b.preventDefault(), V();
          },
          className: "flex items-center gap-2",
          children: [
            /* @__PURE__ */ a("div", { className: "relative flex-1", children: [
              /* @__PURE__ */ a("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 font-mono text-sm select-none", children: ">" }),
              /* @__PURE__ */ a(
                "input",
                {
                  type: "text",
                  value: g,
                  onChange: (b) => _(b.target.value),
                  placeholder: "Type command or packet bytes (e.g. status) and press Enter...",
                  disabled: d !== "connected" || w,
                  className: "w-full pl-7 pr-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 disabled:opacity-50"
                }
              )
            ] }),
            /* @__PURE__ */ a(
              T,
              {
                type: "submit",
                size: "sm",
                disabled: d !== "connected" || !g.trim() || w,
                className: "h-9 px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium rounded-lg flex items-center gap-1.5",
                children: [
                  w ? /* @__PURE__ */ a(oe, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ a(Sn, { className: "h-3.5 w-3.5" }),
                  /* @__PURE__ */ a("span", { children: "Send" })
                ]
              }
            )
          ]
        }
      )
    ] })
  ] }) });
}, no = () => {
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
    submitting: m,
    errors: u,
    setSearchQuery: p,
    setFilterStatus: f,
    expandAll: c,
    collapseAll: h,
    subscribeFleet: x,
    refreshFleet: g,
    probeNode: _,
    toggleAccordion: w,
    setSelectedBrand: $,
    setSelectedVersion: k,
    flashNode: U,
    batchFlash: E
  } = B(), H = le(null);
  q(() => {
    let N;
    return x().then((R) => {
      N = R;
    }), _(), () => {
      N && N();
    };
  }, [x, _]), q(() => {
    const N = H.current;
    if (!N) return;
    let R = N.querySelector("ha-menu-button");
    R || (R = document.createElement("ha-menu-button"), N.appendChild(R)), e && (R.hass = e);
  }, [e]);
  const F = ce(() => {
    const N = o.toLowerCase().trim();
    return t.filter((R) => {
      if (i === "online" && R.is_online === !1 || i === "offline" && R.is_online !== !1 || i === "outdated" && (!R.latest_version || R.latest_version === R.installed_version))
        return !1;
      if (N) {
        const A = (R.name || "").toLowerCase().includes(N), ee = (R.area || "").toLowerCase().includes(N), Mr = (R.host || "").toLowerCase().includes(N), zr = (R.mac || "").toLowerCase().includes(N), Pr = (R.brand || "").toLowerCase().includes(N), Hr = (R.mac_suffix || "").toLowerCase().includes(N);
        return A || ee || Mr || zr || Pr || Hr;
      }
      return !0;
    });
  }, [t, o, i]), V = t.length, b = t.filter((N) => N.is_online !== !1).length, C = V - b, y = t.filter(
    (N) => N.latest_version && N.latest_version !== N.installed_version
  ).length, L = t.length > 0 && s.size === t.length;
  return /* @__PURE__ */ a("div", { className: "min-h-full flex flex-col bg-ha-bg text-ha-text font-sans selection:bg-sky-500/30", children: [
    /* @__PURE__ */ a(to, {}),
    /* @__PURE__ */ a(ao, {}),
    /* @__PURE__ */ a("header", { className: "flex items-center justify-between border-b border-ha-border bg-ha-card px-4 sm:px-6 py-4 shadow-sm", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center gap-3.5", children: [
        /* @__PURE__ */ a(
          "div",
          {
            ref: H,
            className: "flex items-center md:hidden"
          }
        ),
        /* @__PURE__ */ a("div", { className: "h-10 w-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0", children: /* @__PURE__ */ a(Ne, { className: "h-6 w-6" }) }),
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
              /* @__PURE__ */ a(nt, { className: "h-4 w-4" }),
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
            disabled: n,
            onClick: () => g(),
            className: "flex items-center gap-2 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 h-9 px-3.5",
            children: [
              /* @__PURE__ */ a(
                br,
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
      /* @__PURE__ */ a(Xn, {}),
      /* @__PURE__ */ a(eo, { candidates: r }),
      /* @__PURE__ */ a("div", { className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-ha-card p-3.5 rounded-xl border border-ha-border", children: [
        /* @__PURE__ */ a("div", { className: "relative flex-1 min-w-[220px]", children: [
          /* @__PURE__ */ a(Nn, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ha-muted" }),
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
            fe,
            {
              id: "all",
              label: "All",
              count: V,
              active: i === "all",
              onClick: f
            }
          ),
          /* @__PURE__ */ a(
            fe,
            {
              id: "outdated",
              label: "Updates",
              count: y,
              active: i === "outdated",
              onClick: f
            }
          ),
          /* @__PURE__ */ a(
            fe,
            {
              id: "online",
              label: "Online",
              count: b,
              active: i === "online",
              onClick: f
            }
          ),
          /* @__PURE__ */ a(
            fe,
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
              onClick: L ? h : c,
              className: "h-8 px-2.5 text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-white shrink-0 flex items-center gap-1.5",
              children: L ? /* @__PURE__ */ a(M, { children: [
                /* @__PURE__ */ a(Ja, { className: "h-4 w-4" }),
                /* @__PURE__ */ a("span", { className: "hidden md:inline", children: "Collapse" })
              ] }) : /* @__PURE__ */ a(M, { children: [
                /* @__PURE__ */ a(rt, { className: "h-4 w-4" }),
                /* @__PURE__ */ a("span", { className: "hidden md:inline", children: "Expand" })
              ] })
            }
          )
        ] })
      ] }),
      F.length === 0 ? /* @__PURE__ */ a("div", { className: "text-center py-16 border border-dashed border-ha-border rounded-xl bg-ha-card/40 p-8", children: [
        /* @__PURE__ */ a(Ne, { className: "h-10 w-10 text-ha-muted mx-auto mb-3 opacity-50" }),
        /* @__PURE__ */ a("p", { className: "text-base font-medium text-ha-text", children: "No matching OpenHVAC controllers found" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted mt-1", children: "Try adjusting your search query or filter status." })
      ] }) : /* @__PURE__ */ a("div", { className: "space-y-4", children: F.map((N) => /* @__PURE__ */ a(
        Jn,
        {
          node: N,
          isExpanded: s.has(N.node_id),
          selectedBrand: l[N.node_id] || N.brand,
          selectedVersion: d[N.node_id] || N.latest_version || N.installed_version,
          isSubmitting: !!m[N.node_id],
          errorMessage: u[N.node_id],
          onToggle: w,
          onBrandChange: $,
          onVersionChange: k,
          onFlash: U
        },
        N.node_id
      )) })
    ] })
  ] });
}, Lr = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}.\\!container{width:100%!important}.container{width:100%}@media(min-width:640px){.\\!container{max-width:640px!important}.container{max-width:640px}}@media(min-width:768px){.\\!container{max-width:768px!important}.container{max-width:768px}}@media(min-width:1024px){.\\!container{max-width:1024px!important}.container{max-width:1024px}}@media(min-width:1280px){.\\!container{max-width:1280px!important}.container{max-width:1280px}}@media(min-width:1536px){.\\!container{max-width:1536px!important}.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.inset-0{inset:0}.left-0{left:0}.left-3{left:.75rem}.left-3\\.5{left:.875rem}.right-2\\.5{right:.625rem}.right-4{right:1rem}.top-1\\/2{top:50%}.top-4{top:1rem}.top-full{top:100%}.z-50{z-index:50}.m-0{margin:0}.m-2{margin:.5rem}.-mx-1{margin-left:-.25rem;margin-right:-.25rem}.mx-1{margin-left:.25rem;margin-right:.25rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-3{margin-top:.75rem;margin-bottom:.75rem}.mb-1\\.5{margin-bottom:.375rem}.mb-2{margin-bottom:.5rem}.mb-3{margin-bottom:.75rem}.mb-4{margin-bottom:1rem}.mb-6{margin-bottom:1.5rem}.ml-1\\.5{margin-left:.375rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.mr-1{margin-right:.25rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-1\\.5{margin-top:.375rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.block{display:block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.h-10{height:2.5rem}.h-11{height:2.75rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-full{height:100%}.h-px{height:1px}.max-h-64{max-height:16rem}.max-h-\\[58vh\\]{max-height:58vh}.max-h-\\[80vh\\]{max-height:80vh}.max-h-\\[92vh\\]{max-height:92vh}.min-h-\\[360px\\]{min-height:360px}.min-h-full{min-height:100%}.min-h-screen{min-height:100vh}.w-10{width:2.5rem}.w-11{width:2.75rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-5{width:1.25rem}.w-6{width:1.5rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-full{width:100%}.w-px{width:1px}.min-w-0{min-width:0px}.min-w-\\[220px\\]{min-width:220px}.min-w-\\[8rem\\]{min-width:8rem}.max-w-4xl{max-width:56rem}.max-w-6xl{max-width:72rem}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-xl{max-width:36rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-not-allowed{cursor:not-allowed}.cursor-pointer{cursor:pointer}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-text{-webkit-user-select:text;-moz-user-select:text;user-select:text}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.items-stretch{align-items:stretch}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-3\\.5{gap:.875rem}.gap-4{gap:1rem}.space-y-0\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.125rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.125rem * var(--tw-space-y-reverse))}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-2\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.625rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.625rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-3\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.875rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.875rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.self-start{align-self:flex-start}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre-wrap{white-space:pre-wrap}.break-all{word-break:break-all}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:1rem}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-sm{border-radius:calc(var(--radius) - 4px)}.rounded-xl{border-radius:.75rem}.border{border-width:1px}.border-b{border-bottom-width:1px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-amber-500\\/20{border-color:#f59e0b33}.border-amber-500\\/30{border-color:#f59e0b4d}.border-amber-500\\/40{border-color:#f59e0b66}.border-border{border-color:hsl(var(--border))}.border-cyan-500\\/30{border-color:#06b6d44d}.border-emerald-500\\/20{border-color:#10b98133}.border-emerald-500\\/30{border-color:#10b9814d}.border-fuchsia-500\\/25{border-color:#d946ef40}.border-fuchsia-500\\/30{border-color:#d946ef4d}.border-ha-border{border-color:var(--ha-card-border)}.border-indigo-500\\/30{border-color:#6366f14d}.border-rose-500\\/20{border-color:#f43f5e33}.border-rose-500\\/30{border-color:#f43f5e4d}.border-rose-900\\/50{border-color:#88133780}.border-sky-500\\/30{border-color:#0ea5e94d}.border-sky-500\\/40{border-color:#0ea5e966}.border-slate-700{--tw-border-opacity: 1;border-color:rgb(51 65 85 / var(--tw-border-opacity, 1))}.border-slate-700\\/50{border-color:#33415580}.border-slate-700\\/60{border-color:#33415599}.border-slate-800{--tw-border-opacity: 1;border-color:rgb(30 41 59 / var(--tw-border-opacity, 1))}.border-slate-800\\/80{border-color:#1e293bcc}.border-transparent{border-color:transparent}.border-violet-500\\/30{border-color:#8b5cf64d}.bg-\\[\\#070a10\\]{--tw-bg-opacity: 1;background-color:rgb(7 10 16 / var(--tw-bg-opacity, 1))}.bg-amber-500\\/10{background-color:#f59e0b1a}.bg-amber-500\\/15{background-color:#f59e0b26}.bg-amber-500\\/20{background-color:#f59e0b33}.bg-amber-500\\/\\[0\\.03\\]{background-color:#f59e0b08}.bg-amber-600{--tw-bg-opacity: 1;background-color:rgb(217 119 6 / var(--tw-bg-opacity, 1))}.bg-black\\/80{background-color:#000c}.bg-card{background-color:hsl(var(--card))}.bg-cyan-500\\/10{background-color:#06b6d41a}.bg-destructive{background-color:hsl(var(--destructive))}.bg-emerald-400{--tw-bg-opacity: 1;background-color:rgb(52 211 153 / var(--tw-bg-opacity, 1))}.bg-emerald-500{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.bg-emerald-500\\/10{background-color:#10b9811a}.bg-emerald-500\\/15{background-color:#10b98126}.bg-emerald-600{--tw-bg-opacity: 1;background-color:rgb(5 150 105 / var(--tw-bg-opacity, 1))}.bg-fuchsia-500\\/10{background-color:#d946ef1a}.bg-fuchsia-500\\/15{background-color:#d946ef26}.bg-ha-bg{background-color:var(--ha-bg)}.bg-ha-border{background-color:var(--ha-card-border)}.bg-ha-card{background-color:var(--ha-card)}.bg-indigo-500\\/10{background-color:#6366f11a}.bg-primary{background-color:hsl(var(--primary))}.bg-rose-500{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.bg-rose-500\\/10{background-color:#f43f5e1a}.bg-rose-500\\/20{background-color:#f43f5e33}.bg-rose-600{--tw-bg-opacity: 1;background-color:rgb(225 29 72 / var(--tw-bg-opacity, 1))}.bg-rose-600\\/20{background-color:#e11d4833}.bg-rose-950\\/40{background-color:#4c051966}.bg-rose-950\\/60{background-color:#4c051999}.bg-secondary{background-color:hsl(var(--secondary))}.bg-sky-400{--tw-bg-opacity: 1;background-color:rgb(56 189 248 / var(--tw-bg-opacity, 1))}.bg-sky-500{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.bg-sky-500\\/10{background-color:#0ea5e91a}.bg-sky-500\\/15{background-color:#0ea5e926}.bg-sky-600{--tw-bg-opacity: 1;background-color:rgb(2 132 199 / var(--tw-bg-opacity, 1))}.bg-slate-800{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.bg-slate-800\\/80{background-color:#1e293bcc}.bg-slate-900{--tw-bg-opacity: 1;background-color:rgb(15 23 42 / var(--tw-bg-opacity, 1))}.bg-slate-900\\/90{background-color:#0f172ae6}.bg-slate-950{--tw-bg-opacity: 1;background-color:rgb(2 6 23 / var(--tw-bg-opacity, 1))}.bg-transparent{background-color:transparent}.bg-violet-500\\/10{background-color:#8b5cf61a}.bg-white\\/20{background-color:#fff3}.bg-gradient-to-br{background-image:linear-gradient(to bottom right,var(--tw-gradient-stops))}.bg-gradient-to-r{background-image:linear-gradient(to right,var(--tw-gradient-stops))}.from-amber-500\\/10{--tw-gradient-from: rgb(245 158 11 / .1) var(--tw-gradient-from-position);--tw-gradient-to: rgb(245 158 11 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.from-amber-600{--tw-gradient-from: #d97706 var(--tw-gradient-from-position);--tw-gradient-to: rgb(217 119 6 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.from-fuchsia-700{--tw-gradient-from: #a21caf var(--tw-gradient-from-position);--tw-gradient-to: rgb(162 28 175 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.from-sky-500{--tw-gradient-from: #0ea5e9 var(--tw-gradient-from-position);--tw-gradient-to: rgb(14 165 233 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.via-ha-card{--tw-gradient-to: rgb(255 255 255 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--ha-card) var(--tw-gradient-via-position), var(--tw-gradient-to)}.to-amber-500{--tw-gradient-to: #f59e0b var(--tw-gradient-to-position)}.to-blue-600{--tw-gradient-to: #2563eb var(--tw-gradient-to-position)}.to-ha-card{--tw-gradient-to: var(--ha-card) var(--tw-gradient-to-position)}.to-sky-600{--tw-gradient-to: #0284c7 var(--tw-gradient-to-position)}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-2\\.5{padding:.625rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-6{padding:1.5rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-8{padding-left:2rem;padding-right:2rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-16{padding-top:4rem;padding-bottom:4rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-4{padding-top:1rem;padding-bottom:1rem}.pb-1{padding-bottom:.25rem}.pb-3{padding-bottom:.75rem}.pb-32{padding-bottom:8rem}.pl-10{padding-left:2.5rem}.pl-3{padding-left:.75rem}.pl-7{padding-left:1.75rem}.pr-3{padding-right:.75rem}.pr-3\\.5{padding-right:.875rem}.pr-6{padding-right:1.5rem}.pr-8{padding-right:2rem}.pt-0{padding-top:0}.pt-0\\.5{padding-top:.125rem}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.text-left{text-align:left}.text-center{text-align:center}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.font-sans{font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-base{font-size:1rem;line-height:1.5rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xs{font-size:.75rem;line-height:1rem}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.italic{font-style:italic}.leading-none{line-height:1}.leading-relaxed{line-height:1.625}.tracking-tight{letter-spacing:-.025em}.tracking-wide{letter-spacing:.025em}.tracking-wider{letter-spacing:.05em}.text-amber-100{--tw-text-opacity: 1;color:rgb(254 243 199 / var(--tw-text-opacity, 1))}.text-amber-200{--tw-text-opacity: 1;color:rgb(253 230 138 / var(--tw-text-opacity, 1))}.text-amber-200\\/80{color:#fde68acc}.text-amber-300{--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.text-amber-400{--tw-text-opacity: 1;color:rgb(251 191 36 / var(--tw-text-opacity, 1))}.text-card-foreground{color:hsl(var(--card-foreground))}.text-cyan-400{--tw-text-opacity: 1;color:rgb(34 211 238 / var(--tw-text-opacity, 1))}.text-destructive-foreground{color:hsl(var(--destructive-foreground))}.text-emerald-300{--tw-text-opacity: 1;color:rgb(110 231 183 / var(--tw-text-opacity, 1))}.text-emerald-400{--tw-text-opacity: 1;color:rgb(52 211 153 / var(--tw-text-opacity, 1))}.text-foreground{color:hsl(var(--foreground))}.text-fuchsia-300{--tw-text-opacity: 1;color:rgb(240 171 252 / var(--tw-text-opacity, 1))}.text-fuchsia-400{--tw-text-opacity: 1;color:rgb(232 121 249 / var(--tw-text-opacity, 1))}.text-fuchsia-400\\/80{color:#e879f9cc}.text-ha-muted{color:var(--ha-text-secondary)}.text-ha-text{color:var(--ha-text-primary)}.text-indigo-300{--tw-text-opacity: 1;color:rgb(165 180 252 / var(--tw-text-opacity, 1))}.text-muted-foreground{color:hsl(var(--muted-foreground))}.text-primary{color:hsl(var(--primary))}.text-primary-foreground{color:hsl(var(--primary-foreground))}.text-purple-400{--tw-text-opacity: 1;color:rgb(192 132 252 / var(--tw-text-opacity, 1))}.text-rose-200{--tw-text-opacity: 1;color:rgb(254 205 211 / var(--tw-text-opacity, 1))}.text-rose-300{--tw-text-opacity: 1;color:rgb(253 164 175 / var(--tw-text-opacity, 1))}.text-rose-300\\/80{color:#fda4afcc}.text-rose-400{--tw-text-opacity: 1;color:rgb(251 113 133 / var(--tw-text-opacity, 1))}.text-rose-400\\/60{color:#fb718599}.text-rose-500{--tw-text-opacity: 1;color:rgb(244 63 94 / var(--tw-text-opacity, 1))}.text-secondary-foreground{color:hsl(var(--secondary-foreground))}.text-sky-300{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.text-sky-400{--tw-text-opacity: 1;color:rgb(56 189 248 / var(--tw-text-opacity, 1))}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-300{--tw-text-opacity: 1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-slate-600{--tw-text-opacity: 1;color:rgb(71 85 105 / var(--tw-text-opacity, 1))}.text-violet-300{--tw-text-opacity: 1;color:rgb(196 181 253 / var(--tw-text-opacity, 1))}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline{text-decoration-line:underline}.underline-offset-2{text-underline-offset:2px}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-75{opacity:.75}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-inner{--tw-shadow: inset 0 2px 4px 0 rgb(0 0 0 / .05);--tw-shadow-colored: inset 0 2px 4px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.ring-1{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-amber-500\\/20{--tw-ring-color: rgb(245 158 11 / .2)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-100{transition-duration:.1s}.duration-150{transition-duration:.15s}.duration-200{transition-duration:.2s}.duration-300{transition-duration:.3s}@keyframes enter{0%{opacity:var(--tw-enter-opacity, 1);transform:translate3d(var(--tw-enter-translate-x, 0),var(--tw-enter-translate-y, 0),0) scale3d(var(--tw-enter-scale, 1),var(--tw-enter-scale, 1),var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity, 1);transform:translate3d(var(--tw-exit-translate-x, 0),var(--tw-exit-translate-y, 0),0) scale3d(var(--tw-exit-scale, 1),var(--tw-exit-scale, 1),var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))}}.animate-in{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.fade-in{--tw-enter-opacity: 0}.fade-in-50{--tw-enter-opacity: .5}.zoom-in-95{--tw-enter-scale: .95}.duration-100{animation-duration:.1s}.duration-150{animation-duration:.15s}.duration-200{animation-duration:.2s}.duration-300{animation-duration:.3s}.running{animation-play-state:running}:host{display:block;height:100%;box-sizing:border-box;overflow-y:auto;-webkit-overflow-scrolling:touch}:host,:root,.openhvac-scope,#ha-portal-root{--radius: .5rem;--ha-bg: var(--primary-background-color, #0b0f19);--ha-card: var(--card-background-color, var(--ha-card-background, #111827));--ha-card-subtle: var(--secondary-background-color, #1a2234);--ha-card-border: var(--divider-color, rgba(255, 255, 255, .12));--ha-primary: var(--primary-color, #0284c7);--ha-text-primary: var(--primary-text-color, #f3f4f6);--ha-text-secondary: var(--secondary-text-color, #9ca3af);--ha-success: var(--success-color, #10b981);--ha-warning: var(--warning-color, #f59e0b);--ha-error: var(--error-color, #ef4444);font-size:14px;line-height:1.5;font-family:var(--ha-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif);color:var(--ha-text-primary);background-color:var(--ha-bg)}.ha-react-app-root{min-height:100%;width:100%;box-sizing:border-box}*,*:before,*:after{box-sizing:border-box}::-webkit-scrollbar{width:6px;height:6px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#ffffff26;border-radius:3px}::-webkit-scrollbar-thumb:hover{background:#ffffff4d}.selection\\:bg-sky-500 *::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500 *::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30 *::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30 *::selection{background-color:#0ea5e94d}.selection\\:text-white *::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white *::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:bg-sky-500::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30::selection{background-color:#0ea5e94d}.selection\\:text-white::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.placeholder\\:text-slate-600::-moz-placeholder{--tw-text-opacity: 1;color:rgb(71 85 105 / var(--tw-text-opacity, 1))}.placeholder\\:text-slate-600::placeholder{--tw-text-opacity: 1;color:rgb(71 85 105 / var(--tw-text-opacity, 1))}.hover\\:bg-accent:hover{background-color:hsl(var(--accent))}.hover\\:bg-amber-500:hover{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.hover\\:bg-amber-500\\/\\[0\\.07\\]:hover{background-color:#f59e0b12}.hover\\:bg-destructive\\/80:hover{background-color:hsl(var(--destructive) / .8)}.hover\\:bg-destructive\\/90:hover{background-color:hsl(var(--destructive) / .9)}.hover\\:bg-emerald-500:hover{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.hover\\:bg-primary\\/80:hover{background-color:hsl(var(--primary) / .8)}.hover\\:bg-primary\\/90:hover{background-color:hsl(var(--primary) / .9)}.hover\\:bg-rose-500:hover{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.hover\\:bg-rose-500\\/30:hover{background-color:#f43f5e4d}.hover\\:bg-rose-600\\/40:hover{background-color:#e11d4866}.hover\\:bg-secondary\\/80:hover{background-color:hsl(var(--secondary) / .8)}.hover\\:bg-sky-500:hover{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-700:hover{--tw-bg-opacity: 1;background-color:rgb(51 65 85 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800:hover{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800\\/30:hover{background-color:#1e293b4d}.hover\\:bg-slate-800\\/40:hover{background-color:#1e293b66}.hover\\:bg-slate-900\\/50:hover{background-color:#0f172a80}.hover\\:from-amber-500:hover{--tw-gradient-from: #f59e0b var(--tw-gradient-from-position);--tw-gradient-to: rgb(245 158 11 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.hover\\:from-fuchsia-600:hover{--tw-gradient-from: #c026d3 var(--tw-gradient-from-position);--tw-gradient-to: rgb(192 38 211 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.hover\\:from-sky-400:hover{--tw-gradient-from: #38bdf8 var(--tw-gradient-from-position);--tw-gradient-to: rgb(56 189 248 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.hover\\:to-amber-400:hover{--tw-gradient-to: #fbbf24 var(--tw-gradient-to-position)}.hover\\:to-blue-500:hover{--tw-gradient-to: #3b82f6 var(--tw-gradient-to-position)}.hover\\:to-sky-500:hover{--tw-gradient-to: #0ea5e9 var(--tw-gradient-to-position)}.hover\\:text-accent-foreground:hover{color:hsl(var(--accent-foreground))}.hover\\:text-ha-text:hover{color:var(--ha-text-primary)}.hover\\:text-sky-300:hover{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.hover\\:text-white:hover{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:underline:hover{text-decoration-line:underline}.focus\\:border-emerald-500\\/50:focus{border-color:#10b98180}.focus\\:border-sky-500\\/50:focus{border-color:#0ea5e980}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-1:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-emerald-500\\/30:focus{--tw-ring-color: rgb(16 185 129 / .3)}.focus\\:ring-ring:focus{--tw-ring-color: hsl(var(--ring))}.focus\\:ring-sky-500:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(14 165 233 / var(--tw-ring-opacity, 1))}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-1:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-color: hsl(var(--ring))}.active\\:bg-rose-500\\/40:active{background-color:#f43f5e66}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-50:disabled{opacity:.5}@media(min-width:640px){.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:self-center{align-self:center}.sm\\:p-5{padding:1.25rem}.sm\\:p-6{padding:1.5rem}.sm\\:px-6{padding-left:1.5rem;padding-right:1.5rem}.sm\\:pb-0{padding-bottom:0}.sm\\:text-left{text-align:left}.sm\\:text-xl{font-size:1.25rem;line-height:1.75rem}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}.md\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.md\\:flex-row{flex-direction:row}.md\\:items-center{align-items:center}}@media(min-width:1024px){.lg\\:grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}}', oo = lr({
  component: no,
  styles: Lr,
  onHassChange: (e) => B.getState().setHass(e)
}), so = ({
  hass: e,
  config: t
}) => {
  const r = B((A) => A.hass), n = B((A) => A.selectedBrands), s = B((A) => A.selectedVersions), o = B((A) => A.submitting), i = B((A) => A.errors), l = B((A) => A.setSelectedBrand), d = B((A) => A.setSelectedVersion), m = B((A) => A.flashEntity), u = e || r, p = G.useMemo(() => {
    if (t?.entity) return t.entity;
    if (u?.states) {
      const A = Object.keys(u.states).find(
        (ee) => ee.startsWith("update.linkerlabs_") || ee.startsWith("update.") && ee.includes("openhvac")
      );
      return A || Object.keys(u.states).find((ee) => ee.startsWith("update."));
    }
  }, [t?.entity, u?.states]), f = p ? u?.states[p] : void 0, c = f?.attributes || {}, h = !!(f && f.state !== "unavailable"), x = Math.min(Math.max(c.update_percentage ?? 0, 0), 100), g = !!(c.in_progress || p && o[p]), _ = (c.current_brand || "mitsubishi").toLowerCase(), w = c.installed_version || (f?.state !== "off" && f?.state !== "on" && f?.state !== "unavailable" ? f?.state : "v1.0.0") || "v1.0.0", $ = c.hw_revision || "Rev 1.0", k = c.active_partition || "ota_0", U = c.status_message || `Flashing target partition (${x}%)...`, E = c.available_brands && c.available_brands.length > 0 ? c.available_brands : [_], H = c.available_versions && c.available_versions.length > 0 ? c.available_versions : [];
  if (q(() => {
    if (p) {
      if (!n[p] && E.length > 0) {
        const A = E.includes(_) ? _ : E[0];
        l(p, A);
      }
      if (!s[p]) {
        const A = c.latest_version || (H.length > 0 ? H[0] : "");
        A && d(p, A);
      }
    }
  }, [
    p,
    n,
    s,
    E,
    H,
    _,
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
  const F = n[p] || _, V = s[p] || c.latest_version || w, b = !!o[p], C = i[p], y = t?.title || c.device_name || (c.mac_suffix ? `OpenHVAC — ${c.mac_suffix}` : "OpenHVAC"), L = [
    c.serial_number ? `SN: ${c.serial_number}` : "Firmware Manager",
    c.area ? `Area: ${c.area}` : null,
    c.ip_address ? c.ip_address : null
  ].filter(Boolean), N = () => {
    m(p, F, V);
  }, R = !!c.latest_version && c.latest_version !== w;
  return /* @__PURE__ */ a("div", { className: "rounded-xl border border-ha-border bg-ha-card text-ha-text shadow-sm p-4 space-y-4 font-sans select-none", children: [
    /* @__PURE__ */ a("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ a("div", { className: "h-8 w-8 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0", children: /* @__PURE__ */ a(Ne, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ a("h3", { className: "text-sm font-semibold text-ha-text tracking-tight", children: y }),
          /* @__PURE__ */ a("p", { className: "text-[11px] text-ha-muted", children: L.join(" • ") })
        ] })
      ] }),
      /* @__PURE__ */ a(Dn, { rev: $ })
    ] }),
    /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center gap-1.5", children: [
      c.mac_suffix && /* @__PURE__ */ a("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60", children: [
        "SN: ",
        c.mac_suffix
      ] }),
      /* @__PURE__ */ a(En, { isOnline: h }),
      /* @__PURE__ */ a(xr, { brand: _ }),
      /* @__PURE__ */ a(kr, { slot: k }),
      /* @__PURE__ */ a(wr, { version: w, hasUpdate: R }),
      R && c.release_scope && /* @__PURE__ */ a(vr, { scope: c.release_scope }),
      R && c.is_prerelease && /* @__PURE__ */ a(yr, {}),
      /* @__PURE__ */ a("span", { className: "text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 font-medium", children: [
        /* @__PURE__ */ a(We, { className: "h-3 w-3" }),
        " CRC-32 OK"
      ] })
    ] }),
    /* @__PURE__ */ a(
      $r,
      {
        id: p,
        currentBrand: _,
        currentVersion: w,
        latestVersion: c.latest_version,
        availableBrands: E,
        availableBrandDescriptors: c.available_brand_descriptors,
        availableVersions: H,
        brandAvailableVersions: c.brand_available_versions,
        isOnline: h,
        isFlashing: g,
        progress: x,
        statusMessage: U,
        selectedBrand: F,
        selectedVersion: V,
        isSubmitting: b,
        errorMessage: C,
        onBrandChange: (A) => l(p, A),
        onVersionChange: (A) => d(p, A),
        onFlash: N,
        buttonLabel: "Flash Engine via LAN",
        compact: !0
      }
    )
  ] });
}, io = lr({
  component: so,
  styles: Lr,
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
  customElements.get("openhvac-card") || customElements.define("openhvac-card", io);
} catch {
}
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", oo);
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
  Na as HassErrorBoundary,
  io as OpenHVACCard,
  oo as OpenHVACPanel,
  ir as PortalContext,
  ka as PortalProvider,
  Sa as adoptStylesheet,
  Ca as createAdoptedStylesheet,
  lr as createHassElement,
  ya as usePortalContainer
};
