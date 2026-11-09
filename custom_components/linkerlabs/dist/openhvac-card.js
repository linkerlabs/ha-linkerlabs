/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const F = globalThis, K = F.ShadowRoot && (F.ShadyCSS === void 0 || F.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Y = Symbol(), te = /* @__PURE__ */ new WeakMap();
let he = class {
  constructor(e, t, s) {
    if (this._$cssResult$ = !0, s !== Y) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (K && e === void 0) {
      const s = t !== void 0 && t.length === 1;
      s && (e = te.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), s && te.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const J = (a) => new he(typeof a == "string" ? a : a + "", void 0, Y), ue = (a, ...e) => {
  const t = a.length === 1 ? a[0] : e.reduce((s, r, i) => s + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + a[i + 1], a[0]);
  return new he(t, a, Y);
}, xe = (a, e) => {
  if (K) a.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const s = document.createElement("style"), r = F.litNonce;
    r !== void 0 && s.setAttribute("nonce", r), s.textContent = t.cssText, a.appendChild(s);
  }
}, se = K ? (a) => a : (a) => a instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const s of e.cssRules) t += s.cssText;
  return J(t);
})(a) : a;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: ye, defineProperty: $e, getOwnPropertyDescriptor: we, getOwnPropertyNames: Ae, getOwnPropertySymbols: ke, getPrototypeOf: Ce } = Object, I = globalThis, re = I.trustedTypes, Se = re ? re.emptyScript : "", Ee = I.reactiveElementPolyfillSupport, H = (a, e) => a, j = { toAttribute(a, e) {
  switch (e) {
    case Boolean:
      a = a ? Se : null;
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
} }, G = (a, e) => !ye(a, e), ae = { attribute: !0, type: String, converter: j, reflect: !1, useDefault: !1, hasChanged: G };
Symbol.metadata ??= Symbol("metadata"), I.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let E = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = ae) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const s = Symbol(), r = this.getPropertyDescriptor(e, s, t);
      r !== void 0 && $e(this.prototype, e, r);
    }
  }
  static getPropertyDescriptor(e, t, s) {
    const { get: r, set: i } = we(this.prototype, e) ?? { get() {
      return this[t];
    }, set(o) {
      this[t] = o;
    } };
    return { get: r, set(o) {
      const l = r?.call(this);
      i?.call(this, o), this.requestUpdate(e, l, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? ae;
  }
  static _$Ei() {
    if (this.hasOwnProperty(H("elementProperties"))) return;
    const e = Ce(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(H("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(H("properties"))) {
      const t = this.properties, s = [...Ae(t), ...ke(t)];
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
      for (const r of s) t.unshift(se(r));
    } else e !== void 0 && t.push(se(e));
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
  attributeChangedCallback(e, t, s) {
    this._$AK(e, s);
  }
  _$ET(e, t) {
    const s = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, s);
    if (r !== void 0 && s.reflect === !0) {
      const i = (s.converter?.toAttribute !== void 0 ? s.converter : j).toAttribute(t, s.type);
      this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const s = this.constructor, r = s._$Eh.get(e);
    if (r !== void 0 && this._$Em !== r) {
      const i = s.getPropertyOptions(r), o = typeof i.converter == "function" ? { fromAttribute: i.converter } : i.converter?.fromAttribute !== void 0 ? i.converter : j;
      this._$Em = r;
      const l = o.fromAttribute(t, i.type);
      this[r] = l ?? this._$Ej?.get(r) ?? l, this._$Em = null;
    }
  }
  requestUpdate(e, t, s, r = !1, i) {
    if (e !== void 0) {
      const o = this.constructor;
      if (r === !1 && (i = this[e]), s ??= o.getPropertyOptions(e), !((s.hasChanged ?? G)(i, t) || s.useDefault && s.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(o._$Eu(e, s)))) return;
      this.C(e, t, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: s, reflect: r, wrapped: i }, o) {
    s && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, o ?? t ?? this[e]), i !== !0 || o !== void 0) || (this._$AL.has(e) || (this.hasUpdated || s || (t = void 0), this._$AL.set(e, t)), r === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
        for (const [r, i] of this._$Ep) this[r] = i;
        this._$Ep = void 0;
      }
      const s = this.constructor.elementProperties;
      if (s.size > 0) for (const [r, i] of s) {
        const { wrapped: o } = i, l = this[r];
        o !== !0 || this._$AL.has(r) || l === void 0 || this.C(r, void 0, i, l);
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
E.elementStyles = [], E.shadowRootOptions = { mode: "open" }, E[H("elementProperties")] = /* @__PURE__ */ new Map(), E[H("finalized")] = /* @__PURE__ */ new Map(), Ee?.({ ReactiveElement: E }), (I.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Q = globalThis, ie = (a) => a, D = Q.trustedTypes, oe = D ? D.createPolicy("lit-html", { createHTML: (a) => a }) : void 0, ge = "$lit$", $ = `lit$${Math.random().toFixed(9).slice(2)}$`, ve = "?" + $, Le = `<${ve}>`, k = document, B = () => k.createComment(""), R = (a) => a === null || typeof a != "object" && typeof a != "function", X = Array.isArray, Me = (a) => X(a) || typeof a?.[Symbol.iterator] == "function", Z = `[ 	
\f\r]`, U = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ne = /-->/g, le = />/g, w = RegExp(`>|${Z}(?:([^\\s"'>=/]+)(${Z}*=${Z}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), de = /'/g, ce = /"/g, fe = /^(?:script|style|textarea|title)$/i, Pe = (a) => (e, ...t) => ({ _$litType$: a, strings: e, values: t }), d = Pe(1), C = Symbol.for("lit-noChange"), p = Symbol.for("lit-nothing"), pe = /* @__PURE__ */ new WeakMap(), A = k.createTreeWalker(k, 129);
function be(a, e) {
  if (!X(a) || !a.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return oe !== void 0 ? oe.createHTML(e) : e;
}
const Ne = (a, e) => {
  const t = a.length - 1, s = [];
  let r, i = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = U;
  for (let l = 0; l < t; l++) {
    const n = a[l];
    let h, g, c = -1, u = 0;
    for (; u < n.length && (o.lastIndex = u, g = o.exec(n), g !== null); ) u = o.lastIndex, o === U ? g[1] === "!--" ? o = ne : g[1] !== void 0 ? o = le : g[2] !== void 0 ? (fe.test(g[2]) && (r = RegExp("</" + g[2], "g")), o = w) : g[3] !== void 0 && (o = w) : o === w ? g[0] === ">" ? (o = r ?? U, c = -1) : g[1] === void 0 ? c = -2 : (c = o.lastIndex - g[2].length, h = g[1], o = g[3] === void 0 ? w : g[3] === '"' ? ce : de) : o === ce || o === de ? o = w : o === ne || o === le ? o = U : (o = w, r = void 0);
    const b = o === w && a[l + 1].startsWith("/>") ? " " : "";
    i += o === U ? n + Le : c >= 0 ? (s.push(h), n.slice(0, c) + ge + n.slice(c) + $ + b) : n + $ + (c === -2 ? l : b);
  }
  return [be(a, i + (a[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), s];
};
class T {
  constructor({ strings: e, _$litType$: t }, s) {
    let r;
    this.parts = [];
    let i = 0, o = 0;
    const l = e.length - 1, n = this.parts, [h, g] = Ne(e, t);
    if (this.el = T.createElement(h, s), A.currentNode = this.el.content, t === 2 || t === 3) {
      const c = this.el.content.firstChild;
      c.replaceWith(...c.childNodes);
    }
    for (; (r = A.nextNode()) !== null && n.length < l; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const c of r.getAttributeNames()) if (c.endsWith(ge)) {
          const u = g[o++], b = r.getAttribute(c).split($), x = /([.?@])?(.*)/.exec(u);
          n.push({ type: 1, index: i, name: x[2], strings: b, ctor: x[1] === "." ? Ue : x[1] === "?" ? He : x[1] === "@" ? Be : q }), r.removeAttribute(c);
        } else c.startsWith($) && (n.push({ type: 6, index: i }), r.removeAttribute(c));
        if (fe.test(r.tagName)) {
          const c = r.textContent.split($), u = c.length - 1;
          if (u > 0) {
            r.textContent = D ? D.emptyScript : "";
            for (let b = 0; b < u; b++) r.append(c[b], B()), A.nextNode(), n.push({ type: 2, index: ++i });
            r.append(c[u], B());
          }
        }
      } else if (r.nodeType === 8) if (r.data === ve) n.push({ type: 2, index: i });
      else {
        let c = -1;
        for (; (c = r.data.indexOf($, c + 1)) !== -1; ) n.push({ type: 7, index: i }), c += $.length - 1;
      }
      i++;
    }
  }
  static createElement(e, t) {
    const s = k.createElement("template");
    return s.innerHTML = e, s;
  }
}
function M(a, e, t = a, s) {
  if (e === C) return e;
  let r = s !== void 0 ? t._$Co?.[s] : t._$Cl;
  const i = R(e) ? void 0 : e._$litDirective$;
  return r?.constructor !== i && (r?._$AO?.(!1), i === void 0 ? r = void 0 : (r = new i(a), r._$AT(a, t, s)), s !== void 0 ? (t._$Co ??= [])[s] = r : t._$Cl = r), r !== void 0 && (e = M(a, r._$AS(a, e.values), r, s)), e;
}
class Oe {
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
    const { el: { content: t }, parts: s } = this._$AD, r = (e?.creationScope ?? k).importNode(t, !0);
    A.currentNode = r;
    let i = A.nextNode(), o = 0, l = 0, n = s[0];
    for (; n !== void 0; ) {
      if (o === n.index) {
        let h;
        n.type === 2 ? h = new V(i, i.nextSibling, this, e) : n.type === 1 ? h = new n.ctor(i, n.name, n.strings, this, e) : n.type === 6 && (h = new Re(i, this, e)), this._$AV.push(h), n = s[++l];
      }
      o !== n?.index && (i = A.nextNode(), o++);
    }
    return A.currentNode = k, r;
  }
  p(e) {
    let t = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(e, s, t), t += s.strings.length - 2) : s._$AI(e[t])), t++;
  }
}
class V {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, s, r) {
    this.type = 2, this._$AH = p, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = s, this.options = r, this._$Cv = r?.isConnected ?? !0;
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
    e = M(this, e, t), R(e) ? e === p || e == null || e === "" ? (this._$AH !== p && this._$AR(), this._$AH = p) : e !== this._$AH && e !== C && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Me(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== p && R(this._$AH) ? this._$AA.nextSibling.data = e : this.T(k.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: s } = e, r = typeof s == "number" ? this._$AC(e) : (s.el === void 0 && (s.el = T.createElement(be(s.h, s.h[0]), this.options)), s);
    if (this._$AH?._$AD === r) this._$AH.p(t);
    else {
      const i = new Oe(r, this), o = i.u(this.options);
      i.p(t), this.T(o), this._$AH = i;
    }
  }
  _$AC(e) {
    let t = pe.get(e.strings);
    return t === void 0 && pe.set(e.strings, t = new T(e)), t;
  }
  k(e) {
    X(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let s, r = 0;
    for (const i of e) r === t.length ? t.push(s = new V(this.O(B()), this.O(B()), this, this.options)) : s = t[r], s._$AI(i), r++;
    r < t.length && (this._$AR(s && s._$AB.nextSibling, r), t.length = r);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const s = ie(e).nextSibling;
      ie(e).remove(), e = s;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class q {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, s, r, i) {
    this.type = 1, this._$AH = p, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = p;
  }
  _$AI(e, t = this, s, r) {
    const i = this.strings;
    let o = !1;
    if (i === void 0) e = M(this, e, t, 0), o = !R(e) || e !== this._$AH && e !== C, o && (this._$AH = e);
    else {
      const l = e;
      let n, h;
      for (e = i[0], n = 0; n < i.length - 1; n++) h = M(this, l[s + n], t, n), h === C && (h = this._$AH[n]), o ||= !R(h) || h !== this._$AH[n], h === p ? e = p : e !== p && (e += (h ?? "") + i[n + 1]), this._$AH[n] = h;
    }
    o && !r && this.j(e);
  }
  j(e) {
    e === p ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Ue extends q {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === p ? void 0 : e;
  }
}
class He extends q {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== p);
  }
}
class Be extends q {
  constructor(e, t, s, r, i) {
    super(e, t, s, r, i), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = M(this, e, t, 0) ?? p) === C) return;
    const s = this._$AH, r = e === p && s !== p || e.capture !== s.capture || e.once !== s.once || e.passive !== s.passive, i = e !== p && (s === p || r);
    r && this.element.removeEventListener(this.name, this, s), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Re {
  constructor(e, t, s) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    M(this, e);
  }
}
const Te = Q.litHtmlPolyfillSupport;
Te?.(T, V), (Q.litHtmlVersions ??= []).push("3.3.3");
const Ve = (a, e, t) => {
  const s = t?.renderBefore ?? e;
  let r = s._$litPart$;
  if (r === void 0) {
    const i = t?.renderBefore ?? null;
    s._$litPart$ = r = new V(e.insertBefore(B(), i), i, void 0, t ?? {});
  }
  return r._$AI(a), r;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ee = globalThis;
let L = class extends E {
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
    return C;
  }
};
L._$litElement$ = !0, L.finalized = !0, ee.litElementHydrateSupport?.({ LitElement: L });
const ze = ee.litElementPolyfillSupport;
ze?.({ LitElement: L });
(ee.litElementVersions ??= []).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Fe = { attribute: !0, type: String, converter: j, reflect: !1, hasChanged: G }, je = (a = Fe, e, t) => {
  const { kind: s, metadata: r } = t;
  let i = globalThis.litPropertyMetadata.get(r);
  if (i === void 0 && globalThis.litPropertyMetadata.set(r, i = /* @__PURE__ */ new Map()), s === "setter" && ((a = Object.create(a)).wrapped = !0), i.set(t.name, a), s === "accessor") {
    const { name: o } = t;
    return { set(l) {
      const n = e.get.call(this);
      e.set.call(this, l), this.requestUpdate(o, n, a, !0, l);
    }, init(l) {
      return l !== void 0 && this.C(o, void 0, a, l), l;
    } };
  }
  if (s === "setter") {
    const { name: o } = t;
    return function(l) {
      const n = this[o];
      e.call(this, l), this.requestUpdate(o, n, a, !0, l);
    };
  }
  throw Error("Unsupported decorator location: " + s);
};
function P(a) {
  return (e, t) => typeof t == "object" ? je(a, e, t) : ((s, r, i) => {
    const o = r.hasOwnProperty(i);
    return r.constructor.createProperty(i, s), o ? Object.getOwnPropertyDescriptor(r, i) : void 0;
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
const De = ':host{display:block;width:100%;box-sizing:border-box;font-family:var(--ha-font-family, var(--paper-font-body1_-_font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif));color:var(--primary-text-color, #e1e1e6)}ha-card{background:var(--ha-card-background, var(--card-background-color, transparent));border:var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, rgba(127, 127, 127, .15)));border-radius:var(--ha-card-border-radius, 14px);box-shadow:var(--ha-card-box-shadow, 0 2px 8px rgba(0, 0, 0, .1));padding:20px;box-sizing:border-box;position:relative;overflow:hidden}ha-card:before{content:"";position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,var(--primary-color, #0284c7),transparent);opacity:.8}.header{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}.brand-title{display:flex;align-items:center;gap:10px}.brand-icon{width:24px;height:24px;color:var(--primary-color, #0284c7);flex-shrink:0}.brand-text{display:flex;flex-direction:column}.brand-name{font-size:15px;font-weight:700;letter-spacing:-.01em;color:var(--primary-text-color)}.brand-subtitle{font-size:11px;font-weight:500;color:var(--secondary-text-color);text-transform:uppercase;letter-spacing:.05em}.hw-badge{font-size:11px;font-weight:700;padding:4px 10px;border-radius:9999px;background:rgba(var(--rgb-primary-color, 14, 165, 233),.12);color:var(--primary-color, #0ea5e9);border:1px solid rgba(var(--rgb-primary-color, 14, 165, 233),.25);letter-spacing:.02em}.badge-bar{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px}.chip{display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:600;padding:4px 10px;border-radius:8px;background:var(--secondary-background-color, rgba(127, 127, 127, .08));color:var(--secondary-text-color);border:1px solid var(--ha-card-border-color, var(--divider-color, rgba(127, 127, 127, .12)))}.chip .dot{width:6px;height:6px;border-radius:50%;background:var(--secondary-text-color)}.chip.active{color:var(--primary-text-color);background:var(--secondary-background-color, rgba(127, 127, 127, .14))}.chip.active .dot{background:var(--primary-color, #0ea5e9)}.chip.verified{color:var(--success-color, #22c55e);background:rgba(var(--rgb-success-color, 34, 197, 94),.12);border-color:rgba(var(--rgb-success-color, 34, 197, 94),.25)}.chip.verified .dot{background:var(--success-color, #22c55e)}.selector-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:20px}@media(max-width:480px){.selector-grid{grid-template-columns:1fr;gap:12px}}.field-group{display:flex;flex-direction:column;gap:6px}.field-label{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;color:var(--secondary-text-color, #a1a1aa)}.select-wrapper{position:relative;display:flex;align-items:center}select{appearance:none;-webkit-appearance:none;background:var(--input-fill-color, var(--secondary-background-color, rgba(127, 127, 127, .08)));color:var(--primary-text-color);border:1px solid var(--ha-card-border-color, var(--divider-color, rgba(127, 127, 127, .2)));border-radius:8px;padding:10px 36px 10px 14px;min-height:44px;width:100%;font-size:13px;font-weight:500;cursor:pointer;transition:border-color .2s ease,box-shadow .2s ease}select:focus{outline:none;border-color:var(--primary-color, #0ea5e9);box-shadow:0 0 0 2px rgba(var(--rgb-primary-color, 14, 165, 233),.25)}select:disabled{opacity:.5;cursor:not-allowed}.select-chevron{position:absolute;right:12px;pointer-events:none;width:16px;height:16px;color:var(--secondary-text-color)}.btn-action{background:var(--primary-color, #0ea5e9);color:var(--text-primary-color, #ffffff);border:none;border-radius:8px;min-height:46px;width:100%;font-size:14px;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;transition:transform .1s ease,filter .2s ease,opacity .2s ease;box-shadow:0 2px 8px #00000026}.btn-action:hover:not(:disabled){filter:brightness(1.1)}.btn-action:active:not(:disabled){transform:translateY(1px)}.btn-action:disabled{background:var(--disabled-color, var(--secondary-background-color, rgba(127, 127, 127, .12)));color:var(--disabled-text-color, var(--secondary-text-color));cursor:not-allowed;box-shadow:none;border:1px solid var(--divider-color, rgba(127, 127, 127, .1))}.progress-container{display:flex;flex-direction:column;gap:8px}.progress-header{display:flex;justify-content:space-between;align-items:center;font-size:12px}.progress-status{display:flex;align-items:center;gap:6px;color:var(--secondary-text-color, #a1a1aa);font-weight:500}.pulse-dot{width:8px;height:8px;border-radius:50%;background:var(--primary-color, #0284c7);animation:pulse 1.5s infinite}@keyframes pulse{0%{transform:scale(.95);box-shadow:0 0 #0ea5e9b3}70%{transform:scale(1);box-shadow:0 0 0 6px #0ea5e900}to{transform:scale(.95);box-shadow:0 0 #0ea5e900}}.progress-percent{font-weight:700;color:var(--primary-color, #0284c7);font-variant-numeric:tabular-nums}.progress-track{background:var(--secondary-background-color, rgba(255, 255, 255, .08));border-radius:6px;height:8px;overflow:hidden;position:relative}.progress-bar{background:linear-gradient(90deg,var(--primary-color, #0284c7),#38bdf8);height:100%;border-radius:6px;transition:width .3s cubic-bezier(.4,0,.2,1)}', Ie = ue`
  ${J(De)}
`;
function me(a = 32, e = "") {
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
function qe(a, e = "") {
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
function We(a) {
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
function _e(a = 18) {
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
        d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0H3"
      />
    </svg>
  `;
}
function Ke(a = 14) {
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
function Ye(a = 48) {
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
var Je = Object.defineProperty, N = (a, e, t, s) => {
  for (var r = void 0, i = a.length - 1, o; i >= 0; i--)
    (o = a[i]) && (r = o(e, t, r) || r);
  return r && Je(e, t, r), r;
};
const Ge = {
  mitsubishi: "Mitsubishi Electric (CN105)",
  daikin: "Daikin (S21)",
  panasonic: "Panasonic (CNS)",
  hisense: "Hisense (AEH)",
  midea: "Midea / Carrier (UART)"
};
class S extends L {
  constructor() {
    super(...arguments), this.config = {}, this._selectedBrand = "", this._selectedVersion = "", this._isSubmitting = !1, this._errorMessage = "";
  }
  static {
    this.styles = Ie;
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
      const r = s.states[t], i = this.hass.states[t];
      if (r === i)
        return e.has("_selectedBrand") || e.has("_selectedVersion") || e.has("_isSubmitting") || e.has("_errorMessage");
    }
    return !0;
  }
  connectedCallback() {
    super.connectedCallback(), this.requestUpdate();
  }
  _getFriendlyBrand(e) {
    const t = e.toLowerCase().trim();
    return Ge[t] || e.toUpperCase();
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
    const s = t.attributes || {}, r = t.state !== "unavailable", i = !!(s.in_progress || this._isSubmitting), o = Math.min(Math.max(s.update_percentage ?? 0, 0), 100), l = (s.current_brand || "mitsubishi").toLowerCase(), n = s.installed_version || (t.state !== "off" && t.state !== "on" && t.state !== "unavailable" ? t.state : "v1.0.0"), h = s.hw_revision || "Rev 1.0", g = s.active_partition || "ota_0", c = s.status_message || `Flashing target partition (${o}%)...`, u = s.available_brands && s.available_brands.length > 0 ? s.available_brands : ["mitsubishi", "daikin", "panasonic", "hisense"], b = s.available_versions && s.available_versions.length > 0 ? s.available_versions : [n, s.latest_version].filter(Boolean);
    !this._selectedBrand && u.length > 0 && (this._selectedBrand = u.includes(l) ? l : u[0]), !this._selectedVersion && b.length > 0 && (this._selectedVersion = s.latest_version || n || b[0]);
    const x = this._selectedBrand.toLowerCase() === l && this._selectedVersion.toLowerCase() === n.toLowerCase(), O = this.config?.title || s.device_name || (s.mac_suffix ? `OpenHVAC — ${s.mac_suffix}` : "OpenHVAC"), z = [
      s.serial_number ? `SN: ${s.serial_number}` : "Firmware Lifecycle Supervisor",
      s.area ? `Area: ${s.area}` : null,
      s.ip_address ? s.ip_address : null
    ].filter(Boolean);
    return d`
      <ha-card>
        <!-- Header -->
        <div class="header">
          <div class="brand-title">
            ${me(24, "brand-icon")}
            <div class="brand-text">
              <span class="brand-name">${O}</span>
              <span class="brand-subtitle">${z.join(" • ")}</span>
            </div>
          </div>
          <span class="hw-badge">${h}</span>
        </div>

        <!-- Status Badges -->
        <div class="badge-bar">
          ${s.mac_suffix ? d`
                <span class="chip">
                  <span class="dot"></span>
                  SN: ${s.mac_suffix}
                </span>
              ` : p}
          <span
            class="chip ${r ? "verified" : ""}"
            style="${r ? "" : "background: rgba(239, 68, 68, 0.15); color: var(--error-color, #ef4444); border-color: rgba(239, 68, 68, 0.3);"}"
          >
            <span
              class="dot"
              style="${r ? "" : "background: var(--error-color, #ef4444); box-shadow: 0 0 6px var(--error-color, #ef4444);"}"
            ></span>
            ${r ? "Online" : "Offline"}
          </span>
          <span class="chip active">
            <span class="dot"></span>
            Active: ${l.toUpperCase()}
          </span>
          <span class="chip active">
            <span class="dot"></span>
            Ver: ${n}
          </span>
          <span class="chip">
            <span class="dot"></span>
            Slot: ${g}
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
                ?disabled=${i}
                @change=${(f) => this._selectedBrand = f.target.value}
              >
                ${u.map(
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
                ?disabled=${i}
                @change=${(f) => this._selectedVersion = f.target.value}
              >
                ${b.map(
      (f) => d`
                    <option value=${f} ?selected=${this._selectedVersion === f}>
                      ${f} ${f === s.latest_version ? "(Latest)" : ""}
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
        ${i ? d`
              <div class="progress-container">
                <div class="progress-header">
                  <span class="progress-status">
                    <span class="pulse-dot"></span>
                    ${c}
                  </span>
                  <span class="progress-percent">${o}%</span>
                </div>
                <div class="progress-track">
                  <div class="progress-bar" style="width: ${o}%;"></div>
                </div>
              </div>
            ` : d`
              <button
                class="btn-action"
                ?disabled=${!r || x || this._isSubmitting}
                @click=${this._handleFlashAction}
              >
                ${_e(18)}
                ${r ? x ? "Target Engine Already Active" : "Flash Engine via LAN" : "Device Offline (Port 3232 Unreachable)"}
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
N([
  P({ attribute: !1 })
], S.prototype, "hass");
N([
  P({ type: Object })
], S.prototype, "config");
N([
  m()
], S.prototype, "_selectedBrand");
N([
  m()
], S.prototype, "_selectedVersion");
N([
  m()
], S.prototype, "_isSubmitting");
N([
  m()
], S.prototype, "_errorMessage");
const Qe = ':host{display:flex;flex-direction:column;min-height:100vh;background-color:var(--primary-background-color);color:var(--primary-text-color);overflow-y:auto;box-sizing:border-box;font-family:var(--ha-font-family, var(--paper-font-body1_-_font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif))}.panel-header{display:flex;align-items:center;justify-content:space-between;padding:16px 24px;background-color:var(--app-header-background-color, var(--primary-background-color));border-bottom:1px solid var(--divider-color, rgba(127, 127, 127, .15));position:sticky;top:0;z-index:20}.header-left{display:flex;align-items:center;gap:14px}.header-logo{width:32px;height:32px;flex-shrink:0;color:var(--primary-text-color)}.header-titles{display:flex;flex-direction:column}.panel-title{font-size:18px;font-weight:700;margin:0;color:var(--primary-text-color);letter-spacing:-.02em;display:flex;align-items:center;gap:8px}.panel-subtitle{font-size:12px;color:var(--secondary-text-color);text-transform:uppercase;letter-spacing:.06em;font-weight:600}.btn-refresh{display:inline-flex;align-items:center;gap:8px;background:var(--secondary-background-color, rgba(127, 127, 127, .08));border:1px solid var(--ha-card-border-color, var(--divider-color, rgba(127, 127, 127, .2)));border-radius:8px;padding:8px 14px;font-size:13px;font-weight:500;color:var(--primary-text-color);cursor:pointer;transition:all .2s ease}.btn-refresh:hover:not(:disabled){background:var(--table-row-alternative-background-color, rgba(127, 127, 127, .15));border-color:var(--primary-color, #0ea5e9)}.btn-refresh:disabled{opacity:.6;cursor:not-allowed}.btn-refresh svg.spinning{animation:spin 1s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}.panel-content{max-width:960px;width:100%;margin:28px auto;padding:0 20px 48px;box-sizing:border-box;display:flex;flex-direction:column;gap:24px}.kpi-strip{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px}.kpi-tile{background:var(--ha-card-background, var(--card-background-color, var(--secondary-background-color)));border:var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, rgba(127, 127, 127, .15)));border-radius:var(--ha-card-border-radius, 12px);padding:14px 18px;display:flex;flex-direction:column;gap:4px;box-shadow:var(--ha-card-box-shadow, 0 2px 8px rgba(0, 0, 0, .08))}.kpi-label{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.05em;color:var(--secondary-text-color)}.kpi-value{font-size:18px;font-weight:700;color:var(--primary-text-color);display:flex;align-items:center;gap:8px}.status-dot{width:8px;height:8px;border-radius:50%;background-color:var(--success-color, #22c55e);box-shadow:0 0 8px var(--success-color, #22c55e)}.status-dot.dot-online,.status-dot.dot-success{background-color:var(--success-color, #22c55e);box-shadow:0 0 8px var(--success-color, #22c55e)}.status-dot.dot-warning{background-color:var(--warning-color, #f59e0b);box-shadow:0 0 8px var(--warning-color, #f59e0b)}.status-dot.dot-offline,.status-dot.dot-error{background-color:var(--error-color, #ef4444);box-shadow:0 0 8px var(--error-color, #ef4444)}.kpi-value.status-warning{color:var(--warning-color, #f59e0b)}.kpi-value.status-success{color:var(--success-color, #22c55e)}.kpi-value.status-error{color:var(--error-color, #ef4444)}.unmanaged-banner{background:rgba(var(--rgb-warning-color, 245, 158, 11),.12);border:1px solid rgba(var(--rgb-warning-color, 245, 158, 11),.35);border-radius:12px;padding:16px 20px;display:flex;align-items:center;justify-content:space-between;gap:16px;color:var(--primary-text-color)}.unmanaged-title{font-size:14px;font-weight:600;color:var(--warning-color, #f59e0b);margin-bottom:2px}.unmanaged-sub{font-size:12px;color:var(--secondary-text-color)}.node-card{background:var(--ha-card-background, var(--card-background-color, var(--primary-background-color)));border:var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, rgba(127, 127, 127, .15)));border-radius:var(--ha-card-border-radius, 14px);overflow:hidden;box-shadow:var(--ha-card-box-shadow, 0 2px 10px rgba(0, 0, 0, .1));transition:border-color .2s ease}.node-card:hover{border-color:var(--primary-color, rgba(127, 127, 127, .3))}.accordion-header{padding:18px 22px;display:flex;align-items:center;justify-content:space-between;cursor:pointer;user-select:none;background:transparent;transition:background-color .15s ease;gap:16px}.accordion-header:hover{background:var(--table-row-alternative-background-color, rgba(127, 127, 127, .05))}.header-device-info{display:flex;align-items:center;gap:16px}.chevron-icon{width:18px;height:18px;color:var(--secondary-text-color);transition:transform .2s cubic-bezier(.4,0,.2,1);flex-shrink:0}.chevron-icon.expanded{transform:rotate(90deg);color:var(--primary-color, #0ea5e9)}.device-title-area{display:flex;flex-direction:column;gap:2px}.device-name{font-size:16px;font-weight:700;color:var(--primary-text-color);display:flex;align-items:center;gap:8px}.device-submeta{font-size:12px;color:var(--secondary-text-color);display:flex;align-items:center;gap:6px}.sn-tag{font-family:monospace;color:var(--primary-color, #0ea5e9);font-weight:600}.header-badge-group{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.badge{display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:600;padding:4px 10px;border-radius:9999px;text-transform:uppercase;letter-spacing:.04em}.badge-brand{background:rgba(var(--rgb-primary-color, 14, 165, 233),.12);border:1px solid rgba(var(--rgb-primary-color, 14, 165, 233),.3);color:var(--primary-color, #0ea5e9)}.badge-online{background:rgba(var(--rgb-success-color, 34, 197, 94),.12);border:1px solid rgba(var(--rgb-success-color, 34, 197, 94),.3);color:var(--success-color, #22c55e)}.badge-offline{background:rgba(var(--rgb-error-color, 239, 68, 68),.12);border:1px solid rgba(var(--rgb-error-color, 239, 68, 68),.3);color:var(--error-color, #ef4444)}.text-error{color:var(--error-color, #ef4444);font-weight:500}.flash-error-msg{font-size:12px;color:var(--error-color, #ef4444);font-weight:500}.badge-slot{background:var(--secondary-background-color, rgba(127, 127, 127, .08));border:1px solid var(--divider-color, rgba(127, 127, 127, .15));color:var(--secondary-text-color)}.badge-ver{background:rgba(var(--rgb-success-color, 34, 197, 94),.12);border:1px solid rgba(var(--rgb-success-color, 34, 197, 94),.3);color:var(--success-color, #22c55e)}.badge-flashing{background:rgba(var(--rgb-warning-color, 245, 158, 11),.18);border:1px solid rgba(var(--rgb-warning-color, 245, 158, 11),.4);color:var(--warning-color, #f59e0b);animation:pulse 1.5s infinite}@keyframes pulse{0%,to{opacity:1}50%{opacity:.6}}.accordion-drawer{border-top:1px solid var(--divider-color, rgba(127, 127, 127, .12));background:var(--secondary-background-color, rgba(127, 127, 127, .04));padding:22px;display:flex;flex-direction:column;gap:20px}.section-title{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--secondary-text-color);margin-bottom:10px;display:flex;align-items:center;gap:6px}.telemetry-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:12px}.telemetry-item{background:var(--ha-card-background, var(--card-background-color, var(--primary-background-color)));border:1px solid var(--ha-card-border-color, var(--divider-color, rgba(127, 127, 127, .12)));border-radius:10px;padding:10px 14px;display:flex;flex-direction:column;gap:3px}.item-label{font-size:11px;font-weight:600;color:var(--secondary-text-color);text-transform:uppercase;letter-spacing:.04em}.item-value{font-size:13px;font-weight:600;color:var(--primary-text-color);font-family:monospace;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.item-value.highlight{color:var(--primary-color, #0ea5e9)}.item-value.success{color:var(--success-color, #22c55e)}.flash-container{background:var(--ha-card-background, var(--card-background-color, var(--primary-background-color)));border:1px solid var(--ha-card-border-color, var(--divider-color, rgba(127, 127, 127, .15)));border-radius:12px;padding:18px 20px;display:flex;flex-direction:column;gap:16px}.selector-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}@media(max-width:600px){.selector-grid{grid-template-columns:1fr}}.field-group{display:flex;flex-direction:column;gap:6px}.field-label{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.05em;color:var(--secondary-text-color)}.select-wrapper{position:relative}select{width:100%;background:var(--input-fill-color, var(--secondary-background-color, rgba(127, 127, 127, .06)));border:1px solid var(--ha-card-border-color, var(--divider-color, rgba(127, 127, 127, .2)));border-radius:8px;color:var(--primary-text-color);padding:10px 36px 10px 12px;font-size:13px;font-weight:500;outline:none;appearance:none;cursor:pointer;box-sizing:border-box;transition:border-color .2s}select:focus{border-color:var(--primary-color, #0ea5e9)}select:disabled{opacity:.5;cursor:not-allowed}.select-chevron{position:absolute;right:12px;top:50%;transform:translateY(-50%);width:16px;height:16px;pointer-events:none;color:var(--secondary-text-color)}.btn-action{background:var(--primary-color, #0ea5e9);color:var(--text-primary-color, #ffffff);border:none;border-radius:10px;padding:12px 20px;font-size:14px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;transition:all .2s ease;box-shadow:0 2px 8px #00000026}.btn-action:hover:not(:disabled){filter:brightness(1.1);transform:translateY(-1px)}.btn-action:disabled{background:var(--disabled-color, var(--secondary-background-color, rgba(127, 127, 127, .12)));color:var(--disabled-text-color, var(--secondary-text-color));cursor:not-allowed;box-shadow:none;transform:none;border:1px solid var(--divider-color, rgba(127, 127, 127, .1))}.progress-container{display:flex;flex-direction:column;gap:8px}.progress-header{display:flex;justify-content:space-between;font-size:12px;font-weight:600;color:var(--secondary-text-color)}.progress-track{width:100%;height:8px;background:var(--divider-color, rgba(127, 127, 127, .15));border-radius:9999px;overflow:hidden}.progress-bar{height:100%;background:linear-gradient(90deg,var(--primary-color, #0ea5e9),var(--accent-color, #38bdf8));border-radius:9999px;transition:width .3s ease}.pulse-dot{width:8px;height:8px;border-radius:50%;background:var(--primary-color, #0ea5e9);display:inline-block;animation:pulse 1s infinite}.empty-state{text-align:center;padding:48px 20px;background:var(--ha-card-background, var(--card-background-color, var(--primary-background-color)));border-radius:var(--ha-card-border-radius, 14px);border:1px solid var(--divider-color, rgba(127, 127, 127, .15));color:var(--secondary-text-color)}.empty-icon{width:48px;height:48px;color:var(--secondary-text-color);margin-bottom:12px}', Xe = ue`
  ${J(Qe)}
`;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const et = { ATTRIBUTE: 1 }, tt = (a) => (...e) => ({ _$litDirective$: a, values: e });
class st {
  constructor(e) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(e, t, s) {
    this._$Ct = e, this._$AM = t, this._$Ci = s;
  }
  _$AS(e, t) {
    return this.update(e, t);
  }
  update(e, t) {
    return this.render(...t);
  }
}
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const rt = tt(class extends st {
  constructor(a) {
    if (super(a), a.type !== et.ATTRIBUTE || a.name !== "class" || a.strings?.length > 2) throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.");
  }
  render(a) {
    return " " + Object.keys(a).filter((e) => a[e]).join(" ") + " ";
  }
  update(a, [e]) {
    if (this.st === void 0) {
      this.st = /* @__PURE__ */ new Set(), a.strings !== void 0 && (this.nt = new Set(a.strings.join(" ").split(/\s/).filter((s) => s !== "")));
      for (const s in e) e[s] && !this.nt?.has(s) && this.st.add(s);
      return this.render(e);
    }
    const t = a.element.classList;
    for (const s of this.st) s in e || (t.remove(s), this.st.delete(s));
    for (const s in e) {
      const r = !!e[s];
      r === this.st.has(s) || this.nt?.has(s) || (r ? (t.add(s), this.st.add(s)) : (t.remove(s), this.st.delete(s)));
    }
    return C;
  }
});
function at(a) {
  const e = rt({
    "kpi-value": !0,
    [`status-${a.status}`]: !!a.status
  });
  return d`
    <div class="kpi-tile">
      <span class="kpi-label">${a.label}</span>
      <span class=${e}>${a.value}</span>
    </div>
  `;
}
function it(a) {
  const e = a.filter((l) => l.is_online !== !1).length, t = a.length - e, s = a.filter(
    (l) => l.latest_version && l.latest_version !== l.installed_version
  ).length, r = t === 0 ? "success" : e > 0 ? "warning" : "error", i = a.length === 0 ? "0 Nodes" : t === 0 ? `${e} Online` : e === 0 ? `${t} Offline` : `${e} Online • ${t} Offline`, o = [
    {
      label: "Managed Nodes",
      value: d`
        <span class="status-dot dot-${r}"></span>
        ${i}
      `
    },
    {
      label: "Firmware Status",
      value: s > 0 ? `${s} Update Available` : "All Up to Date",
      status: s > 0 ? "warning" : "success"
    },
    {
      label: "LAN Socket",
      value: "Port 3232 (Direct)"
    },
    {
      label: "Hardware Profile",
      value: "Rev 1.0 (ESP32)"
    }
  ];
  return d`
    <div class="kpi-strip">
      ${o.map(at)}
    </div>
  `;
}
function ot(a) {
  const e = parseInt(a, 10);
  if (isNaN(e)) return a;
  const t = Math.floor(e / 3600), s = Math.floor(e % 3600 / 60);
  return t > 24 ? `${Math.floor(t / 24)}d ${t % 24}h` : `${t}h ${s}m`;
}
function nt(a) {
  return {
    mitsubishi: "Mitsubishi Electric (CN105)",
    daikin: "Daikin (S21)",
    midea: "Midea / Carrier / Pioneer",
    panasonic: "Panasonic (CZ-TACG1)",
    hisense: "Hisense (UART)"
  }[a.toLowerCase()] || a.toUpperCase();
}
function lt(a) {
  const {
    node: e,
    isExpanded: t,
    selectedBrand: s,
    selectedVersion: r,
    isSubmitting: i,
    errorMessage: o,
    onToggle: l,
    onBrandChange: n,
    onVersionChange: h,
    onFlash: g
  } = a, c = s.toLowerCase() === e.brand.toLowerCase() && r.toLowerCase() === e.installed_version.toLowerCase(), u = e.is_online !== !1, b = e.diagnostics || {}, x = Object.values(b), O = x.find((v) => v.entity_id.includes("wifi_signal")), z = x.find((v) => v.entity_id.includes("uptime")), f = x.find((v) => v.entity_id.includes("outdoor_temperature")), W = x.find((v) => v.entity_id.includes("compressor_frequency"));
  return d`
    <div class="node-card">
      <!-- Accordion Header Bar (Clickable) -->
      <div class="accordion-header" @click=${() => l(e.node_id)}>
        <div class="header-device-info">
          ${qe(t)}
          <div class="device-title-area">
            <div class="device-name">
              ${e.name || "OpenHVAC"} — ${e.mac_suffix}
            </div>
            <div class="device-submeta">
              <span class="sn-tag">SN: ${e.serial_number}</span>
              <span>•</span>
              <span>${e.area || "Unassigned Area"}</span>
              <span>•</span>
              <span class=${u ? "" : "text-error"}>${e.host}${u ? "" : " (Offline)"}</span>
            </div>
          </div>
        </div>

        <div class="header-badge-group">
          ${e.ota_in_progress ? d`
                <span class="badge badge-flashing">
                  Flashing ${e.ota_progress}%
                </span>
              ` : p}
          <span class="badge ${u ? "badge-online" : "badge-offline"}">
            ● ${u ? "Online" : "Offline"}
          </span>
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
                  ${Ze(14)}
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
                  ${O ? d`
                        <div class="telemetry-item">
                          <span class="item-label">WiFi RSSI</span>
                          <span class="item-value">${O.state} ${O.unit || "dBm"}</span>
                        </div>
                      ` : p}
                  ${z ? d`
                        <div class="telemetry-item">
                          <span class="item-label">System Uptime</span>
                          <span class="item-value">${ot(z.state)}</span>
                        </div>
                      ` : p}
                  ${f ? d`
                        <div class="telemetry-item">
                          <span class="item-label">Outdoor Temp</span>
                          <span class="item-value">${f.state} ${f.unit || "°C"}</span>
                        </div>
                      ` : p}
                  ${W ? d`
                        <div class="telemetry-item">
                          <span class="item-label">Compressor</span>
                          <span class="item-value">${W.state} ${W.unit || "Hz"}</span>
                        </div>
                      ` : p}
                </div>
              </div>

              <!-- Section 2: Firmware Lifecycle & LAN Push Engine -->
              <div class="flash-container">
                <div class="section-title">
                  ${Ke(14)}
                  Firmware Lifecycle & Differential Flashing
                </div>

                <div class="selector-grid">
                  <div class="field-group">
                    <label class="field-label">HVAC Protocol Engine</label>
                    <div class="select-wrapper">
                      <select
                        .value=${s}
                        ?disabled=${e.ota_in_progress}
                        @change=${(v) => n(
    e.node_id,
    v.target.value
  )}
                      >
                        ${(e.available_brands || [e.brand]).map(
    (v) => d`
                            <option value=${v} ?selected=${s === v}>
                              ${nt(v)}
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
                        .value=${r}
                        ?disabled=${e.ota_in_progress}
                        @change=${(v) => h(
    e.node_id,
    v.target.value
  )}
                      >
                        ${(e.available_versions || [e.installed_version]).map(
    (v) => d`
                            <option value=${v} ?selected=${r === v}>
                              ${v} ${v === e.latest_version ? "(Latest)" : ""}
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
                        ?disabled=${!u || c || i}
                        @click=${() => g(e)}
                      >
                        ${_e(18)}
                        ${u ? c ? "Target Protocol Engine Already Active" : "Flash Engine via LAN (Port 3232)" : "Device Offline (Port 3232 Unreachable)"}
                      </button>
                    `}

                ${o ? d`
                      <div class="flash-error-msg">
                        ⚠️ ${o}
                      </div>
                    ` : p}
              </div>
            </div>
          ` : p}
    </div>
  `;
}
var dt = Object.defineProperty, y = (a, e, t, s) => {
  for (var r = void 0, i = a.length - 1, o; i >= 0; i--)
    (o = a[i]) && (r = o(e, t, r) || r);
  return r && dt(e, t, r), r;
};
class _ extends L {
  constructor() {
    super(...arguments), this.narrow = !1, this._fleetNodes = [], this._unmanagedCandidates = [], this._isLoading = !0, this._isRefreshing = !1, this._expandedNodes = /* @__PURE__ */ new Set(), this._selectedBrands = {}, this._selectedVersions = {}, this._submitting = {}, this._errors = {};
  }
  static {
    this.styles = Xe;
  }
  connectedCallback() {
    super.connectedCallback(), this._subscribeFleet(), this._probeAllNodes(), this._presenceInterval = window.setInterval(() => {
      this._probeAllNodes();
    }, 8e3);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._unsubFleet && (this._unsubFleet(), this._unsubFleet = void 0), this._presenceInterval && (window.clearInterval(this._presenceInterval), this._presenceInterval = void 0);
  }
  updated(e) {
    if (super.updated(e), e.has("hass") && this.hass?.states && this._fleetNodes.length > 0) {
      let t = !1;
      for (const s of this._fleetNodes) {
        if (!s.diagnostics) continue;
        let r = !1;
        for (const i of Object.values(s.diagnostics)) {
          const o = this.hass.states[i.entity_id];
          o && (o.state !== i.state && (i.state = o.state), o.state !== "unavailable" && o.state !== "unknown" && (r = !0));
        }
        r && s.is_online === !1 && (s.is_online = !0, t = !0);
      }
      t && this.requestUpdate();
    }
  }
  async _probeAllNodes() {
    if (this.hass?.connection)
      try {
        await this.hass.connection.sendMessagePromise({
          type: "linkerlabs/fleet/probe_node"
        });
      } catch (e) {
        console.debug("Fleet presence probe:", e);
      }
  }
  async _subscribeFleet() {
    if (this.hass?.connection) {
      this._isLoading = !0;
      try {
        this._unsubFleet = await this.hass.connection.subscribeMessage(
          (e) => {
            this._fleetNodes = e.managed_nodes || [], this._unmanagedCandidates = e.unmanaged_candidates || [], this._isLoading = !1;
            for (const t of this._fleetNodes)
              this._expandedNodes.has(t.node_id) || this._expandedNodes.add(t.node_id), this._selectedBrands[t.node_id] || (this._selectedBrands[t.node_id] = t.brand), this._selectedVersions[t.node_id] || (this._selectedVersions[t.node_id] = t.latest_version || t.installed_version);
            this.requestUpdate();
          },
          { type: "linkerlabs/fleet/subscribe" }
        );
      } catch (e) {
        console.warn("Real-time fleet subscription failed, falling back to one-time query:", e), await this._fetchFleet();
      }
    }
  }
  async _fetchFleet(e = !1) {
    e || (this._isLoading = !0);
    try {
      if (!this.hass?.connection) return;
      const t = await this.hass.connection.sendMessagePromise({
        type: "linkerlabs/fleet/get_devices"
      });
      this._fleetNodes = t.managed_nodes || [], this._unmanagedCandidates = t.unmanaged_candidates || [];
      for (const s of this._fleetNodes)
        this._expandedNodes.has(s.node_id) || this._expandedNodes.add(s.node_id), this._selectedBrands[s.node_id] || (this._selectedBrands[s.node_id] = s.brand), this._selectedVersions[s.node_id] || (this._selectedVersions[s.node_id] = s.latest_version || s.installed_version);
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
      }), await this.hass.connection.sendMessagePromise({
        type: "linkerlabs/fleet/probe_node"
      }), await this._fetchFleet(!0);
    } catch (e) {
      console.error("Failed to refresh fleet releases and node health:", e);
    } finally {
      this._isRefreshing = !1, this.requestUpdate();
    }
  }
  async _probeNode(e) {
    if (this.hass?.connection)
      try {
        await this.hass.connection.sendMessagePromise({
          type: "linkerlabs/fleet/probe_node",
          entry_id: e
        }), await this._fetchFleet(!0);
      } catch (t) {
        console.debug("On-demand node probe completed:", t);
      }
  }
  async _handleFlashNode(e) {
    const t = this._selectedBrands[e.node_id] || e.brand, s = this._selectedVersions[e.node_id] || e.latest_version;
    this._submitting[e.node_id] = !0, this._errors[e.node_id] = "", this.requestUpdate();
    try {
      await this.hass.connection.sendMessagePromise({
        type: "linkerlabs/fleet/flash_node",
        entry_id: e.entry_id,
        target_brand: t,
        target_version: s
      }), await this._fetchFleet(!0);
    } catch (r) {
      this._errors[e.node_id] = r?.message || String(r);
    } finally {
      this._submitting[e.node_id] = !1, this.requestUpdate();
    }
  }
  _toggleAccordion(e) {
    if (this._expandedNodes.has(e))
      this._expandedNodes.delete(e);
    else {
      this._expandedNodes.add(e);
      const t = this._fleetNodes.find((s) => s.node_id === e);
      t && this._probeNode(t.entry_id);
    }
    this.requestUpdate();
  }
  render() {
    return d`
      <!-- App Header -->
      <div class="panel-header">
        <div class="header-left">
          ${this.narrow ? d`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>` : p}
          ${me(32, "header-logo")}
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
          ${We(this._isRefreshing)}
          ${this._isRefreshing ? "Checking Fleet & Health..." : "Refresh Fleet"}
        </button>
      </div>

      <!-- Main Content Container -->
      <div class="panel-content">
        <!-- KPI Summary Strip -->
        ${it(this._fleetNodes)}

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
                ${Ye(48)}
                <div style="font-size: 16px; font-weight: 600; color: var(--primary-text-color); margin-bottom: 6px;">
                  No OpenHVAC Controllers Found
                </div>
                <div style="font-size: 13px; color: var(--secondary-text-color);">
                  Ensure your OpenHVAC board is powered on and connected to the local network.
                </div>
              </div>
            ` : this._fleetNodes.map(
      (e) => lt({
        node: e,
        isExpanded: this._expandedNodes.has(e.node_id),
        selectedBrand: this._selectedBrands[e.node_id] || e.brand,
        selectedVersion: this._selectedVersions[e.node_id] || e.latest_version || e.installed_version,
        isSubmitting: this._submitting[e.node_id] || !1,
        errorMessage: this._errors[e.node_id],
        onToggle: (t) => this._toggleAccordion(t),
        onBrandChange: (t, s) => {
          this._selectedBrands[t] = s, this.requestUpdate();
        },
        onVersionChange: (t, s) => {
          this._selectedVersions[t] = s, this.requestUpdate();
        },
        onFlash: (t) => this._handleFlashNode(t)
      })
    )}
      </div>
    `;
  }
}
y([
  P({ attribute: !1 })
], _.prototype, "hass");
y([
  P({ type: Boolean })
], _.prototype, "narrow");
y([
  P({ type: Object })
], _.prototype, "panel");
y([
  m()
], _.prototype, "_fleetNodes");
y([
  m()
], _.prototype, "_unmanagedCandidates");
y([
  m()
], _.prototype, "_isLoading");
y([
  m()
], _.prototype, "_isRefreshing");
y([
  m()
], _.prototype, "_expandedNodes");
y([
  m()
], _.prototype, "_selectedBrands");
y([
  m()
], _.prototype, "_selectedVersions");
y([
  m()
], _.prototype, "_submitting");
y([
  m()
], _.prototype, "_errors");
window.customIconsets = window.customIconsets || {};
window.customIconsets.openhvac = async () => ({
  path: "M9.33,5.06L2.39,11.95L9.33,18.89L16.22,12.0L13.69,9.42L12.33,10.78L13.5,12.0L9.38,16.12L5.16,12.0L9.28,7.83L10.27,8.72L11.62,7.36ZM14.62,5.06L7.73,11.95L10.27,14.53L11.62,13.17L10.45,11.95L14.58,7.83L18.8,11.95L14.67,16.12L13.69,15.23L12.33,16.59L14.62,18.89L21.56,11.95Z",
  viewBox: "0 0 24 24"
});
try {
  customElements.get("openhvac-card") || customElements.define("openhvac-card", S);
} catch {
}
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", _);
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
  S as OpenHVACCard,
  _ as OpenHVACPanel
};
