var P, vr, oe, ut, Ie, wr, Pe, _r, _t, ht, yr, Ye = Symbol.for("pv"), Be = {}, je = [], Ha = /^m(i|n|o|s|text|space)$/, Ke = Array.isArray, Ge = je.slice, ie = Object.assign;
function de(e) {
  e && e.parentNode && e.remove();
}
function xe(e, t, r) {
  var n, o, i, s = {}, l = arguments.length;
  for (i in t) i == "key" ? n = t[i] : i == "ref" && typeof e != "function" ? o = t[i] : s[i] = t[i];
  return l > 2 && (s.children = l > 3 ? Ge.call(arguments, 2) : r), ue(e, s, n, o, null);
}
function Va(e, t, r) {
  var n, o, i, s = ie({}, e.props), l = arguments.length;
  for (i in t) i == "key" ? n = t[i] : i == "ref" && typeof e.type != "function" ? o = t[i] : s[i] = t[i];
  return l > 2 && (s.children = l > 3 ? Ge.call(arguments, 2) : r), ue(e.type, s, n !== void 0 ? n : e.key, o !== void 0 ? o : e.ref, null);
}
function ue(e, t, r, n, o) {
  var i = { type: e, props: t, key: r, ref: n, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: Ye, __v: o || ++vr, __i: -1, __u: 0 };
  return !o && P.vnode && P.vnode(i), i;
}
function Ma() {
  return { current: null };
}
function E(e) {
  return e.children;
}
function ee(e, t) {
  this.props = e, this.context = t, this.__g = 0;
}
function se(e, t) {
  if (t == null) return e.__ && se(e.__, e.__i + 1);
  for (var r; t < e.__k.length; t++) if ((r = e.__k[t]) && r.__e) return r.__e;
  return typeof e.type != "function" || e.props.__P ? null : se(e);
}
function $a(e) {
  var t, r = e.__v, n = r.__e, o = [], i = [], s = e.__P;
  s && ((t = ie({ constructor: Ye }, r)).__v = r.__v + 1, P.vnode && P.vnode(t), yt(s, t, r, e.__n, s.namespaceURI, 32 & r.__u ? [n] : null, o, n || se(r), 32 & r.__u, i), t.__v = r.__v, t.__.__k[t.__i] = t, Ar(o, t, i), r.__ = r.__e = null, t.__e != n && kr(t));
}
function kr(e) {
  if ((e = e.__) && e.__c && !e.props.__P) return e.__e = null, e.__k.some(function(t) {
    return t && (e.__e = t.__e);
  }), kr(e);
}
function mt(e) {
  (8 & e.__g || (e.__g |= 8, oe.push(e), Ie++)) && ut == P.debounceRendering || ((ut = P.debounceRendering) || queueMicrotask)(Nr);
}
function Nr() {
  try {
    for (var e, t = 1; oe.length; ) oe.length > t && oe.sort(wr), e = oe.shift(), t = oe.length, 8 & e.__g && $a(e);
  } finally {
    (Ie = oe.length) && (ut || queueMicrotask)(Nr);
  }
}
function Cr(e, t, r, n, o, i, s, l, c, d, h) {
  var f, m, u, p, g, b, _ = n.__k || je, k = t.length;
  for (c = Ta(r, t, _, c, k), f = 0; f < k; f++) (u = r.__k[f]) != null && (m = ~u.__i && _[u.__i] || Be, u.__i = f, b = yt(e, u, m, o, i, s, l, c, d, h), p = u.__e, (m.ref != u.ref || 8 & m.__u) && (m.ref && kt(m.ref, null, u, m), u.ref && h.push(u.ref, u.__c || p, u)), g = g || p, 4 & u.__u ? (c = Lr(u, c, e, !m.__v), m.__e && (m.__e = null)) : typeof u.type == "function" && b !== void 0 ? c = b : p && (c = p.nextSibling), u.__u &= -21);
  return r.__e = g, c;
}
function Ta(e, t, r, n, o) {
  var i, s, l, c, d, h, f, m, u, p = r.length, g = p, b = 0, _ = 0, k = e.__k = Array(o);
  for (i = 0; i < o; i++) (s = t[i]) != null && typeof s != "boolean" && typeof s != "function" ? (typeof s != "object" || s.constructor === String ? s = k[i] = ue(null, s) : Ke(s) ? s = k[i] = ue(E, { children: s }) : s.constructor === Ye && s.__b ? s = k[i] = ue(s.type, s.props, s.key, s.ref, s.__v) : k[i] = s, c = i + b, s.__ = e, s.__b = e.__b + 1, l = null, ~(d = s.__i = Da(s, r, c, g)) && (g--, (l = r[d]) && (l.__u |= 2)), l && l.__v ? (s.__u |= 16, d == c - 1 ? b-- : d == c + 1 ? b++ : d != c && (d > c ? b-- : b++, _ = 1)) : (~d || (o > p ? b-- : o < p && b++), typeof s.type != "function" && (s.__u |= 4))) : k[i] = null;
  if (_) {
    for (h = [], f = [], i = 0; i < o; i++) if ((s = k[i]) && 16 & s.__u) {
      for (b = 0, m = h.length; b < m; ) h[u = b + m >> 1] < s.__i ? b = u + 1 : m = u;
      h[b] = s.__i, f[i] = b + 1;
    }
    for (b = h.length; i--; ) f[i] && (f[i] == b ? b-- : k[i].__u |= 4);
  }
  if (g) for (i = 0; i < p; i++) !(l = r[i]) || 2 & l.__u || (l.__e == n && (n = se(l)), Nt(l, l));
  return n;
}
function Lr(e, t, r, n) {
  var o, i, s, l;
  if (typeof e.type == "function") {
    if (e.props.__P) return t;
    if (o = e.__k) for (i = 0; i < o.length; i++) o[i] && (o[i].__ = e, t = Lr(o[i], t, r, !1));
    return t;
  }
  for (t && !t.parentNode && (t = se(e)) && !t.parentNode && (t = null), s = e.__e, l = t; l && l.nodeType == 8; ) l = l.nextSibling;
  for (s != l && (!n && r.moveBefore && s.parentNode ? r.moveBefore(s, t) : r.insertBefore(s, t || null)), t = s; (t = t && t.nextSibling) && t.nodeType == 8 && !t.data.startsWith("$s"); ) ;
  return t;
}
function he(e, t) {
  return t = t || [], e != null && typeof e != "boolean" && (Ke(e) ? e.some(function(r) {
    he(r, t);
  }) : t.push(e)), t;
}
function Da(e, t, r, n) {
  var o, i = e.key, s = e.type, l = t[r], c = l && !(2 & l.__u);
  if (l === null && i == null || c && i == l.key && s == l.type) return r;
  if (n > (c ? 1 : 0)) {
    for (o = r - 1; o >= 0; o--) if ((l = t[o]) && !(2 & l.__u) && i == l.key && s == l.type) return o;
    for (o = r + 1; o < t.length; o++) if ((l = t[o]) && !(2 & l.__u) && i == l.key && s == l.type) return o;
  }
  return -1;
}
function Ft(e, t, r) {
  r == null && (r = ""), t[0] == "-" ? e.setProperty(t, r) : e[t] = r;
}
function De(e, t, r, n, o) {
  var i, s;
  if (t == "style") if (typeof r == "string") e.style.cssText = r;
  else {
    if (typeof n == "string" && (e.style.cssText = n = ""), n) for (t in n) r && t in r || Ft(e.style, t);
    if (r) for (t in r) n && r[t] == n[t] || Ft(e.style, t, r[t]);
  }
  else if (t[0] == "o" && t[1] == "n") typeof r != "function" && (r = null), typeof n != "function" && (n = null), (e.__e || (e.__e = {}))[t] = r, r && n || (s = ht[t] || (ht[t] = Pa(t)), (e.__a || (e.__a = {}))[t] = _t, i = t != (t = t.replace(_r, "$1")), (t = t.slice(2))[0] < "a" && (t = t.toLowerCase()), r ? e.addEventListener(t, s, i) : e.removeEventListener(t, s, i));
  else {
    if (o == "http://www.w3.org/2000/svg") t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
    else if (t != "width" && t != "height" && t != "href" && t != "list" && t != "form" && t != "tabIndex" && t != "download" && t != "rowSpan" && t != "colSpan" && t != "role" && t != "popover" && t in e) try {
      return void (e[t] = r ?? "");
    } catch {
    }
    if (typeof r == "function") return;
    r == null || r === !1 && t[4] != "-" ? e.removeAttribute(t) : e.setAttribute(t, t == "popover" && r == 1 ? "" : r);
  }
}
function Pa(e) {
  return function(t) {
    var r = this.__e;
    if (r) {
      if (r = r[e], t[Pe] == null) t[Pe] = _t++;
      else if (t[Pe] < this.__a[e]) return;
      return r(P.event ? P.event(t) : t);
    }
  };
}
function yt(e, t, r, n, o, i, s, l, c, d) {
  var h, f, m, u, p, g, b, _, k, w, S, x, v, M, R, T, D, O, V = t.type;
  if (t.constructor !== Ye) return null;
  128 & r.__u && (c = 32 & r.__u, h = r.__c.__z) && (t.__u |= c, f = i = [], h.nodeType == 8 ? l = Ee(h, i) : i.push(h), l = i[0] || l), (h = P.__b) && h(t);
  e: if (typeof V == "function") {
    m = s.length;
    try {
      if (_ = t.props, k = (h = V.prototype) && h.render, w = (h = V.contextType) && n[h.__c], S = h ? w ? w.props.value : h.__ : n, (u = r.__c) ? (t.__c = u, 2 & u.__g && (u.__g |= 1)) : (k ? t.__c = u = new V(_, S) : (t.__c = u = new ee(_, S), u.constructor = V, u.render = Ra), w && w.sub(u), u.state || (u.state = {}), u.__n = n, u.__g |= 8, u.__h = [], u.__k = []), k && (u.__s || (u.__s = u.state), V.getDerivedStateFromProps && (u.__s == u.state && (u.__s = ie({}, u.__s)), ie(u.__s, V.getDerivedStateFromProps(_, u.__s)))), p = u.props, g = u.state, u.__v = t, r.__c) {
        if (_ !== p && k && !V.getDerivedStateFromProps && u.componentWillReceiveProps && u.componentWillReceiveProps(_, S), t.__v == r.__v && !(8 & u.__g) || !(4 & u.__g) && u.shouldComponentUpdate && u.shouldComponentUpdate(_, u.__s, S) === !1) {
          t.__v != r.__v && (u.props = _, u.state = u.__s, u.__g &= -9), t.__e = r.__e, t.__k = r.__k, t.__k.some(function(L) {
            L && (L.__ = t);
          }), je.push.apply(u.__h, u.__k), u.__k = [], u.__h.length && s.push(u), l = se(r);
          break e;
        }
        u.componentWillUpdate && u.componentWillUpdate(_, u.__s, S), k && u.componentDidUpdate && u.__h.push(function() {
          u.componentDidUpdate(p, g, b);
        });
      } else k && !V.getDerivedStateFromProps && u.componentWillMount && u.componentWillMount(), k && u.componentDidMount && u.__h.push(u.componentDidMount);
      u.context = S, u.props = _, u.__P = e, u.__g &= -5, x = P.__r, v = k ? 25 : 0;
      do
        u.__g &= -9, x && x(t), h = u.render(u.props, u.state = u.__s, u.context);
      while (8 & u.__g && ++v < 25);
      k && (je.push.apply(u.__h, u.__k), u.__k = []), u.state = u.__s, u.getChildContext && (n = ie({}, n, u.getChildContext())), k && r.__c && u.getSnapshotBeforeUpdate && (b = u.getSnapshotBeforeUpdate(p, g)), M = h && h.type === E && h.key == null ? h.props.children : h, _.__P && (h = l, o = (e = _.__P).namespaceURI, c = i = null, r.props && r.props.__P != e && (r.__k.some(function(L) {
        L && Nt(L, L);
      }), r.__k = null), l = r.__k ? se(r, 0) : null), l = Cr(e, Ke(M) ? M : [M], t, r, n, o, i, s, l, c, d), _.__P && (t.__e = null, l = h), t.__u &= -161, f && f.some(de), u.__h.length && s.push(u), 1 & u.__g && (u.__g &= -4);
    } catch (L) {
      if (s.length = m, t.__v = null, c || i) if (L && L.then) {
        if (t.__u |= 128 | c, i) {
          for (~(D = i.indexOf(l || void 0)) || (D = i.length); (O = i[D - 1]) && O.nodeType == 8; ) D--;
          for (; D < i.length; D++) if (O = i[D]) if (i[D] = null, R) {
            if (O == T) break;
          } else {
            if (O.nodeType != 8) break;
            O.data.startsWith("$s") && (T = Ee(R = O));
          }
        }
        if (!R) {
          for (; l && l.nodeType == 8 && l.nextSibling; ) l = l.nextSibling;
          R = l;
        }
        (h = Ee(R = t.__c.__z || (t.__c.__z = R))) ? (t.__e = R, l = h) : t.__e = l, l = l && l.nextSibling;
      } else i && i.some(de);
      else t.__e = r.__e;
      t.__k || (t.__k = r.__k || []), L && L.then || Sr(t), P.__e(L, t, r);
    }
  } else l = t.__e = Ea(r.__e, t, r, n, o, i, s, c, d, e);
  return (h = P.diffed) && h(t), l;
}
function Ee(e, t) {
  if (e && e.nodeType == 8 && e.data.startsWith("$s")) for (var r = 1; e = e.nextSibling; ) {
    if (e.nodeType == 8) {
      if (e.data.startsWith("$s")) r++;
      else if (e.data.startsWith("/$s") && !--r) return e;
    }
    t && t.push(e);
  }
}
function Sr(e) {
  e && (e.__c && (e.__c.__g |= 4), e.__k && e.__k.some(Sr));
}
function Ar(e, t, r) {
  for (var n = 0; n < r.length; ) kt(r[n++], r[n++], r[n++]);
  P.__c && P.__c(t, e), e.some(function(o) {
    try {
      e = o.__h, o.__h = [], e.some(function(i) {
        i.call(o);
      });
    } catch (i) {
      P.__e(i, o.__v);
    }
  });
}
function Ea(e, t, r, n, o, i, s, l, c, d) {
  var h, f, m, u, p, g, b, _, k = r.props || Be, w = t.props, S = t.type;
  if (S == "svg" ? o = "http://www.w3.org/2000/svg" : S == "math" ? o = "http://www.w3.org/1998/Math/MathML" : o || (o = "http://www.w3.org/1999/xhtml"), i) {
    for (h = 0; h < i.length; h++) if ((p = i[h]) && (S ? p.localName == S : p.nodeType == 3)) {
      e = p, i[h] = null;
      break;
    }
  }
  if (!e) {
    if (_ = d.ownerDocument || document, !S) return _.createTextNode(w);
    e = _.createElementNS(o, S, w.is ? w : d), l && (P.__m && P.__m(t, i), l = !1), i = null;
  }
  if (S) {
    if (d = S == "template" && e.content || e, i = S == "textarea" && w.defaultValue != null ? null : i && Ge.call(d.childNodes), !l && i) for (k = {}, h = 0; h < e.attributes.length; h++) k[(p = e.attributes[h]).name] = p.value;
    for (h in k) p = k[h], h == "dangerouslySetInnerHTML" ? m = p : h == "children" || h in w || h == "value" && "defaultValue" in w || h == "checked" && "defaultChecked" in w || De(e, h, null, p, o);
    for (h in w) p = w[h], h == "children" ? u = p : h == "dangerouslySetInnerHTML" ? f = p : h == "value" ? g = p : h == "checked" ? b = p : l && typeof p != "function" || k[h] === p || De(e, h, p, k[h], o);
    f ? (l || m && (f.__html == m.__html || f.__html == e.innerHTML) || (e.innerHTML = f.__html), t.__k = []) : (m && (e.textContent = ""), (S == "foreignObject" || o == "http://www.w3.org/1998/Math/MathML" && Ha.test(S)) && (o = "http://www.w3.org/1999/xhtml"), Cr(d, Ke(u) ? u : [u], t, r, n, o, i, s, i ? i[0] : r.__k && se(r, 0), l, c), i && i.some(de)), l && S != "textarea" || (h = "value", S == "progress" && g == null ? e.removeAttribute(h) : g == null || g === e[h] && (S != "progress" || g) || De(e, h, g, k[h], o), h = "checked", b != null && b != e[h] && De(e, h, b, k[h], o));
  } else k === w || l && e.data == w || (e.data = w);
  return e;
}
function kt(e, t, r, n) {
  try {
    typeof e == "function" ? t ? t.__x = e(t) || 1 : n && (n = n.__c || n.__e) && (t = n.__x) && (n.__x = null, typeof t == "function" ? t() : e(null)) : e.current = t;
  } catch (o) {
    P.__e(o, r);
  }
}
function Nt(e, t, r) {
  var n, o, i, s;
  if (P.unmount && P.unmount(e), !(n = e.ref) || n.current && n.current != e.__e || kt(n, null, t, e), n = e.__c) {
    if (n.componentWillUnmount) try {
      n.componentWillUnmount();
    } catch (l) {
      P.__e(l, t);
    }
    n.__P = n.__n = null;
  }
  if (n = e.__k) for (s = 0; s < n.length; s++) n[s] && Nt(n[s], t, typeof e.type != "function" || r && !e.props.__P);
  !r && (n = e.__c) && (n = n.__z) && (o = Ee(n, i = [])) && (n == e.__e && i.some(de), de(o), de(n)), r || de(e.__e), e.__e = e.__c = e.__ = null;
}
function Ra(e, t, r) {
  return this.constructor(e, r);
}
function Ct(e, t) {
  var r, n, o, i;
  P.__ && P.__(e, t), t.nodeType == 9 && (t = t.documentElement), n = (r = e && 32 & e.__u) ? null : t.__k, t.__k = ue(E, { children: [e] }), o = [], i = [], yt(t, t.__k, n || Be, Be, t.namespaceURI, n ? null : t.firstChild ? Ge.call(t.childNodes) : null, o, n ? n.__e : t.firstChild, r, i), Ar(o, t.__k, i), t.__k.props.children = null;
}
function Oa(e, t) {
  e && typeof e == "object" && (e.__u |= 32), Ct(e, t);
}
function qe(e) {
  function t(r) {
    var n, o;
    return this.getChildContext || (n = /* @__PURE__ */ new Set(), (o = {})[t.__c] = this, this.getChildContext = function() {
      return o;
    }, this.shouldComponentUpdate = function(i) {
      this.props.value != i.value && n.forEach(function(s) {
        s.__g |= 4, mt(s);
      });
    }, this.sub = function(i) {
      n.add(i);
      var s = i.componentWillUnmount;
      i.componentWillUnmount = function() {
        n.delete(i), s && s.call(i);
      };
    }), r.children;
  }
  return t.__c = "__cC" + yr++, t.__ = e, t.Provider = (t.Consumer = function(r, n) {
    return r.children(n);
  }).contextType = t, t;
}
function Fa(e) {
  return e.children;
}
function za(e, t) {
  return ue(Fa, { __P: t, children: e });
}
P = { __e: function(e, t, r, n) {
  for (var o, i, s; t = t.__; ) if ((o = t.__c) && !(1 & o.__g)) {
    o.__g |= 4;
    try {
      if ((s = (i = o.constructor) && i.getDerivedStateFromError) && o.setState(i.getDerivedStateFromError(e)), o.componentDidCatch && (o.componentDidCatch(e, n || {}), s = 1), s && 8 & o.__g) return void (o.__g |= 2);
    } catch (l) {
      e = l;
    }
  }
  throw Ie = 0, e;
} }, vr = 0, ee.prototype.setState = function(e, t) {
  var r = this.__s;
  r && r != this.state || (r = this.__s = ie({}, this.state)), typeof e == "function" && (e = e(ie({}, r), this.props)), e && (ie(r, e), this.__v && (t && this.__k.push(t), mt(this)));
}, ee.prototype.forceUpdate = function(e) {
  this.__v && (this.__g |= 4, e && this.__h.push(e), mt(this));
}, ee.prototype.render = E, oe = [], Ie = 0, wr = function(e, t) {
  return e.__v.__b - t.__v.__b;
}, Pe = Symbol(), _r = /(PointerCapture)$|Capture$/i, _t = 0, ht = {}, yr = 0;
var Ia = Symbol.for("pv"), Ba = 0;
function a(e, t, r, n, o, i) {
  t || (t = {});
  var s, l, c = t;
  if ("ref" in c && typeof e != "function") for (l in c = {}, t) l == "ref" ? s = t[l] : c[l] = t[l];
  var d = { type: e, props: c, key: r, ref: s, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: Ia, __v: --Ba, __i: -1, __u: 0 };
  return P.vnode && P.vnode(d), d;
}
var le, j, tt, zt, pt = Object.is, ve = 0, Hr = [], ft = [], B = P, It = B.__b, Bt = B.__r, jt = B.diffed, Ut = B.__c, Wt = B.unmount, Zt = B.__;
function ye(e, t) {
  B.__h && B.__h(j, e, ve || t), ve = 0;
  var r = j.__H || (j.__H = { __: [], __h: [] });
  return e >= r.__.length && r.__.push({}), r.__[e];
}
function C(e) {
  return ve = 1, Lt(Tr, e);
}
function Lt(e, t, r) {
  var n = ye(le++, 2);
  if (n.t = e, !n.__c && (n.__ = [r ? r(t) : Tr(void 0, t), function(i) {
    var s = (n.__N || n.__)[0], l = n.t(s, i);
    pt(s, l) || (n.__N = [l, n.__[1]], n.__c.setState({}));
  }], n.__c = j, !j.__f)) {
    j.__f = !0;
    var o = j.shouldComponentUpdate;
    j.shouldComponentUpdate = function(i, s, l) {
      var c = this.__H;
      if (!c) return !0;
      var d = !1, h = this.props != i;
      if (c.__.some(function(m) {
        m.__N && (d = !0, pt(m.__[0], m.__N[0]) || (h = !0));
      }), o) {
        var f = o.call(this, i, s, l);
        return d ? f || h : f;
      }
      return !d || h;
    };
  }
  return n.__;
}
function G(e, t) {
  var r = ye(le++, 3);
  !B.__s && St(r.__H, t) && (r.__P = !0, r.__ = e, r.u = t, j.__H.__h.push(r));
}
function ke(e, t) {
  var r = ye(le++, 4);
  !B.__s && St(r.__H, t) && (r.__P = !1, r.__ = e, r.u = t, j.__h.push(r));
}
function X(e) {
  return ve = 5, J(function() {
    return { current: e };
  }, []);
}
function Vr(e, t, r) {
  ve = 6, ke(function() {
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
function J(e, t) {
  var r = ye(le++, 7);
  return St(r.__H, t) && (r.__ = e(), r.__H = t), r.__;
}
function K(e, t) {
  return ve = 8, J(function() {
    return e;
  }, t);
}
function ae(e) {
  var t = j.context[e.__c], r = ye(le++, 9);
  return r.c = e, t ? (r.__ == null && (r.__ = !0, t.sub(j)), t.props.value) : e.__;
}
function Mr(e, t) {
  B.useDebugValue && B.useDebugValue(t ? t(e) : e);
}
function $r() {
  var e = ye(le++, 11);
  if (!e.__) {
    for (var t = j.__v; !t.__m && t.__; ) t = t.__;
    var r = t.__m || (t.__m = [0, 0]);
    e.__ = "P" + r[0] + "-" + r[1]++;
  }
  return e.__;
}
function ja() {
  var e;
  do {
    for (; e = ft.shift(); ) try {
      Le(e);
    } catch (r) {
      B.__e(r, { __: (e = e.__P) && e.__v });
    }
    for (; e = Hr.shift(); ) {
      var t = e.__H;
      if (e.__P && t) try {
        t.__h.some(Le), t.__h.some(gt), t.__h = [];
      } catch (r) {
        t.__h = [], B.__e(r, e.__v);
      }
    }
  } while (ft.length);
}
B.__b = function(e) {
  j = null, It && It(e);
}, B.__ = function(e, t) {
  e && t.__k && t.__k.__m && (e.__m = t.__k.__m), Zt && Zt(e, t);
}, B.__r = function(e) {
  Bt && Bt(e), le = 0;
  var t = (j = e.__c).__H;
  t && (tt == j ? j.__h = [] : (t.__h.some(Le), t.__h.some(gt), le = 0), t.__h = [], t.__.some(function(r) {
    r.__N && (r.__ = r.__N), r.u = r.__N = void 0;
  })), tt = j;
}, B.diffed = function(e) {
  jt && jt(e);
  var t = e.__c;
  t && t.__H && (t.__H.__h.length && Kt(Hr.push(t)), t.__H.__.some(function(r) {
    r.u && (r.__H = r.u);
  })), tt = j = null;
}, B.__c = function(e, t) {
  t.some(function(r) {
    try {
      r.__h.some(Le), r.__h = r.__h.filter(function(n) {
        return !n.__ || gt(n);
      });
    } catch (n) {
      r.__h = [function() {
        throw n;
      }];
    }
  }), Ut && Ut(e, t);
}, B.unmount = function(e) {
  Wt && Wt(e);
  var t, r, n = e.__c;
  n && n.__H && (n.__H.__.some(function(o) {
    try {
      if (o.__P && o.__c) {
        if (r === void 0) {
          for (r = e.__; r && (!r.__c || !r.__c.__P); ) r = r.__;
          r = r && r.__c;
        }
        o.__P = r, Kt(ft.push(o));
      } else Le(o);
    } catch (i) {
      t = i;
    }
  }), n.__H = void 0, t && B.__e(t, n.__v));
};
var Yt = typeof requestAnimationFrame == "function";
function Ua(e) {
  var t, r = function() {
    clearTimeout(n), Yt && cancelAnimationFrame(t), setTimeout(e);
  }, n = setTimeout(r, 35);
  Yt && (t = requestAnimationFrame(r));
}
function Kt(e) {
  e != 1 && zt == B.requestAnimationFrame || ((zt = B.requestAnimationFrame) || Ua)(ja);
}
function Le(e) {
  var t = j, r = e.__c;
  typeof r == "function" && (e.__c = void 0, r()), j = t;
}
function gt(e) {
  var t = j;
  e.__c = e.__(), j = t;
}
function St(e, t) {
  return !e || e.length != t.length || t.some(function(r, n) {
    return !pt(r, e[n]);
  });
}
function Tr(e, t) {
  return typeof t == "function" ? t(e) : t;
}
var Gt = function(e, t, r) {
  return e == null ? null : he(he(e).map(t.bind(r)));
}, Wa = { map: Gt, forEach: Gt, count: function(e) {
  return e ? he(e).length : 0;
}, only: function(e) {
  var t = he(e);
  if (t.length != 1) throw "Children.only";
  return t[0];
}, toArray: he }, Ue = Object.assign;
function bt(e, t) {
  for (var r in e) if (r != "__source" && e[r] !== t[r]) return !0;
  for (var n in t) if (n != "__source" && !(n in e)) return !0;
  return !1;
}
var Za = /^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;
function Ya() {
  function e(t, r) {
    this.props = t, this.context = r;
  }
  return (e.prototype = new ee()).isPureReactComponent = !0, e.prototype.shouldComponentUpdate = function(t, r) {
    return bt(this.props, t) || bt(this.state, r);
  }, e;
}
var Ka = /* @__PURE__ */ Ya(), Ga = Symbol.for("react.forward_ref");
function q(e) {
  function t(r) {
    var n = Ue({}, r);
    return delete n.ref, e(n, r.ref || null);
  }
  return t.$$typeof = Ga, t.render = e, t.prototype.isReactComponent = !0, t.displayName = "ForwardRef(" + (e.displayName || e.name) + ")", t;
}
function Dr(e) {
  e();
}
function Pr(e) {
  return e;
}
function Er() {
  return [!1, Dr];
}
var Rr = ke;
function qa(e) {
  var t = X(e);
  return t.current = e, function() {
    return t.current.apply(void 0, arguments);
  };
}
function Xa(e, t) {
  function r(o) {
    var i = this.props.ref;
    return i != o.ref && i && (typeof i == "function" ? i(null) : i.current = null), t ? !t(this.props, o) || i != o.ref : bt(this.props, o);
  }
  function n(o) {
    return this.shouldComponentUpdate = r, xe(e, o);
  }
  return n.displayName = "Memo(" + (e.displayName || e.name) + ")", n.prototype.isReactComponent = !0, n.type = e, n;
}
function Or(e, t) {
  var r = za(e, t);
  return r.containerInfo = t, r;
}
var ge, Re, qt, Fr = Symbol.for("react.element"), Qa = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, Ja = /[A-Z0-9]/g, en = typeof document < "u", zr = /* @__PURE__ */ Br(function(e, t, r) {
  var n = P.__s || Re ? (r || t)() : t(), o = C({ t: { __: n, u: t } }), i = o[0].t, s = o[1];
  return ke(function() {
    i.__ = n, i.u = t, rt(i) && s({ t: i });
  }, [e, n, t]), G(function() {
    return rt(i) && s({ t: i }), e(function() {
      rt(i) && s({ t: i });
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
var tn = function(e) {
  return /fil|che|rad/.test(e);
};
function Ir(e, t, r) {
  return t.__k == null && (t.textContent = ""), Ct(e, t), typeof r == "function" && r(), e ? e.__c : null;
}
function rn(e, t, r) {
  return Oa(e, t), typeof r == "function" && r(), e ? e.__c : null;
}
ee.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
  Object.defineProperty(ee.prototype, e, { configurable: !0, get: function() {
    return this["UNSAFE_" + e];
  }, set: function(t) {
    Object.defineProperty(this, e, { configurable: !0, writable: !0, value: t });
  } });
});
var Xt = P.event;
P.event = function(e) {
  return Xt && (e = Xt(e)), e.persist = function() {
  }, e.isPropagationStopped = function() {
    return this.cancelBubble;
  }, e.isDefaultPrevented = function() {
    return this.defaultPrevented;
  }, e.nativeEvent = e;
};
var an = { configurable: !0, get: function() {
  return this.class;
} }, Qt = P.vnode;
function Br(e) {
  if (!qt) {
    qt = !0;
    var t = P.__r;
    P.__r = function(n) {
      t && t(n), 32 & n.__u && (Re = n), ge = n.__c;
    };
    var r = P.diffed;
    P.diffed = function(n) {
      r && r(n), ge = null, Re == n && (Re = null);
    };
  }
  return e;
}
P.vnode = function(e) {
  if (typeof e.type == "string") (function(n) {
    var o = n.props, i = n.type, s = {}, l = i.indexOf("-") == -1;
    for (var c in o) {
      var d = o[c];
      if (!(c == "value" && "defaultValue" in o && d == null || en && c == "children" && i == "noscript" || c == "class" || c == "className")) {
        if (c == "style" && d && d.constructor == Object) {
          var h = void 0;
          for (var f in d) typeof d[f] != "number" || Za.test(f) || (h || (h = d = Ue({}, d)), d[f] += "px");
        } else if (c == "defaultValue" && "value" in o && o.value == null) c = "value";
        else if (c == "download" && d === !0) d = "";
        else if (c == "translate" && d === "no") d = !1;
        else if (c[0] == "o" && c[1] == "n") {
          var m = c.toLowerCase();
          m == "ondoubleclick" ? c = "ondblclick" : m != "onchange" || i != "input" && i != "textarea" || tn(o.type) ? m == "onfocus" ? c = "onfocusin" : m == "onblur" && (c = "onfocusout") : m = c = "oninput", m == "oninput" && s[c = m] && (c = "oninputCapture");
        } else l && Qa.test(c) ? c = c.replace(Ja, "-$&").toLowerCase() : d === null && (d = void 0);
        s[c] = d;
      }
    }
    if (i == "select") {
      var u = s.defaultValue != null ? s.defaultValue : s.multiple && Array.isArray(s.value) ? s.value : null;
      u != null && (s.value = he(o.children).forEach(function(p) {
        p.props.selected = s.multiple ? u.indexOf(p.props.value) != -1 : u == p.props.value;
      }));
    }
    o.class && !o.className ? (s.class = o.class, Object.defineProperty(s, "className", an)) : o.className && (s.class = s.className = o.className), n.props = s;
  })(e);
  else if (typeof e.type == "function" && ("ref" in e.props && "prototype" in e.type && e.type.prototype.render && (e.ref = e.props.ref, delete e.props.ref), e.type.defaultProps)) {
    var t = Ue({}, e.props);
    for (var r in e.type.defaultProps) t[r] === void 0 && (t[r] = e.type.defaultProps[r]);
    e.props = t;
  }
  e.ref && !("ref" in e.props) && Object.defineProperty(e.props, "ref", { value: e.ref, configurable: !0, writable: !0 }), e.$$typeof = Fr, Qt && Qt(e);
};
var jr = /* @__PURE__ */ Br(function(e) {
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
}), nn = { ReactCurrentDispatcher: { current: { readContext: jr, useCallback: K, useContext: ae, useDebugValue: Mr, useDeferredValue: Pr, useEffect: G, useId: $r, useImperativeHandle: Vr, useInsertionEffect: Rr, useLayoutEffect: ke, useMemo: J, useReducer: Lt, useRef: X, useState: C, useSyncExternalStore: zr, useTransition: Er } } }, on = Symbol.for("pv");
function Ur(e, t, r) {
  if (e) {
    var n = e.__c && e.__c.__H;
    n && (n.__.forEach(function(o) {
      o.__P != null && (typeof o.__c == "function" && o.__c(), o.__c = o.__H = void 0);
    }), n.__h = e.__c.__h = []), typeof e.type == "string" && (e.__u |= 8), (e = Ue({ constructor: on }, e)).__c != null && (e.__c.__P == r && (e.__c.__P = t), e.__c.__g |= 4, e.__c = e.ref = null), e.__k = e.__k && e.__k.map(function(o) {
      return Ur(o, t, r);
    });
  }
  return e;
}
function Wr(e, t, r) {
  return e && r && (e.__v = null, e.__k = e.__k && e.__k.map(function(n) {
    return Wr(n, t, r);
  }), e.__c && e.__c.__P == t && (e.__e && r.appendChild(e.__e), e.__c.__g |= 4, e.__c.__P = r)), e;
}
function sn() {
  function e() {
    this.__u = 0, this.i = null, this.__b = null;
  }
  return (function() {
    var t = P.__e;
    P.__e = function(n, o, i, s) {
      if (n && n.then) {
        for (var l, c = o; c = c.__; ) if ((l = c.__c) && l.__c) return i && !i.__c && (o.__c.__H = void 0), l.__c(n, o);
      }
      t(n, o, i, s);
    };
    var r = P.unmount;
    P.unmount = function(n) {
      var o = n.__c;
      o && o.__R && o.__R(), r && r(n);
    };
  })(), (e.prototype = new ee()).__c = function(t, r) {
    var n = this, o = r.__c;
    this.i == null && (this.i = []), this.i.push(o);
    var i = !1, s = function() {
      !i && n.__P && (i = !0, o.__R = null, c());
    };
    o.__R = s;
    var l = o.__P;
    o.__P = null;
    var c = function() {
      if (!--n.__u) {
        if (n.state.__a) {
          var d = n.state.__a;
          n.__v.__k[0] = Wr(d, d.__c.__P, d.__c.__O);
        }
        var h;
        for (n.setState({ __a: n.__b = null }); h = n.i.pop(); ) h.__P = l, h.forceUpdate();
      }
    };
    this.__u++ || 32 & r.__u || this.setState({ __a: this.__b = this.__v.__k[0] }), t.then(s, s);
  }, e.prototype.componentWillUnmount = function() {
    this.i = [], this.state.__a && (this.__v.__k[0] = this.state.__a);
  }, e.prototype.render = function(t, r) {
    if (this.__b) {
      if (this.__v.__k) {
        var n = document.createElement("div"), o = this.__v.__k[0].__c;
        this.__v.__k[0] = Ur(this.__b, n, o.__O = o.__P);
      }
      this.__b = null;
    }
    return [xe(E, null, r.__a ? null : t.children), r.__a && xe(E, null, t.fallback)];
  }, e;
}
var ln = /* @__PURE__ */ sn();
function cn(e) {
  var t, r, n, o = null;
  function i(s) {
    if (t || (t = e()).then(function(l) {
      l && (o = l.default || l), n = !0;
    }, function(l) {
      r = l, n = !0;
    }), r) throw r;
    if (!n) throw t;
    return o ? xe(o, s) : null;
  }
  return i.displayName = "Lazy", i;
}
function dn(e) {
  return xe.bind(null, e);
}
function We(e) {
  return !!e && e.$$typeof === Fr;
}
function un(e) {
  return We(e) && e.type == E;
}
function hn(e) {
  return !!e && typeof e.displayName == "string" && e.displayName.indexOf("Memo(") == 0;
}
function mn(e) {
  return We(e) ? Va.apply(null, arguments) : e;
}
function Zr(e) {
  return !!e.__k && (Ct(null, e), !0);
}
function pn(e) {
  return e && (e.__v && e.__v.__e || e.nodeType == 1 && e) || null;
}
var fn = function(e, t) {
  var r, n = P.debounceRendering;
  P.debounceRendering = function(i) {
    r = i;
  };
  try {
    var o = e(t);
    return r && r(), o;
  } finally {
    P.debounceRendering = n;
  }
};
function gn(e, t) {
  return e(t);
}
var Oe = { useState: C, useId: $r, useReducer: Lt, useEffect: G, useLayoutEffect: ke, useInsertionEffect: Rr, useTransition: Er, useDeferredValue: Pr, useSyncExternalStore: zr, useEffectEvent: qa, startTransition: Dr, useRef: X, useImperativeHandle: Vr, useMemo: J, useCallback: K, useContext: ae, use: jr, useDebugValue: Mr, version: "19.0.0", Children: Wa, render: Ir, hydrate: rn, unmountComponentAtNode: Zr, createPortal: Or, createElement: xe, createContext: qe, createFactory: dn, cloneElement: mn, createRef: Ma, Fragment: E, isValidElement: We, isElement: We, isFragment: un, isMemo: hn, findDOMNode: pn, Component: ee, PureComponent: Ka, memo: Xa, forwardRef: q, flushSync: fn, unstable_batchedUpdates: gn, StrictMode: E, Suspense: ln, lazy: cn, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: nn };
function bn(e) {
  return {
    // eslint-disable-next-line
    render: function(t) {
      Ir(t, e);
    },
    // eslint-disable-next-line
    unmount: function() {
      Zr(e);
    }
  };
}
const Yr = qe(null);
function xn() {
  return ae(Yr) ?? void 0;
}
const vn = ({ container: e, children: t }) => /* @__PURE__ */ a(Yr.Provider, { value: e, children: t });
class wn extends ee {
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
function _n(e) {
  const t = new CSSStyleSheet();
  try {
    t.replaceSync(e);
  } catch (r) {
    console.warn("[HassBridge] Failed to construct CSSStyleSheet synchronously:", r);
  }
  return t;
}
function yn(e, t, r) {
  if ("adoptedStyleSheets" in e && Array.isArray(e.adoptedStyleSheets))
    e.adoptedStyleSheets = [...e.adoptedStyleSheets, t];
  else {
    const n = document.createElement("style");
    n.textContent = r, e.appendChild(n);
  }
}
function kn(e) {
  const { component: t, styles: r, onHassChange: n, cardSize: o = 4, getStubConfig: i } = e, s = _n(r);
  class l extends HTMLElement {
    constructor() {
      super(), this._shadowRoot = this.attachShadow({ mode: "open" }), yn(this._shadowRoot, s, r), this._appContainer = document.createElement("div"), this._appContainer.className = "ha-react-app-root w-full min-h-full", this._portalContainer = document.createElement("div"), this._portalContainer.className = "ha-react-portal-root", this._shadowRoot.appendChild(this._appContainer), this._shadowRoot.appendChild(this._portalContainer);
    }
    // --- Home Assistant Card Lifecycle ---
    setConfig(d) {
      this._config = d, this._render();
    }
    getCardSize() {
      return typeof o == "function" && this._config ? o(this._config) : typeof o == "number" ? o : 4;
    }
    static getStubConfig(d, h) {
      return i ? i(d, h) : {};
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
      this._root || (this._root = bn(this._appContainer)), this._syncTheme(), this._render();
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
      }, h = t.displayName || t.name || "OpenHVAC";
      this._root.render(
        /* @__PURE__ */ a(wn, { name: h, children: /* @__PURE__ */ a(vn, { container: this._portalContainer, children: /* @__PURE__ */ a(t, { ...d }) }) })
      );
    }
  }
  return l;
}
const Jt = (e) => {
  let t;
  const r = /* @__PURE__ */ new Set(), n = (d, h) => {
    const f = typeof d == "function" ? d(t) : d;
    if (!Object.is(f, t)) {
      const m = t;
      t = h ?? (typeof f != "object" || f === null) ? f : Object.assign({}, t, f), r.forEach((u) => u(t, m));
    }
  }, o = () => t, l = { setState: n, getState: o, getInitialState: () => c, subscribe: (d) => (r.add(d), () => r.delete(d)) }, c = t = e(n, o, l);
  return l;
}, Nn = ((e) => e ? Jt(e) : Jt), Cn = (e) => e;
function Ln(e, t = Cn) {
  const r = Oe.useSyncExternalStore(
    e.subscribe,
    Oe.useCallback(() => t(e.getState()), [e, t]),
    () => t(e.getInitialState())
  );
  return Oe.useDebugValue(r), r;
}
const er = (e) => {
  const t = Nn(e), r = (n) => Ln(t, n);
  return Object.assign(r, t), r;
}, Sn = ((e) => e ? er(e) : er);
function Kr(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown") return null;
  const t = typeof e == "number" ? Math.floor(e) : parseInt(String(e), 10);
  if (isNaN(t) || t < 0) return null;
  const r = Math.floor(t / 86400), n = Math.floor(t % 86400 / 3600), o = Math.floor(t % 3600 / 60), i = t % 60, s = [];
  return r > 0 && s.push(`${r}d`), (n > 0 || r > 0) && s.push(`${n}h`), (o > 0 || n > 0 || r > 0) && s.push(`${o}m`), s.push(`${i}s`), s.join(" ");
}
function Gr(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { bars: 0, label: "", raw: null, color: "text-ha-muted" };
  const t = String(e), r = typeof e == "number" ? e : parseInt(t, 10);
  return isNaN(r) ? { bars: 0, label: "", raw: null, color: "text-ha-muted" } : r >= -60 ? { bars: 4, label: `${r} dBm (Excellent)`, raw: `${r} dBm`, color: "text-ok" } : r >= -70 ? { bars: 3, label: `${r} dBm (Good)`, raw: `${r} dBm`, color: "text-ok" } : r >= -80 ? { bars: 2, label: `${r} dBm (Fair)`, raw: `${r} dBm`, color: "text-warn" } : { bars: 1, label: `${r} dBm (Weak)`, raw: `${r} dBm`, color: "text-fault" };
}
function He(e, t, r = {}) {
  const { withRelative: n = !1, withDatePrefix: o = !1, fallback: i = null } = r;
  if (!e) return i;
  try {
    const s = new Date(e);
    if (isNaN(s.getTime())) return i || e;
    const l = t?.locale, c = l?.time_zone || t?.config?.time_zone || void 0, d = l?.language || void 0, h = l?.time_format, f = {
      timeZone: c,
      hour: h === "12" ? "numeric" : "2-digit",
      minute: "2-digit",
      second: "2-digit"
    };
    h === "12" ? f.hour12 = !0 : h === "24" && (f.hourCycle = "h23");
    const u = new Intl.DateTimeFormat(d, f).format(s), p = Date.now() - s.getTime(), g = Math.max(0, Math.floor(p / 1e3));
    let b = "";
    g < 60 ? b = "just now" : g < 3600 ? b = `${Math.floor(g / 60)}m ago` : g < 86400 ? b = `${Math.floor(g / 3600)}h ago` : b = `${Math.floor(g / 86400)}d ago`;
    let _ = "";
    if (o) {
      const w = new Intl.DateTimeFormat(d, {
        timeZone: c,
        year: "numeric",
        month: "numeric",
        day: "numeric"
      }), S = w.format(s), x = w.format(/* @__PURE__ */ new Date());
      if (S === x)
        _ = "Today at ";
      else {
        const v = new Date(Date.now() - 864e5), M = w.format(v);
        S === M ? _ = "Yesterday at " : _ = `${new Intl.DateTimeFormat(d, {
          timeZone: c,
          month: "short",
          day: "numeric"
        }).format(s)}, `;
      }
    }
    const k = `${_}${u}`;
    return n ? `${k} (${b})` : k;
  } catch {
    return i || e;
  }
}
function tr(e) {
  if (e === 0) return "0 Bytes";
  const t = 1024, r = ["Bytes", "KB", "MB"], n = Math.floor(Math.log(e) / Math.log(t));
  return `${parseFloat((e / Math.pow(t, n)).toFixed(2))} ${r[n]}`;
}
function qr(e) {
  if (e == null) return;
  let t = String(e).trim();
  if (!t || t === "unknown" || t === "None" || t === "—" || t === "null" || t === "undefined")
    return;
  const r = /-dirty$/i.test(t);
  t = t.replace(/-dirty$/i, ""), t.includes("@") && (t = t.split("@").pop() || t);
  const n = t.match(/-g([0-9a-fA-F]{7,40})/);
  if (n) {
    const i = n[1].slice(0, 7).toLowerCase();
    return r ? `${i}-dirty` : i;
  }
  /^g[0-9a-fA-F]{7,}$/i.test(t) && (t = t.slice(1));
  const o = t.match(/^[0-9a-fA-F]{7,}/);
  if (o) {
    const i = o[0].slice(0, 7).toLowerCase();
    return r ? `${i}-dirty` : i;
  }
  if (/^[0-9a-fA-F]{4,7}$/.test(t)) {
    const i = t.toLowerCase();
    return r ? `${i}-dirty` : i;
  }
}
function An(e, t) {
  if (e == null || e === "" || e === "unknown" || e === "—")
    return null;
  let r = null;
  if (typeof e == "number" && e > 0) {
    const o = e < 1e11 ? e * 1e3 : e;
    try {
      r = new Date(o).toISOString();
    } catch {
      return null;
    }
  } else if (typeof e == "string") {
    const o = Number(e);
    if (!isNaN(o) && o > 1e8) {
      const i = o < 1e11 ? o * 1e3 : o;
      try {
        r = new Date(i).toISOString();
      } catch {
        r = e;
      }
    } else
      r = e;
  }
  if (!r) return null;
  const n = He(r, t, {
    withDatePrefix: !0
  });
  if (n && n !== r)
    return n;
  try {
    const o = new Date(r);
    if (!isNaN(o.getTime()))
      return o.toLocaleString(void 0, {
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
function Hn(e) {
  const t = Kr(e);
  if (!t) return null;
  const r = t.split(" ");
  return r.length === 1 ? t : r.filter((n) => !n.endsWith("s")).slice(0, 2).join(" ");
}
function F(e) {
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
function Xr(e) {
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
function Qr(e, t) {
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
function Vn(e) {
  const t = e || {}, r = I(t.board_rev) || I(t.hw_rev), o = I(t.identity_status) === "genuine_calibrated", i = I(t.commit) || I(t.git_commit), s = typeof t.official_build == "boolean" ? t.official_build : void 0, l = s === !1 ? !0 : typeof t.is_community == "boolean" ? t.is_community : typeof t.community == "boolean" ? t.community : void 0, c = I(t.channel) ?? I(t.release_channel), d = {
    identitySource: Xr(t.identity_source),
    hwSku: Qr(t.hw_sku, r),
    mfgBatch: I(t.mfg_batch),
    identityCrc: I(t.identity_crc),
    calVrefMv: F(t.cal_vref) ?? F(t.cal_vref_mv),
    adcDivider: F(t.adc_divider),
    boardRev: r,
    flashSizeMb: F(t.flash_size_mb),
    commitHash: qr(i),
    buildTime: F(t.build_time) ?? F(t.compile_time) ?? F(t.compilation_time),
    isSigned: o,
    officialBuild: s,
    isCommunity: l,
    channel: c
  }, h = {
    runningSlot: I(t.running_slot) || I(t.active_slot) || I(t.slot),
    targetSlot: I(t.target_slot),
    otaState: I(t.ota_state),
    flashStatus: t.flash_status,
    rollbackReason: I(t.reason) || I(t.rollback_reason),
    revertedSlot: I(t.reverted_slot),
    attemptedVersion: I(t.attempted_version),
    officialBuild: s
  }, f = F(t.cold_voltage), m = F(t.v_cold_mv), u = f !== void 0 ? f : m !== void 0 ? m / 1e3 : void 0, p = I(t.hvac_lib_version) || I(t.driver_lib), g = I(t.driver) || I(t.hvac_driver) || I(t.driver_name), b = {
    supplyVoltage: F(t.supply_voltage),
    coldVoltage: u,
    voltageDipMv: F(t.voltage_dip_mv),
    powerFault: typeof t.power_fault == "boolean" ? t.power_fault : void 0,
    brownouts: F(t.brownouts),
    internalTempC: F(t.internal_temp_c),
    freeHeapKb: F(t.free_heap_kb),
    minHeapKb: F(t.min_heap_kb),
    cableDisconnected: typeof t.cable_disconnected == "boolean" ? t.cable_disconnected : void 0,
    polarityReversed: typeof t.polarity_reversed == "boolean" ? t.polarity_reversed : void 0,
    hvacOnline: typeof t.hvac_online == "boolean" ? t.hvac_online : void 0,
    latencyMs: F(t.latency_ms),
    framingErrors: F(t.framing_errors),
    parityErrors: F(t.parity_errors),
    fifoOverflows: F(t.fifo_overflows),
    busStatus: I(t.bus_status),
    baud: F(t.baud),
    profileMismatch: typeof t.profile_mismatch == "boolean" ? t.profile_mismatch : void 0,
    safeRecovery: typeof t.safe_recovery == "boolean" ? t.safe_recovery : void 0,
    unstableBoots: F(t.unstable_boots),
    hvacLibVersion: p,
    hvacDriver: g,
    outdoorTempC: F(t.outdoor_temp_c),
    compressorHz: F(t.compressor_frequency),
    wifiRssi: F(t.wifi_rssi) ?? F(t.initial_rssi),
    uptimeSeconds: F(t.uptime_s),
    officialBuild: s,
    isCommunity: l,
    channel: c
  };
  return {
    static: d,
    ota: h,
    live: b,
    raw: t
  };
}
async function Y(e, t) {
  if (!e?.connection) return null;
  try {
    return await e.connection.sendMessagePromise(t);
  } catch (r) {
    return r?.code === "unknown_command" ? console.debug(`WebSocket RPC endpoint [${t.type}] not registered on backend.`) : console.error(`WebSocket RPC failed [${t.type}]:`, r), null;
  }
}
function Ne(e) {
  return {
    ...e,
    telemetry: Vn(e.advanced_telemetry)
  };
}
const fe = /* @__PURE__ */ new Map(), Mn = (e, t) => ({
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
        (i) => {
          if (!(!i || !i.event))
            switch (i.event) {
              case "snapshot":
              case "fleet_updated": {
                const s = i.data, c = (s?.managed_nodes || i.managed_nodes || []).map(Ne), d = s?.unmanaged_candidates || i.unmanaged_candidates || [], h = s?.summary || null;
                e((f) => ({
                  fleetNodes: c,
                  unmanagedCandidates: d,
                  fleetSummary: h,
                  catalog: s?.catalog ?? f.catalog,
                  isLoading: !1
                }));
                break;
              }
              case "ota_progress": {
                const { node_id: s, entry_id: l, in_progress: c, progress: d, status: h, state: f, flash_status: m, ac_response: u } = i.data, p = c === !1 || f === "completed" || f === "failed";
                e((g) => ({
                  fleetNodes: g.fleetNodes.map((b) => b.node_id === s || l && b.entry_id === l || b.clean_mac && s && s.includes(b.clean_mac) ? {
                    ...b,
                    ota_in_progress: !p && !!c,
                    ota_state: f || b.ota_state,
                    ota_progress: d,
                    status_message: h,
                    // flash_status is STRICTLY event-driven from backend — never inferred on the frontend.
                    // Only update if the backend explicitly sends a value in this ota_progress payload.
                    flash_status: m ?? b.flash_status,
                    ac_response: u !== void 0 ? u : b.ac_response
                  } : b)
                }));
                break;
              }
              case "action_progress": {
                const { node_id: s, entry_id: l, in_progress: c, progress: d, status: h, state: f } = i.data, m = c === !1 || f === "completed" || f === "failed";
                e((u) => ({
                  fleetNodes: u.fleetNodes.map((p) => p.node_id === s || l && p.entry_id === l || p.clean_mac && s && s.includes(p.clean_mac) ? {
                    ...p,
                    action_in_progress: !m && !!c,
                    action_state: f || p.action_state,
                    action_progress: typeof d == "number" ? d : p.action_progress,
                    status_message: h
                  } : p)
                }));
                break;
              }
              case "node_status": {
                const { node_id: s, entry_id: l, is_online: c } = i.data;
                e((d) => ({
                  fleetNodes: d.fleetNodes.map((h) => h.node_id === s || l && h.entry_id === l || h.clean_mac && s && s.includes(h.clean_mac) ? { ...h, is_online: c } : h)
                }));
                break;
              }
              case "node_registered":
              case "node_updated": {
                const s = Ne(i.data.node);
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
                const { node_id: s } = i.data;
                e((l) => ({
                  fleetNodes: l.fleetNodes.filter((c) => c.node_id !== s)
                }));
                break;
              }
              case "candidates_updated": {
                e({ unmanagedCandidates: i.data.candidates || [] });
                break;
              }
              case "telemetry_updated": {
                const { node_id: s, advanced_telemetry: l } = i.data;
                e((c) => ({
                  fleetNodes: c.fleetNodes.map(
                    (d) => d.node_id === s || d.entry_id === s ? Ne({ ...d, advanced_telemetry: l }) : d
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
  fetchFleet: async (r = !1) => {
    const { hass: n } = t();
    if (!n) return;
    r || e({ isLoading: !0 });
    const o = await Y(n, {
      type: "linkerlabs/fleet/get_devices"
    });
    if (o) {
      const s = (o.managed_nodes || []).map(Ne), l = o.unmanaged_candidates || [], c = o.summary || null;
      e((d) => ({
        fleetNodes: s,
        unmanagedCandidates: l,
        fleetSummary: c,
        catalog: o.catalog ?? d.catalog,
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
        await Y(r, { type: "linkerlabs/fleet/refresh" }), await Y(r, { type: "linkerlabs/fleet/probe_node" }), await n(!0);
      } catch (o) {
        console.error("Fleet refresh failed:", o);
      } finally {
        e({ isRefreshing: !1 });
      }
    }
  },
  probeNode: async (r) => {
    const { hass: n, fetchFleet: o } = t();
    if (!n) return;
    const i = {
      type: "linkerlabs/fleet/probe_node"
    };
    r && (i.entry_id = r), await Y(n, i), await o(!0);
  },
  restartNode: async (r) => {
    const { hass: n } = t();
    return n ? (await Y(n, {
      type: "linkerlabs/fleet/restart_node",
      entry_id: r
    }))?.success ?? !1 : !1;
  },
  adoptCandidate: async (r) => {
    const { hass: n, unmanagedCandidates: o, fetchFleet: i } = t(), s = o.find(
      (c) => c.entry_id === r || c.mac === r
    );
    if (!s || !n) return !1;
    const l = await Y(n, {
      type: "linkerlabs/fleet/adopt_node",
      candidate_id: s.entry_id,
      entry_id: s.entry_id,
      mac: s.mac,
      host: s.host
    });
    return l && l.success !== !1 ? (await i(!0), !0) : !1;
  },
  requestDiagnostics: async (r, n) => {
    const { minIntervalMs: o = 0, timeout: i = 4, subpath: s = "live" } = n || {}, l = t(), c = l.fleetNodes.find(
      (p) => p.entry_id === r || p.node_id === r
    ), d = c?.node_id || r, h = c?.entry_id || r, f = l.telemetryTimestamps[h] || l.telemetryTimestamps[d] || 0;
    if (o > 0 && Date.now() - f < o && c?.advanced_telemetry && Object.keys(c.advanced_telemetry).length > 0)
      return c.advanced_telemetry;
    const m = fe.get(h) || fe.get(d);
    if (m)
      return m;
    e((p) => ({
      isFetchingTelemetry: {
        ...p.isFetchingTelemetry,
        [h]: !0,
        [d]: !0
      }
    }));
    const u = (async () => {
      try {
        const { hass: p } = t(), g = new Promise((k, w) => {
          setTimeout(() => w(new Error("Telemetry request timeout")), (i + 2) * 1e3);
        }), b = Y(p, {
          type: "linkerlabs/node/request_diagnostics",
          entry_id: h,
          timeout: i,
          subpath: s
        }), _ = await Promise.race([b, g]);
        if (_?.diagnostics) {
          const k = Date.now();
          return e((w) => ({
            telemetryTimestamps: {
              ...w.telemetryTimestamps,
              [h]: k,
              [d]: k
            },
            fleetNodes: w.fleetNodes.map(
              (S) => S.entry_id === h || S.node_id === d ? Ne({ ...S, advanced_telemetry: { ...S.advanced_telemetry || {}, ..._.diagnostics } }) : S
            )
          })), _.diagnostics;
        }
        return null;
      } catch {
        return null;
      } finally {
        fe.delete(h), fe.delete(d), e((p) => ({
          isFetchingTelemetry: {
            ...p.isFetchingTelemetry,
            [h]: !1,
            [d]: !1
          }
        }));
      }
    })();
    return fe.set(h, u), fe.set(d, u), u;
  },
  setVerboseDebug: async (r, n) => {
    const { hass: o, fleetNodes: i } = t(), s = i.find(
      (d) => d.entry_id === r || d.node_id === r
    ), l = s?.node_id || r, c = s?.entry_id || r;
    e((d) => ({
      isTogglingVerboseDebug: {
        ...d.isTogglingVerboseDebug,
        [c]: !0,
        [l]: !0
      },
      fleetNodes: d.fleetNodes.map(
        (h) => h.entry_id === c || h.node_id === l ? { ...h, is_verbose_debug: n } : h
      )
    }));
    try {
      const d = await Y(o, {
        type: "linkerlabs/node/set_verbose_debug",
        entry_id: c,
        enabled: n
      });
      return d && d.success !== void 0 ? (e((h) => ({
        fleetNodes: h.fleetNodes.map(
          (f) => f.entry_id === c || f.node_id === l ? { ...f, is_verbose_debug: d.is_verbose_debug } : f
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
        await Y(n, {
          type: "linkerlabs/fleet/focus_node",
          node_id: r
        });
      } catch {
      }
  },
  saveNodeMetadata: async (r, n) => {
    const { hass: o } = t();
    return (await Y(o, {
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
function Ve(e) {
  return N((t) => t.fleetNodes.find((r) => r.node_id === e));
}
const $n = (e, t) => ({
  submitting: {},
  errors: {},
  changelogCache: {},
  flashNode: async (r, n, o) => {
    const { hass: i, fetchFleet: s } = t();
    if (!i?.connection) return !1;
    e((l) => ({
      submitting: { ...l.submitting, [r.node_id]: !0 },
      errors: { ...l.errors, [r.node_id]: "" }
    }));
    try {
      return await i.connection.sendMessagePromise({
        type: "linkerlabs/fleet/flash_node",
        entry_id: r.entry_id,
        target_brand: n,
        target_version: o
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
    const { hass: o, fetchFleet: i } = t(), s = await Y(o, {
      type: "linkerlabs/fleet/set_node_channel",
      entry_id: r.entry_id,
      channel: n
    });
    return await i(!0), !!s?.success;
  },
  rollbackNode: async (r) => {
    const { hass: n, fleetNodes: o, fetchFleet: i } = t(), s = o.find(
      (c) => c.node_id === r || c.entry_id === r
    );
    if (!s || !n) return !1;
    const l = await Y(n, {
      type: "linkerlabs/fleet/rollback_node",
      entry_id: s.entry_id,
      node_id: s.node_id
    });
    return l && l.success !== !1 ? (await i(!0), !0) : !1;
  },
  dismissRollbackAlert: async (r) => {
    const { hass: n, fleetNodes: o, fetchFleet: i } = t(), s = o.find(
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
    const l = await Y(n, {
      type: "linkerlabs/fleet/dismiss_rollback_alert",
      entry_id: s.entry_id,
      node_id: s.node_id
    });
    return l && l.success !== !1 ? (await i(!0), !0) : !1;
  },
  cancelFlash: async (r) => {
    const { hass: n, fleetNodes: o, fetchFleet: i } = t(), s = o.find(
      (c) => c.node_id === r || c.entry_id === r
    );
    if (!s || !n) return !1;
    const l = await Y(n, {
      type: "linkerlabs/fleet/cancel_flash",
      entry_id: s.entry_id,
      node_id: s.node_id
    });
    return l && l.success !== !1 ? (await i(!0), !0) : !1;
  },
  updateAll: async () => {
    const { hass: r, fleetNodes: n, fetchFleet: o } = t(), i = At(n), s = i.map((l) => l.node_id);
    if (!(!r || s.length === 0)) {
      e((l) => {
        const c = { ...l.submitting };
        for (const d of i) c[d.node_id] = !0;
        return { submitting: c };
      });
      try {
        await Y(r, { type: "linkerlabs/fleet/batch_flash", node_ids: s });
      } finally {
        e((l) => {
          const c = { ...l.submitting };
          for (const d of i) c[d.node_id] = !1;
          return { submitting: c };
        }), await o(!0);
      }
    }
  },
  getReleaseNotes: async (r, n) => {
    const { hass: o, changelogCache: i } = t(), s = r || "latest", l = n ? `${n}/${s}` : s;
    if (i[l])
      return i[l];
    const c = await Y(o, {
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
  applyRecipe: async (r, n) => {
    const o = { type: "linkerlabs/node/apply_recipe", entry_id: r.entry_id };
    return "recipeId" in n ? o.recipe_id = n.recipeId : o.custom = n.custom, at(t, o);
  },
  revertRecipe: async (r) => at(t, { type: "linkerlabs/node/revert_recipe", entry_id: r.entry_id }),
  useDefaultRecipe: async (r) => at(t, { type: "linkerlabs/node/use_default_recipe", entry_id: r.entry_id })
});
async function at(e, t) {
  const { hass: r, fetchFleet: n } = e();
  if (!r?.connection) return "Not connected to Home Assistant";
  try {
    return await r.connection.sendMessagePromise(t), await n(!0), null;
  } catch (o) {
    return o?.message || String(o);
  }
}
const Tn = (e, t) => ({
  subscribeTerminal: async (r, n, o, i) => {
    const { hass: s } = t();
    if (!s?.connection) return () => {
    };
    try {
      return await s.connection.subscribeMessage(
        (c) => {
          c?.type === "line" && c.line ? n(c.line) : c?.type === "history" && Array.isArray(c.history) ? o?.(c.history) : c?.type === "state" && c.state && i?.(c.state, c.detail);
        },
        {
          type: "linkerlabs/terminal/subscribe",
          entry_id: r
        }
      );
    } catch (l) {
      const c = l instanceof Error ? l.message : String(l);
      return i?.("error", c), () => {
      };
    }
  },
  sendTerminalData: async (r, n) => (await Y(t().hass, {
    type: "linkerlabs/terminal/send",
    entry_id: r,
    data: n
  }))?.success ?? !1
}), Dn = (e, t) => ({
  expandedNodes: /* @__PURE__ */ new Set(),
  detailNodeId: null,
  searchQuery: "",
  activeModal: { type: null, node: null },
  setSearchQuery: (r) => e({ searchQuery: r }),
  toggleExpanded: (r) => {
    const { expandedNodes: n, fleetNodes: o, probeNode: i } = t(), s = new Set(n);
    if (s.has(r))
      s.delete(r);
    else {
      s.add(r);
      const l = o.find((c) => c.node_id === r);
      l?.is_online && i(l.entry_id);
    }
    e({ expandedNodes: s });
  },
  openDetail: (r) => {
    const { fleetNodes: n, probeNode: o } = t();
    if (r) {
      const i = n.find((s) => s.node_id === r);
      i?.is_online && o(i.entry_id);
    }
    e({ detailNodeId: r });
  },
  setActiveModal: (r, n = null, o) => {
    e({ activeModal: { type: r, node: n ?? null, targetVersion: o } });
  }
}), N = Sn((e, t, r) => ({
  hass: null,
  setHass: (n) => {
    e({ hass: n });
  },
  ...Mn(e, t),
  ...$n(e, t),
  ...Tn(e, t),
  ...Dn(e, t)
}));
function Jr(e) {
  var t, r, n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var o = e.length;
    for (t = 0; t < o; t++) e[t] && (r = Jr(e[t])) && (n && (n += " "), n += r);
  } else for (r in e) e[r] && (n && (n += " "), n += r);
  return n;
}
function ea() {
  for (var e, t, r = 0, n = "", o = arguments.length; r < o; r++) (e = arguments[r]) && (t = Jr(e)) && (n && (n += " "), n += t);
  return n;
}
function y(...e) {
  return ea(e);
}
const Pn = q(
  ({ className: e, variant: t = "default", padding: r = "default", ...n }, o) => {
    const i = {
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
    return /* @__PURE__ */ a(
      "div",
      {
        ref: o,
        className: y(
          "rounded-xl border transition-all font-sans",
          i[t],
          s[r],
          e
        ),
        ...n
      }
    );
  }
);
Pn.displayName = "OpenCard";
var En = "M6.59,0.66C8.93,-1.15 11.47,1.06 12.04,4.5C12.47,4.5 12.89,4.62 13.27,4.84C13.79,4.24 14.25,3.42 14.07,2.5C13.65,0.35 16.06,-1.39 18.35,1.58C20.16,3.92 17.95,6.46 14.5,7.03C14.5,7.46 14.39,7.89 14.16,8.27C14.76,8.78 15.58,9.24 16.5,9.06C18.63,8.64 20.38,11.04 17.41,13.34C15.07,15.15 12.53,12.94 11.96,9.5C11.53,9.5 11.11,9.37 10.74,9.15C10.22,9.75 9.75,10.58 9.93,11.5C10.35,13.64 7.94,15.39 5.65,12.42C3.83,10.07 6.05,7.53 9.5,6.97C9.5,6.54 9.63,6.12 9.85,5.74C9.25,5.23 8.43,4.76 7.5,4.94C5.37,5.36 3.62,2.96 6.59,0.66M5,16H7A2,2 0 0,1 9,18V24H7V22H5V24H3V18A2,2 0 0,1 5,16M5,18V20H7V18H5M12.93,16H15L12.07,24H10L12.93,16M18,16H21V18H18V22H21V24H18A2,2 0 0,1 16,22V18A2,2 0 0,1 18,16Z", Rn = "M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z", On = "M8.27,3L3,8.27V15.73L8.27,21H15.73C17.5,19.24 21,15.73 21,15.73V8.27L15.73,3M9.1,5H14.9L19,9.1V14.9L14.9,19H9.1L5,14.9V9.1M11,15H13V17H11V15M11,7H13V13H11V7", Fn = "M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16", zn = "M19.5,3.09L15,7.59V4H13V11H20V9H16.41L20.91,4.5L19.5,3.09M4,13V15H7.59L3.09,19.5L4.5,20.91L9,16.41V20H11V13H4Z", In = "M11,4H13V16L18.5,10.5L19.92,11.92L12,19.84L4.08,11.92L5.5,10.5L11,16V4Z", Bn = "M10,21V19H6.41L10.91,14.5L9.5,13.09L5,17.59V14H3V21H10M14.5,10.91L19,6.41V10H21V3H14V5H17.59L13.09,9.5L14.5,10.91Z", jn = "M12,7L17,12H14V16H10V12H7L12,7M12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20Z", Un = "M20,8H17.19C16.74,7.2 16.12,6.5 15.37,6L17,4.41L15.59,3L13.42,5.17C12.96,5.06 12.5,5 12,5C11.5,5 11.05,5.06 10.59,5.17L8.41,3L7,4.41L8.62,6C7.87,6.5 7.26,7.21 6.81,8H4V10H6.09C6.03,10.33 6,10.66 6,11V12H4V14H6V15C6,15.34 6.03,15.67 6.09,16H4V18H6.81C8.47,20.87 12.14,21.84 15,20.18C15.91,19.66 16.67,18.9 17.19,18H20V16H17.91C17.97,15.67 18,15.34 18,15V14H20V12H18V11C18,10.66 17.97,10.33 17.91,10H20V8M16,15A4,4 0 0,1 12,19A4,4 0 0,1 8,15V11A4,4 0 0,1 12,7A4,4 0 0,1 16,11V15M14,10V12H10V10H14M10,14H14V16H10V14Z", Wn = "M7.05 3.5C5.68 4.88 5.68 7.1 7.05 8.47L15.54 16.95C16.12 17.54 16.12 18.5 15.54 19.07C14.95 19.66 14 19.66 13.41 19.07L9.17 14.83L10.23 13.77L6.7 10.23L6.34 10.59L4.93 9.17C4.54 8.78 3.91 8.78 3.5 9.17L2.1 10.59C1.71 11 1.71 11.61 2.1 12L3.5 13.41L3.16 13.77L6.7 17.3L7.76 16.24L12 20.5C13.37 21.85 15.58 21.85 16.95 20.5C18.32 19.12 18.32 16.9 16.95 15.54L8.46 7.05C7.88 6.46 7.88 5.5 8.46 4.93C9.05 4.34 10 4.34 10.59 4.93L14.83 9.17L13.77 10.23L17.3 13.77L17.66 13.41L19.07 14.83C19.46 15.22 20.1 15.22 20.5 14.83L21.9 13.41C22.29 13 22.29 12.39 21.9 12L20.5 10.59L20.84 10.23L17.3 6.7L16.24 7.76L12 3.5C10.63 2.15 8.42 2.15 7.05 3.5M2.81 11.29L4.22 9.88L5.64 11.29L4.22 12.71M18.36 12.71L19.78 11.29L21.19 12.71L19.78 14.12Z", Zn = "M12 12H17V17H12V12M19 3H18V1H16V3H8V1H6V3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M19 5V7H5V5H19M5 19V9H19V19H5Z", Yn = "M12 2C17.5 2 22 6.5 22 12S17.5 22 12 22 2 17.5 2 12 6.5 2 12 2M12 4C10.1 4 8.4 4.6 7.1 5.7L18.3 16.9C19.3 15.5 20 13.8 20 12C20 7.6 16.4 4 12 4M16.9 18.3L5.7 7.1C4.6 8.4 4 10.1 4 12C4 16.4 7.6 20 12 20C13.9 20 15.6 19.4 16.9 18.3Z", Kn = "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z", Gn = "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z", qn = "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z", Xn = "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z", Qn = "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z", Jn = "M6,4H18V5H21V7H18V9H21V11H18V13H21V15H18V17H21V19H18V20H6V19H3V17H6V15H3V13H6V11H3V9H6V7H3V5H6V4M11,15V18H12V15H11M13,15V18H14V15H13M15,15V18H16V15H15Z", eo = "M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z", to = "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z", ro = "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z", ao = "M6.5 20Q4.22 20 2.61 18.43 1 16.85 1 14.58 1 12.63 2.17 11.1 3.35 9.57 5.25 9.15 5.88 6.85 7.75 5.43 9.63 4 12 4 14.93 4 16.96 6.04 19 8.07 19 11 20.73 11.2 21.86 12.5 23 13.78 23 15.5 23 17.38 21.69 18.69 20.38 20 18.5 20H13Q12.18 20 11.59 19.41 11 18.83 11 18V12.85L9.4 14.4L8 13L12 9L16 13L14.6 14.4L13 12.85V18H18.5Q19.55 18 20.27 17.27 21 16.55 21 15.5 21 14.45 20.27 13.73 19.55 13 18.5 13H17V11Q17 8.93 15.54 7.46 14.08 6 12 6 9.93 6 8.46 7.46 7 8.93 7 11H6.5Q5.05 11 4.03 12.03 3 13.05 3 14.5 3 15.95 4.03 17 5.05 18 6.5 18H9V20M12 13Z", no = "M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z", oo = "M20,19V7H4V19H20M20,3A2,2 0 0,1 22,5V19A2,2 0 0,1 20,21H4A2,2 0 0,1 2,19V5C2,3.89 2.9,3 4,3H20M13,17V15H18V17H13M9.58,13L5.57,9H8.4L11.7,12.3C12.09,12.69 12.09,13.33 11.7,13.72L8.42,17H5.59L9.58,13Z", io = "M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z", so = "M17 3H5C3.89 3 3 3.9 3 5V19C3 20.1 3.89 21 5 21H19C20.1 21 21 20.1 21 19V7L17 3M19 19H5V5H16.17L19 7.83V19M12 12C10.34 12 9 13.34 9 15S10.34 18 12 18 15 16.66 15 15 13.66 12 12 12M6 6H15V10H6V6Z", lo = "M19,1L17.74,3.75L15,5L17.74,6.26L19,9L20.25,6.26L23,5L20.25,3.75M9,4L6.5,9.5L1,12L6.5,14.5L9,20L11.5,14.5L17,12L11.5,9.5M19,15L17.74,17.74L15,19L17.74,20.25L19,23L20.25,20.25L23,19L20.25,17.74", co = "M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z", uo = "M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z", ho = "M14,2L20,8V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2H14M18,20V9H13V4H6V20H18M12,12L16,16H13.5V19H10.5V16H8L12,12Z", mo = "M7,2H17L13.5,9H17L10,22V14H7V2M9,4V12H12V14.66L14,11H10.24L13.76,4H9Z", po = "M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M12,4A6,6 0 0,0 6,10C6,13.31 8.69,16 12.1,16L11.22,13.77C10.95,13.29 11.11,12.68 11.59,12.4L12.45,11.9C12.93,11.63 13.54,11.79 13.82,12.27L15.74,14.69C17.12,13.59 18,11.9 18,10A6,6 0 0,0 12,4M12,9A1,1 0 0,1 13,10A1,1 0 0,1 12,11A1,1 0 0,1 11,10A1,1 0 0,1 12,9M7,18A1,1 0 0,0 6,19A1,1 0 0,0 7,20A1,1 0 0,0 8,19A1,1 0 0,0 7,18M12.09,13.27L14.58,19.58L17.17,18.08L12.95,12.77L12.09,13.27Z", fo = "M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3", go = "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z", bo = "M12,18.54L19.37,12.8L21,14.07L12,21.07L3,14.07L4.62,12.81L12,18.54M12,16L3,9L12,2L21,9L12,16M12,4.53L6.26,9L12,13.47L17.74,9L12,4.53Z", xo = "M12,4V2A10,10 0 0,0 2,12H4A8,8 0 0,1 12,4Z", vo = "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z", wo = "M14,19H18V5H14M6,19H10V5H6V19Z", _o = "M8,5.14V19.14L19,12.14L8,5.14Z", yo = "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z", ko = "M3,13H5.79L10.1,4.79L11.28,13.75L14.5,9.66L17.83,13H21V15H17L14.67,12.67L9.92,18.73L8.94,11.31L7,15H3V13Z", No = "M12,10A2,2 0 0,1 14,12C14,12.5 13.82,12.94 13.53,13.29L16.7,22H14.57L12,14.93L9.43,22H7.3L10.47,13.29C10.18,12.94 10,12.5 10,12A2,2 0 0,1 12,10M12,8A4,4 0 0,0 8,12C8,12.5 8.1,13 8.28,13.46L7.4,15.86C6.53,14.81 6,13.47 6,12A6,6 0 0,1 12,6A6,6 0 0,1 18,12C18,13.47 17.47,14.81 16.6,15.86L15.72,13.46C15.9,13 16,12.5 16,12A4,4 0 0,0 12,8M12,4A8,8 0 0,0 4,12C4,14.36 5,16.5 6.64,17.94L5.92,19.94C3.54,18.11 2,15.23 2,12A10,10 0 0,1 12,2A10,10 0 0,1 22,12C22,15.23 20.46,18.11 18.08,19.94L17.36,17.94C19,16.5 20,14.36 20,12A8,8 0 0,0 12,4Z", Co = "M17.65,6.35C16.2,4.9 14.21,4 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z", Lo = "M12,4C14.1,4 16.1,4.8 17.6,6.3C20.7,9.4 20.7,14.5 17.6,17.6C15.8,19.5 13.3,20.2 10.9,19.9L11.4,17.9C13.1,18.1 14.9,17.5 16.2,16.2C18.5,13.9 18.5,10.1 16.2,7.7C15.1,6.6 13.5,6 12,6V10.6L7,5.6L12,0.6V4M6.3,17.6C3.7,15 3.3,11 5.1,7.9L6.6,9.4C5.5,11.6 5.9,14.4 7.8,16.2C8.3,16.7 8.9,17.1 9.6,17.4L9,19.4C8,19 7.1,18.4 6.3,17.6Z", So = "M16.89,15.5L18.31,16.89C19.21,15.73 19.76,14.39 19.93,13H17.91C17.77,13.87 17.43,14.72 16.89,15.5M13,17.9V19.92C14.39,19.75 15.74,19.21 16.9,18.31L15.46,16.87C14.71,17.41 13.87,17.76 13,17.9M19.93,11C19.76,9.61 19.21,8.27 18.31,7.11L16.89,8.53C17.43,9.28 17.77,10.13 17.91,11M15.55,5.55L11,1V4.07C7.06,4.56 4,7.92 4,12C4,16.08 7.05,19.44 11,19.93V17.91C8.16,17.43 6,14.97 6,12C6,9.03 8.16,6.57 11,6.09V10L15.55,5.55Z", Ao = "M2,21L23,12L2,3V10L17,12L2,14V21Z", Ho = "M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M11,7H13V13H11V7M11,15H13V17H11V15Z", Vo = "M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M10,17L6,13L7.41,11.59L10,14.17L16.59,7.58L18,9", Mo = "M13,14C9.64,14 8.54,15.35 8.18,16.24C9.25,16.7 10,17.76 10,19A3,3 0 0,1 7,22A3,3 0 0,1 4,19C4,17.69 4.83,16.58 6,16.17V7.83C4.83,7.42 4,6.31 4,5A3,3 0 0,1 7,2A3,3 0 0,1 10,5C10,6.31 9.17,7.42 8,7.83V13.12C8.88,12.47 10.16,12 12,12C14.67,12 15.56,10.66 15.85,9.77C14.77,9.32 14,8.25 14,7A3,3 0 0,1 17,4A3,3 0 0,1 20,7C20,8.34 19.12,9.5 17.91,9.86C17.65,11.29 16.68,14 13,14M7,18A1,1 0 0,0 6,19A1,1 0 0,0 7,20A1,1 0 0,0 8,19A1,1 0 0,0 7,18M7,4A1,1 0 0,0 6,5A1,1 0 0,0 7,6A1,1 0 0,0 8,5A1,1 0 0,0 7,4M17,6A1,1 0 0,0 16,7A1,1 0 0,0 17,8A1,1 0 0,0 18,7A1,1 0 0,0 17,6Z", $o = "M21,9L17,5V8H10V10H17V13M7,11L3,15L7,19V16H14V14H7V11Z", To = "M5,3C3.89,3 3,3.89 3,5V19C3,20.11 3.89,21 5,21H19C20.11,21 21,20.11 21,19V5C21,3.89 20.11,3 19,3H5M5,5H19V19H5V5M7,7V9H17V7H7M7,11V13H17V11H7M7,15V17H14V15H7Z", Do = "M9,3V4H4V6H5V19A2,2 0 0,0 7,21H17A2,2 0 0,0 19,19V6H20V4H15V3H9M7,6H17V19H7V6M9,8V17H11V8H9M13,8V17H15V8H13Z", Po = "M3,17V19H9V17H3M3,5V7H13V5H3M13,21V19H21V17H13V15H11V21H13M7,9V11H3V13H7V15H9V9H7M21,13V11H11V13H21M15,9H17V7H21V5H17V3H15V9Z", Eo = "M13.5,7A6.5,6.5 0 0,1 20,13.5A6.5,6.5 0 0,1 13.5,20H10V18H13.5C16,18 18,16 18,13.5C18,11 16,9 13.5,9H7.83L10.91,12.09L9.5,13.5L4,8L9.5,2.5L10.92,3.91L7.83,7H13.5M6,18H8V20H6V18Z", Ro = "M12,21L15.6,16.2C14.6,15.45 13.35,15 12,15C10.65,15 9.4,15.45 8.4,16.2L12,21M12,3C7.95,3 4.21,4.34 1.2,6.6L3,9C5.5,7.12 8.62,6 12,6C15.38,6 18.5,7.12 21,9L22.8,6.6C19.79,4.34 16.05,3 12,3M12,9C9.3,9 6.81,9.89 4.8,11.4L6.6,13.8C8.1,12.67 9.97,12 12,12C14.03,12 15.9,12.67 17.4,13.8L19.2,11.4C17.19,9.89 14.7,9 12,9Z", Oo = "M2.28,3L1,4.27L2.47,5.74C2.04,6 1.61,6.29 1.2,6.6L3,9C3.53,8.6 4.08,8.25 4.66,7.93L6.89,10.16C6.15,10.5 5.44,10.91 4.8,11.4L6.6,13.8C7.38,13.22 8.26,12.77 9.2,12.47L11.75,15C10.5,15.07 9.34,15.5 8.4,16.2L12,21L14.46,17.73L17.74,21L19,19.72M12,3C9.85,3 7.8,3.38 5.9,4.07L8.29,6.47C9.5,6.16 10.72,6 12,6C15.38,6 18.5,7.11 21,9L22.8,6.6C19.79,4.34 16.06,3 12,3M12,9C11.62,9 11.25,9 10.88,9.05L14.07,12.25C15.29,12.53 16.43,13.07 17.4,13.8L19.2,11.4C17.2,9.89 14.7,9 12,9Z", Fo = "M21,5H3V7H21V5M3,19H10V17H3V19M3,13H18C19,13 20,13.43 20,15C20,16.57 19,17 18,17H16V15L12,18L16,21V19H18C20.95,19 22,17.73 22,15C22,12.28 21,11 18,11H3V13Z";
function H(e, t) {
  const r = ({ className: n, title: o, ...i }) => /* @__PURE__ */ a(
    "svg",
    {
      viewBox: "0 0 24 24",
      width: "24",
      height: "24",
      fill: "currentColor",
      "aria-hidden": o ? void 0 : !0,
      role: o ? "img" : void 0,
      className: n,
      ...i,
      children: [
        o && /* @__PURE__ */ a("title", { children: o }),
        /* @__PURE__ */ a("path", { d: e })
      ]
    }
  );
  return r.displayName = t, r;
}
const zo = H(ko, "Activity"), xt = H(En, "AirConditioner"), Ht = H(Rn, "AlertCircle"), nt = H(On, "AlertOctagon"), Me = H(Fn, "AlertTriangle"), ta = H(In, "ArrowDown"), Io = H(jn, "ArrowUpCircle");
H(Yn, "Ban");
H(Un, "Bug");
const Bo = H(Wn, "Cable");
H(Zn, "Calendar");
const ne = H(Kn, "Check"), Ae = H(Gn, "CheckCircle2"), Xe = H(qn, "ChevronDown"), jo = H(Xn, "ChevronRight");
H(Qn, "ChevronUp");
const rr = H(eo, "Circle"), ra = H(to, "Clock"), Vt = H(io, "Copy"), aa = H(Jn, "Cpu"), Uo = H(uo, "Download"), Mt = H(To, "FileText"), vt = H(ho, "FileUp");
H(Mo, "GitBranch");
const Wo = H(po, "HardDrive"), na = H(fo, "History"), we = H(go, "Info"), Zo = H(bo, "Layers"), Q = H(xo, "Loader2"), Yo = H(Bn, "Maximize2"), Ko = H(zn, "Minimize2"), Go = H(co, "MoreVertical"), qo = H(wo, "Pause"), Xo = H(_o, "Play"), Qo = H(yo, "Plus");
H(No, "Radio");
const Jo = H(Co, "RefreshCw"), $t = H(Lo, "RotateCcw"), ei = H(So, "RotateCw"), ti = H(so, "Save"), Tt = H(vo, "Search"), ri = H(Ao, "Send"), oa = H(no, "Settings");
H(Ho, "ShieldAlert");
const ar = H(Vo, "ShieldCheck"), ai = H(Po, "Sliders");
H(lo, "Sparkles");
const ni = H($o, "SwapHorizontal"), Qe = H(oo, "Terminal"), oi = H(Do, "Trash2"), ii = H(Eo, "Undo"), si = H(ao, "UploadCloud");
H(Ro, "Wifi");
const ia = H(Oo, "WifiOff"), li = H(Fo, "WrapText"), Dt = H(ro, "X");
H(mo, "Zap");
const Pt = qe({}), ci = ({ open: e, onOpenChange: t, children: r }) => /* @__PURE__ */ a(Pt.Provider, { value: { open: e, onOpenChange: t }, children: r }), sa = q(({ className: e, ...t }, r) => {
  const { onOpenChange: n } = ae(Pt);
  return /* @__PURE__ */ a(
    "div",
    {
      ref: r,
      onClick: () => n?.(!1),
      className: y(
        "fixed inset-0 z-50 bg-black/80 backdrop-blur-xs transition-opacity animate-in fade-in duration-150",
        e
      ),
      ...t
    }
  );
});
sa.displayName = "DialogOverlay";
const di = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
  full: "max-w-6xl"
}, la = q(({ className: e, children: t, size: r = "md", overlayClassName: n, ...o }, i) => {
  const { open: s, onOpenChange: l } = ae(Pt), c = xn();
  if (G(() => {
    if (!s) return;
    const h = (f) => {
      f.key === "Escape" && l?.(!1);
    };
    return window.addEventListener("keydown", h), () => window.removeEventListener("keydown", h);
  }, [s, l]), !s) return null;
  const d = /* @__PURE__ */ a(
    "div",
    {
      className: y(
        "fixed inset-0 z-50 overflow-y-auto overscroll-contain p-2 sm:p-4 md:p-6 flex min-h-full items-center justify-center",
        n
      ),
      children: [
        /* @__PURE__ */ a(sa, {}),
        /* @__PURE__ */ a(
          "div",
          {
            ref: i,
            role: "dialog",
            "aria-modal": "true",
            className: y(
              "relative z-50 flex flex-col w-full my-auto min-h-0",
              // Responsive max height preventing off-screen overflow on mobile
              "max-h-[calc(100vh-1.5rem)] max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100vh-3rem)] sm:max-h-[calc(100dvh-3rem)]",
              // Size tiers
              di[r],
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
              /* @__PURE__ */ a(
                "button",
                {
                  type: "button",
                  onClick: () => l?.(!1),
                  "aria-label": "Close dialog",
                  className: "absolute right-3 top-3 sm:right-4 sm:top-4 z-10 rounded-lg p-1.5 text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle transition-colors focus:outline-none focus:ring-1 focus:ring-ha-primary",
                  children: [
                    /* @__PURE__ */ a(Dt, { className: "h-4 w-4" }),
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
  return c ? Or(d, c) : d;
});
la.displayName = "DialogContent";
const ca = ({
  className: e,
  ...t
}) => /* @__PURE__ */ a(
  "div",
  {
    className: y(
      "flex-1 min-h-0 overflow-y-auto overscroll-contain pr-1 -mr-1",
      e
    ),
    ...t
  }
);
ca.displayName = "DialogBody";
const da = ({
  className: e,
  ...t
}) => /* @__PURE__ */ a(
  "div",
  {
    className: y(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      e
    ),
    ...t
  }
);
da.displayName = "DialogHeader";
const ua = ({
  className: e,
  ...t
}) => /* @__PURE__ */ a(
  "div",
  {
    className: y(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      e
    ),
    ...t
  }
);
ua.displayName = "DialogFooter";
const ha = q(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "h2",
  {
    ref: r,
    className: y(
      "text-lg font-semibold leading-none tracking-tight text-foreground",
      e
    ),
    ...t
  }
));
ha.displayName = "DialogTitle";
const ma = q(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "p",
  {
    ref: r,
    className: y("text-sm text-muted-foreground", e),
    ...t
  }
));
ma.displayName = "DialogDescription";
const te = ({
  open: e,
  onOpenChange: t,
  size: r = "md",
  title: n,
  subtitle: o,
  icon: i,
  iconClassName: s,
  badge: l,
  headerActions: c,
  footer: d,
  children: h,
  className: f,
  bodyClassName: m
}) => /* @__PURE__ */ a(ci, { open: e, onOpenChange: t, children: /* @__PURE__ */ a(la, { size: r, className: y("overflow-hidden", f), children: [
  (n || i || o || c) && /* @__PURE__ */ a(da, { className: "border-b border-ha-border pb-3 sm:pb-4 text-left", children: /* @__PURE__ */ a("div", { className: "flex flex-wrap items-start justify-between gap-3 pr-8", children: [
    /* @__PURE__ */ a("div", { className: "flex items-start gap-2.5 sm:gap-3 min-w-0", children: [
      i && /* @__PURE__ */ a(
        "div",
        {
          className: y(
            "h-9 w-9 sm:h-10 sm:w-10 rounded-xl shrink-0 flex items-center justify-center border border-ha-border bg-ha-card-subtle text-ha-primary",
            s
          ),
          children: i
        }
      ),
      /* @__PURE__ */ a("div", { className: "min-w-0 space-y-0.5", children: [
        n && /* @__PURE__ */ a(ha, { className: "text-sm sm:text-base font-semibold text-ha-text flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ a("span", { children: n }),
          l
        ] }),
        o && /* @__PURE__ */ a(ma, { className: "text-xs text-ha-muted leading-relaxed line-clamp-2 sm:line-clamp-none", children: o })
      ] })
    ] }),
    c && /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 shrink-0 self-center", children: c })
  ] }) }),
  h && /* @__PURE__ */ a(ca, { className: y("py-1", m), children: h }),
  d && /* @__PURE__ */ a(ua, { className: "pt-2 sm:pt-3 border-t border-ha-border", children: d })
] }) });
function nr(e) {
  return e == null || e === "" || e === "unknown" || e === "None" || e === "—" || e === "N/A" || typeof e == "number" && isNaN(e);
}
const Se = ({
  value: e,
  format: t,
  unit: r,
  placeholder: n = "—",
  isMismatch: o = !1,
  mismatchReason: i,
  className: s,
  placeholderClassName: l,
  title: c
}) => {
  if (nr(e))
    return /* @__PURE__ */ a(
      "span",
      {
        className: y("text-ha-muted/60 font-mono select-none tracking-widest", l, s),
        title: c || "No telemetry received from node",
        children: n
      }
    );
  const d = t ? t(e) : e;
  return nr(d) ? /* @__PURE__ */ a(
    "span",
    {
      className: y("text-ha-muted/60 font-mono select-none tracking-widest", l, s),
      title: c || "No telemetry received from node",
      children: n
    }
  ) : /* @__PURE__ */ a(
    "span",
    {
      className: y(
        "inline-flex items-center gap-1",
        o && "text-warn font-semibold",
        s
      ),
      title: o ? i || "Telemetry mismatch detected" : c,
      children: [
        /* @__PURE__ */ a("span", { children: [
          d,
          r ? ` ${r}` : ""
        ] }),
        o && /* @__PURE__ */ a(
          "span",
          {
            className: "inline-block w-1.5 h-1.5 rounded-full bg-warn shrink-0",
            title: i || "Mismatch detected"
          }
        )
      ]
    }
  );
}, ot = ({
  icon: e,
  title: t,
  description: r,
  badge: n,
  children: o,
  disabled: i = !1,
  onClick: s,
  className: l,
  noBorder: c = !1
}) => /* @__PURE__ */ a(
  "div",
  {
    onClick: i ? void 0 : s,
    className: y(
      "py-3 sm:py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4",
      !c && "border-b border-ha-border/60",
      i && "opacity-50 pointer-events-none",
      s && !i && "cursor-pointer hover:bg-ha-card-subtle/40 -mx-2 px-2 rounded-lg transition-colors",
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
      /* @__PURE__ */ a("div", { className: "shrink-0 flex items-center justify-end self-end sm:self-center", children: o })
    ]
  }
), or = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, ir = ea, pa = (e, t) => (r) => {
  var n;
  if (t?.variants == null) return ir(e, r?.class, r?.className);
  const { variants: o, defaultVariants: i } = t, s = Object.keys(o).map((d) => {
    const h = r?.[d], f = i?.[d];
    if (h === null) return null;
    const m = or(h) || or(f);
    return o[d][m];
  }), l = r && Object.entries(r).reduce((d, h) => {
    let [f, m] = h;
    return m === void 0 || (d[f] = m), d;
  }, {}), c = t == null || (n = t.compoundVariants) === null || n === void 0 ? void 0 : n.reduce((d, h) => {
    let { class: f, className: m, ...u } = h;
    return Object.entries(u).every((p) => {
      let [g, b] = p;
      return Array.isArray(b) ? b.includes({
        ...i,
        ...l
      }[g]) : {
        ...i,
        ...l
      }[g] === b;
    }) ? [
      ...d,
      f,
      m
    ] : d;
  }, []);
  return ir(e, s, c, r?.class, r?.className);
}, ui = pa(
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
), A = q(
  ({
    className: e,
    variant: t,
    size: r,
    isLoading: n = !1,
    loadingText: o,
    leftIcon: i,
    rightIcon: s,
    children: l,
    disabled: c,
    ...d
  }, h) => /* @__PURE__ */ a(
    "button",
    {
      ref: h,
      disabled: c || n,
      "aria-busy": n,
      className: y(ui({ variant: t, size: r, className: e })),
      ...d,
      children: n ? /* @__PURE__ */ a(E, { children: [
        /* @__PURE__ */ a(Q, { className: "h-3.5 w-3.5 animate-spin shrink-0 mr-1.5" }),
        /* @__PURE__ */ a("span", { children: o || l })
      ] }) : /* @__PURE__ */ a(E, { children: [
        i && /* @__PURE__ */ a("span", { className: "mr-1.5 shrink-0 inline-flex items-center", children: i }),
        l,
        s && /* @__PURE__ */ a("span", { className: "ml-1.5 shrink-0 inline-flex items-center", children: s })
      ] })
    }
  )
);
A.displayName = "Button";
const hi = ({
  open: e,
  onClose: t,
  title: r,
  description: n,
  icon: o,
  iconContainerClass: i = "bg-warn/10 text-warn border border-warn/20",
  confirmLabel: s,
  confirmingLabel: l,
  confirmedLabel: c,
  confirmButtonClass: d = "bg-warn hover:bg-warn/90 text-primary-foreground",
  onConfirm: h
}) => {
  const [f, m] = C(!1), [u, p] = C(!1), g = () => {
    f || (p(!1), t());
  };
  return /* @__PURE__ */ a(
    te,
    {
      open: e,
      onOpenChange: g,
      size: "sm",
      icon: o,
      iconClassName: i,
      title: r,
      subtitle: n,
      footer: /* @__PURE__ */ a("div", { className: "flex items-center justify-end gap-2 w-full", children: [
        /* @__PURE__ */ a(
          A,
          {
            variant: "outline",
            size: "sm",
            disabled: f,
            onClick: g,
            className: "text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ a(
          A,
          {
            size: "sm",
            disabled: f || u,
            onClick: async () => {
              m(!0);
              try {
                await h(), p(!0), setTimeout(() => {
                  g();
                }, 1200);
              } finally {
                m(!1);
              }
            },
            className: `text-xs font-medium flex items-center gap-1.5 transition-colors ${d}`,
            children: [
              f ? /* @__PURE__ */ a(Q, { className: "h-3.5 w-3.5 animate-spin" }) : u ? /* @__PURE__ */ a(ne, { className: "h-3.5 w-3.5 text-ok" }) : null,
              /* @__PURE__ */ a("span", { children: u ? c : f ? l : s })
            ]
          }
        )
      ] })
    }
  );
};
var mi = { "": ["<em>", "</em>"], _: ["<strong>", "</strong>"], "*": ["<strong>", "</strong>"], "~": ["<s>", "</s>"], "\n": ["<br />"], " ": ["<br />"], "-": ["<hr />"] };
function sr(e) {
  return e.replace(RegExp("^" + (e.match(/^(\t| )+/) || "")[0], "gm"), "");
}
function Ce(e) {
  return (e + "").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function wt(e, t) {
  var r, n, o, i, s, l = /((?:^|\n+)(?:\n---+|\* \*(?: \*)+)\n)|(?:^``` *(\w*)\n([\s\S]*?)\n```$)|((?:(?:^|\n+)(?:\t|  {2,}).+)+\n*)|((?:(?:^|\n)([>*+-]|\d+\.)\s+.*)+)|(?:!\[([^\]]*?)\]\(([^)]+?)\))|(\[)|(\](?:\(([^)]+?)\))?)|(?:(?:^|\n+)([^\s].*)\n(-{3,}|={3,})(?:\n+|$))|(?:(?:^|\n+)(#{1,6})\s*(.+)(?:\n+|$))|(?:`([^`].*?)`)|(  \n\n*|\n{2,}|__|\*\*|[_*]|~~)/gm, c = [], d = "", h = t || {}, f = 0;
  function m(p) {
    var g = mi[p[1] || ""], b = c[c.length - 1] == p;
    return g ? g[1] ? (b ? c.pop() : c.push(p), g[0 | b]) : g[0] : p;
  }
  function u() {
    for (var p = ""; c.length; ) p += m(c[c.length - 1]);
    return p;
  }
  for (e = e.replace(/^\[(.+?)\]:\s*(.+)$/gm, function(p, g, b) {
    return h[g.toLowerCase()] = b, "";
  }).replace(/^\n+|\n+$/g, ""); o = l.exec(e); ) n = e.substring(f, o.index), f = l.lastIndex, r = o[0], n.match(/[^\\](\\\\)*\\$/) || ((s = o[3] || o[4]) ? r = '<pre class="code ' + (o[4] ? "poetry" : o[2].toLowerCase()) + '"><code' + (o[2] ? ' class="language-' + o[2].toLowerCase() + '"' : "") + ">" + sr(Ce(s).replace(/^\n+|\n+$/g, "")) + "</code></pre>" : (s = o[6]) ? (s.match(/\./) && (o[5] = o[5].replace(/^\d+/gm, "")), i = wt(sr(o[5].replace(/^\s*[>*+.-]/gm, ""))), s == ">" ? s = "blockquote" : (s = s.match(/\./) ? "ol" : "ul", i = i.replace(/^(.*)(\n|$)/gm, "<li>$1</li>")), r = "<" + s + ">" + i + "</" + s + ">") : o[8] ? r = '<img src="' + Ce(o[8]) + '" alt="' + Ce(o[7]) + '">' : o[10] ? (d = d.replace("<a>", '<a href="' + Ce(o[11] || h[n.toLowerCase()]) + '">'), r = u() + "</a>") : o[9] ? r = "<a>" : o[12] || o[14] ? r = "<" + (s = "h" + (o[14] ? o[14].length : o[13] > "=" ? 1 : 2)) + ">" + wt(o[12] || o[15], h) + "</" + s + ">" : o[16] ? r = "<code>" + Ce(o[16]) + "</code>" : (o[17] || o[1]) && (r = m(o[17] || "--"))), d += n, d += r;
  return (d + e.substring(f) + u()).replace(/^\n+|\n+$/g, "");
}
const lr = 233, cr = 2882360370, pi = 1330140739, fi = 1984 * 1024, gi = ["linkerlabs.openhvac", "openhvac"];
function ce(e, t, r) {
  const n = [];
  for (let o = 0; o < r; o++) {
    const i = e.getUint8(t + o);
    if (i === 0) break;
    n.push(i);
  }
  return String.fromCharCode(...n).trim();
}
async function bi(e) {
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
  if (t > fi)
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
  const r = Math.min(t, 256 * 1024), o = await e.slice(0, r).arrayBuffer(), i = new DataView(o), s = i.getUint8(0);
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
    if (i.getUint32(w, !0) === cr) {
      l = w;
      break;
    }
  if (l === -1) {
    for (let w = 0; w <= c; w++)
      if (i.getUint32(w, !0) === cr) {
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
  const d = ce(i, l + 16, 32), h = ce(i, l + 48, 32), f = ce(i, l + 80, 16), m = ce(i, l + 96, 16), u = ce(i, l + 112, 32);
  let p = "";
  for (let w = 0; w < 32; w++) {
    const S = i.getUint8(l + 144 + w);
    p += S.toString(16).padStart(2, "0");
  }
  const g = h.toLowerCase();
  if (!gi.some(
    (w) => g === w || g.startsWith(`${w}.`) || g.startsWith(`${w}-`)
  ))
    return {
      isValid: !1,
      projectName: h || "unknown",
      version: d || "unknown",
      brand: "unknown",
      buildTimestamp: `${m} ${f}`.trim() || "unknown",
      idfVersion: u || "unknown",
      elfSha256: p,
      fileSize: t,
      rejectionReason: `Foreign project binary rejected ('${h || "unknown"}'). Only official LinkerLabs OpenHVAC firmware ('linkerlabs.openhvac') is allowed.`
    };
  let _ = "universal", k = d;
  for (let w = 0; w <= r - 80; w += 4)
    if (i.getUint32(w, !0) === pi) {
      const S = ce(i, w + 8, 16), x = ce(i, w + 24, 16);
      S && (_ = S), x && (k = x);
      break;
    }
  return {
    isValid: !0,
    projectName: h,
    version: k || "custom",
    brand: _,
    buildTimestamp: `${m} ${f}`.trim() || "unknown",
    idfVersion: u,
    elfSha256: p,
    fileSize: t
  };
}
function xi(e, t) {
  const r = N((x) => x.hass), n = N((x) => x.fetchFleet), [o, i] = C(null), [s, l] = C(null), [c, d] = C(!1), [h, f] = C(!1), [m, u] = C(0), [p, g] = C(null), [b, _] = C(null), k = K(async (x) => {
    i(x), g(null), _(null), d(!0);
    try {
      const v = await bi(x);
      l(v), v.isValid || g(v.rejectionReason || "Invalid firmware image.");
    } catch (v) {
      const M = v instanceof Error ? v.message : String(v);
      g(`Failed to inspect binary: ${M}`), l(null);
    } finally {
      d(!1);
    }
  }, []), w = K(() => {
    i(null), l(null), g(null), _(null), u(0), f(!1);
  }, []), S = K(async () => {
    if (!(!o || !s || !s.isValid || !e || !r)) {
      f(!0), g(null), u(0);
      try {
        const x = r.auth;
        let v = "";
        if (typeof x?.getAccessToken == "function")
          try {
            v = await x.getAccessToken();
          } catch (D) {
            console.warn("[OpenHVAC] Failed to refresh access token via auth.getAccessToken():", D);
          }
        v || (v = x?.data?.access_token || x?.accessToken || x?._accessToken || "");
        const M = new FormData();
        M.append("file", o, o.name);
        const R = await new Promise((D, O) => {
          const V = new XMLHttpRequest();
          V.open("POST", "/api/linkerlabs/ota_upload", !0), v && V.setRequestHeader("Authorization", `Bearer ${v}`), V.upload.onprogress = (L) => {
            if (L.lengthComputable) {
              const W = Math.min(100, Math.round(L.loaded / L.total * 100));
              u(W);
            }
          }, V.onload = () => {
            if (V.status >= 200 && V.status < 300)
              try {
                const L = JSON.parse(V.responseText);
                L.success && L.staging_id ? D(L.staging_id) : O(new Error(L.message || L.error || "Upload failed"));
              } catch {
                O(new Error("Invalid response from server"));
              }
            else
              try {
                const L = JSON.parse(V.responseText);
                O(new Error(L.message || L.error || `HTTP ${V.status}`));
              } catch {
                O(new Error(`Server upload rejected with HTTP ${V.status}`));
              }
          }, V.onerror = () => {
            O(new Error("Network connection error during upload"));
          }, V.send(M);
        }), T = await Y(r, {
          type: "linkerlabs/fleet/flash_manual",
          entry_id: e.entry_id,
          staging_id: R
        });
        if (!T || T.success === !1)
          throw new Error("Failed to initiate OTA flashing task on node");
        await n(!0), t && t();
      } catch (x) {
        const v = x instanceof Error ? x.message : String(x);
        g(v);
      } finally {
        f(!1);
      }
    }
  }, [o, s, e, r, n, t]);
  return {
    file: o,
    inspection: s,
    isInspecting: c,
    isUploading: h,
    uploadProgress: m,
    error: p,
    successMessage: b,
    handleSelectFile: k,
    handleClear: w,
    handleUploadAndFlash: S
  };
}
const vi = pa(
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
function wi({ className: e, variant: t, ...r }) {
  return /* @__PURE__ */ a("div", { className: y(vi({ variant: t }), e), ...r });
}
const Et = q(
  ({ className: e, value: t = 0, ...r }, n) => /* @__PURE__ */ a(
    "div",
    {
      ref: n,
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": t,
      className: y(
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
Et.displayName = "Progress";
const _i = ({
  open: e,
  onClose: t,
  node: r
}) => {
  const n = X(null), [o, i] = C(!1), {
    file: s,
    inspection: l,
    isInspecting: c,
    isUploading: d,
    uploadProgress: h,
    error: f,
    successMessage: m,
    handleSelectFile: u,
    handleClear: p,
    handleUploadAndFlash: g
  } = xi(r, () => {
    p(), t();
  });
  if (!r) return null;
  const b = (x) => {
    x.preventDefault(), x.stopPropagation(), i(!0);
  }, _ = (x) => {
    x.preventDefault(), x.stopPropagation(), i(!1);
  }, k = (x) => {
    if (x.preventDefault(), x.stopPropagation(), i(!1), x.dataTransfer?.files && x.dataTransfer.files.length > 0) {
      const v = x.dataTransfer.files[0];
      u(v);
    }
  }, w = (x) => {
    const v = x.target;
    v.files && v.files.length > 0 && u(v.files[0]);
  }, S = !s || !l || !l.isValid || c || d || r.is_online === !1;
  return /* @__PURE__ */ a(
    te,
    {
      open: e,
      onOpenChange: (x) => {
        !x && !d && (p(), t());
      },
      size: "md",
      icon: /* @__PURE__ */ a(vt, { className: "h-5 w-5" }),
      iconClassName: "bg-info/10 text-info border border-info/20",
      title: /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ a("span", { children: "Manual OTA Binary Flasher" }),
        /* @__PURE__ */ a(
          wi,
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
          A,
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
          A,
          {
            type: "button",
            size: "sm",
            onClick: g,
            disabled: S,
            className: "bg-ha-primary hover:bg-ha-primary/90 text-primary-foreground flex items-center gap-2",
            children: d ? /* @__PURE__ */ a(E, { children: [
              /* @__PURE__ */ a(Q, { className: "h-4 w-4 animate-spin shrink-0" }),
              /* @__PURE__ */ a("span", { children: [
                "Uploading to Hub (",
                h,
                "%)..."
              ] })
            ] }) : /* @__PURE__ */ a(E, { children: [
              /* @__PURE__ */ a(vt, { className: "h-4 w-4 shrink-0" }),
              /* @__PURE__ */ a("span", { children: "Upload & Flash Image" })
            ] })
          }
        )
      ] }),
      children: /* @__PURE__ */ a("div", { className: "space-y-4", children: [
        r.is_online === !1 && /* @__PURE__ */ a("div", { className: "rounded-lg bg-fault/10 border border-fault/30 p-3 text-fault text-xs sm:text-sm flex items-center gap-2.5", children: [
          /* @__PURE__ */ a(nt, { className: "h-4 w-4 text-fault shrink-0" }),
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
            onDragOver: b,
            onDragLeave: _,
            onDrop: k,
            onClick: () => n.current?.click(),
            className: `border-2 border-dashed rounded-xl p-6 sm:p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-colors ${o ? "border-ha-primary bg-ha-primary/10" : "border-ha-border hover:border-ha-primary/50 bg-ha-card-subtle/40 hover:bg-ha-card-subtle"}`,
            children: [
              /* @__PURE__ */ a("div", { className: "h-12 w-12 rounded-xl bg-ha-card border border-ha-border flex items-center justify-center text-ha-primary mb-3 shadow-inner", children: /* @__PURE__ */ a(si, { className: "h-6 w-6" }) }),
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
                /* @__PURE__ */ a(ar, { className: "h-3.5 w-3.5 text-info shrink-0" }),
                /* @__PURE__ */ a("span", { children: "Strict Silicon Gate: Only LinkerLabs OpenHVAC images accepted" })
              ] })
            ]
          }
        ),
        c && /* @__PURE__ */ a("div", { className: "rounded-xl border border-ha-border bg-ha-card-subtle/50 p-6 flex flex-col items-center justify-center text-center", children: [
          /* @__PURE__ */ a(Q, { className: "h-6 w-6 text-ha-primary animate-spin mb-2" }),
          /* @__PURE__ */ a("div", { className: "text-sm font-medium text-ha-text", children: "Parsing ESP-IDF Binary Headers..." }),
          /* @__PURE__ */ a("div", { className: "text-xs text-ha-muted mt-0.5", children: "Validating signature and partition bounds" })
        ] }),
        s && !c && l && !l.isValid && /* @__PURE__ */ a("div", { className: "space-y-3", children: [
          /* @__PURE__ */ a("div", { className: "rounded-xl bg-fault/10 border border-fault/30 p-4 text-fault", children: /* @__PURE__ */ a("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ a(nt, { className: "h-5 w-5 text-fault shrink-0 mt-0.5" }),
            /* @__PURE__ */ a("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ a("div", { className: "text-sm font-semibold text-fault", children: "Firmware Image Rejected" }),
              /* @__PURE__ */ a("div", { className: "text-xs mt-1 text-fault/90 leading-relaxed font-sans", children: l.rejectionReason }),
              /* @__PURE__ */ a("div", { className: "text-xs text-fault mt-2 font-mono", children: [
                "File: ",
                s.name,
                " (",
                tr(s.size),
                ")"
              ] })
            ] })
          ] }) }),
          /* @__PURE__ */ a(
            A,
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
              /* @__PURE__ */ a("div", { className: "h-8 w-8 rounded-lg bg-ok/15 border border-ok/30 flex items-center justify-center text-ok shrink-0", children: /* @__PURE__ */ a(Ae, { className: "h-4 w-4" }) }),
              /* @__PURE__ */ a("div", { className: "min-w-0", children: [
                /* @__PURE__ */ a("div", { className: "text-sm font-semibold text-ha-text truncate", children: s.name }),
                /* @__PURE__ */ a("div", { className: "text-xs text-ha-muted font-mono", children: tr(l.fileSize) })
              ] })
            ] }),
            !d && /* @__PURE__ */ a(
              "button",
              {
                type: "button",
                onClick: p,
                className: "p-1 rounded-md text-ha-muted hover:text-ha-text hover:bg-ha-border/40 transition",
                title: "Remove selected file",
                children: /* @__PURE__ */ a(Dt, { className: "h-4 w-4" })
              }
            )
          ] }),
          /* @__PURE__ */ a("div", { className: "grid grid-cols-2 gap-2 text-xs font-sans", children: [
            { label: "Project Signature", icon: ar, color: "text-ok", val: l.projectName, mono: !0, truncate: !0 },
            { label: "Target Chip", icon: aa, color: "text-info", val: "ESP32 (WROOM-32UE)" },
            { label: "Embedded Version", icon: Zo, color: "text-warn", val: l.version, mono: !0 },
            { label: "Detected Profile", icon: Wo, color: "text-info", val: l.brand, capitalize: !0 }
          ].map(({ label: x, icon: v, color: M, val: R, mono: T, truncate: D, capitalize: O }) => /* @__PURE__ */ a("div", { className: "p-2.5 rounded-lg border border-ha-border bg-ha-card", children: [
            /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 text-ha-muted mb-1", children: [
              /* @__PURE__ */ a(v, { className: `h-3.5 w-3.5 ${M}` }),
              /* @__PURE__ */ a("span", { children: x })
            ] }),
            /* @__PURE__ */ a("div", { className: `font-semibold text-ha-text ${T ? "font-mono" : ""} ${D ? "truncate" : ""} ${O ? "capitalize" : ""}`, children: R })
          ] }, x)) }),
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
              h,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ a(Et, { value: h, className: "h-2" })
        ] }),
        f && /* @__PURE__ */ a("div", { className: "rounded-lg bg-fault/10 border border-fault/30 p-3 text-fault text-xs flex items-center gap-2", children: [
          /* @__PURE__ */ a(nt, { className: "h-4 w-4 text-fault shrink-0" }),
          /* @__PURE__ */ a("span", { children: f })
        ] }),
        m && !f && /* @__PURE__ */ a("div", { className: "rounded-lg bg-ok/10 border border-ok/30 p-3 text-ok text-xs flex items-center gap-2", children: [
          /* @__PURE__ */ a(Ae, { className: "h-4 w-4 text-ok shrink-0" }),
          /* @__PURE__ */ a("span", { children: m })
        ] })
      ] })
    }
  );
}, Je = q(
  ({
    checked: e = !1,
    onCheckedChange: t,
    disabled: r = !1,
    id: n,
    size: o = "default",
    activeColorClass: i = "bg-ha-primary border-ha-primary",
    className: s,
    "aria-label": l
  }, c) => {
    const d = () => {
      r || t?.(!e);
    }, h = (m) => {
      r || (m.key === " " || m.key === "Enter") && (m.preventDefault(), t?.(!e));
    }, f = o === "sm";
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
        onKeyDown: h,
        className: y(
          "peer relative inline-flex shrink-0 cursor-pointer items-center rounded-full border transition-colors select-none",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-ha-primary focus-visible:ring-offset-1 focus-visible:ring-offset-ha-card",
          f ? "h-4 w-7 border-transparent" : "h-5 w-9 border-transparent",
          e ? i : "bg-ha-card-subtle border-ha-border hover:border-ha-border/80",
          r && "cursor-not-allowed opacity-50",
          s
        ),
        children: /* @__PURE__ */ a(
          "span",
          {
            className: y(
              "pointer-events-none block rounded-full bg-white shadow-sm ring-0 transition-transform duration-150 ease-in-out",
              f ? y("h-3 w-3", e ? "translate-x-3.5" : "translate-x-0.5") : y("h-4 w-4", e ? "translate-x-[18px]" : "translate-x-0.5")
            )
          }
        )
      }
    );
  }
);
Je.displayName = "Switch";
const fa = q(
  ({
    checked: e = !1,
    onCheckedChange: t,
    disabled: r = !1,
    id: n,
    label: o,
    description: i,
    className: s,
    boxClassName: l,
    "aria-label": c
  }, d) => {
    const h = () => {
      r || t?.(!e);
    }, m = /* @__PURE__ */ a(
      "div",
      {
        ref: d,
        id: n,
        role: "checkbox",
        "aria-checked": e,
        "aria-disabled": r,
        "aria-label": c || (typeof o == "string" ? o : void 0),
        tabIndex: r ? -1 : 0,
        onClick: h,
        onKeyDown: (u) => {
          r || (u.key === " " || u.key === "Enter") && (u.preventDefault(), t?.(!e));
        },
        className: y(
          "h-4 w-4 shrink-0 rounded border transition-colors select-none",
          "flex items-center justify-center cursor-pointer",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-ha-primary focus-visible:ring-offset-1 focus-visible:ring-offset-ha-card",
          e ? "bg-ha-primary border-ha-primary text-primary-foreground shadow-xs" : "bg-ha-card border-ha-border text-transparent hover:border-ha-border/90",
          r && "cursor-not-allowed opacity-50 border-ha-border bg-ha-card-subtle",
          l
        ),
        children: /* @__PURE__ */ a(
          ne,
          {
            className: y(
              "h-3 w-3 stroke-[3] transition-transform duration-100",
              e ? "scale-100 opacity-100" : "scale-50 opacity-0"
            )
          }
        )
      }
    );
    return !o && !i ? m : /* @__PURE__ */ a(
      "div",
      {
        onClick: h,
        className: y(
          "flex items-start gap-2.5 select-none",
          r ? "cursor-not-allowed opacity-60" : "cursor-pointer",
          s
        ),
        children: [
          /* @__PURE__ */ a("div", { className: "pt-0.5", children: m }),
          /* @__PURE__ */ a("div", { className: "space-y-0.5", children: [
            o && /* @__PURE__ */ a("label", { className: "text-xs font-medium text-ha-text leading-tight block cursor-pointer", children: o }),
            i && /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted leading-relaxed block", children: i })
          ] })
        ]
      }
    );
  }
);
fa.displayName = "Checkbox";
const yi = ({
  indoorModel: e,
  setIndoorModel: t,
  outdoorModel: r,
  setOutdoorModel: n,
  locationTag: o,
  setLocationTag: i,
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
          value: o,
          onChange: (d) => i(d.target.value),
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
function ki(e) {
  const t = N((_) => _.saveNodeMetadata), [r, n] = C(""), [o, i] = C(""), [s, l] = C(""), [c, d] = C(""), [h, f] = C(!1), [m, u] = C(!1), [p, g] = C(null);
  G(() => {
    e && (n(e.indoor_model || ""), i(e.outdoor_model || ""), l(e.location_tag || ""), d(e.custom_notes || ""), u(!1), g(null));
  }, [e]);
  const b = K(async () => {
    if (!e) return !1;
    f(!0), u(!1), g(null);
    try {
      const _ = await t(e.entry_id, {
        indoor_model: r.trim(),
        outdoor_model: o.trim(),
        location_tag: s.trim(),
        custom_notes: c.trim()
      });
      return _ && (u(!0), setTimeout(() => u(!1), 2500)), _;
    } catch (_) {
      return g(_?.message || "Failed to save field notes."), !1;
    } finally {
      f(!1);
    }
  }, [e, r, o, s, c, t]);
  return {
    indoorModel: r,
    setIndoorModel: n,
    outdoorModel: o,
    setOutdoorModel: i,
    locationTag: s,
    setLocationTag: l,
    customNotes: c,
    setCustomNotes: d,
    isSaving: h,
    saveSuccess: m,
    errorMessage: p,
    saveMetadata: b
  };
}
const $e = qe({
  open: !1,
  setOpen: () => {
  }
}), Ni = ({ value: e, onValueChange: t, disabled: r, children: n }) => {
  const [o, i] = C(!1);
  return /* @__PURE__ */ a(
    $e.Provider,
    {
      value: {
        value: e,
        onValueChange: t,
        open: o,
        setOpen: i,
        disabled: r
      },
      children: /* @__PURE__ */ a("div", { className: "relative w-full", children: n })
    }
  );
}, Ci = ({ placeholder: e, children: t }) => {
  const { value: r } = ae($e);
  return /* @__PURE__ */ a("span", { className: "truncate block font-medium", children: t || r || e || "Select option..." });
}, ga = q(({ className: e, children: t, ...r }, n) => {
  const { open: o, setOpen: i, disabled: s } = ae($e);
  return /* @__PURE__ */ a(
    "button",
    {
      ref: n,
      type: "button",
      disabled: s,
      onClick: () => !s && i(!o),
      className: y(
        "flex h-10 w-full items-center justify-between rounded-lg border border-ha-border bg-ha-card px-3.5 py-2 text-sm text-ha-text shadow-sm placeholder:text-ha-muted/60 focus:outline-none focus:ring-1 focus:ring-info disabled:cursor-not-allowed disabled:opacity-50",
        e
      ),
      ...r,
      children: [
        /* @__PURE__ */ a("div", { className: "flex-1 text-left truncate", children: t }),
        /* @__PURE__ */ a(
          Xe,
          {
            className: y(
              "h-4 w-4 opacity-60 ml-2 shrink-0 transition-transform duration-150",
              o && "rotate-180"
            )
          }
        )
      ]
    }
  );
});
ga.displayName = "SelectTrigger";
const ba = q(({ className: e, children: t, ...r }, n) => {
  const { open: o, setOpen: i } = ae($e), s = X(null);
  return G(() => {
    if (!o) return;
    const l = (d) => {
      const h = d.composedPath();
      if (s.current && !h.includes(s.current)) {
        const f = s.current.parentElement;
        (!f || !h.includes(f)) && i(!1);
      }
    }, c = (d) => {
      d.key === "Escape" && i(!1);
    };
    return window.addEventListener("pointerdown", l), window.addEventListener("keydown", c), () => {
      window.removeEventListener("pointerdown", l), window.removeEventListener("keydown", c);
    };
  }, [o, i]), o ? /* @__PURE__ */ a(
    "div",
    {
      ref: (l) => {
        s.current = l, typeof n == "function" ? n(l) : n && (n.current = l);
      },
      className: y(
        "absolute top-full left-0 mt-1.5 z-50 w-full min-w-[8rem] max-h-64 overflow-y-auto rounded-lg border border-ha-border bg-ha-card text-ha-text shadow-2xl p-1.5 animate-in fade-in zoom-in-95 duration-100",
        e
      ),
      ...r,
      children: t
    }
  ) : null;
});
ba.displayName = "SelectContent";
const Li = q(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "div",
  {
    ref: r,
    className: y(
      "px-3 py-1.5 text-xs font-semibold text-ha-muted",
      e
    ),
    ...t
  }
));
Li.displayName = "SelectLabel";
const Fe = q(({ className: e, children: t, value: r, ...n }, o) => {
  const { value: i, onValueChange: s, setOpen: l } = ae($e), c = i === r;
  return /* @__PURE__ */ a(
    "div",
    {
      ref: o,
      role: "option",
      "aria-selected": c,
      onClick: () => {
        s?.(r), l(!1);
      },
      className: y(
        "relative flex w-full cursor-pointer select-none items-center rounded-md py-2 pl-3 pr-8 text-sm outline-none hover:bg-ha-card-subtle hover:text-ha-text transition-colors",
        c && "bg-ha-card-subtle text-ha-primary font-semibold",
        e
      ),
      ...n,
      children: [
        /* @__PURE__ */ a("span", { className: "truncate", children: t }),
        c && /* @__PURE__ */ a("span", { className: "absolute right-2.5 flex h-4 w-4 items-center justify-center", children: /* @__PURE__ */ a(ne, { className: "h-4 w-4 text-info" }) })
      ]
    }
  );
});
Fe.displayName = "SelectItem";
const Si = q(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "div",
  {
    ref: r,
    className: y("-mx-1 my-1 h-px bg-ha-border", e),
    ...t
  }
));
Si.displayName = "SelectSeparator";
const xa = ({ node: e, onSaved: t, onCancel: r }) => {
  const n = N(
    (D) => e ? !!D.isTogglingVerboseDebug[e.entry_id] : !1
  ), o = N((D) => D.setVerboseDebug);
  N((D) => D.requestDiagnostics);
  const {
    indoorModel: i,
    setIndoorModel: s,
    outdoorModel: l,
    setOutdoorModel: c,
    locationTag: d,
    setLocationTag: h,
    customNotes: f,
    setCustomNotes: m,
    saveMetadata: u
  } = ki(e), [p, g] = C("responsive"), [b, _] = C(!0), [k, w] = C(!1), [S, x] = C(!1), [v, M] = C(null);
  G(() => {
    M(null), x(!1);
  }, [e.entry_id]);
  const R = async (D) => {
    if (e.is_online)
      try {
        await o(e.entry_id, D);
      } catch (O) {
        M(O?.message || "Failed to toggle debug logging.");
      }
  }, T = async () => {
    w(!0), M(null), x(!1);
    try {
      await u() ? (x(!0), setTimeout(() => {
        x(!1), t?.();
      }, 1200)) : M("Failed to save configuration to Home Assistant backend.");
    } catch (D) {
      M(D?.message || "An unexpected error occurred while saving.");
    } finally {
      w(!1);
    }
  };
  return /* @__PURE__ */ a("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ a("div", { className: "space-y-6 py-2 select-text", children: [
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("div", { className: "flex items-center gap-2 pb-2 border-b border-ha-border", children: [
          /* @__PURE__ */ a(zo, { className: "h-4 w-4 text-info" }),
          /* @__PURE__ */ a("h3", { className: "text-xs font-semibold text-ha-text uppercase tracking-wider", children: "Telemetry & Protocol Diagnostics" })
        ] }),
        /* @__PURE__ */ a(
          ot,
          {
            icon: /* @__PURE__ */ a(aa, { className: "h-4 w-4 text-warn" }),
            title: "Verbose Protocol Debugging",
            description: "Stream raw UART packet frames, byte dumps, and internal state transitions over TCP port 8888. Automatically reverts to OFF when panel closes.",
            badge: e.is_verbose_debug ? /* @__PURE__ */ a("span", { className: "text-xs uppercase font-mono px-1.5 py-0.5 rounded bg-warn/20 text-warn border border-warn/40 flex items-center gap-1", children: [
              /* @__PURE__ */ a("span", { className: "h-1.5 w-1.5 rounded-full bg-warn animate-pulse" }),
              "Active"
            ] }) : void 0,
            children: /* @__PURE__ */ a(
              Je,
              {
                checked: !!e.is_verbose_debug,
                disabled: n || e.is_online === !1,
                activeColorClass: "bg-warn border-warn",
                onCheckedChange: R,
                "aria-label": "Toggle Verbose Protocol Debugging"
              }
            )
          }
        ),
        /* @__PURE__ */ a(
          ot,
          {
            icon: /* @__PURE__ */ a(ai, { className: "h-4 w-4 text-info" }),
            title: "Telemetry Stream Cadence",
            description: "Sampling frequency for live HVAC temperatures, power rails, and silicon diagnostics.",
            children: /* @__PURE__ */ a("div", { className: "w-56", children: /* @__PURE__ */ a(Ni, { value: p, onValueChange: g, children: [
              /* @__PURE__ */ a(ga, { className: "h-8 text-xs bg-ha-bg", children: /* @__PURE__ */ a(Ci, { placeholder: "Select mode" }) }),
              /* @__PURE__ */ a(ba, { children: [
                /* @__PURE__ */ a(Fe, { value: "responsive", children: "Responsive (1.0s focused / 15s fleet)" }),
                /* @__PURE__ */ a(Fe, { value: "balanced", children: "Balanced (2.0s focused / 20s fleet)" }),
                /* @__PURE__ */ a(Fe, { value: "eco", children: "Eco Mode (5.0s focused / 30s fleet)" })
              ] })
            ] }) })
          }
        ),
        /* @__PURE__ */ a(
          ot,
          {
            icon: /* @__PURE__ */ a(ei, { className: "h-4 w-4 text-ok" }),
            title: "Auto-Query On Expansion",
            description: "Automatically trigger on-demand hardware diagnostics when expanding this controller card.",
            noBorder: !0,
            children: /* @__PURE__ */ a(
              fa,
              {
                checked: b,
                onCheckedChange: _,
                "aria-label": "Toggle Auto-Query On Expansion"
              }
            )
          }
        )
      ] }),
      /* @__PURE__ */ a("div", { className: "space-y-3", children: [
        /* @__PURE__ */ a("div", { className: "flex items-center gap-2 pb-2 border-b border-ha-border", children: [
          /* @__PURE__ */ a(Mt, { className: "h-4 w-4 text-info" }),
          /* @__PURE__ */ a("h3", { className: "text-xs font-semibold text-ha-text uppercase tracking-wider", children: "Physical Installation & Field Notes" })
        ] }),
        /* @__PURE__ */ a(
          yi,
          {
            indoorModel: i,
            setIndoorModel: s,
            outdoorModel: l,
            setOutdoorModel: c,
            locationTag: d,
            setLocationTag: h,
            customNotes: f,
            setCustomNotes: m
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ a("div", { className: "pt-3 border-t border-ha-border", children: /* @__PURE__ */ a("div", { className: "w-full flex flex-col sm:flex-row items-center justify-between gap-3", children: [
      /* @__PURE__ */ a("div", { className: "text-xs min-h-5 flex items-center", children: [
        S && /* @__PURE__ */ a("span", { className: "text-ok flex items-center gap-1.5 font-medium animate-in fade-in", children: [
          /* @__PURE__ */ a(Ae, { className: "h-4 w-4" }),
          "Settings saved permanently to Home Assistant host."
        ] }),
        v && /* @__PURE__ */ a("span", { className: "text-fault flex items-center gap-1.5 font-medium animate-in fade-in", children: [
          /* @__PURE__ */ a(Ht, { className: "h-4 w-4 shrink-0" }),
          v
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "flex items-center gap-2 self-end sm:self-center", children: [
        r && /* @__PURE__ */ a(
          A,
          {
            variant: "outline",
            size: "sm",
            disabled: k,
            onClick: r,
            className: "border-ha-border bg-ha-card text-ha-muted hover:text-ha-text",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ a(
          A,
          {
            size: "sm",
            isLoading: k,
            loadingText: "Saving...",
            onClick: T,
            leftIcon: /* @__PURE__ */ a(ti, { className: "h-4 w-4" }),
            className: "bg-ha-primary hover:bg-info/90 text-primary-foreground font-medium",
            children: "Save Settings"
          }
        )
      ] })
    ] }) })
  ] });
}, Ai = ({ open: e, onClose: t, node: r }) => !e || !r ? null : /* @__PURE__ */ a(
  te,
  {
    open: e,
    onOpenChange: t,
    size: "lg",
    icon: /* @__PURE__ */ a(oa, { className: "h-5 w-5 text-info" }),
    title: `Controller Settings (${r.mac_suffix})`,
    subtitle: `${r.name || "OpenHVAC Controller"} • IP: ${r.host || "Unknown"}`,
    badge: /* @__PURE__ */ a("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-ha-card-subtle text-ha-text border border-ha-border", children: r.brand ? r.brand.toUpperCase() : "UNASSIGNED" }),
    children: /* @__PURE__ */ a(xa, { node: r, onSaved: t, onCancel: t })
  }
), me = {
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
}, Te = {
  stable: "Stable",
  prerelease: "Early access"
}, it = (e) => e ? `the ${e} port` : "the AC connector", va = {
  cable_disconnected: {
    title: "Cable unplugged",
    fix: ({ port: e }) => `Make sure the adapter is firmly plugged into ${it(e)} on the indoor unit.`
  },
  bus_silent: {
    title: "Your AC isn't answering",
    fix: ({ port: e }) => `Check the adapter is in ${it(e)}. If it is, the selected AC brand may not match your unit.`
  },
  polarity_reversed: {
    title: "Data lines are swapped",
    fix: ({ port: e }) => `Check the cable at ${it(e)}. Some indoor unit models use inverted data lines: pick your model under Connection settings.`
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
}, be = [
  { key: "download", label: "Downloading", states: ["preflight", "downloading", "verifying"] },
  { key: "install", label: "Installing", states: ["flashing"] },
  { key: "restart", label: "Restarting", states: ["rebooting"] },
  { key: "check", label: "Checking", states: ["verifying_slot"] },
  { key: "connect", label: "Connecting to your AC", states: ["awaiting_ac"] }
];
function Hi(e) {
  return e ? e === "completed" ? be.length : be.findIndex((t) => t.states.includes(e)) : -1;
}
function wa(e, t) {
  return e ? `${e.brand_name} · ${e.protocol_port}` : t;
}
const Vi = { none: "N", even: "E", odd: "O" };
function Ze(e) {
  const t = [];
  return e.baud && t.push(`${e.baud} baud`), e.parity && e.stop_bits ? t.push(`8${Vi[e.parity]}${e.stop_bits}`) : e.parity ? t.push(`parity ${e.parity}`) : e.stop_bits && t.push(`${e.stop_bits} stop bit${e.stop_bits === 2 ? "s" : ""}`), t.length ? t.join(" · ") : null;
}
function _e(e) {
  if (e.inv_rx === void 0 && e.inv_tx === void 0) return null;
  const t = [e.inv_rx && "RX", e.inv_tx && "TX"].filter(Boolean);
  return t.length === 0 ? "Normal lines" : `${t.join(" and ")} inverted`;
}
function dr(e) {
  return [_e(e), Ze(e)].filter(Boolean).join(" · ") || "No changes";
}
const Mi = {
  needs_firmware: "Needs a firmware update",
  needs_format_support: "Needs firmware that can change the baud rate"
}, ur = [
  { key: "send", label: "Sending settings", states: ["applying"] },
  { key: "check", label: "Checking your AC answers", states: ["awaiting_ac"] }
];
function Rt(e) {
  const t = e?.active;
  return t ? t.source === "compiled" || !t.id ? "Standard" : t.id === "custom" ? "Custom" : e?.recipes.find((r) => r.id === t.id)?.name ?? t.id : null;
}
function _a(e) {
  const t = me[e.health]?.label ?? me.offline.label;
  if (e.health !== "no_ac_response" && e.health !== "fault") return t;
  const r = e.health_reasons?.[0];
  return r && va[r.code]?.title || t;
}
const ya = ({ state: e, progress: t, compact: r = !1 }) => {
  const n = Hi(e), o = be[Math.max(0, Math.min(n, be.length - 1))], i = e === "flashing";
  return r ? /* @__PURE__ */ a("div", { className: "w-full min-w-0 space-y-1.5", children: [
    /* @__PURE__ */ a("div", { className: "flex items-center justify-between gap-2 text-sm", children: [
      /* @__PURE__ */ a("span", { className: "flex items-center gap-2 min-w-0 text-ha-text", children: [
        /* @__PURE__ */ a(Q, { className: "h-4 w-4 animate-spin text-info shrink-0" }),
        /* @__PURE__ */ a("span", { className: "truncate", children: [
          o ? o.label : "Preparing",
          "…"
        ] })
      ] }),
      /* @__PURE__ */ a("span", { className: "text-xs text-ha-muted shrink-0", children: [
        "Step ",
        Math.max(1, n + 1),
        " of ",
        be.length
      ] })
    ] }),
    i && /* @__PURE__ */ a(Et, { value: t, className: "h-1.5 border-0" })
  ] }) : /* @__PURE__ */ a("ol", { className: "space-y-2.5", children: be.map((s, l) => {
    const c = l < n, d = l === n;
    return /* @__PURE__ */ a("li", { className: "flex items-center gap-3 text-sm", children: [
      /* @__PURE__ */ a(
        "span",
        {
          className: y(
            "h-6 w-6 rounded-full flex items-center justify-center shrink-0 border",
            c && "bg-ok text-primary-foreground border-ok",
            d && "border-info text-info",
            !c && !d && "border-ha-border text-ha-muted"
          ),
          children: c ? /* @__PURE__ */ a(ne, { className: "h-4 w-4" }) : d ? /* @__PURE__ */ a(Q, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ a("span", { className: "text-xs", children: l + 1 })
        }
      ),
      /* @__PURE__ */ a(
        "span",
        {
          className: y(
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
function hr(e, t) {
  const r = t.track ?? "stable", n = e.targets?.[r];
  if (n) return { brand: e, channel: r, release: n, needsEarlyAccess: !1 };
  const o = e.targets?.prerelease;
  return o ? { brand: e, channel: "prerelease", release: o, needsEarlyAccess: !0 } : null;
}
const $i = ({ nodeId: e, onClose: t }) => {
  const r = Ve(e), n = N((T) => T.catalog), o = N((T) => T.flashNode), i = N((T) => T.setNodeChannel), s = N((T) => T.errors[e]), [l, c] = C("pick"), [d, h] = C(null), [f, m] = C(!1), [u, p] = C({
    brand: null,
    plan: null
  }), g = X(!1), b = X(void 0);
  if (G(() => {
    if (l !== "installing" || !r) return;
    if (r.ota_in_progress) {
      g.current = !0;
      return;
    }
    const T = r.ota_state === "completed" || r.ota_state === "failed";
    (g.current || T && r.ota_state !== b.current) && c("result");
  }, [l, r?.ota_in_progress, r?.ota_state, r]), !r) return null;
  const _ = n?.brands ?? [], k = !r.brand, w = async (T) => {
    p({
      brand: r.brand,
      plan: r.brand ? S(r.brand) : null
    }), g.current = !1, b.current = r.ota_state, c("installing"), T.needsEarlyAccess && await i(r, "prerelease"), await o(r, T.brand.key, T.release.version) || c("result");
  }, S = (T) => {
    const D = _.find((O) => O.key === T);
    return D ? hr(D, r) : null;
  }, x = r.ota_state === "failed" || !!s && l === "result", v = r.ac_response === "ok";
  let M, R;
  if (l === "pick")
    M = /* @__PURE__ */ a("div", { className: "space-y-3", children: [
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: "Choose the brand of the indoor unit this adapter is plugged into. The adapter will install the matching firmware over your network." }),
      _.length === 0 ? /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted py-6 text-center", children: "The firmware list hasn't loaded yet. Check your internet connection and try again." }) : /* @__PURE__ */ a("ul", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2", children: _.map((T) => {
        const D = hr(T, r), O = T.key === r.brand;
        return /* @__PURE__ */ a("li", { children: /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            disabled: !D || O,
            onClick: () => {
              D && (h(D), m(!1), c("confirm"));
            },
            className: y(
              "w-full text-left rounded-lg border px-3 py-3 transition-colors",
              "border-ha-border hover:border-ha-primary hover:bg-ha-card-subtle/50",
              "disabled:hover:border-ha-border disabled:hover:bg-transparent disabled:cursor-default",
              O && "border-ha-primary"
            ),
            children: [
              /* @__PURE__ */ a("span", { className: "flex items-center justify-between gap-2", children: [
                /* @__PURE__ */ a("span", { className: "text-sm font-medium", children: T.brand_name }),
                O && /* @__PURE__ */ a("span", { className: "text-xs text-ha-primary", children: "Current" })
              ] }),
              /* @__PURE__ */ a("span", { className: "block text-sm text-ha-muted", children: [
                "Uses the ",
                T.protocol_port,
                " port"
              ] }),
              D?.needsEarlyAccess && !O && /* @__PURE__ */ a("span", { className: "block text-xs text-info mt-1", children: "Early access only" })
            ]
          }
        ) }, T.key);
      }) })
    ] }), R = /* @__PURE__ */ a(A, { variant: "ghost", onClick: t, children: "Cancel" });
  else if (l === "confirm" && d) {
    const T = d.needsEarlyAccess && !f;
    M = /* @__PURE__ */ a("div", { className: "space-y-4", children: [
      /* @__PURE__ */ a("div", { className: "flex gap-3 rounded-lg bg-ha-card-subtle/60 p-3", children: [
        /* @__PURE__ */ a(xt, { className: "h-6 w-6 shrink-0 text-ha-primary" }),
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
            Te[d.channel]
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
            checked: f,
            onChange: (D) => m(D.currentTarget.checked)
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
    ] }), R = /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ a(A, { variant: "ghost", onClick: () => c("pick"), children: "Back" }),
      /* @__PURE__ */ a(A, { disabled: T, onClick: () => w(d), children: [
        "Install ",
        d.brand.brand_name,
        " firmware"
      ] })
    ] });
  } else if (l === "installing")
    M = /* @__PURE__ */ a("div", { className: "space-y-4", children: [
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
        "Installing ",
        d?.brand.brand_name,
        " firmware. Keep the indoor unit powered. You can close this window; progress also shows on the adapter's card."
      ] }),
      /* @__PURE__ */ a(ya, { state: r.ota_state, progress: r.ota_progress })
    ] }), R = /* @__PURE__ */ a(A, { variant: "ghost", onClick: t, children: "Close" });
  else {
    const T = u.plan;
    x ? (M = /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(Me, { className: "h-6 w-6 shrink-0 text-fault" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "The installation didn't finish" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
          s || r.status_message || "The adapter kept its previous firmware.",
          " Your adapter is still usable."
        ] })
      ] })
    ] }), R = /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ a(A, { variant: "ghost", onClick: t, children: "Close" }),
      d && /* @__PURE__ */ a(A, { onClick: () => w(d), children: "Try again" })
    ] })) : v ? (M = /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(Ae, { className: "h-6 w-6 shrink-0 text-ok" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "Talking to your AC" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
          d?.brand.brand_name,
          " firmware ",
          d?.release.version,
          " is installed and your indoor unit is answering."
        ] })
      ] })
    ] }), R = /* @__PURE__ */ a(A, { onClick: t, children: "Done" })) : (M = /* @__PURE__ */ a("div", { className: "space-y-3", children: /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(we, { className: "h-6 w-6 shrink-0 text-warn" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "Installed, but your AC isn't answering yet" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
          "The firmware installed correctly. Check that the adapter is plugged into the",
          " ",
          d?.brand.protocol_port,
          " port and the indoor unit is powered. If your AC is a different brand, pick another one."
        ] })
      ] })
    ] }) }), R = /* @__PURE__ */ a(E, { children: [
      T && u.brand !== d?.brand.key && /* @__PURE__ */ a(A, { variant: "ghost", onClick: () => w(T), children: [
        "Switch back to ",
        T.brand.brand_name
      ] }),
      /* @__PURE__ */ a(A, { variant: "outline", onClick: () => c("pick"), children: "Try another brand" }),
      /* @__PURE__ */ a(A, { onClick: t, children: "Done" })
    ] }));
  }
  return /* @__PURE__ */ a(
    te,
    {
      open: !0,
      onOpenChange: (T) => !T && t(),
      size: "md",
      icon: l === "result" && v && !x ? /* @__PURE__ */ a(ne, { className: "h-5 w-5" }) : /* @__PURE__ */ a(xt, { className: "h-5 w-5" }),
      title: k ? `Set up ${r.name}` : `Change AC for ${r.name}`,
      subtitle: l === "pick" ? "Which AC is this adapter connected to?" : void 0,
      footer: /* @__PURE__ */ a("div", { className: "flex flex-wrap justify-end gap-2 w-full", children: R }),
      children: /* @__PURE__ */ a("div", { className: "py-2", children: M })
    }
  );
};
function et(e) {
  return N(
    (t) => e ? t.catalog?.brands.find((r) => r.key === e) : void 0
  );
}
function ka(e) {
  const t = N((o) => o.setActiveModal), r = e.is_online !== !1, n = e.ota_in_progress || !!e.action_in_progress;
  return J(
    () => [
      {
        key: "change_ac",
        label: "Change AC brand",
        icon: ni,
        onSelect: () => t("change_ac", e),
        disabled: !r || n
      },
      {
        key: "version_history",
        label: "Version history",
        icon: na,
        onSelect: () => t("version_history", e),
        disabled: !e.brand
      },
      {
        key: "changelog",
        label: "What's new",
        icon: Mt,
        onSelect: () => t("changelog", e, e.update?.to_version ?? e.installed_version ?? void 0),
        disabled: !e.brand
      },
      {
        key: "restart",
        label: "Restart adapter",
        icon: $t,
        onSelect: () => t("restart", e),
        disabled: !r || n,
        separated: !0
      },
      {
        key: "terminal",
        label: "Live terminal",
        icon: Qe,
        onSelect: () => t("terminal", e),
        disabled: !r
      },
      {
        key: "settings",
        label: "Settings & notes",
        icon: oa,
        onSelect: () => t("settings", e)
      },
      {
        key: "manual_ota",
        label: "Install a file…",
        icon: vt,
        onSelect: () => t("manual_ota", e),
        disabled: !r || n,
        separated: !0
      },
      {
        key: "rollback",
        label: "Go back to previous version",
        icon: ii,
        onSelect: () => t("rollback", e),
        disabled: !r || n,
        destructive: !0
      }
    ],
    [e, r, n, t]
  );
}
const Ti = [1200, 2400, 4800, 9600, 19200, 38400, 57600, 115200], mr = ["applying", "awaiting_ac"], st = ({ title: e, detail: t, badge: r, current: n, disabledReason: o, onClick: i }) => /* @__PURE__ */ a(
  "button",
  {
    type: "button",
    disabled: !!o,
    onClick: i,
    className: y(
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
      o && /* @__PURE__ */ a("span", { className: "block text-xs text-warn mt-1", children: o })
    ]
  }
), Di = ({ state: e }) => {
  const t = ur.findIndex((r) => r.states.includes(e));
  return /* @__PURE__ */ a("ol", { className: "space-y-2.5", children: ur.map((r, n) => {
    const o = t > n || e === "completed", i = n === t;
    return /* @__PURE__ */ a("li", { className: "flex items-center gap-3 text-sm", children: [
      /* @__PURE__ */ a(
        "span",
        {
          className: y(
            "h-6 w-6 rounded-full flex items-center justify-center shrink-0 border",
            o && "bg-ok text-primary-foreground border-ok",
            i && "border-info text-info",
            !o && !i && "border-ha-border text-ha-muted"
          ),
          children: o ? /* @__PURE__ */ a(ne, { className: "h-4 w-4" }) : i ? /* @__PURE__ */ a(Q, { className: "h-4 w-4 animate-spin" }) : n + 1
        }
      ),
      /* @__PURE__ */ a("span", { className: y(!o && !i && "text-ha-muted"), children: r.label })
    ] }, r.key);
  }) });
}, lt = ({ label: e, value: t, disabled: r, options: n, onChange: o }) => /* @__PURE__ */ a("label", { className: "flex items-center justify-between gap-3 text-sm py-1.5", children: [
  /* @__PURE__ */ a("span", { className: y(r && "text-ha-muted"), children: e }),
  /* @__PURE__ */ a(
    "select",
    {
      value: t,
      disabled: r,
      onChange: (i) => o(i.currentTarget.value),
      className: "rounded-md border border-ha-border bg-ha-bg text-ha-text px-2 py-1 text-sm disabled:opacity-60",
      children: n.map(([i, s]) => /* @__PURE__ */ a("option", { value: i, children: s }, i))
    }
  )
] }), Pi = ({ node: e, value: t, onChange: r }) => {
  const [n, o] = C(
    t.baud !== void 0 || t.parity !== void 0 || t.stop_bits !== void 0
  ), i = !!e.recipe?.format_supported, s = (l) => {
    const c = { ...t, ...l };
    Object.keys(c).forEach((d) => c[d] === void 0 && delete c[d]), r(c);
  };
  return /* @__PURE__ */ a("div", { className: "space-y-3", children: [
    /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: `Only change these if your installer or the AC's documentation says so. Under Advanced, anything left on "Brand default" keeps the brand's own setting.` }),
    /* @__PURE__ */ a("div", { className: "divide-y divide-ha-divider", children: [
      ["inv_rx", "Invert RX line", "Data coming from the AC"],
      ["inv_tx", "Invert TX line", "Data going to the AC"]
    ].map(([l, c, d]) => /* @__PURE__ */ a("label", { className: "flex items-center justify-between gap-3 py-2 cursor-pointer", children: [
      /* @__PURE__ */ a("span", { children: [
        /* @__PURE__ */ a("span", { className: "block text-sm", children: c }),
        /* @__PURE__ */ a("span", { className: "block text-xs text-ha-muted", children: d })
      ] }),
      /* @__PURE__ */ a(Je, { checked: !!t[l], onCheckedChange: (h) => s({ [l]: h }), "aria-label": c })
    ] }, l)) }),
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        onClick: () => o((l) => !l),
        "aria-expanded": n,
        className: "flex items-center gap-1 text-sm font-medium text-ha-primary",
        children: [
          /* @__PURE__ */ a(Xe, { className: y("h-4 w-4 transition-transform", n && "rotate-180") }),
          "Advanced"
        ]
      }
    ),
    n && /* @__PURE__ */ a("div", { className: "rounded-lg border border-ha-border p-3 space-y-1", children: [
      !i && /* @__PURE__ */ a("p", { className: "flex gap-2 text-xs text-ha-muted pb-1", children: [
        /* @__PURE__ */ a(we, { className: "h-4 w-4 shrink-0 text-info" }),
        "This firmware can't change the baud rate or data format yet."
      ] }),
      /* @__PURE__ */ a(
        lt,
        {
          label: "Baud rate",
          disabled: !i,
          value: t.baud ? String(t.baud) : "",
          options: [["", "Brand default"], ...Ti.map((l) => [String(l), `${l}`])],
          onChange: (l) => s({ baud: l ? Number(l) : void 0 })
        }
      ),
      /* @__PURE__ */ a(
        lt,
        {
          label: "Parity",
          disabled: !i,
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
      /* @__PURE__ */ a(
        lt,
        {
          label: "Stop bits",
          disabled: !i,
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
}, Ei = ({ nodeId: e, onClose: t }) => {
  const r = Ve(e), n = et(r?.brand ?? null), o = N(($) => $.applyRecipe), i = N(($) => $.revertRecipe), s = N(($) => $.useDefaultRecipe), l = N(($) => $.setActiveModal), c = r?.recipe ?? null, d = c ? mr.includes(c.state) : !1, [h, f] = C(d ? "applying" : "pick"), [m, u] = C(() => {
    const $ = c?.active;
    return $ ? { inv_rx: !!$.uart.inv_rx, inv_tx: !!$.uart.inv_tx } : { inv_rx: !1, inv_tx: !1 };
  }), [p, g] = C(null), [b, _] = C(null), k = X(d), w = X(c?.state);
  if (G(() => {
    if (h !== "applying" || !c) return;
    if (mr.includes(c.state)) {
      k.current = !0;
      return;
    }
    (c.state === "completed" || c.state === "failed") && (k.current || c.state !== w.current) && f("result");
  }, [h, c?.state, c]), !r || !c) return null;
  const S = async ($, Z) => {
    g($), _(null), k.current = !1, w.current = c.state, f("applying");
    const pe = Z ? await Z() : $.kind === "recipe" ? await o(r, { recipeId: $.recipe.id }) : $.kind === "custom" ? await o(r, { custom: $.uart }) : $.kind === "default" ? await s(r) : await i(r);
    pe && (_(pe), f("result"));
  }, x = r.is_online !== !1, v = r.ota_in_progress || !!r.action_in_progress, M = c.active, R = M ? M.source === "compiled" ? null : M.id : void 0, T = new Set(c.suggested), D = [...c.recipes].sort(($, Z) => Number(T.has(Z.id)) - Number(T.has($.id))), O = n?.uart ?? null;
  let V, L;
  if (!c.supported)
    V = /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(we, { className: "h-6 w-6 shrink-0 text-info" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "This firmware can't change connection settings" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: "Update the adapter to the latest firmware, then come back here to pick the settings for your indoor unit." })
      ] })
    ] }), L = /* @__PURE__ */ a(A, { onClick: t, children: "Close" });
  else if (h === "pick")
    V = /* @__PURE__ */ a("div", { className: "space-y-3", children: [
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
        "Most indoor units work with the standard settings. Some models need different ones; pick yours if it's listed.",
        !r.indoor_model && c.recipes.length > 0 && /* @__PURE__ */ a(E, { children: [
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
          st,
          {
            title: "Standard",
            detail: O ? `${n?.brand_name ?? "Brand"} default · ${dr(O)}` : "The brand's own settings",
            current: R === null,
            onClick: () => S({ kind: "default" })
          }
        ) }),
        D.map(($) => /* @__PURE__ */ a("li", { children: /* @__PURE__ */ a(
          st,
          {
            title: $.name,
            detail: [dr($.uart), $.models.length > 1 ? `Models: ${$.models.join(", ")}` : null, $.notes || null].filter(Boolean).join(" · "),
            current: R === $.id,
            badge: T.has($.id) ? /* @__PURE__ */ a("span", { className: "text-xs text-ok shrink-0", children: "Matches your unit" }) : $.verified ? /* @__PURE__ */ a("span", { className: "text-xs text-ha-muted shrink-0", children: "Verified" }) : void 0,
            disabledReason: $.blocked ? Mi[$.blocked] : null,
            onClick: () => S({ kind: "recipe", recipe: $ })
          }
        ) }, $.id)),
        /* @__PURE__ */ a("li", { children: /* @__PURE__ */ a(
          st,
          {
            title: "Custom…",
            detail: "Set the line inversion yourself",
            current: R === "custom",
            onClick: () => f("custom")
          }
        ) })
      ] })
    ] }), L = /* @__PURE__ */ a(A, { variant: "ghost", onClick: t, children: "Cancel" });
  else if (h === "custom")
    V = /* @__PURE__ */ a(Pi, { node: r, value: m, onChange: u }), L = /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ a(A, { variant: "ghost", onClick: () => f("pick"), children: "Back" }),
      /* @__PURE__ */ a(A, { onClick: () => S({ kind: "custom", uart: m }), children: "Apply" })
    ] });
  else if (h === "applying")
    V = /* @__PURE__ */ a("div", { className: "space-y-4", children: [
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: "Applying the new settings. This takes about 30 seconds; the AC keeps running as it was." }),
      /* @__PURE__ */ a(Di, { state: c.state })
    ] }), L = /* @__PURE__ */ a(A, { variant: "ghost", onClick: t, children: "Close" });
  else {
    const $ = !!b || c.state === "failed", Z = p?.kind === "recipe" ? `Settings for ${p.recipe.name}` : p?.kind === "custom" ? "Your custom settings" : p?.kind === "revert" ? "Your previous settings" : "Standard settings";
    $ ? (V = /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(Me, { className: "h-6 w-6 shrink-0 text-fault" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "The settings weren't applied" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: b || c.error || "The adapter kept its previous settings." })
      ] })
    ] }), L = /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ a(A, { variant: "ghost", onClick: t, children: "Close" }),
      /* @__PURE__ */ a(A, { variant: "outline", onClick: () => f("pick"), children: "Choose again" })
    ] })) : c.ac_response === "ok" ? (V = /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(Ae, { className: "h-6 w-6 shrink-0 text-ok" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "Talking to your AC" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
          Z,
          " are active and your indoor unit is answering."
        ] })
      ] })
    ] }), L = /* @__PURE__ */ a(A, { onClick: t, children: "Done" })) : (V = /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ a(we, { className: "h-6 w-6 shrink-0 text-warn" }),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "Didn't work: your AC isn't answering" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
          Z,
          " are active, but the indoor unit stopped responding. Go back to the previous settings, or try another option."
        ] })
      ] })
    ] }), L = /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ a(A, { variant: "ghost", onClick: t, children: "Keep anyway" }),
      /* @__PURE__ */ a(A, { variant: "outline", onClick: () => f("pick"), children: "Try another" }),
      c.can_revert && /* @__PURE__ */ a(A, { onClick: () => S({ kind: "revert" }, () => i(r)), children: "Go back" })
    ] }));
  }
  const W = !x || v;
  return /* @__PURE__ */ a(
    te,
    {
      open: !0,
      onOpenChange: ($) => !$ && t(),
      size: "md",
      icon: /* @__PURE__ */ a(Bo, { className: "h-5 w-5" }),
      title: `Connection settings for ${r.name}`,
      subtitle: h === "pick" && M ? `Now using: ${Rt(c)}${_e(M.uart) ? ` · ${_e(M.uart)}` : ""}${Ze(M.uart) ? ` · ${Ze(M.uart)}` : ""}` : void 0,
      footer: /* @__PURE__ */ a("div", { className: "flex flex-wrap justify-end gap-2 w-full", children: L }),
      children: /* @__PURE__ */ a("div", { className: "py-2", children: W && (h === "pick" || h === "custom") ? /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: x ? "Wait for the current task on this adapter to finish." : "The adapter is offline." }) : V })
    }
  );
}, pr = (e) => e && e.replace(/^v/, ""), Ri = ({ nodeId: e, onClose: t }) => {
  const r = Ve(e), n = N((m) => m.hass), o = N((m) => m.flashNode), i = N((m) => m.setActiveModal), s = et(r?.brand), [l, c] = C(null);
  if (!r) return null;
  const d = pr(r.installed_version), h = r.is_online !== !1, f = r.ota_in_progress || !!r.action_in_progress;
  return /* @__PURE__ */ a(
    te,
    {
      open: !0,
      onOpenChange: (m) => !m && t(),
      size: "md",
      icon: /* @__PURE__ */ a(na, { className: "h-5 w-5" }),
      title: "Version history",
      subtitle: s ? `${s.brand_name} firmware for ${r.name}` : r.name,
      footer: /* @__PURE__ */ a(A, { variant: "ghost", onClick: t, children: "Close" }),
      children: !s || s.history.length === 0 ? /* @__PURE__ */ a("p", { className: "py-6 text-center text-sm text-ha-muted", children: "No versions published for this AC brand." }) : /* @__PURE__ */ a("ul", { className: "divide-y divide-ha-divider", children: s.history.map((m) => {
        const u = pr(m.version) === d, p = He(m.published_at, n, { withDatePrefix: !0 });
        return /* @__PURE__ */ a("li", { className: "py-3 flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ a("div", { className: "min-w-0", children: [
            /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: [
              m.version,
              /* @__PURE__ */ a("span", { className: "text-ha-muted font-normal", children: [
                " ",
                "· ",
                Te[m.channel] ?? m.channel
              ] })
            ] }),
            p && /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted", children: p })
          ] }),
          /* @__PURE__ */ a("div", { className: "flex items-center gap-2 shrink-0", children: [
            /* @__PURE__ */ a(
              A,
              {
                variant: "ghost",
                size: "sm",
                className: "text-ha-primary",
                onClick: () => i("changelog", r, m.version),
                children: "Notes"
              }
            ),
            u ? /* @__PURE__ */ a("span", { className: "text-xs text-ha-muted px-2", children: "Installed" }) : l === m.version ? /* @__PURE__ */ a(
              A,
              {
                size: "sm",
                disabled: !h || f,
                onClick: async () => {
                  await o(r, s.key, m.version), t();
                },
                children: "Confirm install"
              }
            ) : /* @__PURE__ */ a(
              A,
              {
                variant: "outline",
                size: "sm",
                disabled: !h || f,
                className: y(!h && "opacity-50"),
                onClick: () => c(m.version),
                children: "Install"
              }
            )
          ] })
        ] }, m.version);
      }) })
    }
  );
}, Oi = ({ onClose: e }) => {
  const t = N((i) => i.fleetNodes), r = N((i) => i.catalog), n = N((i) => i.updateAll), o = J(() => At(t), [t]);
  return /* @__PURE__ */ a(
    te,
    {
      open: !0,
      onOpenChange: (i) => !i && e(),
      size: "md",
      icon: /* @__PURE__ */ a(Io, { className: "h-5 w-5" }),
      title: `Update ${o.length} ${o.length === 1 ? "adapter" : "adapters"}?`,
      subtitle: "Each adapter installs the latest firmware for its own AC brand. Keep the indoor units powered.",
      footer: /* @__PURE__ */ a("div", { className: "flex justify-end gap-2 w-full", children: [
        /* @__PURE__ */ a(A, { variant: "ghost", onClick: e, children: "Cancel" }),
        /* @__PURE__ */ a(
          A,
          {
            disabled: o.length === 0,
            onClick: () => {
              n(), e();
            },
            children: "Update"
          }
        )
      ] }),
      children: /* @__PURE__ */ a("ul", { className: "divide-y divide-ha-divider", children: o.map((i) => {
        const s = r?.brands.find((l) => l.key === i.brand);
        return /* @__PURE__ */ a("li", { className: "py-2.5 flex items-center justify-between gap-3 text-sm", children: [
          /* @__PURE__ */ a("div", { className: "min-w-0", children: [
            /* @__PURE__ */ a("p", { className: "font-medium truncate", children: i.name }),
            /* @__PURE__ */ a("p", { className: "text-ha-muted truncate", children: s?.brand_name ?? i.brand })
          ] }),
          /* @__PURE__ */ a("div", { className: "text-right shrink-0", children: [
            /* @__PURE__ */ a("p", { children: [
              i.update?.from_version ?? "—",
              " → ",
              i.update?.to_version
            ] }),
            i.update?.channel && /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted", children: Te[i.update.channel] ?? i.update.channel })
          ] })
        ] }, i.node_id);
      }) })
    }
  );
}, Fi = () => {
  const e = N((b) => b.activeModal), t = N((b) => b.setActiveModal), r = N((b) => b.restartNode), n = N((b) => b.rollbackNode), o = N((b) => b.getReleaseNotes), [i, s] = C(!1), [l, c] = C(null), d = e.node, h = e.type !== null && d !== null, f = e.targetVersion || d?.update?.to_version || d?.installed_version || void 0, m = J(() => l ? wt(l) : "", [l]);
  G(() => {
    if (e.type === "changelog" && d) {
      s(!0);
      const b = e.targetVersion || d.update?.to_version || d.installed_version || "", _ = d.brand || "";
      b && _ ? o(b, _).then((k) => {
        c(
          k || "No release notes available for this version."
        );
      }).finally(() => s(!1)) : (c("No release notes available for unassigned brand."), s(!1));
    } else
      c(null);
  }, [
    e.type,
    e.targetVersion,
    d,
    o
  ]);
  const u = () => {
    t(null);
  };
  if (e.type === "update_all")
    return /* @__PURE__ */ a(Oi, { onClose: u });
  if (!h || !d) return null;
  if (e.type === "change_ac")
    return /* @__PURE__ */ a($i, { nodeId: d.node_id, onClose: u });
  if (e.type === "recipe")
    return /* @__PURE__ */ a(Ei, { nodeId: d.node_id, onClose: u });
  if (e.type === "version_history")
    return /* @__PURE__ */ a(Ri, { nodeId: d.node_id, onClose: u });
  const p = e.type === "restart" || e.type === "rollback", g = e.type === "rollback";
  return /* @__PURE__ */ a(E, { children: [
    p && /* @__PURE__ */ a(
      hi,
      {
        open: !0,
        onClose: u,
        icon: g ? /* @__PURE__ */ a(Me, { className: "h-5 w-5" }) : /* @__PURE__ */ a($t, { className: "h-5 w-5" }),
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
      te,
      {
        open: !0,
        onOpenChange: u,
        size: "lg",
        icon: /* @__PURE__ */ a(Mt, { className: "h-5 w-5 text-info" }),
        title: "What's new",
        badge: f ? /* @__PURE__ */ a("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-info/15 text-info border border-info/30 font-medium", children: f }) : void 0,
        subtitle: "Release notes for this firmware version.",
        footer: /* @__PURE__ */ a(
          A,
          {
            variant: "outline",
            size: "sm",
            onClick: u,
            className: "text-xs border-ha-border bg-ha-card text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle",
            children: "Close"
          }
        ),
        children: /* @__PURE__ */ a("div", { className: "prose-ha p-3 sm:p-4 rounded-lg bg-ha-bg border border-ha-border select-text shadow-inner", children: i ? /* @__PURE__ */ a("div", { className: "flex items-center justify-center p-8 gap-2 text-ha-muted", children: [
          /* @__PURE__ */ a(Q, { className: "h-4 w-4 animate-spin text-info" }),
          /* @__PURE__ */ a("span", { children: "Loading release notes..." })
        ] }) : l ? /* @__PURE__ */ a("div", { dangerouslySetInnerHTML: { __html: m } }) : /* @__PURE__ */ a("span", { className: "text-ha-muted italic", children: "No release notes available for this version." }) })
      }
    ),
    /* @__PURE__ */ a(
      _i,
      {
        open: e.type === "manual_ota",
        onClose: u,
        node: d
      }
    ),
    /* @__PURE__ */ a(
      Ai,
      {
        open: e.type === "settings",
        onClose: u,
        node: d
      }
    )
  ] });
}, fr = {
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
}, ze = /(?:\u001b\[|(?<=\s|^|\(|\[)\[)(\d{1,2}(?:;\d{1,2})*)m/g;
function gr(e) {
  return e ? e.replace(ze, "") : "";
}
function zi(e, t = "text-ha-text") {
  if (!e) return [];
  if (!e.includes("m") || !/\[\d/.test(e))
    return [{ text: e, className: t }];
  const r = [];
  let n = t, o = !1, i = 0;
  ze.lastIndex = 0;
  let s;
  for (; (s = ze.exec(e)) !== null; ) {
    const l = e.slice(i, s.index);
    l.length > 0 && r.push({
      text: l,
      className: n + (o ? " font-bold" : "")
    });
    const d = s[1].split(";").map((h) => parseInt(h, 10));
    for (const h of d)
      h === 0 ? (n = t, o = !1) : h === 1 ? o = !0 : h === 2 ? n = "text-ha-muted" : fr[h] && (n = fr[h]);
    i = ze.lastIndex;
  }
  return i < e.length && r.push({
    text: e.slice(i),
    className: n + (o ? " font-bold" : "")
  }), r.length > 0 ? r : [{ text: e, className: t }];
}
function Ii(e = /* @__PURE__ */ new Date()) {
  const t = (r, n = 2) => String(r).padStart(n, "0");
  return `${t(e.getHours())}:${t(e.getMinutes())}:${t(e.getSeconds())}.${t(e.getMilliseconds(), 3)}`;
}
function Bi(e, t) {
  const r = N((V) => V.subscribeTerminal), n = N((V) => V.sendTerminalData), [o, i] = C([]), [s, l] = C("connecting"), [c, d] = C(""), [h, f] = C(!1), [m, u] = C(!1), [p, g] = C(""), [b, _] = C([]), [k, w] = C(-1), [S, x] = C(!1), v = e?.entry_id;
  G(() => {
    if (!v) return;
    i([]), l("connecting"), d(""), f(!1);
    let V, L = !0;
    return r(
      v,
      (W) => {
        L && i(($) => [...$.slice(-499), W]);
      },
      (W) => {
        L && i(W);
      },
      (W, $) => {
        L && (l(W), $ && d($));
      }
    ).then((W) => {
      L ? V = W : W();
    }), () => {
      L = !1, V && V();
    };
  }, [t, v, r]);
  const M = K(() => {
    i([]);
  }, []), R = K(
    (V, L = !1) => {
      if (V.length === 0) return;
      const W = V.map(($) => {
        const Z = gr($.text);
        return L ? `[${$.timestamp}] ${Z}` : Z;
      }).join(`
`);
      navigator.clipboard.writeText(W), u(!0), setTimeout(() => u(!1), 2e3);
    },
    []
  ), T = K(() => {
    if (o.length === 0) return;
    const L = o.map(
      (Ot) => `[${Ot.timestamp}] ${gr(Ot.text)}`
    ).join(`
`), W = new Blob([L], { type: "text/plain;charset=utf-8" }), $ = URL.createObjectURL(W), Z = document.createElement("a");
    Z.href = $;
    const pe = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-").slice(0, 19), Aa = e?.clean_mac || e?.name || "openhvac";
    Z.download = `diag_${Aa}_${pe}.log`, document.body.appendChild(Z), Z.click(), document.body.removeChild(Z), URL.revokeObjectURL($);
  }, [o, e]), D = K(
    async (V) => {
      const L = (V ?? p).trim();
      if (!(!L || !e || S)) {
        x(!0);
        try {
          const W = Ii();
          i(($) => [
            ...$.slice(-499),
            { timestamp: W, text: `> ${L}`, level: "tx" }
          ]), _(($) => [...$.slice(-49), L]), w(-1), await n(e.entry_id, L), V || g("");
        } finally {
          x(!1);
        }
      }
    },
    [p, e, S, n]
  ), O = K(
    (V) => {
      if (V.key === "ArrowUp") {
        if (V.preventDefault(), b.length === 0) return;
        const L = k === -1 ? b.length - 1 : Math.max(0, k - 1);
        w(L), g(b[L]);
      } else if (V.key === "ArrowDown") {
        if (V.preventDefault(), k === -1) return;
        const L = k + 1;
        L >= b.length ? (w(-1), g("")) : (w(L), g(b[L]));
      }
    },
    [b, k]
  );
  return {
    lines: o,
    connectionState: s,
    statusDetail: c,
    isPaused: h,
    setIsPaused: f,
    copied: m,
    commandInput: p,
    setCommandInput: g,
    isSending: S,
    handleClear: M,
    handleCopyLogs: R,
    handleExportLogs: T,
    handleSendCommand: D,
    handleInputKeyDown: O
  };
}
function ji(e) {
  const [t, r] = C(""), [n, o] = C("all"), i = J(() => {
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
    setActiveFilter: o,
    filteredLines: i,
    resetFilters: () => {
      r(""), o("all");
    }
  };
}
function Ui({
  dependency: e,
  isPaused: t = !1,
  initialAutoScroll: r = !0
}) {
  const [n, o] = C(r), i = X(null), s = X(null), l = K(() => {
    const m = i.current;
    m && (m.scrollTop = m.scrollHeight, requestAnimationFrame(() => {
      i.current && (i.current.scrollTop = i.current.scrollHeight);
    }));
  }, []);
  G(() => {
    n && !t && l();
  }, [e, n, t, l]);
  const c = K((m) => {
    const u = i.current;
    if (u) {
      if (m.deltaY < 0)
        o(!1);
      else if (m.deltaY > 0) {
        const { scrollTop: p, scrollHeight: g, clientHeight: b } = u;
        g - Math.ceil(p) - b <= 25 && o(!0);
      }
    }
  }, []), d = K((m) => {
    m.touches.length > 0 && (s.current = m.touches[0].clientY);
  }, []), h = K((m) => {
    const u = i.current;
    if (!u || s.current === null || m.touches.length === 0) return;
    const p = m.touches[0].clientY, g = s.current - p;
    if (g < -10)
      o(!1);
    else if (g > 10) {
      const { scrollTop: b, scrollHeight: _, clientHeight: k } = u;
      _ - Math.ceil(b) - k <= 25 && o(!0);
    }
  }, []), f = K(() => {
    o((m) => {
      const u = !m;
      return u && l(), u;
    });
  }, [l]);
  return {
    scrollContainerRef: i,
    autoScroll: n,
    setAutoScroll: o,
    scrollToBottom: l,
    handleWheel: c,
    handleTouchStart: d,
    handleTouchMove: h,
    toggleAutoScroll: f
  };
}
const Wi = ({
  connectionState: e,
  statusDetail: t,
  isPaused: r,
  onTogglePause: n,
  autoScroll: o,
  onToggleAutoScroll: i,
  wrapLines: s,
  onToggleWrap: l,
  showHaTimestamp: c,
  onToggleHaTimestamp: d,
  copied: h,
  onCopyLogs: f,
  hasLines: m,
  onExportLogs: u,
  onClear: p,
  isMaximized: g,
  onToggleMaximize: b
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
      /* @__PURE__ */ a(Q, { className: "h-3 w-3 animate-spin text-warn" }),
      /* @__PURE__ */ a("span", { className: "text-warn capitalize text-xs sm:text-xs", children: [
        e,
        "..."
      ] })
    ] }),
    e === "disconnected" && /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ a(rr, { className: "h-2 w-2 text-ha-muted" }),
      /* @__PURE__ */ a("span", { className: "text-ha-muted text-xs sm:text-xs", children: "Disconnected" })
    ] }),
    e === "error" && /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ a(rr, { className: "h-2 w-2 text-fault" }),
      /* @__PURE__ */ a("span", { className: "text-fault text-xs sm:text-xs", title: t, children: "Error" })
    ] })
  ] }),
  /* @__PURE__ */ a(
    A,
    {
      variant: "outline",
      size: "sm",
      onClick: i,
      className: y(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border flex items-center gap-1 transition-colors",
        o ? "bg-info/15 text-info border-info/40 shadow-xs" : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-card-subtle hover:text-ha-text"
      ),
      title: o ? "Following newest lines (click to lock position)" : "Follow OFF (click to auto-scroll to newest lines)",
      children: [
        /* @__PURE__ */ a(ta, { className: y("h-3.5 w-3.5", o && "animate-pulse") }),
        /* @__PURE__ */ a("span", { className: "hidden sm:inline font-medium", children: o ? "Follow ON" : "Follow OFF" })
      ]
    }
  ),
  /* @__PURE__ */ a(
    A,
    {
      variant: "outline",
      size: "sm",
      onClick: n,
      className: y(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1",
        r ? "bg-warn/15 text-warn border-warn/30" : "bg-ha-card text-ha-text hover:bg-ha-card-subtle"
      ),
      title: r ? "Resume stream" : "Freeze stream for inspection",
      children: [
        r ? /* @__PURE__ */ a(Xo, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ a(qo, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { className: "hidden md:inline", children: r ? "Resume" : "Pause" })
      ]
    }
  ),
  /* @__PURE__ */ a(
    A,
    {
      variant: "outline",
      size: "sm",
      onClick: l,
      className: y(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1",
        s ? "bg-ha-card-subtle text-info border-info/30" : "bg-ha-card text-ha-muted hover:bg-ha-card-subtle hover:text-ha-text"
      ),
      title: "Toggle word wrap (keep disabled for aligned tables and hex frames)",
      children: [
        /* @__PURE__ */ a(li, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { className: "hidden md:inline", children: s ? "Wrap ON" : "No Wrap" })
      ]
    }
  ),
  /* @__PURE__ */ a(
    A,
    {
      variant: "outline",
      size: "sm",
      onClick: d,
      className: y(
        "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1",
        c ? "bg-ha-card-subtle text-info border-info/30" : "bg-ha-card text-ha-muted hover:bg-ha-card-subtle hover:text-ha-text"
      ),
      title: "Toggle Home Assistant arrival timestamps",
      children: [
        /* @__PURE__ */ a(ra, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { className: "hidden lg:inline", children: c ? "HA Time ON" : "HA Time OFF" })
      ]
    }
  ),
  /* @__PURE__ */ a(
    A,
    {
      variant: "outline",
      size: "sm",
      onClick: f,
      disabled: !m,
      className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1",
      title: "Copy clean logs (ANSI escape codes stripped)",
      children: h ? /* @__PURE__ */ a(E, { children: [
        /* @__PURE__ */ a(ne, { className: "h-3.5 w-3.5 text-ok" }),
        /* @__PURE__ */ a("span", { className: "text-ok hidden sm:inline", children: "Copied" })
      ] }) : /* @__PURE__ */ a(E, { children: [
        /* @__PURE__ */ a(Vt, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: "Copy" })
      ] })
    }
  ),
  /* @__PURE__ */ a(
    A,
    {
      variant: "outline",
      size: "sm",
      onClick: u,
      disabled: !m,
      className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1",
      title: "Download full log session file",
      children: [
        /* @__PURE__ */ a(Uo, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { className: "hidden md:inline", children: "Export" })
      ]
    }
  ),
  /* @__PURE__ */ a(
    A,
    {
      variant: "outline",
      size: "sm",
      onClick: p,
      disabled: !m,
      className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1",
      title: "Clear terminal buffer",
      children: [
        /* @__PURE__ */ a(oi, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: "Clear" })
      ]
    }
  ),
  b && /* @__PURE__ */ a(
    A,
    {
      variant: "outline",
      size: "sm",
      onClick: b,
      className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1",
      title: g ? "Restore default window" : "Expand to fullscreen",
      children: g ? /* @__PURE__ */ a(Ko, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ a(Yo, { className: "h-3.5 w-3.5" })
    }
  )
] }), Zi = ({
  totalCount: e,
  activeFilter: t,
  onFilterChange: r,
  searchQuery: n,
  onSearchChange: o
}) => /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center justify-between gap-2 px-1", children: [
  /* @__PURE__ */ a("div", { className: "flex items-center gap-1 text-xs", children: [
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        onClick: () => r("all"),
        className: y(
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
        className: y(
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
        className: y(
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
        className: y(
          "px-2 py-0.5 rounded text-xs font-medium transition-colors",
          t === "system" ? "bg-info/20 text-info border border-info/40" : "bg-ha-card-subtle text-ha-muted hover:text-info hover:bg-ha-border"
        ),
        children: "System"
      }
    )
  ] }),
  /* @__PURE__ */ a("div", { className: "relative min-w-[140px] sm:min-w-[200px]", children: [
    /* @__PURE__ */ a(Tt, { className: "absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-ha-muted pointer-events-none" }),
    /* @__PURE__ */ a(
      "input",
      {
        type: "text",
        value: n,
        onChange: (i) => o(i.target.value),
        placeholder: "Search stream...",
        className: "w-full pl-7 pr-6 py-1 bg-ha-card-subtle border border-ha-border rounded text-xs font-terminal text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-ha-primary"
      }
    ),
    n && /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        onClick: () => o(""),
        className: "absolute right-1.5 top-1/2 -translate-y-1/2 text-ha-muted hover:text-ha-text",
        children: /* @__PURE__ */ a(Dt, { className: "h-3 w-3" })
      }
    )
  ] })
] }), Na = Oe.memo(
  ({ line: e, wrapLines: t, showHaTimestamp: r }) => {
    let n = "text-ha-text";
    e.level === "rx" ? n = "text-ok" : e.level === "tx" ? n = "text-info" : e.level === "error" ? n = "text-fault font-semibold" : e.level === "warn" ? n = "text-warn" : e.level === "system" && (n = "text-info");
    const o = zi(e.text, n);
    return /* @__PURE__ */ a(
      "div",
      {
        className: y(
          "flex items-start gap-2 py-0.25 hover:bg-ha-card-subtle rounded px-1 group",
          t ? "whitespace-pre-wrap break-words" : "whitespace-pre"
        ),
        children: [
          r && /* @__PURE__ */ a("span", { className: "text-ha-muted/50 select-none shrink-0 font-terminal text-xs leading-tight pt-0.5", children: e.timestamp }),
          /* @__PURE__ */ a("div", { className: "flex-1 font-terminal text-[11.5px] sm:text-[12px] leading-tight tracking-tight", children: o.map((i, s) => /* @__PURE__ */ a("span", { className: i.className, children: i.text }, s)) })
        ]
      }
    );
  }
);
Na.displayName = "TerminalLineRow";
const Yi = ({
  scrollRef: e,
  onWheel: t,
  onTouchStart: r,
  onTouchMove: n,
  lines: o,
  connectionState: i,
  host: s,
  port: l = 8888,
  isMaximized: c,
  fill: d = !1,
  wrapLines: h,
  showHaTimestamp: f,
  hasFilterActive: m,
  onResetFilters: u
}) => /* @__PURE__ */ a(
  "div",
  {
    ref: e,
    onWheel: t,
    onTouchStart: r,
    onTouchMove: n,
    className: y(
      "flex-1 overflow-auto rounded-lg p-2.5 sm:p-3 font-terminal text-xs select-text shadow-2xl border border-ha-border/80",
      "bg-[#070a11] text-slate-100",
      d ? "min-h-0 h-full" : c ? "min-h-[380px] max-h-none h-full" : "min-h-[260px] sm:min-h-[360px] max-h-[50vh] sm:max-h-[56vh]"
    ),
    children: o.length === 0 ? /* @__PURE__ */ a("div", { className: "h-full flex flex-col items-center justify-center text-ha-muted py-12 sm:py-16", children: i === "connecting" ? /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ a(Q, { className: "h-6 w-6 animate-spin text-warn mb-2" }),
      /* @__PURE__ */ a("p", { className: "font-terminal text-xs", children: [
        "Connecting to ",
        s,
        ":",
        l,
        "..."
      ] }),
      /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted/70 mt-1", children: "Opening raw TCP diagnostic stream socket on demand" })
    ] }) : m ? /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ a(Tt, { className: "h-7 w-7 text-ha-muted/60 mb-2" }),
      /* @__PURE__ */ a("p", { className: "font-terminal text-xs", children: "No matching log lines found" }),
      /* @__PURE__ */ a(
        "button",
        {
          type: "button",
          onClick: u,
          className: "mt-2 text-xs text-info hover:underline",
          children: "Reset filters"
        }
      )
    ] }) : /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ a(Qe, { className: "h-8 w-8 text-ha-muted/70 mb-2" }),
      /* @__PURE__ */ a("p", { className: "font-terminal text-xs", children: "Stream connected. Awaiting HVAC frames or telemetry..." })
    ] }) }) : /* @__PURE__ */ a("div", { className: "space-y-0.5", children: o.map((p, g) => /* @__PURE__ */ a(
      Na,
      {
        line: p,
        wrapLines: h,
        showHaTimestamp: f
      },
      g
    )) })
  }
), Ki = ({
  filteredCount: e,
  totalCount: t,
  isPaused: r,
  autoScroll: n,
  onToggleAutoScroll: o,
  port: i = 8888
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
      i
    ] }),
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        onClick: o,
        className: y(
          "hover:underline flex items-center gap-1",
          n ? "text-info" : "text-ha-muted"
        ),
        children: [
          /* @__PURE__ */ a(ta, { className: "h-3 w-3" }),
          /* @__PURE__ */ a("span", { children: n ? "Follow ON" : "Follow OFF" })
        ]
      }
    )
  ] })
] }), Gi = ({
  commandInput: e,
  onCommandInputChange: t,
  onKeyDown: r,
  onSendCommand: n,
  isConnected: o,
  isSending: i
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
              disabled: !o || i,
              className: "w-full pl-7 pr-3 py-2 bg-ha-bg border border-ha-border rounded-lg text-xs font-terminal text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-ha-primary focus:ring-1 focus:ring-ha-primary/30 disabled:opacity-50"
            }
          )
        ] }),
        /* @__PURE__ */ a(
          A,
          {
            type: "submit",
            size: "sm",
            disabled: !o || !e.trim() || i,
            className: "h-9 px-3 sm:px-4 bg-ok hover:bg-ok text-white text-xs font-medium rounded-lg shrink-0 flex items-center gap-1.5",
            children: [
              i ? /* @__PURE__ */ a(Q, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ a(ri, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: "Send" })
            ]
          }
        )
      ]
    }
  )
] }), Ca = ({
  node: e,
  isMaximized: t = !1,
  onToggleMaximize: r,
  fill: n = !1,
  className: o
}) => {
  const i = Bi(e, !0), { searchQuery: s, setSearchQuery: l, activeFilter: c, setActiveFilter: d, filteredLines: h, resetFilters: f } = ji(i.lines), [m, u] = C(!1), [p, g] = C(!1), b = Ui({
    dependency: h.length,
    isPaused: i.isPaused,
    initialAutoScroll: !0
  });
  return /* @__PURE__ */ a("div", { className: y("flex flex-col gap-2 min-h-0", n && "h-full", o), children: [
    /* @__PURE__ */ a(
      Wi,
      {
        connectionState: i.connectionState,
        statusDetail: i.statusDetail,
        isPaused: i.isPaused,
        onTogglePause: () => i.setIsPaused((_) => !_),
        autoScroll: b.autoScroll,
        onToggleAutoScroll: b.toggleAutoScroll,
        wrapLines: m,
        onToggleWrap: () => u((_) => !_),
        showHaTimestamp: p,
        onToggleHaTimestamp: () => g((_) => !_),
        copied: i.copied,
        onCopyLogs: () => i.handleCopyLogs(h, p),
        hasLines: h.length > 0,
        onExportLogs: i.handleExportLogs,
        onClear: i.handleClear,
        isMaximized: t,
        onToggleMaximize: r
      }
    ),
    /* @__PURE__ */ a(
      Zi,
      {
        totalCount: i.lines.length,
        activeFilter: c,
        onFilterChange: d,
        searchQuery: s,
        onSearchChange: l
      }
    ),
    /* @__PURE__ */ a("div", { className: y("flex flex-col", n ? "flex-1 min-h-0" : "flex-1"), children: /* @__PURE__ */ a(
      Yi,
      {
        scrollRef: b.scrollContainerRef,
        onWheel: b.handleWheel,
        onTouchStart: b.handleTouchStart,
        onTouchMove: b.handleTouchMove,
        lines: h,
        connectionState: i.connectionState,
        host: e.host,
        port: e.diag_port,
        isMaximized: t,
        fill: n,
        wrapLines: m,
        showHaTimestamp: p,
        hasFilterActive: s !== "" || c !== "all",
        onResetFilters: f
      }
    ) }),
    /* @__PURE__ */ a(
      Ki,
      {
        filteredCount: h.length,
        totalCount: i.lines.length,
        isPaused: i.isPaused,
        autoScroll: b.autoScroll,
        onToggleAutoScroll: b.toggleAutoScroll,
        port: e.diag_port
      }
    ),
    /* @__PURE__ */ a(
      Gi,
      {
        commandInput: i.commandInput,
        onCommandInputChange: i.setCommandInput,
        onKeyDown: i.handleInputKeyDown,
        onSendCommand: i.handleSendCommand,
        isConnected: i.connectionState === "connected",
        isSending: i.isSending
      }
    )
  ] });
}, qi = () => {
  const e = N((i) => i.activeModal), t = N((i) => i.setActiveModal), [r, n] = C(!1), o = e.type === "terminal" ? e.node : null;
  return o ? /* @__PURE__ */ a(
    te,
    {
      open: !0,
      onOpenChange: () => t(null),
      size: r ? "full" : "xl",
      bodyClassName: "overflow-hidden flex flex-col flex-1 min-h-0",
      className: y(
        "flex flex-col transition-all duration-150 ease-out",
        r ? "max-w-[96vw] sm:max-w-[96vw] w-[96vw] h-[92vh] sm:h-[94vh] max-h-[96vh] p-3 sm:p-5" : "max-h-[88vh]"
      ),
      icon: /* @__PURE__ */ a(Qe, { className: "h-5 w-5" }),
      iconClassName: "bg-ok/10 text-ok border-ok/20",
      title: /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ a("span", { children: "Diagnostic Console" }),
        /* @__PURE__ */ a("span", { className: "font-mono text-xs font-normal text-ha-muted hidden sm:inline", children: [
          "(",
          o.name || "OpenHVAC",
          " • ",
          o.host,
          ":",
          o.diag_port || 8888,
          ")"
        ] })
      ] }),
      subtitle: "Raw TCP diagnostic stream, RS-485/UART bus sniffer & silicon health monitor",
      children: /* @__PURE__ */ a(
        Ca,
        {
          node: o,
          isMaximized: r,
          onToggleMaximize: () => n((i) => !i),
          fill: r
        }
      )
    }
  ) : null;
}, Xi = {
  ok: "bg-ok/10 text-ok",
  info: "bg-info/10 text-info",
  warn: "bg-warn/15 text-warn",
  fault: "bg-fault/10 text-fault",
  muted: "bg-ha-card-subtle text-ha-muted"
}, La = ({
  health: e,
  label: t,
  className: r,
  dot: n = !0
}) => {
  const { label: o, tone: i } = me[e] ?? me.offline, s = t ?? o, l = e === "updating" || e === "verifying" || e === "maintenance";
  return /* @__PURE__ */ a(
    "span",
    {
      className: y(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
        Xi[i],
        r
      ),
      children: [
        n && /* @__PURE__ */ a("span", { className: y("h-2 w-2 rounded-full bg-current", l && "animate-pulse"), "aria-hidden": !0 }),
        s
      ]
    }
  );
}, Qi = ({
  items: e,
  label: t = "More actions",
  className: r
}) => {
  const [n, o] = C(!1), i = X(null);
  return G(() => {
    if (!n) return;
    const s = (c) => {
      const d = c.composedPath();
      i.current && !d.includes(i.current) && o(!1);
    }, l = (c) => {
      c.key === "Escape" && o(!1);
    };
    return window.addEventListener("pointerdown", s, !0), window.addEventListener("keydown", l), () => {
      window.removeEventListener("pointerdown", s, !0), window.removeEventListener("keydown", l);
    };
  }, [n]), /* @__PURE__ */ a("div", { ref: i, className: y("relative", r), children: [
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        "aria-label": t,
        title: t,
        "aria-haspopup": "menu",
        "aria-expanded": n,
        onClick: (s) => {
          s.stopPropagation(), o((l) => !l);
        },
        className: "allow-offline h-9 w-9 rounded-full flex items-center justify-center text-ha-muted hover:bg-ha-card-subtle hover:text-ha-text transition-colors",
        children: /* @__PURE__ */ a(Go, { className: "h-5 w-5" })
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
                l.stopPropagation(), o(!1), s.onSelect();
              },
              className: y(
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
}, z = (e) => {
  if (e == null || e === "") return null;
  const t = typeof e == "number" ? e : parseFloat(String(e));
  return Number.isFinite(t) ? t : null;
}, U = (e) => {
  if (e == null) return null;
  const t = String(e).trim();
  return t && t !== "unknown" && t !== "None" ? t : null;
}, re = (...e) => {
  const t = e.filter(Boolean);
  return t.length ? t.join(" · ") : null;
}, Ji = ["", "Weak", "Fair", "Good", "Excellent"], es = {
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
function ts(e) {
  return e.is_online === !1 || e.telemetry_state === "off" ? "Paused" : typeof e.effective_interval_s == "number" && e.effective_interval_s > 0 ? `Every ${e.effective_interval_s.toFixed(1)} s${e.is_focused ? " (live)" : ""}` : null;
}
function rs(e, t) {
  const r = e.advanced_telemetry || {}, n = e.is_online !== !1, o = e.recipe?.active ?? null, i = z(r.wifi_rssi ?? r.initial_rssi), s = Gr(i), l = He(e.last_seen, t, {
    withRelative: !0,
    fallback: e.last_seen_formatted ?? null
  }), c = String(r.bus_status || e.bus_status || "").toLowerCase(), d = es[c] ?? (c ? { label: c.replace(/_/g, " ") } : null), h = z(r.framing_errors), f = z(r.parity_errors), m = z(r.fifo_overflows), u = z(r.break_detects), p = [h, f, m, u].reduce((Z, pe) => Z + (pe ?? 0), 0), g = [h, f, m, u].some((Z) => Z !== null), b = re(U(r.hvac_integration), U(r.hvac_lib_version)), _ = z(r.supply_voltage), k = r.power_fault === !0, w = z(r.brownouts), S = z(r.v_cold_mv), x = z(r.v_post_rf_mv), v = z(r.voltage_dip_mv), M = z(r.peak_noise_mv), R = z(r.free_heap_kb), T = z(r.min_heap_kb), D = z(r.free_block_kb), O = z(r.heap_frag_pct), V = z(r.unstable_boots), L = z(r.internal_temp_c), W = r.identity_status === "genuine_calibrated" || r.identity_status === "genuine_signed", $ = U(e.board_rev) ?? (U(r.board_rev) ? `Rev ${U(r.board_rev)}` : null);
  return [
    {
      key: "connection",
      title: "Connection",
      fields: [
        { key: "status", label: "Status", value: n ? re("Online", l && `updated ${l}`) : re("Offline", l && `last seen ${l}`), tone: n ? void 0 : "warn" },
        {
          key: "wifi",
          label: "Wi‑Fi",
          value: s.raw ? `${Ji[s.bars]} (${s.raw})` : null,
          tone: s.bars === 1 ? "warn" : void 0,
          hint: s.bars === 1 ? "Weak signal can delay commands. Consider moving the access point closer." : void 0
        },
        { key: "ip", label: "IP address", value: U(e.host), code: !0 },
        { key: "uptime", label: "Running for", value: Kr(z(r.uptime_s)) },
        { key: "refresh", label: "Refresh rate", value: ts(e), advanced: !0 },
        { key: "ports", label: "Ports", value: re(`API ${e.api_port ?? "—"}`, `OTA ${e.ota_port}`, e.diag_port ? `Terminal ${e.diag_port}` : null), advanced: !0 }
      ]
    },
    {
      key: "bus",
      title: "AC connection",
      fields: [
        { key: "link", label: "Link", value: d?.label ?? null, tone: d?.tone, hint: d?.hint },
        {
          key: "errors",
          label: "Transmission errors",
          value: g ? p === 0 ? "None" : `${p}` : null,
          tone: p > 0 ? "warn" : void 0,
          hint: p > 0 ? re(
            h ? `${h} framing` : null,
            f ? `${f} parity` : null,
            m ? `${m} overflow` : null,
            u ? `${u} line breaks` : null
          ) ?? void 0 : void 0
        },
        { key: "latency", label: "Response time", value: z(r.latency_ms) !== null ? `${z(r.latency_ms)} ms` : null },
        {
          key: "recipe",
          label: "Connection profile",
          // Firmware reports the recipe id in `recipe` (LAYERED builds) or `driver` (older builds).
          value: Rt(e.recipe) ?? U(r.recipe) ?? U(r.driver)
        },
        { key: "inversion", label: "Line inversion", value: o ? _e(o.uart) : null, advanced: !0 },
        {
          key: "format",
          label: "Data format",
          value: o ? Ze(o.uart) : z(r.baud) !== null ? `${z(r.baud)} baud` : null,
          advanced: !0
        },
        { key: "library", label: "Protocol library", value: b, advanced: !0 },
        { key: "noise", label: "Peak line noise", value: M !== null ? `${M} mV` : null, advanced: !0 }
      ]
    },
    {
      key: "power",
      title: "Power",
      fields: [
        {
          key: "supply",
          label: "Supply voltage",
          value: _ !== null ? `${_.toFixed(2)} V` : null,
          tone: k ? "fault" : void 0,
          hint: k ? "Out of range. Check the cable and connector." : void 0
        },
        {
          key: "brownouts",
          label: "Brownouts",
          value: w !== null ? String(w) : null,
          tone: w && w > 0 ? "warn" : void 0,
          hint: w && w > 0 ? "The supply dipped low enough to reset the adapter." : void 0
        },
        { key: "cold", label: "Voltage at power-on", value: S !== null ? `${(S / 1e3).toFixed(2)} V` : null, advanced: !0 },
        { key: "post_rf", label: "Voltage with Wi‑Fi on", value: x !== null ? `${(x / 1e3).toFixed(2)} V` : null, advanced: !0 },
        { key: "dip", label: "Largest dip under load", value: v !== null ? `${v} mV` : null, tone: v !== null && v > 300 ? "warn" : void 0, advanced: !0 },
        { key: "divider", label: "ADC divider", value: U(r.adc_divider), advanced: !0 },
        { key: "power_status", label: "Power status", value: U(r.power_status)?.replace(/_/g, " ") ?? null, advanced: !0 }
      ]
    },
    {
      key: "firmware",
      title: "Firmware",
      fields: [
        { key: "version", label: "Version", value: re(U(e.installed_version), e.track === "prerelease" ? "Early access" : e.track === "stable" ? "Stable" : null) },
        { key: "slot", label: "Running partition", value: U(r.running_slot) ?? U(e.active_slot), code: !0 },
        { key: "commit", label: "Commit", value: qr(r.commit) ?? null, code: !0, advanced: !0 },
        { key: "branch", label: "Branch", value: U(r.branch), code: !0, advanced: !0 },
        { key: "built", label: "Built", value: An(r.build_time, t), advanced: !0 },
        { key: "official", label: "Official build", value: typeof r.official_build == "boolean" ? r.official_build ? "Yes" : "No (custom build)" : null, advanced: !0 },
        { key: "rollbacks", label: "Automatic rollbacks", value: z(r.rollback_cnt) !== null ? String(z(r.rollback_cnt)) : null, advanced: !0 }
      ]
    },
    {
      key: "hardware",
      title: "Hardware",
      fields: [
        { key: "board", label: "Board", value: re(U(r.board_name), $) },
        { key: "mac", label: "MAC address", value: U(e.mac), code: !0 },
        { key: "serial", label: "Serial number", value: U(e.serial_number), code: !0 },
        { key: "identity", label: "Authenticity", value: r.identity_status ? W ? "Genuine LinkerLabs hardware" : String(r.identity_status).replace(/_/g, " ") : null, advanced: !0 },
        { key: "sku", label: "Hardware SKU", value: Qr(r.hw_sku, U(r.board_rev)) ?? null, code: !0, advanced: !0 },
        { key: "batch", label: "Manufacturing batch", value: U(r.mfg_batch), code: !0, advanced: !0 },
        { key: "id_source", label: "Identity source", value: Xr(r.identity_source) ?? null, advanced: !0 },
        { key: "temp", label: "Chip temperature", value: L !== null ? `${L.toFixed(1)} °C` : null, tone: L !== null && L > 80 ? "warn" : void 0, advanced: !0 }
      ]
    },
    {
      key: "system",
      title: "System",
      fields: [
        { key: "reset", label: "Last restart reason", value: U(r.reset_reason), advanced: !0 },
        { key: "boots", label: "Boot count", value: z(r.boot_count) !== null ? String(z(r.boot_count)) : null, advanced: !0 },
        { key: "unstable", label: "Crash restarts in a row", value: V !== null ? String(V) : null, tone: V && V > 0 ? "warn" : void 0, advanced: !0 },
        { key: "heap", label: "Free memory", value: re(R !== null ? `${Math.round(R)} KB free` : null, T !== null ? `${Math.round(T)} KB lowest` : null), advanced: !0 },
        { key: "block", label: "Largest free block", value: re(D !== null ? `${Math.round(D)} KB` : null, O !== null ? `${O}% fragmented` : null), advanced: !0 },
        { key: "verbose", label: "Verbose logging", value: e.is_verbose_debug === void 0 ? null : e.is_verbose_debug ? "On" : "Off", advanced: !0 },
        { key: "entry", label: "Config entry ID", value: U(e.entry_id), code: !0, advanced: !0 },
        { key: "node", label: "Node ID", value: U(e.node_id), code: !0, advanced: !0 }
      ]
    }
  ];
}
function as(e) {
  return JSON.stringify(
    {
      node_id: e.node_id,
      entry_id: e.entry_id,
      serial_number: e.serial_number,
      mac: e.mac,
      host: e.host,
      brand: e.brand,
      installed_version: e.installed_version,
      track: e.track,
      health: e.health,
      health_reasons: e.health_reasons,
      presence_state: e.presence_state,
      telemetry_state: e.telemetry_state,
      ota_state: e.ota_state,
      ac_response: e.ac_response,
      advanced_telemetry: e.advanced_telemetry,
      diagnostics: e.diagnostics,
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    },
    null,
    2
  );
}
const ns = ({ value: e }) => {
  const [t, r] = C(!1);
  return /* @__PURE__ */ a(
    "button",
    {
      type: "button",
      title: t ? "Copied" : "Copy",
      "aria-label": `Copy ${e}`,
      onClick: () => {
        navigator.clipboard?.writeText(e), r(!0), setTimeout(() => r(!1), 1500);
      },
      className: "allow-offline shrink-0 p-1 rounded text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle",
      children: t ? /* @__PURE__ */ a(ne, { className: "h-4 w-4 text-ok" }) : /* @__PURE__ */ a(Vt, { className: "h-4 w-4" })
    }
  );
}, os = ({ field: e }) => {
  const t = e.tone === "fault" ? Ht : Me;
  return /* @__PURE__ */ a("div", { className: "flex items-start gap-3 py-2 text-sm", children: [
    /* @__PURE__ */ a("dt", { className: "w-40 shrink-0 text-ha-muted", children: e.label }),
    /* @__PURE__ */ a("dd", { className: "flex-1 min-w-0", children: [
      /* @__PURE__ */ a("div", { className: "flex items-start gap-1.5", children: [
        e.tone && /* @__PURE__ */ a(t, { className: y("h-4 w-4 shrink-0 mt-0.5", e.tone === "fault" ? "text-fault" : "text-warn") }),
        /* @__PURE__ */ a(
          "span",
          {
            className: y(
              "min-w-0 break-words select-text",
              e.code && "font-mono",
              e.value === null && "text-ha-muted",
              e.tone === "fault" && "text-fault",
              e.tone === "warn" && "text-warn"
            ),
            children: e.value ?? "—"
          }
        ),
        e.code && e.value && /* @__PURE__ */ a(ns, { value: e.value })
      ] }),
      e.tone && e.hint && /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted mt-0.5", children: e.hint })
    ] })
  ] });
}, is = ({ node: e }) => {
  const t = N((u) => u.hass), r = N((u) => u.focusNode), n = N((u) => u.probeNode), o = e.is_online !== !1, [i, s] = C(!0), [l, c] = C(!1), [d, h] = C(!1);
  G(() => {
    if (!(!i || !o))
      return n(e.entry_id), r(e.node_id), () => {
        r(null);
      };
  }, [i, o, e.entry_id, e.node_id, r, n]);
  const m = J(() => rs(e, t), [e, t]).map((u) => ({ ...u, fields: u.fields.filter((p) => l || !p.advanced || p.tone) })).filter((u) => u.fields.length > 0);
  return /* @__PURE__ */ a("div", { className: "space-y-4", children: [
    /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ a("label", { className: "flex items-center gap-2.5 text-sm cursor-pointer", children: [
        /* @__PURE__ */ a(Je, { checked: i && o, disabled: !o, onCheckedChange: s }),
        /* @__PURE__ */ a("span", { children: "Live updates" })
      ] }),
      /* @__PURE__ */ a(
        A,
        {
          variant: "outline",
          size: "sm",
          className: "allow-offline gap-2",
          onClick: () => {
            navigator.clipboard?.writeText(as(e)), h(!0), setTimeout(() => h(!1), 2e3);
          },
          children: [
            d ? /* @__PURE__ */ a(ne, { className: "h-4 w-4 text-ok" }) : /* @__PURE__ */ a(Vt, { className: "h-4 w-4" }),
            d ? "Copied" : "Copy for support"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ a("div", { className: "[column-width:340px] [column-gap:40px]", children: m.map((u) => /* @__PURE__ */ a("section", { className: "break-inside-avoid mb-4", children: [
      /* @__PURE__ */ a("h4", { className: "text-sm font-medium pb-1 border-b border-ha-divider", children: u.title }),
      /* @__PURE__ */ a("dl", { className: "divide-y divide-ha-divider", children: u.fields.map((p) => /* @__PURE__ */ a(os, { field: p }, p.key)) })
    ] }, u.key)) }),
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        onClick: () => c((u) => !u),
        "aria-expanded": l,
        className: "allow-offline flex items-center gap-1 text-sm font-medium text-ha-primary",
        children: [
          /* @__PURE__ */ a(Xe, { className: y("h-4 w-4 transition-transform", l && "rotate-180") }),
          l ? "Show less" : "Show all details"
        ]
      }
    )
  ] });
}, ss = [
  ["overview", "Overview"],
  ["diagnostics", "Diagnostics"],
  ["terminal", "Terminal"],
  ["settings", "Settings"]
], ct = "h-[min(58vh,520px)]", ls = "min-h-[min(58vh,520px)]", br = ({
  title: e,
  children: t,
  className: r
}) => /* @__PURE__ */ a("section", { className: y("space-y-2", r), children: [
  /* @__PURE__ */ a("h4", { className: "text-sm font-medium text-ha-muted", children: e }),
  t
] }), dt = ({
  label: e,
  children: t,
  action: r
}) => /* @__PURE__ */ a("div", { className: "flex items-center justify-between gap-3 py-1.5 text-sm min-h-[36px]", children: [
  /* @__PURE__ */ a("span", { className: "text-ha-muted w-28 shrink-0", children: e }),
  /* @__PURE__ */ a("span", { className: "flex-1 min-w-0 break-words select-text", children: t }),
  r && /* @__PURE__ */ a("span", { className: "shrink-0", children: r })
] }), cs = ({
  reason: e,
  port: t,
  stale: r
}) => {
  const n = va[e.code];
  if (!n) return null;
  const o = e.severity === "fault" ? Ht : Me, i = r ? "text-ha-muted" : e.severity === "fault" ? "text-fault" : "text-warn";
  return /* @__PURE__ */ a("li", { className: "flex gap-3", children: [
    /* @__PURE__ */ a(o, { className: y("h-5 w-5 shrink-0 mt-0.5", i) }),
    /* @__PURE__ */ a("div", { className: "min-w-0", children: [
      /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: [
        r && /* @__PURE__ */ a("span", { className: "text-ha-muted font-normal", children: "Last reported: " }),
        n.title
      ] }),
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: n.fix({ port: t, params: e.params }) })
    ] })
  ] });
}, Sa = ({ node: e }) => {
  const t = N((x) => x.hass), r = N((x) => x.setActiveModal), n = N((x) => x.setNodeChannel), o = N((x) => x.updateNode), i = N((x) => !!x.submitting[e.node_id]), s = et(e.brand), l = ka(e), [c, d] = C("overview"), [h, f] = C(!1), m = e.is_online !== !1, u = e.ota_in_progress || !!e.action_in_progress || e.recipe?.state === "applying" || e.recipe?.state === "awaiting_ac", p = s?.protocol_port ?? null, g = e.health_reasons ?? [], b = He(e.last_seen, t, {
    withRelative: !0,
    fallback: e.last_seen_formatted ?? null
  }), _ = async (x) => {
    if (x !== e.track) {
      f(!0);
      try {
        await n(e, x);
      } finally {
        f(!1);
      }
    }
  }, k = l.find((x) => x.key === "restart"), w = l.filter((x) => ["manual_ota", "rollback"].includes(x.key)), S = /* @__PURE__ */ a("div", { className: "flex items-center gap-2 border-b border-ha-divider -mt-1", children: [
    /* @__PURE__ */ a("div", { role: "tablist", "aria-label": "Adapter details", className: "flex gap-1 flex-1 min-w-0 overflow-x-auto", children: ss.map(([x, v]) => /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        role: "tab",
        "aria-selected": c === x,
        onClick: () => d(x),
        className: y(
          "allow-offline px-3 sm:px-4 py-2 text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap",
          c === x ? "border-ha-primary text-ha-primary" : "border-transparent text-ha-muted hover:text-ha-text"
        ),
        children: v
      },
      x
    )) }),
    k && /* @__PURE__ */ a(
      A,
      {
        variant: "ghost",
        size: "sm",
        disabled: k.disabled,
        onClick: k.onSelect,
        className: "shrink-0 gap-1.5 mb-1",
        title: "Restart adapter",
        children: [
          /* @__PURE__ */ a($t, { className: "h-4 w-4" }),
          /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: "Restart" })
        ]
      }
    )
  ] });
  return /* @__PURE__ */ a("div", { className: "space-y-5", "data-device-offline": !m, children: [
    S,
    c === "terminal" ? /* @__PURE__ */ a("div", { className: ct, children: m ? /* @__PURE__ */ a(Ca, { node: e, fill: !0 }) : /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted py-8 text-center", children: "The console is available when the adapter is online." }) }) : c === "settings" ? /* @__PURE__ */ a("div", { className: y(ct, "overflow-y-auto pr-1"), children: /* @__PURE__ */ a(xa, { node: e }) }) : c === "diagnostics" ? /* @__PURE__ */ a("div", { className: y(ct, "overflow-y-auto pr-1 space-y-4"), children: [
      /* @__PURE__ */ a(is, { node: e }),
      /* @__PURE__ */ a("div", { className: "flex flex-wrap gap-2 pt-4 border-t border-ha-divider", children: w.map((x) => /* @__PURE__ */ a(
        A,
        {
          variant: "outline",
          size: "sm",
          disabled: x.disabled,
          onClick: x.onSelect,
          className: y("gap-2", x.destructive && "text-fault"),
          children: [
            x.icon && /* @__PURE__ */ a(x.icon, { className: "h-4 w-4" }),
            x.label
          ]
        },
        x.key
      )) })
    ] }) : /* @__PURE__ */ a("div", { className: y(ls, "space-y-5"), children: [
      (!m || g.length > 0) && /* @__PURE__ */ a(br, { title: "Status", children: [
        !m && /* @__PURE__ */ a("div", { className: "flex gap-3", children: [
          /* @__PURE__ */ a(ia, { className: "h-5 w-5 shrink-0 mt-0.5 text-ha-muted" }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ a("p", { className: "text-sm font-medium", children: "Can't reach the adapter" }),
            /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: [
              "Check that the indoor unit has power and the adapter is on your Wi-Fi.",
              b ? ` Last seen ${b}.` : ""
            ] })
          ] })
        ] }),
        g.length > 0 && /* @__PURE__ */ a("ul", { className: "space-y-3", children: g.map((x) => /* @__PURE__ */ a(cs, { reason: x, port: p, stale: !m }, x.code)) })
      ] }),
      /* @__PURE__ */ a(br, { title: "AC & firmware", children: [
        /* @__PURE__ */ a("div", { className: "divide-y divide-ha-divider", children: [
          /* @__PURE__ */ a(
            dt,
            {
              label: "Connected to",
              action: /* @__PURE__ */ a(
                A,
                {
                  variant: "outline",
                  size: "sm",
                  disabled: !m || u,
                  onClick: () => r("change_ac", e),
                  children: "Change"
                }
              ),
              children: /* @__PURE__ */ a(Se, { value: wa(s, e.brand) })
            }
          ),
          e.brand && e.recipe && /* @__PURE__ */ a(
            dt,
            {
              label: "Connection",
              action: e.recipe.supported ? /* @__PURE__ */ a(
                A,
                {
                  variant: "outline",
                  size: "sm",
                  disabled: !m || u,
                  onClick: () => r("recipe", e),
                  children: "Change"
                }
              ) : void 0,
              children: e.recipe.supported ? /* @__PURE__ */ a(E, { children: [
                /* @__PURE__ */ a(Se, { value: Rt(e.recipe) }),
                e.recipe.active && e.recipe.active.source === "nvs" && _e(e.recipe.active.uart) && /* @__PURE__ */ a("span", { className: "block text-xs text-ha-muted", children: _e(e.recipe.active.uart) }),
                e.recipe.active?.source === "compiled" && e.recipe.suggested.length > 0 && /* @__PURE__ */ a("span", { className: "block text-xs text-info", children: "A profile matches your indoor unit model" })
              ] }) : /* @__PURE__ */ a("span", { className: "text-ha-muted", children: "Needs a firmware update to change" })
            }
          ),
          /* @__PURE__ */ a(
            dt,
            {
              label: "Firmware",
              action: e.update?.available && e.update.to_version && !u ? /* @__PURE__ */ a(A, { size: "sm", disabled: !m, isLoading: i, onClick: () => o(e), children: [
                "Update to ",
                e.update.to_version
              ] }) : void 0,
              children: /* @__PURE__ */ a(Se, { value: e.installed_version })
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
                  children: ["stable", "prerelease"].map((x) => /* @__PURE__ */ a(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": e.track === x,
                      disabled: h || u,
                      onClick: () => _(x),
                      className: y(
                        "allow-offline px-3 py-1 text-sm rounded-md transition-colors",
                        e.track === x ? "bg-ha-primary text-primary-foreground" : "text-ha-muted hover:text-ha-text"
                      ),
                      children: Te[x]
                    },
                    x
                  ))
                }
              )
            ] }),
            e.track_state === "early_access_only" && /* @__PURE__ */ a("p", { className: "flex gap-2 text-sm text-ha-muted", children: [
              /* @__PURE__ */ a(we, { className: "h-4 w-4 shrink-0 mt-0.5 text-info" }),
              /* @__PURE__ */ a("span", { children: [
                "There's no stable release for ",
                s?.brand_name ?? "this AC",
                " yet. Choose Early access to get the latest firmware."
              ] })
            ] }),
            e.track_state === "no_releases" && /* @__PURE__ */ a("p", { className: "flex gap-2 text-sm text-ha-muted", children: [
              /* @__PURE__ */ a(we, { className: "h-4 w-4 shrink-0 mt-0.5 text-info" }),
              /* @__PURE__ */ a("span", { children: "No firmware has been published for this AC brand yet." })
            ] }),
            e.track === "prerelease" && e.track_state === "available" && /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: "Early access gets new firmware first. It's tested, but may have rough edges." })
          ] })
        ] }),
        /* @__PURE__ */ a("div", { className: "flex flex-wrap gap-2 pt-1", children: l.filter((x) => x.key === "version_history" || x.key === "changelog").map((x) => /* @__PURE__ */ a(A, { variant: "ghost", size: "sm", disabled: x.disabled, onClick: x.onSelect, className: "allow-offline text-ha-primary", children: x.label }, x.key)) })
      ] })
    ] })
  ] });
};
function ds(e) {
  const { health: t, presence_state: r } = e;
  if (t === "offline" || r === "offline" || e.is_online === !1)
    return { tone: "muted", pulse: "none", label: "Offline" };
  if (t === "updating" || t === "verifying" || t === "maintenance")
    return { tone: "info", pulse: "fast", label: me[t].label };
  if (r === "unresponsive" || r === "reconnecting")
    return {
      tone: "warn",
      pulse: "fast",
      label: r === "reconnecting" ? "Reconnecting" : "Not responding"
    };
  const { tone: n, label: o } = me[t] ?? me.offline;
  return { tone: t === "update_available" ? "ok" : n, pulse: "slow", label: o };
}
const us = {
  ok: "bg-ok text-ok",
  info: "bg-info text-info",
  warn: "bg-warn text-warn",
  fault: "bg-fault text-fault",
  muted: "bg-ha-muted text-ha-muted"
}, hs = ({ node: e, className: t }) => {
  const { tone: r, pulse: n, label: o } = ds(e);
  return /* @__PURE__ */ a(
    "span",
    {
      role: "img",
      "aria-label": o,
      title: o,
      "data-pulse": n,
      className: y("presence-dot inline-block h-2.5 w-2.5 shrink-0 rounded-full", us[r], t)
    }
  );
}, ms = ["h-1.5", "h-2.5", "h-3.5", "h-[18px]"], ps = ({ rssi: e, className: t }) => {
  const r = Gr(e);
  return r.bars === 0 ? /* @__PURE__ */ a("span", { className: y("text-ha-muted", t), title: "Signal strength not reported", children: "—" }) : /* @__PURE__ */ a(
    "span",
    {
      role: "img",
      "aria-label": `Wi-Fi ${r.label}`,
      title: r.label,
      className: y("inline-flex items-end gap-[2px] h-[18px]", r.color, t),
      children: ms.map((n, o) => /* @__PURE__ */ a(
        "span",
        {
          className: y("w-[3px] rounded-[1px] bg-current", n, o >= r.bars && "opacity-25")
        },
        o
      ))
    }
  );
}, fs = ({ nodeId: e }) => {
  const t = N((n) => {
    const o = n.fleetNodes.find((i) => i.node_id === e)?.advanced_telemetry;
    return o?.wifi_rssi ?? o?.initial_rssi ?? null;
  }), r = N(
    (n) => n.fleetNodes.find((o) => o.node_id === e)?.advanced_telemetry?.uptime_s ?? null
  );
  return /* @__PURE__ */ a("div", { className: "flex items-center gap-4 text-sm text-ha-muted", children: [
    /* @__PURE__ */ a("span", { className: "inline-flex items-center gap-1.5", title: "Time since the adapter last restarted", children: [
      /* @__PURE__ */ a(ra, { className: "h-4 w-4", "aria-hidden": !0 }),
      /* @__PURE__ */ a("span", { className: "text-ha-text", children: Hn(r) ?? "—" })
    ] }),
    /* @__PURE__ */ a(ps, { rssi: t })
  ] });
}, gs = ["preflight", "downloading", "verifying", "flashing"], bs = ({ nodeId: e, detailMode: t }) => {
  const r = Ve(e), n = N((c) => c.expandedNodes.has(e)), o = N((c) => c.toggleExpanded), i = N((c) => c.openDetail);
  if (!r) return null;
  const s = t === "inline" && n, l = () => t === "inline" ? o(e) : i(e);
  return /* @__PURE__ */ a(
    "article",
    {
      className: y(
        "flex flex-col rounded-[var(--radius)] border border-ha-border bg-ha-card text-ha-text",
        "shadow-[var(--ha-shadow)]"
      ),
      "data-device-offline": r.is_online === !1,
      children: [
        /* @__PURE__ */ a(xs, { node: r, onDetails: l, expanded: s }),
        s && /* @__PURE__ */ a("div", { className: "border-t border-ha-divider px-4 py-4", children: /* @__PURE__ */ a(Sa, { node: r }) }),
        /* @__PURE__ */ a(vs, { node: r, onDetails: l, expanded: s, detailMode: t })
      ]
    }
  );
}, xs = ({
  node: e,
  onDetails: t,
  expanded: r
}) => {
  const n = et(e.brand), o = wa(n, e.brand), i = e.is_online !== !1 && e.health !== "offline";
  return /* @__PURE__ */ a(
    "button",
    {
      type: "button",
      onClick: t,
      "aria-expanded": r,
      className: "allow-offline text-left px-4 pt-4 pb-3 space-y-2 rounded-t-[var(--radius)] hover:bg-ha-card-subtle/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ha-primary",
      children: [
        /* @__PURE__ */ a("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ a("div", { className: "min-w-0", children: [
            /* @__PURE__ */ a("h3", { className: "text-base font-medium truncate flex items-center gap-2", children: [
              /* @__PURE__ */ a(hs, { node: e }),
              /* @__PURE__ */ a("span", { className: "truncate", children: e.name })
            ] }),
            e.area && /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted truncate pl-[18px]", children: e.area })
          ] }),
          /* @__PURE__ */ a(La, { health: e.health, label: _a(e), dot: !1, className: "shrink-0 mt-0.5" })
        ] }),
        /* @__PURE__ */ a("dl", { className: "text-sm space-y-1", children: [
          /* @__PURE__ */ a("div", { className: "flex gap-2 min-w-0", children: [
            /* @__PURE__ */ a("dt", { className: "text-ha-muted w-20 shrink-0", children: "AC" }),
            /* @__PURE__ */ a("dd", { className: "truncate", children: /* @__PURE__ */ a(Se, { value: o }) })
          ] }),
          /* @__PURE__ */ a("div", { className: "flex gap-2 min-w-0", children: [
            /* @__PURE__ */ a("dt", { className: "text-ha-muted w-20 shrink-0", children: "Firmware" }),
            /* @__PURE__ */ a("dd", { className: "truncate", children: [
              /* @__PURE__ */ a(Se, { value: e.installed_version }),
              e.track && e.installed_version && /* @__PURE__ */ a("span", { className: "text-ha-muted", children: [
                " · ",
                Te[e.track]
              ] })
            ] })
          ] })
        ] }),
        e.health === "not_configured" && /* @__PURE__ */ a("p", { className: "text-sm text-warn truncate", children: "Choose which AC this adapter is connected to" }),
        i && /* @__PURE__ */ a(fs, { nodeId: e.node_id }),
        "    "
      ]
    }
  );
}, vs = ({ node: e, onDetails: t, expanded: r, detailMode: n }) => {
  const o = N((g) => g.hass), i = N((g) => !!g.submitting[e.node_id]), s = N((g) => g.errors[e.node_id]), l = N((g) => g.updateNode), c = N((g) => g.cancelFlash), d = N((g) => g.dismissRollbackAlert), h = N((g) => g.setActiveModal), f = ka(e), u = /* @__PURE__ */ a(
    A,
    {
      variant: "ghost",
      size: "sm",
      onClick: t,
      className: "allow-offline text-ha-primary gap-1",
      "aria-expanded": n === "inline" ? r : void 0,
      children: [
        r ? "Hide details" : "Details",
        /* @__PURE__ */ a(n === "inline" ? Xe : jo, { className: y("h-4 w-4 transition-transform", r && "rotate-180") })
      ]
    }
  );
  let p;
  if (e.ota_in_progress)
    p = /* @__PURE__ */ a("div", { className: "flex items-center gap-3 w-full min-w-0", children: [
      /* @__PURE__ */ a(ya, { state: e.ota_state, progress: e.ota_progress, compact: !0 }),
      e.ota_state && gs.includes(e.ota_state) && /* @__PURE__ */ a(A, { variant: "ghost", size: "sm", onClick: () => c(e.entry_id), children: "Cancel" })
    ] });
  else if (e.action_in_progress)
    p = /* @__PURE__ */ a("span", { className: "flex items-center gap-2 text-sm text-ha-muted", children: [
      /* @__PURE__ */ a(Q, { className: "h-4 w-4 animate-spin text-info" }),
      " Restarting…"
    ] });
  else if (e.health === "offline") {
    const g = He(e.last_seen, o, {
      withRelative: !0,
      fallback: e.last_seen_formatted ?? null
    });
    p = /* @__PURE__ */ a("span", { className: "flex items-center gap-2 text-sm text-ha-muted min-w-0", children: [
      /* @__PURE__ */ a(ia, { className: "h-4 w-4 shrink-0" }),
      /* @__PURE__ */ a("span", { className: "truncate", children: g ? `Last seen ${g}` : "Offline" })
    ] });
  } else e.health === "not_configured" ? p = /* @__PURE__ */ a(A, { onClick: () => h("change_ac", e), children: "Set up" }) : e.health === "rolled_back" ? p = /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ a(A, { variant: "outline", onClick: () => d(e.node_id), children: "Got it" }),
    u
  ] }) : e.update?.available && e.update.to_version ? p = /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ a(A, { onClick: () => l(e), isLoading: i, loadingText: "Starting…", children: [
      "Update to ",
      e.update.to_version
    ] }),
    u
  ] }) : e.health === "no_ac_response" || e.health === "fault" || e.health === "safe_recovery" ? p = /* @__PURE__ */ a(A, { variant: "outline", onClick: t, className: "allow-offline", children: "Troubleshoot" }) : p = u;
  return /* @__PURE__ */ a("footer", { className: "mt-auto border-t border-ha-divider px-4 py-2.5 space-y-1", children: [
    /* @__PURE__ */ a("div", { className: "flex items-center justify-between gap-2 min-h-[40px]", children: [
      /* @__PURE__ */ a("div", { className: "min-w-0 flex-1 flex items-center", children: p }),
      /* @__PURE__ */ a("div", { className: "flex items-center gap-1 shrink-0", children: [
        /* @__PURE__ */ a(
          A,
          {
            variant: "ghost",
            size: "icon",
            title: "Live terminal",
            "aria-label": `Live terminal for ${e.name}`,
            disabled: e.is_online === !1,
            onClick: () => h("terminal", e),
            children: /* @__PURE__ */ a(Qe, { className: "h-5 w-5" })
          }
        ),
        /* @__PURE__ */ a(Qi, { items: f, label: `More actions for ${e.name}` })
      ] })
    ] }),
    s && /* @__PURE__ */ a("p", { className: "text-xs text-fault", children: s })
  ] });
}, ws = () => {
  const e = N((n) => n.detailNodeId), t = N((n) => n.openDetail), r = Ve(e ?? "");
  return !e || !r ? null : /* @__PURE__ */ a(
    te,
    {
      open: !0,
      onOpenChange: (n) => !n && t(null),
      size: "xl",
      title: r.name,
      badge: /* @__PURE__ */ a(La, { health: r.health, label: _a(r) }),
      subtitle: r.area ?? void 0,
      children: /* @__PURE__ */ a("div", { className: "py-2", children: /* @__PURE__ */ a(Sa, { node: r }) })
    }
  );
}, _s = ({ candidate: e }) => {
  const t = N((s) => s.adoptCandidate), [r, n] = C(!1), [o, i] = C(!1);
  return /* @__PURE__ */ a("article", { className: "flex flex-col rounded-[var(--radius)] border-2 border-dashed border-ha-border bg-ha-card/60 text-ha-text", children: [
    /* @__PURE__ */ a("div", { className: "px-4 pt-4 pb-3 space-y-1 flex-1", children: [
      /* @__PURE__ */ a("div", { className: "flex items-start justify-between gap-3", children: [
        /* @__PURE__ */ a("h3", { className: "text-base font-medium truncate", children: "New OpenHVAC adapter found" }),
        /* @__PURE__ */ a(Qo, { className: "h-5 w-5 text-ha-primary shrink-0" })
      ] }),
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted truncate", children: e.title }),
      /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted truncate", children: e.host }),
      o && /* @__PURE__ */ a("p", { className: "text-xs text-fault", children: "Couldn't add it. Make sure it's set up in the ESPHome integration first." })
    ] }),
    /* @__PURE__ */ a("footer", { className: "border-t border-ha-divider px-4 py-2.5 min-h-[61px] flex items-center", children: /* @__PURE__ */ a(
      A,
      {
        isLoading: r,
        loadingText: "Adding…",
        onClick: async () => {
          n(!0), i(!1);
          const s = await t(e.entry_id);
          n(!1), s || i(!0);
        },
        children: "Add adapter"
      }
    ) })
  ] });
}, xr = { twoColumns: 820, threeColumns: 1500 };
function ys(e) {
  return e >= xr.threeColumns ? 3 : e >= xr.twoColumns ? 2 : 1;
}
function ks() {
  const e = X(null), [t, r] = C(1);
  return ke(() => {
    const n = e.current;
    if (!n) return;
    const o = () => r(ys(n.clientWidth));
    o();
    const i = new ResizeObserver(o);
    return i.observe(n), () => i.disconnect();
  }, []), [e, t];
}
const Ns = 6, Cs = [
  "fault",
  "no_ac_response",
  "rolled_back",
  "safe_recovery",
  "not_configured"
];
function Ls(e, t) {
  if (e.length === 0) return "";
  const r = [`${e.length} ${e.length === 1 ? "adapter" : "adapters"}`];
  t > 0 && r.push(`${t} ${t === 1 ? "update" : "updates"} ready`);
  const n = e.filter((i) => Cs.includes(i.health)).length;
  n > 0 && r.push(`${n} ${n === 1 ? "needs" : "need"} attention`);
  const o = e.filter((i) => i.health === "offline").length;
  return o > 0 && r.push(`${o} offline`), r.join(" · ");
}
const Ss = ({ narrow: e }) => {
  const t = N((v) => v.fleetNodes), r = N((v) => v.unmanagedCandidates), n = N((v) => v.isLoading), o = N((v) => v.isRefreshing), i = N((v) => v.searchQuery), s = N((v) => v.setSearchQuery), l = N((v) => v.subscribeFleet), c = N((v) => v.refreshFleet), d = N((v) => v.probeNode), h = N((v) => v.setActiveModal), f = X(null), [m, u] = ks(), [p, g] = C(!1);
  G(() => {
    let v;
    return l().then((M) => {
      v = M;
    }), d(), () => v?.();
  }, [l, d]), G(() => {
    const v = f.current;
    if (!v) return;
    let M = v.querySelector("ha-menu-button");
    M || (M = document.createElement("ha-menu-button"), v.appendChild(M)), M.hass = N.getState().hass, M.narrow = !!e;
  }, [e]);
  const b = J(() => At(t), [t]), _ = Ls(t, b.length), k = J(() => {
    const v = i.toLowerCase().trim();
    return v ? t.filter(
      (M) => [M.name, M.area, M.host, M.mac, M.brand].some((R) => (R || "").toLowerCase().includes(v))
    ) : t;
  }, [t, i]), w = t.length > Ns, S = u === 1 ? "inline" : "dialog", x = !n && t.length === 0 && r.length === 0;
  return /* @__PURE__ */ a("div", { className: "h-full w-full flex flex-col bg-ha-bg text-ha-text font-sans overflow-hidden", children: [
    /* @__PURE__ */ a(Fi, {}),
    /* @__PURE__ */ a(qi, {}),
    S === "dialog" && /* @__PURE__ */ a(ws, {}),
    /* @__PURE__ */ a(
      "header",
      {
        className: "shrink-0 h-14 flex items-center gap-1 pl-1 pr-2 sm:pr-4 z-10",
        style: { background: "var(--ha-header-bg)", color: "var(--ha-header-text)" },
        children: [
          /* @__PURE__ */ a("div", { ref: f, className: "flex items-center" }),
          /* @__PURE__ */ a("h1", { className: "text-lg font-normal ml-3 shrink-0", children: "OpenHVAC" }),
          u > 1 && /* @__PURE__ */ a("span", { className: "ml-4 text-sm opacity-80 truncate min-w-0", children: _ }),
          /* @__PURE__ */ a("div", { className: "ml-auto flex items-center gap-1 shrink-0", children: [
            b.length > 0 && /* @__PURE__ */ a(
              "button",
              {
                type: "button",
                onClick: () => h("update_all"),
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
                disabled: o,
                onClick: async () => {
                  g(!0);
                  try {
                    await c();
                  } finally {
                    g(!1);
                  }
                },
                className: "h-10 w-10 rounded-full flex items-center justify-center hover:bg-[color-mix(in_srgb,currentColor_12%,transparent)] transition-colors disabled:opacity-60",
                children: /* @__PURE__ */ a(Jo, { className: y("h-6 w-6", (o || p) && "animate-spin") })
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ a("main", { className: "flex-1 w-full overflow-y-auto overflow-x-hidden", children: /* @__PURE__ */ a("div", { ref: m, className: "p-4 sm:p-6 space-y-4 pb-24", children: [
      _ && u === 1 && /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: _ }),
      w && /* @__PURE__ */ a("div", { className: "relative max-w-md", children: [
        /* @__PURE__ */ a(Tt, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-ha-muted" }),
        /* @__PURE__ */ a(
          "input",
          {
            type: "search",
            value: i,
            onInput: (v) => s(v.target.value),
            placeholder: "Search adapters",
            "aria-label": "Search adapters",
            className: "w-full h-10 pl-10 pr-3 text-sm bg-ha-card border border-ha-border rounded-full text-ha-text placeholder:text-ha-muted focus:outline-none focus:border-ha-primary"
          }
        )
      ] }),
      n && t.length === 0 ? /* @__PURE__ */ a("div", { className: "flex items-center justify-center gap-2 py-24 text-ha-muted", children: [
        /* @__PURE__ */ a(Q, { className: "h-5 w-5 animate-spin" }),
        /* @__PURE__ */ a("span", { className: "text-sm", children: "Loading adapters…" })
      ] }) : x ? /* @__PURE__ */ a("div", { className: "text-center py-20 px-6 max-w-md mx-auto space-y-2", children: [
        /* @__PURE__ */ a(xt, { className: "h-12 w-12 mx-auto text-ha-muted" }),
        /* @__PURE__ */ a("p", { className: "text-base font-medium", children: "No OpenHVAC adapters yet" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted", children: "Plug an adapter into your indoor unit and add it when Home Assistant discovers it. It will show up here automatically." })
      ] }) : /* @__PURE__ */ a(E, { children: [
        /* @__PURE__ */ a(
          "div",
          {
            className: "grid gap-4",
            style: {
              gridTemplateColumns: `repeat(${u}, minmax(0, 1fr))`,
              alignItems: u === 1 ? "start" : "stretch"
            },
            children: [
              r.map((v) => /* @__PURE__ */ a(_s, { candidate: v }, v.entry_id)),
              k.map((v) => /* @__PURE__ */ a(bs, { nodeId: v.node_id, detailMode: S }, v.node_id))
            ]
          }
        ),
        w && k.length === 0 && /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted text-center py-8", children: [
          'No adapters match "',
          i,
          '".'
        ] })
      ] })
    ] }) })
  ] });
}, As = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}.\\!container{width:100%!important}.container{width:100%}@media(min-width:640px){.\\!container{max-width:640px!important}.container{max-width:640px}}@media(min-width:768px){.\\!container{max-width:768px!important}.container{max-width:768px}}@media(min-width:1024px){.\\!container{max-width:1024px!important}.container{max-width:1024px}}@media(min-width:1280px){.\\!container{max-width:1280px!important}.container{max-width:1280px}}@media(min-width:1536px){.\\!container{max-width:1536px!important}.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.pointer-events-none{pointer-events:none}.visible{visibility:visible}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.inset-0{inset:0}.bottom-full{bottom:100%}.left-0{left:0}.left-2{left:.5rem}.left-3{left:.75rem}.right-0{right:0}.right-1\\.5{right:.375rem}.right-2\\.5{right:.625rem}.right-3{right:.75rem}.top-1\\/2{top:50%}.top-3{top:.75rem}.top-full{top:100%}.z-10{z-index:10}.z-30{z-index:30}.z-50{z-index:50}.m-0{margin:0}.m-2{margin:.5rem}.-mx-1{margin-left:-.25rem;margin-right:-.25rem}.-mx-2{margin-left:-.5rem;margin-right:-.5rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-auto{margin-top:auto;margin-bottom:auto}.-mb-px{margin-bottom:-1px}.-mr-1{margin-right:-.25rem}.-mt-1{margin-top:-.25rem}.mb-1{margin-bottom:.25rem}.mb-2{margin-bottom:.5rem}.mb-2\\.5{margin-bottom:.625rem}.mb-3{margin-bottom:.75rem}.mb-4{margin-bottom:1rem}.ml-1\\.5{margin-left:.375rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.ml-4{margin-left:1rem}.ml-auto{margin-left:auto}.mr-1\\.5{margin-right:.375rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-1\\.5{margin-top:.375rem}.mt-2{margin-top:.5rem}.mt-4{margin-top:1rem}.mt-auto{margin-top:auto}.line-clamp-2{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}.block{display:block}.inline-block{display:inline-block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.h-1\\.5{height:.375rem}.h-10{height:2.5rem}.h-12{height:3rem}.h-14{height:3.5rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-7{height:1.75rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-\\[18px\\]{height:18px}.h-\\[92vh\\]{height:92vh}.h-\\[min\\(58vh\\,520px\\)\\]{height:min(58vh,520px)}.h-full{height:100%}.h-px{height:1px}.h-screen{height:100vh}.max-h-64{max-height:16rem}.max-h-\\[50vh\\]{max-height:50vh}.max-h-\\[88vh\\]{max-height:88vh}.max-h-\\[96vh\\]{max-height:96vh}.max-h-\\[calc\\(100dvh-1\\.5rem\\)\\]{max-height:calc(100dvh - 1.5rem)}.max-h-\\[calc\\(100vh-1\\.5rem\\)\\]{max-height:calc(100vh - 1.5rem)}.max-h-none{max-height:none}.min-h-0{min-height:0px}.min-h-5{min-height:1.25rem}.min-h-\\[260px\\]{min-height:260px}.min-h-\\[36px\\]{min-height:36px}.min-h-\\[380px\\]{min-height:380px}.min-h-\\[40px\\]{min-height:40px}.min-h-\\[61px\\]{min-height:61px}.min-h-\\[min\\(58vh\\,520px\\)\\]{min-height:min(58vh,520px)}.min-h-full{min-height:100%}.w-1\\.5{width:.375rem}.w-10{width:2.5rem}.w-12{width:3rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-20{width:5rem}.w-24{width:6rem}.w-28{width:7rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-40{width:10rem}.w-5{width:1.25rem}.w-56{width:14rem}.w-6{width:1.5rem}.w-7{width:1.75rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-\\[3px\\]{width:3px}.w-\\[96vw\\]{width:96vw}.w-auto{width:auto}.w-full{width:100%}.min-w-0{min-width:0px}.min-w-\\[140px\\]{min-width:140px}.min-w-\\[220px\\]{min-width:220px}.min-w-\\[8rem\\]{min-width:8rem}.max-w-2xl{max-width:42rem}.max-w-4xl{max-width:56rem}.max-w-6xl{max-width:72rem}.max-w-\\[200px\\]{max-width:200px}.max-w-\\[96vw\\]{max-width:96vw}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-sm{max-width:24rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.grow{flex-grow:1}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-0\\.5{--tw-translate-x: .125rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-3\\.5{--tw-translate-x: .875rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-\\[18px\\]{--tw-translate-x: 18px;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.scale-100{--tw-scale-x: 1;--tw-scale-y: 1;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.scale-50{--tw-scale-x: .5;--tw-scale-y: .5;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-not-allowed{cursor:not-allowed}.cursor-pointer{cursor:pointer}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-text{-webkit-user-select:text;-moz-user-select:text;user-select:text}.break-inside-avoid{-moz-column-break-inside:avoid;break-inside:avoid}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-end{align-items:flex-end}.items-center{align-items:center}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-4{gap:1rem}.gap-\\[2px\\]{gap:2px}.space-y-0\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.125rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.125rem * var(--tw-space-y-reverse))}.space-y-1>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.25rem * var(--tw-space-y-reverse))}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-2\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.625rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.625rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-3\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.875rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.875rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.space-y-6>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.5rem * var(--tw-space-y-reverse))}.divide-y>:not([hidden])~:not([hidden]){--tw-divide-y-reverse: 0;border-top-width:calc(1px * calc(1 - var(--tw-divide-y-reverse)));border-bottom-width:calc(1px * var(--tw-divide-y-reverse))}.divide-ha-divider>:not([hidden])~:not([hidden]){--tw-divide-opacity: 1;border-color:color-mix(in srgb,var(--ha-divider) calc(var(--tw-divide-opacity, 1) * 100%),transparent)}.self-start{align-self:flex-start}.self-end{align-self:flex-end}.self-center{align-self:center}.overflow-auto{overflow:auto}.overflow-hidden{overflow:hidden}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overflow-x-hidden{overflow-x:hidden}.overscroll-contain{overscroll-behavior:contain}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre{white-space:pre}.whitespace-pre-wrap{white-space:pre-wrap}.break-words{overflow-wrap:break-word}.break-all{word-break:break-all}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:1rem}.rounded-\\[1px\\]{border-radius:1px}.rounded-\\[var\\(--radius\\)\\]{border-radius:var(--radius)}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-xl{border-radius:.75rem}.rounded-t-\\[var\\(--radius\\)\\]{border-top-left-radius:var(--radius);border-top-right-radius:var(--radius)}.border{border-width:1px}.border-0{border-width:0px}.border-2{border-width:2px}.border-b{border-bottom-width:1px}.border-b-2{border-bottom-width:2px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-border{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-fault\\/20{border-color:color-mix(in srgb,var(--oh-fault) 20%,transparent)}.border-fault\\/30{border-color:color-mix(in srgb,var(--oh-fault) 30%,transparent)}.border-fault\\/40{border-color:color-mix(in srgb,var(--oh-fault) 40%,transparent)}.border-ha-border{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-ha-border\\/60{border-color:color-mix(in srgb,var(--ha-card-border) 60%,transparent)}.border-ha-border\\/80{border-color:color-mix(in srgb,var(--ha-card-border) 80%,transparent)}.border-ha-divider{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-divider) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-ha-primary{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-info{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--oh-info) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-info\\/20{border-color:color-mix(in srgb,var(--oh-info) 20%,transparent)}.border-info\\/30{border-color:color-mix(in srgb,var(--oh-info) 30%,transparent)}.border-info\\/40{border-color:color-mix(in srgb,var(--oh-info) 40%,transparent)}.border-ok{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--oh-ok) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-ok\\/20{border-color:color-mix(in srgb,var(--oh-ok) 20%,transparent)}.border-ok\\/30{border-color:color-mix(in srgb,var(--oh-ok) 30%,transparent)}.border-transparent{border-color:transparent}.border-warn{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--oh-warn) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.border-warn\\/20{border-color:color-mix(in srgb,var(--oh-warn) 20%,transparent)}.border-warn\\/30{border-color:color-mix(in srgb,var(--oh-warn) 30%,transparent)}.border-warn\\/40{border-color:color-mix(in srgb,var(--oh-warn) 40%,transparent)}.bg-\\[\\#070a11\\]{--tw-bg-opacity: 1;background-color:rgb(7 10 17 / var(--tw-bg-opacity, 1))}.bg-black\\/80{background-color:#000c}.bg-card{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-current{background-color:currentColor}.bg-destructive,.bg-fault{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-fault) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-fault\\/10{background-color:color-mix(in srgb,var(--oh-fault) 10%,transparent)}.bg-fault\\/20{background-color:color-mix(in srgb,var(--oh-fault) 20%,transparent)}.bg-ha-bg{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-bg) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-border{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-card{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-card-subtle{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-subtle) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-card-subtle\\/40{background-color:color-mix(in srgb,var(--ha-card-subtle) 40%,transparent)}.bg-ha-card-subtle\\/50{background-color:color-mix(in srgb,var(--ha-card-subtle) 50%,transparent)}.bg-ha-card-subtle\\/60{background-color:color-mix(in srgb,var(--ha-card-subtle) 60%,transparent)}.bg-ha-card\\/60{background-color:color-mix(in srgb,var(--ha-card) 60%,transparent)}.bg-ha-divider{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-divider) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-muted{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-primary{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ha-primary\\/10{background-color:color-mix(in srgb,var(--ha-primary) 10%,transparent)}.bg-info{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-info) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-info\\/10{background-color:color-mix(in srgb,var(--oh-info) 10%,transparent)}.bg-info\\/15{background-color:color-mix(in srgb,var(--oh-info) 15%,transparent)}.bg-info\\/20{background-color:color-mix(in srgb,var(--oh-info) 20%,transparent)}.bg-ok{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-ok) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-ok\\/10{background-color:color-mix(in srgb,var(--oh-ok) 10%,transparent)}.bg-ok\\/15{background-color:color-mix(in srgb,var(--oh-ok) 15%,transparent)}.bg-primary{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-secondary{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-subtle) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-transparent{background-color:transparent}.bg-warn{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-warn) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.bg-warn\\/10{background-color:color-mix(in srgb,var(--oh-warn) 10%,transparent)}.bg-warn\\/15{background-color:color-mix(in srgb,var(--oh-warn) 15%,transparent)}.bg-warn\\/20{background-color:color-mix(in srgb,var(--oh-warn) 20%,transparent)}.bg-white{--tw-bg-opacity: 1;background-color:rgb(255 255 255 / var(--tw-bg-opacity, 1))}.bg-gradient-to-br{background-image:linear-gradient(to bottom right,var(--tw-gradient-stops))}.from-warn\\/10{--tw-gradient-from: color-mix(in srgb, var(--oh-warn) 10% , transparent) var(--tw-gradient-from-position);--tw-gradient-to: rgb(255 255 255 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.via-ha-card{--tw-gradient-to: color-mix(in srgb, var(--ha-card) 0% , transparent) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), color-mix(in srgb, var(--ha-card) 100% , transparent) var(--tw-gradient-via-position), var(--tw-gradient-to)}.to-ha-card{--tw-gradient-to: color-mix(in srgb, var(--ha-card) 100% , transparent) var(--tw-gradient-to-position)}.stroke-\\[3\\]{stroke-width:3}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1{padding:.25rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-2\\.5{padding:.625rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-6{padding:1.5rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-6{padding-left:1.5rem;padding-right:1.5rem}.px-8{padding-left:2rem;padding-right:2rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-12{padding-top:3rem;padding-bottom:3rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-2\\.5{padding-top:.625rem;padding-bottom:.625rem}.py-20{padding-top:5rem;padding-bottom:5rem}.py-24{padding-top:6rem;padding-bottom:6rem}.py-3{padding-top:.75rem;padding-bottom:.75rem}.py-4{padding-top:1rem;padding-bottom:1rem}.py-6{padding-top:1.5rem;padding-bottom:1.5rem}.py-8{padding-top:2rem;padding-bottom:2rem}.pb-1{padding-bottom:.25rem}.pb-2{padding-bottom:.5rem}.pb-24{padding-bottom:6rem}.pb-3{padding-bottom:.75rem}.pl-1{padding-left:.25rem}.pl-10{padding-left:2.5rem}.pl-3{padding-left:.75rem}.pl-7{padding-left:1.75rem}.pl-\\[18px\\]{padding-left:18px}.pr-1{padding-right:.25rem}.pr-2{padding-right:.5rem}.pr-3{padding-right:.75rem}.pr-6{padding-right:1.5rem}.pr-8{padding-right:2rem}.pt-0{padding-top:0}.pt-0\\.5{padding-top:.125rem}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.pt-4{padding-top:1rem}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.font-sans{font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}.text-\\[11\\.5px\\]{font-size:11.5px}.text-base{font-size:16px;line-height:24px}.text-lg{font-size:20px;line-height:28px}.text-sm{font-size:14px;line-height:20px}.text-xs{font-size:12px;line-height:16px}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.capitalize{text-transform:capitalize}.italic{font-style:italic}.leading-none{line-height:1}.leading-relaxed{line-height:1.625}.leading-tight{line-height:1.25}.tracking-tight{letter-spacing:-.025em}.tracking-wider{letter-spacing:.05em}.tracking-widest{letter-spacing:.1em}.text-card-foreground{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-destructive-foreground{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.text-fault{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-fault) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-fault\\/60{color:color-mix(in srgb,var(--oh-fault) 60%,transparent)}.text-fault\\/80{color:color-mix(in srgb,var(--oh-fault) 80%,transparent)}.text-fault\\/90{color:color-mix(in srgb,var(--oh-fault) 90%,transparent)}.text-foreground{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-ha-muted{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-ha-muted\\/50{color:color-mix(in srgb,var(--ha-text-secondary) 50%,transparent)}.text-ha-muted\\/60{color:color-mix(in srgb,var(--ha-text-secondary) 60%,transparent)}.text-ha-muted\\/70{color:color-mix(in srgb,var(--ha-text-secondary) 70%,transparent)}.text-ha-muted\\/80{color:color-mix(in srgb,var(--ha-text-secondary) 80%,transparent)}.text-ha-primary{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-ha-text{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-info{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-info) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-muted-foreground{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-ok{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-ok) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-primary{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-primary-foreground{color:var(--text-primary-color, #ffffff)}.text-secondary-foreground{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-200{--tw-text-opacity: 1;color:rgb(226 232 240 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-transparent{color:transparent}.text-warn{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-warn) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline{text-decoration-line:underline}.underline-offset-2{text-underline-offset:2px}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.accent-\\[var\\(--ha-primary\\)\\]{accent-color:var(--ha-primary)}.opacity-0{opacity:0}.opacity-100{opacity:1}.opacity-25{opacity:.25}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-75{opacity:.75}.opacity-80{opacity:.8}.opacity-90{opacity:.9}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-inner{--tw-shadow: inset 0 2px 4px 0 rgb(0 0 0 / .05);--tw-shadow-colored: inset 0 2px 4px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-lg{--tw-shadow: 0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1);--tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[var\\(--ha-shadow\\)\\]{--tw-shadow-color: var(--ha-shadow);--tw-shadow: var(--tw-shadow-colored)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.ring-0{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(0px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-100{transition-duration:.1s}.duration-150{transition-duration:.15s}.duration-200{transition-duration:.2s}.duration-300{transition-duration:.3s}.ease-in-out{transition-timing-function:cubic-bezier(.4,0,.2,1)}.ease-out{transition-timing-function:cubic-bezier(0,0,.2,1)}@keyframes enter{0%{opacity:var(--tw-enter-opacity, 1);transform:translate3d(var(--tw-enter-translate-x, 0),var(--tw-enter-translate-y, 0),0) scale3d(var(--tw-enter-scale, 1),var(--tw-enter-scale, 1),var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity, 1);transform:translate3d(var(--tw-exit-translate-x, 0),var(--tw-exit-translate-y, 0),0) scale3d(var(--tw-exit-scale, 1),var(--tw-exit-scale, 1),var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))}}.animate-in{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.fade-in{--tw-enter-opacity: 0}.fade-in-50{--tw-enter-opacity: .5}.zoom-in-95{--tw-enter-scale: .95}.duration-100{animation-duration:.1s}.duration-150{animation-duration:.15s}.duration-200{animation-duration:.2s}.duration-300{animation-duration:.3s}.ease-in-out{animation-timing-function:cubic-bezier(.4,0,.2,1)}.ease-out{animation-timing-function:cubic-bezier(0,0,.2,1)}.running{animation-play-state:running}.paused{animation-play-state:paused}.\\[column-gap\\:40px\\]{-moz-column-gap:40px;column-gap:40px}.\\[column-width\\:340px\\]{-moz-column-width:340px;column-width:340px}:host{display:block;box-sizing:border-box}:host(openhvac-panel){display:flex;flex-direction:column;width:100%;height:100%;height:100dvh;overflow:hidden;box-sizing:border-box}:host(openhvac-card){display:block;width:100%;box-sizing:border-box}:host,:root,.ha-react-app-root,.ha-react-portal-root,.openhvac-scope,#ha-portal-root{--radius: var(--ha-card-border-radius, 12px);--ha-bg: var(--primary-background-color, #fafafa);--ha-card: var(--card-background-color, var(--ha-card-background, #ffffff));--ha-card-subtle: var(--secondary-background-color, #e5e5e5);--ha-card-border: var(--ha-card-border-color, var(--divider-color, rgba(0, 0, 0, .12)));--ha-divider: var(--divider-color, rgba(0, 0, 0, .12));--ha-primary: var(--primary-color, #03a9f4);--ha-text-primary: var(--primary-text-color, #212121);--ha-text-secondary: var(--secondary-text-color, #727272);--ha-header-bg: var(--app-header-background-color, var(--ha-primary));--ha-header-text: var(--app-header-text-color, var(--text-primary-color, #ffffff));--ha-shadow: var(--ha-card-box-shadow, none);--oh-ok: var(--success-color, #43a047);--oh-warn: var(--warning-color, #ffa600);--oh-fault: var(--error-color, #db4437);--oh-info: var(--info-color, #039be5);--ha-success: var(--oh-ok);--ha-warning: var(--oh-warn);--ha-error: var(--oh-fault);font-size:14px;line-height:1.5;font-family:var(--ha-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif);color:var(--ha-text-primary);background-color:var(--ha-bg);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.ha-react-app-root{width:100%;min-height:100%;box-sizing:border-box}:host(openhvac-panel) .ha-react-app-root{height:100%;display:flex;flex-direction:column;overflow:hidden}*,*:before,*:after{box-sizing:border-box}:host,.ha-react-app-root,main{scrollbar-width:thin;scrollbar-color:var(--ha-divider) transparent}.font-terminal{font-family:ui-monospace,SFMono-Regular,SF Mono,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:"liga" 0,"calt" 0;letter-spacing:-.01em}::-webkit-scrollbar{width:8px;height:8px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:var(--ha-divider);border-radius:4px}::-webkit-scrollbar-thumb:hover{background:var(--ha-text-secondary)}.prose-ha{color:var(--ha-text-primary);line-height:1.6}.prose-ha h1{font-size:.95rem;font-weight:700;color:var(--ha-text-primary);margin-bottom:.5rem}.prose-ha h2{font-size:.85rem;font-weight:700;color:var(--ha-primary);margin-top:.75rem;margin-bottom:.35rem}.prose-ha h3{font-size:.8rem;font-weight:600;color:var(--ha-text-primary);margin-top:.5rem;margin-bottom:.25rem}.prose-ha p{margin-bottom:.5rem;color:var(--ha-text-secondary);font-size:.75rem}.prose-ha ul{list-style-type:disc;padding-left:1.25rem;margin-bottom:.5rem;display:flex;flex-direction:column;gap:.25rem}.prose-ha li{font-size:.75rem;color:var(--ha-text-secondary)}.prose-ha code{padding:.15rem .35rem;border-radius:.25rem;background:var(--ha-card-subtle);color:var(--oh-warn);font-family:monospace;font-size:.75rem}.prose-ha pre{padding:.75rem;border-radius:.5rem;background:var(--ha-card-subtle);border:1px solid var(--ha-card-border);overflow-x:auto;margin:.5rem 0;font-family:monospace;font-size:.75rem}.prose-ha a{color:var(--ha-primary);text-decoration:underline}.prose-ha strong{color:var(--ha-text-primary);font-weight:600}[data-device-offline=true] button:not(.allow-offline),[data-device-offline=true] [role=button]:not(.allow-offline),[data-device-offline=true] input,[data-device-offline=true] select{pointer-events:none;opacity:.5}@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.01ms!important;transition-duration:.01ms!important}}@keyframes presence-ring{0%{box-shadow:0 0 color-mix(in srgb,currentColor 55%,transparent)}70%{box-shadow:0 0 0 7px transparent}to{box-shadow:0 0 0 0 transparent}}.presence-dot[data-pulse=slow]{animation:presence-ring 2.4s ease-out infinite}.presence-dot[data-pulse=fast]{animation:presence-ring 1s ease-out infinite}.placeholder\\:text-ha-muted::-moz-placeholder{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.placeholder\\:text-ha-muted::placeholder{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-secondary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.placeholder\\:text-ha-muted\\/60::-moz-placeholder{color:color-mix(in srgb,var(--ha-text-secondary) 60%,transparent)}.placeholder\\:text-ha-muted\\/60::placeholder{color:color-mix(in srgb,var(--ha-text-secondary) 60%,transparent)}.hover\\:border-ha-border\\/80:hover{border-color:color-mix(in srgb,var(--ha-card-border) 80%,transparent)}.hover\\:border-ha-border\\/90:hover{border-color:color-mix(in srgb,var(--ha-card-border) 90%,transparent)}.hover\\:border-ha-primary:hover{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.hover\\:border-ha-primary\\/50:hover{border-color:color-mix(in srgb,var(--ha-primary) 50%,transparent)}.hover\\:bg-\\[color-mix\\(in_srgb\\,currentColor_12\\%\\,transparent\\)\\]:hover{background-color:color-mix(in srgb,currentColor 12%,transparent)}.hover\\:bg-destructive\\/80:hover{background-color:color-mix(in srgb,var(--oh-fault) 80%,transparent)}.hover\\:bg-destructive\\/90:hover{background-color:color-mix(in srgb,var(--oh-fault) 90%,transparent)}.hover\\:bg-fault\\/30:hover{background-color:color-mix(in srgb,var(--oh-fault) 30%,transparent)}.hover\\:bg-fault\\/90:hover{background-color:color-mix(in srgb,var(--oh-fault) 90%,transparent)}.hover\\:bg-ha-border:hover{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.hover\\:bg-ha-border\\/40:hover{background-color:color-mix(in srgb,var(--ha-card-border) 40%,transparent)}.hover\\:bg-ha-border\\/60:hover{background-color:color-mix(in srgb,var(--ha-card-border) 60%,transparent)}.hover\\:bg-ha-card-subtle:hover{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--ha-card-subtle) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.hover\\:bg-ha-card-subtle\\/40:hover{background-color:color-mix(in srgb,var(--ha-card-subtle) 40%,transparent)}.hover\\:bg-ha-card-subtle\\/50:hover{background-color:color-mix(in srgb,var(--ha-card-subtle) 50%,transparent)}.hover\\:bg-ha-primary\\/90:hover{background-color:color-mix(in srgb,var(--ha-primary) 90%,transparent)}.hover\\:bg-info\\/90:hover{background-color:color-mix(in srgb,var(--oh-info) 90%,transparent)}.hover\\:bg-ok:hover{--tw-bg-opacity: 1;background-color:color-mix(in srgb,var(--oh-ok) calc(var(--tw-bg-opacity, 1) * 100%),transparent)}.hover\\:bg-primary\\/80:hover{background-color:color-mix(in srgb,var(--ha-primary) 80%,transparent)}.hover\\:bg-primary\\/90:hover{background-color:color-mix(in srgb,var(--ha-primary) 90%,transparent)}.hover\\:bg-secondary\\/80:hover{background-color:color-mix(in srgb,var(--ha-card-subtle) 80%,transparent)}.hover\\:bg-warn\\/90:hover{background-color:color-mix(in srgb,var(--oh-warn) 90%,transparent)}.hover\\:text-fault:hover{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-fault) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.hover\\:text-ha-text:hover{--tw-text-opacity: 1;color:color-mix(in srgb,var(--ha-text-primary) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.hover\\:text-info:hover{--tw-text-opacity: 1;color:color-mix(in srgb,var(--oh-info) calc(var(--tw-text-opacity, 1) * 100%),transparent)}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:opacity-90:hover{opacity:.9}.focus\\:border-ha-primary:focus{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-primary) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-1:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-ha-primary:focus{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus\\:ring-ha-primary\\/30:focus{--tw-ring-color: color-mix(in srgb, var(--ha-primary) 30% , transparent)}.focus\\:ring-info:focus{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--oh-info) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus\\:ring-ring:focus{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-1:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-2:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ha-primary:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: color-mix(in srgb, var(--ha-primary) calc(var(--tw-ring-opacity, 1) * 100%), transparent)}.focus-visible\\:ring-offset-1:focus-visible{--tw-ring-offset-width: 1px}.focus-visible\\:ring-offset-ha-card:focus-visible{--tw-ring-offset-color: color-mix(in srgb, var(--ha-card) 100% , transparent)}.active\\:bg-fault\\/40:active{background-color:color-mix(in srgb,var(--oh-fault) 40%,transparent)}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-default:disabled{cursor:default}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-40:disabled{opacity:.4}.disabled\\:opacity-50:disabled{opacity:.5}.disabled\\:opacity-60:disabled{opacity:.6}.disabled\\:hover\\:border-ha-border:hover:disabled{--tw-border-opacity: 1;border-color:color-mix(in srgb,var(--ha-card-border) calc(var(--tw-border-opacity, 1) * 100%),transparent)}.disabled\\:hover\\:bg-transparent:hover:disabled{background-color:transparent}@media(min-width:640px){.sm\\:right-4{right:1rem}.sm\\:top-4{top:1rem}.sm\\:mt-0{margin-top:0}.sm\\:line-clamp-none{overflow:visible;display:block;-webkit-box-orient:horizontal;-webkit-line-clamp:none}.sm\\:inline{display:inline}.sm\\:h-10{height:2.5rem}.sm\\:h-8{height:2rem}.sm\\:h-\\[94vh\\]{height:94vh}.sm\\:max-h-\\[56vh\\]{max-height:56vh}.sm\\:max-h-\\[calc\\(100dvh-3rem\\)\\]{max-height:calc(100dvh - 3rem)}.sm\\:max-h-\\[calc\\(100vh-3rem\\)\\]{max-height:calc(100vh - 3rem)}.sm\\:min-h-\\[360px\\]{min-height:360px}.sm\\:w-10{width:2.5rem}.sm\\:min-w-\\[200px\\]{min-width:200px}.sm\\:max-w-\\[96vw\\]{max-width:96vw}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:gap-1\\.5{gap:.375rem}.sm\\:gap-2{gap:.5rem}.sm\\:gap-3{gap:.75rem}.sm\\:gap-4{gap:1rem}.sm\\:space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:self-center{align-self:center}.sm\\:rounded-xl{border-radius:.75rem}.sm\\:p-3{padding:.75rem}.sm\\:p-4{padding:1rem}.sm\\:p-5{padding:1.25rem}.sm\\:p-6{padding:1.5rem}.sm\\:p-8{padding:2rem}.sm\\:p-\\[18px\\]{padding:18px}.sm\\:px-2\\.5{padding-left:.625rem;padding-right:.625rem}.sm\\:px-4{padding-left:1rem;padding-right:1rem}.sm\\:py-16{padding-top:4rem;padding-bottom:4rem}.sm\\:py-3\\.5{padding-top:.875rem;padding-bottom:.875rem}.sm\\:pb-4{padding-bottom:1rem}.sm\\:pr-4{padding-right:1rem}.sm\\:pt-3{padding-top:.75rem}.sm\\:text-left{text-align:left}.sm\\:text-\\[12px\\]{font-size:12px}.sm\\:text-base{font-size:16px;line-height:24px}.sm\\:text-sm{font-size:14px;line-height:20px}.sm\\:text-xs{font-size:12px;line-height:16px}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:p-6{padding:1.5rem}}@media(min-width:1024px){.lg\\:inline{display:inline}}', Hs = kn({
  component: Ss,
  styles: As,
  onHassChange: (e) => N.getState().setHass(e)
});
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", Hs);
} catch {
}
export {
  wn as HassErrorBoundary,
  Hs as OpenHVACPanel,
  Yr as PortalContext,
  vn as PortalProvider,
  yn as adoptStylesheet,
  _n as createAdoptedStylesheet,
  kn as createHassElement,
  xn as usePortalContainer
};
