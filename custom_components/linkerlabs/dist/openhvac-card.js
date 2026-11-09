/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const H = globalThis, I = H.ShadowRoot && (H.ShadyCSS === void 0 || H.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, D = Symbol(), K = /* @__PURE__ */ new WeakMap();
let ae = class {
  constructor(e, t, s) {
    if (this._$cssResult$ = !0, s !== D) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (I && e === void 0) {
      const s = t !== void 0 && t.length === 1;
      s && (e = K.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), s && K.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const ne = (i) => new ae(typeof i == "string" ? i : i + "", void 0, D), le = (i, ...e) => {
  const t = i.length === 1 ? i[0] : e.reduce((s, r, o) => s + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + i[o + 1], i[0]);
  return new ae(t, i, D);
}, ue = (i, e) => {
  if (I) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const s = document.createElement("style"), r = H.litNonce;
    r !== void 0 && s.setAttribute("nonce", r), s.textContent = t.cssText, i.appendChild(s);
  }
}, Y = I ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const s of e.cssRules) t += s.cssText;
  return ne(t);
})(i) : i;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: fe, defineProperty: ge, getOwnPropertyDescriptor: ve, getOwnPropertyNames: be, getOwnPropertySymbols: $e, getPrototypeOf: _e } = Object, T = globalThis, G = T.trustedTypes, me = G ? G.emptyScript : "", ye = T.reactiveElementPolyfillSupport, k = (i, e) => i, R = { toAttribute(i, e) {
  switch (e) {
    case Boolean:
      i = i ? me : null;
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
} }, F = (i, e) => !fe(i, e), Q = { attribute: !0, type: String, converter: R, reflect: !1, useDefault: !1, hasChanged: F };
Symbol.metadata ??= Symbol("metadata"), T.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let x = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = Q) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const s = Symbol(), r = this.getPropertyDescriptor(e, s, t);
      r !== void 0 && ge(this.prototype, e, r);
    }
  }
  static getPropertyDescriptor(e, t, s) {
    const { get: r, set: o } = ve(this.prototype, e) ?? { get() {
      return this[t];
    }, set(a) {
      this[t] = a;
    } };
    return { get: r, set(a) {
      const l = r?.call(this);
      o?.call(this, a), this.requestUpdate(e, l, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? Q;
  }
  static _$Ei() {
    if (this.hasOwnProperty(k("elementProperties"))) return;
    const e = _e(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(k("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(k("properties"))) {
      const t = this.properties, s = [...be(t), ...$e(t)];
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
      for (const r of s) t.unshift(Y(r));
    } else e !== void 0 && t.push(Y(e));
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
    return ue(e, this.constructor.elementStyles), e;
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
      const o = s.getPropertyOptions(r), a = typeof o.converter == "function" ? { fromAttribute: o.converter } : o.converter?.fromAttribute !== void 0 ? o.converter : R;
      this._$Em = r;
      const l = a.fromAttribute(t, o.type);
      this[r] = l ?? this._$Ej?.get(r) ?? l, this._$Em = null;
    }
  }
  requestUpdate(e, t, s, r = !1, o) {
    if (e !== void 0) {
      const a = this.constructor;
      if (r === !1 && (o = this[e]), s ??= a.getPropertyOptions(e), !((s.hasChanged ?? F)(o, t) || s.useDefault && s.reflect && o === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, s)))) return;
      this.C(e, t, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: s, reflect: r, wrapped: o }, a) {
    s && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), o !== !0 || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || s || (t = void 0), this._$AL.set(e, t)), r === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
        const { wrapped: a } = o, l = this[r];
        a !== !0 || this._$AL.has(r) || l === void 0 || this.C(r, void 0, o, l);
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
x.elementStyles = [], x.shadowRootOptions = { mode: "open" }, x[k("elementProperties")] = /* @__PURE__ */ new Map(), x[k("finalized")] = /* @__PURE__ */ new Map(), ye?.({ ReactiveElement: x }), (T.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const W = globalThis, X = (i) => i, B = W.trustedTypes, ee = B ? B.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, ce = "$lit$", b = `lit$${Math.random().toFixed(9).slice(2)}$`, de = "?" + b, xe = `<${de}>`, m = document, P = () => m.createComment(""), M = (i) => i === null || typeof i != "object" && typeof i != "function", q = Array.isArray, Ae = (i) => q(i) || typeof i?.[Symbol.iterator] == "function", j = `[ 	
\f\r]`, C = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, te = /-->/g, se = />/g, $ = RegExp(`>|${j}(?:([^\\s"'>=/]+)(${j}*=${j}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), re = /'/g, ie = /"/g, he = /^(?:script|style|textarea|title)$/i, we = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), v = we(1), w = Symbol.for("lit-noChange"), h = Symbol.for("lit-nothing"), oe = /* @__PURE__ */ new WeakMap(), _ = m.createTreeWalker(m, 129);
function pe(i, e) {
  if (!q(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ee !== void 0 ? ee.createHTML(e) : e;
}
const Ee = (i, e) => {
  const t = i.length - 1, s = [];
  let r, o = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", a = C;
  for (let l = 0; l < t; l++) {
    const n = i[l];
    let d, p, c = -1, f = 0;
    for (; f < n.length && (a.lastIndex = f, p = a.exec(n), p !== null); ) f = a.lastIndex, a === C ? p[1] === "!--" ? a = te : p[1] !== void 0 ? a = se : p[2] !== void 0 ? (he.test(p[2]) && (r = RegExp("</" + p[2], "g")), a = $) : p[3] !== void 0 && (a = $) : a === $ ? p[0] === ">" ? (a = r ?? C, c = -1) : p[1] === void 0 ? c = -2 : (c = a.lastIndex - p[2].length, d = p[1], a = p[3] === void 0 ? $ : p[3] === '"' ? ie : re) : a === ie || a === re ? a = $ : a === te || a === se ? a = C : (a = $, r = void 0);
    const g = a === $ && i[l + 1].startsWith("/>") ? " " : "";
    o += a === C ? n + xe : c >= 0 ? (s.push(d), n.slice(0, c) + ce + n.slice(c) + b + g) : n + b + (c === -2 ? l : g);
  }
  return [pe(i, o + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), s];
};
class O {
  constructor({ strings: e, _$litType$: t }, s) {
    let r;
    this.parts = [];
    let o = 0, a = 0;
    const l = e.length - 1, n = this.parts, [d, p] = Ee(e, t);
    if (this.el = O.createElement(d, s), _.currentNode = this.el.content, t === 2 || t === 3) {
      const c = this.el.content.firstChild;
      c.replaceWith(...c.childNodes);
    }
    for (; (r = _.nextNode()) !== null && n.length < l; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const c of r.getAttributeNames()) if (c.endsWith(ce)) {
          const f = p[a++], g = r.getAttribute(c).split(b), u = /([.?@])?(.*)/.exec(f);
          n.push({ type: 1, index: o, name: u[2], strings: g, ctor: u[1] === "." ? Se : u[1] === "?" ? Ce : u[1] === "@" ? ke : N }), r.removeAttribute(c);
        } else c.startsWith(b) && (n.push({ type: 6, index: o }), r.removeAttribute(c));
        if (he.test(r.tagName)) {
          const c = r.textContent.split(b), f = c.length - 1;
          if (f > 0) {
            r.textContent = B ? B.emptyScript : "";
            for (let g = 0; g < f; g++) r.append(c[g], P()), _.nextNode(), n.push({ type: 2, index: ++o });
            r.append(c[f], P());
          }
        }
      } else if (r.nodeType === 8) if (r.data === de) n.push({ type: 2, index: o });
      else {
        let c = -1;
        for (; (c = r.data.indexOf(b, c + 1)) !== -1; ) n.push({ type: 7, index: o }), c += b.length - 1;
      }
      o++;
    }
  }
  static createElement(e, t) {
    const s = m.createElement("template");
    return s.innerHTML = e, s;
  }
}
function E(i, e, t = i, s) {
  if (e === w) return e;
  let r = s !== void 0 ? t._$Co?.[s] : t._$Cl;
  const o = M(e) ? void 0 : e._$litDirective$;
  return r?.constructor !== o && (r?._$AO?.(!1), o === void 0 ? r = void 0 : (r = new o(i), r._$AT(i, t, s)), s !== void 0 ? (t._$Co ??= [])[s] = r : t._$Cl = r), r !== void 0 && (e = E(i, r._$AS(i, e.values), r, s)), e;
}
class Le {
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
    let o = _.nextNode(), a = 0, l = 0, n = s[0];
    for (; n !== void 0; ) {
      if (a === n.index) {
        let d;
        n.type === 2 ? d = new U(o, o.nextSibling, this, e) : n.type === 1 ? d = new n.ctor(o, n.name, n.strings, this, e) : n.type === 6 && (d = new Pe(o, this, e)), this._$AV.push(d), n = s[++l];
      }
      a !== n?.index && (o = _.nextNode(), a++);
    }
    return _.currentNode = m, r;
  }
  p(e) {
    let t = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(e, s, t), t += s.strings.length - 2) : s._$AI(e[t])), t++;
  }
}
class U {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, s, r) {
    this.type = 2, this._$AH = h, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = s, this.options = r, this._$Cv = r?.isConnected ?? !0;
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
    e = E(this, e, t), M(e) ? e === h || e == null || e === "" ? (this._$AH !== h && this._$AR(), this._$AH = h) : e !== this._$AH && e !== w && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Ae(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== h && M(this._$AH) ? this._$AA.nextSibling.data = e : this.T(m.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: s } = e, r = typeof s == "number" ? this._$AC(e) : (s.el === void 0 && (s.el = O.createElement(pe(s.h, s.h[0]), this.options)), s);
    if (this._$AH?._$AD === r) this._$AH.p(t);
    else {
      const o = new Le(r, this), a = o.u(this.options);
      o.p(t), this.T(a), this._$AH = o;
    }
  }
  _$AC(e) {
    let t = oe.get(e.strings);
    return t === void 0 && oe.set(e.strings, t = new O(e)), t;
  }
  k(e) {
    q(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let s, r = 0;
    for (const o of e) r === t.length ? t.push(s = new U(this.O(P()), this.O(P()), this, this.options)) : s = t[r], s._$AI(o), r++;
    r < t.length && (this._$AR(s && s._$AB.nextSibling, r), t.length = r);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const s = X(e).nextSibling;
      X(e).remove(), e = s;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class N {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, s, r, o) {
    this.type = 1, this._$AH = h, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = o, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = h;
  }
  _$AI(e, t = this, s, r) {
    const o = this.strings;
    let a = !1;
    if (o === void 0) e = E(this, e, t, 0), a = !M(e) || e !== this._$AH && e !== w, a && (this._$AH = e);
    else {
      const l = e;
      let n, d;
      for (e = o[0], n = 0; n < o.length - 1; n++) d = E(this, l[s + n], t, n), d === w && (d = this._$AH[n]), a ||= !M(d) || d !== this._$AH[n], d === h ? e = h : e !== h && (e += (d ?? "") + o[n + 1]), this._$AH[n] = d;
    }
    a && !r && this.j(e);
  }
  j(e) {
    e === h ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Se extends N {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === h ? void 0 : e;
  }
}
class Ce extends N {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== h);
  }
}
class ke extends N {
  constructor(e, t, s, r, o) {
    super(e, t, s, r, o), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = E(this, e, t, 0) ?? h) === w) return;
    const s = this._$AH, r = e === h && s !== h || e.capture !== s.capture || e.once !== s.once || e.passive !== s.passive, o = e !== h && (s === h || r);
    r && this.element.removeEventListener(this.name, this, s), o && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Pe {
  constructor(e, t, s) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    E(this, e);
  }
}
const Me = W.litHtmlPolyfillSupport;
Me?.(O, U), (W.litHtmlVersions ??= []).push("3.3.3");
const Oe = (i, e, t) => {
  const s = t?.renderBefore ?? e;
  let r = s._$litPart$;
  if (r === void 0) {
    const o = t?.renderBefore ?? null;
    s._$litPart$ = r = new U(e.insertBefore(P(), o), o, void 0, t ?? {});
  }
  return r._$AI(i), r;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Z = globalThis;
class A extends x {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Oe(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return w;
  }
}
A._$litElement$ = !0, A.finalized = !0, Z.litElementHydrateSupport?.({ LitElement: A });
const Ue = Z.litElementPolyfillSupport;
Ue?.({ LitElement: A });
(Z.litElementVersions ??= []).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const He = { attribute: !0, type: String, converter: R, reflect: !1, hasChanged: F }, Re = (i = He, e, t) => {
  const { kind: s, metadata: r } = t;
  let o = globalThis.litPropertyMetadata.get(r);
  if (o === void 0 && globalThis.litPropertyMetadata.set(r, o = /* @__PURE__ */ new Map()), s === "setter" && ((i = Object.create(i)).wrapped = !0), o.set(t.name, i), s === "accessor") {
    const { name: a } = t;
    return { set(l) {
      const n = e.get.call(this);
      e.set.call(this, l), this.requestUpdate(a, n, i, !0, l);
    }, init(l) {
      return l !== void 0 && this.C(a, void 0, i, l), l;
    } };
  }
  if (s === "setter") {
    const { name: a } = t;
    return function(l) {
      const n = this[a];
      e.call(this, l), this.requestUpdate(a, n, i, !0, l);
    };
  }
  throw Error("Unsupported decorator location: " + s);
};
function L(i) {
  return (e, t) => typeof t == "object" ? Re(i, e, t) : ((s, r, o) => {
    const a = r.hasOwnProperty(o);
    return r.constructor.createProperty(o, s), a ? Object.getOwnPropertyDescriptor(r, o) : void 0;
  })(i, e, t);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function z(i) {
  return L({ ...i, state: !0, attribute: !1 });
}
const Be = ':host{display:block;width:100%;box-sizing:border-box;font-family:var(--ha-font-family, var(--paper-font-body1_-_font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif));color:var(--primary-text-color, #e1e1e6)}ha-card{background:var(--ha-card-background, var(--card-background-color, #18181b));border:var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, rgba(255, 255, 255, .08)));border-radius:var(--ha-card-border-radius, 14px);box-shadow:var(--ha-card-box-shadow, 0 4px 20px rgba(0, 0, 0, .15));padding:20px;box-sizing:border-box;position:relative;overflow:hidden}ha-card:before{content:"";position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,var(--primary-color, #0284c7),transparent);opacity:.8}.header{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}.brand-title{display:flex;align-items:center;gap:10px}.brand-icon{width:24px;height:24px;color:var(--primary-color, #0284c7);flex-shrink:0}.brand-text{display:flex;flex-direction:column}.brand-name{font-size:15px;font-weight:700;letter-spacing:-.01em;color:var(--primary-text-color, #ffffff)}.brand-subtitle{font-size:11px;font-weight:500;color:var(--secondary-text-color, #a1a1aa);text-transform:uppercase;letter-spacing:.05em}.hw-badge{font-size:11px;font-weight:700;padding:4px 10px;border-radius:9999px;background:#0ea5e91f;color:var(--primary-color, #0284c7);border:1px solid rgba(14,165,233,.25);letter-spacing:.02em}.badge-bar{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px}.chip{display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:600;padding:4px 10px;border-radius:8px;background:var(--secondary-background-color, rgba(255, 255, 255, .04));color:var(--secondary-text-color, #a1a1aa);border:1px solid var(--divider-color, rgba(255, 255, 255, .06))}.chip .dot{width:6px;height:6px;border-radius:50%;background:var(--secondary-text-color, #71717a)}.chip.active{color:var(--primary-text-color, #ffffff);background:#ffffff12}.chip.active .dot{background:var(--primary-color, #0284c7)}.chip.verified{color:var(--success-color, #10b981);background:#10b9811a;border-color:#10b98133}.chip.verified .dot{background:var(--success-color, #10b981)}.selector-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:20px}@media(max-width:480px){.selector-grid{grid-template-columns:1fr;gap:12px}}.field-group{display:flex;flex-direction:column;gap:6px}.field-label{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;color:var(--secondary-text-color, #a1a1aa)}.select-wrapper{position:relative;display:flex;align-items:center}select{appearance:none;-webkit-appearance:none;background:var(--secondary-background-color, rgba(255, 255, 255, .05));color:var(--primary-text-color, #ffffff);border:1px solid var(--divider-color, rgba(255, 255, 255, .12));border-radius:8px;padding:10px 36px 10px 14px;min-height:44px;width:100%;font-size:13px;font-weight:500;cursor:pointer;transition:border-color .2s ease,box-shadow .2s ease}select:focus{outline:none;border-color:var(--primary-color, #0284c7);box-shadow:0 0 0 2px #0ea5e940}select:disabled{opacity:.5;cursor:not-allowed}.select-chevron{position:absolute;right:12px;pointer-events:none;width:16px;height:16px;color:var(--secondary-text-color, #a1a1aa)}.btn-action{background:var(--primary-color, #0284c7);color:var(--text-primary-color, #ffffff);border:none;border-radius:8px;min-height:46px;width:100%;font-size:14px;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;transition:transform .1s ease,filter .2s ease,opacity .2s ease;box-shadow:0 2px 8px #0003}.btn-action:hover:not(:disabled){filter:brightness(1.1)}.btn-action:active:not(:disabled){transform:translateY(1px)}.btn-action:disabled{background:var(--secondary-background-color, rgba(255, 255, 255, .08));color:var(--disabled-text-color, var(--secondary-text-color, #71717a));cursor:not-allowed;box-shadow:none;border:1px solid var(--divider-color, rgba(255, 255, 255, .06))}.progress-container{display:flex;flex-direction:column;gap:8px}.progress-header{display:flex;justify-content:space-between;align-items:center;font-size:12px}.progress-status{display:flex;align-items:center;gap:6px;color:var(--secondary-text-color, #a1a1aa);font-weight:500}.pulse-dot{width:8px;height:8px;border-radius:50%;background:var(--primary-color, #0284c7);animation:pulse 1.5s infinite}@keyframes pulse{0%{transform:scale(.95);box-shadow:0 0 #0ea5e9b3}70%{transform:scale(1);box-shadow:0 0 0 6px #0ea5e900}to{transform:scale(.95);box-shadow:0 0 #0ea5e900}}.progress-percent{font-weight:700;color:var(--primary-color, #0284c7);font-variant-numeric:tabular-nums}.progress-track{background:var(--secondary-background-color, rgba(255, 255, 255, .08));border-radius:6px;height:8px;overflow:hidden;position:relative}.progress-bar{background:linear-gradient(90deg,var(--primary-color, #0284c7),#38bdf8);height:100%;border-radius:6px;transition:width .3s cubic-bezier(.4,0,.2,1)}', Te = le`
  ${ne(Be)}
`;
var Ne = Object.defineProperty, S = (i, e, t, s) => {
  for (var r = void 0, o = i.length - 1, a; o >= 0; o--)
    (a = i[o]) && (r = a(e, t, r) || r);
  return r && Ne(e, t, r), r;
};
const ze = {
  mitsubishi: "Mitsubishi Electric (CN105)",
  daikin: "Daikin (S21)",
  panasonic: "Panasonic (CNS)",
  hisense: "Hisense (AEH)",
  midea: "Midea / Carrier (UART)"
};
class y extends A {
  constructor() {
    super(...arguments), this.config = {}, this._selectedBrand = "", this._selectedVersion = "", this._isSubmitting = !1, this._errorMessage = "";
  }
  static {
    this.styles = Te;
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
      const s = t.find((r) => r.includes("firmware") || r.startsWith("update."));
      if (s) return { entity: s };
    }
    return { entity: "update.linkerlabs_openhvac_974b30_firmware" };
  }
  shouldUpdate(e) {
    if (!this.hass) return !1;
    const t = this.entityId;
    if (!t) return !0;
    const s = e.get("hass");
    if (s) {
      const r = s.states[t], o = this.hass.states[t];
      if (r === o)
        return e.has("_selectedBrand") || e.has("_selectedVersion") || e.has("_isSubmitting") || e.has("_errorMessage");
    }
    return !0;
  }
  connectedCallback() {
    super.connectedCallback(), this.requestUpdate();
  }
  _getFriendlyBrand(e) {
    const t = e.toLowerCase().trim();
    return ze[t] || e.toUpperCase();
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
      return v`<ha-card><div style="padding: 16px;">Searching for OpenHVAC firmware entities...</div></ha-card>`;
    const t = this.hass.states[e];
    if (!t)
      return v`
        <ha-card>
          <div style="padding: 16px; color: var(--error-color, #ef4444);">
            Entity <strong>${e}</strong> not found in Home Assistant.
          </div>
        </ha-card>
      `;
    const s = t.attributes || {}, r = !!(s.in_progress || this._isSubmitting), o = Math.min(Math.max(s.update_percentage ?? 0, 0), 100), a = (s.current_brand || "mitsubishi").toLowerCase(), l = t.state || s.installed_version || "v1.0.0", n = s.hw_revision || "Rev 1.0", d = s.active_partition || "ota_0", p = s.status_message || `Flashing target partition (${o}%)...`, c = s.available_brands && s.available_brands.length > 0 ? s.available_brands : ["mitsubishi", "daikin", "panasonic", "hisense"], f = s.available_versions && s.available_versions.length > 0 ? s.available_versions : [l, s.latest_version].filter(Boolean);
    !this._selectedBrand && c.length > 0 && (this._selectedBrand = c.includes(a) ? a : c[0]), !this._selectedVersion && f.length > 0 && (this._selectedVersion = s.latest_version || l);
    const g = this._selectedBrand.toLowerCase() === a && this._selectedVersion.toLowerCase() === l.toLowerCase();
    return v`
      <ha-card>
        <!-- Header -->
        <div class="header">
          <div class="brand-title">
            <svg class="brand-icon" viewBox="0 0 512 512" fill="none">
              <path d="M 199,108 L 51,255 L 199,403 L 346,256 L 292,201 L 263,230 L 288,256 L 200,344 L 110,256 L 198,167 L 219,186 L 248,157 Z" fill="currentColor" />
              <path d="M 312,108 L 165,255 L 219,310 L 248,281 L 223,255 L 311,167 L 401,255 L 313,344 L 292,325 L 263,354 L 312,403 L 460,255 Z" fill="#0ea5e9" />
            </svg>
            <div class="brand-text">
              <span class="brand-name">${this.config?.title || "OpenHVAC"}</span>
              <span class="brand-subtitle">Firmware Lifecycle Supervisor</span>
            </div>
          </div>
          <span class="hw-badge">${n}</span>
        </div>

        <!-- Status Badges -->
        <div class="badge-bar">
          <span class="chip active">
            <span class="dot"></span>
            Active: ${a.toUpperCase()}
          </span>
          <span class="chip active">
            <span class="dot"></span>
            Ver: ${l}
          </span>
          <span class="chip">
            <span class="dot"></span>
            Slot: ${d}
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
                ?disabled=${r}
                @change=${(u) => this._selectedBrand = u.target.value}
              >
                ${c.map(
      (u) => v`
                    <option value=${u} ?selected=${this._selectedBrand === u}>
                      ${this._getFriendlyBrand(u)}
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
                ?disabled=${r}
                @change=${(u) => this._selectedVersion = u.target.value}
              >
                ${f.map(
      (u) => v`
                    <option value=${u} ?selected=${this._selectedVersion === u}>
                      ${u} ${u === s.latest_version ? "(Latest)" : ""}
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
        ${r ? v`
              <div class="progress-container">
                <div class="progress-header">
                  <span class="progress-status">
                    <span class="pulse-dot"></span>
                    ${p}
                  </span>
                  <span class="progress-percent">${o}%</span>
                </div>
                <div class="progress-track">
                  <div class="progress-bar" style="width: ${o}%;"></div>
                </div>
              </div>
            ` : v`
              <button
                class="btn-action"
                ?disabled=${g || this._isSubmitting}
                @click=${this._handleFlashAction}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
                ${g ? "Target Engine Already Active" : "Flash Engine via LAN"}
              </button>
            `}

        <!-- Inline Error Message -->
        ${this._errorMessage ? v`
              <div style="margin-top: 10px; font-size: 12px; color: var(--error-color, #ef4444);">
                ⚠️ ${this._errorMessage}
              </div>
            ` : h}
      </ha-card>
    `;
  }
}
S([
  L({ attribute: !1 })
], y.prototype, "hass");
S([
  L({ type: Object })
], y.prototype, "config");
S([
  z()
], y.prototype, "_selectedBrand");
S([
  z()
], y.prototype, "_selectedVersion");
S([
  z()
], y.prototype, "_isSubmitting");
S([
  z()
], y.prototype, "_errorMessage");
var Ve = Object.defineProperty, J = (i, e, t, s) => {
  for (var r = void 0, o = i.length - 1, a; o >= 0; o--)
    (a = i[o]) && (r = a(e, t, r) || r);
  return r && Ve(e, t, r), r;
};
class V extends A {
  constructor() {
    super(...arguments), this.narrow = !1;
  }
  static {
    this.styles = le`
    :host {
      display: flex;
      flex-direction: column;
      height: 100vh;
      background-color: var(--primary-background-color, #0f172a);
      color: var(--primary-text-color, #f8fafc);
      overflow-y: auto;
      box-sizing: border-box;
    }
    .panel-header {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 16px 24px;
      background-color: var(--app-header-background-color, #1e293b);
      border-bottom: 1px solid var(--divider-color, rgba(255, 255, 255, 0.08));
    }
    .panel-title {
      font-size: 20px;
      font-weight: 700;
      margin: 0;
      color: var(--primary-text-color, #f8fafc);
      letter-spacing: -0.025em;
    }
    .panel-subtitle {
      font-size: 13px;
      color: var(--secondary-text-color, #94a3b8);
      margin-left: 8px;
    }
    .panel-content {
      max-width: 720px;
      width: 100%;
      margin: 32px auto;
      padding: 0 16px;
      box-sizing: border-box;
    }
  `;
  }
  render() {
    return v`
      <div class="panel-header">
        ${this.narrow ? v`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>` : null}
        <svg viewBox="0 0 512 512" fill="none" style="width: 28px; height: 28px; flex-shrink: 0; margin-right: 8px;">
          <path d="M 199,108 L 51,255 L 199,403 L 346,256 L 292,201 L 263,230 L 288,256 L 200,344 L 110,256 L 198,167 L 219,186 L 248,157 Z" fill="currentColor" />
          <path d="M 312,108 L 165,255 L 219,310 L 248,281 L 223,255 L 311,167 L 401,255 L 313,344 L 292,325 L 263,354 L 312,403 L 460,255 Z" fill="#0ea5e9" />
        </svg>
        <h1 class="panel-title">LinkerLabs OpenHVAC</h1>
        <span class="panel-subtitle">Firmware Lifecycle Supervisor</span>
      </div>
      <div class="panel-content">
        <openhvac-card .hass=${this.hass}></openhvac-card>
      </div>
    `;
  }
}
J([
  L({ attribute: !1 })
], V.prototype, "hass");
J([
  L({ type: Boolean })
], V.prototype, "narrow");
J([
  L({ type: Object })
], V.prototype, "panel");
window.customIconsets = window.customIconsets || {};
window.customIconsets.openhvac = async () => ({
  path: "M9.33,5.06L2.39,11.95L9.33,18.89L16.22,12.0L13.69,9.42L12.33,10.78L13.5,12.0L9.38,16.12L5.16,12.0L9.28,7.83L10.27,8.72L11.62,7.36ZM14.62,5.06L7.73,11.95L10.27,14.53L11.62,13.17L10.45,11.95L14.58,7.83L18.8,11.95L14.67,16.12L13.69,15.23L12.33,16.59L14.62,18.89L21.56,11.95Z",
  viewBox: "0 0 24 24"
});
try {
  customElements.get("openhvac-card") || customElements.define("openhvac-card", y);
} catch {
}
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", V);
} catch {
}
window.customCards = window.customCards || [];
window.customCards.some((i) => i.type === "openhvac-card") || window.customCards.push({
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
  y as OpenHVACCard,
  V as OpenHVACPanel
};
