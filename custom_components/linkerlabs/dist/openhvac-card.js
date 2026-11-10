function qx(a, i) {
  for (var u = 0; u < i.length; u++) {
    const c = i[u];
    if (typeof c != "string" && !Array.isArray(c)) {
      for (const f in c)
        if (f !== "default" && !(f in a)) {
          const d = Object.getOwnPropertyDescriptor(c, f);
          d && Object.defineProperty(a, f, d.get ? d : {
            enumerable: !0,
            get: () => c[f]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(a, Symbol.toStringTag, { value: "Module" }));
}
function Gx(a) {
  return a && a.__esModule && Object.prototype.hasOwnProperty.call(a, "default") ? a.default : a;
}
var hf = { exports: {} }, vr = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Q0;
function Xx() {
  if (Q0) return vr;
  Q0 = 1;
  var a = Symbol.for("react.transitional.element"), i = Symbol.for("react.fragment");
  function u(c, f, d) {
    var m = null;
    if (d !== void 0 && (m = "" + d), f.key !== void 0 && (m = "" + f.key), "key" in f) {
      d = {};
      for (var v in f)
        v !== "key" && (d[v] = f[v]);
    } else d = f;
    return f = d.ref, {
      $$typeof: a,
      type: c,
      key: m,
      ref: f !== void 0 ? f : null,
      props: d
    };
  }
  return vr.Fragment = i, vr.jsx = u, vr.jsxs = u, vr;
}
var Z0;
function Qx() {
  return Z0 || (Z0 = 1, hf.exports = Xx()), hf.exports;
}
var w = Qx(), gf = { exports: {} }, pr = {}, vf = { exports: {} }, pf = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var K0;
function Zx() {
  return K0 || (K0 = 1, (function(a) {
    function i(G, $) {
      var P = G.length;
      G.push($);
      e: for (; 0 < P; ) {
        var re = P - 1 >>> 1, X = G[re];
        if (0 < f(X, $))
          G[re] = $, G[P] = X, P = re;
        else break e;
      }
    }
    function u(G) {
      return G.length === 0 ? null : G[0];
    }
    function c(G) {
      if (G.length === 0) return null;
      var $ = G[0], P = G.pop();
      if (P !== $) {
        G[0] = P;
        e: for (var re = 0, X = G.length, we = X >>> 1; re < we; ) {
          var De = 2 * (re + 1) - 1, Ze = G[De], O = De + 1, Q = G[O];
          if (0 > f(Ze, P))
            O < X && 0 > f(Q, Ze) ? (G[re] = Q, G[O] = P, re = O) : (G[re] = Ze, G[De] = P, re = De);
          else if (O < X && 0 > f(Q, P))
            G[re] = Q, G[O] = P, re = O;
          else break e;
        }
      }
      return $;
    }
    function f(G, $) {
      var P = G.sortIndex - $.sortIndex;
      return P !== 0 ? P : G.id - $.id;
    }
    if (a.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var d = performance;
      a.unstable_now = function() {
        return d.now();
      };
    } else {
      var m = Date, v = m.now();
      a.unstable_now = function() {
        return m.now() - v;
      };
    }
    var y = [], p = [], b = 1, h = null, S = 3, C = !1, M = !1, N = !1, _ = !1, R = typeof setTimeout == "function" ? setTimeout : null, U = typeof clearTimeout == "function" ? clearTimeout : null, L = typeof setImmediate < "u" ? setImmediate : null;
    function B(G) {
      for (var $ = u(p); $ !== null; ) {
        if ($.callback === null) c(p);
        else if ($.startTime <= G)
          c(p), $.sortIndex = $.expirationTime, i(y, $);
        else break;
        $ = u(p);
      }
    }
    function J(G) {
      if (N = !1, B(G), !M)
        if (u(y) !== null)
          M = !0, Y || (Y = !0, oe());
        else {
          var $ = u(p);
          $ !== null && F(J, $.startTime - G);
        }
    }
    var Y = !1, q = -1, V = 5, ne = -1;
    function ue() {
      return _ ? !0 : !(a.unstable_now() - ne < V);
    }
    function fe() {
      if (_ = !1, Y) {
        var G = a.unstable_now();
        ne = G;
        var $ = !0;
        try {
          e: {
            M = !1, N && (N = !1, U(q), q = -1), C = !0;
            var P = S;
            try {
              t: {
                for (B(G), h = u(y); h !== null && !(h.expirationTime > G && ue()); ) {
                  var re = h.callback;
                  if (typeof re == "function") {
                    h.callback = null, S = h.priorityLevel;
                    var X = re(
                      h.expirationTime <= G
                    );
                    if (G = a.unstable_now(), typeof X == "function") {
                      h.callback = X, B(G), $ = !0;
                      break t;
                    }
                    h === u(y) && c(y), B(G);
                  } else c(y);
                  h = u(y);
                }
                if (h !== null) $ = !0;
                else {
                  var we = u(p);
                  we !== null && F(
                    J,
                    we.startTime - G
                  ), $ = !1;
                }
              }
              break e;
            } finally {
              h = null, S = P, C = !1;
            }
            $ = void 0;
          }
        } finally {
          $ ? oe() : Y = !1;
        }
      }
    }
    var oe;
    if (typeof L == "function")
      oe = function() {
        L(fe);
      };
    else if (typeof MessageChannel < "u") {
      var ge = new MessageChannel(), ve = ge.port2;
      ge.port1.onmessage = fe, oe = function() {
        ve.postMessage(null);
      };
    } else
      oe = function() {
        R(fe, 0);
      };
    function F(G, $) {
      q = R(function() {
        G(a.unstable_now());
      }, $);
    }
    a.unstable_IdlePriority = 5, a.unstable_ImmediatePriority = 1, a.unstable_LowPriority = 4, a.unstable_NormalPriority = 3, a.unstable_Profiling = null, a.unstable_UserBlockingPriority = 2, a.unstable_cancelCallback = function(G) {
      G.callback = null;
    }, a.unstable_forceFrameRate = function(G) {
      0 > G || 125 < G ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : V = 0 < G ? Math.floor(1e3 / G) : 5;
    }, a.unstable_getCurrentPriorityLevel = function() {
      return S;
    }, a.unstable_next = function(G) {
      switch (S) {
        case 1:
        case 2:
        case 3:
          var $ = 3;
          break;
        default:
          $ = S;
      }
      var P = S;
      S = $;
      try {
        return G();
      } finally {
        S = P;
      }
    }, a.unstable_requestPaint = function() {
      _ = !0;
    }, a.unstable_runWithPriority = function(G, $) {
      switch (G) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          G = 3;
      }
      var P = S;
      S = G;
      try {
        return $();
      } finally {
        S = P;
      }
    }, a.unstable_scheduleCallback = function(G, $, P) {
      var re = a.unstable_now();
      switch (typeof P == "object" && P !== null ? (P = P.delay, P = typeof P == "number" && 0 < P ? re + P : re) : P = re, G) {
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
      return X = P + X, G = {
        id: b++,
        callback: $,
        priorityLevel: G,
        startTime: P,
        expirationTime: X,
        sortIndex: -1
      }, P > re ? (G.sortIndex = P, i(p, G), u(y) === null && G === u(p) && (N ? (U(q), q = -1) : N = !0, F(J, P - re))) : (G.sortIndex = X, i(y, G), M || C || (M = !0, Y || (Y = !0, oe()))), G;
    }, a.unstable_shouldYield = ue, a.unstable_wrapCallback = function(G) {
      var $ = S;
      return function() {
        var P = S;
        S = $;
        try {
          return G.apply(this, arguments);
        } finally {
          S = P;
        }
      };
    };
  })(pf)), pf;
}
var J0;
function Kx() {
  return J0 || (J0 = 1, vf.exports = Zx()), vf.exports;
}
var yf = { exports: {} }, xe = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var P0;
function Jx() {
  if (P0) return xe;
  P0 = 1;
  var a = Symbol.for("react.transitional.element"), i = Symbol.for("react.portal"), u = Symbol.for("react.fragment"), c = Symbol.for("react.strict_mode"), f = Symbol.for("react.profiler"), d = Symbol.for("react.consumer"), m = Symbol.for("react.context"), v = Symbol.for("react.forward_ref"), y = Symbol.for("react.suspense"), p = Symbol.for("react.memo"), b = Symbol.for("react.lazy"), h = Symbol.for("react.activity"), S = Symbol.for("react.view_transition"), C = Symbol.iterator;
  function M(O) {
    return O === null || typeof O != "object" ? null : (O = C && O[C] || O["@@iterator"], typeof O == "function" ? O : null);
  }
  var N = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, _ = Object.assign, R = {};
  function U(O, Q, I) {
    this.props = O, this.context = Q, this.refs = R, this.updater = I || N;
  }
  U.prototype.isReactComponent = {}, U.prototype.setState = function(O, Q) {
    if (typeof O != "object" && typeof O != "function" && O != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, O, Q, "setState");
  }, U.prototype.forceUpdate = function(O) {
    this.updater.enqueueForceUpdate(this, O, "forceUpdate");
  };
  function L() {
  }
  L.prototype = U.prototype;
  function B(O, Q, I) {
    this.props = O, this.context = Q, this.refs = R, this.updater = I || N;
  }
  var J = B.prototype = new L();
  J.constructor = B, _(J, U.prototype), J.isPureReactComponent = !0;
  var Y = Array.isArray;
  function q() {
  }
  var V = { H: null, A: null, T: null, S: null }, ne = Object.prototype.hasOwnProperty;
  function ue(O, Q, I) {
    var le = I.ref;
    return {
      $$typeof: a,
      type: O,
      key: Q,
      ref: le !== void 0 ? le : null,
      props: I
    };
  }
  function fe(O, Q) {
    return ue(O.type, Q, O.props);
  }
  function oe(O) {
    return typeof O == "object" && O !== null && O.$$typeof === a;
  }
  function ge(O) {
    var Q = { "=": "=0", ":": "=2" };
    return "$" + O.replace(/[=:]/g, function(I) {
      return Q[I];
    });
  }
  var ve = /\/+/g;
  function F(O, Q) {
    return typeof O == "object" && O !== null && O.key != null ? ge("" + O.key) : Q.toString(36);
  }
  function G(O) {
    switch (O.status) {
      case "fulfilled":
        return O.value;
      case "rejected":
        throw O.reason;
      default:
        switch (typeof O.status == "string" ? O.then(q, q) : (O.status = "pending", O.then(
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
  function $(O, Q, I, le, be) {
    var me = typeof O;
    (me === "undefined" || me === "boolean") && (O = null);
    var ee = !1;
    if (O === null) ee = !0;
    else
      switch (me) {
        case "bigint":
        case "string":
        case "number":
          ee = !0;
          break;
        case "object":
          switch (O.$$typeof) {
            case a:
            case i:
              ee = !0;
              break;
            case b:
              return ee = O._init, $(
                ee(O._payload),
                Q,
                I,
                le,
                be
              );
          }
      }
    if (ee)
      return be = be(O), ee = le === "" ? "." + F(O, 0) : le, Y(be) ? (I = "", ee != null && (I = ee.replace(ve, "$&/") + "/"), $(be, Q, I, "", function(ye) {
        return ye;
      })) : be != null && (oe(be) && (be = fe(
        be,
        I + (be.key == null || O && O.key === be.key ? "" : ("" + be.key).replace(
          ve,
          "$&/"
        ) + "/") + ee
      )), Q.push(be)), 1;
    ee = 0;
    var W = le === "" ? "." : le + ":";
    if (Y(O))
      for (var ae = 0; ae < O.length; ae++)
        le = O[ae], me = W + F(le, ae), ee += $(
          le,
          Q,
          I,
          me,
          be
        );
    else if (ae = M(O), typeof ae == "function")
      for (O = ae.call(O), ae = 0; !(le = O.next()).done; )
        le = le.value, me = W + F(le, ae++), ee += $(
          le,
          Q,
          I,
          me,
          be
        );
    else if (me === "object") {
      if (typeof O.then == "function")
        return $(
          G(O),
          Q,
          I,
          le,
          be
        );
      throw Q = String(O), Error(
        "Objects are not valid as a React child (found: " + (Q === "[object Object]" ? "object with keys {" + Object.keys(O).join(", ") + "}" : Q) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ee;
  }
  function P(O, Q, I) {
    if (O == null) return O;
    var le = [], be = 0;
    return $(O, le, "", "", function(me) {
      return Q.call(I, me, be++);
    }), le;
  }
  function re(O) {
    if (O._status === -1) {
      var Q = O._result, I = Q();
      I.then(
        function(le) {
          (O._status === 0 || O._status === -1) && (O._status = 1, O._result = le, I.status === void 0 && (I.status = "fulfilled", I.value = le));
        },
        function(le) {
          (O._status === 0 || O._status === -1) && (O._status = 2, O._result = le, I.status === void 0 && (I.status = "rejected", I.reason = le));
        }
      ), O._status === -1 && (O._status = 0, O._result = I);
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
    var Q = V.T, I = {};
    I.types = Q !== null ? Q.types : null, V.T = I;
    try {
      var le = O(), be = V.S;
      be !== null && be(I, le), typeof le == "object" && le !== null && typeof le.then == "function" && le.then(q, X);
    } catch (me) {
      X(me);
    } finally {
      Q !== null && I.types !== null && (Q.types = I.types), V.T = Q;
    }
  }
  function De(O) {
    var Q = V.T;
    if (Q !== null) {
      var I = Q.types;
      I === null ? Q.types = [O] : I.indexOf(O) === -1 && I.push(O);
    } else we(De.bind(null, O));
  }
  var Ze = {
    map: P,
    forEach: function(O, Q, I) {
      P(
        O,
        function() {
          Q.apply(this, arguments);
        },
        I
      );
    },
    count: function(O) {
      var Q = 0;
      return P(O, function() {
        Q++;
      }), Q;
    },
    toArray: function(O) {
      return P(O, function(Q) {
        return Q;
      }) || [];
    },
    only: function(O) {
      if (!oe(O))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return O;
    }
  };
  return xe.Activity = h, xe.Children = Ze, xe.Component = U, xe.Fragment = u, xe.Profiler = f, xe.PureComponent = B, xe.StrictMode = c, xe.Suspense = y, xe.ViewTransition = S, xe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = V, xe.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(O) {
      return V.H.useMemoCache(O);
    }
  }, xe.addTransitionType = De, xe.cache = function(O) {
    return function() {
      return O.apply(null, arguments);
    };
  }, xe.cacheSignal = function() {
    return null;
  }, xe.cloneElement = function(O, Q, I) {
    if (O == null)
      throw Error(
        "The argument must be a React element, but you passed " + O + "."
      );
    var le = _({}, O.props), be = O.key;
    if (Q != null)
      for (me in Q.key !== void 0 && (be = "" + Q.key), Q)
        !ne.call(Q, me) || me === "key" || me === "__self" || me === "__source" || me === "ref" && Q.ref === void 0 || (le[me] = Q[me]);
    var me = arguments.length - 2;
    if (me === 1) le.children = I;
    else if (1 < me) {
      for (var ee = Array(me), W = 0; W < me; W++)
        ee[W] = arguments[W + 2];
      le.children = ee;
    }
    return ue(O.type, be, le);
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
  }, xe.createElement = function(O, Q, I) {
    var le, be = {}, me = null;
    if (Q != null)
      for (le in Q.key !== void 0 && (me = "" + Q.key), Q)
        ne.call(Q, le) && le !== "key" && le !== "__self" && le !== "__source" && (be[le] = Q[le]);
    var ee = arguments.length - 2;
    if (ee === 1) be.children = I;
    else if (1 < ee) {
      for (var W = Array(ee), ae = 0; ae < ee; ae++)
        W[ae] = arguments[ae + 2];
      be.children = W;
    }
    if (O && O.defaultProps)
      for (le in ee = O.defaultProps, ee)
        be[le] === void 0 && (be[le] = ee[le]);
    return ue(O, me, be);
  }, xe.createRef = function() {
    return { current: null };
  }, xe.forwardRef = function(O) {
    return { $$typeof: v, render: O };
  }, xe.isValidElement = oe, xe.lazy = function(O) {
    return {
      $$typeof: b,
      _payload: { _status: -1, _result: O },
      _init: re
    };
  }, xe.memo = function(O, Q) {
    return {
      $$typeof: p,
      type: O,
      compare: Q === void 0 ? null : Q
    };
  }, xe.startTransition = we, xe.unstable_useCacheRefresh = function() {
    return V.H.useCacheRefresh();
  }, xe.use = function(O) {
    return V.H.use(O);
  }, xe.useActionState = function(O, Q, I) {
    return V.H.useActionState(O, Q, I);
  }, xe.useCallback = function(O, Q) {
    return V.H.useCallback(O, Q);
  }, xe.useContext = function(O) {
    return V.H.useContext(O);
  }, xe.useDebugValue = function() {
  }, xe.useDeferredValue = function(O, Q) {
    return V.H.useDeferredValue(O, Q);
  }, xe.useEffect = function(O, Q) {
    return V.H.useEffect(O, Q);
  }, xe.useEffectEvent = function(O) {
    return V.H.useEffectEvent(O);
  }, xe.useId = function() {
    return V.H.useId();
  }, xe.useImperativeHandle = function(O, Q, I) {
    return V.H.useImperativeHandle(O, Q, I);
  }, xe.useInsertionEffect = function(O, Q) {
    return V.H.useInsertionEffect(O, Q);
  }, xe.useLayoutEffect = function(O, Q) {
    return V.H.useLayoutEffect(O, Q);
  }, xe.useMemo = function(O, Q) {
    return V.H.useMemo(O, Q);
  }, xe.useOptimistic = function(O, Q) {
    return V.H.useOptimistic(O, Q);
  }, xe.useReducer = function(O, Q, I) {
    return V.H.useReducer(O, Q, I);
  }, xe.useRef = function(O) {
    return V.H.useRef(O);
  }, xe.useState = function(O) {
    return V.H.useState(O);
  }, xe.useSyncExternalStore = function(O, Q, I) {
    return V.H.useSyncExternalStore(
      O,
      Q,
      I
    );
  }, xe.useTransition = function() {
    return V.H.useTransition();
  }, xe.version = "19.3.1", xe;
}
var I0;
function If() {
  return I0 || (I0 = 1, yf.exports = Jx()), yf.exports;
}
var bf = { exports: {} }, St = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var F0;
function Px() {
  if (F0) return St;
  F0 = 1;
  var a = If();
  function i(b) {
    var h = "https://react.dev/errors/" + b;
    if (1 < arguments.length) {
      h += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var S = 2; S < arguments.length; S++)
        h += "&args[]=" + encodeURIComponent(arguments[S]);
    }
    return "Minified React error #" + b + "; visit " + h + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function u() {
  }
  var c = {
    d: {
      f: u,
      r: function() {
        throw Error(i(522));
      },
      D: u,
      C: u,
      L: u,
      m: u,
      X: u,
      S: u,
      M: u
    },
    p: 0,
    findDOMNode: null
  }, f = Symbol.for("react.portal"), d = Symbol.for("react.recoverable"), m = Symbol.for("react.optimistic_key");
  function v(b, h, S) {
    var C = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: f,
      key: C == null ? null : C === m ? m : "" + C,
      children: b,
      containerInfo: h,
      implementation: S
    };
  }
  var y = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function p(b, h) {
    if (b === "font") return "";
    if (typeof h == "string")
      return h === "use-credentials" ? h : "";
  }
  return St.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = c, St.browser = function(b) {
    return { $$typeof: d, _reason: b };
  }, St.createPortal = function(b, h) {
    var S = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!h || h.nodeType !== 1 && h.nodeType !== 9 && h.nodeType !== 11)
      throw Error(i(299));
    return v(b, h, null, S);
  }, St.flushSync = function(b) {
    var h = y.T, S = c.p;
    try {
      if (y.T = null, c.p = 2, b) return b();
    } finally {
      y.T = h, c.p = S, c.d.f();
    }
  }, St.preconnect = function(b, h) {
    typeof b == "string" && (h ? (h = h.crossOrigin, h = typeof h == "string" ? h === "use-credentials" ? h : "" : void 0) : h = null, c.d.C(b, h));
  }, St.prefetchDNS = function(b) {
    typeof b == "string" && c.d.D(b);
  }, St.preinit = function(b, h) {
    if (typeof b == "string" && h && typeof h.as == "string") {
      var S = h.as, C = p(S, h.crossOrigin), M = typeof h.integrity == "string" ? h.integrity : void 0, N = typeof h.fetchPriority == "string" ? h.fetchPriority : void 0;
      S === "style" ? c.d.S(
        b,
        typeof h.precedence == "string" ? h.precedence : void 0,
        {
          crossOrigin: C,
          integrity: M,
          fetchPriority: N
        }
      ) : S === "script" && c.d.X(b, {
        crossOrigin: C,
        integrity: M,
        fetchPriority: N,
        nonce: typeof h.nonce == "string" ? h.nonce : void 0
      });
    }
  }, St.preinitModule = function(b, h) {
    if (typeof b == "string")
      if (typeof h == "object" && h !== null) {
        if (h.as == null || h.as === "script") {
          var S = p(
            h.as,
            h.crossOrigin
          );
          c.d.M(b, {
            crossOrigin: S,
            integrity: typeof h.integrity == "string" ? h.integrity : void 0,
            nonce: typeof h.nonce == "string" ? h.nonce : void 0,
            fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0
          });
        }
      } else h == null && c.d.M(b);
  }, St.preload = function(b, h) {
    if (typeof b == "string" && typeof h == "object" && h !== null && typeof h.as == "string") {
      var S = h.as, C = p(S, h.crossOrigin);
      c.d.L(b, S, {
        crossOrigin: C,
        integrity: typeof h.integrity == "string" ? h.integrity : void 0,
        nonce: typeof h.nonce == "string" ? h.nonce : void 0,
        type: typeof h.type == "string" ? h.type : void 0,
        fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0,
        referrerPolicy: typeof h.referrerPolicy == "string" ? h.referrerPolicy : void 0,
        imageSrcSet: typeof h.imageSrcSet == "string" ? h.imageSrcSet : void 0,
        imageSizes: typeof h.imageSizes == "string" ? h.imageSizes : void 0,
        media: typeof h.media == "string" ? h.media : void 0
      });
    }
  }, St.preloadModule = function(b, h) {
    if (typeof b == "string")
      if (h) {
        var S = p(h.as, h.crossOrigin);
        c.d.m(b, {
          as: typeof h.as == "string" && h.as !== "script" ? h.as : void 0,
          crossOrigin: S,
          integrity: typeof h.integrity == "string" ? h.integrity : void 0,
          nonce: typeof h.nonce == "string" ? h.nonce : void 0,
          fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0
        });
      } else c.d.m(b);
  }, St.requestFormReset = function(b) {
    c.d.r(b);
  }, St.unstable_batchedUpdates = function(b, h) {
    return b(h);
  }, St.useFormState = function(b, h, S) {
    return y.H.useFormState(b, h, S);
  }, St.useFormStatus = function() {
    return y.H.useHostTransitionStatus();
  }, St.version = "19.3.1", St;
}
var $0;
function Xv() {
  if ($0) return bf.exports;
  $0 = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (i) {
        console.error(i);
      }
  }
  return a(), bf.exports = Px(), bf.exports;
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
var W0;
function Ix() {
  if (W0) return pr;
  W0 = 1;
  var a = Kx(), i = If(), u = Xv();
  function c(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function f(e) {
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
  function v(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function y(e) {
    if (d(e) !== e)
      throw Error(c(188));
  }
  function p(e) {
    var t = e.alternate;
    if (!t) {
      if (t = d(e), t === null) throw Error(c(188));
      return t !== e ? null : e;
    }
    for (var n = e, l = t; ; ) {
      var o = n.return;
      if (o === null) break;
      var r = o.alternate;
      if (r === null) {
        if (l = o.return, l !== null) {
          n = l;
          continue;
        }
        break;
      }
      if (o.child === r.child) {
        for (r = o.child; r; ) {
          if (r === n) return y(o), e;
          if (r === l) return y(o), t;
          r = r.sibling;
        }
        throw Error(c(188));
      }
      if (n.return !== l.return) n = o, l = r;
      else {
        for (var s = !1, g = o.child; g; ) {
          if (g === n) {
            s = !0, n = o, l = r;
            break;
          }
          if (g === l) {
            s = !0, l = o, n = r;
            break;
          }
          g = g.sibling;
        }
        if (!s) {
          for (g = r.child; g; ) {
            if (g === n) {
              s = !0, n = r, l = o;
              break;
            }
            if (g === l) {
              s = !0, l = r, n = o;
              break;
            }
            g = g.sibling;
          }
          if (!s) throw Error(c(189));
        }
      }
      if (n.alternate !== l) throw Error(c(190));
    }
    if (n.tag !== 3) throw Error(c(188));
    return n.stateNode.current === n ? e : t;
  }
  function b(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = b(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function h(e, t, n, l, o, r) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, l, o, r) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && h(
        e.child,
        t,
        n,
        l,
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
  function C(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function M(e) {
    var t = [null, null], n = S(e);
    return n === null || N(
      t,
      e,
      n.child,
      { foundSelf: !1 }
    ), t;
  }
  function N(e, t, n, l) {
    for (; n !== null; ) {
      if (n === t) l.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (l.foundSelf) return e[1] = n, !0;
        e[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && N(
        e,
        t,
        n.child,
        l
      ))
        return !0;
      n = n.sibling;
    }
    return !1;
  }
  function _(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(c(559));
    }
  }
  var R = null, U = null;
  function L(e, t, n) {
    return e === n ? !0 : e === t ? (R = e, !0) : !1;
  }
  function B(e, t, n) {
    return e === n ? (U = e, !1) : e === t ? (U !== null && (R = e), !0) : !1;
  }
  function J(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function Y(e, t, n) {
    for (var l = 0, o = e; o; o = n(o)) l++;
    o = 0;
    for (var r = t; r; r = n(r)) o++;
    for (; 0 < l - o; ) e = n(e), l--;
    for (; 0 < o - l; ) t = n(t), o--;
    for (; l--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = n(e), t = n(t);
    }
    return null;
  }
  var q = Object.assign, V = Symbol.for("react.element"), ne = Symbol.for("react.transitional.element"), ue = Symbol.for("react.portal"), fe = Symbol.for("react.fragment"), oe = Symbol.for("react.strict_mode"), ge = Symbol.for("react.profiler"), ve = Symbol.for("react.consumer"), F = Symbol.for("react.context"), G = Symbol.for("react.forward_ref"), $ = Symbol.for("react.suspense"), P = Symbol.for("react.suspense_list"), re = Symbol.for("react.memo"), X = Symbol.for("react.lazy"), we = Symbol.for("react.activity"), De = Symbol.for("react.legacy_hidden"), Ze = Symbol.for("react.memo_cache_sentinel"), O = Symbol.for("react.view_transition"), Q = Symbol.for("react.recoverable"), I = Symbol.iterator;
  function le(e) {
    return e === null || typeof e != "object" ? null : (e = I && e[I] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var be = Symbol.for("react.client.reference");
  function me(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === be ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case fe:
        return "Fragment";
      case ge:
        return "Profiler";
      case oe:
        return "StrictMode";
      case $:
        return "Suspense";
      case P:
        return "SuspenseList";
      case we:
        return "Activity";
      case O:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case ue:
          return "Portal";
        case F:
          return e.displayName || "Context";
        case ve:
          return (e._context.displayName || "Context") + ".Consumer";
        case G:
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
  var ee = Array.isArray, W = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ae = u.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ye = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Ne = [], Ue = -1;
  function At(e) {
    return { current: e };
  }
  function Fe(e) {
    0 > Ue || (e.current = Ne[Ue], Ne[Ue] = null, Ue--);
  }
  function Le(e, t) {
    Ue++, Ne[Ue] = e.current, e.current = t;
  }
  var hn = At(null), So = At(null), ll = At(null), Tr = At(null);
  function Or(e, t) {
    switch (Le(ll, t), Le(So, e), Le(hn, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? e0(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = e0(t), e = t0(t, e);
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
    Fe(hn), Le(hn, e);
  }
  function ya() {
    Fe(hn), Fe(So), Fe(ll);
  }
  function Dc(e) {
    var t = e.memoizedState;
    t !== null && (oo._currentValue = t.memoizedState, Le(Tr, e)), t = hn.current;
    var n = t0(t, e.type);
    t !== n && (Le(So, e), Le(hn, n));
  }
  function Nr(e) {
    So.current === e && (Fe(hn), Fe(So)), Tr.current === e && (Fe(Tr), oo._currentValue = ye);
  }
  var jc, wd;
  function al(e) {
    if (jc === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        jc = t && t[1] || "", wd = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + jc + e + wd;
  }
  var Uc = !1;
  function Hc(e, t) {
    if (!e || Uc) return "";
    Uc = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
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
                } catch (te) {
                  var A = te;
                }
                Reflect.construct(e, [], K);
              } else {
                try {
                  K.call();
                } catch (te) {
                  A = te;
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
              } catch (te) {
                A = te;
              }
              (K = e()) && typeof K.catch == "function" && K.catch(function() {
              });
            }
          } catch (te) {
            if (te && A && typeof te.stack == "string")
              return [te.stack, A.stack];
          }
          return [null, null];
        }
      };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var o = Object.getOwnPropertyDescriptor(
        l.DetermineComponentFrameRoot,
        "name"
      );
      o && o.configurable && Object.defineProperty(
        l.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var r = l.DetermineComponentFrameRoot(), s = r[0], g = r[1];
      if (s && g) {
        var E = s.split(`
`), D = g.split(`
`);
        for (o = l = 0; l < E.length && !E[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; o < D.length && !D[o].includes(
          "DetermineComponentFrameRoot"
        ); )
          o++;
        if (l === E.length || o === D.length)
          for (l = E.length - 1, o = D.length - 1; 1 <= l && 0 <= o && E[l] !== D[o]; )
            o--;
        for (; 1 <= l && 0 <= o; l--, o--)
          if (E[l] !== D[o]) {
            if (l !== 1 || o !== 1)
              do
                if (l--, o--, 0 > o || E[l] !== D[o]) {
                  var k = `
` + E[l].replace(" at new ", " at ");
                  return e.displayName && k.includes("<anonymous>") && (k = k.replace("<anonymous>", e.displayName)), k;
                }
              while (1 <= l && 0 <= o);
            break;
          }
      }
    } finally {
      Uc = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? al(n) : "";
  }
  function Zy(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return al(e.type);
      case 16:
        return al("Lazy");
      case 13:
        return e.child !== t && t !== null ? al("Suspense Fallback") : al("Suspense");
      case 19:
        return al("SuspenseList");
      case 0:
      case 15:
        return Hc(e.type, !1);
      case 11:
        return Hc(e.type.render, !1);
      case 1:
        return Hc(e.type, !0);
      case 31:
        return al("Activity");
      case 30:
        return al("ViewTransition");
      default:
        return "";
    }
  }
  function Sd(e) {
    try {
      var t = "", n = null;
      do
        t += Zy(e, n), n = e, e = e.return;
      while (e);
      return t;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var Lc = Object.prototype.hasOwnProperty, Bc = a.unstable_scheduleCallback, kc = a.unstable_cancelCallback, Ky = a.unstable_shouldYield, Jy = a.unstable_requestPaint, Lt = a.unstable_now, Py = a.unstable_getCurrentPriorityLevel, Ed = a.unstable_ImmediatePriority, Cd = a.unstable_UserBlockingPriority, Ar = a.unstable_NormalPriority, Iy = a.unstable_LowPriority, _d = a.unstable_IdlePriority, Fy = a.log, $y = a.unstable_setDisableYieldValue, Eo = null, Bt = null;
  function ol(e) {
    if (typeof Fy == "function" && $y(e), Bt && typeof Bt.setStrictMode == "function")
      try {
        Bt.setStrictMode(Eo, e);
      } catch {
      }
  }
  var kt = Math.clz32 ? Math.clz32 : tb, Wy = Math.log, eb = Math.LN2;
  function tb(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Wy(e) / eb | 0) | 0;
  }
  var Rr = 256, zr = 262144, Mr = 4194304;
  function Vl(e) {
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
  function Dr(e, t, n) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var o = 0, r = e.suspendedLanes, s = e.pingedLanes;
    e = e.warmLanes;
    var g = l & 134217727;
    return g !== 0 ? (l = g & ~r, l !== 0 ? o = Vl(l) : (s &= g, s !== 0 ? o = Vl(s) : n || (n = g & ~e, n !== 0 && (o = Vl(n))))) : (g = l & ~r, g !== 0 ? o = Vl(g) : s !== 0 ? o = Vl(s) : n || (n = l & ~e, n !== 0 && (o = Vl(n)))), o === 0 ? 0 : t !== 0 && t !== o && (t & r) === 0 && (r = o & -o, n = t & -t, r >= n || r === 32 && (n & 4194048) !== 0) ? t : o;
  }
  function Co(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Td(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var l = 31 - kt(n), o = 1 << l;
        t |= e[l], n &= ~o;
      }
    return t;
  }
  function nb(e, t) {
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
  function Od() {
    var e = Mr;
    return Mr <<= 1, (Mr & 62914560) === 0 && (Mr = 4194304), e;
  }
  function Vc(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function _o(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function lb(e, t, n, l, o, r) {
    var s = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var g = e.entanglements, E = e.expirationTimes, D = e.hiddenUpdates;
    for (n = s & ~n; 0 < n; ) {
      var k = 31 - kt(n), K = 1 << k;
      g[k] = 0, E[k] = -1;
      var A = D[k];
      if (A !== null)
        for (D[k] = null, k = 0; k < A.length; k++) {
          var H = A[k];
          H !== null && (H.lane &= -536870913);
        }
      n &= ~K;
    }
    l !== 0 && Nd(e, l, 0), r !== 0 && o === 0 && e.tag !== 0 && (e.suspendedLanes |= r & ~(s & ~t));
  }
  function Nd(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var l = 31 - kt(t);
    e.entangledLanes |= t, e.entanglements[l] = e.entanglements[l] | 1073741824 | n & 261930;
  }
  function Ad(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var l = 31 - kt(n), o = 1 << l;
      o & t | e[l] & t && (e[l] |= t), n &= ~o;
    }
  }
  function Rd(e, t) {
    var n = t & -t;
    return n = (n & 42) !== 0 ? 1 : Yc(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n;
  }
  function Yc(e) {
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
  function qc(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function zd() {
    var e = ae.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : B0(e.type));
  }
  function Md(e, t) {
    var n = ae.p;
    try {
      return ae.p = e, t();
    } finally {
      ae.p = n;
    }
  }
  var Dn = Math.random().toString(36).slice(2), vt = "__reactFiber$" + Dn, Rt = "__reactProps$" + Dn, ba = "__reactContainer$" + Dn, Dd = "__reactEvents$" + Dn, ab = "__reactListeners$" + Dn, ob = "__reactHandles$" + Dn, jd = "__reactResources$" + Dn, To = "__reactMarker$" + Dn, jr = "__reactLoad$" + Dn;
  function Ur(e) {
    delete e[vt], delete e[Rt], delete e[ab], delete e[ob];
  }
  function Yl(e) {
    var t;
    if (t = e[vt]) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[ba] || n[vt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = y0(e); e !== null; ) {
            if (n = e[vt]) return n;
            e = y0(e);
          }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function xa(e) {
    if (e = e[vt] || e[ba]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Oo(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(c(33));
  }
  function wa(e) {
    var t = e[jd];
    return t || (t = e[jd] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function ft(e) {
    e[To] = !0;
  }
  function Ud(e) {
    e[jr] = void 0;
  }
  var Hd = /* @__PURE__ */ new Set(), Ld = {};
  function ql(e, t) {
    Sa(e, t), Sa(e + "Capture", t);
  }
  function Sa(e, t) {
    for (Ld[e] = t, e = 0; e < t.length; e++)
      Hd.add(t[e]);
  }
  var rb = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Bd = {}, kd = {};
  function ib(e) {
    return Lc.call(kd, e) ? !0 : Lc.call(Bd, e) ? !1 : rb.test(e) ? kd[e] = !0 : (Bd[e] = !0, !1);
  }
  var je = !1;
  function Vd() {
    var e = je;
    return je = !1, e;
  }
  function Hr(e, t, n) {
    if (ib(t))
      if (n === null) e.removeAttribute(t);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var l = t.toLowerCase().slice(0, 5);
            if (l !== "data-" && l !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, n);
      }
  }
  function Lr(e, t, n) {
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
  function jn(e, t, n, l) {
    if (l === null) e.removeAttribute(n);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(n);
          return;
      }
      e.setAttributeNS(t, n, l);
    }
  }
  function Vt(e) {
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
  function Yd(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function cb(e, t, n) {
    var l = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var o = l.get, r = l.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return o.call(this);
        },
        set: function(s) {
          n = "" + s, r.call(this, s);
        }
      }), Object.defineProperty(e, t, {
        enumerable: l.enumerable
      }), {
        getValue: function() {
          return n;
        },
        setValue: function(s) {
          n = "" + s;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function Gc(e) {
    if (!e._valueTracker) {
      var t = Yd(e) ? "checked" : "value";
      e._valueTracker = cb(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function qd(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), l = "";
    return e && (l = Yd(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== n ? (t.setValue(e), !0) : !1;
  }
  var ub = /[\n"\\]/g;
  function Pt(e) {
    return e.replace(
      ub,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Xc(e, t, n, l, o, r, s, g) {
    e.name = "", s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.type = s : e.removeAttribute("type"), t != null ? s === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Vt(t)) : e.value !== "" + Vt(t) && (e.value = "" + Vt(t)) : s !== "submit" && s !== "reset" || e.removeAttribute("value"), t != null ? s === "number" && e.value == t ? Qc(e, Vt(e.value)) : Qc(e, Vt(t)) : n != null ? Qc(e, Vt(n)) : l != null && e.removeAttribute("value"), o == null && r != null && (e.defaultChecked = !!r), o != null && (e.checked = o && typeof o != "function" && typeof o != "symbol"), g != null && typeof g != "function" && typeof g != "symbol" && typeof g != "boolean" ? e.name = "" + Vt(g) : e.removeAttribute("name");
  }
  function Gd(e, t, n, l, o, r, s, g) {
    if (r != null && typeof r != "function" && typeof r != "symbol" && typeof r != "boolean" && (e.type = r), t != null || n != null) {
      if (!(r !== "submit" && r !== "reset" || t != null)) {
        Gc(e);
        return;
      }
      n = n != null ? "" + Vt(n) : "", t = t != null ? "" + Vt(t) : n, g || t === e.value || (e.value = t), e.defaultValue = t;
    }
    l = l ?? o, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = g ? e.checked : !!l, e.defaultChecked = !!l, s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.name = s), Gc(e);
  }
  function Qc(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Ea(e, t, n, l) {
    if (e = e.options, t) {
      t = {};
      for (var o = 0; o < n.length; o++)
        t["$" + n[o]] = !0;
      for (n = 0; n < e.length; n++)
        o = t.hasOwnProperty("$" + e[n].value), e[n].selected !== o && (e[n].selected = o), o && l && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + Vt(n), t = null, o = 0; o < e.length; o++) {
        if (e[o].value === n) {
          e[o].selected = !0, l && (e[o].defaultSelected = !0);
          return;
        }
        t !== null || e[o].disabled || (t = e[o]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Xd(e, t, n) {
    if (t != null && (t = "" + Vt(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + Vt(n) : "";
  }
  function Qd(e, t, n, l) {
    if (t == null) {
      if (l != null) {
        if (n != null) throw Error(c(92));
        if (ee(l)) {
          if (1 < l.length) throw Error(c(93));
          l = l[0];
        }
        n = l;
      }
      n == null && (n = ""), t = n;
    }
    n = Vt(t), e.defaultValue = n, l = e.textContent, l === n && l !== "" && l !== null && (e.value = l), Gc(e);
  }
  function Ca(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var sb = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Zd(e, t, n) {
    var l = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, n) : typeof n != "number" || n === 0 || sb.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function Kd(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(c(62));
    if (e = e.style, n != null) {
      for (var l in n)
        !n.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "", je = !0);
      for (var o in t)
        l = t[o], t.hasOwnProperty(o) && n[o] !== l && (Zd(e, o, l), je = !0);
    } else
      for (var r in t)
        t.hasOwnProperty(r) && Zd(e, r, t[r]);
  }
  function Zc(e) {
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
  var fb = /* @__PURE__ */ new Map([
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
  ]), db = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Br(e) {
    return db.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function gn() {
  }
  var Kc = null;
  function Jc(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var _a = null, Ta = null;
  function Jd(e) {
    var t = xa(e);
    if (t && (e = t.stateNode)) {
      var n = e[Rt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Xc(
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
              'input[name="' + Pt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < n.length; t++) {
              var l = n[t];
              if (l !== e && l.form === e.form) {
                var o = l[Rt] || null;
                if (!o) throw Error(c(90));
                Xc(
                  l,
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
              l = n[t], l.form === e.form && qd(l);
          }
          break e;
        case "textarea":
          Xd(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && Ea(e, !!n.multiple, t, !1);
      }
    }
  }
  var Pc = !1;
  function Pd(e, t, n) {
    if (Pc) return e(t, n);
    Pc = !0;
    try {
      var l = e(t);
      return l;
    } finally {
      if (Pc = !1, (_a !== null || Ta !== null) && (Bi(), _a && (t = _a, e = Ta, Ta = _a = null, Jd(t), e)))
        for (t = 0; t < e.length; t++) Jd(e[t]);
    }
  }
  function No(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var l = n[Rt] || null;
    if (l === null) return null;
    n = l[t];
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
        (l = !l.disabled) || (e = e.type, l = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !l;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function")
      throw Error(
        c(231, t, typeof n)
      );
    return n;
  }
  var Un = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Ic = !1;
  if (Un)
    try {
      var Ao = {};
      Object.defineProperty(Ao, "passive", {
        get: function() {
          Ic = !0;
        }
      }), window.addEventListener("test", Ao, Ao), window.removeEventListener("test", Ao, Ao);
    } catch {
      Ic = !1;
    }
  var rl = null, Fc = null, kr = null;
  function Id() {
    if (kr) return kr;
    var e, t = Fc, n = t.length, l, o = "value" in rl ? rl.value : rl.textContent, r = o.length;
    for (e = 0; e < n && t[e] === o[e]; e++) ;
    var s = n - e;
    for (l = 1; l <= s && t[n - l] === o[r - l]; l++) ;
    return kr = o.slice(e, 1 < l ? 1 - l : void 0);
  }
  function Vr(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Yr() {
    return !0;
  }
  function Fd() {
    return !1;
  }
  function _t(e) {
    function t(n, l, o, r, s) {
      this._reactName = n, this._targetInst = o, this.type = l, this.nativeEvent = r, this.target = s, this.currentTarget = null;
      for (var g in e)
        e.hasOwnProperty(g) && (n = e[g], this[g] = n ? n(r) : r[g]);
      return this.isDefaultPrevented = (r.defaultPrevented != null ? r.defaultPrevented : r.returnValue === !1) ? Yr : Fd, this.isPropagationStopped = Fd, this;
    }
    return q(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Yr);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Yr);
      },
      persist: function() {
      },
      isPersistent: Yr
    }), t;
  }
  var il = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, qr = _t(il), Ro = q({}, il, { view: 0, detail: 0 }), mb = _t(Ro), $c, Wc, zo, Gr = q({}, Ro, {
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
    getModifierState: tu,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== zo && (zo && e.type === "mousemove" ? ($c = e.screenX - zo.screenX, Wc = e.screenY - zo.screenY) : Wc = $c = 0, zo = e), $c);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Wc;
    }
  }), $d = _t(Gr), hb = q({}, Gr, { dataTransfer: 0 }), gb = _t(hb), vb = q({}, Ro, { relatedTarget: 0 }), eu = _t(vb), pb = q({}, il, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), yb = _t(pb), bb = q({}, il, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), xb = _t(bb), wb = q({}, il, { data: 0 }), Wd = _t(wb), Sb = {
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
  }, Eb = {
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
  }, Cb = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function _b(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Cb[e]) ? !!t[e] : !1;
  }
  function tu() {
    return _b;
  }
  var Tb = q({}, Ro, {
    key: function(e) {
      if (e.key) {
        var t = Sb[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Vr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Eb[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: tu,
    charCode: function(e) {
      return e.type === "keypress" ? Vr(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Vr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), Ob = _t(Tb), Nb = q({}, Gr, {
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
  }), em = _t(Nb), Ab = q({}, il, { submitter: 0 }), Rb = _t(Ab), zb = q({}, Ro, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: tu
  }), Mb = _t(zb), Db = q({}, il, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), jb = _t(Db), Ub = q({}, Gr, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Hb = _t(Ub), Lb = q({}, il, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Bb = _t(Lb), kb = [9, 13, 27, 32], nu = Un && "CompositionEvent" in window, Mo = null;
  Un && "documentMode" in document && (Mo = document.documentMode);
  var Vb = Un && "TextEvent" in window && !Mo, tm = Un && (!nu || Mo && 8 < Mo && 11 >= Mo), nm = " ", lm = !1;
  function am(e, t) {
    switch (e) {
      case "keyup":
        return kb.indexOf(t.keyCode) !== -1;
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
  function om(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Oa = !1;
  function Yb(e, t) {
    switch (e) {
      case "compositionend":
        return om(t);
      case "keypress":
        return t.which !== 32 ? null : (lm = !0, nm);
      case "textInput":
        return e = t.data, e === nm && lm ? null : e;
      default:
        return null;
    }
  }
  function qb(e, t) {
    if (Oa)
      return e === "compositionend" || !nu && am(e, t) ? (e = Id(), kr = Fc = rl = null, Oa = !1, e) : null;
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
        return tm && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Gb = {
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
  function rm(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Gb[e.type] : t === "textarea";
  }
  function im(e, t, n, l) {
    _a ? Ta ? Ta.push(l) : Ta = [l] : _a = l, t = Xi(t, "onChange"), 0 < t.length && (n = new qr(
      "onChange",
      "change",
      null,
      n,
      l
    ), e.push({ event: n, listeners: t }));
  }
  var Do = null, jo = null;
  function Xb(e) {
    Jg(e, 0);
  }
  function Xr(e) {
    var t = Oo(e);
    if (qd(t)) return e;
  }
  function cm(e, t) {
    if (e === "change") return t;
  }
  var um = !1;
  if (Un) {
    var lu;
    if (Un) {
      var au = "oninput" in document;
      if (!au) {
        var sm = document.createElement("div");
        sm.setAttribute("oninput", "return;"), au = typeof sm.oninput == "function";
      }
      lu = au;
    } else lu = !1;
    um = lu && (!document.documentMode || 9 < document.documentMode);
  }
  function fm() {
    Do && (Do.detachEvent("onpropertychange", dm), jo = Do = null);
  }
  function dm(e) {
    if (e.propertyName === "value" && Xr(jo)) {
      var t = [];
      im(
        t,
        jo,
        e,
        Jc(e)
      ), Pd(Xb, t);
    }
  }
  function Qb(e, t, n) {
    e === "focusin" ? (fm(), Do = t, jo = n, Do.attachEvent("onpropertychange", dm)) : e === "focusout" && fm();
  }
  function Zb(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Xr(jo);
  }
  function Kb(e, t) {
    if (e === "click") return Xr(t);
  }
  function Jb(e, t) {
    if (e === "input" || e === "change")
      return Xr(t);
  }
  function Pb(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Yt = typeof Object.is == "function" ? Object.is : Pb;
  function Uo(e, t) {
    if (Yt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), l = Object.keys(t);
    if (n.length !== l.length) return !1;
    for (l = 0; l < n.length; l++) {
      var o = n[l];
      if (!Lc.call(t, o) || !Yt(e[o], t[o]))
        return !1;
    }
    return !0;
  }
  function ou(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function mm(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function hm(e, t) {
    var n = mm(e);
    e = 0;
    for (var l; n; ) {
      if (n.nodeType === 3) {
        if (l = e + n.textContent.length, e <= t && l >= t)
          return { node: n, offset: t - e };
        e = l;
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
      n = mm(n);
    }
  }
  function gm(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? gm(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function vm(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = ou(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = ou(e.document);
    }
    return t;
  }
  function ru(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var Ib = Un && "documentMode" in document && 11 >= document.documentMode, Na = null, iu = null, Ho = null, cu = !1;
  function pm(e, t, n) {
    var l = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    cu || Na == null || Na !== ou(l) || (l = Na, "selectionStart" in l && ru(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), Ho && Uo(Ho, l) || (Ho = l, l = Xi(iu, "onSelect"), 0 < l.length && (t = new qr(
      "onSelect",
      "select",
      null,
      t,
      n
    ), e.push({ event: t, listeners: l }), t.target = Na)));
  }
  function Gl(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Aa = {
    animationend: Gl("Animation", "AnimationEnd"),
    animationiteration: Gl("Animation", "AnimationIteration"),
    animationstart: Gl("Animation", "AnimationStart"),
    transitionrun: Gl("Transition", "TransitionRun"),
    transitionstart: Gl("Transition", "TransitionStart"),
    transitioncancel: Gl("Transition", "TransitionCancel"),
    transitionend: Gl("Transition", "TransitionEnd")
  }, uu = {}, ym = {};
  Un && (ym = document.createElement("div").style, "AnimationEvent" in window || (delete Aa.animationend.animation, delete Aa.animationiteration.animation, delete Aa.animationstart.animation), "TransitionEvent" in window || delete Aa.transitionend.transition);
  function Xl(e) {
    if (uu[e]) return uu[e];
    if (!Aa[e]) return e;
    var t = Aa[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in ym)
        return uu[e] = t[n];
    return e;
  }
  var bm = Xl("animationend"), xm = Xl("animationiteration"), wm = Xl("animationstart"), Fb = Xl("transitionrun"), $b = Xl("transitionstart"), Wb = Xl("transitioncancel"), Sm = Xl("transitionend"), Em = /* @__PURE__ */ new Map(), su = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  su.push("scrollEnd");
  function on(e, t) {
    Em.set(e, t), ql(t, [e]);
  }
  var e1 = 0;
  function Hn(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = sn.identifierPrefix;
    var n = e1++;
    return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
  }
  function Cm(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, n = Pa;
    if (n !== null)
      for (var l = 0; l < n.length; l++) {
        var o = e[n[l]];
        if (o != null) {
          if (o === "none") return "none";
          t = t == null ? o : t + (" " + o);
        }
      }
    return t ?? e.default;
  }
  function Ln(e, t) {
    return e = Cm(e), t = Cm(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var Qr = typeof reportError == "function" ? reportError : function(e) {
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
  }, It = [], Ra = 0, fu = 0;
  function Zr() {
    for (var e = Ra, t = fu = Ra = 0; t < e; ) {
      var n = It[t];
      It[t++] = null;
      var l = It[t];
      It[t++] = null;
      var o = It[t];
      It[t++] = null;
      var r = It[t];
      if (It[t++] = null, l !== null && o !== null) {
        var s = l.pending;
        s === null ? o.next = o : (o.next = s.next, s.next = o), l.pending = o;
      }
      r !== 0 && _m(n, o, r);
    }
  }
  function Kr(e, t, n, l) {
    It[Ra++] = e, It[Ra++] = t, It[Ra++] = n, It[Ra++] = l, fu |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function du(e, t, n, l) {
    return Kr(e, t, n, l), Jr(e);
  }
  function Ql(e, t) {
    return Kr(e, null, null, t), Jr(e);
  }
  function _m(e, t, n) {
    e.lanes |= n;
    var l = e.alternate;
    l !== null && (l.lanes |= n);
    for (var o = !1, r = e.return; r !== null; )
      r.childLanes |= n, l = r.alternate, l !== null && (l.childLanes |= n), r.tag === 22 && (e = r.stateNode, e === null || e._visibility & 1 || (o = !0)), e = r, r = r.return;
    return e.tag === 3 ? (r = e.stateNode, o && t !== null && (o = 31 - kt(n), e = r.hiddenUpdates, l = e[o], l === null ? e[o] = [t] : l.push(t), t.lane = n | 536870912), r) : null;
  }
  function Jr(e) {
    if (50 < ar)
      throw ar = 0, Li = null, Error(c(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var za = {};
  function t1(e, t, n, l) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function zt(e, t, n, l) {
    return new t1(e, t, n, l);
  }
  function mu(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Bn(e, t) {
    var n = e.alternate;
    return n === null ? (n = zt(
      e.tag,
      t,
      e.key,
      e.mode
    ), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
  }
  function Tm(e, t) {
    e.flags &= 1206910978;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Pr(e, t, n, l, o, r) {
    var s = 0;
    if (l = e, typeof l == "function") mu(l) && (s = 1);
    else if (typeof l == "string")
      s = Ax(
        e,
        n,
        hn.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (l) {
        case we:
          return e = zt(31, n, t, o), e.elementType = we, e.lanes = r, e;
        case fe:
          return Zl(n.children, o, r, t);
        case oe:
          s = 8, o |= 24;
          break;
        case ge:
          return e = zt(12, n, t, o | 2), e.elementType = ge, e.lanes = r, e;
        case $:
          return e = zt(13, n, t, o), e.elementType = $, e.lanes = r, e;
        case P:
          return e = zt(19, n, t, o), e.elementType = P, e.lanes = r, e;
        case De:
        case O:
          return e = o | 32, e = zt(30, n, t, e), e.elementType = O, e.lanes = r, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof l == "object" && l !== null)
            switch (l.$$typeof) {
              case F:
                s = 10;
                break e;
              case ve:
                s = 9;
                break e;
              case G:
                s = 11;
                break e;
              case re:
                s = 14;
                break e;
              case X:
                s = 16, l = null;
                break e;
            }
          s = 29, n = Error(
            c(130, e === null ? "null" : typeof e, "")
          ), l = null;
      }
    return t = zt(s, n, t, o), t.elementType = e, t.type = l, t.lanes = r, t;
  }
  function Zl(e, t, n, l) {
    return e = zt(7, e, l, t), e.lanes = n, e;
  }
  function hu(e, t, n) {
    return e = zt(6, e, null, t), e.lanes = n, e;
  }
  function Om(e) {
    var t = zt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function gu(e, t, n) {
    return t = zt(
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
  var Nm = /* @__PURE__ */ new WeakMap();
  function Ft(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = Nm.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: Sd(t)
      }, Nm.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Sd(t)
    };
  }
  var Ma = [], Da = 0, Ir = null, Lo = 0, $t = [], Wt = 0, cl = null, vn = 1, pn = "";
  function kn(e, t) {
    Ma[Da++] = Lo, Ma[Da++] = Ir, Ir = e, Lo = t;
  }
  function Am(e, t, n) {
    $t[Wt++] = vn, $t[Wt++] = pn, $t[Wt++] = cl, cl = e;
    var l = vn;
    e = pn;
    var o = 32 - kt(l) - 1;
    l &= ~(1 << o), n += 1;
    var r = 32 - kt(t) + o;
    if (30 < r) {
      var s = o - o % 5;
      r = (l & (1 << s) - 1).toString(32), l >>= s, o -= s, vn = 1 << 32 - kt(t) + o | n << o | l, pn = r + e;
    } else
      vn = 1 << r | n << o | l, pn = e;
  }
  function Fr(e) {
    e.return !== null && (kn(e, 1), Am(e, 1, 0));
  }
  function vu(e) {
    for (; e === Ir; )
      Ir = Ma[--Da], Ma[Da] = null, Lo = Ma[--Da], Ma[Da] = null;
    for (; e === cl; )
      cl = $t[--Wt], $t[Wt] = null, pn = $t[--Wt], $t[Wt] = null, vn = $t[--Wt], $t[Wt] = null;
  }
  function Rm(e, t) {
    $t[Wt++] = vn, $t[Wt++] = pn, $t[Wt++] = cl, vn = t.id, pn = t.overflow, cl = e;
  }
  var dt = null, Xe = null, Ce = !1, ul = null, en = !1, pu = Error(c(519));
  function sl(e) {
    var t = Error(
      c(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Bo(Ft(t, e)), pu;
  }
  function zm(e) {
    var t = e.stateNode, n = e.type, l = e.memoizedProps;
    switch (t[vt] = e, t[Rt] = l, n) {
      case "dialog":
        Oe("cancel", t), Oe("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Oe("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < rr.length; n++)
          Oe(rr[n], t);
        break;
      case "source":
        Oe("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Oe("error", t), Oe("load", t);
        break;
      case "details":
        Oe("toggle", t);
        break;
      case "input":
        Oe("invalid", t), Gd(
          t,
          l.value,
          l.defaultValue,
          l.checked,
          l.defaultChecked,
          l.type,
          l.name,
          !0
        );
        break;
      case "select":
        Oe("invalid", t);
        break;
      case "textarea":
        Oe("invalid", t), Qd(t, l.value, l.defaultValue, l.children);
    }
    n = l.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || l.suppressHydrationWarning === !0 || $g(t.textContent, n) ? (l.popover != null && (Oe("beforetoggle", t), Oe("toggle", t)), l.onScroll != null && Oe("scroll", t), l.onScrollEnd != null && Oe("scrollend", t), l.onClick != null && (t.onclick = gn), t = !0) : t = !1, t || sl(e, !0);
  }
  function $r(e) {
    for (dt = e.return; dt; )
      switch (dt.tag) {
        case 5:
        case 31:
        case 13:
          en = !1;
          return;
        case 27:
        case 3:
          en = !0;
          return;
        default:
          dt = dt.return;
      }
  }
  function ja(e) {
    if (e !== dt) return !1;
    if (!Ce) return $r(e), Ce = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || Ks(e.type, e.memoizedProps)), n = !n), n && Xe && sl(e), $r(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(317));
      Xe = p0(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(317));
      Xe = p0(e);
    } else
      t === 27 ? (t = Xe, Tl(e.type) ? (e = nf, nf = null, Xe = e) : Xe = t) : Xe = dt ? nn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Kl() {
    Xe = dt = null, Ce = !1;
  }
  function yu() {
    var e = ul;
    return e !== null && (jt === null ? jt = e : jt.push.apply(
      jt,
      e
    ), ul = null), e;
  }
  function Bo(e) {
    ul === null ? ul = [e] : ul.push(e);
  }
  var bu = At(null), Jl = null, Vn = null;
  function fl(e, t, n) {
    Le(bu, t._currentValue), t._currentValue = n;
  }
  function Yn(e) {
    e._currentValue = bu.current, Fe(bu);
  }
  function Wr(e, t, n) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function xu(e, t, n, l) {
    var o = e.child;
    for (o !== null && (o.return = e); o !== null; ) {
      var r = o.dependencies;
      if (r !== null) {
        var s = o.child;
        r = r.firstContext;
        e: for (; r !== null; ) {
          var g = r;
          r = o;
          for (var E = 0; E < t.length; E++)
            if (g.context === t[E]) {
              r.lanes |= n, g = r.alternate, g !== null && (g.lanes |= n), Wr(
                r.return,
                n,
                e
              ), l || (s = null);
              break e;
            }
          r = g.next;
        }
      } else if (o.tag === 18) {
        if (s = o.return, s === null) throw Error(c(341));
        s.lanes |= n, r = s.alternate, r !== null && (r.lanes |= n), Wr(s, n, e), s = null;
      } else
        o.tag === 13 && o.memoizedState !== null && o.memoizedState.dehydrated === null ? (o.lanes |= n, s = o.alternate, s !== null && (s.lanes |= n), Wr(
          o.return,
          n,
          e
        ), s = o.child, s = s !== null ? s.sibling : null) : s = o.child;
      if (s !== null) s.return = o;
      else
        for (s = o; s !== null; ) {
          if (s === e) {
            s = null;
            break;
          }
          if (o = s.sibling, o !== null) {
            o.return = s.return, s = o;
            break;
          }
          s = s.return;
        }
      o = s;
    }
  }
  function Pl(e, t, n, l) {
    e = null;
    for (var o = t, r = !1; o !== null; ) {
      if (!r) {
        if ((o.flags & 524288) !== 0) r = !0;
        else if ((o.flags & 262144) !== 0) break;
      }
      if (o.tag === 10) {
        var s = o.alternate;
        if (s === null) throw Error(c(387));
        if (s = s.memoizedProps, s !== null) {
          var g = o.type;
          Yt(o.pendingProps.value, s.value) || (e !== null ? e.push(g) : e = [g]);
        }
      } else if (o === Tr.current) {
        if (s = o.alternate, s === null) throw Error(c(387));
        s.memoizedState.memoizedState !== o.memoizedState.memoizedState && (e !== null ? e.push(oo) : e = [oo]);
      }
      o = o.return;
    }
    return e !== null && xu(
      t,
      e,
      n,
      l
    ), t.flags |= 262144, e !== null;
  }
  function ei(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Yt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Il(e) {
    Jl = e, Vn = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function pt(e) {
    return Mm(Jl, e);
  }
  function ti(e, t) {
    return Jl === null && Il(e), Mm(e, t);
  }
  function Mm(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, Vn === null) {
      if (e === null) throw Error(c(308));
      Vn = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Vn = Vn.next = t;
    return n;
  }
  var n1 = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(n, l) {
        e.push(l);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(n) {
        return n();
      });
    };
  }, l1 = a.unstable_scheduleCallback, a1 = a.unstable_NormalPriority, tt = {
    $$typeof: F,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function wu() {
    return {
      controller: new n1(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function ko(e) {
    e.refCount--, e.refCount === 0 && l1(a1, function() {
      e.controller.abort();
    });
  }
  function Dm(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var n = e.transitionTypes;
      for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var l = t[e];
        n.indexOf(l) === -1 && n.push(l);
      }
    }
  }
  var Vo = null;
  function o1(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var Yo = null, Su = 0, Fl = 0, Ua = null;
  function r1(e, t) {
    if (Yo === null) {
      var n = Yo = [];
      Su = 0, Fl = Bs(), Ua = {
        status: "pending",
        value: void 0,
        then: function(l) {
          n.push(l);
        }
      };
    }
    return Su++, t.then(jm, jm), t;
  }
  function jm() {
    if (--Su === 0 && (Vo = null, Yo !== null)) {
      Ua !== null && (Ua.status = "fulfilled");
      var e = Yo;
      Yo = null, Fl = 0, Ua = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function i1(e, t) {
    var n = [], l = {
      status: "pending",
      value: null,
      reason: null,
      then: function(o) {
        n.push(o);
      }
    };
    return e.then(
      function() {
        l.status = "fulfilled", l.value = t;
        for (var o = 0; o < n.length; o++) (0, n[o])(t);
      },
      function(o) {
        for (l.status = "rejected", l.reason = o, o = 0; o < n.length; o++)
          (0, n[o])(void 0);
      }
    ), l;
  }
  var Um = W.S;
  W.S = function(e, t) {
    if (Og = Lt(), typeof t == "object" && t !== null && typeof t.then == "function" && r1(e, t), Vo !== null)
      for (var n = Wa; n !== null; )
        Dm(n, Vo), n = n.next;
    if (n = e.types, n !== null) {
      for (var l = Wa; l !== null; )
        Dm(l, n), l = l.next;
      if (Fl !== 0) {
        l = Vo, l === null && (l = Vo = []);
        for (var o = 0; o < n.length; o++) {
          var r = n[o];
          l.indexOf(r) === -1 && l.push(r);
        }
      }
    }
    Um !== null && Um(e, t);
  };
  var $l = At(null);
  function Eu() {
    var e = $l.current;
    return e !== null ? e : Ge.pooledCache;
  }
  function ni(e, t) {
    t === null ? Le($l, $l.current) : Le($l, t.pool);
  }
  function Hm() {
    var e = Eu();
    return e === null ? null : { parent: tt._currentValue, pool: e };
  }
  var Ha = Error(c(460)), Cu = Error(c(474)), li = Error(c(542)), ai = { then: function() {
  } };
  function Lm(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Bm(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(gn, gn), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Vm(e), e === void 0 && !("reason" in t) ? Error(c(600)) : e;
      default:
        if (typeof t.status == "string") t.then(gn, gn);
        else {
          if (e = Ge, e !== null && 100 < e.shellSuspendCounter)
            throw Error(c(482));
          e = t, e.status = "pending", e.then(
            function(l) {
              if (t.status === "pending") {
                var o = t;
                o.status = "fulfilled", o.value = l;
              }
            },
            function(l) {
              if (t.status === "pending") {
                var o = t;
                o.status = "rejected", o.reason = l;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, Vm(e), e;
        }
        throw ea = t, Ha;
    }
  }
  function Wl(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (ea = n, Ha) : n;
    }
  }
  var ea = null;
  function km() {
    if (ea === null) throw Error(c(459));
    var e = ea;
    return ea = null, e;
  }
  function Vm(e) {
    if (e === Ha || e === li)
      throw Error(c(483));
  }
  var La = null, qo = 0;
  function oi(e) {
    var t = qo;
    return qo += 1, La === null && (La = []), Bm(La, e, t);
  }
  function dl(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function ri(e, t) {
    throw t.$$typeof === V ? Error(c(525)) : (e = Object.prototype.toString.call(t), Error(
      c(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Ym(e) {
    function t(z, T) {
      if (e) {
        var j = z.deletions;
        j === null ? (z.deletions = [T], z.flags |= 16) : j.push(T);
      }
    }
    function n(z, T) {
      if (!e) return null;
      for (; T !== null; )
        t(z, T), T = T.sibling;
      return null;
    }
    function l(z) {
      for (var T = /* @__PURE__ */ new Map(); z !== null; )
        z.key === null ? T.set(z.index, z) : T.set(z.key, z), z = z.sibling;
      return T;
    }
    function o(z, T) {
      return z = Bn(z, T), z.index = 0, z.sibling = null, z;
    }
    function r(z, T, j) {
      return z.index = j, e ? (j = z.alternate, j !== null ? (j = j.index, j < T ? (z.flags |= 2, T) : j) : (z.flags |= 134217730, T)) : (z.flags |= 1048576, T);
    }
    function s(z) {
      return e && z.alternate === null && (z.flags |= 134217730), z;
    }
    function g(z, T, j, Z) {
      return T === null || T.tag !== 6 ? (T = hu(j, z.mode, Z), T.return = z, T) : (T = o(T, j), T.return = z, T);
    }
    function E(z, T, j, Z) {
      var ie = j.type;
      return ie === fe ? (z = k(
        z,
        T,
        j.props.children,
        Z,
        j.key
      ), dl(z, j), z) : T !== null && (T.elementType === ie || typeof ie == "object" && ie !== null && ie.$$typeof === X && Wl(ie) === T.type) ? (T = o(T, j.props), dl(T, j), T.return = z, T) : (T = Pr(
        j.type,
        j.key,
        j.props,
        null,
        z.mode,
        Z
      ), dl(T, j), T.return = z, T);
    }
    function D(z, T, j, Z) {
      return T === null || T.tag !== 4 || T.stateNode.containerInfo !== j.containerInfo || T.stateNode.implementation !== j.implementation ? (T = gu(j, z.mode, Z), T.return = z, T) : (T = o(T, j.children || []), T.return = z, T);
    }
    function k(z, T, j, Z, ie) {
      return T === null || T.tag !== 7 ? (T = Zl(
        j,
        z.mode,
        Z,
        ie
      ), T.return = z, T) : (T = o(T, j), T.return = z, T);
    }
    function K(z, T, j) {
      if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
        return T = hu(
          "" + T,
          z.mode,
          j
        ), T.return = z, T;
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case ne:
            return j = Pr(
              T.type,
              T.key,
              T.props,
              null,
              z.mode,
              j
            ), dl(j, T), j.return = z, j;
          case ue:
            return T = gu(
              T,
              z.mode,
              j
            ), T.return = z, T;
          case X:
            return T = Wl(T), K(z, T, j);
        }
        if (ee(T) || le(T))
          return T = Zl(
            T,
            z.mode,
            j,
            null
          ), T.return = z, T;
        if (typeof T.then == "function")
          return K(z, oi(T), j);
        if (T.$$typeof === F)
          return K(
            z,
            ti(z, T),
            j
          );
        ri(z, T);
      }
      return null;
    }
    function A(z, T, j, Z) {
      var ie = T !== null ? T.key : null;
      if (typeof j == "string" && j !== "" || typeof j == "number" || typeof j == "bigint")
        return ie !== null ? null : g(z, T, "" + j, Z);
      if (typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case ne:
            return j.key === ie ? E(z, T, j, Z) : null;
          case ue:
            return j.key === ie ? D(z, T, j, Z) : null;
          case X:
            return j = Wl(j), A(z, T, j, Z);
        }
        if (ee(j) || le(j))
          return ie !== null ? null : k(z, T, j, Z, null);
        if (typeof j.then == "function")
          return A(
            z,
            T,
            oi(j),
            Z
          );
        if (j.$$typeof === F)
          return A(
            z,
            T,
            ti(z, j),
            Z
          );
        ri(z, j);
      }
      return null;
    }
    function H(z, T, j, Z, ie) {
      if (typeof Z == "string" && Z !== "" || typeof Z == "number" || typeof Z == "bigint")
        return z = z.get(j) || null, g(T, z, "" + Z, ie);
      if (typeof Z == "object" && Z !== null) {
        switch (Z.$$typeof) {
          case ne:
            return z = z.get(
              Z.key === null ? j : Z.key
            ) || null, E(T, z, Z, ie);
          case ue:
            return z = z.get(
              Z.key === null ? j : Z.key
            ) || null, D(T, z, Z, ie);
          case X:
            return Z = Wl(Z), H(
              z,
              T,
              j,
              Z,
              ie
            );
        }
        if (ee(Z) || le(Z))
          return z = z.get(j) || null, k(T, z, Z, ie, null);
        if (typeof Z.then == "function")
          return H(
            z,
            T,
            j,
            oi(Z),
            ie
          );
        if (Z.$$typeof === F)
          return H(
            z,
            T,
            j,
            ti(T, Z),
            ie
          );
        ri(T, Z);
      }
      return null;
    }
    function te(z, T, j, Z) {
      for (var ie = null, Re = null, he = T, pe = T = 0, at = null; he !== null && pe < j.length; pe++) {
        he.index > pe ? (at = he, he = null) : at = he.sibling;
        var Me = A(
          z,
          he,
          j[pe],
          Z
        );
        if (Me === null) {
          he === null && (he = at);
          break;
        }
        e && he && Me.alternate === null && t(z, he), T = r(Me, T, pe), Re === null ? ie = Me : Re.sibling = Me, Re = Me, he = at;
      }
      if (pe === j.length)
        return n(z, he), Ce && kn(z, pe), ie;
      if (he === null) {
        for (; pe < j.length; pe++)
          he = K(z, j[pe], Z), he !== null && (T = r(
            he,
            T,
            pe
          ), Re === null ? ie = he : Re.sibling = he, Re = he);
        return Ce && kn(z, pe), ie;
      }
      for (he = l(he); pe < j.length; pe++)
        at = H(
          he,
          z,
          pe,
          j[pe],
          Z
        ), at !== null && (e && (Me = at.alternate, Me !== null && he.delete(Me.key === null ? pe : Me.key)), T = r(
          at,
          T,
          pe
        ), Re === null ? ie = at : Re.sibling = at, Re = at);
      return e && he.forEach(function(zl) {
        return t(z, zl);
      }), Ce && kn(z, pe), ie;
    }
    function de(z, T, j, Z) {
      if (j == null) throw Error(c(151));
      for (var ie = null, Re = null, he = T, pe = T = 0, at = null, Me = j.next(); he !== null && !Me.done; pe++, Me = j.next()) {
        he.index > pe ? (at = he, he = null) : at = he.sibling;
        var zl = A(z, he, Me.value, Z);
        if (zl === null) {
          he === null && (he = at);
          break;
        }
        e && he && zl.alternate === null && t(z, he), T = r(zl, T, pe), Re === null ? ie = zl : Re.sibling = zl, Re = zl, he = at;
      }
      if (Me.done)
        return n(z, he), Ce && kn(z, pe), ie;
      if (he === null) {
        for (; !Me.done; pe++, Me = j.next())
          Me = K(z, Me.value, Z), Me !== null && (T = r(Me, T, pe), Re === null ? ie = Me : Re.sibling = Me, Re = Me);
        return Ce && kn(z, pe), ie;
      }
      for (he = l(he); !Me.done; pe++, Me = j.next())
        Me = H(he, z, pe, Me.value, Z), Me !== null && (e && (at = Me.alternate, at !== null && he.delete(
          at.key === null ? pe : at.key
        )), T = r(Me, T, pe), Re === null ? ie = Me : Re.sibling = Me, Re = Me);
      return e && he.forEach(function(Yx) {
        return t(z, Yx);
      }), Ce && kn(z, pe), ie;
    }
    function Ee(z, T, j, Z) {
      if (typeof j == "object" && j !== null && j.type === fe && j.key === null && j.props.ref === void 0 && (j = j.props.children), typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case ne:
            e: {
              for (var ie = j.key; T !== null; ) {
                if (T.key === ie) {
                  if (ie = j.type, ie === fe) {
                    if (T.tag === 7) {
                      n(
                        z,
                        T.sibling
                      ), Z = o(
                        T,
                        j.props.children
                      ), dl(Z, j), Z.return = z, z = Z;
                      break e;
                    }
                  } else if (T.elementType === ie || typeof ie == "object" && ie !== null && ie.$$typeof === X && Wl(ie) === T.type) {
                    n(
                      z,
                      T.sibling
                    ), Z = o(T, j.props), dl(Z, j), Z.return = z, z = Z;
                    break e;
                  }
                  n(z, T);
                  break;
                } else t(z, T);
                T = T.sibling;
              }
              j.type === fe ? (Z = Zl(
                j.props.children,
                z.mode,
                Z,
                j.key
              ), dl(Z, j), Z.return = z, z = Z) : (Z = Pr(
                j.type,
                j.key,
                j.props,
                null,
                z.mode,
                Z
              ), dl(Z, j), Z.return = z, z = Z);
            }
            return s(z);
          case ue:
            e: {
              for (ie = j.key; T !== null; ) {
                if (T.key === ie)
                  if (T.tag === 4 && T.stateNode.containerInfo === j.containerInfo && T.stateNode.implementation === j.implementation) {
                    n(
                      z,
                      T.sibling
                    ), Z = o(T, j.children || []), Z.return = z, z = Z;
                    break e;
                  } else {
                    n(z, T);
                    break;
                  }
                else t(z, T);
                T = T.sibling;
              }
              Z = gu(j, z.mode, Z), Z.return = z, z = Z;
            }
            return s(z);
          case X:
            return j = Wl(j), Ee(
              z,
              T,
              j,
              Z
            );
        }
        if (ee(j))
          return te(
            z,
            T,
            j,
            Z
          );
        if (le(j)) {
          if (ie = le(j), typeof ie != "function") throw Error(c(150));
          return j = ie.call(j), de(
            z,
            T,
            j,
            Z
          );
        }
        if (typeof j.then == "function")
          return Ee(
            z,
            T,
            oi(j),
            Z
          );
        if (j.$$typeof === F)
          return Ee(
            z,
            T,
            ti(z, j),
            Z
          );
        ri(z, j);
      }
      return typeof j == "string" && j !== "" || typeof j == "number" || typeof j == "bigint" ? (j = "" + j, T !== null && T.tag === 6 ? (n(z, T.sibling), Z = o(T, j), Z.return = z, z = Z) : (n(z, T), Z = hu(j, z.mode, Z), Z.return = z, z = Z), s(z)) : n(z, T);
    }
    return function(z, T, j, Z) {
      try {
        qo = 0;
        var ie = Ee(
          z,
          T,
          j,
          Z
        );
        return La = null, ie;
      } catch (he) {
        if (he === Ha || he === li) throw he;
        var Re = zt(29, he, null, z.mode);
        return Re.lanes = Z, Re.return = z, Re;
      } finally {
      }
    };
  }
  var ta = Ym(!0), qm = Ym(!1), ml = !1;
  function _u(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Tu(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function hl(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function gl(e, t, n) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (He & 2) !== 0) {
      var o = l.pending;
      return o === null ? t.next = t : (t.next = o.next, o.next = t), l.pending = t, t = Jr(e), _m(e, null, n), t;
    }
    return Kr(e, l, t, n), Jr(e);
  }
  function Go(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, n |= l, t.lanes = n, Ad(e, n);
    }
  }
  function Ou(e, t) {
    var n = e.updateQueue, l = e.alternate;
    if (l !== null && (l = l.updateQueue, n === l)) {
      var o = null, r = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var s = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          r === null ? o = r = s : r = r.next = s, n = n.next;
        } while (n !== null);
        r === null ? o = r = t : r = r.next = t;
      } else o = r = t;
      n = {
        baseState: l.baseState,
        firstBaseUpdate: o,
        lastBaseUpdate: r,
        shared: l.shared,
        callbacks: l.callbacks
      }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  var Nu = !1;
  function Xo() {
    if (Nu) {
      var e = Ua;
      if (e !== null) throw e;
    }
  }
  function Qo(e, t, n, l) {
    Nu = !1;
    var o = e.updateQueue;
    ml = !1;
    var r = o.firstBaseUpdate, s = o.lastBaseUpdate, g = o.shared.pending;
    if (g !== null) {
      o.shared.pending = null;
      var E = g, D = E.next;
      E.next = null, s === null ? r = D : s.next = D, s = E;
      var k = e.alternate;
      k !== null && (k = k.updateQueue, g = k.lastBaseUpdate, g !== s && (g === null ? k.firstBaseUpdate = D : g.next = D, k.lastBaseUpdate = E));
    }
    if (r !== null) {
      var K = o.baseState;
      s = 0, k = D = E = null, g = r;
      do {
        var A = g.lane & -536870913, H = A !== g.lane;
        if (H ? (Ae & A) === A : (l & A) === A) {
          A !== 0 && A === Fl && (Nu = !0), k !== null && (k = k.next = {
            lane: 0,
            tag: g.tag,
            payload: g.payload,
            callback: null,
            next: null
          });
          e: {
            var te = e, de = g;
            A = t;
            var Ee = n;
            switch (de.tag) {
              case 1:
                if (te = de.payload, typeof te == "function") {
                  K = te.call(Ee, K, A);
                  break e;
                }
                K = te;
                break e;
              case 3:
                te.flags = te.flags & -65537 | 128;
              case 0:
                if (te = de.payload, A = typeof te == "function" ? te.call(Ee, K, A) : te, A == null) break e;
                K = q({}, K, A);
                break e;
              case 2:
                ml = !0;
            }
          }
          A = g.callback, A !== null && (e.flags |= 64, H && (e.flags |= 8192), H = o.callbacks, H === null ? o.callbacks = [A] : H.push(A));
        } else
          H = {
            lane: A,
            tag: g.tag,
            payload: g.payload,
            callback: g.callback,
            next: null
          }, k === null ? (D = k = H, E = K) : k = k.next = H, s |= A;
        if (g = g.next, g === null) {
          if (g = o.shared.pending, g === null)
            break;
          H = g, g = H.next, H.next = null, o.lastBaseUpdate = H, o.shared.pending = null;
        }
      } while (!0);
      k === null && (E = K), o.baseState = E, o.firstBaseUpdate = D, o.lastBaseUpdate = k, r === null && (o.shared.lanes = 0), Sl |= s, e.lanes = s, e.memoizedState = K;
    }
  }
  function Gm(e, t) {
    if (typeof e != "function")
      throw Error(c(191, e));
    e.call(t);
  }
  function Xm(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        Gm(n[e], t);
  }
  var vl = At(null), ii = At(0);
  function Qm(e, t) {
    e = Zn, Le(ii, e), Le(vl, t), Zn = e | t.baseLanes;
  }
  function Au() {
    Le(ii, Zn), Le(vl, vl.current);
  }
  function Ru() {
    Zn = ii.current, Fe(vl), Fe(ii);
  }
  var yt = At(null), Ct = null;
  function pl(e) {
    var t = e.alternate;
    Le(bt, bt.current & 1), Le(yt, e), Ct === null && (t === null || vl.current !== null || t.memoizedState !== null) && (Ct = e);
  }
  function zu(e) {
    Le(bt, bt.current), Le(yt, e), Ct === null && (Ct = e);
  }
  function Zm(e) {
    e.tag === 22 ? (Le(bt, bt.current), Le(yt, e), Ct === null && (Ct = e)) : yl();
  }
  function yl() {
    Le(bt, bt.current), Le(yt, yt.current);
  }
  function qt(e) {
    Fe(yt), Ct === e && (Ct = null), Fe(bt);
  }
  var bt = At(0);
  function Zo(e, t) {
    Le(yt, yt.current), Le(bt, t);
  }
  function Mu(e) {
    Fe(bt), Fe(yt), Ct === e && (Ct = null);
  }
  function ci(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || ef(n) || tf(n)))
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
  var qn = 0, Se = null, qe = null, nt = null, ui = !1, Ba = !1, na = !1, si = 0, Ko = 0, ka = null, c1 = 0;
  function Pe() {
    throw Error(c(321));
  }
  function Du(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!Yt(e[n], t[n])) return !1;
    return !0;
  }
  function ju(e, t, n, l, o, r) {
    return qn = r, Se = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, W.H = e === null || e.memoizedState === null ? Ah : Rh, na = !1, r = n(l, o), na = !1, Ba && (r = Jm(
      t,
      n,
      l,
      o
    )), Km(e), r;
  }
  function Km(e) {
    W.H = pi;
    var t = qe !== null && qe.next !== null;
    if (qn = 0, nt = qe = Se = null, ui = !1, Ko = 0, ka = null, t) throw Error(c(300));
    e === null || lt || (e = e.dependencies, e !== null && ei(e) && (lt = !0));
  }
  function Jm(e, t, n, l) {
    Se = e;
    var o = 0;
    do {
      if (Ba && (ka = null), Ko = 0, Ba = !1, 25 <= o) throw Error(c(301));
      if (o += 1, nt = qe = null, e.updateQueue != null) {
        var r = e.updateQueue;
        r.lastEffect = null, r.events = null, r.stores = null, r.memoCache != null && (r.memoCache.index = 0);
      }
      W.H = v1, r = t(n, l);
    } while (Ba);
    return r;
  }
  function u1() {
    var e = W.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Jo(t) : t, e = e.useState()[0], (qe !== null ? qe.memoizedState : null) !== e && (Se.flags |= 1024), t;
  }
  function Uu() {
    var e = si !== 0;
    return si = 0, e;
  }
  function Hu(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function Lu(e) {
    if (ui) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      ui = !1;
    }
    qn = 0, nt = qe = Se = null, Ba = !1, Ko = si = 0, ka = null;
  }
  function Tt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return nt === null ? Se.memoizedState = nt = e : nt = nt.next = e, nt;
  }
  function $e() {
    if (qe === null) {
      var e = Se.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = qe.next;
    var t = nt === null ? Se.memoizedState : nt.next;
    if (t !== null)
      nt = t, qe = e;
    else {
      if (e === null)
        throw Se.alternate === null ? Error(c(467)) : Error(c(310));
      qe = e, e = {
        memoizedState: qe.memoizedState,
        baseState: qe.baseState,
        baseQueue: qe.baseQueue,
        queue: qe.queue,
        next: null
      }, nt === null ? Se.memoizedState = nt = e : nt = nt.next = e;
    }
    return nt;
  }
  function fi() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Jo(e) {
    var t = Ko;
    return Ko += 1, ka === null && (ka = []), e = Bm(ka, e, t), t = Se, (nt === null ? t.memoizedState : nt.next) === null && (t = t.alternate, W.H = t === null || t.memoizedState === null ? Ah : Rh), e;
  }
  function di(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Jo(e);
      if (e.$$typeof === Q) return;
      if (e.$$typeof === F) return pt(e);
    }
    throw Error(c(438, String(e)));
  }
  function Bu(e) {
    var t = null, n = Se.updateQueue;
    if (n !== null && (t = n.memoCache), t == null) {
      var l = Se.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (t = {
        data: l.data.map(function(o) {
          return o.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = fi(), Se.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), l = 0; l < e; l++)
        n[l] = Ze;
    return t.index++, n;
  }
  function Gn(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function mi(e) {
    var t = $e();
    return ku(t, qe, e);
  }
  function ku(e, t, n) {
    var l = e.queue;
    if (l === null) throw Error(c(311));
    l.lastRenderedReducer = n;
    var o = e.baseQueue, r = l.pending;
    if (r !== null) {
      if (o !== null) {
        var s = o.next;
        o.next = r.next, r.next = s;
      }
      t.baseQueue = o = r, l.pending = null;
    }
    if (r = e.baseState, o === null) e.memoizedState = r;
    else {
      t = o.next;
      var g = s = null, E = null, D = t, k = !1;
      do {
        var K = D.lane & -536870913;
        if (K !== D.lane ? (Ae & K) === K : (qn & K) === K) {
          var A = D.revertLane;
          if (A === 0)
            E !== null && (E = E.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: D.action,
              hasEagerState: D.hasEagerState,
              eagerState: D.eagerState,
              next: null
            }), K === Fl && (k = !0);
          else if ((qn & A) === A) {
            D = D.next, A === Fl && (k = !0);
            continue;
          } else
            K = {
              lane: 0,
              revertLane: D.revertLane,
              gesture: null,
              action: D.action,
              hasEagerState: D.hasEagerState,
              eagerState: D.eagerState,
              next: null
            }, E === null ? (g = E = K, s = r) : E = E.next = K, Se.lanes |= A, Sl |= A;
          K = D.action, na && n(r, K), r = D.hasEagerState ? D.eagerState : n(r, K);
        } else
          A = {
            lane: K,
            revertLane: D.revertLane,
            gesture: D.gesture,
            action: D.action,
            hasEagerState: D.hasEagerState,
            eagerState: D.eagerState,
            next: null
          }, E === null ? (g = E = A, s = r) : E = E.next = A, Se.lanes |= K, Sl |= K;
        D = D.next;
      } while (D !== null && D !== t);
      if (E === null ? s = r : E.next = g, !Yt(r, e.memoizedState) && (lt = !0, k && (n = Ua, n !== null)))
        throw n;
      e.memoizedState = r, e.baseState = s, e.baseQueue = E, l.lastRenderedState = r;
    }
    return o === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function Vu(e) {
    var t = $e(), n = t.queue;
    if (n === null) throw Error(c(311));
    n.lastRenderedReducer = e;
    var l = n.dispatch, o = n.pending, r = t.memoizedState;
    if (o !== null) {
      n.pending = null;
      var s = o = o.next;
      do
        r = e(r, s.action), s = s.next;
      while (s !== o);
      Yt(r, t.memoizedState) || (lt = !0), t.memoizedState = r, t.baseQueue === null && (t.baseState = r), n.lastRenderedState = r;
    }
    return [r, l];
  }
  function Pm(e, t, n) {
    var l = Se, o = $e(), r = Ce;
    if (r) {
      if (n === void 0) throw Error(c(407));
      n = n();
    } else n = t();
    var s = !Yt(
      (qe || o).memoizedState,
      n
    );
    if (s && (o.memoizedState = n, lt = !0), o = o.queue, Gu($m.bind(null, l, o, e), [
      e
    ]), e = o.getSnapshot !== t || s || nt !== null && (nt.memoizedState.tag & 1) !== 0, Va(
      e ? 9 : 8,
      { destroy: void 0 },
      Fm.bind(null, l, o, n, t),
      null
    ), e) {
      if (l.flags |= 2048, Ge === null) throw Error(c(349));
      r || (qn & 127) !== 0 || Im(l, t, n);
    }
    return n;
  }
  function Im(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Se.updateQueue, t === null ? (t = fi(), Se.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Fm(e, t, n, l) {
    t.value = n, t.getSnapshot = l, Wm(t) && eh(e);
  }
  function $m(e, t, n) {
    return n(function() {
      Wm(t) && eh(e);
    });
  }
  function Wm(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Yt(e, n);
    } catch {
      return !0;
    }
  }
  function eh(e) {
    var t = Ql(e, 2);
    t !== null && Ut(t, e, 2);
  }
  function Yu(e) {
    var t = Tt();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), na) {
        ol(!0);
        try {
          n();
        } finally {
          ol(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Gn,
      lastRenderedState: e
    }, t;
  }
  function th(e, t, n, l) {
    return e.baseState = n, ku(
      e,
      qe,
      typeof l == "function" ? l : Gn
    );
  }
  function s1(e, t, n, l, o) {
    if (vi(e)) throw Error(c(485));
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
        then: function(s) {
          r.listeners.push(s);
        }
      };
      W.T !== null ? n(!0) : r.isTransition = !1, l(r), n = t.pending, n === null ? (r.next = t.pending = r, nh(t, r)) : (r.next = n.next, t.pending = n.next = r);
    }
  }
  function nh(e, t) {
    var n = t.action, l = t.payload, o = e.state;
    if (t.isTransition) {
      var r = W.T, s = {};
      s.types = r !== null ? r.types : null, W.T = s;
      try {
        var g = n(o, l), E = W.S;
        E !== null && E(s, g), lh(e, t, g);
      } catch (D) {
        qu(e, t, D);
      } finally {
        r !== null && s.types !== null && (r.types = s.types), W.T = r;
      }
    } else
      try {
        r = n(o, l), lh(e, t, r);
      } catch (D) {
        qu(e, t, D);
      }
  }
  function lh(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(l) {
        ah(e, t, l);
      },
      function(l) {
        return qu(e, t, l);
      }
    ) : ah(e, t, n);
  }
  function ah(e, t, n) {
    t.status = "fulfilled", t.value = n, oh(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, nh(e, n)));
  }
  function qu(e, t, n) {
    var l = e.pending;
    if (e.pending = null, l !== null) {
      l = l.next;
      do
        t.status = "rejected", t.reason = n, oh(t), t = t.next;
      while (t !== l);
    }
    e.action = null;
  }
  function oh(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function rh(e, t) {
    return t;
  }
  function ih(e, t) {
    if (Ce) {
      var n = Ge.formState;
      if (n !== null) {
        e: {
          var l = Se;
          if (Ce) {
            if (Xe) {
              t: {
                for (var o = Xe, r = en; o.nodeType !== 8; ) {
                  if (!r) {
                    o = null;
                    break t;
                  }
                  if (o = nn(
                    o.nextSibling
                  ), o === null) {
                    o = null;
                    break t;
                  }
                }
                r = o.data, o = r === "F!" || r === "F" ? o : null;
              }
              if (o) {
                Xe = nn(
                  o.nextSibling
                ), l = o.data === "F!";
                break e;
              }
            }
            sl(l);
          }
          l = !1;
        }
        l && (t = n[0]);
      }
    }
    return n = Tt(), n.memoizedState = n.baseState = t, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: rh,
      lastRenderedState: t
    }, n.queue = l, n = Th.bind(
      null,
      Se,
      l
    ), l.dispatch = n, l = Yu(!1), r = Ju.bind(
      null,
      Se,
      !1,
      l.queue
    ), l = Tt(), o = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = o, n = s1.bind(
      null,
      Se,
      o,
      r,
      n
    ), o.dispatch = n, l.memoizedState = e, [t, n, !1];
  }
  function ch(e) {
    var t = $e();
    return uh(t, qe, e);
  }
  function uh(e, t, n) {
    if (t = ku(
      e,
      t,
      rh
    )[0], e = mi(Gn)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var l = Jo(t);
      } catch (s) {
        throw s === Ha ? li : s;
      }
    else l = t;
    t = $e();
    var o = t.queue, r = o.dispatch;
    return n !== t.memoizedState && (Se.flags |= 2048, Va(
      9,
      { destroy: void 0 },
      f1.bind(null, o, n),
      null
    )), [l, r, e];
  }
  function f1(e, t) {
    e.action = t;
  }
  function sh(e) {
    var t = $e(), n = qe;
    if (n !== null)
      return uh(t, n, e);
    $e(), t = t.memoizedState, n = $e();
    var l = n.queue.dispatch;
    return n.memoizedState = e, [t, l, !1];
  }
  function Va(e, t, n, l) {
    return e = { tag: e, create: n, deps: l, inst: t, next: null }, t = Se.updateQueue, t === null && (t = fi(), Se.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (l = n.next, n.next = e, e.next = l, t.lastEffect = e), e;
  }
  function fh() {
    return $e().memoizedState;
  }
  function hi(e, t, n, l) {
    var o = Tt();
    Se.flags |= e, o.memoizedState = Va(
      1 | t,
      { destroy: void 0 },
      n,
      l === void 0 ? null : l
    );
  }
  function gi(e, t, n, l) {
    var o = $e();
    l = l === void 0 ? null : l;
    var r = o.memoizedState.inst;
    qe !== null && l !== null && Du(l, qe.memoizedState.deps) ? o.memoizedState = Va(t, r, n, l) : (Se.flags |= e, o.memoizedState = Va(
      1 | t,
      r,
      n,
      l
    ));
  }
  function dh(e, t) {
    hi(8390656, 8, e, t);
  }
  function Gu(e, t) {
    gi(2048, 8, e, t);
  }
  function d1(e) {
    Se.flags |= 4;
    var t = Se.updateQueue;
    if (t === null)
      t = fi(), Se.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function mh(e) {
    var t = $e().memoizedState;
    return d1({ ref: t, nextImpl: e }), function() {
      if ((He & 2) !== 0) throw Error(c(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function hh(e, t) {
    return gi(4, 2, e, t);
  }
  function gh(e, t) {
    return gi(4, 4, e, t);
  }
  function vh(e, t) {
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
  function ph(e, t, n) {
    n = n != null ? n.concat([e]) : null, gi(4, 4, vh.bind(null, t, e), n);
  }
  function Xu() {
  }
  function yh(e, t) {
    var n = $e();
    t = t === void 0 ? null : t;
    var l = n.memoizedState;
    return t !== null && Du(t, l[1]) ? l[0] : (n.memoizedState = [e, t], e);
  }
  function bh(e, t) {
    var n = $e();
    t = t === void 0 ? null : t;
    var l = n.memoizedState;
    if (t !== null && Du(t, l[1]))
      return l[0];
    if (l = e(), na) {
      ol(!0);
      try {
        e();
      } finally {
        ol(!1);
      }
    }
    return n.memoizedState = [l, t], l;
  }
  function Qu(e, t, n) {
    return n === void 0 || (qn & 1073741824) !== 0 && (Ae & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = Ag(), Se.lanes |= e, Sl |= e, n);
  }
  function xh(e, t, n, l) {
    return Yt(n, t) ? n : vl.current !== null ? (e = Qu(e, n, l), Yt(e, t) || (lt = !0), e) : (qn & 106) === 0 || (qn & 1073741824) !== 0 && (Ae & 261930) === 0 ? (lt = !0, e.memoizedState = n) : (e = Ag(), Se.lanes |= e, Sl |= e, t);
  }
  function wh(e, t, n, l, o) {
    var r = ae.p;
    ae.p = r !== 0 && 8 > r ? r : 8;
    var s = W.T, g = {};
    g.types = s !== null ? s.types : null, W.T = g, Ju(e, !1, t, n);
    try {
      var E = o(), D = W.S;
      if (D !== null && D(g, E), E !== null && typeof E == "object" && typeof E.then == "function") {
        var k = i1(
          E,
          l
        );
        Po(
          e,
          t,
          k,
          Zt(e)
        );
      } else
        Po(
          e,
          t,
          l,
          Zt(e)
        );
    } catch (K) {
      Po(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: K },
        Zt()
      );
    } finally {
      ae.p = r, s !== null && g.types !== null && (s.types = g.types), W.T = s;
    }
  }
  function m1() {
  }
  function Zu(e, t, n, l) {
    if (e.tag !== 5) throw Error(c(476));
    var o = Sh(e).queue;
    wh(
      e,
      o,
      t,
      ye,
      n === null ? m1 : function() {
        return Eh(e), n(l);
      }
    );
  }
  function Sh(e) {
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
        lastRenderedReducer: Gn,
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
        lastRenderedReducer: Gn,
        lastRenderedState: n
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Eh(e) {
    var t = Sh(e);
    t.next === null && (t = e.alternate.memoizedState), Po(
      e,
      t.next.queue,
      {},
      Zt()
    );
  }
  function Ku() {
    return pt(oo);
  }
  function Ch() {
    return $e().memoizedState;
  }
  function _h() {
    return $e().memoizedState;
  }
  function h1(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = Zt();
          e = hl(n);
          var l = gl(t, e, n);
          l !== null && (Ut(l, t, n), Go(l, t, n)), t = { cache: wu() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function g1(e, t, n) {
    var l = Zt();
    n = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, vi(e) ? Oh(t, n) : (n = du(e, t, n, l), n !== null && (Ut(n, e, l), Nh(n, t, l)));
  }
  function Th(e, t, n) {
    var l = Zt();
    Po(e, t, n, l);
  }
  function Po(e, t, n, l) {
    var o = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (vi(e)) Oh(t, o);
    else {
      var r = e.alternate;
      if (e.lanes === 0 && (r === null || r.lanes === 0) && (r = t.lastRenderedReducer, r !== null))
        try {
          var s = t.lastRenderedState, g = r(s, n);
          if (o.hasEagerState = !0, o.eagerState = g, Yt(g, s))
            return Kr(e, t, o, 0), Ge === null && Zr(), !1;
        } catch {
        } finally {
        }
      if (n = du(e, t, o, l), n !== null)
        return Ut(n, e, l), Nh(n, t, l), !0;
    }
    return !1;
  }
  function Ju(e, t, n, l) {
    if (l = {
      lane: 2,
      revertLane: Bs(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, vi(e)) {
      if (t) throw Error(c(479));
    } else
      t = du(
        e,
        n,
        l,
        2
      ), t !== null && Ut(t, e, 2);
  }
  function vi(e) {
    var t = e.alternate;
    return e === Se || t !== null && t === Se;
  }
  function Oh(e, t) {
    Ba = ui = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Nh(e, t, n) {
    if ((n & 4194048) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, n |= l, t.lanes = n, Ad(e, n);
    }
  }
  var pi = {
    readContext: pt,
    use: di,
    useCallback: Pe,
    useContext: Pe,
    useEffect: Pe,
    useImperativeHandle: Pe,
    useLayoutEffect: Pe,
    useInsertionEffect: Pe,
    useMemo: Pe,
    useReducer: Pe,
    useRef: Pe,
    useState: Pe,
    useDebugValue: Pe,
    useDeferredValue: Pe,
    useTransition: Pe,
    useSyncExternalStore: Pe,
    useId: Pe,
    useHostTransitionStatus: Pe,
    useFormState: Pe,
    useActionState: Pe,
    useOptimistic: Pe,
    useMemoCache: Pe,
    useCacheRefresh: Pe,
    useEffectEvent: Pe
  }, Ah = {
    readContext: pt,
    use: di,
    useCallback: function(e, t) {
      return Tt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: pt,
    useEffect: dh,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, hi(
        4194308,
        4,
        vh.bind(null, t, e),
        n
      );
    },
    useLayoutEffect: function(e, t) {
      return hi(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      hi(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var n = Tt();
      t = t === void 0 ? null : t;
      var l = e();
      if (na) {
        ol(!0);
        try {
          e();
        } finally {
          ol(!1);
        }
      }
      return n.memoizedState = [l, t], l;
    },
    useReducer: function(e, t, n) {
      var l = Tt();
      if (n !== void 0) {
        var o = n(t);
        if (na) {
          ol(!0);
          try {
            n(t);
          } finally {
            ol(!1);
          }
        }
      } else o = t;
      return l.memoizedState = l.baseState = o, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: o
      }, l.queue = e, e = e.dispatch = g1.bind(
        null,
        Se,
        e
      ), [l.memoizedState, e];
    },
    useRef: function(e) {
      var t = Tt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Yu(e);
      var t = e.queue, n = Th.bind(null, Se, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: Xu,
    useDeferredValue: function(e, t) {
      var n = Tt();
      return Qu(n, e, t);
    },
    useTransition: function() {
      var e = Yu(!1);
      return e = wh.bind(
        null,
        Se,
        e.queue,
        !0,
        !1
      ), Tt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var l = Se, o = Tt();
      if (Ce) {
        if (n === void 0)
          throw Error(c(407));
        n = n();
      } else {
        if (n = t(), Ge === null)
          throw Error(c(349));
        (Ae & 127) !== 0 || Im(l, t, n);
      }
      o.memoizedState = n;
      var r = { value: n, getSnapshot: t };
      return o.queue = r, dh($m.bind(null, l, r, e), [
        e
      ]), l.flags |= 2048, Va(
        9,
        { destroy: void 0 },
        Fm.bind(
          null,
          l,
          r,
          n,
          t
        ),
        null
      ), n;
    },
    useId: function() {
      var e = Tt(), t = Ge.identifierPrefix;
      if (Ce) {
        var n = pn, l = vn;
        n = (l & ~(1 << 32 - kt(l) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = si++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = c1++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Ku,
    useFormState: ih,
    useActionState: ih,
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
      return t.queue = n, t = Ju.bind(
        null,
        Se,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: Bu,
    useCacheRefresh: function() {
      return Tt().memoizedState = h1.bind(
        null,
        Se
      );
    },
    useEffectEvent: function(e) {
      var t = Tt(), n = { impl: e };
      return t.memoizedState = n, function() {
        if ((He & 2) !== 0)
          throw Error(c(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, Rh = {
    readContext: pt,
    use: di,
    useCallback: yh,
    useContext: pt,
    useEffect: Gu,
    useImperativeHandle: ph,
    useInsertionEffect: hh,
    useLayoutEffect: gh,
    useMemo: bh,
    useReducer: mi,
    useRef: fh,
    useState: function() {
      return mi(Gn);
    },
    useDebugValue: Xu,
    useDeferredValue: function(e, t) {
      var n = $e();
      return xh(
        n,
        qe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = mi(Gn)[0], t = $e().memoizedState;
      return [
        typeof e == "boolean" ? e : Jo(e),
        t
      ];
    },
    useSyncExternalStore: Pm,
    useId: Ch,
    useHostTransitionStatus: Ku,
    useFormState: ch,
    useActionState: ch,
    useOptimistic: function(e, t) {
      var n = $e();
      return th(n, qe, e, t);
    },
    useMemoCache: Bu,
    useCacheRefresh: _h,
    useEffectEvent: mh
  }, v1 = {
    readContext: pt,
    use: di,
    useCallback: yh,
    useContext: pt,
    useEffect: Gu,
    useImperativeHandle: ph,
    useInsertionEffect: hh,
    useLayoutEffect: gh,
    useMemo: bh,
    useReducer: Vu,
    useRef: fh,
    useState: function() {
      return Vu(Gn);
    },
    useDebugValue: Xu,
    useDeferredValue: function(e, t) {
      var n = $e();
      return qe === null ? Qu(n, e, t) : xh(
        n,
        qe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Vu(Gn)[0], t = $e().memoizedState;
      return [
        typeof e == "boolean" ? e : Jo(e),
        t
      ];
    },
    useSyncExternalStore: Pm,
    useId: Ch,
    useHostTransitionStatus: Ku,
    useFormState: sh,
    useActionState: sh,
    useOptimistic: function(e, t) {
      var n = $e();
      return qe !== null ? th(n, qe, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: Bu,
    useCacheRefresh: _h,
    useEffectEvent: mh
  };
  function Pu(e, t, n, l) {
    t = e.memoizedState, n = n(l, t), n = n == null ? t : q({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Iu = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var l = Zt(), o = hl(l);
      o.payload = t, n != null && (o.callback = n), t = gl(e, o, l), t !== null && (Ut(t, e, l), Go(t, e, l));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var l = Zt(), o = hl(l);
      o.tag = 1, o.payload = t, n != null && (o.callback = n), t = gl(e, o, l), t !== null && (Ut(t, e, l), Go(t, e, l));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = Zt(), l = hl(n);
      l.tag = 2, t != null && (l.callback = t), t = gl(e, l, n), t !== null && (Ut(t, e, n), Go(t, e, n));
    }
  };
  function zh(e, t, n, l, o, r, s) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, r, s) : t.prototype && t.prototype.isPureReactComponent ? !Uo(n, l) || !Uo(o, r) : !0;
  }
  function Mh(e, t, n, l) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, l), t.state !== e && Iu.enqueueReplaceState(t, t.state, null);
  }
  function la(e, t) {
    var n = t;
    if ("ref" in t) {
      n = {};
      for (var l in t)
        l !== "ref" && (n[l] = t[l]);
    }
    if (e = e.defaultProps) {
      n === t && (n = q({}, n));
      for (var o in e)
        n[o] === void 0 && (n[o] = e[o]);
    }
    return n;
  }
  function Dh(e) {
    Qr(e);
  }
  function jh(e) {
    console.error(e);
  }
  function Uh(e) {
    Qr(e);
  }
  function yi(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function Hh(e, t, n) {
    try {
      var l = e.onCaughtError;
      l(n.value, {
        componentStack: n.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (o) {
      setTimeout(function() {
        throw o;
      });
    }
  }
  function Fu(e, t, n) {
    return n = hl(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      yi(e, t);
    }, n;
  }
  function Lh(e) {
    return e = hl(e), e.tag = 3, e;
  }
  function Bh(e, t, n, l) {
    var o = n.type.getDerivedStateFromError;
    if (typeof o == "function") {
      var r = l.value;
      e.payload = function() {
        return o(r);
      }, e.callback = function() {
        Hh(t, n, l);
      };
    }
    var s = n.stateNode;
    s !== null && typeof s.componentDidCatch == "function" && (e.callback = function() {
      Hh(t, n, l), typeof o != "function" && (El === null ? El = /* @__PURE__ */ new Set([this]) : El.add(this));
      var g = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: g !== null ? g : ""
      });
    });
  }
  function p1(e, t, n, l, o) {
    if (n.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (t = n.alternate, t !== null && Pl(
        t,
        n,
        o,
        !0
      ), n = yt.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return Ct === null ? ki() : n.alternate === null && Ie === 0 && (Ie = 3), n.flags &= -257, n.flags |= 65536, n.lanes = o, l === ai ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([l]) : t.add(l), Us(e, l, o)), !1;
          case 22:
            return n.flags |= 65536, l === ai ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([l]) : n.add(l)), Us(e, l, o)), !1;
        }
        throw Error(c(435, n.tag));
      }
      return Us(e, l, o), ki(), !1;
    }
    if (Ce)
      return t = yt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = o, l !== pu && (e = Error(c(422), { cause: l }), Bo(Ft(e, n)))) : (l !== pu && (t = Error(c(423), {
        cause: l
      }), Bo(
        Ft(t, n)
      )), e = e.current.alternate, e.flags |= 65536, o &= -o, e.lanes |= o, l = Ft(l, n), o = Fu(
        e.stateNode,
        l,
        o
      ), Ou(e, o), Ie !== 4 && (Ie = 2)), !1;
    var r = Error(c(520), { cause: l });
    if (r = Ft(r, n), lr === null ? lr = [r] : lr.push(r), Ie !== 4 && (Ie = 2), t === null) return !0;
    l = Ft(l, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = o & -o, n.lanes |= e, e = Fu(n.stateNode, l, e), Ou(n, e), !1;
        case 1:
          if (t = n.type, r = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || r !== null && typeof r.componentDidCatch == "function" && (El === null || !El.has(r))))
            return n.flags |= 65536, o &= -o, n.lanes |= o, o = Lh(o), Bh(
              o,
              e,
              n,
              l
            ), Ou(n, o), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var $u = Error(c(461)), lt = !1;
  function it(e, t, n, l) {
    t.child = e === null ? qm(t, null, n, l) : ta(
      t,
      e.child,
      n,
      l
    );
  }
  function kh(e, t, n, l, o) {
    n = n.render;
    var r = t.ref;
    if ("ref" in l) {
      var s = {};
      for (var g in l)
        g !== "ref" && (s[g] = l[g]);
    } else s = l;
    return Il(t), l = ju(
      e,
      t,
      n,
      s,
      r,
      o
    ), g = Uu(), e !== null && !lt ? (Hu(e, t, o), Xn(e, t, o)) : (Ce && g && Fr(t), t.flags |= 1, it(e, t, l, o), t.child);
  }
  function Vh(e, t, n, l, o) {
    if (e === null) {
      var r = n.type;
      return typeof r == "function" && !mu(r) && r.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = r, Yh(
        e,
        t,
        r,
        l,
        o
      )) : (e = Pr(
        n.type,
        null,
        l,
        t,
        t.mode,
        o
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (r = e.child, !rs(e, o)) {
      var s = r.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Uo, n(s, l) && e.ref === t.ref)
        return Xn(e, t, o);
    }
    return t.flags |= 1, e = Bn(r, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Yh(e, t, n, l, o) {
    if (e !== null) {
      var r = e.memoizedProps;
      if (Uo(r, l) && e.ref === t.ref)
        if (lt = !1, t.pendingProps = l = r, rs(e, o))
          (e.flags & 131072) !== 0 && (lt = !0);
        else
          return t.lanes = e.lanes, Xn(e, t, o);
    }
    return Wu(
      e,
      t,
      n,
      l,
      o
    );
  }
  function qh(e, t, n, l) {
    var o = l.children, r = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (r = r !== null ? r.baseLanes | n : n, e !== null) {
          for (l = t.child = e.child, o = 0; l !== null; )
            o = o | l.lanes | l.childLanes, l = l.sibling;
          l = o & ~r;
        } else l = 0, t.child = null;
        return Gh(
          e,
          t,
          r,
          n,
          l
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && ni(
          t,
          r !== null ? r.cachePool : null
        ), r !== null ? Qm(t, r) : Au(), Zm(t);
      else
        return l = t.lanes = 536870912, Gh(
          e,
          t,
          r !== null ? r.baseLanes | n : n,
          n,
          l
        );
    } else
      r !== null ? (ni(t, r.cachePool), Qm(t, r), yl(), t.memoizedState = null) : (e !== null && ni(t, null), Au(), yl());
    return it(e, t, o, n), t.child;
  }
  function Io(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Gh(e, t, n, l, o) {
    var r = Eu();
    return r = r === null ? null : { parent: tt._currentValue, pool: r }, t.memoizedState = {
      baseLanes: n,
      cachePool: r
    }, e !== null && ni(t, null), Au(), Zm(t), e !== null && Pl(e, t, l, !0), t.childLanes = o, null;
  }
  function bi(e, t) {
    return t = xi(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Xh(e, t, n) {
    return ta(t, e.child, null, n), e = bi(t, t.pendingProps), e.flags |= 2, qt(t), t.memoizedState = null, e;
  }
  function y1(e, t, n) {
    var l = t.pendingProps, o = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (Ce) {
        if (l.mode === "hidden")
          return e = bi(t, l), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, Io(null, e);
        if (zu(t), (e = Xe) ? (e = v0(
          e,
          en
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: cl !== null ? { id: vn, overflow: pn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Om(e), n.return = t, t.child = n, dt = t, Xe = null)) : e = null, e === null) throw sl(t);
        return t.lanes = 536870912, null;
      }
      return bi(t, l);
    }
    var r = e.memoizedState;
    if (r !== null) {
      var s = r.dehydrated;
      if (zu(t), o)
        if (t.flags & 256)
          t.flags &= -257, t = Xh(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(c(558));
      else if (lt || Pl(e, t, n, !1), o = (n & e.childLanes) !== 0, lt || o) {
        if (vl.current === null) {
          if (l = Ge, l !== null && (s = Rd(l, n), s !== 0 && s !== r.retryLane))
            throw r.retryLane = s, Ql(e, s), Ut(l, e, s), $u;
          ki();
        }
        t = Xh(
          e,
          t,
          n
        );
      } else
        e = r.treeContext, Xe = nn(s.nextSibling), dt = t, Ce = !0, ul = null, en = !1, e !== null && Rm(t, e), t = bi(t, l), t.flags |= 134221824;
      return t;
    }
    return e = Bn(e.child, {
      mode: l.mode,
      children: l.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Ya(e, t) {
    var n = t.ref;
    if (n === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(c(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function Wu(e, t, n, l, o) {
    return Il(t), n = ju(
      e,
      t,
      n,
      l,
      void 0,
      o
    ), l = Uu(), e !== null && !lt ? (Hu(e, t, o), Xn(e, t, o)) : (Ce && l && Fr(t), t.flags |= 1, it(e, t, n, o), t.child);
  }
  function Qh(e, t, n, l, o, r) {
    return Il(t), t.updateQueue = null, n = Jm(
      t,
      l,
      n,
      o
    ), Km(e), l = Uu(), e !== null && !lt ? (Hu(e, t, r), Xn(e, t, r)) : (Ce && l && Fr(t), t.flags |= 1, it(e, t, n, r), t.child);
  }
  function Zh(e, t, n, l, o) {
    if (Il(t), t.stateNode === null) {
      var r = za, s = n.contextType;
      typeof s == "object" && s !== null && (r = pt(s)), r = new n(l, r), t.memoizedState = r.state !== null && r.state !== void 0 ? r.state : null, r.updater = Iu, t.stateNode = r, r._reactInternals = t, r = t.stateNode, r.props = l, r.state = t.memoizedState, r.refs = {}, _u(t), s = n.contextType, r.context = typeof s == "object" && s !== null ? pt(s) : za, r.state = t.memoizedState, s = n.getDerivedStateFromProps, typeof s == "function" && (Pu(
        t,
        n,
        s,
        l
      ), r.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof r.getSnapshotBeforeUpdate == "function" || typeof r.UNSAFE_componentWillMount != "function" && typeof r.componentWillMount != "function" || (s = r.state, typeof r.componentWillMount == "function" && r.componentWillMount(), typeof r.UNSAFE_componentWillMount == "function" && r.UNSAFE_componentWillMount(), s !== r.state && Iu.enqueueReplaceState(r, r.state, null), Qo(t, l, r, o), Xo(), r.state = t.memoizedState), typeof r.componentDidMount == "function" && (t.flags |= 4194308), l = !0;
    } else if (e === null) {
      r = t.stateNode;
      var g = t.memoizedProps, E = la(n, g);
      r.props = E;
      var D = r.context, k = n.contextType;
      s = za, typeof k == "object" && k !== null && (s = pt(k));
      var K = n.getDerivedStateFromProps;
      k = typeof K == "function" || typeof r.getSnapshotBeforeUpdate == "function", g = t.pendingProps !== g, k || typeof r.UNSAFE_componentWillReceiveProps != "function" && typeof r.componentWillReceiveProps != "function" || (g || D !== s) && Mh(
        t,
        r,
        l,
        s
      ), ml = !1;
      var A = t.memoizedState;
      r.state = A, Qo(t, l, r, o), Xo(), D = t.memoizedState, g || A !== D || ml ? (typeof K == "function" && (Pu(
        t,
        n,
        K,
        l
      ), D = t.memoizedState), (E = ml || zh(
        t,
        n,
        E,
        l,
        A,
        D,
        s
      )) ? (k || typeof r.UNSAFE_componentWillMount != "function" && typeof r.componentWillMount != "function" || (typeof r.componentWillMount == "function" && r.componentWillMount(), typeof r.UNSAFE_componentWillMount == "function" && r.UNSAFE_componentWillMount()), typeof r.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof r.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = D), r.props = l, r.state = D, r.context = s, l = E) : (typeof r.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      r = t.stateNode, Tu(e, t), s = t.memoizedProps, k = la(n, s), r.props = k, K = t.pendingProps, A = r.context, D = n.contextType, E = za, typeof D == "object" && D !== null && (E = pt(D)), g = n.getDerivedStateFromProps, (D = typeof g == "function" || typeof r.getSnapshotBeforeUpdate == "function") || typeof r.UNSAFE_componentWillReceiveProps != "function" && typeof r.componentWillReceiveProps != "function" || (s !== K || A !== E) && Mh(
        t,
        r,
        l,
        E
      ), ml = !1, A = t.memoizedState, r.state = A, Qo(t, l, r, o), Xo();
      var H = t.memoizedState;
      s !== K || A !== H || ml || e !== null && e.dependencies !== null && ei(e.dependencies) ? (typeof g == "function" && (Pu(
        t,
        n,
        g,
        l
      ), H = t.memoizedState), (k = ml || zh(
        t,
        n,
        k,
        l,
        A,
        H,
        E
      ) || e !== null && e.dependencies !== null && ei(e.dependencies)) ? (D || typeof r.UNSAFE_componentWillUpdate != "function" && typeof r.componentWillUpdate != "function" || (typeof r.componentWillUpdate == "function" && r.componentWillUpdate(l, H, E), typeof r.UNSAFE_componentWillUpdate == "function" && r.UNSAFE_componentWillUpdate(
        l,
        H,
        E
      )), typeof r.componentDidUpdate == "function" && (t.flags |= 4), typeof r.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof r.componentDidUpdate != "function" || s === e.memoizedProps && A === e.memoizedState || (t.flags |= 4), typeof r.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && A === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = H), r.props = l, r.state = H, r.context = E, l = k) : (typeof r.componentDidUpdate != "function" || s === e.memoizedProps && A === e.memoizedState || (t.flags |= 4), typeof r.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && A === e.memoizedState || (t.flags |= 1024), l = !1);
    }
    return r = l, Ya(e, t), l = (t.flags & 128) !== 0, r || l ? (r = t.stateNode, n = l && typeof n.getDerivedStateFromError != "function" ? null : r.render(), t.flags |= 1, e !== null && l ? (t.child = ta(
      t,
      e.child,
      null,
      o
    ), t.child = ta(
      t,
      null,
      n,
      o
    )) : it(e, t, n, o), t.memoizedState = r.state, e = t.child) : e = Xn(
      e,
      t,
      o
    ), e;
  }
  function Kh(e, t, n, l) {
    return Kl(), t.flags |= 256, it(e, t, n, l), t.child;
  }
  var es = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function ts(e) {
    return { baseLanes: e, cachePool: Hm() };
  }
  function ns(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= Qt), e;
  }
  function Jh(e, t, n) {
    var l = t.pendingProps, o = !1, r = (t.flags & 128) !== 0, s;
    if ((s = r) || (s = e !== null && e.memoizedState === null ? !1 : (bt.current & 2) !== 0), s && (o = !0, t.flags &= -129), s = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (Ce) {
        if (o ? pl(t) : yl(), (e = Xe) ? (e = v0(
          e,
          en
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: cl !== null ? { id: vn, overflow: pn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Om(e), n.return = t, t.child = n, dt = t, Xe = null)) : e = null, e === null) throw sl(t);
        return tf(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return r = l.children, l = l.fallback, o ? (yl(), o = t.mode, r = xi(
        { mode: "hidden", children: r },
        o
      ), l = Zl(
        l,
        o,
        n,
        null
      ), r.return = t, l.return = t, r.sibling = l, t.child = r, l = t.child, l.memoizedState = ts(n), l.childLanes = ns(
        e,
        s,
        n
      ), t.memoizedState = es, Io(null, l)) : (pl(t), ls(t, r));
    }
    var g = e.memoizedState;
    if (g !== null) {
      var E = g.dehydrated;
      if (E !== null)
        return b1(
          e,
          t,
          r,
          s,
          l,
          E,
          g,
          n
        );
    }
    return o ? (yl(), o = l.fallback, r = t.mode, g = e.child, E = g.sibling, l = Bn(g, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = g.subtreeFlags & 1206910976, E !== null ? o = Bn(E, o) : (o = Zl(
      o,
      r,
      n,
      null
    ), o.flags |= 2), o.return = t, l.return = t, l.sibling = o, t.child = l, Io(null, l), l = t.child, o = e.child.memoizedState, o === null ? o = ts(n) : (r = o.cachePool, r !== null ? (g = tt._currentValue, r = r.parent !== g ? { parent: g, pool: g } : r) : r = Hm(), o = {
      baseLanes: o.baseLanes | n,
      cachePool: r
    }), l.memoizedState = o, l.childLanes = ns(
      e,
      s,
      n
    ), t.memoizedState = es, Io(e.child, l)) : (pl(t), n = e.child, e = n.sibling, n = Bn(n, {
      mode: "visible",
      children: l.children
    }), n.return = t, n.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n);
  }
  function ls(e, t) {
    return t = xi(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function xi(e, t) {
    return e = zt(22, e, null, t), e.lanes = 0, e;
  }
  function wi(e, t, n) {
    return ta(t, e.child, null, n), e = ls(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function b1(e, t, n, l, o, r, s, g) {
    if (n)
      return t.flags & 256 ? (pl(t), t.flags &= -257, wi(
        e,
        t,
        g
      )) : t.memoizedState !== null ? (yl(), t.child = e.child, t.flags |= 128, null) : (yl(), r = o.fallback, s = t.mode, o = xi(
        { mode: "visible", children: o.children },
        s
      ), r = Zl(
        r,
        s,
        g,
        null
      ), r.flags |= 2, o.return = t, r.return = t, o.sibling = r, t.child = o, ta(t, e.child, null, g), o = t.child, o.memoizedState = ts(g), o.childLanes = ns(
        e,
        l,
        g
      ), t.memoizedState = es, Io(null, o));
    if (pl(t), tf(r)) {
      if (l = r.nextSibling && r.nextSibling.dataset, l) var E = l.dgst;
      return l = E, l !== "" && (o = Error(c(419)), o.stack = "", o.digest = l, Bo({ value: o, source: null, stack: null })), wi(
        e,
        t,
        g
      );
    }
    if (lt || Pl(e, t, g, !1), l = (g & e.childLanes) !== 0, lt || l) {
      if (vl.current !== null)
        return wi(
          e,
          t,
          g
        );
      if (l = Ge, l !== null && (o = Rd(
        l,
        g
      ), o !== 0 && o !== s.retryLane))
        throw s.retryLane = o, Ql(e, o), Ut(l, e, o), $u;
      return ef(r) || ki(), wi(
        e,
        t,
        g
      );
    }
    return ef(r) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, Xe = nn(r.nextSibling), dt = t, Ce = !0, ul = null, en = !1, e !== null && Rm(t, e), t = ls(
      t,
      o.children
    ), t.flags |= 134221824, t);
  }
  function Ph(e, t, n) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), Wr(e.return, t, n);
  }
  function Ih(e) {
    for (var t = null; e !== null; ) {
      var n = e.alternate;
      n !== null && ci(n) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Si(e, t, n, l, o, r) {
    var s = e.memoizedState;
    s === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: n,
      tailMode: o,
      treeForkCount: r
    } : (s.isBackwards = t, s.rendering = null, s.renderingStartTime = 0, s.last = l, s.tail = n, s.tailMode = o, s.treeForkCount = r);
  }
  function as(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var n = t.sibling;
      t.sibling = e.child, e.child = t, t = n;
    }
  }
  function os(e, t, n) {
    var l = t.pendingProps, o = l.revealOrder, r = l.tail;
    l = l.children;
    var s = bt.current;
    if (t.flags & 128)
      return Zo(t, s), null;
    var g = (s & 2) !== 0;
    if (g ? (s = s & 1 | 2, t.flags |= 128) : s &= 1, Zo(t, s), o === "backwards" && e !== null ? (as(e), it(e, t, l, n), as(e)) : it(e, t, l, n), l = Ce ? Lo : 0, !g && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Ph(e, n, t);
        else if (e.tag === 19)
          Ph(e, n, t);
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
        n = Ih(t.child), n === null ? (o = t.child, t.child = null) : (o = n.sibling, n.sibling = null, as(t)), Si(
          t,
          !0,
          o,
          null,
          r,
          l
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, o = t.child, t.child = null; o !== null; ) {
          if (e = o.alternate, e !== null && ci(e) === null) {
            t.child = o;
            break;
          }
          e = o.sibling, o.sibling = n, n = o, o = e;
        }
        Si(
          t,
          !0,
          n,
          null,
          r,
          l
        );
        break;
      case "together":
        Si(
          t,
          !1,
          null,
          null,
          void 0,
          l
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        n = Ih(t.child), n === null ? (o = t.child, t.child = null) : (o = n.sibling, n.sibling = null), Si(
          t,
          !1,
          o,
          n,
          r,
          l
        );
    }
    return t.child;
  }
  function Fh(e, t, n) {
    var l = t.pendingProps;
    return fl(t, t.type, l.value), it(e, t, l.children, n), t.child;
  }
  function Xn(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Sl |= t.lanes, (n & t.childLanes) === 0)
      if (e !== null) {
        if (Pl(
          e,
          t,
          n,
          !1
        ), (n & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(c(153));
    if (t.child !== null) {
      for (e = t.child, n = Bn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; )
        e = e.sibling, n = n.sibling = Bn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function rs(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && ei(e)));
  }
  function x1(e, t, n) {
    switch (t.tag) {
      case 3:
        Or(t, t.stateNode.containerInfo), fl(t, tt, e.memoizedState.cache), Kl();
        break;
      case 27:
      case 5:
        Dc(t);
        break;
      case 4:
        Or(t, t.stateNode.containerInfo);
        break;
      case 10:
        fl(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, zu(t), null;
        break;
      case 13:
        var l = t.memoizedState;
        if (l !== null) {
          if (l.dehydrated !== null)
            return pl(t), t.flags |= 128, null;
          l = Pl(
            e,
            t,
            n,
            !1
          );
          var o = t.child.childLanes;
          return l || (n & o) !== 0 ? Jh(e, t, n) : (pl(t), e = Xn(
            e,
            t,
            n
          ), e !== null ? e.sibling : null);
        }
        pl(t);
        break;
      case 19:
        if (t.flags & 128)
          return os(
            e,
            t,
            n
          );
        if (o = (e.flags & 128) !== 0, l = (n & t.childLanes) !== 0, l || (Pl(
          e,
          t,
          n,
          !1
        ), l = (n & t.childLanes) !== 0), o) {
          if (l)
            return os(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (o = t.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), Zo(t, bt.current), l) break;
        return null;
      case 22:
        return t.lanes = 0, qh(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        fl(t, tt, e.memoizedState.cache);
    }
    return Xn(e, t, n);
  }
  function $h(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        lt = !0;
      else {
        if (!rs(e, n) && (t.flags & 128) === 0)
          return lt = !1, x1(
            e,
            t,
            n
          );
        lt = (e.flags & 131072) !== 0;
      }
    else
      lt = !1, Ce && (t.flags & 1048576) !== 0 && Am(t, Lo, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var l = t.pendingProps;
          if (e = Wl(t.elementType), t.type = e, typeof e == "function")
            mu(e) ? (l = la(e, l), t.tag = 1, t = Zh(
              null,
              t,
              e,
              l,
              n
            )) : (t.tag = 0, t = Wu(
              null,
              t,
              e,
              l,
              n
            ));
          else {
            if (e != null) {
              var o = e.$$typeof;
              if (o === G) {
                t.tag = 11, t = kh(
                  null,
                  t,
                  e,
                  l,
                  n
                );
                break e;
              } else if (o === re) {
                t.tag = 14, t = Vh(
                  null,
                  t,
                  e,
                  l,
                  n
                );
                break e;
              } else if (o === F) {
                t.tag = 10, t.type = e, t = Fh(
                  null,
                  t,
                  n
                );
                break e;
              }
            }
            throw t = me(e) || e, Error(c(306, t, ""));
          }
        }
        return t;
      case 0:
        return Wu(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 1:
        return l = t.type, o = la(
          l,
          t.pendingProps
        ), Zh(
          e,
          t,
          l,
          o,
          n
        );
      case 3:
        e: {
          if (Or(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(c(387));
          l = t.pendingProps;
          var r = t.memoizedState;
          o = r.element, Tu(e, t), Qo(t, l, null, n);
          var s = t.memoizedState;
          if (l = s.cache, fl(t, tt, l), l !== r.cache && xu(
            t,
            [tt],
            n,
            !0
          ), Xo(), l = s.element, r.isDehydrated)
            if (r = {
              element: l,
              isDehydrated: !1,
              cache: s.cache
            }, t.updateQueue.baseState = r, t.memoizedState = r, t.flags & 256) {
              t = Kh(
                e,
                t,
                l,
                n
              );
              break e;
            } else if (l !== o) {
              o = Ft(
                Error(c(424)),
                t
              ), Bo(o), t = Kh(
                e,
                t,
                l,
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
              for (Xe = nn(e.firstChild), dt = t, Ce = !0, ul = null, en = !0, n = qm(
                t,
                null,
                l,
                n
              ), t.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
            }
          else {
            if (Kl(), l === o) {
              t = Xn(
                e,
                t,
                n
              );
              break e;
            }
            it(e, t, l, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Ya(e, t), e === null ? (n = E0(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : Ce || (t.stateNode = n0(
          t.type,
          t.pendingProps,
          ll.current,
          t
        )) : t.memoizedState = E0(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Dc(t), e === null && Ce && (l = t.stateNode = b0(
          t.type,
          t.pendingProps,
          ll.current
        ), dt = t, en = !0, o = Xe, Tl(t.type) ? (nf = o, Xe = nn(l.firstChild)) : Xe = o), it(
          e,
          t,
          t.pendingProps.children,
          n
        ), Ya(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && Ce && ((o = l = Xe) && (l = hx(
          l,
          t.type,
          t.pendingProps,
          en
        ), l !== null ? (t.stateNode = l, dt = t, Xe = nn(l.firstChild), en = !1, o = !0) : o = !1), o || sl(t)), Dc(t), o = t.type, r = t.pendingProps, s = e !== null ? e.memoizedProps : null, l = r.children, Ks(o, r) ? l = null : s !== null && Ks(o, s) && (t.flags |= 32), t.memoizedState !== null && (o = ju(
          e,
          t,
          u1,
          null,
          null,
          n
        ), oo._currentValue = o), Ya(e, t), it(e, t, l, n), t.child;
      case 6:
        return e === null && Ce && ((e = n = Xe) && (n = gx(
          n,
          t.pendingProps,
          en
        ), n !== null ? (t.stateNode = n, dt = t, Xe = null, e = !0) : e = !1), e || sl(t)), null;
      case 13:
        return Jh(e, t, n);
      case 4:
        return Or(
          t,
          t.stateNode.containerInfo
        ), l = t.pendingProps, e === null ? t.child = ta(
          t,
          null,
          l,
          n
        ) : it(e, t, l, n), t.child;
      case 11:
        return kh(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 7:
        return l = t.pendingProps, Ya(e, t), it(e, t, l, n), t.child;
      case 8:
        return it(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 12:
        return it(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 10:
        return Fh(e, t, n);
      case 9:
        return o = t.type._context, l = t.pendingProps.children, Il(t), o = pt(o), l = l(o), t.flags |= 1, it(e, t, l, n), t.child;
      case 14:
        return Vh(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return Yh(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return os(e, t, n);
      case 31:
        return y1(e, t, n);
      case 22:
        return qh(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return Il(t), l = pt(tt), e === null ? (o = Eu(), o === null && (o = Ge, r = wu(), o.pooledCache = r, r.refCount++, r !== null && (o.pooledCacheLanes |= n), o = r), t.memoizedState = { parent: l, cache: o }, _u(t), fl(t, tt, o)) : ((e.lanes & n) !== 0 && (Tu(e, t), Qo(t, null, null, n), Xo()), o = e.memoizedState, r = t.memoizedState, o.parent !== l ? (o = { parent: l, cache: l }, t.memoizedState = o, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = o), fl(t, tt, l)) : (l = r.cache, fl(t, tt, l), l !== o.cache && xu(
          t,
          [tt],
          n,
          !0
        ))), it(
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
        }), l = t.pendingProps, l.name != null && l.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : Ce && Fr(t), e !== null && e.memoizedProps.name !== l.name ? t.flags |= 4194816 : Ya(e, t), it(e, t, l.children, n), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(c(156, t.tag));
  }
  function Qn(e) {
    e.flags |= 4;
  }
  function is(e, t, n, l, o) {
    var r;
    if ((r = (e.mode & 32) !== 0) && (r = n === null ? O0(t, l) : O0(t, l) && (l.src !== n.src || l.srcSet !== n.srcSet)), r) {
      if (e.flags |= 16777216, (o & 335544128) === o)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Dg()) e.flags |= 8192;
        else
          throw ea = ai, Cu;
    } else e.flags &= -16777217;
  }
  function Wh(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !N0(t))
      if (Dg()) e.flags |= 8192;
      else
        throw ea = ai, Cu;
  }
  function Ei(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Od() : 536870912, e.lanes |= t, Za |= t);
  }
  function Fo(e, t) {
    if (!Ce)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var n = e.tail, l = null; n !== null; )
            n.alternate !== null && (l = n), n = n.sibling;
          l === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : l.sibling = null;
          break;
        default:
          for (t = e.tail, n = null; t !== null; )
            t.alternate !== null && (n = t), t = t.sibling;
          n === null ? e.tail = null : n.sibling = null;
      }
  }
  function Qe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, l = 0;
    if (t)
      for (var o = e.child; o !== null; )
        n |= o.lanes | o.childLanes, l |= o.subtreeFlags & 1206910976, l |= o.flags & 1206910976, o.return = e, o = o.sibling;
    else
      for (o = e.child; o !== null; )
        n |= o.lanes | o.childLanes, l |= o.subtreeFlags, l |= o.flags, o.return = e, o = o.sibling;
    return e.subtreeFlags |= l, e.childLanes = n, t;
  }
  function w1(e, t, n) {
    var l = t.pendingProps;
    switch (vu(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Qe(t), null;
      case 1:
        return Qe(t), null;
      case 3:
        return n = t.stateNode, l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), Yn(tt), ya(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (ja(t) ? Qn(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, yu())), Qe(t), null;
      case 26:
        var o = t.type, r = t.memoizedState;
        return e === null ? (Qn(t), r !== null ? (Qe(t), Wh(t, r)) : (Qe(t), is(
          t,
          o,
          null,
          l,
          n
        ))) : r ? r !== e.memoizedState ? (Qn(t), Qe(t), Wh(t, r)) : (Qe(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== l && Qn(t), Qe(t), is(
          t,
          o,
          e,
          l,
          n
        )), null;
      case 27:
        if (Nr(t), n = ll.current, o = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && Qn(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(c(166));
            return Qe(t), t.subtreeFlags &= -33554433, null;
          }
          e = hn.current, ja(t) ? zm(t) : (e = b0(o, l, n), t.stateNode = e, Qn(t));
        }
        return Qe(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (Nr(t), o = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && Qn(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(c(166));
            return Qe(t), t.subtreeFlags &= -33554433, null;
          }
          if (r = hn.current, ja(t))
            zm(t);
          else {
            var s = cr(
              ll.current
            );
            switch (r) {
              case 1:
                r = s.createElementNS(
                  "http://www.w3.org/2000/svg",
                  o
                );
                break;
              case 2:
                r = s.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  o
                );
                break;
              default:
                switch (o) {
                  case "svg":
                    r = s.createElementNS(
                      "http://www.w3.org/2000/svg",
                      o
                    );
                    break;
                  case "math":
                    r = s.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      o
                    );
                    break;
                  case "script":
                    r = s.createElement("div"), r.innerHTML = "<script><\/script>", r = r.removeChild(
                      r.firstChild
                    );
                    break;
                  case "select":
                    r = typeof l.is == "string" ? s.createElement("select", {
                      is: l.is
                    }) : s.createElement("select"), l.multiple ? r.multiple = !0 : l.size && (r.size = l.size);
                    break;
                  default:
                    r = typeof l.is == "string" ? s.createElement(o, { is: l.is }) : s.createElement(o);
                }
            }
            r[vt] = t, r[Rt] = l;
            e: for (s = t.child; s !== null; ) {
              if (s.tag === 5 || s.tag === 6)
                r.appendChild(s.stateNode);
              else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                s.child.return = s, s = s.child;
                continue;
              }
              if (s === t) break e;
              for (; s.sibling === null; ) {
                if (s.return === null || s.return === t)
                  break e;
                s = s.return;
              }
              s.sibling.return = s.return, s = s.sibling;
            }
            t.stateNode = r;
            e: switch (wt(r, o, l), o) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                l = !!l.autoFocus;
                break e;
              case "img":
                l = !0;
                break e;
              default:
                l = !1;
            }
            l && Qn(t);
          }
        }
        return Qe(t), t.subtreeFlags &= -33554433, is(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          n
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== l && Qn(t);
        else {
          if (typeof l != "string" && t.stateNode === null)
            throw Error(c(166));
          if (e = ll.current, ja(t)) {
            if (e = t.stateNode, n = t.memoizedProps, l = null, o = dt, o !== null)
              switch (o.tag) {
                case 27:
                case 5:
                  l = o.memoizedProps;
              }
            e[vt] = t, e = !!(e.nodeValue === n || l !== null && l.suppressHydrationWarning === !0 || $g(e.nodeValue, n)), e || sl(t, !0);
          } else
            e = cr(e).createTextNode(
              l
            ), e[vt] = t, t.stateNode = e;
        }
        return Qe(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (l = ja(t), n !== null) {
            if (e === null) {
              if (!l) throw Error(c(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(557));
              e[vt] = t;
            } else
              Kl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Qe(t), e = !1;
          } else
            n = yu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (qt(t), t) : (qt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(c(558));
        }
        return Qe(t), null;
      case 13:
        if (l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (o = ja(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!o) throw Error(c(318));
              if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(c(317));
              o[vt] = t;
            } else
              Kl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Qe(t), o = !1;
          } else
            o = yu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = o), o = !0;
          if (!o)
            return t.flags & 256 ? (qt(t), t) : (qt(t), null);
        }
        return qt(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = l !== null, e = e !== null && e.memoizedState !== null, n && (l = t.child, o = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (o = l.alternate.memoizedState.cachePool.pool), r = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (r = l.memoizedState.cachePool.pool), r !== o && (l.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Ei(t, t.updateQueue), Qe(t), null);
      case 4:
        return ya(), e === null && qs(t.stateNode.containerInfo), t.flags |= 67108864, Qe(t), null;
      case 10:
        return Yn(t.type), Qe(t), null;
      case 19:
        if (Mu(t), l = t.memoizedState, l === null) return Qe(t), null;
        if (o = (t.flags & 128) !== 0, r = l.rendering, r === null)
          if (o) Fo(l, !1);
          else {
            if (Ie !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (r = ci(e), r !== null) {
                  for (t.flags |= 128, Fo(l, !1), e = r.updateQueue, t.updateQueue = e, Ei(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    Tm(n, e), n = n.sibling;
                  return Zo(
                    t,
                    bt.current & 1 | 2
                  ), Ce && kn(t, l.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            l.tail !== null && Lt() > Ui && (t.flags |= 128, o = !0, Fo(l, !1), t.lanes = 4194304);
          }
        else {
          if (!o)
            if (e = ci(r), e !== null) {
              if (t.flags |= 128, o = !0, e = e.updateQueue, t.updateQueue = e, Ei(t, e), Fo(l, !0), l.tail === null && l.tailMode !== "collapsed" && l.tailMode !== "visible" && !r.alternate && !Ce)
                return Qe(t), null;
            } else
              2 * Lt() - l.renderingStartTime > Ui && n !== 536870912 && (t.flags |= 128, o = !0, Fo(l, !1), t.lanes = 4194304);
          l.isBackwards ? (r.sibling = t.child, t.child = r) : (e = l.last, e !== null ? e.sibling = r : t.child = r, l.last = r);
        }
        if (l.tail !== null) {
          e = l.tail;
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
          return l.rendering = e, l.tail = e.sibling, l.renderingStartTime = Lt(), e.sibling = null, r = bt.current, r = o ? r & 1 | 2 : r & 1, l.tailMode === "visible" || l.tailMode === "collapsed" || !n || Ce ? Zo(t, r) : (n = r, Le(yt, t), Le(bt, n), Ct === null && (Ct = t)), Ce && kn(t, l.treeForkCount), e;
        }
        return Qe(t), null;
      case 22:
      case 23:
        return qt(t), Ru(), l = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192), l ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (Qe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Qe(t), n = t.updateQueue, n !== null && Ei(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== n && (t.flags |= 2048), e !== null && Fe($l), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Yn(tt), Qe(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Qe(t), null;
    }
    throw Error(c(156, t.tag));
  }
  function S1(e, t) {
    switch (vu(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Yn(tt), ya(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Nr(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (qt(t), t.alternate === null)
            throw Error(c(340));
          Kl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (qt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(c(340));
          Kl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Mu(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return ya(), null;
      case 10:
        return Yn(t.type), null;
      case 22:
      case 23:
        return qt(t), Ru(), e !== null && Fe($l), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Yn(tt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function eg(e, t) {
    switch (vu(t), t.tag) {
      case 3:
        Yn(tt), ya();
        break;
      case 26:
      case 27:
      case 5:
        Nr(t);
        break;
      case 4:
        ya();
        break;
      case 31:
        t.memoizedState !== null && qt(t);
        break;
      case 13:
        qt(t);
        break;
      case 19:
        Mu(t);
        break;
      case 10:
        Yn(t.type);
        break;
      case 22:
      case 23:
        qt(t), Ru(), e !== null && Fe($l);
        break;
      case 24:
        Yn(tt);
    }
  }
  function $o(e, t) {
    try {
      var n = t.updateQueue, l = n !== null ? n.lastEffect : null;
      if (l !== null) {
        var o = l.next;
        n = o;
        do {
          if ((n.tag & e) === e) {
            l = void 0;
            var r = n.create, s = n.inst;
            l = r(), s.destroy = l;
          }
          n = n.next;
        } while (n !== o);
      }
    } catch (g) {
      Ve(t, t.return, g);
    }
  }
  function bl(e, t, n) {
    try {
      var l = t.updateQueue, o = l !== null ? l.lastEffect : null;
      if (o !== null) {
        var r = o.next;
        l = r;
        do {
          if ((l.tag & e) === e) {
            var s = l.inst, g = s.destroy;
            if (g !== void 0) {
              s.destroy = void 0, o = t;
              var E = n, D = g;
              try {
                D();
              } catch (k) {
                Ve(
                  o,
                  E,
                  k
                );
              }
            }
          }
          l = l.next;
        } while (l !== r);
      }
    } catch (k) {
      Ve(t, t.return, k);
    }
  }
  function tg(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        Xm(t, n);
      } catch (l) {
        Ve(e, e.return, l);
      }
    }
  }
  function ng(e, t, n) {
    n.props = la(
      e.type,
      e.memoizedProps
    ), n.state = e.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (l) {
      Ve(e, t, l);
    }
  }
  function yn(e, t) {
    try {
      var n = e.ref;
      if (n !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var l = e.stateNode;
            break;
          case 30:
            var o = e.stateNode, r = Hn(e.memoizedProps, o);
            (o.ref === null || o.ref.name !== r) && (o.ref = u0(r)), l = o.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var s = new Kt(e);
              h(
                e.child,
                !1,
                dx,
                s,
                void 0,
                void 0
              ), e.stateNode = s;
            }
            l = e.stateNode;
            break;
          default:
            l = e.stateNode;
        }
        typeof n == "function" ? e.refCleanup = n(l) : n.current = l;
      }
    } catch (g) {
      Ve(e, t, g);
    }
  }
  function xt(e, t) {
    var n = e.ref, l = e.refCleanup;
    if (n !== null)
      if (typeof l == "function")
        try {
          l();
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
  function Ci(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var n = 0; n < t.length; n++)
        g0(
          e.stateNode,
          t[n]
        );
  }
  function lg(e) {
    for (var t = e.return; t !== null && (us(t) && g0(e.stateNode, t.stateNode), !cs(t)); )
      t = t.return;
  }
  function Wo(e) {
    for (var t = e.return; t !== null && (us(t) && mx(e.stateNode, t.stateNode), !cs(t)); )
      t = t.return;
  }
  function cs(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function us(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function ss(e) {
    var t = e.type, n = e.memoizedProps, l = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n.autoFocus && l.focus();
          break e;
        case "img":
          n.src ? l.src = n.src : n.srcSet && (l.srcset = n.srcSet);
      }
    } catch (o) {
      Ve(e, e.return, o);
    }
  }
  function fs(e, t, n) {
    try {
      var l = e.stateNode;
      J1(l, e.type, n, t), l[Rt] = t;
    } catch (o) {
      Ve(e, e.return, o);
    }
  }
  function ag(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Tl(e.type) || e.tag === 4;
  }
  function ds(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || ag(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Tl(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function ms(e, t, n, l) {
    var o = e.tag;
    if (o === 5 || o === 6)
      o = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(o, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(o), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = gn)), Ci(e, l), je = !0;
    else if (o !== 4 && (o === 27 && (Ci(e, l), l = null, Tl(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null))
      for (ms(
        e,
        t,
        n,
        l
      ), e = e.sibling; e !== null; )
        ms(
          e,
          t,
          n,
          l
        ), e = e.sibling;
  }
  function _i(e, t, n, l) {
    var o = e.tag;
    if (o === 5 || o === 6)
      o = e.stateNode, t ? n.insertBefore(o, t) : n.appendChild(o), Ci(e, l), je = !0;
    else if (o !== 4 && (o === 27 && (Ci(e, l), l = null, Tl(e.type) && (n = e.stateNode)), e = e.child, e !== null))
      for (_i(
        e,
        t,
        n,
        l
      ), e = e.sibling; e !== null; )
        _i(
          e,
          t,
          n,
          l
        ), e = e.sibling;
  }
  function og(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var l = e.type, o = t.attributes; o.length; )
        t.removeAttributeNode(o[0]);
      wt(t, l, n), t[vt] = e, t[Rt] = n;
    } catch (r) {
      Ve(e, e.return, r);
    }
  }
  var Ti = !1, Gt = null;
  function rg(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Ti = !0);
  }
  var bn = null;
  function ig() {
    var e = bn;
    return bn = null, e;
  }
  var Mt = 0;
  function qa(e, t, n, l, o) {
    return Mt = 0, cg(
      e.child,
      t,
      n,
      l,
      o
    );
  }
  function cg(e, t, n, l, o) {
    for (var r = !1; e !== null; ) {
      if (e.tag === 5) {
        var s = e.stateNode;
        if (l !== null) {
          var g = Is(s);
          l.push(g), g.view && (r = !0);
        } else
          r || Is(s).view && (r = !0);
        Ti = !0, i0(
          s,
          Mt === 0 ? t : t + "_" + Mt,
          n
        ), Mt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && o || cg(
        e.child,
        t,
        n,
        l,
        o
      ) && (r = !0));
      e = e.sibling;
    }
    return r;
  }
  function xn(e, t) {
    for (; e !== null; )
      e.tag === 5 ? c0(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || xn(
        e.child,
        t
      )), e = e.sibling;
  }
  function Oi(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Oi(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(c(544));
          var n = t.name;
          t = Ln(t.default, t.share), t !== "none" && (qa(
            e,
            n,
            t,
            null,
            !1
          ) || xn(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function hs(e, t) {
    if (e.tag === 30) {
      var n = e.stateNode, l = e.memoizedProps, o = Hn(l, n), r = Ln(
        l.default,
        n.paired ? l.share : l.enter
      );
      r !== "none" ? qa(e, o, r, null, !1) ? (Oi(e), n.paired || t || Ia(e, l.onEnter)) : xn(e.child, !1) : Oi(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        hs(e, t), e = e.sibling;
    else Oi(e);
  }
  function gs(e) {
    if (Gt !== null && Gt.size !== 0) {
      var t = Gt;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var n = e.memoizedProps, l = n.name;
              if (l != null && l !== "auto") {
                var o = t.get(l);
                if (o !== void 0) {
                  var r = Ln(
                    n.default,
                    n.share
                  );
                  if (r !== "none" && (qa(
                    e,
                    l,
                    r,
                    null,
                    !1
                  ) ? (r = e.stateNode, o.paired = r, r.paired = o, Ia(e, n.onShare)) : xn(e.child, !1)), t.delete(l), t.size === 0) break;
                }
              }
            }
            gs(e);
          }
          e = e.sibling;
        }
    }
  }
  function vs(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, n = Hn(t, e.stateNode), l = Gt !== null ? Gt.get(n) : void 0, o = Ln(
        t.default,
        l !== void 0 ? t.share : t.exit
      );
      o !== "none" && (qa(e, n, o, null, !1) ? l !== void 0 ? (o = e.stateNode, l.paired = o, o.paired = l, Gt.delete(n), Ia(e, t.onShare)) : Ia(e, t.onExit) : xn(e.child, !1)), Gt !== null && gs(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        vs(e), e = e.sibling;
    else
      Gt !== null && gs(e);
  }
  function ug(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, n = Hn(t, e.stateNode);
        t = Ln(t.default, t.update), e.flags &= -5, t !== "none" && qa(
          e,
          n,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && ug(e);
      e = e.sibling;
    }
  }
  function ps(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, xn(e.child, !1));
          }
          ps(e);
        }
        e = e.sibling;
      }
  }
  function Ni(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, xn(e.child, !1), ps(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Ni(e), e = e.sibling;
    else ps(e);
  }
  function sg(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? xn(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && sg(e), e = e.sibling;
  }
  function ys(e, t, n, l, o, r, s) {
    for (var g = !1; t !== null; ) {
      if (t.tag === 5) {
        var E = t.stateNode;
        if (r !== null && Mt < r.length) {
          var D = r[Mt], k = Is(E);
          (D.view || k.view) && (g = !0);
          var K;
          if (K = (e.flags & 4) === 0)
            if (k.clip) K = !0;
            else {
              K = D.rect;
              var A = k.rect;
              K = K.y !== A.y || K.x !== A.x || K.height !== A.height || K.width !== A.width;
            }
          K && (e.flags |= 4), k.abs ? k = !D.abs : (D = D.rect, k = k.rect, k = D.height !== k.height || D.width !== k.width), k && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && i0(
          E,
          Mt === 0 ? n : n + "_" + Mt,
          o
        ), g && (e.flags & 4) !== 0 || (bn === null && (bn = []), bn.push(
          E,
          Mt === 0 ? l : l + "_" + Mt,
          t.memoizedProps
        )), Mt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && s ? e.flags |= t.flags & 32 : ys(
        e,
        t.child,
        n,
        l,
        o,
        r,
        s
      ) && (g = !0));
      t = t.sibling;
    }
    return g;
  }
  function fg(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, l = e.stateNode, o = Hn(n, l), r = Ln(n.default, n.update), s;
        s = e.memoizedState, e.memoizedState = null, l = e;
        var g = e.child;
        Mt = 0, o = ys(
          l,
          g,
          o,
          o,
          r,
          s,
          !1
        ), (e.flags & 4) !== 0 && o && Ia(e, n.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && fg(e);
      e = e.sibling;
    }
  }
  var mt = !1, Be = !1, wn = !1, bs = !1, dg = typeof WeakSet == "function" ? WeakSet : Set, ht = null, Sn = !1, er = !1, Ai = !1, xs = !1;
  function E1(e, t, n) {
    if (e = e.containerInfo, Qs = ro, e = vm(e), ru(e)) {
      if ("selectionStart" in e)
        var l = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          l = (l = e.ownerDocument) && l.defaultView || window;
          var o = l.getSelection && l.getSelection();
          if (o && o.rangeCount !== 0) {
            l = o.anchorNode;
            var r = o.anchorOffset, s = o.focusNode;
            o = o.focusOffset;
            try {
              l.nodeType, s.nodeType;
            } catch {
              l = null;
              break e;
            }
            var g = 0, E = -1, D = -1, k = 0, K = 0, A = e, H = null;
            t: for (; ; ) {
              for (var te; A !== l || r !== 0 && A.nodeType !== 3 || (E = g + r), A !== s || o !== 0 && A.nodeType !== 3 || (D = g + o), A.nodeType === 3 && (g += A.nodeValue.length), (te = A.firstChild) !== null; )
                H = A, A = te;
              for (; ; ) {
                if (A === e) break t;
                if (H === l && ++k === r && (E = g), H === s && ++K === o && (D = g), (te = A.nextSibling) !== null) break;
                A = H, H = A.parentNode;
              }
              A = te;
            }
            l = E === -1 || D === -1 ? null : { start: E, end: D };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (Zs = { focusedElem: e, selectionRange: l }, ro = !1, n = (n & 335544064) === n, ht = t, t = n ? 9270 : 1024; ht !== null; ) {
      if (e = ht, n && (l = e.deletions, l !== null))
        for (r = 0; r < l.length; r++)
          n && vs(l[r]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        n && rg(e), Ri(n);
      else {
        if (e.tag === 22) {
          if (l = e.alternate, e.memoizedState !== null) {
            l !== null && l.memoizedState === null && n && vs(l), Ri(n);
            continue;
          } else if (l !== null && l.memoizedState !== null) {
            n && rg(e), Ri(n);
            continue;
          }
        }
        l = e.child, (e.subtreeFlags & t) !== 0 && l !== null ? (l.return = e, ht = l) : (n && ug(e), Ri(n));
      }
    }
    Gt = null;
  }
  function Ri(e) {
    for (; ht !== null; ) {
      var t = ht, n = e, l = t.alternate, o = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((o & 1024) !== 0 && l !== null) {
            n = void 0, o = l.memoizedProps, l = l.memoizedState;
            var r = t.stateNode;
            try {
              var s = la(
                t.type,
                o
              );
              n = r.getSnapshotBeforeUpdate(
                s,
                l
              ), r.__reactInternalSnapshotBeforeUpdate = n;
            } catch (g) {
              Ve(t, t.return, g);
            }
          }
          break;
        case 3:
          if ((o & 1024) !== 0) {
            if (l = t.stateNode.containerInfo, n = l.nodeType, n === 9)
              Ws(l);
            else if (n === 1)
              switch (l.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Ws(l);
                  break;
                default:
                  l.textContent = "";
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
          n && l !== null && (n = Hn(
            l.memoizedProps,
            l.stateNode
          ), o = t.memoizedProps, o = Ln(o.default, o.update), o !== "none" && qa(
            l,
            n,
            o,
            l.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((o & 1024) !== 0) throw Error(c(163));
      }
      if (l = t.sibling, l !== null) {
        l.return = t.return, ht = l;
        break;
      }
      ht = t.return;
    }
  }
  function mg(e, t, n) {
    var l = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        En(e, n), l & 4 && $o(5, n);
        break;
      case 1:
        if (En(e, n), l & 4)
          if (e = n.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (s) {
              Ve(n, n.return, s);
            }
          else {
            var o = la(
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
            } catch (s) {
              Ve(
                n,
                n.return,
                s
              );
            }
          }
        l & 64 && tg(n), l & 512 && yn(n, n.return);
        break;
      case 3:
        if (En(e, n), l & 64 && (e = n.updateQueue, e !== null)) {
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
            Xm(e, t);
          } catch (s) {
            Ve(n, n.return, s);
          }
        }
        break;
      case 27:
        t === null && l & 4 && og(n);
      case 26:
      case 5:
        En(e, n), t === null && l & 4 && ss(n), l & 512 && yn(n, n.return);
        break;
      case 12:
        En(e, n);
        break;
      case 31:
        En(e, n), l & 4 && pg(e, n);
        break;
      case 13:
        En(e, n), l & 4 && yg(e, n), l & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = U1.bind(
          null,
          n
        ), vx(e, n))));
        break;
      case 22:
        if (l = n.memoizedState !== null || mt, !l) {
          var r = t !== null && t.memoizedState !== null || Be;
          t = mt, o = Be, mt = l, (Be = r) && !o ? (l = 2, (n.subtreeFlags & 8772) !== 0 && (l |= 1), un(
            e,
            n,
            l
          )) : En(e, n), mt = t, Be = o;
        }
        break;
      case 30:
        En(e, n), l & 512 && yn(n, n.return);
        break;
      case 7:
        l & 512 && yn(n, n.return);
      default:
        En(e, n);
    }
  }
  function ws(e, t) {
    for (e = e.child; e !== null; )
      hg(e, t), e = e.sibling;
  }
  function hg(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var n = e.stateNode;
          if (t) {
            var l = n.style;
            typeof l.setProperty == "function" ? l.setProperty("display", "none", "important") : l.display = "none";
          } else {
            var o = e.stateNode, r = e.memoizedProps.style, s = r != null && r.hasOwnProperty("display") ? r.display : null;
            o.style.display = s == null || typeof s == "boolean" ? "" : ("" + s).trim();
          }
        } catch (E) {
          Ve(e, e.return, E);
        }
        Ss(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, je = !0;
        } catch (E) {
          Ve(e, e.return, E);
        }
        break;
      case 18:
        try {
          var g = e.stateNode;
          t ? r0(g, !0) : r0(e.stateNode, !1);
        } catch (E) {
          Ve(e, e.return, E);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && ws(e, t);
        break;
      default:
        ws(e, t);
    }
  }
  function Ss(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var n = e, l = t;
          switch (n.tag) {
            case 4:
              hg(n, l);
              break e;
            case 22:
              n.memoizedState === null && Ss(n, l);
              break e;
            default:
              Ss(n, l);
          }
        }
        e = e.sibling;
      }
  }
  function gg(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, gg(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Ur(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Ke = null, Dt = !1;
  function rn(e, t, n) {
    for (n = n.child; n !== null; )
      vg(e, t, n), n = n.sibling;
  }
  function vg(e, t, n) {
    if (Bt && typeof Bt.onCommitFiberUnmount == "function")
      try {
        Bt.onCommitFiberUnmount(Eo, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        Be || xt(n, t), rn(
          e,
          t,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Be && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        Be || xt(n, t), Wo(n);
        var l = Ke, o = Dt;
        Tl(n.type) && (Ke = n.stateNode, Dt = !1), rn(
          e,
          t,
          n
        ), x0(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), Ke = l, Dt = o;
        break;
      case 5:
        Be || xt(n, t), Wo(n);
      case 6:
        if (n.tag === 6 && Wo(n), l = Ke, o = Dt, Ke = null, rn(
          e,
          t,
          n
        ), Ke = l, Dt = o, Ke !== null)
          if (Dt)
            try {
              (Ke.nodeType === 9 ? Ke.body : Ke.nodeName === "HTML" ? Ke.ownerDocument.body : Ke).removeChild(n.stateNode), je = !0;
            } catch (r) {
              Ve(
                n,
                t,
                r
              );
            }
          else
            try {
              Ke.removeChild(n.stateNode), je = !0;
            } catch (r) {
              Ve(
                n,
                t,
                r
              );
            }
        break;
      case 18:
        Ke !== null && (Dt ? (e = Ke, o0(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), io(e)) : o0(Ke, n.stateNode));
        break;
      case 4:
        l = Ke, o = Dt, Ke = n.stateNode.containerInfo, Dt = !0, rn(
          e,
          t,
          n
        ), Ke = l, Dt = o;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        bl(2, n, t), Be || bl(4, n, t), rn(
          e,
          t,
          n
        );
        break;
      case 1:
        Be || (xt(n, t), l = n.stateNode, typeof l.componentWillUnmount == "function" && ng(
          n,
          t,
          l
        )), rn(
          e,
          t,
          n
        );
        break;
      case 21:
        rn(
          e,
          t,
          n
        );
        break;
      case 22:
        Be = (l = Be) || n.memoizedState !== null, rn(
          e,
          t,
          n
        ), Be = l;
        break;
      case 30:
        xt(n, t), rn(
          e,
          t,
          n
        );
        break;
      case 7:
        Be || xt(n, t), rn(
          e,
          t,
          n
        );
        break;
      default:
        rn(
          e,
          t,
          n
        );
    }
  }
  function pg(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        io(e);
      } catch (n) {
        Ve(t, t.return, n);
      }
    }
  }
  function yg(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        io(e);
      } catch (n) {
        Ve(t, t.return, n);
      }
  }
  function C1(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new dg()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new dg()), t;
      default:
        throw Error(c(435, e.tag));
    }
  }
  function zi(e, t) {
    var n = C1(e);
    t.forEach(function(l) {
      if (!n.has(l)) {
        n.add(l);
        var o = H1.bind(null, e, l);
        l.then(o, o);
      }
    });
  }
  function Ot(e, t, n) {
    var l = t.deletions;
    if (l !== null)
      for (var o = 0; o < l.length; o++) {
        var r = l[o], s = e, g = t, E = g;
        e: for (; E !== null; ) {
          switch (E.tag) {
            case 27:
              if (Tl(E.type)) {
                Ke = E.stateNode, Dt = !1;
                break e;
              }
              break;
            case 5:
              Ke = E.stateNode, Dt = !1;
              break e;
            case 3:
            case 4:
              Ke = E.stateNode.containerInfo, Dt = !0;
              break e;
          }
          E = E.return;
        }
        if (Ke === null) throw Error(c(160));
        vg(s, g, r), Ke = null, Dt = !1, s = r.alternate, s !== null && (s.return = null), r.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        bg(t, e, n), t = t.sibling;
  }
  var cn = null;
  function bg(e, t, n) {
    var l = e.alternate, o = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (o & 4 && (l = e.updateQueue, l = l !== null ? l.events : null, l !== null))
          for (var r = 0; r < l.length; r++) {
            var s = l[r];
            s.ref.impl = s.nextImpl;
          }
        Ot(t, e, n), Nt(e), o & 4 && (bl(3, e, e.return), $o(3, e), bl(5, e, e.return));
        break;
      case 1:
        Ot(t, e, n), Nt(e), o & 512 && (Be || l === null || xt(l, l.return)), o & 64 && mt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
        break;
      case 26:
        if (r = cn, Ot(t, e, n), Nt(e), o & 512 && (Be || l === null || xt(l, l.return)), o & 4)
          if (o = l !== null ? l.memoizedState : null, n = e.memoizedState, l === null)
            if (n === null)
              if (e.stateNode === null)
                if (mt)
                  e.stateNode = n0(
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
                        l = o.getElementsByTagName("title")[0], (!l || l[To] || l[vt] || l.namespaceURI === "http://www.w3.org/2000/svg" || l.hasAttribute("itemprop")) && (l = o.createElement(t), o.head.insertBefore(
                          l,
                          o.querySelector("head > title")
                        )), wt(l, t, n), l[vt] = e, ft(l), t = l;
                        break e;
                      case "link":
                        if (r = T0(
                          "link",
                          "href",
                          o
                        ).get(t + (n.href || ""))) {
                          for (s = 0; s < r.length; s++)
                            if (l = r[s], l.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && l.getAttribute("rel") === (n.rel == null ? null : n.rel) && l.getAttribute("title") === (n.title == null ? null : n.title) && l.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              r.splice(s, 1);
                              break t;
                            }
                        }
                        l = o.createElement(t), wt(l, t, n), o.head.appendChild(l);
                        break;
                      case "meta":
                        if (r = T0(
                          "meta",
                          "content",
                          o
                        ).get(t + (n.content || ""))) {
                          for (s = 0; s < r.length; s++)
                            if (l = r[s], l.getAttribute("content") === (n.content == null ? null : "" + n.content) && l.getAttribute("name") === (n.name == null ? null : n.name) && l.getAttribute("property") === (n.property == null ? null : n.property) && l.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && l.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              r.splice(s, 1);
                              break t;
                            }
                        }
                        l = o.createElement(t), wt(l, t, n), o.head.appendChild(l);
                        break;
                      default:
                        throw Error(c(468, t));
                    }
                    l[vt] = e, ft(l), t = l;
                  }
                  e.stateNode = t;
                }
              else
                mt || rf(r, e.type, e.stateNode);
            else
              e.stateNode = _0(
                r,
                n,
                e.memoizedProps
              );
          else
            o !== n ? (o === null ? (t = l.stateNode, t === null || Be || t.parentNode.removeChild(t)) : o.count--, n === null ? mt || rf(r, e.type, e.stateNode) : _0(r, n, e.memoizedProps)) : n === null && e.stateNode !== null && fs(
              e,
              e.memoizedProps,
              l.memoizedProps
            );
        break;
      case 27:
        Ot(t, e, n), Nt(e), o & 512 && (Be || l === null || xt(l, l.return)), l !== null && o & 4 && fs(
          e,
          e.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (r = wn, wn = !1, Ot(t, e, n), wn = r, Nt(e), o & 512 && (Be || l === null || xt(l, l.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            Ca(t, ""), je = !0;
          } catch (k) {
            Ve(e, e.return, k);
          }
        }
        o & 4 && e.stateNode != null && (t = e.memoizedProps, fs(
          e,
          t,
          l !== null ? l.memoizedProps : t
        )), o & 1024 && (bs = !0);
        break;
      case 6:
        if (Ot(t, e, n), Nt(e), o & 4) {
          if (e.stateNode === null)
            throw Error(c(162));
          t = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = t, je = !0;
          } catch (k) {
            Ve(e, e.return, k);
          }
        }
        break;
      case 3:
        if (je = !1, Zi = null, r = cn, cn = ur(t.containerInfo), Ot(t, e, n), cn = r, Nt(e), o & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            io(t.containerInfo);
          } catch (k) {
            Ve(e, e.return, k);
          }
        bs && (bs = !1, xg(e)), je = !1;
        break;
      case 4:
        o = wn, wn = mt, l = Vd(), r = cn, cn = ur(
          e.stateNode.containerInfo
        ), Ot(t, e, n), Nt(e), cn = r, je && er && (Ai = !0), je = l, wn = o;
        break;
      case 12:
        Ot(t, e, n), Nt(e);
        break;
      case 31:
        Ot(t, e, n), Nt(e), o & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, zi(e, t)));
        break;
      case 13:
        Ot(t, e, n), Nt(e), e.child.flags & 8192 && e.memoizedState !== null != (l !== null && l.memoizedState !== null) && (ji = Lt()), o & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, zi(e, t)));
        break;
      case 22:
        r = e.memoizedState !== null, s = l !== null && l.memoizedState !== null;
        var g = mt, E = Be, D = wn;
        mt = g || r, wn = D || r, Be = E || s, Ot(t, e, n), Be = E, wn = D, mt = g, Nt(e), o & 8192 && (t = e.stateNode, t._visibility = r ? t._visibility & -2 : t._visibility | 1, !r || l === null || s || mt || Be || (t = s || Be, n = mt, l = Be, mt = r || mt, Be = t, xl(e, 2), mt = n, Be = l), !r && wn || ws(e, r)), o & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, zi(e, n))));
        break;
      case 19:
        Ot(t, e, n), Nt(e), o & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, zi(e, t)));
        break;
      case 30:
        o & 512 && (Be || l === null || xt(l, l.return)), o = Vd(), r = er, s = (n & 335544064) === n, g = e.memoizedProps, er = s && Ln(
          g.default,
          g.update
        ) !== "none", Ot(t, e, n), Nt(e), s && l !== null && je && (e.flags |= 4), er = r, je = o;
        break;
      case 21:
        break;
      case 7:
        o & 512 && (Be || l === null || xt(l, l.return)), l && l.stateNode !== null && (l.stateNode._fragmentFiber = e);
      default:
        Ot(t, e, n), Nt(e);
    }
  }
  function Nt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var n, l = e.return; l !== null; ) {
          if (ag(l)) {
            n = l;
            break;
          }
          l = l.return;
        }
        l = null;
        for (var o = e.return; o !== null; ) {
          if (us(o)) {
            var r = o.stateNode;
            l === null ? l = [r] : l.push(r);
          }
          if (cs(o)) break;
          o = o.return;
        }
        var s = l;
        if (n == null) throw Error(c(160));
        switch (n.tag) {
          case 27:
            var g = n.stateNode, E = ds(e);
            _i(
              e,
              E,
              g,
              s
            );
            break;
          case 5:
            var D = n.stateNode;
            n.flags & 32 && (Ca(D, ""), n.flags &= -33);
            var k = ds(e);
            _i(
              e,
              k,
              D,
              s
            );
            break;
          case 3:
          case 4:
            var K = n.stateNode.containerInfo, A = ds(e);
            ms(
              e,
              A,
              K,
              s
            );
            break;
          default:
            throw Error(c(161));
        }
      } catch (H) {
        Ve(e, e.return, H);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function xg(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        xg(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, ro = !0, t.reset(), ro = !1), e = e.sibling;
      }
  }
  function Ga(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        wg(t, e), t = t.sibling;
    else fg(t);
  }
  function wg(e, t) {
    var n = e.alternate;
    if (n === null) hs(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (xs = Sn = !1, ig(), Ga(t, e), !Sn && !Ai) {
            if (e = bn, e !== null)
              for (var l = 0; l < e.length; l += 3) {
                n = e[l];
                var o = e[l + 1];
                c0(n, e[l + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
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
            )), xs = !0;
          }
          bn = null;
          break;
        case 5:
          Ga(t, e);
          break;
        case 4:
          l = Sn, Sn = !1, Ga(t, e), Sn && (Ai = !0), Sn = l;
          break;
        case 22:
          e.memoizedState === null && (n.memoizedState !== null ? hs(e, !1) : Ga(t, e));
          break;
        case 30:
          l = Sn, o = ig(), Sn = !1, Ga(t, e), Sn && (e.flags |= 4);
          var r = e.memoizedProps, s = e.stateNode;
          t = Hn(r, s), s = Hn(n.memoizedProps, s);
          var g = Ln(r.default, r.update);
          g === "none" ? t = !1 : (r = n.memoizedState, n.memoizedState = null, n = e.child, Mt = 0, t = ys(
            e,
            n,
            t,
            s,
            g,
            r,
            !0
          ), Mt !== (r === null ? 0 : r.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Ia(
            e,
            e.memoizedProps.onUpdate
          ), bn = o) : o !== null && (o.push.apply(o, bn), bn = o), Sn = (e.flags & 32) !== 0 ? !0 : l;
          break;
        default:
          Ga(t, e);
      }
  }
  function En(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        mg(e, t.alternate, t), t = t.sibling;
  }
  function xl(e, t) {
    for (e = e.child; e !== null; ) {
      var n = e, l = t;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          bl(4, n, n.return), xl(
            n,
            l
          );
          break;
        case 1:
          xt(n, n.return);
          var o = n.stateNode;
          typeof o.componentWillUnmount == "function" && ng(
            n,
            n.return,
            o
          ), xl(
            n,
            l
          );
          break;
        case 27:
          (l & 2) !== 0 && x0(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          xt(n, n.return), n.tag !== 5 && n.tag !== 27 || Wo(n), xl(
            n,
            l
          );
          break;
        case 6:
          Wo(n);
          break;
        case 26:
          xt(n, n.return), o = n.stateNode, n.memoizedState !== null || o === null || Be || o.parentNode.removeChild(o), xl(
            n,
            l
          );
          break;
        case 22:
          n.memoizedState === null && xl(
            n,
            l
          );
          break;
        case 30:
          xt(n, n.return), xl(
            n,
            l
          );
          break;
        case 7:
          xt(n, n.return);
        default:
          xl(
            n,
            l
          );
      }
      e = e.sibling;
    }
  }
  function un(e, t, n) {
    for (n = (t.subtreeFlags & 8772) !== 0 ? n : n & -2, t = t.child; t !== null; ) {
      var l = t.alternate, o = e, r = t, s = r.flags, g = (n & 1) !== 0;
      switch (r.tag) {
        case 0:
        case 11:
        case 15:
          un(
            o,
            r,
            n
          ), $o(4, r);
          break;
        case 1:
          if (un(
            o,
            r,
            n
          ), l = r, o = l.stateNode, typeof o.componentDidMount == "function")
            try {
              o.componentDidMount();
            } catch (k) {
              Ve(l, l.return, k);
            }
          if (l = r, o = l.updateQueue, o !== null) {
            var E = l.stateNode;
            try {
              var D = o.shared.hiddenCallbacks;
              if (D !== null)
                for (o.shared.hiddenCallbacks = null, o = 0; o < D.length; o++)
                  Gm(D[o], E);
            } catch (k) {
              Ve(l, l.return, k);
            }
          }
          g && s & 64 && tg(r), yn(r, r.return);
          break;
        case 27:
          (n & 2) !== 0 && og(r);
        case 5:
          r.tag !== 5 && r.tag !== 27 || lg(r), un(
            o,
            r,
            n
          ), g && l === null && s & 4 && ss(r), yn(r, r.return);
          break;
        case 6:
          lg(r);
          break;
        case 26:
          E = r.stateNode, r.memoizedState !== null || E === null || mt || rf(
            ur(E.ownerDocument),
            r.type,
            E
          ), un(
            o,
            r,
            n
          ), g && l === null && s & 4 && ss(r), yn(r, r.return);
          break;
        case 12:
          un(
            o,
            r,
            n
          );
          break;
        case 31:
          un(
            o,
            r,
            n
          ), g && s & 4 && pg(o, r);
          break;
        case 13:
          un(
            o,
            r,
            n
          ), g && s & 4 && yg(o, r);
          break;
        case 22:
          r.memoizedState === null && un(
            o,
            r,
            n
          ), yn(r, r.return);
          break;
        case 30:
          un(
            o,
            r,
            n
          ), yn(r, r.return);
          break;
        case 7:
          yn(r, r.return);
        default:
          un(
            o,
            r,
            n
          );
      }
      t = t.sibling;
    }
  }
  function Es(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && ko(n));
  }
  function Cs(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && ko(e));
  }
  function tn(e, t, n, l) {
    var o = (n & 335544064) === n;
    if (t.subtreeFlags & (o ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Sg(
          e,
          t,
          n,
          l
        ), t = t.sibling;
    else o && sg(t);
  }
  function Sg(e, t, n, l) {
    var o = (n & 335544064) === n;
    o && t.alternate === null && t.return !== null && t.return.alternate !== null && Ni(t);
    var r = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        tn(
          e,
          t,
          n,
          l
        ), r & 2048 && $o(9, t);
        break;
      case 1:
        tn(
          e,
          t,
          n,
          l
        );
        break;
      case 3:
        tn(
          e,
          t,
          n,
          l
        ), o && xs && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), r & 2048 && (r = null, t.alternate !== null && (r = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== r && (t.refCount++, r != null && ko(r)));
        break;
      case 12:
        if (r & 2048) {
          tn(
            e,
            t,
            n,
            l
          ), r = t.stateNode;
          try {
            var s = t.memoizedProps, g = s.id, E = s.onPostCommit;
            typeof E == "function" && E(
              g,
              t.alternate === null ? "mount" : "update",
              r.passiveEffectDuration,
              -0
            );
          } catch (D) {
            Ve(t, t.return, D);
          }
        } else
          tn(
            e,
            t,
            n,
            l
          );
        break;
      case 31:
        tn(
          e,
          t,
          n,
          l
        );
        break;
      case 13:
        tn(
          e,
          t,
          n,
          l
        );
        break;
      case 23:
        break;
      case 22:
        s = t.stateNode, g = t.alternate, t.memoizedState !== null ? (o && g !== null && g.memoizedState === null && Ni(g), s._visibility & 2 ? tn(
          e,
          t,
          n,
          l
        ) : tr(
          e,
          t
        )) : (o && g !== null && g.memoizedState !== null && Ni(t), s._visibility & 2 ? tn(
          e,
          t,
          n,
          l
        ) : (s._visibility |= 2, Xa(
          e,
          t,
          n,
          l,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), r & 2048 && Es(g, t);
        break;
      case 24:
        tn(
          e,
          t,
          n,
          l
        ), r & 2048 && Cs(t.alternate, t);
        break;
      case 30:
        o && (r = t.alternate, r !== null && (xn(r.child, !0), xn(t.child, !0))), tn(
          e,
          t,
          n,
          l
        );
        break;
      default:
        tn(
          e,
          t,
          n,
          l
        );
    }
  }
  function Xa(e, t, n, l, o) {
    for (o = o && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var r = e, s = t, g = n, E = l, D = s.flags;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          Xa(
            r,
            s,
            g,
            E,
            o
          ), $o(8, s);
          break;
        case 23:
          break;
        case 22:
          var k = s.stateNode;
          s.memoizedState !== null ? k._visibility & 2 ? Xa(
            r,
            s,
            g,
            E,
            o
          ) : tr(
            r,
            s
          ) : (k._visibility |= 2, Xa(
            r,
            s,
            g,
            E,
            o
          )), o && D & 2048 && Es(
            s.alternate,
            s
          );
          break;
        case 24:
          Xa(
            r,
            s,
            g,
            E,
            o
          ), o && D & 2048 && Cs(s.alternate, s);
          break;
        default:
          Xa(
            r,
            s,
            g,
            E,
            o
          );
      }
      t = t.sibling;
    }
  }
  function tr(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e, l = t, o = l.flags;
        switch (l.tag) {
          case 22:
            tr(n, l), o & 2048 && Es(
              l.alternate,
              l
            );
            break;
          case 24:
            tr(n, l), o & 2048 && Cs(l.alternate, l);
            break;
          default:
            tr(n, l);
        }
        t = t.sibling;
      }
  }
  var aa = 8192;
  function oa(e, t, n) {
    if (e.subtreeFlags & aa)
      for (e = e.child; e !== null; )
        Eg(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function Eg(e, t, n) {
    switch (e.tag) {
      case 26:
        oa(
          e,
          t,
          n
        ), e.flags & aa && (e.memoizedState !== null ? Rx(
          n,
          cn,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && R0(n, e)));
        break;
      case 5:
        oa(
          e,
          t,
          n
        ), e.flags & aa && (e = e.stateNode, (t & 335544128) === t && R0(n, e));
        break;
      case 3:
      case 4:
        var l = cn;
        cn = ur(e.stateNode.containerInfo), oa(
          e,
          t,
          n
        ), cn = l;
        break;
      case 22:
        e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = aa, aa = 16777216, oa(
          e,
          t,
          n
        ), aa = l) : oa(
          e,
          t,
          n
        ));
        break;
      case 30:
        if ((e.flags & aa) !== 0 && (l = e.memoizedProps.name, l != null && l !== "auto")) {
          var o = e.stateNode;
          o.paired = null, Gt === null && (Gt = /* @__PURE__ */ new Map()), Gt.set(l, o);
        }
        oa(
          e,
          t,
          n
        );
        break;
      default:
        oa(
          e,
          t,
          n
        );
    }
  }
  function Cg(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function nr(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var l = t[n];
          ht = l, Tg(
            l,
            e
          );
        }
      Cg(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        _g(e), e = e.sibling;
  }
  function _g(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        nr(e), e.flags & 2048 && bl(9, e, e.return);
        break;
      case 3:
        nr(e);
        break;
      case 12:
        nr(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Mi(e)) : nr(e);
        break;
      default:
        nr(e);
    }
  }
  function Mi(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var l = t[n];
          ht = l, Tg(
            l,
            e
          );
        }
      Cg(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          bl(8, t, t.return), Mi(t);
          break;
        case 22:
          n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Mi(t));
          break;
        default:
          Mi(t);
      }
      e = e.sibling;
    }
  }
  function Tg(e, t) {
    for (; ht !== null; ) {
      var n = ht;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          bl(8, n, t);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var l = n.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          ko(n.memoizedState.cache);
      }
      if (l = n.child, l !== null) l.return = n, ht = l;
      else
        e: for (n = e; ht !== null; ) {
          l = ht;
          var o = l.sibling, r = l.return;
          if (gg(l), l === n) {
            ht = null;
            break e;
          }
          if (o !== null) {
            o.return = r, ht = o;
            break e;
          }
          ht = r;
        }
    }
  }
  var _1 = {
    getCacheForType: function(e) {
      var t = pt(tt), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return pt(tt).controller.signal;
    }
  }, T1 = typeof WeakMap == "function" ? WeakMap : Map, He = 0, Ge = null, Te = null, Ae = 0, ke = 0, Xt = null, wl = !1, Qa = !1, _s = !1, Zn = 0, Ie = 0, Sl = 0, ra = 0, Di = 0, Qt = 0, Za = 0, lr = null, jt = null, Ts = !1, ji = 0, Og = 0, Ui = 1 / 0, Hi = null, El = null, Je = 0, sn = null, ia = null, Cn = 0, Os = 0, Ns = null, Ng = null, Ka = null, Ja = null, Pa = null, ar = 0, Li = null;
  function Zt() {
    return (He & 2) !== 0 && Ae !== 0 ? Ae & -Ae : W.T !== null ? Bs() : zd();
  }
  function Ag() {
    if (Qt === 0)
      if ((Ae & 536870912) === 0 || Ce) {
        var e = zr;
        zr <<= 1, (zr & 3932160) === 0 && (zr = 262144), Qt = e;
      } else Qt = 536870912;
    return e = yt.current, e !== null && (e.flags |= 32), Qt;
  }
  function Ia(e, t) {
    if (t != null) {
      var n = e.stateNode, l = n.ref;
      l === null && (l = n.ref = u0(
        Hn(e.memoizedProps, n)
      )), Ja === null && (Ja = []), Ja.push(t.bind(null, l));
    }
  }
  function Ut(e, t, n) {
    (e === Ge && (ke === 2 || ke === 9) || e.cancelPendingCommit !== null) && (Fa(e, 0), Cl(
      e,
      Ae,
      Qt,
      !1
    )), _o(e, n), ((He & 2) === 0 || e !== Ge) && (e === Ge && ((He & 2) === 0 && (ra |= n), Ie === 4 && Cl(
      e,
      Ae,
      Qt,
      !1
    )), _n(e));
  }
  function Rg(e, t, n) {
    if ((He & 6) !== 0) throw Error(c(327));
    var l = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Co(e, t), o = l ? A1(e, t) : Rs(e, t, !0), r = l;
    do {
      if (o === 0) {
        Qa && !l && Cl(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, r && !O1(n)) {
          o = Rs(e, t, !1), r = !1;
          continue;
        }
        if (o === 2) {
          if (r = t, e.errorRecoveryDisabledLanes & r)
            var s = 0;
          else
            s = e.pendingLanes & -536870913, s = s !== 0 ? s : s & 536870912 ? 536870912 : 0;
          if (s !== 0) {
            t = s;
            e: {
              var g = e;
              o = lr;
              var E = g.current.memoizedState.isDehydrated;
              if (E && (Fa(g, s).flags |= 256), s = Rs(
                g,
                s,
                !1
              ), s !== 2 && s !== 6) {
                if (_s && !E) {
                  g.errorRecoveryDisabledLanes |= r, ra |= r, o = 4;
                  break e;
                }
                r = jt, jt = o, r !== null && (jt === null ? jt = r : jt.push.apply(
                  jt,
                  r
                ));
              }
              o = s;
            }
            if (r = !1, o !== 2) continue;
          }
        }
        if (o === 1) {
          Fa(e, 0), Cl(e, t, 0, !0);
          break;
        }
        e: {
          switch (l = e, r = o, r) {
            case 0:
            case 1:
              throw Error(c(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Cl(
                l,
                t,
                Qt,
                !wl
              );
              break e;
            case 2:
              jt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(c(329));
          }
          if ((t & 62914560) === t && (o = ji + 300 - Lt(), 10 < o)) {
            if (Cl(
              l,
              t,
              Qt,
              !wl
            ), Dr(l, 0, !0) !== 0) break e;
            Cn = t, l.timeoutHandle = Ps(
              zg.bind(
                null,
                l,
                n,
                jt,
                Hi,
                Ts,
                t,
                Qt,
                ra,
                Za,
                wl,
                r,
                "Throttled",
                -0,
                0
              ),
              o
            );
            break e;
          }
          zg(
            l,
            n,
            jt,
            Hi,
            Ts,
            t,
            Qt,
            ra,
            Za,
            wl,
            r,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    _n(e);
  }
  function zg(e, t, n, l, o, r, s, g, E, D, k, K, A, H) {
    e.timeoutHandle = -1;
    var te = t.subtreeFlags, de = (r & 335544064) === r;
    if (K = null, (de || te & 8192 || (te & 16785408) === 16785408) && (K = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: gn
    }, Gt = null, Eg(
      t,
      r,
      K
    ), de && (te = K, de = e.containerInfo, de = (de.nodeType === 9 ? de : de.ownerDocument).__reactViewTransition, de != null && (te.count++, te.waitingForViewTransition = !0, te = dr.bind(te), de.finished.then(te, te))), te = (r & 62914560) === r ? ji - Lt() : (r & 4194048) === r ? Og - Lt() : 0, te = zx(
      K,
      te
    ), te !== null)) {
      Cn = r, e.cancelPendingCommit = te(
        kg.bind(
          null,
          e,
          t,
          r,
          n,
          l,
          o,
          s,
          g,
          E,
          D,
          k,
          K,
          null,
          A,
          H
        )
      ), Cl(e, r, s, !D);
      return;
    }
    kg(
      e,
      t,
      r,
      n,
      l,
      o,
      s,
      g,
      E,
      D,
      k,
      K
    );
  }
  function O1(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var l = 0; l < n.length; l++) {
          var o = n[l], r = o.getSnapshot;
          o = o.value;
          try {
            if (!Yt(r(), o)) return !1;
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
  function Cl(e, t, n, l) {
    t = Td(e, t), t &= ~Di, t &= ~ra, e.suspendedLanes |= t, e.pingedLanes &= ~t, l && (e.warmLanes |= t), l = e.expirationTimes;
    for (var o = t; 0 < o; ) {
      var r = 31 - kt(o), s = 1 << r;
      l[r] = -1, o &= ~s;
    }
    n !== 0 && Nd(e, n, t);
  }
  function Bi() {
    return (He & 6) === 0 ? (or(0), !1) : !0;
  }
  function As() {
    if (Te !== null) {
      if (ke === 0)
        var e = Te.return;
      else
        e = Te, Vn = Jl = null, Lu(e), La = null, qo = 0, e = Te;
      for (; e !== null; )
        eg(e.alternate, e), e = e.return;
      Te = null;
    }
  }
  function Fa(e, t) {
    var n = e.timeoutHandle;
    return n !== -1 && (e.timeoutHandle = -1, F1(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Cn = 0, As(), Ge = e, Te = n = Bn(e.current, null), Ae = t, ke = 0, Xt = null, wl = !1, Qa = Co(e, t), _s = !1, Za = Qt = Di = ra = Sl = Ie = 0, jt = lr = null, Ts = !1, Zn = Td(e, t), Zr(), n;
  }
  function Mg(e, t) {
    Se = null, W.H = pi, t === Ha || t === li ? (t = km(), ke = 3) : t === Cu ? (t = km(), ke = 4) : ke = t === $u ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Xt = t, Te === null && (Ie = 1, yi(
      e,
      Ft(t, e.current)
    ));
  }
  function Dg() {
    var e = yt.current;
    return e === null ? !0 : (Ae & 4194048) === Ae ? Ct === null : (Ae & 62914560) === Ae || (Ae & 536870912) !== 0 ? e === Ct : !1;
  }
  function jg() {
    var e = W.H;
    return W.H = pi, e === null ? pi : e;
  }
  function Ug() {
    var e = W.A;
    return W.A = _1, e;
  }
  function ki() {
    Ie = 4, wl || (Ae & 4194048) !== Ae && yt.current !== null || (Qa = !0), (Sl & 134217727) === 0 && (ra & 134217727) === 0 || Ge === null || Cl(
      Ge,
      Ae,
      Qt,
      !1
    );
  }
  function Rs(e, t, n) {
    var l = He;
    He |= 2;
    var o = jg(), r = Ug();
    (Ge !== e || Ae !== t) && (Hi = null, Fa(e, t)), t = !1;
    var s = Ie;
    e: do
      try {
        if (ke !== 0 && Te !== null) {
          var g = Te, E = Xt;
          switch (ke) {
            case 8:
              As(), s = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              yt.current === null && (t = !0);
              var D = ke;
              if (ke = 0, Xt = null, $a(e, g, E, D), n && Qa) {
                s = 0;
                break e;
              }
              break;
            default:
              D = ke, ke = 0, Xt = null, $a(e, g, E, D);
          }
        }
        N1(), s = Ie;
        break;
      } catch (k) {
        Mg(e, k);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Vn = Jl = null, He = l, W.H = o, W.A = r, Te === null && (Ge = null, Ae = 0, Zr()), s;
  }
  function N1() {
    for (; Te !== null; ) Hg(Te);
  }
  function A1(e, t) {
    var n = He;
    He |= 2;
    var l = jg(), o = Ug();
    Ge !== e || Ae !== t ? (Hi = null, Ui = Lt() + 500, Fa(e, t)) : Qa = Co(
      e,
      t
    );
    e: do
      try {
        if (ke !== 0 && Te !== null) {
          t = Te;
          var r = Xt;
          t: switch (ke) {
            case 1:
              ke = 0, Xt = null, $a(e, t, r, 1);
              break;
            case 2:
            case 9:
              if (Lm(r)) {
                ke = 0, Xt = null, Lg(t);
                break;
              }
              t = function() {
                ke !== 2 && ke !== 9 || Ge !== e || (ke = 7), _n(e);
              }, r.then(t, t);
              break e;
            case 3:
              ke = 7;
              break e;
            case 4:
              ke = 5;
              break e;
            case 7:
              Lm(r) ? (ke = 0, Xt = null, Lg(t)) : (ke = 0, Xt = null, $a(e, t, r, 7));
              break;
            case 5:
              var s = null;
              switch (Te.tag) {
                case 26:
                  s = Te.memoizedState;
                case 5:
                case 27:
                  var g = Te;
                  if (s ? N0(s) : g.stateNode.complete) {
                    ke = 0, Xt = null;
                    var E = g.sibling;
                    if (E !== null) Te = E;
                    else {
                      var D = g.return;
                      D !== null ? (Te = D, Vi(D)) : Te = null;
                    }
                    break t;
                  }
              }
              ke = 0, Xt = null, $a(e, t, r, 5);
              break;
            case 6:
              ke = 0, Xt = null, $a(e, t, r, 6);
              break;
            case 8:
              As(), Ie = 6;
              break e;
            default:
              throw Error(c(462));
          }
        }
        R1();
        break;
      } catch (k) {
        Mg(e, k);
      }
    while (!0);
    return Vn = Jl = null, W.H = l, W.A = o, He = n, Te !== null ? 0 : (Ge = null, Ae = 0, Zr(), Ie);
  }
  function R1() {
    for (; Te !== null && !Ky(); )
      Hg(Te);
  }
  function Hg(e) {
    var t = $h(e.alternate, e, Zn);
    e.memoizedProps = e.pendingProps, t === null ? Vi(e) : Te = t;
  }
  function Lg(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Qh(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Ae
        );
        break;
      case 11:
        t = Qh(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Ae
        );
        break;
      case 5:
        Lu(t);
        var l = t;
        l === dt && (Ce ? ($r(l), l.tag === 5 && l.stateNode != null && (Xe = l.stateNode)) : ($r(l), Ce = !0));
      default:
        eg(n, t), t = Te = Tm(t, Zn), t = $h(n, t, Zn);
    }
    e.memoizedProps = e.pendingProps, t === null ? Vi(e) : Te = t;
  }
  function $a(e, t, n, l) {
    Vn = Jl = null, Lu(t), La = null, qo = 0;
    var o = t.return;
    try {
      if (p1(
        e,
        o,
        t,
        n,
        Ae
      )) {
        Ie = 1, yi(
          e,
          Ft(n, e.current)
        ), Te = null;
        return;
      }
    } catch (r) {
      if (o !== null) throw Te = o, r;
      Ie = 1, yi(
        e,
        Ft(n, e.current)
      ), Te = null;
      return;
    }
    t.flags & 32768 ? (Ce || l === 1 ? e = !0 : Qa || (Ae & 536870912) !== 0 ? e = !1 : (wl = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = yt.current, l !== null && l.tag === 13 && (l.flags |= 16384))), Bg(t, e)) : Vi(t);
  }
  function Vi(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Bg(
          t,
          wl
        );
        return;
      }
      e = t.return;
      var n = w1(
        t.alternate,
        t,
        Zn
      );
      if (n !== null) {
        Te = n;
        return;
      }
      if (t = t.sibling, t !== null) {
        Te = t;
        return;
      }
      Te = t = e;
    } while (t !== null);
    Ie === 0 && (Ie = 5);
  }
  function Bg(e, t) {
    do {
      var n = S1(e.alternate, e);
      if (n !== null) {
        n.flags &= 32767, Te = n;
        return;
      }
      if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
        Te = e;
        return;
      }
      Te = e = n;
    } while (e !== null);
    Ie = 6, Te = null;
  }
  function kg(e, t, n, l, o, r, s, g, E, D, k, K) {
    e.cancelPendingCommit = null;
    do
      Yi();
    while (Je !== 0);
    if ((He & 6) !== 0) throw Error(c(327));
    if (t !== null) {
      if (t === e.current) throw Error(c(177));
      e === Ge && (Te = Ge = null, Ae = 0), ia = t, sn = e, Cn = n, Ns = o, Ng = l, z1(
        e,
        t,
        n,
        s,
        g,
        E,
        K
      );
    }
  }
  function z1(e, t, n, l, o, r, s) {
    var g = t.lanes | t.childLanes;
    if (Os = g, g |= fu, lb(
      e,
      n,
      g,
      l,
      o,
      r
    ), Ja = null, (n & 335544064) === n ? (Pa = o1(e), l = 10262) : (Pa = null, l = 10256), (t.subtreeFlags & l) !== 0 || (t.flags & l) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, L1(Ar, function() {
      return js(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), Ti = !1, l = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || l) {
      l = W.T, W.T = null, o = ae.p, ae.p = 2, r = He, He |= 4;
      try {
        E1(e, t, n);
      } finally {
        He = r, ae.p = o, W.T = l;
      }
    }
    Je = 1, Ti ? Ka = lx(
      s,
      e.containerInfo,
      Pa,
      zs,
      Ms,
      D1,
      Ds,
      js,
      M1
    ) : (zs(), Ms(), Ds());
  }
  function M1(e) {
    if (Je !== 0) {
      var t = sn.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function D1() {
    Je === 3 && (Je = 0, wg(ia, sn), Je = 4);
  }
  function zs() {
    if (Je === 1) {
      Je = 0;
      var e = sn, t = ia, n = Cn, l = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || l) {
        l = W.T, W.T = null;
        var o = ae.p;
        ae.p = 2;
        var r = He;
        He |= 4;
        try {
          er = Ai = !1, bg(t, e, n), n = Zs;
          var s = vm(e.containerInfo), g = n.focusedElem, E = n.selectionRange;
          if (s !== g && g && g.ownerDocument && gm(
            g.ownerDocument.documentElement,
            g
          )) {
            if (E !== null && ru(g)) {
              var D = E.start, k = E.end;
              if (k === void 0 && (k = D), "selectionStart" in g)
                g.selectionStart = D, g.selectionEnd = Math.min(
                  k,
                  g.value.length
                );
              else {
                var K = g.ownerDocument || document, A = K && K.defaultView || window;
                if (A.getSelection) {
                  var H = A.getSelection(), te = g.textContent.length, de = Math.min(E.start, te), Ee = E.end === void 0 ? de : Math.min(E.end, te);
                  !H.extend && de > Ee && (s = Ee, Ee = de, de = s);
                  var z = hm(
                    g,
                    de
                  ), T = hm(
                    g,
                    Ee
                  );
                  if (z && T && (H.rangeCount !== 1 || H.anchorNode !== z.node || H.anchorOffset !== z.offset || H.focusNode !== T.node || H.focusOffset !== T.offset)) {
                    var j = K.createRange();
                    j.setStart(z.node, z.offset), H.removeAllRanges(), de > Ee ? (H.addRange(j), H.extend(T.node, T.offset)) : (j.setEnd(T.node, T.offset), H.addRange(j));
                  }
                }
              }
            }
            for (K = [], H = g; H = H.parentNode; )
              H.nodeType === 1 && K.push({
                element: H,
                left: H.scrollLeft,
                top: H.scrollTop
              });
            for (typeof g.focus == "function" && g.focus(), g = 0; g < K.length; g++) {
              var Z = K[g];
              Z.element.scrollLeft = Z.left, Z.element.scrollTop = Z.top;
            }
          }
          ro = !!Qs, Zs = Qs = null;
        } finally {
          He = r, ae.p = o, W.T = l;
        }
      }
      e.current = t, Je = 2;
    }
  }
  function Ms() {
    if (Je === 2) {
      Je = 0;
      var e = sn, t = ia, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = W.T, W.T = null;
        var l = ae.p;
        ae.p = 2;
        var o = He;
        He |= 4;
        try {
          mg(e, t.alternate, t);
        } finally {
          He = o, ae.p = l, W.T = n;
        }
      }
      Je = 3;
    }
  }
  function Ds() {
    if (Je === 4 || Je === 3) {
      Je = 0;
      var e = Ka;
      Ka = null, Jy();
      var t = sn, n = ia, l = Cn, o = Ng, r = (l & 335544064) === l ? 10262 : 10256;
      if ((n.subtreeFlags & r) !== 0 || (n.flags & r) !== 0 ? Je = 5 : (Je = 0, ia = sn = null, Vg(t, t.pendingLanes)), r = t.pendingLanes, r === 0 && (El = null), qc(l), n = n.stateNode, Bt && typeof Bt.onCommitFiberRoot == "function")
        try {
          Bt.onCommitFiberRoot(
            Eo,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (o !== null) {
        n = W.T, r = ae.p, ae.p = 2, W.T = null;
        try {
          for (var s = t.onRecoverableError, g = 0; g < o.length; g++) {
            var E = o[g];
            s(E.value, {
              componentStack: E.stack
            });
          }
        } finally {
          W.T = n, ae.p = r;
        }
      }
      if (o = Ja, s = Pa, Pa = null, o !== null && (Ja = null, s === null && (s = []), e !== null))
        for (E = 0; E < o.length; E++)
          n = (0, o[E])(
            s
          ), n !== void 0 && e.finished.finally(n);
      (Cn & 3) !== 0 && Yi(), _n(t), r = t.pendingLanes, (l & 261930) !== 0 && (r & 42) !== 0 ? t === Li ? ar++ : (ar = 0, Li = t) : (ar = 0, Li = null), or(0);
    }
  }
  function Vg(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, ko(t)));
  }
  function Yi() {
    return Ka !== null && (Ka.skipTransition(), Ka = null), zs(), Ms(), Ds(), js();
  }
  function js() {
    if (Je !== 5) return !1;
    var e = sn, t = Os;
    Os = 0;
    var n = qc(Cn), l = W.T, o = ae.p;
    try {
      ae.p = 32 > n ? 32 : n, W.T = null, n = Ns, Ns = null;
      var r = sn, s = Cn;
      if (Je = 0, ia = sn = null, Cn = 0, (He & 6) !== 0) throw Error(c(331));
      var g = He;
      if (He |= 4, _g(r.current), Sg(
        r,
        r.current,
        s,
        n
      ), He = g, or(0, !1), Bt && typeof Bt.onPostCommitFiberRoot == "function")
        try {
          Bt.onPostCommitFiberRoot(Eo, r);
        } catch {
        }
      return !0;
    } finally {
      ae.p = o, W.T = l, Vg(e, t);
    }
  }
  function Yg(e, t, n) {
    t = Ft(n, t), t = Fu(e.stateNode, t, 2), e = gl(e, t, 2), e !== null && (_o(e, 2), _n(e));
  }
  function Ve(e, t, n) {
    if (e.tag === 3)
      Yg(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Yg(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var l = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (El === null || !El.has(l))) {
            e = Ft(n, e), n = Lh(2), l = gl(t, n, 2), l !== null && (Bh(
              n,
              l,
              t,
              e
            ), _o(l, 2), _n(l));
            break;
          }
        }
        t = t.return;
      }
  }
  function Us(e, t, n) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new T1();
      var o = /* @__PURE__ */ new Set();
      l.set(t, o);
    } else
      o = l.get(t), o === void 0 && (o = /* @__PURE__ */ new Set(), l.set(t, o));
    o.has(n) || (_s = !0, o.add(n), e = j1.bind(null, e, t, n), t.then(e, e));
  }
  function j1(e, t, n) {
    var l = e.pingCache;
    l !== null && l.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Ge === e && (Ae & n) === n && ((Ie === 4 || Ie === 3 && (Ae & 62914560) === Ae && 300 > Lt() - ji) && (He & 2) === 0 ? Fa(e, 0) : Di |= n, Za === Ae && (Za = 0)), _n(e);
  }
  function qg(e, t) {
    t === 0 && (t = Od()), e = Ql(e, t), e !== null && (_o(e, t), _n(e));
  }
  function U1(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), qg(e, n);
  }
  function H1(e, t) {
    var n = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var l = e.stateNode, o = e.memoizedState;
        o !== null && (n = o.retryLane);
        break;
      case 19:
        l = e.stateNode;
        break;
      case 22:
        l = e.stateNode._retryCache;
        break;
      default:
        throw Error(c(314));
    }
    l !== null && l.delete(t), qg(e, n);
  }
  function L1(e, t) {
    return Bc(e, t);
  }
  var Wa = null, eo = null, Hs = !1, qi = !1, Ls = !1, _l = 0;
  function _n(e) {
    e !== eo && e.next === null && (eo === null ? Wa = eo = e : eo = eo.next = e), qi = !0, Hs || (Hs = !0, k1());
  }
  function or(e, t) {
    if (!Ls && qi) {
      Ls = !0;
      do
        for (var n = !1, l = Wa; l !== null; ) {
          if (e !== 0) {
            var o = l.pendingLanes;
            if (o === 0) var r = 0;
            else {
              var s = l.suspendedLanes, g = l.pingedLanes;
              r = (1 << 31 - kt(42 | e) + 1) - 1, r &= o & ~(s & ~g), r = r & 201326741 ? r & 201326741 | 1 : r ? r | 2 : 0;
            }
            r !== 0 && (n = !0, Zg(l, r));
          } else
            r = Ae, r = Dr(
              l,
              l === Ge ? r : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (r & 3) === 0 || Co(l, r) || (n = !0, Zg(l, r));
          l = l.next;
        }
      while (n);
      Ls = !1;
    }
  }
  function B1() {
    Gg();
  }
  function Gg() {
    qi = Hs = !1;
    var e = 0;
    _l !== 0 && I1() && (e = _l);
    for (var t = Lt(), n = null, l = Wa; l !== null; ) {
      var o = l.next, r = Xg(l, t);
      r === 0 ? (l.next = null, n === null ? Wa = o : n.next = o, o === null && (eo = n)) : (n = l, (e !== 0 || (r & 3) !== 0) && (qi = !0)), l = o;
    }
    Je !== 0 && Je !== 5 || or(e), _l !== 0 && (_l = 0);
  }
  function Xg(e, t) {
    for (var n = e.suspendedLanes, l = e.pingedLanes, o = e.expirationTimes, r = e.pendingLanes & -62914561; 0 < r; ) {
      var s = 31 - kt(r), g = 1 << s, E = o[s];
      E === -1 ? ((g & n) === 0 || (g & l) !== 0) && (o[s] = nb(g, t)) : E <= t && (e.expiredLanes |= g), r &= ~g;
    }
    if (t = Ge, n = Ae, n = Dr(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l = e.callbackNode, n === 0 || e === t && (ke === 2 || ke === 9) || e.cancelPendingCommit !== null)
      return l !== null && l !== null && kc(l), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || Co(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (l !== null && kc(l), qc(n)) {
        case 2:
        case 8:
          n = Cd;
          break;
        case 32:
          n = Ar;
          break;
        case 268435456:
          n = _d;
          break;
        default:
          n = Ar;
      }
      return l = Qg.bind(null, e), n = Bc(n, l), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return l !== null && l !== null && kc(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Qg(e, t) {
    if (Je !== 0 && Je !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (Yi() && e.callbackNode !== n)
      return null;
    var l = Ae;
    return l = Dr(
      e,
      e === Ge ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l === 0 ? null : (Rg(e, l, t), Xg(e, Lt()), e.callbackNode != null && e.callbackNode === n ? Qg.bind(null, e) : null);
  }
  function Zg(e, t) {
    if (Yi()) return null;
    Rg(e, t, !0);
  }
  function k1() {
    $1(function() {
      (He & 6) !== 0 ? Bc(
        Ed,
        B1
      ) : Gg();
    });
  }
  function Bs() {
    if (_l === 0) {
      var e = Fl;
      e === 0 && (e = Rr, Rr <<= 1, (Rr & 261888) === 0 && (Rr = 256)), _l = e;
    }
    return _l;
  }
  function Kg(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Br(e);
  }
  function V1(e, t, n, l, o) {
    if (t === "submit" && n && n.stateNode === o) {
      var r = Kg(
        (o[Rt] || null).action
      ), s = l.submitter;
      s && (t = (t = s[Rt] || null) ? Kg(t.formAction) : s.getAttribute("formAction"), t !== null && (r = t, s = null));
      var g = new qr(
        "action",
        "action",
        null,
        l,
        o
      );
      e.push({
        event: g,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (_l !== 0) {
                  var E = new FormData(o, s);
                  Zu(
                    n,
                    {
                      pending: !0,
                      data: E,
                      method: o.method,
                      action: r
                    },
                    null,
                    E
                  );
                }
              } else
                typeof r == "function" && (g.preventDefault(), E = new FormData(o, s), Zu(
                  n,
                  {
                    pending: !0,
                    data: E,
                    method: o.method,
                    action: r
                  },
                  r,
                  E
                ));
            },
            currentTarget: o
          }
        ]
      });
    }
  }
  for (var ks = 0; ks < su.length; ks++) {
    var Vs = su[ks], Y1 = Vs.toLowerCase(), q1 = Vs[0].toUpperCase() + Vs.slice(1);
    on(
      Y1,
      "on" + q1
    );
  }
  on(bm, "onAnimationEnd"), on(xm, "onAnimationIteration"), on(wm, "onAnimationStart"), on("dblclick", "onDoubleClick"), on("focusin", "onFocus"), on("focusout", "onBlur"), on(Fb, "onTransitionRun"), on($b, "onTransitionStart"), on(Wb, "onTransitionCancel"), on(Sm, "onTransitionEnd"), Sa("onMouseEnter", ["mouseout", "mouseover"]), Sa("onMouseLeave", ["mouseout", "mouseover"]), Sa("onPointerEnter", ["pointerout", "pointerover"]), Sa("onPointerLeave", ["pointerout", "pointerover"]), ql(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ql(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ql("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ql(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ql(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ql(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var rr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), G1 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(rr)
  );
  function Jg(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var l = e[n], o = l.event;
      l = l.listeners;
      e: {
        var r = void 0;
        if (t)
          for (var s = l.length - 1; 0 <= s; s--) {
            var g = l[s], E = g.instance, D = g.currentTarget;
            if (g = g.listener, E !== r && o.isPropagationStopped())
              break e;
            r = g, o.currentTarget = D;
            try {
              r(o);
            } catch (k) {
              Qr(k);
            }
            o.currentTarget = null, r = E;
          }
        else
          for (s = 0; s < l.length; s++) {
            if (g = l[s], E = g.instance, D = g.currentTarget, g = g.listener, E !== r && o.isPropagationStopped())
              break e;
            r = g, o.currentTarget = D;
            try {
              r(o);
            } catch (k) {
              Qr(k);
            }
            o.currentTarget = null, r = E;
          }
      }
    }
  }
  function Oe(e, t) {
    var n = t[Dd];
    n === void 0 && (n = t[Dd] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    n.has(l) || (Pg(t, e, 2, !1), n.add(l));
  }
  function Ys(e, t, n) {
    var l = 0;
    t && (l |= 4), Pg(
      n,
      e,
      l,
      t
    );
  }
  var Gi = "_reactListening" + Math.random().toString(36).slice(2);
  function qs(e) {
    if (!e[Gi]) {
      e[Gi] = !0, Hd.forEach(function(n) {
        n !== "selectionchange" && (G1.has(n) || Ys(n, !1, e), Ys(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Gi] || (t[Gi] = !0, Ys("selectionchange", !1, t));
    }
  }
  function Pg(e, t, n, l) {
    switch (B0(t)) {
      case 2:
        var o = Ux;
        break;
      case 8:
        o = Hx;
        break;
      default:
        o = uf;
    }
    n = o.bind(
      null,
      t,
      n,
      e
    ), o = void 0, !Ic || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (o = !0), l ? o !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: o
    }) : e.addEventListener(t, n, !0) : o !== void 0 ? e.addEventListener(t, n, {
      passive: o
    }) : e.addEventListener(t, n, !1);
  }
  function Gs(e, t, n, l, o) {
    var r = l;
    if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
      e: for (; ; ) {
        if (l === null) return;
        var s = l.tag;
        if (s === 3 || s === 4) {
          var g = l.stateNode.containerInfo;
          if (g === o) break;
          if (s === 4)
            for (s = l.return; s !== null; ) {
              var E = s.tag;
              if ((E === 3 || E === 4) && s.stateNode.containerInfo === o)
                return;
              s = s.return;
            }
          for (; g !== null; ) {
            if (s = Yl(g), s === null) return;
            if (E = s.tag, E === 5 || E === 6 || E === 26 || E === 27) {
              l = r = s;
              continue e;
            }
            g = g.parentNode;
          }
        }
        l = l.return;
      }
    Pd(function() {
      var D = r, k = Jc(n), K = [];
      e: {
        var A = Em.get(e);
        if (A !== void 0) {
          var H = qr, te = e;
          switch (e) {
            case "keypress":
              if (Vr(n) === 0) break e;
            case "keydown":
            case "keyup":
              H = Ob;
              break;
            case "focusin":
              te = "focus", H = eu;
              break;
            case "focusout":
              te = "blur", H = eu;
              break;
            case "beforeblur":
            case "afterblur":
              H = eu;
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
              H = $d;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              H = gb;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              H = Mb;
              break;
            case bm:
            case xm:
            case wm:
              H = yb;
              break;
            case Sm:
              H = jb;
              break;
            case "scroll":
            case "scrollend":
              H = mb;
              break;
            case "wheel":
              H = Hb;
              break;
            case "copy":
            case "cut":
            case "paste":
              H = xb;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              H = em;
              break;
            case "submit":
              H = Rb;
              break;
            case "toggle":
            case "beforetoggle":
              H = Bb;
          }
          var de = (t & 4) !== 0, Ee = !de && (e === "scroll" || e === "scrollend"), z = de ? A !== null ? A + "Capture" : null : A;
          de = [];
          for (var T = D, j; T !== null; ) {
            var Z = T;
            if (j = Z.stateNode, Z = Z.tag, Z !== 5 && Z !== 26 && Z !== 27 || j === null || z === null || (Z = No(T, z), Z != null && de.push(
              ir(T, Z, j)
            )), Ee) break;
            T = T.return;
          }
          0 < de.length && (A = new H(
            A,
            te,
            null,
            n,
            k
          ), K.push({ event: A, listeners: de }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (H = e === "mouseover" || e === "pointerover", A = e === "mouseout" || e === "pointerout", H && n !== Kc && (te = n.relatedTarget || n.fromElement) && (Yl(te) || te[ba]))
            break e;
          (A || H) && (te = k.window === k ? k : (H = k.ownerDocument) ? H.defaultView || H.parentWindow : window, A ? (H = n.relatedTarget || n.toElement, A = D, H = H ? Yl(H) : null, H !== null && (Ee = d(H), de = H.tag, H !== Ee || de !== 5 && de !== 27 && de !== 6) && (H = null)) : (A = null, H = D), A !== H && (de = $d, Z = "onMouseLeave", z = "onMouseEnter", T = "mouse", (e === "pointerout" || e === "pointerover") && (de = em, Z = "onPointerLeave", z = "onPointerEnter", T = "pointer"), Ee = A == null ? te : Oo(A), j = H == null ? te : Oo(H), te = new de(
            Z,
            T + "leave",
            A,
            n,
            k
          ), te.target = Ee, te.relatedTarget = j, Z = null, Yl(k) === D && (de = new de(
            z,
            T + "enter",
            H,
            n,
            k
          ), de.target = j, de.relatedTarget = Ee, Z = de), Ee = Z, de = A && H ? Y(
            A,
            H,
            X1
          ) : null, A !== null && Ig(
            K,
            te,
            A,
            de,
            !1
          ), H !== null && Ee !== null && Ig(
            K,
            Ee,
            H,
            de,
            !0
          )));
        }
        e: {
          if (A = D ? Oo(D) : window, H = A.nodeName && A.nodeName.toLowerCase(), H === "select" || H === "input" && A.type === "file")
            var ie = cm;
          else if (rm(A))
            if (um)
              ie = Jb;
            else {
              ie = Zb;
              var Re = Qb;
            }
          else
            H = A.nodeName, !H || H.toLowerCase() !== "input" || A.type !== "checkbox" && A.type !== "radio" ? D && Zc(D.elementType) && (ie = cm) : ie = Kb;
          if (ie && (ie = ie(e, D))) {
            im(
              K,
              ie,
              n,
              k
            );
            break e;
          }
          Re && Re(e, A, D);
        }
        switch (Re = D ? Oo(D) : window, e) {
          case "focusin":
            (rm(Re) || Re.contentEditable === "true") && (Na = Re, iu = D, Ho = null);
            break;
          case "focusout":
            Ho = iu = Na = null;
            break;
          case "mousedown":
            cu = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            cu = !1, pm(K, n, k);
            break;
          case "selectionchange":
            if (Ib) break;
          case "keydown":
          case "keyup":
            pm(K, n, k);
        }
        var he;
        if (nu)
          e: {
            switch (e) {
              case "compositionstart":
                var pe = "onCompositionStart";
                break e;
              case "compositionend":
                pe = "onCompositionEnd";
                break e;
              case "compositionupdate":
                pe = "onCompositionUpdate";
                break e;
            }
            pe = void 0;
          }
        else
          Oa ? am(e, n) && (pe = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (pe = "onCompositionStart");
        pe && (tm && n.locale !== "ko" && (Oa || pe !== "onCompositionStart" ? pe === "onCompositionEnd" && Oa && (he = Id()) : (rl = k, Fc = "value" in rl ? rl.value : rl.textContent, Oa = !0)), Re = Xi(D, pe), 0 < Re.length && (pe = new Wd(
          pe,
          e,
          null,
          n,
          k
        ), K.push({ event: pe, listeners: Re }), he ? pe.data = he : (he = om(n), he !== null && (pe.data = he)))), (he = Vb ? Yb(e, n) : qb(e, n)) && (pe = Xi(D, "onBeforeInput"), 0 < pe.length && (Re = new Wd(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          k
        ), K.push({
          event: Re,
          listeners: pe
        }), Re.data = he)), V1(
          K,
          e,
          D,
          n,
          k
        );
      }
      Jg(K, t);
    });
  }
  function ir(e, t, n) {
    return {
      instance: e,
      listener: t,
      currentTarget: n
    };
  }
  function Xi(e, t) {
    for (var n = t + "Capture", l = []; e !== null; ) {
      var o = e, r = o.stateNode;
      if (o = o.tag, o !== 5 && o !== 26 && o !== 27 || r === null || (o = No(e, n), o != null && l.unshift(
        ir(e, o, r)
      ), o = No(e, t), o != null && l.push(
        ir(e, o, r)
      )), e.tag === 3) return l;
      e = e.return;
    }
    return [];
  }
  function X1(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Ig(e, t, n, l, o) {
    for (var r = t._reactName, s = []; n !== null && n !== l; ) {
      var g = n, E = g.alternate, D = g.stateNode;
      if (g = g.tag, E !== null && E === l) break;
      g !== 5 && g !== 26 && g !== 27 || D === null || (E = D, o ? (D = No(n, r), D != null && s.unshift(
        ir(n, D, E)
      )) : o || (D = No(n, r), D != null && s.push(
        ir(n, D, E)
      ))), n = n.return;
    }
    s.length !== 0 && e.push({ event: t, listeners: s });
  }
  var Q1 = /\r\n?/g, Z1 = /\u0000|\uFFFD/g;
  function Fg(e) {
    return (typeof e == "string" ? e : "" + e).replace(Q1, `
`).replace(Z1, "");
  }
  function $g(e, t) {
    return t = Fg(t), Fg(e) === t;
  }
  function Ye(e, t, n, l, o, r) {
    switch (n) {
      case "children":
        if (typeof l == "string")
          t === "body" || t === "textarea" && l === "" || Ca(e, l);
        else if (typeof l == "number" || typeof l == "bigint")
          t !== "body" && Ca(e, "" + l);
        else return;
        break;
      case "className":
        Lr(e, "class", l);
        break;
      case "tabIndex":
        Lr(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Lr(e, n, l);
        break;
      case "style":
        Kd(e, l, r);
        return;
      case "data":
        if (t !== "object") {
          Lr(e, "data", l);
          break;
        }
      case "src":
      case "href":
        if (l === "" && (t !== "a" || n !== "href")) {
          e.removeAttribute(n);
          break;
        }
        if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(n);
          break;
        }
        l = Br(l), e.setAttribute(n, l);
        break;
      case "action":
      case "formAction":
        if (typeof l == "function") {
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
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(n);
          break;
        }
        l = Br(l), e.setAttribute(n, l);
        break;
      case "onClick":
        l != null && (e.onclick = gn);
        return;
      case "onScroll":
        l != null && Oe("scroll", e);
        return;
      case "onScrollEnd":
        l != null && Oe("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(c(61));
          if (n = l.__html, n != null) {
            if (o.children != null) throw Error(c(60));
            r?.__html !== n && (e.innerHTML = n);
          }
        }
        break;
      case "multiple":
        e.multiple = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "muted":
        e.muted = l && typeof l != "function" && typeof l != "symbol";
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
        if (l == null || typeof l == "function" || typeof l == "boolean" || typeof l == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        n = Br(l), e.setAttributeNS(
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
        l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(n, l) : e.removeAttribute(n);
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
        l && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
        break;
      case "capture":
      case "download":
        l === !0 ? e.setAttribute(n, "") : l !== !1 && l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(n, l) : e.removeAttribute(n);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? e.setAttribute(n, l) : e.removeAttribute(n);
        break;
      case "rowSpan":
      case "start":
        l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? e.removeAttribute(n) : e.setAttribute(n, l);
        break;
      case "popover":
        Oe("beforetoggle", e), Oe("toggle", e), Hr(e, "popover", l);
        break;
      case "xlinkActuate":
        jn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        jn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        jn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        jn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        jn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        jn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        jn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        jn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        jn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        Hr(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = fb.get(n) || n, Hr(e, n, l);
        else return;
    }
    je = !0;
  }
  function Xs(e, t, n, l, o, r) {
    switch (n) {
      case "style":
        Kd(e, l, r);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(c(61));
          if (n = l.__html, n != null) {
            if (o.children != null) throw Error(c(60));
            r?.__html !== n && (e.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof l == "string") Ca(e, l);
        else if (typeof l == "number" || typeof l == "bigint")
          Ca(e, "" + l);
        else return;
        break;
      case "onScroll":
        l != null && Oe("scroll", e);
        return;
      case "onScrollEnd":
        l != null && Oe("scrollend", e);
        return;
      case "onClick":
        l != null && (e.onclick = gn);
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
        if (!Ld.hasOwnProperty(n))
          e: {
            if (n[0] === "o" && n[1] === "n" && (o = n.endsWith("Capture"), r = n.slice(2, o ? n.length - 7 : void 0), t = e[Rt] || null, t = t != null ? t[n] : null, typeof t == "function" && e.removeEventListener(r, t, o), typeof l == "function")) {
              typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(r, l, o);
              break e;
            }
            je = !0, n in e ? e[n] = l : l === !0 ? e.setAttribute(n, "") : Hr(e, n, l);
          }
        return;
    }
    je = !0;
  }
  function wt(e, t, n) {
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
        Oe("error", e), Oe("load", e);
        var l = !1, o = !1, r;
        for (r in n)
          if (n.hasOwnProperty(r)) {
            var s = n[r];
            if (s != null)
              switch (r) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  o = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(c(137, t));
                default:
                  Ye(e, t, r, s, n, null);
              }
          }
        o && Ye(e, t, "srcSet", n.srcSet, n, null), l && Ye(e, t, "src", n.src, n, null);
        return;
      case "input":
        Oe("invalid", e);
        var g = r = s = o = null, E = null, D = null;
        for (l in n)
          if (n.hasOwnProperty(l)) {
            var k = n[l];
            if (k != null)
              switch (l) {
                case "name":
                  o = k;
                  break;
                case "type":
                  s = k;
                  break;
                case "checked":
                  E = k;
                  break;
                case "defaultChecked":
                  D = k;
                  break;
                case "value":
                  r = k;
                  break;
                case "defaultValue":
                  g = k;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (k != null)
                    throw Error(c(137, t));
                  break;
                default:
                  Ye(e, t, l, k, n, null);
              }
          }
        Gd(
          e,
          r,
          g,
          E,
          D,
          s,
          o,
          !1
        );
        return;
      case "select":
        Oe("invalid", e), l = s = r = null;
        for (o in n)
          if (n.hasOwnProperty(o) && (g = n[o], g != null))
            switch (o) {
              case "value":
                r = g;
                break;
              case "defaultValue":
                s = g;
                break;
              case "multiple":
                l = g;
              default:
                Ye(e, t, o, g, n, null);
            }
        t = r, n = s, e.multiple = !!l, t != null ? Ea(e, !!l, t, !1) : n != null && Ea(e, !!l, n, !0);
        return;
      case "textarea":
        Oe("invalid", e), r = o = l = null;
        for (s in n)
          if (n.hasOwnProperty(s) && (g = n[s], g != null))
            switch (s) {
              case "value":
                l = g;
                break;
              case "defaultValue":
                o = g;
                break;
              case "children":
                r = g;
                break;
              case "dangerouslySetInnerHTML":
                if (g != null) throw Error(c(91));
                break;
              default:
                Ye(e, t, s, g, n, null);
            }
        Qd(e, l, o, r);
        return;
      case "option":
        for (E in n)
          if (n.hasOwnProperty(E) && (l = n[E], l != null))
            switch (E) {
              case "selected":
                e.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                Ye(e, t, E, l, n, null);
            }
        return;
      case "dialog":
        Oe("beforetoggle", e), Oe("toggle", e), Oe("cancel", e), Oe("close", e);
        break;
      case "iframe":
      case "object":
        Oe("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < rr.length; l++)
          Oe(rr[l], e);
        break;
      case "image":
        Oe("error", e), Oe("load", e);
        break;
      case "details":
        Oe("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Oe("error", e), Oe("load", e);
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
        for (D in n)
          if (n.hasOwnProperty(D) && (l = n[D], l != null))
            switch (D) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(c(137, t));
              default:
                Ye(e, t, D, l, n, null);
            }
        return;
      default:
        if (Zc(t)) {
          for (k in n)
            n.hasOwnProperty(k) && (l = n[k], l !== void 0 && Xs(
              e,
              t,
              k,
              l,
              n,
              void 0
            ));
          return;
        }
    }
    for (g in n)
      n.hasOwnProperty(g) && (l = n[g], l != null && Ye(e, t, g, l, n, null));
  }
  var K1 = {};
  function J1(e, t, n, l) {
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
        var o = null, r = null, s = null, g = null, E = null, D = null, k = null;
        for (H in n) {
          var K = n[H];
          if (n.hasOwnProperty(H) && K != null)
            switch (H) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                E = K;
              default:
                l.hasOwnProperty(H) || Ye(e, t, H, null, l, K);
            }
        }
        for (var A in l) {
          var H = l[A];
          if (K = n[A], l.hasOwnProperty(A) && (H != null || K != null))
            switch (A) {
              case "type":
                H !== K && (je = !0), r = H;
                break;
              case "name":
                H !== K && (je = !0), o = H;
                break;
              case "checked":
                H !== K && (je = !0), D = H;
                break;
              case "defaultChecked":
                H !== K && (je = !0), k = H;
                break;
              case "value":
                H !== K && (je = !0), s = H;
                break;
              case "defaultValue":
                H !== K && (je = !0), g = H;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (H != null)
                  throw Error(c(137, t));
                break;
              default:
                H !== K && Ye(
                  e,
                  t,
                  A,
                  H,
                  l,
                  K
                );
            }
        }
        Xc(
          e,
          s,
          g,
          E,
          D,
          k,
          r,
          o
        );
        return;
      case "select":
        H = s = g = A = null;
        for (r in n)
          if (E = n[r], n.hasOwnProperty(r) && E != null)
            switch (r) {
              case "value":
                break;
              case "multiple":
                H = E;
              default:
                l.hasOwnProperty(r) || Ye(
                  e,
                  t,
                  r,
                  null,
                  l,
                  E
                );
            }
        for (o in l)
          if (r = l[o], E = n[o], l.hasOwnProperty(o) && (r != null || E != null))
            switch (o) {
              case "value":
                r !== E && (je = !0), A = r;
                break;
              case "defaultValue":
                r !== E && (je = !0), g = r;
                break;
              case "multiple":
                r !== E && (je = !0), s = r;
              default:
                r !== E && Ye(
                  e,
                  t,
                  o,
                  r,
                  l,
                  E
                );
            }
        t = g, n = s, l = H, A != null ? Ea(e, !!n, A, !1) : !!l != !!n && (t != null ? Ea(e, !!n, t, !0) : Ea(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        H = A = null;
        for (g in n)
          if (o = n[g], n.hasOwnProperty(g) && o != null && !l.hasOwnProperty(g))
            switch (g) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ye(e, t, g, null, l, o);
            }
        for (s in l)
          if (o = l[s], r = n[s], l.hasOwnProperty(s) && (o != null || r != null))
            switch (s) {
              case "value":
                o !== r && (je = !0), A = o;
                break;
              case "defaultValue":
                o !== r && (je = !0), H = o;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (o != null) throw Error(c(91));
                break;
              default:
                o !== r && Ye(e, t, s, o, l, r);
            }
        Xd(e, A, H);
        return;
      case "option":
        for (var te in n)
          if (A = n[te], n.hasOwnProperty(te) && A != null && !l.hasOwnProperty(te))
            switch (te) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Ye(
                  e,
                  t,
                  te,
                  null,
                  l,
                  A
                );
            }
        for (E in l)
          if (A = l[E], H = n[E], l.hasOwnProperty(E) && A !== H && (A != null || H != null))
            switch (E) {
              case "selected":
                A !== H && (je = !0), e.selected = A && typeof A != "function" && typeof A != "symbol";
                break;
              default:
                Ye(
                  e,
                  t,
                  E,
                  A,
                  l,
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
          A = n[de], n.hasOwnProperty(de) && A != null && !l.hasOwnProperty(de) && Ye(e, t, de, null, l, A);
        for (D in l)
          if (A = l[D], H = n[D], l.hasOwnProperty(D) && A !== H && (A != null || H != null))
            switch (D) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (A != null)
                  throw Error(c(137, t));
                break;
              default:
                Ye(
                  e,
                  t,
                  D,
                  A,
                  l,
                  H
                );
            }
        return;
      default:
        if (Zc(t)) {
          for (var Ee in n)
            A = n[Ee], n.hasOwnProperty(Ee) && A !== void 0 && !l.hasOwnProperty(Ee) && Xs(
              e,
              t,
              Ee,
              void 0,
              l,
              A
            );
          for (k in l)
            A = l[k], H = n[k], !l.hasOwnProperty(k) || A === H || A === void 0 && H === void 0 || Xs(
              e,
              t,
              k,
              A,
              l,
              H
            );
          return;
        }
    }
    for (var z in n)
      A = n[z], n.hasOwnProperty(z) && A != null && !l.hasOwnProperty(z) && Ye(e, t, z, null, l, A);
    for (K in l)
      A = l[K], H = n[K], !l.hasOwnProperty(K) || A === H || A == null && H == null || Ye(e, t, K, A, l, H);
  }
  function Wg(e) {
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
  function P1() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), l = 0; l < n.length; l++) {
        var o = n[l], r = o.transferSize, s = o.initiatorType, g = o.duration;
        if (r && g && Wg(s)) {
          for (s = 0, g = o.responseEnd, l += 1; l < n.length; l++) {
            var E = n[l], D = E.startTime;
            if (D > g) break;
            var k = E.transferSize, K = E.initiatorType;
            k && Wg(K) && (E = E.responseEnd, s += k * (E < g ? 1 : (g - D) / (E - D)));
          }
          if (--l, t += 8 * (r + s) / (o.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Qs = null, Zs = null;
  function cr(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function e0(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function t0(e, t) {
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
  function n0(e, t, n, l) {
    return n = cr(
      n
    ).createElement(e), n[vt] = l, n[Rt] = t, wt(n, e, t), ft(n), n;
  }
  function Ks(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Js = null;
  function I1() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Js ? !1 : (Js = e, !0) : (Js = null, !1);
  }
  var Ps = typeof setTimeout == "function" ? setTimeout : void 0, F1 = typeof clearTimeout == "function" ? clearTimeout : void 0, l0 = typeof Promise == "function" ? Promise : void 0, a0 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Ps, $1 = typeof queueMicrotask == "function" ? queueMicrotask : typeof l0 < "u" ? function(e) {
    return l0.resolve(null).then(e).catch(W1);
  } : Ps;
  function W1(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Tl(e) {
    return e === "head";
  }
  function o0(e, t) {
    var n = t, l = 0;
    do {
      var o = n.nextSibling;
      if (e.removeChild(n), o && o.nodeType === 8)
        if (n = o.data, n === "/$" || n === "/&") {
          if (l === 0) {
            e.removeChild(o), io(t);
            return;
          }
          l--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          l++;
        else if (n === "html")
          lf(
            e.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = e.ownerDocument.head, lf(n);
          for (var r = n.firstChild; r; ) {
            var s = r.nextSibling, g = r.nodeName;
            r[To] || g === "SCRIPT" || g === "STYLE" || g === "LINK" && r.rel.toLowerCase() === "stylesheet" || n.removeChild(r), r = s;
          }
        } else
          n === "body" && lf(e.ownerDocument.body);
      n = o;
    } while (n);
    io(t);
  }
  function r0(e, t) {
    var n = e;
    e = 0;
    do {
      var l = n.nextSibling;
      if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), l && l.nodeType === 8)
        if (n = l.data, n === "/$") {
          if (e === 0) break;
          e--;
        } else
          n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
      n = l;
    } while (n);
  }
  function i0(e, t, n) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var l = 1;
      else
        for (var o = l = 0; o < t.length; o++) {
          var r = t[o];
          0 < r.width && 0 < r.height && l++;
        }
      l === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
    }
  }
  function c0(e, t) {
    e = e.style, t = t.style;
    var n = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n != null ? e.margin = n : (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function ex(e, t, n) {
    return n = n.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
    };
  }
  function Is(e) {
    var t = e.getBoundingClientRect(), n = getComputedStyle(e);
    return ex(t, n, e);
  }
  function tx(e) {
    return e.documentElement.clientHeight;
  }
  function nx(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function lx(e, t, n, l, o, r, s, g, E) {
    var D = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var k = D.startViewTransition({
        update: function() {
          var A = D.defaultView, H = A.navigation && A.navigation.transition, te = D.fonts.status;
          l();
          var de = [];
          if (te === "loaded" && (tx(D), D.fonts.status === "loading" && de.push(D.fonts.ready)), te = de.length, e !== null)
            for (var Ee = e.suspenseyImages, z = 0, T = 0; T < Ee.length; T++) {
              var j = Ee[T];
              if (!j.complete) {
                var Z = j.getBoundingClientRect();
                if (0 < Z.bottom && 0 < Z.right && Z.top < A.innerHeight && Z.left < A.innerWidth) {
                  if (z += A0(j), z > Ki) {
                    de.length = te;
                    break;
                  }
                  j = new Promise(
                    nx.bind(j)
                  ), de.push(j);
                }
              }
            }
          if (0 < de.length)
            return A = Promise.race([
              Promise.all(de),
              new Promise(function(ie) {
                return setTimeout(ie, 500);
              })
            ]).then(o, o), (H ? Promise.allSettled([H.finished, A]) : A).then(r, r);
          if (o(), H)
            return H.finished.then(
              r,
              r
            );
          r();
        },
        types: n
      });
      D.__reactViewTransition = k;
      var K = [];
      return k.ready.then(
        function() {
          for (var A = D.documentElement.getAnimations({
            subtree: !0
          }), H = 0; H < A.length; H++) {
            var te = A[H], de = te.effect, Ee = de.pseudoElement;
            if (Ee != null && Ee.startsWith("::view-transition")) {
              K.push(te), te = de.getKeyframes();
              for (var z = Ee = void 0, T = !0, j = 0; j < te.length; j++) {
                var Z = te[j], ie = Z.width;
                if (Ee === void 0) Ee = ie;
                else if (Ee !== ie) {
                  T = !1;
                  break;
                }
                if (ie = Z.height, z === void 0) z = ie;
                else if (z !== ie) {
                  T = !1;
                  break;
                }
                delete Z.width, delete Z.height, Z.transform === "none" && delete Z.transform;
              }
              T && Ee !== void 0 && z !== void 0 && (de.setKeyframes(te), T = getComputedStyle(
                de.target,
                de.pseudoElement
              ), T.width !== Ee || T.height !== z) && (T = te[0], T.width = Ee, T.height = z, T = te[te.length - 1], T.width = Ee, T.height = z, de.setKeyframes(te));
            }
          }
          s();
        },
        function(A) {
          D.__reactViewTransition === k && (D.__reactViewTransition = null);
          try {
            if (typeof A == "object" && A !== null)
              switch (A.name) {
                case "InvalidStateError":
                  (A.message === "View transition was skipped because document visibility state is hidden." || A.message === "Skipping view transition because document visibility state has become hidden." || A.message === "Skipping view transition because viewport size changed." || A.message === "Transition was aborted because of invalid state") && (A = null);
              }
            A !== null && E(A);
          } finally {
            l(), o(), s();
          }
        }
      ), k.finished.finally(function() {
        for (var A = 0; A < K.length; A++)
          K[A].cancel();
        D.__reactViewTransition === k && (D.__reactViewTransition = null), g();
      }), k;
    } catch {
      return l(), o(), s(), null;
    }
  }
  function ca(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  ca.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : q({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, ca.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), l = [], o = 0; o < n.length; o++) {
      var r = n[o].effect;
      r !== null && r.target === e && r.pseudoElement === t && l.push(n[o]);
    }
    return l;
  }, ca.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function u0(e) {
    return {
      name: e,
      group: new ca("group", e),
      imagePair: new ca("image-pair", e),
      old: new ca("old", e),
      new: new ca("new", e)
    };
  }
  function Kt(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Kt.prototype.addEventListener = function(e, t, n) {
    var l = null, o = null;
    if (!(n != null && typeof n != "boolean" && (l = n.signal || null, l !== null && l.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var r = this._eventListeners;
      if (f0(r, e, t, n) === -1) {
        var s = this, g = t;
        n != null && typeof n != "boolean" && n.once === !0 && (g = function(E) {
          s.removeEventListener(
            e,
            t,
            n
          ), typeof t == "function" ? t.call(this, E) : t.handleEvent(E);
        }), l !== null && (o = s.removeEventListener.bind(
          s,
          e,
          t,
          n
        ), l.addEventListener("abort", o, { once: !0 }), o = l.removeEventListener.bind(l, "abort", o)), l = to(n), r.push({
          type: e,
          listener: t,
          optionsOrUseCapture: n,
          attachedListener: g,
          cleanup: o
        }), h(
          this._fragmentFiber.child,
          !1,
          ax,
          e,
          g,
          l
        );
      }
      this._eventListeners = r;
    }
  };
  function ax(e, t, n, l) {
    return _(e).addEventListener(
      t,
      n,
      l
    ), !1;
  }
  Kt.prototype.removeEventListener = function(e, t, n) {
    var l = this._eventListeners;
    if (l !== null && (t = f0(
      l,
      e,
      t,
      n
    ), t !== -1)) {
      var o = l[t];
      n = o.attachedListener;
      var r = o.cleanup;
      o = to(o.optionsOrUseCapture), h(
        this._fragmentFiber.child,
        !1,
        ox,
        e,
        n,
        o
      ), l.splice(t, 1), r !== null && r();
    }
  };
  function ox(e, t, n, l) {
    return _(e).removeEventListener(
      t,
      n,
      l
    ), !1;
  }
  function to(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function s0(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function f0(e, t, n, l) {
    if (e.length === 0) return -1;
    l = s0(l);
    for (var o = 0; o < e.length; o++) {
      var r = e[o];
      if (r.type === t && r.listener === n && s0(r.optionsOrUseCapture) === l)
        return o;
    }
    return -1;
  }
  Kt.prototype.dispatchEvent = function(e) {
    var t = S(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = _(t);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !e.bubbles) {
      var l = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (n)
        for (var o = 0; o < n.length; o++) {
          var r = n[o];
          l.addEventListener(
            r.type,
            r.attachedListener,
            to(r.optionsOrUseCapture)
          );
        }
      if (t.appendChild(l), e = l.dispatchEvent(e), n)
        for (o = 0; o < n.length; o++)
          r = n[o], l.removeEventListener(
            r.type,
            r.attachedListener,
            to(r.optionsOrUseCapture)
          );
      return t.removeChild(l), e;
    }
    return t.dispatchEvent(e);
  }, Kt.prototype.focus = function(e) {
    h(
      this._fragmentFiber.child,
      !0,
      d0,
      e,
      void 0,
      void 0
    );
  };
  function d0(e, t) {
    return e.tag === 6 ? !1 : (e = _(e), px(e, t));
  }
  Kt.prototype.focusLast = function(e) {
    var t = [];
    h(
      this._fragmentFiber.child,
      !0,
      Fs,
      t,
      void 0,
      void 0
    );
    for (var n = t.length - 1; 0 <= n && !d0(t[n], e); n--) ;
  };
  function Fs(e, t) {
    return t.push(e), !1;
  }
  Kt.prototype.blur = function() {
    var e = S(
      this._fragmentFiber
    );
    e !== null && (e = _(e), e = cr(e).activeElement, e !== null && h(
      this._fragmentFiber.child,
      !1,
      rx,
      e,
      void 0,
      void 0
    ));
  };
  function rx(e, t) {
    return e.tag === 6 ? !1 : (e = _(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Kt.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), h(
      this._fragmentFiber.child,
      !1,
      ix,
      e,
      void 0,
      void 0
    );
  };
  function ix(e, t) {
    return e.tag === 6 || (e = _(e), t.observe(e)), !1;
  }
  Kt.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), h(
        this._fragmentFiber.child,
        !1,
        cx,
        e,
        void 0,
        void 0
      );
      for (var n = t = 0; n < fn.length; n++) {
        var l = fn[n];
        l.fragmentInstance === this && l.observer === e ? e.unobserve(l.instance) : fn[t++] = l;
      }
      fn.length = t;
    }
  };
  function cx(e, t) {
    return e.tag === 6 || (e = _(e), t.unobserve(e)), !1;
  }
  var fn = [], $s = !1;
  function ux(e, t, n) {
    fn.push({
      fragmentInstance: e,
      observer: t,
      instance: n
    }), $s || ($s = !0, yx(function() {
      $s = !1;
      var l = fn;
      fn = [];
      for (var o = 0; o < l.length; o++) {
        var r = l[o];
        r.observer.unobserve(r.instance);
      }
    }));
  }
  Kt.prototype.getClientRects = function() {
    var e = [];
    return h(
      this._fragmentFiber.child,
      !1,
      sx,
      e,
      void 0,
      void 0
    ), e;
  };
  function sx(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var n = e.ownerDocument.createRange();
      n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
    } else
      e = _(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Kt.prototype.getRootNode = function(e) {
    var t = S(
      this._fragmentFiber
    );
    return t === null ? this : _(t).getRootNode(e);
  }, Kt.prototype.compareDocumentPosition = function(e) {
    var t = S(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    h(
      this._fragmentFiber.child,
      !1,
      Fs,
      n,
      void 0,
      void 0
    );
    var l = _(t);
    if (n.length === 0) {
      if (n = l, C(this._fragmentFiber)) {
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
      var o = l = n.compareDocumentPosition(e);
      return n === e ? o = Node.DOCUMENT_POSITION_CONTAINS : l & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = M(t)[1], n === null ? o = Node.DOCUMENT_POSITION_PRECEDING : (e = _(n).compareDocumentPosition(
        e
      ), o = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), o |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = _(n[0]), o = _(n[n.length - 1]);
    var r = C(this._fragmentFiber) ? t.parentElement : l;
    if (r == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    l = r.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, r = r.compareDocumentPosition(o) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var s = t.compareDocumentPosition(e), g = o.compareDocumentPosition(e), E = s & Node.DOCUMENT_POSITION_CONTAINED_BY || g & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return g = l && r && s & Node.DOCUMENT_POSITION_FOLLOWING && g & Node.DOCUMENT_POSITION_PRECEDING, t = l && t === e || r && o === e || E || g ? Node.DOCUMENT_POSITION_CONTAINED_BY : !l && t === e || !r && o === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : s, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || fx(
      t,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function fx(e, t, n, l, o) {
    var r = Yl(o);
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
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!r) && !(t = r === n) && (t = Y(
      n,
      r,
      J
    ), t === null ? t = !1 : (h(
      t,
      !0,
      L,
      r,
      n
    ), r = R, R = null, t = r !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!r) && !(t = r === l) && (t = Y(
      l,
      r,
      J
    ), t === null ? t = !1 : (h(
      t,
      !0,
      B,
      r,
      l
    ), r = R, U = R = null, t = r !== null)), t) : !1;
  }
  function m0(e, t) {
    var n = e.ownerDocument.createRange();
    n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Kt.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(c(566));
    var t = [];
    h(
      this._fragmentFiber.child,
      !1,
      Fs,
      t,
      void 0,
      void 0
    );
    var n = e !== !1;
    if (t.length === 0) {
      var l = M(
        this._fragmentFiber
      );
      if (l = n ? l[1] || l[0] || S(this._fragmentFiber) : l[0] || l[1], l === null) return;
      if (l.tag === 6) {
        e = _(l), m0(e, n);
        return;
      }
      if (l = _(l), l.nodeType !== 9) {
        if (l.nodeType === 11) {
          n = "host" in l ? l.host : null, n !== null && n.scrollIntoView(e);
          return;
        }
        l.scrollIntoView(e);
      }
    }
    for (l = n ? t.length - 1 : 0; l !== (n ? -1 : t.length); ) {
      var o = t[l];
      o.tag === 6 ? (o = _(o), m0(o, n)) : _(o).scrollIntoView(e), l += n ? -1 : 1;
    }
  };
  function dx(e, t) {
    return e = _(e), h0(e, t), !1;
  }
  function h0(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function g0(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var l = 0; l < n.length; l++) {
        var o = n[l];
        e.addEventListener(
          o.type,
          o.attachedListener,
          to(o.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(r) {
      for (var s = 0, g = 0; g < fn.length; g++) {
        var E = fn[g];
        (E.fragmentInstance !== t || E.observer !== r || E.instance !== e) && (fn[s++] = E);
      }
      fn.length = s, r.observe(e);
    }), h0(e, t));
  }
  function mx(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var l = 0; l < n.length; l++) {
        var o = n[l];
        e.removeEventListener(
          o.type,
          o.attachedListener,
          to(o.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(r) {
      typeof r.rootMargin == "string" ? ux(
        t,
        r,
        e
      ) : r.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function Ws(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (t = t.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Ws(n), Ur(n);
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
  function hx(e, t, n, l) {
    for (; e.nodeType === 1; ) {
      var o = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (l) {
        if (!e[To])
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
      if (e = nn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function gx(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = nn(e.nextSibling), e === null)) return null;
    return e;
  }
  function v0(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = nn(e.nextSibling), e === null)) return null;
    return e;
  }
  function ef(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function tf(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function vx(e, t) {
    var n = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || n.readyState !== "loading")
      t();
    else {
      var l = function() {
        t(), n.removeEventListener("DOMContentLoaded", l);
      };
      n.addEventListener("DOMContentLoaded", l), e._reactRetry = l;
    }
  }
  function nn(e) {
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
  var nf = null;
  function p0(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "/$" || n === "/&") {
          if (t === 0)
            return nn(e.nextSibling);
          t--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function y0(e) {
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
  function px(e, t) {
    function n() {
      l = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var l = !1;
    try {
      e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", n, !0);
    }
    return l;
  }
  function yx(e) {
    a0(function() {
      a0(function(t) {
        return e(t);
      });
    });
  }
  function b0(e, t, n) {
    switch (t = cr(n), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(c(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(c(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(c(454));
        return e;
      default:
        throw Error(c(451));
    }
  }
  function x0(e, t, n) {
    for (var l in n) {
      var o = n[l];
      n.hasOwnProperty(l) && o != null && Ye(e, t, l, null, K1, o);
    }
    n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === gn && (e.onclick = null), Ur(e);
  }
  function lf(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Ur(e);
  }
  var ln = /* @__PURE__ */ new Map(), w0 = /* @__PURE__ */ new Set();
  function ur(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Kn = ae.d;
  ae.d = {
    f: bx,
    r: xx,
    D: wx,
    C: Sx,
    L: Ex,
    m: Cx,
    X: Tx,
    S: _x,
    M: Ox
  };
  function bx() {
    var e = Kn.f(), t = Bi();
    return e || t;
  }
  function xx(e) {
    var t = xa(e);
    t !== null && t.tag === 5 && t.type === "form" ? Eh(t) : Kn.r(e);
  }
  var no = typeof document > "u" ? null : document;
  function S0(e, t, n) {
    var l = no;
    if (l && typeof t == "string" && t) {
      var o = Pt(t);
      o = 'link[rel="' + e + '"][href="' + o + '"]', typeof n == "string" && (o += '[crossorigin="' + n + '"]'), w0.has(o) || (w0.add(o), e = { rel: e, crossOrigin: n, href: t }, l.querySelector(o) === null && (t = l.createElement("link"), wt(t, "link", e), ft(t), l.head.appendChild(t)));
    }
  }
  function wx(e) {
    Kn.D(e), S0("dns-prefetch", e, null);
  }
  function Sx(e, t) {
    Kn.C(e, t), S0("preconnect", e, t);
  }
  function Ex(e, t, n) {
    Kn.L(e, t, n);
    var l = no;
    if (l && e && t) {
      var o = 'link[rel="preload"][as="' + Pt(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (o += '[imagesrcset="' + Pt(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (o += '[imagesizes="' + Pt(
        n.imageSizes
      ) + '"]')) : o += '[href="' + Pt(e) + '"]';
      var r = o;
      switch (t) {
        case "style":
          r = lo(e);
          break;
        case "script":
          r = ao(e);
      }
      if (!(ln.has(r) || (e = q(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), ln.set(r, e), l.querySelector(o) !== null || t === "style" && l.querySelector(sr(r)) || t === "script" && l.querySelector(fr(r))))) {
        var s = l.createElement("link");
        wt(s, "link", e), t === "style" && (s[jr] = !0, s.onload = s.onerror = function() {
          Ud(s);
        }), ft(s), l.head.appendChild(s);
      }
    }
  }
  function Cx(e, t) {
    Kn.m(e, t);
    var n = no;
    if (n && e) {
      var l = t && typeof t.as == "string" ? t.as : "script", o = 'link[rel="modulepreload"][as="' + Pt(l) + '"][href="' + Pt(e) + '"]', r = o;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          r = ao(e);
      }
      if (!ln.has(r) && (e = q({ rel: "modulepreload", href: e }, t), ln.set(r, e), n.querySelector(o) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(fr(r)))
              return;
        }
        l = n.createElement("link"), wt(l, "link", e), ft(l), n.head.appendChild(l);
      }
    }
  }
  function _x(e, t, n) {
    Kn.S(e, t, n);
    var l = no;
    if (l && e) {
      var o = wa(l).hoistableStyles, r = lo(e);
      t = t || "default";
      var s = o.get(r);
      if (!s) {
        var g = { loading: 0, preload: null };
        if (s = l.querySelector(
          sr(r)
        ))
          g.loading = 5;
        else {
          e = q(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = ln.get(r)) && af(e, n);
          var E = s = l.createElement("link");
          ft(E), wt(E, "link", e), E._p = new Promise(function(D, k) {
            E.onload = D, E.onerror = k;
          }), E.addEventListener("load", function() {
            g.loading |= 1;
          }), E.addEventListener("error", function() {
            g.loading |= 2;
          }), g.loading |= 4, Qi(s, t, l);
        }
        s = {
          type: "stylesheet",
          instance: s,
          count: 1,
          state: g
        }, o.set(r, s);
      }
    }
  }
  function Tx(e, t) {
    Kn.X(e, t);
    var n = no;
    if (n && e) {
      var l = wa(n).hoistableScripts, o = ao(e), r = l.get(o);
      r || (r = n.querySelector(fr(o)), r || (e = q({ src: e, async: !0 }, t), (t = ln.get(o)) && of(e, t), r = n.createElement("script"), ft(r), wt(r, "link", e), n.head.appendChild(r)), r = {
        type: "script",
        instance: r,
        count: 1,
        state: null
      }, l.set(o, r));
    }
  }
  function Ox(e, t) {
    Kn.M(e, t);
    var n = no;
    if (n && e) {
      var l = wa(n).hoistableScripts, o = ao(e), r = l.get(o);
      r || (r = n.querySelector(fr(o)), r || (e = q({ src: e, async: !0, type: "module" }, t), (t = ln.get(o)) && of(e, t), r = n.createElement("script"), ft(r), wt(r, "link", e), n.head.appendChild(r)), r = {
        type: "script",
        instance: r,
        count: 1,
        state: null
      }, l.set(o, r));
    }
  }
  function E0(e, t, n, l) {
    var o = (o = ll.current) ? ur(o) : null;
    if (!o) throw Error(c(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = lo(n.href), t = wa(
          o
        ).hoistableStyles, l = t.get(n), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = lo(n.href);
          var r = wa(
            o
          ).hoistableStyles, s = r.get(e);
          if (s || (o = o.ownerDocument || o, s = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, r.set(e, s), (r = o.querySelector(
            sr(e)
          )) ? r._p || (s.instance = r, s.state.loading = 5) : (r = ln.get(e), r || (r = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, ln.set(e, r)), Nx(
            o,
            e,
            r,
            s.state
          ))), t && l === null)
            throw Error(c(528, ""));
          return s;
        }
        if (t && l !== null)
          throw Error(c(529, ""));
        return null;
      case "script":
        return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = ao(n), t = wa(
          o
        ).hoistableScripts, l = t.get(n), l || (l = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, l)), l) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(c(444, e));
    }
  }
  function lo(e) {
    return 'href="' + Pt(e) + '"';
  }
  function sr(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function C0(e) {
    return q({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function Nx(e, t, n, l) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[jr] !== !0) {
        l.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[jr] = !0, t.onload = t.onerror = Ud.bind(null, t), wt(t, "link", n), ft(t), e.head.appendChild(t);
    l.preload = t, t.addEventListener("load", function() {
      return l.loading |= 1;
    }), t.addEventListener("error", function() {
      return l.loading |= 2;
    });
  }
  function ao(e) {
    return '[src="' + Pt(e) + '"]';
  }
  function fr(e) {
    return "script[async]" + e;
  }
  function _0(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var l = e.querySelector(
            'style[data-href~="' + Pt(n.href) + '"]'
          );
          if (l)
            return t.instance = l, ft(l), l;
          var o = q({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return l = (e.ownerDocument || e).createElement(
            "style"
          ), ft(l), wt(l, "style", o), Qi(l, n.precedence, e), t.instance = l;
        case "stylesheet":
          o = lo(n.href);
          var r = e.querySelector(
            sr(o)
          );
          if (r)
            return t.state.loading |= 4, t.instance = r, ft(r), r;
          l = C0(n), (o = ln.get(o)) && af(l, o), r = (e.ownerDocument || e).createElement("link"), ft(r);
          var s = r;
          return s._p = new Promise(function(g, E) {
            s.onload = g, s.onerror = E;
          }), wt(r, "link", l), t.state.loading |= 4, Qi(r, n.precedence, e), t.instance = r;
        case "script":
          return r = ao(n.src), (o = e.querySelector(
            fr(r)
          )) ? (t.instance = o, ft(o), o) : (l = n, (o = ln.get(r)) && (l = q({}, n), of(l, o)), e = e.ownerDocument || e, o = e.createElement("script"), ft(o), wt(o, "link", l), e.head.appendChild(o), t.instance = o);
        case "void":
          return null;
        default:
          throw Error(c(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (l = t.instance, t.state.loading |= 4, Qi(l, n.precedence, e));
    return t.instance;
  }
  function Qi(e, t, n) {
    for (var l = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), o = l.length ? l[l.length - 1] : null, r = o, s = 0; s < l.length; s++) {
      var g = l[s];
      if (g.dataset.precedence === t) r = g;
      else if (r !== o) break;
    }
    r ? r.parentNode.insertBefore(e, r.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
  }
  function af(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function of(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Zi = null;
  function T0(e, t, n) {
    if (Zi === null) {
      var l = /* @__PURE__ */ new Map(), o = Zi = /* @__PURE__ */ new Map();
      o.set(n, l);
    } else
      o = Zi, l = o.get(n), l || (l = /* @__PURE__ */ new Map(), o.set(n, l));
    if (l.has(e)) return l;
    for (l.set(e, null), n = n.getElementsByTagName(e), o = 0; o < n.length; o++) {
      var r = n[o];
      if (!(r[To] || r[vt] || e === "link" && r.getAttribute("rel") === "stylesheet") && r.namespaceURI !== "http://www.w3.org/2000/svg") {
        var s = r.getAttribute(t) || "";
        s = e + s;
        var g = l.get(s);
        g ? g.push(r) : l.set(s, [r]);
      }
    }
    return l;
  }
  function rf(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function Ax(e, t, n) {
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
  function O0(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function N0(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function A0(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function R0(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += A0(t), e.suspenseyImages.push(t)), e = Mx.bind(e), t.decode().then(e, e));
  }
  function Rx(e, t, n, l) {
    if (n.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var o = lo(l.href), r = t.querySelector(
          sr(o)
        );
        if (r) {
          t = r._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = dr.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = r, ft(r);
          return;
        }
        r = t.ownerDocument || t, l = C0(l), (o = ln.get(o)) && af(l, o), r = r.createElement("link"), ft(r);
        var s = r;
        s._p = new Promise(function(g, E) {
          s.onload = g, s.onerror = E;
        }), wt(r, "link", l), n.instance = r;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = dr.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var Ki = 0;
  function zx(e, t) {
    return e.stylesheets && e.count === 0 && Pi(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var l = setTimeout(function() {
        if (e.stylesheets && Pi(e, e.stylesheets), e.unsuspend) {
          var r = e.unsuspend;
          e.unsuspend = null, r();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Ki === 0 && (Ki = 62500 * P1());
      var o = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Pi(e, e.stylesheets), e.unsuspend)) {
            var r = e.unsuspend;
            e.unsuspend = null, r();
          }
        },
        (e.imgBytes > Ki ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(l), clearTimeout(o);
      };
    } : null;
  }
  function z0(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) Pi(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function dr() {
    this.count--, z0(this);
  }
  function Mx() {
    this.imgCount--, z0(this);
  }
  var Ji = null;
  function Pi(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Ji = /* @__PURE__ */ new Map(), t.forEach(Dx, e), Ji = null, dr.call(e));
  }
  function Dx(e, t) {
    if (!(t.state.loading & 4)) {
      var n = Ji.get(e);
      if (n) var l = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), Ji.set(e, n);
        for (var o = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), r = 0; r < o.length; r++) {
          var s = o[r];
          (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") && (n.set(s.dataset.precedence, s), l = s);
        }
        l && n.set(null, l);
      }
      o = t.instance, s = o.getAttribute("data-precedence"), r = n.get(s) || l, r === l && n.set(null, o), n.set(s, o), this.count++, l = dr.bind(this), o.addEventListener("load", l), o.addEventListener("error", l), r ? r.parentNode.insertBefore(o, r.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(o, e.firstChild)), t.state.loading |= 4;
    }
  }
  var oo = {
    $$typeof: F,
    Provider: null,
    Consumer: null,
    _currentValue: ye,
    _currentValue2: ye,
    _threadCount: 0
  };
  function jx(e, t, n, l, o, r, s, g, E) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Vc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Vc(0), this.hiddenUpdates = Vc(null), this.identifierPrefix = l, this.onUncaughtError = o, this.onCaughtError = r, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = E, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function M0(e, t, n, l, o, r, s, g, E, D, k, K) {
    return e = new jx(
      e,
      t,
      n,
      s,
      E,
      D,
      k,
      K,
      g
    ), t = 1, r === !0 && (t |= 24), r = zt(3, null, null, t), e.current = r, r.stateNode = e, t = wu(), t.refCount++, e.pooledCache = t, t.refCount++, r.memoizedState = {
      element: l,
      isDehydrated: n,
      cache: t
    }, _u(r), e;
  }
  function D0(e) {
    return e ? (e = za, e) : za;
  }
  function j0(e, t, n, l, o, r) {
    o = D0(o), l.context === null ? l.context = o : l.pendingContext = o, l = hl(t), l.payload = { element: n }, r = r === void 0 ? null : r, r !== null && (l.callback = r), n = gl(e, l, t), n !== null && (Ut(n, e, t), Go(n, e, t));
  }
  function U0(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function cf(e, t) {
    U0(e, t), (e = e.alternate) && U0(e, t);
  }
  function H0(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ql(e, 67108864);
      t !== null && Ut(t, e, 67108864), cf(e, 67108864);
    }
  }
  function L0(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Zt();
      t = Yc(t);
      var n = Ql(e, t);
      n !== null && Ut(n, e, t), cf(e, t);
    }
  }
  var ro = !0;
  function Ux(e, t, n, l) {
    var o = W.T;
    W.T = null;
    var r = ae.p;
    try {
      ae.p = 2, uf(e, t, n, l);
    } finally {
      ae.p = r, W.T = o;
    }
  }
  function Hx(e, t, n, l) {
    var o = W.T;
    W.T = null;
    var r = ae.p;
    try {
      ae.p = 8, uf(e, t, n, l);
    } finally {
      ae.p = r, W.T = o;
    }
  }
  function uf(e, t, n, l) {
    if (ro) {
      var o = sf(l);
      if (o === null)
        Gs(
          e,
          t,
          l,
          Ii,
          n
        ), k0(e, l);
      else if (Bx(
        o,
        e,
        t,
        n,
        l
      ))
        l.stopPropagation();
      else if (k0(e, l), t & 4 && -1 < Lx.indexOf(e)) {
        for (; o !== null; ) {
          var r = xa(o);
          if (r !== null)
            switch (r.tag) {
              case 3:
                if (r = r.stateNode, r.current.memoizedState.isDehydrated) {
                  var s = Vl(r.pendingLanes);
                  if (s !== 0) {
                    var g = r;
                    for (g.pendingLanes |= 2, g.entangledLanes |= 2; s; ) {
                      var E = 1 << 31 - kt(s);
                      g.entanglements[1] |= E, s &= ~E;
                    }
                    _n(r), (He & 6) === 0 && (Ui = Lt() + 500, or(0));
                  }
                }
                break;
              case 31:
              case 13:
                g = Ql(r, 2), g !== null && Ut(g, r, 2), Bi(), cf(r, 2);
            }
          if (r = sf(l), r === null && Gs(
            e,
            t,
            l,
            Ii,
            n
          ), r === o) break;
          o = r;
        }
        o !== null && l.stopPropagation();
      } else
        Gs(
          e,
          t,
          l,
          null,
          n
        );
    }
  }
  function sf(e) {
    return e = Jc(e), ff(e);
  }
  var Ii = null;
  function ff(e) {
    if (Ii = null, e = Yl(e), e !== null) {
      var t = d(e);
      if (t === null) e = null;
      else {
        var n = t.tag;
        if (n === 13) {
          if (e = m(t), e !== null) return e;
          e = null;
        } else if (n === 31) {
          if (e = v(t), e !== null) return e;
          e = null;
        } else if (n === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Ii = e, null;
  }
  function B0(e) {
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
        switch (Py()) {
          case Ed:
            return 2;
          case Cd:
            return 8;
          case Ar:
          case Iy:
            return 32;
          case _d:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var df = !1, Ol = null, Nl = null, Al = null, mr = /* @__PURE__ */ new Map(), hr = /* @__PURE__ */ new Map(), Rl = [], Lx = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function k0(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Ol = null;
        break;
      case "dragenter":
      case "dragleave":
        Nl = null;
        break;
      case "mouseover":
      case "mouseout":
        Al = null;
        break;
      case "pointerover":
      case "pointerout":
        mr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        hr.delete(t.pointerId);
    }
  }
  function gr(e, t, n, l, o, r) {
    return e === null || e.nativeEvent !== r ? (e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: l,
      nativeEvent: r,
      targetContainers: [o]
    }, t !== null && (t = xa(t), t !== null && H0(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, o !== null && t.indexOf(o) === -1 && t.push(o), e);
  }
  function Bx(e, t, n, l, o) {
    switch (t) {
      case "focusin":
        return Ol = gr(
          Ol,
          e,
          t,
          n,
          l,
          o
        ), !0;
      case "dragenter":
        return Nl = gr(
          Nl,
          e,
          t,
          n,
          l,
          o
        ), !0;
      case "mouseover":
        return Al = gr(
          Al,
          e,
          t,
          n,
          l,
          o
        ), !0;
      case "pointerover":
        var r = o.pointerId;
        return mr.set(
          r,
          gr(
            mr.get(r) || null,
            e,
            t,
            n,
            l,
            o
          )
        ), !0;
      case "gotpointercapture":
        return r = o.pointerId, hr.set(
          r,
          gr(
            hr.get(r) || null,
            e,
            t,
            n,
            l,
            o
          )
        ), !0;
    }
    return !1;
  }
  function V0(e) {
    var t = Yl(e.target);
    if (t !== null) {
      var n = d(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = m(n), t !== null) {
            e.blockedOn = t, Md(e.priority, function() {
              L0(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = v(n), t !== null) {
            e.blockedOn = t, Md(e.priority, function() {
              L0(n);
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
  function Fi(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = sf(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var l = new n.constructor(
          n.type,
          n
        );
        Kc = l, n.target.dispatchEvent(l), Kc = null;
      } else
        return t = xa(n), t !== null && H0(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Y0(e, t, n) {
    Fi(e) && n.delete(t);
  }
  function kx() {
    df = !1, Ol !== null && Fi(Ol) && (Ol = null), Nl !== null && Fi(Nl) && (Nl = null), Al !== null && Fi(Al) && (Al = null), mr.forEach(Y0), hr.forEach(Y0);
  }
  function $i(e, t) {
    e.blockedOn === t && (e.blockedOn = null, df || (df = !0, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      kx
    )));
  }
  var Wi = null;
  function q0(e) {
    Wi !== e && (Wi = e, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      function() {
        Wi === e && (Wi = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], l = e[t + 1], o = e[t + 2];
          if (typeof l != "function") {
            if (ff(l || n) === null)
              continue;
            break;
          }
          var r = xa(n);
          r !== null && (e.splice(t, 3), t -= 3, Zu(
            r,
            {
              pending: !0,
              data: o,
              method: n.method,
              action: l
            },
            l,
            o
          ));
        }
      }
    ));
  }
  function io(e) {
    function t(E) {
      return $i(E, e);
    }
    Ol !== null && $i(Ol, e), Nl !== null && $i(Nl, e), Al !== null && $i(Al, e), mr.forEach(t), hr.forEach(t);
    for (var n = 0; n < Rl.length; n++) {
      var l = Rl[n];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < Rl.length && (n = Rl[0], n.blockedOn === null); )
      V0(n), n.blockedOn === null && Rl.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (l = 0; l < n.length; l += 3) {
        var o = n[l], r = n[l + 1], s = o[Rt] || null;
        if (typeof r == "function")
          s || q0(n);
        else if (s) {
          var g = null;
          if (r && r.hasAttribute("formAction")) {
            if (o = r, s = r[Rt] || null)
              g = s.formAction;
            else if (ff(o) !== null) continue;
          } else g = s.action;
          typeof g == "function" ? n[l + 1] = g : (n.splice(l, 3), l -= 3), q0(n);
        }
      }
  }
  function G0() {
    function e(r) {
      r.canIntercept && r.info === "react-transition" && r.intercept({
        handler: function() {
          return new Promise(function(s) {
            return o = s;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      o !== null && (o(), o = null), l || setTimeout(n, 20);
    }
    function n() {
      if (!l && !navigation.transition) {
        var r = navigation.currentEntry;
        r && r.url != null && navigation.navigate(r.url, {
          state: r.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var l = !1, o = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
        l = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), o !== null && (o(), o = null);
      };
    }
  }
  function mf(e) {
    this._internalRoot = e;
  }
  ec.prototype.render = mf.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(c(409));
    var n = t.current, l = Zt();
    j0(n, l, e, t, null, null);
  }, ec.prototype.unmount = mf.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      j0(e.current, 2, null, e, null, null), Bi(), t[ba] = null;
    }
  };
  function ec(e) {
    this._internalRoot = e;
  }
  ec.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = zd();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Rl.length && t !== 0 && t < Rl[n].priority; n++) ;
      Rl.splice(n, 0, e), n === 0 && V0(e);
    }
  };
  var X0 = i.version;
  if (X0 !== "19.3.1")
    throw Error(
      c(
        527,
        X0,
        "19.3.1"
      )
    );
  ae.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(c(188)) : (e = Object.keys(e).join(","), Error(c(268, e)));
    return e = p(t), e = e !== null ? b(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Vx = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: W,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var tc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!tc.isDisabled && tc.supportsFiber)
      try {
        Eo = tc.inject(
          Vx
        ), Bt = tc;
      } catch {
      }
  }
  return pr.createRoot = function(e, t) {
    if (!f(e)) throw Error(c(299));
    var n = !1, l = "", o = Dh, r = jh, s = Uh;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (r = t.onCaughtError), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = M0(
      e,
      1,
      !1,
      null,
      null,
      n,
      l,
      null,
      o,
      r,
      s,
      G0
    ), e[ba] = t.current, qs(e), new mf(t);
  }, pr.hydrateRoot = function(e, t, n) {
    if (!f(e)) throw Error(c(299));
    var l = !1, o = "", r = Dh, s = jh, g = Uh, E = null;
    return n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onUncaughtError !== void 0 && (r = n.onUncaughtError), n.onCaughtError !== void 0 && (s = n.onCaughtError), n.onRecoverableError !== void 0 && (g = n.onRecoverableError), n.formState !== void 0 && (E = n.formState)), t = M0(
      e,
      1,
      !0,
      t,
      n ?? null,
      l,
      o,
      E,
      r,
      s,
      g,
      G0
    ), t.context = D0(null), n = t.current, l = Zt(), l = Yc(l), o = hl(l), o.callback = null, gl(n, o, l), n = l, t.current.lanes = n, _o(t, n), _n(t), e[ba] = t.current, qs(e), new ec(t);
  }, pr.version = "19.3.1", pr;
}
var ev;
function Fx() {
  if (ev) return gf.exports;
  ev = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (i) {
        console.error(i);
      }
  }
  return a(), gf.exports = Ix(), gf.exports;
}
var $x = Fx(), x = If();
const br = /* @__PURE__ */ Gx(x), po = /* @__PURE__ */ qx({
  __proto__: null,
  default: br
}, [x]), Qv = x.createContext(null);
function Wx() {
  return x.useContext(Qv) ?? void 0;
}
const ew = ({ container: a, children: i }) => /* @__PURE__ */ w.jsx(Qv.Provider, { value: a, children: i });
function tw(a) {
  const i = new CSSStyleSheet();
  try {
    i.replaceSync(a);
  } catch (u) {
    console.warn("[HassBridge] Failed to construct CSSStyleSheet synchronously:", u);
  }
  return i;
}
function nw(a, i, u) {
  if ("adoptedStyleSheets" in a && Array.isArray(a.adoptedStyleSheets))
    a.adoptedStyleSheets = [...a.adoptedStyleSheets, i];
  else {
    const c = document.createElement("style");
    c.textContent = u, a.appendChild(c);
  }
}
function Zv(a) {
  const { component: i, styles: u, onHassChange: c, cardSize: f = 4, getStubConfig: d } = a, m = tw(u);
  class v extends HTMLElement {
    constructor() {
      super(), this._shadowRoot = this.attachShadow({ mode: "open" }), nw(this._shadowRoot, m, u), this._appContainer = document.createElement("div"), this._appContainer.className = "ha-react-app-root w-full min-h-full dark", this._portalContainer = document.createElement("div"), this._portalContainer.className = "ha-react-portal-root dark", this._shadowRoot.appendChild(this._appContainer), this._shadowRoot.appendChild(this._portalContainer);
    }
    // --- Home Assistant Card Lifecycle ---
    setConfig(p) {
      this._config = p, this._render();
    }
    getCardSize() {
      return typeof f == "function" && this._config ? f(this._config) : typeof f == "number" ? f : 4;
    }
    static getStubConfig(p, b) {
      return d ? d(p, b) : {};
    }
    // --- Home Assistant Panel & Card State Sync ---
    set hass(p) {
      this._hass = p, this._syncTheme(), c && c(p), this._render();
    }
    set narrow(p) {
      this._narrow = p, this._render();
    }
    set panel(p) {
      this._panel = p, this._render();
    }
    // --- Web Component Mount / Unmount ---
    connectedCallback() {
      this._root || (this._root = $x.createRoot(this._appContainer)), this._syncTheme(), this._render();
    }
    disconnectedCallback() {
      this._root && (this._root.unmount(), this._root = void 0);
    }
    _syncTheme() {
      this._hass?.themes?.darkMode !== !1 ? (this._appContainer.classList.add("dark"), this._portalContainer.classList.add("dark"), this._appContainer.classList.remove("light"), this._portalContainer.classList.remove("light")) : (this._appContainer.classList.remove("dark"), this._portalContainer.classList.remove("dark"), this._appContainer.classList.add("light"), this._portalContainer.classList.add("light"));
    }
    _render() {
      if (!this._root) return;
      const p = {
        hass: this._hass,
        config: this._config,
        narrow: this._narrow,
        panel: this._panel
      };
      this._root.render(
        /* @__PURE__ */ w.jsx(ew, { container: this._portalContainer, children: /* @__PURE__ */ w.jsx(i, { ...p }) })
      );
    }
  }
  return v;
}
const tv = (a) => {
  let i;
  const u = /* @__PURE__ */ new Set(), c = (p, b) => {
    const h = typeof p == "function" ? p(i) : p;
    if (!Object.is(h, i)) {
      const S = i;
      i = b ?? (typeof h != "object" || h === null) ? h : Object.assign({}, i, h), u.forEach((C) => C(i, S));
    }
  }, f = () => i, v = { setState: c, getState: f, getInitialState: () => y, subscribe: (p) => (u.add(p), () => u.delete(p)) }, y = i = a(c, f, v);
  return v;
}, lw = ((a) => a ? tv(a) : tv), aw = (a) => a;
function ow(a, i = aw) {
  const u = br.useSyncExternalStore(
    a.subscribe,
    br.useCallback(() => i(a.getState()), [a, i]),
    () => i(a.getInitialState())
  );
  return br.useDebugValue(u), u;
}
const nv = (a) => {
  const i = lw(a), u = (c) => ow(i, c);
  return Object.assign(u, i), u;
}, rw = ((a) => a ? nv(a) : nv);
function lv(a, i, u, c) {
  const f = new Set(i), d = { ...u }, m = { ...c };
  for (const v of a)
    f.has(v.node_id) || f.add(v.node_id), d[v.node_id] || (d[v.node_id] = v.brand), m[v.node_id] || (m[v.node_id] = v.latest_version || v.installed_version);
  return { expanded: f, brands: d, versions: m };
}
const On = rw((a, i) => ({
  hass: null,
  fleetNodes: [],
  unmanagedCandidates: [],
  isLoading: !0,
  isRefreshing: !1,
  expandedNodes: /* @__PURE__ */ new Set(),
  selectedBrands: {},
  selectedVersions: {},
  submitting: {},
  errors: {},
  setHass: (u) => {
    const c = i();
    if (u.states && c.fleetNodes.length > 0) {
      let f = !1;
      const d = c.fleetNodes.map((m) => {
        if (!m.diagnostics) return m;
        let v = !1, y = !1;
        const p = { ...m.diagnostics };
        for (const [h, S] of Object.entries(m.diagnostics)) {
          const C = u.states[S.entity_id];
          C && (C.state !== S.state && (p[h] = { ...S, state: C.state }, y = !0), C.state !== "unavailable" && C.state !== "unknown" && (v = !0));
        }
        const b = v ? !0 : m.is_online;
        return b !== m.is_online && (f = !0, y = !0), y ? { ...m, diagnostics: p, is_online: b } : m;
      });
      if (f) {
        a({ hass: u, fleetNodes: d });
        return;
      }
    }
    a({ hass: u });
  },
  toggleAccordion: (u) => {
    const { expandedNodes: c, fleetNodes: f, probeNode: d } = i(), m = new Set(c);
    if (m.has(u))
      m.delete(u);
    else {
      m.add(u);
      const v = f.find((y) => y.node_id === u);
      v && d(v.entry_id);
    }
    a({ expandedNodes: m });
  },
  setSelectedBrand: (u, c) => {
    a((f) => ({
      selectedBrands: { ...f.selectedBrands, [u]: c }
    }));
  },
  setSelectedVersion: (u, c) => {
    a((f) => ({
      selectedVersions: { ...f.selectedVersions, [u]: c }
    }));
  },
  subscribeFleet: async () => {
    const { hass: u, fetchFleet: c } = i();
    if (!u?.connection) return () => {
    };
    a({ isLoading: !0 });
    try {
      return await u.connection.subscribeMessage(
        (d) => {
          const m = d.managed_nodes || [], v = d.unmanaged_candidates || [];
          a((y) => {
            const { expanded: p, brands: b, versions: h } = lv(
              m,
              y.expandedNodes,
              y.selectedBrands,
              y.selectedVersions
            );
            return {
              fleetNodes: m,
              unmanagedCandidates: v,
              isLoading: !1,
              expandedNodes: p,
              selectedBrands: b,
              selectedVersions: h
            };
          });
        },
        { type: "linkerlabs/fleet/subscribe" }
      );
    } catch (f) {
      return console.warn("WebSocket subscription fallback to polling:", f), await c(), () => {
      };
    }
  },
  fetchFleet: async (u = !1) => {
    const { hass: c } = i();
    if (c?.connection) {
      u || a({ isLoading: !0 });
      try {
        const f = await c.connection.sendMessagePromise({
          type: "linkerlabs/fleet/get_devices"
        }), d = f.managed_nodes || [], m = f.unmanaged_candidates || [];
        a((v) => {
          const { expanded: y, brands: p, versions: b } = lv(
            d,
            v.expandedNodes,
            v.selectedBrands,
            v.selectedVersions
          );
          return {
            fleetNodes: d,
            unmanagedCandidates: m,
            isLoading: !1,
            expandedNodes: y,
            selectedBrands: p,
            selectedVersions: b
          };
        });
      } catch (f) {
        console.error("Failed to query LinkerLabs fleet:", f), a({ isLoading: !1 });
      }
    }
  },
  refreshFleet: async () => {
    const { hass: u, fetchFleet: c } = i();
    if (u?.connection) {
      a({ isRefreshing: !0 });
      try {
        await u.connection.sendMessagePromise({
          type: "linkerlabs/fleet/refresh"
        }), await u.connection.sendMessagePromise({
          type: "linkerlabs/fleet/probe_node"
        }), await c(!0);
      } catch (f) {
        console.error("Fleet refresh failed:", f);
      } finally {
        a({ isRefreshing: !1 });
      }
    }
  },
  probeNode: async (u) => {
    const { hass: c, fetchFleet: f } = i();
    if (c?.connection)
      try {
        const d = {
          type: "linkerlabs/fleet/probe_node"
        };
        u && (d.entry_id = u), await c.connection.sendMessagePromise(d), await f(!0);
      } catch (d) {
        console.debug("On-demand node probe completed:", d);
      }
  },
  flashNode: async (u) => {
    const { hass: c, selectedBrands: f, selectedVersions: d, fetchFleet: m } = i();
    if (!c?.connection) return;
    const v = f[u.node_id] || u.brand, y = d[u.node_id] || u.latest_version;
    a((p) => ({
      submitting: { ...p.submitting, [u.node_id]: !0 },
      errors: { ...p.errors, [u.node_id]: "" }
    }));
    try {
      await c.connection.sendMessagePromise({
        type: "linkerlabs/fleet/flash_node",
        entry_id: u.entry_id,
        target_brand: v,
        target_version: y
      }), await m(!0);
    } catch (p) {
      const b = p instanceof Error ? p.message : String(p);
      a((h) => ({
        errors: { ...h.errors, [u.node_id]: b }
      }));
    } finally {
      a((p) => ({
        submitting: { ...p.submitting, [u.node_id]: !1 }
      }));
    }
  },
  flashEntity: async (u, c, f) => {
    const { hass: d } = i();
    if (d) {
      a((m) => ({
        submitting: { ...m.submitting, [u]: !0 },
        errors: { ...m.errors, [u]: "" }
      }));
      try {
        await d.callService("linkerlabs", "flash_firmware", {
          entity_id: u,
          target_brand: c,
          target_version: f
        });
      } catch (m) {
        const v = m instanceof Error ? m.message : String(m);
        a((y) => ({
          errors: { ...y.errors, [u]: v }
        }));
      } finally {
        a((m) => ({
          submitting: { ...m.submitting, [u]: !1 }
        }));
      }
    }
  }
}));
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const iw = (a) => a.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Kv = (...a) => a.filter((i, u, c) => !!i && i.trim() !== "" && c.indexOf(i) === u).join(" ").trim();
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var cw = {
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
const uw = x.forwardRef(
  ({
    color: a = "currentColor",
    size: i = 24,
    strokeWidth: u = 2,
    absoluteStrokeWidth: c,
    className: f = "",
    children: d,
    iconNode: m,
    ...v
  }, y) => x.createElement(
    "svg",
    {
      ref: y,
      ...cw,
      width: i,
      height: i,
      stroke: a,
      strokeWidth: c ? Number(u) * 24 / Number(i) : u,
      className: Kv("lucide", f),
      ...v
    },
    [
      ...m.map(([p, b]) => x.createElement(p, b)),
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
const Et = (a, i) => {
  const u = x.forwardRef(
    ({ className: c, ...f }, d) => x.createElement(uw, {
      ref: d,
      iconNode: i,
      className: Kv(`lucide-${iw(a)}`, c),
      ...f
    })
  );
  return u.displayName = `${a}`, u;
};
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const sw = [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
], Jv = Et("Activity", sw);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fw = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], dw = Et("Check", fw);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mw = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], Ff = Et("ChevronDown", mw);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hw = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]], gw = Et("ChevronUp", hw);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vw = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
], pw = Et("CircleAlert", vw);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yw = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], Pv = Et("CircleCheck", yw);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bw = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
], xw = Et("Clock", bw);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ww = [
  ["path", { d: "M12 13v8", key: "1l5pq0" }],
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }]
], Sw = Et("CloudUpload", ww);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ew = [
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
], Ec = Et("Cpu", Ew);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Cw = [
  ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
  ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
], _w = Et("Gauge", Cw);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Tw = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], Ow = Et("RefreshCw", Tw);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Nw = [
  ["path", { d: "M7 2h13a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-5", key: "bt2siv" }],
  ["path", { d: "M10 10 2.5 2.5C2 2 2 2.5 2 5v3a2 2 0 0 0 2 2h6z", key: "1hjrv1" }],
  ["path", { d: "M22 17v-1a2 2 0 0 0-2-2h-1", key: "1iynyr" }],
  ["path", { d: "M4 14a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16.5l1-.5.5.5-8-8H4z", key: "161ggg" }],
  ["path", { d: "M6 18h.01", key: "uhywen" }],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
], Aw = Et("ServerOff", Nw);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Rw = [
  ["rect", { width: "20", height: "8", x: "2", y: "2", rx: "2", ry: "2", key: "ngkwjq" }],
  ["rect", { width: "20", height: "8", x: "2", y: "14", rx: "2", ry: "2", key: "iecqi9" }],
  ["line", { x1: "6", x2: "6.01", y1: "6", y2: "6", key: "16zg32" }],
  ["line", { x1: "6", x2: "6.01", y1: "18", y2: "18", key: "nzw8ys" }]
], zw = Et("Server", Rw);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Mw = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], Dw = Et("ShieldCheck", Mw);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jw = [
  ["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]
], Uw = Et("Thermometer", jw);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Hw = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
], Lw = Et("Wifi", Hw);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Bw = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
], kw = Et("Zap", Bw), Vw = ({ fleetNodes: a }) => {
  const i = a.filter((m) => m.is_online !== !1).length, u = a.length - i, c = a.filter(
    (m) => m.latest_version && m.latest_version !== m.installed_version
  ).length, f = u === 0 ? "success" : i > 0 ? "warning" : "error", d = a.length === 0 ? "0 Nodes" : u === 0 ? `${i} Online` : i === 0 ? `${u} Offline` : `${i} Online • ${u} Offline`;
  return /* @__PURE__ */ w.jsxs("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-3 mb-6", children: [
    /* @__PURE__ */ w.jsxs("div", { className: "rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 flex flex-col justify-between shadow-sm", children: [
      /* @__PURE__ */ w.jsxs("div", { className: "flex items-center justify-between text-muted-foreground text-xs font-medium", children: [
        /* @__PURE__ */ w.jsx("span", { children: "Managed Nodes" }),
        /* @__PURE__ */ w.jsx(zw, { className: "h-3.5 w-3.5 opacity-60" })
      ] }),
      /* @__PURE__ */ w.jsxs("div", { className: "mt-2 flex items-center gap-2", children: [
        /* @__PURE__ */ w.jsx(
          "span",
          {
            className: `inline-block h-2 w-2 rounded-full ${f === "success" ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]" : f === "warning" ? "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]" : "bg-rose-400 shadow-[0_0_8px_rgba(244,63,94,0.6)]"}`
          }
        ),
        /* @__PURE__ */ w.jsx("span", { className: "text-sm font-semibold text-foreground", children: d })
      ] })
    ] }),
    /* @__PURE__ */ w.jsxs("div", { className: "rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 flex flex-col justify-between shadow-sm", children: [
      /* @__PURE__ */ w.jsxs("div", { className: "flex items-center justify-between text-muted-foreground text-xs font-medium", children: [
        /* @__PURE__ */ w.jsx("span", { children: "Firmware Lifecycle" }),
        /* @__PURE__ */ w.jsx(Jv, { className: "h-3.5 w-3.5 opacity-60" })
      ] }),
      /* @__PURE__ */ w.jsx("div", { className: "mt-2", children: /* @__PURE__ */ w.jsx(
        "span",
        {
          className: `text-sm font-semibold ${c > 0 ? "text-amber-400" : "text-emerald-400"}`,
          children: c > 0 ? `${c} Update Available` : "All Up to Date"
        }
      ) })
    ] }),
    /* @__PURE__ */ w.jsxs("div", { className: "rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 flex flex-col justify-between shadow-sm", children: [
      /* @__PURE__ */ w.jsxs("div", { className: "flex items-center justify-between text-muted-foreground text-xs font-medium", children: [
        /* @__PURE__ */ w.jsx("span", { children: "LAN Socket Push" }),
        /* @__PURE__ */ w.jsx(Ec, { className: "h-3.5 w-3.5 opacity-60" })
      ] }),
      /* @__PURE__ */ w.jsx("div", { className: "mt-2 text-sm font-semibold text-foreground", children: "Port 3232 (Direct)" })
    ] }),
    /* @__PURE__ */ w.jsxs("div", { className: "rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 flex flex-col justify-between shadow-sm", children: [
      /* @__PURE__ */ w.jsxs("div", { className: "flex items-center justify-between text-muted-foreground text-xs font-medium", children: [
        /* @__PURE__ */ w.jsx("span", { children: "Hardware Profile" }),
        /* @__PURE__ */ w.jsx(Dw, { className: "h-3.5 w-3.5 opacity-60" })
      ] }),
      /* @__PURE__ */ w.jsx("div", { className: "mt-2 text-sm font-semibold text-foreground", children: "Rev 1.0 (ESP32)" })
    ] })
  ] });
}, Yw = ({ candidates: a }) => {
  if (!a || a.length === 0) return null;
  const i = a[0];
  return /* @__PURE__ */ w.jsxs("div", { className: "mb-6 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 shadow-sm flex items-start gap-3", children: [
    /* @__PURE__ */ w.jsx("div", { className: "p-2 rounded-lg bg-amber-500/20 text-amber-400 mt-0.5", children: /* @__PURE__ */ w.jsx(kw, { className: "h-5 w-5" }) }),
    /* @__PURE__ */ w.jsxs("div", { children: [
      /* @__PURE__ */ w.jsx("div", { className: "text-sm font-semibold text-amber-300 flex items-center gap-2", children: /* @__PURE__ */ w.jsxs("span", { children: [
        a.length,
        " Unmanaged OpenHVAC Controller Detected on LAN"
      ] }) }),
      /* @__PURE__ */ w.jsxs("div", { className: "text-xs text-amber-200/80 mt-1", children: [
        "Found ",
        /* @__PURE__ */ w.jsx("strong", { children: i.title }),
        " (",
        i.host,
        ") broadcasting OpenHVAC zeroconf. It is ready for adoption into LinkerLabs supervisor for 1-click LAN differential firmware updates."
      ] })
    ] })
  ] });
};
function qw(a) {
  const i = parseInt(a, 10);
  if (isNaN(i)) return a;
  const u = Math.floor(i / 3600), c = Math.floor(i % 3600 / 60);
  return u > 24 ? `${Math.floor(u / 24)}d ${u % 24}h` : `${u}h ${c}m`;
}
function Gw(a) {
  return {
    mitsubishi: "Mitsubishi Electric (CN105)",
    daikin: "Daikin (S21)",
    midea: "Midea / Carrier / Pioneer",
    panasonic: "Panasonic (CZ-TACG1)",
    hisense: "Hisense (UART)"
  }[a.toLowerCase()] || a.toUpperCase();
}
function Iv(a) {
  var i, u, c = "";
  if (typeof a == "string" || typeof a == "number") c += a;
  else if (typeof a == "object") if (Array.isArray(a)) {
    var f = a.length;
    for (i = 0; i < f; i++) a[i] && (u = Iv(a[i])) && (c && (c += " "), c += u);
  } else for (u in a) a[u] && (c && (c += " "), c += u);
  return c;
}
function Fv() {
  for (var a, i, u = 0, c = "", f = arguments.length; u < f; u++) (a = arguments[u]) && (i = Iv(a)) && (c && (c += " "), c += i);
  return c;
}
const av = (a) => typeof a == "boolean" ? `${a}` : a === 0 ? "0" : a, ov = Fv, $v = (a, i) => (u) => {
  var c;
  if (i?.variants == null) return ov(a, u?.class, u?.className);
  const { variants: f, defaultVariants: d } = i, m = Object.keys(f).map((p) => {
    const b = u?.[p], h = d?.[p];
    if (b === null) return null;
    const S = av(b) || av(h);
    return f[p][S];
  }), v = u && Object.entries(u).reduce((p, b) => {
    let [h, S] = b;
    return S === void 0 || (p[h] = S), p;
  }, {}), y = i == null || (c = i.compoundVariants) === null || c === void 0 ? void 0 : c.reduce((p, b) => {
    let { class: h, className: S, ...C } = b;
    return Object.entries(C).every((M) => {
      let [N, _] = M;
      return Array.isArray(_) ? _.includes({
        ...d,
        ...v
      }[N]) : {
        ...d,
        ...v
      }[N] === _;
    }) ? [
      ...p,
      h,
      S
    ] : p;
  }, []);
  return ov(a, m, y, u?.class, u?.className);
}, Xw = (a, i) => {
  const u = new Array(a.length + i.length);
  for (let c = 0; c < a.length; c++)
    u[c] = a[c];
  for (let c = 0; c < i.length; c++)
    u[a.length + c] = i[c];
  return u;
}, Qw = (a, i) => ({
  classGroupId: a,
  validator: i
}), Wv = (a = /* @__PURE__ */ new Map(), i = null, u) => ({
  nextPart: a,
  validators: i,
  classGroupId: u
}), pc = "-", rv = [], Zw = "arbitrary..", Kw = (a) => {
  const i = Pw(a), {
    conflictingClassGroups: u,
    conflictingClassGroupModifiers: c
  } = a;
  return {
    getClassGroupId: (m) => {
      if (m.startsWith("[") && m.endsWith("]"))
        return Jw(m);
      const v = m.split(pc), y = v[0] === "" && v.length > 1 ? 1 : 0;
      return ep(v, y, i);
    },
    getConflictingClassGroupIds: (m, v) => {
      if (v) {
        const y = c[m], p = u[m];
        return y ? p ? Xw(p, y) : y : p || rv;
      }
      return u[m] || rv;
    }
  };
}, ep = (a, i, u) => {
  if (a.length - i === 0)
    return u.classGroupId;
  const f = a[i], d = u.nextPart.get(f);
  if (d) {
    const p = ep(a, i + 1, d);
    if (p) return p;
  }
  const m = u.validators;
  if (m === null)
    return;
  const v = i === 0 ? a.join(pc) : a.slice(i).join(pc), y = m.length;
  for (let p = 0; p < y; p++) {
    const b = m[p];
    if (b.validator(v))
      return b.classGroupId;
  }
}, Jw = (a) => a.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const i = a.slice(1, -1), u = i.indexOf(":"), c = i.slice(0, u);
  return c ? Zw + c : void 0;
})(), Pw = (a) => {
  const {
    theme: i,
    classGroups: u
  } = a;
  return Iw(u, i);
}, Iw = (a, i) => {
  const u = Wv();
  for (const c in a) {
    const f = a[c];
    $f(f, u, c, i);
  }
  return u;
}, $f = (a, i, u, c) => {
  const f = a.length;
  for (let d = 0; d < f; d++) {
    const m = a[d];
    Fw(m, i, u, c);
  }
}, Fw = (a, i, u, c) => {
  if (typeof a == "string") {
    $w(a, i, u);
    return;
  }
  if (typeof a == "function") {
    Ww(a, i, u, c);
    return;
  }
  eS(a, i, u, c);
}, $w = (a, i, u) => {
  const c = a === "" ? i : tp(i, a);
  c.classGroupId = u;
}, Ww = (a, i, u, c) => {
  if (tS(a)) {
    $f(a(c), i, u, c);
    return;
  }
  i.validators === null && (i.validators = []), i.validators.push(Qw(u, a));
}, eS = (a, i, u, c) => {
  const f = Object.entries(a), d = f.length;
  for (let m = 0; m < d; m++) {
    const [v, y] = f[m];
    $f(y, tp(i, v), u, c);
  }
}, tp = (a, i) => {
  let u = a;
  const c = i.split(pc), f = c.length;
  for (let d = 0; d < f; d++) {
    const m = c[d];
    let v = u.nextPart.get(m);
    v || (v = Wv(), u.nextPart.set(m, v)), u = v;
  }
  return u;
}, tS = (a) => "isThemeGetter" in a && a.isThemeGetter === !0, nS = (a) => {
  if (a < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let i = 0, u = /* @__PURE__ */ Object.create(null), c = /* @__PURE__ */ Object.create(null);
  const f = (d, m) => {
    u[d] = m, i++, i > a && (i = 0, c = u, u = /* @__PURE__ */ Object.create(null));
  };
  return {
    get(d) {
      let m = u[d];
      if (m !== void 0)
        return m;
      if ((m = c[d]) !== void 0)
        return f(d, m), m;
    },
    set(d, m) {
      d in u ? u[d] = m : f(d, m);
    }
  };
}, Rf = "!", iv = ":", lS = [], cv = (a, i, u, c, f) => ({
  modifiers: a,
  hasImportantModifier: i,
  baseClassName: u,
  maybePostfixModifierPosition: c,
  isExternal: f
}), aS = (a) => {
  const {
    prefix: i,
    experimentalParseClassName: u
  } = a;
  let c = (f) => {
    const d = [];
    let m = 0, v = 0, y = 0, p;
    const b = f.length;
    for (let N = 0; N < b; N++) {
      const _ = f[N];
      if (m === 0 && v === 0) {
        if (_ === iv) {
          d.push(f.slice(y, N)), y = N + 1;
          continue;
        }
        if (_ === "/") {
          p = N;
          continue;
        }
      }
      _ === "[" ? m++ : _ === "]" ? m-- : _ === "(" ? v++ : _ === ")" && v--;
    }
    const h = d.length === 0 ? f : f.slice(y);
    let S = h, C = !1;
    h.endsWith(Rf) ? (S = h.slice(0, -1), C = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      h.startsWith(Rf) && (S = h.slice(1), C = !0)
    );
    const M = p && p > y ? p - y : void 0;
    return cv(d, C, S, M);
  };
  if (i) {
    const f = i + iv, d = c;
    c = (m) => m.startsWith(f) ? d(m.slice(f.length)) : cv(lS, !1, m, void 0, !0);
  }
  if (u) {
    const f = c;
    c = (d) => u({
      className: d,
      parseClassName: f
    });
  }
  return c;
}, oS = (a) => {
  const i = /* @__PURE__ */ new Map();
  return a.orderSensitiveModifiers.forEach((u, c) => {
    i.set(u, 1e6 + c);
  }), (u) => {
    const c = [];
    let f = [];
    for (let d = 0; d < u.length; d++) {
      const m = u[d], v = m[0] === "[", y = i.has(m);
      v || y ? (f.length > 0 && (f.sort(), c.push(...f), f = []), c.push(m)) : f.push(m);
    }
    return f.length > 0 && (f.sort(), c.push(...f)), c;
  };
}, rS = (a) => ({
  cache: nS(a.cacheSize),
  parseClassName: aS(a),
  sortModifiers: oS(a),
  postfixLookupClassGroupIds: iS(a),
  ...Kw(a)
}), iS = (a) => {
  const i = /* @__PURE__ */ Object.create(null), u = a.postfixLookupClassGroups;
  if (u)
    for (let c = 0; c < u.length; c++)
      i[u[c]] = !0;
  return i;
}, cS = /\s+/, uS = (a, i) => {
  const {
    parseClassName: u,
    getClassGroupId: c,
    getConflictingClassGroupIds: f,
    sortModifiers: d,
    postfixLookupClassGroupIds: m
  } = i, v = [], y = a.trim().split(cS);
  let p = "";
  for (let b = y.length - 1; b >= 0; b -= 1) {
    const h = y[b], {
      isExternal: S,
      modifiers: C,
      hasImportantModifier: M,
      baseClassName: N,
      maybePostfixModifierPosition: _
    } = u(h);
    if (S) {
      p = h + (p.length > 0 ? " " + p : p);
      continue;
    }
    let R = !!_, U;
    if (R) {
      const q = N.substring(0, _);
      U = c(q);
      const V = U && m[U] ? c(N) : void 0;
      V && V !== U && (U = V, R = !1);
    } else
      U = c(N);
    if (!U) {
      if (!R) {
        p = h + (p.length > 0 ? " " + p : p);
        continue;
      }
      if (U = c(N), !U) {
        p = h + (p.length > 0 ? " " + p : p);
        continue;
      }
      R = !1;
    }
    const L = C.length === 0 ? "" : C.length === 1 ? C[0] : d(C).join(":"), B = M ? L + Rf : L, J = B + U;
    if (v.indexOf(J) > -1)
      continue;
    v.push(J);
    const Y = f(U, R);
    for (let q = 0; q < Y.length; ++q) {
      const V = Y[q];
      v.push(B + V);
    }
    p = h + (p.length > 0 ? " " + p : p);
  }
  return p;
}, sS = (...a) => {
  let i = 0, u, c, f = "";
  for (; i < a.length; )
    (u = a[i++]) && (c = np(u)) && (f && (f += " "), f += c);
  return f;
}, np = (a) => {
  if (typeof a == "string")
    return a;
  let i, u = "";
  for (let c = 0; c < a.length; c++)
    a[c] && (i = np(a[c])) && (u && (u += " "), u += i);
  return u;
}, fS = (a, ...i) => {
  let u, c, f, d;
  const m = (y) => {
    const p = i.reduce((b, h) => h(b), a());
    return u = rS(p), c = u.cache.get, f = u.cache.set, d = v, v(y);
  }, v = (y) => {
    const p = c(y);
    if (p)
      return p;
    const b = uS(y, u);
    return f(y, b), b;
  };
  return d = m, (...y) => d(sS(...y));
}, dS = [], ct = (a) => {
  const i = (u) => u[a] || dS;
  return i.isThemeGetter = !0, i.themeKey = a, i;
}, lp = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, ap = /^\((?:(\w[\w-]*):)?(.+)\)$/i, mS = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, hS = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, gS = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, vS = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark)\(.+\)$/, pS = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, yS = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Ml = (a) => mS.test(a), _e = (a) => !!a && !Number.isNaN(Number(a)), Tn = (a) => !!a && Number.isInteger(Number(a)), xf = (a) => a.endsWith("%") && _e(a.slice(0, -1)), Jn = (a) => hS.test(a), op = () => !0, bS = (a) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  gS.test(a) && !vS.test(a)
), Wf = () => !1, xS = (a) => pS.test(a), wS = (a) => yS.test(a), SS = (a) => !ce(a) && !se(a), ES = (a) => a.startsWith("@container") && (a[10] === "/" && a[11] !== void 0 || a[11] === "s" && a[16] !== void 0 && a.startsWith("-size/", 10) || a[11] === "n" && a[18] !== void 0 && a.startsWith("-normal/", 10)), CS = (a) => Ll(a, cp, Wf), ce = (a) => lp.test(a), ua = (a) => Ll(a, up, bS), uv = (a) => Ll(a, MS, _e), _S = (a) => Ll(a, fp, op), TS = (a) => Ll(a, sp, Wf), sv = (a) => Ll(a, rp, Wf), OS = (a) => Ll(a, ip, wS), nc = (a) => Ll(a, dp, xS), se = (a) => ap.test(a), yr = (a) => ga(a, up), NS = (a) => ga(a, sp), fv = (a) => ga(a, rp), AS = (a) => ga(a, cp), RS = (a) => ga(a, ip), lc = (a) => ga(a, dp, !0), zS = (a) => ga(a, fp, !0), Ll = (a, i, u) => {
  const c = lp.exec(a);
  return c ? c[1] ? i(c[1]) : u(c[2]) : !1;
}, ga = (a, i, u = !1) => {
  const c = ap.exec(a);
  return c ? c[1] ? i(c[1]) : u : !1;
}, rp = (a) => a === "position" || a === "percentage", ip = (a) => a === "image" || a === "url", cp = (a) => a === "length" || a === "size" || a === "bg-size", up = (a) => a === "length", MS = (a) => a === "number", sp = (a) => a === "family-name", fp = (a) => a === "number" || a === "weight", dp = (a) => a === "shadow", DS = () => {
  const a = ct("color"), i = ct("font"), u = ct("text"), c = ct("font-weight"), f = ct("tracking"), d = ct("leading"), m = ct("breakpoint"), v = ct("container"), y = ct("spacing"), p = ct("radius"), b = ct("shadow"), h = ct("inset-shadow"), S = ct("text-shadow"), C = ct("drop-shadow"), M = ct("blur"), N = ct("perspective"), _ = ct("aspect"), R = ct("ease"), U = ct("animate"), L = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], B = () => [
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
  ], J = () => [...B(), se, ce], Y = () => ["auto", "hidden", "clip", "visible", "scroll"], q = () => ["auto", "contain", "none"], V = () => [se, ce, y], ne = () => [Ml, "full", "auto", ...V()], ue = () => [Tn, "none", "subgrid", se, ce], fe = () => ["auto", {
    span: ["full", Tn, se, ce]
  }, Tn, se, ce], oe = () => [Tn, "auto", se, ce], ge = () => ["auto", "min", "max", "fr", se, ce], ve = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], F = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], G = () => ["auto", ...V()], $ = () => [Ml, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...V()], P = () => [v, Ml, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...V()], re = () => [Ml, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...V()], X = () => [a, se, ce], we = () => [...B(), fv, sv, {
    position: [se, ce]
  }], De = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], Ze = () => ["auto", "cover", "contain", AS, CS, {
    size: [se, ce]
  }], O = () => [xf, yr, ua], Q = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    p,
    se,
    ce
  ], I = () => ["", _e, yr, ua], le = () => ["solid", "dashed", "dotted", "double"], be = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], me = () => [_e, xf, fv, sv], ee = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    M,
    se,
    ce
  ], W = () => ["none", _e, se, ce], ae = () => ["none", _e, se, ce], ye = () => [_e, se, ce], Ne = () => [Ml, "full", ...V()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [Jn],
      breakpoint: [Jn],
      color: [op],
      container: [Jn],
      "drop-shadow": [Jn],
      ease: ["in", "out", "in-out"],
      font: [SS],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [Jn],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [Jn],
      shadow: [Jn],
      spacing: ["px", _e],
      text: [Jn],
      "text-shadow": [Jn],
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
        aspect: ["auto", "square", Ml, ce, se, _]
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
        "@container": ["", "normal", "size", se, ce]
      }],
      /**
       * Container Name
       * @see https://tailwindcss.com/docs/responsive-design#named-containers
       */
      "container-named": [ES],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [_e, "auto", ce, se, v]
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
        object: J()
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: Y()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": Y()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": Y()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: q()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": q()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": q()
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
        inset: ne()
      }],
      /**
       * Inset Inline
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": ne()
      }],
      /**
       * Inset Block
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": ne()
      }],
      /**
       * Inset Inline Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-s` in next major release
       */
      start: [{
        "inset-s": ne(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-s-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        start: ne()
      }],
      /**
       * Inset Inline End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-e` in next major release
       */
      end: [{
        "inset-e": ne(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-e-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        end: ne()
      }],
      /**
       * Inset Block Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-bs": [{
        "inset-bs": ne()
      }],
      /**
       * Inset Block End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-be": [{
        "inset-be": ne()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: ne()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: ne()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: ne()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: ne()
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
        z: [Tn, "auto", se, ce]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [Ml, "full", "auto", v, ...V()]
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
        flex: [_e, Ml, "auto", "initial", "none", ce]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", _e, se, ce]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", _e, se, ce]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [Tn, "first", "last", "none", se, ce]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": ue()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: fe()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": oe()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": oe()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": ue()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: fe()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": oe()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": oe()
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
        gap: V()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": V()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": V()
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: [...ve(), "normal"]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": [...F(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...F()]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...ve()]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: [...F(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...F(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": ve()
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": [...F(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...F()]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: V()
      }],
      /**
       * Padding Inline
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: V()
      }],
      /**
       * Padding Block
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: V()
      }],
      /**
       * Padding Inline Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: V()
      }],
      /**
       * Padding Inline End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: V()
      }],
      /**
       * Padding Block Start
       * @see https://tailwindcss.com/docs/padding
       */
      pbs: [{
        pbs: V()
      }],
      /**
       * Padding Block End
       * @see https://tailwindcss.com/docs/padding
       */
      pbe: [{
        pbe: V()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: V()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: V()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: V()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: V()
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: G()
      }],
      /**
       * Margin Inline
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: G()
      }],
      /**
       * Margin Block
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: G()
      }],
      /**
       * Margin Inline Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: G()
      }],
      /**
       * Margin Inline End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: G()
      }],
      /**
       * Margin Block Start
       * @see https://tailwindcss.com/docs/margin
       */
      mbs: [{
        mbs: G()
      }],
      /**
       * Margin Block End
       * @see https://tailwindcss.com/docs/margin
       */
      mbe: [{
        mbe: G()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: G()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: G()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: G()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: G()
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x": [{
        "space-x": V()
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
        "space-y": V()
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
        size: $()
      }],
      /**
       * Inline Size
       * @see https://tailwindcss.com/docs/inline-size
       */
      "inline-size": [{
        inline: ["auto", ...P()]
      }],
      /**
       * Min-Inline Size
       * @see https://tailwindcss.com/docs/min-inline-size
       */
      "min-inline-size": [{
        "min-inline": ["auto", ...P()]
      }],
      /**
       * Max-Inline Size
       * @see https://tailwindcss.com/docs/max-inline-size
       */
      "max-inline-size": [{
        "max-inline": ["none", ...P()]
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
        w: [v, "screen", ...$()]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [
          v,
          "screen",
          /** Deprecated. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "none",
          ...$()
        ]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [
          v,
          "screen",
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "prose",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          {
            screen: [m]
          },
          ...$()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", "lh", ...$()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "lh", "none", ...$()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", "lh", "none", ...$()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", u, yr, ua]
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
        font: [c, zS, _S]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", xf, ce]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [NS, TS, i]
      }],
      /**
       * Font Feature Settings
       * @see https://tailwindcss.com/docs/font-feature-settings
       */
      "font-features": [{
        "font-features": [ce]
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
        tracking: [f, se, ce]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [_e, "none", se, uv]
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
          ...V()
        ]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", se, ce]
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
        list: ["disc", "decimal", "none", se, ce]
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
        decoration: [_e, "from-font", "auto", se, ua]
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
        "underline-offset": [_e, "auto", se, ce]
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
        indent: V()
      }],
      /**
       * Tab Size
       * @see https://tailwindcss.com/docs/tab-size
       */
      "tab-size": [{
        tab: [Tn, se, ce]
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", se, ce]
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
        content: ["none", se, ce]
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
        bg: Ze()
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          linear: [{
            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, Tn, se, ce],
          radial: ["", se, ce],
          conic: ["", Tn, se, ce]
        }, RS, OS]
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
        border: I()
      }],
      /**
       * Border Width Inline
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": I()
      }],
      /**
       * Border Width Block
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": I()
      }],
      /**
       * Border Width Inline Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": I()
      }],
      /**
       * Border Width Inline End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": I()
      }],
      /**
       * Border Width Block Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-bs": [{
        "border-bs": I()
      }],
      /**
       * Border Width Block End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-be": [{
        "border-be": I()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": I()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": I()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": I()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": I()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": I()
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
        "divide-y": I()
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
        "outline-offset": [_e, se, ce]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", _e, yr, ua]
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
          b,
          lc,
          nc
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
        "inset-shadow": ["none", h, lc, nc]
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
        ring: I()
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
        "ring-offset": [_e, ua]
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
        "inset-ring": I()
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
        "text-shadow": ["none", S, lc, nc]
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
        opacity: [_e, se, ce]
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
        "mask-linear": [_e]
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
        "mask-radial": [se, ce]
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
        "mask-radial-at": B()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [_e]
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
        mask: Ze()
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
        mask: ["none", se, ce]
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
          se,
          ce
        ]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: ee()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [_e, se, ce]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [_e, se, ce]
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
          C,
          lc,
          nc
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
        grayscale: ["", _e, se, ce]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [_e, se, ce]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", _e, se, ce]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [_e, se, ce]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", _e, se, ce]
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
          se,
          ce
        ]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": ee()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [_e, se, ce]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [_e, se, ce]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", _e, se, ce]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [_e, se, ce]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", _e, se, ce]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [_e, se, ce]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [_e, se, ce]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", _e, se, ce]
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
        "border-spacing": V()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": V()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": V()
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
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", se, ce]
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
        duration: [_e, "initial", se, ce]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", R, se, ce]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [_e, se, ce]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", U, se, ce]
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
        perspective: [N, se, ce]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": J()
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
        scale: ae()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": ae()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": ae()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": ae()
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
        transform: [se, ce, "", "none", "gpu", "cpu"]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: J()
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
        translate: Ne()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": Ne()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": Ne()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": Ne()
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
        zoom: [Tn, se, ce]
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
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", se, ce]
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
        "scroll-m": V()
      }],
      /**
       * Scroll Margin Inline
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": V()
      }],
      /**
       * Scroll Margin Block
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": V()
      }],
      /**
       * Scroll Margin Inline Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": V()
      }],
      /**
       * Scroll Margin Inline End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": V()
      }],
      /**
       * Scroll Margin Block Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbs": [{
        "scroll-mbs": V()
      }],
      /**
       * Scroll Margin Block End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbe": [{
        "scroll-mbe": V()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": V()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": V()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": V()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": V()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": V()
      }],
      /**
       * Scroll Padding Inline
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": V()
      }],
      /**
       * Scroll Padding Block
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": V()
      }],
      /**
       * Scroll Padding Inline Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": V()
      }],
      /**
       * Scroll Padding Inline End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": V()
      }],
      /**
       * Scroll Padding Block Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbs": [{
        "scroll-pbs": V()
      }],
      /**
       * Scroll Padding Block End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbe": [{
        "scroll-pbe": V()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": V()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": V()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": V()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": V()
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
        "will-change": ["auto", "scroll", "contents", "transform", se, ce]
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
        stroke: [_e, yr, ua, uv]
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
}, jS = /* @__PURE__ */ fS(DS);
function mn(...a) {
  return jS(Fv(a));
}
const US = $v(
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
function In({ className: a, variant: i, ...u }) {
  return /* @__PURE__ */ w.jsx("div", { className: mn(US({ variant: i }), a), ...u });
}
const HS = $v(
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
), ed = x.forwardRef(
  ({ className: a, variant: i, size: u, ...c }, f) => /* @__PURE__ */ w.jsx(
    "button",
    {
      className: mn(HS({ variant: i, size: u, className: a })),
      ref: f,
      ...c
    }
  )
);
ed.displayName = "Button";
var LS = Object.defineProperty, an = (a, i) => LS(a, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function BS(a, i) {
  const u = x.createContext(i);
  u.displayName = a + "Context";
  const c = /* @__PURE__ */ an((d) => {
    const { children: m, ...v } = d, y = x.useMemo(() => v, Object.values(v));
    return /* @__PURE__ */ w.jsx(u.Provider, { value: y, children: m });
  }, "Provider");
  c.displayName = a + "Provider";
  function f(d, m = {}) {
    const { optional: v = !1 } = m, y = x.useContext(u);
    if (y) return y;
    if (i !== void 0) return i;
    if (!v)
      throw new Error(`\`${d}\` must be used within \`${a}\``);
  }
  return an(f, "useContext"), [c, f];
}
an(BS, "createContext");
// @__NO_SIDE_EFFECTS__
function yo(a, i = []) {
  let u = [];
  function c(d, m) {
    const v = x.createContext(m);
    v.displayName = d + "Context";
    const y = u.length;
    u = [...u, m];
    const p = /* @__PURE__ */ an((h) => {
      const { scope: S, children: C, ...M } = h, N = S?.[a]?.[y] || v, _ = x.useMemo(() => M, Object.values(M));
      return /* @__PURE__ */ w.jsx(N.Provider, { value: _, children: C });
    }, "Provider");
    p.displayName = d + "Provider";
    function b(h, S, C = {}) {
      const { optional: M = !1 } = C, N = S?.[a]?.[y] || v, _ = x.useContext(N);
      if (_) return _;
      if (m !== void 0) return m;
      if (!M)
        throw new Error(`\`${h}\` must be used within \`${d}\``);
    }
    return an(b, "useContext"), [p, b];
  }
  an(c, "createContext");
  const f = /* @__PURE__ */ an(() => {
    const d = u.map((m) => x.createContext(m));
    return /* @__PURE__ */ an(function(v) {
      const y = v?.[a] || d;
      return x.useMemo(
        () => ({ [`__scope${a}`]: { ...v, [a]: y } }),
        [v, y]
      );
    }, "useScope");
  }, "createScope");
  return f.scopeName = a, [c, mp(f, ...i)];
}
an(yo, "createContextScope");
function mp(...a) {
  const i = a[0];
  if (a.length === 1) return i;
  const u = /* @__PURE__ */ an(() => {
    const c = a.map((f) => ({
      useScope: f(),
      scopeName: f.scopeName
    }));
    return /* @__PURE__ */ an(function(d) {
      const m = c.reduce((v, { useScope: y, scopeName: p }) => {
        const h = y(d)[`__scope${p}`];
        return { ...v, ...h };
      }, {});
      return x.useMemo(() => ({ [`__scope${i.scopeName}`]: m }), [m]);
    }, "useComposedScopes");
  }, "createScope");
  return u.scopeName = i.scopeName, u;
}
an(mp, "composeContextScopes");
var Er = Xv(), kS = Object.defineProperty, td = (a, i) => kS(a, "name", { value: i, configurable: !0 });
function zf(a, i) {
  if (typeof a == "function")
    return a(i);
  a != null && (a.current = i);
}
td(zf, "setRef");
function hp(...a) {
  return (i) => {
    let u = !1;
    const c = a.map((f) => {
      const d = zf(f, i);
      return !u && typeof d == "function" && (u = !0), d;
    });
    if (u)
      return () => {
        for (let f = 0; f < c.length; f++) {
          const d = c[f];
          typeof d == "function" ? d() : zf(a[f], null);
        }
      };
  };
}
td(hp, "composeRefs");
function et(...a) {
  return x.useCallback(hp(...a), a);
}
td(et, "useComposedRefs");
var VS = Object.defineProperty, Jt = (a, i) => VS(a, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function fa(a) {
  const i = x.forwardRef((u, c) => {
    let { children: f, ...d } = u, m = null, v = !1;
    const y = [];
    f = xp(f), x.Children.forEach(f, (S) => {
      if (yp(S)) {
        v = !0;
        const C = S;
        let M = "child" in C.props ? C.props.child : C.props.children;
        for (; nd(M) && typeof yc == "function"; )
          M = yc(M._payload);
        m = qS(C, M), y.push(m?.props?.children);
      } else
        y.push(S);
    }), m ? m = x.cloneElement(m, void 0, y) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !v && x.Children.count(f) === 1 && x.isValidElement(f) && (m = f)
    );
    const p = m ? pp(m) : void 0, b = et(c, p);
    if (!m) {
      if (f || f === 0)
        throw new Error(
          v ? QS(a) : XS(a)
        );
      return f;
    }
    const h = vp(d, m.props ?? {});
    return m.type !== x.Fragment && (h.ref = c ? b : p), x.cloneElement(m, h);
  });
  return i.displayName = `${a}.Slot`, i;
}
Jt(fa, "createSlot");
var gp = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function YS(a) {
  const i = /* @__PURE__ */ Jt((u) => "child" in u ? u.children(u.child) : u.children, "Slottable");
  return i.displayName = `${a}.Slottable`, i.__radixId = gp, i;
}
Jt(YS, "createSlottable");
var qS = /* @__PURE__ */ Jt((a, i) => "child" in a.props ? x.isValidElement(i) ? x.cloneElement(i, void 0, a.props.children(i.props.children)) : null : x.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function vp(a, i) {
  const u = { ...i };
  for (const c in i) {
    const f = a[c], d = i[c];
    /^on[A-Z]/.test(c) ? f && d ? u[c] = (...v) => {
      const y = d(...v);
      return f(...v), y;
    } : f && (u[c] = f) : c === "style" ? u[c] = { ...f, ...d } : c === "className" ? u[c] = [f, d].filter(Boolean).join(" ") : c === "aria-describedby" && (u[c] = wp(d, f));
  }
  return { ...a, ...u };
}
Jt(vp, "mergeProps");
function pp(a) {
  let i = Object.getOwnPropertyDescriptor(a.props, "ref")?.get, u = i && "isReactWarning" in i && i.isReactWarning;
  return u ? a.ref : (i = Object.getOwnPropertyDescriptor(a, "ref")?.get, u = i && "isReactWarning" in i && i.isReactWarning, u ? a.props.ref : a.props.ref || a.ref);
}
Jt(pp, "getElementRef");
function yp(a) {
  return x.isValidElement(a) && typeof a.type == "function" && "__radixId" in a.type && a.type.__radixId === gp;
}
Jt(yp, "isSlottable");
var GS = Symbol.for("react.lazy");
function nd(a) {
  return a != null && typeof a == "object" && "$$typeof" in a && a.$$typeof === GS && "_payload" in a && bp(a._payload);
}
Jt(nd, "isLazyComponent");
function bp(a) {
  return typeof a == "object" && a !== null && "then" in a;
}
Jt(bp, "isPromiseLike");
function xp(a) {
  let i = a;
  for (; nd(i) && typeof yc == "function"; )
    i = yc(i._payload);
  return i;
}
Jt(xp, "useUnwrappedLazy");
function wp(...a) {
  const i = /* @__PURE__ */ new Set();
  for (const u of a)
    if (typeof u == "string")
      for (const c of String(u).trim().split(/\s+/))
        c && i.add(c);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
Jt(wp, "concatAriaDescribedby");
var XS = /* @__PURE__ */ Jt((a) => `${a} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), QS = /* @__PURE__ */ Jt((a) => `${a} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), yc = po[" use ".trim().toString()], ZS = Object.defineProperty, KS = (a, i) => ZS(a, "name", { value: i, configurable: !0 }), JS = [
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
], st = JS.reduce((a, i) => {
  const u = /* @__PURE__ */ fa(`Primitive.${i}`), c = x.forwardRef((f, d) => {
    const { asChild: m, ...v } = f, y = m ? u : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ w.jsx(y, { ...v, ref: d });
  });
  return c.displayName = `Primitive.${i}`, { ...a, [i]: c };
}, {});
function Sp(a, i) {
  a && Er.flushSync(() => a.dispatchEvent(i));
}
KS(Sp, "dispatchDiscreteCustomEvent");
var PS = Object.defineProperty, tl = (a, i) => PS(a, "name", { value: i, configurable: !0 }), Ep = "Progress", ld = 100, [IS, O5] = /* @__PURE__ */ yo(Ep), [FS, $S] = IS(Ep), Cp = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ tl(function(i, u) {
    const {
      __scopeProgress: c,
      value: f = null,
      max: d,
      getValueLabel: m = _p,
      ...v
    } = i;
    (d || d === 0) && !Mf(d) && console.error(Tp(`${d}`, "Progress"));
    const y = Mf(d) ? d : ld;
    f !== null && !Df(f, y) && console.error(Op(`${f}`, "Progress"));
    const p = Df(f, y) ? f : null, b = xr(p) ? m(p, y) : void 0;
    return /* @__PURE__ */ w.jsx(FS, { scope: c, value: p, max: y, children: /* @__PURE__ */ w.jsx(
      st.div,
      {
        "aria-valuemax": y,
        "aria-valuemin": 0,
        "aria-valuenow": xr(p) ? p : void 0,
        "aria-valuetext": b,
        role: "progressbar",
        "data-state": ad(p, y),
        "data-value": p ?? void 0,
        "data-max": y,
        ...v,
        ref: u
      }
    ) });
  }, "Progress")
), WS = "ProgressIndicator", e2 = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ tl(function(i, u) {
    const { __scopeProgress: c, ...f } = i, d = $S(WS, c);
    return /* @__PURE__ */ w.jsx(
      st.div,
      {
        "data-state": ad(d.value, d.max),
        "data-value": d.value ?? void 0,
        "data-max": d.max,
        ...f,
        ref: u
      }
    );
  }, "ProgressIndicator")
);
function _p(a, i) {
  return `${Math.round(a / i * 100)}%`;
}
tl(_p, "defaultGetValueLabel");
function ad(a, i) {
  return a == null ? "indeterminate" : a === i ? "complete" : "loading";
}
tl(ad, "getProgressState");
function xr(a) {
  return typeof a == "number";
}
tl(xr, "isNumber");
function Mf(a) {
  return xr(a) && !isNaN(a) && a > 0;
}
tl(Mf, "isValidMaxNumber");
function Df(a, i) {
  return xr(a) && !isNaN(a) && a <= i && a >= 0;
}
tl(Df, "isValidValueNumber");
function Tp(a, i) {
  return `Invalid prop \`max\` of value \`${a}\` supplied to \`${i}\`. Only numbers greater than 0 are valid max values. Defaulting to \`${ld}\`.`;
}
tl(Tp, "getInvalidMaxError");
function Op(a, i) {
  return `Invalid prop \`value\` of value \`${a}\` supplied to \`${i}\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${ld} if no \`max\` prop is set)
  - \`null\` or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`;
}
tl(Op, "getInvalidValueError");
const Np = x.forwardRef(({ className: a, value: i, ...u }, c) => /* @__PURE__ */ w.jsx(
  Cp,
  {
    ref: c,
    className: mn(
      "relative h-2.5 w-full overflow-hidden rounded-full bg-slate-800/80 border border-slate-700/50",
      a
    ),
    ...u,
    children: /* @__PURE__ */ w.jsx(
      e2,
      {
        className: "h-full w-full flex-1 bg-gradient-to-r from-sky-500 to-blue-600 transition-all duration-300",
        style: { transform: `translateX(-${100 - (i || 0)}%)` }
      }
    )
  }
));
Np.displayName = Cp.displayName;
var t2 = Object.defineProperty, n2 = (a, i) => t2(a, "name", { value: i, configurable: !0 });
function jf(a, [i, u]) {
  return Math.min(u, Math.max(i, a));
}
n2(jf, "clamp");
var l2 = Object.defineProperty, bo = (a, i) => l2(a, "name", { value: i, configurable: !0 }), Ap = !!(typeof window < "u" && window.document && window.document.createElement);
function We(a, i, { checkForDefaultPrevented: u = !0 } = {}) {
  return /* @__PURE__ */ bo(function(f) {
    if (a?.(f), u === !1 || !f || !f.defaultPrevented)
      return i?.(f);
  }, "handleEvent");
}
bo(We, "composeEventHandlers");
function a2(a) {
  if (!Ap)
    throw new Error("Cannot access window outside of the DOM");
  return a?.ownerDocument?.defaultView ?? window;
}
bo(a2, "getOwnerWindow");
function Uf(a) {
  if (!Ap)
    throw new Error("Cannot access document outside of the DOM");
  return a?.ownerDocument ?? document;
}
bo(Uf, "getOwnerDocument");
function Rp(a, i = !1) {
  const { activeElement: u } = Uf(a);
  if (!u?.nodeName)
    return null;
  if (zp(u) && u.contentDocument)
    return Rp(u.contentDocument.body, i);
  if (i) {
    const c = u.getAttribute("aria-activedescendant");
    if (c) {
      const f = Uf(u).getElementById(c);
      if (f)
        return f;
    }
  }
  return u;
}
bo(Rp, "getActiveElement");
function zp(a) {
  return a.tagName === "IFRAME";
}
bo(zp, "isFrame");
var rt = globalThis?.document ? x.useLayoutEffect : () => {
}, o2 = Object.defineProperty, ut = (a, i) => o2(a, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Mp(a) {
  const i = a + "CollectionProvider", [u, c] = /* @__PURE__ */ yo(i), [f, d] = u(
    i,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), m = /* @__PURE__ */ ut((N) => {
    const { scope: _, children: R } = N, U = x.useRef(null), L = x.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ w.jsx(f, { scope: _, itemMap: L, collectionRef: U, children: R });
  }, "CollectionProvider");
  m.displayName = i;
  const v = a + "CollectionSlot", y = /* @__PURE__ */ fa(v), p = x.forwardRef(
    (N, _) => {
      const { scope: R, children: U } = N, L = d(v, R), B = et(_, L.collectionRef);
      return /* @__PURE__ */ w.jsx(y, { ref: B, children: U });
    }
  );
  p.displayName = v;
  const b = a + "CollectionItemSlot", h = "data-radix-collection-item", S = /* @__PURE__ */ fa(b), C = x.forwardRef(
    (N, _) => {
      const { scope: R, children: U, ...L } = N, B = x.useRef(null), J = et(_, B), Y = d(b, R);
      return x.useEffect(() => (Y.itemMap.set(B, { ref: B, ...L }), () => void Y.itemMap.delete(B))), /* @__PURE__ */ w.jsx(S, { [h]: "", ref: J, children: U });
    }
  );
  C.displayName = b;
  function M(N) {
    const _ = d(a + "CollectionConsumer", N);
    return x.useCallback(() => {
      const U = _.collectionRef.current;
      if (!U) return [];
      const L = Array.from(U.querySelectorAll(`[${h}]`));
      return Array.from(_.itemMap.values()).sort(
        (Y, q) => L.indexOf(Y.ref.current) - L.indexOf(q.ref.current)
      );
    }, [_.collectionRef, _.itemMap]);
  }
  return ut(M, "useCollection"), [
    { Provider: m, Slot: p, ItemSlot: C },
    M,
    c
  ];
}
ut(Mp, "createCollection");
var dv = /* @__PURE__ */ new WeakMap(), ac = class Dl extends Map {
  static {
    ut(this, "OrderedDict");
  }
  #e;
  constructor(i) {
    super(i), this.#e = [...super.keys()], dv.set(this, !0);
  }
  set(i, u) {
    return dv.get(this) && !this.has(i) && this.#e.push(i), super.set(i, u), this;
  }
  /**
   * Sets a key-value pair so that it ends up at the given index.
   * - Existing keys are moved
   * - Negative indices count from the end of the resulting dictionary, so
   *   inserting at -1 makes the item the last one, -2 the second to last, etc.
   * - Out-of-range indices are clamped
   */
  insert(i, u, c) {
    const f = this.has(u), d = f ? this.size : this.size + 1, m = od(i), v = m >= 0 ? Math.min(m, d - 1) : Math.max(d + m, 0);
    if (f ? this.#e.indexOf(u) === v : v === this.size)
      return this.set(u, c), this;
    const y = this.#e.filter((b) => b !== u);
    y.splice(v, 0, u);
    const p = y.map((b) => [
      b,
      b === u ? c : this.get(b)
    ]);
    this.clear();
    for (const [b, h] of p)
      this.set(b, h);
    return this;
  }
  with(i, u, c) {
    const f = new Dl(this);
    return f.insert(i, u, c), f;
  }
  before(i) {
    const u = this.#e.indexOf(i) - 1;
    if (!(u < 0))
      return this.entryAt(u);
  }
  /**
   * Sets a new key-value pair at the position before the given key.
   */
  setBefore(i, u, c) {
    const f = this.#e.indexOf(i);
    if (f === -1)
      return this;
    const d = this.#e.indexOf(u), m = d !== -1 && d < f ? f - 1 : f;
    return this.insert(m, u, c);
  }
  after(i) {
    let u = this.#e.indexOf(i);
    if (u = u === -1 || u === this.size - 1 ? -1 : u + 1, u !== -1)
      return this.entryAt(u);
  }
  /**
   * Sets a new key-value pair at the position after the given key.
   */
  setAfter(i, u, c) {
    const f = this.#e.indexOf(i);
    if (f === -1)
      return this;
    const d = this.#e.indexOf(u), m = d !== -1 && d <= f ? f : f + 1;
    return this.insert(m, u, c);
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
    const u = super.delete(i);
    return u && this.#e.splice(this.#e.indexOf(i), 1), u;
  }
  deleteAt(i) {
    const u = this.keyAt(i);
    return u !== void 0 ? this.delete(u) : !1;
  }
  at(i) {
    const u = dc(this.#e, i);
    if (u !== void 0)
      return this.get(u);
  }
  entryAt(i) {
    const u = dc(this.#e, i);
    if (u !== void 0)
      return [u, this.get(u)];
  }
  indexOf(i) {
    return this.#e.indexOf(i);
  }
  keyAt(i) {
    return dc(this.#e, i);
  }
  from(i, u) {
    const c = this.indexOf(i);
    if (c === -1)
      return;
    let f = c + u;
    return f < 0 && (f = 0), f >= this.size && (f = this.size - 1), this.at(f);
  }
  keyFrom(i, u) {
    const c = this.indexOf(i);
    if (c === -1)
      return;
    let f = c + u;
    return f < 0 && (f = 0), f >= this.size && (f = this.size - 1), this.keyAt(f);
  }
  find(i, u) {
    let c = 0;
    for (const f of this) {
      if (Reflect.apply(i, u, [f, c, this]))
        return f;
      c++;
    }
  }
  findIndex(i, u) {
    let c = 0;
    for (const f of this) {
      if (Reflect.apply(i, u, [f, c, this]))
        return c;
      c++;
    }
    return -1;
  }
  filter(i, u) {
    const c = [];
    let f = 0;
    for (const d of this)
      Reflect.apply(i, u, [d, f, this]) && c.push(d), f++;
    return new Dl(c);
  }
  map(i, u) {
    const c = [];
    let f = 0;
    for (const d of this)
      c.push([d[0], Reflect.apply(i, u, [d, f, this])]), f++;
    return new Dl(c);
  }
  reduce(...i) {
    const [u, c] = i, f = i.length > 1;
    if (!f && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let d = 0, m = c;
    for (const v of this)
      d === 0 && !f ? m = v : m = Reflect.apply(u, this, [m, v, d, this]), d++;
    return m;
  }
  reduceRight(...i) {
    const [u, c] = i, f = i.length > 1;
    if (!f && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let d = c;
    for (let m = this.size - 1; m >= 0; m--) {
      const v = this.entryAt(m);
      m === this.size - 1 && !f ? d = v : d = Reflect.apply(u, this, [d, v, m, this]);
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
    const u = [...this.entries()].sort(i);
    this.clear();
    for (const [c, f] of u)
      this.set(c, f);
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
    const u = [...this.entries()].sort(i);
    return new Dl(u);
  }
  toReversed() {
    const i = new Dl();
    for (let u = this.size - 1; u >= 0; u--) {
      const c = this.keyAt(u), f = this.get(c);
      i.set(c, f);
    }
    return i;
  }
  toSpliced(...i) {
    const u = [...this.entries()];
    return u.splice(...i), new Dl(u);
  }
  slice(i, u) {
    const c = new Dl();
    for (const f of this.#e.slice(i, u))
      c.set(f, this.get(f));
    return c;
  }
  every(i, u) {
    let c = 0;
    for (const f of this) {
      if (!Reflect.apply(i, u, [f, c, this]))
        return !1;
      c++;
    }
    return !0;
  }
  some(i, u) {
    let c = 0;
    for (const f of this) {
      if (Reflect.apply(i, u, [f, c, this]))
        return !0;
      c++;
    }
    return !1;
  }
};
function dc(a, i) {
  if ("at" in Array.prototype)
    return Array.prototype.at.call(a, i);
  const u = Dp(a, i);
  return u === -1 ? void 0 : a[u];
}
ut(dc, "at");
function Dp(a, i) {
  const u = a.length, c = od(i), f = c >= 0 ? c : u + c;
  return f < 0 || f >= u ? -1 : f;
}
ut(Dp, "toSafeIndex");
function od(a) {
  return a !== a || a === 0 ? 0 : Math.trunc(a);
}
ut(od, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function r2(a) {
  const i = a + "CollectionProvider", [u, c] = /* @__PURE__ */ yo(i), [f, d] = u(i);
  f.displayName = a + "CollectionStableContextProvider";
  const [m, v] = u(i);
  m.displayName = a + "CollectionStatefulContextProvider";
  const y = /* @__PURE__ */ ut(({ state: Y, ...q }) => Y ? /* @__PURE__ */ w.jsx(b, { ...q, state: Y }) : /* @__PURE__ */ w.jsx(p, { ...q }), "CollectionProvider");
  y.displayName = i;
  const p = /* @__PURE__ */ ut((Y) => {
    const q = U();
    return /* @__PURE__ */ w.jsx(b, { ...Y, state: q });
  }, "CollectionInit");
  p.displayName = a + "CollectionInit";
  const b = /* @__PURE__ */ ut((Y) => {
    const { scope: q, children: V, state: ne } = Y, ue = x.useRef(null), [fe, oe] = x.useState(
      null
    ), ge = et(ue, oe), [ve, F] = ne, G = x.useRef(
      new ac()
    ), $ = x.useCallback(() => {
      const P = G.current;
      return Hp(P) || P.sort(mc), P;
    }, []);
    return x.useEffect(() => {
      if (!fe)
        return;
      const P = Lp(() => {
        F((re) => {
          const X = re.toSorted(mc);
          return X.some(([De], Ze) => re.keyAt(Ze) !== De) ? X : re;
        });
      });
      return P.observe(fe, {
        childList: !0,
        subtree: !0
      }), () => {
        P.disconnect();
      };
    }, [fe, F]), /* @__PURE__ */ w.jsx(
      f,
      {
        scope: q,
        collectionElementRef: ge,
        collectionElementRefObject: ue,
        getCollection: $,
        setCollection: F,
        registryRef: G,
        children: /* @__PURE__ */ w.jsx(
          m,
          {
            scope: q,
            collectionElement: fe,
            collection: ve,
            children: V
          }
        )
      }
    );
  }, "CollectionProviderImpl");
  b.displayName = a + "CollectionProviderImpl";
  const h = a + "CollectionSlot", S = /* @__PURE__ */ fa(h), C = x.forwardRef(
    (Y, q) => {
      const { scope: V, children: ne } = Y, ue = d(h, V), fe = et(q, ue.collectionElementRef);
      return /* @__PURE__ */ w.jsx(S, { ref: fe, children: ne });
    }
  );
  C.displayName = h;
  const M = a + "CollectionItemSlot", N = "data-radix-collection-item", _ = /* @__PURE__ */ fa(M), R = x.forwardRef(
    (Y, q) => {
      const { scope: V, children: ne, ...ue } = Y, fe = x.useRef(null), oe = d(M, V), { setCollection: ge, registryRef: ve } = oe, F = x.useRef(ue);
      jp(F.current, ue) || (F.current = ue);
      const G = F.current, $ = x.useCallback(
        (X) => {
          const we = ve.current;
          X ? we.set(X, {
            ...F.current,
            element: X
          }) : fe.current && we.delete(fe.current);
        },
        [ve]
      ), P = et(q, $, fe);
      rt(() => {
        const X = fe.current, we = ve.current;
        X && we.has(X) && we.set(X, { ...G, element: X });
      }, [G, ve]);
      const re = x.useRef(null);
      return x.useEffect(() => {
        const X = fe.current, we = re.current;
        (we?.element ?? null) === X && (!X || we?.itemData === G) || (re.current = X ? { element: X, itemData: G } : null, ge((De) => {
          const Ze = new ac(De);
          return we && we.element !== X && Ze.delete(we.element), X && Ze.set(X, { ...G, element: X }), Ze.sort(mc);
        }));
      }), x.useEffect(() => () => {
        const X = re.current;
        re.current = null, X && ge((we) => {
          if (!we.has(X.element))
            return we;
          const De = new ac(we);
          return De.delete(X.element), De;
        });
      }, [ge]), /* @__PURE__ */ w.jsx(_, { [N]: "", ref: P, children: ne });
    }
  );
  R.displayName = M;
  function U() {
    return x.useState(new ac());
  }
  ut(U, "useInitCollection");
  function L(Y) {
    const { collection: q } = v(a + "CollectionConsumer", Y);
    return q;
  }
  ut(L, "useCollection");
  function B(Y) {
    const { getCollection: q } = d(a + "CollectionConsumer", Y);
    return q;
  }
  return ut(B, "useGetCollection"), [
    { Provider: y, Slot: C, ItemSlot: R },
    {
      createCollectionScope: c,
      useCollection: L,
      useGetCollection: B,
      useInitCollection: U
    }
  ];
}
ut(r2, "createCollection");
function jp(a, i) {
  if (a === i) return !0;
  if (typeof a != "object" || typeof i != "object" || a == null || i == null) return !1;
  const u = Object.keys(a), c = Object.keys(i);
  if (u.length !== c.length) return !1;
  for (const f of u)
    if (!Object.prototype.hasOwnProperty.call(i, f) || a[f] !== i[f]) return !1;
  return !0;
}
ut(jp, "shallowEqual");
function Up(a, i) {
  return !!(i.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_PRECEDING);
}
ut(Up, "isElementPreceding");
function Hp(a) {
  let i;
  for (const u of a.keys()) {
    if (i) {
      const c = i.compareDocumentPosition(u);
      if (!(c & Node.DOCUMENT_POSITION_DISCONNECTED) && c & Node.DOCUMENT_POSITION_PRECEDING)
        return !1;
    }
    i = u;
  }
  return !0;
}
ut(Hp, "isInDocumentOrder");
function mc(a, i) {
  return !a[1].element || !i[1].element ? 0 : Up(a[1].element, i[1].element) ? -1 : 1;
}
ut(mc, "sortByDocumentPosition");
function Lp(a) {
  return new MutationObserver((u) => {
    for (const c of u)
      if (c.type === "childList") {
        a();
        return;
      }
  });
}
ut(Lp, "getChildListObserver");
var i2 = Object.defineProperty, c2 = (a, i) => i2(a, "name", { value: i, configurable: !0 }), u2 = {
  LTR: "ltr"
}, s2 = x.createContext(void 0);
function Bp(a) {
  const i = x.useContext(s2);
  return a || i || u2.LTR;
}
c2(Bp, "useDirection");
var f2 = Object.defineProperty, d2 = (a, i) => f2(a, "name", { value: i, configurable: !0 }), mv = po[" useInsertionEffect ".trim().toString()];
function Rn(a) {
  const i = x.useRef(a);
  return typeof mv == "function" ? mv(() => {
    i.current = a;
  }) : rt(() => {
    i.current = a;
  }), x.useMemo(() => ((...u) => i.current?.(...u)), []);
}
d2(Rn, "useCallbackRef");
var m2 = Object.defineProperty, gt = (a, i) => m2(a, "name", { value: i, configurable: !0 }), Hf = "dismissableLayer.update", h2 = "dismissableLayer.pointerDownOutside", g2 = "dismissableLayer.focusOutside", hv, kp = x.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set()
}), v2 = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ gt(function(i, u) {
    const {
      disableOutsidePointerEvents: c = !1,
      deferPointerDownOutside: f = !1,
      onEscapeKeyDown: d,
      onPointerDownOutside: m,
      onFocusOutside: v,
      onInteractOutside: y,
      onDismiss: p,
      ...b
    } = i, h = x.useContext(kp), [S, C] = x.useState(null), M = S?.ownerDocument ?? globalThis?.document, [, N] = x.useState({}), _ = et(u, C), R = Array.from(h.layers), [U] = [
      ...h.layersWithOutsidePointerEventsDisabled
    ].slice(-1), L = U ? R.indexOf(U) : -1, B = S ? R.indexOf(S) : -1, J = h.layersWithOutsidePointerEventsDisabled.size > 0, Y = B >= L, q = x.useRef(!1), V = Vp(
      (oe) => {
        m?.(oe), y?.(oe), oe.defaultPrevented || p?.();
      },
      {
        ownerDocument: M,
        deferPointerDownOutside: f,
        isDeferredPointerDownOutsideRef: q,
        dismissableSurfaces: h.dismissableSurfaces,
        shouldHandlePointerDownOutside: x.useCallback(
          (oe) => {
            if (!(oe instanceof Node))
              return !1;
            const ge = [...h.branches].some(
              (ve) => ve.contains(oe)
            );
            return Y && !ge;
          },
          [h.branches, Y]
        )
      }
    ), ne = Yp((oe) => {
      if (f && q.current)
        return;
      const ge = oe.target;
      [...h.branches].some((F) => F.contains(ge)) || (v?.(oe), y?.(oe), oe.defaultPrevented || p?.());
    }, M), ue = S ? B === R.length - 1 : !1, fe = Rn((oe) => {
      oe.key === "Escape" && (d?.(oe), !oe.defaultPrevented && p && (oe.preventDefault(), p()));
    });
    return x.useEffect(() => {
      if (ue)
        return M.addEventListener("keydown", fe, { capture: !0 }), () => M.removeEventListener("keydown", fe, { capture: !0 });
    }, [M, ue, fe]), x.useEffect(() => {
      if (S)
        return c && (h.layersWithOutsidePointerEventsDisabled.size === 0 && (hv = M.body.style.pointerEvents, M.body.style.pointerEvents = "none"), h.layersWithOutsidePointerEventsDisabled.add(S)), h.layers.add(S), Lf(), () => {
          c && (h.layersWithOutsidePointerEventsDisabled.delete(S), h.layersWithOutsidePointerEventsDisabled.size === 0 && (M.body.style.pointerEvents = hv));
        };
    }, [S, M, c, h]), x.useEffect(() => () => {
      S && (h.layers.delete(S), h.layersWithOutsidePointerEventsDisabled.delete(S), Lf());
    }, [S, h]), x.useEffect(() => {
      const oe = /* @__PURE__ */ gt(() => N({}), "handleUpdate");
      return document.addEventListener(Hf, oe), () => document.removeEventListener(Hf, oe);
    }, []), /* @__PURE__ */ w.jsx(
      st.div,
      {
        ...b,
        ref: _,
        style: {
          pointerEvents: J ? Y ? "auto" : "none" : void 0,
          ...i.style
        },
        onFocusCapture: We(i.onFocusCapture, ne.onFocusCapture),
        onBlurCapture: We(i.onBlurCapture, ne.onBlurCapture),
        onPointerDownCapture: We(
          i.onPointerDownCapture,
          V.onPointerDownCapture
        )
      }
    );
  }, "DismissableLayer")
);
function p2() {
  const a = x.useContext(kp), [i, u] = x.useState(null);
  return x.useEffect(() => {
    if (i)
      return a.dismissableSurfaces.add(i), () => {
        a.dismissableSurfaces.delete(i);
      };
  }, [i, a.dismissableSurfaces]), u;
}
gt(p2, "useDismissableLayerSurface");
var y2 = /* @__PURE__ */ gt(() => !0, "IS_TRUE");
function Vp(a, i) {
  const {
    ownerDocument: u = globalThis?.document,
    deferPointerDownOutside: c = !1,
    isDeferredPointerDownOutsideRef: f,
    dismissableSurfaces: d,
    shouldHandlePointerDownOutside: m = y2
  } = i, v = Rn(a), y = x.useRef(!1), p = x.useRef(!1), b = x.useRef(/* @__PURE__ */ new Map()), h = x.useRef(() => {
  });
  return x.useEffect(() => {
    function S() {
      p.current = !1, f.current = !1, b.current.clear();
    }
    gt(S, "resetOutsideInteraction");
    function C() {
      return Array.from(b.current.values()).some(Boolean);
    }
    gt(C, "isOutsideInteractionIntercepted");
    function M(L) {
      if (!p.current)
        return;
      const B = L.target;
      B instanceof Node && [...d].some((Y) => Y.contains(B)) || b.current.set(L.type, !0), L.type === "click" && window.setTimeout(() => {
        p.current && h.current();
      }, 0);
    }
    gt(M, "handleInteractionCapture");
    function N(L) {
      p.current && b.current.set(L.type, !1);
    }
    gt(N, "handleInteractionBubble");
    const _ = /* @__PURE__ */ gt((L) => {
      if (L.target && !y.current) {
        let B = function() {
          u.removeEventListener("click", h.current);
          const Y = C();
          S(), Y || rd(
            h2,
            v,
            J,
            { discrete: !0 }
          );
        };
        if (gt(B, "handleAndDispatchPointerDownOutsideEvent"), !m(L.target)) {
          u.removeEventListener("click", h.current), S(), y.current = !1;
          return;
        }
        const J = { originalEvent: L };
        p.current = !0, f.current = c && L.button === 0, b.current.clear(), !c || L.button !== 0 ? B() : (u.removeEventListener("click", h.current), h.current = B, u.addEventListener("click", h.current, { once: !0 }));
      } else
        u.removeEventListener("click", h.current), S();
      y.current = !1;
    }, "handlePointerDown"), R = [
      "pointerup",
      "mousedown",
      "mouseup",
      "touchstart",
      "touchend",
      "click"
    ];
    for (const L of R)
      u.addEventListener(L, M, !0), u.addEventListener(L, N);
    const U = window.setTimeout(() => {
      u.addEventListener("pointerdown", _);
    }, 0);
    return () => {
      window.clearTimeout(U), u.removeEventListener("pointerdown", _), u.removeEventListener("click", h.current);
      for (const L of R)
        u.removeEventListener(L, M, !0), u.removeEventListener(L, N);
    };
  }, [
    u,
    v,
    c,
    f,
    d,
    m
  ]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: /* @__PURE__ */ gt(() => y.current = !0, "onPointerDownCapture")
  };
}
gt(Vp, "usePointerDownOutside");
function Yp(a, i = globalThis?.document) {
  const u = Rn(a), c = x.useRef(!1);
  return x.useEffect(() => {
    const f = /* @__PURE__ */ gt((d) => {
      d.target && !c.current && rd(g2, u, { originalEvent: d }, {
        discrete: !1
      });
    }, "handleFocus");
    return i.addEventListener("focusin", f), () => i.removeEventListener("focusin", f);
  }, [i, u]), {
    onFocusCapture: /* @__PURE__ */ gt(() => c.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ gt(() => c.current = !1, "onBlurCapture")
  };
}
gt(Yp, "useFocusOutside");
function Lf() {
  const a = new CustomEvent(Hf);
  document.dispatchEvent(a);
}
gt(Lf, "dispatchUpdate");
function rd(a, i, u, { discrete: c }) {
  const f = u.originalEvent.target, d = new CustomEvent(a, { bubbles: !1, cancelable: !0, detail: u });
  i && f.addEventListener(a, i, { once: !0 }), c ? Sp(f, d) : f.dispatchEvent(d);
}
gt(rd, "handleAndDispatchCustomEvent");
var b2 = Object.defineProperty, id = (a, i) => b2(a, "name", { value: i, configurable: !0 }), oc = 0, co = null;
function x2(a) {
  return cd(), a.children;
}
id(x2, "FocusGuards");
function cd() {
  x.useEffect(() => {
    co || (co = { start: Bf(), end: Bf() });
    const { start: a, end: i } = co;
    return document.body.firstElementChild !== a && document.body.insertAdjacentElement("afterbegin", a), document.body.lastElementChild !== i && document.body.insertAdjacentElement("beforeend", i), oc++, () => {
      oc === 1 && (co?.start.remove(), co?.end.remove(), co = null), oc = Math.max(0, oc - 1);
    };
  }, []);
}
id(cd, "useFocusGuards");
function Bf() {
  const a = document.createElement("span");
  return a.setAttribute("data-radix-focus-guard", ""), a.tabIndex = 0, a.style.outline = "none", a.style.opacity = "0", a.style.position = "fixed", a.style.pointerEvents = "none", a;
}
id(Bf, "createFocusGuard");
var w2 = Object.defineProperty, ot = (a, i) => w2(a, "name", { value: i, configurable: !0 }), wf = "focusScope.autoFocusOnMount", Sf = "focusScope.autoFocusOnUnmount", gv = { bubbles: !1, cancelable: !0 }, S2 = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ ot(function(i, u) {
    const {
      loop: c = !1,
      trapped: f = !1,
      branches: d,
      onMountAutoFocus: m,
      onUnmountAutoFocus: v,
      ...y
    } = i, [p, b] = x.useState(null), h = Rn(m), S = Rn(v), C = x.useRef(null), M = et(u, b), N = x.useRef(d);
    x.useEffect(() => {
      N.current = d;
    });
    const _ = x.useCallback(
      (L) => L ? p?.contains(L) ? !0 : !!N.current?.some((B) => B.contains(L)) : !1,
      [p]
    ), R = x.useRef({
      paused: !1,
      pause() {
        this.paused = !0;
      },
      resume() {
        this.paused = !1;
      }
    }).current;
    x.useEffect(() => {
      if (f) {
        let L = function(q) {
          if (R.paused || !p) return;
          const V = q.target;
          _(V) ? C.current = V : Pn(C.current, { select: !0 });
        }, B = function(q) {
          if (R.paused || !p) return;
          const V = q.relatedTarget;
          V !== null && (_(V) || Pn(C.current, { select: !0 }));
        }, J = function(q) {
          if (document.activeElement === document.body)
            for (const ne of q)
              ne.removedNodes.length > 0 && Pn(p);
        };
        ot(L, "handleFocusIn"), ot(B, "handleFocusOut"), ot(J, "handleMutations"), document.addEventListener("focusin", L), document.addEventListener("focusout", B);
        const Y = new MutationObserver(J);
        return p && Y.observe(p, { childList: !0, subtree: !0 }), () => {
          document.removeEventListener("focusin", L), document.removeEventListener("focusout", B), Y.disconnect();
        };
      }
    }, [f, p, R.paused, _]), x.useEffect(() => {
      if (p) {
        vv.add(R);
        const L = document.activeElement;
        if (!p.contains(L)) {
          const J = new CustomEvent(wf, gv);
          p.addEventListener(wf, h), p.dispatchEvent(J), J.defaultPrevented || (Gp(Jp(ud(p)), { select: !0 }), document.activeElement === L && Pn(p));
        }
        return () => {
          p.removeEventListener(wf, h);
          const J = p.ownerDocument, Y = CustomEvent;
          setTimeout(() => {
            const q = new Y(Sf, gv);
            p.addEventListener(Sf, S), p.dispatchEvent(q), q.defaultPrevented || Pn(L ?? J.body, { select: !0 }), p.removeEventListener(Sf, S), vv.remove(R);
          }, 0);
        };
      }
    }, [p, h, S, R]);
    const U = x.useCallback(
      (L) => {
        if (!c && !f || R.paused) return;
        const B = L.key === "Tab" && !L.altKey && !L.ctrlKey && !L.metaKey, J = document.activeElement;
        if (B && J) {
          const Y = L.currentTarget, [q, V] = Xp(Y);
          q && V ? !L.shiftKey && J === V ? (L.preventDefault(), c && Pn(q, { select: !0 })) : L.shiftKey && J === q && (L.preventDefault(), c && Pn(V, { select: !0 })) : J === Y && L.preventDefault();
        }
      },
      [c, f, R.paused]
    );
    return /* @__PURE__ */ w.jsx(st.div, { tabIndex: -1, ...y, ref: M, onKeyDown: U });
  }, "FocusScope")
), qp = x.createContext(null);
function E2({ registry: a, children: i }) {
  return a ? /* @__PURE__ */ w.jsx(qp.Provider, { value: a, children: i }) : i;
}
ot(E2, "FocusScopeBranchProvider");
function C2() {
  const [a, i] = x.useState([]), u = x.useMemo(
    () => ({
      add: /* @__PURE__ */ ot((c) => i((f) => f.includes(c) ? f : [...f, c]), "add"),
      remove: /* @__PURE__ */ ot((c) => i((f) => f.filter((d) => d !== c)), "remove")
    }),
    []
  );
  return { nodes: a, registry: u };
}
ot(C2, "useFocusScopeBranchRegistry");
function _2(a) {
  const i = x.useContext(qp);
  x.useEffect(() => {
    if (!(!a || !i))
      return i.add(a), () => i.remove(a);
  }, [a, i]);
}
ot(_2, "useFocusScopeBranch");
function Gp(a, { select: i = !1 } = {}) {
  const u = document.activeElement;
  for (const c of a)
    if (Pn(c, { select: i }), document.activeElement !== u) return;
}
ot(Gp, "focusFirst");
function Xp(a) {
  const i = ud(a), u = kf(i, a), c = kf(i.reverse(), a);
  return [u, c];
}
ot(Xp, "getTabbableEdges");
function ud(a) {
  const i = [], c = a.ownerDocument.createTreeWalker(a, NodeFilter.SHOW_ELEMENT, {
    acceptNode: /* @__PURE__ */ ot((f) => {
      const d = f.tagName === "INPUT" && f.type === "hidden";
      return f.disabled || f.hidden || d ? NodeFilter.FILTER_SKIP : f.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }, "acceptNode")
  });
  for (; c.nextNode(); )
    i.push(c.currentNode);
  return i;
}
ot(ud, "getTabbableCandidates");
function kf(a, i) {
  const u = typeof i.checkVisibility == "function" && i.checkVisibility({ checkVisibilityCSS: !0 });
  for (const c of a)
    if (!(u ? !c.checkVisibility({ checkVisibilityCSS: !0 }) : Qp(c, { upTo: i })))
      return c;
}
ot(kf, "findVisible");
function Qp(a, { upTo: i }) {
  if (getComputedStyle(a).visibility === "hidden") return !0;
  for (; a; ) {
    if (i !== void 0 && a === i) return !1;
    if (getComputedStyle(a).display === "none") return !0;
    a = a.parentElement;
  }
  return !1;
}
ot(Qp, "isHidden");
function Zp(a) {
  return a.tagName === "INPUT" && typeof a.select == "function";
}
ot(Zp, "isSelectableInput");
function Pn(a, { select: i = !1 } = {}) {
  if (a && a.focus) {
    const c = (a.ownerDocument ?? document).activeElement;
    a.focus({ preventScroll: !0 }), a !== c && Zp(a) && i && a.select();
  }
}
ot(Pn, "focus");
var vv = Kp();
function Kp() {
  let a = [];
  return {
    add(i) {
      const u = a[0];
      i !== u && u?.pause(), a = Vf(a, i), a.unshift(i);
    },
    remove(i) {
      a = Vf(a, i), a[0]?.resume();
    }
  };
}
ot(Kp, "createFocusScopesStack");
function Vf(a, i) {
  const u = [...a], c = u.indexOf(i);
  return c !== -1 && u.splice(c, 1), u;
}
ot(Vf, "arrayRemove");
function Jp(a) {
  return a.filter((i) => i.tagName !== "A");
}
ot(Jp, "removeLinks");
var T2 = Object.defineProperty, O2 = (a, i) => T2(a, "name", { value: i, configurable: !0 }), N2 = po[" useId ".trim().toString()] || (() => {
}), A2 = 0;
function sd(a) {
  const [i, u] = x.useState(N2());
  return rt(() => {
    a || u((c) => c ?? String(A2++));
  }, [a]), a || (i ? `radix-${i}` : "");
}
O2(sd, "useId");
const R2 = ["top", "right", "bottom", "left"], Ul = Math.min, Fn = Math.max, bc = Math.round, rc = Math.floor, $n = (a) => ({
  x: a,
  y: a
}), z2 = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function Pp(a, i, u) {
  return Fn(a, Ul(i, u));
}
function Wn(a, i) {
  return typeof a == "function" ? a(i) : a;
}
function Hl(a) {
  return a.split("-")[0];
}
function xo(a) {
  return a.split("-")[1];
}
function fd(a) {
  return a === "x" ? "y" : "x";
}
function dd(a) {
  return a === "y" ? "height" : "width";
}
function An(a) {
  const i = a[0];
  return i === "t" || i === "b" ? "y" : "x";
}
function md(a) {
  return fd(An(a));
}
function M2(a, i, u) {
  u === void 0 && (u = !1);
  const c = xo(a), f = md(a), d = dd(f);
  let m = f === "x" ? c === (u ? "end" : "start") ? "right" : "left" : c === "start" ? "bottom" : "top";
  return i.reference[d] > i.floating[d] && (m = xc(m)), [m, xc(m)];
}
function D2(a) {
  const i = xc(a);
  return [Yf(a), i, Yf(i)];
}
function Yf(a) {
  return a.includes("start") ? a.replace("start", "end") : a.replace("end", "start");
}
const pv = ["left", "right"], yv = ["right", "left"], j2 = ["top", "bottom"], U2 = ["bottom", "top"];
function H2(a, i, u) {
  switch (a) {
    case "top":
    case "bottom":
      return u ? i ? yv : pv : i ? pv : yv;
    case "left":
    case "right":
      return i ? j2 : U2;
    default:
      return [];
  }
}
function L2(a, i, u, c) {
  const f = xo(a);
  let d = H2(Hl(a), u === "start", c);
  return f && (d = d.map((m) => m + "-" + f), i && (d = d.concat(d.map(Yf)))), d;
}
function xc(a) {
  const i = Hl(a);
  return z2[i] + a.slice(i.length);
}
function B2(a) {
  var i, u, c, f;
  return {
    top: (i = a.top) != null ? i : 0,
    right: (u = a.right) != null ? u : 0,
    bottom: (c = a.bottom) != null ? c : 0,
    left: (f = a.left) != null ? f : 0
  };
}
function Ip(a) {
  return typeof a != "number" ? B2(a) : {
    top: a,
    right: a,
    bottom: a,
    left: a
  };
}
function wc(a) {
  const {
    x: i,
    y: u,
    width: c,
    height: f
  } = a;
  return {
    width: c,
    height: f,
    top: u,
    left: i,
    right: i + c,
    bottom: u + f,
    x: i,
    y: u
  };
}
function bv(a, i, u) {
  let {
    reference: c,
    floating: f
  } = a;
  const d = An(i), m = md(i), v = dd(m), y = Hl(i), p = d === "y", b = c.x + c.width / 2 - f.width / 2, h = c.y + c.height / 2 - f.height / 2, S = c[v] / 2 - f[v] / 2;
  let C;
  switch (y) {
    case "top":
      C = {
        x: b,
        y: c.y - f.height
      };
      break;
    case "bottom":
      C = {
        x: b,
        y: c.y + c.height
      };
      break;
    case "right":
      C = {
        x: c.x + c.width,
        y: h
      };
      break;
    case "left":
      C = {
        x: c.x - f.width,
        y: h
      };
      break;
    default:
      C = {
        x: c.x,
        y: c.y
      };
  }
  const M = xo(i);
  return M && (C[m] += S * (M === "end" ? 1 : -1) * (u && p ? -1 : 1)), C;
}
async function k2(a, i) {
  var u;
  i === void 0 && (i = {});
  const {
    x: c,
    y: f,
    platform: d,
    rects: m,
    elements: v,
    strategy: y
  } = a, {
    boundary: p = "clippingAncestors",
    rootBoundary: b = "viewport",
    elementContext: h = "floating",
    altBoundary: S = !1,
    padding: C = 0
  } = Wn(i, a), M = Ip(C), _ = v[S ? h === "floating" ? "reference" : "floating" : h], R = wc(await d.getClippingRect({
    element: (u = await (d.isElement == null ? void 0 : d.isElement(_))) == null || u ? _ : _.contextElement || await (d.getDocumentElement == null ? void 0 : d.getDocumentElement(v.floating)),
    boundary: p,
    rootBoundary: b,
    strategy: y
  })), U = h === "floating" ? {
    x: c,
    y: f,
    width: m.floating.width,
    height: m.floating.height
  } : m.reference, L = await (d.getOffsetParent == null ? void 0 : d.getOffsetParent(v.floating)), B = await (d.isElement == null ? void 0 : d.isElement(L)) && await (d.getScale == null ? void 0 : d.getScale(L)) || {
    x: 1,
    y: 1
  }, J = wc(d.convertOffsetParentRelativeRectToViewportRelativeRect ? await d.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: v,
    rect: U,
    offsetParent: L,
    strategy: y
  }) : U);
  return {
    top: (R.top - J.top + M.top) / B.y,
    bottom: (J.bottom - R.bottom + M.bottom) / B.y,
    left: (R.left - J.left + M.left) / B.x,
    right: (J.right - R.right + M.right) / B.x
  };
}
const V2 = 50, Y2 = async (a, i, u) => {
  const {
    placement: c = "bottom",
    strategy: f = "absolute",
    middleware: d = [],
    platform: m
  } = u, v = m.detectOverflow ? m : {
    ...m,
    detectOverflow: k2
  }, y = await (m.isRTL == null ? void 0 : m.isRTL(i));
  let p = await m.getElementRects({
    reference: a,
    floating: i,
    strategy: f
  }), {
    x: b,
    y: h
  } = bv(p, c, y), S = c, C = 0;
  const M = {};
  for (let N = 0; N < d.length; N++) {
    const _ = d[N];
    if (!_)
      continue;
    const {
      name: R,
      fn: U
    } = _, {
      x: L,
      y: B,
      data: J,
      reset: Y
    } = await U({
      x: b,
      y: h,
      initialPlacement: c,
      placement: S,
      strategy: f,
      middlewareData: M,
      rects: p,
      platform: v,
      elements: {
        reference: a,
        floating: i
      }
    });
    b = L ?? b, h = B ?? h, M[R] = {
      ...M[R],
      ...J
    }, Y && C < V2 && (C++, typeof Y == "object" && (Y.placement && (S = Y.placement), Y.rects && (p = Y.rects === !0 ? await m.getElementRects({
      reference: a,
      floating: i,
      strategy: f
    }) : Y.rects), {
      x: b,
      y: h
    } = bv(p, S, y)), N = -1);
  }
  return {
    x: b,
    y: h,
    placement: S,
    strategy: f,
    middlewareData: M
  };
}, q2 = (a) => ({
  name: "arrow",
  options: a,
  async fn(i) {
    const {
      x: u,
      y: c,
      placement: f,
      rects: d,
      platform: m,
      elements: v,
      middlewareData: y
    } = i, {
      element: p,
      padding: b = 0
    } = Wn(a, i) || {};
    if (p == null)
      return {};
    const h = Ip(b), S = {
      x: u,
      y: c
    }, C = md(f), M = dd(C), N = await m.getDimensions(p), _ = C === "y", R = _ ? "top" : "left", U = _ ? "bottom" : "right", L = _ ? "clientHeight" : "clientWidth", B = d.reference[M] + d.reference[C] - S[C] - d.floating[M], J = S[C] - d.reference[C], Y = await (m.getOffsetParent == null ? void 0 : m.getOffsetParent(p));
    let q = Y ? Y[L] : 0;
    (!q || !await (m.isElement == null ? void 0 : m.isElement(Y))) && (q = v.floating[L] || d.floating[M]);
    const V = B / 2 - J / 2, ne = q / 2 - N[M] / 2 - 1, ue = Ul(h[R], ne), fe = Ul(h[U], ne), oe = q - N[M] - fe, ge = q / 2 - N[M] / 2 + V, ve = Pp(ue, ge, oe), F = !y.arrow && xo(f) != null && ge !== ve && d.reference[M] / 2 - (ge < ue ? ue : fe) - N[M] / 2 < 0, G = F ? ge < ue ? ge - ue : ge - oe : 0;
    return {
      [C]: S[C] + G,
      data: {
        [C]: ve,
        centerOffset: ge - ve - G,
        ...F && {
          alignmentOffset: G
        }
      },
      reset: F
    };
  }
}), G2 = function(a) {
  return a === void 0 && (a = {}), {
    name: "flip",
    options: a,
    async fn(i) {
      var u, c;
      const {
        placement: f,
        middlewareData: d,
        rects: m,
        initialPlacement: v,
        platform: y,
        elements: p
      } = i, {
        mainAxis: b = !0,
        crossAxis: h = !0,
        fallbackPlacements: S,
        fallbackStrategy: C = "bestFit",
        fallbackAxisSideDirection: M = "none",
        flipAlignment: N = !0,
        ..._
      } = Wn(a, i);
      if ((u = d.arrow) != null && u.alignmentOffset)
        return {};
      const R = Hl(f), U = An(v), L = Hl(v) === v, B = await (y.isRTL == null ? void 0 : y.isRTL(p.floating)), J = S || (L || !N ? [xc(v)] : D2(v)), Y = M !== "none";
      !S && Y && J.push(...L2(v, N, M, B));
      const q = [v, ...J], V = await y.detectOverflow(i, _), ne = [];
      let ue = ((c = d.flip) == null ? void 0 : c.overflows) || [];
      if (b && ne.push(V[R]), h) {
        const ve = M2(f, m, B);
        ne.push(V[ve[0]], V[ve[1]]);
      }
      if (ue = [...ue, {
        placement: f,
        overflows: ne
      }], !ne.every((ve) => ve <= 0)) {
        var fe, oe;
        const ve = (((fe = d.flip) == null ? void 0 : fe.index) || 0) + 1, F = q[ve];
        if (F && (!(h === "alignment" ? U !== An(F) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        ue.every((P) => An(P.placement) === U ? P.overflows[0] > 0 : !0)))
          return {
            data: {
              index: ve,
              overflows: ue
            },
            reset: {
              placement: F
            }
          };
        let G = (oe = ue.filter(($) => $.overflows[0] <= 0).sort(($, P) => $.overflows[1] - P.overflows[1])[0]) == null ? void 0 : oe.placement;
        if (!G)
          switch (C) {
            case "bestFit": {
              var ge;
              const $ = (ge = ue.filter((P) => {
                if (Y) {
                  const re = An(P.placement);
                  return re === U || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  re === "y";
                }
                return !0;
              }).map((P) => [P.placement, P.overflows.filter((re) => re > 0).reduce((re, X) => re + X, 0)]).sort((P, re) => P[1] - re[1])[0]) == null ? void 0 : ge[0];
              $ && (G = $);
              break;
            }
            case "initialPlacement":
              G = v;
              break;
          }
        if (f !== G)
          return {
            reset: {
              placement: G
            }
          };
      }
      return {};
    }
  };
};
function xv(a, i) {
  return {
    top: a.top - i.height,
    right: a.right - i.width,
    bottom: a.bottom - i.height,
    left: a.left - i.width
  };
}
function wv(a) {
  return R2.some((i) => a[i] >= 0);
}
const X2 = function(a) {
  return a === void 0 && (a = {}), {
    name: "hide",
    options: a,
    async fn(i) {
      const {
        rects: u,
        platform: c
      } = i, {
        strategy: f = "referenceHidden",
        ...d
      } = Wn(a, i);
      switch (f) {
        case "referenceHidden": {
          const m = await c.detectOverflow(i, {
            ...d,
            elementContext: "reference"
          }), v = xv(m, u.reference);
          return {
            data: {
              referenceHiddenOffsets: v,
              referenceHidden: wv(v)
            }
          };
        }
        case "escaped": {
          const m = await c.detectOverflow(i, {
            ...d,
            altBoundary: !0
          }), v = xv(m, u.floating);
          return {
            data: {
              escapedOffsets: v,
              escaped: wv(v)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, Fp = /* @__PURE__ */ new Set(["left", "top"]);
async function Q2(a, i) {
  const {
    placement: u,
    platform: c,
    elements: f
  } = a, d = await (c.isRTL == null ? void 0 : c.isRTL(f.floating)), m = Hl(u), v = xo(u), y = An(u) === "y", p = Fp.has(m) ? -1 : 1, b = d && y ? -1 : 1, h = Wn(i, a);
  let {
    mainAxis: S,
    crossAxis: C,
    alignmentAxis: M
  } = typeof h == "number" ? {
    mainAxis: h,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: h.mainAxis || 0,
    crossAxis: h.crossAxis || 0,
    alignmentAxis: h.alignmentAxis
  };
  return v && typeof M == "number" && (C = v === "end" ? M * -1 : M), y ? {
    x: C * b,
    y: S * p
  } : {
    x: S * p,
    y: C * b
  };
}
const Z2 = function(a) {
  return a === void 0 && (a = 0), {
    name: "offset",
    options: a,
    async fn(i) {
      var u, c;
      const {
        x: f,
        y: d,
        placement: m,
        middlewareData: v
      } = i, y = await Q2(i, a);
      return m === ((u = v.offset) == null ? void 0 : u.placement) && (c = v.arrow) != null && c.alignmentOffset ? {} : {
        x: f + y.x,
        y: d + y.y,
        data: {
          ...y,
          placement: m
        }
      };
    }
  };
}, K2 = function(a) {
  return a === void 0 && (a = {}), {
    name: "shift",
    options: a,
    async fn(i) {
      const {
        x: u,
        y: c,
        placement: f,
        platform: d
      } = i, {
        mainAxis: m = !0,
        crossAxis: v = !1,
        limiter: y = {
          fn: (U) => {
            let {
              x: L,
              y: B
            } = U;
            return {
              x: L,
              y: B
            };
          }
        },
        ...p
      } = Wn(a, i), b = {
        x: u,
        y: c
      }, h = await d.detectOverflow(i, p), S = An(f), C = fd(S);
      let M = b[C], N = b[S];
      const _ = (U, L) => Pp(L + h[U === "y" ? "top" : "left"], L, L - h[U === "y" ? "bottom" : "right"]);
      m && (M = _(C, M)), v && (N = _(S, N));
      const R = y.fn({
        ...i,
        [C]: M,
        [S]: N
      });
      return {
        ...R,
        data: {
          x: R.x - u,
          y: R.y - c,
          enabled: {
            [C]: m,
            [S]: v
          }
        }
      };
    }
  };
}, J2 = function(a) {
  return a === void 0 && (a = {}), {
    options: a,
    fn(i) {
      var u, c;
      const {
        x: f,
        y: d,
        placement: m,
        rects: v,
        middlewareData: y
      } = i, {
        offset: p = 0,
        mainAxis: b = !0,
        crossAxis: h = !0
      } = Wn(a, i), S = {
        x: f,
        y: d
      }, C = An(m), M = fd(C);
      let N = S[M], _ = S[C];
      const R = Wn(p, i), U = typeof R == "number" ? {
        mainAxis: R,
        crossAxis: 0
      } : {
        mainAxis: (u = R.mainAxis) != null ? u : 0,
        crossAxis: (c = R.crossAxis) != null ? c : 0
      };
      if (b) {
        const J = M === "y" ? "height" : "width", Y = v.reference[M] - v.floating[J] + U.mainAxis, q = v.reference[M] + v.reference[J] - U.mainAxis;
        N < Y ? N = Y : N > q && (N = q);
      }
      if (h) {
        var L, B;
        const J = M === "y" ? "width" : "height", Y = Fp.has(Hl(m)), q = v.reference[C] - v.floating[J] + (Y && ((L = y.offset) == null ? void 0 : L[C]) || 0) + (Y ? 0 : U.crossAxis), V = v.reference[C] + v.reference[J] + (Y ? 0 : ((B = y.offset) == null ? void 0 : B[C]) || 0) - (Y ? U.crossAxis : 0);
        _ < q ? _ = q : _ > V && (_ = V);
      }
      return {
        [M]: N,
        [C]: _
      };
    }
  };
}, P2 = function(a) {
  return a === void 0 && (a = {}), {
    name: "size",
    options: a,
    async fn(i) {
      const {
        placement: u,
        rects: c,
        platform: f,
        elements: d
      } = i, {
        apply: m = () => {
        },
        ...v
      } = Wn(a, i), y = await f.detectOverflow(i, v), p = Hl(u), b = xo(u), h = An(u) === "y", {
        width: S,
        height: C
      } = c.floating;
      let M, N;
      p === "top" || p === "bottom" ? (M = p, N = b === (await (f.isRTL == null ? void 0 : f.isRTL(d.floating)) ? "start" : "end") ? "left" : "right") : (N = p, M = b === "end" ? "top" : "bottom");
      const _ = C - y.top - y.bottom, R = S - y.left - y.right, U = Ul(C - y[M], _), L = Ul(S - y[N], R), B = i.middlewareData.shift, J = !B;
      let Y = U, q = L;
      B != null && B.enabled.x && (q = R), B != null && B.enabled.y && (Y = _), J && !b && (h ? q = S - 2 * Fn(y.left, y.right) : Y = C - 2 * Fn(y.top, y.bottom)), await m({
        ...i,
        availableWidth: q,
        availableHeight: Y
      });
      const V = await f.getDimensions(d.floating);
      return S !== V.width || C !== V.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Cc() {
  return typeof window < "u";
}
function wo(a) {
  return $p(a) ? (a.nodeName || "").toLowerCase() : "#document";
}
function Ht(a) {
  var i;
  return (a == null || (i = a.ownerDocument) == null ? void 0 : i.defaultView) || window;
}
function nl(a) {
  var i;
  return (i = ($p(a) ? a.ownerDocument : a.document) || window.document) == null ? void 0 : i.documentElement;
}
function $p(a) {
  return Cc() ? a instanceof Node || a instanceof Ht(a).Node : !1;
}
function zn(a) {
  return Cc() ? a instanceof Element || a instanceof Ht(a).Element : !1;
}
function Bl(a) {
  return Cc() ? a instanceof HTMLElement || a instanceof Ht(a).HTMLElement : !1;
}
function Sv(a) {
  return !Cc() || typeof ShadowRoot > "u" ? !1 : a instanceof ShadowRoot || a instanceof Ht(a).ShadowRoot;
}
function _c(a) {
  const {
    overflow: i,
    overflowX: u,
    overflowY: c,
    display: f
  } = Mn(a);
  return /auto|scroll|overlay|hidden|clip/.test(i + c + u) && f !== "inline" && f !== "contents";
}
function I2(a) {
  return /^(table|td|th)$/.test(wo(a));
}
function Tc(a) {
  try {
    if (a.matches(":popover-open"))
      return !0;
  } catch {
  }
  try {
    return a.matches(":modal");
  } catch {
    return !1;
  }
}
const F2 = /transform|translate|scale|rotate|perspective|filter/, $2 = /paint|layout|strict|content/, sa = (a) => !!a && a !== "none";
let Ef;
function hd(a) {
  const i = zn(a) ? Mn(a) : a;
  return sa(i.transform) || sa(i.translate) || sa(i.scale) || sa(i.rotate) || sa(i.perspective) || !gd() && (sa(i.backdropFilter) || sa(i.filter)) || F2.test(i.willChange || "") || $2.test(i.contain || "");
}
function W2(a) {
  let i = da(a);
  for (; Bl(i) && !wr(i); ) {
    if (hd(i))
      return i;
    if (Tc(i))
      return null;
    i = da(i);
  }
  return null;
}
function gd() {
  return Ef == null && (Ef = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Ef;
}
function wr(a) {
  return /^(html|body|#document)$/.test(wo(a));
}
function Mn(a) {
  return Ht(a).getComputedStyle(a);
}
function Oc(a) {
  return zn(a) ? {
    scrollLeft: a.scrollLeft,
    scrollTop: a.scrollTop
  } : {
    scrollLeft: a.scrollX,
    scrollTop: a.scrollY
  };
}
function da(a) {
  if (wo(a) === "html")
    return a;
  const i = (
    // Step into the shadow DOM of the parent of a slotted node.
    a.assignedSlot || // DOM Element detected.
    a.parentNode || // ShadowRoot detected.
    Sv(a) && a.host || // Fallback.
    nl(a)
  );
  return Sv(i) ? i.host : i;
}
function Wp(a) {
  const i = da(a);
  return wr(i) ? (a.ownerDocument || a).body : Bl(i) && _c(i) ? i : Wp(i);
}
function Sr(a, i, u) {
  var c;
  i === void 0 && (i = []), u === void 0 && (u = !0);
  const f = Wp(a), d = f === ((c = a.ownerDocument) == null ? void 0 : c.body), m = Ht(f);
  if (d) {
    const v = qf(m);
    return i.concat(m, m.visualViewport || [], _c(f) ? f : [], v && u ? Sr(v) : []);
  } else
    return i.concat(f, Sr(f, [], u));
}
function qf(a) {
  return a.parent && Object.getPrototypeOf(a.parent) ? a.frameElement : null;
}
function ey(a) {
  const i = Mn(a);
  let u = parseFloat(i.width) || 0, c = parseFloat(i.height) || 0;
  const f = Bl(a), d = f ? a.offsetWidth : u, m = f ? a.offsetHeight : c, v = bc(u) !== d || bc(c) !== m;
  return v && (u = d, c = m), {
    width: u,
    height: c,
    $: v
  };
}
function vd(a) {
  return zn(a) ? a : a.contextElement;
}
function ho(a) {
  const i = vd(a);
  if (!Bl(i))
    return $n(1);
  const u = i.getBoundingClientRect(), {
    width: c,
    height: f,
    $: d
  } = ey(i);
  let m = (d ? bc(u.width) : u.width) / c, v = (d ? bc(u.height) : u.height) / f;
  return (!m || !Number.isFinite(m)) && (m = 1), (!v || !Number.isFinite(v)) && (v = 1), {
    x: m,
    y: v
  };
}
const eE = /* @__PURE__ */ $n(0);
function ty(a) {
  const i = Ht(a);
  return !gd() || !i.visualViewport ? eE : {
    x: i.visualViewport.offsetLeft,
    y: i.visualViewport.offsetTop
  };
}
function tE(a, i, u) {
  return i === void 0 && (i = !1), !!u && i && u === Ht(a);
}
function ma(a, i, u, c) {
  i === void 0 && (i = !1), u === void 0 && (u = !1);
  const f = a.getBoundingClientRect(), d = vd(a);
  let m = $n(1);
  i && (c ? zn(c) && (m = ho(c)) : m = ho(a));
  const v = tE(d, u, c) ? ty(d) : $n(0);
  let y = (f.left + v.x) / m.x, p = (f.top + v.y) / m.y, b = f.width / m.x, h = f.height / m.y;
  if (d && c) {
    const S = Ht(d), C = zn(c) ? Ht(c) : c;
    let M = S, N = qf(M);
    for (; N && C !== M; ) {
      const _ = ho(N), R = N.getBoundingClientRect(), U = Mn(N), L = R.left + (N.clientLeft + parseFloat(U.paddingLeft)) * _.x, B = R.top + (N.clientTop + parseFloat(U.paddingTop)) * _.y;
      y *= _.x, p *= _.y, b *= _.x, h *= _.y, y += L, p += B, M = Ht(N), N = qf(M);
    }
  }
  return wc({
    width: b,
    height: h,
    x: y,
    y: p
  });
}
function Nc(a, i) {
  const u = Oc(a).scrollLeft;
  return i ? i.left + u : ma(nl(a)).left + u;
}
function ny(a, i) {
  const u = a.getBoundingClientRect(), c = u.left + i.scrollLeft - Nc(a, u), f = u.top + i.scrollTop;
  return {
    x: c,
    y: f
  };
}
function nE(a) {
  let {
    elements: i,
    rect: u,
    offsetParent: c,
    strategy: f
  } = a;
  const d = f === "fixed", m = nl(c), v = i ? Tc(i.floating) : !1;
  if (c === m || v && d)
    return u;
  let y = {
    scrollLeft: 0,
    scrollTop: 0
  }, p = $n(1);
  const b = $n(0), h = Bl(c);
  if ((h || !d) && ((wo(c) !== "body" || _c(m)) && (y = Oc(c)), h)) {
    const C = ma(c);
    p = ho(c), b.x = C.x + c.clientLeft, b.y = C.y + c.clientTop;
  }
  const S = m && !h && !d ? ny(m, y) : $n(0);
  return {
    width: u.width * p.x,
    height: u.height * p.y,
    x: u.x * p.x - y.scrollLeft * p.x + b.x + S.x,
    y: u.y * p.y - y.scrollTop * p.y + b.y + S.y
  };
}
function lE(a) {
  return a.getClientRects ? Array.from(a.getClientRects()) : [];
}
function aE(a) {
  const i = Oc(a), u = a.ownerDocument.body, c = Fn(a.scrollWidth, a.clientWidth, u.scrollWidth, u.clientWidth), f = Fn(a.scrollHeight, a.clientHeight, u.scrollHeight, u.clientHeight);
  let d = -i.scrollLeft + Nc(a);
  const m = -i.scrollTop;
  return Mn(u).direction === "rtl" && (d += Fn(a.clientWidth, u.clientWidth) - c), {
    width: c,
    height: f,
    x: d,
    y: m
  };
}
const oE = 25;
function rE(a, i, u) {
  u === void 0 && (u = "viewport");
  const c = u === "layoutViewport", f = Ht(a), d = nl(a), m = f.visualViewport;
  let v = d.clientWidth, y = d.clientHeight, p = 0, b = 0;
  if (m) {
    const S = !gd() || i === "fixed";
    c ? S || (p = -m.offsetLeft, b = -m.offsetTop) : (v = m.width, y = m.height, S && (p = m.offsetLeft, b = m.offsetTop));
  }
  if (Nc(d) <= 0) {
    const S = d.ownerDocument, C = S.body, M = getComputedStyle(C), N = S.compatMode === "CSS1Compat" && parseFloat(M.marginLeft) + parseFloat(M.marginRight) || 0, _ = Math.abs(d.clientWidth - C.clientWidth - N), R = getComputedStyle(d).scrollbarGutter === "stable both-edges" ? _ / 2 : _;
    R <= oE && (v -= R);
  }
  return {
    width: v,
    height: y,
    x: p,
    y: b
  };
}
function iE(a, i) {
  const u = ma(a, !0, i === "fixed"), c = u.top + a.clientTop, f = u.left + a.clientLeft, d = ho(a), m = a.clientWidth * d.x, v = a.clientHeight * d.y, y = f * d.x, p = c * d.y;
  return {
    width: m,
    height: v,
    x: y,
    y: p
  };
}
function Ev(a, i, u) {
  let c;
  if (i === "viewport" || i === "layoutViewport")
    c = rE(a, u, i);
  else if (i === "document")
    c = aE(nl(a));
  else if (zn(i))
    c = iE(i, u);
  else {
    const f = ty(a);
    c = {
      x: i.x - f.x,
      y: i.y - f.y,
      width: i.width,
      height: i.height
    };
  }
  return wc(c);
}
function cE(a, i) {
  const u = i.get(a);
  if (u)
    return u;
  let c = Sr(a, [], !1).filter((v) => zn(v) && wo(v) !== "body"), f = null;
  const d = Mn(a).position === "fixed";
  let m = d ? da(a) : a;
  for (; zn(m) && !wr(m); ) {
    const v = Mn(m), y = hd(m), p = f ? f.position : d ? "fixed" : "";
    !y && (p === "fixed" || p === "absolute" && v.position === "static") ? c = c.filter((h) => h !== m) : f = v, m = da(m);
  }
  return i.set(a, c), c;
}
function uE(a) {
  let {
    element: i,
    boundary: u,
    rootBoundary: c,
    strategy: f
  } = a;
  const m = [...u === "clippingAncestors" ? Tc(i) ? [] : cE(i, this._c) : [].concat(u), c], v = Ev(i, m[0], f);
  let y = v.top, p = v.right, b = v.bottom, h = v.left;
  for (let S = 1; S < m.length; S++) {
    const C = Ev(i, m[S], f);
    y = Fn(C.top, y), p = Ul(C.right, p), b = Ul(C.bottom, b), h = Fn(C.left, h);
  }
  return {
    width: p - h,
    height: b - y,
    x: h,
    y
  };
}
function sE(a) {
  const {
    width: i,
    height: u
  } = ey(a);
  return {
    width: i,
    height: u
  };
}
function fE(a, i, u) {
  const c = Bl(i), f = nl(i), d = u === "fixed", m = ma(a, !0, d, i);
  let v = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const y = $n(0);
  if ((c || !d) && ((wo(i) !== "body" || _c(f)) && (v = Oc(i)), c)) {
    const S = ma(i, !0, d, i);
    y.x = S.x + i.clientLeft, y.y = S.y + i.clientTop;
  }
  !c && f && (y.x = Nc(f));
  const p = f && !c && !d ? ny(f, v) : $n(0), b = m.left + v.scrollLeft - y.x - p.x, h = m.top + v.scrollTop - y.y - p.y;
  return {
    x: b,
    y: h,
    width: m.width,
    height: m.height
  };
}
function Cf(a) {
  return Mn(a).position === "static";
}
function Cv(a, i) {
  if (!Bl(a) || Mn(a).position === "fixed")
    return null;
  if (i)
    return i(a);
  let u = a.offsetParent;
  return nl(a) === u && (u = u.ownerDocument.body), u;
}
function ly(a, i) {
  const u = Ht(a);
  if (Tc(a))
    return u;
  if (!Bl(a)) {
    let f = da(a);
    for (; f && !wr(f); ) {
      if (zn(f) && !Cf(f))
        return f;
      f = da(f);
    }
    return u;
  }
  let c = Cv(a, i);
  for (; c && I2(c) && Cf(c); )
    c = Cv(c, i);
  return c && wr(c) && Cf(c) && !hd(c) ? u : c || W2(a) || u;
}
const dE = async function(a) {
  const i = this.getOffsetParent || ly, u = this.getDimensions, c = await u(a.floating);
  return {
    reference: fE(a.reference, await i(a.floating), a.strategy),
    floating: {
      x: 0,
      y: 0,
      width: c.width,
      height: c.height
    }
  };
};
function mE(a) {
  return Mn(a).direction === "rtl";
}
const hE = {
  convertOffsetParentRelativeRectToViewportRelativeRect: nE,
  getDocumentElement: nl,
  getClippingRect: uE,
  getOffsetParent: ly,
  getElementRects: dE,
  getClientRects: lE,
  getDimensions: sE,
  getScale: ho,
  isElement: zn,
  isRTL: mE
};
function ay(a, i) {
  return a.x === i.x && a.y === i.y && a.width === i.width && a.height === i.height;
}
function gE(a, i, u) {
  let c = null, f;
  const d = nl(a);
  function m() {
    var b;
    clearTimeout(f), (b = c) == null || b.disconnect(), c = null;
  }
  function v(b, h) {
    b === void 0 && (b = !1), h === void 0 && (h = 1), m();
    const S = a.getBoundingClientRect(), {
      left: C,
      top: M,
      width: N,
      height: _
    } = S;
    if (b || i(), !N || !_)
      return;
    const R = rc(M), U = rc(d.clientWidth - (C + N)), L = rc(d.clientHeight - (M + _)), B = rc(C), Y = {
      rootMargin: -R + "px " + -U + "px " + -L + "px " + -B + "px",
      threshold: Fn(0, Ul(1, h)) || 1
    };
    let q = !0;
    function V(ne) {
      const ue = ne[0].intersectionRatio;
      if (!ay(S, a.getBoundingClientRect()))
        return v();
      if (ue !== h) {
        if (!q)
          return v();
        ue ? v(!1, ue) : f = setTimeout(() => {
          v(!1, 1e-7);
        }, 1e3);
      }
      q = !1;
    }
    try {
      c = new IntersectionObserver(V, {
        ...Y,
        // Handle <iframe>s
        root: d.ownerDocument
      });
    } catch {
      c = new IntersectionObserver(V, Y);
    }
    c.observe(a);
  }
  const y = Ht(a), p = () => v(u);
  return y.addEventListener("resize", p), v(!0), () => {
    y.removeEventListener("resize", p), m();
  };
}
function vE(a, i, u, c) {
  c === void 0 && (c = {});
  const {
    ancestorScroll: f = !0,
    ancestorResize: d = !0,
    elementResize: m = typeof ResizeObserver == "function",
    layoutShift: v = typeof IntersectionObserver == "function",
    animationFrame: y = !1
  } = c, p = vd(a), b = f || d ? [...p ? Sr(p) : [], ...i ? Sr(i) : []] : [];
  b.forEach((R) => {
    f && R.addEventListener("scroll", u), d && R.addEventListener("resize", u);
  });
  const h = p && v ? gE(p, u, d) : null;
  let S = -1, C = null;
  m && (C = new ResizeObserver((R) => {
    let [U] = R;
    U && U.target === p && C && i && (C.unobserve(i), cancelAnimationFrame(S), S = requestAnimationFrame(() => {
      var L;
      (L = C) == null || L.observe(i);
    })), u();
  }), p && !y && C.observe(p), i && C.observe(i));
  let M, N = y ? ma(a) : null;
  y && _();
  function _() {
    const R = ma(a);
    N && !ay(N, R) && u(), N = R, M = requestAnimationFrame(_);
  }
  return u(), () => {
    var R;
    b.forEach((U) => {
      f && U.removeEventListener("scroll", u), d && U.removeEventListener("resize", u);
    }), h?.(), (R = C) == null || R.disconnect(), C = null, y && cancelAnimationFrame(M);
  };
}
const pE = Z2, yE = K2, bE = G2, xE = P2, wE = X2, _v = q2, SE = J2, EE = (a, i, u) => {
  const c = /* @__PURE__ */ new Map(), f = u ?? {}, d = {
    ...hE,
    ...f.platform,
    _c: c
  };
  return Y2(a, i, {
    ...f,
    platform: d
  });
};
var CE = typeof document < "u", _E = function() {
}, hc = CE ? x.useLayoutEffect : _E;
function Sc(a, i) {
  if (a === i)
    return !0;
  if (typeof a != typeof i)
    return !1;
  if (typeof a == "function" && a.toString() === i.toString())
    return !0;
  let u, c, f;
  if (a && i && typeof a == "object") {
    if (Array.isArray(a)) {
      if (u = a.length, u !== i.length) return !1;
      for (c = u; c-- !== 0; )
        if (!Sc(a[c], i[c]))
          return !1;
      return !0;
    }
    if (f = Object.keys(a), u = f.length, u !== Object.keys(i).length)
      return !1;
    for (c = u; c-- !== 0; )
      if (!{}.hasOwnProperty.call(i, f[c]))
        return !1;
    for (c = u; c-- !== 0; ) {
      const d = f[c];
      if (!(d === "_owner" && a.$$typeof) && !Sc(a[d], i[d]))
        return !1;
    }
    return !0;
  }
  return a !== a && i !== i;
}
function oy(a) {
  return typeof window > "u" ? 1 : (a.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Tv(a, i) {
  const u = oy(a);
  return Math.round(i * u) / u;
}
function _f(a) {
  const i = x.useRef(a);
  return hc(() => {
    i.current = a;
  }), i;
}
function TE(a) {
  a === void 0 && (a = {});
  const {
    placement: i = "bottom",
    strategy: u = "absolute",
    middleware: c = [],
    platform: f,
    elements: {
      reference: d,
      floating: m
    } = {},
    transform: v = !0,
    whileElementsMounted: y,
    open: p
  } = a, [b, h] = x.useState({
    x: 0,
    y: 0,
    strategy: u,
    placement: i,
    middlewareData: {},
    isPositioned: !1
  }), [S, C] = x.useState(c);
  Sc(S, c) || C(c);
  const [M, N] = x.useState(null), [_, R] = x.useState(null), U = x.useCallback((P) => {
    P !== Y.current && (Y.current = P, N(P));
  }, []), L = x.useCallback((P) => {
    P !== q.current && (q.current = P, R(P));
  }, []), B = d || M, J = m || _, Y = x.useRef(null), q = x.useRef(null), V = x.useRef(b), ne = y != null, ue = _f(y), fe = _f(f), oe = _f(p), ge = x.useCallback(() => {
    if (!Y.current || !q.current)
      return;
    const P = {
      placement: i,
      strategy: u,
      middleware: S
    };
    fe.current && (P.platform = fe.current), EE(Y.current, q.current, P).then((re) => {
      const X = {
        ...re,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: oe.current !== !1
      };
      ve.current && !Sc(V.current, X) && (V.current = X, Er.flushSync(() => {
        h(X);
      }));
    });
  }, [S, i, u, fe, oe]);
  hc(() => {
    p === !1 && V.current.isPositioned && (V.current.isPositioned = !1, h((P) => ({
      ...P,
      isPositioned: !1
    })));
  }, [p]);
  const ve = x.useRef(!1);
  hc(() => (ve.current = !0, () => {
    ve.current = !1;
  }), []), hc(() => {
    if (B && (Y.current = B), J && (q.current = J), B && J) {
      if (ue.current)
        return ue.current(B, J, ge);
      ge();
    }
  }, [B, J, ge, ue, ne]);
  const F = x.useMemo(() => ({
    reference: Y,
    floating: q,
    setReference: U,
    setFloating: L
  }), [U, L]), G = x.useMemo(() => ({
    reference: B,
    floating: J
  }), [B, J]), $ = x.useMemo(() => {
    const P = {
      position: u,
      left: 0,
      top: 0
    };
    if (!G.floating)
      return P;
    const re = Tv(G.floating, b.x), X = Tv(G.floating, b.y);
    return v ? {
      ...P,
      transform: "translate(" + re + "px, " + X + "px)",
      ...oy(G.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: u,
      left: re,
      top: X
    };
  }, [u, v, G.floating, b.x, b.y]);
  return x.useMemo(() => ({
    ...b,
    update: ge,
    refs: F,
    elements: G,
    floatingStyles: $
  }), [b, ge, F, G, $]);
}
const OE = (a) => {
  function i(u) {
    return {}.hasOwnProperty.call(u, "current");
  }
  return {
    name: "arrow",
    options: a,
    fn(u) {
      const {
        element: c,
        padding: f
      } = typeof a == "function" ? a(u) : a;
      return c && i(c) ? c.current != null ? _v({
        element: c.current,
        padding: f
      }).fn(u) : {} : c ? _v({
        element: c,
        padding: f
      }).fn(u) : {};
    }
  };
}, NE = (a, i) => {
  const u = pE(a);
  return {
    name: u.name,
    fn: u.fn,
    options: [a, i]
  };
}, AE = (a, i) => {
  const u = yE(a);
  return {
    name: u.name,
    fn: u.fn,
    options: [a, i]
  };
}, RE = (a, i) => ({
  fn: SE(a).fn,
  options: [a, i]
}), zE = (a, i) => {
  const u = bE(a);
  return {
    name: u.name,
    fn: u.fn,
    options: [a, i]
  };
}, ME = (a, i) => {
  const u = xE(a);
  return {
    name: u.name,
    fn: u.fn,
    options: [a, i]
  };
}, DE = (a, i) => {
  const u = wE(a);
  return {
    name: u.name,
    fn: u.fn,
    options: [a, i]
  };
}, jE = (a, i) => {
  const u = OE(a);
  return {
    name: u.name,
    fn: u.fn,
    options: [a, i]
  };
};
var UE = Object.defineProperty, HE = (a, i) => UE(a, "name", { value: i, configurable: !0 });
function ry(a) {
  const [i, u] = x.useState(void 0);
  return rt(() => {
    if (a) {
      u({ width: a.offsetWidth, height: a.offsetHeight });
      let c = 0;
      const f = new ResizeObserver((d) => {
        if (!Array.isArray(d) || !d.length)
          return;
        const m = d[0];
        window.cancelAnimationFrame(c), c = window.requestAnimationFrame(() => {
          let v, y;
          if ("borderBoxSize" in m) {
            const p = m.borderBoxSize, b = Array.isArray(p) ? p[0] : p;
            v = b.inlineSize, y = b.blockSize;
          } else
            v = a.offsetWidth, y = a.offsetHeight;
          u({ width: v, height: y });
        });
      });
      return f.observe(a, { box: "border-box" }), () => {
        window.cancelAnimationFrame(c), f.unobserve(a);
      };
    } else
      u(void 0);
  }, [a]), i;
}
HE(ry, "useSize");
var LE = Object.defineProperty, jl = (a, i) => LE(a, "name", { value: i, configurable: !0 }), Ov = {
  Partial: "partial"
}, Nv = {
  Optimized: "optimized",
  Always: "always"
}, iy = "Popper", [cy, uy] = /* @__PURE__ */ yo(iy), [BE, sy] = cy(iy), kE = /* @__PURE__ */ jl((a) => {
  const { __scopePopper: i, children: u } = a, [c, f] = x.useState(null), [d, m] = x.useState(void 0);
  return /* @__PURE__ */ w.jsx(
    BE,
    {
      scope: i,
      anchor: c,
      onAnchorChange: f,
      placementState: d,
      setPlacementState: m,
      children: u
    }
  );
}, "Popper"), VE = "PopperAnchor", YE = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ jl(function(i, u) {
    const { __scopePopper: c, virtualRef: f, ...d } = i, m = sy(VE, c), v = x.useRef(null), y = m.onAnchorChange, p = x.useCallback(
      (N) => {
        v.current = N, N && y(N);
      },
      [y]
    ), b = et(u, p), h = x.useRef(null);
    x.useEffect(() => {
      if (!f)
        return;
      const N = h.current;
      h.current = f.current, N !== h.current && y(h.current);
    });
    const S = m.placementState && Ac(m.placementState), C = S?.[0], M = S?.[1];
    return f ? null : /* @__PURE__ */ w.jsx(
      st.div,
      {
        "data-radix-popper-side": C,
        "data-radix-popper-align": M,
        ...d,
        ref: b
      }
    );
  }, "PopperAnchor")
), fy = "PopperContent", [qE, N5] = cy(fy), GE = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ jl(function(i, u) {
    const {
      __scopePopper: c,
      side: f = "bottom",
      sideOffset: d = 0,
      align: m = "center",
      alignOffset: v = 0,
      arrowPadding: y = 0,
      avoidCollisions: p = !0,
      collisionBoundary: b = [],
      collisionPadding: h = 0,
      sticky: S = Ov.Partial,
      hideWhenDetached: C = !1,
      updatePositionStrategy: M = Nv.Optimized,
      onPlaced: N,
      ..._
    } = i, R = sy(fy, c), [U, L] = x.useState(null), B = et(u, L), [J, Y] = x.useState(null), q = ry(J), V = q?.width ?? 0, ne = q?.height ?? 0, ue = f + (m !== "center" ? "-" + m : ""), fe = typeof h == "number" ? h : { top: 0, right: 0, bottom: 0, left: 0, ...h }, oe = Array.isArray(b) ? b : [b], ge = oe.length > 0, ve = {
      padding: fe,
      boundary: oe.filter(dy),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: ge
    }, { refs: F, floatingStyles: G, placement: $, isPositioned: P, middlewareData: re } = TE({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: ue,
      whileElementsMounted: /* @__PURE__ */ jl((...me) => vE(...me, {
        animationFrame: M === Nv.Always
      }), "whileElementsMounted"),
      elements: {
        reference: R.anchor
      },
      middleware: [
        NE({ mainAxis: d + ne, alignmentAxis: v }),
        p && AE({
          mainAxis: !0,
          crossAxis: !1,
          // Spread rather than passing `limiter: undefined`, which
          // `exactOptionalPropertyTypes` rejects for Floating UI's optional option.
          ...S === Ov.Partial ? { limiter: RE() } : {},
          ...ve
        }),
        p && zE({ ...ve }),
        ME({
          ...ve,
          apply: /* @__PURE__ */ jl(({ elements: me, rects: ee, availableWidth: W, availableHeight: ae }) => {
            const { width: ye, height: Ne } = ee.reference, Ue = me.floating.style;
            Ue.setProperty("--radix-popper-available-width", `${W}px`), Ue.setProperty("--radix-popper-available-height", `${ae}px`), Ue.setProperty("--radix-popper-anchor-width", `${ye}px`), Ue.setProperty("--radix-popper-anchor-height", `${Ne}px`);
          }, "apply")
        }),
        J && jE({ element: J, padding: y }),
        XE({ arrowWidth: V, arrowHeight: ne }),
        C && // `hide` detects whether the anchor (reference) is clipped, so when
        // no explicit `collisionBoundary` is set we omit `boundary` entirely
        // and fall back to Floating UI's default clipping ancestors (e.g. a
        // scrollable menu). This lets an occluded submenu hide once its anchor
        // scrolls out of view (#3237). The collision/size middlewares
        // deliberately keep the viewport-based default to avoid clamping
        // content rendered inside transformed or overflow-clipping portal
        // containers. The key is omitted rather than set to `undefined`
        // because `exactOptionalPropertyTypes` rejects the explicit value.
        DE(
          ge ? { strategy: "referenceHidden", ...ve } : {
            strategy: "referenceHidden",
            padding: ve.padding,
            altBoundary: ve.altBoundary
          }
        )
      ]
    }), X = R.setPlacementState;
    rt(() => (X($), () => {
      X(void 0);
    }), [$, X]);
    const [we, De] = Ac($), Ze = Rn(N);
    rt(() => {
      P && Ze?.();
    }, [P, Ze]);
    const O = re.arrow?.x, Q = re.arrow?.y, I = re.arrow?.centerOffset !== 0, [le, be] = x.useState();
    return rt(() => {
      U && be(window.getComputedStyle(U).zIndex);
    }, [U]), /* @__PURE__ */ w.jsx(
      "div",
      {
        ref: F.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...G,
          transform: P ? G.transform : "translate(0, -200%)",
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
        children: /* @__PURE__ */ w.jsx(
          qE,
          {
            scope: c,
            placedSide: we,
            placedAlign: De,
            onArrowChange: Y,
            arrowX: O,
            arrowY: Q,
            shouldHideArrow: I,
            children: /* @__PURE__ */ w.jsx(
              st.div,
              {
                "data-side": we,
                "data-align": De,
                ..._,
                ref: B,
                style: {
                  ..._.style,
                  // if the PopperContent hasn't been placed yet (not all
                  // measurements done) we prevent animations so that users'
                  // animations don't kick in too early from the wrong sides.
                  animation: P ? _.style?.animation : "none"
                }
              }
            )
          }
        )
      }
    );
  }, "PopperContent")
);
function dy(a) {
  return a !== null;
}
jl(dy, "isNotNull");
var XE = /* @__PURE__ */ jl((a) => ({
  name: "transformOrigin",
  options: a,
  fn(i) {
    const { placement: u, rects: c, middlewareData: f } = i, m = f.arrow?.centerOffset !== 0, v = m ? 0 : a.arrowWidth, y = m ? 0 : a.arrowHeight, [p, b] = Ac(u), h = { start: "0%", center: "50%", end: "100%" }[b], S = (f.arrow?.x ?? 0) + v / 2, C = (f.arrow?.y ?? 0) + y / 2;
    let M = "", N = "";
    return p === "bottom" ? (M = m ? h : `${S}px`, N = `${-y}px`) : p === "top" ? (M = m ? h : `${S}px`, N = `${c.floating.height + y}px`) : p === "right" ? (M = `${-y}px`, N = m ? h : `${C}px`) : p === "left" && (M = `${c.floating.width + y}px`, N = m ? h : `${C}px`), { data: { x: M, y: N } };
  }
}), "transformOrigin");
function Ac(a) {
  const [i, u = "center"] = a.split("-");
  return [i, u];
}
jl(Ac, "getSideAndAlignFromPlacement");
var QE = Object.defineProperty, ZE = (a, i) => QE(a, "name", { value: i, configurable: !0 }), KE = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ ZE(function(i, u) {
    const { container: c, ...f } = i, [d, m] = x.useState(!1);
    rt(() => m(!0), []);
    const v = c || d && globalThis?.document?.body;
    return v ? Er.createPortal(/* @__PURE__ */ w.jsx(st.div, { ...f, ref: u }), v) : null;
  }, "Portal")
), JE = Object.defineProperty, el = (a, i) => JE(a, "name", { value: i, configurable: !0 });
function my(a, i) {
  return x.useReducer((u, c) => i[u][c] ?? u, a);
}
el(my, "useStateMachine");
var PE = /* @__PURE__ */ el((a) => {
  const { present: i, children: u } = a, c = hy(i), f = typeof u == "function" ? u({ present: c.isPresent }) : x.Children.only(u), d = gy(c.ref, vy(f));
  return typeof u == "function" || c.isPresent ? x.cloneElement(f, { ref: d }) : null;
}, "Presence");
function hy(a) {
  const [i, u] = x.useState(), c = x.useRef(null), f = x.useRef(a), d = x.useRef("none"), m = x.useRef(void 0), v = a ? "mounted" : "unmounted", [y, p] = my(v, {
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
  return x.useEffect(() => {
    y === "mounted" ? (d.current = m.current ?? mo(c.current), m.current = void 0) : d.current = "none";
  }, [y]), rt(() => {
    const b = c.current, h = f.current;
    if (h !== a) {
      const C = d.current, M = mo(b);
      a ? (m.current = M, p("MOUNT")) : M === "none" || b?.display === "none" ? p("UNMOUNT") : p(h && C !== M ? "ANIMATION_OUT" : "UNMOUNT"), f.current = a;
    }
  }, [a, p]), rt(() => {
    if (i) {
      let b;
      const h = i.ownerDocument.defaultView ?? window, S = /* @__PURE__ */ el((M) => {
        const _ = mo(c.current).includes(CSS.escape(M.animationName));
        if (M.target === i && _ && (p("ANIMATION_END"), !f.current)) {
          const R = i.style.animationFillMode;
          i.style.animationFillMode = "forwards", b = h.setTimeout(() => {
            i.style.animationFillMode === "forwards" && (i.style.animationFillMode = R);
          });
        }
      }, "handleAnimationEnd"), C = /* @__PURE__ */ el((M) => {
        M.target === i && (d.current = mo(c.current));
      }, "handleAnimationStart");
      return i.addEventListener("animationstart", C), i.addEventListener("animationcancel", S), i.addEventListener("animationend", S), () => {
        h.clearTimeout(b), i.removeEventListener("animationstart", C), i.removeEventListener("animationcancel", S), i.removeEventListener("animationend", S);
      };
    } else
      p("ANIMATION_END");
  }, [i, p]), {
    isPresent: ["mounted", "unmountSuspended"].includes(y),
    ref: x.useCallback((b) => {
      if (b) {
        const h = getComputedStyle(b);
        c.current = h, m.current = mo(h);
      } else
        c.current = null;
      u(b);
    }, [])
  };
}
el(hy, "usePresence");
function Gf(a, i) {
  if (typeof a == "function")
    return a(i);
  a != null && (a.current = i);
}
el(Gf, "setRef");
function gy(...a) {
  const i = x.useRef(a);
  return i.current = a, x.useCallback((u) => {
    const c = i.current;
    let f = !1;
    const d = c.map((m) => {
      const v = Gf(m, u);
      return !f && typeof v == "function" && (f = !0), v;
    });
    if (f)
      return () => {
        for (let m = 0; m < d.length; m++) {
          const v = d[m];
          typeof v == "function" ? v() : Gf(c[m], null);
        }
      };
  }, []);
}
el(gy, "useStableComposedRefs");
function mo(a) {
  return a?.animationName || "none";
}
el(mo, "getAnimationName");
function vy(a) {
  let i = Object.getOwnPropertyDescriptor(a.props, "ref")?.get, u = i && "isReactWarning" in i && i.isReactWarning;
  return u ? a.ref : (i = Object.getOwnPropertyDescriptor(a, "ref")?.get, u = i && "isReactWarning" in i && i.isReactWarning, u ? a.props.ref : a.props.ref || a.ref);
}
el(vy, "getElementRef");
var IE = Object.defineProperty, FE = (a, i) => IE(a, "name", { value: i, configurable: !0 }), Av = po[" useEffectEvent ".trim().toString()], Rv = po[" useInsertionEffect ".trim().toString()];
function py(a) {
  if (typeof Av == "function")
    return Av(a);
  const i = x.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof Rv == "function" ? Rv(() => {
    i.current = a;
  }) : rt(() => {
    i.current = a;
  }), x.useMemo(() => ((...u) => i.current?.(...u)), []);
}
FE(py, "useEffectEvent");
var $E = Object.defineProperty, Cr = (a, i) => $E(a, "name", { value: i, configurable: !0 }), WE = po[" useInsertionEffect ".trim().toString()] || rt;
function Xf({
  prop: a,
  defaultProp: i,
  onChange: u = /* @__PURE__ */ Cr(() => {
  }, "onChange"),
  caller: c
}) {
  const [f, d, m] = yy({
    defaultProp: i,
    onChange: u
  }), v = a !== void 0, y = v ? a : f, p = x.useCallback(
    (b) => {
      if (v) {
        const h = by(b) ? b(a) : b;
        h !== a && m.current?.(h);
      } else
        d(b);
    },
    [v, a, d, m]
  );
  return [y, p];
}
Cr(Xf, "useControllableState");
function yy({
  defaultProp: a,
  onChange: i
}) {
  const [u, c] = x.useState(a), f = x.useRef(u), d = x.useRef(i);
  return WE(() => {
    d.current = i;
  }, [i]), x.useEffect(() => {
    f.current !== u && (d.current?.(u), f.current = u);
  }, [u, f]), [u, c, d];
}
Cr(yy, "useUncontrolledState");
function by(a) {
  return typeof a == "function";
}
Cr(by, "isFunction");
var zv = Symbol("RADIX:SYNC_STATE");
function eC(a, i, u, c) {
  const { prop: f, defaultProp: d, onChange: m, caller: v } = i, y = f !== void 0, p = py(m), b = [{ ...u, state: d }];
  c && b.push(c);
  const [h, S] = x.useReducer(
    (_, R) => {
      if (R.type === zv)
        return { ..._, state: R.state };
      const U = a(_, R);
      return y && !Object.is(U.state, _.state) && p(U.state), U;
    },
    ...b
  ), C = h.state, M = x.useRef(C);
  x.useEffect(() => {
    M.current !== C && (M.current = C, y || p(C));
  }, [C, M, y]);
  const N = x.useMemo(() => f !== void 0 ? { ...h, state: f } : h, [h, f]);
  return x.useEffect(() => {
    y && !Object.is(f, h.state) && S({ type: zv, state: f });
  }, [f, h.state, y]), [N, S];
}
Cr(eC, "useControllableStateReducer");
var tC = Object.freeze({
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
}), nC = function(a) {
  if (typeof document > "u")
    return null;
  var i = Array.isArray(a) ? a[0] : a;
  return i.ownerDocument.body;
}, uo = /* @__PURE__ */ new WeakMap(), ic = /* @__PURE__ */ new WeakMap(), cc = {}, Tf = 0, xy = function(a) {
  return a && (a.host || xy(a.parentNode));
}, lC = function(a, i) {
  return i.map(function(u) {
    if (a.contains(u))
      return u;
    var c = xy(u);
    return c && a.contains(c) ? c : (console.error("aria-hidden", u, "in not contained inside", a, ". Doing nothing"), null);
  }).filter(function(u) {
    return !!u;
  });
}, aC = function(a, i, u, c) {
  var f = lC(i, Array.isArray(a) ? a : [a]);
  cc[u] || (cc[u] = /* @__PURE__ */ new WeakMap());
  var d = cc[u], m = [], v = /* @__PURE__ */ new Set(), y = new Set(f), p = function(h) {
    !h || v.has(h) || (v.add(h), p(h.parentNode));
  };
  f.forEach(p);
  var b = function(h) {
    !h || y.has(h) || Array.prototype.forEach.call(h.children, function(S) {
      if (v.has(S))
        b(S);
      else
        try {
          var C = S.getAttribute(c), M = C !== null && C !== "false", N = (uo.get(S) || 0) + 1, _ = (d.get(S) || 0) + 1;
          uo.set(S, N), d.set(S, _), m.push(S), N === 1 && M && ic.set(S, !0), _ === 1 && S.setAttribute(u, "true"), M || S.setAttribute(c, "true");
        } catch (R) {
          console.error("aria-hidden: cannot operate on ", S, R);
        }
    });
  };
  return b(i), v.clear(), Tf++, function() {
    m.forEach(function(h) {
      var S = uo.get(h) - 1, C = d.get(h) - 1;
      uo.set(h, S), d.set(h, C), S || (ic.has(h) || h.removeAttribute(c), ic.delete(h)), C || h.removeAttribute(u);
    }), Tf--, Tf || (uo = /* @__PURE__ */ new WeakMap(), uo = /* @__PURE__ */ new WeakMap(), ic = /* @__PURE__ */ new WeakMap(), cc = {});
  };
}, oC = function(a, i, u) {
  u === void 0 && (u = "data-aria-hidden");
  var c = Array.from(Array.isArray(a) ? a : [a]), f = nC(a);
  return f ? (c.push.apply(c, Array.from(f.querySelectorAll("[aria-live], script"))), aC(c, f, u, "aria-hidden")) : function() {
    return null;
  };
}, Nn = function() {
  return Nn = Object.assign || function(i) {
    for (var u, c = 1, f = arguments.length; c < f; c++) {
      u = arguments[c];
      for (var d in u) Object.prototype.hasOwnProperty.call(u, d) && (i[d] = u[d]);
    }
    return i;
  }, Nn.apply(this, arguments);
};
function wy(a, i) {
  var u = {};
  for (var c in a) Object.prototype.hasOwnProperty.call(a, c) && i.indexOf(c) < 0 && (u[c] = a[c]);
  if (a != null && typeof Object.getOwnPropertySymbols == "function")
    for (var f = 0, c = Object.getOwnPropertySymbols(a); f < c.length; f++)
      i.indexOf(c[f]) < 0 && Object.prototype.propertyIsEnumerable.call(a, c[f]) && (u[c[f]] = a[c[f]]);
  return u;
}
function rC(a, i, u) {
  if (u || arguments.length === 2) for (var c = 0, f = i.length, d; c < f; c++)
    (d || !(c in i)) && (d || (d = Array.prototype.slice.call(i, 0, c)), d[c] = i[c]);
  return a.concat(d || Array.prototype.slice.call(i));
}
var gc = "right-scroll-bar-position", vc = "width-before-scroll-bar", iC = "with-scroll-bars-hidden", cC = "--removed-body-scroll-bar-size";
function Of(a, i) {
  return typeof a == "function" ? a(i) : a && (a.current = i), a;
}
function uC(a, i) {
  var u = x.useState(function() {
    return {
      // value
      value: a,
      // last callback
      callback: i,
      // "memoized" public interface
      facade: {
        get current() {
          return u.value;
        },
        set current(c) {
          var f = u.value;
          f !== c && (u.value = c, u.callback(c, f));
        }
      }
    };
  })[0];
  return u.callback = i, u.facade;
}
var sC = typeof window < "u" ? x.useLayoutEffect : x.useEffect, Mv = /* @__PURE__ */ new WeakMap();
function fC(a, i) {
  var u = uC(null, function(c) {
    return a.forEach(function(f) {
      return Of(f, c);
    });
  });
  return sC(function() {
    var c = Mv.get(u);
    if (c) {
      var f = new Set(c), d = new Set(a), m = u.current;
      f.forEach(function(v) {
        d.has(v) || Of(v, null);
      }), d.forEach(function(v) {
        f.has(v) || Of(v, m);
      });
    }
    Mv.set(u, a);
  }, [a]), u;
}
function dC(a) {
  return a;
}
function mC(a, i) {
  i === void 0 && (i = dC);
  var u = [], c = !1, f = {
    read: function() {
      if (c)
        throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return u.length ? u[u.length - 1] : a;
    },
    useMedium: function(d) {
      var m = i(d, c);
      return u.push(m), function() {
        u = u.filter(function(v) {
          return v !== m;
        });
      };
    },
    assignSyncMedium: function(d) {
      for (c = !0; u.length; ) {
        var m = u;
        u = [], m.forEach(d);
      }
      u = {
        push: function(v) {
          return d(v);
        },
        filter: function() {
          return u;
        }
      };
    },
    assignMedium: function(d) {
      c = !0;
      var m = [];
      if (u.length) {
        var v = u;
        u = [], v.forEach(d), m = u;
      }
      var y = function() {
        var b = m;
        m = [], b.forEach(d);
      }, p = function() {
        return Promise.resolve().then(y);
      };
      p(), u = {
        push: function(b) {
          m.push(b), p();
        },
        filter: function(b) {
          return m = m.filter(b), u;
        }
      };
    }
  };
  return f;
}
function hC(a) {
  a === void 0 && (a = {});
  var i = mC(null);
  return i.options = Nn({ async: !0, ssr: !1 }, a), i;
}
var Sy = function(a) {
  var i = a.sideCar, u = wy(a, ["sideCar"]);
  if (!i)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var c = i.read();
  if (!c)
    throw new Error("Sidecar medium not found");
  return x.createElement(c, Nn({}, u));
};
Sy.isSideCarExport = !0;
function gC(a, i) {
  return a.useMedium(i), Sy;
}
var Ey = hC(), Nf = function() {
}, Rc = x.forwardRef(function(a, i) {
  var u = x.useRef(null), c = x.useState({
    onScrollCapture: Nf,
    onWheelCapture: Nf,
    onTouchMoveCapture: Nf
  }), f = c[0], d = c[1], m = a.forwardProps, v = a.children, y = a.className, p = a.removeScrollBar, b = a.enabled, h = a.shards, S = a.sideCar, C = a.noRelative, M = a.noIsolation, N = a.inert, _ = a.allowPinchZoom, R = a.as, U = R === void 0 ? "div" : R, L = a.gapMode, B = wy(a, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), J = S, Y = fC([u, i]), q = Nn(Nn({}, B), f);
  return x.createElement(
    x.Fragment,
    null,
    b && x.createElement(J, { sideCar: Ey, removeScrollBar: p, shards: h, noRelative: C, noIsolation: M, inert: N, setCallbacks: d, allowPinchZoom: !!_, lockRef: u, gapMode: L }),
    m ? x.cloneElement(x.Children.only(v), Nn(Nn({}, q), { ref: Y })) : x.createElement(U, Nn({}, q, { className: y, ref: Y }), v)
  );
});
Rc.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Rc.classNames = {
  fullWidth: vc,
  zeroRight: gc
};
var vC = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function pC() {
  if (!document)
    return null;
  var a = document.createElement("style");
  a.type = "text/css";
  var i = vC();
  return i && a.setAttribute("nonce", i), a;
}
function yC(a, i) {
  a.styleSheet ? a.styleSheet.cssText = i : a.appendChild(document.createTextNode(i));
}
function bC(a) {
  var i = document.head || document.getElementsByTagName("head")[0];
  i.appendChild(a);
}
var xC = function() {
  var a = 0, i = null;
  return {
    add: function(u) {
      a == 0 && (i = pC()) && (yC(i, u), bC(i)), a++;
    },
    remove: function() {
      a--, !a && i && (i.parentNode && i.parentNode.removeChild(i), i = null);
    }
  };
}, wC = function() {
  var a = xC();
  return function(i, u) {
    x.useEffect(function() {
      return a.add(i), function() {
        a.remove();
      };
    }, [i && u]);
  };
}, Cy = function() {
  var a = wC(), i = function(u) {
    var c = u.styles, f = u.dynamic;
    return a(c, f), null;
  };
  return i;
}, SC = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, Af = function(a) {
  return parseInt(a || "", 10) || 0;
}, EC = function(a) {
  var i = window.getComputedStyle(document.body), u = i[a === "padding" ? "paddingLeft" : "marginLeft"], c = i[a === "padding" ? "paddingTop" : "marginTop"], f = i[a === "padding" ? "paddingRight" : "marginRight"];
  return [Af(u), Af(c), Af(f)];
}, CC = function(a) {
  if (a === void 0 && (a = "margin"), typeof window > "u")
    return SC;
  var i = EC(a), u = document.documentElement.clientWidth, c = window.innerWidth;
  return {
    left: i[0],
    top: i[1],
    right: i[2],
    gap: Math.max(0, c - u + i[2] - i[0])
  };
}, _C = Cy(), go = "data-scroll-locked", TC = function(a, i, u, c) {
  var f = a.left, d = a.top, m = a.right, v = a.gap;
  return u === void 0 && (u = "margin"), `
  .`.concat(iC, ` {
   overflow: hidden `).concat(c, `;
   padding-right: `).concat(v, "px ").concat(c, `;
  }
  body[`).concat(go, `] {
    overflow: hidden `).concat(c, `;
    overscroll-behavior: contain;
    `).concat([
    i && "position: relative ".concat(c, ";"),
    u === "margin" && `
    padding-left: `.concat(f, `px;
    padding-top: `).concat(d, `px;
    padding-right: `).concat(m, `px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(v, "px ").concat(c, `;
    `),
    u === "padding" && "padding-right: ".concat(v, "px ").concat(c, ";")
  ].filter(Boolean).join(""), `
  }
  
  .`).concat(gc, ` {
    right: `).concat(v, "px ").concat(c, `;
  }
  
  .`).concat(vc, ` {
    margin-right: `).concat(v, "px ").concat(c, `;
  }
  
  .`).concat(gc, " .").concat(gc, ` {
    right: 0 `).concat(c, `;
  }
  
  .`).concat(vc, " .").concat(vc, ` {
    margin-right: 0 `).concat(c, `;
  }
  
  body[`).concat(go, `] {
    `).concat(cC, ": ").concat(v, `px;
  }
`);
}, Dv = function() {
  var a = parseInt(document.body.getAttribute(go) || "0", 10);
  return isFinite(a) ? a : 0;
}, OC = function() {
  x.useEffect(function() {
    return document.body.setAttribute(go, (Dv() + 1).toString()), function() {
      var a = Dv() - 1;
      a <= 0 ? document.body.removeAttribute(go) : document.body.setAttribute(go, a.toString());
    };
  }, []);
}, NC = function(a) {
  var i = a.noRelative, u = a.noImportant, c = a.gapMode, f = c === void 0 ? "margin" : c;
  OC();
  var d = x.useMemo(function() {
    return CC(f);
  }, [f]);
  return x.createElement(_C, { styles: TC(d, !i, f, u ? "" : "!important") });
}, Qf = !1;
if (typeof window < "u")
  try {
    var uc = Object.defineProperty({}, "passive", {
      get: function() {
        return Qf = !0, !0;
      }
    });
    window.addEventListener("test", uc, uc), window.removeEventListener("test", uc, uc);
  } catch {
    Qf = !1;
  }
var so = Qf ? { passive: !1 } : !1, AC = function(a) {
  return a.tagName === "TEXTAREA";
}, _y = function(a, i) {
  if (!(a instanceof Element))
    return !1;
  var u = window.getComputedStyle(a);
  return (
    // not-not-scrollable
    u[i] !== "hidden" && // contains scroll inside self
    !(u.overflowY === u.overflowX && !AC(a) && u[i] === "visible")
  );
}, RC = function(a) {
  return _y(a, "overflowY");
}, zC = function(a) {
  return _y(a, "overflowX");
}, jv = function(a, i) {
  var u = i.ownerDocument, c = i;
  do {
    typeof ShadowRoot < "u" && c instanceof ShadowRoot && (c = c.host);
    var f = Ty(a, c);
    if (f) {
      var d = Oy(a, c), m = d[1], v = d[2];
      if (m > v)
        return !0;
    }
    c = c.parentNode;
  } while (c && c !== u.body);
  return !1;
}, MC = function(a) {
  var i = a.scrollTop, u = a.scrollHeight, c = a.clientHeight;
  return [
    i,
    u,
    c
  ];
}, DC = function(a) {
  var i = a.scrollLeft, u = a.scrollWidth, c = a.clientWidth;
  return [
    i,
    u,
    c
  ];
}, Ty = function(a, i) {
  return a === "v" ? RC(i) : zC(i);
}, Oy = function(a, i) {
  return a === "v" ? MC(i) : DC(i);
}, jC = function(a, i) {
  return a === "h" && i === "rtl" ? -1 : 1;
}, UC = function(a, i, u, c, f) {
  var d = jC(a, window.getComputedStyle(i).direction), m = d * c, v = u.target, y = i.contains(v), p = !1, b = m > 0, h = 0, S = 0;
  do {
    if (!v)
      break;
    var C = Oy(a, v), M = C[0], N = C[1], _ = C[2], R = N - _ - d * M;
    (M || R) && Ty(a, v) && (h += R, S += M);
    var U = v.parentNode;
    v = U && U.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? U.host : U;
  } while (
    // portaled content
    !y && v !== document.body || // self content
    y && (i.contains(v) || i === v)
  );
  return (b && Math.abs(h) < 1 || !b && Math.abs(S) < 1) && (p = !0), p;
}, sc = function(a) {
  return "changedTouches" in a ? [a.changedTouches[0].clientX, a.changedTouches[0].clientY] : [0, 0];
}, Uv = function(a) {
  return [a.deltaX, a.deltaY];
}, Hv = function(a) {
  return a && "current" in a ? a.current : a;
}, HC = function(a, i) {
  return a[0] === i[0] && a[1] === i[1];
}, LC = function(a) {
  return `
  .block-interactivity-`.concat(a, ` {pointer-events: none;}
  .allow-interactivity-`).concat(a, ` {pointer-events: all;}
`);
}, BC = 0, fo = [];
function kC(a) {
  var i = x.useRef([]), u = x.useRef([0, 0]), c = x.useRef(), f = x.useState(BC++)[0], d = x.useState(Cy)[0], m = x.useRef(a);
  x.useEffect(function() {
    m.current = a;
  }, [a]), x.useEffect(function() {
    if (a.inert) {
      document.body.classList.add("block-interactivity-".concat(f));
      var N = rC([a.lockRef.current], (a.shards || []).map(Hv), !0).filter(Boolean);
      return N.forEach(function(_) {
        return _.classList.add("allow-interactivity-".concat(f));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(f)), N.forEach(function(_) {
          return _.classList.remove("allow-interactivity-".concat(f));
        });
      };
    }
  }, [a.inert, a.lockRef.current, a.shards]);
  var v = x.useCallback(function(N, _) {
    if ("touches" in N && N.touches.length === 2 || N.type === "wheel" && N.ctrlKey)
      return !m.current.allowPinchZoom;
    var R = sc(N), U = u.current, L = "deltaX" in N ? N.deltaX : U[0] - R[0], B = "deltaY" in N ? N.deltaY : U[1] - R[1], J, Y = N.target, q = Math.abs(L) > Math.abs(B) ? "h" : "v";
    if ("touches" in N && q === "h" && Y.type === "range")
      return !1;
    var V = window.getSelection(), ne = V && V.anchorNode, ue = ne ? ne === Y || ne.contains(Y) : !1;
    if (ue)
      return !1;
    var fe = jv(q, Y);
    if (!fe)
      return !0;
    if (fe ? J = q : (J = q === "v" ? "h" : "v", fe = jv(q, Y)), !fe)
      return !1;
    if (!c.current && "changedTouches" in N && (L || B) && (c.current = J), !J)
      return !0;
    var oe = c.current || J;
    return UC(oe, _, N, oe === "h" ? L : B);
  }, []), y = x.useCallback(function(N) {
    var _ = N;
    if (!(!fo.length || fo[fo.length - 1] !== d)) {
      var R = "deltaY" in _ ? Uv(_) : sc(_), U = i.current.filter(function(J) {
        return J.name === _.type && (J.target === _.target || _.target === J.shadowParent) && HC(J.delta, R);
      })[0];
      if (U && U.should) {
        _.cancelable && _.preventDefault();
        return;
      }
      if (!U) {
        var L = (m.current.shards || []).map(Hv).filter(Boolean).filter(function(J) {
          return J.contains(_.target);
        }), B = L.length > 0 ? v(_, L[0]) : !m.current.noIsolation;
        B && _.cancelable && _.preventDefault();
      }
    }
  }, []), p = x.useCallback(function(N, _, R, U) {
    var L = { name: N, delta: _, target: R, should: U, shadowParent: VC(R) };
    i.current.push(L), setTimeout(function() {
      i.current = i.current.filter(function(B) {
        return B !== L;
      });
    }, 1);
  }, []), b = x.useCallback(function(N) {
    u.current = sc(N), c.current = void 0;
  }, []), h = x.useCallback(function(N) {
    p(N.type, Uv(N), N.target, v(N, a.lockRef.current));
  }, []), S = x.useCallback(function(N) {
    p(N.type, sc(N), N.target, v(N, a.lockRef.current));
  }, []);
  x.useEffect(function() {
    return fo.push(d), a.setCallbacks({
      onScrollCapture: h,
      onWheelCapture: h,
      onTouchMoveCapture: S
    }), document.addEventListener("wheel", y, so), document.addEventListener("touchmove", y, so), document.addEventListener("touchstart", b, so), function() {
      fo = fo.filter(function(N) {
        return N !== d;
      }), document.removeEventListener("wheel", y, so), document.removeEventListener("touchmove", y, so), document.removeEventListener("touchstart", b, so);
    };
  }, []);
  var C = a.removeScrollBar, M = a.inert;
  return x.createElement(
    x.Fragment,
    null,
    M ? x.createElement(d, { styles: LC(f) }) : null,
    C ? x.createElement(NC, { noRelative: a.noRelative, gapMode: a.gapMode }) : null
  );
}
function VC(a) {
  for (var i = null; a !== null; )
    a instanceof ShadowRoot && (i = a.host, a = a.host), a = a.parentNode;
  return i;
}
const YC = gC(Ey, kC);
var Ny = x.forwardRef(function(a, i) {
  return x.createElement(Rc, Nn({}, a, { ref: i, sideCar: YC }));
});
Ny.classNames = Rc.classNames;
var qC = Object.defineProperty, ze = (a, i) => qC(a, "name", { value: i, configurable: !0 }), Lv = {
  ItemAligned: "item-aligned",
  Popper: "popper"
}, GC = {
  RTL: "rtl"
}, XC = [" ", "Enter", "ArrowUp", "ArrowDown"], QC = [" ", "Enter"], vo = "Select", [zc, Mc, ZC] = /* @__PURE__ */ Mp(vo), [va, A5] = /* @__PURE__ */ yo(vo, [
  ZC,
  uy
]), pd = uy(), [KC, kl] = va(vo), [JC, PC] = va(vo);
function Ay(a) {
  const {
    __scopeSelect: i,
    children: u,
    open: c,
    defaultOpen: f,
    onOpenChange: d,
    value: m,
    defaultValue: v,
    onValueChange: y,
    dir: p,
    name: b,
    autoComplete: h,
    disabled: S,
    required: C,
    form: M,
    // @ts-expect-error internal render prop used by `Select` to compose its default parts
    internal_do_not_use_render: N
  } = a, _ = pd(i), [R, U] = x.useState(null), [L, B] = x.useState(null), [J, Y] = x.useState(!1), q = Bp(p), [V, ne] = Xf({
    prop: c,
    defaultProp: f ?? !1,
    onChange: d,
    caller: vo
  }), [ue, fe] = Xf({
    prop: m,
    defaultProp: v,
    onChange: y,
    caller: vo
  }), oe = x.useRef(null), ge = x.useRef(!1), [ve, F] = x.useState(null), G = /* @__PURE__ */ ze((I) => {
    F({
      value: I,
      hasConsumerStoppedPropagation: ge.current
    }), fe(I);
  }, "handleUserSelect"), $ = x.useRef(ue);
  x.useEffect(() => {
    const I = M ? R?.ownerDocument.getElementById(M) : R?.form;
    if (I instanceof HTMLFormElement) {
      const le = /* @__PURE__ */ ze(() => fe($.current), "reset");
      return I.addEventListener("reset", le), () => I.removeEventListener("reset", le);
    }
  }, [M, R, fe]);
  const P = R ? !!M || !!R.closest("form") : !0, [re, X] = x.useState(/* @__PURE__ */ new Set()), we = sd(), De = Array.from(re).map((I) => I.props.value).join(";"), Ze = x.useCallback((I) => {
    X((le) => new Set(le).add(I));
  }, []), O = x.useCallback((I) => {
    X((le) => {
      const be = new Set(le);
      return be.delete(I), be;
    });
  }, []), Q = {
    required: C,
    trigger: R,
    onTriggerChange: U,
    valueNode: L,
    onValueNodeChange: B,
    valueNodeHasChildren: J,
    onValueNodeHasChildrenChange: Y,
    contentId: we,
    value: ue,
    onValueChange: fe,
    hasConsumerStoppedPropagationRef: ge,
    userSelection: ve,
    onUserSelect: G,
    open: V,
    onOpenChange: ne,
    dir: q,
    triggerPointerDownPosRef: oe,
    disabled: S,
    name: b,
    autoComplete: h,
    form: M,
    nativeOptions: re,
    nativeSelectKey: De,
    isFormControl: P
  };
  return /* @__PURE__ */ w.jsx(kE, { ..._, children: /* @__PURE__ */ w.jsx(KC, { scope: i, ...Q, children: /* @__PURE__ */ w.jsx(zc.Provider, { scope: i, children: /* @__PURE__ */ w.jsx(
    JC,
    {
      scope: i,
      onNativeOptionAdd: Ze,
      onNativeOptionRemove: O,
      children: Vy(N) ? N(Q) : u
    }
  ) }) }) });
}
ze(Ay, "SelectProvider");
var IC = /* @__PURE__ */ ze((a) => {
  const { __scopeSelect: i, children: u, ...c } = a;
  return /* @__PURE__ */ w.jsx(
    Ay,
    {
      __scopeSelect: i,
      ...c,
      internal_do_not_use_render: ({ isFormControl: f }) => /* @__PURE__ */ w.jsxs(w.Fragment, { children: [
        u,
        f ? /* @__PURE__ */ w.jsx(
          b5,
          {
            __scopeSelect: i
          }
        ) : null
      ] })
    }
  );
}, "Select"), FC = "SelectTrigger", Ry = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ ze(function(i, u) {
    const { __scopeSelect: c, disabled: f = !1, ...d } = i, m = pd(c), v = kl(FC, c), y = v.disabled || f, p = et(u, v.onTriggerChange), b = Mc(c), h = x.useRef("touch"), [S, C, M] = bd((_) => {
      const R = b().filter((B) => !B.disabled), U = R.find((B) => B.value === v.value), L = xd(R, _, U);
      L !== void 0 && v.onUserSelect(L.value);
    }), N = /* @__PURE__ */ ze((_) => {
      y || (v.onOpenChange(!0), M()), _ && (v.triggerPointerDownPosRef.current = {
        x: Math.round(_.pageX),
        y: Math.round(_.pageY)
      });
    }, "handleOpen");
    return /* @__PURE__ */ w.jsx(YE, { asChild: !0, ...m, children: /* @__PURE__ */ w.jsx(
      st.button,
      {
        type: "button",
        role: "combobox",
        "aria-controls": v.open ? v.contentId : void 0,
        "aria-expanded": v.open,
        "aria-required": v.required,
        "aria-autocomplete": "none",
        dir: v.dir,
        "data-state": v.open ? "open" : "closed",
        disabled: y,
        "data-disabled": y ? "" : void 0,
        "data-placeholder": _r(v.value) ? "" : void 0,
        ...d,
        ref: p,
        onClick: We(d.onClick, (_) => {
          _.currentTarget.focus(), h.current !== "mouse" && N(_);
        }),
        onPointerDown: We(d.onPointerDown, (_) => {
          h.current = _.pointerType;
          const R = _.target;
          R.hasPointerCapture(_.pointerId) && R.releasePointerCapture(_.pointerId), _.button === 0 && _.ctrlKey === !1 && _.pointerType === "mouse" && (N(_), _.preventDefault());
        }),
        onKeyDown: We(d.onKeyDown, (_) => {
          const R = S.current !== "";
          !(_.ctrlKey || _.altKey || _.metaKey) && _.key.length === 1 && (v.hasConsumerStoppedPropagationRef.current = _.isPropagationStopped(), C(_.key)), !(R && _.key === " ") && XC.includes(_.key) && (N(), _.preventDefault());
        })
      }
    ) });
  }, "SelectTrigger")
), $C = "SelectValue", WC = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ ze(function(i, u) {
    const { __scopeSelect: c, className: f, style: d, children: m, placeholder: v = "", ...y } = i, p = kl($C, c), { onValueNodeHasChildrenChange: b } = p, h = m !== void 0, S = et(u, p.onValueNodeChange);
    rt(() => {
      b(h);
    }, [b, h]);
    const C = _r(p.value);
    return /* @__PURE__ */ w.jsx(
      st.span,
      {
        ...y,
        asChild: C ? !1 : y.asChild,
        ref: S,
        style: { pointerEvents: "none" },
        children: /* @__PURE__ */ w.jsx(x.Fragment, { children: C ? v : m }, C ? "placeholder" : "value")
      }
    );
  }, "SelectValue")
), e5 = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ ze(function(i, u) {
    const { __scopeSelect: c, children: f, ...d } = i;
    return /* @__PURE__ */ w.jsx(st.span, { "aria-hidden": !0, ...d, ref: u, children: f || "▼" });
  }, "SelectIcon")
), t5 = "SelectPortal", [n5, l5] = va(t5, {
  forceMount: void 0
}), a5 = /* @__PURE__ */ ze((a) => {
  const { __scopeSelect: i, forceMount: u, ...c } = a;
  return /* @__PURE__ */ w.jsx(n5, { scope: a.__scopeSelect, forceMount: u, children: /* @__PURE__ */ w.jsx(KE, { asChild: !0, ...c }) });
}, "SelectPortal"), ha = "SelectContent", zy = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ ze(function(i, u) {
    const c = l5(ha, i.__scopeSelect), { forceMount: f = c.forceMount, ...d } = i, m = kl(ha, i.__scopeSelect), [v, y] = x.useState();
    return rt(() => {
      y(new DocumentFragment());
    }, []), /* @__PURE__ */ w.jsx(PE, { present: f || m.open, children: ({ present: p }) => p ? /* @__PURE__ */ w.jsx(i5, { ...d, ref: u }) : /* @__PURE__ */ w.jsx(o5, { ...d, fragment: v }) });
  }, "SelectContent")
), o5 = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ ze(function(i, u) {
  const { __scopeSelect: c, children: f, fragment: d } = i;
  return d ? Er.createPortal(
    /* @__PURE__ */ w.jsx(My, { scope: c, children: /* @__PURE__ */ w.jsx(zc.Slot, { scope: c, children: /* @__PURE__ */ w.jsx("div", { ref: u, children: f }) }) }),
    d
  ) : null;
}, "SelectContentFragment")), dn = 10, [My, pa] = va(ha), r5 = /* @__PURE__ */ fa("SelectContent.RemoveScroll"), i5 = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ze(function(i, u) {
    const { __scopeSelect: c } = i, {
      position: f = Lv.ItemAligned,
      onCloseAutoFocus: d,
      onEscapeKeyDown: m,
      onPointerDownOutside: v,
      //
      // PopperContent props
      side: y,
      sideOffset: p,
      align: b,
      alignOffset: h,
      arrowPadding: S,
      collisionBoundary: C,
      collisionPadding: M,
      sticky: N,
      hideWhenDetached: _,
      avoidCollisions: R,
      //
      ...U
    } = i, L = kl(ha, c), [B, J] = x.useState(null), [Y, q] = x.useState(null), V = et(u, J), [ne, ue] = x.useState(null), [fe, oe] = x.useState(
      null
    ), ge = Mc(c), [ve, F] = x.useState(!1), G = x.useRef(!1), $ = x.useRef(!1), P = x.useRef(!1);
    x.useEffect(() => {
      if (B) return oC(B);
    }, [B]), cd();
    const re = x.useCallback(
      (ee) => {
        const [W, ...ae] = ge().map((Ue) => Ue.ref.current), [ye] = ae.slice(-1), Ne = document.activeElement;
        for (const Ue of ee)
          if (Ue === Ne || (Ue?.scrollIntoView({ block: "nearest" }), Ue === W && Y && (Y.scrollTop = 0), Ue === ye && Y && (Y.scrollTop = Y.scrollHeight), Ue?.focus(), document.activeElement !== Ne)) return;
      },
      [ge, Y]
    ), X = x.useCallback(
      () => re([ne, B]),
      [re, ne, B]
    );
    x.useEffect(() => {
      ve && X();
    }, [ve, X]);
    const { onOpenChange: we, triggerPointerDownPosRef: De } = L;
    x.useEffect(() => {
      if (B) {
        let ee = { x: 0, y: 0 };
        const W = /* @__PURE__ */ ze((ye) => {
          ee = {
            x: Math.abs(Math.round(ye.pageX) - (De.current?.x ?? 0)),
            y: Math.abs(Math.round(ye.pageY) - (De.current?.y ?? 0))
          };
        }, "handlePointerMove"), ae = /* @__PURE__ */ ze((ye) => {
          ee.x <= 10 && ee.y <= 10 ? ye.preventDefault() : ye.composedPath().includes(B) || we(!1), document.removeEventListener("pointermove", W), De.current = null;
        }, "handlePointerUp");
        return De.current !== null && (document.addEventListener("pointermove", W), document.addEventListener("pointerup", ae, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", W), document.removeEventListener("pointerup", ae, { capture: !0 });
        };
      }
    }, [B, we, De]), x.useEffect(() => {
      const ee = /* @__PURE__ */ ze(() => we(!1), "close");
      return window.addEventListener("blur", ee), window.addEventListener("resize", ee), () => {
        window.removeEventListener("blur", ee), window.removeEventListener("resize", ee);
      };
    }, [we]);
    const [Ze, O] = bd((ee) => {
      const W = ge().filter((Ne) => !Ne.disabled), ae = W.find((Ne) => Ne.ref.current === document.activeElement), ye = xd(W, ee, ae);
      ye && setTimeout(() => ye.ref.current?.focus());
    }), Q = x.useCallback(
      (ee, W, ae) => {
        const ye = !$.current;
        ye && ($.current = !0);
        const Ne = !G.current && !ae;
        L.value !== void 0 && L.value === W || Ne ? (ue(ee), Ne && (G.current = !0)) : ye && ue(ee);
      },
      [L.value]
    ), I = x.useCallback(() => B?.focus(), [B]), le = x.useCallback(
      (ee, W, ae) => {
        if (!ee) return;
        const ye = !P.current;
        ye && (P.current = !0);
        const Ne = !G.current && !ae;
        (L.value !== void 0 && L.value === W || Ne || ye) && oe(ee);
      },
      [L.value]
    ), be = f === Lv.Popper ? Bv : c5, me = be === Bv ? {
      side: y,
      sideOffset: p,
      align: b,
      alignOffset: h,
      arrowPadding: S,
      collisionBoundary: C,
      collisionPadding: M,
      sticky: N,
      hideWhenDetached: _,
      avoidCollisions: R
    } : {};
    return /* @__PURE__ */ w.jsx(
      My,
      {
        scope: c,
        content: B,
        viewport: Y,
        onViewportChange: q,
        itemRefCallback: Q,
        selectedItem: ne,
        onItemLeave: I,
        itemTextRefCallback: le,
        focusSelectedItem: X,
        selectedItemText: fe,
        position: f,
        isPositioned: ve,
        searchRef: Ze,
        children: /* @__PURE__ */ w.jsx(Ny, { as: r5, allowPinchZoom: !0, children: /* @__PURE__ */ w.jsx(
          S2,
          {
            asChild: !0,
            trapped: L.open,
            onMountAutoFocus: (ee) => {
              ee.preventDefault();
            },
            onUnmountAutoFocus: We(d, (ee) => {
              L.trigger?.focus({ preventScroll: !0 }), ee.preventDefault();
            }),
            children: /* @__PURE__ */ w.jsx(
              v2,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: m,
                onPointerDownOutside: v,
                onFocusOutside: (ee) => ee.preventDefault(),
                onDismiss: () => L.onOpenChange(!1),
                children: /* @__PURE__ */ w.jsx(
                  be,
                  {
                    role: "listbox",
                    id: L.contentId,
                    "data-state": L.open ? "open" : "closed",
                    dir: L.dir,
                    onContextMenu: (ee) => ee.preventDefault(),
                    ...U,
                    ...me,
                    onPlaced: () => F(!0),
                    ref: V,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...U.style
                    },
                    onKeyDown: We(U.onKeyDown, (ee) => {
                      const W = ee.ctrlKey || ee.altKey || ee.metaKey;
                      if (ee.key === "Tab" && ee.preventDefault(), !W && ee.key.length === 1 && O(ee.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(ee.key)) {
                        let ye = ge().filter((Ne) => !Ne.disabled).map((Ne) => Ne.ref.current);
                        if (["ArrowUp", "End"].includes(ee.key) && (ye = ye.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(ee.key)) {
                          const Ne = ee.target, Ue = ye.indexOf(Ne);
                          ye = ye.slice(Ue + 1);
                        }
                        setTimeout(() => re(ye)), ee.preventDefault();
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
), c5 = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ ze(function(i, u) {
  const { __scopeSelect: c, onPlaced: f, ...d } = i, m = kl(ha, c), v = pa(ha, c), [y, p] = x.useState(null), [b, h] = x.useState(null), S = et(u, h), C = Mc(c), M = x.useRef(!1), N = x.useRef(!0), { viewport: _, selectedItem: R, selectedItemText: U, focusSelectedItem: L } = v, B = x.useCallback(() => {
    if (m.trigger && m.valueNode && y && b && _ && R && U) {
      const V = m.trigger.getBoundingClientRect(), ne = b.getBoundingClientRect(), ue = m.valueNode.getBoundingClientRect(), fe = U.getBoundingClientRect();
      if (m.dir !== GC.RTL) {
        const ae = fe.left - ne.left, ye = ue.left - ae, Ne = V.left - ye, Ue = V.width + Ne, At = Math.max(Ue, ne.width), Fe = window.innerWidth - dn, Le = jf(ye, [
          dn,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(dn, Fe - At)
        ]);
        y.style.minWidth = Ue + "px", y.style.left = Le + "px";
      } else {
        const ae = ne.right - fe.right, ye = window.innerWidth - ue.right - ae, Ne = window.innerWidth - V.right - ye, Ue = V.width + Ne, At = Math.max(Ue, ne.width), Fe = window.innerWidth - dn, Le = jf(ye, [
          dn,
          Math.max(dn, Fe - At)
        ]);
        y.style.minWidth = Ue + "px", y.style.right = Le + "px";
      }
      const oe = C(), ge = window.innerHeight - dn * 2, ve = _.scrollHeight, F = window.getComputedStyle(b), G = parseInt(F.borderTopWidth, 10), $ = parseInt(F.paddingTop, 10), P = parseInt(F.borderBottomWidth, 10), re = parseInt(F.paddingBottom, 10), X = G + $ + ve + re + P, we = Math.min(R.offsetHeight * 5, X), De = window.getComputedStyle(_), Ze = parseInt(De.paddingTop, 10), O = parseInt(De.paddingBottom, 10), Q = V.top + V.height / 2 - dn, I = ge - Q, le = R.offsetHeight / 2, be = R.offsetTop + le, me = G + $ + be, ee = X - me;
      if (me <= Q) {
        const ae = oe.length > 0 && R === oe[oe.length - 1].ref.current;
        y.style.bottom = "0px";
        const ye = b.clientHeight - _.offsetTop - _.offsetHeight, Ne = Math.max(
          I,
          le + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (ae ? O : 0) + ye + P
        ), Ue = me + Ne;
        y.style.height = Ue + "px";
      } else {
        const ae = oe.length > 0 && R === oe[0].ref.current;
        y.style.top = "0px";
        const Ne = Math.max(
          Q,
          G + _.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (ae ? Ze : 0) + le
        ) + ee;
        y.style.height = Ne + "px", _.scrollTop = me - Q + _.offsetTop;
      }
      y.style.margin = `${dn}px 0`, y.style.minHeight = we + "px", y.style.maxHeight = ge + "px", f?.(), requestAnimationFrame(() => M.current = !0);
    }
  }, [
    C,
    m.trigger,
    m.valueNode,
    y,
    b,
    _,
    R,
    U,
    m.dir,
    f
  ]);
  rt(() => B(), [B]);
  const [J, Y] = x.useState();
  rt(() => {
    b && Y(window.getComputedStyle(b).zIndex);
  }, [b]);
  const q = x.useCallback(
    (V) => {
      V && N.current === !0 && (B(), L?.(), N.current = !1);
    },
    [B, L]
  );
  return /* @__PURE__ */ w.jsx(
    u5,
    {
      scope: c,
      contentWrapper: y,
      shouldExpandOnScrollRef: M,
      onScrollButtonChange: q,
      children: /* @__PURE__ */ w.jsx(
        "div",
        {
          ref: p,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: J
          },
          children: /* @__PURE__ */ w.jsx(
            st.div,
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
}, "SelectItemAlignedPosition")), Bv = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ ze(function(i, u) {
  const {
    __scopeSelect: c,
    align: f = "start",
    collisionPadding: d = dn,
    ...m
  } = i, v = pd(c);
  return /* @__PURE__ */ w.jsx(
    GE,
    {
      ...v,
      ...m,
      ref: u,
      align: f,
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
}, "SelectPopperPosition")), [u5, yd] = va(ha, {}), kv = "SelectViewport", s5 = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ ze(function(i, u) {
    const { __scopeSelect: c, nonce: f, ...d } = i, m = pa(kv, c), v = yd(kv, c), y = et(u, m.onViewportChange), p = x.useRef(0);
    return /* @__PURE__ */ w.jsxs(w.Fragment, { children: [
      /* @__PURE__ */ w.jsx(
        "style",
        {
          dangerouslySetInnerHTML: {
            __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"
          },
          nonce: f
        }
      ),
      /* @__PURE__ */ w.jsx(zc.Slot, { scope: c, children: /* @__PURE__ */ w.jsx(
        st.div,
        {
          "data-radix-select-viewport": "",
          role: "presentation",
          ...d,
          ref: y,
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
          onScroll: We(d.onScroll, (b) => {
            const h = b.currentTarget, { contentWrapper: S, shouldExpandOnScrollRef: C } = v;
            if (C?.current && S) {
              const M = Math.abs(p.current - h.scrollTop);
              if (M > 0) {
                const N = window.innerHeight - dn * 2, _ = parseFloat(S.style.minHeight), R = parseFloat(S.style.height), U = Math.max(_, R);
                if (U < N) {
                  const L = U + M, B = Math.min(N, L), J = L - B;
                  S.style.height = B + "px", S.style.bottom === "0px" && (h.scrollTop = J > 0 ? J : 0, S.style.justifyContent = "flex-end");
                }
              }
            }
            p.current = h.scrollTop;
          })
        }
      ) })
    ] });
  }, "SelectViewport")
), f5 = "SelectGroup", [R5, d5] = va(f5), m5 = "SelectLabel", Dy = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ ze(function(i, u) {
    const { __scopeSelect: c, ...f } = i, d = d5(m5, c);
    return /* @__PURE__ */ w.jsx(st.div, { id: d.id, ...f, ref: u });
  }, "SelectLabel")
), Zf = "SelectItem", [h5, jy] = va(Zf), Uy = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ ze(function(i, u) {
    const {
      __scopeSelect: c,
      value: f,
      disabled: d = !1,
      textValue: m,
      ...v
    } = i, y = kl(Zf, c), p = pa(Zf, c), b = y.value === f, [h, S] = x.useState(m ?? ""), [C, M] = x.useState(!1), N = Rn(
      (B) => p.itemRefCallback?.(B, f, d)
    ), _ = et(u, N), R = sd(), U = x.useRef("touch");
    function L(B) {
      y.hasConsumerStoppedPropagationRef.current = B.isPropagationStopped(), y.onUserSelect(f), y.onOpenChange(!1);
    }
    return ze(L, "handleSelect"), /* @__PURE__ */ w.jsx(
      h5,
      {
        scope: c,
        value: f,
        disabled: d,
        textId: R,
        isSelected: b,
        onItemTextChange: x.useCallback((B) => {
          S((J) => J || (B?.textContent ?? "").trim());
        }, []),
        children: /* @__PURE__ */ w.jsx(
          zc.ItemSlot,
          {
            scope: c,
            value: f,
            disabled: d,
            textValue: h,
            children: /* @__PURE__ */ w.jsx(
              st.div,
              {
                role: "option",
                "aria-labelledby": R,
                "data-highlighted": C ? "" : void 0,
                "aria-selected": b && C,
                "data-state": b ? "checked" : "unchecked",
                "aria-disabled": d || void 0,
                "data-disabled": d ? "" : void 0,
                tabIndex: d ? void 0 : -1,
                ...v,
                ref: _,
                onFocus: We(v.onFocus, () => M(!0)),
                onBlur: We(v.onBlur, () => M(!1)),
                onClick: We(v.onClick, (B) => {
                  d || U.current !== "mouse" && L(B);
                }),
                onPointerUp: We(v.onPointerUp, (B) => {
                  d || U.current === "mouse" && L(B);
                }),
                onPointerDown: We(v.onPointerDown, (B) => {
                  U.current = B.pointerType;
                }),
                onPointerMove: We(v.onPointerMove, (B) => {
                  U.current = B.pointerType, d ? p.onItemLeave?.() : U.current === "mouse" && B.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: We(v.onPointerLeave, (B) => {
                  B.currentTarget === document.activeElement && p.onItemLeave?.();
                }),
                onKeyDown: We(v.onKeyDown, (B) => {
                  d || B.target !== B.currentTarget || p.searchRef?.current !== "" && B.key === " " || (QC.includes(B.key) && L(B), B.key === " " && B.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }, "SelectItem")
), fc = "SelectItemText", g5 = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ ze(function(i, u) {
    const { __scopeSelect: c, className: f, style: d, ...m } = i, v = kl(fc, c), y = pa(fc, c), p = jy(fc, c), b = PC(fc, c), [h, S] = x.useState(null), C = Rn(
      (L) => y.itemTextRefCallback?.(L, p.value, p.disabled)
    ), M = et(
      u,
      S,
      p.onItemTextChange,
      C
    ), N = h?.textContent, _ = x.useMemo(
      () => /* @__PURE__ */ w.jsx("option", { value: p.value, disabled: p.disabled, children: N }, p.value),
      [p.disabled, p.value, N]
    ), { onNativeOptionAdd: R, onNativeOptionRemove: U } = b;
    return rt(() => (R(_), () => U(_)), [R, U, _]), /* @__PURE__ */ w.jsxs(w.Fragment, { children: [
      /* @__PURE__ */ w.jsx(st.span, { id: p.textId, ...m, ref: M }),
      p.isSelected && v.valueNode && !v.valueNodeHasChildren && !_r(v.value) ? Er.createPortal(m.children, v.valueNode) : null
    ] });
  }, "SelectItemText")
), v5 = "SelectItemIndicator", p5 = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ze(function(i, u) {
    const { __scopeSelect: c, ...f } = i;
    return jy(v5, c).isSelected ? /* @__PURE__ */ w.jsx(st.span, { "aria-hidden": !0, ...f, ref: u }) : null;
  }, "SelectItemIndicator")
), Vv = "SelectScrollUpButton", Hy = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ ze(function(i, u) {
  const c = pa(Vv, i.__scopeSelect), f = yd(Vv, i.__scopeSelect), [d, m] = x.useState(!1), v = et(u, f.onScrollButtonChange);
  return rt(() => {
    if (c.viewport && c.isPositioned) {
      let y = function() {
        const b = p.scrollTop > 0;
        m(b);
      };
      ze(y, "handleScroll");
      const p = c.viewport;
      return y(), p.addEventListener("scroll", y), () => p.removeEventListener("scroll", y);
    }
  }, [c.viewport, c.isPositioned]), d ? /* @__PURE__ */ w.jsx(
    By,
    {
      ...i,
      ref: v,
      onAutoScroll: () => {
        const { viewport: y, selectedItem: p } = c;
        y && p && (y.scrollTop = y.scrollTop - p.offsetHeight);
      }
    }
  ) : null;
}, "SelectScrollUpButton")), Yv = "SelectScrollDownButton", Ly = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ ze(function(i, u) {
  const c = pa(Yv, i.__scopeSelect), f = yd(Yv, i.__scopeSelect), [d, m] = x.useState(!1), v = et(u, f.onScrollButtonChange);
  return rt(() => {
    if (c.viewport && c.isPositioned) {
      let y = function() {
        const b = p.scrollHeight - p.clientHeight, h = Math.ceil(p.scrollTop) < b;
        m(h);
      };
      ze(y, "handleScroll");
      const p = c.viewport;
      return y(), p.addEventListener("scroll", y), () => p.removeEventListener("scroll", y);
    }
  }, [c.viewport, c.isPositioned]), d ? /* @__PURE__ */ w.jsx(
    By,
    {
      ...i,
      ref: v,
      onAutoScroll: () => {
        const { viewport: y, selectedItem: p } = c;
        y && p && (y.scrollTop = y.scrollTop + p.offsetHeight);
      }
    }
  ) : null;
}, "SelectScrollDownButton")), By = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ ze(function(i, u) {
  const { __scopeSelect: c, onAutoScroll: f, ...d } = i, m = pa("SelectScrollButton", c), v = x.useRef(null), y = Mc(c), p = x.useCallback(() => {
    v.current !== null && (window.clearInterval(v.current), v.current = null);
  }, []);
  return x.useEffect(() => () => p(), [p]), rt(() => {
    y().find((h) => h.ref.current === document.activeElement)?.ref.current?.scrollIntoView({ block: "nearest" });
  }, [y]), /* @__PURE__ */ w.jsx(
    st.div,
    {
      "aria-hidden": !0,
      ...d,
      ref: u,
      style: { flexShrink: 0, ...d.style },
      onPointerDown: We(d.onPointerDown, () => {
        v.current === null && (v.current = window.setInterval(f, 50));
      }),
      onPointerMove: We(d.onPointerMove, () => {
        m.onItemLeave?.(), v.current === null && (v.current = window.setInterval(f, 50));
      }),
      onPointerLeave: We(d.onPointerLeave, () => {
        p();
      })
    }
  );
}, "SelectScrollButtonImpl")), ky = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ze(function(i, u) {
    const { __scopeSelect: c, ...f } = i;
    return /* @__PURE__ */ w.jsx(st.div, { "aria-hidden": !0, ...f, ref: u });
  }, "SelectSeparator")
), y5 = "SelectBubbleInput", b5 = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ze(function({ __scopeSelect: i, ...u }, c) {
    const f = kl(y5, i), { value: d, onValueChange: m, required: v, disabled: y, name: p, autoComplete: b, form: h, userSelection: S } = f, { nativeOptions: C, nativeSelectKey: M } = f, N = x.useRef(null), _ = et(c, N), R = d ?? "", U = x.useRef(R), L = x.useRef(S), B = x.useRef(!1), J = Array.from(C).some(
      (Y) => (Y.props.value ?? "") === ""
    );
    return x.useEffect(() => {
      const Y = N.current;
      if (!Y) return;
      const q = window.HTMLSelectElement.prototype, ne = Object.getOwnPropertyDescriptor(
        q,
        "value"
      ).set, ue = S !== null && S !== L.current;
      L.current = S;
      const fe = U.current !== R;
      U.current = R;
      const oe = ue && fe;
      if (ue && !fe && S.value !== R && !S.hasConsumerStoppedPropagation && ne) {
        B.current = !0;
        try {
          ne.call(Y, S.value), Y.dispatchEvent(new Event("change", { bubbles: !0 }));
        } finally {
          B.current = !1, ne.call(Y, R);
        }
        return;
      }
      const ge = oe && !S.hasConsumerStoppedPropagation;
      if (fe && ne) {
        const ve = new Event("change", { bubbles: ge });
        ne.call(Y, R), Y.dispatchEvent(ve);
      }
    }, [R, S]), /* @__PURE__ */ w.jsxs(
      st.select,
      {
        "aria-hidden": !0,
        required: v,
        tabIndex: -1,
        name: p,
        autoComplete: b,
        disabled: y,
        form: h,
        onChange: (Y) => {
          B.current || m(Y.target.value);
        },
        ...u,
        style: { ...tC, ...u.style },
        ref: _,
        defaultValue: R,
        children: [
          _r(d) && !J ? /* @__PURE__ */ w.jsx("option", { value: "" }) : null,
          Array.from(C)
        ]
      },
      M
    );
  }, "SelectBubbleInput")
);
function Vy(a) {
  return typeof a == "function";
}
ze(Vy, "isFunction");
function _r(a) {
  return a === "" || a === void 0;
}
ze(_r, "shouldShowPlaceholder");
function bd(a) {
  const i = Rn(a), u = x.useRef(""), c = x.useRef(0), f = x.useCallback(
    (m) => {
      const v = u.current + m;
      i(v);
      function y(p) {
        u.current = p, window.clearTimeout(c.current), p !== "" && (c.current = window.setTimeout(() => y(""), 1e3));
      }
      ze(y, "updateSearch"), y(v);
    },
    [i]
  ), d = x.useCallback(() => {
    u.current = "", window.clearTimeout(c.current);
  }, []);
  return x.useEffect(() => () => window.clearTimeout(c.current), []), [u, f, d];
}
ze(bd, "useTypeaheadSearch");
function xd(a, i, u) {
  const f = i.length > 1 && Array.from(i).every((p) => p === i[0]) ? i[0] : i, d = u ? a.indexOf(u) : -1;
  let m = Yy(a, Math.max(d, 0));
  f.length === 1 && (m = m.filter((p) => p !== u));
  const y = m.find(
    (p) => p.textValue.toLowerCase().startsWith(f.toLowerCase())
  );
  return y !== u ? y : void 0;
}
ze(xd, "findNextItem");
function Yy(a, i) {
  return a.map((u, c) => a[(i + c) % a.length]);
}
ze(Yy, "wrapArray");
const qv = IC, Gv = WC, Kf = x.forwardRef(({ className: a, children: i, ...u }, c) => /* @__PURE__ */ w.jsxs(
  Ry,
  {
    ref: c,
    className: mn(
      "flex h-9 w-full items-center justify-between rounded-md border border-slate-700 bg-slate-900/90 px-3 py-2 text-sm text-foreground shadow-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-sky-500 disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1",
      a
    ),
    ...u,
    children: [
      i,
      /* @__PURE__ */ w.jsx(e5, { asChild: !0, children: /* @__PURE__ */ w.jsx(Ff, { className: "h-4 w-4 opacity-50 ml-2 shrink-0" }) })
    ]
  }
));
Kf.displayName = Ry.displayName;
const qy = x.forwardRef(({ className: a, ...i }, u) => /* @__PURE__ */ w.jsx(
  Hy,
  {
    ref: u,
    className: mn(
      "flex cursor-default items-center justify-center py-1 text-muted-foreground",
      a
    ),
    ...i,
    children: /* @__PURE__ */ w.jsx(gw, { className: "h-4 w-4" })
  }
));
qy.displayName = Hy.displayName;
const Gy = x.forwardRef(({ className: a, ...i }, u) => /* @__PURE__ */ w.jsx(
  Ly,
  {
    ref: u,
    className: mn(
      "flex cursor-default items-center justify-center py-1 text-muted-foreground",
      a
    ),
    ...i,
    children: /* @__PURE__ */ w.jsx(Ff, { className: "h-4 w-4" })
  }
));
Gy.displayName = Ly.displayName;
const Jf = x.forwardRef(({ className: a, children: i, position: u = "popper", ...c }, f) => {
  const d = Wx();
  return /* @__PURE__ */ w.jsx(a5, { container: d, children: /* @__PURE__ */ w.jsxs(
    zy,
    {
      ref: f,
      className: mn(
        "relative z-50 max-h-96 min-w-[8rem] overflow-hidden rounded-md border border-slate-700 bg-slate-900 text-foreground shadow-xl data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        u === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
        a
      ),
      position: u,
      ...c,
      children: [
        /* @__PURE__ */ w.jsx(qy, {}),
        /* @__PURE__ */ w.jsx(
          s5,
          {
            className: mn(
              "p-1",
              u === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"
            ),
            children: i
          }
        ),
        /* @__PURE__ */ w.jsx(Gy, {})
      ]
    }
  ) });
});
Jf.displayName = zy.displayName;
const x5 = x.forwardRef(({ className: a, ...i }, u) => /* @__PURE__ */ w.jsx(
  Dy,
  {
    ref: u,
    className: mn("px-2 py-1.5 text-xs font-semibold text-muted-foreground", a),
    ...i
  }
));
x5.displayName = Dy.displayName;
const Pf = x.forwardRef(({ className: a, children: i, ...u }, c) => /* @__PURE__ */ w.jsxs(
  Uy,
  {
    ref: c,
    className: mn(
      "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none focus:bg-slate-800 focus:text-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      a
    ),
    ...u,
    children: [
      /* @__PURE__ */ w.jsx("span", { className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ w.jsx(p5, { children: /* @__PURE__ */ w.jsx(dw, { className: "h-4 w-4 text-sky-400" }) }) }),
      /* @__PURE__ */ w.jsx(g5, { children: i })
    ]
  }
));
Pf.displayName = Uy.displayName;
const w5 = x.forwardRef(({ className: a, ...i }, u) => /* @__PURE__ */ w.jsx(
  ky,
  {
    ref: u,
    className: mn("-mx-1 my-1 h-px bg-slate-800", a),
    ...i
  }
));
w5.displayName = ky.displayName;
const Xy = ({
  currentBrand: a,
  currentVersion: i,
  latestVersion: u,
  availableBrands: c,
  availableVersions: f,
  isOnline: d,
  isFlashing: m,
  progress: v,
  statusMessage: y,
  selectedBrand: p,
  selectedVersion: b,
  isSubmitting: h,
  errorMessage: S,
  onBrandChange: C,
  onVersionChange: M,
  onFlash: N,
  buttonLabel: _,
  compact: R = !1
}) => {
  const U = p.toLowerCase() === a.toLowerCase() && b.toLowerCase() === i.toLowerCase(), L = c.length > 0 ? c : [a], B = f.length > 0 ? f : [i];
  return /* @__PURE__ */ w.jsxs("div", { className: "space-y-3 font-sans", children: [
    !R && /* @__PURE__ */ w.jsxs("div", { className: "text-xs font-semibold text-slate-400 flex items-center gap-1.5 mb-1", children: [
      /* @__PURE__ */ w.jsx(Ec, { className: "h-3.5 w-3.5 text-sky-400" }),
      /* @__PURE__ */ w.jsx("span", { children: "Firmware Lifecycle & Differential Flashing" })
    ] }),
    /* @__PURE__ */ w.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5", children: [
      /* @__PURE__ */ w.jsxs("div", { children: [
        /* @__PURE__ */ w.jsx("label", { className: "text-[11px] font-medium text-muted-foreground mb-1 block", children: "HVAC Protocol Engine" }),
        /* @__PURE__ */ w.jsxs(
          qv,
          {
            value: p,
            disabled: m || h,
            onValueChange: C,
            children: [
              /* @__PURE__ */ w.jsx(Kf, { children: /* @__PURE__ */ w.jsx(Gv, { placeholder: "Select HVAC brand" }) }),
              /* @__PURE__ */ w.jsx(Jf, { children: L.map((J) => /* @__PURE__ */ w.jsx(Pf, { value: J, children: Gw(J) }, J)) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ w.jsxs("div", { children: [
        /* @__PURE__ */ w.jsx("label", { className: "text-[11px] font-medium text-muted-foreground mb-1 block", children: "Target Release" }),
        /* @__PURE__ */ w.jsxs(
          qv,
          {
            value: b,
            disabled: m || h,
            onValueChange: M,
            children: [
              /* @__PURE__ */ w.jsx(Kf, { children: /* @__PURE__ */ w.jsx(Gv, { placeholder: "Select release" }) }),
              /* @__PURE__ */ w.jsx(Jf, { children: B.map((J) => /* @__PURE__ */ w.jsxs(Pf, { value: J, children: [
                J,
                " ",
                J === u ? "(Latest)" : ""
              ] }, J)) })
            ]
          }
        )
      ] })
    ] }),
    m ? /* @__PURE__ */ w.jsxs("div", { className: "rounded-lg bg-slate-950/80 border border-sky-500/30 p-3 space-y-2", children: [
      /* @__PURE__ */ w.jsxs("div", { className: "flex items-center justify-between text-xs font-medium text-sky-300", children: [
        /* @__PURE__ */ w.jsxs("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ w.jsx("span", { className: "h-2 w-2 rounded-full bg-sky-400 animate-ping" }),
          y || `Flashing target partition (${v}%)...`
        ] }),
        /* @__PURE__ */ w.jsxs("span", { className: "font-mono", children: [
          v,
          "%"
        ] })
      ] }),
      /* @__PURE__ */ w.jsx(Np, { value: v })
    ] }) : /* @__PURE__ */ w.jsxs(
      ed,
      {
        variant: "flash",
        size: "default",
        className: "w-full flex items-center justify-center gap-2",
        disabled: !d || U || h,
        onClick: N,
        children: [
          /* @__PURE__ */ w.jsx(Sw, { className: "h-4 w-4" }),
          d ? U ? "Target Protocol Engine Already Active" : _ || "Flash Engine via LAN (Port 3232)" : "Device Offline (Port 3232 Unreachable)"
        ]
      }
    ),
    S && /* @__PURE__ */ w.jsxs("div", { className: "rounded-md border border-rose-500/30 bg-rose-500/10 p-2.5 text-xs text-rose-300 flex items-center gap-2", children: [
      /* @__PURE__ */ w.jsx(pw, { className: "h-4 w-4 shrink-0 text-rose-400" }),
      /* @__PURE__ */ w.jsx("span", { children: S })
    ] })
  ] });
}, S5 = ({
  node: a,
  isExpanded: i,
  selectedBrand: u,
  selectedVersion: c,
  isSubmitting: f,
  errorMessage: d,
  onToggle: m,
  onBrandChange: v,
  onVersionChange: y,
  onFlash: p
}) => {
  const b = a.is_online !== !1, h = a.diagnostics || {}, S = Object.values(h), C = S.find((R) => R.entity_id.includes("wifi_signal")), M = S.find((R) => R.entity_id.includes("uptime")), N = S.find(
    (R) => R.entity_id.includes("outdoor_temperature")
  ), _ = S.find(
    (R) => R.entity_id.includes("compressor_frequency")
  );
  return /* @__PURE__ */ w.jsxs("div", { className: "rounded-xl border border-slate-800 bg-slate-900/90 shadow-sm transition-all overflow-hidden mb-3", children: [
    /* @__PURE__ */ w.jsxs(
      "div",
      {
        onClick: () => m(a.node_id),
        className: "flex flex-col sm:flex-row sm:items-center justify-between p-4 cursor-pointer hover:bg-slate-800/40 transition-colors gap-3 select-none",
        children: [
          /* @__PURE__ */ w.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ w.jsx(
              Ff,
              {
                className: `h-4 w-4 text-muted-foreground transition-transform duration-200 shrink-0 ${i ? "rotate-180" : ""}`
              }
            ),
            /* @__PURE__ */ w.jsxs("div", { children: [
              /* @__PURE__ */ w.jsx("div", { className: "text-sm font-semibold text-foreground flex items-center gap-2", children: /* @__PURE__ */ w.jsxs("span", { children: [
                a.name || "OpenHVAC",
                " — ",
                a.mac_suffix
              ] }) }),
              /* @__PURE__ */ w.jsxs("div", { className: "flex flex-wrap items-center gap-2 text-xs text-muted-foreground mt-0.5", children: [
                /* @__PURE__ */ w.jsxs("span", { className: "font-mono text-[11px] text-slate-400", children: [
                  "SN: ",
                  a.serial_number
                ] }),
                /* @__PURE__ */ w.jsx("span", { children: "•" }),
                /* @__PURE__ */ w.jsx("span", { children: a.area || "Unassigned Area" }),
                /* @__PURE__ */ w.jsx("span", { children: "•" }),
                /* @__PURE__ */ w.jsxs("span", { className: b ? "text-slate-400" : "text-rose-400 font-medium", children: [
                  a.host,
                  b ? "" : " (Offline)"
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ w.jsxs("div", { className: "flex flex-wrap items-center gap-1.5 sm:self-center self-start", children: [
            a.ota_in_progress && /* @__PURE__ */ w.jsxs(In, { variant: "flashing", children: [
              "Flashing ",
              a.ota_progress,
              "%"
            ] }),
            /* @__PURE__ */ w.jsxs(In, { variant: b ? "online" : "offline", children: [
              "● ",
              b ? "Online" : "Offline"
            ] }),
            /* @__PURE__ */ w.jsx(In, { variant: "brand", children: a.brand.toUpperCase() }),
            /* @__PURE__ */ w.jsxs(In, { variant: "slot", children: [
              "Slot: ",
              a.active_slot
            ] }),
            /* @__PURE__ */ w.jsxs(In, { variant: "version", children: [
              "v",
              a.installed_version
            ] })
          ] })
        ]
      }
    ),
    i && /* @__PURE__ */ w.jsxs("div", { className: "p-4 pt-3 border-t border-slate-800/80 bg-slate-950/60 space-y-5 animate-in fade-in-50 duration-150", children: [
      /* @__PURE__ */ w.jsxs("div", { children: [
        /* @__PURE__ */ w.jsxs("div", { className: "text-xs font-semibold text-slate-400 flex items-center gap-1.5 mb-2.5", children: [
          /* @__PURE__ */ w.jsx(Jv, { className: "h-3.5 w-3.5 text-sky-400" }),
          /* @__PURE__ */ w.jsx("span", { children: "Hardware & Network Diagnostics" })
        ] }),
        /* @__PURE__ */ w.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 text-xs", children: [
          /* @__PURE__ */ w.jsxs("div", { className: "rounded-lg bg-slate-900/90 border border-slate-800/80 p-2.5", children: [
            /* @__PURE__ */ w.jsx("span", { className: "text-muted-foreground text-[11px] block", children: "LAN Socket" }),
            /* @__PURE__ */ w.jsxs("span", { className: "font-mono text-sky-400 font-medium text-xs mt-0.5 block", children: [
              a.host,
              ":",
              a.ota_port
            ] })
          ] }),
          /* @__PURE__ */ w.jsxs("div", { className: "rounded-lg bg-slate-900/90 border border-slate-800/80 p-2.5", children: [
            /* @__PURE__ */ w.jsx("span", { className: "text-muted-foreground text-[11px] block", children: "Hardware MAC" }),
            /* @__PURE__ */ w.jsx("span", { className: "font-mono text-slate-300 font-medium text-xs mt-0.5 block", children: a.mac })
          ] }),
          /* @__PURE__ */ w.jsxs("div", { className: "rounded-lg bg-slate-900/90 border border-slate-800/80 p-2.5", children: [
            /* @__PURE__ */ w.jsx("span", { className: "text-muted-foreground text-[11px] block", children: "Board Revision" }),
            /* @__PURE__ */ w.jsx("span", { className: "text-slate-300 font-medium text-xs mt-0.5 block", children: a.board_rev })
          ] }),
          /* @__PURE__ */ w.jsxs("div", { className: "rounded-lg bg-slate-900/90 border border-slate-800/80 p-2.5", children: [
            /* @__PURE__ */ w.jsx("span", { className: "text-muted-foreground text-[11px] block", children: "Active Partition" }),
            /* @__PURE__ */ w.jsx("span", { className: "font-mono text-sky-400 font-medium text-xs mt-0.5 block", children: a.active_slot })
          ] }),
          /* @__PURE__ */ w.jsxs("div", { className: "rounded-lg bg-slate-900/90 border border-slate-800/80 p-2.5", children: [
            /* @__PURE__ */ w.jsx("span", { className: "text-muted-foreground text-[11px] block", children: "Factory Partition" }),
            /* @__PURE__ */ w.jsx("span", { className: "font-mono text-emerald-400 font-medium text-xs mt-0.5 block", children: "0xf000 (Protected)" })
          ] }),
          /* @__PURE__ */ w.jsxs("div", { className: "rounded-lg bg-slate-900/90 border border-slate-800/80 p-2.5", children: [
            /* @__PURE__ */ w.jsx("span", { className: "text-muted-foreground text-[11px] block", children: "Integrity Status" }),
            /* @__PURE__ */ w.jsxs("span", { className: "text-emerald-400 font-medium text-xs mt-0.5 flex items-center gap-1", children: [
              /* @__PURE__ */ w.jsx(Pv, { className: "h-3 w-3" }),
              " CRC-32 Validated"
            ] })
          ] }),
          C && /* @__PURE__ */ w.jsxs("div", { className: "rounded-lg bg-slate-900/90 border border-slate-800/80 p-2.5", children: [
            /* @__PURE__ */ w.jsxs("span", { className: "text-muted-foreground text-[11px] flex items-center gap-1", children: [
              /* @__PURE__ */ w.jsx(Lw, { className: "h-3 w-3" }),
              " WiFi RSSI"
            ] }),
            /* @__PURE__ */ w.jsxs("span", { className: "font-mono text-slate-300 font-medium text-xs mt-0.5 block", children: [
              C.state,
              " ",
              C.unit || "dBm"
            ] })
          ] }),
          M && /* @__PURE__ */ w.jsxs("div", { className: "rounded-lg bg-slate-900/90 border border-slate-800/80 p-2.5", children: [
            /* @__PURE__ */ w.jsxs("span", { className: "text-muted-foreground text-[11px] flex items-center gap-1", children: [
              /* @__PURE__ */ w.jsx(xw, { className: "h-3 w-3" }),
              " System Uptime"
            ] }),
            /* @__PURE__ */ w.jsx("span", { className: "text-slate-300 font-medium text-xs mt-0.5 block", children: qw(M.state) })
          ] }),
          N && /* @__PURE__ */ w.jsxs("div", { className: "rounded-lg bg-slate-900/90 border border-slate-800/80 p-2.5", children: [
            /* @__PURE__ */ w.jsxs("span", { className: "text-muted-foreground text-[11px] flex items-center gap-1", children: [
              /* @__PURE__ */ w.jsx(Uw, { className: "h-3 w-3" }),
              " Outdoor Temp"
            ] }),
            /* @__PURE__ */ w.jsxs("span", { className: "text-slate-300 font-medium text-xs mt-0.5 block", children: [
              N.state,
              " ",
              N.unit || "°C"
            ] })
          ] }),
          _ && /* @__PURE__ */ w.jsxs("div", { className: "rounded-lg bg-slate-900/90 border border-slate-800/80 p-2.5", children: [
            /* @__PURE__ */ w.jsxs("span", { className: "text-muted-foreground text-[11px] flex items-center gap-1", children: [
              /* @__PURE__ */ w.jsx(_w, { className: "h-3 w-3" }),
              " Compressor"
            ] }),
            /* @__PURE__ */ w.jsxs("span", { className: "text-slate-300 font-medium text-xs mt-0.5 block", children: [
              _.state,
              " ",
              _.unit || "Hz"
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ w.jsx("div", { className: "pt-2 border-t border-slate-800/60", children: /* @__PURE__ */ w.jsx(
        Xy,
        {
          id: a.node_id,
          currentBrand: a.brand,
          currentVersion: a.installed_version,
          latestVersion: a.latest_version,
          availableBrands: a.available_brands || [a.brand],
          availableVersions: a.available_versions || [a.installed_version],
          isOnline: b,
          isFlashing: a.ota_in_progress,
          progress: a.ota_progress,
          statusMessage: a.status_message,
          selectedBrand: u,
          selectedVersion: c,
          isSubmitting: f,
          errorMessage: d,
          onBrandChange: (R) => v(a.node_id, R),
          onVersionChange: (R) => y(a.node_id, R),
          onFlash: () => p(a)
        }
      ) })
    ] })
  ] });
}, E5 = () => {
  const {
    hass: a,
    fleetNodes: i,
    unmanagedCandidates: u,
    isLoading: c,
    isRefreshing: f,
    expandedNodes: d,
    selectedBrands: m,
    selectedVersions: v,
    submitting: y,
    errors: p,
    subscribeFleet: b,
    refreshFleet: h,
    probeNode: S,
    toggleAccordion: C,
    setSelectedBrand: M,
    setSelectedVersion: N,
    flashNode: _
  } = On(), R = x.useRef(null);
  return x.useEffect(() => {
    let U;
    b().then((B) => {
      U = B;
    }), S();
    const L = window.setInterval(() => {
      S();
    }, 8e3);
    return () => {
      U && U(), window.clearInterval(L);
    };
  }, [b, S]), x.useEffect(() => {
    if (R.current) {
      R.current.innerHTML = "";
      const U = document.createElement("ha-menu-button");
      a && (U.hass = a), R.current.appendChild(U);
    }
  }, [a]), /* @__PURE__ */ w.jsxs("div", { className: "min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans", children: [
    /* @__PURE__ */ w.jsxs("header", { className: "sticky top-0 z-30 flex items-center justify-between border-b border-slate-800/80 bg-slate-900/90 backdrop-blur-md px-5 py-3.5", children: [
      /* @__PURE__ */ w.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ w.jsx("div", { ref: R, className: "flex items-center md:hidden" }),
        /* @__PURE__ */ w.jsx("div", { className: "h-9 w-9 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0", children: /* @__PURE__ */ w.jsx(Ec, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ w.jsxs("div", { children: [
          /* @__PURE__ */ w.jsxs("h1", { className: "text-base font-bold text-white tracking-tight flex items-center gap-2", children: [
            "LinkerLabs OpenHVAC",
            /* @__PURE__ */ w.jsx("span", { className: "text-[11px] font-mono font-medium px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30", children: "PRO" })
          ] }),
          /* @__PURE__ */ w.jsx("p", { className: "text-xs text-muted-foreground", children: "Commercial Smart HVAC Protocol & Firmware Supervisor" })
        ] })
      ] }),
      /* @__PURE__ */ w.jsxs(
        ed,
        {
          variant: "outline",
          size: "sm",
          disabled: f,
          onClick: () => h(),
          className: "flex items-center gap-2 text-xs border-slate-700 bg-slate-800/80 hover:bg-slate-700 hover:text-white",
          children: [
            /* @__PURE__ */ w.jsx(
              Ow,
              {
                className: `h-3.5 w-3.5 text-sky-400 ${f ? "animate-spin" : ""}`
              }
            ),
            /* @__PURE__ */ w.jsx("span", { className: "hidden sm:inline", children: f ? "Checking Fleet..." : "Refresh Fleet" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ w.jsxs("main", { className: "flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6", children: [
      /* @__PURE__ */ w.jsx(Vw, { fleetNodes: i }),
      /* @__PURE__ */ w.jsx(Yw, { candidates: u }),
      i.length === 0 && !c ? /* @__PURE__ */ w.jsxs("div", { className: "rounded-xl border border-dashed border-slate-800 bg-slate-900/40 p-12 text-center my-6 flex flex-col items-center justify-center", children: [
        /* @__PURE__ */ w.jsx("div", { className: "p-3 rounded-full bg-slate-800/60 text-slate-500 mb-3", children: /* @__PURE__ */ w.jsx(Aw, { className: "h-8 w-8" }) }),
        /* @__PURE__ */ w.jsx("h3", { className: "text-sm font-semibold text-slate-200", children: "No OpenHVAC Controllers Found" }),
        /* @__PURE__ */ w.jsx("p", { className: "text-xs text-slate-400 max-w-sm mt-1", children: "Ensure your LinkerLabs OpenHVAC controllers are powered on and connected to the local network with Zeroconf active." })
      ] }) : /* @__PURE__ */ w.jsx("div", { className: "space-y-3", children: i.map((U) => /* @__PURE__ */ w.jsx(
        S5,
        {
          node: U,
          isExpanded: d.has(U.node_id),
          selectedBrand: m[U.node_id] || U.brand,
          selectedVersion: v[U.node_id] || U.latest_version || U.installed_version,
          isSubmitting: y[U.node_id] || !1,
          errorMessage: p[U.node_id],
          onToggle: C,
          onBrandChange: M,
          onVersionChange: N,
          onFlash: _
        },
        U.node_id
      )) })
    ] })
  ] });
}, Qy = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}.container{width:100%}@media(min-width:640px){.container{max-width:640px}}@media(min-width:768px){.container{max-width:768px}}@media(min-width:1024px){.container{max-width:1024px}}@media(min-width:1280px){.container{max-width:1280px}}@media(min-width:1536px){.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.inset-0{inset:0}.left-\\[50\\%\\]{left:50%}.right-2{right:.5rem}.right-4{right:1rem}.top-0{top:0}.top-4{top:1rem}.top-\\[50\\%\\]{top:50%}.z-30{z-index:30}.z-50{z-index:50}.m-0{margin:0}.-mx-1{margin-left:-.25rem;margin-right:-.25rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-6{margin-top:1.5rem;margin-bottom:1.5rem}.mb-1{margin-bottom:.25rem}.mb-2\\.5{margin-bottom:.625rem}.mb-3{margin-bottom:.75rem}.mb-6{margin-bottom:1.5rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-2{margin-top:.5rem}.mt-6{margin-top:1.5rem}.block{display:block}.inline-block{display:inline-block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.h-10{height:2.5rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-\\[var\\(--radix-select-trigger-height\\)\\]{height:var(--radix-select-trigger-height)}.h-full{height:100%}.h-px{height:1px}.max-h-96{max-height:24rem}.min-h-full{min-height:100%}.min-h-screen{min-height:100vh}.w-2{width:.5rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-5{width:1.25rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-full{width:100%}.min-w-\\[8rem\\]{min-width:8rem}.min-w-\\[var\\(--radix-select-trigger-width\\)\\]{min-width:var(--radix-select-trigger-width)}.max-w-6xl{max-width:72rem}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-sm{max-width:24rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.translate-x-\\[-50\\%\\]{--tw-translate-x: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-y-\\[-50\\%\\]{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.transform{transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-default{cursor:default}.cursor-pointer{cursor:pointer}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-4{gap:1rem}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.self-start{align-self:flex-start}.overflow-hidden{overflow:hidden}.whitespace-nowrap{white-space:nowrap}.rounded{border-radius:.25rem}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-sm{border-radius:calc(var(--radius) - 4px)}.rounded-xl{border-radius:.75rem}.border{border-width:1px}.border-b{border-bottom-width:1px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-amber-500\\/30{border-color:#f59e0b4d}.border-border{border-color:hsl(var(--border))}.border-cyan-500\\/30{border-color:#06b6d44d}.border-emerald-500\\/30{border-color:#10b9814d}.border-indigo-500\\/30{border-color:#6366f14d}.border-rose-500\\/30{border-color:#f43f5e4d}.border-sky-500\\/30{border-color:#0ea5e94d}.border-sky-500\\/40{border-color:#0ea5e966}.border-slate-700{--tw-border-opacity: 1;border-color:rgb(51 65 85 / var(--tw-border-opacity, 1))}.border-slate-700\\/50{border-color:#33415580}.border-slate-700\\/60{border-color:#33415599}.border-slate-800{--tw-border-opacity: 1;border-color:rgb(30 41 59 / var(--tw-border-opacity, 1))}.border-slate-800\\/60{border-color:#1e293b99}.border-slate-800\\/80{border-color:#1e293bcc}.border-transparent{border-color:transparent}.bg-amber-400{--tw-bg-opacity: 1;background-color:rgb(251 191 36 / var(--tw-bg-opacity, 1))}.bg-amber-500\\/10{background-color:#f59e0b1a}.bg-amber-500\\/20{background-color:#f59e0b33}.bg-black\\/80{background-color:#000c}.bg-card{background-color:hsl(var(--card))}.bg-cyan-500\\/10{background-color:#06b6d41a}.bg-destructive{background-color:hsl(var(--destructive))}.bg-emerald-400{--tw-bg-opacity: 1;background-color:rgb(52 211 153 / var(--tw-bg-opacity, 1))}.bg-emerald-500\\/10{background-color:#10b9811a}.bg-indigo-500\\/10{background-color:#6366f11a}.bg-primary{background-color:hsl(var(--primary))}.bg-rose-400{--tw-bg-opacity: 1;background-color:rgb(251 113 133 / var(--tw-bg-opacity, 1))}.bg-rose-500\\/10{background-color:#f43f5e1a}.bg-secondary{background-color:hsl(var(--secondary))}.bg-sky-400{--tw-bg-opacity: 1;background-color:rgb(56 189 248 / var(--tw-bg-opacity, 1))}.bg-sky-500{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.bg-sky-500\\/10{background-color:#0ea5e91a}.bg-sky-500\\/15{background-color:#0ea5e926}.bg-sky-500\\/20{background-color:#0ea5e933}.bg-slate-800{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.bg-slate-800\\/60{background-color:#1e293b99}.bg-slate-800\\/80{background-color:#1e293bcc}.bg-slate-900{--tw-bg-opacity: 1;background-color:rgb(15 23 42 / var(--tw-bg-opacity, 1))}.bg-slate-900\\/40{background-color:#0f172a66}.bg-slate-900\\/80{background-color:#0f172acc}.bg-slate-900\\/90{background-color:#0f172ae6}.bg-slate-900\\/95{background-color:#0f172af2}.bg-slate-950{--tw-bg-opacity: 1;background-color:rgb(2 6 23 / var(--tw-bg-opacity, 1))}.bg-slate-950\\/40{background-color:#02061766}.bg-slate-950\\/60{background-color:#02061799}.bg-slate-950\\/80{background-color:#020617cc}.bg-transparent{background-color:transparent}.bg-gradient-to-r{background-image:linear-gradient(to right,var(--tw-gradient-stops))}.from-sky-500{--tw-gradient-from: #0ea5e9 var(--tw-gradient-from-position);--tw-gradient-to: rgb(14 165 233 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.to-blue-600{--tw-gradient-to: #2563eb var(--tw-gradient-to-position)}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1{padding:.25rem}.p-12{padding:3rem}.p-2{padding:.5rem}.p-2\\.5{padding:.625rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-6{padding:1.5rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-4{padding-left:1rem;padding-right:1rem}.px-5{padding-left:1.25rem;padding-right:1.25rem}.px-8{padding-left:2rem;padding-right:2rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-3\\.5{padding-top:.875rem;padding-bottom:.875rem}.pl-2{padding-left:.5rem}.pr-8{padding-right:2rem}.pt-0{padding-top:0}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.text-left{text-align:left}.text-center{text-align:center}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.font-sans{font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}.text-\\[11px\\]{font-size:11px}.text-base{font-size:1rem;line-height:1.5rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xs{font-size:.75rem;line-height:1rem}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.leading-none{line-height:1}.tracking-tight{letter-spacing:-.025em}.tracking-wider{letter-spacing:.05em}.text-amber-200\\/80{color:#fde68acc}.text-amber-300{--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.text-amber-400{--tw-text-opacity: 1;color:rgb(251 191 36 / var(--tw-text-opacity, 1))}.text-card-foreground{color:hsl(var(--card-foreground))}.text-cyan-400{--tw-text-opacity: 1;color:rgb(34 211 238 / var(--tw-text-opacity, 1))}.text-destructive-foreground{color:hsl(var(--destructive-foreground))}.text-emerald-400{--tw-text-opacity: 1;color:rgb(52 211 153 / var(--tw-text-opacity, 1))}.text-foreground{color:hsl(var(--foreground))}.text-indigo-300{--tw-text-opacity: 1;color:rgb(165 180 252 / var(--tw-text-opacity, 1))}.text-muted-foreground{color:hsl(var(--muted-foreground))}.text-primary{color:hsl(var(--primary))}.text-primary-foreground{color:hsl(var(--primary-foreground))}.text-rose-300{--tw-text-opacity: 1;color:rgb(253 164 175 / var(--tw-text-opacity, 1))}.text-rose-400{--tw-text-opacity: 1;color:rgb(251 113 133 / var(--tw-text-opacity, 1))}.text-secondary-foreground{color:hsl(var(--secondary-foreground))}.text-sky-300{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.text-sky-400{--tw-text-opacity: 1;color:rgb(56 189 248 / var(--tw-text-opacity, 1))}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-200{--tw-text-opacity: 1;color:rgb(226 232 240 / var(--tw-text-opacity, 1))}.text-slate-300{--tw-text-opacity: 1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-70{opacity:.7}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[0_0_8px_rgba\\(244\\,63\\,94\\,0\\.6\\)\\]{--tw-shadow: 0 0 8px rgba(244,63,94,.6);--tw-shadow-colored: 0 0 8px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[0_0_8px_rgba\\(251\\,191\\,36\\,0\\.6\\)\\]{--tw-shadow: 0 0 8px rgba(251,191,36,.6);--tw-shadow-colored: 0 0 8px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[0_0_8px_rgba\\(52\\,211\\,153\\,0\\.6\\)\\]{--tw-shadow: 0 0 8px rgba(52,211,153,.6);--tw-shadow-colored: 0 0 8px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-md{--tw-shadow: 0 4px 6px -1px rgb(0 0 0 / .1), 0 2px 4px -2px rgb(0 0 0 / .1);--tw-shadow-colored: 0 4px 6px -1px var(--tw-shadow-color), 0 2px 4px -2px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-xl{--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.ring-offset-background{--tw-ring-offset-color: hsl(var(--background))}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.backdrop-blur-md{--tw-backdrop-blur: blur(12px);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-150{transition-duration:.15s}.duration-200{transition-duration:.2s}.duration-300{transition-duration:.3s}@keyframes enter{0%{opacity:var(--tw-enter-opacity, 1);transform:translate3d(var(--tw-enter-translate-x, 0),var(--tw-enter-translate-y, 0),0) scale3d(var(--tw-enter-scale, 1),var(--tw-enter-scale, 1),var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity, 1);transform:translate3d(var(--tw-exit-translate-x, 0),var(--tw-exit-translate-y, 0),0) scale3d(var(--tw-exit-scale, 1),var(--tw-exit-scale, 1),var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))}}.animate-in{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.fade-in-50{--tw-enter-opacity: .5}.duration-150{animation-duration:.15s}.duration-200{animation-duration:.2s}.duration-300{animation-duration:.3s}:host,:root,.openhvac-scope{--radius: .5rem;--background: 222.2 84% 4.9%;--foreground: 210 40% 98%;--card: 222.2 84% 4.9%;--card-foreground: 210 40% 98%;--popover: 222.2 84% 4.9%;--popover-foreground: 210 40% 98%;--primary: 199 89% 48%;--primary-foreground: 210 40% 98%;--secondary: 217.2 32.6% 17.5%;--secondary-foreground: 210 40% 98%;--muted: 217.2 32.6% 17.5%;--muted-foreground: 215 20.2% 65.1%;--accent: 217.2 32.6% 17.5%;--accent-foreground: 210 40% 98%;--destructive: 0 62.8% 30.6%;--destructive-foreground: 210 40% 98%;--border: 217.2 32.6% 17.5%;--input: 217.2 32.6% 17.5%;--ring: 199 89% 48%;display:block;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,sans-serif;color-scheme:dark}*,*:before,*:after{box-sizing:border-box}::-webkit-scrollbar{width:6px;height:6px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#ffffff26;border-radius:3px}::-webkit-scrollbar-thumb:hover{background:#ffffff4d}.selection\\:bg-sky-500 *::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500 *::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:text-white *::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white *::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:bg-sky-500::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:text-white::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.placeholder\\:text-muted-foreground::-moz-placeholder{color:hsl(var(--muted-foreground))}.placeholder\\:text-muted-foreground::placeholder{color:hsl(var(--muted-foreground))}.hover\\:bg-accent:hover{background-color:hsl(var(--accent))}.hover\\:bg-destructive\\/80:hover{background-color:hsl(var(--destructive) / .8)}.hover\\:bg-destructive\\/90:hover{background-color:hsl(var(--destructive) / .9)}.hover\\:bg-primary\\/80:hover{background-color:hsl(var(--primary) / .8)}.hover\\:bg-primary\\/90:hover{background-color:hsl(var(--primary) / .9)}.hover\\:bg-secondary\\/80:hover{background-color:hsl(var(--secondary) / .8)}.hover\\:bg-slate-700:hover{--tw-bg-opacity: 1;background-color:rgb(51 65 85 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800\\/40:hover{background-color:#1e293b66}.hover\\:from-sky-400:hover{--tw-gradient-from: #38bdf8 var(--tw-gradient-from-position);--tw-gradient-to: rgb(56 189 248 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.hover\\:to-blue-500:hover{--tw-gradient-to: #3b82f6 var(--tw-gradient-to-position)}.hover\\:text-accent-foreground:hover{color:hsl(var(--accent-foreground))}.hover\\:text-white:hover{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:opacity-100:hover{opacity:1}.focus\\:bg-slate-800:focus{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.focus\\:text-foreground:focus{color:hsl(var(--foreground))}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-1:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-ring:focus{--tw-ring-color: hsl(var(--ring))}.focus\\:ring-sky-500:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(14 165 233 / var(--tw-ring-opacity, 1))}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-1:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-color: hsl(var(--ring))}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-50:disabled{opacity:.5}.data-\\[disabled\\]\\:pointer-events-none[data-disabled]{pointer-events:none}.data-\\[side\\=bottom\\]\\:translate-y-1[data-side=bottom]{--tw-translate-y: .25rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.data-\\[side\\=left\\]\\:-translate-x-1[data-side=left]{--tw-translate-x: -.25rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.data-\\[side\\=right\\]\\:translate-x-1[data-side=right]{--tw-translate-x: .25rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.data-\\[side\\=top\\]\\:-translate-y-1[data-side=top]{--tw-translate-y: -.25rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes accordion-up{0%{height:var(--radix-accordion-content-height)}to{height:0}}.data-\\[state\\=closed\\]\\:animate-accordion-up[data-state=closed]{animation:accordion-up .2s ease-out}@keyframes accordion-down{0%{height:0}to{height:var(--radix-accordion-content-height)}}.data-\\[state\\=open\\]\\:animate-accordion-down[data-state=open]{animation:accordion-down .2s ease-out}.data-\\[state\\=open\\]\\:bg-accent[data-state=open]{background-color:hsl(var(--accent))}.data-\\[state\\=open\\]\\:text-muted-foreground[data-state=open]{color:hsl(var(--muted-foreground))}.data-\\[disabled\\]\\:opacity-50[data-disabled]{opacity:.5}.data-\\[state\\=open\\]\\:animate-in[data-state=open]{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.data-\\[state\\=closed\\]\\:animate-out[data-state=closed]{animation-name:exit;animation-duration:.15s;--tw-exit-opacity: initial;--tw-exit-scale: initial;--tw-exit-rotate: initial;--tw-exit-translate-x: initial;--tw-exit-translate-y: initial}.data-\\[state\\=closed\\]\\:fade-out-0[data-state=closed]{--tw-exit-opacity: 0}.data-\\[state\\=open\\]\\:fade-in-0[data-state=open]{--tw-enter-opacity: 0}.data-\\[state\\=closed\\]\\:zoom-out-95[data-state=closed]{--tw-exit-scale: .95}.data-\\[state\\=open\\]\\:zoom-in-95[data-state=open]{--tw-enter-scale: .95}.data-\\[side\\=bottom\\]\\:slide-in-from-top-2[data-side=bottom]{--tw-enter-translate-y: -.5rem}.data-\\[side\\=left\\]\\:slide-in-from-right-2[data-side=left]{--tw-enter-translate-x: .5rem}.data-\\[side\\=right\\]\\:slide-in-from-left-2[data-side=right]{--tw-enter-translate-x: -.5rem}.data-\\[side\\=top\\]\\:slide-in-from-bottom-2[data-side=top]{--tw-enter-translate-y: .5rem}.data-\\[state\\=closed\\]\\:slide-out-to-left-1\\/2[data-state=closed]{--tw-exit-translate-x: -50%}.data-\\[state\\=closed\\]\\:slide-out-to-top-\\[48\\%\\][data-state=closed]{--tw-exit-translate-y: -48%}.data-\\[state\\=open\\]\\:slide-in-from-left-1\\/2[data-state=open]{--tw-enter-translate-x: -50%}.data-\\[state\\=open\\]\\:slide-in-from-top-\\[48\\%\\][data-state=open]{--tw-enter-translate-y: -48%}@media(min-width:640px){.sm\\:inline{display:inline}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:self-center{align-self:center}.sm\\:rounded-xl{border-radius:.75rem}.sm\\:p-6{padding:1.5rem}.sm\\:text-left{text-align:left}}@media(min-width:768px){.md\\:hidden{display:none}.md\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}}.\\[\\&\\>span\\]\\:line-clamp-1>span{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:1}.\\[\\&\\[data-state\\=open\\]\\>svg\\]\\:rotate-180[data-state=open]>svg{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}', C5 = Zv({
  component: E5,
  styles: Qy,
  onHassChange: (a) => On.getState().setHass(a)
}), _5 = ({
  hass: a,
  config: i
}) => {
  const u = On((F) => F.hass), c = On((F) => F.selectedBrands), f = On((F) => F.selectedVersions), d = On((F) => F.submitting), m = On((F) => F.errors), v = On((F) => F.setSelectedBrand), y = On((F) => F.setSelectedVersion), p = On((F) => F.flashEntity), b = a || u, h = br.useMemo(() => {
    if (i?.entity) return i.entity;
    if (b?.states) {
      const F = Object.keys(b.states).find(
        (G) => G.startsWith("update.linkerlabs_") || G.startsWith("update.") && G.includes("openhvac")
      );
      return F || Object.keys(b.states).find((G) => G.startsWith("update."));
    }
  }, [i?.entity, b?.states]), S = h ? b?.states[h] : void 0, C = S?.attributes || {}, M = !!(S && S.state !== "unavailable"), N = Math.min(Math.max(C.update_percentage ?? 0, 0), 100), _ = !!(C.in_progress || h && d[h]), R = (C.current_brand || "mitsubishi").toLowerCase(), U = C.installed_version || (S?.state !== "off" && S?.state !== "on" && S?.state !== "unavailable" ? S?.state : "v1.0.0") || "v1.0.0", L = C.hw_revision || "Rev 1.0", B = C.active_partition || "ota_0", J = C.status_message || `Flashing target partition (${N}%)...`, Y = C.available_brands && C.available_brands.length > 0 ? C.available_brands : ["mitsubishi", "daikin", "panasonic", "hisense", "midea"], q = C.available_versions && C.available_versions.length > 0 ? C.available_versions : [U, C.latest_version].filter(Boolean);
  if (x.useEffect(() => {
    if (h) {
      if (!c[h] && Y.length > 0) {
        const F = Y.includes(R) ? R : Y[0];
        v(h, F);
      }
      if (!f[h] && q.length > 0) {
        const F = C.latest_version || U;
        y(h, F);
      }
    }
  }, [
    h,
    c,
    f,
    Y,
    q,
    R,
    U,
    C.latest_version,
    v,
    y
  ]), !b || !h)
    return /* @__PURE__ */ w.jsx("div", { className: "p-4 text-xs text-muted-foreground", children: "Searching for OpenHVAC firmware entities..." });
  if (!S)
    return /* @__PURE__ */ w.jsxs("div", { className: "p-4 text-xs text-rose-400", children: [
      "Entity ",
      /* @__PURE__ */ w.jsx("strong", { children: h }),
      " not found in Home Assistant."
    ] });
  const V = c[h] || R, ne = f[h] || C.latest_version || U, ue = !!d[h], fe = m[h], oe = i?.title || C.device_name || (C.mac_suffix ? `OpenHVAC — ${C.mac_suffix}` : "OpenHVAC"), ge = [
    C.serial_number ? `SN: ${C.serial_number}` : "Firmware Lifecycle Supervisor",
    C.area ? `Area: ${C.area}` : null,
    C.ip_address ? C.ip_address : null
  ].filter(Boolean), ve = () => {
    p(h, V, ne);
  };
  return /* @__PURE__ */ w.jsxs("div", { className: "rounded-xl border border-slate-800 bg-slate-900/95 text-card-foreground shadow-md p-4 space-y-4 font-sans select-none", children: [
    /* @__PURE__ */ w.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ w.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ w.jsx("div", { className: "h-8 w-8 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0", children: /* @__PURE__ */ w.jsx(Ec, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ w.jsxs("div", { children: [
          /* @__PURE__ */ w.jsx("h3", { className: "text-sm font-semibold text-foreground tracking-tight", children: oe }),
          /* @__PURE__ */ w.jsx("p", { className: "text-[11px] text-muted-foreground", children: ge.join(" • ") })
        ] })
      ] }),
      /* @__PURE__ */ w.jsx("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/60", children: L })
    ] }),
    /* @__PURE__ */ w.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
      C.mac_suffix && /* @__PURE__ */ w.jsxs("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60", children: [
        "SN: ",
        C.mac_suffix
      ] }),
      /* @__PURE__ */ w.jsxs(In, { variant: M ? "online" : "offline", children: [
        "● ",
        M ? "Online" : "Offline"
      ] }),
      /* @__PURE__ */ w.jsx(In, { variant: "brand", children: R.toUpperCase() }),
      /* @__PURE__ */ w.jsxs(In, { variant: "version", children: [
        "v",
        U
      ] }),
      /* @__PURE__ */ w.jsxs(In, { variant: "slot", children: [
        "Slot: ",
        B
      ] }),
      /* @__PURE__ */ w.jsxs("span", { className: "text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 font-medium", children: [
        /* @__PURE__ */ w.jsx(Pv, { className: "h-3 w-3" }),
        " CRC-32 OK"
      ] })
    ] }),
    /* @__PURE__ */ w.jsx(
      Xy,
      {
        id: h,
        currentBrand: R,
        currentVersion: U,
        latestVersion: C.latest_version,
        availableBrands: Y,
        availableVersions: q,
        isOnline: M,
        isFlashing: _,
        progress: N,
        statusMessage: J,
        selectedBrand: V,
        selectedVersion: ne,
        isSubmitting: ue,
        errorMessage: fe,
        onBrandChange: (F) => v(h, F),
        onVersionChange: (F) => y(h, F),
        onFlash: ve,
        buttonLabel: "Flash Engine via LAN",
        compact: !0
      }
    )
  ] });
}, T5 = Zv({
  component: _5,
  styles: Qy,
  cardSize: 4,
  getStubConfig: (a, i) => {
    if (i && i.length > 0) {
      const u = i.find(
        (c) => c.includes("firmware") || c.startsWith("update.")
      );
      if (u) return { entity: u };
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
  customElements.get("openhvac-card") || customElements.define("openhvac-card", T5);
} catch {
}
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", C5);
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
  "%c OPENHVAC-SUPERVISOR (React+shadcn) %c v2.0.0 ",
  "color: white; background: #0284c7; font-weight: 700; border-radius: 3px 0 0 3px;",
  "color: #0284c7; background: #09090b; font-weight: 700; border-radius: 0 3px 3px 0;"
);
export {
  T5 as OpenHVACCard,
  C5 as OpenHVACPanel,
  Qv as PortalContext,
  ew as PortalProvider,
  nw as adoptStylesheet,
  tw as createAdoptedStylesheet,
  Zv as createHassElement,
  Wx as usePortalContainer
};
