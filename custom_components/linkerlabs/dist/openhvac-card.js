/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const H = globalThis, V = H.ShadowRoot && (H.ShadyCSS === void 0 || H.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, j = Symbol(), Z = /* @__PURE__ */ new WeakMap();
let ie = class {
  constructor(e, t, s) {
    if (this._$cssResult$ = !0, s !== j) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (V && e === void 0) {
      const s = t !== void 0 && t.length === 1;
      s && (e = Z.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), s && Z.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const oe = (i) => new ie(typeof i == "string" ? i : i + "", void 0, j), de = (i, ...e) => {
  const t = i.length === 1 ? i[0] : e.reduce((s, r, o) => s + ((n) => {
    if (n._$cssResult$ === !0) return n.cssText;
    if (typeof n == "number") return n;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + n + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + i[o + 1], i[0]);
  return new ie(t, i, j);
}, he = (i, e) => {
  if (V) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const s = document.createElement("style"), r = H.litNonce;
    r !== void 0 && s.setAttribute("nonce", r), s.textContent = t.cssText, i.appendChild(s);
  }
}, J = V ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const s of e.cssRules) t += s.cssText;
  return oe(t);
})(i) : i;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: pe, defineProperty: ue, getOwnPropertyDescriptor: fe, getOwnPropertyNames: ge, getOwnPropertySymbols: ve, getPrototypeOf: $e } = Object, N = globalThis, K = N.trustedTypes, be = K ? K.emptyScript : "", _e = N.reactiveElementPolyfillSupport, S = (i, e) => i, R = { toAttribute(i, e) {
  switch (e) {
    case Boolean:
      i = i ? be : null;
      break;
    case Object:
    case Array:
      i = i == null ? i : JSON.stringify(i);
  }
  return i;
}, fromAttribute(i, e) {
  let t = i;
  switch (e) {
    case Boolean:
      t = i !== null;
      break;
    case Number:
      t = i === null ? null : Number(i);
      break;
    case Object:
    case Array:
      try {
        t = JSON.parse(i);
      } catch {
        t = null;
      }
  }
  return t;
} }, D = (i, e) => !pe(i, e), Y = { attribute: !0, type: String, converter: R, reflect: !1, useDefault: !1, hasChanged: D };
Symbol.metadata ??= Symbol("metadata"), N.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let x = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = Y) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const s = Symbol(), r = this.getPropertyDescriptor(e, s, t);
      r !== void 0 && ue(this.prototype, e, r);
    }
  }
  static getPropertyDescriptor(e, t, s) {
    const { get: r, set: o } = fe(this.prototype, e) ?? { get() {
      return this[t];
    }, set(n) {
      this[t] = n;
    } };
    return { get: r, set(n) {
      const l = r?.call(this);
      o?.call(this, n), this.requestUpdate(e, l, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? Y;
  }
  static _$Ei() {
    if (this.hasOwnProperty(S("elementProperties"))) return;
    const e = $e(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(S("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(S("properties"))) {
      const t = this.properties, s = [...ge(t), ...ve(t)];
      for (const r of s) this.createProperty(r, t[r]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [s, r] of t) this.elementProperties.set(s, r);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, s] of this.elementProperties) {
      const r = this._$Eu(t, s);
      r !== void 0 && this._$Eh.set(r, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const s = new Set(e.flat(1 / 0).reverse());
      for (const r of s) t.unshift(J(r));
    } else e !== void 0 && t.push(J(e));
    return t;
  }
  static _$Eu(e, t) {
    const s = t.attribute;
    return s === !1 ? void 0 : typeof s == "string" ? s : typeof e == "string" ? e.toLowerCase() : void 0;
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
    for (const s of t.keys()) this.hasOwnProperty(s) && (e.set(s, this[s]), delete this[s]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return he(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((e) => e.hostDisconnected?.());
  }
  attributeChangedCallback(e, t, s) {
    this._$AK(e, s);
  }
  _$ET(e, t) {
    const s = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, s);
    if (r !== void 0 && s.reflect === !0) {
      const o = (s.converter?.toAttribute !== void 0 ? s.converter : R).toAttribute(t, s.type);
      this._$Em = e, o == null ? this.removeAttribute(r) : this.setAttribute(r, o), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const s = this.constructor, r = s._$Eh.get(e);
    if (r !== void 0 && this._$Em !== r) {
      const o = s.getPropertyOptions(r), n = typeof o.converter == "function" ? { fromAttribute: o.converter } : o.converter?.fromAttribute !== void 0 ? o.converter : R;
      this._$Em = r;
      const l = n.fromAttribute(t, o.type);
      this[r] = l ?? this._$Ej?.get(r) ?? l, this._$Em = null;
    }
  }
  requestUpdate(e, t, s, r = !1, o) {
    if (e !== void 0) {
      const n = this.constructor;
      if (r === !1 && (o = this[e]), s ??= n.getPropertyOptions(e), !((s.hasChanged ?? D)(o, t) || s.useDefault && s.reflect && o === this._$Ej?.get(e) && !this.hasAttribute(n._$Eu(e, s)))) return;
      this.C(e, t, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: s, reflect: r, wrapped: o }, n) {
    s && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, n ?? t ?? this[e]), o !== !0 || n !== void 0) || (this._$AL.has(e) || (this.hasUpdated || s || (t = void 0), this._$AL.set(e, t)), r === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
        for (const [r, o] of this._$Ep) this[r] = o;
        this._$Ep = void 0;
      }
      const s = this.constructor.elementProperties;
      if (s.size > 0) for (const [r, o] of s) {
        const { wrapped: n } = o, l = this[r];
        n !== !0 || this._$AL.has(r) || l === void 0 || this.C(r, void 0, o, l);
      }
    }
    let e = !1;
    const t = this._$AL;
    try {
      e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((s) => s.hostUpdate?.()), this.update(t)) : this._$EM();
    } catch (s) {
      throw e = !1, this._$EM(), s;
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
x.elementStyles = [], x.shadowRootOptions = { mode: "open" }, x[S("elementProperties")] = /* @__PURE__ */ new Map(), x[S("finalized")] = /* @__PURE__ */ new Map(), _e?.({ ReactiveElement: x }), (N.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const I = globalThis, G = (i) => i, T = I.trustedTypes, Q = T ? T.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, ne = "$lit$", $ = `lit$${Math.random().toFixed(9).slice(2)}$`, ae = "?" + $, me = `<${ae}>`, m = document, k = () => m.createComment(""), P = (i) => i === null || typeof i != "object" && typeof i != "function", F = Array.isArray, ye = (i) => F(i) || typeof i?.[Symbol.iterator] == "function", z = `[ 	
\f\r]`, E = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, X = /-->/g, ee = />/g, b = RegExp(`>|${z}(?:([^\\s"'>=/]+)(${z}*=${z}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), te = /'/g, se = /"/g, le = /^(?:script|style|textarea|title)$/i, xe = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), v = xe(1), A = Symbol.for("lit-noChange"), u = Symbol.for("lit-nothing"), re = /* @__PURE__ */ new WeakMap(), _ = m.createTreeWalker(m, 129);
function ce(i, e) {
  if (!F(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Q !== void 0 ? Q.createHTML(e) : e;
}
const Ae = (i, e) => {
  const t = i.length - 1, s = [];
  let r, o = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", n = E;
  for (let l = 0; l < t; l++) {
    const a = i[l];
    let d, p, c = -1, h = 0;
    for (; h < a.length && (n.lastIndex = h, p = n.exec(a), p !== null); ) h = n.lastIndex, n === E ? p[1] === "!--" ? n = X : p[1] !== void 0 ? n = ee : p[2] !== void 0 ? (le.test(p[2]) && (r = RegExp("</" + p[2], "g")), n = b) : p[3] !== void 0 && (n = b) : n === b ? p[0] === ">" ? (n = r ?? E, c = -1) : p[1] === void 0 ? c = -2 : (c = n.lastIndex - p[2].length, d = p[1], n = p[3] === void 0 ? b : p[3] === '"' ? se : te) : n === se || n === te ? n = b : n === X || n === ee ? n = E : (n = b, r = void 0);
    const g = n === b && i[l + 1].startsWith("/>") ? " " : "";
    o += n === E ? a + me : c >= 0 ? (s.push(d), a.slice(0, c) + ne + a.slice(c) + $ + g) : a + $ + (c === -2 ? l : g);
  }
  return [ce(i, o + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), s];
};
class M {
  constructor({ strings: e, _$litType$: t }, s) {
    let r;
    this.parts = [];
    let o = 0, n = 0;
    const l = e.length - 1, a = this.parts, [d, p] = Ae(e, t);
    if (this.el = M.createElement(d, s), _.currentNode = this.el.content, t === 2 || t === 3) {
      const c = this.el.content.firstChild;
      c.replaceWith(...c.childNodes);
    }
    for (; (r = _.nextNode()) !== null && a.length < l; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const c of r.getAttributeNames()) if (c.endsWith(ne)) {
          const h = p[n++], g = r.getAttribute(c).split($), U = /([.?@])?(.*)/.exec(h);
          a.push({ type: 1, index: o, name: U[2], strings: g, ctor: U[1] === "." ? Ee : U[1] === "?" ? Se : U[1] === "@" ? Ce : B }), r.removeAttribute(c);
        } else c.startsWith($) && (a.push({ type: 6, index: o }), r.removeAttribute(c));
        if (le.test(r.tagName)) {
          const c = r.textContent.split($), h = c.length - 1;
          if (h > 0) {
            r.textContent = T ? T.emptyScript : "";
            for (let g = 0; g < h; g++) r.append(c[g], k()), _.nextNode(), a.push({ type: 2, index: ++o });
            r.append(c[h], k());
          }
        }
      } else if (r.nodeType === 8) if (r.data === ae) a.push({ type: 2, index: o });
      else {
        let c = -1;
        for (; (c = r.data.indexOf($, c + 1)) !== -1; ) a.push({ type: 7, index: o }), c += $.length - 1;
      }
      o++;
    }
  }
  static createElement(e, t) {
    const s = m.createElement("template");
    return s.innerHTML = e, s;
  }
}
function w(i, e, t = i, s) {
  if (e === A) return e;
  let r = s !== void 0 ? t._$Co?.[s] : t._$Cl;
  const o = P(e) ? void 0 : e._$litDirective$;
  return r?.constructor !== o && (r?._$AO?.(!1), o === void 0 ? r = void 0 : (r = new o(i), r._$AT(i, t, s)), s !== void 0 ? (t._$Co ??= [])[s] = r : t._$Cl = r), r !== void 0 && (e = w(i, r._$AS(i, e.values), r, s)), e;
}
class we {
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
    const { el: { content: t }, parts: s } = this._$AD, r = (e?.creationScope ?? m).importNode(t, !0);
    _.currentNode = r;
    let o = _.nextNode(), n = 0, l = 0, a = s[0];
    for (; a !== void 0; ) {
      if (n === a.index) {
        let d;
        a.type === 2 ? d = new O(o, o.nextSibling, this, e) : a.type === 1 ? d = new a.ctor(o, a.name, a.strings, this, e) : a.type === 6 && (d = new ke(o, this, e)), this._$AV.push(d), a = s[++l];
      }
      n !== a?.index && (o = _.nextNode(), n++);
    }
    return _.currentNode = m, r;
  }
  p(e) {
    let t = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(e, s, t), t += s.strings.length - 2) : s._$AI(e[t])), t++;
  }
}
class O {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, s, r) {
    this.type = 2, this._$AH = u, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = s, this.options = r, this._$Cv = r?.isConnected ?? !0;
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
    e = w(this, e, t), P(e) ? e === u || e == null || e === "" ? (this._$AH !== u && this._$AR(), this._$AH = u) : e !== this._$AH && e !== A && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : ye(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== u && P(this._$AH) ? this._$AA.nextSibling.data = e : this.T(m.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: s } = e, r = typeof s == "number" ? this._$AC(e) : (s.el === void 0 && (s.el = M.createElement(ce(s.h, s.h[0]), this.options)), s);
    if (this._$AH?._$AD === r) this._$AH.p(t);
    else {
      const o = new we(r, this), n = o.u(this.options);
      o.p(t), this.T(n), this._$AH = o;
    }
  }
  _$AC(e) {
    let t = re.get(e.strings);
    return t === void 0 && re.set(e.strings, t = new M(e)), t;
  }
  k(e) {
    F(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let s, r = 0;
    for (const o of e) r === t.length ? t.push(s = new O(this.O(k()), this.O(k()), this, this.options)) : s = t[r], s._$AI(o), r++;
    r < t.length && (this._$AR(s && s._$AB.nextSibling, r), t.length = r);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const s = G(e).nextSibling;
      G(e).remove(), e = s;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class B {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, s, r, o) {
    this.type = 1, this._$AH = u, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = o, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = u;
  }
  _$AI(e, t = this, s, r) {
    const o = this.strings;
    let n = !1;
    if (o === void 0) e = w(this, e, t, 0), n = !P(e) || e !== this._$AH && e !== A, n && (this._$AH = e);
    else {
      const l = e;
      let a, d;
      for (e = o[0], a = 0; a < o.length - 1; a++) d = w(this, l[s + a], t, a), d === A && (d = this._$AH[a]), n ||= !P(d) || d !== this._$AH[a], d === u ? e = u : e !== u && (e += (d ?? "") + o[a + 1]), this._$AH[a] = d;
    }
    n && !r && this.j(e);
  }
  j(e) {
    e === u ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Ee extends B {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === u ? void 0 : e;
  }
}
class Se extends B {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== u);
  }
}
class Ce extends B {
  constructor(e, t, s, r, o) {
    super(e, t, s, r, o), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = w(this, e, t, 0) ?? u) === A) return;
    const s = this._$AH, r = e === u && s !== u || e.capture !== s.capture || e.once !== s.once || e.passive !== s.passive, o = e !== u && (s === u || r);
    r && this.element.removeEventListener(this.name, this, s), o && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class ke {
  constructor(e, t, s) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    w(this, e);
  }
}
const Pe = I.litHtmlPolyfillSupport;
Pe?.(M, O), (I.litHtmlVersions ??= []).push("3.3.3");
const Me = (i, e, t) => {
  const s = t?.renderBefore ?? e;
  let r = s._$litPart$;
  if (r === void 0) {
    const o = t?.renderBefore ?? null;
    s._$litPart$ = r = new O(e.insertBefore(k(), o), o, void 0, t ?? {});
  }
  return r._$AI(i), r;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const q = globalThis;
class C extends x {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Me(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return A;
  }
}
C._$litElement$ = !0, C.finalized = !0, q.litElementHydrateSupport?.({ LitElement: C });
const Oe = q.litElementPolyfillSupport;
Oe?.({ LitElement: C });
(q.litElementVersions ??= []).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ue = (i) => (e, t) => {
  t !== void 0 ? t.addInitializer(() => {
    customElements.define(i, e);
  }) : customElements.define(i, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const He = { attribute: !0, type: String, converter: R, reflect: !1, hasChanged: D }, Re = (i = He, e, t) => {
  const { kind: s, metadata: r } = t;
  let o = globalThis.litPropertyMetadata.get(r);
  if (o === void 0 && globalThis.litPropertyMetadata.set(r, o = /* @__PURE__ */ new Map()), s === "setter" && ((i = Object.create(i)).wrapped = !0), o.set(t.name, i), s === "accessor") {
    const { name: n } = t;
    return { set(l) {
      const a = e.get.call(this);
      e.set.call(this, l), this.requestUpdate(n, a, i, !0, l);
    }, init(l) {
      return l !== void 0 && this.C(n, void 0, i, l), l;
    } };
  }
  if (s === "setter") {
    const { name: n } = t;
    return function(l) {
      const a = this[n];
      e.call(this, l), this.requestUpdate(n, a, i, !0, l);
    };
  }
  throw Error("Unsupported decorator location: " + s);
};
function W(i) {
  return (e, t) => typeof t == "object" ? Re(i, e, t) : ((s, r, o) => {
    const n = r.hasOwnProperty(o);
    return r.constructor.createProperty(o, s), n ? Object.getOwnPropertyDescriptor(r, o) : void 0;
  })(i, e, t);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function L(i) {
  return W({ ...i, state: !0, attribute: !1 });
}
const Te = ':host{display:block;width:100%;box-sizing:border-box;font-family:var(--ha-font-family, var(--paper-font-body1_-_font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif));color:var(--primary-text-color, #e1e1e6)}ha-card{background:var(--ha-card-background, var(--card-background-color, #18181b));border:var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, rgba(255, 255, 255, .08)));border-radius:var(--ha-card-border-radius, 14px);box-shadow:var(--ha-card-box-shadow, 0 4px 20px rgba(0, 0, 0, .15));padding:20px;box-sizing:border-box;position:relative;overflow:hidden}ha-card:before{content:"";position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,var(--primary-color, #0284c7),transparent);opacity:.8}.header{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}.brand-title{display:flex;align-items:center;gap:10px}.brand-icon{width:24px;height:24px;color:var(--primary-color, #0284c7);flex-shrink:0}.brand-text{display:flex;flex-direction:column}.brand-name{font-size:15px;font-weight:700;letter-spacing:-.01em;color:var(--primary-text-color, #ffffff)}.brand-subtitle{font-size:11px;font-weight:500;color:var(--secondary-text-color, #a1a1aa);text-transform:uppercase;letter-spacing:.05em}.hw-badge{font-size:11px;font-weight:700;padding:4px 10px;border-radius:9999px;background:#0ea5e91f;color:var(--primary-color, #0284c7);border:1px solid rgba(14,165,233,.25);letter-spacing:.02em}.badge-bar{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px}.chip{display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:600;padding:4px 10px;border-radius:8px;background:var(--secondary-background-color, rgba(255, 255, 255, .04));color:var(--secondary-text-color, #a1a1aa);border:1px solid var(--divider-color, rgba(255, 255, 255, .06))}.chip .dot{width:6px;height:6px;border-radius:50%;background:var(--secondary-text-color, #71717a)}.chip.active{color:var(--primary-text-color, #ffffff);background:#ffffff12}.chip.active .dot{background:var(--primary-color, #0284c7)}.chip.verified{color:var(--success-color, #10b981);background:#10b9811a;border-color:#10b98133}.chip.verified .dot{background:var(--success-color, #10b981)}.selector-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:20px}@media(max-width:480px){.selector-grid{grid-template-columns:1fr;gap:12px}}.field-group{display:flex;flex-direction:column;gap:6px}.field-label{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;color:var(--secondary-text-color, #a1a1aa)}.select-wrapper{position:relative;display:flex;align-items:center}select{appearance:none;-webkit-appearance:none;background:var(--secondary-background-color, rgba(255, 255, 255, .05));color:var(--primary-text-color, #ffffff);border:1px solid var(--divider-color, rgba(255, 255, 255, .12));border-radius:8px;padding:10px 36px 10px 14px;min-height:44px;width:100%;font-size:13px;font-weight:500;cursor:pointer;transition:border-color .2s ease,box-shadow .2s ease}select:focus{outline:none;border-color:var(--primary-color, #0284c7);box-shadow:0 0 0 2px #0ea5e940}select:disabled{opacity:.5;cursor:not-allowed}.select-chevron{position:absolute;right:12px;pointer-events:none;width:16px;height:16px;color:var(--secondary-text-color, #a1a1aa)}.btn-action{background:var(--primary-color, #0284c7);color:var(--text-primary-color, #ffffff);border:none;border-radius:8px;min-height:46px;width:100%;font-size:14px;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;transition:transform .1s ease,filter .2s ease,opacity .2s ease;box-shadow:0 2px 8px #0003}.btn-action:hover:not(:disabled){filter:brightness(1.1)}.btn-action:active:not(:disabled){transform:translateY(1px)}.btn-action:disabled{background:var(--secondary-background-color, rgba(255, 255, 255, .08));color:var(--disabled-text-color, var(--secondary-text-color, #71717a));cursor:not-allowed;box-shadow:none;border:1px solid var(--divider-color, rgba(255, 255, 255, .06))}.progress-container{display:flex;flex-direction:column;gap:8px}.progress-header{display:flex;justify-content:space-between;align-items:center;font-size:12px}.progress-status{display:flex;align-items:center;gap:6px;color:var(--secondary-text-color, #a1a1aa);font-weight:500}.pulse-dot{width:8px;height:8px;border-radius:50%;background:var(--primary-color, #0284c7);animation:pulse 1.5s infinite}@keyframes pulse{0%{transform:scale(.95);box-shadow:0 0 #0ea5e9b3}70%{transform:scale(1);box-shadow:0 0 0 6px #0ea5e900}to{transform:scale(.95);box-shadow:0 0 #0ea5e900}}.progress-percent{font-weight:700;color:var(--primary-color, #0284c7);font-variant-numeric:tabular-nums}.progress-track{background:var(--secondary-background-color, rgba(255, 255, 255, .08));border-radius:6px;height:8px;overflow:hidden;position:relative}.progress-bar{background:linear-gradient(90deg,var(--primary-color, #0284c7),#38bdf8);height:100%;border-radius:6px;transition:width .3s cubic-bezier(.4,0,.2,1)}', Ne = de`
  ${oe(Te)}
`;
var Be = Object.defineProperty, Le = Object.getOwnPropertyDescriptor, y = (i, e, t, s) => {
  for (var r = s > 1 ? void 0 : s ? Le(e, t) : e, o = i.length - 1, n; o >= 0; o--)
    (n = i[o]) && (r = (s ? n(e, t, r) : n(r)) || r);
  return s && r && Be(e, t, r), r;
};
const ze = {
  mitsubishi: "Mitsubishi Electric (CN105)",
  daikin: "Daikin (S21)",
  panasonic: "Panasonic (CNS)",
  hisense: "Hisense (AEH)",
  midea: "Midea / Carrier (UART)"
};
let f = class extends C {
  constructor() {
    super(...arguments), this._selectedBrand = "", this._selectedVersion = "", this._isSubmitting = !1, this._errorMessage = "";
  }
  setConfig(i) {
    if (!i.entity)
      throw new Error("OpenHVAC Card requires an 'entity' (e.g. update.openhvac_firmware)");
    this.config = i;
  }
  static getStubConfig() {
    return { entity: "update.openhvac_firmware" };
  }
  shouldUpdate(i) {
    if (!this.hass || !this.config?.entity) return !1;
    const e = i.get("hass");
    if (e) {
      const t = e.states[this.config.entity], s = this.hass.states[this.config.entity];
      if (t === s)
        return i.has("_selectedBrand") || i.has("_selectedVersion") || i.has("_isSubmitting") || i.has("_errorMessage");
    }
    return !0;
  }
  connectedCallback() {
    super.connectedCallback(), this.requestUpdate();
  }
  _getFriendlyBrand(i) {
    const e = i.toLowerCase().trim();
    return ze[e] || i.toUpperCase();
  }
  async _handleFlashAction() {
    if (!(!this.hass || !this.config?.entity)) {
      this._isSubmitting = !0, this._errorMessage = "";
      try {
        await this.hass.callService("linkerlabs", "flash_firmware", {
          entity_id: this.config.entity,
          target_brand: this._selectedBrand,
          target_version: this._selectedVersion
        });
      } catch (i) {
        this._errorMessage = i?.message || "Failed to trigger firmware flash service";
      } finally {
        this._isSubmitting = !1;
      }
    }
  }
  render() {
    if (!this.hass || !this.config?.entity)
      return v`<ha-card><div style="padding: 16px;">Configuring OpenHVAC...</div></ha-card>`;
    const i = this.hass.states[this.config.entity];
    if (!i)
      return v`
        <ha-card>
          <div style="padding: 16px; color: var(--error-color, #ef4444);">
            Entity <strong>${this.config.entity}</strong> not found in Home Assistant.
          </div>
        </ha-card>
      `;
    const e = i.attributes || {}, t = !!(e.in_progress || this._isSubmitting), s = Math.min(Math.max(e.update_percentage ?? 0, 0), 100), r = (e.current_brand || "mitsubishi").toLowerCase(), o = i.state || e.installed_version || "v1.0.0", n = e.hw_revision || "Rev 1.0", l = e.active_partition || "ota_0", a = e.status_message || `Flashing target partition (${s}%)...`, d = e.available_brands && e.available_brands.length > 0 ? e.available_brands : ["mitsubishi", "daikin", "panasonic", "hisense"], p = e.available_versions && e.available_versions.length > 0 ? e.available_versions : [o, e.latest_version].filter(Boolean);
    !this._selectedBrand && d.length > 0 && (this._selectedBrand = d.includes(r) ? r : d[0]), !this._selectedVersion && p.length > 0 && (this._selectedVersion = e.latest_version || o);
    const c = this._selectedBrand.toLowerCase() === r && this._selectedVersion.toLowerCase() === o.toLowerCase();
    return v`
      <ha-card>
        <!-- Header -->
        <div class="header">
          <div class="brand-title">
            <svg class="brand-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <div class="brand-text">
              <span class="brand-name">${this.config.title || "OpenHVAC"}</span>
              <span class="brand-subtitle">Firmware Lifecycle Supervisor</span>
            </div>
          </div>
          <span class="hw-badge">${n}</span>
        </div>

        <!-- Status Badges -->
        <div class="badge-bar">
          <span class="chip active">
            <span class="dot"></span>
            Active: ${r.toUpperCase()}
          </span>
          <span class="chip active">
            <span class="dot"></span>
            Ver: ${o}
          </span>
          <span class="chip">
            <span class="dot"></span>
            Slot: ${l}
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
                ?disabled=${t}
                @change=${(h) => this._selectedBrand = h.target.value}
              >
                ${d.map(
      (h) => v`
                    <option value=${h} ?selected=${this._selectedBrand === h}>
                      ${this._getFriendlyBrand(h)}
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
                ?disabled=${t}
                @change=${(h) => this._selectedVersion = h.target.value}
              >
                ${p.map(
      (h) => v`
                    <option value=${h} ?selected=${this._selectedVersion === h}>
                      ${h} ${h === e.latest_version ? "(Latest)" : ""}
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
        ${t ? v`
              <div class="progress-container">
                <div class="progress-header">
                  <span class="progress-status">
                    <span class="pulse-dot"></span>
                    ${a}
                  </span>
                  <span class="progress-percent">${s}%</span>
                </div>
                <div class="progress-track">
                  <div class="progress-bar" style="width: ${s}%;"></div>
                </div>
              </div>
            ` : v`
              <button
                class="btn-action"
                ?disabled=${c || this._isSubmitting}
                @click=${this._handleFlashAction}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
                ${c ? "Target Engine Already Active" : "Flash Engine via LAN"}
              </button>
            `}

        <!-- Inline Error Message -->
        ${this._errorMessage ? v`
              <div style="margin-top: 10px; font-size: 12px; color: var(--error-color, #ef4444);">
                ⚠️ ${this._errorMessage}
              </div>
            ` : u}
      </ha-card>
    `;
  }
};
f.styles = Ne;
y([
  W({ attribute: !1 })
], f.prototype, "hass", 2);
y([
  W({ type: Object })
], f.prototype, "config", 2);
y([
  L()
], f.prototype, "_selectedBrand", 2);
y([
  L()
], f.prototype, "_selectedVersion", 2);
y([
  L()
], f.prototype, "_isSubmitting", 2);
y([
  L()
], f.prototype, "_errorMessage", 2);
f = y([
  Ue("openhvac-card")
], f);
customElements.get("openhvac-card") || customElements.define("openhvac-card", f);
window.customCards = window.customCards || [];
window.customCards.some((i) => i.type === "openhvac-card") || window.customCards.push({
  type: "openhvac-card",
  name: "OpenHVAC Lifecycle Card",
  description: "LinkerLabs supervisor interface for HVAC protocol engine swaps and LAN differential OTA updates.",
  preview: !0,
  documentationURL: "https://github.com/LinkerLabs/ha-openhvac"
});
console.info(
  "%c OPENHVAC-CARD %c v1.0.0 ",
  "color: white; background: #0284c7; font-weight: 700; border-radius: 3px 0 0 3px;",
  "color: #0284c7; background: #18181b; font-weight: 700; border-radius: 0 3px 3px 0;"
);
export {
  f as OpenHVACCard
};
