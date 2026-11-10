function Ow(l, i) {
  for (var c = 0; c < i.length; c++) {
    const s = i[c];
    if (typeof s != "string" && !Array.isArray(s)) {
      for (const u in s)
        if (u !== "default" && !(u in l)) {
          const d = Object.getOwnPropertyDescriptor(s, u);
          d && Object.defineProperty(l, u, d.get ? d : {
            enumerable: !0,
            get: () => s[u]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(l, Symbol.toStringTag, { value: "Module" }));
}
function Aw(l) {
  return l && l.__esModule && Object.prototype.hasOwnProperty.call(l, "default") ? l.default : l;
}
var zf = { exports: {} }, xr = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var fp;
function Rw() {
  if (fp) return xr;
  fp = 1;
  var l = Symbol.for("react.transitional.element"), i = Symbol.for("react.fragment");
  function c(s, u, d) {
    var m = null;
    if (d !== void 0 && (m = "" + d), u.key !== void 0 && (m = "" + u.key), "key" in u) {
      d = {};
      for (var p in u)
        p !== "key" && (d[p] = u[p]);
    } else d = u;
    return u = d.ref, {
      $$typeof: l,
      type: s,
      key: m,
      ref: u !== void 0 ? u : null,
      props: d
    };
  }
  return xr.Fragment = i, xr.jsx = c, xr.jsxs = c, xr;
}
var dp;
function zw() {
  return dp || (dp = 1, zf.exports = Rw()), zf.exports;
}
var h = zw(), Df = { exports: {} }, wr = {}, Mf = { exports: {} }, jf = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var mp;
function Dw() {
  return mp || (mp = 1, (function(l) {
    function i(k, J) {
      var I = k.length;
      k.push(J);
      e: for (; 0 < I; ) {
        var re = I - 1 >>> 1, X = k[re];
        if (0 < u(X, J))
          k[re] = J, k[I] = X, I = re;
        else break e;
      }
    }
    function c(k) {
      return k.length === 0 ? null : k[0];
    }
    function s(k) {
      if (k.length === 0) return null;
      var J = k[0], I = k.pop();
      if (I !== J) {
        k[0] = I;
        e: for (var re = 0, X = k.length, we = X >>> 1; re < we; ) {
          var De = 2 * (re + 1) - 1, Xe = k[De], O = De + 1, Q = k[O];
          if (0 > u(Xe, I))
            O < X && 0 > u(Q, Xe) ? (k[re] = Q, k[O] = I, re = O) : (k[re] = Xe, k[De] = I, re = De);
          else if (O < X && 0 > u(Q, I))
            k[re] = Q, k[O] = I, re = O;
          else break e;
        }
      }
      return J;
    }
    function u(k, J) {
      var I = k.sortIndex - J.sortIndex;
      return I !== 0 ? I : k.id - J.id;
    }
    if (l.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var d = performance;
      l.unstable_now = function() {
        return d.now();
      };
    } else {
      var m = Date, p = m.now();
      l.unstable_now = function() {
        return m.now() - p;
      };
    }
    var b = [], y = [], x = 1, g = null, S = 3, _ = !1, T = !1, A = !1, E = !1, D = typeof setTimeout == "function" ? setTimeout : null, V = typeof clearTimeout == "function" ? clearTimeout : null, L = typeof setImmediate < "u" ? setImmediate : null;
    function z(k) {
      for (var J = c(y); J !== null; ) {
        if (J.callback === null) s(y);
        else if (J.startTime <= k)
          s(y), J.sortIndex = J.expirationTime, i(b, J);
        else break;
        J = c(y);
      }
    }
    function P(k) {
      if (A = !1, z(k), !T)
        if (c(b) !== null)
          T = !0, q || (q = !0, ae());
        else {
          var J = c(y);
          J !== null && $(P, J.startTime - k);
        }
    }
    var q = !1, G = -1, Y = 5, ee = -1;
    function se() {
      return E ? !0 : !(l.unstable_now() - ee < Y);
    }
    function ie() {
      if (E = !1, q) {
        var k = l.unstable_now();
        ee = k;
        var J = !0;
        try {
          e: {
            T = !1, A && (A = !1, V(G), G = -1), _ = !0;
            var I = S;
            try {
              t: {
                for (z(k), g = c(b); g !== null && !(g.expirationTime > k && se()); ) {
                  var re = g.callback;
                  if (typeof re == "function") {
                    g.callback = null, S = g.priorityLevel;
                    var X = re(
                      g.expirationTime <= k
                    );
                    if (k = l.unstable_now(), typeof X == "function") {
                      g.callback = X, z(k), J = !0;
                      break t;
                    }
                    g === c(b) && s(b), z(k);
                  } else s(b);
                  g = c(b);
                }
                if (g !== null) J = !0;
                else {
                  var we = c(y);
                  we !== null && $(
                    P,
                    we.startTime - k
                  ), J = !1;
                }
              }
              break e;
            } finally {
              g = null, S = I, _ = !1;
            }
            J = void 0;
          }
        } finally {
          J ? ae() : q = !1;
        }
      }
    }
    var ae;
    if (typeof L == "function")
      ae = function() {
        L(ie);
      };
    else if (typeof MessageChannel < "u") {
      var ge = new MessageChannel(), he = ge.port2;
      ge.port1.onmessage = ie, ae = function() {
        he.postMessage(null);
      };
    } else
      ae = function() {
        D(ie, 0);
      };
    function $(k, J) {
      G = D(function() {
        k(l.unstable_now());
      }, J);
    }
    l.unstable_IdlePriority = 5, l.unstable_ImmediatePriority = 1, l.unstable_LowPriority = 4, l.unstable_NormalPriority = 3, l.unstable_Profiling = null, l.unstable_UserBlockingPriority = 2, l.unstable_cancelCallback = function(k) {
      k.callback = null;
    }, l.unstable_forceFrameRate = function(k) {
      0 > k || 125 < k ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : Y = 0 < k ? Math.floor(1e3 / k) : 5;
    }, l.unstable_getCurrentPriorityLevel = function() {
      return S;
    }, l.unstable_next = function(k) {
      switch (S) {
        case 1:
        case 2:
        case 3:
          var J = 3;
          break;
        default:
          J = S;
      }
      var I = S;
      S = J;
      try {
        return k();
      } finally {
        S = I;
      }
    }, l.unstable_requestPaint = function() {
      E = !0;
    }, l.unstable_runWithPriority = function(k, J) {
      switch (k) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          k = 3;
      }
      var I = S;
      S = k;
      try {
        return J();
      } finally {
        S = I;
      }
    }, l.unstable_scheduleCallback = function(k, J, I) {
      var re = l.unstable_now();
      switch (typeof I == "object" && I !== null ? (I = I.delay, I = typeof I == "number" && 0 < I ? re + I : re) : I = re, k) {
        case 1:
          var X = -1;
          break;
        case 2:
          X = 250;
          break;
        case 5:
          X = 1073741823;
          break;
        case 4:
          X = 1e4;
          break;
        default:
          X = 5e3;
      }
      return X = I + X, k = {
        id: x++,
        callback: J,
        priorityLevel: k,
        startTime: I,
        expirationTime: X,
        sortIndex: -1
      }, I > re ? (k.sortIndex = I, i(y, k), c(b) === null && k === c(y) && (A ? (V(G), G = -1) : A = !0, $(P, I - re))) : (k.sortIndex = X, i(b, k), T || _ || (T = !0, q || (q = !0, ae()))), k;
    }, l.unstable_shouldYield = se, l.unstable_wrapCallback = function(k) {
      var J = S;
      return function() {
        var I = S;
        S = J;
        try {
          return k.apply(this, arguments);
        } finally {
          S = I;
        }
      };
    };
  })(jf)), jf;
}
var hp;
function Mw() {
  return hp || (hp = 1, Mf.exports = Dw()), Mf.exports;
}
var kf = { exports: {} }, xe = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var gp;
function jw() {
  if (gp) return xe;
  gp = 1;
  var l = Symbol.for("react.transitional.element"), i = Symbol.for("react.portal"), c = Symbol.for("react.fragment"), s = Symbol.for("react.strict_mode"), u = Symbol.for("react.profiler"), d = Symbol.for("react.consumer"), m = Symbol.for("react.context"), p = Symbol.for("react.forward_ref"), b = Symbol.for("react.suspense"), y = Symbol.for("react.memo"), x = Symbol.for("react.lazy"), g = Symbol.for("react.activity"), S = Symbol.for("react.view_transition"), _ = Symbol.iterator;
  function T(O) {
    return O === null || typeof O != "object" ? null : (O = _ && O[_] || O["@@iterator"], typeof O == "function" ? O : null);
  }
  var A = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, E = Object.assign, D = {};
  function V(O, Q, F) {
    this.props = O, this.context = Q, this.refs = D, this.updater = F || A;
  }
  V.prototype.isReactComponent = {}, V.prototype.setState = function(O, Q) {
    if (typeof O != "object" && typeof O != "function" && O != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, O, Q, "setState");
  }, V.prototype.forceUpdate = function(O) {
    this.updater.enqueueForceUpdate(this, O, "forceUpdate");
  };
  function L() {
  }
  L.prototype = V.prototype;
  function z(O, Q, F) {
    this.props = O, this.context = Q, this.refs = D, this.updater = F || A;
  }
  var P = z.prototype = new L();
  P.constructor = z, E(P, V.prototype), P.isPureReactComponent = !0;
  var q = Array.isArray;
  function G() {
  }
  var Y = { H: null, A: null, T: null, S: null }, ee = Object.prototype.hasOwnProperty;
  function se(O, Q, F) {
    var le = F.ref;
    return {
      $$typeof: l,
      type: O,
      key: Q,
      ref: le !== void 0 ? le : null,
      props: F
    };
  }
  function ie(O, Q) {
    return se(O.type, Q, O.props);
  }
  function ae(O) {
    return typeof O == "object" && O !== null && O.$$typeof === l;
  }
  function ge(O) {
    var Q = { "=": "=0", ":": "=2" };
    return "$" + O.replace(/[=:]/g, function(F) {
      return Q[F];
    });
  }
  var he = /\/+/g;
  function $(O, Q) {
    return typeof O == "object" && O !== null && O.key != null ? ge("" + O.key) : Q.toString(36);
  }
  function k(O) {
    switch (O.status) {
      case "fulfilled":
        return O.value;
      case "rejected":
        throw O.reason;
      default:
        switch (typeof O.status == "string" ? O.then(G, G) : (O.status = "pending", O.then(
          function(Q) {
            O.status === "pending" && (O.status = "fulfilled", O.value = Q);
          },
          function(Q) {
            O.status === "pending" && (O.status = "rejected", O.reason = Q);
          }
        )), O.status) {
          case "fulfilled":
            return O.value;
          case "rejected":
            throw O.reason;
        }
    }
    throw O;
  }
  function J(O, Q, F, le, be) {
    var me = typeof O;
    (me === "undefined" || me === "boolean") && (O = null);
    var te = !1;
    if (O === null) te = !0;
    else
      switch (me) {
        case "bigint":
        case "string":
        case "number":
          te = !0;
          break;
        case "object":
          switch (O.$$typeof) {
            case l:
            case i:
              te = !0;
              break;
            case x:
              return te = O._init, J(
                te(O._payload),
                Q,
                F,
                le,
                be
              );
          }
      }
    if (te)
      return be = be(O), te = le === "" ? "." + $(O, 0) : le, q(be) ? (F = "", te != null && (F = te.replace(he, "$&/") + "/"), J(be, Q, F, "", function(ye) {
        return ye;
      })) : be != null && (ae(be) && (be = ie(
        be,
        F + (be.key == null || O && O.key === be.key ? "" : ("" + be.key).replace(
          he,
          "$&/"
        ) + "/") + te
      )), Q.push(be)), 1;
    te = 0;
    var W = le === "" ? "." : le + ":";
    if (q(O))
      for (var oe = 0; oe < O.length; oe++)
        le = O[oe], me = W + $(le, oe), te += J(
          le,
          Q,
          F,
          me,
          be
        );
    else if (oe = T(O), typeof oe == "function")
      for (O = oe.call(O), oe = 0; !(le = O.next()).done; )
        le = le.value, me = W + $(le, oe++), te += J(
          le,
          Q,
          F,
          me,
          be
        );
    else if (me === "object") {
      if (typeof O.then == "function")
        return J(
          k(O),
          Q,
          F,
          le,
          be
        );
      throw Q = String(O), Error(
        "Objects are not valid as a React child (found: " + (Q === "[object Object]" ? "object with keys {" + Object.keys(O).join(", ") + "}" : Q) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return te;
  }
  function I(O, Q, F) {
    if (O == null) return O;
    var le = [], be = 0;
    return J(O, le, "", "", function(me) {
      return Q.call(F, me, be++);
    }), le;
  }
  function re(O) {
    if (O._status === -1) {
      var Q = O._result, F = Q();
      F.then(
        function(le) {
          (O._status === 0 || O._status === -1) && (O._status = 1, O._result = le, F.status === void 0 && (F.status = "fulfilled", F.value = le));
        },
        function(le) {
          (O._status === 0 || O._status === -1) && (O._status = 2, O._result = le, F.status === void 0 && (F.status = "rejected", F.reason = le));
        }
      ), O._status === -1 && (O._status = 0, O._result = F);
    }
    if (O._status === 1) return O._result.default;
    throw O._result;
  }
  var X = typeof reportError == "function" ? reportError : function(O) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var Q = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof O == "object" && O !== null && typeof O.message == "string" ? String(O.message) : String(O),
        error: O
      });
      if (!window.dispatchEvent(Q)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", O);
      return;
    }
    console.error(O);
  };
  function we(O) {
    var Q = Y.T, F = {};
    F.types = Q !== null ? Q.types : null, Y.T = F;
    try {
      var le = O(), be = Y.S;
      be !== null && be(F, le), typeof le == "object" && le !== null && typeof le.then == "function" && le.then(G, X);
    } catch (me) {
      X(me);
    } finally {
      Q !== null && F.types !== null && (Q.types = F.types), Y.T = Q;
    }
  }
  function De(O) {
    var Q = Y.T;
    if (Q !== null) {
      var F = Q.types;
      F === null ? Q.types = [O] : F.indexOf(O) === -1 && F.push(O);
    } else we(De.bind(null, O));
  }
  var Xe = {
    map: I,
    forEach: function(O, Q, F) {
      I(
        O,
        function() {
          Q.apply(this, arguments);
        },
        F
      );
    },
    count: function(O) {
      var Q = 0;
      return I(O, function() {
        Q++;
      }), Q;
    },
    toArray: function(O) {
      return I(O, function(Q) {
        return Q;
      }) || [];
    },
    only: function(O) {
      if (!ae(O))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return O;
    }
  };
  return xe.Activity = g, xe.Children = Xe, xe.Component = V, xe.Fragment = c, xe.Profiler = u, xe.PureComponent = z, xe.StrictMode = s, xe.Suspense = b, xe.ViewTransition = S, xe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Y, xe.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(O) {
      return Y.H.useMemoCache(O);
    }
  }, xe.addTransitionType = De, xe.cache = function(O) {
    return function() {
      return O.apply(null, arguments);
    };
  }, xe.cacheSignal = function() {
    return null;
  }, xe.cloneElement = function(O, Q, F) {
    if (O == null)
      throw Error(
        "The argument must be a React element, but you passed " + O + "."
      );
    var le = E({}, O.props), be = O.key;
    if (Q != null)
      for (me in Q.key !== void 0 && (be = "" + Q.key), Q)
        !ee.call(Q, me) || me === "key" || me === "__self" || me === "__source" || me === "ref" && Q.ref === void 0 || (le[me] = Q[me]);
    var me = arguments.length - 2;
    if (me === 1) le.children = F;
    else if (1 < me) {
      for (var te = Array(me), W = 0; W < me; W++)
        te[W] = arguments[W + 2];
      le.children = te;
    }
    return se(O.type, be, le);
  }, xe.createContext = function(O) {
    return O = {
      $$typeof: m,
      _currentValue: O,
      _currentValue2: O,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, O.Provider = O, O.Consumer = {
      $$typeof: d,
      _context: O
    }, O;
  }, xe.createElement = function(O, Q, F) {
    var le, be = {}, me = null;
    if (Q != null)
      for (le in Q.key !== void 0 && (me = "" + Q.key), Q)
        ee.call(Q, le) && le !== "key" && le !== "__self" && le !== "__source" && (be[le] = Q[le]);
    var te = arguments.length - 2;
    if (te === 1) be.children = F;
    else if (1 < te) {
      for (var W = Array(te), oe = 0; oe < te; oe++)
        W[oe] = arguments[oe + 2];
      be.children = W;
    }
    if (O && O.defaultProps)
      for (le in te = O.defaultProps, te)
        be[le] === void 0 && (be[le] = te[le]);
    return se(O, me, be);
  }, xe.createRef = function() {
    return { current: null };
  }, xe.forwardRef = function(O) {
    return { $$typeof: p, render: O };
  }, xe.isValidElement = ae, xe.lazy = function(O) {
    return {
      $$typeof: x,
      _payload: { _status: -1, _result: O },
      _init: re
    };
  }, xe.memo = function(O, Q) {
    return {
      $$typeof: y,
      type: O,
      compare: Q === void 0 ? null : Q
    };
  }, xe.startTransition = we, xe.unstable_useCacheRefresh = function() {
    return Y.H.useCacheRefresh();
  }, xe.use = function(O) {
    return Y.H.use(O);
  }, xe.useActionState = function(O, Q, F) {
    return Y.H.useActionState(O, Q, F);
  }, xe.useCallback = function(O, Q) {
    return Y.H.useCallback(O, Q);
  }, xe.useContext = function(O) {
    return Y.H.useContext(O);
  }, xe.useDebugValue = function() {
  }, xe.useDeferredValue = function(O, Q) {
    return Y.H.useDeferredValue(O, Q);
  }, xe.useEffect = function(O, Q) {
    return Y.H.useEffect(O, Q);
  }, xe.useEffectEvent = function(O) {
    return Y.H.useEffectEvent(O);
  }, xe.useId = function() {
    return Y.H.useId();
  }, xe.useImperativeHandle = function(O, Q, F) {
    return Y.H.useImperativeHandle(O, Q, F);
  }, xe.useInsertionEffect = function(O, Q) {
    return Y.H.useInsertionEffect(O, Q);
  }, xe.useLayoutEffect = function(O, Q) {
    return Y.H.useLayoutEffect(O, Q);
  }, xe.useMemo = function(O, Q) {
    return Y.H.useMemo(O, Q);
  }, xe.useOptimistic = function(O, Q) {
    return Y.H.useOptimistic(O, Q);
  }, xe.useReducer = function(O, Q, F) {
    return Y.H.useReducer(O, Q, F);
  }, xe.useRef = function(O) {
    return Y.H.useRef(O);
  }, xe.useState = function(O) {
    return Y.H.useState(O);
  }, xe.useSyncExternalStore = function(O, Q, F) {
    return Y.H.useSyncExternalStore(
      O,
      Q,
      F
    );
  }, xe.useTransition = function() {
    return Y.H.useTransition();
  }, xe.version = "19.3.1", xe;
}
var pp;
function gd() {
  return pp || (pp = 1, kf.exports = jw()), kf.exports;
}
var Uf = { exports: {} }, Ct = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var vp;
function kw() {
  if (vp) return Ct;
  vp = 1;
  var l = gd();
  function i(x) {
    var g = "https://react.dev/errors/" + x;
    if (1 < arguments.length) {
      g += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var S = 2; S < arguments.length; S++)
        g += "&args[]=" + encodeURIComponent(arguments[S]);
    }
    return "Minified React error #" + x + "; visit " + g + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function c() {
  }
  var s = {
    d: {
      f: c,
      r: function() {
        throw Error(i(522));
      },
      D: c,
      C: c,
      L: c,
      m: c,
      X: c,
      S: c,
      M: c
    },
    p: 0,
    findDOMNode: null
  }, u = Symbol.for("react.portal"), d = Symbol.for("react.recoverable"), m = Symbol.for("react.optimistic_key");
  function p(x, g, S) {
    var _ = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: u,
      key: _ == null ? null : _ === m ? m : "" + _,
      children: x,
      containerInfo: g,
      implementation: S
    };
  }
  var b = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function y(x, g) {
    if (x === "font") return "";
    if (typeof g == "string")
      return g === "use-credentials" ? g : "";
  }
  return Ct.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = s, Ct.browser = function(x) {
    return { $$typeof: d, _reason: x };
  }, Ct.createPortal = function(x, g) {
    var S = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!g || g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11)
      throw Error(i(299));
    return p(x, g, null, S);
  }, Ct.flushSync = function(x) {
    var g = b.T, S = s.p;
    try {
      if (b.T = null, s.p = 2, x) return x();
    } finally {
      b.T = g, s.p = S, s.d.f();
    }
  }, Ct.preconnect = function(x, g) {
    typeof x == "string" && (g ? (g = g.crossOrigin, g = typeof g == "string" ? g === "use-credentials" ? g : "" : void 0) : g = null, s.d.C(x, g));
  }, Ct.prefetchDNS = function(x) {
    typeof x == "string" && s.d.D(x);
  }, Ct.preinit = function(x, g) {
    if (typeof x == "string" && g && typeof g.as == "string") {
      var S = g.as, _ = y(S, g.crossOrigin), T = typeof g.integrity == "string" ? g.integrity : void 0, A = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
      S === "style" ? s.d.S(
        x,
        typeof g.precedence == "string" ? g.precedence : void 0,
        {
          crossOrigin: _,
          integrity: T,
          fetchPriority: A
        }
      ) : S === "script" && s.d.X(x, {
        crossOrigin: _,
        integrity: T,
        fetchPriority: A,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0
      });
    }
  }, Ct.preinitModule = function(x, g) {
    if (typeof x == "string")
      if (typeof g == "object" && g !== null) {
        if (g.as == null || g.as === "script") {
          var S = y(
            g.as,
            g.crossOrigin
          );
          s.d.M(x, {
            crossOrigin: S,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
            nonce: typeof g.nonce == "string" ? g.nonce : void 0,
            fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0
          });
        }
      } else g == null && s.d.M(x);
  }, Ct.preload = function(x, g) {
    if (typeof x == "string" && typeof g == "object" && g !== null && typeof g.as == "string") {
      var S = g.as, _ = y(S, g.crossOrigin);
      s.d.L(x, S, {
        crossOrigin: _,
        integrity: typeof g.integrity == "string" ? g.integrity : void 0,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0,
        type: typeof g.type == "string" ? g.type : void 0,
        fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0,
        referrerPolicy: typeof g.referrerPolicy == "string" ? g.referrerPolicy : void 0,
        imageSrcSet: typeof g.imageSrcSet == "string" ? g.imageSrcSet : void 0,
        imageSizes: typeof g.imageSizes == "string" ? g.imageSizes : void 0,
        media: typeof g.media == "string" ? g.media : void 0
      });
    }
  }, Ct.preloadModule = function(x, g) {
    if (typeof x == "string")
      if (g) {
        var S = y(g.as, g.crossOrigin);
        s.d.m(x, {
          as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
          crossOrigin: S,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0,
          nonce: typeof g.nonce == "string" ? g.nonce : void 0,
          fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0
        });
      } else s.d.m(x);
  }, Ct.requestFormReset = function(x) {
    s.d.r(x);
  }, Ct.unstable_batchedUpdates = function(x, g) {
    return x(g);
  }, Ct.useFormState = function(x, g, S) {
    return b.H.useFormState(x, g, S);
  }, Ct.useFormStatus = function() {
    return b.H.useHostTransitionStatus();
  }, Ct.version = "19.3.1", Ct;
}
var yp;
function uv() {
  if (yp) return Uf.exports;
  yp = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (i) {
        console.error(i);
      }
  }
  return l(), Uf.exports = kw(), Uf.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var bp;
function Uw() {
  if (bp) return wr;
  bp = 1;
  var l = Mw(), i = gd(), c = uv();
  function s(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function u(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function d(e) {
    for (var t = e, n = t; n && !n.alternate; )
      t = n, (t.flags & 4098) !== 0 && (e = t.return), n = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function m(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function p(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function b(e) {
    if (d(e) !== e)
      throw Error(s(188));
  }
  function y(e) {
    var t = e.alternate;
    if (!t) {
      if (t = d(e), t === null) throw Error(s(188));
      return t !== e ? null : e;
    }
    for (var n = e, a = t; ; ) {
      var o = n.return;
      if (o === null) break;
      var r = o.alternate;
      if (r === null) {
        if (a = o.return, a !== null) {
          n = a;
          continue;
        }
        break;
      }
      if (o.child === r.child) {
        for (r = o.child; r; ) {
          if (r === n) return b(o), e;
          if (r === a) return b(o), t;
          r = r.sibling;
        }
        throw Error(s(188));
      }
      if (n.return !== a.return) n = o, a = r;
      else {
        for (var f = !1, v = o.child; v; ) {
          if (v === n) {
            f = !0, n = o, a = r;
            break;
          }
          if (v === a) {
            f = !0, a = o, n = r;
            break;
          }
          v = v.sibling;
        }
        if (!f) {
          for (v = r.child; v; ) {
            if (v === n) {
              f = !0, n = r, a = o;
              break;
            }
            if (v === a) {
              f = !0, a = r, n = o;
              break;
            }
            v = v.sibling;
          }
          if (!f) throw Error(s(189));
        }
      }
      if (n.alternate !== a) throw Error(s(190));
    }
    if (n.tag !== 3) throw Error(s(188));
    return n.stateNode.current === n ? e : t;
  }
  function x(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = x(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function g(e, t, n, a, o, r) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, a, o, r) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && g(
        e.child,
        t,
        n,
        a,
        o,
        r
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function S(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function _(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function T(e) {
    var t = [null, null], n = S(e);
    return n === null || A(
      t,
      e,
      n.child,
      { foundSelf: !1 }
    ), t;
  }
  function A(e, t, n, a) {
    for (; n !== null; ) {
      if (n === t) a.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (a.foundSelf) return e[1] = n, !0;
        e[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && A(
        e,
        t,
        n.child,
        a
      ))
        return !0;
      n = n.sibling;
    }
    return !1;
  }
  function E(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(s(559));
    }
  }
  var D = null, V = null;
  function L(e, t, n) {
    return e === n ? !0 : e === t ? (D = e, !0) : !1;
  }
  function z(e, t, n) {
    return e === n ? (V = e, !1) : e === t ? (V !== null && (D = e), !0) : !1;
  }
  function P(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function q(e, t, n) {
    for (var a = 0, o = e; o; o = n(o)) a++;
    o = 0;
    for (var r = t; r; r = n(r)) o++;
    for (; 0 < a - o; ) e = n(e), a--;
    for (; 0 < o - a; ) t = n(t), o--;
    for (; a--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = n(e), t = n(t);
    }
    return null;
  }
  var G = Object.assign, Y = Symbol.for("react.element"), ee = Symbol.for("react.transitional.element"), se = Symbol.for("react.portal"), ie = Symbol.for("react.fragment"), ae = Symbol.for("react.strict_mode"), ge = Symbol.for("react.profiler"), he = Symbol.for("react.consumer"), $ = Symbol.for("react.context"), k = Symbol.for("react.forward_ref"), J = Symbol.for("react.suspense"), I = Symbol.for("react.suspense_list"), re = Symbol.for("react.memo"), X = Symbol.for("react.lazy"), we = Symbol.for("react.activity"), De = Symbol.for("react.legacy_hidden"), Xe = Symbol.for("react.memo_cache_sentinel"), O = Symbol.for("react.view_transition"), Q = Symbol.for("react.recoverable"), F = Symbol.iterator;
  function le(e) {
    return e === null || typeof e != "object" ? null : (e = F && e[F] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var be = Symbol.for("react.client.reference");
  function me(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === be ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ie:
        return "Fragment";
      case ge:
        return "Profiler";
      case ae:
        return "StrictMode";
      case J:
        return "Suspense";
      case I:
        return "SuspenseList";
      case we:
        return "Activity";
      case O:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case se:
          return "Portal";
        case $:
          return e.displayName || "Context";
        case he:
          return (e._context.displayName || "Context") + ".Consumer";
        case k:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case re:
          return t = e.displayName || null, t !== null ? t : me(e.type) || "Memo";
        case X:
          t = e._payload, e = e._init;
          try {
            return me(e(t));
          } catch {
          }
      }
    return null;
  }
  var te = Array.isArray, W = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, oe = c.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ye = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Oe = [], ke = -1;
  function Dt(e) {
    return { current: e };
  }
  function nt(e) {
    0 > ke || (e.current = Oe[ke], Oe[ke] = null, ke--);
  }
  function He(e, t) {
    ke++, Oe[ke] = e.current, e.current = t;
  }
  var vn = Dt(null), No = Dt(null), ra = Dt(null), zr = Dt(null);
  function Dr(e, t) {
    switch (He(ra, t), He(No, e), He(vn, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? xg(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = xg(t), e = wg(t, e);
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    nt(vn), He(vn, e);
  }
  function Sl() {
    nt(vn), nt(No), nt(ra);
  }
  function Js(e) {
    var t = e.memoizedState;
    t !== null && (co._currentValue = t.memoizedState, He(zr, e)), t = vn.current;
    var n = wg(t, e.type);
    t !== n && (He(No, e), He(vn, n));
  }
  function Mr(e) {
    No.current === e && (nt(vn), nt(No)), zr.current === e && (nt(zr), co._currentValue = ye);
  }
  var Fs, Yd;
  function ia(e) {
    if (Fs === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        Fs = t && t[1] || "", Yd = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Fs + e + Yd;
  }
  var $s = !1;
  function Ws(e, t) {
    if (!e || $s) return "";
    $s = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var K = function() {
                throw Error();
              };
              if (Object.defineProperty(K.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(K, []);
                } catch (ne) {
                  var R = ne;
                }
                Reflect.construct(e, [], K);
              } else {
                try {
                  K.call();
                } catch (ne) {
                  R = ne;
                }
                K = !1;
                try {
                  var H = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), K = !0, new e();
                } finally {
                  K && (H !== void 0 ? Object.defineProperty(e.prototype, "props", H) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (ne) {
                R = ne;
              }
              (K = e()) && typeof K.catch == "function" && K.catch(function() {
              });
            }
          } catch (ne) {
            if (ne && R && typeof ne.stack == "string")
              return [ne.stack, R.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var o = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      o && o.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var r = a.DetermineComponentFrameRoot(), f = r[0], v = r[1];
      if (f && v) {
        var C = f.split(`
`), j = v.split(`
`);
        for (o = a = 0; a < C.length && !C[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; o < j.length && !j[o].includes(
          "DetermineComponentFrameRoot"
        ); )
          o++;
        if (a === C.length || o === j.length)
          for (a = C.length - 1, o = j.length - 1; 1 <= a && 0 <= o && C[a] !== j[o]; )
            o--;
        for (; 1 <= a && 0 <= o; a--, o--)
          if (C[a] !== j[o]) {
            if (a !== 1 || o !== 1)
              do
                if (a--, o--, 0 > o || C[a] !== j[o]) {
                  var B = `
` + C[a].replace(" at new ", " at ");
                  return e.displayName && B.includes("<anonymous>") && (B = B.replace("<anonymous>", e.displayName)), B;
                }
              while (1 <= a && 0 <= o);
            break;
          }
      }
    } finally {
      $s = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? ia(n) : "";
  }
  function Db(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return ia(e.type);
      case 16:
        return ia("Lazy");
      case 13:
        return e.child !== t && t !== null ? ia("Suspense Fallback") : ia("Suspense");
      case 19:
        return ia("SuspenseList");
      case 0:
      case 15:
        return Ws(e.type, !1);
      case 11:
        return Ws(e.type.render, !1);
      case 1:
        return Ws(e.type, !0);
      case 31:
        return ia("Activity");
      case 30:
        return ia("ViewTransition");
      default:
        return "";
    }
  }
  function qd(e) {
    try {
      var t = "", n = null;
      do
        t += Db(e, n), n = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var ec = Object.prototype.hasOwnProperty, tc = l.unstable_scheduleCallback, nc = l.unstable_cancelCallback, Mb = l.unstable_shouldYield, jb = l.unstable_requestPaint, Vt = l.unstable_now, kb = l.unstable_getCurrentPriorityLevel, Gd = l.unstable_ImmediatePriority, Xd = l.unstable_UserBlockingPriority, jr = l.unstable_NormalPriority, Ub = l.unstable_LowPriority, Qd = l.unstable_IdlePriority, Hb = l.log, Lb = l.unstable_setDisableYieldValue, To = null, Yt = null;
  function sa(e) {
    if (typeof Hb == "function" && Lb(e), Yt && typeof Yt.setStrictMode == "function")
      try {
        Yt.setStrictMode(To, e);
      } catch {
      }
  }
  var qt = Math.clz32 ? Math.clz32 : Yb, Bb = Math.log, Vb = Math.LN2;
  function Yb(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Bb(e) / Vb | 0) | 0;
  }
  var kr = 256, Ur = 262144, Hr = 4194304;
  function Xa(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return e & -e;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function Lr(e, t, n) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var o = 0, r = e.suspendedLanes, f = e.pingedLanes;
    e = e.warmLanes;
    var v = a & 134217727;
    return v !== 0 ? (a = v & ~r, a !== 0 ? o = Xa(a) : (f &= v, f !== 0 ? o = Xa(f) : n || (n = v & ~e, n !== 0 && (o = Xa(n))))) : (v = a & ~r, v !== 0 ? o = Xa(v) : f !== 0 ? o = Xa(f) : n || (n = a & ~e, n !== 0 && (o = Xa(n)))), o === 0 ? 0 : t !== 0 && t !== o && (t & r) === 0 && (r = o & -o, n = t & -t, r >= n || r === 32 && (n & 4194048) !== 0) ? t : o;
  }
  function Oo(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Zd(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var a = 31 - qt(n), o = 1 << a;
        t |= e[a], n &= ~o;
      }
    return t;
  }
  function qb(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Kd() {
    var e = Hr;
    return Hr <<= 1, (Hr & 62914560) === 0 && (Hr = 4194304), e;
  }
  function ac(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Ao(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Gb(e, t, n, a, o, r) {
    var f = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var v = e.entanglements, C = e.expirationTimes, j = e.hiddenUpdates;
    for (n = f & ~n; 0 < n; ) {
      var B = 31 - qt(n), K = 1 << B;
      v[B] = 0, C[B] = -1;
      var R = j[B];
      if (R !== null)
        for (j[B] = null, B = 0; B < R.length; B++) {
          var H = R[B];
          H !== null && (H.lane &= -536870913);
        }
      n &= ~K;
    }
    a !== 0 && Pd(e, a, 0), r !== 0 && o === 0 && e.tag !== 0 && (e.suspendedLanes |= r & ~(f & ~t));
  }
  function Pd(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - qt(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | n & 261930;
  }
  function Id(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var a = 31 - qt(n), o = 1 << a;
      o & t | e[a] & t && (e[a] |= t), n &= ~o;
    }
  }
  function Jd(e, t) {
    var n = t & -t;
    return n = (n & 42) !== 0 ? 1 : lc(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n;
  }
  function lc(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function oc(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Fd() {
    var e = oe.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : lp(e.type));
  }
  function $d(e, t) {
    var n = oe.p;
    try {
      return oe.p = e, t();
    } finally {
      oe.p = n;
    }
  }
  var Un = Math.random().toString(36).slice(2), vt = "__reactFiber$" + Un, Mt = "__reactProps$" + Un, Cl = "__reactContainer$" + Un, Wd = "__reactEvents$" + Un, Xb = "__reactListeners$" + Un, Qb = "__reactHandles$" + Un, em = "__reactResources$" + Un, Ro = "__reactMarker$" + Un, Br = "__reactLoad$" + Un;
  function Vr(e) {
    delete e[vt], delete e[Mt], delete e[Xb], delete e[Qb];
  }
  function Qa(e) {
    var t;
    if (t = e[vt]) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[Cl] || n[vt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = Lg(e); e !== null; ) {
            if (n = e[vt]) return n;
            e = Lg(e);
          }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function _l(e) {
    if (e = e[vt] || e[Cl]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function zo(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(s(33));
  }
  function El(e) {
    var t = e[em];
    return t || (t = e[em] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function dt(e) {
    e[Ro] = !0;
  }
  function tm(e) {
    e[Br] = void 0;
  }
  var nm = /* @__PURE__ */ new Set(), am = {};
  function Za(e, t) {
    Nl(e, t), Nl(e + "Capture", t);
  }
  function Nl(e, t) {
    for (am[e] = t, e = 0; e < t.length; e++)
      nm.add(t[e]);
  }
  var Zb = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), lm = {}, om = {};
  function Kb(e) {
    return ec.call(om, e) ? !0 : ec.call(lm, e) ? !1 : Zb.test(e) ? om[e] = !0 : (lm[e] = !0, !1);
  }
  var je = !1;
  function rm() {
    var e = je;
    return je = !1, e;
  }
  function Yr(e, t, n) {
    if (Kb(t))
      if (n === null) e.removeAttribute(t);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, n);
      }
  }
  function qr(e, t, n) {
    if (n === null) e.removeAttribute(t);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, n);
    }
  }
  function Hn(e, t, n, a) {
    if (a === null) e.removeAttribute(n);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(n);
          return;
      }
      e.setAttributeNS(t, n, a);
    }
  }
  function Gt(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function im(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Pb(e, t, n) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var o = a.get, r = a.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return o.call(this);
        },
        set: function(f) {
          n = "" + f, r.call(this, f);
        }
      }), Object.defineProperty(e, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return n;
        },
        setValue: function(f) {
          n = "" + f;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function rc(e) {
    if (!e._valueTracker) {
      var t = im(e) ? "checked" : "value";
      e._valueTracker = Pb(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function sm(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), a = "";
    return e && (a = im(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== n ? (t.setValue(e), !0) : !1;
  }
  var Ib = /[\n"\\]/g;
  function Wt(e) {
    return e.replace(
      Ib,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function ic(e, t, n, a, o, r, f, v) {
    e.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? e.type = f : e.removeAttribute("type"), t != null ? f === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Gt(t)) : e.value !== "" + Gt(t) && (e.value = "" + Gt(t)) : f !== "submit" && f !== "reset" || e.removeAttribute("value"), t != null ? f === "number" && e.value == t ? sc(e, Gt(e.value)) : sc(e, Gt(t)) : n != null ? sc(e, Gt(n)) : a != null && e.removeAttribute("value"), o == null && r != null && (e.defaultChecked = !!r), o != null && (e.checked = o && typeof o != "function" && typeof o != "symbol"), v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean" ? e.name = "" + Gt(v) : e.removeAttribute("name");
  }
  function cm(e, t, n, a, o, r, f, v) {
    if (r != null && typeof r != "function" && typeof r != "symbol" && typeof r != "boolean" && (e.type = r), t != null || n != null) {
      if (!(r !== "submit" && r !== "reset" || t != null)) {
        rc(e);
        return;
      }
      n = n != null ? "" + Gt(n) : "", t = t != null ? "" + Gt(t) : n, v || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? o, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = v ? e.checked : !!a, e.defaultChecked = !!a, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (e.name = f), rc(e);
  }
  function sc(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Tl(e, t, n, a) {
    if (e = e.options, t) {
      t = {};
      for (var o = 0; o < n.length; o++)
        t["$" + n[o]] = !0;
      for (n = 0; n < e.length; n++)
        o = t.hasOwnProperty("$" + e[n].value), e[n].selected !== o && (e[n].selected = o), o && a && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + Gt(n), t = null, o = 0; o < e.length; o++) {
        if (e[o].value === n) {
          e[o].selected = !0, a && (e[o].defaultSelected = !0);
          return;
        }
        t !== null || e[o].disabled || (t = e[o]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function um(e, t, n) {
    if (t != null && (t = "" + Gt(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + Gt(n) : "";
  }
  function fm(e, t, n, a) {
    if (t == null) {
      if (a != null) {
        if (n != null) throw Error(s(92));
        if (te(a)) {
          if (1 < a.length) throw Error(s(93));
          a = a[0];
        }
        n = a;
      }
      n == null && (n = ""), t = n;
    }
    n = Gt(t), e.defaultValue = n, a = e.textContent, a === n && a !== "" && a !== null && (e.value = a), rc(e);
  }
  function Ol(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Jb = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function dm(e, t, n) {
    var a = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Jb.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function mm(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(s(62));
    if (e = e.style, n != null) {
      for (var a in n)
        !n.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", je = !0);
      for (var o in t)
        a = t[o], t.hasOwnProperty(o) && n[o] !== a && (dm(e, o, a), je = !0);
    } else
      for (var r in t)
        t.hasOwnProperty(r) && dm(e, r, t[r]);
  }
  function cc(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Fb = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), $b = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Gr(e) {
    return $b.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function yn() {
  }
  var uc = null;
  function fc(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Al = null, Rl = null;
  function hm(e) {
    var t = _l(e);
    if (t && (e = t.stateNode)) {
      var n = e[Mt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (ic(
            e,
            n.value,
            n.defaultValue,
            n.defaultValue,
            n.checked,
            n.defaultChecked,
            n.type,
            n.name
          ), t = n.name, n.type === "radio" && t != null) {
            for (n = e; n.parentNode; ) n = n.parentNode;
            for (n = n.querySelectorAll(
              'input[name="' + Wt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < n.length; t++) {
              var a = n[t];
              if (a !== e && a.form === e.form) {
                var o = a[Mt] || null;
                if (!o) throw Error(s(90));
                ic(
                  a,
                  o.value,
                  o.defaultValue,
                  o.defaultValue,
                  o.checked,
                  o.defaultChecked,
                  o.type,
                  o.name
                );
              }
            }
            for (t = 0; t < n.length; t++)
              a = n[t], a.form === e.form && sm(a);
          }
          break e;
        case "textarea":
          um(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && Tl(e, !!n.multiple, t, !1);
      }
    }
  }
  var dc = !1;
  function gm(e, t, n) {
    if (dc) return e(t, n);
    dc = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (dc = !1, (Al !== null || Rl !== null) && (Gi(), Al && (t = Al, e = Rl, Rl = Al = null, hm(t), e)))
        for (t = 0; t < e.length; t++) hm(e[t]);
    }
  }
  function Do(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var a = n[Mt] || null;
    if (a === null) return null;
    n = a[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (a = !a.disabled) || (e = e.type, a = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !a;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function")
      throw Error(
        s(231, t, typeof n)
      );
    return n;
  }
  var Ln = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), mc = !1;
  if (Ln)
    try {
      var Mo = {};
      Object.defineProperty(Mo, "passive", {
        get: function() {
          mc = !0;
        }
      }), window.addEventListener("test", Mo, Mo), window.removeEventListener("test", Mo, Mo);
    } catch {
      mc = !1;
    }
  var ca = null, hc = null, Xr = null;
  function pm() {
    if (Xr) return Xr;
    var e, t = hc, n = t.length, a, o = "value" in ca ? ca.value : ca.textContent, r = o.length;
    for (e = 0; e < n && t[e] === o[e]; e++) ;
    var f = n - e;
    for (a = 1; a <= f && t[n - a] === o[r - a]; a++) ;
    return Xr = o.slice(e, 1 < a ? 1 - a : void 0);
  }
  function Qr(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Zr() {
    return !0;
  }
  function vm() {
    return !1;
  }
  function Nt(e) {
    function t(n, a, o, r, f) {
      this._reactName = n, this._targetInst = o, this.type = a, this.nativeEvent = r, this.target = f, this.currentTarget = null;
      for (var v in e)
        e.hasOwnProperty(v) && (n = e[v], this[v] = n ? n(r) : r[v]);
      return this.isDefaultPrevented = (r.defaultPrevented != null ? r.defaultPrevented : r.returnValue === !1) ? Zr : vm, this.isPropagationStopped = vm, this;
    }
    return G(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Zr);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Zr);
      },
      persist: function() {
      },
      isPersistent: Zr
    }), t;
  }
  var ua = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Kr = Nt(ua), jo = G({}, ua, { view: 0, detail: 0 }), Wb = Nt(jo), gc, pc, ko, Pr = G({}, jo, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: yc,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== ko && (ko && e.type === "mousemove" ? (gc = e.screenX - ko.screenX, pc = e.screenY - ko.screenY) : pc = gc = 0, ko = e), gc);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : pc;
    }
  }), ym = Nt(Pr), ex = G({}, Pr, { dataTransfer: 0 }), tx = Nt(ex), nx = G({}, jo, { relatedTarget: 0 }), vc = Nt(nx), ax = G({}, ua, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), lx = Nt(ax), ox = G({}, ua, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), rx = Nt(ox), ix = G({}, ua, { data: 0 }), bm = Nt(ix), sx = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, cx = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, ux = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function fx(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = ux[e]) ? !!t[e] : !1;
  }
  function yc() {
    return fx;
  }
  var dx = G({}, jo, {
    key: function(e) {
      if (e.key) {
        var t = sx[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Qr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? cx[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: yc,
    charCode: function(e) {
      return e.type === "keypress" ? Qr(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Qr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), mx = Nt(dx), hx = G({}, Pr, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), xm = Nt(hx), gx = G({}, ua, { submitter: 0 }), px = Nt(gx), vx = G({}, jo, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: yc
  }), yx = Nt(vx), bx = G({}, ua, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), xx = Nt(bx), wx = G({}, Pr, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Sx = Nt(wx), Cx = G({}, ua, {
    newState: 0,
    oldState: 0,
    source: 0
  }), _x = Nt(Cx), Ex = [9, 13, 27, 32], bc = Ln && "CompositionEvent" in window, Uo = null;
  Ln && "documentMode" in document && (Uo = document.documentMode);
  var Nx = Ln && "TextEvent" in window && !Uo, wm = Ln && (!bc || Uo && 8 < Uo && 11 >= Uo), Sm = " ", Cm = !1;
  function _m(e, t) {
    switch (e) {
      case "keyup":
        return Ex.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Em(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var zl = !1;
  function Tx(e, t) {
    switch (e) {
      case "compositionend":
        return Em(t);
      case "keypress":
        return t.which !== 32 ? null : (Cm = !0, Sm);
      case "textInput":
        return e = t.data, e === Sm && Cm ? null : e;
      default:
        return null;
    }
  }
  function Ox(e, t) {
    if (zl)
      return e === "compositionend" || !bc && _m(e, t) ? (e = pm(), Xr = hc = ca = null, zl = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return wm && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Ax = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function Nm(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Ax[e.type] : t === "textarea";
  }
  function Tm(e, t, n, a) {
    Al ? Rl ? Rl.push(a) : Rl = [a] : Al = a, t = Ii(t, "onChange"), 0 < t.length && (n = new Kr(
      "onChange",
      "change",
      null,
      n,
      a
    ), e.push({ event: n, listeners: t }));
  }
  var Ho = null, Lo = null;
  function Rx(e) {
    hg(e, 0);
  }
  function Ir(e) {
    var t = zo(e);
    if (sm(t)) return e;
  }
  function Om(e, t) {
    if (e === "change") return t;
  }
  var Am = !1;
  if (Ln) {
    var xc;
    if (Ln) {
      var wc = "oninput" in document;
      if (!wc) {
        var Rm = document.createElement("div");
        Rm.setAttribute("oninput", "return;"), wc = typeof Rm.oninput == "function";
      }
      xc = wc;
    } else xc = !1;
    Am = xc && (!document.documentMode || 9 < document.documentMode);
  }
  function zm() {
    Ho && (Ho.detachEvent("onpropertychange", Dm), Lo = Ho = null);
  }
  function Dm(e) {
    if (e.propertyName === "value" && Ir(Lo)) {
      var t = [];
      Tm(
        t,
        Lo,
        e,
        fc(e)
      ), gm(Rx, t);
    }
  }
  function zx(e, t, n) {
    e === "focusin" ? (zm(), Ho = t, Lo = n, Ho.attachEvent("onpropertychange", Dm)) : e === "focusout" && zm();
  }
  function Dx(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Ir(Lo);
  }
  function Mx(e, t) {
    if (e === "click") return Ir(t);
  }
  function jx(e, t) {
    if (e === "input" || e === "change")
      return Ir(t);
  }
  function kx(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Xt = typeof Object.is == "function" ? Object.is : kx;
  function Bo(e, t) {
    if (Xt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), a = Object.keys(t);
    if (n.length !== a.length) return !1;
    for (a = 0; a < n.length; a++) {
      var o = n[a];
      if (!ec.call(t, o) || !Xt(e[o], t[o]))
        return !1;
    }
    return !0;
  }
  function Sc(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Mm(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function jm(e, t) {
    var n = Mm(e);
    e = 0;
    for (var a; n; ) {
      if (n.nodeType === 3) {
        if (a = e + n.textContent.length, e <= t && a >= t)
          return { node: n, offset: t - e };
        e = a;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = Mm(n);
    }
  }
  function km(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? km(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Um(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Sc(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Sc(e.document);
    }
    return t;
  }
  function Cc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var Ux = Ln && "documentMode" in document && 11 >= document.documentMode, Dl = null, _c = null, Vo = null, Ec = !1;
  function Hm(e, t, n) {
    var a = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Ec || Dl == null || Dl !== Sc(a) || (a = Dl, "selectionStart" in a && Cc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Vo && Bo(Vo, a) || (Vo = a, a = Ii(_c, "onSelect"), 0 < a.length && (t = new Kr(
      "onSelect",
      "select",
      null,
      t,
      n
    ), e.push({ event: t, listeners: a }), t.target = Dl)));
  }
  function Ka(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Ml = {
    animationend: Ka("Animation", "AnimationEnd"),
    animationiteration: Ka("Animation", "AnimationIteration"),
    animationstart: Ka("Animation", "AnimationStart"),
    transitionrun: Ka("Transition", "TransitionRun"),
    transitionstart: Ka("Transition", "TransitionStart"),
    transitioncancel: Ka("Transition", "TransitionCancel"),
    transitionend: Ka("Transition", "TransitionEnd")
  }, Nc = {}, Lm = {};
  Ln && (Lm = document.createElement("div").style, "AnimationEvent" in window || (delete Ml.animationend.animation, delete Ml.animationiteration.animation, delete Ml.animationstart.animation), "TransitionEvent" in window || delete Ml.transitionend.transition);
  function Pa(e) {
    if (Nc[e]) return Nc[e];
    if (!Ml[e]) return e;
    var t = Ml[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in Lm)
        return Nc[e] = t[n];
    return e;
  }
  var Bm = Pa("animationend"), Vm = Pa("animationiteration"), Ym = Pa("animationstart"), Hx = Pa("transitionrun"), Lx = Pa("transitionstart"), Bx = Pa("transitioncancel"), qm = Pa("transitionend"), Gm = /* @__PURE__ */ new Map(), Tc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Tc.push("scrollEnd");
  function un(e, t) {
    Gm.set(e, t), Za(t, [e]);
  }
  var Vx = 0;
  function Bn(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = hn.identifierPrefix;
    var n = Vx++;
    return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
  }
  function Xm(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, n = Wl;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var o = e[n[a]];
        if (o != null) {
          if (o === "none") return "none";
          t = t == null ? o : t + (" " + o);
        }
      }
    return t ?? e.default;
  }
  function Vn(e, t) {
    return e = Xm(e), t = Xm(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var Jr = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, en = [], jl = 0, Oc = 0;
  function Fr() {
    for (var e = jl, t = Oc = jl = 0; t < e; ) {
      var n = en[t];
      en[t++] = null;
      var a = en[t];
      en[t++] = null;
      var o = en[t];
      en[t++] = null;
      var r = en[t];
      if (en[t++] = null, a !== null && o !== null) {
        var f = a.pending;
        f === null ? o.next = o : (o.next = f.next, f.next = o), a.pending = o;
      }
      r !== 0 && Qm(n, o, r);
    }
  }
  function $r(e, t, n, a) {
    en[jl++] = e, en[jl++] = t, en[jl++] = n, en[jl++] = a, Oc |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function Ac(e, t, n, a) {
    return $r(e, t, n, a), Wr(e);
  }
  function Ia(e, t) {
    return $r(e, null, null, t), Wr(e);
  }
  function Qm(e, t, n) {
    e.lanes |= n;
    var a = e.alternate;
    a !== null && (a.lanes |= n);
    for (var o = !1, r = e.return; r !== null; )
      r.childLanes |= n, a = r.alternate, a !== null && (a.childLanes |= n), r.tag === 22 && (e = r.stateNode, e === null || e._visibility & 1 || (o = !0)), e = r, r = r.return;
    return e.tag === 3 ? (r = e.stateNode, o && t !== null && (o = 31 - qt(n), e = r.hiddenUpdates, a = e[o], a === null ? e[o] = [t] : a.push(t), t.lane = n | 536870912), r) : null;
  }
  function Wr(e) {
    if (50 < sr)
      throw sr = 0, qi = null, Error(s(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var kl = {};
  function Yx(e, t, n, a) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function jt(e, t, n, a) {
    return new Yx(e, t, n, a);
  }
  function Rc(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Yn(e, t) {
    var n = e.alternate;
    return n === null ? (n = jt(
      e.tag,
      t,
      e.key,
      e.mode
    ), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
  }
  function Zm(e, t) {
    e.flags &= 1206910978;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function ei(e, t, n, a, o, r) {
    var f = 0;
    if (a = e, typeof a == "function") Rc(a) && (f = 1);
    else if (typeof a == "string")
      f = gw(
        e,
        n,
        vn.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case we:
          return e = jt(31, n, t, o), e.elementType = we, e.lanes = r, e;
        case ie:
          return Ja(n.children, o, r, t);
        case ae:
          f = 8, o |= 24;
          break;
        case ge:
          return e = jt(12, n, t, o | 2), e.elementType = ge, e.lanes = r, e;
        case J:
          return e = jt(13, n, t, o), e.elementType = J, e.lanes = r, e;
        case I:
          return e = jt(19, n, t, o), e.elementType = I, e.lanes = r, e;
        case De:
        case O:
          return e = o | 32, e = jt(30, n, t, e), e.elementType = O, e.lanes = r, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case $:
                f = 10;
                break e;
              case he:
                f = 9;
                break e;
              case k:
                f = 11;
                break e;
              case re:
                f = 14;
                break e;
              case X:
                f = 16, a = null;
                break e;
            }
          f = 29, n = Error(
            s(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = jt(f, n, t, o), t.elementType = e, t.type = a, t.lanes = r, t;
  }
  function Ja(e, t, n, a) {
    return e = jt(7, e, a, t), e.lanes = n, e;
  }
  function zc(e, t, n) {
    return e = jt(6, e, null, t), e.lanes = n, e;
  }
  function Km(e) {
    var t = jt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Dc(e, t, n) {
    return t = jt(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = n, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var Pm = /* @__PURE__ */ new WeakMap();
  function tn(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = Pm.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: qd(t)
      }, Pm.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: qd(t)
    };
  }
  var Ul = [], Hl = 0, ti = null, Yo = 0, nn = [], an = 0, fa = null, bn = 1, xn = "";
  function qn(e, t) {
    Ul[Hl++] = Yo, Ul[Hl++] = ti, ti = e, Yo = t;
  }
  function Im(e, t, n) {
    nn[an++] = bn, nn[an++] = xn, nn[an++] = fa, fa = e;
    var a = bn;
    e = xn;
    var o = 32 - qt(a) - 1;
    a &= ~(1 << o), n += 1;
    var r = 32 - qt(t) + o;
    if (30 < r) {
      var f = o - o % 5;
      r = (a & (1 << f) - 1).toString(32), a >>= f, o -= f, bn = 1 << 32 - qt(t) + o | n << o | a, xn = r + e;
    } else
      bn = 1 << r | n << o | a, xn = e;
  }
  function ni(e) {
    e.return !== null && (qn(e, 1), Im(e, 1, 0));
  }
  function Mc(e) {
    for (; e === ti; )
      ti = Ul[--Hl], Ul[Hl] = null, Yo = Ul[--Hl], Ul[Hl] = null;
    for (; e === fa; )
      fa = nn[--an], nn[an] = null, xn = nn[--an], nn[an] = null, bn = nn[--an], nn[an] = null;
  }
  function Jm(e, t) {
    nn[an++] = bn, nn[an++] = xn, nn[an++] = fa, bn = t.id, xn = t.overflow, fa = e;
  }
  var mt = null, Ze = null, _e = !1, da = null, ln = !1, jc = Error(s(519));
  function ma(e) {
    var t = Error(
      s(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw qo(tn(t, e)), jc;
  }
  function Fm(e) {
    var t = e.stateNode, n = e.type, a = e.memoizedProps;
    switch (t[vt] = e, t[Mt] = a, n) {
      case "dialog":
        Te("cancel", t), Te("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Te("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < ur.length; n++)
          Te(ur[n], t);
        break;
      case "source":
        Te("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Te("error", t), Te("load", t);
        break;
      case "details":
        Te("toggle", t);
        break;
      case "input":
        Te("invalid", t), cm(
          t,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        Te("invalid", t);
        break;
      case "textarea":
        Te("invalid", t), fm(t, a.value, a.defaultValue, a.children);
    }
    n = a.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || a.suppressHydrationWarning === !0 || yg(t.textContent, n) ? (a.popover != null && (Te("beforetoggle", t), Te("toggle", t)), a.onScroll != null && Te("scroll", t), a.onScrollEnd != null && Te("scrollend", t), a.onClick != null && (t.onclick = yn), t = !0) : t = !1, t || ma(e, !0);
  }
  function ai(e) {
    for (mt = e.return; mt; )
      switch (mt.tag) {
        case 5:
        case 31:
        case 13:
          ln = !1;
          return;
        case 27:
        case 3:
          ln = !0;
          return;
        default:
          mt = mt.return;
      }
  }
  function Ll(e) {
    if (e !== mt) return !1;
    if (!_e) return ai(e), _e = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || ff(e.type, e.memoizedProps)), n = !n), n && Ze && ma(e), ai(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
      Ze = Hg(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
      Ze = Hg(e);
    } else
      t === 27 ? (t = Ze, Aa(e.type) ? (e = xf, xf = null, Ze = e) : Ze = t) : Ze = mt ? rn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Fa() {
    Ze = mt = null, _e = !1;
  }
  function kc() {
    var e = da;
    return e !== null && (Ht === null ? Ht = e : Ht.push.apply(
      Ht,
      e
    ), da = null), e;
  }
  function qo(e) {
    da === null ? da = [e] : da.push(e);
  }
  var Uc = Dt(null), $a = null, Gn = null;
  function ha(e, t, n) {
    He(Uc, t._currentValue), t._currentValue = n;
  }
  function Xn(e) {
    e._currentValue = Uc.current, nt(Uc);
  }
  function li(e, t, n) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Hc(e, t, n, a) {
    var o = e.child;
    for (o !== null && (o.return = e); o !== null; ) {
      var r = o.dependencies;
      if (r !== null) {
        var f = o.child;
        r = r.firstContext;
        e: for (; r !== null; ) {
          var v = r;
          r = o;
          for (var C = 0; C < t.length; C++)
            if (v.context === t[C]) {
              r.lanes |= n, v = r.alternate, v !== null && (v.lanes |= n), li(
                r.return,
                n,
                e
              ), a || (f = null);
              break e;
            }
          r = v.next;
        }
      } else if (o.tag === 18) {
        if (f = o.return, f === null) throw Error(s(341));
        f.lanes |= n, r = f.alternate, r !== null && (r.lanes |= n), li(f, n, e), f = null;
      } else
        o.tag === 13 && o.memoizedState !== null && o.memoizedState.dehydrated === null ? (o.lanes |= n, f = o.alternate, f !== null && (f.lanes |= n), li(
          o.return,
          n,
          e
        ), f = o.child, f = f !== null ? f.sibling : null) : f = o.child;
      if (f !== null) f.return = o;
      else
        for (f = o; f !== null; ) {
          if (f === e) {
            f = null;
            break;
          }
          if (o = f.sibling, o !== null) {
            o.return = f.return, f = o;
            break;
          }
          f = f.return;
        }
      o = f;
    }
  }
  function Wa(e, t, n, a) {
    e = null;
    for (var o = t, r = !1; o !== null; ) {
      if (!r) {
        if ((o.flags & 524288) !== 0) r = !0;
        else if ((o.flags & 262144) !== 0) break;
      }
      if (o.tag === 10) {
        var f = o.alternate;
        if (f === null) throw Error(s(387));
        if (f = f.memoizedProps, f !== null) {
          var v = o.type;
          Xt(o.pendingProps.value, f.value) || (e !== null ? e.push(v) : e = [v]);
        }
      } else if (o === zr.current) {
        if (f = o.alternate, f === null) throw Error(s(387));
        f.memoizedState.memoizedState !== o.memoizedState.memoizedState && (e !== null ? e.push(co) : e = [co]);
      }
      o = o.return;
    }
    return e !== null && Hc(
      t,
      e,
      n,
      a
    ), t.flags |= 262144, e !== null;
  }
  function oi(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Xt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function el(e) {
    $a = e, Gn = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function yt(e) {
    return $m($a, e);
  }
  function ri(e, t) {
    return $a === null && el(e), $m(e, t);
  }
  function $m(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, Gn === null) {
      if (e === null) throw Error(s(308));
      Gn = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Gn = Gn.next = t;
    return n;
  }
  var qx = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(n, a) {
        e.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(n) {
        return n();
      });
    };
  }, Gx = l.unstable_scheduleCallback, Xx = l.unstable_NormalPriority, lt = {
    $$typeof: $,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Lc() {
    return {
      controller: new qx(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Go(e) {
    e.refCount--, e.refCount === 0 && Gx(Xx, function() {
      e.controller.abort();
    });
  }
  function Wm(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var n = e.transitionTypes;
      for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var a = t[e];
        n.indexOf(a) === -1 && n.push(a);
      }
    }
  }
  var Xo = null;
  function Qx(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var Qo = null, Bc = 0, tl = 0, Bl = null;
  function Zx(e, t) {
    if (Qo === null) {
      var n = Qo = [];
      Bc = 0, tl = tf(), Bl = {
        status: "pending",
        value: void 0,
        then: function(a) {
          n.push(a);
        }
      };
    }
    return Bc++, t.then(eh, eh), t;
  }
  function eh() {
    if (--Bc === 0 && (Xo = null, Qo !== null)) {
      Bl !== null && (Bl.status = "fulfilled");
      var e = Qo;
      Qo = null, tl = 0, Bl = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Kx(e, t) {
    var n = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(o) {
        n.push(o);
      }
    };
    return e.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var o = 0; o < n.length; o++) (0, n[o])(t);
      },
      function(o) {
        for (a.status = "rejected", a.reason = o, o = 0; o < n.length; o++)
          (0, n[o])(void 0);
      }
    ), a;
  }
  var th = W.S;
  W.S = function(e, t) {
    if (K0 = Vt(), typeof t == "object" && t !== null && typeof t.then == "function" && Zx(e, t), Xo !== null)
      for (var n = ao; n !== null; )
        Wm(n, Xo), n = n.next;
    if (n = e.types, n !== null) {
      for (var a = ao; a !== null; )
        Wm(a, n), a = a.next;
      if (tl !== 0) {
        a = Xo, a === null && (a = Xo = []);
        for (var o = 0; o < n.length; o++) {
          var r = n[o];
          a.indexOf(r) === -1 && a.push(r);
        }
      }
    }
    th !== null && th(e, t);
  };
  var nl = Dt(null);
  function Vc() {
    var e = nl.current;
    return e !== null ? e : Qe.pooledCache;
  }
  function ii(e, t) {
    t === null ? He(nl, nl.current) : He(nl, t.pool);
  }
  function nh() {
    var e = Vc();
    return e === null ? null : { parent: lt._currentValue, pool: e };
  }
  var Vl = Error(s(460)), Yc = Error(s(474)), si = Error(s(542)), ci = { then: function() {
  } };
  function ah(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function lh(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(yn, yn), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, rh(e), e === void 0 && !("reason" in t) ? Error(s(600)) : e;
      default:
        if (typeof t.status == "string") t.then(yn, yn);
        else {
          if (e = Qe, e !== null && 100 < e.shellSuspendCounter)
            throw Error(s(482));
          e = t, e.status = "pending", e.then(
            function(a) {
              if (t.status === "pending") {
                var o = t;
                o.status = "fulfilled", o.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var o = t;
                o.status = "rejected", o.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, rh(e), e;
        }
        throw ll = t, Vl;
    }
  }
  function al(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (ll = n, Vl) : n;
    }
  }
  var ll = null;
  function oh() {
    if (ll === null) throw Error(s(459));
    var e = ll;
    return ll = null, e;
  }
  function rh(e) {
    if (e === Vl || e === si)
      throw Error(s(483));
  }
  var Yl = null, Zo = 0;
  function ui(e) {
    var t = Zo;
    return Zo += 1, Yl === null && (Yl = []), lh(Yl, e, t);
  }
  function ga(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function fi(e, t) {
    throw t.$$typeof === Y ? Error(s(525)) : (e = Object.prototype.toString.call(t), Error(
      s(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function ih(e) {
    function t(M, N) {
      if (e) {
        var U = M.deletions;
        U === null ? (M.deletions = [N], M.flags |= 16) : U.push(N);
      }
    }
    function n(M, N) {
      if (!e) return null;
      for (; N !== null; )
        t(M, N), N = N.sibling;
      return null;
    }
    function a(M) {
      for (var N = /* @__PURE__ */ new Map(); M !== null; )
        M.key === null ? N.set(M.index, M) : N.set(M.key, M), M = M.sibling;
      return N;
    }
    function o(M, N) {
      return M = Yn(M, N), M.index = 0, M.sibling = null, M;
    }
    function r(M, N, U) {
      return M.index = U, e ? (U = M.alternate, U !== null ? (U = U.index, U < N ? (M.flags |= 2, N) : U) : (M.flags |= 134217730, N)) : (M.flags |= 1048576, N);
    }
    function f(M) {
      return e && M.alternate === null && (M.flags |= 134217730), M;
    }
    function v(M, N, U, Z) {
      return N === null || N.tag !== 6 ? (N = zc(U, M.mode, Z), N.return = M, N) : (N = o(N, U), N.return = M, N);
    }
    function C(M, N, U, Z) {
      var ce = U.type;
      return ce === ie ? (M = B(
        M,
        N,
        U.props.children,
        Z,
        U.key
      ), ga(M, U), M) : N !== null && (N.elementType === ce || typeof ce == "object" && ce !== null && ce.$$typeof === X && al(ce) === N.type) ? (N = o(N, U.props), ga(N, U), N.return = M, N) : (N = ei(
        U.type,
        U.key,
        U.props,
        null,
        M.mode,
        Z
      ), ga(N, U), N.return = M, N);
    }
    function j(M, N, U, Z) {
      return N === null || N.tag !== 4 || N.stateNode.containerInfo !== U.containerInfo || N.stateNode.implementation !== U.implementation ? (N = Dc(U, M.mode, Z), N.return = M, N) : (N = o(N, U.children || []), N.return = M, N);
    }
    function B(M, N, U, Z, ce) {
      return N === null || N.tag !== 7 ? (N = Ja(
        U,
        M.mode,
        Z,
        ce
      ), N.return = M, N) : (N = o(N, U), N.return = M, N);
    }
    function K(M, N, U) {
      if (typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint")
        return N = zc(
          "" + N,
          M.mode,
          U
        ), N.return = M, N;
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case ee:
            return U = ei(
              N.type,
              N.key,
              N.props,
              null,
              M.mode,
              U
            ), ga(U, N), U.return = M, U;
          case se:
            return N = Dc(
              N,
              M.mode,
              U
            ), N.return = M, N;
          case X:
            return N = al(N), K(M, N, U);
        }
        if (te(N) || le(N))
          return N = Ja(
            N,
            M.mode,
            U,
            null
          ), N.return = M, N;
        if (typeof N.then == "function")
          return K(M, ui(N), U);
        if (N.$$typeof === $)
          return K(
            M,
            ri(M, N),
            U
          );
        fi(M, N);
      }
      return null;
    }
    function R(M, N, U, Z) {
      var ce = N !== null ? N.key : null;
      if (typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint")
        return ce !== null ? null : v(M, N, "" + U, Z);
      if (typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case ee:
            return U.key === ce ? C(M, N, U, Z) : null;
          case se:
            return U.key === ce ? j(M, N, U, Z) : null;
          case X:
            return U = al(U), R(M, N, U, Z);
        }
        if (te(U) || le(U))
          return ce !== null ? null : B(M, N, U, Z, null);
        if (typeof U.then == "function")
          return R(
            M,
            N,
            ui(U),
            Z
          );
        if (U.$$typeof === $)
          return R(
            M,
            N,
            ri(M, U),
            Z
          );
        fi(M, U);
      }
      return null;
    }
    function H(M, N, U, Z, ce) {
      if (typeof Z == "string" && Z !== "" || typeof Z == "number" || typeof Z == "bigint")
        return M = M.get(U) || null, v(N, M, "" + Z, ce);
      if (typeof Z == "object" && Z !== null) {
        switch (Z.$$typeof) {
          case ee:
            return M = M.get(
              Z.key === null ? U : Z.key
            ) || null, C(N, M, Z, ce);
          case se:
            return M = M.get(
              Z.key === null ? U : Z.key
            ) || null, j(N, M, Z, ce);
          case X:
            return Z = al(Z), H(
              M,
              N,
              U,
              Z,
              ce
            );
        }
        if (te(Z) || le(Z))
          return M = M.get(U) || null, B(N, M, Z, ce, null);
        if (typeof Z.then == "function")
          return H(
            M,
            N,
            U,
            ui(Z),
            ce
          );
        if (Z.$$typeof === $)
          return H(
            M,
            N,
            U,
            ri(N, Z),
            ce
          );
        fi(N, Z);
      }
      return null;
    }
    function ne(M, N, U, Z) {
      for (var ce = null, Re = null, pe = N, ve = N = 0, it = null; pe !== null && ve < U.length; ve++) {
        pe.index > ve ? (it = pe, pe = null) : it = pe.sibling;
        var Me = R(
          M,
          pe,
          U[ve],
          Z
        );
        if (Me === null) {
          pe === null && (pe = it);
          break;
        }
        e && pe && Me.alternate === null && t(M, pe), N = r(Me, N, ve), Re === null ? ce = Me : Re.sibling = Me, Re = Me, pe = it;
      }
      if (ve === U.length)
        return n(M, pe), _e && qn(M, ve), ce;
      if (pe === null) {
        for (; ve < U.length; ve++)
          pe = K(M, U[ve], Z), pe !== null && (N = r(
            pe,
            N,
            ve
          ), Re === null ? ce = pe : Re.sibling = pe, Re = pe);
        return _e && qn(M, ve), ce;
      }
      for (pe = a(pe); ve < U.length; ve++)
        it = H(
          pe,
          M,
          ve,
          U[ve],
          Z
        ), it !== null && (e && (Me = it.alternate, Me !== null && pe.delete(Me.key === null ? ve : Me.key)), N = r(
          it,
          N,
          ve
        ), Re === null ? ce = it : Re.sibling = it, Re = it);
      return e && pe.forEach(function(ja) {
        return t(M, ja);
      }), _e && qn(M, ve), ce;
    }
    function de(M, N, U, Z) {
      if (U == null) throw Error(s(151));
      for (var ce = null, Re = null, pe = N, ve = N = 0, it = null, Me = U.next(); pe !== null && !Me.done; ve++, Me = U.next()) {
        pe.index > ve ? (it = pe, pe = null) : it = pe.sibling;
        var ja = R(M, pe, Me.value, Z);
        if (ja === null) {
          pe === null && (pe = it);
          break;
        }
        e && pe && ja.alternate === null && t(M, pe), N = r(ja, N, ve), Re === null ? ce = ja : Re.sibling = ja, Re = ja, pe = it;
      }
      if (Me.done)
        return n(M, pe), _e && qn(M, ve), ce;
      if (pe === null) {
        for (; !Me.done; ve++, Me = U.next())
          Me = K(M, Me.value, Z), Me !== null && (N = r(Me, N, ve), Re === null ? ce = Me : Re.sibling = Me, Re = Me);
        return _e && qn(M, ve), ce;
      }
      for (pe = a(pe); !Me.done; ve++, Me = U.next())
        Me = H(pe, M, ve, Me.value, Z), Me !== null && (e && (it = Me.alternate, it !== null && pe.delete(
          it.key === null ? ve : it.key
        )), N = r(Me, N, ve), Re === null ? ce = Me : Re.sibling = Me, Re = Me);
      return e && pe.forEach(function(Tw) {
        return t(M, Tw);
      }), _e && qn(M, ve), ce;
    }
    function Ce(M, N, U, Z) {
      if (typeof U == "object" && U !== null && U.type === ie && U.key === null && U.props.ref === void 0 && (U = U.props.children), typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case ee:
            e: {
              for (var ce = U.key; N !== null; ) {
                if (N.key === ce) {
                  if (ce = U.type, ce === ie) {
                    if (N.tag === 7) {
                      n(
                        M,
                        N.sibling
                      ), Z = o(
                        N,
                        U.props.children
                      ), ga(Z, U), Z.return = M, M = Z;
                      break e;
                    }
                  } else if (N.elementType === ce || typeof ce == "object" && ce !== null && ce.$$typeof === X && al(ce) === N.type) {
                    n(
                      M,
                      N.sibling
                    ), Z = o(N, U.props), ga(Z, U), Z.return = M, M = Z;
                    break e;
                  }
                  n(M, N);
                  break;
                } else t(M, N);
                N = N.sibling;
              }
              U.type === ie ? (Z = Ja(
                U.props.children,
                M.mode,
                Z,
                U.key
              ), ga(Z, U), Z.return = M, M = Z) : (Z = ei(
                U.type,
                U.key,
                U.props,
                null,
                M.mode,
                Z
              ), ga(Z, U), Z.return = M, M = Z);
            }
            return f(M);
          case se:
            e: {
              for (ce = U.key; N !== null; ) {
                if (N.key === ce)
                  if (N.tag === 4 && N.stateNode.containerInfo === U.containerInfo && N.stateNode.implementation === U.implementation) {
                    n(
                      M,
                      N.sibling
                    ), Z = o(N, U.children || []), Z.return = M, M = Z;
                    break e;
                  } else {
                    n(M, N);
                    break;
                  }
                else t(M, N);
                N = N.sibling;
              }
              Z = Dc(U, M.mode, Z), Z.return = M, M = Z;
            }
            return f(M);
          case X:
            return U = al(U), Ce(
              M,
              N,
              U,
              Z
            );
        }
        if (te(U))
          return ne(
            M,
            N,
            U,
            Z
          );
        if (le(U)) {
          if (ce = le(U), typeof ce != "function") throw Error(s(150));
          return U = ce.call(U), de(
            M,
            N,
            U,
            Z
          );
        }
        if (typeof U.then == "function")
          return Ce(
            M,
            N,
            ui(U),
            Z
          );
        if (U.$$typeof === $)
          return Ce(
            M,
            N,
            ri(M, U),
            Z
          );
        fi(M, U);
      }
      return typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint" ? (U = "" + U, N !== null && N.tag === 6 ? (n(M, N.sibling), Z = o(N, U), Z.return = M, M = Z) : (n(M, N), Z = zc(U, M.mode, Z), Z.return = M, M = Z), f(M)) : n(M, N);
    }
    return function(M, N, U, Z) {
      try {
        Zo = 0;
        var ce = Ce(
          M,
          N,
          U,
          Z
        );
        return Yl = null, ce;
      } catch (pe) {
        if (pe === Vl || pe === si) throw pe;
        var Re = jt(29, pe, null, M.mode);
        return Re.lanes = Z, Re.return = M, Re;
      } finally {
      }
    };
  }
  var ol = ih(!0), sh = ih(!1), pa = !1;
  function qc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Gc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function va(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function ya(e, t, n) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Ue & 2) !== 0) {
      var o = a.pending;
      return o === null ? t.next = t : (t.next = o.next, o.next = t), a.pending = t, t = Wr(e), Qm(e, null, n), t;
    }
    return $r(e, a, t, n), Wr(e);
  }
  function Ko(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, Id(e, n);
    }
  }
  function Xc(e, t) {
    var n = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, n === a)) {
      var o = null, r = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var f = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          r === null ? o = r = f : r = r.next = f, n = n.next;
        } while (n !== null);
        r === null ? o = r = t : r = r.next = t;
      } else o = r = t;
      n = {
        baseState: a.baseState,
        firstBaseUpdate: o,
        lastBaseUpdate: r,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  var Qc = !1;
  function Po() {
    if (Qc) {
      var e = Bl;
      if (e !== null) throw e;
    }
  }
  function Io(e, t, n, a) {
    Qc = !1;
    var o = e.updateQueue;
    pa = !1;
    var r = o.firstBaseUpdate, f = o.lastBaseUpdate, v = o.shared.pending;
    if (v !== null) {
      o.shared.pending = null;
      var C = v, j = C.next;
      C.next = null, f === null ? r = j : f.next = j, f = C;
      var B = e.alternate;
      B !== null && (B = B.updateQueue, v = B.lastBaseUpdate, v !== f && (v === null ? B.firstBaseUpdate = j : v.next = j, B.lastBaseUpdate = C));
    }
    if (r !== null) {
      var K = o.baseState;
      f = 0, B = j = C = null, v = r;
      do {
        var R = v.lane & -536870913, H = R !== v.lane;
        if (H ? (Ae & R) === R : (a & R) === R) {
          R !== 0 && R === tl && (Qc = !0), B !== null && (B = B.next = {
            lane: 0,
            tag: v.tag,
            payload: v.payload,
            callback: null,
            next: null
          });
          e: {
            var ne = e, de = v;
            R = t;
            var Ce = n;
            switch (de.tag) {
              case 1:
                if (ne = de.payload, typeof ne == "function") {
                  K = ne.call(Ce, K, R);
                  break e;
                }
                K = ne;
                break e;
              case 3:
                ne.flags = ne.flags & -65537 | 128;
              case 0:
                if (ne = de.payload, R = typeof ne == "function" ? ne.call(Ce, K, R) : ne, R == null) break e;
                K = G({}, K, R);
                break e;
              case 2:
                pa = !0;
            }
          }
          R = v.callback, R !== null && (e.flags |= 64, H && (e.flags |= 8192), H = o.callbacks, H === null ? o.callbacks = [R] : H.push(R));
        } else
          H = {
            lane: R,
            tag: v.tag,
            payload: v.payload,
            callback: v.callback,
            next: null
          }, B === null ? (j = B = H, C = K) : B = B.next = H, f |= R;
        if (v = v.next, v === null) {
          if (v = o.shared.pending, v === null)
            break;
          H = v, v = H.next, H.next = null, o.lastBaseUpdate = H, o.shared.pending = null;
        }
      } while (!0);
      B === null && (C = K), o.baseState = C, o.firstBaseUpdate = j, o.lastBaseUpdate = B, r === null && (o.shared.lanes = 0), Ea |= f, e.lanes = f, e.memoizedState = K;
    }
  }
  function ch(e, t) {
    if (typeof e != "function")
      throw Error(s(191, e));
    e.call(t);
  }
  function uh(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        ch(n[e], t);
  }
  var ba = Dt(null), di = Dt(0);
  function fh(e, t) {
    e = In, He(di, e), He(ba, t), In = e | t.baseLanes;
  }
  function Zc() {
    He(di, In), He(ba, ba.current);
  }
  function Kc() {
    In = di.current, nt(ba), nt(di);
  }
  var bt = Dt(null), Et = null;
  function xa(e) {
    var t = e.alternate;
    He(xt, xt.current & 1), He(bt, e), Et === null && (t === null || ba.current !== null || t.memoizedState !== null) && (Et = e);
  }
  function Pc(e) {
    He(xt, xt.current), He(bt, e), Et === null && (Et = e);
  }
  function dh(e) {
    e.tag === 22 ? (He(xt, xt.current), He(bt, e), Et === null && (Et = e)) : wa();
  }
  function wa() {
    He(xt, xt.current), He(bt, bt.current);
  }
  function Qt(e) {
    nt(bt), Et === e && (Et = null), nt(xt);
  }
  var xt = Dt(0);
  function Jo(e, t) {
    He(bt, bt.current), He(xt, t);
  }
  function Ic(e) {
    nt(xt), nt(bt), Et === e && (Et = null);
  }
  function mi(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || yf(n) || bf(n)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var Qn = 0, Se = null, Ge = null, ot = null, hi = !1, ql = !1, rl = !1, gi = 0, Fo = 0, Gl = null, Px = 0;
  function We() {
    throw Error(s(321));
  }
  function Jc(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!Xt(e[n], t[n])) return !1;
    return !0;
  }
  function Fc(e, t, n, a, o, r) {
    return Qn = r, Se = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, W.H = e === null || e.memoizedState === null ? Ih : Jh, rl = !1, r = n(a, o), rl = !1, ql && (r = hh(
      t,
      n,
      a,
      o
    )), mh(e), r;
  }
  function mh(e) {
    W.H = Si;
    var t = Ge !== null && Ge.next !== null;
    if (Qn = 0, ot = Ge = Se = null, hi = !1, Fo = 0, Gl = null, t) throw Error(s(300));
    e === null || rt || (e = e.dependencies, e !== null && oi(e) && (rt = !0));
  }
  function hh(e, t, n, a) {
    Se = e;
    var o = 0;
    do {
      if (ql && (Gl = null), Fo = 0, ql = !1, 25 <= o) throw Error(s(301));
      if (o += 1, ot = Ge = null, e.updateQueue != null) {
        var r = e.updateQueue;
        r.lastEffect = null, r.events = null, r.stores = null, r.memoCache != null && (r.memoCache.index = 0);
      }
      W.H = n1, r = t(n, a);
    } while (ql);
    return r;
  }
  function Ix() {
    var e = W.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? $o(t) : t, e = e.useState()[0], (Ge !== null ? Ge.memoizedState : null) !== e && (Se.flags |= 1024), t;
  }
  function $c() {
    var e = gi !== 0;
    return gi = 0, e;
  }
  function Wc(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function eu(e) {
    if (hi) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      hi = !1;
    }
    Qn = 0, ot = Ge = Se = null, ql = !1, Fo = gi = 0, Gl = null;
  }
  function Tt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return ot === null ? Se.memoizedState = ot = e : ot = ot.next = e, ot;
  }
  function at() {
    if (Ge === null) {
      var e = Se.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ge.next;
    var t = ot === null ? Se.memoizedState : ot.next;
    if (t !== null)
      ot = t, Ge = e;
    else {
      if (e === null)
        throw Se.alternate === null ? Error(s(467)) : Error(s(310));
      Ge = e, e = {
        memoizedState: Ge.memoizedState,
        baseState: Ge.baseState,
        baseQueue: Ge.baseQueue,
        queue: Ge.queue,
        next: null
      }, ot === null ? Se.memoizedState = ot = e : ot = ot.next = e;
    }
    return ot;
  }
  function pi() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function $o(e) {
    var t = Fo;
    return Fo += 1, Gl === null && (Gl = []), e = lh(Gl, e, t), t = Se, (ot === null ? t.memoizedState : ot.next) === null && (t = t.alternate, W.H = t === null || t.memoizedState === null ? Ih : Jh), e;
  }
  function vi(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return $o(e);
      if (e.$$typeof === Q) return;
      if (e.$$typeof === $) return yt(e);
    }
    throw Error(s(438, String(e)));
  }
  function tu(e) {
    var t = null, n = Se.updateQueue;
    if (n !== null && (t = n.memoCache), t == null) {
      var a = Se.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(o) {
          return o.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = pi(), Se.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), a = 0; a < e; a++)
        n[a] = Xe;
    return t.index++, n;
  }
  function Zn(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function yi(e) {
    var t = at();
    return nu(t, Ge, e);
  }
  function nu(e, t, n) {
    var a = e.queue;
    if (a === null) throw Error(s(311));
    a.lastRenderedReducer = n;
    var o = e.baseQueue, r = a.pending;
    if (r !== null) {
      if (o !== null) {
        var f = o.next;
        o.next = r.next, r.next = f;
      }
      t.baseQueue = o = r, a.pending = null;
    }
    if (r = e.baseState, o === null) e.memoizedState = r;
    else {
      t = o.next;
      var v = f = null, C = null, j = t, B = !1;
      do {
        var K = j.lane & -536870913;
        if (K !== j.lane ? (Ae & K) === K : (Qn & K) === K) {
          var R = j.revertLane;
          if (R === 0)
            C !== null && (C = C.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: j.action,
              hasEagerState: j.hasEagerState,
              eagerState: j.eagerState,
              next: null
            }), K === tl && (B = !0);
          else if ((Qn & R) === R) {
            j = j.next, R === tl && (B = !0);
            continue;
          } else
            K = {
              lane: 0,
              revertLane: j.revertLane,
              gesture: null,
              action: j.action,
              hasEagerState: j.hasEagerState,
              eagerState: j.eagerState,
              next: null
            }, C === null ? (v = C = K, f = r) : C = C.next = K, Se.lanes |= R, Ea |= R;
          K = j.action, rl && n(r, K), r = j.hasEagerState ? j.eagerState : n(r, K);
        } else
          R = {
            lane: K,
            revertLane: j.revertLane,
            gesture: j.gesture,
            action: j.action,
            hasEagerState: j.hasEagerState,
            eagerState: j.eagerState,
            next: null
          }, C === null ? (v = C = R, f = r) : C = C.next = R, Se.lanes |= K, Ea |= K;
        j = j.next;
      } while (j !== null && j !== t);
      if (C === null ? f = r : C.next = v, !Xt(r, e.memoizedState) && (rt = !0, B && (n = Bl, n !== null)))
        throw n;
      e.memoizedState = r, e.baseState = f, e.baseQueue = C, a.lastRenderedState = r;
    }
    return o === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function au(e) {
    var t = at(), n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var a = n.dispatch, o = n.pending, r = t.memoizedState;
    if (o !== null) {
      n.pending = null;
      var f = o = o.next;
      do
        r = e(r, f.action), f = f.next;
      while (f !== o);
      Xt(r, t.memoizedState) || (rt = !0), t.memoizedState = r, t.baseQueue === null && (t.baseState = r), n.lastRenderedState = r;
    }
    return [r, a];
  }
  function gh(e, t, n) {
    var a = Se, o = at(), r = _e;
    if (r) {
      if (n === void 0) throw Error(s(407));
      n = n();
    } else n = t();
    var f = !Xt(
      (Ge || o).memoizedState,
      n
    );
    if (f && (o.memoizedState = n, rt = !0), o = o.queue, ru(yh.bind(null, a, o, e), [
      e
    ]), e = o.getSnapshot !== t || f || ot !== null && (ot.memoizedState.tag & 1) !== 0, Xl(
      e ? 9 : 8,
      { destroy: void 0 },
      vh.bind(null, a, o, n, t),
      null
    ), e) {
      if (a.flags |= 2048, Qe === null) throw Error(s(349));
      r || (Qn & 127) !== 0 || ph(a, t, n);
    }
    return n;
  }
  function ph(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Se.updateQueue, t === null ? (t = pi(), Se.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function vh(e, t, n, a) {
    t.value = n, t.getSnapshot = a, bh(t) && xh(e);
  }
  function yh(e, t, n) {
    return n(function() {
      bh(t) && xh(e);
    });
  }
  function bh(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Xt(e, n);
    } catch {
      return !0;
    }
  }
  function xh(e) {
    var t = Ia(e, 2);
    t !== null && Lt(t, e, 2);
  }
  function lu(e) {
    var t = Tt();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), rl) {
        sa(!0);
        try {
          n();
        } finally {
          sa(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Zn,
      lastRenderedState: e
    }, t;
  }
  function wh(e, t, n, a) {
    return e.baseState = n, nu(
      e,
      Ge,
      typeof a == "function" ? a : Zn
    );
  }
  function Jx(e, t, n, a, o) {
    if (wi(e)) throw Error(s(485));
    if (e = t.action, e !== null) {
      var r = {
        payload: o,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(f) {
          r.listeners.push(f);
        }
      };
      W.T !== null ? n(!0) : r.isTransition = !1, a(r), n = t.pending, n === null ? (r.next = t.pending = r, Sh(t, r)) : (r.next = n.next, t.pending = n.next = r);
    }
  }
  function Sh(e, t) {
    var n = t.action, a = t.payload, o = e.state;
    if (t.isTransition) {
      var r = W.T, f = {};
      f.types = r !== null ? r.types : null, W.T = f;
      try {
        var v = n(o, a), C = W.S;
        C !== null && C(f, v), Ch(e, t, v);
      } catch (j) {
        ou(e, t, j);
      } finally {
        r !== null && f.types !== null && (r.types = f.types), W.T = r;
      }
    } else
      try {
        r = n(o, a), Ch(e, t, r);
      } catch (j) {
        ou(e, t, j);
      }
  }
  function Ch(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(a) {
        _h(e, t, a);
      },
      function(a) {
        return ou(e, t, a);
      }
    ) : _h(e, t, n);
  }
  function _h(e, t, n) {
    t.status = "fulfilled", t.value = n, Eh(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Sh(e, n)));
  }
  function ou(e, t, n) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = n, Eh(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function Eh(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Nh(e, t) {
    return t;
  }
  function Th(e, t) {
    if (_e) {
      var n = Qe.formState;
      if (n !== null) {
        e: {
          var a = Se;
          if (_e) {
            if (Ze) {
              t: {
                for (var o = Ze, r = ln; o.nodeType !== 8; ) {
                  if (!r) {
                    o = null;
                    break t;
                  }
                  if (o = rn(
                    o.nextSibling
                  ), o === null) {
                    o = null;
                    break t;
                  }
                }
                r = o.data, o = r === "F!" || r === "F" ? o : null;
              }
              if (o) {
                Ze = rn(
                  o.nextSibling
                ), a = o.data === "F!";
                break e;
              }
            }
            ma(a);
          }
          a = !1;
        }
        a && (t = n[0]);
      }
    }
    return n = Tt(), n.memoizedState = n.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Nh,
      lastRenderedState: t
    }, n.queue = a, n = Zh.bind(
      null,
      Se,
      a
    ), a.dispatch = n, a = lu(!1), r = fu.bind(
      null,
      Se,
      !1,
      a.queue
    ), a = Tt(), o = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = o, n = Jx.bind(
      null,
      Se,
      o,
      r,
      n
    ), o.dispatch = n, a.memoizedState = e, [t, n, !1];
  }
  function Oh(e) {
    var t = at();
    return Ah(t, Ge, e);
  }
  function Ah(e, t, n) {
    if (t = nu(
      e,
      t,
      Nh
    )[0], e = yi(Zn)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = $o(t);
      } catch (f) {
        throw f === Vl ? si : f;
      }
    else a = t;
    t = at();
    var o = t.queue, r = o.dispatch;
    return n !== t.memoizedState && (Se.flags |= 2048, Xl(
      9,
      { destroy: void 0 },
      Fx.bind(null, o, n),
      null
    )), [a, r, e];
  }
  function Fx(e, t) {
    e.action = t;
  }
  function Rh(e) {
    var t = at(), n = Ge;
    if (n !== null)
      return Ah(t, n, e);
    at(), t = t.memoizedState, n = at();
    var a = n.queue.dispatch;
    return n.memoizedState = e, [t, a, !1];
  }
  function Xl(e, t, n, a) {
    return e = { tag: e, create: n, deps: a, inst: t, next: null }, t = Se.updateQueue, t === null && (t = pi(), Se.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (a = n.next, n.next = e, e.next = a, t.lastEffect = e), e;
  }
  function zh() {
    return at().memoizedState;
  }
  function bi(e, t, n, a) {
    var o = Tt();
    Se.flags |= e, o.memoizedState = Xl(
      1 | t,
      { destroy: void 0 },
      n,
      a === void 0 ? null : a
    );
  }
  function xi(e, t, n, a) {
    var o = at();
    a = a === void 0 ? null : a;
    var r = o.memoizedState.inst;
    Ge !== null && a !== null && Jc(a, Ge.memoizedState.deps) ? o.memoizedState = Xl(t, r, n, a) : (Se.flags |= e, o.memoizedState = Xl(
      1 | t,
      r,
      n,
      a
    ));
  }
  function Dh(e, t) {
    bi(8390656, 8, e, t);
  }
  function ru(e, t) {
    xi(2048, 8, e, t);
  }
  function $x(e) {
    Se.flags |= 4;
    var t = Se.updateQueue;
    if (t === null)
      t = pi(), Se.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function Mh(e) {
    var t = at().memoizedState;
    return $x({ ref: t, nextImpl: e }), function() {
      if ((Ue & 2) !== 0) throw Error(s(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function jh(e, t) {
    return xi(4, 2, e, t);
  }
  function kh(e, t) {
    return xi(4, 4, e, t);
  }
  function Uh(e, t) {
    if (typeof t == "function") {
      e = e();
      var n = t(e);
      return function() {
        typeof n == "function" ? n() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function Hh(e, t, n) {
    n = n != null ? n.concat([e]) : null, xi(4, 4, Uh.bind(null, t, e), n);
  }
  function iu() {
  }
  function Lh(e, t) {
    var n = at();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    return t !== null && Jc(t, a[1]) ? a[0] : (n.memoizedState = [e, t], e);
  }
  function Bh(e, t) {
    var n = at();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    if (t !== null && Jc(t, a[1]))
      return a[0];
    if (a = e(), rl) {
      sa(!0);
      try {
        e();
      } finally {
        sa(!1);
      }
    }
    return n.memoizedState = [a, t], a;
  }
  function su(e, t, n) {
    return n === void 0 || (Qn & 1073741824) !== 0 && (Ae & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = I0(), Se.lanes |= e, Ea |= e, n);
  }
  function Vh(e, t, n, a) {
    return Xt(n, t) ? n : ba.current !== null ? (e = su(e, n, a), Xt(e, t) || (rt = !0), e) : (Qn & 106) === 0 || (Qn & 1073741824) !== 0 && (Ae & 261930) === 0 ? (rt = !0, e.memoizedState = n) : (e = I0(), Se.lanes |= e, Ea |= e, t);
  }
  function Yh(e, t, n, a, o) {
    var r = oe.p;
    oe.p = r !== 0 && 8 > r ? r : 8;
    var f = W.T, v = {};
    v.types = f !== null ? f.types : null, W.T = v, fu(e, !1, t, n);
    try {
      var C = o(), j = W.S;
      if (j !== null && j(v, C), C !== null && typeof C == "object" && typeof C.then == "function") {
        var B = Kx(
          C,
          a
        );
        Wo(
          e,
          t,
          B,
          It(e)
        );
      } else
        Wo(
          e,
          t,
          a,
          It(e)
        );
    } catch (K) {
      Wo(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: K },
        It()
      );
    } finally {
      oe.p = r, f !== null && v.types !== null && (f.types = v.types), W.T = f;
    }
  }
  function Wx() {
  }
  function cu(e, t, n, a) {
    if (e.tag !== 5) throw Error(s(476));
    var o = qh(e).queue;
    Yh(
      e,
      o,
      t,
      ye,
      n === null ? Wx : function() {
        return Gh(e), n(a);
      }
    );
  }
  function qh(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ye,
      baseState: ye,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Zn,
        lastRenderedState: ye
      },
      next: null
    };
    var n = {};
    return t.next = {
      memoizedState: n,
      baseState: n,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Zn,
        lastRenderedState: n
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Gh(e) {
    var t = qh(e);
    t.next === null && (t = e.alternate.memoizedState), Wo(
      e,
      t.next.queue,
      {},
      It()
    );
  }
  function uu() {
    return yt(co);
  }
  function Xh() {
    return at().memoizedState;
  }
  function Qh() {
    return at().memoizedState;
  }
  function e1(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = It();
          e = va(n);
          var a = ya(t, e, n);
          a !== null && (Lt(a, t, n), Ko(a, t, n)), t = { cache: Lc() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function t1(e, t, n) {
    var a = It();
    n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, wi(e) ? Kh(t, n) : (n = Ac(e, t, n, a), n !== null && (Lt(n, e, a), Ph(n, t, a)));
  }
  function Zh(e, t, n) {
    var a = It();
    Wo(e, t, n, a);
  }
  function Wo(e, t, n, a) {
    var o = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (wi(e)) Kh(t, o);
    else {
      var r = e.alternate;
      if (e.lanes === 0 && (r === null || r.lanes === 0) && (r = t.lastRenderedReducer, r !== null))
        try {
          var f = t.lastRenderedState, v = r(f, n);
          if (o.hasEagerState = !0, o.eagerState = v, Xt(v, f))
            return $r(e, t, o, 0), Qe === null && Fr(), !1;
        } catch {
        } finally {
        }
      if (n = Ac(e, t, o, a), n !== null)
        return Lt(n, e, a), Ph(n, t, a), !0;
    }
    return !1;
  }
  function fu(e, t, n, a) {
    if (a = {
      lane: 2,
      revertLane: tf(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, wi(e)) {
      if (t) throw Error(s(479));
    } else
      t = Ac(
        e,
        n,
        a,
        2
      ), t !== null && Lt(t, e, 2);
  }
  function wi(e) {
    var t = e.alternate;
    return e === Se || t !== null && t === Se;
  }
  function Kh(e, t) {
    ql = hi = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Ph(e, t, n) {
    if ((n & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, Id(e, n);
    }
  }
  var Si = {
    readContext: yt,
    use: vi,
    useCallback: We,
    useContext: We,
    useEffect: We,
    useImperativeHandle: We,
    useLayoutEffect: We,
    useInsertionEffect: We,
    useMemo: We,
    useReducer: We,
    useRef: We,
    useState: We,
    useDebugValue: We,
    useDeferredValue: We,
    useTransition: We,
    useSyncExternalStore: We,
    useId: We,
    useHostTransitionStatus: We,
    useFormState: We,
    useActionState: We,
    useOptimistic: We,
    useMemoCache: We,
    useCacheRefresh: We,
    useEffectEvent: We
  }, Ih = {
    readContext: yt,
    use: vi,
    useCallback: function(e, t) {
      return Tt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: yt,
    useEffect: Dh,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, bi(
        4194308,
        4,
        Uh.bind(null, t, e),
        n
      );
    },
    useLayoutEffect: function(e, t) {
      return bi(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      bi(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var n = Tt();
      t = t === void 0 ? null : t;
      var a = e();
      if (rl) {
        sa(!0);
        try {
          e();
        } finally {
          sa(!1);
        }
      }
      return n.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, n) {
      var a = Tt();
      if (n !== void 0) {
        var o = n(t);
        if (rl) {
          sa(!0);
          try {
            n(t);
          } finally {
            sa(!1);
          }
        }
      } else o = t;
      return a.memoizedState = a.baseState = o, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: o
      }, a.queue = e, e = e.dispatch = t1.bind(
        null,
        Se,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = Tt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = lu(e);
      var t = e.queue, n = Zh.bind(null, Se, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: iu,
    useDeferredValue: function(e, t) {
      var n = Tt();
      return su(n, e, t);
    },
    useTransition: function() {
      var e = lu(!1);
      return e = Yh.bind(
        null,
        Se,
        e.queue,
        !0,
        !1
      ), Tt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var a = Se, o = Tt();
      if (_e) {
        if (n === void 0)
          throw Error(s(407));
        n = n();
      } else {
        if (n = t(), Qe === null)
          throw Error(s(349));
        (Ae & 127) !== 0 || ph(a, t, n);
      }
      o.memoizedState = n;
      var r = { value: n, getSnapshot: t };
      return o.queue = r, Dh(yh.bind(null, a, r, e), [
        e
      ]), a.flags |= 2048, Xl(
        9,
        { destroy: void 0 },
        vh.bind(
          null,
          a,
          r,
          n,
          t
        ),
        null
      ), n;
    },
    useId: function() {
      var e = Tt(), t = Qe.identifierPrefix;
      if (_e) {
        var n = xn, a = bn;
        n = (a & ~(1 << 32 - qt(a) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = gi++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = Px++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: uu,
    useFormState: Th,
    useActionState: Th,
    useOptimistic: function(e) {
      var t = Tt();
      t.memoizedState = t.baseState = e;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = n, t = fu.bind(
        null,
        Se,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: tu,
    useCacheRefresh: function() {
      return Tt().memoizedState = e1.bind(
        null,
        Se
      );
    },
    useEffectEvent: function(e) {
      var t = Tt(), n = { impl: e };
      return t.memoizedState = n, function() {
        if ((Ue & 2) !== 0)
          throw Error(s(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, Jh = {
    readContext: yt,
    use: vi,
    useCallback: Lh,
    useContext: yt,
    useEffect: ru,
    useImperativeHandle: Hh,
    useInsertionEffect: jh,
    useLayoutEffect: kh,
    useMemo: Bh,
    useReducer: yi,
    useRef: zh,
    useState: function() {
      return yi(Zn);
    },
    useDebugValue: iu,
    useDeferredValue: function(e, t) {
      var n = at();
      return Vh(
        n,
        Ge.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = yi(Zn)[0], t = at().memoizedState;
      return [
        typeof e == "boolean" ? e : $o(e),
        t
      ];
    },
    useSyncExternalStore: gh,
    useId: Xh,
    useHostTransitionStatus: uu,
    useFormState: Oh,
    useActionState: Oh,
    useOptimistic: function(e, t) {
      var n = at();
      return wh(n, Ge, e, t);
    },
    useMemoCache: tu,
    useCacheRefresh: Qh,
    useEffectEvent: Mh
  }, n1 = {
    readContext: yt,
    use: vi,
    useCallback: Lh,
    useContext: yt,
    useEffect: ru,
    useImperativeHandle: Hh,
    useInsertionEffect: jh,
    useLayoutEffect: kh,
    useMemo: Bh,
    useReducer: au,
    useRef: zh,
    useState: function() {
      return au(Zn);
    },
    useDebugValue: iu,
    useDeferredValue: function(e, t) {
      var n = at();
      return Ge === null ? su(n, e, t) : Vh(
        n,
        Ge.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = au(Zn)[0], t = at().memoizedState;
      return [
        typeof e == "boolean" ? e : $o(e),
        t
      ];
    },
    useSyncExternalStore: gh,
    useId: Xh,
    useHostTransitionStatus: uu,
    useFormState: Rh,
    useActionState: Rh,
    useOptimistic: function(e, t) {
      var n = at();
      return Ge !== null ? wh(n, Ge, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: tu,
    useCacheRefresh: Qh,
    useEffectEvent: Mh
  };
  function du(e, t, n, a) {
    t = e.memoizedState, n = n(a, t), n = n == null ? t : G({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var mu = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var a = It(), o = va(a);
      o.payload = t, n != null && (o.callback = n), t = ya(e, o, a), t !== null && (Lt(t, e, a), Ko(t, e, a));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var a = It(), o = va(a);
      o.tag = 1, o.payload = t, n != null && (o.callback = n), t = ya(e, o, a), t !== null && (Lt(t, e, a), Ko(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = It(), a = va(n);
      a.tag = 2, t != null && (a.callback = t), t = ya(e, a, n), t !== null && (Lt(t, e, n), Ko(t, e, n));
    }
  };
  function Fh(e, t, n, a, o, r, f) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, r, f) : t.prototype && t.prototype.isPureReactComponent ? !Bo(n, a) || !Bo(o, r) : !0;
  }
  function $h(e, t, n, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, a), t.state !== e && mu.enqueueReplaceState(t, t.state, null);
  }
  function il(e, t) {
    var n = t;
    if ("ref" in t) {
      n = {};
      for (var a in t)
        a !== "ref" && (n[a] = t[a]);
    }
    if (e = e.defaultProps) {
      n === t && (n = G({}, n));
      for (var o in e)
        n[o] === void 0 && (n[o] = e[o]);
    }
    return n;
  }
  function Wh(e) {
    Jr(e);
  }
  function e0(e) {
    console.error(e);
  }
  function t0(e) {
    Jr(e);
  }
  function Ci(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function n0(e, t, n) {
    try {
      var a = e.onCaughtError;
      a(n.value, {
        componentStack: n.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (o) {
      setTimeout(function() {
        throw o;
      });
    }
  }
  function hu(e, t, n) {
    return n = va(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      Ci(e, t);
    }, n;
  }
  function a0(e) {
    return e = va(e), e.tag = 3, e;
  }
  function l0(e, t, n, a) {
    var o = n.type.getDerivedStateFromError;
    if (typeof o == "function") {
      var r = a.value;
      e.payload = function() {
        return o(r);
      }, e.callback = function() {
        n0(t, n, a);
      };
    }
    var f = n.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (e.callback = function() {
      n0(t, n, a), typeof o != "function" && (Na === null ? Na = /* @__PURE__ */ new Set([this]) : Na.add(this));
      var v = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: v !== null ? v : ""
      });
    });
  }
  function a1(e, t, n, a, o) {
    if (n.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = n.alternate, t !== null && Wa(
        t,
        n,
        o,
        !0
      ), n = bt.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return Et === null ? Xi() : n.alternate === null && et === 0 && (et = 3), n.flags &= -257, n.flags |= 65536, n.lanes = o, a === ci ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), $u(e, a, o)), !1;
          case 22:
            return n.flags |= 65536, a === ci ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : n.add(a)), $u(e, a, o)), !1;
        }
        throw Error(s(435, n.tag));
      }
      return $u(e, a, o), Xi(), !1;
    }
    if (_e)
      return t = bt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = o, a !== jc && (e = Error(s(422), { cause: a }), qo(tn(e, n)))) : (a !== jc && (t = Error(s(423), {
        cause: a
      }), qo(
        tn(t, n)
      )), e = e.current.alternate, e.flags |= 65536, o &= -o, e.lanes |= o, a = tn(a, n), o = hu(
        e.stateNode,
        a,
        o
      ), Xc(e, o), et !== 4 && (et = 2)), !1;
    var r = Error(s(520), { cause: a });
    if (r = tn(r, n), ir === null ? ir = [r] : ir.push(r), et !== 4 && (et = 2), t === null) return !0;
    a = tn(a, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = o & -o, n.lanes |= e, e = hu(n.stateNode, a, e), Xc(n, e), !1;
        case 1:
          if (t = n.type, r = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || r !== null && typeof r.componentDidCatch == "function" && (Na === null || !Na.has(r))))
            return n.flags |= 65536, o &= -o, n.lanes |= o, o = a0(o), l0(
              o,
              e,
              n,
              a
            ), Xc(n, o), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var gu = Error(s(461)), rt = !1;
  function ct(e, t, n, a) {
    t.child = e === null ? sh(t, null, n, a) : ol(
      t,
      e.child,
      n,
      a
    );
  }
  function o0(e, t, n, a, o) {
    n = n.render;
    var r = t.ref;
    if ("ref" in a) {
      var f = {};
      for (var v in a)
        v !== "ref" && (f[v] = a[v]);
    } else f = a;
    return el(t), a = Fc(
      e,
      t,
      n,
      f,
      r,
      o
    ), v = $c(), e !== null && !rt ? (Wc(e, t, o), Kn(e, t, o)) : (_e && v && ni(t), t.flags |= 1, ct(e, t, a, o), t.child);
  }
  function r0(e, t, n, a, o) {
    if (e === null) {
      var r = n.type;
      return typeof r == "function" && !Rc(r) && r.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = r, i0(
        e,
        t,
        r,
        a,
        o
      )) : (e = ei(
        n.type,
        null,
        a,
        t,
        t.mode,
        o
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (r = e.child, !Cu(e, o)) {
      var f = r.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Bo, n(f, a) && e.ref === t.ref)
        return Kn(e, t, o);
    }
    return t.flags |= 1, e = Yn(r, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function i0(e, t, n, a, o) {
    if (e !== null) {
      var r = e.memoizedProps;
      if (Bo(r, a) && e.ref === t.ref)
        if (rt = !1, t.pendingProps = a = r, Cu(e, o))
          (e.flags & 131072) !== 0 && (rt = !0);
        else
          return t.lanes = e.lanes, Kn(e, t, o);
    }
    return pu(
      e,
      t,
      n,
      a,
      o
    );
  }
  function s0(e, t, n, a) {
    var o = a.children, r = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (r = r !== null ? r.baseLanes | n : n, e !== null) {
          for (a = t.child = e.child, o = 0; a !== null; )
            o = o | a.lanes | a.childLanes, a = a.sibling;
          a = o & ~r;
        } else a = 0, t.child = null;
        return c0(
          e,
          t,
          r,
          n,
          a
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && ii(
          t,
          r !== null ? r.cachePool : null
        ), r !== null ? fh(t, r) : Zc(), dh(t);
      else
        return a = t.lanes = 536870912, c0(
          e,
          t,
          r !== null ? r.baseLanes | n : n,
          n,
          a
        );
    } else
      r !== null ? (ii(t, r.cachePool), fh(t, r), wa(), t.memoizedState = null) : (e !== null && ii(t, null), Zc(), wa());
    return ct(e, t, o, n), t.child;
  }
  function er(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function c0(e, t, n, a, o) {
    var r = Vc();
    return r = r === null ? null : { parent: lt._currentValue, pool: r }, t.memoizedState = {
      baseLanes: n,
      cachePool: r
    }, e !== null && ii(t, null), Zc(), dh(t), e !== null && Wa(e, t, a, !0), t.childLanes = o, null;
  }
  function _i(e, t) {
    return t = Ei(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function u0(e, t, n) {
    return ol(t, e.child, null, n), e = _i(t, t.pendingProps), e.flags |= 2, Qt(t), t.memoizedState = null, e;
  }
  function l1(e, t, n) {
    var a = t.pendingProps, o = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (_e) {
        if (a.mode === "hidden")
          return e = _i(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, er(null, e);
        if (Pc(t), (e = Ze) ? (e = Ug(
          e,
          ln
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: fa !== null ? { id: bn, overflow: xn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Km(e), n.return = t, t.child = n, mt = t, Ze = null)) : e = null, e === null) throw ma(t);
        return t.lanes = 536870912, null;
      }
      return _i(t, a);
    }
    var r = e.memoizedState;
    if (r !== null) {
      var f = r.dehydrated;
      if (Pc(t), o)
        if (t.flags & 256)
          t.flags &= -257, t = u0(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(s(558));
      else if (rt || Wa(e, t, n, !1), o = (n & e.childLanes) !== 0, rt || o) {
        if (ba.current === null) {
          if (a = Qe, a !== null && (f = Jd(a, n), f !== 0 && f !== r.retryLane))
            throw r.retryLane = f, Ia(e, f), Lt(a, e, f), gu;
          Xi();
        }
        t = u0(
          e,
          t,
          n
        );
      } else
        e = r.treeContext, Ze = rn(f.nextSibling), mt = t, _e = !0, da = null, ln = !1, e !== null && Jm(t, e), t = _i(t, a), t.flags |= 134221824;
      return t;
    }
    return e = Yn(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Ql(e, t) {
    var n = t.ref;
    if (n === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(s(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function pu(e, t, n, a, o) {
    return el(t), n = Fc(
      e,
      t,
      n,
      a,
      void 0,
      o
    ), a = $c(), e !== null && !rt ? (Wc(e, t, o), Kn(e, t, o)) : (_e && a && ni(t), t.flags |= 1, ct(e, t, n, o), t.child);
  }
  function f0(e, t, n, a, o, r) {
    return el(t), t.updateQueue = null, n = hh(
      t,
      a,
      n,
      o
    ), mh(e), a = $c(), e !== null && !rt ? (Wc(e, t, r), Kn(e, t, r)) : (_e && a && ni(t), t.flags |= 1, ct(e, t, n, r), t.child);
  }
  function d0(e, t, n, a, o) {
    if (el(t), t.stateNode === null) {
      var r = kl, f = n.contextType;
      typeof f == "object" && f !== null && (r = yt(f)), r = new n(a, r), t.memoizedState = r.state !== null && r.state !== void 0 ? r.state : null, r.updater = mu, t.stateNode = r, r._reactInternals = t, r = t.stateNode, r.props = a, r.state = t.memoizedState, r.refs = {}, qc(t), f = n.contextType, r.context = typeof f == "object" && f !== null ? yt(f) : kl, r.state = t.memoizedState, f = n.getDerivedStateFromProps, typeof f == "function" && (du(
        t,
        n,
        f,
        a
      ), r.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof r.getSnapshotBeforeUpdate == "function" || typeof r.UNSAFE_componentWillMount != "function" && typeof r.componentWillMount != "function" || (f = r.state, typeof r.componentWillMount == "function" && r.componentWillMount(), typeof r.UNSAFE_componentWillMount == "function" && r.UNSAFE_componentWillMount(), f !== r.state && mu.enqueueReplaceState(r, r.state, null), Io(t, a, r, o), Po(), r.state = t.memoizedState), typeof r.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      r = t.stateNode;
      var v = t.memoizedProps, C = il(n, v);
      r.props = C;
      var j = r.context, B = n.contextType;
      f = kl, typeof B == "object" && B !== null && (f = yt(B));
      var K = n.getDerivedStateFromProps;
      B = typeof K == "function" || typeof r.getSnapshotBeforeUpdate == "function", v = t.pendingProps !== v, B || typeof r.UNSAFE_componentWillReceiveProps != "function" && typeof r.componentWillReceiveProps != "function" || (v || j !== f) && $h(
        t,
        r,
        a,
        f
      ), pa = !1;
      var R = t.memoizedState;
      r.state = R, Io(t, a, r, o), Po(), j = t.memoizedState, v || R !== j || pa ? (typeof K == "function" && (du(
        t,
        n,
        K,
        a
      ), j = t.memoizedState), (C = pa || Fh(
        t,
        n,
        C,
        a,
        R,
        j,
        f
      )) ? (B || typeof r.UNSAFE_componentWillMount != "function" && typeof r.componentWillMount != "function" || (typeof r.componentWillMount == "function" && r.componentWillMount(), typeof r.UNSAFE_componentWillMount == "function" && r.UNSAFE_componentWillMount()), typeof r.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof r.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = j), r.props = a, r.state = j, r.context = f, a = C) : (typeof r.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      r = t.stateNode, Gc(e, t), f = t.memoizedProps, B = il(n, f), r.props = B, K = t.pendingProps, R = r.context, j = n.contextType, C = kl, typeof j == "object" && j !== null && (C = yt(j)), v = n.getDerivedStateFromProps, (j = typeof v == "function" || typeof r.getSnapshotBeforeUpdate == "function") || typeof r.UNSAFE_componentWillReceiveProps != "function" && typeof r.componentWillReceiveProps != "function" || (f !== K || R !== C) && $h(
        t,
        r,
        a,
        C
      ), pa = !1, R = t.memoizedState, r.state = R, Io(t, a, r, o), Po();
      var H = t.memoizedState;
      f !== K || R !== H || pa || e !== null && e.dependencies !== null && oi(e.dependencies) ? (typeof v == "function" && (du(
        t,
        n,
        v,
        a
      ), H = t.memoizedState), (B = pa || Fh(
        t,
        n,
        B,
        a,
        R,
        H,
        C
      ) || e !== null && e.dependencies !== null && oi(e.dependencies)) ? (j || typeof r.UNSAFE_componentWillUpdate != "function" && typeof r.componentWillUpdate != "function" || (typeof r.componentWillUpdate == "function" && r.componentWillUpdate(a, H, C), typeof r.UNSAFE_componentWillUpdate == "function" && r.UNSAFE_componentWillUpdate(
        a,
        H,
        C
      )), typeof r.componentDidUpdate == "function" && (t.flags |= 4), typeof r.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof r.componentDidUpdate != "function" || f === e.memoizedProps && R === e.memoizedState || (t.flags |= 4), typeof r.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && R === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = H), r.props = a, r.state = H, r.context = C, a = B) : (typeof r.componentDidUpdate != "function" || f === e.memoizedProps && R === e.memoizedState || (t.flags |= 4), typeof r.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && R === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return r = a, Ql(e, t), a = (t.flags & 128) !== 0, r || a ? (r = t.stateNode, n = a && typeof n.getDerivedStateFromError != "function" ? null : r.render(), t.flags |= 1, e !== null && a ? (t.child = ol(
      t,
      e.child,
      null,
      o
    ), t.child = ol(
      t,
      null,
      n,
      o
    )) : ct(e, t, n, o), t.memoizedState = r.state, e = t.child) : e = Kn(
      e,
      t,
      o
    ), e;
  }
  function m0(e, t, n, a) {
    return Fa(), t.flags |= 256, ct(e, t, n, a), t.child;
  }
  var vu = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function yu(e) {
    return { baseLanes: e, cachePool: nh() };
  }
  function bu(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= Pt), e;
  }
  function h0(e, t, n) {
    var a = t.pendingProps, o = !1, r = (t.flags & 128) !== 0, f;
    if ((f = r) || (f = e !== null && e.memoizedState === null ? !1 : (xt.current & 2) !== 0), f && (o = !0, t.flags &= -129), f = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (_e) {
        if (o ? xa(t) : wa(), (e = Ze) ? (e = Ug(
          e,
          ln
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: fa !== null ? { id: bn, overflow: xn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Km(e), n.return = t, t.child = n, mt = t, Ze = null)) : e = null, e === null) throw ma(t);
        return bf(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return r = a.children, a = a.fallback, o ? (wa(), o = t.mode, r = Ei(
        { mode: "hidden", children: r },
        o
      ), a = Ja(
        a,
        o,
        n,
        null
      ), r.return = t, a.return = t, r.sibling = a, t.child = r, a = t.child, a.memoizedState = yu(n), a.childLanes = bu(
        e,
        f,
        n
      ), t.memoizedState = vu, er(null, a)) : (xa(t), xu(t, r));
    }
    var v = e.memoizedState;
    if (v !== null) {
      var C = v.dehydrated;
      if (C !== null)
        return o1(
          e,
          t,
          r,
          f,
          a,
          C,
          v,
          n
        );
    }
    return o ? (wa(), o = a.fallback, r = t.mode, v = e.child, C = v.sibling, a = Yn(v, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = v.subtreeFlags & 1206910976, C !== null ? o = Yn(C, o) : (o = Ja(
      o,
      r,
      n,
      null
    ), o.flags |= 2), o.return = t, a.return = t, a.sibling = o, t.child = a, er(null, a), a = t.child, o = e.child.memoizedState, o === null ? o = yu(n) : (r = o.cachePool, r !== null ? (v = lt._currentValue, r = r.parent !== v ? { parent: v, pool: v } : r) : r = nh(), o = {
      baseLanes: o.baseLanes | n,
      cachePool: r
    }), a.memoizedState = o, a.childLanes = bu(
      e,
      f,
      n
    ), t.memoizedState = vu, er(e.child, a)) : (xa(t), n = e.child, e = n.sibling, n = Yn(n, {
      mode: "visible",
      children: a.children
    }), n.return = t, n.sibling = null, e !== null && (f = t.deletions, f === null ? (t.deletions = [e], t.flags |= 16) : f.push(e)), t.child = n, t.memoizedState = null, n);
  }
  function xu(e, t) {
    return t = Ei(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Ei(e, t) {
    return e = jt(22, e, null, t), e.lanes = 0, e;
  }
  function Ni(e, t, n) {
    return ol(t, e.child, null, n), e = xu(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function o1(e, t, n, a, o, r, f, v) {
    if (n)
      return t.flags & 256 ? (xa(t), t.flags &= -257, Ni(
        e,
        t,
        v
      )) : t.memoizedState !== null ? (wa(), t.child = e.child, t.flags |= 128, null) : (wa(), r = o.fallback, f = t.mode, o = Ei(
        { mode: "visible", children: o.children },
        f
      ), r = Ja(
        r,
        f,
        v,
        null
      ), r.flags |= 2, o.return = t, r.return = t, o.sibling = r, t.child = o, ol(t, e.child, null, v), o = t.child, o.memoizedState = yu(v), o.childLanes = bu(
        e,
        a,
        v
      ), t.memoizedState = vu, er(null, o));
    if (xa(t), bf(r)) {
      if (a = r.nextSibling && r.nextSibling.dataset, a) var C = a.dgst;
      return a = C, a !== "" && (o = Error(s(419)), o.stack = "", o.digest = a, qo({ value: o, source: null, stack: null })), Ni(
        e,
        t,
        v
      );
    }
    if (rt || Wa(e, t, v, !1), a = (v & e.childLanes) !== 0, rt || a) {
      if (ba.current !== null)
        return Ni(
          e,
          t,
          v
        );
      if (a = Qe, a !== null && (o = Jd(
        a,
        v
      ), o !== 0 && o !== f.retryLane))
        throw f.retryLane = o, Ia(e, o), Lt(a, e, o), gu;
      return yf(r) || Xi(), Ni(
        e,
        t,
        v
      );
    }
    return yf(r) ? (t.flags |= 192, t.child = e.child, null) : (e = f.treeContext, Ze = rn(r.nextSibling), mt = t, _e = !0, da = null, ln = !1, e !== null && Jm(t, e), t = xu(
      t,
      o.children
    ), t.flags |= 134221824, t);
  }
  function g0(e, t, n) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), li(e.return, t, n);
  }
  function p0(e) {
    for (var t = null; e !== null; ) {
      var n = e.alternate;
      n !== null && mi(n) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Ti(e, t, n, a, o, r) {
    var f = e.memoizedState;
    f === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: n,
      tailMode: o,
      treeForkCount: r
    } : (f.isBackwards = t, f.rendering = null, f.renderingStartTime = 0, f.last = a, f.tail = n, f.tailMode = o, f.treeForkCount = r);
  }
  function wu(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var n = t.sibling;
      t.sibling = e.child, e.child = t, t = n;
    }
  }
  function Su(e, t, n) {
    var a = t.pendingProps, o = a.revealOrder, r = a.tail;
    a = a.children;
    var f = xt.current;
    if (t.flags & 128)
      return Jo(t, f), null;
    var v = (f & 2) !== 0;
    if (v ? (f = f & 1 | 2, t.flags |= 128) : f &= 1, Jo(t, f), o === "backwards" && e !== null ? (wu(e), ct(e, t, a, n), wu(e)) : ct(e, t, a, n), a = _e ? Yo : 0, !v && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && g0(e, n, t);
        else if (e.tag === 19)
          g0(e, n, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (o) {
      case "backwards":
        n = p0(t.child), n === null ? (o = t.child, t.child = null) : (o = n.sibling, n.sibling = null, wu(t)), Ti(
          t,
          !0,
          o,
          null,
          r,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, o = t.child, t.child = null; o !== null; ) {
          if (e = o.alternate, e !== null && mi(e) === null) {
            t.child = o;
            break;
          }
          e = o.sibling, o.sibling = n, n = o, o = e;
        }
        Ti(
          t,
          !0,
          n,
          null,
          r,
          a
        );
        break;
      case "together":
        Ti(
          t,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        n = p0(t.child), n === null ? (o = t.child, t.child = null) : (o = n.sibling, n.sibling = null), Ti(
          t,
          !1,
          o,
          n,
          r,
          a
        );
    }
    return t.child;
  }
  function v0(e, t, n) {
    var a = t.pendingProps;
    return ha(t, t.type, a.value), ct(e, t, a.children, n), t.child;
  }
  function Kn(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Ea |= t.lanes, (n & t.childLanes) === 0)
      if (e !== null) {
        if (Wa(
          e,
          t,
          n,
          !1
        ), (n & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(s(153));
    if (t.child !== null) {
      for (e = t.child, n = Yn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; )
        e = e.sibling, n = n.sibling = Yn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Cu(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && oi(e)));
  }
  function r1(e, t, n) {
    switch (t.tag) {
      case 3:
        Dr(t, t.stateNode.containerInfo), ha(t, lt, e.memoizedState.cache), Fa();
        break;
      case 27:
      case 5:
        Js(t);
        break;
      case 4:
        Dr(t, t.stateNode.containerInfo);
        break;
      case 10:
        ha(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Pc(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return xa(t), t.flags |= 128, null;
          a = Wa(
            e,
            t,
            n,
            !1
          );
          var o = t.child.childLanes;
          return a || (n & o) !== 0 ? h0(e, t, n) : (xa(t), e = Kn(
            e,
            t,
            n
          ), e !== null ? e.sibling : null);
        }
        xa(t);
        break;
      case 19:
        if (t.flags & 128)
          return Su(
            e,
            t,
            n
          );
        if (o = (e.flags & 128) !== 0, a = (n & t.childLanes) !== 0, a || (Wa(
          e,
          t,
          n,
          !1
        ), a = (n & t.childLanes) !== 0), o) {
          if (a)
            return Su(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (o = t.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), Jo(t, xt.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, s0(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        ha(t, lt, e.memoizedState.cache);
    }
    return Kn(e, t, n);
  }
  function y0(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        rt = !0;
      else {
        if (!Cu(e, n) && (t.flags & 128) === 0)
          return rt = !1, r1(
            e,
            t,
            n
          );
        rt = (e.flags & 131072) !== 0;
      }
    else
      rt = !1, _e && (t.flags & 1048576) !== 0 && Im(t, Yo, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = al(t.elementType), t.type = e, typeof e == "function")
            Rc(e) ? (a = il(e, a), t.tag = 1, t = d0(
              null,
              t,
              e,
              a,
              n
            )) : (t.tag = 0, t = pu(
              null,
              t,
              e,
              a,
              n
            ));
          else {
            if (e != null) {
              var o = e.$$typeof;
              if (o === k) {
                t.tag = 11, t = o0(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (o === re) {
                t.tag = 14, t = r0(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (o === $) {
                t.tag = 10, t.type = e, t = v0(
                  null,
                  t,
                  n
                );
                break e;
              }
            }
            throw t = me(e) || e, Error(s(306, t, ""));
          }
        }
        return t;
      case 0:
        return pu(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 1:
        return a = t.type, o = il(
          a,
          t.pendingProps
        ), d0(
          e,
          t,
          a,
          o,
          n
        );
      case 3:
        e: {
          if (Dr(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(s(387));
          a = t.pendingProps;
          var r = t.memoizedState;
          o = r.element, Gc(e, t), Io(t, a, null, n);
          var f = t.memoizedState;
          if (a = f.cache, ha(t, lt, a), a !== r.cache && Hc(
            t,
            [lt],
            n,
            !0
          ), Po(), a = f.element, r.isDehydrated)
            if (r = {
              element: a,
              isDehydrated: !1,
              cache: f.cache
            }, t.updateQueue.baseState = r, t.memoizedState = r, t.flags & 256) {
              t = m0(
                e,
                t,
                a,
                n
              );
              break e;
            } else if (a !== o) {
              o = tn(
                Error(s(424)),
                t
              ), qo(o), t = m0(
                e,
                t,
                a,
                n
              );
              break e;
            } else {
              switch (e = t.stateNode.containerInfo, e.nodeType) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (Ze = rn(e.firstChild), mt = t, _e = !0, da = null, ln = !0, n = sh(
                t,
                null,
                a,
                n
              ), t.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
            }
          else {
            if (Fa(), a === o) {
              t = Kn(
                e,
                t,
                n
              );
              break e;
            }
            ct(e, t, a, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Ql(e, t), e === null ? (n = Gg(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : _e || (t.stateNode = Sg(
          t.type,
          t.pendingProps,
          ra.current,
          t
        )) : t.memoizedState = Gg(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Js(t), e === null && _e && (a = t.stateNode = Bg(
          t.type,
          t.pendingProps,
          ra.current
        ), mt = t, ln = !0, o = Ze, Aa(t.type) ? (xf = o, Ze = rn(a.firstChild)) : Ze = o), ct(
          e,
          t,
          t.pendingProps.children,
          n
        ), Ql(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && _e && ((o = a = Ze) && (a = ew(
          a,
          t.type,
          t.pendingProps,
          ln
        ), a !== null ? (t.stateNode = a, mt = t, Ze = rn(a.firstChild), ln = !1, o = !0) : o = !1), o || ma(t)), Js(t), o = t.type, r = t.pendingProps, f = e !== null ? e.memoizedProps : null, a = r.children, ff(o, r) ? a = null : f !== null && ff(o, f) && (t.flags |= 32), t.memoizedState !== null && (o = Fc(
          e,
          t,
          Ix,
          null,
          null,
          n
        ), co._currentValue = o), Ql(e, t), ct(e, t, a, n), t.child;
      case 6:
        return e === null && _e && ((e = n = Ze) && (n = tw(
          n,
          t.pendingProps,
          ln
        ), n !== null ? (t.stateNode = n, mt = t, Ze = null, e = !0) : e = !1), e || ma(t)), null;
      case 13:
        return h0(e, t, n);
      case 4:
        return Dr(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = ol(
          t,
          null,
          a,
          n
        ) : ct(e, t, a, n), t.child;
      case 11:
        return o0(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 7:
        return a = t.pendingProps, Ql(e, t), ct(e, t, a, n), t.child;
      case 8:
        return ct(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 12:
        return ct(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 10:
        return v0(e, t, n);
      case 9:
        return o = t.type._context, a = t.pendingProps.children, el(t), o = yt(o), a = a(o), t.flags |= 1, ct(e, t, a, n), t.child;
      case 14:
        return r0(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return i0(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return Su(e, t, n);
      case 31:
        return l1(e, t, n);
      case 22:
        return s0(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return el(t), a = yt(lt), e === null ? (o = Vc(), o === null && (o = Qe, r = Lc(), o.pooledCache = r, r.refCount++, r !== null && (o.pooledCacheLanes |= n), o = r), t.memoizedState = { parent: a, cache: o }, qc(t), ha(t, lt, o)) : ((e.lanes & n) !== 0 && (Gc(e, t), Io(t, null, null, n), Po()), o = e.memoizedState, r = t.memoizedState, o.parent !== a ? (o = { parent: a, cache: a }, t.memoizedState = o, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = o), ha(t, lt, a)) : (a = r.cache, ha(t, lt, a), a !== o.cache && Hc(
          t,
          [lt],
          n,
          !0
        ))), ct(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : _e && ni(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : Ql(e, t), ct(e, t, a.children, n), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(s(156, t.tag));
  }
  function Pn(e) {
    e.flags |= 4;
  }
  function _u(e, t, n, a, o) {
    var r;
    if ((r = (e.mode & 32) !== 0) && (r = n === null ? Kg(t, a) : Kg(t, a) && (a.src !== n.src || a.srcSet !== n.srcSet)), r) {
      if (e.flags |= 16777216, (o & 335544128) === o)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (W0()) e.flags |= 8192;
        else
          throw ll = ci, Yc;
    } else e.flags &= -16777217;
  }
  function b0(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Pg(t))
      if (W0()) e.flags |= 8192;
      else
        throw ll = ci, Yc;
  }
  function Oi(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Kd() : 536870912, e.lanes |= t, Jl |= t);
  }
  function tr(e, t) {
    if (!_e)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var n = e.tail, a = null; n !== null; )
            n.alternate !== null && (a = n), n = n.sibling;
          a === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = e.tail, n = null; t !== null; )
            t.alternate !== null && (n = t), t = t.sibling;
          n === null ? e.tail = null : n.sibling = null;
      }
  }
  function Ke(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, a = 0;
    if (t)
      for (var o = e.child; o !== null; )
        n |= o.lanes | o.childLanes, a |= o.subtreeFlags & 1206910976, a |= o.flags & 1206910976, o.return = e, o = o.sibling;
    else
      for (o = e.child; o !== null; )
        n |= o.lanes | o.childLanes, a |= o.subtreeFlags, a |= o.flags, o.return = e, o = o.sibling;
    return e.subtreeFlags |= a, e.childLanes = n, t;
  }
  function i1(e, t, n) {
    var a = t.pendingProps;
    switch (Mc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ke(t), null;
      case 1:
        return Ke(t), null;
      case 3:
        return n = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Xn(lt), Sl(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Ll(t) ? Pn(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, kc())), Ke(t), null;
      case 26:
        var o = t.type, r = t.memoizedState;
        return e === null ? (Pn(t), r !== null ? (Ke(t), b0(t, r)) : (Ke(t), _u(
          t,
          o,
          null,
          a,
          n
        ))) : r ? r !== e.memoizedState ? (Pn(t), Ke(t), b0(t, r)) : (Ke(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && Pn(t), Ke(t), _u(
          t,
          o,
          e,
          a,
          n
        )), null;
      case 27:
        if (Mr(t), n = ra.current, o = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Pn(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(s(166));
            return Ke(t), t.subtreeFlags &= -33554433, null;
          }
          e = vn.current, Ll(t) ? Fm(t) : (e = Bg(o, a, n), t.stateNode = e, Pn(t));
        }
        return Ke(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (Mr(t), o = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Pn(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(s(166));
            return Ke(t), t.subtreeFlags &= -33554433, null;
          }
          if (r = vn.current, Ll(t))
            Fm(t);
          else {
            var f = dr(
              ra.current
            );
            switch (r) {
              case 1:
                r = f.createElementNS(
                  "http://www.w3.org/2000/svg",
                  o
                );
                break;
              case 2:
                r = f.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  o
                );
                break;
              default:
                switch (o) {
                  case "svg":
                    r = f.createElementNS(
                      "http://www.w3.org/2000/svg",
                      o
                    );
                    break;
                  case "math":
                    r = f.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      o
                    );
                    break;
                  case "script":
                    r = f.createElement("div"), r.innerHTML = "<script><\/script>", r = r.removeChild(
                      r.firstChild
                    );
                    break;
                  case "select":
                    r = typeof a.is == "string" ? f.createElement("select", {
                      is: a.is
                    }) : f.createElement("select"), a.multiple ? r.multiple = !0 : a.size && (r.size = a.size);
                    break;
                  default:
                    r = typeof a.is == "string" ? f.createElement(o, { is: a.is }) : f.createElement(o);
                }
            }
            r[vt] = t, r[Mt] = a;
            e: for (f = t.child; f !== null; ) {
              if (f.tag === 5 || f.tag === 6)
                r.appendChild(f.stateNode);
              else if (f.tag !== 4 && f.tag !== 27 && f.child !== null) {
                f.child.return = f, f = f.child;
                continue;
              }
              if (f === t) break e;
              for (; f.sibling === null; ) {
                if (f.return === null || f.return === t)
                  break e;
                f = f.return;
              }
              f.sibling.return = f.return, f = f.sibling;
            }
            t.stateNode = r;
            e: switch (St(r, o, a), o) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break e;
              case "img":
                a = !0;
                break e;
              default:
                a = !1;
            }
            a && Pn(t);
          }
        }
        return Ke(t), t.subtreeFlags &= -33554433, _u(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          n
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && Pn(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(s(166));
          if (e = ra.current, Ll(t)) {
            if (e = t.stateNode, n = t.memoizedProps, a = null, o = mt, o !== null)
              switch (o.tag) {
                case 27:
                case 5:
                  a = o.memoizedProps;
              }
            e[vt] = t, e = !!(e.nodeValue === n || a !== null && a.suppressHydrationWarning === !0 || yg(e.nodeValue, n)), e || ma(t, !0);
          } else
            e = dr(e).createTextNode(
              a
            ), e[vt] = t, t.stateNode = e;
        }
        return Ke(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = Ll(t), n !== null) {
            if (e === null) {
              if (!a) throw Error(s(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(557));
              e[vt] = t;
            } else
              Fa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ke(t), e = !1;
          } else
            n = kc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (Qt(t), t) : (Qt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(s(558));
        }
        return Ke(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (o = Ll(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!o) throw Error(s(318));
              if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(s(317));
              o[vt] = t;
            } else
              Fa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ke(t), o = !1;
          } else
            o = kc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = o), o = !0;
          if (!o)
            return t.flags & 256 ? (Qt(t), t) : (Qt(t), null);
        }
        return Qt(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = a !== null, e = e !== null && e.memoizedState !== null, n && (a = t.child, o = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (o = a.alternate.memoizedState.cachePool.pool), r = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (r = a.memoizedState.cachePool.pool), r !== o && (a.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Oi(t, t.updateQueue), Ke(t), null);
      case 4:
        return Sl(), e === null && of(t.stateNode.containerInfo), t.flags |= 67108864, Ke(t), null;
      case 10:
        return Xn(t.type), Ke(t), null;
      case 19:
        if (Ic(t), a = t.memoizedState, a === null) return Ke(t), null;
        if (o = (t.flags & 128) !== 0, r = a.rendering, r === null)
          if (o) tr(a, !1);
          else {
            if (et !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (r = mi(e), r !== null) {
                  for (t.flags |= 128, tr(a, !1), e = r.updateQueue, t.updateQueue = e, Oi(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    Zm(n, e), n = n.sibling;
                  return Jo(
                    t,
                    xt.current & 1 | 2
                  ), _e && qn(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && Vt() > Vi && (t.flags |= 128, o = !0, tr(a, !1), t.lanes = 4194304);
          }
        else {
          if (!o)
            if (e = mi(r), e !== null) {
              if (t.flags |= 128, o = !0, e = e.updateQueue, t.updateQueue = e, Oi(t, e), tr(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !r.alternate && !_e)
                return Ke(t), null;
            } else
              2 * Vt() - a.renderingStartTime > Vi && n !== 536870912 && (t.flags |= 128, o = !0, tr(a, !1), t.lanes = 4194304);
          a.isBackwards ? (r.sibling = t.child, t.child = r) : (e = a.last, e !== null ? e.sibling = r : t.child = r, a.last = r);
        }
        if (a.tail !== null) {
          e = a.tail;
          e: {
            for (n = e; n !== null; ) {
              if (n.alternate !== null) {
                n = !1;
                break e;
              }
              n = n.sibling;
            }
            n = !0;
          }
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = Vt(), e.sibling = null, r = xt.current, r = o ? r & 1 | 2 : r & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !n || _e ? Jo(t, r) : (n = r, He(bt, t), He(xt, n), Et === null && (Et = t)), _e && qn(t, a.treeForkCount), e;
        }
        return Ke(t), null;
      case 22:
      case 23:
        return Qt(t), Kc(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (Ke(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ke(t), n = t.updateQueue, n !== null && Oi(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== n && (t.flags |= 2048), e !== null && nt(nl), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Xn(lt), Ke(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Ke(t), null;
    }
    throw Error(s(156, t.tag));
  }
  function s1(e, t) {
    switch (Mc(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Xn(lt), Sl(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Mr(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Qt(t), t.alternate === null)
            throw Error(s(340));
          Fa();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Qt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(s(340));
          Fa();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Ic(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Sl(), null;
      case 10:
        return Xn(t.type), null;
      case 22:
      case 23:
        return Qt(t), Kc(), e !== null && nt(nl), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Xn(lt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function x0(e, t) {
    switch (Mc(t), t.tag) {
      case 3:
        Xn(lt), Sl();
        break;
      case 26:
      case 27:
      case 5:
        Mr(t);
        break;
      case 4:
        Sl();
        break;
      case 31:
        t.memoizedState !== null && Qt(t);
        break;
      case 13:
        Qt(t);
        break;
      case 19:
        Ic(t);
        break;
      case 10:
        Xn(t.type);
        break;
      case 22:
      case 23:
        Qt(t), Kc(), e !== null && nt(nl);
        break;
      case 24:
        Xn(lt);
    }
  }
  function nr(e, t) {
    try {
      var n = t.updateQueue, a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var o = a.next;
        n = o;
        do {
          if ((n.tag & e) === e) {
            a = void 0;
            var r = n.create, f = n.inst;
            a = r(), f.destroy = a;
          }
          n = n.next;
        } while (n !== o);
      }
    } catch (v) {
      Ve(t, t.return, v);
    }
  }
  function Sa(e, t, n) {
    try {
      var a = t.updateQueue, o = a !== null ? a.lastEffect : null;
      if (o !== null) {
        var r = o.next;
        a = r;
        do {
          if ((a.tag & e) === e) {
            var f = a.inst, v = f.destroy;
            if (v !== void 0) {
              f.destroy = void 0, o = t;
              var C = n, j = v;
              try {
                j();
              } catch (B) {
                Ve(
                  o,
                  C,
                  B
                );
              }
            }
          }
          a = a.next;
        } while (a !== r);
      }
    } catch (B) {
      Ve(t, t.return, B);
    }
  }
  function w0(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        uh(t, n);
      } catch (a) {
        Ve(e, e.return, a);
      }
    }
  }
  function S0(e, t, n) {
    n.props = il(
      e.type,
      e.memoizedProps
    ), n.state = e.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (a) {
      Ve(e, t, a);
    }
  }
  function wn(e, t) {
    try {
      var n = e.ref;
      if (n !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            var o = e.stateNode, r = Bn(e.memoizedProps, o);
            (o.ref === null || o.ref.name !== r) && (o.ref = Ag(r)), a = o.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var f = new Jt(e);
              g(
                e.child,
                !1,
                $1,
                f,
                void 0,
                void 0
              ), e.stateNode = f;
            }
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof n == "function" ? e.refCleanup = n(a) : n.current = a;
      }
    } catch (v) {
      Ve(e, t, v);
    }
  }
  function wt(e, t) {
    var n = e.ref, a = e.refCleanup;
    if (n !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (o) {
          Ve(e, t, o);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (o) {
          Ve(e, t, o);
        }
      else n.current = null;
  }
  function Ai(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var n = 0; n < t.length; n++)
        kg(
          e.stateNode,
          t[n]
        );
  }
  function C0(e) {
    for (var t = e.return; t !== null && (Nu(t) && kg(e.stateNode, t.stateNode), !Eu(t)); )
      t = t.return;
  }
  function ar(e) {
    for (var t = e.return; t !== null && (Nu(t) && W1(e.stateNode, t.stateNode), !Eu(t)); )
      t = t.return;
  }
  function Eu(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Nu(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Tu(e) {
    var t = e.type, n = e.memoizedProps, a = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n.autoFocus && a.focus();
          break e;
        case "img":
          n.src ? a.src = n.src : n.srcSet && (a.srcset = n.srcSet);
      }
    } catch (o) {
      Ve(e, e.return, o);
    }
  }
  function Ou(e, t, n) {
    try {
      var a = e.stateNode;
      j1(a, e.type, n, t), a[Mt] = t;
    } catch (o) {
      Ve(e, e.return, o);
    }
  }
  function _0(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Aa(e.type) || e.tag === 4;
  }
  function Au(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || _0(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Aa(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Ru(e, t, n, a) {
    var o = e.tag;
    if (o === 5 || o === 6)
      o = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(o, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(o), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = yn)), Ai(e, a), je = !0;
    else if (o !== 4 && (o === 27 && (Ai(e, a), a = null, Aa(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null))
      for (Ru(
        e,
        t,
        n,
        a
      ), e = e.sibling; e !== null; )
        Ru(
          e,
          t,
          n,
          a
        ), e = e.sibling;
  }
  function Ri(e, t, n, a) {
    var o = e.tag;
    if (o === 5 || o === 6)
      o = e.stateNode, t ? n.insertBefore(o, t) : n.appendChild(o), Ai(e, a), je = !0;
    else if (o !== 4 && (o === 27 && (Ai(e, a), a = null, Aa(e.type) && (n = e.stateNode)), e = e.child, e !== null))
      for (Ri(
        e,
        t,
        n,
        a
      ), e = e.sibling; e !== null; )
        Ri(
          e,
          t,
          n,
          a
        ), e = e.sibling;
  }
  function E0(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var a = e.type, o = t.attributes; o.length; )
        t.removeAttributeNode(o[0]);
      St(t, a, n), t[vt] = e, t[Mt] = n;
    } catch (r) {
      Ve(e, e.return, r);
    }
  }
  var zi = !1, Zt = null;
  function N0(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (zi = !0);
  }
  var Sn = null;
  function T0() {
    var e = Sn;
    return Sn = null, e;
  }
  var kt = 0;
  function Zl(e, t, n, a, o) {
    return kt = 0, O0(
      e.child,
      t,
      n,
      a,
      o
    );
  }
  function O0(e, t, n, a, o) {
    for (var r = !1; e !== null; ) {
      if (e.tag === 5) {
        var f = e.stateNode;
        if (a !== null) {
          var v = hf(f);
          a.push(v), v.view && (r = !0);
        } else
          r || hf(f).view && (r = !0);
        zi = !0, Tg(
          f,
          kt === 0 ? t : t + "_" + kt,
          n
        ), kt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && o || O0(
        e.child,
        t,
        n,
        a,
        o
      ) && (r = !0));
      e = e.sibling;
    }
    return r;
  }
  function Cn(e, t) {
    for (; e !== null; )
      e.tag === 5 ? Og(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Cn(
        e.child,
        t
      )), e = e.sibling;
  }
  function Di(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Di(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(s(544));
          var n = t.name;
          t = Vn(t.default, t.share), t !== "none" && (Zl(
            e,
            n,
            t,
            null,
            !1
          ) || Cn(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function zu(e, t) {
    if (e.tag === 30) {
      var n = e.stateNode, a = e.memoizedProps, o = Bn(a, n), r = Vn(
        a.default,
        n.paired ? a.share : a.enter
      );
      r !== "none" ? Zl(e, o, r, null, !1) ? (Di(e), n.paired || t || eo(e, a.onEnter)) : Cn(e.child, !1) : Di(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        zu(e, t), e = e.sibling;
    else Di(e);
  }
  function Du(e) {
    if (Zt !== null && Zt.size !== 0) {
      var t = Zt;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var n = e.memoizedProps, a = n.name;
              if (a != null && a !== "auto") {
                var o = t.get(a);
                if (o !== void 0) {
                  var r = Vn(
                    n.default,
                    n.share
                  );
                  if (r !== "none" && (Zl(
                    e,
                    a,
                    r,
                    null,
                    !1
                  ) ? (r = e.stateNode, o.paired = r, r.paired = o, eo(e, n.onShare)) : Cn(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            Du(e);
          }
          e = e.sibling;
        }
    }
  }
  function Mu(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, n = Bn(t, e.stateNode), a = Zt !== null ? Zt.get(n) : void 0, o = Vn(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      o !== "none" && (Zl(e, n, o, null, !1) ? a !== void 0 ? (o = e.stateNode, a.paired = o, o.paired = a, Zt.delete(n), eo(e, t.onShare)) : eo(e, t.onExit) : Cn(e.child, !1)), Zt !== null && Du(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Mu(e), e = e.sibling;
    else
      Zt !== null && Du(e);
  }
  function A0(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, n = Bn(t, e.stateNode);
        t = Vn(t.default, t.update), e.flags &= -5, t !== "none" && Zl(
          e,
          n,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && A0(e);
      e = e.sibling;
    }
  }
  function ju(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Cn(e.child, !1));
          }
          ju(e);
        }
        e = e.sibling;
      }
  }
  function Mi(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Cn(e.child, !1), ju(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Mi(e), e = e.sibling;
    else ju(e);
  }
  function R0(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Cn(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && R0(e), e = e.sibling;
  }
  function ku(e, t, n, a, o, r, f) {
    for (var v = !1; t !== null; ) {
      if (t.tag === 5) {
        var C = t.stateNode;
        if (r !== null && kt < r.length) {
          var j = r[kt], B = hf(C);
          (j.view || B.view) && (v = !0);
          var K;
          if (K = (e.flags & 4) === 0)
            if (B.clip) K = !0;
            else {
              K = j.rect;
              var R = B.rect;
              K = K.y !== R.y || K.x !== R.x || K.height !== R.height || K.width !== R.width;
            }
          K && (e.flags |= 4), B.abs ? B = !j.abs : (j = j.rect, B = B.rect, B = j.height !== B.height || j.width !== B.width), B && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && Tg(
          C,
          kt === 0 ? n : n + "_" + kt,
          o
        ), v && (e.flags & 4) !== 0 || (Sn === null && (Sn = []), Sn.push(
          C,
          kt === 0 ? a : a + "_" + kt,
          t.memoizedProps
        )), kt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && f ? e.flags |= t.flags & 32 : ku(
        e,
        t.child,
        n,
        a,
        o,
        r,
        f
      ) && (v = !0));
      t = t.sibling;
    }
    return v;
  }
  function z0(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, a = e.stateNode, o = Bn(n, a), r = Vn(n.default, n.update), f;
        f = e.memoizedState, e.memoizedState = null, a = e;
        var v = e.child;
        kt = 0, o = ku(
          a,
          v,
          o,
          o,
          r,
          f,
          !1
        ), (e.flags & 4) !== 0 && o && eo(e, n.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && z0(e);
      e = e.sibling;
    }
  }
  var ht = !1, Le = !1, _n = !1, Uu = !1, D0 = typeof WeakSet == "function" ? WeakSet : Set, gt = null, En = !1, lr = !1, ji = !1, Hu = !1;
  function c1(e, t, n) {
    if (e = e.containerInfo, cf = uo, e = Um(e), Cc(e)) {
      if ("selectionStart" in e)
        var a = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var o = a.getSelection && a.getSelection();
          if (o && o.rangeCount !== 0) {
            a = o.anchorNode;
            var r = o.anchorOffset, f = o.focusNode;
            o = o.focusOffset;
            try {
              a.nodeType, f.nodeType;
            } catch {
              a = null;
              break e;
            }
            var v = 0, C = -1, j = -1, B = 0, K = 0, R = e, H = null;
            t: for (; ; ) {
              for (var ne; R !== a || r !== 0 && R.nodeType !== 3 || (C = v + r), R !== f || o !== 0 && R.nodeType !== 3 || (j = v + o), R.nodeType === 3 && (v += R.nodeValue.length), (ne = R.firstChild) !== null; )
                H = R, R = ne;
              for (; ; ) {
                if (R === e) break t;
                if (H === a && ++B === r && (C = v), H === f && ++K === o && (j = v), (ne = R.nextSibling) !== null) break;
                R = H, H = R.parentNode;
              }
              R = ne;
            }
            a = C === -1 || j === -1 ? null : { start: C, end: j };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (uf = { focusedElem: e, selectionRange: a }, uo = !1, n = (n & 335544064) === n, gt = t, t = n ? 9270 : 1024; gt !== null; ) {
      if (e = gt, n && (a = e.deletions, a !== null))
        for (r = 0; r < a.length; r++)
          n && Mu(a[r]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        n && N0(e), ki(n);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && n && Mu(a), ki(n);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            n && N0(e), ki(n);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, gt = a) : (n && A0(e), ki(n));
      }
    }
    Zt = null;
  }
  function ki(e) {
    for (; gt !== null; ) {
      var t = gt, n = e, a = t.alternate, o = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((o & 1024) !== 0 && a !== null) {
            n = void 0, o = a.memoizedProps, a = a.memoizedState;
            var r = t.stateNode;
            try {
              var f = il(
                t.type,
                o
              );
              n = r.getSnapshotBeforeUpdate(
                f,
                a
              ), r.__reactInternalSnapshotBeforeUpdate = n;
            } catch (v) {
              Ve(t, t.return, v);
            }
          }
          break;
        case 3:
          if ((o & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, n = a.nodeType, n === 9)
              vf(a);
            else if (n === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  vf(a);
                  break;
                default:
                  a.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          n && a !== null && (n = Bn(
            a.memoizedProps,
            a.stateNode
          ), o = t.memoizedProps, o = Vn(o.default, o.update), o !== "none" && Zl(
            a,
            n,
            o,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((o & 1024) !== 0) throw Error(s(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, gt = a;
        break;
      }
      gt = t.return;
    }
  }
  function M0(e, t, n) {
    var a = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        Nn(e, n), a & 4 && nr(5, n);
        break;
      case 1:
        if (Nn(e, n), a & 4)
          if (e = n.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (f) {
              Ve(n, n.return, f);
            }
          else {
            var o = il(
              n.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                o,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (f) {
              Ve(
                n,
                n.return,
                f
              );
            }
          }
        a & 64 && w0(n), a & 512 && wn(n, n.return);
        break;
      case 3:
        if (Nn(e, n), a & 64 && (e = n.updateQueue, e !== null)) {
          if (t = null, n.child !== null)
            switch (n.child.tag) {
              case 27:
              case 5:
                t = n.child.stateNode;
                break;
              case 1:
                t = n.child.stateNode;
            }
          try {
            uh(e, t);
          } catch (f) {
            Ve(n, n.return, f);
          }
        }
        break;
      case 27:
        t === null && a & 4 && E0(n);
      case 26:
      case 5:
        Nn(e, n), t === null && a & 4 && Tu(n), a & 512 && wn(n, n.return);
        break;
      case 12:
        Nn(e, n);
        break;
      case 31:
        Nn(e, n), a & 4 && H0(e, n);
        break;
      case 13:
        Nn(e, n), a & 4 && L0(e, n), a & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = w1.bind(
          null,
          n
        ), nw(e, n))));
        break;
      case 22:
        if (a = n.memoizedState !== null || ht, !a) {
          var r = t !== null && t.memoizedState !== null || Le;
          t = ht, o = Le, ht = a, (Le = r) && !o ? (a = 2, (n.subtreeFlags & 8772) !== 0 && (a |= 1), mn(
            e,
            n,
            a
          )) : Nn(e, n), ht = t, Le = o;
        }
        break;
      case 30:
        Nn(e, n), a & 512 && wn(n, n.return);
        break;
      case 7:
        a & 512 && wn(n, n.return);
      default:
        Nn(e, n);
    }
  }
  function Lu(e, t) {
    for (e = e.child; e !== null; )
      j0(e, t), e = e.sibling;
  }
  function j0(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var n = e.stateNode;
          if (t) {
            var a = n.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var o = e.stateNode, r = e.memoizedProps.style, f = r != null && r.hasOwnProperty("display") ? r.display : null;
            o.style.display = f == null || typeof f == "boolean" ? "" : ("" + f).trim();
          }
        } catch (C) {
          Ve(e, e.return, C);
        }
        Bu(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, je = !0;
        } catch (C) {
          Ve(e, e.return, C);
        }
        break;
      case 18:
        try {
          var v = e.stateNode;
          t ? Ng(v, !0) : Ng(e.stateNode, !1);
        } catch (C) {
          Ve(e, e.return, C);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Lu(e, t);
        break;
      default:
        Lu(e, t);
    }
  }
  function Bu(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var n = e, a = t;
          switch (n.tag) {
            case 4:
              j0(n, a);
              break e;
            case 22:
              n.memoizedState === null && Bu(n, a);
              break e;
            default:
              Bu(n, a);
          }
        }
        e = e.sibling;
      }
  }
  function k0(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, k0(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Vr(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Ie = null, Ut = !1;
  function fn(e, t, n) {
    for (n = n.child; n !== null; )
      U0(e, t, n), n = n.sibling;
  }
  function U0(e, t, n) {
    if (Yt && typeof Yt.onCommitFiberUnmount == "function")
      try {
        Yt.onCommitFiberUnmount(To, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        Le || wt(n, t), fn(
          e,
          t,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Le && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        Le || wt(n, t), ar(n);
        var a = Ie, o = Ut;
        Aa(n.type) && (Ie = n.stateNode, Ut = !1), fn(
          e,
          t,
          n
        ), Vg(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), Ie = a, Ut = o;
        break;
      case 5:
        Le || wt(n, t), ar(n);
      case 6:
        if (n.tag === 6 && ar(n), a = Ie, o = Ut, Ie = null, fn(
          e,
          t,
          n
        ), Ie = a, Ut = o, Ie !== null)
          if (Ut)
            try {
              (Ie.nodeType === 9 ? Ie.body : Ie.nodeName === "HTML" ? Ie.ownerDocument.body : Ie).removeChild(n.stateNode), je = !0;
            } catch (r) {
              Ve(
                n,
                t,
                r
              );
            }
          else
            try {
              Ie.removeChild(n.stateNode), je = !0;
            } catch (r) {
              Ve(
                n,
                t,
                r
              );
            }
        break;
      case 18:
        Ie !== null && (Ut ? (e = Ie, Eg(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), fo(e)) : Eg(Ie, n.stateNode));
        break;
      case 4:
        a = Ie, o = Ut, Ie = n.stateNode.containerInfo, Ut = !0, fn(
          e,
          t,
          n
        ), Ie = a, Ut = o;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Sa(2, n, t), Le || Sa(4, n, t), fn(
          e,
          t,
          n
        );
        break;
      case 1:
        Le || (wt(n, t), a = n.stateNode, typeof a.componentWillUnmount == "function" && S0(
          n,
          t,
          a
        )), fn(
          e,
          t,
          n
        );
        break;
      case 21:
        fn(
          e,
          t,
          n
        );
        break;
      case 22:
        Le = (a = Le) || n.memoizedState !== null, fn(
          e,
          t,
          n
        ), Le = a;
        break;
      case 30:
        wt(n, t), fn(
          e,
          t,
          n
        );
        break;
      case 7:
        Le || wt(n, t), fn(
          e,
          t,
          n
        );
        break;
      default:
        fn(
          e,
          t,
          n
        );
    }
  }
  function H0(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        fo(e);
      } catch (n) {
        Ve(t, t.return, n);
      }
    }
  }
  function L0(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        fo(e);
      } catch (n) {
        Ve(t, t.return, n);
      }
  }
  function u1(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new D0()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new D0()), t;
      default:
        throw Error(s(435, e.tag));
    }
  }
  function Ui(e, t) {
    var n = u1(e);
    t.forEach(function(a) {
      if (!n.has(a)) {
        n.add(a);
        var o = S1.bind(null, e, a);
        a.then(o, o);
      }
    });
  }
  function Ot(e, t, n) {
    var a = t.deletions;
    if (a !== null)
      for (var o = 0; o < a.length; o++) {
        var r = a[o], f = e, v = t, C = v;
        e: for (; C !== null; ) {
          switch (C.tag) {
            case 27:
              if (Aa(C.type)) {
                Ie = C.stateNode, Ut = !1;
                break e;
              }
              break;
            case 5:
              Ie = C.stateNode, Ut = !1;
              break e;
            case 3:
            case 4:
              Ie = C.stateNode.containerInfo, Ut = !0;
              break e;
          }
          C = C.return;
        }
        if (Ie === null) throw Error(s(160));
        U0(f, v, r), Ie = null, Ut = !1, f = r.alternate, f !== null && (f.return = null), r.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        B0(t, e, n), t = t.sibling;
  }
  var dn = null;
  function B0(e, t, n) {
    var a = e.alternate, o = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (o & 4 && (a = e.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var r = 0; r < a.length; r++) {
            var f = a[r];
            f.ref.impl = f.nextImpl;
          }
        Ot(t, e, n), At(e), o & 4 && (Sa(3, e, e.return), nr(3, e), Sa(5, e, e.return));
        break;
      case 1:
        Ot(t, e, n), At(e), o & 512 && (Le || a === null || wt(a, a.return)), o & 64 && ht && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
        break;
      case 26:
        if (r = dn, Ot(t, e, n), At(e), o & 512 && (Le || a === null || wt(a, a.return)), o & 4)
          if (o = a !== null ? a.memoizedState : null, n = e.memoizedState, a === null)
            if (n === null)
              if (e.stateNode === null)
                if (ht)
                  e.stateNode = Sg(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, n = e.memoizedProps, o = r.ownerDocument || r;
                    t: switch (t) {
                      case "title":
                        a = o.getElementsByTagName("title")[0], (!a || a[Ro] || a[vt] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = o.createElement(t), o.head.insertBefore(
                          a,
                          o.querySelector("head > title")
                        )), St(a, t, n), a[vt] = e, dt(a), t = a;
                        break e;
                      case "link":
                        if (r = Zg(
                          "link",
                          "href",
                          o
                        ).get(t + (n.href || ""))) {
                          for (f = 0; f < r.length; f++)
                            if (a = r[f], a.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && a.getAttribute("rel") === (n.rel == null ? null : n.rel) && a.getAttribute("title") === (n.title == null ? null : n.title) && a.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              r.splice(f, 1);
                              break t;
                            }
                        }
                        a = o.createElement(t), St(a, t, n), o.head.appendChild(a);
                        break;
                      case "meta":
                        if (r = Zg(
                          "meta",
                          "content",
                          o
                        ).get(t + (n.content || ""))) {
                          for (f = 0; f < r.length; f++)
                            if (a = r[f], a.getAttribute("content") === (n.content == null ? null : "" + n.content) && a.getAttribute("name") === (n.name == null ? null : n.name) && a.getAttribute("property") === (n.property == null ? null : n.property) && a.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && a.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              r.splice(f, 1);
                              break t;
                            }
                        }
                        a = o.createElement(t), St(a, t, n), o.head.appendChild(a);
                        break;
                      default:
                        throw Error(s(468, t));
                    }
                    a[vt] = e, dt(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                ht || _f(r, e.type, e.stateNode);
            else
              e.stateNode = Qg(
                r,
                n,
                e.memoizedProps
              );
          else
            o !== n ? (o === null ? (t = a.stateNode, t === null || Le || t.parentNode.removeChild(t)) : o.count--, n === null ? ht || _f(r, e.type, e.stateNode) : Qg(r, n, e.memoizedProps)) : n === null && e.stateNode !== null && Ou(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        Ot(t, e, n), At(e), o & 512 && (Le || a === null || wt(a, a.return)), a !== null && o & 4 && Ou(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (r = _n, _n = !1, Ot(t, e, n), _n = r, At(e), o & 512 && (Le || a === null || wt(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            Ol(t, ""), je = !0;
          } catch (B) {
            Ve(e, e.return, B);
          }
        }
        o & 4 && e.stateNode != null && (t = e.memoizedProps, Ou(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), o & 1024 && (Uu = !0);
        break;
      case 6:
        if (Ot(t, e, n), At(e), o & 4) {
          if (e.stateNode === null)
            throw Error(s(162));
          t = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = t, je = !0;
          } catch (B) {
            Ve(e, e.return, B);
          }
        }
        break;
      case 3:
        if (je = !1, Fi = null, r = dn, dn = mr(t.containerInfo), Ot(t, e, n), dn = r, At(e), o & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            fo(t.containerInfo);
          } catch (B) {
            Ve(e, e.return, B);
          }
        Uu && (Uu = !1, V0(e)), je = !1;
        break;
      case 4:
        o = _n, _n = ht, a = rm(), r = dn, dn = mr(
          e.stateNode.containerInfo
        ), Ot(t, e, n), At(e), dn = r, je && lr && (ji = !0), je = a, _n = o;
        break;
      case 12:
        Ot(t, e, n), At(e);
        break;
      case 31:
        Ot(t, e, n), At(e), o & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Ui(e, t)));
        break;
      case 13:
        Ot(t, e, n), At(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Bi = Vt()), o & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Ui(e, t)));
        break;
      case 22:
        r = e.memoizedState !== null, f = a !== null && a.memoizedState !== null;
        var v = ht, C = Le, j = _n;
        ht = v || r, _n = j || r, Le = C || f, Ot(t, e, n), Le = C, _n = j, ht = v, At(e), o & 8192 && (t = e.stateNode, t._visibility = r ? t._visibility & -2 : t._visibility | 1, !r || a === null || f || ht || Le || (t = f || Le, n = ht, a = Le, ht = r || ht, Le = t, Ca(e, 2), ht = n, Le = a), !r && _n || Lu(e, r)), o & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, Ui(e, n))));
        break;
      case 19:
        Ot(t, e, n), At(e), o & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Ui(e, t)));
        break;
      case 30:
        o & 512 && (Le || a === null || wt(a, a.return)), o = rm(), r = lr, f = (n & 335544064) === n, v = e.memoizedProps, lr = f && Vn(
          v.default,
          v.update
        ) !== "none", Ot(t, e, n), At(e), f && a !== null && je && (e.flags |= 4), lr = r, je = o;
        break;
      case 21:
        break;
      case 7:
        o & 512 && (Le || a === null || wt(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        Ot(t, e, n), At(e);
    }
  }
  function At(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var n, a = e.return; a !== null; ) {
          if (_0(a)) {
            n = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var o = e.return; o !== null; ) {
          if (Nu(o)) {
            var r = o.stateNode;
            a === null ? a = [r] : a.push(r);
          }
          if (Eu(o)) break;
          o = o.return;
        }
        var f = a;
        if (n == null) throw Error(s(160));
        switch (n.tag) {
          case 27:
            var v = n.stateNode, C = Au(e);
            Ri(
              e,
              C,
              v,
              f
            );
            break;
          case 5:
            var j = n.stateNode;
            n.flags & 32 && (Ol(j, ""), n.flags &= -33);
            var B = Au(e);
            Ri(
              e,
              B,
              j,
              f
            );
            break;
          case 3:
          case 4:
            var K = n.stateNode.containerInfo, R = Au(e);
            Ru(
              e,
              R,
              K,
              f
            );
            break;
          default:
            throw Error(s(161));
        }
      } catch (H) {
        Ve(e, e.return, H);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function V0(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        V0(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, uo = !0, t.reset(), uo = !1), e = e.sibling;
      }
  }
  function Kl(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Y0(t, e), t = t.sibling;
    else z0(t);
  }
  function Y0(e, t) {
    var n = e.alternate;
    if (n === null) zu(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Hu = En = !1, T0(), Kl(t, e), !En && !ji) {
            if (e = Sn, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                n = e[a];
                var o = e[a + 1];
                Og(n, e[a + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + o + ")"
                  }
                );
              }
            e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), e.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Hu = !0;
          }
          Sn = null;
          break;
        case 5:
          Kl(t, e);
          break;
        case 4:
          a = En, En = !1, Kl(t, e), En && (ji = !0), En = a;
          break;
        case 22:
          e.memoizedState === null && (n.memoizedState !== null ? zu(e, !1) : Kl(t, e));
          break;
        case 30:
          a = En, o = T0(), En = !1, Kl(t, e), En && (e.flags |= 4);
          var r = e.memoizedProps, f = e.stateNode;
          t = Bn(r, f), f = Bn(n.memoizedProps, f);
          var v = Vn(r.default, r.update);
          v === "none" ? t = !1 : (r = n.memoizedState, n.memoizedState = null, n = e.child, kt = 0, t = ku(
            e,
            n,
            t,
            f,
            v,
            r,
            !0
          ), kt !== (r === null ? 0 : r.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (eo(
            e,
            e.memoizedProps.onUpdate
          ), Sn = o) : o !== null && (o.push.apply(o, Sn), Sn = o), En = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Kl(t, e);
      }
  }
  function Nn(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        M0(e, t.alternate, t), t = t.sibling;
  }
  function Ca(e, t) {
    for (e = e.child; e !== null; ) {
      var n = e, a = t;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Sa(4, n, n.return), Ca(
            n,
            a
          );
          break;
        case 1:
          wt(n, n.return);
          var o = n.stateNode;
          typeof o.componentWillUnmount == "function" && S0(
            n,
            n.return,
            o
          ), Ca(
            n,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Vg(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          wt(n, n.return), n.tag !== 5 && n.tag !== 27 || ar(n), Ca(
            n,
            a
          );
          break;
        case 6:
          ar(n);
          break;
        case 26:
          wt(n, n.return), o = n.stateNode, n.memoizedState !== null || o === null || Le || o.parentNode.removeChild(o), Ca(
            n,
            a
          );
          break;
        case 22:
          n.memoizedState === null && Ca(
            n,
            a
          );
          break;
        case 30:
          wt(n, n.return), Ca(
            n,
            a
          );
          break;
        case 7:
          wt(n, n.return);
        default:
          Ca(
            n,
            a
          );
      }
      e = e.sibling;
    }
  }
  function mn(e, t, n) {
    for (n = (t.subtreeFlags & 8772) !== 0 ? n : n & -2, t = t.child; t !== null; ) {
      var a = t.alternate, o = e, r = t, f = r.flags, v = (n & 1) !== 0;
      switch (r.tag) {
        case 0:
        case 11:
        case 15:
          mn(
            o,
            r,
            n
          ), nr(4, r);
          break;
        case 1:
          if (mn(
            o,
            r,
            n
          ), a = r, o = a.stateNode, typeof o.componentDidMount == "function")
            try {
              o.componentDidMount();
            } catch (B) {
              Ve(a, a.return, B);
            }
          if (a = r, o = a.updateQueue, o !== null) {
            var C = a.stateNode;
            try {
              var j = o.shared.hiddenCallbacks;
              if (j !== null)
                for (o.shared.hiddenCallbacks = null, o = 0; o < j.length; o++)
                  ch(j[o], C);
            } catch (B) {
              Ve(a, a.return, B);
            }
          }
          v && f & 64 && w0(r), wn(r, r.return);
          break;
        case 27:
          (n & 2) !== 0 && E0(r);
        case 5:
          r.tag !== 5 && r.tag !== 27 || C0(r), mn(
            o,
            r,
            n
          ), v && a === null && f & 4 && Tu(r), wn(r, r.return);
          break;
        case 6:
          C0(r);
          break;
        case 26:
          C = r.stateNode, r.memoizedState !== null || C === null || ht || _f(
            mr(C.ownerDocument),
            r.type,
            C
          ), mn(
            o,
            r,
            n
          ), v && a === null && f & 4 && Tu(r), wn(r, r.return);
          break;
        case 12:
          mn(
            o,
            r,
            n
          );
          break;
        case 31:
          mn(
            o,
            r,
            n
          ), v && f & 4 && H0(o, r);
          break;
        case 13:
          mn(
            o,
            r,
            n
          ), v && f & 4 && L0(o, r);
          break;
        case 22:
          r.memoizedState === null && mn(
            o,
            r,
            n
          ), wn(r, r.return);
          break;
        case 30:
          mn(
            o,
            r,
            n
          ), wn(r, r.return);
          break;
        case 7:
          wn(r, r.return);
        default:
          mn(
            o,
            r,
            n
          );
      }
      t = t.sibling;
    }
  }
  function Vu(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Go(n));
  }
  function Yu(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Go(e));
  }
  function on(e, t, n, a) {
    var o = (n & 335544064) === n;
    if (t.subtreeFlags & (o ? 10262 : 10256))
      for (t = t.child; t !== null; )
        q0(
          e,
          t,
          n,
          a
        ), t = t.sibling;
    else o && R0(t);
  }
  function q0(e, t, n, a) {
    var o = (n & 335544064) === n;
    o && t.alternate === null && t.return !== null && t.return.alternate !== null && Mi(t);
    var r = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        on(
          e,
          t,
          n,
          a
        ), r & 2048 && nr(9, t);
        break;
      case 1:
        on(
          e,
          t,
          n,
          a
        );
        break;
      case 3:
        on(
          e,
          t,
          n,
          a
        ), o && Hu && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), r & 2048 && (r = null, t.alternate !== null && (r = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== r && (t.refCount++, r != null && Go(r)));
        break;
      case 12:
        if (r & 2048) {
          on(
            e,
            t,
            n,
            a
          ), r = t.stateNode;
          try {
            var f = t.memoizedProps, v = f.id, C = f.onPostCommit;
            typeof C == "function" && C(
              v,
              t.alternate === null ? "mount" : "update",
              r.passiveEffectDuration,
              -0
            );
          } catch (j) {
            Ve(t, t.return, j);
          }
        } else
          on(
            e,
            t,
            n,
            a
          );
        break;
      case 31:
        on(
          e,
          t,
          n,
          a
        );
        break;
      case 13:
        on(
          e,
          t,
          n,
          a
        );
        break;
      case 23:
        break;
      case 22:
        f = t.stateNode, v = t.alternate, t.memoizedState !== null ? (o && v !== null && v.memoizedState === null && Mi(v), f._visibility & 2 ? on(
          e,
          t,
          n,
          a
        ) : or(
          e,
          t
        )) : (o && v !== null && v.memoizedState !== null && Mi(t), f._visibility & 2 ? on(
          e,
          t,
          n,
          a
        ) : (f._visibility |= 2, Pl(
          e,
          t,
          n,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), r & 2048 && Vu(v, t);
        break;
      case 24:
        on(
          e,
          t,
          n,
          a
        ), r & 2048 && Yu(t.alternate, t);
        break;
      case 30:
        o && (r = t.alternate, r !== null && (Cn(r.child, !0), Cn(t.child, !0))), on(
          e,
          t,
          n,
          a
        );
        break;
      default:
        on(
          e,
          t,
          n,
          a
        );
    }
  }
  function Pl(e, t, n, a, o) {
    for (o = o && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var r = e, f = t, v = n, C = a, j = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          Pl(
            r,
            f,
            v,
            C,
            o
          ), nr(8, f);
          break;
        case 23:
          break;
        case 22:
          var B = f.stateNode;
          f.memoizedState !== null ? B._visibility & 2 ? Pl(
            r,
            f,
            v,
            C,
            o
          ) : or(
            r,
            f
          ) : (B._visibility |= 2, Pl(
            r,
            f,
            v,
            C,
            o
          )), o && j & 2048 && Vu(
            f.alternate,
            f
          );
          break;
        case 24:
          Pl(
            r,
            f,
            v,
            C,
            o
          ), o && j & 2048 && Yu(f.alternate, f);
          break;
        default:
          Pl(
            r,
            f,
            v,
            C,
            o
          );
      }
      t = t.sibling;
    }
  }
  function or(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e, a = t, o = a.flags;
        switch (a.tag) {
          case 22:
            or(n, a), o & 2048 && Vu(
              a.alternate,
              a
            );
            break;
          case 24:
            or(n, a), o & 2048 && Yu(a.alternate, a);
            break;
          default:
            or(n, a);
        }
        t = t.sibling;
      }
  }
  var sl = 8192;
  function cl(e, t, n) {
    if (e.subtreeFlags & sl)
      for (e = e.child; e !== null; )
        G0(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function G0(e, t, n) {
    switch (e.tag) {
      case 26:
        cl(
          e,
          t,
          n
        ), e.flags & sl && (e.memoizedState !== null ? pw(
          n,
          dn,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && Jg(n, e)));
        break;
      case 5:
        cl(
          e,
          t,
          n
        ), e.flags & sl && (e = e.stateNode, (t & 335544128) === t && Jg(n, e));
        break;
      case 3:
      case 4:
        var a = dn;
        dn = mr(e.stateNode.containerInfo), cl(
          e,
          t,
          n
        ), dn = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = sl, sl = 16777216, cl(
          e,
          t,
          n
        ), sl = a) : cl(
          e,
          t,
          n
        ));
        break;
      case 30:
        if ((e.flags & sl) !== 0 && (a = e.memoizedProps.name, a != null && a !== "auto")) {
          var o = e.stateNode;
          o.paired = null, Zt === null && (Zt = /* @__PURE__ */ new Map()), Zt.set(a, o);
        }
        cl(
          e,
          t,
          n
        );
        break;
      default:
        cl(
          e,
          t,
          n
        );
    }
  }
  function X0(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function rr(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          gt = a, Z0(
            a,
            e
          );
        }
      X0(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Q0(e), e = e.sibling;
  }
  function Q0(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        rr(e), e.flags & 2048 && Sa(9, e, e.return);
        break;
      case 3:
        rr(e);
        break;
      case 12:
        rr(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Hi(e)) : rr(e);
        break;
      default:
        rr(e);
    }
  }
  function Hi(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          gt = a, Z0(
            a,
            e
          );
        }
      X0(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Sa(8, t, t.return), Hi(t);
          break;
        case 22:
          n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Hi(t));
          break;
        default:
          Hi(t);
      }
      e = e.sibling;
    }
  }
  function Z0(e, t) {
    for (; gt !== null; ) {
      var n = gt;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Sa(8, n, t);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var a = n.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Go(n.memoizedState.cache);
      }
      if (a = n.child, a !== null) a.return = n, gt = a;
      else
        e: for (n = e; gt !== null; ) {
          a = gt;
          var o = a.sibling, r = a.return;
          if (k0(a), a === n) {
            gt = null;
            break e;
          }
          if (o !== null) {
            o.return = r, gt = o;
            break e;
          }
          gt = r;
        }
    }
  }
  var f1 = {
    getCacheForType: function(e) {
      var t = yt(lt), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return yt(lt).controller.signal;
    }
  }, d1 = typeof WeakMap == "function" ? WeakMap : Map, Ue = 0, Qe = null, Ne = null, Ae = 0, Be = 0, Kt = null, _a = !1, Il = !1, qu = !1, In = 0, et = 0, Ea = 0, ul = 0, Li = 0, Pt = 0, Jl = 0, ir = null, Ht = null, Gu = !1, Bi = 0, K0 = 0, Vi = 1 / 0, Yi = null, Na = null, Je = 0, hn = null, fl = null, Tn = 0, Xu = 0, Qu = null, P0 = null, Fl = null, $l = null, Wl = null, sr = 0, qi = null;
  function It() {
    return (Ue & 2) !== 0 && Ae !== 0 ? Ae & -Ae : W.T !== null ? tf() : Fd();
  }
  function I0() {
    if (Pt === 0)
      if ((Ae & 536870912) === 0 || _e) {
        var e = Ur;
        Ur <<= 1, (Ur & 3932160) === 0 && (Ur = 262144), Pt = e;
      } else Pt = 536870912;
    return e = bt.current, e !== null && (e.flags |= 32), Pt;
  }
  function eo(e, t) {
    if (t != null) {
      var n = e.stateNode, a = n.ref;
      a === null && (a = n.ref = Ag(
        Bn(e.memoizedProps, n)
      )), $l === null && ($l = []), $l.push(t.bind(null, a));
    }
  }
  function Lt(e, t, n) {
    (e === Qe && (Be === 2 || Be === 9) || e.cancelPendingCommit !== null) && (to(e, 0), Ta(
      e,
      Ae,
      Pt,
      !1
    )), Ao(e, n), ((Ue & 2) === 0 || e !== Qe) && (e === Qe && ((Ue & 2) === 0 && (ul |= n), et === 4 && Ta(
      e,
      Ae,
      Pt,
      !1
    )), On(e));
  }
  function J0(e, t, n) {
    if ((Ue & 6) !== 0) throw Error(s(327));
    var a = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Oo(e, t), o = a ? g1(e, t) : Ku(e, t, !0), r = a;
    do {
      if (o === 0) {
        Il && !a && Ta(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, r && !m1(n)) {
          o = Ku(e, t, !1), r = !1;
          continue;
        }
        if (o === 2) {
          if (r = t, e.errorRecoveryDisabledLanes & r)
            var f = 0;
          else
            f = e.pendingLanes & -536870913, f = f !== 0 ? f : f & 536870912 ? 536870912 : 0;
          if (f !== 0) {
            t = f;
            e: {
              var v = e;
              o = ir;
              var C = v.current.memoizedState.isDehydrated;
              if (C && (to(v, f).flags |= 256), f = Ku(
                v,
                f,
                !1
              ), f !== 2 && f !== 6) {
                if (qu && !C) {
                  v.errorRecoveryDisabledLanes |= r, ul |= r, o = 4;
                  break e;
                }
                r = Ht, Ht = o, r !== null && (Ht === null ? Ht = r : Ht.push.apply(
                  Ht,
                  r
                ));
              }
              o = f;
            }
            if (r = !1, o !== 2) continue;
          }
        }
        if (o === 1) {
          to(e, 0), Ta(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, r = o, r) {
            case 0:
            case 1:
              throw Error(s(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Ta(
                a,
                t,
                Pt,
                !_a
              );
              break e;
            case 2:
              Ht = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(s(329));
          }
          if ((t & 62914560) === t && (o = Bi + 300 - Vt(), 10 < o)) {
            if (Ta(
              a,
              t,
              Pt,
              !_a
            ), Lr(a, 0, !0) !== 0) break e;
            Tn = t, a.timeoutHandle = mf(
              F0.bind(
                null,
                a,
                n,
                Ht,
                Yi,
                Gu,
                t,
                Pt,
                ul,
                Jl,
                _a,
                r,
                "Throttled",
                -0,
                0
              ),
              o
            );
            break e;
          }
          F0(
            a,
            n,
            Ht,
            Yi,
            Gu,
            t,
            Pt,
            ul,
            Jl,
            _a,
            r,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    On(e);
  }
  function F0(e, t, n, a, o, r, f, v, C, j, B, K, R, H) {
    e.timeoutHandle = -1;
    var ne = t.subtreeFlags, de = (r & 335544064) === r;
    if (K = null, (de || ne & 8192 || (ne & 16785408) === 16785408) && (K = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: yn
    }, Zt = null, G0(
      t,
      r,
      K
    ), de && (ne = K, de = e.containerInfo, de = (de.nodeType === 9 ? de : de.ownerDocument).__reactViewTransition, de != null && (ne.count++, ne.waitingForViewTransition = !0, ne = pr.bind(ne), de.finished.then(ne, ne))), ne = (r & 62914560) === r ? Bi - Vt() : (r & 4194048) === r ? K0 - Vt() : 0, ne = vw(
      K,
      ne
    ), ne !== null)) {
      Tn = r, e.cancelPendingCommit = ne(
        og.bind(
          null,
          e,
          t,
          r,
          n,
          a,
          o,
          f,
          v,
          C,
          j,
          B,
          K,
          null,
          R,
          H
        )
      ), Ta(e, r, f, !j);
      return;
    }
    og(
      e,
      t,
      r,
      n,
      a,
      o,
      f,
      v,
      C,
      j,
      B,
      K
    );
  }
  function m1(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var a = 0; a < n.length; a++) {
          var o = n[a], r = o.getSnapshot;
          o = o.value;
          try {
            if (!Xt(r(), o)) return !1;
          } catch {
            return !1;
          }
        }
      if (n = t.child, t.subtreeFlags & 16384 && n !== null)
        n.return = t, t = n;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Ta(e, t, n, a) {
    t = Zd(e, t), t &= ~Li, t &= ~ul, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var o = t; 0 < o; ) {
      var r = 31 - qt(o), f = 1 << r;
      a[r] = -1, o &= ~f;
    }
    n !== 0 && Pd(e, n, t);
  }
  function Gi() {
    return (Ue & 6) === 0 ? (cr(0), !1) : !0;
  }
  function Zu() {
    if (Ne !== null) {
      if (Be === 0)
        var e = Ne.return;
      else
        e = Ne, Gn = $a = null, eu(e), Yl = null, Zo = 0, e = Ne;
      for (; e !== null; )
        x0(e.alternate, e), e = e.return;
      Ne = null;
    }
  }
  function to(e, t) {
    var n = e.timeoutHandle;
    return n !== -1 && (e.timeoutHandle = -1, H1(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Tn = 0, Zu(), Qe = e, Ne = n = Yn(e.current, null), Ae = t, Be = 0, Kt = null, _a = !1, Il = Oo(e, t), qu = !1, Jl = Pt = Li = ul = Ea = et = 0, Ht = ir = null, Gu = !1, In = Zd(e, t), Fr(), n;
  }
  function $0(e, t) {
    Se = null, W.H = Si, t === Vl || t === si ? (t = oh(), Be = 3) : t === Yc ? (t = oh(), Be = 4) : Be = t === gu ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Kt = t, Ne === null && (et = 1, Ci(
      e,
      tn(t, e.current)
    ));
  }
  function W0() {
    var e = bt.current;
    return e === null ? !0 : (Ae & 4194048) === Ae ? Et === null : (Ae & 62914560) === Ae || (Ae & 536870912) !== 0 ? e === Et : !1;
  }
  function eg() {
    var e = W.H;
    return W.H = Si, e === null ? Si : e;
  }
  function tg() {
    var e = W.A;
    return W.A = f1, e;
  }
  function Xi() {
    et = 4, _a || (Ae & 4194048) !== Ae && bt.current !== null || (Il = !0), (Ea & 134217727) === 0 && (ul & 134217727) === 0 || Qe === null || Ta(
      Qe,
      Ae,
      Pt,
      !1
    );
  }
  function Ku(e, t, n) {
    var a = Ue;
    Ue |= 2;
    var o = eg(), r = tg();
    (Qe !== e || Ae !== t) && (Yi = null, to(e, t)), t = !1;
    var f = et;
    e: do
      try {
        if (Be !== 0 && Ne !== null) {
          var v = Ne, C = Kt;
          switch (Be) {
            case 8:
              Zu(), f = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              bt.current === null && (t = !0);
              var j = Be;
              if (Be = 0, Kt = null, no(e, v, C, j), n && Il) {
                f = 0;
                break e;
              }
              break;
            default:
              j = Be, Be = 0, Kt = null, no(e, v, C, j);
          }
        }
        h1(), f = et;
        break;
      } catch (B) {
        $0(e, B);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Gn = $a = null, Ue = a, W.H = o, W.A = r, Ne === null && (Qe = null, Ae = 0, Fr()), f;
  }
  function h1() {
    for (; Ne !== null; ) ng(Ne);
  }
  function g1(e, t) {
    var n = Ue;
    Ue |= 2;
    var a = eg(), o = tg();
    Qe !== e || Ae !== t ? (Yi = null, Vi = Vt() + 500, to(e, t)) : Il = Oo(
      e,
      t
    );
    e: do
      try {
        if (Be !== 0 && Ne !== null) {
          t = Ne;
          var r = Kt;
          t: switch (Be) {
            case 1:
              Be = 0, Kt = null, no(e, t, r, 1);
              break;
            case 2:
            case 9:
              if (ah(r)) {
                Be = 0, Kt = null, ag(t);
                break;
              }
              t = function() {
                Be !== 2 && Be !== 9 || Qe !== e || (Be = 7), On(e);
              }, r.then(t, t);
              break e;
            case 3:
              Be = 7;
              break e;
            case 4:
              Be = 5;
              break e;
            case 7:
              ah(r) ? (Be = 0, Kt = null, ag(t)) : (Be = 0, Kt = null, no(e, t, r, 7));
              break;
            case 5:
              var f = null;
              switch (Ne.tag) {
                case 26:
                  f = Ne.memoizedState;
                case 5:
                case 27:
                  var v = Ne;
                  if (f ? Pg(f) : v.stateNode.complete) {
                    Be = 0, Kt = null;
                    var C = v.sibling;
                    if (C !== null) Ne = C;
                    else {
                      var j = v.return;
                      j !== null ? (Ne = j, Qi(j)) : Ne = null;
                    }
                    break t;
                  }
              }
              Be = 0, Kt = null, no(e, t, r, 5);
              break;
            case 6:
              Be = 0, Kt = null, no(e, t, r, 6);
              break;
            case 8:
              Zu(), et = 6;
              break e;
            default:
              throw Error(s(462));
          }
        }
        p1();
        break;
      } catch (B) {
        $0(e, B);
      }
    while (!0);
    return Gn = $a = null, W.H = a, W.A = o, Ue = n, Ne !== null ? 0 : (Qe = null, Ae = 0, Fr(), et);
  }
  function p1() {
    for (; Ne !== null && !Mb(); )
      ng(Ne);
  }
  function ng(e) {
    var t = y0(e.alternate, e, In);
    e.memoizedProps = e.pendingProps, t === null ? Qi(e) : Ne = t;
  }
  function ag(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = f0(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Ae
        );
        break;
      case 11:
        t = f0(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Ae
        );
        break;
      case 5:
        eu(t);
        var a = t;
        a === mt && (_e ? (ai(a), a.tag === 5 && a.stateNode != null && (Ze = a.stateNode)) : (ai(a), _e = !0));
      default:
        x0(n, t), t = Ne = Zm(t, In), t = y0(n, t, In);
    }
    e.memoizedProps = e.pendingProps, t === null ? Qi(e) : Ne = t;
  }
  function no(e, t, n, a) {
    Gn = $a = null, eu(t), Yl = null, Zo = 0;
    var o = t.return;
    try {
      if (a1(
        e,
        o,
        t,
        n,
        Ae
      )) {
        et = 1, Ci(
          e,
          tn(n, e.current)
        ), Ne = null;
        return;
      }
    } catch (r) {
      if (o !== null) throw Ne = o, r;
      et = 1, Ci(
        e,
        tn(n, e.current)
      ), Ne = null;
      return;
    }
    t.flags & 32768 ? (_e || a === 1 ? e = !0 : Il || (Ae & 536870912) !== 0 ? e = !1 : (_a = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = bt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), lg(t, e)) : Qi(t);
  }
  function Qi(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        lg(
          t,
          _a
        );
        return;
      }
      e = t.return;
      var n = i1(
        t.alternate,
        t,
        In
      );
      if (n !== null) {
        Ne = n;
        return;
      }
      if (t = t.sibling, t !== null) {
        Ne = t;
        return;
      }
      Ne = t = e;
    } while (t !== null);
    et === 0 && (et = 5);
  }
  function lg(e, t) {
    do {
      var n = s1(e.alternate, e);
      if (n !== null) {
        n.flags &= 32767, Ne = n;
        return;
      }
      if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
        Ne = e;
        return;
      }
      Ne = e = n;
    } while (e !== null);
    et = 6, Ne = null;
  }
  function og(e, t, n, a, o, r, f, v, C, j, B, K) {
    e.cancelPendingCommit = null;
    do
      Zi();
    while (Je !== 0);
    if ((Ue & 6) !== 0) throw Error(s(327));
    if (t !== null) {
      if (t === e.current) throw Error(s(177));
      e === Qe && (Ne = Qe = null, Ae = 0), fl = t, hn = e, Tn = n, Qu = o, P0 = a, v1(
        e,
        t,
        n,
        f,
        v,
        C,
        K
      );
    }
  }
  function v1(e, t, n, a, o, r, f) {
    var v = t.lanes | t.childLanes;
    if (Xu = v, v |= Oc, Gb(
      e,
      n,
      v,
      a,
      o,
      r
    ), $l = null, (n & 335544064) === n ? (Wl = Qx(e), a = 10262) : (Wl = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, C1(jr, function() {
      return Fu(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), zi = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = W.T, W.T = null, o = oe.p, oe.p = 2, r = Ue, Ue |= 4;
      try {
        c1(e, t, n);
      } finally {
        Ue = r, oe.p = o, W.T = a;
      }
    }
    Je = 1, zi ? Fl = G1(
      f,
      e.containerInfo,
      Wl,
      Pu,
      Iu,
      b1,
      Ju,
      Fu,
      y1
    ) : (Pu(), Iu(), Ju());
  }
  function y1(e) {
    if (Je !== 0) {
      var t = hn.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function b1() {
    Je === 3 && (Je = 0, Y0(fl, hn), Je = 4);
  }
  function Pu() {
    if (Je === 1) {
      Je = 0;
      var e = hn, t = fl, n = Tn, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = W.T, W.T = null;
        var o = oe.p;
        oe.p = 2;
        var r = Ue;
        Ue |= 4;
        try {
          lr = ji = !1, B0(t, e, n), n = uf;
          var f = Um(e.containerInfo), v = n.focusedElem, C = n.selectionRange;
          if (f !== v && v && v.ownerDocument && km(
            v.ownerDocument.documentElement,
            v
          )) {
            if (C !== null && Cc(v)) {
              var j = C.start, B = C.end;
              if (B === void 0 && (B = j), "selectionStart" in v)
                v.selectionStart = j, v.selectionEnd = Math.min(
                  B,
                  v.value.length
                );
              else {
                var K = v.ownerDocument || document, R = K && K.defaultView || window;
                if (R.getSelection) {
                  var H = R.getSelection(), ne = v.textContent.length, de = Math.min(C.start, ne), Ce = C.end === void 0 ? de : Math.min(C.end, ne);
                  !H.extend && de > Ce && (f = Ce, Ce = de, de = f);
                  var M = jm(
                    v,
                    de
                  ), N = jm(
                    v,
                    Ce
                  );
                  if (M && N && (H.rangeCount !== 1 || H.anchorNode !== M.node || H.anchorOffset !== M.offset || H.focusNode !== N.node || H.focusOffset !== N.offset)) {
                    var U = K.createRange();
                    U.setStart(M.node, M.offset), H.removeAllRanges(), de > Ce ? (H.addRange(U), H.extend(N.node, N.offset)) : (U.setEnd(N.node, N.offset), H.addRange(U));
                  }
                }
              }
            }
            for (K = [], H = v; H = H.parentNode; )
              H.nodeType === 1 && K.push({
                element: H,
                left: H.scrollLeft,
                top: H.scrollTop
              });
            for (typeof v.focus == "function" && v.focus(), v = 0; v < K.length; v++) {
              var Z = K[v];
              Z.element.scrollLeft = Z.left, Z.element.scrollTop = Z.top;
            }
          }
          uo = !!cf, uf = cf = null;
        } finally {
          Ue = r, oe.p = o, W.T = a;
        }
      }
      e.current = t, Je = 2;
    }
  }
  function Iu() {
    if (Je === 2) {
      Je = 0;
      var e = hn, t = fl, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = W.T, W.T = null;
        var a = oe.p;
        oe.p = 2;
        var o = Ue;
        Ue |= 4;
        try {
          M0(e, t.alternate, t);
        } finally {
          Ue = o, oe.p = a, W.T = n;
        }
      }
      Je = 3;
    }
  }
  function Ju() {
    if (Je === 4 || Je === 3) {
      Je = 0;
      var e = Fl;
      Fl = null, jb();
      var t = hn, n = fl, a = Tn, o = P0, r = (a & 335544064) === a ? 10262 : 10256;
      if ((n.subtreeFlags & r) !== 0 || (n.flags & r) !== 0 ? Je = 5 : (Je = 0, fl = hn = null, rg(t, t.pendingLanes)), r = t.pendingLanes, r === 0 && (Na = null), oc(a), n = n.stateNode, Yt && typeof Yt.onCommitFiberRoot == "function")
        try {
          Yt.onCommitFiberRoot(
            To,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (o !== null) {
        n = W.T, r = oe.p, oe.p = 2, W.T = null;
        try {
          for (var f = t.onRecoverableError, v = 0; v < o.length; v++) {
            var C = o[v];
            f(C.value, {
              componentStack: C.stack
            });
          }
        } finally {
          W.T = n, oe.p = r;
        }
      }
      if (o = $l, f = Wl, Wl = null, o !== null && ($l = null, f === null && (f = []), e !== null))
        for (C = 0; C < o.length; C++)
          n = (0, o[C])(
            f
          ), n !== void 0 && e.finished.finally(n);
      (Tn & 3) !== 0 && Zi(), On(t), r = t.pendingLanes, (a & 261930) !== 0 && (r & 42) !== 0 ? t === qi ? sr++ : (sr = 0, qi = t) : (sr = 0, qi = null), cr(0);
    }
  }
  function rg(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Go(t)));
  }
  function Zi() {
    return Fl !== null && (Fl.skipTransition(), Fl = null), Pu(), Iu(), Ju(), Fu();
  }
  function Fu() {
    if (Je !== 5) return !1;
    var e = hn, t = Xu;
    Xu = 0;
    var n = oc(Tn), a = W.T, o = oe.p;
    try {
      oe.p = 32 > n ? 32 : n, W.T = null, n = Qu, Qu = null;
      var r = hn, f = Tn;
      if (Je = 0, fl = hn = null, Tn = 0, (Ue & 6) !== 0) throw Error(s(331));
      var v = Ue;
      if (Ue |= 4, Q0(r.current), q0(
        r,
        r.current,
        f,
        n
      ), Ue = v, cr(0, !1), Yt && typeof Yt.onPostCommitFiberRoot == "function")
        try {
          Yt.onPostCommitFiberRoot(To, r);
        } catch {
        }
      return !0;
    } finally {
      oe.p = o, W.T = a, rg(e, t);
    }
  }
  function ig(e, t, n) {
    t = tn(n, t), t = hu(e.stateNode, t, 2), e = ya(e, t, 2), e !== null && (Ao(e, 2), On(e));
  }
  function Ve(e, t, n) {
    if (e.tag === 3)
      ig(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          ig(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Na === null || !Na.has(a))) {
            e = tn(n, e), n = a0(2), a = ya(t, n, 2), a !== null && (l0(
              n,
              a,
              t,
              e
            ), Ao(a, 2), On(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function $u(e, t, n) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new d1();
      var o = /* @__PURE__ */ new Set();
      a.set(t, o);
    } else
      o = a.get(t), o === void 0 && (o = /* @__PURE__ */ new Set(), a.set(t, o));
    o.has(n) || (qu = !0, o.add(n), e = x1.bind(null, e, t, n), t.then(e, e));
  }
  function x1(e, t, n) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Qe === e && (Ae & n) === n && ((et === 4 || et === 3 && (Ae & 62914560) === Ae && 300 > Vt() - Bi) && (Ue & 2) === 0 ? to(e, 0) : Li |= n, Jl === Ae && (Jl = 0)), On(e);
  }
  function sg(e, t) {
    t === 0 && (t = Kd()), e = Ia(e, t), e !== null && (Ao(e, t), On(e));
  }
  function w1(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), sg(e, n);
  }
  function S1(e, t) {
    var n = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode, o = e.memoizedState;
        o !== null && (n = o.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(s(314));
    }
    a !== null && a.delete(t), sg(e, n);
  }
  function C1(e, t) {
    return tc(e, t);
  }
  var ao = null, lo = null, Wu = !1, Ki = !1, ef = !1, Oa = 0;
  function On(e) {
    e !== lo && e.next === null && (lo === null ? ao = lo = e : lo = lo.next = e), Ki = !0, Wu || (Wu = !0, E1());
  }
  function cr(e, t) {
    if (!ef && Ki) {
      ef = !0;
      do
        for (var n = !1, a = ao; a !== null; ) {
          if (e !== 0) {
            var o = a.pendingLanes;
            if (o === 0) var r = 0;
            else {
              var f = a.suspendedLanes, v = a.pingedLanes;
              r = (1 << 31 - qt(42 | e) + 1) - 1, r &= o & ~(f & ~v), r = r & 201326741 ? r & 201326741 | 1 : r ? r | 2 : 0;
            }
            r !== 0 && (n = !0, dg(a, r));
          } else
            r = Ae, r = Lr(
              a,
              a === Qe ? r : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (r & 3) === 0 || Oo(a, r) || (n = !0, dg(a, r));
          a = a.next;
        }
      while (n);
      ef = !1;
    }
  }
  function _1() {
    cg();
  }
  function cg() {
    Ki = Wu = !1;
    var e = 0;
    Oa !== 0 && U1() && (e = Oa);
    for (var t = Vt(), n = null, a = ao; a !== null; ) {
      var o = a.next, r = ug(a, t);
      r === 0 ? (a.next = null, n === null ? ao = o : n.next = o, o === null && (lo = n)) : (n = a, (e !== 0 || (r & 3) !== 0) && (Ki = !0)), a = o;
    }
    Je !== 0 && Je !== 5 || cr(e), Oa !== 0 && (Oa = 0);
  }
  function ug(e, t) {
    for (var n = e.suspendedLanes, a = e.pingedLanes, o = e.expirationTimes, r = e.pendingLanes & -62914561; 0 < r; ) {
      var f = 31 - qt(r), v = 1 << f, C = o[f];
      C === -1 ? ((v & n) === 0 || (v & a) !== 0) && (o[f] = qb(v, t)) : C <= t && (e.expiredLanes |= v), r &= ~v;
    }
    if (t = Qe, n = Ae, n = Lr(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, n === 0 || e === t && (Be === 2 || Be === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && nc(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || Oo(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (a !== null && nc(a), oc(n)) {
        case 2:
        case 8:
          n = Xd;
          break;
        case 32:
          n = jr;
          break;
        case 268435456:
          n = Qd;
          break;
        default:
          n = jr;
      }
      return a = fg.bind(null, e), n = tc(n, a), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return a !== null && a !== null && nc(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function fg(e, t) {
    if (Je !== 0 && Je !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (Zi() && e.callbackNode !== n)
      return null;
    var a = Ae;
    return a = Lr(
      e,
      e === Qe ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (J0(e, a, t), ug(e, Vt()), e.callbackNode != null && e.callbackNode === n ? fg.bind(null, e) : null);
  }
  function dg(e, t) {
    if (Zi()) return null;
    J0(e, t, !0);
  }
  function E1() {
    L1(function() {
      (Ue & 6) !== 0 ? tc(
        Gd,
        _1
      ) : cg();
    });
  }
  function tf() {
    if (Oa === 0) {
      var e = tl;
      e === 0 && (e = kr, kr <<= 1, (kr & 261888) === 0 && (kr = 256)), Oa = e;
    }
    return Oa;
  }
  function mg(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Gr(e);
  }
  function N1(e, t, n, a, o) {
    if (t === "submit" && n && n.stateNode === o) {
      var r = mg(
        (o[Mt] || null).action
      ), f = a.submitter;
      f && (t = (t = f[Mt] || null) ? mg(t.formAction) : f.getAttribute("formAction"), t !== null && (r = t, f = null));
      var v = new Kr(
        "action",
        "action",
        null,
        a,
        o
      );
      e.push({
        event: v,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Oa !== 0) {
                  var C = new FormData(o, f);
                  cu(
                    n,
                    {
                      pending: !0,
                      data: C,
                      method: o.method,
                      action: r
                    },
                    null,
                    C
                  );
                }
              } else
                typeof r == "function" && (v.preventDefault(), C = new FormData(o, f), cu(
                  n,
                  {
                    pending: !0,
                    data: C,
                    method: o.method,
                    action: r
                  },
                  r,
                  C
                ));
            },
            currentTarget: o
          }
        ]
      });
    }
  }
  for (var nf = 0; nf < Tc.length; nf++) {
    var af = Tc[nf], T1 = af.toLowerCase(), O1 = af[0].toUpperCase() + af.slice(1);
    un(
      T1,
      "on" + O1
    );
  }
  un(Bm, "onAnimationEnd"), un(Vm, "onAnimationIteration"), un(Ym, "onAnimationStart"), un("dblclick", "onDoubleClick"), un("focusin", "onFocus"), un("focusout", "onBlur"), un(Hx, "onTransitionRun"), un(Lx, "onTransitionStart"), un(Bx, "onTransitionCancel"), un(qm, "onTransitionEnd"), Nl("onMouseEnter", ["mouseout", "mouseover"]), Nl("onMouseLeave", ["mouseout", "mouseover"]), Nl("onPointerEnter", ["pointerout", "pointerover"]), Nl("onPointerLeave", ["pointerout", "pointerover"]), Za(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Za(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Za("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Za(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Za(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Za(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var ur = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), A1 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ur)
  );
  function hg(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var a = e[n], o = a.event;
      a = a.listeners;
      e: {
        var r = void 0;
        if (t)
          for (var f = a.length - 1; 0 <= f; f--) {
            var v = a[f], C = v.instance, j = v.currentTarget;
            if (v = v.listener, C !== r && o.isPropagationStopped())
              break e;
            r = v, o.currentTarget = j;
            try {
              r(o);
            } catch (B) {
              Jr(B);
            }
            o.currentTarget = null, r = C;
          }
        else
          for (f = 0; f < a.length; f++) {
            if (v = a[f], C = v.instance, j = v.currentTarget, v = v.listener, C !== r && o.isPropagationStopped())
              break e;
            r = v, o.currentTarget = j;
            try {
              r(o);
            } catch (B) {
              Jr(B);
            }
            o.currentTarget = null, r = C;
          }
      }
    }
  }
  function Te(e, t) {
    var n = t[Wd];
    n === void 0 && (n = t[Wd] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    n.has(a) || (gg(t, e, 2, !1), n.add(a));
  }
  function lf(e, t, n) {
    var a = 0;
    t && (a |= 4), gg(
      n,
      e,
      a,
      t
    );
  }
  var Pi = "_reactListening" + Math.random().toString(36).slice(2);
  function of(e) {
    if (!e[Pi]) {
      e[Pi] = !0, nm.forEach(function(n) {
        n !== "selectionchange" && (A1.has(n) || lf(n, !1, e), lf(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Pi] || (t[Pi] = !0, lf("selectionchange", !1, t));
    }
  }
  function gg(e, t, n, a) {
    switch (lp(t)) {
      case 2:
        var o = ww;
        break;
      case 8:
        o = Sw;
        break;
      default:
        o = Nf;
    }
    n = o.bind(
      null,
      t,
      n,
      e
    ), o = void 0, !mc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (o = !0), a ? o !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: o
    }) : e.addEventListener(t, n, !0) : o !== void 0 ? e.addEventListener(t, n, {
      passive: o
    }) : e.addEventListener(t, n, !1);
  }
  function rf(e, t, n, a, o) {
    var r = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var f = a.tag;
        if (f === 3 || f === 4) {
          var v = a.stateNode.containerInfo;
          if (v === o) break;
          if (f === 4)
            for (f = a.return; f !== null; ) {
              var C = f.tag;
              if ((C === 3 || C === 4) && f.stateNode.containerInfo === o)
                return;
              f = f.return;
            }
          for (; v !== null; ) {
            if (f = Qa(v), f === null) return;
            if (C = f.tag, C === 5 || C === 6 || C === 26 || C === 27) {
              a = r = f;
              continue e;
            }
            v = v.parentNode;
          }
        }
        a = a.return;
      }
    gm(function() {
      var j = r, B = fc(n), K = [];
      e: {
        var R = Gm.get(e);
        if (R !== void 0) {
          var H = Kr, ne = e;
          switch (e) {
            case "keypress":
              if (Qr(n) === 0) break e;
            case "keydown":
            case "keyup":
              H = mx;
              break;
            case "focusin":
              ne = "focus", H = vc;
              break;
            case "focusout":
              ne = "blur", H = vc;
              break;
            case "beforeblur":
            case "afterblur":
              H = vc;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              H = ym;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              H = tx;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              H = yx;
              break;
            case Bm:
            case Vm:
            case Ym:
              H = lx;
              break;
            case qm:
              H = xx;
              break;
            case "scroll":
            case "scrollend":
              H = Wb;
              break;
            case "wheel":
              H = Sx;
              break;
            case "copy":
            case "cut":
            case "paste":
              H = rx;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              H = xm;
              break;
            case "submit":
              H = px;
              break;
            case "toggle":
            case "beforetoggle":
              H = _x;
          }
          var de = (t & 4) !== 0, Ce = !de && (e === "scroll" || e === "scrollend"), M = de ? R !== null ? R + "Capture" : null : R;
          de = [];
          for (var N = j, U; N !== null; ) {
            var Z = N;
            if (U = Z.stateNode, Z = Z.tag, Z !== 5 && Z !== 26 && Z !== 27 || U === null || M === null || (Z = Do(N, M), Z != null && de.push(
              fr(N, Z, U)
            )), Ce) break;
            N = N.return;
          }
          0 < de.length && (R = new H(
            R,
            ne,
            null,
            n,
            B
          ), K.push({ event: R, listeners: de }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (H = e === "mouseover" || e === "pointerover", R = e === "mouseout" || e === "pointerout", H && n !== uc && (ne = n.relatedTarget || n.fromElement) && (Qa(ne) || ne[Cl]))
            break e;
          (R || H) && (ne = B.window === B ? B : (H = B.ownerDocument) ? H.defaultView || H.parentWindow : window, R ? (H = n.relatedTarget || n.toElement, R = j, H = H ? Qa(H) : null, H !== null && (Ce = d(H), de = H.tag, H !== Ce || de !== 5 && de !== 27 && de !== 6) && (H = null)) : (R = null, H = j), R !== H && (de = ym, Z = "onMouseLeave", M = "onMouseEnter", N = "mouse", (e === "pointerout" || e === "pointerover") && (de = xm, Z = "onPointerLeave", M = "onPointerEnter", N = "pointer"), Ce = R == null ? ne : zo(R), U = H == null ? ne : zo(H), ne = new de(
            Z,
            N + "leave",
            R,
            n,
            B
          ), ne.target = Ce, ne.relatedTarget = U, Z = null, Qa(B) === j && (de = new de(
            M,
            N + "enter",
            H,
            n,
            B
          ), de.target = U, de.relatedTarget = Ce, Z = de), Ce = Z, de = R && H ? q(
            R,
            H,
            R1
          ) : null, R !== null && pg(
            K,
            ne,
            R,
            de,
            !1
          ), H !== null && Ce !== null && pg(
            K,
            Ce,
            H,
            de,
            !0
          )));
        }
        e: {
          if (R = j ? zo(j) : window, H = R.nodeName && R.nodeName.toLowerCase(), H === "select" || H === "input" && R.type === "file")
            var ce = Om;
          else if (Nm(R))
            if (Am)
              ce = jx;
            else {
              ce = Dx;
              var Re = zx;
            }
          else
            H = R.nodeName, !H || H.toLowerCase() !== "input" || R.type !== "checkbox" && R.type !== "radio" ? j && cc(j.elementType) && (ce = Om) : ce = Mx;
          if (ce && (ce = ce(e, j))) {
            Tm(
              K,
              ce,
              n,
              B
            );
            break e;
          }
          Re && Re(e, R, j);
        }
        switch (Re = j ? zo(j) : window, e) {
          case "focusin":
            (Nm(Re) || Re.contentEditable === "true") && (Dl = Re, _c = j, Vo = null);
            break;
          case "focusout":
            Vo = _c = Dl = null;
            break;
          case "mousedown":
            Ec = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ec = !1, Hm(K, n, B);
            break;
          case "selectionchange":
            if (Ux) break;
          case "keydown":
          case "keyup":
            Hm(K, n, B);
        }
        var pe;
        if (bc)
          e: {
            switch (e) {
              case "compositionstart":
                var ve = "onCompositionStart";
                break e;
              case "compositionend":
                ve = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ve = "onCompositionUpdate";
                break e;
            }
            ve = void 0;
          }
        else
          zl ? _m(e, n) && (ve = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (ve = "onCompositionStart");
        ve && (wm && n.locale !== "ko" && (zl || ve !== "onCompositionStart" ? ve === "onCompositionEnd" && zl && (pe = pm()) : (ca = B, hc = "value" in ca ? ca.value : ca.textContent, zl = !0)), Re = Ii(j, ve), 0 < Re.length && (ve = new bm(
          ve,
          e,
          null,
          n,
          B
        ), K.push({ event: ve, listeners: Re }), pe ? ve.data = pe : (pe = Em(n), pe !== null && (ve.data = pe)))), (pe = Nx ? Tx(e, n) : Ox(e, n)) && (ve = Ii(j, "onBeforeInput"), 0 < ve.length && (Re = new bm(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          B
        ), K.push({
          event: Re,
          listeners: ve
        }), Re.data = pe)), N1(
          K,
          e,
          j,
          n,
          B
        );
      }
      hg(K, t);
    });
  }
  function fr(e, t, n) {
    return {
      instance: e,
      listener: t,
      currentTarget: n
    };
  }
  function Ii(e, t) {
    for (var n = t + "Capture", a = []; e !== null; ) {
      var o = e, r = o.stateNode;
      if (o = o.tag, o !== 5 && o !== 26 && o !== 27 || r === null || (o = Do(e, n), o != null && a.unshift(
        fr(e, o, r)
      ), o = Do(e, t), o != null && a.push(
        fr(e, o, r)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function R1(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function pg(e, t, n, a, o) {
    for (var r = t._reactName, f = []; n !== null && n !== a; ) {
      var v = n, C = v.alternate, j = v.stateNode;
      if (v = v.tag, C !== null && C === a) break;
      v !== 5 && v !== 26 && v !== 27 || j === null || (C = j, o ? (j = Do(n, r), j != null && f.unshift(
        fr(n, j, C)
      )) : o || (j = Do(n, r), j != null && f.push(
        fr(n, j, C)
      ))), n = n.return;
    }
    f.length !== 0 && e.push({ event: t, listeners: f });
  }
  var z1 = /\r\n?/g, D1 = /\u0000|\uFFFD/g;
  function vg(e) {
    return (typeof e == "string" ? e : "" + e).replace(z1, `
`).replace(D1, "");
  }
  function yg(e, t) {
    return t = vg(t), vg(e) === t;
  }
  function Ye(e, t, n, a, o, r) {
    switch (n) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || Ol(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Ol(e, "" + a);
        else return;
        break;
      case "className":
        qr(e, "class", a);
        break;
      case "tabIndex":
        qr(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        qr(e, n, a);
        break;
      case "style":
        mm(e, a, r);
        return;
      case "data":
        if (t !== "object") {
          qr(e, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || n !== "href")) {
          e.removeAttribute(n);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(n);
          break;
        }
        a = Gr(a), e.setAttribute(n, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          e.setAttribute(
            n,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof r == "function" && (n === "formAction" ? (t !== "input" && Ye(e, t, "name", o.name, o, null), Ye(
            e,
            t,
            "formEncType",
            o.formEncType,
            o,
            null
          ), Ye(
            e,
            t,
            "formMethod",
            o.formMethod,
            o,
            null
          ), Ye(
            e,
            t,
            "formTarget",
            o.formTarget,
            o,
            null
          )) : (Ye(e, t, "encType", o.encType, o, null), Ye(e, t, "method", o.method, o, null), Ye(e, t, "target", o.target, o, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(n);
          break;
        }
        a = Gr(a), e.setAttribute(n, a);
        break;
      case "onClick":
        a != null && (e.onclick = yn);
        return;
      case "onScroll":
        a != null && Te("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Te("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(s(61));
          if (n = a.__html, n != null) {
            if (o.children != null) throw Error(s(60));
            r?.__html !== n && (e.innerHTML = n);
          }
        }
        break;
      case "multiple":
        e.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        e.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        n = Gr(a), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          n
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, a) : e.removeAttribute(n);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
        break;
      case "capture":
      case "download":
        a === !0 ? e.setAttribute(n, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, a) : e.removeAttribute(n);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? e.setAttribute(n, a) : e.removeAttribute(n);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? e.removeAttribute(n) : e.setAttribute(n, a);
        break;
      case "popover":
        Te("beforetoggle", e), Te("toggle", e), Yr(e, "popover", a);
        break;
      case "xlinkActuate":
        Hn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        Hn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        Hn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        Hn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        Hn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        Hn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        Hn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        Hn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        Hn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Yr(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = Fb.get(n) || n, Yr(e, n, a);
        else return;
    }
    je = !0;
  }
  function sf(e, t, n, a, o, r) {
    switch (n) {
      case "style":
        mm(e, a, r);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(s(61));
          if (n = a.__html, n != null) {
            if (o.children != null) throw Error(s(60));
            r?.__html !== n && (e.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Ol(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Ol(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && Te("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Te("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = yn);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!am.hasOwnProperty(n))
          e: {
            if (n[0] === "o" && n[1] === "n" && (o = n.endsWith("Capture"), r = n.slice(2, o ? n.length - 7 : void 0), t = e[Mt] || null, t = t != null ? t[n] : null, typeof t == "function" && e.removeEventListener(r, t, o), typeof a == "function")) {
              typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(r, a, o);
              break e;
            }
            je = !0, n in e ? e[n] = a : a === !0 ? e.setAttribute(n, "") : Yr(e, n, a);
          }
        return;
    }
    je = !0;
  }
  function St(e, t, n) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        Te("error", e), Te("load", e);
        var a = !1, o = !1, r;
        for (r in n)
          if (n.hasOwnProperty(r)) {
            var f = n[r];
            if (f != null)
              switch (r) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  o = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(s(137, t));
                default:
                  Ye(e, t, r, f, n, null);
              }
          }
        o && Ye(e, t, "srcSet", n.srcSet, n, null), a && Ye(e, t, "src", n.src, n, null);
        return;
      case "input":
        Te("invalid", e);
        var v = r = f = o = null, C = null, j = null;
        for (a in n)
          if (n.hasOwnProperty(a)) {
            var B = n[a];
            if (B != null)
              switch (a) {
                case "name":
                  o = B;
                  break;
                case "type":
                  f = B;
                  break;
                case "checked":
                  C = B;
                  break;
                case "defaultChecked":
                  j = B;
                  break;
                case "value":
                  r = B;
                  break;
                case "defaultValue":
                  v = B;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (B != null)
                    throw Error(s(137, t));
                  break;
                default:
                  Ye(e, t, a, B, n, null);
              }
          }
        cm(
          e,
          r,
          v,
          C,
          j,
          f,
          o,
          !1
        );
        return;
      case "select":
        Te("invalid", e), a = f = r = null;
        for (o in n)
          if (n.hasOwnProperty(o) && (v = n[o], v != null))
            switch (o) {
              case "value":
                r = v;
                break;
              case "defaultValue":
                f = v;
                break;
              case "multiple":
                a = v;
              default:
                Ye(e, t, o, v, n, null);
            }
        t = r, n = f, e.multiple = !!a, t != null ? Tl(e, !!a, t, !1) : n != null && Tl(e, !!a, n, !0);
        return;
      case "textarea":
        Te("invalid", e), r = o = a = null;
        for (f in n)
          if (n.hasOwnProperty(f) && (v = n[f], v != null))
            switch (f) {
              case "value":
                a = v;
                break;
              case "defaultValue":
                o = v;
                break;
              case "children":
                r = v;
                break;
              case "dangerouslySetInnerHTML":
                if (v != null) throw Error(s(91));
                break;
              default:
                Ye(e, t, f, v, n, null);
            }
        fm(e, a, o, r);
        return;
      case "option":
        for (C in n)
          if (n.hasOwnProperty(C) && (a = n[C], a != null))
            switch (C) {
              case "selected":
                e.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                Ye(e, t, C, a, n, null);
            }
        return;
      case "dialog":
        Te("beforetoggle", e), Te("toggle", e), Te("cancel", e), Te("close", e);
        break;
      case "iframe":
      case "object":
        Te("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < ur.length; a++)
          Te(ur[a], e);
        break;
      case "image":
        Te("error", e), Te("load", e);
        break;
      case "details":
        Te("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Te("error", e), Te("load", e);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (j in n)
          if (n.hasOwnProperty(j) && (a = n[j], a != null))
            switch (j) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(s(137, t));
              default:
                Ye(e, t, j, a, n, null);
            }
        return;
      default:
        if (cc(t)) {
          for (B in n)
            n.hasOwnProperty(B) && (a = n[B], a !== void 0 && sf(
              e,
              t,
              B,
              a,
              n,
              void 0
            ));
          return;
        }
    }
    for (v in n)
      n.hasOwnProperty(v) && (a = n[v], a != null && Ye(e, t, v, a, n, null));
  }
  var M1 = {};
  function j1(e, t, n, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var o = null, r = null, f = null, v = null, C = null, j = null, B = null;
        for (H in n) {
          var K = n[H];
          if (n.hasOwnProperty(H) && K != null)
            switch (H) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                C = K;
              default:
                a.hasOwnProperty(H) || Ye(e, t, H, null, a, K);
            }
        }
        for (var R in a) {
          var H = a[R];
          if (K = n[R], a.hasOwnProperty(R) && (H != null || K != null))
            switch (R) {
              case "type":
                H !== K && (je = !0), r = H;
                break;
              case "name":
                H !== K && (je = !0), o = H;
                break;
              case "checked":
                H !== K && (je = !0), j = H;
                break;
              case "defaultChecked":
                H !== K && (je = !0), B = H;
                break;
              case "value":
                H !== K && (je = !0), f = H;
                break;
              case "defaultValue":
                H !== K && (je = !0), v = H;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (H != null)
                  throw Error(s(137, t));
                break;
              default:
                H !== K && Ye(
                  e,
                  t,
                  R,
                  H,
                  a,
                  K
                );
            }
        }
        ic(
          e,
          f,
          v,
          C,
          j,
          B,
          r,
          o
        );
        return;
      case "select":
        H = f = v = R = null;
        for (r in n)
          if (C = n[r], n.hasOwnProperty(r) && C != null)
            switch (r) {
              case "value":
                break;
              case "multiple":
                H = C;
              default:
                a.hasOwnProperty(r) || Ye(
                  e,
                  t,
                  r,
                  null,
                  a,
                  C
                );
            }
        for (o in a)
          if (r = a[o], C = n[o], a.hasOwnProperty(o) && (r != null || C != null))
            switch (o) {
              case "value":
                r !== C && (je = !0), R = r;
                break;
              case "defaultValue":
                r !== C && (je = !0), v = r;
                break;
              case "multiple":
                r !== C && (je = !0), f = r;
              default:
                r !== C && Ye(
                  e,
                  t,
                  o,
                  r,
                  a,
                  C
                );
            }
        t = v, n = f, a = H, R != null ? Tl(e, !!n, R, !1) : !!a != !!n && (t != null ? Tl(e, !!n, t, !0) : Tl(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        H = R = null;
        for (v in n)
          if (o = n[v], n.hasOwnProperty(v) && o != null && !a.hasOwnProperty(v))
            switch (v) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ye(e, t, v, null, a, o);
            }
        for (f in a)
          if (o = a[f], r = n[f], a.hasOwnProperty(f) && (o != null || r != null))
            switch (f) {
              case "value":
                o !== r && (je = !0), R = o;
                break;
              case "defaultValue":
                o !== r && (je = !0), H = o;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (o != null) throw Error(s(91));
                break;
              default:
                o !== r && Ye(e, t, f, o, a, r);
            }
        um(e, R, H);
        return;
      case "option":
        for (var ne in n)
          if (R = n[ne], n.hasOwnProperty(ne) && R != null && !a.hasOwnProperty(ne))
            switch (ne) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Ye(
                  e,
                  t,
                  ne,
                  null,
                  a,
                  R
                );
            }
        for (C in a)
          if (R = a[C], H = n[C], a.hasOwnProperty(C) && R !== H && (R != null || H != null))
            switch (C) {
              case "selected":
                R !== H && (je = !0), e.selected = R && typeof R != "function" && typeof R != "symbol";
                break;
              default:
                Ye(
                  e,
                  t,
                  C,
                  R,
                  a,
                  H
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var de in n)
          R = n[de], n.hasOwnProperty(de) && R != null && !a.hasOwnProperty(de) && Ye(e, t, de, null, a, R);
        for (j in a)
          if (R = a[j], H = n[j], a.hasOwnProperty(j) && R !== H && (R != null || H != null))
            switch (j) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (R != null)
                  throw Error(s(137, t));
                break;
              default:
                Ye(
                  e,
                  t,
                  j,
                  R,
                  a,
                  H
                );
            }
        return;
      default:
        if (cc(t)) {
          for (var Ce in n)
            R = n[Ce], n.hasOwnProperty(Ce) && R !== void 0 && !a.hasOwnProperty(Ce) && sf(
              e,
              t,
              Ce,
              void 0,
              a,
              R
            );
          for (B in a)
            R = a[B], H = n[B], !a.hasOwnProperty(B) || R === H || R === void 0 && H === void 0 || sf(
              e,
              t,
              B,
              R,
              a,
              H
            );
          return;
        }
    }
    for (var M in n)
      R = n[M], n.hasOwnProperty(M) && R != null && !a.hasOwnProperty(M) && Ye(e, t, M, null, a, R);
    for (K in a)
      R = a[K], H = n[K], !a.hasOwnProperty(K) || R === H || R == null && H == null || Ye(e, t, K, R, a, H);
  }
  function bg(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function k1() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), a = 0; a < n.length; a++) {
        var o = n[a], r = o.transferSize, f = o.initiatorType, v = o.duration;
        if (r && v && bg(f)) {
          for (f = 0, v = o.responseEnd, a += 1; a < n.length; a++) {
            var C = n[a], j = C.startTime;
            if (j > v) break;
            var B = C.transferSize, K = C.initiatorType;
            B && bg(K) && (C = C.responseEnd, f += B * (C < v ? 1 : (v - j) / (C - j)));
          }
          if (--a, t += 8 * (r + f) / (o.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var cf = null, uf = null;
  function dr(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function xg(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function wg(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function Sg(e, t, n, a) {
    return n = dr(
      n
    ).createElement(e), n[vt] = a, n[Mt] = t, St(n, e, t), dt(n), n;
  }
  function ff(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var df = null;
  function U1() {
    var e = window.event;
    return e && e.type === "popstate" ? e === df ? !1 : (df = e, !0) : (df = null, !1);
  }
  var mf = typeof setTimeout == "function" ? setTimeout : void 0, H1 = typeof clearTimeout == "function" ? clearTimeout : void 0, Cg = typeof Promise == "function" ? Promise : void 0, _g = typeof requestAnimationFrame == "function" ? requestAnimationFrame : mf, L1 = typeof queueMicrotask == "function" ? queueMicrotask : typeof Cg < "u" ? function(e) {
    return Cg.resolve(null).then(e).catch(B1);
  } : mf;
  function B1(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Aa(e) {
    return e === "head";
  }
  function Eg(e, t) {
    var n = t, a = 0;
    do {
      var o = n.nextSibling;
      if (e.removeChild(n), o && o.nodeType === 8)
        if (n = o.data, n === "/$" || n === "/&") {
          if (a === 0) {
            e.removeChild(o), fo(t);
            return;
          }
          a--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          a++;
        else if (n === "html")
          wf(
            e.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = e.ownerDocument.head, wf(n);
          for (var r = n.firstChild; r; ) {
            var f = r.nextSibling, v = r.nodeName;
            r[Ro] || v === "SCRIPT" || v === "STYLE" || v === "LINK" && r.rel.toLowerCase() === "stylesheet" || n.removeChild(r), r = f;
          }
        } else
          n === "body" && wf(e.ownerDocument.body);
      n = o;
    } while (n);
    fo(t);
  }
  function Ng(e, t) {
    var n = e;
    e = 0;
    do {
      var a = n.nextSibling;
      if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), a && a.nodeType === 8)
        if (n = a.data, n === "/$") {
          if (e === 0) break;
          e--;
        } else
          n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
      n = a;
    } while (n);
  }
  function Tg(e, t, n) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var a = 1;
      else
        for (var o = a = 0; o < t.length; o++) {
          var r = t[o];
          0 < r.width && 0 < r.height && a++;
        }
      a === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
    }
  }
  function Og(e, t) {
    e = e.style, t = t.style;
    var n = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n != null ? e.margin = n : (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function V1(e, t, n) {
    return n = n.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
    };
  }
  function hf(e) {
    var t = e.getBoundingClientRect(), n = getComputedStyle(e);
    return V1(t, n, e);
  }
  function Y1(e) {
    return e.documentElement.clientHeight;
  }
  function q1(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function G1(e, t, n, a, o, r, f, v, C) {
    var j = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var B = j.startViewTransition({
        update: function() {
          var R = j.defaultView, H = R.navigation && R.navigation.transition, ne = j.fonts.status;
          a();
          var de = [];
          if (ne === "loaded" && (Y1(j), j.fonts.status === "loading" && de.push(j.fonts.ready)), ne = de.length, e !== null)
            for (var Ce = e.suspenseyImages, M = 0, N = 0; N < Ce.length; N++) {
              var U = Ce[N];
              if (!U.complete) {
                var Z = U.getBoundingClientRect();
                if (0 < Z.bottom && 0 < Z.right && Z.top < R.innerHeight && Z.left < R.innerWidth) {
                  if (M += Ig(U), M > $i) {
                    de.length = ne;
                    break;
                  }
                  U = new Promise(
                    q1.bind(U)
                  ), de.push(U);
                }
              }
            }
          if (0 < de.length)
            return R = Promise.race([
              Promise.all(de),
              new Promise(function(ce) {
                return setTimeout(ce, 500);
              })
            ]).then(o, o), (H ? Promise.allSettled([H.finished, R]) : R).then(r, r);
          if (o(), H)
            return H.finished.then(
              r,
              r
            );
          r();
        },
        types: n
      });
      j.__reactViewTransition = B;
      var K = [];
      return B.ready.then(
        function() {
          for (var R = j.documentElement.getAnimations({
            subtree: !0
          }), H = 0; H < R.length; H++) {
            var ne = R[H], de = ne.effect, Ce = de.pseudoElement;
            if (Ce != null && Ce.startsWith("::view-transition")) {
              K.push(ne), ne = de.getKeyframes();
              for (var M = Ce = void 0, N = !0, U = 0; U < ne.length; U++) {
                var Z = ne[U], ce = Z.width;
                if (Ce === void 0) Ce = ce;
                else if (Ce !== ce) {
                  N = !1;
                  break;
                }
                if (ce = Z.height, M === void 0) M = ce;
                else if (M !== ce) {
                  N = !1;
                  break;
                }
                delete Z.width, delete Z.height, Z.transform === "none" && delete Z.transform;
              }
              N && Ce !== void 0 && M !== void 0 && (de.setKeyframes(ne), N = getComputedStyle(
                de.target,
                de.pseudoElement
              ), N.width !== Ce || N.height !== M) && (N = ne[0], N.width = Ce, N.height = M, N = ne[ne.length - 1], N.width = Ce, N.height = M, de.setKeyframes(ne));
            }
          }
          f();
        },
        function(R) {
          j.__reactViewTransition === B && (j.__reactViewTransition = null);
          try {
            if (typeof R == "object" && R !== null)
              switch (R.name) {
                case "InvalidStateError":
                  (R.message === "View transition was skipped because document visibility state is hidden." || R.message === "Skipping view transition because document visibility state has become hidden." || R.message === "Skipping view transition because viewport size changed." || R.message === "Transition was aborted because of invalid state") && (R = null);
              }
            R !== null && C(R);
          } finally {
            a(), o(), f();
          }
        }
      ), B.finished.finally(function() {
        for (var R = 0; R < K.length; R++)
          K[R].cancel();
        j.__reactViewTransition === B && (j.__reactViewTransition = null), v();
      }), B;
    } catch {
      return a(), o(), f(), null;
    }
  }
  function dl(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  dl.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : G({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, dl.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), a = [], o = 0; o < n.length; o++) {
      var r = n[o].effect;
      r !== null && r.target === e && r.pseudoElement === t && a.push(n[o]);
    }
    return a;
  }, dl.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Ag(e) {
    return {
      name: e,
      group: new dl("group", e),
      imagePair: new dl("image-pair", e),
      old: new dl("old", e),
      new: new dl("new", e)
    };
  }
  function Jt(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Jt.prototype.addEventListener = function(e, t, n) {
    var a = null, o = null;
    if (!(n != null && typeof n != "boolean" && (a = n.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var r = this._eventListeners;
      if (zg(r, e, t, n) === -1) {
        var f = this, v = t;
        n != null && typeof n != "boolean" && n.once === !0 && (v = function(C) {
          f.removeEventListener(
            e,
            t,
            n
          ), typeof t == "function" ? t.call(this, C) : t.handleEvent(C);
        }), a !== null && (o = f.removeEventListener.bind(
          f,
          e,
          t,
          n
        ), a.addEventListener("abort", o, { once: !0 }), o = a.removeEventListener.bind(a, "abort", o)), a = oo(n), r.push({
          type: e,
          listener: t,
          optionsOrUseCapture: n,
          attachedListener: v,
          cleanup: o
        }), g(
          this._fragmentFiber.child,
          !1,
          X1,
          e,
          v,
          a
        );
      }
      this._eventListeners = r;
    }
  };
  function X1(e, t, n, a) {
    return E(e).addEventListener(
      t,
      n,
      a
    ), !1;
  }
  Jt.prototype.removeEventListener = function(e, t, n) {
    var a = this._eventListeners;
    if (a !== null && (t = zg(
      a,
      e,
      t,
      n
    ), t !== -1)) {
      var o = a[t];
      n = o.attachedListener;
      var r = o.cleanup;
      o = oo(o.optionsOrUseCapture), g(
        this._fragmentFiber.child,
        !1,
        Q1,
        e,
        n,
        o
      ), a.splice(t, 1), r !== null && r();
    }
  };
  function Q1(e, t, n, a) {
    return E(e).removeEventListener(
      t,
      n,
      a
    ), !1;
  }
  function oo(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function Rg(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function zg(e, t, n, a) {
    if (e.length === 0) return -1;
    a = Rg(a);
    for (var o = 0; o < e.length; o++) {
      var r = e[o];
      if (r.type === t && r.listener === n && Rg(r.optionsOrUseCapture) === a)
        return o;
    }
    return -1;
  }
  Jt.prototype.dispatchEvent = function(e) {
    var t = S(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = E(t);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !e.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (n)
        for (var o = 0; o < n.length; o++) {
          var r = n[o];
          a.addEventListener(
            r.type,
            r.attachedListener,
            oo(r.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), n)
        for (o = 0; o < n.length; o++)
          r = n[o], a.removeEventListener(
            r.type,
            r.attachedListener,
            oo(r.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, Jt.prototype.focus = function(e) {
    g(
      this._fragmentFiber.child,
      !0,
      Dg,
      e,
      void 0,
      void 0
    );
  };
  function Dg(e, t) {
    return e.tag === 6 ? !1 : (e = E(e), aw(e, t));
  }
  Jt.prototype.focusLast = function(e) {
    var t = [];
    g(
      this._fragmentFiber.child,
      !0,
      gf,
      t,
      void 0,
      void 0
    );
    for (var n = t.length - 1; 0 <= n && !Dg(t[n], e); n--) ;
  };
  function gf(e, t) {
    return t.push(e), !1;
  }
  Jt.prototype.blur = function() {
    var e = S(
      this._fragmentFiber
    );
    e !== null && (e = E(e), e = dr(e).activeElement, e !== null && g(
      this._fragmentFiber.child,
      !1,
      Z1,
      e,
      void 0,
      void 0
    ));
  };
  function Z1(e, t) {
    return e.tag === 6 ? !1 : (e = E(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Jt.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), g(
      this._fragmentFiber.child,
      !1,
      K1,
      e,
      void 0,
      void 0
    );
  };
  function K1(e, t) {
    return e.tag === 6 || (e = E(e), t.observe(e)), !1;
  }
  Jt.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), g(
        this._fragmentFiber.child,
        !1,
        P1,
        e,
        void 0,
        void 0
      );
      for (var n = t = 0; n < gn.length; n++) {
        var a = gn[n];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : gn[t++] = a;
      }
      gn.length = t;
    }
  };
  function P1(e, t) {
    return e.tag === 6 || (e = E(e), t.unobserve(e)), !1;
  }
  var gn = [], pf = !1;
  function I1(e, t, n) {
    gn.push({
      fragmentInstance: e,
      observer: t,
      instance: n
    }), pf || (pf = !0, lw(function() {
      pf = !1;
      var a = gn;
      gn = [];
      for (var o = 0; o < a.length; o++) {
        var r = a[o];
        r.observer.unobserve(r.instance);
      }
    }));
  }
  Jt.prototype.getClientRects = function() {
    var e = [];
    return g(
      this._fragmentFiber.child,
      !1,
      J1,
      e,
      void 0,
      void 0
    ), e;
  };
  function J1(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var n = e.ownerDocument.createRange();
      n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
    } else
      e = E(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Jt.prototype.getRootNode = function(e) {
    var t = S(
      this._fragmentFiber
    );
    return t === null ? this : E(t).getRootNode(e);
  }, Jt.prototype.compareDocumentPosition = function(e) {
    var t = S(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    g(
      this._fragmentFiber.child,
      !1,
      gf,
      n,
      void 0,
      void 0
    );
    var a = E(t);
    if (n.length === 0) {
      if (n = a, _(this._fragmentFiber)) {
        e: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break e;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (n = t);
      }
      t = this._fragmentFiber;
      var o = a = n.compareDocumentPosition(e);
      return n === e ? o = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = T(t)[1], n === null ? o = Node.DOCUMENT_POSITION_PRECEDING : (e = E(n).compareDocumentPosition(
        e
      ), o = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), o |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = E(n[0]), o = E(n[n.length - 1]);
    var r = _(this._fragmentFiber) ? t.parentElement : a;
    if (r == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = r.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, r = r.compareDocumentPosition(o) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var f = t.compareDocumentPosition(e), v = o.compareDocumentPosition(e), C = f & Node.DOCUMENT_POSITION_CONTAINED_BY || v & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return v = a && r && f & Node.DOCUMENT_POSITION_FOLLOWING && v & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || r && o === e || C || v ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !r && o === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : f, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || F1(
      t,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function F1(e, t, n, a, o) {
    var r = Qa(o);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (n = !!r)
        e: {
          for (; r !== null; ) {
            if (r.tag === 7 && (r === t || r.alternate === t)) {
              n = !0;
              break e;
            }
            r = r.return;
          }
          n = !1;
        }
      return n;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (r === null)
        return r = o.ownerDocument, o === r || o === r.documentElement || o === r.body;
      e: {
        for (r = t, t = S(t); r !== null; ) {
          if (!(r.tag !== 5 && r.tag !== 3 && r.tag !== 27 || r !== t && r.alternate !== t)) {
            r = !0;
            break e;
          }
          r = r.return;
        }
        r = !1;
      }
      return r;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!r) && !(t = r === n) && (t = q(
      n,
      r,
      P
    ), t === null ? t = !1 : (g(
      t,
      !0,
      L,
      r,
      n
    ), r = D, D = null, t = r !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!r) && !(t = r === a) && (t = q(
      a,
      r,
      P
    ), t === null ? t = !1 : (g(
      t,
      !0,
      z,
      r,
      a
    ), r = D, V = D = null, t = r !== null)), t) : !1;
  }
  function Mg(e, t) {
    var n = e.ownerDocument.createRange();
    n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Jt.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(s(566));
    var t = [];
    g(
      this._fragmentFiber.child,
      !1,
      gf,
      t,
      void 0,
      void 0
    );
    var n = e !== !1;
    if (t.length === 0) {
      var a = T(
        this._fragmentFiber
      );
      if (a = n ? a[1] || a[0] || S(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = E(a), Mg(e, n);
        return;
      }
      if (a = E(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          n = "host" in a ? a.host : null, n !== null && n.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = n ? t.length - 1 : 0; a !== (n ? -1 : t.length); ) {
      var o = t[a];
      o.tag === 6 ? (o = E(o), Mg(o, n)) : E(o).scrollIntoView(e), a += n ? -1 : 1;
    }
  };
  function $1(e, t) {
    return e = E(e), jg(e, t), !1;
  }
  function jg(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function kg(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var o = n[a];
        e.addEventListener(
          o.type,
          o.attachedListener,
          oo(o.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(r) {
      for (var f = 0, v = 0; v < gn.length; v++) {
        var C = gn[v];
        (C.fragmentInstance !== t || C.observer !== r || C.instance !== e) && (gn[f++] = C);
      }
      gn.length = f, r.observe(e);
    }), jg(e, t));
  }
  function W1(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var o = n[a];
        e.removeEventListener(
          o.type,
          o.attachedListener,
          oo(o.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(r) {
      typeof r.rootMargin == "string" ? I1(
        t,
        r,
        e
      ) : r.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function vf(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (t = t.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          vf(n), Vr(n);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (n.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(n);
    }
  }
  function ew(e, t, n, a) {
    for (; e.nodeType === 1; ) {
      var o = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[Ro])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (r = e.getAttribute("rel"), r === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (r !== o.rel || e.getAttribute("href") !== (o.href == null || o.href === "" ? null : o.href) || e.getAttribute("crossorigin") !== (o.crossOrigin == null ? null : o.crossOrigin) || e.getAttribute("title") !== (o.title == null ? null : o.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (r = e.getAttribute("src"), (r !== (o.src == null ? null : o.src) || e.getAttribute("type") !== (o.type == null ? null : o.type) || e.getAttribute("crossorigin") !== (o.crossOrigin == null ? null : o.crossOrigin)) && r && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var r = o.name == null ? null : "" + o.name;
        if (o.type === "hidden" && e.getAttribute("name") === r)
          return e;
      } else return e;
      if (e = rn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function tw(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = rn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Ug(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = rn(e.nextSibling), e === null)) return null;
    return e;
  }
  function yf(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function bf(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function nw(e, t) {
    var n = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || n.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), n.removeEventListener("DOMContentLoaded", a);
      };
      n.addEventListener("DOMContentLoaded", a), e._reactRetry = a;
    }
  }
  function rn(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var xf = null;
  function Hg(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "/$" || n === "/&") {
          if (t === 0)
            return rn(e.nextSibling);
          t--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Lg(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
          if (t === 0) return e;
          t--;
        } else n !== "/$" && n !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function aw(e, t) {
    function n() {
      a = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var a = !1;
    try {
      e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", n, !0);
    }
    return a;
  }
  function lw(e) {
    _g(function() {
      _g(function(t) {
        return e(t);
      });
    });
  }
  function Bg(e, t, n) {
    switch (t = dr(n), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(s(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(s(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(s(454));
        return e;
      default:
        throw Error(s(451));
    }
  }
  function Vg(e, t, n) {
    for (var a in n) {
      var o = n[a];
      n.hasOwnProperty(a) && o != null && Ye(e, t, a, null, M1, o);
    }
    n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === yn && (e.onclick = null), Vr(e);
  }
  function wf(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Vr(e);
  }
  var sn = /* @__PURE__ */ new Map(), Yg = /* @__PURE__ */ new Set();
  function mr(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Jn = oe.d;
  oe.d = {
    f: ow,
    r: rw,
    D: iw,
    C: sw,
    L: cw,
    m: uw,
    X: dw,
    S: fw,
    M: mw
  };
  function ow() {
    var e = Jn.f(), t = Gi();
    return e || t;
  }
  function rw(e) {
    var t = _l(e);
    t !== null && t.tag === 5 && t.type === "form" ? Gh(t) : Jn.r(e);
  }
  var ro = typeof document > "u" ? null : document;
  function qg(e, t, n) {
    var a = ro;
    if (a && typeof t == "string" && t) {
      var o = Wt(t);
      o = 'link[rel="' + e + '"][href="' + o + '"]', typeof n == "string" && (o += '[crossorigin="' + n + '"]'), Yg.has(o) || (Yg.add(o), e = { rel: e, crossOrigin: n, href: t }, a.querySelector(o) === null && (t = a.createElement("link"), St(t, "link", e), dt(t), a.head.appendChild(t)));
    }
  }
  function iw(e) {
    Jn.D(e), qg("dns-prefetch", e, null);
  }
  function sw(e, t) {
    Jn.C(e, t), qg("preconnect", e, t);
  }
  function cw(e, t, n) {
    Jn.L(e, t, n);
    var a = ro;
    if (a && e && t) {
      var o = 'link[rel="preload"][as="' + Wt(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (o += '[imagesrcset="' + Wt(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (o += '[imagesizes="' + Wt(
        n.imageSizes
      ) + '"]')) : o += '[href="' + Wt(e) + '"]';
      var r = o;
      switch (t) {
        case "style":
          r = io(e);
          break;
        case "script":
          r = so(e);
      }
      if (!(sn.has(r) || (e = G(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), sn.set(r, e), a.querySelector(o) !== null || t === "style" && a.querySelector(hr(r)) || t === "script" && a.querySelector(gr(r))))) {
        var f = a.createElement("link");
        St(f, "link", e), t === "style" && (f[Br] = !0, f.onload = f.onerror = function() {
          tm(f);
        }), dt(f), a.head.appendChild(f);
      }
    }
  }
  function uw(e, t) {
    Jn.m(e, t);
    var n = ro;
    if (n && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", o = 'link[rel="modulepreload"][as="' + Wt(a) + '"][href="' + Wt(e) + '"]', r = o;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          r = so(e);
      }
      if (!sn.has(r) && (e = G({ rel: "modulepreload", href: e }, t), sn.set(r, e), n.querySelector(o) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(gr(r)))
              return;
        }
        a = n.createElement("link"), St(a, "link", e), dt(a), n.head.appendChild(a);
      }
    }
  }
  function fw(e, t, n) {
    Jn.S(e, t, n);
    var a = ro;
    if (a && e) {
      var o = El(a).hoistableStyles, r = io(e);
      t = t || "default";
      var f = o.get(r);
      if (!f) {
        var v = { loading: 0, preload: null };
        if (f = a.querySelector(
          hr(r)
        ))
          v.loading = 5;
        else {
          e = G(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = sn.get(r)) && Sf(e, n);
          var C = f = a.createElement("link");
          dt(C), St(C, "link", e), C._p = new Promise(function(j, B) {
            C.onload = j, C.onerror = B;
          }), C.addEventListener("load", function() {
            v.loading |= 1;
          }), C.addEventListener("error", function() {
            v.loading |= 2;
          }), v.loading |= 4, Ji(f, t, a);
        }
        f = {
          type: "stylesheet",
          instance: f,
          count: 1,
          state: v
        }, o.set(r, f);
      }
    }
  }
  function dw(e, t) {
    Jn.X(e, t);
    var n = ro;
    if (n && e) {
      var a = El(n).hoistableScripts, o = so(e), r = a.get(o);
      r || (r = n.querySelector(gr(o)), r || (e = G({ src: e, async: !0 }, t), (t = sn.get(o)) && Cf(e, t), r = n.createElement("script"), dt(r), St(r, "link", e), n.head.appendChild(r)), r = {
        type: "script",
        instance: r,
        count: 1,
        state: null
      }, a.set(o, r));
    }
  }
  function mw(e, t) {
    Jn.M(e, t);
    var n = ro;
    if (n && e) {
      var a = El(n).hoistableScripts, o = so(e), r = a.get(o);
      r || (r = n.querySelector(gr(o)), r || (e = G({ src: e, async: !0, type: "module" }, t), (t = sn.get(o)) && Cf(e, t), r = n.createElement("script"), dt(r), St(r, "link", e), n.head.appendChild(r)), r = {
        type: "script",
        instance: r,
        count: 1,
        state: null
      }, a.set(o, r));
    }
  }
  function Gg(e, t, n, a) {
    var o = (o = ra.current) ? mr(o) : null;
    if (!o) throw Error(s(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = io(n.href), t = El(
          o
        ).hoistableStyles, a = t.get(n), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = io(n.href);
          var r = El(
            o
          ).hoistableStyles, f = r.get(e);
          if (f || (o = o.ownerDocument || o, f = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, r.set(e, f), (r = o.querySelector(
            hr(e)
          )) ? r._p || (f.instance = r, f.state.loading = 5) : (r = sn.get(e), r || (r = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, sn.set(e, r)), hw(
            o,
            e,
            r,
            f.state
          ))), t && a === null)
            throw Error(s(528, ""));
          return f;
        }
        if (t && a !== null)
          throw Error(s(529, ""));
        return null;
      case "script":
        return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = so(n), t = El(
          o
        ).hoistableScripts, a = t.get(n), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(s(444, e));
    }
  }
  function io(e) {
    return 'href="' + Wt(e) + '"';
  }
  function hr(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Xg(e) {
    return G({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function hw(e, t, n, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[Br] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[Br] = !0, t.onload = t.onerror = tm.bind(null, t), St(t, "link", n), dt(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function so(e) {
    return '[src="' + Wt(e) + '"]';
  }
  function gr(e) {
    return "script[async]" + e;
  }
  function Qg(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + Wt(n.href) + '"]'
          );
          if (a)
            return t.instance = a, dt(a), a;
          var o = G({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), dt(a), St(a, "style", o), Ji(a, n.precedence, e), t.instance = a;
        case "stylesheet":
          o = io(n.href);
          var r = e.querySelector(
            hr(o)
          );
          if (r)
            return t.state.loading |= 4, t.instance = r, dt(r), r;
          a = Xg(n), (o = sn.get(o)) && Sf(a, o), r = (e.ownerDocument || e).createElement("link"), dt(r);
          var f = r;
          return f._p = new Promise(function(v, C) {
            f.onload = v, f.onerror = C;
          }), St(r, "link", a), t.state.loading |= 4, Ji(r, n.precedence, e), t.instance = r;
        case "script":
          return r = so(n.src), (o = e.querySelector(
            gr(r)
          )) ? (t.instance = o, dt(o), o) : (a = n, (o = sn.get(r)) && (a = G({}, n), Cf(a, o)), e = e.ownerDocument || e, o = e.createElement("script"), dt(o), St(o, "link", a), e.head.appendChild(o), t.instance = o);
        case "void":
          return null;
        default:
          throw Error(s(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Ji(a, n.precedence, e));
    return t.instance;
  }
  function Ji(e, t, n) {
    for (var a = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), o = a.length ? a[a.length - 1] : null, r = o, f = 0; f < a.length; f++) {
      var v = a[f];
      if (v.dataset.precedence === t) r = v;
      else if (r !== o) break;
    }
    r ? r.parentNode.insertBefore(e, r.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
  }
  function Sf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Cf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Fi = null;
  function Zg(e, t, n) {
    if (Fi === null) {
      var a = /* @__PURE__ */ new Map(), o = Fi = /* @__PURE__ */ new Map();
      o.set(n, a);
    } else
      o = Fi, a = o.get(n), a || (a = /* @__PURE__ */ new Map(), o.set(n, a));
    if (a.has(e)) return a;
    for (a.set(e, null), n = n.getElementsByTagName(e), o = 0; o < n.length; o++) {
      var r = n[o];
      if (!(r[Ro] || r[vt] || e === "link" && r.getAttribute("rel") === "stylesheet") && r.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = r.getAttribute(t) || "";
        f = e + f;
        var v = a.get(f);
        v ? v.push(r) : a.set(f, [r]);
      }
    }
    return a;
  }
  function _f(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function gw(e, t, n) {
    if (n === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        switch (t.rel) {
          case "stylesheet":
            return e = t.disabled, typeof t.precedence == "string" && e == null;
          default:
            return !0;
        }
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function Kg(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Pg(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Ig(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Jg(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Ig(t), e.suspenseyImages.push(t)), e = yw.bind(e), t.decode().then(e, e));
  }
  function pw(e, t, n, a) {
    if (n.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var o = io(a.href), r = t.querySelector(
          hr(o)
        );
        if (r) {
          t = r._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = pr.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = r, dt(r);
          return;
        }
        r = t.ownerDocument || t, a = Xg(a), (o = sn.get(o)) && Sf(a, o), r = r.createElement("link"), dt(r);
        var f = r;
        f._p = new Promise(function(v, C) {
          f.onload = v, f.onerror = C;
        }), St(r, "link", a), n.instance = r;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = pr.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var $i = 0;
  function vw(e, t) {
    return e.stylesheets && e.count === 0 && es(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var a = setTimeout(function() {
        if (e.stylesheets && es(e, e.stylesheets), e.unsuspend) {
          var r = e.unsuspend;
          e.unsuspend = null, r();
        }
      }, 6e4 + t);
      0 < e.imgBytes && $i === 0 && ($i = 62500 * k1());
      var o = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && es(e, e.stylesheets), e.unsuspend)) {
            var r = e.unsuspend;
            e.unsuspend = null, r();
          }
        },
        (e.imgBytes > $i ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(o);
      };
    } : null;
  }
  function Fg(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) es(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function pr() {
    this.count--, Fg(this);
  }
  function yw() {
    this.imgCount--, Fg(this);
  }
  var Wi = null;
  function es(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Wi = /* @__PURE__ */ new Map(), t.forEach(bw, e), Wi = null, pr.call(e));
  }
  function bw(e, t) {
    if (!(t.state.loading & 4)) {
      var n = Wi.get(e);
      if (n) var a = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), Wi.set(e, n);
        for (var o = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), r = 0; r < o.length; r++) {
          var f = o[r];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (n.set(f.dataset.precedence, f), a = f);
        }
        a && n.set(null, a);
      }
      o = t.instance, f = o.getAttribute("data-precedence"), r = n.get(f) || a, r === a && n.set(null, o), n.set(f, o), this.count++, a = pr.bind(this), o.addEventListener("load", a), o.addEventListener("error", a), r ? r.parentNode.insertBefore(o, r.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(o, e.firstChild)), t.state.loading |= 4;
    }
  }
  var co = {
    $$typeof: $,
    Provider: null,
    Consumer: null,
    _currentValue: ye,
    _currentValue2: ye,
    _threadCount: 0
  };
  function xw(e, t, n, a, o, r, f, v, C) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ac(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ac(0), this.hiddenUpdates = ac(null), this.identifierPrefix = a, this.onUncaughtError = o, this.onCaughtError = r, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = C, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function $g(e, t, n, a, o, r, f, v, C, j, B, K) {
    return e = new xw(
      e,
      t,
      n,
      f,
      C,
      j,
      B,
      K,
      v
    ), t = 1, r === !0 && (t |= 24), r = jt(3, null, null, t), e.current = r, r.stateNode = e, t = Lc(), t.refCount++, e.pooledCache = t, t.refCount++, r.memoizedState = {
      element: a,
      isDehydrated: n,
      cache: t
    }, qc(r), e;
  }
  function Wg(e) {
    return e ? (e = kl, e) : kl;
  }
  function ep(e, t, n, a, o, r) {
    o = Wg(o), a.context === null ? a.context = o : a.pendingContext = o, a = va(t), a.payload = { element: n }, r = r === void 0 ? null : r, r !== null && (a.callback = r), n = ya(e, a, t), n !== null && (Lt(n, e, t), Ko(n, e, t));
  }
  function tp(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Ef(e, t) {
    tp(e, t), (e = e.alternate) && tp(e, t);
  }
  function np(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ia(e, 67108864);
      t !== null && Lt(t, e, 67108864), Ef(e, 67108864);
    }
  }
  function ap(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = It();
      t = lc(t);
      var n = Ia(e, t);
      n !== null && Lt(n, e, t), Ef(e, t);
    }
  }
  var uo = !0;
  function ww(e, t, n, a) {
    var o = W.T;
    W.T = null;
    var r = oe.p;
    try {
      oe.p = 2, Nf(e, t, n, a);
    } finally {
      oe.p = r, W.T = o;
    }
  }
  function Sw(e, t, n, a) {
    var o = W.T;
    W.T = null;
    var r = oe.p;
    try {
      oe.p = 8, Nf(e, t, n, a);
    } finally {
      oe.p = r, W.T = o;
    }
  }
  function Nf(e, t, n, a) {
    if (uo) {
      var o = Tf(a);
      if (o === null)
        rf(
          e,
          t,
          a,
          ts,
          n
        ), op(e, a);
      else if (_w(
        o,
        e,
        t,
        n,
        a
      ))
        a.stopPropagation();
      else if (op(e, a), t & 4 && -1 < Cw.indexOf(e)) {
        for (; o !== null; ) {
          var r = _l(o);
          if (r !== null)
            switch (r.tag) {
              case 3:
                if (r = r.stateNode, r.current.memoizedState.isDehydrated) {
                  var f = Xa(r.pendingLanes);
                  if (f !== 0) {
                    var v = r;
                    for (v.pendingLanes |= 2, v.entangledLanes |= 2; f; ) {
                      var C = 1 << 31 - qt(f);
                      v.entanglements[1] |= C, f &= ~C;
                    }
                    On(r), (Ue & 6) === 0 && (Vi = Vt() + 500, cr(0));
                  }
                }
                break;
              case 31:
              case 13:
                v = Ia(r, 2), v !== null && Lt(v, r, 2), Gi(), Ef(r, 2);
            }
          if (r = Tf(a), r === null && rf(
            e,
            t,
            a,
            ts,
            n
          ), r === o) break;
          o = r;
        }
        o !== null && a.stopPropagation();
      } else
        rf(
          e,
          t,
          a,
          null,
          n
        );
    }
  }
  function Tf(e) {
    return e = fc(e), Of(e);
  }
  var ts = null;
  function Of(e) {
    if (ts = null, e = Qa(e), e !== null) {
      var t = d(e);
      if (t === null) e = null;
      else {
        var n = t.tag;
        if (n === 13) {
          if (e = m(t), e !== null) return e;
          e = null;
        } else if (n === 31) {
          if (e = p(t), e !== null) return e;
          e = null;
        } else if (n === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return ts = e, null;
  }
  function lp(e) {
    switch (e) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (kb()) {
          case Gd:
            return 2;
          case Xd:
            return 8;
          case jr:
          case Ub:
            return 32;
          case Qd:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Af = !1, Ra = null, za = null, Da = null, vr = /* @__PURE__ */ new Map(), yr = /* @__PURE__ */ new Map(), Ma = [], Cw = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function op(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Ra = null;
        break;
      case "dragenter":
      case "dragleave":
        za = null;
        break;
      case "mouseover":
      case "mouseout":
        Da = null;
        break;
      case "pointerover":
      case "pointerout":
        vr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        yr.delete(t.pointerId);
    }
  }
  function br(e, t, n, a, o, r) {
    return e === null || e.nativeEvent !== r ? (e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: a,
      nativeEvent: r,
      targetContainers: [o]
    }, t !== null && (t = _l(t), t !== null && np(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, o !== null && t.indexOf(o) === -1 && t.push(o), e);
  }
  function _w(e, t, n, a, o) {
    switch (t) {
      case "focusin":
        return Ra = br(
          Ra,
          e,
          t,
          n,
          a,
          o
        ), !0;
      case "dragenter":
        return za = br(
          za,
          e,
          t,
          n,
          a,
          o
        ), !0;
      case "mouseover":
        return Da = br(
          Da,
          e,
          t,
          n,
          a,
          o
        ), !0;
      case "pointerover":
        var r = o.pointerId;
        return vr.set(
          r,
          br(
            vr.get(r) || null,
            e,
            t,
            n,
            a,
            o
          )
        ), !0;
      case "gotpointercapture":
        return r = o.pointerId, yr.set(
          r,
          br(
            yr.get(r) || null,
            e,
            t,
            n,
            a,
            o
          )
        ), !0;
    }
    return !1;
  }
  function rp(e) {
    var t = Qa(e.target);
    if (t !== null) {
      var n = d(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = m(n), t !== null) {
            e.blockedOn = t, $d(e.priority, function() {
              ap(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = p(n), t !== null) {
            e.blockedOn = t, $d(e.priority, function() {
              ap(n);
            });
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function ns(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Tf(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var a = new n.constructor(
          n.type,
          n
        );
        uc = a, n.target.dispatchEvent(a), uc = null;
      } else
        return t = _l(n), t !== null && np(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function ip(e, t, n) {
    ns(e) && n.delete(t);
  }
  function Ew() {
    Af = !1, Ra !== null && ns(Ra) && (Ra = null), za !== null && ns(za) && (za = null), Da !== null && ns(Da) && (Da = null), vr.forEach(ip), yr.forEach(ip);
  }
  function as(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Af || (Af = !0, l.unstable_scheduleCallback(
      l.unstable_NormalPriority,
      Ew
    )));
  }
  var ls = null;
  function sp(e) {
    ls !== e && (ls = e, l.unstable_scheduleCallback(
      l.unstable_NormalPriority,
      function() {
        ls === e && (ls = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], a = e[t + 1], o = e[t + 2];
          if (typeof a != "function") {
            if (Of(a || n) === null)
              continue;
            break;
          }
          var r = _l(n);
          r !== null && (e.splice(t, 3), t -= 3, cu(
            r,
            {
              pending: !0,
              data: o,
              method: n.method,
              action: a
            },
            a,
            o
          ));
        }
      }
    ));
  }
  function fo(e) {
    function t(C) {
      return as(C, e);
    }
    Ra !== null && as(Ra, e), za !== null && as(za, e), Da !== null && as(Da, e), vr.forEach(t), yr.forEach(t);
    for (var n = 0; n < Ma.length; n++) {
      var a = Ma[n];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < Ma.length && (n = Ma[0], n.blockedOn === null); )
      rp(n), n.blockedOn === null && Ma.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (a = 0; a < n.length; a += 3) {
        var o = n[a], r = n[a + 1], f = o[Mt] || null;
        if (typeof r == "function")
          f || sp(n);
        else if (f) {
          var v = null;
          if (r && r.hasAttribute("formAction")) {
            if (o = r, f = r[Mt] || null)
              v = f.formAction;
            else if (Of(o) !== null) continue;
          } else v = f.action;
          typeof v == "function" ? n[a + 1] = v : (n.splice(a, 3), a -= 3), sp(n);
        }
      }
  }
  function cp() {
    function e(r) {
      r.canIntercept && r.info === "react-transition" && r.intercept({
        handler: function() {
          return new Promise(function(f) {
            return o = f;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      o !== null && (o(), o = null), a || setTimeout(n, 20);
    }
    function n() {
      if (!a && !navigation.transition) {
        var r = navigation.currentEntry;
        r && r.url != null && navigation.navigate(r.url, {
          state: r.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, o = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
        a = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), o !== null && (o(), o = null);
      };
    }
  }
  function Rf(e) {
    this._internalRoot = e;
  }
  os.prototype.render = Rf.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(s(409));
    var n = t.current, a = It();
    ep(n, a, e, t, null, null);
  }, os.prototype.unmount = Rf.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      ep(e.current, 2, null, e, null, null), Gi(), t[Cl] = null;
    }
  };
  function os(e) {
    this._internalRoot = e;
  }
  os.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Fd();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Ma.length && t !== 0 && t < Ma[n].priority; n++) ;
      Ma.splice(n, 0, e), n === 0 && rp(e);
    }
  };
  var up = i.version;
  if (up !== "19.3.1")
    throw Error(
      s(
        527,
        up,
        "19.3.1"
      )
    );
  oe.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
    return e = y(t), e = e !== null ? x(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Nw = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: W,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var rs = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!rs.isDisabled && rs.supportsFiber)
      try {
        To = rs.inject(
          Nw
        ), Yt = rs;
      } catch {
      }
  }
  return wr.createRoot = function(e, t) {
    if (!u(e)) throw Error(s(299));
    var n = !1, a = "", o = Wh, r = e0, f = t0;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (r = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError)), t = $g(
      e,
      1,
      !1,
      null,
      null,
      n,
      a,
      null,
      o,
      r,
      f,
      cp
    ), e[Cl] = t.current, of(e), new Rf(t);
  }, wr.hydrateRoot = function(e, t, n) {
    if (!u(e)) throw Error(s(299));
    var a = !1, o = "", r = Wh, f = e0, v = t0, C = null;
    return n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onUncaughtError !== void 0 && (r = n.onUncaughtError), n.onCaughtError !== void 0 && (f = n.onCaughtError), n.onRecoverableError !== void 0 && (v = n.onRecoverableError), n.formState !== void 0 && (C = n.formState)), t = $g(
      e,
      1,
      !0,
      t,
      n ?? null,
      a,
      o,
      C,
      r,
      f,
      v,
      cp
    ), t.context = Wg(null), n = t.current, a = It(), a = lc(a), o = va(a), o.callback = null, ya(n, o, a), n = a, t.current.lanes = n, Ao(t, n), On(t), e[Cl] = t.current, of(e), new os(t);
  }, wr.version = "19.3.1", wr;
}
var xp;
function Hw() {
  if (xp) return Df.exports;
  xp = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (i) {
        console.error(i);
      }
  }
  return l(), Df.exports = Uw(), Df.exports;
}
var Lw = Hw(), w = gd();
const Cr = /* @__PURE__ */ Aw(w), So = /* @__PURE__ */ Ow({
  __proto__: null,
  default: Cr
}, [w]), fv = w.createContext(null);
function dv() {
  return w.useContext(fv) ?? void 0;
}
const Bw = ({ container: l, children: i }) => /* @__PURE__ */ h.jsx(fv.Provider, { value: l, children: i });
function Vw(l) {
  const i = new CSSStyleSheet();
  try {
    i.replaceSync(l);
  } catch (c) {
    console.warn("[HassBridge] Failed to construct CSSStyleSheet synchronously:", c);
  }
  return i;
}
function Yw(l, i, c) {
  if ("adoptedStyleSheets" in l && Array.isArray(l.adoptedStyleSheets))
    l.adoptedStyleSheets = [...l.adoptedStyleSheets, i];
  else {
    const s = document.createElement("style");
    s.textContent = c, l.appendChild(s);
  }
}
function mv(l) {
  const { component: i, styles: c, onHassChange: s, cardSize: u = 4, getStubConfig: d } = l, m = Vw(c);
  class p extends HTMLElement {
    constructor() {
      super(), this._shadowRoot = this.attachShadow({ mode: "open" }), Yw(this._shadowRoot, m, c), this._appContainer = document.createElement("div"), this._appContainer.className = "ha-react-app-root w-full min-h-full dark", this._portalContainer = document.createElement("div"), this._portalContainer.className = "ha-react-portal-root dark", this._shadowRoot.appendChild(this._appContainer), this._shadowRoot.appendChild(this._portalContainer);
    }
    // --- Home Assistant Card Lifecycle ---
    setConfig(y) {
      this._config = y, this._render();
    }
    getCardSize() {
      return typeof u == "function" && this._config ? u(this._config) : typeof u == "number" ? u : 4;
    }
    static getStubConfig(y, x) {
      return d ? d(y, x) : {};
    }
    // --- Home Assistant Panel & Card State Sync ---
    set hass(y) {
      this._hass = y, this._syncTheme(), s && s(y), this._render();
    }
    set narrow(y) {
      this._narrow = y, this._render();
    }
    set panel(y) {
      this._panel = y, this._render();
    }
    // --- Web Component Mount / Unmount ---
    connectedCallback() {
      this._root || (this._root = Lw.createRoot(this._appContainer)), this._syncTheme(), this._render();
    }
    disconnectedCallback() {
      this._root && (this._root.unmount(), this._root = void 0);
    }
    _syncTheme() {
      this._hass?.themes?.darkMode !== !1 ? (this._appContainer.classList.add("dark"), this._portalContainer.classList.add("dark"), this._appContainer.classList.remove("light"), this._portalContainer.classList.remove("light")) : (this._appContainer.classList.remove("dark"), this._portalContainer.classList.remove("dark"), this._appContainer.classList.add("light"), this._portalContainer.classList.add("light"));
    }
    _render() {
      if (!this._root) return;
      const y = {
        hass: this._hass,
        config: this._config,
        narrow: this._narrow,
        panel: this._panel
      };
      this._root.render(
        /* @__PURE__ */ h.jsx(Bw, { container: this._portalContainer, children: /* @__PURE__ */ h.jsx(i, { ...y }) })
      );
    }
  }
  return p;
}
const wp = (l) => {
  let i;
  const c = /* @__PURE__ */ new Set(), s = (y, x) => {
    const g = typeof y == "function" ? y(i) : y;
    if (!Object.is(g, i)) {
      const S = i;
      i = x ?? (typeof g != "object" || g === null) ? g : Object.assign({}, i, g), c.forEach((_) => _(i, S));
    }
  }, u = () => i, p = { setState: s, getState: u, getInitialState: () => b, subscribe: (y) => (c.add(y), () => c.delete(y)) }, b = i = l(s, u, p);
  return p;
}, qw = ((l) => l ? wp(l) : wp), Gw = (l) => l;
function Xw(l, i = Gw) {
  const c = Cr.useSyncExternalStore(
    l.subscribe,
    Cr.useCallback(() => i(l.getState()), [l, i]),
    () => i(l.getInitialState())
  );
  return Cr.useDebugValue(c), c;
}
const Sp = (l) => {
  const i = qw(l), c = (s) => Xw(i, s);
  return Object.assign(c, i), c;
}, Qw = ((l) => l ? Sp(l) : Sp);
function is(l, i, c) {
  const s = { ...i }, u = { ...c };
  for (const d of l)
    s[d.node_id] || (s[d.node_id] = d.brand), u[d.node_id] || (u[d.node_id] = d.latest_version || d.installed_version);
  return { brands: s, versions: u };
}
const Rt = Qw((l, i) => ({
  hass: null,
  fleetNodes: [],
  unmanagedCandidates: [],
  fleetSummary: null,
  isLoading: !0,
  isRefreshing: !1,
  // UI state initialized cleanly
  expandedNodes: /* @__PURE__ */ new Set(),
  searchQuery: "",
  filterStatus: "all",
  activeModal: { type: null, node: null },
  changelogCache: {},
  selectedBrands: {},
  selectedVersions: {},
  submitting: {},
  errors: {},
  setHass: (c) => {
    l({ hass: c });
  },
  setSearchQuery: (c) => l({ searchQuery: c }),
  setFilterStatus: (c) => l({ filterStatus: c }),
  toggleAccordion: (c) => {
    const { expandedNodes: s, fleetNodes: u, probeNode: d } = i(), m = new Set(s);
    if (m.has(c))
      m.delete(c);
    else {
      m.add(c);
      const p = u.find((b) => b.node_id === c);
      p && d(p.entry_id);
    }
    l({ expandedNodes: m });
  },
  expandAll: () => {
    const { fleetNodes: c } = i();
    l({ expandedNodes: new Set(c.map((s) => s.node_id)) });
  },
  collapseAll: () => {
    l({ expandedNodes: /* @__PURE__ */ new Set() });
  },
  setActiveModal: (c, s = null) => {
    l({ activeModal: { type: c, node: s } });
  },
  setSelectedBrand: (c, s) => {
    l((u) => ({
      selectedBrands: { ...u.selectedBrands, [c]: s }
    }));
  },
  setSelectedVersion: (c, s) => {
    l((u) => ({
      selectedVersions: { ...u.selectedVersions, [c]: s }
    }));
  },
  subscribeFleet: async () => {
    const { hass: c, fetchFleet: s } = i();
    if (!c?.connection) return () => {
    };
    l({ isLoading: !0 });
    try {
      return await c.connection.subscribeMessage(
        (d) => {
          if (d && typeof d == "object" && "event" in d) {
            const y = d.event, x = d.data;
            if (y === "snapshot") {
              const g = x?.managed_nodes || d.managed_nodes || [], S = x?.unmanaged_candidates || d.unmanaged_candidates || [], _ = x?.summary || d.summary || null;
              l((T) => {
                const { brands: A, versions: E } = is(
                  g,
                  T.selectedBrands,
                  T.selectedVersions
                );
                return {
                  fleetNodes: g,
                  unmanagedCandidates: S,
                  fleetSummary: _ || T.fleetSummary,
                  isLoading: !1,
                  selectedBrands: A,
                  selectedVersions: E
                };
              });
              return;
            }
            if (y === "ota_progress" && x) {
              l((g) => ({
                fleetNodes: g.fleetNodes.map(
                  (S) => S.node_id === x.node_id || S.entry_id === x.entry_id ? {
                    ...S,
                    ota_in_progress: x.in_progress,
                    ota_progress: x.progress,
                    status_message: x.status
                  } : S
                )
              }));
              return;
            }
            if (y === "node_status" && x) {
              l((g) => ({
                fleetNodes: g.fleetNodes.map(
                  (S) => S.node_id === x.node_id || S.entry_id === x.entry_id ? {
                    ...S,
                    is_online: x.is_online,
                    latency_ms: x.latency_ms ?? S.latency_ms
                  } : S
                )
              }));
              return;
            }
            if (y === "node_registered" && x?.node) {
              const g = x.node;
              l((S) => {
                const T = S.fleetNodes.some((D) => D.node_id === g.node_id) ? S.fleetNodes.map((D) => D.node_id === g.node_id ? g : D) : [...S.fleetNodes, g], { brands: A, versions: E } = is(
                  T,
                  S.selectedBrands,
                  S.selectedVersions
                );
                return {
                  fleetNodes: T,
                  selectedBrands: A,
                  selectedVersions: E
                };
              });
              return;
            }
            if (y === "node_unregistered" && x) {
              l((g) => ({
                fleetNodes: g.fleetNodes.filter(
                  (S) => S.node_id !== x.node_id && S.entry_id !== x.entry_id
                )
              }));
              return;
            }
            if (y === "node_updated" && x?.node) {
              const g = x.node;
              l((S) => ({
                fleetNodes: S.fleetNodes.map(
                  (_) => _.node_id === g.node_id ? g : _
                )
              }));
              return;
            }
            if (y === "candidates_updated" && x) {
              l({ unmanagedCandidates: x.candidates || [] });
              return;
            }
          }
          const m = d?.managed_nodes || [], p = d?.unmanaged_candidates || [], b = d?.summary || null;
          l((y) => {
            const { brands: x, versions: g } = is(
              m,
              y.selectedBrands,
              y.selectedVersions
            );
            return {
              fleetNodes: m,
              unmanagedCandidates: p,
              fleetSummary: b || y.fleetSummary,
              isLoading: !1,
              selectedBrands: x,
              selectedVersions: g
            };
          });
        },
        { type: "linkerlabs/fleet/subscribe" }
      );
    } catch (u) {
      return console.warn("WebSocket subscription fallback to polling:", u), await s(), () => {
      };
    }
  },
  fetchFleet: async (c = !1) => {
    const { hass: s } = i();
    if (s?.connection) {
      c || l({ isLoading: !0 });
      try {
        const u = await s.connection.sendMessagePromise({
          type: "linkerlabs/fleet/get_devices"
        }), d = u.managed_nodes || [], m = u.unmanaged_candidates || [], p = u.summary || null;
        l((b) => {
          const { brands: y, versions: x } = is(
            d,
            b.selectedBrands,
            b.selectedVersions
          );
          return {
            fleetNodes: d,
            unmanagedCandidates: m,
            fleetSummary: p || b.fleetSummary,
            isLoading: !1,
            selectedBrands: y,
            selectedVersions: x
          };
        });
      } catch (u) {
        console.error("Failed to query LinkerLabs fleet:", u), l({ isLoading: !1 });
      }
    }
  },
  refreshFleet: async () => {
    const { hass: c } = i();
    if (c?.connection) {
      l({ isRefreshing: !0 });
      try {
        await c.connection.sendMessagePromise({
          type: "linkerlabs/fleet/refresh"
        });
      } catch (s) {
        console.error("Fleet refresh failed:", s);
      } finally {
        l({ isRefreshing: !1 });
      }
    }
  },
  probeNode: async (c) => {
    const { hass: s } = i();
    if (s?.connection)
      try {
        const u = {
          type: "linkerlabs/fleet/probe_node"
        };
        c && (u.entry_id = c), await s.connection.sendMessagePromise(u);
      } catch (u) {
        console.debug("On-demand node probe completed:", u);
      }
  },
  flashNode: async (c) => {
    const { hass: s, selectedBrands: u, selectedVersions: d } = i();
    if (!s?.connection) return;
    const m = u[c.node_id] || c.brand, p = d[c.node_id] || c.latest_version;
    l((b) => ({
      submitting: { ...b.submitting, [c.node_id]: !0 },
      errors: { ...b.errors, [c.node_id]: "" }
    }));
    try {
      await s.connection.sendMessagePromise({
        type: "linkerlabs/fleet/flash_node",
        entry_id: c.entry_id,
        target_brand: m,
        target_version: p
      });
    } catch (b) {
      const y = b instanceof Error ? b.message : String(b);
      l((x) => ({
        errors: { ...x.errors, [c.node_id]: y }
      }));
    } finally {
      l((b) => ({
        submitting: { ...b.submitting, [c.node_id]: !1 }
      }));
    }
  },
  flashEntity: async (c, s, u) => {
    const { hass: d } = i();
    if (d) {
      l((m) => ({
        submitting: { ...m.submitting, [c]: !0 },
        errors: { ...m.errors, [c]: "" }
      }));
      try {
        await d.callService("linkerlabs", "flash_firmware", {
          entity_id: c,
          target_brand: s,
          target_version: u
        });
      } catch (m) {
        const p = m instanceof Error ? m.message : String(m);
        l((b) => ({
          errors: { ...b.errors, [c]: p }
        }));
      } finally {
        l((m) => ({
          submitting: { ...m.submitting, [c]: !1 }
        }));
      }
    }
  },
  restartNode: async (c) => {
    const { hass: s } = i();
    if (!s?.connection) return !1;
    try {
      return (await s.connection.sendMessagePromise({
        type: "linkerlabs/fleet/restart_node",
        entry_id: c
      })).success;
    } catch (u) {
      return console.error("Failed to restart node:", u), !1;
    }
  },
  rollbackNode: async (c) => {
    const { hass: s } = i();
    if (!s?.connection) return !1;
    try {
      return (await s.connection.sendMessagePromise({
        type: "linkerlabs/fleet/rollback_node",
        entry_id: c
      })).success;
    } catch (u) {
      return console.error("Failed to rollback node:", u), !1;
    }
  },
  cancelFlash: async (c) => {
    const { hass: s } = i();
    if (!s?.connection) return !1;
    try {
      return (await s.connection.sendMessagePromise({
        type: "linkerlabs/fleet/cancel_flash",
        entry_id: c
      })).success;
    } catch (u) {
      return console.error("Failed to cancel flash:", u), !1;
    }
  },
  adoptCandidate: async (c) => {
    const { hass: s } = i();
    if (!s?.connection) return !1;
    try {
      return (await s.connection.sendMessagePromise({
        type: "linkerlabs/fleet/adopt_node",
        candidate_id: c
      })).success;
    } catch (u) {
      return console.error("Failed to adopt candidate:", u), !1;
    }
  },
  batchFlash: async (c, s, u) => {
    const { hass: d } = i();
    if (d?.connection)
      try {
        const m = {
          type: "linkerlabs/fleet/batch_flash"
        };
        c && (m.target_version = c), s && (m.target_brand = s), u && u.length > 0 && (m.node_ids = u), await d.connection.sendMessagePromise(m);
      } catch (m) {
        console.error("Failed to trigger batch flash:", m);
      }
  },
  getReleaseNotes: async (c) => {
    const { hass: s, changelogCache: u } = i();
    if (!s?.connection) return null;
    const d = c || "latest";
    if (u[d])
      return u[d];
    try {
      const m = {
        type: "linkerlabs/fleet/get_release_notes"
      };
      c && (m.version = c);
      const p = await s.connection.sendMessagePromise(m);
      return p.release_notes && l((b) => ({
        changelogCache: { ...b.changelogCache, [d]: p.release_notes }
      })), p.release_notes;
    } catch (m) {
      return console.error("Failed to get release notes:", m), null;
    }
  }
}));
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zw = (l) => l.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), hv = (...l) => l.filter((i, c, s) => !!i && i.trim() !== "" && s.indexOf(i) === c).join(" ").trim();
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Kw = {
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
const Pw = w.forwardRef(
  ({
    color: l = "currentColor",
    size: i = 24,
    strokeWidth: c = 2,
    absoluteStrokeWidth: s,
    className: u = "",
    children: d,
    iconNode: m,
    ...p
  }, b) => w.createElement(
    "svg",
    {
      ref: b,
      ...Kw,
      width: i,
      height: i,
      stroke: l,
      strokeWidth: s ? Number(c) * 24 / Number(i) : c,
      className: hv("lucide", u),
      ...p
    },
    [
      ...m.map(([y, x]) => w.createElement(y, x)),
      ...Array.isArray(d) ? d : [d]
    ]
  )
);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qe = (l, i) => {
  const c = w.forwardRef(
    ({ className: s, ...u }, d) => w.createElement(Pw, {
      ref: d,
      iconNode: i,
      className: hv(`lucide-${Zw(l)}`, s),
      ...u
    })
  );
  return c.displayName = `${l}`, c;
};
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Iw = [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
], pd = qe("Activity", Iw);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jw = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m4.9 4.9 14.2 14.2", key: "1m5liu" }]
], Fw = qe("Ban", Jw);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $w = [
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
], Ww = qe("Cable", $w);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const eS = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], As = qe("Check", eS);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tS = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], Hs = qe("ChevronDown", tS);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const nS = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]], gv = qe("ChevronUp", nS);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const aS = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
], lS = qe("CircleAlert", aS);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const oS = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], rS = qe("CircleCheck", oS);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const iS = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
], sS = qe("Clock", iS);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const cS = [
  ["path", { d: "M12 13v8", key: "1l5pq0" }],
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }]
], uS = qe("CloudUpload", cS);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fS = [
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
], Ls = qe("Cpu", fS);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dS = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
], pv = qe("FileText", dS);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mS = [
  ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
  ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
], hS = qe("Gauge", mS);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gS = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
], pS = qe("History", gS);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vS = [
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
], vv = qe("Layers", vS);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yS = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]], ys = qe("LoaderCircle", yS);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bS = [
  ["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", key: "1vaf9d" }],
  ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", key: "u1ii0m" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", key: "1j5fej" }],
  ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", key: "10b0cb" }]
], Cp = qe("Radio", bS);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xS = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], wS = qe("RefreshCw", xS);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const SS = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], vd = qe("RotateCcw", SS);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const CS = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
], _S = qe("Search", CS);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ES = [
  ["path", { d: "M7 2h13a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-5", key: "bt2siv" }],
  ["path", { d: "M10 10 2.5 2.5C2 2 2 2.5 2 5v3a2 2 0 0 0 2 2h6z", key: "1hjrv1" }],
  ["path", { d: "M22 17v-1a2 2 0 0 0-2-2h-1", key: "1iynyr" }],
  ["path", { d: "M4 14a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16.5l1-.5.5.5-8-8H4z", key: "161ggg" }],
  ["path", { d: "M6 18h.01", key: "uhywen" }],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
], NS = qe("ServerOff", ES);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const TS = [
  ["rect", { width: "20", height: "8", x: "2", y: "2", rx: "2", ry: "2", key: "ngkwjq" }],
  ["rect", { width: "20", height: "8", x: "2", y: "14", rx: "2", ry: "2", key: "iecqi9" }],
  ["line", { x1: "6", x2: "6.01", y1: "6", y2: "6", key: "16zg32" }],
  ["line", { x1: "6", x2: "6.01", y1: "18", y2: "18", key: "nzw8ys" }]
], OS = qe("Server", TS);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const AS = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], Pf = qe("ShieldCheck", AS);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const RS = [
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
], zS = qe("Sparkles", RS);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const DS = [
  ["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]
], MS = qe("Thermometer", DS);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jS = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
], yv = qe("TriangleAlert", jS);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const kS = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
], US = qe("Wifi", kS);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const HS = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], LS = qe("X", HS);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const BS = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
], bv = qe("Zap", BS), VS = ({ fleetNodes: l }) => {
  const i = l.filter((m) => m.is_online !== !1).length, c = l.length - i, s = l.filter(
    (m) => m.latest_version && m.latest_version !== m.installed_version
  ).length, u = c === 0 ? "success" : i > 0 ? "warning" : "error", d = l.length === 0 ? "0 Nodes" : c === 0 ? `${i} Online` : i === 0 ? `${c} Offline` : `${i} Online • ${c} Offline`;
  return /* @__PURE__ */ h.jsxs("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-3 mb-6", children: [
    /* @__PURE__ */ h.jsxs("div", { className: "rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 flex flex-col justify-between shadow-sm", children: [
      /* @__PURE__ */ h.jsxs("div", { className: "flex items-center justify-between text-muted-foreground text-xs font-medium", children: [
        /* @__PURE__ */ h.jsx("span", { children: "Managed Nodes" }),
        /* @__PURE__ */ h.jsx(OS, { className: "h-3.5 w-3.5 opacity-60" })
      ] }),
      /* @__PURE__ */ h.jsxs("div", { className: "mt-2 flex items-center gap-2", children: [
        /* @__PURE__ */ h.jsx(
          "span",
          {
            className: `inline-block h-2 w-2 rounded-full ${u === "success" ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]" : u === "warning" ? "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]" : "bg-rose-400 shadow-[0_0_8px_rgba(244,63,94,0.6)]"}`
          }
        ),
        /* @__PURE__ */ h.jsx("span", { className: "text-sm font-semibold text-foreground", children: d })
      ] })
    ] }),
    /* @__PURE__ */ h.jsxs("div", { className: "rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 flex flex-col justify-between shadow-sm", children: [
      /* @__PURE__ */ h.jsxs("div", { className: "flex items-center justify-between text-muted-foreground text-xs font-medium", children: [
        /* @__PURE__ */ h.jsx("span", { children: "Firmware Lifecycle" }),
        /* @__PURE__ */ h.jsx(pd, { className: "h-3.5 w-3.5 opacity-60" })
      ] }),
      /* @__PURE__ */ h.jsx("div", { className: "mt-2", children: /* @__PURE__ */ h.jsx(
        "span",
        {
          className: `text-sm font-semibold ${s > 0 ? "text-amber-400" : "text-emerald-400"}`,
          children: s > 0 ? `${s} Update Available` : "All Up to Date"
        }
      ) })
    ] }),
    /* @__PURE__ */ h.jsxs("div", { className: "rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 flex flex-col justify-between shadow-sm", children: [
      /* @__PURE__ */ h.jsxs("div", { className: "flex items-center justify-between text-muted-foreground text-xs font-medium", children: [
        /* @__PURE__ */ h.jsx("span", { children: "LAN Socket Push" }),
        /* @__PURE__ */ h.jsx(Ls, { className: "h-3.5 w-3.5 opacity-60" })
      ] }),
      /* @__PURE__ */ h.jsx("div", { className: "mt-2 text-sm font-semibold text-foreground", children: "Port 3232 (Direct)" })
    ] }),
    /* @__PURE__ */ h.jsxs("div", { className: "rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 flex flex-col justify-between shadow-sm", children: [
      /* @__PURE__ */ h.jsxs("div", { className: "flex items-center justify-between text-muted-foreground text-xs font-medium", children: [
        /* @__PURE__ */ h.jsx("span", { children: "Hardware Profile" }),
        /* @__PURE__ */ h.jsx(Pf, { className: "h-3.5 w-3.5 opacity-60" })
      ] }),
      /* @__PURE__ */ h.jsx("div", { className: "mt-2 text-sm font-semibold text-foreground", children: "Rev 1.0 (ESP32)" })
    ] })
  ] });
};
function xv(l) {
  var i, c, s = "";
  if (typeof l == "string" || typeof l == "number") s += l;
  else if (typeof l == "object") if (Array.isArray(l)) {
    var u = l.length;
    for (i = 0; i < u; i++) l[i] && (c = xv(l[i])) && (s && (s += " "), s += c);
  } else for (c in l) l[c] && (s && (s += " "), s += c);
  return s;
}
function wv() {
  for (var l, i, c = 0, s = "", u = arguments.length; c < u; c++) (l = arguments[c]) && (i = xv(l)) && (s && (s += " "), s += i);
  return s;
}
const _p = (l) => typeof l == "boolean" ? `${l}` : l === 0 ? "0" : l, Ep = wv, Sv = (l, i) => (c) => {
  var s;
  if (i?.variants == null) return Ep(l, c?.class, c?.className);
  const { variants: u, defaultVariants: d } = i, m = Object.keys(u).map((y) => {
    const x = c?.[y], g = d?.[y];
    if (x === null) return null;
    const S = _p(x) || _p(g);
    return u[y][S];
  }), p = c && Object.entries(c).reduce((y, x) => {
    let [g, S] = x;
    return S === void 0 || (y[g] = S), y;
  }, {}), b = i == null || (s = i.compoundVariants) === null || s === void 0 ? void 0 : s.reduce((y, x) => {
    let { class: g, className: S, ..._ } = x;
    return Object.entries(_).every((T) => {
      let [A, E] = T;
      return Array.isArray(E) ? E.includes({
        ...d,
        ...p
      }[A]) : {
        ...d,
        ...p
      }[A] === E;
    }) ? [
      ...y,
      g,
      S
    ] : y;
  }, []);
  return Ep(l, m, b, c?.class, c?.className);
}, YS = (l, i) => {
  const c = new Array(l.length + i.length);
  for (let s = 0; s < l.length; s++)
    c[s] = l[s];
  for (let s = 0; s < i.length; s++)
    c[l.length + s] = i[s];
  return c;
}, qS = (l, i) => ({
  classGroupId: l,
  validator: i
}), Cv = (l = /* @__PURE__ */ new Map(), i = null, c) => ({
  nextPart: l,
  validators: i,
  classGroupId: c
}), Rs = "-", Np = [], GS = "arbitrary..", XS = (l) => {
  const i = ZS(l), {
    conflictingClassGroups: c,
    conflictingClassGroupModifiers: s
  } = l;
  return {
    getClassGroupId: (m) => {
      if (m.startsWith("[") && m.endsWith("]"))
        return QS(m);
      const p = m.split(Rs), b = p[0] === "" && p.length > 1 ? 1 : 0;
      return _v(p, b, i);
    },
    getConflictingClassGroupIds: (m, p) => {
      if (p) {
        const b = s[m], y = c[m];
        return b ? y ? YS(y, b) : b : y || Np;
      }
      return c[m] || Np;
    }
  };
}, _v = (l, i, c) => {
  if (l.length - i === 0)
    return c.classGroupId;
  const u = l[i], d = c.nextPart.get(u);
  if (d) {
    const y = _v(l, i + 1, d);
    if (y) return y;
  }
  const m = c.validators;
  if (m === null)
    return;
  const p = i === 0 ? l.join(Rs) : l.slice(i).join(Rs), b = m.length;
  for (let y = 0; y < b; y++) {
    const x = m[y];
    if (x.validator(p))
      return x.classGroupId;
  }
}, QS = (l) => l.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const i = l.slice(1, -1), c = i.indexOf(":"), s = i.slice(0, c);
  return s ? GS + s : void 0;
})(), ZS = (l) => {
  const {
    theme: i,
    classGroups: c
  } = l;
  return KS(c, i);
}, KS = (l, i) => {
  const c = Cv();
  for (const s in l) {
    const u = l[s];
    yd(u, c, s, i);
  }
  return c;
}, yd = (l, i, c, s) => {
  const u = l.length;
  for (let d = 0; d < u; d++) {
    const m = l[d];
    PS(m, i, c, s);
  }
}, PS = (l, i, c, s) => {
  if (typeof l == "string") {
    IS(l, i, c);
    return;
  }
  if (typeof l == "function") {
    JS(l, i, c, s);
    return;
  }
  FS(l, i, c, s);
}, IS = (l, i, c) => {
  const s = l === "" ? i : Ev(i, l);
  s.classGroupId = c;
}, JS = (l, i, c, s) => {
  if ($S(l)) {
    yd(l(s), i, c, s);
    return;
  }
  i.validators === null && (i.validators = []), i.validators.push(qS(c, l));
}, FS = (l, i, c, s) => {
  const u = Object.entries(l), d = u.length;
  for (let m = 0; m < d; m++) {
    const [p, b] = u[m];
    yd(b, Ev(i, p), c, s);
  }
}, Ev = (l, i) => {
  let c = l;
  const s = i.split(Rs), u = s.length;
  for (let d = 0; d < u; d++) {
    const m = s[d];
    let p = c.nextPart.get(m);
    p || (p = Cv(), c.nextPart.set(m, p)), c = p;
  }
  return c;
}, $S = (l) => "isThemeGetter" in l && l.isThemeGetter === !0, WS = (l) => {
  if (l < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let i = 0, c = /* @__PURE__ */ Object.create(null), s = /* @__PURE__ */ Object.create(null);
  const u = (d, m) => {
    c[d] = m, i++, i > l && (i = 0, s = c, c = /* @__PURE__ */ Object.create(null));
  };
  return {
    get(d) {
      let m = c[d];
      if (m !== void 0)
        return m;
      if ((m = s[d]) !== void 0)
        return u(d, m), m;
    },
    set(d, m) {
      d in c ? c[d] = m : u(d, m);
    }
  };
}, If = "!", Tp = ":", e2 = [], Op = (l, i, c, s, u) => ({
  modifiers: l,
  hasImportantModifier: i,
  baseClassName: c,
  maybePostfixModifierPosition: s,
  isExternal: u
}), t2 = (l) => {
  const {
    prefix: i,
    experimentalParseClassName: c
  } = l;
  let s = (u) => {
    const d = [];
    let m = 0, p = 0, b = 0, y;
    const x = u.length;
    for (let A = 0; A < x; A++) {
      const E = u[A];
      if (m === 0 && p === 0) {
        if (E === Tp) {
          d.push(u.slice(b, A)), b = A + 1;
          continue;
        }
        if (E === "/") {
          y = A;
          continue;
        }
      }
      E === "[" ? m++ : E === "]" ? m-- : E === "(" ? p++ : E === ")" && p--;
    }
    const g = d.length === 0 ? u : u.slice(b);
    let S = g, _ = !1;
    g.endsWith(If) ? (S = g.slice(0, -1), _ = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      g.startsWith(If) && (S = g.slice(1), _ = !0)
    );
    const T = y && y > b ? y - b : void 0;
    return Op(d, _, S, T);
  };
  if (i) {
    const u = i + Tp, d = s;
    s = (m) => m.startsWith(u) ? d(m.slice(u.length)) : Op(e2, !1, m, void 0, !0);
  }
  if (c) {
    const u = s;
    s = (d) => c({
      className: d,
      parseClassName: u
    });
  }
  return s;
}, n2 = (l) => {
  const i = /* @__PURE__ */ new Map();
  return l.orderSensitiveModifiers.forEach((c, s) => {
    i.set(c, 1e6 + s);
  }), (c) => {
    const s = [];
    let u = [];
    for (let d = 0; d < c.length; d++) {
      const m = c[d], p = m[0] === "[", b = i.has(m);
      p || b ? (u.length > 0 && (u.sort(), s.push(...u), u = []), s.push(m)) : u.push(m);
    }
    return u.length > 0 && (u.sort(), s.push(...u)), s;
  };
}, a2 = (l) => ({
  cache: WS(l.cacheSize),
  parseClassName: t2(l),
  sortModifiers: n2(l),
  postfixLookupClassGroupIds: l2(l),
  ...XS(l)
}), l2 = (l) => {
  const i = /* @__PURE__ */ Object.create(null), c = l.postfixLookupClassGroups;
  if (c)
    for (let s = 0; s < c.length; s++)
      i[c[s]] = !0;
  return i;
}, o2 = /\s+/, r2 = (l, i) => {
  const {
    parseClassName: c,
    getClassGroupId: s,
    getConflictingClassGroupIds: u,
    sortModifiers: d,
    postfixLookupClassGroupIds: m
  } = i, p = [], b = l.trim().split(o2);
  let y = "";
  for (let x = b.length - 1; x >= 0; x -= 1) {
    const g = b[x], {
      isExternal: S,
      modifiers: _,
      hasImportantModifier: T,
      baseClassName: A,
      maybePostfixModifierPosition: E
    } = c(g);
    if (S) {
      y = g + (y.length > 0 ? " " + y : y);
      continue;
    }
    let D = !!E, V;
    if (D) {
      const G = A.substring(0, E);
      V = s(G);
      const Y = V && m[V] ? s(A) : void 0;
      Y && Y !== V && (V = Y, D = !1);
    } else
      V = s(A);
    if (!V) {
      if (!D) {
        y = g + (y.length > 0 ? " " + y : y);
        continue;
      }
      if (V = s(A), !V) {
        y = g + (y.length > 0 ? " " + y : y);
        continue;
      }
      D = !1;
    }
    const L = _.length === 0 ? "" : _.length === 1 ? _[0] : d(_).join(":"), z = T ? L + If : L, P = z + V;
    if (p.indexOf(P) > -1)
      continue;
    p.push(P);
    const q = u(V, D);
    for (let G = 0; G < q.length; ++G) {
      const Y = q[G];
      p.push(z + Y);
    }
    y = g + (y.length > 0 ? " " + y : y);
  }
  return y;
}, i2 = (...l) => {
  let i = 0, c, s, u = "";
  for (; i < l.length; )
    (c = l[i++]) && (s = Nv(c)) && (u && (u += " "), u += s);
  return u;
}, Nv = (l) => {
  if (typeof l == "string")
    return l;
  let i, c = "";
  for (let s = 0; s < l.length; s++)
    l[s] && (i = Nv(l[s])) && (c && (c += " "), c += i);
  return c;
}, s2 = (l, ...i) => {
  let c, s, u, d;
  const m = (b) => {
    const y = i.reduce((x, g) => g(x), l());
    return c = a2(y), s = c.cache.get, u = c.cache.set, d = p, p(b);
  }, p = (b) => {
    const y = s(b);
    if (y)
      return y;
    const x = r2(b, c);
    return u(b, x), x;
  };
  return d = m, (...b) => d(i2(...b));
}, c2 = [], ut = (l) => {
  const i = (c) => c[l] || c2;
  return i.isThemeGetter = !0, i.themeKey = l, i;
}, Tv = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Ov = /^\((?:(\w[\w-]*):)?(.+)\)$/i, u2 = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, f2 = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, d2 = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, m2 = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark)\(.+\)$/, h2 = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, g2 = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, ka = (l) => u2.test(l), Ee = (l) => !!l && !Number.isNaN(Number(l)), An = (l) => !!l && Number.isInteger(Number(l)), Hf = (l) => l.endsWith("%") && Ee(l.slice(0, -1)), Fn = (l) => f2.test(l), Av = () => !0, p2 = (l) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  d2.test(l) && !m2.test(l)
), bd = () => !1, v2 = (l) => h2.test(l), y2 = (l) => g2.test(l), b2 = (l) => !ue(l) && !fe(l), x2 = (l) => l.startsWith("@container") && (l[10] === "/" && l[11] !== void 0 || l[11] === "s" && l[16] !== void 0 && l.startsWith("-size/", 10) || l[11] === "n" && l[18] !== void 0 && l.startsWith("-normal/", 10)), w2 = (l) => Ya(l, Dv, bd), ue = (l) => Tv.test(l), ml = (l) => Ya(l, Mv, p2), Ap = (l) => Ya(l, A2, Ee), S2 = (l) => Ya(l, kv, Av), C2 = (l) => Ya(l, jv, bd), Rp = (l) => Ya(l, Rv, bd), _2 = (l) => Ya(l, zv, y2), ss = (l) => Ya(l, Uv, v2), fe = (l) => Ov.test(l), Sr = (l) => yl(l, Mv), E2 = (l) => yl(l, jv), zp = (l) => yl(l, Rv), N2 = (l) => yl(l, Dv), T2 = (l) => yl(l, zv), cs = (l) => yl(l, Uv, !0), O2 = (l) => yl(l, kv, !0), Ya = (l, i, c) => {
  const s = Tv.exec(l);
  return s ? s[1] ? i(s[1]) : c(s[2]) : !1;
}, yl = (l, i, c = !1) => {
  const s = Ov.exec(l);
  return s ? s[1] ? i(s[1]) : c : !1;
}, Rv = (l) => l === "position" || l === "percentage", zv = (l) => l === "image" || l === "url", Dv = (l) => l === "length" || l === "size" || l === "bg-size", Mv = (l) => l === "length", A2 = (l) => l === "number", jv = (l) => l === "family-name", kv = (l) => l === "number" || l === "weight", Uv = (l) => l === "shadow", R2 = () => {
  const l = ut("color"), i = ut("font"), c = ut("text"), s = ut("font-weight"), u = ut("tracking"), d = ut("leading"), m = ut("breakpoint"), p = ut("container"), b = ut("spacing"), y = ut("radius"), x = ut("shadow"), g = ut("inset-shadow"), S = ut("text-shadow"), _ = ut("drop-shadow"), T = ut("blur"), A = ut("perspective"), E = ut("aspect"), D = ut("ease"), V = ut("animate"), L = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], z = () => [
    "center",
    "top",
    "bottom",
    "left",
    "right",
    "top-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-top",
    "top-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-top",
    "bottom-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-bottom",
    "bottom-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-bottom"
  ], P = () => [...z(), fe, ue], q = () => ["auto", "hidden", "clip", "visible", "scroll"], G = () => ["auto", "contain", "none"], Y = () => [fe, ue, b], ee = () => [ka, "full", "auto", ...Y()], se = () => [An, "none", "subgrid", fe, ue], ie = () => ["auto", {
    span: ["full", An, fe, ue]
  }, An, fe, ue], ae = () => [An, "auto", fe, ue], ge = () => ["auto", "min", "max", "fr", fe, ue], he = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], $ = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], k = () => ["auto", ...Y()], J = () => [ka, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...Y()], I = () => [p, ka, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...Y()], re = () => [ka, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...Y()], X = () => [l, fe, ue], we = () => [...z(), zp, Rp, {
    position: [fe, ue]
  }], De = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], Xe = () => ["auto", "cover", "contain", N2, w2, {
    size: [fe, ue]
  }], O = () => [Hf, Sr, ml], Q = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    y,
    fe,
    ue
  ], F = () => ["", Ee, Sr, ml], le = () => ["solid", "dashed", "dotted", "double"], be = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], me = () => [Ee, Hf, zp, Rp], te = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    T,
    fe,
    ue
  ], W = () => ["none", Ee, fe, ue], oe = () => ["none", Ee, fe, ue], ye = () => [Ee, fe, ue], Oe = () => [ka, "full", ...Y()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [Fn],
      breakpoint: [Fn],
      color: [Av],
      container: [Fn],
      "drop-shadow": [Fn],
      ease: ["in", "out", "in-out"],
      font: [b2],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [Fn],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [Fn],
      shadow: [Fn],
      spacing: ["px", Ee],
      text: [Fn],
      "text-shadow": [Fn],
      tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
    },
    classGroups: {
      // --------------
      // --- Layout ---
      // --------------
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", ka, ue, fe, E]
      }],
      /**
       * Container
       * @see https://tailwindcss.com/docs/container
       * @deprecated since Tailwind CSS v4.0.0
       */
      container: ["container"],
      /**
       * Container Type
       * @see https://tailwindcss.com/docs/responsive-design#container-queries
       */
      "container-type": [{
        "@container": ["", "normal", "size", fe, ue]
      }],
      /**
       * Container Name
       * @see https://tailwindcss.com/docs/responsive-design#named-containers
       */
      "container-named": [x2],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [Ee, "auto", ue, fe, p]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": L()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": L()
      }],
      /**
       * Break Inside
       * @see https://tailwindcss.com/docs/break-inside
       */
      "break-inside": [{
        "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
      }],
      /**
       * Box Decoration Break
       * @see https://tailwindcss.com/docs/box-decoration-break
       */
      "box-decoration": [{
        "box-decoration": ["slice", "clone"]
      }],
      /**
       * Box Sizing
       * @see https://tailwindcss.com/docs/box-sizing
       */
      box: [{
        box: ["border", "content"]
      }],
      /**
       * Display
       * @see https://tailwindcss.com/docs/display
       */
      display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
      /**
       * Screen Reader Only
       * @see https://tailwindcss.com/docs/display#screen-reader-only
       */
      sr: ["sr-only", "not-sr-only"],
      /**
       * Floats
       * @see https://tailwindcss.com/docs/float
       */
      float: [{
        float: ["right", "left", "none", "start", "end"]
      }],
      /**
       * Clear
       * @see https://tailwindcss.com/docs/clear
       */
      clear: [{
        clear: ["left", "right", "both", "none", "start", "end"]
      }],
      /**
       * Isolation
       * @see https://tailwindcss.com/docs/isolation
       */
      isolation: ["isolate", "isolation-auto"],
      /**
       * Object Fit
       * @see https://tailwindcss.com/docs/object-fit
       */
      "object-fit": [{
        object: ["contain", "cover", "fill", "none", "scale-down"]
      }],
      /**
       * Object Position
       * @see https://tailwindcss.com/docs/object-position
       */
      "object-position": [{
        object: P()
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: q()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": q()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": q()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: G()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": G()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": G()
      }],
      /**
       * Position
       * @see https://tailwindcss.com/docs/position
       */
      position: ["static", "fixed", "absolute", "relative", "sticky"],
      /**
       * Inset
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      inset: [{
        inset: ee()
      }],
      /**
       * Inset Inline
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": ee()
      }],
      /**
       * Inset Block
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": ee()
      }],
      /**
       * Inset Inline Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-s` in next major release
       */
      start: [{
        "inset-s": ee(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-s-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        start: ee()
      }],
      /**
       * Inset Inline End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-e` in next major release
       */
      end: [{
        "inset-e": ee(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-e-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        end: ee()
      }],
      /**
       * Inset Block Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-bs": [{
        "inset-bs": ee()
      }],
      /**
       * Inset Block End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-be": [{
        "inset-be": ee()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: ee()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: ee()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: ee()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: ee()
      }],
      /**
       * Visibility
       * @see https://tailwindcss.com/docs/visibility
       */
      visibility: ["visible", "invisible", "collapse"],
      /**
       * Z-Index
       * @see https://tailwindcss.com/docs/z-index
       */
      z: [{
        z: [An, "auto", fe, ue]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [ka, "full", "auto", p, ...Y()]
      }],
      /**
       * Flex Direction
       * @see https://tailwindcss.com/docs/flex-direction
       */
      "flex-direction": [{
        flex: ["row", "row-reverse", "col", "col-reverse"]
      }],
      /**
       * Flex Wrap
       * @see https://tailwindcss.com/docs/flex-wrap
       */
      "flex-wrap": [{
        flex: ["nowrap", "wrap", "wrap-reverse"]
      }],
      /**
       * Flex
       * @see https://tailwindcss.com/docs/flex
       */
      flex: [{
        flex: [Ee, ka, "auto", "initial", "none", ue]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", Ee, fe, ue]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", Ee, fe, ue]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [An, "first", "last", "none", fe, ue]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": se()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: ie()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": ae()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": ae()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": se()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: ie()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": ae()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": ae()
      }],
      /**
       * Grid Auto Flow
       * @see https://tailwindcss.com/docs/grid-auto-flow
       */
      "grid-flow": [{
        "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
      }],
      /**
       * Grid Auto Columns
       * @see https://tailwindcss.com/docs/grid-auto-columns
       */
      "auto-cols": [{
        "auto-cols": ge()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": ge()
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: Y()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": Y()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": Y()
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: [...he(), "normal"]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": [...$(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...$()]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...he()]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: [...$(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...$(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": he()
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": [...$(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...$()]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: Y()
      }],
      /**
       * Padding Inline
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: Y()
      }],
      /**
       * Padding Block
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: Y()
      }],
      /**
       * Padding Inline Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: Y()
      }],
      /**
       * Padding Inline End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: Y()
      }],
      /**
       * Padding Block Start
       * @see https://tailwindcss.com/docs/padding
       */
      pbs: [{
        pbs: Y()
      }],
      /**
       * Padding Block End
       * @see https://tailwindcss.com/docs/padding
       */
      pbe: [{
        pbe: Y()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: Y()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: Y()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: Y()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: Y()
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: k()
      }],
      /**
       * Margin Inline
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: k()
      }],
      /**
       * Margin Block
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: k()
      }],
      /**
       * Margin Inline Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: k()
      }],
      /**
       * Margin Inline End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: k()
      }],
      /**
       * Margin Block Start
       * @see https://tailwindcss.com/docs/margin
       */
      mbs: [{
        mbs: k()
      }],
      /**
       * Margin Block End
       * @see https://tailwindcss.com/docs/margin
       */
      mbe: [{
        mbe: k()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: k()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: k()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: k()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: k()
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x": [{
        "space-x": Y()
      }],
      /**
       * Space Between X Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x-reverse": ["space-x-reverse"],
      /**
       * Space Between Y
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y": [{
        "space-y": Y()
      }],
      /**
       * Space Between Y Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y-reverse": ["space-y-reverse"],
      // --------------
      // --- Sizing ---
      // --------------
      /**
       * Size
       * @see https://tailwindcss.com/docs/width#setting-both-width-and-height
       */
      size: [{
        size: J()
      }],
      /**
       * Inline Size
       * @see https://tailwindcss.com/docs/inline-size
       */
      "inline-size": [{
        inline: ["auto", ...I()]
      }],
      /**
       * Min-Inline Size
       * @see https://tailwindcss.com/docs/min-inline-size
       */
      "min-inline-size": [{
        "min-inline": ["auto", ...I()]
      }],
      /**
       * Max-Inline Size
       * @see https://tailwindcss.com/docs/max-inline-size
       */
      "max-inline-size": [{
        "max-inline": ["none", ...I()]
      }],
      /**
       * Block Size
       * @see https://tailwindcss.com/docs/block-size
       */
      "block-size": [{
        block: ["auto", ...re()]
      }],
      /**
       * Min-Block Size
       * @see https://tailwindcss.com/docs/min-block-size
       */
      "min-block-size": [{
        "min-block": ["auto", ...re()]
      }],
      /**
       * Max-Block Size
       * @see https://tailwindcss.com/docs/max-block-size
       */
      "max-block-size": [{
        "max-block": ["none", ...re()]
      }],
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: [p, "screen", ...J()]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [
          p,
          "screen",
          /** Deprecated. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "none",
          ...J()
        ]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [
          p,
          "screen",
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "prose",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          {
            screen: [m]
          },
          ...J()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", "lh", ...J()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "lh", "none", ...J()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", "lh", "none", ...J()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", c, Sr, ml]
      }],
      /**
       * Font Smoothing
       * @see https://tailwindcss.com/docs/font-smoothing
       */
      "font-smoothing": ["antialiased", "subpixel-antialiased"],
      /**
       * Font Style
       * @see https://tailwindcss.com/docs/font-style
       */
      "font-style": ["italic", "not-italic"],
      /**
       * Font Weight
       * @see https://tailwindcss.com/docs/font-weight
       */
      "font-weight": [{
        font: [s, O2, S2]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", Hf, ue]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [E2, C2, i]
      }],
      /**
       * Font Feature Settings
       * @see https://tailwindcss.com/docs/font-feature-settings
       */
      "font-features": [{
        "font-features": [ue]
      }],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-normal": ["normal-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-ordinal": ["ordinal"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-slashed-zero": ["slashed-zero"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-figure": ["lining-nums", "oldstyle-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-spacing": ["proportional-nums", "tabular-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
      /**
       * Letter Spacing
       * @see https://tailwindcss.com/docs/letter-spacing
       */
      tracking: [{
        tracking: [u, fe, ue]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [Ee, "none", fe, Ap]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: [
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          d,
          ...Y()
        ]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", fe, ue]
      }],
      /**
       * List Style Position
       * @see https://tailwindcss.com/docs/list-style-position
       */
      "list-style-position": [{
        list: ["inside", "outside"]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["disc", "decimal", "none", fe, ue]
      }],
      /**
       * Text Alignment
       * @see https://tailwindcss.com/docs/text-align
       */
      "text-alignment": [{
        text: ["left", "center", "right", "justify", "start", "end"]
      }],
      /**
       * Placeholder Color
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://v3.tailwindcss.com/docs/placeholder-color
       */
      "placeholder-color": [{
        placeholder: X()
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: X()
      }],
      /**
       * Text Decoration
       * @see https://tailwindcss.com/docs/text-decoration
       */
      "text-decoration": ["underline", "overline", "line-through", "no-underline"],
      /**
       * Text Decoration Style
       * @see https://tailwindcss.com/docs/text-decoration-style
       */
      "text-decoration-style": [{
        decoration: [...le(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [Ee, "from-font", "auto", fe, ml]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: X()
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": [Ee, "auto", fe, ue]
      }],
      /**
       * Text Transform
       * @see https://tailwindcss.com/docs/text-transform
       */
      "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
      /**
       * Text Overflow
       * @see https://tailwindcss.com/docs/text-overflow
       */
      "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
      /**
       * Text Wrap
       * @see https://tailwindcss.com/docs/text-wrap
       */
      "text-wrap": [{
        text: ["wrap", "nowrap", "balance", "pretty"]
      }],
      /**
       * Text Indent
       * @see https://tailwindcss.com/docs/text-indent
       */
      indent: [{
        indent: Y()
      }],
      /**
       * Tab Size
       * @see https://tailwindcss.com/docs/tab-size
       */
      "tab-size": [{
        tab: [An, fe, ue]
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", fe, ue]
      }],
      /**
       * Whitespace
       * @see https://tailwindcss.com/docs/whitespace
       */
      whitespace: [{
        whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
      }],
      /**
       * Word Break
       * @see https://tailwindcss.com/docs/word-break
       */
      break: [{
        break: ["normal", "words", "all", "keep"]
      }],
      /**
       * Overflow Wrap
       * @see https://tailwindcss.com/docs/overflow-wrap
       */
      wrap: [{
        wrap: ["break-word", "anywhere", "normal"]
      }],
      /**
       * Hyphens
       * @see https://tailwindcss.com/docs/hyphens
       */
      hyphens: [{
        hyphens: ["none", "manual", "auto"]
      }],
      /**
       * Content
       * @see https://tailwindcss.com/docs/content
       */
      content: [{
        content: ["none", fe, ue]
      }],
      // -------------------
      // --- Backgrounds ---
      // -------------------
      /**
       * Background Attachment
       * @see https://tailwindcss.com/docs/background-attachment
       */
      "bg-attachment": [{
        bg: ["fixed", "local", "scroll"]
      }],
      /**
       * Background Clip
       * @see https://tailwindcss.com/docs/background-clip
       */
      "bg-clip": [{
        "bg-clip": ["border", "padding", "content", "text"]
      }],
      /**
       * Background Origin
       * @see https://tailwindcss.com/docs/background-origin
       */
      "bg-origin": [{
        "bg-origin": ["border", "padding", "content"]
      }],
      /**
       * Background Position
       * @see https://tailwindcss.com/docs/background-position
       */
      "bg-position": [{
        bg: we()
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: De()
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: Xe()
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          linear: [{
            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, An, fe, ue],
          radial: ["", fe, ue],
          conic: ["", An, fe, ue]
        }, T2, _2]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: X()
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: O()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: O()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: O()
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: X()
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: X()
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: X()
      }],
      // ---------------
      // --- Borders ---
      // ---------------
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: Q()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": Q()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": Q()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": Q()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": Q()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": Q()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": Q()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": Q()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": Q()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": Q()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": Q()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": Q()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": Q()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": Q()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": Q()
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: F()
      }],
      /**
       * Border Width Inline
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": F()
      }],
      /**
       * Border Width Block
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": F()
      }],
      /**
       * Border Width Inline Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": F()
      }],
      /**
       * Border Width Inline End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": F()
      }],
      /**
       * Border Width Block Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-bs": [{
        "border-bs": F()
      }],
      /**
       * Border Width Block End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-be": [{
        "border-be": F()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": F()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": F()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": F()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": F()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": F()
      }],
      /**
       * Divide Width X Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x-reverse": ["divide-x-reverse"],
      /**
       * Divide Width Y
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y": [{
        "divide-y": F()
      }],
      /**
       * Divide Width Y Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y-reverse": ["divide-y-reverse"],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...le(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...le(), "hidden", "none"]
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: X()
      }],
      /**
       * Border Color Inline
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": X()
      }],
      /**
       * Border Color Block
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": X()
      }],
      /**
       * Border Color Inline Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": X()
      }],
      /**
       * Border Color Inline End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": X()
      }],
      /**
       * Border Color Block Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-bs": [{
        "border-bs": X()
      }],
      /**
       * Border Color Block End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-be": [{
        "border-be": X()
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": X()
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": X()
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": X()
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": X()
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: X()
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: [...le(), "none", "hidden"]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [Ee, fe, ue]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", Ee, Sr, ml]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: X()
      }],
      // ---------------
      // --- Effects ---
      // ---------------
      /**
       * Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow
       */
      shadow: [{
        shadow: [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          // Deprecated since Tailwind CSS v4.0.0
          "inner",
          "none",
          x,
          cs,
          ss
        ]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
       */
      "shadow-color": [{
        shadow: X()
      }],
      /**
       * Inset Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
       */
      "inset-shadow": [{
        "inset-shadow": ["none", g, cs, ss]
      }],
      /**
       * Inset Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
       */
      "inset-shadow-color": [{
        "inset-shadow": X()
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
       */
      "ring-w": [{
        ring: F()
      }],
      /**
       * Ring Width Inset
       * @see https://v3.tailwindcss.com/docs/ring-width#inset-rings
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-w-inset": ["ring-inset"],
      /**
       * Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-ring-color
       */
      "ring-color": [{
        ring: X()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [Ee, ml]
      }],
      /**
       * Ring Offset Color
       * @see https://v3.tailwindcss.com/docs/ring-offset-color
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-color": [{
        "ring-offset": X()
      }],
      /**
       * Inset Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
       */
      "inset-ring-w": [{
        "inset-ring": F()
      }],
      /**
       * Inset Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
       */
      "inset-ring-color": [{
        "inset-ring": X()
      }],
      /**
       * Text Shadow
       * @see https://tailwindcss.com/docs/text-shadow
       */
      "text-shadow": [{
        "text-shadow": ["none", S, cs, ss]
      }],
      /**
       * Text Shadow Color
       * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
       */
      "text-shadow-color": [{
        "text-shadow": X()
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [Ee, fe, ue]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...be(), "plus-darker", "plus-lighter"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": be()
      }],
      /**
       * Mask Clip
       * @see https://tailwindcss.com/docs/mask-clip
       */
      "mask-clip": [{
        "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
      }, "mask-no-clip"],
      /**
       * Mask Composite
       * @see https://tailwindcss.com/docs/mask-composite
       */
      "mask-composite": [{
        mask: ["add", "subtract", "intersect", "exclude"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image-linear-pos": [{
        "mask-linear": [Ee]
      }],
      "mask-image-linear-from-pos": [{
        "mask-linear-from": me()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": me()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": X()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": X()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": me()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": me()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": X()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": X()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": me()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": me()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": X()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": X()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": me()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": me()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": X()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": X()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": me()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": me()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": X()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": X()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": me()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": me()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": X()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": X()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": me()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": me()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": X()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": X()
      }],
      "mask-image-radial": [{
        "mask-radial": [fe, ue]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": me()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": me()
      }],
      "mask-image-radial-from-color": [{
        "mask-radial-from": X()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": X()
      }],
      "mask-image-radial-shape": [{
        "mask-radial": ["circle", "ellipse"]
      }],
      "mask-image-radial-size": [{
        "mask-radial": [{
          closest: ["side", "corner"],
          farthest: ["side", "corner"]
        }]
      }],
      "mask-image-radial-pos": [{
        "mask-radial-at": z()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [Ee]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": me()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": me()
      }],
      "mask-image-conic-from-color": [{
        "mask-conic-from": X()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": X()
      }],
      /**
       * Mask Mode
       * @see https://tailwindcss.com/docs/mask-mode
       */
      "mask-mode": [{
        mask: ["alpha", "luminance", "match"]
      }],
      /**
       * Mask Origin
       * @see https://tailwindcss.com/docs/mask-origin
       */
      "mask-origin": [{
        "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
      }],
      /**
       * Mask Position
       * @see https://tailwindcss.com/docs/mask-position
       */
      "mask-position": [{
        mask: we()
      }],
      /**
       * Mask Repeat
       * @see https://tailwindcss.com/docs/mask-repeat
       */
      "mask-repeat": [{
        mask: De()
      }],
      /**
       * Mask Size
       * @see https://tailwindcss.com/docs/mask-size
       */
      "mask-size": [{
        mask: Xe()
      }],
      /**
       * Mask Type
       * @see https://tailwindcss.com/docs/mask-type
       */
      "mask-type": [{
        "mask-type": ["alpha", "luminance"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image": [{
        mask: ["none", fe, ue]
      }],
      // ---------------
      // --- Filters ---
      // ---------------
      /**
       * Filter
       * @see https://tailwindcss.com/docs/filter
       */
      filter: [{
        filter: [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          fe,
          ue
        ]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: te()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [Ee, fe, ue]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [Ee, fe, ue]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          "none",
          _,
          cs,
          ss
        ]
      }],
      /**
       * Drop Shadow Color
       * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
       */
      "drop-shadow-color": [{
        "drop-shadow": X()
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: ["", Ee, fe, ue]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [Ee, fe, ue]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", Ee, fe, ue]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [Ee, fe, ue]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", Ee, fe, ue]
      }],
      /**
       * Backdrop Filter
       * @see https://tailwindcss.com/docs/backdrop-filter
       */
      "backdrop-filter": [{
        "backdrop-filter": [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          fe,
          ue
        ]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": te()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [Ee, fe, ue]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [Ee, fe, ue]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", Ee, fe, ue]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [Ee, fe, ue]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", Ee, fe, ue]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [Ee, fe, ue]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [Ee, fe, ue]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", Ee, fe, ue]
      }],
      // --------------
      // --- Tables ---
      // --------------
      /**
       * Border Collapse
       * @see https://tailwindcss.com/docs/border-collapse
       */
      "border-collapse": [{
        border: ["collapse", "separate"]
      }],
      /**
       * Border Spacing
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing": [{
        "border-spacing": Y()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": Y()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": Y()
      }],
      /**
       * Table Layout
       * @see https://tailwindcss.com/docs/table-layout
       */
      "table-layout": [{
        table: ["auto", "fixed"]
      }],
      /**
       * Caption Side
       * @see https://tailwindcss.com/docs/caption-side
       */
      caption: [{
        caption: ["top", "bottom"]
      }],
      // ---------------------------------
      // --- Transitions and Animation ---
      // ---------------------------------
      /**
       * Transition Property
       * @see https://tailwindcss.com/docs/transition-property
       */
      transition: [{
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", fe, ue]
      }],
      /**
       * Transition Behavior
       * @see https://tailwindcss.com/docs/transition-behavior
       */
      "transition-behavior": [{
        transition: ["normal", "discrete"]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: [Ee, "initial", fe, ue]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", D, fe, ue]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [Ee, fe, ue]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", V, fe, ue]
      }],
      // ------------------
      // --- Transforms ---
      // ------------------
      /**
       * Backface Visibility
       * @see https://tailwindcss.com/docs/backface-visibility
       */
      backface: [{
        backface: ["hidden", "visible"]
      }],
      /**
       * Perspective
       * @see https://tailwindcss.com/docs/perspective
       */
      perspective: [{
        perspective: [A, fe, ue]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": P()
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: W()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": W()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": W()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": W()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: oe()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": oe()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": oe()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": oe()
      }],
      /**
       * Scale 3D
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-3d": ["scale-3d"],
      /**
       * Skew
       * @see https://tailwindcss.com/docs/skew
       */
      skew: [{
        skew: ye()
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": ye()
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": ye()
      }],
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: [fe, ue, "", "none", "gpu", "cpu"]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: P()
      }],
      /**
       * Transform Style
       * @see https://tailwindcss.com/docs/transform-style
       */
      "transform-style": [{
        transform: ["3d", "flat"]
      }],
      /**
       * Translate
       * @see https://tailwindcss.com/docs/translate
       */
      translate: [{
        translate: Oe()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": Oe()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": Oe()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": Oe()
      }],
      /**
       * Translate None
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-none": ["translate-none"],
      /**
       * Zoom
       * @see https://tailwindcss.com/docs/zoom
       */
      zoom: [{
        zoom: [An, fe, ue]
      }],
      // ---------------------
      // --- Interactivity ---
      // ---------------------
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: X()
      }],
      /**
       * Appearance
       * @see https://tailwindcss.com/docs/appearance
       */
      appearance: [{
        appearance: ["none", "auto"]
      }],
      /**
       * Caret Color
       * @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
       */
      "caret-color": [{
        caret: X()
      }],
      /**
       * Color Scheme
       * @see https://tailwindcss.com/docs/color-scheme
       */
      "color-scheme": [{
        scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
      }],
      /**
       * Cursor
       * @see https://tailwindcss.com/docs/cursor
       */
      cursor: [{
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", fe, ue]
      }],
      /**
       * Field Sizing
       * @see https://tailwindcss.com/docs/field-sizing
       */
      "field-sizing": [{
        "field-sizing": ["fixed", "content"]
      }],
      /**
       * Pointer Events
       * @see https://tailwindcss.com/docs/pointer-events
       */
      "pointer-events": [{
        "pointer-events": ["auto", "none"]
      }],
      /**
       * Resize
       * @see https://tailwindcss.com/docs/resize
       */
      resize: [{
        resize: ["none", "", "y", "x"]
      }],
      /**
       * Scroll Behavior
       * @see https://tailwindcss.com/docs/scroll-behavior
       */
      "scroll-behavior": [{
        scroll: ["auto", "smooth"]
      }],
      /**
       * Scrollbar Thumb Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-thumb-color": [{
        "scrollbar-thumb": X()
      }],
      /**
       * Scrollbar Track Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-track-color": [{
        "scrollbar-track": X()
      }],
      /**
       * Scrollbar Gutter
       * @see https://tailwindcss.com/docs/scrollbar-gutter
       */
      "scrollbar-gutter": [{
        "scrollbar-gutter": ["auto", "stable", "both"]
      }],
      /**
       * Scrollbar Width
       * @see https://tailwindcss.com/docs/scrollbar-width
       */
      "scrollbar-w": [{
        scrollbar: ["auto", "thin", "none"]
      }],
      /**
       * Scroll Margin
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-m": [{
        "scroll-m": Y()
      }],
      /**
       * Scroll Margin Inline
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": Y()
      }],
      /**
       * Scroll Margin Block
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": Y()
      }],
      /**
       * Scroll Margin Inline Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": Y()
      }],
      /**
       * Scroll Margin Inline End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": Y()
      }],
      /**
       * Scroll Margin Block Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbs": [{
        "scroll-mbs": Y()
      }],
      /**
       * Scroll Margin Block End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbe": [{
        "scroll-mbe": Y()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": Y()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": Y()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": Y()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": Y()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": Y()
      }],
      /**
       * Scroll Padding Inline
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": Y()
      }],
      /**
       * Scroll Padding Block
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": Y()
      }],
      /**
       * Scroll Padding Inline Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": Y()
      }],
      /**
       * Scroll Padding Inline End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": Y()
      }],
      /**
       * Scroll Padding Block Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbs": [{
        "scroll-pbs": Y()
      }],
      /**
       * Scroll Padding Block End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbe": [{
        "scroll-pbe": Y()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": Y()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": Y()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": Y()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": Y()
      }],
      /**
       * Scroll Snap Align
       * @see https://tailwindcss.com/docs/scroll-snap-align
       */
      "snap-align": [{
        snap: ["start", "end", "center", "align-none"]
      }],
      /**
       * Scroll Snap Stop
       * @see https://tailwindcss.com/docs/scroll-snap-stop
       */
      "snap-stop": [{
        snap: ["normal", "always"]
      }],
      /**
       * Scroll Snap Type
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-type": [{
        snap: ["none", "x", "y", "both"]
      }],
      /**
       * Scroll Snap Type Strictness
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-strictness": [{
        snap: ["mandatory", "proximity"]
      }],
      /**
       * Touch Action
       * @see https://tailwindcss.com/docs/touch-action
       */
      touch: [{
        touch: ["auto", "none", "manipulation"]
      }],
      /**
       * Touch Action X
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-x": [{
        "touch-pan": ["x", "left", "right"]
      }],
      /**
       * Touch Action Y
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-y": [{
        "touch-pan": ["y", "up", "down"]
      }],
      /**
       * Touch Action Pinch Zoom
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-pz": ["touch-pinch-zoom"],
      /**
       * User Select
       * @see https://tailwindcss.com/docs/user-select
       */
      select: [{
        select: ["none", "text", "all", "auto"]
      }],
      /**
       * Will Change
       * @see https://tailwindcss.com/docs/will-change
       */
      "will-change": [{
        "will-change": ["auto", "scroll", "contents", "transform", fe, ue]
      }],
      // -----------
      // --- SVG ---
      // -----------
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: ["none", ...X()]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [Ee, Sr, ml, Ap]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: ["none", ...X()]
      }],
      // ---------------------
      // --- Accessibility ---
      // ---------------------
      /**
       * Forced Color Adjust
       * @see https://tailwindcss.com/docs/forced-color-adjust
       */
      "forced-color-adjust": [{
        "forced-color-adjust": ["auto", "none"]
      }]
    },
    conflictingClassGroups: {
      "container-named": ["container-type"],
      overflow: ["overflow-x", "overflow-y"],
      overscroll: ["overscroll-x", "overscroll-y"],
      inset: ["inset-x", "inset-y", "inset-bs", "inset-be", "start", "end", "top", "right", "bottom", "left"],
      "inset-x": ["start", "end", "right", "left"],
      "inset-y": ["inset-bs", "inset-be", "top", "bottom"],
      flex: ["basis", "grow", "shrink"],
      gap: ["gap-x", "gap-y"],
      p: ["px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl"],
      px: ["ps", "pe", "pr", "pl"],
      py: ["pbs", "pbe", "pt", "pb"],
      m: ["mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml"],
      mx: ["ms", "me", "mr", "ml"],
      my: ["mbs", "mbe", "mt", "mb"],
      size: ["w", "h"],
      "font-size": ["leading"],
      "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
      "fvn-ordinal": ["fvn-normal"],
      "fvn-slashed-zero": ["fvn-normal"],
      "fvn-figure": ["fvn-normal"],
      "fvn-spacing": ["fvn-normal"],
      "fvn-fraction": ["fvn-normal"],
      "line-clamp": ["display", "overflow"],
      rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
      "rounded-s": ["rounded-ss", "rounded-es"],
      "rounded-e": ["rounded-se", "rounded-ee"],
      "rounded-t": ["rounded-tl", "rounded-tr"],
      "rounded-r": ["rounded-tr", "rounded-br"],
      "rounded-b": ["rounded-br", "rounded-bl"],
      "rounded-l": ["rounded-tl", "rounded-bl"],
      "border-spacing": ["border-spacing-x", "border-spacing-y"],
      "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-bs", "border-w-be", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
      "border-w-x": ["border-w-s", "border-w-e", "border-w-r", "border-w-l"],
      "border-w-y": ["border-w-bs", "border-w-be", "border-w-t", "border-w-b"],
      "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-bs", "border-color-be", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
      "border-color-x": ["border-color-s", "border-color-e", "border-color-r", "border-color-l"],
      "border-color-y": ["border-color-bs", "border-color-be", "border-color-t", "border-color-b"],
      translate: ["translate-x", "translate-y", "translate-none"],
      "translate-none": ["translate", "translate-x", "translate-y", "translate-z"],
      "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
      "scroll-mx": ["scroll-ms", "scroll-me", "scroll-mr", "scroll-ml"],
      "scroll-my": ["scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mb"],
      "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
      "scroll-px": ["scroll-ps", "scroll-pe", "scroll-pr", "scroll-pl"],
      "scroll-py": ["scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pb"],
      touch: ["touch-x", "touch-y", "touch-pz"],
      "touch-x": ["touch"],
      "touch-y": ["touch"],
      "touch-pz": ["touch"]
    },
    conflictingClassGroupModifiers: {
      "font-size": ["leading"]
    },
    postfixLookupClassGroups: ["container-type"],
    orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
  };
}, z2 = /* @__PURE__ */ s2(R2);
function _t(...l) {
  return z2(wv(l));
}
const D2 = Sv(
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
), zt = w.forwardRef(
  ({ className: l, variant: i, size: c, ...s }, u) => /* @__PURE__ */ h.jsx(
    "button",
    {
      className: _t(D2({ variant: i, size: c, className: l })),
      ref: u,
      ...s
    }
  )
);
zt.displayName = "Button";
const M2 = ({ candidates: l }) => {
  const i = Rt((p) => p.adoptCandidate), [c, s] = w.useState(null), [u, d] = w.useState(/* @__PURE__ */ new Set());
  if (!l || l.length === 0) return null;
  const m = async (p) => {
    s(p.entry_id);
    try {
      await i(p.entry_id) && d((y) => /* @__PURE__ */ new Set([...y, p.entry_id]));
    } finally {
      s(null);
    }
  };
  return /* @__PURE__ */ h.jsx("div", { className: "mb-6 space-y-2", children: l.map((p) => {
    const b = c === p.entry_id, y = u.has(p.entry_id);
    return /* @__PURE__ */ h.jsxs(
      "div",
      {
        className: "rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3",
        children: [
          /* @__PURE__ */ h.jsxs("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ h.jsx("div", { className: "p-2 rounded-lg bg-amber-500/20 text-amber-400 shrink-0", children: /* @__PURE__ */ h.jsx(bv, { className: "h-4 w-4" }) }),
            /* @__PURE__ */ h.jsxs("div", { children: [
              /* @__PURE__ */ h.jsxs("div", { className: "text-sm font-semibold text-amber-300 flex items-center gap-2", children: [
                /* @__PURE__ */ h.jsxs("span", { children: [
                  "Unmanaged Controller Detected: ",
                  p.title
                ] }),
                /* @__PURE__ */ h.jsx("span", { className: "font-mono text-xs px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-200", children: p.brand.toUpperCase() })
              ] }),
              /* @__PURE__ */ h.jsxs("div", { className: "text-xs text-amber-200/80 mt-0.5", children: [
                "Host: ",
                /* @__PURE__ */ h.jsx("span", { className: "font-mono text-amber-100", children: p.host }),
                " • MAC:",
                " ",
                /* @__PURE__ */ h.jsx("span", { className: "font-mono text-amber-100", children: p.mac }),
                ". Ready for LinkerLabs supervisor adoption."
              ] })
            ] })
          ] }),
          /* @__PURE__ */ h.jsxs(
            zt,
            {
              size: "sm",
              disabled: b || y,
              onClick: () => m(p),
              className: "text-xs bg-amber-600 hover:bg-amber-500 text-white shrink-0 font-medium flex items-center gap-1.5 self-start sm:self-center",
              children: [
                b ? /* @__PURE__ */ h.jsx(ys, { className: "h-3.5 w-3.5 animate-spin" }) : y ? /* @__PURE__ */ h.jsx(As, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
                /* @__PURE__ */ h.jsx("span", { children: y ? "Adopted" : b ? "Adopting..." : "Adopt into LinkerLabs" })
              ]
            }
          )
        ]
      },
      p.entry_id
    );
  }) });
}, j2 = Sv(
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
function Wn({ className: l, variant: i, ...c }) {
  return /* @__PURE__ */ h.jsx("div", { className: _t(j2({ variant: i }), l), ...c });
}
function k2(l) {
  const i = parseInt(l, 10);
  if (isNaN(i)) return l;
  const c = Math.floor(i / 3600), s = Math.floor(i % 3600 / 60);
  return c > 24 ? `${Math.floor(c / 24)}d ${c % 24}h` : `${c}h ${s}m`;
}
function U2(l) {
  return {
    mitsubishi: "Mitsubishi Electric (CN105)",
    daikin: "Daikin (S21)",
    midea: "Midea / Carrier / Pioneer",
    panasonic: "Panasonic (CZ-TACG1)",
    hisense: "Hisense (UART)"
  }[l.toLowerCase()] || l.toUpperCase();
}
var H2 = Object.defineProperty, cn = (l, i) => H2(l, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function L2(l, i) {
  const c = w.createContext(i);
  c.displayName = l + "Context";
  const s = /* @__PURE__ */ cn((d) => {
    const { children: m, ...p } = d, b = w.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ h.jsx(c.Provider, { value: b, children: m });
  }, "Provider");
  s.displayName = l + "Provider";
  function u(d, m = {}) {
    const { optional: p = !1 } = m, b = w.useContext(c);
    if (b) return b;
    if (i !== void 0) return i;
    if (!p)
      throw new Error(`\`${d}\` must be used within \`${l}\``);
  }
  return cn(u, "useContext"), [s, u];
}
cn(L2, "createContext");
// @__NO_SIDE_EFFECTS__
function bl(l, i = []) {
  let c = [];
  function s(d, m) {
    const p = w.createContext(m);
    p.displayName = d + "Context";
    const b = c.length;
    c = [...c, m];
    const y = /* @__PURE__ */ cn((g) => {
      const { scope: S, children: _, ...T } = g, A = S?.[l]?.[b] || p, E = w.useMemo(() => T, Object.values(T));
      return /* @__PURE__ */ h.jsx(A.Provider, { value: E, children: _ });
    }, "Provider");
    y.displayName = d + "Provider";
    function x(g, S, _ = {}) {
      const { optional: T = !1 } = _, A = S?.[l]?.[b] || p, E = w.useContext(A);
      if (E) return E;
      if (m !== void 0) return m;
      if (!T)
        throw new Error(`\`${g}\` must be used within \`${d}\``);
    }
    return cn(x, "useContext"), [y, x];
  }
  cn(s, "createContext");
  const u = /* @__PURE__ */ cn(() => {
    const d = c.map((m) => w.createContext(m));
    return /* @__PURE__ */ cn(function(p) {
      const b = p?.[l] || d;
      return w.useMemo(
        () => ({ [`__scope${l}`]: { ...p, [l]: b } }),
        [p, b]
      );
    }, "useScope");
  }, "createScope");
  return u.scopeName = l, [s, Hv(u, ...i)];
}
cn(bl, "createContextScope");
function Hv(...l) {
  const i = l[0];
  if (l.length === 1) return i;
  const c = /* @__PURE__ */ cn(() => {
    const s = l.map((u) => ({
      useScope: u(),
      scopeName: u.scopeName
    }));
    return /* @__PURE__ */ cn(function(d) {
      const m = s.reduce((p, { useScope: b, scopeName: y }) => {
        const g = b(d)[`__scope${y}`];
        return { ...p, ...g };
      }, {});
      return w.useMemo(() => ({ [`__scope${i.scopeName}`]: m }), [m]);
    }, "useComposedScopes");
  }, "createScope");
  return c.scopeName = i.scopeName, c;
}
cn(Hv, "composeContextScopes");
var Or = uv(), B2 = Object.defineProperty, xd = (l, i) => B2(l, "name", { value: i, configurable: !0 });
function Jf(l, i) {
  if (typeof l == "function")
    return l(i);
  l != null && (l.current = i);
}
xd(Jf, "setRef");
function Lv(...l) {
  return (i) => {
    let c = !1;
    const s = l.map((u) => {
      const d = Jf(u, i);
      return !c && typeof d == "function" && (c = !0), d;
    });
    if (c)
      return () => {
        for (let u = 0; u < s.length; u++) {
          const d = s[u];
          typeof d == "function" ? d() : Jf(l[u], null);
        }
      };
  };
}
xd(Lv, "composeRefs");
function Fe(...l) {
  return w.useCallback(Lv(...l), l);
}
xd(Fe, "useComposedRefs");
var V2 = Object.defineProperty, Ft = (l, i) => V2(l, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function La(l) {
  const i = w.forwardRef((c, s) => {
    let { children: u, ...d } = c, m = null, p = !1;
    const b = [];
    u = Xv(u), w.Children.forEach(u, (S) => {
      if (qv(S)) {
        p = !0;
        const _ = S;
        let T = "child" in _.props ? _.props.child : _.props.children;
        for (; wd(T) && typeof zs == "function"; )
          T = zs(T._payload);
        m = q2(_, T), b.push(m?.props?.children);
      } else
        b.push(S);
    }), m ? m = w.cloneElement(m, void 0, b) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && w.Children.count(u) === 1 && w.isValidElement(u) && (m = u)
    );
    const y = m ? Yv(m) : void 0, x = Fe(s, y);
    if (!m) {
      if (u || u === 0)
        throw new Error(
          p ? Q2(l) : X2(l)
        );
      return u;
    }
    const g = Vv(d, m.props ?? {});
    return m.type !== w.Fragment && (g.ref = s ? x : y), w.cloneElement(m, g);
  });
  return i.displayName = `${l}.Slot`, i;
}
Ft(La, "createSlot");
var Bv = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function Y2(l) {
  const i = /* @__PURE__ */ Ft((c) => "child" in c ? c.children(c.child) : c.children, "Slottable");
  return i.displayName = `${l}.Slottable`, i.__radixId = Bv, i;
}
Ft(Y2, "createSlottable");
var q2 = /* @__PURE__ */ Ft((l, i) => "child" in l.props ? w.isValidElement(i) ? w.cloneElement(i, void 0, l.props.children(i.props.children)) : null : w.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function Vv(l, i) {
  const c = { ...i };
  for (const s in i) {
    const u = l[s], d = i[s];
    /^on[A-Z]/.test(s) ? u && d ? c[s] = (...p) => {
      const b = d(...p);
      return u(...p), b;
    } : u && (c[s] = u) : s === "style" ? c[s] = { ...u, ...d } : s === "className" ? c[s] = [u, d].filter(Boolean).join(" ") : s === "aria-describedby" && (c[s] = Qv(d, u));
  }
  return { ...l, ...c };
}
Ft(Vv, "mergeProps");
function Yv(l) {
  let i = Object.getOwnPropertyDescriptor(l.props, "ref")?.get, c = i && "isReactWarning" in i && i.isReactWarning;
  return c ? l.ref : (i = Object.getOwnPropertyDescriptor(l, "ref")?.get, c = i && "isReactWarning" in i && i.isReactWarning, c ? l.props.ref : l.props.ref || l.ref);
}
Ft(Yv, "getElementRef");
function qv(l) {
  return w.isValidElement(l) && typeof l.type == "function" && "__radixId" in l.type && l.type.__radixId === Bv;
}
Ft(qv, "isSlottable");
var G2 = Symbol.for("react.lazy");
function wd(l) {
  return l != null && typeof l == "object" && "$$typeof" in l && l.$$typeof === G2 && "_payload" in l && Gv(l._payload);
}
Ft(wd, "isLazyComponent");
function Gv(l) {
  return typeof l == "object" && l !== null && "then" in l;
}
Ft(Gv, "isPromiseLike");
function Xv(l) {
  let i = l;
  for (; wd(i) && typeof zs == "function"; )
    i = zs(i._payload);
  return i;
}
Ft(Xv, "useUnwrappedLazy");
function Qv(...l) {
  const i = /* @__PURE__ */ new Set();
  for (const c of l)
    if (typeof c == "string")
      for (const s of String(c).trim().split(/\s+/))
        s && i.add(s);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
Ft(Qv, "concatAriaDescribedby");
var X2 = /* @__PURE__ */ Ft((l) => `${l} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), Q2 = /* @__PURE__ */ Ft((l) => `${l} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), zs = So[" use ".trim().toString()], Z2 = Object.defineProperty, K2 = (l, i) => Z2(l, "name", { value: i, configurable: !0 }), P2 = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], $e = P2.reduce((l, i) => {
  const c = /* @__PURE__ */ La(`Primitive.${i}`), s = w.forwardRef((u, d) => {
    const { asChild: m, ...p } = u, b = m ? c : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ h.jsx(b, { ...p, ref: d });
  });
  return s.displayName = `Primitive.${i}`, { ...l, [i]: s };
}, {});
function Zv(l, i) {
  l && Or.flushSync(() => l.dispatchEvent(i));
}
K2(Zv, "dispatchDiscreteCustomEvent");
var I2 = Object.defineProperty, la = (l, i) => I2(l, "name", { value: i, configurable: !0 }), Kv = "Progress", Sd = 100, [J2, M3] = /* @__PURE__ */ bl(Kv), [F2, $2] = J2(Kv), Pv = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ la(function(i, c) {
    const {
      __scopeProgress: s,
      value: u = null,
      max: d,
      getValueLabel: m = Iv,
      ...p
    } = i;
    (d || d === 0) && !Ff(d) && console.error(Jv(`${d}`, "Progress"));
    const b = Ff(d) ? d : Sd;
    u !== null && !$f(u, b) && console.error(Fv(`${u}`, "Progress"));
    const y = $f(u, b) ? u : null, x = _r(y) ? m(y, b) : void 0;
    return /* @__PURE__ */ h.jsx(F2, { scope: s, value: y, max: b, children: /* @__PURE__ */ h.jsx(
      $e.div,
      {
        "aria-valuemax": b,
        "aria-valuemin": 0,
        "aria-valuenow": _r(y) ? y : void 0,
        "aria-valuetext": x,
        role: "progressbar",
        "data-state": Cd(y, b),
        "data-value": y ?? void 0,
        "data-max": b,
        ...p,
        ref: c
      }
    ) });
  }, "Progress")
), W2 = "ProgressIndicator", e5 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ la(function(i, c) {
    const { __scopeProgress: s, ...u } = i, d = $2(W2, s);
    return /* @__PURE__ */ h.jsx(
      $e.div,
      {
        "data-state": Cd(d.value, d.max),
        "data-value": d.value ?? void 0,
        "data-max": d.max,
        ...u,
        ref: c
      }
    );
  }, "ProgressIndicator")
);
function Iv(l, i) {
  return `${Math.round(l / i * 100)}%`;
}
la(Iv, "defaultGetValueLabel");
function Cd(l, i) {
  return l == null ? "indeterminate" : l === i ? "complete" : "loading";
}
la(Cd, "getProgressState");
function _r(l) {
  return typeof l == "number";
}
la(_r, "isNumber");
function Ff(l) {
  return _r(l) && !isNaN(l) && l > 0;
}
la(Ff, "isValidMaxNumber");
function $f(l, i) {
  return _r(l) && !isNaN(l) && l <= i && l >= 0;
}
la($f, "isValidValueNumber");
function Jv(l, i) {
  return `Invalid prop \`max\` of value \`${l}\` supplied to \`${i}\`. Only numbers greater than 0 are valid max values. Defaulting to \`${Sd}\`.`;
}
la(Jv, "getInvalidMaxError");
function Fv(l, i) {
  return `Invalid prop \`value\` of value \`${l}\` supplied to \`${i}\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${Sd} if no \`max\` prop is set)
  - \`null\` or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`;
}
la(Fv, "getInvalidValueError");
const $v = w.forwardRef(({ className: l, value: i, ...c }, s) => /* @__PURE__ */ h.jsx(
  Pv,
  {
    ref: s,
    className: _t(
      "relative h-2.5 w-full overflow-hidden rounded-full bg-slate-800/80 border border-slate-700/50",
      l
    ),
    ...c,
    children: /* @__PURE__ */ h.jsx(
      e5,
      {
        className: "h-full w-full flex-1 bg-gradient-to-r from-sky-500 to-blue-600 transition-all duration-300",
        style: { transform: `translateX(-${100 - (i || 0)}%)` }
      }
    )
  }
));
$v.displayName = Pv.displayName;
var t5 = Object.defineProperty, n5 = (l, i) => t5(l, "name", { value: i, configurable: !0 });
function Wf(l, [i, c]) {
  return Math.min(c, Math.max(i, l));
}
n5(Wf, "clamp");
var a5 = Object.defineProperty, Co = (l, i) => a5(l, "name", { value: i, configurable: !0 }), Wv = !!(typeof window < "u" && window.document && window.document.createElement);
function Pe(l, i, { checkForDefaultPrevented: c = !0 } = {}) {
  return /* @__PURE__ */ Co(function(u) {
    if (l?.(u), c === !1 || !u || !u.defaultPrevented)
      return i?.(u);
  }, "handleEvent");
}
Co(Pe, "composeEventHandlers");
function l5(l) {
  if (!Wv)
    throw new Error("Cannot access window outside of the DOM");
  return l?.ownerDocument?.defaultView ?? window;
}
Co(l5, "getOwnerWindow");
function ed(l) {
  if (!Wv)
    throw new Error("Cannot access document outside of the DOM");
  return l?.ownerDocument ?? document;
}
Co(ed, "getOwnerDocument");
function ey(l, i = !1) {
  const { activeElement: c } = ed(l);
  if (!c?.nodeName)
    return null;
  if (ty(c) && c.contentDocument)
    return ey(c.contentDocument.body, i);
  if (i) {
    const s = c.getAttribute("aria-activedescendant");
    if (s) {
      const u = ed(c).getElementById(s);
      if (u)
        return u;
    }
  }
  return c;
}
Co(ey, "getActiveElement");
function ty(l) {
  return l.tagName === "IFRAME";
}
Co(ty, "isFrame");
var tt = globalThis?.document ? w.useLayoutEffect : () => {
}, o5 = Object.defineProperty, ft = (l, i) => o5(l, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function ny(l) {
  const i = l + "CollectionProvider", [c, s] = /* @__PURE__ */ bl(i), [u, d] = c(
    i,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), m = /* @__PURE__ */ ft((A) => {
    const { scope: E, children: D } = A, V = w.useRef(null), L = w.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ h.jsx(u, { scope: E, itemMap: L, collectionRef: V, children: D });
  }, "CollectionProvider");
  m.displayName = i;
  const p = l + "CollectionSlot", b = /* @__PURE__ */ La(p), y = w.forwardRef(
    (A, E) => {
      const { scope: D, children: V } = A, L = d(p, D), z = Fe(E, L.collectionRef);
      return /* @__PURE__ */ h.jsx(b, { ref: z, children: V });
    }
  );
  y.displayName = p;
  const x = l + "CollectionItemSlot", g = "data-radix-collection-item", S = /* @__PURE__ */ La(x), _ = w.forwardRef(
    (A, E) => {
      const { scope: D, children: V, ...L } = A, z = w.useRef(null), P = Fe(E, z), q = d(x, D);
      return w.useEffect(() => (q.itemMap.set(z, { ref: z, ...L }), () => void q.itemMap.delete(z))), /* @__PURE__ */ h.jsx(S, { [g]: "", ref: P, children: V });
    }
  );
  _.displayName = x;
  function T(A) {
    const E = d(l + "CollectionConsumer", A);
    return w.useCallback(() => {
      const V = E.collectionRef.current;
      if (!V) return [];
      const L = Array.from(V.querySelectorAll(`[${g}]`));
      return Array.from(E.itemMap.values()).sort(
        (q, G) => L.indexOf(q.ref.current) - L.indexOf(G.ref.current)
      );
    }, [E.collectionRef, E.itemMap]);
  }
  return ft(T, "useCollection"), [
    { Provider: m, Slot: y, ItemSlot: _ },
    T,
    s
  ];
}
ft(ny, "createCollection");
var Dp = /* @__PURE__ */ new WeakMap(), us = class Ua extends Map {
  static {
    ft(this, "OrderedDict");
  }
  #e;
  constructor(i) {
    super(i), this.#e = [...super.keys()], Dp.set(this, !0);
  }
  set(i, c) {
    return Dp.get(this) && !this.has(i) && this.#e.push(i), super.set(i, c), this;
  }
  /**
   * Sets a key-value pair so that it ends up at the given index.
   * - Existing keys are moved
   * - Negative indices count from the end of the resulting dictionary, so
   *   inserting at -1 makes the item the last one, -2 the second to last, etc.
   * - Out-of-range indices are clamped
   */
  insert(i, c, s) {
    const u = this.has(c), d = u ? this.size : this.size + 1, m = _d(i), p = m >= 0 ? Math.min(m, d - 1) : Math.max(d + m, 0);
    if (u ? this.#e.indexOf(c) === p : p === this.size)
      return this.set(c, s), this;
    const b = this.#e.filter((x) => x !== c);
    b.splice(p, 0, c);
    const y = b.map((x) => [
      x,
      x === c ? s : this.get(x)
    ]);
    this.clear();
    for (const [x, g] of y)
      this.set(x, g);
    return this;
  }
  with(i, c, s) {
    const u = new Ua(this);
    return u.insert(i, c, s), u;
  }
  before(i) {
    const c = this.#e.indexOf(i) - 1;
    if (!(c < 0))
      return this.entryAt(c);
  }
  /**
   * Sets a new key-value pair at the position before the given key.
   */
  setBefore(i, c, s) {
    const u = this.#e.indexOf(i);
    if (u === -1)
      return this;
    const d = this.#e.indexOf(c), m = d !== -1 && d < u ? u - 1 : u;
    return this.insert(m, c, s);
  }
  after(i) {
    let c = this.#e.indexOf(i);
    if (c = c === -1 || c === this.size - 1 ? -1 : c + 1, c !== -1)
      return this.entryAt(c);
  }
  /**
   * Sets a new key-value pair at the position after the given key.
   */
  setAfter(i, c, s) {
    const u = this.#e.indexOf(i);
    if (u === -1)
      return this;
    const d = this.#e.indexOf(c), m = d !== -1 && d <= u ? u : u + 1;
    return this.insert(m, c, s);
  }
  first() {
    return this.entryAt(0);
  }
  last() {
    return this.entryAt(-1);
  }
  clear() {
    return this.#e = [], super.clear();
  }
  delete(i) {
    const c = super.delete(i);
    return c && this.#e.splice(this.#e.indexOf(i), 1), c;
  }
  deleteAt(i) {
    const c = this.keyAt(i);
    return c !== void 0 ? this.delete(c) : !1;
  }
  at(i) {
    const c = bs(this.#e, i);
    if (c !== void 0)
      return this.get(c);
  }
  entryAt(i) {
    const c = bs(this.#e, i);
    if (c !== void 0)
      return [c, this.get(c)];
  }
  indexOf(i) {
    return this.#e.indexOf(i);
  }
  keyAt(i) {
    return bs(this.#e, i);
  }
  from(i, c) {
    const s = this.indexOf(i);
    if (s === -1)
      return;
    let u = s + c;
    return u < 0 && (u = 0), u >= this.size && (u = this.size - 1), this.at(u);
  }
  keyFrom(i, c) {
    const s = this.indexOf(i);
    if (s === -1)
      return;
    let u = s + c;
    return u < 0 && (u = 0), u >= this.size && (u = this.size - 1), this.keyAt(u);
  }
  find(i, c) {
    let s = 0;
    for (const u of this) {
      if (Reflect.apply(i, c, [u, s, this]))
        return u;
      s++;
    }
  }
  findIndex(i, c) {
    let s = 0;
    for (const u of this) {
      if (Reflect.apply(i, c, [u, s, this]))
        return s;
      s++;
    }
    return -1;
  }
  filter(i, c) {
    const s = [];
    let u = 0;
    for (const d of this)
      Reflect.apply(i, c, [d, u, this]) && s.push(d), u++;
    return new Ua(s);
  }
  map(i, c) {
    const s = [];
    let u = 0;
    for (const d of this)
      s.push([d[0], Reflect.apply(i, c, [d, u, this])]), u++;
    return new Ua(s);
  }
  reduce(...i) {
    const [c, s] = i, u = i.length > 1;
    if (!u && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let d = 0, m = s;
    for (const p of this)
      d === 0 && !u ? m = p : m = Reflect.apply(c, this, [m, p, d, this]), d++;
    return m;
  }
  reduceRight(...i) {
    const [c, s] = i, u = i.length > 1;
    if (!u && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let d = s;
    for (let m = this.size - 1; m >= 0; m--) {
      const p = this.entryAt(m);
      m === this.size - 1 && !u ? d = p : d = Reflect.apply(c, this, [d, p, m, this]);
    }
    return d;
  }
  /**
   * Sorts the dictionary in place. This method mutates the dictionary and
   * returns a reference to the same object
   *
   * @param compareFn Function used to determine the order of the elements. It
   * is expected to return a negative value if the first argument is less than
   * the second argument, zero if they're equal, and a positive value otherwise.
   */
  sort(i) {
    if (typeof i != "function")
      throw new TypeError("OrderedDict.sort requires a compare function");
    const c = [...this.entries()].sort(i);
    this.clear();
    for (const [s, u] of c)
      this.set(s, u);
    return this;
  }
  /**
   * Returns a copy of the dictionary with its elements sorted.
   *
   * @param compareFn Function used to determine the order of the elements. It
   * is expected to return a negative value if the first argument is less than
   * the second argument, zero if they're equal, and a positive value otherwise.
   */
  toSorted(i) {
    if (typeof i != "function")
      throw new TypeError("OrderedDict.toSorted requires a compare function");
    const c = [...this.entries()].sort(i);
    return new Ua(c);
  }
  toReversed() {
    const i = new Ua();
    for (let c = this.size - 1; c >= 0; c--) {
      const s = this.keyAt(c), u = this.get(s);
      i.set(s, u);
    }
    return i;
  }
  toSpliced(...i) {
    const c = [...this.entries()];
    return c.splice(...i), new Ua(c);
  }
  slice(i, c) {
    const s = new Ua();
    for (const u of this.#e.slice(i, c))
      s.set(u, this.get(u));
    return s;
  }
  every(i, c) {
    let s = 0;
    for (const u of this) {
      if (!Reflect.apply(i, c, [u, s, this]))
        return !1;
      s++;
    }
    return !0;
  }
  some(i, c) {
    let s = 0;
    for (const u of this) {
      if (Reflect.apply(i, c, [u, s, this]))
        return !0;
      s++;
    }
    return !1;
  }
};
function bs(l, i) {
  if ("at" in Array.prototype)
    return Array.prototype.at.call(l, i);
  const c = ay(l, i);
  return c === -1 ? void 0 : l[c];
}
ft(bs, "at");
function ay(l, i) {
  const c = l.length, s = _d(i), u = s >= 0 ? s : c + s;
  return u < 0 || u >= c ? -1 : u;
}
ft(ay, "toSafeIndex");
function _d(l) {
  return l !== l || l === 0 ? 0 : Math.trunc(l);
}
ft(_d, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function r5(l) {
  const i = l + "CollectionProvider", [c, s] = /* @__PURE__ */ bl(i), [u, d] = c(i);
  u.displayName = l + "CollectionStableContextProvider";
  const [m, p] = c(i);
  m.displayName = l + "CollectionStatefulContextProvider";
  const b = /* @__PURE__ */ ft(({ state: q, ...G }) => q ? /* @__PURE__ */ h.jsx(x, { ...G, state: q }) : /* @__PURE__ */ h.jsx(y, { ...G }), "CollectionProvider");
  b.displayName = i;
  const y = /* @__PURE__ */ ft((q) => {
    const G = V();
    return /* @__PURE__ */ h.jsx(x, { ...q, state: G });
  }, "CollectionInit");
  y.displayName = l + "CollectionInit";
  const x = /* @__PURE__ */ ft((q) => {
    const { scope: G, children: Y, state: ee } = q, se = w.useRef(null), [ie, ae] = w.useState(
      null
    ), ge = Fe(se, ae), [he, $] = ee, k = w.useRef(
      new us()
    ), J = w.useCallback(() => {
      const I = k.current;
      return ry(I) || I.sort(xs), I;
    }, []);
    return w.useEffect(() => {
      if (!ie)
        return;
      const I = iy(() => {
        $((re) => {
          const X = re.toSorted(xs);
          return X.some(([De], Xe) => re.keyAt(Xe) !== De) ? X : re;
        });
      });
      return I.observe(ie, {
        childList: !0,
        subtree: !0
      }), () => {
        I.disconnect();
      };
    }, [ie, $]), /* @__PURE__ */ h.jsx(
      u,
      {
        scope: G,
        collectionElementRef: ge,
        collectionElementRefObject: se,
        getCollection: J,
        setCollection: $,
        registryRef: k,
        children: /* @__PURE__ */ h.jsx(
          m,
          {
            scope: G,
            collectionElement: ie,
            collection: he,
            children: Y
          }
        )
      }
    );
  }, "CollectionProviderImpl");
  x.displayName = l + "CollectionProviderImpl";
  const g = l + "CollectionSlot", S = /* @__PURE__ */ La(g), _ = w.forwardRef(
    (q, G) => {
      const { scope: Y, children: ee } = q, se = d(g, Y), ie = Fe(G, se.collectionElementRef);
      return /* @__PURE__ */ h.jsx(S, { ref: ie, children: ee });
    }
  );
  _.displayName = g;
  const T = l + "CollectionItemSlot", A = "data-radix-collection-item", E = /* @__PURE__ */ La(T), D = w.forwardRef(
    (q, G) => {
      const { scope: Y, children: ee, ...se } = q, ie = w.useRef(null), ae = d(T, Y), { setCollection: ge, registryRef: he } = ae, $ = w.useRef(se);
      ly($.current, se) || ($.current = se);
      const k = $.current, J = w.useCallback(
        (X) => {
          const we = he.current;
          X ? we.set(X, {
            ...$.current,
            element: X
          }) : ie.current && we.delete(ie.current);
        },
        [he]
      ), I = Fe(G, J, ie);
      tt(() => {
        const X = ie.current, we = he.current;
        X && we.has(X) && we.set(X, { ...k, element: X });
      }, [k, he]);
      const re = w.useRef(null);
      return w.useEffect(() => {
        const X = ie.current, we = re.current;
        (we?.element ?? null) === X && (!X || we?.itemData === k) || (re.current = X ? { element: X, itemData: k } : null, ge((De) => {
          const Xe = new us(De);
          return we && we.element !== X && Xe.delete(we.element), X && Xe.set(X, { ...k, element: X }), Xe.sort(xs);
        }));
      }), w.useEffect(() => () => {
        const X = re.current;
        re.current = null, X && ge((we) => {
          if (!we.has(X.element))
            return we;
          const De = new us(we);
          return De.delete(X.element), De;
        });
      }, [ge]), /* @__PURE__ */ h.jsx(E, { [A]: "", ref: I, children: ee });
    }
  );
  D.displayName = T;
  function V() {
    return w.useState(new us());
  }
  ft(V, "useInitCollection");
  function L(q) {
    const { collection: G } = p(l + "CollectionConsumer", q);
    return G;
  }
  ft(L, "useCollection");
  function z(q) {
    const { getCollection: G } = d(l + "CollectionConsumer", q);
    return G;
  }
  return ft(z, "useGetCollection"), [
    { Provider: b, Slot: _, ItemSlot: D },
    {
      createCollectionScope: s,
      useCollection: L,
      useGetCollection: z,
      useInitCollection: V
    }
  ];
}
ft(r5, "createCollection");
function ly(l, i) {
  if (l === i) return !0;
  if (typeof l != "object" || typeof i != "object" || l == null || i == null) return !1;
  const c = Object.keys(l), s = Object.keys(i);
  if (c.length !== s.length) return !1;
  for (const u of c)
    if (!Object.prototype.hasOwnProperty.call(i, u) || l[u] !== i[u]) return !1;
  return !0;
}
ft(ly, "shallowEqual");
function oy(l, i) {
  return !!(i.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_PRECEDING);
}
ft(oy, "isElementPreceding");
function ry(l) {
  let i;
  for (const c of l.keys()) {
    if (i) {
      const s = i.compareDocumentPosition(c);
      if (!(s & Node.DOCUMENT_POSITION_DISCONNECTED) && s & Node.DOCUMENT_POSITION_PRECEDING)
        return !1;
    }
    i = c;
  }
  return !0;
}
ft(ry, "isInDocumentOrder");
function xs(l, i) {
  return !l[1].element || !i[1].element ? 0 : oy(l[1].element, i[1].element) ? -1 : 1;
}
ft(xs, "sortByDocumentPosition");
function iy(l) {
  return new MutationObserver((c) => {
    for (const s of c)
      if (s.type === "childList") {
        l();
        return;
      }
  });
}
ft(iy, "getChildListObserver");
var i5 = Object.defineProperty, s5 = (l, i) => i5(l, "name", { value: i, configurable: !0 }), c5 = {
  LTR: "ltr"
}, u5 = w.createContext(void 0);
function sy(l) {
  const i = w.useContext(u5);
  return l || i || c5.LTR;
}
s5(sy, "useDirection");
var f5 = Object.defineProperty, d5 = (l, i) => f5(l, "name", { value: i, configurable: !0 }), Mp = So[" useInsertionEffect ".trim().toString()];
function Dn(l) {
  const i = w.useRef(l);
  return typeof Mp == "function" ? Mp(() => {
    i.current = l;
  }) : tt(() => {
    i.current = l;
  }), w.useMemo(() => ((...c) => i.current?.(...c)), []);
}
d5(Dn, "useCallbackRef");
var m5 = Object.defineProperty, pt = (l, i) => m5(l, "name", { value: i, configurable: !0 }), td = "dismissableLayer.update", h5 = "dismissableLayer.pointerDownOutside", g5 = "dismissableLayer.focusOutside", jp, cy = w.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set()
}), uy = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ pt(function(i, c) {
    const {
      disableOutsidePointerEvents: s = !1,
      deferPointerDownOutside: u = !1,
      onEscapeKeyDown: d,
      onPointerDownOutside: m,
      onFocusOutside: p,
      onInteractOutside: b,
      onDismiss: y,
      ...x
    } = i, g = w.useContext(cy), [S, _] = w.useState(null), T = S?.ownerDocument ?? globalThis?.document, [, A] = w.useState({}), E = Fe(c, _), D = Array.from(g.layers), [V] = [
      ...g.layersWithOutsidePointerEventsDisabled
    ].slice(-1), L = V ? D.indexOf(V) : -1, z = S ? D.indexOf(S) : -1, P = g.layersWithOutsidePointerEventsDisabled.size > 0, q = z >= L, G = w.useRef(!1), Y = dy(
      (ae) => {
        m?.(ae), b?.(ae), ae.defaultPrevented || y?.();
      },
      {
        ownerDocument: T,
        deferPointerDownOutside: u,
        isDeferredPointerDownOutsideRef: G,
        dismissableSurfaces: g.dismissableSurfaces,
        shouldHandlePointerDownOutside: w.useCallback(
          (ae) => {
            if (!(ae instanceof Node))
              return !1;
            const ge = [...g.branches].some(
              (he) => he.contains(ae)
            );
            return q && !ge;
          },
          [g.branches, q]
        )
      }
    ), ee = my((ae) => {
      if (u && G.current)
        return;
      const ge = ae.target;
      [...g.branches].some(($) => $.contains(ge)) || (p?.(ae), b?.(ae), ae.defaultPrevented || y?.());
    }, T), se = S ? z === D.length - 1 : !1, ie = Dn((ae) => {
      ae.key === "Escape" && (d?.(ae), !ae.defaultPrevented && y && (ae.preventDefault(), y()));
    });
    return w.useEffect(() => {
      if (se)
        return T.addEventListener("keydown", ie, { capture: !0 }), () => T.removeEventListener("keydown", ie, { capture: !0 });
    }, [T, se, ie]), w.useEffect(() => {
      if (S)
        return s && (g.layersWithOutsidePointerEventsDisabled.size === 0 && (jp = T.body.style.pointerEvents, T.body.style.pointerEvents = "none"), g.layersWithOutsidePointerEventsDisabled.add(S)), g.layers.add(S), nd(), () => {
          s && (g.layersWithOutsidePointerEventsDisabled.delete(S), g.layersWithOutsidePointerEventsDisabled.size === 0 && (T.body.style.pointerEvents = jp));
        };
    }, [S, T, s, g]), w.useEffect(() => () => {
      S && (g.layers.delete(S), g.layersWithOutsidePointerEventsDisabled.delete(S), nd());
    }, [S, g]), w.useEffect(() => {
      const ae = /* @__PURE__ */ pt(() => A({}), "handleUpdate");
      return document.addEventListener(td, ae), () => document.removeEventListener(td, ae);
    }, []), /* @__PURE__ */ h.jsx(
      $e.div,
      {
        ...x,
        ref: E,
        style: {
          pointerEvents: P ? q ? "auto" : "none" : void 0,
          ...i.style
        },
        onFocusCapture: Pe(i.onFocusCapture, ee.onFocusCapture),
        onBlurCapture: Pe(i.onBlurCapture, ee.onBlurCapture),
        onPointerDownCapture: Pe(
          i.onPointerDownCapture,
          Y.onPointerDownCapture
        )
      }
    );
  }, "DismissableLayer")
);
function fy() {
  const l = w.useContext(cy), [i, c] = w.useState(null);
  return w.useEffect(() => {
    if (i)
      return l.dismissableSurfaces.add(i), () => {
        l.dismissableSurfaces.delete(i);
      };
  }, [i, l.dismissableSurfaces]), c;
}
pt(fy, "useDismissableLayerSurface");
var p5 = /* @__PURE__ */ pt(() => !0, "IS_TRUE");
function dy(l, i) {
  const {
    ownerDocument: c = globalThis?.document,
    deferPointerDownOutside: s = !1,
    isDeferredPointerDownOutsideRef: u,
    dismissableSurfaces: d,
    shouldHandlePointerDownOutside: m = p5
  } = i, p = Dn(l), b = w.useRef(!1), y = w.useRef(!1), x = w.useRef(/* @__PURE__ */ new Map()), g = w.useRef(() => {
  });
  return w.useEffect(() => {
    function S() {
      y.current = !1, u.current = !1, x.current.clear();
    }
    pt(S, "resetOutsideInteraction");
    function _() {
      return Array.from(x.current.values()).some(Boolean);
    }
    pt(_, "isOutsideInteractionIntercepted");
    function T(L) {
      if (!y.current)
        return;
      const z = L.target;
      z instanceof Node && [...d].some((q) => q.contains(z)) || x.current.set(L.type, !0), L.type === "click" && window.setTimeout(() => {
        y.current && g.current();
      }, 0);
    }
    pt(T, "handleInteractionCapture");
    function A(L) {
      y.current && x.current.set(L.type, !1);
    }
    pt(A, "handleInteractionBubble");
    const E = /* @__PURE__ */ pt((L) => {
      if (L.target && !b.current) {
        let z = function() {
          c.removeEventListener("click", g.current);
          const q = _();
          S(), q || Ed(
            h5,
            p,
            P,
            { discrete: !0 }
          );
        };
        if (pt(z, "handleAndDispatchPointerDownOutsideEvent"), !m(L.target)) {
          c.removeEventListener("click", g.current), S(), b.current = !1;
          return;
        }
        const P = { originalEvent: L };
        y.current = !0, u.current = s && L.button === 0, x.current.clear(), !s || L.button !== 0 ? z() : (c.removeEventListener("click", g.current), g.current = z, c.addEventListener("click", g.current, { once: !0 }));
      } else
        c.removeEventListener("click", g.current), S();
      b.current = !1;
    }, "handlePointerDown"), D = [
      "pointerup",
      "mousedown",
      "mouseup",
      "touchstart",
      "touchend",
      "click"
    ];
    for (const L of D)
      c.addEventListener(L, T, !0), c.addEventListener(L, A);
    const V = window.setTimeout(() => {
      c.addEventListener("pointerdown", E);
    }, 0);
    return () => {
      window.clearTimeout(V), c.removeEventListener("pointerdown", E), c.removeEventListener("click", g.current);
      for (const L of D)
        c.removeEventListener(L, T, !0), c.removeEventListener(L, A);
    };
  }, [
    c,
    p,
    s,
    u,
    d,
    m
  ]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: /* @__PURE__ */ pt(() => b.current = !0, "onPointerDownCapture")
  };
}
pt(dy, "usePointerDownOutside");
function my(l, i = globalThis?.document) {
  const c = Dn(l), s = w.useRef(!1);
  return w.useEffect(() => {
    const u = /* @__PURE__ */ pt((d) => {
      d.target && !s.current && Ed(g5, c, { originalEvent: d }, {
        discrete: !1
      });
    }, "handleFocus");
    return i.addEventListener("focusin", u), () => i.removeEventListener("focusin", u);
  }, [i, c]), {
    onFocusCapture: /* @__PURE__ */ pt(() => s.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ pt(() => s.current = !1, "onBlurCapture")
  };
}
pt(my, "useFocusOutside");
function nd() {
  const l = new CustomEvent(td);
  document.dispatchEvent(l);
}
pt(nd, "dispatchUpdate");
function Ed(l, i, c, { discrete: s }) {
  const u = c.originalEvent.target, d = new CustomEvent(l, { bubbles: !1, cancelable: !0, detail: c });
  i && u.addEventListener(l, i, { once: !0 }), s ? Zv(u, d) : u.dispatchEvent(d);
}
pt(Ed, "handleAndDispatchCustomEvent");
var v5 = Object.defineProperty, Nd = (l, i) => v5(l, "name", { value: i, configurable: !0 }), fs = 0, mo = null;
function y5(l) {
  return Bs(), l.children;
}
Nd(y5, "FocusGuards");
function Bs() {
  w.useEffect(() => {
    mo || (mo = { start: ad(), end: ad() });
    const { start: l, end: i } = mo;
    return document.body.firstElementChild !== l && document.body.insertAdjacentElement("afterbegin", l), document.body.lastElementChild !== i && document.body.insertAdjacentElement("beforeend", i), fs++, () => {
      fs === 1 && (mo?.start.remove(), mo?.end.remove(), mo = null), fs = Math.max(0, fs - 1);
    };
  }, []);
}
Nd(Bs, "useFocusGuards");
function ad() {
  const l = document.createElement("span");
  return l.setAttribute("data-radix-focus-guard", ""), l.tabIndex = 0, l.style.outline = "none", l.style.opacity = "0", l.style.position = "fixed", l.style.pointerEvents = "none", l;
}
Nd(ad, "createFocusGuard");
var b5 = Object.defineProperty, st = (l, i) => b5(l, "name", { value: i, configurable: !0 }), Lf = "focusScope.autoFocusOnMount", Bf = "focusScope.autoFocusOnUnmount", kp = { bubbles: !1, cancelable: !0 }, hy = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ st(function(i, c) {
    const {
      loop: s = !1,
      trapped: u = !1,
      branches: d,
      onMountAutoFocus: m,
      onUnmountAutoFocus: p,
      ...b
    } = i, [y, x] = w.useState(null), g = Dn(m), S = Dn(p), _ = w.useRef(null), T = Fe(c, x), A = w.useRef(d);
    w.useEffect(() => {
      A.current = d;
    });
    const E = w.useCallback(
      (L) => L ? y?.contains(L) ? !0 : !!A.current?.some((z) => z.contains(L)) : !1,
      [y]
    ), D = w.useRef({
      paused: !1,
      pause() {
        this.paused = !0;
      },
      resume() {
        this.paused = !1;
      }
    }).current;
    w.useEffect(() => {
      if (u) {
        let L = function(G) {
          if (D.paused || !y) return;
          const Y = G.target;
          E(Y) ? _.current = Y : $n(_.current, { select: !0 });
        }, z = function(G) {
          if (D.paused || !y) return;
          const Y = G.relatedTarget;
          Y !== null && (E(Y) || $n(_.current, { select: !0 }));
        }, P = function(G) {
          if (document.activeElement === document.body)
            for (const ee of G)
              ee.removedNodes.length > 0 && $n(y);
        };
        st(L, "handleFocusIn"), st(z, "handleFocusOut"), st(P, "handleMutations"), document.addEventListener("focusin", L), document.addEventListener("focusout", z);
        const q = new MutationObserver(P);
        return y && q.observe(y, { childList: !0, subtree: !0 }), () => {
          document.removeEventListener("focusin", L), document.removeEventListener("focusout", z), q.disconnect();
        };
      }
    }, [u, y, D.paused, E]), w.useEffect(() => {
      if (y) {
        Up.add(D);
        const L = document.activeElement;
        if (!y.contains(L)) {
          const P = new CustomEvent(Lf, kp);
          y.addEventListener(Lf, g), y.dispatchEvent(P), P.defaultPrevented || (yy(Cy(Td(y)), { select: !0 }), document.activeElement === L && $n(y));
        }
        return () => {
          y.removeEventListener(Lf, g);
          const P = y.ownerDocument, q = CustomEvent;
          setTimeout(() => {
            const G = new q(Bf, kp);
            y.addEventListener(Bf, S), y.dispatchEvent(G), G.defaultPrevented || $n(L ?? P.body, { select: !0 }), y.removeEventListener(Bf, S), Up.remove(D);
          }, 0);
        };
      }
    }, [y, g, S, D]);
    const V = w.useCallback(
      (L) => {
        if (!s && !u || D.paused) return;
        const z = L.key === "Tab" && !L.altKey && !L.ctrlKey && !L.metaKey, P = document.activeElement;
        if (z && P) {
          const q = L.currentTarget, [G, Y] = by(q);
          G && Y ? !L.shiftKey && P === Y ? (L.preventDefault(), s && $n(G, { select: !0 })) : L.shiftKey && P === G && (L.preventDefault(), s && $n(Y, { select: !0 })) : P === q && L.preventDefault();
        }
      },
      [s, u, D.paused]
    );
    return /* @__PURE__ */ h.jsx($e.div, { tabIndex: -1, ...b, ref: T, onKeyDown: V });
  }, "FocusScope")
), gy = w.createContext(null);
function py({ registry: l, children: i }) {
  return l ? /* @__PURE__ */ h.jsx(gy.Provider, { value: l, children: i }) : i;
}
st(py, "FocusScopeBranchProvider");
function vy() {
  const [l, i] = w.useState([]), c = w.useMemo(
    () => ({
      add: /* @__PURE__ */ st((s) => i((u) => u.includes(s) ? u : [...u, s]), "add"),
      remove: /* @__PURE__ */ st((s) => i((u) => u.filter((d) => d !== s)), "remove")
    }),
    []
  );
  return { nodes: l, registry: c };
}
st(vy, "useFocusScopeBranchRegistry");
function x5(l) {
  const i = w.useContext(gy);
  w.useEffect(() => {
    if (!(!l || !i))
      return i.add(l), () => i.remove(l);
  }, [l, i]);
}
st(x5, "useFocusScopeBranch");
function yy(l, { select: i = !1 } = {}) {
  const c = document.activeElement;
  for (const s of l)
    if ($n(s, { select: i }), document.activeElement !== c) return;
}
st(yy, "focusFirst");
function by(l) {
  const i = Td(l), c = ld(i, l), s = ld(i.reverse(), l);
  return [c, s];
}
st(by, "getTabbableEdges");
function Td(l) {
  const i = [], s = l.ownerDocument.createTreeWalker(l, NodeFilter.SHOW_ELEMENT, {
    acceptNode: /* @__PURE__ */ st((u) => {
      const d = u.tagName === "INPUT" && u.type === "hidden";
      return u.disabled || u.hidden || d ? NodeFilter.FILTER_SKIP : u.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }, "acceptNode")
  });
  for (; s.nextNode(); )
    i.push(s.currentNode);
  return i;
}
st(Td, "getTabbableCandidates");
function ld(l, i) {
  const c = typeof i.checkVisibility == "function" && i.checkVisibility({ checkVisibilityCSS: !0 });
  for (const s of l)
    if (!(c ? !s.checkVisibility({ checkVisibilityCSS: !0 }) : xy(s, { upTo: i })))
      return s;
}
st(ld, "findVisible");
function xy(l, { upTo: i }) {
  if (getComputedStyle(l).visibility === "hidden") return !0;
  for (; l; ) {
    if (i !== void 0 && l === i) return !1;
    if (getComputedStyle(l).display === "none") return !0;
    l = l.parentElement;
  }
  return !1;
}
st(xy, "isHidden");
function wy(l) {
  return l.tagName === "INPUT" && typeof l.select == "function";
}
st(wy, "isSelectableInput");
function $n(l, { select: i = !1 } = {}) {
  if (l && l.focus) {
    const s = (l.ownerDocument ?? document).activeElement;
    l.focus({ preventScroll: !0 }), l !== s && wy(l) && i && l.select();
  }
}
st($n, "focus");
var Up = Sy();
function Sy() {
  let l = [];
  return {
    add(i) {
      const c = l[0];
      i !== c && c?.pause(), l = od(l, i), l.unshift(i);
    },
    remove(i) {
      l = od(l, i), l[0]?.resume();
    }
  };
}
st(Sy, "createFocusScopesStack");
function od(l, i) {
  const c = [...l], s = c.indexOf(i);
  return s !== -1 && c.splice(s, 1), c;
}
st(od, "arrayRemove");
function Cy(l) {
  return l.filter((i) => i.tagName !== "A");
}
st(Cy, "removeLinks");
var w5 = Object.defineProperty, S5 = (l, i) => w5(l, "name", { value: i, configurable: !0 }), C5 = So[" useId ".trim().toString()] || (() => {
}), _5 = 0;
function yo(l) {
  const [i, c] = w.useState(C5());
  return tt(() => {
    l || c((s) => s ?? String(_5++));
  }, [l]), l || (i ? `radix-${i}` : "");
}
S5(yo, "useId");
const E5 = ["top", "right", "bottom", "left"], Ba = Math.min, ea = Math.max, Ds = Math.round, ds = Math.floor, ta = (l) => ({
  x: l,
  y: l
}), N5 = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function _y(l, i, c) {
  return ea(l, Ba(i, c));
}
function na(l, i) {
  return typeof l == "function" ? l(i) : l;
}
function Va(l) {
  return l.split("-")[0];
}
function _o(l) {
  return l.split("-")[1];
}
function Od(l) {
  return l === "x" ? "y" : "x";
}
function Ad(l) {
  return l === "y" ? "height" : "width";
}
function zn(l) {
  const i = l[0];
  return i === "t" || i === "b" ? "y" : "x";
}
function Rd(l) {
  return Od(zn(l));
}
function T5(l, i, c) {
  c === void 0 && (c = !1);
  const s = _o(l), u = Rd(l), d = Ad(u);
  let m = u === "x" ? s === (c ? "end" : "start") ? "right" : "left" : s === "start" ? "bottom" : "top";
  return i.reference[d] > i.floating[d] && (m = Ms(m)), [m, Ms(m)];
}
function O5(l) {
  const i = Ms(l);
  return [rd(l), i, rd(i)];
}
function rd(l) {
  return l.includes("start") ? l.replace("start", "end") : l.replace("end", "start");
}
const Hp = ["left", "right"], Lp = ["right", "left"], A5 = ["top", "bottom"], R5 = ["bottom", "top"];
function z5(l, i, c) {
  switch (l) {
    case "top":
    case "bottom":
      return c ? i ? Lp : Hp : i ? Hp : Lp;
    case "left":
    case "right":
      return i ? A5 : R5;
    default:
      return [];
  }
}
function D5(l, i, c, s) {
  const u = _o(l);
  let d = z5(Va(l), c === "start", s);
  return u && (d = d.map((m) => m + "-" + u), i && (d = d.concat(d.map(rd)))), d;
}
function Ms(l) {
  const i = Va(l);
  return N5[i] + l.slice(i.length);
}
function M5(l) {
  var i, c, s, u;
  return {
    top: (i = l.top) != null ? i : 0,
    right: (c = l.right) != null ? c : 0,
    bottom: (s = l.bottom) != null ? s : 0,
    left: (u = l.left) != null ? u : 0
  };
}
function Ey(l) {
  return typeof l != "number" ? M5(l) : {
    top: l,
    right: l,
    bottom: l,
    left: l
  };
}
function js(l) {
  const {
    x: i,
    y: c,
    width: s,
    height: u
  } = l;
  return {
    width: s,
    height: u,
    top: c,
    left: i,
    right: i + s,
    bottom: c + u,
    x: i,
    y: c
  };
}
function Bp(l, i, c) {
  let {
    reference: s,
    floating: u
  } = l;
  const d = zn(i), m = Rd(i), p = Ad(m), b = Va(i), y = d === "y", x = s.x + s.width / 2 - u.width / 2, g = s.y + s.height / 2 - u.height / 2, S = s[p] / 2 - u[p] / 2;
  let _;
  switch (b) {
    case "top":
      _ = {
        x,
        y: s.y - u.height
      };
      break;
    case "bottom":
      _ = {
        x,
        y: s.y + s.height
      };
      break;
    case "right":
      _ = {
        x: s.x + s.width,
        y: g
      };
      break;
    case "left":
      _ = {
        x: s.x - u.width,
        y: g
      };
      break;
    default:
      _ = {
        x: s.x,
        y: s.y
      };
  }
  const T = _o(i);
  return T && (_[m] += S * (T === "end" ? 1 : -1) * (c && y ? -1 : 1)), _;
}
async function j5(l, i) {
  var c;
  i === void 0 && (i = {});
  const {
    x: s,
    y: u,
    platform: d,
    rects: m,
    elements: p,
    strategy: b
  } = l, {
    boundary: y = "clippingAncestors",
    rootBoundary: x = "viewport",
    elementContext: g = "floating",
    altBoundary: S = !1,
    padding: _ = 0
  } = na(i, l), T = Ey(_), E = p[S ? g === "floating" ? "reference" : "floating" : g], D = js(await d.getClippingRect({
    element: (c = await (d.isElement == null ? void 0 : d.isElement(E))) == null || c ? E : E.contextElement || await (d.getDocumentElement == null ? void 0 : d.getDocumentElement(p.floating)),
    boundary: y,
    rootBoundary: x,
    strategy: b
  })), V = g === "floating" ? {
    x: s,
    y: u,
    width: m.floating.width,
    height: m.floating.height
  } : m.reference, L = await (d.getOffsetParent == null ? void 0 : d.getOffsetParent(p.floating)), z = await (d.isElement == null ? void 0 : d.isElement(L)) && await (d.getScale == null ? void 0 : d.getScale(L)) || {
    x: 1,
    y: 1
  }, P = js(d.convertOffsetParentRelativeRectToViewportRelativeRect ? await d.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: p,
    rect: V,
    offsetParent: L,
    strategy: b
  }) : V);
  return {
    top: (D.top - P.top + T.top) / z.y,
    bottom: (P.bottom - D.bottom + T.bottom) / z.y,
    left: (D.left - P.left + T.left) / z.x,
    right: (P.right - D.right + T.right) / z.x
  };
}
const k5 = 50, U5 = async (l, i, c) => {
  const {
    placement: s = "bottom",
    strategy: u = "absolute",
    middleware: d = [],
    platform: m
  } = c, p = m.detectOverflow ? m : {
    ...m,
    detectOverflow: j5
  }, b = await (m.isRTL == null ? void 0 : m.isRTL(i));
  let y = await m.getElementRects({
    reference: l,
    floating: i,
    strategy: u
  }), {
    x,
    y: g
  } = Bp(y, s, b), S = s, _ = 0;
  const T = {};
  for (let A = 0; A < d.length; A++) {
    const E = d[A];
    if (!E)
      continue;
    const {
      name: D,
      fn: V
    } = E, {
      x: L,
      y: z,
      data: P,
      reset: q
    } = await V({
      x,
      y: g,
      initialPlacement: s,
      placement: S,
      strategy: u,
      middlewareData: T,
      rects: y,
      platform: p,
      elements: {
        reference: l,
        floating: i
      }
    });
    x = L ?? x, g = z ?? g, T[D] = {
      ...T[D],
      ...P
    }, q && _ < k5 && (_++, typeof q == "object" && (q.placement && (S = q.placement), q.rects && (y = q.rects === !0 ? await m.getElementRects({
      reference: l,
      floating: i,
      strategy: u
    }) : q.rects), {
      x,
      y: g
    } = Bp(y, S, b)), A = -1);
  }
  return {
    x,
    y: g,
    placement: S,
    strategy: u,
    middlewareData: T
  };
}, H5 = (l) => ({
  name: "arrow",
  options: l,
  async fn(i) {
    const {
      x: c,
      y: s,
      placement: u,
      rects: d,
      platform: m,
      elements: p,
      middlewareData: b
    } = i, {
      element: y,
      padding: x = 0
    } = na(l, i) || {};
    if (y == null)
      return {};
    const g = Ey(x), S = {
      x: c,
      y: s
    }, _ = Rd(u), T = Ad(_), A = await m.getDimensions(y), E = _ === "y", D = E ? "top" : "left", V = E ? "bottom" : "right", L = E ? "clientHeight" : "clientWidth", z = d.reference[T] + d.reference[_] - S[_] - d.floating[T], P = S[_] - d.reference[_], q = await (m.getOffsetParent == null ? void 0 : m.getOffsetParent(y));
    let G = q ? q[L] : 0;
    (!G || !await (m.isElement == null ? void 0 : m.isElement(q))) && (G = p.floating[L] || d.floating[T]);
    const Y = z / 2 - P / 2, ee = G / 2 - A[T] / 2 - 1, se = Ba(g[D], ee), ie = Ba(g[V], ee), ae = G - A[T] - ie, ge = G / 2 - A[T] / 2 + Y, he = _y(se, ge, ae), $ = !b.arrow && _o(u) != null && ge !== he && d.reference[T] / 2 - (ge < se ? se : ie) - A[T] / 2 < 0, k = $ ? ge < se ? ge - se : ge - ae : 0;
    return {
      [_]: S[_] + k,
      data: {
        [_]: he,
        centerOffset: ge - he - k,
        ...$ && {
          alignmentOffset: k
        }
      },
      reset: $
    };
  }
}), L5 = function(l) {
  return l === void 0 && (l = {}), {
    name: "flip",
    options: l,
    async fn(i) {
      var c, s;
      const {
        placement: u,
        middlewareData: d,
        rects: m,
        initialPlacement: p,
        platform: b,
        elements: y
      } = i, {
        mainAxis: x = !0,
        crossAxis: g = !0,
        fallbackPlacements: S,
        fallbackStrategy: _ = "bestFit",
        fallbackAxisSideDirection: T = "none",
        flipAlignment: A = !0,
        ...E
      } = na(l, i);
      if ((c = d.arrow) != null && c.alignmentOffset)
        return {};
      const D = Va(u), V = zn(p), L = Va(p) === p, z = await (b.isRTL == null ? void 0 : b.isRTL(y.floating)), P = S || (L || !A ? [Ms(p)] : O5(p)), q = T !== "none";
      !S && q && P.push(...D5(p, A, T, z));
      const G = [p, ...P], Y = await b.detectOverflow(i, E), ee = [];
      let se = ((s = d.flip) == null ? void 0 : s.overflows) || [];
      if (x && ee.push(Y[D]), g) {
        const he = T5(u, m, z);
        ee.push(Y[he[0]], Y[he[1]]);
      }
      if (se = [...se, {
        placement: u,
        overflows: ee
      }], !ee.every((he) => he <= 0)) {
        var ie, ae;
        const he = (((ie = d.flip) == null ? void 0 : ie.index) || 0) + 1, $ = G[he];
        if ($ && (!(g === "alignment" ? V !== zn($) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        se.every((I) => zn(I.placement) === V ? I.overflows[0] > 0 : !0)))
          return {
            data: {
              index: he,
              overflows: se
            },
            reset: {
              placement: $
            }
          };
        let k = (ae = se.filter((J) => J.overflows[0] <= 0).sort((J, I) => J.overflows[1] - I.overflows[1])[0]) == null ? void 0 : ae.placement;
        if (!k)
          switch (_) {
            case "bestFit": {
              var ge;
              const J = (ge = se.filter((I) => {
                if (q) {
                  const re = zn(I.placement);
                  return re === V || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  re === "y";
                }
                return !0;
              }).map((I) => [I.placement, I.overflows.filter((re) => re > 0).reduce((re, X) => re + X, 0)]).sort((I, re) => I[1] - re[1])[0]) == null ? void 0 : ge[0];
              J && (k = J);
              break;
            }
            case "initialPlacement":
              k = p;
              break;
          }
        if (u !== k)
          return {
            reset: {
              placement: k
            }
          };
      }
      return {};
    }
  };
};
function Vp(l, i) {
  return {
    top: l.top - i.height,
    right: l.right - i.width,
    bottom: l.bottom - i.height,
    left: l.left - i.width
  };
}
function Yp(l) {
  return E5.some((i) => l[i] >= 0);
}
const B5 = function(l) {
  return l === void 0 && (l = {}), {
    name: "hide",
    options: l,
    async fn(i) {
      const {
        rects: c,
        platform: s
      } = i, {
        strategy: u = "referenceHidden",
        ...d
      } = na(l, i);
      switch (u) {
        case "referenceHidden": {
          const m = await s.detectOverflow(i, {
            ...d,
            elementContext: "reference"
          }), p = Vp(m, c.reference);
          return {
            data: {
              referenceHiddenOffsets: p,
              referenceHidden: Yp(p)
            }
          };
        }
        case "escaped": {
          const m = await s.detectOverflow(i, {
            ...d,
            altBoundary: !0
          }), p = Vp(m, c.floating);
          return {
            data: {
              escapedOffsets: p,
              escaped: Yp(p)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, Ny = /* @__PURE__ */ new Set(["left", "top"]);
async function V5(l, i) {
  const {
    placement: c,
    platform: s,
    elements: u
  } = l, d = await (s.isRTL == null ? void 0 : s.isRTL(u.floating)), m = Va(c), p = _o(c), b = zn(c) === "y", y = Ny.has(m) ? -1 : 1, x = d && b ? -1 : 1, g = na(i, l);
  let {
    mainAxis: S,
    crossAxis: _,
    alignmentAxis: T
  } = typeof g == "number" ? {
    mainAxis: g,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: g.mainAxis || 0,
    crossAxis: g.crossAxis || 0,
    alignmentAxis: g.alignmentAxis
  };
  return p && typeof T == "number" && (_ = p === "end" ? T * -1 : T), b ? {
    x: _ * x,
    y: S * y
  } : {
    x: S * y,
    y: _ * x
  };
}
const Y5 = function(l) {
  return l === void 0 && (l = 0), {
    name: "offset",
    options: l,
    async fn(i) {
      var c, s;
      const {
        x: u,
        y: d,
        placement: m,
        middlewareData: p
      } = i, b = await V5(i, l);
      return m === ((c = p.offset) == null ? void 0 : c.placement) && (s = p.arrow) != null && s.alignmentOffset ? {} : {
        x: u + b.x,
        y: d + b.y,
        data: {
          ...b,
          placement: m
        }
      };
    }
  };
}, q5 = function(l) {
  return l === void 0 && (l = {}), {
    name: "shift",
    options: l,
    async fn(i) {
      const {
        x: c,
        y: s,
        placement: u,
        platform: d
      } = i, {
        mainAxis: m = !0,
        crossAxis: p = !1,
        limiter: b = {
          fn: (V) => {
            let {
              x: L,
              y: z
            } = V;
            return {
              x: L,
              y: z
            };
          }
        },
        ...y
      } = na(l, i), x = {
        x: c,
        y: s
      }, g = await d.detectOverflow(i, y), S = zn(u), _ = Od(S);
      let T = x[_], A = x[S];
      const E = (V, L) => _y(L + g[V === "y" ? "top" : "left"], L, L - g[V === "y" ? "bottom" : "right"]);
      m && (T = E(_, T)), p && (A = E(S, A));
      const D = b.fn({
        ...i,
        [_]: T,
        [S]: A
      });
      return {
        ...D,
        data: {
          x: D.x - c,
          y: D.y - s,
          enabled: {
            [_]: m,
            [S]: p
          }
        }
      };
    }
  };
}, G5 = function(l) {
  return l === void 0 && (l = {}), {
    options: l,
    fn(i) {
      var c, s;
      const {
        x: u,
        y: d,
        placement: m,
        rects: p,
        middlewareData: b
      } = i, {
        offset: y = 0,
        mainAxis: x = !0,
        crossAxis: g = !0
      } = na(l, i), S = {
        x: u,
        y: d
      }, _ = zn(m), T = Od(_);
      let A = S[T], E = S[_];
      const D = na(y, i), V = typeof D == "number" ? {
        mainAxis: D,
        crossAxis: 0
      } : {
        mainAxis: (c = D.mainAxis) != null ? c : 0,
        crossAxis: (s = D.crossAxis) != null ? s : 0
      };
      if (x) {
        const P = T === "y" ? "height" : "width", q = p.reference[T] - p.floating[P] + V.mainAxis, G = p.reference[T] + p.reference[P] - V.mainAxis;
        A < q ? A = q : A > G && (A = G);
      }
      if (g) {
        var L, z;
        const P = T === "y" ? "width" : "height", q = Ny.has(Va(m)), G = p.reference[_] - p.floating[P] + (q && ((L = b.offset) == null ? void 0 : L[_]) || 0) + (q ? 0 : V.crossAxis), Y = p.reference[_] + p.reference[P] + (q ? 0 : ((z = b.offset) == null ? void 0 : z[_]) || 0) - (q ? V.crossAxis : 0);
        E < G ? E = G : E > Y && (E = Y);
      }
      return {
        [T]: A,
        [_]: E
      };
    }
  };
}, X5 = function(l) {
  return l === void 0 && (l = {}), {
    name: "size",
    options: l,
    async fn(i) {
      const {
        placement: c,
        rects: s,
        platform: u,
        elements: d
      } = i, {
        apply: m = () => {
        },
        ...p
      } = na(l, i), b = await u.detectOverflow(i, p), y = Va(c), x = _o(c), g = zn(c) === "y", {
        width: S,
        height: _
      } = s.floating;
      let T, A;
      y === "top" || y === "bottom" ? (T = y, A = x === (await (u.isRTL == null ? void 0 : u.isRTL(d.floating)) ? "start" : "end") ? "left" : "right") : (A = y, T = x === "end" ? "top" : "bottom");
      const E = _ - b.top - b.bottom, D = S - b.left - b.right, V = Ba(_ - b[T], E), L = Ba(S - b[A], D), z = i.middlewareData.shift, P = !z;
      let q = V, G = L;
      z != null && z.enabled.x && (G = D), z != null && z.enabled.y && (q = E), P && !x && (g ? G = S - 2 * ea(b.left, b.right) : q = _ - 2 * ea(b.top, b.bottom)), await m({
        ...i,
        availableWidth: G,
        availableHeight: q
      });
      const Y = await u.getDimensions(d.floating);
      return S !== Y.width || _ !== Y.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Vs() {
  return typeof window < "u";
}
function Eo(l) {
  return Ty(l) ? (l.nodeName || "").toLowerCase() : "#document";
}
function Bt(l) {
  var i;
  return (l == null || (i = l.ownerDocument) == null ? void 0 : i.defaultView) || window;
}
function oa(l) {
  var i;
  return (i = (Ty(l) ? l.ownerDocument : l.document) || window.document) == null ? void 0 : i.documentElement;
}
function Ty(l) {
  return Vs() ? l instanceof Node || l instanceof Bt(l).Node : !1;
}
function Mn(l) {
  return Vs() ? l instanceof Element || l instanceof Bt(l).Element : !1;
}
function qa(l) {
  return Vs() ? l instanceof HTMLElement || l instanceof Bt(l).HTMLElement : !1;
}
function qp(l) {
  return !Vs() || typeof ShadowRoot > "u" ? !1 : l instanceof ShadowRoot || l instanceof Bt(l).ShadowRoot;
}
function Ys(l) {
  const {
    overflow: i,
    overflowX: c,
    overflowY: s,
    display: u
  } = jn(l);
  return /auto|scroll|overlay|hidden|clip/.test(i + s + c) && u !== "inline" && u !== "contents";
}
function Q5(l) {
  return /^(table|td|th)$/.test(Eo(l));
}
function qs(l) {
  try {
    if (l.matches(":popover-open"))
      return !0;
  } catch {
  }
  try {
    return l.matches(":modal");
  } catch {
    return !1;
  }
}
const Z5 = /transform|translate|scale|rotate|perspective|filter/, K5 = /paint|layout|strict|content/, hl = (l) => !!l && l !== "none";
let Vf;
function zd(l) {
  const i = Mn(l) ? jn(l) : l;
  return hl(i.transform) || hl(i.translate) || hl(i.scale) || hl(i.rotate) || hl(i.perspective) || !Dd() && (hl(i.backdropFilter) || hl(i.filter)) || Z5.test(i.willChange || "") || K5.test(i.contain || "");
}
function P5(l) {
  let i = gl(l);
  for (; qa(i) && !Er(i); ) {
    if (zd(i))
      return i;
    if (qs(i))
      return null;
    i = gl(i);
  }
  return null;
}
function Dd() {
  return Vf == null && (Vf = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Vf;
}
function Er(l) {
  return /^(html|body|#document)$/.test(Eo(l));
}
function jn(l) {
  return Bt(l).getComputedStyle(l);
}
function Gs(l) {
  return Mn(l) ? {
    scrollLeft: l.scrollLeft,
    scrollTop: l.scrollTop
  } : {
    scrollLeft: l.scrollX,
    scrollTop: l.scrollY
  };
}
function gl(l) {
  if (Eo(l) === "html")
    return l;
  const i = (
    // Step into the shadow DOM of the parent of a slotted node.
    l.assignedSlot || // DOM Element detected.
    l.parentNode || // ShadowRoot detected.
    qp(l) && l.host || // Fallback.
    oa(l)
  );
  return qp(i) ? i.host : i;
}
function Oy(l) {
  const i = gl(l);
  return Er(i) ? (l.ownerDocument || l).body : qa(i) && Ys(i) ? i : Oy(i);
}
function Nr(l, i, c) {
  var s;
  i === void 0 && (i = []), c === void 0 && (c = !0);
  const u = Oy(l), d = u === ((s = l.ownerDocument) == null ? void 0 : s.body), m = Bt(u);
  if (d) {
    const p = id(m);
    return i.concat(m, m.visualViewport || [], Ys(u) ? u : [], p && c ? Nr(p) : []);
  } else
    return i.concat(u, Nr(u, [], c));
}
function id(l) {
  return l.parent && Object.getPrototypeOf(l.parent) ? l.frameElement : null;
}
function Ay(l) {
  const i = jn(l);
  let c = parseFloat(i.width) || 0, s = parseFloat(i.height) || 0;
  const u = qa(l), d = u ? l.offsetWidth : c, m = u ? l.offsetHeight : s, p = Ds(c) !== d || Ds(s) !== m;
  return p && (c = d, s = m), {
    width: c,
    height: s,
    $: p
  };
}
function Md(l) {
  return Mn(l) ? l : l.contextElement;
}
function bo(l) {
  const i = Md(l);
  if (!qa(i))
    return ta(1);
  const c = i.getBoundingClientRect(), {
    width: s,
    height: u,
    $: d
  } = Ay(i);
  let m = (d ? Ds(c.width) : c.width) / s, p = (d ? Ds(c.height) : c.height) / u;
  return (!m || !Number.isFinite(m)) && (m = 1), (!p || !Number.isFinite(p)) && (p = 1), {
    x: m,
    y: p
  };
}
const I5 = /* @__PURE__ */ ta(0);
function Ry(l) {
  const i = Bt(l);
  return !Dd() || !i.visualViewport ? I5 : {
    x: i.visualViewport.offsetLeft,
    y: i.visualViewport.offsetTop
  };
}
function J5(l, i, c) {
  return i === void 0 && (i = !1), !!c && i && c === Bt(l);
}
function pl(l, i, c, s) {
  i === void 0 && (i = !1), c === void 0 && (c = !1);
  const u = l.getBoundingClientRect(), d = Md(l);
  let m = ta(1);
  i && (s ? Mn(s) && (m = bo(s)) : m = bo(l));
  const p = J5(d, c, s) ? Ry(d) : ta(0);
  let b = (u.left + p.x) / m.x, y = (u.top + p.y) / m.y, x = u.width / m.x, g = u.height / m.y;
  if (d && s) {
    const S = Bt(d), _ = Mn(s) ? Bt(s) : s;
    let T = S, A = id(T);
    for (; A && _ !== T; ) {
      const E = bo(A), D = A.getBoundingClientRect(), V = jn(A), L = D.left + (A.clientLeft + parseFloat(V.paddingLeft)) * E.x, z = D.top + (A.clientTop + parseFloat(V.paddingTop)) * E.y;
      b *= E.x, y *= E.y, x *= E.x, g *= E.y, b += L, y += z, T = Bt(A), A = id(T);
    }
  }
  return js({
    width: x,
    height: g,
    x: b,
    y
  });
}
function Xs(l, i) {
  const c = Gs(l).scrollLeft;
  return i ? i.left + c : pl(oa(l)).left + c;
}
function zy(l, i) {
  const c = l.getBoundingClientRect(), s = c.left + i.scrollLeft - Xs(l, c), u = c.top + i.scrollTop;
  return {
    x: s,
    y: u
  };
}
function F5(l) {
  let {
    elements: i,
    rect: c,
    offsetParent: s,
    strategy: u
  } = l;
  const d = u === "fixed", m = oa(s), p = i ? qs(i.floating) : !1;
  if (s === m || p && d)
    return c;
  let b = {
    scrollLeft: 0,
    scrollTop: 0
  }, y = ta(1);
  const x = ta(0), g = qa(s);
  if ((g || !d) && ((Eo(s) !== "body" || Ys(m)) && (b = Gs(s)), g)) {
    const _ = pl(s);
    y = bo(s), x.x = _.x + s.clientLeft, x.y = _.y + s.clientTop;
  }
  const S = m && !g && !d ? zy(m, b) : ta(0);
  return {
    width: c.width * y.x,
    height: c.height * y.y,
    x: c.x * y.x - b.scrollLeft * y.x + x.x + S.x,
    y: c.y * y.y - b.scrollTop * y.y + x.y + S.y
  };
}
function $5(l) {
  return l.getClientRects ? Array.from(l.getClientRects()) : [];
}
function W5(l) {
  const i = Gs(l), c = l.ownerDocument.body, s = ea(l.scrollWidth, l.clientWidth, c.scrollWidth, c.clientWidth), u = ea(l.scrollHeight, l.clientHeight, c.scrollHeight, c.clientHeight);
  let d = -i.scrollLeft + Xs(l);
  const m = -i.scrollTop;
  return jn(c).direction === "rtl" && (d += ea(l.clientWidth, c.clientWidth) - s), {
    width: s,
    height: u,
    x: d,
    y: m
  };
}
const eC = 25;
function tC(l, i, c) {
  c === void 0 && (c = "viewport");
  const s = c === "layoutViewport", u = Bt(l), d = oa(l), m = u.visualViewport;
  let p = d.clientWidth, b = d.clientHeight, y = 0, x = 0;
  if (m) {
    const S = !Dd() || i === "fixed";
    s ? S || (y = -m.offsetLeft, x = -m.offsetTop) : (p = m.width, b = m.height, S && (y = m.offsetLeft, x = m.offsetTop));
  }
  if (Xs(d) <= 0) {
    const S = d.ownerDocument, _ = S.body, T = getComputedStyle(_), A = S.compatMode === "CSS1Compat" && parseFloat(T.marginLeft) + parseFloat(T.marginRight) || 0, E = Math.abs(d.clientWidth - _.clientWidth - A), D = getComputedStyle(d).scrollbarGutter === "stable both-edges" ? E / 2 : E;
    D <= eC && (p -= D);
  }
  return {
    width: p,
    height: b,
    x: y,
    y: x
  };
}
function nC(l, i) {
  const c = pl(l, !0, i === "fixed"), s = c.top + l.clientTop, u = c.left + l.clientLeft, d = bo(l), m = l.clientWidth * d.x, p = l.clientHeight * d.y, b = u * d.x, y = s * d.y;
  return {
    width: m,
    height: p,
    x: b,
    y
  };
}
function Gp(l, i, c) {
  let s;
  if (i === "viewport" || i === "layoutViewport")
    s = tC(l, c, i);
  else if (i === "document")
    s = W5(oa(l));
  else if (Mn(i))
    s = nC(i, c);
  else {
    const u = Ry(l);
    s = {
      x: i.x - u.x,
      y: i.y - u.y,
      width: i.width,
      height: i.height
    };
  }
  return js(s);
}
function aC(l, i) {
  const c = i.get(l);
  if (c)
    return c;
  let s = Nr(l, [], !1).filter((p) => Mn(p) && Eo(p) !== "body"), u = null;
  const d = jn(l).position === "fixed";
  let m = d ? gl(l) : l;
  for (; Mn(m) && !Er(m); ) {
    const p = jn(m), b = zd(m), y = u ? u.position : d ? "fixed" : "";
    !b && (y === "fixed" || y === "absolute" && p.position === "static") ? s = s.filter((g) => g !== m) : u = p, m = gl(m);
  }
  return i.set(l, s), s;
}
function lC(l) {
  let {
    element: i,
    boundary: c,
    rootBoundary: s,
    strategy: u
  } = l;
  const m = [...c === "clippingAncestors" ? qs(i) ? [] : aC(i, this._c) : [].concat(c), s], p = Gp(i, m[0], u);
  let b = p.top, y = p.right, x = p.bottom, g = p.left;
  for (let S = 1; S < m.length; S++) {
    const _ = Gp(i, m[S], u);
    b = ea(_.top, b), y = Ba(_.right, y), x = Ba(_.bottom, x), g = ea(_.left, g);
  }
  return {
    width: y - g,
    height: x - b,
    x: g,
    y: b
  };
}
function oC(l) {
  const {
    width: i,
    height: c
  } = Ay(l);
  return {
    width: i,
    height: c
  };
}
function rC(l, i, c) {
  const s = qa(i), u = oa(i), d = c === "fixed", m = pl(l, !0, d, i);
  let p = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const b = ta(0);
  if ((s || !d) && ((Eo(i) !== "body" || Ys(u)) && (p = Gs(i)), s)) {
    const S = pl(i, !0, d, i);
    b.x = S.x + i.clientLeft, b.y = S.y + i.clientTop;
  }
  !s && u && (b.x = Xs(u));
  const y = u && !s && !d ? zy(u, p) : ta(0), x = m.left + p.scrollLeft - b.x - y.x, g = m.top + p.scrollTop - b.y - y.y;
  return {
    x,
    y: g,
    width: m.width,
    height: m.height
  };
}
function Yf(l) {
  return jn(l).position === "static";
}
function Xp(l, i) {
  if (!qa(l) || jn(l).position === "fixed")
    return null;
  if (i)
    return i(l);
  let c = l.offsetParent;
  return oa(l) === c && (c = c.ownerDocument.body), c;
}
function Dy(l, i) {
  const c = Bt(l);
  if (qs(l))
    return c;
  if (!qa(l)) {
    let u = gl(l);
    for (; u && !Er(u); ) {
      if (Mn(u) && !Yf(u))
        return u;
      u = gl(u);
    }
    return c;
  }
  let s = Xp(l, i);
  for (; s && Q5(s) && Yf(s); )
    s = Xp(s, i);
  return s && Er(s) && Yf(s) && !zd(s) ? c : s || P5(l) || c;
}
const iC = async function(l) {
  const i = this.getOffsetParent || Dy, c = this.getDimensions, s = await c(l.floating);
  return {
    reference: rC(l.reference, await i(l.floating), l.strategy),
    floating: {
      x: 0,
      y: 0,
      width: s.width,
      height: s.height
    }
  };
};
function sC(l) {
  return jn(l).direction === "rtl";
}
const cC = {
  convertOffsetParentRelativeRectToViewportRelativeRect: F5,
  getDocumentElement: oa,
  getClippingRect: lC,
  getOffsetParent: Dy,
  getElementRects: iC,
  getClientRects: $5,
  getDimensions: oC,
  getScale: bo,
  isElement: Mn,
  isRTL: sC
};
function My(l, i) {
  return l.x === i.x && l.y === i.y && l.width === i.width && l.height === i.height;
}
function uC(l, i, c) {
  let s = null, u;
  const d = oa(l);
  function m() {
    var x;
    clearTimeout(u), (x = s) == null || x.disconnect(), s = null;
  }
  function p(x, g) {
    x === void 0 && (x = !1), g === void 0 && (g = 1), m();
    const S = l.getBoundingClientRect(), {
      left: _,
      top: T,
      width: A,
      height: E
    } = S;
    if (x || i(), !A || !E)
      return;
    const D = ds(T), V = ds(d.clientWidth - (_ + A)), L = ds(d.clientHeight - (T + E)), z = ds(_), q = {
      rootMargin: -D + "px " + -V + "px " + -L + "px " + -z + "px",
      threshold: ea(0, Ba(1, g)) || 1
    };
    let G = !0;
    function Y(ee) {
      const se = ee[0].intersectionRatio;
      if (!My(S, l.getBoundingClientRect()))
        return p();
      if (se !== g) {
        if (!G)
          return p();
        se ? p(!1, se) : u = setTimeout(() => {
          p(!1, 1e-7);
        }, 1e3);
      }
      G = !1;
    }
    try {
      s = new IntersectionObserver(Y, {
        ...q,
        // Handle <iframe>s
        root: d.ownerDocument
      });
    } catch {
      s = new IntersectionObserver(Y, q);
    }
    s.observe(l);
  }
  const b = Bt(l), y = () => p(c);
  return b.addEventListener("resize", y), p(!0), () => {
    b.removeEventListener("resize", y), m();
  };
}
function fC(l, i, c, s) {
  s === void 0 && (s = {});
  const {
    ancestorScroll: u = !0,
    ancestorResize: d = !0,
    elementResize: m = typeof ResizeObserver == "function",
    layoutShift: p = typeof IntersectionObserver == "function",
    animationFrame: b = !1
  } = s, y = Md(l), x = u || d ? [...y ? Nr(y) : [], ...i ? Nr(i) : []] : [];
  x.forEach((D) => {
    u && D.addEventListener("scroll", c), d && D.addEventListener("resize", c);
  });
  const g = y && p ? uC(y, c, d) : null;
  let S = -1, _ = null;
  m && (_ = new ResizeObserver((D) => {
    let [V] = D;
    V && V.target === y && _ && i && (_.unobserve(i), cancelAnimationFrame(S), S = requestAnimationFrame(() => {
      var L;
      (L = _) == null || L.observe(i);
    })), c();
  }), y && !b && _.observe(y), i && _.observe(i));
  let T, A = b ? pl(l) : null;
  b && E();
  function E() {
    const D = pl(l);
    A && !My(A, D) && c(), A = D, T = requestAnimationFrame(E);
  }
  return c(), () => {
    var D;
    x.forEach((V) => {
      u && V.removeEventListener("scroll", c), d && V.removeEventListener("resize", c);
    }), g?.(), (D = _) == null || D.disconnect(), _ = null, b && cancelAnimationFrame(T);
  };
}
const dC = Y5, mC = q5, hC = L5, gC = X5, pC = B5, Qp = H5, vC = G5, yC = (l, i, c) => {
  const s = /* @__PURE__ */ new Map(), u = c ?? {}, d = {
    ...cC,
    ...u.platform,
    _c: s
  };
  return U5(l, i, {
    ...u,
    platform: d
  });
};
var bC = typeof document < "u", xC = function() {
}, ws = bC ? w.useLayoutEffect : xC;
function ks(l, i) {
  if (l === i)
    return !0;
  if (typeof l != typeof i)
    return !1;
  if (typeof l == "function" && l.toString() === i.toString())
    return !0;
  let c, s, u;
  if (l && i && typeof l == "object") {
    if (Array.isArray(l)) {
      if (c = l.length, c !== i.length) return !1;
      for (s = c; s-- !== 0; )
        if (!ks(l[s], i[s]))
          return !1;
      return !0;
    }
    if (u = Object.keys(l), c = u.length, c !== Object.keys(i).length)
      return !1;
    for (s = c; s-- !== 0; )
      if (!{}.hasOwnProperty.call(i, u[s]))
        return !1;
    for (s = c; s-- !== 0; ) {
      const d = u[s];
      if (!(d === "_owner" && l.$$typeof) && !ks(l[d], i[d]))
        return !1;
    }
    return !0;
  }
  return l !== l && i !== i;
}
function jy(l) {
  return typeof window > "u" ? 1 : (l.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Zp(l, i) {
  const c = jy(l);
  return Math.round(i * c) / c;
}
function qf(l) {
  const i = w.useRef(l);
  return ws(() => {
    i.current = l;
  }), i;
}
function wC(l) {
  l === void 0 && (l = {});
  const {
    placement: i = "bottom",
    strategy: c = "absolute",
    middleware: s = [],
    platform: u,
    elements: {
      reference: d,
      floating: m
    } = {},
    transform: p = !0,
    whileElementsMounted: b,
    open: y
  } = l, [x, g] = w.useState({
    x: 0,
    y: 0,
    strategy: c,
    placement: i,
    middlewareData: {},
    isPositioned: !1
  }), [S, _] = w.useState(s);
  ks(S, s) || _(s);
  const [T, A] = w.useState(null), [E, D] = w.useState(null), V = w.useCallback((I) => {
    I !== q.current && (q.current = I, A(I));
  }, []), L = w.useCallback((I) => {
    I !== G.current && (G.current = I, D(I));
  }, []), z = d || T, P = m || E, q = w.useRef(null), G = w.useRef(null), Y = w.useRef(x), ee = b != null, se = qf(b), ie = qf(u), ae = qf(y), ge = w.useCallback(() => {
    if (!q.current || !G.current)
      return;
    const I = {
      placement: i,
      strategy: c,
      middleware: S
    };
    ie.current && (I.platform = ie.current), yC(q.current, G.current, I).then((re) => {
      const X = {
        ...re,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: ae.current !== !1
      };
      he.current && !ks(Y.current, X) && (Y.current = X, Or.flushSync(() => {
        g(X);
      }));
    });
  }, [S, i, c, ie, ae]);
  ws(() => {
    y === !1 && Y.current.isPositioned && (Y.current.isPositioned = !1, g((I) => ({
      ...I,
      isPositioned: !1
    })));
  }, [y]);
  const he = w.useRef(!1);
  ws(() => (he.current = !0, () => {
    he.current = !1;
  }), []), ws(() => {
    if (z && (q.current = z), P && (G.current = P), z && P) {
      if (se.current)
        return se.current(z, P, ge);
      ge();
    }
  }, [z, P, ge, se, ee]);
  const $ = w.useMemo(() => ({
    reference: q,
    floating: G,
    setReference: V,
    setFloating: L
  }), [V, L]), k = w.useMemo(() => ({
    reference: z,
    floating: P
  }), [z, P]), J = w.useMemo(() => {
    const I = {
      position: c,
      left: 0,
      top: 0
    };
    if (!k.floating)
      return I;
    const re = Zp(k.floating, x.x), X = Zp(k.floating, x.y);
    return p ? {
      ...I,
      transform: "translate(" + re + "px, " + X + "px)",
      ...jy(k.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: c,
      left: re,
      top: X
    };
  }, [c, p, k.floating, x.x, x.y]);
  return w.useMemo(() => ({
    ...x,
    update: ge,
    refs: $,
    elements: k,
    floatingStyles: J
  }), [x, ge, $, k, J]);
}
const SC = (l) => {
  function i(c) {
    return {}.hasOwnProperty.call(c, "current");
  }
  return {
    name: "arrow",
    options: l,
    fn(c) {
      const {
        element: s,
        padding: u
      } = typeof l == "function" ? l(c) : l;
      return s && i(s) ? s.current != null ? Qp({
        element: s.current,
        padding: u
      }).fn(c) : {} : s ? Qp({
        element: s,
        padding: u
      }).fn(c) : {};
    }
  };
}, CC = (l, i) => {
  const c = dC(l);
  return {
    name: c.name,
    fn: c.fn,
    options: [l, i]
  };
}, _C = (l, i) => {
  const c = mC(l);
  return {
    name: c.name,
    fn: c.fn,
    options: [l, i]
  };
}, EC = (l, i) => ({
  fn: vC(l).fn,
  options: [l, i]
}), NC = (l, i) => {
  const c = hC(l);
  return {
    name: c.name,
    fn: c.fn,
    options: [l, i]
  };
}, TC = (l, i) => {
  const c = gC(l);
  return {
    name: c.name,
    fn: c.fn,
    options: [l, i]
  };
}, OC = (l, i) => {
  const c = pC(l);
  return {
    name: c.name,
    fn: c.fn,
    options: [l, i]
  };
}, AC = (l, i) => {
  const c = SC(l);
  return {
    name: c.name,
    fn: c.fn,
    options: [l, i]
  };
};
var RC = Object.defineProperty, zC = (l, i) => RC(l, "name", { value: i, configurable: !0 });
function ky(l) {
  const [i, c] = w.useState(void 0);
  return tt(() => {
    if (l) {
      c({ width: l.offsetWidth, height: l.offsetHeight });
      let s = 0;
      const u = new ResizeObserver((d) => {
        if (!Array.isArray(d) || !d.length)
          return;
        const m = d[0];
        window.cancelAnimationFrame(s), s = window.requestAnimationFrame(() => {
          let p, b;
          if ("borderBoxSize" in m) {
            const y = m.borderBoxSize, x = Array.isArray(y) ? y[0] : y;
            p = x.inlineSize, b = x.blockSize;
          } else
            p = l.offsetWidth, b = l.offsetHeight;
          c({ width: p, height: b });
        });
      });
      return u.observe(l, { box: "border-box" }), () => {
        window.cancelAnimationFrame(s), u.unobserve(l);
      };
    } else
      c(void 0);
  }, [l]), i;
}
zC(ky, "useSize");
var DC = Object.defineProperty, Ha = (l, i) => DC(l, "name", { value: i, configurable: !0 }), Kp = {
  Partial: "partial"
}, Pp = {
  Optimized: "optimized",
  Always: "always"
}, Uy = "Popper", [Hy, Ly] = /* @__PURE__ */ bl(Uy), [MC, By] = Hy(Uy), jC = /* @__PURE__ */ Ha((l) => {
  const { __scopePopper: i, children: c } = l, [s, u] = w.useState(null), [d, m] = w.useState(void 0);
  return /* @__PURE__ */ h.jsx(
    MC,
    {
      scope: i,
      anchor: s,
      onAnchorChange: u,
      placementState: d,
      setPlacementState: m,
      children: c
    }
  );
}, "Popper"), kC = "PopperAnchor", UC = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Ha(function(i, c) {
    const { __scopePopper: s, virtualRef: u, ...d } = i, m = By(kC, s), p = w.useRef(null), b = m.onAnchorChange, y = w.useCallback(
      (A) => {
        p.current = A, A && b(A);
      },
      [b]
    ), x = Fe(c, y), g = w.useRef(null);
    w.useEffect(() => {
      if (!u)
        return;
      const A = g.current;
      g.current = u.current, A !== g.current && b(g.current);
    });
    const S = m.placementState && Qs(m.placementState), _ = S?.[0], T = S?.[1];
    return u ? null : /* @__PURE__ */ h.jsx(
      $e.div,
      {
        "data-radix-popper-side": _,
        "data-radix-popper-align": T,
        ...d,
        ref: x
      }
    );
  }, "PopperAnchor")
), Vy = "PopperContent", [HC, j3] = Hy(Vy), LC = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Ha(function(i, c) {
    const {
      __scopePopper: s,
      side: u = "bottom",
      sideOffset: d = 0,
      align: m = "center",
      alignOffset: p = 0,
      arrowPadding: b = 0,
      avoidCollisions: y = !0,
      collisionBoundary: x = [],
      collisionPadding: g = 0,
      sticky: S = Kp.Partial,
      hideWhenDetached: _ = !1,
      updatePositionStrategy: T = Pp.Optimized,
      onPlaced: A,
      ...E
    } = i, D = By(Vy, s), [V, L] = w.useState(null), z = Fe(c, L), [P, q] = w.useState(null), G = ky(P), Y = G?.width ?? 0, ee = G?.height ?? 0, se = u + (m !== "center" ? "-" + m : ""), ie = typeof g == "number" ? g : { top: 0, right: 0, bottom: 0, left: 0, ...g }, ae = Array.isArray(x) ? x : [x], ge = ae.length > 0, he = {
      padding: ie,
      boundary: ae.filter(Yy),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: ge
    }, { refs: $, floatingStyles: k, placement: J, isPositioned: I, middlewareData: re } = wC({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: se,
      whileElementsMounted: /* @__PURE__ */ Ha((...me) => fC(...me, {
        animationFrame: T === Pp.Always
      }), "whileElementsMounted"),
      elements: {
        reference: D.anchor
      },
      middleware: [
        CC({ mainAxis: d + ee, alignmentAxis: p }),
        y && _C({
          mainAxis: !0,
          crossAxis: !1,
          // Spread rather than passing `limiter: undefined`, which
          // `exactOptionalPropertyTypes` rejects for Floating UI's optional option.
          ...S === Kp.Partial ? { limiter: EC() } : {},
          ...he
        }),
        y && NC({ ...he }),
        TC({
          ...he,
          apply: /* @__PURE__ */ Ha(({ elements: me, rects: te, availableWidth: W, availableHeight: oe }) => {
            const { width: ye, height: Oe } = te.reference, ke = me.floating.style;
            ke.setProperty("--radix-popper-available-width", `${W}px`), ke.setProperty("--radix-popper-available-height", `${oe}px`), ke.setProperty("--radix-popper-anchor-width", `${ye}px`), ke.setProperty("--radix-popper-anchor-height", `${Oe}px`);
          }, "apply")
        }),
        P && AC({ element: P, padding: b }),
        BC({ arrowWidth: Y, arrowHeight: ee }),
        _ && // `hide` detects whether the anchor (reference) is clipped, so when
        // no explicit `collisionBoundary` is set we omit `boundary` entirely
        // and fall back to Floating UI's default clipping ancestors (e.g. a
        // scrollable menu). This lets an occluded submenu hide once its anchor
        // scrolls out of view (#3237). The collision/size middlewares
        // deliberately keep the viewport-based default to avoid clamping
        // content rendered inside transformed or overflow-clipping portal
        // containers. The key is omitted rather than set to `undefined`
        // because `exactOptionalPropertyTypes` rejects the explicit value.
        OC(
          ge ? { strategy: "referenceHidden", ...he } : {
            strategy: "referenceHidden",
            padding: he.padding,
            altBoundary: he.altBoundary
          }
        )
      ]
    }), X = D.setPlacementState;
    tt(() => (X(J), () => {
      X(void 0);
    }), [J, X]);
    const [we, De] = Qs(J), Xe = Dn(A);
    tt(() => {
      I && Xe?.();
    }, [I, Xe]);
    const O = re.arrow?.x, Q = re.arrow?.y, F = re.arrow?.centerOffset !== 0, [le, be] = w.useState();
    return tt(() => {
      V && be(window.getComputedStyle(V).zIndex);
    }, [V]), /* @__PURE__ */ h.jsx(
      "div",
      {
        ref: $.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...k,
          transform: I ? k.transform : "translate(0, -200%)",
          // keep off the page when measuring
          minWidth: "max-content",
          zIndex: le,
          "--radix-popper-transform-origin": [
            re.transformOrigin?.x,
            re.transformOrigin?.y
          ].join(" "),
          // hide the content if using the hide middleware and should be hidden
          // set visibility to hidden and disable pointer events so the UI behaves
          // as if the PopperContent isn't there at all
          ...re.hide?.referenceHidden && {
            visibility: "hidden",
            pointerEvents: "none"
          }
        },
        dir: i.dir,
        children: /* @__PURE__ */ h.jsx(
          HC,
          {
            scope: s,
            placedSide: we,
            placedAlign: De,
            onArrowChange: q,
            arrowX: O,
            arrowY: Q,
            shouldHideArrow: F,
            children: /* @__PURE__ */ h.jsx(
              $e.div,
              {
                "data-side": we,
                "data-align": De,
                ...E,
                ref: z,
                style: {
                  ...E.style,
                  // if the PopperContent hasn't been placed yet (not all
                  // measurements done) we prevent animations so that users'
                  // animations don't kick in too early from the wrong sides.
                  animation: I ? E.style?.animation : "none"
                }
              }
            )
          }
        )
      }
    );
  }, "PopperContent")
);
function Yy(l) {
  return l !== null;
}
Ha(Yy, "isNotNull");
var BC = /* @__PURE__ */ Ha((l) => ({
  name: "transformOrigin",
  options: l,
  fn(i) {
    const { placement: c, rects: s, middlewareData: u } = i, m = u.arrow?.centerOffset !== 0, p = m ? 0 : l.arrowWidth, b = m ? 0 : l.arrowHeight, [y, x] = Qs(c), g = { start: "0%", center: "50%", end: "100%" }[x], S = (u.arrow?.x ?? 0) + p / 2, _ = (u.arrow?.y ?? 0) + b / 2;
    let T = "", A = "";
    return y === "bottom" ? (T = m ? g : `${S}px`, A = `${-b}px`) : y === "top" ? (T = m ? g : `${S}px`, A = `${s.floating.height + b}px`) : y === "right" ? (T = `${-b}px`, A = m ? g : `${_}px`) : y === "left" && (T = `${s.floating.width + b}px`, A = m ? g : `${_}px`), { data: { x: T, y: A } };
  }
}), "transformOrigin");
function Qs(l) {
  const [i, c = "center"] = l.split("-");
  return [i, c];
}
Ha(Qs, "getSideAndAlignFromPlacement");
var VC = Object.defineProperty, YC = (l, i) => VC(l, "name", { value: i, configurable: !0 }), qy = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ YC(function(i, c) {
    const { container: s, ...u } = i, [d, m] = w.useState(!1);
    tt(() => m(!0), []);
    const p = s || d && globalThis?.document?.body;
    return p ? Or.createPortal(/* @__PURE__ */ h.jsx($e.div, { ...u, ref: c }), p) : null;
  }, "Portal")
), qC = Object.defineProperty, aa = (l, i) => qC(l, "name", { value: i, configurable: !0 });
function Gy(l, i) {
  return w.useReducer((c, s) => i[c][s] ?? c, l);
}
aa(Gy, "useStateMachine");
var Zs = /* @__PURE__ */ aa((l) => {
  const { present: i, children: c } = l, s = Xy(i), u = typeof c == "function" ? c({ present: s.isPresent }) : w.Children.only(c), d = Qy(s.ref, Zy(u));
  return typeof c == "function" || s.isPresent ? w.cloneElement(u, { ref: d }) : null;
}, "Presence");
function Xy(l) {
  const [i, c] = w.useState(), s = w.useRef(null), u = w.useRef(l), d = w.useRef("none"), m = w.useRef(void 0), p = l ? "mounted" : "unmounted", [b, y] = Gy(p, {
    mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
    },
    unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
    },
    unmounted: {
      MOUNT: "mounted"
    }
  });
  return w.useEffect(() => {
    b === "mounted" ? (d.current = m.current ?? vo(s.current), m.current = void 0) : d.current = "none";
  }, [b]), tt(() => {
    const x = s.current, g = u.current;
    if (g !== l) {
      const _ = d.current, T = vo(x);
      l ? (m.current = T, y("MOUNT")) : T === "none" || x?.display === "none" ? y("UNMOUNT") : y(g && _ !== T ? "ANIMATION_OUT" : "UNMOUNT"), u.current = l;
    }
  }, [l, y]), tt(() => {
    if (i) {
      let x;
      const g = i.ownerDocument.defaultView ?? window, S = /* @__PURE__ */ aa((T) => {
        const E = vo(s.current).includes(CSS.escape(T.animationName));
        if (T.target === i && E && (y("ANIMATION_END"), !u.current)) {
          const D = i.style.animationFillMode;
          i.style.animationFillMode = "forwards", x = g.setTimeout(() => {
            i.style.animationFillMode === "forwards" && (i.style.animationFillMode = D);
          });
        }
      }, "handleAnimationEnd"), _ = /* @__PURE__ */ aa((T) => {
        T.target === i && (d.current = vo(s.current));
      }, "handleAnimationStart");
      return i.addEventListener("animationstart", _), i.addEventListener("animationcancel", S), i.addEventListener("animationend", S), () => {
        g.clearTimeout(x), i.removeEventListener("animationstart", _), i.removeEventListener("animationcancel", S), i.removeEventListener("animationend", S);
      };
    } else
      y("ANIMATION_END");
  }, [i, y]), {
    isPresent: ["mounted", "unmountSuspended"].includes(b),
    ref: w.useCallback((x) => {
      if (x) {
        const g = getComputedStyle(x);
        s.current = g, m.current = vo(g);
      } else
        s.current = null;
      c(x);
    }, [])
  };
}
aa(Xy, "usePresence");
function sd(l, i) {
  if (typeof l == "function")
    return l(i);
  l != null && (l.current = i);
}
aa(sd, "setRef");
function Qy(...l) {
  const i = w.useRef(l);
  return i.current = l, w.useCallback((c) => {
    const s = i.current;
    let u = !1;
    const d = s.map((m) => {
      const p = sd(m, c);
      return !u && typeof p == "function" && (u = !0), p;
    });
    if (u)
      return () => {
        for (let m = 0; m < d.length; m++) {
          const p = d[m];
          typeof p == "function" ? p() : sd(s[m], null);
        }
      };
  }, []);
}
aa(Qy, "useStableComposedRefs");
function vo(l) {
  return l?.animationName || "none";
}
aa(vo, "getAnimationName");
function Zy(l) {
  let i = Object.getOwnPropertyDescriptor(l.props, "ref")?.get, c = i && "isReactWarning" in i && i.isReactWarning;
  return c ? l.ref : (i = Object.getOwnPropertyDescriptor(l, "ref")?.get, c = i && "isReactWarning" in i && i.isReactWarning, c ? l.props.ref : l.props.ref || l.ref);
}
aa(Zy, "getElementRef");
var GC = Object.defineProperty, XC = (l, i) => GC(l, "name", { value: i, configurable: !0 }), Ip = So[" useEffectEvent ".trim().toString()], Jp = So[" useInsertionEffect ".trim().toString()];
function Ky(l) {
  if (typeof Ip == "function")
    return Ip(l);
  const i = w.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof Jp == "function" ? Jp(() => {
    i.current = l;
  }) : tt(() => {
    i.current = l;
  }), w.useMemo(() => ((...c) => i.current?.(...c)), []);
}
XC(Ky, "useEffectEvent");
var QC = Object.defineProperty, Ar = (l, i) => QC(l, "name", { value: i, configurable: !0 }), ZC = So[" useInsertionEffect ".trim().toString()] || tt;
function Us({
  prop: l,
  defaultProp: i,
  onChange: c = /* @__PURE__ */ Ar(() => {
  }, "onChange"),
  caller: s
}) {
  const [u, d, m] = Py({
    defaultProp: i,
    onChange: c
  }), p = l !== void 0, b = p ? l : u, y = w.useCallback(
    (x) => {
      if (p) {
        const g = Iy(x) ? x(l) : x;
        g !== l && m.current?.(g);
      } else
        d(x);
    },
    [p, l, d, m]
  );
  return [b, y];
}
Ar(Us, "useControllableState");
function Py({
  defaultProp: l,
  onChange: i
}) {
  const [c, s] = w.useState(l), u = w.useRef(c), d = w.useRef(i);
  return ZC(() => {
    d.current = i;
  }, [i]), w.useEffect(() => {
    u.current !== c && (d.current?.(c), u.current = c);
  }, [c, u]), [c, s, d];
}
Ar(Py, "useUncontrolledState");
function Iy(l) {
  return typeof l == "function";
}
Ar(Iy, "isFunction");
var Fp = Symbol("RADIX:SYNC_STATE");
function KC(l, i, c, s) {
  const { prop: u, defaultProp: d, onChange: m, caller: p } = i, b = u !== void 0, y = Ky(m), x = [{ ...c, state: d }];
  s && x.push(s);
  const [g, S] = w.useReducer(
    (E, D) => {
      if (D.type === Fp)
        return { ...E, state: D.state };
      const V = l(E, D);
      return b && !Object.is(V.state, E.state) && y(V.state), V;
    },
    ...x
  ), _ = g.state, T = w.useRef(_);
  w.useEffect(() => {
    T.current !== _ && (T.current = _, b || y(_));
  }, [_, T, b]);
  const A = w.useMemo(() => u !== void 0 ? { ...g, state: u } : g, [g, u]);
  return w.useEffect(() => {
    b && !Object.is(u, g.state) && S({ type: Fp, state: u });
  }, [u, g.state, b]), [A, S];
}
Ar(KC, "useControllableStateReducer");
var PC = Object.freeze({
  // See: https://github.com/twbs/bootstrap/blob/main/scss/mixins/_visually-hidden.scss
  position: "absolute",
  border: 0,
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  wordWrap: "normal"
}), IC = function(l) {
  if (typeof document > "u")
    return null;
  var i = Array.isArray(l) ? l[0] : l;
  return i.ownerDocument.body;
}, ho = /* @__PURE__ */ new WeakMap(), ms = /* @__PURE__ */ new WeakMap(), hs = {}, Gf = 0, Jy = function(l) {
  return l && (l.host || Jy(l.parentNode));
}, JC = function(l, i) {
  return i.map(function(c) {
    if (l.contains(c))
      return c;
    var s = Jy(c);
    return s && l.contains(s) ? s : (console.error("aria-hidden", c, "in not contained inside", l, ". Doing nothing"), null);
  }).filter(function(c) {
    return !!c;
  });
}, FC = function(l, i, c, s) {
  var u = JC(i, Array.isArray(l) ? l : [l]);
  hs[c] || (hs[c] = /* @__PURE__ */ new WeakMap());
  var d = hs[c], m = [], p = /* @__PURE__ */ new Set(), b = new Set(u), y = function(g) {
    !g || p.has(g) || (p.add(g), y(g.parentNode));
  };
  u.forEach(y);
  var x = function(g) {
    !g || b.has(g) || Array.prototype.forEach.call(g.children, function(S) {
      if (p.has(S))
        x(S);
      else
        try {
          var _ = S.getAttribute(s), T = _ !== null && _ !== "false", A = (ho.get(S) || 0) + 1, E = (d.get(S) || 0) + 1;
          ho.set(S, A), d.set(S, E), m.push(S), A === 1 && T && ms.set(S, !0), E === 1 && S.setAttribute(c, "true"), T || S.setAttribute(s, "true");
        } catch (D) {
          console.error("aria-hidden: cannot operate on ", S, D);
        }
    });
  };
  return x(i), p.clear(), Gf++, function() {
    m.forEach(function(g) {
      var S = ho.get(g) - 1, _ = d.get(g) - 1;
      ho.set(g, S), d.set(g, _), S || (ms.has(g) || g.removeAttribute(s), ms.delete(g)), _ || g.removeAttribute(c);
    }), Gf--, Gf || (ho = /* @__PURE__ */ new WeakMap(), ho = /* @__PURE__ */ new WeakMap(), ms = /* @__PURE__ */ new WeakMap(), hs = {});
  };
}, Fy = function(l, i, c) {
  c === void 0 && (c = "data-aria-hidden");
  var s = Array.from(Array.isArray(l) ? l : [l]), u = IC(l);
  return u ? (s.push.apply(s, Array.from(u.querySelectorAll("[aria-live], script"))), FC(s, u, c, "aria-hidden")) : function() {
    return null;
  };
}, Rn = function() {
  return Rn = Object.assign || function(i) {
    for (var c, s = 1, u = arguments.length; s < u; s++) {
      c = arguments[s];
      for (var d in c) Object.prototype.hasOwnProperty.call(c, d) && (i[d] = c[d]);
    }
    return i;
  }, Rn.apply(this, arguments);
};
function $y(l, i) {
  var c = {};
  for (var s in l) Object.prototype.hasOwnProperty.call(l, s) && i.indexOf(s) < 0 && (c[s] = l[s]);
  if (l != null && typeof Object.getOwnPropertySymbols == "function")
    for (var u = 0, s = Object.getOwnPropertySymbols(l); u < s.length; u++)
      i.indexOf(s[u]) < 0 && Object.prototype.propertyIsEnumerable.call(l, s[u]) && (c[s[u]] = l[s[u]]);
  return c;
}
function $C(l, i, c) {
  if (c || arguments.length === 2) for (var s = 0, u = i.length, d; s < u; s++)
    (d || !(s in i)) && (d || (d = Array.prototype.slice.call(i, 0, s)), d[s] = i[s]);
  return l.concat(d || Array.prototype.slice.call(i));
}
var Ss = "right-scroll-bar-position", Cs = "width-before-scroll-bar", WC = "with-scroll-bars-hidden", e_ = "--removed-body-scroll-bar-size";
function Xf(l, i) {
  return typeof l == "function" ? l(i) : l && (l.current = i), l;
}
function t_(l, i) {
  var c = w.useState(function() {
    return {
      // value
      value: l,
      // last callback
      callback: i,
      // "memoized" public interface
      facade: {
        get current() {
          return c.value;
        },
        set current(s) {
          var u = c.value;
          u !== s && (c.value = s, c.callback(s, u));
        }
      }
    };
  })[0];
  return c.callback = i, c.facade;
}
var n_ = typeof window < "u" ? w.useLayoutEffect : w.useEffect, $p = /* @__PURE__ */ new WeakMap();
function a_(l, i) {
  var c = t_(null, function(s) {
    return l.forEach(function(u) {
      return Xf(u, s);
    });
  });
  return n_(function() {
    var s = $p.get(c);
    if (s) {
      var u = new Set(s), d = new Set(l), m = c.current;
      u.forEach(function(p) {
        d.has(p) || Xf(p, null);
      }), d.forEach(function(p) {
        u.has(p) || Xf(p, m);
      });
    }
    $p.set(c, l);
  }, [l]), c;
}
function l_(l) {
  return l;
}
function o_(l, i) {
  i === void 0 && (i = l_);
  var c = [], s = !1, u = {
    read: function() {
      if (s)
        throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return c.length ? c[c.length - 1] : l;
    },
    useMedium: function(d) {
      var m = i(d, s);
      return c.push(m), function() {
        c = c.filter(function(p) {
          return p !== m;
        });
      };
    },
    assignSyncMedium: function(d) {
      for (s = !0; c.length; ) {
        var m = c;
        c = [], m.forEach(d);
      }
      c = {
        push: function(p) {
          return d(p);
        },
        filter: function() {
          return c;
        }
      };
    },
    assignMedium: function(d) {
      s = !0;
      var m = [];
      if (c.length) {
        var p = c;
        c = [], p.forEach(d), m = c;
      }
      var b = function() {
        var x = m;
        m = [], x.forEach(d);
      }, y = function() {
        return Promise.resolve().then(b);
      };
      y(), c = {
        push: function(x) {
          m.push(x), y();
        },
        filter: function(x) {
          return m = m.filter(x), c;
        }
      };
    }
  };
  return u;
}
function r_(l) {
  l === void 0 && (l = {});
  var i = o_(null);
  return i.options = Rn({ async: !0, ssr: !1 }, l), i;
}
var Wy = function(l) {
  var i = l.sideCar, c = $y(l, ["sideCar"]);
  if (!i)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var s = i.read();
  if (!s)
    throw new Error("Sidecar medium not found");
  return w.createElement(s, Rn({}, c));
};
Wy.isSideCarExport = !0;
function i_(l, i) {
  return l.useMedium(i), Wy;
}
var eb = r_(), Qf = function() {
}, Ks = w.forwardRef(function(l, i) {
  var c = w.useRef(null), s = w.useState({
    onScrollCapture: Qf,
    onWheelCapture: Qf,
    onTouchMoveCapture: Qf
  }), u = s[0], d = s[1], m = l.forwardProps, p = l.children, b = l.className, y = l.removeScrollBar, x = l.enabled, g = l.shards, S = l.sideCar, _ = l.noRelative, T = l.noIsolation, A = l.inert, E = l.allowPinchZoom, D = l.as, V = D === void 0 ? "div" : D, L = l.gapMode, z = $y(l, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), P = S, q = a_([c, i]), G = Rn(Rn({}, z), u);
  return w.createElement(
    w.Fragment,
    null,
    x && w.createElement(P, { sideCar: eb, removeScrollBar: y, shards: g, noRelative: _, noIsolation: T, inert: A, setCallbacks: d, allowPinchZoom: !!E, lockRef: c, gapMode: L }),
    m ? w.cloneElement(w.Children.only(p), Rn(Rn({}, G), { ref: q })) : w.createElement(V, Rn({}, G, { className: b, ref: q }), p)
  );
});
Ks.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Ks.classNames = {
  fullWidth: Cs,
  zeroRight: Ss
};
var s_ = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function c_() {
  if (!document)
    return null;
  var l = document.createElement("style");
  l.type = "text/css";
  var i = s_();
  return i && l.setAttribute("nonce", i), l;
}
function u_(l, i) {
  l.styleSheet ? l.styleSheet.cssText = i : l.appendChild(document.createTextNode(i));
}
function f_(l) {
  var i = document.head || document.getElementsByTagName("head")[0];
  i.appendChild(l);
}
var d_ = function() {
  var l = 0, i = null;
  return {
    add: function(c) {
      l == 0 && (i = c_()) && (u_(i, c), f_(i)), l++;
    },
    remove: function() {
      l--, !l && i && (i.parentNode && i.parentNode.removeChild(i), i = null);
    }
  };
}, m_ = function() {
  var l = d_();
  return function(i, c) {
    w.useEffect(function() {
      return l.add(i), function() {
        l.remove();
      };
    }, [i && c]);
  };
}, tb = function() {
  var l = m_(), i = function(c) {
    var s = c.styles, u = c.dynamic;
    return l(s, u), null;
  };
  return i;
}, h_ = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, Zf = function(l) {
  return parseInt(l || "", 10) || 0;
}, g_ = function(l) {
  var i = window.getComputedStyle(document.body), c = i[l === "padding" ? "paddingLeft" : "marginLeft"], s = i[l === "padding" ? "paddingTop" : "marginTop"], u = i[l === "padding" ? "paddingRight" : "marginRight"];
  return [Zf(c), Zf(s), Zf(u)];
}, p_ = function(l) {
  if (l === void 0 && (l = "margin"), typeof window > "u")
    return h_;
  var i = g_(l), c = document.documentElement.clientWidth, s = window.innerWidth;
  return {
    left: i[0],
    top: i[1],
    right: i[2],
    gap: Math.max(0, s - c + i[2] - i[0])
  };
}, v_ = tb(), xo = "data-scroll-locked", y_ = function(l, i, c, s) {
  var u = l.left, d = l.top, m = l.right, p = l.gap;
  return c === void 0 && (c = "margin"), `
  .`.concat(WC, ` {
   overflow: hidden `).concat(s, `;
   padding-right: `).concat(p, "px ").concat(s, `;
  }
  body[`).concat(xo, `] {
    overflow: hidden `).concat(s, `;
    overscroll-behavior: contain;
    `).concat([
    i && "position: relative ".concat(s, ";"),
    c === "margin" && `
    padding-left: `.concat(u, `px;
    padding-top: `).concat(d, `px;
    padding-right: `).concat(m, `px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(p, "px ").concat(s, `;
    `),
    c === "padding" && "padding-right: ".concat(p, "px ").concat(s, ";")
  ].filter(Boolean).join(""), `
  }
  
  .`).concat(Ss, ` {
    right: `).concat(p, "px ").concat(s, `;
  }
  
  .`).concat(Cs, ` {
    margin-right: `).concat(p, "px ").concat(s, `;
  }
  
  .`).concat(Ss, " .").concat(Ss, ` {
    right: 0 `).concat(s, `;
  }
  
  .`).concat(Cs, " .").concat(Cs, ` {
    margin-right: 0 `).concat(s, `;
  }
  
  body[`).concat(xo, `] {
    `).concat(e_, ": ").concat(p, `px;
  }
`);
}, Wp = function() {
  var l = parseInt(document.body.getAttribute(xo) || "0", 10);
  return isFinite(l) ? l : 0;
}, b_ = function() {
  w.useEffect(function() {
    return document.body.setAttribute(xo, (Wp() + 1).toString()), function() {
      var l = Wp() - 1;
      l <= 0 ? document.body.removeAttribute(xo) : document.body.setAttribute(xo, l.toString());
    };
  }, []);
}, x_ = function(l) {
  var i = l.noRelative, c = l.noImportant, s = l.gapMode, u = s === void 0 ? "margin" : s;
  b_();
  var d = w.useMemo(function() {
    return p_(u);
  }, [u]);
  return w.createElement(v_, { styles: y_(d, !i, u, c ? "" : "!important") });
}, cd = !1;
if (typeof window < "u")
  try {
    var gs = Object.defineProperty({}, "passive", {
      get: function() {
        return cd = !0, !0;
      }
    });
    window.addEventListener("test", gs, gs), window.removeEventListener("test", gs, gs);
  } catch {
    cd = !1;
  }
var go = cd ? { passive: !1 } : !1, w_ = function(l) {
  return l.tagName === "TEXTAREA";
}, nb = function(l, i) {
  if (!(l instanceof Element))
    return !1;
  var c = window.getComputedStyle(l);
  return (
    // not-not-scrollable
    c[i] !== "hidden" && // contains scroll inside self
    !(c.overflowY === c.overflowX && !w_(l) && c[i] === "visible")
  );
}, S_ = function(l) {
  return nb(l, "overflowY");
}, C_ = function(l) {
  return nb(l, "overflowX");
}, ev = function(l, i) {
  var c = i.ownerDocument, s = i;
  do {
    typeof ShadowRoot < "u" && s instanceof ShadowRoot && (s = s.host);
    var u = ab(l, s);
    if (u) {
      var d = lb(l, s), m = d[1], p = d[2];
      if (m > p)
        return !0;
    }
    s = s.parentNode;
  } while (s && s !== c.body);
  return !1;
}, __ = function(l) {
  var i = l.scrollTop, c = l.scrollHeight, s = l.clientHeight;
  return [
    i,
    c,
    s
  ];
}, E_ = function(l) {
  var i = l.scrollLeft, c = l.scrollWidth, s = l.clientWidth;
  return [
    i,
    c,
    s
  ];
}, ab = function(l, i) {
  return l === "v" ? S_(i) : C_(i);
}, lb = function(l, i) {
  return l === "v" ? __(i) : E_(i);
}, N_ = function(l, i) {
  return l === "h" && i === "rtl" ? -1 : 1;
}, T_ = function(l, i, c, s, u) {
  var d = N_(l, window.getComputedStyle(i).direction), m = d * s, p = c.target, b = i.contains(p), y = !1, x = m > 0, g = 0, S = 0;
  do {
    if (!p)
      break;
    var _ = lb(l, p), T = _[0], A = _[1], E = _[2], D = A - E - d * T;
    (T || D) && ab(l, p) && (g += D, S += T);
    var V = p.parentNode;
    p = V && V.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? V.host : V;
  } while (
    // portaled content
    !b && p !== document.body || // self content
    b && (i.contains(p) || i === p)
  );
  return (x && Math.abs(g) < 1 || !x && Math.abs(S) < 1) && (y = !0), y;
}, ps = function(l) {
  return "changedTouches" in l ? [l.changedTouches[0].clientX, l.changedTouches[0].clientY] : [0, 0];
}, tv = function(l) {
  return [l.deltaX, l.deltaY];
}, nv = function(l) {
  return l && "current" in l ? l.current : l;
}, O_ = function(l, i) {
  return l[0] === i[0] && l[1] === i[1];
}, A_ = function(l) {
  return `
  .block-interactivity-`.concat(l, ` {pointer-events: none;}
  .allow-interactivity-`).concat(l, ` {pointer-events: all;}
`);
}, R_ = 0, po = [];
function z_(l) {
  var i = w.useRef([]), c = w.useRef([0, 0]), s = w.useRef(), u = w.useState(R_++)[0], d = w.useState(tb)[0], m = w.useRef(l);
  w.useEffect(function() {
    m.current = l;
  }, [l]), w.useEffect(function() {
    if (l.inert) {
      document.body.classList.add("block-interactivity-".concat(u));
      var A = $C([l.lockRef.current], (l.shards || []).map(nv), !0).filter(Boolean);
      return A.forEach(function(E) {
        return E.classList.add("allow-interactivity-".concat(u));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(u)), A.forEach(function(E) {
          return E.classList.remove("allow-interactivity-".concat(u));
        });
      };
    }
  }, [l.inert, l.lockRef.current, l.shards]);
  var p = w.useCallback(function(A, E) {
    if ("touches" in A && A.touches.length === 2 || A.type === "wheel" && A.ctrlKey)
      return !m.current.allowPinchZoom;
    var D = ps(A), V = c.current, L = "deltaX" in A ? A.deltaX : V[0] - D[0], z = "deltaY" in A ? A.deltaY : V[1] - D[1], P, q = A.target, G = Math.abs(L) > Math.abs(z) ? "h" : "v";
    if ("touches" in A && G === "h" && q.type === "range")
      return !1;
    var Y = window.getSelection(), ee = Y && Y.anchorNode, se = ee ? ee === q || ee.contains(q) : !1;
    if (se)
      return !1;
    var ie = ev(G, q);
    if (!ie)
      return !0;
    if (ie ? P = G : (P = G === "v" ? "h" : "v", ie = ev(G, q)), !ie)
      return !1;
    if (!s.current && "changedTouches" in A && (L || z) && (s.current = P), !P)
      return !0;
    var ae = s.current || P;
    return T_(ae, E, A, ae === "h" ? L : z);
  }, []), b = w.useCallback(function(A) {
    var E = A;
    if (!(!po.length || po[po.length - 1] !== d)) {
      var D = "deltaY" in E ? tv(E) : ps(E), V = i.current.filter(function(P) {
        return P.name === E.type && (P.target === E.target || E.target === P.shadowParent) && O_(P.delta, D);
      })[0];
      if (V && V.should) {
        E.cancelable && E.preventDefault();
        return;
      }
      if (!V) {
        var L = (m.current.shards || []).map(nv).filter(Boolean).filter(function(P) {
          return P.contains(E.target);
        }), z = L.length > 0 ? p(E, L[0]) : !m.current.noIsolation;
        z && E.cancelable && E.preventDefault();
      }
    }
  }, []), y = w.useCallback(function(A, E, D, V) {
    var L = { name: A, delta: E, target: D, should: V, shadowParent: D_(D) };
    i.current.push(L), setTimeout(function() {
      i.current = i.current.filter(function(z) {
        return z !== L;
      });
    }, 1);
  }, []), x = w.useCallback(function(A) {
    c.current = ps(A), s.current = void 0;
  }, []), g = w.useCallback(function(A) {
    y(A.type, tv(A), A.target, p(A, l.lockRef.current));
  }, []), S = w.useCallback(function(A) {
    y(A.type, ps(A), A.target, p(A, l.lockRef.current));
  }, []);
  w.useEffect(function() {
    return po.push(d), l.setCallbacks({
      onScrollCapture: g,
      onWheelCapture: g,
      onTouchMoveCapture: S
    }), document.addEventListener("wheel", b, go), document.addEventListener("touchmove", b, go), document.addEventListener("touchstart", x, go), function() {
      po = po.filter(function(A) {
        return A !== d;
      }), document.removeEventListener("wheel", b, go), document.removeEventListener("touchmove", b, go), document.removeEventListener("touchstart", x, go);
    };
  }, []);
  var _ = l.removeScrollBar, T = l.inert;
  return w.createElement(
    w.Fragment,
    null,
    T ? w.createElement(d, { styles: A_(u) }) : null,
    _ ? w.createElement(x_, { noRelative: l.noRelative, gapMode: l.gapMode }) : null
  );
}
function D_(l) {
  for (var i = null; l !== null; )
    l instanceof ShadowRoot && (i = l.host, l = l.host), l = l.parentNode;
  return i;
}
const M_ = i_(eb, z_);
var jd = w.forwardRef(function(l, i) {
  return w.createElement(Ks, Rn({}, l, { ref: i, sideCar: M_ }));
});
jd.classNames = Ks.classNames;
var j_ = Object.defineProperty, ze = (l, i) => j_(l, "name", { value: i, configurable: !0 }), av = {
  ItemAligned: "item-aligned",
  Popper: "popper"
}, k_ = {
  RTL: "rtl"
}, U_ = [" ", "Enter", "ArrowUp", "ArrowDown"], H_ = [" ", "Enter"], wo = "Select", [Ps, Is, L_] = /* @__PURE__ */ ny(wo), [xl, k3] = /* @__PURE__ */ bl(wo, [
  L_,
  Ly
]), kd = Ly(), [B_, Ga] = xl(wo), [V_, Y_] = xl(wo);
function ob(l) {
  const {
    __scopeSelect: i,
    children: c,
    open: s,
    defaultOpen: u,
    onOpenChange: d,
    value: m,
    defaultValue: p,
    onValueChange: b,
    dir: y,
    name: x,
    autoComplete: g,
    disabled: S,
    required: _,
    form: T,
    // @ts-expect-error internal render prop used by `Select` to compose its default parts
    internal_do_not_use_render: A
  } = l, E = kd(i), [D, V] = w.useState(null), [L, z] = w.useState(null), [P, q] = w.useState(!1), G = sy(y), [Y, ee] = Us({
    prop: s,
    defaultProp: u ?? !1,
    onChange: d,
    caller: wo
  }), [se, ie] = Us({
    prop: m,
    defaultProp: p,
    onChange: b,
    caller: wo
  }), ae = w.useRef(null), ge = w.useRef(!1), [he, $] = w.useState(null), k = /* @__PURE__ */ ze((F) => {
    $({
      value: F,
      hasConsumerStoppedPropagation: ge.current
    }), ie(F);
  }, "handleUserSelect"), J = w.useRef(se);
  w.useEffect(() => {
    const F = T ? D?.ownerDocument.getElementById(T) : D?.form;
    if (F instanceof HTMLFormElement) {
      const le = /* @__PURE__ */ ze(() => ie(J.current), "reset");
      return F.addEventListener("reset", le), () => F.removeEventListener("reset", le);
    }
  }, [T, D, ie]);
  const I = D ? !!T || !!D.closest("form") : !0, [re, X] = w.useState(/* @__PURE__ */ new Set()), we = yo(), De = Array.from(re).map((F) => F.props.value).join(";"), Xe = w.useCallback((F) => {
    X((le) => new Set(le).add(F));
  }, []), O = w.useCallback((F) => {
    X((le) => {
      const be = new Set(le);
      return be.delete(F), be;
    });
  }, []), Q = {
    required: _,
    trigger: D,
    onTriggerChange: V,
    valueNode: L,
    onValueNodeChange: z,
    valueNodeHasChildren: P,
    onValueNodeHasChildrenChange: q,
    contentId: we,
    value: se,
    onValueChange: ie,
    hasConsumerStoppedPropagationRef: ge,
    userSelection: he,
    onUserSelect: k,
    open: Y,
    onOpenChange: ee,
    dir: G,
    triggerPointerDownPosRef: ae,
    disabled: S,
    name: x,
    autoComplete: g,
    form: T,
    nativeOptions: re,
    nativeSelectKey: De,
    isFormControl: I
  };
  return /* @__PURE__ */ h.jsx(jC, { ...E, children: /* @__PURE__ */ h.jsx(B_, { scope: i, ...Q, children: /* @__PURE__ */ h.jsx(Ps.Provider, { scope: i, children: /* @__PURE__ */ h.jsx(
    V_,
    {
      scope: i,
      onNativeOptionAdd: Xe,
      onNativeOptionRemove: O,
      children: pb(A) ? A(Q) : c
    }
  ) }) }) });
}
ze(ob, "SelectProvider");
var q_ = /* @__PURE__ */ ze((l) => {
  const { __scopeSelect: i, children: c, ...s } = l;
  return /* @__PURE__ */ h.jsx(
    ob,
    {
      __scopeSelect: i,
      ...s,
      internal_do_not_use_render: ({ isFormControl: u }) => /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
        c,
        u ? /* @__PURE__ */ h.jsx(
          f3,
          {
            __scopeSelect: i
          }
        ) : null
      ] })
    }
  );
}, "Select"), G_ = "SelectTrigger", rb = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ ze(function(i, c) {
    const { __scopeSelect: s, disabled: u = !1, ...d } = i, m = kd(s), p = Ga(G_, s), b = p.disabled || u, y = Fe(c, p.onTriggerChange), x = Is(s), g = w.useRef("touch"), [S, _, T] = Hd((E) => {
      const D = x().filter((z) => !z.disabled), V = D.find((z) => z.value === p.value), L = Ld(D, E, V);
      L !== void 0 && p.onUserSelect(L.value);
    }), A = /* @__PURE__ */ ze((E) => {
      b || (p.onOpenChange(!0), T()), E && (p.triggerPointerDownPosRef.current = {
        x: Math.round(E.pageX),
        y: Math.round(E.pageY)
      });
    }, "handleOpen");
    return /* @__PURE__ */ h.jsx(UC, { asChild: !0, ...m, children: /* @__PURE__ */ h.jsx(
      $e.button,
      {
        type: "button",
        role: "combobox",
        "aria-controls": p.open ? p.contentId : void 0,
        "aria-expanded": p.open,
        "aria-required": p.required,
        "aria-autocomplete": "none",
        dir: p.dir,
        "data-state": p.open ? "open" : "closed",
        disabled: b,
        "data-disabled": b ? "" : void 0,
        "data-placeholder": Rr(p.value) ? "" : void 0,
        ...d,
        ref: y,
        onClick: Pe(d.onClick, (E) => {
          E.currentTarget.focus(), g.current !== "mouse" && A(E);
        }),
        onPointerDown: Pe(d.onPointerDown, (E) => {
          g.current = E.pointerType;
          const D = E.target;
          D.hasPointerCapture(E.pointerId) && D.releasePointerCapture(E.pointerId), E.button === 0 && E.ctrlKey === !1 && E.pointerType === "mouse" && (A(E), E.preventDefault());
        }),
        onKeyDown: Pe(d.onKeyDown, (E) => {
          const D = S.current !== "";
          !(E.ctrlKey || E.altKey || E.metaKey) && E.key.length === 1 && (p.hasConsumerStoppedPropagationRef.current = E.isPropagationStopped(), _(E.key)), !(D && E.key === " ") && U_.includes(E.key) && (A(), E.preventDefault());
        })
      }
    ) });
  }, "SelectTrigger")
), X_ = "SelectValue", Q_ = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ ze(function(i, c) {
    const { __scopeSelect: s, className: u, style: d, children: m, placeholder: p = "", ...b } = i, y = Ga(X_, s), { onValueNodeHasChildrenChange: x } = y, g = m !== void 0, S = Fe(c, y.onValueNodeChange);
    tt(() => {
      x(g);
    }, [x, g]);
    const _ = Rr(y.value);
    return /* @__PURE__ */ h.jsx(
      $e.span,
      {
        ...b,
        asChild: _ ? !1 : b.asChild,
        ref: S,
        style: { pointerEvents: "none" },
        children: /* @__PURE__ */ h.jsx(w.Fragment, { children: _ ? p : m }, _ ? "placeholder" : "value")
      }
    );
  }, "SelectValue")
), Z_ = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ ze(function(i, c) {
    const { __scopeSelect: s, children: u, ...d } = i;
    return /* @__PURE__ */ h.jsx($e.span, { "aria-hidden": !0, ...d, ref: c, children: u || "▼" });
  }, "SelectIcon")
), K_ = "SelectPortal", [P_, I_] = xl(K_, {
  forceMount: void 0
}), J_ = /* @__PURE__ */ ze((l) => {
  const { __scopeSelect: i, forceMount: c, ...s } = l;
  return /* @__PURE__ */ h.jsx(P_, { scope: l.__scopeSelect, forceMount: c, children: /* @__PURE__ */ h.jsx(qy, { asChild: !0, ...s }) });
}, "SelectPortal"), vl = "SelectContent", ib = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ ze(function(i, c) {
    const s = I_(vl, i.__scopeSelect), { forceMount: u = s.forceMount, ...d } = i, m = Ga(vl, i.__scopeSelect), [p, b] = w.useState();
    return tt(() => {
      b(new DocumentFragment());
    }, []), /* @__PURE__ */ h.jsx(Zs, { present: u || m.open, children: ({ present: y }) => y ? /* @__PURE__ */ h.jsx(W_, { ...d, ref: c }) : /* @__PURE__ */ h.jsx(F_, { ...d, fragment: p }) });
  }, "SelectContent")
), F_ = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ ze(function(i, c) {
  const { __scopeSelect: s, children: u, fragment: d } = i;
  return d ? Or.createPortal(
    /* @__PURE__ */ h.jsx(sb, { scope: s, children: /* @__PURE__ */ h.jsx(Ps.Slot, { scope: s, children: /* @__PURE__ */ h.jsx("div", { ref: c, children: u }) }) }),
    d
  ) : null;
}, "SelectContentFragment")), pn = 10, [sb, wl] = xl(vl), $_ = /* @__PURE__ */ La("SelectContent.RemoveScroll"), W_ = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ze(function(i, c) {
    const { __scopeSelect: s } = i, {
      position: u = av.ItemAligned,
      onCloseAutoFocus: d,
      onEscapeKeyDown: m,
      onPointerDownOutside: p,
      //
      // PopperContent props
      side: b,
      sideOffset: y,
      align: x,
      alignOffset: g,
      arrowPadding: S,
      collisionBoundary: _,
      collisionPadding: T,
      sticky: A,
      hideWhenDetached: E,
      avoidCollisions: D,
      //
      ...V
    } = i, L = Ga(vl, s), [z, P] = w.useState(null), [q, G] = w.useState(null), Y = Fe(c, P), [ee, se] = w.useState(null), [ie, ae] = w.useState(
      null
    ), ge = Is(s), [he, $] = w.useState(!1), k = w.useRef(!1), J = w.useRef(!1), I = w.useRef(!1);
    w.useEffect(() => {
      if (z) return Fy(z);
    }, [z]), Bs();
    const re = w.useCallback(
      (te) => {
        const [W, ...oe] = ge().map((ke) => ke.ref.current), [ye] = oe.slice(-1), Oe = document.activeElement;
        for (const ke of te)
          if (ke === Oe || (ke?.scrollIntoView({ block: "nearest" }), ke === W && q && (q.scrollTop = 0), ke === ye && q && (q.scrollTop = q.scrollHeight), ke?.focus(), document.activeElement !== Oe)) return;
      },
      [ge, q]
    ), X = w.useCallback(
      () => re([ee, z]),
      [re, ee, z]
    );
    w.useEffect(() => {
      he && X();
    }, [he, X]);
    const { onOpenChange: we, triggerPointerDownPosRef: De } = L;
    w.useEffect(() => {
      if (z) {
        let te = { x: 0, y: 0 };
        const W = /* @__PURE__ */ ze((ye) => {
          te = {
            x: Math.abs(Math.round(ye.pageX) - (De.current?.x ?? 0)),
            y: Math.abs(Math.round(ye.pageY) - (De.current?.y ?? 0))
          };
        }, "handlePointerMove"), oe = /* @__PURE__ */ ze((ye) => {
          te.x <= 10 && te.y <= 10 ? ye.preventDefault() : ye.composedPath().includes(z) || we(!1), document.removeEventListener("pointermove", W), De.current = null;
        }, "handlePointerUp");
        return De.current !== null && (document.addEventListener("pointermove", W), document.addEventListener("pointerup", oe, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", W), document.removeEventListener("pointerup", oe, { capture: !0 });
        };
      }
    }, [z, we, De]), w.useEffect(() => {
      const te = /* @__PURE__ */ ze(() => we(!1), "close");
      return window.addEventListener("blur", te), window.addEventListener("resize", te), () => {
        window.removeEventListener("blur", te), window.removeEventListener("resize", te);
      };
    }, [we]);
    const [Xe, O] = Hd((te) => {
      const W = ge().filter((Oe) => !Oe.disabled), oe = W.find((Oe) => Oe.ref.current === document.activeElement), ye = Ld(W, te, oe);
      ye && setTimeout(() => ye.ref.current?.focus());
    }), Q = w.useCallback(
      (te, W, oe) => {
        const ye = !J.current;
        ye && (J.current = !0);
        const Oe = !k.current && !oe;
        L.value !== void 0 && L.value === W || Oe ? (se(te), Oe && (k.current = !0)) : ye && se(te);
      },
      [L.value]
    ), F = w.useCallback(() => z?.focus(), [z]), le = w.useCallback(
      (te, W, oe) => {
        if (!te) return;
        const ye = !I.current;
        ye && (I.current = !0);
        const Oe = !k.current && !oe;
        (L.value !== void 0 && L.value === W || Oe || ye) && ae(te);
      },
      [L.value]
    ), be = u === av.Popper ? lv : e3, me = be === lv ? {
      side: b,
      sideOffset: y,
      align: x,
      alignOffset: g,
      arrowPadding: S,
      collisionBoundary: _,
      collisionPadding: T,
      sticky: A,
      hideWhenDetached: E,
      avoidCollisions: D
    } : {};
    return /* @__PURE__ */ h.jsx(
      sb,
      {
        scope: s,
        content: z,
        viewport: q,
        onViewportChange: G,
        itemRefCallback: Q,
        selectedItem: ee,
        onItemLeave: F,
        itemTextRefCallback: le,
        focusSelectedItem: X,
        selectedItemText: ie,
        position: u,
        isPositioned: he,
        searchRef: Xe,
        children: /* @__PURE__ */ h.jsx(jd, { as: $_, allowPinchZoom: !0, children: /* @__PURE__ */ h.jsx(
          hy,
          {
            asChild: !0,
            trapped: L.open,
            onMountAutoFocus: (te) => {
              te.preventDefault();
            },
            onUnmountAutoFocus: Pe(d, (te) => {
              L.trigger?.focus({ preventScroll: !0 }), te.preventDefault();
            }),
            children: /* @__PURE__ */ h.jsx(
              uy,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: m,
                onPointerDownOutside: p,
                onFocusOutside: (te) => te.preventDefault(),
                onDismiss: () => L.onOpenChange(!1),
                children: /* @__PURE__ */ h.jsx(
                  be,
                  {
                    role: "listbox",
                    id: L.contentId,
                    "data-state": L.open ? "open" : "closed",
                    dir: L.dir,
                    onContextMenu: (te) => te.preventDefault(),
                    ...V,
                    ...me,
                    onPlaced: () => $(!0),
                    ref: Y,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...V.style
                    },
                    onKeyDown: Pe(V.onKeyDown, (te) => {
                      const W = te.ctrlKey || te.altKey || te.metaKey;
                      if (te.key === "Tab" && te.preventDefault(), !W && te.key.length === 1 && O(te.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(te.key)) {
                        let ye = ge().filter((Oe) => !Oe.disabled).map((Oe) => Oe.ref.current);
                        if (["ArrowUp", "End"].includes(te.key) && (ye = ye.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(te.key)) {
                          const Oe = te.target, ke = ye.indexOf(Oe);
                          ye = ye.slice(ke + 1);
                        }
                        setTimeout(() => re(ye)), te.preventDefault();
                      }
                    })
                  }
                )
              }
            )
          }
        ) })
      }
    );
  }, "SelectContentImpl")
), e3 = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ ze(function(i, c) {
  const { __scopeSelect: s, onPlaced: u, ...d } = i, m = Ga(vl, s), p = wl(vl, s), [b, y] = w.useState(null), [x, g] = w.useState(null), S = Fe(c, g), _ = Is(s), T = w.useRef(!1), A = w.useRef(!0), { viewport: E, selectedItem: D, selectedItemText: V, focusSelectedItem: L } = p, z = w.useCallback(() => {
    if (m.trigger && m.valueNode && b && x && E && D && V) {
      const Y = m.trigger.getBoundingClientRect(), ee = x.getBoundingClientRect(), se = m.valueNode.getBoundingClientRect(), ie = V.getBoundingClientRect();
      if (m.dir !== k_.RTL) {
        const oe = ie.left - ee.left, ye = se.left - oe, Oe = Y.left - ye, ke = Y.width + Oe, Dt = Math.max(ke, ee.width), nt = window.innerWidth - pn, He = Wf(ye, [
          pn,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(pn, nt - Dt)
        ]);
        b.style.minWidth = ke + "px", b.style.left = He + "px";
      } else {
        const oe = ee.right - ie.right, ye = window.innerWidth - se.right - oe, Oe = window.innerWidth - Y.right - ye, ke = Y.width + Oe, Dt = Math.max(ke, ee.width), nt = window.innerWidth - pn, He = Wf(ye, [
          pn,
          Math.max(pn, nt - Dt)
        ]);
        b.style.minWidth = ke + "px", b.style.right = He + "px";
      }
      const ae = _(), ge = window.innerHeight - pn * 2, he = E.scrollHeight, $ = window.getComputedStyle(x), k = parseInt($.borderTopWidth, 10), J = parseInt($.paddingTop, 10), I = parseInt($.borderBottomWidth, 10), re = parseInt($.paddingBottom, 10), X = k + J + he + re + I, we = Math.min(D.offsetHeight * 5, X), De = window.getComputedStyle(E), Xe = parseInt(De.paddingTop, 10), O = parseInt(De.paddingBottom, 10), Q = Y.top + Y.height / 2 - pn, F = ge - Q, le = D.offsetHeight / 2, be = D.offsetTop + le, me = k + J + be, te = X - me;
      if (me <= Q) {
        const oe = ae.length > 0 && D === ae[ae.length - 1].ref.current;
        b.style.bottom = "0px";
        const ye = x.clientHeight - E.offsetTop - E.offsetHeight, Oe = Math.max(
          F,
          le + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (oe ? O : 0) + ye + I
        ), ke = me + Oe;
        b.style.height = ke + "px";
      } else {
        const oe = ae.length > 0 && D === ae[0].ref.current;
        b.style.top = "0px";
        const Oe = Math.max(
          Q,
          k + E.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (oe ? Xe : 0) + le
        ) + te;
        b.style.height = Oe + "px", E.scrollTop = me - Q + E.offsetTop;
      }
      b.style.margin = `${pn}px 0`, b.style.minHeight = we + "px", b.style.maxHeight = ge + "px", u?.(), requestAnimationFrame(() => T.current = !0);
    }
  }, [
    _,
    m.trigger,
    m.valueNode,
    b,
    x,
    E,
    D,
    V,
    m.dir,
    u
  ]);
  tt(() => z(), [z]);
  const [P, q] = w.useState();
  tt(() => {
    x && q(window.getComputedStyle(x).zIndex);
  }, [x]);
  const G = w.useCallback(
    (Y) => {
      Y && A.current === !0 && (z(), L?.(), A.current = !1);
    },
    [z, L]
  );
  return /* @__PURE__ */ h.jsx(
    t3,
    {
      scope: s,
      contentWrapper: b,
      shouldExpandOnScrollRef: T,
      onScrollButtonChange: G,
      children: /* @__PURE__ */ h.jsx(
        "div",
        {
          ref: y,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: P
          },
          children: /* @__PURE__ */ h.jsx(
            $e.div,
            {
              ...d,
              ref: S,
              style: {
                // When we get the height of the content, it includes borders. If we were to set
                // the height without having `boxSizing: 'border-box'` it would be too big.
                boxSizing: "border-box",
                // We need to ensure the content doesn't get taller than the wrapper
                maxHeight: "100%",
                ...d.style
              }
            }
          )
        }
      )
    }
  );
}, "SelectItemAlignedPosition")), lv = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ ze(function(i, c) {
  const {
    __scopeSelect: s,
    align: u = "start",
    collisionPadding: d = pn,
    ...m
  } = i, p = kd(s);
  return /* @__PURE__ */ h.jsx(
    LC,
    {
      ...p,
      ...m,
      ref: c,
      align: u,
      collisionPadding: d,
      style: {
        // Ensure border-box for floating-ui calculations
        boxSizing: "border-box",
        ...m.style,
        "--radix-select-content-transform-origin": "var(--radix-popper-transform-origin)",
        "--radix-select-content-available-width": "var(--radix-popper-available-width)",
        "--radix-select-content-available-height": "var(--radix-popper-available-height)",
        "--radix-select-trigger-width": "var(--radix-popper-anchor-width)",
        "--radix-select-trigger-height": "var(--radix-popper-anchor-height)"
      }
    }
  );
}, "SelectPopperPosition")), [t3, Ud] = xl(vl, {}), ov = "SelectViewport", n3 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ ze(function(i, c) {
    const { __scopeSelect: s, nonce: u, ...d } = i, m = wl(ov, s), p = Ud(ov, s), b = Fe(c, m.onViewportChange), y = w.useRef(0);
    return /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
      /* @__PURE__ */ h.jsx(
        "style",
        {
          dangerouslySetInnerHTML: {
            __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"
          },
          nonce: u
        }
      ),
      /* @__PURE__ */ h.jsx(Ps.Slot, { scope: s, children: /* @__PURE__ */ h.jsx(
        $e.div,
        {
          "data-radix-select-viewport": "",
          role: "presentation",
          ...d,
          ref: b,
          style: {
            // we use position: 'relative' here on the `viewport` so that when we call
            // `selectedItem.offsetTop` in calculations, the offset is relative to the viewport
            // (independent of the scrollUpButton).
            position: "relative",
            flex: 1,
            // Viewport should only be scrollable in the vertical direction.
            // This won't work in vertical writing modes, so we'll need to
            // revisit this if/when that is supported
            // https://developer.chrome.com/blog/vertical-form-controls
            overflow: "hidden auto",
            ...d.style
          },
          onScroll: Pe(d.onScroll, (x) => {
            const g = x.currentTarget, { contentWrapper: S, shouldExpandOnScrollRef: _ } = p;
            if (_?.current && S) {
              const T = Math.abs(y.current - g.scrollTop);
              if (T > 0) {
                const A = window.innerHeight - pn * 2, E = parseFloat(S.style.minHeight), D = parseFloat(S.style.height), V = Math.max(E, D);
                if (V < A) {
                  const L = V + T, z = Math.min(A, L), P = L - z;
                  S.style.height = z + "px", S.style.bottom === "0px" && (g.scrollTop = P > 0 ? P : 0, S.style.justifyContent = "flex-end");
                }
              }
            }
            y.current = g.scrollTop;
          })
        }
      ) })
    ] });
  }, "SelectViewport")
), a3 = "SelectGroup", [U3, l3] = xl(a3), o3 = "SelectLabel", cb = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ ze(function(i, c) {
    const { __scopeSelect: s, ...u } = i, d = l3(o3, s);
    return /* @__PURE__ */ h.jsx($e.div, { id: d.id, ...u, ref: c });
  }, "SelectLabel")
), ud = "SelectItem", [r3, ub] = xl(ud), fb = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ ze(function(i, c) {
    const {
      __scopeSelect: s,
      value: u,
      disabled: d = !1,
      textValue: m,
      ...p
    } = i, b = Ga(ud, s), y = wl(ud, s), x = b.value === u, [g, S] = w.useState(m ?? ""), [_, T] = w.useState(!1), A = Dn(
      (z) => y.itemRefCallback?.(z, u, d)
    ), E = Fe(c, A), D = yo(), V = w.useRef("touch");
    function L(z) {
      b.hasConsumerStoppedPropagationRef.current = z.isPropagationStopped(), b.onUserSelect(u), b.onOpenChange(!1);
    }
    return ze(L, "handleSelect"), /* @__PURE__ */ h.jsx(
      r3,
      {
        scope: s,
        value: u,
        disabled: d,
        textId: D,
        isSelected: x,
        onItemTextChange: w.useCallback((z) => {
          S((P) => P || (z?.textContent ?? "").trim());
        }, []),
        children: /* @__PURE__ */ h.jsx(
          Ps.ItemSlot,
          {
            scope: s,
            value: u,
            disabled: d,
            textValue: g,
            children: /* @__PURE__ */ h.jsx(
              $e.div,
              {
                role: "option",
                "aria-labelledby": D,
                "data-highlighted": _ ? "" : void 0,
                "aria-selected": x && _,
                "data-state": x ? "checked" : "unchecked",
                "aria-disabled": d || void 0,
                "data-disabled": d ? "" : void 0,
                tabIndex: d ? void 0 : -1,
                ...p,
                ref: E,
                onFocus: Pe(p.onFocus, () => T(!0)),
                onBlur: Pe(p.onBlur, () => T(!1)),
                onClick: Pe(p.onClick, (z) => {
                  d || V.current !== "mouse" && L(z);
                }),
                onPointerUp: Pe(p.onPointerUp, (z) => {
                  d || V.current === "mouse" && L(z);
                }),
                onPointerDown: Pe(p.onPointerDown, (z) => {
                  V.current = z.pointerType;
                }),
                onPointerMove: Pe(p.onPointerMove, (z) => {
                  V.current = z.pointerType, d ? y.onItemLeave?.() : V.current === "mouse" && z.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: Pe(p.onPointerLeave, (z) => {
                  z.currentTarget === document.activeElement && y.onItemLeave?.();
                }),
                onKeyDown: Pe(p.onKeyDown, (z) => {
                  d || z.target !== z.currentTarget || y.searchRef?.current !== "" && z.key === " " || (H_.includes(z.key) && L(z), z.key === " " && z.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }, "SelectItem")
), vs = "SelectItemText", i3 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ ze(function(i, c) {
    const { __scopeSelect: s, className: u, style: d, ...m } = i, p = Ga(vs, s), b = wl(vs, s), y = ub(vs, s), x = Y_(vs, s), [g, S] = w.useState(null), _ = Dn(
      (L) => b.itemTextRefCallback?.(L, y.value, y.disabled)
    ), T = Fe(
      c,
      S,
      y.onItemTextChange,
      _
    ), A = g?.textContent, E = w.useMemo(
      () => /* @__PURE__ */ h.jsx("option", { value: y.value, disabled: y.disabled, children: A }, y.value),
      [y.disabled, y.value, A]
    ), { onNativeOptionAdd: D, onNativeOptionRemove: V } = x;
    return tt(() => (D(E), () => V(E)), [D, V, E]), /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
      /* @__PURE__ */ h.jsx($e.span, { id: y.textId, ...m, ref: T }),
      y.isSelected && p.valueNode && !p.valueNodeHasChildren && !Rr(p.value) ? Or.createPortal(m.children, p.valueNode) : null
    ] });
  }, "SelectItemText")
), s3 = "SelectItemIndicator", c3 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ze(function(i, c) {
    const { __scopeSelect: s, ...u } = i;
    return ub(s3, s).isSelected ? /* @__PURE__ */ h.jsx($e.span, { "aria-hidden": !0, ...u, ref: c }) : null;
  }, "SelectItemIndicator")
), rv = "SelectScrollUpButton", db = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ ze(function(i, c) {
  const s = wl(rv, i.__scopeSelect), u = Ud(rv, i.__scopeSelect), [d, m] = w.useState(!1), p = Fe(c, u.onScrollButtonChange);
  return tt(() => {
    if (s.viewport && s.isPositioned) {
      let b = function() {
        const x = y.scrollTop > 0;
        m(x);
      };
      ze(b, "handleScroll");
      const y = s.viewport;
      return b(), y.addEventListener("scroll", b), () => y.removeEventListener("scroll", b);
    }
  }, [s.viewport, s.isPositioned]), d ? /* @__PURE__ */ h.jsx(
    hb,
    {
      ...i,
      ref: p,
      onAutoScroll: () => {
        const { viewport: b, selectedItem: y } = s;
        b && y && (b.scrollTop = b.scrollTop - y.offsetHeight);
      }
    }
  ) : null;
}, "SelectScrollUpButton")), iv = "SelectScrollDownButton", mb = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ ze(function(i, c) {
  const s = wl(iv, i.__scopeSelect), u = Ud(iv, i.__scopeSelect), [d, m] = w.useState(!1), p = Fe(c, u.onScrollButtonChange);
  return tt(() => {
    if (s.viewport && s.isPositioned) {
      let b = function() {
        const x = y.scrollHeight - y.clientHeight, g = Math.ceil(y.scrollTop) < x;
        m(g);
      };
      ze(b, "handleScroll");
      const y = s.viewport;
      return b(), y.addEventListener("scroll", b), () => y.removeEventListener("scroll", b);
    }
  }, [s.viewport, s.isPositioned]), d ? /* @__PURE__ */ h.jsx(
    hb,
    {
      ...i,
      ref: p,
      onAutoScroll: () => {
        const { viewport: b, selectedItem: y } = s;
        b && y && (b.scrollTop = b.scrollTop + y.offsetHeight);
      }
    }
  ) : null;
}, "SelectScrollDownButton")), hb = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ ze(function(i, c) {
  const { __scopeSelect: s, onAutoScroll: u, ...d } = i, m = wl("SelectScrollButton", s), p = w.useRef(null), b = Is(s), y = w.useCallback(() => {
    p.current !== null && (window.clearInterval(p.current), p.current = null);
  }, []);
  return w.useEffect(() => () => y(), [y]), tt(() => {
    b().find((g) => g.ref.current === document.activeElement)?.ref.current?.scrollIntoView({ block: "nearest" });
  }, [b]), /* @__PURE__ */ h.jsx(
    $e.div,
    {
      "aria-hidden": !0,
      ...d,
      ref: c,
      style: { flexShrink: 0, ...d.style },
      onPointerDown: Pe(d.onPointerDown, () => {
        p.current === null && (p.current = window.setInterval(u, 50));
      }),
      onPointerMove: Pe(d.onPointerMove, () => {
        m.onItemLeave?.(), p.current === null && (p.current = window.setInterval(u, 50));
      }),
      onPointerLeave: Pe(d.onPointerLeave, () => {
        y();
      })
    }
  );
}, "SelectScrollButtonImpl")), gb = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ze(function(i, c) {
    const { __scopeSelect: s, ...u } = i;
    return /* @__PURE__ */ h.jsx($e.div, { "aria-hidden": !0, ...u, ref: c });
  }, "SelectSeparator")
), u3 = "SelectBubbleInput", f3 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ze(function({ __scopeSelect: i, ...c }, s) {
    const u = Ga(u3, i), { value: d, onValueChange: m, required: p, disabled: b, name: y, autoComplete: x, form: g, userSelection: S } = u, { nativeOptions: _, nativeSelectKey: T } = u, A = w.useRef(null), E = Fe(s, A), D = d ?? "", V = w.useRef(D), L = w.useRef(S), z = w.useRef(!1), P = Array.from(_).some(
      (q) => (q.props.value ?? "") === ""
    );
    return w.useEffect(() => {
      const q = A.current;
      if (!q) return;
      const G = window.HTMLSelectElement.prototype, ee = Object.getOwnPropertyDescriptor(
        G,
        "value"
      ).set, se = S !== null && S !== L.current;
      L.current = S;
      const ie = V.current !== D;
      V.current = D;
      const ae = se && ie;
      if (se && !ie && S.value !== D && !S.hasConsumerStoppedPropagation && ee) {
        z.current = !0;
        try {
          ee.call(q, S.value), q.dispatchEvent(new Event("change", { bubbles: !0 }));
        } finally {
          z.current = !1, ee.call(q, D);
        }
        return;
      }
      const ge = ae && !S.hasConsumerStoppedPropagation;
      if (ie && ee) {
        const he = new Event("change", { bubbles: ge });
        ee.call(q, D), q.dispatchEvent(he);
      }
    }, [D, S]), /* @__PURE__ */ h.jsxs(
      $e.select,
      {
        "aria-hidden": !0,
        required: p,
        tabIndex: -1,
        name: y,
        autoComplete: x,
        disabled: b,
        form: g,
        onChange: (q) => {
          z.current || m(q.target.value);
        },
        ...c,
        style: { ...PC, ...c.style },
        ref: E,
        defaultValue: D,
        children: [
          Rr(d) && !P ? /* @__PURE__ */ h.jsx("option", { value: "" }) : null,
          Array.from(_)
        ]
      },
      T
    );
  }, "SelectBubbleInput")
);
function pb(l) {
  return typeof l == "function";
}
ze(pb, "isFunction");
function Rr(l) {
  return l === "" || l === void 0;
}
ze(Rr, "shouldShowPlaceholder");
function Hd(l) {
  const i = Dn(l), c = w.useRef(""), s = w.useRef(0), u = w.useCallback(
    (m) => {
      const p = c.current + m;
      i(p);
      function b(y) {
        c.current = y, window.clearTimeout(s.current), y !== "" && (s.current = window.setTimeout(() => b(""), 1e3));
      }
      ze(b, "updateSearch"), b(p);
    },
    [i]
  ), d = w.useCallback(() => {
    c.current = "", window.clearTimeout(s.current);
  }, []);
  return w.useEffect(() => () => window.clearTimeout(s.current), []), [c, u, d];
}
ze(Hd, "useTypeaheadSearch");
function Ld(l, i, c) {
  const u = i.length > 1 && Array.from(i).every((y) => y === i[0]) ? i[0] : i, d = c ? l.indexOf(c) : -1;
  let m = vb(l, Math.max(d, 0));
  u.length === 1 && (m = m.filter((y) => y !== c));
  const b = m.find(
    (y) => y.textValue.toLowerCase().startsWith(u.toLowerCase())
  );
  return b !== c ? b : void 0;
}
ze(Ld, "findNextItem");
function vb(l, i) {
  return l.map((c, s) => l[(i + s) % l.length]);
}
ze(vb, "wrapArray");
const sv = q_, cv = Q_, fd = w.forwardRef(({ className: l, children: i, ...c }, s) => /* @__PURE__ */ h.jsxs(
  rb,
  {
    ref: s,
    className: _t(
      "flex h-9 w-full items-center justify-between rounded-md border border-slate-700 bg-slate-900/90 px-3 py-2 text-sm text-foreground shadow-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-sky-500 disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1",
      l
    ),
    ...c,
    children: [
      i,
      /* @__PURE__ */ h.jsx(Z_, { asChild: !0, children: /* @__PURE__ */ h.jsx(Hs, { className: "h-4 w-4 opacity-50 ml-2 shrink-0" }) })
    ]
  }
));
fd.displayName = rb.displayName;
const yb = w.forwardRef(({ className: l, ...i }, c) => /* @__PURE__ */ h.jsx(
  db,
  {
    ref: c,
    className: _t(
      "flex cursor-default items-center justify-center py-1 text-muted-foreground",
      l
    ),
    ...i,
    children: /* @__PURE__ */ h.jsx(gv, { className: "h-4 w-4" })
  }
));
yb.displayName = db.displayName;
const bb = w.forwardRef(({ className: l, ...i }, c) => /* @__PURE__ */ h.jsx(
  mb,
  {
    ref: c,
    className: _t(
      "flex cursor-default items-center justify-center py-1 text-muted-foreground",
      l
    ),
    ...i,
    children: /* @__PURE__ */ h.jsx(Hs, { className: "h-4 w-4" })
  }
));
bb.displayName = mb.displayName;
const dd = w.forwardRef(({ className: l, children: i, position: c = "popper", ...s }, u) => {
  const d = dv();
  return /* @__PURE__ */ h.jsx(J_, { container: d, children: /* @__PURE__ */ h.jsxs(
    ib,
    {
      ref: u,
      className: _t(
        "relative z-50 max-h-96 min-w-[8rem] overflow-hidden rounded-md border border-slate-700 bg-slate-900 text-foreground shadow-xl data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        c === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
        l
      ),
      position: c,
      ...s,
      children: [
        /* @__PURE__ */ h.jsx(yb, {}),
        /* @__PURE__ */ h.jsx(
          n3,
          {
            className: _t(
              "p-1",
              c === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"
            ),
            children: i
          }
        ),
        /* @__PURE__ */ h.jsx(bb, {})
      ]
    }
  ) });
});
dd.displayName = ib.displayName;
const d3 = w.forwardRef(({ className: l, ...i }, c) => /* @__PURE__ */ h.jsx(
  cb,
  {
    ref: c,
    className: _t("px-2 py-1.5 text-xs font-semibold text-muted-foreground", l),
    ...i
  }
));
d3.displayName = cb.displayName;
const md = w.forwardRef(({ className: l, children: i, ...c }, s) => /* @__PURE__ */ h.jsxs(
  fb,
  {
    ref: s,
    className: _t(
      "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none focus:bg-slate-800 focus:text-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      l
    ),
    ...c,
    children: [
      /* @__PURE__ */ h.jsx("span", { className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ h.jsx(c3, { children: /* @__PURE__ */ h.jsx(As, { className: "h-4 w-4 text-sky-400" }) }) }),
      /* @__PURE__ */ h.jsx(i3, { children: i })
    ]
  }
));
md.displayName = fb.displayName;
const m3 = w.forwardRef(({ className: l, ...i }, c) => /* @__PURE__ */ h.jsx(
  gb,
  {
    ref: c,
    className: _t("-mx-1 my-1 h-px bg-slate-800", l),
    ...i
  }
));
m3.displayName = gb.displayName;
const xb = ({
  currentBrand: l,
  currentVersion: i,
  latestVersion: c,
  availableBrands: s,
  availableVersions: u,
  isOnline: d,
  isFlashing: m,
  progress: p,
  statusMessage: b,
  selectedBrand: y,
  selectedVersion: x,
  isSubmitting: g,
  errorMessage: S,
  onBrandChange: _,
  onVersionChange: T,
  onFlash: A,
  buttonLabel: E,
  compact: D = !1
}) => {
  const V = y.toLowerCase() === l.toLowerCase() && x.toLowerCase() === i.toLowerCase(), L = s.length > 0 ? s : [l], z = u.length > 0 ? u : [i];
  return /* @__PURE__ */ h.jsxs("div", { className: "space-y-3 font-sans", children: [
    !D && /* @__PURE__ */ h.jsxs("div", { className: "text-xs font-semibold text-slate-400 flex items-center gap-1.5 mb-1", children: [
      /* @__PURE__ */ h.jsx(Ls, { className: "h-3.5 w-3.5 text-sky-400" }),
      /* @__PURE__ */ h.jsx("span", { children: "Firmware Lifecycle & Differential Flashing" })
    ] }),
    /* @__PURE__ */ h.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5", children: [
      /* @__PURE__ */ h.jsxs("div", { children: [
        /* @__PURE__ */ h.jsx("label", { className: "text-[11px] font-medium text-muted-foreground mb-1 block", children: "HVAC Protocol Engine" }),
        /* @__PURE__ */ h.jsxs(
          sv,
          {
            value: y,
            disabled: m || g,
            onValueChange: _,
            children: [
              /* @__PURE__ */ h.jsx(fd, { children: /* @__PURE__ */ h.jsx(cv, { placeholder: "Select HVAC brand" }) }),
              /* @__PURE__ */ h.jsx(dd, { children: L.map((P) => /* @__PURE__ */ h.jsx(md, { value: P, children: U2(P) }, P)) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ h.jsxs("div", { children: [
        /* @__PURE__ */ h.jsx("label", { className: "text-[11px] font-medium text-muted-foreground mb-1 block", children: "Target Release" }),
        /* @__PURE__ */ h.jsxs(
          sv,
          {
            value: x,
            disabled: m || g,
            onValueChange: T,
            children: [
              /* @__PURE__ */ h.jsx(fd, { children: /* @__PURE__ */ h.jsx(cv, { placeholder: "Select release" }) }),
              /* @__PURE__ */ h.jsx(dd, { children: z.map((P) => /* @__PURE__ */ h.jsxs(md, { value: P, children: [
                P,
                " ",
                P === c ? "(Latest)" : ""
              ] }, P)) })
            ]
          }
        )
      ] })
    ] }),
    m ? /* @__PURE__ */ h.jsxs("div", { className: "rounded-lg bg-slate-950/80 border border-sky-500/30 p-3 space-y-2", children: [
      /* @__PURE__ */ h.jsxs("div", { className: "flex items-center justify-between text-xs font-medium text-sky-300", children: [
        /* @__PURE__ */ h.jsxs("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ h.jsx("span", { className: "h-2 w-2 rounded-full bg-sky-400 animate-ping" }),
          b || `Flashing target partition (${p}%)...`
        ] }),
        /* @__PURE__ */ h.jsxs("span", { className: "font-mono", children: [
          p,
          "%"
        ] })
      ] }),
      /* @__PURE__ */ h.jsx($v, { value: p })
    ] }) : /* @__PURE__ */ h.jsxs(
      zt,
      {
        variant: "flash",
        size: "default",
        className: "w-full flex items-center justify-center gap-2",
        disabled: !d || V || g,
        onClick: A,
        children: [
          /* @__PURE__ */ h.jsx(uS, { className: "h-4 w-4" }),
          d ? V ? "Target Protocol Engine Already Active" : E || "Flash Engine via LAN (Port 3232)" : "Device Offline (Port 3232 Unreachable)"
        ]
      }
    ),
    S && /* @__PURE__ */ h.jsxs("div", { className: "rounded-md border border-rose-500/30 bg-rose-500/10 p-2.5 text-xs text-rose-300 flex items-center gap-2", children: [
      /* @__PURE__ */ h.jsx(lS, { className: "h-4 w-4 shrink-0 text-rose-400" }),
      /* @__PURE__ */ h.jsx("span", { children: S })
    ] })
  ] });
}, h3 = ({ node: l }) => {
  const i = Rt((z) => z.hass), c = l.diagnostics || {}, s = Object.values(c), u = (z) => {
    const P = s.find(z);
    if (!P) return;
    const q = i?.states?.[P.entity_id];
    return q && q.state !== "unavailable" && q.state !== "unknown" ? { ...P, state: q.state } : P;
  }, d = u((z) => z.entity_id.includes("supply_voltage") || z.entity_id.includes("voltage")), m = u((z) => z.entity_id.includes("power_supply_fault")), p = u((z) => z.entity_id.includes("power_health")), b = u((z) => z.entity_id.includes("bus_cable_disconnected") || z.entity_id.includes("silent")), y = u((z) => z.entity_id.includes("bus_polarity")), x = u((z) => z.entity_id.includes("reset_reason")), g = u((z) => z.entity_id.includes("boot_count")), S = u((z) => z.entity_id.includes("bus_protocol_port")), _ = u((z) => z.entity_id.includes("wifi_signal") || z.entity_id.includes("wifi")), T = u((z) => z.entity_id.includes("uptime")), A = u((z) => z.entity_id.includes("outdoor_temperature")), E = u((z) => z.entity_id.includes("compressor_frequency")), D = m?.state === "on", V = b?.state === "on", L = y?.state === "on";
  return /* @__PURE__ */ h.jsxs("div", { className: "space-y-4", children: [
    (D || V || L) && /* @__PURE__ */ h.jsxs("div", { className: "p-3 rounded-lg border border-rose-500/30 bg-rose-500/10 text-rose-300 text-xs flex flex-wrap gap-4 items-center", children: [
      /* @__PURE__ */ h.jsxs("div", { className: "flex items-center gap-1.5 font-semibold text-rose-400", children: [
        /* @__PURE__ */ h.jsx(yv, { className: "h-4 w-4" }),
        /* @__PURE__ */ h.jsx("span", { children: "Hardware Diagnostics Alert:" })
      ] }),
      D && /* @__PURE__ */ h.jsx("span", { children: "• 24VAC / 3V3 Rail Power Fault Detected" }),
      V && /* @__PURE__ */ h.jsx("span", { children: "• HVAC Comm Cable Disconnected or Silent" }),
      L && /* @__PURE__ */ h.jsx("span", { children: "• HVAC UART Bus Polarity Reversed" })
    ] }),
    /* @__PURE__ */ h.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5 text-xs", children: [
      /* @__PURE__ */ h.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ h.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ h.jsx(Cp, { className: "h-3 w-3 text-sky-400" }),
          " LAN Socket"
        ] }),
        /* @__PURE__ */ h.jsxs("span", { className: "font-mono text-slate-200 font-semibold text-xs mt-1 block truncate", children: [
          l.host,
          ":",
          l.ota_port
        ] })
      ] }),
      /* @__PURE__ */ h.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ h.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ h.jsx(vv, { className: "h-3 w-3 text-sky-400" }),
          " Boot Slot"
        ] }),
        /* @__PURE__ */ h.jsxs("span", { className: "font-mono text-sky-400 font-semibold text-xs mt-1 block", children: [
          l.active_slot,
          " ",
          /* @__PURE__ */ h.jsx("span", { className: "text-[10px] text-slate-400 font-normal", children: "(Ping-Pong)" })
        ] })
      ] }),
      /* @__PURE__ */ h.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ h.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ h.jsx(bv, { className: `h-3 w-3 ${D ? "text-rose-400" : "text-emerald-400"}` }),
          " 3V3 Rail Voltage"
        ] }),
        /* @__PURE__ */ h.jsxs("span", { className: "font-mono text-slate-200 font-semibold text-xs mt-1 flex items-center gap-1.5", children: [
          d ? `${d.state} ${d.unit || "V"}` : "3.31 V (Nominal)",
          /* @__PURE__ */ h.jsx("span", { className: `text-[10px] px-1 py-0.2 rounded font-sans font-medium ${D ? "bg-rose-500/20 text-rose-300" : "bg-emerald-500/10 text-emerald-400"}`, children: p?.state || (D ? "Fault" : "Nominal") })
        ] })
      ] }),
      /* @__PURE__ */ h.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ h.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ h.jsx(Ww, { className: `h-3 w-3 ${V ? "text-rose-400" : "text-emerald-400"}` }),
          " HVAC Bus Cable"
        ] }),
        /* @__PURE__ */ h.jsx("span", { className: "text-slate-200 font-semibold text-xs mt-1 flex items-center gap-1", children: V ? /* @__PURE__ */ h.jsx("span", { className: "text-rose-400", children: "Disconnected" }) : L ? /* @__PURE__ */ h.jsx("span", { className: "text-amber-400", children: "Polarity Inverted" }) : /* @__PURE__ */ h.jsxs("span", { className: "text-emerald-400 flex items-center gap-1", children: [
          /* @__PURE__ */ h.jsx(Pf, { className: "h-3 w-3" }),
          S?.state ? `Active (${S.state})` : "Active / Verified"
        ] }) })
      ] }),
      /* @__PURE__ */ h.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ h.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ h.jsx(US, { className: "h-3 w-3 text-slate-400" }),
          " Wi-Fi RSSI"
        ] }),
        /* @__PURE__ */ h.jsx("span", { className: "font-mono text-slate-200 font-semibold text-xs mt-1 block", children: _ ? `${_.state} ${_.unit || "dBm"}` : "-58 dBm" })
      ] }),
      /* @__PURE__ */ h.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ h.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ h.jsx(sS, { className: "h-3 w-3 text-slate-400" }),
          " Uptime"
        ] }),
        /* @__PURE__ */ h.jsx("span", { className: "text-slate-200 font-semibold text-xs mt-1 block truncate", children: T ? k2(T.state) : "Active" })
      ] }),
      x && /* @__PURE__ */ h.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ h.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ h.jsx(vd, { className: "h-3 w-3 text-slate-400" }),
          " Reset Reason"
        ] }),
        /* @__PURE__ */ h.jsx("span", { className: "text-slate-300 font-semibold text-xs mt-1 block truncate", children: x.state })
      ] }),
      g && /* @__PURE__ */ h.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ h.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ h.jsx(pd, { className: "h-3 w-3 text-slate-400" }),
          " Boot Counter"
        ] }),
        /* @__PURE__ */ h.jsxs("span", { className: "font-mono text-slate-300 font-semibold text-xs mt-1 block", children: [
          "#",
          g.state
        ] })
      ] }),
      A && /* @__PURE__ */ h.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ h.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ h.jsx(MS, { className: "h-3 w-3 text-sky-400" }),
          " Outdoor Temp"
        ] }),
        /* @__PURE__ */ h.jsxs("span", { className: "font-mono text-slate-200 font-semibold text-xs mt-1 block", children: [
          A.state,
          " ",
          A.unit || "°C"
        ] })
      ] }),
      E && /* @__PURE__ */ h.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ h.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ h.jsx(hS, { className: "h-3 w-3 text-amber-400" }),
          " Compressor"
        ] }),
        /* @__PURE__ */ h.jsxs("span", { className: "font-mono text-slate-200 font-semibold text-xs mt-1 block", children: [
          E.state,
          " ",
          E.unit || "Hz"
        ] })
      ] }),
      /* @__PURE__ */ h.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ h.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ h.jsx(Pf, { className: "h-3 w-3 text-emerald-400" }),
          " Factory Calibration"
        ] }),
        /* @__PURE__ */ h.jsx("span", { className: "font-mono text-emerald-400 font-semibold text-xs mt-1 block truncate", children: "0xf000 (Locked)" })
      ] }),
      /* @__PURE__ */ h.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ h.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ h.jsx(Cp, { className: "h-3 w-3 text-slate-400" }),
          " Hardware MAC"
        ] }),
        /* @__PURE__ */ h.jsx("span", { className: "font-mono text-slate-300 font-semibold text-xs mt-1 block truncate", children: l.mac })
      ] })
    ] })
  ] });
}, g3 = ({
  node: l,
  isExpanded: i,
  selectedBrand: c,
  selectedVersion: s,
  isSubmitting: u,
  errorMessage: d,
  onToggle: m,
  onBrandChange: p,
  onVersionChange: b,
  onFlash: y
}) => {
  const x = Rt((T) => T.setActiveModal), g = Rt((T) => T.cancelFlash), S = l.is_online !== !1, _ = !!l.latest_version && l.latest_version !== l.installed_version;
  return /* @__PURE__ */ h.jsxs("div", { className: "rounded-xl border border-slate-800 bg-slate-900/90 shadow-sm transition-all overflow-hidden mb-3", children: [
    /* @__PURE__ */ h.jsxs(
      "div",
      {
        onClick: () => m(l.node_id),
        className: "flex flex-col sm:flex-row sm:items-center justify-between p-4 cursor-pointer hover:bg-slate-800/40 transition-colors gap-3 select-none",
        children: [
          /* @__PURE__ */ h.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
            /* @__PURE__ */ h.jsx(
              "div",
              {
                className: `p-1.5 rounded-lg border transition-transform duration-200 shrink-0 ${i ? "bg-slate-800 border-slate-700 rotate-180" : "bg-slate-900 border-slate-800"}`,
                children: /* @__PURE__ */ h.jsx(Hs, { className: "h-4 w-4 text-slate-400" })
              }
            ),
            /* @__PURE__ */ h.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ h.jsxs("div", { className: "text-sm font-semibold text-slate-100 flex items-center gap-2 truncate", children: [
                /* @__PURE__ */ h.jsx("span", { className: "truncate", children: l.name || "OpenHVAC" }),
                /* @__PURE__ */ h.jsxs("span", { className: "font-mono text-xs text-slate-400 font-normal", children: [
                  "(",
                  l.mac_suffix,
                  ")"
                ] })
              ] }),
              /* @__PURE__ */ h.jsxs("div", { className: "flex flex-wrap items-center gap-2 text-xs text-slate-400 mt-0.5 font-mono", children: [
                /* @__PURE__ */ h.jsx("span", { className: "text-slate-300 font-sans", children: l.area || "Unassigned" }),
                /* @__PURE__ */ h.jsx("span", { children: "•" }),
                /* @__PURE__ */ h.jsxs("span", { className: S ? "text-slate-300" : "text-rose-400 font-semibold", children: [
                  l.host,
                  !S && " (Offline)"
                ] }),
                /* @__PURE__ */ h.jsx("span", { children: "•" }),
                /* @__PURE__ */ h.jsxs("span", { className: "text-slate-400 text-[11px] hidden md:inline", children: [
                  "SN: ",
                  l.serial_number
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ h.jsxs("div", { className: "flex flex-wrap items-center gap-1.5 sm:self-center self-start shrink-0", children: [
            l.ota_in_progress && /* @__PURE__ */ h.jsx(Wn, { variant: "flashing", className: "flex items-center gap-1.5 animate-pulse", children: /* @__PURE__ */ h.jsxs("span", { children: [
              "Flashing ",
              Math.round(l.ota_progress),
              "%"
            ] }) }),
            /* @__PURE__ */ h.jsxs(Wn, { variant: S ? "online" : "offline", children: [
              "● ",
              S ? "Online" : "Offline"
            ] }),
            /* @__PURE__ */ h.jsx(Wn, { variant: "brand", children: l.brand.toUpperCase() }),
            /* @__PURE__ */ h.jsxs(Wn, { variant: "slot", children: [
              /* @__PURE__ */ h.jsx(vv, { className: "h-2.5 w-2.5 mr-1" }),
              l.active_slot
            ] }),
            /* @__PURE__ */ h.jsxs(Wn, { variant: _ ? "version" : "outline", className: _ ? "border-amber-500/40 text-amber-300" : "", children: [
              "v",
              l.installed_version,
              _ && " (Update)"
            ] })
          ] })
        ]
      }
    ),
    i && /* @__PURE__ */ h.jsxs("div", { className: "p-4 pt-3 border-t border-slate-800/80 bg-slate-950/70 space-y-5 animate-in fade-in-50 duration-150", children: [
      /* @__PURE__ */ h.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800/60", children: [
        /* @__PURE__ */ h.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ h.jsxs(
            zt,
            {
              variant: "outline",
              size: "sm",
              onClick: (T) => {
                T.stopPropagation(), x("restart", l);
              },
              className: "h-8 px-2.5 text-xs border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ h.jsx(vd, { className: "h-3.5 w-3.5 text-amber-400" }),
                /* @__PURE__ */ h.jsx("span", { children: "Restart" })
              ]
            }
          ),
          /* @__PURE__ */ h.jsxs(
            zt,
            {
              variant: "outline",
              size: "sm",
              onClick: (T) => {
                T.stopPropagation(), x("rollback", l);
              },
              className: "h-8 px-2.5 text-xs border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ h.jsx(pS, { className: "h-3.5 w-3.5 text-sky-400" }),
                /* @__PURE__ */ h.jsx("span", { children: "Slot Rollback" })
              ]
            }
          ),
          /* @__PURE__ */ h.jsxs(
            zt,
            {
              variant: "outline",
              size: "sm",
              onClick: (T) => {
                T.stopPropagation(), x("changelog", l);
              },
              className: "h-8 px-2.5 text-xs border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ h.jsx(pv, { className: "h-3.5 w-3.5 text-slate-400" }),
                /* @__PURE__ */ h.jsx("span", { children: "Changelog" })
              ]
            }
          )
        ] }),
        l.ota_in_progress && /* @__PURE__ */ h.jsxs(
          zt,
          {
            variant: "destructive",
            size: "sm",
            onClick: (T) => {
              T.stopPropagation(), g(l.entry_id);
            },
            className: "h-8 px-2.5 text-xs bg-rose-600/20 text-rose-300 border border-rose-500/30 hover:bg-rose-600/40 flex items-center gap-1",
            children: [
              /* @__PURE__ */ h.jsx(Fw, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ h.jsx("span", { children: "Cancel OTA" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ h.jsxs("div", { children: [
        /* @__PURE__ */ h.jsxs("div", { className: "text-xs font-semibold text-slate-400 flex items-center gap-1.5 mb-2.5", children: [
          /* @__PURE__ */ h.jsx(pd, { className: "h-3.5 w-3.5 text-sky-400" }),
          /* @__PURE__ */ h.jsx("span", { children: "Hardware & Bus Physical Layer Diagnostics" })
        ] }),
        /* @__PURE__ */ h.jsx(h3, { node: l })
      ] }),
      /* @__PURE__ */ h.jsx("div", { className: "pt-2 border-t border-slate-800/60", children: /* @__PURE__ */ h.jsx(
        xb,
        {
          id: l.node_id,
          currentBrand: l.brand,
          currentVersion: l.installed_version,
          latestVersion: l.latest_version,
          availableBrands: l.available_brands || [l.brand],
          availableVersions: l.available_versions || [l.installed_version],
          isOnline: S,
          isFlashing: l.ota_in_progress,
          progress: l.ota_progress,
          statusMessage: l.status_message,
          selectedBrand: c,
          selectedVersion: s,
          isSubmitting: u,
          errorMessage: d,
          onBrandChange: (T) => p(l.node_id, T),
          onVersionChange: (T) => b(l.node_id, T),
          onFlash: () => y(l)
        }
      ) })
    ] })
  ] });
};
var p3 = Object.defineProperty, $t = (l, i) => p3(l, "name", { value: i, configurable: !0 }), Bd = "Dialog", [wb, H3] = /* @__PURE__ */ bl(Bd), [v3, kn] = wb(Bd), y3 = /* @__PURE__ */ $t((l) => {
  const {
    __scopeDialog: i,
    children: c,
    open: s,
    defaultOpen: u,
    onOpenChange: d,
    modal: m = !0
  } = l, p = w.useRef(null), b = w.useRef(null), { nodes: y, registry: x } = vy(), [g, S] = Us({
    prop: s,
    defaultProp: u ?? !1,
    onChange: d,
    caller: Bd
  }), [_, T] = w.useState(0), [A, E] = w.useState(0);
  return /* @__PURE__ */ h.jsx(
    v3,
    {
      scope: i,
      triggerRef: p,
      contentRef: b,
      contentId: yo(),
      titleId: yo(),
      descriptionId: yo(),
      titlePresent: _ > 0,
      descriptionPresent: A > 0,
      setTitleCount: T,
      setDescriptionCount: E,
      open: g,
      onOpenChange: S,
      onOpenToggle: w.useCallback(() => S((D) => !D), [S]),
      modal: m,
      branchNodes: y,
      branchRegistry: x,
      children: c
    }
  );
}, "Dialog"), Sb = "DialogPortal", [b3, Cb] = wb(Sb, {
  forceMount: void 0
}), x3 = /* @__PURE__ */ $t((l) => {
  const { __scopeDialog: i, forceMount: c, children: s, container: u } = l, d = kn(Sb, i);
  return /* @__PURE__ */ h.jsx(b3, { scope: i, forceMount: c, children: w.Children.map(s, (m) => /* @__PURE__ */ h.jsx(Zs, { present: c || d.open, children: /* @__PURE__ */ h.jsx(qy, { asChild: !0, container: u, children: m }) })) });
}, "DialogPortal"), hd = "DialogOverlay", _b = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ $t(function(i, c) {
    const s = Cb(hd, i.__scopeDialog), { forceMount: u = s.forceMount, ...d } = i, m = kn(hd, i.__scopeDialog);
    return m.modal ? /* @__PURE__ */ h.jsx(Zs, { present: u || m.open, children: /* @__PURE__ */ h.jsx(S3, { ...d, ref: c }) }) : null;
  }, "DialogOverlay")
), w3 = /* @__PURE__ */ La("DialogOverlay.RemoveScroll"), S3 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ $t(function(i, c) {
    const { __scopeDialog: s, ...u } = i, d = kn(hd, s), m = fy(), p = Fe(c, m);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside
      // `RemoveScroll` (eg. when `Overlay` and `Content` are siblings). Nested
      // layers are registered as branches and added as shards so they remain
      // scrollable too. See https://github.com/radix-ui/primitives/issues/3423
      /* @__PURE__ */ h.jsx(
        jd,
        {
          as: w3,
          allowPinchZoom: !0,
          shards: w.useMemo(
            () => [d.contentRef, ...d.branchNodes.map((b) => ({ current: b }))],
            [d.contentRef, d.branchNodes]
          ),
          children: /* @__PURE__ */ h.jsx(
            $e.div,
            {
              "data-state": Vd(d.open),
              ...u,
              ref: p,
              style: { pointerEvents: "auto", ...u.style }
            }
          )
        }
      )
    );
  }, "DialogOverlayImpl")
), Tr = "DialogContent", Eb = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ $t(function(i, c) {
    const s = Cb(Tr, i.__scopeDialog), { forceMount: u = s.forceMount, ...d } = i, m = kn(Tr, i.__scopeDialog);
    return /* @__PURE__ */ h.jsx(Zs, { present: u || m.open, children: m.modal ? /* @__PURE__ */ h.jsx(C3, { ...d, ref: c }) : /* @__PURE__ */ h.jsx(_3, { ...d, ref: c }) });
  }, "DialogContent")
), C3 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ $t(function(i, c) {
    const s = kn(Tr, i.__scopeDialog), u = w.useRef(null), d = Fe(c, s.contentRef, u);
    return w.useEffect(() => {
      const m = u.current;
      if (m) return Fy(m);
    }, []), /* @__PURE__ */ h.jsx(
      Nb,
      {
        ...i,
        ref: d,
        trapFocus: s.open,
        disableOutsidePointerEvents: s.open,
        onCloseAutoFocus: Pe(i.onCloseAutoFocus, (m) => {
          m.preventDefault(), s.triggerRef.current?.focus();
        }),
        onPointerDownOutside: Pe(i.onPointerDownOutside, (m) => {
          const p = m.detail.originalEvent, b = p.button === 0 && p.ctrlKey === !0;
          (p.button === 2 || b) && m.preventDefault();
        }),
        onFocusOutside: Pe(
          i.onFocusOutside,
          (m) => m.preventDefault()
        )
      }
    );
  }, "DialogContentModal")
), _3 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ $t(function(i, c) {
    const s = kn(Tr, i.__scopeDialog), u = w.useRef(!1), d = w.useRef(!1);
    return /* @__PURE__ */ h.jsx(
      Nb,
      {
        ...i,
        ref: c,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (m) => {
          i.onCloseAutoFocus?.(m), m.defaultPrevented || (u.current || s.triggerRef.current?.focus(), m.preventDefault()), u.current = !1, d.current = !1;
        },
        onInteractOutside: (m) => {
          i.onInteractOutside?.(m), m.defaultPrevented || (u.current = !0, m.detail.originalEvent.type === "pointerdown" && (d.current = !0));
          const p = m.target;
          s.triggerRef.current?.contains(p) && m.preventDefault(), m.detail.originalEvent.type === "focusin" && d.current && m.preventDefault();
        }
      }
    );
  }, "DialogContentNonModal")
), Nb = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ $t(function(i, c) {
    const {
      __scopeDialog: s,
      trapFocus: u,
      onOpenAutoFocus: d,
      onCloseAutoFocus: m,
      "aria-describedby": p,
      children: b,
      ...y
    } = i, x = kn(Tr, s);
    return Bs(), /* @__PURE__ */ h.jsx(py, { registry: x.branchRegistry, children: /* @__PURE__ */ h.jsx(
      hy,
      {
        asChild: !0,
        loop: !0,
        trapped: u,
        branches: x.branchNodes,
        onMountAutoFocus: d,
        onUnmountAutoFocus: m,
        children: /* @__PURE__ */ h.jsx(
          uy,
          {
            role: "dialog",
            id: x.contentId,
            "aria-labelledby": x.titlePresent ? x.titleId : void 0,
            "aria-describedby": x.descriptionPresent ? Ab(p, x.descriptionId) : p,
            "data-state": Vd(x.open),
            ...y,
            ref: c,
            deferPointerDownOutside: !0,
            onDismiss: () => x.onOpenChange(!1),
            children: b
          }
        )
      }
    ) });
  }, "DialogContentImpl")
), Tb = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ $t(function(i, c) {
    const { __scopeDialog: s, ...u } = i, d = kn("DialogTitle", s), { setTitleCount: m } = d;
    return tt(() => (m((p) => p + 1), () => m((p) => p - 1)), [m]), /* @__PURE__ */ h.jsx($e.h2, { id: d.titleId, ...u, ref: c });
  }, "DialogTitle")
), Ob = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ $t(function(i, c) {
    const { __scopeDialog: s, ...u } = i, d = kn("DialogDescription", s), { setDescriptionCount: m } = d;
    return tt(() => (m((p) => p + 1), () => m((p) => p - 1)), [m]), /* @__PURE__ */ h.jsx($e.p, { id: d.descriptionId, ...u, ref: c });
  }, "DialogDescription")
), E3 = "DialogClose", N3 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ $t(function(i, c) {
    const { __scopeDialog: s, ...u } = i, d = kn(E3, s);
    return /* @__PURE__ */ h.jsx(
      $e.button,
      {
        type: "button",
        ...u,
        ref: c,
        onClick: Pe(i.onClick, () => d.onOpenChange(!1))
      }
    );
  }, "DialogClose")
);
function Ab(...l) {
  const i = /* @__PURE__ */ new Set();
  for (const c of l)
    if (typeof c == "string")
      for (const s of String(c).trim().split(/\s+/))
        s && i.add(s);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
$t(Ab, "concatAriaDescribedby");
function Vd(l) {
  return l ? "open" : "closed";
}
$t(Vd, "getState");
const Kf = y3, T3 = x3, Rb = w.forwardRef(({ className: l, ...i }, c) => /* @__PURE__ */ h.jsx(
  _b,
  {
    ref: c,
    className: _t(
      "fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      l
    ),
    ...i
  }
));
Rb.displayName = _b.displayName;
const _s = w.forwardRef(({ className: l, children: i, ...c }, s) => {
  const u = dv();
  return /* @__PURE__ */ h.jsxs(T3, { container: u, children: [
    /* @__PURE__ */ h.jsx(Rb, {}),
    /* @__PURE__ */ h.jsxs(
      Eb,
      {
        ref: s,
        className: _t(
          "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border border-slate-800 bg-slate-900 p-6 shadow-2xl duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-xl",
          l
        ),
        ...c,
        children: [
          i,
          /* @__PURE__ */ h.jsxs(N3, { className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground", children: [
            /* @__PURE__ */ h.jsx(LS, { className: "h-4 w-4" }),
            /* @__PURE__ */ h.jsx("span", { className: "sr-only", children: "Close" })
          ] })
        ]
      }
    )
  ] });
});
_s.displayName = Eb.displayName;
const Es = ({
  className: l,
  ...i
}) => /* @__PURE__ */ h.jsx(
  "div",
  {
    className: _t(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      l
    ),
    ...i
  }
);
Es.displayName = "DialogHeader";
const Ns = ({
  className: l,
  ...i
}) => /* @__PURE__ */ h.jsx(
  "div",
  {
    className: _t(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      l
    ),
    ...i
  }
);
Ns.displayName = "DialogFooter";
const Ts = w.forwardRef(({ className: l, ...i }, c) => /* @__PURE__ */ h.jsx(
  Tb,
  {
    ref: c,
    className: _t(
      "text-lg font-semibold leading-none tracking-tight text-foreground",
      l
    ),
    ...i
  }
));
Ts.displayName = Tb.displayName;
const Os = w.forwardRef(({ className: l, ...i }, c) => /* @__PURE__ */ h.jsx(
  Ob,
  {
    ref: c,
    className: _t("text-sm text-muted-foreground", l),
    ...i
  }
));
Os.displayName = Ob.displayName;
const O3 = () => {
  const { activeModal: l, setActiveModal: i, restartNode: c, rollbackNode: s, getReleaseNotes: u } = Rt(), [d, m] = w.useState(!1), [p, b] = w.useState(null), [y, x] = w.useState(!1), g = l.node, S = l.type !== null && g !== null;
  w.useEffect(() => {
    if (l.type === "changelog" && g) {
      m(!0);
      const E = g.latest_version || g.installed_version;
      u(E).then((D) => {
        b(D || "No release notes available for this version.");
      }).finally(() => m(!1));
    } else
      b(null), x(!1);
  }, [l.type, g, u]);
  const _ = () => {
    d || (i(null), x(!1));
  }, T = async () => {
    if (g) {
      m(!0);
      try {
        await c(g.entry_id), x(!0), setTimeout(() => _(), 1200);
      } finally {
        m(!1);
      }
    }
  }, A = async () => {
    if (g) {
      m(!0);
      try {
        await s(g.entry_id), x(!0), setTimeout(() => _(), 1200);
      } finally {
        m(!1);
      }
    }
  };
  return !S || !g ? null : /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
    l.type === "restart" && /* @__PURE__ */ h.jsx(Kf, { open: !0, onOpenChange: _, children: /* @__PURE__ */ h.jsxs(_s, { className: "max-w-md bg-slate-900 border-slate-800 text-slate-100", children: [
      /* @__PURE__ */ h.jsxs(Es, { children: [
        /* @__PURE__ */ h.jsx("div", { className: "h-10 w-10 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center mb-2", children: /* @__PURE__ */ h.jsx(vd, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ h.jsxs(Ts, { className: "text-base text-white", children: [
          "Restart Controller (",
          g.mac_suffix,
          ")?"
        ] }),
        /* @__PURE__ */ h.jsxs(Os, { className: "text-xs text-slate-400 pt-1", children: [
          "This triggers a software reboot of ",
          /* @__PURE__ */ h.jsx("strong", { children: g.name }),
          " on IP ",
          g.host,
          ". HVAC communication will momentarily pause and resume in ~5 seconds."
        ] })
      ] }),
      /* @__PURE__ */ h.jsxs(Ns, { className: "mt-4 gap-2", children: [
        /* @__PURE__ */ h.jsx(
          zt,
          {
            variant: "outline",
            size: "sm",
            disabled: d,
            onClick: _,
            className: "text-xs border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ h.jsxs(
          zt,
          {
            size: "sm",
            disabled: d || y,
            onClick: T,
            className: "text-xs bg-amber-600 hover:bg-amber-500 text-white font-medium flex items-center gap-1.5",
            children: [
              d ? /* @__PURE__ */ h.jsx(ys, { className: "h-3.5 w-3.5 animate-spin" }) : y ? /* @__PURE__ */ h.jsx(As, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
              /* @__PURE__ */ h.jsx("span", { children: y ? "Rebooting..." : "Confirm Restart" })
            ]
          }
        )
      ] })
    ] }) }),
    l.type === "rollback" && /* @__PURE__ */ h.jsx(Kf, { open: !0, onOpenChange: _, children: /* @__PURE__ */ h.jsxs(_s, { className: "max-w-md bg-slate-900 border-slate-800 text-slate-100", children: [
      /* @__PURE__ */ h.jsxs(Es, { children: [
        /* @__PURE__ */ h.jsx("div", { className: "h-10 w-10 rounded-full bg-rose-500/10 text-rose-400 flex items-center justify-center mb-2", children: /* @__PURE__ */ h.jsx(yv, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ h.jsx(Ts, { className: "text-base text-white", children: "Rollback Active Boot Partition?" }),
        /* @__PURE__ */ h.jsxs(Os, { className: "text-xs text-slate-400 pt-1", children: [
          "The controller will immediately toggle its active partition from",
          " ",
          /* @__PURE__ */ h.jsx("span", { className: "font-mono text-sky-300 font-semibold", children: g.active_slot }),
          " to the alternate slot",
          " ",
          /* @__PURE__ */ h.jsx("span", { className: "font-mono text-sky-300 font-semibold", children: g.active_slot === "ota_0" ? "ota_1" : "ota_0" }),
          ". Use this if a recent firmware or brand change resulted in communication errors."
        ] })
      ] }),
      /* @__PURE__ */ h.jsxs(Ns, { className: "mt-4 gap-2", children: [
        /* @__PURE__ */ h.jsx(
          zt,
          {
            variant: "outline",
            size: "sm",
            disabled: d,
            onClick: _,
            className: "text-xs border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ h.jsxs(
          zt,
          {
            size: "sm",
            disabled: d || y,
            onClick: A,
            className: "text-xs bg-rose-600 hover:bg-rose-500 text-white font-medium flex items-center gap-1.5",
            children: [
              d ? /* @__PURE__ */ h.jsx(ys, { className: "h-3.5 w-3.5 animate-spin" }) : y ? /* @__PURE__ */ h.jsx(As, { className: "h-3.5 w-3.5" }) : null,
              /* @__PURE__ */ h.jsx("span", { children: y ? "Partition Toggled" : "Execute Rollback" })
            ]
          }
        )
      ] })
    ] }) }),
    l.type === "changelog" && /* @__PURE__ */ h.jsx(Kf, { open: !0, onOpenChange: _, children: /* @__PURE__ */ h.jsxs(_s, { className: "max-w-xl bg-slate-900 border-slate-800 text-slate-100 max-h-[80vh] flex flex-col", children: [
      /* @__PURE__ */ h.jsxs(Es, { children: [
        /* @__PURE__ */ h.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ h.jsx(pv, { className: "h-5 w-5 text-sky-400" }),
          /* @__PURE__ */ h.jsxs(Ts, { className: "text-base text-white", children: [
            "Firmware Changelog — ",
            g.latest_version || g.installed_version
          ] })
        ] }),
        /* @__PURE__ */ h.jsx(Os, { className: "text-xs text-slate-400", children: "Official release notes and differential update summary from GitHub Releases." })
      ] }),
      /* @__PURE__ */ h.jsx("div", { className: "flex-1 overflow-y-auto my-3 p-3.5 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed select-text", children: d ? /* @__PURE__ */ h.jsxs("div", { className: "flex items-center justify-center p-8 gap-2 text-slate-400", children: [
        /* @__PURE__ */ h.jsx(ys, { className: "h-4 w-4 animate-spin text-sky-400" }),
        /* @__PURE__ */ h.jsx("span", { children: "Loading release notes..." })
      ] }) : p }),
      /* @__PURE__ */ h.jsx(Ns, { children: /* @__PURE__ */ h.jsx(
        zt,
        {
          variant: "outline",
          size: "sm",
          onClick: _,
          className: "text-xs border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700",
          children: "Close"
        }
      ) })
    ] }) })
  ] });
}, A3 = () => {
  const {
    hass: l,
    fleetNodes: i,
    unmanagedCandidates: c,
    fleetSummary: s,
    isLoading: u,
    isRefreshing: d,
    expandedNodes: m,
    searchQuery: p,
    filterStatus: b,
    selectedBrands: y,
    selectedVersions: x,
    submitting: g,
    errors: S,
    setSearchQuery: _,
    setFilterStatus: T,
    expandAll: A,
    collapseAll: E,
    subscribeFleet: D,
    refreshFleet: V,
    probeNode: L,
    toggleAccordion: z,
    setSelectedBrand: P,
    setSelectedVersion: q,
    flashNode: G,
    batchFlash: Y
  } = Rt(), ee = w.useRef(null);
  w.useEffect(() => {
    let k;
    return D().then((J) => {
      k = J;
    }), L(), () => {
      k && k();
    };
  }, [D, L]), w.useEffect(() => {
    if (ee.current) {
      ee.current.innerHTML = "";
      const k = document.createElement("ha-menu-button");
      l && (k.hass = l), ee.current.appendChild(k);
    }
  }, [l]);
  const se = w.useMemo(() => {
    const k = p.toLowerCase().trim();
    return i.filter((J) => {
      if (b === "online" && J.is_online === !1 || b === "offline" && J.is_online !== !1 || b === "outdated" && (!J.latest_version || J.latest_version === J.installed_version))
        return !1;
      if (k) {
        const I = (J.name || "").toLowerCase().includes(k), re = (J.area || "").toLowerCase().includes(k), X = (J.host || "").toLowerCase().includes(k), we = (J.mac || "").toLowerCase().includes(k), De = (J.brand || "").toLowerCase().includes(k), Xe = (J.mac_suffix || "").toLowerCase().includes(k);
        return I || re || X || we || De || Xe;
      }
      return !0;
    });
  }, [i, p, b]), ie = i.length, ae = i.filter((k) => k.is_online !== !1).length, ge = ie - ae, he = i.filter(
    (k) => k.latest_version && k.latest_version !== k.installed_version
  ).length, $ = i.length > 0 && m.size === i.length;
  return /* @__PURE__ */ h.jsxs("div", { className: "min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-sky-500/30", children: [
    /* @__PURE__ */ h.jsx(O3, {}),
    /* @__PURE__ */ h.jsxs("header", { className: "sticky top-0 z-30 flex items-center justify-between border-b border-slate-800/80 bg-slate-900/95 backdrop-blur-md px-4 sm:px-6 py-3", children: [
      /* @__PURE__ */ h.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ h.jsx("div", { ref: ee, className: "flex items-center md:hidden" }),
        /* @__PURE__ */ h.jsx("div", { className: "h-9 w-9 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0", children: /* @__PURE__ */ h.jsx(Ls, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ h.jsxs("div", { children: [
          /* @__PURE__ */ h.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ h.jsx("h1", { className: "text-base font-bold text-white tracking-tight", children: "LinkerLabs OpenHVAC" }),
            /* @__PURE__ */ h.jsx("span", { className: "text-[11px] font-mono font-medium px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30", children: "ENTERPRISE" })
          ] }),
          /* @__PURE__ */ h.jsx("p", { className: "text-xs text-slate-400 hidden sm:block", children: "Commercial HVAC Protocol, Diagnostics & Differential OTA Supervisor" })
        ] })
      ] }),
      /* @__PURE__ */ h.jsxs("div", { className: "flex items-center gap-2", children: [
        he > 0 && /* @__PURE__ */ h.jsxs(
          zt,
          {
            size: "sm",
            onClick: () => Y(),
            className: "hidden md:flex text-xs bg-amber-600/90 hover:bg-amber-500 text-white font-medium items-center gap-1.5 h-8",
            children: [
              /* @__PURE__ */ h.jsx(zS, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ h.jsxs("span", { children: [
                "Update All (",
                he,
                ")"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ h.jsxs(
          zt,
          {
            variant: "outline",
            size: "sm",
            disabled: d,
            onClick: () => V(),
            className: "flex items-center gap-2 text-xs border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white h-8 px-3",
            children: [
              /* @__PURE__ */ h.jsx(
                wS,
                {
                  className: `h-3.5 w-3.5 text-sky-400 ${d ? "animate-spin" : ""}`
                }
              ),
              /* @__PURE__ */ h.jsx("span", { className: "hidden sm:inline", children: d ? "Checking Fleet..." : "Refresh" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ h.jsxs("main", { className: "flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 space-y-6", children: [
      /* @__PURE__ */ h.jsx(VS, { fleetNodes: i }),
      /* @__PURE__ */ h.jsx(M2, { candidates: c }),
      /* @__PURE__ */ h.jsxs("div", { className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-slate-900/60 p-3 rounded-xl border border-slate-800/80", children: [
        /* @__PURE__ */ h.jsxs("div", { className: "relative flex-1 min-w-[200px]", children: [
          /* @__PURE__ */ h.jsx(_S, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" }),
          /* @__PURE__ */ h.jsx(
            "input",
            {
              type: "text",
              value: p,
              onChange: (k) => _(k.target.value),
              placeholder: "Filter by name, area, IP, brand, or MAC...",
              className: "w-full pl-9 pr-3 py-1.5 text-xs bg-slate-950 border border-slate-800 rounded-lg text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-sky-500/50"
            }
          )
        ] }),
        /* @__PURE__ */ h.jsxs("div", { className: "flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 select-none", children: [
          [
            { id: "all", label: `All (${ie})` },
            { id: "outdated", label: `Update (${he})` },
            { id: "online", label: `Online (${ae})` },
            { id: "offline", label: `Offline (${ge})` }
          ].map((k) => /* @__PURE__ */ h.jsx(
            "button",
            {
              onClick: () => T(k.id),
              className: `px-2.5 py-1 text-xs rounded-lg font-medium transition-colors shrink-0 ${b === k.id ? "bg-sky-500/20 text-sky-300 border border-sky-500/40" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,
              children: k.label
            },
            k.id
          )),
          /* @__PURE__ */ h.jsx("div", { className: "h-4 w-px bg-slate-800 mx-1 hidden sm:block shrink-0" }),
          /* @__PURE__ */ h.jsx(
            zt,
            {
              variant: "ghost",
              size: "sm",
              onClick: $ ? E : A,
              className: "h-7 px-2 text-xs text-slate-400 hover:text-slate-200 shrink-0 hidden sm:flex items-center gap-1",
              children: $ ? /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
                /* @__PURE__ */ h.jsx(gv, { className: "h-3.5 w-3.5" }),
                /* @__PURE__ */ h.jsx("span", { children: "Collapse All" })
              ] }) : /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
                /* @__PURE__ */ h.jsx(Hs, { className: "h-3.5 w-3.5" }),
                /* @__PURE__ */ h.jsx("span", { children: "Expand All" })
              ] })
            }
          )
        ] })
      ] }),
      se.length === 0 ? /* @__PURE__ */ h.jsxs("div", { className: "rounded-xl border border-dashed border-slate-800 bg-slate-900/40 p-12 text-center my-6 flex flex-col items-center justify-center", children: [
        /* @__PURE__ */ h.jsx("div", { className: "p-3 rounded-full bg-slate-800 text-slate-400 mb-3", children: /* @__PURE__ */ h.jsx(NS, { className: "h-8 w-8" }) }),
        /* @__PURE__ */ h.jsx("h3", { className: "text-sm font-semibold text-slate-200", children: ie === 0 ? "No OpenHVAC Controllers Found" : "No Matching Controllers" }),
        /* @__PURE__ */ h.jsx("p", { className: "text-xs text-slate-400 max-w-sm mt-1", children: ie === 0 ? "Ensure your LinkerLabs OpenHVAC controllers are powered on and connected to the local network with Zeroconf active." : "No controllers matched your active filter or search criteria." })
      ] }) : /* @__PURE__ */ h.jsx("div", { className: "space-y-3", children: se.map((k) => /* @__PURE__ */ h.jsx(
        g3,
        {
          node: k,
          isExpanded: m.has(k.node_id),
          selectedBrand: y[k.node_id] || k.brand,
          selectedVersion: x[k.node_id] || k.latest_version || k.installed_version,
          isSubmitting: g[k.node_id] || !1,
          errorMessage: S[k.node_id],
          onToggle: z,
          onBrandChange: P,
          onVersionChange: q,
          onFlash: G
        },
        k.node_id
      )) })
    ] })
  ] });
}, zb = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}.container{width:100%}@media(min-width:640px){.container{max-width:640px}}@media(min-width:768px){.container{max-width:768px}}@media(min-width:1024px){.container{max-width:1024px}}@media(min-width:1280px){.container{max-width:1280px}}@media(min-width:1536px){.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.inset-0{inset:0}.left-3{left:.75rem}.left-\\[50\\%\\]{left:50%}.right-2{right:.5rem}.right-4{right:1rem}.top-0{top:0}.top-1\\/2{top:50%}.top-4{top:1rem}.top-\\[50\\%\\]{top:50%}.z-30{z-index:30}.z-50{z-index:50}.m-0{margin:0}.-mx-1{margin-left:-.25rem;margin-right:-.25rem}.mx-1{margin-left:.25rem;margin-right:.25rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-3{margin-top:.75rem;margin-bottom:.75rem}.my-6{margin-top:1.5rem;margin-bottom:1.5rem}.mb-1{margin-bottom:.25rem}.mb-2{margin-bottom:.5rem}.mb-2\\.5{margin-bottom:.625rem}.mb-3{margin-bottom:.75rem}.mb-6{margin-bottom:1.5rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.mr-1{margin-right:.25rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-2{margin-top:.5rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.block{display:block}.inline-block{display:inline-block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.h-10{height:2.5rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-7{height:1.75rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-\\[var\\(--radix-select-trigger-height\\)\\]{height:var(--radix-select-trigger-height)}.h-full{height:100%}.h-px{height:1px}.max-h-96{max-height:24rem}.max-h-\\[80vh\\]{max-height:80vh}.min-h-full{min-height:100%}.min-h-screen{min-height:100vh}.w-10{width:2.5rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-5{width:1.25rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-full{width:100%}.w-px{width:1px}.min-w-0{min-width:0px}.min-w-\\[200px\\]{min-width:200px}.min-w-\\[8rem\\]{min-width:8rem}.min-w-\\[var\\(--radix-select-trigger-width\\)\\]{min-width:var(--radix-select-trigger-width)}.max-w-6xl{max-width:72rem}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-sm{max-width:24rem}.max-w-xl{max-width:36rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-\\[-50\\%\\]{--tw-translate-x: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-y-\\[-50\\%\\]{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.transform{transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-default{cursor:default}.cursor-pointer{cursor:pointer}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-text{-webkit-user-select:text;-moz-user-select:text;user-select:text}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.items-stretch{align-items:stretch}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-4{gap:1rem}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.space-y-6>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.5rem * var(--tw-space-y-reverse))}.self-start{align-self:flex-start}.overflow-hidden{overflow:hidden}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre-wrap{white-space:pre-wrap}.rounded{border-radius:.25rem}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-sm{border-radius:calc(var(--radius) - 4px)}.rounded-xl{border-radius:.75rem}.border{border-width:1px}.border-b{border-bottom-width:1px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-amber-500\\/30{border-color:#f59e0b4d}.border-amber-500\\/40{border-color:#f59e0b66}.border-border{border-color:hsl(var(--border))}.border-cyan-500\\/30{border-color:#06b6d44d}.border-emerald-500\\/30{border-color:#10b9814d}.border-indigo-500\\/30{border-color:#6366f14d}.border-rose-500\\/30{border-color:#f43f5e4d}.border-sky-500\\/30{border-color:#0ea5e94d}.border-sky-500\\/40{border-color:#0ea5e966}.border-slate-700{--tw-border-opacity: 1;border-color:rgb(51 65 85 / var(--tw-border-opacity, 1))}.border-slate-700\\/50{border-color:#33415580}.border-slate-700\\/60{border-color:#33415599}.border-slate-800{--tw-border-opacity: 1;border-color:rgb(30 41 59 / var(--tw-border-opacity, 1))}.border-slate-800\\/60{border-color:#1e293b99}.border-slate-800\\/80{border-color:#1e293bcc}.border-transparent{border-color:transparent}.bg-amber-400{--tw-bg-opacity: 1;background-color:rgb(251 191 36 / var(--tw-bg-opacity, 1))}.bg-amber-500\\/10{background-color:#f59e0b1a}.bg-amber-500\\/20{background-color:#f59e0b33}.bg-amber-600{--tw-bg-opacity: 1;background-color:rgb(217 119 6 / var(--tw-bg-opacity, 1))}.bg-amber-600\\/90{background-color:#d97706e6}.bg-black\\/80{background-color:#000c}.bg-card{background-color:hsl(var(--card))}.bg-cyan-500\\/10{background-color:#06b6d41a}.bg-destructive{background-color:hsl(var(--destructive))}.bg-emerald-400{--tw-bg-opacity: 1;background-color:rgb(52 211 153 / var(--tw-bg-opacity, 1))}.bg-emerald-500\\/10{background-color:#10b9811a}.bg-indigo-500\\/10{background-color:#6366f11a}.bg-primary{background-color:hsl(var(--primary))}.bg-rose-400{--tw-bg-opacity: 1;background-color:rgb(251 113 133 / var(--tw-bg-opacity, 1))}.bg-rose-500\\/10{background-color:#f43f5e1a}.bg-rose-500\\/20{background-color:#f43f5e33}.bg-rose-600{--tw-bg-opacity: 1;background-color:rgb(225 29 72 / var(--tw-bg-opacity, 1))}.bg-rose-600\\/20{background-color:#e11d4833}.bg-secondary{background-color:hsl(var(--secondary))}.bg-sky-400{--tw-bg-opacity: 1;background-color:rgb(56 189 248 / var(--tw-bg-opacity, 1))}.bg-sky-500{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.bg-sky-500\\/10{background-color:#0ea5e91a}.bg-sky-500\\/15{background-color:#0ea5e926}.bg-sky-500\\/20{background-color:#0ea5e933}.bg-slate-800{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.bg-slate-800\\/80{background-color:#1e293bcc}.bg-slate-900{--tw-bg-opacity: 1;background-color:rgb(15 23 42 / var(--tw-bg-opacity, 1))}.bg-slate-900\\/40{background-color:#0f172a66}.bg-slate-900\\/60{background-color:#0f172a99}.bg-slate-900\\/80{background-color:#0f172acc}.bg-slate-900\\/90{background-color:#0f172ae6}.bg-slate-900\\/95{background-color:#0f172af2}.bg-slate-950{--tw-bg-opacity: 1;background-color:rgb(2 6 23 / var(--tw-bg-opacity, 1))}.bg-slate-950\\/40{background-color:#02061766}.bg-slate-950\\/70{background-color:#020617b3}.bg-slate-950\\/80{background-color:#020617cc}.bg-transparent{background-color:transparent}.bg-gradient-to-r{background-image:linear-gradient(to right,var(--tw-gradient-stops))}.from-sky-500{--tw-gradient-from: #0ea5e9 var(--tw-gradient-from-position);--tw-gradient-to: rgb(14 165 233 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.to-blue-600{--tw-gradient-to: #2563eb var(--tw-gradient-to-position)}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1{padding:.25rem}.p-1\\.5{padding:.375rem}.p-12{padding:3rem}.p-2{padding:.5rem}.p-2\\.5{padding:.625rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-6{padding:1.5rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-4{padding-left:1rem;padding-right:1rem}.px-8{padding-left:2rem;padding-right:2rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-3{padding-top:.75rem;padding-bottom:.75rem}.pb-1{padding-bottom:.25rem}.pb-2{padding-bottom:.5rem}.pl-2{padding-left:.5rem}.pl-9{padding-left:2.25rem}.pr-3{padding-right:.75rem}.pr-8{padding-right:2rem}.pt-0{padding-top:0}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.text-left{text-align:left}.text-center{text-align:center}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.font-sans{font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-base{font-size:1rem;line-height:1.5rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xs{font-size:.75rem;line-height:1rem}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.leading-none{line-height:1}.leading-relaxed{line-height:1.625}.tracking-tight{letter-spacing:-.025em}.tracking-wider{letter-spacing:.05em}.text-amber-100{--tw-text-opacity: 1;color:rgb(254 243 199 / var(--tw-text-opacity, 1))}.text-amber-200{--tw-text-opacity: 1;color:rgb(253 230 138 / var(--tw-text-opacity, 1))}.text-amber-200\\/80{color:#fde68acc}.text-amber-300{--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.text-amber-400{--tw-text-opacity: 1;color:rgb(251 191 36 / var(--tw-text-opacity, 1))}.text-card-foreground{color:hsl(var(--card-foreground))}.text-cyan-400{--tw-text-opacity: 1;color:rgb(34 211 238 / var(--tw-text-opacity, 1))}.text-destructive-foreground{color:hsl(var(--destructive-foreground))}.text-emerald-300{--tw-text-opacity: 1;color:rgb(110 231 183 / var(--tw-text-opacity, 1))}.text-emerald-400{--tw-text-opacity: 1;color:rgb(52 211 153 / var(--tw-text-opacity, 1))}.text-foreground{color:hsl(var(--foreground))}.text-indigo-300{--tw-text-opacity: 1;color:rgb(165 180 252 / var(--tw-text-opacity, 1))}.text-muted-foreground{color:hsl(var(--muted-foreground))}.text-primary{color:hsl(var(--primary))}.text-primary-foreground{color:hsl(var(--primary-foreground))}.text-rose-300{--tw-text-opacity: 1;color:rgb(253 164 175 / var(--tw-text-opacity, 1))}.text-rose-400{--tw-text-opacity: 1;color:rgb(251 113 133 / var(--tw-text-opacity, 1))}.text-secondary-foreground{color:hsl(var(--secondary-foreground))}.text-sky-300{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.text-sky-400{--tw-text-opacity: 1;color:rgb(56 189 248 / var(--tw-text-opacity, 1))}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-200{--tw-text-opacity: 1;color:rgb(226 232 240 / var(--tw-text-opacity, 1))}.text-slate-300{--tw-text-opacity: 1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-70{opacity:.7}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[0_0_8px_rgba\\(244\\,63\\,94\\,0\\.6\\)\\]{--tw-shadow: 0 0 8px rgba(244,63,94,.6);--tw-shadow-colored: 0 0 8px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[0_0_8px_rgba\\(251\\,191\\,36\\,0\\.6\\)\\]{--tw-shadow: 0 0 8px rgba(251,191,36,.6);--tw-shadow-colored: 0 0 8px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[0_0_8px_rgba\\(52\\,211\\,153\\,0\\.6\\)\\]{--tw-shadow: 0 0 8px rgba(52,211,153,.6);--tw-shadow-colored: 0 0 8px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-md{--tw-shadow: 0 4px 6px -1px rgb(0 0 0 / .1), 0 2px 4px -2px rgb(0 0 0 / .1);--tw-shadow-colored: 0 4px 6px -1px var(--tw-shadow-color), 0 2px 4px -2px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-xl{--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.ring-offset-background{--tw-ring-offset-color: hsl(var(--background))}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.backdrop-blur-md{--tw-backdrop-blur: blur(12px);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-150{transition-duration:.15s}.duration-200{transition-duration:.2s}.duration-300{transition-duration:.3s}@keyframes enter{0%{opacity:var(--tw-enter-opacity, 1);transform:translate3d(var(--tw-enter-translate-x, 0),var(--tw-enter-translate-y, 0),0) scale3d(var(--tw-enter-scale, 1),var(--tw-enter-scale, 1),var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity, 1);transform:translate3d(var(--tw-exit-translate-x, 0),var(--tw-exit-translate-y, 0),0) scale3d(var(--tw-exit-scale, 1),var(--tw-exit-scale, 1),var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))}}.animate-in{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.fade-in-50{--tw-enter-opacity: .5}.duration-150{animation-duration:.15s}.duration-200{animation-duration:.2s}.duration-300{animation-duration:.3s}:host,:root,.openhvac-scope{--radius: .5rem;--background: 222.2 84% 4.9%;--foreground: 210 40% 98%;--card: 222.2 84% 4.9%;--card-foreground: 210 40% 98%;--popover: 222.2 84% 4.9%;--popover-foreground: 210 40% 98%;--primary: 199 89% 48%;--primary-foreground: 210 40% 98%;--secondary: 217.2 32.6% 17.5%;--secondary-foreground: 210 40% 98%;--muted: 217.2 32.6% 17.5%;--muted-foreground: 215 20.2% 65.1%;--accent: 217.2 32.6% 17.5%;--accent-foreground: 210 40% 98%;--destructive: 0 62.8% 30.6%;--destructive-foreground: 210 40% 98%;--border: 217.2 32.6% 17.5%;--input: 217.2 32.6% 17.5%;--ring: 199 89% 48%;display:block;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,sans-serif;color-scheme:dark}*,*:before,*:after{box-sizing:border-box}::-webkit-scrollbar{width:6px;height:6px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#ffffff26;border-radius:3px}::-webkit-scrollbar-thumb:hover{background:#ffffff4d}.selection\\:bg-sky-500 *::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500 *::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30 *::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30 *::selection{background-color:#0ea5e94d}.selection\\:text-white *::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white *::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:bg-sky-500::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30::selection{background-color:#0ea5e94d}.selection\\:text-white::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.placeholder\\:text-muted-foreground::-moz-placeholder{color:hsl(var(--muted-foreground))}.placeholder\\:text-muted-foreground::placeholder{color:hsl(var(--muted-foreground))}.placeholder\\:text-slate-500::-moz-placeholder{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.placeholder\\:text-slate-500::placeholder{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.hover\\:bg-accent:hover{background-color:hsl(var(--accent))}.hover\\:bg-amber-500:hover{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.hover\\:bg-destructive\\/80:hover{background-color:hsl(var(--destructive) / .8)}.hover\\:bg-destructive\\/90:hover{background-color:hsl(var(--destructive) / .9)}.hover\\:bg-primary\\/80:hover{background-color:hsl(var(--primary) / .8)}.hover\\:bg-primary\\/90:hover{background-color:hsl(var(--primary) / .9)}.hover\\:bg-rose-500:hover{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.hover\\:bg-rose-600\\/40:hover{background-color:#e11d4866}.hover\\:bg-secondary\\/80:hover{background-color:hsl(var(--secondary) / .8)}.hover\\:bg-slate-700:hover{--tw-bg-opacity: 1;background-color:rgb(51 65 85 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800:hover{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800\\/40:hover{background-color:#1e293b66}.hover\\:from-sky-400:hover{--tw-gradient-from: #38bdf8 var(--tw-gradient-from-position);--tw-gradient-to: rgb(56 189 248 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.hover\\:to-blue-500:hover{--tw-gradient-to: #3b82f6 var(--tw-gradient-to-position)}.hover\\:text-accent-foreground:hover{color:hsl(var(--accent-foreground))}.hover\\:text-slate-200:hover{--tw-text-opacity: 1;color:rgb(226 232 240 / var(--tw-text-opacity, 1))}.hover\\:text-white:hover{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:opacity-100:hover{opacity:1}.focus\\:border-sky-500\\/50:focus{border-color:#0ea5e980}.focus\\:bg-slate-800:focus{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.focus\\:text-foreground:focus{color:hsl(var(--foreground))}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-1:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-ring:focus{--tw-ring-color: hsl(var(--ring))}.focus\\:ring-sky-500:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(14 165 233 / var(--tw-ring-opacity, 1))}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-1:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-color: hsl(var(--ring))}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-50:disabled{opacity:.5}.data-\\[disabled\\]\\:pointer-events-none[data-disabled]{pointer-events:none}.data-\\[side\\=bottom\\]\\:translate-y-1[data-side=bottom]{--tw-translate-y: .25rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.data-\\[side\\=left\\]\\:-translate-x-1[data-side=left]{--tw-translate-x: -.25rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.data-\\[side\\=right\\]\\:translate-x-1[data-side=right]{--tw-translate-x: .25rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.data-\\[side\\=top\\]\\:-translate-y-1[data-side=top]{--tw-translate-y: -.25rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes accordion-up{0%{height:var(--radix-accordion-content-height)}to{height:0}}.data-\\[state\\=closed\\]\\:animate-accordion-up[data-state=closed]{animation:accordion-up .2s ease-out}@keyframes accordion-down{0%{height:0}to{height:var(--radix-accordion-content-height)}}.data-\\[state\\=open\\]\\:animate-accordion-down[data-state=open]{animation:accordion-down .2s ease-out}.data-\\[state\\=open\\]\\:bg-accent[data-state=open]{background-color:hsl(var(--accent))}.data-\\[state\\=open\\]\\:text-muted-foreground[data-state=open]{color:hsl(var(--muted-foreground))}.data-\\[disabled\\]\\:opacity-50[data-disabled]{opacity:.5}.data-\\[state\\=open\\]\\:animate-in[data-state=open]{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.data-\\[state\\=closed\\]\\:animate-out[data-state=closed]{animation-name:exit;animation-duration:.15s;--tw-exit-opacity: initial;--tw-exit-scale: initial;--tw-exit-rotate: initial;--tw-exit-translate-x: initial;--tw-exit-translate-y: initial}.data-\\[state\\=closed\\]\\:fade-out-0[data-state=closed]{--tw-exit-opacity: 0}.data-\\[state\\=open\\]\\:fade-in-0[data-state=open]{--tw-enter-opacity: 0}.data-\\[state\\=closed\\]\\:zoom-out-95[data-state=closed]{--tw-exit-scale: .95}.data-\\[state\\=open\\]\\:zoom-in-95[data-state=open]{--tw-enter-scale: .95}.data-\\[side\\=bottom\\]\\:slide-in-from-top-2[data-side=bottom]{--tw-enter-translate-y: -.5rem}.data-\\[side\\=left\\]\\:slide-in-from-right-2[data-side=left]{--tw-enter-translate-x: .5rem}.data-\\[side\\=right\\]\\:slide-in-from-left-2[data-side=right]{--tw-enter-translate-x: -.5rem}.data-\\[side\\=top\\]\\:slide-in-from-bottom-2[data-side=top]{--tw-enter-translate-y: .5rem}.data-\\[state\\=closed\\]\\:slide-out-to-left-1\\/2[data-state=closed]{--tw-exit-translate-x: -50%}.data-\\[state\\=closed\\]\\:slide-out-to-top-\\[48\\%\\][data-state=closed]{--tw-exit-translate-y: -48%}.data-\\[state\\=open\\]\\:slide-in-from-left-1\\/2[data-state=open]{--tw-enter-translate-x: -50%}.data-\\[state\\=open\\]\\:slide-in-from-top-\\[48\\%\\][data-state=open]{--tw-enter-translate-y: -48%}@media(min-width:640px){.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:flex{display:flex}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:self-center{align-self:center}.sm\\:rounded-xl{border-radius:.75rem}.sm\\:p-6{padding:1.5rem}.sm\\:px-6{padding-left:1.5rem;padding-right:1.5rem}.sm\\:pb-0{padding-bottom:0}.sm\\:text-left{text-align:left}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}.md\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}}@media(min-width:1024px){.lg\\:grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}}.\\[\\&\\>span\\]\\:line-clamp-1>span{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:1}.\\[\\&\\[data-state\\=open\\]\\>svg\\]\\:rotate-180[data-state=open]>svg{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}', R3 = mv({
  component: A3,
  styles: zb,
  onHassChange: (l) => Rt.getState().setHass(l)
}), z3 = ({
  hass: l,
  config: i
}) => {
  const c = Rt(($) => $.hass), s = Rt(($) => $.selectedBrands), u = Rt(($) => $.selectedVersions), d = Rt(($) => $.submitting), m = Rt(($) => $.errors), p = Rt(($) => $.setSelectedBrand), b = Rt(($) => $.setSelectedVersion), y = Rt(($) => $.flashEntity), x = l || c, g = Cr.useMemo(() => {
    if (i?.entity) return i.entity;
    if (x?.states) {
      const $ = Object.keys(x.states).find(
        (k) => k.startsWith("update.linkerlabs_") || k.startsWith("update.") && k.includes("openhvac")
      );
      return $ || Object.keys(x.states).find((k) => k.startsWith("update."));
    }
  }, [i?.entity, x?.states]), S = g ? x?.states[g] : void 0, _ = S?.attributes || {}, T = !!(S && S.state !== "unavailable"), A = Math.min(Math.max(_.update_percentage ?? 0, 0), 100), E = !!(_.in_progress || g && d[g]), D = (_.current_brand || "mitsubishi").toLowerCase(), V = _.installed_version || (S?.state !== "off" && S?.state !== "on" && S?.state !== "unavailable" ? S?.state : "v1.0.0") || "v1.0.0", L = _.hw_revision || "Rev 1.0", z = _.active_partition || "ota_0", P = _.status_message || `Flashing target partition (${A}%)...`, q = _.available_brands && _.available_brands.length > 0 ? _.available_brands : ["mitsubishi", "daikin", "panasonic", "hisense", "midea"], G = _.available_versions && _.available_versions.length > 0 ? _.available_versions : [V, _.latest_version].filter(Boolean);
  if (w.useEffect(() => {
    if (g) {
      if (!s[g] && q.length > 0) {
        const $ = q.includes(D) ? D : q[0];
        p(g, $);
      }
      if (!u[g] && G.length > 0) {
        const $ = _.latest_version || V;
        b(g, $);
      }
    }
  }, [
    g,
    s,
    u,
    q,
    G,
    D,
    V,
    _.latest_version,
    p,
    b
  ]), !x || !g)
    return /* @__PURE__ */ h.jsx("div", { className: "p-4 text-xs text-muted-foreground", children: "Searching for OpenHVAC firmware entities..." });
  if (!S)
    return /* @__PURE__ */ h.jsxs("div", { className: "p-4 text-xs text-rose-400", children: [
      "Entity ",
      /* @__PURE__ */ h.jsx("strong", { children: g }),
      " not found in Home Assistant."
    ] });
  const Y = s[g] || D, ee = u[g] || _.latest_version || V, se = !!d[g], ie = m[g], ae = i?.title || _.device_name || (_.mac_suffix ? `OpenHVAC — ${_.mac_suffix}` : "OpenHVAC"), ge = [
    _.serial_number ? `SN: ${_.serial_number}` : "Firmware Lifecycle Supervisor",
    _.area ? `Area: ${_.area}` : null,
    _.ip_address ? _.ip_address : null
  ].filter(Boolean), he = () => {
    y(g, Y, ee);
  };
  return /* @__PURE__ */ h.jsxs("div", { className: "rounded-xl border border-slate-800 bg-slate-900/95 text-card-foreground shadow-md p-4 space-y-4 font-sans select-none", children: [
    /* @__PURE__ */ h.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ h.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ h.jsx("div", { className: "h-8 w-8 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0", children: /* @__PURE__ */ h.jsx(Ls, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ h.jsxs("div", { children: [
          /* @__PURE__ */ h.jsx("h3", { className: "text-sm font-semibold text-foreground tracking-tight", children: ae }),
          /* @__PURE__ */ h.jsx("p", { className: "text-[11px] text-muted-foreground", children: ge.join(" • ") })
        ] })
      ] }),
      /* @__PURE__ */ h.jsx("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/60", children: L })
    ] }),
    /* @__PURE__ */ h.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
      _.mac_suffix && /* @__PURE__ */ h.jsxs("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60", children: [
        "SN: ",
        _.mac_suffix
      ] }),
      /* @__PURE__ */ h.jsxs(Wn, { variant: T ? "online" : "offline", children: [
        "● ",
        T ? "Online" : "Offline"
      ] }),
      /* @__PURE__ */ h.jsx(Wn, { variant: "brand", children: D.toUpperCase() }),
      /* @__PURE__ */ h.jsxs(Wn, { variant: "version", children: [
        "v",
        V
      ] }),
      /* @__PURE__ */ h.jsxs(Wn, { variant: "slot", children: [
        "Slot: ",
        z
      ] }),
      /* @__PURE__ */ h.jsxs("span", { className: "text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 font-medium", children: [
        /* @__PURE__ */ h.jsx(rS, { className: "h-3 w-3" }),
        " CRC-32 OK"
      ] })
    ] }),
    /* @__PURE__ */ h.jsx(
      xb,
      {
        id: g,
        currentBrand: D,
        currentVersion: V,
        latestVersion: _.latest_version,
        availableBrands: q,
        availableVersions: G,
        isOnline: T,
        isFlashing: E,
        progress: A,
        statusMessage: P,
        selectedBrand: Y,
        selectedVersion: ee,
        isSubmitting: se,
        errorMessage: ie,
        onBrandChange: ($) => p(g, $),
        onVersionChange: ($) => b(g, $),
        onFlash: he,
        buttonLabel: "Flash Engine via LAN",
        compact: !0
      }
    )
  ] });
}, D3 = mv({
  component: z3,
  styles: zb,
  cardSize: 4,
  getStubConfig: (l, i) => {
    if (i && i.length > 0) {
      const c = i.find(
        (s) => s.includes("firmware") || s.startsWith("update.")
      );
      if (c) return { entity: c };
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
  customElements.get("openhvac-card") || customElements.define("openhvac-card", D3);
} catch {
}
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", R3);
} catch {
}
window.customCards = window.customCards || [];
window.customCards.some((l) => l.type === "openhvac-card") || window.customCards.push({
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
  D3 as OpenHVACCard,
  R3 as OpenHVACPanel,
  fv as PortalContext,
  Bw as PortalProvider,
  Yw as adoptStylesheet,
  Vw as createAdoptedStylesheet,
  mv as createHassElement,
  dv as usePortalContainer
};
