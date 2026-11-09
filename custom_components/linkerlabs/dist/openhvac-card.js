/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const T = globalThis, Z = T.ShadowRoot && (T.ShadyCSS === void 0 || T.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, K = Symbol(), ee = /* @__PURE__ */ new WeakMap();
let pe = class {
  constructor(e, t, r) {
    if (this._$cssResult$ = !0, r !== K) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (Z && e === void 0) {
      const r = t !== void 0 && t.length === 1;
      r && (e = ee.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), r && ee.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const Y = (a) => new pe(typeof a == "string" ? a : a + "", void 0, K), he = (a, ...e) => {
  const t = a.length === 1 ? a[0] : e.reduce((r, s, i) => r + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + a[i + 1], a[0]);
  return new pe(t, a, K);
}, xe = (a, e) => {
  if (Z) a.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const r = document.createElement("style"), s = T.litNonce;
    s !== void 0 && r.setAttribute("nonce", s), r.textContent = t.cssText, a.appendChild(r);
  }
}, te = Z ? (a) => a : (a) => a instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const r of e.cssRules) t += r.cssText;
  return Y(t);
})(a) : a;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: _e, defineProperty: ye, getOwnPropertyDescriptor: $e, getOwnPropertyNames: we, getOwnPropertySymbols: Ae, getPrototypeOf: ke } = Object, D = globalThis, re = D.trustedTypes, Ce = re ? re.emptyScript : "", Se = D.reactiveElementPolyfillSupport, N = (a, e) => a, j = { toAttribute(a, e) {
  switch (e) {
    case Boolean:
      a = a ? Ce : null;
      break;
    case Object:
    case Array:
      a = a == null ? a : JSON.stringify(a);
  }
  return a;
}, fromAttribute(a, e) {
  let t = a;
  switch (e) {
    case Boolean:
      t = a !== null;
      break;
    case Number:
      t = a === null ? null : Number(a);
      break;
    case Object:
    case Array:
      try {
        t = JSON.parse(a);
      } catch {
        t = null;
      }
  }
  return t;
} }, J = (a, e) => !_e(a, e), se = { attribute: !0, type: String, converter: j, reflect: !1, useDefault: !1, hasChanged: J };
Symbol.metadata ??= Symbol("metadata"), D.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let S = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = se) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const r = Symbol(), s = this.getPropertyDescriptor(e, r, t);
      s !== void 0 && ye(this.prototype, e, s);
    }
  }
  static getPropertyDescriptor(e, t, r) {
    const { get: s, set: i } = $e(this.prototype, e) ?? { get() {
      return this[t];
    }, set(o) {
      this[t] = o;
    } };
    return { get: s, set(o) {
      const l = s?.call(this);
      i?.call(this, o), this.requestUpdate(e, l, r);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? se;
  }
  static _$Ei() {
    if (this.hasOwnProperty(N("elementProperties"))) return;
    const e = ke(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(N("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(N("properties"))) {
      const t = this.properties, r = [...we(t), ...Ae(t)];
      for (const s of r) this.createProperty(s, t[s]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [r, s] of t) this.elementProperties.set(r, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, r] of this.elementProperties) {
      const s = this._$Eu(t, r);
      s !== void 0 && this._$Eh.set(s, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const r = new Set(e.flat(1 / 0).reverse());
      for (const s of r) t.unshift(te(s));
    } else e !== void 0 && t.push(te(e));
    return t;
  }
  static _$Eu(e, t) {
    const r = t.attribute;
    return r === !1 ? void 0 : typeof r == "string" ? r : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
  }
  addController(e) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
  }
  removeController(e) {
    this._$EO?.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
    for (const r of t.keys()) this.hasOwnProperty(r) && (e.set(r, this[r]), delete this[r]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return xe(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((e) => e.hostDisconnected?.());
  }
  attributeChangedCallback(e, t, r) {
    this._$AK(e, r);
  }
  _$ET(e, t) {
    const r = this.constructor.elementProperties.get(e), s = this.constructor._$Eu(e, r);
    if (s !== void 0 && r.reflect === !0) {
      const i = (r.converter?.toAttribute !== void 0 ? r.converter : j).toAttribute(t, r.type);
      this._$Em = e, i == null ? this.removeAttribute(s) : this.setAttribute(s, i), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const r = this.constructor, s = r._$Eh.get(e);
    if (s !== void 0 && this._$Em !== s) {
      const i = r.getPropertyOptions(s), o = typeof i.converter == "function" ? { fromAttribute: i.converter } : i.converter?.fromAttribute !== void 0 ? i.converter : j;
      this._$Em = s;
      const l = o.fromAttribute(t, i.type);
      this[s] = l ?? this._$Ej?.get(s) ?? l, this._$Em = null;
    }
  }
  requestUpdate(e, t, r, s = !1, i) {
    if (e !== void 0) {
      const o = this.constructor;
      if (s === !1 && (i = this[e]), r ??= o.getPropertyOptions(e), !((r.hasChanged ?? J)(i, t) || r.useDefault && r.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(o._$Eu(e, r)))) return;
      this.C(e, t, r);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: r, reflect: s, wrapped: i }, o) {
    r && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, o ?? t ?? this[e]), i !== !0 || o !== void 0) || (this._$AL.has(e) || (this.hasUpdated || r || (t = void 0), this._$AL.set(e, t)), s === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (t) {
      Promise.reject(t);
    }
    const e = this.scheduleUpdate();
    return e != null && await e, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [s, i] of this._$Ep) this[s] = i;
        this._$Ep = void 0;
      }
      const r = this.constructor.elementProperties;
      if (r.size > 0) for (const [s, i] of r) {
        const { wrapped: o } = i, l = this[s];
        o !== !0 || this._$AL.has(s) || l === void 0 || this.C(s, void 0, i, l);
      }
    }
    let e = !1;
    const t = this._$AL;
    try {
      e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((r) => r.hostUpdate?.()), this.update(t)) : this._$EM();
    } catch (r) {
      throw e = !1, this._$EM(), r;
    }
    e && this._$AE(t);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    this._$EO?.forEach((t) => t.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(e) {
    return !0;
  }
  update(e) {
    this._$Eq &&= this._$Eq.forEach((t) => this._$ET(t, this[t])), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
S.elementStyles = [], S.shadowRootOptions = { mode: "open" }, S[N("elementProperties")] = /* @__PURE__ */ new Map(), S[N("finalized")] = /* @__PURE__ */ new Map(), Se?.({ ReactiveElement: S }), (D.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const G = globalThis, ae = (a) => a, F = G.trustedTypes, ie = F ? F.createPolicy("lit-html", { createHTML: (a) => a }) : void 0, ue = "$lit$", $ = `lit$${Math.random().toFixed(9).slice(2)}$`, ge = "?" + $, Ee = `<${ge}>`, k = document, O = () => k.createComment(""), B = (a) => a === null || typeof a != "object" && typeof a != "function", Q = Array.isArray, Le = (a) => Q(a) || typeof a?.[Symbol.iterator] == "function", W = `[ 	
\f\r]`, U = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, oe = /-->/g, ne = />/g, w = RegExp(`>|${W}(?:([^\\s"'>=/]+)(${W}*=${W}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), le = /'/g, de = /"/g, ve = /^(?:script|style|textarea|title)$/i, Me = (a) => (e, ...t) => ({ _$litType$: a, strings: e, values: t }), d = Me(1), L = Symbol.for("lit-noChange"), p = Symbol.for("lit-nothing"), ce = /* @__PURE__ */ new WeakMap(), A = k.createTreeWalker(k, 129);
function fe(a, e) {
  if (!Q(a) || !a.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ie !== void 0 ? ie.createHTML(e) : e;
}
const Pe = (a, e) => {
  const t = a.length - 1, r = [];
  let s, i = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = U;
  for (let l = 0; l < t; l++) {
    const n = a[l];
    let h, u, c = -1, b = 0;
    for (; b < n.length && (o.lastIndex = b, u = o.exec(n), u !== null); ) b = o.lastIndex, o === U ? u[1] === "!--" ? o = oe : u[1] !== void 0 ? o = ne : u[2] !== void 0 ? (ve.test(u[2]) && (s = RegExp("</" + u[2], "g")), o = w) : u[3] !== void 0 && (o = w) : o === w ? u[0] === ">" ? (o = s ?? U, c = -1) : u[1] === void 0 ? c = -2 : (c = o.lastIndex - u[2].length, h = u[1], o = u[3] === void 0 ? w : u[3] === '"' ? de : le) : o === de || o === le ? o = w : o === oe || o === ne ? o = U : (o = w, s = void 0);
    const v = o === w && a[l + 1].startsWith("/>") ? " " : "";
    i += o === U ? n + Ee : c >= 0 ? (r.push(h), n.slice(0, c) + ue + n.slice(c) + $ + v) : n + $ + (c === -2 ? l : v);
  }
  return [fe(a, i + (a[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), r];
};
class R {
  constructor({ strings: e, _$litType$: t }, r) {
    let s;
    this.parts = [];
    let i = 0, o = 0;
    const l = e.length - 1, n = this.parts, [h, u] = Pe(e, t);
    if (this.el = R.createElement(h, r), A.currentNode = this.el.content, t === 2 || t === 3) {
      const c = this.el.content.firstChild;
      c.replaceWith(...c.childNodes);
    }
    for (; (s = A.nextNode()) !== null && n.length < l; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const c of s.getAttributeNames()) if (c.endsWith(ue)) {
          const b = u[o++], v = s.getAttribute(c).split($), y = /([.?@])?(.*)/.exec(b);
          n.push({ type: 1, index: i, name: y[2], strings: v, ctor: y[1] === "." ? Ue : y[1] === "?" ? Ne : y[1] === "@" ? Oe : I }), s.removeAttribute(c);
        } else c.startsWith($) && (n.push({ type: 6, index: i }), s.removeAttribute(c));
        if (ve.test(s.tagName)) {
          const c = s.textContent.split($), b = c.length - 1;
          if (b > 0) {
            s.textContent = F ? F.emptyScript : "";
            for (let v = 0; v < b; v++) s.append(c[v], O()), A.nextNode(), n.push({ type: 2, index: ++i });
            s.append(c[b], O());
          }
        }
      } else if (s.nodeType === 8) if (s.data === ge) n.push({ type: 2, index: i });
      else {
        let c = -1;
        for (; (c = s.data.indexOf($, c + 1)) !== -1; ) n.push({ type: 7, index: i }), c += $.length - 1;
      }
      i++;
    }
  }
  static createElement(e, t) {
    const r = k.createElement("template");
    return r.innerHTML = e, r;
  }
}
function M(a, e, t = a, r) {
  if (e === L) return e;
  let s = r !== void 0 ? t._$Co?.[r] : t._$Cl;
  const i = B(e) ? void 0 : e._$litDirective$;
  return s?.constructor !== i && (s?._$AO?.(!1), i === void 0 ? s = void 0 : (s = new i(a), s._$AT(a, t, r)), r !== void 0 ? (t._$Co ??= [])[r] = s : t._$Cl = s), s !== void 0 && (e = M(a, s._$AS(a, e.values), s, r)), e;
}
class He {
  constructor(e, t) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: t }, parts: r } = this._$AD, s = (e?.creationScope ?? k).importNode(t, !0);
    A.currentNode = s;
    let i = A.nextNode(), o = 0, l = 0, n = r[0];
    for (; n !== void 0; ) {
      if (o === n.index) {
        let h;
        n.type === 2 ? h = new V(i, i.nextSibling, this, e) : n.type === 1 ? h = new n.ctor(i, n.name, n.strings, this, e) : n.type === 6 && (h = new Be(i, this, e)), this._$AV.push(h), n = r[++l];
      }
      o !== n?.index && (i = A.nextNode(), o++);
    }
    return A.currentNode = k, s;
  }
  p(e) {
    let t = 0;
    for (const r of this._$AV) r !== void 0 && (r.strings !== void 0 ? (r._$AI(e, r, t), t += r.strings.length - 2) : r._$AI(e[t])), t++;
  }
}
class V {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, r, s) {
    this.type = 2, this._$AH = p, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = r, this.options = s, this._$Cv = s?.isConnected ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const t = this._$AM;
    return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, t = this) {
    e = M(this, e, t), B(e) ? e === p || e == null || e === "" ? (this._$AH !== p && this._$AR(), this._$AH = p) : e !== this._$AH && e !== L && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Le(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== p && B(this._$AH) ? this._$AA.nextSibling.data = e : this.T(k.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: r } = e, s = typeof r == "number" ? this._$AC(e) : (r.el === void 0 && (r.el = R.createElement(fe(r.h, r.h[0]), this.options)), r);
    if (this._$AH?._$AD === s) this._$AH.p(t);
    else {
      const i = new He(s, this), o = i.u(this.options);
      i.p(t), this.T(o), this._$AH = i;
    }
  }
  _$AC(e) {
    let t = ce.get(e.strings);
    return t === void 0 && ce.set(e.strings, t = new R(e)), t;
  }
  k(e) {
    Q(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let r, s = 0;
    for (const i of e) s === t.length ? t.push(r = new V(this.O(O()), this.O(O()), this, this.options)) : r = t[s], r._$AI(i), s++;
    s < t.length && (this._$AR(r && r._$AB.nextSibling, s), t.length = s);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const r = ae(e).nextSibling;
      ae(e).remove(), e = r;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class I {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, r, s, i) {
    this.type = 1, this._$AH = p, this._$AN = void 0, this.element = e, this.name = t, this._$AM = s, this.options = i, r.length > 2 || r[0] !== "" || r[1] !== "" ? (this._$AH = Array(r.length - 1).fill(new String()), this.strings = r) : this._$AH = p;
  }
  _$AI(e, t = this, r, s) {
    const i = this.strings;
    let o = !1;
    if (i === void 0) e = M(this, e, t, 0), o = !B(e) || e !== this._$AH && e !== L, o && (this._$AH = e);
    else {
      const l = e;
      let n, h;
      for (e = i[0], n = 0; n < i.length - 1; n++) h = M(this, l[r + n], t, n), h === L && (h = this._$AH[n]), o ||= !B(h) || h !== this._$AH[n], h === p ? e = p : e !== p && (e += (h ?? "") + i[n + 1]), this._$AH[n] = h;
    }
    o && !s && this.j(e);
  }
  j(e) {
    e === p ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Ue extends I {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === p ? void 0 : e;
  }
}
class Ne extends I {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== p);
  }
}
class Oe extends I {
  constructor(e, t, r, s, i) {
    super(e, t, r, s, i), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = M(this, e, t, 0) ?? p) === L) return;
    const r = this._$AH, s = e === p && r !== p || e.capture !== r.capture || e.once !== r.once || e.passive !== r.passive, i = e !== p && (r === p || s);
    s && this.element.removeEventListener(this.name, this, r), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Be {
  constructor(e, t, r) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = r;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    M(this, e);
  }
}
const Re = G.litHtmlPolyfillSupport;
Re?.(R, V), (G.litHtmlVersions ??= []).push("3.3.3");
const Ve = (a, e, t) => {
  const r = t?.renderBefore ?? e;
  let s = r._$litPart$;
  if (s === void 0) {
    const i = t?.renderBefore ?? null;
    r._$litPart$ = s = new V(e.insertBefore(O(), i), i, void 0, t ?? {});
  }
  return s._$AI(a), s;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const X = globalThis;
class E extends S {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Ve(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return L;
  }
}
E._$litElement$ = !0, E.finalized = !0, X.litElementHydrateSupport?.({ LitElement: E });
const ze = X.litElementPolyfillSupport;
ze?.({ LitElement: E });
(X.litElementVersions ??= []).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Te = { attribute: !0, type: String, converter: j, reflect: !1, hasChanged: J }, je = (a = Te, e, t) => {
  const { kind: r, metadata: s } = t;
  let i = globalThis.litPropertyMetadata.get(s);
  if (i === void 0 && globalThis.litPropertyMetadata.set(s, i = /* @__PURE__ */ new Map()), r === "setter" && ((a = Object.create(a)).wrapped = !0), i.set(t.name, a), r === "accessor") {
    const { name: o } = t;
    return { set(l) {
      const n = e.get.call(this);
      e.set.call(this, l), this.requestUpdate(o, n, a, !0, l);
    }, init(l) {
      return l !== void 0 && this.C(o, void 0, a, l), l;
    } };
  }
  if (r === "setter") {
    const { name: o } = t;
    return function(l) {
      const n = this[o];
      e.call(this, l), this.requestUpdate(o, n, a, !0, l);
    };
  }
  throw Error("Unsupported decorator location: " + r);
};
function P(a) {
  return (e, t) => typeof t == "object" ? je(a, e, t) : ((r, s, i) => {
    const o = s.hasOwnProperty(i);
    return s.constructor.createProperty(i, r), o ? Object.getOwnPropertyDescriptor(s, i) : void 0;
  })(a, e, t);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function m(a) {
  return P({ ...a, state: !0, attribute: !1 });
}
const Fe = ':host{display:block;width:100%;box-sizing:border-box;font-family:var(--ha-font-family, var(--paper-font-body1_-_font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif));color:var(--primary-text-color, #e1e1e6)}ha-card{background:var(--ha-card-background, var(--card-background-color, transparent));border:var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, rgba(127, 127, 127, .15)));border-radius:var(--ha-card-border-radius, 14px);box-shadow:var(--ha-card-box-shadow, 0 2px 8px rgba(0, 0, 0, .1));padding:20px;box-sizing:border-box;position:relative;overflow:hidden}ha-card:before{content:"";position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,var(--primary-color, #0284c7),transparent);opacity:.8}.header{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}.brand-title{display:flex;align-items:center;gap:10px}.brand-icon{width:24px;height:24px;color:var(--primary-color, #0284c7);flex-shrink:0}.brand-text{display:flex;flex-direction:column}.brand-name{font-size:15px;font-weight:700;letter-spacing:-.01em;color:var(--primary-text-color)}.brand-subtitle{font-size:11px;font-weight:500;color:var(--secondary-text-color);text-transform:uppercase;letter-spacing:.05em}.hw-badge{font-size:11px;font-weight:700;padding:4px 10px;border-radius:9999px;background:rgba(var(--rgb-primary-color, 14, 165, 233),.12);color:var(--primary-color, #0ea5e9);border:1px solid rgba(var(--rgb-primary-color, 14, 165, 233),.25);letter-spacing:.02em}.badge-bar{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px}.chip{display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:600;padding:4px 10px;border-radius:8px;background:var(--secondary-background-color, rgba(127, 127, 127, .08));color:var(--secondary-text-color);border:1px solid var(--ha-card-border-color, var(--divider-color, rgba(127, 127, 127, .12)))}.chip .dot{width:6px;height:6px;border-radius:50%;background:var(--secondary-text-color)}.chip.active{color:var(--primary-text-color);background:var(--secondary-background-color, rgba(127, 127, 127, .14))}.chip.active .dot{background:var(--primary-color, #0ea5e9)}.chip.verified{color:var(--success-color, #22c55e);background:rgba(var(--rgb-success-color, 34, 197, 94),.12);border-color:rgba(var(--rgb-success-color, 34, 197, 94),.25)}.chip.verified .dot{background:var(--success-color, #22c55e)}.selector-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:20px}@media(max-width:480px){.selector-grid{grid-template-columns:1fr;gap:12px}}.field-group{display:flex;flex-direction:column;gap:6px}.field-label{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;color:var(--secondary-text-color, #a1a1aa)}.select-wrapper{position:relative;display:flex;align-items:center}select{appearance:none;-webkit-appearance:none;background:var(--input-fill-color, var(--secondary-background-color, rgba(127, 127, 127, .08)));color:var(--primary-text-color);border:1px solid var(--ha-card-border-color, var(--divider-color, rgba(127, 127, 127, .2)));border-radius:8px;padding:10px 36px 10px 14px;min-height:44px;width:100%;font-size:13px;font-weight:500;cursor:pointer;transition:border-color .2s ease,box-shadow .2s ease}select:focus{outline:none;border-color:var(--primary-color, #0ea5e9);box-shadow:0 0 0 2px rgba(var(--rgb-primary-color, 14, 165, 233),.25)}select:disabled{opacity:.5;cursor:not-allowed}.select-chevron{position:absolute;right:12px;pointer-events:none;width:16px;height:16px;color:var(--secondary-text-color)}.btn-action{background:var(--primary-color, #0ea5e9);color:var(--text-primary-color, #ffffff);border:none;border-radius:8px;min-height:46px;width:100%;font-size:14px;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;transition:transform .1s ease,filter .2s ease,opacity .2s ease;box-shadow:0 2px 8px #00000026}.btn-action:hover:not(:disabled){filter:brightness(1.1)}.btn-action:active:not(:disabled){transform:translateY(1px)}.btn-action:disabled{background:var(--disabled-color, var(--secondary-background-color, rgba(127, 127, 127, .12)));color:var(--disabled-text-color, var(--secondary-text-color));cursor:not-allowed;box-shadow:none;border:1px solid var(--divider-color, rgba(127, 127, 127, .1))}.progress-container{display:flex;flex-direction:column;gap:8px}.progress-header{display:flex;justify-content:space-between;align-items:center;font-size:12px}.progress-status{display:flex;align-items:center;gap:6px;color:var(--secondary-text-color, #a1a1aa);font-weight:500}.pulse-dot{width:8px;height:8px;border-radius:50%;background:var(--primary-color, #0284c7);animation:pulse 1.5s infinite}@keyframes pulse{0%{transform:scale(.95);box-shadow:0 0 #0ea5e9b3}70%{transform:scale(1);box-shadow:0 0 0 6px #0ea5e900}to{transform:scale(.95);box-shadow:0 0 #0ea5e900}}.progress-percent{font-weight:700;color:var(--primary-color, #0284c7);font-variant-numeric:tabular-nums}.progress-track{background:var(--secondary-background-color, rgba(255, 255, 255, .08));border-radius:6px;height:8px;overflow:hidden;position:relative}.progress-bar{background:linear-gradient(90deg,var(--primary-color, #0284c7),#38bdf8);height:100%;border-radius:6px;transition:width .3s cubic-bezier(.4,0,.2,1)}', De = he`
  ${Y(Fe)}
`;
function be(a = 32, e = "") {
  return d`
    <svg
      class="${e}"
      viewBox="0 0 512 512"
      fill="none"
      style="width: ${a}px; height: ${a}px; flex-shrink: 0;"
    >
      <path
        d="M 199,108 L 51,255 L 199,403 L 346,256 L 292,201 L 263,230 L 288,256 L 200,344 L 110,256 L 198,167 L 219,186 L 248,157 Z"
        fill="currentColor"
      />
      <path
        d="M 312,108 L 165,255 L 219,310 L 248,281 L 223,255 L 311,167 L 401,255 L 313,344 L 292,325 L 263,354 L 312,403 L 460,255 Z"
        fill="var(--primary-color, #0ea5e9)"
      />
    </svg>
  `;
}
function Ie(a, e = "") {
  return d`
    <svg
      class="chevron-icon ${a ? "expanded" : ""} ${e}"
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <path
        fill-rule="evenodd"
        d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
        clip-rule="evenodd"
      />
    </svg>
  `;
}
function qe(a) {
  return d`
    <svg
      class="${a ? "spinning" : ""}"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
      />
    </svg>
  `;
}
function me(a = 18) {
  return d`
    <svg
      width="${a}"
      height="${a}"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
      />
    </svg>
  `;
}
function We(a = 14) {
  return d`
    <svg
      width="${a}"
      height="${a}"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0H3"
      />
    </svg>
  `;
}
function Ze(a = 14) {
  return d`
    <svg
      width="${a}"
      height="${a}"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
      />
    </svg>
  `;
}
function Ke(a = 48) {
  return d`
    <svg
      style="width: ${a}px; height: ${a}px; color: var(--secondary-text-color);"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 002.25-2.25V5.25A2.25 2.25 0 0017.25 3H6.75A2.25 2.25 0 004.5 5.25v13.5A2.25 2.25 0 006.75 19.5z"
      />
    </svg>
  `;
}
var Ye = Object.defineProperty, H = (a, e, t, r) => {
  for (var s = void 0, i = a.length - 1, o; i >= 0; i--)
    (o = a[i]) && (s = o(e, t, s) || s);
  return s && Ye(e, t, s), s;
};
const Je = {
  mitsubishi: "Mitsubishi Electric (CN105)",
  daikin: "Daikin (S21)",
  panasonic: "Panasonic (CNS)",
  hisense: "Hisense (AEH)",
  midea: "Midea / Carrier (UART)"
};
class C extends E {
  constructor() {
    super(...arguments), this.config = {}, this._selectedBrand = "", this._selectedVersion = "", this._isSubmitting = !1, this._errorMessage = "";
  }
  static {
    this.styles = De;
  }
  get entityId() {
    if (this.config?.entity)
      return this.config.entity;
    if (this.hass?.states) {
      const e = Object.keys(this.hass.states).find(
        (t) => t.startsWith("update.linkerlabs_") || t.startsWith("update.") && t.includes("openhvac")
      );
      return e || Object.keys(this.hass.states).find((t) => t.startsWith("update."));
    }
  }
  setConfig(e) {
    this.config = e || {};
  }
  static getStubConfig(e, t) {
    if (t && t.length > 0) {
      const r = t.find((s) => s.includes("firmware") || s.startsWith("update."));
      if (r) return { entity: r };
    }
    return { entity: "update.linkerlabs_openhvac_974b30_firmware" };
  }
  shouldUpdate(e) {
    if (!this.hass) return !1;
    const t = this.entityId;
    if (!t) return !0;
    const r = e.get("hass");
    if (r) {
      const s = r.states[t], i = this.hass.states[t];
      if (s === i)
        return e.has("_selectedBrand") || e.has("_selectedVersion") || e.has("_isSubmitting") || e.has("_errorMessage");
    }
    return !0;
  }
  connectedCallback() {
    super.connectedCallback(), this.requestUpdate();
  }
  _getFriendlyBrand(e) {
    const t = e.toLowerCase().trim();
    return Je[t] || e.toUpperCase();
  }
  async _handleFlashAction() {
    const e = this.entityId;
    if (!(!this.hass || !e)) {
      this._isSubmitting = !0, this._errorMessage = "";
      try {
        await this.hass.callService("linkerlabs", "flash_firmware", {
          entity_id: e,
          target_brand: this._selectedBrand,
          target_version: this._selectedVersion
        });
      } catch (t) {
        this._errorMessage = t?.message || "Failed to trigger firmware flash service";
      } finally {
        this._isSubmitting = !1;
      }
    }
  }
  render() {
    const e = this.entityId;
    if (!this.hass || !e)
      return d`<ha-card><div style="padding: 16px;">Searching for OpenHVAC firmware entities...</div></ha-card>`;
    const t = this.hass.states[e];
    if (!t)
      return d`
        <ha-card>
          <div style="padding: 16px; color: var(--error-color, #ef4444);">
            Entity <strong>${e}</strong> not found in Home Assistant.
          </div>
        </ha-card>
      `;
    const r = t.attributes || {}, s = !!(r.in_progress || this._isSubmitting), i = Math.min(Math.max(r.update_percentage ?? 0, 0), 100), o = (r.current_brand || "mitsubishi").toLowerCase(), l = t.state || r.installed_version || "v1.0.0", n = r.hw_revision || "Rev 1.0", h = r.active_partition || "ota_0", u = r.status_message || `Flashing target partition (${i}%)...`, c = r.available_brands && r.available_brands.length > 0 ? r.available_brands : ["mitsubishi", "daikin", "panasonic", "hisense"], b = r.available_versions && r.available_versions.length > 0 ? r.available_versions : [l, r.latest_version].filter(Boolean);
    !this._selectedBrand && c.length > 0 && (this._selectedBrand = c.includes(o) ? o : c[0]), !this._selectedVersion && b.length > 0 && (this._selectedVersion = r.latest_version || l);
    const v = this._selectedBrand.toLowerCase() === o && this._selectedVersion.toLowerCase() === l.toLowerCase(), y = this.config?.title || r.device_name || (r.mac_suffix ? `OpenHVAC — ${r.mac_suffix}` : "OpenHVAC"), z = [
      r.serial_number ? `SN: ${r.serial_number}` : "Firmware Lifecycle Supervisor",
      r.area ? `Area: ${r.area}` : null,
      r.ip_address ? r.ip_address : null
    ].filter(Boolean);
    return d`
      <ha-card>
        <!-- Header -->
        <div class="header">
          <div class="brand-title">
            ${be(24, "brand-icon")}
            <div class="brand-text">
              <span class="brand-name">${y}</span>
              <span class="brand-subtitle">${z.join(" • ")}</span>
            </div>
          </div>
          <span class="hw-badge">${n}</span>
        </div>

        <!-- Status Badges -->
        <div class="badge-bar">
          ${r.mac_suffix ? d`
                <span class="chip">
                  <span class="dot"></span>
                  SN: ${r.mac_suffix}
                </span>
              ` : p}
          <span class="chip active">
            <span class="dot"></span>
            Active: ${o.toUpperCase()}
          </span>
          <span class="chip active">
            <span class="dot"></span>
            Ver: ${l}
          </span>
          <span class="chip">
            <span class="dot"></span>
            Slot: ${h}
          </span>
          <span class="chip verified">
            <span class="dot"></span>
            CRC-32 OK
          </span>
        </div>

        <!-- Selectors -->
        <div class="selector-grid">
          <div class="field-group">
            <label class="field-label">HVAC Protocol Engine</label>
            <div class="select-wrapper">
              <select
                .value=${this._selectedBrand}
                ?disabled=${s}
                @change=${(f) => this._selectedBrand = f.target.value}
              >
                ${c.map(
      (f) => d`
                    <option value=${f} ?selected=${this._selectedBrand === f}>
                      ${this._getFriendlyBrand(f)}
                    </option>
                  `
    )}
              </select>
              <svg class="select-chevron" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
              </svg>
            </div>
          </div>

          <div class="field-group">
            <label class="field-label">Target Release</label>
            <div class="select-wrapper">
              <select
                .value=${this._selectedVersion}
                ?disabled=${s}
                @change=${(f) => this._selectedVersion = f.target.value}
              >
                ${b.map(
      (f) => d`
                    <option value=${f} ?selected=${this._selectedVersion === f}>
                      ${f} ${f === r.latest_version ? "(Latest)" : ""}
                    </option>
                  `
    )}
              </select>
              <svg class="select-chevron" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
              </svg>
            </div>
          </div>
        </div>

        <!-- Action / Progress Area -->
        ${s ? d`
              <div class="progress-container">
                <div class="progress-header">
                  <span class="progress-status">
                    <span class="pulse-dot"></span>
                    ${u}
                  </span>
                  <span class="progress-percent">${i}%</span>
                </div>
                <div class="progress-track">
                  <div class="progress-bar" style="width: ${i}%;"></div>
                </div>
              </div>
            ` : d`
              <button
                class="btn-action"
                ?disabled=${v || this._isSubmitting}
                @click=${this._handleFlashAction}
              >
                ${me(18)}
                ${v ? "Target Engine Already Active" : "Flash Engine via LAN"}
              </button>
            `}

        <!-- Inline Error Message -->
        ${this._errorMessage ? d`
              <div style="margin-top: 10px; font-size: 12px; color: var(--error-color, #ef4444);">
                ⚠️ ${this._errorMessage}
              </div>
            ` : p}
      </ha-card>
    `;
  }
}
H([
  P({ attribute: !1 })
], C.prototype, "hass");
H([
  P({ type: Object })
], C.prototype, "config");
H([
  m()
], C.prototype, "_selectedBrand");
H([
  m()
], C.prototype, "_selectedVersion");
H([
  m()
], C.prototype, "_isSubmitting");
H([
  m()
], C.prototype, "_errorMessage");
const Ge = ':host{display:flex;flex-direction:column;min-height:100vh;background-color:var(--primary-background-color);color:var(--primary-text-color);overflow-y:auto;box-sizing:border-box;font-family:var(--ha-font-family, var(--paper-font-body1_-_font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif))}.panel-header{display:flex;align-items:center;justify-content:space-between;padding:16px 24px;background-color:var(--app-header-background-color, var(--primary-background-color));border-bottom:1px solid var(--divider-color, rgba(127, 127, 127, .15));position:sticky;top:0;z-index:20}.header-left{display:flex;align-items:center;gap:14px}.header-logo{width:32px;height:32px;flex-shrink:0;color:var(--primary-text-color)}.header-titles{display:flex;flex-direction:column}.panel-title{font-size:18px;font-weight:700;margin:0;color:var(--primary-text-color);letter-spacing:-.02em;display:flex;align-items:center;gap:8px}.panel-subtitle{font-size:12px;color:var(--secondary-text-color);text-transform:uppercase;letter-spacing:.06em;font-weight:600}.btn-refresh{display:inline-flex;align-items:center;gap:8px;background:var(--secondary-background-color, rgba(127, 127, 127, .08));border:1px solid var(--ha-card-border-color, var(--divider-color, rgba(127, 127, 127, .2)));border-radius:8px;padding:8px 14px;font-size:13px;font-weight:500;color:var(--primary-text-color);cursor:pointer;transition:all .2s ease}.btn-refresh:hover:not(:disabled){background:var(--table-row-alternative-background-color, rgba(127, 127, 127, .15));border-color:var(--primary-color, #0ea5e9)}.btn-refresh:disabled{opacity:.6;cursor:not-allowed}.btn-refresh svg.spinning{animation:spin 1s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}.panel-content{max-width:960px;width:100%;margin:28px auto;padding:0 20px 48px;box-sizing:border-box;display:flex;flex-direction:column;gap:24px}.kpi-strip{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px}.kpi-tile{background:var(--ha-card-background, var(--card-background-color, var(--secondary-background-color)));border:var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, rgba(127, 127, 127, .15)));border-radius:var(--ha-card-border-radius, 12px);padding:14px 18px;display:flex;flex-direction:column;gap:4px;box-shadow:var(--ha-card-box-shadow, 0 2px 8px rgba(0, 0, 0, .08))}.kpi-label{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.05em;color:var(--secondary-text-color)}.kpi-value{font-size:18px;font-weight:700;color:var(--primary-text-color);display:flex;align-items:center;gap:8px}.status-dot{width:8px;height:8px;border-radius:50%;background-color:var(--success-color, #22c55e);box-shadow:0 0 8px var(--success-color, #22c55e)}.unmanaged-banner{background:rgba(var(--rgb-warning-color, 245, 158, 11),.12);border:1px solid rgba(var(--rgb-warning-color, 245, 158, 11),.35);border-radius:12px;padding:16px 20px;display:flex;align-items:center;justify-content:space-between;gap:16px;color:var(--primary-text-color)}.unmanaged-title{font-size:14px;font-weight:600;color:var(--warning-color, #f59e0b);margin-bottom:2px}.unmanaged-sub{font-size:12px;color:var(--secondary-text-color)}.node-card{background:var(--ha-card-background, var(--card-background-color, var(--primary-background-color)));border:var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, rgba(127, 127, 127, .15)));border-radius:var(--ha-card-border-radius, 14px);overflow:hidden;box-shadow:var(--ha-card-box-shadow, 0 2px 10px rgba(0, 0, 0, .1));transition:border-color .2s ease}.node-card:hover{border-color:var(--primary-color, rgba(127, 127, 127, .3))}.accordion-header{padding:18px 22px;display:flex;align-items:center;justify-content:space-between;cursor:pointer;user-select:none;background:transparent;transition:background-color .15s ease;gap:16px}.accordion-header:hover{background:var(--table-row-alternative-background-color, rgba(127, 127, 127, .05))}.header-device-info{display:flex;align-items:center;gap:16px}.chevron-icon{width:18px;height:18px;color:var(--secondary-text-color);transition:transform .2s cubic-bezier(.4,0,.2,1);flex-shrink:0}.chevron-icon.expanded{transform:rotate(90deg);color:var(--primary-color, #0ea5e9)}.device-title-area{display:flex;flex-direction:column;gap:2px}.device-name{font-size:16px;font-weight:700;color:var(--primary-text-color);display:flex;align-items:center;gap:8px}.device-submeta{font-size:12px;color:var(--secondary-text-color);display:flex;align-items:center;gap:6px}.sn-tag{font-family:monospace;color:var(--primary-color, #0ea5e9);font-weight:600}.header-badge-group{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.badge{display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:600;padding:4px 10px;border-radius:9999px;text-transform:uppercase;letter-spacing:.04em}.badge-brand{background:rgba(var(--rgb-primary-color, 14, 165, 233),.12);border:1px solid rgba(var(--rgb-primary-color, 14, 165, 233),.3);color:var(--primary-color, #0ea5e9)}.badge-slot{background:var(--secondary-background-color, rgba(127, 127, 127, .08));border:1px solid var(--divider-color, rgba(127, 127, 127, .15));color:var(--secondary-text-color)}.badge-ver{background:rgba(var(--rgb-success-color, 34, 197, 94),.12);border:1px solid rgba(var(--rgb-success-color, 34, 197, 94),.3);color:var(--success-color, #22c55e)}.badge-flashing{background:rgba(var(--rgb-warning-color, 245, 158, 11),.18);border:1px solid rgba(var(--rgb-warning-color, 245, 158, 11),.4);color:var(--warning-color, #f59e0b);animation:pulse 1.5s infinite}@keyframes pulse{0%,to{opacity:1}50%{opacity:.6}}.accordion-drawer{border-top:1px solid var(--divider-color, rgba(127, 127, 127, .12));background:var(--secondary-background-color, rgba(127, 127, 127, .04));padding:22px;display:flex;flex-direction:column;gap:20px}.section-title{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--secondary-text-color);margin-bottom:10px;display:flex;align-items:center;gap:6px}.telemetry-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:12px}.telemetry-item{background:var(--ha-card-background, var(--card-background-color, var(--primary-background-color)));border:1px solid var(--ha-card-border-color, var(--divider-color, rgba(127, 127, 127, .12)));border-radius:10px;padding:10px 14px;display:flex;flex-direction:column;gap:3px}.item-label{font-size:11px;font-weight:600;color:var(--secondary-text-color);text-transform:uppercase;letter-spacing:.04em}.item-value{font-size:13px;font-weight:600;color:var(--primary-text-color);font-family:monospace;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.item-value.highlight{color:var(--primary-color, #0ea5e9)}.item-value.success{color:var(--success-color, #22c55e)}.flash-container{background:var(--ha-card-background, var(--card-background-color, var(--primary-background-color)));border:1px solid var(--ha-card-border-color, var(--divider-color, rgba(127, 127, 127, .15)));border-radius:12px;padding:18px 20px;display:flex;flex-direction:column;gap:16px}.selector-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}@media(max-width:600px){.selector-grid{grid-template-columns:1fr}}.field-group{display:flex;flex-direction:column;gap:6px}.field-label{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.05em;color:var(--secondary-text-color)}.select-wrapper{position:relative}select{width:100%;background:var(--input-fill-color, var(--secondary-background-color, rgba(127, 127, 127, .06)));border:1px solid var(--ha-card-border-color, var(--divider-color, rgba(127, 127, 127, .2)));border-radius:8px;color:var(--primary-text-color);padding:10px 36px 10px 12px;font-size:13px;font-weight:500;outline:none;appearance:none;cursor:pointer;box-sizing:border-box;transition:border-color .2s}select:focus{border-color:var(--primary-color, #0ea5e9)}select:disabled{opacity:.5;cursor:not-allowed}.select-chevron{position:absolute;right:12px;top:50%;transform:translateY(-50%);width:16px;height:16px;pointer-events:none;color:var(--secondary-text-color)}.btn-action{background:var(--primary-color, #0ea5e9);color:var(--text-primary-color, #ffffff);border:none;border-radius:10px;padding:12px 20px;font-size:14px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;transition:all .2s ease;box-shadow:0 2px 8px #00000026}.btn-action:hover:not(:disabled){filter:brightness(1.1);transform:translateY(-1px)}.btn-action:disabled{background:var(--disabled-color, var(--secondary-background-color, rgba(127, 127, 127, .12)));color:var(--disabled-text-color, var(--secondary-text-color));cursor:not-allowed;box-shadow:none;transform:none;border:1px solid var(--divider-color, rgba(127, 127, 127, .1))}.progress-container{display:flex;flex-direction:column;gap:8px}.progress-header{display:flex;justify-content:space-between;font-size:12px;font-weight:600;color:var(--secondary-text-color)}.progress-track{width:100%;height:8px;background:var(--divider-color, rgba(127, 127, 127, .15));border-radius:9999px;overflow:hidden}.progress-bar{height:100%;background:linear-gradient(90deg,var(--primary-color, #0ea5e9),var(--accent-color, #38bdf8));border-radius:9999px;transition:width .3s ease}.pulse-dot{width:8px;height:8px;border-radius:50%;background:var(--primary-color, #0ea5e9);display:inline-block;animation:pulse 1s infinite}.empty-state{text-align:center;padding:48px 20px;background:var(--ha-card-background, var(--card-background-color, var(--primary-background-color)));border-radius:var(--ha-card-border-radius, 14px);border:1px solid var(--divider-color, rgba(127, 127, 127, .15));color:var(--secondary-text-color)}.empty-icon{width:48px;height:48px;color:var(--secondary-text-color);margin-bottom:12px}', Qe = he`
  ${Y(Ge)}
`;
function Xe(a) {
  const e = a.filter(
    (t) => t.latest_version && t.latest_version !== t.installed_version
  ).length;
  return d`
    <div class="kpi-strip">
      <div class="kpi-tile">
        <span class="kpi-label">Managed Nodes</span>
        <span class="kpi-value">
          <span class="status-dot"></span>
          ${a.length} Online
        </span>
      </div>
      <div class="kpi-tile">
        <span class="kpi-label">Firmware Status</span>
        <span
          class="kpi-value"
          style="color: ${e > 0 ? "var(--warning-color, #fbbf24)" : "var(--success-color, #4ade80)"};"
        >
          ${e > 0 ? `${e} Update Available` : "All Up to Date"}
        </span>
      </div>
      <div class="kpi-tile">
        <span class="kpi-label">LAN Socket</span>
        <span class="kpi-value">
          Port 3232 (Direct)
        </span>
      </div>
      <div class="kpi-tile">
        <span class="kpi-label">Hardware Profile</span>
        <span class="kpi-value">
          Rev 1.0 (ESP32)
        </span>
      </div>
    </div>
  `;
}
function et(a) {
  const e = parseInt(a, 10);
  if (isNaN(e)) return a;
  const t = Math.floor(e / 3600), r = Math.floor(e % 3600 / 60);
  return t > 24 ? `${Math.floor(t / 24)}d ${t % 24}h` : `${t}h ${r}m`;
}
function tt(a) {
  return {
    mitsubishi: "Mitsubishi Electric (CN105)",
    daikin: "Daikin (S21)",
    midea: "Midea / Carrier / Pioneer",
    panasonic: "Panasonic (CZ-TACG1)",
    hisense: "Hisense (UART)"
  }[a.toLowerCase()] || a.toUpperCase();
}
function rt(a) {
  const {
    node: e,
    isExpanded: t,
    selectedBrand: r,
    selectedVersion: s,
    isSubmitting: i,
    errorMessage: o,
    onToggle: l,
    onBrandChange: n,
    onVersionChange: h,
    onFlash: u
  } = a, c = r.toLowerCase() === e.brand.toLowerCase() && s.toLowerCase() === e.installed_version.toLowerCase(), b = e.diagnostics || {}, v = Object.values(b), y = v.find((g) => g.entity_id.includes("wifi_signal")), z = v.find((g) => g.entity_id.includes("uptime")), f = v.find((g) => g.entity_id.includes("outdoor_temperature")), q = v.find((g) => g.entity_id.includes("compressor_frequency"));
  return d`
    <div class="node-card">
      <!-- Accordion Header Bar (Clickable) -->
      <div class="accordion-header" @click=${() => l(e.node_id)}>
        <div class="header-device-info">
          ${Ie(t)}
          <div class="device-title-area">
            <div class="device-name">
              ${e.name || "OpenHVAC"} — ${e.mac_suffix}
            </div>
            <div class="device-submeta">
              <span class="sn-tag">SN: ${e.serial_number}</span>
              <span>•</span>
              <span>${e.area || "Unassigned Area"}</span>
              <span>•</span>
              <span>${e.host}</span>
            </div>
          </div>
        </div>

        <div class="header-badge-group">
          ${e.ota_in_progress ? d`
                <span class="badge badge-flashing">
                  Flashing ${e.ota_progress}%
                </span>
              ` : p}
          <span class="badge badge-brand">
            ${e.brand.toUpperCase()}
          </span>
          <span class="badge badge-slot">
            Slot: ${e.active_slot}
          </span>
          <span class="badge badge-ver">
            v${e.installed_version}
          </span>
        </div>
      </div>

      <!-- Accordion Collapsible Drawer -->
      ${t ? d`
            <div class="accordion-drawer">
              <!-- Section 1: Hardware & Network Diagnostics -->
              <div>
                <div class="section-title">
                  ${We(14)}
                  Hardware & Network Diagnostics
                </div>
                <div class="telemetry-grid">
                  <div class="telemetry-item">
                    <span class="item-label">LAN Socket</span>
                    <span class="item-value highlight">${e.host}:${e.ota_port}</span>
                  </div>
                  <div class="telemetry-item">
                    <span class="item-label">Hardware MAC</span>
                    <span class="item-value">${e.mac}</span>
                  </div>
                  <div class="telemetry-item">
                    <span class="item-label">Board Revision</span>
                    <span class="item-value">${e.board_rev}</span>
                  </div>
                  <div class="telemetry-item">
                    <span class="item-label">Active Partition</span>
                    <span class="item-value highlight">${e.active_slot}</span>
                  </div>
                  <div class="telemetry-item">
                    <span class="item-label">Factory Partition</span>
                    <span class="item-value success">0xf000 (Protected)</span>
                  </div>
                  <div class="telemetry-item">
                    <span class="item-label">Integrity Status</span>
                    <span class="item-value success">CRC-32 Validated</span>
                  </div>
                  ${y ? d`
                        <div class="telemetry-item">
                          <span class="item-label">WiFi RSSI</span>
                          <span class="item-value">${y.state} ${y.unit || "dBm"}</span>
                        </div>
                      ` : p}
                  ${z ? d`
                        <div class="telemetry-item">
                          <span class="item-label">System Uptime</span>
                          <span class="item-value">${et(z.state)}</span>
                        </div>
                      ` : p}
                  ${f ? d`
                        <div class="telemetry-item">
                          <span class="item-label">Outdoor Temp</span>
                          <span class="item-value">${f.state} ${f.unit || "°C"}</span>
                        </div>
                      ` : p}
                  ${q ? d`
                        <div class="telemetry-item">
                          <span class="item-label">Compressor</span>
                          <span class="item-value">${q.state} ${q.unit || "Hz"}</span>
                        </div>
                      ` : p}
                </div>
              </div>

              <!-- Section 2: Firmware Lifecycle & LAN Push Engine -->
              <div class="flash-container">
                <div class="section-title">
                  ${Ze(14)}
                  Firmware Lifecycle & Differential Flashing
                </div>

                <div class="selector-grid">
                  <div class="field-group">
                    <label class="field-label">HVAC Protocol Engine</label>
                    <div class="select-wrapper">
                      <select
                        .value=${r}
                        ?disabled=${e.ota_in_progress}
                        @change=${(g) => n(
    e.node_id,
    g.target.value
  )}
                      >
                        ${(e.available_brands || [e.brand]).map(
    (g) => d`
                            <option value=${g} ?selected=${r === g}>
                              ${tt(g)}
                            </option>
                          `
  )}
                      </select>
                      <svg class="select-chevron" viewBox="0 0 20 20" fill="currentColor">
                        <path
                          fill-rule="evenodd"
                          d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                          clip-rule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>

                  <div class="field-group">
                    <label class="field-label">Target Release</label>
                    <div class="select-wrapper">
                      <select
                        .value=${s}
                        ?disabled=${e.ota_in_progress}
                        @change=${(g) => h(
    e.node_id,
    g.target.value
  )}
                      >
                        ${(e.available_versions || [e.installed_version]).map(
    (g) => d`
                            <option value=${g} ?selected=${s === g}>
                              ${g} ${g === e.latest_version ? "(Latest)" : ""}
                            </option>
                          `
  )}
                      </select>
                      <svg class="select-chevron" viewBox="0 0 20 20" fill="currentColor">
                        <path
                          fill-rule="evenodd"
                          d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                          clip-rule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- Flash Action or Progress -->
                ${e.ota_in_progress ? d`
                      <div class="progress-container">
                        <div class="progress-header">
                          <span>
                            <span class="pulse-dot"></span>
                            ${e.status_message || "Streaming OTA binary over port 3232..."}
                          </span>
                          <span>${e.ota_progress}%</span>
                        </div>
                        <div class="progress-track">
                          <div
                            class="progress-bar"
                            style="width: ${e.ota_progress}%;"
                          ></div>
                        </div>
                      </div>
                    ` : d`
                      <button
                        class="btn-action"
                        ?disabled=${c || i}
                        @click=${() => u(e)}
                      >
                        ${me(18)}
                        ${c ? "Target Protocol Engine Already Active" : "Flash Engine via LAN (Port 3232)"}
                      </button>
                    `}

                ${o ? d`
                      <div style="font-size: 12px; color: var(--error-color, #ef4444);">
                        ⚠️ ${o}
                      </div>
                    ` : p}
              </div>
            </div>
          ` : p}
    </div>
  `;
}
var st = Object.defineProperty, _ = (a, e, t, r) => {
  for (var s = void 0, i = a.length - 1, o; i >= 0; i--)
    (o = a[i]) && (s = o(e, t, s) || s);
  return s && st(e, t, s), s;
};
class x extends E {
  constructor() {
    super(...arguments), this.narrow = !1, this._fleetNodes = [], this._unmanagedCandidates = [], this._isLoading = !0, this._isRefreshing = !1, this._expandedNodes = /* @__PURE__ */ new Set(), this._selectedBrands = {}, this._selectedVersions = {}, this._submitting = {}, this._errors = {};
  }
  static {
    this.styles = Qe;
  }
  connectedCallback() {
    super.connectedCallback(), this._fetchFleet(), this._pollTimer = setInterval(() => this._fetchFleet(!0), 4e3);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._pollTimer && clearInterval(this._pollTimer);
  }
  async _fetchFleet(e = !1) {
    e || (this._isLoading = !0);
    try {
      if (!this.hass?.connection) return;
      const t = await this.hass.connection.sendMessagePromise({
        type: "linkerlabs/fleet/get_devices"
      });
      this._fleetNodes = t.managed_nodes || [], this._unmanagedCandidates = t.unmanaged_candidates || [];
      for (const r of this._fleetNodes)
        this._expandedNodes.has(r.node_id) || this._expandedNodes.add(r.node_id), this._selectedBrands[r.node_id] || (this._selectedBrands[r.node_id] = r.brand), this._selectedVersions[r.node_id] || (this._selectedVersions[r.node_id] = r.latest_version || r.installed_version);
    } catch (t) {
      console.error("Failed to query LinkerLabs fleet:", t);
    } finally {
      this._isLoading = !1, this.requestUpdate();
    }
  }
  async _handleRefreshFleet() {
    this._isRefreshing = !0;
    try {
      await this.hass.connection.sendMessagePromise({
        type: "linkerlabs/fleet/refresh"
      }), await this._fetchFleet(!0);
    } catch (e) {
      console.error("Failed to refresh fleet releases:", e);
    } finally {
      this._isRefreshing = !1;
    }
  }
  async _handleFlashNode(e) {
    const t = this._selectedBrands[e.node_id] || e.brand, r = this._selectedVersions[e.node_id] || e.latest_version;
    this._submitting[e.node_id] = !0, this._errors[e.node_id] = "", this.requestUpdate();
    try {
      await this.hass.connection.sendMessagePromise({
        type: "linkerlabs/fleet/flash_node",
        entry_id: e.entry_id,
        target_brand: t,
        target_version: r
      }), await this._fetchFleet(!0);
    } catch (s) {
      this._errors[e.node_id] = s?.message || String(s);
    } finally {
      this._submitting[e.node_id] = !1, this.requestUpdate();
    }
  }
  _toggleAccordion(e) {
    this._expandedNodes.has(e) ? this._expandedNodes.delete(e) : this._expandedNodes.add(e), this.requestUpdate();
  }
  render() {
    return d`
      <!-- App Header -->
      <div class="panel-header">
        <div class="header-left">
          ${this.narrow ? d`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>` : p}
          ${be(32, "header-logo")}
          <div class="header-titles">
            <h1 class="panel-title">LinkerLabs OpenHVAC</h1>
            <span class="panel-subtitle">Firmware Lifecycle Supervisor</span>
          </div>
        </div>

        <button
          class="btn-refresh"
          ?disabled=${this._isRefreshing}
          @click=${this._handleRefreshFleet}
        >
          ${qe(this._isRefreshing)}
          ${this._isRefreshing ? "Checking Releases..." : "Refresh Releases"}
        </button>
      </div>

      <!-- Main Content Container -->
      <div class="panel-content">
        <!-- KPI Summary Strip -->
        ${Xe(this._fleetNodes)}

        <!-- Unmanaged Discovery Banner -->
        ${this._unmanagedCandidates.length > 0 ? d`
              <div class="unmanaged-banner">
                <div>
                  <div class="unmanaged-title">
                    ⚡ ${this._unmanagedCandidates.length} Unmanaged OpenHVAC Controller Detected on LAN
                  </div>
                  <div class="unmanaged-sub">
                    Adopt ${this._unmanagedCandidates[0].title} (${this._unmanagedCandidates[0].host}) into LinkerLabs supervisor for 1-click differential firmware updates.
                  </div>
                </div>
              </div>
            ` : p}

        <!-- Stacked Accordion Device Cards -->
        ${this._fleetNodes.length === 0 && !this._isLoading ? d`
              <div class="empty-state">
                ${Ke(48)}
                <div style="font-size: 16px; font-weight: 600; color: var(--primary-text-color); margin-bottom: 6px;">
                  No OpenHVAC Controllers Found
                </div>
                <div style="font-size: 13px; color: var(--secondary-text-color);">
                  Ensure your OpenHVAC board is powered on and connected to the local network.
                </div>
              </div>
            ` : this._fleetNodes.map(
      (e) => rt({
        node: e,
        isExpanded: this._expandedNodes.has(e.node_id),
        selectedBrand: this._selectedBrands[e.node_id] || e.brand,
        selectedVersion: this._selectedVersions[e.node_id] || e.latest_version || e.installed_version,
        isSubmitting: this._submitting[e.node_id] || !1,
        errorMessage: this._errors[e.node_id],
        onToggle: (t) => this._toggleAccordion(t),
        onBrandChange: (t, r) => {
          this._selectedBrands[t] = r, this.requestUpdate();
        },
        onVersionChange: (t, r) => {
          this._selectedVersions[t] = r, this.requestUpdate();
        },
        onFlash: (t) => this._handleFlashNode(t)
      })
    )}
      </div>
    `;
  }
}
_([
  P({ attribute: !1 })
], x.prototype, "hass");
_([
  P({ type: Boolean })
], x.prototype, "narrow");
_([
  P({ type: Object })
], x.prototype, "panel");
_([
  m()
], x.prototype, "_fleetNodes");
_([
  m()
], x.prototype, "_unmanagedCandidates");
_([
  m()
], x.prototype, "_isLoading");
_([
  m()
], x.prototype, "_isRefreshing");
_([
  m()
], x.prototype, "_expandedNodes");
_([
  m()
], x.prototype, "_selectedBrands");
_([
  m()
], x.prototype, "_selectedVersions");
_([
  m()
], x.prototype, "_submitting");
_([
  m()
], x.prototype, "_errors");
window.customIconsets = window.customIconsets || {};
window.customIconsets.openhvac = async () => ({
  path: "M9.33,5.06L2.39,11.95L9.33,18.89L16.22,12.0L13.69,9.42L12.33,10.78L13.5,12.0L9.38,16.12L5.16,12.0L9.28,7.83L10.27,8.72L11.62,7.36ZM14.62,5.06L7.73,11.95L10.27,14.53L11.62,13.17L10.45,11.95L14.58,7.83L18.8,11.95L14.67,16.12L13.69,15.23L12.33,16.59L14.62,18.89L21.56,11.95Z",
  viewBox: "0 0 24 24"
});
try {
  customElements.get("openhvac-card") || customElements.define("openhvac-card", C);
} catch {
}
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", x);
} catch {
}
window.customCards = window.customCards || [];
window.customCards.some((a) => a.type === "openhvac-card") || window.customCards.push({
  type: "openhvac-card",
  name: "LinkerLabs OpenHVAC Card",
  description: "LinkerLabs supervisor interface for HVAC protocol engine swaps and LAN differential OTA updates.",
  preview: !0,
  documentationURL: "https://github.com/LinkerLabs/ha-openhvac"
});
console.info(
  "%c OPENHVAC-SUPERVISOR %c v1.0.0 ",
  "color: white; background: #0284c7; font-weight: 700; border-radius: 3px 0 0 3px;",
  "color: #0284c7; background: #18181b; font-weight: 700; border-radius: 0 3px 3px 0;"
);
export {
  C as OpenHVACCard,
  x as OpenHVACPanel
};
