var R, ur, se, mt, Ze, pr, Ke, fr, Nt, ht, br, tt = Symbol.for("pv"), Qe = {}, Je = [], Aa = /^m(i|n|o|s|text|space)$/, rt = Array.isArray, at = Je.slice, oe = Object.assign;
function me(e) {
  e && e.parentNode && e.remove();
}
function re(e, r, a) {
  var n, s, o, i = {}, l = arguments.length;
  for (o in r) o == "key" ? n = r[o] : o == "ref" && typeof e != "function" ? s = r[o] : i[o] = r[o];
  return l > 2 && (i.children = l > 3 ? at.call(arguments, 2) : a), he(e, i, n, s, null);
}
function $a(e, r, a) {
  var n, s, o, i = oe({}, e.props), l = arguments.length;
  for (o in r) o == "key" ? n = r[o] : o == "ref" && typeof e.type != "function" ? s = r[o] : i[o] = r[o];
  return l > 2 && (i.children = l > 3 ? at.call(arguments, 2) : a), he(e.type, i, n !== void 0 ? n : e.key, s !== void 0 ? s : e.ref, null);
}
function he(e, r, a, n, s) {
  var o = { type: e, props: r, key: a, ref: n, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: tt, __v: s || ++ur, __i: -1, __u: 0 };
  return !s && R.vnode && R.vnode(o), o;
}
function Ma() {
  return { current: null };
}
function E(e) {
  return e.children;
}
function J(e, r) {
  this.props = e, this.context = r, this.__g = 0;
}
function ie(e, r) {
  if (r == null) return e.__ && ie(e.__, e.__i + 1);
  for (var a; r < e.__k.length; r++) if ((a = e.__k[r]) && a.__e) return a.__e;
  return typeof e.type != "function" || e.props.__P ? null : ie(e);
}
function Fa(e) {
  var r, a = e.__v, n = a.__e, s = [], o = [], i = e.__P;
  i && ((r = oe({ constructor: tt }, a)).__v = a.__v + 1, R.vnode && R.vnode(r), Ct(i, r, a, e.__n, i.namespaceURI, 32 & a.__u ? [n] : null, s, n || ie(a), 32 & a.__u, o), r.__v = a.__v, r.__.__k[r.__i] = r, wr(s, r, o), a.__ = a.__e = null, r.__e != n && gr(r));
}
function gr(e) {
  if ((e = e.__) && e.__c && !e.props.__P) return e.__e = null, e.__k.some(function(r) {
    return r && (e.__e = r.__e);
  }), gr(e);
}
function ut(e) {
  (8 & e.__g || (e.__g |= 8, se.push(e), Ze++)) && mt == R.debounceRendering || ((mt = R.debounceRendering) || queueMicrotask)(xr);
}
function xr() {
  try {
    for (var e, r = 1; se.length; ) se.length > r && se.sort(pr), e = se.shift(), r = se.length, 8 & e.__g && Fa(e);
  } finally {
    (Ze = se.length) && (mt || queueMicrotask)(xr);
  }
}
function vr(e, r, a, n, s, o, i, l, c, d, m) {
  var u, p, h, f, g, v, y = n.__k || Je, w = r.length;
  for (c = Ta(a, r, y, c, w), u = 0; u < w; u++) (h = a.__k[u]) != null && (p = ~h.__i && y[h.__i] || Qe, h.__i = u, v = Ct(e, h, p, s, o, i, l, c, d, m), f = h.__e, (p.ref != h.ref || 8 & p.__u) && (p.ref && St(p.ref, null, h, p), h.ref && m.push(h.ref, h.__c || f, h)), g = g || f, 4 & h.__u ? (c = _r(h, c, e, !p.__v), p.__e && (p.__e = null)) : typeof h.type == "function" && v !== void 0 ? c = v : f && (c = f.nextSibling), h.__u &= -21);
  return a.__e = g, c;
}
function Ta(e, r, a, n, s) {
  var o, i, l, c, d, m, u, p, h, f = a.length, g = f, v = 0, y = 0, w = e.__k = Array(s);
  for (o = 0; o < s; o++) (i = r[o]) != null && typeof i != "boolean" && typeof i != "function" ? (typeof i != "object" || i.constructor === String ? i = w[o] = he(null, i) : rt(i) ? i = w[o] = he(E, { children: i }) : i.constructor === tt && i.__b ? i = w[o] = he(i.type, i.props, i.key, i.ref, i.__v) : w[o] = i, c = o + v, i.__ = e, i.__b = e.__b + 1, l = null, ~(d = i.__i = Da(i, a, c, g)) && (g--, (l = a[d]) && (l.__u |= 2)), l && l.__v ? (i.__u |= 16, d == c - 1 ? v-- : d == c + 1 ? v++ : d != c && (d > c ? v-- : v++, y = 1)) : (~d || (s > f ? v-- : s < f && v++), typeof i.type != "function" && (i.__u |= 4))) : w[o] = null;
  if (y) {
    for (m = [], u = [], o = 0; o < s; o++) if ((i = w[o]) && 16 & i.__u) {
      for (v = 0, p = m.length; v < p; ) m[h = v + p >> 1] < i.__i ? v = h + 1 : p = h;
      m[v] = i.__i, u[o] = v + 1;
    }
    for (v = m.length; o--; ) u[o] && (u[o] == v ? v-- : w[o].__u |= 4);
  }
  if (g) for (o = 0; o < f; o++) !(l = a[o]) || 2 & l.__u || (l.__e == n && (n = ie(l)), At(l, l));
  return n;
}
function _r(e, r, a, n) {
  var s, o, i, l;
  if (typeof e.type == "function") {
    if (e.props.__P) return r;
    if (s = e.__k) for (o = 0; o < s.length; o++) s[o] && (s[o].__ = e, r = _r(s[o], r, a, !1));
    return r;
  }
  for (r && !r.parentNode && (r = ie(e)) && !r.parentNode && (r = null), i = e.__e, l = r; l && l.nodeType == 8; ) l = l.nextSibling;
  for (i != l && (!n && a.moveBefore && i.parentNode ? a.moveBefore(i, r) : a.insertBefore(i, r || null)), r = i; (r = r && r.nextSibling) && r.nodeType == 8 && !r.data.startsWith("$s"); ) ;
  return r;
}
function ue(e, r) {
  return r = r || [], e != null && typeof e != "boolean" && (rt(e) ? e.some(function(a) {
    ue(a, r);
  }) : r.push(e)), r;
}
function Da(e, r, a, n) {
  var s, o = e.key, i = e.type, l = r[a], c = l && !(2 & l.__u);
  if (l === null && o == null || c && o == l.key && i == l.type) return a;
  if (n > (c ? 1 : 0)) {
    for (s = a - 1; s >= 0; s--) if ((l = r[s]) && !(2 & l.__u) && o == l.key && i == l.type) return s;
    for (s = a + 1; s < r.length; s++) if ((l = r[s]) && !(2 & l.__u) && o == l.key && i == l.type) return s;
  }
  return -1;
}
function Ot(e, r, a) {
  a == null && (a = ""), r[0] == "-" ? e.setProperty(r, a) : e[r] = a;
}
function qe(e, r, a, n, s) {
  var o, i;
  if (r == "style") if (typeof a == "string") e.style.cssText = a;
  else {
    if (typeof n == "string" && (e.style.cssText = n = ""), n) for (r in n) a && r in a || Ot(e.style, r);
    if (a) for (r in a) n && a[r] == n[r] || Ot(e.style, r, a[r]);
  }
  else if (r[0] == "o" && r[1] == "n") typeof a != "function" && (a = null), typeof n != "function" && (n = null), (e.__e || (e.__e = {}))[r] = a, a && n || (i = ht[r] || (ht[r] = Va(r)), (e.__a || (e.__a = {}))[r] = Nt, o = r != (r = r.replace(fr, "$1")), (r = r.slice(2))[0] < "a" && (r = r.toLowerCase()), a ? e.addEventListener(r, i, o) : e.removeEventListener(r, i, o));
  else {
    if (s == "http://www.w3.org/2000/svg") r = r.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
    else if (r != "width" && r != "height" && r != "href" && r != "list" && r != "form" && r != "tabIndex" && r != "download" && r != "rowSpan" && r != "colSpan" && r != "role" && r != "popover" && r in e) try {
      return void (e[r] = a ?? "");
    } catch {
    }
    if (typeof a == "function") return;
    a == null || a === !1 && r[4] != "-" ? e.removeAttribute(r) : e.setAttribute(r, r == "popover" && a == 1 ? "" : a);
  }
}
function Va(e) {
  return function(r) {
    var a = this.__e;
    if (a) {
      if (a = a[e], r[Ke] == null) r[Ke] = Nt++;
      else if (r[Ke] < this.__a[e]) return;
      return a(R.event ? R.event(r) : r);
    }
  };
}
function Ct(e, r, a, n, s, o, i, l, c, d) {
  var m, u, p, h, f, g, v, y, w, b, k, F, V, _, T, H, A, M, C = r.type;
  if (r.constructor !== tt) return null;
  128 & a.__u && (c = 32 & a.__u, m = a.__c.__z) && (r.__u |= c, u = o = [], m.nodeType == 8 ? l = Ge(m, o) : o.push(m), l = o[0] || l), (m = R.__b) && m(r);
  e: if (typeof C == "function") {
    p = i.length;
    try {
      if (y = r.props, w = (m = C.prototype) && m.render, b = (m = C.contextType) && n[m.__c], k = m ? b ? b.props.value : m.__ : n, (h = a.__c) ? (r.__c = h, 2 & h.__g && (h.__g |= 1)) : (w ? r.__c = h = new C(y, k) : (r.__c = h = new J(y, k), h.constructor = C, h.render = Ra), b && b.sub(h), h.state || (h.state = {}), h.__n = n, h.__g |= 8, h.__h = [], h.__k = []), w && (h.__s || (h.__s = h.state), C.getDerivedStateFromProps && (h.__s == h.state && (h.__s = oe({}, h.__s)), oe(h.__s, C.getDerivedStateFromProps(y, h.__s)))), f = h.props, g = h.state, h.__v = r, a.__c) {
        if (y !== f && w && !C.getDerivedStateFromProps && h.componentWillReceiveProps && h.componentWillReceiveProps(y, k), r.__v == a.__v && !(8 & h.__g) || !(4 & h.__g) && h.shouldComponentUpdate && h.shouldComponentUpdate(y, h.__s, k) === !1) {
          r.__v != a.__v && (h.props = y, h.state = h.__s, h.__g &= -9), r.__e = a.__e, r.__k = a.__k, r.__k.some(function($) {
            $ && ($.__ = r);
          }), Je.push.apply(h.__h, h.__k), h.__k = [], h.__h.length && i.push(h), l = ie(a);
          break e;
        }
        h.componentWillUpdate && h.componentWillUpdate(y, h.__s, k), w && h.componentDidUpdate && h.__h.push(function() {
          h.componentDidUpdate(f, g, v);
        });
      } else w && !C.getDerivedStateFromProps && h.componentWillMount && h.componentWillMount(), w && h.componentDidMount && h.__h.push(h.componentDidMount);
      h.context = k, h.props = y, h.__P = e, h.__g &= -5, F = R.__r, V = w ? 25 : 0;
      do
        h.__g &= -9, F && F(r), m = h.render(h.props, h.state = h.__s, h.context);
      while (8 & h.__g && ++V < 25);
      w && (Je.push.apply(h.__h, h.__k), h.__k = []), h.state = h.__s, h.getChildContext && (n = oe({}, n, h.getChildContext())), w && a.__c && h.getSnapshotBeforeUpdate && (v = h.getSnapshotBeforeUpdate(f, g)), _ = m && m.type === E && m.key == null ? m.props.children : m, y.__P && (m = l, s = (e = y.__P).namespaceURI, c = o = null, a.props && a.props.__P != e && (a.__k.some(function($) {
        $ && At($, $);
      }), a.__k = null), l = a.__k ? ie(a, 0) : null), l = vr(e, rt(_) ? _ : [_], r, a, n, s, o, i, l, c, d), y.__P && (r.__e = null, l = m), r.__u &= -161, u && u.some(me), h.__h.length && i.push(h), 1 & h.__g && (h.__g &= -4);
    } catch ($) {
      if (i.length = p, r.__v = null, c || o) if ($ && $.then) {
        if (r.__u |= 128 | c, o) {
          for (~(A = o.indexOf(l || void 0)) || (A = o.length); (M = o[A - 1]) && M.nodeType == 8; ) A--;
          for (; A < o.length; A++) if (M = o[A]) if (o[A] = null, T) {
            if (M == H) break;
          } else {
            if (M.nodeType != 8) break;
            M.data.startsWith("$s") && (H = Ge(T = M));
          }
        }
        if (!T) {
          for (; l && l.nodeType == 8 && l.nextSibling; ) l = l.nextSibling;
          T = l;
        }
        (m = Ge(T = r.__c.__z || (r.__c.__z = T))) ? (r.__e = T, l = m) : r.__e = l, l = l && l.nextSibling;
      } else o && o.some(me);
      else r.__e = a.__e;
      r.__k || (r.__k = a.__k || []), $ && $.then || yr(r), R.__e($, r, a);
    }
  } else l = r.__e = La(a.__e, r, a, n, s, o, i, c, d, e);
  return (m = R.diffed) && m(r), l;
}
function Ge(e, r) {
  if (e && e.nodeType == 8 && e.data.startsWith("$s")) for (var a = 1; e = e.nextSibling; ) {
    if (e.nodeType == 8) {
      if (e.data.startsWith("$s")) a++;
      else if (e.data.startsWith("/$s") && !--a) return e;
    }
    r && r.push(e);
  }
}
function yr(e) {
  e && (e.__c && (e.__c.__g |= 4), e.__k && e.__k.some(yr));
}
function wr(e, r, a) {
  for (var n = 0; n < a.length; ) St(a[n++], a[n++], a[n++]);
  R.__c && R.__c(r, e), e.some(function(s) {
    try {
      e = s.__h, s.__h = [], e.some(function(o) {
        o.call(s);
      });
    } catch (o) {
      R.__e(o, s.__v);
    }
  });
}
function La(e, r, a, n, s, o, i, l, c, d) {
  var m, u, p, h, f, g, v, y, w = a.props || Qe, b = r.props, k = r.type;
  if (k == "svg" ? s = "http://www.w3.org/2000/svg" : k == "math" ? s = "http://www.w3.org/1998/Math/MathML" : s || (s = "http://www.w3.org/1999/xhtml"), o) {
    for (m = 0; m < o.length; m++) if ((f = o[m]) && (k ? f.localName == k : f.nodeType == 3)) {
      e = f, o[m] = null;
      break;
    }
  }
  if (!e) {
    if (y = d.ownerDocument || document, !k) return y.createTextNode(b);
    e = y.createElementNS(s, k, b.is ? b : d), l && (R.__m && R.__m(r, o), l = !1), o = null;
  }
  if (k) {
    if (d = k == "template" && e.content || e, o = k == "textarea" && b.defaultValue != null ? null : o && at.call(d.childNodes), !l && o) for (w = {}, m = 0; m < e.attributes.length; m++) w[(f = e.attributes[m]).name] = f.value;
    for (m in w) f = w[m], m == "dangerouslySetInnerHTML" ? p = f : m == "children" || m in b || m == "value" && "defaultValue" in b || m == "checked" && "defaultChecked" in b || qe(e, m, null, f, s);
    for (m in b) f = b[m], m == "children" ? h = f : m == "dangerouslySetInnerHTML" ? u = f : m == "value" ? g = f : m == "checked" ? v = f : l && typeof f != "function" || w[m] === f || qe(e, m, f, w[m], s);
    u ? (l || p && (u.__html == p.__html || u.__html == e.innerHTML) || (e.innerHTML = u.__html), r.__k = []) : (p && (e.textContent = ""), (k == "foreignObject" || s == "http://www.w3.org/1998/Math/MathML" && Aa.test(k)) && (s = "http://www.w3.org/1999/xhtml"), vr(d, rt(h) ? h : [h], r, a, n, s, o, i, o ? o[0] : a.__k && ie(a, 0), l, c), o && o.some(me)), l && k != "textarea" || (m = "value", k == "progress" && g == null ? e.removeAttribute(m) : g == null || g === e[m] && (k != "progress" || g) || qe(e, m, g, w[m], s), m = "checked", v != null && v != e[m] && qe(e, m, v, w[m], s));
  } else w === b || l && e.data == b || (e.data = b);
  return e;
}
function St(e, r, a, n) {
  try {
    typeof e == "function" ? r ? r.__x = e(r) || 1 : n && (n = n.__c || n.__e) && (r = n.__x) && (n.__x = null, typeof r == "function" ? r() : e(null)) : e.current = r;
  } catch (s) {
    R.__e(s, a);
  }
}
function At(e, r, a) {
  var n, s, o, i;
  if (R.unmount && R.unmount(e), !(n = e.ref) || n.current && n.current != e.__e || St(n, null, r, e), n = e.__c) {
    if (n.componentWillUnmount) try {
      n.componentWillUnmount();
    } catch (l) {
      R.__e(l, r);
    }
    n.__P = n.__n = null;
  }
  if (n = e.__k) for (i = 0; i < n.length; i++) n[i] && At(n[i], r, typeof e.type != "function" || a && !e.props.__P);
  !a && (n = e.__c) && (n = n.__z) && (s = Ge(n, o = [])) && (n == e.__e && o.some(me), me(s), me(n)), a || me(e.__e), e.__e = e.__c = e.__ = null;
}
function Ra(e, r, a) {
  return this.constructor(e, a);
}
function $t(e, r) {
  var a, n, s, o;
  R.__ && R.__(e, r), r.nodeType == 9 && (r = r.documentElement), n = (a = e && 32 & e.__u) ? null : r.__k, r.__k = he(E, { children: [e] }), s = [], o = [], Ct(r, r.__k, n || Qe, Qe, r.namespaceURI, n ? null : r.firstChild ? at.call(r.childNodes) : null, s, n ? n.__e : r.firstChild, a, o), wr(s, r.__k, o), r.__k.props.children = null;
}
function Pa(e, r) {
  e && typeof e == "object" && (e.__u |= 32), $t(e, r);
}
function nt(e) {
  function r(a) {
    var n, s;
    return this.getChildContext || (n = /* @__PURE__ */ new Set(), (s = {})[r.__c] = this, this.getChildContext = function() {
      return s;
    }, this.shouldComponentUpdate = function(o) {
      this.props.value != o.value && n.forEach(function(i) {
        i.__g |= 4, ut(i);
      });
    }, this.sub = function(o) {
      n.add(o);
      var i = o.componentWillUnmount;
      o.componentWillUnmount = function() {
        n.delete(o), i && i.call(o);
      };
    }), a.children;
  }
  return r.__c = "__cC" + br++, r.__ = e, r.Provider = (r.Consumer = function(a, n) {
    return a.children(n);
  }).contextType = r, r;
}
function za(e) {
  return e.children;
}
function Ha(e, r) {
  return he(za, { __P: r, children: e });
}
R = { __e: function(e, r, a, n) {
  for (var s, o, i; r = r.__; ) if ((s = r.__c) && !(1 & s.__g)) {
    s.__g |= 4;
    try {
      if ((i = (o = s.constructor) && o.getDerivedStateFromError) && s.setState(o.getDerivedStateFromError(e)), s.componentDidCatch && (s.componentDidCatch(e, n || {}), i = 1), i && 8 & s.__g) return void (s.__g |= 2);
    } catch (l) {
      e = l;
    }
  }
  throw Ze = 0, e;
} }, ur = 0, J.prototype.setState = function(e, r) {
  var a = this.__s;
  a && a != this.state || (a = this.__s = oe({}, this.state)), typeof e == "function" && (e = e(oe({}, a), this.props)), e && (oe(a, e), this.__v && (r && this.__k.push(r), ut(this)));
}, J.prototype.forceUpdate = function(e) {
  this.__v && (this.__g |= 4, e && this.__h.push(e), ut(this));
}, J.prototype.render = E, se = [], Ze = 0, pr = function(e, r) {
  return e.__v.__b - r.__v.__b;
}, Ke = Symbol(), fr = /(PointerCapture)$|Capture$/i, Nt = 0, ht = {}, br = 0;
var Ba = Symbol.for("pv"), Ea = 0;
function t(e, r, a, n, s, o) {
  r || (r = {});
  var i, l, c = r;
  if ("ref" in c && typeof e != "function") for (l in c = {}, r) l == "ref" ? i = r[l] : c[l] = r[l];
  var d = { type: e, props: c, key: a, ref: i, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: Ba, __v: --Ea, __i: -1, __u: 0 };
  return R.vnode && R.vnode(d), d;
}
var le, O, ct, Ut, pt = Object.is, we = 0, kr = [], ft = [], j = R, It = j.__b, qt = j.__r, Wt = j.diffed, Kt = j.__c, Gt = j.unmount, Yt = j.__;
function Ce(e, r) {
  j.__h && j.__h(O, e, we || r), we = 0;
  var a = O.__H || (O.__H = { __: [], __h: [] });
  return e >= a.__.length && a.__.push({}), a.__[e];
}
function z(e) {
  return we = 1, Mt(Ar, e);
}
function Mt(e, r, a) {
  var n = Ce(le++, 2);
  if (n.t = e, !n.__c && (n.__ = [a ? a(r) : Ar(void 0, r), function(o) {
    var i = (n.__N || n.__)[0], l = n.t(i, o);
    pt(i, l) || (n.__N = [l, n.__[1]], n.__c.setState({}));
  }], n.__c = O, !O.__f)) {
    O.__f = !0;
    var s = O.shouldComponentUpdate;
    O.shouldComponentUpdate = function(o, i, l) {
      var c = this.__H;
      if (!c) return !0;
      var d = !1, m = this.props != o;
      if (c.__.some(function(p) {
        p.__N && (d = !0, pt(p.__[0], p.__N[0]) || (m = !0));
      }), s) {
        var u = s.call(this, o, i, l);
        return d ? u || m : u;
      }
      return !d || m;
    };
  }
  return n.__;
}
function Y(e, r) {
  var a = Ce(le++, 3);
  !j.__s && Ft(a.__H, r) && (a.__P = !0, a.__ = e, a.u = r, O.__H.__h.push(a));
}
function Pe(e, r) {
  var a = Ce(le++, 4);
  !j.__s && Ft(a.__H, r) && (a.__P = !1, a.__ = e, a.u = r, O.__h.push(a));
}
function ge(e) {
  return we = 5, ee(function() {
    return { current: e };
  }, []);
}
function Nr(e, r, a) {
  we = 6, Pe(function() {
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
function ee(e, r) {
  var a = Ce(le++, 7);
  return Ft(a.__H, r) && (a.__ = e(), a.__H = r), a.__;
}
function ye(e, r) {
  return we = 8, ee(function() {
    return e;
  }, r);
}
function ae(e) {
  var r = O.context[e.__c], a = Ce(le++, 9);
  return a.c = e, r ? (a.__ == null && (a.__ = !0, r.sub(O)), r.props.value) : e.__;
}
function Cr(e, r) {
  j.useDebugValue && j.useDebugValue(r ? r(e) : e);
}
function Sr() {
  var e = Ce(le++, 11);
  if (!e.__) {
    for (var r = O.__v; !r.__m && r.__; ) r = r.__;
    var a = r.__m || (r.__m = [0, 0]);
    e.__ = "P" + a[0] + "-" + a[1]++;
  }
  return e.__;
}
function ja() {
  var e;
  do {
    for (; e = ft.shift(); ) try {
      Le(e);
    } catch (a) {
      j.__e(a, { __: (e = e.__P) && e.__v });
    }
    for (; e = kr.shift(); ) {
      var r = e.__H;
      if (e.__P && r) try {
        r.__h.some(Le), r.__h.some(bt), r.__h = [];
      } catch (a) {
        r.__h = [], j.__e(a, e.__v);
      }
    }
  } while (ft.length);
}
j.__b = function(e) {
  O = null, It && It(e);
}, j.__ = function(e, r) {
  e && r.__k && r.__k.__m && (e.__m = r.__k.__m), Yt && Yt(e, r);
}, j.__r = function(e) {
  qt && qt(e), le = 0;
  var r = (O = e.__c).__H;
  r && (ct == O ? O.__h = [] : (r.__h.some(Le), r.__h.some(bt), le = 0), r.__h = [], r.__.some(function(a) {
    a.__N && (a.__ = a.__N), a.u = a.__N = void 0;
  })), ct = O;
}, j.diffed = function(e) {
  Wt && Wt(e);
  var r = e.__c;
  r && r.__H && (r.__H.__h.length && Zt(kr.push(r)), r.__H.__.some(function(a) {
    a.u && (a.__H = a.u);
  })), ct = O = null;
}, j.__c = function(e, r) {
  r.some(function(a) {
    try {
      a.__h.some(Le), a.__h = a.__h.filter(function(n) {
        return !n.__ || bt(n);
      });
    } catch (n) {
      a.__h = [function() {
        throw n;
      }];
    }
  }), Kt && Kt(e, r);
}, j.unmount = function(e) {
  Gt && Gt(e);
  var r, a, n = e.__c;
  n && n.__H && (n.__H.__.some(function(s) {
    try {
      if (s.__P && s.__c) {
        if (a === void 0) {
          for (a = e.__; a && (!a.__c || !a.__c.__P); ) a = a.__;
          a = a && a.__c;
        }
        s.__P = a, Zt(ft.push(s));
      } else Le(s);
    } catch (o) {
      r = o;
    }
  }), n.__H = void 0, r && j.__e(r, n.__v));
};
var Xt = typeof requestAnimationFrame == "function";
function Oa(e) {
  var r, a = function() {
    clearTimeout(n), Xt && cancelAnimationFrame(r), setTimeout(e);
  }, n = setTimeout(a, 35);
  Xt && (r = requestAnimationFrame(a));
}
function Zt(e) {
  e != 1 && Ut == j.requestAnimationFrame || ((Ut = j.requestAnimationFrame) || Oa)(ja);
}
function Le(e) {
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
function Ar(e, r) {
  return typeof r == "function" ? r(e) : r;
}
var Qt = function(e, r, a) {
  return e == null ? null : ue(ue(e).map(r.bind(a)));
}, Ua = { map: Qt, forEach: Qt, count: function(e) {
  return e ? ue(e).length : 0;
}, only: function(e) {
  var r = ue(e);
  if (r.length != 1) throw "Children.only";
  return r[0];
}, toArray: ue }, et = Object.assign;
function gt(e, r) {
  for (var a in e) if (a != "__source" && e[a] !== r[a]) return !0;
  for (var n in r) if (n != "__source" && !(n in e)) return !0;
  return !1;
}
var Ia = /^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;
function qa() {
  function e(r, a) {
    this.props = r, this.context = a;
  }
  return (e.prototype = new J()).isPureReactComponent = !0, e.prototype.shouldComponentUpdate = function(r, a) {
    return gt(this.props, r) || gt(this.state, a);
  }, e;
}
var Wa = /* @__PURE__ */ qa(), Ka = Symbol.for("react.forward_ref");
function K(e) {
  function r(a) {
    var n = et({}, a);
    return delete n.ref, e(n, a.ref || null);
  }
  return r.$$typeof = Ka, r.render = e, r.prototype.isReactComponent = !0, r.displayName = "ForwardRef(" + (e.displayName || e.name) + ")", r;
}
function $r(e) {
  e();
}
function Mr(e) {
  return e;
}
function Fr() {
  return [!1, $r];
}
var Tr = Pe;
function Ga(e) {
  var r = ge(e);
  return r.current = e, function() {
    return r.current.apply(void 0, arguments);
  };
}
function Ya(e, r) {
  function a(s) {
    var o = this.props.ref;
    return o != s.ref && o && (typeof o == "function" ? o(null) : o.current = null), r ? !r(this.props, s) || o != s.ref : gt(this.props, s);
  }
  function n(s) {
    return this.shouldComponentUpdate = a, re(e, s);
  }
  return n.displayName = "Memo(" + (e.displayName || e.name) + ")", n.prototype.isReactComponent = !0, n.type = e, n;
}
function Dr(e, r) {
  var a = Ha(e, r);
  return a.containerInfo = r, a;
}
var _e, Ye, Jt, Vr = Symbol.for("react.element"), Xa = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, Za = /[A-Z0-9]/g, Qa = typeof document < "u", Lr = /* @__PURE__ */ Pr(function(e, r, a) {
  var n = R.__s || Ye ? (a || r)() : r(), s = z({ t: { __: n, u: r } }), o = s[0].t, i = s[1];
  return Pe(function() {
    o.__ = n, o.u = r, dt(o) && i({ t: o });
  }, [e, n, r]), Y(function() {
    return dt(o) && i({ t: o }), e(function() {
      dt(o) && i({ t: o });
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
var Ja = function(e) {
  return /fil|che|rad/.test(e);
};
function Rr(e, r, a) {
  return r.__k == null && (r.textContent = ""), $t(e, r), typeof a == "function" && a(), e ? e.__c : null;
}
function en(e, r, a) {
  return Pa(e, r), typeof a == "function" && a(), e ? e.__c : null;
}
J.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
  Object.defineProperty(J.prototype, e, { configurable: !0, get: function() {
    return this["UNSAFE_" + e];
  }, set: function(r) {
    Object.defineProperty(this, e, { configurable: !0, writable: !0, value: r });
  } });
});
var er = R.event;
R.event = function(e) {
  return er && (e = er(e)), e.persist = function() {
  }, e.isPropagationStopped = function() {
    return this.cancelBubble;
  }, e.isDefaultPrevented = function() {
    return this.defaultPrevented;
  }, e.nativeEvent = e;
};
var tn = { configurable: !0, get: function() {
  return this.class;
} }, tr = R.vnode;
function Pr(e) {
  if (!Jt) {
    Jt = !0;
    var r = R.__r;
    R.__r = function(n) {
      r && r(n), 32 & n.__u && (Ye = n), _e = n.__c;
    };
    var a = R.diffed;
    R.diffed = function(n) {
      a && a(n), _e = null, Ye == n && (Ye = null);
    };
  }
  return e;
}
R.vnode = function(e) {
  if (typeof e.type == "string") (function(n) {
    var s = n.props, o = n.type, i = {}, l = o.indexOf("-") == -1;
    for (var c in s) {
      var d = s[c];
      if (!(c == "value" && "defaultValue" in s && d == null || Qa && c == "children" && o == "noscript" || c == "class" || c == "className")) {
        if (c == "style" && d && d.constructor == Object) {
          var m = void 0;
          for (var u in d) typeof d[u] != "number" || Ia.test(u) || (m || (m = d = et({}, d)), d[u] += "px");
        } else if (c == "defaultValue" && "value" in s && s.value == null) c = "value";
        else if (c == "download" && d === !0) d = "";
        else if (c == "translate" && d === "no") d = !1;
        else if (c[0] == "o" && c[1] == "n") {
          var p = c.toLowerCase();
          p == "ondoubleclick" ? c = "ondblclick" : p != "onchange" || o != "input" && o != "textarea" || Ja(s.type) ? p == "onfocus" ? c = "onfocusin" : p == "onblur" && (c = "onfocusout") : p = c = "oninput", p == "oninput" && i[c = p] && (c = "oninputCapture");
        } else l && Xa.test(c) ? c = c.replace(Za, "-$&").toLowerCase() : d === null && (d = void 0);
        i[c] = d;
      }
    }
    if (o == "select") {
      var h = i.defaultValue != null ? i.defaultValue : i.multiple && Array.isArray(i.value) ? i.value : null;
      h != null && (i.value = ue(s.children).forEach(function(f) {
        f.props.selected = i.multiple ? h.indexOf(f.props.value) != -1 : h == f.props.value;
      }));
    }
    s.class && !s.className ? (i.class = s.class, Object.defineProperty(i, "className", tn)) : s.className && (i.class = i.className = s.className), n.props = i;
  })(e);
  else if (typeof e.type == "function" && ("ref" in e.props && "prototype" in e.type && e.type.prototype.render && (e.ref = e.props.ref, delete e.props.ref), e.type.defaultProps)) {
    var r = et({}, e.props);
    for (var a in e.type.defaultProps) r[a] === void 0 && (r[a] = e.type.defaultProps[a]);
    e.props = r;
  }
  e.ref && !("ref" in e.props) && Object.defineProperty(e.props, "ref", { value: e.ref, configurable: !0, writable: !0 }), e.$$typeof = Vr, tr && tr(e);
};
var zr = /* @__PURE__ */ Pr(function(e) {
  if (e.then) {
    if (e.status == "fulfilled") return e.value;
    throw e.status == "rejected" ? e.reason : (e.status || (e.status = "pending", e.then(function(n) {
      e.status = "fulfilled", e.value = n;
    }, function(n) {
      e.status = "rejected", e.reason = n;
    })), e);
  }
  var r = e.__c, a = _e.__n[r];
  return a ? (_e[r] || (_e[r] = !0, a.sub(_e)), a.props.value) : e.__;
}), rn = { ReactCurrentDispatcher: { current: { readContext: zr, useCallback: ye, useContext: ae, useDebugValue: Cr, useDeferredValue: Mr, useEffect: Y, useId: Sr, useImperativeHandle: Nr, useInsertionEffect: Tr, useLayoutEffect: Pe, useMemo: ee, useReducer: Mt, useRef: ge, useState: z, useSyncExternalStore: Lr, useTransition: Fr } } }, an = Symbol.for("pv");
function Hr(e, r, a) {
  if (e) {
    var n = e.__c && e.__c.__H;
    n && (n.__.forEach(function(s) {
      s.__P != null && (typeof s.__c == "function" && s.__c(), s.__c = s.__H = void 0);
    }), n.__h = e.__c.__h = []), typeof e.type == "string" && (e.__u |= 8), (e = et({ constructor: an }, e)).__c != null && (e.__c.__P == a && (e.__c.__P = r), e.__c.__g |= 4, e.__c = e.ref = null), e.__k = e.__k && e.__k.map(function(s) {
      return Hr(s, r, a);
    });
  }
  return e;
}
function Br(e, r, a) {
  return e && a && (e.__v = null, e.__k = e.__k && e.__k.map(function(n) {
    return Br(n, r, a);
  }), e.__c && e.__c.__P == r && (e.__e && a.appendChild(e.__e), e.__c.__g |= 4, e.__c.__P = a)), e;
}
function nn() {
  function e() {
    this.__u = 0, this.i = null, this.__b = null;
  }
  return (function() {
    var r = R.__e;
    R.__e = function(n, s, o, i) {
      if (n && n.then) {
        for (var l, c = s; c = c.__; ) if ((l = c.__c) && l.__c) return o && !o.__c && (s.__c.__H = void 0), l.__c(n, s);
      }
      r(n, s, o, i);
    };
    var a = R.unmount;
    R.unmount = function(n) {
      var s = n.__c;
      s && s.__R && s.__R(), a && a(n);
    };
  })(), (e.prototype = new J()).__c = function(r, a) {
    var n = this, s = a.__c;
    this.i == null && (this.i = []), this.i.push(s);
    var o = !1, i = function() {
      !o && n.__P && (o = !0, s.__R = null, c());
    };
    s.__R = i;
    var l = s.__P;
    s.__P = null;
    var c = function() {
      if (!--n.__u) {
        if (n.state.__a) {
          var d = n.state.__a;
          n.__v.__k[0] = Br(d, d.__c.__P, d.__c.__O);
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
        var n = document.createElement("div"), s = this.__v.__k[0].__c;
        this.__v.__k[0] = Hr(this.__b, n, s.__O = s.__P);
      }
      this.__b = null;
    }
    return [re(E, null, a.__a ? null : r.children), a.__a && re(E, null, r.fallback)];
  }, e;
}
var sn = /* @__PURE__ */ nn();
function on(e) {
  var r, a, n, s = null;
  function o(i) {
    if (r || (r = e()).then(function(l) {
      l && (s = l.default || l), n = !0;
    }, function(l) {
      a = l, n = !0;
    }), a) throw a;
    if (!n) throw r;
    return s ? re(s, i) : null;
  }
  return o.displayName = "Lazy", o;
}
function ln(e) {
  return re.bind(null, e);
}
function ke(e) {
  return !!e && e.$$typeof === Vr;
}
function cn(e) {
  return ke(e) && e.type == E;
}
function dn(e) {
  return !!e && typeof e.displayName == "string" && e.displayName.indexOf("Memo(") == 0;
}
function mn(e) {
  return ke(e) ? $a.apply(null, arguments) : e;
}
function Er(e) {
  return !!e.__k && ($t(null, e), !0);
}
function hn(e) {
  return e && (e.__v && e.__v.__e || e.nodeType == 1 && e) || null;
}
var un = function(e, r) {
  var a, n = R.debounceRendering;
  R.debounceRendering = function(o) {
    a = o;
  };
  try {
    var s = e(r);
    return a && a(), s;
  } finally {
    R.debounceRendering = n;
  }
};
function pn(e, r) {
  return e(r);
}
var G = { useState: z, useId: Sr, useReducer: Mt, useEffect: Y, useLayoutEffect: Pe, useInsertionEffect: Tr, useTransition: Fr, useDeferredValue: Mr, useSyncExternalStore: Lr, useEffectEvent: Ga, startTransition: $r, useRef: ge, useImperativeHandle: Nr, useMemo: ee, useCallback: ye, useContext: ae, use: zr, useDebugValue: Cr, version: "19.0.0", Children: Ua, render: Rr, hydrate: en, unmountComponentAtNode: Er, createPortal: Dr, createElement: re, createContext: nt, createFactory: ln, cloneElement: mn, createRef: Ma, Fragment: E, isValidElement: ke, isElement: ke, isFragment: cn, isMemo: dn, findDOMNode: hn, Component: J, PureComponent: Wa, memo: Ya, forwardRef: K, flushSync: un, unstable_batchedUpdates: pn, StrictMode: E, Suspense: sn, lazy: on, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: rn };
function fn(e) {
  return {
    // eslint-disable-next-line
    render: function(r) {
      Rr(r, e);
    },
    // eslint-disable-next-line
    unmount: function() {
      Er(e);
    }
  };
}
const jr = nt(null);
function bn() {
  return ae(jr) ?? void 0;
}
const gn = ({ container: e, children: r }) => /* @__PURE__ */ t(jr.Provider, { value: e, children: r });
class xn extends J {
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
function vn(e) {
  const r = new CSSStyleSheet();
  try {
    r.replaceSync(e);
  } catch (a) {
    console.warn("[HassBridge] Failed to construct CSSStyleSheet synchronously:", a);
  }
  return r;
}
function _n(e, r, a) {
  if ("adoptedStyleSheets" in e && Array.isArray(e.adoptedStyleSheets))
    e.adoptedStyleSheets = [...e.adoptedStyleSheets, r];
  else {
    const n = document.createElement("style");
    n.textContent = a, e.appendChild(n);
  }
}
function Or(e) {
  const { component: r, styles: a, onHassChange: n, cardSize: s = 4, getStubConfig: o } = e, i = vn(a);
  class l extends HTMLElement {
    constructor() {
      super(), this._shadowRoot = this.attachShadow({ mode: "open" }), _n(this._shadowRoot, i, a), this._appContainer = document.createElement("div"), this._appContainer.className = "ha-react-app-root w-full min-h-full dark", this._portalContainer = document.createElement("div"), this._portalContainer.className = "ha-react-portal-root dark", this._shadowRoot.appendChild(this._appContainer), this._shadowRoot.appendChild(this._portalContainer);
    }
    // --- Home Assistant Card Lifecycle ---
    setConfig(d) {
      this._config = d, this._render();
    }
    getCardSize() {
      return typeof s == "function" && this._config ? s(this._config) : typeof s == "number" ? s : 4;
    }
    static getStubConfig(d, m) {
      return o ? o(d, m) : {};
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
      this._root || (this._root = fn(this._appContainer)), this._syncTheme(), this._render();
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
        /* @__PURE__ */ t(xn, { name: m, children: /* @__PURE__ */ t(gn, { container: this._portalContainer, children: /* @__PURE__ */ t(r, { ...d }) }) })
      );
    }
  }
  return l;
}
const rr = (e) => {
  let r;
  const a = /* @__PURE__ */ new Set(), n = (d, m) => {
    const u = typeof d == "function" ? d(r) : d;
    if (!Object.is(u, r)) {
      const p = r;
      r = m ?? (typeof u != "object" || u === null) ? u : Object.assign({}, r, u), a.forEach((h) => h(r, p));
    }
  }, s = () => r, l = { setState: n, getState: s, getInitialState: () => c, subscribe: (d) => (a.add(d), () => a.delete(d)) }, c = r = e(n, s, l);
  return l;
}, yn = ((e) => e ? rr(e) : rr), wn = (e) => e;
function kn(e, r = wn) {
  const a = G.useSyncExternalStore(
    e.subscribe,
    G.useCallback(() => r(e.getState()), [e, r]),
    () => r(e.getInitialState())
  );
  return G.useDebugValue(a), a;
}
const ar = (e) => {
  const r = yn(e), a = (n) => kn(r, n);
  return Object.assign(a, r), a;
}, Nn = ((e) => e ? ar(e) : ar);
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
function Cn(e) {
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
  }, s = {
    runningSlot: U(r.running_slot) || U(r.active_slot) || U(r.slot),
    targetSlot: U(r.target_slot),
    otaState: U(r.ota_state),
    flashStatus: r.flash_status,
    rollbackReason: U(r.reason) || U(r.rollback_reason),
    revertedSlot: U(r.reverted_slot),
    attemptedVersion: U(r.attempted_version)
  }, o = I(r.cold_voltage), i = I(r.v_cold_mv), l = o !== void 0 ? o : i !== void 0 ? i / 1e3 : void 0, c = U(r.hvac_lib_version) || U(r.driver_lib), d = U(r.hvac_driver) || U(r.driver_name), m = {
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
    ota: s,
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
function Te(e) {
  return {
    ...e,
    telemetry: Cn(e.advanced_telemetry)
  };
}
const ve = /* @__PURE__ */ new Map(), Sn = (e, r) => ({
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
        (o) => {
          if (!(!o || !o.event))
            switch (o.event) {
              case "snapshot":
              case "fleet_updated": {
                const i = o.data, c = (i?.managed_nodes || o.managed_nodes || []).map(Te), d = i?.unmanaged_candidates || o.unmanaged_candidates || [], m = i?.summary || null;
                e((u) => {
                  const p = { ...u.selectedBrands }, h = { ...u.selectedVersions };
                  for (const f of c) {
                    !p[f.node_id] && f.brand && (p[f.node_id] = f.brand);
                    const g = f.latest_version || f.installed_version;
                    !h[f.node_id] && g && (h[f.node_id] = g);
                  }
                  return {
                    fleetNodes: c,
                    unmanagedCandidates: d,
                    fleetSummary: m,
                    isLoading: !1,
                    selectedBrands: p,
                    selectedVersions: h
                  };
                });
                break;
              }
              case "ota_progress": {
                const { node_id: i, entry_id: l, in_progress: c, progress: d, status: m, state: u, flash_status: p } = o.data, h = c === !1 || u === "completed" || u === "failed", f = u === "completed" || !!m && m.includes("[Sealed]");
                e((g) => ({
                  fleetNodes: g.fleetNodes.map((v) => v.node_id === i || l && v.entry_id === l || v.clean_mac && i && i.includes(v.clean_mac) ? {
                    ...v,
                    ota_in_progress: !h && !!c,
                    ota_state: u || v.ota_state,
                    ota_progress: d,
                    status_message: m,
                    flash_status: p || (f ? "verified" : v.flash_status)
                  } : v)
                }));
                break;
              }
              case "action_progress": {
                const { node_id: i, entry_id: l, in_progress: c, progress: d, status: m, state: u } = o.data, p = c === !1 || u === "completed" || u === "failed";
                e((h) => ({
                  fleetNodes: h.fleetNodes.map((f) => f.node_id === i || l && f.entry_id === l || f.clean_mac && i && i.includes(f.clean_mac) ? {
                    ...f,
                    action_in_progress: !p && !!c,
                    action_state: u || f.action_state,
                    action_progress: typeof d == "number" ? d : f.action_progress,
                    status_message: m
                  } : f)
                }));
                break;
              }
              case "node_status": {
                const { node_id: i, entry_id: l, is_online: c } = o.data;
                e((d) => ({
                  fleetNodes: d.fleetNodes.map((m) => m.node_id === i || l && m.entry_id === l || m.clean_mac && i && i.includes(m.clean_mac) ? { ...m, is_online: c } : m)
                }));
                break;
              }
              case "node_registered":
              case "node_updated": {
                const i = Te(o.data.node);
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
                const { node_id: i } = o.data;
                e((l) => ({
                  fleetNodes: l.fleetNodes.filter((c) => c.node_id !== i)
                }));
                break;
              }
              case "candidates_updated": {
                e({ unmanagedCandidates: o.data.candidates || [] });
                break;
              }
              case "telemetry_updated": {
                const { node_id: i, advanced_telemetry: l } = o.data;
                e((c) => ({
                  fleetNodes: c.fleetNodes.map(
                    (d) => d.node_id === i || d.entry_id === i ? Te({ ...d, advanced_telemetry: l }) : d
                  )
                }));
                break;
              }
            }
        },
        { type: "linkerlabs/fleet/subscribe" }
      );
    } catch (s) {
      return s?.code === "unknown_command" ? (console.debug("LinkerLabs fleet subscription endpoint not registered; backend integration not yet active."), e({ isLoading: !1 }), () => {
      }) : (console.warn("WebSocket subscription fallback to polling:", s), await n(), () => {
      });
    }
  },
  fetchFleet: async (a = !1) => {
    const { hass: n } = r();
    if (!n) return;
    a || e({ isLoading: !0 });
    const s = await q(n, {
      type: "linkerlabs/fleet/get_devices"
    });
    if (s) {
      const i = (s.managed_nodes || []).map(Te), l = s.unmanaged_candidates || [], c = s.summary || null;
      e((d) => {
        const m = { ...d.selectedBrands }, u = { ...d.selectedVersions };
        for (const p of i) {
          !m[p.node_id] && p.brand && (m[p.node_id] = p.brand);
          const h = p.latest_version || p.installed_version;
          !u[p.node_id] && h && (u[p.node_id] = h);
        }
        return {
          fleetNodes: i,
          unmanagedCandidates: l,
          fleetSummary: c,
          isLoading: !1,
          selectedBrands: m,
          selectedVersions: u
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
      } catch (s) {
        console.error("Fleet refresh failed:", s);
      } finally {
        e({ isRefreshing: !1 });
      }
    }
  },
  probeNode: async (a) => {
    const { hass: n, fetchFleet: s } = r();
    if (!n) return;
    const o = {
      type: "linkerlabs/fleet/probe_node"
    };
    a && (o.entry_id = a), await q(n, o), await s(!0);
  },
  restartNode: async (a) => {
    const { hass: n } = r();
    return n ? (await q(n, {
      type: "linkerlabs/fleet/restart_node",
      entry_id: a
    }))?.success ?? !1 : !1;
  },
  adoptCandidate: async (a) => {
    const { hass: n, unmanagedCandidates: s, fetchFleet: o } = r(), i = s.find(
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
    return l && l.success !== !1 ? (await o(!0), !0) : !1;
  },
  requestDiagnostics: async (a, n) => {
    const { minIntervalMs: s = 0, timeout: o = 4, subpath: i = "live" } = n || {}, l = r(), c = l.fleetNodes.find(
      (f) => f.entry_id === a || f.node_id === a
    ), d = c?.node_id || a, m = c?.entry_id || a, u = l.telemetryTimestamps[m] || l.telemetryTimestamps[d] || 0;
    if (s > 0 && Date.now() - u < s && c?.advanced_telemetry && Object.keys(c.advanced_telemetry).length > 0)
      return c.advanced_telemetry;
    const p = ve.get(m) || ve.get(d);
    if (p)
      return p;
    e((f) => ({
      isFetchingTelemetry: {
        ...f.isFetchingTelemetry,
        [m]: !0,
        [d]: !0
      }
    }));
    const h = (async () => {
      try {
        const { hass: f } = r(), g = new Promise((w, b) => {
          setTimeout(() => b(new Error("Telemetry request timeout")), (o + 2) * 1e3);
        }), v = q(f, {
          type: "linkerlabs/node/request_diagnostics",
          entry_id: m,
          timeout: o,
          subpath: i
        }), y = await Promise.race([v, g]);
        if (y?.diagnostics) {
          const w = Date.now();
          return e((b) => ({
            telemetryTimestamps: {
              ...b.telemetryTimestamps,
              [m]: w,
              [d]: w
            },
            fleetNodes: b.fleetNodes.map(
              (k) => k.entry_id === m || k.node_id === d ? Te({ ...k, advanced_telemetry: { ...k.advanced_telemetry || {}, ...y.diagnostics } }) : k
            )
          })), y.diagnostics;
        }
        return null;
      } catch {
        return null;
      } finally {
        ve.delete(m), ve.delete(d), e((f) => ({
          isFetchingTelemetry: {
            ...f.isFetchingTelemetry,
            [m]: !1,
            [d]: !1
          }
        }));
      }
    })();
    return ve.set(m, h), ve.set(d, h), h;
  },
  setVerboseDebug: async (a, n) => {
    const { hass: s, fleetNodes: o } = r(), i = o.find(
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
      const d = await q(s, {
        type: "linkerlabs/node/set_verbose_debug",
        entry_id: c,
        enabled: n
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
    const { hass: s } = r();
    return (await q(s, {
      type: "linkerlabs/node/save_metadata",
      entry_id: a,
      ...n
    }))?.success ? (e((i) => ({
      fleetNodes: i.fleetNodes.map(
        (l) => l.entry_id === a || l.node_id === a ? { ...l, ...n } : l
      )
    })), !0) : !1;
  }
}), An = (e, r) => ({
  selectedBrands: {},
  selectedVersions: {},
  submitting: {},
  errors: {},
  changelogCache: {},
  setSelectedBrand: (a, n) => {
    e((s) => {
      const i = { selectedBrands: { ...s.selectedBrands, [a]: n } }, l = s.fleetNodes.find(
        (c) => c.node_id === a || c.clean_mac === a || c.entry_id === a
      );
      if (l) {
        const c = n.toLowerCase(), d = l.brand_available_versions?.[c], m = d && d.length > 0 ? d : c === (l.brand ? l.brand.toLowerCase() : "") ? l.available_versions : [];
        m.length > 0 && (i.selectedVersions = {
          ...s.selectedVersions,
          [a]: m[0]
        });
      }
      return i;
    });
  },
  setSelectedVersion: (a, n) => {
    e((s) => ({
      selectedVersions: { ...s.selectedVersions, [a]: n }
    }));
  },
  flashNode: async (a) => {
    const { hass: n, selectedBrands: s, selectedVersions: o, fetchFleet: i } = r();
    if (!n?.connection) return;
    const l = s[a.node_id] || a.brand, c = o[a.node_id] || a.latest_version;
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
  flashEntity: async (a, n, s) => {
    const { hass: o } = r();
    if (o) {
      e((i) => ({
        submitting: { ...i.submitting, [a]: !0 },
        errors: { ...i.errors, [a]: "" }
      }));
      try {
        await o.callService("linkerlabs", "flash_firmware", {
          entity_id: a,
          target_brand: n,
          target_version: s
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
    const { hass: n, fleetNodes: s, fetchFleet: o } = r(), i = s.find(
      (c) => c.node_id === a || c.entry_id === a
    );
    if (!i || !n) return !1;
    const l = await q(n, {
      type: "linkerlabs/fleet/rollback_node",
      entry_id: i.entry_id,
      node_id: i.node_id
    });
    return l && l.success !== !1 ? (await o(!0), !0) : !1;
  },
  dismissRollbackAlert: async (a) => {
    const { hass: n, fleetNodes: s, fetchFleet: o } = r(), i = s.find(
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
    return l && l.success !== !1 ? (await o(!0), !0) : !1;
  },
  cancelFlash: async (a) => {
    const { hass: n, fleetNodes: s, fetchFleet: o } = r(), i = s.find(
      (c) => c.node_id === a || c.entry_id === a
    );
    if (!i || !n) return !1;
    const l = await q(n, {
      type: "linkerlabs/fleet/cancel_flash",
      entry_id: i.entry_id,
      node_id: i.node_id
    });
    return l && l.success !== !1 ? (await o(!0), !0) : !1;
  },
  batchFlash: async (a, n, s) => {
    const { hass: o, fleetNodes: i, fetchFleet: l } = r();
    if (!o) return;
    const c = s ? i.filter((m) => s.includes(m.node_id)) : i.filter((m) => m.is_online !== !1);
    if (c.length === 0) return;
    const d = c.map((m) => m.node_id);
    e((m) => {
      const u = { ...m.submitting };
      for (const p of c)
        u[p.node_id] = !0, u[p.entry_id] = !0;
      return { submitting: u };
    });
    try {
      await q(o, {
        type: "linkerlabs/fleet/batch_flash",
        node_ids: d,
        target_version: a,
        target_brand: n
      });
    } catch (m) {
      const u = m instanceof Error ? m.message : String(m);
      e((p) => {
        const h = { ...p.errors };
        for (const f of c)
          h[f.node_id] = u;
        return { errors: h };
      });
    } finally {
      e((m) => {
        const u = { ...m.submitting };
        for (const p of c)
          u[p.node_id] = !1, u[p.entry_id] = !1;
        return { submitting: u };
      });
    }
    await l(!0);
  },
  getReleaseNotes: async (a, n) => {
    const { hass: s, changelogCache: o } = r(), i = a || "latest", l = n ? `${n}/${i}` : i;
    if (o[l])
      return o[l];
    const c = await q(s, {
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
}), $n = (e, r) => ({
  subscribeTerminal: async (a, n, s, o) => {
    const { hass: i } = r();
    if (!i?.connection) return () => {
    };
    try {
      return await i.connection.subscribeMessage(
        (c) => {
          c?.type === "line" && c.line ? n(c.line) : c?.type === "history" && Array.isArray(c.history) ? s?.(c.history) : c?.type === "state" && c.state && o?.(c.state, c.detail);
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
  sendTerminalData: async (a, n) => (await q(r().hass, {
    type: "linkerlabs/terminal/send",
    entry_id: a,
    data: n
  }))?.success ?? !1
}), Mn = (e, r) => ({
  expandedNodes: /* @__PURE__ */ new Set(),
  searchQuery: "",
  filterStatus: "all",
  activeModal: { type: null, node: null },
  mockAllUpdatesAvailable: !1,
  setSearchQuery: (a) => e({ searchQuery: a }),
  setFilterStatus: (a) => e({ filterStatus: a }),
  toggleMockAllUpdates: () => e((a) => ({ mockAllUpdatesAvailable: !a.mockAllUpdatesAvailable })),
  toggleAccordion: (a) => {
    const { expandedNodes: n, fleetNodes: s, probeNode: o } = r(), i = new Set(n);
    if (i.has(a))
      i.delete(a);
    else {
      i.add(a);
      const l = s.find((c) => c.node_id === a);
      l && l.is_online && o(l.entry_id);
    }
    e({ expandedNodes: i });
  },
  expandAll: () => {
    const { fleetNodes: a, focusNode: n } = r();
    e({ expandedNodes: new Set(a.map((s) => s.node_id)) }), n(null);
  },
  collapseAll: () => {
    const { focusNode: a } = r();
    e({ expandedNodes: /* @__PURE__ */ new Set() }), a(null);
  },
  setActiveModal: (a, n = null, s) => {
    e({ activeModal: { type: a, node: n ?? null, targetVersion: s } });
  }
}), N = Nn((e, r, a) => ({
  hass: null,
  setHass: (n) => {
    e({ hass: n });
  },
  ...Sn(e, r),
  ...An(e, r),
  ...$n(e, r),
  ...Mn(e, r)
}));
function Ur(e) {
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
function Ir(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { bars: 0, label: "", raw: null, color: "text-ha-muted" };
  const r = String(e), a = typeof e == "number" ? e : parseInt(r, 10);
  return isNaN(a) ? { bars: 0, label: "", raw: null, color: "text-ha-muted" } : a >= -60 ? { bars: 4, label: `${a} dBm (Excellent)`, raw: `${a} dBm`, color: "text-emerald-400" } : a >= -70 ? { bars: 3, label: `${a} dBm (Good)`, raw: `${a} dBm`, color: "text-emerald-400" } : a >= -80 ? { bars: 2, label: `${a} dBm (Fair)`, raw: `${a} dBm`, color: "text-amber-400" } : { bars: 1, label: `${a} dBm (Weak)`, raw: `${a} dBm`, color: "text-rose-400" };
}
function Fn(e, r) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { status: "normal", label: "", volts: null, badgeClass: "text-ha-muted" };
  const a = typeof e == "number" ? e : parseFloat(String(e));
  return isNaN(a) ? { status: "normal", label: "", volts: null, badgeClass: "text-ha-muted" } : r ? { status: "critical", label: "Fault", volts: a, badgeClass: "text-rose-400 font-bold" } : a >= 3.15 && a <= 3.45 ? { status: "normal", label: "OK", volts: a, badgeClass: "text-emerald-400 font-semibold" } : a >= 3 && a <= 3.6 ? { status: "warning", label: "Fault", volts: a, badgeClass: "text-rose-400 font-bold" } : a < 1 ? { status: "warning", label: "Bench", volts: a, badgeClass: "text-amber-400" } : { status: "critical", label: "Fault", volts: a, badgeClass: "text-rose-400 font-bold" };
}
function qr(e, r, a = {}) {
  const { withRelative: n = !1, withDatePrefix: s = !1, fallback: o = null } = a;
  if (!e) return o;
  try {
    const i = new Date(e);
    if (isNaN(i.getTime())) return o || e;
    const l = r?.locale, c = l?.time_zone || r?.config?.time_zone || void 0, d = l?.language || void 0, m = l?.time_format;
    let u, p;
    m === "12" ? u = !0 : m === "24" && (u = !1, p = "h23");
    const h = {
      timeZone: c,
      hour: m === "12" ? "numeric" : "2-digit",
      minute: "2-digit",
      second: "2-digit"
    };
    u !== void 0 && (h.hour12 = u), p !== void 0 && (h.hourCycle = p);
    const g = new Intl.DateTimeFormat(d, h).format(i), v = Date.now() - i.getTime(), y = Math.max(0, Math.floor(v / 1e3));
    let w = "";
    y < 60 ? w = "just now" : y < 3600 ? w = `${Math.floor(y / 60)}m ago` : y < 86400 ? w = `${Math.floor(y / 3600)}h ago` : w = `${Math.floor(y / 86400)}d ago`;
    let b = "";
    if (s) {
      const F = new Intl.DateTimeFormat(d, {
        timeZone: c,
        year: "numeric",
        month: "numeric",
        day: "numeric"
      }), V = F.format(i), _ = F.format(/* @__PURE__ */ new Date());
      if (V === _)
        b = "Today at ";
      else {
        const T = new Date(Date.now() - 864e5), H = F.format(T);
        V === H ? b = "Yesterday at " : b = `${new Intl.DateTimeFormat(d, {
          timeZone: c,
          month: "short",
          day: "numeric"
        }).format(i)}, `;
      }
    }
    const k = `${b}${g}`;
    return n ? `${k} (${w})` : k;
  } catch {
    return o || e;
  }
}
function Wr(e, r) {
  const n = N((s) => s.hass);
  return ee(() => {
    const s = e.is_online !== !1, o = e.advanced_telemetry || {}, i = o.supply_voltage != null ? Number(o.supply_voltage) : null, l = i == null, c = s && o.power_fault === !0, d = Fn(i, c), m = i != null ? `${i.toFixed(2)} V` : null, u = typeof o.cable_disconnected == "boolean" || typeof o.polarity_reversed == "boolean", p = s && o.cable_disconnected === !0, h = s && o.polarity_reversed === !0, f = s && (o.safe_recovery === !0 || o.bus_status === "safe_recovery"), g = o.hvac_lib_version || o.driver_lib, v = o.hvac_driver || o.driver_name, y = v ? `${v}${g ? ` (v${g})` : ""}` : g ? `v${g}` : null, w = s && u && !p && !h && !f, b = o.reset_reason || null, k = o.boot_count != null ? String(o.boot_count) : null, F = o.running_slot || e.active_slot || null, V = o.internal_temp_c != null ? `${Number(o.internal_temp_c).toFixed(1)} °C` : null, _ = o.free_heap_kb != null ? Math.round(Number(o.free_heap_kb)) : null, T = o.min_heap_kb != null ? Math.round(Number(o.min_heap_kb)) : null, H = o.outdoor_temp_c != null ? `${Number(o.outdoor_temp_c).toFixed(1)}°C` : null, A = o.compressor_frequency != null ? `${Math.round(Number(o.compressor_frequency))} Hz` : null, M = o.wifi_rssi == null && o.initial_rssi == null, C = o.wifi_rssi ?? o.initial_rssi ?? null, $ = Ir(C), X = o.uptime_s != null ? o.uptime_s : null, x = Ur(X), S = [];
    return c && S.push("24VAC / 3V3 Rail Power Fault Detected"), p && S.push("HVAC Comm Cable Disconnected or Silent"), h && S.push("HVAC UART Bus Polarity Reversed"), f && S.push(`Safe Recovery: HVAC Bus Isolated (${o.unstable_boots || 3} Crashes)`), {
      voltage: {
        raw: m,
        volts: d.volts,
        isFault: c,
        isFallback: l,
        health: d
      },
      bus: {
        hasBusInfo: u,
        cableDisconnected: p,
        polarityReversed: h,
        safeRecovery: f,
        port: y,
        isHealthy: w
      },
      silicon: {
        resetReason: b,
        bootCount: k,
        activeSlot: F,
        dieTemp: V,
        freeHeapKb: _,
        minHeapKb: T
      },
      hvac: {
        outdoorTemp: H,
        compressorHz: A
      },
      network: {
        wifiSignal: $,
        uptime: x,
        host: e.host,
        port: e.ota_port,
        isWifiFallback: M
      },
      hasAlert: S.length > 0,
      alertMessages: S
    };
  }, [e, n]);
}
function Dt(e, r) {
  const a = N((d) => d.mockAllUpdatesAvailable), n = typeof e == "object" && e !== null ? e.installed_version : e, s = typeof e == "object" && e !== null ? e.latest_version : r, o = Tt(n, s), i = !!a;
  return {
    hasUpdate: i || o,
    isRealUpdate: o,
    isMocked: i,
    targetVersion: o ? s || "" : i ? "v0.2.0-preview" : s || ""
  };
}
function nr(e, r, a) {
  if (a) return !0;
  const n = typeof e == "object" && e !== null ? e.installed_version : e, s = typeof e == "object" && e !== null ? e.latest_version : r;
  return Tt(n, s);
}
function Kr(e) {
  var r, a, n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (r = 0; r < s; r++) e[r] && (a = Kr(e[r])) && (n && (n += " "), n += a);
  } else for (a in e) e[a] && (n && (n += " "), n += a);
  return n;
}
function Gr() {
  for (var e, r, a = 0, n = "", s = arguments.length; a < s; a++) (e = arguments[a]) && (r = Kr(e)) && (n && (n += " "), n += r);
  return n;
}
const sr = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, or = Gr, Yr = (e, r) => (a) => {
  var n;
  if (r?.variants == null) return or(e, a?.class, a?.className);
  const { variants: s, defaultVariants: o } = r, i = Object.keys(s).map((d) => {
    const m = a?.[d], u = o?.[d];
    if (m === null) return null;
    const p = sr(m) || sr(u);
    return s[d][p];
  }), l = a && Object.entries(a).reduce((d, m) => {
    let [u, p] = m;
    return p === void 0 || (d[u] = p), d;
  }, {}), c = r == null || (n = r.compoundVariants) === null || n === void 0 ? void 0 : n.reduce((d, m) => {
    let { class: u, className: p, ...h } = m;
    return Object.entries(h).every((f) => {
      let [g, v] = f;
      return Array.isArray(v) ? v.includes({
        ...o,
        ...l
      }[g]) : {
        ...o,
        ...l
      }[g] === v;
    }) ? [
      ...d,
      u,
      p
    ] : d;
  }, []);
  return or(e, i, c, a?.class, a?.className);
};
function D(...e) {
  return Gr(e);
}
const Tn = Yr(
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
  return /* @__PURE__ */ t("div", { className: D(Tn({ variant: r }), e), ...a });
}
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Dn = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Xr = (...e) => e.filter((r, a, n) => !!r && r.trim() !== "" && n.indexOf(r) === a).join(" ").trim();
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Vn = {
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
const Ln = K(
  ({
    color: e = "currentColor",
    size: r = 24,
    strokeWidth: a = 2,
    absoluteStrokeWidth: n,
    className: s = "",
    children: o,
    iconNode: i,
    ...l
  }, c) => re(
    "svg",
    {
      ref: c,
      ...Vn,
      width: r,
      height: r,
      stroke: e,
      strokeWidth: n ? Number(a) * 24 / Number(r) : a,
      className: Xr("lucide", s),
      ...l
    },
    [
      ...i.map(([d, m]) => re(d, m)),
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
const P = (e, r) => {
  const a = K(
    ({ className: n, ...s }, o) => re(Ln, {
      ref: o,
      iconNode: r,
      className: Xr(`lucide-${Dn(e)}`, n),
      ...s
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
const Rn = [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
], be = P("Activity", Rn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pn = [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
], zn = P("ArrowDown", Pn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Hn = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m4.9 4.9 14.2 14.2", key: "1m5liu" }]
], Bn = P("Ban", Hn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const En = [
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
], jn = P("Bug", En);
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
], Un = P("Cable", On);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const In = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], Se = P("Check", In);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qn = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], Vt = P("ChevronDown", qn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Wn = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]], Kn = P("ChevronUp", Wn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Gn = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
], Lt = P("CircleAlert", Gn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Yn = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m16 12-4-4-4 4", key: "177agl" }],
  ["path", { d: "M12 16V8", key: "1sbj14" }]
], Xn = P("CircleArrowUp", Yn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zn = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], Z = P("CircleCheck", Zn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qn = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]], ir = P("Circle", Qn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jn = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
], es = P("Clock", Jn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ts = [
  ["path", { d: "M12 13v8", key: "1l5pq0" }],
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }]
], Zr = P("CloudUpload", ts);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rs = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], Qr = P("Copy", rs);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const as = [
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
], Ae = P("Cpu", as);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ns = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
], $e = P("FileText", ns);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ss = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M12 12v6", key: "3ahymv" }],
  ["path", { d: "m15 15-3-3-3 3", key: "15xj92" }]
], vt = P("FileUp", ss);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const os = [
  ["line", { x1: "6", x2: "6", y1: "3", y2: "15", key: "17qcm7" }],
  ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["path", { d: "M18 9a9 9 0 0 1-9 9", key: "n2h4wq" }]
], is = P("GitBranch", os);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ls = [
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
], Jr = P("HardDrive", ls);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const cs = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
], ds = P("History", cs);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ms = [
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
], Re = P("Layers", ms);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hs = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]], te = P("LoaderCircle", hs);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const us = [
  ["path", { d: "M12 16h.01", key: "1drbdi" }],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  [
    "path",
    {
      d: "M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z",
      key: "1fd625"
    }
  ]
], pe = P("OctagonAlert", us);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ps = [
  ["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", key: "1vaf9d" }],
  ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", key: "u1ii0m" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", key: "1j5fej" }],
  ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", key: "10b0cb" }]
], fs = P("Radio", ps);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bs = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], ea = P("RefreshCw", bs);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gs = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], ta = P("RotateCcw", gs);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xs = [
  ["path", { d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8", key: "1p45f6" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }]
], vs = P("RotateCw", xs);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _s = [
  [
    "path",
    {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
], ys = P("Save", _s);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ws = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
], ks = P("Search", ws);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ns = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
], Cs = P("Send", Ns);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ss = [
  [
    "path",
    {
      d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
      key: "1qme2f"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], ra = P("Settings", Ss);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const As = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  ["path", { d: "M12 16h.01", key: "1drbdi" }]
], aa = P("ShieldAlert", As);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $s = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], Ne = P("ShieldCheck", $s);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ms = [
  ["line", { x1: "4", x2: "4", y1: "21", y2: "14", key: "1p332r" }],
  ["line", { x1: "4", x2: "4", y1: "10", y2: "3", key: "gb41h5" }],
  ["line", { x1: "12", x2: "12", y1: "21", y2: "12", key: "hf2csr" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "3", key: "1kfi7u" }],
  ["line", { x1: "20", x2: "20", y1: "21", y2: "16", key: "1lhrwl" }],
  ["line", { x1: "20", x2: "20", y1: "12", y2: "3", key: "16vvfq" }],
  ["line", { x1: "2", x2: "6", y1: "14", y2: "14", key: "1uebub" }],
  ["line", { x1: "10", x2: "14", y1: "8", y2: "8", key: "1yglbp" }],
  ["line", { x1: "18", x2: "22", y1: "16", y2: "16", key: "1jxqpz" }]
], Fs = P("SlidersVertical", Ms);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ts = [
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
], Rt = P("Sparkles", Ts);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ds = [
  ["polyline", { points: "4 17 10 11 4 5", key: "akl6gq" }],
  ["line", { x1: "12", x2: "20", y1: "19", y2: "19", key: "q2wloq" }]
], _t = P("Terminal", Ds);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Vs = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
], Ls = P("Trash2", Vs);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Rs = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
], ze = P("TriangleAlert", Rs);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ps = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 5.17-2.69", key: "1dl1wf" }],
  ["path", { d: "M19 12.859a10 10 0 0 0-2.007-1.523", key: "4k23kn" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 4.177-2.643", key: "1grhjp" }],
  ["path", { d: "M22 8.82a15 15 0 0 0-11.288-3.764", key: "z3jwby" }],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
], zs = P("WifiOff", Ps);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Hs = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
], Bs = P("Wifi", Hs);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Es = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], Me = P("X", Es);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const js = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
], Pt = P("Zap", js), He = K(
  ({ className: e, variant: r = "default", padding: a = "default", ...n }, s) => {
    const o = {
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
        ref: s,
        className: D(
          "rounded-xl border transition-all font-sans",
          o[r],
          i[a],
          e
        ),
        ...n
      }
    );
  }
);
He.displayName = "OpenCard";
const Os = ({
  icon: e,
  title: r,
  subtitle: a,
  actions: n,
  className: s,
  onClick: o
}) => /* @__PURE__ */ t(
  "div",
  {
    onClick: o,
    className: D(
      "flex items-center justify-between gap-3 select-none",
      o && "cursor-pointer hover:opacity-90 transition-opacity",
      s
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
  className: s
}) => /* @__PURE__ */ t(
  "div",
  {
    className: D(
      "flex items-center justify-between gap-2 mb-2.5 select-none",
      s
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
  isMismatch: s = !1,
  mismatchReason: o,
  className: i,
  placeholderClassName: l,
  title: c
}) => {
  if (wt(e))
    return /* @__PURE__ */ t(
      "span",
      {
        className: D("text-ha-muted/60 font-mono select-none tracking-widest", l, i),
        title: c || "No telemetry received from node",
        children: n
      }
    );
  const d = r ? r(e) : e;
  return wt(d) ? /* @__PURE__ */ t(
    "span",
    {
      className: D("text-ha-muted/60 font-mono select-none tracking-widest", l, i),
      title: c || "No telemetry received from node",
      children: n
    }
  ) : /* @__PURE__ */ t(
    "span",
    {
      className: D(
        "inline-flex items-center gap-1",
        s && "text-amber-400 font-semibold",
        i
      ),
      title: s ? o || "Telemetry mismatch detected" : c,
      children: [
        /* @__PURE__ */ t("span", { children: [
          d,
          a ? ` ${a}` : ""
        ] }),
        s && /* @__PURE__ */ t(
          "span",
          {
            className: "inline-block w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse shrink-0",
            title: o || "Mismatch detected"
          }
        )
      ]
    }
  );
}, ce = ({
  icon: e,
  label: r,
  value: a,
  format: n,
  unit: s,
  badge: o,
  subValue: i,
  className: l,
  variant: c = "default"
}) => /* @__PURE__ */ t(
  "div",
  {
    className: D(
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
        o
      ] }),
      /* @__PURE__ */ t("div", { className: "text-ha-text font-semibold text-sm truncate", children: ke(a) && !s && !n ? a : /* @__PURE__ */ t(W, { value: a, format: n, unit: s }) }),
      i && /* @__PURE__ */ t("div", { className: "text-[11px] text-ha-muted font-mono truncate mt-0.5", children: i })
    ]
  }
), na = ({
  variant: e = "warning",
  icon: r,
  title: a,
  description: n,
  actions: s,
  className: o
}) => /* @__PURE__ */ t(
  "div",
  {
    className: D(
      "rounded-xl border p-3.5 sm:p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-sans",
      {
        warning: "bg-amber-500/10 border-amber-500/30 text-amber-300",
        error: "bg-rose-500/10 border-rose-500/30 text-rose-300",
        info: "bg-sky-500/10 border-sky-500/30 text-sky-300",
        success: "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
      }[e],
      o
    ),
    children: [
      /* @__PURE__ */ t("div", { className: "flex items-start gap-3 min-w-0", children: [
        r && /* @__PURE__ */ t("div", { className: "shrink-0 mt-0.5 sm:mt-0", children: r }),
        /* @__PURE__ */ t("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ t("div", { className: "text-sm font-semibold", children: a }),
          n && /* @__PURE__ */ t("div", { className: "text-xs opacity-90 mt-0.5", children: n })
        ] })
      ] }),
      s && /* @__PURE__ */ t("div", { className: "shrink-0 flex items-center gap-2 self-start sm:self-center", children: s })
    ]
  }
), sa = ({
  source: e = "telemetry",
  tooltip: r,
  className: a
}) => e === "telemetry" || e === "config" ? null : e === "entity" ? /* @__PURE__ */ t(
  "span",
  {
    className: D(
      "inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-sans font-medium uppercase tracking-wider bg-amber-500/10 text-amber-300 border border-amber-500/25 shrink-0 select-none cursor-help",
      a
    ),
    title: r || "Fallback: Sourced from Home Assistant periodic entity (not live RPC telemetry)",
    children: "HA Entity"
  }
) : e === "cached" ? /* @__PURE__ */ t(
  "span",
  {
    className: D(
      "inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-sans font-medium uppercase tracking-wider bg-ha-card-subtle text-ha-muted border border-ha-border shrink-0 select-none cursor-help",
      a
    ),
    title: r || "Cached: Sourced from previous telemetry snapshot",
    children: "Cached"
  }
) : null, Us = ({
  label: e,
  value: r,
  format: a,
  unit: n,
  isMismatch: s,
  mismatchReason: o,
  placeholder: i = "—",
  status: l = "normal",
  source: c = "telemetry",
  sourceTooltip: d,
  title: m,
  className: u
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
      className: D(
        "flex items-center justify-between gap-2 text-[11px] leading-relaxed py-0.5 px-1 rounded hover:bg-white/[0.02] transition-colors",
        u
      ),
      title: m,
      children: [
        /* @__PURE__ */ t("span", { className: "text-ha-muted shrink-0 select-none", children: e }),
        /* @__PURE__ */ t("div", { className: "flex items-center justify-end gap-1.5 max-w-[70%]", children: [
          /* @__PURE__ */ t(
            "div",
            {
              className: D(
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
                  isMismatch: s,
                  mismatchReason: o
                }
              )
            }
          ),
          /* @__PURE__ */ t(sa, { source: c, tooltip: d })
        ] })
      ]
    }
  );
}, oa = ({
  isOnline: e,
  lastSeen: r,
  lastSeenFormatted: a,
  showBanner: n = !0,
  bannerMessage: s = "Device is offline — Hardware actions, telemetry, and differential flashing are paused.",
  className: o,
  children: i,
  ...l
}) => {
  const c = N((m) => m.hass), d = ee(() => !r && !a ? null : qr(r, c, {
    withRelative: !0,
    withDatePrefix: !0,
    fallback: a
  }), [r, a, c]);
  return /* @__PURE__ */ t("div", { className: D("relative space-y-3", o), ...l, children: [
    !e && n && /* @__PURE__ */ t("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-lg bg-ha-card-subtle/90 border border-ha-border text-xs text-ha-muted select-none animate-in fade-in-50 duration-150", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ t(zs, { className: "h-4 w-4 text-amber-400 shrink-0" }),
        /* @__PURE__ */ t("span", { className: "font-sans leading-relaxed", children: s })
      ] }),
      d && /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 text-ha-muted shrink-0 font-mono text-[11px] bg-ha-card px-2.5 py-1 rounded-md border border-ha-border/70 self-start sm:self-auto", children: [
        /* @__PURE__ */ t(es, { className: "h-3 w-3 text-amber-400 shrink-0" }),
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
        className: D("transition-all duration-200", !e && "cursor-not-allowed"),
        children: i
      }
    )
  ] });
}, zt = nt({}), Is = ({ open: e, onOpenChange: r, children: a }) => /* @__PURE__ */ t(zt.Provider, { value: { open: e, onOpenChange: r }, children: a }), ia = K(({ className: e, ...r }, a) => {
  const { onOpenChange: n } = ae(zt);
  return /* @__PURE__ */ t(
    "div",
    {
      ref: a,
      onClick: () => n?.(!1),
      className: D(
        "fixed inset-0 z-50 bg-black/80 backdrop-blur-xs transition-opacity animate-in fade-in duration-150",
        e
      ),
      ...r
    }
  );
});
ia.displayName = "DialogOverlay";
const qs = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
  full: "max-w-6xl"
}, la = K(({ className: e, children: r, size: a = "md", overlayClassName: n, ...s }, o) => {
  const { open: i, onOpenChange: l } = ae(zt), c = bn();
  if (Y(() => {
    if (!i) return;
    const m = (u) => {
      u.key === "Escape" && l?.(!1);
    };
    return window.addEventListener("keydown", m), () => window.removeEventListener("keydown", m);
  }, [i, l]), !i) return null;
  const d = /* @__PURE__ */ t(
    "div",
    {
      className: D(
        "fixed inset-0 z-50 overflow-y-auto overscroll-contain p-2 sm:p-4 md:p-6 flex min-h-full items-center justify-center",
        n
      ),
      children: [
        /* @__PURE__ */ t(ia, {}),
        /* @__PURE__ */ t(
          "div",
          {
            ref: o,
            role: "dialog",
            "aria-modal": "true",
            className: D(
              "relative z-50 flex flex-col w-full my-auto min-h-0",
              // Responsive max height preventing off-screen overflow on mobile
              "max-h-[calc(100vh-1.5rem)] max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100vh-3rem)] sm:max-h-[calc(100dvh-3rem)]",
              // Size tiers
              qs[a],
              // Theme styling
              "border border-ha-border bg-ha-card text-ha-text shadow-2xl rounded-2xl sm:rounded-xl",
              // Internal spacing
              "p-4 sm:p-6 gap-3 sm:gap-4",
              // Entrance animation
              "animate-in zoom-in-95 fade-in duration-150",
              e
            ),
            ...s,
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
                    /* @__PURE__ */ t(Me, { className: "h-4 w-4" }),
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
  return c ? Dr(d, c) : d;
});
la.displayName = "DialogContent";
const ca = ({
  className: e,
  ...r
}) => /* @__PURE__ */ t(
  "div",
  {
    className: D(
      "flex-1 min-h-0 overflow-y-auto overscroll-contain pr-1 -mr-1",
      e
    ),
    ...r
  }
);
ca.displayName = "DialogBody";
const da = ({
  className: e,
  ...r
}) => /* @__PURE__ */ t(
  "div",
  {
    className: D(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      e
    ),
    ...r
  }
);
da.displayName = "DialogHeader";
const ma = ({
  className: e,
  ...r
}) => /* @__PURE__ */ t(
  "div",
  {
    className: D(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      e
    ),
    ...r
  }
);
ma.displayName = "DialogFooter";
const ha = K(({ className: e, ...r }, a) => /* @__PURE__ */ t(
  "h2",
  {
    ref: a,
    className: D(
      "text-lg font-semibold leading-none tracking-tight text-foreground",
      e
    ),
    ...r
  }
));
ha.displayName = "DialogTitle";
const ua = K(({ className: e, ...r }, a) => /* @__PURE__ */ t(
  "p",
  {
    ref: a,
    className: D("text-sm text-muted-foreground", e),
    ...r
  }
));
ua.displayName = "DialogDescription";
const Be = ({
  open: e,
  onOpenChange: r,
  size: a = "md",
  title: n,
  subtitle: s,
  icon: o,
  iconClassName: i,
  badge: l,
  headerActions: c,
  footer: d,
  children: m,
  className: u,
  bodyClassName: p
}) => /* @__PURE__ */ t(Is, { open: e, onOpenChange: r, children: /* @__PURE__ */ t(la, { size: a, className: D("overflow-hidden", u), children: [
  (n || o || s || c) && /* @__PURE__ */ t(da, { className: "border-b border-ha-border pb-3 sm:pb-4 text-left", children: /* @__PURE__ */ t("div", { className: "flex flex-wrap items-start justify-between gap-3 pr-8", children: [
    /* @__PURE__ */ t("div", { className: "flex items-start gap-2.5 sm:gap-3 min-w-0", children: [
      o && /* @__PURE__ */ t(
        "div",
        {
          className: D(
            "h-9 w-9 sm:h-10 sm:w-10 rounded-xl shrink-0 flex items-center justify-center border border-ha-border bg-ha-card-subtle text-ha-primary",
            i
          ),
          children: o
        }
      ),
      /* @__PURE__ */ t("div", { className: "min-w-0 space-y-0.5", children: [
        n && /* @__PURE__ */ t(ha, { className: "text-sm sm:text-base font-semibold text-ha-text flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ t("span", { children: n }),
          l
        ] }),
        s && /* @__PURE__ */ t(ua, { className: "text-xs text-ha-muted leading-relaxed line-clamp-2 sm:line-clamp-none", children: s })
      ] })
    ] }),
    c && /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 shrink-0 self-center", children: c })
  ] }) }),
  m && /* @__PURE__ */ t(ca, { className: D("py-1", p), children: m }),
  d && /* @__PURE__ */ t(ma, { className: "pt-2 sm:pt-3 border-t border-ha-border", children: d })
] }) }), De = ({
  icon: e,
  title: r,
  description: a,
  badge: n,
  children: s,
  disabled: o = !1,
  onClick: i,
  className: l,
  noBorder: c = !1
}) => /* @__PURE__ */ t(
  "div",
  {
    onClick: o ? void 0 : i,
    className: D(
      "py-3 sm:py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4",
      !c && "border-b border-ha-border/60",
      o && "opacity-50 pointer-events-none",
      i && !o && "cursor-pointer hover:bg-ha-card-subtle/40 -mx-2 px-2 rounded-lg transition-colors",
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
      /* @__PURE__ */ t("div", { className: "shrink-0 flex items-center justify-end self-end sm:self-center", children: s })
    ]
  }
), pa = ({ isAuthentic: e, className: r = "" }) => /* @__PURE__ */ t(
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
function fa(e, r = {}) {
  return r.explicitStatus ? r.explicitStatus : e ? r.hasError ? "error" : r.hasUpdate ? "update" : "online" : "offline";
}
const ba = ({
  isOnline: e,
  hasUpdate: r = !1,
  hasError: a = !1,
  status: n,
  className: s = ""
}) => {
  const o = fa(e, {
    hasError: a,
    hasUpdate: r,
    explicitStatus: n
  });
  return /* @__PURE__ */ t("div", { className: `relative flex items-center justify-center shrink-0 ${s}`, children: [
    o === "error" && /* @__PURE__ */ t("span", { className: "relative flex h-2.5 w-2.5", title: "Error / Diagnostic Fault", children: [
      /* @__PURE__ */ t("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" }),
      /* @__PURE__ */ t("span", { className: "relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500 shadow-sm shadow-rose-500/50" })
    ] }),
    o === "update" && /* @__PURE__ */ t("span", { className: "relative flex h-2.5 w-2.5", title: "Firmware Update Available", children: [
      /* @__PURE__ */ t("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" }),
      /* @__PURE__ */ t("span", { className: "relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500 shadow-sm shadow-amber-500/50" })
    ] }),
    o === "online" && /* @__PURE__ */ t("span", { className: "relative flex h-2.5 w-2.5", title: "Online & Healthy", children: [
      /* @__PURE__ */ t("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }),
      /* @__PURE__ */ t("span", { className: "relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 shadow-sm shadow-emerald-500/50" })
    ] }),
    o === "offline" && /* @__PURE__ */ t(
      "span",
      {
        className: "inline-flex rounded-full h-2.5 w-2.5 bg-ha-muted/80 border border-ha-muted/40",
        title: "Offline"
      }
    )
  ] });
}, Ws = ({
  isOnline: e,
  hasUpdate: r = !1,
  hasError: a = !1,
  status: n,
  showLabel: s = !0,
  className: o = ""
}) => {
  const i = fa(e, {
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
      className: `inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium border ${l.border} ${o}`,
      children: [
        /* @__PURE__ */ t(
          ba,
          {
            status: i,
            isOnline: e,
            hasUpdate: r,
            hasError: a
          }
        ),
        s && /* @__PURE__ */ t("span", { className: "font-sans text-[11px] font-medium", children: l.label })
      ]
    }
  );
}, Ks = ({ brand: e, className: r = "" }) => /* @__PURE__ */ t(Q, { variant: "brand", className: r, children: /* @__PURE__ */ t(W, { value: e, format: (a) => String(a).toUpperCase() }) }), Gs = ({ version: e, hasUpdate: r = !1, className: a = "" }) => {
  const n = !wt(e);
  return /* @__PURE__ */ t(
    Q,
    {
      variant: n && r ? "version" : "outline",
      className: D(
        n && r ? "border-amber-500/40 text-amber-300 font-semibold" : "border-ha-border text-ha-text",
        a
      ),
      children: /* @__PURE__ */ t(
        W,
        {
          value: e,
          format: (s) => {
            const o = String(s), l = (o.includes("/") ? o.split("/").pop() : o).replace(/^v/, "");
            return /* @__PURE__ */ t(E, { children: [
              r && /* @__PURE__ */ t(Rt, { className: "h-2.5 w-2.5 mr-1 text-amber-400 inline" }),
              "v",
              l,
              r && " (Update)"
            ] });
          }
        }
      )
    }
  );
}, Ys = ({ scope: e = "brand", className: r = "" }) => {
  const a = e === "brand";
  return /* @__PURE__ */ t(
    "span",
    {
      className: `inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium font-mono uppercase tracking-wide border ${a ? "bg-violet-500/10 text-violet-300 border-violet-500/30" : "bg-sky-500/10 text-sky-300 border-sky-500/30"} ${r}`,
      children: a ? "Brand Patch" : "Fleet Core"
    }
  );
}, Xs = ({ stage: e = "pre", className: r = "" }) => {
  const a = (e || "pre").toLowerCase();
  return /* @__PURE__ */ t(
    "span",
    {
      className: `inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono uppercase font-semibold border bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30 ${r}`,
      children: a
    }
  );
}, Zs = ({ slot: e, className: r = "" }) => /* @__PURE__ */ t(Q, { variant: "slot", className: r, children: [
  /* @__PURE__ */ t(Re, { className: "h-2.5 w-2.5 mr-1" }),
  /* @__PURE__ */ t(W, { value: e })
] }), Qs = ({ progress: e, otaState: r, statusMessage: a, className: n = "" }) => r === "verifying_slot" || !!a && a.toLowerCase().includes("probation") ? /* @__PURE__ */ t(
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
), Js = ({ rev: e, className: r = "" }) => /* @__PURE__ */ t(
  "span",
  {
    className: `text-[11px] font-mono px-2 py-0.5 rounded bg-ha-card-subtle text-ha-text border border-ha-border ${r}`,
    children: /* @__PURE__ */ t(W, { value: e })
  }
), We = ({
  id: e,
  label: r,
  count: a,
  active: n,
  onClick: s
}) => /* @__PURE__ */ t(
  "button",
  {
    onClick: () => s(e),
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
function eo(e) {
  const r = e.telemetry, a = e.advanced_telemetry || {}, n = e.installed_version ? e.installed_version.startsWith("v") ? e.installed_version : `v${e.installed_version}` : void 0, s = r?.static?.commitHash || (a.commit && a.commit !== "unknown" ? String(a.commit).slice(0, 7) : a.git_commit && a.git_commit !== "unknown" ? String(a.git_commit).slice(0, 7) : void 0), o = e.brand ? xt(e.brand) : void 0, i = r?.live?.hvacLibVersion || a.hvac_lib_version || a.driver_lib, l = i ? `v${i}` : void 0, c = r?.live?.wifiRssi ?? a.wifi_rssi ?? a.initial_rssi ?? null, d = Ir(c), m = r?.live?.uptimeSeconds ?? a.uptime_s ?? null, u = Ur(m);
  return {
    displayVersion: n,
    commitHash: s,
    friendlyBrand: o,
    hvacDriverDisplay: l,
    wifiSignal: d,
    uptime: u
  };
}
function to(e) {
  return ee(() => eo(e), [e]);
}
const ro = ({
  node: e
}) => {
  const r = Wr(e), { voltage: a, bus: n, silicon: s, network: o, hasAlert: i, alertMessages: l } = r, c = to(e), { hasUpdate: d, targetVersion: m } = Dt(e);
  return /* @__PURE__ */ t("div", { className: "space-y-4", children: [
    i && /* @__PURE__ */ t(
      na,
      {
        variant: "error",
        icon: /* @__PURE__ */ t(ze, { className: "h-4 w-4 text-rose-400" }),
        title: "Hardware Diagnostics Alert:",
        description: /* @__PURE__ */ t("div", { className: "flex flex-wrap gap-x-4 gap-y-1", children: l.map((u, p) => /* @__PURE__ */ t("span", { children: [
          "• ",
          u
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
          ce,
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
          ce,
          {
            icon: /* @__PURE__ */ t(is, { className: "h-3.5 w-3.5 text-purple-400" }),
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
          ce,
          {
            icon: /* @__PURE__ */ t(Re, { className: "h-3.5 w-3.5 text-emerald-400" }),
            label: "PCB Revision",
            badge: /* @__PURE__ */ t("span", { className: "font-mono text-[11px] px-2 py-0.5 rounded bg-ha-card-subtle text-ha-text border border-ha-border font-medium", children: /* @__PURE__ */ t(W, { value: e.board_rev }) }),
            value: e.model,
            subValue: /* @__PURE__ */ t("span", { children: [
              "MAC: ",
              /* @__PURE__ */ t("span", { className: "text-ha-text font-medium", children: /* @__PURE__ */ t(W, { value: e.mac }) }),
              s.dieTemp && /* @__PURE__ */ t(E, { children: [
                " • ",
                /* @__PURE__ */ t("span", { className: "text-ha-text font-medium", children: s.dieTemp })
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
          ce,
          {
            icon: /* @__PURE__ */ t(
              Pt,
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
          ce,
          {
            icon: /* @__PURE__ */ t(Bs, { className: `h-3.5 w-3.5 ${o.wifiSignal.color}` }),
            label: "Wi-Fi & LAN",
            badge: o.isWifiFallback ? /* @__PURE__ */ t(sa, { source: "entity" }) : void 0,
            value: o.wifiSignal.raw ? /* @__PURE__ */ t("span", { className: o.wifiSignal.color, children: o.wifiSignal.label }) : /* @__PURE__ */ t(W, { value: null }),
            subValue: `${o.host}:${o.port}`
          }
        ),
        /* @__PURE__ */ t(
          ce,
          {
            icon: /* @__PURE__ */ t(Re, { className: "h-3.5 w-3.5 text-sky-400" }),
            label: "Boot Partition",
            value: /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ t("span", { className: "text-sky-400 font-bold", children: /* @__PURE__ */ t(W, { value: s.activeSlot }) }),
              e.flash_status === "verifying" && e.ota_state !== "completed" && /* @__PURE__ */ t("span", { className: "text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/25 animate-pulse", children: "TRIAL" }),
              (e.ota_state === "completed" || !!e.status_message && e.status_message.includes("[Sealed]")) && /* @__PURE__ */ t("span", { className: "text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 animate-in fade-in", children: "SEALED" })
            ] }),
            subValue: s.activeSlot === "ota_0" ? "Target: ota_1" : s.activeSlot === "ota_1" ? "Target: ota_0" : void 0
          }
        ),
        /* @__PURE__ */ t(
          ce,
          {
            icon: /* @__PURE__ */ t(
              Un,
              {
                className: `h-3.5 w-3.5 ${n.isHealthy ? "text-emerald-400" : n.cableDisconnected ? "text-rose-400" : "text-ha-muted"}`
              }
            ),
            label: "HVAC Bus Cable",
            value: n.cableDisconnected ? /* @__PURE__ */ t("span", { className: "text-rose-400 font-semibold", children: "Disconnected" }) : n.polarityReversed ? /* @__PURE__ */ t("span", { className: "text-amber-400 font-semibold", children: "Inverted" }) : n.isHealthy ? /* @__PURE__ */ t("span", { className: "text-emerald-400 flex items-center gap-1 font-sans font-medium", children: [
              /* @__PURE__ */ t(Ne, { className: "h-3.5 w-3.5" }),
              "Active"
            ] }) : /* @__PURE__ */ t(W, { value: null }),
            subValue: n.port || o.uptime || void 0
          }
        )
      ] })
    ] })
  ] });
}, ao = Yr(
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
), B = K(
  ({
    className: e,
    variant: r,
    size: a,
    isLoading: n = !1,
    loadingText: s,
    leftIcon: o,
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
      className: D(ao({ variant: r, size: a, className: e })),
      ...d,
      children: n ? /* @__PURE__ */ t(E, { children: [
        /* @__PURE__ */ t(te, { className: "h-3.5 w-3.5 animate-spin shrink-0 mr-1.5" }),
        /* @__PURE__ */ t("span", { children: s || l })
      ] }) : /* @__PURE__ */ t(E, { children: [
        o && /* @__PURE__ */ t("span", { className: "mr-1.5 shrink-0 inline-flex items-center", children: o }),
        l,
        i && /* @__PURE__ */ t("span", { className: "ml-1.5 shrink-0 inline-flex items-center", children: i })
      ] })
    }
  )
);
B.displayName = "Button";
const Ee = nt({
  open: !1,
  setOpen: () => {
  }
}), Ht = ({ value: e, onValueChange: r, disabled: a, children: n }) => {
  const [s, o] = z(!1);
  return /* @__PURE__ */ t(
    Ee.Provider,
    {
      value: {
        value: e,
        onValueChange: r,
        open: s,
        setOpen: o,
        disabled: a
      },
      children: /* @__PURE__ */ t("div", { className: "relative w-full", children: n })
    }
  );
}, Bt = ({ placeholder: e, children: r }) => {
  const { value: a } = ae(Ee);
  return /* @__PURE__ */ t("span", { className: "truncate block font-medium", children: r || a || e || "Select option..." });
}, st = K(({ className: e, children: r, ...a }, n) => {
  const { open: s, setOpen: o, disabled: i } = ae(Ee);
  return /* @__PURE__ */ t(
    "button",
    {
      ref: n,
      type: "button",
      disabled: i,
      onClick: () => !i && o(!s),
      className: D(
        "flex h-10 w-full items-center justify-between rounded-lg border border-ha-border bg-ha-card px-3.5 py-2 text-sm text-ha-text shadow-sm placeholder:text-ha-muted/60 focus:outline-none focus:ring-1 focus:ring-sky-500 disabled:cursor-not-allowed disabled:opacity-50",
        e
      ),
      ...a,
      children: [
        /* @__PURE__ */ t("div", { className: "flex-1 text-left truncate", children: r }),
        /* @__PURE__ */ t(
          Vt,
          {
            className: D(
              "h-4 w-4 opacity-60 ml-2 shrink-0 transition-transform duration-150",
              s && "rotate-180"
            )
          }
        )
      ]
    }
  );
});
st.displayName = "SelectTrigger";
const ot = K(({ className: e, children: r, ...a }, n) => {
  const { open: s, setOpen: o } = ae(Ee), i = ge(null);
  return Y(() => {
    if (!s) return;
    const l = (d) => {
      const m = d.composedPath();
      if (i.current && !m.includes(i.current)) {
        const u = i.current.parentElement;
        (!u || !m.includes(u)) && o(!1);
      }
    }, c = (d) => {
      d.key === "Escape" && o(!1);
    };
    return window.addEventListener("pointerdown", l), window.addEventListener("keydown", c), () => {
      window.removeEventListener("pointerdown", l), window.removeEventListener("keydown", c);
    };
  }, [s, o]), s ? /* @__PURE__ */ t(
    "div",
    {
      ref: (l) => {
        i.current = l, typeof n == "function" ? n(l) : n && (n.current = l);
      },
      className: D(
        "absolute top-full left-0 mt-1.5 z-50 w-full min-w-[8rem] max-h-64 overflow-y-auto rounded-lg border border-ha-border bg-ha-card text-ha-text shadow-2xl p-1.5 animate-in fade-in zoom-in-95 duration-100",
        e
      ),
      ...a,
      children: r
    }
  ) : null;
});
ot.displayName = "SelectContent";
const no = K(({ className: e, ...r }, a) => /* @__PURE__ */ t(
  "div",
  {
    ref: a,
    className: D(
      "px-3 py-1.5 text-xs font-semibold text-ha-muted",
      e
    ),
    ...r
  }
));
no.displayName = "SelectLabel";
const fe = K(({ className: e, children: r, value: a, ...n }, s) => {
  const { value: o, onValueChange: i, setOpen: l } = ae(Ee), c = o === a;
  return /* @__PURE__ */ t(
    "div",
    {
      ref: s,
      role: "option",
      "aria-selected": c,
      onClick: () => {
        i?.(a), l(!1);
      },
      className: D(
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
const so = K(({ className: e, ...r }, a) => /* @__PURE__ */ t(
  "div",
  {
    ref: a,
    className: D("-mx-1 my-1 h-px bg-ha-border", e),
    ...r
  }
));
so.displayName = "SelectSeparator";
const oo = ({
  selectedBrand: e,
  availableBrands: r,
  brandDescriptorsMap: a = {},
  disabled: n = !1,
  onBrandChange: s
}) => {
  const o = G.useMemo(() => {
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
        onValueChange: s,
        children: [
          /* @__PURE__ */ t(st, { children: /* @__PURE__ */ t(Bt, { placeholder: "Select HVAC brand", children: i }) }),
          /* @__PURE__ */ t(ot, { children: o.map((l) => /* @__PURE__ */ t(fe, { value: l, children: a[l.toLowerCase()] || xt(l) }, l)) })
        ]
      }
    )
  ] });
}, io = ({
  selectedVersion: e,
  versionOptions: r,
  latestVersion: a,
  disabled: n = !1,
  onVersionChange: s,
  onViewChangelog: o
}) => {
  const i = r.length > 0, { stableVersions: l, prereleaseVersions: c } = G.useMemo(() => {
    const h = [], f = [];
    return r.forEach((g) => {
      (g.includes("/") ? g.split("/").pop() : g).includes("-") ? f.push(g) : h.push(g);
    }), { stableVersions: h, prereleaseVersions: f };
  }, [r]), d = e && r.includes(e) ? e : i ? r[0] : "", m = d.includes("/") ? d.split("/").pop() : d, u = m.includes("-");
  return /* @__PURE__ */ t("div", { children: [
    /* @__PURE__ */ t("div", { className: "flex items-center justify-between mb-1.5", children: [
      /* @__PURE__ */ t("label", { className: "text-xs font-semibold text-ha-muted block", children: "Target Release" }),
      i && o && /* @__PURE__ */ t(
        "button",
        {
          type: "button",
          onClick: () => o(d),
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
        onValueChange: s,
        children: [
          /* @__PURE__ */ t(st, { className: i ? "" : "opacity-60 bg-ha-bg/40", children: /* @__PURE__ */ t(Bt, { placeholder: "No release on Git", children: i && m ? /* @__PURE__ */ t("span", { children: [
            m,
            " ",
            u ? "(Pre-release)" : ""
          ] }) : /* @__PURE__ */ t("span", { className: "text-ha-muted/50 italic font-normal", children: "No release available on Git" }) }) }),
          /* @__PURE__ */ t(ot, { children: i ? /* @__PURE__ */ t(E, { children: [
            l.length === 0 ? /* @__PURE__ */ t("div", { className: "px-2.5 py-1.5 text-[11px] text-ha-muted/50 font-mono italic border-b border-ha-border/40", children: "No major release yet" }) : l.map((h) => {
              const f = h.includes("/") ? h.split("/").pop() : h;
              return /* @__PURE__ */ t(fe, { value: h, children: [
                /* @__PURE__ */ t("span", { className: "font-mono", children: f }),
                /* @__PURE__ */ t("span", { className: "text-xs text-ha-muted ml-2 font-normal", children: "(Stable)" }),
                (h === a || f === a) && /* @__PURE__ */ t("span", { className: "ml-1.5 text-[11px] text-emerald-400 font-semibold font-sans", children: "(Latest)" })
              ] }, h);
            }),
            c.length > 0 && /* @__PURE__ */ t(E, { children: [
              /* @__PURE__ */ t("div", { className: "px-2.5 pt-2 pb-1 text-[10px] font-semibold text-fuchsia-400 uppercase tracking-wider font-mono", children: "Pre-releases" }),
              c.map((h) => {
                const f = h.includes("/") ? h.split("/").pop() : h;
                return /* @__PURE__ */ t(fe, { value: h, children: [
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
}, Et = K(
  ({ className: e, value: r = 0, ...a }, n) => /* @__PURE__ */ t(
    "div",
    {
      ref: n,
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": r,
      className: D(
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
Et.displayName = "Progress";
const lo = ({
  isOnline: e,
  isFlashing: r,
  isSubmitting: a,
  hasReleases: n,
  isIdentical: s,
  progress: o,
  statusMessage: i,
  otaState: l,
  buttonLabel: c,
  selectedVersion: d,
  onFlash: m
}) => {
  const [u, p] = G.useState(!1), [h, f] = G.useState(5), g = (l === "completed" || !!i && i.includes("[Sealed]")) && !u;
  if (G.useEffect(() => {
    if (l === "completed" || i && i.includes("[Sealed]")) {
      p(!1), f(5);
      const b = setInterval(() => {
        f((k) => k <= 1 ? (clearInterval(b), p(!0), 0) : k - 1);
      }, 1e3);
      return () => clearInterval(b);
    }
    p(!1), f(5);
  }, [l, i]), r)
    return l === "verifying_slot" || !!i && i.toLowerCase().includes("probation") ? /* @__PURE__ */ t("div", { className: "rounded-lg bg-amber-500/10 border border-amber-500/40 p-3.5 space-y-2.5 animate-in fade-in-50", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center justify-between text-sm font-medium text-amber-300", children: [
        /* @__PURE__ */ t("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ t(aa, { className: "h-4 w-4 text-amber-400 animate-pulse shrink-0" }),
          /* @__PURE__ */ t("span", { className: "font-semibold text-amber-200", children: i || "Probation: Qualifying stability (30s window)..." })
        ] }),
        /* @__PURE__ */ t("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-200 border border-amber-500/30 uppercase tracking-wider font-bold", children: "TRIAL" })
      ] }),
      /* @__PURE__ */ t("div", { className: "text-xs text-amber-300/80", children: "Silicon watchdog observing runtime qualification gates. Rollback will self-trigger on crash." })
    ] }) : /* @__PURE__ */ t("div", { className: "rounded-lg bg-ha-card border border-sky-500/30 p-3.5 space-y-2.5", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center justify-between text-sm font-medium text-sky-300", children: [
        /* @__PURE__ */ t("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ t("span", { className: "h-2.5 w-2.5 rounded-full bg-sky-400 animate-ping" }),
          /* @__PURE__ */ t("span", { children: i || "Streaming binary over LAN..." })
        ] }),
        /* @__PURE__ */ t("span", { className: "font-mono font-semibold", children: [
          Math.round(o),
          "%"
        ] })
      ] }),
      /* @__PURE__ */ t(Et, { value: o, className: "h-2.5" })
    ] });
  if (g)
    return /* @__PURE__ */ t("div", { className: "rounded-lg bg-emerald-500/10 border border-emerald-500/40 p-3.5 space-y-2 animate-in fade-in-50", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center justify-between text-sm font-medium text-emerald-300", children: [
        /* @__PURE__ */ t("span", { className: "flex items-center gap-2 min-w-0", children: [
          /* @__PURE__ */ t(Z, { className: "h-4 w-4 text-emerald-400 shrink-0" }),
          /* @__PURE__ */ t("span", { className: "font-semibold text-emerald-200 truncate", children: i || "Firmware Stability Sealed (Probation Passed)" })
        ] }),
        /* @__PURE__ */ t("div", { className: "flex items-center gap-2 shrink-0", children: [
          /* @__PURE__ */ t("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-200 border border-emerald-500/30 uppercase tracking-wider font-bold", children: "SEALED" }),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => p(!0),
              className: "p-1 rounded text-emerald-400 hover:text-emerald-100 hover:bg-emerald-500/20 transition",
              title: "Dismiss",
              children: /* @__PURE__ */ t(Me, { className: "h-3.5 w-3.5" })
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "flex items-center justify-between text-xs text-emerald-300/80 pt-0.5", children: [
        /* @__PURE__ */ t("span", { children: "Partition validated and committed to otadata. Rollback cancelled." }),
        /* @__PURE__ */ t("span", { className: "font-mono text-[11px] text-emerald-400/90 shrink-0 ml-2", children: [
          "Dismissing in ",
          h,
          "s"
        ] })
      ] })
    ] });
  if (l === "failed" && i && i !== "Idle")
    return /* @__PURE__ */ t("div", { className: "rounded-lg bg-rose-500/10 border border-rose-500/40 p-3.5 space-y-2 animate-in fade-in-50", children: /* @__PURE__ */ t("div", { className: "flex items-center justify-between text-sm font-medium text-rose-300", children: [
      /* @__PURE__ */ t("span", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ t(pe, { className: "h-4 w-4 text-rose-400 shrink-0" }),
        /* @__PURE__ */ t("span", { className: "font-semibold text-rose-200", children: i || "OTA Flashing / Verification Failed" })
      ] }),
      /* @__PURE__ */ t("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-200 border border-rose-500/30 uppercase tracking-wider font-bold", children: "FAILED" })
    ] }) });
  const y = d ? d.split("/").pop() : "", w = c || (e ? a ? "Initiating OTA..." : n ? s ? "Re-flash Selected Firmware" : y ? `Flash Firmware (${y})` : "Flash Differential Firmware" : "No Release Available" : "Device Offline");
  return /* @__PURE__ */ t("div", { className: "space-y-2 pt-1", children: [
    /* @__PURE__ */ t("div", { className: "flex items-center gap-3", children: /* @__PURE__ */ t(
      B,
      {
        size: "sm",
        onClick: m,
        disabled: !e || a || !n,
        className: "h-10 px-4 text-sm font-medium flex items-center gap-2 bg-sky-600 hover:bg-sky-500 text-white shadow-sm transition-all",
        children: [
          /* @__PURE__ */ t(Zr, { className: "h-4 w-4" }),
          /* @__PURE__ */ t("span", { children: w })
        ]
      }
    ) }),
    !n && /* @__PURE__ */ t("p", { className: "text-xs text-ha-muted/60 flex items-center gap-1.5 italic font-sans pt-0.5", children: [
      /* @__PURE__ */ t(Lt, { className: "h-3.5 w-3.5 text-ha-muted/50 shrink-0" }),
      /* @__PURE__ */ t("span", { children: "No compiled firmware binaries have been published on GitHub for this brand yet." })
    ] })
  ] });
}, co = ({
  isPrerelease: e,
  errorMessage: r,
  onViewChangelog: a
}) => r ? /* @__PURE__ */ t("div", { className: "p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-center gap-2", children: [
  /* @__PURE__ */ t(Lt, { className: "h-4 w-4 shrink-0 text-rose-400" }),
  /* @__PURE__ */ t("span", { children: r })
] }) : e ? /* @__PURE__ */ t("div", { className: "p-2.5 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/25 text-fuchsia-300 text-xs flex flex-wrap items-center justify-between gap-2 font-sans", children: [
  /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ t(ze, { className: "h-3.5 w-3.5 shrink-0 text-fuchsia-400" }),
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
] }) : null, mo = ({
  currentBrand: e,
  currentVersion: r,
  latestVersion: a,
  availableBrands: n,
  availableBrandDescriptors: s,
  availableVersions: o,
  brandAvailableVersions: i,
  isOnline: l,
  isFlashing: c,
  progress: d,
  statusMessage: m,
  otaState: u,
  selectedBrand: p,
  selectedVersion: h,
  isSubmitting: f,
  errorMessage: g,
  onBrandChange: v,
  onVersionChange: y,
  onFlash: w,
  onViewChangelog: b,
  buttonLabel: k,
  compact: F = !1
}) => {
  const V = !!(e && r && p.toLowerCase() === e.toLowerCase() && h.toLowerCase() === r.toLowerCase()), _ = G.useMemo(() => {
    const M = {};
    return s?.forEach((C) => {
      M[C.key.toLowerCase()] = C.label;
    }), M;
  }, [s]), T = G.useMemo(() => {
    const M = p.toLowerCase();
    return i && Array.isArray(i[M]) ? i[M] : e && M === e.toLowerCase() ? o || [] : [];
  }, [i, p, e, o]), H = T.length > 0, A = h ? h.includes("-") : !1;
  return G.useEffect(() => {
    H ? (!h || !T.includes(h)) && y(T[0]) : h && y("");
  }, [H, T, h, y]), /* @__PURE__ */ t("div", { className: "space-y-3.5 font-sans", children: [
    !F && /* @__PURE__ */ t(
      yt,
      {
        icon: /* @__PURE__ */ t(Ae, { className: "h-4 w-4 text-sky-400" }),
        title: "Firmware Lifecycle & Differential Flashing",
        className: "mb-1.5"
      }
    ),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
      /* @__PURE__ */ t(
        oo,
        {
          selectedBrand: p,
          availableBrands: n,
          brandDescriptorsMap: _,
          disabled: c || f,
          onBrandChange: v
        }
      ),
      /* @__PURE__ */ t(
        io,
        {
          selectedVersion: h,
          versionOptions: T,
          latestVersion: a ?? void 0,
          disabled: c || f,
          onVersionChange: y,
          onViewChangelog: b
        }
      )
    ] }),
    /* @__PURE__ */ t(
      co,
      {
        isPrerelease: A,
        errorMessage: g,
        onViewChangelog: b && h ? () => b(h) : void 0
      }
    ),
    /* @__PURE__ */ t(
      lo,
      {
        isOnline: l,
        isFlashing: c,
        isSubmitting: f,
        hasReleases: H,
        isIdentical: V,
        progress: d,
        statusMessage: m,
        otaState: u,
        buttonLabel: k,
        selectedVersion: h,
        onFlash: w
      }
    )
  ] });
}, ga = mo, ho = () => {
  const e = N((b) => b.fleetSummary), r = N((b) => b.fleetNodes), a = N((b) => b.isRefreshing), n = N((b) => b.refreshFleet), s = N((b) => b.setActiveModal), o = N((b) => b.batchFlash);
  e?.brand_versions;
  const i = Object.keys(e?.brands || {}), l = i.length === 1, c = l ? i[0] : null, m = !!N((b) => b.mockAllUpdatesAvailable), u = !!(e?.has_stable_release || e?.latest_stable_version || r.some((b) => !!b.latest_stable_version) || m), p = e?.latest_stable_version || r.find((b) => !!b.latest_stable_version)?.latest_stable_version || (m ? "v1.0.0" : null), h = p ? p.includes("/") ? p.split("/").pop() : p : null, f = u || m ? r.filter(
    (b) => m || !!b.latest_stable_version && Tt(b.installed_version, b.latest_stable_version)
  ) : [], g = f.length, v = u && r.length > 0 && g === 0, y = Array.from(
    new Set(f.filter((b) => b.brand).map((b) => b.brand.toUpperCase()))
  ), w = () => {
    const k = r[0] || {
      entry_id: "fleet_latest",
      node_id: "fleet_latest",
      name: "OpenHVAC Fleet",
      installed_version: h,
      latest_version: h,
      brand: c
    };
    s("changelog", k);
  };
  return /* @__PURE__ */ t(
    He,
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
              children: g > 0 ? /* @__PURE__ */ t(Xn, { className: "h-5 w-5 sm:h-6 sm:w-6" }) : /* @__PURE__ */ t(Z, { className: "h-5 w-5 sm:h-6 sm:w-6" })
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
                /* @__PURE__ */ t(ze, { className: "h-3 w-3" }),
                /* @__PURE__ */ t("span", { children: [
                  g,
                  " ",
                  g === 1 ? "Node" : "Nodes",
                  " Outdated"
                ] })
              ] }) : u && v ? /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30", children: [
                /* @__PURE__ */ t(Z, { className: "h-3 w-3" }),
                /* @__PURE__ */ t("span", { children: "All Up to Date" })
              ] }) : /* @__PURE__ */ t("span", { className: "hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-ha-card-subtle text-ha-muted border border-ha-border", children: "No Major Release Yet" })
            ] }),
            /* @__PURE__ */ t("p", { className: "text-xs sm:text-sm text-ha-muted mt-1 leading-relaxed", children: g > 0 ? /* @__PURE__ */ t("span", { children: [
              "Differential OTA update ready for",
              " ",
              /* @__PURE__ */ t("strong", { className: "text-ha-text font-semibold", children: y.join(", ") }),
              ". Controllers can be updated over LAN without losing calibration."
            ] }) : u ? /* @__PURE__ */ t("span", { children: "Your OpenHVAC controllers are running the verified stable release with active telemetry guards." }) : /* @__PURE__ */ t("span", { children: "No production stable release on GitHub yet. Individual controllers can be tested with pre-release builds below." }) })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-2 w-full sm:w-auto sm:flex sm:items-center sm:gap-2.5 shrink-0 pt-1 sm:pt-0", children: [
          /* @__PURE__ */ t(
            B,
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
            B,
            {
              variant: "outline",
              size: "sm",
              disabled: a,
              onClick: () => n(),
              className: "h-9 px-3 sm:px-3.5 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
              children: [
                /* @__PURE__ */ t(
                  ea,
                  {
                    className: `h-4 w-4 text-sky-400 shrink-0 ${a ? "animate-spin" : ""}`
                  }
                ),
                /* @__PURE__ */ t("span", { className: "truncate", children: a ? "Checking..." : "Check Updates" })
              ]
            }
          ),
          g > 0 && h && /* @__PURE__ */ t(
            B,
            {
              size: "sm",
              onClick: () => o(h),
              className: "col-span-2 sm:col-span-1 h-9 px-4 text-xs sm:text-sm bg-amber-600 hover:bg-amber-500 text-white font-medium flex items-center justify-center gap-2 shadow-sm transition-colors",
              children: [
                /* @__PURE__ */ t(Rt, { className: "h-4 w-4 shrink-0" }),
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
}, lr = 233, cr = 2882360370, uo = 1330140739, po = 1984 * 1024, fo = ["linkerlabs.openhvac", "openhvac"];
function de(e, r, a) {
  const n = [];
  for (let s = 0; s < a; s++) {
    const o = e.getUint8(r + s);
    if (o === 0) break;
    n.push(o);
  }
  return String.fromCharCode(...n).trim();
}
async function bo(e) {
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
  if (r > po)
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
  const a = Math.min(r, 256 * 1024), s = await e.slice(0, a).arrayBuffer(), o = new DataView(s), i = o.getUint8(0);
  if (i !== lr)
    return {
      isValid: !1,
      projectName: "unknown",
      version: "unknown",
      brand: "unknown",
      buildTimestamp: "unknown",
      idfVersion: "unknown",
      elfSha256: "—",
      fileSize: r,
      rejectionReason: `Invalid ESP32 image header: expected magic byte 0x${lr.toString(16).toUpperCase()}, found 0x${i.toString(16).toUpperCase()}.`
    };
  let l = -1;
  const c = a - 176;
  for (let b = 32; b <= c; b += 4)
    if (o.getUint32(b, !0) === cr) {
      l = b;
      break;
    }
  if (l === -1) {
    for (let b = 0; b <= c; b++)
      if (o.getUint32(b, !0) === cr) {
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
  const d = de(o, l + 16, 32), m = de(o, l + 48, 32), u = de(o, l + 80, 16), p = de(o, l + 96, 16), h = de(o, l + 112, 32);
  let f = "";
  for (let b = 0; b < 32; b++) {
    const k = o.getUint8(l + 144 + b);
    f += k.toString(16).padStart(2, "0");
  }
  const g = m.toLowerCase();
  if (!fo.some(
    (b) => g === b || g.startsWith(`${b}.`) || g.startsWith(`${b}-`)
  ))
    return {
      isValid: !1,
      projectName: m || "unknown",
      version: d || "unknown",
      brand: "unknown",
      buildTimestamp: `${p} ${u}`.trim() || "unknown",
      idfVersion: h || "unknown",
      elfSha256: f,
      fileSize: r,
      rejectionReason: `Foreign project binary rejected ('${m || "unknown"}'). Only official LinkerLabs OpenHVAC firmware ('linkerlabs.openhvac') is allowed.`
    };
  let y = "universal", w = d;
  for (let b = 0; b <= a - 80; b += 4)
    if (o.getUint32(b, !0) === uo) {
      const k = de(o, b + 8, 16), F = de(o, b + 24, 16);
      k && (y = k), F && (w = F);
      break;
    }
  return {
    isValid: !0,
    projectName: m,
    version: w || "custom",
    brand: y,
    buildTimestamp: `${p} ${u}`.trim() || "unknown",
    idfVersion: h,
    elfSha256: f,
    fileSize: r
  };
}
function go(e, r) {
  const a = N((F) => F.hass), n = N((F) => F.fetchFleet), [s, o] = z(null), [i, l] = z(null), [c, d] = z(!1), [m, u] = z(!1), [p, h] = z(0), [f, g] = z(null), [v, y] = z(null), w = ye(async (F) => {
    o(F), g(null), y(null), d(!0);
    try {
      const V = await bo(F);
      l(V), V.isValid || g(V.rejectionReason || "Invalid firmware image.");
    } catch (V) {
      const _ = V instanceof Error ? V.message : String(V);
      g(`Failed to inspect binary: ${_}`), l(null);
    } finally {
      d(!1);
    }
  }, []), b = ye(() => {
    o(null), l(null), g(null), y(null), h(0), u(!1);
  }, []), k = ye(async () => {
    if (!(!s || !i || !i.isValid || !e || !a)) {
      u(!0), g(null), h(0);
      try {
        const F = a.auth;
        let V = "";
        if (typeof F?.getAccessToken == "function")
          try {
            V = await F.getAccessToken();
          } catch (A) {
            console.warn("[OpenHVAC] Failed to refresh access token via auth.getAccessToken():", A);
          }
        V || (V = F?.data?.access_token || F?.accessToken || F?._accessToken || "");
        const _ = new FormData();
        _.append("file", s, s.name);
        const T = await new Promise((A, M) => {
          const C = new XMLHttpRequest();
          C.open("POST", "/api/linkerlabs/ota_upload", !0), V && C.setRequestHeader("Authorization", `Bearer ${V}`), C.upload.onprogress = ($) => {
            if ($.lengthComputable) {
              const X = Math.min(100, Math.round($.loaded / $.total * 100));
              h(X);
            }
          }, C.onload = () => {
            if (C.status >= 200 && C.status < 300)
              try {
                const $ = JSON.parse(C.responseText);
                $.success && $.staging_id ? A($.staging_id) : M(new Error($.message || $.error || "Upload failed"));
              } catch {
                M(new Error("Invalid response from server"));
              }
            else
              try {
                const $ = JSON.parse(C.responseText);
                M(new Error($.message || $.error || `HTTP ${C.status}`));
              } catch {
                M(new Error(`Server upload rejected with HTTP ${C.status}`));
              }
          }, C.onerror = () => {
            M(new Error("Network connection error during upload"));
          }, C.send(_);
        }), H = await q(a, {
          type: "linkerlabs/fleet/flash_manual",
          entry_id: e.entry_id,
          staging_id: T
        });
        if (!H || H.success === !1)
          throw new Error("Failed to initiate OTA flashing task on node");
        await n(!0), r && r();
      } catch (F) {
        const V = F instanceof Error ? F.message : String(F);
        g(V);
      } finally {
        u(!1);
      }
    }
  }, [s, i, e, a, n, r]);
  return {
    file: s,
    inspection: i,
    isInspecting: c,
    isUploading: m,
    uploadProgress: p,
    error: f,
    successMessage: v,
    handleSelectFile: w,
    handleClear: b,
    handleUploadAndFlash: k
  };
}
function dr(e) {
  if (e === 0) return "0 Bytes";
  const r = 1024, a = ["Bytes", "KB", "MB"], n = Math.floor(Math.log(e) / Math.log(r));
  return `${parseFloat((e / Math.pow(r, n)).toFixed(2))} ${a[n]}`;
}
const xo = ({
  open: e,
  onClose: r,
  node: a
}) => {
  const n = ge(null), [s, o] = z(!1), i = N((_) => _.expandedNodes), l = N((_) => _.toggleAccordion), {
    file: c,
    inspection: d,
    isInspecting: m,
    isUploading: u,
    uploadProgress: p,
    error: h,
    successMessage: f,
    handleSelectFile: g,
    handleClear: v,
    handleUploadAndFlash: y
  } = go(a, () => {
    a && !i.has(a.node_id) && l(a.node_id), v(), r();
  });
  if (!a) return null;
  const w = (_) => {
    _.preventDefault(), _.stopPropagation(), o(!0);
  }, b = (_) => {
    _.preventDefault(), _.stopPropagation(), o(!1);
  }, k = (_) => {
    if (_.preventDefault(), _.stopPropagation(), o(!1), _.dataTransfer?.files && _.dataTransfer.files.length > 0) {
      const T = _.dataTransfer.files[0];
      g(T);
    }
  }, F = (_) => {
    const T = _.target;
    T.files && T.files.length > 0 && g(T.files[0]);
  }, V = !c || !d || !d.isValid || m || u || a.is_online === !1;
  return /* @__PURE__ */ t(
    Be,
    {
      open: e,
      onOpenChange: (_) => {
        !_ && !u && (v(), r());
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
          B,
          {
            type: "button",
            variant: "ghost",
            size: "sm",
            onClick: () => {
              v(), r();
            },
            disabled: u,
            className: "text-ha-muted hover:text-ha-text",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ t(
          B,
          {
            type: "button",
            size: "sm",
            onClick: y,
            disabled: V,
            className: "bg-ha-primary hover:bg-ha-primary/90 text-white flex items-center gap-2",
            children: u ? /* @__PURE__ */ t(E, { children: [
              /* @__PURE__ */ t(te, { className: "h-4 w-4 animate-spin shrink-0" }),
              /* @__PURE__ */ t("span", { children: [
                "Uploading to Hub (",
                p,
                "%)..."
              ] })
            ] }) : /* @__PURE__ */ t(E, { children: [
              /* @__PURE__ */ t(vt, { className: "h-4 w-4 shrink-0" }),
              /* @__PURE__ */ t("span", { children: "Upload & Flash Image" })
            ] })
          }
        )
      ] }),
      children: /* @__PURE__ */ t("div", { className: "space-y-4", children: [
        a.is_online === !1 && /* @__PURE__ */ t("div", { className: "rounded-lg bg-rose-500/10 border border-rose-500/30 p-3 text-rose-300 text-xs sm:text-sm flex items-center gap-2.5", children: [
          /* @__PURE__ */ t(pe, { className: "h-4 w-4 text-rose-400 shrink-0" }),
          /* @__PURE__ */ t("span", { children: "Target controller is currently offline. Power on the device to flash." })
        ] }),
        /* @__PURE__ */ t(
          "input",
          {
            ref: n,
            type: "file",
            accept: ".ota.bin",
            onChange: F,
            className: "hidden"
          }
        ),
        !c && /* @__PURE__ */ t(
          "div",
          {
            onDragOver: w,
            onDragLeave: b,
            onDrop: k,
            onClick: () => n.current?.click(),
            className: `border-2 border-dashed rounded-xl p-6 sm:p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-colors ${s ? "border-ha-primary bg-ha-primary/10" : "border-ha-border hover:border-ha-primary/50 bg-ha-card-subtle/40 hover:bg-ha-card-subtle"}`,
            children: [
              /* @__PURE__ */ t("div", { className: "h-12 w-12 rounded-xl bg-ha-card border border-ha-border flex items-center justify-center text-ha-primary mb-3 shadow-inner", children: /* @__PURE__ */ t(Zr, { className: "h-6 w-6" }) }),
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
          /* @__PURE__ */ t(te, { className: "h-6 w-6 text-ha-primary animate-spin mb-2" }),
          /* @__PURE__ */ t("div", { className: "text-sm font-medium text-ha-text", children: "Parsing ESP-IDF Binary Headers..." }),
          /* @__PURE__ */ t("div", { className: "text-xs text-ha-muted mt-0.5", children: "Validating signature and partition bounds" })
        ] }),
        c && !m && d && !d.isValid && /* @__PURE__ */ t("div", { className: "space-y-3", children: [
          /* @__PURE__ */ t("div", { className: "rounded-xl bg-rose-500/10 border border-rose-500/30 p-4 text-rose-300", children: /* @__PURE__ */ t("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ t(pe, { className: "h-5 w-5 text-rose-400 shrink-0 mt-0.5" }),
            /* @__PURE__ */ t("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ t("div", { className: "text-sm font-semibold text-rose-200", children: "Firmware Image Rejected" }),
              /* @__PURE__ */ t("div", { className: "text-xs mt-1 text-rose-300/90 leading-relaxed font-sans", children: d.rejectionReason }),
              /* @__PURE__ */ t("div", { className: "text-[11px] text-rose-400 mt-2 font-mono", children: [
                "File: ",
                c.name,
                " (",
                dr(c.size),
                ")"
              ] })
            ] })
          ] }) }),
          /* @__PURE__ */ t(
            B,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              onClick: v,
              className: "w-full border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle",
              children: "Choose a Different Binary"
            }
          )
        ] }),
        c && !m && d && d.isValid && /* @__PURE__ */ t("div", { className: "space-y-3.5", children: [
          /* @__PURE__ */ t("div", { className: "flex items-center justify-between p-3 rounded-lg bg-ha-card-subtle border border-ha-border", children: [
            /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5 min-w-0", children: [
              /* @__PURE__ */ t("div", { className: "h-8 w-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0", children: /* @__PURE__ */ t(Z, { className: "h-4 w-4" }) }),
              /* @__PURE__ */ t("div", { className: "min-w-0", children: [
                /* @__PURE__ */ t("div", { className: "text-sm font-semibold text-ha-text truncate", children: c.name }),
                /* @__PURE__ */ t("div", { className: "text-xs text-ha-muted font-mono", children: dr(d.fileSize) })
              ] })
            ] }),
            !u && /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: v,
                className: "p-1 rounded-md text-ha-muted hover:text-ha-text hover:bg-ha-border/40 transition",
                title: "Remove selected file",
                children: /* @__PURE__ */ t(Me, { className: "h-4 w-4" })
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
                /* @__PURE__ */ t(Re, { className: "h-3.5 w-3.5 text-amber-400" }),
                /* @__PURE__ */ t("span", { children: "Embedded Version" })
              ] }),
              /* @__PURE__ */ t("div", { className: "font-mono font-semibold text-ha-text", children: d.version })
            ] }),
            /* @__PURE__ */ t("div", { className: "p-2.5 rounded-lg border border-ha-border bg-ha-card", children: [
              /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 text-ha-muted mb-1", children: [
                /* @__PURE__ */ t(Jr, { className: "h-3.5 w-3.5 text-purple-400" }),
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
              p,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ t(Et, { value: p, className: "h-2" })
        ] }),
        h && /* @__PURE__ */ t("div", { className: "rounded-lg bg-rose-500/10 border border-rose-500/30 p-3 text-rose-300 text-xs flex items-center gap-2", children: [
          /* @__PURE__ */ t(pe, { className: "h-4 w-4 text-rose-400 shrink-0" }),
          /* @__PURE__ */ t("span", { children: h })
        ] }),
        f && !h && /* @__PURE__ */ t("div", { className: "rounded-lg bg-emerald-500/10 border border-emerald-500/30 p-3 text-emerald-300 text-xs flex items-center gap-2", children: [
          /* @__PURE__ */ t(Z, { className: "h-4 w-4 text-emerald-400 shrink-0" }),
          /* @__PURE__ */ t("span", { children: f })
        ] })
      ] })
    }
  );
};
function vo(e) {
  if (e.telemetry_state === "off" || e.is_online === !1)
    return "0 Hz (Dormant Sleep)";
  if (typeof e.effective_interval_s == "number" && e.effective_interval_s > 0) {
    const r = e.is_focused ? "Focused" : "Background";
    return `${e.effective_interval_s.toFixed(1)}s (${r})`;
  }
  return e.telemetry_state === "real" ? "1.0s (Real-Time)" : e.telemetry_state === "eco" ? "5.0s (Eco Background)" : "Unknown";
}
function _o(e, r) {
  const a = e.telemetry, n = e.advanced_telemetry || {}, s = qr(e.last_seen, r, {
    withDatePrefix: !1,
    fallback: e.last_seen_time || e.last_seen_formatted
  }), o = a?.static?.mfgBatch || n.mfg_batch, i = a?.static?.identityCrc || n.identity_crc, l = o && i ? `${o} (${i})` : o || i || void 0, c = a?.static?.calVrefMv ?? n.cal_vref ?? n.cal_vref_mv, d = a?.static?.adcDivider ?? n.adc_divider, m = c != null && d != null ? `${c} mV / ${d}` : c != null ? `${c} mV` : d != null ? `div ${d}` : void 0, u = a?.live?.freeHeapKb ?? n.free_heap_kb, p = a?.live?.minHeapKb ?? n.min_heap_kb, h = u != null && p != null ? `${Number(u).toFixed(0)} KB / ${Number(p).toFixed(0)} KB` : u != null ? `${Number(u).toFixed(0)} KB` : p != null ? `min ${Number(p).toFixed(0)} KB` : void 0, f = a?.live?.framingErrors ?? n.framing_errors, g = a?.live?.parityErrors ?? n.parity_errors, v = f != null || g != null ? `${f ?? 0} / ${g ?? 0}` : void 0;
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
          value: vo(e),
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
          value: s,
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
          value: h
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
          value: v,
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
const yo = {
  activity: be,
  cpu: Ae,
  zap: Pt,
  layers: Re,
  radio: fs,
  shield: Ne
}, xa = ({
  node: e,
  onClose: r
}) => {
  const [a, n] = z(!1), s = N((l) => l.hass), o = G.useMemo(
    () => _o(e, s),
    [e, s]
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
            className: D(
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
          B,
          {
            variant: "outline",
            size: "sm",
            onClick: i,
            className: "h-7 px-2.5 text-xs bg-ha-card-subtle/80 border border-white/[0.08] text-ha-text hover:bg-white/[0.06] rounded-lg gap-1.5 transition",
            title: "Copy full telemetry JSON payload for bug reporting and support",
            children: [
              a ? /* @__PURE__ */ t(Se, { className: "h-3.5 w-3.5 text-emerald-400" }) : /* @__PURE__ */ t(Qr, { className: "h-3.5 w-3.5 text-ha-muted" }),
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
            children: /* @__PURE__ */ t(Me, { className: "h-4 w-4" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3", children: o.map((l) => {
      const c = yo[l.iconType] || be;
      return /* @__PURE__ */ t(
        "div",
        {
          className: "p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2",
          children: [
            /* @__PURE__ */ t("div", { className: "flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight", children: [
              /* @__PURE__ */ t(
                "span",
                {
                  className: D(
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
              Us,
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
}, wo = ({
  node: e,
  isExpanded: r,
  selectedBrand: a,
  selectedVersion: n,
  isSubmitting: s,
  errorMessage: o,
  onToggle: i,
  onBrandChange: l,
  onVersionChange: c,
  onFlash: d
}) => {
  const m = N((_) => _.setActiveModal), u = N((_) => _.cancelFlash), p = N((_) => _.dismissRollbackAlert), h = N((_) => _.focusNode), f = N((_) => _.probeNode), [g, v] = G.useState(!1), [y, w] = G.useState(!1);
  G.useEffect(() => {
    if (e.ota_state === "completed" || e.status_message && e.status_message.includes("[Sealed]")) {
      w(!0);
      const _ = setTimeout(() => {
        w(!1);
      }, 5e3);
      return () => clearTimeout(_);
    }
    w(!1);
  }, [e.ota_state, e.status_message]), G.useEffect(() => {
    if (!g) return;
    const _ = e.node_id || e.entry_id;
    return f(e.entry_id), h(_), () => {
      h(null);
    };
  }, [g, e.node_id, e.entry_id, h, f]);
  const b = Wr(e), k = e.is_online !== !1, { hasUpdate: F } = Dt(e), V = k && !!b.hasAlert;
  return /* @__PURE__ */ t(
    He,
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
                  ba,
                  {
                    isOnline: k,
                    hasUpdate: F,
                    hasError: V
                  }
                ),
                /* @__PURE__ */ t("div", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ t("div", { className: "text-sm sm:text-base font-semibold text-ha-text truncate", children: e.name || "OpenHVAC" }),
                  /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-ha-muted mt-0.5 font-mono", children: [
                    /* @__PURE__ */ t("span", { className: "text-ha-text font-sans", children: e.area || "Unassigned" }),
                    /* @__PURE__ */ t("span", { children: "•" }),
                    /* @__PURE__ */ t("span", { className: "text-ha-muted", children: [
                      e.host,
                      !k && " (Offline)"
                    ] }),
                    e.serial_number && /* @__PURE__ */ t(E, { children: [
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
                      /* @__PURE__ */ t(pe, { className: "h-3 w-3 text-rose-400" }),
                      /* @__PURE__ */ t("span", { className: "hidden xs:inline", children: "Rollback" })
                    ]
                  }
                ),
                e.ota_in_progress && /* @__PURE__ */ t(
                  Qs,
                  {
                    progress: e.ota_progress,
                    otaState: e.ota_state,
                    statusMessage: e.status_message
                  }
                ),
                y && !e.ota_in_progress && /* @__PURE__ */ t(
                  Q,
                  {
                    variant: "outline",
                    className: "bg-emerald-500/15 text-emerald-300 border-emerald-500/40 text-[11px] font-semibold flex items-center gap-1 animate-in fade-in",
                    title: "Firmware update completed and stability sealed",
                    children: [
                      /* @__PURE__ */ t(Z, { className: "h-3 w-3 text-emerald-400" }),
                      /* @__PURE__ */ t("span", { children: "Updated Successfully" })
                    ]
                  }
                ),
                e.flash_status === "verifying" && !e.ota_in_progress && !y && /* @__PURE__ */ t(
                  Q,
                  {
                    variant: "outline",
                    className: "bg-amber-500/10 text-amber-300 border-amber-500/30 text-[11px] font-medium animate-pulse hidden sm:inline-flex",
                    title: "ESP-IDF 30-second trial qualification window in progress",
                    children: "Trial Qualifying (~30s)"
                  }
                ),
                e.identity_status && /* @__PURE__ */ t(pa, { isAuthentic: e.identity_status === "genuine_calibrated" }),
                (e.telemetry?.live?.safeRecovery || e.advanced_telemetry?.safe_recovery) && /* @__PURE__ */ t(
                  Q,
                  {
                    variant: "outline",
                    className: "bg-amber-500/15 text-amber-300 border-amber-500/40 text-[11px] font-medium flex items-center gap-1.5 animate-pulse",
                    title: "Safe Recovery: HVAC bus isolated due to repeated crashes",
                    children: [
                      /* @__PURE__ */ t(aa, { className: "h-3 w-3 text-amber-400" }),
                      /* @__PURE__ */ t("span", { children: "Safe Recovery" })
                    ]
                  }
                ),
                /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    onClick: (_) => {
                      _.stopPropagation(), !g && !r && i(e.node_id), v(!g);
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
          y && /* @__PURE__ */ t("div", { className: "rounded-lg bg-emerald-500/10 border border-emerald-500/30 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-emerald-300 animate-in fade-in-50", children: [
            /* @__PURE__ */ t("div", { className: "flex items-start gap-2.5", children: [
              /* @__PURE__ */ t(Z, { className: "h-5 w-5 text-emerald-400 shrink-0 mt-0.5" }),
              /* @__PURE__ */ t("div", { className: "text-xs sm:text-sm", children: [
                /* @__PURE__ */ t("span", { className: "font-semibold text-emerald-200", children: "Firmware Update Complete:" }),
                " ",
                e.status_message || "Active partition validated and committed to otadata. Rollback cancelled."
              ] })
            ] }),
            /* @__PURE__ */ t("div", { className: "flex items-center gap-2 shrink-0 self-end sm:self-center", children: /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: (_) => {
                  _.stopPropagation(), w(!1);
                },
                className: "p-1 rounded text-emerald-300 hover:text-emerald-100 hover:bg-emerald-500/20 transition",
                title: "Dismiss",
                children: /* @__PURE__ */ t(Me, { className: "h-4 w-4" })
              }
            ) })
          ] }),
          (e.has_rollback_alert || e.rollback_alert?.active) && /* @__PURE__ */ t("div", { className: "rounded-lg bg-rose-500/10 border border-rose-500/30 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-rose-300 animate-in fade-in-50", children: [
            /* @__PURE__ */ t("div", { className: "flex items-start gap-2.5", children: [
              /* @__PURE__ */ t(pe, { className: "h-5 w-5 text-rose-400 shrink-0 mt-0.5" }),
              /* @__PURE__ */ t("div", { className: "text-xs sm:text-sm", children: [
                /* @__PURE__ */ t("span", { className: "font-semibold text-rose-200", children: "Firmware Rollback Detected:" }),
                " ",
                "Version",
                " ",
                /* @__PURE__ */ t("span", { className: "font-mono font-medium text-rose-100", children: /* @__PURE__ */ t(W, { value: e.rollback_alert?.attempted_version }) }),
                " ",
                "failed to boot and rolled back to",
                " ",
                /* @__PURE__ */ t("span", { className: "font-mono font-medium text-rose-100", children: /* @__PURE__ */ t(W, { value: e.rollback_alert?.reverted_slot }) }),
                " ",
                e.rollback_alert?.reason ? `(${e.rollback_alert.reason}).` : "."
              ] })
            ] }),
            /* @__PURE__ */ t("div", { className: "flex items-center gap-2 shrink-0 self-end sm:self-center", children: [
              /* @__PURE__ */ t(
                B,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (_) => {
                    _.stopPropagation(), v(!0);
                  },
                  className: "border-rose-500/40 bg-rose-950/40 text-rose-200 hover:bg-rose-900/60 hover:text-white shrink-0 h-8 px-2.5 text-xs",
                  children: "Inspect Diagnostics"
                }
              ),
              /* @__PURE__ */ t(
                B,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (_) => {
                    _.stopPropagation(), p(e.node_id);
                  },
                  className: "border-rose-500/40 bg-rose-950/40 text-rose-200 hover:bg-rose-900/60 hover:text-white shrink-0 h-8 px-2.5 text-xs allow-offline",
                  children: "Dismiss"
                }
              )
            ] })
          ] }),
          (e.telemetry?.live?.safeRecovery || e.advanced_telemetry?.safe_recovery) && /* @__PURE__ */ t("div", { className: "rounded-lg bg-amber-500/10 border border-amber-500/30 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-amber-300 animate-in fade-in-50", children: [
            /* @__PURE__ */ t("div", { className: "flex items-start gap-2.5", children: [
              /* @__PURE__ */ t(ze, { className: "h-5 w-5 text-amber-400 shrink-0 mt-0.5" }),
              /* @__PURE__ */ t("div", { className: "text-xs sm:text-sm", children: [
                /* @__PURE__ */ t("span", { className: "font-semibold text-amber-200", children: "Safe Recovery Mode Active:" }),
                " ",
                "HVAC serial bus communication is halted to isolate the equipment after ",
                e.telemetry?.live?.unstableBoots || e.advanced_telemetry?.unstable_boots || "3",
                " consecutive software crashes (",
                e.advanced_telemetry?.reset_reason || "Panic",
                "). Wi-Fi and OTA management remain online for diagnosis. Safe Recovery will self-heal after 30 seconds of stable runtime."
              ] })
            ] }),
            /* @__PURE__ */ t("div", { className: "flex items-center gap-2 shrink-0 self-end sm:self-center", children: /* @__PURE__ */ t(
              B,
              {
                variant: "outline",
                size: "sm",
                onClick: (_) => {
                  _.stopPropagation(), v(!0);
                },
                className: "border-amber-500/40 bg-amber-950/40 text-amber-200 hover:bg-amber-900/60 hover:text-white shrink-0 h-8 px-2.5 text-xs",
                children: "Inspect Diagnostics"
              }
            ) })
          ] }),
          /* @__PURE__ */ t(
            oa,
            {
              isOnline: k,
              lastSeen: e.last_seen,
              lastSeenFormatted: e.last_seen_formatted,
              children: [
                /* @__PURE__ */ t("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-ha-border", children: [
                  /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-2 sm:flex sm:items-center sm:gap-2.5 w-full sm:w-auto", children: [
                    /* @__PURE__ */ t(
                      B,
                      {
                        variant: "outline",
                        size: "sm",
                        onClick: (_) => {
                          _.stopPropagation(), m("restart", e);
                        },
                        className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
                        children: [
                          /* @__PURE__ */ t(ta, { className: "h-4 w-4 text-amber-400 shrink-0" }),
                          /* @__PURE__ */ t("span", { className: "truncate", children: "Restart" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ t(
                      B,
                      {
                        variant: "outline",
                        size: "sm",
                        onClick: (_) => {
                          _.stopPropagation(), m("rollback", e);
                        },
                        className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
                        children: [
                          /* @__PURE__ */ t(ds, { className: "h-4 w-4 text-sky-400 shrink-0" }),
                          /* @__PURE__ */ t("span", { className: "truncate", children: "Slot Rollback" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ t(
                      B,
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
                      B,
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
                      B,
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
                      B,
                      {
                        variant: "outline",
                        size: "sm",
                        onClick: (_) => {
                          _.stopPropagation(), m("settings", e);
                        },
                        className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
                        title: "Configure controller settings, debug mode, and installation metadata",
                        children: [
                          /* @__PURE__ */ t(ra, { className: "h-4 w-4 text-sky-400 shrink-0" }),
                          /* @__PURE__ */ t("span", { className: "truncate", children: "Settings" })
                        ]
                      }
                    )
                  ] }),
                  e.ota_in_progress && /* @__PURE__ */ t(
                    B,
                    {
                      variant: "destructive",
                      size: "sm",
                      onClick: (_) => {
                        _.stopPropagation(), u(e.entry_id);
                      },
                      className: "h-10 sm:h-9 px-3 text-xs sm:text-sm bg-rose-600/20 text-rose-300 border border-rose-500/30 hover:bg-rose-600/40 flex items-center justify-center gap-1.5 w-full sm:w-auto",
                      children: [
                        /* @__PURE__ */ t(Bn, { className: "h-4 w-4" }),
                        /* @__PURE__ */ t("span", { children: "Cancel OTA" })
                      ]
                    }
                  )
                ] }),
                g && /* @__PURE__ */ t(
                  xa,
                  {
                    node: e,
                    onClose: () => v(!1)
                  }
                ),
                /* @__PURE__ */ t(ro, { node: e }),
                /* @__PURE__ */ t("div", { className: "pt-3 border-t border-ha-border overflow-visible", children: /* @__PURE__ */ t(
                  ga,
                  {
                    id: e.node_id,
                    currentBrand: e.brand,
                    currentVersion: e.installed_version,
                    latestVersion: e.latest_version,
                    availableBrands: e.available_brands || (e.brand ? [e.brand] : []),
                    availableBrandDescriptors: e.available_brand_descriptors,
                    availableVersions: e.available_versions || (e.installed_version ? [e.installed_version] : []),
                    brandAvailableVersions: e.brand_available_versions,
                    isOnline: k,
                    isFlashing: e.ota_in_progress,
                    progress: e.ota_progress,
                    statusMessage: e.status_message,
                    otaState: e.ota_state,
                    selectedBrand: a,
                    selectedVersion: n,
                    isSubmitting: s,
                    errorMessage: o,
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
}, ko = ({ candidates: e }) => {
  const r = N((l) => l.adoptCandidate), [a, n] = z(null), [s, o] = z(/* @__PURE__ */ new Set());
  if (!e || e.length === 0) return null;
  const i = async (l) => {
    n(l.entry_id);
    try {
      await r(l.entry_id) && o((d) => /* @__PURE__ */ new Set([...d, l.entry_id]));
    } finally {
      n(null);
    }
  };
  return /* @__PURE__ */ t("div", { className: "mb-6 space-y-2", children: e.map((l) => {
    const c = a === l.entry_id, d = s.has(l.entry_id);
    return /* @__PURE__ */ t(
      na,
      {
        variant: "warning",
        icon: /* @__PURE__ */ t("div", { className: "p-2 rounded-lg bg-amber-500/20 text-amber-400", children: /* @__PURE__ */ t(Pt, { className: "h-4 w-4" }) }),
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
          B,
          {
            size: "sm",
            disabled: c || d,
            onClick: () => i(l),
            className: "text-xs bg-amber-600 hover:bg-amber-500 text-white shrink-0 font-medium flex items-center gap-1.5",
            children: [
              c ? /* @__PURE__ */ t(te, { className: "h-3.5 w-3.5 animate-spin" }) : d ? /* @__PURE__ */ t(Se, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
              /* @__PURE__ */ t("span", { children: d ? "Adopted" : c ? "Adopting..." : "Adopt into LinkerLabs" })
            ]
          }
        )
      },
      l.entry_id
    );
  }) });
}, mr = ({
  open: e,
  onClose: r,
  title: a,
  description: n,
  icon: s,
  iconContainerClass: o = "bg-amber-500/10 text-amber-400 border border-amber-500/20",
  confirmLabel: i,
  confirmingLabel: l,
  confirmedLabel: c,
  confirmButtonClass: d = "bg-amber-600 hover:bg-amber-500 text-white",
  onConfirm: m
}) => {
  const [u, p] = z(!1), [h, f] = z(!1), g = () => {
    u || (f(!1), r());
  };
  return /* @__PURE__ */ t(
    Be,
    {
      open: e,
      onOpenChange: g,
      size: "sm",
      icon: s,
      iconClassName: o,
      title: a,
      subtitle: n,
      footer: /* @__PURE__ */ t("div", { className: "flex items-center justify-end gap-2 w-full", children: [
        /* @__PURE__ */ t(
          B,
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
          B,
          {
            size: "sm",
            disabled: u || h,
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
              u ? /* @__PURE__ */ t(te, { className: "h-3.5 w-3.5 animate-spin" }) : h ? /* @__PURE__ */ t(Se, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
              /* @__PURE__ */ t("span", { children: h ? c : u ? l : i })
            ]
          }
        )
      ] })
    }
  );
};
var No = { "": ["<em>", "</em>"], _: ["<strong>", "</strong>"], "*": ["<strong>", "</strong>"], "~": ["<s>", "</s>"], "\n": ["<br />"], " ": ["<br />"], "-": ["<hr />"] };
function hr(e) {
  return e.replace(RegExp("^" + (e.match(/^(\t| )+/) || "")[0], "gm"), "");
}
function Ve(e) {
  return (e + "").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function kt(e, r) {
  var a, n, s, o, i, l = /((?:^|\n+)(?:\n---+|\* \*(?: \*)+)\n)|(?:^``` *(\w*)\n([\s\S]*?)\n```$)|((?:(?:^|\n+)(?:\t|  {2,}).+)+\n*)|((?:(?:^|\n)([>*+-]|\d+\.)\s+.*)+)|(?:!\[([^\]]*?)\]\(([^)]+?)\))|(\[)|(\](?:\(([^)]+?)\))?)|(?:(?:^|\n+)([^\s].*)\n(-{3,}|={3,})(?:\n+|$))|(?:(?:^|\n+)(#{1,6})\s*(.+)(?:\n+|$))|(?:`([^`].*?)`)|(  \n\n*|\n{2,}|__|\*\*|[_*]|~~)/gm, c = [], d = "", m = r || {}, u = 0;
  function p(f) {
    var g = No[f[1] || ""], v = c[c.length - 1] == f;
    return g ? g[1] ? (v ? c.pop() : c.push(f), g[0 | v]) : g[0] : f;
  }
  function h() {
    for (var f = ""; c.length; ) f += p(c[c.length - 1]);
    return f;
  }
  for (e = e.replace(/^\[(.+?)\]:\s*(.+)$/gm, function(f, g, v) {
    return m[g.toLowerCase()] = v, "";
  }).replace(/^\n+|\n+$/g, ""); s = l.exec(e); ) n = e.substring(u, s.index), u = l.lastIndex, a = s[0], n.match(/[^\\](\\\\)*\\$/) || ((i = s[3] || s[4]) ? a = '<pre class="code ' + (s[4] ? "poetry" : s[2].toLowerCase()) + '"><code' + (s[2] ? ' class="language-' + s[2].toLowerCase() + '"' : "") + ">" + hr(Ve(i).replace(/^\n+|\n+$/g, "")) + "</code></pre>" : (i = s[6]) ? (i.match(/\./) && (s[5] = s[5].replace(/^\d+/gm, "")), o = kt(hr(s[5].replace(/^\s*[>*+.-]/gm, ""))), i == ">" ? i = "blockquote" : (i = i.match(/\./) ? "ol" : "ul", o = o.replace(/^(.*)(\n|$)/gm, "<li>$1</li>")), a = "<" + i + ">" + o + "</" + i + ">") : s[8] ? a = '<img src="' + Ve(s[8]) + '" alt="' + Ve(s[7]) + '">' : s[10] ? (d = d.replace("<a>", '<a href="' + Ve(s[11] || m[n.toLowerCase()]) + '">'), a = h() + "</a>") : s[9] ? a = "<a>" : s[12] || s[14] ? a = "<" + (i = "h" + (s[14] ? s[14].length : s[13] > "=" ? 1 : 2)) + ">" + kt(s[12] || s[15], m) + "</" + i + ">" : s[16] ? a = "<code>" + Ve(s[16]) + "</code>" : (s[17] || s[1]) && (a = p(s[17] || "--"))), d += n, d += a;
  return (d + e.substring(u) + h()).replace(/^\n+|\n+$/g, "");
}
const va = K(
  ({
    checked: e = !1,
    onCheckedChange: r,
    disabled: a = !1,
    id: n,
    size: s = "default",
    activeColorClass: o = "bg-ha-primary border-ha-primary",
    className: i,
    "aria-label": l
  }, c) => {
    const d = () => {
      a || r?.(!e);
    }, m = (p) => {
      a || (p.key === " " || p.key === "Enter") && (p.preventDefault(), r?.(!e));
    }, u = s === "sm";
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
        className: D(
          "peer relative inline-flex shrink-0 cursor-pointer items-center rounded-full border transition-colors select-none",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-ha-primary focus-visible:ring-offset-1 focus-visible:ring-offset-ha-card",
          u ? "h-4 w-7 border-transparent" : "h-5 w-9 border-transparent",
          e ? o : "bg-ha-card-subtle border-ha-border hover:border-ha-border/80",
          a && "cursor-not-allowed opacity-50",
          i
        ),
        children: /* @__PURE__ */ t(
          "span",
          {
            className: D(
              "pointer-events-none block rounded-full bg-white shadow-sm ring-0 transition-transform duration-150 ease-in-out",
              u ? D("h-3 w-3", e ? "translate-x-3.5" : "translate-x-0.5") : D("h-4 w-4", e ? "translate-x-4.5" : "translate-x-0.5")
            )
          }
        )
      }
    );
  }
);
va.displayName = "Switch";
const Xe = K(
  ({
    checked: e = !1,
    onCheckedChange: r,
    disabled: a = !1,
    id: n,
    label: s,
    description: o,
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
        "aria-label": c || (typeof s == "string" ? s : void 0),
        tabIndex: a ? -1 : 0,
        onClick: m,
        onKeyDown: (h) => {
          a || (h.key === " " || h.key === "Enter") && (h.preventDefault(), r?.(!e));
        },
        className: D(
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
            className: D(
              "h-3 w-3 stroke-[3] transition-transform duration-100",
              e ? "scale-100 opacity-100" : "scale-50 opacity-0"
            )
          }
        )
      }
    );
    return !s && !o ? p : /* @__PURE__ */ t(
      "div",
      {
        onClick: m,
        className: D(
          "flex items-start gap-2.5 select-none",
          a ? "cursor-not-allowed opacity-60" : "cursor-pointer",
          i
        ),
        children: [
          /* @__PURE__ */ t("div", { className: "pt-0.5", children: p }),
          /* @__PURE__ */ t("div", { className: "space-y-0.5", children: [
            s && /* @__PURE__ */ t("label", { className: "text-xs font-medium text-ha-text leading-tight block cursor-pointer", children: s }),
            o && /* @__PURE__ */ t("p", { className: "text-[11px] text-ha-muted leading-relaxed block", children: o })
          ] })
        ]
      }
    );
  }
);
Xe.displayName = "Checkbox";
const Co = ({
  open: e,
  onClose: r,
  node: a
}) => {
  const n = N((x) => x.hass), s = N(
    (x) => a ? !!x.isTogglingVerboseDebug[a.entry_id] : !1
  ), o = N((x) => x.setVerboseDebug), i = N((x) => x.saveNodeMetadata);
  N((x) => x.requestDiagnostics);
  const [l, c] = z("responsive"), [d, m] = z(!0), [u, p] = z(!1), [h, f] = z(!1), [g, v] = z(""), [y, w] = z(""), [b, k] = z(""), [F, V] = z(""), [_, T] = z(!1), [H, A] = z(!1), [M, C] = z(null);
  if (Y(() => {
    a && (v(a.indoor_model || ""), w(a.outdoor_model || ""), k(a.location_tag || ""), V(a.custom_notes || ""), C(null), A(!1));
  }, [a, e]), !e || !a) return null;
  const $ = async (x) => {
    if (a.is_online)
      try {
        await o(a.entry_id, x);
      } catch (S) {
        C(S?.message || "Failed to toggle debug logging.");
      }
  }, X = async () => {
    T(!0), C(null), A(!1);
    try {
      const x = await i(a.entry_id, {
        indoor_model: g.trim(),
        outdoor_model: y.trim(),
        location_tag: b.trim(),
        custom_notes: F.trim()
      });
      if (n)
        try {
          await q(n, {
            type: "linkerlabs/firmware/set_hvac_polarity",
            entry_id: a.entry_id,
            inv_rx: u,
            inv_tx: h
          });
        } catch {
        }
      x ? (A(!0), setTimeout(() => {
        A(!1), r();
      }, 1200)) : C("Failed to save configuration to Home Assistant backend.");
    } catch (x) {
      C(x?.message || "An unexpected error occurred while saving.");
    } finally {
      T(!1);
    }
  };
  return /* @__PURE__ */ t(
    Be,
    {
      open: e,
      onOpenChange: r,
      size: "lg",
      icon: /* @__PURE__ */ t(ra, { className: "h-5 w-5 text-sky-400" }),
      title: `Controller Settings (${a.mac_suffix})`,
      subtitle: `${a.name || "OpenHVAC Controller"} • IP: ${a.host || "Unknown"}`,
      badge: /* @__PURE__ */ t("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-ha-card-subtle text-ha-text border border-ha-border", children: a.brand ? a.brand.toUpperCase() : "UNASSIGNED" }),
      footer: /* @__PURE__ */ t("div", { className: "w-full flex flex-col sm:flex-row items-center justify-between gap-3", children: [
        /* @__PURE__ */ t("div", { className: "text-xs min-h-5 flex items-center", children: [
          H && /* @__PURE__ */ t("span", { className: "text-emerald-400 flex items-center gap-1.5 font-medium animate-in fade-in", children: [
            /* @__PURE__ */ t(Z, { className: "h-4 w-4" }),
            "Settings saved permanently to Home Assistant host."
          ] }),
          M && /* @__PURE__ */ t("span", { className: "text-rose-400 flex items-center gap-1.5 font-medium animate-in fade-in", children: [
            /* @__PURE__ */ t(Lt, { className: "h-4 w-4 shrink-0" }),
            M
          ] })
        ] }),
        /* @__PURE__ */ t("div", { className: "flex items-center gap-2 self-end sm:self-center", children: [
          /* @__PURE__ */ t(
            B,
            {
              variant: "outline",
              size: "sm",
              disabled: _,
              onClick: r,
              className: "border-ha-border bg-ha-card text-ha-muted hover:text-ha-text",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ t(
            B,
            {
              size: "sm",
              isLoading: _,
              loadingText: "Saving...",
              onClick: X,
              leftIcon: /* @__PURE__ */ t(ys, { className: "h-4 w-4" }),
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
            De,
            {
              icon: /* @__PURE__ */ t(Ae, { className: "h-4 w-4 text-amber-400" }),
              title: "Verbose Protocol Debugging",
              description: "Stream raw UART packet frames, byte dumps, and internal state transitions over TCP port 8888. Automatically reverts to OFF when panel closes.",
              badge: a.is_verbose_debug ? /* @__PURE__ */ t("span", { className: "text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1", children: [
                /* @__PURE__ */ t("span", { className: "h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" }),
                "Active"
              ] }) : void 0,
              children: /* @__PURE__ */ t(
                va,
                {
                  checked: !!a.is_verbose_debug,
                  disabled: s || a.is_online === !1,
                  activeColorClass: "bg-amber-500 border-amber-500",
                  onCheckedChange: $,
                  "aria-label": "Toggle Verbose Protocol Debugging"
                }
              )
            }
          ),
          /* @__PURE__ */ t(
            De,
            {
              icon: /* @__PURE__ */ t(Fs, { className: "h-4 w-4 text-sky-400" }),
              title: "Telemetry Stream Cadence",
              description: "Sampling frequency for live HVAC temperatures, power rails, and silicon diagnostics.",
              children: /* @__PURE__ */ t("div", { className: "w-56", children: /* @__PURE__ */ t(Ht, { value: l, onValueChange: c, children: [
                /* @__PURE__ */ t(st, { className: "h-8 text-xs bg-ha-bg", children: /* @__PURE__ */ t(Bt, { placeholder: "Select mode" }) }),
                /* @__PURE__ */ t(ot, { children: [
                  /* @__PURE__ */ t(fe, { value: "responsive", children: "Responsive (1.0s focused / 15s fleet)" }),
                  /* @__PURE__ */ t(fe, { value: "balanced", children: "Balanced (2.0s focused / 20s fleet)" }),
                  /* @__PURE__ */ t(fe, { value: "eco", children: "Eco Mode (5.0s focused / 30s fleet)" })
                ] })
              ] }) })
            }
          ),
          /* @__PURE__ */ t(
            De,
            {
              icon: /* @__PURE__ */ t(vs, { className: "h-4 w-4 text-emerald-400" }),
              title: "Auto-Query On Expansion",
              description: "Automatically trigger on-demand hardware diagnostics when expanding this controller card.",
              noBorder: !0,
              children: /* @__PURE__ */ t(
                Xe,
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
            /* @__PURE__ */ t(Jr, { className: "h-4 w-4 text-purple-400" }),
            /* @__PURE__ */ t("h3", { className: "text-xs font-semibold text-ha-text uppercase tracking-wider", children: "HVAC Bus Signal & Polarity" })
          ] }),
          /* @__PURE__ */ t(
            De,
            {
              title: "Invert UART RX Signal",
              description: "Invert receiver logic levels (active-low vs active-high). Required for optocoupler-isolated CN105/S21 adapter boards.",
              children: /* @__PURE__ */ t(
                Xe,
                {
                  checked: u,
                  onCheckedChange: p,
                  "aria-label": "Invert UART RX Signal"
                }
              )
            }
          ),
          /* @__PURE__ */ t(
            De,
            {
              title: "Invert UART TX Signal",
              description: "Invert transmitter logic levels. Leave unchecked for standard direct 3.3V UART connections.",
              noBorder: !0,
              children: /* @__PURE__ */ t(
                Xe,
                {
                  checked: h,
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
                  onChange: (x) => v(x.target.value),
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
                  onChange: (x) => w(x.target.value),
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
                  onChange: (x) => k(x.target.value),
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
                value: F,
                onChange: (x) => V(x.target.value),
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
}, So = () => {
  const e = N((v) => v.activeModal), r = N((v) => v.setActiveModal), a = N((v) => v.restartNode), n = N((v) => v.rollbackNode), s = N((v) => v.getReleaseNotes), o = N((v) => v.selectedBrands), i = N((v) => v.selectedVersions), [l, c] = z(!1), [d, m] = z(null), u = e.node, p = e.type !== null && u !== null, h = e.targetVersion || (u ? i[u.node_id] : void 0) || u?.latest_version || u?.installed_version, f = ee(() => d ? kt(d) : "", [d]);
  Y(() => {
    if (e.type === "changelog" && u) {
      c(!0);
      const v = e.targetVersion || i[u.node_id] || u.latest_version || u.installed_version || "", y = o[u.node_id] || u.brand || "";
      v && y ? s(v, y).then((w) => {
        m(
          w || "No release notes available for this version."
        );
      }).finally(() => c(!1)) : (m("No release notes available for unassigned brand."), c(!1));
    } else
      m(null);
  }, [
    e.type,
    e.targetVersion,
    u,
    i,
    o,
    s
  ]);
  const g = () => {
    r(null);
  };
  return !p || !u ? null : /* @__PURE__ */ t(E, { children: [
    /* @__PURE__ */ t(
      mr,
      {
        open: e.type === "restart",
        onClose: g,
        icon: /* @__PURE__ */ t(ta, { className: "h-5 w-5" }),
        iconContainerClass: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
        title: `Restart Controller (${u.mac_suffix})?`,
        description: /* @__PURE__ */ t(E, { children: [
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
      mr,
      {
        open: e.type === "rollback",
        onClose: g,
        icon: /* @__PURE__ */ t(ze, { className: "h-5 w-5" }),
        iconContainerClass: "bg-rose-500/10 text-rose-400 border border-rose-500/20",
        title: "Rollback Active Boot Partition?",
        description: /* @__PURE__ */ t(E, { children: [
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
          await n(u.entry_id);
        }
      }
    ),
    e.type === "changelog" && /* @__PURE__ */ t(
      Be,
      {
        open: !0,
        onOpenChange: g,
        size: "lg",
        icon: /* @__PURE__ */ t($e, { className: "h-5 w-5 text-sky-400" }),
        title: "Firmware Changelog",
        badge: h ? /* @__PURE__ */ t("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-400 border border-sky-500/30 font-medium", children: h }) : void 0,
        subtitle: "Official release notes and differential update summary from GitHub Releases.",
        footer: /* @__PURE__ */ t(
          B,
          {
            variant: "outline",
            size: "sm",
            onClick: g,
            className: "text-xs border-ha-border bg-ha-card text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle",
            children: "Close"
          }
        ),
        children: /* @__PURE__ */ t("div", { className: "prose-ha p-3 sm:p-4 rounded-lg bg-ha-bg border border-ha-border select-text shadow-inner", children: l ? /* @__PURE__ */ t("div", { className: "flex items-center justify-center p-8 gap-2 text-ha-muted", children: [
          /* @__PURE__ */ t(te, { className: "h-4 w-4 animate-spin text-sky-400" }),
          /* @__PURE__ */ t("span", { children: "Loading release notes..." })
        ] }) : d ? /* @__PURE__ */ t("div", { dangerouslySetInnerHTML: { __html: f } }) : /* @__PURE__ */ t("span", { className: "text-ha-muted italic", children: "No release notes available for this version." }) })
      }
    ),
    /* @__PURE__ */ t(
      xo,
      {
        open: e.type === "manual_ota",
        onClose: g,
        node: u
      }
    ),
    /* @__PURE__ */ t(
      Co,
      {
        open: e.type === "settings",
        onClose: g,
        node: u
      }
    )
  ] });
};
function Ao(e = /* @__PURE__ */ new Date()) {
  const r = (a, n = 2) => String(a).padStart(n, "0");
  return `${r(e.getHours())}:${r(e.getMinutes())}:${r(e.getSeconds())}.${r(e.getMilliseconds(), 3)}`;
}
const $o = () => {
  const { activeModal: e, setActiveModal: r, subscribeTerminal: a, sendTerminalData: n } = N(), s = e.type === "terminal" ? e.node : null, o = e.type === "terminal" && s !== null, [i, l] = z([]), [c, d] = z("connecting"), [m, u] = z(""), [p, h] = z(!0), [f, g] = z(!1), [v, y] = z(""), [w, b] = z(!1), k = ge(null);
  Y(() => {
    if (!o || !s) return;
    l([]), d("connecting"), u("");
    let A, M = !0;
    return a(
      s.entry_id,
      (C) => {
        M && l(($) => [...$.slice(-499), C]);
      },
      (C) => {
        M && l(C);
      },
      (C, $) => {
        M && (d(C), $ && u($));
      }
    ).then((C) => {
      M ? A = C : C();
    }), () => {
      M = !1, A && A();
    };
  }, [o, s, a]), Y(() => {
    p && k.current && (k.current.scrollTop = k.current.scrollHeight);
  }, [i, p]);
  const F = () => {
    if (!k.current) return;
    const { scrollTop: A, scrollHeight: M, clientHeight: C } = k.current, $ = M - A - C < 40;
    $ !== p && h($);
  }, V = () => {
    r(null);
  }, _ = () => {
    if (i.length === 0) return;
    const A = i.map((M) => `[${M.timestamp}] ${M.text}`).join(`
`);
    navigator.clipboard.writeText(A), g(!0), setTimeout(() => g(!1), 2e3);
  }, T = () => {
    l([]);
  }, H = ye(
    async (A) => {
      const M = (A ?? v).trim();
      if (!(!M || !s || w)) {
        b(!0);
        try {
          const C = Ao();
          l(($) => [
            ...$.slice(-499),
            { timestamp: C, text: `> ${M}`, level: "tx" }
          ]), await n(s.entry_id, M), A || y("");
        } finally {
          b(!1);
        }
      }
    },
    [v, s, w, n]
  );
  return !o || !s ? null : /* @__PURE__ */ t(
    Be,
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
          s.name || "OpenHVAC",
          " • ",
          s.host,
          ":",
          s.diag_port || 8888,
          ")"
        ] })
      ] }),
      subtitle: "On-demand raw diagnostic TCP stream and RS-485/UART bus monitor",
      headerActions: /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-mono border border-ha-border bg-ha-card-subtle", children: [
          c === "connected" && /* @__PURE__ */ t(E, { children: [
            /* @__PURE__ */ t("span", { className: "relative flex h-2 w-2", children: [
              /* @__PURE__ */ t("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }),
              /* @__PURE__ */ t("span", { className: "relative inline-flex rounded-full h-2 w-2 bg-emerald-500" })
            ] }),
            /* @__PURE__ */ t("span", { className: "text-emerald-400 text-[11px] sm:text-xs", children: "Online" })
          ] }),
          (c === "connecting" || c === "reconnecting") && /* @__PURE__ */ t(E, { children: [
            /* @__PURE__ */ t(te, { className: "h-3 w-3 animate-spin text-amber-400" }),
            /* @__PURE__ */ t("span", { className: "text-amber-400 capitalize text-[11px] sm:text-xs", children: [
              c,
              "..."
            ] })
          ] }),
          c === "disconnected" && /* @__PURE__ */ t(E, { children: [
            /* @__PURE__ */ t(ir, { className: "h-2 w-2 text-ha-muted" }),
            /* @__PURE__ */ t("span", { className: "text-ha-muted text-[11px] sm:text-xs", children: "Disconnected" })
          ] }),
          c === "error" && /* @__PURE__ */ t(E, { children: [
            /* @__PURE__ */ t(ir, { className: "h-2 w-2 text-rose-500" }),
            /* @__PURE__ */ t("span", { className: "text-rose-400 text-[11px] sm:text-xs", title: m, children: "Error" })
          ] })
        ] }),
        /* @__PURE__ */ t(
          B,
          {
            variant: "outline",
            size: "sm",
            onClick: _,
            disabled: i.length === 0,
            className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1.5",
            title: "Copy console logs to clipboard",
            children: f ? /* @__PURE__ */ t(E, { children: [
              /* @__PURE__ */ t(Se, { className: "h-3.5 w-3.5 text-emerald-400" }),
              /* @__PURE__ */ t("span", { className: "text-emerald-400 hidden sm:inline", children: "Copied" })
            ] }) : /* @__PURE__ */ t(E, { children: [
              /* @__PURE__ */ t(Qr, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ t("span", { className: "hidden sm:inline", children: "Copy" })
            ] })
          }
        ),
        /* @__PURE__ */ t(
          B,
          {
            variant: "outline",
            size: "sm",
            onClick: T,
            disabled: i.length === 0,
            className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1.5",
            title: "Clear terminal buffer",
            children: [
              /* @__PURE__ */ t(Ls, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ t("span", { className: "hidden sm:inline", children: "Clear" })
            ]
          }
        ),
        /* @__PURE__ */ t(
          B,
          {
            variant: "outline",
            size: "sm",
            onClick: () => h((A) => !A),
            className: `h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1.5 ${p ? "bg-ha-card-subtle text-sky-400 border-sky-500/30" : "bg-ha-card text-ha-muted hover:bg-ha-card-subtle hover:text-ha-text"}`,
            title: "Toggle sticky auto-scroll",
            children: [
              /* @__PURE__ */ t(zn, { className: "h-3.5 w-3.5" }),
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
              onClick: () => H("status"),
              className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/40 text-ha-text border border-ha-border font-mono text-[11px] transition-colors",
              children: "status"
            }
          ),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => H("reboot"),
              className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/40 text-ha-text border border-ha-border font-mono text-[11px] transition-colors",
              children: "reboot"
            }
          ),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => H("info"),
              className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/40 text-ha-text border border-ha-border font-mono text-[11px] transition-colors",
              children: "info"
            }
          )
        ] }),
        /* @__PURE__ */ t(
          "form",
          {
            onSubmit: (A) => {
              A.preventDefault(), H();
            },
            className: "flex items-center gap-2",
            children: [
              /* @__PURE__ */ t("div", { className: "relative flex-1 min-w-0", children: [
                /* @__PURE__ */ t("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-ha-muted font-mono text-sm select-none", children: ">" }),
                /* @__PURE__ */ t(
                  "input",
                  {
                    type: "text",
                    value: v,
                    onChange: (A) => y(A.target.value),
                    placeholder: "Type command (e.g. status) and press Enter...",
                    disabled: c !== "connected" || w,
                    className: "w-full pl-7 pr-3 py-2 bg-ha-bg border border-ha-border rounded-lg text-xs font-mono text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-ha-primary focus:ring-1 focus:ring-ha-primary/30 disabled:opacity-50"
                  }
                )
              ] }),
              /* @__PURE__ */ t(
                B,
                {
                  type: "submit",
                  size: "sm",
                  disabled: c !== "connected" || !v.trim() || w,
                  className: "h-9 px-3 sm:px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium rounded-lg shrink-0 flex items-center gap-1.5",
                  children: [
                    w ? /* @__PURE__ */ t(te, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ t(Cs, { className: "h-3.5 w-3.5" }),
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
          ref: k,
          onScroll: F,
          className: "my-1 sm:my-2 flex-1 overflow-y-auto max-h-[50vh] sm:max-h-[58vh] min-h-[220px] sm:min-h-[340px] bg-ha-bg border border-ha-border text-ha-text rounded-lg p-2.5 sm:p-3 font-mono text-xs leading-relaxed select-text shadow-inner",
          children: i.length === 0 ? /* @__PURE__ */ t("div", { className: "h-full flex flex-col items-center justify-center text-ha-muted py-12 sm:py-16", children: c === "connecting" ? /* @__PURE__ */ t(E, { children: [
            /* @__PURE__ */ t(te, { className: "h-6 w-6 animate-spin text-amber-400 mb-2" }),
            /* @__PURE__ */ t("p", { children: [
              "Connecting to ",
              s.host,
              ":",
              s.diag_port || 8888,
              "..."
            ] }),
            /* @__PURE__ */ t("p", { className: "text-[11px] text-ha-muted/70 mt-1", children: "Opening raw TCP diagnostic stream socket on demand" })
          ] }) : /* @__PURE__ */ t(E, { children: [
            /* @__PURE__ */ t(_t, { className: "h-8 w-8 text-ha-muted/70 mb-2" }),
            /* @__PURE__ */ t("p", { children: "Stream connected. Awaiting HVAC frames or telemetry..." })
          ] }) }) : /* @__PURE__ */ t("div", { className: "space-y-0.5", children: i.map((A, M) => {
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
              M
            );
          }) })
        }
      )
    }
  );
}, _a = ({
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
), Mo = () => {
  const e = N((x) => x.fleetNodes), r = N((x) => x.unmanagedCandidates), a = N((x) => x.isRefreshing), n = N((x) => x.expandedNodes), s = N((x) => x.searchQuery), o = N((x) => x.filterStatus), i = N((x) => x.selectedBrands), l = N((x) => x.selectedVersions), c = N((x) => x.submitting), d = N((x) => x.errors), m = N((x) => x.setSearchQuery), u = N((x) => x.setFilterStatus), p = N((x) => x.expandAll), h = N((x) => x.collapseAll), f = N((x) => x.subscribeFleet), g = N((x) => x.refreshFleet), v = N((x) => x.probeNode), y = N((x) => x.toggleAccordion), w = N((x) => x.setSelectedBrand), b = N((x) => x.setSelectedVersion), k = N((x) => x.flashNode), F = N((x) => x.batchFlash), V = N((x) => x.mockAllUpdatesAvailable), _ = N((x) => x.toggleMockAllUpdates), T = ge(null);
  Y(() => {
    let x;
    return f().then((S) => {
      x = S;
    }), v(), () => {
      x && x();
    };
  }, [f, v]), Y(() => {
    const x = T.current;
    if (!x) return;
    let S = x.querySelector("ha-menu-button");
    S || (S = document.createElement("ha-menu-button"), x.appendChild(S));
    const ne = N.getState().hass;
    ne && (S.hass = ne);
  }, []);
  const H = ee(() => {
    const x = s.toLowerCase().trim();
    return e.filter((S) => {
      if (o === "online" && S.is_online === !1 || o === "offline" && S.is_online !== !1 || o === "outdated" && !nr(S, void 0, V))
        return !1;
      if (x) {
        const ne = (S.name || "").toLowerCase().includes(x), it = (S.area || "").toLowerCase().includes(x), lt = (S.host || "").toLowerCase().includes(x), xe = (S.mac || "").toLowerCase().includes(x), je = (S.brand || "").toLowerCase().includes(x), Oe = (S.mac_suffix || "").toLowerCase().includes(x);
        return ne || it || lt || xe || je || Oe;
      }
      return !0;
    });
  }, [e, s, o, V]), A = e.length, M = e.filter((x) => x.is_online !== !1).length, C = A - M, $ = e.filter(
    (x) => nr(x, void 0, V)
  ).length, X = e.length > 0 && n.size === e.length;
  return /* @__PURE__ */ t("div", { className: "h-full w-full flex flex-col bg-ha-bg text-ha-text font-sans selection:bg-sky-500/30 overflow-hidden", children: [
    /* @__PURE__ */ t(So, {}),
    /* @__PURE__ */ t($o, {}),
    /* @__PURE__ */ t("header", { className: "shrink-0 flex items-center justify-between border-b border-ha-border bg-ha-card px-4 sm:px-6 lg:px-8 py-3.5 shadow-sm z-10", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-3.5", children: [
        /* @__PURE__ */ t(
          "div",
          {
            ref: T,
            className: "flex items-center md:hidden"
          }
        ),
        /* @__PURE__ */ t("div", { className: "h-10 w-10 rounded-xl bg-ha-card-subtle border border-ha-border flex items-center justify-center p-2 shrink-0 shadow-inner", children: /* @__PURE__ */ t(_a, { className: "h-5 w-auto" }) }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ t("h1", { className: "text-lg sm:text-xl font-bold text-ha-text tracking-tight", children: "LinkerLabs Firmware Supervisory" }),
          /* @__PURE__ */ t("p", { className: "text-sm text-ha-muted hidden sm:block", children: "OpenHVAC controller fleet & differential firmware manager" })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5", children: [
        $ > 0 && /* @__PURE__ */ t(
          B,
          {
            size: "sm",
            onClick: () => F(),
            className: "hidden md:flex text-sm bg-amber-600 hover:bg-amber-500 text-white font-medium items-center gap-2 h-9 px-3.5",
            children: [
              /* @__PURE__ */ t(Rt, { className: "h-4 w-4" }),
              /* @__PURE__ */ t("span", { children: [
                "Update All (",
                $,
                ")"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ t(
          B,
          {
            variant: "outline",
            size: "sm",
            disabled: a,
            onClick: () => g(),
            className: "flex items-center gap-2 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle h-9 px-3.5",
            children: [
              /* @__PURE__ */ t(
                ea,
                {
                  className: `h-4 w-4 text-sky-400 ${a ? "animate-spin" : ""}`
                }
              ),
              /* @__PURE__ */ t("span", { className: "hidden sm:inline", children: a ? "Checking Fleet..." : "Refresh" })
            ]
          }
        ),
        /* @__PURE__ */ t(
          B,
          {
            variant: "outline",
            size: "sm",
            onClick: () => _(),
            className: `flex items-center gap-1.5 text-xs border h-9 px-3 transition ${V ? "bg-amber-500/20 text-amber-300 border-amber-500/50" : "border-ha-border bg-ha-card text-ha-muted hover:text-ha-text"}`,
            title: "Dev: Simulate pending updates on all entities for cosmetic testing",
            children: [
              /* @__PURE__ */ t(jn, { className: "h-4 w-4 text-amber-400" }),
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
      /* @__PURE__ */ t(ho, {}),
      /* @__PURE__ */ t(ko, { candidates: r }),
      /* @__PURE__ */ t(
        He,
        {
          padding: "sm",
          className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3",
          children: [
            /* @__PURE__ */ t("div", { className: "relative flex-1 min-w-[220px]", children: [
              /* @__PURE__ */ t(ks, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ha-muted" }),
              /* @__PURE__ */ t(
                "input",
                {
                  type: "text",
                  value: s,
                  onChange: (x) => m(x.target.value),
                  placeholder: "Search controllers...",
                  className: "w-full pl-10 pr-3.5 py-2 text-sm bg-ha-bg border border-ha-border rounded-lg text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-sky-500/50"
                }
              )
            ] }),
            /* @__PURE__ */ t("div", { className: "flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 select-none", children: [
              /* @__PURE__ */ t(
                We,
                {
                  id: "all",
                  label: "All",
                  count: A,
                  active: o === "all",
                  onClick: u
                }
              ),
              /* @__PURE__ */ t(
                We,
                {
                  id: "outdated",
                  label: "Updates",
                  count: $,
                  active: o === "outdated",
                  onClick: u
                }
              ),
              /* @__PURE__ */ t(
                We,
                {
                  id: "online",
                  label: "Online",
                  count: M,
                  active: o === "online",
                  onClick: u
                }
              ),
              /* @__PURE__ */ t(
                We,
                {
                  id: "offline",
                  label: "Offline",
                  count: C,
                  active: o === "offline",
                  onClick: u
                }
              ),
              /* @__PURE__ */ t("div", { className: "h-5 w-px bg-ha-border mx-1 shrink-0" }),
              /* @__PURE__ */ t(
                B,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: X ? h : p,
                  className: "h-8 px-2.5 text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-white shrink-0 flex items-center gap-1.5",
                  children: X ? /* @__PURE__ */ t(E, { children: [
                    /* @__PURE__ */ t(Kn, { className: "h-4 w-4" }),
                    /* @__PURE__ */ t("span", { className: "hidden md:inline", children: "Collapse" })
                  ] }) : /* @__PURE__ */ t(E, { children: [
                    /* @__PURE__ */ t(Vt, { className: "h-4 w-4" }),
                    /* @__PURE__ */ t("span", { className: "hidden md:inline", children: "Expand" })
                  ] })
                }
              )
            ] })
          ]
        }
      ),
      H.length === 0 ? /* @__PURE__ */ t("div", { className: "text-center py-16 border border-dashed border-ha-border rounded-xl bg-ha-card/40 p-8", children: [
        /* @__PURE__ */ t(Ae, { className: "h-10 w-10 text-ha-muted mx-auto mb-3 opacity-50" }),
        /* @__PURE__ */ t("p", { className: "text-base font-medium text-ha-text", children: "No matching OpenHVAC controllers found" }),
        /* @__PURE__ */ t("p", { className: "text-sm text-ha-muted mt-1", children: "Try adjusting your search query or filter status." })
      ] }) : /* @__PURE__ */ t("div", { className: "space-y-4", children: H.map((x) => /* @__PURE__ */ t(
        wo,
        {
          node: x,
          isExpanded: n.has(x.node_id),
          selectedBrand: i[x.node_id] || x.brand || "",
          selectedVersion: l[x.node_id] || x.latest_version || x.installed_version || "",
          isSubmitting: !!c[x.node_id],
          errorMessage: d[x.node_id],
          onToggle: y,
          onBrandChange: w,
          onVersionChange: b,
          onFlash: k
        },
        x.node_id
      )) })
    ] })
  ] });
}, ya = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}.\\!container{width:100%!important}.container{width:100%}@media(min-width:640px){.\\!container{max-width:640px!important}.container{max-width:640px}}@media(min-width:768px){.\\!container{max-width:768px!important}.container{max-width:768px}}@media(min-width:1024px){.\\!container{max-width:1024px!important}.container{max-width:1024px}}@media(min-width:1280px){.\\!container{max-width:1280px!important}.container{max-width:1280px}}@media(min-width:1536px){.\\!container{max-width:1536px!important}.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.pointer-events-none{pointer-events:none}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.inset-0{inset:0}.left-0{left:0}.left-3{left:.75rem}.left-3\\.5{left:.875rem}.right-2\\.5{right:.625rem}.right-3{right:.75rem}.top-1\\/2{top:50%}.top-3{top:.75rem}.top-full{top:100%}.isolate{isolation:isolate}.z-10{z-index:10}.z-50{z-index:50}.col-span-2{grid-column:span 2 / span 2}.m-0{margin:0}.m-2{margin:.5rem}.-mx-1{margin-left:-.25rem;margin-right:-.25rem}.-mx-2{margin-left:-.5rem;margin-right:-.5rem}.mx-1{margin-left:.25rem;margin-right:.25rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-auto{margin-top:auto;margin-bottom:auto}.-mr-1{margin-right:-.25rem}.mb-0\\.5{margin-bottom:.125rem}.mb-1{margin-bottom:.25rem}.mb-1\\.5{margin-bottom:.375rem}.mb-2{margin-bottom:.5rem}.mb-2\\.5{margin-bottom:.625rem}.mb-3{margin-bottom:.75rem}.mb-4{margin-bottom:1rem}.mb-6{margin-bottom:1.5rem}.ml-1\\.5{margin-left:.375rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.mr-1{margin-right:.25rem}.mr-1\\.5{margin-right:.375rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-1\\.5{margin-top:.375rem}.mt-2{margin-top:.5rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.line-clamp-2{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}.block{display:block}.inline-block{display:inline-block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.h-1\\.5{height:.375rem}.h-10{height:2.5rem}.h-12{height:3rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-7{height:1.75rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-full{height:100%}.h-px{height:1px}.max-h-64{max-height:16rem}.max-h-\\[50vh\\]{max-height:50vh}.max-h-\\[calc\\(100dvh-1\\.5rem\\)\\]{max-height:calc(100dvh - 1.5rem)}.max-h-\\[calc\\(100vh-1\\.5rem\\)\\]{max-height:calc(100vh - 1.5rem)}.min-h-0{min-height:0px}.min-h-5{min-height:1.25rem}.min-h-\\[220px\\]{min-height:220px}.min-h-full{min-height:100%}.min-h-screen{min-height:100vh}.w-1\\.5{width:.375rem}.w-10{width:2.5rem}.w-12{width:3rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-5{width:1.25rem}.w-56{width:14rem}.w-6{width:1.5rem}.w-7{width:1.75rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-auto{width:auto}.w-full{width:100%}.w-px{width:1px}.min-w-0{min-width:0px}.min-w-\\[220px\\]{min-width:220px}.min-w-\\[8rem\\]{min-width:8rem}.max-w-2xl{max-width:42rem}.max-w-4xl{max-width:56rem}.max-w-6xl{max-width:72rem}.max-w-\\[200px\\]{max-width:200px}.max-w-\\[70\\%\\]{max-width:70%}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-sm{max-width:24rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-0\\.5{--tw-translate-x: .125rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-3\\.5{--tw-translate-x: .875rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.scale-100{--tw-scale-x: 1;--tw-scale-y: 1;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.scale-50{--tw-scale-x: .5;--tw-scale-y: .5;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-help{cursor:help}.cursor-not-allowed{cursor:not-allowed}.cursor-pointer{cursor:pointer}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-text{-webkit-user-select:text;-moz-user-select:text;user-select:text}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.items-baseline{align-items:baseline}.items-stretch{align-items:stretch}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-3\\.5{gap:.875rem}.gap-x-4{-moz-column-gap:1rem;column-gap:1rem}.gap-y-1{row-gap:.25rem}.space-y-0\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.125rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.125rem * var(--tw-space-y-reverse))}.space-y-1>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.25rem * var(--tw-space-y-reverse))}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-2\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.625rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.625rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-3\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.875rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.875rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-6>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.5rem * var(--tw-space-y-reverse))}.self-start{align-self:flex-start}.self-end{align-self:flex-end}.self-center{align-self:center}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overflow-x-hidden{overflow-x:hidden}.overscroll-contain{overscroll-behavior:contain}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre-wrap{white-space:pre-wrap}.break-all{word-break:break-all}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:1rem}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-xl{border-radius:.75rem}.border{border-width:1px}.border-2{border-width:2px}.border-b{border-bottom-width:1px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-amber-500{--tw-border-opacity: 1;border-color:rgb(245 158 11 / var(--tw-border-opacity, 1))}.border-amber-500\\/20{border-color:#f59e0b33}.border-amber-500\\/25{border-color:#f59e0b40}.border-amber-500\\/30{border-color:#f59e0b4d}.border-amber-500\\/40{border-color:#f59e0b66}.border-amber-500\\/50{border-color:#f59e0b80}.border-border{border-color:var(--ha-card-border)}.border-cyan-500\\/30{border-color:#06b6d44d}.border-emerald-500\\/20{border-color:#10b98133}.border-emerald-500\\/25{border-color:#10b98140}.border-emerald-500\\/30{border-color:#10b9814d}.border-emerald-500\\/40{border-color:#10b98166}.border-fuchsia-500\\/25{border-color:#d946ef40}.border-fuchsia-500\\/30{border-color:#d946ef4d}.border-ha-border{border-color:var(--ha-card-border)}.border-ha-primary{border-color:var(--ha-primary)}.border-indigo-500\\/30{border-color:#6366f14d}.border-purple-500\\/20{border-color:#a855f733}.border-rose-500\\/20{border-color:#f43f5e33}.border-rose-500\\/30{border-color:#f43f5e4d}.border-rose-500\\/40{border-color:#f43f5e66}.border-rose-900\\/50{border-color:#88133780}.border-sky-500\\/25{border-color:#0ea5e940}.border-sky-500\\/30{border-color:#0ea5e94d}.border-sky-500\\/40{border-color:#0ea5e966}.border-slate-700{--tw-border-opacity: 1;border-color:rgb(51 65 85 / var(--tw-border-opacity, 1))}.border-slate-800{--tw-border-opacity: 1;border-color:rgb(30 41 59 / var(--tw-border-opacity, 1))}.border-transparent{border-color:transparent}.border-violet-500\\/30{border-color:#8b5cf64d}.border-white\\/\\[0\\.04\\]{border-color:#ffffff0a}.border-white\\/\\[0\\.05\\]{border-color:#ffffff0d}.border-white\\/\\[0\\.06\\]{border-color:#ffffff0f}.border-white\\/\\[0\\.08\\]{border-color:#ffffff14}.bg-amber-400{--tw-bg-opacity: 1;background-color:rgb(251 191 36 / var(--tw-bg-opacity, 1))}.bg-amber-500{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.bg-amber-500\\/10{background-color:#f59e0b1a}.bg-amber-500\\/15{background-color:#f59e0b26}.bg-amber-500\\/20{background-color:#f59e0b33}.bg-amber-600{--tw-bg-opacity: 1;background-color:rgb(217 119 6 / var(--tw-bg-opacity, 1))}.bg-amber-950\\/40{background-color:#451a0366}.bg-black\\/80{background-color:#000c}.bg-card{background-color:var(--ha-card)}.bg-cyan-500\\/10{background-color:#06b6d41a}.bg-destructive{background-color:var(--ha-error)}.bg-emerald-400{--tw-bg-opacity: 1;background-color:rgb(52 211 153 / var(--tw-bg-opacity, 1))}.bg-emerald-500{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.bg-emerald-500\\/10{background-color:#10b9811a}.bg-emerald-500\\/15{background-color:#10b98126}.bg-emerald-500\\/20{background-color:#10b98133}.bg-emerald-600{--tw-bg-opacity: 1;background-color:rgb(5 150 105 / var(--tw-bg-opacity, 1))}.bg-fuchsia-500\\/10{background-color:#d946ef1a}.bg-fuchsia-500\\/15{background-color:#d946ef26}.bg-ha-bg{background-color:var(--ha-bg)}.bg-ha-border{background-color:var(--ha-card-border)}.bg-ha-card{background-color:var(--ha-card)}.bg-ha-card-subtle{background-color:var(--ha-card-subtle)}.bg-ha-muted{background-color:var(--ha-text-secondary)}.bg-ha-primary{background-color:var(--ha-primary)}.bg-indigo-500\\/10{background-color:#6366f11a}.bg-primary{background-color:var(--ha-primary)}.bg-purple-500\\/10{background-color:#a855f71a}.bg-rose-400{--tw-bg-opacity: 1;background-color:rgb(251 113 133 / var(--tw-bg-opacity, 1))}.bg-rose-500{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.bg-rose-500\\/10{background-color:#f43f5e1a}.bg-rose-500\\/15{background-color:#f43f5e26}.bg-rose-500\\/20{background-color:#f43f5e33}.bg-rose-600{--tw-bg-opacity: 1;background-color:rgb(225 29 72 / var(--tw-bg-opacity, 1))}.bg-rose-600\\/20{background-color:#e11d4833}.bg-rose-950\\/40{background-color:#4c051966}.bg-rose-950\\/60{background-color:#4c051999}.bg-secondary{background-color:var(--ha-card-subtle)}.bg-sky-400{--tw-bg-opacity: 1;background-color:rgb(56 189 248 / var(--tw-bg-opacity, 1))}.bg-sky-500{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.bg-sky-500\\/10{background-color:#0ea5e91a}.bg-sky-500\\/15{background-color:#0ea5e926}.bg-sky-600{--tw-bg-opacity: 1;background-color:rgb(2 132 199 / var(--tw-bg-opacity, 1))}.bg-slate-800{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.bg-slate-900{--tw-bg-opacity: 1;background-color:rgb(15 23 42 / var(--tw-bg-opacity, 1))}.bg-slate-950{--tw-bg-opacity: 1;background-color:rgb(2 6 23 / var(--tw-bg-opacity, 1))}.bg-teal-500\\/10{background-color:#14b8a61a}.bg-transparent{background-color:transparent}.bg-violet-500\\/10{background-color:#8b5cf61a}.bg-white{--tw-bg-opacity: 1;background-color:rgb(255 255 255 / var(--tw-bg-opacity, 1))}.bg-white\\/20{background-color:#fff3}.bg-gradient-to-br{background-image:linear-gradient(to bottom right,var(--tw-gradient-stops))}.from-amber-500\\/10{--tw-gradient-from: rgb(245 158 11 / .1) var(--tw-gradient-from-position);--tw-gradient-to: rgb(245 158 11 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.via-ha-card{--tw-gradient-to: rgb(255 255 255 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--ha-card) var(--tw-gradient-via-position), var(--tw-gradient-to)}.to-ha-card{--tw-gradient-to: var(--ha-card) var(--tw-gradient-to-position)}.stroke-\\[3\\]{stroke-width:3}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1{padding:.25rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-2\\.5{padding:.625rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-6{padding:1.5rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-8{padding-left:2rem;padding-right:2rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-12{padding-top:3rem;padding-bottom:3rem}.py-16{padding-top:4rem;padding-bottom:4rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-2\\.5{padding-top:.625rem;padding-bottom:.625rem}.py-3{padding-top:.75rem;padding-bottom:.75rem}.py-3\\.5{padding-top:.875rem;padding-bottom:.875rem}.pb-1{padding-bottom:.25rem}.pb-2{padding-bottom:.5rem}.pb-24{padding-bottom:6rem}.pb-3{padding-bottom:.75rem}.pl-10{padding-left:2.5rem}.pl-3{padding-left:.75rem}.pl-7{padding-left:1.75rem}.pr-1{padding-right:.25rem}.pr-3{padding-right:.75rem}.pr-3\\.5{padding-right:.875rem}.pr-8{padding-right:2rem}.pt-0{padding-top:0}.pt-0\\.5{padding-top:.125rem}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.font-sans{font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-\\[9px\\]{font-size:9px}.text-base{font-size:1rem;line-height:1.5rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xs{font-size:.75rem;line-height:1rem}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.capitalize{text-transform:capitalize}.italic{font-style:italic}.leading-none{line-height:1}.leading-relaxed{line-height:1.625}.leading-tight{line-height:1.25}.tracking-tight{letter-spacing:-.025em}.tracking-wide{letter-spacing:.025em}.tracking-wider{letter-spacing:.05em}.tracking-widest{letter-spacing:.1em}.text-amber-100{--tw-text-opacity: 1;color:rgb(254 243 199 / var(--tw-text-opacity, 1))}.text-amber-200{--tw-text-opacity: 1;color:rgb(253 230 138 / var(--tw-text-opacity, 1))}.text-amber-300{--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.text-amber-300\\/80{color:#fcd34dcc}.text-amber-400{--tw-text-opacity: 1;color:rgb(251 191 36 / var(--tw-text-opacity, 1))}.text-card-foreground{color:var(--ha-text-primary)}.text-cyan-400{--tw-text-opacity: 1;color:rgb(34 211 238 / var(--tw-text-opacity, 1))}.text-destructive-foreground{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.text-emerald-200{--tw-text-opacity: 1;color:rgb(167 243 208 / var(--tw-text-opacity, 1))}.text-emerald-300{--tw-text-opacity: 1;color:rgb(110 231 183 / var(--tw-text-opacity, 1))}.text-emerald-300\\/80{color:#6ee7b7cc}.text-emerald-400{--tw-text-opacity: 1;color:rgb(52 211 153 / var(--tw-text-opacity, 1))}.text-emerald-400\\/90{color:#34d399e6}.text-foreground{color:var(--ha-text-primary)}.text-fuchsia-300{--tw-text-opacity: 1;color:rgb(240 171 252 / var(--tw-text-opacity, 1))}.text-fuchsia-400{--tw-text-opacity: 1;color:rgb(232 121 249 / var(--tw-text-opacity, 1))}.text-fuchsia-400\\/80{color:#e879f9cc}.text-ha-muted{color:var(--ha-text-secondary)}.text-ha-primary{color:var(--ha-primary)}.text-ha-text{color:var(--ha-text-primary)}.text-indigo-300{--tw-text-opacity: 1;color:rgb(165 180 252 / var(--tw-text-opacity, 1))}.text-muted-foreground{color:var(--ha-text-secondary)}.text-primary{color:var(--ha-primary)}.text-primary-foreground{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.text-purple-300{--tw-text-opacity: 1;color:rgb(216 180 254 / var(--tw-text-opacity, 1))}.text-purple-400{--tw-text-opacity: 1;color:rgb(192 132 252 / var(--tw-text-opacity, 1))}.text-rose-100{--tw-text-opacity: 1;color:rgb(255 228 230 / var(--tw-text-opacity, 1))}.text-rose-200{--tw-text-opacity: 1;color:rgb(254 205 211 / var(--tw-text-opacity, 1))}.text-rose-300{--tw-text-opacity: 1;color:rgb(253 164 175 / var(--tw-text-opacity, 1))}.text-rose-300\\/80{color:#fda4afcc}.text-rose-300\\/90{color:#fda4afe6}.text-rose-400{--tw-text-opacity: 1;color:rgb(251 113 133 / var(--tw-text-opacity, 1))}.text-rose-400\\/60{color:#fb718599}.text-rose-500{--tw-text-opacity: 1;color:rgb(244 63 94 / var(--tw-text-opacity, 1))}.text-secondary-foreground{color:var(--ha-text-primary)}.text-sky-300{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.text-sky-400{--tw-text-opacity: 1;color:rgb(56 189 248 / var(--tw-text-opacity, 1))}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-300{--tw-text-opacity: 1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-teal-400{--tw-text-opacity: 1;color:rgb(45 212 191 / var(--tw-text-opacity, 1))}.text-transparent{color:transparent}.text-violet-300{--tw-text-opacity: 1;color:rgb(196 181 253 / var(--tw-text-opacity, 1))}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline{text-decoration-line:underline}.underline-offset-2{text-underline-offset:2px}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-0{opacity:0}.opacity-100{opacity:1}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-75{opacity:.75}.opacity-90{opacity:.9}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-inner{--tw-shadow: inset 0 2px 4px 0 rgb(0 0 0 / .05);--tw-shadow-colored: inset 0 2px 4px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-xl{--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-amber-500\\/50{--tw-shadow-color: rgb(245 158 11 / .5);--tw-shadow: var(--tw-shadow-colored)}.shadow-emerald-500\\/50{--tw-shadow-color: rgb(16 185 129 / .5);--tw-shadow: var(--tw-shadow-colored)}.shadow-rose-500\\/50{--tw-shadow-color: rgb(244 63 94 / .5);--tw-shadow: var(--tw-shadow-colored)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.ring-0{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(0px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.backdrop-blur-md{--tw-backdrop-blur: blur(12px);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.transition{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-100{transition-duration:.1s}.duration-150{transition-duration:.15s}.duration-200{transition-duration:.2s}.duration-300{transition-duration:.3s}.ease-in-out{transition-timing-function:cubic-bezier(.4,0,.2,1)}@keyframes enter{0%{opacity:var(--tw-enter-opacity, 1);transform:translate3d(var(--tw-enter-translate-x, 0),var(--tw-enter-translate-y, 0),0) scale3d(var(--tw-enter-scale, 1),var(--tw-enter-scale, 1),var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity, 1);transform:translate3d(var(--tw-exit-translate-x, 0),var(--tw-exit-translate-y, 0),0) scale3d(var(--tw-exit-scale, 1),var(--tw-exit-scale, 1),var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))}}.animate-in{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.fade-in{--tw-enter-opacity: 0}.fade-in-50{--tw-enter-opacity: .5}.zoom-in-95{--tw-enter-scale: .95}.duration-100{animation-duration:.1s}.duration-150{animation-duration:.15s}.duration-200{animation-duration:.2s}.duration-300{animation-duration:.3s}.ease-in-out{animation-timing-function:cubic-bezier(.4,0,.2,1)}.running{animation-play-state:running}.paused{animation-play-state:paused}:host{display:block;box-sizing:border-box}:host(openhvac-panel){display:flex;flex-direction:column;width:100%;height:100%;height:100dvh;overflow:hidden;box-sizing:border-box}:host(openhvac-card){display:block;width:100%;box-sizing:border-box}:host,:root,.ha-react-app-root,.ha-react-portal-root,.openhvac-scope,#ha-portal-root{--radius: .5rem;--ha-bg: var(--primary-background-color, #0b0f19);--ha-card: var(--card-background-color, var(--ha-card-background, #111827));--ha-card-subtle: var(--secondary-background-color, #1a2234);--ha-card-border: var(--ha-card-border-color, rgba(255, 255, 255, .08));--ha-border-subtle: rgba(255, 255, 255, .04);--ha-primary: var(--primary-color, #0284c7);--ha-text-primary: var(--primary-text-color, #f3f4f6);--ha-text-secondary: var(--secondary-text-color, #9ca3af);--ha-success: var(--success-color, #10b981);--ha-warning: var(--warning-color, #f59e0b);--ha-error: var(--error-color, #ef4444);font-size:14px;line-height:1.5;font-family:var(--ha-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif);color:var(--ha-text-primary);background-color:var(--ha-bg)}.ha-react-app-root{width:100%;min-height:100%;box-sizing:border-box}:host(openhvac-panel) .ha-react-app-root{height:100%;display:flex;flex-direction:column;overflow:hidden}*,*:before,*:after{box-sizing:border-box}:host,.ha-react-app-root,main{scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.22) transparent}::-webkit-scrollbar{width:8px;height:8px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#fff3;border-radius:4px}::-webkit-scrollbar-thumb:hover{background:#ffffff61}.prose-ha{color:var(--ha-text-primary);line-height:1.6}.prose-ha h1{font-size:.95rem;font-weight:700;color:var(--ha-text-primary);margin-bottom:.5rem}.prose-ha h2{font-size:.85rem;font-weight:700;color:var(--ha-primary);margin-top:.75rem;margin-bottom:.35rem}.prose-ha h3{font-size:.8rem;font-weight:600;color:var(--ha-text-primary);margin-top:.5rem;margin-bottom:.25rem}.prose-ha p{margin-bottom:.5rem;color:var(--ha-text-secondary);font-size:.75rem}.prose-ha ul{list-style-type:disc;padding-left:1.25rem;margin-bottom:.5rem;display:flex;flex-direction:column;gap:.25rem}.prose-ha li{font-size:.75rem;color:var(--ha-text-secondary)}.prose-ha code{padding:.15rem .35rem;border-radius:.25rem;background:var(--ha-card-subtle);color:#f59e0b;font-family:monospace;font-size:.75rem}.prose-ha pre{padding:.75rem;border-radius:.5rem;background:var(--ha-card-subtle);border:1px solid var(--ha-card-border);overflow-x:auto;margin:.5rem 0;font-family:monospace;font-size:.75rem}.prose-ha a{color:var(--ha-primary);text-decoration:underline}.prose-ha strong{color:var(--ha-text-primary);font-weight:600}[data-device-offline=true]{opacity:.52;filter:grayscale(65%);pointer-events:none;-webkit-user-select:none;-moz-user-select:none;user-select:none;cursor:not-allowed;transition:opacity .2s ease,filter .2s ease}[data-device-offline=true] .allow-offline{pointer-events:auto;filter:none;opacity:1;cursor:pointer}.selection\\:bg-sky-500 *::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500 *::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30 *::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30 *::selection{background-color:#0ea5e94d}.selection\\:text-white *::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white *::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:bg-sky-500::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30::selection{background-color:#0ea5e94d}.selection\\:text-white::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:border-white\\/\\[0\\.08\\]:hover{border-color:#ffffff14}.hover\\:border-white\\/\\[0\\.12\\]:hover{border-color:#ffffff1f}.hover\\:bg-amber-500:hover{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.hover\\:bg-amber-500\\/30:hover{background-color:#f59e0b4d}.hover\\:bg-amber-900\\/60:hover{background-color:#78350f99}.hover\\:bg-emerald-500:hover{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.hover\\:bg-emerald-500\\/20:hover{background-color:#10b98133}.hover\\:bg-ha-card-subtle:hover{background-color:var(--ha-card-subtle)}.hover\\:bg-rose-500:hover{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.hover\\:bg-rose-500\\/30:hover{background-color:#f43f5e4d}.hover\\:bg-rose-600\\/40:hover{background-color:#e11d4866}.hover\\:bg-rose-900\\/60:hover{background-color:#88133799}.hover\\:bg-sky-500:hover{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-700:hover{--tw-bg-opacity: 1;background-color:rgb(51 65 85 / var(--tw-bg-opacity, 1))}.hover\\:bg-white\\/\\[0\\.02\\]:hover{background-color:#ffffff05}.hover\\:bg-white\\/\\[0\\.06\\]:hover{background-color:#ffffff0f}.hover\\:text-emerald-100:hover{--tw-text-opacity: 1;color:rgb(209 250 229 / var(--tw-text-opacity, 1))}.hover\\:text-ha-text:hover{color:var(--ha-text-primary)}.hover\\:text-sky-300:hover{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.hover\\:text-white:hover{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:opacity-90:hover{opacity:.9}.focus\\:border-ha-primary:focus{border-color:var(--ha-primary)}.focus\\:border-sky-400:focus{--tw-border-opacity: 1;border-color:rgb(56 189 248 / var(--tw-border-opacity, 1))}.focus\\:border-sky-500\\/50:focus{border-color:#0ea5e980}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-1:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-ha-primary:focus{--tw-ring-color: var(--ha-primary)}.focus\\:ring-ring:focus{--tw-ring-color: var(--ha-primary)}.focus\\:ring-sky-500:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(14 165 233 / var(--tw-ring-opacity, 1))}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-1:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-2:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ha-primary:focus-visible{--tw-ring-color: var(--ha-primary)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-color: var(--ha-primary)}.focus-visible\\:ring-offset-1:focus-visible{--tw-ring-offset-width: 1px}.focus-visible\\:ring-offset-ha-card:focus-visible{--tw-ring-offset-color: var(--ha-card)}.active\\:bg-rose-500\\/40:active{background-color:#f43f5e66}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-50:disabled{opacity:.5}@media(min-width:640px){.sm\\:right-4{right:1rem}.sm\\:top-4{top:1rem}.sm\\:col-span-1{grid-column:span 1 / span 1}.sm\\:col-span-3{grid-column:span 3 / span 3}.sm\\:my-2{margin-top:.5rem;margin-bottom:.5rem}.sm\\:mt-0{margin-top:0}.sm\\:line-clamp-none{overflow:visible;display:block;-webkit-box-orient:horizontal;-webkit-line-clamp:none}.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:flex{display:flex}.sm\\:inline-flex{display:inline-flex}.sm\\:hidden{display:none}.sm\\:h-10{height:2.5rem}.sm\\:h-11{height:2.75rem}.sm\\:h-3\\.5{height:.875rem}.sm\\:h-6{height:1.5rem}.sm\\:h-8{height:2rem}.sm\\:h-9{height:2.25rem}.sm\\:max-h-\\[58vh\\]{max-height:58vh}.sm\\:max-h-\\[calc\\(100dvh-3rem\\)\\]{max-height:calc(100dvh - 3rem)}.sm\\:max-h-\\[calc\\(100vh-3rem\\)\\]{max-height:calc(100vh - 3rem)}.sm\\:min-h-\\[340px\\]{min-height:340px}.sm\\:w-10{width:2.5rem}.sm\\:w-11{width:2.75rem}.sm\\:w-3\\.5{width:.875rem}.sm\\:w-6{width:1.5rem}.sm\\:w-auto{width:auto}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:gap-2{gap:.5rem}.sm\\:gap-2\\.5{gap:.625rem}.sm\\:gap-3{gap:.75rem}.sm\\:gap-3\\.5{gap:.875rem}.sm\\:gap-4{gap:1rem}.sm\\:space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.sm\\:self-auto{align-self:auto}.sm\\:self-center{align-self:center}.sm\\:rounded-xl{border-radius:.75rem}.sm\\:p-2{padding:.5rem}.sm\\:p-3{padding:.75rem}.sm\\:p-4{padding:1rem}.sm\\:p-5{padding:1.25rem}.sm\\:p-6{padding:1.5rem}.sm\\:p-8{padding:2rem}.sm\\:px-2\\.5{padding-left:.625rem;padding-right:.625rem}.sm\\:px-3\\.5{padding-left:.875rem;padding-right:.875rem}.sm\\:px-4{padding-left:1rem;padding-right:1rem}.sm\\:px-6{padding-left:1.5rem;padding-right:1.5rem}.sm\\:py-1{padding-top:.25rem;padding-bottom:.25rem}.sm\\:py-16{padding-top:4rem;padding-bottom:4rem}.sm\\:py-3\\.5{padding-top:.875rem;padding-bottom:.875rem}.sm\\:pb-0{padding-bottom:0}.sm\\:pb-32{padding-bottom:8rem}.sm\\:pb-4{padding-bottom:1rem}.sm\\:pt-0{padding-top:0}.sm\\:pt-3{padding-top:.75rem}.sm\\:text-left{text-align:left}.sm\\:text-\\[11px\\]{font-size:11px}.sm\\:text-base{font-size:1rem;line-height:1.5rem}.sm\\:text-sm{font-size:.875rem;line-height:1.25rem}.sm\\:text-xl{font-size:1.25rem;line-height:1.75rem}.sm\\:text-xs{font-size:.75rem;line-height:1rem}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}.md\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.md\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.md\\:grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}.md\\:flex-row{flex-direction:row}.md\\:items-center{align-items:center}.md\\:p-6{padding:1.5rem}}@media(min-width:1024px){.lg\\:inline{display:inline}.lg\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.lg\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.lg\\:p-8{padding:2rem}.lg\\:px-8{padding-left:2rem;padding-right:2rem}}', Fo = Or({
  component: Mo,
  styles: ya,
  onHassChange: (e) => N.getState().setHass(e)
});
function To(e, r = [], a, n = {}) {
  return ee(() => {
    let s;
    if (r.length > 0) {
      if (e?.mac) {
        const T = e.mac.replace(/[:-]/g, "").toLowerCase();
        s = r.find((H) => H.clean_mac.toLowerCase() === T);
      }
      if (!s && e?.entity) {
        const T = e.entity;
        s = r.find(
          (H) => H.entry_id === T || T.includes(H.clean_mac)
        );
      }
      s || (s = r[0]);
    }
    let o = e?.entity;
    if (!o && s && (o = s.node_id), !o && a?.states) {
      const T = Object.keys(a.states).find(
        (H) => H.includes("openhvac") || H.startsWith("sensor.openhvac_") || H.startsWith("climate.openhvac_")
      );
      T && (o = T);
    }
    const i = o && a?.states ? a.states[o] : void 0, l = i?.attributes || {}, c = s ? s.node_id : o || "openhvac", d = s ? s.is_online !== !1 : !!(i && i.state !== "unavailable"), m = Math.min(
      Math.max(s ? s.ota_progress : l.update_percentage ?? 0, 0),
      100
    ), u = !!(s ? s.ota_in_progress || n[c] || n[s.entry_id] : l.in_progress || o && n[o]), p = (s ? s.brand : l.current_brand)?.toLowerCase(), h = s ? s.installed_version : l.installed_version, f = s ? s.latest_version : l.latest_version || h, g = s ? s.board_rev ? `Rev ${s.board_rev}` : void 0 : l.hw_revision ? `Rev ${l.hw_revision}` : void 0, v = s ? s.active_slot : l.active_partition, y = (s ? s.status_message : l.status_message) || (u ? `Flashing target partition (${m}%)...` : "Idle"), w = s && s.available_brands && s.available_brands.length > 0 ? s.available_brands : l.available_brands && l.available_brands.length > 0 ? l.available_brands : p ? [p] : [], b = s && s.available_versions && s.available_versions.length > 0 ? s.available_versions : l.available_versions && l.available_versions.length > 0 ? l.available_versions : [], k = e?.title || s?.name || l.device_name || (s?.mac_suffix ? `OpenHVAC — ${s.mac_suffix}` : "OpenHVAC"), F = [
      s?.serial_number || l.serial_number ? `SN: ${s?.serial_number || l.serial_number}` : "Firmware Manager",
      s?.area || l.area ? `Area: ${s?.area || l.area}` : null,
      s?.host || l.ip_address ? s?.host || l.ip_address : null
    ].filter(Boolean), V = s || {
      entry_id: o || "openhvac",
      node_id: l.node_id || o || "openhvac",
      name: k,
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
      installed_version: h ?? null,
      latest_version: f ?? null,
      active_slot: v ?? null,
      available_brands: w,
      available_versions: b,
      is_online: d,
      ota_in_progress: u,
      ota_progress: m,
      status_message: y,
      advanced_telemetry: l.advanced_telemetry || {}
    }, _ = s?.clean_mac || l.node_id || l.clean_mac;
    return {
      nodeKey: c,
      isOnline: d,
      progress: m,
      isFlashing: u,
      currentBrand: p,
      currentVersion: h,
      latestVersion: f,
      hwRevision: g,
      activeSlot: v,
      statusMessage: y,
      availableBrands: w,
      availableVersions: b,
      matchedNode: s,
      cardFleetNode: V,
      targetEntity: o,
      deviceTitle: k,
      subtitleParts: F,
      probeTargetId: _
    };
  }, [e?.title, e?.mac, e?.entity, r, a?.states, n]);
}
const Do = ({
  hass: e,
  config: r
}) => {
  const a = N((L) => L.hass), n = N((L) => L.selectedBrands), s = N((L) => L.selectedVersions), o = N((L) => L.submitting), i = N((L) => L.errors), l = N((L) => L.subscribeFleet), c = N((L) => L.setSelectedBrand), d = N((L) => L.setSelectedVersion), m = N((L) => L.fleetNodes), u = N((L) => L.flashNode), p = N((L) => L.flashEntity), h = N((L) => L.focusNode), f = N((L) => L.probeNode), g = N((L) => L.dismissRollbackAlert), [v, y] = z(!1), w = e || a, {
    nodeKey: b,
    isOnline: k,
    progress: F,
    isFlashing: V,
    currentBrand: _,
    currentVersion: T,
    latestVersion: H,
    hwRevision: A,
    activeSlot: M,
    statusMessage: C,
    availableBrands: $,
    availableVersions: X,
    matchedNode: x,
    cardFleetNode: S,
    targetEntity: ne,
    deviceTitle: it,
    subtitleParts: lt,
    probeTargetId: xe
  } = To(r, m, w, o);
  if (Y(() => {
    let L;
    return l().then((Sa) => {
      L = Sa;
    }), () => {
      L && L();
    };
  }, [l]), Y(() => {
    if (!(!v || !xe))
      return f(x?.entry_id || xe), h(xe), () => {
        h(null);
      };
  }, [v, xe, x?.entry_id, h, f]), Y(() => {
    if (b) {
      if (!n[b] && $.length > 0) {
        const L = _ && $.includes(_) ? _ : $[0];
        c(b, L);
      }
      if (!s[b]) {
        const L = H || (X.length > 0 ? X[0] : "");
        L && d(b, L);
      }
    }
  }, [
    b,
    n,
    s,
    $,
    X,
    _,
    H,
    c,
    d
  ]), !w)
    return /* @__PURE__ */ t("div", { className: "p-4 text-xs text-ha-muted", children: "Connecting to Home Assistant..." });
  if (!x && !ne)
    return /* @__PURE__ */ t("div", { className: "p-4 text-xs text-ha-muted", children: "Searching for OpenHVAC controllers..." });
  const je = n[b] || _ || "", Oe = s[b] || H || T, wa = !!o[b], ka = i[b], Na = () => {
    x ? u(x) : ne && p(ne, je, Oe || "");
  }, { hasUpdate: Ue } = Dt(T, H), [jt, Ie] = z(!1);
  Y(() => {
    if (S?.ota_state === "completed" || S?.status_message && S?.status_message.includes("[Sealed]")) {
      Ie(!0);
      const L = setTimeout(() => {
        Ie(!1);
      }, 5e3);
      return () => clearTimeout(L);
    }
    Ie(!1);
  }, [S?.ota_state, S?.status_message]);
  const Ca = !!(S?.has_rollback_alert || S?.rollback_alert?.active), Fe = S?.rollback_alert || {};
  return /* @__PURE__ */ t(He, { padding: "default", className: "space-y-4 select-none overflow-hidden", children: [
    /* @__PURE__ */ t(
      Os,
      {
        icon: /* @__PURE__ */ t("div", { className: "h-8 w-8 rounded-lg bg-ha-card-subtle border border-ha-border flex items-center justify-center p-1.5 shrink-0 shadow-inner", children: /* @__PURE__ */ t(_a, { className: "h-4 w-auto" }) }),
        title: it,
        subtitle: lt.join(" • "),
        actions: /* @__PURE__ */ t(E, { children: [
          /* @__PURE__ */ t(Js, { rev: A }),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => y(!v),
              className: `p-1.5 rounded-lg border transition ${v ? "bg-amber-500/20 text-amber-300 border-amber-500/50" : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-border/40 hover:text-ha-text"}`,
              title: "Toggle Live Hardware & Telemetry Inspector",
              children: /* @__PURE__ */ t(be, { className: "h-4 w-4" })
            }
          )
        ] })
      }
    ),
    jt && /* @__PURE__ */ t("div", { className: "rounded-lg bg-emerald-500/10 border border-emerald-500/30 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-emerald-300 animate-in fade-in-50", children: [
      /* @__PURE__ */ t("div", { className: "flex items-start gap-2.5", children: [
        /* @__PURE__ */ t(Z, { className: "h-5 w-5 text-emerald-400 shrink-0 mt-0.5" }),
        /* @__PURE__ */ t("div", { className: "text-xs sm:text-sm", children: [
          /* @__PURE__ */ t("span", { className: "font-semibold text-emerald-200", children: "Firmware Update Complete:" }),
          " ",
          S?.status_message || "Active partition validated and committed to otadata. Rollback cancelled."
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2 shrink-0 self-end sm:self-center", children: /* @__PURE__ */ t(
        "button",
        {
          type: "button",
          onClick: () => Ie(!1),
          className: "p-1 rounded text-emerald-300 hover:text-emerald-100 hover:bg-emerald-500/20 transition",
          title: "Dismiss",
          children: /* @__PURE__ */ t(Me, { className: "h-4 w-4" })
        }
      ) })
    ] }),
    Ca && /* @__PURE__ */ t("div", { className: "rounded-lg bg-rose-500/10 border border-rose-500/30 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-rose-300 animate-in fade-in-50", children: [
      /* @__PURE__ */ t("div", { className: "flex items-start gap-2.5", children: [
        /* @__PURE__ */ t(pe, { className: "h-5 w-5 text-rose-400 shrink-0 mt-0.5" }),
        /* @__PURE__ */ t("div", { className: "text-xs sm:text-sm", children: [
          /* @__PURE__ */ t("span", { className: "font-semibold text-rose-200", children: "Firmware Rollback Detected:" }),
          " ",
          "Version",
          " ",
          /* @__PURE__ */ t("span", { className: "font-mono font-medium text-rose-100", children: Fe.attempted_version || "target version" }),
          " ",
          "failed to boot and",
          " ",
          Fe.reverted_slot ? /* @__PURE__ */ t(E, { children: [
            "rolled back to",
            " ",
            /* @__PURE__ */ t("span", { className: "font-mono font-medium text-rose-100", children: Fe.reverted_slot })
          ] }) : "rolled back",
          Fe.reason ? ` (${Fe.reason}).` : "."
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2 shrink-0 self-end sm:self-center", children: [
        /* @__PURE__ */ t(
          B,
          {
            variant: "outline",
            size: "sm",
            onClick: () => y(!0),
            className: "border-rose-500/40 bg-rose-950/40 text-rose-200 hover:bg-rose-900/60 hover:text-white h-8 px-2.5 text-xs",
            children: "Inspect Diagnostics"
          }
        ),
        /* @__PURE__ */ t(
          B,
          {
            variant: "outline",
            size: "sm",
            onClick: () => {
              const L = x?.entry_id || x?.node_id || b;
              g(L);
            },
            className: "border-rose-500/40 bg-rose-950/40 text-rose-200 hover:bg-rose-900/60 hover:text-white h-8 px-2.5 text-xs allow-offline",
            children: "Dismiss"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-1.5", children: [
      jt && /* @__PURE__ */ t("span", { className: "text-[11px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/40 flex items-center gap-1 font-semibold animate-in fade-in", children: [
        /* @__PURE__ */ t(Z, { className: "h-3 w-3 text-emerald-400" }),
        " Updated Successfully"
      ] }),
      S?.mac_suffix && /* @__PURE__ */ t("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-ha-card-subtle text-ha-text border border-ha-border", children: [
        "SN: ",
        S.mac_suffix
      ] }),
      /* @__PURE__ */ t(
        Ws,
        {
          isOnline: k,
          hasUpdate: Ue,
          hasError: k && !!(S?.advanced_telemetry?.power_fault || S?.advanced_telemetry?.cable_disconnected || S?.advanced_telemetry?.polarity_reversed)
        }
      ),
      /* @__PURE__ */ t(Ks, { brand: _ }),
      /* @__PURE__ */ t(Zs, { slot: M }),
      /* @__PURE__ */ t(Gs, { version: T, hasUpdate: Ue }),
      Ue && S?.latest_release_info?.scope && /* @__PURE__ */ t(Ys, { scope: S.latest_release_info.scope }),
      Ue && S?.latest_release_info?.is_prerelease && /* @__PURE__ */ t(Xs, {}),
      !!(S?.telemetry?.static.identityCrc || S?.advanced_telemetry?.identity_crc) && /* @__PURE__ */ t("span", { className: "text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 font-medium", children: [
        /* @__PURE__ */ t(Z, { className: "h-3 w-3" }),
        " CRC-32 OK"
      ] }),
      S?.identity_status && /* @__PURE__ */ t(
        pa,
        {
          isAuthentic: S.identity_status === "genuine_calibrated"
        }
      )
    ] }),
    v && /* @__PURE__ */ t(
      xa,
      {
        node: S,
        onClose: () => y(!1)
      }
    ),
    /* @__PURE__ */ t(
      oa,
      {
        isOnline: k,
        lastSeen: S?.last_seen,
        lastSeenFormatted: S?.last_seen_formatted,
        children: /* @__PURE__ */ t(
          ga,
          {
            id: b,
            currentBrand: _,
            currentVersion: T,
            latestVersion: H,
            availableBrands: $,
            availableBrandDescriptors: S?.available_brand_descriptors,
            availableVersions: X,
            brandAvailableVersions: S?.brand_available_versions,
            isOnline: k,
            isFlashing: V,
            progress: F,
            statusMessage: C,
            otaState: S?.ota_state,
            selectedBrand: je,
            selectedVersion: Oe || "",
            isSubmitting: wa,
            errorMessage: ka,
            onBrandChange: (L) => c(b, L),
            onVersionChange: (L) => d(b, L),
            onFlash: Na,
            buttonLabel: "Flash Engine via LAN",
            compact: !0
          }
        )
      }
    )
  ] });
}, Vo = Or({
  component: Do,
  styles: ya,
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
  customElements.get("openhvac-card") || customElements.define("openhvac-card", Vo);
} catch {
}
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", Fo);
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
  xn as HassErrorBoundary,
  Vo as OpenHVACCard,
  Fo as OpenHVACPanel,
  jr as PortalContext,
  gn as PortalProvider,
  _n as adoptStylesheet,
  vn as createAdoptedStylesheet,
  Or as createHassElement,
  bn as usePortalContainer
};
