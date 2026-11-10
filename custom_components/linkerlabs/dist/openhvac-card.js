function Gx(a, o) {
  for (var u = 0; u < o.length; u++) {
    const c = o[u];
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
function Xx(a) {
  return a && a.__esModule && Object.prototype.hasOwnProperty.call(a, "default") ? a.default : a;
}
var bf = { exports: {} }, hi = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var K0;
function Qx() {
  if (K0) return hi;
  K0 = 1;
  var a = Symbol.for("react.transitional.element"), o = Symbol.for("react.fragment");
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
  return hi.Fragment = o, hi.jsx = u, hi.jsxs = u, hi;
}
var J0;
function Zx() {
  return J0 || (J0 = 1, bf.exports = Qx()), bf.exports;
}
var b = Zx(), xf = { exports: {} }, gi = {}, wf = { exports: {} }, Sf = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var P0;
function Kx() {
  return P0 || (P0 = 1, (function(a) {
    function o(Q, F) {
      var P = Q.length;
      Q.push(F);
      e: for (; 0 < P; ) {
        var ie = P - 1 >>> 1, G = Q[ie];
        if (0 < f(G, F))
          Q[ie] = F, Q[P] = G, P = ie;
        else break e;
      }
    }
    function u(Q) {
      return Q.length === 0 ? null : Q[0];
    }
    function c(Q) {
      if (Q.length === 0) return null;
      var F = Q[0], P = Q.pop();
      if (P !== F) {
        Q[0] = P;
        e: for (var ie = 0, G = Q.length, we = G >>> 1; ie < we; ) {
          var De = 2 * (ie + 1) - 1, Ze = Q[De], T = De + 1, X = Q[T];
          if (0 > f(Ze, P))
            T < G && 0 > f(X, Ze) ? (Q[ie] = X, Q[T] = P, ie = T) : (Q[ie] = Ze, Q[De] = P, ie = De);
          else if (T < G && 0 > f(X, P))
            Q[ie] = X, Q[T] = P, ie = T;
          else break e;
        }
      }
      return F;
    }
    function f(Q, F) {
      var P = Q.sortIndex - F.sortIndex;
      return P !== 0 ? P : Q.id - F.id;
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
    var y = [], p = [], w = 1, g = null, S = 3, N = !1, M = !1, O = !1, C = !1, j = typeof setTimeout == "function" ? setTimeout : null, L = typeof clearTimeout == "function" ? clearTimeout : null, B = typeof setImmediate < "u" ? setImmediate : null;
    function D(Q) {
      for (var F = u(p); F !== null; ) {
        if (F.callback === null) c(p);
        else if (F.startTime <= Q)
          c(p), F.sortIndex = F.expirationTime, o(y, F);
        else break;
        F = u(p);
      }
    }
    function J(Q) {
      if (O = !1, D(Q), !M)
        if (u(y) !== null)
          M = !0, q || (q = !0, ne());
        else {
          var F = u(p);
          F !== null && me(J, F.startTime - Q);
        }
    }
    var q = !1, Y = -1, V = 5, le = -1;
    function ue() {
      return C ? !0 : !(a.unstable_now() - le < V);
    }
    function te() {
      if (C = !1, q) {
        var Q = a.unstable_now();
        le = Q;
        var F = !0;
        try {
          e: {
            M = !1, O && (O = !1, L(Y), Y = -1), N = !0;
            var P = S;
            try {
              t: {
                for (D(Q), g = u(y); g !== null && !(g.expirationTime > Q && ue()); ) {
                  var ie = g.callback;
                  if (typeof ie == "function") {
                    g.callback = null, S = g.priorityLevel;
                    var G = ie(
                      g.expirationTime <= Q
                    );
                    if (Q = a.unstable_now(), typeof G == "function") {
                      g.callback = G, D(Q), F = !0;
                      break t;
                    }
                    g === u(y) && c(y), D(Q);
                  } else c(y);
                  g = u(y);
                }
                if (g !== null) F = !0;
                else {
                  var we = u(p);
                  we !== null && me(
                    J,
                    we.startTime - Q
                  ), F = !1;
                }
              }
              break e;
            } finally {
              g = null, S = P, N = !1;
            }
            F = void 0;
          }
        } finally {
          F ? ne() : q = !1;
        }
      }
    }
    var ne;
    if (typeof B == "function")
      ne = function() {
        B(te);
      };
    else if (typeof MessageChannel < "u") {
      var ge = new MessageChannel(), ve = ge.port2;
      ge.port1.onmessage = te, ne = function() {
        ve.postMessage(null);
      };
    } else
      ne = function() {
        j(te, 0);
      };
    function me(Q, F) {
      Y = j(function() {
        Q(a.unstable_now());
      }, F);
    }
    a.unstable_IdlePriority = 5, a.unstable_ImmediatePriority = 1, a.unstable_LowPriority = 4, a.unstable_NormalPriority = 3, a.unstable_Profiling = null, a.unstable_UserBlockingPriority = 2, a.unstable_cancelCallback = function(Q) {
      Q.callback = null;
    }, a.unstable_forceFrameRate = function(Q) {
      0 > Q || 125 < Q ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : V = 0 < Q ? Math.floor(1e3 / Q) : 5;
    }, a.unstable_getCurrentPriorityLevel = function() {
      return S;
    }, a.unstable_next = function(Q) {
      switch (S) {
        case 1:
        case 2:
        case 3:
          var F = 3;
          break;
        default:
          F = S;
      }
      var P = S;
      S = F;
      try {
        return Q();
      } finally {
        S = P;
      }
    }, a.unstable_requestPaint = function() {
      C = !0;
    }, a.unstable_runWithPriority = function(Q, F) {
      switch (Q) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          Q = 3;
      }
      var P = S;
      S = Q;
      try {
        return F();
      } finally {
        S = P;
      }
    }, a.unstable_scheduleCallback = function(Q, F, P) {
      var ie = a.unstable_now();
      switch (typeof P == "object" && P !== null ? (P = P.delay, P = typeof P == "number" && 0 < P ? ie + P : ie) : P = ie, Q) {
        case 1:
          var G = -1;
          break;
        case 2:
          G = 250;
          break;
        case 5:
          G = 1073741823;
          break;
        case 4:
          G = 1e4;
          break;
        default:
          G = 5e3;
      }
      return G = P + G, Q = {
        id: w++,
        callback: F,
        priorityLevel: Q,
        startTime: P,
        expirationTime: G,
        sortIndex: -1
      }, P > ie ? (Q.sortIndex = P, o(p, Q), u(y) === null && Q === u(p) && (O ? (L(Y), Y = -1) : O = !0, me(J, P - ie))) : (Q.sortIndex = G, o(y, Q), M || N || (M = !0, q || (q = !0, ne()))), Q;
    }, a.unstable_shouldYield = ue, a.unstable_wrapCallback = function(Q) {
      var F = S;
      return function() {
        var P = S;
        S = F;
        try {
          return Q.apply(this, arguments);
        } finally {
          S = P;
        }
      };
    };
  })(Sf)), Sf;
}
var I0;
function Jx() {
  return I0 || (I0 = 1, wf.exports = Kx()), wf.exports;
}
var Ef = { exports: {} }, xe = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var F0;
function Px() {
  if (F0) return xe;
  F0 = 1;
  var a = Symbol.for("react.transitional.element"), o = Symbol.for("react.portal"), u = Symbol.for("react.fragment"), c = Symbol.for("react.strict_mode"), f = Symbol.for("react.profiler"), d = Symbol.for("react.consumer"), m = Symbol.for("react.context"), v = Symbol.for("react.forward_ref"), y = Symbol.for("react.suspense"), p = Symbol.for("react.memo"), w = Symbol.for("react.lazy"), g = Symbol.for("react.activity"), S = Symbol.for("react.view_transition"), N = Symbol.iterator;
  function M(T) {
    return T === null || typeof T != "object" ? null : (T = N && T[N] || T["@@iterator"], typeof T == "function" ? T : null);
  }
  var O = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, C = Object.assign, j = {};
  function L(T, X, I) {
    this.props = T, this.context = X, this.refs = j, this.updater = I || O;
  }
  L.prototype.isReactComponent = {}, L.prototype.setState = function(T, X) {
    if (typeof T != "object" && typeof T != "function" && T != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, T, X, "setState");
  }, L.prototype.forceUpdate = function(T) {
    this.updater.enqueueForceUpdate(this, T, "forceUpdate");
  };
  function B() {
  }
  B.prototype = L.prototype;
  function D(T, X, I) {
    this.props = T, this.context = X, this.refs = j, this.updater = I || O;
  }
  var J = D.prototype = new B();
  J.constructor = D, C(J, L.prototype), J.isPureReactComponent = !0;
  var q = Array.isArray;
  function Y() {
  }
  var V = { H: null, A: null, T: null, S: null }, le = Object.prototype.hasOwnProperty;
  function ue(T, X, I) {
    var ae = I.ref;
    return {
      $$typeof: a,
      type: T,
      key: X,
      ref: ae !== void 0 ? ae : null,
      props: I
    };
  }
  function te(T, X) {
    return ue(T.type, X, T.props);
  }
  function ne(T) {
    return typeof T == "object" && T !== null && T.$$typeof === a;
  }
  function ge(T) {
    var X = { "=": "=0", ":": "=2" };
    return "$" + T.replace(/[=:]/g, function(I) {
      return X[I];
    });
  }
  var ve = /\/+/g;
  function me(T, X) {
    return typeof T == "object" && T !== null && T.key != null ? ge("" + T.key) : X.toString(36);
  }
  function Q(T) {
    switch (T.status) {
      case "fulfilled":
        return T.value;
      case "rejected":
        throw T.reason;
      default:
        switch (typeof T.status == "string" ? T.then(Y, Y) : (T.status = "pending", T.then(
          function(X) {
            T.status === "pending" && (T.status = "fulfilled", T.value = X);
          },
          function(X) {
            T.status === "pending" && (T.status = "rejected", T.reason = X);
          }
        )), T.status) {
          case "fulfilled":
            return T.value;
          case "rejected":
            throw T.reason;
        }
    }
    throw T;
  }
  function F(T, X, I, ae, be) {
    var de = typeof T;
    (de === "undefined" || de === "boolean") && (T = null);
    var W = !1;
    if (T === null) W = !0;
    else
      switch (de) {
        case "bigint":
        case "string":
        case "number":
          W = !0;
          break;
        case "object":
          switch (T.$$typeof) {
            case a:
            case o:
              W = !0;
              break;
            case w:
              return W = T._init, F(
                W(T._payload),
                X,
                I,
                ae,
                be
              );
          }
      }
    if (W)
      return be = be(T), W = ae === "" ? "." + me(T, 0) : ae, q(be) ? (I = "", W != null && (I = W.replace(ve, "$&/") + "/"), F(be, X, I, "", function(ye) {
        return ye;
      })) : be != null && (ne(be) && (be = te(
        be,
        I + (be.key == null || T && T.key === be.key ? "" : ("" + be.key).replace(
          ve,
          "$&/"
        ) + "/") + W
      )), X.push(be)), 1;
    W = 0;
    var $ = ae === "" ? "." : ae + ":";
    if (q(T))
      for (var re = 0; re < T.length; re++)
        ae = T[re], de = $ + me(ae, re), W += F(
          ae,
          X,
          I,
          de,
          be
        );
    else if (re = M(T), typeof re == "function")
      for (T = re.call(T), re = 0; !(ae = T.next()).done; )
        ae = ae.value, de = $ + me(ae, re++), W += F(
          ae,
          X,
          I,
          de,
          be
        );
    else if (de === "object") {
      if (typeof T.then == "function")
        return F(
          Q(T),
          X,
          I,
          ae,
          be
        );
      throw X = String(T), Error(
        "Objects are not valid as a React child (found: " + (X === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : X) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return W;
  }
  function P(T, X, I) {
    if (T == null) return T;
    var ae = [], be = 0;
    return F(T, ae, "", "", function(de) {
      return X.call(I, de, be++);
    }), ae;
  }
  function ie(T) {
    if (T._status === -1) {
      var X = T._result, I = X();
      I.then(
        function(ae) {
          (T._status === 0 || T._status === -1) && (T._status = 1, T._result = ae, I.status === void 0 && (I.status = "fulfilled", I.value = ae));
        },
        function(ae) {
          (T._status === 0 || T._status === -1) && (T._status = 2, T._result = ae, I.status === void 0 && (I.status = "rejected", I.reason = ae));
        }
      ), T._status === -1 && (T._status = 0, T._result = I);
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var G = typeof reportError == "function" ? reportError : function(T) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var X = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof T == "object" && T !== null && typeof T.message == "string" ? String(T.message) : String(T),
        error: T
      });
      if (!window.dispatchEvent(X)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", T);
      return;
    }
    console.error(T);
  };
  function we(T) {
    var X = V.T, I = {};
    I.types = X !== null ? X.types : null, V.T = I;
    try {
      var ae = T(), be = V.S;
      be !== null && be(I, ae), typeof ae == "object" && ae !== null && typeof ae.then == "function" && ae.then(Y, G);
    } catch (de) {
      G(de);
    } finally {
      X !== null && I.types !== null && (X.types = I.types), V.T = X;
    }
  }
  function De(T) {
    var X = V.T;
    if (X !== null) {
      var I = X.types;
      I === null ? X.types = [T] : I.indexOf(T) === -1 && I.push(T);
    } else we(De.bind(null, T));
  }
  var Ze = {
    map: P,
    forEach: function(T, X, I) {
      P(
        T,
        function() {
          X.apply(this, arguments);
        },
        I
      );
    },
    count: function(T) {
      var X = 0;
      return P(T, function() {
        X++;
      }), X;
    },
    toArray: function(T) {
      return P(T, function(X) {
        return X;
      }) || [];
    },
    only: function(T) {
      if (!ne(T))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return T;
    }
  };
  return xe.Activity = g, xe.Children = Ze, xe.Component = L, xe.Fragment = u, xe.Profiler = f, xe.PureComponent = D, xe.StrictMode = c, xe.Suspense = y, xe.ViewTransition = S, xe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = V, xe.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(T) {
      return V.H.useMemoCache(T);
    }
  }, xe.addTransitionType = De, xe.cache = function(T) {
    return function() {
      return T.apply(null, arguments);
    };
  }, xe.cacheSignal = function() {
    return null;
  }, xe.cloneElement = function(T, X, I) {
    if (T == null)
      throw Error(
        "The argument must be a React element, but you passed " + T + "."
      );
    var ae = C({}, T.props), be = T.key;
    if (X != null)
      for (de in X.key !== void 0 && (be = "" + X.key), X)
        !le.call(X, de) || de === "key" || de === "__self" || de === "__source" || de === "ref" && X.ref === void 0 || (ae[de] = X[de]);
    var de = arguments.length - 2;
    if (de === 1) ae.children = I;
    else if (1 < de) {
      for (var W = Array(de), $ = 0; $ < de; $++)
        W[$] = arguments[$ + 2];
      ae.children = W;
    }
    return ue(T.type, be, ae);
  }, xe.createContext = function(T) {
    return T = {
      $$typeof: m,
      _currentValue: T,
      _currentValue2: T,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, T.Provider = T, T.Consumer = {
      $$typeof: d,
      _context: T
    }, T;
  }, xe.createElement = function(T, X, I) {
    var ae, be = {}, de = null;
    if (X != null)
      for (ae in X.key !== void 0 && (de = "" + X.key), X)
        le.call(X, ae) && ae !== "key" && ae !== "__self" && ae !== "__source" && (be[ae] = X[ae]);
    var W = arguments.length - 2;
    if (W === 1) be.children = I;
    else if (1 < W) {
      for (var $ = Array(W), re = 0; re < W; re++)
        $[re] = arguments[re + 2];
      be.children = $;
    }
    if (T && T.defaultProps)
      for (ae in W = T.defaultProps, W)
        be[ae] === void 0 && (be[ae] = W[ae]);
    return ue(T, de, be);
  }, xe.createRef = function() {
    return { current: null };
  }, xe.forwardRef = function(T) {
    return { $$typeof: v, render: T };
  }, xe.isValidElement = ne, xe.lazy = function(T) {
    return {
      $$typeof: w,
      _payload: { _status: -1, _result: T },
      _init: ie
    };
  }, xe.memo = function(T, X) {
    return {
      $$typeof: p,
      type: T,
      compare: X === void 0 ? null : X
    };
  }, xe.startTransition = we, xe.unstable_useCacheRefresh = function() {
    return V.H.useCacheRefresh();
  }, xe.use = function(T) {
    return V.H.use(T);
  }, xe.useActionState = function(T, X, I) {
    return V.H.useActionState(T, X, I);
  }, xe.useCallback = function(T, X) {
    return V.H.useCallback(T, X);
  }, xe.useContext = function(T) {
    return V.H.useContext(T);
  }, xe.useDebugValue = function() {
  }, xe.useDeferredValue = function(T, X) {
    return V.H.useDeferredValue(T, X);
  }, xe.useEffect = function(T, X) {
    return V.H.useEffect(T, X);
  }, xe.useEffectEvent = function(T) {
    return V.H.useEffectEvent(T);
  }, xe.useId = function() {
    return V.H.useId();
  }, xe.useImperativeHandle = function(T, X, I) {
    return V.H.useImperativeHandle(T, X, I);
  }, xe.useInsertionEffect = function(T, X) {
    return V.H.useInsertionEffect(T, X);
  }, xe.useLayoutEffect = function(T, X) {
    return V.H.useLayoutEffect(T, X);
  }, xe.useMemo = function(T, X) {
    return V.H.useMemo(T, X);
  }, xe.useOptimistic = function(T, X) {
    return V.H.useOptimistic(T, X);
  }, xe.useReducer = function(T, X, I) {
    return V.H.useReducer(T, X, I);
  }, xe.useRef = function(T) {
    return V.H.useRef(T);
  }, xe.useState = function(T) {
    return V.H.useState(T);
  }, xe.useSyncExternalStore = function(T, X, I) {
    return V.H.useSyncExternalStore(
      T,
      X,
      I
    );
  }, xe.useTransition = function() {
    return V.H.useTransition();
  }, xe.version = "19.3.1", xe;
}
var $0;
function $f() {
  return $0 || ($0 = 1, Ef.exports = Px()), Ef.exports;
}
var Cf = { exports: {} }, St = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var W0;
function Ix() {
  if (W0) return St;
  W0 = 1;
  var a = $f();
  function o(w) {
    var g = "https://react.dev/errors/" + w;
    if (1 < arguments.length) {
      g += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var S = 2; S < arguments.length; S++)
        g += "&args[]=" + encodeURIComponent(arguments[S]);
    }
    return "Minified React error #" + w + "; visit " + g + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function u() {
  }
  var c = {
    d: {
      f: u,
      r: function() {
        throw Error(o(522));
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
  function v(w, g, S) {
    var N = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: f,
      key: N == null ? null : N === m ? m : "" + N,
      children: w,
      containerInfo: g,
      implementation: S
    };
  }
  var y = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function p(w, g) {
    if (w === "font") return "";
    if (typeof g == "string")
      return g === "use-credentials" ? g : "";
  }
  return St.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = c, St.browser = function(w) {
    return { $$typeof: d, _reason: w };
  }, St.createPortal = function(w, g) {
    var S = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!g || g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11)
      throw Error(o(299));
    return v(w, g, null, S);
  }, St.flushSync = function(w) {
    var g = y.T, S = c.p;
    try {
      if (y.T = null, c.p = 2, w) return w();
    } finally {
      y.T = g, c.p = S, c.d.f();
    }
  }, St.preconnect = function(w, g) {
    typeof w == "string" && (g ? (g = g.crossOrigin, g = typeof g == "string" ? g === "use-credentials" ? g : "" : void 0) : g = null, c.d.C(w, g));
  }, St.prefetchDNS = function(w) {
    typeof w == "string" && c.d.D(w);
  }, St.preinit = function(w, g) {
    if (typeof w == "string" && g && typeof g.as == "string") {
      var S = g.as, N = p(S, g.crossOrigin), M = typeof g.integrity == "string" ? g.integrity : void 0, O = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
      S === "style" ? c.d.S(
        w,
        typeof g.precedence == "string" ? g.precedence : void 0,
        {
          crossOrigin: N,
          integrity: M,
          fetchPriority: O
        }
      ) : S === "script" && c.d.X(w, {
        crossOrigin: N,
        integrity: M,
        fetchPriority: O,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0
      });
    }
  }, St.preinitModule = function(w, g) {
    if (typeof w == "string")
      if (typeof g == "object" && g !== null) {
        if (g.as == null || g.as === "script") {
          var S = p(
            g.as,
            g.crossOrigin
          );
          c.d.M(w, {
            crossOrigin: S,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
            nonce: typeof g.nonce == "string" ? g.nonce : void 0,
            fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0
          });
        }
      } else g == null && c.d.M(w);
  }, St.preload = function(w, g) {
    if (typeof w == "string" && typeof g == "object" && g !== null && typeof g.as == "string") {
      var S = g.as, N = p(S, g.crossOrigin);
      c.d.L(w, S, {
        crossOrigin: N,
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
  }, St.preloadModule = function(w, g) {
    if (typeof w == "string")
      if (g) {
        var S = p(g.as, g.crossOrigin);
        c.d.m(w, {
          as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
          crossOrigin: S,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0,
          nonce: typeof g.nonce == "string" ? g.nonce : void 0,
          fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0
        });
      } else c.d.m(w);
  }, St.requestFormReset = function(w) {
    c.d.r(w);
  }, St.unstable_batchedUpdates = function(w, g) {
    return w(g);
  }, St.useFormState = function(w, g, S) {
    return y.H.useFormState(w, g, S);
  }, St.useFormStatus = function() {
    return y.H.useHostTransitionStatus();
  }, St.version = "19.3.1", St;
}
var ev;
function Gv() {
  if (ev) return Cf.exports;
  ev = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (o) {
        console.error(o);
      }
  }
  return a(), Cf.exports = Ix(), Cf.exports;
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
var tv;
function Fx() {
  if (tv) return gi;
  tv = 1;
  var a = Jx(), o = $f(), u = Gv();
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
      var r = n.return;
      if (r === null) break;
      var i = r.alternate;
      if (i === null) {
        if (l = r.return, l !== null) {
          n = l;
          continue;
        }
        break;
      }
      if (r.child === i.child) {
        for (i = r.child; i; ) {
          if (i === n) return y(r), e;
          if (i === l) return y(r), t;
          i = i.sibling;
        }
        throw Error(c(188));
      }
      if (n.return !== l.return) n = r, l = i;
      else {
        for (var s = !1, h = r.child; h; ) {
          if (h === n) {
            s = !0, n = r, l = i;
            break;
          }
          if (h === l) {
            s = !0, l = r, n = i;
            break;
          }
          h = h.sibling;
        }
        if (!s) {
          for (h = i.child; h; ) {
            if (h === n) {
              s = !0, n = i, l = r;
              break;
            }
            if (h === l) {
              s = !0, l = i, n = r;
              break;
            }
            h = h.sibling;
          }
          if (!s) throw Error(c(189));
        }
      }
      if (n.alternate !== l) throw Error(c(190));
    }
    if (n.tag !== 3) throw Error(c(188));
    return n.stateNode.current === n ? e : t;
  }
  function w(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = w(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function g(e, t, n, l, r, i) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, l, r, i) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && g(
        e.child,
        t,
        n,
        l,
        r,
        i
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
  function N(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function M(e) {
    var t = [null, null], n = S(e);
    return n === null || O(
      t,
      e,
      n.child,
      { foundSelf: !1 }
    ), t;
  }
  function O(e, t, n, l) {
    for (; n !== null; ) {
      if (n === t) l.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (l.foundSelf) return e[1] = n, !0;
        e[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && O(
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
  function C(e) {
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
  var j = null, L = null;
  function B(e, t, n) {
    return e === n ? !0 : e === t ? (j = e, !0) : !1;
  }
  function D(e, t, n) {
    return e === n ? (L = e, !1) : e === t ? (L !== null && (j = e), !0) : !1;
  }
  function J(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function q(e, t, n) {
    for (var l = 0, r = e; r; r = n(r)) l++;
    r = 0;
    for (var i = t; i; i = n(i)) r++;
    for (; 0 < l - r; ) e = n(e), l--;
    for (; 0 < r - l; ) t = n(t), r--;
    for (; l--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = n(e), t = n(t);
    }
    return null;
  }
  var Y = Object.assign, V = Symbol.for("react.element"), le = Symbol.for("react.transitional.element"), ue = Symbol.for("react.portal"), te = Symbol.for("react.fragment"), ne = Symbol.for("react.strict_mode"), ge = Symbol.for("react.profiler"), ve = Symbol.for("react.consumer"), me = Symbol.for("react.context"), Q = Symbol.for("react.forward_ref"), F = Symbol.for("react.suspense"), P = Symbol.for("react.suspense_list"), ie = Symbol.for("react.memo"), G = Symbol.for("react.lazy"), we = Symbol.for("react.activity"), De = Symbol.for("react.legacy_hidden"), Ze = Symbol.for("react.memo_cache_sentinel"), T = Symbol.for("react.view_transition"), X = Symbol.for("react.recoverable"), I = Symbol.iterator;
  function ae(e) {
    return e === null || typeof e != "object" ? null : (e = I && e[I] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var be = Symbol.for("react.client.reference");
  function de(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === be ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case te:
        return "Fragment";
      case ge:
        return "Profiler";
      case ne:
        return "StrictMode";
      case F:
        return "Suspense";
      case P:
        return "SuspenseList";
      case we:
        return "Activity";
      case T:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case ue:
          return "Portal";
        case me:
          return e.displayName || "Context";
        case ve:
          return (e._context.displayName || "Context") + ".Consumer";
        case Q:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case ie:
          return t = e.displayName || null, t !== null ? t : de(e.type) || "Memo";
        case G:
          t = e._payload, e = e._init;
          try {
            return de(e(t));
          } catch {
          }
      }
    return null;
  }
  var W = Array.isArray, $ = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, re = u.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ye = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Oe = [], Ue = -1;
  function At(e) {
    return { current: e };
  }
  function Fe(e) {
    0 > Ue || (e.current = Oe[Ue], Oe[Ue] = null, Ue--);
  }
  function Le(e, t) {
    Ue++, Oe[Ue] = e.current, e.current = t;
  }
  var hn = At(null), xr = At(null), nl = At(null), Ni = At(null);
  function Oi(e, t) {
    switch (Le(nl, t), Le(xr, e), Le(hn, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? n0(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = n0(t), e = l0(t, e);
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
  function pa() {
    Fe(hn), Fe(xr), Fe(nl);
  }
  function Bc(e) {
    var t = e.memoizedState;
    t !== null && (ar._currentValue = t.memoizedState, Le(Ni, e)), t = hn.current;
    var n = l0(t, e.type);
    t !== n && (Le(xr, e), Le(hn, n));
  }
  function Ai(e) {
    xr.current === e && (Fe(hn), Fe(xr)), Ni.current === e && (Fe(Ni), ar._currentValue = ye);
  }
  var kc, Ed;
  function ll(e) {
    if (kc === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        kc = t && t[1] || "", Ed = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + kc + e + Ed;
  }
  var Vc = !1;
  function Yc(e, t) {
    if (!e || Vc) return "";
    Vc = !0;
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
                } catch (ee) {
                  var A = ee;
                }
                Reflect.construct(e, [], K);
              } else {
                try {
                  K.call();
                } catch (ee) {
                  A = ee;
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
              } catch (ee) {
                A = ee;
              }
              (K = e()) && typeof K.catch == "function" && K.catch(function() {
              });
            }
          } catch (ee) {
            if (ee && A && typeof ee.stack == "string")
              return [ee.stack, A.stack];
          }
          return [null, null];
        }
      };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var r = Object.getOwnPropertyDescriptor(
        l.DetermineComponentFrameRoot,
        "name"
      );
      r && r.configurable && Object.defineProperty(
        l.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var i = l.DetermineComponentFrameRoot(), s = i[0], h = i[1];
      if (s && h) {
        var E = s.split(`
`), z = h.split(`
`);
        for (r = l = 0; l < E.length && !E[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; r < z.length && !z[r].includes(
          "DetermineComponentFrameRoot"
        ); )
          r++;
        if (l === E.length || r === z.length)
          for (l = E.length - 1, r = z.length - 1; 1 <= l && 0 <= r && E[l] !== z[r]; )
            r--;
        for (; 1 <= l && 0 <= r; l--, r--)
          if (E[l] !== z[r]) {
            if (l !== 1 || r !== 1)
              do
                if (l--, r--, 0 > r || E[l] !== z[r]) {
                  var k = `
` + E[l].replace(" at new ", " at ");
                  return e.displayName && k.includes("<anonymous>") && (k = k.replace("<anonymous>", e.displayName)), k;
                }
              while (1 <= l && 0 <= r);
            break;
          }
      }
    } finally {
      Vc = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? ll(n) : "";
  }
  function Ky(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return ll(e.type);
      case 16:
        return ll("Lazy");
      case 13:
        return e.child !== t && t !== null ? ll("Suspense Fallback") : ll("Suspense");
      case 19:
        return ll("SuspenseList");
      case 0:
      case 15:
        return Yc(e.type, !1);
      case 11:
        return Yc(e.type.render, !1);
      case 1:
        return Yc(e.type, !0);
      case 31:
        return ll("Activity");
      case 30:
        return ll("ViewTransition");
      default:
        return "";
    }
  }
  function Cd(e) {
    try {
      var t = "", n = null;
      do
        t += Ky(e, n), n = e, e = e.return;
      while (e);
      return t;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var qc = Object.prototype.hasOwnProperty, Gc = a.unstable_scheduleCallback, Xc = a.unstable_cancelCallback, Jy = a.unstable_shouldYield, Py = a.unstable_requestPaint, Lt = a.unstable_now, Iy = a.unstable_getCurrentPriorityLevel, _d = a.unstable_ImmediatePriority, Td = a.unstable_UserBlockingPriority, Ri = a.unstable_NormalPriority, Fy = a.unstable_LowPriority, Nd = a.unstable_IdlePriority, $y = a.log, Wy = a.unstable_setDisableYieldValue, wr = null, Bt = null;
  function al(e) {
    if (typeof $y == "function" && Wy(e), Bt && typeof Bt.setStrictMode == "function")
      try {
        Bt.setStrictMode(wr, e);
      } catch {
      }
  }
  var kt = Math.clz32 ? Math.clz32 : nb, eb = Math.log, tb = Math.LN2;
  function nb(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (eb(e) / tb | 0) | 0;
  }
  var zi = 256, Mi = 262144, Di = 4194304;
  function kl(e) {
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
  function ji(e, t, n) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var r = 0, i = e.suspendedLanes, s = e.pingedLanes;
    e = e.warmLanes;
    var h = l & 134217727;
    return h !== 0 ? (l = h & ~i, l !== 0 ? r = kl(l) : (s &= h, s !== 0 ? r = kl(s) : n || (n = h & ~e, n !== 0 && (r = kl(n))))) : (h = l & ~i, h !== 0 ? r = kl(h) : s !== 0 ? r = kl(s) : n || (n = l & ~e, n !== 0 && (r = kl(n)))), r === 0 ? 0 : t !== 0 && t !== r && (t & i) === 0 && (i = r & -r, n = t & -t, i >= n || i === 32 && (n & 4194048) !== 0) ? t : r;
  }
  function Sr(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Od(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var l = 31 - kt(n), r = 1 << l;
        t |= e[l], n &= ~r;
      }
    return t;
  }
  function lb(e, t) {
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
  function Ad() {
    var e = Di;
    return Di <<= 1, (Di & 62914560) === 0 && (Di = 4194304), e;
  }
  function Qc(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Er(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function ab(e, t, n, l, r, i) {
    var s = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var h = e.entanglements, E = e.expirationTimes, z = e.hiddenUpdates;
    for (n = s & ~n; 0 < n; ) {
      var k = 31 - kt(n), K = 1 << k;
      h[k] = 0, E[k] = -1;
      var A = z[k];
      if (A !== null)
        for (z[k] = null, k = 0; k < A.length; k++) {
          var H = A[k];
          H !== null && (H.lane &= -536870913);
        }
      n &= ~K;
    }
    l !== 0 && Rd(e, l, 0), i !== 0 && r === 0 && e.tag !== 0 && (e.suspendedLanes |= i & ~(s & ~t));
  }
  function Rd(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var l = 31 - kt(t);
    e.entangledLanes |= t, e.entanglements[l] = e.entanglements[l] | 1073741824 | n & 261930;
  }
  function zd(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var l = 31 - kt(n), r = 1 << l;
      r & t | e[l] & t && (e[l] |= t), n &= ~r;
    }
  }
  function Md(e, t) {
    var n = t & -t;
    return n = (n & 42) !== 0 ? 1 : Zc(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n;
  }
  function Zc(e) {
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
  function Kc(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Dd() {
    var e = re.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : V0(e.type));
  }
  function jd(e, t) {
    var n = re.p;
    try {
      return re.p = e, t();
    } finally {
      re.p = n;
    }
  }
  var Mn = Math.random().toString(36).slice(2), vt = "__reactFiber$" + Mn, Rt = "__reactProps$" + Mn, ya = "__reactContainer$" + Mn, Ud = "__reactEvents$" + Mn, rb = "__reactListeners$" + Mn, ib = "__reactHandles$" + Mn, Hd = "__reactResources$" + Mn, Cr = "__reactMarker$" + Mn, Ui = "__reactLoad$" + Mn;
  function Hi(e) {
    delete e[vt], delete e[Rt], delete e[rb], delete e[ib];
  }
  function Vl(e) {
    var t;
    if (t = e[vt]) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[ya] || n[vt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = x0(e); e !== null; ) {
            if (n = e[vt]) return n;
            e = x0(e);
          }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function ba(e) {
    if (e = e[vt] || e[ya]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function _r(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(c(33));
  }
  function xa(e) {
    var t = e[Hd];
    return t || (t = e[Hd] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function ft(e) {
    e[Cr] = !0;
  }
  function Ld(e) {
    e[Ui] = void 0;
  }
  var Bd = /* @__PURE__ */ new Set(), kd = {};
  function Yl(e, t) {
    wa(e, t), wa(e + "Capture", t);
  }
  function wa(e, t) {
    for (kd[e] = t, e = 0; e < t.length; e++)
      Bd.add(t[e]);
  }
  var ob = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Vd = {}, Yd = {};
  function cb(e) {
    return qc.call(Yd, e) ? !0 : qc.call(Vd, e) ? !1 : ob.test(e) ? Yd[e] = !0 : (Vd[e] = !0, !1);
  }
  var je = !1;
  function qd() {
    var e = je;
    return je = !1, e;
  }
  function Li(e, t, n) {
    if (cb(t))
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
  function Bi(e, t, n) {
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
  function Dn(e, t, n, l) {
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
  function Gd(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function ub(e, t, n) {
    var l = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var r = l.get, i = l.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return r.call(this);
        },
        set: function(s) {
          n = "" + s, i.call(this, s);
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
  function Jc(e) {
    if (!e._valueTracker) {
      var t = Gd(e) ? "checked" : "value";
      e._valueTracker = ub(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Xd(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), l = "";
    return e && (l = Gd(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== n ? (t.setValue(e), !0) : !1;
  }
  var sb = /[\n"\\]/g;
  function Pt(e) {
    return e.replace(
      sb,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Pc(e, t, n, l, r, i, s, h) {
    e.name = "", s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.type = s : e.removeAttribute("type"), t != null ? s === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Vt(t)) : e.value !== "" + Vt(t) && (e.value = "" + Vt(t)) : s !== "submit" && s !== "reset" || e.removeAttribute("value"), t != null ? s === "number" && e.value == t ? Ic(e, Vt(e.value)) : Ic(e, Vt(t)) : n != null ? Ic(e, Vt(n)) : l != null && e.removeAttribute("value"), r == null && i != null && (e.defaultChecked = !!i), r != null && (e.checked = r && typeof r != "function" && typeof r != "symbol"), h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" ? e.name = "" + Vt(h) : e.removeAttribute("name");
  }
  function Qd(e, t, n, l, r, i, s, h) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (e.type = i), t != null || n != null) {
      if (!(i !== "submit" && i !== "reset" || t != null)) {
        Jc(e);
        return;
      }
      n = n != null ? "" + Vt(n) : "", t = t != null ? "" + Vt(t) : n, h || t === e.value || (e.value = t), e.defaultValue = t;
    }
    l = l ?? r, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = h ? e.checked : !!l, e.defaultChecked = !!l, s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.name = s), Jc(e);
  }
  function Ic(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Sa(e, t, n, l) {
    if (e = e.options, t) {
      t = {};
      for (var r = 0; r < n.length; r++)
        t["$" + n[r]] = !0;
      for (n = 0; n < e.length; n++)
        r = t.hasOwnProperty("$" + e[n].value), e[n].selected !== r && (e[n].selected = r), r && l && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + Vt(n), t = null, r = 0; r < e.length; r++) {
        if (e[r].value === n) {
          e[r].selected = !0, l && (e[r].defaultSelected = !0);
          return;
        }
        t !== null || e[r].disabled || (t = e[r]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Zd(e, t, n) {
    if (t != null && (t = "" + Vt(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + Vt(n) : "";
  }
  function Kd(e, t, n, l) {
    if (t == null) {
      if (l != null) {
        if (n != null) throw Error(c(92));
        if (W(l)) {
          if (1 < l.length) throw Error(c(93));
          l = l[0];
        }
        n = l;
      }
      n == null && (n = ""), t = n;
    }
    n = Vt(t), e.defaultValue = n, l = e.textContent, l === n && l !== "" && l !== null && (e.value = l), Jc(e);
  }
  function Ea(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var fb = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Jd(e, t, n) {
    var l = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, n) : typeof n != "number" || n === 0 || fb.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function Pd(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(c(62));
    if (e = e.style, n != null) {
      for (var l in n)
        !n.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "", je = !0);
      for (var r in t)
        l = t[r], t.hasOwnProperty(r) && n[r] !== l && (Jd(e, r, l), je = !0);
    } else
      for (var i in t)
        t.hasOwnProperty(i) && Jd(e, i, t[i]);
  }
  function Fc(e) {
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
  var db = /* @__PURE__ */ new Map([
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
  ]), mb = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function ki(e) {
    return mb.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function gn() {
  }
  var $c = null;
  function Wc(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Ca = null, _a = null;
  function Id(e) {
    var t = ba(e);
    if (t && (e = t.stateNode)) {
      var n = e[Rt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Pc(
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
                var r = l[Rt] || null;
                if (!r) throw Error(c(90));
                Pc(
                  l,
                  r.value,
                  r.defaultValue,
                  r.defaultValue,
                  r.checked,
                  r.defaultChecked,
                  r.type,
                  r.name
                );
              }
            }
            for (t = 0; t < n.length; t++)
              l = n[t], l.form === e.form && Xd(l);
          }
          break e;
        case "textarea":
          Zd(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && Sa(e, !!n.multiple, t, !1);
      }
    }
  }
  var eu = !1;
  function Fd(e, t, n) {
    if (eu) return e(t, n);
    eu = !0;
    try {
      var l = e(t);
      return l;
    } finally {
      if (eu = !1, (Ca !== null || _a !== null) && (Vo(), Ca && (t = Ca, e = _a, _a = Ca = null, Id(t), e)))
        for (t = 0; t < e.length; t++) Id(e[t]);
    }
  }
  function Tr(e, t) {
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
  var jn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), tu = !1;
  if (jn)
    try {
      var Nr = {};
      Object.defineProperty(Nr, "passive", {
        get: function() {
          tu = !0;
        }
      }), window.addEventListener("test", Nr, Nr), window.removeEventListener("test", Nr, Nr);
    } catch {
      tu = !1;
    }
  var rl = null, nu = null, Vi = null;
  function $d() {
    if (Vi) return Vi;
    var e, t = nu, n = t.length, l, r = "value" in rl ? rl.value : rl.textContent, i = r.length;
    for (e = 0; e < n && t[e] === r[e]; e++) ;
    var s = n - e;
    for (l = 1; l <= s && t[n - l] === r[i - l]; l++) ;
    return Vi = r.slice(e, 1 < l ? 1 - l : void 0);
  }
  function Yi(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function qi() {
    return !0;
  }
  function Wd() {
    return !1;
  }
  function _t(e) {
    function t(n, l, r, i, s) {
      this._reactName = n, this._targetInst = r, this.type = l, this.nativeEvent = i, this.target = s, this.currentTarget = null;
      for (var h in e)
        e.hasOwnProperty(h) && (n = e[h], this[h] = n ? n(i) : i[h]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? qi : Wd, this.isPropagationStopped = Wd, this;
    }
    return Y(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = qi);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = qi);
      },
      persist: function() {
      },
      isPersistent: qi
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
  }, Gi = _t(il), Or = Y({}, il, { view: 0, detail: 0 }), hb = _t(Or), lu, au, Ar, Xi = Y({}, Or, {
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
    getModifierState: iu,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Ar && (Ar && e.type === "mousemove" ? (lu = e.screenX - Ar.screenX, au = e.screenY - Ar.screenY) : au = lu = 0, Ar = e), lu);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : au;
    }
  }), em = _t(Xi), gb = Y({}, Xi, { dataTransfer: 0 }), vb = _t(gb), pb = Y({}, Or, { relatedTarget: 0 }), ru = _t(pb), yb = Y({}, il, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), bb = _t(yb), xb = Y({}, il, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), wb = _t(xb), Sb = Y({}, il, { data: 0 }), tm = _t(Sb), Eb = {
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
  }, Cb = {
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
  }, _b = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Tb(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = _b[e]) ? !!t[e] : !1;
  }
  function iu() {
    return Tb;
  }
  var Nb = Y({}, Or, {
    key: function(e) {
      if (e.key) {
        var t = Eb[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Yi(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Cb[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: iu,
    charCode: function(e) {
      return e.type === "keypress" ? Yi(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Yi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), Ob = _t(Nb), Ab = Y({}, Xi, {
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
  }), nm = _t(Ab), Rb = Y({}, il, { submitter: 0 }), zb = _t(Rb), Mb = Y({}, Or, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: iu
  }), Db = _t(Mb), jb = Y({}, il, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Ub = _t(jb), Hb = Y({}, Xi, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Lb = _t(Hb), Bb = Y({}, il, {
    newState: 0,
    oldState: 0,
    source: 0
  }), kb = _t(Bb), Vb = [9, 13, 27, 32], ou = jn && "CompositionEvent" in window, Rr = null;
  jn && "documentMode" in document && (Rr = document.documentMode);
  var Yb = jn && "TextEvent" in window && !Rr, lm = jn && (!ou || Rr && 8 < Rr && 11 >= Rr), am = " ", rm = !1;
  function im(e, t) {
    switch (e) {
      case "keyup":
        return Vb.indexOf(t.keyCode) !== -1;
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
  var Ta = !1;
  function qb(e, t) {
    switch (e) {
      case "compositionend":
        return om(t);
      case "keypress":
        return t.which !== 32 ? null : (rm = !0, am);
      case "textInput":
        return e = t.data, e === am && rm ? null : e;
      default:
        return null;
    }
  }
  function Gb(e, t) {
    if (Ta)
      return e === "compositionend" || !ou && im(e, t) ? (e = $d(), Vi = nu = rl = null, Ta = !1, e) : null;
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
        return lm && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Xb = {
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
  function cm(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Xb[e.type] : t === "textarea";
  }
  function um(e, t, n, l) {
    Ca ? _a ? _a.push(l) : _a = [l] : Ca = l, t = Zo(t, "onChange"), 0 < t.length && (n = new Gi(
      "onChange",
      "change",
      null,
      n,
      l
    ), e.push({ event: n, listeners: t }));
  }
  var zr = null, Mr = null;
  function Qb(e) {
    Ig(e, 0);
  }
  function Qi(e) {
    var t = _r(e);
    if (Xd(t)) return e;
  }
  function sm(e, t) {
    if (e === "change") return t;
  }
  var fm = !1;
  if (jn) {
    var cu;
    if (jn) {
      var uu = "oninput" in document;
      if (!uu) {
        var dm = document.createElement("div");
        dm.setAttribute("oninput", "return;"), uu = typeof dm.oninput == "function";
      }
      cu = uu;
    } else cu = !1;
    fm = cu && (!document.documentMode || 9 < document.documentMode);
  }
  function mm() {
    zr && (zr.detachEvent("onpropertychange", hm), Mr = zr = null);
  }
  function hm(e) {
    if (e.propertyName === "value" && Qi(Mr)) {
      var t = [];
      um(
        t,
        Mr,
        e,
        Wc(e)
      ), Fd(Qb, t);
    }
  }
  function Zb(e, t, n) {
    e === "focusin" ? (mm(), zr = t, Mr = n, zr.attachEvent("onpropertychange", hm)) : e === "focusout" && mm();
  }
  function Kb(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Qi(Mr);
  }
  function Jb(e, t) {
    if (e === "click") return Qi(t);
  }
  function Pb(e, t) {
    if (e === "input" || e === "change")
      return Qi(t);
  }
  function Ib(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Yt = typeof Object.is == "function" ? Object.is : Ib;
  function Dr(e, t) {
    if (Yt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), l = Object.keys(t);
    if (n.length !== l.length) return !1;
    for (l = 0; l < n.length; l++) {
      var r = n[l];
      if (!qc.call(t, r) || !Yt(e[r], t[r]))
        return !1;
    }
    return !0;
  }
  function su(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function gm(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function vm(e, t) {
    var n = gm(e);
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
      n = gm(n);
    }
  }
  function pm(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? pm(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function ym(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = su(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = su(e.document);
    }
    return t;
  }
  function fu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var Fb = jn && "documentMode" in document && 11 >= document.documentMode, Na = null, du = null, jr = null, mu = !1;
  function bm(e, t, n) {
    var l = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    mu || Na == null || Na !== su(l) || (l = Na, "selectionStart" in l && fu(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), jr && Dr(jr, l) || (jr = l, l = Zo(du, "onSelect"), 0 < l.length && (t = new Gi(
      "onSelect",
      "select",
      null,
      t,
      n
    ), e.push({ event: t, listeners: l }), t.target = Na)));
  }
  function ql(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Oa = {
    animationend: ql("Animation", "AnimationEnd"),
    animationiteration: ql("Animation", "AnimationIteration"),
    animationstart: ql("Animation", "AnimationStart"),
    transitionrun: ql("Transition", "TransitionRun"),
    transitionstart: ql("Transition", "TransitionStart"),
    transitioncancel: ql("Transition", "TransitionCancel"),
    transitionend: ql("Transition", "TransitionEnd")
  }, hu = {}, xm = {};
  jn && (xm = document.createElement("div").style, "AnimationEvent" in window || (delete Oa.animationend.animation, delete Oa.animationiteration.animation, delete Oa.animationstart.animation), "TransitionEvent" in window || delete Oa.transitionend.transition);
  function Gl(e) {
    if (hu[e]) return hu[e];
    if (!Oa[e]) return e;
    var t = Oa[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in xm)
        return hu[e] = t[n];
    return e;
  }
  var wm = Gl("animationend"), Sm = Gl("animationiteration"), Em = Gl("animationstart"), $b = Gl("transitionrun"), Wb = Gl("transitionstart"), e1 = Gl("transitioncancel"), Cm = Gl("transitionend"), _m = /* @__PURE__ */ new Map(), gu = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  gu.push("scrollEnd");
  function rn(e, t) {
    _m.set(e, t), Yl(t, [e]);
  }
  var t1 = 0;
  function Un(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = sn.identifierPrefix;
    var n = t1++;
    return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
  }
  function Tm(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, n = Ja;
    if (n !== null)
      for (var l = 0; l < n.length; l++) {
        var r = e[n[l]];
        if (r != null) {
          if (r === "none") return "none";
          t = t == null ? r : t + (" " + r);
        }
      }
    return t ?? e.default;
  }
  function Hn(e, t) {
    return e = Tm(e), t = Tm(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var Zi = typeof reportError == "function" ? reportError : function(e) {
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
  }, It = [], Aa = 0, vu = 0;
  function Ki() {
    for (var e = Aa, t = vu = Aa = 0; t < e; ) {
      var n = It[t];
      It[t++] = null;
      var l = It[t];
      It[t++] = null;
      var r = It[t];
      It[t++] = null;
      var i = It[t];
      if (It[t++] = null, l !== null && r !== null) {
        var s = l.pending;
        s === null ? r.next = r : (r.next = s.next, s.next = r), l.pending = r;
      }
      i !== 0 && Nm(n, r, i);
    }
  }
  function Ji(e, t, n, l) {
    It[Aa++] = e, It[Aa++] = t, It[Aa++] = n, It[Aa++] = l, vu |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function pu(e, t, n, l) {
    return Ji(e, t, n, l), Pi(e);
  }
  function Xl(e, t) {
    return Ji(e, null, null, t), Pi(e);
  }
  function Nm(e, t, n) {
    e.lanes |= n;
    var l = e.alternate;
    l !== null && (l.lanes |= n);
    for (var r = !1, i = e.return; i !== null; )
      i.childLanes |= n, l = i.alternate, l !== null && (l.childLanes |= n), i.tag === 22 && (e = i.stateNode, e === null || e._visibility & 1 || (r = !0)), e = i, i = i.return;
    return e.tag === 3 ? (i = e.stateNode, r && t !== null && (r = 31 - kt(n), e = i.hiddenUpdates, l = e[r], l === null ? e[r] = [t] : l.push(t), t.lane = n | 536870912), i) : null;
  }
  function Pi(e) {
    if (50 < ni)
      throw ni = 0, ko = null, Error(c(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Ra = {};
  function n1(e, t, n, l) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function zt(e, t, n, l) {
    return new n1(e, t, n, l);
  }
  function yu(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Ln(e, t) {
    var n = e.alternate;
    return n === null ? (n = zt(
      e.tag,
      t,
      e.key,
      e.mode
    ), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
  }
  function Om(e, t) {
    e.flags &= 1206910978;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Ii(e, t, n, l, r, i) {
    var s = 0;
    if (l = e, typeof l == "function") yu(l) && (s = 1);
    else if (typeof l == "string")
      s = Rx(
        e,
        n,
        hn.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (l) {
        case we:
          return e = zt(31, n, t, r), e.elementType = we, e.lanes = i, e;
        case te:
          return Ql(n.children, r, i, t);
        case ne:
          s = 8, r |= 24;
          break;
        case ge:
          return e = zt(12, n, t, r | 2), e.elementType = ge, e.lanes = i, e;
        case F:
          return e = zt(13, n, t, r), e.elementType = F, e.lanes = i, e;
        case P:
          return e = zt(19, n, t, r), e.elementType = P, e.lanes = i, e;
        case De:
        case T:
          return e = r | 32, e = zt(30, n, t, e), e.elementType = T, e.lanes = i, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof l == "object" && l !== null)
            switch (l.$$typeof) {
              case me:
                s = 10;
                break e;
              case ve:
                s = 9;
                break e;
              case Q:
                s = 11;
                break e;
              case ie:
                s = 14;
                break e;
              case G:
                s = 16, l = null;
                break e;
            }
          s = 29, n = Error(
            c(130, e === null ? "null" : typeof e, "")
          ), l = null;
      }
    return t = zt(s, n, t, r), t.elementType = e, t.type = l, t.lanes = i, t;
  }
  function Ql(e, t, n, l) {
    return e = zt(7, e, l, t), e.lanes = n, e;
  }
  function bu(e, t, n) {
    return e = zt(6, e, null, t), e.lanes = n, e;
  }
  function Am(e) {
    var t = zt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function xu(e, t, n) {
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
  var Rm = /* @__PURE__ */ new WeakMap();
  function Ft(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = Rm.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: Cd(t)
      }, Rm.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Cd(t)
    };
  }
  var za = [], Ma = 0, Fi = null, Ur = 0, $t = [], Wt = 0, ol = null, vn = 1, pn = "";
  function Bn(e, t) {
    za[Ma++] = Ur, za[Ma++] = Fi, Fi = e, Ur = t;
  }
  function zm(e, t, n) {
    $t[Wt++] = vn, $t[Wt++] = pn, $t[Wt++] = ol, ol = e;
    var l = vn;
    e = pn;
    var r = 32 - kt(l) - 1;
    l &= ~(1 << r), n += 1;
    var i = 32 - kt(t) + r;
    if (30 < i) {
      var s = r - r % 5;
      i = (l & (1 << s) - 1).toString(32), l >>= s, r -= s, vn = 1 << 32 - kt(t) + r | n << r | l, pn = i + e;
    } else
      vn = 1 << i | n << r | l, pn = e;
  }
  function $i(e) {
    e.return !== null && (Bn(e, 1), zm(e, 1, 0));
  }
  function wu(e) {
    for (; e === Fi; )
      Fi = za[--Ma], za[Ma] = null, Ur = za[--Ma], za[Ma] = null;
    for (; e === ol; )
      ol = $t[--Wt], $t[Wt] = null, pn = $t[--Wt], $t[Wt] = null, vn = $t[--Wt], $t[Wt] = null;
  }
  function Mm(e, t) {
    $t[Wt++] = vn, $t[Wt++] = pn, $t[Wt++] = ol, vn = t.id, pn = t.overflow, ol = e;
  }
  var dt = null, Xe = null, Ce = !1, cl = null, en = !1, Su = Error(c(519));
  function ul(e) {
    var t = Error(
      c(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Hr(Ft(t, e)), Su;
  }
  function Dm(e) {
    var t = e.stateNode, n = e.type, l = e.memoizedProps;
    switch (t[vt] = e, t[Rt] = l, n) {
      case "dialog":
        Ne("cancel", t), Ne("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Ne("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < ai.length; n++)
          Ne(ai[n], t);
        break;
      case "source":
        Ne("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Ne("error", t), Ne("load", t);
        break;
      case "details":
        Ne("toggle", t);
        break;
      case "input":
        Ne("invalid", t), Qd(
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
        Ne("invalid", t);
        break;
      case "textarea":
        Ne("invalid", t), Kd(t, l.value, l.defaultValue, l.children);
    }
    n = l.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || l.suppressHydrationWarning === !0 || e0(t.textContent, n) ? (l.popover != null && (Ne("beforetoggle", t), Ne("toggle", t)), l.onScroll != null && Ne("scroll", t), l.onScrollEnd != null && Ne("scrollend", t), l.onClick != null && (t.onclick = gn), t = !0) : t = !1, t || ul(e, !0);
  }
  function Wi(e) {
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
  function Da(e) {
    if (e !== dt) return !1;
    if (!Ce) return Wi(e), Ce = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || $s(e.type, e.memoizedProps)), n = !n), n && Xe && ul(e), Wi(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(317));
      Xe = b0(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(317));
      Xe = b0(e);
    } else
      t === 27 ? (t = Xe, _l(e.type) ? (e = cf, cf = null, Xe = e) : Xe = t) : Xe = dt ? nn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Zl() {
    Xe = dt = null, Ce = !1;
  }
  function Eu() {
    var e = cl;
    return e !== null && (jt === null ? jt = e : jt.push.apply(
      jt,
      e
    ), cl = null), e;
  }
  function Hr(e) {
    cl === null ? cl = [e] : cl.push(e);
  }
  var Cu = At(null), Kl = null, kn = null;
  function sl(e, t, n) {
    Le(Cu, t._currentValue), t._currentValue = n;
  }
  function Vn(e) {
    e._currentValue = Cu.current, Fe(Cu);
  }
  function eo(e, t, n) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function _u(e, t, n, l) {
    var r = e.child;
    for (r !== null && (r.return = e); r !== null; ) {
      var i = r.dependencies;
      if (i !== null) {
        var s = r.child;
        i = i.firstContext;
        e: for (; i !== null; ) {
          var h = i;
          i = r;
          for (var E = 0; E < t.length; E++)
            if (h.context === t[E]) {
              i.lanes |= n, h = i.alternate, h !== null && (h.lanes |= n), eo(
                i.return,
                n,
                e
              ), l || (s = null);
              break e;
            }
          i = h.next;
        }
      } else if (r.tag === 18) {
        if (s = r.return, s === null) throw Error(c(341));
        s.lanes |= n, i = s.alternate, i !== null && (i.lanes |= n), eo(s, n, e), s = null;
      } else
        r.tag === 13 && r.memoizedState !== null && r.memoizedState.dehydrated === null ? (r.lanes |= n, s = r.alternate, s !== null && (s.lanes |= n), eo(
          r.return,
          n,
          e
        ), s = r.child, s = s !== null ? s.sibling : null) : s = r.child;
      if (s !== null) s.return = r;
      else
        for (s = r; s !== null; ) {
          if (s === e) {
            s = null;
            break;
          }
          if (r = s.sibling, r !== null) {
            r.return = s.return, s = r;
            break;
          }
          s = s.return;
        }
      r = s;
    }
  }
  function Jl(e, t, n, l) {
    e = null;
    for (var r = t, i = !1; r !== null; ) {
      if (!i) {
        if ((r.flags & 524288) !== 0) i = !0;
        else if ((r.flags & 262144) !== 0) break;
      }
      if (r.tag === 10) {
        var s = r.alternate;
        if (s === null) throw Error(c(387));
        if (s = s.memoizedProps, s !== null) {
          var h = r.type;
          Yt(r.pendingProps.value, s.value) || (e !== null ? e.push(h) : e = [h]);
        }
      } else if (r === Ni.current) {
        if (s = r.alternate, s === null) throw Error(c(387));
        s.memoizedState.memoizedState !== r.memoizedState.memoizedState && (e !== null ? e.push(ar) : e = [ar]);
      }
      r = r.return;
    }
    return e !== null && _u(
      t,
      e,
      n,
      l
    ), t.flags |= 262144, e !== null;
  }
  function to(e) {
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
  function Pl(e) {
    Kl = e, kn = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function pt(e) {
    return jm(Kl, e);
  }
  function no(e, t) {
    return Kl === null && Pl(e), jm(e, t);
  }
  function jm(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, kn === null) {
      if (e === null) throw Error(c(308));
      kn = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else kn = kn.next = t;
    return n;
  }
  var l1 = typeof AbortController < "u" ? AbortController : function() {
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
  }, a1 = a.unstable_scheduleCallback, r1 = a.unstable_NormalPriority, tt = {
    $$typeof: me,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Tu() {
    return {
      controller: new l1(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Lr(e) {
    e.refCount--, e.refCount === 0 && a1(r1, function() {
      e.controller.abort();
    });
  }
  function Um(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var n = e.transitionTypes;
      for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var l = t[e];
        n.indexOf(l) === -1 && n.push(l);
      }
    }
  }
  var Br = null;
  function i1(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var kr = null, Nu = 0, Il = 0, ja = null;
  function o1(e, t) {
    if (kr === null) {
      var n = kr = [];
      Nu = 0, Il = Gs(), ja = {
        status: "pending",
        value: void 0,
        then: function(l) {
          n.push(l);
        }
      };
    }
    return Nu++, t.then(Hm, Hm), t;
  }
  function Hm() {
    if (--Nu === 0 && (Br = null, kr !== null)) {
      ja !== null && (ja.status = "fulfilled");
      var e = kr;
      kr = null, Il = 0, ja = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function c1(e, t) {
    var n = [], l = {
      status: "pending",
      value: null,
      reason: null,
      then: function(r) {
        n.push(r);
      }
    };
    return e.then(
      function() {
        l.status = "fulfilled", l.value = t;
        for (var r = 0; r < n.length; r++) (0, n[r])(t);
      },
      function(r) {
        for (l.status = "rejected", l.reason = r, r = 0; r < n.length; r++)
          (0, n[r])(void 0);
      }
    ), l;
  }
  var Lm = $.S;
  $.S = function(e, t) {
    if (Ag = Lt(), typeof t == "object" && t !== null && typeof t.then == "function" && o1(e, t), Br !== null)
      for (var n = $a; n !== null; )
        Um(n, Br), n = n.next;
    if (n = e.types, n !== null) {
      for (var l = $a; l !== null; )
        Um(l, n), l = l.next;
      if (Il !== 0) {
        l = Br, l === null && (l = Br = []);
        for (var r = 0; r < n.length; r++) {
          var i = n[r];
          l.indexOf(i) === -1 && l.push(i);
        }
      }
    }
    Lm !== null && Lm(e, t);
  };
  var Fl = At(null);
  function Ou() {
    var e = Fl.current;
    return e !== null ? e : Ge.pooledCache;
  }
  function lo(e, t) {
    t === null ? Le(Fl, Fl.current) : Le(Fl, t.pool);
  }
  function Bm() {
    var e = Ou();
    return e === null ? null : { parent: tt._currentValue, pool: e };
  }
  var Ua = Error(c(460)), Au = Error(c(474)), ao = Error(c(542)), ro = { then: function() {
  } };
  function km(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Vm(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(gn, gn), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, qm(e), e === void 0 && !("reason" in t) ? Error(c(600)) : e;
      default:
        if (typeof t.status == "string") t.then(gn, gn);
        else {
          if (e = Ge, e !== null && 100 < e.shellSuspendCounter)
            throw Error(c(482));
          e = t, e.status = "pending", e.then(
            function(l) {
              if (t.status === "pending") {
                var r = t;
                r.status = "fulfilled", r.value = l;
              }
            },
            function(l) {
              if (t.status === "pending") {
                var r = t;
                r.status = "rejected", r.reason = l;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, qm(e), e;
        }
        throw Wl = t, Ua;
    }
  }
  function $l(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (Wl = n, Ua) : n;
    }
  }
  var Wl = null;
  function Ym() {
    if (Wl === null) throw Error(c(459));
    var e = Wl;
    return Wl = null, e;
  }
  function qm(e) {
    if (e === Ua || e === ao)
      throw Error(c(483));
  }
  var Ha = null, Vr = 0;
  function io(e) {
    var t = Vr;
    return Vr += 1, Ha === null && (Ha = []), Vm(Ha, e, t);
  }
  function fl(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function oo(e, t) {
    throw t.$$typeof === V ? Error(c(525)) : (e = Object.prototype.toString.call(t), Error(
      c(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Gm(e) {
    function t(R, _) {
      if (e) {
        var U = R.deletions;
        U === null ? (R.deletions = [_], R.flags |= 16) : U.push(_);
      }
    }
    function n(R, _) {
      if (!e) return null;
      for (; _ !== null; )
        t(R, _), _ = _.sibling;
      return null;
    }
    function l(R) {
      for (var _ = /* @__PURE__ */ new Map(); R !== null; )
        R.key === null ? _.set(R.index, R) : _.set(R.key, R), R = R.sibling;
      return _;
    }
    function r(R, _) {
      return R = Ln(R, _), R.index = 0, R.sibling = null, R;
    }
    function i(R, _, U) {
      return R.index = U, e ? (U = R.alternate, U !== null ? (U = U.index, U < _ ? (R.flags |= 2, _) : U) : (R.flags |= 134217730, _)) : (R.flags |= 1048576, _);
    }
    function s(R) {
      return e && R.alternate === null && (R.flags |= 134217730), R;
    }
    function h(R, _, U, Z) {
      return _ === null || _.tag !== 6 ? (_ = bu(U, R.mode, Z), _.return = R, _) : (_ = r(_, U), _.return = R, _);
    }
    function E(R, _, U, Z) {
      var oe = U.type;
      return oe === te ? (R = k(
        R,
        _,
        U.props.children,
        Z,
        U.key
      ), fl(R, U), R) : _ !== null && (_.elementType === oe || typeof oe == "object" && oe !== null && oe.$$typeof === G && $l(oe) === _.type) ? (_ = r(_, U.props), fl(_, U), _.return = R, _) : (_ = Ii(
        U.type,
        U.key,
        U.props,
        null,
        R.mode,
        Z
      ), fl(_, U), _.return = R, _);
    }
    function z(R, _, U, Z) {
      return _ === null || _.tag !== 4 || _.stateNode.containerInfo !== U.containerInfo || _.stateNode.implementation !== U.implementation ? (_ = xu(U, R.mode, Z), _.return = R, _) : (_ = r(_, U.children || []), _.return = R, _);
    }
    function k(R, _, U, Z, oe) {
      return _ === null || _.tag !== 7 ? (_ = Ql(
        U,
        R.mode,
        Z,
        oe
      ), _.return = R, _) : (_ = r(_, U), _.return = R, _);
    }
    function K(R, _, U) {
      if (typeof _ == "string" && _ !== "" || typeof _ == "number" || typeof _ == "bigint")
        return _ = bu(
          "" + _,
          R.mode,
          U
        ), _.return = R, _;
      if (typeof _ == "object" && _ !== null) {
        switch (_.$$typeof) {
          case le:
            return U = Ii(
              _.type,
              _.key,
              _.props,
              null,
              R.mode,
              U
            ), fl(U, _), U.return = R, U;
          case ue:
            return _ = xu(
              _,
              R.mode,
              U
            ), _.return = R, _;
          case G:
            return _ = $l(_), K(R, _, U);
        }
        if (W(_) || ae(_))
          return _ = Ql(
            _,
            R.mode,
            U,
            null
          ), _.return = R, _;
        if (typeof _.then == "function")
          return K(R, io(_), U);
        if (_.$$typeof === me)
          return K(
            R,
            no(R, _),
            U
          );
        oo(R, _);
      }
      return null;
    }
    function A(R, _, U, Z) {
      var oe = _ !== null ? _.key : null;
      if (typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint")
        return oe !== null ? null : h(R, _, "" + U, Z);
      if (typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case le:
            return U.key === oe ? E(R, _, U, Z) : null;
          case ue:
            return U.key === oe ? z(R, _, U, Z) : null;
          case G:
            return U = $l(U), A(R, _, U, Z);
        }
        if (W(U) || ae(U))
          return oe !== null ? null : k(R, _, U, Z, null);
        if (typeof U.then == "function")
          return A(
            R,
            _,
            io(U),
            Z
          );
        if (U.$$typeof === me)
          return A(
            R,
            _,
            no(R, U),
            Z
          );
        oo(R, U);
      }
      return null;
    }
    function H(R, _, U, Z, oe) {
      if (typeof Z == "string" && Z !== "" || typeof Z == "number" || typeof Z == "bigint")
        return R = R.get(U) || null, h(_, R, "" + Z, oe);
      if (typeof Z == "object" && Z !== null) {
        switch (Z.$$typeof) {
          case le:
            return R = R.get(
              Z.key === null ? U : Z.key
            ) || null, E(_, R, Z, oe);
          case ue:
            return R = R.get(
              Z.key === null ? U : Z.key
            ) || null, z(_, R, Z, oe);
          case G:
            return Z = $l(Z), H(
              R,
              _,
              U,
              Z,
              oe
            );
        }
        if (W(Z) || ae(Z))
          return R = R.get(U) || null, k(_, R, Z, oe, null);
        if (typeof Z.then == "function")
          return H(
            R,
            _,
            U,
            io(Z),
            oe
          );
        if (Z.$$typeof === me)
          return H(
            R,
            _,
            U,
            no(_, Z),
            oe
          );
        oo(_, Z);
      }
      return null;
    }
    function ee(R, _, U, Z) {
      for (var oe = null, Re = null, he = _, pe = _ = 0, at = null; he !== null && pe < U.length; pe++) {
        he.index > pe ? (at = he, he = null) : at = he.sibling;
        var Me = A(
          R,
          he,
          U[pe],
          Z
        );
        if (Me === null) {
          he === null && (he = at);
          break;
        }
        e && he && Me.alternate === null && t(R, he), _ = i(Me, _, pe), Re === null ? oe = Me : Re.sibling = Me, Re = Me, he = at;
      }
      if (pe === U.length)
        return n(R, he), Ce && Bn(R, pe), oe;
      if (he === null) {
        for (; pe < U.length; pe++)
          he = K(R, U[pe], Z), he !== null && (_ = i(
            he,
            _,
            pe
          ), Re === null ? oe = he : Re.sibling = he, Re = he);
        return Ce && Bn(R, pe), oe;
      }
      for (he = l(he); pe < U.length; pe++)
        at = H(
          he,
          R,
          pe,
          U[pe],
          Z
        ), at !== null && (e && (Me = at.alternate, Me !== null && he.delete(Me.key === null ? pe : Me.key)), _ = i(
          at,
          _,
          pe
        ), Re === null ? oe = at : Re.sibling = at, Re = at);
      return e && he.forEach(function(Rl) {
        return t(R, Rl);
      }), Ce && Bn(R, pe), oe;
    }
    function fe(R, _, U, Z) {
      if (U == null) throw Error(c(151));
      for (var oe = null, Re = null, he = _, pe = _ = 0, at = null, Me = U.next(); he !== null && !Me.done; pe++, Me = U.next()) {
        he.index > pe ? (at = he, he = null) : at = he.sibling;
        var Rl = A(R, he, Me.value, Z);
        if (Rl === null) {
          he === null && (he = at);
          break;
        }
        e && he && Rl.alternate === null && t(R, he), _ = i(Rl, _, pe), Re === null ? oe = Rl : Re.sibling = Rl, Re = Rl, he = at;
      }
      if (Me.done)
        return n(R, he), Ce && Bn(R, pe), oe;
      if (he === null) {
        for (; !Me.done; pe++, Me = U.next())
          Me = K(R, Me.value, Z), Me !== null && (_ = i(Me, _, pe), Re === null ? oe = Me : Re.sibling = Me, Re = Me);
        return Ce && Bn(R, pe), oe;
      }
      for (he = l(he); !Me.done; pe++, Me = U.next())
        Me = H(he, R, pe, Me.value, Z), Me !== null && (e && (at = Me.alternate, at !== null && he.delete(
          at.key === null ? pe : at.key
        )), _ = i(Me, _, pe), Re === null ? oe = Me : Re.sibling = Me, Re = Me);
      return e && he.forEach(function(qx) {
        return t(R, qx);
      }), Ce && Bn(R, pe), oe;
    }
    function Ee(R, _, U, Z) {
      if (typeof U == "object" && U !== null && U.type === te && U.key === null && U.props.ref === void 0 && (U = U.props.children), typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case le:
            e: {
              for (var oe = U.key; _ !== null; ) {
                if (_.key === oe) {
                  if (oe = U.type, oe === te) {
                    if (_.tag === 7) {
                      n(
                        R,
                        _.sibling
                      ), Z = r(
                        _,
                        U.props.children
                      ), fl(Z, U), Z.return = R, R = Z;
                      break e;
                    }
                  } else if (_.elementType === oe || typeof oe == "object" && oe !== null && oe.$$typeof === G && $l(oe) === _.type) {
                    n(
                      R,
                      _.sibling
                    ), Z = r(_, U.props), fl(Z, U), Z.return = R, R = Z;
                    break e;
                  }
                  n(R, _);
                  break;
                } else t(R, _);
                _ = _.sibling;
              }
              U.type === te ? (Z = Ql(
                U.props.children,
                R.mode,
                Z,
                U.key
              ), fl(Z, U), Z.return = R, R = Z) : (Z = Ii(
                U.type,
                U.key,
                U.props,
                null,
                R.mode,
                Z
              ), fl(Z, U), Z.return = R, R = Z);
            }
            return s(R);
          case ue:
            e: {
              for (oe = U.key; _ !== null; ) {
                if (_.key === oe)
                  if (_.tag === 4 && _.stateNode.containerInfo === U.containerInfo && _.stateNode.implementation === U.implementation) {
                    n(
                      R,
                      _.sibling
                    ), Z = r(_, U.children || []), Z.return = R, R = Z;
                    break e;
                  } else {
                    n(R, _);
                    break;
                  }
                else t(R, _);
                _ = _.sibling;
              }
              Z = xu(U, R.mode, Z), Z.return = R, R = Z;
            }
            return s(R);
          case G:
            return U = $l(U), Ee(
              R,
              _,
              U,
              Z
            );
        }
        if (W(U))
          return ee(
            R,
            _,
            U,
            Z
          );
        if (ae(U)) {
          if (oe = ae(U), typeof oe != "function") throw Error(c(150));
          return U = oe.call(U), fe(
            R,
            _,
            U,
            Z
          );
        }
        if (typeof U.then == "function")
          return Ee(
            R,
            _,
            io(U),
            Z
          );
        if (U.$$typeof === me)
          return Ee(
            R,
            _,
            no(R, U),
            Z
          );
        oo(R, U);
      }
      return typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint" ? (U = "" + U, _ !== null && _.tag === 6 ? (n(R, _.sibling), Z = r(_, U), Z.return = R, R = Z) : (n(R, _), Z = bu(U, R.mode, Z), Z.return = R, R = Z), s(R)) : n(R, _);
    }
    return function(R, _, U, Z) {
      try {
        Vr = 0;
        var oe = Ee(
          R,
          _,
          U,
          Z
        );
        return Ha = null, oe;
      } catch (he) {
        if (he === Ua || he === ao) throw he;
        var Re = zt(29, he, null, R.mode);
        return Re.lanes = Z, Re.return = R, Re;
      } finally {
      }
    };
  }
  var ea = Gm(!0), Xm = Gm(!1), dl = !1;
  function Ru(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function zu(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function ml(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function hl(e, t, n) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (He & 2) !== 0) {
      var r = l.pending;
      return r === null ? t.next = t : (t.next = r.next, r.next = t), l.pending = t, t = Pi(e), Nm(e, null, n), t;
    }
    return Ji(e, l, t, n), Pi(e);
  }
  function Yr(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, n |= l, t.lanes = n, zd(e, n);
    }
  }
  function Mu(e, t) {
    var n = e.updateQueue, l = e.alternate;
    if (l !== null && (l = l.updateQueue, n === l)) {
      var r = null, i = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var s = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          i === null ? r = i = s : i = i.next = s, n = n.next;
        } while (n !== null);
        i === null ? r = i = t : i = i.next = t;
      } else r = i = t;
      n = {
        baseState: l.baseState,
        firstBaseUpdate: r,
        lastBaseUpdate: i,
        shared: l.shared,
        callbacks: l.callbacks
      }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  var Du = !1;
  function qr() {
    if (Du) {
      var e = ja;
      if (e !== null) throw e;
    }
  }
  function Gr(e, t, n, l) {
    Du = !1;
    var r = e.updateQueue;
    dl = !1;
    var i = r.firstBaseUpdate, s = r.lastBaseUpdate, h = r.shared.pending;
    if (h !== null) {
      r.shared.pending = null;
      var E = h, z = E.next;
      E.next = null, s === null ? i = z : s.next = z, s = E;
      var k = e.alternate;
      k !== null && (k = k.updateQueue, h = k.lastBaseUpdate, h !== s && (h === null ? k.firstBaseUpdate = z : h.next = z, k.lastBaseUpdate = E));
    }
    if (i !== null) {
      var K = r.baseState;
      s = 0, k = z = E = null, h = i;
      do {
        var A = h.lane & -536870913, H = A !== h.lane;
        if (H ? (Ae & A) === A : (l & A) === A) {
          A !== 0 && A === Il && (Du = !0), k !== null && (k = k.next = {
            lane: 0,
            tag: h.tag,
            payload: h.payload,
            callback: null,
            next: null
          });
          e: {
            var ee = e, fe = h;
            A = t;
            var Ee = n;
            switch (fe.tag) {
              case 1:
                if (ee = fe.payload, typeof ee == "function") {
                  K = ee.call(Ee, K, A);
                  break e;
                }
                K = ee;
                break e;
              case 3:
                ee.flags = ee.flags & -65537 | 128;
              case 0:
                if (ee = fe.payload, A = typeof ee == "function" ? ee.call(Ee, K, A) : ee, A == null) break e;
                K = Y({}, K, A);
                break e;
              case 2:
                dl = !0;
            }
          }
          A = h.callback, A !== null && (e.flags |= 64, H && (e.flags |= 8192), H = r.callbacks, H === null ? r.callbacks = [A] : H.push(A));
        } else
          H = {
            lane: A,
            tag: h.tag,
            payload: h.payload,
            callback: h.callback,
            next: null
          }, k === null ? (z = k = H, E = K) : k = k.next = H, s |= A;
        if (h = h.next, h === null) {
          if (h = r.shared.pending, h === null)
            break;
          H = h, h = H.next, H.next = null, r.lastBaseUpdate = H, r.shared.pending = null;
        }
      } while (!0);
      k === null && (E = K), r.baseState = E, r.firstBaseUpdate = z, r.lastBaseUpdate = k, i === null && (r.shared.lanes = 0), wl |= s, e.lanes = s, e.memoizedState = K;
    }
  }
  function Qm(e, t) {
    if (typeof e != "function")
      throw Error(c(191, e));
    e.call(t);
  }
  function Zm(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        Qm(n[e], t);
  }
  var gl = At(null), co = At(0);
  function Km(e, t) {
    e = Qn, Le(co, e), Le(gl, t), Qn = e | t.baseLanes;
  }
  function ju() {
    Le(co, Qn), Le(gl, gl.current);
  }
  function Uu() {
    Qn = co.current, Fe(gl), Fe(co);
  }
  var yt = At(null), Ct = null;
  function vl(e) {
    var t = e.alternate;
    Le(bt, bt.current & 1), Le(yt, e), Ct === null && (t === null || gl.current !== null || t.memoizedState !== null) && (Ct = e);
  }
  function Hu(e) {
    Le(bt, bt.current), Le(yt, e), Ct === null && (Ct = e);
  }
  function Jm(e) {
    e.tag === 22 ? (Le(bt, bt.current), Le(yt, e), Ct === null && (Ct = e)) : pl();
  }
  function pl() {
    Le(bt, bt.current), Le(yt, yt.current);
  }
  function qt(e) {
    Fe(yt), Ct === e && (Ct = null), Fe(bt);
  }
  var bt = At(0);
  function Xr(e, t) {
    Le(yt, yt.current), Le(bt, t);
  }
  function Lu(e) {
    Fe(bt), Fe(yt), Ct === e && (Ct = null);
  }
  function uo(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || rf(n) || of(n)))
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
  var Yn = 0, Se = null, qe = null, nt = null, so = !1, La = !1, ta = !1, fo = 0, Qr = 0, Ba = null, u1 = 0;
  function Pe() {
    throw Error(c(321));
  }
  function Bu(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!Yt(e[n], t[n])) return !1;
    return !0;
  }
  function ku(e, t, n, l, r, i) {
    return Yn = i, Se = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, $.H = e === null || e.memoizedState === null ? zh : Mh, ta = !1, i = n(l, r), ta = !1, La && (i = Im(
      t,
      n,
      l,
      r
    )), Pm(e), i;
  }
  function Pm(e) {
    $.H = bo;
    var t = qe !== null && qe.next !== null;
    if (Yn = 0, nt = qe = Se = null, so = !1, Qr = 0, Ba = null, t) throw Error(c(300));
    e === null || lt || (e = e.dependencies, e !== null && to(e) && (lt = !0));
  }
  function Im(e, t, n, l) {
    Se = e;
    var r = 0;
    do {
      if (La && (Ba = null), Qr = 0, La = !1, 25 <= r) throw Error(c(301));
      if (r += 1, nt = qe = null, e.updateQueue != null) {
        var i = e.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      $.H = p1, i = t(n, l);
    } while (La);
    return i;
  }
  function s1() {
    var e = $.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Zr(t) : t, e = e.useState()[0], (qe !== null ? qe.memoizedState : null) !== e && (Se.flags |= 1024), t;
  }
  function Vu() {
    var e = fo !== 0;
    return fo = 0, e;
  }
  function Yu(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function qu(e) {
    if (so) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      so = !1;
    }
    Yn = 0, nt = qe = Se = null, La = !1, Qr = fo = 0, Ba = null;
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
  function mo() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Zr(e) {
    var t = Qr;
    return Qr += 1, Ba === null && (Ba = []), e = Vm(Ba, e, t), t = Se, (nt === null ? t.memoizedState : nt.next) === null && (t = t.alternate, $.H = t === null || t.memoizedState === null ? zh : Mh), e;
  }
  function ho(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Zr(e);
      if (e.$$typeof === X) return;
      if (e.$$typeof === me) return pt(e);
    }
    throw Error(c(438, String(e)));
  }
  function Gu(e) {
    var t = null, n = Se.updateQueue;
    if (n !== null && (t = n.memoCache), t == null) {
      var l = Se.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (t = {
        data: l.data.map(function(r) {
          return r.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = mo(), Se.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), l = 0; l < e; l++)
        n[l] = Ze;
    return t.index++, n;
  }
  function qn(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function go(e) {
    var t = $e();
    return Xu(t, qe, e);
  }
  function Xu(e, t, n) {
    var l = e.queue;
    if (l === null) throw Error(c(311));
    l.lastRenderedReducer = n;
    var r = e.baseQueue, i = l.pending;
    if (i !== null) {
      if (r !== null) {
        var s = r.next;
        r.next = i.next, i.next = s;
      }
      t.baseQueue = r = i, l.pending = null;
    }
    if (i = e.baseState, r === null) e.memoizedState = i;
    else {
      t = r.next;
      var h = s = null, E = null, z = t, k = !1;
      do {
        var K = z.lane & -536870913;
        if (K !== z.lane ? (Ae & K) === K : (Yn & K) === K) {
          var A = z.revertLane;
          if (A === 0)
            E !== null && (E = E.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: z.action,
              hasEagerState: z.hasEagerState,
              eagerState: z.eagerState,
              next: null
            }), K === Il && (k = !0);
          else if ((Yn & A) === A) {
            z = z.next, A === Il && (k = !0);
            continue;
          } else
            K = {
              lane: 0,
              revertLane: z.revertLane,
              gesture: null,
              action: z.action,
              hasEagerState: z.hasEagerState,
              eagerState: z.eagerState,
              next: null
            }, E === null ? (h = E = K, s = i) : E = E.next = K, Se.lanes |= A, wl |= A;
          K = z.action, ta && n(i, K), i = z.hasEagerState ? z.eagerState : n(i, K);
        } else
          A = {
            lane: K,
            revertLane: z.revertLane,
            gesture: z.gesture,
            action: z.action,
            hasEagerState: z.hasEagerState,
            eagerState: z.eagerState,
            next: null
          }, E === null ? (h = E = A, s = i) : E = E.next = A, Se.lanes |= K, wl |= K;
        z = z.next;
      } while (z !== null && z !== t);
      if (E === null ? s = i : E.next = h, !Yt(i, e.memoizedState) && (lt = !0, k && (n = ja, n !== null)))
        throw n;
      e.memoizedState = i, e.baseState = s, e.baseQueue = E, l.lastRenderedState = i;
    }
    return r === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function Qu(e) {
    var t = $e(), n = t.queue;
    if (n === null) throw Error(c(311));
    n.lastRenderedReducer = e;
    var l = n.dispatch, r = n.pending, i = t.memoizedState;
    if (r !== null) {
      n.pending = null;
      var s = r = r.next;
      do
        i = e(i, s.action), s = s.next;
      while (s !== r);
      Yt(i, t.memoizedState) || (lt = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), n.lastRenderedState = i;
    }
    return [i, l];
  }
  function Fm(e, t, n) {
    var l = Se, r = $e(), i = Ce;
    if (i) {
      if (n === void 0) throw Error(c(407));
      n = n();
    } else n = t();
    var s = !Yt(
      (qe || r).memoizedState,
      n
    );
    if (s && (r.memoizedState = n, lt = !0), r = r.queue, Ju(eh.bind(null, l, r, e), [
      e
    ]), e = r.getSnapshot !== t || s || nt !== null && (nt.memoizedState.tag & 1) !== 0, ka(
      e ? 9 : 8,
      { destroy: void 0 },
      Wm.bind(null, l, r, n, t),
      null
    ), e) {
      if (l.flags |= 2048, Ge === null) throw Error(c(349));
      i || (Yn & 127) !== 0 || $m(l, t, n);
    }
    return n;
  }
  function $m(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Se.updateQueue, t === null ? (t = mo(), Se.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Wm(e, t, n, l) {
    t.value = n, t.getSnapshot = l, th(t) && nh(e);
  }
  function eh(e, t, n) {
    return n(function() {
      th(t) && nh(e);
    });
  }
  function th(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Yt(e, n);
    } catch {
      return !0;
    }
  }
  function nh(e) {
    var t = Xl(e, 2);
    t !== null && Ut(t, e, 2);
  }
  function Zu(e) {
    var t = Tt();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), ta) {
        al(!0);
        try {
          n();
        } finally {
          al(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: qn,
      lastRenderedState: e
    }, t;
  }
  function lh(e, t, n, l) {
    return e.baseState = n, Xu(
      e,
      qe,
      typeof l == "function" ? l : qn
    );
  }
  function f1(e, t, n, l, r) {
    if (yo(e)) throw Error(c(485));
    if (e = t.action, e !== null) {
      var i = {
        payload: r,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(s) {
          i.listeners.push(s);
        }
      };
      $.T !== null ? n(!0) : i.isTransition = !1, l(i), n = t.pending, n === null ? (i.next = t.pending = i, ah(t, i)) : (i.next = n.next, t.pending = n.next = i);
    }
  }
  function ah(e, t) {
    var n = t.action, l = t.payload, r = e.state;
    if (t.isTransition) {
      var i = $.T, s = {};
      s.types = i !== null ? i.types : null, $.T = s;
      try {
        var h = n(r, l), E = $.S;
        E !== null && E(s, h), rh(e, t, h);
      } catch (z) {
        Ku(e, t, z);
      } finally {
        i !== null && s.types !== null && (i.types = s.types), $.T = i;
      }
    } else
      try {
        i = n(r, l), rh(e, t, i);
      } catch (z) {
        Ku(e, t, z);
      }
  }
  function rh(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(l) {
        ih(e, t, l);
      },
      function(l) {
        return Ku(e, t, l);
      }
    ) : ih(e, t, n);
  }
  function ih(e, t, n) {
    t.status = "fulfilled", t.value = n, oh(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, ah(e, n)));
  }
  function Ku(e, t, n) {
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
  function ch(e, t) {
    return t;
  }
  function uh(e, t) {
    if (Ce) {
      var n = Ge.formState;
      if (n !== null) {
        e: {
          var l = Se;
          if (Ce) {
            if (Xe) {
              t: {
                for (var r = Xe, i = en; r.nodeType !== 8; ) {
                  if (!i) {
                    r = null;
                    break t;
                  }
                  if (r = nn(
                    r.nextSibling
                  ), r === null) {
                    r = null;
                    break t;
                  }
                }
                i = r.data, r = i === "F!" || i === "F" ? r : null;
              }
              if (r) {
                Xe = nn(
                  r.nextSibling
                ), l = r.data === "F!";
                break e;
              }
            }
            ul(l);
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
      lastRenderedReducer: ch,
      lastRenderedState: t
    }, n.queue = l, n = Oh.bind(
      null,
      Se,
      l
    ), l.dispatch = n, l = Zu(!1), i = Wu.bind(
      null,
      Se,
      !1,
      l.queue
    ), l = Tt(), r = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = r, n = f1.bind(
      null,
      Se,
      r,
      i,
      n
    ), r.dispatch = n, l.memoizedState = e, [t, n, !1];
  }
  function sh(e) {
    var t = $e();
    return fh(t, qe, e);
  }
  function fh(e, t, n) {
    if (t = Xu(
      e,
      t,
      ch
    )[0], e = go(qn)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var l = Zr(t);
      } catch (s) {
        throw s === Ua ? ao : s;
      }
    else l = t;
    t = $e();
    var r = t.queue, i = r.dispatch;
    return n !== t.memoizedState && (Se.flags |= 2048, ka(
      9,
      { destroy: void 0 },
      d1.bind(null, r, n),
      null
    )), [l, i, e];
  }
  function d1(e, t) {
    e.action = t;
  }
  function dh(e) {
    var t = $e(), n = qe;
    if (n !== null)
      return fh(t, n, e);
    $e(), t = t.memoizedState, n = $e();
    var l = n.queue.dispatch;
    return n.memoizedState = e, [t, l, !1];
  }
  function ka(e, t, n, l) {
    return e = { tag: e, create: n, deps: l, inst: t, next: null }, t = Se.updateQueue, t === null && (t = mo(), Se.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (l = n.next, n.next = e, e.next = l, t.lastEffect = e), e;
  }
  function mh() {
    return $e().memoizedState;
  }
  function vo(e, t, n, l) {
    var r = Tt();
    Se.flags |= e, r.memoizedState = ka(
      1 | t,
      { destroy: void 0 },
      n,
      l === void 0 ? null : l
    );
  }
  function po(e, t, n, l) {
    var r = $e();
    l = l === void 0 ? null : l;
    var i = r.memoizedState.inst;
    qe !== null && l !== null && Bu(l, qe.memoizedState.deps) ? r.memoizedState = ka(t, i, n, l) : (Se.flags |= e, r.memoizedState = ka(
      1 | t,
      i,
      n,
      l
    ));
  }
  function hh(e, t) {
    vo(8390656, 8, e, t);
  }
  function Ju(e, t) {
    po(2048, 8, e, t);
  }
  function m1(e) {
    Se.flags |= 4;
    var t = Se.updateQueue;
    if (t === null)
      t = mo(), Se.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function gh(e) {
    var t = $e().memoizedState;
    return m1({ ref: t, nextImpl: e }), function() {
      if ((He & 2) !== 0) throw Error(c(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function vh(e, t) {
    return po(4, 2, e, t);
  }
  function ph(e, t) {
    return po(4, 4, e, t);
  }
  function yh(e, t) {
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
  function bh(e, t, n) {
    n = n != null ? n.concat([e]) : null, po(4, 4, yh.bind(null, t, e), n);
  }
  function Pu() {
  }
  function xh(e, t) {
    var n = $e();
    t = t === void 0 ? null : t;
    var l = n.memoizedState;
    return t !== null && Bu(t, l[1]) ? l[0] : (n.memoizedState = [e, t], e);
  }
  function wh(e, t) {
    var n = $e();
    t = t === void 0 ? null : t;
    var l = n.memoizedState;
    if (t !== null && Bu(t, l[1]))
      return l[0];
    if (l = e(), ta) {
      al(!0);
      try {
        e();
      } finally {
        al(!1);
      }
    }
    return n.memoizedState = [l, t], l;
  }
  function Iu(e, t, n) {
    return n === void 0 || (Yn & 1073741824) !== 0 && (Ae & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = zg(), Se.lanes |= e, wl |= e, n);
  }
  function Sh(e, t, n, l) {
    return Yt(n, t) ? n : gl.current !== null ? (e = Iu(e, n, l), Yt(e, t) || (lt = !0), e) : (Yn & 106) === 0 || (Yn & 1073741824) !== 0 && (Ae & 261930) === 0 ? (lt = !0, e.memoizedState = n) : (e = zg(), Se.lanes |= e, wl |= e, t);
  }
  function Eh(e, t, n, l, r) {
    var i = re.p;
    re.p = i !== 0 && 8 > i ? i : 8;
    var s = $.T, h = {};
    h.types = s !== null ? s.types : null, $.T = h, Wu(e, !1, t, n);
    try {
      var E = r(), z = $.S;
      if (z !== null && z(h, E), E !== null && typeof E == "object" && typeof E.then == "function") {
        var k = c1(
          E,
          l
        );
        Kr(
          e,
          t,
          k,
          Zt(e)
        );
      } else
        Kr(
          e,
          t,
          l,
          Zt(e)
        );
    } catch (K) {
      Kr(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: K },
        Zt()
      );
    } finally {
      re.p = i, s !== null && h.types !== null && (s.types = h.types), $.T = s;
    }
  }
  function h1() {
  }
  function Fu(e, t, n, l) {
    if (e.tag !== 5) throw Error(c(476));
    var r = Ch(e).queue;
    Eh(
      e,
      r,
      t,
      ye,
      n === null ? h1 : function() {
        return _h(e), n(l);
      }
    );
  }
  function Ch(e) {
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
        lastRenderedReducer: qn,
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
        lastRenderedReducer: qn,
        lastRenderedState: n
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function _h(e) {
    var t = Ch(e);
    t.next === null && (t = e.alternate.memoizedState), Kr(
      e,
      t.next.queue,
      {},
      Zt()
    );
  }
  function $u() {
    return pt(ar);
  }
  function Th() {
    return $e().memoizedState;
  }
  function Nh() {
    return $e().memoizedState;
  }
  function g1(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = Zt();
          e = ml(n);
          var l = hl(t, e, n);
          l !== null && (Ut(l, t, n), Yr(l, t, n)), t = { cache: Tu() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function v1(e, t, n) {
    var l = Zt();
    n = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, yo(e) ? Ah(t, n) : (n = pu(e, t, n, l), n !== null && (Ut(n, e, l), Rh(n, t, l)));
  }
  function Oh(e, t, n) {
    var l = Zt();
    Kr(e, t, n, l);
  }
  function Kr(e, t, n, l) {
    var r = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (yo(e)) Ah(t, r);
    else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null))
        try {
          var s = t.lastRenderedState, h = i(s, n);
          if (r.hasEagerState = !0, r.eagerState = h, Yt(h, s))
            return Ji(e, t, r, 0), Ge === null && Ki(), !1;
        } catch {
        } finally {
        }
      if (n = pu(e, t, r, l), n !== null)
        return Ut(n, e, l), Rh(n, t, l), !0;
    }
    return !1;
  }
  function Wu(e, t, n, l) {
    if (l = {
      lane: 2,
      revertLane: Gs(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, yo(e)) {
      if (t) throw Error(c(479));
    } else
      t = pu(
        e,
        n,
        l,
        2
      ), t !== null && Ut(t, e, 2);
  }
  function yo(e) {
    var t = e.alternate;
    return e === Se || t !== null && t === Se;
  }
  function Ah(e, t) {
    La = so = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Rh(e, t, n) {
    if ((n & 4194048) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, n |= l, t.lanes = n, zd(e, n);
    }
  }
  var bo = {
    readContext: pt,
    use: ho,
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
  }, zh = {
    readContext: pt,
    use: ho,
    useCallback: function(e, t) {
      return Tt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: pt,
    useEffect: hh,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, vo(
        4194308,
        4,
        yh.bind(null, t, e),
        n
      );
    },
    useLayoutEffect: function(e, t) {
      return vo(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      vo(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var n = Tt();
      t = t === void 0 ? null : t;
      var l = e();
      if (ta) {
        al(!0);
        try {
          e();
        } finally {
          al(!1);
        }
      }
      return n.memoizedState = [l, t], l;
    },
    useReducer: function(e, t, n) {
      var l = Tt();
      if (n !== void 0) {
        var r = n(t);
        if (ta) {
          al(!0);
          try {
            n(t);
          } finally {
            al(!1);
          }
        }
      } else r = t;
      return l.memoizedState = l.baseState = r, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: r
      }, l.queue = e, e = e.dispatch = v1.bind(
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
      e = Zu(e);
      var t = e.queue, n = Oh.bind(null, Se, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: Pu,
    useDeferredValue: function(e, t) {
      var n = Tt();
      return Iu(n, e, t);
    },
    useTransition: function() {
      var e = Zu(!1);
      return e = Eh.bind(
        null,
        Se,
        e.queue,
        !0,
        !1
      ), Tt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var l = Se, r = Tt();
      if (Ce) {
        if (n === void 0)
          throw Error(c(407));
        n = n();
      } else {
        if (n = t(), Ge === null)
          throw Error(c(349));
        (Ae & 127) !== 0 || $m(l, t, n);
      }
      r.memoizedState = n;
      var i = { value: n, getSnapshot: t };
      return r.queue = i, hh(eh.bind(null, l, i, e), [
        e
      ]), l.flags |= 2048, ka(
        9,
        { destroy: void 0 },
        Wm.bind(
          null,
          l,
          i,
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
        n = (l & ~(1 << 32 - kt(l) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = fo++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = u1++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: $u,
    useFormState: uh,
    useActionState: uh,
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
      return t.queue = n, t = Wu.bind(
        null,
        Se,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: Gu,
    useCacheRefresh: function() {
      return Tt().memoizedState = g1.bind(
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
  }, Mh = {
    readContext: pt,
    use: ho,
    useCallback: xh,
    useContext: pt,
    useEffect: Ju,
    useImperativeHandle: bh,
    useInsertionEffect: vh,
    useLayoutEffect: ph,
    useMemo: wh,
    useReducer: go,
    useRef: mh,
    useState: function() {
      return go(qn);
    },
    useDebugValue: Pu,
    useDeferredValue: function(e, t) {
      var n = $e();
      return Sh(
        n,
        qe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = go(qn)[0], t = $e().memoizedState;
      return [
        typeof e == "boolean" ? e : Zr(e),
        t
      ];
    },
    useSyncExternalStore: Fm,
    useId: Th,
    useHostTransitionStatus: $u,
    useFormState: sh,
    useActionState: sh,
    useOptimistic: function(e, t) {
      var n = $e();
      return lh(n, qe, e, t);
    },
    useMemoCache: Gu,
    useCacheRefresh: Nh,
    useEffectEvent: gh
  }, p1 = {
    readContext: pt,
    use: ho,
    useCallback: xh,
    useContext: pt,
    useEffect: Ju,
    useImperativeHandle: bh,
    useInsertionEffect: vh,
    useLayoutEffect: ph,
    useMemo: wh,
    useReducer: Qu,
    useRef: mh,
    useState: function() {
      return Qu(qn);
    },
    useDebugValue: Pu,
    useDeferredValue: function(e, t) {
      var n = $e();
      return qe === null ? Iu(n, e, t) : Sh(
        n,
        qe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Qu(qn)[0], t = $e().memoizedState;
      return [
        typeof e == "boolean" ? e : Zr(e),
        t
      ];
    },
    useSyncExternalStore: Fm,
    useId: Th,
    useHostTransitionStatus: $u,
    useFormState: dh,
    useActionState: dh,
    useOptimistic: function(e, t) {
      var n = $e();
      return qe !== null ? lh(n, qe, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: Gu,
    useCacheRefresh: Nh,
    useEffectEvent: gh
  };
  function es(e, t, n, l) {
    t = e.memoizedState, n = n(l, t), n = n == null ? t : Y({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var ts = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var l = Zt(), r = ml(l);
      r.payload = t, n != null && (r.callback = n), t = hl(e, r, l), t !== null && (Ut(t, e, l), Yr(t, e, l));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var l = Zt(), r = ml(l);
      r.tag = 1, r.payload = t, n != null && (r.callback = n), t = hl(e, r, l), t !== null && (Ut(t, e, l), Yr(t, e, l));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = Zt(), l = ml(n);
      l.tag = 2, t != null && (l.callback = t), t = hl(e, l, n), t !== null && (Ut(t, e, n), Yr(t, e, n));
    }
  };
  function Dh(e, t, n, l, r, i, s) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, i, s) : t.prototype && t.prototype.isPureReactComponent ? !Dr(n, l) || !Dr(r, i) : !0;
  }
  function jh(e, t, n, l) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, l), t.state !== e && ts.enqueueReplaceState(t, t.state, null);
  }
  function na(e, t) {
    var n = t;
    if ("ref" in t) {
      n = {};
      for (var l in t)
        l !== "ref" && (n[l] = t[l]);
    }
    if (e = e.defaultProps) {
      n === t && (n = Y({}, n));
      for (var r in e)
        n[r] === void 0 && (n[r] = e[r]);
    }
    return n;
  }
  function Uh(e) {
    Zi(e);
  }
  function Hh(e) {
    console.error(e);
  }
  function Lh(e) {
    Zi(e);
  }
  function xo(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function Bh(e, t, n) {
    try {
      var l = e.onCaughtError;
      l(n.value, {
        componentStack: n.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (r) {
      setTimeout(function() {
        throw r;
      });
    }
  }
  function ns(e, t, n) {
    return n = ml(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      xo(e, t);
    }, n;
  }
  function kh(e) {
    return e = ml(e), e.tag = 3, e;
  }
  function Vh(e, t, n, l) {
    var r = n.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var i = l.value;
      e.payload = function() {
        return r(i);
      }, e.callback = function() {
        Bh(t, n, l);
      };
    }
    var s = n.stateNode;
    s !== null && typeof s.componentDidCatch == "function" && (e.callback = function() {
      Bh(t, n, l), typeof r != "function" && (Sl === null ? Sl = /* @__PURE__ */ new Set([this]) : Sl.add(this));
      var h = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: h !== null ? h : ""
      });
    });
  }
  function y1(e, t, n, l, r) {
    if (n.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (t = n.alternate, t !== null && Jl(
        t,
        n,
        r,
        !0
      ), n = yt.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return Ct === null ? Yo() : n.alternate === null && Ie === 0 && (Ie = 3), n.flags &= -257, n.flags |= 65536, n.lanes = r, l === ro ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([l]) : t.add(l), Vs(e, l, r)), !1;
          case 22:
            return n.flags |= 65536, l === ro ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([l]) : n.add(l)), Vs(e, l, r)), !1;
        }
        throw Error(c(435, n.tag));
      }
      return Vs(e, l, r), Yo(), !1;
    }
    if (Ce)
      return t = yt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = r, l !== Su && (e = Error(c(422), { cause: l }), Hr(Ft(e, n)))) : (l !== Su && (t = Error(c(423), {
        cause: l
      }), Hr(
        Ft(t, n)
      )), e = e.current.alternate, e.flags |= 65536, r &= -r, e.lanes |= r, l = Ft(l, n), r = ns(
        e.stateNode,
        l,
        r
      ), Mu(e, r), Ie !== 4 && (Ie = 2)), !1;
    var i = Error(c(520), { cause: l });
    if (i = Ft(i, n), ti === null ? ti = [i] : ti.push(i), Ie !== 4 && (Ie = 2), t === null) return !0;
    l = Ft(l, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = r & -r, n.lanes |= e, e = ns(n.stateNode, l, e), Mu(n, e), !1;
        case 1:
          if (t = n.type, i = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (Sl === null || !Sl.has(i))))
            return n.flags |= 65536, r &= -r, n.lanes |= r, r = kh(r), Vh(
              r,
              e,
              n,
              l
            ), Mu(n, r), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var ls = Error(c(461)), lt = !1;
  function ot(e, t, n, l) {
    t.child = e === null ? Xm(t, null, n, l) : ea(
      t,
      e.child,
      n,
      l
    );
  }
  function Yh(e, t, n, l, r) {
    n = n.render;
    var i = t.ref;
    if ("ref" in l) {
      var s = {};
      for (var h in l)
        h !== "ref" && (s[h] = l[h]);
    } else s = l;
    return Pl(t), l = ku(
      e,
      t,
      n,
      s,
      i,
      r
    ), h = Vu(), e !== null && !lt ? (Yu(e, t, r), Gn(e, t, r)) : (Ce && h && $i(t), t.flags |= 1, ot(e, t, l, r), t.child);
  }
  function qh(e, t, n, l, r) {
    if (e === null) {
      var i = n.type;
      return typeof i == "function" && !yu(i) && i.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = i, Gh(
        e,
        t,
        i,
        l,
        r
      )) : (e = Ii(
        n.type,
        null,
        l,
        t,
        t.mode,
        r
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (i = e.child, !fs(e, r)) {
      var s = i.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Dr, n(s, l) && e.ref === t.ref)
        return Gn(e, t, r);
    }
    return t.flags |= 1, e = Ln(i, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Gh(e, t, n, l, r) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (Dr(i, l) && e.ref === t.ref)
        if (lt = !1, t.pendingProps = l = i, fs(e, r))
          (e.flags & 131072) !== 0 && (lt = !0);
        else
          return t.lanes = e.lanes, Gn(e, t, r);
    }
    return as(
      e,
      t,
      n,
      l,
      r
    );
  }
  function Xh(e, t, n, l) {
    var r = l.children, i = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (i = i !== null ? i.baseLanes | n : n, e !== null) {
          for (l = t.child = e.child, r = 0; l !== null; )
            r = r | l.lanes | l.childLanes, l = l.sibling;
          l = r & ~i;
        } else l = 0, t.child = null;
        return Qh(
          e,
          t,
          i,
          n,
          l
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && lo(
          t,
          i !== null ? i.cachePool : null
        ), i !== null ? Km(t, i) : ju(), Jm(t);
      else
        return l = t.lanes = 536870912, Qh(
          e,
          t,
          i !== null ? i.baseLanes | n : n,
          n,
          l
        );
    } else
      i !== null ? (lo(t, i.cachePool), Km(t, i), pl(), t.memoizedState = null) : (e !== null && lo(t, null), ju(), pl());
    return ot(e, t, r, n), t.child;
  }
  function Jr(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Qh(e, t, n, l, r) {
    var i = Ou();
    return i = i === null ? null : { parent: tt._currentValue, pool: i }, t.memoizedState = {
      baseLanes: n,
      cachePool: i
    }, e !== null && lo(t, null), ju(), Jm(t), e !== null && Jl(e, t, l, !0), t.childLanes = r, null;
  }
  function wo(e, t) {
    return t = So(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Zh(e, t, n) {
    return ea(t, e.child, null, n), e = wo(t, t.pendingProps), e.flags |= 2, qt(t), t.memoizedState = null, e;
  }
  function b1(e, t, n) {
    var l = t.pendingProps, r = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (Ce) {
        if (l.mode === "hidden")
          return e = wo(t, l), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, Jr(null, e);
        if (Hu(t), (e = Xe) ? (e = y0(
          e,
          en
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ol !== null ? { id: vn, overflow: pn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Am(e), n.return = t, t.child = n, dt = t, Xe = null)) : e = null, e === null) throw ul(t);
        return t.lanes = 536870912, null;
      }
      return wo(t, l);
    }
    var i = e.memoizedState;
    if (i !== null) {
      var s = i.dehydrated;
      if (Hu(t), r)
        if (t.flags & 256)
          t.flags &= -257, t = Zh(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(c(558));
      else if (lt || Jl(e, t, n, !1), r = (n & e.childLanes) !== 0, lt || r) {
        if (gl.current === null) {
          if (l = Ge, l !== null && (s = Md(l, n), s !== 0 && s !== i.retryLane))
            throw i.retryLane = s, Xl(e, s), Ut(l, e, s), ls;
          Yo();
        }
        t = Zh(
          e,
          t,
          n
        );
      } else
        e = i.treeContext, Xe = nn(s.nextSibling), dt = t, Ce = !0, cl = null, en = !1, e !== null && Mm(t, e), t = wo(t, l), t.flags |= 134221824;
      return t;
    }
    return e = Ln(e.child, {
      mode: l.mode,
      children: l.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Va(e, t) {
    var n = t.ref;
    if (n === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(c(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function as(e, t, n, l, r) {
    return Pl(t), n = ku(
      e,
      t,
      n,
      l,
      void 0,
      r
    ), l = Vu(), e !== null && !lt ? (Yu(e, t, r), Gn(e, t, r)) : (Ce && l && $i(t), t.flags |= 1, ot(e, t, n, r), t.child);
  }
  function Kh(e, t, n, l, r, i) {
    return Pl(t), t.updateQueue = null, n = Im(
      t,
      l,
      n,
      r
    ), Pm(e), l = Vu(), e !== null && !lt ? (Yu(e, t, i), Gn(e, t, i)) : (Ce && l && $i(t), t.flags |= 1, ot(e, t, n, i), t.child);
  }
  function Jh(e, t, n, l, r) {
    if (Pl(t), t.stateNode === null) {
      var i = Ra, s = n.contextType;
      typeof s == "object" && s !== null && (i = pt(s)), i = new n(l, i), t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = ts, t.stateNode = i, i._reactInternals = t, i = t.stateNode, i.props = l, i.state = t.memoizedState, i.refs = {}, Ru(t), s = n.contextType, i.context = typeof s == "object" && s !== null ? pt(s) : Ra, i.state = t.memoizedState, s = n.getDerivedStateFromProps, typeof s == "function" && (es(
        t,
        n,
        s,
        l
      ), i.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (s = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), s !== i.state && ts.enqueueReplaceState(i, i.state, null), Gr(t, l, i, r), qr(), i.state = t.memoizedState), typeof i.componentDidMount == "function" && (t.flags |= 4194308), l = !0;
    } else if (e === null) {
      i = t.stateNode;
      var h = t.memoizedProps, E = na(n, h);
      i.props = E;
      var z = i.context, k = n.contextType;
      s = Ra, typeof k == "object" && k !== null && (s = pt(k));
      var K = n.getDerivedStateFromProps;
      k = typeof K == "function" || typeof i.getSnapshotBeforeUpdate == "function", h = t.pendingProps !== h, k || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (h || z !== s) && jh(
        t,
        i,
        l,
        s
      ), dl = !1;
      var A = t.memoizedState;
      i.state = A, Gr(t, l, i, r), qr(), z = t.memoizedState, h || A !== z || dl ? (typeof K == "function" && (es(
        t,
        n,
        K,
        l
      ), z = t.memoizedState), (E = dl || Dh(
        t,
        n,
        E,
        l,
        A,
        z,
        s
      )) ? (k || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = z), i.props = l, i.state = z, i.context = s, l = E) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      i = t.stateNode, zu(e, t), s = t.memoizedProps, k = na(n, s), i.props = k, K = t.pendingProps, A = i.context, z = n.contextType, E = Ra, typeof z == "object" && z !== null && (E = pt(z)), h = n.getDerivedStateFromProps, (z = typeof h == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== K || A !== E) && jh(
        t,
        i,
        l,
        E
      ), dl = !1, A = t.memoizedState, i.state = A, Gr(t, l, i, r), qr();
      var H = t.memoizedState;
      s !== K || A !== H || dl || e !== null && e.dependencies !== null && to(e.dependencies) ? (typeof h == "function" && (es(
        t,
        n,
        h,
        l
      ), H = t.memoizedState), (k = dl || Dh(
        t,
        n,
        k,
        l,
        A,
        H,
        E
      ) || e !== null && e.dependencies !== null && to(e.dependencies)) ? (z || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(l, H, E), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        l,
        H,
        E
      )), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && A === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && A === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = H), i.props = l, i.state = H, i.context = E, l = k) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && A === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && A === e.memoizedState || (t.flags |= 1024), l = !1);
    }
    return i = l, Va(e, t), l = (t.flags & 128) !== 0, i || l ? (i = t.stateNode, n = l && typeof n.getDerivedStateFromError != "function" ? null : i.render(), t.flags |= 1, e !== null && l ? (t.child = ea(
      t,
      e.child,
      null,
      r
    ), t.child = ea(
      t,
      null,
      n,
      r
    )) : ot(e, t, n, r), t.memoizedState = i.state, e = t.child) : e = Gn(
      e,
      t,
      r
    ), e;
  }
  function Ph(e, t, n, l) {
    return Zl(), t.flags |= 256, ot(e, t, n, l), t.child;
  }
  var rs = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function is(e) {
    return { baseLanes: e, cachePool: Bm() };
  }
  function os(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= Qt), e;
  }
  function Ih(e, t, n) {
    var l = t.pendingProps, r = !1, i = (t.flags & 128) !== 0, s;
    if ((s = i) || (s = e !== null && e.memoizedState === null ? !1 : (bt.current & 2) !== 0), s && (r = !0, t.flags &= -129), s = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (Ce) {
        if (r ? vl(t) : pl(), (e = Xe) ? (e = y0(
          e,
          en
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ol !== null ? { id: vn, overflow: pn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Am(e), n.return = t, t.child = n, dt = t, Xe = null)) : e = null, e === null) throw ul(t);
        return of(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return i = l.children, l = l.fallback, r ? (pl(), r = t.mode, i = So(
        { mode: "hidden", children: i },
        r
      ), l = Ql(
        l,
        r,
        n,
        null
      ), i.return = t, l.return = t, i.sibling = l, t.child = i, l = t.child, l.memoizedState = is(n), l.childLanes = os(
        e,
        s,
        n
      ), t.memoizedState = rs, Jr(null, l)) : (vl(t), cs(t, i));
    }
    var h = e.memoizedState;
    if (h !== null) {
      var E = h.dehydrated;
      if (E !== null)
        return x1(
          e,
          t,
          i,
          s,
          l,
          E,
          h,
          n
        );
    }
    return r ? (pl(), r = l.fallback, i = t.mode, h = e.child, E = h.sibling, l = Ln(h, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = h.subtreeFlags & 1206910976, E !== null ? r = Ln(E, r) : (r = Ql(
      r,
      i,
      n,
      null
    ), r.flags |= 2), r.return = t, l.return = t, l.sibling = r, t.child = l, Jr(null, l), l = t.child, r = e.child.memoizedState, r === null ? r = is(n) : (i = r.cachePool, i !== null ? (h = tt._currentValue, i = i.parent !== h ? { parent: h, pool: h } : i) : i = Bm(), r = {
      baseLanes: r.baseLanes | n,
      cachePool: i
    }), l.memoizedState = r, l.childLanes = os(
      e,
      s,
      n
    ), t.memoizedState = rs, Jr(e.child, l)) : (vl(t), n = e.child, e = n.sibling, n = Ln(n, {
      mode: "visible",
      children: l.children
    }), n.return = t, n.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n);
  }
  function cs(e, t) {
    return t = So(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function So(e, t) {
    return e = zt(22, e, null, t), e.lanes = 0, e;
  }
  function Eo(e, t, n) {
    return ea(t, e.child, null, n), e = cs(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function x1(e, t, n, l, r, i, s, h) {
    if (n)
      return t.flags & 256 ? (vl(t), t.flags &= -257, Eo(
        e,
        t,
        h
      )) : t.memoizedState !== null ? (pl(), t.child = e.child, t.flags |= 128, null) : (pl(), i = r.fallback, s = t.mode, r = So(
        { mode: "visible", children: r.children },
        s
      ), i = Ql(
        i,
        s,
        h,
        null
      ), i.flags |= 2, r.return = t, i.return = t, r.sibling = i, t.child = r, ea(t, e.child, null, h), r = t.child, r.memoizedState = is(h), r.childLanes = os(
        e,
        l,
        h
      ), t.memoizedState = rs, Jr(null, r));
    if (vl(t), of(i)) {
      if (l = i.nextSibling && i.nextSibling.dataset, l) var E = l.dgst;
      return l = E, l !== "" && (r = Error(c(419)), r.stack = "", r.digest = l, Hr({ value: r, source: null, stack: null })), Eo(
        e,
        t,
        h
      );
    }
    if (lt || Jl(e, t, h, !1), l = (h & e.childLanes) !== 0, lt || l) {
      if (gl.current !== null)
        return Eo(
          e,
          t,
          h
        );
      if (l = Ge, l !== null && (r = Md(
        l,
        h
      ), r !== 0 && r !== s.retryLane))
        throw s.retryLane = r, Xl(e, r), Ut(l, e, r), ls;
      return rf(i) || Yo(), Eo(
        e,
        t,
        h
      );
    }
    return rf(i) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, Xe = nn(i.nextSibling), dt = t, Ce = !0, cl = null, en = !1, e !== null && Mm(t, e), t = cs(
      t,
      r.children
    ), t.flags |= 134221824, t);
  }
  function Fh(e, t, n) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), eo(e.return, t, n);
  }
  function $h(e) {
    for (var t = null; e !== null; ) {
      var n = e.alternate;
      n !== null && uo(n) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Co(e, t, n, l, r, i) {
    var s = e.memoizedState;
    s === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: n,
      tailMode: r,
      treeForkCount: i
    } : (s.isBackwards = t, s.rendering = null, s.renderingStartTime = 0, s.last = l, s.tail = n, s.tailMode = r, s.treeForkCount = i);
  }
  function us(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var n = t.sibling;
      t.sibling = e.child, e.child = t, t = n;
    }
  }
  function ss(e, t, n) {
    var l = t.pendingProps, r = l.revealOrder, i = l.tail;
    l = l.children;
    var s = bt.current;
    if (t.flags & 128)
      return Xr(t, s), null;
    var h = (s & 2) !== 0;
    if (h ? (s = s & 1 | 2, t.flags |= 128) : s &= 1, Xr(t, s), r === "backwards" && e !== null ? (us(e), ot(e, t, l, n), us(e)) : ot(e, t, l, n), l = Ce ? Ur : 0, !h && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Fh(e, n, t);
        else if (e.tag === 19)
          Fh(e, n, t);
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
    switch (r) {
      case "backwards":
        n = $h(t.child), n === null ? (r = t.child, t.child = null) : (r = n.sibling, n.sibling = null, us(t)), Co(
          t,
          !0,
          r,
          null,
          i,
          l
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, r = t.child, t.child = null; r !== null; ) {
          if (e = r.alternate, e !== null && uo(e) === null) {
            t.child = r;
            break;
          }
          e = r.sibling, r.sibling = n, n = r, r = e;
        }
        Co(
          t,
          !0,
          n,
          null,
          i,
          l
        );
        break;
      case "together":
        Co(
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
        n = $h(t.child), n === null ? (r = t.child, t.child = null) : (r = n.sibling, n.sibling = null), Co(
          t,
          !1,
          r,
          n,
          i,
          l
        );
    }
    return t.child;
  }
  function Wh(e, t, n) {
    var l = t.pendingProps;
    return sl(t, t.type, l.value), ot(e, t, l.children, n), t.child;
  }
  function Gn(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), wl |= t.lanes, (n & t.childLanes) === 0)
      if (e !== null) {
        if (Jl(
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
      for (e = t.child, n = Ln(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; )
        e = e.sibling, n = n.sibling = Ln(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function fs(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && to(e)));
  }
  function w1(e, t, n) {
    switch (t.tag) {
      case 3:
        Oi(t, t.stateNode.containerInfo), sl(t, tt, e.memoizedState.cache), Zl();
        break;
      case 27:
      case 5:
        Bc(t);
        break;
      case 4:
        Oi(t, t.stateNode.containerInfo);
        break;
      case 10:
        sl(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Hu(t), null;
        break;
      case 13:
        var l = t.memoizedState;
        if (l !== null) {
          if (l.dehydrated !== null)
            return vl(t), t.flags |= 128, null;
          l = Jl(
            e,
            t,
            n,
            !1
          );
          var r = t.child.childLanes;
          return l || (n & r) !== 0 ? Ih(e, t, n) : (vl(t), e = Gn(
            e,
            t,
            n
          ), e !== null ? e.sibling : null);
        }
        vl(t);
        break;
      case 19:
        if (t.flags & 128)
          return ss(
            e,
            t,
            n
          );
        if (r = (e.flags & 128) !== 0, l = (n & t.childLanes) !== 0, l || (Jl(
          e,
          t,
          n,
          !1
        ), l = (n & t.childLanes) !== 0), r) {
          if (l)
            return ss(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (r = t.memoizedState, r !== null && (r.rendering = null, r.tail = null, r.lastEffect = null), Xr(t, bt.current), l) break;
        return null;
      case 22:
        return t.lanes = 0, Xh(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        sl(t, tt, e.memoizedState.cache);
    }
    return Gn(e, t, n);
  }
  function eg(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        lt = !0;
      else {
        if (!fs(e, n) && (t.flags & 128) === 0)
          return lt = !1, w1(
            e,
            t,
            n
          );
        lt = (e.flags & 131072) !== 0;
      }
    else
      lt = !1, Ce && (t.flags & 1048576) !== 0 && zm(t, Ur, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var l = t.pendingProps;
          if (e = $l(t.elementType), t.type = e, typeof e == "function")
            yu(e) ? (l = na(e, l), t.tag = 1, t = Jh(
              null,
              t,
              e,
              l,
              n
            )) : (t.tag = 0, t = as(
              null,
              t,
              e,
              l,
              n
            ));
          else {
            if (e != null) {
              var r = e.$$typeof;
              if (r === Q) {
                t.tag = 11, t = Yh(
                  null,
                  t,
                  e,
                  l,
                  n
                );
                break e;
              } else if (r === ie) {
                t.tag = 14, t = qh(
                  null,
                  t,
                  e,
                  l,
                  n
                );
                break e;
              } else if (r === me) {
                t.tag = 10, t.type = e, t = Wh(
                  null,
                  t,
                  n
                );
                break e;
              }
            }
            throw t = de(e) || e, Error(c(306, t, ""));
          }
        }
        return t;
      case 0:
        return as(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 1:
        return l = t.type, r = na(
          l,
          t.pendingProps
        ), Jh(
          e,
          t,
          l,
          r,
          n
        );
      case 3:
        e: {
          if (Oi(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(c(387));
          l = t.pendingProps;
          var i = t.memoizedState;
          r = i.element, zu(e, t), Gr(t, l, null, n);
          var s = t.memoizedState;
          if (l = s.cache, sl(t, tt, l), l !== i.cache && _u(
            t,
            [tt],
            n,
            !0
          ), qr(), l = s.element, i.isDehydrated)
            if (i = {
              element: l,
              isDehydrated: !1,
              cache: s.cache
            }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
              t = Ph(
                e,
                t,
                l,
                n
              );
              break e;
            } else if (l !== r) {
              r = Ft(
                Error(c(424)),
                t
              ), Hr(r), t = Ph(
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
              for (Xe = nn(e.firstChild), dt = t, Ce = !0, cl = null, en = !0, n = Xm(
                t,
                null,
                l,
                n
              ), t.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
            }
          else {
            if (Zl(), l === r) {
              t = Gn(
                e,
                t,
                n
              );
              break e;
            }
            ot(e, t, l, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Va(e, t), e === null ? (n = _0(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : Ce || (t.stateNode = a0(
          t.type,
          t.pendingProps,
          nl.current,
          t
        )) : t.memoizedState = _0(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Bc(t), e === null && Ce && (l = t.stateNode = w0(
          t.type,
          t.pendingProps,
          nl.current
        ), dt = t, en = !0, r = Xe, _l(t.type) ? (cf = r, Xe = nn(l.firstChild)) : Xe = r), ot(
          e,
          t,
          t.pendingProps.children,
          n
        ), Va(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && Ce && ((r = l = Xe) && (l = gx(
          l,
          t.type,
          t.pendingProps,
          en
        ), l !== null ? (t.stateNode = l, dt = t, Xe = nn(l.firstChild), en = !1, r = !0) : r = !1), r || ul(t)), Bc(t), r = t.type, i = t.pendingProps, s = e !== null ? e.memoizedProps : null, l = i.children, $s(r, i) ? l = null : s !== null && $s(r, s) && (t.flags |= 32), t.memoizedState !== null && (r = ku(
          e,
          t,
          s1,
          null,
          null,
          n
        ), ar._currentValue = r), Va(e, t), ot(e, t, l, n), t.child;
      case 6:
        return e === null && Ce && ((e = n = Xe) && (n = vx(
          n,
          t.pendingProps,
          en
        ), n !== null ? (t.stateNode = n, dt = t, Xe = null, e = !0) : e = !1), e || ul(t)), null;
      case 13:
        return Ih(e, t, n);
      case 4:
        return Oi(
          t,
          t.stateNode.containerInfo
        ), l = t.pendingProps, e === null ? t.child = ea(
          t,
          null,
          l,
          n
        ) : ot(e, t, l, n), t.child;
      case 11:
        return Yh(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 7:
        return l = t.pendingProps, Va(e, t), ot(e, t, l, n), t.child;
      case 8:
        return ot(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 12:
        return ot(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 10:
        return Wh(e, t, n);
      case 9:
        return r = t.type._context, l = t.pendingProps.children, Pl(t), r = pt(r), l = l(r), t.flags |= 1, ot(e, t, l, n), t.child;
      case 14:
        return qh(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return Gh(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return ss(e, t, n);
      case 31:
        return b1(e, t, n);
      case 22:
        return Xh(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return Pl(t), l = pt(tt), e === null ? (r = Ou(), r === null && (r = Ge, i = Tu(), r.pooledCache = i, i.refCount++, i !== null && (r.pooledCacheLanes |= n), r = i), t.memoizedState = { parent: l, cache: r }, Ru(t), sl(t, tt, r)) : ((e.lanes & n) !== 0 && (zu(e, t), Gr(t, null, null, n), qr()), r = e.memoizedState, i = t.memoizedState, r.parent !== l ? (r = { parent: l, cache: l }, t.memoizedState = r, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = r), sl(t, tt, l)) : (l = i.cache, sl(t, tt, l), l !== r.cache && _u(
          t,
          [tt],
          n,
          !0
        ))), ot(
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
        }), l = t.pendingProps, l.name != null && l.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : Ce && $i(t), e !== null && e.memoizedProps.name !== l.name ? t.flags |= 4194816 : Va(e, t), ot(e, t, l.children, n), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(c(156, t.tag));
  }
  function Xn(e) {
    e.flags |= 4;
  }
  function ds(e, t, n, l, r) {
    var i;
    if ((i = (e.mode & 32) !== 0) && (i = n === null ? A0(t, l) : A0(t, l) && (l.src !== n.src || l.srcSet !== n.srcSet)), i) {
      if (e.flags |= 16777216, (r & 335544128) === r)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Ug()) e.flags |= 8192;
        else
          throw Wl = ro, Au;
    } else e.flags &= -16777217;
  }
  function tg(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !R0(t))
      if (Ug()) e.flags |= 8192;
      else
        throw Wl = ro, Au;
  }
  function _o(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Ad() : 536870912, e.lanes |= t, Qa |= t);
  }
  function Pr(e, t) {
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
      for (var r = e.child; r !== null; )
        n |= r.lanes | r.childLanes, l |= r.subtreeFlags & 1206910976, l |= r.flags & 1206910976, r.return = e, r = r.sibling;
    else
      for (r = e.child; r !== null; )
        n |= r.lanes | r.childLanes, l |= r.subtreeFlags, l |= r.flags, r.return = e, r = r.sibling;
    return e.subtreeFlags |= l, e.childLanes = n, t;
  }
  function S1(e, t, n) {
    var l = t.pendingProps;
    switch (wu(t), t.tag) {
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
        return n = t.stateNode, l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), Vn(tt), pa(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Da(t) ? Xn(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Eu())), Qe(t), null;
      case 26:
        var r = t.type, i = t.memoizedState;
        return e === null ? (Xn(t), i !== null ? (Qe(t), tg(t, i)) : (Qe(t), ds(
          t,
          r,
          null,
          l,
          n
        ))) : i ? i !== e.memoizedState ? (Xn(t), Qe(t), tg(t, i)) : (Qe(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== l && Xn(t), Qe(t), ds(
          t,
          r,
          e,
          l,
          n
        )), null;
      case 27:
        if (Ai(t), n = nl.current, r = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && Xn(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(c(166));
            return Qe(t), t.subtreeFlags &= -33554433, null;
          }
          e = hn.current, Da(t) ? Dm(t) : (e = w0(r, l, n), t.stateNode = e, Xn(t));
        }
        return Qe(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (Ai(t), r = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && Xn(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(c(166));
            return Qe(t), t.subtreeFlags &= -33554433, null;
          }
          if (i = hn.current, Da(t))
            Dm(t);
          else {
            var s = ii(
              nl.current
            );
            switch (i) {
              case 1:
                i = s.createElementNS(
                  "http://www.w3.org/2000/svg",
                  r
                );
                break;
              case 2:
                i = s.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  r
                );
                break;
              default:
                switch (r) {
                  case "svg":
                    i = s.createElementNS(
                      "http://www.w3.org/2000/svg",
                      r
                    );
                    break;
                  case "math":
                    i = s.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      r
                    );
                    break;
                  case "script":
                    i = s.createElement("div"), i.innerHTML = "<script><\/script>", i = i.removeChild(
                      i.firstChild
                    );
                    break;
                  case "select":
                    i = typeof l.is == "string" ? s.createElement("select", {
                      is: l.is
                    }) : s.createElement("select"), l.multiple ? i.multiple = !0 : l.size && (i.size = l.size);
                    break;
                  default:
                    i = typeof l.is == "string" ? s.createElement(r, { is: l.is }) : s.createElement(r);
                }
            }
            i[vt] = t, i[Rt] = l;
            e: for (s = t.child; s !== null; ) {
              if (s.tag === 5 || s.tag === 6)
                i.appendChild(s.stateNode);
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
            t.stateNode = i;
            e: switch (wt(i, r, l), r) {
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
            l && Xn(t);
          }
        }
        return Qe(t), t.subtreeFlags &= -33554433, ds(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          n
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== l && Xn(t);
        else {
          if (typeof l != "string" && t.stateNode === null)
            throw Error(c(166));
          if (e = nl.current, Da(t)) {
            if (e = t.stateNode, n = t.memoizedProps, l = null, r = dt, r !== null)
              switch (r.tag) {
                case 27:
                case 5:
                  l = r.memoizedProps;
              }
            e[vt] = t, e = !!(e.nodeValue === n || l !== null && l.suppressHydrationWarning === !0 || e0(e.nodeValue, n)), e || ul(t, !0);
          } else
            e = ii(e).createTextNode(
              l
            ), e[vt] = t, t.stateNode = e;
        }
        return Qe(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (l = Da(t), n !== null) {
            if (e === null) {
              if (!l) throw Error(c(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(557));
              e[vt] = t;
            } else
              Zl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Qe(t), e = !1;
          } else
            n = Eu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (qt(t), t) : (qt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(c(558));
        }
        return Qe(t), null;
      case 13:
        if (l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (r = Da(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!r) throw Error(c(318));
              if (r = t.memoizedState, r = r !== null ? r.dehydrated : null, !r) throw Error(c(317));
              r[vt] = t;
            } else
              Zl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Qe(t), r = !1;
          } else
            r = Eu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = r), r = !0;
          if (!r)
            return t.flags & 256 ? (qt(t), t) : (qt(t), null);
        }
        return qt(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = l !== null, e = e !== null && e.memoizedState !== null, n && (l = t.child, r = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (r = l.alternate.memoizedState.cachePool.pool), i = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (i = l.memoizedState.cachePool.pool), i !== r && (l.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), _o(t, t.updateQueue), Qe(t), null);
      case 4:
        return pa(), e === null && Ks(t.stateNode.containerInfo), t.flags |= 67108864, Qe(t), null;
      case 10:
        return Vn(t.type), Qe(t), null;
      case 19:
        if (Lu(t), l = t.memoizedState, l === null) return Qe(t), null;
        if (r = (t.flags & 128) !== 0, i = l.rendering, i === null)
          if (r) Pr(l, !1);
          else {
            if (Ie !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (i = uo(e), i !== null) {
                  for (t.flags |= 128, Pr(l, !1), e = i.updateQueue, t.updateQueue = e, _o(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    Om(n, e), n = n.sibling;
                  return Xr(
                    t,
                    bt.current & 1 | 2
                  ), Ce && Bn(t, l.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            l.tail !== null && Lt() > Lo && (t.flags |= 128, r = !0, Pr(l, !1), t.lanes = 4194304);
          }
        else {
          if (!r)
            if (e = uo(i), e !== null) {
              if (t.flags |= 128, r = !0, e = e.updateQueue, t.updateQueue = e, _o(t, e), Pr(l, !0), l.tail === null && l.tailMode !== "collapsed" && l.tailMode !== "visible" && !i.alternate && !Ce)
                return Qe(t), null;
            } else
              2 * Lt() - l.renderingStartTime > Lo && n !== 536870912 && (t.flags |= 128, r = !0, Pr(l, !1), t.lanes = 4194304);
          l.isBackwards ? (i.sibling = t.child, t.child = i) : (e = l.last, e !== null ? e.sibling = i : t.child = i, l.last = i);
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
          return l.rendering = e, l.tail = e.sibling, l.renderingStartTime = Lt(), e.sibling = null, i = bt.current, i = r ? i & 1 | 2 : i & 1, l.tailMode === "visible" || l.tailMode === "collapsed" || !n || Ce ? Xr(t, i) : (n = i, Le(yt, t), Le(bt, n), Ct === null && (Ct = t)), Ce && Bn(t, l.treeForkCount), e;
        }
        return Qe(t), null;
      case 22:
      case 23:
        return qt(t), Uu(), l = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192), l ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (Qe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Qe(t), n = t.updateQueue, n !== null && _o(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== n && (t.flags |= 2048), e !== null && Fe(Fl), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Vn(tt), Qe(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Qe(t), null;
    }
    throw Error(c(156, t.tag));
  }
  function E1(e, t) {
    switch (wu(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Vn(tt), pa(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Ai(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (qt(t), t.alternate === null)
            throw Error(c(340));
          Zl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (qt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(c(340));
          Zl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Lu(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return pa(), null;
      case 10:
        return Vn(t.type), null;
      case 22:
      case 23:
        return qt(t), Uu(), e !== null && Fe(Fl), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Vn(tt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function ng(e, t) {
    switch (wu(t), t.tag) {
      case 3:
        Vn(tt), pa();
        break;
      case 26:
      case 27:
      case 5:
        Ai(t);
        break;
      case 4:
        pa();
        break;
      case 31:
        t.memoizedState !== null && qt(t);
        break;
      case 13:
        qt(t);
        break;
      case 19:
        Lu(t);
        break;
      case 10:
        Vn(t.type);
        break;
      case 22:
      case 23:
        qt(t), Uu(), e !== null && Fe(Fl);
        break;
      case 24:
        Vn(tt);
    }
  }
  function Ir(e, t) {
    try {
      var n = t.updateQueue, l = n !== null ? n.lastEffect : null;
      if (l !== null) {
        var r = l.next;
        n = r;
        do {
          if ((n.tag & e) === e) {
            l = void 0;
            var i = n.create, s = n.inst;
            l = i(), s.destroy = l;
          }
          n = n.next;
        } while (n !== r);
      }
    } catch (h) {
      Ve(t, t.return, h);
    }
  }
  function yl(e, t, n) {
    try {
      var l = t.updateQueue, r = l !== null ? l.lastEffect : null;
      if (r !== null) {
        var i = r.next;
        l = i;
        do {
          if ((l.tag & e) === e) {
            var s = l.inst, h = s.destroy;
            if (h !== void 0) {
              s.destroy = void 0, r = t;
              var E = n, z = h;
              try {
                z();
              } catch (k) {
                Ve(
                  r,
                  E,
                  k
                );
              }
            }
          }
          l = l.next;
        } while (l !== i);
      }
    } catch (k) {
      Ve(t, t.return, k);
    }
  }
  function lg(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        Zm(t, n);
      } catch (l) {
        Ve(e, e.return, l);
      }
    }
  }
  function ag(e, t, n) {
    n.props = na(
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
            var r = e.stateNode, i = Un(e.memoizedProps, r);
            (r.ref === null || r.ref.name !== i) && (r.ref = f0(i)), l = r.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var s = new Kt(e);
              g(
                e.child,
                !1,
                mx,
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
    } catch (h) {
      Ve(e, t, h);
    }
  }
  function xt(e, t) {
    var n = e.ref, l = e.refCleanup;
    if (n !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (r) {
          Ve(e, t, r);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (r) {
          Ve(e, t, r);
        }
      else n.current = null;
  }
  function To(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var n = 0; n < t.length; n++)
        p0(
          e.stateNode,
          t[n]
        );
  }
  function rg(e) {
    for (var t = e.return; t !== null && (hs(t) && p0(e.stateNode, t.stateNode), !ms(t)); )
      t = t.return;
  }
  function Fr(e) {
    for (var t = e.return; t !== null && (hs(t) && hx(e.stateNode, t.stateNode), !ms(t)); )
      t = t.return;
  }
  function ms(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function hs(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function gs(e) {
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
    } catch (r) {
      Ve(e, e.return, r);
    }
  }
  function vs(e, t, n) {
    try {
      var l = e.stateNode;
      P1(l, e.type, n, t), l[Rt] = t;
    } catch (r) {
      Ve(e, e.return, r);
    }
  }
  function ig(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && _l(e.type) || e.tag === 4;
  }
  function ps(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || ig(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && _l(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function ys(e, t, n, l) {
    var r = e.tag;
    if (r === 5 || r === 6)
      r = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(r, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(r), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = gn)), To(e, l), je = !0;
    else if (r !== 4 && (r === 27 && (To(e, l), l = null, _l(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null))
      for (ys(
        e,
        t,
        n,
        l
      ), e = e.sibling; e !== null; )
        ys(
          e,
          t,
          n,
          l
        ), e = e.sibling;
  }
  function No(e, t, n, l) {
    var r = e.tag;
    if (r === 5 || r === 6)
      r = e.stateNode, t ? n.insertBefore(r, t) : n.appendChild(r), To(e, l), je = !0;
    else if (r !== 4 && (r === 27 && (To(e, l), l = null, _l(e.type) && (n = e.stateNode)), e = e.child, e !== null))
      for (No(
        e,
        t,
        n,
        l
      ), e = e.sibling; e !== null; )
        No(
          e,
          t,
          n,
          l
        ), e = e.sibling;
  }
  function og(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var l = e.type, r = t.attributes; r.length; )
        t.removeAttributeNode(r[0]);
      wt(t, l, n), t[vt] = e, t[Rt] = n;
    } catch (i) {
      Ve(e, e.return, i);
    }
  }
  var Oo = !1, Gt = null;
  function cg(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Oo = !0);
  }
  var bn = null;
  function ug() {
    var e = bn;
    return bn = null, e;
  }
  var Mt = 0;
  function Ya(e, t, n, l, r) {
    return Mt = 0, sg(
      e.child,
      t,
      n,
      l,
      r
    );
  }
  function sg(e, t, n, l, r) {
    for (var i = !1; e !== null; ) {
      if (e.tag === 5) {
        var s = e.stateNode;
        if (l !== null) {
          var h = tf(s);
          l.push(h), h.view && (i = !0);
        } else
          i || tf(s).view && (i = !0);
        Oo = !0, u0(
          s,
          Mt === 0 ? t : t + "_" + Mt,
          n
        ), Mt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && r || sg(
        e.child,
        t,
        n,
        l,
        r
      ) && (i = !0));
      e = e.sibling;
    }
    return i;
  }
  function xn(e, t) {
    for (; e !== null; )
      e.tag === 5 ? s0(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || xn(
        e.child,
        t
      )), e = e.sibling;
  }
  function Ao(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Ao(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(c(544));
          var n = t.name;
          t = Hn(t.default, t.share), t !== "none" && (Ya(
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
  function bs(e, t) {
    if (e.tag === 30) {
      var n = e.stateNode, l = e.memoizedProps, r = Un(l, n), i = Hn(
        l.default,
        n.paired ? l.share : l.enter
      );
      i !== "none" ? Ya(e, r, i, null, !1) ? (Ao(e), n.paired || t || Pa(e, l.onEnter)) : xn(e.child, !1) : Ao(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        bs(e, t), e = e.sibling;
    else Ao(e);
  }
  function xs(e) {
    if (Gt !== null && Gt.size !== 0) {
      var t = Gt;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var n = e.memoizedProps, l = n.name;
              if (l != null && l !== "auto") {
                var r = t.get(l);
                if (r !== void 0) {
                  var i = Hn(
                    n.default,
                    n.share
                  );
                  if (i !== "none" && (Ya(
                    e,
                    l,
                    i,
                    null,
                    !1
                  ) ? (i = e.stateNode, r.paired = i, i.paired = r, Pa(e, n.onShare)) : xn(e.child, !1)), t.delete(l), t.size === 0) break;
                }
              }
            }
            xs(e);
          }
          e = e.sibling;
        }
    }
  }
  function ws(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, n = Un(t, e.stateNode), l = Gt !== null ? Gt.get(n) : void 0, r = Hn(
        t.default,
        l !== void 0 ? t.share : t.exit
      );
      r !== "none" && (Ya(e, n, r, null, !1) ? l !== void 0 ? (r = e.stateNode, l.paired = r, r.paired = l, Gt.delete(n), Pa(e, t.onShare)) : Pa(e, t.onExit) : xn(e.child, !1)), Gt !== null && xs(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        ws(e), e = e.sibling;
    else
      Gt !== null && xs(e);
  }
  function fg(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, n = Un(t, e.stateNode);
        t = Hn(t.default, t.update), e.flags &= -5, t !== "none" && Ya(
          e,
          n,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && fg(e);
      e = e.sibling;
    }
  }
  function Ss(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, xn(e.child, !1));
          }
          Ss(e);
        }
        e = e.sibling;
      }
  }
  function Ro(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, xn(e.child, !1), Ss(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Ro(e), e = e.sibling;
    else Ss(e);
  }
  function dg(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? xn(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && dg(e), e = e.sibling;
  }
  function Es(e, t, n, l, r, i, s) {
    for (var h = !1; t !== null; ) {
      if (t.tag === 5) {
        var E = t.stateNode;
        if (i !== null && Mt < i.length) {
          var z = i[Mt], k = tf(E);
          (z.view || k.view) && (h = !0);
          var K;
          if (K = (e.flags & 4) === 0)
            if (k.clip) K = !0;
            else {
              K = z.rect;
              var A = k.rect;
              K = K.y !== A.y || K.x !== A.x || K.height !== A.height || K.width !== A.width;
            }
          K && (e.flags |= 4), k.abs ? k = !z.abs : (z = z.rect, k = k.rect, k = z.height !== k.height || z.width !== k.width), k && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && u0(
          E,
          Mt === 0 ? n : n + "_" + Mt,
          r
        ), h && (e.flags & 4) !== 0 || (bn === null && (bn = []), bn.push(
          E,
          Mt === 0 ? l : l + "_" + Mt,
          t.memoizedProps
        )), Mt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && s ? e.flags |= t.flags & 32 : Es(
        e,
        t.child,
        n,
        l,
        r,
        i,
        s
      ) && (h = !0));
      t = t.sibling;
    }
    return h;
  }
  function mg(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, l = e.stateNode, r = Un(n, l), i = Hn(n.default, n.update), s;
        s = e.memoizedState, e.memoizedState = null, l = e;
        var h = e.child;
        Mt = 0, r = Es(
          l,
          h,
          r,
          r,
          i,
          s,
          !1
        ), (e.flags & 4) !== 0 && r && Pa(e, n.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && mg(e);
      e = e.sibling;
    }
  }
  var mt = !1, Be = !1, wn = !1, Cs = !1, hg = typeof WeakSet == "function" ? WeakSet : Set, ht = null, Sn = !1, $r = !1, zo = !1, _s = !1;
  function C1(e, t, n) {
    if (e = e.containerInfo, Is = rr, e = ym(e), fu(e)) {
      if ("selectionStart" in e)
        var l = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          l = (l = e.ownerDocument) && l.defaultView || window;
          var r = l.getSelection && l.getSelection();
          if (r && r.rangeCount !== 0) {
            l = r.anchorNode;
            var i = r.anchorOffset, s = r.focusNode;
            r = r.focusOffset;
            try {
              l.nodeType, s.nodeType;
            } catch {
              l = null;
              break e;
            }
            var h = 0, E = -1, z = -1, k = 0, K = 0, A = e, H = null;
            t: for (; ; ) {
              for (var ee; A !== l || i !== 0 && A.nodeType !== 3 || (E = h + i), A !== s || r !== 0 && A.nodeType !== 3 || (z = h + r), A.nodeType === 3 && (h += A.nodeValue.length), (ee = A.firstChild) !== null; )
                H = A, A = ee;
              for (; ; ) {
                if (A === e) break t;
                if (H === l && ++k === i && (E = h), H === s && ++K === r && (z = h), (ee = A.nextSibling) !== null) break;
                A = H, H = A.parentNode;
              }
              A = ee;
            }
            l = E === -1 || z === -1 ? null : { start: E, end: z };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (Fs = { focusedElem: e, selectionRange: l }, rr = !1, n = (n & 335544064) === n, ht = t, t = n ? 9270 : 1024; ht !== null; ) {
      if (e = ht, n && (l = e.deletions, l !== null))
        for (i = 0; i < l.length; i++)
          n && ws(l[i]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        n && cg(e), Mo(n);
      else {
        if (e.tag === 22) {
          if (l = e.alternate, e.memoizedState !== null) {
            l !== null && l.memoizedState === null && n && ws(l), Mo(n);
            continue;
          } else if (l !== null && l.memoizedState !== null) {
            n && cg(e), Mo(n);
            continue;
          }
        }
        l = e.child, (e.subtreeFlags & t) !== 0 && l !== null ? (l.return = e, ht = l) : (n && fg(e), Mo(n));
      }
    }
    Gt = null;
  }
  function Mo(e) {
    for (; ht !== null; ) {
      var t = ht, n = e, l = t.alternate, r = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((r & 1024) !== 0 && l !== null) {
            n = void 0, r = l.memoizedProps, l = l.memoizedState;
            var i = t.stateNode;
            try {
              var s = na(
                t.type,
                r
              );
              n = i.getSnapshotBeforeUpdate(
                s,
                l
              ), i.__reactInternalSnapshotBeforeUpdate = n;
            } catch (h) {
              Ve(t, t.return, h);
            }
          }
          break;
        case 3:
          if ((r & 1024) !== 0) {
            if (l = t.stateNode.containerInfo, n = l.nodeType, n === 9)
              af(l);
            else if (n === 1)
              switch (l.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  af(l);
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
          n && l !== null && (n = Un(
            l.memoizedProps,
            l.stateNode
          ), r = t.memoizedProps, r = Hn(r.default, r.update), r !== "none" && Ya(
            l,
            n,
            r,
            l.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((r & 1024) !== 0) throw Error(c(163));
      }
      if (l = t.sibling, l !== null) {
        l.return = t.return, ht = l;
        break;
      }
      ht = t.return;
    }
  }
  function gg(e, t, n) {
    var l = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        En(e, n), l & 4 && Ir(5, n);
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
            var r = na(
              n.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                r,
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
        l & 64 && lg(n), l & 512 && yn(n, n.return);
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
            Zm(e, t);
          } catch (s) {
            Ve(n, n.return, s);
          }
        }
        break;
      case 27:
        t === null && l & 4 && og(n);
      case 26:
      case 5:
        En(e, n), t === null && l & 4 && gs(n), l & 512 && yn(n, n.return);
        break;
      case 12:
        En(e, n);
        break;
      case 31:
        En(e, n), l & 4 && bg(e, n);
        break;
      case 13:
        En(e, n), l & 4 && xg(e, n), l & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = H1.bind(
          null,
          n
        ), px(e, n))));
        break;
      case 22:
        if (l = n.memoizedState !== null || mt, !l) {
          var i = t !== null && t.memoizedState !== null || Be;
          t = mt, r = Be, mt = l, (Be = i) && !r ? (l = 2, (n.subtreeFlags & 8772) !== 0 && (l |= 1), un(
            e,
            n,
            l
          )) : En(e, n), mt = t, Be = r;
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
  function Ts(e, t) {
    for (e = e.child; e !== null; )
      vg(e, t), e = e.sibling;
  }
  function vg(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var n = e.stateNode;
          if (t) {
            var l = n.style;
            typeof l.setProperty == "function" ? l.setProperty("display", "none", "important") : l.display = "none";
          } else {
            var r = e.stateNode, i = e.memoizedProps.style, s = i != null && i.hasOwnProperty("display") ? i.display : null;
            r.style.display = s == null || typeof s == "boolean" ? "" : ("" + s).trim();
          }
        } catch (E) {
          Ve(e, e.return, E);
        }
        Ns(e, t);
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
          var h = e.stateNode;
          t ? c0(h, !0) : c0(e.stateNode, !1);
        } catch (E) {
          Ve(e, e.return, E);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Ts(e, t);
        break;
      default:
        Ts(e, t);
    }
  }
  function Ns(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var n = e, l = t;
          switch (n.tag) {
            case 4:
              vg(n, l);
              break e;
            case 22:
              n.memoizedState === null && Ns(n, l);
              break e;
            default:
              Ns(n, l);
          }
        }
        e = e.sibling;
      }
  }
  function pg(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, pg(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Hi(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Ke = null, Dt = !1;
  function on(e, t, n) {
    for (n = n.child; n !== null; )
      yg(e, t, n), n = n.sibling;
  }
  function yg(e, t, n) {
    if (Bt && typeof Bt.onCommitFiberUnmount == "function")
      try {
        Bt.onCommitFiberUnmount(wr, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        Be || xt(n, t), on(
          e,
          t,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Be && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        Be || xt(n, t), Fr(n);
        var l = Ke, r = Dt;
        _l(n.type) && (Ke = n.stateNode, Dt = !1), on(
          e,
          t,
          n
        ), S0(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), Ke = l, Dt = r;
        break;
      case 5:
        Be || xt(n, t), Fr(n);
      case 6:
        if (n.tag === 6 && Fr(n), l = Ke, r = Dt, Ke = null, on(
          e,
          t,
          n
        ), Ke = l, Dt = r, Ke !== null)
          if (Dt)
            try {
              (Ke.nodeType === 9 ? Ke.body : Ke.nodeName === "HTML" ? Ke.ownerDocument.body : Ke).removeChild(n.stateNode), je = !0;
            } catch (i) {
              Ve(
                n,
                t,
                i
              );
            }
          else
            try {
              Ke.removeChild(n.stateNode), je = !0;
            } catch (i) {
              Ve(
                n,
                t,
                i
              );
            }
        break;
      case 18:
        Ke !== null && (Dt ? (e = Ke, o0(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), ir(e)) : o0(Ke, n.stateNode));
        break;
      case 4:
        l = Ke, r = Dt, Ke = n.stateNode.containerInfo, Dt = !0, on(
          e,
          t,
          n
        ), Ke = l, Dt = r;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        yl(2, n, t), Be || yl(4, n, t), on(
          e,
          t,
          n
        );
        break;
      case 1:
        Be || (xt(n, t), l = n.stateNode, typeof l.componentWillUnmount == "function" && ag(
          n,
          t,
          l
        )), on(
          e,
          t,
          n
        );
        break;
      case 21:
        on(
          e,
          t,
          n
        );
        break;
      case 22:
        Be = (l = Be) || n.memoizedState !== null, on(
          e,
          t,
          n
        ), Be = l;
        break;
      case 30:
        xt(n, t), on(
          e,
          t,
          n
        );
        break;
      case 7:
        Be || xt(n, t), on(
          e,
          t,
          n
        );
        break;
      default:
        on(
          e,
          t,
          n
        );
    }
  }
  function bg(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        ir(e);
      } catch (n) {
        Ve(t, t.return, n);
      }
    }
  }
  function xg(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        ir(e);
      } catch (n) {
        Ve(t, t.return, n);
      }
  }
  function _1(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new hg()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new hg()), t;
      default:
        throw Error(c(435, e.tag));
    }
  }
  function Do(e, t) {
    var n = _1(e);
    t.forEach(function(l) {
      if (!n.has(l)) {
        n.add(l);
        var r = L1.bind(null, e, l);
        l.then(r, r);
      }
    });
  }
  function Nt(e, t, n) {
    var l = t.deletions;
    if (l !== null)
      for (var r = 0; r < l.length; r++) {
        var i = l[r], s = e, h = t, E = h;
        e: for (; E !== null; ) {
          switch (E.tag) {
            case 27:
              if (_l(E.type)) {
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
        yg(s, h, i), Ke = null, Dt = !1, s = i.alternate, s !== null && (s.return = null), i.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        wg(t, e, n), t = t.sibling;
  }
  var cn = null;
  function wg(e, t, n) {
    var l = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (r & 4 && (l = e.updateQueue, l = l !== null ? l.events : null, l !== null))
          for (var i = 0; i < l.length; i++) {
            var s = l[i];
            s.ref.impl = s.nextImpl;
          }
        Nt(t, e, n), Ot(e), r & 4 && (yl(3, e, e.return), Ir(3, e), yl(5, e, e.return));
        break;
      case 1:
        Nt(t, e, n), Ot(e), r & 512 && (Be || l === null || xt(l, l.return)), r & 64 && mt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
        break;
      case 26:
        if (i = cn, Nt(t, e, n), Ot(e), r & 512 && (Be || l === null || xt(l, l.return)), r & 4)
          if (r = l !== null ? l.memoizedState : null, n = e.memoizedState, l === null)
            if (n === null)
              if (e.stateNode === null)
                if (mt)
                  e.stateNode = a0(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, n = e.memoizedProps, r = i.ownerDocument || i;
                    t: switch (t) {
                      case "title":
                        l = r.getElementsByTagName("title")[0], (!l || l[Cr] || l[vt] || l.namespaceURI === "http://www.w3.org/2000/svg" || l.hasAttribute("itemprop")) && (l = r.createElement(t), r.head.insertBefore(
                          l,
                          r.querySelector("head > title")
                        )), wt(l, t, n), l[vt] = e, ft(l), t = l;
                        break e;
                      case "link":
                        if (i = O0(
                          "link",
                          "href",
                          r
                        ).get(t + (n.href || ""))) {
                          for (s = 0; s < i.length; s++)
                            if (l = i[s], l.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && l.getAttribute("rel") === (n.rel == null ? null : n.rel) && l.getAttribute("title") === (n.title == null ? null : n.title) && l.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              i.splice(s, 1);
                              break t;
                            }
                        }
                        l = r.createElement(t), wt(l, t, n), r.head.appendChild(l);
                        break;
                      case "meta":
                        if (i = O0(
                          "meta",
                          "content",
                          r
                        ).get(t + (n.content || ""))) {
                          for (s = 0; s < i.length; s++)
                            if (l = i[s], l.getAttribute("content") === (n.content == null ? null : "" + n.content) && l.getAttribute("name") === (n.name == null ? null : n.name) && l.getAttribute("property") === (n.property == null ? null : n.property) && l.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && l.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              i.splice(s, 1);
                              break t;
                            }
                        }
                        l = r.createElement(t), wt(l, t, n), r.head.appendChild(l);
                        break;
                      default:
                        throw Error(c(468, t));
                    }
                    l[vt] = e, ft(l), t = l;
                  }
                  e.stateNode = t;
                }
              else
                mt || df(i, e.type, e.stateNode);
            else
              e.stateNode = N0(
                i,
                n,
                e.memoizedProps
              );
          else
            r !== n ? (r === null ? (t = l.stateNode, t === null || Be || t.parentNode.removeChild(t)) : r.count--, n === null ? mt || df(i, e.type, e.stateNode) : N0(i, n, e.memoizedProps)) : n === null && e.stateNode !== null && vs(
              e,
              e.memoizedProps,
              l.memoizedProps
            );
        break;
      case 27:
        Nt(t, e, n), Ot(e), r & 512 && (Be || l === null || xt(l, l.return)), l !== null && r & 4 && vs(
          e,
          e.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (i = wn, wn = !1, Nt(t, e, n), wn = i, Ot(e), r & 512 && (Be || l === null || xt(l, l.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            Ea(t, ""), je = !0;
          } catch (k) {
            Ve(e, e.return, k);
          }
        }
        r & 4 && e.stateNode != null && (t = e.memoizedProps, vs(
          e,
          t,
          l !== null ? l.memoizedProps : t
        )), r & 1024 && (Cs = !0);
        break;
      case 6:
        if (Nt(t, e, n), Ot(e), r & 4) {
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
        if (je = !1, Jo = null, i = cn, cn = oi(t.containerInfo), Nt(t, e, n), cn = i, Ot(e), r & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            ir(t.containerInfo);
          } catch (k) {
            Ve(e, e.return, k);
          }
        Cs && (Cs = !1, Sg(e)), je = !1;
        break;
      case 4:
        r = wn, wn = mt, l = qd(), i = cn, cn = oi(
          e.stateNode.containerInfo
        ), Nt(t, e, n), Ot(e), cn = i, je && $r && (zo = !0), je = l, wn = r;
        break;
      case 12:
        Nt(t, e, n), Ot(e);
        break;
      case 31:
        Nt(t, e, n), Ot(e), r & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Do(e, t)));
        break;
      case 13:
        Nt(t, e, n), Ot(e), e.child.flags & 8192 && e.memoizedState !== null != (l !== null && l.memoizedState !== null) && (Ho = Lt()), r & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Do(e, t)));
        break;
      case 22:
        i = e.memoizedState !== null, s = l !== null && l.memoizedState !== null;
        var h = mt, E = Be, z = wn;
        mt = h || i, wn = z || i, Be = E || s, Nt(t, e, n), Be = E, wn = z, mt = h, Ot(e), r & 8192 && (t = e.stateNode, t._visibility = i ? t._visibility & -2 : t._visibility | 1, !i || l === null || s || mt || Be || (t = s || Be, n = mt, l = Be, mt = i || mt, Be = t, bl(e, 2), mt = n, Be = l), !i && wn || Ts(e, i)), r & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, Do(e, n))));
        break;
      case 19:
        Nt(t, e, n), Ot(e), r & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Do(e, t)));
        break;
      case 30:
        r & 512 && (Be || l === null || xt(l, l.return)), r = qd(), i = $r, s = (n & 335544064) === n, h = e.memoizedProps, $r = s && Hn(
          h.default,
          h.update
        ) !== "none", Nt(t, e, n), Ot(e), s && l !== null && je && (e.flags |= 4), $r = i, je = r;
        break;
      case 21:
        break;
      case 7:
        r & 512 && (Be || l === null || xt(l, l.return)), l && l.stateNode !== null && (l.stateNode._fragmentFiber = e);
      default:
        Nt(t, e, n), Ot(e);
    }
  }
  function Ot(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var n, l = e.return; l !== null; ) {
          if (ig(l)) {
            n = l;
            break;
          }
          l = l.return;
        }
        l = null;
        for (var r = e.return; r !== null; ) {
          if (hs(r)) {
            var i = r.stateNode;
            l === null ? l = [i] : l.push(i);
          }
          if (ms(r)) break;
          r = r.return;
        }
        var s = l;
        if (n == null) throw Error(c(160));
        switch (n.tag) {
          case 27:
            var h = n.stateNode, E = ps(e);
            No(
              e,
              E,
              h,
              s
            );
            break;
          case 5:
            var z = n.stateNode;
            n.flags & 32 && (Ea(z, ""), n.flags &= -33);
            var k = ps(e);
            No(
              e,
              k,
              z,
              s
            );
            break;
          case 3:
          case 4:
            var K = n.stateNode.containerInfo, A = ps(e);
            ys(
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
  function Sg(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Sg(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, rr = !0, t.reset(), rr = !1), e = e.sibling;
      }
  }
  function qa(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Eg(t, e), t = t.sibling;
    else mg(t);
  }
  function Eg(e, t) {
    var n = e.alternate;
    if (n === null) bs(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (_s = Sn = !1, ug(), qa(t, e), !Sn && !zo) {
            if (e = bn, e !== null)
              for (var l = 0; l < e.length; l += 3) {
                n = e[l];
                var r = e[l + 1];
                s0(n, e[l + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + r + ")"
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
            )), _s = !0;
          }
          bn = null;
          break;
        case 5:
          qa(t, e);
          break;
        case 4:
          l = Sn, Sn = !1, qa(t, e), Sn && (zo = !0), Sn = l;
          break;
        case 22:
          e.memoizedState === null && (n.memoizedState !== null ? bs(e, !1) : qa(t, e));
          break;
        case 30:
          l = Sn, r = ug(), Sn = !1, qa(t, e), Sn && (e.flags |= 4);
          var i = e.memoizedProps, s = e.stateNode;
          t = Un(i, s), s = Un(n.memoizedProps, s);
          var h = Hn(i.default, i.update);
          h === "none" ? t = !1 : (i = n.memoizedState, n.memoizedState = null, n = e.child, Mt = 0, t = Es(
            e,
            n,
            t,
            s,
            h,
            i,
            !0
          ), Mt !== (i === null ? 0 : i.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Pa(
            e,
            e.memoizedProps.onUpdate
          ), bn = r) : r !== null && (r.push.apply(r, bn), bn = r), Sn = (e.flags & 32) !== 0 ? !0 : l;
          break;
        default:
          qa(t, e);
      }
  }
  function En(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        gg(e, t.alternate, t), t = t.sibling;
  }
  function bl(e, t) {
    for (e = e.child; e !== null; ) {
      var n = e, l = t;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          yl(4, n, n.return), bl(
            n,
            l
          );
          break;
        case 1:
          xt(n, n.return);
          var r = n.stateNode;
          typeof r.componentWillUnmount == "function" && ag(
            n,
            n.return,
            r
          ), bl(
            n,
            l
          );
          break;
        case 27:
          (l & 2) !== 0 && S0(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          xt(n, n.return), n.tag !== 5 && n.tag !== 27 || Fr(n), bl(
            n,
            l
          );
          break;
        case 6:
          Fr(n);
          break;
        case 26:
          xt(n, n.return), r = n.stateNode, n.memoizedState !== null || r === null || Be || r.parentNode.removeChild(r), bl(
            n,
            l
          );
          break;
        case 22:
          n.memoizedState === null && bl(
            n,
            l
          );
          break;
        case 30:
          xt(n, n.return), bl(
            n,
            l
          );
          break;
        case 7:
          xt(n, n.return);
        default:
          bl(
            n,
            l
          );
      }
      e = e.sibling;
    }
  }
  function un(e, t, n) {
    for (n = (t.subtreeFlags & 8772) !== 0 ? n : n & -2, t = t.child; t !== null; ) {
      var l = t.alternate, r = e, i = t, s = i.flags, h = (n & 1) !== 0;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          un(
            r,
            i,
            n
          ), Ir(4, i);
          break;
        case 1:
          if (un(
            r,
            i,
            n
          ), l = i, r = l.stateNode, typeof r.componentDidMount == "function")
            try {
              r.componentDidMount();
            } catch (k) {
              Ve(l, l.return, k);
            }
          if (l = i, r = l.updateQueue, r !== null) {
            var E = l.stateNode;
            try {
              var z = r.shared.hiddenCallbacks;
              if (z !== null)
                for (r.shared.hiddenCallbacks = null, r = 0; r < z.length; r++)
                  Qm(z[r], E);
            } catch (k) {
              Ve(l, l.return, k);
            }
          }
          h && s & 64 && lg(i), yn(i, i.return);
          break;
        case 27:
          (n & 2) !== 0 && og(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || rg(i), un(
            r,
            i,
            n
          ), h && l === null && s & 4 && gs(i), yn(i, i.return);
          break;
        case 6:
          rg(i);
          break;
        case 26:
          E = i.stateNode, i.memoizedState !== null || E === null || mt || df(
            oi(E.ownerDocument),
            i.type,
            E
          ), un(
            r,
            i,
            n
          ), h && l === null && s & 4 && gs(i), yn(i, i.return);
          break;
        case 12:
          un(
            r,
            i,
            n
          );
          break;
        case 31:
          un(
            r,
            i,
            n
          ), h && s & 4 && bg(r, i);
          break;
        case 13:
          un(
            r,
            i,
            n
          ), h && s & 4 && xg(r, i);
          break;
        case 22:
          i.memoizedState === null && un(
            r,
            i,
            n
          ), yn(i, i.return);
          break;
        case 30:
          un(
            r,
            i,
            n
          ), yn(i, i.return);
          break;
        case 7:
          yn(i, i.return);
        default:
          un(
            r,
            i,
            n
          );
      }
      t = t.sibling;
    }
  }
  function Os(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Lr(n));
  }
  function As(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Lr(e));
  }
  function tn(e, t, n, l) {
    var r = (n & 335544064) === n;
    if (t.subtreeFlags & (r ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Cg(
          e,
          t,
          n,
          l
        ), t = t.sibling;
    else r && dg(t);
  }
  function Cg(e, t, n, l) {
    var r = (n & 335544064) === n;
    r && t.alternate === null && t.return !== null && t.return.alternate !== null && Ro(t);
    var i = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        tn(
          e,
          t,
          n,
          l
        ), i & 2048 && Ir(9, t);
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
        ), r && _s && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), i & 2048 && (i = null, t.alternate !== null && (i = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== i && (t.refCount++, i != null && Lr(i)));
        break;
      case 12:
        if (i & 2048) {
          tn(
            e,
            t,
            n,
            l
          ), i = t.stateNode;
          try {
            var s = t.memoizedProps, h = s.id, E = s.onPostCommit;
            typeof E == "function" && E(
              h,
              t.alternate === null ? "mount" : "update",
              i.passiveEffectDuration,
              -0
            );
          } catch (z) {
            Ve(t, t.return, z);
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
        s = t.stateNode, h = t.alternate, t.memoizedState !== null ? (r && h !== null && h.memoizedState === null && Ro(h), s._visibility & 2 ? tn(
          e,
          t,
          n,
          l
        ) : Wr(
          e,
          t
        )) : (r && h !== null && h.memoizedState !== null && Ro(t), s._visibility & 2 ? tn(
          e,
          t,
          n,
          l
        ) : (s._visibility |= 2, Ga(
          e,
          t,
          n,
          l,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), i & 2048 && Os(h, t);
        break;
      case 24:
        tn(
          e,
          t,
          n,
          l
        ), i & 2048 && As(t.alternate, t);
        break;
      case 30:
        r && (i = t.alternate, i !== null && (xn(i.child, !0), xn(t.child, !0))), tn(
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
  function Ga(e, t, n, l, r) {
    for (r = r && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var i = e, s = t, h = n, E = l, z = s.flags;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          Ga(
            i,
            s,
            h,
            E,
            r
          ), Ir(8, s);
          break;
        case 23:
          break;
        case 22:
          var k = s.stateNode;
          s.memoizedState !== null ? k._visibility & 2 ? Ga(
            i,
            s,
            h,
            E,
            r
          ) : Wr(
            i,
            s
          ) : (k._visibility |= 2, Ga(
            i,
            s,
            h,
            E,
            r
          )), r && z & 2048 && Os(
            s.alternate,
            s
          );
          break;
        case 24:
          Ga(
            i,
            s,
            h,
            E,
            r
          ), r && z & 2048 && As(s.alternate, s);
          break;
        default:
          Ga(
            i,
            s,
            h,
            E,
            r
          );
      }
      t = t.sibling;
    }
  }
  function Wr(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e, l = t, r = l.flags;
        switch (l.tag) {
          case 22:
            Wr(n, l), r & 2048 && Os(
              l.alternate,
              l
            );
            break;
          case 24:
            Wr(n, l), r & 2048 && As(l.alternate, l);
            break;
          default:
            Wr(n, l);
        }
        t = t.sibling;
      }
  }
  var la = 8192;
  function aa(e, t, n) {
    if (e.subtreeFlags & la)
      for (e = e.child; e !== null; )
        _g(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function _g(e, t, n) {
    switch (e.tag) {
      case 26:
        aa(
          e,
          t,
          n
        ), e.flags & la && (e.memoizedState !== null ? zx(
          n,
          cn,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && M0(n, e)));
        break;
      case 5:
        aa(
          e,
          t,
          n
        ), e.flags & la && (e = e.stateNode, (t & 335544128) === t && M0(n, e));
        break;
      case 3:
      case 4:
        var l = cn;
        cn = oi(e.stateNode.containerInfo), aa(
          e,
          t,
          n
        ), cn = l;
        break;
      case 22:
        e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = la, la = 16777216, aa(
          e,
          t,
          n
        ), la = l) : aa(
          e,
          t,
          n
        ));
        break;
      case 30:
        if ((e.flags & la) !== 0 && (l = e.memoizedProps.name, l != null && l !== "auto")) {
          var r = e.stateNode;
          r.paired = null, Gt === null && (Gt = /* @__PURE__ */ new Map()), Gt.set(l, r);
        }
        aa(
          e,
          t,
          n
        );
        break;
      default:
        aa(
          e,
          t,
          n
        );
    }
  }
  function Tg(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function ei(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var l = t[n];
          ht = l, Og(
            l,
            e
          );
        }
      Tg(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Ng(e), e = e.sibling;
  }
  function Ng(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        ei(e), e.flags & 2048 && yl(9, e, e.return);
        break;
      case 3:
        ei(e);
        break;
      case 12:
        ei(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, jo(e)) : ei(e);
        break;
      default:
        ei(e);
    }
  }
  function jo(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var l = t[n];
          ht = l, Og(
            l,
            e
          );
        }
      Tg(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          yl(8, t, t.return), jo(t);
          break;
        case 22:
          n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, jo(t));
          break;
        default:
          jo(t);
      }
      e = e.sibling;
    }
  }
  function Og(e, t) {
    for (; ht !== null; ) {
      var n = ht;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          yl(8, n, t);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var l = n.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          Lr(n.memoizedState.cache);
      }
      if (l = n.child, l !== null) l.return = n, ht = l;
      else
        e: for (n = e; ht !== null; ) {
          l = ht;
          var r = l.sibling, i = l.return;
          if (pg(l), l === n) {
            ht = null;
            break e;
          }
          if (r !== null) {
            r.return = i, ht = r;
            break e;
          }
          ht = i;
        }
    }
  }
  var T1 = {
    getCacheForType: function(e) {
      var t = pt(tt), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return pt(tt).controller.signal;
    }
  }, N1 = typeof WeakMap == "function" ? WeakMap : Map, He = 0, Ge = null, Te = null, Ae = 0, ke = 0, Xt = null, xl = !1, Xa = !1, Rs = !1, Qn = 0, Ie = 0, wl = 0, ra = 0, Uo = 0, Qt = 0, Qa = 0, ti = null, jt = null, zs = !1, Ho = 0, Ag = 0, Lo = 1 / 0, Bo = null, Sl = null, Je = 0, sn = null, ia = null, Cn = 0, Ms = 0, Ds = null, Rg = null, Za = null, Ka = null, Ja = null, ni = 0, ko = null;
  function Zt() {
    return (He & 2) !== 0 && Ae !== 0 ? Ae & -Ae : $.T !== null ? Gs() : Dd();
  }
  function zg() {
    if (Qt === 0)
      if ((Ae & 536870912) === 0 || Ce) {
        var e = Mi;
        Mi <<= 1, (Mi & 3932160) === 0 && (Mi = 262144), Qt = e;
      } else Qt = 536870912;
    return e = yt.current, e !== null && (e.flags |= 32), Qt;
  }
  function Pa(e, t) {
    if (t != null) {
      var n = e.stateNode, l = n.ref;
      l === null && (l = n.ref = f0(
        Un(e.memoizedProps, n)
      )), Ka === null && (Ka = []), Ka.push(t.bind(null, l));
    }
  }
  function Ut(e, t, n) {
    (e === Ge && (ke === 2 || ke === 9) || e.cancelPendingCommit !== null) && (Ia(e, 0), El(
      e,
      Ae,
      Qt,
      !1
    )), Er(e, n), ((He & 2) === 0 || e !== Ge) && (e === Ge && ((He & 2) === 0 && (ra |= n), Ie === 4 && El(
      e,
      Ae,
      Qt,
      !1
    )), _n(e));
  }
  function Mg(e, t, n) {
    if ((He & 6) !== 0) throw Error(c(327));
    var l = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Sr(e, t), r = l ? R1(e, t) : Us(e, t, !0), i = l;
    do {
      if (r === 0) {
        Xa && !l && El(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, i && !O1(n)) {
          r = Us(e, t, !1), i = !1;
          continue;
        }
        if (r === 2) {
          if (i = t, e.errorRecoveryDisabledLanes & i)
            var s = 0;
          else
            s = e.pendingLanes & -536870913, s = s !== 0 ? s : s & 536870912 ? 536870912 : 0;
          if (s !== 0) {
            t = s;
            e: {
              var h = e;
              r = ti;
              var E = h.current.memoizedState.isDehydrated;
              if (E && (Ia(h, s).flags |= 256), s = Us(
                h,
                s,
                !1
              ), s !== 2 && s !== 6) {
                if (Rs && !E) {
                  h.errorRecoveryDisabledLanes |= i, ra |= i, r = 4;
                  break e;
                }
                i = jt, jt = r, i !== null && (jt === null ? jt = i : jt.push.apply(
                  jt,
                  i
                ));
              }
              r = s;
            }
            if (i = !1, r !== 2) continue;
          }
        }
        if (r === 1) {
          Ia(e, 0), El(e, t, 0, !0);
          break;
        }
        e: {
          switch (l = e, i = r, i) {
            case 0:
            case 1:
              throw Error(c(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              El(
                l,
                t,
                Qt,
                !xl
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
          if ((t & 62914560) === t && (r = Ho + 300 - Lt(), 10 < r)) {
            if (El(
              l,
              t,
              Qt,
              !xl
            ), ji(l, 0, !0) !== 0) break e;
            Cn = t, l.timeoutHandle = ef(
              Dg.bind(
                null,
                l,
                n,
                jt,
                Bo,
                zs,
                t,
                Qt,
                ra,
                Qa,
                xl,
                i,
                "Throttled",
                -0,
                0
              ),
              r
            );
            break e;
          }
          Dg(
            l,
            n,
            jt,
            Bo,
            zs,
            t,
            Qt,
            ra,
            Qa,
            xl,
            i,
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
  function Dg(e, t, n, l, r, i, s, h, E, z, k, K, A, H) {
    e.timeoutHandle = -1;
    var ee = t.subtreeFlags, fe = (i & 335544064) === i;
    if (K = null, (fe || ee & 8192 || (ee & 16785408) === 16785408) && (K = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: gn
    }, Gt = null, _g(
      t,
      i,
      K
    ), fe && (ee = K, fe = e.containerInfo, fe = (fe.nodeType === 9 ? fe : fe.ownerDocument).__reactViewTransition, fe != null && (ee.count++, ee.waitingForViewTransition = !0, ee = si.bind(ee), fe.finished.then(ee, ee))), ee = (i & 62914560) === i ? Ho - Lt() : (i & 4194048) === i ? Ag - Lt() : 0, ee = Mx(
      K,
      ee
    ), ee !== null)) {
      Cn = i, e.cancelPendingCommit = ee(
        Yg.bind(
          null,
          e,
          t,
          i,
          n,
          l,
          r,
          s,
          h,
          E,
          z,
          k,
          K,
          null,
          A,
          H
        )
      ), El(e, i, s, !z);
      return;
    }
    Yg(
      e,
      t,
      i,
      n,
      l,
      r,
      s,
      h,
      E,
      z,
      k,
      K
    );
  }
  function O1(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var l = 0; l < n.length; l++) {
          var r = n[l], i = r.getSnapshot;
          r = r.value;
          try {
            if (!Yt(i(), r)) return !1;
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
  function El(e, t, n, l) {
    t = Od(e, t), t &= ~Uo, t &= ~ra, e.suspendedLanes |= t, e.pingedLanes &= ~t, l && (e.warmLanes |= t), l = e.expirationTimes;
    for (var r = t; 0 < r; ) {
      var i = 31 - kt(r), s = 1 << i;
      l[i] = -1, r &= ~s;
    }
    n !== 0 && Rd(e, n, t);
  }
  function Vo() {
    return (He & 6) === 0 ? (li(0), !1) : !0;
  }
  function js() {
    if (Te !== null) {
      if (ke === 0)
        var e = Te.return;
      else
        e = Te, kn = Kl = null, qu(e), Ha = null, Vr = 0, e = Te;
      for (; e !== null; )
        ng(e.alternate, e), e = e.return;
      Te = null;
    }
  }
  function Ia(e, t) {
    var n = e.timeoutHandle;
    return n !== -1 && (e.timeoutHandle = -1, $1(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Cn = 0, js(), Ge = e, Te = n = Ln(e.current, null), Ae = t, ke = 0, Xt = null, xl = !1, Xa = Sr(e, t), Rs = !1, Qa = Qt = Uo = ra = wl = Ie = 0, jt = ti = null, zs = !1, Qn = Od(e, t), Ki(), n;
  }
  function jg(e, t) {
    Se = null, $.H = bo, t === Ua || t === ao ? (t = Ym(), ke = 3) : t === Au ? (t = Ym(), ke = 4) : ke = t === ls ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Xt = t, Te === null && (Ie = 1, xo(
      e,
      Ft(t, e.current)
    ));
  }
  function Ug() {
    var e = yt.current;
    return e === null ? !0 : (Ae & 4194048) === Ae ? Ct === null : (Ae & 62914560) === Ae || (Ae & 536870912) !== 0 ? e === Ct : !1;
  }
  function Hg() {
    var e = $.H;
    return $.H = bo, e === null ? bo : e;
  }
  function Lg() {
    var e = $.A;
    return $.A = T1, e;
  }
  function Yo() {
    Ie = 4, xl || (Ae & 4194048) !== Ae && yt.current !== null || (Xa = !0), (wl & 134217727) === 0 && (ra & 134217727) === 0 || Ge === null || El(
      Ge,
      Ae,
      Qt,
      !1
    );
  }
  function Us(e, t, n) {
    var l = He;
    He |= 2;
    var r = Hg(), i = Lg();
    (Ge !== e || Ae !== t) && (Bo = null, Ia(e, t)), t = !1;
    var s = Ie;
    e: do
      try {
        if (ke !== 0 && Te !== null) {
          var h = Te, E = Xt;
          switch (ke) {
            case 8:
              js(), s = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              yt.current === null && (t = !0);
              var z = ke;
              if (ke = 0, Xt = null, Fa(e, h, E, z), n && Xa) {
                s = 0;
                break e;
              }
              break;
            default:
              z = ke, ke = 0, Xt = null, Fa(e, h, E, z);
          }
        }
        A1(), s = Ie;
        break;
      } catch (k) {
        jg(e, k);
      }
    while (!0);
    return t && e.shellSuspendCounter++, kn = Kl = null, He = l, $.H = r, $.A = i, Te === null && (Ge = null, Ae = 0, Ki()), s;
  }
  function A1() {
    for (; Te !== null; ) Bg(Te);
  }
  function R1(e, t) {
    var n = He;
    He |= 2;
    var l = Hg(), r = Lg();
    Ge !== e || Ae !== t ? (Bo = null, Lo = Lt() + 500, Ia(e, t)) : Xa = Sr(
      e,
      t
    );
    e: do
      try {
        if (ke !== 0 && Te !== null) {
          t = Te;
          var i = Xt;
          t: switch (ke) {
            case 1:
              ke = 0, Xt = null, Fa(e, t, i, 1);
              break;
            case 2:
            case 9:
              if (km(i)) {
                ke = 0, Xt = null, kg(t);
                break;
              }
              t = function() {
                ke !== 2 && ke !== 9 || Ge !== e || (ke = 7), _n(e);
              }, i.then(t, t);
              break e;
            case 3:
              ke = 7;
              break e;
            case 4:
              ke = 5;
              break e;
            case 7:
              km(i) ? (ke = 0, Xt = null, kg(t)) : (ke = 0, Xt = null, Fa(e, t, i, 7));
              break;
            case 5:
              var s = null;
              switch (Te.tag) {
                case 26:
                  s = Te.memoizedState;
                case 5:
                case 27:
                  var h = Te;
                  if (s ? R0(s) : h.stateNode.complete) {
                    ke = 0, Xt = null;
                    var E = h.sibling;
                    if (E !== null) Te = E;
                    else {
                      var z = h.return;
                      z !== null ? (Te = z, qo(z)) : Te = null;
                    }
                    break t;
                  }
              }
              ke = 0, Xt = null, Fa(e, t, i, 5);
              break;
            case 6:
              ke = 0, Xt = null, Fa(e, t, i, 6);
              break;
            case 8:
              js(), Ie = 6;
              break e;
            default:
              throw Error(c(462));
          }
        }
        z1();
        break;
      } catch (k) {
        jg(e, k);
      }
    while (!0);
    return kn = Kl = null, $.H = l, $.A = r, He = n, Te !== null ? 0 : (Ge = null, Ae = 0, Ki(), Ie);
  }
  function z1() {
    for (; Te !== null && !Jy(); )
      Bg(Te);
  }
  function Bg(e) {
    var t = eg(e.alternate, e, Qn);
    e.memoizedProps = e.pendingProps, t === null ? qo(e) : Te = t;
  }
  function kg(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Kh(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Ae
        );
        break;
      case 11:
        t = Kh(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Ae
        );
        break;
      case 5:
        qu(t);
        var l = t;
        l === dt && (Ce ? (Wi(l), l.tag === 5 && l.stateNode != null && (Xe = l.stateNode)) : (Wi(l), Ce = !0));
      default:
        ng(n, t), t = Te = Om(t, Qn), t = eg(n, t, Qn);
    }
    e.memoizedProps = e.pendingProps, t === null ? qo(e) : Te = t;
  }
  function Fa(e, t, n, l) {
    kn = Kl = null, qu(t), Ha = null, Vr = 0;
    var r = t.return;
    try {
      if (y1(
        e,
        r,
        t,
        n,
        Ae
      )) {
        Ie = 1, xo(
          e,
          Ft(n, e.current)
        ), Te = null;
        return;
      }
    } catch (i) {
      if (r !== null) throw Te = r, i;
      Ie = 1, xo(
        e,
        Ft(n, e.current)
      ), Te = null;
      return;
    }
    t.flags & 32768 ? (Ce || l === 1 ? e = !0 : Xa || (Ae & 536870912) !== 0 ? e = !1 : (xl = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = yt.current, l !== null && l.tag === 13 && (l.flags |= 16384))), Vg(t, e)) : qo(t);
  }
  function qo(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Vg(
          t,
          xl
        );
        return;
      }
      e = t.return;
      var n = S1(
        t.alternate,
        t,
        Qn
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
  function Vg(e, t) {
    do {
      var n = E1(e.alternate, e);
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
  function Yg(e, t, n, l, r, i, s, h, E, z, k, K) {
    e.cancelPendingCommit = null;
    do
      Go();
    while (Je !== 0);
    if ((He & 6) !== 0) throw Error(c(327));
    if (t !== null) {
      if (t === e.current) throw Error(c(177));
      e === Ge && (Te = Ge = null, Ae = 0), ia = t, sn = e, Cn = n, Ds = r, Rg = l, M1(
        e,
        t,
        n,
        s,
        h,
        E,
        K
      );
    }
  }
  function M1(e, t, n, l, r, i, s) {
    var h = t.lanes | t.childLanes;
    if (Ms = h, h |= vu, ab(
      e,
      n,
      h,
      l,
      r,
      i
    ), Ka = null, (n & 335544064) === n ? (Ja = i1(e), l = 10262) : (Ja = null, l = 10256), (t.subtreeFlags & l) !== 0 || (t.flags & l) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, B1(Ri, function() {
      return ks(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), Oo = !1, l = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || l) {
      l = $.T, $.T = null, r = re.p, re.p = 2, i = He, He |= 4;
      try {
        C1(e, t, n);
      } finally {
        He = i, re.p = r, $.T = l;
      }
    }
    Je = 1, Oo ? Za = ax(
      s,
      e.containerInfo,
      Ja,
      Hs,
      Ls,
      j1,
      Bs,
      ks,
      D1
    ) : (Hs(), Ls(), Bs());
  }
  function D1(e) {
    if (Je !== 0) {
      var t = sn.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function j1() {
    Je === 3 && (Je = 0, Eg(ia, sn), Je = 4);
  }
  function Hs() {
    if (Je === 1) {
      Je = 0;
      var e = sn, t = ia, n = Cn, l = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || l) {
        l = $.T, $.T = null;
        var r = re.p;
        re.p = 2;
        var i = He;
        He |= 4;
        try {
          $r = zo = !1, wg(t, e, n), n = Fs;
          var s = ym(e.containerInfo), h = n.focusedElem, E = n.selectionRange;
          if (s !== h && h && h.ownerDocument && pm(
            h.ownerDocument.documentElement,
            h
          )) {
            if (E !== null && fu(h)) {
              var z = E.start, k = E.end;
              if (k === void 0 && (k = z), "selectionStart" in h)
                h.selectionStart = z, h.selectionEnd = Math.min(
                  k,
                  h.value.length
                );
              else {
                var K = h.ownerDocument || document, A = K && K.defaultView || window;
                if (A.getSelection) {
                  var H = A.getSelection(), ee = h.textContent.length, fe = Math.min(E.start, ee), Ee = E.end === void 0 ? fe : Math.min(E.end, ee);
                  !H.extend && fe > Ee && (s = Ee, Ee = fe, fe = s);
                  var R = vm(
                    h,
                    fe
                  ), _ = vm(
                    h,
                    Ee
                  );
                  if (R && _ && (H.rangeCount !== 1 || H.anchorNode !== R.node || H.anchorOffset !== R.offset || H.focusNode !== _.node || H.focusOffset !== _.offset)) {
                    var U = K.createRange();
                    U.setStart(R.node, R.offset), H.removeAllRanges(), fe > Ee ? (H.addRange(U), H.extend(_.node, _.offset)) : (U.setEnd(_.node, _.offset), H.addRange(U));
                  }
                }
              }
            }
            for (K = [], H = h; H = H.parentNode; )
              H.nodeType === 1 && K.push({
                element: H,
                left: H.scrollLeft,
                top: H.scrollTop
              });
            for (typeof h.focus == "function" && h.focus(), h = 0; h < K.length; h++) {
              var Z = K[h];
              Z.element.scrollLeft = Z.left, Z.element.scrollTop = Z.top;
            }
          }
          rr = !!Is, Fs = Is = null;
        } finally {
          He = i, re.p = r, $.T = l;
        }
      }
      e.current = t, Je = 2;
    }
  }
  function Ls() {
    if (Je === 2) {
      Je = 0;
      var e = sn, t = ia, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = $.T, $.T = null;
        var l = re.p;
        re.p = 2;
        var r = He;
        He |= 4;
        try {
          gg(e, t.alternate, t);
        } finally {
          He = r, re.p = l, $.T = n;
        }
      }
      Je = 3;
    }
  }
  function Bs() {
    if (Je === 4 || Je === 3) {
      Je = 0;
      var e = Za;
      Za = null, Py();
      var t = sn, n = ia, l = Cn, r = Rg, i = (l & 335544064) === l ? 10262 : 10256;
      if ((n.subtreeFlags & i) !== 0 || (n.flags & i) !== 0 ? Je = 5 : (Je = 0, ia = sn = null, qg(t, t.pendingLanes)), i = t.pendingLanes, i === 0 && (Sl = null), Kc(l), n = n.stateNode, Bt && typeof Bt.onCommitFiberRoot == "function")
        try {
          Bt.onCommitFiberRoot(
            wr,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (r !== null) {
        n = $.T, i = re.p, re.p = 2, $.T = null;
        try {
          for (var s = t.onRecoverableError, h = 0; h < r.length; h++) {
            var E = r[h];
            s(E.value, {
              componentStack: E.stack
            });
          }
        } finally {
          $.T = n, re.p = i;
        }
      }
      if (r = Ka, s = Ja, Ja = null, r !== null && (Ka = null, s === null && (s = []), e !== null))
        for (E = 0; E < r.length; E++)
          n = (0, r[E])(
            s
          ), n !== void 0 && e.finished.finally(n);
      (Cn & 3) !== 0 && Go(), _n(t), i = t.pendingLanes, (l & 261930) !== 0 && (i & 42) !== 0 ? t === ko ? ni++ : (ni = 0, ko = t) : (ni = 0, ko = null), li(0);
    }
  }
  function qg(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Lr(t)));
  }
  function Go() {
    return Za !== null && (Za.skipTransition(), Za = null), Hs(), Ls(), Bs(), ks();
  }
  function ks() {
    if (Je !== 5) return !1;
    var e = sn, t = Ms;
    Ms = 0;
    var n = Kc(Cn), l = $.T, r = re.p;
    try {
      re.p = 32 > n ? 32 : n, $.T = null, n = Ds, Ds = null;
      var i = sn, s = Cn;
      if (Je = 0, ia = sn = null, Cn = 0, (He & 6) !== 0) throw Error(c(331));
      var h = He;
      if (He |= 4, Ng(i.current), Cg(
        i,
        i.current,
        s,
        n
      ), He = h, li(0, !1), Bt && typeof Bt.onPostCommitFiberRoot == "function")
        try {
          Bt.onPostCommitFiberRoot(wr, i);
        } catch {
        }
      return !0;
    } finally {
      re.p = r, $.T = l, qg(e, t);
    }
  }
  function Gg(e, t, n) {
    t = Ft(n, t), t = ns(e.stateNode, t, 2), e = hl(e, t, 2), e !== null && (Er(e, 2), _n(e));
  }
  function Ve(e, t, n) {
    if (e.tag === 3)
      Gg(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Gg(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var l = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Sl === null || !Sl.has(l))) {
            e = Ft(n, e), n = kh(2), l = hl(t, n, 2), l !== null && (Vh(
              n,
              l,
              t,
              e
            ), Er(l, 2), _n(l));
            break;
          }
        }
        t = t.return;
      }
  }
  function Vs(e, t, n) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new N1();
      var r = /* @__PURE__ */ new Set();
      l.set(t, r);
    } else
      r = l.get(t), r === void 0 && (r = /* @__PURE__ */ new Set(), l.set(t, r));
    r.has(n) || (Rs = !0, r.add(n), e = U1.bind(null, e, t, n), t.then(e, e));
  }
  function U1(e, t, n) {
    var l = e.pingCache;
    l !== null && l.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Ge === e && (Ae & n) === n && ((Ie === 4 || Ie === 3 && (Ae & 62914560) === Ae && 300 > Lt() - Ho) && (He & 2) === 0 ? Ia(e, 0) : Uo |= n, Qa === Ae && (Qa = 0)), _n(e);
  }
  function Xg(e, t) {
    t === 0 && (t = Ad()), e = Xl(e, t), e !== null && (Er(e, t), _n(e));
  }
  function H1(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Xg(e, n);
  }
  function L1(e, t) {
    var n = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var l = e.stateNode, r = e.memoizedState;
        r !== null && (n = r.retryLane);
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
    l !== null && l.delete(t), Xg(e, n);
  }
  function B1(e, t) {
    return Gc(e, t);
  }
  var $a = null, Wa = null, Ys = !1, Xo = !1, qs = !1, Cl = 0;
  function _n(e) {
    e !== Wa && e.next === null && (Wa === null ? $a = Wa = e : Wa = Wa.next = e), Xo = !0, Ys || (Ys = !0, V1());
  }
  function li(e, t) {
    if (!qs && Xo) {
      qs = !0;
      do
        for (var n = !1, l = $a; l !== null; ) {
          if (e !== 0) {
            var r = l.pendingLanes;
            if (r === 0) var i = 0;
            else {
              var s = l.suspendedLanes, h = l.pingedLanes;
              i = (1 << 31 - kt(42 | e) + 1) - 1, i &= r & ~(s & ~h), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (n = !0, Jg(l, i));
          } else
            i = Ae, i = ji(
              l,
              l === Ge ? i : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (i & 3) === 0 || Sr(l, i) || (n = !0, Jg(l, i));
          l = l.next;
        }
      while (n);
      qs = !1;
    }
  }
  function k1() {
    Qg();
  }
  function Qg() {
    Xo = Ys = !1;
    var e = 0;
    Cl !== 0 && F1() && (e = Cl);
    for (var t = Lt(), n = null, l = $a; l !== null; ) {
      var r = l.next, i = Zg(l, t);
      i === 0 ? (l.next = null, n === null ? $a = r : n.next = r, r === null && (Wa = n)) : (n = l, (e !== 0 || (i & 3) !== 0) && (Xo = !0)), l = r;
    }
    Je !== 0 && Je !== 5 || li(e), Cl !== 0 && (Cl = 0);
  }
  function Zg(e, t) {
    for (var n = e.suspendedLanes, l = e.pingedLanes, r = e.expirationTimes, i = e.pendingLanes & -62914561; 0 < i; ) {
      var s = 31 - kt(i), h = 1 << s, E = r[s];
      E === -1 ? ((h & n) === 0 || (h & l) !== 0) && (r[s] = lb(h, t)) : E <= t && (e.expiredLanes |= h), i &= ~h;
    }
    if (t = Ge, n = Ae, n = ji(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l = e.callbackNode, n === 0 || e === t && (ke === 2 || ke === 9) || e.cancelPendingCommit !== null)
      return l !== null && l !== null && Xc(l), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || Sr(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (l !== null && Xc(l), Kc(n)) {
        case 2:
        case 8:
          n = Td;
          break;
        case 32:
          n = Ri;
          break;
        case 268435456:
          n = Nd;
          break;
        default:
          n = Ri;
      }
      return l = Kg.bind(null, e), n = Gc(n, l), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return l !== null && l !== null && Xc(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Kg(e, t) {
    if (Je !== 0 && Je !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (Go() && e.callbackNode !== n)
      return null;
    var l = Ae;
    return l = ji(
      e,
      e === Ge ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l === 0 ? null : (Mg(e, l, t), Zg(e, Lt()), e.callbackNode != null && e.callbackNode === n ? Kg.bind(null, e) : null);
  }
  function Jg(e, t) {
    if (Go()) return null;
    Mg(e, t, !0);
  }
  function V1() {
    W1(function() {
      (He & 6) !== 0 ? Gc(
        _d,
        k1
      ) : Qg();
    });
  }
  function Gs() {
    if (Cl === 0) {
      var e = Il;
      e === 0 && (e = zi, zi <<= 1, (zi & 261888) === 0 && (zi = 256)), Cl = e;
    }
    return Cl;
  }
  function Pg(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : ki(e);
  }
  function Y1(e, t, n, l, r) {
    if (t === "submit" && n && n.stateNode === r) {
      var i = Pg(
        (r[Rt] || null).action
      ), s = l.submitter;
      s && (t = (t = s[Rt] || null) ? Pg(t.formAction) : s.getAttribute("formAction"), t !== null && (i = t, s = null));
      var h = new Gi(
        "action",
        "action",
        null,
        l,
        r
      );
      e.push({
        event: h,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (Cl !== 0) {
                  var E = new FormData(r, s);
                  Fu(
                    n,
                    {
                      pending: !0,
                      data: E,
                      method: r.method,
                      action: i
                    },
                    null,
                    E
                  );
                }
              } else
                typeof i == "function" && (h.preventDefault(), E = new FormData(r, s), Fu(
                  n,
                  {
                    pending: !0,
                    data: E,
                    method: r.method,
                    action: i
                  },
                  i,
                  E
                ));
            },
            currentTarget: r
          }
        ]
      });
    }
  }
  for (var Xs = 0; Xs < gu.length; Xs++) {
    var Qs = gu[Xs], q1 = Qs.toLowerCase(), G1 = Qs[0].toUpperCase() + Qs.slice(1);
    rn(
      q1,
      "on" + G1
    );
  }
  rn(wm, "onAnimationEnd"), rn(Sm, "onAnimationIteration"), rn(Em, "onAnimationStart"), rn("dblclick", "onDoubleClick"), rn("focusin", "onFocus"), rn("focusout", "onBlur"), rn($b, "onTransitionRun"), rn(Wb, "onTransitionStart"), rn(e1, "onTransitionCancel"), rn(Cm, "onTransitionEnd"), wa("onMouseEnter", ["mouseout", "mouseover"]), wa("onMouseLeave", ["mouseout", "mouseover"]), wa("onPointerEnter", ["pointerout", "pointerover"]), wa("onPointerLeave", ["pointerout", "pointerover"]), Yl(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Yl(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Yl("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Yl(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Yl(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Yl(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var ai = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), X1 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ai)
  );
  function Ig(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var l = e[n], r = l.event;
      l = l.listeners;
      e: {
        var i = void 0;
        if (t)
          for (var s = l.length - 1; 0 <= s; s--) {
            var h = l[s], E = h.instance, z = h.currentTarget;
            if (h = h.listener, E !== i && r.isPropagationStopped())
              break e;
            i = h, r.currentTarget = z;
            try {
              i(r);
            } catch (k) {
              Zi(k);
            }
            r.currentTarget = null, i = E;
          }
        else
          for (s = 0; s < l.length; s++) {
            if (h = l[s], E = h.instance, z = h.currentTarget, h = h.listener, E !== i && r.isPropagationStopped())
              break e;
            i = h, r.currentTarget = z;
            try {
              i(r);
            } catch (k) {
              Zi(k);
            }
            r.currentTarget = null, i = E;
          }
      }
    }
  }
  function Ne(e, t) {
    var n = t[Ud];
    n === void 0 && (n = t[Ud] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    n.has(l) || (Fg(t, e, 2, !1), n.add(l));
  }
  function Zs(e, t, n) {
    var l = 0;
    t && (l |= 4), Fg(
      n,
      e,
      l,
      t
    );
  }
  var Qo = "_reactListening" + Math.random().toString(36).slice(2);
  function Ks(e) {
    if (!e[Qo]) {
      e[Qo] = !0, Bd.forEach(function(n) {
        n !== "selectionchange" && (X1.has(n) || Zs(n, !1, e), Zs(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Qo] || (t[Qo] = !0, Zs("selectionchange", !1, t));
    }
  }
  function Fg(e, t, n, l) {
    switch (V0(t)) {
      case 2:
        var r = Hx;
        break;
      case 8:
        r = Lx;
        break;
      default:
        r = hf;
    }
    n = r.bind(
      null,
      t,
      n,
      e
    ), r = void 0, !tu || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (r = !0), l ? r !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: r
    }) : e.addEventListener(t, n, !0) : r !== void 0 ? e.addEventListener(t, n, {
      passive: r
    }) : e.addEventListener(t, n, !1);
  }
  function Js(e, t, n, l, r) {
    var i = l;
    if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
      e: for (; ; ) {
        if (l === null) return;
        var s = l.tag;
        if (s === 3 || s === 4) {
          var h = l.stateNode.containerInfo;
          if (h === r) break;
          if (s === 4)
            for (s = l.return; s !== null; ) {
              var E = s.tag;
              if ((E === 3 || E === 4) && s.stateNode.containerInfo === r)
                return;
              s = s.return;
            }
          for (; h !== null; ) {
            if (s = Vl(h), s === null) return;
            if (E = s.tag, E === 5 || E === 6 || E === 26 || E === 27) {
              l = i = s;
              continue e;
            }
            h = h.parentNode;
          }
        }
        l = l.return;
      }
    Fd(function() {
      var z = i, k = Wc(n), K = [];
      e: {
        var A = _m.get(e);
        if (A !== void 0) {
          var H = Gi, ee = e;
          switch (e) {
            case "keypress":
              if (Yi(n) === 0) break e;
            case "keydown":
            case "keyup":
              H = Ob;
              break;
            case "focusin":
              ee = "focus", H = ru;
              break;
            case "focusout":
              ee = "blur", H = ru;
              break;
            case "beforeblur":
            case "afterblur":
              H = ru;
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
              H = em;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              H = vb;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              H = Db;
              break;
            case wm:
            case Sm:
            case Em:
              H = bb;
              break;
            case Cm:
              H = Ub;
              break;
            case "scroll":
            case "scrollend":
              H = hb;
              break;
            case "wheel":
              H = Lb;
              break;
            case "copy":
            case "cut":
            case "paste":
              H = wb;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              H = nm;
              break;
            case "submit":
              H = zb;
              break;
            case "toggle":
            case "beforetoggle":
              H = kb;
          }
          var fe = (t & 4) !== 0, Ee = !fe && (e === "scroll" || e === "scrollend"), R = fe ? A !== null ? A + "Capture" : null : A;
          fe = [];
          for (var _ = z, U; _ !== null; ) {
            var Z = _;
            if (U = Z.stateNode, Z = Z.tag, Z !== 5 && Z !== 26 && Z !== 27 || U === null || R === null || (Z = Tr(_, R), Z != null && fe.push(
              ri(_, Z, U)
            )), Ee) break;
            _ = _.return;
          }
          0 < fe.length && (A = new H(
            A,
            ee,
            null,
            n,
            k
          ), K.push({ event: A, listeners: fe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (H = e === "mouseover" || e === "pointerover", A = e === "mouseout" || e === "pointerout", H && n !== $c && (ee = n.relatedTarget || n.fromElement) && (Vl(ee) || ee[ya]))
            break e;
          (A || H) && (ee = k.window === k ? k : (H = k.ownerDocument) ? H.defaultView || H.parentWindow : window, A ? (H = n.relatedTarget || n.toElement, A = z, H = H ? Vl(H) : null, H !== null && (Ee = d(H), fe = H.tag, H !== Ee || fe !== 5 && fe !== 27 && fe !== 6) && (H = null)) : (A = null, H = z), A !== H && (fe = em, Z = "onMouseLeave", R = "onMouseEnter", _ = "mouse", (e === "pointerout" || e === "pointerover") && (fe = nm, Z = "onPointerLeave", R = "onPointerEnter", _ = "pointer"), Ee = A == null ? ee : _r(A), U = H == null ? ee : _r(H), ee = new fe(
            Z,
            _ + "leave",
            A,
            n,
            k
          ), ee.target = Ee, ee.relatedTarget = U, Z = null, Vl(k) === z && (fe = new fe(
            R,
            _ + "enter",
            H,
            n,
            k
          ), fe.target = U, fe.relatedTarget = Ee, Z = fe), Ee = Z, fe = A && H ? q(
            A,
            H,
            Q1
          ) : null, A !== null && $g(
            K,
            ee,
            A,
            fe,
            !1
          ), H !== null && Ee !== null && $g(
            K,
            Ee,
            H,
            fe,
            !0
          )));
        }
        e: {
          if (A = z ? _r(z) : window, H = A.nodeName && A.nodeName.toLowerCase(), H === "select" || H === "input" && A.type === "file")
            var oe = sm;
          else if (cm(A))
            if (fm)
              oe = Pb;
            else {
              oe = Kb;
              var Re = Zb;
            }
          else
            H = A.nodeName, !H || H.toLowerCase() !== "input" || A.type !== "checkbox" && A.type !== "radio" ? z && Fc(z.elementType) && (oe = sm) : oe = Jb;
          if (oe && (oe = oe(e, z))) {
            um(
              K,
              oe,
              n,
              k
            );
            break e;
          }
          Re && Re(e, A, z);
        }
        switch (Re = z ? _r(z) : window, e) {
          case "focusin":
            (cm(Re) || Re.contentEditable === "true") && (Na = Re, du = z, jr = null);
            break;
          case "focusout":
            jr = du = Na = null;
            break;
          case "mousedown":
            mu = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            mu = !1, bm(K, n, k);
            break;
          case "selectionchange":
            if (Fb) break;
          case "keydown":
          case "keyup":
            bm(K, n, k);
        }
        var he;
        if (ou)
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
          Ta ? im(e, n) && (pe = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (pe = "onCompositionStart");
        pe && (lm && n.locale !== "ko" && (Ta || pe !== "onCompositionStart" ? pe === "onCompositionEnd" && Ta && (he = $d()) : (rl = k, nu = "value" in rl ? rl.value : rl.textContent, Ta = !0)), Re = Zo(z, pe), 0 < Re.length && (pe = new tm(
          pe,
          e,
          null,
          n,
          k
        ), K.push({ event: pe, listeners: Re }), he ? pe.data = he : (he = om(n), he !== null && (pe.data = he)))), (he = Yb ? qb(e, n) : Gb(e, n)) && (pe = Zo(z, "onBeforeInput"), 0 < pe.length && (Re = new tm(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          k
        ), K.push({
          event: Re,
          listeners: pe
        }), Re.data = he)), Y1(
          K,
          e,
          z,
          n,
          k
        );
      }
      Ig(K, t);
    });
  }
  function ri(e, t, n) {
    return {
      instance: e,
      listener: t,
      currentTarget: n
    };
  }
  function Zo(e, t) {
    for (var n = t + "Capture", l = []; e !== null; ) {
      var r = e, i = r.stateNode;
      if (r = r.tag, r !== 5 && r !== 26 && r !== 27 || i === null || (r = Tr(e, n), r != null && l.unshift(
        ri(e, r, i)
      ), r = Tr(e, t), r != null && l.push(
        ri(e, r, i)
      )), e.tag === 3) return l;
      e = e.return;
    }
    return [];
  }
  function Q1(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function $g(e, t, n, l, r) {
    for (var i = t._reactName, s = []; n !== null && n !== l; ) {
      var h = n, E = h.alternate, z = h.stateNode;
      if (h = h.tag, E !== null && E === l) break;
      h !== 5 && h !== 26 && h !== 27 || z === null || (E = z, r ? (z = Tr(n, i), z != null && s.unshift(
        ri(n, z, E)
      )) : r || (z = Tr(n, i), z != null && s.push(
        ri(n, z, E)
      ))), n = n.return;
    }
    s.length !== 0 && e.push({ event: t, listeners: s });
  }
  var Z1 = /\r\n?/g, K1 = /\u0000|\uFFFD/g;
  function Wg(e) {
    return (typeof e == "string" ? e : "" + e).replace(Z1, `
`).replace(K1, "");
  }
  function e0(e, t) {
    return t = Wg(t), Wg(e) === t;
  }
  function Ye(e, t, n, l, r, i) {
    switch (n) {
      case "children":
        if (typeof l == "string")
          t === "body" || t === "textarea" && l === "" || Ea(e, l);
        else if (typeof l == "number" || typeof l == "bigint")
          t !== "body" && Ea(e, "" + l);
        else return;
        break;
      case "className":
        Bi(e, "class", l);
        break;
      case "tabIndex":
        Bi(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Bi(e, n, l);
        break;
      case "style":
        Pd(e, l, i);
        return;
      case "data":
        if (t !== "object") {
          Bi(e, "data", l);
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
        l = ki(l), e.setAttribute(n, l);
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
          typeof i == "function" && (n === "formAction" ? (t !== "input" && Ye(e, t, "name", r.name, r, null), Ye(
            e,
            t,
            "formEncType",
            r.formEncType,
            r,
            null
          ), Ye(
            e,
            t,
            "formMethod",
            r.formMethod,
            r,
            null
          ), Ye(
            e,
            t,
            "formTarget",
            r.formTarget,
            r,
            null
          )) : (Ye(e, t, "encType", r.encType, r, null), Ye(e, t, "method", r.method, r, null), Ye(e, t, "target", r.target, r, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(n);
          break;
        }
        l = ki(l), e.setAttribute(n, l);
        break;
      case "onClick":
        l != null && (e.onclick = gn);
        return;
      case "onScroll":
        l != null && Ne("scroll", e);
        return;
      case "onScrollEnd":
        l != null && Ne("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(c(61));
          if (n = l.__html, n != null) {
            if (r.children != null) throw Error(c(60));
            i?.__html !== n && (e.innerHTML = n);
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
        n = ki(l), e.setAttributeNS(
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
        Ne("beforetoggle", e), Ne("toggle", e), Li(e, "popover", l);
        break;
      case "xlinkActuate":
        Dn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        Dn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        Dn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        Dn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        Dn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        Dn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        Dn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        Dn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        Dn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        Li(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = db.get(n) || n, Li(e, n, l);
        else return;
    }
    je = !0;
  }
  function Ps(e, t, n, l, r, i) {
    switch (n) {
      case "style":
        Pd(e, l, i);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(c(61));
          if (n = l.__html, n != null) {
            if (r.children != null) throw Error(c(60));
            i?.__html !== n && (e.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof l == "string") Ea(e, l);
        else if (typeof l == "number" || typeof l == "bigint")
          Ea(e, "" + l);
        else return;
        break;
      case "onScroll":
        l != null && Ne("scroll", e);
        return;
      case "onScrollEnd":
        l != null && Ne("scrollend", e);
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
        if (!kd.hasOwnProperty(n))
          e: {
            if (n[0] === "o" && n[1] === "n" && (r = n.endsWith("Capture"), i = n.slice(2, r ? n.length - 7 : void 0), t = e[Rt] || null, t = t != null ? t[n] : null, typeof t == "function" && e.removeEventListener(i, t, r), typeof l == "function")) {
              typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(i, l, r);
              break e;
            }
            je = !0, n in e ? e[n] = l : l === !0 ? e.setAttribute(n, "") : Li(e, n, l);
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
        Ne("error", e), Ne("load", e);
        var l = !1, r = !1, i;
        for (i in n)
          if (n.hasOwnProperty(i)) {
            var s = n[i];
            if (s != null)
              switch (i) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  r = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(c(137, t));
                default:
                  Ye(e, t, i, s, n, null);
              }
          }
        r && Ye(e, t, "srcSet", n.srcSet, n, null), l && Ye(e, t, "src", n.src, n, null);
        return;
      case "input":
        Ne("invalid", e);
        var h = i = s = r = null, E = null, z = null;
        for (l in n)
          if (n.hasOwnProperty(l)) {
            var k = n[l];
            if (k != null)
              switch (l) {
                case "name":
                  r = k;
                  break;
                case "type":
                  s = k;
                  break;
                case "checked":
                  E = k;
                  break;
                case "defaultChecked":
                  z = k;
                  break;
                case "value":
                  i = k;
                  break;
                case "defaultValue":
                  h = k;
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
        Qd(
          e,
          i,
          h,
          E,
          z,
          s,
          r,
          !1
        );
        return;
      case "select":
        Ne("invalid", e), l = s = i = null;
        for (r in n)
          if (n.hasOwnProperty(r) && (h = n[r], h != null))
            switch (r) {
              case "value":
                i = h;
                break;
              case "defaultValue":
                s = h;
                break;
              case "multiple":
                l = h;
              default:
                Ye(e, t, r, h, n, null);
            }
        t = i, n = s, e.multiple = !!l, t != null ? Sa(e, !!l, t, !1) : n != null && Sa(e, !!l, n, !0);
        return;
      case "textarea":
        Ne("invalid", e), i = r = l = null;
        for (s in n)
          if (n.hasOwnProperty(s) && (h = n[s], h != null))
            switch (s) {
              case "value":
                l = h;
                break;
              case "defaultValue":
                r = h;
                break;
              case "children":
                i = h;
                break;
              case "dangerouslySetInnerHTML":
                if (h != null) throw Error(c(91));
                break;
              default:
                Ye(e, t, s, h, n, null);
            }
        Kd(e, l, r, i);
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
        Ne("beforetoggle", e), Ne("toggle", e), Ne("cancel", e), Ne("close", e);
        break;
      case "iframe":
      case "object":
        Ne("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < ai.length; l++)
          Ne(ai[l], e);
        break;
      case "image":
        Ne("error", e), Ne("load", e);
        break;
      case "details":
        Ne("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Ne("error", e), Ne("load", e);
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
        for (z in n)
          if (n.hasOwnProperty(z) && (l = n[z], l != null))
            switch (z) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(c(137, t));
              default:
                Ye(e, t, z, l, n, null);
            }
        return;
      default:
        if (Fc(t)) {
          for (k in n)
            n.hasOwnProperty(k) && (l = n[k], l !== void 0 && Ps(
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
    for (h in n)
      n.hasOwnProperty(h) && (l = n[h], l != null && Ye(e, t, h, l, n, null));
  }
  var J1 = {};
  function P1(e, t, n, l) {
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
        var r = null, i = null, s = null, h = null, E = null, z = null, k = null;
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
                H !== K && (je = !0), i = H;
                break;
              case "name":
                H !== K && (je = !0), r = H;
                break;
              case "checked":
                H !== K && (je = !0), z = H;
                break;
              case "defaultChecked":
                H !== K && (je = !0), k = H;
                break;
              case "value":
                H !== K && (je = !0), s = H;
                break;
              case "defaultValue":
                H !== K && (je = !0), h = H;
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
        Pc(
          e,
          s,
          h,
          E,
          z,
          k,
          i,
          r
        );
        return;
      case "select":
        H = s = h = A = null;
        for (i in n)
          if (E = n[i], n.hasOwnProperty(i) && E != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                H = E;
              default:
                l.hasOwnProperty(i) || Ye(
                  e,
                  t,
                  i,
                  null,
                  l,
                  E
                );
            }
        for (r in l)
          if (i = l[r], E = n[r], l.hasOwnProperty(r) && (i != null || E != null))
            switch (r) {
              case "value":
                i !== E && (je = !0), A = i;
                break;
              case "defaultValue":
                i !== E && (je = !0), h = i;
                break;
              case "multiple":
                i !== E && (je = !0), s = i;
              default:
                i !== E && Ye(
                  e,
                  t,
                  r,
                  i,
                  l,
                  E
                );
            }
        t = h, n = s, l = H, A != null ? Sa(e, !!n, A, !1) : !!l != !!n && (t != null ? Sa(e, !!n, t, !0) : Sa(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        H = A = null;
        for (h in n)
          if (r = n[h], n.hasOwnProperty(h) && r != null && !l.hasOwnProperty(h))
            switch (h) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ye(e, t, h, null, l, r);
            }
        for (s in l)
          if (r = l[s], i = n[s], l.hasOwnProperty(s) && (r != null || i != null))
            switch (s) {
              case "value":
                r !== i && (je = !0), A = r;
                break;
              case "defaultValue":
                r !== i && (je = !0), H = r;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (r != null) throw Error(c(91));
                break;
              default:
                r !== i && Ye(e, t, s, r, l, i);
            }
        Zd(e, A, H);
        return;
      case "option":
        for (var ee in n)
          if (A = n[ee], n.hasOwnProperty(ee) && A != null && !l.hasOwnProperty(ee))
            switch (ee) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Ye(
                  e,
                  t,
                  ee,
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
        for (var fe in n)
          A = n[fe], n.hasOwnProperty(fe) && A != null && !l.hasOwnProperty(fe) && Ye(e, t, fe, null, l, A);
        for (z in l)
          if (A = l[z], H = n[z], l.hasOwnProperty(z) && A !== H && (A != null || H != null))
            switch (z) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (A != null)
                  throw Error(c(137, t));
                break;
              default:
                Ye(
                  e,
                  t,
                  z,
                  A,
                  l,
                  H
                );
            }
        return;
      default:
        if (Fc(t)) {
          for (var Ee in n)
            A = n[Ee], n.hasOwnProperty(Ee) && A !== void 0 && !l.hasOwnProperty(Ee) && Ps(
              e,
              t,
              Ee,
              void 0,
              l,
              A
            );
          for (k in l)
            A = l[k], H = n[k], !l.hasOwnProperty(k) || A === H || A === void 0 && H === void 0 || Ps(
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
    for (var R in n)
      A = n[R], n.hasOwnProperty(R) && A != null && !l.hasOwnProperty(R) && Ye(e, t, R, null, l, A);
    for (K in l)
      A = l[K], H = n[K], !l.hasOwnProperty(K) || A === H || A == null && H == null || Ye(e, t, K, A, l, H);
  }
  function t0(e) {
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
  function I1() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), l = 0; l < n.length; l++) {
        var r = n[l], i = r.transferSize, s = r.initiatorType, h = r.duration;
        if (i && h && t0(s)) {
          for (s = 0, h = r.responseEnd, l += 1; l < n.length; l++) {
            var E = n[l], z = E.startTime;
            if (z > h) break;
            var k = E.transferSize, K = E.initiatorType;
            k && t0(K) && (E = E.responseEnd, s += k * (E < h ? 1 : (h - z) / (E - z)));
          }
          if (--l, t += 8 * (i + s) / (r.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Is = null, Fs = null;
  function ii(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function n0(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function l0(e, t) {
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
  function a0(e, t, n, l) {
    return n = ii(
      n
    ).createElement(e), n[vt] = l, n[Rt] = t, wt(n, e, t), ft(n), n;
  }
  function $s(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Ws = null;
  function F1() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Ws ? !1 : (Ws = e, !0) : (Ws = null, !1);
  }
  var ef = typeof setTimeout == "function" ? setTimeout : void 0, $1 = typeof clearTimeout == "function" ? clearTimeout : void 0, r0 = typeof Promise == "function" ? Promise : void 0, i0 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : ef, W1 = typeof queueMicrotask == "function" ? queueMicrotask : typeof r0 < "u" ? function(e) {
    return r0.resolve(null).then(e).catch(ex);
  } : ef;
  function ex(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function _l(e) {
    return e === "head";
  }
  function o0(e, t) {
    var n = t, l = 0;
    do {
      var r = n.nextSibling;
      if (e.removeChild(n), r && r.nodeType === 8)
        if (n = r.data, n === "/$" || n === "/&") {
          if (l === 0) {
            e.removeChild(r), ir(t);
            return;
          }
          l--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          l++;
        else if (n === "html")
          uf(
            e.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = e.ownerDocument.head, uf(n);
          for (var i = n.firstChild; i; ) {
            var s = i.nextSibling, h = i.nodeName;
            i[Cr] || h === "SCRIPT" || h === "STYLE" || h === "LINK" && i.rel.toLowerCase() === "stylesheet" || n.removeChild(i), i = s;
          }
        } else
          n === "body" && uf(e.ownerDocument.body);
      n = r;
    } while (n);
    ir(t);
  }
  function c0(e, t) {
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
  function u0(e, t, n) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var l = 1;
      else
        for (var r = l = 0; r < t.length; r++) {
          var i = t[r];
          0 < i.width && 0 < i.height && l++;
        }
      l === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
    }
  }
  function s0(e, t) {
    e = e.style, t = t.style;
    var n = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n != null ? e.margin = n : (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function tx(e, t, n) {
    return n = n.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
    };
  }
  function tf(e) {
    var t = e.getBoundingClientRect(), n = getComputedStyle(e);
    return tx(t, n, e);
  }
  function nx(e) {
    return e.documentElement.clientHeight;
  }
  function lx(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function ax(e, t, n, l, r, i, s, h, E) {
    var z = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var k = z.startViewTransition({
        update: function() {
          var A = z.defaultView, H = A.navigation && A.navigation.transition, ee = z.fonts.status;
          l();
          var fe = [];
          if (ee === "loaded" && (nx(z), z.fonts.status === "loading" && fe.push(z.fonts.ready)), ee = fe.length, e !== null)
            for (var Ee = e.suspenseyImages, R = 0, _ = 0; _ < Ee.length; _++) {
              var U = Ee[_];
              if (!U.complete) {
                var Z = U.getBoundingClientRect();
                if (0 < Z.bottom && 0 < Z.right && Z.top < A.innerHeight && Z.left < A.innerWidth) {
                  if (R += z0(U), R > Po) {
                    fe.length = ee;
                    break;
                  }
                  U = new Promise(
                    lx.bind(U)
                  ), fe.push(U);
                }
              }
            }
          if (0 < fe.length)
            return A = Promise.race([
              Promise.all(fe),
              new Promise(function(oe) {
                return setTimeout(oe, 500);
              })
            ]).then(r, r), (H ? Promise.allSettled([H.finished, A]) : A).then(i, i);
          if (r(), H)
            return H.finished.then(
              i,
              i
            );
          i();
        },
        types: n
      });
      z.__reactViewTransition = k;
      var K = [];
      return k.ready.then(
        function() {
          for (var A = z.documentElement.getAnimations({
            subtree: !0
          }), H = 0; H < A.length; H++) {
            var ee = A[H], fe = ee.effect, Ee = fe.pseudoElement;
            if (Ee != null && Ee.startsWith("::view-transition")) {
              K.push(ee), ee = fe.getKeyframes();
              for (var R = Ee = void 0, _ = !0, U = 0; U < ee.length; U++) {
                var Z = ee[U], oe = Z.width;
                if (Ee === void 0) Ee = oe;
                else if (Ee !== oe) {
                  _ = !1;
                  break;
                }
                if (oe = Z.height, R === void 0) R = oe;
                else if (R !== oe) {
                  _ = !1;
                  break;
                }
                delete Z.width, delete Z.height, Z.transform === "none" && delete Z.transform;
              }
              _ && Ee !== void 0 && R !== void 0 && (fe.setKeyframes(ee), _ = getComputedStyle(
                fe.target,
                fe.pseudoElement
              ), _.width !== Ee || _.height !== R) && (_ = ee[0], _.width = Ee, _.height = R, _ = ee[ee.length - 1], _.width = Ee, _.height = R, fe.setKeyframes(ee));
            }
          }
          s();
        },
        function(A) {
          z.__reactViewTransition === k && (z.__reactViewTransition = null);
          try {
            if (typeof A == "object" && A !== null)
              switch (A.name) {
                case "InvalidStateError":
                  (A.message === "View transition was skipped because document visibility state is hidden." || A.message === "Skipping view transition because document visibility state has become hidden." || A.message === "Skipping view transition because viewport size changed." || A.message === "Transition was aborted because of invalid state") && (A = null);
              }
            A !== null && E(A);
          } finally {
            l(), r(), s();
          }
        }
      ), k.finished.finally(function() {
        for (var A = 0; A < K.length; A++)
          K[A].cancel();
        z.__reactViewTransition === k && (z.__reactViewTransition = null), h();
      }), k;
    } catch {
      return l(), r(), s(), null;
    }
  }
  function oa(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  oa.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : Y({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, oa.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), l = [], r = 0; r < n.length; r++) {
      var i = n[r].effect;
      i !== null && i.target === e && i.pseudoElement === t && l.push(n[r]);
    }
    return l;
  }, oa.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function f0(e) {
    return {
      name: e,
      group: new oa("group", e),
      imagePair: new oa("image-pair", e),
      old: new oa("old", e),
      new: new oa("new", e)
    };
  }
  function Kt(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Kt.prototype.addEventListener = function(e, t, n) {
    var l = null, r = null;
    if (!(n != null && typeof n != "boolean" && (l = n.signal || null, l !== null && l.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var i = this._eventListeners;
      if (m0(i, e, t, n) === -1) {
        var s = this, h = t;
        n != null && typeof n != "boolean" && n.once === !0 && (h = function(E) {
          s.removeEventListener(
            e,
            t,
            n
          ), typeof t == "function" ? t.call(this, E) : t.handleEvent(E);
        }), l !== null && (r = s.removeEventListener.bind(
          s,
          e,
          t,
          n
        ), l.addEventListener("abort", r, { once: !0 }), r = l.removeEventListener.bind(l, "abort", r)), l = er(n), i.push({
          type: e,
          listener: t,
          optionsOrUseCapture: n,
          attachedListener: h,
          cleanup: r
        }), g(
          this._fragmentFiber.child,
          !1,
          rx,
          e,
          h,
          l
        );
      }
      this._eventListeners = i;
    }
  };
  function rx(e, t, n, l) {
    return C(e).addEventListener(
      t,
      n,
      l
    ), !1;
  }
  Kt.prototype.removeEventListener = function(e, t, n) {
    var l = this._eventListeners;
    if (l !== null && (t = m0(
      l,
      e,
      t,
      n
    ), t !== -1)) {
      var r = l[t];
      n = r.attachedListener;
      var i = r.cleanup;
      r = er(r.optionsOrUseCapture), g(
        this._fragmentFiber.child,
        !1,
        ix,
        e,
        n,
        r
      ), l.splice(t, 1), i !== null && i();
    }
  };
  function ix(e, t, n, l) {
    return C(e).removeEventListener(
      t,
      n,
      l
    ), !1;
  }
  function er(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function d0(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function m0(e, t, n, l) {
    if (e.length === 0) return -1;
    l = d0(l);
    for (var r = 0; r < e.length; r++) {
      var i = e[r];
      if (i.type === t && i.listener === n && d0(i.optionsOrUseCapture) === l)
        return r;
    }
    return -1;
  }
  Kt.prototype.dispatchEvent = function(e) {
    var t = S(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = C(t);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !e.bubbles) {
      var l = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (n)
        for (var r = 0; r < n.length; r++) {
          var i = n[r];
          l.addEventListener(
            i.type,
            i.attachedListener,
            er(i.optionsOrUseCapture)
          );
        }
      if (t.appendChild(l), e = l.dispatchEvent(e), n)
        for (r = 0; r < n.length; r++)
          i = n[r], l.removeEventListener(
            i.type,
            i.attachedListener,
            er(i.optionsOrUseCapture)
          );
      return t.removeChild(l), e;
    }
    return t.dispatchEvent(e);
  }, Kt.prototype.focus = function(e) {
    g(
      this._fragmentFiber.child,
      !0,
      h0,
      e,
      void 0,
      void 0
    );
  };
  function h0(e, t) {
    return e.tag === 6 ? !1 : (e = C(e), yx(e, t));
  }
  Kt.prototype.focusLast = function(e) {
    var t = [];
    g(
      this._fragmentFiber.child,
      !0,
      nf,
      t,
      void 0,
      void 0
    );
    for (var n = t.length - 1; 0 <= n && !h0(t[n], e); n--) ;
  };
  function nf(e, t) {
    return t.push(e), !1;
  }
  Kt.prototype.blur = function() {
    var e = S(
      this._fragmentFiber
    );
    e !== null && (e = C(e), e = ii(e).activeElement, e !== null && g(
      this._fragmentFiber.child,
      !1,
      ox,
      e,
      void 0,
      void 0
    ));
  };
  function ox(e, t) {
    return e.tag === 6 ? !1 : (e = C(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Kt.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), g(
      this._fragmentFiber.child,
      !1,
      cx,
      e,
      void 0,
      void 0
    );
  };
  function cx(e, t) {
    return e.tag === 6 || (e = C(e), t.observe(e)), !1;
  }
  Kt.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), g(
        this._fragmentFiber.child,
        !1,
        ux,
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
  function ux(e, t) {
    return e.tag === 6 || (e = C(e), t.unobserve(e)), !1;
  }
  var fn = [], lf = !1;
  function sx(e, t, n) {
    fn.push({
      fragmentInstance: e,
      observer: t,
      instance: n
    }), lf || (lf = !0, bx(function() {
      lf = !1;
      var l = fn;
      fn = [];
      for (var r = 0; r < l.length; r++) {
        var i = l[r];
        i.observer.unobserve(i.instance);
      }
    }));
  }
  Kt.prototype.getClientRects = function() {
    var e = [];
    return g(
      this._fragmentFiber.child,
      !1,
      fx,
      e,
      void 0,
      void 0
    ), e;
  };
  function fx(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var n = e.ownerDocument.createRange();
      n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
    } else
      e = C(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Kt.prototype.getRootNode = function(e) {
    var t = S(
      this._fragmentFiber
    );
    return t === null ? this : C(t).getRootNode(e);
  }, Kt.prototype.compareDocumentPosition = function(e) {
    var t = S(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    g(
      this._fragmentFiber.child,
      !1,
      nf,
      n,
      void 0,
      void 0
    );
    var l = C(t);
    if (n.length === 0) {
      if (n = l, N(this._fragmentFiber)) {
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
      var r = l = n.compareDocumentPosition(e);
      return n === e ? r = Node.DOCUMENT_POSITION_CONTAINS : l & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = M(t)[1], n === null ? r = Node.DOCUMENT_POSITION_PRECEDING : (e = C(n).compareDocumentPosition(
        e
      ), r = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), r |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = C(n[0]), r = C(n[n.length - 1]);
    var i = N(this._fragmentFiber) ? t.parentElement : l;
    if (i == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    l = i.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, i = i.compareDocumentPosition(r) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var s = t.compareDocumentPosition(e), h = r.compareDocumentPosition(e), E = s & Node.DOCUMENT_POSITION_CONTAINED_BY || h & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return h = l && i && s & Node.DOCUMENT_POSITION_FOLLOWING && h & Node.DOCUMENT_POSITION_PRECEDING, t = l && t === e || i && r === e || E || h ? Node.DOCUMENT_POSITION_CONTAINED_BY : !l && t === e || !i && r === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : s, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || dx(
      t,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function dx(e, t, n, l, r) {
    var i = Vl(r);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (n = !!i)
        e: {
          for (; i !== null; ) {
            if (i.tag === 7 && (i === t || i.alternate === t)) {
              n = !0;
              break e;
            }
            i = i.return;
          }
          n = !1;
        }
      return n;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (i === null)
        return i = r.ownerDocument, r === i || r === i.documentElement || r === i.body;
      e: {
        for (i = t, t = S(t); i !== null; ) {
          if (!(i.tag !== 5 && i.tag !== 3 && i.tag !== 27 || i !== t && i.alternate !== t)) {
            i = !0;
            break e;
          }
          i = i.return;
        }
        i = !1;
      }
      return i;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!i) && !(t = i === n) && (t = q(
      n,
      i,
      J
    ), t === null ? t = !1 : (g(
      t,
      !0,
      B,
      i,
      n
    ), i = j, j = null, t = i !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!i) && !(t = i === l) && (t = q(
      l,
      i,
      J
    ), t === null ? t = !1 : (g(
      t,
      !0,
      D,
      i,
      l
    ), i = j, L = j = null, t = i !== null)), t) : !1;
  }
  function g0(e, t) {
    var n = e.ownerDocument.createRange();
    n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Kt.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(c(566));
    var t = [];
    g(
      this._fragmentFiber.child,
      !1,
      nf,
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
        e = C(l), g0(e, n);
        return;
      }
      if (l = C(l), l.nodeType !== 9) {
        if (l.nodeType === 11) {
          n = "host" in l ? l.host : null, n !== null && n.scrollIntoView(e);
          return;
        }
        l.scrollIntoView(e);
      }
    }
    for (l = n ? t.length - 1 : 0; l !== (n ? -1 : t.length); ) {
      var r = t[l];
      r.tag === 6 ? (r = C(r), g0(r, n)) : C(r).scrollIntoView(e), l += n ? -1 : 1;
    }
  };
  function mx(e, t) {
    return e = C(e), v0(e, t), !1;
  }
  function v0(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function p0(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var l = 0; l < n.length; l++) {
        var r = n[l];
        e.addEventListener(
          r.type,
          r.attachedListener,
          er(r.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(i) {
      for (var s = 0, h = 0; h < fn.length; h++) {
        var E = fn[h];
        (E.fragmentInstance !== t || E.observer !== i || E.instance !== e) && (fn[s++] = E);
      }
      fn.length = s, i.observe(e);
    }), v0(e, t));
  }
  function hx(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var l = 0; l < n.length; l++) {
        var r = n[l];
        e.removeEventListener(
          r.type,
          r.attachedListener,
          er(r.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(i) {
      typeof i.rootMargin == "string" ? sx(
        t,
        i,
        e
      ) : i.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function af(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (t = t.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          af(n), Hi(n);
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
  function gx(e, t, n, l) {
    for (; e.nodeType === 1; ) {
      var r = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (l) {
        if (!e[Cr])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (i = e.getAttribute("rel"), i === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (i !== r.rel || e.getAttribute("href") !== (r.href == null || r.href === "" ? null : r.href) || e.getAttribute("crossorigin") !== (r.crossOrigin == null ? null : r.crossOrigin) || e.getAttribute("title") !== (r.title == null ? null : r.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (i = e.getAttribute("src"), (i !== (r.src == null ? null : r.src) || e.getAttribute("type") !== (r.type == null ? null : r.type) || e.getAttribute("crossorigin") !== (r.crossOrigin == null ? null : r.crossOrigin)) && i && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var i = r.name == null ? null : "" + r.name;
        if (r.type === "hidden" && e.getAttribute("name") === i)
          return e;
      } else return e;
      if (e = nn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function vx(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = nn(e.nextSibling), e === null)) return null;
    return e;
  }
  function y0(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = nn(e.nextSibling), e === null)) return null;
    return e;
  }
  function rf(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function of(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function px(e, t) {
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
  var cf = null;
  function b0(e) {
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
  function x0(e) {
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
  function yx(e, t) {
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
  function bx(e) {
    i0(function() {
      i0(function(t) {
        return e(t);
      });
    });
  }
  function w0(e, t, n) {
    switch (t = ii(n), e) {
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
  function S0(e, t, n) {
    for (var l in n) {
      var r = n[l];
      n.hasOwnProperty(l) && r != null && Ye(e, t, l, null, J1, r);
    }
    n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === gn && (e.onclick = null), Hi(e);
  }
  function uf(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Hi(e);
  }
  var ln = /* @__PURE__ */ new Map(), E0 = /* @__PURE__ */ new Set();
  function oi(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Zn = re.d;
  re.d = {
    f: xx,
    r: wx,
    D: Sx,
    C: Ex,
    L: Cx,
    m: _x,
    X: Nx,
    S: Tx,
    M: Ox
  };
  function xx() {
    var e = Zn.f(), t = Vo();
    return e || t;
  }
  function wx(e) {
    var t = ba(e);
    t !== null && t.tag === 5 && t.type === "form" ? _h(t) : Zn.r(e);
  }
  var tr = typeof document > "u" ? null : document;
  function C0(e, t, n) {
    var l = tr;
    if (l && typeof t == "string" && t) {
      var r = Pt(t);
      r = 'link[rel="' + e + '"][href="' + r + '"]', typeof n == "string" && (r += '[crossorigin="' + n + '"]'), E0.has(r) || (E0.add(r), e = { rel: e, crossOrigin: n, href: t }, l.querySelector(r) === null && (t = l.createElement("link"), wt(t, "link", e), ft(t), l.head.appendChild(t)));
    }
  }
  function Sx(e) {
    Zn.D(e), C0("dns-prefetch", e, null);
  }
  function Ex(e, t) {
    Zn.C(e, t), C0("preconnect", e, t);
  }
  function Cx(e, t, n) {
    Zn.L(e, t, n);
    var l = tr;
    if (l && e && t) {
      var r = 'link[rel="preload"][as="' + Pt(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (r += '[imagesrcset="' + Pt(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (r += '[imagesizes="' + Pt(
        n.imageSizes
      ) + '"]')) : r += '[href="' + Pt(e) + '"]';
      var i = r;
      switch (t) {
        case "style":
          i = nr(e);
          break;
        case "script":
          i = lr(e);
      }
      if (!(ln.has(i) || (e = Y(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), ln.set(i, e), l.querySelector(r) !== null || t === "style" && l.querySelector(ci(i)) || t === "script" && l.querySelector(ui(i))))) {
        var s = l.createElement("link");
        wt(s, "link", e), t === "style" && (s[Ui] = !0, s.onload = s.onerror = function() {
          Ld(s);
        }), ft(s), l.head.appendChild(s);
      }
    }
  }
  function _x(e, t) {
    Zn.m(e, t);
    var n = tr;
    if (n && e) {
      var l = t && typeof t.as == "string" ? t.as : "script", r = 'link[rel="modulepreload"][as="' + Pt(l) + '"][href="' + Pt(e) + '"]', i = r;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = lr(e);
      }
      if (!ln.has(i) && (e = Y({ rel: "modulepreload", href: e }, t), ln.set(i, e), n.querySelector(r) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(ui(i)))
              return;
        }
        l = n.createElement("link"), wt(l, "link", e), ft(l), n.head.appendChild(l);
      }
    }
  }
  function Tx(e, t, n) {
    Zn.S(e, t, n);
    var l = tr;
    if (l && e) {
      var r = xa(l).hoistableStyles, i = nr(e);
      t = t || "default";
      var s = r.get(i);
      if (!s) {
        var h = { loading: 0, preload: null };
        if (s = l.querySelector(
          ci(i)
        ))
          h.loading = 5;
        else {
          e = Y(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = ln.get(i)) && sf(e, n);
          var E = s = l.createElement("link");
          ft(E), wt(E, "link", e), E._p = new Promise(function(z, k) {
            E.onload = z, E.onerror = k;
          }), E.addEventListener("load", function() {
            h.loading |= 1;
          }), E.addEventListener("error", function() {
            h.loading |= 2;
          }), h.loading |= 4, Ko(s, t, l);
        }
        s = {
          type: "stylesheet",
          instance: s,
          count: 1,
          state: h
        }, r.set(i, s);
      }
    }
  }
  function Nx(e, t) {
    Zn.X(e, t);
    var n = tr;
    if (n && e) {
      var l = xa(n).hoistableScripts, r = lr(e), i = l.get(r);
      i || (i = n.querySelector(ui(r)), i || (e = Y({ src: e, async: !0 }, t), (t = ln.get(r)) && ff(e, t), i = n.createElement("script"), ft(i), wt(i, "link", e), n.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, l.set(r, i));
    }
  }
  function Ox(e, t) {
    Zn.M(e, t);
    var n = tr;
    if (n && e) {
      var l = xa(n).hoistableScripts, r = lr(e), i = l.get(r);
      i || (i = n.querySelector(ui(r)), i || (e = Y({ src: e, async: !0, type: "module" }, t), (t = ln.get(r)) && ff(e, t), i = n.createElement("script"), ft(i), wt(i, "link", e), n.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, l.set(r, i));
    }
  }
  function _0(e, t, n, l) {
    var r = (r = nl.current) ? oi(r) : null;
    if (!r) throw Error(c(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = nr(n.href), t = xa(
          r
        ).hoistableStyles, l = t.get(n), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = nr(n.href);
          var i = xa(
            r
          ).hoistableStyles, s = i.get(e);
          if (s || (r = r.ownerDocument || r, s = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, i.set(e, s), (i = r.querySelector(
            ci(e)
          )) ? i._p || (s.instance = i, s.state.loading = 5) : (i = ln.get(e), i || (i = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, ln.set(e, i)), Ax(
            r,
            e,
            i,
            s.state
          ))), t && l === null)
            throw Error(c(528, ""));
          return s;
        }
        if (t && l !== null)
          throw Error(c(529, ""));
        return null;
      case "script":
        return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = lr(n), t = xa(
          r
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
  function nr(e) {
    return 'href="' + Pt(e) + '"';
  }
  function ci(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function T0(e) {
    return Y({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function Ax(e, t, n, l) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[Ui] !== !0) {
        l.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[Ui] = !0, t.onload = t.onerror = Ld.bind(null, t), wt(t, "link", n), ft(t), e.head.appendChild(t);
    l.preload = t, t.addEventListener("load", function() {
      return l.loading |= 1;
    }), t.addEventListener("error", function() {
      return l.loading |= 2;
    });
  }
  function lr(e) {
    return '[src="' + Pt(e) + '"]';
  }
  function ui(e) {
    return "script[async]" + e;
  }
  function N0(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var l = e.querySelector(
            'style[data-href~="' + Pt(n.href) + '"]'
          );
          if (l)
            return t.instance = l, ft(l), l;
          var r = Y({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return l = (e.ownerDocument || e).createElement(
            "style"
          ), ft(l), wt(l, "style", r), Ko(l, n.precedence, e), t.instance = l;
        case "stylesheet":
          r = nr(n.href);
          var i = e.querySelector(
            ci(r)
          );
          if (i)
            return t.state.loading |= 4, t.instance = i, ft(i), i;
          l = T0(n), (r = ln.get(r)) && sf(l, r), i = (e.ownerDocument || e).createElement("link"), ft(i);
          var s = i;
          return s._p = new Promise(function(h, E) {
            s.onload = h, s.onerror = E;
          }), wt(i, "link", l), t.state.loading |= 4, Ko(i, n.precedence, e), t.instance = i;
        case "script":
          return i = lr(n.src), (r = e.querySelector(
            ui(i)
          )) ? (t.instance = r, ft(r), r) : (l = n, (r = ln.get(i)) && (l = Y({}, n), ff(l, r)), e = e.ownerDocument || e, r = e.createElement("script"), ft(r), wt(r, "link", l), e.head.appendChild(r), t.instance = r);
        case "void":
          return null;
        default:
          throw Error(c(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (l = t.instance, t.state.loading |= 4, Ko(l, n.precedence, e));
    return t.instance;
  }
  function Ko(e, t, n) {
    for (var l = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), r = l.length ? l[l.length - 1] : null, i = r, s = 0; s < l.length; s++) {
      var h = l[s];
      if (h.dataset.precedence === t) i = h;
      else if (i !== r) break;
    }
    i ? i.parentNode.insertBefore(e, i.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
  }
  function sf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function ff(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Jo = null;
  function O0(e, t, n) {
    if (Jo === null) {
      var l = /* @__PURE__ */ new Map(), r = Jo = /* @__PURE__ */ new Map();
      r.set(n, l);
    } else
      r = Jo, l = r.get(n), l || (l = /* @__PURE__ */ new Map(), r.set(n, l));
    if (l.has(e)) return l;
    for (l.set(e, null), n = n.getElementsByTagName(e), r = 0; r < n.length; r++) {
      var i = n[r];
      if (!(i[Cr] || i[vt] || e === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
        var s = i.getAttribute(t) || "";
        s = e + s;
        var h = l.get(s);
        h ? h.push(i) : l.set(s, [i]);
      }
    }
    return l;
  }
  function df(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function Rx(e, t, n) {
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
  function A0(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function R0(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function z0(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function M0(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += z0(t), e.suspenseyImages.push(t)), e = Dx.bind(e), t.decode().then(e, e));
  }
  function zx(e, t, n, l) {
    if (n.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var r = nr(l.href), i = t.querySelector(
          ci(r)
        );
        if (i) {
          t = i._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = si.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = i, ft(i);
          return;
        }
        i = t.ownerDocument || t, l = T0(l), (r = ln.get(r)) && sf(l, r), i = i.createElement("link"), ft(i);
        var s = i;
        s._p = new Promise(function(h, E) {
          s.onload = h, s.onerror = E;
        }), wt(i, "link", l), n.instance = i;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = si.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var Po = 0;
  function Mx(e, t) {
    return e.stylesheets && e.count === 0 && Fo(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var l = setTimeout(function() {
        if (e.stylesheets && Fo(e, e.stylesheets), e.unsuspend) {
          var i = e.unsuspend;
          e.unsuspend = null, i();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Po === 0 && (Po = 62500 * I1());
      var r = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Fo(e, e.stylesheets), e.unsuspend)) {
            var i = e.unsuspend;
            e.unsuspend = null, i();
          }
        },
        (e.imgBytes > Po ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(l), clearTimeout(r);
      };
    } : null;
  }
  function D0(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) Fo(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function si() {
    this.count--, D0(this);
  }
  function Dx() {
    this.imgCount--, D0(this);
  }
  var Io = null;
  function Fo(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Io = /* @__PURE__ */ new Map(), t.forEach(jx, e), Io = null, si.call(e));
  }
  function jx(e, t) {
    if (!(t.state.loading & 4)) {
      var n = Io.get(e);
      if (n) var l = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), Io.set(e, n);
        for (var r = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < r.length; i++) {
          var s = r[i];
          (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") && (n.set(s.dataset.precedence, s), l = s);
        }
        l && n.set(null, l);
      }
      r = t.instance, s = r.getAttribute("data-precedence"), i = n.get(s) || l, i === l && n.set(null, r), n.set(s, r), this.count++, l = si.bind(this), r.addEventListener("load", l), r.addEventListener("error", l), i ? i.parentNode.insertBefore(r, i.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(r, e.firstChild)), t.state.loading |= 4;
    }
  }
  var ar = {
    $$typeof: me,
    Provider: null,
    Consumer: null,
    _currentValue: ye,
    _currentValue2: ye,
    _threadCount: 0
  };
  function Ux(e, t, n, l, r, i, s, h, E) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Qc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Qc(0), this.hiddenUpdates = Qc(null), this.identifierPrefix = l, this.onUncaughtError = r, this.onCaughtError = i, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = E, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function j0(e, t, n, l, r, i, s, h, E, z, k, K) {
    return e = new Ux(
      e,
      t,
      n,
      s,
      E,
      z,
      k,
      K,
      h
    ), t = 1, i === !0 && (t |= 24), i = zt(3, null, null, t), e.current = i, i.stateNode = e, t = Tu(), t.refCount++, e.pooledCache = t, t.refCount++, i.memoizedState = {
      element: l,
      isDehydrated: n,
      cache: t
    }, Ru(i), e;
  }
  function U0(e) {
    return e ? (e = Ra, e) : Ra;
  }
  function H0(e, t, n, l, r, i) {
    r = U0(r), l.context === null ? l.context = r : l.pendingContext = r, l = ml(t), l.payload = { element: n }, i = i === void 0 ? null : i, i !== null && (l.callback = i), n = hl(e, l, t), n !== null && (Ut(n, e, t), Yr(n, e, t));
  }
  function L0(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function mf(e, t) {
    L0(e, t), (e = e.alternate) && L0(e, t);
  }
  function B0(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Xl(e, 67108864);
      t !== null && Ut(t, e, 67108864), mf(e, 67108864);
    }
  }
  function k0(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Zt();
      t = Zc(t);
      var n = Xl(e, t);
      n !== null && Ut(n, e, t), mf(e, t);
    }
  }
  var rr = !0;
  function Hx(e, t, n, l) {
    var r = $.T;
    $.T = null;
    var i = re.p;
    try {
      re.p = 2, hf(e, t, n, l);
    } finally {
      re.p = i, $.T = r;
    }
  }
  function Lx(e, t, n, l) {
    var r = $.T;
    $.T = null;
    var i = re.p;
    try {
      re.p = 8, hf(e, t, n, l);
    } finally {
      re.p = i, $.T = r;
    }
  }
  function hf(e, t, n, l) {
    if (rr) {
      var r = gf(l);
      if (r === null)
        Js(
          e,
          t,
          l,
          $o,
          n
        ), Y0(e, l);
      else if (kx(
        r,
        e,
        t,
        n,
        l
      ))
        l.stopPropagation();
      else if (Y0(e, l), t & 4 && -1 < Bx.indexOf(e)) {
        for (; r !== null; ) {
          var i = ba(r);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var s = kl(i.pendingLanes);
                  if (s !== 0) {
                    var h = i;
                    for (h.pendingLanes |= 2, h.entangledLanes |= 2; s; ) {
                      var E = 1 << 31 - kt(s);
                      h.entanglements[1] |= E, s &= ~E;
                    }
                    _n(i), (He & 6) === 0 && (Lo = Lt() + 500, li(0));
                  }
                }
                break;
              case 31:
              case 13:
                h = Xl(i, 2), h !== null && Ut(h, i, 2), Vo(), mf(i, 2);
            }
          if (i = gf(l), i === null && Js(
            e,
            t,
            l,
            $o,
            n
          ), i === r) break;
          r = i;
        }
        r !== null && l.stopPropagation();
      } else
        Js(
          e,
          t,
          l,
          null,
          n
        );
    }
  }
  function gf(e) {
    return e = Wc(e), vf(e);
  }
  var $o = null;
  function vf(e) {
    if ($o = null, e = Vl(e), e !== null) {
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
    return $o = e, null;
  }
  function V0(e) {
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
        switch (Iy()) {
          case _d:
            return 2;
          case Td:
            return 8;
          case Ri:
          case Fy:
            return 32;
          case Nd:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var pf = !1, Tl = null, Nl = null, Ol = null, fi = /* @__PURE__ */ new Map(), di = /* @__PURE__ */ new Map(), Al = [], Bx = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Y0(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Tl = null;
        break;
      case "dragenter":
      case "dragleave":
        Nl = null;
        break;
      case "mouseover":
      case "mouseout":
        Ol = null;
        break;
      case "pointerover":
      case "pointerout":
        fi.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        di.delete(t.pointerId);
    }
  }
  function mi(e, t, n, l, r, i) {
    return e === null || e.nativeEvent !== i ? (e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: l,
      nativeEvent: i,
      targetContainers: [r]
    }, t !== null && (t = ba(t), t !== null && B0(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, r !== null && t.indexOf(r) === -1 && t.push(r), e);
  }
  function kx(e, t, n, l, r) {
    switch (t) {
      case "focusin":
        return Tl = mi(
          Tl,
          e,
          t,
          n,
          l,
          r
        ), !0;
      case "dragenter":
        return Nl = mi(
          Nl,
          e,
          t,
          n,
          l,
          r
        ), !0;
      case "mouseover":
        return Ol = mi(
          Ol,
          e,
          t,
          n,
          l,
          r
        ), !0;
      case "pointerover":
        var i = r.pointerId;
        return fi.set(
          i,
          mi(
            fi.get(i) || null,
            e,
            t,
            n,
            l,
            r
          )
        ), !0;
      case "gotpointercapture":
        return i = r.pointerId, di.set(
          i,
          mi(
            di.get(i) || null,
            e,
            t,
            n,
            l,
            r
          )
        ), !0;
    }
    return !1;
  }
  function q0(e) {
    var t = Vl(e.target);
    if (t !== null) {
      var n = d(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = m(n), t !== null) {
            e.blockedOn = t, jd(e.priority, function() {
              k0(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = v(n), t !== null) {
            e.blockedOn = t, jd(e.priority, function() {
              k0(n);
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
  function Wo(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = gf(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var l = new n.constructor(
          n.type,
          n
        );
        $c = l, n.target.dispatchEvent(l), $c = null;
      } else
        return t = ba(n), t !== null && B0(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function G0(e, t, n) {
    Wo(e) && n.delete(t);
  }
  function Vx() {
    pf = !1, Tl !== null && Wo(Tl) && (Tl = null), Nl !== null && Wo(Nl) && (Nl = null), Ol !== null && Wo(Ol) && (Ol = null), fi.forEach(G0), di.forEach(G0);
  }
  function ec(e, t) {
    e.blockedOn === t && (e.blockedOn = null, pf || (pf = !0, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      Vx
    )));
  }
  var tc = null;
  function X0(e) {
    tc !== e && (tc = e, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      function() {
        tc === e && (tc = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], l = e[t + 1], r = e[t + 2];
          if (typeof l != "function") {
            if (vf(l || n) === null)
              continue;
            break;
          }
          var i = ba(n);
          i !== null && (e.splice(t, 3), t -= 3, Fu(
            i,
            {
              pending: !0,
              data: r,
              method: n.method,
              action: l
            },
            l,
            r
          ));
        }
      }
    ));
  }
  function ir(e) {
    function t(E) {
      return ec(E, e);
    }
    Tl !== null && ec(Tl, e), Nl !== null && ec(Nl, e), Ol !== null && ec(Ol, e), fi.forEach(t), di.forEach(t);
    for (var n = 0; n < Al.length; n++) {
      var l = Al[n];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < Al.length && (n = Al[0], n.blockedOn === null); )
      q0(n), n.blockedOn === null && Al.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (l = 0; l < n.length; l += 3) {
        var r = n[l], i = n[l + 1], s = r[Rt] || null;
        if (typeof i == "function")
          s || X0(n);
        else if (s) {
          var h = null;
          if (i && i.hasAttribute("formAction")) {
            if (r = i, s = i[Rt] || null)
              h = s.formAction;
            else if (vf(r) !== null) continue;
          } else h = s.action;
          typeof h == "function" ? n[l + 1] = h : (n.splice(l, 3), l -= 3), X0(n);
        }
      }
  }
  function Q0() {
    function e(i) {
      i.canIntercept && i.info === "react-transition" && i.intercept({
        handler: function() {
          return new Promise(function(s) {
            return r = s;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      r !== null && (r(), r = null), l || setTimeout(n, 20);
    }
    function n() {
      if (!l && !navigation.transition) {
        var i = navigation.currentEntry;
        i && i.url != null && navigation.navigate(i.url, {
          state: i.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var l = !1, r = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
        l = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), r !== null && (r(), r = null);
      };
    }
  }
  function yf(e) {
    this._internalRoot = e;
  }
  nc.prototype.render = yf.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(c(409));
    var n = t.current, l = Zt();
    H0(n, l, e, t, null, null);
  }, nc.prototype.unmount = yf.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      H0(e.current, 2, null, e, null, null), Vo(), t[ya] = null;
    }
  };
  function nc(e) {
    this._internalRoot = e;
  }
  nc.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Dd();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Al.length && t !== 0 && t < Al[n].priority; n++) ;
      Al.splice(n, 0, e), n === 0 && q0(e);
    }
  };
  var Z0 = o.version;
  if (Z0 !== "19.3.1")
    throw Error(
      c(
        527,
        Z0,
        "19.3.1"
      )
    );
  re.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(c(188)) : (e = Object.keys(e).join(","), Error(c(268, e)));
    return e = p(t), e = e !== null ? w(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Yx = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: $,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var lc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!lc.isDisabled && lc.supportsFiber)
      try {
        wr = lc.inject(
          Yx
        ), Bt = lc;
      } catch {
      }
  }
  return gi.createRoot = function(e, t) {
    if (!f(e)) throw Error(c(299));
    var n = !1, l = "", r = Uh, i = Hh, s = Lh;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onUncaughtError !== void 0 && (r = t.onUncaughtError), t.onCaughtError !== void 0 && (i = t.onCaughtError), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = j0(
      e,
      1,
      !1,
      null,
      null,
      n,
      l,
      null,
      r,
      i,
      s,
      Q0
    ), e[ya] = t.current, Ks(e), new yf(t);
  }, gi.hydrateRoot = function(e, t, n) {
    if (!f(e)) throw Error(c(299));
    var l = !1, r = "", i = Uh, s = Hh, h = Lh, E = null;
    return n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (r = n.identifierPrefix), n.onUncaughtError !== void 0 && (i = n.onUncaughtError), n.onCaughtError !== void 0 && (s = n.onCaughtError), n.onRecoverableError !== void 0 && (h = n.onRecoverableError), n.formState !== void 0 && (E = n.formState)), t = j0(
      e,
      1,
      !0,
      t,
      n ?? null,
      l,
      r,
      E,
      i,
      s,
      h,
      Q0
    ), t.context = U0(null), n = t.current, l = Zt(), l = Zc(l), r = ml(l), r.callback = null, hl(n, r, l), n = l, t.current.lanes = n, Er(t, n), _n(t), e[ya] = t.current, Ks(e), new nc(t);
  }, gi.version = "19.3.1", gi;
}
var nv;
function $x() {
  if (nv) return xf.exports;
  nv = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (o) {
        console.error(o);
      }
  }
  return a(), xf.exports = Fx(), xf.exports;
}
var Wx = $x(), x = $f();
const pi = /* @__PURE__ */ Xx(x), gr = /* @__PURE__ */ Gx({
  __proto__: null,
  default: pi
}, [x]), Xv = x.createContext(null);
function ew() {
  return x.useContext(Xv) ?? void 0;
}
const tw = ({ container: a, children: o }) => /* @__PURE__ */ b.jsx(Xv.Provider, { value: a, children: o });
function nw(a) {
  const o = new CSSStyleSheet();
  try {
    o.replaceSync(a);
  } catch (u) {
    console.warn("[HassBridge] Failed to construct CSSStyleSheet synchronously:", u);
  }
  return o;
}
function lw(a, o, u) {
  if ("adoptedStyleSheets" in a && Array.isArray(a.adoptedStyleSheets))
    a.adoptedStyleSheets = [...a.adoptedStyleSheets, o];
  else {
    const c = document.createElement("style");
    c.textContent = u, a.appendChild(c);
  }
}
function Qv(a) {
  const { component: o, styles: u, onHassChange: c, cardSize: f = 4, getStubConfig: d } = a, m = nw(u);
  class v extends HTMLElement {
    constructor() {
      super(), this._shadowRoot = this.attachShadow({ mode: "open" }), lw(this._shadowRoot, m, u), this._appContainer = document.createElement("div"), this._appContainer.className = "ha-react-app-root w-full min-h-full", this._portalContainer = document.createElement("div"), this._portalContainer.className = "ha-react-portal-root", this._shadowRoot.appendChild(this._appContainer), this._shadowRoot.appendChild(this._portalContainer);
    }
    // --- Home Assistant Card Lifecycle ---
    setConfig(p) {
      this._config = p, this._render();
    }
    getCardSize() {
      return typeof f == "function" && this._config ? f(this._config) : typeof f == "number" ? f : 4;
    }
    static getStubConfig(p, w) {
      return d ? d(p, w) : {};
    }
    // --- Home Assistant Panel & Card State Sync ---
    set hass(p) {
      this._hass = p, c && c(p), this._render();
    }
    set narrow(p) {
      this._narrow = p, this._render();
    }
    set panel(p) {
      this._panel = p, this._render();
    }
    // --- Web Component Mount / Unmount ---
    connectedCallback() {
      this._root || (this._root = Wx.createRoot(this._appContainer)), this._render();
    }
    disconnectedCallback() {
      this._root && (this._root.unmount(), this._root = void 0);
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
        /* @__PURE__ */ b.jsx(tw, { container: this._portalContainer, children: /* @__PURE__ */ b.jsx(o, { ...p }) })
      );
    }
  }
  return v;
}
const lv = (a) => {
  let o;
  const u = /* @__PURE__ */ new Set(), c = (p, w) => {
    const g = typeof p == "function" ? p(o) : p;
    if (!Object.is(g, o)) {
      const S = o;
      o = w ?? (typeof g != "object" || g === null) ? g : Object.assign({}, o, g), u.forEach((N) => N(o, S));
    }
  }, f = () => o, v = { setState: c, getState: f, getInitialState: () => y, subscribe: (p) => (u.add(p), () => u.delete(p)) }, y = o = a(c, f, v);
  return v;
}, aw = ((a) => a ? lv(a) : lv), rw = (a) => a;
function iw(a, o = rw) {
  const u = pi.useSyncExternalStore(
    a.subscribe,
    pi.useCallback(() => o(a.getState()), [a, o]),
    () => o(a.getInitialState())
  );
  return pi.useDebugValue(u), u;
}
const av = (a) => {
  const o = aw(a), u = (c) => iw(o, c);
  return Object.assign(u, o), u;
}, ow = ((a) => a ? av(a) : av), Zv = ow((a, o) => ({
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
    const c = o();
    if (u.states && c.fleetNodes.length > 0) {
      let f = !1;
      const d = c.fleetNodes.map((m) => {
        if (!m.diagnostics) return m;
        let v = !1, y = !1;
        const p = { ...m.diagnostics };
        for (const [g, S] of Object.entries(m.diagnostics)) {
          const N = u.states[S.entity_id];
          N && (N.state !== S.state && (p[g] = { ...S, state: N.state }, y = !0), N.state !== "unavailable" && N.state !== "unknown" && (v = !0));
        }
        const w = v ? !0 : m.is_online;
        return w !== m.is_online && (f = !0, y = !0), y ? { ...m, diagnostics: p, is_online: w } : m;
      });
      if (f) {
        a({ hass: u, fleetNodes: d });
        return;
      }
    }
    a({ hass: u });
  },
  toggleAccordion: (u) => {
    const { expandedNodes: c, fleetNodes: f, probeNode: d } = o(), m = new Set(c);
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
    const { hass: u, fetchFleet: c } = o();
    if (!u?.connection) return () => {
    };
    a({ isLoading: !0 });
    try {
      return await u.connection.subscribeMessage(
        (d) => {
          const m = d.managed_nodes || [], v = d.unmanaged_candidates || [];
          a((y) => {
            const p = new Set(y.expandedNodes), w = { ...y.selectedBrands }, g = { ...y.selectedVersions };
            for (const S of m)
              p.has(S.node_id) || p.add(S.node_id), w[S.node_id] || (w[S.node_id] = S.brand), g[S.node_id] || (g[S.node_id] = S.latest_version || S.installed_version);
            return {
              fleetNodes: m,
              unmanagedCandidates: v,
              isLoading: !1,
              expandedNodes: p,
              selectedBrands: w,
              selectedVersions: g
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
    const { hass: c } = o();
    if (c?.connection) {
      u || a({ isLoading: !0 });
      try {
        const f = await c.connection.sendMessagePromise({
          type: "linkerlabs/fleet/get_devices"
        }), d = f.managed_nodes || [], m = f.unmanaged_candidates || [];
        a((v) => {
          const y = new Set(v.expandedNodes), p = { ...v.selectedBrands }, w = { ...v.selectedVersions };
          for (const g of d)
            y.has(g.node_id) || y.add(g.node_id), p[g.node_id] || (p[g.node_id] = g.brand), w[g.node_id] || (w[g.node_id] = g.latest_version || g.installed_version);
          return {
            fleetNodes: d,
            unmanagedCandidates: m,
            isLoading: !1,
            expandedNodes: y,
            selectedBrands: p,
            selectedVersions: w
          };
        });
      } catch (f) {
        console.error("Failed to query LinkerLabs fleet:", f), a({ isLoading: !1 });
      }
    }
  },
  refreshFleet: async () => {
    const { hass: u, fetchFleet: c } = o();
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
    const { hass: c, fetchFleet: f } = o();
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
    const { hass: c, selectedBrands: f, selectedVersions: d, fetchFleet: m } = o();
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
      a((w) => ({
        errors: {
          ...w.errors,
          [u.node_id]: p?.message || String(p)
        }
      }));
    } finally {
      a((p) => ({
        submitting: { ...p.submitting, [u.node_id]: !1 }
      }));
    }
  }
}));
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const cw = (a) => a.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Kv = (...a) => a.filter((o, u, c) => !!o && o.trim() !== "" && c.indexOf(o) === u).join(" ").trim();
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var uw = {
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
const sw = x.forwardRef(
  ({
    color: a = "currentColor",
    size: o = 24,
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
      ...uw,
      width: o,
      height: o,
      stroke: a,
      strokeWidth: c ? Number(u) * 24 / Number(o) : u,
      className: Kv("lucide", f),
      ...v
    },
    [
      ...m.map(([p, w]) => x.createElement(p, w)),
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
const Et = (a, o) => {
  const u = x.forwardRef(
    ({ className: c, ...f }, d) => x.createElement(sw, {
      ref: d,
      iconNode: o,
      className: Kv(`lucide-${cw(a)}`, c),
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
const fw = [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
], Jv = Et("Activity", fw);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dw = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], mw = Et("Check", dw);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hw = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], Wf = Et("ChevronDown", hw);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gw = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]], vw = Et("ChevronUp", gw);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pw = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
], Pv = Et("CircleAlert", pw);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yw = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], Iv = Et("CircleCheck", yw);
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
], Fv = Et("CloudUpload", ww);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Sw = [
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
], Nc = Et("Cpu", Sw);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ew = [
  ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
  ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
], Cw = Et("Gauge", Ew);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _w = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], Tw = Et("RefreshCw", _w);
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
], Ow = Et("ServerOff", Nw);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Aw = [
  ["rect", { width: "20", height: "8", x: "2", y: "2", rx: "2", ry: "2", key: "ngkwjq" }],
  ["rect", { width: "20", height: "8", x: "2", y: "14", rx: "2", ry: "2", key: "iecqi9" }],
  ["line", { x1: "6", x2: "6.01", y1: "6", y2: "6", key: "16zg32" }],
  ["line", { x1: "6", x2: "6.01", y1: "18", y2: "18", key: "nzw8ys" }]
], Rw = Et("Server", Aw);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zw = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], Mw = Et("ShieldCheck", zw);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Dw = [
  ["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]
], jw = Et("Thermometer", Dw);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Uw = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
], Hw = Et("Wifi", Uw);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Lw = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
], Bw = Et("Zap", Lw), kw = ({ fleetNodes: a }) => {
  const o = a.filter((m) => m.is_online !== !1).length, u = a.length - o, c = a.filter(
    (m) => m.latest_version && m.latest_version !== m.installed_version
  ).length, f = u === 0 ? "success" : o > 0 ? "warning" : "error", d = a.length === 0 ? "0 Nodes" : u === 0 ? `${o} Online` : o === 0 ? `${u} Offline` : `${o} Online • ${u} Offline`;
  return /* @__PURE__ */ b.jsxs("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-3 mb-6", children: [
    /* @__PURE__ */ b.jsxs("div", { className: "rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 flex flex-col justify-between shadow-sm", children: [
      /* @__PURE__ */ b.jsxs("div", { className: "flex items-center justify-between text-muted-foreground text-xs font-medium", children: [
        /* @__PURE__ */ b.jsx("span", { children: "Managed Nodes" }),
        /* @__PURE__ */ b.jsx(Rw, { className: "h-3.5 w-3.5 opacity-60" })
      ] }),
      /* @__PURE__ */ b.jsxs("div", { className: "mt-2 flex items-center gap-2", children: [
        /* @__PURE__ */ b.jsx(
          "span",
          {
            className: `inline-block h-2 w-2 rounded-full ${f === "success" ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]" : f === "warning" ? "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]" : "bg-rose-400 shadow-[0_0_8px_rgba(244,63,94,0.6)]"}`
          }
        ),
        /* @__PURE__ */ b.jsx("span", { className: "text-sm font-semibold text-foreground", children: d })
      ] })
    ] }),
    /* @__PURE__ */ b.jsxs("div", { className: "rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 flex flex-col justify-between shadow-sm", children: [
      /* @__PURE__ */ b.jsxs("div", { className: "flex items-center justify-between text-muted-foreground text-xs font-medium", children: [
        /* @__PURE__ */ b.jsx("span", { children: "Firmware Lifecycle" }),
        /* @__PURE__ */ b.jsx(Jv, { className: "h-3.5 w-3.5 opacity-60" })
      ] }),
      /* @__PURE__ */ b.jsx("div", { className: "mt-2", children: /* @__PURE__ */ b.jsx(
        "span",
        {
          className: `text-sm font-semibold ${c > 0 ? "text-amber-400" : "text-emerald-400"}`,
          children: c > 0 ? `${c} Update Available` : "All Up to Date"
        }
      ) })
    ] }),
    /* @__PURE__ */ b.jsxs("div", { className: "rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 flex flex-col justify-between shadow-sm", children: [
      /* @__PURE__ */ b.jsxs("div", { className: "flex items-center justify-between text-muted-foreground text-xs font-medium", children: [
        /* @__PURE__ */ b.jsx("span", { children: "LAN Socket Push" }),
        /* @__PURE__ */ b.jsx(Nc, { className: "h-3.5 w-3.5 opacity-60" })
      ] }),
      /* @__PURE__ */ b.jsx("div", { className: "mt-2 text-sm font-semibold text-foreground", children: "Port 3232 (Direct)" })
    ] }),
    /* @__PURE__ */ b.jsxs("div", { className: "rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 flex flex-col justify-between shadow-sm", children: [
      /* @__PURE__ */ b.jsxs("div", { className: "flex items-center justify-between text-muted-foreground text-xs font-medium", children: [
        /* @__PURE__ */ b.jsx("span", { children: "Hardware Profile" }),
        /* @__PURE__ */ b.jsx(Mw, { className: "h-3.5 w-3.5 opacity-60" })
      ] }),
      /* @__PURE__ */ b.jsx("div", { className: "mt-2 text-sm font-semibold text-foreground", children: "Rev 1.0 (ESP32)" })
    ] })
  ] });
}, Vw = ({ candidates: a }) => {
  if (!a || a.length === 0) return null;
  const o = a[0];
  return /* @__PURE__ */ b.jsxs("div", { className: "mb-6 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 shadow-sm flex items-start gap-3", children: [
    /* @__PURE__ */ b.jsx("div", { className: "p-2 rounded-lg bg-amber-500/20 text-amber-400 mt-0.5", children: /* @__PURE__ */ b.jsx(Bw, { className: "h-5 w-5" }) }),
    /* @__PURE__ */ b.jsxs("div", { children: [
      /* @__PURE__ */ b.jsx("div", { className: "text-sm font-semibold text-amber-300 flex items-center gap-2", children: /* @__PURE__ */ b.jsxs("span", { children: [
        a.length,
        " Unmanaged OpenHVAC Controller Detected on LAN"
      ] }) }),
      /* @__PURE__ */ b.jsxs("div", { className: "text-xs text-amber-200/80 mt-1", children: [
        "Found ",
        /* @__PURE__ */ b.jsx("strong", { children: o.title }),
        " (",
        o.host,
        ") broadcasting OpenHVAC zeroconf. It is ready for adoption into LinkerLabs supervisor for 1-click LAN differential firmware updates."
      ] })
    ] })
  ] });
};
function Yw(a) {
  const o = parseInt(a, 10);
  if (isNaN(o)) return a;
  const u = Math.floor(o / 3600), c = Math.floor(o % 3600 / 60);
  return u > 24 ? `${Math.floor(u / 24)}d ${u % 24}h` : `${u}h ${c}m`;
}
function $v(a) {
  return {
    mitsubishi: "Mitsubishi Electric (CN105)",
    daikin: "Daikin (S21)",
    midea: "Midea / Carrier / Pioneer",
    panasonic: "Panasonic (CZ-TACG1)",
    hisense: "Hisense (UART)"
  }[a.toLowerCase()] || a.toUpperCase();
}
function Wv(a) {
  var o, u, c = "";
  if (typeof a == "string" || typeof a == "number") c += a;
  else if (typeof a == "object") if (Array.isArray(a)) {
    var f = a.length;
    for (o = 0; o < f; o++) a[o] && (u = Wv(a[o])) && (c && (c += " "), c += u);
  } else for (u in a) a[u] && (c && (c += " "), c += u);
  return c;
}
function ep() {
  for (var a, o, u = 0, c = "", f = arguments.length; u < f; u++) (a = arguments[u]) && (o = Wv(a)) && (c && (c += " "), c += o);
  return c;
}
const rv = (a) => typeof a == "boolean" ? `${a}` : a === 0 ? "0" : a, iv = ep, tp = (a, o) => (u) => {
  var c;
  if (o?.variants == null) return iv(a, u?.class, u?.className);
  const { variants: f, defaultVariants: d } = o, m = Object.keys(f).map((p) => {
    const w = u?.[p], g = d?.[p];
    if (w === null) return null;
    const S = rv(w) || rv(g);
    return f[p][S];
  }), v = u && Object.entries(u).reduce((p, w) => {
    let [g, S] = w;
    return S === void 0 || (p[g] = S), p;
  }, {}), y = o == null || (c = o.compoundVariants) === null || c === void 0 ? void 0 : c.reduce((p, w) => {
    let { class: g, className: S, ...N } = w;
    return Object.entries(N).every((M) => {
      let [O, C] = M;
      return Array.isArray(C) ? C.includes({
        ...d,
        ...v
      }[O]) : {
        ...d,
        ...v
      }[O] === C;
    }) ? [
      ...p,
      g,
      S
    ] : p;
  }, []);
  return iv(a, m, y, u?.class, u?.className);
}, qw = (a, o) => {
  const u = new Array(a.length + o.length);
  for (let c = 0; c < a.length; c++)
    u[c] = a[c];
  for (let c = 0; c < o.length; c++)
    u[a.length + c] = o[c];
  return u;
}, Gw = (a, o) => ({
  classGroupId: a,
  validator: o
}), np = (a = /* @__PURE__ */ new Map(), o = null, u) => ({
  nextPart: a,
  validators: o,
  classGroupId: u
}), bc = "-", ov = [], Xw = "arbitrary..", Qw = (a) => {
  const o = Kw(a), {
    conflictingClassGroups: u,
    conflictingClassGroupModifiers: c
  } = a;
  return {
    getClassGroupId: (m) => {
      if (m.startsWith("[") && m.endsWith("]"))
        return Zw(m);
      const v = m.split(bc), y = v[0] === "" && v.length > 1 ? 1 : 0;
      return lp(v, y, o);
    },
    getConflictingClassGroupIds: (m, v) => {
      if (v) {
        const y = c[m], p = u[m];
        return y ? p ? qw(p, y) : y : p || ov;
      }
      return u[m] || ov;
    }
  };
}, lp = (a, o, u) => {
  if (a.length - o === 0)
    return u.classGroupId;
  const f = a[o], d = u.nextPart.get(f);
  if (d) {
    const p = lp(a, o + 1, d);
    if (p) return p;
  }
  const m = u.validators;
  if (m === null)
    return;
  const v = o === 0 ? a.join(bc) : a.slice(o).join(bc), y = m.length;
  for (let p = 0; p < y; p++) {
    const w = m[p];
    if (w.validator(v))
      return w.classGroupId;
  }
}, Zw = (a) => a.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const o = a.slice(1, -1), u = o.indexOf(":"), c = o.slice(0, u);
  return c ? Xw + c : void 0;
})(), Kw = (a) => {
  const {
    theme: o,
    classGroups: u
  } = a;
  return Jw(u, o);
}, Jw = (a, o) => {
  const u = np();
  for (const c in a) {
    const f = a[c];
    ed(f, u, c, o);
  }
  return u;
}, ed = (a, o, u, c) => {
  const f = a.length;
  for (let d = 0; d < f; d++) {
    const m = a[d];
    Pw(m, o, u, c);
  }
}, Pw = (a, o, u, c) => {
  if (typeof a == "string") {
    Iw(a, o, u);
    return;
  }
  if (typeof a == "function") {
    Fw(a, o, u, c);
    return;
  }
  $w(a, o, u, c);
}, Iw = (a, o, u) => {
  const c = a === "" ? o : ap(o, a);
  c.classGroupId = u;
}, Fw = (a, o, u, c) => {
  if (Ww(a)) {
    ed(a(c), o, u, c);
    return;
  }
  o.validators === null && (o.validators = []), o.validators.push(Gw(u, a));
}, $w = (a, o, u, c) => {
  const f = Object.entries(a), d = f.length;
  for (let m = 0; m < d; m++) {
    const [v, y] = f[m];
    ed(y, ap(o, v), u, c);
  }
}, ap = (a, o) => {
  let u = a;
  const c = o.split(bc), f = c.length;
  for (let d = 0; d < f; d++) {
    const m = c[d];
    let v = u.nextPart.get(m);
    v || (v = np(), u.nextPart.set(m, v)), u = v;
  }
  return u;
}, Ww = (a) => "isThemeGetter" in a && a.isThemeGetter === !0, eS = (a) => {
  if (a < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let o = 0, u = /* @__PURE__ */ Object.create(null), c = /* @__PURE__ */ Object.create(null);
  const f = (d, m) => {
    u[d] = m, o++, o > a && (o = 0, c = u, u = /* @__PURE__ */ Object.create(null));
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
}, Uf = "!", cv = ":", tS = [], uv = (a, o, u, c, f) => ({
  modifiers: a,
  hasImportantModifier: o,
  baseClassName: u,
  maybePostfixModifierPosition: c,
  isExternal: f
}), nS = (a) => {
  const {
    prefix: o,
    experimentalParseClassName: u
  } = a;
  let c = (f) => {
    const d = [];
    let m = 0, v = 0, y = 0, p;
    const w = f.length;
    for (let O = 0; O < w; O++) {
      const C = f[O];
      if (m === 0 && v === 0) {
        if (C === cv) {
          d.push(f.slice(y, O)), y = O + 1;
          continue;
        }
        if (C === "/") {
          p = O;
          continue;
        }
      }
      C === "[" ? m++ : C === "]" ? m-- : C === "(" ? v++ : C === ")" && v--;
    }
    const g = d.length === 0 ? f : f.slice(y);
    let S = g, N = !1;
    g.endsWith(Uf) ? (S = g.slice(0, -1), N = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      g.startsWith(Uf) && (S = g.slice(1), N = !0)
    );
    const M = p && p > y ? p - y : void 0;
    return uv(d, N, S, M);
  };
  if (o) {
    const f = o + cv, d = c;
    c = (m) => m.startsWith(f) ? d(m.slice(f.length)) : uv(tS, !1, m, void 0, !0);
  }
  if (u) {
    const f = c;
    c = (d) => u({
      className: d,
      parseClassName: f
    });
  }
  return c;
}, lS = (a) => {
  const o = /* @__PURE__ */ new Map();
  return a.orderSensitiveModifiers.forEach((u, c) => {
    o.set(u, 1e6 + c);
  }), (u) => {
    const c = [];
    let f = [];
    for (let d = 0; d < u.length; d++) {
      const m = u[d], v = m[0] === "[", y = o.has(m);
      v || y ? (f.length > 0 && (f.sort(), c.push(...f), f = []), c.push(m)) : f.push(m);
    }
    return f.length > 0 && (f.sort(), c.push(...f)), c;
  };
}, aS = (a) => ({
  cache: eS(a.cacheSize),
  parseClassName: nS(a),
  sortModifiers: lS(a),
  postfixLookupClassGroupIds: rS(a),
  ...Qw(a)
}), rS = (a) => {
  const o = /* @__PURE__ */ Object.create(null), u = a.postfixLookupClassGroups;
  if (u)
    for (let c = 0; c < u.length; c++)
      o[u[c]] = !0;
  return o;
}, iS = /\s+/, oS = (a, o) => {
  const {
    parseClassName: u,
    getClassGroupId: c,
    getConflictingClassGroupIds: f,
    sortModifiers: d,
    postfixLookupClassGroupIds: m
  } = o, v = [], y = a.trim().split(iS);
  let p = "";
  for (let w = y.length - 1; w >= 0; w -= 1) {
    const g = y[w], {
      isExternal: S,
      modifiers: N,
      hasImportantModifier: M,
      baseClassName: O,
      maybePostfixModifierPosition: C
    } = u(g);
    if (S) {
      p = g + (p.length > 0 ? " " + p : p);
      continue;
    }
    let j = !!C, L;
    if (j) {
      const Y = O.substring(0, C);
      L = c(Y);
      const V = L && m[L] ? c(O) : void 0;
      V && V !== L && (L = V, j = !1);
    } else
      L = c(O);
    if (!L) {
      if (!j) {
        p = g + (p.length > 0 ? " " + p : p);
        continue;
      }
      if (L = c(O), !L) {
        p = g + (p.length > 0 ? " " + p : p);
        continue;
      }
      j = !1;
    }
    const B = N.length === 0 ? "" : N.length === 1 ? N[0] : d(N).join(":"), D = M ? B + Uf : B, J = D + L;
    if (v.indexOf(J) > -1)
      continue;
    v.push(J);
    const q = f(L, j);
    for (let Y = 0; Y < q.length; ++Y) {
      const V = q[Y];
      v.push(D + V);
    }
    p = g + (p.length > 0 ? " " + p : p);
  }
  return p;
}, cS = (...a) => {
  let o = 0, u, c, f = "";
  for (; o < a.length; )
    (u = a[o++]) && (c = rp(u)) && (f && (f += " "), f += c);
  return f;
}, rp = (a) => {
  if (typeof a == "string")
    return a;
  let o, u = "";
  for (let c = 0; c < a.length; c++)
    a[c] && (o = rp(a[c])) && (u && (u += " "), u += o);
  return u;
}, uS = (a, ...o) => {
  let u, c, f, d;
  const m = (y) => {
    const p = o.reduce((w, g) => g(w), a());
    return u = aS(p), c = u.cache.get, f = u.cache.set, d = v, v(y);
  }, v = (y) => {
    const p = c(y);
    if (p)
      return p;
    const w = oS(y, u);
    return f(y, w), w;
  };
  return d = m, (...y) => d(cS(...y));
}, sS = [], ct = (a) => {
  const o = (u) => u[a] || sS;
  return o.isThemeGetter = !0, o.themeKey = a, o;
}, ip = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, op = /^\((?:(\w[\w-]*):)?(.+)\)$/i, fS = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, dS = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, mS = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, hS = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark)\(.+\)$/, gS = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, vS = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, zl = (a) => fS.test(a), _e = (a) => !!a && !Number.isNaN(Number(a)), Tn = (a) => !!a && Number.isInteger(Number(a)), _f = (a) => a.endsWith("%") && _e(a.slice(0, -1)), Kn = (a) => dS.test(a), cp = () => !0, pS = (a) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  mS.test(a) && !hS.test(a)
), td = () => !1, yS = (a) => gS.test(a), bS = (a) => vS.test(a), xS = (a) => !ce(a) && !se(a), wS = (a) => a.startsWith("@container") && (a[10] === "/" && a[11] !== void 0 || a[11] === "s" && a[16] !== void 0 && a.startsWith("-size/", 10) || a[11] === "n" && a[18] !== void 0 && a.startsWith("-normal/", 10)), SS = (a) => Hl(a, fp, td), ce = (a) => ip.test(a), ca = (a) => Hl(a, dp, pS), sv = (a) => Hl(a, RS, _e), ES = (a) => Hl(a, hp, cp), CS = (a) => Hl(a, mp, td), fv = (a) => Hl(a, up, td), _S = (a) => Hl(a, sp, bS), ac = (a) => Hl(a, gp, yS), se = (a) => op.test(a), vi = (a) => ha(a, dp), TS = (a) => ha(a, mp), dv = (a) => ha(a, up), NS = (a) => ha(a, fp), OS = (a) => ha(a, sp), rc = (a) => ha(a, gp, !0), AS = (a) => ha(a, hp, !0), Hl = (a, o, u) => {
  const c = ip.exec(a);
  return c ? c[1] ? o(c[1]) : u(c[2]) : !1;
}, ha = (a, o, u = !1) => {
  const c = op.exec(a);
  return c ? c[1] ? o(c[1]) : u : !1;
}, up = (a) => a === "position" || a === "percentage", sp = (a) => a === "image" || a === "url", fp = (a) => a === "length" || a === "size" || a === "bg-size", dp = (a) => a === "length", RS = (a) => a === "number", mp = (a) => a === "family-name", hp = (a) => a === "number" || a === "weight", gp = (a) => a === "shadow", zS = () => {
  const a = ct("color"), o = ct("font"), u = ct("text"), c = ct("font-weight"), f = ct("tracking"), d = ct("leading"), m = ct("breakpoint"), v = ct("container"), y = ct("spacing"), p = ct("radius"), w = ct("shadow"), g = ct("inset-shadow"), S = ct("text-shadow"), N = ct("drop-shadow"), M = ct("blur"), O = ct("perspective"), C = ct("aspect"), j = ct("ease"), L = ct("animate"), B = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], D = () => [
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
  ], J = () => [...D(), se, ce], q = () => ["auto", "hidden", "clip", "visible", "scroll"], Y = () => ["auto", "contain", "none"], V = () => [se, ce, y], le = () => [zl, "full", "auto", ...V()], ue = () => [Tn, "none", "subgrid", se, ce], te = () => ["auto", {
    span: ["full", Tn, se, ce]
  }, Tn, se, ce], ne = () => [Tn, "auto", se, ce], ge = () => ["auto", "min", "max", "fr", se, ce], ve = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], me = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], Q = () => ["auto", ...V()], F = () => [zl, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...V()], P = () => [v, zl, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...V()], ie = () => [zl, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...V()], G = () => [a, se, ce], we = () => [...D(), dv, fv, {
    position: [se, ce]
  }], De = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], Ze = () => ["auto", "cover", "contain", NS, SS, {
    size: [se, ce]
  }], T = () => [_f, vi, ca], X = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    p,
    se,
    ce
  ], I = () => ["", _e, vi, ca], ae = () => ["solid", "dashed", "dotted", "double"], be = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], de = () => [_e, _f, dv, fv], W = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    M,
    se,
    ce
  ], $ = () => ["none", _e, se, ce], re = () => ["none", _e, se, ce], ye = () => [_e, se, ce], Oe = () => [zl, "full", ...V()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [Kn],
      breakpoint: [Kn],
      color: [cp],
      container: [Kn],
      "drop-shadow": [Kn],
      ease: ["in", "out", "in-out"],
      font: [xS],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [Kn],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [Kn],
      shadow: [Kn],
      spacing: ["px", _e],
      text: [Kn],
      "text-shadow": [Kn],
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
        aspect: ["auto", "square", zl, ce, se, C]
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
      "container-named": [wS],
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
        "break-after": B()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": B()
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
        overscroll: Y()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": Y()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": Y()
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
        inset: le()
      }],
      /**
       * Inset Inline
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": le()
      }],
      /**
       * Inset Block
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": le()
      }],
      /**
       * Inset Inline Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-s` in next major release
       */
      start: [{
        "inset-s": le(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-s-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        start: le()
      }],
      /**
       * Inset Inline End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-e` in next major release
       */
      end: [{
        "inset-e": le(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-e-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        end: le()
      }],
      /**
       * Inset Block Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-bs": [{
        "inset-bs": le()
      }],
      /**
       * Inset Block End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-be": [{
        "inset-be": le()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: le()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: le()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: le()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: le()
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
        basis: [zl, "full", "auto", v, ...V()]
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
        flex: [_e, zl, "auto", "initial", "none", ce]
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
        col: te()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": ne()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": ne()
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
        row: te()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": ne()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": ne()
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
        "justify-items": [...me(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...me()]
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
        items: [...me(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...me(), {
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
        "place-items": [...me(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...me()]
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
        m: Q()
      }],
      /**
       * Margin Inline
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: Q()
      }],
      /**
       * Margin Block
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: Q()
      }],
      /**
       * Margin Inline Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: Q()
      }],
      /**
       * Margin Inline End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: Q()
      }],
      /**
       * Margin Block Start
       * @see https://tailwindcss.com/docs/margin
       */
      mbs: [{
        mbs: Q()
      }],
      /**
       * Margin Block End
       * @see https://tailwindcss.com/docs/margin
       */
      mbe: [{
        mbe: Q()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: Q()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: Q()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: Q()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: Q()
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
        size: F()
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
        block: ["auto", ...ie()]
      }],
      /**
       * Min-Block Size
       * @see https://tailwindcss.com/docs/min-block-size
       */
      "min-block-size": [{
        "min-block": ["auto", ...ie()]
      }],
      /**
       * Max-Block Size
       * @see https://tailwindcss.com/docs/max-block-size
       */
      "max-block-size": [{
        "max-block": ["none", ...ie()]
      }],
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: [v, "screen", ...F()]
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
          ...F()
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
          ...F()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", "lh", ...F()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "lh", "none", ...F()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", "lh", "none", ...F()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", u, vi, ca]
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
        font: [c, AS, ES]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", _f, ce]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [TS, CS, o]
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
        "line-clamp": [_e, "none", se, sv]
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
        placeholder: G()
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: G()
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
        decoration: [...ae(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [_e, "from-font", "auto", se, ca]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: G()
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
        }, OS, _S]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: G()
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: T()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: T()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: T()
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: G()
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: G()
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: G()
      }],
      // ---------------
      // --- Borders ---
      // ---------------
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: X()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": X()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": X()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": X()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": X()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": X()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": X()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": X()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": X()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": X()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": X()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": X()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": X()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": X()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": X()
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
        border: [...ae(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...ae(), "hidden", "none"]
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: G()
      }],
      /**
       * Border Color Inline
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": G()
      }],
      /**
       * Border Color Block
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": G()
      }],
      /**
       * Border Color Inline Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": G()
      }],
      /**
       * Border Color Inline End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": G()
      }],
      /**
       * Border Color Block Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-bs": [{
        "border-bs": G()
      }],
      /**
       * Border Color Block End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-be": [{
        "border-be": G()
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": G()
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": G()
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": G()
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": G()
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: G()
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: [...ae(), "none", "hidden"]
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
        outline: ["", _e, vi, ca]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: G()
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
          w,
          rc,
          ac
        ]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
       */
      "shadow-color": [{
        shadow: G()
      }],
      /**
       * Inset Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
       */
      "inset-shadow": [{
        "inset-shadow": ["none", g, rc, ac]
      }],
      /**
       * Inset Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
       */
      "inset-shadow-color": [{
        "inset-shadow": G()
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
        ring: G()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [_e, ca]
      }],
      /**
       * Ring Offset Color
       * @see https://v3.tailwindcss.com/docs/ring-offset-color
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-color": [{
        "ring-offset": G()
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
        "inset-ring": G()
      }],
      /**
       * Text Shadow
       * @see https://tailwindcss.com/docs/text-shadow
       */
      "text-shadow": [{
        "text-shadow": ["none", S, rc, ac]
      }],
      /**
       * Text Shadow Color
       * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
       */
      "text-shadow-color": [{
        "text-shadow": G()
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
        "mask-linear-from": de()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": de()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": G()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": G()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": de()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": de()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": G()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": G()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": de()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": de()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": G()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": G()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": de()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": de()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": G()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": G()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": de()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": de()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": G()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": G()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": de()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": de()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": G()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": G()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": de()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": de()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": G()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": G()
      }],
      "mask-image-radial": [{
        "mask-radial": [se, ce]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": de()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": de()
      }],
      "mask-image-radial-from-color": [{
        "mask-radial-from": G()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": G()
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
        "mask-radial-at": D()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [_e]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": de()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": de()
      }],
      "mask-image-conic-from-color": [{
        "mask-conic-from": G()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": G()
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
        blur: W()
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
          N,
          rc,
          ac
        ]
      }],
      /**
       * Drop Shadow Color
       * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
       */
      "drop-shadow-color": [{
        "drop-shadow": G()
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
        "backdrop-blur": W()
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
        ease: ["linear", "initial", j, se, ce]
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
        animate: ["none", L, se, ce]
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
        perspective: [O, se, ce]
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
        rotate: $()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": $()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": $()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": $()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: re()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": re()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": re()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": re()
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
        accent: G()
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
        caret: G()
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
        "scrollbar-thumb": G()
      }],
      /**
       * Scrollbar Track Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-track-color": [{
        "scrollbar-track": G()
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
        fill: ["none", ...G()]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [_e, vi, ca, sv]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: ["none", ...G()]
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
}, MS = /* @__PURE__ */ uS(zS);
function mn(...a) {
  return MS(ep(a));
}
const DS = tp(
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
function Pn({ className: a, variant: o, ...u }) {
  return /* @__PURE__ */ b.jsx("div", { className: mn(DS({ variant: o }), a), ...u });
}
const jS = tp(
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
), Oc = x.forwardRef(
  ({ className: a, variant: o, size: u, ...c }, f) => /* @__PURE__ */ b.jsx(
    "button",
    {
      className: mn(jS({ variant: o, size: u, className: a })),
      ref: f,
      ...c
    }
  )
);
Oc.displayName = "Button";
var US = Object.defineProperty, an = (a, o) => US(a, "name", { value: o, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function HS(a, o) {
  const u = x.createContext(o);
  u.displayName = a + "Context";
  const c = /* @__PURE__ */ an((d) => {
    const { children: m, ...v } = d, y = x.useMemo(() => v, Object.values(v));
    return /* @__PURE__ */ b.jsx(u.Provider, { value: y, children: m });
  }, "Provider");
  c.displayName = a + "Provider";
  function f(d, m = {}) {
    const { optional: v = !1 } = m, y = x.useContext(u);
    if (y) return y;
    if (o !== void 0) return o;
    if (!v)
      throw new Error(`\`${d}\` must be used within \`${a}\``);
  }
  return an(f, "useContext"), [c, f];
}
an(HS, "createContext");
// @__NO_SIDE_EFFECTS__
function vr(a, o = []) {
  let u = [];
  function c(d, m) {
    const v = x.createContext(m);
    v.displayName = d + "Context";
    const y = u.length;
    u = [...u, m];
    const p = /* @__PURE__ */ an((g) => {
      const { scope: S, children: N, ...M } = g, O = S?.[a]?.[y] || v, C = x.useMemo(() => M, Object.values(M));
      return /* @__PURE__ */ b.jsx(O.Provider, { value: C, children: N });
    }, "Provider");
    p.displayName = d + "Provider";
    function w(g, S, N = {}) {
      const { optional: M = !1 } = N, O = S?.[a]?.[y] || v, C = x.useContext(O);
      if (C) return C;
      if (m !== void 0) return m;
      if (!M)
        throw new Error(`\`${g}\` must be used within \`${d}\``);
    }
    return an(w, "useContext"), [p, w];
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
  return f.scopeName = a, [c, vp(f, ...o)];
}
an(vr, "createContextScope");
function vp(...a) {
  const o = a[0];
  if (a.length === 1) return o;
  const u = /* @__PURE__ */ an(() => {
    const c = a.map((f) => ({
      useScope: f(),
      scopeName: f.scopeName
    }));
    return /* @__PURE__ */ an(function(d) {
      const m = c.reduce((v, { useScope: y, scopeName: p }) => {
        const g = y(d)[`__scope${p}`];
        return { ...v, ...g };
      }, {});
      return x.useMemo(() => ({ [`__scope${o.scopeName}`]: m }), [m]);
    }, "useComposedScopes");
  }, "createScope");
  return u.scopeName = o.scopeName, u;
}
an(vp, "composeContextScopes");
var Ci = Gv(), LS = Object.defineProperty, nd = (a, o) => LS(a, "name", { value: o, configurable: !0 });
function Hf(a, o) {
  if (typeof a == "function")
    return a(o);
  a != null && (a.current = o);
}
nd(Hf, "setRef");
function pp(...a) {
  return (o) => {
    let u = !1;
    const c = a.map((f) => {
      const d = Hf(f, o);
      return !u && typeof d == "function" && (u = !0), d;
    });
    if (u)
      return () => {
        for (let f = 0; f < c.length; f++) {
          const d = c[f];
          typeof d == "function" ? d() : Hf(a[f], null);
        }
      };
  };
}
nd(pp, "composeRefs");
function et(...a) {
  return x.useCallback(pp(...a), a);
}
nd(et, "useComposedRefs");
var BS = Object.defineProperty, Jt = (a, o) => BS(a, "name", { value: o, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function sa(a) {
  const o = x.forwardRef((u, c) => {
    let { children: f, ...d } = u, m = null, v = !1;
    const y = [];
    f = Ep(f), x.Children.forEach(f, (S) => {
      if (wp(S)) {
        v = !0;
        const N = S;
        let M = "child" in N.props ? N.props.child : N.props.children;
        for (; ld(M) && typeof xc == "function"; )
          M = xc(M._payload);
        m = VS(N, M), y.push(m?.props?.children);
      } else
        y.push(S);
    }), m ? m = x.cloneElement(m, void 0, y) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !v && x.Children.count(f) === 1 && x.isValidElement(f) && (m = f)
    );
    const p = m ? xp(m) : void 0, w = et(c, p);
    if (!m) {
      if (f || f === 0)
        throw new Error(
          v ? GS(a) : qS(a)
        );
      return f;
    }
    const g = bp(d, m.props ?? {});
    return m.type !== x.Fragment && (g.ref = c ? w : p), x.cloneElement(m, g);
  });
  return o.displayName = `${a}.Slot`, o;
}
Jt(sa, "createSlot");
var yp = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function kS(a) {
  const o = /* @__PURE__ */ Jt((u) => "child" in u ? u.children(u.child) : u.children, "Slottable");
  return o.displayName = `${a}.Slottable`, o.__radixId = yp, o;
}
Jt(kS, "createSlottable");
var VS = /* @__PURE__ */ Jt((a, o) => "child" in a.props ? x.isValidElement(o) ? x.cloneElement(o, void 0, a.props.children(o.props.children)) : null : x.isValidElement(o) ? o : null, "getSlottableElementFromSlottable");
function bp(a, o) {
  const u = { ...o };
  for (const c in o) {
    const f = a[c], d = o[c];
    /^on[A-Z]/.test(c) ? f && d ? u[c] = (...v) => {
      const y = d(...v);
      return f(...v), y;
    } : f && (u[c] = f) : c === "style" ? u[c] = { ...f, ...d } : c === "className" ? u[c] = [f, d].filter(Boolean).join(" ") : c === "aria-describedby" && (u[c] = Cp(d, f));
  }
  return { ...a, ...u };
}
Jt(bp, "mergeProps");
function xp(a) {
  let o = Object.getOwnPropertyDescriptor(a.props, "ref")?.get, u = o && "isReactWarning" in o && o.isReactWarning;
  return u ? a.ref : (o = Object.getOwnPropertyDescriptor(a, "ref")?.get, u = o && "isReactWarning" in o && o.isReactWarning, u ? a.props.ref : a.props.ref || a.ref);
}
Jt(xp, "getElementRef");
function wp(a) {
  return x.isValidElement(a) && typeof a.type == "function" && "__radixId" in a.type && a.type.__radixId === yp;
}
Jt(wp, "isSlottable");
var YS = Symbol.for("react.lazy");
function ld(a) {
  return a != null && typeof a == "object" && "$$typeof" in a && a.$$typeof === YS && "_payload" in a && Sp(a._payload);
}
Jt(ld, "isLazyComponent");
function Sp(a) {
  return typeof a == "object" && a !== null && "then" in a;
}
Jt(Sp, "isPromiseLike");
function Ep(a) {
  let o = a;
  for (; ld(o) && typeof xc == "function"; )
    o = xc(o._payload);
  return o;
}
Jt(Ep, "useUnwrappedLazy");
function Cp(...a) {
  const o = /* @__PURE__ */ new Set();
  for (const u of a)
    if (typeof u == "string")
      for (const c of String(u).trim().split(/\s+/))
        c && o.add(c);
  return o.size > 0 ? Array.from(o).join(" ") : void 0;
}
Jt(Cp, "concatAriaDescribedby");
var qS = /* @__PURE__ */ Jt((a) => `${a} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), GS = /* @__PURE__ */ Jt((a) => `${a} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), xc = gr[" use ".trim().toString()], XS = Object.defineProperty, QS = (a, o) => XS(a, "name", { value: o, configurable: !0 }), ZS = [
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
], st = ZS.reduce((a, o) => {
  const u = /* @__PURE__ */ sa(`Primitive.${o}`), c = x.forwardRef((f, d) => {
    const { asChild: m, ...v } = f, y = m ? u : o;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ b.jsx(y, { ...v, ref: d });
  });
  return c.displayName = `Primitive.${o}`, { ...a, [o]: c };
}, {});
function _p(a, o) {
  a && Ci.flushSync(() => a.dispatchEvent(o));
}
QS(_p, "dispatchDiscreteCustomEvent");
var KS = Object.defineProperty, el = (a, o) => KS(a, "name", { value: o, configurable: !0 }), Tp = "Progress", ad = 100, [JS, _5] = /* @__PURE__ */ vr(Tp), [PS, IS] = JS(Tp), Np = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ el(function(o, u) {
    const {
      __scopeProgress: c,
      value: f = null,
      max: d,
      getValueLabel: m = Op,
      ...v
    } = o;
    (d || d === 0) && !Lf(d) && console.error(Ap(`${d}`, "Progress"));
    const y = Lf(d) ? d : ad;
    f !== null && !Bf(f, y) && console.error(Rp(`${f}`, "Progress"));
    const p = Bf(f, y) ? f : null, w = yi(p) ? m(p, y) : void 0;
    return /* @__PURE__ */ b.jsx(PS, { scope: c, value: p, max: y, children: /* @__PURE__ */ b.jsx(
      st.div,
      {
        "aria-valuemax": y,
        "aria-valuemin": 0,
        "aria-valuenow": yi(p) ? p : void 0,
        "aria-valuetext": w,
        role: "progressbar",
        "data-state": rd(p, y),
        "data-value": p ?? void 0,
        "data-max": y,
        ...v,
        ref: u
      }
    ) });
  }, "Progress")
), FS = "ProgressIndicator", $S = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ el(function(o, u) {
    const { __scopeProgress: c, ...f } = o, d = IS(FS, c);
    return /* @__PURE__ */ b.jsx(
      st.div,
      {
        "data-state": rd(d.value, d.max),
        "data-value": d.value ?? void 0,
        "data-max": d.max,
        ...f,
        ref: u
      }
    );
  }, "ProgressIndicator")
);
function Op(a, o) {
  return `${Math.round(a / o * 100)}%`;
}
el(Op, "defaultGetValueLabel");
function rd(a, o) {
  return a == null ? "indeterminate" : a === o ? "complete" : "loading";
}
el(rd, "getProgressState");
function yi(a) {
  return typeof a == "number";
}
el(yi, "isNumber");
function Lf(a) {
  return yi(a) && !isNaN(a) && a > 0;
}
el(Lf, "isValidMaxNumber");
function Bf(a, o) {
  return yi(a) && !isNaN(a) && a <= o && a >= 0;
}
el(Bf, "isValidValueNumber");
function Ap(a, o) {
  return `Invalid prop \`max\` of value \`${a}\` supplied to \`${o}\`. Only numbers greater than 0 are valid max values. Defaulting to \`${ad}\`.`;
}
el(Ap, "getInvalidMaxError");
function Rp(a, o) {
  return `Invalid prop \`value\` of value \`${a}\` supplied to \`${o}\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${ad} if no \`max\` prop is set)
  - \`null\` or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`;
}
el(Rp, "getInvalidValueError");
const id = x.forwardRef(({ className: a, value: o, ...u }, c) => /* @__PURE__ */ b.jsx(
  Np,
  {
    ref: c,
    className: mn(
      "relative h-2.5 w-full overflow-hidden rounded-full bg-slate-800/80 border border-slate-700/50",
      a
    ),
    ...u,
    children: /* @__PURE__ */ b.jsx(
      $S,
      {
        className: "h-full w-full flex-1 bg-gradient-to-r from-sky-500 to-blue-600 transition-all duration-300",
        style: { transform: `translateX(-${100 - (o || 0)}%)` }
      }
    )
  }
));
id.displayName = Np.displayName;
var WS = Object.defineProperty, e2 = (a, o) => WS(a, "name", { value: o, configurable: !0 });
function kf(a, [o, u]) {
  return Math.min(u, Math.max(o, a));
}
e2(kf, "clamp");
var t2 = Object.defineProperty, pr = (a, o) => t2(a, "name", { value: o, configurable: !0 }), zp = !!(typeof window < "u" && window.document && window.document.createElement);
function We(a, o, { checkForDefaultPrevented: u = !0 } = {}) {
  return /* @__PURE__ */ pr(function(f) {
    if (a?.(f), u === !1 || !f || !f.defaultPrevented)
      return o?.(f);
  }, "handleEvent");
}
pr(We, "composeEventHandlers");
function n2(a) {
  if (!zp)
    throw new Error("Cannot access window outside of the DOM");
  return a?.ownerDocument?.defaultView ?? window;
}
pr(n2, "getOwnerWindow");
function Vf(a) {
  if (!zp)
    throw new Error("Cannot access document outside of the DOM");
  return a?.ownerDocument ?? document;
}
pr(Vf, "getOwnerDocument");
function Mp(a, o = !1) {
  const { activeElement: u } = Vf(a);
  if (!u?.nodeName)
    return null;
  if (Dp(u) && u.contentDocument)
    return Mp(u.contentDocument.body, o);
  if (o) {
    const c = u.getAttribute("aria-activedescendant");
    if (c) {
      const f = Vf(u).getElementById(c);
      if (f)
        return f;
    }
  }
  return u;
}
pr(Mp, "getActiveElement");
function Dp(a) {
  return a.tagName === "IFRAME";
}
pr(Dp, "isFrame");
var it = globalThis?.document ? x.useLayoutEffect : () => {
}, l2 = Object.defineProperty, ut = (a, o) => l2(a, "name", { value: o, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function jp(a) {
  const o = a + "CollectionProvider", [u, c] = /* @__PURE__ */ vr(o), [f, d] = u(
    o,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), m = /* @__PURE__ */ ut((O) => {
    const { scope: C, children: j } = O, L = x.useRef(null), B = x.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ b.jsx(f, { scope: C, itemMap: B, collectionRef: L, children: j });
  }, "CollectionProvider");
  m.displayName = o;
  const v = a + "CollectionSlot", y = /* @__PURE__ */ sa(v), p = x.forwardRef(
    (O, C) => {
      const { scope: j, children: L } = O, B = d(v, j), D = et(C, B.collectionRef);
      return /* @__PURE__ */ b.jsx(y, { ref: D, children: L });
    }
  );
  p.displayName = v;
  const w = a + "CollectionItemSlot", g = "data-radix-collection-item", S = /* @__PURE__ */ sa(w), N = x.forwardRef(
    (O, C) => {
      const { scope: j, children: L, ...B } = O, D = x.useRef(null), J = et(C, D), q = d(w, j);
      return x.useEffect(() => (q.itemMap.set(D, { ref: D, ...B }), () => void q.itemMap.delete(D))), /* @__PURE__ */ b.jsx(S, { [g]: "", ref: J, children: L });
    }
  );
  N.displayName = w;
  function M(O) {
    const C = d(a + "CollectionConsumer", O);
    return x.useCallback(() => {
      const L = C.collectionRef.current;
      if (!L) return [];
      const B = Array.from(L.querySelectorAll(`[${g}]`));
      return Array.from(C.itemMap.values()).sort(
        (q, Y) => B.indexOf(q.ref.current) - B.indexOf(Y.ref.current)
      );
    }, [C.collectionRef, C.itemMap]);
  }
  return ut(M, "useCollection"), [
    { Provider: m, Slot: p, ItemSlot: N },
    M,
    c
  ];
}
ut(jp, "createCollection");
var mv = /* @__PURE__ */ new WeakMap(), ic = class Ml extends Map {
  static {
    ut(this, "OrderedDict");
  }
  #e;
  constructor(o) {
    super(o), this.#e = [...super.keys()], mv.set(this, !0);
  }
  set(o, u) {
    return mv.get(this) && !this.has(o) && this.#e.push(o), super.set(o, u), this;
  }
  /**
   * Sets a key-value pair so that it ends up at the given index.
   * - Existing keys are moved
   * - Negative indices count from the end of the resulting dictionary, so
   *   inserting at -1 makes the item the last one, -2 the second to last, etc.
   * - Out-of-range indices are clamped
   */
  insert(o, u, c) {
    const f = this.has(u), d = f ? this.size : this.size + 1, m = od(o), v = m >= 0 ? Math.min(m, d - 1) : Math.max(d + m, 0);
    if (f ? this.#e.indexOf(u) === v : v === this.size)
      return this.set(u, c), this;
    const y = this.#e.filter((w) => w !== u);
    y.splice(v, 0, u);
    const p = y.map((w) => [
      w,
      w === u ? c : this.get(w)
    ]);
    this.clear();
    for (const [w, g] of p)
      this.set(w, g);
    return this;
  }
  with(o, u, c) {
    const f = new Ml(this);
    return f.insert(o, u, c), f;
  }
  before(o) {
    const u = this.#e.indexOf(o) - 1;
    if (!(u < 0))
      return this.entryAt(u);
  }
  /**
   * Sets a new key-value pair at the position before the given key.
   */
  setBefore(o, u, c) {
    const f = this.#e.indexOf(o);
    if (f === -1)
      return this;
    const d = this.#e.indexOf(u), m = d !== -1 && d < f ? f - 1 : f;
    return this.insert(m, u, c);
  }
  after(o) {
    let u = this.#e.indexOf(o);
    if (u = u === -1 || u === this.size - 1 ? -1 : u + 1, u !== -1)
      return this.entryAt(u);
  }
  /**
   * Sets a new key-value pair at the position after the given key.
   */
  setAfter(o, u, c) {
    const f = this.#e.indexOf(o);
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
  delete(o) {
    const u = super.delete(o);
    return u && this.#e.splice(this.#e.indexOf(o), 1), u;
  }
  deleteAt(o) {
    const u = this.keyAt(o);
    return u !== void 0 ? this.delete(u) : !1;
  }
  at(o) {
    const u = hc(this.#e, o);
    if (u !== void 0)
      return this.get(u);
  }
  entryAt(o) {
    const u = hc(this.#e, o);
    if (u !== void 0)
      return [u, this.get(u)];
  }
  indexOf(o) {
    return this.#e.indexOf(o);
  }
  keyAt(o) {
    return hc(this.#e, o);
  }
  from(o, u) {
    const c = this.indexOf(o);
    if (c === -1)
      return;
    let f = c + u;
    return f < 0 && (f = 0), f >= this.size && (f = this.size - 1), this.at(f);
  }
  keyFrom(o, u) {
    const c = this.indexOf(o);
    if (c === -1)
      return;
    let f = c + u;
    return f < 0 && (f = 0), f >= this.size && (f = this.size - 1), this.keyAt(f);
  }
  find(o, u) {
    let c = 0;
    for (const f of this) {
      if (Reflect.apply(o, u, [f, c, this]))
        return f;
      c++;
    }
  }
  findIndex(o, u) {
    let c = 0;
    for (const f of this) {
      if (Reflect.apply(o, u, [f, c, this]))
        return c;
      c++;
    }
    return -1;
  }
  filter(o, u) {
    const c = [];
    let f = 0;
    for (const d of this)
      Reflect.apply(o, u, [d, f, this]) && c.push(d), f++;
    return new Ml(c);
  }
  map(o, u) {
    const c = [];
    let f = 0;
    for (const d of this)
      c.push([d[0], Reflect.apply(o, u, [d, f, this])]), f++;
    return new Ml(c);
  }
  reduce(...o) {
    const [u, c] = o, f = o.length > 1;
    if (!f && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let d = 0, m = c;
    for (const v of this)
      d === 0 && !f ? m = v : m = Reflect.apply(u, this, [m, v, d, this]), d++;
    return m;
  }
  reduceRight(...o) {
    const [u, c] = o, f = o.length > 1;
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
  sort(o) {
    if (typeof o != "function")
      throw new TypeError("OrderedDict.sort requires a compare function");
    const u = [...this.entries()].sort(o);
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
  toSorted(o) {
    if (typeof o != "function")
      throw new TypeError("OrderedDict.toSorted requires a compare function");
    const u = [...this.entries()].sort(o);
    return new Ml(u);
  }
  toReversed() {
    const o = new Ml();
    for (let u = this.size - 1; u >= 0; u--) {
      const c = this.keyAt(u), f = this.get(c);
      o.set(c, f);
    }
    return o;
  }
  toSpliced(...o) {
    const u = [...this.entries()];
    return u.splice(...o), new Ml(u);
  }
  slice(o, u) {
    const c = new Ml();
    for (const f of this.#e.slice(o, u))
      c.set(f, this.get(f));
    return c;
  }
  every(o, u) {
    let c = 0;
    for (const f of this) {
      if (!Reflect.apply(o, u, [f, c, this]))
        return !1;
      c++;
    }
    return !0;
  }
  some(o, u) {
    let c = 0;
    for (const f of this) {
      if (Reflect.apply(o, u, [f, c, this]))
        return !0;
      c++;
    }
    return !1;
  }
};
function hc(a, o) {
  if ("at" in Array.prototype)
    return Array.prototype.at.call(a, o);
  const u = Up(a, o);
  return u === -1 ? void 0 : a[u];
}
ut(hc, "at");
function Up(a, o) {
  const u = a.length, c = od(o), f = c >= 0 ? c : u + c;
  return f < 0 || f >= u ? -1 : f;
}
ut(Up, "toSafeIndex");
function od(a) {
  return a !== a || a === 0 ? 0 : Math.trunc(a);
}
ut(od, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function a2(a) {
  const o = a + "CollectionProvider", [u, c] = /* @__PURE__ */ vr(o), [f, d] = u(o);
  f.displayName = a + "CollectionStableContextProvider";
  const [m, v] = u(o);
  m.displayName = a + "CollectionStatefulContextProvider";
  const y = /* @__PURE__ */ ut(({ state: q, ...Y }) => q ? /* @__PURE__ */ b.jsx(w, { ...Y, state: q }) : /* @__PURE__ */ b.jsx(p, { ...Y }), "CollectionProvider");
  y.displayName = o;
  const p = /* @__PURE__ */ ut((q) => {
    const Y = L();
    return /* @__PURE__ */ b.jsx(w, { ...q, state: Y });
  }, "CollectionInit");
  p.displayName = a + "CollectionInit";
  const w = /* @__PURE__ */ ut((q) => {
    const { scope: Y, children: V, state: le } = q, ue = x.useRef(null), [te, ne] = x.useState(
      null
    ), ge = et(ue, ne), [ve, me] = le, Q = x.useRef(
      new ic()
    ), F = x.useCallback(() => {
      const P = Q.current;
      return Bp(P) || P.sort(gc), P;
    }, []);
    return x.useEffect(() => {
      if (!te)
        return;
      const P = kp(() => {
        me((ie) => {
          const G = ie.toSorted(gc);
          return G.some(([De], Ze) => ie.keyAt(Ze) !== De) ? G : ie;
        });
      });
      return P.observe(te, {
        childList: !0,
        subtree: !0
      }), () => {
        P.disconnect();
      };
    }, [te, me]), /* @__PURE__ */ b.jsx(
      f,
      {
        scope: Y,
        collectionElementRef: ge,
        collectionElementRefObject: ue,
        getCollection: F,
        setCollection: me,
        registryRef: Q,
        children: /* @__PURE__ */ b.jsx(
          m,
          {
            scope: Y,
            collectionElement: te,
            collection: ve,
            children: V
          }
        )
      }
    );
  }, "CollectionProviderImpl");
  w.displayName = a + "CollectionProviderImpl";
  const g = a + "CollectionSlot", S = /* @__PURE__ */ sa(g), N = x.forwardRef(
    (q, Y) => {
      const { scope: V, children: le } = q, ue = d(g, V), te = et(Y, ue.collectionElementRef);
      return /* @__PURE__ */ b.jsx(S, { ref: te, children: le });
    }
  );
  N.displayName = g;
  const M = a + "CollectionItemSlot", O = "data-radix-collection-item", C = /* @__PURE__ */ sa(M), j = x.forwardRef(
    (q, Y) => {
      const { scope: V, children: le, ...ue } = q, te = x.useRef(null), ne = d(M, V), { setCollection: ge, registryRef: ve } = ne, me = x.useRef(ue);
      Hp(me.current, ue) || (me.current = ue);
      const Q = me.current, F = x.useCallback(
        (G) => {
          const we = ve.current;
          G ? we.set(G, {
            ...me.current,
            element: G
          }) : te.current && we.delete(te.current);
        },
        [ve]
      ), P = et(Y, F, te);
      it(() => {
        const G = te.current, we = ve.current;
        G && we.has(G) && we.set(G, { ...Q, element: G });
      }, [Q, ve]);
      const ie = x.useRef(null);
      return x.useEffect(() => {
        const G = te.current, we = ie.current;
        (we?.element ?? null) === G && (!G || we?.itemData === Q) || (ie.current = G ? { element: G, itemData: Q } : null, ge((De) => {
          const Ze = new ic(De);
          return we && we.element !== G && Ze.delete(we.element), G && Ze.set(G, { ...Q, element: G }), Ze.sort(gc);
        }));
      }), x.useEffect(() => () => {
        const G = ie.current;
        ie.current = null, G && ge((we) => {
          if (!we.has(G.element))
            return we;
          const De = new ic(we);
          return De.delete(G.element), De;
        });
      }, [ge]), /* @__PURE__ */ b.jsx(C, { [O]: "", ref: P, children: le });
    }
  );
  j.displayName = M;
  function L() {
    return x.useState(new ic());
  }
  ut(L, "useInitCollection");
  function B(q) {
    const { collection: Y } = v(a + "CollectionConsumer", q);
    return Y;
  }
  ut(B, "useCollection");
  function D(q) {
    const { getCollection: Y } = d(a + "CollectionConsumer", q);
    return Y;
  }
  return ut(D, "useGetCollection"), [
    { Provider: y, Slot: N, ItemSlot: j },
    {
      createCollectionScope: c,
      useCollection: B,
      useGetCollection: D,
      useInitCollection: L
    }
  ];
}
ut(a2, "createCollection");
function Hp(a, o) {
  if (a === o) return !0;
  if (typeof a != "object" || typeof o != "object" || a == null || o == null) return !1;
  const u = Object.keys(a), c = Object.keys(o);
  if (u.length !== c.length) return !1;
  for (const f of u)
    if (!Object.prototype.hasOwnProperty.call(o, f) || a[f] !== o[f]) return !1;
  return !0;
}
ut(Hp, "shallowEqual");
function Lp(a, o) {
  return !!(o.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_PRECEDING);
}
ut(Lp, "isElementPreceding");
function Bp(a) {
  let o;
  for (const u of a.keys()) {
    if (o) {
      const c = o.compareDocumentPosition(u);
      if (!(c & Node.DOCUMENT_POSITION_DISCONNECTED) && c & Node.DOCUMENT_POSITION_PRECEDING)
        return !1;
    }
    o = u;
  }
  return !0;
}
ut(Bp, "isInDocumentOrder");
function gc(a, o) {
  return !a[1].element || !o[1].element ? 0 : Lp(a[1].element, o[1].element) ? -1 : 1;
}
ut(gc, "sortByDocumentPosition");
function kp(a) {
  return new MutationObserver((u) => {
    for (const c of u)
      if (c.type === "childList") {
        a();
        return;
      }
  });
}
ut(kp, "getChildListObserver");
var r2 = Object.defineProperty, i2 = (a, o) => r2(a, "name", { value: o, configurable: !0 }), o2 = {
  LTR: "ltr"
}, c2 = x.createContext(void 0);
function Vp(a) {
  const o = x.useContext(c2);
  return a || o || o2.LTR;
}
i2(Vp, "useDirection");
var u2 = Object.defineProperty, s2 = (a, o) => u2(a, "name", { value: o, configurable: !0 }), hv = gr[" useInsertionEffect ".trim().toString()];
function An(a) {
  const o = x.useRef(a);
  return typeof hv == "function" ? hv(() => {
    o.current = a;
  }) : it(() => {
    o.current = a;
  }), x.useMemo(() => ((...u) => o.current?.(...u)), []);
}
s2(An, "useCallbackRef");
var f2 = Object.defineProperty, gt = (a, o) => f2(a, "name", { value: o, configurable: !0 }), Yf = "dismissableLayer.update", d2 = "dismissableLayer.pointerDownOutside", m2 = "dismissableLayer.focusOutside", gv, Yp = x.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set()
}), h2 = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ gt(function(o, u) {
    const {
      disableOutsidePointerEvents: c = !1,
      deferPointerDownOutside: f = !1,
      onEscapeKeyDown: d,
      onPointerDownOutside: m,
      onFocusOutside: v,
      onInteractOutside: y,
      onDismiss: p,
      ...w
    } = o, g = x.useContext(Yp), [S, N] = x.useState(null), M = S?.ownerDocument ?? globalThis?.document, [, O] = x.useState({}), C = et(u, N), j = Array.from(g.layers), [L] = [
      ...g.layersWithOutsidePointerEventsDisabled
    ].slice(-1), B = L ? j.indexOf(L) : -1, D = S ? j.indexOf(S) : -1, J = g.layersWithOutsidePointerEventsDisabled.size > 0, q = D >= B, Y = x.useRef(!1), V = qp(
      (ne) => {
        m?.(ne), y?.(ne), ne.defaultPrevented || p?.();
      },
      {
        ownerDocument: M,
        deferPointerDownOutside: f,
        isDeferredPointerDownOutsideRef: Y,
        dismissableSurfaces: g.dismissableSurfaces,
        shouldHandlePointerDownOutside: x.useCallback(
          (ne) => {
            if (!(ne instanceof Node))
              return !1;
            const ge = [...g.branches].some(
              (ve) => ve.contains(ne)
            );
            return q && !ge;
          },
          [g.branches, q]
        )
      }
    ), le = Gp((ne) => {
      if (f && Y.current)
        return;
      const ge = ne.target;
      [...g.branches].some((me) => me.contains(ge)) || (v?.(ne), y?.(ne), ne.defaultPrevented || p?.());
    }, M), ue = S ? D === j.length - 1 : !1, te = An((ne) => {
      ne.key === "Escape" && (d?.(ne), !ne.defaultPrevented && p && (ne.preventDefault(), p()));
    });
    return x.useEffect(() => {
      if (ue)
        return M.addEventListener("keydown", te, { capture: !0 }), () => M.removeEventListener("keydown", te, { capture: !0 });
    }, [M, ue, te]), x.useEffect(() => {
      if (S)
        return c && (g.layersWithOutsidePointerEventsDisabled.size === 0 && (gv = M.body.style.pointerEvents, M.body.style.pointerEvents = "none"), g.layersWithOutsidePointerEventsDisabled.add(S)), g.layers.add(S), qf(), () => {
          c && (g.layersWithOutsidePointerEventsDisabled.delete(S), g.layersWithOutsidePointerEventsDisabled.size === 0 && (M.body.style.pointerEvents = gv));
        };
    }, [S, M, c, g]), x.useEffect(() => () => {
      S && (g.layers.delete(S), g.layersWithOutsidePointerEventsDisabled.delete(S), qf());
    }, [S, g]), x.useEffect(() => {
      const ne = /* @__PURE__ */ gt(() => O({}), "handleUpdate");
      return document.addEventListener(Yf, ne), () => document.removeEventListener(Yf, ne);
    }, []), /* @__PURE__ */ b.jsx(
      st.div,
      {
        ...w,
        ref: C,
        style: {
          pointerEvents: J ? q ? "auto" : "none" : void 0,
          ...o.style
        },
        onFocusCapture: We(o.onFocusCapture, le.onFocusCapture),
        onBlurCapture: We(o.onBlurCapture, le.onBlurCapture),
        onPointerDownCapture: We(
          o.onPointerDownCapture,
          V.onPointerDownCapture
        )
      }
    );
  }, "DismissableLayer")
);
function g2() {
  const a = x.useContext(Yp), [o, u] = x.useState(null);
  return x.useEffect(() => {
    if (o)
      return a.dismissableSurfaces.add(o), () => {
        a.dismissableSurfaces.delete(o);
      };
  }, [o, a.dismissableSurfaces]), u;
}
gt(g2, "useDismissableLayerSurface");
var v2 = /* @__PURE__ */ gt(() => !0, "IS_TRUE");
function qp(a, o) {
  const {
    ownerDocument: u = globalThis?.document,
    deferPointerDownOutside: c = !1,
    isDeferredPointerDownOutsideRef: f,
    dismissableSurfaces: d,
    shouldHandlePointerDownOutside: m = v2
  } = o, v = An(a), y = x.useRef(!1), p = x.useRef(!1), w = x.useRef(/* @__PURE__ */ new Map()), g = x.useRef(() => {
  });
  return x.useEffect(() => {
    function S() {
      p.current = !1, f.current = !1, w.current.clear();
    }
    gt(S, "resetOutsideInteraction");
    function N() {
      return Array.from(w.current.values()).some(Boolean);
    }
    gt(N, "isOutsideInteractionIntercepted");
    function M(B) {
      if (!p.current)
        return;
      const D = B.target;
      D instanceof Node && [...d].some((q) => q.contains(D)) || w.current.set(B.type, !0), B.type === "click" && window.setTimeout(() => {
        p.current && g.current();
      }, 0);
    }
    gt(M, "handleInteractionCapture");
    function O(B) {
      p.current && w.current.set(B.type, !1);
    }
    gt(O, "handleInteractionBubble");
    const C = /* @__PURE__ */ gt((B) => {
      if (B.target && !y.current) {
        let D = function() {
          u.removeEventListener("click", g.current);
          const q = N();
          S(), q || cd(
            d2,
            v,
            J,
            { discrete: !0 }
          );
        };
        if (gt(D, "handleAndDispatchPointerDownOutsideEvent"), !m(B.target)) {
          u.removeEventListener("click", g.current), S(), y.current = !1;
          return;
        }
        const J = { originalEvent: B };
        p.current = !0, f.current = c && B.button === 0, w.current.clear(), !c || B.button !== 0 ? D() : (u.removeEventListener("click", g.current), g.current = D, u.addEventListener("click", g.current, { once: !0 }));
      } else
        u.removeEventListener("click", g.current), S();
      y.current = !1;
    }, "handlePointerDown"), j = [
      "pointerup",
      "mousedown",
      "mouseup",
      "touchstart",
      "touchend",
      "click"
    ];
    for (const B of j)
      u.addEventListener(B, M, !0), u.addEventListener(B, O);
    const L = window.setTimeout(() => {
      u.addEventListener("pointerdown", C);
    }, 0);
    return () => {
      window.clearTimeout(L), u.removeEventListener("pointerdown", C), u.removeEventListener("click", g.current);
      for (const B of j)
        u.removeEventListener(B, M, !0), u.removeEventListener(B, O);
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
gt(qp, "usePointerDownOutside");
function Gp(a, o = globalThis?.document) {
  const u = An(a), c = x.useRef(!1);
  return x.useEffect(() => {
    const f = /* @__PURE__ */ gt((d) => {
      d.target && !c.current && cd(m2, u, { originalEvent: d }, {
        discrete: !1
      });
    }, "handleFocus");
    return o.addEventListener("focusin", f), () => o.removeEventListener("focusin", f);
  }, [o, u]), {
    onFocusCapture: /* @__PURE__ */ gt(() => c.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ gt(() => c.current = !1, "onBlurCapture")
  };
}
gt(Gp, "useFocusOutside");
function qf() {
  const a = new CustomEvent(Yf);
  document.dispatchEvent(a);
}
gt(qf, "dispatchUpdate");
function cd(a, o, u, { discrete: c }) {
  const f = u.originalEvent.target, d = new CustomEvent(a, { bubbles: !1, cancelable: !0, detail: u });
  o && f.addEventListener(a, o, { once: !0 }), c ? _p(f, d) : f.dispatchEvent(d);
}
gt(cd, "handleAndDispatchCustomEvent");
var p2 = Object.defineProperty, ud = (a, o) => p2(a, "name", { value: o, configurable: !0 }), oc = 0, or = null;
function y2(a) {
  return sd(), a.children;
}
ud(y2, "FocusGuards");
function sd() {
  x.useEffect(() => {
    or || (or = { start: Gf(), end: Gf() });
    const { start: a, end: o } = or;
    return document.body.firstElementChild !== a && document.body.insertAdjacentElement("afterbegin", a), document.body.lastElementChild !== o && document.body.insertAdjacentElement("beforeend", o), oc++, () => {
      oc === 1 && (or?.start.remove(), or?.end.remove(), or = null), oc = Math.max(0, oc - 1);
    };
  }, []);
}
ud(sd, "useFocusGuards");
function Gf() {
  const a = document.createElement("span");
  return a.setAttribute("data-radix-focus-guard", ""), a.tabIndex = 0, a.style.outline = "none", a.style.opacity = "0", a.style.position = "fixed", a.style.pointerEvents = "none", a;
}
ud(Gf, "createFocusGuard");
var b2 = Object.defineProperty, rt = (a, o) => b2(a, "name", { value: o, configurable: !0 }), Tf = "focusScope.autoFocusOnMount", Nf = "focusScope.autoFocusOnUnmount", vv = { bubbles: !1, cancelable: !0 }, x2 = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ rt(function(o, u) {
    const {
      loop: c = !1,
      trapped: f = !1,
      branches: d,
      onMountAutoFocus: m,
      onUnmountAutoFocus: v,
      ...y
    } = o, [p, w] = x.useState(null), g = An(m), S = An(v), N = x.useRef(null), M = et(u, w), O = x.useRef(d);
    x.useEffect(() => {
      O.current = d;
    });
    const C = x.useCallback(
      (B) => B ? p?.contains(B) ? !0 : !!O.current?.some((D) => D.contains(B)) : !1,
      [p]
    ), j = x.useRef({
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
        let B = function(Y) {
          if (j.paused || !p) return;
          const V = Y.target;
          C(V) ? N.current = V : Jn(N.current, { select: !0 });
        }, D = function(Y) {
          if (j.paused || !p) return;
          const V = Y.relatedTarget;
          V !== null && (C(V) || Jn(N.current, { select: !0 }));
        }, J = function(Y) {
          if (document.activeElement === document.body)
            for (const le of Y)
              le.removedNodes.length > 0 && Jn(p);
        };
        rt(B, "handleFocusIn"), rt(D, "handleFocusOut"), rt(J, "handleMutations"), document.addEventListener("focusin", B), document.addEventListener("focusout", D);
        const q = new MutationObserver(J);
        return p && q.observe(p, { childList: !0, subtree: !0 }), () => {
          document.removeEventListener("focusin", B), document.removeEventListener("focusout", D), q.disconnect();
        };
      }
    }, [f, p, j.paused, C]), x.useEffect(() => {
      if (p) {
        pv.add(j);
        const B = document.activeElement;
        if (!p.contains(B)) {
          const J = new CustomEvent(Tf, vv);
          p.addEventListener(Tf, g), p.dispatchEvent(J), J.defaultPrevented || (Qp(Ip(fd(p)), { select: !0 }), document.activeElement === B && Jn(p));
        }
        return () => {
          p.removeEventListener(Tf, g);
          const J = p.ownerDocument, q = CustomEvent;
          setTimeout(() => {
            const Y = new q(Nf, vv);
            p.addEventListener(Nf, S), p.dispatchEvent(Y), Y.defaultPrevented || Jn(B ?? J.body, { select: !0 }), p.removeEventListener(Nf, S), pv.remove(j);
          }, 0);
        };
      }
    }, [p, g, S, j]);
    const L = x.useCallback(
      (B) => {
        if (!c && !f || j.paused) return;
        const D = B.key === "Tab" && !B.altKey && !B.ctrlKey && !B.metaKey, J = document.activeElement;
        if (D && J) {
          const q = B.currentTarget, [Y, V] = Zp(q);
          Y && V ? !B.shiftKey && J === V ? (B.preventDefault(), c && Jn(Y, { select: !0 })) : B.shiftKey && J === Y && (B.preventDefault(), c && Jn(V, { select: !0 })) : J === q && B.preventDefault();
        }
      },
      [c, f, j.paused]
    );
    return /* @__PURE__ */ b.jsx(st.div, { tabIndex: -1, ...y, ref: M, onKeyDown: L });
  }, "FocusScope")
), Xp = x.createContext(null);
function w2({ registry: a, children: o }) {
  return a ? /* @__PURE__ */ b.jsx(Xp.Provider, { value: a, children: o }) : o;
}
rt(w2, "FocusScopeBranchProvider");
function S2() {
  const [a, o] = x.useState([]), u = x.useMemo(
    () => ({
      add: /* @__PURE__ */ rt((c) => o((f) => f.includes(c) ? f : [...f, c]), "add"),
      remove: /* @__PURE__ */ rt((c) => o((f) => f.filter((d) => d !== c)), "remove")
    }),
    []
  );
  return { nodes: a, registry: u };
}
rt(S2, "useFocusScopeBranchRegistry");
function E2(a) {
  const o = x.useContext(Xp);
  x.useEffect(() => {
    if (!(!a || !o))
      return o.add(a), () => o.remove(a);
  }, [a, o]);
}
rt(E2, "useFocusScopeBranch");
function Qp(a, { select: o = !1 } = {}) {
  const u = document.activeElement;
  for (const c of a)
    if (Jn(c, { select: o }), document.activeElement !== u) return;
}
rt(Qp, "focusFirst");
function Zp(a) {
  const o = fd(a), u = Xf(o, a), c = Xf(o.reverse(), a);
  return [u, c];
}
rt(Zp, "getTabbableEdges");
function fd(a) {
  const o = [], c = a.ownerDocument.createTreeWalker(a, NodeFilter.SHOW_ELEMENT, {
    acceptNode: /* @__PURE__ */ rt((f) => {
      const d = f.tagName === "INPUT" && f.type === "hidden";
      return f.disabled || f.hidden || d ? NodeFilter.FILTER_SKIP : f.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }, "acceptNode")
  });
  for (; c.nextNode(); )
    o.push(c.currentNode);
  return o;
}
rt(fd, "getTabbableCandidates");
function Xf(a, o) {
  const u = typeof o.checkVisibility == "function" && o.checkVisibility({ checkVisibilityCSS: !0 });
  for (const c of a)
    if (!(u ? !c.checkVisibility({ checkVisibilityCSS: !0 }) : Kp(c, { upTo: o })))
      return c;
}
rt(Xf, "findVisible");
function Kp(a, { upTo: o }) {
  if (getComputedStyle(a).visibility === "hidden") return !0;
  for (; a; ) {
    if (o !== void 0 && a === o) return !1;
    if (getComputedStyle(a).display === "none") return !0;
    a = a.parentElement;
  }
  return !1;
}
rt(Kp, "isHidden");
function Jp(a) {
  return a.tagName === "INPUT" && typeof a.select == "function";
}
rt(Jp, "isSelectableInput");
function Jn(a, { select: o = !1 } = {}) {
  if (a && a.focus) {
    const c = (a.ownerDocument ?? document).activeElement;
    a.focus({ preventScroll: !0 }), a !== c && Jp(a) && o && a.select();
  }
}
rt(Jn, "focus");
var pv = Pp();
function Pp() {
  let a = [];
  return {
    add(o) {
      const u = a[0];
      o !== u && u?.pause(), a = Qf(a, o), a.unshift(o);
    },
    remove(o) {
      a = Qf(a, o), a[0]?.resume();
    }
  };
}
rt(Pp, "createFocusScopesStack");
function Qf(a, o) {
  const u = [...a], c = u.indexOf(o);
  return c !== -1 && u.splice(c, 1), u;
}
rt(Qf, "arrayRemove");
function Ip(a) {
  return a.filter((o) => o.tagName !== "A");
}
rt(Ip, "removeLinks");
var C2 = Object.defineProperty, _2 = (a, o) => C2(a, "name", { value: o, configurable: !0 }), T2 = gr[" useId ".trim().toString()] || (() => {
}), N2 = 0;
function dd(a) {
  const [o, u] = x.useState(T2());
  return it(() => {
    a || u((c) => c ?? String(N2++));
  }, [a]), a || (o ? `radix-${o}` : "");
}
_2(dd, "useId");
const O2 = ["top", "right", "bottom", "left"], jl = Math.min, In = Math.max, wc = Math.round, cc = Math.floor, Fn = (a) => ({
  x: a,
  y: a
}), A2 = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function Fp(a, o, u) {
  return In(a, jl(o, u));
}
function $n(a, o) {
  return typeof a == "function" ? a(o) : a;
}
function Ul(a) {
  return a.split("-")[0];
}
function yr(a) {
  return a.split("-")[1];
}
function md(a) {
  return a === "x" ? "y" : "x";
}
function hd(a) {
  return a === "y" ? "height" : "width";
}
function On(a) {
  const o = a[0];
  return o === "t" || o === "b" ? "y" : "x";
}
function gd(a) {
  return md(On(a));
}
function R2(a, o, u) {
  u === void 0 && (u = !1);
  const c = yr(a), f = gd(a), d = hd(f);
  let m = f === "x" ? c === (u ? "end" : "start") ? "right" : "left" : c === "start" ? "bottom" : "top";
  return o.reference[d] > o.floating[d] && (m = Sc(m)), [m, Sc(m)];
}
function z2(a) {
  const o = Sc(a);
  return [Zf(a), o, Zf(o)];
}
function Zf(a) {
  return a.includes("start") ? a.replace("start", "end") : a.replace("end", "start");
}
const yv = ["left", "right"], bv = ["right", "left"], M2 = ["top", "bottom"], D2 = ["bottom", "top"];
function j2(a, o, u) {
  switch (a) {
    case "top":
    case "bottom":
      return u ? o ? bv : yv : o ? yv : bv;
    case "left":
    case "right":
      return o ? M2 : D2;
    default:
      return [];
  }
}
function U2(a, o, u, c) {
  const f = yr(a);
  let d = j2(Ul(a), u === "start", c);
  return f && (d = d.map((m) => m + "-" + f), o && (d = d.concat(d.map(Zf)))), d;
}
function Sc(a) {
  const o = Ul(a);
  return A2[o] + a.slice(o.length);
}
function H2(a) {
  var o, u, c, f;
  return {
    top: (o = a.top) != null ? o : 0,
    right: (u = a.right) != null ? u : 0,
    bottom: (c = a.bottom) != null ? c : 0,
    left: (f = a.left) != null ? f : 0
  };
}
function $p(a) {
  return typeof a != "number" ? H2(a) : {
    top: a,
    right: a,
    bottom: a,
    left: a
  };
}
function Ec(a) {
  const {
    x: o,
    y: u,
    width: c,
    height: f
  } = a;
  return {
    width: c,
    height: f,
    top: u,
    left: o,
    right: o + c,
    bottom: u + f,
    x: o,
    y: u
  };
}
function xv(a, o, u) {
  let {
    reference: c,
    floating: f
  } = a;
  const d = On(o), m = gd(o), v = hd(m), y = Ul(o), p = d === "y", w = c.x + c.width / 2 - f.width / 2, g = c.y + c.height / 2 - f.height / 2, S = c[v] / 2 - f[v] / 2;
  let N;
  switch (y) {
    case "top":
      N = {
        x: w,
        y: c.y - f.height
      };
      break;
    case "bottom":
      N = {
        x: w,
        y: c.y + c.height
      };
      break;
    case "right":
      N = {
        x: c.x + c.width,
        y: g
      };
      break;
    case "left":
      N = {
        x: c.x - f.width,
        y: g
      };
      break;
    default:
      N = {
        x: c.x,
        y: c.y
      };
  }
  const M = yr(o);
  return M && (N[m] += S * (M === "end" ? 1 : -1) * (u && p ? -1 : 1)), N;
}
async function L2(a, o) {
  var u;
  o === void 0 && (o = {});
  const {
    x: c,
    y: f,
    platform: d,
    rects: m,
    elements: v,
    strategy: y
  } = a, {
    boundary: p = "clippingAncestors",
    rootBoundary: w = "viewport",
    elementContext: g = "floating",
    altBoundary: S = !1,
    padding: N = 0
  } = $n(o, a), M = $p(N), C = v[S ? g === "floating" ? "reference" : "floating" : g], j = Ec(await d.getClippingRect({
    element: (u = await (d.isElement == null ? void 0 : d.isElement(C))) == null || u ? C : C.contextElement || await (d.getDocumentElement == null ? void 0 : d.getDocumentElement(v.floating)),
    boundary: p,
    rootBoundary: w,
    strategy: y
  })), L = g === "floating" ? {
    x: c,
    y: f,
    width: m.floating.width,
    height: m.floating.height
  } : m.reference, B = await (d.getOffsetParent == null ? void 0 : d.getOffsetParent(v.floating)), D = await (d.isElement == null ? void 0 : d.isElement(B)) && await (d.getScale == null ? void 0 : d.getScale(B)) || {
    x: 1,
    y: 1
  }, J = Ec(d.convertOffsetParentRelativeRectToViewportRelativeRect ? await d.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: v,
    rect: L,
    offsetParent: B,
    strategy: y
  }) : L);
  return {
    top: (j.top - J.top + M.top) / D.y,
    bottom: (J.bottom - j.bottom + M.bottom) / D.y,
    left: (j.left - J.left + M.left) / D.x,
    right: (J.right - j.right + M.right) / D.x
  };
}
const B2 = 50, k2 = async (a, o, u) => {
  const {
    placement: c = "bottom",
    strategy: f = "absolute",
    middleware: d = [],
    platform: m
  } = u, v = m.detectOverflow ? m : {
    ...m,
    detectOverflow: L2
  }, y = await (m.isRTL == null ? void 0 : m.isRTL(o));
  let p = await m.getElementRects({
    reference: a,
    floating: o,
    strategy: f
  }), {
    x: w,
    y: g
  } = xv(p, c, y), S = c, N = 0;
  const M = {};
  for (let O = 0; O < d.length; O++) {
    const C = d[O];
    if (!C)
      continue;
    const {
      name: j,
      fn: L
    } = C, {
      x: B,
      y: D,
      data: J,
      reset: q
    } = await L({
      x: w,
      y: g,
      initialPlacement: c,
      placement: S,
      strategy: f,
      middlewareData: M,
      rects: p,
      platform: v,
      elements: {
        reference: a,
        floating: o
      }
    });
    w = B ?? w, g = D ?? g, M[j] = {
      ...M[j],
      ...J
    }, q && N < B2 && (N++, typeof q == "object" && (q.placement && (S = q.placement), q.rects && (p = q.rects === !0 ? await m.getElementRects({
      reference: a,
      floating: o,
      strategy: f
    }) : q.rects), {
      x: w,
      y: g
    } = xv(p, S, y)), O = -1);
  }
  return {
    x: w,
    y: g,
    placement: S,
    strategy: f,
    middlewareData: M
  };
}, V2 = (a) => ({
  name: "arrow",
  options: a,
  async fn(o) {
    const {
      x: u,
      y: c,
      placement: f,
      rects: d,
      platform: m,
      elements: v,
      middlewareData: y
    } = o, {
      element: p,
      padding: w = 0
    } = $n(a, o) || {};
    if (p == null)
      return {};
    const g = $p(w), S = {
      x: u,
      y: c
    }, N = gd(f), M = hd(N), O = await m.getDimensions(p), C = N === "y", j = C ? "top" : "left", L = C ? "bottom" : "right", B = C ? "clientHeight" : "clientWidth", D = d.reference[M] + d.reference[N] - S[N] - d.floating[M], J = S[N] - d.reference[N], q = await (m.getOffsetParent == null ? void 0 : m.getOffsetParent(p));
    let Y = q ? q[B] : 0;
    (!Y || !await (m.isElement == null ? void 0 : m.isElement(q))) && (Y = v.floating[B] || d.floating[M]);
    const V = D / 2 - J / 2, le = Y / 2 - O[M] / 2 - 1, ue = jl(g[j], le), te = jl(g[L], le), ne = Y - O[M] - te, ge = Y / 2 - O[M] / 2 + V, ve = Fp(ue, ge, ne), me = !y.arrow && yr(f) != null && ge !== ve && d.reference[M] / 2 - (ge < ue ? ue : te) - O[M] / 2 < 0, Q = me ? ge < ue ? ge - ue : ge - ne : 0;
    return {
      [N]: S[N] + Q,
      data: {
        [N]: ve,
        centerOffset: ge - ve - Q,
        ...me && {
          alignmentOffset: Q
        }
      },
      reset: me
    };
  }
}), Y2 = function(a) {
  return a === void 0 && (a = {}), {
    name: "flip",
    options: a,
    async fn(o) {
      var u, c;
      const {
        placement: f,
        middlewareData: d,
        rects: m,
        initialPlacement: v,
        platform: y,
        elements: p
      } = o, {
        mainAxis: w = !0,
        crossAxis: g = !0,
        fallbackPlacements: S,
        fallbackStrategy: N = "bestFit",
        fallbackAxisSideDirection: M = "none",
        flipAlignment: O = !0,
        ...C
      } = $n(a, o);
      if ((u = d.arrow) != null && u.alignmentOffset)
        return {};
      const j = Ul(f), L = On(v), B = Ul(v) === v, D = await (y.isRTL == null ? void 0 : y.isRTL(p.floating)), J = S || (B || !O ? [Sc(v)] : z2(v)), q = M !== "none";
      !S && q && J.push(...U2(v, O, M, D));
      const Y = [v, ...J], V = await y.detectOverflow(o, C), le = [];
      let ue = ((c = d.flip) == null ? void 0 : c.overflows) || [];
      if (w && le.push(V[j]), g) {
        const ve = R2(f, m, D);
        le.push(V[ve[0]], V[ve[1]]);
      }
      if (ue = [...ue, {
        placement: f,
        overflows: le
      }], !le.every((ve) => ve <= 0)) {
        var te, ne;
        const ve = (((te = d.flip) == null ? void 0 : te.index) || 0) + 1, me = Y[ve];
        if (me && (!(g === "alignment" ? L !== On(me) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        ue.every((P) => On(P.placement) === L ? P.overflows[0] > 0 : !0)))
          return {
            data: {
              index: ve,
              overflows: ue
            },
            reset: {
              placement: me
            }
          };
        let Q = (ne = ue.filter((F) => F.overflows[0] <= 0).sort((F, P) => F.overflows[1] - P.overflows[1])[0]) == null ? void 0 : ne.placement;
        if (!Q)
          switch (N) {
            case "bestFit": {
              var ge;
              const F = (ge = ue.filter((P) => {
                if (q) {
                  const ie = On(P.placement);
                  return ie === L || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  ie === "y";
                }
                return !0;
              }).map((P) => [P.placement, P.overflows.filter((ie) => ie > 0).reduce((ie, G) => ie + G, 0)]).sort((P, ie) => P[1] - ie[1])[0]) == null ? void 0 : ge[0];
              F && (Q = F);
              break;
            }
            case "initialPlacement":
              Q = v;
              break;
          }
        if (f !== Q)
          return {
            reset: {
              placement: Q
            }
          };
      }
      return {};
    }
  };
};
function wv(a, o) {
  return {
    top: a.top - o.height,
    right: a.right - o.width,
    bottom: a.bottom - o.height,
    left: a.left - o.width
  };
}
function Sv(a) {
  return O2.some((o) => a[o] >= 0);
}
const q2 = function(a) {
  return a === void 0 && (a = {}), {
    name: "hide",
    options: a,
    async fn(o) {
      const {
        rects: u,
        platform: c
      } = o, {
        strategy: f = "referenceHidden",
        ...d
      } = $n(a, o);
      switch (f) {
        case "referenceHidden": {
          const m = await c.detectOverflow(o, {
            ...d,
            elementContext: "reference"
          }), v = wv(m, u.reference);
          return {
            data: {
              referenceHiddenOffsets: v,
              referenceHidden: Sv(v)
            }
          };
        }
        case "escaped": {
          const m = await c.detectOverflow(o, {
            ...d,
            altBoundary: !0
          }), v = wv(m, u.floating);
          return {
            data: {
              escapedOffsets: v,
              escaped: Sv(v)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, Wp = /* @__PURE__ */ new Set(["left", "top"]);
async function G2(a, o) {
  const {
    placement: u,
    platform: c,
    elements: f
  } = a, d = await (c.isRTL == null ? void 0 : c.isRTL(f.floating)), m = Ul(u), v = yr(u), y = On(u) === "y", p = Wp.has(m) ? -1 : 1, w = d && y ? -1 : 1, g = $n(o, a);
  let {
    mainAxis: S,
    crossAxis: N,
    alignmentAxis: M
  } = typeof g == "number" ? {
    mainAxis: g,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: g.mainAxis || 0,
    crossAxis: g.crossAxis || 0,
    alignmentAxis: g.alignmentAxis
  };
  return v && typeof M == "number" && (N = v === "end" ? M * -1 : M), y ? {
    x: N * w,
    y: S * p
  } : {
    x: S * p,
    y: N * w
  };
}
const X2 = function(a) {
  return a === void 0 && (a = 0), {
    name: "offset",
    options: a,
    async fn(o) {
      var u, c;
      const {
        x: f,
        y: d,
        placement: m,
        middlewareData: v
      } = o, y = await G2(o, a);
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
}, Q2 = function(a) {
  return a === void 0 && (a = {}), {
    name: "shift",
    options: a,
    async fn(o) {
      const {
        x: u,
        y: c,
        placement: f,
        platform: d
      } = o, {
        mainAxis: m = !0,
        crossAxis: v = !1,
        limiter: y = {
          fn: (L) => {
            let {
              x: B,
              y: D
            } = L;
            return {
              x: B,
              y: D
            };
          }
        },
        ...p
      } = $n(a, o), w = {
        x: u,
        y: c
      }, g = await d.detectOverflow(o, p), S = On(f), N = md(S);
      let M = w[N], O = w[S];
      const C = (L, B) => Fp(B + g[L === "y" ? "top" : "left"], B, B - g[L === "y" ? "bottom" : "right"]);
      m && (M = C(N, M)), v && (O = C(S, O));
      const j = y.fn({
        ...o,
        [N]: M,
        [S]: O
      });
      return {
        ...j,
        data: {
          x: j.x - u,
          y: j.y - c,
          enabled: {
            [N]: m,
            [S]: v
          }
        }
      };
    }
  };
}, Z2 = function(a) {
  return a === void 0 && (a = {}), {
    options: a,
    fn(o) {
      var u, c;
      const {
        x: f,
        y: d,
        placement: m,
        rects: v,
        middlewareData: y
      } = o, {
        offset: p = 0,
        mainAxis: w = !0,
        crossAxis: g = !0
      } = $n(a, o), S = {
        x: f,
        y: d
      }, N = On(m), M = md(N);
      let O = S[M], C = S[N];
      const j = $n(p, o), L = typeof j == "number" ? {
        mainAxis: j,
        crossAxis: 0
      } : {
        mainAxis: (u = j.mainAxis) != null ? u : 0,
        crossAxis: (c = j.crossAxis) != null ? c : 0
      };
      if (w) {
        const J = M === "y" ? "height" : "width", q = v.reference[M] - v.floating[J] + L.mainAxis, Y = v.reference[M] + v.reference[J] - L.mainAxis;
        O < q ? O = q : O > Y && (O = Y);
      }
      if (g) {
        var B, D;
        const J = M === "y" ? "width" : "height", q = Wp.has(Ul(m)), Y = v.reference[N] - v.floating[J] + (q && ((B = y.offset) == null ? void 0 : B[N]) || 0) + (q ? 0 : L.crossAxis), V = v.reference[N] + v.reference[J] + (q ? 0 : ((D = y.offset) == null ? void 0 : D[N]) || 0) - (q ? L.crossAxis : 0);
        C < Y ? C = Y : C > V && (C = V);
      }
      return {
        [M]: O,
        [N]: C
      };
    }
  };
}, K2 = function(a) {
  return a === void 0 && (a = {}), {
    name: "size",
    options: a,
    async fn(o) {
      const {
        placement: u,
        rects: c,
        platform: f,
        elements: d
      } = o, {
        apply: m = () => {
        },
        ...v
      } = $n(a, o), y = await f.detectOverflow(o, v), p = Ul(u), w = yr(u), g = On(u) === "y", {
        width: S,
        height: N
      } = c.floating;
      let M, O;
      p === "top" || p === "bottom" ? (M = p, O = w === (await (f.isRTL == null ? void 0 : f.isRTL(d.floating)) ? "start" : "end") ? "left" : "right") : (O = p, M = w === "end" ? "top" : "bottom");
      const C = N - y.top - y.bottom, j = S - y.left - y.right, L = jl(N - y[M], C), B = jl(S - y[O], j), D = o.middlewareData.shift, J = !D;
      let q = L, Y = B;
      D != null && D.enabled.x && (Y = j), D != null && D.enabled.y && (q = C), J && !w && (g ? Y = S - 2 * In(y.left, y.right) : q = N - 2 * In(y.top, y.bottom)), await m({
        ...o,
        availableWidth: Y,
        availableHeight: q
      });
      const V = await f.getDimensions(d.floating);
      return S !== V.width || N !== V.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Ac() {
  return typeof window < "u";
}
function br(a) {
  return ey(a) ? (a.nodeName || "").toLowerCase() : "#document";
}
function Ht(a) {
  var o;
  return (a == null || (o = a.ownerDocument) == null ? void 0 : o.defaultView) || window;
}
function tl(a) {
  var o;
  return (o = (ey(a) ? a.ownerDocument : a.document) || window.document) == null ? void 0 : o.documentElement;
}
function ey(a) {
  return Ac() ? a instanceof Node || a instanceof Ht(a).Node : !1;
}
function Rn(a) {
  return Ac() ? a instanceof Element || a instanceof Ht(a).Element : !1;
}
function Ll(a) {
  return Ac() ? a instanceof HTMLElement || a instanceof Ht(a).HTMLElement : !1;
}
function Ev(a) {
  return !Ac() || typeof ShadowRoot > "u" ? !1 : a instanceof ShadowRoot || a instanceof Ht(a).ShadowRoot;
}
function Rc(a) {
  const {
    overflow: o,
    overflowX: u,
    overflowY: c,
    display: f
  } = zn(a);
  return /auto|scroll|overlay|hidden|clip/.test(o + c + u) && f !== "inline" && f !== "contents";
}
function J2(a) {
  return /^(table|td|th)$/.test(br(a));
}
function zc(a) {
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
const P2 = /transform|translate|scale|rotate|perspective|filter/, I2 = /paint|layout|strict|content/, ua = (a) => !!a && a !== "none";
let Of;
function vd(a) {
  const o = Rn(a) ? zn(a) : a;
  return ua(o.transform) || ua(o.translate) || ua(o.scale) || ua(o.rotate) || ua(o.perspective) || !pd() && (ua(o.backdropFilter) || ua(o.filter)) || P2.test(o.willChange || "") || I2.test(o.contain || "");
}
function F2(a) {
  let o = fa(a);
  for (; Ll(o) && !bi(o); ) {
    if (vd(o))
      return o;
    if (zc(o))
      return null;
    o = fa(o);
  }
  return null;
}
function pd() {
  return Of == null && (Of = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Of;
}
function bi(a) {
  return /^(html|body|#document)$/.test(br(a));
}
function zn(a) {
  return Ht(a).getComputedStyle(a);
}
function Mc(a) {
  return Rn(a) ? {
    scrollLeft: a.scrollLeft,
    scrollTop: a.scrollTop
  } : {
    scrollLeft: a.scrollX,
    scrollTop: a.scrollY
  };
}
function fa(a) {
  if (br(a) === "html")
    return a;
  const o = (
    // Step into the shadow DOM of the parent of a slotted node.
    a.assignedSlot || // DOM Element detected.
    a.parentNode || // ShadowRoot detected.
    Ev(a) && a.host || // Fallback.
    tl(a)
  );
  return Ev(o) ? o.host : o;
}
function ty(a) {
  const o = fa(a);
  return bi(o) ? (a.ownerDocument || a).body : Ll(o) && Rc(o) ? o : ty(o);
}
function xi(a, o, u) {
  var c;
  o === void 0 && (o = []), u === void 0 && (u = !0);
  const f = ty(a), d = f === ((c = a.ownerDocument) == null ? void 0 : c.body), m = Ht(f);
  if (d) {
    const v = Kf(m);
    return o.concat(m, m.visualViewport || [], Rc(f) ? f : [], v && u ? xi(v) : []);
  } else
    return o.concat(f, xi(f, [], u));
}
function Kf(a) {
  return a.parent && Object.getPrototypeOf(a.parent) ? a.frameElement : null;
}
function ny(a) {
  const o = zn(a);
  let u = parseFloat(o.width) || 0, c = parseFloat(o.height) || 0;
  const f = Ll(a), d = f ? a.offsetWidth : u, m = f ? a.offsetHeight : c, v = wc(u) !== d || wc(c) !== m;
  return v && (u = d, c = m), {
    width: u,
    height: c,
    $: v
  };
}
function yd(a) {
  return Rn(a) ? a : a.contextElement;
}
function dr(a) {
  const o = yd(a);
  if (!Ll(o))
    return Fn(1);
  const u = o.getBoundingClientRect(), {
    width: c,
    height: f,
    $: d
  } = ny(o);
  let m = (d ? wc(u.width) : u.width) / c, v = (d ? wc(u.height) : u.height) / f;
  return (!m || !Number.isFinite(m)) && (m = 1), (!v || !Number.isFinite(v)) && (v = 1), {
    x: m,
    y: v
  };
}
const $2 = /* @__PURE__ */ Fn(0);
function ly(a) {
  const o = Ht(a);
  return !pd() || !o.visualViewport ? $2 : {
    x: o.visualViewport.offsetLeft,
    y: o.visualViewport.offsetTop
  };
}
function W2(a, o, u) {
  return o === void 0 && (o = !1), !!u && o && u === Ht(a);
}
function da(a, o, u, c) {
  o === void 0 && (o = !1), u === void 0 && (u = !1);
  const f = a.getBoundingClientRect(), d = yd(a);
  let m = Fn(1);
  o && (c ? Rn(c) && (m = dr(c)) : m = dr(a));
  const v = W2(d, u, c) ? ly(d) : Fn(0);
  let y = (f.left + v.x) / m.x, p = (f.top + v.y) / m.y, w = f.width / m.x, g = f.height / m.y;
  if (d && c) {
    const S = Ht(d), N = Rn(c) ? Ht(c) : c;
    let M = S, O = Kf(M);
    for (; O && N !== M; ) {
      const C = dr(O), j = O.getBoundingClientRect(), L = zn(O), B = j.left + (O.clientLeft + parseFloat(L.paddingLeft)) * C.x, D = j.top + (O.clientTop + parseFloat(L.paddingTop)) * C.y;
      y *= C.x, p *= C.y, w *= C.x, g *= C.y, y += B, p += D, M = Ht(O), O = Kf(M);
    }
  }
  return Ec({
    width: w,
    height: g,
    x: y,
    y: p
  });
}
function Dc(a, o) {
  const u = Mc(a).scrollLeft;
  return o ? o.left + u : da(tl(a)).left + u;
}
function ay(a, o) {
  const u = a.getBoundingClientRect(), c = u.left + o.scrollLeft - Dc(a, u), f = u.top + o.scrollTop;
  return {
    x: c,
    y: f
  };
}
function eE(a) {
  let {
    elements: o,
    rect: u,
    offsetParent: c,
    strategy: f
  } = a;
  const d = f === "fixed", m = tl(c), v = o ? zc(o.floating) : !1;
  if (c === m || v && d)
    return u;
  let y = {
    scrollLeft: 0,
    scrollTop: 0
  }, p = Fn(1);
  const w = Fn(0), g = Ll(c);
  if ((g || !d) && ((br(c) !== "body" || Rc(m)) && (y = Mc(c)), g)) {
    const N = da(c);
    p = dr(c), w.x = N.x + c.clientLeft, w.y = N.y + c.clientTop;
  }
  const S = m && !g && !d ? ay(m, y) : Fn(0);
  return {
    width: u.width * p.x,
    height: u.height * p.y,
    x: u.x * p.x - y.scrollLeft * p.x + w.x + S.x,
    y: u.y * p.y - y.scrollTop * p.y + w.y + S.y
  };
}
function tE(a) {
  return a.getClientRects ? Array.from(a.getClientRects()) : [];
}
function nE(a) {
  const o = Mc(a), u = a.ownerDocument.body, c = In(a.scrollWidth, a.clientWidth, u.scrollWidth, u.clientWidth), f = In(a.scrollHeight, a.clientHeight, u.scrollHeight, u.clientHeight);
  let d = -o.scrollLeft + Dc(a);
  const m = -o.scrollTop;
  return zn(u).direction === "rtl" && (d += In(a.clientWidth, u.clientWidth) - c), {
    width: c,
    height: f,
    x: d,
    y: m
  };
}
const lE = 25;
function aE(a, o, u) {
  u === void 0 && (u = "viewport");
  const c = u === "layoutViewport", f = Ht(a), d = tl(a), m = f.visualViewport;
  let v = d.clientWidth, y = d.clientHeight, p = 0, w = 0;
  if (m) {
    const S = !pd() || o === "fixed";
    c ? S || (p = -m.offsetLeft, w = -m.offsetTop) : (v = m.width, y = m.height, S && (p = m.offsetLeft, w = m.offsetTop));
  }
  if (Dc(d) <= 0) {
    const S = d.ownerDocument, N = S.body, M = getComputedStyle(N), O = S.compatMode === "CSS1Compat" && parseFloat(M.marginLeft) + parseFloat(M.marginRight) || 0, C = Math.abs(d.clientWidth - N.clientWidth - O), j = getComputedStyle(d).scrollbarGutter === "stable both-edges" ? C / 2 : C;
    j <= lE && (v -= j);
  }
  return {
    width: v,
    height: y,
    x: p,
    y: w
  };
}
function rE(a, o) {
  const u = da(a, !0, o === "fixed"), c = u.top + a.clientTop, f = u.left + a.clientLeft, d = dr(a), m = a.clientWidth * d.x, v = a.clientHeight * d.y, y = f * d.x, p = c * d.y;
  return {
    width: m,
    height: v,
    x: y,
    y: p
  };
}
function Cv(a, o, u) {
  let c;
  if (o === "viewport" || o === "layoutViewport")
    c = aE(a, u, o);
  else if (o === "document")
    c = nE(tl(a));
  else if (Rn(o))
    c = rE(o, u);
  else {
    const f = ly(a);
    c = {
      x: o.x - f.x,
      y: o.y - f.y,
      width: o.width,
      height: o.height
    };
  }
  return Ec(c);
}
function iE(a, o) {
  const u = o.get(a);
  if (u)
    return u;
  let c = xi(a, [], !1).filter((v) => Rn(v) && br(v) !== "body"), f = null;
  const d = zn(a).position === "fixed";
  let m = d ? fa(a) : a;
  for (; Rn(m) && !bi(m); ) {
    const v = zn(m), y = vd(m), p = f ? f.position : d ? "fixed" : "";
    !y && (p === "fixed" || p === "absolute" && v.position === "static") ? c = c.filter((g) => g !== m) : f = v, m = fa(m);
  }
  return o.set(a, c), c;
}
function oE(a) {
  let {
    element: o,
    boundary: u,
    rootBoundary: c,
    strategy: f
  } = a;
  const m = [...u === "clippingAncestors" ? zc(o) ? [] : iE(o, this._c) : [].concat(u), c], v = Cv(o, m[0], f);
  let y = v.top, p = v.right, w = v.bottom, g = v.left;
  for (let S = 1; S < m.length; S++) {
    const N = Cv(o, m[S], f);
    y = In(N.top, y), p = jl(N.right, p), w = jl(N.bottom, w), g = In(N.left, g);
  }
  return {
    width: p - g,
    height: w - y,
    x: g,
    y
  };
}
function cE(a) {
  const {
    width: o,
    height: u
  } = ny(a);
  return {
    width: o,
    height: u
  };
}
function uE(a, o, u) {
  const c = Ll(o), f = tl(o), d = u === "fixed", m = da(a, !0, d, o);
  let v = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const y = Fn(0);
  if ((c || !d) && ((br(o) !== "body" || Rc(f)) && (v = Mc(o)), c)) {
    const S = da(o, !0, d, o);
    y.x = S.x + o.clientLeft, y.y = S.y + o.clientTop;
  }
  !c && f && (y.x = Dc(f));
  const p = f && !c && !d ? ay(f, v) : Fn(0), w = m.left + v.scrollLeft - y.x - p.x, g = m.top + v.scrollTop - y.y - p.y;
  return {
    x: w,
    y: g,
    width: m.width,
    height: m.height
  };
}
function Af(a) {
  return zn(a).position === "static";
}
function _v(a, o) {
  if (!Ll(a) || zn(a).position === "fixed")
    return null;
  if (o)
    return o(a);
  let u = a.offsetParent;
  return tl(a) === u && (u = u.ownerDocument.body), u;
}
function ry(a, o) {
  const u = Ht(a);
  if (zc(a))
    return u;
  if (!Ll(a)) {
    let f = fa(a);
    for (; f && !bi(f); ) {
      if (Rn(f) && !Af(f))
        return f;
      f = fa(f);
    }
    return u;
  }
  let c = _v(a, o);
  for (; c && J2(c) && Af(c); )
    c = _v(c, o);
  return c && bi(c) && Af(c) && !vd(c) ? u : c || F2(a) || u;
}
const sE = async function(a) {
  const o = this.getOffsetParent || ry, u = this.getDimensions, c = await u(a.floating);
  return {
    reference: uE(a.reference, await o(a.floating), a.strategy),
    floating: {
      x: 0,
      y: 0,
      width: c.width,
      height: c.height
    }
  };
};
function fE(a) {
  return zn(a).direction === "rtl";
}
const dE = {
  convertOffsetParentRelativeRectToViewportRelativeRect: eE,
  getDocumentElement: tl,
  getClippingRect: oE,
  getOffsetParent: ry,
  getElementRects: sE,
  getClientRects: tE,
  getDimensions: cE,
  getScale: dr,
  isElement: Rn,
  isRTL: fE
};
function iy(a, o) {
  return a.x === o.x && a.y === o.y && a.width === o.width && a.height === o.height;
}
function mE(a, o, u) {
  let c = null, f;
  const d = tl(a);
  function m() {
    var w;
    clearTimeout(f), (w = c) == null || w.disconnect(), c = null;
  }
  function v(w, g) {
    w === void 0 && (w = !1), g === void 0 && (g = 1), m();
    const S = a.getBoundingClientRect(), {
      left: N,
      top: M,
      width: O,
      height: C
    } = S;
    if (w || o(), !O || !C)
      return;
    const j = cc(M), L = cc(d.clientWidth - (N + O)), B = cc(d.clientHeight - (M + C)), D = cc(N), q = {
      rootMargin: -j + "px " + -L + "px " + -B + "px " + -D + "px",
      threshold: In(0, jl(1, g)) || 1
    };
    let Y = !0;
    function V(le) {
      const ue = le[0].intersectionRatio;
      if (!iy(S, a.getBoundingClientRect()))
        return v();
      if (ue !== g) {
        if (!Y)
          return v();
        ue ? v(!1, ue) : f = setTimeout(() => {
          v(!1, 1e-7);
        }, 1e3);
      }
      Y = !1;
    }
    try {
      c = new IntersectionObserver(V, {
        ...q,
        // Handle <iframe>s
        root: d.ownerDocument
      });
    } catch {
      c = new IntersectionObserver(V, q);
    }
    c.observe(a);
  }
  const y = Ht(a), p = () => v(u);
  return y.addEventListener("resize", p), v(!0), () => {
    y.removeEventListener("resize", p), m();
  };
}
function hE(a, o, u, c) {
  c === void 0 && (c = {});
  const {
    ancestorScroll: f = !0,
    ancestorResize: d = !0,
    elementResize: m = typeof ResizeObserver == "function",
    layoutShift: v = typeof IntersectionObserver == "function",
    animationFrame: y = !1
  } = c, p = yd(a), w = f || d ? [...p ? xi(p) : [], ...o ? xi(o) : []] : [];
  w.forEach((j) => {
    f && j.addEventListener("scroll", u), d && j.addEventListener("resize", u);
  });
  const g = p && v ? mE(p, u, d) : null;
  let S = -1, N = null;
  m && (N = new ResizeObserver((j) => {
    let [L] = j;
    L && L.target === p && N && o && (N.unobserve(o), cancelAnimationFrame(S), S = requestAnimationFrame(() => {
      var B;
      (B = N) == null || B.observe(o);
    })), u();
  }), p && !y && N.observe(p), o && N.observe(o));
  let M, O = y ? da(a) : null;
  y && C();
  function C() {
    const j = da(a);
    O && !iy(O, j) && u(), O = j, M = requestAnimationFrame(C);
  }
  return u(), () => {
    var j;
    w.forEach((L) => {
      f && L.removeEventListener("scroll", u), d && L.removeEventListener("resize", u);
    }), g?.(), (j = N) == null || j.disconnect(), N = null, y && cancelAnimationFrame(M);
  };
}
const gE = X2, vE = Q2, pE = Y2, yE = K2, bE = q2, Tv = V2, xE = Z2, wE = (a, o, u) => {
  const c = /* @__PURE__ */ new Map(), f = u ?? {}, d = {
    ...dE,
    ...f.platform,
    _c: c
  };
  return k2(a, o, {
    ...f,
    platform: d
  });
};
var SE = typeof document < "u", EE = function() {
}, vc = SE ? x.useLayoutEffect : EE;
function Cc(a, o) {
  if (a === o)
    return !0;
  if (typeof a != typeof o)
    return !1;
  if (typeof a == "function" && a.toString() === o.toString())
    return !0;
  let u, c, f;
  if (a && o && typeof a == "object") {
    if (Array.isArray(a)) {
      if (u = a.length, u !== o.length) return !1;
      for (c = u; c-- !== 0; )
        if (!Cc(a[c], o[c]))
          return !1;
      return !0;
    }
    if (f = Object.keys(a), u = f.length, u !== Object.keys(o).length)
      return !1;
    for (c = u; c-- !== 0; )
      if (!{}.hasOwnProperty.call(o, f[c]))
        return !1;
    for (c = u; c-- !== 0; ) {
      const d = f[c];
      if (!(d === "_owner" && a.$$typeof) && !Cc(a[d], o[d]))
        return !1;
    }
    return !0;
  }
  return a !== a && o !== o;
}
function oy(a) {
  return typeof window > "u" ? 1 : (a.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Nv(a, o) {
  const u = oy(a);
  return Math.round(o * u) / u;
}
function Rf(a) {
  const o = x.useRef(a);
  return vc(() => {
    o.current = a;
  }), o;
}
function CE(a) {
  a === void 0 && (a = {});
  const {
    placement: o = "bottom",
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
  } = a, [w, g] = x.useState({
    x: 0,
    y: 0,
    strategy: u,
    placement: o,
    middlewareData: {},
    isPositioned: !1
  }), [S, N] = x.useState(c);
  Cc(S, c) || N(c);
  const [M, O] = x.useState(null), [C, j] = x.useState(null), L = x.useCallback((P) => {
    P !== q.current && (q.current = P, O(P));
  }, []), B = x.useCallback((P) => {
    P !== Y.current && (Y.current = P, j(P));
  }, []), D = d || M, J = m || C, q = x.useRef(null), Y = x.useRef(null), V = x.useRef(w), le = y != null, ue = Rf(y), te = Rf(f), ne = Rf(p), ge = x.useCallback(() => {
    if (!q.current || !Y.current)
      return;
    const P = {
      placement: o,
      strategy: u,
      middleware: S
    };
    te.current && (P.platform = te.current), wE(q.current, Y.current, P).then((ie) => {
      const G = {
        ...ie,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: ne.current !== !1
      };
      ve.current && !Cc(V.current, G) && (V.current = G, Ci.flushSync(() => {
        g(G);
      }));
    });
  }, [S, o, u, te, ne]);
  vc(() => {
    p === !1 && V.current.isPositioned && (V.current.isPositioned = !1, g((P) => ({
      ...P,
      isPositioned: !1
    })));
  }, [p]);
  const ve = x.useRef(!1);
  vc(() => (ve.current = !0, () => {
    ve.current = !1;
  }), []), vc(() => {
    if (D && (q.current = D), J && (Y.current = J), D && J) {
      if (ue.current)
        return ue.current(D, J, ge);
      ge();
    }
  }, [D, J, ge, ue, le]);
  const me = x.useMemo(() => ({
    reference: q,
    floating: Y,
    setReference: L,
    setFloating: B
  }), [L, B]), Q = x.useMemo(() => ({
    reference: D,
    floating: J
  }), [D, J]), F = x.useMemo(() => {
    const P = {
      position: u,
      left: 0,
      top: 0
    };
    if (!Q.floating)
      return P;
    const ie = Nv(Q.floating, w.x), G = Nv(Q.floating, w.y);
    return v ? {
      ...P,
      transform: "translate(" + ie + "px, " + G + "px)",
      ...oy(Q.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: u,
      left: ie,
      top: G
    };
  }, [u, v, Q.floating, w.x, w.y]);
  return x.useMemo(() => ({
    ...w,
    update: ge,
    refs: me,
    elements: Q,
    floatingStyles: F
  }), [w, ge, me, Q, F]);
}
const _E = (a) => {
  function o(u) {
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
      return c && o(c) ? c.current != null ? Tv({
        element: c.current,
        padding: f
      }).fn(u) : {} : c ? Tv({
        element: c,
        padding: f
      }).fn(u) : {};
    }
  };
}, TE = (a, o) => {
  const u = gE(a);
  return {
    name: u.name,
    fn: u.fn,
    options: [a, o]
  };
}, NE = (a, o) => {
  const u = vE(a);
  return {
    name: u.name,
    fn: u.fn,
    options: [a, o]
  };
}, OE = (a, o) => ({
  fn: xE(a).fn,
  options: [a, o]
}), AE = (a, o) => {
  const u = pE(a);
  return {
    name: u.name,
    fn: u.fn,
    options: [a, o]
  };
}, RE = (a, o) => {
  const u = yE(a);
  return {
    name: u.name,
    fn: u.fn,
    options: [a, o]
  };
}, zE = (a, o) => {
  const u = bE(a);
  return {
    name: u.name,
    fn: u.fn,
    options: [a, o]
  };
}, ME = (a, o) => {
  const u = _E(a);
  return {
    name: u.name,
    fn: u.fn,
    options: [a, o]
  };
};
var DE = Object.defineProperty, jE = (a, o) => DE(a, "name", { value: o, configurable: !0 });
function cy(a) {
  const [o, u] = x.useState(void 0);
  return it(() => {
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
            const p = m.borderBoxSize, w = Array.isArray(p) ? p[0] : p;
            v = w.inlineSize, y = w.blockSize;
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
  }, [a]), o;
}
jE(cy, "useSize");
var UE = Object.defineProperty, Dl = (a, o) => UE(a, "name", { value: o, configurable: !0 }), Ov = {
  Partial: "partial"
}, Av = {
  Optimized: "optimized",
  Always: "always"
}, uy = "Popper", [sy, fy] = /* @__PURE__ */ vr(uy), [HE, dy] = sy(uy), LE = /* @__PURE__ */ Dl((a) => {
  const { __scopePopper: o, children: u } = a, [c, f] = x.useState(null), [d, m] = x.useState(void 0);
  return /* @__PURE__ */ b.jsx(
    HE,
    {
      scope: o,
      anchor: c,
      onAnchorChange: f,
      placementState: d,
      setPlacementState: m,
      children: u
    }
  );
}, "Popper"), BE = "PopperAnchor", kE = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Dl(function(o, u) {
    const { __scopePopper: c, virtualRef: f, ...d } = o, m = dy(BE, c), v = x.useRef(null), y = m.onAnchorChange, p = x.useCallback(
      (O) => {
        v.current = O, O && y(O);
      },
      [y]
    ), w = et(u, p), g = x.useRef(null);
    x.useEffect(() => {
      if (!f)
        return;
      const O = g.current;
      g.current = f.current, O !== g.current && y(g.current);
    });
    const S = m.placementState && jc(m.placementState), N = S?.[0], M = S?.[1];
    return f ? null : /* @__PURE__ */ b.jsx(
      st.div,
      {
        "data-radix-popper-side": N,
        "data-radix-popper-align": M,
        ...d,
        ref: w
      }
    );
  }, "PopperAnchor")
), my = "PopperContent", [VE, T5] = sy(my), YE = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Dl(function(o, u) {
    const {
      __scopePopper: c,
      side: f = "bottom",
      sideOffset: d = 0,
      align: m = "center",
      alignOffset: v = 0,
      arrowPadding: y = 0,
      avoidCollisions: p = !0,
      collisionBoundary: w = [],
      collisionPadding: g = 0,
      sticky: S = Ov.Partial,
      hideWhenDetached: N = !1,
      updatePositionStrategy: M = Av.Optimized,
      onPlaced: O,
      ...C
    } = o, j = dy(my, c), [L, B] = x.useState(null), D = et(u, B), [J, q] = x.useState(null), Y = cy(J), V = Y?.width ?? 0, le = Y?.height ?? 0, ue = f + (m !== "center" ? "-" + m : ""), te = typeof g == "number" ? g : { top: 0, right: 0, bottom: 0, left: 0, ...g }, ne = Array.isArray(w) ? w : [w], ge = ne.length > 0, ve = {
      padding: te,
      boundary: ne.filter(hy),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: ge
    }, { refs: me, floatingStyles: Q, placement: F, isPositioned: P, middlewareData: ie } = CE({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: ue,
      whileElementsMounted: /* @__PURE__ */ Dl((...de) => hE(...de, {
        animationFrame: M === Av.Always
      }), "whileElementsMounted"),
      elements: {
        reference: j.anchor
      },
      middleware: [
        TE({ mainAxis: d + le, alignmentAxis: v }),
        p && NE({
          mainAxis: !0,
          crossAxis: !1,
          // Spread rather than passing `limiter: undefined`, which
          // `exactOptionalPropertyTypes` rejects for Floating UI's optional option.
          ...S === Ov.Partial ? { limiter: OE() } : {},
          ...ve
        }),
        p && AE({ ...ve }),
        RE({
          ...ve,
          apply: /* @__PURE__ */ Dl(({ elements: de, rects: W, availableWidth: $, availableHeight: re }) => {
            const { width: ye, height: Oe } = W.reference, Ue = de.floating.style;
            Ue.setProperty("--radix-popper-available-width", `${$}px`), Ue.setProperty("--radix-popper-available-height", `${re}px`), Ue.setProperty("--radix-popper-anchor-width", `${ye}px`), Ue.setProperty("--radix-popper-anchor-height", `${Oe}px`);
          }, "apply")
        }),
        J && ME({ element: J, padding: y }),
        qE({ arrowWidth: V, arrowHeight: le }),
        N && // `hide` detects whether the anchor (reference) is clipped, so when
        // no explicit `collisionBoundary` is set we omit `boundary` entirely
        // and fall back to Floating UI's default clipping ancestors (e.g. a
        // scrollable menu). This lets an occluded submenu hide once its anchor
        // scrolls out of view (#3237). The collision/size middlewares
        // deliberately keep the viewport-based default to avoid clamping
        // content rendered inside transformed or overflow-clipping portal
        // containers. The key is omitted rather than set to `undefined`
        // because `exactOptionalPropertyTypes` rejects the explicit value.
        zE(
          ge ? { strategy: "referenceHidden", ...ve } : {
            strategy: "referenceHidden",
            padding: ve.padding,
            altBoundary: ve.altBoundary
          }
        )
      ]
    }), G = j.setPlacementState;
    it(() => (G(F), () => {
      G(void 0);
    }), [F, G]);
    const [we, De] = jc(F), Ze = An(O);
    it(() => {
      P && Ze?.();
    }, [P, Ze]);
    const T = ie.arrow?.x, X = ie.arrow?.y, I = ie.arrow?.centerOffset !== 0, [ae, be] = x.useState();
    return it(() => {
      L && be(window.getComputedStyle(L).zIndex);
    }, [L]), /* @__PURE__ */ b.jsx(
      "div",
      {
        ref: me.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...Q,
          transform: P ? Q.transform : "translate(0, -200%)",
          // keep off the page when measuring
          minWidth: "max-content",
          zIndex: ae,
          "--radix-popper-transform-origin": [
            ie.transformOrigin?.x,
            ie.transformOrigin?.y
          ].join(" "),
          // hide the content if using the hide middleware and should be hidden
          // set visibility to hidden and disable pointer events so the UI behaves
          // as if the PopperContent isn't there at all
          ...ie.hide?.referenceHidden && {
            visibility: "hidden",
            pointerEvents: "none"
          }
        },
        dir: o.dir,
        children: /* @__PURE__ */ b.jsx(
          VE,
          {
            scope: c,
            placedSide: we,
            placedAlign: De,
            onArrowChange: q,
            arrowX: T,
            arrowY: X,
            shouldHideArrow: I,
            children: /* @__PURE__ */ b.jsx(
              st.div,
              {
                "data-side": we,
                "data-align": De,
                ...C,
                ref: D,
                style: {
                  ...C.style,
                  // if the PopperContent hasn't been placed yet (not all
                  // measurements done) we prevent animations so that users'
                  // animations don't kick in too early from the wrong sides.
                  animation: P ? C.style?.animation : "none"
                }
              }
            )
          }
        )
      }
    );
  }, "PopperContent")
);
function hy(a) {
  return a !== null;
}
Dl(hy, "isNotNull");
var qE = /* @__PURE__ */ Dl((a) => ({
  name: "transformOrigin",
  options: a,
  fn(o) {
    const { placement: u, rects: c, middlewareData: f } = o, m = f.arrow?.centerOffset !== 0, v = m ? 0 : a.arrowWidth, y = m ? 0 : a.arrowHeight, [p, w] = jc(u), g = { start: "0%", center: "50%", end: "100%" }[w], S = (f.arrow?.x ?? 0) + v / 2, N = (f.arrow?.y ?? 0) + y / 2;
    let M = "", O = "";
    return p === "bottom" ? (M = m ? g : `${S}px`, O = `${-y}px`) : p === "top" ? (M = m ? g : `${S}px`, O = `${c.floating.height + y}px`) : p === "right" ? (M = `${-y}px`, O = m ? g : `${N}px`) : p === "left" && (M = `${c.floating.width + y}px`, O = m ? g : `${N}px`), { data: { x: M, y: O } };
  }
}), "transformOrigin");
function jc(a) {
  const [o, u = "center"] = a.split("-");
  return [o, u];
}
Dl(jc, "getSideAndAlignFromPlacement");
var GE = Object.defineProperty, XE = (a, o) => GE(a, "name", { value: o, configurable: !0 }), QE = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ XE(function(o, u) {
    const { container: c, ...f } = o, [d, m] = x.useState(!1);
    it(() => m(!0), []);
    const v = c || d && globalThis?.document?.body;
    return v ? Ci.createPortal(/* @__PURE__ */ b.jsx(st.div, { ...f, ref: u }), v) : null;
  }, "Portal")
), ZE = Object.defineProperty, Wn = (a, o) => ZE(a, "name", { value: o, configurable: !0 });
function gy(a, o) {
  return x.useReducer((u, c) => o[u][c] ?? u, a);
}
Wn(gy, "useStateMachine");
var KE = /* @__PURE__ */ Wn((a) => {
  const { present: o, children: u } = a, c = vy(o), f = typeof u == "function" ? u({ present: c.isPresent }) : x.Children.only(u), d = py(c.ref, yy(f));
  return typeof u == "function" || c.isPresent ? x.cloneElement(f, { ref: d }) : null;
}, "Presence");
function vy(a) {
  const [o, u] = x.useState(), c = x.useRef(null), f = x.useRef(a), d = x.useRef("none"), m = x.useRef(void 0), v = a ? "mounted" : "unmounted", [y, p] = gy(v, {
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
    y === "mounted" ? (d.current = m.current ?? fr(c.current), m.current = void 0) : d.current = "none";
  }, [y]), it(() => {
    const w = c.current, g = f.current;
    if (g !== a) {
      const N = d.current, M = fr(w);
      a ? (m.current = M, p("MOUNT")) : M === "none" || w?.display === "none" ? p("UNMOUNT") : p(g && N !== M ? "ANIMATION_OUT" : "UNMOUNT"), f.current = a;
    }
  }, [a, p]), it(() => {
    if (o) {
      let w;
      const g = o.ownerDocument.defaultView ?? window, S = /* @__PURE__ */ Wn((M) => {
        const C = fr(c.current).includes(CSS.escape(M.animationName));
        if (M.target === o && C && (p("ANIMATION_END"), !f.current)) {
          const j = o.style.animationFillMode;
          o.style.animationFillMode = "forwards", w = g.setTimeout(() => {
            o.style.animationFillMode === "forwards" && (o.style.animationFillMode = j);
          });
        }
      }, "handleAnimationEnd"), N = /* @__PURE__ */ Wn((M) => {
        M.target === o && (d.current = fr(c.current));
      }, "handleAnimationStart");
      return o.addEventListener("animationstart", N), o.addEventListener("animationcancel", S), o.addEventListener("animationend", S), () => {
        g.clearTimeout(w), o.removeEventListener("animationstart", N), o.removeEventListener("animationcancel", S), o.removeEventListener("animationend", S);
      };
    } else
      p("ANIMATION_END");
  }, [o, p]), {
    isPresent: ["mounted", "unmountSuspended"].includes(y),
    ref: x.useCallback((w) => {
      if (w) {
        const g = getComputedStyle(w);
        c.current = g, m.current = fr(g);
      } else
        c.current = null;
      u(w);
    }, [])
  };
}
Wn(vy, "usePresence");
function Jf(a, o) {
  if (typeof a == "function")
    return a(o);
  a != null && (a.current = o);
}
Wn(Jf, "setRef");
function py(...a) {
  const o = x.useRef(a);
  return o.current = a, x.useCallback((u) => {
    const c = o.current;
    let f = !1;
    const d = c.map((m) => {
      const v = Jf(m, u);
      return !f && typeof v == "function" && (f = !0), v;
    });
    if (f)
      return () => {
        for (let m = 0; m < d.length; m++) {
          const v = d[m];
          typeof v == "function" ? v() : Jf(c[m], null);
        }
      };
  }, []);
}
Wn(py, "useStableComposedRefs");
function fr(a) {
  return a?.animationName || "none";
}
Wn(fr, "getAnimationName");
function yy(a) {
  let o = Object.getOwnPropertyDescriptor(a.props, "ref")?.get, u = o && "isReactWarning" in o && o.isReactWarning;
  return u ? a.ref : (o = Object.getOwnPropertyDescriptor(a, "ref")?.get, u = o && "isReactWarning" in o && o.isReactWarning, u ? a.props.ref : a.props.ref || a.ref);
}
Wn(yy, "getElementRef");
var JE = Object.defineProperty, PE = (a, o) => JE(a, "name", { value: o, configurable: !0 }), Rv = gr[" useEffectEvent ".trim().toString()], zv = gr[" useInsertionEffect ".trim().toString()];
function by(a) {
  if (typeof Rv == "function")
    return Rv(a);
  const o = x.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof zv == "function" ? zv(() => {
    o.current = a;
  }) : it(() => {
    o.current = a;
  }), x.useMemo(() => ((...u) => o.current?.(...u)), []);
}
PE(by, "useEffectEvent");
var IE = Object.defineProperty, _i = (a, o) => IE(a, "name", { value: o, configurable: !0 }), FE = gr[" useInsertionEffect ".trim().toString()] || it;
function Pf({
  prop: a,
  defaultProp: o,
  onChange: u = /* @__PURE__ */ _i(() => {
  }, "onChange"),
  caller: c
}) {
  const [f, d, m] = xy({
    defaultProp: o,
    onChange: u
  }), v = a !== void 0, y = v ? a : f, p = x.useCallback(
    (w) => {
      if (v) {
        const g = wy(w) ? w(a) : w;
        g !== a && m.current?.(g);
      } else
        d(w);
    },
    [v, a, d, m]
  );
  return [y, p];
}
_i(Pf, "useControllableState");
function xy({
  defaultProp: a,
  onChange: o
}) {
  const [u, c] = x.useState(a), f = x.useRef(u), d = x.useRef(o);
  return FE(() => {
    d.current = o;
  }, [o]), x.useEffect(() => {
    f.current !== u && (d.current?.(u), f.current = u);
  }, [u, f]), [u, c, d];
}
_i(xy, "useUncontrolledState");
function wy(a) {
  return typeof a == "function";
}
_i(wy, "isFunction");
var Mv = Symbol("RADIX:SYNC_STATE");
function $E(a, o, u, c) {
  const { prop: f, defaultProp: d, onChange: m, caller: v } = o, y = f !== void 0, p = by(m), w = [{ ...u, state: d }];
  c && w.push(c);
  const [g, S] = x.useReducer(
    (C, j) => {
      if (j.type === Mv)
        return { ...C, state: j.state };
      const L = a(C, j);
      return y && !Object.is(L.state, C.state) && p(L.state), L;
    },
    ...w
  ), N = g.state, M = x.useRef(N);
  x.useEffect(() => {
    M.current !== N && (M.current = N, y || p(N));
  }, [N, M, y]);
  const O = x.useMemo(() => f !== void 0 ? { ...g, state: f } : g, [g, f]);
  return x.useEffect(() => {
    y && !Object.is(f, g.state) && S({ type: Mv, state: f });
  }, [f, g.state, y]), [O, S];
}
_i($E, "useControllableStateReducer");
var WE = Object.freeze({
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
}), eC = function(a) {
  if (typeof document > "u")
    return null;
  var o = Array.isArray(a) ? a[0] : a;
  return o.ownerDocument.body;
}, cr = /* @__PURE__ */ new WeakMap(), uc = /* @__PURE__ */ new WeakMap(), sc = {}, zf = 0, Sy = function(a) {
  return a && (a.host || Sy(a.parentNode));
}, tC = function(a, o) {
  return o.map(function(u) {
    if (a.contains(u))
      return u;
    var c = Sy(u);
    return c && a.contains(c) ? c : (console.error("aria-hidden", u, "in not contained inside", a, ". Doing nothing"), null);
  }).filter(function(u) {
    return !!u;
  });
}, nC = function(a, o, u, c) {
  var f = tC(o, Array.isArray(a) ? a : [a]);
  sc[u] || (sc[u] = /* @__PURE__ */ new WeakMap());
  var d = sc[u], m = [], v = /* @__PURE__ */ new Set(), y = new Set(f), p = function(g) {
    !g || v.has(g) || (v.add(g), p(g.parentNode));
  };
  f.forEach(p);
  var w = function(g) {
    !g || y.has(g) || Array.prototype.forEach.call(g.children, function(S) {
      if (v.has(S))
        w(S);
      else
        try {
          var N = S.getAttribute(c), M = N !== null && N !== "false", O = (cr.get(S) || 0) + 1, C = (d.get(S) || 0) + 1;
          cr.set(S, O), d.set(S, C), m.push(S), O === 1 && M && uc.set(S, !0), C === 1 && S.setAttribute(u, "true"), M || S.setAttribute(c, "true");
        } catch (j) {
          console.error("aria-hidden: cannot operate on ", S, j);
        }
    });
  };
  return w(o), v.clear(), zf++, function() {
    m.forEach(function(g) {
      var S = cr.get(g) - 1, N = d.get(g) - 1;
      cr.set(g, S), d.set(g, N), S || (uc.has(g) || g.removeAttribute(c), uc.delete(g)), N || g.removeAttribute(u);
    }), zf--, zf || (cr = /* @__PURE__ */ new WeakMap(), cr = /* @__PURE__ */ new WeakMap(), uc = /* @__PURE__ */ new WeakMap(), sc = {});
  };
}, lC = function(a, o, u) {
  u === void 0 && (u = "data-aria-hidden");
  var c = Array.from(Array.isArray(a) ? a : [a]), f = eC(a);
  return f ? (c.push.apply(c, Array.from(f.querySelectorAll("[aria-live], script"))), nC(c, f, u, "aria-hidden")) : function() {
    return null;
  };
}, Nn = function() {
  return Nn = Object.assign || function(o) {
    for (var u, c = 1, f = arguments.length; c < f; c++) {
      u = arguments[c];
      for (var d in u) Object.prototype.hasOwnProperty.call(u, d) && (o[d] = u[d]);
    }
    return o;
  }, Nn.apply(this, arguments);
};
function Ey(a, o) {
  var u = {};
  for (var c in a) Object.prototype.hasOwnProperty.call(a, c) && o.indexOf(c) < 0 && (u[c] = a[c]);
  if (a != null && typeof Object.getOwnPropertySymbols == "function")
    for (var f = 0, c = Object.getOwnPropertySymbols(a); f < c.length; f++)
      o.indexOf(c[f]) < 0 && Object.prototype.propertyIsEnumerable.call(a, c[f]) && (u[c[f]] = a[c[f]]);
  return u;
}
function aC(a, o, u) {
  if (u || arguments.length === 2) for (var c = 0, f = o.length, d; c < f; c++)
    (d || !(c in o)) && (d || (d = Array.prototype.slice.call(o, 0, c)), d[c] = o[c]);
  return a.concat(d || Array.prototype.slice.call(o));
}
var pc = "right-scroll-bar-position", yc = "width-before-scroll-bar", rC = "with-scroll-bars-hidden", iC = "--removed-body-scroll-bar-size";
function Mf(a, o) {
  return typeof a == "function" ? a(o) : a && (a.current = o), a;
}
function oC(a, o) {
  var u = x.useState(function() {
    return {
      // value
      value: a,
      // last callback
      callback: o,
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
  return u.callback = o, u.facade;
}
var cC = typeof window < "u" ? x.useLayoutEffect : x.useEffect, Dv = /* @__PURE__ */ new WeakMap();
function uC(a, o) {
  var u = oC(null, function(c) {
    return a.forEach(function(f) {
      return Mf(f, c);
    });
  });
  return cC(function() {
    var c = Dv.get(u);
    if (c) {
      var f = new Set(c), d = new Set(a), m = u.current;
      f.forEach(function(v) {
        d.has(v) || Mf(v, null);
      }), d.forEach(function(v) {
        f.has(v) || Mf(v, m);
      });
    }
    Dv.set(u, a);
  }, [a]), u;
}
function sC(a) {
  return a;
}
function fC(a, o) {
  o === void 0 && (o = sC);
  var u = [], c = !1, f = {
    read: function() {
      if (c)
        throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return u.length ? u[u.length - 1] : a;
    },
    useMedium: function(d) {
      var m = o(d, c);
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
        var w = m;
        m = [], w.forEach(d);
      }, p = function() {
        return Promise.resolve().then(y);
      };
      p(), u = {
        push: function(w) {
          m.push(w), p();
        },
        filter: function(w) {
          return m = m.filter(w), u;
        }
      };
    }
  };
  return f;
}
function dC(a) {
  a === void 0 && (a = {});
  var o = fC(null);
  return o.options = Nn({ async: !0, ssr: !1 }, a), o;
}
var Cy = function(a) {
  var o = a.sideCar, u = Ey(a, ["sideCar"]);
  if (!o)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var c = o.read();
  if (!c)
    throw new Error("Sidecar medium not found");
  return x.createElement(c, Nn({}, u));
};
Cy.isSideCarExport = !0;
function mC(a, o) {
  return a.useMedium(o), Cy;
}
var _y = dC(), Df = function() {
}, Uc = x.forwardRef(function(a, o) {
  var u = x.useRef(null), c = x.useState({
    onScrollCapture: Df,
    onWheelCapture: Df,
    onTouchMoveCapture: Df
  }), f = c[0], d = c[1], m = a.forwardProps, v = a.children, y = a.className, p = a.removeScrollBar, w = a.enabled, g = a.shards, S = a.sideCar, N = a.noRelative, M = a.noIsolation, O = a.inert, C = a.allowPinchZoom, j = a.as, L = j === void 0 ? "div" : j, B = a.gapMode, D = Ey(a, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), J = S, q = uC([u, o]), Y = Nn(Nn({}, D), f);
  return x.createElement(
    x.Fragment,
    null,
    w && x.createElement(J, { sideCar: _y, removeScrollBar: p, shards: g, noRelative: N, noIsolation: M, inert: O, setCallbacks: d, allowPinchZoom: !!C, lockRef: u, gapMode: B }),
    m ? x.cloneElement(x.Children.only(v), Nn(Nn({}, Y), { ref: q })) : x.createElement(L, Nn({}, Y, { className: y, ref: q }), v)
  );
});
Uc.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Uc.classNames = {
  fullWidth: yc,
  zeroRight: pc
};
var hC = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function gC() {
  if (!document)
    return null;
  var a = document.createElement("style");
  a.type = "text/css";
  var o = hC();
  return o && a.setAttribute("nonce", o), a;
}
function vC(a, o) {
  a.styleSheet ? a.styleSheet.cssText = o : a.appendChild(document.createTextNode(o));
}
function pC(a) {
  var o = document.head || document.getElementsByTagName("head")[0];
  o.appendChild(a);
}
var yC = function() {
  var a = 0, o = null;
  return {
    add: function(u) {
      a == 0 && (o = gC()) && (vC(o, u), pC(o)), a++;
    },
    remove: function() {
      a--, !a && o && (o.parentNode && o.parentNode.removeChild(o), o = null);
    }
  };
}, bC = function() {
  var a = yC();
  return function(o, u) {
    x.useEffect(function() {
      return a.add(o), function() {
        a.remove();
      };
    }, [o && u]);
  };
}, Ty = function() {
  var a = bC(), o = function(u) {
    var c = u.styles, f = u.dynamic;
    return a(c, f), null;
  };
  return o;
}, xC = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, jf = function(a) {
  return parseInt(a || "", 10) || 0;
}, wC = function(a) {
  var o = window.getComputedStyle(document.body), u = o[a === "padding" ? "paddingLeft" : "marginLeft"], c = o[a === "padding" ? "paddingTop" : "marginTop"], f = o[a === "padding" ? "paddingRight" : "marginRight"];
  return [jf(u), jf(c), jf(f)];
}, SC = function(a) {
  if (a === void 0 && (a = "margin"), typeof window > "u")
    return xC;
  var o = wC(a), u = document.documentElement.clientWidth, c = window.innerWidth;
  return {
    left: o[0],
    top: o[1],
    right: o[2],
    gap: Math.max(0, c - u + o[2] - o[0])
  };
}, EC = Ty(), mr = "data-scroll-locked", CC = function(a, o, u, c) {
  var f = a.left, d = a.top, m = a.right, v = a.gap;
  return u === void 0 && (u = "margin"), `
  .`.concat(rC, ` {
   overflow: hidden `).concat(c, `;
   padding-right: `).concat(v, "px ").concat(c, `;
  }
  body[`).concat(mr, `] {
    overflow: hidden `).concat(c, `;
    overscroll-behavior: contain;
    `).concat([
    o && "position: relative ".concat(c, ";"),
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
  
  .`).concat(pc, ` {
    right: `).concat(v, "px ").concat(c, `;
  }
  
  .`).concat(yc, ` {
    margin-right: `).concat(v, "px ").concat(c, `;
  }
  
  .`).concat(pc, " .").concat(pc, ` {
    right: 0 `).concat(c, `;
  }
  
  .`).concat(yc, " .").concat(yc, ` {
    margin-right: 0 `).concat(c, `;
  }
  
  body[`).concat(mr, `] {
    `).concat(iC, ": ").concat(v, `px;
  }
`);
}, jv = function() {
  var a = parseInt(document.body.getAttribute(mr) || "0", 10);
  return isFinite(a) ? a : 0;
}, _C = function() {
  x.useEffect(function() {
    return document.body.setAttribute(mr, (jv() + 1).toString()), function() {
      var a = jv() - 1;
      a <= 0 ? document.body.removeAttribute(mr) : document.body.setAttribute(mr, a.toString());
    };
  }, []);
}, TC = function(a) {
  var o = a.noRelative, u = a.noImportant, c = a.gapMode, f = c === void 0 ? "margin" : c;
  _C();
  var d = x.useMemo(function() {
    return SC(f);
  }, [f]);
  return x.createElement(EC, { styles: CC(d, !o, f, u ? "" : "!important") });
}, If = !1;
if (typeof window < "u")
  try {
    var fc = Object.defineProperty({}, "passive", {
      get: function() {
        return If = !0, !0;
      }
    });
    window.addEventListener("test", fc, fc), window.removeEventListener("test", fc, fc);
  } catch {
    If = !1;
  }
var ur = If ? { passive: !1 } : !1, NC = function(a) {
  return a.tagName === "TEXTAREA";
}, Ny = function(a, o) {
  if (!(a instanceof Element))
    return !1;
  var u = window.getComputedStyle(a);
  return (
    // not-not-scrollable
    u[o] !== "hidden" && // contains scroll inside self
    !(u.overflowY === u.overflowX && !NC(a) && u[o] === "visible")
  );
}, OC = function(a) {
  return Ny(a, "overflowY");
}, AC = function(a) {
  return Ny(a, "overflowX");
}, Uv = function(a, o) {
  var u = o.ownerDocument, c = o;
  do {
    typeof ShadowRoot < "u" && c instanceof ShadowRoot && (c = c.host);
    var f = Oy(a, c);
    if (f) {
      var d = Ay(a, c), m = d[1], v = d[2];
      if (m > v)
        return !0;
    }
    c = c.parentNode;
  } while (c && c !== u.body);
  return !1;
}, RC = function(a) {
  var o = a.scrollTop, u = a.scrollHeight, c = a.clientHeight;
  return [
    o,
    u,
    c
  ];
}, zC = function(a) {
  var o = a.scrollLeft, u = a.scrollWidth, c = a.clientWidth;
  return [
    o,
    u,
    c
  ];
}, Oy = function(a, o) {
  return a === "v" ? OC(o) : AC(o);
}, Ay = function(a, o) {
  return a === "v" ? RC(o) : zC(o);
}, MC = function(a, o) {
  return a === "h" && o === "rtl" ? -1 : 1;
}, DC = function(a, o, u, c, f) {
  var d = MC(a, window.getComputedStyle(o).direction), m = d * c, v = u.target, y = o.contains(v), p = !1, w = m > 0, g = 0, S = 0;
  do {
    if (!v)
      break;
    var N = Ay(a, v), M = N[0], O = N[1], C = N[2], j = O - C - d * M;
    (M || j) && Oy(a, v) && (g += j, S += M);
    var L = v.parentNode;
    v = L && L.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? L.host : L;
  } while (
    // portaled content
    !y && v !== document.body || // self content
    y && (o.contains(v) || o === v)
  );
  return (w && Math.abs(g) < 1 || !w && Math.abs(S) < 1) && (p = !0), p;
}, dc = function(a) {
  return "changedTouches" in a ? [a.changedTouches[0].clientX, a.changedTouches[0].clientY] : [0, 0];
}, Hv = function(a) {
  return [a.deltaX, a.deltaY];
}, Lv = function(a) {
  return a && "current" in a ? a.current : a;
}, jC = function(a, o) {
  return a[0] === o[0] && a[1] === o[1];
}, UC = function(a) {
  return `
  .block-interactivity-`.concat(a, ` {pointer-events: none;}
  .allow-interactivity-`).concat(a, ` {pointer-events: all;}
`);
}, HC = 0, sr = [];
function LC(a) {
  var o = x.useRef([]), u = x.useRef([0, 0]), c = x.useRef(), f = x.useState(HC++)[0], d = x.useState(Ty)[0], m = x.useRef(a);
  x.useEffect(function() {
    m.current = a;
  }, [a]), x.useEffect(function() {
    if (a.inert) {
      document.body.classList.add("block-interactivity-".concat(f));
      var O = aC([a.lockRef.current], (a.shards || []).map(Lv), !0).filter(Boolean);
      return O.forEach(function(C) {
        return C.classList.add("allow-interactivity-".concat(f));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(f)), O.forEach(function(C) {
          return C.classList.remove("allow-interactivity-".concat(f));
        });
      };
    }
  }, [a.inert, a.lockRef.current, a.shards]);
  var v = x.useCallback(function(O, C) {
    if ("touches" in O && O.touches.length === 2 || O.type === "wheel" && O.ctrlKey)
      return !m.current.allowPinchZoom;
    var j = dc(O), L = u.current, B = "deltaX" in O ? O.deltaX : L[0] - j[0], D = "deltaY" in O ? O.deltaY : L[1] - j[1], J, q = O.target, Y = Math.abs(B) > Math.abs(D) ? "h" : "v";
    if ("touches" in O && Y === "h" && q.type === "range")
      return !1;
    var V = window.getSelection(), le = V && V.anchorNode, ue = le ? le === q || le.contains(q) : !1;
    if (ue)
      return !1;
    var te = Uv(Y, q);
    if (!te)
      return !0;
    if (te ? J = Y : (J = Y === "v" ? "h" : "v", te = Uv(Y, q)), !te)
      return !1;
    if (!c.current && "changedTouches" in O && (B || D) && (c.current = J), !J)
      return !0;
    var ne = c.current || J;
    return DC(ne, C, O, ne === "h" ? B : D);
  }, []), y = x.useCallback(function(O) {
    var C = O;
    if (!(!sr.length || sr[sr.length - 1] !== d)) {
      var j = "deltaY" in C ? Hv(C) : dc(C), L = o.current.filter(function(J) {
        return J.name === C.type && (J.target === C.target || C.target === J.shadowParent) && jC(J.delta, j);
      })[0];
      if (L && L.should) {
        C.cancelable && C.preventDefault();
        return;
      }
      if (!L) {
        var B = (m.current.shards || []).map(Lv).filter(Boolean).filter(function(J) {
          return J.contains(C.target);
        }), D = B.length > 0 ? v(C, B[0]) : !m.current.noIsolation;
        D && C.cancelable && C.preventDefault();
      }
    }
  }, []), p = x.useCallback(function(O, C, j, L) {
    var B = { name: O, delta: C, target: j, should: L, shadowParent: BC(j) };
    o.current.push(B), setTimeout(function() {
      o.current = o.current.filter(function(D) {
        return D !== B;
      });
    }, 1);
  }, []), w = x.useCallback(function(O) {
    u.current = dc(O), c.current = void 0;
  }, []), g = x.useCallback(function(O) {
    p(O.type, Hv(O), O.target, v(O, a.lockRef.current));
  }, []), S = x.useCallback(function(O) {
    p(O.type, dc(O), O.target, v(O, a.lockRef.current));
  }, []);
  x.useEffect(function() {
    return sr.push(d), a.setCallbacks({
      onScrollCapture: g,
      onWheelCapture: g,
      onTouchMoveCapture: S
    }), document.addEventListener("wheel", y, ur), document.addEventListener("touchmove", y, ur), document.addEventListener("touchstart", w, ur), function() {
      sr = sr.filter(function(O) {
        return O !== d;
      }), document.removeEventListener("wheel", y, ur), document.removeEventListener("touchmove", y, ur), document.removeEventListener("touchstart", w, ur);
    };
  }, []);
  var N = a.removeScrollBar, M = a.inert;
  return x.createElement(
    x.Fragment,
    null,
    M ? x.createElement(d, { styles: UC(f) }) : null,
    N ? x.createElement(TC, { noRelative: a.noRelative, gapMode: a.gapMode }) : null
  );
}
function BC(a) {
  for (var o = null; a !== null; )
    a instanceof ShadowRoot && (o = a.host, a = a.host), a = a.parentNode;
  return o;
}
const kC = mC(_y, LC);
var Ry = x.forwardRef(function(a, o) {
  return x.createElement(Uc, Nn({}, a, { ref: o, sideCar: kC }));
});
Ry.classNames = Uc.classNames;
var VC = Object.defineProperty, ze = (a, o) => VC(a, "name", { value: o, configurable: !0 }), Bv = {
  ItemAligned: "item-aligned",
  Popper: "popper"
}, YC = {
  RTL: "rtl"
}, qC = [" ", "Enter", "ArrowUp", "ArrowDown"], GC = [" ", "Enter"], hr = "Select", [Hc, Lc, XC] = /* @__PURE__ */ jp(hr), [ga, N5] = /* @__PURE__ */ vr(hr, [
  XC,
  fy
]), bd = fy(), [QC, Bl] = ga(hr), [ZC, KC] = ga(hr);
function zy(a) {
  const {
    __scopeSelect: o,
    children: u,
    open: c,
    defaultOpen: f,
    onOpenChange: d,
    value: m,
    defaultValue: v,
    onValueChange: y,
    dir: p,
    name: w,
    autoComplete: g,
    disabled: S,
    required: N,
    form: M,
    // @ts-expect-error internal render prop used by `Select` to compose its default parts
    internal_do_not_use_render: O
  } = a, C = bd(o), [j, L] = x.useState(null), [B, D] = x.useState(null), [J, q] = x.useState(!1), Y = Vp(p), [V, le] = Pf({
    prop: c,
    defaultProp: f ?? !1,
    onChange: d,
    caller: hr
  }), [ue, te] = Pf({
    prop: m,
    defaultProp: v,
    onChange: y,
    caller: hr
  }), ne = x.useRef(null), ge = x.useRef(!1), [ve, me] = x.useState(null), Q = /* @__PURE__ */ ze((I) => {
    me({
      value: I,
      hasConsumerStoppedPropagation: ge.current
    }), te(I);
  }, "handleUserSelect"), F = x.useRef(ue);
  x.useEffect(() => {
    const I = M ? j?.ownerDocument.getElementById(M) : j?.form;
    if (I instanceof HTMLFormElement) {
      const ae = /* @__PURE__ */ ze(() => te(F.current), "reset");
      return I.addEventListener("reset", ae), () => I.removeEventListener("reset", ae);
    }
  }, [M, j, te]);
  const P = j ? !!M || !!j.closest("form") : !0, [ie, G] = x.useState(/* @__PURE__ */ new Set()), we = dd(), De = Array.from(ie).map((I) => I.props.value).join(";"), Ze = x.useCallback((I) => {
    G((ae) => new Set(ae).add(I));
  }, []), T = x.useCallback((I) => {
    G((ae) => {
      const be = new Set(ae);
      return be.delete(I), be;
    });
  }, []), X = {
    required: N,
    trigger: j,
    onTriggerChange: L,
    valueNode: B,
    onValueNodeChange: D,
    valueNodeHasChildren: J,
    onValueNodeHasChildrenChange: q,
    contentId: we,
    value: ue,
    onValueChange: te,
    hasConsumerStoppedPropagationRef: ge,
    userSelection: ve,
    onUserSelect: Q,
    open: V,
    onOpenChange: le,
    dir: Y,
    triggerPointerDownPosRef: ne,
    disabled: S,
    name: w,
    autoComplete: g,
    form: M,
    nativeOptions: ie,
    nativeSelectKey: De,
    isFormControl: P
  };
  return /* @__PURE__ */ b.jsx(LE, { ...C, children: /* @__PURE__ */ b.jsx(QC, { scope: o, ...X, children: /* @__PURE__ */ b.jsx(Hc.Provider, { scope: o, children: /* @__PURE__ */ b.jsx(
    ZC,
    {
      scope: o,
      onNativeOptionAdd: Ze,
      onNativeOptionRemove: T,
      children: qy(O) ? O(X) : u
    }
  ) }) }) });
}
ze(zy, "SelectProvider");
var JC = /* @__PURE__ */ ze((a) => {
  const { __scopeSelect: o, children: u, ...c } = a;
  return /* @__PURE__ */ b.jsx(
    zy,
    {
      __scopeSelect: o,
      ...c,
      internal_do_not_use_render: ({ isFormControl: f }) => /* @__PURE__ */ b.jsxs(b.Fragment, { children: [
        u,
        f ? /* @__PURE__ */ b.jsx(
          p5,
          {
            __scopeSelect: o
          }
        ) : null
      ] })
    }
  );
}, "Select"), PC = "SelectTrigger", My = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ ze(function(o, u) {
    const { __scopeSelect: c, disabled: f = !1, ...d } = o, m = bd(c), v = Bl(PC, c), y = v.disabled || f, p = et(u, v.onTriggerChange), w = Lc(c), g = x.useRef("touch"), [S, N, M] = wd((C) => {
      const j = w().filter((D) => !D.disabled), L = j.find((D) => D.value === v.value), B = Sd(j, C, L);
      B !== void 0 && v.onUserSelect(B.value);
    }), O = /* @__PURE__ */ ze((C) => {
      y || (v.onOpenChange(!0), M()), C && (v.triggerPointerDownPosRef.current = {
        x: Math.round(C.pageX),
        y: Math.round(C.pageY)
      });
    }, "handleOpen");
    return /* @__PURE__ */ b.jsx(kE, { asChild: !0, ...m, children: /* @__PURE__ */ b.jsx(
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
        "data-placeholder": Ti(v.value) ? "" : void 0,
        ...d,
        ref: p,
        onClick: We(d.onClick, (C) => {
          C.currentTarget.focus(), g.current !== "mouse" && O(C);
        }),
        onPointerDown: We(d.onPointerDown, (C) => {
          g.current = C.pointerType;
          const j = C.target;
          j.hasPointerCapture(C.pointerId) && j.releasePointerCapture(C.pointerId), C.button === 0 && C.ctrlKey === !1 && C.pointerType === "mouse" && (O(C), C.preventDefault());
        }),
        onKeyDown: We(d.onKeyDown, (C) => {
          const j = S.current !== "";
          !(C.ctrlKey || C.altKey || C.metaKey) && C.key.length === 1 && (v.hasConsumerStoppedPropagationRef.current = C.isPropagationStopped(), N(C.key)), !(j && C.key === " ") && qC.includes(C.key) && (O(), C.preventDefault());
        })
      }
    ) });
  }, "SelectTrigger")
), IC = "SelectValue", FC = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ ze(function(o, u) {
    const { __scopeSelect: c, className: f, style: d, children: m, placeholder: v = "", ...y } = o, p = Bl(IC, c), { onValueNodeHasChildrenChange: w } = p, g = m !== void 0, S = et(u, p.onValueNodeChange);
    it(() => {
      w(g);
    }, [w, g]);
    const N = Ti(p.value);
    return /* @__PURE__ */ b.jsx(
      st.span,
      {
        ...y,
        asChild: N ? !1 : y.asChild,
        ref: S,
        style: { pointerEvents: "none" },
        children: /* @__PURE__ */ b.jsx(x.Fragment, { children: N ? v : m }, N ? "placeholder" : "value")
      }
    );
  }, "SelectValue")
), $C = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ ze(function(o, u) {
    const { __scopeSelect: c, children: f, ...d } = o;
    return /* @__PURE__ */ b.jsx(st.span, { "aria-hidden": !0, ...d, ref: u, children: f || "▼" });
  }, "SelectIcon")
), WC = "SelectPortal", [e5, t5] = ga(WC, {
  forceMount: void 0
}), n5 = /* @__PURE__ */ ze((a) => {
  const { __scopeSelect: o, forceMount: u, ...c } = a;
  return /* @__PURE__ */ b.jsx(e5, { scope: a.__scopeSelect, forceMount: u, children: /* @__PURE__ */ b.jsx(QE, { asChild: !0, ...c }) });
}, "SelectPortal"), ma = "SelectContent", Dy = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ ze(function(o, u) {
    const c = t5(ma, o.__scopeSelect), { forceMount: f = c.forceMount, ...d } = o, m = Bl(ma, o.__scopeSelect), [v, y] = x.useState();
    return it(() => {
      y(new DocumentFragment());
    }, []), /* @__PURE__ */ b.jsx(KE, { present: f || m.open, children: ({ present: p }) => p ? /* @__PURE__ */ b.jsx(r5, { ...d, ref: u }) : /* @__PURE__ */ b.jsx(l5, { ...d, fragment: v }) });
  }, "SelectContent")
), l5 = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ ze(function(o, u) {
  const { __scopeSelect: c, children: f, fragment: d } = o;
  return d ? Ci.createPortal(
    /* @__PURE__ */ b.jsx(jy, { scope: c, children: /* @__PURE__ */ b.jsx(Hc.Slot, { scope: c, children: /* @__PURE__ */ b.jsx("div", { ref: u, children: f }) }) }),
    d
  ) : null;
}, "SelectContentFragment")), dn = 10, [jy, va] = ga(ma), a5 = /* @__PURE__ */ sa("SelectContent.RemoveScroll"), r5 = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ze(function(o, u) {
    const { __scopeSelect: c } = o, {
      position: f = Bv.ItemAligned,
      onCloseAutoFocus: d,
      onEscapeKeyDown: m,
      onPointerDownOutside: v,
      //
      // PopperContent props
      side: y,
      sideOffset: p,
      align: w,
      alignOffset: g,
      arrowPadding: S,
      collisionBoundary: N,
      collisionPadding: M,
      sticky: O,
      hideWhenDetached: C,
      avoidCollisions: j,
      //
      ...L
    } = o, B = Bl(ma, c), [D, J] = x.useState(null), [q, Y] = x.useState(null), V = et(u, J), [le, ue] = x.useState(null), [te, ne] = x.useState(
      null
    ), ge = Lc(c), [ve, me] = x.useState(!1), Q = x.useRef(!1), F = x.useRef(!1), P = x.useRef(!1);
    x.useEffect(() => {
      if (D) return lC(D);
    }, [D]), sd();
    const ie = x.useCallback(
      (W) => {
        const [$, ...re] = ge().map((Ue) => Ue.ref.current), [ye] = re.slice(-1), Oe = document.activeElement;
        for (const Ue of W)
          if (Ue === Oe || (Ue?.scrollIntoView({ block: "nearest" }), Ue === $ && q && (q.scrollTop = 0), Ue === ye && q && (q.scrollTop = q.scrollHeight), Ue?.focus(), document.activeElement !== Oe)) return;
      },
      [ge, q]
    ), G = x.useCallback(
      () => ie([le, D]),
      [ie, le, D]
    );
    x.useEffect(() => {
      ve && G();
    }, [ve, G]);
    const { onOpenChange: we, triggerPointerDownPosRef: De } = B;
    x.useEffect(() => {
      if (D) {
        let W = { x: 0, y: 0 };
        const $ = /* @__PURE__ */ ze((ye) => {
          W = {
            x: Math.abs(Math.round(ye.pageX) - (De.current?.x ?? 0)),
            y: Math.abs(Math.round(ye.pageY) - (De.current?.y ?? 0))
          };
        }, "handlePointerMove"), re = /* @__PURE__ */ ze((ye) => {
          W.x <= 10 && W.y <= 10 ? ye.preventDefault() : ye.composedPath().includes(D) || we(!1), document.removeEventListener("pointermove", $), De.current = null;
        }, "handlePointerUp");
        return De.current !== null && (document.addEventListener("pointermove", $), document.addEventListener("pointerup", re, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", $), document.removeEventListener("pointerup", re, { capture: !0 });
        };
      }
    }, [D, we, De]), x.useEffect(() => {
      const W = /* @__PURE__ */ ze(() => we(!1), "close");
      return window.addEventListener("blur", W), window.addEventListener("resize", W), () => {
        window.removeEventListener("blur", W), window.removeEventListener("resize", W);
      };
    }, [we]);
    const [Ze, T] = wd((W) => {
      const $ = ge().filter((Oe) => !Oe.disabled), re = $.find((Oe) => Oe.ref.current === document.activeElement), ye = Sd($, W, re);
      ye && setTimeout(() => ye.ref.current?.focus());
    }), X = x.useCallback(
      (W, $, re) => {
        const ye = !F.current;
        ye && (F.current = !0);
        const Oe = !Q.current && !re;
        B.value !== void 0 && B.value === $ || Oe ? (ue(W), Oe && (Q.current = !0)) : ye && ue(W);
      },
      [B.value]
    ), I = x.useCallback(() => D?.focus(), [D]), ae = x.useCallback(
      (W, $, re) => {
        if (!W) return;
        const ye = !P.current;
        ye && (P.current = !0);
        const Oe = !Q.current && !re;
        (B.value !== void 0 && B.value === $ || Oe || ye) && ne(W);
      },
      [B.value]
    ), be = f === Bv.Popper ? kv : i5, de = be === kv ? {
      side: y,
      sideOffset: p,
      align: w,
      alignOffset: g,
      arrowPadding: S,
      collisionBoundary: N,
      collisionPadding: M,
      sticky: O,
      hideWhenDetached: C,
      avoidCollisions: j
    } : {};
    return /* @__PURE__ */ b.jsx(
      jy,
      {
        scope: c,
        content: D,
        viewport: q,
        onViewportChange: Y,
        itemRefCallback: X,
        selectedItem: le,
        onItemLeave: I,
        itemTextRefCallback: ae,
        focusSelectedItem: G,
        selectedItemText: te,
        position: f,
        isPositioned: ve,
        searchRef: Ze,
        children: /* @__PURE__ */ b.jsx(Ry, { as: a5, allowPinchZoom: !0, children: /* @__PURE__ */ b.jsx(
          x2,
          {
            asChild: !0,
            trapped: B.open,
            onMountAutoFocus: (W) => {
              W.preventDefault();
            },
            onUnmountAutoFocus: We(d, (W) => {
              B.trigger?.focus({ preventScroll: !0 }), W.preventDefault();
            }),
            children: /* @__PURE__ */ b.jsx(
              h2,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: m,
                onPointerDownOutside: v,
                onFocusOutside: (W) => W.preventDefault(),
                onDismiss: () => B.onOpenChange(!1),
                children: /* @__PURE__ */ b.jsx(
                  be,
                  {
                    role: "listbox",
                    id: B.contentId,
                    "data-state": B.open ? "open" : "closed",
                    dir: B.dir,
                    onContextMenu: (W) => W.preventDefault(),
                    ...L,
                    ...de,
                    onPlaced: () => me(!0),
                    ref: V,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...L.style
                    },
                    onKeyDown: We(L.onKeyDown, (W) => {
                      const $ = W.ctrlKey || W.altKey || W.metaKey;
                      if (W.key === "Tab" && W.preventDefault(), !$ && W.key.length === 1 && T(W.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(W.key)) {
                        let ye = ge().filter((Oe) => !Oe.disabled).map((Oe) => Oe.ref.current);
                        if (["ArrowUp", "End"].includes(W.key) && (ye = ye.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(W.key)) {
                          const Oe = W.target, Ue = ye.indexOf(Oe);
                          ye = ye.slice(Ue + 1);
                        }
                        setTimeout(() => ie(ye)), W.preventDefault();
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
), i5 = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ ze(function(o, u) {
  const { __scopeSelect: c, onPlaced: f, ...d } = o, m = Bl(ma, c), v = va(ma, c), [y, p] = x.useState(null), [w, g] = x.useState(null), S = et(u, g), N = Lc(c), M = x.useRef(!1), O = x.useRef(!0), { viewport: C, selectedItem: j, selectedItemText: L, focusSelectedItem: B } = v, D = x.useCallback(() => {
    if (m.trigger && m.valueNode && y && w && C && j && L) {
      const V = m.trigger.getBoundingClientRect(), le = w.getBoundingClientRect(), ue = m.valueNode.getBoundingClientRect(), te = L.getBoundingClientRect();
      if (m.dir !== YC.RTL) {
        const re = te.left - le.left, ye = ue.left - re, Oe = V.left - ye, Ue = V.width + Oe, At = Math.max(Ue, le.width), Fe = window.innerWidth - dn, Le = kf(ye, [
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
        const re = le.right - te.right, ye = window.innerWidth - ue.right - re, Oe = window.innerWidth - V.right - ye, Ue = V.width + Oe, At = Math.max(Ue, le.width), Fe = window.innerWidth - dn, Le = kf(ye, [
          dn,
          Math.max(dn, Fe - At)
        ]);
        y.style.minWidth = Ue + "px", y.style.right = Le + "px";
      }
      const ne = N(), ge = window.innerHeight - dn * 2, ve = C.scrollHeight, me = window.getComputedStyle(w), Q = parseInt(me.borderTopWidth, 10), F = parseInt(me.paddingTop, 10), P = parseInt(me.borderBottomWidth, 10), ie = parseInt(me.paddingBottom, 10), G = Q + F + ve + ie + P, we = Math.min(j.offsetHeight * 5, G), De = window.getComputedStyle(C), Ze = parseInt(De.paddingTop, 10), T = parseInt(De.paddingBottom, 10), X = V.top + V.height / 2 - dn, I = ge - X, ae = j.offsetHeight / 2, be = j.offsetTop + ae, de = Q + F + be, W = G - de;
      if (de <= X) {
        const re = ne.length > 0 && j === ne[ne.length - 1].ref.current;
        y.style.bottom = "0px";
        const ye = w.clientHeight - C.offsetTop - C.offsetHeight, Oe = Math.max(
          I,
          ae + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (re ? T : 0) + ye + P
        ), Ue = de + Oe;
        y.style.height = Ue + "px";
      } else {
        const re = ne.length > 0 && j === ne[0].ref.current;
        y.style.top = "0px";
        const Oe = Math.max(
          X,
          Q + C.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (re ? Ze : 0) + ae
        ) + W;
        y.style.height = Oe + "px", C.scrollTop = de - X + C.offsetTop;
      }
      y.style.margin = `${dn}px 0`, y.style.minHeight = we + "px", y.style.maxHeight = ge + "px", f?.(), requestAnimationFrame(() => M.current = !0);
    }
  }, [
    N,
    m.trigger,
    m.valueNode,
    y,
    w,
    C,
    j,
    L,
    m.dir,
    f
  ]);
  it(() => D(), [D]);
  const [J, q] = x.useState();
  it(() => {
    w && q(window.getComputedStyle(w).zIndex);
  }, [w]);
  const Y = x.useCallback(
    (V) => {
      V && O.current === !0 && (D(), B?.(), O.current = !1);
    },
    [D, B]
  );
  return /* @__PURE__ */ b.jsx(
    o5,
    {
      scope: c,
      contentWrapper: y,
      shouldExpandOnScrollRef: M,
      onScrollButtonChange: Y,
      children: /* @__PURE__ */ b.jsx(
        "div",
        {
          ref: p,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: J
          },
          children: /* @__PURE__ */ b.jsx(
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
}, "SelectItemAlignedPosition")), kv = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ ze(function(o, u) {
  const {
    __scopeSelect: c,
    align: f = "start",
    collisionPadding: d = dn,
    ...m
  } = o, v = bd(c);
  return /* @__PURE__ */ b.jsx(
    YE,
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
}, "SelectPopperPosition")), [o5, xd] = ga(ma, {}), Vv = "SelectViewport", c5 = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ ze(function(o, u) {
    const { __scopeSelect: c, nonce: f, ...d } = o, m = va(Vv, c), v = xd(Vv, c), y = et(u, m.onViewportChange), p = x.useRef(0);
    return /* @__PURE__ */ b.jsxs(b.Fragment, { children: [
      /* @__PURE__ */ b.jsx(
        "style",
        {
          dangerouslySetInnerHTML: {
            __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"
          },
          nonce: f
        }
      ),
      /* @__PURE__ */ b.jsx(Hc.Slot, { scope: c, children: /* @__PURE__ */ b.jsx(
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
          onScroll: We(d.onScroll, (w) => {
            const g = w.currentTarget, { contentWrapper: S, shouldExpandOnScrollRef: N } = v;
            if (N?.current && S) {
              const M = Math.abs(p.current - g.scrollTop);
              if (M > 0) {
                const O = window.innerHeight - dn * 2, C = parseFloat(S.style.minHeight), j = parseFloat(S.style.height), L = Math.max(C, j);
                if (L < O) {
                  const B = L + M, D = Math.min(O, B), J = B - D;
                  S.style.height = D + "px", S.style.bottom === "0px" && (g.scrollTop = J > 0 ? J : 0, S.style.justifyContent = "flex-end");
                }
              }
            }
            p.current = g.scrollTop;
          })
        }
      ) })
    ] });
  }, "SelectViewport")
), u5 = "SelectGroup", [O5, s5] = ga(u5), f5 = "SelectLabel", Uy = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ ze(function(o, u) {
    const { __scopeSelect: c, ...f } = o, d = s5(f5, c);
    return /* @__PURE__ */ b.jsx(st.div, { id: d.id, ...f, ref: u });
  }, "SelectLabel")
), Ff = "SelectItem", [d5, Hy] = ga(Ff), Ly = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ ze(function(o, u) {
    const {
      __scopeSelect: c,
      value: f,
      disabled: d = !1,
      textValue: m,
      ...v
    } = o, y = Bl(Ff, c), p = va(Ff, c), w = y.value === f, [g, S] = x.useState(m ?? ""), [N, M] = x.useState(!1), O = An(
      (D) => p.itemRefCallback?.(D, f, d)
    ), C = et(u, O), j = dd(), L = x.useRef("touch");
    function B(D) {
      y.hasConsumerStoppedPropagationRef.current = D.isPropagationStopped(), y.onUserSelect(f), y.onOpenChange(!1);
    }
    return ze(B, "handleSelect"), /* @__PURE__ */ b.jsx(
      d5,
      {
        scope: c,
        value: f,
        disabled: d,
        textId: j,
        isSelected: w,
        onItemTextChange: x.useCallback((D) => {
          S((J) => J || (D?.textContent ?? "").trim());
        }, []),
        children: /* @__PURE__ */ b.jsx(
          Hc.ItemSlot,
          {
            scope: c,
            value: f,
            disabled: d,
            textValue: g,
            children: /* @__PURE__ */ b.jsx(
              st.div,
              {
                role: "option",
                "aria-labelledby": j,
                "data-highlighted": N ? "" : void 0,
                "aria-selected": w && N,
                "data-state": w ? "checked" : "unchecked",
                "aria-disabled": d || void 0,
                "data-disabled": d ? "" : void 0,
                tabIndex: d ? void 0 : -1,
                ...v,
                ref: C,
                onFocus: We(v.onFocus, () => M(!0)),
                onBlur: We(v.onBlur, () => M(!1)),
                onClick: We(v.onClick, (D) => {
                  d || L.current !== "mouse" && B(D);
                }),
                onPointerUp: We(v.onPointerUp, (D) => {
                  d || L.current === "mouse" && B(D);
                }),
                onPointerDown: We(v.onPointerDown, (D) => {
                  L.current = D.pointerType;
                }),
                onPointerMove: We(v.onPointerMove, (D) => {
                  L.current = D.pointerType, d ? p.onItemLeave?.() : L.current === "mouse" && D.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: We(v.onPointerLeave, (D) => {
                  D.currentTarget === document.activeElement && p.onItemLeave?.();
                }),
                onKeyDown: We(v.onKeyDown, (D) => {
                  d || D.target !== D.currentTarget || p.searchRef?.current !== "" && D.key === " " || (GC.includes(D.key) && B(D), D.key === " " && D.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }, "SelectItem")
), mc = "SelectItemText", m5 = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ ze(function(o, u) {
    const { __scopeSelect: c, className: f, style: d, ...m } = o, v = Bl(mc, c), y = va(mc, c), p = Hy(mc, c), w = KC(mc, c), [g, S] = x.useState(null), N = An(
      (B) => y.itemTextRefCallback?.(B, p.value, p.disabled)
    ), M = et(
      u,
      S,
      p.onItemTextChange,
      N
    ), O = g?.textContent, C = x.useMemo(
      () => /* @__PURE__ */ b.jsx("option", { value: p.value, disabled: p.disabled, children: O }, p.value),
      [p.disabled, p.value, O]
    ), { onNativeOptionAdd: j, onNativeOptionRemove: L } = w;
    return it(() => (j(C), () => L(C)), [j, L, C]), /* @__PURE__ */ b.jsxs(b.Fragment, { children: [
      /* @__PURE__ */ b.jsx(st.span, { id: p.textId, ...m, ref: M }),
      p.isSelected && v.valueNode && !v.valueNodeHasChildren && !Ti(v.value) ? Ci.createPortal(m.children, v.valueNode) : null
    ] });
  }, "SelectItemText")
), h5 = "SelectItemIndicator", g5 = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ze(function(o, u) {
    const { __scopeSelect: c, ...f } = o;
    return Hy(h5, c).isSelected ? /* @__PURE__ */ b.jsx(st.span, { "aria-hidden": !0, ...f, ref: u }) : null;
  }, "SelectItemIndicator")
), Yv = "SelectScrollUpButton", By = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ ze(function(o, u) {
  const c = va(Yv, o.__scopeSelect), f = xd(Yv, o.__scopeSelect), [d, m] = x.useState(!1), v = et(u, f.onScrollButtonChange);
  return it(() => {
    if (c.viewport && c.isPositioned) {
      let y = function() {
        const w = p.scrollTop > 0;
        m(w);
      };
      ze(y, "handleScroll");
      const p = c.viewport;
      return y(), p.addEventListener("scroll", y), () => p.removeEventListener("scroll", y);
    }
  }, [c.viewport, c.isPositioned]), d ? /* @__PURE__ */ b.jsx(
    Vy,
    {
      ...o,
      ref: v,
      onAutoScroll: () => {
        const { viewport: y, selectedItem: p } = c;
        y && p && (y.scrollTop = y.scrollTop - p.offsetHeight);
      }
    }
  ) : null;
}, "SelectScrollUpButton")), qv = "SelectScrollDownButton", ky = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ ze(function(o, u) {
  const c = va(qv, o.__scopeSelect), f = xd(qv, o.__scopeSelect), [d, m] = x.useState(!1), v = et(u, f.onScrollButtonChange);
  return it(() => {
    if (c.viewport && c.isPositioned) {
      let y = function() {
        const w = p.scrollHeight - p.clientHeight, g = Math.ceil(p.scrollTop) < w;
        m(g);
      };
      ze(y, "handleScroll");
      const p = c.viewport;
      return y(), p.addEventListener("scroll", y), () => p.removeEventListener("scroll", y);
    }
  }, [c.viewport, c.isPositioned]), d ? /* @__PURE__ */ b.jsx(
    Vy,
    {
      ...o,
      ref: v,
      onAutoScroll: () => {
        const { viewport: y, selectedItem: p } = c;
        y && p && (y.scrollTop = y.scrollTop + p.offsetHeight);
      }
    }
  ) : null;
}, "SelectScrollDownButton")), Vy = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ ze(function(o, u) {
  const { __scopeSelect: c, onAutoScroll: f, ...d } = o, m = va("SelectScrollButton", c), v = x.useRef(null), y = Lc(c), p = x.useCallback(() => {
    v.current !== null && (window.clearInterval(v.current), v.current = null);
  }, []);
  return x.useEffect(() => () => p(), [p]), it(() => {
    y().find((g) => g.ref.current === document.activeElement)?.ref.current?.scrollIntoView({ block: "nearest" });
  }, [y]), /* @__PURE__ */ b.jsx(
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
}, "SelectScrollButtonImpl")), Yy = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ze(function(o, u) {
    const { __scopeSelect: c, ...f } = o;
    return /* @__PURE__ */ b.jsx(st.div, { "aria-hidden": !0, ...f, ref: u });
  }, "SelectSeparator")
), v5 = "SelectBubbleInput", p5 = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ze(function({ __scopeSelect: o, ...u }, c) {
    const f = Bl(v5, o), { value: d, onValueChange: m, required: v, disabled: y, name: p, autoComplete: w, form: g, userSelection: S } = f, { nativeOptions: N, nativeSelectKey: M } = f, O = x.useRef(null), C = et(c, O), j = d ?? "", L = x.useRef(j), B = x.useRef(S), D = x.useRef(!1), J = Array.from(N).some(
      (q) => (q.props.value ?? "") === ""
    );
    return x.useEffect(() => {
      const q = O.current;
      if (!q) return;
      const Y = window.HTMLSelectElement.prototype, le = Object.getOwnPropertyDescriptor(
        Y,
        "value"
      ).set, ue = S !== null && S !== B.current;
      B.current = S;
      const te = L.current !== j;
      L.current = j;
      const ne = ue && te;
      if (ue && !te && S.value !== j && !S.hasConsumerStoppedPropagation && le) {
        D.current = !0;
        try {
          le.call(q, S.value), q.dispatchEvent(new Event("change", { bubbles: !0 }));
        } finally {
          D.current = !1, le.call(q, j);
        }
        return;
      }
      const ge = ne && !S.hasConsumerStoppedPropagation;
      if (te && le) {
        const ve = new Event("change", { bubbles: ge });
        le.call(q, j), q.dispatchEvent(ve);
      }
    }, [j, S]), /* @__PURE__ */ b.jsxs(
      st.select,
      {
        "aria-hidden": !0,
        required: v,
        tabIndex: -1,
        name: p,
        autoComplete: w,
        disabled: y,
        form: g,
        onChange: (q) => {
          D.current || m(q.target.value);
        },
        ...u,
        style: { ...WE, ...u.style },
        ref: C,
        defaultValue: j,
        children: [
          Ti(d) && !J ? /* @__PURE__ */ b.jsx("option", { value: "" }) : null,
          Array.from(N)
        ]
      },
      M
    );
  }, "SelectBubbleInput")
);
function qy(a) {
  return typeof a == "function";
}
ze(qy, "isFunction");
function Ti(a) {
  return a === "" || a === void 0;
}
ze(Ti, "shouldShowPlaceholder");
function wd(a) {
  const o = An(a), u = x.useRef(""), c = x.useRef(0), f = x.useCallback(
    (m) => {
      const v = u.current + m;
      o(v);
      function y(p) {
        u.current = p, window.clearTimeout(c.current), p !== "" && (c.current = window.setTimeout(() => y(""), 1e3));
      }
      ze(y, "updateSearch"), y(v);
    },
    [o]
  ), d = x.useCallback(() => {
    u.current = "", window.clearTimeout(c.current);
  }, []);
  return x.useEffect(() => () => window.clearTimeout(c.current), []), [u, f, d];
}
ze(wd, "useTypeaheadSearch");
function Sd(a, o, u) {
  const f = o.length > 1 && Array.from(o).every((p) => p === o[0]) ? o[0] : o, d = u ? a.indexOf(u) : -1;
  let m = Gy(a, Math.max(d, 0));
  f.length === 1 && (m = m.filter((p) => p !== u));
  const y = m.find(
    (p) => p.textValue.toLowerCase().startsWith(f.toLowerCase())
  );
  return y !== u ? y : void 0;
}
ze(Sd, "findNextItem");
function Gy(a, o) {
  return a.map((u, c) => a[(o + c) % a.length]);
}
ze(Gy, "wrapArray");
const _c = JC, Tc = FC, wi = x.forwardRef(({ className: a, children: o, ...u }, c) => /* @__PURE__ */ b.jsxs(
  My,
  {
    ref: c,
    className: mn(
      "flex h-9 w-full items-center justify-between rounded-md border border-slate-700 bg-slate-900/90 px-3 py-2 text-sm text-foreground shadow-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-sky-500 disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1",
      a
    ),
    ...u,
    children: [
      o,
      /* @__PURE__ */ b.jsx($C, { asChild: !0, children: /* @__PURE__ */ b.jsx(Wf, { className: "h-4 w-4 opacity-50 ml-2 shrink-0" }) })
    ]
  }
));
wi.displayName = My.displayName;
const Xy = x.forwardRef(({ className: a, ...o }, u) => /* @__PURE__ */ b.jsx(
  By,
  {
    ref: u,
    className: mn(
      "flex cursor-default items-center justify-center py-1 text-muted-foreground",
      a
    ),
    ...o,
    children: /* @__PURE__ */ b.jsx(vw, { className: "h-4 w-4" })
  }
));
Xy.displayName = By.displayName;
const Qy = x.forwardRef(({ className: a, ...o }, u) => /* @__PURE__ */ b.jsx(
  ky,
  {
    ref: u,
    className: mn(
      "flex cursor-default items-center justify-center py-1 text-muted-foreground",
      a
    ),
    ...o,
    children: /* @__PURE__ */ b.jsx(Wf, { className: "h-4 w-4" })
  }
));
Qy.displayName = ky.displayName;
const Si = x.forwardRef(({ className: a, children: o, position: u = "popper", ...c }, f) => {
  const d = ew();
  return /* @__PURE__ */ b.jsx(n5, { container: d, children: /* @__PURE__ */ b.jsxs(
    Dy,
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
        /* @__PURE__ */ b.jsx(Xy, {}),
        /* @__PURE__ */ b.jsx(
          c5,
          {
            className: mn(
              "p-1",
              u === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"
            ),
            children: o
          }
        ),
        /* @__PURE__ */ b.jsx(Qy, {})
      ]
    }
  ) });
});
Si.displayName = Dy.displayName;
const y5 = x.forwardRef(({ className: a, ...o }, u) => /* @__PURE__ */ b.jsx(
  Uy,
  {
    ref: u,
    className: mn("px-2 py-1.5 text-xs font-semibold text-muted-foreground", a),
    ...o
  }
));
y5.displayName = Uy.displayName;
const Ei = x.forwardRef(({ className: a, children: o, ...u }, c) => /* @__PURE__ */ b.jsxs(
  Ly,
  {
    ref: c,
    className: mn(
      "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none focus:bg-slate-800 focus:text-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      a
    ),
    ...u,
    children: [
      /* @__PURE__ */ b.jsx("span", { className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ b.jsx(g5, { children: /* @__PURE__ */ b.jsx(mw, { className: "h-4 w-4 text-sky-400" }) }) }),
      /* @__PURE__ */ b.jsx(m5, { children: o })
    ]
  }
));
Ei.displayName = Ly.displayName;
const b5 = x.forwardRef(({ className: a, ...o }, u) => /* @__PURE__ */ b.jsx(
  Yy,
  {
    ref: u,
    className: mn("-mx-1 my-1 h-px bg-slate-800", a),
    ...o
  }
));
b5.displayName = Yy.displayName;
const x5 = ({
  node: a,
  isExpanded: o,
  selectedBrand: u,
  selectedVersion: c,
  isSubmitting: f,
  errorMessage: d,
  onToggle: m,
  onBrandChange: v,
  onVersionChange: y,
  onFlash: p
}) => {
  const w = a.is_online !== !1, g = u.toLowerCase() === a.brand.toLowerCase() && c.toLowerCase() === a.installed_version.toLowerCase(), S = a.diagnostics || {}, N = Object.values(S), M = N.find((D) => D.entity_id.includes("wifi_signal")), O = N.find((D) => D.entity_id.includes("uptime")), C = N.find(
    (D) => D.entity_id.includes("outdoor_temperature")
  ), j = N.find(
    (D) => D.entity_id.includes("compressor_frequency")
  ), L = a.available_brands && a.available_brands.length > 0 ? a.available_brands : [a.brand], B = a.available_versions && a.available_versions.length > 0 ? a.available_versions : [a.installed_version];
  return /* @__PURE__ */ b.jsxs("div", { className: "rounded-xl border border-slate-800 bg-slate-900/90 shadow-sm transition-all overflow-hidden mb-3", children: [
    /* @__PURE__ */ b.jsxs(
      "div",
      {
        onClick: () => m(a.node_id),
        className: "flex flex-col sm:flex-row sm:items-center justify-between p-4 cursor-pointer hover:bg-slate-800/40 transition-colors gap-3 select-none",
        children: [
          /* @__PURE__ */ b.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ b.jsx(
              Wf,
              {
                className: `h-4 w-4 text-muted-foreground transition-transform duration-200 shrink-0 ${o ? "rotate-180" : ""}`
              }
            ),
            /* @__PURE__ */ b.jsxs("div", { children: [
              /* @__PURE__ */ b.jsx("div", { className: "text-sm font-semibold text-foreground flex items-center gap-2", children: /* @__PURE__ */ b.jsxs("span", { children: [
                a.name || "OpenHVAC",
                " — ",
                a.mac_suffix
              ] }) }),
              /* @__PURE__ */ b.jsxs("div", { className: "flex flex-wrap items-center gap-2 text-xs text-muted-foreground mt-0.5", children: [
                /* @__PURE__ */ b.jsxs("span", { className: "font-mono text-[11px] text-slate-400", children: [
                  "SN: ",
                  a.serial_number
                ] }),
                /* @__PURE__ */ b.jsx("span", { children: "•" }),
                /* @__PURE__ */ b.jsx("span", { children: a.area || "Unassigned Area" }),
                /* @__PURE__ */ b.jsx("span", { children: "•" }),
                /* @__PURE__ */ b.jsxs("span", { className: w ? "text-slate-400" : "text-rose-400 font-medium", children: [
                  a.host,
                  w ? "" : " (Offline)"
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ b.jsxs("div", { className: "flex flex-wrap items-center gap-1.5 sm:self-center self-start", children: [
            a.ota_in_progress && /* @__PURE__ */ b.jsxs(Pn, { variant: "flashing", children: [
              "Flashing ",
              a.ota_progress,
              "%"
            ] }),
            /* @__PURE__ */ b.jsxs(Pn, { variant: w ? "online" : "offline", children: [
              "● ",
              w ? "Online" : "Offline"
            ] }),
            /* @__PURE__ */ b.jsx(Pn, { variant: "brand", children: a.brand.toUpperCase() }),
            /* @__PURE__ */ b.jsxs(Pn, { variant: "slot", children: [
              "Slot: ",
              a.active_slot
            ] }),
            /* @__PURE__ */ b.jsxs(Pn, { variant: "version", children: [
              "v",
              a.installed_version
            ] })
          ] })
        ]
      }
    ),
    o && /* @__PURE__ */ b.jsxs("div", { className: "p-4 pt-3 border-t border-slate-800/80 bg-slate-950/60 space-y-5 animate-in fade-in-50 duration-150", children: [
      /* @__PURE__ */ b.jsxs("div", { children: [
        /* @__PURE__ */ b.jsxs("div", { className: "text-xs font-semibold text-slate-400 flex items-center gap-1.5 mb-2.5", children: [
          /* @__PURE__ */ b.jsx(Jv, { className: "h-3.5 w-3.5 text-sky-400" }),
          /* @__PURE__ */ b.jsx("span", { children: "Hardware & Network Diagnostics" })
        ] }),
        /* @__PURE__ */ b.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 text-xs", children: [
          /* @__PURE__ */ b.jsxs("div", { className: "rounded-lg bg-slate-900/90 border border-slate-800/80 p-2.5", children: [
            /* @__PURE__ */ b.jsx("span", { className: "text-muted-foreground text-[11px] block", children: "LAN Socket" }),
            /* @__PURE__ */ b.jsxs("span", { className: "font-mono text-sky-400 font-medium text-xs mt-0.5 block", children: [
              a.host,
              ":",
              a.ota_port
            ] })
          ] }),
          /* @__PURE__ */ b.jsxs("div", { className: "rounded-lg bg-slate-900/90 border border-slate-800/80 p-2.5", children: [
            /* @__PURE__ */ b.jsx("span", { className: "text-muted-foreground text-[11px] block", children: "Hardware MAC" }),
            /* @__PURE__ */ b.jsx("span", { className: "font-mono text-slate-300 font-medium text-xs mt-0.5 block", children: a.mac })
          ] }),
          /* @__PURE__ */ b.jsxs("div", { className: "rounded-lg bg-slate-900/90 border border-slate-800/80 p-2.5", children: [
            /* @__PURE__ */ b.jsx("span", { className: "text-muted-foreground text-[11px] block", children: "Board Revision" }),
            /* @__PURE__ */ b.jsx("span", { className: "text-slate-300 font-medium text-xs mt-0.5 block", children: a.board_rev })
          ] }),
          /* @__PURE__ */ b.jsxs("div", { className: "rounded-lg bg-slate-900/90 border border-slate-800/80 p-2.5", children: [
            /* @__PURE__ */ b.jsx("span", { className: "text-muted-foreground text-[11px] block", children: "Active Partition" }),
            /* @__PURE__ */ b.jsx("span", { className: "font-mono text-sky-400 font-medium text-xs mt-0.5 block", children: a.active_slot })
          ] }),
          /* @__PURE__ */ b.jsxs("div", { className: "rounded-lg bg-slate-900/90 border border-slate-800/80 p-2.5", children: [
            /* @__PURE__ */ b.jsx("span", { className: "text-muted-foreground text-[11px] block", children: "Factory Partition" }),
            /* @__PURE__ */ b.jsx("span", { className: "font-mono text-emerald-400 font-medium text-xs mt-0.5 block", children: "0xf000 (Protected)" })
          ] }),
          /* @__PURE__ */ b.jsxs("div", { className: "rounded-lg bg-slate-900/90 border border-slate-800/80 p-2.5", children: [
            /* @__PURE__ */ b.jsx("span", { className: "text-muted-foreground text-[11px] block", children: "Integrity Status" }),
            /* @__PURE__ */ b.jsxs("span", { className: "text-emerald-400 font-medium text-xs mt-0.5 flex items-center gap-1", children: [
              /* @__PURE__ */ b.jsx(Iv, { className: "h-3 w-3" }),
              " CRC-32 Validated"
            ] })
          ] }),
          M && /* @__PURE__ */ b.jsxs("div", { className: "rounded-lg bg-slate-900/90 border border-slate-800/80 p-2.5", children: [
            /* @__PURE__ */ b.jsxs("span", { className: "text-muted-foreground text-[11px] flex items-center gap-1", children: [
              /* @__PURE__ */ b.jsx(Hw, { className: "h-3 w-3" }),
              " WiFi RSSI"
            ] }),
            /* @__PURE__ */ b.jsxs("span", { className: "font-mono text-slate-300 font-medium text-xs mt-0.5 block", children: [
              M.state,
              " ",
              M.unit || "dBm"
            ] })
          ] }),
          O && /* @__PURE__ */ b.jsxs("div", { className: "rounded-lg bg-slate-900/90 border border-slate-800/80 p-2.5", children: [
            /* @__PURE__ */ b.jsxs("span", { className: "text-muted-foreground text-[11px] flex items-center gap-1", children: [
              /* @__PURE__ */ b.jsx(xw, { className: "h-3 w-3" }),
              " System Uptime"
            ] }),
            /* @__PURE__ */ b.jsx("span", { className: "text-slate-300 font-medium text-xs mt-0.5 block", children: Yw(O.state) })
          ] }),
          C && /* @__PURE__ */ b.jsxs("div", { className: "rounded-lg bg-slate-900/90 border border-slate-800/80 p-2.5", children: [
            /* @__PURE__ */ b.jsxs("span", { className: "text-muted-foreground text-[11px] flex items-center gap-1", children: [
              /* @__PURE__ */ b.jsx(jw, { className: "h-3 w-3" }),
              " Outdoor Temp"
            ] }),
            /* @__PURE__ */ b.jsxs("span", { className: "text-slate-300 font-medium text-xs mt-0.5 block", children: [
              C.state,
              " ",
              C.unit || "°C"
            ] })
          ] }),
          j && /* @__PURE__ */ b.jsxs("div", { className: "rounded-lg bg-slate-900/90 border border-slate-800/80 p-2.5", children: [
            /* @__PURE__ */ b.jsxs("span", { className: "text-muted-foreground text-[11px] flex items-center gap-1", children: [
              /* @__PURE__ */ b.jsx(Cw, { className: "h-3 w-3" }),
              " Compressor"
            ] }),
            /* @__PURE__ */ b.jsxs("span", { className: "text-slate-300 font-medium text-xs mt-0.5 block", children: [
              j.state,
              " ",
              j.unit || "Hz"
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ b.jsxs("div", { className: "pt-2 border-t border-slate-800/60", children: [
        /* @__PURE__ */ b.jsxs("div", { className: "text-xs font-semibold text-slate-400 flex items-center gap-1.5 mb-2.5", children: [
          /* @__PURE__ */ b.jsx(Nc, { className: "h-3.5 w-3.5 text-sky-400" }),
          /* @__PURE__ */ b.jsx("span", { children: "Firmware Lifecycle & Differential Flashing" })
        ] }),
        /* @__PURE__ */ b.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4", children: [
          /* @__PURE__ */ b.jsxs("div", { children: [
            /* @__PURE__ */ b.jsx("label", { className: "text-[11px] font-medium text-muted-foreground mb-1 block", children: "HVAC Protocol Engine" }),
            /* @__PURE__ */ b.jsxs(
              _c,
              {
                value: u,
                disabled: a.ota_in_progress,
                onValueChange: (D) => v(a.node_id, D),
                children: [
                  /* @__PURE__ */ b.jsx(wi, { children: /* @__PURE__ */ b.jsx(Tc, { placeholder: "Select HVAC brand" }) }),
                  /* @__PURE__ */ b.jsx(Si, { children: L.map((D) => /* @__PURE__ */ b.jsx(Ei, { value: D, children: $v(D) }, D)) })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ b.jsxs("div", { children: [
            /* @__PURE__ */ b.jsx("label", { className: "text-[11px] font-medium text-muted-foreground mb-1 block", children: "Target Release" }),
            /* @__PURE__ */ b.jsxs(
              _c,
              {
                value: c,
                disabled: a.ota_in_progress,
                onValueChange: (D) => y(a.node_id, D),
                children: [
                  /* @__PURE__ */ b.jsx(wi, { children: /* @__PURE__ */ b.jsx(Tc, { placeholder: "Select firmware release" }) }),
                  /* @__PURE__ */ b.jsx(Si, { children: B.map((D) => /* @__PURE__ */ b.jsxs(Ei, { value: D, children: [
                    D,
                    " ",
                    D === a.latest_version ? "(Latest)" : ""
                  ] }, D)) })
                ]
              }
            )
          ] })
        ] }),
        a.ota_in_progress ? /* @__PURE__ */ b.jsxs("div", { className: "rounded-lg bg-slate-900/90 border border-sky-500/30 p-3 space-y-2", children: [
          /* @__PURE__ */ b.jsxs("div", { className: "flex items-center justify-between text-xs font-medium text-sky-300", children: [
            /* @__PURE__ */ b.jsxs("span", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ b.jsx("span", { className: "h-2 w-2 rounded-full bg-sky-400 animate-ping" }),
              a.status_message || "Streaming OTA binary over port 3232..."
            ] }),
            /* @__PURE__ */ b.jsxs("span", { className: "font-mono", children: [
              a.ota_progress,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ b.jsx(id, { value: a.ota_progress })
        ] }) : /* @__PURE__ */ b.jsxs(
          Oc,
          {
            variant: "flash",
            size: "default",
            className: "w-full flex items-center justify-center gap-2",
            disabled: !w || g || f,
            onClick: () => p(a),
            children: [
              /* @__PURE__ */ b.jsx(Fv, { className: "h-4 w-4" }),
              w ? g ? "Target Protocol Engine Already Active" : "Flash Engine via LAN (Port 3232)" : "Device Offline (Port 3232 Unreachable)"
            ]
          }
        ),
        d && /* @__PURE__ */ b.jsxs("div", { className: "mt-2.5 rounded-md border border-rose-500/30 bg-rose-500/10 p-2.5 text-xs text-rose-300 flex items-center gap-2", children: [
          /* @__PURE__ */ b.jsx(Pv, { className: "h-4 w-4 shrink-0 text-rose-400" }),
          /* @__PURE__ */ b.jsx("span", { children: d })
        ] })
      ] })
    ] })
  ] });
}, w5 = () => {
  const {
    hass: a,
    fleetNodes: o,
    unmanagedCandidates: u,
    isLoading: c,
    isRefreshing: f,
    expandedNodes: d,
    selectedBrands: m,
    selectedVersions: v,
    submitting: y,
    errors: p,
    subscribeFleet: w,
    refreshFleet: g,
    probeNode: S,
    toggleAccordion: N,
    setSelectedBrand: M,
    setSelectedVersion: O,
    flashNode: C
  } = Zv(), j = x.useRef(null);
  return x.useEffect(() => {
    let L;
    w().then((D) => {
      L = D;
    }), S();
    const B = window.setInterval(() => {
      S();
    }, 8e3);
    return () => {
      L && L(), window.clearInterval(B);
    };
  }, [w, S]), x.useEffect(() => {
    if (j.current) {
      j.current.innerHTML = "";
      const L = document.createElement("ha-menu-button");
      a && (L.hass = a), j.current.appendChild(L);
    }
  }, [a]), /* @__PURE__ */ b.jsxs("div", { className: "min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans", children: [
    /* @__PURE__ */ b.jsxs("header", { className: "sticky top-0 z-30 flex items-center justify-between border-b border-slate-800/80 bg-slate-900/90 backdrop-blur-md px-5 py-3.5", children: [
      /* @__PURE__ */ b.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ b.jsx("div", { ref: j, className: "flex items-center md:hidden" }),
        /* @__PURE__ */ b.jsx("div", { className: "h-9 w-9 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0", children: /* @__PURE__ */ b.jsx(Nc, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ b.jsxs("div", { children: [
          /* @__PURE__ */ b.jsxs("h1", { className: "text-base font-bold text-white tracking-tight flex items-center gap-2", children: [
            "LinkerLabs OpenHVAC",
            /* @__PURE__ */ b.jsx("span", { className: "text-[11px] font-mono font-medium px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30", children: "PRO" })
          ] }),
          /* @__PURE__ */ b.jsx("p", { className: "text-xs text-muted-foreground", children: "Commercial Smart HVAC Protocol & Firmware Supervisor" })
        ] })
      ] }),
      /* @__PURE__ */ b.jsxs(
        Oc,
        {
          variant: "outline",
          size: "sm",
          disabled: f,
          onClick: () => g(),
          className: "flex items-center gap-2 text-xs border-slate-700 bg-slate-800/80 hover:bg-slate-700 hover:text-white",
          children: [
            /* @__PURE__ */ b.jsx(
              Tw,
              {
                className: `h-3.5 w-3.5 text-sky-400 ${f ? "animate-spin" : ""}`
              }
            ),
            /* @__PURE__ */ b.jsx("span", { className: "hidden sm:inline", children: f ? "Checking Fleet..." : "Refresh Fleet" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ b.jsxs("main", { className: "flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6", children: [
      /* @__PURE__ */ b.jsx(kw, { fleetNodes: o }),
      /* @__PURE__ */ b.jsx(Vw, { candidates: u }),
      o.length === 0 && !c ? /* @__PURE__ */ b.jsxs("div", { className: "rounded-xl border border-dashed border-slate-800 bg-slate-900/40 p-12 text-center my-6 flex flex-col items-center justify-center", children: [
        /* @__PURE__ */ b.jsx("div", { className: "p-3 rounded-full bg-slate-800/60 text-slate-500 mb-3", children: /* @__PURE__ */ b.jsx(Ow, { className: "h-8 w-8" }) }),
        /* @__PURE__ */ b.jsx("h3", { className: "text-sm font-semibold text-slate-200", children: "No OpenHVAC Controllers Found" }),
        /* @__PURE__ */ b.jsx("p", { className: "text-xs text-slate-400 max-w-sm mt-1", children: "Ensure your LinkerLabs OpenHVAC controllers are powered on and connected to the local network with Zeroconf active." })
      ] }) : /* @__PURE__ */ b.jsx("div", { className: "space-y-3", children: o.map((L) => /* @__PURE__ */ b.jsx(
        x5,
        {
          node: L,
          isExpanded: d.has(L.node_id),
          selectedBrand: m[L.node_id] || L.brand,
          selectedVersion: v[L.node_id] || L.latest_version || L.installed_version,
          isSubmitting: y[L.node_id] || !1,
          errorMessage: p[L.node_id],
          onToggle: N,
          onBrandChange: M,
          onVersionChange: O,
          onFlash: C
        },
        L.node_id
      )) })
    ] })
  ] });
}, Zy = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}.container{width:100%}@media(min-width:640px){.container{max-width:640px}}@media(min-width:768px){.container{max-width:768px}}@media(min-width:1024px){.container{max-width:1024px}}@media(min-width:1280px){.container{max-width:1280px}}@media(min-width:1536px){.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.inset-0{inset:0}.left-\\[50\\%\\]{left:50%}.right-2{right:.5rem}.right-4{right:1rem}.top-0{top:0}.top-4{top:1rem}.top-\\[50\\%\\]{top:50%}.z-30{z-index:30}.z-50{z-index:50}.m-0{margin:0}.-mx-1{margin-left:-.25rem;margin-right:-.25rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-6{margin-top:1.5rem;margin-bottom:1.5rem}.mb-1{margin-bottom:.25rem}.mb-2\\.5{margin-bottom:.625rem}.mb-3{margin-bottom:.75rem}.mb-4{margin-bottom:1rem}.mb-6{margin-bottom:1.5rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-2{margin-top:.5rem}.mt-2\\.5{margin-top:.625rem}.mt-6{margin-top:1.5rem}.block{display:block}.inline-block{display:inline-block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.h-10{height:2.5rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-\\[var\\(--radix-select-trigger-height\\)\\]{height:var(--radix-select-trigger-height)}.h-full{height:100%}.h-px{height:1px}.max-h-96{max-height:24rem}.min-h-full{min-height:100%}.min-h-screen{min-height:100vh}.w-2{width:.5rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-5{width:1.25rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-full{width:100%}.min-w-\\[8rem\\]{min-width:8rem}.min-w-\\[var\\(--radix-select-trigger-width\\)\\]{min-width:var(--radix-select-trigger-width)}.max-w-6xl{max-width:72rem}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-sm{max-width:24rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.translate-x-\\[-50\\%\\]{--tw-translate-x: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-y-\\[-50\\%\\]{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.transform{transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-default{cursor:default}.cursor-pointer{cursor:pointer}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-4{gap:1rem}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.self-start{align-self:flex-start}.overflow-hidden{overflow:hidden}.whitespace-nowrap{white-space:nowrap}.rounded{border-radius:.25rem}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-sm{border-radius:calc(var(--radius) - 4px)}.rounded-xl{border-radius:.75rem}.border{border-width:1px}.border-b{border-bottom-width:1px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-amber-500\\/30{border-color:#f59e0b4d}.border-border{border-color:hsl(var(--border))}.border-cyan-500\\/30{border-color:#06b6d44d}.border-emerald-500\\/30{border-color:#10b9814d}.border-indigo-500\\/30{border-color:#6366f14d}.border-rose-500\\/30{border-color:#f43f5e4d}.border-sky-500\\/30{border-color:#0ea5e94d}.border-sky-500\\/40{border-color:#0ea5e966}.border-slate-700{--tw-border-opacity: 1;border-color:rgb(51 65 85 / var(--tw-border-opacity, 1))}.border-slate-700\\/50{border-color:#33415580}.border-slate-700\\/60{border-color:#33415599}.border-slate-800{--tw-border-opacity: 1;border-color:rgb(30 41 59 / var(--tw-border-opacity, 1))}.border-slate-800\\/60{border-color:#1e293b99}.border-slate-800\\/80{border-color:#1e293bcc}.border-transparent{border-color:transparent}.bg-amber-400{--tw-bg-opacity: 1;background-color:rgb(251 191 36 / var(--tw-bg-opacity, 1))}.bg-amber-500\\/10{background-color:#f59e0b1a}.bg-amber-500\\/20{background-color:#f59e0b33}.bg-black\\/80{background-color:#000c}.bg-card{background-color:hsl(var(--card))}.bg-cyan-500\\/10{background-color:#06b6d41a}.bg-destructive{background-color:hsl(var(--destructive))}.bg-emerald-400{--tw-bg-opacity: 1;background-color:rgb(52 211 153 / var(--tw-bg-opacity, 1))}.bg-emerald-500\\/10{background-color:#10b9811a}.bg-indigo-500\\/10{background-color:#6366f11a}.bg-primary{background-color:hsl(var(--primary))}.bg-rose-400{--tw-bg-opacity: 1;background-color:rgb(251 113 133 / var(--tw-bg-opacity, 1))}.bg-rose-500\\/10{background-color:#f43f5e1a}.bg-secondary{background-color:hsl(var(--secondary))}.bg-sky-400{--tw-bg-opacity: 1;background-color:rgb(56 189 248 / var(--tw-bg-opacity, 1))}.bg-sky-500{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.bg-sky-500\\/10{background-color:#0ea5e91a}.bg-sky-500\\/15{background-color:#0ea5e926}.bg-sky-500\\/20{background-color:#0ea5e933}.bg-slate-800{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.bg-slate-800\\/60{background-color:#1e293b99}.bg-slate-800\\/80{background-color:#1e293bcc}.bg-slate-900{--tw-bg-opacity: 1;background-color:rgb(15 23 42 / var(--tw-bg-opacity, 1))}.bg-slate-900\\/40{background-color:#0f172a66}.bg-slate-900\\/80{background-color:#0f172acc}.bg-slate-900\\/90{background-color:#0f172ae6}.bg-slate-900\\/95{background-color:#0f172af2}.bg-slate-950{--tw-bg-opacity: 1;background-color:rgb(2 6 23 / var(--tw-bg-opacity, 1))}.bg-slate-950\\/40{background-color:#02061766}.bg-slate-950\\/60{background-color:#02061799}.bg-slate-950\\/80{background-color:#020617cc}.bg-transparent{background-color:transparent}.bg-gradient-to-r{background-image:linear-gradient(to right,var(--tw-gradient-stops))}.from-sky-500{--tw-gradient-from: #0ea5e9 var(--tw-gradient-from-position);--tw-gradient-to: rgb(14 165 233 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.to-blue-600{--tw-gradient-to: #2563eb var(--tw-gradient-to-position)}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1{padding:.25rem}.p-12{padding:3rem}.p-2{padding:.5rem}.p-2\\.5{padding:.625rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-6{padding:1.5rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-4{padding-left:1rem;padding-right:1rem}.px-5{padding-left:1.25rem;padding-right:1.25rem}.px-8{padding-left:2rem;padding-right:2rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-3\\.5{padding-top:.875rem;padding-bottom:.875rem}.pl-2{padding-left:.5rem}.pr-8{padding-right:2rem}.pt-0{padding-top:0}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.text-left{text-align:left}.text-center{text-align:center}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.font-sans{font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}.text-\\[11px\\]{font-size:11px}.text-base{font-size:1rem;line-height:1.5rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xs{font-size:.75rem;line-height:1rem}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.leading-none{line-height:1}.tracking-tight{letter-spacing:-.025em}.tracking-wider{letter-spacing:.05em}.text-amber-200\\/80{color:#fde68acc}.text-amber-300{--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.text-amber-400{--tw-text-opacity: 1;color:rgb(251 191 36 / var(--tw-text-opacity, 1))}.text-card-foreground{color:hsl(var(--card-foreground))}.text-cyan-400{--tw-text-opacity: 1;color:rgb(34 211 238 / var(--tw-text-opacity, 1))}.text-destructive-foreground{color:hsl(var(--destructive-foreground))}.text-emerald-400{--tw-text-opacity: 1;color:rgb(52 211 153 / var(--tw-text-opacity, 1))}.text-foreground{color:hsl(var(--foreground))}.text-indigo-300{--tw-text-opacity: 1;color:rgb(165 180 252 / var(--tw-text-opacity, 1))}.text-muted-foreground{color:hsl(var(--muted-foreground))}.text-primary{color:hsl(var(--primary))}.text-primary-foreground{color:hsl(var(--primary-foreground))}.text-rose-300{--tw-text-opacity: 1;color:rgb(253 164 175 / var(--tw-text-opacity, 1))}.text-rose-400{--tw-text-opacity: 1;color:rgb(251 113 133 / var(--tw-text-opacity, 1))}.text-secondary-foreground{color:hsl(var(--secondary-foreground))}.text-sky-300{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.text-sky-400{--tw-text-opacity: 1;color:rgb(56 189 248 / var(--tw-text-opacity, 1))}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-200{--tw-text-opacity: 1;color:rgb(226 232 240 / var(--tw-text-opacity, 1))}.text-slate-300{--tw-text-opacity: 1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-70{opacity:.7}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[0_0_8px_rgba\\(244\\,63\\,94\\,0\\.6\\)\\]{--tw-shadow: 0 0 8px rgba(244,63,94,.6);--tw-shadow-colored: 0 0 8px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[0_0_8px_rgba\\(251\\,191\\,36\\,0\\.6\\)\\]{--tw-shadow: 0 0 8px rgba(251,191,36,.6);--tw-shadow-colored: 0 0 8px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[0_0_8px_rgba\\(52\\,211\\,153\\,0\\.6\\)\\]{--tw-shadow: 0 0 8px rgba(52,211,153,.6);--tw-shadow-colored: 0 0 8px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-md{--tw-shadow: 0 4px 6px -1px rgb(0 0 0 / .1), 0 2px 4px -2px rgb(0 0 0 / .1);--tw-shadow-colored: 0 4px 6px -1px var(--tw-shadow-color), 0 2px 4px -2px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-xl{--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.ring-offset-background{--tw-ring-offset-color: hsl(var(--background))}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.backdrop-blur-md{--tw-backdrop-blur: blur(12px);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-150{transition-duration:.15s}.duration-200{transition-duration:.2s}.duration-300{transition-duration:.3s}@keyframes enter{0%{opacity:var(--tw-enter-opacity, 1);transform:translate3d(var(--tw-enter-translate-x, 0),var(--tw-enter-translate-y, 0),0) scale3d(var(--tw-enter-scale, 1),var(--tw-enter-scale, 1),var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity, 1);transform:translate3d(var(--tw-exit-translate-x, 0),var(--tw-exit-translate-y, 0),0) scale3d(var(--tw-exit-scale, 1),var(--tw-exit-scale, 1),var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))}}.animate-in{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.fade-in-50{--tw-enter-opacity: .5}.duration-150{animation-duration:.15s}.duration-200{animation-duration:.2s}.duration-300{animation-duration:.3s}:host,:root,.openhvac-scope{--radius: .5rem;--background: 222.2 84% 4.9%;--foreground: 210 40% 98%;--card: 222.2 84% 4.9%;--card-foreground: 210 40% 98%;--popover: 222.2 84% 4.9%;--popover-foreground: 210 40% 98%;--primary: 199 89% 48%;--primary-foreground: 210 40% 98%;--secondary: 217.2 32.6% 17.5%;--secondary-foreground: 210 40% 98%;--muted: 217.2 32.6% 17.5%;--muted-foreground: 215 20.2% 65.1%;--accent: 217.2 32.6% 17.5%;--accent-foreground: 210 40% 98%;--destructive: 0 62.8% 30.6%;--destructive-foreground: 210 40% 98%;--border: 217.2 32.6% 17.5%;--input: 217.2 32.6% 17.5%;--ring: 199 89% 48%;display:block;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,sans-serif;color-scheme:dark}*,*:before,*:after{box-sizing:border-box}::-webkit-scrollbar{width:6px;height:6px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#ffffff26;border-radius:3px}::-webkit-scrollbar-thumb:hover{background:#ffffff4d}.selection\\:bg-sky-500 *::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500 *::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:text-white *::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white *::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:bg-sky-500::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:text-white::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.placeholder\\:text-muted-foreground::-moz-placeholder{color:hsl(var(--muted-foreground))}.placeholder\\:text-muted-foreground::placeholder{color:hsl(var(--muted-foreground))}.hover\\:bg-accent:hover{background-color:hsl(var(--accent))}.hover\\:bg-destructive\\/80:hover{background-color:hsl(var(--destructive) / .8)}.hover\\:bg-destructive\\/90:hover{background-color:hsl(var(--destructive) / .9)}.hover\\:bg-primary\\/80:hover{background-color:hsl(var(--primary) / .8)}.hover\\:bg-primary\\/90:hover{background-color:hsl(var(--primary) / .9)}.hover\\:bg-secondary\\/80:hover{background-color:hsl(var(--secondary) / .8)}.hover\\:bg-slate-700:hover{--tw-bg-opacity: 1;background-color:rgb(51 65 85 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800\\/40:hover{background-color:#1e293b66}.hover\\:from-sky-400:hover{--tw-gradient-from: #38bdf8 var(--tw-gradient-from-position);--tw-gradient-to: rgb(56 189 248 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.hover\\:to-blue-500:hover{--tw-gradient-to: #3b82f6 var(--tw-gradient-to-position)}.hover\\:text-accent-foreground:hover{color:hsl(var(--accent-foreground))}.hover\\:text-white:hover{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:opacity-100:hover{opacity:1}.focus\\:bg-slate-800:focus{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.focus\\:text-foreground:focus{color:hsl(var(--foreground))}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-1:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-ring:focus{--tw-ring-color: hsl(var(--ring))}.focus\\:ring-sky-500:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(14 165 233 / var(--tw-ring-opacity, 1))}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-1:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-color: hsl(var(--ring))}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-50:disabled{opacity:.5}.data-\\[disabled\\]\\:pointer-events-none[data-disabled]{pointer-events:none}.data-\\[side\\=bottom\\]\\:translate-y-1[data-side=bottom]{--tw-translate-y: .25rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.data-\\[side\\=left\\]\\:-translate-x-1[data-side=left]{--tw-translate-x: -.25rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.data-\\[side\\=right\\]\\:translate-x-1[data-side=right]{--tw-translate-x: .25rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.data-\\[side\\=top\\]\\:-translate-y-1[data-side=top]{--tw-translate-y: -.25rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes accordion-up{0%{height:var(--radix-accordion-content-height)}to{height:0}}.data-\\[state\\=closed\\]\\:animate-accordion-up[data-state=closed]{animation:accordion-up .2s ease-out}@keyframes accordion-down{0%{height:0}to{height:var(--radix-accordion-content-height)}}.data-\\[state\\=open\\]\\:animate-accordion-down[data-state=open]{animation:accordion-down .2s ease-out}.data-\\[state\\=open\\]\\:bg-accent[data-state=open]{background-color:hsl(var(--accent))}.data-\\[state\\=open\\]\\:text-muted-foreground[data-state=open]{color:hsl(var(--muted-foreground))}.data-\\[disabled\\]\\:opacity-50[data-disabled]{opacity:.5}.data-\\[state\\=open\\]\\:animate-in[data-state=open]{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.data-\\[state\\=closed\\]\\:animate-out[data-state=closed]{animation-name:exit;animation-duration:.15s;--tw-exit-opacity: initial;--tw-exit-scale: initial;--tw-exit-rotate: initial;--tw-exit-translate-x: initial;--tw-exit-translate-y: initial}.data-\\[state\\=closed\\]\\:fade-out-0[data-state=closed]{--tw-exit-opacity: 0}.data-\\[state\\=open\\]\\:fade-in-0[data-state=open]{--tw-enter-opacity: 0}.data-\\[state\\=closed\\]\\:zoom-out-95[data-state=closed]{--tw-exit-scale: .95}.data-\\[state\\=open\\]\\:zoom-in-95[data-state=open]{--tw-enter-scale: .95}.data-\\[side\\=bottom\\]\\:slide-in-from-top-2[data-side=bottom]{--tw-enter-translate-y: -.5rem}.data-\\[side\\=left\\]\\:slide-in-from-right-2[data-side=left]{--tw-enter-translate-x: .5rem}.data-\\[side\\=right\\]\\:slide-in-from-left-2[data-side=right]{--tw-enter-translate-x: -.5rem}.data-\\[side\\=top\\]\\:slide-in-from-bottom-2[data-side=top]{--tw-enter-translate-y: .5rem}.data-\\[state\\=closed\\]\\:slide-out-to-left-1\\/2[data-state=closed]{--tw-exit-translate-x: -50%}.data-\\[state\\=closed\\]\\:slide-out-to-top-\\[48\\%\\][data-state=closed]{--tw-exit-translate-y: -48%}.data-\\[state\\=open\\]\\:slide-in-from-left-1\\/2[data-state=open]{--tw-enter-translate-x: -50%}.data-\\[state\\=open\\]\\:slide-in-from-top-\\[48\\%\\][data-state=open]{--tw-enter-translate-y: -48%}@media(min-width:640px){.sm\\:inline{display:inline}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:self-center{align-self:center}.sm\\:rounded-xl{border-radius:.75rem}.sm\\:p-6{padding:1.5rem}.sm\\:text-left{text-align:left}}@media(min-width:768px){.md\\:hidden{display:none}.md\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}}.\\[\\&\\>span\\]\\:line-clamp-1>span{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:1}.\\[\\&\\[data-state\\=open\\]\\>svg\\]\\:rotate-180[data-state=open]>svg{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}', S5 = Qv({
  component: w5,
  styles: Zy,
  onHassChange: (a) => Zv.getState().setHass(a)
}), E5 = ({
  hass: a,
  config: o
}) => {
  const [u, c] = x.useState(""), [f, d] = x.useState(""), [m, v] = x.useState(!1), [y, p] = x.useState(""), w = pi.useMemo(() => {
    if (o?.entity) return o.entity;
    if (a?.states) {
      const te = Object.keys(a.states).find(
        (ne) => ne.startsWith("update.linkerlabs_") || ne.startsWith("update.") && ne.includes("openhvac")
      );
      return te || Object.keys(a.states).find((ne) => ne.startsWith("update."));
    }
  }, [o?.entity, a?.states]), g = w ? a?.states[w] : void 0, S = g?.attributes || {}, N = g && g.state !== "unavailable", M = !!(S.in_progress || m), O = Math.min(Math.max(S.update_percentage ?? 0, 0), 100), C = (S.current_brand || "mitsubishi").toLowerCase(), j = S.installed_version || (g?.state !== "off" && g?.state !== "on" && g?.state !== "unavailable" ? g?.state : "v1.0.0") || "v1.0.0", L = S.hw_revision || "Rev 1.0", B = S.active_partition || "ota_0", D = S.status_message || `Flashing target partition (${O}%)...`, J = S.available_brands && S.available_brands.length > 0 ? S.available_brands : ["mitsubishi", "daikin", "panasonic", "hisense", "midea"], q = S.available_versions && S.available_versions.length > 0 ? S.available_versions : [j, S.latest_version].filter(Boolean);
  x.useEffect(() => {
    !u && J.length > 0 && c(
      J.includes(C) ? C : J[0]
    );
  }, [u, J, C]), x.useEffect(() => {
    !f && q.length > 0 && d(
      S.latest_version || j
    );
  }, [f, q, S.latest_version, j]);
  const Y = u.toLowerCase() === C && f.toLowerCase() === j.toLowerCase(), V = async () => {
    if (!(!a || !w)) {
      v(!0), p("");
      try {
        await a.callService("linkerlabs", "flash_firmware", {
          entity_id: w,
          target_brand: u,
          target_version: f
        });
      } catch (te) {
        p(te?.message || "Failed to trigger firmware flash service");
      } finally {
        v(!1);
      }
    }
  };
  if (!a || !w)
    return /* @__PURE__ */ b.jsx("div", { className: "p-4 text-xs text-muted-foreground", children: "Searching for OpenHVAC firmware entities..." });
  if (!g)
    return /* @__PURE__ */ b.jsxs("div", { className: "p-4 text-xs text-rose-400", children: [
      "Entity ",
      /* @__PURE__ */ b.jsx("strong", { children: w }),
      " not found in Home Assistant."
    ] });
  const le = o?.title || S.device_name || (S.mac_suffix ? `OpenHVAC — ${S.mac_suffix}` : "OpenHVAC"), ue = [
    S.serial_number ? `SN: ${S.serial_number}` : "Firmware Lifecycle Supervisor",
    S.area ? `Area: ${S.area}` : null,
    S.ip_address ? S.ip_address : null
  ].filter(Boolean);
  return /* @__PURE__ */ b.jsxs("div", { className: "rounded-xl border border-slate-800 bg-slate-900/95 text-card-foreground shadow-md p-4 space-y-4 font-sans select-none", children: [
    /* @__PURE__ */ b.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ b.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ b.jsx("div", { className: "h-8 w-8 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0", children: /* @__PURE__ */ b.jsx(Nc, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ b.jsxs("div", { children: [
          /* @__PURE__ */ b.jsx("h3", { className: "text-sm font-semibold text-foreground tracking-tight", children: le }),
          /* @__PURE__ */ b.jsx("p", { className: "text-[11px] text-muted-foreground", children: ue.join(" • ") })
        ] })
      ] }),
      /* @__PURE__ */ b.jsx("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/60", children: L })
    ] }),
    /* @__PURE__ */ b.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
      S.mac_suffix && /* @__PURE__ */ b.jsxs("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60", children: [
        "SN: ",
        S.mac_suffix
      ] }),
      /* @__PURE__ */ b.jsxs(Pn, { variant: N ? "online" : "offline", children: [
        "● ",
        N ? "Online" : "Offline"
      ] }),
      /* @__PURE__ */ b.jsx(Pn, { variant: "brand", children: C.toUpperCase() }),
      /* @__PURE__ */ b.jsxs(Pn, { variant: "version", children: [
        "v",
        j
      ] }),
      /* @__PURE__ */ b.jsxs(Pn, { variant: "slot", children: [
        "Slot: ",
        B
      ] }),
      /* @__PURE__ */ b.jsxs("span", { className: "text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 font-medium", children: [
        /* @__PURE__ */ b.jsx(Iv, { className: "h-3 w-3" }),
        " CRC-32 OK"
      ] })
    ] }),
    /* @__PURE__ */ b.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5", children: [
      /* @__PURE__ */ b.jsxs("div", { children: [
        /* @__PURE__ */ b.jsx("label", { className: "text-[11px] font-medium text-muted-foreground mb-1 block", children: "HVAC Protocol Engine" }),
        /* @__PURE__ */ b.jsxs(
          _c,
          {
            value: u,
            disabled: M,
            onValueChange: c,
            children: [
              /* @__PURE__ */ b.jsx(wi, { children: /* @__PURE__ */ b.jsx(Tc, { placeholder: "Select brand" }) }),
              /* @__PURE__ */ b.jsx(Si, { children: J.map((te) => /* @__PURE__ */ b.jsx(Ei, { value: te, children: $v(te) }, te)) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ b.jsxs("div", { children: [
        /* @__PURE__ */ b.jsx("label", { className: "text-[11px] font-medium text-muted-foreground mb-1 block", children: "Target Release" }),
        /* @__PURE__ */ b.jsxs(
          _c,
          {
            value: f,
            disabled: M,
            onValueChange: d,
            children: [
              /* @__PURE__ */ b.jsx(wi, { children: /* @__PURE__ */ b.jsx(Tc, { placeholder: "Select release" }) }),
              /* @__PURE__ */ b.jsx(Si, { children: q.map((te) => /* @__PURE__ */ b.jsxs(Ei, { value: te, children: [
                te,
                " ",
                te === S.latest_version ? "(Latest)" : ""
              ] }, te)) })
            ]
          }
        )
      ] })
    ] }),
    M ? /* @__PURE__ */ b.jsxs("div", { className: "rounded-lg bg-slate-950/80 border border-sky-500/30 p-3 space-y-2", children: [
      /* @__PURE__ */ b.jsxs("div", { className: "flex items-center justify-between text-xs font-medium text-sky-300", children: [
        /* @__PURE__ */ b.jsxs("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ b.jsx("span", { className: "h-2 w-2 rounded-full bg-sky-400 animate-ping" }),
          D
        ] }),
        /* @__PURE__ */ b.jsxs("span", { className: "font-mono", children: [
          O,
          "%"
        ] })
      ] }),
      /* @__PURE__ */ b.jsx(id, { value: O })
    ] }) : /* @__PURE__ */ b.jsxs(
      Oc,
      {
        variant: "flash",
        size: "default",
        className: "w-full flex items-center justify-center gap-2",
        disabled: !N || Y || m,
        onClick: V,
        children: [
          /* @__PURE__ */ b.jsx(Fv, { className: "h-4 w-4" }),
          N ? Y ? "Target Engine Already Active" : "Flash Engine via LAN" : "Device Offline (Port 3232 Unreachable)"
        ]
      }
    ),
    y && /* @__PURE__ */ b.jsxs("div", { className: "rounded-md border border-rose-500/30 bg-rose-500/10 p-2.5 text-xs text-rose-300 flex items-center gap-2", children: [
      /* @__PURE__ */ b.jsx(Pv, { className: "h-4 w-4 shrink-0 text-rose-400" }),
      /* @__PURE__ */ b.jsx("span", { children: y })
    ] })
  ] });
}, C5 = Qv({
  component: E5,
  styles: Zy,
  cardSize: 4,
  getStubConfig: (a, o) => {
    if (o && o.length > 0) {
      const u = o.find(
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
  customElements.get("openhvac-card") || customElements.define("openhvac-card", C5);
} catch {
}
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", S5);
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
  C5 as OpenHVACCard,
  S5 as OpenHVACPanel,
  Xv as PortalContext,
  tw as PortalProvider,
  lw as adoptStylesheet,
  nw as createAdoptedStylesheet,
  Qv as createHassElement,
  ew as usePortalContainer
};
