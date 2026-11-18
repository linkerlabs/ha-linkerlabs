var $, Qt, ae, et, Ve, Yt, ze, Xt, mt, tt, Jt, qe = Symbol.for("pv"), De = {}, Re = [], na = /^m(i|n|o|s|text|space)$/, We = Array.isArray, Ke = Re.slice, ne = Object.assign;
function ce(e) {
  e && e.parentNode && e.remove();
}
function J(e, t, r) {
  var o, n, s, i = {}, l = arguments.length;
  for (s in t) s == "key" ? o = t[s] : s == "ref" && typeof e != "function" ? n = t[s] : i[s] = t[s];
  return l > 2 && (i.children = l > 3 ? Ke.call(arguments, 2) : r), de(e, i, o, n, null);
}
function oa(e, t, r) {
  var o, n, s, i = ne({}, e.props), l = arguments.length;
  for (s in t) s == "key" ? o = t[s] : s == "ref" && typeof e.type != "function" ? n = t[s] : i[s] = t[s];
  return l > 2 && (i.children = l > 3 ? Ke.call(arguments, 2) : r), de(e.type, i, o !== void 0 ? o : e.key, n !== void 0 ? n : e.ref, null);
}
function de(e, t, r, o, n) {
  var s = { type: e, props: t, key: r, ref: o, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: qe, __v: n || ++Qt, __i: -1, __u: 0 };
  return !n && $.vnode && $.vnode(s), s;
}
function sa() {
  return { current: null };
}
function D(e) {
  return e.children;
}
function Y(e, t) {
  this.props = e, this.context = t, this.__g = 0;
}
function oe(e, t) {
  if (t == null) return e.__ && oe(e.__, e.__i + 1);
  for (var r; t < e.__k.length; t++) if ((r = e.__k[t]) && r.__e) return r.__e;
  return typeof e.type != "function" || e.props.__P ? null : oe(e);
}
function ia(e) {
  var t, r = e.__v, o = r.__e, n = [], s = [], i = e.__P;
  i && ((t = ne({ constructor: qe }, r)).__v = r.__v + 1, $.vnode && $.vnode(t), ut(i, t, r, e.__n, i.namespaceURI, 32 & r.__u ? [o] : null, n, o || oe(r), 32 & r.__u, s), t.__v = r.__v, t.__.__k[t.__i] = t, or(n, t, s), r.__ = r.__e = null, t.__e != o && er(t));
}
function er(e) {
  if ((e = e.__) && e.__c && !e.props.__P) return e.__e = null, e.__k.some(function(t) {
    return t && (e.__e = t.__e);
  }), er(e);
}
function rt(e) {
  (8 & e.__g || (e.__g |= 8, ae.push(e), Ve++)) && et == $.debounceRendering || ((et = $.debounceRendering) || queueMicrotask)(tr);
}
function tr() {
  try {
    for (var e, t = 1; ae.length; ) ae.length > t && ae.sort(Yt), e = ae.shift(), t = ae.length, 8 & e.__g && ia(e);
  } finally {
    (Ve = ae.length) && (et || queueMicrotask)(tr);
  }
}
function rr(e, t, r, o, n, s, i, l, c, m, d) {
  var p, b, u, f, _, x, N = o.__k || Re, h = t.length;
  for (c = la(r, t, N, c, h), p = 0; p < h; p++) (u = r.__k[p]) != null && (b = ~u.__i && N[u.__i] || De, u.__i = p, x = ut(e, u, b, n, s, i, l, c, m, d), f = u.__e, (b.ref != u.ref || 8 & b.__u) && (b.ref && pt(b.ref, null, u, b), u.ref && d.push(u.ref, u.__c || f, u)), _ = _ || f, 4 & u.__u ? (c = ar(u, c, e, !b.__v), b.__e && (b.__e = null)) : typeof u.type == "function" && x !== void 0 ? c = x : f && (c = f.nextSibling), u.__u &= -21);
  return r.__e = _, c;
}
function la(e, t, r, o, n) {
  var s, i, l, c, m, d, p, b, u, f = r.length, _ = f, x = 0, N = 0, h = e.__k = Array(n);
  for (s = 0; s < n; s++) (i = t[s]) != null && typeof i != "boolean" && typeof i != "function" ? (typeof i != "object" || i.constructor === String ? i = h[s] = de(null, i) : We(i) ? i = h[s] = de(D, { children: i }) : i.constructor === qe && i.__b ? i = h[s] = de(i.type, i.props, i.key, i.ref, i.__v) : h[s] = i, c = s + x, i.__ = e, i.__b = e.__b + 1, l = null, ~(m = i.__i = ca(i, r, c, _)) && (_--, (l = r[m]) && (l.__u |= 2)), l && l.__v ? (i.__u |= 16, m == c - 1 ? x-- : m == c + 1 ? x++ : m != c && (m > c ? x-- : x++, N = 1)) : (~m || (n > f ? x-- : n < f && x++), typeof i.type != "function" && (i.__u |= 4))) : h[s] = null;
  if (N) {
    for (d = [], p = [], s = 0; s < n; s++) if ((i = h[s]) && 16 & i.__u) {
      for (x = 0, b = d.length; x < b; ) d[u = x + b >> 1] < i.__i ? x = u + 1 : b = u;
      d[x] = i.__i, p[s] = x + 1;
    }
    for (x = d.length; s--; ) p[s] && (p[s] == x ? x-- : h[s].__u |= 4);
  }
  if (_) for (s = 0; s < f; s++) !(l = r[s]) || 2 & l.__u || (l.__e == o && (o = oe(l)), ht(l, l));
  return o;
}
function ar(e, t, r, o) {
  var n, s, i, l;
  if (typeof e.type == "function") {
    if (e.props.__P) return t;
    if (n = e.__k) for (s = 0; s < n.length; s++) n[s] && (n[s].__ = e, t = ar(n[s], t, r, !1));
    return t;
  }
  for (t && !t.parentNode && (t = oe(e)) && !t.parentNode && (t = null), i = e.__e, l = t; l && l.nodeType == 8; ) l = l.nextSibling;
  for (i != l && (!o && r.moveBefore && i.parentNode ? r.moveBefore(i, t) : r.insertBefore(i, t || null)), t = i; (t = t && t.nextSibling) && t.nodeType == 8 && !t.data.startsWith("$s"); ) ;
  return t;
}
function me(e, t) {
  return t = t || [], e != null && typeof e != "boolean" && (We(e) ? e.some(function(r) {
    me(r, t);
  }) : t.push(e)), t;
}
function ca(e, t, r, o) {
  var n, s = e.key, i = e.type, l = t[r], c = l && !(2 & l.__u);
  if (l === null && s == null || c && s == l.key && i == l.type) return r;
  if (o > (c ? 1 : 0)) {
    for (n = r - 1; n >= 0; n--) if ((l = t[n]) && !(2 & l.__u) && s == l.key && i == l.type) return n;
    for (n = r + 1; n < t.length; n++) if ((l = t[n]) && !(2 & l.__u) && s == l.key && i == l.type) return n;
  }
  return -1;
}
function At(e, t, r) {
  r == null && (r = ""), t[0] == "-" ? e.setProperty(t, r) : e[t] = r;
}
function Le(e, t, r, o, n) {
  var s, i;
  if (t == "style") if (typeof r == "string") e.style.cssText = r;
  else {
    if (typeof o == "string" && (e.style.cssText = o = ""), o) for (t in o) r && t in r || At(e.style, t);
    if (r) for (t in r) o && r[t] == o[t] || At(e.style, t, r[t]);
  }
  else if (t[0] == "o" && t[1] == "n") typeof r != "function" && (r = null), typeof o != "function" && (o = null), (e.__e || (e.__e = {}))[t] = r, r && o || (i = tt[t] || (tt[t] = da(t)), (e.__a || (e.__a = {}))[t] = mt, s = t != (t = t.replace(Xt, "$1")), (t = t.slice(2))[0] < "a" && (t = t.toLowerCase()), r ? e.addEventListener(t, i, s) : e.removeEventListener(t, i, s));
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
function da(e) {
  return function(t) {
    var r = this.__e;
    if (r) {
      if (r = r[e], t[ze] == null) t[ze] = mt++;
      else if (t[ze] < this.__a[e]) return;
      return r($.event ? $.event(t) : t);
    }
  };
}
function ut(e, t, r, o, n, s, i, l, c, m) {
  var d, p, b, u, f, _, x, N, h, y, S, g, L, V, R, O, k, M, A = t.type;
  if (t.constructor !== qe) return null;
  128 & r.__u && (c = 32 & r.__u, d = r.__c.__z) && (t.__u |= c, p = s = [], d.nodeType == 8 ? l = Pe(d, s) : s.push(d), l = s[0] || l), (d = $.__b) && d(t);
  e: if (typeof A == "function") {
    b = i.length;
    try {
      if (N = t.props, h = (d = A.prototype) && d.render, y = (d = A.contextType) && o[d.__c], S = d ? y ? y.props.value : d.__ : o, (u = r.__c) ? (t.__c = u, 2 & u.__g && (u.__g |= 1)) : (h ? t.__c = u = new A(N, S) : (t.__c = u = new Y(N, S), u.constructor = A, u.render = ua), y && y.sub(u), u.state || (u.state = {}), u.__n = o, u.__g |= 8, u.__h = [], u.__k = []), h && (u.__s || (u.__s = u.state), A.getDerivedStateFromProps && (u.__s == u.state && (u.__s = ne({}, u.__s)), ne(u.__s, A.getDerivedStateFromProps(N, u.__s)))), f = u.props, _ = u.state, u.__v = t, r.__c) {
        if (N !== f && h && !A.getDerivedStateFromProps && u.componentWillReceiveProps && u.componentWillReceiveProps(N, S), t.__v == r.__v && !(8 & u.__g) || !(4 & u.__g) && u.shouldComponentUpdate && u.shouldComponentUpdate(N, u.__s, S) === !1) {
          t.__v != r.__v && (u.props = N, u.state = u.__s, u.__g &= -9), t.__e = r.__e, t.__k = r.__k, t.__k.some(function(T) {
            T && (T.__ = t);
          }), Re.push.apply(u.__h, u.__k), u.__k = [], u.__h.length && i.push(u), l = oe(r);
          break e;
        }
        u.componentWillUpdate && u.componentWillUpdate(N, u.__s, S), h && u.componentDidUpdate && u.__h.push(function() {
          u.componentDidUpdate(f, _, x);
        });
      } else h && !A.getDerivedStateFromProps && u.componentWillMount && u.componentWillMount(), h && u.componentDidMount && u.__h.push(u.componentDidMount);
      u.context = S, u.props = N, u.__P = e, u.__g &= -5, g = $.__r, L = h ? 25 : 0;
      do
        u.__g &= -9, g && g(t), d = u.render(u.props, u.state = u.__s, u.context);
      while (8 & u.__g && ++L < 25);
      h && (Re.push.apply(u.__h, u.__k), u.__k = []), u.state = u.__s, u.getChildContext && (o = ne({}, o, u.getChildContext())), h && r.__c && u.getSnapshotBeforeUpdate && (x = u.getSnapshotBeforeUpdate(f, _)), V = d && d.type === D && d.key == null ? d.props.children : d, N.__P && (d = l, n = (e = N.__P).namespaceURI, c = s = null, r.props && r.props.__P != e && (r.__k.some(function(T) {
        T && ht(T, T);
      }), r.__k = null), l = r.__k ? oe(r, 0) : null), l = rr(e, We(V) ? V : [V], t, r, o, n, s, i, l, c, m), N.__P && (t.__e = null, l = d), t.__u &= -161, p && p.some(ce), u.__h.length && i.push(u), 1 & u.__g && (u.__g &= -4);
    } catch (T) {
      if (i.length = b, t.__v = null, c || s) if (T && T.then) {
        if (t.__u |= 128 | c, s) {
          for (~(k = s.indexOf(l || void 0)) || (k = s.length); (M = s[k - 1]) && M.nodeType == 8; ) k--;
          for (; k < s.length; k++) if (M = s[k]) if (s[k] = null, R) {
            if (M == O) break;
          } else {
            if (M.nodeType != 8) break;
            M.data.startsWith("$s") && (O = Pe(R = M));
          }
        }
        if (!R) {
          for (; l && l.nodeType == 8 && l.nextSibling; ) l = l.nextSibling;
          R = l;
        }
        (d = Pe(R = t.__c.__z || (t.__c.__z = R))) ? (t.__e = R, l = d) : t.__e = l, l = l && l.nextSibling;
      } else s && s.some(ce);
      else t.__e = r.__e;
      t.__k || (t.__k = r.__k || []), T && T.then || nr(t), $.__e(T, t, r);
    }
  } else l = t.__e = ma(r.__e, t, r, o, n, s, i, c, m, e);
  return (d = $.diffed) && d(t), l;
}
function Pe(e, t) {
  if (e && e.nodeType == 8 && e.data.startsWith("$s")) for (var r = 1; e = e.nextSibling; ) {
    if (e.nodeType == 8) {
      if (e.data.startsWith("$s")) r++;
      else if (e.data.startsWith("/$s") && !--r) return e;
    }
    t && t.push(e);
  }
}
function nr(e) {
  e && (e.__c && (e.__c.__g |= 4), e.__k && e.__k.some(nr));
}
function or(e, t, r) {
  for (var o = 0; o < r.length; ) pt(r[o++], r[o++], r[o++]);
  $.__c && $.__c(t, e), e.some(function(n) {
    try {
      e = n.__h, n.__h = [], e.some(function(s) {
        s.call(n);
      });
    } catch (s) {
      $.__e(s, n.__v);
    }
  });
}
function ma(e, t, r, o, n, s, i, l, c, m) {
  var d, p, b, u, f, _, x, N, h = r.props || De, y = t.props, S = t.type;
  if (S == "svg" ? n = "http://www.w3.org/2000/svg" : S == "math" ? n = "http://www.w3.org/1998/Math/MathML" : n || (n = "http://www.w3.org/1999/xhtml"), s) {
    for (d = 0; d < s.length; d++) if ((f = s[d]) && (S ? f.localName == S : f.nodeType == 3)) {
      e = f, s[d] = null;
      break;
    }
  }
  if (!e) {
    if (N = m.ownerDocument || document, !S) return N.createTextNode(y);
    e = N.createElementNS(n, S, y.is ? y : m), l && ($.__m && $.__m(t, s), l = !1), s = null;
  }
  if (S) {
    if (m = S == "template" && e.content || e, s = S == "textarea" && y.defaultValue != null ? null : s && Ke.call(m.childNodes), !l && s) for (h = {}, d = 0; d < e.attributes.length; d++) h[(f = e.attributes[d]).name] = f.value;
    for (d in h) f = h[d], d == "dangerouslySetInnerHTML" ? b = f : d == "children" || d in y || d == "value" && "defaultValue" in y || d == "checked" && "defaultChecked" in y || Le(e, d, null, f, n);
    for (d in y) f = y[d], d == "children" ? u = f : d == "dangerouslySetInnerHTML" ? p = f : d == "value" ? _ = f : d == "checked" ? x = f : l && typeof f != "function" || h[d] === f || Le(e, d, f, h[d], n);
    p ? (l || b && (p.__html == b.__html || p.__html == e.innerHTML) || (e.innerHTML = p.__html), t.__k = []) : (b && (e.textContent = ""), (S == "foreignObject" || n == "http://www.w3.org/1998/Math/MathML" && na.test(S)) && (n = "http://www.w3.org/1999/xhtml"), rr(m, We(u) ? u : [u], t, r, o, n, s, i, s ? s[0] : r.__k && oe(r, 0), l, c), s && s.some(ce)), l && S != "textarea" || (d = "value", S == "progress" && _ == null ? e.removeAttribute(d) : _ == null || _ === e[d] && (S != "progress" || _) || Le(e, d, _, h[d], n), d = "checked", x != null && x != e[d] && Le(e, d, x, h[d], n));
  } else h === y || l && e.data == y || (e.data = y);
  return e;
}
function pt(e, t, r, o) {
  try {
    typeof e == "function" ? t ? t.__x = e(t) || 1 : o && (o = o.__c || o.__e) && (t = o.__x) && (o.__x = null, typeof t == "function" ? t() : e(null)) : e.current = t;
  } catch (n) {
    $.__e(n, r);
  }
}
function ht(e, t, r) {
  var o, n, s, i;
  if ($.unmount && $.unmount(e), !(o = e.ref) || o.current && o.current != e.__e || pt(o, null, t, e), o = e.__c) {
    if (o.componentWillUnmount) try {
      o.componentWillUnmount();
    } catch (l) {
      $.__e(l, t);
    }
    o.__P = o.__n = null;
  }
  if (o = e.__k) for (i = 0; i < o.length; i++) o[i] && ht(o[i], t, typeof e.type != "function" || r && !e.props.__P);
  !r && (o = e.__c) && (o = o.__z) && (n = Pe(o, s = [])) && (o == e.__e && s.some(ce), ce(n), ce(o)), r || ce(e.__e), e.__e = e.__c = e.__ = null;
}
function ua(e, t, r) {
  return this.constructor(e, r);
}
function ft(e, t) {
  var r, o, n, s;
  $.__ && $.__(e, t), t.nodeType == 9 && (t = t.documentElement), o = (r = e && 32 & e.__u) ? null : t.__k, t.__k = de(D, { children: [e] }), n = [], s = [], ut(t, t.__k, o || De, De, t.namespaceURI, o ? null : t.firstChild ? Ke.call(t.childNodes) : null, n, o ? o.__e : t.firstChild, r, s), or(n, t.__k, s), t.__k.props.children = null;
}
function pa(e, t) {
  e && typeof e == "object" && (e.__u |= 32), ft(e, t);
}
function Ge(e) {
  function t(r) {
    var o, n;
    return this.getChildContext || (o = /* @__PURE__ */ new Set(), (n = {})[t.__c] = this, this.getChildContext = function() {
      return n;
    }, this.shouldComponentUpdate = function(s) {
      this.props.value != s.value && o.forEach(function(i) {
        i.__g |= 4, rt(i);
      });
    }, this.sub = function(s) {
      o.add(s);
      var i = s.componentWillUnmount;
      s.componentWillUnmount = function() {
        o.delete(s), i && i.call(s);
      };
    }), r.children;
  }
  return t.__c = "__cC" + Jt++, t.__ = e, t.Provider = (t.Consumer = function(r, o) {
    return r.children(o);
  }).contextType = t, t;
}
function ha(e) {
  return e.children;
}
function fa(e, t) {
  return de(ha, { __P: t, children: e });
}
$ = { __e: function(e, t, r, o) {
  for (var n, s, i; t = t.__; ) if ((n = t.__c) && !(1 & n.__g)) {
    n.__g |= 4;
    try {
      if ((i = (s = n.constructor) && s.getDerivedStateFromError) && n.setState(s.getDerivedStateFromError(e)), n.componentDidCatch && (n.componentDidCatch(e, o || {}), i = 1), i && 8 & n.__g) return void (n.__g |= 2);
    } catch (l) {
      e = l;
    }
  }
  throw Ve = 0, e;
} }, Qt = 0, Y.prototype.setState = function(e, t) {
  var r = this.__s;
  r && r != this.state || (r = this.__s = ne({}, this.state)), typeof e == "function" && (e = e(ne({}, r), this.props)), e && (ne(r, e), this.__v && (t && this.__k.push(t), rt(this)));
}, Y.prototype.forceUpdate = function(e) {
  this.__v && (this.__g |= 4, e && this.__h.push(e), rt(this));
}, Y.prototype.render = D, ae = [], Ve = 0, Yt = function(e, t) {
  return e.__v.__b - t.__v.__b;
}, ze = Symbol(), Xt = /(PointerCapture)$|Capture$/i, mt = 0, tt = {}, Jt = 0;
var ba = Symbol.for("pv"), ga = 0;
function a(e, t, r, o, n, s) {
  t || (t = {});
  var i, l, c = t;
  if ("ref" in c && typeof e != "function") for (l in c = {}, t) l == "ref" ? i = t[l] : c[l] = t[l];
  var m = { type: e, props: c, key: r, ref: i, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: ba, __v: --ga, __i: -1, __u: 0 };
  return $.vnode && $.vnode(m), m;
}
var se, j, Ye, Mt, at = Object.is, fe = 0, sr = [], nt = [], E = $, Ft = E.__b, Lt = E.__r, Tt = E.diffed, zt = E.__c, Pt = E.unmount, Ht = E.__;
function ge(e, t) {
  E.__h && E.__h(j, e, fe || t), fe = 0;
  var r = j.__H || (j.__H = { __: [], __h: [] });
  return e >= r.__.length && r.__.push({}), r.__[e];
}
function I(e) {
  return fe = 1, bt(dr, e);
}
function bt(e, t, r) {
  var o = ge(se++, 2);
  if (o.t = e, !o.__c && (o.__ = [r ? r(t) : dr(void 0, t), function(s) {
    var i = (o.__N || o.__)[0], l = o.t(i, s);
    at(i, l) || (o.__N = [l, o.__[1]], o.__c.setState({}));
  }], o.__c = j, !j.__f)) {
    j.__f = !0;
    var n = j.shouldComponentUpdate;
    j.shouldComponentUpdate = function(s, i, l) {
      var c = this.__H;
      if (!c) return !0;
      var m = !1, d = this.props != s;
      if (c.__.some(function(b) {
        b.__N && (m = !0, at(b.__[0], b.__N[0]) || (d = !0));
      }), n) {
        var p = n.call(this, s, i, l);
        return m ? p || d : p;
      }
      return !m || d;
    };
  }
  return o.__;
}
function G(e, t) {
  var r = ge(se++, 3);
  !E.__s && _t(r.__H, t) && (r.__P = !0, r.__ = e, r.u = t, j.__H.__h.push(r));
}
function we(e, t) {
  var r = ge(se++, 4);
  !E.__s && _t(r.__H, t) && (r.__P = !1, r.__ = e, r.u = t, j.__h.push(r));
}
function _e(e) {
  return fe = 5, ie(function() {
    return { current: e };
  }, []);
}
function ir(e, t, r) {
  fe = 6, we(function() {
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
function ie(e, t) {
  var r = ge(se++, 7);
  return _t(r.__H, t) && (r.__ = e(), r.__H = t), r.__;
}
function gt(e, t) {
  return fe = 8, ie(function() {
    return e;
  }, t);
}
function ee(e) {
  var t = j.context[e.__c], r = ge(se++, 9);
  return r.c = e, t ? (r.__ == null && (r.__ = !0, t.sub(j)), t.props.value) : e.__;
}
function lr(e, t) {
  E.useDebugValue && E.useDebugValue(t ? t(e) : e);
}
function cr() {
  var e = ge(se++, 11);
  if (!e.__) {
    for (var t = j.__v; !t.__m && t.__; ) t = t.__;
    var r = t.__m || (t.__m = [0, 0]);
    e.__ = "P" + r[0] + "-" + r[1]++;
  }
  return e.__;
}
function _a() {
  var e;
  do {
    for (; e = nt.shift(); ) try {
      ye(e);
    } catch (r) {
      E.__e(r, { __: (e = e.__P) && e.__v });
    }
    for (; e = sr.shift(); ) {
      var t = e.__H;
      if (e.__P && t) try {
        t.__h.some(ye), t.__h.some(ot), t.__h = [];
      } catch (r) {
        t.__h = [], E.__e(r, e.__v);
      }
    }
  } while (nt.length);
}
E.__b = function(e) {
  j = null, Ft && Ft(e);
}, E.__ = function(e, t) {
  e && t.__k && t.__k.__m && (e.__m = t.__k.__m), Ht && Ht(e, t);
}, E.__r = function(e) {
  Lt && Lt(e), se = 0;
  var t = (j = e.__c).__H;
  t && (Ye == j ? j.__h = [] : (t.__h.some(ye), t.__h.some(ot), se = 0), t.__h = [], t.__.some(function(r) {
    r.__N && (r.__ = r.__N), r.u = r.__N = void 0;
  })), Ye = j;
}, E.diffed = function(e) {
  Tt && Tt(e);
  var t = e.__c;
  t && t.__H && (t.__H.__h.length && Dt(sr.push(t)), t.__H.__.some(function(r) {
    r.u && (r.__H = r.u);
  })), Ye = j = null;
}, E.__c = function(e, t) {
  t.some(function(r) {
    try {
      r.__h.some(ye), r.__h = r.__h.filter(function(o) {
        return !o.__ || ot(o);
      });
    } catch (o) {
      r.__h = [function() {
        throw o;
      }];
    }
  }), zt && zt(e, t);
}, E.unmount = function(e) {
  Pt && Pt(e);
  var t, r, o = e.__c;
  o && o.__H && (o.__H.__.some(function(n) {
    try {
      if (n.__P && n.__c) {
        if (r === void 0) {
          for (r = e.__; r && (!r.__c || !r.__c.__P); ) r = r.__;
          r = r && r.__c;
        }
        n.__P = r, Dt(nt.push(n));
      } else ye(n);
    } catch (s) {
      t = s;
    }
  }), o.__H = void 0, t && E.__e(t, o.__v));
};
var Vt = typeof requestAnimationFrame == "function";
function xa(e) {
  var t, r = function() {
    clearTimeout(o), Vt && cancelAnimationFrame(t), setTimeout(e);
  }, o = setTimeout(r, 35);
  Vt && (t = requestAnimationFrame(r));
}
function Dt(e) {
  e != 1 && Mt == E.requestAnimationFrame || ((Mt = E.requestAnimationFrame) || xa)(_a);
}
function ye(e) {
  var t = j, r = e.__c;
  typeof r == "function" && (e.__c = void 0, r()), j = t;
}
function ot(e) {
  var t = j;
  e.__c = e.__(), j = t;
}
function _t(e, t) {
  return !e || e.length != t.length || t.some(function(r, o) {
    return !at(r, e[o]);
  });
}
function dr(e, t) {
  return typeof t == "function" ? t(e) : t;
}
var Rt = function(e, t, r) {
  return e == null ? null : me(me(e).map(t.bind(r)));
}, va = { map: Rt, forEach: Rt, count: function(e) {
  return e ? me(e).length : 0;
}, only: function(e) {
  var t = me(e);
  if (t.length != 1) throw "Children.only";
  return t[0];
}, toArray: me }, Be = Object.assign;
function st(e, t) {
  for (var r in e) if (r != "__source" && e[r] !== t[r]) return !0;
  for (var o in t) if (o != "__source" && !(o in e)) return !0;
  return !1;
}
var ya = /^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;
function wa() {
  function e(t, r) {
    this.props = t, this.context = r;
  }
  return (e.prototype = new Y()).isPureReactComponent = !0, e.prototype.shouldComponentUpdate = function(t, r) {
    return st(this.props, t) || st(this.state, r);
  }, e;
}
var ka = /* @__PURE__ */ wa(), Na = Symbol.for("react.forward_ref");
function K(e) {
  function t(r) {
    var o = Be({}, r);
    return delete o.ref, e(o, r.ref || null);
  }
  return t.$$typeof = Na, t.render = e, t.prototype.isReactComponent = !0, t.displayName = "ForwardRef(" + (e.displayName || e.name) + ")", t;
}
function mr(e) {
  e();
}
function ur(e) {
  return e;
}
function pr() {
  return [!1, mr];
}
var hr = we;
function Ca(e) {
  var t = _e(e);
  return t.current = e, function() {
    return t.current.apply(void 0, arguments);
  };
}
function Sa(e, t) {
  function r(n) {
    var s = this.props.ref;
    return s != n.ref && s && (typeof s == "function" ? s(null) : s.current = null), t ? !t(this.props, n) || s != n.ref : st(this.props, n);
  }
  function o(n) {
    return this.shouldComponentUpdate = r, J(e, n);
  }
  return o.displayName = "Memo(" + (e.displayName || e.name) + ")", o.prototype.isReactComponent = !0, o.type = e, o;
}
function fr(e, t) {
  var r = fa(e, t);
  return r.containerInfo = t, r;
}
var he, He, Bt, br = Symbol.for("react.element"), $a = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, Aa = /[A-Z0-9]/g, Ma = typeof document < "u", gr = /* @__PURE__ */ xr(function(e, t, r) {
  var o = $.__s || He ? (r || t)() : t(), n = I({ t: { __: o, u: t } }), s = n[0].t, i = n[1];
  return we(function() {
    s.__ = o, s.u = t, Xe(s) && i({ t: s });
  }, [e, o, t]), G(function() {
    return Xe(s) && i({ t: s }), e(function() {
      Xe(s) && i({ t: s });
    });
  }, [e]), o;
});
function Xe(e) {
  try {
    return !Object.is(e.__, e.u());
  } catch {
    return !0;
  }
}
var Fa = function(e) {
  return /fil|che|rad/.test(e);
};
function _r(e, t, r) {
  return t.__k == null && (t.textContent = ""), ft(e, t), typeof r == "function" && r(), e ? e.__c : null;
}
function La(e, t, r) {
  return pa(e, t), typeof r == "function" && r(), e ? e.__c : null;
}
Y.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
  Object.defineProperty(Y.prototype, e, { configurable: !0, get: function() {
    return this["UNSAFE_" + e];
  }, set: function(t) {
    Object.defineProperty(this, e, { configurable: !0, writable: !0, value: t });
  } });
});
var Et = $.event;
$.event = function(e) {
  return Et && (e = Et(e)), e.persist = function() {
  }, e.isPropagationStopped = function() {
    return this.cancelBubble;
  }, e.isDefaultPrevented = function() {
    return this.defaultPrevented;
  }, e.nativeEvent = e;
};
var Ta = { configurable: !0, get: function() {
  return this.class;
} }, jt = $.vnode;
function xr(e) {
  if (!Bt) {
    Bt = !0;
    var t = $.__r;
    $.__r = function(o) {
      t && t(o), 32 & o.__u && (He = o), he = o.__c;
    };
    var r = $.diffed;
    $.diffed = function(o) {
      r && r(o), he = null, He == o && (He = null);
    };
  }
  return e;
}
$.vnode = function(e) {
  if (typeof e.type == "string") (function(o) {
    var n = o.props, s = o.type, i = {}, l = s.indexOf("-") == -1;
    for (var c in n) {
      var m = n[c];
      if (!(c == "value" && "defaultValue" in n && m == null || Ma && c == "children" && s == "noscript" || c == "class" || c == "className")) {
        if (c == "style" && m && m.constructor == Object) {
          var d = void 0;
          for (var p in m) typeof m[p] != "number" || ya.test(p) || (d || (d = m = Be({}, m)), m[p] += "px");
        } else if (c == "defaultValue" && "value" in n && n.value == null) c = "value";
        else if (c == "download" && m === !0) m = "";
        else if (c == "translate" && m === "no") m = !1;
        else if (c[0] == "o" && c[1] == "n") {
          var b = c.toLowerCase();
          b == "ondoubleclick" ? c = "ondblclick" : b != "onchange" || s != "input" && s != "textarea" || Fa(n.type) ? b == "onfocus" ? c = "onfocusin" : b == "onblur" && (c = "onfocusout") : b = c = "oninput", b == "oninput" && i[c = b] && (c = "oninputCapture");
        } else l && $a.test(c) ? c = c.replace(Aa, "-$&").toLowerCase() : m === null && (m = void 0);
        i[c] = m;
      }
    }
    if (s == "select") {
      var u = i.defaultValue != null ? i.defaultValue : i.multiple && Array.isArray(i.value) ? i.value : null;
      u != null && (i.value = me(n.children).forEach(function(f) {
        f.props.selected = i.multiple ? u.indexOf(f.props.value) != -1 : u == f.props.value;
      }));
    }
    n.class && !n.className ? (i.class = n.class, Object.defineProperty(i, "className", Ta)) : n.className && (i.class = i.className = n.className), o.props = i;
  })(e);
  else if (typeof e.type == "function" && ("ref" in e.props && "prototype" in e.type && e.type.prototype.render && (e.ref = e.props.ref, delete e.props.ref), e.type.defaultProps)) {
    var t = Be({}, e.props);
    for (var r in e.type.defaultProps) t[r] === void 0 && (t[r] = e.type.defaultProps[r]);
    e.props = t;
  }
  e.ref && !("ref" in e.props) && Object.defineProperty(e.props, "ref", { value: e.ref, configurable: !0, writable: !0 }), e.$$typeof = br, jt && jt(e);
};
var vr = /* @__PURE__ */ xr(function(e) {
  if (e.then) {
    if (e.status == "fulfilled") return e.value;
    throw e.status == "rejected" ? e.reason : (e.status || (e.status = "pending", e.then(function(o) {
      e.status = "fulfilled", e.value = o;
    }, function(o) {
      e.status = "rejected", e.reason = o;
    })), e);
  }
  var t = e.__c, r = he.__n[t];
  return r ? (he[t] || (he[t] = !0, r.sub(he)), r.props.value) : e.__;
}), za = { ReactCurrentDispatcher: { current: { readContext: vr, useCallback: gt, useContext: ee, useDebugValue: lr, useDeferredValue: ur, useEffect: G, useId: cr, useImperativeHandle: ir, useInsertionEffect: hr, useLayoutEffect: we, useMemo: ie, useReducer: bt, useRef: _e, useState: I, useSyncExternalStore: gr, useTransition: pr } } }, Pa = Symbol.for("pv");
function yr(e, t, r) {
  if (e) {
    var o = e.__c && e.__c.__H;
    o && (o.__.forEach(function(n) {
      n.__P != null && (typeof n.__c == "function" && n.__c(), n.__c = n.__H = void 0);
    }), o.__h = e.__c.__h = []), typeof e.type == "string" && (e.__u |= 8), (e = Be({ constructor: Pa }, e)).__c != null && (e.__c.__P == r && (e.__c.__P = t), e.__c.__g |= 4, e.__c = e.ref = null), e.__k = e.__k && e.__k.map(function(n) {
      return yr(n, t, r);
    });
  }
  return e;
}
function wr(e, t, r) {
  return e && r && (e.__v = null, e.__k = e.__k && e.__k.map(function(o) {
    return wr(o, t, r);
  }), e.__c && e.__c.__P == t && (e.__e && r.appendChild(e.__e), e.__c.__g |= 4, e.__c.__P = r)), e;
}
function Ha() {
  function e() {
    this.__u = 0, this.i = null, this.__b = null;
  }
  return (function() {
    var t = $.__e;
    $.__e = function(o, n, s, i) {
      if (o && o.then) {
        for (var l, c = n; c = c.__; ) if ((l = c.__c) && l.__c) return s && !s.__c && (n.__c.__H = void 0), l.__c(o, n);
      }
      t(o, n, s, i);
    };
    var r = $.unmount;
    $.unmount = function(o) {
      var n = o.__c;
      n && n.__R && n.__R(), r && r(o);
    };
  })(), (e.prototype = new Y()).__c = function(t, r) {
    var o = this, n = r.__c;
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
          var m = o.state.__a;
          o.__v.__k[0] = wr(m, m.__c.__P, m.__c.__O);
        }
        var d;
        for (o.setState({ __a: o.__b = null }); d = o.i.pop(); ) d.__P = l, d.forceUpdate();
      }
    };
    this.__u++ || 32 & r.__u || this.setState({ __a: this.__b = this.__v.__k[0] }), t.then(i, i);
  }, e.prototype.componentWillUnmount = function() {
    this.i = [], this.state.__a && (this.__v.__k[0] = this.state.__a);
  }, e.prototype.render = function(t, r) {
    if (this.__b) {
      if (this.__v.__k) {
        var o = document.createElement("div"), n = this.__v.__k[0].__c;
        this.__v.__k[0] = yr(this.__b, o, n.__O = n.__P);
      }
      this.__b = null;
    }
    return [J(D, null, r.__a ? null : t.children), r.__a && J(D, null, t.fallback)];
  }, e;
}
var Va = /* @__PURE__ */ Ha();
function Da(e) {
  var t, r, o, n = null;
  function s(i) {
    if (t || (t = e()).then(function(l) {
      l && (n = l.default || l), o = !0;
    }, function(l) {
      r = l, o = !0;
    }), r) throw r;
    if (!o) throw t;
    return n ? J(n, i) : null;
  }
  return s.displayName = "Lazy", s;
}
function Ra(e) {
  return J.bind(null, e);
}
function Ee(e) {
  return !!e && e.$$typeof === br;
}
function Ba(e) {
  return Ee(e) && e.type == D;
}
function Ea(e) {
  return !!e && typeof e.displayName == "string" && e.displayName.indexOf("Memo(") == 0;
}
function ja(e) {
  return Ee(e) ? oa.apply(null, arguments) : e;
}
function kr(e) {
  return !!e.__k && (ft(null, e), !0);
}
function Oa(e) {
  return e && (e.__v && e.__v.__e || e.nodeType == 1 && e) || null;
}
var Ua = function(e, t) {
  var r, o = $.debounceRendering;
  $.debounceRendering = function(s) {
    r = s;
  };
  try {
    var n = e(t);
    return r && r(), n;
  } finally {
    $.debounceRendering = o;
  }
};
function Ia(e, t) {
  return e(t);
}
var W = { useState: I, useId: cr, useReducer: bt, useEffect: G, useLayoutEffect: we, useInsertionEffect: hr, useTransition: pr, useDeferredValue: ur, useSyncExternalStore: gr, useEffectEvent: Ca, startTransition: mr, useRef: _e, useImperativeHandle: ir, useMemo: ie, useCallback: gt, useContext: ee, use: vr, useDebugValue: lr, version: "19.0.0", Children: va, render: _r, hydrate: La, unmountComponentAtNode: kr, createPortal: fr, createElement: J, createContext: Ge, createFactory: Ra, cloneElement: ja, createRef: sa, Fragment: D, isValidElement: Ee, isElement: Ee, isFragment: Ba, isMemo: Ea, findDOMNode: Oa, Component: Y, PureComponent: ka, memo: Sa, forwardRef: K, flushSync: Ua, unstable_batchedUpdates: Ia, StrictMode: D, Suspense: Va, lazy: Da, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: za };
function qa(e) {
  return {
    // eslint-disable-next-line
    render: function(t) {
      _r(t, e);
    },
    // eslint-disable-next-line
    unmount: function() {
      kr(e);
    }
  };
}
const Nr = Ge(null);
function Wa() {
  return ee(Nr) ?? void 0;
}
const Ka = ({ container: e, children: t }) => /* @__PURE__ */ a(Nr.Provider, { value: e, children: t });
class Ga extends Y {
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
function Za(e) {
  const t = new CSSStyleSheet();
  try {
    t.replaceSync(e);
  } catch (r) {
    console.warn("[HassBridge] Failed to construct CSSStyleSheet synchronously:", r);
  }
  return t;
}
function Qa(e, t, r) {
  if ("adoptedStyleSheets" in e && Array.isArray(e.adoptedStyleSheets))
    e.adoptedStyleSheets = [...e.adoptedStyleSheets, t];
  else {
    const o = document.createElement("style");
    o.textContent = r, e.appendChild(o);
  }
}
function Cr(e) {
  const { component: t, styles: r, onHassChange: o, cardSize: n = 4, getStubConfig: s } = e, i = Za(r);
  class l extends HTMLElement {
    constructor() {
      super(), this._shadowRoot = this.attachShadow({ mode: "open" }), Qa(this._shadowRoot, i, r), this._appContainer = document.createElement("div"), this._appContainer.className = "ha-react-app-root w-full min-h-full dark", this._portalContainer = document.createElement("div"), this._portalContainer.className = "ha-react-portal-root dark", this._shadowRoot.appendChild(this._appContainer), this._shadowRoot.appendChild(this._portalContainer);
    }
    // --- Home Assistant Card Lifecycle ---
    setConfig(m) {
      this._config = m, this._render();
    }
    getCardSize() {
      return typeof n == "function" && this._config ? n(this._config) : typeof n == "number" ? n : 4;
    }
    static getStubConfig(m, d) {
      return s ? s(m, d) : {};
    }
    // --- Home Assistant Panel & Card State Sync ---
    set hass(m) {
      this._hass = m, this._syncTheme(), o ? o(m) : this._render();
    }
    set narrow(m) {
      this._narrow = m, this._render();
    }
    set panel(m) {
      this._panel = m, this._render();
    }
    // --- Web Component Mount / Unmount ---
    connectedCallback() {
      this._root || (this._root = qa(this._appContainer)), this._syncTheme(), this._render();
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
      }, d = t.displayName || t.name || "OpenHVAC";
      this._root.render(
        /* @__PURE__ */ a(Ga, { name: d, children: /* @__PURE__ */ a(Ka, { container: this._portalContainer, children: /* @__PURE__ */ a(t, { ...m }) }) })
      );
    }
  }
  return l;
}
const Ot = (e) => {
  let t;
  const r = /* @__PURE__ */ new Set(), o = (m, d) => {
    const p = typeof m == "function" ? m(t) : m;
    if (!Object.is(p, t)) {
      const b = t;
      t = d ?? (typeof p != "object" || p === null) ? p : Object.assign({}, t, p), r.forEach((u) => u(t, b));
    }
  }, n = () => t, l = { setState: o, getState: n, getInitialState: () => c, subscribe: (m) => (r.add(m), () => r.delete(m)) }, c = t = e(o, n, l);
  return l;
}, Ya = ((e) => e ? Ot(e) : Ot), Xa = (e) => e;
function Ja(e, t = Xa) {
  const r = W.useSyncExternalStore(
    e.subscribe,
    W.useCallback(() => t(e.getState()), [e, t]),
    () => t(e.getInitialState())
  );
  return W.useDebugValue(r), r;
}
const Ut = (e) => {
  const t = Ya(e), r = (o) => Ja(t, o);
  return Object.assign(r, t), r;
}, en = ((e) => e ? Ut(e) : Ut);
async function q(e, t) {
  if (!e?.connection) return null;
  try {
    return await e.connection.sendMessagePromise(t);
  } catch (r) {
    return r?.code === "unknown_command" ? console.debug(`WebSocket RPC endpoint [${t.type}] not registered on backend.`) : console.error(`WebSocket RPC failed [${t.type}]:`, r), null;
  }
}
const Je = /* @__PURE__ */ new Map(), tn = (e, t) => ({
  fleetNodes: [],
  unmanagedCandidates: [],
  fleetSummary: null,
  isLoading: !0,
  isRefreshing: !1,
  telemetryTimestamps: {},
  isFetchingTelemetry: {},
  isTogglingVerboseDebug: {},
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
                const i = s.data, l = i?.managed_nodes || s.managed_nodes || [], c = i?.unmanaged_candidates || s.unmanaged_candidates || [], m = i?.summary || null;
                e((d) => {
                  const p = { ...d.selectedBrands }, b = { ...d.selectedVersions };
                  for (const u of l)
                    p[u.node_id] || (p[u.node_id] = u.brand), b[u.node_id] || (b[u.node_id] = u.latest_version || u.installed_version);
                  return {
                    fleetNodes: l,
                    unmanagedCandidates: c,
                    fleetSummary: m,
                    isLoading: !1,
                    selectedBrands: p,
                    selectedVersions: b
                  };
                });
                break;
              }
              case "ota_progress": {
                const { node_id: i, entry_id: l, in_progress: c, progress: m, status: d, state: p } = s.data, b = c === !1 || p === "completed" || p === "failed";
                e((u) => ({
                  fleetNodes: u.fleetNodes.map((f) => f.node_id === i || l && f.entry_id === l || f.clean_mac && i && i.includes(f.clean_mac) ? {
                    ...f,
                    ota_in_progress: !b && !!c,
                    ota_state: p || f.ota_state,
                    ota_progress: m,
                    status_message: d
                  } : f)
                }));
                break;
              }
              case "action_progress": {
                const { node_id: i, entry_id: l, in_progress: c, progress: m, status: d, state: p } = s.data, b = c === !1 || p === "completed" || p === "failed";
                e((u) => ({
                  fleetNodes: u.fleetNodes.map((f) => f.node_id === i || l && f.entry_id === l || f.clean_mac && i && i.includes(f.clean_mac) ? {
                    ...f,
                    action_in_progress: !b && !!c,
                    action_state: p || f.action_state,
                    action_progress: typeof m == "number" ? m : f.action_progress,
                    status_message: d
                  } : f)
                }));
                break;
              }
              case "node_status": {
                const { node_id: i, entry_id: l, is_online: c } = s.data;
                e((m) => ({
                  fleetNodes: m.fleetNodes.map((d) => d.node_id === i || l && d.entry_id === l || d.clean_mac && i && i.includes(d.clean_mac) ? { ...d, is_online: c } : d)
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
                    (m) => m.node_id === i || m.entry_id === i ? { ...m, advanced_telemetry: l } : m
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
  fetchFleet: async (r = !1) => {
    const { hass: o } = t();
    if (!o) return;
    r || e({ isLoading: !0 });
    const n = await q(o, {
      type: "linkerlabs/fleet/get_devices"
    });
    if (n) {
      const s = n.managed_nodes || [], i = n.unmanaged_candidates || [], l = n.summary || null;
      e((c) => {
        const m = { ...c.selectedBrands }, d = { ...c.selectedVersions };
        for (const p of s)
          m[p.node_id] || (m[p.node_id] = p.brand), d[p.node_id] || (d[p.node_id] = p.latest_version || p.installed_version);
        return {
          fleetNodes: s,
          unmanagedCandidates: i,
          fleetSummary: l,
          isLoading: !1,
          selectedBrands: m,
          selectedVersions: d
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
        await q(r, { type: "linkerlabs/fleet/refresh" }), await q(r, { type: "linkerlabs/fleet/probe_node" }), await o(!0);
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
    r && (s.entry_id = r), await q(o, s), await n(!0);
  },
  restartNode: async (r) => {
    const { hass: o } = t();
    return o ? (await q(o, {
      type: "linkerlabs/fleet/restart_node",
      entry_id: r
    }))?.success ?? !1 : !1;
  },
  adoptCandidate: async (r) => {
    const { hass: o, unmanagedCandidates: n, fetchFleet: s } = t(), i = n.find(
      (c) => c.entry_id === r || c.mac === r
    );
    if (!i || !o) return !1;
    const l = await q(o, {
      type: "linkerlabs/fleet/adopt_device",
      entry_id: i.entry_id,
      mac: i.mac,
      host: i.host
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  requestDiagnostics: async (r, o) => {
    const { minIntervalMs: n = 0, timeout: s = 4 } = o || {}, i = t(), l = i.telemetryTimestamps[r] || 0;
    if (n > 0 && Date.now() - l < n) {
      const d = i.fleetNodes.find(
        (p) => p.entry_id === r || p.node_id === r
      );
      if (d?.advanced_telemetry && Object.keys(d.advanced_telemetry).length > 0)
        return d.advanced_telemetry;
    }
    const c = Je.get(r);
    if (c)
      return c;
    e((d) => ({
      isFetchingTelemetry: { ...d.isFetchingTelemetry, [r]: !0 }
    }));
    const m = (async () => {
      try {
        const { hass: d } = t(), p = new Promise((f, _) => {
          setTimeout(() => _(new Error("Telemetry request timeout")), (s + 2) * 1e3);
        }), b = q(d, {
          type: "linkerlabs/node/request_diagnostics",
          entry_id: r,
          timeout: s
        }), u = await Promise.race([b, p]);
        if (u?.diagnostics) {
          const f = Date.now();
          return e((_) => ({
            telemetryTimestamps: { ..._.telemetryTimestamps, [r]: f },
            fleetNodes: _.fleetNodes.map(
              (x) => x.entry_id === r || x.node_id === r ? { ...x, advanced_telemetry: u.diagnostics } : x
            )
          })), u.diagnostics;
        }
        return null;
      } catch {
        return null;
      } finally {
        Je.delete(r), e((d) => ({
          isFetchingTelemetry: { ...d.isFetchingTelemetry, [r]: !1 }
        }));
      }
    })();
    return Je.set(r, m), m;
  },
  setVerboseDebug: async (r, o) => {
    const { hass: n } = t();
    e((s) => ({
      isTogglingVerboseDebug: { ...s.isTogglingVerboseDebug, [r]: !0 },
      fleetNodes: s.fleetNodes.map(
        (i) => i.entry_id === r || i.node_id === r ? { ...i, is_verbose_debug: o } : i
      )
    }));
    try {
      const s = await q(n, {
        type: "linkerlabs/node/set_verbose_debug",
        entry_id: r,
        enabled: o
      });
      return s && s.success !== void 0 ? (e((i) => ({
        fleetNodes: i.fleetNodes.map(
          (l) => l.entry_id === r || l.node_id === r ? { ...l, is_verbose_debug: s.is_verbose_debug } : l
        )
      })), s.success) : !1;
    } finally {
      e((s) => ({
        isTogglingVerboseDebug: { ...s.isTogglingVerboseDebug, [r]: !1 }
      }));
    }
  },
  focusNode: async (r) => {
    const { hass: o } = t();
    if (o)
      try {
        await q(o, {
          type: "linkerlabs/fleet/focus_node",
          node_id: r
        });
      } catch {
      }
  },
  saveNodeMetadata: async (r, o) => {
    const { hass: n } = t();
    return (await q(n, {
      type: "linkerlabs/node/save_metadata",
      entry_id: r,
      ...o
    }))?.success ? (e((i) => ({
      fleetNodes: i.fleetNodes.map(
        (l) => l.entry_id === r || l.node_id === r ? { ...l, ...o } : l
      )
    })), !0) : !1;
  }
}), rn = (e, t) => ({
  selectedBrands: {},
  selectedVersions: {},
  submitting: {},
  errors: {},
  changelogCache: {},
  setSelectedBrand: (r, o) => {
    e((n) => {
      const i = { selectedBrands: { ...n.selectedBrands, [r]: o } }, l = n.fleetNodes.find(
        (c) => c.node_id === r || c.clean_mac === r || c.entry_id === r
      );
      if (l) {
        const c = o.toLowerCase(), m = l.brand_available_versions?.[c], d = m && m.length > 0 ? m : c === l.brand.toLowerCase() ? l.available_versions : [];
        d.length > 0 && (i.selectedVersions = {
          ...n.selectedVersions,
          [r]: d[0]
        });
      }
      return i;
    });
  },
  setSelectedVersion: (r, o) => {
    e((n) => ({
      selectedVersions: { ...n.selectedVersions, [r]: o }
    }));
  },
  flashNode: async (r) => {
    const { hass: o, selectedBrands: n, selectedVersions: s, fetchFleet: i } = t();
    if (!o?.connection) return;
    const l = n[r.node_id] || r.brand, c = s[r.node_id] || r.latest_version;
    e((m) => ({
      submitting: { ...m.submitting, [r.node_id]: !0 },
      errors: { ...m.errors, [r.node_id]: "" }
    }));
    try {
      await o.connection.sendMessagePromise({
        type: "linkerlabs/fleet/flash_node",
        entry_id: r.entry_id,
        target_brand: l,
        target_version: c
      }), await i(!0);
    } catch (m) {
      const d = m instanceof Error ? m.message : String(m);
      e((p) => ({
        errors: { ...p.errors, [r.node_id]: d }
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
        e((c) => ({
          errors: { ...c.errors, [r]: l }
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
      (c) => c.node_id === r || c.entry_id === r
    );
    if (!i || !o) return !1;
    const l = await q(o, {
      type: "linkerlabs/fleet/rollback_node",
      entry_id: i.entry_id,
      node_id: i.node_id
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  dismissRollbackAlert: async (r) => {
    const { hass: o, fleetNodes: n, fetchFleet: s } = t(), i = n.find(
      (c) => c.node_id === r || c.entry_id === r
    );
    if (!i || !o) return !1;
    e((c) => ({
      fleetNodes: c.fleetNodes.map(
        (m) => m.node_id === i.node_id ? {
          ...m,
          rollback_alert: {
            ...m.rollback_alert || { active: !1 },
            active: !1,
            dismissed_at: (/* @__PURE__ */ new Date()).toISOString()
          }
        } : m
      )
    }));
    const l = await q(o, {
      type: "linkerlabs/fleet/dismiss_rollback_alert",
      entry_id: i.entry_id,
      node_id: i.node_id
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  cancelFlash: async (r) => {
    const { hass: o, fleetNodes: n, fetchFleet: s } = t(), i = n.find(
      (c) => c.node_id === r || c.entry_id === r
    );
    if (!i || !o) return !1;
    const l = await q(o, {
      type: "linkerlabs/fleet/cancel_flash",
      entry_id: i.entry_id,
      node_id: i.node_id
    });
    return l && l.success !== !1 ? (await s(!0), !0) : !1;
  },
  batchFlash: async (r, o, n) => {
    const { hass: s, fleetNodes: i, selectedBrands: l, selectedVersions: c, fetchFleet: m } = t();
    if (!s) return;
    const d = n ? i.filter((p) => n.includes(p.node_id)) : i.filter((p) => p.is_online !== !1);
    for (const p of d) {
      const b = o || l[p.node_id] || p.brand, u = r || c[p.node_id] || p.latest_version;
      e((f) => ({
        submitting: { ...f.submitting, [p.node_id]: !0 }
      }));
      try {
        await s.connection.sendMessagePromise({
          type: "linkerlabs/fleet/flash_node",
          entry_id: p.entry_id,
          target_brand: b,
          target_version: u
        });
      } catch (f) {
        const _ = f instanceof Error ? f.message : String(f);
        e((x) => ({
          errors: { ...x.errors, [p.node_id]: _ }
        }));
      } finally {
        e((f) => ({
          submitting: { ...f.submitting, [p.node_id]: !1 }
        }));
      }
    }
    await m(!0);
  },
  getReleaseNotes: async (r, o) => {
    const { hass: n, changelogCache: s } = t(), i = r || "latest", l = o ? `${o}/${i}` : i;
    if (s[l])
      return s[l];
    const c = await q(n, {
      type: "linkerlabs/fleet/get_release_notes",
      version: i,
      brand: o || void 0
    });
    return c && c.release_notes ? (e((m) => ({
      changelogCache: {
        ...m.changelogCache,
        [l]: c.release_notes
      }
    })), c.release_notes) : null;
  }
}), an = (e, t) => ({
  subscribeTerminal: async (r, o, n, s) => {
    const { hass: i } = t();
    if (!i?.connection) return () => {
    };
    try {
      return await i.connection.subscribeMessage(
        (c) => {
          c?.type === "line" && c.line ? o(c.line) : c?.type === "history" && Array.isArray(c.history) ? n?.(c.history) : c?.type === "state" && c.state && s?.(c.state, c.detail);
        },
        {
          type: "linkerlabs/terminal/subscribe",
          entry_id: r
        }
      );
    } catch (l) {
      const c = l instanceof Error ? l.message : String(l);
      return s?.("error", c), () => {
      };
    }
  },
  sendTerminalData: async (r, o) => (await q(t().hass, {
    type: "linkerlabs/terminal/send",
    entry_id: r,
    data: o
  }))?.success ?? !1
}), nn = (e, t) => ({
  expandedNodes: /* @__PURE__ */ new Set(),
  searchQuery: "",
  filterStatus: "all",
  activeModal: { type: null, node: null },
  mockAllUpdatesAvailable: !1,
  setSearchQuery: (r) => e({ searchQuery: r }),
  setFilterStatus: (r) => e({ filterStatus: r }),
  toggleMockAllUpdates: () => e((r) => ({ mockAllUpdatesAvailable: !r.mockAllUpdatesAvailable })),
  toggleAccordion: (r) => {
    const { expandedNodes: o, fleetNodes: n, probeNode: s } = t(), i = new Set(o);
    if (i.has(r))
      i.delete(r);
    else {
      i.add(r);
      const l = n.find((c) => c.node_id === r);
      l && l.is_online && s(l.entry_id);
    }
    e({ expandedNodes: i });
  },
  expandAll: () => {
    const { fleetNodes: r, focusNode: o } = t();
    e({ expandedNodes: new Set(r.map((n) => n.node_id)) }), o(null);
  },
  collapseAll: () => {
    const { focusNode: r } = t();
    e({ expandedNodes: /* @__PURE__ */ new Set() }), r(null);
  },
  setActiveModal: (r, o = null, n) => {
    e({ activeModal: { type: r, node: o ?? null, targetVersion: n } });
  }
}), w = en((e, t, r) => ({
  hass: null,
  setHass: (o) => {
    e({ hass: o });
  },
  ...tn(e, t),
  ...rn(e, t),
  ...an(e, t),
  ...nn(e, t)
}));
function on(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown") return "—";
  const t = typeof e == "number" ? e : parseInt(String(e), 10);
  if (isNaN(t)) return "—";
  const r = Math.floor(t / 3600), o = Math.floor(t % 3600 / 60);
  return r > 24 ? `${Math.floor(r / 24)}d ${r % 24}h` : `${r}h ${o}m`;
}
function xt(e, t) {
  if (!e || !t) return !1;
  const r = e.replace(/^v/, "").split("(")[0].trim(), o = t.replace(/^v/, "").split("(")[0].trim();
  return !r || !o || r === "unknown" || o === "unknown" || r.startsWith("202") ? !1 : r !== o;
}
function it(e) {
  return {
    mitsubishi: "Mitsubishi Electric (CN105)",
    daikin: "Daikin (S21)",
    midea: "Midea / Carrier / Pioneer",
    panasonic: "Panasonic (CZ-TACG1)",
    hisense: "Hisense (UART)"
  }[e.toLowerCase()] || e.replace(/_/g, " ").replace(/\b\w/g, (r) => r.toUpperCase());
}
function sn(e) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { bars: 0, label: "Offline", raw: "—", color: "text-ha-muted" };
  const t = String(e), r = typeof e == "number" ? e : parseInt(t, 10);
  return isNaN(r) ? { bars: 0, label: "Offline", raw: "—", color: "text-ha-muted" } : r >= -60 ? { bars: 4, label: `${r} dBm (Excellent)`, raw: `${r} dBm`, color: "text-emerald-400" } : r >= -70 ? { bars: 3, label: `${r} dBm (Good)`, raw: `${r} dBm`, color: "text-emerald-400" } : r >= -80 ? { bars: 2, label: `${r} dBm (Fair)`, raw: `${r} dBm`, color: "text-amber-400" } : { bars: 1, label: `${r} dBm (Weak)`, raw: `${r} dBm`, color: "text-rose-400" };
}
function ln(e, t) {
  if (e == null || e === "" || e === "unavailable" || e === "unknown")
    return { status: "normal", label: "Offline", volts: null, badgeClass: "text-ha-muted" };
  const r = typeof e == "number" ? e : parseFloat(String(e));
  return isNaN(r) ? { status: "normal", label: "Offline", volts: null, badgeClass: "text-ha-muted" } : r >= 3.15 && r <= 3.45 ? { status: "normal", label: `${r.toFixed(2)}V`, volts: r, badgeClass: "text-emerald-400" } : r >= 3 && r <= 3.6 ? { status: "warning", label: `${r.toFixed(2)}V (Marginal)`, volts: r, badgeClass: "text-amber-400" } : t === !1 && r < 1 ? { status: "warning", label: `${r.toFixed(2)}V (Bench)`, volts: r, badgeClass: "text-amber-400" } : { status: "critical", label: `${r.toFixed(2)}V (Fault)`, volts: r, badgeClass: "text-rose-400 font-bold" };
}
function Sr(e, t, r = {}) {
  const { withRelative: o = !1, withDatePrefix: n = !1, fallback: s = null } = r;
  if (!e) return s || "N/A";
  try {
    const i = new Date(e);
    if (isNaN(i.getTime())) return s || e;
    const l = t?.locale, c = l?.time_zone || t?.config?.time_zone || void 0, m = l?.language || void 0, d = l?.time_format;
    let p, b;
    d === "12" ? p = !0 : d === "24" && (p = !1, b = "h23");
    const u = {
      timeZone: c,
      hour: d === "12" ? "numeric" : "2-digit",
      minute: "2-digit",
      second: "2-digit"
    };
    p !== void 0 && (u.hour12 = p), b !== void 0 && (u.hourCycle = b);
    const _ = new Intl.DateTimeFormat(m, u).format(i), x = Date.now() - i.getTime(), N = Math.max(0, Math.floor(x / 1e3));
    let h = "";
    N < 60 ? h = "just now" : N < 3600 ? h = `${Math.floor(N / 60)}m ago` : N < 86400 ? h = `${Math.floor(N / 3600)}h ago` : h = `${Math.floor(N / 86400)}d ago`;
    let y = "";
    if (n) {
      const g = new Intl.DateTimeFormat(m, {
        timeZone: c,
        year: "numeric",
        month: "numeric",
        day: "numeric"
      }), L = g.format(i), V = g.format(/* @__PURE__ */ new Date());
      if (L === V)
        y = "Today at ";
      else {
        const R = new Date(Date.now() - 864e5), O = g.format(R);
        L === O ? y = "Yesterday at " : y = `${new Intl.DateTimeFormat(m, {
          timeZone: c,
          month: "short",
          day: "numeric"
        }).format(i)}, `;
      }
    }
    const S = `${y}${_}`;
    return o ? `${S} (${h})` : S;
  } catch {
    return s || e;
  }
}
function $r(e, t) {
  const o = w((n) => n.hass);
  return ie(() => {
    const n = e.is_online !== !1, s = e.advanced_telemetry || {}, i = Object.values(e.diagnostics || {}), l = (U) => {
      const Q = i.find(U);
      if (!Q) return null;
      const X = o?.states?.[Q.entity_id], re = X && X.state !== "unavailable" && X.state !== "unknown" ? X.state : Q.state;
      return !re || re === "unavailable" || re === "unknown" ? null : re;
    }, c = s.supply_voltage != null ? Number(s.supply_voltage) : null, m = c == null, d = n && s.power_fault === !0, p = ln(c, d), b = c != null ? `${c.toFixed(2)} V` : n ? "3.30 V" : "—", u = n && s.cable_disconnected === !0, f = n && s.polarity_reversed === !0, _ = s.driver_lib ? `UART2 (${s.driver_lib})` : n ? "UART2 (CN105/S21)" : "Offline", x = n && !u && !f, N = s.reset_reason || "Power On", h = s.boot_count != null ? String(s.boot_count) : "1", y = s.running_slot || e.active_slot || "ota_0", S = s.internal_temp_c != null ? `${Number(s.internal_temp_c).toFixed(1)} °C` : null, g = s.free_heap_kb != null ? Math.round(Number(s.free_heap_kb)) : null, L = s.min_heap_kb != null ? Math.round(Number(s.min_heap_kb)) : null, V = l((U) => U.entity_id.includes("outdoor_temperature")), R = l((U) => U.entity_id.includes("compressor_frequency")), O = V && !isNaN(parseFloat(V)) ? `${parseFloat(V).toFixed(1)}°C` : null, k = R && !isNaN(parseFloat(R)) ? `${parseInt(R, 10)} Hz` : null, M = s.wifi_rssi == null && s.initial_rssi == null, A = s.wifi_rssi ?? s.initial_rssi ?? l((U) => U.entity_id.includes("wifi_signal") || U.entity_id.includes("wifi")), T = sn(A), te = s.uptime_s != null ? s.uptime_s : l((U) => U.entity_id.includes("uptime")), v = on(te), P = [];
    return d && P.push("24VAC / 3V3 Rail Power Fault Detected"), u && P.push("HVAC Comm Cable Disconnected or Silent"), f && P.push("HVAC UART Bus Polarity Reversed"), {
      voltage: {
        raw: b,
        volts: p.volts,
        isFault: d,
        isFallback: m,
        health: p
      },
      bus: {
        cableDisconnected: u,
        polarityReversed: f,
        port: _,
        isHealthy: x
      },
      silicon: {
        resetReason: N,
        bootCount: h,
        activeSlot: y,
        dieTemp: S,
        freeHeapKb: g,
        minHeapKb: L
      },
      hvac: {
        outdoorTemp: O,
        compressorHz: k
      },
      network: {
        wifiSignal: T,
        uptime: v,
        host: e.host,
        port: e.ota_port,
        isWifiFallback: M
      },
      hasAlert: P.length > 0,
      alertMessages: P
    };
  }, [e, o]);
}
function vt(e, t) {
  const r = w((m) => m.mockAllUpdatesAvailable), o = typeof e == "object" && e !== null ? e.installed_version : e, n = typeof e == "object" && e !== null ? e.latest_version : t, s = xt(o, n), i = !!r;
  return {
    hasUpdate: i || s,
    isRealUpdate: s,
    isMocked: i,
    targetVersion: s ? n || "" : i ? "v0.2.0-preview" : n || ""
  };
}
function It(e, t, r) {
  if (r) return !0;
  const o = typeof e == "object" && e !== null ? e.installed_version : e, n = typeof e == "object" && e !== null ? e.latest_version : t;
  return xt(o, n);
}
function Ar(e) {
  var t, r, o = "";
  if (typeof e == "string" || typeof e == "number") o += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var n = e.length;
    for (t = 0; t < n; t++) e[t] && (r = Ar(e[t])) && (o && (o += " "), o += r);
  } else for (r in e) e[r] && (o && (o += " "), o += r);
  return o;
}
function Mr() {
  for (var e, t, r = 0, o = "", n = arguments.length; r < n; r++) (e = arguments[r]) && (t = Ar(e)) && (o && (o += " "), o += t);
  return o;
}
const qt = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, Wt = Mr, Fr = (e, t) => (r) => {
  var o;
  if (t?.variants == null) return Wt(e, r?.class, r?.className);
  const { variants: n, defaultVariants: s } = t, i = Object.keys(n).map((m) => {
    const d = r?.[m], p = s?.[m];
    if (d === null) return null;
    const b = qt(d) || qt(p);
    return n[m][b];
  }), l = r && Object.entries(r).reduce((m, d) => {
    let [p, b] = d;
    return b === void 0 || (m[p] = b), m;
  }, {}), c = t == null || (o = t.compoundVariants) === null || o === void 0 ? void 0 : o.reduce((m, d) => {
    let { class: p, className: b, ...u } = d;
    return Object.entries(u).every((f) => {
      let [_, x] = f;
      return Array.isArray(x) ? x.includes({
        ...s,
        ...l
      }[_]) : {
        ...s,
        ...l
      }[_] === x;
    }) ? [
      ...m,
      p,
      b
    ] : m;
  }, []);
  return Wt(e, i, c, r?.class, r?.className);
};
function z(...e) {
  return Mr(e);
}
const cn = Fr(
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
function ke({ className: e, variant: t, ...r }) {
  return /* @__PURE__ */ a("div", { className: z(cn({ variant: t }), e), ...r });
}
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dn = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Lr = (...e) => e.filter((t, r, o) => !!t && t.trim() !== "" && o.indexOf(t) === r).join(" ").trim();
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var mn = {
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
const un = K(
  ({
    color: e = "currentColor",
    size: t = 24,
    strokeWidth: r = 2,
    absoluteStrokeWidth: o,
    className: n = "",
    children: s,
    iconNode: i,
    ...l
  }, c) => J(
    "svg",
    {
      ref: c,
      ...mn,
      width: t,
      height: t,
      stroke: e,
      strokeWidth: o ? Number(r) * 24 / Number(t) : r,
      className: Lr("lucide", n),
      ...l
    },
    [
      ...i.map(([m, d]) => J(m, d)),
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
const F = (e, t) => {
  const r = K(
    ({ className: o, ...n }, s) => J(un, {
      ref: s,
      iconNode: t,
      className: Lr(`lucide-${dn(e)}`, o),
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
const pn = [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
], be = F("Activity", pn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hn = [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
], fn = F("ArrowDown", hn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bn = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m4.9 4.9 14.2 14.2", key: "1m5liu" }]
], gn = F("Ban", bn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _n = [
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
], xn = F("Bug", _n);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vn = [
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
], yn = F("Cable", vn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wn = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], Ne = F("Check", wn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const kn = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], yt = F("ChevronDown", kn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Nn = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]], Cn = F("ChevronUp", Nn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Sn = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
], Tr = F("CircleAlert", Sn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $n = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m16 12-4-4-4 4", key: "177agl" }],
  ["path", { d: "M12 16V8", key: "1sbj14" }]
], An = F("CircleArrowUp", $n);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Mn = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], lt = F("CircleCheck", Mn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fn = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]], Kt = F("Circle", Fn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ln = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
], Tn = F("Clock", Ln);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zn = [
  ["path", { d: "M12 13v8", key: "1l5pq0" }],
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }]
], Pn = F("CloudUpload", zn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Hn = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], zr = F("Copy", Hn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Vn = [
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
], Ze = F("Cpu", Vn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Dn = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
], Ce = F("FileText", Dn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Rn = [
  ["line", { x1: "6", x2: "6", y1: "3", y2: "15", key: "17qcm7" }],
  ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["path", { d: "M18 9a9 9 0 0 1-9 9", key: "n2h4wq" }]
], Bn = F("GitBranch", Rn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const En = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
], jn = F("History", En);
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
], je = F("Layers", On);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Un = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]], ue = F("LoaderCircle", Un);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const In = [
  ["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", key: "1vaf9d" }],
  ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", key: "u1ii0m" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", key: "1j5fej" }],
  ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", key: "10b0cb" }]
], qn = F("Radio", In);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Wn = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], Pr = F("RefreshCw", Wn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Kn = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], Hr = F("RotateCcw", Kn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Gn = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
], Zn = F("Search", Gn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qn = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
], Yn = F("Send", Qn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xn = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], Oe = F("ShieldCheck", Xn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jn = [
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
], wt = F("Sparkles", Jn);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const eo = [
  ["polyline", { points: "4 17 10 11 4 5", key: "akl6gq" }],
  ["line", { x1: "12", x2: "20", y1: "19", y2: "19", key: "q2wloq" }]
], ct = F("Terminal", eo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const to = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
], ro = F("Trash2", to);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ao = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
], Se = F("TriangleAlert", ao);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const no = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 5.17-2.69", key: "1dl1wf" }],
  ["path", { d: "M19 12.859a10 10 0 0 0-2.007-1.523", key: "4k23kn" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 4.177-2.643", key: "1grhjp" }],
  ["path", { d: "M22 8.82a15 15 0 0 0-11.288-3.764", key: "z3jwby" }],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
], oo = F("WifiOff", no);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const so = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
], io = F("Wifi", so);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const lo = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], Vr = F("X", lo);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const co = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
], kt = F("Zap", co), mo = ({ isAuthentic: e = !0, className: t = "" }) => /* @__PURE__ */ a(
  "span",
  {
    className: `inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md text-[10px] sm:text-[11px] font-mono uppercase font-semibold tracking-wide border ${e ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" : "bg-rose-500/10 text-rose-400 border-rose-500/30"} ${t}`,
    title: e ? "Verified Authentic LinkerLabs Hardware" : "Unverified Hardware",
    children: [
      /* @__PURE__ */ a(Oe, { className: "h-3 sm:h-3.5 w-3 sm:w-3.5" }),
      /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: e ? "Genuine Hardware" : "Unverified HW" }),
      /* @__PURE__ */ a("span", { className: "sm:hidden", children: e ? "Genuine" : "Unverified" })
    ]
  }
);
function Dr(e, t = {}) {
  return t.explicitStatus ? t.explicitStatus : e ? t.hasError ? "error" : t.hasUpdate ? "update" : "online" : "offline";
}
const Rr = ({
  isOnline: e,
  hasUpdate: t = !1,
  hasError: r = !1,
  status: o,
  className: n = ""
}) => {
  const s = Dr(e, {
    hasError: r,
    hasUpdate: t,
    explicitStatus: o
  });
  return /* @__PURE__ */ a("div", { className: `relative flex items-center justify-center shrink-0 ${n}`, children: [
    s === "error" && /* @__PURE__ */ a("span", { className: "relative flex h-2.5 w-2.5", title: "Error / Diagnostic Fault", children: [
      /* @__PURE__ */ a("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" }),
      /* @__PURE__ */ a("span", { className: "relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500 shadow-sm shadow-rose-500/50" })
    ] }),
    s === "update" && /* @__PURE__ */ a("span", { className: "relative flex h-2.5 w-2.5", title: "Firmware Update Available", children: [
      /* @__PURE__ */ a("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" }),
      /* @__PURE__ */ a("span", { className: "relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500 shadow-sm shadow-amber-500/50" })
    ] }),
    s === "online" && /* @__PURE__ */ a("span", { className: "relative flex h-2.5 w-2.5", title: "Online & Healthy", children: [
      /* @__PURE__ */ a("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }),
      /* @__PURE__ */ a("span", { className: "relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 shadow-sm shadow-emerald-500/50" })
    ] }),
    s === "offline" && /* @__PURE__ */ a(
      "span",
      {
        className: "inline-flex rounded-full h-2.5 w-2.5 bg-ha-muted/80 border border-ha-muted/40",
        title: "Offline"
      }
    )
  ] });
}, uo = ({
  isOnline: e,
  hasUpdate: t = !1,
  hasError: r = !1,
  status: o,
  showLabel: n = !0,
  className: s = ""
}) => {
  const i = Dr(e, {
    hasError: r,
    hasUpdate: t,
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
  return /* @__PURE__ */ a(
    "div",
    {
      className: `inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium border ${l.border} ${s}`,
      children: [
        /* @__PURE__ */ a(
          Rr,
          {
            status: i,
            isOnline: e,
            hasUpdate: t,
            hasError: r
          }
        ),
        n && /* @__PURE__ */ a("span", { className: "font-sans text-[11px] font-medium", children: l.label })
      ]
    }
  );
}, po = ({ brand: e, className: t = "" }) => /* @__PURE__ */ a(ke, { variant: "brand", className: t, children: e.toUpperCase() }), ho = ({ version: e, hasUpdate: t = !1, className: r = "" }) => {
  const o = e || "1.0.0", s = (o.includes("/") ? o.split("/").pop() : o).replace(/^v/, "");
  return /* @__PURE__ */ a(
    ke,
    {
      variant: t ? "version" : "outline",
      className: `${t ? "border-amber-500/40 text-amber-300 font-semibold" : "border-ha-border text-ha-text"} ${r}`,
      children: [
        t && /* @__PURE__ */ a(wt, { className: "h-2.5 w-2.5 mr-1 text-amber-400" }),
        "v",
        s,
        t && " (Update)"
      ]
    }
  );
}, fo = ({ scope: e = "brand", className: t = "" }) => {
  const r = e === "brand";
  return /* @__PURE__ */ a(
    "span",
    {
      className: `inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium font-mono uppercase tracking-wide border ${r ? "bg-violet-500/10 text-violet-300 border-violet-500/30" : "bg-sky-500/10 text-sky-300 border-sky-500/30"} ${t}`,
      children: r ? "Brand Patch" : "Fleet Core"
    }
  );
}, bo = ({ stage: e = "pre", className: t = "" }) => {
  const r = (e || "pre").toLowerCase();
  return /* @__PURE__ */ a(
    "span",
    {
      className: `inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono uppercase font-semibold border bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30 ${t}`,
      children: r
    }
  );
}, go = ({ slot: e, className: t = "" }) => /* @__PURE__ */ a(ke, { variant: "slot", className: t, children: [
  /* @__PURE__ */ a(je, { className: "h-2.5 w-2.5 mr-1" }),
  e
] }), _o = ({ progress: e, className: t = "" }) => /* @__PURE__ */ a(
  ke,
  {
    variant: "flashing",
    className: `flex items-center gap-1.5 animate-pulse ${t}`,
    children: /* @__PURE__ */ a("span", { children: [
      "Flashing ",
      Math.round(e),
      "%"
    ] })
  }
), xo = ({ rev: e, className: t = "" }) => /* @__PURE__ */ a(
  "span",
  {
    className: `text-[11px] font-mono px-2 py-0.5 rounded bg-ha-card-subtle text-ha-text border border-ha-border ${t}`,
    children: e
  }
), Te = ({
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
          className: `text-xs px-2 py-0.5 rounded-full ${o ? "bg-white/20 text-white font-semibold" : "bg-ha-card-subtle text-ha-text"}`,
          children: r
        }
      )
    ]
  }
), $e = K(
  ({ className: e, variant: t = "default", padding: r = "default", ...o }, n) => {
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
    return /* @__PURE__ */ a(
      "div",
      {
        ref: n,
        className: z(
          "rounded-xl border transition-all font-sans",
          s[t],
          i[r],
          e
        ),
        ...o
      }
    );
  }
);
$e.displayName = "OpenCard";
const vo = ({
  icon: e,
  title: t,
  subtitle: r,
  actions: o,
  className: n,
  onClick: s
}) => /* @__PURE__ */ a(
  "div",
  {
    onClick: s,
    className: z(
      "flex items-center justify-between gap-3 select-none",
      s && "cursor-pointer hover:opacity-90 transition-opacity",
      n
    ),
    children: [
      /* @__PURE__ */ a("div", { className: "flex items-center gap-3 min-w-0 flex-1", children: [
        e && /* @__PURE__ */ a("div", { className: "shrink-0", children: e }),
        /* @__PURE__ */ a("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ a("div", { className: "text-sm sm:text-base font-semibold text-ha-text tracking-tight truncate", children: t }),
          r && /* @__PURE__ */ a("div", { className: "text-[11px] sm:text-xs text-ha-muted mt-0.5 truncate", children: r })
        ] })
      ] }),
      o && /* @__PURE__ */ a("div", { className: "flex items-center gap-2 shrink-0", children: o })
    ]
  }
), Ue = ({
  icon: e,
  title: t,
  badge: r,
  actions: o,
  className: n
}) => /* @__PURE__ */ a(
  "div",
  {
    className: z(
      "flex items-center justify-between gap-2 mb-2.5 select-none",
      n
    ),
    children: [
      /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 text-xs font-bold text-ha-muted uppercase tracking-wider", children: [
        e,
        /* @__PURE__ */ a("span", { children: t }),
        r
      ] }),
      o && /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: o })
    ]
  }
), le = ({
  icon: e,
  label: t,
  value: r,
  badge: o,
  subValue: n,
  className: s,
  variant: i = "default"
}) => /* @__PURE__ */ a(
  "div",
  {
    className: z(
      "rounded-xl border p-3 flex flex-col justify-between text-sm transition-colors shadow-xs",
      i === "default" ? "bg-ha-card border-white/[0.06] hover:border-white/[0.12]" : "bg-ha-card-subtle/50 border-white/[0.04] hover:border-white/[0.08]",
      s
    ),
    children: [
      /* @__PURE__ */ a("div", { className: "text-ha-muted text-xs font-medium flex items-center justify-between gap-1 mb-1", children: [
        /* @__PURE__ */ a("span", { className: "flex items-center gap-1.5 truncate", children: [
          e,
          /* @__PURE__ */ a("span", { className: "truncate", children: t })
        ] }),
        o
      ] }),
      /* @__PURE__ */ a("div", { className: "text-ha-text font-semibold text-sm truncate", children: r }),
      n && /* @__PURE__ */ a("div", { className: "text-[11px] text-ha-muted font-mono truncate mt-0.5", children: n })
    ]
  }
), Br = ({
  variant: e = "warning",
  icon: t,
  title: r,
  description: o,
  actions: n,
  className: s
}) => /* @__PURE__ */ a(
  "div",
  {
    className: z(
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
      /* @__PURE__ */ a("div", { className: "flex items-start gap-3 min-w-0", children: [
        t && /* @__PURE__ */ a("div", { className: "shrink-0 mt-0.5 sm:mt-0", children: t }),
        /* @__PURE__ */ a("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ a("div", { className: "text-sm font-semibold", children: r }),
          o && /* @__PURE__ */ a("div", { className: "text-xs opacity-90 mt-0.5", children: o })
        ] })
      ] }),
      n && /* @__PURE__ */ a("div", { className: "shrink-0 flex items-center gap-2 self-start sm:self-center", children: n })
    ]
  }
), Er = ({
  source: e = "telemetry",
  tooltip: t,
  className: r
}) => e === "telemetry" || e === "config" ? null : e === "entity" ? /* @__PURE__ */ a(
  "span",
  {
    className: z(
      "inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-sans font-medium uppercase tracking-wider bg-amber-500/10 text-amber-300 border border-amber-500/25 shrink-0 select-none cursor-help",
      r
    ),
    title: t || "Fallback: Sourced from Home Assistant periodic entity (not live RPC telemetry)",
    children: "HA Entity"
  }
) : e === "cached" ? /* @__PURE__ */ a(
  "span",
  {
    className: z(
      "inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-sans font-medium uppercase tracking-wider bg-ha-card-subtle text-ha-muted border border-ha-border shrink-0 select-none cursor-help",
      r
    ),
    title: t || "Cached: Sourced from previous telemetry snapshot",
    children: "Cached"
  }
) : null, H = ({
  label: e,
  value: t,
  status: r = "normal",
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
  return /* @__PURE__ */ a(
    "div",
    {
      className: z(
        "flex items-center justify-between gap-2 text-[11px] leading-relaxed py-0.5 px-1 rounded hover:bg-white/[0.02] transition-colors",
        i
      ),
      title: s,
      children: [
        /* @__PURE__ */ a("span", { className: "text-ha-muted shrink-0 select-none", children: e }),
        /* @__PURE__ */ a("div", { className: "flex items-center justify-end gap-1.5 max-w-[70%]", children: [
          /* @__PURE__ */ a(
            "div",
            {
              className: z(
                "font-mono text-right truncate",
                l[r]
              ),
              children: t
            }
          ),
          /* @__PURE__ */ a(Er, { source: o, tooltip: n })
        ] })
      ]
    }
  );
}, jr = ({
  isOnline: e,
  lastSeen: t,
  lastSeenFormatted: r,
  showBanner: o = !0,
  bannerMessage: n = "Device is offline — Hardware actions, telemetry, and differential flashing are paused.",
  className: s,
  children: i,
  ...l
}) => {
  const c = w((d) => d.hass), m = ie(() => !t && !r ? null : Sr(t, c, {
    withRelative: !0,
    withDatePrefix: !0,
    fallback: r
  }), [t, r, c]);
  return /* @__PURE__ */ a("div", { className: z("relative space-y-3", s), ...l, children: [
    !e && o && /* @__PURE__ */ a("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-lg bg-ha-card-subtle/90 border border-ha-border text-xs text-ha-muted select-none animate-in fade-in-50 duration-150", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ a(oo, { className: "h-4 w-4 text-amber-400 shrink-0" }),
        /* @__PURE__ */ a("span", { className: "font-sans leading-relaxed", children: n })
      ] }),
      m && /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 text-ha-muted shrink-0 font-mono text-[11px] bg-ha-card px-2.5 py-1 rounded-md border border-ha-border/70 self-start sm:self-auto", children: [
        /* @__PURE__ */ a(Tn, { className: "h-3 w-3 text-amber-400 shrink-0" }),
        /* @__PURE__ */ a("span", { children: [
          "Last seen: ",
          m
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a(
      "div",
      {
        "data-device-offline": !e,
        className: z("transition-all duration-200", !e && "cursor-not-allowed"),
        children: i
      }
    )
  ] });
}, Nt = Ge({}), yo = ({ open: e, onOpenChange: t, children: r }) => /* @__PURE__ */ a(Nt.Provider, { value: { open: e, onOpenChange: t }, children: r }), Or = K(({ className: e, ...t }, r) => {
  const { onOpenChange: o } = ee(Nt);
  return /* @__PURE__ */ a(
    "div",
    {
      ref: r,
      onClick: () => o?.(!1),
      className: z(
        "fixed inset-0 z-50 bg-black/80 backdrop-blur-xs transition-opacity animate-in fade-in duration-150",
        e
      ),
      ...t
    }
  );
});
Or.displayName = "DialogOverlay";
const wo = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
  full: "max-w-6xl"
}, Ur = K(({ className: e, children: t, size: r = "md", overlayClassName: o, ...n }, s) => {
  const { open: i, onOpenChange: l } = ee(Nt), c = Wa();
  if (G(() => {
    if (!i) return;
    const d = (p) => {
      p.key === "Escape" && l?.(!1);
    };
    return window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d);
  }, [i, l]), !i) return null;
  const m = /* @__PURE__ */ a(
    "div",
    {
      className: z(
        "fixed inset-0 z-50 overflow-y-auto overscroll-contain p-2 sm:p-4 md:p-6 flex min-h-full items-center justify-center",
        o
      ),
      children: [
        /* @__PURE__ */ a(Or, {}),
        /* @__PURE__ */ a(
          "div",
          {
            ref: s,
            role: "dialog",
            "aria-modal": "true",
            className: z(
              "relative z-50 flex flex-col w-full my-auto min-h-0",
              // Responsive max height preventing off-screen overflow on mobile
              "max-h-[calc(100vh-1.5rem)] max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100vh-3rem)] sm:max-h-[calc(100dvh-3rem)]",
              // Size tiers
              wo[r],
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
              t,
              /* @__PURE__ */ a(
                "button",
                {
                  type: "button",
                  onClick: () => l?.(!1),
                  "aria-label": "Close dialog",
                  className: "absolute right-3 top-3 sm:right-4 sm:top-4 z-10 rounded-lg p-1.5 text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle transition-colors focus:outline-none focus:ring-1 focus:ring-ha-primary",
                  children: [
                    /* @__PURE__ */ a(Vr, { className: "h-4 w-4" }),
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
  return c ? fr(m, c) : m;
});
Ur.displayName = "DialogContent";
const Ir = ({
  className: e,
  ...t
}) => /* @__PURE__ */ a(
  "div",
  {
    className: z(
      "flex-1 min-h-0 overflow-y-auto overscroll-contain pr-1 -mr-1",
      e
    ),
    ...t
  }
);
Ir.displayName = "DialogBody";
const qr = ({
  className: e,
  ...t
}) => /* @__PURE__ */ a(
  "div",
  {
    className: z(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      e
    ),
    ...t
  }
);
qr.displayName = "DialogHeader";
const Wr = ({
  className: e,
  ...t
}) => /* @__PURE__ */ a(
  "div",
  {
    className: z(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      e
    ),
    ...t
  }
);
Wr.displayName = "DialogFooter";
const Kr = K(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "h2",
  {
    ref: r,
    className: z(
      "text-lg font-semibold leading-none tracking-tight text-foreground",
      e
    ),
    ...t
  }
));
Kr.displayName = "DialogTitle";
const Gr = K(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "p",
  {
    ref: r,
    className: z("text-sm text-muted-foreground", e),
    ...t
  }
));
Gr.displayName = "DialogDescription";
const Ct = ({
  open: e,
  onOpenChange: t,
  size: r = "md",
  title: o,
  subtitle: n,
  icon: s,
  iconClassName: i,
  badge: l,
  headerActions: c,
  footer: m,
  children: d,
  className: p,
  bodyClassName: b
}) => /* @__PURE__ */ a(yo, { open: e, onOpenChange: t, children: /* @__PURE__ */ a(Ur, { size: r, className: z("overflow-hidden", p), children: [
  (o || s || n || c) && /* @__PURE__ */ a(qr, { className: "border-b border-ha-border pb-3 sm:pb-4 text-left", children: /* @__PURE__ */ a("div", { className: "flex flex-wrap items-start justify-between gap-3 pr-8", children: [
    /* @__PURE__ */ a("div", { className: "flex items-start gap-2.5 sm:gap-3 min-w-0", children: [
      s && /* @__PURE__ */ a(
        "div",
        {
          className: z(
            "h-9 w-9 sm:h-10 sm:w-10 rounded-xl shrink-0 flex items-center justify-center border border-ha-border bg-ha-card-subtle text-ha-primary",
            i
          ),
          children: s
        }
      ),
      /* @__PURE__ */ a("div", { className: "min-w-0 space-y-0.5", children: [
        o && /* @__PURE__ */ a(Kr, { className: "text-sm sm:text-base font-semibold text-ha-text flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ a("span", { children: o }),
          l
        ] }),
        n && /* @__PURE__ */ a(Gr, { className: "text-xs text-ha-muted leading-relaxed line-clamp-2 sm:line-clamp-none", children: n })
      ] })
    ] }),
    c && /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 shrink-0 self-center", children: c })
  ] }) }),
  d && /* @__PURE__ */ a(Ir, { className: z("py-1", b), children: d }),
  m && /* @__PURE__ */ a(Wr, { className: "pt-2 sm:pt-3 border-t border-ha-border", children: m })
] }) }), ko = ({
  node: e
}) => {
  const t = $r(e), { voltage: r, bus: o, silicon: n, network: s, hasAlert: i, alertMessages: l } = t, { hasUpdate: c, targetVersion: m } = vt(e), d = e.installed_version ? e.installed_version.startsWith("v") ? e.installed_version : `v${e.installed_version}` : "v1.0.0", p = it(e.brand), b = e.advanced_telemetry?.driver_lib || (e.is_online !== !1 ? "Awaiting Telemetry..." : "Offline"), u = W.useMemo(() => e.advanced_telemetry?.commit && e.advanced_telemetry.commit !== "unknown" ? String(e.advanced_telemetry.commit).slice(0, 7) : e.advanced_telemetry?.git_commit && e.advanced_telemetry.git_commit !== "unknown" ? String(e.advanced_telemetry.git_commit).slice(0, 7) : e.latest_release_info?.tag ? e.latest_release_info.tag : e.mac_suffix ? `#${e.mac_suffix}` : "—", [e]);
  return /* @__PURE__ */ a("div", { className: "space-y-4", children: [
    i && /* @__PURE__ */ a(
      Br,
      {
        variant: "error",
        icon: /* @__PURE__ */ a(Se, { className: "h-4 w-4 text-rose-400" }),
        title: "Hardware Diagnostics Alert:",
        description: /* @__PURE__ */ a("div", { className: "flex flex-wrap gap-x-4 gap-y-1", children: l.map((f, _) => /* @__PURE__ */ a("span", { children: [
          "• ",
          f
        ] }, _)) })
      }
    ),
    /* @__PURE__ */ a("div", { children: [
      /* @__PURE__ */ a(
        Ue,
        {
          icon: /* @__PURE__ */ a(Oe, { className: "h-3.5 w-3.5 text-sky-400" }),
          title: "Hardware & Firmware Identity"
        }
      ),
      /* @__PURE__ */ a("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-3", children: [
        /* @__PURE__ */ a(
          le,
          {
            icon: /* @__PURE__ */ a(Ze, { className: "h-3.5 w-3.5 text-sky-400" }),
            label: "HVAC Firmware Engine",
            badge: /* @__PURE__ */ a("span", { className: "font-mono text-[11px] uppercase font-semibold px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/25", children: e.brand }),
            value: /* @__PURE__ */ a("span", { className: "font-bold", children: p }),
            subValue: /* @__PURE__ */ a("span", { children: [
              "Driver:",
              " ",
              /* @__PURE__ */ a(
                "span",
                {
                  className: e.advanced_telemetry?.driver_lib ? "text-sky-300 font-medium" : "text-ha-muted",
                  children: b
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ a(
          le,
          {
            icon: /* @__PURE__ */ a(Bn, { className: "h-3.5 w-3.5 text-purple-400" }),
            label: "OpenHVAC Firmware",
            badge: /* @__PURE__ */ a("span", { className: "font-mono text-[11px] px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20 font-medium", children: e.latest_release_info?.is_prerelease ? "Pre-release" : "Release" }),
            value: /* @__PURE__ */ a("div", { className: "flex items-baseline gap-1.5", children: [
              /* @__PURE__ */ a("span", { className: "font-bold", children: d }),
              c && /* @__PURE__ */ a("span", { className: "text-[11px] font-sans font-medium text-amber-400", children: [
                "(Update: ",
                m,
                ")"
              ] })
            ] }),
            subValue: /* @__PURE__ */ a("span", { children: [
              "Commit: ",
              /* @__PURE__ */ a("span", { className: "text-ha-text font-medium", children: u })
            ] })
          }
        ),
        /* @__PURE__ */ a(
          le,
          {
            icon: /* @__PURE__ */ a(je, { className: "h-3.5 w-3.5 text-emerald-400" }),
            label: "PCB Revision",
            badge: /* @__PURE__ */ a("span", { className: "font-mono text-[11px] px-2 py-0.5 rounded bg-ha-card-subtle text-ha-text border border-ha-border font-medium", children: e.board_rev || "Rev 1.0" }),
            value: e.model || "OpenHVAC Controller",
            subValue: /* @__PURE__ */ a("span", { children: [
              "MAC: ",
              /* @__PURE__ */ a("span", { className: "text-ha-text font-medium", children: e.mac }),
              n.dieTemp && /* @__PURE__ */ a(D, { children: [
                " • ",
                /* @__PURE__ */ a("span", { className: "text-ha-text font-medium", children: n.dieTemp })
              ] })
            ] })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ a("div", { children: [
      /* @__PURE__ */ a(
        Ue,
        {
          icon: /* @__PURE__ */ a(be, { className: "h-3.5 w-3.5 text-sky-400" }),
          title: "Pre-Flight System & Safety Readiness"
        }
      ),
      /* @__PURE__ */ a("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3", children: [
        /* @__PURE__ */ a(
          le,
          {
            icon: /* @__PURE__ */ a(
              kt,
              {
                className: `h-3.5 w-3.5 ${r.isFault ? "text-rose-400" : "text-emerald-400"}`
              }
            ),
            label: "3V3 Rail Voltage",
            value: /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ a("span", { children: r.raw }),
              e.is_online !== !1 && r.health.label !== "Offline" && /* @__PURE__ */ a(
                "span",
                {
                  className: `text-[11px] px-1.5 py-0.5 rounded font-sans font-medium ${r.isFault ? "bg-rose-500/20 text-rose-300" : "bg-emerald-500/10 text-emerald-400"}`,
                  children: r.health.label
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ a(
          le,
          {
            icon: /* @__PURE__ */ a(io, { className: `h-3.5 w-3.5 ${s.wifiSignal.color}` }),
            label: "Wi-Fi & LAN",
            badge: s.isWifiFallback ? /* @__PURE__ */ a(Er, { source: "entity" }) : void 0,
            value: /* @__PURE__ */ a("span", { className: s.wifiSignal.color, children: s.wifiSignal.label }),
            subValue: `${s.host}:${s.port}`
          }
        ),
        /* @__PURE__ */ a(
          le,
          {
            icon: /* @__PURE__ */ a(je, { className: "h-3.5 w-3.5 text-sky-400" }),
            label: "Boot Partition",
            value: /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ a("span", { className: "text-sky-400", children: n.activeSlot }),
              e.flash_status === "verifying" && /* @__PURE__ */ a("span", { className: "text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/25 animate-pulse", children: "TRIAL" })
            ] }),
            subValue: `Target: ${n.activeSlot === "ota_0" ? "ota_1" : "ota_0"}`
          }
        ),
        /* @__PURE__ */ a(
          le,
          {
            icon: /* @__PURE__ */ a(
              yn,
              {
                className: `h-3.5 w-3.5 ${o.isHealthy ? "text-emerald-400" : "text-ha-muted"}`
              }
            ),
            label: "HVAC Bus Cable",
            value: o.cableDisconnected ? /* @__PURE__ */ a("span", { className: "text-rose-400", children: "Disconnected" }) : o.polarityReversed ? /* @__PURE__ */ a("span", { className: "text-amber-400", children: "Inverted" }) : o.isHealthy ? /* @__PURE__ */ a("span", { className: "text-emerald-400 flex items-center gap-1 font-sans", children: [
              /* @__PURE__ */ a(Oe, { className: "h-3.5 w-3.5" }),
              "Active"
            ] }) : /* @__PURE__ */ a("span", { className: "text-ha-muted font-normal", children: "Offline" }),
            subValue: s.uptime
          }
        )
      ] })
    ] })
  ] });
}, No = Fr(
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
    variant: t,
    size: r,
    isLoading: o = !1,
    loadingText: n,
    leftIcon: s,
    rightIcon: i,
    children: l,
    disabled: c,
    ...m
  }, d) => /* @__PURE__ */ a(
    "button",
    {
      ref: d,
      disabled: c || o,
      "aria-busy": o,
      className: z(No({ variant: t, size: r, className: e })),
      ...m,
      children: o ? /* @__PURE__ */ a(D, { children: [
        /* @__PURE__ */ a(ue, { className: "h-3.5 w-3.5 animate-spin shrink-0 mr-1.5" }),
        /* @__PURE__ */ a("span", { children: n || l })
      ] }) : /* @__PURE__ */ a(D, { children: [
        s && /* @__PURE__ */ a("span", { className: "mr-1.5 shrink-0 inline-flex items-center", children: s }),
        l,
        i && /* @__PURE__ */ a("span", { className: "ml-1.5 shrink-0 inline-flex items-center", children: i })
      ] })
    }
  )
);
B.displayName = "Button";
const Ae = Ge({
  open: !1,
  setOpen: () => {
  }
}), Zr = ({ value: e, onValueChange: t, disabled: r, children: o }) => {
  const [n, s] = I(!1);
  return /* @__PURE__ */ a(
    Ae.Provider,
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
}, Qr = ({ placeholder: e, children: t }) => {
  const { value: r } = ee(Ae);
  return /* @__PURE__ */ a("span", { className: "truncate block font-medium", children: t || r || e || "Select option..." });
}, St = K(({ className: e, children: t, ...r }, o) => {
  const { open: n, setOpen: s, disabled: i } = ee(Ae);
  return /* @__PURE__ */ a(
    "button",
    {
      ref: o,
      type: "button",
      disabled: i,
      onClick: () => !i && s(!n),
      className: z(
        "flex h-10 w-full items-center justify-between rounded-lg border border-ha-border bg-ha-card px-3.5 py-2 text-sm text-ha-text shadow-sm placeholder:text-ha-muted/60 focus:outline-none focus:ring-1 focus:ring-sky-500 disabled:cursor-not-allowed disabled:opacity-50",
        e
      ),
      ...r,
      children: [
        /* @__PURE__ */ a("div", { className: "flex-1 text-left truncate", children: t }),
        /* @__PURE__ */ a(
          yt,
          {
            className: z(
              "h-4 w-4 opacity-60 ml-2 shrink-0 transition-transform duration-150",
              n && "rotate-180"
            )
          }
        )
      ]
    }
  );
});
St.displayName = "SelectTrigger";
const $t = K(({ className: e, children: t, ...r }, o) => {
  const { open: n, setOpen: s } = ee(Ae), i = _e(null);
  return G(() => {
    if (!n) return;
    const l = (m) => {
      const d = m.composedPath();
      if (i.current && !d.includes(i.current)) {
        const p = i.current.parentElement;
        (!p || !d.includes(p)) && s(!1);
      }
    }, c = (m) => {
      m.key === "Escape" && s(!1);
    };
    return window.addEventListener("pointerdown", l), window.addEventListener("keydown", c), () => {
      window.removeEventListener("pointerdown", l), window.removeEventListener("keydown", c);
    };
  }, [n, s]), n ? /* @__PURE__ */ a(
    "div",
    {
      ref: (l) => {
        i.current = l, typeof o == "function" ? o(l) : o && (o.current = l);
      },
      className: z(
        "absolute top-full left-0 mt-1.5 z-50 w-full min-w-[8rem] max-h-64 overflow-y-auto rounded-lg border border-ha-border bg-ha-card text-ha-text shadow-2xl p-1.5 animate-in fade-in zoom-in-95 duration-100",
        e
      ),
      ...r,
      children: t
    }
  ) : null;
});
$t.displayName = "SelectContent";
const Co = K(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "div",
  {
    ref: r,
    className: z(
      "px-3 py-1.5 text-xs font-semibold text-ha-muted",
      e
    ),
    ...t
  }
));
Co.displayName = "SelectLabel";
const Ie = K(({ className: e, children: t, value: r, ...o }, n) => {
  const { value: s, onValueChange: i, setOpen: l } = ee(Ae), c = s === r;
  return /* @__PURE__ */ a(
    "div",
    {
      ref: n,
      role: "option",
      "aria-selected": c,
      onClick: () => {
        i?.(r), l(!1);
      },
      className: z(
        "relative flex w-full cursor-pointer select-none items-center rounded-md py-2 pl-3 pr-8 text-sm outline-none hover:bg-ha-card-subtle hover:text-ha-text transition-colors",
        c && "bg-ha-card-subtle text-ha-primary font-semibold",
        e
      ),
      ...o,
      children: [
        /* @__PURE__ */ a("span", { className: "truncate", children: t }),
        c && /* @__PURE__ */ a("span", { className: "absolute right-2.5 flex h-4 w-4 items-center justify-center", children: /* @__PURE__ */ a(Ne, { className: "h-4 w-4 text-sky-400" }) })
      ]
    }
  );
});
Ie.displayName = "SelectItem";
const So = K(({ className: e, ...t }, r) => /* @__PURE__ */ a(
  "div",
  {
    ref: r,
    className: z("-mx-1 my-1 h-px bg-ha-border", e),
    ...t
  }
));
So.displayName = "SelectSeparator";
const $o = ({
  selectedBrand: e,
  availableBrands: t,
  brandDescriptorsMap: r = {},
  disabled: o = !1,
  onBrandChange: n
}) => {
  const s = W.useMemo(() => {
    const l = t.length > 0 ? t : [e];
    return Array.from(new Set(l));
  }, [t, e]), i = r[e.toLowerCase()] || it(e);
  return /* @__PURE__ */ a("div", { children: [
    /* @__PURE__ */ a("label", { className: "text-xs font-semibold text-ha-muted mb-1.5 block", children: "HVAC Protocol Engine" }),
    /* @__PURE__ */ a(
      Zr,
      {
        value: e,
        disabled: o,
        onValueChange: n,
        children: [
          /* @__PURE__ */ a(St, { children: /* @__PURE__ */ a(Qr, { placeholder: "Select HVAC brand", children: i }) }),
          /* @__PURE__ */ a($t, { children: s.map((l) => /* @__PURE__ */ a(Ie, { value: l, children: r[l.toLowerCase()] || it(l) }, l)) })
        ]
      }
    )
  ] });
}, Ao = ({
  selectedVersion: e,
  versionOptions: t,
  latestVersion: r,
  disabled: o = !1,
  onVersionChange: n,
  onViewChangelog: s
}) => {
  const i = t.length > 0, { stableVersions: l, prereleaseVersions: c } = W.useMemo(() => {
    const u = [], f = [];
    return t.forEach((_) => {
      (_.includes("/") ? _.split("/").pop() : _).includes("-") ? f.push(_) : u.push(_);
    }), { stableVersions: u, prereleaseVersions: f };
  }, [t]), m = e && t.includes(e) ? e : i ? t[0] : "", d = m.includes("/") ? m.split("/").pop() : m, p = d.includes("-");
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
            /* @__PURE__ */ a(Ce, { className: "h-3 w-3" }),
            /* @__PURE__ */ a("span", { children: "Changelog" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ a(
      Zr,
      {
        value: i ? m : "",
        disabled: o || !i,
        onValueChange: n,
        children: [
          /* @__PURE__ */ a(St, { className: i ? "" : "opacity-60 bg-ha-bg/40", children: /* @__PURE__ */ a(Qr, { placeholder: "No release on Git", children: i && d ? /* @__PURE__ */ a("span", { children: [
            d,
            " ",
            p ? "(Pre-release)" : ""
          ] }) : /* @__PURE__ */ a("span", { className: "text-ha-muted/50 italic font-normal", children: "No release available on Git" }) }) }),
          /* @__PURE__ */ a($t, { children: i ? /* @__PURE__ */ a(D, { children: [
            l.length === 0 ? /* @__PURE__ */ a("div", { className: "px-2.5 py-1.5 text-[11px] text-ha-muted/50 font-mono italic border-b border-ha-border/40", children: "No major release yet" }) : l.map((u) => {
              const f = u.includes("/") ? u.split("/").pop() : u;
              return /* @__PURE__ */ a(Ie, { value: u, children: [
                /* @__PURE__ */ a("span", { className: "font-mono", children: f }),
                /* @__PURE__ */ a("span", { className: "text-xs text-ha-muted ml-2 font-normal", children: "(Stable)" }),
                (u === r || f === r) && /* @__PURE__ */ a("span", { className: "ml-1.5 text-[11px] text-emerald-400 font-semibold font-sans", children: "(Latest)" })
              ] }, u);
            }),
            c.length > 0 && /* @__PURE__ */ a(D, { children: [
              /* @__PURE__ */ a("div", { className: "px-2.5 pt-2 pb-1 text-[10px] font-semibold text-fuchsia-400 uppercase tracking-wider font-mono", children: "Pre-releases" }),
              c.map((u) => {
                const f = u.includes("/") ? u.split("/").pop() : u;
                return /* @__PURE__ */ a(Ie, { value: u, children: [
                  /* @__PURE__ */ a("span", { className: "font-mono text-fuchsia-300", children: f }),
                  /* @__PURE__ */ a("span", { className: "text-xs text-fuchsia-400/80 ml-2 font-normal", children: "(Pre-release)" }),
                  (u === r || f === r) && /* @__PURE__ */ a("span", { className: "ml-1.5 text-[11px] text-emerald-400 font-semibold font-sans", children: "(Latest)" })
                ] }, u);
              })
            ] })
          ] }) : /* @__PURE__ */ a("div", { className: "p-3 text-center text-xs text-ha-muted/60 italic font-mono", children: "No firmware release published on Git yet" }) })
        ]
      }
    )
  ] });
}, Yr = K(
  ({ className: e, value: t = 0, ...r }, o) => /* @__PURE__ */ a(
    "div",
    {
      ref: o,
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": t,
      className: z(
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
Yr.displayName = "Progress";
const Mo = ({
  isOnline: e,
  isFlashing: t,
  isSubmitting: r,
  hasReleases: o,
  isIdentical: n,
  progress: s,
  statusMessage: i,
  buttonLabel: l,
  selectedVersion: c,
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
      /* @__PURE__ */ a(Yr, { value: s, className: "h-2.5" })
    ] });
  const d = c ? c.split("/").pop() : "", p = l || (e ? r ? "Initiating OTA..." : o ? n ? "Re-flash Selected Firmware" : d ? `Flash Firmware (${d})` : "Flash Differential Firmware" : "No Release Available" : "Device Offline");
  return /* @__PURE__ */ a("div", { className: "space-y-2 pt-1", children: [
    /* @__PURE__ */ a("div", { className: "flex items-center gap-3", children: /* @__PURE__ */ a(
      B,
      {
        size: "sm",
        onClick: m,
        disabled: !e || r || !o,
        className: "h-10 px-4 text-sm font-medium flex items-center gap-2 bg-sky-600 hover:bg-sky-500 text-white shadow-sm transition-all",
        children: [
          /* @__PURE__ */ a(Pn, { className: "h-4 w-4" }),
          /* @__PURE__ */ a("span", { children: p })
        ]
      }
    ) }),
    !o && /* @__PURE__ */ a("p", { className: "text-xs text-ha-muted/60 flex items-center gap-1.5 italic font-sans pt-0.5", children: [
      /* @__PURE__ */ a(Tr, { className: "h-3.5 w-3.5 text-ha-muted/50 shrink-0" }),
      /* @__PURE__ */ a("span", { children: "No compiled firmware binaries have been published on GitHub for this brand yet." })
    ] })
  ] });
}, Fo = ({
  isPrerelease: e,
  errorMessage: t,
  onViewChangelog: r
}) => t ? /* @__PURE__ */ a("div", { className: "p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-center gap-2", children: [
  /* @__PURE__ */ a(Tr, { className: "h-4 w-4 shrink-0 text-rose-400" }),
  /* @__PURE__ */ a("span", { children: t })
] }) : e ? /* @__PURE__ */ a("div", { className: "p-2.5 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/25 text-fuchsia-300 text-xs flex flex-wrap items-center justify-between gap-2 font-sans", children: [
  /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ a(Se, { className: "h-3.5 w-3.5 shrink-0 text-fuchsia-400" }),
    /* @__PURE__ */ a("span", { children: "Experimental pre-release build. Active telemetry guards and dual-partition OTA rollback protection enabled." })
  ] }),
  r && /* @__PURE__ */ a(
    "button",
    {
      type: "button",
      onClick: r,
      className: "inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 font-medium underline underline-offset-2 shrink-0 cursor-pointer",
      children: [
        /* @__PURE__ */ a(Ce, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ a("span", { children: "View Changelog" })
      ]
    }
  )
] }) : null, Lo = ({
  currentBrand: e,
  currentVersion: t,
  latestVersion: r,
  availableBrands: o,
  availableBrandDescriptors: n,
  availableVersions: s,
  brandAvailableVersions: i,
  isOnline: l,
  isFlashing: c,
  progress: m,
  statusMessage: d,
  selectedBrand: p,
  selectedVersion: b,
  isSubmitting: u,
  errorMessage: f,
  onBrandChange: _,
  onVersionChange: x,
  onFlash: N,
  onViewChangelog: h,
  buttonLabel: y,
  compact: S = !1
}) => {
  const g = p.toLowerCase() === e.toLowerCase() && b.toLowerCase() === t.toLowerCase(), L = W.useMemo(() => {
    const k = {};
    return n?.forEach((M) => {
      k[M.key.toLowerCase()] = M.label;
    }), k;
  }, [n]), V = W.useMemo(() => {
    const k = p.toLowerCase();
    return i && Array.isArray(i[k]) ? i[k] : k === e.toLowerCase() ? s || [] : [];
  }, [i, p, e, s]), R = V.length > 0, O = b ? b.includes("-") : !1;
  return W.useEffect(() => {
    R ? (!b || !V.includes(b)) && x(V[0]) : b && x("");
  }, [R, V, b, x]), /* @__PURE__ */ a("div", { className: "space-y-3.5 font-sans", children: [
    !S && /* @__PURE__ */ a(
      Ue,
      {
        icon: /* @__PURE__ */ a(Ze, { className: "h-4 w-4 text-sky-400" }),
        title: "Firmware Lifecycle & Differential Flashing",
        className: "mb-1.5"
      }
    ),
    /* @__PURE__ */ a("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
      /* @__PURE__ */ a(
        $o,
        {
          selectedBrand: p,
          availableBrands: o,
          brandDescriptorsMap: L,
          disabled: c || u,
          onBrandChange: _
        }
      ),
      /* @__PURE__ */ a(
        Ao,
        {
          selectedVersion: b,
          versionOptions: V,
          latestVersion: r,
          disabled: c || u,
          onVersionChange: x,
          onViewChangelog: h
        }
      )
    ] }),
    /* @__PURE__ */ a(
      Fo,
      {
        isPrerelease: O,
        errorMessage: f,
        onViewChangelog: h && b ? () => h(b) : void 0
      }
    ),
    /* @__PURE__ */ a(
      Mo,
      {
        isOnline: l,
        isFlashing: c,
        isSubmitting: u,
        hasReleases: R,
        isIdentical: g,
        progress: m,
        statusMessage: d,
        buttonLabel: y,
        selectedVersion: b,
        onFlash: N
      }
    )
  ] });
}, Xr = Lo, To = () => {
  const e = w((y) => y.fleetSummary), t = w((y) => y.fleetNodes), r = w((y) => y.isRefreshing), o = w((y) => y.refreshFleet), n = w((y) => y.setActiveModal), s = w((y) => y.batchFlash);
  e?.brand_versions;
  const i = Object.keys(e?.brands || {}), l = i.length === 1, c = l ? i[0] : null, d = !!w((y) => y.mockAllUpdatesAvailable), p = !!(e?.has_stable_release || e?.latest_stable_version || t.some((y) => !!y.latest_stable_version) || d), b = e?.latest_stable_version || t.find((y) => !!y.latest_stable_version)?.latest_stable_version || (d ? "v1.0.0" : null), u = b ? b.includes("/") ? b.split("/").pop() : b : null, f = p || d ? t.filter(
    (y) => d || !!y.latest_stable_version && xt(y.installed_version, y.latest_stable_version)
  ) : [], _ = f.length, x = p && t.length > 0 && _ === 0, N = Array.from(
    new Set(f.map((y) => y.brand.toUpperCase()))
  ), h = () => {
    const S = t[0] || {
      entry_id: "fleet_latest",
      node_id: "fleet_latest",
      name: "OpenHVAC Fleet",
      installed_version: u || "Initial",
      latest_version: u || "Initial",
      brand: c || "mitsubishi"
    };
    n("changelog", S);
  };
  return /* @__PURE__ */ a(
    $e,
    {
      variant: _ > 0 ? "warning" : "default",
      padding: "default",
      className: "transition-all duration-200",
      children: /* @__PURE__ */ a("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4", children: [
        /* @__PURE__ */ a("div", { className: "flex items-start sm:items-center gap-3 sm:gap-3.5 min-w-0", children: [
          /* @__PURE__ */ a(
            "div",
            {
              className: `h-9 w-9 sm:h-11 sm:w-11 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 border ${_ > 0 ? "bg-amber-500/15 border-amber-500/30 text-amber-400" : p ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : "bg-ha-card-subtle border-ha-border text-ha-muted"}`,
              children: _ > 0 ? /* @__PURE__ */ a(An, { className: "h-5 w-5 sm:h-6 sm:w-6" }) : /* @__PURE__ */ a(lt, { className: "h-5 w-5 sm:h-6 sm:w-6" })
            }
          ),
          /* @__PURE__ */ a("div", { className: "min-w-0", children: [
            /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2", children: [
              /* @__PURE__ */ a("h2", { className: "text-sm sm:text-base font-bold text-ha-text tracking-tight flex items-center gap-1.5 sm:gap-2", children: [
                /* @__PURE__ */ a("span", { children: "Fleet Firmware" }),
                p && u ? l && c && /* @__PURE__ */ a("span", { className: "font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-400 border border-sky-500/30 font-medium", children: [
                  c.toUpperCase(),
                  " • ",
                  u
                ] }) : /* @__PURE__ */ a("span", { className: "font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full bg-ha-card-subtle text-ha-muted border border-ha-border font-medium", children: "No Stable Release" })
              ] }),
              p ? /* @__PURE__ */ a("span", { className: "font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full border font-medium bg-ha-card-subtle text-ha-text border-ha-border", children: "Stable Channel" }) : /* @__PURE__ */ a("span", { className: "font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full border font-medium bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30", children: "Pre-release Testing" }),
              _ > 0 ? /* @__PURE__ */ a("span", { className: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/30", children: [
                /* @__PURE__ */ a(Se, { className: "h-3 w-3" }),
                /* @__PURE__ */ a("span", { children: [
                  _,
                  " ",
                  _ === 1 ? "Node" : "Nodes",
                  " Outdated"
                ] })
              ] }) : p && x ? /* @__PURE__ */ a("span", { className: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30", children: [
                /* @__PURE__ */ a(lt, { className: "h-3 w-3" }),
                /* @__PURE__ */ a("span", { children: "All Up to Date" })
              ] }) : /* @__PURE__ */ a("span", { className: "hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-ha-card-subtle text-ha-muted border border-ha-border", children: "No Major Release Yet" })
            ] }),
            /* @__PURE__ */ a("p", { className: "text-xs sm:text-sm text-ha-muted mt-1 leading-relaxed", children: _ > 0 ? /* @__PURE__ */ a("span", { children: [
              "Differential OTA update ready for",
              " ",
              /* @__PURE__ */ a("strong", { className: "text-ha-text font-semibold", children: N.join(", ") }),
              ". Controllers can be updated over LAN without losing calibration."
            ] }) : p ? /* @__PURE__ */ a("span", { children: "Your OpenHVAC controllers are running the verified stable release with active telemetry guards." }) : /* @__PURE__ */ a("span", { children: "No production stable release on GitHub yet. Individual controllers can be tested with pre-release builds below." }) })
          ] })
        ] }),
        /* @__PURE__ */ a("div", { className: "grid grid-cols-2 gap-2 w-full sm:w-auto sm:flex sm:items-center sm:gap-2.5 shrink-0 pt-1 sm:pt-0", children: [
          /* @__PURE__ */ a(
            B,
            {
              variant: "outline",
              size: "sm",
              onClick: h,
              className: "h-9 px-3 sm:px-3.5 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
              children: [
                /* @__PURE__ */ a(Ce, { className: "h-4 w-4 text-sky-400 shrink-0" }),
                /* @__PURE__ */ a("span", { className: "truncate", children: "Changelog" })
              ]
            }
          ),
          /* @__PURE__ */ a(
            B,
            {
              variant: "outline",
              size: "sm",
              disabled: r,
              onClick: () => o(),
              className: "h-9 px-3 sm:px-3.5 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
              children: [
                /* @__PURE__ */ a(
                  Pr,
                  {
                    className: `h-4 w-4 text-sky-400 shrink-0 ${r ? "animate-spin" : ""}`
                  }
                ),
                /* @__PURE__ */ a("span", { className: "truncate", children: r ? "Checking..." : "Check Updates" })
              ]
            }
          ),
          _ > 0 && u && /* @__PURE__ */ a(
            B,
            {
              size: "sm",
              onClick: () => s(u),
              className: "col-span-2 sm:col-span-1 h-9 px-4 text-xs sm:text-sm bg-amber-600 hover:bg-amber-500 text-white font-medium flex items-center justify-center gap-2 shadow-sm transition-colors",
              children: [
                /* @__PURE__ */ a(wt, { className: "h-4 w-4 shrink-0" }),
                /* @__PURE__ */ a("span", { children: [
                  "Update Fleet (",
                  _,
                  ")"
                ] })
              ]
            }
          )
        ] })
      ] })
    }
  );
}, Jr = ({
  node: e,
  onClose: t
}) => {
  const [r, o] = I(!1), n = e.advanced_telemetry || {}, s = Object.values(e.diagnostics || {}), l = s.find(
    (h) => h.entity_id.includes("internal_temp") || h.entity_id.includes("die_temp") || h.name?.toLowerCase().includes("internal temp") || h.device_class === "temperature" && h.name?.toLowerCase().includes("internal")
  )?.state, c = n.internal_temp_c === void 0 && l !== void 0 && l !== "nan", m = n.internal_temp_c !== void 0 ? `${Number(n.internal_temp_c).toFixed(1)} °C` : l && l !== "nan" && !isNaN(parseFloat(l)) ? `${parseFloat(l).toFixed(1)} °C` : "N/A", p = s.find(
    (h) => h.entity_id.includes("wifi_signal") || h.entity_id.includes("wifi")
  )?.state, b = n.wifi_rssi === void 0 && n.initial_rssi === void 0 && p !== void 0 && p !== "nan", u = n.wifi_rssi !== void 0 ? `${n.wifi_rssi} dBm` : n.initial_rssi !== void 0 ? `${n.initial_rssi} dBm` : p && p !== "nan" && !isNaN(parseInt(p, 10)) ? `${p} dBm` : "N/A", f = () => {
    const h = {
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
    navigator.clipboard.writeText(JSON.stringify(h, null, 2)), o(!0), setTimeout(() => o(!1), 2e3);
  }, _ = (h) => {
    if (h.telemetry_state === "off" || h.is_online === !1)
      return "0 Hz (Dormant Sleep)";
    if (typeof h.effective_interval_s == "number" && h.effective_interval_s > 0) {
      const y = h.is_focused ? "Focused" : "Background";
      return `${h.effective_interval_s.toFixed(1)}s (${y})`;
    }
    return h.telemetry_state === "real" ? "1.0s (Real-Time)" : h.telemetry_state === "eco" ? "5.0s (Eco Background)" : "Unknown";
  }, x = w((h) => h.hass), N = Sr(e.last_seen, x, {
    withDatePrefix: !1,
    fallback: e.last_seen_time || e.last_seen_formatted
  });
  return /* @__PURE__ */ a("div", { className: "rounded-2xl bg-ha-card/90 backdrop-blur-md border border-white/[0.06] text-ha-text text-xs p-4 sm:p-5 space-y-4 shadow-xl animate-in fade-in-50 duration-150 select-text", children: [
    /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/[0.05]", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ a("div", { className: "p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-xs shrink-0", children: /* @__PURE__ */ a(be, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ a("div", { className: "font-semibold text-sm text-ha-text tracking-tight", children: "Hardware & Fleet Telemetry Inspector" }),
          /* @__PURE__ */ a("div", { className: "text-[11px] text-ha-muted", children: "Live hardware calibration, timing cadences & protocol state engine" })
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ a(
          "span",
          {
            className: z(
              "px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border font-mono",
              e.telemetry_state === "real" ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30 animate-pulse" : e.telemetry_state === "eco" ? "bg-sky-500/15 text-sky-400 border-sky-500/30" : "bg-ha-card-subtle text-ha-muted border-white/[0.06]"
            ),
            children: [
              "STATE: ",
              e.telemetry_state?.toUpperCase() || "OFF"
            ]
          }
        ),
        /* @__PURE__ */ a(
          B,
          {
            variant: "outline",
            size: "sm",
            onClick: f,
            className: "h-7 px-2.5 text-xs bg-ha-card-subtle/80 border border-white/[0.08] text-ha-text hover:bg-white/[0.06] rounded-lg gap-1.5 transition",
            title: "Copy full telemetry JSON payload for bug reporting and support",
            children: [
              r ? /* @__PURE__ */ a(Ne, { className: "h-3.5 w-3.5 text-emerald-400" }) : /* @__PURE__ */ a(zr, { className: "h-3.5 w-3.5 text-ha-muted" }),
              /* @__PURE__ */ a("span", { children: r ? "Copied" : "Copy Payload" })
            ]
          }
        ),
        /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            onClick: t,
            className: "p-1.5 rounded-lg text-ha-muted hover:text-ha-text hover:bg-white/[0.06] transition",
            title: "Close Inspector",
            children: /* @__PURE__ */ a(Vr, { className: "h-4 w-4" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ a("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3", children: [
      /* @__PURE__ */ a("div", { className: "p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2", children: [
        /* @__PURE__ */ a("div", { className: "flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight", children: [
          /* @__PURE__ */ a("span", { className: "p-1 rounded-md bg-amber-500/10 text-amber-400 shrink-0", children: /* @__PURE__ */ a(be, { className: "h-3.5 w-3.5" }) }),
          /* @__PURE__ */ a("span", { children: "Cadence & Poller Engine" })
        ] }),
        /* @__PURE__ */ a("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ a(
            H,
            {
              label: "Telemetry State",
              value: e.telemetry_state || "off",
              status: e.telemetry_state === "real" ? "success" : e.telemetry_state === "eco" ? "info" : "muted"
            }
          ),
          /* @__PURE__ */ a(
            H,
            {
              label: "Effective Interval",
              value: _(e),
              status: "info"
            }
          ),
          /* @__PURE__ */ a(
            H,
            {
              label: "Verbose Debug Switch",
              value: e.is_verbose_debug ? "ACTIVE (ON)" : "INACTIVE (OFF)",
              status: e.is_verbose_debug ? "warning" : "muted"
            }
          ),
          /* @__PURE__ */ a(
            H,
            {
              label: "Presence State",
              value: e.presence_state || (e.is_online ? "online" : "offline"),
              status: e.is_online !== !1 ? "success" : "error"
            }
          ),
          /* @__PURE__ */ a(
            H,
            {
              label: "Last Telemetry Seen",
              value: N,
              status: "muted"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2", children: [
        /* @__PURE__ */ a("div", { className: "flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight", children: [
          /* @__PURE__ */ a("span", { className: "p-1 rounded-md bg-sky-500/10 text-sky-400 shrink-0", children: /* @__PURE__ */ a(Ze, { className: "h-3.5 w-3.5" }) }),
          /* @__PURE__ */ a("span", { children: "Factory Calibration & Silicon" })
        ] }),
        /* @__PURE__ */ a("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ a(
            H,
            {
              label: "Identity Source",
              value: n.identity_source || "Factory NVS",
              title: n.identity_source
            }
          ),
          /* @__PURE__ */ a(
            H,
            {
              label: "Hardware SKU",
              value: n.hw_sku || "OH-ESP32-R10"
            }
          ),
          /* @__PURE__ */ a(
            H,
            {
              label: "Mfg Batch / CRC",
              value: `${n.mfg_batch || "2026-W46"} (${n.identity_crc || "0x6732"})`
            }
          ),
          /* @__PURE__ */ a(
            H,
            {
              label: "Vref Cal / Divider",
              value: `${n.cal_vref ?? 1100} mV / ${n.adc_divider ?? "2.000"}`
            }
          ),
          /* @__PURE__ */ a(
            H,
            {
              label: "Hardware Rev",
              value: e.board_rev || "Rev 1.0"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2", children: [
        /* @__PURE__ */ a("div", { className: "flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight", children: [
          /* @__PURE__ */ a("span", { className: "p-1 rounded-md bg-emerald-500/10 text-emerald-400 shrink-0", children: /* @__PURE__ */ a(kt, { className: "h-3.5 w-3.5" }) }),
          /* @__PURE__ */ a("span", { children: "Power Rails & Transient Dips" })
        ] }),
        /* @__PURE__ */ a("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ a(
            H,
            {
              label: "Supply Rail",
              value: n.supply_voltage !== void 0 ? `${Number(n.supply_voltage).toFixed(2)} V` : "N/A",
              status: n.power_fault ? "error" : "normal"
            }
          ),
          /* @__PURE__ */ a(
            H,
            {
              label: "Cold Boot Voltage",
              value: n.cold_voltage !== void 0 ? `${Number(n.cold_voltage).toFixed(2)} V` : n.v_cold_mv != null ? `${(n.v_cold_mv / 1e3).toFixed(2)} V` : "N/A"
            }
          ),
          /* @__PURE__ */ a(
            H,
            {
              label: "Max RF Load Dip",
              value: n.voltage_dip_mv !== void 0 ? `${n.voltage_dip_mv} mV` : "N/A",
              status: Number(n.voltage_dip_mv || 0) > 300 ? "warning" : "normal"
            }
          ),
          /* @__PURE__ */ a(
            H,
            {
              label: "Power Fault Flag",
              value: n.power_fault ? "FAULT DETECTED" : "NOMINAL",
              status: n.power_fault ? "error" : "success"
            }
          ),
          /* @__PURE__ */ a(
            H,
            {
              label: "Brownouts Counter",
              value: n.brownouts ?? 0,
              status: Number(n.brownouts || 0) > 0 ? "error" : "normal"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2", children: [
        /* @__PURE__ */ a("div", { className: "flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight", children: [
          /* @__PURE__ */ a("span", { className: "p-1 rounded-md bg-purple-500/10 text-purple-400 shrink-0", children: /* @__PURE__ */ a(je, { className: "h-3.5 w-3.5" }) }),
          /* @__PURE__ */ a("span", { children: "ESP32 Heap & Watchdog" })
        ] }),
        /* @__PURE__ */ a("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ a(
            H,
            {
              label: "Free / Min Heap",
              value: `${n.free_heap_kb != null ? Number(n.free_heap_kb).toFixed(0) : "N/A"} KB / ${n.min_heap_kb != null ? Number(n.min_heap_kb).toFixed(0) : "N/A"} KB`
            }
          ),
          /* @__PURE__ */ a(
            H,
            {
              label: "Internal Die Temp",
              value: m,
              source: c ? "entity" : "telemetry",
              sourceTooltip: c ? "Fallback: Sourced from Home Assistant 60s periodic entity (not live RPC telemetry)" : void 0
            }
          ),
          /* @__PURE__ */ a(
            H,
            {
              label: "Active Partition",
              value: e.active_slot || n.active_slot || "ota_0",
              status: "warning"
            }
          ),
          /* @__PURE__ */ a(
            H,
            {
              label: "Boot Count",
              value: n.boot_count ?? 1
            }
          ),
          /* @__PURE__ */ a(
            H,
            {
              label: "Reset Reason",
              value: n.reset_reason || "Power On"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2", children: [
        /* @__PURE__ */ a("div", { className: "flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight", children: [
          /* @__PURE__ */ a("span", { className: "p-1 rounded-md bg-rose-500/10 text-rose-400 shrink-0", children: /* @__PURE__ */ a(qn, { className: "h-3.5 w-3.5" }) }),
          /* @__PURE__ */ a("span", { children: "HVAC Protocol & Bus Health" })
        ] }),
        /* @__PURE__ */ a("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ a(
            H,
            {
              label: "Cable Disconnected",
              value: n.cable_disconnected ? "DISCONNECTED" : "CONNECTED",
              status: n.cable_disconnected ? "error" : "success"
            }
          ),
          /* @__PURE__ */ a(
            H,
            {
              label: "Polarity Reversed",
              value: n.polarity_reversed ? "INVERTED" : "NORMAL",
              status: n.polarity_reversed ? "error" : "success"
            }
          ),
          /* @__PURE__ */ a(
            H,
            {
              label: "Framing / Parity Errs",
              value: `${n.framing_errors ?? 0} / ${n.parity_errors ?? 0}`,
              status: Number(n.framing_errors || 0) + Number(n.parity_errors || 0) > 0 ? "warning" : "normal"
            }
          ),
          /* @__PURE__ */ a(
            H,
            {
              label: "Profile Mismatch",
              value: n.profile_mismatch ? "MISMATCH" : "OK",
              status: n.profile_mismatch ? "error" : "normal"
            }
          ),
          /* @__PURE__ */ a(
            H,
            {
              label: "Driver Lib",
              value: n.driver_lib || "MitsubishiCN105",
              title: n.driver_lib
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2", children: [
        /* @__PURE__ */ a("div", { className: "flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight", children: [
          /* @__PURE__ */ a("span", { className: "p-1 rounded-md bg-teal-500/10 text-teal-400 shrink-0", children: /* @__PURE__ */ a(Oe, { className: "h-3.5 w-3.5" }) }),
          /* @__PURE__ */ a("span", { children: "Network & HA Bindings" })
        ] }),
        /* @__PURE__ */ a("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ a(
            H,
            {
              label: "Host IP / Port",
              value: `${e.host}:6053`
            }
          ),
          /* @__PURE__ */ a(
            H,
            {
              label: "OTA Stream Port",
              value: e.ota_port || 3232
            }
          ),
          /* @__PURE__ */ a(
            H,
            {
              label: "Wi-Fi RSSI",
              value: u,
              source: b ? "entity" : "telemetry",
              sourceTooltip: b ? "Fallback: Sourced from Home Assistant 60s periodic entity (not live RPC telemetry)" : void 0
            }
          ),
          /* @__PURE__ */ a(
            H,
            {
              label: "Config Entry ID",
              value: e.entry_id,
              title: e.entry_id,
              status: "muted"
            }
          ),
          /* @__PURE__ */ a(
            H,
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
}, zo = ({
  node: e,
  isExpanded: t,
  selectedBrand: r,
  selectedVersion: o,
  isSubmitting: n,
  errorMessage: s,
  onToggle: i,
  onBrandChange: l,
  onVersionChange: c,
  onFlash: m
}) => {
  const d = w((g) => g.setActiveModal), p = w((g) => g.cancelFlash), b = w((g) => g.dismissRollbackAlert), u = w((g) => g.focusNode), f = w((g) => g.probeNode), [_, x] = W.useState(!1);
  W.useEffect(() => {
    if (!_) return;
    const g = e.node_id || e.entry_id;
    return f(e.entry_id), u(g), () => {
      u(null);
    };
  }, [_, e.node_id, e.entry_id, u, f]);
  const N = $r(e), h = e.is_online !== !1, { hasUpdate: y } = vt(e), S = h && !!N.hasAlert;
  return /* @__PURE__ */ a(
    $e,
    {
      padding: "none",
      className: `mb-4 transition-all ${t ? "overflow-visible" : "overflow-hidden"}`,
      children: [
        /* @__PURE__ */ a(
          "div",
          {
            onClick: () => i(e.node_id),
            className: "flex items-center justify-between p-3.5 sm:p-4.5 cursor-pointer hover:bg-ha-card-subtle/50 transition-colors gap-2.5 sm:gap-3 select-none",
            children: [
              /* @__PURE__ */ a("div", { className: "flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1", children: [
                /* @__PURE__ */ a(
                  "div",
                  {
                    className: `p-1.5 sm:p-2 rounded-lg border transition-transform duration-200 shrink-0 ${t ? "bg-ha-card-subtle border-ha-border rotate-180" : "bg-ha-card border-ha-border"}`,
                    children: /* @__PURE__ */ a(yt, { className: "h-4 w-4 text-ha-muted" })
                  }
                ),
                /* @__PURE__ */ a(
                  Rr,
                  {
                    isOnline: h,
                    hasUpdate: y,
                    hasError: S
                  }
                ),
                /* @__PURE__ */ a("div", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ a("div", { className: "text-sm sm:text-base font-semibold text-ha-text truncate", children: e.name || "OpenHVAC" }),
                  /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-ha-muted mt-0.5 font-mono", children: [
                    /* @__PURE__ */ a("span", { className: "text-ha-text font-sans", children: e.area || "Unassigned" }),
                    /* @__PURE__ */ a("span", { children: "•" }),
                    /* @__PURE__ */ a("span", { className: "text-ha-muted", children: [
                      e.host,
                      !h && " (Offline)"
                    ] }),
                    e.serial_number && /* @__PURE__ */ a(D, { children: [
                      /* @__PURE__ */ a("span", { children: "•" }),
                      /* @__PURE__ */ a("span", { className: "text-ha-muted/80", children: [
                        "SN: ",
                        e.serial_number
                      ] })
                    ] })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 sm:gap-2 shrink-0", children: [
                e.ota_in_progress && /* @__PURE__ */ a(_o, { progress: e.ota_progress }),
                e.flash_status === "verifying" && !e.ota_in_progress && /* @__PURE__ */ a(
                  ke,
                  {
                    variant: "outline",
                    className: "bg-amber-500/10 text-amber-300 border-amber-500/30 text-[11px] font-medium animate-pulse hidden sm:inline-flex",
                    title: "ESP-IDF 30-second trial qualification window in progress",
                    children: "Trial Qualifying (~30s)"
                  }
                ),
                /* @__PURE__ */ a(mo, { isAuthentic: !0 }),
                /* @__PURE__ */ a(
                  "button",
                  {
                    type: "button",
                    onClick: (g) => {
                      g.stopPropagation(), !_ && !t && i(e.node_id), x(!_);
                    },
                    className: `p-1.5 rounded-lg border transition ${_ ? "bg-amber-500/20 text-amber-300 border-amber-500/50" : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-border/40 hover:text-ha-text"}`,
                    title: "Toggle Live Hardware & Telemetry Inspector",
                    children: /* @__PURE__ */ a(be, { className: "h-4 w-4" })
                  }
                )
              ] })
            ]
          }
        ),
        t && /* @__PURE__ */ a("div", { className: "p-3.5 sm:p-5 pt-3 border-t border-ha-border bg-ha-bg/60 space-y-4 sm:space-y-5 overflow-visible animate-in fade-in-50 duration-150", children: [
          e.rollback_alert?.active && /* @__PURE__ */ a("div", { className: "rounded-lg bg-rose-500/10 border border-rose-500/30 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-rose-300 animate-in fade-in-50", children: [
            /* @__PURE__ */ a("div", { className: "flex items-start gap-2.5", children: [
              /* @__PURE__ */ a(Se, { className: "h-5 w-5 text-rose-400 shrink-0 mt-0.5" }),
              /* @__PURE__ */ a("div", { className: "text-xs sm:text-sm", children: [
                /* @__PURE__ */ a("span", { className: "font-semibold text-rose-200", children: "OTA Firmware Rollback Triggered:" }),
                " ",
                "The update to",
                " ",
                /* @__PURE__ */ a("span", { className: "font-mono font-medium text-rose-100", children: e.rollback_alert.attempted_version || "target version" }),
                " ",
                "encountered a fault during edge trial qualification and automatically reverted to safe partition",
                " ",
                /* @__PURE__ */ a("span", { className: "font-mono font-medium text-rose-100", children: e.rollback_alert.reverted_slot || "ota_0" }),
                " ",
                "(Reason:",
                " ",
                /* @__PURE__ */ a("span", { className: "font-mono text-rose-200", children: e.rollback_alert.reason || "ota_rollback_triggered" }),
                ")."
              ] })
            ] }),
            /* @__PURE__ */ a(
              B,
              {
                variant: "outline",
                size: "sm",
                onClick: (g) => {
                  g.stopPropagation(), b(e.node_id);
                },
                className: "border-rose-500/40 bg-rose-950/40 text-rose-200 hover:bg-rose-900/60 hover:text-white shrink-0 self-end sm:self-center h-8 px-3 text-xs allow-offline",
                children: "Dismiss Alert"
              }
            )
          ] }),
          /* @__PURE__ */ a(
            jr,
            {
              isOnline: h,
              lastSeen: e.last_seen,
              lastSeenFormatted: e.last_seen_formatted,
              children: [
                /* @__PURE__ */ a("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-ha-border", children: [
                  /* @__PURE__ */ a("div", { className: "grid grid-cols-2 gap-2 sm:flex sm:items-center sm:gap-2.5 w-full sm:w-auto", children: [
                    /* @__PURE__ */ a(
                      B,
                      {
                        variant: "outline",
                        size: "sm",
                        onClick: (g) => {
                          g.stopPropagation(), d("restart", e);
                        },
                        className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
                        children: [
                          /* @__PURE__ */ a(Hr, { className: "h-4 w-4 text-amber-400 shrink-0" }),
                          /* @__PURE__ */ a("span", { className: "truncate", children: "Restart" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ a(
                      B,
                      {
                        variant: "outline",
                        size: "sm",
                        onClick: (g) => {
                          g.stopPropagation(), d("rollback", e);
                        },
                        className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
                        children: [
                          /* @__PURE__ */ a(jn, { className: "h-4 w-4 text-sky-400 shrink-0" }),
                          /* @__PURE__ */ a("span", { className: "truncate", children: "Slot Rollback" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ a(
                      B,
                      {
                        variant: "outline",
                        size: "sm",
                        onClick: (g) => {
                          g.stopPropagation(), d("changelog", e, o);
                        },
                        className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2 allow-offline",
                        children: [
                          /* @__PURE__ */ a(Ce, { className: "h-4 w-4 text-ha-muted shrink-0" }),
                          /* @__PURE__ */ a("span", { className: "truncate", children: "Changelog" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ a(
                      B,
                      {
                        variant: "outline",
                        size: "sm",
                        onClick: (g) => {
                          g.stopPropagation(), d("terminal", e);
                        },
                        className: "h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2",
                        title: "Open live on-demand diagnostic stream and bus sniffer",
                        children: [
                          /* @__PURE__ */ a(ct, { className: "h-4 w-4 text-emerald-400 shrink-0" }),
                          /* @__PURE__ */ a("span", { className: "truncate", children: "Live Terminal" })
                        ]
                      }
                    )
                  ] }),
                  e.ota_in_progress && /* @__PURE__ */ a(
                    B,
                    {
                      variant: "destructive",
                      size: "sm",
                      onClick: (g) => {
                        g.stopPropagation(), p(e.entry_id);
                      },
                      className: "h-10 sm:h-9 px-3 text-xs sm:text-sm bg-rose-600/20 text-rose-300 border border-rose-500/30 hover:bg-rose-600/40 flex items-center justify-center gap-1.5 w-full sm:w-auto",
                      children: [
                        /* @__PURE__ */ a(gn, { className: "h-4 w-4" }),
                        /* @__PURE__ */ a("span", { children: "Cancel OTA" })
                      ]
                    }
                  )
                ] }),
                _ && /* @__PURE__ */ a(
                  Jr,
                  {
                    node: e,
                    onClose: () => x(!1)
                  }
                ),
                /* @__PURE__ */ a("div", { children: [
                  /* @__PURE__ */ a(
                    Ue,
                    {
                      icon: /* @__PURE__ */ a(be, { className: "h-4 w-4 text-sky-400" }),
                      title: "Hardware & Bus Diagnostics",
                      className: "mb-3"
                    }
                  ),
                  /* @__PURE__ */ a(ko, { node: e })
                ] }),
                /* @__PURE__ */ a("div", { className: "pt-3 border-t border-ha-border overflow-visible", children: /* @__PURE__ */ a(
                  Xr,
                  {
                    id: e.node_id,
                    currentBrand: e.brand,
                    currentVersion: e.installed_version,
                    latestVersion: e.latest_version,
                    availableBrands: e.available_brands || [e.brand],
                    availableBrandDescriptors: e.available_brand_descriptors,
                    availableVersions: e.available_versions || [e.installed_version],
                    brandAvailableVersions: e.brand_available_versions,
                    isOnline: h,
                    isFlashing: e.ota_in_progress,
                    progress: e.ota_progress,
                    statusMessage: e.status_message,
                    selectedBrand: r,
                    selectedVersion: o,
                    isSubmitting: n,
                    errorMessage: s,
                    onBrandChange: (g) => l(e.node_id, g),
                    onVersionChange: (g) => c(e.node_id, g),
                    onFlash: () => m(e),
                    onViewChangelog: (g) => d("changelog", e, g)
                  }
                ) })
              ]
            }
          )
        ] })
      ]
    }
  );
}, Po = ({ candidates: e }) => {
  const t = w((l) => l.adoptCandidate), [r, o] = I(null), [n, s] = I(/* @__PURE__ */ new Set());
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
    const c = r === l.entry_id, m = n.has(l.entry_id);
    return /* @__PURE__ */ a(
      Br,
      {
        variant: "warning",
        icon: /* @__PURE__ */ a("div", { className: "p-2 rounded-lg bg-amber-500/20 text-amber-400", children: /* @__PURE__ */ a(kt, { className: "h-4 w-4" }) }),
        title: /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ a("span", { children: [
            "Unmanaged Controller Detected: ",
            l.title
          ] }),
          /* @__PURE__ */ a("span", { className: "font-mono text-xs px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-200", children: l.brand.toUpperCase() })
        ] }),
        description: /* @__PURE__ */ a("div", { children: [
          "Host: ",
          /* @__PURE__ */ a("span", { className: "font-mono text-amber-100", children: l.host }),
          " • MAC:",
          " ",
          /* @__PURE__ */ a("span", { className: "font-mono text-amber-100", children: l.mac }),
          ". Ready for LinkerLabs supervisor adoption."
        ] }),
        actions: /* @__PURE__ */ a(
          B,
          {
            size: "sm",
            disabled: c || m,
            onClick: () => i(l),
            className: "text-xs bg-amber-600 hover:bg-amber-500 text-white shrink-0 font-medium flex items-center gap-1.5",
            children: [
              c ? /* @__PURE__ */ a(ue, { className: "h-3.5 w-3.5 animate-spin" }) : m ? /* @__PURE__ */ a(Ne, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
              /* @__PURE__ */ a("span", { children: m ? "Adopted" : c ? "Adopting..." : "Adopt into LinkerLabs" })
            ]
          }
        )
      },
      l.entry_id
    );
  }) });
}, Gt = ({
  open: e,
  onClose: t,
  title: r,
  description: o,
  icon: n,
  iconContainerClass: s = "bg-amber-500/10 text-amber-400 border border-amber-500/20",
  confirmLabel: i,
  confirmingLabel: l,
  confirmedLabel: c,
  confirmButtonClass: m = "bg-amber-600 hover:bg-amber-500 text-white",
  onConfirm: d
}) => {
  const [p, b] = I(!1), [u, f] = I(!1), _ = () => {
    p || (f(!1), t());
  };
  return /* @__PURE__ */ a(
    Ct,
    {
      open: e,
      onOpenChange: _,
      size: "sm",
      icon: n,
      iconClassName: s,
      title: r,
      subtitle: o,
      footer: /* @__PURE__ */ a("div", { className: "flex items-center justify-end gap-2 w-full", children: [
        /* @__PURE__ */ a(
          B,
          {
            variant: "outline",
            size: "sm",
            disabled: p,
            onClick: _,
            className: "text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ a(
          B,
          {
            size: "sm",
            disabled: p || u,
            onClick: async () => {
              b(!0);
              try {
                await d(), f(!0), setTimeout(() => {
                  _();
                }, 1200);
              } finally {
                b(!1);
              }
            },
            className: `text-xs font-medium flex items-center gap-1.5 transition-colors ${m}`,
            children: [
              p ? /* @__PURE__ */ a(ue, { className: "h-3.5 w-3.5 animate-spin" }) : u ? /* @__PURE__ */ a(Ne, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
              /* @__PURE__ */ a("span", { children: u ? c : p ? l : i })
            ]
          }
        )
      ] })
    }
  );
};
var Ho = { "": ["<em>", "</em>"], _: ["<strong>", "</strong>"], "*": ["<strong>", "</strong>"], "~": ["<s>", "</s>"], "\n": ["<br />"], " ": ["<br />"], "-": ["<hr />"] };
function Zt(e) {
  return e.replace(RegExp("^" + (e.match(/^(\t| )+/) || "")[0], "gm"), "");
}
function ve(e) {
  return (e + "").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function dt(e, t) {
  var r, o, n, s, i, l = /((?:^|\n+)(?:\n---+|\* \*(?: \*)+)\n)|(?:^``` *(\w*)\n([\s\S]*?)\n```$)|((?:(?:^|\n+)(?:\t|  {2,}).+)+\n*)|((?:(?:^|\n)([>*+-]|\d+\.)\s+.*)+)|(?:!\[([^\]]*?)\]\(([^)]+?)\))|(\[)|(\](?:\(([^)]+?)\))?)|(?:(?:^|\n+)([^\s].*)\n(-{3,}|={3,})(?:\n+|$))|(?:(?:^|\n+)(#{1,6})\s*(.+)(?:\n+|$))|(?:`([^`].*?)`)|(  \n\n*|\n{2,}|__|\*\*|[_*]|~~)/gm, c = [], m = "", d = t || {}, p = 0;
  function b(f) {
    var _ = Ho[f[1] || ""], x = c[c.length - 1] == f;
    return _ ? _[1] ? (x ? c.pop() : c.push(f), _[0 | x]) : _[0] : f;
  }
  function u() {
    for (var f = ""; c.length; ) f += b(c[c.length - 1]);
    return f;
  }
  for (e = e.replace(/^\[(.+?)\]:\s*(.+)$/gm, function(f, _, x) {
    return d[_.toLowerCase()] = x, "";
  }).replace(/^\n+|\n+$/g, ""); n = l.exec(e); ) o = e.substring(p, n.index), p = l.lastIndex, r = n[0], o.match(/[^\\](\\\\)*\\$/) || ((i = n[3] || n[4]) ? r = '<pre class="code ' + (n[4] ? "poetry" : n[2].toLowerCase()) + '"><code' + (n[2] ? ' class="language-' + n[2].toLowerCase() + '"' : "") + ">" + Zt(ve(i).replace(/^\n+|\n+$/g, "")) + "</code></pre>" : (i = n[6]) ? (i.match(/\./) && (n[5] = n[5].replace(/^\d+/gm, "")), s = dt(Zt(n[5].replace(/^\s*[>*+.-]/gm, ""))), i == ">" ? i = "blockquote" : (i = i.match(/\./) ? "ol" : "ul", s = s.replace(/^(.*)(\n|$)/gm, "<li>$1</li>")), r = "<" + i + ">" + s + "</" + i + ">") : n[8] ? r = '<img src="' + ve(n[8]) + '" alt="' + ve(n[7]) + '">' : n[10] ? (m = m.replace("<a>", '<a href="' + ve(n[11] || d[o.toLowerCase()]) + '">'), r = u() + "</a>") : n[9] ? r = "<a>" : n[12] || n[14] ? r = "<" + (i = "h" + (n[14] ? n[14].length : n[13] > "=" ? 1 : 2)) + ">" + dt(n[12] || n[15], d) + "</" + i + ">" : n[16] ? r = "<code>" + ve(n[16]) + "</code>" : (n[17] || n[1]) && (r = b(n[17] || "--"))), m += o, m += r;
  return (m + e.substring(p) + u()).replace(/^\n+|\n+$/g, "");
}
const Vo = () => {
  const e = w((x) => x.activeModal), t = w((x) => x.setActiveModal), r = w((x) => x.restartNode), o = w((x) => x.rollbackNode), n = w((x) => x.getReleaseNotes), s = w((x) => x.selectedBrands), i = w((x) => x.selectedVersions), [l, c] = I(!1), [m, d] = I(null), p = e.node, b = e.type !== null && p !== null, u = e.targetVersion || (p ? i[p.node_id] : void 0) || p?.latest_version || p?.installed_version, f = ie(() => m ? dt(m) : "", [m]);
  G(() => {
    if (e.type === "changelog" && p) {
      c(!0);
      const x = e.targetVersion || i[p.node_id] || p.latest_version || p.installed_version, N = s[p.node_id] || p.brand;
      n(x, N).then((h) => {
        d(
          h || "No release notes available for this version."
        );
      }).finally(() => c(!1));
    } else
      d(null);
  }, [
    e.type,
    e.targetVersion,
    p,
    i,
    s,
    n
  ]);
  const _ = () => {
    t(null);
  };
  return !b || !p ? null : /* @__PURE__ */ a(D, { children: [
    /* @__PURE__ */ a(
      Gt,
      {
        open: e.type === "restart",
        onClose: _,
        icon: /* @__PURE__ */ a(Hr, { className: "h-5 w-5" }),
        iconContainerClass: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
        title: `Restart Controller (${p.mac_suffix})?`,
        description: /* @__PURE__ */ a(D, { children: [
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
      Gt,
      {
        open: e.type === "rollback",
        onClose: _,
        icon: /* @__PURE__ */ a(Se, { className: "h-5 w-5" }),
        iconContainerClass: "bg-rose-500/10 text-rose-400 border border-rose-500/20",
        title: "Rollback Active Boot Partition?",
        description: /* @__PURE__ */ a(D, { children: [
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
    e.type === "changelog" && /* @__PURE__ */ a(
      Ct,
      {
        open: !0,
        onOpenChange: _,
        size: "lg",
        icon: /* @__PURE__ */ a(Ce, { className: "h-5 w-5 text-sky-400" }),
        title: "Firmware Changelog",
        badge: u ? /* @__PURE__ */ a("span", { className: "font-mono text-xs px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-400 border border-sky-500/30 font-medium", children: u }) : void 0,
        subtitle: "Official release notes and differential update summary from GitHub Releases.",
        footer: /* @__PURE__ */ a(
          B,
          {
            variant: "outline",
            size: "sm",
            onClick: _,
            className: "text-xs border-ha-border bg-ha-card text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle",
            children: "Close"
          }
        ),
        children: /* @__PURE__ */ a("div", { className: "prose-ha p-3 sm:p-4 rounded-lg bg-ha-bg border border-ha-border select-text shadow-inner", children: l ? /* @__PURE__ */ a("div", { className: "flex items-center justify-center p-8 gap-2 text-ha-muted", children: [
          /* @__PURE__ */ a(ue, { className: "h-4 w-4 animate-spin text-sky-400" }),
          /* @__PURE__ */ a("span", { children: "Loading release notes..." })
        ] }) : m ? /* @__PURE__ */ a("div", { dangerouslySetInnerHTML: { __html: f } }) : /* @__PURE__ */ a("span", { className: "text-ha-muted italic", children: "No release notes available for this version." }) })
      }
    )
  ] });
};
function Do(e = /* @__PURE__ */ new Date()) {
  const t = (r, o = 2) => String(r).padStart(o, "0");
  return `${t(e.getHours())}:${t(e.getMinutes())}:${t(e.getSeconds())}.${t(e.getMilliseconds(), 3)}`;
}
const Ro = () => {
  const { activeModal: e, setActiveModal: t, subscribeTerminal: r, sendTerminalData: o } = w(), n = e.type === "terminal" ? e.node : null, s = e.type === "terminal" && n !== null, [i, l] = I([]), [c, m] = I("connecting"), [d, p] = I(""), [b, u] = I(!0), [f, _] = I(!1), [x, N] = I(""), [h, y] = I(!1), S = _e(null);
  G(() => {
    if (!s || !n) return;
    l([]), m("connecting"), p("");
    let k, M = !0;
    return r(
      n.entry_id,
      (A) => {
        M && l((T) => [...T.slice(-499), A]);
      },
      (A) => {
        M && l(A);
      },
      (A, T) => {
        M && (m(A), T && p(T));
      }
    ).then((A) => {
      M ? k = A : A();
    }), () => {
      M = !1, k && k();
    };
  }, [s, n, r]), G(() => {
    b && S.current && (S.current.scrollTop = S.current.scrollHeight);
  }, [i, b]);
  const g = () => {
    if (!S.current) return;
    const { scrollTop: k, scrollHeight: M, clientHeight: A } = S.current, T = M - k - A < 40;
    T !== b && u(T);
  }, L = () => {
    t(null);
  }, V = () => {
    if (i.length === 0) return;
    const k = i.map((M) => `[${M.timestamp}] ${M.text}`).join(`
`);
    navigator.clipboard.writeText(k), _(!0), setTimeout(() => _(!1), 2e3);
  }, R = () => {
    l([]);
  }, O = gt(
    async (k) => {
      const M = (k ?? x).trim();
      if (!(!M || !n || h)) {
        y(!0);
        try {
          const A = Do();
          l((T) => [
            ...T.slice(-499),
            { timestamp: A, text: `> ${M}`, level: "tx" }
          ]), await o(n.entry_id, M), k || N("");
        } finally {
          y(!1);
        }
      }
    },
    [x, n, h, o]
  );
  return !s || !n ? null : /* @__PURE__ */ a(
    Ct,
    {
      open: !0,
      onOpenChange: L,
      size: "xl",
      icon: /* @__PURE__ */ a(ct, { className: "h-5 w-5" }),
      iconClassName: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      title: /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ a("span", { children: "Diagnostic Stream" }),
        /* @__PURE__ */ a("span", { className: "font-mono text-xs font-normal text-ha-muted hidden sm:inline", children: [
          "(",
          n.name || "OpenHVAC",
          " • ",
          n.host,
          ":8888)"
        ] })
      ] }),
      subtitle: "On-demand raw diagnostic TCP stream and RS-485/UART bus monitor",
      headerActions: /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2", children: [
        /* @__PURE__ */ a("div", { className: "flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-mono border border-ha-border bg-ha-card-subtle", children: [
          c === "connected" && /* @__PURE__ */ a(D, { children: [
            /* @__PURE__ */ a("span", { className: "relative flex h-2 w-2", children: [
              /* @__PURE__ */ a("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }),
              /* @__PURE__ */ a("span", { className: "relative inline-flex rounded-full h-2 w-2 bg-emerald-500" })
            ] }),
            /* @__PURE__ */ a("span", { className: "text-emerald-400 text-[11px] sm:text-xs", children: "Online" })
          ] }),
          (c === "connecting" || c === "reconnecting") && /* @__PURE__ */ a(D, { children: [
            /* @__PURE__ */ a(ue, { className: "h-3 w-3 animate-spin text-amber-400" }),
            /* @__PURE__ */ a("span", { className: "text-amber-400 capitalize text-[11px] sm:text-xs", children: [
              c,
              "..."
            ] })
          ] }),
          c === "disconnected" && /* @__PURE__ */ a(D, { children: [
            /* @__PURE__ */ a(Kt, { className: "h-2 w-2 text-ha-muted" }),
            /* @__PURE__ */ a("span", { className: "text-ha-muted text-[11px] sm:text-xs", children: "Disconnected" })
          ] }),
          c === "error" && /* @__PURE__ */ a(D, { children: [
            /* @__PURE__ */ a(Kt, { className: "h-2 w-2 text-rose-500" }),
            /* @__PURE__ */ a("span", { className: "text-rose-400 text-[11px] sm:text-xs", title: d, children: "Error" })
          ] })
        ] }),
        /* @__PURE__ */ a(
          B,
          {
            variant: "outline",
            size: "sm",
            onClick: V,
            disabled: i.length === 0,
            className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1.5",
            title: "Copy console logs to clipboard",
            children: f ? /* @__PURE__ */ a(D, { children: [
              /* @__PURE__ */ a(Ne, { className: "h-3.5 w-3.5 text-emerald-400" }),
              /* @__PURE__ */ a("span", { className: "text-emerald-400 hidden sm:inline", children: "Copied" })
            ] }) : /* @__PURE__ */ a(D, { children: [
              /* @__PURE__ */ a(zr, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: "Copy" })
            ] })
          }
        ),
        /* @__PURE__ */ a(
          B,
          {
            variant: "outline",
            size: "sm",
            onClick: R,
            disabled: i.length === 0,
            className: "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1.5",
            title: "Clear terminal buffer",
            children: [
              /* @__PURE__ */ a(ro, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: "Clear" })
            ]
          }
        ),
        /* @__PURE__ */ a(
          B,
          {
            variant: "outline",
            size: "sm",
            onClick: () => u((k) => !k),
            className: `h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1.5 ${b ? "bg-ha-card-subtle text-sky-400 border-sky-500/30" : "bg-ha-card text-ha-muted hover:bg-ha-card-subtle hover:text-ha-text"}`,
            title: "Toggle sticky auto-scroll",
            children: [
              /* @__PURE__ */ a(fn, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: b ? "Follow ON" : "Follow OFF" })
            ]
          }
        )
      ] }),
      footer: /* @__PURE__ */ a("div", { className: "w-full space-y-2", children: [
        /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs", children: [
          /* @__PURE__ */ a("span", { className: "text-ha-muted select-none text-[11px] sm:text-xs", children: "Quick commands:" }),
          /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              onClick: () => O("status"),
              className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/40 text-ha-text border border-ha-border font-mono text-[11px] transition-colors",
              children: "status"
            }
          ),
          /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              onClick: () => O("reboot"),
              className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/40 text-ha-text border border-ha-border font-mono text-[11px] transition-colors",
              children: "reboot"
            }
          ),
          /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              onClick: () => O("info"),
              className: "px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/40 text-ha-text border border-ha-border font-mono text-[11px] transition-colors",
              children: "info"
            }
          )
        ] }),
        /* @__PURE__ */ a(
          "form",
          {
            onSubmit: (k) => {
              k.preventDefault(), O();
            },
            className: "flex items-center gap-2",
            children: [
              /* @__PURE__ */ a("div", { className: "relative flex-1 min-w-0", children: [
                /* @__PURE__ */ a("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-ha-muted font-mono text-sm select-none", children: ">" }),
                /* @__PURE__ */ a(
                  "input",
                  {
                    type: "text",
                    value: x,
                    onChange: (k) => N(k.target.value),
                    placeholder: "Type command (e.g. status) and press Enter...",
                    disabled: c !== "connected" || h,
                    className: "w-full pl-7 pr-3 py-2 bg-ha-bg border border-ha-border rounded-lg text-xs font-mono text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-ha-primary focus:ring-1 focus:ring-ha-primary/30 disabled:opacity-50"
                  }
                )
              ] }),
              /* @__PURE__ */ a(
                B,
                {
                  type: "submit",
                  size: "sm",
                  disabled: c !== "connected" || !x.trim() || h,
                  className: "h-9 px-3 sm:px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium rounded-lg shrink-0 flex items-center gap-1.5",
                  children: [
                    h ? /* @__PURE__ */ a(ue, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ a(Yn, { className: "h-3.5 w-3.5" }),
                    /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: "Send" })
                  ]
                }
              )
            ]
          }
        )
      ] }),
      children: /* @__PURE__ */ a(
        "div",
        {
          ref: S,
          onScroll: g,
          className: "my-1 sm:my-2 flex-1 overflow-y-auto max-h-[50vh] sm:max-h-[58vh] min-h-[220px] sm:min-h-[340px] bg-ha-bg border border-ha-border text-ha-text rounded-lg p-2.5 sm:p-3 font-mono text-xs leading-relaxed select-text shadow-inner",
          children: i.length === 0 ? /* @__PURE__ */ a("div", { className: "h-full flex flex-col items-center justify-center text-ha-muted py-12 sm:py-16", children: c === "connecting" ? /* @__PURE__ */ a(D, { children: [
            /* @__PURE__ */ a(ue, { className: "h-6 w-6 animate-spin text-amber-400 mb-2" }),
            /* @__PURE__ */ a("p", { children: [
              "Connecting to ",
              n.host,
              ":8888..."
            ] }),
            /* @__PURE__ */ a("p", { className: "text-[11px] text-ha-muted/70 mt-1", children: "Opening raw TCP diagnostic stream socket on demand" })
          ] }) : /* @__PURE__ */ a(D, { children: [
            /* @__PURE__ */ a(ct, { className: "h-8 w-8 text-ha-muted/70 mb-2" }),
            /* @__PURE__ */ a("p", { children: "Stream connected. Awaiting HVAC frames or telemetry..." })
          ] }) }) : /* @__PURE__ */ a("div", { className: "space-y-0.5", children: i.map((k, M) => {
            let A = "text-ha-text";
            return k.level === "rx" ? A = "text-emerald-400" : k.level === "tx" ? A = "text-cyan-400" : k.level === "error" ? A = "text-rose-400 font-semibold" : k.level === "warn" ? A = "text-amber-400" : k.level === "system" && (A = "text-purple-400"), /* @__PURE__ */ a(
              "div",
              {
                className: "flex items-start gap-2 py-0.5 hover:bg-ha-card-subtle/50 rounded px-1",
                children: [
                  /* @__PURE__ */ a("span", { className: "text-ha-muted/70 select-none shrink-0 font-mono text-[11px]", children: k.timestamp }),
                  /* @__PURE__ */ a("span", { className: `break-all ${A}`, children: k.text })
                ]
              },
              M
            );
          }) })
        }
      )
    }
  );
}, ea = ({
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
          fill: "#ffffff"
        }
      ),
      /* @__PURE__ */ a(
        "polygon",
        {
          points: "244.311,88.388 155.923,176.777 126.398,147.252 144.076,129.574 155.923,141.421 208.956,88.388 155.923,35.355 102.89,88.388 117.913,103.411 100.235,121.089 67.535,88.388 155.923,0",
          fill: "#0ea5e9"
        }
      )
    ] })
  }
), Bo = () => {
  const e = w((v) => v.fleetNodes), t = w((v) => v.unmanagedCandidates), r = w((v) => v.isRefreshing), o = w((v) => v.expandedNodes), n = w((v) => v.searchQuery), s = w((v) => v.filterStatus), i = w((v) => v.selectedBrands), l = w((v) => v.selectedVersions), c = w((v) => v.submitting), m = w((v) => v.errors), d = w((v) => v.setSearchQuery), p = w((v) => v.setFilterStatus), b = w((v) => v.expandAll), u = w((v) => v.collapseAll), f = w((v) => v.subscribeFleet), _ = w((v) => v.refreshFleet), x = w((v) => v.probeNode), N = w((v) => v.toggleAccordion), h = w((v) => v.setSelectedBrand), y = w((v) => v.setSelectedVersion), S = w((v) => v.flashNode), g = w((v) => v.batchFlash), L = w((v) => v.mockAllUpdatesAvailable), V = w((v) => v.toggleMockAllUpdates), R = _e(null);
  G(() => {
    let v;
    return f().then((P) => {
      v = P;
    }), x(), () => {
      v && v();
    };
  }, [f, x]), G(() => {
    const v = R.current;
    if (!v) return;
    let P = v.querySelector("ha-menu-button");
    P || (P = document.createElement("ha-menu-button"), v.appendChild(P));
    const U = w.getState().hass;
    U && (P.hass = U);
  }, []);
  const O = ie(() => {
    const v = n.toLowerCase().trim();
    return e.filter((P) => {
      if (s === "online" && P.is_online === !1 || s === "offline" && P.is_online !== !1 || s === "outdated" && !It(P, void 0, L))
        return !1;
      if (v) {
        const U = (P.name || "").toLowerCase().includes(v), Q = (P.area || "").toLowerCase().includes(v), X = (P.host || "").toLowerCase().includes(v), re = (P.mac || "").toLowerCase().includes(v), Qe = (P.brand || "").toLowerCase().includes(v), xe = (P.mac_suffix || "").toLowerCase().includes(v);
        return U || Q || X || re || Qe || xe;
      }
      return !0;
    });
  }, [e, n, s, L]), k = e.length, M = e.filter((v) => v.is_online !== !1).length, A = k - M, T = e.filter(
    (v) => It(v, void 0, L)
  ).length, te = e.length > 0 && o.size === e.length;
  return /* @__PURE__ */ a("div", { className: "h-full w-full flex flex-col bg-ha-bg text-ha-text font-sans selection:bg-sky-500/30 overflow-hidden", children: [
    /* @__PURE__ */ a(Vo, {}),
    /* @__PURE__ */ a(Ro, {}),
    /* @__PURE__ */ a("header", { className: "shrink-0 flex items-center justify-between border-b border-ha-border bg-ha-card px-4 sm:px-6 lg:px-8 py-3.5 shadow-sm z-10", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center gap-3.5", children: [
        /* @__PURE__ */ a(
          "div",
          {
            ref: R,
            className: "flex items-center md:hidden"
          }
        ),
        /* @__PURE__ */ a("div", { className: "h-10 w-10 rounded-xl bg-ha-card-subtle border border-ha-border flex items-center justify-center p-2 shrink-0 shadow-inner", children: /* @__PURE__ */ a(ea, { className: "h-5 w-auto" }) }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ a("h1", { className: "text-lg sm:text-xl font-bold text-ha-text tracking-tight", children: "LinkerLabs Firmware Supervisory" }),
          /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted hidden sm:block", children: "OpenHVAC controller fleet & differential firmware manager" })
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "flex items-center gap-2.5", children: [
        T > 0 && /* @__PURE__ */ a(
          B,
          {
            size: "sm",
            onClick: () => g(),
            className: "hidden md:flex text-sm bg-amber-600 hover:bg-amber-500 text-white font-medium items-center gap-2 h-9 px-3.5",
            children: [
              /* @__PURE__ */ a(wt, { className: "h-4 w-4" }),
              /* @__PURE__ */ a("span", { children: [
                "Update All (",
                T,
                ")"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ a(
          B,
          {
            variant: "outline",
            size: "sm",
            disabled: r,
            onClick: () => _(),
            className: "flex items-center gap-2 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle h-9 px-3.5",
            children: [
              /* @__PURE__ */ a(
                Pr,
                {
                  className: `h-4 w-4 text-sky-400 ${r ? "animate-spin" : ""}`
                }
              ),
              /* @__PURE__ */ a("span", { className: "hidden sm:inline", children: r ? "Checking Fleet..." : "Refresh" })
            ]
          }
        ),
        /* @__PURE__ */ a(
          B,
          {
            variant: "outline",
            size: "sm",
            onClick: () => V(),
            className: `flex items-center gap-1.5 text-xs border h-9 px-3 transition ${L ? "bg-amber-500/20 text-amber-300 border-amber-500/50" : "border-ha-border bg-ha-card text-ha-muted hover:text-ha-text"}`,
            title: "Dev: Simulate pending updates on all entities for cosmetic testing",
            children: [
              /* @__PURE__ */ a(xn, { className: "h-4 w-4 text-amber-400" }),
              /* @__PURE__ */ a("span", { className: "hidden lg:inline", children: [
                "Mock Updates: ",
                L ? "ON" : "OFF"
              ] })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ a("main", { className: "flex-1 w-full overflow-y-auto overflow-x-hidden p-3 sm:p-5 lg:p-8 space-y-3.5 sm:space-y-5 pb-24 sm:pb-32", children: [
      /* @__PURE__ */ a(To, {}),
      /* @__PURE__ */ a(Po, { candidates: t }),
      /* @__PURE__ */ a(
        $e,
        {
          padding: "sm",
          className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3",
          children: [
            /* @__PURE__ */ a("div", { className: "relative flex-1 min-w-[220px]", children: [
              /* @__PURE__ */ a(Zn, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ha-muted" }),
              /* @__PURE__ */ a(
                "input",
                {
                  type: "text",
                  value: n,
                  onChange: (v) => d(v.target.value),
                  placeholder: "Search controllers...",
                  className: "w-full pl-10 pr-3.5 py-2 text-sm bg-ha-bg border border-ha-border rounded-lg text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-sky-500/50"
                }
              )
            ] }),
            /* @__PURE__ */ a("div", { className: "flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 select-none", children: [
              /* @__PURE__ */ a(
                Te,
                {
                  id: "all",
                  label: "All",
                  count: k,
                  active: s === "all",
                  onClick: p
                }
              ),
              /* @__PURE__ */ a(
                Te,
                {
                  id: "outdated",
                  label: "Updates",
                  count: T,
                  active: s === "outdated",
                  onClick: p
                }
              ),
              /* @__PURE__ */ a(
                Te,
                {
                  id: "online",
                  label: "Online",
                  count: M,
                  active: s === "online",
                  onClick: p
                }
              ),
              /* @__PURE__ */ a(
                Te,
                {
                  id: "offline",
                  label: "Offline",
                  count: A,
                  active: s === "offline",
                  onClick: p
                }
              ),
              /* @__PURE__ */ a("div", { className: "h-5 w-px bg-ha-border mx-1 shrink-0" }),
              /* @__PURE__ */ a(
                B,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: te ? u : b,
                  className: "h-8 px-2.5 text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-white shrink-0 flex items-center gap-1.5",
                  children: te ? /* @__PURE__ */ a(D, { children: [
                    /* @__PURE__ */ a(Cn, { className: "h-4 w-4" }),
                    /* @__PURE__ */ a("span", { className: "hidden md:inline", children: "Collapse" })
                  ] }) : /* @__PURE__ */ a(D, { children: [
                    /* @__PURE__ */ a(yt, { className: "h-4 w-4" }),
                    /* @__PURE__ */ a("span", { className: "hidden md:inline", children: "Expand" })
                  ] })
                }
              )
            ] })
          ]
        }
      ),
      O.length === 0 ? /* @__PURE__ */ a("div", { className: "text-center py-16 border border-dashed border-ha-border rounded-xl bg-ha-card/40 p-8", children: [
        /* @__PURE__ */ a(Ze, { className: "h-10 w-10 text-ha-muted mx-auto mb-3 opacity-50" }),
        /* @__PURE__ */ a("p", { className: "text-base font-medium text-ha-text", children: "No matching OpenHVAC controllers found" }),
        /* @__PURE__ */ a("p", { className: "text-sm text-ha-muted mt-1", children: "Try adjusting your search query or filter status." })
      ] }) : /* @__PURE__ */ a("div", { className: "space-y-4", children: O.map((v) => /* @__PURE__ */ a(
        zo,
        {
          node: v,
          isExpanded: o.has(v.node_id),
          selectedBrand: i[v.node_id] || v.brand,
          selectedVersion: l[v.node_id] || v.latest_version || v.installed_version,
          isSubmitting: !!c[v.node_id],
          errorMessage: m[v.node_id],
          onToggle: N,
          onBrandChange: h,
          onVersionChange: y,
          onFlash: S
        },
        v.node_id
      )) })
    ] })
  ] });
}, ta = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}.\\!container{width:100%!important}.container{width:100%}@media(min-width:640px){.\\!container{max-width:640px!important}.container{max-width:640px}}@media(min-width:768px){.\\!container{max-width:768px!important}.container{max-width:768px}}@media(min-width:1024px){.\\!container{max-width:1024px!important}.container{max-width:1024px}}@media(min-width:1280px){.\\!container{max-width:1280px!important}.container{max-width:1280px}}@media(min-width:1536px){.\\!container{max-width:1536px!important}.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.inset-0{inset:0}.left-0{left:0}.left-3{left:.75rem}.left-3\\.5{left:.875rem}.right-2\\.5{right:.625rem}.right-3{right:.75rem}.top-1\\/2{top:50%}.top-3{top:.75rem}.top-full{top:100%}.z-10{z-index:10}.z-50{z-index:50}.col-span-2{grid-column:span 2 / span 2}.m-0{margin:0}.m-2{margin:.5rem}.-mx-1{margin-left:-.25rem;margin-right:-.25rem}.mx-1{margin-left:.25rem;margin-right:.25rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-auto{margin-top:auto;margin-bottom:auto}.-mr-1{margin-right:-.25rem}.mb-0\\.5{margin-bottom:.125rem}.mb-1{margin-bottom:.25rem}.mb-1\\.5{margin-bottom:.375rem}.mb-2{margin-bottom:.5rem}.mb-2\\.5{margin-bottom:.625rem}.mb-3{margin-bottom:.75rem}.mb-4{margin-bottom:1rem}.mb-6{margin-bottom:1.5rem}.ml-1\\.5{margin-left:.375rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.mr-1{margin-right:.25rem}.mr-1\\.5{margin-right:.375rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-1\\.5{margin-top:.375rem}.mt-6{margin-top:1.5rem}.line-clamp-2{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}.block{display:block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.h-10{height:2.5rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-7{height:1.75rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-full{height:100%}.h-px{height:1px}.max-h-64{max-height:16rem}.max-h-\\[50vh\\]{max-height:50vh}.max-h-\\[calc\\(100dvh-1\\.5rem\\)\\]{max-height:calc(100dvh - 1.5rem)}.max-h-\\[calc\\(100vh-1\\.5rem\\)\\]{max-height:calc(100vh - 1.5rem)}.min-h-0{min-height:0px}.min-h-\\[220px\\]{min-height:220px}.min-h-full{min-height:100%}.min-h-screen{min-height:100vh}.w-10{width:2.5rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-5{width:1.25rem}.w-6{width:1.5rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-auto{width:auto}.w-full{width:100%}.w-px{width:1px}.min-w-0{min-width:0px}.min-w-\\[220px\\]{min-width:220px}.min-w-\\[8rem\\]{min-width:8rem}.max-w-2xl{max-width:42rem}.max-w-4xl{max-width:56rem}.max-w-6xl{max-width:72rem}.max-w-\\[70\\%\\]{max-width:70%}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-sm{max-width:24rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-help{cursor:help}.cursor-not-allowed{cursor:not-allowed}.cursor-pointer{cursor:pointer}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-text{-webkit-user-select:text;-moz-user-select:text;user-select:text}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.items-baseline{align-items:baseline}.items-stretch{align-items:stretch}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-3\\.5{gap:.875rem}.gap-x-4{-moz-column-gap:1rem;column-gap:1rem}.gap-y-1{row-gap:.25rem}.space-y-0\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.125rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.125rem * var(--tw-space-y-reverse))}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-2\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.625rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.625rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-3\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.875rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.875rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.self-start{align-self:flex-start}.self-end{align-self:flex-end}.self-center{align-self:center}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overflow-x-hidden{overflow-x:hidden}.overscroll-contain{overscroll-behavior:contain}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre-wrap{white-space:pre-wrap}.break-all{word-break:break-all}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:1rem}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-xl{border-radius:.75rem}.border{border-width:1px}.border-b{border-bottom-width:1px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-amber-500\\/20{border-color:#f59e0b33}.border-amber-500\\/25{border-color:#f59e0b40}.border-amber-500\\/30{border-color:#f59e0b4d}.border-amber-500\\/40{border-color:#f59e0b66}.border-amber-500\\/50{border-color:#f59e0b80}.border-border{border-color:var(--ha-card-border)}.border-cyan-500\\/30{border-color:#06b6d44d}.border-emerald-500\\/20{border-color:#10b98133}.border-emerald-500\\/30{border-color:#10b9814d}.border-fuchsia-500\\/25{border-color:#d946ef40}.border-fuchsia-500\\/30{border-color:#d946ef4d}.border-ha-border{border-color:var(--ha-card-border)}.border-indigo-500\\/30{border-color:#6366f14d}.border-purple-500\\/20{border-color:#a855f733}.border-rose-500\\/20{border-color:#f43f5e33}.border-rose-500\\/30{border-color:#f43f5e4d}.border-rose-500\\/40{border-color:#f43f5e66}.border-rose-900\\/50{border-color:#88133780}.border-sky-500\\/25{border-color:#0ea5e940}.border-sky-500\\/30{border-color:#0ea5e94d}.border-sky-500\\/40{border-color:#0ea5e966}.border-slate-700{--tw-border-opacity: 1;border-color:rgb(51 65 85 / var(--tw-border-opacity, 1))}.border-slate-800{--tw-border-opacity: 1;border-color:rgb(30 41 59 / var(--tw-border-opacity, 1))}.border-transparent{border-color:transparent}.border-violet-500\\/30{border-color:#8b5cf64d}.border-white\\/\\[0\\.04\\]{border-color:#ffffff0a}.border-white\\/\\[0\\.05\\]{border-color:#ffffff0d}.border-white\\/\\[0\\.06\\]{border-color:#ffffff0f}.border-white\\/\\[0\\.08\\]{border-color:#ffffff14}.bg-amber-400{--tw-bg-opacity: 1;background-color:rgb(251 191 36 / var(--tw-bg-opacity, 1))}.bg-amber-500{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.bg-amber-500\\/10{background-color:#f59e0b1a}.bg-amber-500\\/15{background-color:#f59e0b26}.bg-amber-500\\/20{background-color:#f59e0b33}.bg-amber-600{--tw-bg-opacity: 1;background-color:rgb(217 119 6 / var(--tw-bg-opacity, 1))}.bg-black\\/80{background-color:#000c}.bg-card{background-color:var(--ha-card)}.bg-cyan-500\\/10{background-color:#06b6d41a}.bg-destructive{background-color:var(--ha-error)}.bg-emerald-400{--tw-bg-opacity: 1;background-color:rgb(52 211 153 / var(--tw-bg-opacity, 1))}.bg-emerald-500{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.bg-emerald-500\\/10{background-color:#10b9811a}.bg-emerald-500\\/15{background-color:#10b98126}.bg-emerald-600{--tw-bg-opacity: 1;background-color:rgb(5 150 105 / var(--tw-bg-opacity, 1))}.bg-fuchsia-500\\/10{background-color:#d946ef1a}.bg-fuchsia-500\\/15{background-color:#d946ef26}.bg-ha-bg{background-color:var(--ha-bg)}.bg-ha-border{background-color:var(--ha-card-border)}.bg-ha-card{background-color:var(--ha-card)}.bg-ha-card-subtle{background-color:var(--ha-card-subtle)}.bg-ha-muted{background-color:var(--ha-text-secondary)}.bg-ha-primary{background-color:var(--ha-primary)}.bg-indigo-500\\/10{background-color:#6366f11a}.bg-primary{background-color:var(--ha-primary)}.bg-purple-500\\/10{background-color:#a855f71a}.bg-rose-400{--tw-bg-opacity: 1;background-color:rgb(251 113 133 / var(--tw-bg-opacity, 1))}.bg-rose-500{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.bg-rose-500\\/10{background-color:#f43f5e1a}.bg-rose-500\\/20{background-color:#f43f5e33}.bg-rose-600{--tw-bg-opacity: 1;background-color:rgb(225 29 72 / var(--tw-bg-opacity, 1))}.bg-rose-600\\/20{background-color:#e11d4833}.bg-rose-950\\/40{background-color:#4c051966}.bg-rose-950\\/60{background-color:#4c051999}.bg-secondary{background-color:var(--ha-card-subtle)}.bg-sky-400{--tw-bg-opacity: 1;background-color:rgb(56 189 248 / var(--tw-bg-opacity, 1))}.bg-sky-500{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.bg-sky-500\\/10{background-color:#0ea5e91a}.bg-sky-500\\/15{background-color:#0ea5e926}.bg-sky-600{--tw-bg-opacity: 1;background-color:rgb(2 132 199 / var(--tw-bg-opacity, 1))}.bg-slate-800{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.bg-slate-900{--tw-bg-opacity: 1;background-color:rgb(15 23 42 / var(--tw-bg-opacity, 1))}.bg-slate-950{--tw-bg-opacity: 1;background-color:rgb(2 6 23 / var(--tw-bg-opacity, 1))}.bg-teal-500\\/10{background-color:#14b8a61a}.bg-transparent{background-color:transparent}.bg-violet-500\\/10{background-color:#8b5cf61a}.bg-white\\/20{background-color:#fff3}.bg-gradient-to-br{background-image:linear-gradient(to bottom right,var(--tw-gradient-stops))}.from-amber-500\\/10{--tw-gradient-from: rgb(245 158 11 / .1) var(--tw-gradient-from-position);--tw-gradient-to: rgb(245 158 11 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.via-ha-card{--tw-gradient-to: rgb(255 255 255 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--ha-card) var(--tw-gradient-via-position), var(--tw-gradient-to)}.to-ha-card{--tw-gradient-to: var(--ha-card) var(--tw-gradient-to-position)}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1{padding:.25rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-2\\.5{padding:.625rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-6{padding:1.5rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-8{padding-left:2rem;padding-right:2rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-12{padding-top:3rem;padding-bottom:3rem}.py-16{padding-top:4rem;padding-bottom:4rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-2\\.5{padding-top:.625rem;padding-bottom:.625rem}.py-3\\.5{padding-top:.875rem;padding-bottom:.875rem}.pb-1{padding-bottom:.25rem}.pb-24{padding-bottom:6rem}.pb-3{padding-bottom:.75rem}.pl-10{padding-left:2.5rem}.pl-3{padding-left:.75rem}.pl-7{padding-left:1.75rem}.pr-1{padding-right:.25rem}.pr-3{padding-right:.75rem}.pr-3\\.5{padding-right:.875rem}.pr-8{padding-right:2rem}.pt-0{padding-top:0}.pt-0\\.5{padding-top:.125rem}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.font-sans{font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-\\[9px\\]{font-size:9px}.text-base{font-size:1rem;line-height:1.5rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xs{font-size:.75rem;line-height:1rem}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.capitalize{text-transform:capitalize}.italic{font-style:italic}.leading-none{line-height:1}.leading-relaxed{line-height:1.625}.tracking-tight{letter-spacing:-.025em}.tracking-wide{letter-spacing:.025em}.tracking-wider{letter-spacing:.05em}.text-amber-100{--tw-text-opacity: 1;color:rgb(254 243 199 / var(--tw-text-opacity, 1))}.text-amber-200{--tw-text-opacity: 1;color:rgb(253 230 138 / var(--tw-text-opacity, 1))}.text-amber-300{--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.text-amber-400{--tw-text-opacity: 1;color:rgb(251 191 36 / var(--tw-text-opacity, 1))}.text-card-foreground{color:var(--ha-text-primary)}.text-cyan-400{--tw-text-opacity: 1;color:rgb(34 211 238 / var(--tw-text-opacity, 1))}.text-destructive-foreground{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.text-emerald-300{--tw-text-opacity: 1;color:rgb(110 231 183 / var(--tw-text-opacity, 1))}.text-emerald-400{--tw-text-opacity: 1;color:rgb(52 211 153 / var(--tw-text-opacity, 1))}.text-foreground{color:var(--ha-text-primary)}.text-fuchsia-300{--tw-text-opacity: 1;color:rgb(240 171 252 / var(--tw-text-opacity, 1))}.text-fuchsia-400{--tw-text-opacity: 1;color:rgb(232 121 249 / var(--tw-text-opacity, 1))}.text-fuchsia-400\\/80{color:#e879f9cc}.text-ha-muted{color:var(--ha-text-secondary)}.text-ha-primary{color:var(--ha-primary)}.text-ha-text{color:var(--ha-text-primary)}.text-indigo-300{--tw-text-opacity: 1;color:rgb(165 180 252 / var(--tw-text-opacity, 1))}.text-muted-foreground{color:var(--ha-text-secondary)}.text-primary{color:var(--ha-primary)}.text-primary-foreground{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.text-purple-300{--tw-text-opacity: 1;color:rgb(216 180 254 / var(--tw-text-opacity, 1))}.text-purple-400{--tw-text-opacity: 1;color:rgb(192 132 252 / var(--tw-text-opacity, 1))}.text-rose-100{--tw-text-opacity: 1;color:rgb(255 228 230 / var(--tw-text-opacity, 1))}.text-rose-200{--tw-text-opacity: 1;color:rgb(254 205 211 / var(--tw-text-opacity, 1))}.text-rose-300{--tw-text-opacity: 1;color:rgb(253 164 175 / var(--tw-text-opacity, 1))}.text-rose-300\\/80{color:#fda4afcc}.text-rose-400{--tw-text-opacity: 1;color:rgb(251 113 133 / var(--tw-text-opacity, 1))}.text-rose-400\\/60{color:#fb718599}.text-rose-500{--tw-text-opacity: 1;color:rgb(244 63 94 / var(--tw-text-opacity, 1))}.text-secondary-foreground{color:var(--ha-text-primary)}.text-sky-300{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.text-sky-400{--tw-text-opacity: 1;color:rgb(56 189 248 / var(--tw-text-opacity, 1))}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-300{--tw-text-opacity: 1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-teal-400{--tw-text-opacity: 1;color:rgb(45 212 191 / var(--tw-text-opacity, 1))}.text-violet-300{--tw-text-opacity: 1;color:rgb(196 181 253 / var(--tw-text-opacity, 1))}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline{text-decoration-line:underline}.underline-offset-2{text-underline-offset:2px}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-75{opacity:.75}.opacity-90{opacity:.9}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-inner{--tw-shadow: inset 0 2px 4px 0 rgb(0 0 0 / .05);--tw-shadow-colored: inset 0 2px 4px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-xl{--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-amber-500\\/50{--tw-shadow-color: rgb(245 158 11 / .5);--tw-shadow: var(--tw-shadow-colored)}.shadow-emerald-500\\/50{--tw-shadow-color: rgb(16 185 129 / .5);--tw-shadow: var(--tw-shadow-colored)}.shadow-rose-500\\/50{--tw-shadow-color: rgb(244 63 94 / .5);--tw-shadow: var(--tw-shadow-colored)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.backdrop-blur-md{--tw-backdrop-blur: blur(12px);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.transition{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-100{transition-duration:.1s}.duration-150{transition-duration:.15s}.duration-200{transition-duration:.2s}.duration-300{transition-duration:.3s}@keyframes enter{0%{opacity:var(--tw-enter-opacity, 1);transform:translate3d(var(--tw-enter-translate-x, 0),var(--tw-enter-translate-y, 0),0) scale3d(var(--tw-enter-scale, 1),var(--tw-enter-scale, 1),var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity, 1);transform:translate3d(var(--tw-exit-translate-x, 0),var(--tw-exit-translate-y, 0),0) scale3d(var(--tw-exit-scale, 1),var(--tw-exit-scale, 1),var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))}}.animate-in{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.fade-in{--tw-enter-opacity: 0}.fade-in-50{--tw-enter-opacity: .5}.zoom-in-95{--tw-enter-scale: .95}.duration-100{animation-duration:.1s}.duration-150{animation-duration:.15s}.duration-200{animation-duration:.2s}.duration-300{animation-duration:.3s}.running{animation-play-state:running}.paused{animation-play-state:paused}:host{display:block;box-sizing:border-box}:host(openhvac-panel){display:flex;flex-direction:column;width:100%;height:100%;height:100dvh;overflow:hidden;box-sizing:border-box}:host(openhvac-card){display:block;width:100%;box-sizing:border-box}:host,:root,.ha-react-app-root,.ha-react-portal-root,.openhvac-scope,#ha-portal-root{--radius: .5rem;--ha-bg: var(--primary-background-color, #0b0f19);--ha-card: var(--card-background-color, var(--ha-card-background, #111827));--ha-card-subtle: var(--secondary-background-color, #1a2234);--ha-card-border: var(--ha-card-border-color, rgba(255, 255, 255, .08));--ha-border-subtle: rgba(255, 255, 255, .04);--ha-primary: var(--primary-color, #0284c7);--ha-text-primary: var(--primary-text-color, #f3f4f6);--ha-text-secondary: var(--secondary-text-color, #9ca3af);--ha-success: var(--success-color, #10b981);--ha-warning: var(--warning-color, #f59e0b);--ha-error: var(--error-color, #ef4444);font-size:14px;line-height:1.5;font-family:var(--ha-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif);color:var(--ha-text-primary);background-color:var(--ha-bg)}.ha-react-app-root{width:100%;min-height:100%;box-sizing:border-box}:host(openhvac-panel) .ha-react-app-root{height:100%;display:flex;flex-direction:column;overflow:hidden}*,*:before,*:after{box-sizing:border-box}:host,.ha-react-app-root,main{scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.22) transparent}::-webkit-scrollbar{width:8px;height:8px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#fff3;border-radius:4px}::-webkit-scrollbar-thumb:hover{background:#ffffff61}.prose-ha{color:var(--ha-text-primary);line-height:1.6}.prose-ha h1{font-size:.95rem;font-weight:700;color:var(--ha-text-primary);margin-bottom:.5rem}.prose-ha h2{font-size:.85rem;font-weight:700;color:var(--ha-primary);margin-top:.75rem;margin-bottom:.35rem}.prose-ha h3{font-size:.8rem;font-weight:600;color:var(--ha-text-primary);margin-top:.5rem;margin-bottom:.25rem}.prose-ha p{margin-bottom:.5rem;color:var(--ha-text-secondary);font-size:.75rem}.prose-ha ul{list-style-type:disc;padding-left:1.25rem;margin-bottom:.5rem;display:flex;flex-direction:column;gap:.25rem}.prose-ha li{font-size:.75rem;color:var(--ha-text-secondary)}.prose-ha code{padding:.15rem .35rem;border-radius:.25rem;background:var(--ha-card-subtle);color:#f59e0b;font-family:monospace;font-size:.75rem}.prose-ha pre{padding:.75rem;border-radius:.5rem;background:var(--ha-card-subtle);border:1px solid var(--ha-card-border);overflow-x:auto;margin:.5rem 0;font-family:monospace;font-size:.75rem}.prose-ha a{color:var(--ha-primary);text-decoration:underline}.prose-ha strong{color:var(--ha-text-primary);font-weight:600}[data-device-offline=true]{opacity:.52;filter:grayscale(65%);pointer-events:none;-webkit-user-select:none;-moz-user-select:none;user-select:none;cursor:not-allowed;transition:opacity .2s ease,filter .2s ease}[data-device-offline=true] .allow-offline{pointer-events:auto;filter:none;opacity:1;cursor:pointer}.selection\\:bg-sky-500 *::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500 *::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30 *::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30 *::selection{background-color:#0ea5e94d}.selection\\:text-white *::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white *::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:bg-sky-500::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30::selection{background-color:#0ea5e94d}.selection\\:text-white::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:border-white\\/\\[0\\.08\\]:hover{border-color:#ffffff14}.hover\\:border-white\\/\\[0\\.12\\]:hover{border-color:#ffffff1f}.hover\\:bg-amber-500:hover{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.hover\\:bg-amber-500\\/30:hover{background-color:#f59e0b4d}.hover\\:bg-emerald-500:hover{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.hover\\:bg-ha-card-subtle:hover{background-color:var(--ha-card-subtle)}.hover\\:bg-rose-500:hover{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.hover\\:bg-rose-500\\/30:hover{background-color:#f43f5e4d}.hover\\:bg-rose-600\\/40:hover{background-color:#e11d4866}.hover\\:bg-rose-900\\/60:hover{background-color:#88133799}.hover\\:bg-sky-500:hover{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-700:hover{--tw-bg-opacity: 1;background-color:rgb(51 65 85 / var(--tw-bg-opacity, 1))}.hover\\:bg-white\\/\\[0\\.02\\]:hover{background-color:#ffffff05}.hover\\:bg-white\\/\\[0\\.06\\]:hover{background-color:#ffffff0f}.hover\\:text-ha-text:hover{color:var(--ha-text-primary)}.hover\\:text-sky-300:hover{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.hover\\:text-white:hover{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:opacity-90:hover{opacity:.9}.focus\\:border-ha-primary:focus{border-color:var(--ha-primary)}.focus\\:border-sky-400:focus{--tw-border-opacity: 1;border-color:rgb(56 189 248 / var(--tw-border-opacity, 1))}.focus\\:border-sky-500\\/50:focus{border-color:#0ea5e980}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-1:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-ha-primary:focus{--tw-ring-color: var(--ha-primary)}.focus\\:ring-ring:focus{--tw-ring-color: var(--ha-primary)}.focus\\:ring-sky-500:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(14 165 233 / var(--tw-ring-opacity, 1))}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-1:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-color: var(--ha-primary)}.active\\:bg-rose-500\\/40:active{background-color:#f43f5e66}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-50:disabled{opacity:.5}@media(min-width:640px){.sm\\:right-4{right:1rem}.sm\\:top-4{top:1rem}.sm\\:col-span-1{grid-column:span 1 / span 1}.sm\\:col-span-3{grid-column:span 3 / span 3}.sm\\:my-2{margin-top:.5rem;margin-bottom:.5rem}.sm\\:mt-0{margin-top:0}.sm\\:line-clamp-none{overflow:visible;display:block;-webkit-box-orient:horizontal;-webkit-line-clamp:none}.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:flex{display:flex}.sm\\:inline-flex{display:inline-flex}.sm\\:hidden{display:none}.sm\\:h-10{height:2.5rem}.sm\\:h-11{height:2.75rem}.sm\\:h-3\\.5{height:.875rem}.sm\\:h-6{height:1.5rem}.sm\\:h-8{height:2rem}.sm\\:h-9{height:2.25rem}.sm\\:max-h-\\[58vh\\]{max-height:58vh}.sm\\:max-h-\\[calc\\(100dvh-3rem\\)\\]{max-height:calc(100dvh - 3rem)}.sm\\:max-h-\\[calc\\(100vh-3rem\\)\\]{max-height:calc(100vh - 3rem)}.sm\\:min-h-\\[340px\\]{min-height:340px}.sm\\:w-10{width:2.5rem}.sm\\:w-11{width:2.75rem}.sm\\:w-3\\.5{width:.875rem}.sm\\:w-6{width:1.5rem}.sm\\:w-auto{width:auto}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:gap-2{gap:.5rem}.sm\\:gap-2\\.5{gap:.625rem}.sm\\:gap-3{gap:.75rem}.sm\\:gap-3\\.5{gap:.875rem}.sm\\:gap-4{gap:1rem}.sm\\:space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.sm\\:self-auto{align-self:auto}.sm\\:self-center{align-self:center}.sm\\:rounded-xl{border-radius:.75rem}.sm\\:p-2{padding:.5rem}.sm\\:p-3{padding:.75rem}.sm\\:p-4{padding:1rem}.sm\\:p-5{padding:1.25rem}.sm\\:p-6{padding:1.5rem}.sm\\:px-2\\.5{padding-left:.625rem;padding-right:.625rem}.sm\\:px-3\\.5{padding-left:.875rem;padding-right:.875rem}.sm\\:px-4{padding-left:1rem;padding-right:1rem}.sm\\:px-6{padding-left:1.5rem;padding-right:1.5rem}.sm\\:py-1{padding-top:.25rem;padding-bottom:.25rem}.sm\\:py-16{padding-top:4rem;padding-bottom:4rem}.sm\\:pb-0{padding-bottom:0}.sm\\:pb-32{padding-bottom:8rem}.sm\\:pb-4{padding-bottom:1rem}.sm\\:pt-0{padding-top:0}.sm\\:pt-3{padding-top:.75rem}.sm\\:text-left{text-align:left}.sm\\:text-\\[11px\\]{font-size:11px}.sm\\:text-base{font-size:1rem;line-height:1.5rem}.sm\\:text-sm{font-size:.875rem;line-height:1.25rem}.sm\\:text-xl{font-size:1.25rem;line-height:1.75rem}.sm\\:text-xs{font-size:.75rem;line-height:1rem}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}.md\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.md\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.md\\:grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}.md\\:flex-row{flex-direction:row}.md\\:items-center{align-items:center}.md\\:p-6{padding:1.5rem}}@media(min-width:1024px){.lg\\:inline{display:inline}.lg\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.lg\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.lg\\:p-8{padding:2rem}.lg\\:px-8{padding-left:2rem;padding-right:2rem}}', Eo = Cr({
  component: Bo,
  styles: ta,
  onHassChange: (e) => w.getState().setHass(e)
}), jo = ({
  hass: e,
  config: t
}) => {
  const r = w((C) => C.hass), o = w((C) => C.selectedBrands), n = w((C) => C.selectedVersions), s = w((C) => C.submitting), i = w((C) => C.errors), l = w((C) => C.subscribeFleet), c = w((C) => C.setSelectedBrand), m = w((C) => C.setSelectedVersion), d = w((C) => C.fleetNodes), p = w((C) => C.flashNode), b = w((C) => C.flashEntity), u = w((C) => C.focusNode), f = w((C) => C.probeNode), [_, x] = W.useState(!1), N = e || r, h = W.useMemo(() => {
    if (d.length) {
      if (t?.mac) {
        const C = t.mac.replace(/[:-]/g, "").toLowerCase(), Z = d.find((Fe) => Fe.clean_mac.toLowerCase() === C);
        if (Z) return Z;
      }
      if (t?.entity) {
        const C = t.entity, Z = d.find(
          (Fe) => Fe.entry_id === C || C.includes(Fe.clean_mac)
        );
        if (Z) return Z;
      }
      return d[0];
    }
  }, [d, t?.mac, t?.entity]), y = W.useMemo(() => {
    if (t?.entity) return t.entity;
    if (h) return h.node_id;
    if (N?.states) {
      const C = Object.keys(N.states).find(
        (Z) => Z.includes("openhvac") || Z.startsWith("sensor.openhvac_") || Z.startsWith("climate.openhvac_")
      );
      if (C) return C;
    }
  }, [t?.entity, h, N?.states]), S = y && N?.states ? N.states[y] : void 0, g = S?.attributes || {}, L = h ? h.node_id : y || "openhvac", V = h ? h.is_online !== !1 : !!(S && S.state !== "unavailable"), R = Math.min(
    Math.max(h ? h.ota_progress : g.update_percentage ?? 0, 0),
    100
  ), O = !!(h ? h.ota_in_progress || s[L] : g.in_progress || y && s[y]), k = (h ? h.brand : g.current_brand || "mitsubishi").toLowerCase(), M = (h ? h.installed_version : g.installed_version) || "v1.0.0", A = (h ? h.latest_version : g.latest_version) || M, T = h ? `Rev ${h.board_rev}` : g.hw_revision || "Rev 1.0", te = h ? h.active_slot : g.active_partition || "ota_0", v = (h ? h.status_message : g.status_message) || (O ? `Flashing target partition (${R}%)...` : "Idle"), P = h && h.available_brands && h.available_brands.length > 0 ? h.available_brands : g.available_brands && g.available_brands.length > 0 ? g.available_brands : [k], U = h && h.available_versions && h.available_versions.length > 0 ? h.available_versions : g.available_versions && g.available_versions.length > 0 ? g.available_versions : [];
  if (G(() => {
    let C;
    return l().then((Z) => {
      C = Z;
    }), () => {
      C && C();
    };
  }, [l]), G(() => {
    if (!_) return;
    const C = h?.clean_mac || g.node_id || g.clean_mac;
    if (C)
      return f(h?.entry_id || g.entry_id || C), u(C), () => {
        u(null);
      };
  }, [_, h, g.node_id, g.clean_mac, g.entry_id, u, f]), G(() => {
    if (L) {
      if (!o[L] && P.length > 0) {
        const C = P.includes(k) ? k : P[0];
        c(L, C);
      }
      n[L] || m(L, A);
    }
  }, [
    L,
    o,
    n,
    P,
    U,
    k,
    A,
    c,
    m
  ]), !N)
    return /* @__PURE__ */ a("div", { className: "p-4 text-xs text-ha-muted", children: "Connecting to Home Assistant..." });
  if (!h && !S)
    return /* @__PURE__ */ a("div", { className: "p-4 text-xs text-ha-muted", children: "Searching for OpenHVAC controllers..." });
  const Q = o[L] || k, X = n[L] || A, re = !!s[L], Qe = i[L], xe = t?.title || h?.name || g.device_name || (h?.mac_suffix ? `OpenHVAC — ${h.mac_suffix}` : "OpenHVAC"), ra = [
    h?.serial_number || g.serial_number ? `SN: ${h?.serial_number || g.serial_number}` : "Firmware Manager",
    h?.area || g.area ? `Area: ${h?.area || g.area}` : null,
    h?.host || g.ip_address ? h?.host || g.ip_address : null
  ].filter(Boolean), aa = () => {
    h ? p(h) : y && b(y, Q, X);
  }, { hasUpdate: Me } = vt(M, A), pe = W.useMemo(() => h || d.find(
    (C) => C.entry_id === g.entry_id || C.clean_mac === g.clean_mac || g.mac_suffix && C.mac_suffix === g.mac_suffix
  ) || {
    entry_id: y || "openhvac",
    node_id: g.node_id || y || "openhvac",
    name: xe,
    area: g.area || null,
    mac: g.mac || "N/A",
    clean_mac: g.clean_mac || "N/A",
    mac_suffix: g.mac_suffix || "",
    serial_number: g.serial_number || "",
    host: g.ip_address || "N/A",
    ota_port: 3232,
    model: g.model || "OPENHVAC",
    board_rev: T,
    brand: k,
    target_brand: Q,
    installed_version: M,
    latest_version: A,
    active_slot: te,
    available_brands: P,
    available_versions: U,
    is_online: V,
    ota_in_progress: O,
    ota_progress: R,
    status_message: v,
    is_verbose_debug: g.is_verbose_debug,
    telemetry_state: g.telemetry_state || (V ? "eco" : "off"),
    presence_state: g.presence_state || (V ? "online" : "offline"),
    last_seen: g.last_seen || null,
    last_seen_formatted: g.last_seen_formatted || null,
    last_seen_time: g.last_seen_time || null,
    advanced_telemetry: g.advanced_telemetry || {},
    ota_state: "idle",
    action_state: "idle"
  }, [
    h,
    d,
    g,
    y,
    xe,
    T,
    k,
    Q,
    M,
    A,
    te,
    P,
    U,
    V,
    O,
    R,
    v
  ]);
  return /* @__PURE__ */ a($e, { padding: "default", className: "space-y-4 select-none overflow-hidden", children: [
    /* @__PURE__ */ a(
      vo,
      {
        icon: /* @__PURE__ */ a("div", { className: "h-8 w-8 rounded-lg bg-ha-card-subtle border border-ha-border flex items-center justify-center p-1.5 shrink-0 shadow-inner", children: /* @__PURE__ */ a(ea, { className: "h-4 w-auto" }) }),
        title: xe,
        subtitle: ra.join(" • "),
        actions: /* @__PURE__ */ a(D, { children: [
          /* @__PURE__ */ a(xo, { rev: T }),
          /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              onClick: () => x(!_),
              className: `p-1.5 rounded-lg border transition ${_ ? "bg-amber-500/20 text-amber-300 border-amber-500/50" : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-border/40 hover:text-ha-text"}`,
              title: "Toggle Live Hardware & Telemetry Inspector",
              children: /* @__PURE__ */ a(be, { className: "h-4 w-4" })
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ a("div", { className: "flex flex-wrap items-center gap-1.5", children: [
      g.mac_suffix && /* @__PURE__ */ a("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-ha-card-subtle text-ha-text border border-ha-border", children: [
        "SN: ",
        g.mac_suffix
      ] }),
      /* @__PURE__ */ a(
        uo,
        {
          isOnline: V,
          hasUpdate: Me,
          hasError: V && !!(pe?.advanced_telemetry?.power_fault || pe?.advanced_telemetry?.cable_disconnected || pe?.advanced_telemetry?.polarity_reversed)
        }
      ),
      /* @__PURE__ */ a(po, { brand: k }),
      /* @__PURE__ */ a(go, { slot: te }),
      /* @__PURE__ */ a(ho, { version: M, hasUpdate: Me }),
      Me && g.release_scope && /* @__PURE__ */ a(fo, { scope: g.release_scope }),
      Me && g.is_prerelease && /* @__PURE__ */ a(bo, {}),
      /* @__PURE__ */ a("span", { className: "text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 font-medium", children: [
        /* @__PURE__ */ a(lt, { className: "h-3 w-3" }),
        " CRC-32 OK"
      ] })
    ] }),
    _ && /* @__PURE__ */ a(
      Jr,
      {
        node: pe,
        onClose: () => x(!1)
      }
    ),
    /* @__PURE__ */ a(
      jr,
      {
        isOnline: V,
        lastSeen: pe?.last_seen || g.last_seen,
        lastSeenFormatted: pe?.last_seen_formatted,
        children: /* @__PURE__ */ a(
          Xr,
          {
            id: L,
            currentBrand: k,
            currentVersion: M,
            latestVersion: A,
            availableBrands: P,
            availableBrandDescriptors: h?.available_brand_descriptors || g.available_brand_descriptors,
            availableVersions: U,
            brandAvailableVersions: h?.brand_available_versions || g.brand_available_versions,
            isOnline: V,
            isFlashing: O,
            progress: R,
            statusMessage: v,
            selectedBrand: Q,
            selectedVersion: X,
            isSubmitting: re,
            errorMessage: Qe,
            onBrandChange: (C) => c(L, C),
            onVersionChange: (C) => m(L, C),
            onFlash: aa,
            buttonLabel: "Flash Engine via LAN",
            compact: !0
          }
        )
      }
    )
  ] });
}, Oo = Cr({
  component: jo,
  styles: ta,
  cardSize: 4,
  getStubConfig: (e, t) => {
    if (t && t.length > 0) {
      const r = t.find(
        (o) => o.includes("openhvac") || o.startsWith("sensor.openhvac_")
      );
      return r ? { entity: r } : { entity: t[0] };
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
  customElements.get("openhvac-card") || customElements.define("openhvac-card", Oo);
} catch {
}
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", Eo);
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
  Ga as HassErrorBoundary,
  Oo as OpenHVACCard,
  Eo as OpenHVACPanel,
  Nr as PortalContext,
  Ka as PortalProvider,
  Qa as adoptStylesheet,
  Za as createAdoptedStylesheet,
  Cr as createHassElement,
  Wa as usePortalContainer
};
